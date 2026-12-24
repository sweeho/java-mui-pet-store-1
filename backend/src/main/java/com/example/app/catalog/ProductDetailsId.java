package com.example.app.catalog;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The key of one row per productid and locale. */
@Embeddable
public record ProductDetailsId(@Column(name = "productid", length = 10) String productid, @Column(name = "locale", length = 10) String locale) {}
