package com.example.app.populate;

import com.example.app.VortexNotImplemented;

/** The reference data could not be loaded. */
public class PopulateException extends RuntimeException {
  public PopulateException(String message, Throwable cause) {
    throw new VortexNotImplemented();
  }
}
