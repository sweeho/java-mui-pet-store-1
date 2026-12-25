package com.example.app.datamodel;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.example.app.TestDatabase;
import com.example.app.config.ThrowawayDatabase;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

/** The catalog, customer, order and counter schema, its constraints, indexes and view. */
@SpringBootTest
@ActiveProfiles("throwaway")
@Import(TestDatabase.class)
@Transactional
class DataModelSchemaTest {

  @Autowired private JdbcTemplate jdbc;
  @Autowired private ThrowawayDatabase.Schema schema;

  private String t(String table) {
    return schema.name() + "." + table;
  }

  /** Column name to "type(length|precision,scale) NULL|NOT NULL", lower case. */
  private Map<String, String> columns(String table) {
    Map<String, String> out = new java.util.TreeMap<>();
    jdbc.query(
        "SELECT COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH, NUMERIC_PRECISION, NUMERIC_SCALE,"
            + " IS_NULLABLE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?",
        rs -> {
          String type = rs.getString(2).replace("numeric", "decimal");
          String size =
              switch (type) {
                case "nvarchar", "varchar" -> "(" + rs.getInt(3) + ")";
                case "decimal" -> "(" + rs.getInt(4) + "," + rs.getInt(5) + ")";
                default -> "";
              };
          out.put(
              rs.getString(1).toLowerCase(),
              type + size + ("YES".equals(rs.getString(6)) ? " null" : " not null"));
        },
        schema.name(),
        table);
    return out;
  }

  private List<String> keyColumns(String table) {
    return jdbc.queryForList(
        "SELECT k.COLUMN_NAME FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS c JOIN"
            + " INFORMATION_SCHEMA.KEY_COLUMN_USAGE k ON k.CONSTRAINT_NAME = c.CONSTRAINT_NAME AND"
            + " k.TABLE_SCHEMA = c.TABLE_SCHEMA WHERE c.CONSTRAINT_TYPE = 'PRIMARY KEY' AND"
            + " c.TABLE_SCHEMA = ? AND c.TABLE_NAME = ? ORDER BY k.ORDINAL_POSITION",
        String.class,
        schema.name(),
        table);
  }

  private void tableHas(String table, String... expected) {
    Map<String, String> cols = columns(table);
    assertThat(cols.keySet()).as(table + " columns").containsExactlyInAnyOrder(expected);
  }

  private boolean refused(String sql, Object... args) {
    try {
      jdbc.update(sql, args);
      return false;
    } catch (DataIntegrityViolationException e) {
      return true;
    }
  }

  private void category(String id) {
    jdbc.update("INSERT INTO " + t("category") + " (catid) VALUES (?)", id);
  }

  private void product(String id, String cat) {
    jdbc.update("INSERT INTO " + t("product") + " (productid, catid) VALUES (?, ?)", id, cat);
  }

  private void order(String id, String user) {
    assertThat(columns("purchase_order")).as("purchase_order exists").isNotEmpty();
    jdbc.update(
        "INSERT INTO " + t("address") + " (address_id, street_name1, city, state, zip_code, country)"
            + " VALUES (?, 's', 'c', 'st', 'z', 'US')",
        "a-" + id);
    jdbc.update(
        "INSERT INTO " + t("contact_info") + " (contact_id, family_name, given_name, telephone,"
            + " email, address_id) VALUES (?, 'f', 'g', '1', 'e', ?)",
        "c-" + id,
        "a-" + id);
    jdbc.update(
        "INSERT INTO " + t("credit_card") + " (card_id, card_number, card_type, expiry_date)"
            + " VALUES (?, '4111', 'Visa', '04/30')",
        "k-" + id);
    jdbc.update(
        "INSERT INTO " + t("purchase_order") + " (po_id, po_user_id, po_email_id, po_date,"
            + " po_locale, po_value, contact_id, card_id) VALUES (?, ?, 'e', 1000, 'en_US', 12.50,"
            + " ?, ?)",
        id,
        user,
        "c-" + id,
        "k-" + id);
  }

  @Test
  @DisplayName("[SWHJ9-C-1721] lookup indexes exist on product, item, purchase order and status")
  void lookupIndexes() {
    List<String> names =
        jdbc.queryForList(
            "SELECT i.name FROM sys.indexes i JOIN sys.tables t ON t.object_id = i.object_id WHERE"
                + " t.schema_id = SCHEMA_ID(?) AND i.is_unique = 0 AND i.is_primary_key = 0",
            String.class,
            schema.name());
    assertThat(names)
        .contains(
            "ix_product_catid", "ix_item_productid", "ix_po_user", "ix_po_date",
            "ix_order_manager_status");
  }

  @Test
  @DisplayName("[SWHJ9-C-1722] [SWHJ9-C-2204] [SWHJ9-C-2205] [SWHJ9-C-2206] counter holds an integer keyed by name")
  void counter() {
    assertThat(keyColumns("counter")).containsExactlyInAnyOrder("name");
    assertThat(columns("counter")).containsEntry("counter", "int not null");
    jdbc.update("INSERT INTO " + t("counter") + " (name, counter) VALUES ('order', 7)");
    assertThat(
            jdbc.queryForObject(
                "SELECT counter FROM " + t("counter") + " WHERE name = 'order'", Integer.class))
        .isEqualTo(7);
    assertThat(refused("INSERT INTO " + t("counter") + " (name, counter) VALUES ('order', 8)"))
        .as("a name is held once")
        .isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1723] [SWHJ9-C-2425] an item needs an existing product")
  void itemNeedsProduct() {
    assertThat(keyColumns("item")).containsExactlyInAnyOrder("itemid");
    tableHas("item", "itemid", "productid");
    assertThat(refused("INSERT INTO " + t("item") + " (itemid, productid) VALUES ('I1', 'nope')"))
        .isTrue();
    category("C1");
    product("P1", "C1");
    assertThat(refused("INSERT INTO " + t("item") + " (itemid, productid) VALUES ('I1', 'P1')"))
        .isFalse();
  }

  @Test
  @DisplayName("[SWHJ9-C-1724] [SWHJ9-C-1744] po_line_item quantity must be at least one")
  void lineQuantity() {
    order("O1", "u");
    String insert =
        "INSERT INTO " + t("po_line_item") + " (po_id, line_number, category_id, product_id,"
            + " item_id, quantity, unit_price, quantity_shipped) VALUES ('O1', ?, 'C', 'P', 'I', ?,"
            + " 1.00, 0)";
    assertThat(refused(insert, "1", 1)).isFalse();
    assertThat(refused(insert, "2", 0)).isTrue();
    assertThat(refused(insert, "3", -1)).isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1725] v_order_status shows orders that have a status record")
  void orderStatusView() {
    order("O1", "u1");
    order("O2", "u2");
    jdbc.update("INSERT INTO " + t("order_manager") + " (order_id, status) VALUES ('O1', 'PENDING')");
    List<Map<String, Object>> rows =
        jdbc.queryForList("SELECT * FROM " + t("v_order_status"));
    assertThat(rows).hasSize(1);
    assertThat(rows.get(0))
        .containsEntry("po_id", "O1")
        .containsEntry("po_user_id", "u1")
        .containsEntry("status", "PENDING")
        .containsKeys("po_date", "po_value");
    assertThat(
            refused(
                "INSERT INTO " + t("order_manager") + " (order_id, status) VALUES ('O2', 'SHIPPED_PART')"))
        .isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-2420] category and category_details schema")
  void categorySchema() {
    assertThat(keyColumns("category")).containsExactlyInAnyOrder("catid");
    assertThat(columns("category")).containsEntry("catid", "nvarchar(10) not null");
    assertThat(keyColumns("category_details")).containsExactlyInAnyOrder("catid", "locale");
    assertThat(columns("category_details"))
        .containsEntry("name", "nvarchar(80) not null")
        .containsEntry("image", "nvarchar(255) null")
        .containsEntry("descn", "nvarchar(255) null");
    assertThat(refused("INSERT INTO " + t("category_details") + " (catid, locale, name) VALUES ('x', 'en_US', 'n')"))
        .as("details need a category")
        .isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-2421] [SWHJ9-C-2424] product and product_details schema")
  void productSchema() {
    assertThat(keyColumns("product")).containsExactlyInAnyOrder("productid");
    assertThat(columns("product")).containsEntry("catid", "nvarchar(10) not null");
    assertThat(keyColumns("product_details")).containsExactlyInAnyOrder("productid", "locale");
    assertThat(columns("product_details")).containsEntry("name", "nvarchar(80) not null");
    assertThat(refused("INSERT INTO " + t("product") + " (productid, catid) VALUES ('p', 'none')"))
        .isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1759] item and item_details schema")
  void itemDetailsSchema() {
    assertThat(keyColumns("item_details")).containsExactlyInAnyOrder("itemid", "locale");
    assertThat(columns("item_details"))
        .containsEntry("listprice", "decimal(10,2) not null")
        .containsEntry("unitcost", "decimal(10,2) not null")
        .containsEntry("image", "nvarchar(255) not null")
        .containsEntry("descn", "nvarchar(255) not null")
        .containsEntry("attr1", "nvarchar(80) null")
        .containsEntry("attr5", "nvarchar(80) null");
  }

  @Test
  @DisplayName("[SWHJ9-C-1726] [SWHJ9-C-1727] [SWHJ9-C-1728] [SWHJ9-C-1729] [SWHJ9-C-1730] [SWHJ9-C-1738] [SWHJ9-C-1800] ContactInfo holds five fields and links an address")
  void contactInfo() {
    tableHas("contact_info", "contact_id", "family_name", "given_name", "telephone", "email", "address_id");
    order("O1", "u");
    assertThat(
            jdbc.queryForMap("SELECT * FROM " + t("contact_info") + " WHERE contact_id = 'c-O1'"))
        .containsEntry("family_name", "f")
        .containsEntry("given_name", "g")
        .containsEntry("telephone", "1")
        .containsEntry("email", "e")
        .containsEntry("address_id", "a-O1");
    assertThat(refused("UPDATE " + t("contact_info") + " SET address_id = 'none'")).isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1731] [SWHJ9-C-1732] [SWHJ9-C-1733] [SWHJ9-C-1734] [SWHJ9-C-1735] [SWHJ9-C-1736] [SWHJ9-C-1739] [SWHJ9-C-2093] Address holds its fields")
  void address() {
    tableHas("address", "address_id", "street_name1", "street_name2", "city", "state", "zip_code", "country");
    assertThat(columns("address")).containsEntry("street_name2", "nvarchar(80) null");
    order("O1", "u");
    assertThat(jdbc.queryForMap("SELECT * FROM " + t("address") + " WHERE address_id = 'a-O1'"))
        .containsEntry("zip_code", "z")
        .containsEntry("city", "c");
  }

  @Test
  @DisplayName("[SWHJ9-C-1737] [SWHJ9-C-1747] credit card stores type, expiry and number")
  void creditCard() {
    tableHas("credit_card", "card_id", "card_number", "card_type", "expiry_date");
    assertThat(columns("credit_card")).containsEntry("expiry_date", "nvarchar(10) not null");
  }

  @Test
  @DisplayName("[SWHJ9-C-1740] [SWHJ9-C-1741] [SWHJ9-C-1742] [SWHJ9-C-1743] [SWHJ9-C-1745] [SWHJ9-C-1746] [SWHJ9-C-1748] line item holds its fields")
  void lineItem() {
    tableHas("po_line_item", "po_id", "line_number", "category_id", "product_id", "item_id",
        "quantity", "unit_price", "quantity_shipped");
    assertThat(keyColumns("po_line_item")).containsExactlyInAnyOrder("po_id", "line_number");
    order("O1", "u");
    String insert =
        "INSERT INTO " + t("po_line_item") + " (po_id, line_number, category_id, product_id,"
            + " item_id, quantity, unit_price, quantity_shipped) VALUES ('O1', '1', 'C', 'P', 'I',"
            + " 2, 9.99, ?)";
    assertThat(refused(insert, 2)).isFalse();
    assertThat(refused(insert.replace("'1'", "'2'"), 3)).as("shipped above ordered").isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1798] profile stores preferences")
  void profile() {
    tableHas("profile", "profile_id", "preferred_language", "favorite_category",
        "my_list_preference", "banner_preference");
    assertThat(columns("profile")).containsEntry("my_list_preference", "bit not null");
  }

  @Test
  @DisplayName("[SWHJ9-C-2157] [SWHJ9-C-2158] [SWHJ9-C-2160] purchase order holds its fields and relations")
  void purchaseOrder() {
    tableHas("purchase_order", "po_id", "po_user_id", "po_email_id", "po_date", "po_locale",
        "po_value", "contact_id", "card_id");
    assertThat(keyColumns("purchase_order")).containsExactlyInAnyOrder("po_id");
    order("O1", "u");
    assertThat(refused("UPDATE " + t("purchase_order") + " SET card_id = 'none'")).isTrue();
    assertThat(refused("UPDATE " + t("purchase_order") + " SET contact_id = 'none'")).isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1791] inventory holds an item key and a quantity that is never negative")
  void inventory() {
    tableHas("inventory", "item_id", "quantity");
    assertThat(refused("INSERT INTO " + t("inventory") + " (item_id, quantity) VALUES ('I', 5)")).isFalse();
    assertThat(refused("INSERT INTO " + t("inventory") + " (item_id, quantity) VALUES ('J', -1)")).isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1789] [SWHJ9-C-2089] supplier orders are keyed by purchase order id")
  void supplierOrders() {
    assertThat(keyColumns("supplier_order")).containsExactlyInAnyOrder("po_id");
    assertThat(keyColumns("supplier_line_item")).containsExactlyInAnyOrder("po_id", "line_number");
  }

  @Test
  @DisplayName("[SWHJ9-C-1778] [SWHJ9-C-2445] sign-on user keeps a hashed password by user name")
  void signOnUser() {
    assertThat(keyColumns("signon_user")).containsExactlyInAnyOrder("username");
    assertThat(columns("signon_user")).containsEntry("password", "nvarchar(100) not null");
  }
}
