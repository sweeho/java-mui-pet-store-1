package com.example.app.populate;

/** What a populate run did: whether it loaded the seed, and the catalog rows the store now holds. */
public record PopulateResult(boolean loaded, int categories, int products, int items) {}
