package com.example.app.supplier;

import com.example.app.customer.ContactInfo;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.hibernate.annotations.Check;

@Entity
@Table(name = "supplier_order")
@Check(name = "ck_supplier_order_status", constraints = "po_status in ('PENDING','COMPLETED')")
public class SupplierOrder {

  @Id
  @Column(name = "po_id", length = 40)
  private String poId;

  @Column(name = "po_date", nullable = false)
  private long poDate;

  @Column(name = "po_status", nullable = false, length = 20)
  private String poStatus;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "contact_id", nullable = false)
  private ContactInfo contact;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  @OrderBy("id.lineNumber")
  private List<SupplierLineItem> lineItems;

  protected SupplierOrder() {}

  public SupplierOrder(String poId, long poDate, String poStatus, ContactInfo contact, List<SupplierLineItem> lineItems) {
    this.poId = poId;
    this.poDate = poDate;
    this.poStatus = poStatus;
    this.contact = contact;
    this.lineItems = new ArrayList<>(lineItems);
  }

  public String getPoId() {
    return poId;
  }

  public long getPoDate() {
    return poDate;
  }

  public String getPoStatus() {
    return poStatus;
  }

  public ContactInfo getContact() {
    return contact;
  }

  public List<SupplierLineItem> getLineItems() {
    return Collections.unmodifiableList(lineItems);
  }
}
