package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "item_details")
public class ItemDetails {

  @EmbeddedId
  private ItemDetailsId id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "itemid", insertable = false, updatable = false)
  private Item item;

  @Column(name = "listprice", nullable = false, precision = 10, scale = 2)
  private BigDecimal listprice;

  @Column(name = "unitcost", nullable = false, precision = 10, scale = 2)
  private BigDecimal unitcost;

  @Column(name = "image", nullable = false, length = 255)
  private String image;

  @Column(name = "descn", nullable = false, length = 255)
  private String descn;

  @Column(name = "attr1", length = 80)
  private String attr1;

  @Column(name = "attr2", length = 80)
  private String attr2;

  @Column(name = "attr3", length = 80)
  private String attr3;

  @Column(name = "attr4", length = 80)
  private String attr4;

  @Column(name = "attr5", length = 80)
  private String attr5;

  protected ItemDetails() {}

  public ItemDetails(ItemDetailsId id, Item item, BigDecimal listprice, BigDecimal unitcost, String image, String descn, String attr1, String attr2, String attr3, String attr4, String attr5) {
    this.id = id;
    this.item = item;
    this.listprice = listprice;
    this.unitcost = unitcost;
    this.image = image;
    this.descn = descn;
    this.attr1 = attr1;
    this.attr2 = attr2;
    this.attr3 = attr3;
    this.attr4 = attr4;
    this.attr5 = attr5;
  }

  public ItemDetailsId getId() {
    return id;
  }

  public Item getItem() {
    return item;
  }

  public BigDecimal getListprice() {
    return listprice;
  }

  public BigDecimal getUnitcost() {
    return unitcost;
  }

  public String getImage() {
    return image;
  }

  public String getDescn() {
    return descn;
  }

  public String getAttr1() {
    return attr1;
  }

  public String getAttr2() {
    return attr2;
  }

  public String getAttr3() {
    return attr3;
  }

  public String getAttr4() {
    return attr4;
  }

  public String getAttr5() {
    return attr5;
  }
}
