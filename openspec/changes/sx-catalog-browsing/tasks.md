## 1. Data model

- [ ] 1.1 Define category and category details storage per catid and locale
- [ ] 1.2 Define product and product description storage per productid and locale
- [ ] 1.3 Define item and item details with list price and unit cost
- [ ] 1.4 Define the Page container with start, next-start and previous-start arithmetic

## 2. Catalog queries

- [ ] 2.1 List categories for a locale ordered by name
- [ ] 2.2 Get one category and its products for a locale
- [ ] 2.3 Get one product and list its items for a locale
- [ ] 2.4 Get one item with product details
- [ ] 2.5 Search items by whitespace-split keywords, case-insensitively
- [ ] 2.6 Apply paging to every list with start and count
- [ ] 2.7 Map data-access failures to the catalog exception contract

## 3. Locale handling

- [ ] 3.1 Offer en_US, ja_JP and zh_CN with en_US as default
- [ ] 3.2 Keep the selected locale for the session and apply the change-locale request
- [ ] 3.3 Parse locale strings (default, language, language_country)

## 4. Storefront screens

- [ ] 4.1 Build the common page template composed of named parts
- [ ] 4.2 Build the main, category, product, item, search and error screens in each locale
- [ ] 4.3 Build the banner, sidebar, footer and My List parts
- [ ] 4.4 Build paging links (next and previous) on list screens
- [ ] 4.5 Apply the five-minute cache to the sidebar and category list

## 5. Framework demonstration screens

- [ ] 5.1 Decide with the reviewer which WAF demo screens are carried over
- [ ] 5.2 Build the retained demo screens

## 6. Review items

- [ ] 6.1 Resolve the recommendations on vendored JSTL tag-library records
- [ ] 6.2 Confirm legacy defects flagged in the recommendations with the Business Owner
