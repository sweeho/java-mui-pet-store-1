package com.example.app.populate;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import com.example.app.config.SecurityConfig;

@WebMvcTest(PopulateController.class)
@Import(SecurityConfig.class)
class PopulateControllerTest {

  @Autowired private MockMvc mvc;
  @MockitoBean private PopulateService service;

  @Test
  @DisplayName("[SWHJ9-C-1887] an administrator populates, forced when asked")
  void adminPopulates() throws Exception {
    when(service.populate(true)).thenReturn(new PopulateResult(true, 5, 16, 28));
    mvc.perform(
            post("/api/populate")
                .param("forcefully", "true")
                .with(jwt().authorities(new SimpleGrantedAuthority("ROLE_Admin"))))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.loaded").value(true))
        .andExpect(jsonPath("$.items").value(28));
    verify(service).populate(true);
  }

  @Test
  @DisplayName("[SWHJ9-C-1845] a failed populate is a problem document, not a stack trace")
  void failureIsProblemDetails() throws Exception {
    when(service.populate(false)).thenThrow(new PopulateException("the seed failed", null));
    mvc.perform(
            post("/api/populate")
                .with(jwt().authorities(new SimpleGrantedAuthority("ROLE_Admin"))))
        .andExpect(status().isInternalServerError())
        .andExpect(jsonPath("$.title").exists())
        .andExpect(jsonPath("$.detail").value("The reference data could not be loaded."));
  }

  @Test
  @DisplayName("[SWHJ9-C-1844] only an administrator may populate")
  void othersAreRefused() throws Exception {
    mvc.perform(post("/api/populate").with(jwt())).andExpect(status().isForbidden());
    mvc.perform(post("/api/populate")).andExpect(status().isUnauthorized());
  }
}
