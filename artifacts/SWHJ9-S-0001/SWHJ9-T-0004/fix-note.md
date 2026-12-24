# Fix note — SWHJ9-T-0004

Root cause: the secrets scanner (rule generic-password) matched the literals `"secret"` and `"  spaced  "` in `tests/acceptance/customer-account-signon/api/events-and-models.spec.ts` (lines 19, 26, 69). They are fixture inputs for a pure model constructor, asserted to round-trip. They are not credentials.

Action: no code change. The file is a locked acceptance test and must not be edited, and renaming values to quiet a scanner is forbidden. Both finding kinds (`bea58f6a9500d636`, `5f8fc95a14f00594`) were recorded with `a2a_record_scan_triage` as `false_positive`, with the line evidence.

Files touched: this note and `tdd-test-result.md` only.

CODE-REVIEW: self-review — the diff is two markdown files with no code, so no sub-agent review was run; no findings, nothing fixed or rejected.
