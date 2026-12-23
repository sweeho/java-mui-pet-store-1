## Context

Legacy implementation notes for catalog browsing. The visible contract of every screen is in `specs/catalog-browsing/spec.md`; nothing here restates it.

## Where the legacy code lives

- `legacy-source/app/src/components/catalog` (about 113 records): the catalog component. A stateless EJB wraps a catalog DAO; a generic SQL DAO loads its statements from `CatalogDAOSQL.xml` (URL `http://localhost:8000/petstore/CatalogDAOSQL.xml`); model classes are Category, Product, Item and Page. A web-tier helper can bypass the EJB and call the DAO directly ("fast lane").
- `legacy-source/app/src/apps/petstore/src` (about 99): storefront JSPs per locale (root, `ja/`, `zh/`), `screendefinitions_<locale>.xml`, `web.xml`, and the deployment descriptors binding `jdbc/CatalogDB` and `ejb/petstore/catalog/Catalog`.
- `legacy-source/app/src/waf` (about 145): the Web Application Framework. The template servlet handles `*.screen`, the front controller handles `*.do`; screens are resolved from the screen definition files and forwarded to `/template.jsp`. Custom tags (insert, cache, select, checkbox, input, form, client state) and the demo screens live here.
- `legacy-source/app/src/lib/jstl` (about 213 records): vendored JSTL tag-library descriptors (`c`, `fmt`, `x` and their `_rt` variants). Third-party, not application behaviour.
- `db/schema/petstore_*.sql`: category, category details, product and product details tables.

## Notes for the implementer

- Paging: the page size default is `2` in several places (helper count default, `count` parameter, the "previous" link count); start is zero-based and the previous start is never below `0`.
- Search splits the query on whitespace into a keyword set and matches case-insensitively with `like`.
- Database text columns are `char`, so ids are trimmed when read.
- The sidebar and category page are cached for `300000` ms at application scope, one entry per page name regardless of parameters.
- Several records describe framework internals (tag attributes, JNDI names, XML element names). They are kept as recovered so a reviewer can reject them.
