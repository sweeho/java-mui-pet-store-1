package com.example.app.supplier;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** The key of one row per poId and lineNumber. */
@Embeddable
public record SupplierLineItemId(@Column(name = "po_id", length = 40) String poId, @Column(name = "line_number", length = 10) String lineNumber) {}
