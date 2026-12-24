package com.example.app.populate;

import com.example.app.VortexNotImplemented;
import org.springframework.stereotype.Service;

@Service
public class PopulateService {

  /** Loads the reference data when the store has none, or always when forced. */
  public PopulateResult populate(boolean forcefully) {
    throw new VortexNotImplemented();
  }
}
