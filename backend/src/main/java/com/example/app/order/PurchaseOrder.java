package com.example.app.order;

import com.example.app.customer.ContactInfo;
import com.example.app.customer.CreditCard;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Entity
@Table(name = "purchase_order", indexes = {@Index(name = "ix_po_user", columnList = "po_user_id"), @Index(name = "ix_po_date", columnList = "po_date")})
public class PurchaseOrder {

  @Id
  @Column(name = "po_id", length = 40)
  private String poId;

  @Column(name = "po_user_id", nullable = false, length = 50)
  private String poUserId;

  @Column(name = "po_email_id", nullable = false, length = 120)
  private String poEmailId;

  @Column(name = "po_date", nullable = false)
  private long poDate;

  @Column(name = "po_locale", nullable = false, length = 10)
  private String poLocale;

  @Column(name = "po_value", nullable = false, precision = 12, scale = 2)
  private BigDecimal poValue;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "contact_id", nullable = false)
  private ContactInfo contact;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "card_id", nullable = false)
  private CreditCard card;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  @OrderBy("id.lineNumber")
  private List<PoLineItem> lineItems;

  protected PurchaseOrder() {}

  public PurchaseOrder(String poId, String poUserId, String poEmailId, long poDate, String poLocale, BigDecimal poValue, ContactInfo contact, CreditCard card, List<PoLineItem> lineItems) {
    this.poId = poId;
    this.poUserId = poUserId;
    this.poEmailId = poEmailId;
    this.poDate = poDate;
    this.poLocale = poLocale;
    this.poValue = poValue;
    this.contact = contact;
    this.card = card;
    this.lineItems = new ArrayList<>(lineItems);
  }

  public String getPoId() {
    return poId;
  }

  public String getPoUserId() {
    return poUserId;
  }

  public String getPoEmailId() {
    return poEmailId;
  }

  public long getPoDate() {
    return poDate;
  }

  public String getPoLocale() {
    return poLocale;
  }

  public BigDecimal getPoValue() {
    return poValue;
  }

  public ContactInfo getContact() {
    return contact;
  }

  public CreditCard getCard() {
    return card;
  }

  public List<PoLineItem> getLineItems() {
    return Collections.unmodifiableList(lineItems);
  }
}
