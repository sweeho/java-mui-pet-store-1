package com.example.app.customer;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "contact_info")
public class ContactInfo {

  @Id
  @Column(name = "contact_id", length = 40)
  private String contactId;

  @Column(name = "family_name", nullable = false, length = 80)
  private String familyName;

  @Column(name = "given_name", nullable = false, length = 80)
  private String givenName;

  @Column(name = "telephone", nullable = false, length = 40)
  private String telephone;

  @Column(name = "email", nullable = false, length = 120)
  private String email;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "address_id", nullable = false)
  private Address address;

  protected ContactInfo() {}

  public ContactInfo(String contactId, String familyName, String givenName, String telephone, String email, Address address) {
    this.contactId = contactId;
    this.familyName = familyName;
    this.givenName = givenName;
    this.telephone = telephone;
    this.email = email;
    this.address = address;
  }

  public String getContactId() {
    return contactId;
  }

  public String getFamilyName() {
    return familyName;
  }

  public String getGivenName() {
    return givenName;
  }

  public String getTelephone() {
    return telephone;
  }

  public String getEmail() {
    return email;
  }

  public Address getAddress() {
    return address;
  }
}
