package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The key of one row per catid and locale. */
@Embeddable
public record CategoryDetailsId(@Column(name = "catid", length = 10) String catid, @Column(name = "locale", length = 10) String locale) {}
