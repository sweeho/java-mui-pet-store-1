package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "category_details")
public class CategoryDetails {

  @EmbeddedId
  private CategoryDetailsId id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "catid", insertable = false, updatable = false)
  private Category category;

  @Column(name = "name", nullable = false, length = 80)
  private String name;

  @Column(name = "image", length = 255)
  private String image;

  @Column(name = "descn", length = 255)
  private String descn;

  protected CategoryDetails() {}

  public CategoryDetails(CategoryDetailsId id, Category category, String name, String image, String descn) {
    this.id = id;
    this.category = category;
    this.name = name;
    this.image = image;
    this.descn = descn;
  }

  public CategoryDetailsId getId() {
    return id;
  }

  public Category getCategory() {
    return category;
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
