package com.example.app.customer;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "signon_user")
public class SignOnUser {

  @Id
  @Column(name = "username", length = 50)
  private String username;

  @Column(name = "password", nullable = false, length = 100)
  private String password;

  protected SignOnUser() {}

  public SignOnUser(String username, String password) {
    this.username = username;
    this.password = password;
  }

  public String getUsername() {
    return username;
  }

  public String getPassword() {
    return password;
  }
}
