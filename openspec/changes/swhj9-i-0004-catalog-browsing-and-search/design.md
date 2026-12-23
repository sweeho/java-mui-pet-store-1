## Context

Legacy implementation notes for catalog browsing. The visible contract of every screen is in `specs/catalog-browsing/spec.md`; nothing here restates it.

## Where the legacy code lives

- `legacy-source/app/src/components/catalog` (about 113 records): the catalog component. A stateless EJB wraps a catalog DAO; a generic SQL DAO loads its statements from `CatalogDAOSQL.xml` (URL `http://localhost:8000/petstore/CatalogDAOSQL.xml`); model classes are Category, Product, Item and Page. A web-tier helper can bypass the EJB and call the DAO directly ("fast lane").
- `legacy-source/app/src/apps/petstore/src` (about 99): storefront JSPs per locale (root, `ja/`, `zh/`), `screendefinitions_<locale>.xml`, `web.xml`, and the deployment descriptors binding `jdbc/CatalogDB` and `ejb/petstore/catalog/Catalog`.
- `legacy-source/app/src/waf` (about 145): the Web Application Framework. The template servlet handles `*.screen`, the front controller handles `*.do`; screens are resolved from the screen definition files and forwarded to `/template.jsp`. Custom tags (insert, cache, select, checkbox, input, form, client state) and the demo screens live here.
- `legacy-source/app/src/lib/jstl` (about 213 records): vendored JSTL tag-library descriptors (`c`, `fmt`, `x` and their `_rt` variants). Third-party, not application behaviour.
- `db/schema/petstore_*.sql`: category, category details, product and product details tables.

## Notes for the implementer

- Paging: every catalog list and search endpoint takes a zero-based `start` (or page) and a page size `count`. The page size default is `2` in the legacy code (helper count default, `count` parameter, the "previous" link count); in the target design the default stays `2` and the maximum is `100` (API-104, PERF-005). A `count` above 100, or a negative `start`, is rejected with a 400 problem-details response (API-103). The previous start is never below `0`.
- Order and index: each list and search query has a fixed sort with a unique tie-breaker, so pages neither repeat nor skip rows. Category and product lists sort by name, then id; search results sort by name, then id. Category lists are served by an index on (category id, name, id) (DATA-106).
- Search index: search is served by a SQL Server full-text index on the product name and description columns, keyed on the product's unique primary-key index. The index is created in `db/objects.sql` as a versioned change committed with the code, never by hand (DATA-102, DATA-106). Search no longer uses a leading-wildcard `like`. Results are ordered by name, then id, and limited to the page size maximum.
- Search keywords: the query is split on whitespace into a keyword set and matched case-insensitively. Each keyword is stripped of double quotes and of full-text operator characters (such as `*`, `"`, `(`, `)`, `&`, `|`, `!`, `-`, `~`, `<`, `>`, `^`) before it is wrapped in double quotes with a trailing `*`, and a keyword left empty is dropped. If no keyword remains, the endpoint returns an empty page without running the query. The resulting `CONTAINS` expression is passed to the native query as a single bound value, never concatenated into query text (SEC-105).
- Database text columns are `char`, so ids are trimmed when read.
- The sidebar and category page are cached for `300000` ms. The cache is keyed by page name plus its parameters (category, start, count), not by page name alone. An entry is cleared when its lifetime ends or when catalog data changes (a category, product or item is created, updated or deleted). The cache is a local copy that can be lost at any time and is rebuilt from the database (QA-104, ARC-103).
- Several records describe framework internals (tag attributes, JNDI names, XML element names). They are kept as recovered so a reviewer can reject them.

## Target design

### Components
- Catalog service and read endpoints for categories, products and items, localised by the session locale.
- Search: splits a query on whitespace and matches case-insensitively with a like match.
- Paging: default 2 entries per page, zero-based start, previous start never below 0.
- Cache: sidebar and category pages cached 300000 ms, one entry per page name.
- Frontend pages: category list, product list, item page, search results, locale switch.

### Data
- Reads category, product and item rows and their locale details from `data-model`; owns no table. Identifiers are trimmed when read. Cache entries are short-lived and may be lost.
- Open: whether page size 2 is intended (PRD, Open questions).

### Interfaces
- Endpoints (proposed): `GET /api/categories`, `GET /api/categories/{id}/products`, `GET /api/products/{id}/items`, `GET /api/items/{id}`, `GET /api/search?q=`; list endpoints take `start` and `size` with a stated maximum.
- Screens as in the PRD journeys: category, product, item, search results.
- Locales en_US, ja_JP, zh_CN. Open: the frontend translation mechanism, since no i18n library is in the stack.

### Stack choices
- Spring MVC controllers with springdoc-openapi 3.2.1; Spring Data JPA 4.2.1 repositories; Spring cache support from Spring Framework 7.1.1, store open.
- React Router 8.5.3, TanStack Query 5.108.7, MUI 9.6.0 and MUI X Data Grid 9.19.0 if grids are used.
- Vitest, Playwright and axe-core for tests.
