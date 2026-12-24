package com.example.app.counter;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "counter")
public class Counter {

  @Id
  @Column(name = "name", length = 40)
  private String name;

  @Column(name = "counter", nullable = false)
  private int value;

  protected Counter() {}

  public Counter(String name, int value) {
    this.name = name;
    this.value = value;
  }

  public String getName() {
    return name;
  }

  public int getValue() {
    return value;
  }
}
