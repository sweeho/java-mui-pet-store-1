## Why

The legacy Java Pet Store lets a customer browse its catalog: categories, products and items, keyword search, paged lists, localized screens (`en_US`, `ja_JP`, `zh_CN`) and the screen/template machinery that renders them. The rebuild has to reproduce this behaviour, so it is recovered here from 579 extraction records.

## What Changes

- Adds the `catalog-browsing` capability: 579 requirements (94 of them screens), each stating one extraction record and citing it with `Recovered from:`.
- Five requirements carry platform-minted keys for the category, category details, product and product description tables.
- Vendored JSTL tag-library records are included for review; the recommendations file suggests rejecting them.

## Impact

- New capability spec only; no existing spec is modified.
