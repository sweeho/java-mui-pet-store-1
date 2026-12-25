## ADDED Requirements

### Requirement: Choose the banner regardless of case [LDG-L0-18-001]
ID: SWHJ9-R-0191
Recovered from: LDG-L0-18-001
The system SHALL choose the banner for a category without regard to letter case, so that the category ids `Dogs` and `DOGS` select the same banner as `dogs`.

#### Scenario: Mixed case
ID: SWHJ9-R-0191.02
- **GIVEN** the banner for dogs exists
- **WHEN** the banner is chosen for category Dogs
- **THEN** the dogs banner is shown

#### Scenario: Upper case
ID: SWHJ9-R-0191.03
- **GIVEN** the banner for dogs exists
- **WHEN** the banner is chosen for category DOGS
- **THEN** the dogs banner is shown

### Requirement: Show the banner of the category [LDG-L0-18-002]
ID: SWHJ9-R-1029
Recovered from: LDG-L0-18-002
The system SHALL show the dogs banner image WHEN the category is dogs, the cats banner image WHEN cats, the reptiles banner image WHEN reptiles, the birds banner image WHEN birds, and the fish banner image WHEN fish.

#### Scenario: Cats banner
ID: SWHJ9-R-1029.02
- **GIVEN** The category is cats
- **WHEN** The banner is shown
- **THEN** The cats banner image is shown

#### Scenario: Fish banner
ID: SWHJ9-R-1029.03
- **GIVEN** The category is fish
- **WHEN** The banner is shown
- **THEN** The fish banner image is shown

#### Scenario: Birds banner
ID: SWHJ9-R-1029.04
- **GIVEN** The category is birds
- **WHEN** The banner is shown
- **THEN** The birds banner image is shown

### Requirement: Show the dogs banner for unknown categories [LDG-L0-18-003]
ID: SWHJ9-R-1030
Recovered from: LDG-L0-18-003
The system SHALL show the dogs banner image WHEN the category matches none of the known categories, including when the category is empty.

#### Scenario: Unknown category
ID: SWHJ9-R-1030.02
- **GIVEN** The category is hamsters
- **WHEN** The banner is shown
- **THEN** The dogs banner image is shown

#### Scenario: Empty category
ID: SWHJ9-R-1030.03
- **GIVEN** The category is empty
- **WHEN** The banner is shown
- **THEN** The dogs banner image is shown

### Requirement: Default banner before a category is chosen [LDG-L0-18-008]
ID: SWHJ9-R-0192
Recovered from: LDG-L0-18-008
The system SHALL show the dogs banner image until a category is chosen.

#### Scenario: No category chosen
ID: SWHJ9-R-0192.02
- **GIVEN** a new banner with no category chosen
- **WHEN** it is shown
- **THEN** the dogs banner image is shown

#### Scenario: Category chosen
ID: SWHJ9-R-0192.03
- **GIVEN** the category fish is chosen
- **WHEN** the banner is shown
- **THEN** the fish banner image is shown

### Requirement: Read submitted text as UTF-8 [LDG-L0-22-008]
ID: SWHJ9-R-1031
Recovered from: LDG-L0-22-008
The system SHALL read the text of every request it receives as UTF-8, so that non-ASCII text a user types or submits is stored, searched and shown unchanged.

#### Scenario: Non-ASCII search words
ID: SWHJ9-R-1031.02
- **GIVEN** A user types the Japanese word 犬 into a search form
- **WHEN** The form is submitted
- **THEN** The search runs for 犬 and the page shows 犬 unchanged

#### Scenario: Any page
ID: SWHJ9-R-1031.03
- **GIVEN** Any page that accepts user text
- **WHEN** A user submits Chinese text
- **THEN** The text is read as UTF-8 and not garbled

### Requirement: Serve the welcome page at the directory root [LDG-L0-22-038]
ID: SWHJ9-R-0195
Recovered from: LDG-L0-22-038
WHEN a request arrives for the directory root of the application THEN the system SHALL show the welcome page.

#### Scenario: Directory root
ID: SWHJ9-R-0195.02
- **GIVEN** the application is running
- **WHEN** a visitor requests the directory root
- **THEN** the welcome page is shown

### Requirement: Show the advice banner for customers who want it [LDG-L0-23-001]
ID: SWHJ9-R-1038
Recovered from: LDG-L0-23-001
GIVEN the customer's profile says the banner is wanted, the system SHALL show in the advice banner area the banner image of the customer's favorite category, placed in a table. OTHERWISE the system SHALL show nothing in that area.

#### Scenario: Preference on
ID: SWHJ9-R-1038.02
- **GIVEN** The customer profile wants the banner and the favorite category is fish
- **WHEN** The advice banner is shown
- **THEN** The fish banner image is shown in a table

#### Scenario: Preference off
ID: SWHJ9-R-1038.03
- **GIVEN** The customer profile does not want the banner
- **WHEN** The advice banner is shown
- **THEN** Nothing is shown

### Requirement: English banner [LDG-L0-23-002]
ID: SWHJ9-R-0196
Recovered from: LDG-L0-23-002
The system SHALL show on the banner a search form with a text box for keywords (size 8) and a `Search` button that submits to the search page, links `Account` and `Cart`, a `Sign out` link WHEN the user is signed on and otherwise a `Sign in` link, and the logo image with alt text `Java Pet Store Demo logo` linking to the main page.

#### Scenario: Signed-on user
ID: SWHJ9-R-0196.02
- **GIVEN** the user is signed on
- **WHEN** the banner is shown
- **THEN** Sign out is shown and Sign in is not

#### Scenario: Anonymous user
ID: SWHJ9-R-0196.03
- **GIVEN** the user is not signed on
- **WHEN** the banner is shown
- **THEN** Sign in is shown and Sign out is not

#### Scenario: Search and links
ID: SWHJ9-R-0196.04
- **GIVEN** the banner is shown
- **WHEN** the user types a keyword and presses Search
- **THEN** the search page opens with those keywords; Account and Cart links are shown

#### Scenario: Logo
ID: SWHJ9-R-0196.05
- **GIVEN** the banner is shown
- **WHEN** the logo with alt text Java Pet Store Demo logo is clicked
- **THEN** the main page opens

### Requirement: Offer language change flags [LDG-L0-23-003]
ID: SWHJ9-R-1039
Recovered from: LDG-L0-23-003
The system SHALL offer a flag to change the language to English with the text `Change the Language to English`, a flag for Japanese with the text `Change the Language to Japanese` and a flag for Chinese with the text `Change the Language to Chinese`. Choosing a flag SHALL change the language to en_US, ja_JP or zh_CN respectively.

#### Scenario: Three flags
ID: SWHJ9-R-1039.02
- **GIVEN** A page with the banner
- **WHEN** The banner is shown
- **THEN** Three flags with the three texts are offered

#### Scenario: Choose Japanese
ID: SWHJ9-R-1039.03
- **GIVEN** The language is English
- **WHEN** The user chooses the Japanese flag
- **THEN** The pages are shown in ja_JP

### Requirement: English category product listing [LDG-L0-24-001]
ID: SWHJ9-R-0197
Recovered from: LDG-L0-24-001
The system SHALL, on the English category product listing, use the start position and count from the request when a count is given, and otherwise start at 0 with a count of 2. The system SHALL always show the products in locale en_US for the category id from the request. The category page SHALL be cached separately for each category, start and count, so a request never shows another category's or page's content.

#### Scenario: Count given
ID: SWHJ9-R-0197.02
- **GIVEN** a request for category DOGS with start 2 and count 4
- **WHEN** the page is shown
- **THEN** products from position 2 are shown, up to 4

#### Scenario: No count
ID: SWHJ9-R-0197.03
- **GIVEN** a request for category DOGS without a count
- **WHEN** the page is shown
- **THEN** products from position 0 are shown, up to 2

#### Scenario: Cached per category and page
ID: SWHJ9-R-0197.04
- **GIVEN** the page for DOGS start 0 count 2 was shown recently
- **WHEN** the page for FISH start 0 count 2 and the page for DOGS start 2 count 2 are requested
- **THEN** each shows its own content and not the cached DOGS page

### Requirement: List products of a category with paging [LDG-L0-24-002]
ID: SWHJ9-R-1040
Recovered from: LDG-L0-24-002
The system SHALL title the category page `Products for this Category` and list each product as a link to its product page showing its name and description. GIVEN a previous page is available, the system SHALL show a `Previous` link to the page that starts at the previous page start and has the requested page size. GIVEN a next page is available, the system SHALL show a `Next` link to the page that starts at the next page start and has the same requested page size. Previous and Next SHALL use the same page size.

#### Scenario: Products listed
ID: SWHJ9-R-1040.02
- **GIVEN** A category with products
- **WHEN** The page is shown
- **THEN** The title is `Products for this Category` and each product is a link with name and description

#### Scenario: Previous and next page size
ID: SWHJ9-R-1040.03
- **GIVEN** The requested page size is 2 and both neighbours exist
- **WHEN** The page is shown
- **THEN** Both Previous and Next lead to pages of 2 products

#### Scenario: No neighbours
ID: SWHJ9-R-1040.04
- **GIVEN** Only one page exists
- **WHEN** The page is shown
- **THEN** Neither link is shown

### Requirement: Cache the category page per category and page [LDG-L0-24-003]
ID: SWHJ9-R-2834
Recovered from: LDG-L0-24-003
The system SHALL keep the category page output for 300000 ms, stored separately for each category id, start and count, so that a request never shows the content of another category or page.

#### Scenario: Different category
ID: SWHJ9-R-2834.02
- **GIVEN** the page of category BIRDS was shown within the last 300000 ms
- **WHEN** the page of category FISH is requested
- **THEN** the page of category FISH is shown

#### Scenario: Different page
ID: SWHJ9-R-2834.03
- **GIVEN** the page with start 0 and count 2 of a category was shown within the last 300000 ms
- **WHEN** the page with start 2 and count 2 is requested
- **THEN** the content of start 2 is shown

#### Scenario: Same request again
ID: SWHJ9-R-2834.04
- **GIVEN** the page with a category id, start and count was shown within the last 300000 ms
- **WHEN** the same request is made
- **THEN** the same content is shown

### Requirement: Show the footer with disclaimer [LDG-L0-27-005]
ID: SWHJ9-R-1041
Recovered from: LDG-L0-27-005
The system SHALL show a footer with the disclaimer that `The Java Pet Store Demo is` a fictional sample application from the Java BluePrints for the Enterprise, linking to http://java.sun.com/blueprints/enterprise/. The footer SHALL link `Java BluePrints for the Enterprise`, `Java Software` (http://java.sun.com) and `Sun Microsystems` (http://sun.com), and show `© 2003 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

#### Scenario: Disclaimer
ID: SWHJ9-R-1041.02
- **GIVEN** Any page with the footer
- **WHEN** The footer is shown
- **THEN** The disclaimer links to http://java.sun.com/blueprints/enterprise/

#### Scenario: Links and copyright
ID: SWHJ9-R-1041.03
- **GIVEN** Any page with the footer
- **WHEN** The footer is shown
- **THEN** The three links and the copyright line are shown

### Requirement: Show a friendly server error page [LDG-L0-28-001]
ID: SWHJ9-R-1042
Recovered from: LDG-L0-28-001
The system SHALL show, when a server error occurs in a screen, an error page with the heading `Server Error` and the text `Oops! Your request cannot be completed. The server got the following error.` followed by `Please notify the administrator. Thank you.` The page SHALL NOT show the exception message or the stack trace. The system SHALL write the full details of the error to the server log.

#### Scenario: Error page
ID: SWHJ9-R-1042.02
- **GIVEN** A server error occurs
- **WHEN** The user's page is replaced by the error page
- **THEN** The user sees the friendly text and the instruction to notify the administrator

#### Scenario: No details
ID: SWHJ9-R-1042.03
- **GIVEN** A server error with a message and stack trace
- **WHEN** The error page is shown
- **THEN** Neither message nor stack trace is on the page

#### Scenario: Logged
ID: SWHJ9-R-1042.04
- **GIVEN** A server error occurs
- **WHEN** The error page is shown
- **THEN** The server log holds the message and the full stack trace

### Requirement: Show the welcome page [LDG-L0-28-002]
ID: SWHJ9-R-1043
Recovered from: LDG-L0-28-002
The system SHALL show a welcome page titled `Java[tm] Pet Store Demo 1.3.2` with the banner `Java Pet Store Demo 1.3.2`, a link `Java BluePrints for the Enterprise` and the heading `Java Pet Store Demo 1.3.2`. The page SHALL describe the demo as a sample application (`The Java Pet Store Demo is a sample application brought to `) the reader from the Java BluePrints for the Enterprise program at `Java Software`, `Sun Microsystems`, demonstrating J2EE capabilities. The footer SHALL show `Copyright © 2003 Sun Microsystems, Inc. All Rights Reserved.`

#### Scenario: Title and heading
ID: SWHJ9-R-1043.02
- **GIVEN** A visitor opens the welcome page
- **WHEN** It is shown
- **THEN** The title, banner and heading read as stated

#### Scenario: Description and footer
ID: SWHJ9-R-1043.03
- **GIVEN** A visitor opens the welcome page
- **WHEN** It is shown
- **THEN** The description starting with The Java Pet Store Demo is a sample application brought to, its links and the copyright footer are shown

### Requirement: Offer the start links on the welcome page [LDG-L0-28-003]
ID: SWHJ9-R-1044
Recovered from: LDG-L0-28-003
The system SHALL offer on the welcome page: the text `To start using the demo, ` followed by an `enter the store` link that opens the store and populates the database automatically on first use; the text `You may also forcefully ` followed by a link `repopulate the demo's database` that repopulates the database, with the warning `(Be prepared to wait for a while as the database is populated.)`; and the text `You can also use the ` followed by a link to the `administrator client`. The administrator client link SHALL be built relative to the application's context path.

#### Scenario: Enter the store
ID: SWHJ9-R-1044.02
- **GIVEN** The welcome page is shown
- **WHEN** The user follows `enter the store`
- **THEN** The store opens and the database is populated if it was empty

#### Scenario: Repopulate
ID: SWHJ9-R-1044.03
- **GIVEN** The welcome page is shown
- **WHEN** The user follows `repopulate the demo's database`
- **THEN** The database is populated again and the warning about waiting was shown beside the link

#### Scenario: Administrator link
ID: SWHJ9-R-1044.04
- **GIVEN** The application is deployed under any context path
- **WHEN** The user follows `administrator client`
- **THEN** The administrator client opens under that same context path

### Requirement: English item page [LDG-L0-28-005]
ID: SWHJ9-R-0198
Recovered from: LDG-L0-28-005
The system SHALL show the item given by the request in the user's selected locale (en_US when none is selected), with its attribute and product name, image, `List Price:` followed by the list cost and `Your Price:` followed by the unit cost, both formatted as currency for that locale. The system SHALL show an `Add to Cart` link that adds the item to the cart and carries the item id.

#### Scenario: Default locale
ID: SWHJ9-R-0198.02
- **GIVEN** a user without a selected locale
- **WHEN** item EST-1 is shown
- **THEN** attribute, product name, image, List Price: and Your Price: appear formatted as en_US currency

#### Scenario: Selected locale
ID: SWHJ9-R-0198.03
- **GIVEN** a user who selected ja_JP
- **WHEN** the item page is shown
- **THEN** item details and the prices are in ja_JP

#### Scenario: Add to cart
ID: SWHJ9-R-0198.04
- **GIVEN** the item page is shown
- **WHEN** Add to Cart is clicked
- **THEN** the item EST-1 is added to the cart

### Requirement: Show the Japanese banner [LDG-L0-28-006]
ID: SWHJ9-R-1046
Recovered from: LDG-L0-28-006
The system SHALL show in the Japanese banner a search form with a keywords text field of size 8 and a submit button `検索`, and links `顧客情報` and `カート`. GIVEN the user is signed on, the system SHALL show a `ログアウト` link; OTHERWISE it SHALL show a `ログイン` link.

#### Scenario: Signed on
ID: SWHJ9-R-1046.02
- **GIVEN** The user is signed on
- **WHEN** The Japanese banner is shown
- **THEN** A `ログアウト` link is shown and no `ログイン` link

#### Scenario: Not signed on
ID: SWHJ9-R-1046.03
- **GIVEN** The user is not signed on
- **WHEN** The Japanese banner is shown
- **THEN** A `ログイン` link is shown

#### Scenario: Search form
ID: SWHJ9-R-1046.04
- **GIVEN** The Japanese banner is shown
- **WHEN** The user looks at it
- **THEN** A keywords field of size 8, the button `検索` and links `顧客情報` and `カート` are shown

### Requirement: Language links and logo [LDG-L0-28-007]
ID: SWHJ9-R-0199
Recovered from: LDG-L0-28-007
The system SHALL offer language-change links for en_US, ja_JP and zh_CN with alt texts `Change the Language to English`, `日本語のJava ペット屋さんデモへ ` and `中文版的Java 宠物商店样板 `. The logo SHALL link to the main page with alt text `Java ペット屋さんデモ ロゴマーク`, and the search form SHALL submit to the search page.

#### Scenario: Language links
ID: SWHJ9-R-0199.02
- **GIVEN** the banner is shown
- **WHEN** the alt texts of the language links are read
- **THEN** they are the three given texts for en_US, ja_JP and zh_CN

#### Scenario: Language change
ID: SWHJ9-R-0199.03
- **GIVEN** the banner is shown
- **WHEN** the ja_JP link is clicked
- **THEN** the locale is changed to ja_JP

#### Scenario: Logo and search
ID: SWHJ9-R-0199.04
- **GIVEN** the banner is shown
- **WHEN** the logo is clicked and a search is submitted
- **THEN** the main page and the search page open respectively

### Requirement: Japanese category product listing [LDG-L0-29-005]
ID: SWHJ9-R-0200
Recovered from: LDG-L0-29-005
WHEN a count is given in the request THEN the system SHALL use the requested start and count, otherwise start 0 and count 2. The system SHALL show products in locale ja_JP under the title `このカテゴリの商品`, each product as a link with its name and description. The Previous link SHALL use the same count as the current page request, as the Next link does, and its start SHALL move back by that count.

#### Scenario: Default paging
ID: SWHJ9-R-0200.02
- **GIVEN** no count in the request
- **WHEN** the page is shown
- **THEN** products from position 0, up to 2, are shown with the title このカテゴリの商品

#### Scenario: Requested paging
ID: SWHJ9-R-0200.03
- **GIVEN** a request with start 4 and count 4
- **WHEN** the page is shown
- **THEN** products from position 4, up to 4, are shown

#### Scenario: Previous link
ID: SWHJ9-R-0200.04
- **GIVEN** the page shows start 4 with count 4
- **WHEN** the Previous link is read
- **THEN** it has start 0 and count 4

#### Scenario: Product entries
ID: SWHJ9-R-0200.05
- **GIVEN** products exist
- **WHEN** the page is shown
- **THEN** each product appears as a link with name and description

### Requirement: Japanese paging links [LDG-L0-29-006]
ID: SWHJ9-R-0201
Recovered from: LDG-L0-29-006
WHEN a previous page is available THEN the system SHALL show a `前へ` link whose start is that of the previous page and whose count is the same as the current page request. WHEN a next page is available THEN the system SHALL show a `次へ` link with the start of the next page and a count equal to the page size.

#### Scenario: Previous with same count
ID: SWHJ9-R-0201.02
- **GIVEN** the current request has start 4 and count 4
- **WHEN** the page is shown
- **THEN** 前へ has start 0 and count 4

#### Scenario: Next link
ID: SWHJ9-R-0201.03
- **GIVEN** a next page exists and the page size is 2
- **WHEN** the page is shown
- **THEN** 次へ has the next start and count 2

#### Scenario: First page
ID: SWHJ9-R-0201.04
- **GIVEN** the start is 0
- **WHEN** the page is shown
- **THEN** no 前へ link is shown

### Requirement: Show the Japanese footer [LDG-L0-34-001]
ID: SWHJ9-R-1047
Recovered from: LDG-L0-34-001
The system SHALL show in the Japanese footer the description text `Java ペット屋さんでもは` ... `をご覧ください。` stating the pet store is a sample application of Java BluePrints for the Enterprise, with a link whose text and target are both http://java.sun.com/j2ee/blueprints/. It SHALL show a link row (`Java BluePrints for the Enterprise`, `Java Software`, `Sun Microsystems`) and the copyright notice `© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

#### Scenario: Link text equals target
ID: SWHJ9-R-1047.02
- **GIVEN** The Japanese footer is shown
- **WHEN** The user inspects the blueprints link
- **THEN** Its text and its target are http://java.sun.com/j2ee/blueprints/

#### Scenario: Links and copyright
ID: SWHJ9-R-1047.03
- **GIVEN** The Japanese footer is shown
- **WHEN** The user looks at it
- **THEN** The three links and the copyright notice are shown

### Requirement: Japanese server error page [LDG-L0-34-002]
ID: SWHJ9-R-0202
Recovered from: LDG-L0-34-002
The system SHALL show the Japanese page for server errors, with the heading `サーバエラー`, the text `あなたのリクエストは正常に終了しませんでした。` and the request `システム管理者にお問い合わせ下さい。`. The system SHALL escape any message text it shows and SHALL NOT show a stack trace to the end user. The details of the error SHALL be logged for administrators only.

#### Scenario: Friendly page
ID: SWHJ9-R-0202.02
- **GIVEN** a server error occurs
- **WHEN** the error page is shown
- **THEN** the heading, the request-failed text and the contact-administrator text are shown

#### Scenario: No stack trace
ID: SWHJ9-R-0202.03
- **GIVEN** the error has a stack trace
- **WHEN** the error page is shown
- **THEN** no stack trace is on the page and the details are in the error log

#### Scenario: Message escaped
ID: SWHJ9-R-0202.04
- **GIVEN** the error message contains <script>
- **WHEN** the page is shown
- **THEN** any message text appears escaped and no script runs

### Requirement: Japanese item page [LDG-L0-34-003]
ID: SWHJ9-R-0203
Recovered from: LDG-L0-34-003
The system SHALL show the item requested by item id in locale ja_JP, with the item attribute and product name, the page title showing the item attribute followed by the product name, and the item's image. The system SHALL show the list cost under `定価:` and the unit cost under `今日の値段:`, both formatted as Japanese currency. The system SHALL show a link `カートに追加` that adds the item to the cart.

#### Scenario: Item content
ID: SWHJ9-R-0203.02
- **GIVEN** item EST-1 exists in ja_JP
- **WHEN** its page is shown
- **THEN** attribute and product name, image and the title with attribute then product name appear

#### Scenario: Prices
ID: SWHJ9-R-0203.03
- **GIVEN** list cost 16.50 and unit cost 12.00
- **WHEN** the page is shown
- **THEN** 定価: and 今日の値段: show the amounts as Japanese currency

#### Scenario: Add to cart
ID: SWHJ9-R-0203.04
- **GIVEN** the page is shown
- **WHEN** カートに追加 is clicked
- **THEN** the item is added to the cart

### Requirement: Japanese favorites list [LDG-L0-34-004]
ID: SWHJ9-R-0204
Recovered from: LDG-L0-34-004
GIVEN the customer's favorites preference is true WHEN the Japanese page is shown THEN the system SHALL show the favorites list, otherwise nothing. The list SHALL hold the products of the customer's favorite category in locale ja_JP, only the first 10, under the title `お気に入りのペット` and the subtitle `ここであなたのお気に入りのペットを購入できます。`, each product as a link to its product page labelled with the product name.

#### Scenario: Preference true
ID: SWHJ9-R-0204.02
- **GIVEN** preference true and a favorite category with 12 products
- **WHEN** the page is shown
- **THEN** title, subtitle and links for the first 10 products are shown

#### Scenario: Preference not true
ID: SWHJ9-R-0204.03
- **GIVEN** preference is not true
- **WHEN** the page is shown
- **THEN** no favorites list is shown

### Requirement: Show the Japanese product page [LDG-L0-35-001]
ID: SWHJ9-R-1048
Recovered from: LDG-L0-35-001
The system SHALL, on the Japanese product page, take the page start and page size from the request when a page size is given; OTHERWISE it SHALL start at 0 with page size 2. The system SHALL show the page in locale ja_JP for the product requested, list the items of that product and show the title `この商品に相当するアイテム`. The system SHALL keep the page output for 300000 ms, separately for each product, start and page size, so a visitor always sees the product and page requested.

#### Scenario: Defaults
ID: SWHJ9-R-1048.02
- **GIVEN** A request for a product without page size
- **WHEN** The page is shown
- **THEN** It starts at 0 with 2 items

#### Scenario: Requested page
ID: SWHJ9-R-1048.03
- **GIVEN** A request for start 2 and page size 2
- **WHEN** The page is shown
- **THEN** Items 3 and 4 are shown

#### Scenario: Different products within 5 minutes
ID: SWHJ9-R-1048.04
- **GIVEN** Product A was shown a minute ago
- **WHEN** Product B is requested
- **THEN** Product B's items are shown, not product A's

#### Scenario: Different page within 5 minutes
ID: SWHJ9-R-1048.05
- **GIVEN** Page start 0 of a product was shown a minute ago
- **WHEN** Page start 2 of the same product is requested
- **THEN** The items of start 2 are shown

### Requirement: List items on the Japanese product page [LDG-L0-35-002]
ID: SWHJ9-R-1049
Recovered from: LDG-L0-35-002
The system SHALL, for each item of the page, show a row with a link to the item showing its attribute and product name, its description, its unit cost as Japanese currency (the price the customer pays, the same price the search page shows) and an add-to-cart link `カートに追加` that adds the item to the cart. WHEN a previous page is available THEN the system SHALL show a link `前へ` to the product page with the start of the previous page and page size 2. WHEN a next page is available THEN the system SHALL show a link `次へ` to the product page with the start of the next page and a page size equal to the current page size.

#### Scenario: Item row
ID: SWHJ9-R-1049.02
- **GIVEN** An item with list cost 12.00 and unit cost 10.00
- **WHEN** The product page is shown
- **THEN** The row shows 10.00 as Japanese currency, not 12.00

#### Scenario: Previous link
ID: SWHJ9-R-1049.03
- **GIVEN** The page starts at 2
- **WHEN** The page is shown
- **THEN** `前へ` leads to start 0 with page size 2

#### Scenario: Next link
ID: SWHJ9-R-1049.04
- **GIVEN** More items follow
- **WHEN** The page is shown
- **THEN** `次へ` leads to the start after the shown items with the current page size

#### Scenario: Add to cart
ID: SWHJ9-R-1049.05
- **GIVEN** An item row
- **WHEN** The user follows `カートに追加`
- **THEN** The item is added to the cart

### Requirement: Cache the product page per product and page [LDG-L0-35-003]
ID: SWHJ9-R-2835
Recovered from: LDG-L0-35-003
The system SHALL keep the product page output for 300000 ms, stored separately for each product id, start and count, so that each product and page is stored and served separately. WHEN no items exist, the system SHALL show only the title and an empty table, with no empty-result message.

#### Scenario: Different product
ID: SWHJ9-R-2835.02
- **GIVEN** the page of one product was shown within the last 300000 ms
- **WHEN** the page of another product is requested
- **THEN** the other product's items are shown

#### Scenario: Different page
ID: SWHJ9-R-2835.03
- **GIVEN** the first page of a product was shown within the last 300000 ms
- **WHEN** its second page is requested
- **THEN** the items of the second page are shown

#### Scenario: No items
ID: SWHJ9-R-2835.04
- **GIVEN** a product with no items
- **WHEN** its page is shown
- **THEN** only the title and an empty table are shown

### Requirement: Show Japanese search results [LDG-L0-35-004]
ID: SWHJ9-R-1050
Recovered from: LDG-L0-35-004
The system SHALL, on the Japanese search page, take start and page size from the request when a page size is given; OTHERWISE it SHALL start at 0 with page size 2. It SHALL search in locale ja_JP with the keywords the user entered. WHEN the keywords are empty or no result is found THEN the system SHALL show `該当する商品は見つかりません。`. WHEN results exist THEN the system SHALL show the heading `検索の結果:` and a line with the keywords in bold followed by `をキーワードに検索した該当するアイテム`.

#### Scenario: No keywords
ID: SWHJ9-R-1050.02
- **GIVEN** Empty keywords
- **WHEN** Search is requested
- **THEN** `該当する商品は見つかりません。` is shown

#### Scenario: No match
ID: SWHJ9-R-1050.03
- **GIVEN** Keywords that match nothing
- **WHEN** Search is requested
- **THEN** `該当する商品は見つかりません。` is shown

#### Scenario: Results
ID: SWHJ9-R-1050.04
- **GIVEN** Keywords that match items
- **WHEN** Search is requested
- **THEN** `検索の結果:` and the bold keywords followed by `をキーワードに検索した該当するアイテム` are shown

#### Scenario: Default paging
ID: SWHJ9-R-1050.05
- **GIVEN** A request without page size
- **WHEN** Results are shown
- **THEN** At most 2 items from start 0 are shown

### Requirement: Show Japanese search results [LDG-L0-35-005]
ID: SWHJ9-R-2836
Recovered from: LDG-L0-35-005
The system SHALL, for each item in the Japanese search results, show a row with a link to the item showing its attribute followed by the product name, the description, the unit cost (not the list cost) as Japanese currency, and an add-to-cart link `カートに追加`. WHEN a previous page is available, the system SHALL show a link `前へ` to the search page with the keywords, the previous start and count 2. WHEN a next page is available, the system SHALL show a link `次へ` with the keywords, the next start and a count equal to the page size. The product page and the search page SHALL show the same price for an item, the unit cost, which is the price the customer pays.

#### Scenario: Result row
ID: SWHJ9-R-2836.02
- **GIVEN** a search finds an item with list cost 20 and unit cost 15
- **WHEN** the Japanese search page is shown
- **THEN** the row shows the unit cost 15 as Japanese currency and not 20

#### Scenario: Previous link
ID: SWHJ9-R-2836.03
- **GIVEN** the results page starts at 4
- **WHEN** the page is shown
- **THEN** a link `前へ` carries the keywords, the previous start and count 2

#### Scenario: Next link
ID: SWHJ9-R-2836.04
- **GIVEN** more results follow on a page of size 2
- **WHEN** the page is shown
- **THEN** a link `次へ` carries the keywords, the next start and count 2

#### Scenario: Same price on product page
ID: SWHJ9-R-2836.05
- **GIVEN** an item with unit cost 15
- **WHEN** the product page and the search page show it
- **THEN** both show 15

### Requirement: Show the Japanese sidebar [LDG-L0-36-001]
ID: SWHJ9-R-1051
Recovered from: LDG-L0-36-001
The system SHALL show the Japanese sidebar with the heading `ペット`. GIVEN categories exist in the catalog, it SHALL list one per line a link to the category page for each category showing the category name in locale ja_JP, for the first 5 categories starting at `0`.

#### Scenario: Heading
ID: SWHJ9-R-1051.02
- **GIVEN** The Japanese sidebar
- **WHEN** It is shown
- **THEN** The heading is `ペット`

#### Scenario: Five categories
ID: SWHJ9-R-1051.03
- **GIVEN** Seven categories exist
- **WHEN** It is shown
- **THEN** The first 5 are listed in ja_JP, one per line, each linking to its category page

### Requirement: Japanese page layout [LDG-L0-37-001]
ID: SWHJ9-R-0206
Recovered from: LDG-L0-37-001
The system SHALL lay out the Japanese page as a title, then a banner row, then a row with a sidebar column (20% wide), a body column (60% wide) and a My List column, then an advice banner row and a footer row, and SHALL serve it as HTML in UTF-8 (`text/html;charset=UTF-8`).

#### Scenario: Layout order
ID: SWHJ9-R-0206.02
- **GIVEN** a Japanese page
- **WHEN** it is shown
- **THEN** title, banner, then sidebar, body and My List side by side, then advice banner and footer appear

#### Scenario: Column widths
ID: SWHJ9-R-0206.03
- **GIVEN** the page is shown
- **WHEN** the layout is measured
- **THEN** sidebar is 20% and body is 60% wide

#### Scenario: Encoding
ID: SWHJ9-R-0206.04
- **GIVEN** a request for the page
- **WHEN** the response is read
- **THEN** content type is text/html;charset=UTF-8

### Requirement: Show the pet selection map [LDG-L0-37-002]
ID: SWHJ9-R-2837
Recovered from: LDG-L0-37-002
The system SHALL show a splash image with the alt text `Pet Selection Map`, 350 wide by 355 high. The image SHALL be clickable with regions that lead to the page of a category: two regions for Birds and one each for Fish, Dogs, Reptiles and Cats, with the region labels `Birds`, `Fish`, `Dogs`, `Reptiles` and `Cats`.

#### Scenario: Splash image shown
ID: SWHJ9-R-2837.02
- **GIVEN** the main page
- **WHEN** it is shown
- **THEN** the splash image of 350 by 355 with alt text `Pet Selection Map` is shown

#### Scenario: Click a region
ID: SWHJ9-R-2837.03
- **GIVEN** the splash image is shown
- **WHEN** the user clicks the Fish region
- **THEN** the page of the FISH category is shown

#### Scenario: Birds regions
ID: SWHJ9-R-2837.04
- **GIVEN** the splash image is shown
- **WHEN** the user clicks either Birds region
- **THEN** the page of the BIRDS category is shown

### Requirement: My List panel [LDG-L0-37-003]
ID: SWHJ9-R-0207
Recovered from: LDG-L0-37-003
The system SHALL show the My List panel only WHEN the customer's My List preference is true, otherwise nothing. The panel SHALL list products of the customer's favorite category formatted in the customer's own locale. The number of products shown SHALL be a configurable page size (10 by default) and the panel SHALL offer a way to reach the remaining products.

#### Scenario: Panel hidden
ID: SWHJ9-R-0207.02
- **GIVEN** preference not true
- **WHEN** a page is shown
- **THEN** no My List panel appears

#### Scenario: Own locale
ID: SWHJ9-R-0207.03
- **GIVEN** preference true and the customer locale ja_JP
- **WHEN** the panel is shown
- **THEN** the product text is in ja_JP

#### Scenario: Page size and rest
ID: SWHJ9-R-0207.04
- **GIVEN** page size 10 and a category with 25 products
- **WHEN** the panel is shown
- **THEN** 10 products are shown and a way to reach the other 15 is offered

#### Scenario: Changed page size
ID: SWHJ9-R-0207.05
- **GIVEN** page size set to 5
- **WHEN** the panel is shown
- **THEN** 5 products are shown

### Requirement: Show the My List panel [LDG-L0-37-004]
ID: SWHJ9-R-1052
Recovered from: LDG-L0-37-004
The system SHALL show the My List panel with the heading `My List` and, for each product listed, a link labelled with the product name that opens that product's page.

#### Scenario: Panel links
ID: SWHJ9-R-1052.02
- **GIVEN** Two products are listed
- **WHEN** The panel is shown
- **THEN** Each product name is a link to that product's page

#### Scenario: Heading
ID: SWHJ9-R-1052.03
- **GIVEN** The panel is shown
- **WHEN** The user looks at it
- **THEN** The heading is `My List`

### Requirement: Show the English product page [LDG-L0-38-001]
ID: SWHJ9-R-1053
Recovered from: LDG-L0-38-001
The system SHALL, on the English product page, take page start and size from the request when a page size is given; OTHERWISE for a new product listing it SHALL start at 0 with page size 2. It SHALL always use locale en_US, show the items of the requested product, and keep the page output for 300000 ms separately for each product, start and page size, so each request shows its own product and page.

#### Scenario: New listing
ID: SWHJ9-R-1053.02
- **GIVEN** A product is opened without page position
- **WHEN** The page is shown
- **THEN** Items start at 0 with 2 items

#### Scenario: Another product
ID: SWHJ9-R-1053.03
- **GIVEN** Product A was shown a minute ago
- **WHEN** Product B is requested
- **THEN** Product B's items are shown

#### Scenario: Another page
ID: SWHJ9-R-1053.04
- **GIVEN** Start 0 was shown a minute ago
- **WHEN** Start 2 is requested
- **THEN** The items from start 2 are shown

### Requirement: Show the items of a product [LDG-L0-38-002]
ID: SWHJ9-R-2838
Recovered from: LDG-L0-38-002
The system SHALL show the title `Items for this Product` on the product page. For each item in the page results the system SHALL show a link to the item page with the attribute and product name, the description, the list cost formatted as currency, and an `Add to Cart` link that adds the item to the cart. GIVEN no items WHEN the page is shown THEN the system SHALL show the title and an empty table, with no empty-result message.

#### Scenario: Items listed
ID: SWHJ9-R-2838.02
- **GIVEN** a product with two items
- **WHEN** the product page is shown
- **THEN** each item has a link, description, list cost as currency and an `Add to Cart` link

#### Scenario: Add to cart
ID: SWHJ9-R-2838.03
- **GIVEN** an item row is shown
- **WHEN** the user follows `Add to Cart`
- **THEN** that item is added to the cart

#### Scenario: No items
ID: SWHJ9-R-2838.04
- **GIVEN** a product without items
- **WHEN** the page is shown
- **THEN** the title and an empty table are shown without a message

### Requirement: English product page paging and cache [LDG-L0-38-003]
ID: SWHJ9-R-0208
Recovered from: LDG-L0-38-003
GIVEN a previous page is available THEN the system SHALL show a `Previous` link with the start of the previous page and count 2. GIVEN a next page is available THEN the system SHALL show a `Next` link with the start of the next page and a count equal to the current page size. The English product page SHALL be cached for 300000 ms separately for each product id, start and count, so each request shows its own product and page.

#### Scenario: Previous link
ID: SWHJ9-R-0208.02
- **GIVEN** a previous page exists
- **WHEN** the page is shown
- **THEN** Previous has the previous start and count 2

#### Scenario: Next link
ID: SWHJ9-R-0208.03
- **GIVEN** a next page exists
- **WHEN** the page is shown
- **THEN** Next has the next start and a count equal to the page size

#### Scenario: Cache per product and page
ID: SWHJ9-R-0208.04
- **GIVEN** product A page 0 was shown recently
- **WHEN** product B page 0 and product A page 2 are requested within 300000 ms
- **THEN** each shows its own content

### Requirement: English search page [LDG-L0-38-004]
ID: SWHJ9-R-0209
Recovered from: LDG-L0-38-004
The system SHALL, on the search page, use the start and count from the request when a count is given, otherwise start 0 and count 2. The system SHALL use locale en_US, search with the keywords the user entered and show the items found. GIVEN the keywords are empty or the result size is 0 THEN the system SHALL show `No results were found for your search.` and SHALL NOT show the item table or the Previous and Next links.

#### Scenario: No keywords
ID: SWHJ9-R-0209.02
- **GIVEN** empty keywords
- **WHEN** the page is shown
- **THEN** the message is shown and no table or paging links

#### Scenario: No match
ID: SWHJ9-R-0209.03
- **GIVEN** keywords that match nothing
- **WHEN** the page is shown
- **THEN** the message is shown and no table or paging links

#### Scenario: Default paging
ID: SWHJ9-R-0209.04
- **GIVEN** no count in the request
- **WHEN** results are shown
- **THEN** items from position 0, up to 2, are shown

### Requirement: English search results [LDG-L0-38-005]
ID: SWHJ9-R-0210
Recovered from: LDG-L0-38-005
GIVEN results exist THEN the system SHALL show `Search Results:` and `Items matching any of:` followed by the keywords in bold. For each item it SHALL show a link to the item with attribute and product name, the description, the unit cost as currency (not the list cost) and an `Add to Cart` link that adds the item to the cart.

#### Scenario: Result row
ID: SWHJ9-R-0210.02
- **GIVEN** a search matches an item
- **WHEN** results are shown
- **THEN** the headings, bold keywords, item link, description, unit cost and Add to Cart appear

#### Scenario: Price is unit cost
ID: SWHJ9-R-0210.03
- **GIVEN** list cost 16.50 and unit cost 12.00
- **WHEN** results are shown
- **THEN** 12.00 is displayed as currency and 16.50 is not

### Requirement: Page links on the search page [LDG-L0-38-006]
ID: SWHJ9-R-1054
Recovered from: LDG-L0-38-006
GIVEN a previous page is available, the system SHALL show on the search page a `Previous` link carrying the keywords, the start of the previous page and page size 2. GIVEN a next page is available, it SHALL show a `Next` link carrying the keywords, the start of the next page and the same fixed page size 2.

#### Scenario: Previous
ID: SWHJ9-R-1054.02
- **GIVEN** Results at start 2
- **WHEN** The page is shown
- **THEN** `Previous` leads to start 0 with the same keywords and page size 2

#### Scenario: Next
ID: SWHJ9-R-1054.03
- **GIVEN** More results follow
- **WHEN** The page is shown
- **THEN** `Next` leads to the following start with the same keywords and page size 2

### Requirement: Show the English sidebar [LDG-L0-39-001]
ID: SWHJ9-R-1055
Recovered from: LDG-L0-39-001
The system SHALL show a sidebar with the header `Pets` and, for each category in the catalog, one line holding a link to that category's page showing the category name.

#### Scenario: Categories
ID: SWHJ9-R-1055.02
- **GIVEN** Three categories
- **WHEN** The sidebar is shown
- **THEN** The header is `Pets` and three lines each hold a link with the category name

### Requirement: English sidebar cached for all users [LDG-L0-39-002]
ID: SWHJ9-R-0211
Recovered from: LDG-L0-39-002
The system SHALL show in the English sidebar the first 5 categories in locale en_US, and SHALL keep the sidebar for 300000 ms and show the same sidebar to all users within that time, so category changes made within 300000 ms do not appear.

#### Scenario: Five categories
ID: SWHJ9-R-0211.02
- **GIVEN** 7 categories exist
- **WHEN** the sidebar is shown
- **THEN** 5 categories are listed

#### Scenario: Cached
ID: SWHJ9-R-0211.03
- **GIVEN** the sidebar was shown and a category is renamed
- **WHEN** it is requested within 300000 ms
- **THEN** the old name is still shown

#### Scenario: After expiry
ID: SWHJ9-R-0211.04
- **GIVEN** 300000 ms passed
- **WHEN** it is requested
- **THEN** the new name is shown

### Requirement: Common storefront page layout [LDG-L0-40-001]
ID: SWHJ9-R-2839
Recovered from: LDG-L0-40-001
The system SHALL lay out every storefront page with the title first, then the banner across the top, then in one row the sidebar (20% width), the body (60% width) and the mylist, then the advicebanner and the footer across the bottom. The page title SHALL come from the screen being shown. The page SHALL be rendered as `text/html;charset=UTF-8` with a white background `#FFFFFF`.

#### Scenario: Layout order
ID: SWHJ9-R-2839.02
- **GIVEN** any storefront page
- **WHEN** it is shown
- **THEN** title, banner, a row of sidebar, body and mylist, then advicebanner and footer appear in that order

#### Scenario: Widths
ID: SWHJ9-R-2839.03
- **GIVEN** any storefront page
- **WHEN** it is shown
- **THEN** the sidebar is 20% and the body 60% wide

#### Scenario: Encoding and background
ID: SWHJ9-R-2839.04
- **GIVEN** any storefront page
- **WHEN** it is delivered
- **THEN** its type is `text/html;charset=UTF-8` and the background is `#FFFFFF`

### Requirement: Chinese banner [LDG-L0-40-002]
ID: SWHJ9-R-0212
Recovered from: LDG-L0-40-002
The system SHALL show in the Chinese banner a search form with a keywords text field (size 8) and a submit button labelled `检索` that submits to the search page, and links labelled `顾客情报` and `购物筐`. GIVEN the user is signed on THEN it SHALL show a sign-off link `登录出`. GIVEN the user is not signed on THEN it SHALL show a sign-on link `登录进入` to the sign-on welcome page.

#### Scenario: Signed on
ID: SWHJ9-R-0212.02
- **GIVEN** the user is signed on
- **WHEN** the banner is shown
- **THEN** 登录出 is shown and signs the user off

#### Scenario: Not signed on
ID: SWHJ9-R-0212.03
- **GIVEN** the user is not signed on
- **WHEN** the banner is shown
- **THEN** 登录进入 is shown and opens the sign-on welcome page

#### Scenario: Search
ID: SWHJ9-R-0212.04
- **GIVEN** the banner is shown
- **WHEN** keywords are entered and 检索 pressed
- **THEN** the search page opens with those keywords

### Requirement: Show the logo and language flags in the banner [LDG-L0-40-003]
ID: SWHJ9-R-2840
Recovered from: LDG-L0-40-003
The system SHALL show in the banner the logo image linking to the main page with the alt text `Java 样板宠物商店标志`. The system SHALL offer three language flag links for en_US, ja_JP and zh_CN with the alt texts `Change the Language to English`, `日本語のJava ペット屋さんデモへ ` and `中文版的Java 宠物商店样板 `. WHEN a flag is clicked, the system SHALL change the user's locale to that flag's locale.

#### Scenario: Logo
ID: SWHJ9-R-2840.02
- **GIVEN** any page with the banner
- **WHEN** the user clicks the logo
- **THEN** the main page is shown

#### Scenario: Flag changes locale
ID: SWHJ9-R-2840.03
- **GIVEN** the banner shows three flags
- **WHEN** the user clicks the Japanese flag
- **THEN** the locale becomes ja_JP

#### Scenario: Flag texts
ID: SWHJ9-R-2840.04
- **GIVEN** the banner
- **WHEN** it is shown
- **THEN** the three flags carry the three alt texts

### Requirement: Chinese category product listing [LDG-L0-41-001]
ID: SWHJ9-R-0213
Recovered from: LDG-L0-41-001
The system SHALL, on the Chinese category page, use the start and count from the request when a count is given, and otherwise start at 0 with count 2. The system SHALL show products in locale zh_CN for the category id from the request.

#### Scenario: Count given
ID: SWHJ9-R-0213.02
- **GIVEN** a request for a category with start 2 and count 4
- **WHEN** the page is shown
- **THEN** products from position 2, up to 4, are shown in zh_CN

#### Scenario: New listing
ID: SWHJ9-R-0213.03
- **GIVEN** a request without a count
- **WHEN** the page is shown
- **THEN** products from position 0, up to 2, are shown

### Requirement: List the products of a category in Chinese [LDG-L0-41-002]
ID: SWHJ9-R-2841
Recovered from: LDG-L0-41-002
The system SHALL show the page title `这个种类的商品`. The system SHALL list each product in the page results as a link to the product page, labelled with the product name and followed by the description. The system SHALL HTML-escape the product name and description on output.

#### Scenario: Product listed
ID: SWHJ9-R-2841.02
- **GIVEN** a category with a product
- **WHEN** the page is shown
- **THEN** the product name links to its product page, followed by its description

#### Scenario: Escaping
ID: SWHJ9-R-2841.03
- **GIVEN** a product name containing `<b>`
- **WHEN** the page is shown
- **THEN** the text `<b>` is shown literally and not interpreted

### Requirement: Page through the Chinese category products [LDG-L0-41-003]
ID: SWHJ9-R-2842
Recovered from: LDG-L0-41-003
The system SHALL, WHEN a previous page is available, show a link `前一个` for the same category with the start of the previous page and the current page size as count. The system SHALL, WHEN a next page is available, show a link `下一个` for the same category with the start of the next page and the current page size as count. The page size SHALL stay constant while paging.

#### Scenario: Previous keeps page size
ID: SWHJ9-R-2842.02
- **GIVEN** page size 3 and a previous page
- **WHEN** the page is shown
- **THEN** `前一个` carries the previous start and count 3

#### Scenario: Next keeps page size
ID: SWHJ9-R-2842.03
- **GIVEN** page size 3 and a next page
- **WHEN** the page is shown
- **THEN** `下一个` carries the next start and count 3

#### Scenario: Paging back and forth
ID: SWHJ9-R-2842.04
- **GIVEN** the user follows Next then Previous
- **WHEN** the pages are shown
- **THEN** the page size is unchanged

### Requirement: Show the Chinese footer [LDG-L0-45-001]
ID: SWHJ9-R-1056
Recovered from: LDG-L0-45-001
The system SHALL show in the Chinese footer the notice `Java Pet Store Demo是 Java BluePrints for the Enterprise 中的一个虚构样板程序。详细情况请访问 ` followed by a link whose text is `http://java.sun.com/j2ee/blueprints/`. It SHALL also show links `Java BluePrints for the Enterprise`, `Java Software` and `Sun Microsystems`, and the line `© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

#### Scenario: Notice and link
ID: SWHJ9-R-1056.02
- **GIVEN** The Chinese footer
- **WHEN** It is shown
- **THEN** The notice and the link with the address text are shown

#### Scenario: Links and copyright
ID: SWHJ9-R-1056.03
- **GIVEN** The Chinese footer
- **WHEN** It is shown
- **THEN** Three links and the copyright line are shown

### Requirement: Chinese server error page [LDG-L0-45-002]
ID: SWHJ9-R-0214
Recovered from: LDG-L0-45-002
The system SHALL show on the Chinese error page the heading `服务器错误`, the text `你的请求无法完成！` and the text `请与管理员联系，谢谢！`. The system SHALL escape any message it shows and SHALL NOT show the stack trace to end users. Details SHALL be logged for administrators only.

#### Scenario: Friendly page
ID: SWHJ9-R-0214.02
- **GIVEN** a server error occurs
- **WHEN** the Chinese error page is shown
- **THEN** the heading and both texts are shown

#### Scenario: No stack trace
ID: SWHJ9-R-0214.03
- **GIVEN** the error has a stack trace
- **WHEN** the page is shown
- **THEN** no stack trace is on the page and the details are in the error log

#### Scenario: Message escaped
ID: SWHJ9-R-0214.04
- **GIVEN** a message contains <b>
- **WHEN** the page is shown
- **THEN** any message text appears escaped

### Requirement: Show the Chinese item page [LDG-L0-45-003]
ID: SWHJ9-R-2843
Recovered from: LDG-L0-45-003
The system SHALL show the Chinese item page for the item given in the request in locale zh_CN, with the title as the item attribute followed by the product name, the item image, the list price labelled `价格表价格：` and the unit price labelled `给您的价格：`, both formatted as currency for zh_CN. The system SHALL show a link `加入购物筐` that adds the item to the cart. WHEN the item id is missing or the item does not exist, the system SHALL show a clear not-found message instead of a broken page.

#### Scenario: Item shown
ID: SWHJ9-R-2843.02
- **GIVEN** an existing item
- **WHEN** its page is shown
- **THEN** title, image, both labelled prices in zh_CN currency and `加入购物筐` are shown

#### Scenario: Add to cart
ID: SWHJ9-R-2843.03
- **GIVEN** the item page
- **WHEN** the user follows `加入购物筐`
- **THEN** the item is added to the cart

#### Scenario: Missing item id
ID: SWHJ9-R-2843.04
- **GIVEN** a request without an item id
- **WHEN** the page is shown
- **THEN** a not-found message is shown

#### Scenario: Unknown item
ID: SWHJ9-R-2843.05
- **GIVEN** an item id that does not exist
- **WHEN** the page is shown
- **THEN** a not-found message is shown

### Requirement: Chinese favorites list [LDG-L0-45-004]
ID: SWHJ9-R-0215
Recovered from: LDG-L0-45-004
The system SHALL show the favorites list only WHEN the customer's list preference is true, and nothing otherwise. The header SHALL show the title `我喜欢的商品列表` and the subtitle `在这里您可以购买您喜欢的商品`. The list SHALL hold the products of the favorite category in locale zh_CN, each as a link to its product page, and only the first 10 products, with no paging.

#### Scenario: Preference true
ID: SWHJ9-R-0215.02
- **GIVEN** preference true and a favorite category with 12 products
- **WHEN** the page is shown
- **THEN** title, subtitle and links for the first 10 products are shown, with no paging

#### Scenario: Preference not true
ID: SWHJ9-R-0215.03
- **GIVEN** preference not true
- **WHEN** the page is shown
- **THEN** nothing is shown

### Requirement: Page the Chinese product listing [LDG-L0-46-001]
ID: SWHJ9-R-0216
Recovered from: LDG-L0-46-001
The system SHALL, on the Chinese product listing page, use the start position and count from the request when a count is given, and otherwise start at 0 with a count of 2.

#### Scenario: Count given
ID: SWHJ9-R-0216.02
- **GIVEN** a request for the Chinese product listing with start 2 and count 3
- **WHEN** the page is requested
- **THEN** the listing begins at position 2 and shows up to 3 items

#### Scenario: No count given
ID: SWHJ9-R-0216.03
- **GIVEN** a request for the Chinese product listing without a count
- **WHEN** the page is requested
- **THEN** the listing begins at position 0 and shows up to 2 items

### Requirement: Show the Chinese product listing with per-request caching [LDG-L0-46-002]
ID: SWHJ9-R-0217
Recovered from: LDG-L0-46-002
The system SHALL, on the Chinese product listing page, show the items of the product identified in the request in locale zh_CN under the page title `该商品对应的栏目`. The system SHALL keep the page output for 300000 ms separately for each combination of product id, start, count and locale, so a request never shows the content of another product or page.

#### Scenario: Same request within cache time
ID: SWHJ9-R-0217.02
- **GIVEN** the listing of product A, start 0, count 2 was requested less than 300000 ms ago
- **WHEN** the same listing is requested again
- **THEN** the same content is shown

#### Scenario: Different product
ID: SWHJ9-R-0217.03
- **GIVEN** the listing of product A was requested less than 300000 ms ago
- **WHEN** the listing of product B is requested
- **THEN** the items of product B are shown, not those of product A

#### Scenario: Different page position
ID: SWHJ9-R-0217.04
- **GIVEN** the first page of product A was requested less than 300000 ms ago
- **WHEN** the page with start 2 and count 2 of product A is requested
- **THEN** the items at that position are shown, not the first page

### Requirement: List the items of a product in Chinese with paging links [LDG-L0-46-003]
ID: SWHJ9-R-0218
Recovered from: LDG-L0-46-003
The system SHALL show, for each item of the page, a row with a link to the item labelled with the product name, its description, its list cost as currency in zh_CN, and an add-to-cart link `加入购物筐` that adds the item to the cart. WHEN a previous page is available THEN the system SHALL show a link `前一页` to the product listing of the same product with the start of the previous page and count 2. WHEN a next page is available THEN the system SHALL show a link `后一页` with the start of the next page and a count equal to the page size.

#### Scenario: Item row
ID: SWHJ9-R-0218.02
- **GIVEN** a product with items
- **WHEN** the Chinese listing is shown
- **THEN** each item has a row with its link, description, list cost in zh_CN currency and the link `加入购物筐`

#### Scenario: Previous page link
ID: SWHJ9-R-0218.03
- **GIVEN** the page does not start at position 0
- **WHEN** the listing is shown
- **THEN** the link `前一页` is shown, pointing to the previous page of the same product with count 2

#### Scenario: Next page link
ID: SWHJ9-R-0218.04
- **GIVEN** more items follow the page
- **WHEN** the listing is shown
- **THEN** the link `后一页` is shown with the next start and a count equal to the page size

#### Scenario: No further pages
ID: SWHJ9-R-0218.05
- **GIVEN** the page is the first and the last
- **WHEN** the listing is shown
- **THEN** neither paging link is shown

### Requirement: Search on the Chinese search page [LDG-L0-46-004]
ID: SWHJ9-R-2844
Recovered from: LDG-L0-46-004
The system SHALL, on the Chinese search page, use the start and count from the request when a count is given, otherwise start 0 and count 2, search in locale zh_CN with the keywords from the request and show the results. WHEN keywords are missing, empty or the search finds nothing, the system SHALL show `没有发现您所搜索的商品！`, and no search runs for missing or empty keywords.

#### Scenario: Missing keywords
ID: SWHJ9-R-2844.02
- **GIVEN** a search request without keywords
- **WHEN** the page is shown
- **THEN** `没有发现您所搜索的商品！` is shown and no search runs

#### Scenario: Empty keywords
ID: SWHJ9-R-2844.03
- **GIVEN** keywords are empty
- **WHEN** the page is shown
- **THEN** the message is shown and no search runs

#### Scenario: Nothing found
ID: SWHJ9-R-2844.04
- **GIVEN** keywords matching nothing
- **WHEN** the page is shown
- **THEN** the message is shown

#### Scenario: Default paging
ID: SWHJ9-R-2844.05
- **GIVEN** a request with keywords and no count
- **WHEN** the page is shown
- **THEN** results start at 0 with count 2

### Requirement: Show Chinese search results [LDG-L0-46-005]
ID: SWHJ9-R-0219
Recovered from: LDG-L0-46-005
The system SHALL, WHEN search results exist, show the title `搜索的结果：` and the keywords in bold followed by `所有匹配的结果：`. The system SHALL show for each result a row with the item link, its description, the unit cost as currency (not the list cost) and an add-to-cart link `加入购物筐` that adds the item to the cart.

#### Scenario: Results shown
ID: SWHJ9-R-0219.02
- **GIVEN** a search for the keywords `fish` that finds two items
- **WHEN** the Chinese search page is shown
- **THEN** the title `搜索的结果：`, the keywords in bold followed by `所有匹配的结果：` and one row per item are shown

#### Scenario: Unit cost shown
ID: SWHJ9-R-0219.03
- **GIVEN** an item whose list cost is 20.00 and unit cost is 18.00
- **WHEN** it appears in the results
- **THEN** 18.00 is shown as currency and 20.00 is not

### Requirement: Page links on the Chinese search page [LDG-L0-46-006]
ID: SWHJ9-R-1057
Recovered from: LDG-L0-46-006
WHEN a previous page is available, the system SHALL show a link `前一页` carrying the keywords, the previous start and page size 2. WHEN a next page is available, it SHALL show a link `后一页` carrying the keywords, the next start and a page size equal to the current page size.

#### Scenario: Previous
ID: SWHJ9-R-1057.02
- **GIVEN** Results at start 2
- **WHEN** The page is shown
- **THEN** `前一页` leads to start 0, same keywords, page size 2

#### Scenario: Next
ID: SWHJ9-R-1057.03
- **GIVEN** More results follow
- **WHEN** The page is shown
- **THEN** `后一页` leads to the next start with the current page size

### Requirement: Show the Chinese sidebar [LDG-L0-47-001]
ID: SWHJ9-R-2845
Recovered from: LDG-L0-47-001
The system SHALL show the Chinese sidebar with the title `宠物` and, for the first 5 categories of the catalog in locale zh_CN starting at 0, a link showing the category name that leads to the page of that category. The system SHALL keep the sidebar output for 300000 ms.

#### Scenario: Sidebar content
ID: SWHJ9-R-2845.02
- **GIVEN** more than 5 categories exist
- **WHEN** the sidebar is shown
- **THEN** the title `宠物` and 5 category links with zh_CN names are shown

#### Scenario: Link target
ID: SWHJ9-R-2845.03
- **GIVEN** the sidebar is shown
- **WHEN** the user clicks a category
- **THEN** that category's page is shown

#### Scenario: Cached
ID: SWHJ9-R-2845.04
- **GIVEN** the sidebar was shown within 300000 ms
- **WHEN** it is shown again
- **THEN** the same sidebar is shown

### Requirement: Chinese storefront page template [LDG-L0-48-001]
ID: SWHJ9-R-2846
Recovered from: LDG-L0-48-001
The system SHALL render the Chinese storefront page as `text/html;charset=UTF-8` with a white background `#FFFFFF`, laying out the title, the banner at the top, the sidebar (`20%` wide), the body (`60%` wide), the mylist as the right column, then the advicebanner and the footer. The layout SHALL be `100%` wide and high, the banner row `100` high spanning 3 columns, and the advicebanner and footer SHALL span all 3 columns. Page texts SHALL use the font family `Helvetica, Arial, sans-serif` in sizes `small` and `x-small`.

#### Scenario: Layout
ID: SWHJ9-R-2846.02
- **GIVEN** a Chinese storefront page
- **WHEN** it is shown
- **THEN** the banner spans 3 columns at height 100, the sidebar is 20% and the body 60% wide, and advicebanner and footer span 3 columns

#### Scenario: Type and background
ID: SWHJ9-R-2846.03
- **GIVEN** a Chinese storefront page
- **WHEN** it is delivered
- **THEN** its type is `text/html;charset=UTF-8` and the background is `#FFFFFF`

#### Scenario: Font
ID: SWHJ9-R-2846.04
- **GIVEN** any text on the page
- **WHEN** it is shown
- **THEN** it uses Helvetica, Arial or sans-serif in small or x-small

### Requirement: Default item description [LDG-L0-61-008]
ID: SWHJ9-R-0232
Recovered from: LDG-L0-61-008
WHEN an item is created without a description THEN the system SHALL give it the description `none`.

#### Scenario: No description supplied
ID: SWHJ9-R-0232.02
- **GIVEN** an item is created without a description
- **WHEN** the item is read
- **THEN** its description is `none`

#### Scenario: Description supplied
ID: SWHJ9-R-0232.03
- **GIVEN** an item is created with the description `Friendly dog`
- **WHEN** the item is read
- **THEN** its description is `Friendly dog`

### Requirement: return an item's list price as stored [LDG-L0-61-011]
ID: SWHJ9-R-2849
Recovered from: LDG-L0-61-011
The system SHALL return an item's list price as stored as its list cost, and the unit cost via the unit cost accessor, without validating or rounding prices.

#### Scenario: LDG-L0-61-011 holds
ID: SWHJ9-R-2849.01
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** List cost is the stored list price; prices are not validated or rounded.
- **THEN** the system satisfies: return an item's list price as stored as its list cost, and the unit cost via the unit cost accessor, without validating or rounding prices.

### Requirement: Return an empty page when nothing is found [LDG-L0-62-001]
ID: SWHJ9-R-1064
Recovered from: LDG-L0-62-001
The system SHALL represent a result page with no results as a page with no items, start 0 and no next page (`false`).

#### Scenario: Nothing found
ID: SWHJ9-R-1064.02
- **GIVEN** No result exists
- **WHEN** A page is requested
- **THEN** The page has no items, start 0 and no next page

### Requirement: Previous page availability [LDG-L0-62-003]
ID: SWHJ9-R-1065
Recovered from: LDG-L0-62-003
The system SHALL make a previous page available only WHEN the page start is greater than 0.

#### Scenario: First page
ID: SWHJ9-R-1065.02
- **GIVEN** Start is 0
- **WHEN** The page is shown
- **THEN** No previous page is offered

#### Scenario: Later page
ID: SWHJ9-R-1065.03
- **GIVEN** Start is 2
- **WHEN** The page is shown
- **THEN** A previous page is offered

### Requirement: Start of the next page [LDG-L0-62-004]
ID: SWHJ9-R-1066
Recovered from: LDG-L0-62-004
The system SHALL compute the start of the next page as the start of the current page plus the number of items on the current page.

#### Scenario: Next start
ID: SWHJ9-R-1066.02
- **GIVEN** A page starting at 2 with 2 items
- **WHEN** The next page is offered
- **THEN** It starts at 4

### Requirement: Start of the previous page [LDG-L0-62-005]
ID: SWHJ9-R-0236
Recovered from: LDG-L0-62-005
The system SHALL start the previous page one full requested page size before the start of the current page, and never below 0.

#### Scenario: Full pages
ID: SWHJ9-R-0236.02
- **GIVEN** a page size of 2 and a current start of 4
- **WHEN** the previous page link is built
- **THEN** the previous page starts at 2

#### Scenario: After a short last page
ID: SWHJ9-R-0236.03
- **GIVEN** a page size of 2, a current start of 4 and only 1 item on the last page
- **WHEN** the previous page link is built
- **THEN** the previous page starts at 2, not at 3

#### Scenario: Near the beginning
ID: SWHJ9-R-0236.04
- **GIVEN** a page size of 2 and a current start of 1
- **WHEN** the previous page link is built
- **THEN** the previous page starts at 0

### Requirement: Report the page size [LDG-L0-62-006]
ID: SWHJ9-R-1067
Recovered from: LDG-L0-62-006
The system SHALL report the size of a page as the number of items it holds.

#### Scenario: Size
ID: SWHJ9-R-1067.02
- **GIVEN** A page with 2 items
- **WHEN** Its size is used
- **THEN** It is 2

#### Scenario: Empty
ID: SWHJ9-R-1067.03
- **GIVEN** A page with no items
- **WHEN** Its size is used
- **THEN** It is 0

### Requirement: Browse the catalog without a role [LDG-L0-63-006]
ID: SWHJ9-R-1079
Recovered from: LDG-L0-63-006
The system SHALL allow any caller to use the catalog without any role restriction and without signing in.

#### Scenario: Anonymous
ID: SWHJ9-R-1079.02
- **GIVEN** A visitor who is not signed in
- **WHEN** The visitor browses categories, products and items
- **THEN** The catalog is shown

### Requirement: Catalog retrievals run as one unit of work [LDG-L0-63-007]
ID: SWHJ9-R-2851
Recovered from: LDG-L0-63-007
The system SHALL run each catalog retrieval (a single item, an item search, a product, the products of a category, a category, the items of a product, the categories) as one unit of work, so that it either completes as a whole or leaves nothing half done.

#### Scenario: Item retrieval completes as a whole
ID: SWHJ9-R-2851.02
- **GIVEN** an item exists for a locale
- **WHEN** the item is retrieved by its id and locale
- **THEN** the complete item is returned or the request fails with no partial result

#### Scenario: Failed retrieval leaves no trace
ID: SWHJ9-R-2851.03
- **GIVEN** a retrieval fails part way
- **WHEN** the failure is reported
- **THEN** no partial data is returned and nothing is changed

### Requirement: Support the languages offered in the language chooser [LDG-L0-106-003]
ID: SWHJ9-R-1001
Recovered from: LDG-L0-106-003
The set of languages the screen display supports SHALL match the languages offered in the language chooser: `en_US`, `ja_JP` and `zh_CN`. The default language SHALL be `en_US`. The system SHALL NOT remember the previous screen's attributes or parameters unless that is switched on, and it is off by default.

#### Scenario: Every offered language works
ID: SWHJ9-R-1001.02
- **GIVEN** the chooser offers `en_US`, `ja_JP` and `zh_CN`
- **WHEN** a user picks each language
- **THEN** screens are shown in that language

#### Scenario: Default language
ID: SWHJ9-R-1001.03
- **GIVEN** a user who chose no language
- **WHEN** a screen is shown
- **THEN** it is shown in `en_US`

#### Scenario: No remembering by default
ID: SWHJ9-R-1001.04
- **GIVEN** default settings
- **WHEN** a user views a screen
- **THEN** the previous screen's attributes and parameters are not stored

### Requirement: Handle requests ending in .do [LDG-L0-106-005]
ID: SWHJ9-R-1003
Recovered from: LDG-L0-106-005
WHEN a request is made to an address ending in `.do`, the system SHALL process it as an application action and show the resulting page.

#### Scenario: Action address
ID: SWHJ9-R-1003.02
- **GIVEN** an address ending in `.do`
- **WHEN** it is requested
- **THEN** the action is processed and the resulting page is shown

### Requirement: Show the framework banner [LDG-L0-106-010]
ID: SWHJ9-R-1004
Recovered from: LDG-L0-106-010
The system SHALL display the banner text `BluePrints Web Application Framework (WAF)` in white on a blue background.

#### Scenario: Banner colours
ID: SWHJ9-R-1004.02
- **GIVEN** a page with the banner
- **WHEN** it is shown
- **THEN** the text `BluePrints Web Application Framework (WAF)` is white on blue

### Requirement: Show the framework welcome body [LDG-L0-106-011]
ID: SWHJ9-R-1005
Recovered from: LDG-L0-106-011
The system SHALL show on the body of the page a monkey image, the text `Project Monkey - BluePrints 1.3 provides additional best Practices for your J2EE Development`, a link `The Web Application Framework` to the page about the Web Application Framework, and a link `The BluePrints Web Site` to `http://java.sun.com/j2ee/blueprints`.

#### Scenario: Body content
ID: SWHJ9-R-1005.02
- **GIVEN** the body is shown
- **WHEN** a user looks at it
- **THEN** the monkey image, the text and both links are present

#### Scenario: Framework link
ID: SWHJ9-R-1005.03
- **GIVEN** the body is shown
- **WHEN** the user follows `The Web Application Framework`
- **THEN** the page about the Web Application Framework opens

#### Scenario: Web site link
ID: SWHJ9-R-1005.04
- **GIVEN** the body is shown
- **WHEN** the user follows `The BluePrints Web Site`
- **THEN** the external BluePrints web site opens

### Requirement: Change the language page [LDG-L0-106-013]
ID: SWHJ9-R-0169
Recovered from: LDG-L0-106-013
The system SHALL show a page titled `Actions` explaining that the action changes the user locale, with a form containing a select labelled `Set Locale to:` and a button `Change Locale`. The select SHALL offer `US English` (en_US), `German` (de_DE), `Japanese` (ja_JP) and `Simplified Chinese` (zh_CN), with `US English` first and no option preselected. WHEN the form is submitted THEN the chosen locale SHALL be sent as a GET request.

#### Scenario: Page content
ID: SWHJ9-R-0169.02
- **GIVEN** a visitor
- **WHEN** the page is opened
- **THEN** the title Actions, the label Set Locale to: and the button Change Locale are shown

#### Scenario: Options and order
ID: SWHJ9-R-0169.03
- **GIVEN** the page is shown
- **WHEN** the select is opened
- **THEN** US English, German, Japanese and Simplified Chinese are listed in this order with no option selected

#### Scenario: Submit uses GET
ID: SWHJ9-R-0169.04
- **GIVEN** Japanese is selected
- **WHEN** Change Locale is pressed
- **THEN** a GET request carrying the locale ja_JP is sent

### Requirement: Serve the welcome page at the root [LDG-L0-106-014]
ID: SWHJ9-R-0170
Recovered from: LDG-L0-106-014
WHEN a request arrives for the application root with no page named THEN the system SHALL show the welcome page.

#### Scenario: Root request
ID: SWHJ9-R-0170.02
- **GIVEN** the application is running
- **WHEN** a visitor requests the application root
- **THEN** the welcome page is shown

### Requirement: Client State Tag documentation page [LDG-L0-107-003]
ID: SWHJ9-R-0172
Recovered from: LDG-L0-107-003
The system SHALL show a documentation page `Client State Tag` explaining that state is cached in the HTML page as Base64-encoded (`encoded in Base64 format`) serializable request attributes and restored by the flow handler; that `Currenlty it is not recommended to use this tag with confidential data`; and that it scales because state is on the client but needs HTML clients and extra bandwidth. The page SHALL offer a submit button. WHEN the user clicks it THEN the system SHALL send a POST carrying the three hidden values `apple`, `orange` and `pear` as three separately named state values, and the submit button SHALL have a name different from those three, so each state value is sent exactly once.

#### Scenario: Documentation text
ID: SWHJ9-R-0172.02
- **GIVEN** a visitor
- **WHEN** the page is opened
- **THEN** the explanation of the Base64-encoded state, the warning about confidential data, the scalability remark and the HTML client and bandwidth remark are shown

#### Scenario: Each state value sent once
ID: SWHJ9-R-0172.03
- **GIVEN** the page is shown
- **WHEN** the user clicks the submit button
- **THEN** a POST is sent in which apple, orange and pear each appear exactly once and the button value appears under its own name

### Requirement: Client Cache Link Tag demo page [LDG-L0-107-004]
ID: SWHJ9-R-0173
Recovered from: LDG-L0-107-004
The system SHALL render a page with the heading `Client Cache Link Tag`, two text links, one button, and a Japanese flag link and a Japanese flag button that both have the alt text `Change the Locale to Japanese` and change the locale to Japanese. GIVEN this is the first visit of the page in a request WHEN the page renders THEN the system SHALL create a list containing `Entry 0` and a count of 0 and keep both for the rest of that request.

#### Scenario: Page content
ID: SWHJ9-R-0173.02
- **GIVEN** a visitor
- **WHEN** the page is opened
- **THEN** the heading, the two links, the button and the Japanese flag link and button with alt text Change the Locale to Japanese are shown

#### Scenario: First visit creates the list
ID: SWHJ9-R-0173.03
- **GIVEN** no list has yet been created for the request
- **WHEN** the page renders
- **THEN** a list containing Entry 0 exists with a count of 0

### Requirement: Footer contact link opens an email [LDG-L0-107-006]
ID: SWHJ9-R-0175
Recovered from: LDG-L0-107-006
The system SHALL show a footer link `Blueprints Team` that, when followed, opens a new email addressed to blueprints-interest@java.sun.com.

#### Scenario: Contact link
ID: SWHJ9-R-0175.02
- **GIVEN** any page with the footer
- **WHEN** the user follows the Blueprints Team link
- **THEN** a new email to blueprints-interest@java.sun.com is opened and no page navigation to a relative address occurs

### Requirement: Show the Web Application Framework home page [LDG-L0-108-002]
ID: SWHJ9-R-1009
Recovered from: LDG-L0-108-002
The system SHALL display a home page headed `Web Application Framework` with welcome text describing the framework (tag libraries, templating servlet, front controller, EJB controller) and links labelled `here` to the book `Designing Enterprise Applications with the Java 2 Platform, Enterprise Edition, Second Edition`. It SHALL offer a link `Learn More about the WAF` to the page about the Web Application Framework.

#### Scenario: Home page content
ID: SWHJ9-R-1009.02
- **GIVEN** a user opens the home page
- **WHEN** it is shown
- **THEN** the heading, the welcome text and the `here` links to the book are present

#### Scenario: Learn more
ID: SWHJ9-R-1009.03
- **GIVEN** the home page is shown
- **WHEN** the user follows `Learn More about the WAF`
- **THEN** the page about the Web Application Framework opens

### Requirement: Input Tag documentation page [LDG-L0-108-003]
ID: SWHJ9-R-0176
Recovered from: LDG-L0-108-003
The system SHALL provide a documentation page titled `Input Tag` stating that the tag provides form input with validation and must be used inside the form tag. The page SHALL show a Name/Purpose table of the tag parameters, preceded by a sentence that states the correct number of parameters in the table (six: `cssClass`, name, type, size, maxlength, validation), and SHALL call the style-sheet parameter `cssClass` in both the table and the example. The page SHALL state that when validation is set to validation, text must be entered into the field, enforced by generated JavaScript performed by the parent form tag, and SHALL describe the value sub tag that sets application data into the field, with an example.

#### Scenario: Count matches table
ID: SWHJ9-R-0176.02
- **GIVEN** the page is shown
- **WHEN** the introductory sentence and the table are compared
- **THEN** the sentence says six and the table lists six parameters

#### Scenario: Consistent style-sheet name
ID: SWHJ9-R-0176.03
- **GIVEN** the page is shown
- **WHEN** the table and the example are read
- **THEN** both use cssClass and nowhere is it spelled ccsClass

#### Scenario: Validation and value sub tag
ID: SWHJ9-R-0176.04
- **GIVEN** the page is shown
- **WHEN** the page is read
- **THEN** it explains the validation rule and describes the value sub tag with an example

### Requirement: Convert a locale string to a locale [LDG-L1-14-010]
ID: SWHJ9-R-0287
Recovered from: LDG-L1-14-010
The system SHALL treat no locale string as no locale, and the string `default` (ignoring case) as the default locale of the system. A string without underscore SHALL give no locale. Otherwise the system SHALL split the string at underscores into language, country and an optional variant and return the matching locale without error, so that `en_US_POSIX` gives language en, country US and variant POSIX, and `en_` gives language en with an empty country.

#### Scenario: Language and country
ID: SWHJ9-R-0287.02
- **GIVEN** the string `en_US`
- **WHEN** it is converted
- **THEN** the locale has language en and country US

#### Scenario: With variant
ID: SWHJ9-R-0287.03
- **GIVEN** the string `en_US_POSIX`
- **WHEN** it is converted
- **THEN** the locale has language en, country US and variant POSIX and no error occurs

#### Scenario: Trailing underscore
ID: SWHJ9-R-0287.04
- **GIVEN** the string `en_`
- **WHEN** it is converted
- **THEN** the locale has language en and an empty country

#### Scenario: Default
ID: SWHJ9-R-0287.05
- **GIVEN** the string `DEFAULT`
- **WHEN** it is converted
- **THEN** the default locale of the system is returned

#### Scenario: No underscore
ID: SWHJ9-R-0287.06
- **GIVEN** the string `en`
- **WHEN** it is converted
- **THEN** no locale is returned

### Requirement: Remember the locale on a change-locale event [LDG-L1-14-012]
ID: SWHJ9-R-1243
Recovered from: LDG-L1-14-012
WHEN a change-locale event occurs, the system SHALL remember the locale carried by the event as the user's current locale and SHALL send no response of its own for that event.

#### Scenario: Locale remembered
ID: SWHJ9-R-1243.02
- **GIVEN** a user whose locale is en_US
- **WHEN** a change-locale event carrying ja_JP is processed
- **THEN** later screens for that user are shown for ja_JP and the event itself produces no response

### Requirement: Format a number with a pattern [LDG-L1-16-003]
ID: SWHJ9-R-0289
Recovered from: LDG-L1-16-003
The system SHALL, WHEN a number is formatted with a pattern, let the pattern decide the fraction digits and whether the decimal separator is always shown, overriding any given precision and separator setting. WHEN the locale's format cannot take a pattern THEN the system SHALL report the error to the caller.

#### Scenario: Pattern overrides precision
ID: SWHJ9-R-0289.02
- **GIVEN** the value 3.14159, a precision of 4 and the pattern `0.00`
- **WHEN** it is formatted
- **THEN** the result shows 3.14

#### Scenario: Unsupported format
ID: SWHJ9-R-0289.03
- **GIVEN** a locale whose format cannot take a pattern
- **WHEN** a number is formatted with a pattern
- **THEN** an error is reported to the caller

### Requirement: format an amount as locale currency with [LDG-L1-16-004]
ID: SWHJ9-R-0026
Recovered from: LDG-L1-16-004
The system SHALL format an amount as locale currency with exactly the given precision of fraction digits (minimum equals maximum).

#### Scenario: LDG-L1-16-004 holds
ID: SWHJ9-R-0026.01
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Currency amounts show exactly the requested number of decimals.
- **THEN** the system satisfies: format an amount as locale currency with exactly the given precision of fraction digits (minimum equals maximum).

### Requirement: Format an amount as a number with given precision [LDG-L1-16-005]
ID: SWHJ9-R-1245
Recovered from: LDG-L1-16-005
The system SHALL format an amount as a number following the conventions of a given locale, showing exactly the given number of fraction digits.

#### Scenario: Two fraction digits
ID: SWHJ9-R-1245.02
- **GIVEN** the amount 1234.5 and locale en_US
- **WHEN** it is formatted with precision 2
- **THEN** the result is 1,234.50

#### Scenario: Zero fraction digits
ID: SWHJ9-R-1245.03
- **GIVEN** the amount 7.4 and locale en_US
- **WHEN** it is formatted with precision 0
- **THEN** the result is 7

### Requirement: Split search text into keywords using default language rules [LDG-L1-16-006]
ID: SWHJ9-R-1246
Recovered from: LDG-L1-16-006
WHEN search text is given, the system SHALL split it into words using the word-boundary rules of the system's default locale, discard parts that are blank, and return the remaining words as a list. The system SHALL return nothing WHEN the text is missing or when splitting fails, and on failure SHALL log `Error while parsing search string`.

#### Scenario: Words split
ID: SWHJ9-R-1246.02
- **GIVEN** the text `big dog`
- **WHEN** it is split
- **THEN** the list holds `big` and `dog` and no blank entries

#### Scenario: Missing text
ID: SWHJ9-R-1246.03
- **GIVEN** no text
- **WHEN** it is split
- **THEN** nothing is returned

#### Scenario: Splitting fails
ID: SWHJ9-R-1246.04
- **GIVEN** an error occurs while splitting
- **WHEN** it is split
- **THEN** nothing is returned and `Error while parsing search string` is logged

### Requirement: Split search text into keywords using a given locale [LDG-L1-16-007]
ID: SWHJ9-R-1247
Recovered from: LDG-L1-16-007
WHEN search text is given, the system SHALL split it into words using the word-boundary rules of a given locale, discard blank parts and return the remaining words as a list. The system SHALL return nothing WHEN the text is missing or when splitting fails, and on failure SHALL log `Error while parsing search string`.

#### Scenario: Words split for a locale
ID: SWHJ9-R-1247.02
- **GIVEN** the text `big dog` and locale en_US
- **WHEN** it is split
- **THEN** the list holds `big` and `dog`

#### Scenario: Missing text
ID: SWHJ9-R-1247.03
- **GIVEN** no text and a locale
- **WHEN** it is split
- **THEN** nothing is returned

#### Scenario: Splitting fails
ID: SWHJ9-R-1247.04
- **GIVEN** an error occurs while splitting
- **WHEN** it is split
- **THEN** nothing is returned and `Error while parsing search string` is logged

### Requirement: Locale from language_country_variant strings [LDG-L1-16-009]
ID: SWHJ9-R-0290
Recovered from: LDG-L1-16-009
WHEN a locale string has one underscore THEN the system SHALL return a locale with the text before it as language and the text after it as country, which is empty for a trailing underscore such as `en_`. WHEN it has two underscores THEN the system SHALL return a locale with that language, country and variant.

#### Scenario: One underscore
ID: SWHJ9-R-0290.02
- **GIVEN** the string `ja_JP`
- **WHEN** it is converted
- **THEN** language ja and country JP

#### Scenario: Trailing underscore
ID: SWHJ9-R-0290.03
- **GIVEN** the string `en_`
- **WHEN** it is converted
- **THEN** language en and an empty country

#### Scenario: Two underscores
ID: SWHJ9-R-0290.04
- **GIVEN** the string `en_US_POSIX`
- **WHEN** it is converted
- **THEN** language en, country US and variant POSIX

### Requirement: Fall back to English when the default language is invalid [LDG-L16-1-001]
ID: SWHJ9-R-2862
Recovered from: LDG-L16-1-001
The system SHALL, on start-up, read the default language setting `default_locale` and use it as the default locale. WHEN the setting is missing or invalid, the system SHALL fall back to English (en_US) and report the problem at start-up, so every session has a valid language.

#### Scenario: Valid setting
ID: SWHJ9-R-2862.02
- **GIVEN** `default_locale` is `ja_JP`
- **WHEN** the system starts
- **THEN** new sessions use ja_JP

#### Scenario: Missing setting
ID: SWHJ9-R-2862.03
- **GIVEN** `default_locale` is absent
- **WHEN** the system starts
- **THEN** new sessions use en_US and the problem is reported at start-up

#### Scenario: Invalid setting
ID: SWHJ9-R-2862.04
- **GIVEN** `default_locale` is not a valid locale
- **WHEN** the system starts
- **THEN** new sessions use en_US and the problem is reported

### Requirement: Default the session language, then process and show [LDG-L16-1-004]
ID: SWHJ9-R-1259
Recovered from: LDG-L16-1-004
WHEN a request arrives in a session that has no chosen language, the system SHALL set the session's language to the default language. The system SHALL then process the request and only afterwards move on to show the next screen.

#### Scenario: No language chosen
ID: SWHJ9-R-1259.02
- **GIVEN** a session without a chosen language
- **WHEN** a request arrives
- **THEN** the session language becomes the default language before the next screen is shown

#### Scenario: Language already chosen
ID: SWHJ9-R-1259.03
- **GIVEN** a session with language ja_JP
- **WHEN** a request arrives
- **THEN** the session language stays ja_JP

#### Scenario: Order of steps
ID: SWHJ9-R-1259.04
- **GIVEN** any request
- **WHEN** it is handled
- **THEN** the request is processed first and the next screen is shown afterwards

### Requirement: Show the error page for any failure [LDG-L16-1-005]
ID: SWHJ9-R-2863
Recovered from: LDG-L16-1-005
The system SHALL, WHEN any failure occurs while processing or forwarding a request, show the error page mapped for that failure, making the failure available to that page, without showing the stack trace to the user. WHEN no error page is mapped, the system SHALL write the stack trace to the log and refuse the request with the error `MainServlet: unknown exception: ` followed by the failure's type name. A failure of showing the error page itself SHALL NOT be hidden.

#### Scenario: Mapped failure
ID: SWHJ9-R-2863.02
- **GIVEN** an error page is mapped for the failure
- **WHEN** the failure occurs
- **THEN** the error page is shown and no stack trace is printed

#### Scenario: Unmapped failure
ID: SWHJ9-R-2863.03
- **GIVEN** no error page is mapped
- **WHEN** the failure occurs
- **THEN** the stack trace is logged and the request is refused with `MainServlet: unknown exception: ` and the type name

#### Scenario: Error page fails
ID: SWHJ9-R-2863.04
- **GIVEN** showing the mapped error page fails
- **WHEN** that failure occurs
- **THEN** the failure is reported and not hidden

### Requirement: List the items of a product in a stable order [LDG-L2-6-006]
ID: SWHJ9-R-1272
Recovered from: LDG-L2-6-006
The system SHALL list the items of a product for a given locale and product id, each with category id, name, item id, image, description, attributes 1 to 5, list price and unit cost, ordered by item name and then by item id.

#### Scenario: Ordered by name
ID: SWHJ9-R-1272.02
- **GIVEN** a product with items named `Bulldog` and `Alsatian` in locale en_US
- **WHEN** its items are listed
- **THEN** `Alsatian` comes before `Bulldog`

#### Scenario: Same name ordered by id
ID: SWHJ9-R-1272.03
- **GIVEN** two items of the product with the same name
- **WHEN** its items are listed
- **THEN** the item with the lower item id comes first

### Requirement: Get a category by id and always release database resources [LDG-L2-6-009]
ID: SWHJ9-R-1275
Recovered from: LDG-L2-6-009
The system SHALL return the category with the given id, with its name and description for the given locale, WHEN it exists, and nothing otherwise. WHEN a database error occurs, the system SHALL fail with a catalog system error whose message starts with `SQLException: `. Every catalog query SHALL release its database result, statement and connection whether the query succeeds or fails, and SHALL still report the same catalog error to the caller.

#### Scenario: Category found
ID: SWHJ9-R-1275.02
- **GIVEN** category `DOGS` exists with a name in en_US
- **WHEN** it is requested for en_US
- **THEN** the category with id `DOGS`, its name and description is returned

#### Scenario: Category not found
ID: SWHJ9-R-1275.03
- **GIVEN** no category with the requested id
- **WHEN** it is requested
- **THEN** nothing is returned

#### Scenario: Database error
ID: SWHJ9-R-1275.04
- **GIVEN** the database fails during the query
- **WHEN** a category is requested
- **THEN** the request fails with a message starting `SQLException: ` and all database resources are released

### Requirement: Page of categories [LDG-L2-6-010]
ID: SWHJ9-R-0312
Recovered from: LDG-L2-6-010
The system SHALL return a page of categories (ids trimmed) starting at the requested start, when start is 0 or more and a row exists there, and otherwise an empty page. WHEN the count is zero or less THEN the page SHALL be empty. Otherwise it SHALL hold up to count categories and state whether more follow. WHEN a database error occurs THEN the system SHALL raise a catalog system error with message prefix `SQLException: ` and release all database resources.

#### Scenario: Page
ID: SWHJ9-R-0312.02
- **GIVEN** 5 categories, start 0, count 2
- **WHEN** requested
- **THEN** 2 categories and a flag that more follow

#### Scenario: Zero count
ID: SWHJ9-R-0312.03
- **GIVEN** count 0
- **WHEN** requested
- **THEN** an empty page

#### Scenario: Database error
ID: SWHJ9-R-0312.04
- **GIVEN** the database fails
- **WHEN** requested
- **THEN** a catalog system error starting `SQLException: ` is raised

### Requirement: Get a product by id [LDG-L2-6-011]
ID: SWHJ9-R-1276
Recovered from: LDG-L2-6-011
The system SHALL return the product with the given id, with its name and description for the given locale, WHEN it exists, and nothing otherwise. WHEN a database error occurs, the system SHALL fail with a catalog system error whose message starts with `SQLException: `.

#### Scenario: Product found
ID: SWHJ9-R-1276.02
- **GIVEN** a product with the requested id and locale
- **WHEN** it is requested
- **THEN** its id, name and description are returned

#### Scenario: Product not found
ID: SWHJ9-R-1276.03
- **GIVEN** no such product
- **WHEN** it is requested
- **THEN** nothing is returned

#### Scenario: Database error
ID: SWHJ9-R-1276.04
- **GIVEN** the database fails during the query
- **WHEN** a product is requested
- **THEN** the request fails with a message starting `SQLException: `

### Requirement: Page of products, empty when count is zero or less [LDG-L2-6-012]
ID: SWHJ9-R-1277
Recovered from: LDG-L2-6-012
WHEN the start is 0 or more and a product exists at the start position, the system SHALL return a page of products with trimmed id, name and description, holding at most the requested count of products, and SHALL state whether more products follow. Otherwise the system SHALL return an empty page. WHEN the requested count is zero or less, the page of categories, products or items SHALL be empty and no row SHALL be returned. WHEN a database error occurs, the system SHALL fail with a catalog system error whose message starts with `SQLException: `.

#### Scenario: Page with more following
ID: SWHJ9-R-1277.02
- **GIVEN** 5 products and a request for start 0, count 2
- **WHEN** the page is requested
- **THEN** 2 products are returned and more are reported to follow

#### Scenario: Zero count
ID: SWHJ9-R-1277.03
- **GIVEN** products exist
- **WHEN** a page with count 0 is requested
- **THEN** the page is empty

#### Scenario: Start beyond the end
ID: SWHJ9-R-1277.04
- **GIVEN** 3 products
- **WHEN** start 5 is requested
- **THEN** the page is empty

#### Scenario: Database error
ID: SWHJ9-R-1277.05
- **GIVEN** the database fails
- **WHEN** a page is requested
- **THEN** the request fails with a message starting `SQLException: `

### Requirement: Look up one item [LDG-L2-6-013]
ID: SWHJ9-R-0313
Recovered from: LDG-L2-6-013
The system SHALL, WHEN the item exists, return it with trimmed category id, product id and image, untrimmed name, description and attributes 1 to 5, the given item id, and list price and unit cost as decimal numbers; otherwise it SHALL return nothing. WHEN a database error occurs THEN it SHALL raise a catalog system error with message prefix `SQLException: `.

#### Scenario: Found
ID: SWHJ9-R-0313.02
- **GIVEN** an existing item
- **WHEN** looked up
- **THEN** the item data is returned with the trimming described

#### Scenario: Not found
ID: SWHJ9-R-0313.03
- **GIVEN** an unknown item id
- **WHEN** looked up
- **THEN** nothing is returned

#### Scenario: Database error
ID: SWHJ9-R-0313.04
- **GIVEN** the database fails
- **WHEN** looked up
- **THEN** a catalog system error starting `SQLException: ` is raised

### Requirement: Page of items of a product [LDG-L2-6-014]
ID: SWHJ9-R-0314
Recovered from: LDG-L2-6-014
The system SHALL return a page of the items of the given product (product id as given, trimmed category id, item id and image, untrimmed name) starting at the start, when start is 0 or more and a row exists there, otherwise an empty page. WHEN the count is zero or less THEN the page SHALL be empty; otherwise up to count items and whether more follow. WHEN a database error occurs THEN it SHALL raise a catalog system error with message prefix `SQLException: `.

#### Scenario: Page
ID: SWHJ9-R-0314.02
- **GIVEN** 5 items, start 2, count 2
- **WHEN** requested
- **THEN** items 3 and 4 and a flag that more follow

#### Scenario: Zero count
ID: SWHJ9-R-0314.03
- **GIVEN** count 0
- **WHEN** requested
- **THEN** an empty page

#### Scenario: Database error
ID: SWHJ9-R-0314.04
- **GIVEN** the database fails
- **WHEN** requested
- **THEN** a catalog system error starting `SQLException: ` is raised

### Requirement: Change the user's language on request [LDG-L2-9-002]
ID: SWHJ9-R-0316
Recovered from: LDG-L2-9-002
WHEN a user asks to change the language and the requested locale value can be turned into a locale, the system SHALL remember that locale for the user's session and confirm the change. WHEN the requested value cannot be turned into a locale, the system SHALL refuse the request with the error message `ChangeLocaleAction: Unable to change language to ` followed by the requested value. The system SHALL start a session for the user if none exists before handling the request.

#### Scenario: Valid locale is remembered
ID: SWHJ9-R-0316.02
- **GIVEN** a user without a session
- **WHEN** the user asks to change the language to `ja_JP`
- **THEN** a session exists, the user's locale is `ja_JP` and the change is confirmed

#### Scenario: Unusable locale is refused
ID: SWHJ9-R-0316.03
- **GIVEN** a user with a session
- **WHEN** the user asks to change the language to a value that cannot be turned into a locale
- **THEN** the request is refused with the message `ChangeLocaleAction: Unable to change language to ` followed by that value and the stored locale is unchanged

### Requirement: Search items by keywords, case-insensitively on any database [LDG-L3-4-001]
ID: SWHJ9-R-1288
Recovered from: LDG-L3-4-001
The system SHALL split a catalog search query on whitespace into distinct keywords, so that repeated words count once. WHEN there are no keywords, the system SHALL return an empty page without querying the database. Otherwise the system SHALL return the items of the requested locale whose name, category id or description contains any keyword, ignoring letter case, so that the same query returns the same results whichever database is used.

#### Scenario: Case-insensitive match
ID: SWHJ9-R-1288.02
- **GIVEN** an item named `Bulldog` in en_US
- **WHEN** the query `BULL` is searched
- **THEN** the item is found

#### Scenario: Duplicate words
ID: SWHJ9-R-1288.03
- **GIVEN** the query `dog dog`
- **WHEN** it is searched
- **THEN** the result equals that of the query `dog`

#### Scenario: No keywords
ID: SWHJ9-R-1288.04
- **GIVEN** a query of only spaces
- **WHEN** it is searched
- **THEN** an empty page is returned

### Requirement: Return a page of search results [LDG-L3-4-003]
ID: SWHJ9-R-0330
Recovered from: LDG-L3-4-003
WHEN items are searched and the start position is 0 or more and a result exists at that position, the system SHALL return a page holding the matching items with their text fields trimmed, the start position, and whether a further result exists. The page SHALL hold at most the requested number of items, and exactly that many when enough results exist. WHEN the requested number of items is zero or less, or the start is negative, or no result exists at the start, the system SHALL return an empty page.

#### Scenario: Page of requested size
ID: SWHJ9-R-0330.02
- **GIVEN** five matching items
- **WHEN** a page of 2 items is requested from start 0
- **THEN** 2 items are returned and a further result is reported

#### Scenario: Last page ends exactly
ID: SWHJ9-R-0330.03
- **GIVEN** five matching items
- **WHEN** a page of 2 items is requested from start 3
- **THEN** 2 items are returned and no further result is reported

#### Scenario: Zero count
ID: SWHJ9-R-0330.04
- **GIVEN** matching items exist
- **WHEN** a page of 0 items is requested
- **THEN** the page is empty

#### Scenario: Start beyond results
ID: SWHJ9-R-0330.05
- **GIVEN** five matching items
- **WHEN** a page is requested from start 9
- **THEN** the page is empty

### Requirement: Get a category with database error reporting [LDG-L3-4-005]
ID: SWHJ9-R-1289
Recovered from: LDG-L3-4-005
The system SHALL return the category with the given id and its name and description WHEN the query finds it, and nothing otherwise. WHEN a database error occurs, the system SHALL fail with a catalog system error whose message is `SQLException: ` followed by the database message.

#### Scenario: Found
ID: SWHJ9-R-1289.02
- **GIVEN** an existing category
- **WHEN** it is requested
- **THEN** the category with its id, name and description is returned

#### Scenario: Missing
ID: SWHJ9-R-1289.03
- **GIVEN** no such category
- **WHEN** it is requested
- **THEN** nothing is returned

#### Scenario: Database error
ID: SWHJ9-R-1289.04
- **GIVEN** the database reports `boom`
- **WHEN** it is requested
- **THEN** the request fails with `SQLException: boom`

### Requirement: Get a product with database error reporting [LDG-L3-4-007]
ID: SWHJ9-R-1290
Recovered from: LDG-L3-4-007
The system SHALL return the product with the given id, its name and description WHEN the query finds it, and nothing otherwise. WHEN a database error occurs, the system SHALL fail with a catalog system error whose message is `SQLException: ` followed by the database message.

#### Scenario: Found
ID: SWHJ9-R-1290.02
- **GIVEN** an existing product
- **WHEN** it is requested
- **THEN** its id, name and description are returned

#### Scenario: Missing
ID: SWHJ9-R-1290.03
- **GIVEN** no such product
- **WHEN** it is requested
- **THEN** nothing is returned

#### Scenario: Database error
ID: SWHJ9-R-1290.04
- **GIVEN** the database reports `boom`
- **WHEN** it is requested
- **THEN** the request fails with `SQLException: boom`

### Requirement: List the products of a category page by page [LDG-L3-4-008]
ID: SWHJ9-R-1291
Recovered from: LDG-L3-4-008
WHEN the start is 0 or more and a product exists at the start position, the system SHALL return a page of the products of the category with trimmed id, name and description, at most the requested count, and SHALL state whether more follow. Otherwise the system SHALL return an empty page. WHEN a database error occurs, the system SHALL fail with a catalog system error whose message is `SQLException: ` followed by the database message.

#### Scenario: First page
ID: SWHJ9-R-1291.02
- **GIVEN** a category with 3 products
- **WHEN** start 0 and count 2 are requested
- **THEN** 2 products are returned and more are reported to follow

#### Scenario: Beyond the end
ID: SWHJ9-R-1291.03
- **GIVEN** a category with 3 products
- **WHEN** start 3 is requested
- **THEN** the page is empty

#### Scenario: Database error
ID: SWHJ9-R-1291.04
- **GIVEN** the database reports `boom`
- **WHEN** a page is requested
- **THEN** the request fails with `SQLException: boom`

### Requirement: Get an item with database error reporting [LDG-L3-4-009]
ID: SWHJ9-R-1292
Recovered from: LDG-L3-4-009
The system SHALL return the item with the supplied item id and its details WHEN the query finds it, and nothing otherwise. WHEN a database error occurs, the system SHALL fail with a catalog system error whose message is `SQLException: ` followed by the database message.

#### Scenario: Found
ID: SWHJ9-R-1292.02
- **GIVEN** an existing item
- **WHEN** it is requested with its item id
- **THEN** the item with its details and that item id is returned

#### Scenario: Missing
ID: SWHJ9-R-1292.03
- **GIVEN** no such item
- **WHEN** it is requested
- **THEN** nothing is returned

#### Scenario: Database error
ID: SWHJ9-R-1292.04
- **GIVEN** the database reports `boom`
- **WHEN** it is requested
- **THEN** the request fails with `SQLException: boom`

### Requirement: Search items by whitespace-separated keywords [LDG-L3-4-011]
ID: SWHJ9-R-0334
Recovered from: LDG-L3-4-011
The system SHALL split the search query on whitespace into keywords. WHEN no keywords are found, the system SHALL return an empty page. Otherwise the system SHALL match each keyword as a part of the text, ignoring letter case, in whichever database is used, so that the same query returns the same results.

#### Scenario: Empty query
ID: SWHJ9-R-0334.02
- **GIVEN** a query containing only spaces
- **WHEN** items are searched
- **THEN** an empty page is returned

#### Scenario: Case does not matter
ID: SWHJ9-R-0334.03
- **GIVEN** an item whose name contains a word in capital letters
- **WHEN** items are searched for that word in lower case
- **THEN** the item is found

#### Scenario: Any keyword matches
ID: SWHJ9-R-0334.04
- **GIVEN** one item matching only the first of two keywords
- **WHEN** items are searched for both keywords
- **THEN** that item is found

### Requirement: Return a page of matching items [LDG-L3-4-012]
ID: SWHJ9-R-0335
Recovered from: LDG-L3-4-012
WHEN items matching a search are listed and the start is 0 or more and a result exists there, the system SHALL return a page of at most the requested number of items, exactly that many when enough results exist, and state whether more follow. WHEN the requested number of items is zero or less, or the start is negative, or no result exists at the start, the system SHALL return an empty page. WHEN a database error occurs, the system SHALL report it with the message `SQLException: ` followed by the database message and release all database resources.

#### Scenario: Positive count
ID: SWHJ9-R-0335.02
- **GIVEN** four matching items
- **WHEN** a page of 3 items is requested from start 0
- **THEN** 3 items are returned and more are reported to follow

#### Scenario: Count zero
ID: SWHJ9-R-0335.03
- **GIVEN** matching items exist
- **WHEN** a page of 0 items is requested
- **THEN** the page is empty

#### Scenario: Database error
ID: SWHJ9-R-0335.04
- **GIVEN** the database fails
- **WHEN** a search page is requested
- **THEN** the error message starts with `SQLException: ` and resources are released

### Requirement: Choose locale and screen for each request [LDG-L3-11-006]
ID: SWHJ9-R-2866
Recovered from: LDG-L3-11-006
The system SHALL forget the remembered current address of the user's session at the start of each request. The system SHALL use the locale given in the request in preference to the session locale, and SHALL use the default locale when none is given or no screens are loaded for the resolved locale. The system SHALL derive the screen from the request address and create a session if none exists.

#### Scenario: Locale in request
ID: SWHJ9-R-2866.02
- **GIVEN** the session locale is en_US
- **WHEN** a request gives ja_JP
- **THEN** the screen is shown in ja_JP

#### Scenario: No locale
ID: SWHJ9-R-2866.03
- **GIVEN** no locale in the request or session
- **WHEN** a request is made
- **THEN** the default locale is used

#### Scenario: No session
ID: SWHJ9-R-2866.04
- **GIVEN** a request without a session
- **WHEN** it is processed
- **THEN** a session is created

### Requirement: Use a default page size when none is valid [LDG-L5-4-004]
ID: SWHJ9-R-1307
Recovered from: LDG-L5-4-004
WHEN the requested page size is missing or not a positive whole number, the system SHALL use the default page size of 2 and still show the page, without an error. WHEN it is a positive whole number, the system SHALL use it.

#### Scenario: Page size missing
ID: SWHJ9-R-1307.02
- **GIVEN** a catalog page request without a page size
- **WHEN** the page is requested
- **THEN** the page is shown with 2 entries per page and no error

#### Scenario: Page size not a number
ID: SWHJ9-R-1307.03
- **GIVEN** a catalog page request with the page size `abc`
- **WHEN** the page is requested
- **THEN** the page is shown with 2 entries per page and no error

#### Scenario: Page size zero or negative
ID: SWHJ9-R-1307.04
- **GIVEN** a catalog page request with the page size 0 or -3
- **WHEN** the page is requested
- **THEN** the page is shown with 2 entries per page and no error

#### Scenario: Valid page size
ID: SWHJ9-R-1307.05
- **GIVEN** a catalog page request with the page size 4
- **WHEN** the page is requested
- **THEN** the page holds up to 4 entries

### Requirement: Start from the first result when the start is invalid [LDG-L5-4-005]
ID: SWHJ9-R-1308
Recovered from: LDG-L5-4-005
WHEN the requested start position is missing, negative or not a whole number, the system SHALL start from the first result and still show the page, without an error. WHEN it is a whole number of 0 or more, the system SHALL start there.

#### Scenario: Start missing
ID: SWHJ9-R-1308.02
- **GIVEN** a catalog page request without a start position
- **WHEN** the page is requested
- **THEN** the page starts at the first result and no error is shown

#### Scenario: Start not a number
ID: SWHJ9-R-1308.03
- **GIVEN** a catalog page request with the start position `xyz`
- **WHEN** the page is requested
- **THEN** the page starts at the first result and no error is shown

#### Scenario: Start negative
ID: SWHJ9-R-1308.04
- **GIVEN** a catalog page request with the start position -5
- **WHEN** the page is requested
- **THEN** the page starts at the first result and no error is shown

#### Scenario: Valid start
ID: SWHJ9-R-1308.05
- **GIVEN** a catalog with at least 5 results and a request with the start position 2
- **WHEN** the page is requested
- **THEN** the page starts at the third result

### Requirement: Search items by keywords and locale [LDG-L5-4-006]
ID: SWHJ9-R-1309
Recovered from: LDG-L5-4-006
The system SHALL, WHEN a search is requested with keywords, a start, a count and a locale, return the matching items of that locale as a page. WHEN the locale is given as text, the system SHALL convert it to a locale first. The result SHALL be the same however the catalog data is read.

#### Scenario: Search with locale given as text
ID: SWHJ9-R-1309.02
- **GIVEN** items exist whose text contains `Chien` in locale fr_FR
- **WHEN** a search for `Chien` is requested with the locale text `fr_FR`
- **THEN** the matching items of locale fr_FR are returned

#### Scenario: Search with locale already a locale
ID: SWHJ9-R-1309.03
- **GIVEN** the same items
- **WHEN** the search is requested with a locale value
- **THEN** the same items are returned

### Requirement: List categories for a locale [LDG-L5-4-008]
ID: SWHJ9-R-1311
Recovered from: LDG-L5-4-008
The system SHALL, WHEN categories are requested, return a page of categories for the given start, count and locale. WHEN none of these are given, the system SHALL use the start, count and locale that were set earlier for the request, otherwise start 0, count 2 and no locale.

#### Scenario: Categories with explicit values
ID: SWHJ9-R-1311.02
- **GIVEN** five categories exist
- **WHEN** categories are requested with start 1, count 2 and locale en_US
- **THEN** the second and third categories are returned with an indication that more follow

#### Scenario: Categories with values set earlier
ID: SWHJ9-R-1311.03
- **GIVEN** start 0, count 2 and locale en_US were set for the request
- **WHEN** categories are requested without values
- **THEN** the first two categories of locale en_US are returned

### Requirement: List products of a category for a locale [LDG-L5-4-009]
ID: SWHJ9-R-1312
Recovered from: LDG-L5-4-009
The system SHALL, WHEN the products of a category are requested, return a page of the products of that category for the given start, count and locale. WHEN these values are not given, the system SHALL use the category id, start, count and locale that were set earlier for the request.

#### Scenario: Products with explicit values
ID: SWHJ9-R-1312.02
- **GIVEN** a category with 3 products exists
- **WHEN** its products are requested with start 0, count 2 and locale en_US
- **THEN** the first two products are returned with an indication that more follow

#### Scenario: Products with values set earlier
ID: SWHJ9-R-1312.03
- **GIVEN** a category id, start, count and locale were set for the request
- **WHEN** products are requested without values
- **THEN** the page for those set values is returned

### Requirement: List items of a product for a locale [LDG-L5-4-010]
ID: SWHJ9-R-1313
Recovered from: LDG-L5-4-010
The system SHALL, WHEN the items of a product are requested, return a page of the items of that product for the given start, count and locale. WHEN these values are not given, the system SHALL use the product id, start, count and locale that were set earlier for the request.

#### Scenario: Items with explicit values
ID: SWHJ9-R-1313.02
- **GIVEN** a product with 3 items exists
- **WHEN** its items are requested with start 0, count 2 and locale en_US
- **THEN** the first two items are returned with an indication that more follow

#### Scenario: Items with values set earlier
ID: SWHJ9-R-1313.03
- **GIVEN** a product id, start, count and locale were set for the request
- **WHEN** items are requested without values
- **THEN** the page for those set values is returned

### Requirement: Show a single item for a locale [LDG-L5-4-011]
ID: SWHJ9-R-1314
Recovered from: LDG-L5-4-011
The system SHALL, WHEN a single item is requested, return the item for the given item id and locale. The locale MAY be given as a locale or as text, which the system SHALL convert; WHEN item id and locale are not given, the system SHALL use those set earlier for the request.

#### Scenario: Locale given as text
ID: SWHJ9-R-1314.02
- **GIVEN** an item exists in locale ja_JP
- **WHEN** the item is requested with its id and the locale text `ja_JP`
- **THEN** the item with its Japanese details is returned

#### Scenario: Values set earlier
ID: SWHJ9-R-1314.03
- **GIVEN** an item id and locale were set for the request
- **WHEN** the item is requested without values
- **THEN** the item for those values is returned

### Requirement: Turn a language code into a locale [LDG-L5-4-013]
ID: SWHJ9-R-0337
Recovered from: LDG-L5-4-013
The system SHALL accept language codes made of a language, a country and an optional variant separated by underscores. A code `default` (any letter case) SHALL give the system's default locale. WHEN the code is missing, empty of structure, or not recognised, the system SHALL use the default language and SHALL NOT fail. A code with one underscore SHALL give language and country; a code with two underscores SHALL give language, country and variant.

#### Scenario: Language and country
ID: SWHJ9-R-0337.02
- **GIVEN** the code `ja_JP`
- **WHEN** it is turned into a locale
- **THEN** the language is `ja` and the country `JP`

#### Scenario: Variant
ID: SWHJ9-R-0337.03
- **GIVEN** the code `en_US_POSIX`
- **WHEN** it is turned into a locale
- **THEN** language `en`, country `US` and variant `POSIX` are used and nothing fails

#### Scenario: Missing code
ID: SWHJ9-R-0337.04
- **GIVEN** no code
- **WHEN** it is turned into a locale
- **THEN** the default language is used

#### Scenario: Unrecognised code
ID: SWHJ9-R-0337.05
- **GIVEN** the code `xx`
- **WHEN** it is turned into a locale
- **THEN** the default language is used without an error

### Requirement: Default catalog request values [LDG-L5-4-014]
ID: SWHJ9-R-0338
Recovered from: LDG-L5-4-014
WHEN a catalog request is made with no values given, the system SHALL use an empty search query, empty category id, product id and item id, start 0, a count of 2, and no locale.

#### Scenario: Nothing given
ID: SWHJ9-R-0338.02
- **GIVEN** a catalog request with no values
- **WHEN** it is processed
- **THEN** the search query and ids are empty, start is 0, count is 2 and no locale is set

### Requirement: Remember a changed locale for the user and the cart [LDG-L9-1-009]
ID: SWHJ9-R-1315
Recovered from: LDG-L9-1-009
The system SHALL, WHEN a user changes the locale, remember the chosen locale for the user and apply it to the user's shopping cart.

#### Scenario: Locale change reaches cart
ID: SWHJ9-R-1315.02
- **GIVEN** a user with a shopping cart
- **WHEN** the user changes the locale to ja_JP
- **THEN** later pages are shown in ja_JP and the cart uses ja_JP

### Requirement: list categories for a requested locale with [PS-CATALOGB-REQU-0001]
ID: SWHJ9-R-1316
Recovered from: PS-CATALOGB-REQU-0001
The system SHALL list categories for a requested locale with `catid`, `name` and `descn`, ordered by `name`.

#### Scenario: PS-CATALOGB-REQU-0001 holds
ID: SWHJ9-R-1316.01
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Shoppers see the list of categories in their language, sorted by name.
- **THEN** the system satisfies: list categories for a requested locale with `catid`, `name` and `descn`, ordered by `name`.

### Requirement: return one category's `name` and `descn` for [PS-CATALOGB-REQU-0002]
ID: SWHJ9-R-1317
Recovered from: PS-CATALOGB-REQU-0002
The system SHALL return one category's `name` and `descn` for a given locale and `catid`.

#### Scenario: PS-CATALOGB-REQU-0002 holds
ID: SWHJ9-R-1317.01
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A single category can be shown with its name and description in the shopper's language.
- **THEN** the system satisfies: return one category's `name` and `descn` for a given locale and `catid`.

### Requirement: list the products of a category for [PS-CATALOGB-REQU-0003]
ID: SWHJ9-R-1318
Recovered from: PS-CATALOGB-REQU-0003
The system SHALL list the products of a category for a given locale, returning `productid`, `name`, `descn`, ordered by `name`.

#### Scenario: PS-CATALOGB-REQU-0003 holds
ID: SWHJ9-R-1318.01
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Shoppers see the products of a category, in their language, sorted by name.
- **THEN** the system satisfies: list the products of a category for a given locale, returning `productid`, `name`, `descn`, ordered by `name`.

### Requirement: return one product's `name` and `descn` for [PS-CATALOGB-REQU-0004]
ID: SWHJ9-R-1319
Recovered from: PS-CATALOGB-REQU-0004
The system SHALL return one product's `name` and `descn` for a given locale and `productid`.

#### Scenario: PS-CATALOGB-REQU-0004 holds
ID: SWHJ9-R-1319.01
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A single product can be shown with name and description in the shopper's language.
- **THEN** the system satisfies: return one product's `name` and `descn` for a given locale and `productid`.

### Requirement: Show one item for a locale [PS-CATALOGB-REQU-0005]
ID: SWHJ9-R-0027
Recovered from: PS-CATALOGB-REQU-0005
The system SHALL return one item for a given locale and item id with its category id, product id, product name, image location, description, attributes 1 to 5, list price and unit cost. The product name SHALL be the name of the product in the same locale as the item details.

#### Scenario: Item returned with product name
ID: SWHJ9-R-0027.02
- **GIVEN** item EST-1 has en_US item details and its product has en_US name Angelfish
- **WHEN** the item is requested for locale en_US
- **THEN** the result holds category id, product id, name Angelfish, image, description, attributes, list price and unit cost

#### Scenario: Name follows the locale
ID: SWHJ9-R-0027.03
- **GIVEN** the product has name Angelfish in en_US and a different name in ja_JP
- **WHEN** the item is requested for locale ja_JP
- **THEN** the product name is the ja_JP name

#### Scenario: Unknown item
ID: SWHJ9-R-0027.04
- **GIVEN** no item with the id exists
- **WHEN** it is requested
- **THEN** no item is returned

### Requirement: List the items of a product in a stable order [PS-CATALOGB-REQU-0006]
ID: SWHJ9-R-0028
Recovered from: PS-CATALOGB-REQU-0006
The system SHALL list the items of a product for a given locale and product id, each with category id, product name, item id, image location, description, attributes 1 to 5, list price and unit cost, in a stable and documented order: by item id ascending.

#### Scenario: Items sorted by item id
ID: SWHJ9-R-0028.02
- **GIVEN** a product has items EST-3, EST-1 and EST-2
- **WHEN** its items are listed for a locale
- **THEN** they are returned in the order EST-1, EST-2, EST-3

#### Scenario: Same order on repeat
ID: SWHJ9-R-0028.03
- **GIVEN** the same product
- **WHEN** the items are listed twice
- **THEN** both lists are in identical order

#### Scenario: Fields present
ID: SWHJ9-R-0028.04
- **GIVEN** a product with one item
- **WHEN** its items are listed
- **THEN** the entry holds category id, name, item id, image, description, attributes 1 to 5, list price and unit cost

### Requirement: search items for a given locale by [PS-CATALOGB-BUSI-0001]
ID: SWHJ9-R-0339
Recovered from: PS-CATALOGB-BUSI-0001
The system SHALL search items for a given locale by matching, case-insensitively with `like`, each search term against the product `name`, the `catid` and the item `descn`; a term matches when any of the three matches, and the terms are combined with `or`.

#### Scenario: PS-CATALOGB-BUSI-0001 holds
ID: SWHJ9-R-0339.01
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A search finds items whose product name, category or description contains any of the typed words, in the shopper's language.
- **THEN** the system satisfies: search items for a given locale by matching, case-insensitively with `like`, each search term against the product `name`, the `catid` and the item `descn`; a term matches when any of the three matches, and the terms are combined with `or`.

### Requirement: Show the welcome page [PS-CATALOGB-SCRE-0001]
ID: SWHJ9-R-0341
Recovered from: PS-CATALOGB-SCRE-0001
The system SHALL provide the welcome page titled `Welcome to the BluePrints Petstore` in `en_US`, `ようこそ` in `ja_JP` and `欢迎您` in `zh_CN`. It SHALL be composed of a banner, a sidebar, a body, a footer, a my-list area and an advice banner, in the common page layout.

#### Scenario: English title
ID: SWHJ9-R-0341.02
- **GIVEN** the user's locale is `en_US`
- **WHEN** the welcome page is shown
- **THEN** the title is `Welcome to the BluePrints Petstore`

#### Scenario: Japanese title
ID: SWHJ9-R-0341.03
- **GIVEN** the user's locale is `ja_JP`
- **WHEN** the welcome page is shown
- **THEN** the title is `ようこそ`

#### Scenario: Chinese title
ID: SWHJ9-R-0341.04
- **GIVEN** the user's locale is `zh_CN`
- **WHEN** the welcome page is shown
- **THEN** the title is `欢迎您` and all six areas are present

### Requirement: Show the category page [PS-CATALOGB-SCRE-0002]
ID: SWHJ9-R-0342
Recovered from: PS-CATALOGB-SCRE-0002
The system SHALL provide the category page titled `Items` in `en_US`, `カテゴリ` in `ja_JP` and `宠物种类` in `zh_CN`. It SHALL be composed of a banner, a sidebar, a body, a footer and a my-list area.

#### Scenario: English title
ID: SWHJ9-R-0342.02
- **GIVEN** the user's locale is `en_US`
- **WHEN** the category page is shown
- **THEN** the title is `Items`

#### Scenario: Japanese title
ID: SWHJ9-R-0342.03
- **GIVEN** the user's locale is `ja_JP`
- **WHEN** the category page is shown
- **THEN** the title is `カテゴリ`

#### Scenario: Chinese title
ID: SWHJ9-R-0342.04
- **GIVEN** the user's locale is `zh_CN`
- **WHEN** the category page is shown
- **THEN** the title is `宠物种类` and the five areas are present

### Requirement: Show the product page [PS-CATALOGB-SCRE-0003]
ID: SWHJ9-R-0343
Recovered from: PS-CATALOGB-SCRE-0003
The system SHALL provide the product page titled `Product` in `en_US`, `商品に相当するアイテム` in `ja_JP` and `产品系列` in `zh_CN`. It SHALL be composed of a banner, a sidebar, a body, a footer and a my-list area.

#### Scenario: English title
ID: SWHJ9-R-0343.02
- **GIVEN** the user's locale is `en_US`
- **WHEN** the product page is shown
- **THEN** the title is `Product`

#### Scenario: Japanese title
ID: SWHJ9-R-0343.03
- **GIVEN** the user's locale is `ja_JP`
- **WHEN** the product page is shown
- **THEN** the title is `商品に相当するアイテム`

#### Scenario: Chinese title
ID: SWHJ9-R-0343.04
- **GIVEN** the user's locale is `zh_CN`
- **WHEN** the product page is shown
- **THEN** the title is `产品系列` and the five areas are present

### Requirement: Show the item page [PS-CATALOGB-SCRE-0004]
ID: SWHJ9-R-0344
Recovered from: PS-CATALOGB-SCRE-0004
The system SHALL provide the item page titled `Item` in `en_US`, `アイテム` in `ja_JP` and `详细产品` in `zh_CN`. It SHALL be composed of a banner, a sidebar, a body, a footer and a my-list area.

#### Scenario: English title
ID: SWHJ9-R-0344.02
- **GIVEN** the user's locale is `en_US`
- **WHEN** the item page is shown
- **THEN** the title is `Item`

#### Scenario: Japanese title
ID: SWHJ9-R-0344.03
- **GIVEN** the user's locale is `ja_JP`
- **WHEN** the item page is shown
- **THEN** the title is `アイテム`

#### Scenario: Chinese title
ID: SWHJ9-R-0344.04
- **GIVEN** the user's locale is `zh_CN`
- **WHEN** the item page is shown
- **THEN** the title is `详细产品` and the five areas are present

### Requirement: Show the search page [PS-CATALOGB-SCRE-0005]
ID: SWHJ9-R-0345
Recovered from: PS-CATALOGB-SCRE-0005
The system SHALL provide the search page titled `Search` in `en_US`, `検索` in `ja_JP` and `检索` in `zh_CN`. It SHALL be composed of a banner, a sidebar, a body, a footer and a my-list area.

#### Scenario: English title
ID: SWHJ9-R-0345.02
- **GIVEN** the user's locale is `en_US`
- **WHEN** the search page is shown
- **THEN** the title is `Search`

#### Scenario: Japanese title
ID: SWHJ9-R-0345.03
- **GIVEN** the user's locale is `ja_JP`
- **WHEN** the search page is shown
- **THEN** the title is `検索`

#### Scenario: Chinese title
ID: SWHJ9-R-0345.04
- **GIVEN** the user's locale is `zh_CN`
- **WHEN** the search page is shown
- **THEN** the title is `检索` and the five areas are present

### Requirement: Show the general error page [PS-CATALOGB-SCRE-0006]
ID: SWHJ9-R-0346
Recovered from: PS-CATALOGB-SCRE-0006
The system SHALL provide the general error page titled `General Error` in `en_US`, `General Error` in `ja_JP` and `一般错误` in `zh_CN`. It SHALL be composed of a banner, a sidebar, a body and a footer.

#### Scenario: English title
ID: SWHJ9-R-0346.02
- **GIVEN** the user's locale is `en_US`
- **WHEN** the general error page is shown
- **THEN** the title is `General Error`

#### Scenario: Japanese title
ID: SWHJ9-R-0346.03
- **GIVEN** the user's locale is `ja_JP`
- **WHEN** the general error page is shown
- **THEN** the title is `General Error`

#### Scenario: Chinese title
ID: SWHJ9-R-0346.04
- **GIVEN** the user's locale is `zh_CN`
- **WHEN** the general error page is shown
- **THEN** the title is `一般错误` and the four areas are present

### Requirement: Render every screen in the common page layout by default [PS-CATALOGB-REQU-0007]
ID: SWHJ9-R-0340
Recovered from: PS-CATALOGB-REQU-0007
The system SHALL render every screen in the common page layout unless the definition of that screen names a different layout.

#### Scenario: Screen names no layout
ID: SWHJ9-R-0340.02
- **GIVEN** a screen whose definition names no layout
- **WHEN** the screen is requested
- **THEN** the page is shown in the common page layout

#### Scenario: Screen names its own layout
ID: SWHJ9-R-0340.03
- **GIVEN** a screen whose definition names another layout
- **WHEN** the screen is requested
- **THEN** the page is shown in that other layout and not in the common one

### Requirement: Show the general error page on a general failure [PS-CATALOGB-BUSI-0002]
ID: SWHJ9-R-2828
Recovered from: PS-CATALOGB-BUSI-0002
The system SHALL, WHEN a general failure occurs while handling a request, show the general error page.

#### Scenario: General failure
ID: SWHJ9-R-2828.02
- **GIVEN** a request during which a general failure occurs
- **WHEN** the failure is raised
- **THEN** the general error page is shown

### Requirement: Show the help page [WAF-SCR-SCREEN-0013]
ID: SWHJ9-R-0358
Recovered from: WAF-SCR-SCREEN-0013
The system SHALL provide a help page with the page title `Help`, composed of a banner, a top index, a body, a footer and a developer annotation panel.

#### Scenario: Help page content
ID: SWHJ9-R-0358.02
- **GIVEN** a user
- **WHEN** the help page is shown
- **THEN** the title is `Help` and the banner, top index, body, footer and developer annotation panel are present

### Requirement: Reach storefront screens at fixed addresses without sign-in [WAF-NAV-REQ-0002]
ID: SWHJ9-R-0350
Recovered from: WAF-NAV-REQ-0002
The system SHALL show the main screen at `/main`, search at `/search`, category at `/category`, product at `/product`, catalog at `/catalog`, error at `/error`, help at `/help` and product details at `/productdetails`, and SHALL NOT require the user to sign in for any of them.

#### Scenario: Address shows its screen
ID: SWHJ9-R-0350.02
- **GIVEN** a user who is not signed in
- **WHEN** the user requests `/help`
- **THEN** the help screen is shown

#### Scenario: No sign-in
ID: SWHJ9-R-0350.03
- **GIVEN** a user who is not signed in
- **WHEN** the user requests `/productdetails`
- **THEN** the product details screen is shown without asking for sign-in

### Requirement: Show the main screen at the language address [WAF-LNG-WF-0001]
ID: SWHJ9-R-0348
Recovered from: WAF-LNG-WF-0001
WHEN a user requests the address `/language`, the system SHALL show the main screen.

#### Scenario: Language address
ID: SWHJ9-R-0348.02
- **GIVEN** a user
- **WHEN** the user requests `/language`
- **THEN** the main screen is shown

### Requirement: Offer the storefront in English and Japanese [WAF-LOC-REQ-0001]
ID: SWHJ9-R-0349
Recovered from: WAF-LOC-REQ-0001
The system SHALL offer the storefront screens in the locales `en_US` and `ja_JP`, with the screen texts of each locale kept separate from the other.

#### Scenario: English storefront
ID: SWHJ9-R-0349.02
- **GIVEN** the user's locale is `en_US`
- **WHEN** a storefront screen is shown
- **THEN** its texts are the English ones

#### Scenario: Japanese storefront
ID: SWHJ9-R-0349.03
- **GIVEN** the user's locale is `ja_JP`
- **WHEN** a storefront screen is shown
- **THEN** its texts are the Japanese ones

### Requirement: Change the locale from a request [WAF-LOC-WF-0002]
ID: SWHJ9-R-2880
Recovered from: WAF-LOC-WF-0002
WHEN a request is made at `changelocale.do`, the system SHALL change the user's locale and show the locale change confirmation page. A request at `changeclientchachelinklocale.do` SHALL do the same and choose the next page from the state carried by the client.

#### Scenario: Change locale
ID: SWHJ9-R-2880.02
- **GIVEN** a user on any page
- **WHEN** the user requests `changelocale.do` with a locale
- **THEN** the locale changes and the confirmation page is shown

#### Scenario: Client state variant
ID: SWHJ9-R-2880.03
- **GIVEN** a page carrying client state
- **WHEN** the user requests `changeclientchachelinklocale.do`
- **THEN** the locale changes and the next page is chosen from that state

### Requirement: Catalog languages and page size [CONF-CATALOG-BROWSING-REQ-0001]
ID: SWHJ9-R-0167
Recovered from: CONF-CATALOG-BROWSING-REQ-0001
The system SHALL offer the catalog in the locales en_US, ja_JP and zh_CN, SHALL use en_US when no locale was chosen, and SHALL show 2 items per catalog page.

#### Scenario: Default locale
ID: SWHJ9-R-0167.02
- **GIVEN** a visitor has chosen no locale
- **WHEN** the visitor opens the catalog
- **THEN** the catalog is shown in en_US

#### Scenario: Offered locales
ID: SWHJ9-R-0167.03
- **GIVEN** any visitor
- **WHEN** the visitor lists the available locales
- **THEN** en_US, ja_JP and zh_CN are offered

#### Scenario: Page size
ID: SWHJ9-R-0167.04
- **GIVEN** a product with 5 items
- **WHEN** the first catalog page is shown
- **THEN** 2 items are shown with a link to the next page

### Requirement: Store categories with a unique id [DDL-DM-ENT-0001]
ID: SWHJ9-R-0009
Recovered from: DDL-DM-ENT-0001
The system SHALL store each category with a mandatory category id of up to 10 characters, and no two categories SHALL have the same category id.

#### Scenario: Store a category
ID: SWHJ9-R-0009.02
- **GIVEN** no category with id DOGS exists
- **WHEN** a category with id DOGS is stored
- **THEN** the category is saved

#### Scenario: Refuse duplicate id
ID: SWHJ9-R-0009.03
- **GIVEN** a category with id DOGS exists
- **WHEN** another category with id DOGS is stored
- **THEN** the request is refused and only the first category remains

#### Scenario: Refuse id that is too long or missing
ID: SWHJ9-R-0009.04
- **GIVEN** any state
- **WHEN** a category is stored with an id of 11 characters or with no id
- **THEN** the request is refused and nothing is saved

### Requirement: Store category names per locale [DDL-DM-ENT-0002]
ID: SWHJ9-R-0010
Recovered from: DDL-DM-ENT-0002
The system SHALL store, for each category and locale, a mandatory name of up to 80 characters and an optional image location and description of up to 255 characters each. The locale is mandatory and at most 10 characters. The system SHALL refuse details for a category that does not exist.

#### Scenario: Store category details
ID: SWHJ9-R-0010.02
- **GIVEN** category DOGS exists
- **WHEN** details with name Dogs are stored for locale en_US
- **THEN** the details are saved and returned for DOGS in en_US

#### Scenario: Different locale kept apart
ID: SWHJ9-R-0010.03
- **GIVEN** details for DOGS in en_US exist
- **WHEN** details for DOGS in ja_JP are stored
- **THEN** both exist and each is returned for its own locale

#### Scenario: Refuse unknown category
ID: SWHJ9-R-0010.04
- **GIVEN** no category UNKNOWN exists
- **WHEN** details are stored for UNKNOWN
- **THEN** the request is refused and nothing is saved

#### Scenario: Refuse missing name
ID: SWHJ9-R-0010.05
- **GIVEN** category DOGS exists
- **WHEN** details are stored without a name
- **THEN** the request is refused and nothing is saved

### Requirement: Store item details per locale [DDL2-DM-ENT-0002]
ID: SWHJ9-R-0001
Recovered from: DDL2-DM-ENT-0002
The system SHALL store, for each item and locale, one set of item details consisting of a mandatory list price and a mandatory unit cost (each a decimal amount of up to 10 digits with 2 fraction digits), a mandatory image location of up to 255 characters, a mandatory description of up to 255 characters, and up to five optional attributes (attribute 1 to attribute 5) of up to 80 characters each. The system SHALL refuse to store item details for an item that does not exist.

#### Scenario: Store details for an existing item
ID: SWHJ9-R-0001.02
- **GIVEN** an item exists
- **WHEN** details are stored for that item in locale en_US with list price 10.50, unit cost 8.25, an image location, a description and no attributes
- **THEN** the details are saved and can be read back for that item and locale

#### Scenario: One set of details per item and locale
ID: SWHJ9-R-0001.03
- **GIVEN** details exist for an item in locale en_US
- **WHEN** details for the same item in locale ja_JP are stored
- **THEN** both sets are kept and each is returned only for its own locale

#### Scenario: Refuse details for an unknown item
ID: SWHJ9-R-0001.04
- **GIVEN** no item with the given id exists
- **WHEN** details are stored for that item id
- **THEN** the request is refused and nothing is saved

#### Scenario: Refuse missing mandatory value
ID: SWHJ9-R-0001.05
- **GIVEN** an item exists
- **WHEN** details are stored without a unit cost
- **THEN** the request is refused and nothing is saved

### Requirement: Store products within a category [DDL3-PRODUCT-0001]
ID: SWHJ9-R-0012
Recovered from: DDL3-PRODUCT-0001
The system SHALL store each product with a mandatory product id of 10 characters that no other product has, and with a mandatory category id that refers to an existing category. The system SHALL refuse a product whose category does not exist.

#### Scenario: Store a product
ID: SWHJ9-R-0012.02
- **GIVEN** category FISH exists
- **WHEN** product FI-SW-01 in category FISH is stored
- **THEN** the product is saved

#### Scenario: Refuse duplicate product id
ID: SWHJ9-R-0012.03
- **GIVEN** product FI-SW-01 exists
- **WHEN** another product with id FI-SW-01 is stored
- **THEN** the request is refused

#### Scenario: Refuse unknown category
ID: SWHJ9-R-0012.04
- **GIVEN** no category NONE exists
- **WHEN** a product in category NONE is stored
- **THEN** the request is refused and nothing is saved

### Requirement: Store product descriptions per locale [DDL3-PRODDET-0001]
ID: SWHJ9-R-0011
Recovered from: DDL3-PRODDET-0001
The system SHALL store, for each product and locale, a mandatory name of at most 80 characters and an optional image location and description of at most 255 characters each. The system SHALL refuse a description for a product that does not exist.

#### Scenario: Store a product description
ID: SWHJ9-R-0011.02
- **GIVEN** product FI-SW-01 exists
- **WHEN** a description with name Angelfish is stored for locale en_US
- **THEN** it is saved and returned for that product and locale

#### Scenario: Refuse unknown product
ID: SWHJ9-R-0011.03
- **GIVEN** no product XX-00 exists
- **WHEN** a description is stored for XX-00
- **THEN** the request is refused and nothing is saved

#### Scenario: Refuse missing name
ID: SWHJ9-R-0011.04
- **GIVEN** product FI-SW-01 exists
- **WHEN** a description is stored without a name
- **THEN** the request is refused and nothing is saved
