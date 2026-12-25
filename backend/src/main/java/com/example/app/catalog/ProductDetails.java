package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "product_details")
public class ProductDetails {

  @EmbeddedId
  private ProductDetailsId id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "productid", insertable = false, updatable = false)
  private Product product;

  @Column(name = "name", nullable = false, length = 80)
  private String name;

  @Column(name = "image", length = 255)
  private String image;

  @Column(name = "descn", length = 255)
  private String descn;

  protected ProductDetails() {}

  public ProductDetails(ProductDetailsId id, Product product, String name, String image, String descn) {
    this.id = id;
    this.product = product;
    this.name = name;
    this.image = image;
    this.descn = descn;
  }

  public ProductDetailsId getId() {
    return id;
  }

  public Product getProduct() {
    return product;
  }

  public String getName() {
    return name;
  }

  public String getImage() {
    return image;
  }

  public String getDescn() {
    return descn;
  }
}
