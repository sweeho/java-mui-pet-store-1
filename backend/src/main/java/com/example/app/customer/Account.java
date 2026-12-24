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
@Table(name = "account")
public class Account {

  @Id
  @Column(name = "account_id", length = 40)
  private String accountId;

  @Column(name = "status", nullable = false, length = 20)
  private String status;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "contact_id", nullable = false)
  private ContactInfo contact;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "card_id", nullable = false)
  private CreditCard card;

  protected Account() {}

  public Account(String accountId, String status, ContactInfo contact, CreditCard card) {
    this.accountId = accountId;
    this.status = status;
    this.contact = contact;
    this.card = card;
  }

  public String getAccountId() {
    return accountId;
  }

  public String getStatus() {
    return status;
  }

  public ContactInfo getContact() {
    return contact;
  }

  public CreditCard getCard() {
    return card;
  }
}
