## Context
SpotBugs 4.10.5.0 with Find Security Bugs 1.14.0, effort Max. Hibernate reads and writes entity fields directly (field access), so the getter and constructor shape does not affect mapping.

## Decisions
- D1 Fix the four entity findings in code, not by exclusion: the constructor stores `new ArrayList<>(lineItems)` and the getter returns `Collections.unmodifiableList(lineItems)`. Hibernate replaces the field with its PersistentBag on load, and the view wraps whichever list is current. Only `getLineItems().add(...)` in `EntityPersistenceTest` (line 123) mutates through the getter; no main code does.
- D2 Exclude the four reviewed findings in `spotbugs-exclude.xml`, one `<Match>` per class and pattern with a reason, in the existing format: `PopulateController` EI_EXPOSE_REP2 (Spring-injected service), `PopulateService` EI_EXPOSE_REP2 (DataSource and JdbcTemplate are shared singleton beans, never exposed) and SQL_INJECTION_SPRING_JDBC (schema is configuration, table is a literal). A single `PopulateService` match with two patterns is acceptable; no wildcard classes.
