package com.example.app.populate;

import com.example.app.config.ThrowawayDatabase;
import jakarta.persistence.EntityManagerFactory;
import javax.sql.DataSource;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Loads the reference data (db/seed.sql: catalog, supplier stock, sign-on users and customers) into
 * the application's own schema. The seed script is repeatable, so a forced run restores it over
 * whatever is there; an unforced run loads only into a store with no categories.
 */
@Service
public class PopulateService {

  private static final String DEFAULT_SCHEMA = "dbo";

  private final DataSource dataSource;
  private final JdbcTemplate jdbc;
  private final String schema;

  public PopulateService(
      DataSource dataSource, JdbcTemplate jdbc, EntityManagerFactory entityManagerFactory) {
    this.dataSource = dataSource;
    this.jdbc = jdbc;
    Object configured = entityManagerFactory.getProperties().get("hibernate.default_schema");
    this.schema =
        configured == null || configured.toString().isBlank()
            ? DEFAULT_SCHEMA
            : configured.toString();
  }

  /** Loads the reference data when the store has none, or always when forced. */
  @Transactional
  public PopulateResult populate(boolean forcefully) {
    if (!forcefully && count("category") > 0) {
      return counts(false);
    }
    try {
      ThrowawayDatabase.runScripts(dataSource, schema, new ClassPathResource("db/seed.sql"));
    } catch (RuntimeException e) {
      throw new PopulateException("The seed script failed", e);
    }
    return counts(true);
  }

  private PopulateResult counts(boolean loaded) {
    return new PopulateResult(loaded, count("category"), count("product"), count("item"));
  }

  private int count(String table) {
    // The schema is this process's own configuration and the table a literal, never user input.
    Integer n = jdbc.queryForObject("SELECT count(*) FROM " + schema + "." + table, Integer.class);
    return n == null ? 0 : n;
  }
}
