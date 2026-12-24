package com.example.app.populate;

import static org.assertj.core.api.Assertions.assertThat;

import com.example.app.TestDatabase;
import com.example.app.config.ThrowawayDatabase;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;

/** The populate operation on a throwaway database. */
@SpringBootTest
@ActiveProfiles("throwaway")
@Import(TestDatabase.class)
class PopulateServiceTest {

  @Autowired private PopulateService populate;
  @Autowired private JdbcTemplate jdbc;
  @Autowired private ThrowawayDatabase.Schema schema;

  private int categories() {
    return jdbc.queryForObject("SELECT count(*) FROM " + schema.name() + ".category", Integer.class);
  }

  @Test
  @DisplayName("[SWHJ9-C-1887] [SWHJ9-C-1846] populate loads only when forced or when not loaded")
  void populatesOnlyWhenNeeded() {
    assertThat(
            jdbc.queryForObject(
                "SELECT count(*) FROM sys.tables WHERE schema_id = SCHEMA_ID(?) AND name = 'category'",
                Integer.class,
                schema.name()))
        .as("the catalog tables exist")
        .isOne();
    jdbc.update("DELETE FROM " + schema.name() + ".customer");
    jdbc.update("DELETE FROM " + schema.name() + ".item_details");
    jdbc.update("DELETE FROM " + schema.name() + ".item");
    jdbc.update("DELETE FROM " + schema.name() + ".product_details");
    jdbc.update("DELETE FROM " + schema.name() + ".product");
    jdbc.update("DELETE FROM " + schema.name() + ".category_details");
    jdbc.update("DELETE FROM " + schema.name() + ".category");
    assertThat(categories()).isZero();

    PopulateResult first = populate.populate(false);
    assertThat(first.loaded()).isTrue();
    assertThat(first.categories()).isEqualTo(5);
    assertThat(first.products()).isEqualTo(16);
    assertThat(first.items()).isEqualTo(28);

    assertThat(populate.populate(false).loaded()).as("data present, not forced").isFalse();

    jdbc.update("DELETE FROM " + schema.name() + ".customer WHERE user_id = 'shopper'");
    PopulateResult forced = populate.populate(true);
    assertThat(forced.loaded()).isTrue();
    assertThat(
            jdbc.queryForObject(
                "SELECT count(*) FROM " + schema.name() + ".customer", Integer.class))
        .as("a forced run restores the seed customers")
        .isEqualTo(4);
    assertThat(categories()).isEqualTo(5);
  }
}
