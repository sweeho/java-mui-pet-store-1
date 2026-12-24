package com.example.app.populate;

import com.example.app.VortexNotImplemented;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PopulateController {

  @PostMapping("/api/populate")
  public PopulateResult populate(@RequestParam(defaultValue = "false") boolean forcefully) {
    throw new VortexNotImplemented();
  }
}
