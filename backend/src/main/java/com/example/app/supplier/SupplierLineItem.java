package com.example.app.supplier;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "supplier_line_item")
public class SupplierLineItem {

  @EmbeddedId
  private SupplierLineItemId id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "po_id", insertable = false, updatable = false)
  private SupplierOrder order;

  @Column(name = "category_id", nullable = false, length = 10)
  private String categoryId;

  @Column(name = "product_id", nullable = false, length = 10)
  private String productId;

  @Column(name = "item_id", nullable = false, length = 10)
  private String itemId;

  @Column(name = "quantity", nullable = false)
  private int quantity;

  @Column(name = "unit_price", nullable = false, precision = 12, scale = 2)
  private BigDecimal unitPrice;

  @Column(name = "quantity_shipped", nullable = false)
  private int quantityShipped;

  protected SupplierLineItem() {}

  public SupplierLineItem(SupplierLineItemId id, SupplierOrder order, String categoryId, String productId, String itemId, int quantity, BigDecimal unitPrice, int quantityShipped) {
    this.id = id;
    this.order = order;
    this.categoryId = categoryId;
    this.productId = productId;
    this.itemId = itemId;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.quantityShipped = quantityShipped;
  }

  public SupplierLineItemId getId() {
    return id;
  }

  public SupplierOrder getOrder() {
    return order;
  }

  public String getCategoryId() {
    return categoryId;
  }

  public String getProductId() {
    return productId;
  }

  public String getItemId() {
    return itemId;
  }

  public int getQuantity() {
    return quantity;
  }

  public BigDecimal getUnitPrice() {
    return unitPrice;
  }

  public int getQuantityShipped() {
    return quantityShipped;
  }
}
