package com.example.app.populate;

/** The reference data could not be loaded. */
public class PopulateException extends RuntimeException {
  public PopulateException(String message, Throwable cause) {
    super(message, cause);
  }
}
