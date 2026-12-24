package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "item", indexes = @Index(name = "ix_item_productid", columnList = "productid"))
public class Item {

  @Id
  @Column(name = "itemid", length = 10)
  private String itemid;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "productid", nullable = false)
  private Product product;

  protected Item() {}

  public Item(String itemid, Product product) {
    this.itemid = itemid;
    this.product = product;
  }

  public String getItemid() {
    return itemid;
  }

  public Product getProduct() {
    return product;
  }
}
