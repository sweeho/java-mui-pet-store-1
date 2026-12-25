package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The key of one row per itemid and locale. */
@Embeddable
public record ItemDetailsId(@Column(name = "itemid", length = 10) String itemid, @Column(name = "locale", length = 10) String locale) {}
