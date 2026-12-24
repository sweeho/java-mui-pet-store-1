package com.example.app.order;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import org.hibernate.annotations.Check;

@Entity
@Table(name = "order_manager", indexes = @Index(name = "ix_order_manager_status", columnList = "status"))
@Check(name = "ck_order_manager_status", constraints = "status in ('PENDING','APPROVED','DENIED','COMPLETED')")
public class OrderStatus {

  @Id
  @Column(name = "order_id", length = 40)
  private String orderId;

  @Column(name = "status", nullable = false, length = 20)
  private String status;

  protected OrderStatus() {}

  public OrderStatus(String orderId, String status) {
    this.orderId = orderId;
    this.status = status;
  }

  public String getOrderId() {
    return orderId;
  }

  public String getStatus() {
    return status;
  }
}
