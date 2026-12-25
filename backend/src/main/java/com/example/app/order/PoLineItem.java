package com.example.app.order;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import org.hibernate.annotations.Check;

@Entity
@Table(name = "po_line_item")
@Check(name = "ck_po_line_qty", constraints = "quantity > 0")
@Check(name = "ck_po_line_shipped", constraints = "quantity_shipped <= quantity")
public class PoLineItem {

  @EmbeddedId
  private PoLineItemId id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "po_id", insertable = false, updatable = false)
  private PurchaseOrder order;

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

  protected PoLineItem() {}

  public PoLineItem(PoLineItemId id, PurchaseOrder order, String categoryId, String productId, String itemId, int quantity, BigDecimal unitPrice, int quantityShipped) {
    this.id = id;
    this.order = order;
    this.categoryId = categoryId;
    this.productId = productId;
    this.itemId = itemId;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.quantityShipped = quantityShipped;
  }

  public PoLineItemId getId() {
    return id;
  }

  public PurchaseOrder getOrder() {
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
