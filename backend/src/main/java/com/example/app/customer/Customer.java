package com.example.app.customer;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer")
public class Customer {

  @Id
  @Column(name = "user_id", length = 50)
  private String userId;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", insertable = false, updatable = false)
  private SignOnUser user;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "account_id", nullable = false)
  private Account account;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "profile_id", nullable = false)
  private Profile profile;

  protected Customer() {}

  public Customer(String userId, SignOnUser user, Account account, Profile profile) {
    this.userId = userId;
    this.user = user;
    this.account = account;
    this.profile = profile;
  }

  public String getUserId() {
    return userId;
  }

  public SignOnUser getUser() {
    return user;
  }

  public Account getAccount() {
    return account;
  }

  public Profile getProfile() {
    return profile;
  }
}
