package com.example.app.customer;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "credit_card")
public class CreditCard {

  @Id
  @Column(name = "card_id", length = 40)
  private String cardId;

  @Column(name = "card_number", nullable = false, length = 40)
  private String cardNumber;

  @Column(name = "card_type", nullable = false, length = 40)
  private String cardType;

  @Column(name = "expiry_date", nullable = false, length = 10)
  private String expiryDate;

  protected CreditCard() {}

  public CreditCard(String cardId, String cardNumber, String cardType, String expiryDate) {
    this.cardId = cardId;
    this.cardNumber = cardNumber;
    this.cardType = cardType;
    this.expiryDate = expiryDate;
  }

  public String getCardId() {
    return cardId;
  }

  public String getCardNumber() {
    return cardNumber;
  }

  public String getCardType() {
    return cardType;
  }

  public String getExpiryDate() {
    return expiryDate;
  }
}
