package com.example.app.populate;

/** What a populate run did: whether it loaded the reference data, and how many rows it holds. */
public record PopulateResult(boolean loaded, int categories, int products, int items) {}
