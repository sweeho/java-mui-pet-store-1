package com.example.app;

/** The red-phase stub sentinel: a stub's body only throws this until the change is built. */
public class VortexNotImplemented extends RuntimeException {
  public VortexNotImplemented() {
    super("VortexNotImplemented");
  }
}
