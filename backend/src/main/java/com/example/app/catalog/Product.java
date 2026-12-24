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
@Table(name = "product", indexes = @Index(name = "ix_product_catid", columnList = "catid"))
public class Product {

  @Id
  @Column(name = "productid", length = 10)
  private String productid;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "catid", nullable = false)
  private Category category;

  protected Product() {}

  public Product(String productid, Category category) {
    this.productid = productid;
    this.category = category;
  }

  public String getProductid() {
    return productid;
  }

  public Category getCategory() {
    return category;
  }
}
