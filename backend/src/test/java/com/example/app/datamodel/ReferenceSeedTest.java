package com.example.app.datamodel;

import static org.assertj.core.api.Assertions.assertThat;

import com.example.app.TestDatabase;
import com.example.app.config.ThrowawayDatabase;
import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.context.ActiveProfiles;

/** The reference data a fresh database starts with (db/seed.sql). */
@SpringBootTest
@ActiveProfiles("throwaway")
@Import(TestDatabase.class)
class ReferenceSeedTest {

  @Autowired private JdbcTemplate jdbc;
  @Autowired private ThrowawayDatabase.Schema schema;

  private void requireTables(String... tables) {
    for (String table : tables) {
      assertThat(
              jdbc.queryForObject(
                  "SELECT count(*) FROM sys.tables WHERE schema_id = SCHEMA_ID(?) AND name = ?",
                  Integer.class,
                  schema.name(),
                  table))
          .as(table + " exists")
          .isOne();
    }
  }

  private int count(String sql, Object... args) {
    return jdbc.queryForObject(
        sql.replace("{s}", schema.name()), Integer.class, args);
  }

  @Test
  @DisplayName("[SWHJ9-C-1902] [SWHJ9-C-1907] [SWHJ9-C-2422] seed has 5 categories, 16 products and 28 items in three languages")
  void catalogCounts() {
    requireTables("category", "product", "item", "category_details", "item_details");
    assertThat(count("SELECT count(*) FROM {s}.category")).isEqualTo(5);
    assertThat(count("SELECT count(*) FROM {s}.product")).isEqualTo(16);
    assertThat(count("SELECT count(*) FROM {s}.item")).isEqualTo(28);
    assertThat(
            jdbc.queryForList(
                "SELECT catid FROM " + schema.name() + ".category ORDER BY catid", String.class))
        .containsExactly("BIRDS", "CATS", "DOGS", "FISH", "REPTILES");
    for (String locale : List.of("en_US", "ja_JP", "zh_CN")) {
      assertThat(count("SELECT count(*) FROM {s}.category_details WHERE locale = ?", locale))
          .as("categories in " + locale)
          .isEqualTo(5);
      assertThat(count("SELECT count(*) FROM {s}.product_details WHERE locale = ?", locale))
          .isEqualTo(16);
    }
    assertThat(count("SELECT count(*) FROM {s}.item_details WHERE locale = 'en_US'")).isEqualTo(28);
    assertThat(count("SELECT count(*) FROM {s}.item_details WHERE locale = 'zh_CN'")).isEqualTo(28);
    assertThat(count("SELECT count(*) FROM {s}.item_details WHERE locale = 'ja_JP'")).isEqualTo(27);
    assertThat(count("SELECT count(*) FROM {s}.item_details WHERE itemid = 'EST-15' AND locale = 'ja_JP'"))
        .as("EST-15 has no ja_JP details")
        .isZero();
  }

  @Test
  @DisplayName("[SWHJ9-C-2461] seed item prices per locale")
  void itemPrices() {
    requireTables("item_details");
    assertThat(
            jdbc.queryForObject(
                "SELECT listprice FROM " + schema.name()
                    + ".item_details WHERE itemid = 'EST-1' AND locale = 'en_US'",
                BigDecimal.class))
        .isEqualByComparingTo("16.50");
    assertThat(
            jdbc.queryForObject(
                "SELECT unitcost FROM " + schema.name()
                    + ".item_details WHERE itemid = 'EST-1' AND locale = 'en_US'",
                BigDecimal.class))
        .isEqualByComparingTo("10.00");
  }

  @Test
  @DisplayName("[SWHJ9-C-1903] seed sign-on users hold hashed passwords")
  void users() {
    requireTables("signon_user");
    assertThat(
            jdbc.queryForList(
                "SELECT username FROM " + schema.name() + ".signon_user ORDER BY username",
                String.class))
        .containsExactly("j2ee", "j2ee-ja", "j2ee-zh", "shopper");
    String hash =
        jdbc.queryForObject(
            "SELECT password FROM " + schema.name() + ".signon_user WHERE username = 'j2ee'",
            String.class);
    assertThat(hash).isNotEqualTo("j2ee");
    assertThat(new BCryptPasswordEncoder().matches("j2ee", hash)).isTrue();
  }

  @Test
  @DisplayName("[SWHJ9-C-1904] seed customers prefer their language and REPTILES")
  void customerProfiles() {
    requireTables("customer", "profile");
    List<String> rows =
        jdbc.queryForList(
            "SELECT c.user_id + ':' + p.preferred_language + ':' + p.favorite_category + ':'"
                + " + CAST(p.my_list_preference AS varchar) + ':'"
                + " + CAST(p.banner_preference AS varchar) FROM " + schema.name() + ".customer c"
                + " JOIN " + schema.name() + ".profile p ON p.profile_id = c.profile_id ORDER BY"
                + " c.user_id",
            String.class);
    assertThat(rows)
        .containsExactly(
            "j2ee:en_US:REPTILES:1:0",
            "j2ee-ja:ja_JP:REPTILES:1:0",
            "j2ee-zh:zh_CN:REPTILES:1:0",
            "shopper:en_US:REPTILES:1:0");
  }
}
