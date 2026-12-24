package com.example.app.order;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The key of one row per poId and lineNumber. */
@Embeddable
public record PoLineItemId(@Column(name = "po_id", length = 40) String poId, @Column(name = "line_number", length = 10) String lineNumber) {}
