package com.example.app.populate;

import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** The operator's populate action: an administrator loads the reference data. */
@RestController
public class PopulateController {

  private final PopulateService service;

  public PopulateController(PopulateService service) {
    this.service = service;
  }

  @PostMapping("/api/populate")
  @PreAuthorize("hasRole('Admin')")
  public PopulateResult populate(@RequestParam(defaultValue = "false") boolean forcefully) {
    return service.populate(forcefully);
  }

  /** A failed load is a problem document (RFC 9457); the cause stays in the log. */
  @ExceptionHandler(PopulateException.class)
  ProblemDetail failed(PopulateException e) {
    org.slf4j.LoggerFactory.getLogger(PopulateController.class).error("Populate failed", e);
    ProblemDetail problem = ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
    problem.setTitle("Populate failed");
    problem.setDetail("The reference data could not be loaded.");
    return problem;
  }
}
