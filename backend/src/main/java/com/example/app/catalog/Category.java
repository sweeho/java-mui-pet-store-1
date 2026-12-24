package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "category")
public class Category {

  @Id
  @Column(name = "catid", length = 10)
  private String catid;

  protected Category() {}

  public Category(String catid) {
    this.catid = catid;
  }

  public String getCatid() {
    return catid;
  }
}
