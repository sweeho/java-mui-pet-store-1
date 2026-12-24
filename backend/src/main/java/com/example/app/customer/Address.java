package com.example.app.customer;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "address")
public class Address {

  @Id
  @Column(name = "address_id", length = 40)
  private String addressId;

  @Column(name = "street_name1", nullable = false, length = 80)
  private String streetName1;

  @Column(name = "street_name2", length = 80)
  private String streetName2;

  @Column(name = "city", nullable = false, length = 80)
  private String city;

  @Column(name = "state", nullable = false, length = 40)
  private String state;

  @Column(name = "zip_code", nullable = false, length = 20)
  private String zipCode;

  @Column(name = "country", nullable = false, length = 40)
  private String country;

  protected Address() {}

  public Address(String addressId, String streetName1, String streetName2, String city, String state, String zipCode, String country) {
    this.addressId = addressId;
    this.streetName1 = streetName1;
    this.streetName2 = streetName2;
    this.city = city;
    this.state = state;
    this.zipCode = zipCode;
    this.country = country;
  }

  public String getAddressId() {
    return addressId;
  }

  public String getStreetName1() {
    return streetName1;
  }

  public String getStreetName2() {
    return streetName2;
  }

  public String getCity() {
    return city;
  }

  public String getState() {
    return state;
  }

  public String getZipCode() {
    return zipCode;
  }

  public String getCountry() {
    return country;
  }
}
