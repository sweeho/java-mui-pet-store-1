package com.example.app.datamodel;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.example.app.TestDatabase;
import com.example.app.counter.Counter;
import com.example.app.customer.Account;
import com.example.app.customer.Address;
import com.example.app.customer.ContactInfo;
import com.example.app.customer.CreditCard;
import com.example.app.customer.Customer;
import com.example.app.customer.Profile;
import com.example.app.customer.SignOnUser;
import com.example.app.order.PoLineItem;
import com.example.app.order.PoLineItemId;
import com.example.app.order.PurchaseOrder;
import com.example.app.supplier.SupplierLineItem;
import com.example.app.supplier.SupplierLineItemId;
import com.example.app.supplier.SupplierOrder;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

/** The customer, order and counter entities saved, reloaded and deleted through JPA. */
@SpringBootTest
@ActiveProfiles("throwaway")
@Import(TestDatabase.class)
@Transactional
class EntityPersistenceTest {

  @Autowired private EntityManager em;

  private ContactInfo contact(String id) {
    Address address = new Address("a-" + id, "1 Main St", "Suite 2", "Palo Alto", "CA", "94303", "USA");
    return new ContactInfo("c-" + id, "Doe", "Jane", "555-0100", "jane@example.com", address);
  }

  private <T> T reload(Class<T> type, Object id) {
    em.flush();
    em.clear();
    return em.find(type, id);
  }

  @Test
  @DisplayName("[SWHJ9-C-1726] [SWHJ9-C-1727] [SWHJ9-C-1728] [SWHJ9-C-1729] [SWHJ9-C-1730] ContactInfo persists its fields and its Address")
  void contactRoundTrip() {
    ContactInfo saved = contact("1");
    em.persist(saved);
    ContactInfo found = reload(ContactInfo.class, "c-1");
    assertThat(found.getTelephone()).isEqualTo("555-0100");
    assertThat(found.getFamilyName()).isEqualTo("Doe");
    assertThat(found.getEmail()).isEqualTo("jane@example.com");
    assertThat(found.getGivenName()).isEqualTo("Jane");
    assertThat(found.getAddress().getAddressId()).isEqualTo("a-1");
  }

  @Test
  @DisplayName("[SWHJ9-C-1731] [SWHJ9-C-1732] [SWHJ9-C-1733] [SWHJ9-C-1734] [SWHJ9-C-1735] [SWHJ9-C-1736] Address persists its six fields")
  void addressRoundTrip() {
    Address saved = new Address("a-9", "1 Main St", "Suite 2", "Palo Alto", "CA", "94303", "USA");
    em.persist(saved);
    Address a = reload(Address.class, "a-9");
    assertThat(List.of(a.getStreetName1(), a.getStreetName2(), a.getCity(), a.getState(), a.getZipCode(), a.getCountry()))
        .containsExactly("1 Main St", "Suite 2", "Palo Alto", "CA", "94303", "USA");
  }

  @Test
  @DisplayName("[SWHJ9-C-2429] [SWHJ9-C-2128] deleting a ContactInfo deletes its Address")
  void deleteContactDeletesAddress() {
    em.persist(contact("2"));
    em.flush();
    em.clear();
    em.remove(em.find(ContactInfo.class, "c-2"));
    em.flush();
    em.clear();
    assertThat(em.find(Address.class, "a-2")).isNull();
  }

  @Test
  @DisplayName("[SWHJ9-C-1749] [SWHJ9-C-2131] [SWHJ9-C-2130] [SWHJ9-C-2129] [SWHJ9-C-2448] deleting a Customer deletes its Account, Profile, contact and card")
  void deleteCustomerCascades() {
    em.persist(new SignOnUser("u1", "hash"));
    Account account =
        new Account("acc-1", "Active", contact("3"), new CreditCard("k-3", "4111", "Visa", "04/30"));
    Profile profile = new Profile("p-1", "en_US", "REPTILES", true, false);
    em.persist(new Customer("u1", null, account, profile));
    em.flush();
    em.clear();
    em.remove(em.find(Customer.class, "u1"));
    em.flush();
    em.clear();
    assertThat(em.find(Account.class, "acc-1")).isNull();
    assertThat(em.find(Profile.class, "p-1")).isNull();
    assertThat(em.find(CreditCard.class, "k-3")).isNull();
    assertThat(em.find(ContactInfo.class, "c-3")).isNull();
    assertThat(em.find(Address.class, "a-3")).isNull();
  }

  @Test
  @DisplayName("[SWHJ9-C-1798] [SWHJ9-C-2125] [SWHJ9-C-2127] profile and account are stored with the customer")
  void customerRoundTrip() {
    em.persist(new SignOnUser("u2", "hash"));
    Account account = new Account("acc-2", "Active", contact("4"), new CreditCard("k-4", "4111", "Visa", "04/30"));
    em.persist(new Customer("u2", null, account, new Profile("p-2", "ja_JP", "REPTILES", true, false)));
    Customer c = reload(Customer.class, "u2");
    assertThat(c.getProfile().getPreferredLanguage()).isEqualTo("ja_JP");
    assertThat(c.getProfile().isMyListPreference()).isTrue();
    assertThat(c.getProfile().isBannerPreference()).isFalse();
    assertThat(c.getAccount().getStatus()).isEqualTo("Active");
  }

  @Test
  @DisplayName("[SWHJ9-C-2157] [SWHJ9-C-2158] [SWHJ9-C-2161] an order keeps its fields, contact, card and line items, and deletes them with it")
  void purchaseOrder() {
    PurchaseOrder order =
        new PurchaseOrder("o-1", "u3", "u3@example.com", 1000L, "en_US", new BigDecimal("33.00"),
            contact("5"), new CreditCard("k-5", "4111", "Visa", "04/30"), new ArrayList<>());
    em.persist(order);
    em.persist(new PoLineItem(new PoLineItemId("o-1", "1"), order, "FISH", "FI-SW-01", "EST-1", 2, new BigDecimal("16.50"), 0));
    em.flush();
    em.clear();
    PurchaseOrder found = reload(PurchaseOrder.class, "o-1");
    assertThat(found.getPoValue()).isEqualByComparingTo("33.00");
    assertThat(found.getContact().getAddress().getCity()).isEqualTo("Palo Alto");
    assertThat(found.getCard().getCardType()).isEqualTo("Visa");
    assertThat(found.getLineItems()).hasSize(1);
    assertThat(found.getLineItems().get(0).getQuantity()).isEqualTo(2);
    em.remove(found);
    em.flush();
    em.clear();
    assertThat(em.find(PoLineItem.class, new PoLineItemId("o-1", "1"))).isNull();
    assertThat(em.find(ContactInfo.class, "c-5")).isNull();
  }

  @Test
  @DisplayName("[SWHJ9-C-2205] [SWHJ9-C-2206] a counter holds its value under its name")
  void counter() {
    em.persist(new Counter("order", 7));
    assertThat(reload(Counter.class, "order").getValue()).isEqualTo(7);
  }

  @Test
  @DisplayName("[SWHJ9-C-2157] a purchase order's line list cannot be changed through the getter or the constructor argument")
  void purchaseOrderLinesAreProtected() {
    List<PoLineItem> source = new ArrayList<>();
    PurchaseOrder order =
        new PurchaseOrder("o-2", "u3", "u3@example.com", 1000L, "en_US", new BigDecimal("1.00"),
            contact("6"), new CreditCard("k-6", "4111", "Visa", "04/30"), source);
    source.add(new PoLineItem(new PoLineItemId("o-2", "1"), order, "FISH", "FI-SW-01", "EST-1", 1, new BigDecimal("1.00"), 0));
    assertThat(order.getLineItems()).isEmpty();
    PoLineItem line = new PoLineItem(new PoLineItemId("o-2", "2"), order, "FISH", "FI-SW-01", "EST-1", 1, new BigDecimal("1.00"), 0);
    assertThatThrownBy(() -> order.getLineItems().add(line)).isInstanceOf(UnsupportedOperationException.class);
  }

  @Test
  @DisplayName("[SWHJ9-C-2157] a supplier order's line list cannot be changed through the getter or the constructor argument")
  void supplierOrderLinesAreProtected() {
    List<SupplierLineItem> source = new ArrayList<>();
    SupplierOrder order = new SupplierOrder("s-1", 1000L, "PENDING", contact("7"), source);
    source.add(new SupplierLineItem(new SupplierLineItemId("s-1", "1"), order, "FISH", "FI-SW-01", "EST-1", 1, new BigDecimal("1.00"), 0));
    assertThat(order.getLineItems()).isEmpty();
    SupplierLineItem line = new SupplierLineItem(new SupplierLineItemId("s-1", "2"), order, "FISH", "FI-SW-01", "EST-1", 1, new BigDecimal("1.00"), 0);
    assertThatThrownBy(() -> order.getLineItems().add(line)).isInstanceOf(UnsupportedOperationException.class);
  }
}
