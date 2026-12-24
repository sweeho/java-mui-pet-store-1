## Why

The legacy Java Pet Store 1.3.2 data model is spread over catalog DDL, the seed documents, EJB 2 container-managed persistence mappings and generated table definitions, the populate machinery, and the XML document exchange helpers. It must be captured as requirements before the rebuild.

## What Changes

- Records 851 requirements of the `data-model` capability as a delta spec, including 5 screen requirements (populating page, banner, Tag Libraries page, two page layouts).
- 5 requirements carry approved keys (`SWHJ9-R-0008`, `-0014`, `-0015`, `-0016`, `-0017`).
- Records that only describe the vendored JSTL tag library are written as requirements for the reviewer, with a recommendation to reject.

## Impact

Specification only; no application code changes.
