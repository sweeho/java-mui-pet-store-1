package com.example.app.supplier;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.Check;

@Entity
@Table(name = "inventory")
@Check(name = "ck_inventory_qty", constraints = "quantity >= 0")
public class Inventory {

  @Id
  @Column(name = "item_id", length = 10)
  private String itemId;

  @Column(name = "quantity", nullable = false)
  private int quantity;

  protected Inventory() {}

  public Inventory(String itemId, int quantity) {
    this.itemId = itemId;
    this.quantity = quantity;
  }

  public String getItemId() {
    return itemId;
  }

  public int getQuantity() {
    return quantity;
  }
}
