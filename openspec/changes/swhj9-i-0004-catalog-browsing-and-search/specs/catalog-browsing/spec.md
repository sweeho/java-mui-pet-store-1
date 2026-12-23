## ADDED Requirements

### Requirement: Screen /schemas/EntityCatalog.properties display (LDG-L0-9-009) [LDG-L0-9-009]
ID: SWHJ9-R-0240
Recovered from: LDG-L0-9-009
The system SHALL, WHEN the cached entity catalog is null, load properties from `/schemas/EntityCatalog.properties`, rewrite values, then cache them; a load failure (IOException) is not handled and propagates from the page. WHEN a property value starts with `/` THEN the system SHALL replace it with an absolute URL resolved against the request URL. WHEN the value starts with `//` THEN the system SHALL resolve the value minus its first character against the request URL without the context path; otherwise it SHALL prefix the context path to the value. The system SHALL always write the catalog to the response in properties format with the header comment `Entity Catalog`. GIVEN the catalog is already cached THEN the system SHALL reuse it, so URLs resolved from the first request are served to all later requests.

#### Scenario: LDG-L0-9-009 holds
- **GIVEN** the `/schemas/EntityCatalog.properties` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , WHEN the cached entity catalog is null, load properties from `/schemas/EntityCatalog.properties`, rewrite values, then cache them; a load failure (IOException) is not handled and propagates from the page. WHEN a property value starts with `/` THEN the system SHALL replace it with an absolute URL resolved against the request URL. WHEN the value starts with `//` THEN the system SHALL resolve the value minus its first character against the request URL without the context path; otherwise it SHALL prefix the context path to the value. The system SHALL always write the catalog to the response in properties format with the header comment `Entity Catalog`. GIVEN the catalog is already cached THEN the system SHALL reuse it, so URLs resolved from the first request are served to all later requests.

### Requirement: Screen Entity Catalog display (LDG-L0-9-010) [LDG-L0-9-010]
ID: SWHJ9-R-0241
Recovered from: LDG-L0-9-010
The system SHALL write the catalog output with a timestamp comment line after the header `Entity Catalog`.

#### Scenario: LDG-L0-9-010 holds
- **GIVEN** the `Entity Catalog` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: write the catalog output with a timestamp comment line after the header `Entity Catalog`.

### Requirement: handle every request for a URL ending [LDG-L0-110-001]
ID: SWHJ9-R-0179
Recovered from: LDG-L0-110-001
The system SHALL handle every request for a URL ending in `.screen` through the template service (usable with Struts but not requiring it) and display the page titled `Templating`. GIVEN a `language` parameter is given WHEN the page is requested THEN the system SHALL display it in that language, overriding the user's session locale. The system SHALL take supported languages from the `languages` setting as Language_Country or Language_Country_Variant codes (for example `en_US,ja_JP`), limited to locales supported by java.util.Locale. The system SHALL require, for each language, a screen definitions file in /WEB-INF/ named `screendefintions_Language_Country` or `screendefintions_Language_Country_Variant` (for example `screendefintions_en_US`, `screendefintions_ja_JP`). The system SHALL take the default language from the `default_language` setting (for example `en_US`).

#### Scenario: LDG-L0-110-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Pages ending in .screen are built by the template service, can be shown in a chosen language, and each supported language has its own screen definitions file. A default language is configured.
- **THEN** the system satisfies: handle every request for a URL ending in `.screen` through the template service (usable with Struts but not requiring it) and display the page titled `Templating`. GIVEN a `language` parameter is given WHEN the page is requested THEN the system SHALL display it in that language, overriding the user's session locale. The system SHALL take supported languages from the `languages` setting as Language_Country or Language_Country_Variant codes (for example `en_US,ja_JP`), limited to locales supported by java.util.Locale. The system SHALL require, for each language, a screen definitions file in /WEB-INF/ named `screendefintions_Language_Country` or `screendefintions_Language_Country_Variant` (for example `screendefintions_en_US`, `screendefintions_ja_JP`). The system SHALL take the default language from the `default_language` setting (for example `en_US`).

### Requirement: use the required default template (path starting [LDG-L0-110-002]
ID: SWHJ9-R-0180
Recovered from: LDG-L0-110-002
The system SHALL use the required default template (path starting with / relative to the context root, for example `/template.jsp`) for every screen that names no template. GIVEN a screen names a template WHEN it is requested THEN the system SHALL use the named template defined with a url (for example `special` with `/template2.jsp`). The system SHALL define each screen with a name, an optional template, and parameter key/value entries, where the value is a URL resource unless direct=true, in which case the value text is included directly (for example screens `main` and `special` with `Welcome to theThe Template Example`, `/banner.jsp`, `/sidebar.jsp`, `/main.jsp`, `/footer.jsp`). The system SHALL require the screen definitions file to be in the /WEB-INF/ root directory, one per language recommended.

#### Scenario: LDG-L0-110-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Screens use the default template unless they name another one. Screens are defined by name with parts that are either page URLs or direct text. Definition files live in the WEB-INF root.
- **THEN** the system satisfies: use the required default template (path starting with / relative to the context root, for example `/template.jsp`) for every screen that names no template. GIVEN a screen names a template WHEN it is requested THEN the system SHALL use the named template defined with a url (for example `special` with `/template2.jsp`). The system SHALL define each screen with a name, an optional template, and parameter key/value entries, where the value is a URL resource unless direct=true, in which case the value text is included directly (for example screens `main` and `special` with `Welcome to theThe Template Example`, `/banner.jsp`, `/sidebar.jsp`, `/main.jsp`, `/footer.jsp`). The system SHALL require the screen definitions file to be in the /WEB-INF/ root directory, one per language recommended.

### Requirement: a screen is requested THEN the system [LDG-L0-110-003]
ID: SWHJ9-R-0181
Recovered from: LDG-L0-110-003
WHEN a screen is requested THEN the system SHALL put the screen data into request scope and forward to the template page, which assembles the screen with the Insert tag. The system SHALL keep one template per language, with encoding set by the content type directive (for example `text/html;charset=SJIS`), and the example template SHALL insert title, banner, body, sidebar and footer through the tag library `/WEB-INF/macrotemplate.tld`. GIVEN the Insert tag is used WHEN direct is `true` THEN the system SHALL include the text as is; otherwise the system SHALL include the parameter as a URL at run time. WHEN `change-locale.do` is called with a `locale` parameter (Language_Country or Language_Country_Variant, such as `en_US` or `ja_JP`) THEN the system SHALL change the session locale for all subsequent pages.

#### Scenario: LDG-L0-110-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A requested screen is assembled from a template that inserts its parts; direct text is shown as is and other parts are included from their URLs. Calling change-locale changes the language for later pages.
- **THEN** the system satisfies: WHEN a screen is requested THEN the system SHALL put the screen data into request scope and forward to the template page, which assembles the screen with the Insert tag. The system SHALL keep one template per language, with encoding set by the content type directive (for example `text/html;charset=SJIS`), and the example template SHALL insert title, banner, body, sidebar and footer through the tag library `/WEB-INF/macrotemplate.tld`. GIVEN the Insert tag is used WHEN direct is `true` THEN the system SHALL include the text as is; otherwise the system SHALL include the parameter as a URL at run time. WHEN `change-locale.do` is called with a `locale` parameter (Language_Country or Language_Country_Variant, such as `en_US` or `ja_JP`) THEN the system SHALL change the session locale for all subsequent pages.

### Requirement: Screen The BluePrints Web Application Framework is Designed Accordingly display (LDG-L0-110-004) [LDG-L0-110-004]
ID: SWHJ9-R-0182
Recovered from: LDG-L0-110-004
The system SHALL display on the waf page the text `The BluePrints Web Application Framework is Designed Accordingly`, and SHALL display the image `images/waf_general.gif` centered, followed by line breaks.

#### Scenario: LDG-L0-110-004 holds
- **GIVEN** the `The BluePrints Web Application Framework is Designed Accordingly` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: display on the waf page the text `The BluePrints Web Application Framework is Designed Accordingly`, and SHALL display the image `images/waf_general.gif` centered, followed by line breaks.

### Requirement: , WHEN a cached entry exists and [LDG-L0-111-003]
ID: SWHJ9-R-1010
Recovered from: LDG-L0-111-003
The system SHALL, WHEN a cached entry exists and is expired, discard it and remove it from its scope. The system SHALL, WHEN there is no valid cached entry, evaluate and buffer the body; otherwise it SHALL skip the body.

#### Scenario: LDG-L0-111-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Expired cached content is dropped. If there is no valid cached content the page body is evaluated and buffered; if there is, the body is skipped.
- **THEN** the system satisfies: , WHEN a cached entry exists and is expired, discard it and remove it from its scope. The system SHALL, WHEN there is no valid cached entry, evaluate and buffer the body; otherwise it SHALL skip the body.

### Requirement: look up a cache entry in the [LDG-L0-111-004]
ID: SWHJ9-R-1011
Recovered from: LDG-L0-111-004
The system SHALL look up a cache entry in the servlet context, session, request or page attributes WHEN the scope is `context`, `session`, `request` or `page` respectively. GIVEN any other scope, THEN no entry is returned.

#### Scenario: LDG-L0-111-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Cached content is looked up in the storage level named by the scope; unknown scopes find nothing.
- **THEN** the system satisfies: look up a cache entry in the servlet context, session, request or page attributes WHEN the scope is `context`, `session`, `request` or `page` respectively. GIVEN any other scope, THEN no entry is returned.

### Requirement: , WHEN the scope is `context`, `session`, [LDG-L0-111-005]
ID: SWHJ9-R-1012
Recovered from: LDG-L0-111-005
The system SHALL, WHEN the scope is `context`, `session`, `request` or `page`, remove the attribute under the key from the corresponding scope. GIVEN any other scope, THEN nothing is done.

#### Scenario: LDG-L0-111-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Removing cached content works only for the four known scopes; other scopes do nothing.
- **THEN** the system satisfies: , WHEN the scope is `context`, `session`, `request` or `page`, remove the attribute under the key from the corresponding scope. GIVEN any other scope, THEN nothing is done.

### Requirement: , WHEN no cached entry exists and [LDG-L0-111-006]
ID: SWHJ9-R-0183
Recovered from: LDG-L0-111-006
The system SHALL, WHEN no cached entry exists and body content is non-null, create an entry with the content and duration, store it in the scope if the scope is `context`, `session`, `request` or `page`, and print the content to the enclosing writer regardless of scope. GIVEN a scope that is none of those, THEN nothing is cached, the body is re-evaluated each time, and its content is still printed. The system SHALL, WHEN a cached entry exists, print the cached content instead of the body. GIVEN an IOException on printing, THEN the system SHALL log `ChacheTag: Problems with writing...` (new entry) or `CacheTag: Problems with writing...` (cached entry) to stderr and swallow the error.

#### Scenario: LDG-L0-111-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Fresh content is cached (for known scopes) and shown; cached content is shown instead of the body; write errors are logged and ignored.
- **THEN** the system satisfies: , WHEN no cached entry exists and body content is non-null, create an entry with the content and duration, store it in the scope if the scope is `context`, `session`, `request` or `page`, and print the content to the enclosing writer regardless of scope. GIVEN a scope that is none of those, THEN nothing is cached, the body is re-evaluated each time, and its content is still printed. The system SHALL, WHEN a cached entry exists, print the cached content instead of the body. GIVEN an IOException on printing, THEN the system SHALL log `ChacheTag: Problems with writing...` (new entry) or `CacheTag: Problems with writing...` (cached entry) to stderr and swallow the error.

### Requirement: , at the end of the tag, [LDG-L0-111-007]
ID: SWHJ9-R-1013
Recovered from: LDG-L0-111-007
The system SHALL, at the end of the tag, reset scope, name, duration (to `0`) and entry, and evaluate the rest of the page.

#### Scenario: LDG-L0-111-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The tag clears its settings at its end and the page continues.
- **THEN** the system satisfies: , at the end of the tag, reset scope, name, duration (to `0`) and entry, and evaluate the rest of the page.

### Requirement: , WHEN an entry is created, store [LDG-L0-111-008]
ID: SWHJ9-R-1014
Recovered from: LDG-L0-111-008
The system SHALL, WHEN an entry is created, store its content, creation time in milliseconds and duration.

#### Scenario: LDG-L0-111-008 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: , WHEN an entry is created, store its content, creation time in milliseconds and duration.

### Requirement: treat an entry as expired when the [LDG-L0-111-009]
ID: SWHJ9-R-0184
Recovered from: LDG-L0-111-009
The system SHALL treat an entry as expired when the elapsed milliseconds since creation exceed its duration. GIVEN a duration not set (default `0`), THEN the entry expires after any elapsed time over 0 ms, so it is effectively not cached beyond the same millisecond.

#### Scenario: LDG-L0-111-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Cached content expires once its age exceeds the duration; with no duration it is effectively not cached.
- **THEN** the system satisfies: treat an entry as expired when the elapsed milliseconds since creation exceed its duration. GIVEN a duration not set (default `0`), THEN the entry expires after any elapsed time over 0 ms, so it is effectively not cached beyond the same millisecond.

### Requirement: evaluate the checkbox tag body as buffered. [LDG-L0-111-010]
ID: SWHJ9-R-1015
Recovered from: LDG-L0-111-010
The system SHALL evaluate the checkbox tag body as buffered.

#### Scenario: LDG-L0-111-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The checkbox tag's body is evaluated and buffered.
- **THEN** the system satisfies: evaluate the checkbox tag body as buffered.

### Requirement: emit an HTML checkbox input starting `<input [LDG-L0-111-011]
ID: SWHJ9-R-1016
Recovered from: LDG-L0-111-011
The system SHALL emit an HTML checkbox input starting `<input type="checkbox"` and ending `>`. WHEN name is not null, it SHALL add ` name="<name>"`. WHEN value is not null, it SHALL add ` value="<value>"`. WHEN checked is false, it SHALL add ` checked` (inverted: the default checked=true yields no checked attribute).

#### Scenario: LDG-L0-111-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A checkbox input is written with optional name and value; the checked attribute appears only when the checked setting is false.
- **THEN** the system satisfies: emit an HTML checkbox input starting `<input type="checkbox"` and ending `>`. WHEN name is not null, it SHALL add ` name="<name>"`. WHEN value is not null, it SHALL add ` value="<value>"`. WHEN checked is false, it SHALL add ` checked` (inverted: the default checked=true yields no checked attribute).

### Requirement: , GIVEN an IOException on writing, raise [LDG-L0-111-012]
ID: SWHJ9-R-0185
Recovered from: LDG-L0-111-012
The system SHALL, GIVEN an IOException on writing, raise a tag error with message prefixed `CheckboxTag: ` followed by the cause message. The system SHALL after the tag end always reset value and name to null and checked to `true`. At tag end the body content is not output, the enclosing form tag is looked up but not used, and name and value are written without escaping.

#### Scenario: LDG-L0-111-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Write failures raise an error prefixed `CheckboxTag: `; the tag resets its settings after use; body is not output and values are not escaped.
- **THEN** the system satisfies: , GIVEN an IOException on writing, raise a tag error with message prefixed `CheckboxTag: ` followed by the cause message. The system SHALL after the tag end always reset value and name to null and checked to `true`. At tag end the body content is not output, the enclosing form tag is looked up but not used, and name and value are written without escaping.

### Requirement: , whenever a cache entry is looked [LDG-L0-111-013]
ID: SWHJ9-R-1017
Recovered from: LDG-L0-111-013
The system SHALL, whenever a cache entry is looked up, stored or removed, use as key the request URL, then `#`, then the tag name, then `?`, then the query string. Pages with different URLs, names or query strings get separate entries. GIVEN a request with no query string, THEN the literal text `null` follows the `?`.

#### Scenario: LDG-L0-111-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Cache entries are separated by URL, tag name and query string.
- **THEN** the system satisfies: , whenever a cache entry is looked up, stored or removed, use as key the request URL, then `#`, then the tag name, then `?`, then the query string. Pages with different URLs, names or query strings get separate entries. GIVEN a request with no query string, THEN the literal text `null` follows the `?`.

### Requirement: , WHEN an option is added to [LDG-L0-113-006]
ID: SWHJ9-R-1018
Recovered from: LDG-L0-113-006
The system SHALL, WHEN an option is added to a select, store it by value in a sorted collection so options render in value order and a duplicate value overwrites the earlier option.

#### Scenario: LDG-L0-113-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Select options display in value order; a repeated value replaces the earlier option.
- **THEN** the system satisfies: , WHEN an option is added to a select, store it by value in a sorted collection so options render in value order and a duplicate value overwrites the earlier option.

### Requirement: , WHEN the select tag starts, evaluate [LDG-L0-113-007]
ID: SWHJ9-R-1019
Recovered from: LDG-L0-113-007
The system SHALL, WHEN the select tag starts, evaluate the body and buffer it.

#### Scenario: LDG-L0-113-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The content inside a select tag is evaluated and buffered.
- **THEN** the system satisfies: , WHEN the select tag starts, evaluate the body and buffer it.

### Requirement: , WHEN the select is editable, emit [LDG-L0-113-008]
ID: SWHJ9-R-1020
Recovered from: LDG-L0-113-008
The system SHALL, WHEN the select is editable, emit a `<select ` element with its name and a ` size="` attribute closed by `"` only when size is greater than 0. For each option it SHALL emit `<option value="` with the value, add ` selected>` when the value equals the selected value, then the text and `</option>`, and close with `</select>`. WHEN the select is not editable, the system SHALL print only the text of the selected option with no select element. GIVEN the selected value has no matching option, THEN a null pointer error occurs.

#### Scenario: LDG-L0-113-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Editable selects render a dropdown with the selected option marked; read-only selects show only the selected text, and fail if no option matches.
- **THEN** the system satisfies: , WHEN the select is editable, emit a `<select ` element with its name and a ` size="` attribute closed by `"` only when size is greater than 0. For each option it SHALL emit `<option value="` with the value, add ` selected>` when the value equals the selected value, then the text and `</option>`, and close with `</select>`. WHEN the select is not editable, the system SHALL print only the text of the selected option with no select element. GIVEN the selected value has no matching option, THEN a null pointer error occurs.

### Requirement: , GIVEN an IOException when writing output, [LDG-L0-113-009]
ID: SWHJ9-R-2831
Recovered from: LDG-L0-113-009
The system SHALL, GIVEN an IOException when writing output, throw a tag exception with message prefixed `LinkTag: ` (not SelectTag). WHEN the end tag completes, the system SHALL always reset options, selected value, size to `0`, name, and editable to `true`. Option values and text SHALL be output without HTML escaping.

#### Scenario: LDG-L0-113-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Write errors report a LinkTag-prefixed message; tag state is reset after use; option content is not escaped.
- **THEN** the system satisfies: , GIVEN an IOException when writing output, throw a tag exception with message prefixed `LinkTag: ` (not SelectTag). WHEN the end tag completes, the system SHALL always reset options, selected value, size to `0`, name, and editable to `true`. Option values and text SHALL be output without HTML escaping.

### Requirement: , WHEN a template parameter is constructed, [LDG-L0-113-010]
ID: SWHJ9-R-1021
Recovered from: LDG-L0-113-010
The system SHALL, WHEN a template parameter is constructed, store its key, value and direct flag.

#### Scenario: LDG-L0-113-010 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: , WHEN a template parameter is constructed, store its key, value and direct flag.

### Requirement: , WHEN a template parameter is converted [LDG-L0-113-011]
ID: SWHJ9-R-1022
Recovered from: LDG-L0-113-011
The system SHALL, WHEN a template parameter is converted to text, return `[Parameter: key=` key `, value=` value `, direct=` direct `]`.

#### Scenario: LDG-L0-113-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A parameter prints as [Parameter: key=..., value=..., direct=...].
- **THEN** the system satisfies: , WHEN a template parameter is converted to text, return `[Parameter: key=` key `, value=` value `, direct=` direct `]`.

### Requirement: , WHEN a select is created before [LDG-L0-113-012]
ID: SWHJ9-R-0186
Recovered from: LDG-L0-113-012
The system SHALL, WHEN a select is created before any setters are called, default to no selected value, size `0` (no size attribute) and editable `true`.

#### Scenario: LDG-L0-113-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A select defaults to no selection, no size and editable.
- **THEN** the system satisfies: , WHEN a select is created before any setters are called, default to no selected value, size `0` (no size attribute) and editable `true`.

### Requirement: , GIVEN a screen is created with [LDG-L0-114-001]
ID: SWHJ9-R-0187
Recovered from: LDG-L0-114-001
The system SHALL, GIVEN a screen is created with a name and parameters only, store the name and parameters and leave the template name as `null`. The system SHALL accept any name or parameters, including `null`, without validation.

#### Scenario: LDG-L0-114-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A screen created with only a name and parameters keeps both and has no template name. No input is checked.
- **THEN** the system satisfies: , GIVEN a screen is created with a name and parameters only, store the name and parameters and leave the template name as `null`. The system SHALL accept any name or parameters, including `null`, without validation.

### Requirement: , WHEN a screen is created with [LDG-L0-114-002]
ID: SWHJ9-R-1023
Recovered from: LDG-L0-114-002
The system SHALL, WHEN a screen is created with a name, a template name and parameters, store the name, the template name and the parameters.

#### Scenario: LDG-L0-114-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A screen created with name, template name and parameters keeps all three.
- **THEN** the system satisfies: , WHEN a screen is created with a name, a template name and parameters, store the name, the template name and the parameters.

### Requirement: , WHEN a parameter is requested by [LDG-L0-114-003]
ID: SWHJ9-R-0188
Recovered from: LDG-L0-114-003
The system SHALL, WHEN a parameter is requested by key, return the parameter stored under that key in the screen's parameters map. GIVEN the parameters map is `null`, WHEN a parameter is requested THEN the request fails with a null pointer error.

#### Scenario: LDG-L0-114-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Looking up a screen parameter by key returns the stored one. If the screen was built with no parameter map, the lookup fails with an error.
- **THEN** the system satisfies: , WHEN a parameter is requested by key, return the parameter stored under that key in the screen's parameters map. GIVEN the parameters map is `null`, WHEN a parameter is requested THEN the request fails with a null pointer error.

### Requirement: render a screen as text showing the [LDG-L0-114-004]
ID: SWHJ9-R-1024
Recovered from: LDG-L0-114-004
The system SHALL render a screen as text showing the screen name and the parameters, in the form `Screen: name= ; , parameters= ; `, and omit the template name.

#### Scenario: LDG-L0-114-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The text form of a screen shows its name and parameters but not its template name.
- **THEN** the system satisfies: render a screen as text showing the screen name and the parameters, in the form `Screen: name= ; , parameters= ; `, and omit the template name.

### Requirement: bind the ClientController bean to the name [LDG-L0-114-005]
ID: SWHJ9-R-1025
Recovered from: LDG-L0-114-005
The system SHALL bind the ClientController bean to the name `ejb/waf/waf/ClientController`.

#### Scenario: LDG-L0-114-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The client controller component is registered under the name `ejb/waf/waf/ClientController`.
- **THEN** the system satisfies: bind the ClientController bean to the name `ejb/waf/waf/ClientController`.

### Requirement: resolve the web module reference `ejb/ClientController` to [LDG-L0-114-006]
ID: SWHJ9-R-1026
Recovered from: LDG-L0-114-006
The system SHALL resolve the web module reference `ejb/ClientController` to the bean bound as `ejb/waf/waf/ClientController`. The system SHALL use the web context root `waf` and the display name `WebTier`.

#### Scenario: LDG-L0-114-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The web module finds the client controller through its reference. The web app is served at `waf` and named `WebTier`.
- **THEN** the system satisfies: resolve the web module reference `ejb/ClientController` to the bean bound as `ejb/waf/waf/ClientController`. The system SHALL use the web context root `waf` and the display name `WebTier`.

### Requirement: , WHEN the template name of a [LDG-L0-114-007]
ID: SWHJ9-R-0189
Recovered from: LDG-L0-114-007
The system SHALL, WHEN the template name of a screen is requested, return the template name. GIVEN the screen was created without a template name THEN the system SHALL return `null`.

#### Scenario: LDG-L0-114-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Asking a screen for its template gives the template name, or nothing if none was given.
- **THEN** the system satisfies: , WHEN the template name of a screen is requested, return the template name. GIVEN the screen was created without a template name THEN the system SHALL return `null`.

### Requirement: , WHEN the parameters of a screen [LDG-L0-114-008]
ID: SWHJ9-R-0190
Recovered from: LDG-L0-114-008
The system SHALL, WHEN the parameters of a screen are requested, return the stored parameters map itself, not a copy, so callers can modify it.

#### Scenario: LDG-L0-114-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Callers receive the screen's own parameter map and can change it.
- **THEN** the system satisfies: , WHEN the parameters of a screen are requested, return the stored parameters map itself, not a copy, so callers can modify it.

### Requirement: deploy with an empty server-name and an [LDG-L0-114-009]
ID: SWHJ9-R-2832
Recovered from: LDG-L0-114-009
The system SHALL deploy with an empty server-name and an empty role mapping in both runtime descriptors.

#### Scenario: LDG-L0-114-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** At deployment, no server name and no role mappings are set in either runtime descriptor.
- **THEN** the system satisfies: deploy with an empty server-name and an empty role mapping in both runtime descriptors.

### Requirement: include the EJB module `catalog-ejb.jar`. [LDG-L0-15-035]
ID: SWHJ9-R-1027
Recovered from: LDG-L0-15-035
The system SHALL include the EJB module `catalog-ejb.jar`.

#### Scenario: LDG-L0-15-035 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The application packages the catalog EJB module.
- **THEN** the system satisfies: include the EJB module `catalog-ejb.jar`.

### Requirement: include the web module `petstore.war` with context [LDG-L0-15-036]
ID: SWHJ9-R-1028
Recovered from: LDG-L0-15-036
The system SHALL include the web module `petstore.war` with context root `petstore`, and the application display name SHALL be `PetStoreEAR`.

#### Scenario: LDG-L0-15-036 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The storefront web module is served under the context root petstore, and the application is named PetStoreEAR.
- **THEN** the system satisfies: include the web module `petstore.war` with context root `petstore`, and the application display name SHALL be `PetStoreEAR`.

### Requirement: store the category id in lower case [LDG-L0-18-001]
ID: SWHJ9-R-0191
Recovered from: LDG-L0-18-001
The system SHALL store the category id in lower case when it is set, and SHALL choose the banner case-insensitively so that `Dogs` or `DOGS` match `dogs`. GIVEN a null category id WHEN it is set THEN a NullPointerException occurs.

#### Scenario: LDG-L0-18-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The category id is lower-cased when set, so banner selection ignores case. A null category id causes an error.
- **THEN** the system satisfies: store the category id in lower case when it is set, and SHALL choose the banner case-insensitively so that `Dogs` or `DOGS` match `dogs`. GIVEN a null category id WHEN it is set THEN a NullPointerException occurs.

### Requirement: show banner `banner_dogs.gif` WHEN the category is [LDG-L0-18-002]
ID: SWHJ9-R-1029
Recovered from: LDG-L0-18-002
The system SHALL show banner `banner_dogs.gif` WHEN the category is `dogs`, `banner_cats.gif` WHEN `cats`, `banner_reptiles.gif` WHEN `reptiles`, `banner_birds.gif` WHEN `birds`, and `banner_fish.gif` WHEN `fish`.

#### Scenario: LDG-L0-18-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Each pet category has its own banner image.
- **THEN** the system satisfies: show banner `banner_dogs.gif` WHEN the category is `dogs`, `banner_cats.gif` WHEN `cats`, `banner_reptiles.gif` WHEN `reptiles`, `banner_birds.gif` WHEN `birds`, and `banner_fish.gif` WHEN `fish`.

### Requirement: show banner `banner_dogs.gif` WHEN the category matches [LDG-L0-18-003]
ID: SWHJ9-R-1030
Recovered from: LDG-L0-18-003
The system SHALL show banner `banner_dogs.gif` WHEN the category matches none of the known categories (the default is the empty string).

#### Scenario: LDG-L0-18-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** An unknown category shows the dogs banner.
- **THEN** the system satisfies: show banner `banner_dogs.gif` WHEN the category matches none of the known categories (the default is the empty string).

### Requirement: start a new banner helper with an [LDG-L0-18-008]
ID: SWHJ9-R-0192
Recovered from: LDG-L0-18-008
The system SHALL start a new banner helper with an empty category id `""`, so the banner shown is the default `banner_dogs.gif` until a category is set.

#### Scenario: LDG-L0-18-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A new banner helper shows the dogs banner until a category is set.
- **THEN** the system satisfies: start a new banner helper with an empty category id `""`, so the banner shown is the default `banner_dogs.gif` until a category is set.

### Requirement: declare an encoding filter with encoding `UTF-8`. [LDG-L0-22-008]
ID: SWHJ9-R-1031
Recovered from: LDG-L0-22-008
The system SHALL declare an encoding filter with encoding `UTF-8`.

#### Scenario: LDG-L0-22-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Requests are handled as UTF-8.
- **THEN** the system satisfies: declare an encoding filter with encoding `UTF-8`.

### Requirement: apply the encoding filter to every request [LDG-L0-22-010]
ID: SWHJ9-R-1032
Recovered from: LDG-L0-22-010
The system SHALL apply the encoding filter to every request matching `/*`.

#### Scenario: LDG-L0-22-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Encoding applies to all requests.
- **THEN** the system satisfies: apply the encoding filter to every request matching `/*`.

### Requirement: run a front controller servlet with default [LDG-L0-22-014]
ID: SWHJ9-R-1033
Recovered from: LDG-L0-22-014
The system SHALL run a front controller servlet with default locale `en_US`, loaded at startup in order `3`.

#### Scenario: LDG-L0-22-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The main controller defaults to en_US and starts third.
- **THEN** the system satisfies: run a front controller servlet with default locale `en_US`, loaded at startup in order `3`.

### Requirement: run a template servlet supporting locales `en_US,ja_JP,zh_CN`, [LDG-L0-22-015]
ID: SWHJ9-R-1034
Recovered from: LDG-L0-22-015
The system SHALL run a template servlet supporting locales `en_US,ja_JP,zh_CN`, default `en_US`, startup order `2`.

#### Scenario: LDG-L0-22-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Screens support English, Japanese and Chinese, defaulting to English (US).
- **THEN** the system satisfies: run a template servlet supporting locales `en_US,ja_JP,zh_CN`, default `en_US`, startup order `2`.

### Requirement: handle requests matching `*.screen` with the template [LDG-L0-22-017]
ID: SWHJ9-R-1035
Recovered from: LDG-L0-22-017
The system SHALL handle requests matching `*.screen` with the template servlet.

#### Scenario: LDG-L0-22-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Screen URLs are rendered by the template servlet.
- **THEN** the system satisfies: handle requests matching `*.screen` with the template servlet.

### Requirement: handle requests matching `*.do` with the front [LDG-L0-22-018]
ID: SWHJ9-R-1036
Recovered from: LDG-L0-22-018
The system SHALL handle requests matching `*.do` with the front controller servlet.

#### Scenario: LDG-L0-22-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Action URLs are handled by the main controller.
- **THEN** the system satisfies: handle requests matching `*.do` with the front controller servlet.

### Requirement: read catalog data from the web tier [LDG-L0-22-021]
ID: SWHJ9-R-2833
Recovered from: LDG-L0-22-021
The system SHALL read catalog data from the web tier directly through the container-authenticated data source `jdbc/CatalogDB` (fast lane reader). GIVEN resource reference types THEN `jdbc/CatalogDB` is a `javax.sql.DataSource` and `url/CatalogDAOSQLURL` is a `java.net.URL`.

#### Scenario: LDG-L0-22-021 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The storefront reads catalog data directly from the database.
- **THEN** the system satisfies: read catalog data from the web tier directly through the container-authenticated data source `jdbc/CatalogDB` (fast lane reader). GIVEN resource reference types THEN `jdbc/CatalogDB` is a `javax.sql.DataSource` and `url/CatalogDAOSQLURL` is a `java.net.URL`.

### Requirement: provide the container-authenticated URL resource `url/CatalogDAOSQLURL`. [LDG-L0-22-022]
ID: SWHJ9-R-1037
Recovered from: LDG-L0-22-022
The system SHALL provide the container-authenticated URL resource `url/CatalogDAOSQLURL`.

#### Scenario: LDG-L0-22-022 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog SQL file location is supplied by the container.
- **THEN** the system satisfies: provide the container-authenticated URL resource `url/CatalogDAOSQLURL`.

### Requirement: select the catalog database type through the [LDG-L0-22-023]
ID: SWHJ9-R-0193
Recovered from: LDG-L0-22-023
The system SHALL select the catalog database type through the string env entry `param/CatalogDAODatabase`.

#### Scenario: LDG-L0-22-023 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A setting chooses the catalog database type.
- **THEN** the system satisfies: select the catalog database type through the string env entry `param/CatalogDAODatabase`.

### Requirement: name the catalog data-access implementation class for [LDG-L0-22-024]
ID: SWHJ9-R-0194
Recovered from: LDG-L0-22-024
The system SHALL name the catalog data-access implementation class for the fast lane pattern through the string env entry `param/CatalogDAOClass`.

#### Scenario: LDG-L0-22-024 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A setting names the catalog data-access class.
- **THEN** the system satisfies: name the catalog data-access implementation class for the fast lane pattern through the string env entry `param/CatalogDAOClass`.

### Requirement: serve `index.jsp` for requests to the directory [LDG-L0-22-038]
ID: SWHJ9-R-0195
Recovered from: LDG-L0-22-038
The system SHALL serve `index.jsp` for requests to the directory root.

#### Scenario: LDG-L0-22-038 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The home page is index.jsp.
- **THEN** the system satisfies: serve `index.jsp` for requests to the directory root.

### Requirement: Screen true display (LDG-L0-23-001) [LDG-L0-23-001]
ID: SWHJ9-R-1038
Recovered from: LDG-L0-23-001
The system SHALL, GIVEN the customer profile banner preference equals `true`, WHEN the advice banner is rendered, set the banner category to the customer's favorite category and show the banner image from the `images/` folder in a table; otherwise the system SHALL show nothing.

#### Scenario: LDG-L0-23-001 holds
- **GIVEN** the `true` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , GIVEN the customer profile banner preference equals `true`, WHEN the advice banner is rendered, set the banner category to the customer's favorite category and show the banner image from the `images/` folder in a table; otherwise the system SHALL show nothing.

### Requirement: Screen Search display (LDG-L0-23-002) [LDG-L0-23-002]
ID: SWHJ9-R-0196
Recovered from: LDG-L0-23-002
The system SHALL show on the banner a search form with a keywords text box (size 8) and a `Search` button submitting to the search screen, links `Account` and `Cart`, `Sign out` WHEN j_signon is true and otherwise `Sign in`, and the logo image with alt text `Java Pet Store Demo logo` linking to the main screen.

#### Scenario: LDG-L0-23-002 holds
- **GIVEN** the `Search` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show on the banner a search form with a keywords text box (size 8) and a `Search` button submitting to the search screen, links `Account` and `Cart`, `Sign out` WHEN j_signon is true and otherwise `Sign in`, and the logo image with alt text `Java Pet Store Demo logo` linking to the main screen.

### Requirement: Screen en_US display (LDG-L0-23-003) [LDG-L0-23-003]
ID: SWHJ9-R-1039
Recovered from: LDG-L0-23-003
The system SHALL offer language change flags for locales `en_US`, `ja_JP` and `zh_CN` with texts `Change the Language to English`, `Change the Language to Japanese` and `Change the Language to Chinese`.

#### Scenario: LDG-L0-23-003 holds
- **GIVEN** the `en_US` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: offer language change flags for locales `en_US`, `ja_JP` and `zh_CN` with texts `Change the Language to English`, `Change the Language to Japanese` and `Change the Language to Chinese`.

### Requirement: , on the category product listing, take [LDG-L0-24-001]
ID: SWHJ9-R-0197
Recovered from: LDG-L0-24-001
The system SHALL, on the category product listing, take the start and count from the request when a count parameter is present, and otherwise reset start to `0` and count to `2`. The system SHALL always fix the locale to `en_US` and take the category id from the request before fetching products. GIVEN a count parameter is present WHEN start is missing THEN the system SHALL set start to empty/null, with no validation of start. GIVEN no catalog helper exists in the session WHEN the page is requested THEN the system SHALL create a new one in session scope.

#### Scenario: LDG-L0-24-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The category listing reads paging values from the request, or starts at 0 with 2 items per page. It always uses the en_US locale. Start is not validated. A catalog helper is created if the session has none.
- **THEN** the system satisfies: , on the category product listing, take the start and count from the request when a count parameter is present, and otherwise reset start to `0` and count to `2`. The system SHALL always fix the locale to `en_US` and take the category id from the request before fetching products. GIVEN a count parameter is present WHEN start is missing THEN the system SHALL set start to empty/null, with no validation of start. GIVEN no catalog helper exists in the session WHEN the page is requested THEN the system SHALL create a new one in session scope.

### Requirement: Screen Products for this Category display (LDG-L0-24-002) [LDG-L0-24-002]
ID: SWHJ9-R-1040
Recovered from: LDG-L0-24-002
The system SHALL title the category page `Products for this Category` and list each product as a link to its product page (with product id) showing name and description. GIVEN a previous page is available WHEN the page is shown THEN the system SHALL show a `Previous` link with the previous page start and count `2`. GIVEN a next page is available WHEN the page is shown THEN the system SHALL show a `Next` link with the next page start and a count equal to the page result size.

#### Scenario: LDG-L0-24-002 holds
- **GIVEN** the `Products for this Category` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: title the category page `Products for this Category` and list each product as a link to its product page (with product id) showing name and description. GIVEN a previous page is available WHEN the page is shown THEN the system SHALL show a `Previous` link with the previous page start and count `2`. GIVEN a next page is available WHEN the page is shown THEN the system SHALL show a `Next` link with the next page start and a count equal to the page result size.

### Requirement: cache the category page output in context [LDG-L0-24-003]
ID: SWHJ9-R-2834
Recovered from: LDG-L0-24-003
The system SHALL cache the category page output in context scope for `300000` ms. GIVEN the cache is shared at context scope and the key is not shown to include request parameters WHEN requests differ in category id, start or count THEN the system may serve the same cached content.

#### Scenario: LDG-L0-24-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Category page output is cached for 300000 ms and shared across all users; requests with different category or paging may receive the same cached content.
- **THEN** the system satisfies: cache the category page output in context scope for `300000` ms. GIVEN the cache is shared at context scope and the key is not shown to include request parameters WHEN requests differ in category id, start or count THEN the system may serve the same cached content.

### Requirement: Screen The Java Pet Store Demo is display (LDG-L0-27-005) [LDG-L0-27-005]
ID: SWHJ9-R-1041
Recovered from: LDG-L0-27-005
The system SHALL show a footer with a disclaimer that `The Java Pet Store Demo is` a fictional sample application from the Java BluePrints for the Enterprise, linking to `http://java.sun.com/blueprints/enterprise/`. The footer SHALL link `Java BluePrints for the Enterprise`, `Java Software` and `Sun Microsystems`, and show the copyright `© 2003 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

#### Scenario: LDG-L0-27-005 holds
- **GIVEN** the `The Java Pet Store Demo is` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a footer with a disclaimer that `The Java Pet Store Demo is` a fictional sample application from the Java BluePrints for the Enterprise, linking to `http://java.sun.com/blueprints/enterprise/`. The footer SHALL link `Java BluePrints for the Enterprise`, `Java Software` and `Sun Microsystems`, and show the copyright `© 2003 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

### Requirement: Screen Exception UNAVAILABLE: Tracing Stack... display (LDG-L0-28-001) [LDG-L0-28-001]
ID: SWHJ9-R-1042
Recovered from: LDG-L0-28-001
The system SHALL serve a general server error page for server errors in screens, receiving the exception. GIVEN the exception is null WHEN the page renders THEN the system SHALL substitute an exception with message `Exception UNAVAILABLE: Tracing Stack...`. The system SHALL display the title `Server Error: ` followed by the exception message, the heading `Server Error`, the exception message in red bold, the text `Oops! Your request cannot be completed. The server got the following error.`, the full stack trace, and `Please notify the administrator. Thank you.`

#### Scenario: LDG-L0-28-001 holds
- **GIVEN** the `Exception UNAVAILABLE: Tracing Stack...` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: serve a general server error page for server errors in screens, receiving the exception. GIVEN the exception is null WHEN the page renders THEN the system SHALL substitute an exception with message `Exception UNAVAILABLE: Tracing Stack...`. The system SHALL display the title `Server Error: ` followed by the exception message, the heading `Server Error`, the exception message in red bold, the text `Oops! Your request cannot be completed. The server got the following error.`, the full stack trace, and `Please notify the administrator. Thank you.`

### Requirement: Screen Java[tm] Pet Store Demo 1.3.2 display (LDG-L0-28-002) [LDG-L0-28-002]
ID: SWHJ9-R-1043
Recovered from: LDG-L0-28-002
The system SHALL show a welcome page titled `Java[tm] Pet Store Demo 1.3.2` with banner `Java Pet Store Demo 1.3.2`, a link `Java BluePrints for the Enterprise`, and heading `Java Pet Store Demo 1.3.2`. The page SHALL describe the demo as a sample application (`The Java Pet Store Demo is a sample application brought to `) from the Java BluePrints for the Enterprise program at `Java Software`, `Sun Microsystems`, demonstrating J2EE capabilities. The footer SHALL show `Copyright © 2003 Sun Microsystems, Inc. All Rights Reserved.`

#### Scenario: LDG-L0-28-002 holds
- **GIVEN** the `Java[tm] Pet Store Demo 1.3.2` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a welcome page titled `Java[tm] Pet Store Demo 1.3.2` with banner `Java Pet Store Demo 1.3.2`, a link `Java BluePrints for the Enterprise`, and heading `Java Pet Store Demo 1.3.2`. The page SHALL describe the demo as a sample application (`The Java Pet Store Demo is a sample application brought to `) from the Java BluePrints for the Enterprise program at `Java Software`, `Sun Microsystems`, demonstrating J2EE capabilities. The footer SHALL show `Copyright © 2003 Sun Microsystems, Inc. All Rights Reserved.`

### Requirement: Screen enter the store display (LDG-L0-28-003) [LDG-L0-28-003]
ID: SWHJ9-R-1044
Recovered from: LDG-L0-28-003
The system SHALL offer on the welcome page: an `enter the store` link (after `To start using the demo, `) with forcefully=false, noting the database is automatically populated on first use; a link `repopulate the demo's database` (after `You may also forcefully `) with forcefully=true, with the warning `(Be prepared to wait for a while as the database is populated.)`; and a link to the `administrator client` (after `You can also use the `).

#### Scenario: LDG-L0-28-003 holds
- **GIVEN** the `enter the store` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: offer on the welcome page: an `enter the store` link (after `To start using the demo, `) with forcefully=false, noting the database is automatically populated on first use; a link `repopulate the demo's database` (after `You may also forcefully `) with forcefully=true, with the warning `(Be prepared to wait for a while as the database is populated.)`; and a link to the `administrator client` (after `You can also use the `).

### Requirement: Screen About Java BluePrints for the Enterprise display (LDG-L0-28-004) [LDG-L0-28-004]
ID: SWHJ9-R-1045
Recovered from: LDG-L0-28-004
The system SHALL show an About section `About Java BluePrints for the Enterprise`, the book `Designing Enterprise Applications with the J2EE Platform, Second Edition` with `DigitalGuru` and `Amazon.com` links, and the BluePrints website URL `http://java.sun.com/blueprints/enterprise`.

#### Scenario: LDG-L0-28-004 holds
- **GIVEN** the `About Java BluePrints for the Enterprise` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show an About section `About Java BluePrints for the Enterprise`, the book `Designing Enterprise Applications with the J2EE Platform, Second Edition` with `DigitalGuru` and `Amazon.com` links, and the BluePrints website URL `http://java.sun.com/blueprints/enterprise`.

### Requirement: Screen en_US display (LDG-L0-28-005) [LDG-L0-28-005]
ID: SWHJ9-R-0198
Recovered from: LDG-L0-28-005
The system SHALL set the catalog locale to `en_US`, load the item by the item_id parameter, and show the attribute and product name, image, `List Price:` as currency of the list cost and `Your Price:` as currency of the unit cost, formatted using the `en_US` locale. The system SHALL show an `Add to Cart` link to the cart with action `purchase` and the item id.

#### Scenario: LDG-L0-28-005 holds
- **GIVEN** the `en_US` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: set the catalog locale to `en_US`, load the item by the item_id parameter, and show the attribute and product name, image, `List Price:` as currency of the list cost and `Your Price:` as currency of the unit cost, formatted using the `en_US` locale. The system SHALL show an `Add to Cart` link to the cart with action `purchase` and the item id.

### Requirement: Screen keywords display (LDG-L0-28-006) [LDG-L0-28-006]
ID: SWHJ9-R-1046
Recovered from: LDG-L0-28-006
The system SHALL show in the Japanese banner a search form with a text field `keywords` of size 8 and submit button `検索`, and links `顧客情報` and `カート`. GIVEN j_signon is true THEN the system SHALL show a `ログアウト` link; otherwise it SHALL show a `ログイン` link.

#### Scenario: LDG-L0-28-006 holds
- **GIVEN** the `keywords` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show in the Japanese banner a search form with a text field `keywords` of size 8 and submit button `検索`, and links `顧客情報` and `カート`. GIVEN j_signon is true THEN the system SHALL show a `ログアウト` link; otherwise it SHALL show a `ログイン` link.

### Requirement: Screen en_US display (LDG-L0-28-007) [LDG-L0-28-007]
ID: SWHJ9-R-0199
Recovered from: LDG-L0-28-007
The system SHALL offer language-change links for `en_US`, `ja_JP`, `zh_CN` with alt texts `Change the Language to English`, `日本語のJava ペット屋さんデモへ `, `中文版的Java 宠物商店样板 `. The logo SHALL link to `main.screen` with alt text `Java ペット屋さんデモ ロゴマーク`, and the search form SHALL submit to `search.screen`.

#### Scenario: LDG-L0-28-007 holds
- **GIVEN** the `en_US` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: offer language-change links for `en_US`, `ja_JP`, `zh_CN` with alt texts `Change the Language to English`, `日本語のJava ペット屋さんデモへ `, `中文版的Java 宠物商店样板 `. The logo SHALL link to `main.screen` with alt text `Java ペット屋さんデモ ロゴマーク`, and the search form SHALL submit to `search.screen`.

### Requirement: Screen 0 display (LDG-L0-29-005) [LDG-L0-29-005]
ID: SWHJ9-R-0200
Recovered from: LDG-L0-29-005
WHEN the request parameter count is present THEN the system SHALL take start and count from the request parameters start and count, without checking that start is present. Otherwise the system SHALL use start `0` and count `2`. The system SHALL set the locale to `ja_JP`, show the title `このカテゴリの商品`, and for each product on the page show a link to the product with its name and description.

#### Scenario: LDG-L0-29-005 holds
- **GIVEN** the `0` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: WHEN the request parameter count is present THEN the system SHALL take start and count from the request parameters start and count, without checking that start is present. Otherwise the system SHALL use start `0` and count `2`. The system SHALL set the locale to `ja_JP`, show the title `このカテゴリの商品`, and for each product on the page show a link to the product with its name and description.

### Requirement: Screen 前へ display (LDG-L0-29-006) [LDG-L0-29-006]
ID: SWHJ9-R-0201
Recovered from: LDG-L0-29-006
WHEN a previous page is available THEN the system SHALL show a `前へ` link with the start of the previous page and count `2`, regardless of the requested count. WHEN a next page is available THEN the system SHALL show a `次へ` link with the start of the next page and count equal to the page size.

#### Scenario: LDG-L0-29-006 holds
- **GIVEN** the `前へ` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: WHEN a previous page is available THEN the system SHALL show a `前へ` link with the start of the previous page and count `2`, regardless of the requested count. WHEN a next page is available THEN the system SHALL show a `次へ` link with the start of the next page and count equal to the page size.

### Requirement: Screen Java ペット屋さんでもは display (LDG-L0-34-001) [LDG-L0-34-001]
ID: SWHJ9-R-1047
Recovered from: LDG-L0-34-001
The system SHALL show in the Japanese footer the description text `Java ペット屋さんでもは` ... `をご覧ください。` stating the pet store is a sample application of Java BluePrints for the Enterprise, with a link to `http://java.sun.com/j2ee/blueprints/`, and SHALL show a link row (`Java BluePrints for the Enterprise`, `Java Software`, `Sun Microsystems`) and the copyright notice `© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

#### Scenario: LDG-L0-34-001 holds
- **GIVEN** the `Java ペット屋さんでもは` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show in the Japanese footer the description text `Java ペット屋さんでもは` ... `をご覧ください。` stating the pet store is a sample application of Java BluePrints for the Enterprise, with a link to `http://java.sun.com/j2ee/blueprints/`, and SHALL show a link row (`Java BluePrints for the Enterprise`, `Java Software`, `Sun Microsystems`) and the copyright notice `© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

### Requirement: Screen Exception UNAVAILABLE: Tracing Stack... display (LDG-L0-34-002) [LDG-L0-34-002]
ID: SWHJ9-R-0202
Recovered from: LDG-L0-34-002
The system SHALL serve the Japanese page as the error page for server errors. GIVEN the exception is null WHEN the page is rendered THEN the system SHALL substitute a new exception with the message `Exception UNAVAILABLE: Tracing Stack...`. The system SHALL show the heading `サーバエラー`, the exception message in red bold, the text `あなたのリクエストは正常に終了しませんでした。サーバで以下のエラーが 発生しました。`, and the stack trace, and SHALL tell the user `システム管理者にお問い合わせ下さい。`. The system SHALL show the stack trace and the exception message to the end user unescaped.

#### Scenario: LDG-L0-34-002 holds
- **GIVEN** the `Exception UNAVAILABLE: Tracing Stack...` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: serve the Japanese page as the error page for server errors. GIVEN the exception is null WHEN the page is rendered THEN the system SHALL substitute a new exception with the message `Exception UNAVAILABLE: Tracing Stack...`. The system SHALL show the heading `サーバエラー`, the exception message in red bold, the text `あなたのリクエストは正常に終了しませんでした。サーバで以下のエラーが 発生しました。`, and the stack trace, and SHALL tell the user `システム管理者にお問い合わせ下さい。`. The system SHALL show the stack trace and the exception message to the end user unescaped.

### Requirement: Screen ja_JP display (LDG-L0-34-003) [LDG-L0-34-003]
ID: SWHJ9-R-0203
Recovered from: LDG-L0-34-003
The system SHALL look up the item by the requested item id with locale `ja_JP` and show its attribute and product name, with the page title showing the item attribute followed by the product name, and the image from `images/` plus the item's image location. The system SHALL show list cost under `定価:` and unit cost under `今日の値段:`, both formatted as Japanese currency (`ja_JP`). The system SHALL show a link `カートに追加` that triggers the purchase action with the item id.

#### Scenario: LDG-L0-34-003 holds
- **GIVEN** the `ja_JP` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: look up the item by the requested item id with locale `ja_JP` and show its attribute and product name, with the page title showing the item attribute followed by the product name, and the image from `images/` plus the item's image location. The system SHALL show list cost under `定価:` and unit cost under `今日の値段:`, both formatted as Japanese currency (`ja_JP`). The system SHALL show a link `カートに追加` that triggers the purchase action with the item id.

### Requirement: Screen true display (LDG-L0-34-004) [LDG-L0-34-004]
ID: SWHJ9-R-0204
Recovered from: LDG-L0-34-004
GIVEN the customer profile favorites preference equals `true` WHEN the Japanese page is displayed THEN the system SHALL show the favorites list, otherwise nothing. The system SHALL load the products of the customer's favorite category starting at `0` with a count of `10` in locale `ja_JP`, so a larger category is truncated to the first `10` products. The system SHALL show the title `お気に入りのペット` and subtitle `ここであなたのお気に入りのペットを購入できます。`, and for each product a link to the product page (`product.screen?product_id=` plus the product id) labelled with the product name.

#### Scenario: LDG-L0-34-004 holds
- **GIVEN** the `true` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: GIVEN the customer profile favorites preference equals `true` WHEN the Japanese page is displayed THEN the system SHALL show the favorites list, otherwise nothing. The system SHALL load the products of the customer's favorite category starting at `0` with a count of `10` in locale `ja_JP`, so a larger category is truncated to the first `10` products. The system SHALL show the title `お気に入りのペット` and subtitle `ここであなたのお気に入りのペットを購入できます。`, and for each product a link to the product page (`product.screen?product_id=` plus the product id) labelled with the product name.

### Requirement: Screen count display (LDG-L0-35-001) [LDG-L0-35-001]
ID: SWHJ9-R-1048
Recovered from: LDG-L0-35-001
The system SHALL, on the Japanese product screen, GIVEN a request with a `count` parameter, take the catalog start and count from the request parameters `start` and `count`; WHEN the request has no `count` parameter THEN the system SHALL reset start to `0` and count to `2`. The system SHALL set the locale to `ja_JP`, take the product id from the `product_id` parameter, list the items of that product, and cache the page output for `300000` ms. The system SHALL show the page title `この商品に相当するアイテム`.

#### Scenario: LDG-L0-35-001 holds
- **GIVEN** the `count` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the Japanese product screen, GIVEN a request with a `count` parameter, take the catalog start and count from the request parameters `start` and `count`; WHEN the request has no `count` parameter THEN the system SHALL reset start to `0` and count to `2`. The system SHALL set the locale to `ja_JP`, take the product id from the `product_id` parameter, list the items of that product, and cache the page output for `300000` ms. The system SHALL show the page title `この商品に相当するアイテム`.

### Requirement: Screen カートに追加 display (LDG-L0-35-002) [LDG-L0-35-002]
ID: SWHJ9-R-1049
Recovered from: LDG-L0-35-002
The system SHALL, for each item in the page results, show a row with a link to the item page showing the attribute and product name, the description, the list cost as Japanese currency, and an add-to-cart link labeled `カートに追加` (action purchase). WHEN a previous page is available THEN the system SHALL show a link `前へ` to the product screen with the start of the previous page and count `2`. WHEN a next page is available THEN the system SHALL show a link `次へ` to the product screen with the start of the next page and count equal to the current page size.

#### Scenario: LDG-L0-35-002 holds
- **GIVEN** the `カートに追加` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , for each item in the page results, show a row with a link to the item page showing the attribute and product name, the description, the list cost as Japanese currency, and an add-to-cart link labeled `カートに追加` (action purchase). WHEN a previous page is available THEN the system SHALL show a link `前へ` to the product screen with the start of the previous page and count `2`. WHEN a next page is available THEN the system SHALL show a link `次へ` to the product screen with the start of the next page and count equal to the current page size.

### Requirement: store the cached page fragment under one [LDG-L0-35-003]
ID: SWHJ9-R-2835
Recovered from: LDG-L0-35-003
The system SHALL store the cached page fragment under one name regardless of the product id, start or count parameters, GIVEN which cached content MAY be served for a different product or page for `300000` ms. The system SHALL copy start and count from the request without validation; WHEN no items exist THEN the system SHALL show only the title and an empty table, with no empty-result message.

#### Scenario: LDG-L0-35-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The cache ignores product and page, so the wrong content can show for 5 minutes. Paging values are not validated and empty results show an empty table.
- **THEN** the system satisfies: store the cached page fragment under one name regardless of the product id, start or count parameters, GIVEN which cached content MAY be served for a different product or page for `300000` ms. The system SHALL copy start and count from the request without validation; WHEN no items exist THEN the system SHALL show only the title and an empty table, with no empty-result message.

### Requirement: Screen count display (LDG-L0-35-004) [LDG-L0-35-004]
ID: SWHJ9-R-1050
Recovered from: LDG-L0-35-004
The system SHALL, on the Japanese search screen, WHEN the request has a `count` parameter THEN take start and count from the request; otherwise use start `0` and count `2`; use locale `ja_JP` and the search query from `keywords`. WHEN the keywords are empty or the result size is 0 THEN the system SHALL show `該当する商品は見つかりません。`. WHEN results exist THEN the system SHALL show the heading `検索の結果:` and a line with the keywords in bold followed by `をキーワードに検索した該当するアイテム`.

#### Scenario: LDG-L0-35-004 holds
- **GIVEN** the `count` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the Japanese search screen, WHEN the request has a `count` parameter THEN take start and count from the request; otherwise use start `0` and count `2`; use locale `ja_JP` and the search query from `keywords`. WHEN the keywords are empty or the result size is 0 THEN the system SHALL show `該当する商品は見つかりません。`. WHEN results exist THEN the system SHALL show the heading `検索の結果:` and a line with the keywords in bold followed by `をキーワードに検索した該当するアイテム`.

### Requirement: Screen カートに追加 display (LDG-L0-35-005) [LDG-L0-35-005]
ID: SWHJ9-R-2836
Recovered from: LDG-L0-35-005
The system SHALL, for each item in the search page results, show a row with an item link showing the attribute followed by the product name, the description, the unit cost (not the list cost) as Japanese currency, and an add-to-cart link `カートに追加`. WHEN a previous page is available THEN the system SHALL show a link `前へ` to the search screen with the keywords, the previous start and count `2`. WHEN a next page is available THEN the system SHALL show a link `次へ` with the next start and count equal to the page size. The system SHALL set the page locale to `ja_JP` for currency formatting only in the branch where results exist.

#### Scenario: LDG-L0-35-005 holds
- **GIVEN** the `カートに追加` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , for each item in the search page results, show a row with an item link showing the attribute followed by the product name, the description, the unit cost (not the list cost) as Japanese currency, and an add-to-cart link `カートに追加`. WHEN a previous page is available THEN the system SHALL show a link `前へ` to the search screen with the keywords, the previous start and count `2`. WHEN a next page is available THEN the system SHALL show a link `次へ` with the next start and count equal to the page size. The system SHALL set the page locale to `ja_JP` for currency formatting only in the branch where results exist.

### Requirement: Screen ペット display (LDG-L0-36-001) [LDG-L0-36-001]
ID: SWHJ9-R-1051
Recovered from: LDG-L0-36-001
The system SHALL show the Japanese sidebar with the heading `ペット`. GIVEN categories exist in the catalog WHEN the sidebar is rendered THEN the system SHALL list, one per line, a link to the category page for each category showing the category name, retrieving categories for locale `ja_JP` with count `5` starting at `0`.

#### Scenario: LDG-L0-36-001 holds
- **GIVEN** the `ペット` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show the Japanese sidebar with the heading `ペット`. GIVEN categories exist in the catalog WHEN the sidebar is rendered THEN the system SHALL list, one per line, a link to the category page for each category showing the category name, retrieving categories for locale `ja_JP` with count `5` starting at `0`.

### Requirement: cache the Japanese sidebar output for `300000` [LDG-L0-36-002]
ID: SWHJ9-R-0205
Recovered from: LDG-L0-36-002
The system SHALL cache the Japanese sidebar output for `300000` ms. GIVEN the cache is application-wide with no per-user key WHEN any user requests the sidebar THEN the system SHALL serve the same cached sidebar to all users.

#### Scenario: LDG-L0-36-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The Japanese sidebar is cached for 300000 ms and the cached copy is shared by all users.
- **THEN** the system satisfies: cache the Japanese sidebar output for `300000` ms. GIVEN the cache is application-wide with no per-user key WHEN any user requests the sidebar THEN the system SHALL serve the same cached sidebar to all users.

### Requirement: Screen title display (LDG-L0-37-001) [LDG-L0-37-001]
ID: SWHJ9-R-0206
Recovered from: LDG-L0-37-001
The system SHALL render the Japanese-locale page layout as a title, then a banner row, then a row with a sidebar column (20%), a body column (60%) and a mylist column, then an advicebanner row and a footer row, each filled from the page's template parameters (`title`, `banner`, `sidebar`, `body`, `mylist`, `advicebanner`, `footer`). The system SHALL serve the page as HTML in UTF-8 (`text/html;charset=UTF-8`).

#### Scenario: LDG-L0-37-001 holds
- **GIVEN** the `title` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: render the Japanese-locale page layout as a title, then a banner row, then a row with a sidebar column (20%), a body column (60%) and a mylist column, then an advicebanner row and a footer row, each filled from the page's template parameters (`title`, `banner`, `sidebar`, `body`, `mylist`, `advicebanner`, `footer`). The system SHALL serve the page as HTML in UTF-8 (`text/html;charset=UTF-8`).

### Requirement: Screen Pet Selection Map display (LDG-L0-37-002) [LDG-L0-37-002]
ID: SWHJ9-R-2837
Recovered from: LDG-L0-37-002
The system SHALL show a splash image with alt text `Pet Selection Map`, 350 wide by 355 high, using the image `images/splash.gif`. The system SHALL make the image a clickable map linking regions to the categories BIRDS (two regions), FISH, DOGS, REPTILES and CATS (region labels `Birds`, `Fish`, `Dogs`, `Reptiles`, `Cats`).

#### Scenario: LDG-L0-37-002 holds
- **GIVEN** the `Pet Selection Map` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a splash image with alt text `Pet Selection Map`, 350 wide by 355 high, using the image `images/splash.gif`. The system SHALL make the image a clickable map linking regions to the categories BIRDS (two regions), FISH, DOGS, REPTILES and CATS (region labels `Birds`, `Fish`, `Dogs`, `Reptiles`, `Cats`).

### Requirement: display the My List panel only WHEN [LDG-L0-37-003]
ID: SWHJ9-R-0207
Recovered from: LDG-L0-37-003
The system SHALL display the My List panel only WHEN the customer profile's My List preference equals `true`; otherwise the system SHALL render nothing. GIVEN the panel is shown, the system SHALL fetch products for the customer's favorite category starting at `0`, with a count of `10` and locale `en_US`. GIVEN a category has more than `10` products, the system SHALL truncate the list to `10`.

#### Scenario: LDG-L0-37-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** My List appears only for customers who enabled it, and lists at most 10 products of their favorite category (English locale).
- **THEN** the system satisfies: display the My List panel only WHEN the customer profile's My List preference equals `true`; otherwise the system SHALL render nothing. GIVEN the panel is shown, the system SHALL fetch products for the customer's favorite category starting at `0`, with a count of `10` and locale `en_US`. GIVEN a category has more than `10` products, the system SHALL truncate the list to `10`.

### Requirement: Screen My List display (LDG-L0-37-004) [LDG-L0-37-004]
ID: SWHJ9-R-1052
Recovered from: LDG-L0-37-004
The system SHALL show the My List panel with the heading `My List`. The system SHALL show, for each product returned, a link labelled with the product name that opens that product's screen by product id.

#### Scenario: LDG-L0-37-004 holds
- **GIVEN** the `My List` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show the My List panel with the heading `My List`. The system SHALL show, for each product returned, a link labelled with the product name that opens that product's screen by product id.

### Requirement: Screen 0 display (LDG-L0-38-001) [LDG-L0-38-001]
ID: SWHJ9-R-1053
Recovered from: LDG-L0-38-001
The system SHALL, on the product page, take the paging start and count from the request when a count parameter is present. GIVEN no count parameter (new product listing) WHEN the page is requested THEN the system SHALL reset start to `0` and count to `2`. The system SHALL always use locale `en_US`, take the product id from the product_id parameter, list the product's items, and cache the page output for `300000` ms under the name `product_en_US`.

#### Scenario: LDG-L0-38-001 holds
- **GIVEN** the `0` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the product page, take the paging start and count from the request when a count parameter is present. GIVEN no count parameter (new product listing) WHEN the page is requested THEN the system SHALL reset start to `0` and count to `2`. The system SHALL always use locale `en_US`, take the product id from the product_id parameter, list the product's items, and cache the page output for `300000` ms under the name `product_en_US`.

### Requirement: Screen Items for this Product display (LDG-L0-38-002) [LDG-L0-38-002]
ID: SWHJ9-R-2838
Recovered from: LDG-L0-38-002
The system SHALL show the title `Items for this Product` on the product page. For each item in the page results the system SHALL show a link to the item page with the attribute and product name, the description, and the list cost formatted as currency, and an `Add to Cart` link with action `purchase` and the item id. The product page SHALL have no empty-result message: GIVEN no items WHEN the page is shown THEN it SHALL show the title and an empty table.

#### Scenario: LDG-L0-38-002 holds
- **GIVEN** the `Items for this Product` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show the title `Items for this Product` on the product page. For each item in the page results the system SHALL show a link to the item page with the attribute and product name, the description, and the list cost formatted as currency, and an `Add to Cart` link with action `purchase` and the item id. The product page SHALL have no empty-result message: GIVEN no items WHEN the page is shown THEN it SHALL show the title and an empty table.

### Requirement: a previous page is available WHEN the [LDG-L0-38-003]
ID: SWHJ9-R-0208
Recovered from: LDG-L0-38-003
GIVEN a previous page is available WHEN the product page is shown THEN the system SHALL show a `Previous` link with the start of the previous page and count `2`. GIVEN a next page is available THEN the system SHALL show a `Next` link with the start of the next page and count equal to the current page size. GIVEN the product page is requested within the cache duration of `300000` ms THEN the system SHALL reuse the cached output, ignoring the start, count and product_id of the later request, and show the same page until the cache expires; the cache name is fixed at `product_en_US` with no product or page in the key.

#### Scenario: LDG-L0-38-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Previous and Next links page through items. Because the cache key is fixed, for five minutes every request shows the same cached page whatever product or page was requested.
- **THEN** the system satisfies: GIVEN a previous page is available WHEN the product page is shown THEN the system SHALL show a `Previous` link with the start of the previous page and count `2`. GIVEN a next page is available THEN the system SHALL show a `Next` link with the start of the next page and count equal to the current page size. GIVEN the product page is requested within the cache duration of `300000` ms THEN the system SHALL reuse the cached output, ignoring the start, count and product_id of the later request, and show the same page until the cache expires; the cache name is fixed at `product_en_US` with no product or page in the key.

### Requirement: Screen 0 display (LDG-L0-38-004) [LDG-L0-38-004]
ID: SWHJ9-R-0209
Recovered from: LDG-L0-38-004
The system SHALL, on the search page, take the paging start and count from the request when a count parameter is present, otherwise use start `0` and count `2`. The system SHALL always use locale `en_US` (also as the format locale), take the search query from the keywords parameter and fetch the search items. GIVEN keywords is empty or the result size is 0 WHEN the page is shown THEN the system SHALL show `No results were found for your search.` and SHALL NOT show the item table or the Previous and Next links.

#### Scenario: LDG-L0-38-004 holds
- **GIVEN** the `0` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the search page, take the paging start and count from the request when a count parameter is present, otherwise use start `0` and count `2`. The system SHALL always use locale `en_US` (also as the format locale), take the search query from the keywords parameter and fetch the search items. GIVEN keywords is empty or the result size is 0 WHEN the page is shown THEN the system SHALL show `No results were found for your search.` and SHALL NOT show the item table or the Previous and Next links.

### Requirement: Screen Search Results: display (LDG-L0-38-005) [LDG-L0-38-005]
ID: SWHJ9-R-0210
Recovered from: LDG-L0-38-005
GIVEN results exist WHEN the search page is shown THEN the system SHALL show `Search Results:` and `Items matching any of:` followed by the keywords in bold. For each item the system SHALL show an item link with the attribute and product name, the description, and the unit cost as currency (not the list cost), and an `Add to Cart` link with action `purchase`.

#### Scenario: LDG-L0-38-005 holds
- **GIVEN** the `Search Results:` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: GIVEN results exist WHEN the search page is shown THEN the system SHALL show `Search Results:` and `Items matching any of:` followed by the keywords in bold. For each item the system SHALL show an item link with the attribute and product name, the description, and the unit cost as currency (not the list cost), and an `Add to Cart` link with action `purchase`.

### Requirement: Screen Previous display (LDG-L0-38-006) [LDG-L0-38-006]
ID: SWHJ9-R-1054
Recovered from: LDG-L0-38-006
GIVEN a previous page is available WHEN the search page is shown THEN the system SHALL show a `Previous` link with the keywords, the start of the previous page and count `2`. GIVEN a next page is available THEN the system SHALL show a `Next` link with the keywords, the start of the next page and count equal to the page size.

#### Scenario: LDG-L0-38-006 holds
- **GIVEN** the `Previous` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: GIVEN a previous page is available WHEN the search page is shown THEN the system SHALL show a `Previous` link with the keywords, the start of the previous page and count `2`. GIVEN a next page is available THEN the system SHALL show a `Next` link with the keywords, the start of the next page and count equal to the page size.

### Requirement: Screen Pets display (LDG-L0-39-001) [LDG-L0-39-001]
ID: SWHJ9-R-1055
Recovered from: LDG-L0-39-001
The system SHALL show a sidebar with the header `Pets` and, for each category in the catalog, one line holding a link to that category's page that shows the category name.

#### Scenario: LDG-L0-39-001 holds
- **GIVEN** the `Pets` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a sidebar with the header `Pets` and, for each category in the catalog, one line holding a link to that category's page that shows the category name.

### Requirement: cache the sidebar for `300000` ms at [LDG-L0-39-002]
ID: SWHJ9-R-0211
Recovered from: LDG-L0-39-002
The system SHALL cache the sidebar for `300000` ms at application scope under the name `sidebar_en_US`, built with catalog locale `en_US`, count `5` and start `0`. GIVEN a cache entry exists and has not expired WHEN the sidebar is requested THEN the system SHALL reuse the cached sidebar, so category changes made within `300000` ms do not appear, and SHALL create the session catalog bean if it is absent.

#### Scenario: LDG-L0-39-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The sidebar is cached for five minutes, so category changes made in that time do not show. The English (US) catalog is used, with 5 entries starting at 0.
- **THEN** the system satisfies: cache the sidebar for `300000` ms at application scope under the name `sidebar_en_US`, built with catalog locale `en_US`, count `5` and start `0`. GIVEN a cache entry exists and has not expired WHEN the sidebar is requested THEN the system SHALL reuse the cached sidebar, so category changes made within `300000` ms do not appear, and SHALL create the session catalog bean if it is absent.

### Requirement: Screen text/html;charset=UTF-8 display (LDG-L0-40-001) [LDG-L0-40-001]
ID: SWHJ9-R-2839
Recovered from: LDG-L0-40-001
The system SHALL lay out every storefront page with the title first, then the banner across the top, then the sidebar (20% width), the body (60% width) and the mylist in one row, then the advicebanner and the footer across the bottom, each inserted from template parameters. The system SHALL take the page title from the title parameter, render the page as UTF-8 (`text/html;charset=UTF-8`) and use a white background (`#FFFFFF`).

#### Scenario: LDG-L0-40-001 holds
- **GIVEN** the `text/html;charset=UTF-8` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: lay out every storefront page with the title first, then the banner across the top, then the sidebar (20% width), the body (60% width) and the mylist in one row, then the advicebanner and the footer across the bottom, each inserted from template parameters. The system SHALL take the page title from the title parameter, render the page as UTF-8 (`text/html;charset=UTF-8`) and use a white background (`#FFFFFF`).

### Requirement: Screen 检索 display (LDG-L0-40-002) [LDG-L0-40-002]
ID: SWHJ9-R-0212
Recovered from: LDG-L0-40-002
The system SHALL show in the Chinese banner a search form with a keywords text field (size 8) submitted to the search screen with a submit button labelled `检索`. The system SHALL show links labelled `顾客情报` and `购物筐`. GIVEN the user is signed on, THEN the system SHALL show a sign-off link `登录出`. GIVEN the user is not signed on, THEN the system SHALL show a sign-on link `登录进入` to the sign-on welcome screen.

#### Scenario: LDG-L0-40-002 holds
- **GIVEN** the `检索` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show in the Chinese banner a search form with a keywords text field (size 8) submitted to the search screen with a submit button labelled `检索`. The system SHALL show links labelled `顾客情报` and `购物筐`. GIVEN the user is signed on, THEN the system SHALL show a sign-off link `登录出`. GIVEN the user is not signed on, THEN the system SHALL show a sign-on link `登录进入` to the sign-on welcome screen.

### Requirement: Screen Java 样板宠物商店标志 display (LDG-L0-40-003) [LDG-L0-40-003]
ID: SWHJ9-R-2840
Recovered from: LDG-L0-40-003
The system SHALL show in the banner the logo image linking to the main screen with alt text `Java 样板宠物商店标志`. The system SHALL offer three language flag links for locales en_US, ja_JP and zh_CN, with alt texts `Change the Language to English`, `日本語のJava ペット屋さんデモへ ` and `中文版的Java 宠物商店样板 `. WHEN a flag is clicked, THEN the system SHALL change the locale by passing the locale parameter, encoding request parameters and attributes.

#### Scenario: LDG-L0-40-003 holds
- **GIVEN** the `Java 样板宠物商店标志` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show in the banner the logo image linking to the main screen with alt text `Java 样板宠物商店标志`. The system SHALL offer three language flag links for locales en_US, ja_JP and zh_CN, with alt texts `Change the Language to English`, `日本語のJava ペット屋さんデモへ ` and `中文版的Java 宠物商店样板 `. WHEN a flag is clicked, THEN the system SHALL change the locale by passing the locale parameter, encoding request parameters and attributes.

### Requirement: Screen 0 display (LDG-L0-41-001) [LDG-L0-41-001]
ID: SWHJ9-R-0213
Recovered from: LDG-L0-41-001
The system SHALL, on the Chinese category page, take paging start and count from the request when a count parameter is present, copying them without validation (GIVEN a missing start or non-numeric value, WHEN the count parameter is present, THEN the value is passed unchanged to the catalog component). The system SHALL, WHEN no count parameter is present (new listing), reset start to `0` and count to `2`. The system SHALL set the locale to `zh_CN` and take the category id from the request before products are fetched.

#### Scenario: LDG-L0-41-001 holds
- **GIVEN** the `0` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the Chinese category page, take paging start and count from the request when a count parameter is present, copying them without validation (GIVEN a missing start or non-numeric value, WHEN the count parameter is present, THEN the value is passed unchanged to the catalog component). The system SHALL, WHEN no count parameter is present (new listing), reset start to `0` and count to `2`. The system SHALL set the locale to `zh_CN` and take the category id from the request before products are fetched.

### Requirement: Screen 这个种类的商品 display (LDG-L0-41-002) [LDG-L0-41-002]
ID: SWHJ9-R-2841
Recovered from: LDG-L0-41-002
The system SHALL show the page title `这个种类的商品`. The system SHALL list each product in the page results as a link to the product page (carrying the product id), labelled with the product name and followed by the description. The system SHALL HTML-escape product name and description on output.

#### Scenario: LDG-L0-41-002 holds
- **GIVEN** the `这个种类的商品` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show the page title `这个种类的商品`. The system SHALL list each product in the page results as a link to the product page (carrying the product id), labelled with the product name and followed by the description. The system SHALL HTML-escape product name and description on output.

### Requirement: Screen 前一个 display (LDG-L0-41-003) [LDG-L0-41-003]
ID: SWHJ9-R-2842
Recovered from: LDG-L0-41-003
The system SHALL, WHEN a previous page is available, show a link `前一个` carrying the category id, the start of the previous page and count `2`. The system SHALL, WHEN a next page is available, show a link `下一个` carrying the category id, the start of the next page and count equal to the current page size. GIVEN the previous link uses `2` while the next link uses the current page size, THEN the page size can change after navigating. The system SHALL keep paging state across requests in the user session.

#### Scenario: LDG-L0-41-003 holds
- **GIVEN** the `前一个` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , WHEN a previous page is available, show a link `前一个` carrying the category id, the start of the previous page and count `2`. The system SHALL, WHEN a next page is available, show a link `下一个` carrying the category id, the start of the next page and count equal to the current page size. GIVEN the previous link uses `2` while the next link uses the current page size, THEN the page size can change after navigating. The system SHALL keep paging state across requests in the user session.

### Requirement: Screen Java Pet Store Demo是 Java BluePrints for the Enterprise 中的一个虚构样板程序。详细情况请访问  display (LDG-L0-45-001) [LDG-L0-45-001]
ID: SWHJ9-R-1056
Recovered from: LDG-L0-45-001
The system SHALL show in the Chinese page footer the notice `Java Pet Store Demo是 Java BluePrints for the Enterprise 中的一个虚构样板程序。详细情况请访问 ` followed by a link whose text is `http://java.sun.com/j2ee/blueprints/`. The system SHALL also show links `Java BluePrints for the Enterprise`, `Java Software` and `Sun Microsystems`, and the copyright line `© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

#### Scenario: LDG-L0-45-001 holds
- **GIVEN** the `Java Pet Store Demo是 Java BluePrints for the Enterprise 中的一个虚构样板程序。详细情况请访问 ` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show in the Chinese page footer the notice `Java Pet Store Demo是 Java BluePrints for the Enterprise 中的一个虚构样板程序。详细情况请访问 ` followed by a link whose text is `http://java.sun.com/j2ee/blueprints/`. The system SHALL also show links `Java BluePrints for the Enterprise`, `Java Software` and `Sun Microsystems`, and the copyright line `© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.`

### Requirement: Screen 服务器错误 display (LDG-L0-45-002) [LDG-L0-45-002]
ID: SWHJ9-R-0214
Recovered from: LDG-L0-45-002
The system SHALL show on the Chinese error page the heading `服务器错误`, the exception message in red, the text `你的请求无法完成！服务器端发生以下错误！`, the full stack trace, and the text `请与管理员联系，谢谢！`. GIVEN the error page is rendered and the exception is null, WHEN the page is built, THEN the system SHALL create a substitute exception with message `Exception UNAVAILABLE: Tracing Stack...`. The system SHALL output the exception message unescaped and print the stack trace into the page.

#### Scenario: LDG-L0-45-002 holds
- **GIVEN** the `服务器错误` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show on the Chinese error page the heading `服务器错误`, the exception message in red, the text `你的请求无法完成！服务器端发生以下错误！`, the full stack trace, and the text `请与管理员联系，谢谢！`. GIVEN the error page is rendered and the exception is null, WHEN the page is built, THEN the system SHALL create a substitute exception with message `Exception UNAVAILABLE: Tracing Stack...`. The system SHALL output the exception message unescaped and print the stack trace into the page.

### Requirement: Screen zh_CN display (LDG-L0-45-003) [LDG-L0-45-003]
ID: SWHJ9-R-2843
Recovered from: LDG-L0-45-003
The system SHALL, on every render of the Chinese item page, set the catalog locale to `zh_CN`, take the item from the item_id request parameter, and show the title as the item attribute followed by the product name, the item image, the list price labelled `价格表价格：` and the unit price labelled `给您的价格：`, both formatted as currency with locale `zh_CN`. The system SHALL show a link `加入购物筐` that adds the item to the cart with action `purchase` and the item id. GIVEN the item page is rendered, WHEN item_id is missing or the item does not exist, THEN the system SHALL perform no check.

#### Scenario: LDG-L0-45-003 holds
- **GIVEN** the `zh_CN` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on every render of the Chinese item page, set the catalog locale to `zh_CN`, take the item from the item_id request parameter, and show the title as the item attribute followed by the product name, the item image, the list price labelled `价格表价格：` and the unit price labelled `给您的价格：`, both formatted as currency with locale `zh_CN`. The system SHALL show a link `加入购物筐` that adds the item to the cart with action `purchase` and the item id. GIVEN the item page is rendered, WHEN item_id is missing or the item does not exist, THEN the system SHALL perform no check.

### Requirement: Screen true display (LDG-L0-45-004) [LDG-L0-45-004]
ID: SWHJ9-R-0215
Recovered from: LDG-L0-45-004
The system SHALL show the favorites list only WHEN the customer profile list preference equals `true`, and show nothing otherwise. The list header SHALL show the title `我喜欢的商品列表` and the subtitle `在这里您可以购买您喜欢的商品`. The system SHALL load the products of the favorite category with start `0`, count `10` and locale `zh_CN`, and list each product as a link to the product screen. GIVEN the list is displayed, THEN only the first `10` products are listed, with no paging.

#### Scenario: LDG-L0-45-004 holds
- **GIVEN** the `true` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show the favorites list only WHEN the customer profile list preference equals `true`, and show nothing otherwise. The list header SHALL show the title `我喜欢的商品列表` and the subtitle `在这里您可以购买您喜欢的商品`. The system SHALL load the products of the favorite category with start `0`, count `10` and locale `zh_CN`, and list each product as a link to the product screen. GIVEN the list is displayed, THEN only the first `10` products are listed, with no paging.

### Requirement: Screen 0 display (LDG-L0-46-001) [LDG-L0-46-001]
ID: SWHJ9-R-0216
Recovered from: LDG-L0-46-001
The system SHALL, on the Chinese product listing page, take the start and count from the request when a count parameter is present, applying them without validation. GIVEN no count parameter WHEN the page is requested THEN the system SHALL reset start to `0` and count to `2`.

#### Scenario: LDG-L0-46-001 holds
- **GIVEN** the `0` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the Chinese product listing page, take the start and count from the request when a count parameter is present, applying them without validation. GIVEN no count parameter WHEN the page is requested THEN the system SHALL reset start to `0` and count to `2`.

### Requirement: Screen zh_CN display (LDG-L0-46-002) [LDG-L0-46-002]
ID: SWHJ9-R-0217
Recovered from: LDG-L0-46-002
The system SHALL, on the Chinese product listing page, set the catalog locale to `zh_CN`, take the product id from the request product_id parameter, list the items, and show the page title `该商品对应的栏目`. The system SHALL cache the page output for `300000` ms under the single fixed name `product_zh`. GIVEN different product_id, start or count values WHEN requested within `300000` ms THEN the system SHALL serve the same cached output.

#### Scenario: LDG-L0-46-002 holds
- **GIVEN** the `zh_CN` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the Chinese product listing page, set the catalog locale to `zh_CN`, take the product id from the request product_id parameter, list the items, and show the page title `该商品对应的栏目`. The system SHALL cache the page output for `300000` ms under the single fixed name `product_zh`. GIVEN different product_id, start or count values WHEN requested within `300000` ms THEN the system SHALL serve the same cached output.

### Requirement: Screen 加入购物筐 display (LDG-L0-46-003) [LDG-L0-46-003]
ID: SWHJ9-R-0218
Recovered from: LDG-L0-46-003
The system SHALL show, for each item in the page list, a row with a link to the item (with the product name), its description, its list cost as currency in zh_CN, and an add-to-cart link `加入购物筐` (action purchase). WHEN a previous page is available THEN the system SHALL show a link `前一页` to the product listing with the request product_id, the previous page start and count `2`. WHEN a next page is available THEN the system SHALL show a link `后一页` with the next page start and count equal to the page size.

#### Scenario: LDG-L0-46-003 holds
- **GIVEN** the `加入购物筐` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show, for each item in the page list, a row with a link to the item (with the product name), its description, its list cost as currency in zh_CN, and an add-to-cart link `加入购物筐` (action purchase). WHEN a previous page is available THEN the system SHALL show a link `前一页` to the product listing with the request product_id, the previous page start and count `2`. WHEN a next page is available THEN the system SHALL show a link `后一页` with the next page start and count equal to the page size.

### Requirement: Screen 0 display (LDG-L0-46-004) [LDG-L0-46-004]
ID: SWHJ9-R-2844
Recovered from: LDG-L0-46-004
The system SHALL, on the Chinese search page, take start and count from the request when a count parameter is present, otherwise use start `0` and count `2`, with locale `zh_CN` and the search query from keywords. The system SHALL execute the search with the keywords before checking the result. WHEN keywords are empty or the result size is `0` THEN the system SHALL show `没有发现您所搜索的商品！`. GIVEN a missing keywords parameter THEN the system SHALL not treat it as empty.

#### Scenario: LDG-L0-46-004 holds
- **GIVEN** the `0` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , on the Chinese search page, take start and count from the request when a count parameter is present, otherwise use start `0` and count `2`, with locale `zh_CN` and the search query from keywords. The system SHALL execute the search with the keywords before checking the result. WHEN keywords are empty or the result size is `0` THEN the system SHALL show `没有发现您所搜索的商品！`. GIVEN a missing keywords parameter THEN the system SHALL not treat it as empty.

### Requirement: Screen 搜索的结果： display (LDG-L0-46-005) [LDG-L0-46-005]
ID: SWHJ9-R-0219
Recovered from: LDG-L0-46-005
The system SHALL, WHEN results exist, show the title `搜索的结果：` and the keywords in bold followed by `所有匹配的结果：`. The system SHALL show for each result a row with the item link, its description, the unit cost as currency (not the list cost) and an add-to-cart link `加入购物筐`.

#### Scenario: LDG-L0-46-005 holds
- **GIVEN** the `搜索的结果：` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , WHEN results exist, show the title `搜索的结果：` and the keywords in bold followed by `所有匹配的结果：`. The system SHALL show for each result a row with the item link, its description, the unit cost as currency (not the list cost) and an add-to-cart link `加入购物筐`.

### Requirement: Screen 前一页 display (LDG-L0-46-006) [LDG-L0-46-006]
ID: SWHJ9-R-1057
Recovered from: LDG-L0-46-006
The system SHALL, WHEN a previous page is available, show a link `前一页` with the keywords, the previous start and count `2`. WHEN a next page is available THEN the system SHALL show a link `后一页` with the next start and count equal to the page size.

#### Scenario: LDG-L0-46-006 holds
- **GIVEN** the `前一页` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: , WHEN a previous page is available, show a link `前一页` with the keywords, the previous start and count `2`. WHEN a next page is available THEN the system SHALL show a link `后一页` with the next start and count equal to the page size.

### Requirement: Screen 宠物 display (LDG-L0-47-001) [LDG-L0-47-001]
ID: SWHJ9-R-2845
Recovered from: LDG-L0-47-001
The system SHALL show the Chinese storefront sidebar with the title `宠物` and, for each category in the catalog (locale `zh_CN`, count `5`, start `0`), a link showing the category name that leads to the category screen with the category id. The system SHALL cache the sidebar output for `300000` ms. GIVEN the sidebar is rendered uncached WHEN it renders THEN the locale, count and start settings overwrite the values held by the session-scoped catalog.

#### Scenario: LDG-L0-47-001 holds
- **GIVEN** the `宠物` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show the Chinese storefront sidebar with the title `宠物` and, for each category in the catalog (locale `zh_CN`, count `5`, start `0`), a link showing the category name that leads to the category screen with the category id. The system SHALL cache the sidebar output for `300000` ms. GIVEN the sidebar is rendered uncached WHEN it renders THEN the locale, count and start settings overwrite the values held by the session-scoped catalog.

### Requirement: Screen text/html;charset=UTF-8 display (LDG-L0-48-001) [LDG-L0-48-001]
ID: SWHJ9-R-2846
Recovered from: LDG-L0-48-001
The system SHALL render the zh storefront page template as UTF-8 HTML (`text/html;charset=UTF-8`) laying out title, banner (top), sidebar (`20%` width), body (`60%` width), mylist (right column), advicebanner and footer. The system SHALL use a white background `#FFFFFF` and define styles petstore, petstore_title, petstore_footer, petstore_listing and petstore_form with font family `Helvetica, Arial, sans-serif` and sizes `small` and `x-small`. The layout table SHALL be `100%` width and height, with a banner row of height `100` spanning 3 columns, and advicebanner and footer spanning all 3 columns.

#### Scenario: LDG-L0-48-001 holds
- **GIVEN** the `text/html;charset=UTF-8` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: render the zh storefront page template as UTF-8 HTML (`text/html;charset=UTF-8`) laying out title, banner (top), sidebar (`20%` width), body (`60%` width), mylist (right column), advicebanner and footer. The system SHALL use a white background `#FFFFFF` and define styles petstore, petstore_title, petstore_footer, petstore_listing and petstore_form with font family `Helvetica, Arial, sans-serif` and sizes `small` and `x-small`. The layout table SHALL be `100%` width and height, with a banner row of height `100` spanning 3 columns, and advicebanner and footer spanning all 3 columns.

### Requirement: configure a string setting for the change-locale [LDG-L0-48-003]
ID: SWHJ9-R-2847
Recovered from: LDG-L0-48-003
The system SHALL configure a string setting for the change-locale event handler of the controller; its value is redacted in the source.

#### Scenario: LDG-L0-48-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A setting for the change-locale event exists; its value is redacted.
- **THEN** the system satisfies: configure a string setting for the change-locale event handler of the controller; its value is redacted in the source.

### Requirement: let the controller use the catalog component [LDG-L0-48-009]
ID: SWHJ9-R-1058
Recovered from: LDG-L0-48-009
The system SHALL let the controller use the catalog component through a local reference.

#### Scenario: LDG-L0-48-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The controller uses the catalog component locally.
- **THEN** the system satisfies: let the controller use the catalog component through a local reference.

### Requirement: bind the catalog SQL URL resource reference [LDG-L0-49-002]
ID: SWHJ9-R-1059
Recovered from: LDG-L0-49-002
The system SHALL bind the catalog SQL URL resource reference of the web module to the URL `http://localhost:8000/petstore/CatalogDAOSQL.xml`.

#### Scenario: LDG-L0-49-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The web module reads its catalog SQL definitions from the URL http://localhost:8000/petstore/CatalogDAOSQL.xml.
- **THEN** the system satisfies: bind the catalog SQL URL resource reference of the web module to the URL `http://localhost:8000/petstore/CatalogDAOSQL.xml`.

### Requirement: bind the catalog bean at `ejb/petstore/catalog/Catalog`. [LDG-L0-50-034]
ID: SWHJ9-R-0220
Recovered from: LDG-L0-50-034
The system SHALL bind the catalog bean at `ejb/petstore/catalog/Catalog`.

#### Scenario: LDG-L0-50-034 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog component is registered under a fixed name.
- **THEN** the system satisfies: bind the catalog bean at `ejb/petstore/catalog/Catalog`.

### Requirement: map `jdbc/CatalogDB` to `jdbc/petstore/PetStoreDB` with user `estoreuser`. [LDG-L0-50-035]
ID: SWHJ9-R-0221
Recovered from: LDG-L0-50-035
The system SHALL map `jdbc/CatalogDB` to `jdbc/petstore/PetStoreDB` with user `estoreuser`.

#### Scenario: LDG-L0-50-035 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog database is mapped to the pet store data source with user estoreuser.
- **THEN** the system satisfies: map `jdbc/CatalogDB` to `jdbc/petstore/PetStoreDB` with user `estoreuser`.

### Requirement: resolve `url/CatalogDAOSQLURL` to `http://localhost:8000/petstore/CatalogDAOSQL.xml`. [LDG-L0-50-036]
ID: SWHJ9-R-0222
Recovered from: LDG-L0-50-036
The system SHALL resolve `url/CatalogDAOSQLURL` to `http://localhost:8000/petstore/CatalogDAOSQL.xml`.

#### Scenario: LDG-L0-50-036 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog SQL definitions are loaded from a fixed local URL.
- **THEN** the system satisfies: resolve `url/CatalogDAOSQLURL` to `http://localhost:8000/petstore/CatalogDAOSQL.xml`.

### Requirement: resolve the catalog reference of the enclosing [LDG-L0-51-001]
ID: SWHJ9-R-0223
Recovered from: LDG-L0-51-001
The system SHALL resolve the catalog reference of the enclosing bean to the published name `ejb/petstore/catalog/Catalog`.

#### Scenario: LDG-L0-51-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog reference is bound to the published catalog name.
- **THEN** the system satisfies: resolve the catalog reference of the enclosing bean to the published name `ejb/petstore/catalog/Catalog`.

### Requirement: signal catalog failures with a checked, serializable [LDG-L0-60-012]
ID: SWHJ9-R-0224
Recovered from: LDG-L0-60-012
The system SHALL signal catalog failures with a checked, serializable catalog exception that can be created with or without a message.

#### Scenario: LDG-L0-60-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Catalog errors are reported through a dedicated exception type, with or without a message.
- **THEN** the system satisfies: signal catalog failures with a checked, serializable catalog exception that can be created with or without a message.

### Requirement: have catalog data-access tracing disabled. [LDG-L0-60-013]
ID: SWHJ9-R-1060
Recovered from: LDG-L0-60-013
The system SHALL have catalog data-access tracing disabled.

#### Scenario: LDG-L0-60-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Tracing in catalog data access is off.
- **THEN** the system satisfies: have catalog data-access tracing disabled.

### Requirement: read the catalog SQL configuration using the [LDG-L0-60-014]
ID: SWHJ9-R-1061
Recovered from: LDG-L0-60-014
The system SHALL read the catalog SQL configuration using the names `DAOConfiguration`, `DAOStatements`, `database`, `SQLStatement`, `method`, `SQLFragment`, `parameterNb` and `occurrence`, with occurrence values `ONCE` and `VARIABLE`.

#### Scenario: LDG-L0-60-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Catalog SQL is configured in XML with fixed element and attribute names; fragments occur once or a variable number of times.
- **THEN** the system satisfies: read the catalog SQL configuration using the names `DAOConfiguration`, `DAOStatements`, `database`, `SQLStatement`, `method`, `SQLFragment`, `parameterNb` and `occurrence`, with occurrence values `ONCE` and `VARIABLE`.

### Requirement: configure the named catalog statements `GET_CATEGORY`, `GET_CATEGORIES`, [LDG-L0-60-015]
ID: SWHJ9-R-1062
Recovered from: LDG-L0-60-015
The system SHALL configure the named catalog statements `GET_CATEGORY`, `GET_CATEGORIES`, `GET_PRODUCT`, `GET_PRODUCTS`, `GET_ITEM`, `GET_ITEMS` and `SEARCH_ITEMS`.

#### Scenario: LDG-L0-60-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Seven named catalog queries are configured: category, categories, product, products, item, items and search.
- **THEN** the system satisfies: configure the named catalog statements `GET_CATEGORY`, `GET_CATEGORIES`, `GET_PRODUCT`, `GET_PRODUCTS`, `GET_ITEM`, `GET_ITEMS` and `SEARCH_ITEMS`.

### Requirement: close each non-null result set, then statement, [LDG-L0-60-016]
ID: SWHJ9-R-1063
Recovered from: LDG-L0-60-016
The system SHALL close each non-null result set, then statement, then connection, in that order, and ignore any failure on close. - GIVEN a close fails WHEN closing THEN the failure is silently ignored.

#### Scenario: LDG-L0-60-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Database resources are released in order, and release errors are ignored.
- **THEN** the system satisfies: close each non-null result set, then statement, then connection, in that order, and ignore any failure on close. - GIVEN a close fails WHEN closing THEN the failure is silently ignored.

### Requirement: build a catalog SQL statement from fragments: [LDG-L0-60-017]
ID: SWHJ9-R-2848
Recovered from: LDG-L0-60-017
The system SHALL build a catalog SQL statement from fragments: a variable fragment is appended repeatedly while the remaining value count is greater than `0` and at least the fragment's parameter number, subtracting that number each time; a non-variable fragment is appended once and subtracts its parameter number. - GIVEN parameter values are null WHEN building THEN the count is `0`. - GIVEN the count becomes negative WHEN later variable fragments are processed THEN they append nothing, and no mismatch is reported. - GIVEN the count is greater than `0` after building WHEN finished THEN the system SHALL write `Number of values doesn't match number of parameters: ` followed by the leftover count, a slash and the number of values to standard error, and still prepare the statement. - GIVEN the mismatch message is written and parameter values are null (possible only with negative fragment parameter numbers) WHEN reading the number of values THEN a NullPointerException occurs. The system SHALL always prepare the built SQL as scroll-insensitive and read-only, bind values only when they are not null, as strings at position i+1, and propagate any SQL error to the caller.

#### Scenario: LDG-L0-60-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The query text is assembled from fragments depending on the number of values supplied. A count mismatch is only logged. The query is always prepared read-only, values are bound as text, and database errors reach the caller.
- **THEN** the system satisfies: build a catalog SQL statement from fragments: a variable fragment is appended repeatedly while the remaining value count is greater than `0` and at least the fragment's parameter number, subtracting that number each time; a non-variable fragment is appended once and subtracts its parameter number. - GIVEN parameter values are null WHEN building THEN the count is `0`. - GIVEN the count becomes negative WHEN later variable fragments are processed THEN they append nothing, and no mismatch is reported. - GIVEN the count is greater than `0` after building WHEN finished THEN the system SHALL write `Number of values doesn't match number of parameters: ` followed by the leftover count, a slash and the number of values to standard error, and still prepare the statement. - GIVEN the mismatch message is written and parameter values are null (possible only with negative fragment parameter numbers) WHEN reading the number of values THEN a NullPointerException occurs. The system SHALL always prepare the built SQL as scroll-insensitive and read-only, bind values only when they are not null, as strings at position i+1, and propagate any SQL error to the caller.

### Requirement: build the debug SQL text by appending [LDG-L0-61-001]
ID: SWHJ9-R-0225
Recovered from: LDG-L0-61-001
The system SHALL build the debug SQL text by appending a space and each fragment text, repeating a variable-occurrence fragment while the remaining parameter value count is greater than 0 and at least the fragment's parameter number (each repeat subtracting that number; a null value array counts as 0 values), and appending a non-variable fragment once and subtracting its parameter number. The system SHALL print each `?` token as the next value wrapped in single quotes `'` without escaping embedded quotes (a null element prints `null`), print other tokens as-is, then `;` and a newline. GIVEN more `?` than values WHEN printing THEN an out-of-bounds error (or a null-pointer error if the value array is null) propagates uncaught.

#### Scenario: LDG-L0-61-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The debug SQL printout expands repeatable fragments according to the number of values, shows values in single quotes without escaping, and fails if there are more placeholders than values.
- **THEN** the system satisfies: build the debug SQL text by appending a space and each fragment text, repeating a variable-occurrence fragment while the remaining parameter value count is greater than 0 and at least the fragment's parameter number (each repeat subtracting that number; a null value array counts as 0 values), and appending a non-variable fragment once and subtracting its parameter number. The system SHALL print each `?` token as the next value wrapped in single quotes `'` without escaping embedded quotes (a null element prints `null`), print other tokens as-is, then `;` and a newline. GIVEN more `?` than values WHEN printing THEN an out-of-bounds error (or a null-pointer error if the value array is null) propagates uncaught.

### Requirement: , WHEN remaining parameter value count is [LDG-L0-61-002]
ID: SWHJ9-R-0226
Recovered from: LDG-L0-61-002
The system SHALL, WHEN remaining parameter value count is greater than 0 after fragments are processed, print `Number of values doesn't match number of parameters: ` followed by remaining count, `/` and the value array length to the error stream, and continue processing without throwing.

#### Scenario: LDG-L0-61-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A mismatch between values and parameters is only logged to the error output; processing continues.
- **THEN** the system satisfies: , WHEN remaining parameter value count is greater than 0 after fragments are processed, print `Number of values doesn't match number of parameters: ` followed by remaining count, `/` and the value array length to the error stream, and continue processing without throwing.

### Requirement: signal that parsing is done using a [LDG-L0-61-003]
ID: SWHJ9-R-0227
Recovered from: LDG-L0-61-003
The system SHALL signal that parsing is done using a parsing-done exception with an empty message.

#### Scenario: LDG-L0-61-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A special exception with an empty message signals that parsing is complete.
- **THEN** the system satisfies: signal that parsing is done using a parsing-done exception with an empty message.

### Requirement: render a statement fragment as text, `/`, [LDG-L0-61-004]
ID: SWHJ9-R-0228
Recovered from: LDG-L0-61-004
The system SHALL render a statement fragment as text, `/`, parameter number, `/`, variable occurrence.

#### Scenario: LDG-L0-61-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A fragment's string form is text/parameterNumber/variableOccurrence.
- **THEN** the system satisfies: render a statement fragment as text, `/`, parameter number, `/`, variable occurrence.

### Requirement: raise an unchecked runtime exception for irrecoverable [LDG-L0-61-005]
ID: SWHJ9-R-0229
Recovered from: LDG-L0-61-005
The system SHALL raise an unchecked runtime exception for irrecoverable catalog data access errors, constructed with a message or with none.

#### Scenario: LDG-L0-61-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Unrecoverable catalog data access errors are raised as unchecked exceptions.
- **THEN** the system satisfies: raise an unchecked runtime exception for irrecoverable catalog data access errors, constructed with a message or with none.

### Requirement: hold a category's id, name and description [LDG-L0-61-006]
ID: SWHJ9-R-0230
Recovered from: LDG-L0-61-006
The system SHALL hold a category's id, name and description as set at construction; GIVEN construction without arguments THEN all three are null.

#### Scenario: LDG-L0-61-006 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: hold a category's id, name and description as set at construction; GIVEN construction without arguments THEN all three are null.

### Requirement: render a category as `{ id=<id>; name=<name>; [LDG-L0-61-007]
ID: SWHJ9-R-0231
Recovered from: LDG-L0-61-007
The system SHALL render a category as `{ id=<id>; name=<name>; description=<description>}`.

#### Scenario: LDG-L0-61-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A category's text form lists id, name and description.
- **THEN** the system satisfies: render a category as `{ id=<id>; name=<name>; description=<description>}`.

### Requirement: default an item description to `none`, but [LDG-L0-61-008]
ID: SWHJ9-R-0232
Recovered from: LDG-L0-61-008
The system SHALL default an item description to `none`, but the item constructor always overwrites it with the supplied description, even when null.

#### Scenario: LDG-L0-61-008 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: default an item description to `none`, but the item constructor always overwrites it with the supplied description, even when null.

### Requirement: return the item attribute of the given [LDG-L0-61-009]
ID: SWHJ9-R-0233
Recovered from: LDG-L0-61-009
The system SHALL return the item attribute of the given index for indexes `1` to `5`; GIVEN any other index THEN it returns attribute 1.

#### Scenario: LDG-L0-61-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Attribute lookup by index 1–5; any other index gives the first attribute.
- **THEN** the system satisfies: return the item attribute of the given index for indexes `1` to `5`; GIVEN any other index THEN it returns attribute 1.

### Requirement: return attribute 1 WHEN an item attribute [LDG-L0-61-010]
ID: SWHJ9-R-0234
Recovered from: LDG-L0-61-010
The system SHALL return attribute 1 WHEN an item attribute is requested without an index.

#### Scenario: LDG-L0-61-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Attribute without an index returns the first attribute.
- **THEN** the system satisfies: return attribute 1 WHEN an item attribute is requested without an index.

### Requirement: return an item's list price as stored [LDG-L0-61-011]
ID: SWHJ9-R-2849
Recovered from: LDG-L0-61-011
The system SHALL return an item's list price as stored as its list cost, and the unit cost via the unit cost accessor, without validating or rounding prices.

#### Scenario: LDG-L0-61-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** List cost is the stored list price; prices are not validated or rounded.
- **THEN** the system satisfies: return an item's list price as stored as its list cost, and the unit cost via the unit cost accessor, without validating or rounding prices.

### Requirement: provide a shared empty page holding an [LDG-L0-62-001]
ID: SWHJ9-R-1064
Recovered from: LDG-L0-62-001
The system SHALL provide a shared empty page holding an empty list, start `0` and no next page (`false`).

#### Scenario: LDG-L0-62-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The empty page has no items, starts at 0 and has no next page.
- **THEN** the system satisfies: provide a shared empty page holding an empty list, start `0` and no next page (`false`).

### Requirement: keep a copy of the supplied list [LDG-L0-62-002]
ID: SWHJ9-R-0235
Recovered from: LDG-L0-62-002
The system SHALL keep a copy of the supplied list when a page is constructed and record the hasNext flag that determines whether a next page is available. GIVEN a page is constructed with a null list WHEN the list is copied THEN a NullPointerException SHALL be thrown and propagate.

#### Scenario: LDG-L0-62-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A page keeps its own copy of the items and remembers whether a next page exists. A missing list causes an error.
- **THEN** the system satisfies: keep a copy of the supplied list when a page is constructed and record the hasNext flag that determines whether a next page is available. GIVEN a page is constructed with a null list WHEN the list is copied THEN a NullPointerException SHALL be thrown and propagate.

### Requirement: make a previous page available only when [LDG-L0-62-003]
ID: SWHJ9-R-1065
Recovered from: LDG-L0-62-003
The system SHALL make a previous page available only when start is greater than `0`.

#### Scenario: LDG-L0-62-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A previous page exists only if the page start is above 0.
- **THEN** the system satisfies: make a previous page available only when start is greater than `0`.

### Requirement: compute the start of the next page [LDG-L0-62-004]
ID: SWHJ9-R-1066
Recovered from: LDG-L0-62-004
The system SHALL compute the start of the next page as start plus the number of items on the page.

#### Scenario: LDG-L0-62-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Next page starts after the items on the current page.
- **THEN** the system satisfies: compute the start of the next page as start plus the number of items on the page.

### Requirement: compute the start of the previous page [LDG-L0-62-005]
ID: SWHJ9-R-0236
Recovered from: LDG-L0-62-005
The system SHALL compute the start of the previous page as start minus page size, never below `0`. GIVEN the page size is the current page's item count, not a fixed page size WHEN the last page is short THEN the previous start SHALL be computed with its smaller size, so the previous page start can be misaligned.

#### Scenario: LDG-L0-62-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Previous page start is current start minus the current page's item count, minimum 0. A short last page can misalign it.
- **THEN** the system satisfies: compute the start of the previous page as start minus page size, never below `0`. GIVEN the page size is the current page's item count, not a fixed page size WHEN the last page is short THEN the previous start SHALL be computed with its smaller size, so the previous page start can be misaligned.

### Requirement: report page size as the number of [LDG-L0-62-006]
ID: SWHJ9-R-1067
Recovered from: LDG-L0-62-006
The system SHALL report page size as the number of items in the page.

#### Scenario: LDG-L0-62-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Page size equals the item count.
- **THEN** the system satisfies: report page size as the number of items in the page.

### Requirement: store id, name and description when a [LDG-L0-62-007]
ID: SWHJ9-R-1068
Recovered from: LDG-L0-62-007
The system SHALL store id, name and description when a product is constructed with values.

#### Scenario: LDG-L0-62-007 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: store id, name and description when a product is constructed with values.

### Requirement: leave all fields unset when a product [LDG-L0-62-008]
ID: SWHJ9-R-1069
Recovered from: LDG-L0-62-008
The system SHALL leave all fields unset when a product is created with no arguments (for the web tier).

#### Scenario: LDG-L0-62-008 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: leave all fields unset when a product is created with no arguments (for the web tier).

### Requirement: render a product's text form as `{ [LDG-L0-62-009]
ID: SWHJ9-R-1070
Recovered from: LDG-L0-62-009
The system SHALL render a product's text form as `{ id=<id>; name=<name>; description=<description>}`.

#### Scenario: LDG-L0-62-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Product text shows id, name and description in a fixed format.
- **THEN** the system satisfies: render a product's text form as `{ id=<id>; name=<name>; description=<description>}`.

### Requirement: use the catalog EJB home name `java:comp/env/ejb/Catalog`. [LDG-L0-62-015]
ID: SWHJ9-R-1071
Recovered from: LDG-L0-62-015
The system SHALL use the catalog EJB home name `java:comp/env/ejb/Catalog`.

#### Scenario: LDG-L0-62-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Catalog EJB home lookup name.
- **THEN** the system satisfies: use the catalog EJB home name `java:comp/env/ejb/Catalog`.

### Requirement: use the catalog data source name `java:comp/env/jdbc/CatalogDB`. [LDG-L0-62-016]
ID: SWHJ9-R-1072
Recovered from: LDG-L0-62-016
The system SHALL use the catalog data source name `java:comp/env/jdbc/CatalogDB`.

#### Scenario: LDG-L0-62-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Catalog data source lookup name.
- **THEN** the system satisfies: use the catalog data source name `java:comp/env/jdbc/CatalogDB`.

### Requirement: use the use-catalog-EJB property name `java:comp/env/ejb/catalog/useCatalogEJB`. [LDG-L0-62-017]
ID: SWHJ9-R-1073
Recovered from: LDG-L0-62-017
The system SHALL use the use-catalog-EJB property name `java:comp/env/ejb/catalog/useCatalogEJB`.

#### Scenario: LDG-L0-62-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Property name for the use-catalog-EJB setting.
- **THEN** the system satisfies: use the use-catalog-EJB property name `java:comp/env/ejb/catalog/useCatalogEJB`.

### Requirement: use the DAO class property name `java:comp/env/param/CatalogDAOClass`. [LDG-L0-62-018]
ID: SWHJ9-R-1074
Recovered from: LDG-L0-62-018
The system SHALL use the DAO class property name `java:comp/env/param/CatalogDAOClass`.

#### Scenario: LDG-L0-62-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Property name for the DAO class setting.
- **THEN** the system satisfies: use the DAO class property name `java:comp/env/param/CatalogDAOClass`.

### Requirement: use the DAO SQL URL property name [LDG-L0-62-019]
ID: SWHJ9-R-1075
Recovered from: LDG-L0-62-019
The system SHALL use the DAO SQL URL property name `java:comp/env/url/CatalogDAOSQLURL`.

#### Scenario: LDG-L0-62-019 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Property name for the DAO SQL URL setting.
- **THEN** the system satisfies: use the DAO SQL URL property name `java:comp/env/url/CatalogDAOSQLURL`.

### Requirement: use the DAO database property name `java:comp/env/param/CatalogDAODatabase`. [LDG-L0-62-020]
ID: SWHJ9-R-1076
Recovered from: LDG-L0-62-020
The system SHALL use the DAO database property name `java:comp/env/param/CatalogDAODatabase`.

#### Scenario: LDG-L0-62-020 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Property name for the DAO database setting.
- **THEN** the system satisfies: use the DAO database property name `java:comp/env/param/CatalogDAODatabase`.

### Requirement: provide the catalog component as a stateless [LDG-L0-63-001]
ID: SWHJ9-R-1077
Recovered from: LDG-L0-63-001
The system SHALL provide the catalog component as a stateless service with container-managed transactions, exposed through a local interface.

#### Scenario: LDG-L0-63-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog is a stateless component whose transactions are managed by the container and which is used locally.
- **THEN** the system satisfies: provide the catalog component as a stateless service with container-managed transactions, exposed through a local interface.

### Requirement: configure the catalog component with a string [LDG-L0-63-002]
ID: SWHJ9-R-0237
Recovered from: LDG-L0-63-002
The system SHALL configure the catalog component with a string setting that names the data-access class (value redacted).

#### Scenario: LDG-L0-63-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog reads a setting that names which data-access class it uses.
- **THEN** the system satisfies: configure the catalog component with a string setting that names the data-access class (value redacted).

### Requirement: configure the catalog component with a string [LDG-L0-63-003]
ID: SWHJ9-R-2850
Recovered from: LDG-L0-63-003
The system SHALL configure the catalog component with a string setting that names the database type for data access (value redacted). GIVEN alternative data-access class and database values WHEN the descriptor is read THEN commented-out alternate values exist (for example `oracle` for the database) and the active values are redacted.

#### Scenario: LDG-L0-63-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog reads a setting naming the database type. Commented-out alternatives exist, such as oracle.
- **THEN** the system satisfies: configure the catalog component with a string setting that names the database type for data access (value redacted). GIVEN alternative data-access class and database values WHEN the descriptor is read THEN commented-out alternate values exist (for example `oracle` for the database) and the active values are redacted.

### Requirement: give the catalog component a data source [LDG-L0-63-004]
ID: SWHJ9-R-1078
Recovered from: LDG-L0-63-004
The system SHALL give the catalog component a data source whose sign-on is handled by the container.

#### Scenario: LDG-L0-63-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog gets its database connection from a data source with container-handled authentication.
- **THEN** the system satisfies: give the catalog component a data source whose sign-on is handled by the container.

### Requirement: a URL resource reference with container authentication [LDG-L0-63-005]
ID: SWHJ9-R-0238
Recovered from: LDG-L0-63-005
GIVEN a URL resource reference with container authentication WHEN the catalog component is deployed THEN the system SHALL declare a URL resource for the catalog; the descriptor does not state that it holds SQL definitions.

#### Scenario: LDG-L0-63-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog declares a URL resource with container authentication. The descriptor does not say what the URL holds.
- **THEN** the system satisfies: GIVEN a URL resource reference with container authentication WHEN the catalog component is deployed THEN the system SHALL declare a URL resource for the catalog; the descriptor does not state that it holds SQL definitions.

### Requirement: any caller WHEN the caller invokes a [LDG-L0-63-006]
ID: SWHJ9-R-1079
Recovered from: LDG-L0-63-006
GIVEN any caller WHEN the caller invokes a catalog method THEN the system SHALL allow the call without any role restriction.

#### Scenario: LDG-L0-63-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Anyone can call every catalog operation. No role is needed.
- **THEN** the system satisfies: GIVEN any caller WHEN the caller invokes a catalog method THEN the system SHALL allow the call without any role restriction.

### Requirement: a single item is retrieved by id [LDG-L0-63-007]
ID: SWHJ9-R-2851
Recovered from: LDG-L0-63-007
WHEN a single item is retrieved by id and locale THEN the system SHALL run it within a transaction (joining an existing one or starting one). GIVEN any catalog method other than the seven listed (item, item search, product, products, category, items, categories retrieval) WHEN it is called THEN no transaction attribute is declared, so the container default applies.

#### Scenario: LDG-L0-63-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Getting one item runs in a transaction. Other methods outside the seven listed ones have no declared transaction setting, so the container default applies.
- **THEN** the system satisfies: WHEN a single item is retrieved by id and locale THEN the system SHALL run it within a transaction (joining an existing one or starting one). GIVEN any catalog method other than the seven listed (item, item search, product, products, category, items, categories retrieval) WHEN it is called THEN no transaction attribute is declared, so the container default applies.

### Requirement: items are searched by keyword, start, count [LDG-L0-63-008]
ID: SWHJ9-R-1080
Recovered from: LDG-L0-63-008
WHEN items are searched by keyword, start, count and locale THEN the system SHALL run the search within a transaction.

#### Scenario: LDG-L0-63-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Item search runs in a transaction.
- **THEN** the system satisfies: WHEN items are searched by keyword, start, count and locale THEN the system SHALL run the search within a transaction.

### Requirement: a product is retrieved by id and [LDG-L0-63-009]
ID: SWHJ9-R-1081
Recovered from: LDG-L0-63-009
WHEN a product is retrieved by id and locale THEN the system SHALL run it within a transaction.

#### Scenario: LDG-L0-63-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Getting a product runs in a transaction.
- **THEN** the system satisfies: WHEN a product is retrieved by id and locale THEN the system SHALL run it within a transaction.

### Requirement: products of a category are listed with [LDG-L0-63-010]
ID: SWHJ9-R-1082
Recovered from: LDG-L0-63-010
WHEN products of a category are listed with start, count and locale THEN the system SHALL run it within a transaction.

#### Scenario: LDG-L0-63-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Listing products runs in a transaction.
- **THEN** the system satisfies: WHEN products of a category are listed with start, count and locale THEN the system SHALL run it within a transaction.

### Requirement: a category is retrieved by id and [LDG-L0-63-011]
ID: SWHJ9-R-1083
Recovered from: LDG-L0-63-011
WHEN a category is retrieved by id and locale THEN the system SHALL run it within a transaction.

#### Scenario: LDG-L0-63-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Getting a category runs in a transaction.
- **THEN** the system satisfies: WHEN a category is retrieved by id and locale THEN the system SHALL run it within a transaction.

### Requirement: items of a product are listed with [LDG-L0-63-012]
ID: SWHJ9-R-1084
Recovered from: LDG-L0-63-012
WHEN items of a product are listed with start, count and locale THEN the system SHALL run it within a transaction.

#### Scenario: LDG-L0-63-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Listing items runs in a transaction.
- **THEN** the system satisfies: WHEN items of a product are listed with start, count and locale THEN the system SHALL run it within a transaction.

### Requirement: categories are listed with start, count and [LDG-L0-63-013]
ID: SWHJ9-R-1085
Recovered from: LDG-L0-63-013
WHEN categories are listed with start, count and locale THEN the system SHALL run it within a transaction.

#### Scenario: LDG-L0-63-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Listing categories runs in a transaction.
- **THEN** the system satisfies: WHEN categories are listed with start, count and locale THEN the system SHALL run it within a transaction.

### Requirement: client packaging WHEN the catalog component is [LDG-L0-63-016]
ID: SWHJ9-R-0239
Recovered from: LDG-L0-63-016
GIVEN client packaging WHEN the catalog component is packaged THEN the system SHALL place its client classes in `catalog-ejb-client.jar`.

#### Scenario: LDG-L0-63-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog's client classes are packaged in catalog-ejb-client.jar.
- **THEN** the system satisfies: GIVEN client packaging WHEN the catalog component is packaged THEN the system SHALL place its client classes in `catalog-ejb-client.jar`.

### Requirement: provide a tag `catch` that catches any [LDG-L0-90-001]
ID: SWHJ9-R-1086
Recovered from: LDG-L0-90-001
The system SHALL provide a tag `catch` that catches any Throwable raised in its body and optionally exposes it; the body content is JSP.

#### Scenario: LDG-L0-90-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A page tag catches any error raised in its body and can expose it.
- **THEN** the system satisfies: provide a tag `catch` that catches any Throwable raised in its body and optionally exposes it; the body content is JSP.

### Requirement: accept on `catch` an optional attribute `var` [LDG-L0-90-002]
ID: SWHJ9-R-1087
Recovered from: LDG-L0-90-002
The system SHALL accept on `catch` an optional attribute `var` that does not allow a runtime expression.

#### Scenario: LDG-L0-90-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catch tag has an optional variable-name attribute, fixed text only.
- **THEN** the system satisfies: accept on `catch` an optional attribute `var` that does not allow a runtime expression.

### Requirement: provide a tag `choose` that establishes the [LDG-L0-90-003]
ID: SWHJ9-R-1088
Recovered from: LDG-L0-90-003
The system SHALL provide a tag `choose` that establishes the context for mutually exclusive conditional operations (when/otherwise); its body is JSP.

#### Scenario: LDG-L0-90-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A choose tag groups mutually exclusive alternatives.
- **THEN** the system satisfies: provide a tag `choose` that establishes the context for mutually exclusive conditional operations (when/otherwise); its body is JSP.

### Requirement: the tag `if` WHEN its test is [LDG-L0-90-004]
ID: SWHJ9-R-1089
Recovered from: LDG-L0-90-004
GIVEN the tag `if` WHEN its test is true THEN the system SHALL evaluate its body and optionally expose a Boolean variable.

#### Scenario: LDG-L0-90-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The if tag shows its content only when the condition is true.
- **THEN** the system satisfies: GIVEN the tag `if` WHEN its test is true THEN the system SHALL evaluate its body and optionally expose a Boolean variable.

### Requirement: require on `if` the attribute `test`, of [LDG-L0-90-005]
ID: SWHJ9-R-1090
Recovered from: LDG-L0-90-005
The system SHALL require on `if` the attribute `test`, of type boolean, allowing a runtime expression.

#### Scenario: LDG-L0-90-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The if tag must have a true/false test condition.
- **THEN** the system satisfies: require on `if` the attribute `test`, of type boolean, allowing a runtime expression.

### Requirement: accept on `if` an optional attribute `var` [LDG-L0-90-006]
ID: SWHJ9-R-1091
Recovered from: LDG-L0-90-006
The system SHALL accept on `if` an optional attribute `var` that does not allow a runtime expression.

#### Scenario: LDG-L0-90-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The if tag has an optional variable name.
- **THEN** the system satisfies: accept on `if` an optional attribute `var` that does not allow a runtime expression.

### Requirement: accept on `if` an optional attribute `scope` [LDG-L0-90-007]
ID: SWHJ9-R-1092
Recovered from: LDG-L0-90-007
The system SHALL accept on `if` an optional attribute `scope` that does not allow a runtime expression.

#### Scenario: LDG-L0-90-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The if tag has an optional scope.
- **THEN** the system satisfies: accept on `if` an optional attribute `scope` that does not allow a runtime expression.

### Requirement: provide a tag `import` that retrieves an [LDG-L0-90-008]
ID: SWHJ9-R-2852
Recovered from: LDG-L0-90-008
The system SHALL provide a tag `import` that retrieves an absolute or relative URL and exposes its contents to the page, as a String in `var`, or as a Reader in `varReader`. WHEN the import tag is used THEN the system SHALL additionally check its attributes with an extra-info class that exposes the scripting variables.

#### Scenario: LDG-L0-90-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The import tag fetches a URL and makes its content available; its attributes get an extra validation.
- **THEN** the system satisfies: provide a tag `import` that retrieves an absolute or relative URL and exposes its contents to the page, as a String in `var`, or as a Reader in `varReader`. WHEN the import tag is used THEN the system SHALL additionally check its attributes with an extra-info class that exposes the scripting variables.

### Requirement: require on `import` the attribute `url`, allowing [LDG-L0-90-009]
ID: SWHJ9-R-1093
Recovered from: LDG-L0-90-009
The system SHALL require on `import` the attribute `url`, allowing a runtime expression.

#### Scenario: LDG-L0-90-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Import needs a URL.
- **THEN** the system satisfies: require on `import` the attribute `url`, allowing a runtime expression.

### Requirement: accept on `import` an optional attribute `var` [LDG-L0-90-010]
ID: SWHJ9-R-1094
Recovered from: LDG-L0-90-010
The system SHALL accept on `import` an optional attribute `var` without runtime expression.

#### Scenario: LDG-L0-90-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Import has an optional variable name.
- **THEN** the system satisfies: accept on `import` an optional attribute `var` without runtime expression.

### Requirement: accept on `import` an optional attribute `scope` [LDG-L0-90-011]
ID: SWHJ9-R-1095
Recovered from: LDG-L0-90-011
The system SHALL accept on `import` an optional attribute `scope` without runtime expression.

#### Scenario: LDG-L0-90-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Import has an optional scope.
- **THEN** the system satisfies: accept on `import` an optional attribute `scope` without runtime expression.

### Requirement: accept on `import` an optional attribute `varReader` [LDG-L0-90-012]
ID: SWHJ9-R-1096
Recovered from: LDG-L0-90-012
The system SHALL accept on `import` an optional attribute `varReader` without runtime expression.

#### Scenario: LDG-L0-90-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Import can expose a reader variable.
- **THEN** the system satisfies: accept on `import` an optional attribute `varReader` without runtime expression.

### Requirement: accept on `import` an optional attribute `context` [LDG-L0-90-013]
ID: SWHJ9-R-1097
Recovered from: LDG-L0-90-013
The system SHALL accept on `import` an optional attribute `context` allowing a runtime expression.

#### Scenario: LDG-L0-90-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Import has an optional context.
- **THEN** the system satisfies: accept on `import` an optional attribute `context` allowing a runtime expression.

### Requirement: accept on `import` an optional attribute `charEncoding` [LDG-L0-90-014]
ID: SWHJ9-R-1098
Recovered from: LDG-L0-90-014
The system SHALL accept on `import` an optional attribute `charEncoding` allowing a runtime expression.

#### Scenario: LDG-L0-90-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Import has an optional character encoding.
- **THEN** the system satisfies: accept on `import` an optional attribute `charEncoding` allowing a runtime expression.

### Requirement: provide a tag `forEach` as the basic [LDG-L0-90-015]
ID: SWHJ9-R-2853
Recovered from: LDG-L0-90-015
The system SHALL provide a tag `forEach` as the basic iteration tag, supporting many collection types and subsetting. WHEN the forEach tag is used THEN the system SHALL additionally check its attributes with an extra-info class.

#### Scenario: LDG-L0-90-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The forEach tag loops over collections or ranges; its attributes get an extra validation.
- **THEN** the system satisfies: provide a tag `forEach` as the basic iteration tag, supporting many collection types and subsetting. WHEN the forEach tag is used THEN the system SHALL additionally check its attributes with an extra-info class.

### Requirement: accept on `forEach` an optional attribute `items` [LDG-L0-90-016]
ID: SWHJ9-R-1099
Recovered from: LDG-L0-90-016
The system SHALL accept on `forEach` an optional attribute `items` of type Object allowing a runtime expression.

#### Scenario: LDG-L0-90-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach takes an optional collection.
- **THEN** the system satisfies: accept on `forEach` an optional attribute `items` of type Object allowing a runtime expression.

### Requirement: accept on `forEach` an optional integer attribute [LDG-L0-90-017]
ID: SWHJ9-R-1100
Recovered from: LDG-L0-90-017
The system SHALL accept on `forEach` an optional integer attribute `begin` allowing a runtime expression.

#### Scenario: LDG-L0-90-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach has an optional start index.
- **THEN** the system satisfies: accept on `forEach` an optional integer attribute `begin` allowing a runtime expression.

### Requirement: accept on `forEach` an optional integer attribute [LDG-L0-90-018]
ID: SWHJ9-R-1101
Recovered from: LDG-L0-90-018
The system SHALL accept on `forEach` an optional integer attribute `end` allowing a runtime expression.

#### Scenario: LDG-L0-90-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach has an optional end index.
- **THEN** the system satisfies: accept on `forEach` an optional integer attribute `end` allowing a runtime expression.

### Requirement: accept on `forEach` an optional integer attribute [LDG-L0-90-019]
ID: SWHJ9-R-1102
Recovered from: LDG-L0-90-019
The system SHALL accept on `forEach` an optional integer attribute `step` allowing a runtime expression.

#### Scenario: LDG-L0-90-019 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach has an optional step.
- **THEN** the system satisfies: accept on `forEach` an optional integer attribute `step` allowing a runtime expression.

### Requirement: accept on `forEach` an optional attribute `var` [LDG-L0-90-020]
ID: SWHJ9-R-1103
Recovered from: LDG-L0-90-020
The system SHALL accept on `forEach` an optional attribute `var` without runtime expression.

#### Scenario: LDG-L0-90-020 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach has an optional item variable name.
- **THEN** the system satisfies: accept on `forEach` an optional attribute `var` without runtime expression.

### Requirement: accept on `forEach` an optional attribute `varStatus` [LDG-L0-90-021]
ID: SWHJ9-R-1104
Recovered from: LDG-L0-90-021
The system SHALL accept on `forEach` an optional attribute `varStatus` without runtime expression.

#### Scenario: LDG-L0-90-021 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach has an optional loop-status variable name.
- **THEN** the system satisfies: accept on `forEach` an optional attribute `varStatus` without runtime expression.

### Requirement: provide a tag `forTokens` that iterates over [LDG-L0-90-022]
ID: SWHJ9-R-1105
Recovered from: LDG-L0-90-022
The system SHALL provide a tag `forTokens` that iterates over tokens separated by the supplied delimiters.

#### Scenario: LDG-L0-90-022 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens loops over pieces of a delimited string.
- **THEN** the system satisfies: provide a tag `forTokens` that iterates over tokens separated by the supplied delimiters.

### Requirement: require on `forTokens` the attribute `items` of [LDG-L0-90-023]
ID: SWHJ9-R-1106
Recovered from: LDG-L0-90-023
The system SHALL require on `forTokens` the attribute `items` of type String, allowing a runtime expression.

#### Scenario: LDG-L0-90-023 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens needs the string to split.
- **THEN** the system satisfies: require on `forTokens` the attribute `items` of type String, allowing a runtime expression.

### Requirement: require on `forTokens` the attribute `delims` of [LDG-L0-90-024]
ID: SWHJ9-R-1107
Recovered from: LDG-L0-90-024
The system SHALL require on `forTokens` the attribute `delims` of type String, allowing a runtime expression.

#### Scenario: LDG-L0-90-024 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens needs delimiters.
- **THEN** the system satisfies: require on `forTokens` the attribute `delims` of type String, allowing a runtime expression.

### Requirement: accept on `forTokens` an optional integer attribute [LDG-L0-90-025]
ID: SWHJ9-R-1108
Recovered from: LDG-L0-90-025
The system SHALL accept on `forTokens` an optional integer attribute `begin` allowing a runtime expression.

#### Scenario: LDG-L0-90-025 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens has an optional start index.
- **THEN** the system satisfies: accept on `forTokens` an optional integer attribute `begin` allowing a runtime expression.

### Requirement: accept on `forTokens` an optional integer attribute [LDG-L0-90-026]
ID: SWHJ9-R-1109
Recovered from: LDG-L0-90-026
The system SHALL accept on `forTokens` an optional integer attribute `end` allowing a runtime expression.

#### Scenario: LDG-L0-90-026 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens has an optional end index.
- **THEN** the system satisfies: accept on `forTokens` an optional integer attribute `end` allowing a runtime expression.

### Requirement: accept on `forTokens` an optional integer attribute [LDG-L0-90-027]
ID: SWHJ9-R-1110
Recovered from: LDG-L0-90-027
The system SHALL accept on `forTokens` an optional integer attribute `step` allowing a runtime expression.

#### Scenario: LDG-L0-90-027 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens has an optional step.
- **THEN** the system satisfies: accept on `forTokens` an optional integer attribute `step` allowing a runtime expression.

### Requirement: accept on `forTokens` an optional attribute `var` [LDG-L0-90-028]
ID: SWHJ9-R-1111
Recovered from: LDG-L0-90-028
The system SHALL accept on `forTokens` an optional attribute `var` without runtime expression.

#### Scenario: LDG-L0-90-028 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens has an optional token variable name.
- **THEN** the system satisfies: accept on `forTokens` an optional attribute `var` without runtime expression.

### Requirement: accept on `forTokens` an optional attribute `varStatus` [LDG-L0-90-029]
ID: SWHJ9-R-1112
Recovered from: LDG-L0-90-029
The system SHALL accept on `forTokens` an optional attribute `varStatus` without runtime expression.

#### Scenario: LDG-L0-90-029 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forTokens has an optional loop-status variable name.
- **THEN** the system satisfies: accept on `forTokens` an optional attribute `varStatus` without runtime expression.

### Requirement: provide a tag `out` that outputs expression [LDG-L0-90-030]
ID: SWHJ9-R-1113
Recovered from: LDG-L0-90-030
The system SHALL provide a tag `out` that outputs expression values like a JSP expression.

#### Scenario: LDG-L0-90-030 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The out tag prints a value to the page.
- **THEN** the system satisfies: provide a tag `out` that outputs expression values like a JSP expression.

### Requirement: require on `out` the attribute `value`, allowing [LDG-L0-90-031]
ID: SWHJ9-R-1114
Recovered from: LDG-L0-90-031
The system SHALL require on `out` the attribute `value`, allowing a runtime expression.

#### Scenario: LDG-L0-90-031 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** out needs a value.
- **THEN** the system satisfies: require on `out` the attribute `value`, allowing a runtime expression.

### Requirement: accept on `out` an optional attribute `default` [LDG-L0-90-032]
ID: SWHJ9-R-1115
Recovered from: LDG-L0-90-032
The system SHALL accept on `out` an optional attribute `default` allowing a runtime expression.

#### Scenario: LDG-L0-90-032 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** out has an optional default.
- **THEN** the system satisfies: accept on `out` an optional attribute `default` allowing a runtime expression.

### Requirement: accept on `out` an optional attribute `escapeXml` [LDG-L0-90-033]
ID: SWHJ9-R-1116
Recovered from: LDG-L0-90-033
The system SHALL accept on `out` an optional attribute `escapeXml` allowing a runtime expression.

#### Scenario: LDG-L0-90-033 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** out has an optional XML-escape switch.
- **THEN** the system satisfies: accept on `out` an optional attribute `escapeXml` allowing a runtime expression.

### Requirement: the tag `otherwise` as a subtag of [LDG-L0-90-034]
ID: SWHJ9-R-1117
Recovered from: LDG-L0-90-034
GIVEN the tag `otherwise` as a subtag of `choose` WHEN all prior `when` conditions are false THEN the system SHALL run its body.

#### Scenario: LDG-L0-90-034 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** otherwise runs when no when condition matched.
- **THEN** the system satisfies: GIVEN the tag `otherwise` as a subtag of `choose` WHEN all prior `when` conditions are false THEN the system SHALL run its body.

### Requirement: provide a tag `param` that adds a [LDG-L0-90-035]
ID: SWHJ9-R-0242
Recovered from: LDG-L0-90-035
The system SHALL provide a tag `param` that adds a parameter to the URL of the containing `import` tag. WHEN the param tag is declared THEN its body content is JSP.

#### Scenario: LDG-L0-90-035 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param adds a request parameter to the enclosing import's URL.
- **THEN** the system satisfies: provide a tag `param` that adds a parameter to the URL of the containing `import` tag. WHEN the param tag is declared THEN its body content is JSP.

### Requirement: require on `param` the attribute `name`, allowing [LDG-L0-90-036]
ID: SWHJ9-R-1118
Recovered from: LDG-L0-90-036
The system SHALL require on `param` the attribute `name`, allowing a runtime expression.

#### Scenario: LDG-L0-90-036 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param needs a name.
- **THEN** the system satisfies: require on `param` the attribute `name`, allowing a runtime expression.

### Requirement: accept on `param` an optional attribute `value` [LDG-L0-90-037]
ID: SWHJ9-R-1119
Recovered from: LDG-L0-90-037
The system SHALL accept on `param` an optional attribute `value` allowing a runtime expression.

#### Scenario: LDG-L0-90-037 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param has an optional value.
- **THEN** the system satisfies: accept on `param` an optional attribute `value` allowing a runtime expression.

### Requirement: provide a tag `redirect` that redirects to [LDG-L0-90-038]
ID: SWHJ9-R-1120
Recovered from: LDG-L0-90-038
The system SHALL provide a tag `redirect` that redirects to a new URL.

#### Scenario: LDG-L0-90-038 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** redirect sends the browser to another URL.
- **THEN** the system satisfies: provide a tag `redirect` that redirects to a new URL.

### Requirement: accept on `redirect` an optional attribute `var` [LDG-L0-90-039]
ID: SWHJ9-R-1121
Recovered from: LDG-L0-90-039
The system SHALL accept on `redirect` an optional attribute `var` without runtime expression.

#### Scenario: LDG-L0-90-039 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** redirect has an optional variable name.
- **THEN** the system satisfies: accept on `redirect` an optional attribute `var` without runtime expression.

### Requirement: accept on `redirect` an optional attribute `scope` [LDG-L0-90-040]
ID: SWHJ9-R-1122
Recovered from: LDG-L0-90-040
The system SHALL accept on `redirect` an optional attribute `scope` without runtime expression.

#### Scenario: LDG-L0-90-040 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** redirect has an optional scope.
- **THEN** the system satisfies: accept on `redirect` an optional attribute `scope` without runtime expression.

### Requirement: accept on `redirect` an optional attribute `url` [LDG-L0-90-041]
ID: SWHJ9-R-1123
Recovered from: LDG-L0-90-041
The system SHALL accept on `redirect` an optional attribute `url` allowing a runtime expression.

#### Scenario: LDG-L0-90-041 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** redirect has an optional URL.
- **THEN** the system satisfies: accept on `redirect` an optional attribute `url` allowing a runtime expression.

### Requirement: accept on `redirect` an optional attribute `context` [LDG-L0-90-042]
ID: SWHJ9-R-1124
Recovered from: LDG-L0-90-042
The system SHALL accept on `redirect` an optional attribute `context` allowing a runtime expression.

#### Scenario: LDG-L0-90-042 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** redirect has an optional context.
- **THEN** the system satisfies: accept on `redirect` an optional attribute `context` allowing a runtime expression.

### Requirement: provide a tag `remove` that removes a [LDG-L0-90-043]
ID: SWHJ9-R-1125
Recovered from: LDG-L0-90-043
The system SHALL provide a tag `remove` that removes a scoped variable, from a particular scope if specified; its body is empty.

#### Scenario: LDG-L0-90-043 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** remove deletes a page variable.
- **THEN** the system satisfies: provide a tag `remove` that removes a scoped variable, from a particular scope if specified; its body is empty.

### Requirement: require on `remove` the attribute `var`, without [LDG-L0-90-044]
ID: SWHJ9-R-1126
Recovered from: LDG-L0-90-044
The system SHALL require on `remove` the attribute `var`, without runtime expression.

#### Scenario: LDG-L0-90-044 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** remove needs a variable name.
- **THEN** the system satisfies: require on `remove` the attribute `var`, without runtime expression.

### Requirement: accept on `remove` an optional attribute `scope` [LDG-L0-90-045]
ID: SWHJ9-R-1127
Recovered from: LDG-L0-90-045
The system SHALL accept on `remove` an optional attribute `scope` without runtime expression.

#### Scenario: LDG-L0-90-045 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** remove has an optional scope.
- **THEN** the system satisfies: accept on `remove` an optional attribute `scope` without runtime expression.

### Requirement: any page using the library is translated [LDG-L0-90-046]
ID: SWHJ9-R-0243
Recovered from: LDG-L0-90-046
WHEN any page using the library is translated THEN the system SHALL validate the tag library with a core validator providing core validation features for JSTL tags (`Provides core validation features for JSTL tags.`). The system SHALL identify the library by URI `http://java.sun.com/jstl/core_rt`, short name `c_rt`, JSP version `1.2` and library version `1.0`.

#### Scenario: LDG-L0-90-046 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Pages using the core tag library are validated when compiled; the library is identified by its URI, short name and versions.
- **THEN** the system satisfies: WHEN any page using the library is translated THEN the system SHALL validate the tag library with a core validator providing core validation features for JSTL tags (`Provides core validation features for JSTL tags.`). The system SHALL identify the library by URI `http://java.sun.com/jstl/core_rt`, short name `c_rt`, JSP version `1.2` and library version `1.0`.

### Requirement: provide a tag `set` that sets the [LDG-L0-91-001]
ID: SWHJ9-R-1128
Recovered from: LDG-L0-91-001
The system SHALL provide a tag `set` that sets the result of an expression evaluation in a scope, with its body processed as JSP.

#### Scenario: LDG-L0-91-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The set tag stores the result of an expression in a chosen scope; its body is processed as page content.
- **THEN** the system satisfies: provide a tag `set` that sets the result of an expression evaluation in a scope, with its body processed as JSP.

### Requirement: treat the `var` attribute of the set [LDG-L0-91-002]
ID: SWHJ9-R-1129
Recovered from: LDG-L0-91-002
The system SHALL treat the `var` attribute of the set tag as optional and SHALL NOT accept runtime expressions for it.

#### Scenario: LDG-L0-91-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On set, var is optional and takes a fixed value only.
- **THEN** the system satisfies: treat the `var` attribute of the set tag as optional and SHALL NOT accept runtime expressions for it.

### Requirement: treat the `value` attribute of the set [LDG-L0-91-003]
ID: SWHJ9-R-1130
Recovered from: LDG-L0-91-003
The system SHALL treat the `value` attribute of the set tag as optional and SHALL accept runtime expressions for it.

#### Scenario: LDG-L0-91-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On set, value is optional and may be computed at runtime.
- **THEN** the system satisfies: treat the `value` attribute of the set tag as optional and SHALL accept runtime expressions for it.

### Requirement: treat the `target` attribute of the set [LDG-L0-91-004]
ID: SWHJ9-R-1131
Recovered from: LDG-L0-91-004
The system SHALL treat the `target` attribute of the set tag as optional and SHALL accept runtime expressions for it.

#### Scenario: LDG-L0-91-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On set, target is optional and may be computed at runtime.
- **THEN** the system satisfies: treat the `target` attribute of the set tag as optional and SHALL accept runtime expressions for it.

### Requirement: treat the `property` attribute of the set [LDG-L0-91-005]
ID: SWHJ9-R-1132
Recovered from: LDG-L0-91-005
The system SHALL treat the `property` attribute of the set tag as optional and SHALL accept runtime expressions for it.

#### Scenario: LDG-L0-91-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On set, property is optional and may be computed at runtime.
- **THEN** the system satisfies: treat the `property` attribute of the set tag as optional and SHALL accept runtime expressions for it.

### Requirement: treat the `scope` attribute of the set [LDG-L0-91-006]
ID: SWHJ9-R-1133
Recovered from: LDG-L0-91-006
The system SHALL treat the `scope` attribute of the set tag as optional and SHALL NOT accept runtime expressions for it.

#### Scenario: LDG-L0-91-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On set, scope is optional and takes a fixed value only.
- **THEN** the system satisfies: treat the `scope` attribute of the set tag as optional and SHALL NOT accept runtime expressions for it.

### Requirement: provide a tag `url` that creates a [LDG-L0-91-007]
ID: SWHJ9-R-1134
Recovered from: LDG-L0-91-007
The system SHALL provide a tag `url` that creates a URL with optional query parameters, with its body processed as JSP.

#### Scenario: LDG-L0-91-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The url tag builds a URL with optional query parameters; its body is processed as page content.
- **THEN** the system satisfies: provide a tag `url` that creates a URL with optional query parameters, with its body processed as JSP.

### Requirement: treat the `var` attribute of the url [LDG-L0-91-008]
ID: SWHJ9-R-1135
Recovered from: LDG-L0-91-008
The system SHALL treat the `var` attribute of the url tag as optional and SHALL NOT accept runtime expressions for it.

#### Scenario: LDG-L0-91-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On url, var is optional and takes a fixed value only.
- **THEN** the system satisfies: treat the `var` attribute of the url tag as optional and SHALL NOT accept runtime expressions for it.

### Requirement: treat the `scope` attribute of the url [LDG-L0-91-009]
ID: SWHJ9-R-1136
Recovered from: LDG-L0-91-009
The system SHALL treat the `scope` attribute of the url tag as optional and SHALL NOT accept runtime expressions for it.

#### Scenario: LDG-L0-91-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On url, scope is optional and takes a fixed value only.
- **THEN** the system satisfies: treat the `scope` attribute of the url tag as optional and SHALL NOT accept runtime expressions for it.

### Requirement: treat the `value` attribute of the url [LDG-L0-91-010]
ID: SWHJ9-R-1137
Recovered from: LDG-L0-91-010
The system SHALL treat the `value` attribute of the url tag as optional and SHALL accept runtime expressions for it.

#### Scenario: LDG-L0-91-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On url, value is optional and may be computed at runtime.
- **THEN** the system satisfies: treat the `value` attribute of the url tag as optional and SHALL accept runtime expressions for it.

### Requirement: treat the `context` attribute of the url [LDG-L0-91-011]
ID: SWHJ9-R-1138
Recovered from: LDG-L0-91-011
The system SHALL treat the `context` attribute of the url tag as optional and SHALL accept runtime expressions for it.

#### Scenario: LDG-L0-91-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On url, context is optional and may be computed at runtime.
- **THEN** the system satisfies: treat the `context` attribute of the url tag as optional and SHALL accept runtime expressions for it.

### Requirement: provide a tag `when` as a subtag [LDG-L0-91-012]
ID: SWHJ9-R-2854
Recovered from: LDG-L0-91-012
The system SHALL provide a tag `when` as a subtag of choose that includes its body, processed as JSP, WHEN its condition evaluates to `true`. The system SHALL implement the when tag with the standard WhenTag handler and JSP body content.

#### Scenario: LDG-L0-91-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The when tag, used inside a choose, shows its content only when its condition is true.
- **THEN** the system satisfies: provide a tag `when` as a subtag of choose that includes its body, processed as JSP, WHEN its condition evaluates to `true`. The system SHALL implement the when tag with the standard WhenTag handler and JSP body content.

### Requirement: treat the `test` attribute of the when [LDG-L0-91-013]
ID: SWHJ9-R-1139
Recovered from: LDG-L0-91-013
The system SHALL treat the `test` attribute of the when tag as required, of type `boolean`, and SHALL accept runtime expressions for it.

#### Scenario: LDG-L0-91-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On when, test is mandatory, is true/false, and may be computed at runtime.
- **THEN** the system satisfies: treat the `test` attribute of the when tag as required, of type `boolean`, and SHALL accept runtime expressions for it.

### Requirement: provide a tag `set` that sets the [LDG-L0-93-001]
ID: SWHJ9-R-1140
Recovered from: LDG-L0-93-001
The system SHALL provide a tag `set` that sets the result of an expression evaluation in a scope, with a body interpreted as JSP.

#### Scenario: LDG-L0-93-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The set tag stores the result of an expression in a scope; its body is JSP.
- **THEN** the system satisfies: provide a tag `set` that sets the result of an expression evaluation in a scope, with a body interpreted as JSP.

### Requirement: accept on tag `set` the optional attributes [LDG-L0-93-002]
ID: SWHJ9-R-1141
Recovered from: LDG-L0-93-002
The system SHALL accept on tag `set` the optional attributes `var`, `value`, `target`, `property` and `scope`, none of them required and none accepting runtime expressions.

#### Scenario: LDG-L0-93-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The set tag takes optional attributes var, value, target, property and scope; none is mandatory and none accepts runtime expressions.
- **THEN** the system satisfies: accept on tag `set` the optional attributes `var`, `value`, `target`, `property` and `scope`, none of them required and none accepting runtime expressions.

### Requirement: provide a tag `url` that prints or [LDG-L0-93-003]
ID: SWHJ9-R-1142
Recovered from: LDG-L0-93-003
The system SHALL provide a tag `url` that prints or exposes a URL with optional query parameters supplied via c:param, with a body interpreted as JSP.

#### Scenario: LDG-L0-93-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The url tag prints or exposes a URL, optionally with query parameters; its body is JSP.
- **THEN** the system satisfies: provide a tag `url` that prints or exposes a URL with optional query parameters supplied via c:param, with a body interpreted as JSP.

### Requirement: accept on tag `url` the optional attributes [LDG-L0-93-004]
ID: SWHJ9-R-1143
Recovered from: LDG-L0-93-004
The system SHALL accept on tag `url` the optional attributes `var`, `scope`, `value` and `context`, none of them required and none accepting runtime expressions.

#### Scenario: LDG-L0-93-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The url tag takes optional attributes var, scope, value and context; none is mandatory and none accepts runtime expressions.
- **THEN** the system satisfies: accept on tag `url` the optional attributes `var`, `scope`, `value` and `context`, none of them required and none accepting runtime expressions.

### Requirement: tag `when` is used as a subtag [LDG-L0-93-005]
ID: SWHJ9-R-1144
Recovered from: LDG-L0-93-005
GIVEN tag `when` is used as a subtag of choose, WHEN its condition evaluates to `true` THEN the system SHALL include its body, which is interpreted as JSP.

#### Scenario: LDG-L0-93-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Inside a choose, a when block shows its content only if its condition is true.
- **THEN** the system satisfies: GIVEN tag `when` is used as a subtag of choose, WHEN its condition evaluates to `true` THEN the system SHALL include its body, which is interpreted as JSP.

### Requirement: require attribute `test` on tag `when`, and [LDG-L0-93-006]
ID: SWHJ9-R-1145
Recovered from: LDG-L0-93-006
The system SHALL require attribute `test` on tag `when`, and the attribute SHALL NOT accept runtime expressions.

#### Scenario: LDG-L0-93-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The when tag must have a test attribute, which cannot be a runtime expression.
- **THEN** the system satisfies: require attribute `test` on tag `when`, and the attribute SHALL NOT accept runtime expressions.

### Requirement: provide a tag `requestEncoding` that sets the [LDG-L0-94-001]
ID: SWHJ9-R-1146
Recovered from: LDG-L0-94-001
The system SHALL provide a tag `requestEncoding` that sets the request character encoding, with body content `empty`.

#### Scenario: LDG-L0-94-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag sets the character encoding of the request and takes no body.
- **THEN** the system satisfies: provide a tag `requestEncoding` that sets the request character encoding, with body content `empty`.

### Requirement: treat attribute `value` of tag `requestEncoding` as [LDG-L0-94-002]
ID: SWHJ9-R-1147
Recovered from: LDG-L0-94-002
The system SHALL treat attribute `value` of tag `requestEncoding` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The value attribute of requestEncoding is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `value` of tag `requestEncoding` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: provide a tag `setLocale` that stores the [LDG-L0-94-003]
ID: SWHJ9-R-1148
Recovered from: LDG-L0-94-003
The system SHALL provide a tag `setLocale` that stores the given locale in the locale configuration variable, with body content `empty`.

#### Scenario: LDG-L0-94-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag stores the given locale in the locale configuration setting and takes no body.
- **THEN** the system satisfies: provide a tag `setLocale` that stores the given locale in the locale configuration variable, with body content `empty`.

### Requirement: treat attribute `value` of tag `setLocale` as [LDG-L0-94-004]
ID: SWHJ9-R-1149
Recovered from: LDG-L0-94-004
The system SHALL treat attribute `value` of tag `setLocale` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setLocale requires a value, which may be computed at runtime.
- **THEN** the system satisfies: treat attribute `value` of tag `setLocale` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `variant` of tag `setLocale` as [LDG-L0-94-005]
ID: SWHJ9-R-1150
Recovered from: LDG-L0-94-005
The system SHALL treat attribute `variant` of tag `setLocale` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setLocale's variant is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `variant` of tag `setLocale` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `scope` of tag `setLocale` as [LDG-L0-94-006]
ID: SWHJ9-R-1151
Recovered from: LDG-L0-94-006
The system SHALL treat attribute `scope` of tag `setLocale` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setLocale's scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `scope` of tag `setLocale` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: provide a tag `timeZone` that specifies the [LDG-L0-94-007]
ID: SWHJ9-R-1152
Recovered from: LDG-L0-94-007
The system SHALL provide a tag `timeZone` that specifies the time zone for nested formatting and parsing actions, with body content `JSP`.

#### Scenario: LDG-L0-94-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag sets the time zone for the formatting and parsing actions nested in it.
- **THEN** the system satisfies: provide a tag `timeZone` that specifies the time zone for nested formatting and parsing actions, with body content `JSP`.

### Requirement: treat attribute `value` of tag `timeZone` as [LDG-L0-94-008]
ID: SWHJ9-R-1153
Recovered from: LDG-L0-94-008
The system SHALL treat attribute `value` of tag `timeZone` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** timeZone requires a value, which may be computed at runtime.
- **THEN** the system satisfies: treat attribute `value` of tag `timeZone` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: provide a tag `setTimeZone` that stores the [LDG-L0-94-009]
ID: SWHJ9-R-1154
Recovered from: LDG-L0-94-009
The system SHALL provide a tag `setTimeZone` that stores the given time zone in the time zone configuration variable, with body content `empty`.

#### Scenario: LDG-L0-94-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag stores the given time zone in the time zone configuration setting and takes no body.
- **THEN** the system satisfies: provide a tag `setTimeZone` that stores the given time zone in the time zone configuration variable, with body content `empty`.

### Requirement: treat attribute `value` of tag `setTimeZone` as [LDG-L0-94-010]
ID: SWHJ9-R-1155
Recovered from: LDG-L0-94-010
The system SHALL treat attribute `value` of tag `setTimeZone` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setTimeZone requires a value, which may be computed at runtime.
- **THEN** the system satisfies: treat attribute `value` of tag `setTimeZone` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `var` of tag `setTimeZone` as [LDG-L0-94-011]
ID: SWHJ9-R-1156
Recovered from: LDG-L0-94-011
The system SHALL treat attribute `var` of tag `setTimeZone` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setTimeZone's var is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `var` of tag `setTimeZone` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: treat attribute `scope` of tag `setTimeZone` as [LDG-L0-94-012]
ID: SWHJ9-R-1157
Recovered from: LDG-L0-94-012
The system SHALL treat attribute `scope` of tag `setTimeZone` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setTimeZone's scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `scope` of tag `setTimeZone` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: provide a tag `bundle` that loads a [LDG-L0-94-013]
ID: SWHJ9-R-1158
Recovered from: LDG-L0-94-013
The system SHALL provide a tag `bundle` that loads a resource bundle for its tag body, with body content `JSP`.

#### Scenario: LDG-L0-94-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag loads a resource bundle for the content inside it.
- **THEN** the system satisfies: provide a tag `bundle` that loads a resource bundle for its tag body, with body content `JSP`.

### Requirement: treat attribute `basename` of tag `bundle` as [LDG-L0-94-014]
ID: SWHJ9-R-1159
Recovered from: LDG-L0-94-014
The system SHALL treat attribute `basename` of tag `bundle` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** bundle requires a basename, which may be computed at runtime.
- **THEN** the system satisfies: treat attribute `basename` of tag `bundle` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `prefix` of tag `bundle` as [LDG-L0-94-015]
ID: SWHJ9-R-1160
Recovered from: LDG-L0-94-015
The system SHALL treat attribute `prefix` of tag `bundle` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** bundle's prefix is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `prefix` of tag `bundle` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: provide a tag `setBundle` that loads a [LDG-L0-94-016]
ID: SWHJ9-R-1161
Recovered from: LDG-L0-94-016
The system SHALL provide a tag `setBundle` that loads a resource bundle and stores it in the named scoped variable or the bundle configuration variable, with body content `empty`.

#### Scenario: LDG-L0-94-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag loads a resource bundle and stores it in a named variable or the bundle configuration setting; it takes no body.
- **THEN** the system satisfies: provide a tag `setBundle` that loads a resource bundle and stores it in the named scoped variable or the bundle configuration variable, with body content `empty`.

### Requirement: treat attribute `basename` of tag `setBundle` as [LDG-L0-94-017]
ID: SWHJ9-R-1162
Recovered from: LDG-L0-94-017
The system SHALL treat attribute `basename` of tag `setBundle` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setBundle requires a basename, which may be computed at runtime.
- **THEN** the system satisfies: treat attribute `basename` of tag `setBundle` as required (`required=true`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `var` of tag `setBundle` as [LDG-L0-94-018]
ID: SWHJ9-R-1163
Recovered from: LDG-L0-94-018
The system SHALL treat attribute `var` of tag `setBundle` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setBundle's var is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `var` of tag `setBundle` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: treat attribute `scope` of tag `setBundle` as [LDG-L0-94-019]
ID: SWHJ9-R-1164
Recovered from: LDG-L0-94-019
The system SHALL treat attribute `scope` of tag `setBundle` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-019 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setBundle's scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `scope` of tag `setBundle` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: provide a tag `message` that maps a [LDG-L0-94-020]
ID: SWHJ9-R-1165
Recovered from: LDG-L0-94-020
The system SHALL provide a tag `message` that maps a key to a localized message and performs parametric replacement, with body content `JSP`.

#### Scenario: LDG-L0-94-020 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag looks up a localized message by key and substitutes parameters into it.
- **THEN** the system satisfies: provide a tag `message` that maps a key to a localized message and performs parametric replacement, with body content `JSP`.

### Requirement: treat attribute `key` of tag `message` as [LDG-L0-94-021]
ID: SWHJ9-R-1166
Recovered from: LDG-L0-94-021
The system SHALL treat attribute `key` of tag `message` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-021 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message's key is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `key` of tag `message` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `bundle` of tag `message` as [LDG-L0-94-022]
ID: SWHJ9-R-1167
Recovered from: LDG-L0-94-022
The system SHALL treat attribute `bundle` of tag `message` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-022 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message's bundle is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `bundle` of tag `message` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `var` of tag `message` as [LDG-L0-94-023]
ID: SWHJ9-R-1168
Recovered from: LDG-L0-94-023
The system SHALL treat attribute `var` of tag `message` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-023 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message's var is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `var` of tag `message` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: treat attribute `scope` of tag `message` as [LDG-L0-94-024]
ID: SWHJ9-R-1169
Recovered from: LDG-L0-94-024
The system SHALL treat attribute `scope` of tag `message` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-024 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message's scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `scope` of tag `message` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: provide a tag `param` that supplies an [LDG-L0-94-025]
ID: SWHJ9-R-1170
Recovered from: LDG-L0-94-025
The system SHALL provide a tag `param` that supplies an argument for parametric replacement to a containing `message` tag, with body content `JSP`.

#### Scenario: LDG-L0-94-025 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag passes an argument to the message tag that contains it.
- **THEN** the system satisfies: provide a tag `param` that supplies an argument for parametric replacement to a containing `message` tag, with body content `JSP`.

### Requirement: treat attribute `value` of tag `param` as [LDG-L0-94-026]
ID: SWHJ9-R-1171
Recovered from: LDG-L0-94-026
The system SHALL treat attribute `value` of tag `param` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-026 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param's value is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `value` of tag `param` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: provide a tag `formatNumber` that formats a [LDG-L0-94-027]
ID: SWHJ9-R-1172
Recovered from: LDG-L0-94-027
The system SHALL provide a tag `formatNumber` that formats a numeric value as a number, currency, or percentage, with body content `JSP`.

#### Scenario: LDG-L0-94-027 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag formats a number as a plain number, a currency amount or a percentage.
- **THEN** the system satisfies: provide a tag `formatNumber` that formats a numeric value as a number, currency, or percentage, with body content `JSP`.

### Requirement: treat attribute `value` of tag `formatNumber` as [LDG-L0-94-028]
ID: SWHJ9-R-1173
Recovered from: LDG-L0-94-028
The system SHALL treat attribute `value` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-028 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's value is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `value` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `type` of tag `formatNumber` as [LDG-L0-94-029]
ID: SWHJ9-R-1174
Recovered from: LDG-L0-94-029
The system SHALL treat attribute `type` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-029 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's type is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `type` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `pattern` of tag `formatNumber` as [LDG-L0-94-030]
ID: SWHJ9-R-1175
Recovered from: LDG-L0-94-030
The system SHALL treat attribute `pattern` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-030 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's pattern is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `pattern` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `currencyCode` of tag `formatNumber` as [LDG-L0-94-031]
ID: SWHJ9-R-1176
Recovered from: LDG-L0-94-031
The system SHALL treat attribute `currencyCode` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-031 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's currencyCode is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `currencyCode` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `currencySymbol` of tag `formatNumber` as [LDG-L0-94-032]
ID: SWHJ9-R-1177
Recovered from: LDG-L0-94-032
The system SHALL treat attribute `currencySymbol` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-032 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's currencySymbol is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `currencySymbol` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `groupingUsed` of tag `formatNumber` as [LDG-L0-94-033]
ID: SWHJ9-R-1178
Recovered from: LDG-L0-94-033
The system SHALL treat attribute `groupingUsed` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-033 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's groupingUsed is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `groupingUsed` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `maxIntegerDigits` of tag `formatNumber` as [LDG-L0-94-034]
ID: SWHJ9-R-1179
Recovered from: LDG-L0-94-034
The system SHALL treat attribute `maxIntegerDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-034 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's maxIntegerDigits is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `maxIntegerDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `minIntegerDigits` of tag `formatNumber` as [LDG-L0-94-035]
ID: SWHJ9-R-1180
Recovered from: LDG-L0-94-035
The system SHALL treat attribute `minIntegerDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-035 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's minIntegerDigits is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `minIntegerDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `maxFractionDigits` of tag `formatNumber` as [LDG-L0-94-036]
ID: SWHJ9-R-1181
Recovered from: LDG-L0-94-036
The system SHALL treat attribute `maxFractionDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-036 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's maxFractionDigits is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `maxFractionDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `minFractionDigits` of tag `formatNumber` as [LDG-L0-94-037]
ID: SWHJ9-R-1182
Recovered from: LDG-L0-94-037
The system SHALL treat attribute `minFractionDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-037 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's minFractionDigits is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `minFractionDigits` of tag `formatNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `var` of tag `formatNumber` as [LDG-L0-94-038]
ID: SWHJ9-R-1183
Recovered from: LDG-L0-94-038
The system SHALL treat attribute `var` of tag `formatNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-038 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's var is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `var` of tag `formatNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: treat attribute `scope` of tag `formatNumber` as [LDG-L0-94-039]
ID: SWHJ9-R-1184
Recovered from: LDG-L0-94-039
The system SHALL treat attribute `scope` of tag `formatNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-039 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber's scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `scope` of tag `formatNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: provide a tag `parseNumber` that parses the [LDG-L0-94-040]
ID: SWHJ9-R-1185
Recovered from: LDG-L0-94-040
The system SHALL provide a tag `parseNumber` that parses the string representation of a number, currency, or percentage, with body content `JSP`.

#### Scenario: LDG-L0-94-040 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag parses text into a number, currency amount or percentage.
- **THEN** the system satisfies: provide a tag `parseNumber` that parses the string representation of a number, currency, or percentage, with body content `JSP`.

### Requirement: treat attribute `value` of tag `parseNumber` as [LDG-L0-94-041]
ID: SWHJ9-R-1186
Recovered from: LDG-L0-94-041
The system SHALL treat attribute `value` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-041 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber's value is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `value` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `type` of tag `parseNumber` as [LDG-L0-94-042]
ID: SWHJ9-R-1187
Recovered from: LDG-L0-94-042
The system SHALL treat attribute `type` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-042 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber's type is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `type` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `pattern` of tag `parseNumber` as [LDG-L0-94-043]
ID: SWHJ9-R-1188
Recovered from: LDG-L0-94-043
The system SHALL treat attribute `pattern` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-043 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber's pattern is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `pattern` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `parseLocale` of tag `parseNumber` as [LDG-L0-94-044]
ID: SWHJ9-R-1189
Recovered from: LDG-L0-94-044
The system SHALL treat attribute `parseLocale` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-044 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber's parseLocale is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `parseLocale` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `integerOnly` of tag `parseNumber` as [LDG-L0-94-045]
ID: SWHJ9-R-1190
Recovered from: LDG-L0-94-045
The system SHALL treat attribute `integerOnly` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

#### Scenario: LDG-L0-94-045 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber's integerOnly is optional and may be computed at runtime.
- **THEN** the system satisfies: treat attribute `integerOnly` of tag `parseNumber` as optional (`required=false`) and accept runtime expressions (`rtexprvalue=true`).

### Requirement: treat attribute `var` of tag `parseNumber` as [LDG-L0-94-046]
ID: SWHJ9-R-1191
Recovered from: LDG-L0-94-046
The system SHALL treat attribute `var` of tag `parseNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-046 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber's var is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `var` of tag `parseNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: treat attribute `scope` of tag `parseNumber` as [LDG-L0-94-047]
ID: SWHJ9-R-1192
Recovered from: LDG-L0-94-047
The system SHALL treat attribute `scope` of tag `parseNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

#### Scenario: LDG-L0-94-047 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber's scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat attribute `scope` of tag `parseNumber` as optional (`required=false`) and not a runtime expression (`rtexprvalue=false`).

### Requirement: expose the formatting tag library with uri [LDG-L0-94-048]
ID: SWHJ9-R-0244
Recovered from: LDG-L0-94-048
The system SHALL expose the formatting tag library with uri `http://java.sun.com/jstl/fmt_rt` and short name `fmt_rt`, validated by a JSTL tag library validator. GIVEN the library descriptor declares versions, WHEN it is loaded, THEN the tag library version SHALL be `1.0`, the required JSP version SHALL be `1.2` and the display name SHALL be `JSTL fmt RT`. GIVEN the library is loaded, WHEN JSP translation validates pages, THEN validation SHALL be performed by `org.apache.taglibs.standard.tlv.JstlFmtTLV`.

#### Scenario: LDG-L0-94-048 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The runtime-expression formatting tag library is identified by a fixed address and short name, is version 1.0 for JSP 1.2, is named 'JSTL fmt RT', and its pages are checked by a standard validator at translation time.
- **THEN** the system satisfies: expose the formatting tag library with uri `http://java.sun.com/jstl/fmt_rt` and short name `fmt_rt`, validated by a JSTL tag library validator. GIVEN the library descriptor declares versions, WHEN it is loaded, THEN the tag library version SHALL be `1.0`, the required JSP version SHALL be `1.2` and the display name SHALL be `JSTL fmt RT`. GIVEN the library is loaded, WHEN JSP translation validates pages, THEN validation SHALL be performed by `org.apache.taglibs.standard.tlv.JstlFmtTLV`.

### Requirement: provide a date-formatting tag `formatDate` that formats [LDG-L0-95-001]
ID: SWHJ9-R-2855
Recovered from: LDG-L0-95-001
The system SHALL provide a date-formatting tag `formatDate` that formats a date and/or time using supplied styles and pattern, with an `empty` body, implemented by the runtime-expression handler `org.apache.taglibs.standard.tag.rt.fmt.FormatDateTag`.

#### Scenario: LDG-L0-95-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The formatDate tag formats a date and/or time using given styles and pattern and takes no body content.
- **THEN** the system satisfies: provide a date-formatting tag `formatDate` that formats a date and/or time using supplied styles and pattern, with an `empty` body, implemented by the runtime-expression handler `org.apache.taglibs.standard.tag.rt.fmt.FormatDateTag`.

### Requirement: require the `value` attribute of `formatDate` and [LDG-L0-95-002]
ID: SWHJ9-R-1193
Recovered from: LDG-L0-95-002
The system SHALL require the `value` attribute of `formatDate` and accept runtime expressions for it.

#### Scenario: LDG-L0-95-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate must be given a value; it can be computed at runtime.
- **THEN** the system satisfies: require the `value` attribute of `formatDate` and accept runtime expressions for it.

### Requirement: treat the `type` attribute of `formatDate` as [LDG-L0-95-003]
ID: SWHJ9-R-1194
Recovered from: LDG-L0-95-003
The system SHALL treat the `type` attribute of `formatDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate type is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `type` attribute of `formatDate` as optional and accept runtime expressions for it.

### Requirement: treat the `dateStyle` attribute of `formatDate` as [LDG-L0-95-004]
ID: SWHJ9-R-1195
Recovered from: LDG-L0-95-004
The system SHALL treat the `dateStyle` attribute of `formatDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate dateStyle is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `dateStyle` attribute of `formatDate` as optional and accept runtime expressions for it.

### Requirement: treat the `timeStyle` attribute of `formatDate` as [LDG-L0-95-005]
ID: SWHJ9-R-1196
Recovered from: LDG-L0-95-005
The system SHALL treat the `timeStyle` attribute of `formatDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate timeStyle is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `timeStyle` attribute of `formatDate` as optional and accept runtime expressions for it.

### Requirement: treat the `pattern` attribute of `formatDate` as [LDG-L0-95-006]
ID: SWHJ9-R-1197
Recovered from: LDG-L0-95-006
The system SHALL treat the `pattern` attribute of `formatDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate pattern is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `pattern` attribute of `formatDate` as optional and accept runtime expressions for it.

### Requirement: treat the `timeZone` attribute of `formatDate` as [LDG-L0-95-007]
ID: SWHJ9-R-1198
Recovered from: LDG-L0-95-007
The system SHALL treat the `timeZone` attribute of `formatDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate timeZone is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `timeZone` attribute of `formatDate` as optional and accept runtime expressions for it.

### Requirement: treat the `var` attribute of `formatDate` as [LDG-L0-95-008]
ID: SWHJ9-R-1199
Recovered from: LDG-L0-95-008
The system SHALL treat the `var` attribute of `formatDate` as optional and not accept runtime expressions for it.

#### Scenario: LDG-L0-95-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate var is optional and must be a fixed value.
- **THEN** the system satisfies: treat the `var` attribute of `formatDate` as optional and not accept runtime expressions for it.

### Requirement: treat the `scope` attribute of `formatDate` as [LDG-L0-95-009]
ID: SWHJ9-R-1200
Recovered from: LDG-L0-95-009
The system SHALL treat the `scope` attribute of `formatDate` as optional and not accept runtime expressions for it.

#### Scenario: LDG-L0-95-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat the `scope` attribute of `formatDate` as optional and not accept runtime expressions for it.

### Requirement: provide a tag `parseDate` that parses the [LDG-L0-95-010]
ID: SWHJ9-R-2856
Recovered from: LDG-L0-95-010
The system SHALL provide a tag `parseDate` that parses the string representation of a date and/or time, with body content `JSP`, implemented by the runtime-expression handler `org.apache.taglibs.standard.tag.rt.fmt.ParseDateTag`.

#### Scenario: LDG-L0-95-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The parseDate tag parses a date and/or time from text and allows body content.
- **THEN** the system satisfies: provide a tag `parseDate` that parses the string representation of a date and/or time, with body content `JSP`, implemented by the runtime-expression handler `org.apache.taglibs.standard.tag.rt.fmt.ParseDateTag`.

### Requirement: treat the `value` attribute of `parseDate` as [LDG-L0-95-011]
ID: SWHJ9-R-1201
Recovered from: LDG-L0-95-011
The system SHALL treat the `value` attribute of `parseDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate value is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `value` attribute of `parseDate` as optional and accept runtime expressions for it.

### Requirement: treat the `type` attribute of `parseDate` as [LDG-L0-95-012]
ID: SWHJ9-R-1202
Recovered from: LDG-L0-95-012
The system SHALL treat the `type` attribute of `parseDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate type is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `type` attribute of `parseDate` as optional and accept runtime expressions for it.

### Requirement: treat the `dateStyle` attribute of `parseDate` as [LDG-L0-95-013]
ID: SWHJ9-R-1203
Recovered from: LDG-L0-95-013
The system SHALL treat the `dateStyle` attribute of `parseDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate dateStyle is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `dateStyle` attribute of `parseDate` as optional and accept runtime expressions for it.

### Requirement: treat the `timeStyle` attribute of `parseDate` as [LDG-L0-95-014]
ID: SWHJ9-R-1204
Recovered from: LDG-L0-95-014
The system SHALL treat the `timeStyle` attribute of `parseDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate timeStyle is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `timeStyle` attribute of `parseDate` as optional and accept runtime expressions for it.

### Requirement: treat the `pattern` attribute of `parseDate` as [LDG-L0-95-015]
ID: SWHJ9-R-1205
Recovered from: LDG-L0-95-015
The system SHALL treat the `pattern` attribute of `parseDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate pattern is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `pattern` attribute of `parseDate` as optional and accept runtime expressions for it.

### Requirement: treat the `timeZone` attribute of `parseDate` as [LDG-L0-95-016]
ID: SWHJ9-R-1206
Recovered from: LDG-L0-95-016
The system SHALL treat the `timeZone` attribute of `parseDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate timeZone is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `timeZone` attribute of `parseDate` as optional and accept runtime expressions for it.

### Requirement: treat the `parseLocale` attribute of `parseDate` as [LDG-L0-95-017]
ID: SWHJ9-R-1207
Recovered from: LDG-L0-95-017
The system SHALL treat the `parseLocale` attribute of `parseDate` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-95-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate parseLocale is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `parseLocale` attribute of `parseDate` as optional and accept runtime expressions for it.

### Requirement: treat the `var` attribute of `parseDate` as [LDG-L0-95-018]
ID: SWHJ9-R-1208
Recovered from: LDG-L0-95-018
The system SHALL treat the `var` attribute of `parseDate` as optional and not accept runtime expressions for it.

#### Scenario: LDG-L0-95-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate var is optional and must be a fixed value.
- **THEN** the system satisfies: treat the `var` attribute of `parseDate` as optional and not accept runtime expressions for it.

### Requirement: treat the `scope` attribute of `parseDate` as [LDG-L0-95-019]
ID: SWHJ9-R-1209
Recovered from: LDG-L0-95-019
The system SHALL treat the `scope` attribute of `parseDate` as optional and not accept runtime expressions for it.

#### Scenario: LDG-L0-95-019 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseDate scope is optional and must be a fixed value.
- **THEN** the system satisfies: treat the `scope` attribute of `parseDate` as optional and not accept runtime expressions for it.

### Requirement: provide a tag `requestEncoding` that sets the [LDG-L0-96-001]
ID: SWHJ9-R-0245
Recovered from: LDG-L0-96-001
The system SHALL provide a tag `requestEncoding` that sets the request character encoding, with an `empty` body. GIVEN any attribute of the tag library WHEN it is declared THEN it SHALL be declared with `rtexprvalue` `false`, so no attribute accepts a scriptlet runtime expression, separately from the validator list of expression attributes.

#### Scenario: LDG-L0-96-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The request-encoding tag sets the request character encoding and has no body. No attribute accepts scriptlet expressions.
- **THEN** the system satisfies: provide a tag `requestEncoding` that sets the request character encoding, with an `empty` body. GIVEN any attribute of the tag library WHEN it is declared THEN it SHALL be declared with `rtexprvalue` `false`, so no attribute accepts a scriptlet runtime expression, separately from the validator list of expression attributes.

### Requirement: treat attribute `value` of `requestEncoding` as optional. [LDG-L0-96-002]
ID: SWHJ9-R-0246
Recovered from: LDG-L0-96-002
The system SHALL treat attribute `value` of `requestEncoding` as optional. GIVEN `rtexprvalue` is `false` WHEN `requestEncoding:value` is listed in the validator's expression attributes THEN it SHALL accept expression-language expressions.

#### Scenario: LDG-L0-96-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The value attribute of requestEncoding is optional and accepts expression-language expressions.
- **THEN** the system satisfies: treat attribute `value` of `requestEncoding` as optional. GIVEN `rtexprvalue` is `false` WHEN `requestEncoding:value` is listed in the validator's expression attributes THEN it SHALL accept expression-language expressions.

### Requirement: provide a tag `setLocale` that stores the [LDG-L0-96-003]
ID: SWHJ9-R-2857
Recovered from: LDG-L0-96-003
The system SHALL provide a tag `setLocale` that stores the given locale in the locale configuration variable, with an `empty` body. GIVEN attributes `scope` (of setLocale, setTimeZone, setBundle, message, formatNumber, parseNumber), `var` and `type` WHEN the library validates expressions THEN they SHALL NOT be validated as expression attributes and SHALL accept only literal values.

#### Scenario: LDG-L0-96-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setLocale stores the locale and has no body. scope, var and type accept only literal values.
- **THEN** the system satisfies: provide a tag `setLocale` that stores the given locale in the locale configuration variable, with an `empty` body. GIVEN attributes `scope` (of setLocale, setTimeZone, setBundle, message, formatNumber, parseNumber), `var` and `type` WHEN the library validates expressions THEN they SHALL NOT be validated as expression attributes and SHALL accept only literal values.

### Requirement: require attribute `value` of `setLocale`. [LDG-L0-96-004]
ID: SWHJ9-R-1210
Recovered from: LDG-L0-96-004
The system SHALL require attribute `value` of `setLocale`.

#### Scenario: LDG-L0-96-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setLocale requires value.
- **THEN** the system satisfies: require attribute `value` of `setLocale`.

### Requirement: treat attribute `variant` of `setLocale` as optional. [LDG-L0-96-005]
ID: SWHJ9-R-1211
Recovered from: LDG-L0-96-005
The system SHALL treat attribute `variant` of `setLocale` as optional.

#### Scenario: LDG-L0-96-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setLocale variant is optional.
- **THEN** the system satisfies: treat attribute `variant` of `setLocale` as optional.

### Requirement: treat attribute `scope` of `setLocale` as optional. [LDG-L0-96-006]
ID: SWHJ9-R-1212
Recovered from: LDG-L0-96-006
The system SHALL treat attribute `scope` of `setLocale` as optional.

#### Scenario: LDG-L0-96-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setLocale scope is optional.
- **THEN** the system satisfies: treat attribute `scope` of `setLocale` as optional.

### Requirement: provide a tag `timeZone` that specifies the [LDG-L0-96-007]
ID: SWHJ9-R-1213
Recovered from: LDG-L0-96-007
The system SHALL provide a tag `timeZone` that specifies the time zone for nested time formatting and parsing actions, with body content `JSP`.

#### Scenario: LDG-L0-96-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** timeZone sets the time zone for nested actions.
- **THEN** the system satisfies: provide a tag `timeZone` that specifies the time zone for nested time formatting and parsing actions, with body content `JSP`.

### Requirement: require attribute `value` of `timeZone`. [LDG-L0-96-008]
ID: SWHJ9-R-1214
Recovered from: LDG-L0-96-008
The system SHALL require attribute `value` of `timeZone`.

#### Scenario: LDG-L0-96-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** timeZone requires value.
- **THEN** the system satisfies: require attribute `value` of `timeZone`.

### Requirement: provide a tag `setTimeZone` that stores the [LDG-L0-96-009]
ID: SWHJ9-R-1215
Recovered from: LDG-L0-96-009
The system SHALL provide a tag `setTimeZone` that stores the time zone in the time zone configuration variable, with an `empty` body.

#### Scenario: LDG-L0-96-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setTimeZone stores the time zone and has no body.
- **THEN** the system satisfies: provide a tag `setTimeZone` that stores the time zone in the time zone configuration variable, with an `empty` body.

### Requirement: require attribute `value` of `setTimeZone`. [LDG-L0-96-010]
ID: SWHJ9-R-1216
Recovered from: LDG-L0-96-010
The system SHALL require attribute `value` of `setTimeZone`.

#### Scenario: LDG-L0-96-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setTimeZone requires value.
- **THEN** the system satisfies: require attribute `value` of `setTimeZone`.

### Requirement: treat attribute `var` of `setTimeZone` as optional. [LDG-L0-96-011]
ID: SWHJ9-R-1217
Recovered from: LDG-L0-96-011
The system SHALL treat attribute `var` of `setTimeZone` as optional.

#### Scenario: LDG-L0-96-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setTimeZone var is optional.
- **THEN** the system satisfies: treat attribute `var` of `setTimeZone` as optional.

### Requirement: treat attribute `scope` of `setTimeZone` as optional. [LDG-L0-96-012]
ID: SWHJ9-R-1218
Recovered from: LDG-L0-96-012
The system SHALL treat attribute `scope` of `setTimeZone` as optional.

#### Scenario: LDG-L0-96-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setTimeZone scope is optional.
- **THEN** the system satisfies: treat attribute `scope` of `setTimeZone` as optional.

### Requirement: provide a tag `bundle` that loads a [LDG-L0-96-013]
ID: SWHJ9-R-1219
Recovered from: LDG-L0-96-013
The system SHALL provide a tag `bundle` that loads a resource bundle for its body, with body content `JSP`.

#### Scenario: LDG-L0-96-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** bundle loads a resource bundle for its body.
- **THEN** the system satisfies: provide a tag `bundle` that loads a resource bundle for its body, with body content `JSP`.

### Requirement: require attribute `basename` of `bundle`. [LDG-L0-96-014]
ID: SWHJ9-R-1220
Recovered from: LDG-L0-96-014
The system SHALL require attribute `basename` of `bundle`.

#### Scenario: LDG-L0-96-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** bundle requires basename.
- **THEN** the system satisfies: require attribute `basename` of `bundle`.

### Requirement: treat attribute `prefix` of `bundle` as optional. [LDG-L0-96-015]
ID: SWHJ9-R-1221
Recovered from: LDG-L0-96-015
The system SHALL treat attribute `prefix` of `bundle` as optional.

#### Scenario: LDG-L0-96-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** bundle prefix is optional.
- **THEN** the system satisfies: treat attribute `prefix` of `bundle` as optional.

### Requirement: provide a tag `setBundle` that loads a [LDG-L0-96-016]
ID: SWHJ9-R-1222
Recovered from: LDG-L0-96-016
The system SHALL provide a tag `setBundle` that loads a resource bundle and stores it in the named scoped variable or the bundle configuration variable, with an `empty` body.

#### Scenario: LDG-L0-96-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setBundle loads a bundle and stores it in a variable or the configuration variable.
- **THEN** the system satisfies: provide a tag `setBundle` that loads a resource bundle and stores it in the named scoped variable or the bundle configuration variable, with an `empty` body.

### Requirement: require attribute `basename` of `setBundle`. [LDG-L0-96-017]
ID: SWHJ9-R-1223
Recovered from: LDG-L0-96-017
The system SHALL require attribute `basename` of `setBundle`.

#### Scenario: LDG-L0-96-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setBundle requires basename.
- **THEN** the system satisfies: require attribute `basename` of `setBundle`.

### Requirement: treat attribute `var` of `setBundle` as optional. [LDG-L0-96-018]
ID: SWHJ9-R-1224
Recovered from: LDG-L0-96-018
The system SHALL treat attribute `var` of `setBundle` as optional.

#### Scenario: LDG-L0-96-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setBundle var is optional.
- **THEN** the system satisfies: treat attribute `var` of `setBundle` as optional.

### Requirement: treat attribute `scope` of `setBundle` as optional. [LDG-L0-96-019]
ID: SWHJ9-R-1225
Recovered from: LDG-L0-96-019
The system SHALL treat attribute `scope` of `setBundle` as optional.

#### Scenario: LDG-L0-96-019 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** setBundle scope is optional.
- **THEN** the system satisfies: treat attribute `scope` of `setBundle` as optional.

### Requirement: provide a tag `message` that maps a [LDG-L0-96-020]
ID: SWHJ9-R-1226
Recovered from: LDG-L0-96-020
The system SHALL provide a tag `message` that maps a key to a localized message and performs parametric replacement, with body content `JSP`.

#### Scenario: LDG-L0-96-020 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message looks up a localized message and substitutes parameters.
- **THEN** the system satisfies: provide a tag `message` that maps a key to a localized message and performs parametric replacement, with body content `JSP`.

### Requirement: treat attribute `key` of `message` as optional. [LDG-L0-96-021]
ID: SWHJ9-R-1227
Recovered from: LDG-L0-96-021
The system SHALL treat attribute `key` of `message` as optional.

#### Scenario: LDG-L0-96-021 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message key is optional.
- **THEN** the system satisfies: treat attribute `key` of `message` as optional.

### Requirement: treat attribute `bundle` of `message` as optional. [LDG-L0-96-022]
ID: SWHJ9-R-1228
Recovered from: LDG-L0-96-022
The system SHALL treat attribute `bundle` of `message` as optional.

#### Scenario: LDG-L0-96-022 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message bundle is optional.
- **THEN** the system satisfies: treat attribute `bundle` of `message` as optional.

### Requirement: treat attribute `var` of `message` as optional. [LDG-L0-96-023]
ID: SWHJ9-R-1229
Recovered from: LDG-L0-96-023
The system SHALL treat attribute `var` of `message` as optional.

#### Scenario: LDG-L0-96-023 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message var is optional.
- **THEN** the system satisfies: treat attribute `var` of `message` as optional.

### Requirement: treat attribute `scope` of `message` as optional. [LDG-L0-96-024]
ID: SWHJ9-R-1230
Recovered from: LDG-L0-96-024
The system SHALL treat attribute `scope` of `message` as optional.

#### Scenario: LDG-L0-96-024 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** message scope is optional.
- **THEN** the system satisfies: treat attribute `scope` of `message` as optional.

### Requirement: provide a tag `param` that supplies an [LDG-L0-96-025]
ID: SWHJ9-R-1231
Recovered from: LDG-L0-96-025
The system SHALL provide a tag `param` that supplies an argument for parametric replacement to a containing `message` tag, with body content `JSP`.

#### Scenario: LDG-L0-96-025 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param supplies an argument to the enclosing message tag.
- **THEN** the system satisfies: provide a tag `param` that supplies an argument for parametric replacement to a containing `message` tag, with body content `JSP`.

### Requirement: treat attribute `value` of `param` as optional. [LDG-L0-96-026]
ID: SWHJ9-R-1232
Recovered from: LDG-L0-96-026
The system SHALL treat attribute `value` of `param` as optional.

#### Scenario: LDG-L0-96-026 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param value is optional.
- **THEN** the system satisfies: treat attribute `value` of `param` as optional.

### Requirement: provide a tag `formatNumber` that formats a [LDG-L0-96-027]
ID: SWHJ9-R-1233
Recovered from: LDG-L0-96-027
The system SHALL provide a tag `formatNumber` that formats a numeric value as a number, currency, or percentage, with body content `JSP`.

#### Scenario: LDG-L0-96-027 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatNumber formats numbers, currency or percentages.
- **THEN** the system satisfies: provide a tag `formatNumber` that formats a numeric value as a number, currency, or percentage, with body content `JSP`.

### Requirement: treat attributes `value`, `type`, `pattern`, `currencyCode`, `currencySymbol`, [LDG-L0-96-028]
ID: SWHJ9-R-1234
Recovered from: LDG-L0-96-028
The system SHALL treat attributes `value`, `type`, `pattern`, `currencyCode`, `currencySymbol`, `groupingUsed`, `maxIntegerDigits`, `minIntegerDigits`, `maxFractionDigits`, `minFractionDigits`, `var` and `scope` of `formatNumber` as optional.

#### Scenario: LDG-L0-96-028 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** All formatNumber attributes are optional.
- **THEN** the system satisfies: treat attributes `value`, `type`, `pattern`, `currencyCode`, `currencySymbol`, `groupingUsed`, `maxIntegerDigits`, `minIntegerDigits`, `maxFractionDigits`, `minFractionDigits`, `var` and `scope` of `formatNumber` as optional.

### Requirement: provide a tag `parseNumber` that parses the [LDG-L0-96-029]
ID: SWHJ9-R-1235
Recovered from: LDG-L0-96-029
The system SHALL provide a tag `parseNumber` that parses the string representation of a number, currency, or percentage, with body content `JSP`.

#### Scenario: LDG-L0-96-029 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parseNumber parses numbers, currency or percentages from text.
- **THEN** the system satisfies: provide a tag `parseNumber` that parses the string representation of a number, currency, or percentage, with body content `JSP`.

### Requirement: treat attributes `value`, `type`, `pattern`, `parseLocale`, `integerOnly`, [LDG-L0-96-030]
ID: SWHJ9-R-1236
Recovered from: LDG-L0-96-030
The system SHALL treat attributes `value`, `type`, `pattern`, `parseLocale`, `integerOnly`, `var` and `scope` of `parseNumber` as optional.

#### Scenario: LDG-L0-96-030 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** All parseNumber attributes are optional.
- **THEN** the system satisfies: treat attributes `value`, `type`, `pattern`, `parseLocale`, `integerOnly`, `var` and `scope` of `parseNumber` as optional.

### Requirement: the tag library is loaded WHEN its [LDG-L0-96-031]
ID: SWHJ9-R-0247
Recovered from: LDG-L0-96-031
GIVEN the tag library is loaded WHEN its validator runs THEN the system SHALL check the syntax of the expression-accepting attributes: `requestEncoding:value`, `setLocale:value`, `setLocale:variant`, `timeZone:value`, `setTimeZone:value`, `bundle:basename`, `bundle:prefix`, `setBundle:basename`, `message:key`, `message:bundle`, `param:value`, `formatNumber:value/pattern/currencyCode/currencySymbol/groupingUsed/maxIntegerDigits/minIntegerDigits/maxFractionDigits/minFractionDigits`, `parseNumber:value/pattern/parseLocale/integerOnly`, `formatDate:value/pattern/timeZone`, `parseDate:value/pattern/timeZone/parseLocale`.

#### Scenario: LDG-L0-96-031 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On load, the library validator checks the syntax of the listed expression attributes.
- **THEN** the system satisfies: GIVEN the tag library is loaded WHEN its validator runs THEN the system SHALL check the syntax of the expression-accepting attributes: `requestEncoding:value`, `setLocale:value`, `setLocale:variant`, `timeZone:value`, `setTimeZone:value`, `bundle:basename`, `bundle:prefix`, `setBundle:basename`, `message:key`, `message:bundle`, `param:value`, `formatNumber:value/pattern/currencyCode/currencySymbol/groupingUsed/maxIntegerDigits/minIntegerDigits/maxFractionDigits/minFractionDigits`, `parseNumber:value/pattern/parseLocale/integerOnly`, `formatDate:value/pattern/timeZone`, `parseDate:value/pattern/timeZone/parseLocale`.

### Requirement: provide a `formatDate` tag that formats a [LDG-L0-97-001]
ID: SWHJ9-R-1237
Recovered from: LDG-L0-97-001
The system SHALL provide a `formatDate` tag that formats a date and/or time using supplied styles and pattern, and its body SHALL be empty.

#### Scenario: LDG-L0-97-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A date/time formatting tag formats dates and times using given styles and pattern; it takes no body content.
- **THEN** the system satisfies: provide a `formatDate` tag that formats a date and/or time using supplied styles and pattern, and its body SHALL be empty.

### Requirement: require the `value` attribute on `formatDate`; `type`, [LDG-L0-97-002]
ID: SWHJ9-R-2858
Recovered from: LDG-L0-97-002
The system SHALL require the `value` attribute on `formatDate`; `type`, `dateStyle`, `timeStyle`, `pattern`, `timeZone`, `var` and `scope` SHALL be optional. GIVEN any `formatDate` or `parseDate` attribute, WHEN a scripting expression is supplied, THEN the system SHALL NOT accept it (`rtexprvalue=false`).

#### Scenario: LDG-L0-97-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** formatDate needs a value; the other attributes are optional. No formatDate or parseDate attribute can be supplied by a scripting expression.
- **THEN** the system satisfies: require the `value` attribute on `formatDate`; `type`, `dateStyle`, `timeStyle`, `pattern`, `timeZone`, `var` and `scope` SHALL be optional. GIVEN any `formatDate` or `parseDate` attribute, WHEN a scripting expression is supplied, THEN the system SHALL NOT accept it (`rtexprvalue=false`).

### Requirement: provide a `parseDate` tag that parses the [LDG-L0-97-003]
ID: SWHJ9-R-1238
Recovered from: LDG-L0-97-003
The system SHALL provide a `parseDate` tag that parses the string representation of a date and/or time, and its body SHALL be JSP.

#### Scenario: LDG-L0-97-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A date parsing tag turns text into a date/time; its body may contain JSP.
- **THEN** the system satisfies: provide a `parseDate` tag that parses the string representation of a date and/or time, and its body SHALL be JSP.

### Requirement: treat `value`, `type`, `dateStyle`, `timeStyle`, `pattern`, `timeZone`, [LDG-L0-97-004]
ID: SWHJ9-R-1239
Recovered from: LDG-L0-97-004
The system SHALL treat `value`, `type`, `dateStyle`, `timeStyle`, `pattern`, `timeZone`, `parseLocale`, `var` and `scope` of `parseDate` as optional and SHALL NOT accept request-time expressions for them.

#### Scenario: LDG-L0-97-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** All parseDate attributes are optional and cannot be supplied by scripting expressions.
- **THEN** the system satisfies: treat `value`, `type`, `dateStyle`, `timeStyle`, `pattern`, `timeZone`, `parseLocale`, `var` and `scope` of `parseDate` as optional and SHALL NOT accept request-time expressions for them.

### Requirement: provide a placeholder `noop` tag that does [LDG-L0-97-005]
ID: SWHJ9-R-1240
Recovered from: LDG-L0-97-005
The system SHALL provide a placeholder `noop` tag that does nothing (`Does nothing.`) and has an empty body.

#### Scenario: LDG-L0-97-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A placeholder tag exists that does nothing.
- **THEN** the system satisfies: provide a placeholder `noop` tag that does nothing (`Does nothing.`) and has an empty body.

### Requirement: a JSP page imports a taglib, WHEN [LDG-L0-97-006]
ID: SWHJ9-R-0248
Recovered from: LDG-L0-97-006
GIVEN a JSP page imports a taglib, WHEN the page is validated, THEN the system SHALL restrict taglib directives to the permitted URIs `http://java.sun.com/jstl/ea/core`, `http://java.sun.com/jstl/ea/fmt`, `http://java.sun.com/jstl/ea/sql` and `http://java.sun.com/jstl/ea/xml`.

#### Scenario: LDG-L0-97-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Pages may import only the four listed JSTL tag libraries.
- **THEN** the system satisfies: GIVEN a JSP page imports a taglib, WHEN the page is validated, THEN the system SHALL restrict taglib directives to the permitted URIs `http://java.sun.com/jstl/ea/core`, `http://java.sun.com/jstl/ea/fmt`, `http://java.sun.com/jstl/ea/sql` and `http://java.sun.com/jstl/ea/xml`.

### Requirement: provide a placeholder `noop` tag that does [LDG-L0-97-007]
ID: SWHJ9-R-1241
Recovered from: LDG-L0-97-007
The system SHALL provide a placeholder `noop` tag that does nothing (`Does nothing.`) and has an empty body.

#### Scenario: LDG-L0-97-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A placeholder tag exists that does nothing.
- **THEN** the system satisfies: provide a placeholder `noop` tag that does nothing (`Does nothing.`) and has an empty body.

### Requirement: a JSP page is validated, WHEN it [LDG-L0-97-008]
ID: SWHJ9-R-1242
Recovered from: LDG-L0-97-008
GIVEN a JSP page is validated, WHEN it contains declarations, scriptlets or top-level expressions, THEN the system SHALL prohibit them; request-time attribute expressions SHALL be allowed.

#### Scenario: LDG-L0-97-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Script-free pages cannot contain declarations, scriptlets or top-level expressions, but attribute expressions are allowed.
- **THEN** the system satisfies: GIVEN a JSP page is validated, WHEN it contains declarations, scriptlets or top-level expressions, THEN the system SHALL prohibit them; request-time attribute expressions SHALL be allowed.

### Requirement: provide an XML `choose` tag that establishes [LDG-L0-99-001]
ID: SWHJ9-R-0249
Recovered from: LDG-L0-99-001
The system SHALL provide an XML `choose` tag that establishes a context for mutually exclusive conditional operations (`when` / `otherwise`), with JSP body content.

#### Scenario: LDG-L0-99-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The XML choose tag groups mutually exclusive conditions.
- **THEN** the system satisfies: provide an XML `choose` tag that establishes a context for mutually exclusive conditional operations (`when` / `otherwise`), with JSP body content.

### Requirement: provide an XML `out` tag that outputs [LDG-L0-99-002]
ID: SWHJ9-R-0250
Recovered from: LDG-L0-99-002
The system SHALL provide an XML `out` tag that outputs the result of an XPath expression, with an `empty` body.

#### Scenario: LDG-L0-99-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The out tag prints an XPath result and has no body.
- **THEN** the system satisfies: provide an XML `out` tag that outputs the result of an XPath expression, with an `empty` body.

### Requirement: tag `out` is used, THEN the system [LDG-L0-99-003]
ID: SWHJ9-R-0251
Recovered from: LDG-L0-99-003
GIVEN tag `out` is used, THEN the system SHALL require attribute `select` (required `true`, runtime expression `false`).

#### Scenario: LDG-L0-99-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The out tag needs a select attribute, not a runtime expression.
- **THEN** the system satisfies: GIVEN tag `out` is used, THEN the system SHALL require attribute `select` (required `true`, runtime expression `false`).

### Requirement: tag `out` is used, THEN the system [LDG-L0-99-004]
ID: SWHJ9-R-0252
Recovered from: LDG-L0-99-004
GIVEN tag `out` is used, THEN the system SHALL treat attribute `escapeXml` as optional and accept a runtime expression.

#### Scenario: LDG-L0-99-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** escapeXml is optional on out and may be a runtime expression.
- **THEN** the system satisfies: GIVEN tag `out` is used, THEN the system SHALL treat attribute `escapeXml` as optional and accept a runtime expression.

### Requirement: evaluate the JSP body of tag `if` [LDG-L0-99-005]
ID: SWHJ9-R-0253
Recovered from: LDG-L0-99-005
The system SHALL evaluate the JSP body of tag `if` WHEN its XPath expression evaluates to `true` as a boolean; the body content is JSP.

#### Scenario: LDG-L0-99-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The if tag runs its body when the XPath expression is true.
- **THEN** the system satisfies: evaluate the JSP body of tag `if` WHEN its XPath expression evaluates to `true` as a boolean; the body content is JSP.

### Requirement: tag `if` is used, THEN the system [LDG-L0-99-006]
ID: SWHJ9-R-0254
Recovered from: LDG-L0-99-006
GIVEN tag `if` is used, THEN the system SHALL require attribute `select` and not allow a runtime expression.

#### Scenario: LDG-L0-99-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** if requires select, not runtime.
- **THEN** the system satisfies: GIVEN tag `if` is used, THEN the system SHALL require attribute `select` and not allow a runtime expression.

### Requirement: tag `if` is used, THEN attribute `var` [LDG-L0-99-007]
ID: SWHJ9-R-0255
Recovered from: LDG-L0-99-007
GIVEN tag `if` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** if var is optional.
- **THEN** the system satisfies: GIVEN tag `if` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

### Requirement: tag `if` is used, THEN attribute `scope` [LDG-L0-99-008]
ID: SWHJ9-R-0256
Recovered from: LDG-L0-99-008
GIVEN tag `if` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** if scope is optional.
- **THEN** the system satisfies: GIVEN tag `if` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

### Requirement: provide an XML `forEach` tag that iterates [LDG-L0-99-009]
ID: SWHJ9-R-0257
Recovered from: LDG-L0-99-009
The system SHALL provide an XML `forEach` tag that iterates over XML nodes, with JSP body.

#### Scenario: LDG-L0-99-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach loops over XML nodes.
- **THEN** the system satisfies: provide an XML `forEach` tag that iterates over XML nodes, with JSP body.

### Requirement: tag `forEach` is used, THEN attribute `var` [LDG-L0-99-010]
ID: SWHJ9-R-0258
Recovered from: LDG-L0-99-010
GIVEN tag `forEach` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach var is optional.
- **THEN** the system satisfies: GIVEN tag `forEach` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

### Requirement: tag `forEach` is used, THEN attribute `select` [LDG-L0-99-011]
ID: SWHJ9-R-0259
Recovered from: LDG-L0-99-011
GIVEN tag `forEach` is used, THEN attribute `select` SHALL be required and not a runtime expression.

#### Scenario: LDG-L0-99-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** forEach select is required.
- **THEN** the system satisfies: GIVEN tag `forEach` is used, THEN attribute `select` SHALL be required and not a runtime expression.

### Requirement: all prior `when` conditions evaluated to `false`, [LDG-L0-99-012]
ID: SWHJ9-R-0260
Recovered from: LDG-L0-99-012
GIVEN all prior `when` conditions evaluated to `false`, THEN the system SHALL run the body of tag `otherwise`.

#### Scenario: LDG-L0-99-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** otherwise runs when no when matched.
- **THEN** the system satisfies: GIVEN all prior `when` conditions evaluated to `false`, THEN the system SHALL run the body of tag `otherwise`.

### Requirement: tag `param` is inside a transform tag, [LDG-L0-99-013]
ID: SWHJ9-R-0261
Recovered from: LDG-L0-99-013
GIVEN tag `param` is inside a transform tag, THEN the system SHALL add a parameter to the Transformer.

#### Scenario: LDG-L0-99-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param adds a transformer parameter.
- **THEN** the system satisfies: GIVEN tag `param` is inside a transform tag, THEN the system SHALL add a parameter to the Transformer.

### Requirement: tag `param` is used, THEN attribute `name` [LDG-L0-99-014]
ID: SWHJ9-R-0262
Recovered from: LDG-L0-99-014
GIVEN tag `param` is used, THEN attribute `name` SHALL be required and allow a runtime expression.

#### Scenario: LDG-L0-99-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param name required.
- **THEN** the system satisfies: GIVEN tag `param` is used, THEN attribute `name` SHALL be required and allow a runtime expression.

### Requirement: tag `param` is used, THEN attribute `value` [LDG-L0-99-015]
ID: SWHJ9-R-0263
Recovered from: LDG-L0-99-015
GIVEN tag `param` is used, THEN attribute `value` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** param value optional.
- **THEN** the system satisfies: GIVEN tag `param` is used, THEN attribute `value` SHALL be optional and allow a runtime expression.

### Requirement: let tag `parse` parse XML supplied through [LDG-L0-99-016]
ID: SWHJ9-R-0264
Recovered from: LDG-L0-99-016
The system SHALL let tag `parse` parse XML supplied through the `xml` attribute (runtime expression allowed) or the body; the description mentions a 'source' attribute but no attribute named `source` is declared; body content is JSP. The system SHALL check attribute use with the tag extra info class for parse.

#### Scenario: LDG-L0-99-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse reads XML from the xml attribute or body; attribute combinations are validated.
- **THEN** the system satisfies: let tag `parse` parse XML supplied through the `xml` attribute (runtime expression allowed) or the body; the description mentions a 'source' attribute but no attribute named `source` is declared; body content is JSP. The system SHALL check attribute use with the tag extra info class for parse.

### Requirement: tag `parse` is used, THEN attribute `var` [LDG-L0-99-017]
ID: SWHJ9-R-0265
Recovered from: LDG-L0-99-017
GIVEN tag `parse` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse var optional.
- **THEN** the system satisfies: GIVEN tag `parse` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

### Requirement: tag `parse` is used, THEN attribute `varDom` [LDG-L0-99-018]
ID: SWHJ9-R-0266
Recovered from: LDG-L0-99-018
GIVEN tag `parse` is used, THEN attribute `varDom` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse varDom optional.
- **THEN** the system satisfies: GIVEN tag `parse` is used, THEN attribute `varDom` SHALL be optional and not a runtime expression.

### Requirement: tag `parse` is used, THEN attribute `scope` [LDG-L0-99-019]
ID: SWHJ9-R-0267
Recovered from: LDG-L0-99-019
GIVEN tag `parse` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-019 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse scope optional.
- **THEN** the system satisfies: GIVEN tag `parse` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

### Requirement: tag `parse` is used, THEN attribute `scopeDom` [LDG-L0-99-020]
ID: SWHJ9-R-0268
Recovered from: LDG-L0-99-020
GIVEN tag `parse` is used, THEN attribute `scopeDom` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-020 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse scopeDom optional.
- **THEN** the system satisfies: GIVEN tag `parse` is used, THEN attribute `scopeDom` SHALL be optional and not a runtime expression.

### Requirement: tag `parse` is used, THEN attribute `xml` [LDG-L0-99-021]
ID: SWHJ9-R-0269
Recovered from: LDG-L0-99-021
GIVEN tag `parse` is used, THEN attribute `xml` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-021 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse xml optional.
- **THEN** the system satisfies: GIVEN tag `parse` is used, THEN attribute `xml` SHALL be optional and allow a runtime expression.

### Requirement: tag `parse` is used, THEN attribute `systemId` [LDG-L0-99-022]
ID: SWHJ9-R-0270
Recovered from: LDG-L0-99-022
GIVEN tag `parse` is used, THEN attribute `systemId` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-022 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse systemId optional.
- **THEN** the system satisfies: GIVEN tag `parse` is used, THEN attribute `systemId` SHALL be optional and allow a runtime expression.

### Requirement: tag `parse` is used, THEN attribute `filter` [LDG-L0-99-023]
ID: SWHJ9-R-0271
Recovered from: LDG-L0-99-023
GIVEN tag `parse` is used, THEN attribute `filter` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-023 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** parse filter optional.
- **THEN** the system satisfies: GIVEN tag `parse` is used, THEN attribute `filter` SHALL be optional and allow a runtime expression.

### Requirement: provide tag `set` that saves an XPath [LDG-L0-99-024]
ID: SWHJ9-R-0272
Recovered from: LDG-L0-99-024
The system SHALL provide tag `set` that saves an XPath result in a scope, with an `empty` body.

#### Scenario: LDG-L0-99-024 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** set stores an XPath result.
- **THEN** the system satisfies: provide tag `set` that saves an XPath result in a scope, with an `empty` body.

### Requirement: tag `set` is used, THEN attribute `var` [LDG-L0-99-025]
ID: SWHJ9-R-0273
Recovered from: LDG-L0-99-025
GIVEN tag `set` is used, THEN attribute `var` SHALL be required and not a runtime expression.

#### Scenario: LDG-L0-99-025 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** set var required.
- **THEN** the system satisfies: GIVEN tag `set` is used, THEN attribute `var` SHALL be required and not a runtime expression.

### Requirement: tag `set` is used, THEN attribute `select` [LDG-L0-99-026]
ID: SWHJ9-R-0274
Recovered from: LDG-L0-99-026
GIVEN tag `set` is used, THEN attribute `select` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-026 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** set select optional.
- **THEN** the system satisfies: GIVEN tag `set` is used, THEN attribute `select` SHALL be optional and not a runtime expression.

### Requirement: tag `set` is used, THEN attribute `scope` [LDG-L0-99-027]
ID: SWHJ9-R-0275
Recovered from: LDG-L0-99-027
GIVEN tag `set` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-027 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** set scope optional.
- **THEN** the system satisfies: GIVEN tag `set` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

### Requirement: provide tag `transform` that transforms a source [LDG-L0-99-028]
ID: SWHJ9-R-0276
Recovered from: LDG-L0-99-028
The system SHALL provide tag `transform` that transforms a source XML document with an XSLT stylesheet, with JSP body, and SHALL check attribute use with the tag extra info class for transform.

#### Scenario: LDG-L0-99-028 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform applies an XSLT stylesheet to XML; attributes are validated.
- **THEN** the system satisfies: provide tag `transform` that transforms a source XML document with an XSLT stylesheet, with JSP body, and SHALL check attribute use with the tag extra info class for transform.

### Requirement: tag `transform` is used, THEN attribute `var` [LDG-L0-99-029]
ID: SWHJ9-R-0277
Recovered from: LDG-L0-99-029
GIVEN tag `transform` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-029 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform var optional.
- **THEN** the system satisfies: GIVEN tag `transform` is used, THEN attribute `var` SHALL be optional and not a runtime expression.

### Requirement: tag `transform` is used, THEN attribute `scope` [LDG-L0-99-030]
ID: SWHJ9-R-0278
Recovered from: LDG-L0-99-030
GIVEN tag `transform` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

#### Scenario: LDG-L0-99-030 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform scope optional.
- **THEN** the system satisfies: GIVEN tag `transform` is used, THEN attribute `scope` SHALL be optional and not a runtime expression.

### Requirement: tag `transform` is used, THEN attribute `result` [LDG-L0-99-031]
ID: SWHJ9-R-0279
Recovered from: LDG-L0-99-031
GIVEN tag `transform` is used, THEN attribute `result` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-031 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform result optional.
- **THEN** the system satisfies: GIVEN tag `transform` is used, THEN attribute `result` SHALL be optional and allow a runtime expression.

### Requirement: tag `transform` is used, THEN attribute `xml` [LDG-L0-99-032]
ID: SWHJ9-R-0280
Recovered from: LDG-L0-99-032
GIVEN tag `transform` is used, THEN attribute `xml` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-032 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform xml optional.
- **THEN** the system satisfies: GIVEN tag `transform` is used, THEN attribute `xml` SHALL be optional and allow a runtime expression.

### Requirement: tag `transform` is used, THEN attribute `xmlSystemId` [LDG-L0-99-033]
ID: SWHJ9-R-0281
Recovered from: LDG-L0-99-033
GIVEN tag `transform` is used, THEN attribute `xmlSystemId` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-033 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform xmlSystemId optional.
- **THEN** the system satisfies: GIVEN tag `transform` is used, THEN attribute `xmlSystemId` SHALL be optional and allow a runtime expression.

### Requirement: tag `transform` is used, THEN attribute `xslt` [LDG-L0-99-034]
ID: SWHJ9-R-0282
Recovered from: LDG-L0-99-034
GIVEN tag `transform` is used, THEN attribute `xslt` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-034 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform xslt optional.
- **THEN** the system satisfies: GIVEN tag `transform` is used, THEN attribute `xslt` SHALL be optional and allow a runtime expression.

### Requirement: tag `transform` is used, THEN attribute `xsltSystemId` [LDG-L0-99-035]
ID: SWHJ9-R-0283
Recovered from: LDG-L0-99-035
GIVEN tag `transform` is used, THEN attribute `xsltSystemId` SHALL be optional and allow a runtime expression.

#### Scenario: LDG-L0-99-035 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** transform xsltSystemId optional.
- **THEN** the system satisfies: GIVEN tag `transform` is used, THEN attribute `xsltSystemId` SHALL be optional and allow a runtime expression.

### Requirement: its expression evaluates to `true`, THEN tag [LDG-L0-99-036]
ID: SWHJ9-R-0284
Recovered from: LDG-L0-99-036
GIVEN its expression evaluates to `true`, THEN tag `when` (a subtag of choose) SHALL include its body.

#### Scenario: LDG-L0-99-036 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** when includes its body if true.
- **THEN** the system satisfies: GIVEN its expression evaluates to `true`, THEN tag `when` (a subtag of choose) SHALL include its body.

### Requirement: tag `when` is used, THEN attribute `select` [LDG-L0-99-037]
ID: SWHJ9-R-0285
Recovered from: LDG-L0-99-037
GIVEN tag `when` is used, THEN attribute `select` SHALL be required and not a runtime expression.

#### Scenario: LDG-L0-99-037 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** when select required.
- **THEN** the system satisfies: GIVEN tag `when` is used, THEN attribute `select` SHALL be required and not a runtime expression.

### Requirement: any JSP page uses the x_rt tag [LDG-L0-99-038]
ID: SWHJ9-R-0286
Recovered from: LDG-L0-99-038
GIVEN any JSP page uses the x_rt tag library, THEN the system SHALL identify it by URI `http://java.sun.com/jstl/xml_rt` and short name `x_rt` as the JSTL 1.0 XML library, and SHALL validate pages with the library's tag library validator.

#### Scenario: LDG-L0-99-038 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The XML runtime tag library is identified by its URI and short name and validated.
- **THEN** the system satisfies: GIVEN any JSP page uses the x_rt tag library, THEN the system SHALL identify it by URI `http://java.sun.com/jstl/xml_rt` and short name `x_rt` as the JSTL 1.0 XML library, and SHALL validate pages with the library's tag library validator.

### Requirement: hold the locale given at construction of [LDG-L0-104-003]
ID: SWHJ9-R-0168
Recovered from: LDG-L0-104-003
The system SHALL hold the locale given at construction of a change-locale event and return it on request. GIVEN a `null` locale WHEN the event is constructed THEN the system SHALL accept it without validation.

#### Scenario: LDG-L0-104-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A change-locale event keeps the locale it was created with and returns it; no value is accepted without checking.
- **THEN** the system satisfies: hold the locale given at construction of a change-locale event and return it on request. GIVEN a `null` locale WHEN the event is constructed THEN the system SHALL accept it without validation.

### Requirement: use `java:comp/env/param/event/ChangeLocaleEvent` as the event name of [LDG-L0-104-004]
ID: SWHJ9-R-0997
Recovered from: LDG-L0-104-004
The system SHALL use `java:comp/env/param/event/ChangeLocaleEvent` as the event name of a change-locale event.

#### Scenario: LDG-L0-104-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The change-locale event is named by a fixed lookup name.
- **THEN** the system satisfies: use `java:comp/env/param/event/ChangeLocaleEvent` as the event name of a change-locale event.

### Requirement: provide a template tag named `insert` whose [LDG-L0-104-012]
ID: SWHJ9-R-0998
Recovered from: LDG-L0-104-012
The system SHALL provide a template tag named `insert` whose body content is `JSP`.

#### Scenario: LDG-L0-104-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A template tag called insert is available and accepts JSP body content.
- **THEN** the system satisfies: provide a template tag named `insert` whose body content is `JSP`.

### Requirement: treat the `id` attribute of the insert [LDG-L0-104-013]
ID: SWHJ9-R-0999
Recovered from: LDG-L0-104-013
The system SHALL treat the `id` attribute of the insert tag as optional (`false`) and accept runtime expressions (`true`).

#### Scenario: LDG-L0-104-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The id attribute is optional and can be computed at runtime.
- **THEN** the system satisfies: treat the `id` attribute of the insert tag as optional (`false`) and accept runtime expressions (`true`).

### Requirement: treat the `parameter` attribute of the insert [LDG-L0-104-014]
ID: SWHJ9-R-1000
Recovered from: LDG-L0-104-014
The system SHALL treat the `parameter` attribute of the insert tag as required (`true`) and accept runtime expressions (`true`).

#### Scenario: LDG-L0-104-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The parameter attribute must be given and can be computed at runtime.
- **THEN** the system satisfies: treat the `parameter` attribute of the insert tag as required (`true`) and accept runtime expressions (`true`).

### Requirement: declare the template tag library with short [LDG-L0-104-017]
ID: SWHJ9-R-2829
Recovered from: LDG-L0-104-017
The system SHALL declare the template tag library with short name `waftemplate`, version `1.0`, JSP version `1.1` and an empty uri.

#### Scenario: LDG-L0-104-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The template tag library is identified by a fixed short name and versions.
- **THEN** the system satisfies: declare the template tag library with short name `waftemplate`, version `1.0`, JSP version `1.1` and an empty uri.

### Requirement: define the main controller with default locale [LDG-L0-106-002]
ID: SWHJ9-R-2830
Recovered from: LDG-L0-106-002
The system SHALL define the main controller with default locale `en_US`. GIVEN the web application is deployed THEN the main controller SHALL NOT be loaded at startup.

#### Scenario: LDG-L0-106-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The main controller has default locale en_US and is not loaded at startup.
- **THEN** the system satisfies: define the main controller with default locale `en_US`. GIVEN the web application is deployed THEN the main controller SHALL NOT be loaded at startup.

### Requirement: load the template servlet at startup in [LDG-L0-106-003]
ID: SWHJ9-R-1001
Recovered from: LDG-L0-106-003
The system SHALL load the template servlet at startup in order `2` with locales `en_US`, default locale `en_US`, cache of previous screen attributes `false` and cache of previous screen parameters `false`.

#### Scenario: LDG-L0-106-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The template handler loads at startup with en_US locale and no caching of previous screen attributes or parameters.
- **THEN** the system satisfies: load the template servlet at startup in order `2` with locales `en_US`, default locale `en_US`, cache of previous screen attributes `false` and cache of previous screen parameters `false`.

### Requirement: a request URL matches `*.screen` THEN the [LDG-L0-106-004]
ID: SWHJ9-R-1002
Recovered from: LDG-L0-106-004
WHEN a request URL matches `*.screen` THEN the system SHALL handle it with the template handler.

#### Scenario: LDG-L0-106-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Screen requests are handled by the template handler.
- **THEN** the system satisfies: WHEN a request URL matches `*.screen` THEN the system SHALL handle it with the template handler.

### Requirement: a request URL matches `*.do` THEN the [LDG-L0-106-005]
ID: SWHJ9-R-1003
Recovered from: LDG-L0-106-005
WHEN a request URL matches `*.do` THEN the system SHALL handle it with the main controller.

#### Scenario: LDG-L0-106-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Action requests are handled by the main controller.
- **THEN** the system satisfies: WHEN a request URL matches `*.do` THEN the system SHALL handle it with the main controller.

### Requirement: Screen BluePrints Web Application Framework (WAF) display (LDG-L0-106-010) [LDG-L0-106-010]
ID: SWHJ9-R-1004
Recovered from: LDG-L0-106-010
The system SHALL display the banner `BluePrints Web Application Framework (WAF)` in white on blue.

#### Scenario: LDG-L0-106-010 holds
- **GIVEN** the `BluePrints Web Application Framework (WAF)` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: display the banner `BluePrints Web Application Framework (WAF)` in white on blue.

### Requirement: Screen Project Monkey - BluePrints 1.3 provides additional best Practices for your J2EE Development display (LDG-L0-106-011) [LDG-L0-106-011]
ID: SWHJ9-R-1005
Recovered from: LDG-L0-106-011
The system SHALL show on the body page a monkey image, the text `Project Monkey - BluePrints 1.3 provides additional best Practices for your J2EE Development`, a link `The Web Application Framework` to the waf screen and a link `The BluePrints Web Site` to `http://java.sun.com/j2ee/blueprints`.

#### Scenario: LDG-L0-106-011 holds
- **GIVEN** the `Project Monkey - BluePrints 1.3 provides additional best Practices for your J2EE Development` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show on the body page a monkey image, the text `Project Monkey - BluePrints 1.3 provides additional best Practices for your J2EE Development`, a link `The Web Application Framework` to the waf screen and a link `The BluePrints Web Site` to `http://java.sun.com/j2ee/blueprints`.

### Requirement: Screen Cache Tag display (LDG-L0-106-012) [LDG-L0-106-012]
ID: SWHJ9-R-1006
Recovered from: LDG-L0-106-012
The system SHALL show a page titled `Cache Tag` stating `The cache tag implements rudimentary content caching.` and `It has three parameters:`, with a table with columns `Name` and `Purpose` listing `scope` (`The scope in which to cache the data: context, session, request, page.`), `name` (`The name identifying the cached content.`) and `duration` (length of time in miliseconds for which cached content is valid).

#### Scenario: LDG-L0-106-012 holds
- **GIVEN** the `Cache Tag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a page titled `Cache Tag` stating `The cache tag implements rudimentary content caching.` and `It has three parameters:`, with a table with columns `Name` and `Purpose` listing `scope` (`The scope in which to cache the data: context, session, request, page.`), `name` (`The name identifying the cached content.`) and `duration` (length of time in miliseconds for which cached content is valid).

### Requirement: Screen Actions display (LDG-L0-106-013) [LDG-L0-106-013]
ID: SWHJ9-R-0169
Recovered from: LDG-L0-106-013
The system SHALL show a page titled `Actions` explaining that the action changes the user locale, with a form submitting to the change-locale action, a select labelled `Set Locale to:` and a button `Change Locale`. The select SHALL offer `US English`=`en_US`, `German`=`de_DE`, `Japanese`=`ja_JP`, `Simplified Chinese`=`zh_CN`. GIVEN the page is shown THEN no option SHALL be preselected and `US English` is shown first. WHEN the form is submitted THEN the request SHALL be sent with GET.

#### Scenario: LDG-L0-106-013 holds
- **GIVEN** the `Actions` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a page titled `Actions` explaining that the action changes the user locale, with a form submitting to the change-locale action, a select labelled `Set Locale to:` and a button `Change Locale`. The select SHALL offer `US English`=`en_US`, `German`=`de_DE`, `Japanese`=`ja_JP`, `Simplified Chinese`=`zh_CN`. GIVEN the page is shown THEN no option SHALL be preselected and `US English` is shown first. WHEN the form is submitted THEN the request SHALL be sent with GET.

### Requirement: a request arrives for the application root [LDG-L0-106-014]
ID: SWHJ9-R-0170
Recovered from: LDG-L0-106-014
WHEN a request arrives for the application root with no file named THEN the system SHALL serve the welcome page `index.jsp`.

#### Scenario: LDG-L0-106-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The root URL serves index.jsp.
- **THEN** the system satisfies: WHEN a request arrives for the application root with no file named THEN the system SHALL serve the welcome page `index.jsp`.

### Requirement: Screen Change Locale Action display (LDG-L0-107-001) [LDG-L0-107-001]
ID: SWHJ9-R-0171
Recovered from: LDG-L0-107-001
The system SHALL show the heading `Change Locale Action` and the text `This page demonstrates an Action Which Notifies the Application of a Locale Chanage.` on the change-locale success page. GIVEN the page renders WHEN it is displayed THEN the system SHALL show the label `The locale is:` followed by the value of the session locale attribute, and SHALL print `null` if it is unset.

#### Scenario: LDG-L0-107-001 holds
- **GIVEN** the `Change Locale Action` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show the heading `Change Locale Action` and the text `This page demonstrates an Action Which Notifies the Application of a Locale Chanage.` on the change-locale success page. GIVEN the page renders WHEN it is displayed THEN the system SHALL show the label `The locale is:` followed by the value of the session locale attribute, and SHALL print `null` if it is unset.

### Requirement: Screen Checkbox Tag display (LDG-L0-107-002) [LDG-L0-107-002]
ID: SWHJ9-R-1007
Recovered from: LDG-L0-107-002
The system SHALL show a documentation page titled `Checkbox Tag` stating that the tag displays a checkbox checked or unchecked based on application state, with one parameter in a Name/Purpose table: `name` with purpose `The name of the form element.`. The page SHALL document the sub tag `checked`, whose body decides the checked state, and give the example `waf:checkbox name="mylist_on"` using `${customer.profile.myListPreference}` so the box is selected or not based on its value.

#### Scenario: LDG-L0-107-002 holds
- **GIVEN** the `Checkbox Tag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a documentation page titled `Checkbox Tag` stating that the tag displays a checkbox checked or unchecked based on application state, with one parameter in a Name/Purpose table: `name` with purpose `The name of the form element.`. The page SHALL document the sub tag `checked`, whose body decides the checked state, and give the example `waf:checkbox name="mylist_on"` using `${customer.profile.myListPreference}` so the box is selected or not based on its value.

### Requirement: Screen Client State Tag display (LDG-L0-107-003) [LDG-L0-107-003]
ID: SWHJ9-R-0172
Recovered from: LDG-L0-107-003
The system SHALL show a documentation page `Client State Tag` explaining that state is cached in the HTML page as Base64-encoded (`encoded in Base64 format`) serializable request attributes, restored by the flow handler; that `Currenlty it is not recommended to use this tag with confidential data`; and that it scales since state is on the client but needs HTML clients and extra bandwidth. WHEN the user clicks submit THEN the system SHALL POST the hidden parameters param1=`apple`, param2=`orange`, param3=`pear`, and the submit button is also named param1, so param1 is sent twice (`apple` and `Go to the Test Page`).

#### Scenario: LDG-L0-107-003 holds
- **GIVEN** the `Client State Tag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a documentation page `Client State Tag` explaining that state is cached in the HTML page as Base64-encoded (`encoded in Base64 format`) serializable request attributes, restored by the flow handler; that `Currenlty it is not recommended to use this tag with confidential data`; and that it scales since state is on the client but needs HTML clients and extra bandwidth. WHEN the user clicks submit THEN the system SHALL POST the hidden parameters param1=`apple`, param2=`orange`, param3=`pear`, and the submit button is also named param1, so param1 is sent twice (`apple` and `Go to the Test Page`).

### Requirement: Screen Client Cache Link Tag display (LDG-L0-107-004) [LDG-L0-107-004]
ID: SWHJ9-R-0173
Recovered from: LDG-L0-107-004
The system SHALL render the heading `Client Cache Link Tag`; the first two links share id `mytest`, the button uses id `mytest2`, and the Japanese flag link and button both use alt `Change the Locale to Japanese` (target `changeclientchachelinklocale.do`). GIVEN request attribute `mycollection` is null (first visit) WHEN the page renders THEN the system SHALL create a list containing `Entry 0`, store it as `mycollection` and store `count` = 0 in the request.

#### Scenario: LDG-L0-107-004 holds
- **GIVEN** the `Client Cache Link Tag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: render the heading `Client Cache Link Tag`; the first two links share id `mytest`, the button uses id `mytest2`, and the Japanese flag link and button both use alt `Change the Locale to Japanese` (target `changeclientchachelinklocale.do`). GIVEN request attribute `mycollection` is null (first visit) WHEN the page renders THEN the system SHALL create a list containing `Entry 0`, store it as `mycollection` and store `count` = 0 in the request.

### Requirement: Screen mycollection display (LDG-L0-107-005) [LDG-L0-107-005]
ID: SWHJ9-R-0174
Recovered from: LDG-L0-107-005
GIVEN `mycollection` is already present WHEN the page renders THEN the system SHALL read `count` from the request, print the collection followed by the literal `<br/<br/>` (malformed) and then the red text `We have seen the results already ` and ` times`. GIVEN the `count` attribute is absent THEN the page SHALL fail with a NullPointerException.

#### Scenario: LDG-L0-107-005 holds
- **GIVEN** the `mycollection` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: GIVEN `mycollection` is already present WHEN the page renders THEN the system SHALL read `count` from the request, print the collection followed by the literal `<br/<br/>` (malformed) and then the red text `We have seen the results already ` and ` times`. GIVEN the `count` attribute is absent THEN the page SHALL fail with a NullPointerException.

### Requirement: Screen blueprints-interest@java.sun.com display (LDG-L0-107-006) [LDG-L0-107-006]
ID: SWHJ9-R-0175
Recovered from: LDG-L0-107-006
The system SHALL render the footer contact link with href `blueprints-interest@java.sun.com` without `mailto:`, so it behaves as a relative link rather than an email link.

#### Scenario: LDG-L0-107-006 holds
- **GIVEN** the `blueprints-interest@java.sun.com` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: render the footer contact link with href `blueprints-interest@java.sun.com` without `mailto:`, so it behaves as a relative link rather than an email link.

### Requirement: Screen Form Tag display (LDG-L0-108-001) [LDG-L0-108-001]
ID: SWHJ9-R-1008
Recovered from: LDG-L0-108-001
The system SHALL provide a documentation page titled `Form Tag` stating that the form tag implements rudimentary validation of text specified using input tags and `It has three parameters:` in a table with columns `Name` and `Purpose`. It SHALL document `method` as `The HTTP method to use for this form. This can either be POST or GET.`, `action` as `The URL that will process this form.`, and `name` as `The name identifying the form on the page.`. It SHALL show an example form (method POST, action customer.do, name customerform) with an address input, and state that the tag creates a form that validates, via generated JavaScript, that text was entered in the address_1_a field for each input with validation on.

#### Scenario: LDG-L0-108-001 holds
- **GIVEN** the `Form Tag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a documentation page titled `Form Tag` stating that the form tag implements rudimentary validation of text specified using input tags and `It has three parameters:` in a table with columns `Name` and `Purpose`. It SHALL document `method` as `The HTTP method to use for this form. This can either be POST or GET.`, `action` as `The URL that will process this form.`, and `name` as `The name identifying the form on the page.`. It SHALL show an example form (method POST, action customer.do, name customerform) with an address input, and state that the tag creates a form that validates, via generated JavaScript, that text was entered in the address_1_a field for each input with validation on.

### Requirement: Screen Web Application Framework display (LDG-L0-108-002) [LDG-L0-108-002]
ID: SWHJ9-R-1009
Recovered from: LDG-L0-108-002
The system SHALL display a home page headed `Web Application Framework` with welcome text describing the WAF (tag libraries, templating servlet, front controller, EJB controller) and links (`here`) to the book `Designing Enterprise Applications with the Java 2 Platform, Enterprise Edition, Second Edition`. It SHALL offer a link `Learn More about the WAF` to the waf screen.

#### Scenario: LDG-L0-108-002 holds
- **GIVEN** the `Web Application Framework` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: display a home page headed `Web Application Framework` with welcome text describing the WAF (tag libraries, templating servlet, front controller, EJB controller) and links (`here`) to the book `Designing Enterprise Applications with the Java 2 Platform, Enterprise Edition, Second Edition`. It SHALL offer a link `Learn More about the WAF` to the waf screen.

### Requirement: Screen Input Tag display (LDG-L0-108-003) [LDG-L0-108-003]
ID: SWHJ9-R-0176
Recovered from: LDG-L0-108-003
The system SHALL provide a documentation page titled `Input Tag` stating the tag provides form input with validation and must be used as a sub-tag of the form tag, with a Name/Purpose table preceded by `It has five parameters:`. GIVEN the table lists six parameters (ccsClass, name, type, size, maxlength, validation), THEN the page still says `It has five parameters:`. The page SHALL document the style-sheet parameter as `ccsClass` while its example uses `cssClass`. WHEN validation is set to validation, THEN text must be entered into the field, enforced by generated JavaScript performed by the parent form tag. The page SHALL describe the value sub tag that sets application data into the field, with an example.

#### Scenario: LDG-L0-108-003 holds
- **GIVEN** the `Input Tag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a documentation page titled `Input Tag` stating the tag provides form input with validation and must be used as a sub-tag of the form tag, with a Name/Purpose table preceded by `It has five parameters:`. GIVEN the table lists six parameters (ccsClass, name, type, size, maxlength, validation), THEN the page still says `It has five parameters:`. The page SHALL document the style-sheet parameter as `ccsClass` while its example uses `cssClass`. WHEN validation is set to validation, THEN text must be entered into the field, enforced by generated JavaScript performed by the parent form tag. The page SHALL describe the value sub tag that sets application data into the field, with an example.

### Requirement: Screen Select Tag display (LDG-L0-108-004) [LDG-L0-108-004]
ID: SWHJ9-R-0177
Recovered from: LDG-L0-108-004
The system SHALL provide a documentation page titled `Select Tag` stating `It has three parameters:` name (form name), size (number of options) and editable. WHEN editable is `true`, THEN the tag produces an HTML combo box with the item given in the selected sub tag selected. WHEN editable is `false`, THEN the tag displays only the text of the selected item in a non-combobox so users cannot change it. The example SHALL show option sub tags `English` (en_US) and `Japanese` (ja_JP).

#### Scenario: LDG-L0-108-004 holds
- **GIVEN** the `Select Tag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a documentation page titled `Select Tag` stating `It has three parameters:` name (form name), size (number of options) and editable. WHEN editable is `true`, THEN the tag produces an HTML combo box with the item given in the selected sub tag selected. WHEN editable is `false`, THEN the tag displays only the text of the selected item in a non-combobox so users cannot change it. The example SHALL show option sub tags `English` (en_US) and `Japanese` (ja_JP).

### Requirement: Screen Main display (LDG-L0-108-005) [LDG-L0-108-005]
ID: SWHJ9-R-0178
Recovered from: LDG-L0-108-005
The system SHALL show a sidebar with four links, `Main`, `Templating`, `Actions` and `Taglibs`, going to the waf, templating, locale_action and taglibs screens respectively, displayed as white text on a gray table.

#### Scenario: LDG-L0-108-005 holds
- **GIVEN** the `Main` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: show a sidebar with four links, `Main`, `Templating`, `Actions` and `Taglibs`, going to the waf, templating, locale_action and taglibs screens respectively, displayed as white text on a gray table.

### Requirement: look up the DAO class name via [LDG-L1-7-009]
ID: SWHJ9-R-0299
Recovered from: LDG-L1-7-009
The system SHALL look up the DAO class name via JNDI and instantiate it. WHEN a NamingException occurs during the lookup THEN the system SHALL throw a catalog system error with message `CatalogDAOFactory.getDAO: NamingException while getting DAO type : \n` followed by the exception's message. WHEN any other exception occurs (class not found, instantiation, cast) THEN the system SHALL throw a catalog system error with message `CatalogDAOFactory.getDAO: Exception while getting DAO type : \n` followed by the exception's message.

#### Scenario: LDG-L1-7-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog data access type is looked up from configuration; failures raise a catalog system error with the stated messages.
- **THEN** the system satisfies: look up the DAO class name via JNDI and instantiate it. WHEN a NamingException occurs during the lookup THEN the system SHALL throw a catalog system error with message `CatalogDAOFactory.getDAO: NamingException while getting DAO type : \n` followed by the exception's message. WHEN any other exception occurs (class not found, instantiation, cast) THEN the system SHALL throw a catalog system error with message `CatalogDAOFactory.getDAO: Exception while getting DAO type : \n` followed by the exception's message.

### Requirement: build a prepared statement WHEN a statement [LDG-L1-7-010]
ID: SWHJ9-R-1250
Recovered from: LDG-L1-7-010
The system SHALL build a prepared statement WHEN a statement exists for the key, and otherwise SHALL return null.

#### Scenario: LDG-L1-7-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A SQL statement is prepared if defined for the key, else nothing.
- **THEN** the system satisfies: build a prepared statement WHEN a statement exists for the key, and otherwise SHALL return null.

### Requirement: , WHEN no statement exists for the [LDG-L1-7-011]
ID: SWHJ9-R-1251
Recovered from: LDG-L1-7-011
The system SHALL, WHEN no statement exists for the key, print `No statement found for: ` plus the key to error output, and otherwise SHALL print the statement.

#### Scenario: LDG-L1-7-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Debug printing reports missing statements.
- **THEN** the system satisfies: , WHEN no statement exists for the key, print `No statement found for: ` plus the key to error output, and otherwise SHALL print the statement.

### Requirement: render a statement as each fragment followed [LDG-L1-7-012]
ID: SWHJ9-R-1252
Recovered from: LDG-L1-7-012
The system SHALL render a statement as each fragment followed by `\n\t`.

#### Scenario: LDG-L1-7-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Statement text lists each fragment on its own indented line.
- **THEN** the system satisfies: render a statement as each fragment followed by `\n\t`.

### Requirement: load SQL statements by parsing XML with [LDG-L1-7-013]
ID: SWHJ9-R-1253
Recovered from: LDG-L1-7-013
The system SHALL load SQL statements by parsing XML with a handler, and SHALL ignore the early-stop done exception used to end parsing.

#### Scenario: LDG-L1-7-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** SQL statements are read from XML; the early-stop signal is not an error.
- **THEN** the system satisfies: load SQL statements by parsing XML with a handler, and SHALL ignore the early-stop done exception used to end parsing.

### Requirement: , WHEN the DAO statements element is [LDG-L1-7-014]
ID: SWHJ9-R-0300
Recovered from: LDG-L1-7-014
The system SHALL, WHEN the DAO statements element is reached and the entry is not yet found, mark the entry as found. GIVEN the database attribute is absent THEN a NullPointerException SHALL occur. WHEN the entry is found, no operation is current and the element is a SQL statement, the system SHALL set the operation from the method attribute and clear the fragments.

#### Scenario: LDG-L1-7-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Statements are read only for the matching database entry; a missing database attribute fails.
- **THEN** the system satisfies: , WHEN the DAO statements element is reached and the entry is not yet found, mark the entry as found. GIVEN the database attribute is absent THEN a NullPointerException SHALL occur. WHEN the entry is found, no operation is current and the element is a SQL statement, the system SHALL set the operation from the method attribute and clear the fragments.

### Requirement: , WHEN inside a statement and a [LDG-L1-7-015]
ID: SWHJ9-R-2860
Recovered from: LDG-L1-7-015
The system SHALL, WHEN inside a statement and a SQL fragment element starts, create a new fragment, parse the parameter number if the attribute is present (ignoring an invalid number), set variableOccurrence true if occurrence equals variable, and reset the text buffer. GIVEN the parameter number is absent or invalid THEN the fragment SHALL keep the default parameter number and be non-variable unless occurrence equals variable.

#### Scenario: LDG-L1-7-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Each SQL fragment gets an optional parameter number and variable flag.
- **THEN** the system satisfies: , WHEN inside a statement and a SQL fragment element starts, create a new fragment, parse the parameter number if the attribute is present (ignoring an invalid number), set variableOccurrence true if occurrence equals variable, and reset the text buffer. GIVEN the parameter number is absent or invalid THEN the fragment SHALL keep the default parameter number and be non-variable unless occurrence equals variable.

### Requirement: , WHEN the entry is found and [LDG-L1-7-016]
ID: SWHJ9-R-1254
Recovered from: LDG-L1-7-016
The system SHALL, WHEN the entry is found and an operation is active, append character data to the buffer.

#### Scenario: LDG-L1-7-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Statement text is accumulated while reading.
- **THEN** the system satisfies: , WHEN the entry is found and an operation is active, append character data to the buffer.

### Requirement: , WHEN the DAO statements element ends, [LDG-L1-7-017]
ID: SWHJ9-R-2861
Recovered from: LDG-L1-7-017
The system SHALL, WHEN the DAO statements element ends, stop parsing by throwing the done exception. WHEN a SQL statement element ends, the system SHALL store the statement of collected fragments under the operation name and reset the operation. WHEN a SQL fragment element ends, the system SHALL set the fragment text to the trimmed buffer and add the fragment. GIVEN the operation name already exists THEN the later statement SHALL replace the earlier one.

#### Scenario: LDG-L1-7-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Statements are stored by operation name, later definitions override earlier ones, and parsing stops at the end of the entry.
- **THEN** the system satisfies: , WHEN the DAO statements element ends, stop parsing by throwing the done exception. WHEN a SQL statement element ends, the system SHALL store the statement of collected fragments under the operation name and reset the operation. WHEN a SQL fragment element ends, the system SHALL set the fragment text to the trimmed buffer and add the fragment. GIVEN the operation name already exists THEN the later statement SHALL replace the earlier one.

### Requirement: , WHEN a fatal parse error occurs, [LDG-L1-7-018]
ID: SWHJ9-R-1255
Recovered from: LDG-L1-7-018
The system SHALL, WHEN a fatal parse error occurs, print `[Fatal Error]: ` plus the message to error output and rethrow the exception.

#### Scenario: LDG-L1-7-018 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Fatal XML errors are logged and raised.
- **THEN** the system satisfies: , WHEN a fatal parse error occurs, print `[Fatal Error]: ` plus the message to error output and rethrow the exception.

### Requirement: , WHEN the parser reports a warning [LDG-L1-7-019]
ID: SWHJ9-R-1256
Recovered from: LDG-L1-7-019
The system SHALL, WHEN the parser reports a warning while loading the SQL statements XML, write the message to standard error prefixed with `[Warning]: ` and continue parsing without throwing.

#### Scenario: LDG-L1-7-019 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** XML warnings are logged and ignored.
- **THEN** the system satisfies: , WHEN the parser reports a warning while loading the SQL statements XML, write the message to standard error prefixed with `[Warning]: ` and continue parsing without throwing.

### Requirement: , WHEN the parser reports a recoverable [LDG-L1-7-020]
ID: SWHJ9-R-1257
Recovered from: LDG-L1-7-020
The system SHALL, WHEN the parser reports a recoverable error while loading the SQL statements XML, write the message to standard error prefixed with `[Error]: ` and continue parsing without throwing.

#### Scenario: LDG-L1-7-020 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Recoverable XML errors are logged only.
- **THEN** the system satisfies: , WHEN the parser reports a recoverable error while loading the SQL statements XML, write the message to standard error prefixed with `[Error]: ` and continue parsing without throwing.

### Requirement: return no locale for a null locale [LDG-L1-14-010]
ID: SWHJ9-R-0287
Recovered from: LDG-L1-14-010
The system SHALL return no locale for a null locale string. The system SHALL return the JVM default locale for `default` ignoring case. GIVEN no underscore THEN the system SHALL return no locale. GIVEN exactly one underscore THEN the system SHALL build a locale from the language and the country after the underscore, which may be empty (e.g. `en_`). GIVEN two or more underscores THEN the country stays null and the locale constructor throws a NullPointerException that is not caught.

#### Scenario: LDG-L1-14-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Locale strings parse as language_country; `default` gives the system default; strings with no underscore give nothing; strings with two or more underscores fail.
- **THEN** the system satisfies: return no locale for a null locale string. The system SHALL return the JVM default locale for `default` ignoring case. GIVEN no underscore THEN the system SHALL return no locale. GIVEN exactly one underscore THEN the system SHALL build a locale from the language and the country after the underscore, which may be empty (e.g. `en_`). GIVEN two or more underscores THEN the country stays null and the locale constructor throws a NullPointerException that is not caught.

### Requirement: a locale string has two or more [LDG-L1-14-011]
ID: SWHJ9-R-0288
Recovered from: LDG-L1-14-011
GIVEN a locale string has two or more underscores THEN the system SHALL search the second underscore into the country index, leave the variant index at `-1` and never parse a variant.

#### Scenario: LDG-L1-14-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Locale variants are never parsed.
- **THEN** the system satisfies: GIVEN a locale string has two or more underscores THEN the system SHALL search the second underscore into the country index, leave the variant index at `-1` and never parse a variant.

### Requirement: , on a change-locale event, store the [LDG-L1-14-012]
ID: SWHJ9-R-1243
Recovered from: LDG-L1-14-012
The system SHALL, on a change-locale event, store the event's locale under attribute `locale` in the state machine and return no response.

#### Scenario: LDG-L1-14-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Changing locale saves the chosen locale in the session state.
- **THEN** the system satisfies: , on a change-locale event, store the event's locale under attribute `locale` in the state machine and return no response.

### Requirement: return null WHEN the target text is [LDG-L1-16-001]
ID: SWHJ9-R-1244
Recovered from: LDG-L1-16-001
The system SHALL return null WHEN the target text is null. The system SHALL, WHEN the target text is not null, trim it, write each character's low byte to a byte buffer, and decode the bytes with charset `JISAutoDetect` into a Unicode string. GIVEN the encoding is unsupported, THEN the system SHALL ignore the exception and return null.

#### Scenario: LDG-L1-16-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Japanese-encoded text is converted to proper Unicode text; null input gives null, and unsupported encoding gives null.
- **THEN** the system satisfies: return null WHEN the target text is null. The system SHALL, WHEN the target text is not null, trim it, write each character's low byte to a byte buffer, and decode the bytes with charset `JISAutoDetect` into a Unicode string. GIVEN the encoding is unsupported, THEN the system SHALL ignore the exception and return null.

### Requirement: format a currency amount so that the [LDG-L1-16-002]
ID: SWHJ9-R-2859
Recovered from: LDG-L1-16-002
The system SHALL format a currency amount so that the supplied pattern determines the fraction digits and decimal separator display; the precision and always-show-separator settings are overridden by the pattern. GIVEN the locale currency format is not a decimal format, THEN the system SHALL propagate the ClassCastException or IllegalArgumentException to the caller.

#### Scenario: LDG-L1-16-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Currency formatting with a pattern: the pattern decides decimals and separator display, overriding precision.
- **THEN** the system satisfies: format a currency amount so that the supplied pattern determines the fraction digits and decimal separator display; the precision and always-show-separator settings are overridden by the pattern. GIVEN the locale currency format is not a decimal format, THEN the system SHALL propagate the ClassCastException or IllegalArgumentException to the caller.

### Requirement: format a number so that the supplied [LDG-L1-16-003]
ID: SWHJ9-R-0289
Recovered from: LDG-L1-16-003
The system SHALL format a number so that the supplied pattern decides the fraction digits and separator display, overriding the precision and always-show-separator settings. GIVEN a ClassCastException or IllegalArgumentException occurs, THEN the system SHALL propagate it to the caller.

#### Scenario: LDG-L1-16-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Number formatting with a pattern: the pattern overrides precision and separator settings.
- **THEN** the system satisfies: format a number so that the supplied pattern decides the fraction digits and separator display, overriding the precision and always-show-separator settings. GIVEN a ClassCastException or IllegalArgumentException occurs, THEN the system SHALL propagate it to the caller.

### Requirement: format an amount as locale currency with [LDG-L1-16-004]
ID: SWHJ9-R-0026
Recovered from: LDG-L1-16-004
The system SHALL format an amount as locale currency with exactly the given precision of fraction digits (minimum equals maximum).

#### Scenario: LDG-L1-16-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Currency amounts show exactly the requested number of decimals.
- **THEN** the system satisfies: format an amount as locale currency with exactly the given precision of fraction digits (minimum equals maximum).

### Requirement: format an amount as a locale number [LDG-L1-16-005]
ID: SWHJ9-R-1245
Recovered from: LDG-L1-16-005
The system SHALL format an amount as a locale number with exactly the given precision of fraction digits.

#### Scenario: LDG-L1-16-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Numbers show exactly the requested number of decimals.
- **THEN** the system satisfies: format an amount as a locale number with exactly the given precision of fraction digits.

### Requirement: , WHEN the keyword string is not [LDG-L1-16-006]
ID: SWHJ9-R-1246
Recovered from: LDG-L1-16-006
The system SHALL, WHEN the keyword string is not null, split it into words using the default-locale word boundary rules, keep only segments that are non-blank after trimming, and return them as a list. The system SHALL return null WHEN the keyword string is null or any error occurs while parsing, and on an error SHALL log `Error while parsing search string`.

#### Scenario: LDG-L1-16-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Search text is split into words, ignoring blanks; null or failure gives no result.
- **THEN** the system satisfies: , WHEN the keyword string is not null, split it into words using the default-locale word boundary rules, keep only segments that are non-blank after trimming, and return them as a list. The system SHALL return null WHEN the keyword string is null or any error occurs while parsing, and on an error SHALL log `Error while parsing search string`.

### Requirement: , WHEN the keyword string is not [LDG-L1-16-007]
ID: SWHJ9-R-1247
Recovered from: LDG-L1-16-007
The system SHALL, WHEN the keyword string is not null, split it into words using the word boundary rules of the given locale, keep only non-blank segments, and return them as a list. The system SHALL return null WHEN the keyword string is null or any error occurs, logging `Error while parsing search string`.

#### Scenario: LDG-L1-16-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Search text is split into words per the given locale, ignoring blanks; null or failure gives no result.
- **THEN** the system satisfies: , WHEN the keyword string is not null, split it into words using the word boundary rules of the given locale, keep only non-blank segments, and return them as a list. The system SHALL return null WHEN the keyword string is null or any error occurs, logging `Error while parsing search string`.

### Requirement: return null WHEN the locale string is [LDG-L1-16-008]
ID: SWHJ9-R-1248
Recovered from: LDG-L1-16-008
The system SHALL return null WHEN the locale string is null. The system SHALL return the JVM default locale WHEN the locale string equals `default` ignoring case. The system SHALL return null WHEN the locale string contains no underscore.

#### Scenario: LDG-L1-16-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Locale text is converted to a locale: null gives null, 'default' gives the system locale, text without underscore gives null.
- **THEN** the system satisfies: return null WHEN the locale string is null. The system SHALL return the JVM default locale WHEN the locale string equals `default` ignoring case. The system SHALL return null WHEN the locale string contains no underscore.

### Requirement: , WHEN the locale string has exactly [LDG-L1-16-009]
ID: SWHJ9-R-0290
Recovered from: LDG-L1-16-009
The system SHALL, WHEN the locale string has exactly one underscore, return a locale with the text before it as language and the text after it as country. GIVEN a trailing underscore such as `en_`, THEN the country SHALL be the empty string. GIVEN two or more underscores, THEN country and variant remain null, the locale construction with a null country fails with a NullPointerException, propagated to the caller, and no usable locale is returned.

#### Scenario: LDG-L1-16-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Locale text like en_US gives a language and country; with two or more underscores it fails.
- **THEN** the system satisfies: , WHEN the locale string has exactly one underscore, return a locale with the text before it as language and the text after it as country. GIVEN a trailing underscore such as `en_`, THEN the country SHALL be the empty string. GIVEN two or more underscores, THEN country and variant remain null, the locale construction with a null country fails with a NullPointerException, propagated to the caller, and no usable locale is returned.

### Requirement: , WHEN the body text is not [LDG-L1-16-010]
ID: SWHJ9-R-0291
Recovered from: LDG-L1-16-010
The system SHALL, WHEN the body text is not null and its trimmed lowercase value is not `true`, set the enclosing checkbox checked to true; otherwise (body is `true` or null) set checked to false. The body SHALL be cleared and not re-evaluated. GIVEN no enclosing checkbox tag exists, THEN a NullPointerException SHALL occur when setting checked.

#### Scenario: LDG-L1-16-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The checked tag marks the parent checkbox checked unless its body is 'true' or empty.
- **THEN** the system satisfies: , WHEN the body text is not null and its trimmed lowercase value is not `true`, set the enclosing checkbox checked to true; otherwise (body is `true` or null) set checked to false. The body SHALL be cleared and not re-evaluated. GIVEN no enclosing checkbox tag exists, THEN a NullPointerException SHALL occur when setting checked.

### Requirement: evaluate the body of the client state [LDG-L1-16-011]
ID: SWHJ9-R-1249
Recovered from: LDG-L1-16-011
The system SHALL evaluate the body of the client state value tag buffered.

#### Scenario: LDG-L1-16-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The tag body is evaluated into a buffer.
- **THEN** the system satisfies: evaluate the body of the client state value tag buffered.

### Requirement: , at the end tag, register the [LDG-L1-16-012]
ID: SWHJ9-R-0292
Recovered from: LDG-L1-16-012
The system SHALL, at the end tag, register the name and value as a parameter on the enclosing client state tag, then reset name and value to null. The end tag SHALL return `SKIP_BODY`. GIVEN no enclosing client state tag exists, THEN a NullPointerException SHALL occur.

#### Scenario: LDG-L1-16-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Each client state value is added to its enclosing client state tag and then cleared.
- **THEN** the system satisfies: , at the end tag, register the name and value as a parameter on the enclosing client state tag, then reset name and value to null. The end tag SHALL return `SKIP_BODY`. GIVEN no enclosing client state tag exists, THEN a NullPointerException SHALL occur.

### Requirement: , at the start of the insert [LDG-L1-18-001]
ID: SWHJ9-R-0293
Recovered from: LDG-L1-18-001
The system SHALL, at the start of the insert tag, flush the page output first and ignore any failure of that flush, then skip the tag body. GIVEN a NullPointerException is raised while reading the current screen from the request WHEN the tag starts THEN the system SHALL fail the tag with the message `Error extracting Screen from session: ` followed by the exception. GIVEN the current screen attribute is null THEN the system SHALL NOT treat it as an error.

#### Scenario: LDG-L1-18-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** When the insert tag starts, the page output is flushed (flush failures are ignored) and the body is skipped. If reading the current screen fails with a null-pointer error, the tag fails with 'Error extracting Screen from session: ' plus the error; a missing screen is not an error.
- **THEN** the system satisfies: , at the start of the insert tag, flush the page output first and ignore any failure of that flush, then skip the tag body. GIVEN a NullPointerException is raised while reading the current screen from the request WHEN the tag starts THEN the system SHALL fail the tag with the message `Error extracting Screen from session: ` followed by the exception. GIVEN the current screen attribute is null THEN the system SHALL NOT treat it as an error.

### Requirement: look up the named parameter on the [LDG-L1-18-002]
ID: SWHJ9-R-0294
Recovered from: LDG-L1-18-002
The system SHALL look up the named parameter on the current screen WHEN both the screen and the parameter name are non-null, and set direct-include mode from the found parameter's direct flag. GIVEN either the screen or the parameter name is null WHEN the tag starts THEN the system SHALL print `InsertTag: screenManager is null` to standard error, even though the message names only the screen manager. GIVEN the lookup returns nothing THEN the parameter reference SHALL be null. GIVEN a reused tag instance WHEN the screen or parameter name is null THEN the system SHALL NOT reset the previous parameter reference and direct-include mode, so values from the earlier use persist.

#### Scenario: LDG-L1-18-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The tag looks up the named parameter on the current screen and takes its direct-include setting. If the screen or name is missing it prints 'InsertTag: screenManager is null' to the error output. A failed lookup gives no parameter. Because tags are pooled, values from a previous use are not cleared when the screen or name is missing.
- **THEN** the system satisfies: look up the named parameter on the current screen WHEN both the screen and the parameter name are non-null, and set direct-include mode from the found parameter's direct flag. GIVEN either the screen or the parameter name is null WHEN the tag starts THEN the system SHALL print `InsertTag: screenManager is null` to standard error, even though the message names only the screen manager. GIVEN the lookup returns nothing THEN the parameter reference SHALL be null. GIVEN a reused tag instance WHEN the screen or parameter name is null THEN the system SHALL NOT reset the previous parameter reference and direct-include mode, so values from the earlier use persist.

### Requirement: a parameter was found and is direct [LDG-L1-18-003]
ID: SWHJ9-R-0295
Recovered from: LDG-L1-18-003
GIVEN a parameter was found and is direct WHEN the tag ends THEN the system SHALL print the parameter value literally to the page output. GIVEN a parameter was found, is not direct and has a non-null value WHEN the tag ends THEN the system SHALL include the resource at the value path via request dispatch. GIVEN a parameter was found, is not direct and its value is null THEN the system SHALL include and print nothing.

#### Scenario: LDG-L1-18-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** At tag end, a direct parameter's value is written as-is; a non-direct parameter's value is treated as a path and that resource is included; a null value produces no output.
- **THEN** the system satisfies: GIVEN a parameter was found and is direct WHEN the tag ends THEN the system SHALL print the parameter value literally to the page output. GIVEN a parameter was found, is not direct and has a non-null value WHEN the tag ends THEN the system SHALL include the resource at the value path via request dispatch. GIVEN a parameter was found, is not direct and its value is null THEN the system SHALL include and print nothing.

### Requirement: any exception occurs while ending the tag [LDG-L1-18-004]
ID: SWHJ9-R-0296
Recovered from: LDG-L1-18-004
GIVEN any exception occurs while ending the tag THEN the system SHALL log it to standard error with the prefix `InsertTag:doEndTag caught: ` and SHALL continue evaluating the page.

#### Scenario: LDG-L1-18-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Any error at tag end is logged to the error output and swallowed; the page always continues.
- **THEN** the system satisfies: GIVEN any exception occurs while ending the tag THEN the system SHALL log it to standard error with the prefix `InsertTag:doEndTag caught: ` and SHALL continue evaluating the page.

### Requirement: construct the insert tag with no state [LDG-L1-18-005]
ID: SWHJ9-R-0297
Recovered from: LDG-L1-18-005
The system SHALL construct the insert tag with no state change.

#### Scenario: LDG-L1-18-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Creating the insert tag sets no state.
- **THEN** the system satisfies: construct the insert tag with no state change.

### Requirement: the parameter attribute is set on the [LDG-L1-18-006]
ID: SWHJ9-R-0298
Recovered from: LDG-L1-18-006
WHEN the parameter attribute is set on the insert tag THEN the system SHALL store the parameter name used to look up the screen parameter, without validation.

#### Scenario: LDG-L1-18-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The tag's parameter name attribute is stored as given, unchecked.
- **THEN** the system satisfies: WHEN the parameter attribute is set on the insert tag THEN the system SHALL store the parameter name used to look up the screen parameter, without validation.

### Requirement: , on start-up, read the `default_locale` setting [LDG-L16-1-001]
ID: SWHJ9-R-2862
Recovered from: LDG-L16-1-001
The system SHALL, on start-up, read the `default_locale` setting and convert it to the default locale. GIVEN `default_locale` is absent or invalid WHEN the conversion runs THEN the system SHALL use the conversion result as is without validation, which may be null, and sessions SHALL then receive a null locale attribute.

#### Scenario: LDG-L16-1-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** At start-up the default language/locale comes from the configured default_locale setting. It is not validated; a missing or invalid value can leave sessions with no locale.
- **THEN** the system satisfies: , on start-up, read the `default_locale` setting and convert it to the default locale. GIVEN `default_locale` is absent or invalid WHEN the conversion runs THEN the system SHALL use the conversion result as is without validation, which may be null, and sessions SHALL then receive a null locale attribute.

### Requirement: , on start-up, resolve the mappings from [LDG-L16-1-002]
ID: SWHJ9-R-0301
Recovered from: LDG-L16-1-002
The system SHALL, on start-up, resolve the mappings from `/WEB-INF/mappings.xml`, load the request and event mappings, store them in the application context, then obtain the screen flow manager and request processor. GIVEN the URL is malformed WHEN start-up runs THEN the system SHALL print the message `MainServlet: initializing ScreenFlowManager malformed URL exception: ` plus the exception to standard error and continue with a null URL. GIVEN the resource is missing WHEN start-up runs THEN an uncaught NullPointerException SHALL occur.

#### Scenario: LDG-L16-1-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** At start-up the application loads its request and event mappings from the mappings file. A malformed location is logged and start-up continues; a missing file causes a start-up failure.
- **THEN** the system satisfies: , on start-up, resolve the mappings from `/WEB-INF/mappings.xml`, load the request and event mappings, store them in the application context, then obtain the screen flow manager and request processor. GIVEN the URL is malformed WHEN start-up runs THEN the system SHALL print the message `MainServlet: initializing ScreenFlowManager malformed URL exception: ` plus the exception to standard error and continue with a null URL. GIVEN the resource is missing WHEN start-up runs THEN an uncaught NullPointerException SHALL occur.

### Requirement: handle GET and POST requests with the [LDG-L16-1-003]
ID: SWHJ9-R-1258
Recovered from: LDG-L16-1-003
The system SHALL handle GET and POST requests with the same request processing.

#### Scenario: LDG-L16-1-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** GET and POST requests are handled identically.
- **THEN** the system satisfies: handle GET and POST requests with the same request processing.

### Requirement: the session has no locale attribute WHEN [LDG-L16-1-004]
ID: SWHJ9-R-1259
Recovered from: LDG-L16-1-004
GIVEN the session has no locale attribute WHEN a request arrives THEN the system SHALL set the session locale to the default locale. The system SHALL process the request first and then forward to the next screen.

#### Scenario: LDG-L16-1-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Sessions without a locale get the default locale. Each request is processed, then the next screen is shown.
- **THEN** the system satisfies: GIVEN the session has no locale attribute WHEN a request arrives THEN the system SHALL set the session locale to the default locale. The system SHALL process the request first and then forward to the next screen.

### Requirement: any Throwable occurs during processing or forwarding [LDG-L16-1-005]
ID: SWHJ9-R-2863
Recovered from: LDG-L16-1-005
GIVEN any Throwable occurs during processing or forwarding WHEN handled THEN the system SHALL look up the exception screen and store the exception in the request under `javax.servlet.jsp.jspException`. GIVEN no exception screen is mapped WHEN this occurs THEN the system SHALL print the stack trace and throw a ServletException with message `MainServlet: unknown exception: ` plus the exception class name. GIVEN an exception screen is mapped WHEN this occurs THEN the system SHALL forward to the exception screen without printing the stack trace; the exception SHALL be stored before the forward and a failure of the forward itself SHALL NOT be caught.

#### Scenario: LDG-L16-1-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Any error during a request leads to the mapped error screen with the error attached. If none is mapped, the stack trace is printed and a server error is raised.
- **THEN** the system satisfies: GIVEN any Throwable occurs during processing or forwarding WHEN handled THEN the system SHALL look up the exception screen and store the exception in the request under `javax.servlet.jsp.jspException`. GIVEN no exception screen is mapped WHEN this occurs THEN the system SHALL print the stack trace and throw a ServletException with message `MainServlet: unknown exception: ` plus the exception class name. GIVEN an exception screen is mapped WHEN this occurs THEN the system SHALL forward to the exception screen without printing the stack trace; the exception SHALL be stored before the forward and a failure of the forward itself SHALL NOT be caught.

### Requirement: no request processor exists in the application [LDG-L16-1-006]
ID: SWHJ9-R-1260
Recovered from: LDG-L16-1-006
GIVEN no request processor exists in the application context WHEN one is needed THEN the system SHALL create, initialise and store one.

#### Scenario: LDG-L16-1-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The request processor is created once on demand and shared.
- **THEN** the system satisfies: GIVEN no request processor exists in the application context WHEN one is needed THEN the system SHALL create, initialise and store one.

### Requirement: no screen flow manager exists in the [LDG-L16-1-007]
ID: SWHJ9-R-1261
Recovered from: LDG-L16-1-007
GIVEN no screen flow manager exists in the application context WHEN one is needed THEN the system SHALL create, initialise and store one.

#### Scenario: LDG-L16-1-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The screen flow manager is created once on demand and shared.
- **THEN** the system satisfies: GIVEN no screen flow manager exists in the application context WHEN one is needed THEN the system SHALL create, initialise and store one.

### Requirement: the mappings are loaded and contain the [LDG-L16-1-008]
ID: SWHJ9-R-0302
Recovered from: LDG-L16-1-008
GIVEN the mappings are loaded and contain the URL pattern WHEN looked up THEN the system SHALL return the mapping, otherwise null. The lookup SHALL have no effect on request handling because it is never called within the servlet.

#### Scenario: LDG-L16-1-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A mapping lookup returns the mapping if present, else nothing; it is unused in request handling.
- **THEN** the system satisfies: GIVEN the mappings are loaded and contain the URL pattern WHEN looked up THEN the system SHALL return the mapping, otherwise null. The lookup SHALL have no effect on request handling because it is never called within the servlet.

### Requirement: , on construction of the storefront component [LDG-L2-4-001]
ID: SWHJ9-R-1266
Recovered from: LDG-L2-4-001
The system SHALL, on construction of the storefront component manager, obtain the shared service locator instance. GIVEN the service locator's static initialization failed WHEN the manager is constructed THEN the obtained instance SHALL be null, with no checked error raised.

#### Scenario: LDG-L2-4-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** When the storefront component manager starts, it gets the shared service locator; if that locator failed to initialize, it gets nothing (null).
- **THEN** the system satisfies: , on construction of the storefront component manager, obtain the shared service locator instance. GIVEN the service locator's static initialization failed WHEN the manager is constructed THEN the obtained instance SHALL be null, with no checked error raised.

### Requirement: look up a category's name and description [LDG-L2-6-001]
ID: SWHJ9-R-1267
Recovered from: LDG-L2-6-001
The system SHALL look up a category's name and description by joining category to its locale-specific details on the category id, filtered by the requested locale and category id.

#### Scenario: LDG-L2-6-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Category lookup returns the name and description of one category in the requested locale.
- **THEN** the system satisfies: look up a category's name and description by joining category to its locale-specific details on the category id, filtered by the requested locale and category id.

### Requirement: list categories (id, name, description) for a [LDG-L2-6-002]
ID: SWHJ9-R-1268
Recovered from: LDG-L2-6-002
The system SHALL list categories (id, name, description) for a locale ordered by name.

#### Scenario: LDG-L2-6-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Category lists are sorted by name.
- **THEN** the system satisfies: list categories (id, name, description) for a locale ordered by name.

### Requirement: look up a product's name and description [LDG-L2-6-003]
ID: SWHJ9-R-1269
Recovered from: LDG-L2-6-003
The system SHALL look up a product's name and description by joining product to its locale-specific details, filtered by the requested locale and product id.

#### Scenario: LDG-L2-6-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Product lookup returns name and description in the requested locale.
- **THEN** the system satisfies: look up a product's name and description by joining product to its locale-specific details, filtered by the requested locale and product id.

### Requirement: list the products of a category (product [LDG-L2-6-004]
ID: SWHJ9-R-1270
Recovered from: LDG-L2-6-004
The system SHALL list the products of a category (product id, name, description) for a locale ordered by name.

#### Scenario: LDG-L2-6-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Products in a category are sorted by name.
- **THEN** the system satisfies: list the products of a category (product id, name, description) for a locale ordered by name.

### Requirement: look up an item by joining item, [LDG-L2-6-005]
ID: SWHJ9-R-1271
Recovered from: LDG-L2-6-005
The system SHALL look up an item by joining item, item details, product details and product with matching locale, returning category id, product id, name, image, description, attributes 1 to 5, list price and unit cost, filtered by locale and item id.

#### Scenario: LDG-L2-6-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Item lookup returns the full item detail in the requested locale.
- **THEN** the system satisfies: look up an item by joining item, item details, product details and product with matching locale, returning category id, product id, name, image, description, attributes 1 to 5, list price and unit cost, filtered by locale and item id.

### Requirement: list the items of a product (category [LDG-L2-6-006]
ID: SWHJ9-R-1272
Recovered from: LDG-L2-6-006
The system SHALL list the items of a product (category id, name, item id, image, description, attributes 1 to 5, list price, unit cost) filtered by locale and product id, with no ordering.

#### Scenario: LDG-L2-6-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Items of a product are listed unsorted.
- **THEN** the system satisfies: list the items of a product (category id, name, item id, image, description, attributes 1 to 5, list price, unit cost) filtered by locale and product id, with no ordering.

### Requirement: search items filtered by locale, matching case-insensitively [LDG-L2-6-007]
ID: SWHJ9-R-1273
Recovered from: LDG-L2-6-007
The system SHALL search items filtered by locale, matching case-insensitively with like on name, category id or item description, with two like placeholders per field.

#### Scenario: LDG-L2-6-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Item search matches keywords against name, category and description regardless of case.
- **THEN** the system satisfies: search items filtered by locale, matching case-insensitively with like on name, category id or item description, with two like placeholders per field.

### Requirement: , GIVEN the service locator fails looking [LDG-L2-6-008]
ID: SWHJ9-R-1274
Recovered from: LDG-L2-6-008
The system SHALL, GIVEN the service locator fails looking up the catalog data source, WHEN the lookup runs, THEN raise a catalog system error with message prefix `NamingException while looking up DB context : ` followed by the locator message.

#### Scenario: LDG-L2-6-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A failed data source lookup raises a catalog system error.
- **THEN** the system satisfies: , GIVEN the service locator fails looking up the catalog data source, WHEN the lookup runs, THEN raise a catalog system error with message prefix `NamingException while looking up DB context : ` followed by the locator message.

### Requirement: return a category with the given id, [LDG-L2-6-009]
ID: SWHJ9-R-1275
Recovered from: LDG-L2-6-009
The system SHALL return a category with the given id, name and description WHEN the query returns a row, and return null otherwise. GIVEN a SQL error WHEN fetching a category THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

#### Scenario: LDG-L2-6-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Category fetch returns the category or nothing; database errors raise a system error.
- **THEN** the system satisfies: return a category with the given id, name and description WHEN the query returns a row, and return null otherwise. GIVEN a SQL error WHEN fetching a category THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

### Requirement: build a page of categories starting at [LDG-L2-6-010]
ID: SWHJ9-R-0312
Recovered from: LDG-L2-6-010
The system SHALL build a page of categories starting at start (id trimmed) WHEN start >= 0 and row start+1 exists, otherwise return the empty page. The system SHALL keep collecting rows while another row exists and --count > 0, always taking at least one row even if count <= 0, and flag whether another row followed. GIVEN a SQL error WHEN fetching categories THEN the system SHALL print the stack trace and raise a catalog system error with message prefix `SQLException: `. GIVEN a SQL error in any getter THEN connection, statement and result set are closed only on the success path and are not closed on error.

#### Scenario: LDG-L2-6-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Category paging with a next-page flag; errors raise a system error and leak resources.
- **THEN** the system satisfies: build a page of categories starting at start (id trimmed) WHEN start >= 0 and row start+1 exists, otherwise return the empty page. The system SHALL keep collecting rows while another row exists and --count > 0, always taking at least one row even if count <= 0, and flag whether another row followed. GIVEN a SQL error WHEN fetching categories THEN the system SHALL print the stack trace and raise a catalog system error with message prefix `SQLException: `. GIVEN a SQL error in any getter THEN connection, statement and result set are closed only on the success path and are not closed on error.

### Requirement: return a product with id, name and [LDG-L2-6-011]
ID: SWHJ9-R-1276
Recovered from: LDG-L2-6-011
The system SHALL return a product with id, name and description WHEN the query returns a row, otherwise null. GIVEN a SQL error WHEN fetching a product THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

#### Scenario: LDG-L2-6-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Product fetch returns the product or nothing; database errors raise a system error.
- **THEN** the system satisfies: return a product with id, name and description WHEN the query returns a row, otherwise null. GIVEN a SQL error WHEN fetching a product THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

### Requirement: build a page of products with id, [LDG-L2-6-012]
ID: SWHJ9-R-1277
Recovered from: LDG-L2-6-012
The system SHALL build a page of products with id, name and description all trimmed WHEN start >= 0 and row start+1 exists, otherwise return the empty page. The system SHALL keep collecting while a next row exists and --count > 0, and report whether more rows follow. GIVEN a SQL error WHEN fetching products THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

#### Scenario: LDG-L2-6-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Product paging with next-page flag; database errors raise a system error.
- **THEN** the system satisfies: build a page of products with id, name and description all trimmed WHEN start >= 0 and row start+1 exists, otherwise return the empty page. The system SHALL keep collecting while a next row exists and --count > 0, and report whether more rows follow. GIVEN a SQL error WHEN fetching products THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

### Requirement: , WHEN the query returns a row, [LDG-L2-6-013]
ID: SWHJ9-R-0313
Recovered from: LDG-L2-6-013
The system SHALL, WHEN the query returns a row, build an item with category id trimmed, product id trimmed, name untrimmed, the supplied item id, image trimmed, description and attributes 1 to 5 untrimmed, and list price and unit cost read as doubles; otherwise return null. GIVEN a SQL error WHEN fetching an item THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

#### Scenario: LDG-L2-6-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Item fetch returns the item or nothing; database errors raise a system error.
- **THEN** the system satisfies: , WHEN the query returns a row, build an item with category id trimmed, product id trimmed, name untrimmed, the supplied item id, image trimmed, description and attributes 1 to 5 untrimmed, and list price and unit cost read as doubles; otherwise return null. GIVEN a SQL error WHEN fetching an item THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

### Requirement: build a page of items using the [LDG-L2-6-014]
ID: SWHJ9-R-0314
Recovered from: LDG-L2-6-014
The system SHALL build a page of items using the given product id WHEN start >= 0 and row start+1 exists, otherwise return the empty page. The system SHALL keep collecting while a next row exists and --count > 0, and report whether more rows follow. Each item SHALL have the supplied product id, trimmed category id, untrimmed name, trimmed item id and trimmed image. GIVEN a SQL error WHEN fetching items THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

#### Scenario: LDG-L2-6-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Item paging with next-page flag; database errors raise a system error.
- **THEN** the system satisfies: build a page of items using the given product id WHEN start >= 0 and row start+1 exists, otherwise return the empty page. The system SHALL keep collecting while a next row exists and --count > 0, and report whether more rows follow. Each item SHALL have the supplied product id, trimmed category id, untrimmed name, trimmed item id and trimmed image. GIVEN a SQL error WHEN fetching items THEN the system SHALL raise a catalog system error with message prefix `SQLException: `.

### Requirement: , WHEN the generic catalog access starts, [LDG-L2-6-015]
ID: SWHJ9-R-0315
Recovered from: LDG-L2-6-015
The system SHALL, WHEN the generic catalog access starts, look up the SQL URL and database name and load SQL statements from the URL stream with a validating, namespace-aware parser, tracing `DAO SQL statements used: ` when tracing is on. GIVEN any exception during startup THEN the system SHALL print the error and raise a catalog system error carrying its message.

#### Scenario: LDG-L2-6-015 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Statements are loaded from configured XML at startup; failure raises a system error.
- **THEN** the system satisfies: , WHEN the generic catalog access starts, look up the SQL URL and database name and load SQL statements from the URL stream with a validating, namespace-aware parser, tracing `DAO SQL statements used: ` when tracing is on. GIVEN any exception during startup THEN the system SHALL print the error and raise a catalog system error carrying its message.

### Requirement: , WHEN created with a file name, [LDG-L2-6-016]
ID: SWHJ9-R-2864
Recovered from: LDG-L2-6-016
The system SHALL, WHEN created with a file name, load SQL statements from that file for the database, tracing when tracing is on. GIVEN an exception THEN the system SHALL print the stack trace, also print the message to standard error, and raise a catalog system error.

#### Scenario: LDG-L2-6-016 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Statements load from a named file; failure is reported and raises a system error.
- **THEN** the system satisfies: , WHEN created with a file name, load SQL statements from that file for the database, tracing when tracing is on. GIVEN an exception THEN the system SHALL print the stack trace, also print the message to standard error, and raise a catalog system error.

### Requirement: , GIVEN a naming exception looking up [LDG-L2-6-017]
ID: SWHJ9-R-1278
Recovered from: LDG-L2-6-017
The system SHALL, GIVEN a naming exception looking up the data source, raise a catalog system error with message prefix `NamingException while looking up DB context : `.

#### Scenario: LDG-L2-6-017 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A failed data source lookup raises a catalog system error.
- **THEN** the system satisfies: , GIVEN a naming exception looking up the data source, raise a catalog system error with message prefix `NamingException while looking up DB context : `.

### Requirement: hold the customer's selected locale in the [LDG-L2-9-001]
ID: SWHJ9-R-1279
Recovered from: LDG-L2-9-001
The system SHALL hold the customer's selected locale in the session under the attribute key `com.sun.j2ee.blueprints.waf.LOCALE`.

#### Scenario: LDG-L2-9-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The chosen language is remembered in the user's session under a fixed key.
- **THEN** the system satisfies: hold the customer's selected locale in the session under the attribute key `com.sun.j2ee.blueprints.waf.LOCALE`.

### Requirement: , before parsing the locale, create a [LDG-L2-9-002]
ID: SWHJ9-R-0316
Recovered from: LDG-L2-9-002
The system SHALL, before parsing the locale, create a session if none exists and read the request parameter `locale`. GIVEN the `locale` parameter converts to a non-null locale WHEN the change is requested THEN the system SHALL store the locale in the session and return a change-locale event carrying it. GIVEN the locale converts to null WHEN the change is requested THEN the system SHALL fail with an action error with message `ChangeLocaleAction: Unable to change language to ` followed by the locale string.

#### Scenario: LDG-L2-9-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Changing language reads the locale parameter, saves a valid locale in the session, and fails with an error message if the locale is invalid.
- **THEN** the system satisfies: , before parsing the locale, create a session if none exists and read the request parameter `locale`. GIVEN the `locale` parameter converts to a non-null locale WHEN the change is requested THEN the system SHALL store the locale in the session and return a change-locale event carrying it. GIVEN the locale converts to null WHEN the change is requested THEN the system SHALL fail with an action error with message `ChangeLocaleAction: Unable to change language to ` followed by the locale string.

### Requirement: start the screen flow manager with an [LDG-L2-9-003]
ID: SWHJ9-R-0317
Recovered from: LDG-L2-9-003
The system SHALL start the screen flow manager with an empty screens map.

#### Scenario: LDG-L2-9-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** On creation, the screen flow manager has no screens defined.
- **THEN** the system satisfies: start the screen flow manager with an empty screens map.

### Requirement: on initialisation load URL mappings from the [LDG-L2-9-004]
ID: SWHJ9-R-0318
Recovered from: LDG-L2-9-004
The system SHALL on initialisation load URL mappings from the servlet context attribute (not the XML), then load screen flow data from `/WEB-INF/mappings.xml` and take the default screen and exception mappings. GIVEN a malformed URL WHEN loading THEN the system SHALL log it to stderr and proceed with a null URL. GIVEN the mappings resource is missing WHEN loading THEN the system SHALL fail with an unhandled NullPointerException.

#### Scenario: LDG-L2-9-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** At startup, screen flow is loaded from the mappings file; a malformed URL is logged and ignored, a missing file causes a failure.
- **THEN** the system satisfies: on initialisation load URL mappings from the servlet context attribute (not the XML), then load screen flow data from `/WEB-INF/mappings.xml` and take the default screen and exception mappings. GIVEN a malformed URL WHEN loading THEN the system SHALL log it to stderr and proceed with a null URL. GIVEN the mappings resource is missing WHEN loading THEN the system SHALL fail with an unhandled NullPointerException.

### Requirement: return the URL mapping for a pattern [LDG-L2-9-005]
ID: SWHJ9-R-1280
Recovered from: LDG-L2-9-005
The system SHALL return the URL mapping for a pattern WHEN URL mappings exist and contain the pattern, and otherwise SHALL return null.

#### Scenario: LDG-L2-9-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A URL mapping is returned only if it exists; otherwise nothing.
- **THEN** the system satisfies: return the URL mapping for a pattern WHEN URL mappings exist and contain the pattern, and otherwise SHALL return null.

### Requirement: return the screen mapped to a given [LDG-L2-9-006]
ID: SWHJ9-R-1281
Recovered from: LDG-L2-9-006
The system SHALL return the screen mapped to a given exception class name.

#### Scenario: LDG-L2-9-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Each exception class name maps to an error screen.
- **THEN** the system satisfies: return the screen mapped to a given exception class name.

### Requirement: take the screen name as the substring [LDG-L2-9-007]
ID: SWHJ9-R-0319
Recovered from: LDG-L2-9-007
The system SHALL take the screen name as the substring after the last `/` of the request URI (the whole URI if none); the default screen is never used. GIVEN a mapping exists and does not use a flow handler WHEN forwarding THEN the current screen SHALL be the mapping's screen. GIVEN the mapping uses a flow handler WHEN forwarding THEN the system SHALL load and instantiate the handler, run start, process flow and end, take the result screen from the mapping and, if null, use the flow result; on exception it SHALL log `ScreenFlowManager caught loading handler: ` to stderr, swallow it and leave the current screen as the empty string. GIVEN the current screen is null WHEN forwarding THEN the system SHALL log to stderr and throw a RuntimeException `Screen not found for ` plus the selected name. WHEN otherwise THEN the system SHALL forward the request to `/` plus the current screen.

#### Scenario: LDG-L2-9-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The next screen is chosen from the last part of the URL, via the mapping or a flow handler, and the request is forwarded there; a null screen is an error.
- **THEN** the system satisfies: take the screen name as the substring after the last `/` of the request URI (the whole URI if none); the default screen is never used. GIVEN a mapping exists and does not use a flow handler WHEN forwarding THEN the current screen SHALL be the mapping's screen. GIVEN the mapping uses a flow handler WHEN forwarding THEN the system SHALL load and instantiate the handler, run start, process flow and end, take the result screen from the mapping and, if null, use the flow result; on exception it SHALL log `ScreenFlowManager caught loading handler: ` to stderr, swallow it and leave the current screen as the empty string. GIVEN the current screen is null WHEN forwarding THEN the system SHALL log to stderr and throw a RuntimeException `Screen not found for ` plus the selected name. WHEN otherwise THEN the system SHALL forward the request to `/` plus the current screen.

### Requirement: no URL mapping exists for the screen [LDG-L2-9-008]
ID: SWHJ9-R-0320
Recovered from: LDG-L2-9-008
GIVEN no URL mapping exists for the screen name WHEN forwarding THEN the system SHALL leave the current screen as the empty string and forward the request to `/` with no error.

#### Scenario: LDG-L2-9-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** An unmapped screen name forwards to the root without error.
- **THEN** the system satisfies: GIVEN no URL mapping exists for the screen name WHEN forwarding THEN the system SHALL leave the current screen as the empty string and forward the request to `/` with no error.

### Requirement: , for a throwable, return `/` plus [LDG-L2-9-009]
ID: SWHJ9-R-2865
Recovered from: LDG-L2-9-009
The system SHALL, for a throwable, return `/` plus the screen of the first mapped exception class assignable from the throwable's class, and null if none match. GIVEN an exception class cannot be loaded WHEN checking THEN the system SHALL log it to stderr and skip it. WHEN each exception class is checked THEN the system SHALL log `Checking exception: ` and, on a match, `ScreenFlowManager: found exception for ... matches` to stderr.

#### Scenario: LDG-L2-9-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Errors are mapped to the first matching error screen, with diagnostics logged.
- **THEN** the system satisfies: , for a throwable, return `/` plus the screen of the first mapped exception class assignable from the throwable's class, and null if none match. GIVEN an exception class cannot be loaded WHEN checking THEN the system SHALL log it to stderr and skip it. WHEN each exception class is checked THEN the system SHALL log `Checking exception: ` and, on a match, `ScreenFlowManager: found exception for ... matches` to stderr.

### Requirement: return the current screen stored in the [LDG-L2-9-010]
ID: SWHJ9-R-1282
Recovered from: LDG-L2-9-010
The system SHALL return the current screen stored in the session.

#### Scenario: LDG-L2-9-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The current screen is read from the session.
- **THEN** the system satisfies: return the current screen stored in the session.

### Requirement: the tag body is non-null and not [LDG-L2-9-011]
ID: SWHJ9-R-0321
Recovered from: LDG-L2-9-011
GIVEN the tag body is non-null and not blank after trimming WHEN the tag body ends THEN the system SHALL set the input tag's name to the untrimmed body; it SHALL clear the body and skip the body regardless. GIVEN a missing parent input tag and a non-blank body THEN the system SHALL fail with a NullPointerException.

#### Scenario: LDG-L2-9-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A name tag sets the input's name from its body when not blank.
- **THEN** the system satisfies: GIVEN the tag body is non-null and not blank after trimming WHEN the tag body ends THEN the system SHALL set the input tag's name to the untrimmed body; it SHALL clear the body and skip the body regardless. GIVEN a missing parent input tag and a non-blank body THEN the system SHALL fail with a NullPointerException.

### Requirement: a default screen is not set WHEN [LDG-L2-9-012]
ID: SWHJ9-R-0322
Recovered from: LDG-L2-9-012
GIVEN a default screen is not set WHEN the manager starts THEN the system SHALL hold the default screen as an empty string.

#### Scenario: LDG-L2-9-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The default screen starts empty.
- **THEN** the system satisfies: GIVEN a default screen is not set WHEN the manager starts THEN the system SHALL hold the default screen as an empty string.

### Requirement: the default screen is set THEN the [LDG-L2-9-013]
ID: SWHJ9-R-0323
Recovered from: LDG-L2-9-013
WHEN the default screen is set THEN the system SHALL replace the default screen with the given value.

#### Scenario: LDG-L2-9-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Setting the default screen overwrites the previous one.
- **THEN** the system satisfies: WHEN the default screen is set THEN the system SHALL replace the default screen with the given value.

### Requirement: , for a value tag whose body [LDG-L2-10-001]
ID: SWHJ9-R-0303
Recovered from: LDG-L2-10-001
The system SHALL, for a value tag whose body is non-null and not blank after trimming, set the value of the enclosing input tag to the untrimmed body, and otherwise leave the input value unchanged. The system SHALL always clear the body content and skip the body after processing. GIVEN a value tag with no enclosing input tag WHEN the body is non-blank THEN the system SHALL fail with a NullPointerException.

#### Scenario: LDG-L2-10-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A value tag copies its non-blank text into the enclosing input tag, then discards its body. Without an enclosing input tag and with non-blank text, it fails.
- **THEN** the system satisfies: , for a value tag whose body is non-null and not blank after trimming, set the value of the enclosing input tag to the untrimmed body, and otherwise leave the input value unchanged. The system SHALL always clear the body content and skip the body after processing. GIVEN a value tag with no enclosing input tag WHEN the body is non-blank THEN the system SHALL fail with a NullPointerException.

### Requirement: use these XML element names in the [LDG-L2-10-002]
ID: SWHJ9-R-1262
Recovered from: LDG-L2-10-002
The system SHALL use these XML element names in the screen definitions file: `url-mapping`, `screen-definition`, `language`, `template`, `default-template`, `result`, `screen`, `useRequestHandler`, `useFlowHandler`, `class`, `request-handler-class`, `handler-result`, `flow-handler`.

#### Scenario: LDG-L2-10-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The screen definitions file uses a fixed set of XML element names.
- **THEN** the system satisfies: use these XML element names in the screen definitions file: `url-mapping`, `screen-definition`, `language`, `template`, `default-template`, `result`, `screen`, `useRequestHandler`, `useFlowHandler`, `class`, `request-handler-class`, `handler-result`, `flow-handler`.

### Requirement: use these screen definition attribute and element [LDG-L2-10-003]
ID: SWHJ9-R-1263
Recovered from: LDG-L2-10-003
The system SHALL use these screen definition attribute and element names: `key`, `value`, `direct`, `screen`, `name`, `url`, `parameter`.

#### Scenario: LDG-L2-10-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The screen definitions file uses a fixed set of attribute and element names.
- **THEN** the system satisfies: use these screen definition attribute and element names: `key`, `value`, `direct`, `screen`, `name`, `url`, `parameter`.

### Requirement: return the normalized root element WHEN the [LDG-L2-10-004]
ID: SWHJ9-R-0304
Recovered from: LDG-L2-10-004
The system SHALL return the normalized root element WHEN the XML at the URL parses successfully. GIVEN any exception while opening or parsing WHEN it is a parse exception THEN the system SHALL print to stderr `ScreenFlowXmlDAO ** Parsing error`, `, line ` N, `, uri ` X in one line, then `ScreenFlowXmlDAO error: ` followed by the message, and return null. GIVEN any other exception THEN the system SHALL print `ScreenFlowXmlDAO error: ` followed by the exception and return null.

#### Scenario: LDG-L2-10-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A screen definitions file is parsed and its root returned. On failure an error is printed and nothing is returned.
- **THEN** the system satisfies: return the normalized root element WHEN the XML at the URL parses successfully. GIVEN any exception while opening or parsing WHEN it is a parse exception THEN the system SHALL print to stderr `ScreenFlowXmlDAO ** Parsing error`, `, line ` N, `, uri ` X in one line, then `ScreenFlowXmlDAO error: ` followed by the message, and return null. GIVEN any other exception THEN the system SHALL print `ScreenFlowXmlDAO error: ` followed by the exception and return null.

### Requirement: return the screens built from the root [LDG-L2-10-005]
ID: SWHJ9-R-1264
Recovered from: LDG-L2-10-005
The system SHALL return the screens built from the root element WHEN the document loads with a non-null root, and otherwise SHALL return null.

#### Scenario: LDG-L2-10-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Screens are built from the loaded file. If the file did not load, nothing is returned.
- **THEN** the system satisfies: return the screens built from the root element WHEN the document loads with a non-null root, and otherwise SHALL return null.

### Requirement: map a language to its url WHEN [LDG-L2-10-006]
ID: SWHJ9-R-0305
Recovered from: LDG-L2-10-006
The system SHALL map a language to its url WHEN language and url are non-null and the language is not already mapped. Absent attributes yield an empty string and are accepted. GIVEN a language already mapped, or a null language or url, THEN the system SHALL log `*** Non Fatal errror: ScreenDefinitions for language ` followed by the language and ` defined more than once in screen definitions file`, and ignore the duplicate.

#### Scenario: LDG-L2-10-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Each language maps to one screen definitions url. A duplicate is logged and ignored.
- **THEN** the system satisfies: map a language to its url WHEN language and url are non-null and the language is not already mapped. Absent attributes yield an empty string and are accepted. GIVEN a language already mapped, or a null language or url, THEN the system SHALL log `*** Non Fatal errror: ScreenDefinitions for language ` followed by the language and ` defined more than once in screen definitions file`, and ignore the duplicate.

### Requirement: , WHEN the default-template value is null, [LDG-L2-10-007]
ID: SWHJ9-R-0306
Recovered from: LDG-L2-10-007
The system SHALL, WHEN the default-template value is null, log `*** ScreenDefinitionDAO error: ` followed by ` Default Template not Defined.` and return null. This check is effectively unreachable because an absent value gives an empty string. The system SHALL load templates first, then add each screen element with its name, template attribute and parameters WHEN the name is not already defined. GIVEN a duplicate screen name THEN the system SHALL log `*** Non Fatal errror: Screen ` followed by the name and ` defined more than once in screen definitions file` and keep the first. GIVEN a screen with no template or name attribute THEN the system SHALL use empty strings with no validation.

#### Scenario: LDG-L2-10-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Screens are built with their template and parameters. Duplicate screens are logged and the first is kept. Missing names or templates are not validated.
- **THEN** the system satisfies: , WHEN the default-template value is null, log `*** ScreenDefinitionDAO error: ` followed by ` Default Template not Defined.` and return null. This check is effectively unreachable because an absent value gives an empty string. The system SHALL load templates first, then add each screen element with its name, template attribute and parameters WHEN the name is not already defined. GIVEN a duplicate screen name THEN the system SHALL log `*** Non Fatal errror: Screen ` followed by the name and ` defined more than once in screen definitions file` and keep the first. GIVEN a screen with no template or name attribute THEN the system SHALL use empty strings with no validation.

### Requirement: add each template element whose name is [LDG-L2-10-008]
ID: SWHJ9-R-0307
Recovered from: LDG-L2-10-008
The system SHALL add each template element whose name is not already defined, with the name from its name attribute (empty string if absent) and the url from its url subtag (empty string if none). GIVEN a duplicate template name THEN the system SHALL log `*** Non Fatal errror: Template ` followed by the name and ` defined more than once in screen definitions file` and ignore the duplicate.

#### Scenario: LDG-L2-10-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Templates are registered by name with a url. Duplicates are logged and ignored.
- **THEN** the system satisfies: add each template element whose name is not already defined, with the name from its name attribute (empty string if absent) and the url from its url subtag (empty string if none). GIVEN a duplicate template name THEN the system SHALL log `*** Non Fatal errror: Template ` followed by the name and ` defined more than once in screen definitions file` and ignore the duplicate.

### Requirement: add a parameter for each child named [LDG-L2-10-009]
ID: SWHJ9-R-0308
Recovered from: LDG-L2-10-009
The system SHALL add a parameter for each child named parameter that is an element with a key not yet seen. GIVEN a duplicate key THEN the system SHALL log `*** Non Fatal errror: Parameter ` followed by the key and ` is defined more than once`, and keep the first. The system SHALL set the direct flag to true WHEN the direct attribute equals `true`, and otherwise to false.

#### Scenario: LDG-L2-10-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Parameters are registered by key. Duplicates are logged and the first is kept. A parameter is direct only when its direct attribute is true.
- **THEN** the system satisfies: add a parameter for each child named parameter that is an element with a key not yet seen. GIVEN a duplicate key THEN the system SHALL log `*** Non Fatal errror: Parameter ` followed by the key and ` is defined more than once`, and keep the first. The system SHALL set the direct flag to true WHEN the direct attribute equals `true`, and otherwise to false.

### Requirement: return the value of the first child [LDG-L2-10-010]
ID: SWHJ9-R-0309
Recovered from: LDG-L2-10-010
The system SHALL return the value of the first child of a matching child WHEN that value is non-null, and otherwise an empty string. GIVEN a matching child with no first child THEN the system SHALL fail with a NullPointerException.

#### Scenario: LDG-L2-10-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A subtag's text is read, or an empty string if none. A matching child with no content causes an error.
- **THEN** the system satisfies: return the value of the first child of a matching child WHEN that value is non-null, and otherwise an empty string. GIVEN a matching child with no first child THEN the system SHALL fail with a NullPointerException.

### Requirement: return the attribute value of the first [LDG-L2-10-011]
ID: SWHJ9-R-1265
Recovered from: LDG-L2-10-011
The system SHALL return the attribute value of the first matching child element of the tag, and otherwise an empty string.

#### Scenario: LDG-L2-10-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** An attribute of a subtag is read, or an empty string if none.
- **THEN** the system satisfies: return the attribute value of the first matching child element of the tag, and otherwise an empty string.

### Requirement: return the first text of a matching [LDG-L2-10-012]
ID: SWHJ9-R-0310
Recovered from: LDG-L2-10-012
The system SHALL return the first text of a matching subtag whose first child has a non-null value, and otherwise an empty string. GIVEN a matching subtag with no first child THEN the system SHALL fail with a NullPointerException.

#### Scenario: LDG-L2-10-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A subtag's text is read, or an empty string if none. A matching subtag with no content causes an error.
- **THEN** the system satisfies: return the first text of a matching subtag whose first child has a non-null value, and otherwise an empty string. GIVEN a matching subtag with no first child THEN the system SHALL fail with a NullPointerException.

### Requirement: return the value of the first child [LDG-L2-10-013]
ID: SWHJ9-R-0311
Recovered from: LDG-L2-10-013
The system SHALL return the value of the first child of the element with the tag name WHEN that value is non-null, and otherwise an empty string. GIVEN a default-template element that is empty or absent THEN the system SHALL use the empty string as the default template.

#### Scenario: LDG-L2-10-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A tag's text is read, or an empty string if none. An empty or missing default template becomes an empty string.
- **THEN** the system satisfies: return the value of the first child of the element with the tag name WHEN that value is non-null, and otherwise an empty string. GIVEN a default-template element that is empty or absent THEN the system SHALL use the empty string as the default template.

### Requirement: split a catalog search query on whitespace [LDG-L3-4-001]
ID: SWHJ9-R-1288
Recovered from: LDG-L3-4-001
The system SHALL split a catalog search query on whitespace into a set of keywords so that duplicate tokens collapse. GIVEN the query yields no keywords WHEN searching THEN the system SHALL return the empty page without querying. The system SHALL bind the locale string as the first parameter, then the lower-cased keywords each wrapped in `%` three times in sequence, once per section, giving a case-insensitive contains match.

#### Scenario: LDG-L3-4-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Search words are split on spaces, duplicates ignored. No words gives an empty result with no database query. Matching is case-insensitive and finds words contained anywhere in the text.
- **THEN** the system satisfies: split a catalog search query on whitespace into a set of keywords so that duplicate tokens collapse. GIVEN the query yields no keywords WHEN searching THEN the system SHALL return the empty page without querying. The system SHALL bind the locale string as the first parameter, then the lower-cased keywords each wrapped in `%` three times in sequence, once per section, giving a case-insensitive contains match.

### Requirement: build the search SQL from fragments 0, [LDG-L3-4-002]
ID: SWHJ9-R-0329
Recovered from: LDG-L3-4-002
The system SHALL build the search SQL from fragments 0, 1, (2 repeated keywords-1 times), 3, (4 repeated keywords-1 times), 5, (6 repeated keywords-1 times), 7, where fragments 1, 3, 5 and 7 appear once. The keyword-count greater-than-zero test is always true once keywords exist, so the branch is redundant. The system SHALL execute the statement with a scroll-insensitive read-only result set.

#### Scenario: LDG-L3-4-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The search query is assembled from fixed pieces, repeated per extra keyword, and read as a scrollable read-only result.
- **THEN** the system satisfies: build the search SQL from fragments 0, 1, (2 repeated keywords-1 times), 3, (4 repeated keywords-1 times), 5, (6 repeated keywords-1 times), 7, where fragments 1, 3, 5 and 7 appear once. The keyword-count greater-than-zero test is always true once keywords exist, so the branch is redundant. The system SHALL execute the statement with a scroll-insensitive read-only result set.

### Requirement: start >= 0 and the row at [LDG-L3-4-003]
ID: SWHJ9-R-0330
Recovered from: LDG-L3-4-003
GIVEN start >= 0 and the row at start+1 exists WHEN searching THEN the system SHALL return a page of items with trimmed fields, with start and hasNext, reading at least one row and continuing while more rows exist and the remaining count after decrement is above 0, so a count <= 0 still returns one item; hasNext reflects whether a further row exists, and is false if count is exhausted exactly at the final row. OTHERWISE the system SHALL return the empty page. The result set, statement and connection SHALL be closed only on the success path.

#### Scenario: LDG-L3-4-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A search returns a page of items from the start position; at least one item is returned even if the requested count is zero or negative. Otherwise it returns an empty page.
- **THEN** the system satisfies: GIVEN start >= 0 and the row at start+1 exists WHEN searching THEN the system SHALL return a page of items with trimmed fields, with start and hasNext, reading at least one row and continuing while more rows exist and the remaining count after decrement is above 0, so a count <= 0 still returns one item; hasNext reflects whether a further row exists, and is false if count is exhausted exactly at the final row. OTHERWISE the system SHALL return the empty page. The result set, statement and connection SHALL be closed only on the success path.

### Requirement: a SQLException occurs during search THEN the [LDG-L3-4-004]
ID: SWHJ9-R-0331
Recovered from: LDG-L3-4-004
WHEN a SQLException occurs during search THEN the system SHALL throw a catalog system exception with message `SQLException: ` followed by the SQL exception message. The connection, statement and result set SHALL NOT be closed on error; they are closed only on success.

#### Scenario: LDG-L3-4-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A database error during search is reported with the prefix `SQLException: `; resources are not released on failure.
- **THEN** the system satisfies: WHEN a SQLException occurs during search THEN the system SHALL throw a catalog system exception with message `SQLException: ` followed by the SQL exception message. The connection, statement and result set SHALL NOT be closed on error; they are closed only on success.

### Requirement: the category query returns a first row [LDG-L3-4-005]
ID: SWHJ9-R-1289
Recovered from: LDG-L3-4-005
GIVEN the category query returns a first row WHEN getting a category THEN the system SHALL return a category with the given id and the name and description from the row; OTHERWISE it SHALL return null. The statement SHALL be printed when TRACE is on. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

#### Scenario: LDG-L3-4-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A category is returned with its name and description, or nothing if not found. Database errors are reported with the prefix `SQLException: `.
- **THEN** the system satisfies: GIVEN the category query returns a first row WHEN getting a category THEN the system SHALL return a category with the given id and the name and description from the row; OTHERWISE it SHALL return null. The statement SHALL be printed when TRACE is on. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

### Requirement: start >= 0 and row start+1 exists [LDG-L3-4-006]
ID: SWHJ9-R-0332
Recovered from: LDG-L3-4-006
GIVEN start >= 0 and row start+1 exists WHEN listing categories THEN the system SHALL return a page of categories (id trimmed, name, description) up to count with hasNext; OTHERWISE an empty page. The statement SHALL be printed when TRACE is on. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message. The connection, statement and result set SHALL always be closed when work finishes or fails.

#### Scenario: LDG-L3-4-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Categories are listed in pages; database errors are reported with prefix `SQLException: `; resources are always released.
- **THEN** the system satisfies: GIVEN start >= 0 and row start+1 exists WHEN listing categories THEN the system SHALL return a page of categories (id trimmed, name, description) up to count with hasNext; OTHERWISE an empty page. The statement SHALL be printed when TRACE is on. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message. The connection, statement and result set SHALL always be closed when work finishes or fails.

### Requirement: the product query returns a first row [LDG-L3-4-007]
ID: SWHJ9-R-1290
Recovered from: LDG-L3-4-007
GIVEN the product query returns a first row WHEN getting a product THEN the system SHALL return a product with the given id, name and description; OTHERWISE null. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

#### Scenario: LDG-L3-4-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A product is returned with name and description, or nothing if not found; database errors are reported.
- **THEN** the system satisfies: GIVEN the product query returns a first row WHEN getting a product THEN the system SHALL return a product with the given id, name and description; OTHERWISE null. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

### Requirement: start >= 0 and row start+1 exists [LDG-L3-4-008]
ID: SWHJ9-R-1291
Recovered from: LDG-L3-4-008
GIVEN start >= 0 and row start+1 exists WHEN listing products of a category THEN the system SHALL return a page of products (id trimmed, name, description) up to count with hasNext; OTHERWISE an empty page. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

#### Scenario: LDG-L3-4-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Products are listed in pages; database errors are reported.
- **THEN** the system satisfies: GIVEN start >= 0 and row start+1 exists WHEN listing products of a category THEN the system SHALL return a page of products (id trimmed, name, description) up to count with hasNext; OTHERWISE an empty page. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

### Requirement: the item query returns a first row [LDG-L3-4-009]
ID: SWHJ9-R-1292
Recovered from: LDG-L3-4-009
GIVEN the item query returns a first row WHEN getting an item THEN the system SHALL return an item built from the row with the supplied item id; OTHERWISE null. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

#### Scenario: LDG-L3-4-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** An item is returned or nothing if not found; database errors are reported.
- **THEN** the system satisfies: GIVEN the item query returns a first row WHEN getting an item THEN the system SHALL return an item built from the row with the supplied item id; OTHERWISE null. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

### Requirement: start >= 0 and row start+1 exists [LDG-L3-4-010]
ID: SWHJ9-R-0333
Recovered from: LDG-L3-4-010
GIVEN start >= 0 and row start+1 exists WHEN listing items of a product THEN the system SHALL return a page of items up to count with hasNext; OTHERWISE an empty page. Each item's product id SHALL be the supplied product id, not read from the row. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

#### Scenario: LDG-L3-4-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Items of a product are listed in pages, each carrying the requested product id; database errors are reported.
- **THEN** the system satisfies: GIVEN start >= 0 and row start+1 exists WHEN listing items of a product THEN the system SHALL return a page of items up to count with hasNext; OTHERWISE an empty page. Each item's product id SHALL be the supplied product id, not read from the row. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` plus the SQL message.

### Requirement: split the search query on whitespace into [LDG-L3-4-011]
ID: SWHJ9-R-0334
Recovered from: LDG-L3-4-011
The system SHALL split the search query on whitespace into a set of keywords and, GIVEN none are found, return the empty page. The system SHALL bind parameter 0 as the locale string and each keyword wrapped in `%`, not lower-cased, in three consecutive slots per keyword (k1,k1,k1,k2,k2,k2), unlike the Cloudscape variant which binds the whole keyword list three times in sequence.

#### Scenario: LDG-L3-4-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Search words are split on spaces; none gives an empty page. Each word is matched as contained text in three places, without lower-casing.
- **THEN** the system satisfies: split the search query on whitespace into a set of keywords and, GIVEN none are found, return the empty page. The system SHALL bind parameter 0 as the locale string and each keyword wrapped in `%`, not lower-cased, in three consecutive slots per keyword (k1,k1,k1,k2,k2,k2), unlike the Cloudscape variant which binds the whole keyword list three times in sequence.

### Requirement: start >= 0 and row start+1 exists [LDG-L3-4-012]
ID: SWHJ9-R-0335
Recovered from: LDG-L3-4-012
GIVEN start >= 0 and row start+1 exists WHEN searching items THEN the system SHALL return a page of matching items up to count with hasNext, always returning at least one row even when count is 0 or negative, stopping after count items otherwise; OTHERWISE an empty page. The statement SHALL be printed when TRACE is on. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` followed by the SQL exception message, and the connection, statement and result set SHALL be closed afterwards.

#### Scenario: LDG-L3-4-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Search results are paged, with at least one row when the start exists; database errors are reported with prefix `SQLException: ` and resources are released.
- **THEN** the system satisfies: GIVEN start >= 0 and row start+1 exists WHEN searching items THEN the system SHALL return a page of matching items up to count with hasNext, always returning at least one row even when count is 0 or negative, stopping after count items otherwise; OTHERWISE an empty page. The statement SHALL be printed when TRACE is on. WHEN a SQLException occurs THEN the system SHALL throw a catalog system exception with message `SQLException: ` followed by the SQL exception message, and the connection, statement and result set SHALL be closed afterwards.

### Requirement: , WHEN the catalog SQL tool is [LDG-L3-5-001]
ID: SWHJ9-R-1293
Recovered from: LDG-L3-5-001
The system SHALL, WHEN the catalog SQL tool is started with at most `2` command-line arguments, build the catalog data access from the first argument (file name) and second argument (database type) and print the SQL statements. It SHALL print the get-category, get-categories, get-product, get-products, get-item and get-items statements with sample parameters `FR_fr`, `Chien`, `Caniche`, `Medor`. It SHALL then print, for each keyword (`Chien`, `Chat`, `Poisson`), the search-items statement with locale `FR_fr` followed by the keyword twice, and then exit with `0`.

#### Scenario: LDG-L3-5-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog SQL print tool prints all catalog queries with sample French-locale values and a search query per keyword, then exits successfully.
- **THEN** the system satisfies: , WHEN the catalog SQL tool is started with at most `2` command-line arguments, build the catalog data access from the first argument (file name) and second argument (database type) and print the SQL statements. It SHALL print the get-category, get-categories, get-product, get-products, get-item and get-items statements with sample parameters `FR_fr`, `Chien`, `Caniche`, `Medor`. It SHALL then print, for each keyword (`Chien`, `Chat`, `Poisson`), the search-items statement with locale `FR_fr` followed by the keyword twice, and then exit with `0`.

### Requirement: , WHEN any exception occurs, print the [LDG-L3-5-002]
ID: SWHJ9-R-2827
Recovered from: LDG-L3-5-002
The system SHALL, WHEN any exception occurs, print the stack trace and exception to error output and exit with `2`. GIVEN fewer than 2 arguments (0 or 1), WHEN the second or first argument is accessed THEN the resulting index error SHALL be caught, the stack trace printed and exit be `2`, not the usage message. WHEN more than 2 arguments are given THEN the system SHALL print `Usage: ` + class name + ` [file-name] [databas-type]` to error output and exit with `1`. The search-items parameters SHALL be an array of size 1 + 2*keywords: index 0 `FR_fr`, then each keyword (`Chien`, `Chat`, `Poisson`) at positions 2i+1 and 2i+2.

#### Scenario: LDG-L3-5-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Errors exit with 2; too many arguments print usage and exit 1; too few arguments cause an error exit 2 rather than usage. Search parameters are locale then each keyword twice.
- **THEN** the system satisfies: , WHEN any exception occurs, print the stack trace and exception to error output and exit with `2`. GIVEN fewer than 2 arguments (0 or 1), WHEN the second or first argument is accessed THEN the resulting index error SHALL be caught, the stack trace printed and exit be `2`, not the usage message. WHEN more than 2 arguments are given THEN the system SHALL print `Usage: ` + class name + ` [file-name] [databas-type]` to error output and exit with `1`. The search-items parameters SHALL be an array of size 1 + 2*keywords: index 0 `FR_fr`, then each keyword (`Chien`, `Chat`, `Poisson`) at positions 2i+1 and 2i+2.

### Requirement: treat a request whose screen name is [LDG-L3-11-001]
ID: SWHJ9-R-1283
Recovered from: LDG-L3-11-001
The system SHALL treat a request whose screen name is `PREVIOUS` as a request to redisplay the previous screen.

#### Scenario: LDG-L3-11-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A request for the pseudo screen PREVIOUS redisplays the previous screen.
- **THEN** the system satisfies: treat a request whose screen name is `PREVIOUS` as a request to redisplay the previous screen.

### Requirement: enable caching of previous screen attributes and [LDG-L3-11-002]
ID: SWHJ9-R-1284
Recovered from: LDG-L3-11-002
The system SHALL enable caching of previous screen attributes and print `TemplateServlet: Enabled caching of previous screen attributes.` WHEN init parameter `cache_previous_screen_attributes` equals `true` (case-insensitive), otherwise leave it disabled. The system SHALL enable caching of previous screen parameters and print `TemplateServlet: Enabled caching of previous screen parameters.` WHEN init parameter `cache_previous_screen_parameters` equals `true` (case-insensitive), otherwise leave it disabled.

#### Scenario: LDG-L3-11-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Two switches control whether the previous screen's attributes and parameters are remembered; each is on only when set to true, in any letter case.
- **THEN** the system satisfies: enable caching of previous screen attributes and print `TemplateServlet: Enabled caching of previous screen attributes.` WHEN init parameter `cache_previous_screen_attributes` equals `true` (case-insensitive), otherwise leave it disabled. The system SHALL enable caching of previous screen parameters and print `TemplateServlet: Enabled caching of previous screen parameters.` WHEN init parameter `cache_previous_screen_parameters` equals `true` (case-insensitive), otherwise leave it disabled.

### Requirement: use the JVM default locale string as [LDG-L3-11-003]
ID: SWHJ9-R-1285
Recovered from: LDG-L3-11-003
The system SHALL use the JVM default locale string as the default locale WHEN init parameter `default_locale` is absent. The system SHALL split init parameter `locales` on `,` WHEN present and load screen definitions for each locale.

#### Scenario: LDG-L3-11-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The default locale falls back to the JVM default; a comma-separated locale list determines which screen definitions are loaded.
- **THEN** the system satisfies: use the JVM default locale string as the default locale WHEN init parameter `default_locale` is absent. The system SHALL split init parameter `locales` on `,` WHEN present and load screen definitions for each locale.

### Requirement: , WHEN resource `/WEB-INF/screendefinitions_<language>.xml` is not found [LDG-L3-11-004]
ID: SWHJ9-R-1286
Recovered from: LDG-L3-11-004
The system SHALL, WHEN resource `/WEB-INF/screendefinitions_<language>.xml` is not found or its URL is malformed, log to stderr `Template Servlet Error Loading Screen Definitions: URL /WEB-INF/screendefinitions_<language>.xml not found` or `TemplateServlet: malformed URL exception: `, not register the locale and continue initialisation. The system SHALL register screens under the language WHEN the definitions load returns non-null; WHEN null it SHALL log to stderr `Template Servlet Error Loading Screen Definitions: Confirm that file at URL /WEB-INF/screendefinitions_<language>.xml contains the screen definitions` and not register the locale.

#### Scenario: LDG-L3-11-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Missing or empty screen definition files are logged and the locale is skipped; startup continues.
- **THEN** the system satisfies: , WHEN resource `/WEB-INF/screendefinitions_<language>.xml` is not found or its URL is malformed, log to stderr `Template Servlet Error Loading Screen Definitions: URL /WEB-INF/screendefinitions_<language>.xml not found` or `TemplateServlet: malformed URL exception: `, not register the locale and continue initialisation. The system SHALL register screens under the language WHEN the definitions load returns non-null; WHEN null it SHALL log to stderr `Template Servlet Error Loading Screen Definitions: Confirm that file at URL /WEB-INF/screendefinitions_<language>.xml contains the screen definitions` and not register the locale.

### Requirement: handle POST and GET requests identically with [LDG-L3-11-005]
ID: SWHJ9-R-1287
Recovered from: LDG-L3-11-005
The system SHALL handle POST and GET requests identically with the same processing.

#### Scenario: LDG-L3-11-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** POST and GET behave the same.
- **THEN** the system satisfies: handle POST and GET requests identically with the same processing.

### Requirement: remove the current-URL attribute from the session [LDG-L3-11-006]
ID: SWHJ9-R-2866
Recovered from: LDG-L3-11-006
The system SHALL remove the current-URL attribute from the session at the start of each request. The system SHALL use request parameter `locale` in preference to the session locale, and SHALL use the default locale WHEN none is given or no screens are loaded for the resolved locale. The system SHALL derive the screen from the request URI and create a session if absent.

#### Scenario: LDG-L3-11-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Each request clears the stored current URL, picks the locale (parameter, then session, then default) and derives the screen from the URI.
- **THEN** the system satisfies: remove the current-URL attribute from the session at the start of each request. The system SHALL use request parameter `locale` in preference to the session locale, and SHALL use the default locale WHEN none is given or no screens are loaded for the resolved locale. The system SHALL derive the screen from the request URI and create a session if absent.

### Requirement: take the screen name as the text [LDG-L3-11-007]
ID: SWHJ9-R-0324
Recovered from: LDG-L3-11-007
The system SHALL take the screen name as the text between the last `/` and the last `.` of the request URI. GIVEN the URI has no such dot, WHEN processed, THEN the screen name is null and a NullPointerException is thrown unhandled. WHEN the screen name equals `PREVIOUS`, the system SHALL take the screen name from the session's previous-screen value with the part from the last `.` removed, only if a dot exists at index greater than 0; otherwise the name remains `PREVIOUS`. GIVEN no previous screen is stored, THEN a NullPointerException occurs.

#### Scenario: LDG-L3-11-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The screen name comes from the URI; PREVIOUS is replaced by the stored previous screen. Missing pieces cause unhandled errors.
- **THEN** the system satisfies: take the screen name as the text between the last `/` and the last `.` of the request URI. GIVEN the URI has no such dot, WHEN processed, THEN the screen name is null and a NullPointerException is thrown unhandled. WHEN the screen name equals `PREVIOUS`, the system SHALL take the screen name from the session's previous-screen value with the part from the last `.` removed, only if a dot exists at index greater than 0; otherwise the name remains `PREVIOUS`. GIVEN no previous screen is stored, THEN a NullPointerException occurs.

### Requirement: , WHEN PREVIOUS is requested and parameter [LDG-L3-11-008]
ID: SWHJ9-R-0325
Recovered from: LDG-L3-11-008
The system SHALL, WHEN PREVIOUS is requested and parameter caching is enabled, put the saved parameters into the request parameter map; GIVEN no saved map, THEN a NullPointerException occurs, and an UnsupportedOperationException is possible on a locked map. The system SHALL, WHEN PREVIOUS is requested and attribute caching is enabled, set the saved attributes on the request overwriting same-named ones; GIVEN none saved, THEN a NullPointerException occurs.

#### Scenario: LDG-L3-11-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Redisplaying the previous screen restores its cached parameters and attributes.
- **THEN** the system satisfies: , WHEN PREVIOUS is requested and parameter caching is enabled, put the saved parameters into the request parameter map; GIVEN no saved map, THEN a NullPointerException occurs, and an UnsupportedOperationException is possible on a locked map. The system SHALL, WHEN PREVIOUS is requested and attribute caching is enabled, set the saved attributes on the request overwriting same-named ones; GIVEN none saved, THEN a NullPointerException occurs.

### Requirement: , WHEN a non-PREVIOUS request arrives, save [LDG-L3-11-009]
ID: SWHJ9-R-0326
Recovered from: LDG-L3-11-009
The system SHALL, WHEN a non-PREVIOUS request arrives, save the previous screen (screen name plus extension) regardless of caching flags, and copy parameters only when parameter caching is enabled. The system SHALL save request attributes in the session as previous attributes WHEN a normal screen is requested and attribute caching is enabled.

#### Scenario: LDG-L3-11-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Normal requests remember the screen, and optionally its parameters and attributes.
- **THEN** the system satisfies: , WHEN a non-PREVIOUS request arrives, save the previous screen (screen name plus extension) regardless of caching flags, and copy parameters only when parameter caching is enabled. The system SHALL save request attributes in the session as previous attributes WHEN a normal screen is requested and attribute caching is enabled.

### Requirement: , WHEN the screen is null in [LDG-L3-11-010]
ID: SWHJ9-R-0327
Recovered from: LDG-L3-11-010
The system SHALL, WHEN the screen is null in the locale definitions, fall back to the default locale screens and log `Screen not Found loading default from `; GIVEN the default locale has no definitions loaded, THEN a NullPointerException occurs. The system SHALL set the current screen attribute whenever a screen is found, forward only if the template is non-null, and output nothing (empty response) if the template is null. The system SHALL, WHEN the screen is not found even in the default locale, respond with content type `text/html;charset=8859_1` and text `<font size=+4>Error:</font><br>Definition for screen <name> not found`.

#### Scenario: LDG-L3-11-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Unknown screens fall back to default locale; if still missing an error page is shown; a screen without template gives an empty response.
- **THEN** the system satisfies: , WHEN the screen is null in the locale definitions, fall back to the default locale screens and log `Screen not Found loading default from `; GIVEN the default locale has no definitions loaded, THEN a NullPointerException occurs. The system SHALL set the current screen attribute whenever a screen is found, forward only if the template is non-null, and output nothing (empty response) if the template is null. The system SHALL, WHEN the screen is not found even in the default locale, respond with content type `text/html;charset=8859_1` and text `<font size=+4>Error:</font><br>Definition for screen <name> not found`.

### Requirement: perform the forward to the template inside [LDG-L3-11-011]
ID: SWHJ9-R-0328
Recovered from: LDG-L3-11-011
The system SHALL perform the forward to the template inside a user transaction; GIVEN it cannot be started, THEN the stack trace is printed and the forward proceeds without a transaction. The system SHALL commit the started transaction after the forward, even if the forward threw, and only print commit failures. GIVEN the forward throws, THEN the exception propagates after the commit attempt and the transaction is committed, not rolled back.

#### Scenario: LDG-L3-11-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Page forwarding runs in a transaction that is always committed, never rolled back.
- **THEN** the system satisfies: perform the forward to the template inside a user transaction; GIVEN it cannot be started, THEN the stack trace is printed and the forward proceeds without a transaction. The system SHALL commit the started transaction after the forward, even if the forward threw, and only print commit failures. GIVEN the forward throws, THEN the exception propagates after the commit attempt and the transaction is committed, not rolled back.

### Requirement: obtain the catalog data access object from [LDG-L4-4-001]
ID: SWHJ9-R-1294
Recovered from: LDG-L4-4-001
The system SHALL obtain the catalog data access object from the factory when the catalog bean is created. GIVEN the factory fails with a data access system exception WHEN the bean is created THEN the system SHALL log `Exception getting dao ` followed by the exception and SHALL throw an EJB exception carrying the original exception message.

#### Scenario: LDG-L4-4-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** When the catalog service starts it gets its data access component. If that fails, it logs the failure and raises an error with the original message.
- **THEN** the system satisfies: obtain the catalog data access object from the factory when the catalog bean is created. GIVEN the factory fails with a data access system exception WHEN the bean is created THEN the system SHALL log `Exception getting dao ` followed by the exception and SHALL throw an EJB exception carrying the original exception message.

### Requirement: release the data access object reference (set [LDG-L4-4-002]
ID: SWHJ9-R-1295
Recovered from: LDG-L4-4-002
The system SHALL release the data access object reference (set to null) WHEN the catalog bean is destroyed.

#### Scenario: LDG-L4-4-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** When the catalog service is removed it lets go of its data access component.
- **THEN** the system satisfies: release the data access object reference (set to null) WHEN the catalog bean is destroyed.

### Requirement: take no action WHEN session context is [LDG-L4-4-003]
ID: SWHJ9-R-1296
Recovered from: LDG-L4-4-003
The system SHALL take no action WHEN session context is set, or on remove, activate or passivate of the catalog bean (stateless bean).

#### Scenario: LDG-L4-4-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The catalog service does nothing on these lifecycle events because it holds no conversation state.
- **THEN** the system satisfies: take no action WHEN session context is set, or on remove, activate or passivate of the catalog bean (stateless bean).

### Requirement: return the category for a given id [LDG-L4-4-004]
ID: SWHJ9-R-1297
Recovered from: LDG-L4-4-004
The system SHALL return the category for a given id and locale as supplied by the data access object. GIVEN the data access object raises a system exception WHEN getting a category THEN the system SHALL raise an EJB exception with the same message.

#### Scenario: LDG-L4-4-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Looking up a category by id and locale returns the stored category; data access failures are re-raised with the same message.
- **THEN** the system satisfies: return the category for a given id and locale as supplied by the data access object. GIVEN the data access object raises a system exception WHEN getting a category THEN the system SHALL raise an EJB exception with the same message.

### Requirement: return the page of categories for a [LDG-L4-4-005]
ID: SWHJ9-R-1298
Recovered from: LDG-L4-4-005
The system SHALL return the page of categories for a given start, count and locale as supplied by the data access object. GIVEN the data access object raises a system exception WHEN listing categories THEN the system SHALL raise an EJB exception with the same message.

#### Scenario: LDG-L4-4-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Listing categories returns the requested page; data access failures are re-raised with the same message.
- **THEN** the system satisfies: return the page of categories for a given start, count and locale as supplied by the data access object. GIVEN the data access object raises a system exception WHEN listing categories THEN the system SHALL raise an EJB exception with the same message.

### Requirement: return the page of products of a [LDG-L4-4-006]
ID: SWHJ9-R-1299
Recovered from: LDG-L4-4-006
The system SHALL return the page of products of a category as supplied by the data access object. GIVEN the data access object raises a system exception WHEN listing products THEN the system SHALL raise an EJB exception with the same message.

#### Scenario: LDG-L4-4-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Listing products of a category returns the requested page; data access failures are re-raised with the same message.
- **THEN** the system satisfies: return the page of products of a category as supplied by the data access object. GIVEN the data access object raises a system exception WHEN listing products THEN the system SHALL raise an EJB exception with the same message.

### Requirement: return the product for a given id [LDG-L4-4-007]
ID: SWHJ9-R-1300
Recovered from: LDG-L4-4-007
The system SHALL return the product for a given id as supplied by the data access object. GIVEN the data access object raises a system exception WHEN getting a product THEN the system SHALL raise an EJB exception with the same message.

#### Scenario: LDG-L4-4-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Looking up a product by id returns the stored product; data access failures are re-raised with the same message.
- **THEN** the system satisfies: return the product for a given id as supplied by the data access object. GIVEN the data access object raises a system exception WHEN getting a product THEN the system SHALL raise an EJB exception with the same message.

### Requirement: return the page of items of a [LDG-L4-4-008]
ID: SWHJ9-R-1301
Recovered from: LDG-L4-4-008
The system SHALL return the page of items of a product as supplied by the data access object. GIVEN the data access object raises a system exception WHEN listing items THEN the system SHALL raise an EJB exception with the same message.

#### Scenario: LDG-L4-4-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Listing items of a product returns the requested page; data access failures are re-raised with the same message.
- **THEN** the system satisfies: return the page of items of a product as supplied by the data access object. GIVEN the data access object raises a system exception WHEN listing items THEN the system SHALL raise an EJB exception with the same message.

### Requirement: return the item for a given id [LDG-L4-4-009]
ID: SWHJ9-R-1302
Recovered from: LDG-L4-4-009
The system SHALL return the item for a given id as supplied by the data access object. GIVEN the data access object raises a system exception WHEN getting an item THEN the system SHALL raise an EJB exception with the same message.

#### Scenario: LDG-L4-4-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Looking up an item by id returns the stored item; data access failures are re-raised with the same message.
- **THEN** the system satisfies: return the item for a given id as supplied by the data access object. GIVEN the data access object raises a system exception WHEN getting an item THEN the system SHALL raise an EJB exception with the same message.

### Requirement: return the page of items matching a [LDG-L4-4-010]
ID: SWHJ9-R-1303
Recovered from: LDG-L4-4-010
The system SHALL return the page of items matching a search query as supplied by the data access object. GIVEN the data access object raises a system exception WHEN searching items THEN the system SHALL raise an EJB exception with the same message.

#### Scenario: LDG-L4-4-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Searching items returns the matching page; data access failures are re-raised with the same message.
- **THEN** the system satisfies: return the page of items matching a search query as supplied by the data access object. GIVEN the data access object raises a system exception WHEN searching items THEN the system SHALL raise an EJB exception with the same message.

### Requirement: , WHEN the catalog helper is constructed [LDG-L5-4-001]
ID: SWHJ9-R-1304
Recovered from: LDG-L5-4-001
The system SHALL, WHEN the catalog helper is constructed with a boolean, set direct data access (fast-lane) mode to the given flag, and GIVEN the flag is `false` SHALL use the catalog EJB.

#### Scenario: LDG-L5-4-001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Helper created with a flag chooses direct data access or the catalog EJB.
- **THEN** the system satisfies: , WHEN the catalog helper is constructed with a boolean, set direct data access (fast-lane) mode to the given flag, and GIVEN the flag is `false` SHALL use the catalog EJB.

### Requirement: , WHEN the catalog helper is constructed [LDG-L5-4-002]
ID: SWHJ9-R-1305
Recovered from: LDG-L5-4-002
The system SHALL, WHEN the catalog helper is constructed with no arguments, enable fast-lane (direct data access) mode (`true`).

#### Scenario: LDG-L5-4-002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Default helper uses direct data access.
- **THEN** the system satisfies: , WHEN the catalog helper is constructed with no arguments, enable fast-lane (direct data access) mode (`true`).

### Requirement: , WHEN a locale string is set, [LDG-L5-4-003]
ID: SWHJ9-R-1306
Recovered from: LDG-L5-4-003
The system SHALL, WHEN a locale string is set, convert it to a locale using the locale parser.

#### Scenario: LDG-L5-4-003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Locale text is converted to a locale.
- **THEN** the system satisfies: , WHEN a locale string is set, convert it to a locale using the locale parser.

### Requirement: , WHEN a count string is set, [LDG-L5-4-004]
ID: SWHJ9-R-1307
Recovered from: LDG-L5-4-004
The system SHALL, WHEN a count string is set, parse it as an integer, with default count `2`. GIVEN a null or non-numeric string, THEN an unchecked exception is raised and not handled.

#### Scenario: LDG-L5-4-004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Count is parsed as a number, default 2; bad input raises an unhandled error.
- **THEN** the system satisfies: , WHEN a count string is set, parse it as an integer, with default count `2`. GIVEN a null or non-numeric string, THEN an unchecked exception is raised and not handled.

### Requirement: , WHEN a start string is set [LDG-L5-4-005]
ID: SWHJ9-R-1308
Recovered from: LDG-L5-4-005
The system SHALL, WHEN a start string is set and not null, parse it as an integer; WHEN it is null, reset start to `0`. GIVEN a non-numeric string, THEN an unchecked exception is raised.

#### Scenario: LDG-L5-4-005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Start is parsed as a number, or reset to 0 when null; non-numeric input raises an error.
- **THEN** the system satisfies: , WHEN a start string is set and not null, parse it as an integer; WHEN it is null, reset start to `0`. GIVEN a non-numeric string, THEN an unchecked exception is raised.

### Requirement: , WHEN a search is requested (bean-set [LDG-L5-4-006]
ID: SWHJ9-R-1309
Recovered from: LDG-L5-4-006
The system SHALL, WHEN a search is requested (bean-set or explicit parameters), search via the data access object in fast-lane mode (obtained lazily from the factory when not held), otherwise via the catalog EJB; the explicit-parameter form SHALL convert the locale string first.

#### Scenario: LDG-L5-4-006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Searches use direct data access or the catalog EJB depending on mode.
- **THEN** the system satisfies: , WHEN a search is requested (bean-set or explicit parameters), search via the data access object in fast-lane mode (obtained lazily from the factory when not held), otherwise via the catalog EJB; the explicit-parameter form SHALL convert the locale string first.

### Requirement: , GIVEN the data access object throws [LDG-L5-4-007]
ID: SWHJ9-R-1310
Recovered from: LDG-L5-4-007
The system SHALL, GIVEN the data access object throws a system exception in any fast-lane call, rethrow it as a catalog exception carrying the same message.

#### Scenario: LDG-L5-4-007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Data access failures are reported as catalog errors with the same message.
- **THEN** the system satisfies: , GIVEN the data access object throws a system exception in any fast-lane call, rethrow it as a catalog exception carrying the same message.

### Requirement: , WHEN categories are requested, use the [LDG-L5-4-008]
ID: SWHJ9-R-1311
Recovered from: LDG-L5-4-008
The system SHALL, WHEN categories are requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; the no-argument form SHALL use the bean-set start, count and locale.

#### Scenario: LDG-L5-4-008 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Category listing uses direct access or the EJB by mode.
- **THEN** the system satisfies: , WHEN categories are requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; the no-argument form SHALL use the bean-set start, count and locale.

### Requirement: , WHEN products of a category are [LDG-L5-4-009]
ID: SWHJ9-R-1312
Recovered from: LDG-L5-4-009
The system SHALL, WHEN products of a category are requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; the no-argument form SHALL use the bean-set category id, start, count and locale.

#### Scenario: LDG-L5-4-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Product listing uses direct access or the EJB by mode.
- **THEN** the system satisfies: , WHEN products of a category are requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; the no-argument form SHALL use the bean-set category id, start, count and locale.

### Requirement: , WHEN items of a product are [LDG-L5-4-010]
ID: SWHJ9-R-1313
Recovered from: LDG-L5-4-010
The system SHALL, WHEN items of a product are requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; the no-argument form SHALL use the bean-set product id, start, count and locale.

#### Scenario: LDG-L5-4-010 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Item listing uses direct access or the EJB by mode.
- **THEN** the system satisfies: , WHEN items of a product are requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; the no-argument form SHALL use the bean-set product id, start, count and locale.

### Requirement: , WHEN a single item is requested, [LDG-L5-4-011]
ID: SWHJ9-R-1314
Recovered from: LDG-L5-4-011
The system SHALL, WHEN a single item is requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; overloads SHALL take the bean-set item id and locale, a Locale, or a locale string.

#### Scenario: LDG-L5-4-011 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Single item lookup uses direct access or the EJB by mode.
- **THEN** the system satisfies: , WHEN a single item is requested, use the data access object (lazily created) in fast-lane mode, otherwise the catalog EJB; overloads SHALL take the bean-set item id and locale, a Locale, or a locale string.

### Requirement: , GIVEN creating the catalog EJB fails, [LDG-L5-4-012]
ID: SWHJ9-R-0336
Recovered from: LDG-L5-4-012
The system SHALL, GIVEN creating the catalog EJB fails, throw a catalog exception with message prefix `CatalogHelper: failed to create CatalogLocal EJB: caught `. GIVEN the home lookup fails, it SHALL throw a catalog exception with message prefix `CatalogHelper: failed to look up Catalog Home: caught `. WHEN a non-fast-lane call is made, it SHALL create a new service locator and a new catalog EJB instance on every call; EJB path exceptions other than create/lookup failures SHALL NOT be converted.

#### Scenario: LDG-L5-4-012 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** EJB creation and lookup failures give specific catalog errors; each call creates new locator and EJB.
- **THEN** the system satisfies: , GIVEN creating the catalog EJB fails, throw a catalog exception with message prefix `CatalogHelper: failed to create CatalogLocal EJB: caught `. GIVEN the home lookup fails, it SHALL throw a catalog exception with message prefix `CatalogHelper: failed to look up Catalog Home: caught `. WHEN a non-fast-lane call is made, it SHALL create a new service locator and a new catalog EJB instance on every call; EJB path exceptions other than create/lookup failures SHALL NOT be converted.

### Requirement: , WHEN a locale string is null, [LDG-L5-4-013]
ID: SWHJ9-R-0337
Recovered from: LDG-L5-4-013
The system SHALL, WHEN a locale string is null, give a null locale; `default` (case-insensitive) give the JVM default locale; a string without `_` give a null locale; a single-underscore string give a locale of language and country. GIVEN a string with two or more underscores, country stays null and variant is never set, so the locale constructor throws NullPointerException uncaught. The branch returning a null locale when length is not greater than the underscore index never executes. WHEN setLocale gets an unrecognised string (null, no underscore), the locale SHALL be set to null and passed to catalog calls without error.

#### Scenario: LDG-L5-4-013 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Locale parsing rules and their gaps.
- **THEN** the system satisfies: , WHEN a locale string is null, give a null locale; `default` (case-insensitive) give the JVM default locale; a string without `_` give a null locale; a single-underscore string give a locale of language and country. GIVEN a string with two or more underscores, country stays null and variant is never set, so the locale constructor throws NullPointerException uncaught. The branch returning a null locale when length is not greater than the underscore index never executes. WHEN setLocale gets an unrecognised string (null, no underscore), the locale SHALL be set to null and passed to catalog calls without error.

### Requirement: , WHEN the helper is created with [LDG-L5-4-014]
ID: SWHJ9-R-0338
Recovered from: LDG-L5-4-014
The system SHALL, WHEN the helper is created with no values set, default search query, category id, product id and item id to empty, start to `0`, count to `2`, and locale to null.

#### Scenario: LDG-L5-4-014 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Default helper values.
- **THEN** the system satisfies: , WHEN the helper is created with no values set, default search query, category id, product id and item id to empty, start to `0`, count to `2`, and locale to null.

### Requirement: , WHEN a change locale event occurs, [LDG-L9-1-009]
ID: SWHJ9-R-1315
Recovered from: LDG-L9-1-009
The system SHALL, WHEN a change locale event occurs, store the locale in the state machine and set the locale on the shopping cart.

#### Scenario: LDG-L9-1-009 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Changing locale remembers it in the session state and on the cart.
- **THEN** the system satisfies: , WHEN a change locale event occurs, store the locale in the state machine and set the locale on the shopping cart.

### Requirement: list categories for a requested locale with [PS-CATALOGB-REQU-0001]
ID: SWHJ9-R-1316
Recovered from: PS-CATALOGB-REQU-0001
The system SHALL list categories for a requested locale with `catid`, `name` and `descn`, ordered by `name`.

#### Scenario: PS-CATALOGB-REQU-0001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Shoppers see the list of categories in their language, sorted by name.
- **THEN** the system satisfies: list categories for a requested locale with `catid`, `name` and `descn`, ordered by `name`.

### Requirement: return one category's `name` and `descn` for [PS-CATALOGB-REQU-0002]
ID: SWHJ9-R-1317
Recovered from: PS-CATALOGB-REQU-0002
The system SHALL return one category's `name` and `descn` for a given locale and `catid`.

#### Scenario: PS-CATALOGB-REQU-0002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A single category can be shown with its name and description in the shopper's language.
- **THEN** the system satisfies: return one category's `name` and `descn` for a given locale and `catid`.

### Requirement: list the products of a category for [PS-CATALOGB-REQU-0003]
ID: SWHJ9-R-1318
Recovered from: PS-CATALOGB-REQU-0003
The system SHALL list the products of a category for a given locale, returning `productid`, `name`, `descn`, ordered by `name`.

#### Scenario: PS-CATALOGB-REQU-0003 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Shoppers see the products of a category, in their language, sorted by name.
- **THEN** the system satisfies: list the products of a category for a given locale, returning `productid`, `name`, `descn`, ordered by `name`.

### Requirement: return one product's `name` and `descn` for [PS-CATALOGB-REQU-0004]
ID: SWHJ9-R-1319
Recovered from: PS-CATALOGB-REQU-0004
The system SHALL return one product's `name` and `descn` for a given locale and `productid`.

#### Scenario: PS-CATALOGB-REQU-0004 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A single product can be shown with name and description in the shopper's language.
- **THEN** the system satisfies: return one product's `name` and `descn` for a given locale and `productid`.

### Requirement: return one item for a given locale [PS-CATALOGB-REQU-0005]
ID: SWHJ9-R-0027
Recovered from: PS-CATALOGB-REQU-0005
The system SHALL return one item for a given locale and `itemid` with `catid`, `productid`, product `name`, `image`, `descn`, `attr1` to `attr5`, `listprice` and `unitcost`, taking the product name from the product details of the same locale as the item details.

#### Scenario: PS-CATALOGB-REQU-0005 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A single item is shown with its picture, description, attributes and price in the shopper's language.
- **THEN** the system satisfies: return one item for a given locale and `itemid` with `catid`, `productid`, product `name`, `image`, `descn`, `attr1` to `attr5`, `listprice` and `unitcost`, taking the product name from the product details of the same locale as the item details.

### Requirement: list the items of a product for [PS-CATALOGB-REQU-0006]
ID: SWHJ9-R-0028
Recovered from: PS-CATALOGB-REQU-0006
The system SHALL list the items of a product for a given locale and `productid` with `catid`, `name`, `itemid`, `image`, `descn`, `attr1` to `attr5`, `listprice` and `unitcost`; no ordering is specified.

#### Scenario: PS-CATALOGB-REQU-0006 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Shoppers see the items of a product, with price and attributes, in their language.
- **THEN** the system satisfies: list the items of a product for a given locale and `productid` with `catid`, `name`, `itemid`, `image`, `descn`, `attr1` to `attr5`, `listprice` and `unitcost`; no ordering is specified.

### Requirement: search items for a given locale by [PS-CATALOGB-BUSI-0001]
ID: SWHJ9-R-0339
Recovered from: PS-CATALOGB-BUSI-0001
The system SHALL search items for a given locale by matching, case-insensitively with `like`, each search term against the product `name`, the `catid` and the item `descn`; a term matches when any of the three matches, and the terms are combined with `or`.

#### Scenario: PS-CATALOGB-BUSI-0001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A search finds items whose product name, category or description contains any of the typed words, in the shopper's language.
- **THEN** the system satisfies: search items for a given locale by matching, case-insensitively with `like`, each search term against the product `name`, the `catid` and the item `descn`; a term matches when any of the three matches, and the terms are combined with `or`.

### Requirement: Screen main display (PS-CATALOGB-SCRE-0001) [PS-CATALOGB-SCRE-0001]
ID: SWHJ9-R-0341
Recovered from: PS-CATALOGB-SCRE-0001
The system SHALL provide a screen `main` titled `Welcome to the BluePrints Petstore` in `en_US`, `ようこそ` in `ja_JP` and `欢迎您` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist, advicebanner.

#### Scenario: PS-CATALOGB-SCRE-0001 holds
- **GIVEN** the `main` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a screen `main` titled `Welcome to the BluePrints Petstore` in `en_US`, `ようこそ` in `ja_JP` and `欢迎您` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist, advicebanner.

### Requirement: Screen category display (PS-CATALOGB-SCRE-0002) [PS-CATALOGB-SCRE-0002]
ID: SWHJ9-R-0342
Recovered from: PS-CATALOGB-SCRE-0002
The system SHALL provide a screen `category` titled `Items` in `en_US`, `カテゴリ` in `ja_JP` and `宠物种类` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: PS-CATALOGB-SCRE-0002 holds
- **GIVEN** the `category` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a screen `category` titled `Items` in `en_US`, `カテゴリ` in `ja_JP` and `宠物种类` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen product display (PS-CATALOGB-SCRE-0003) [PS-CATALOGB-SCRE-0003]
ID: SWHJ9-R-0343
Recovered from: PS-CATALOGB-SCRE-0003
The system SHALL provide a screen `product` titled `Product` in `en_US`, `商品に相当するアイテム` in `ja_JP` and `产品系列` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: PS-CATALOGB-SCRE-0003 holds
- **GIVEN** the `product` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a screen `product` titled `Product` in `en_US`, `商品に相当するアイテム` in `ja_JP` and `产品系列` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen item display (PS-CATALOGB-SCRE-0004) [PS-CATALOGB-SCRE-0004]
ID: SWHJ9-R-0344
Recovered from: PS-CATALOGB-SCRE-0004
The system SHALL provide a screen `item` titled `Item` in `en_US`, `アイテム` in `ja_JP` and `详细产品` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: PS-CATALOGB-SCRE-0004 holds
- **GIVEN** the `item` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a screen `item` titled `Item` in `en_US`, `アイテム` in `ja_JP` and `详细产品` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen search display (PS-CATALOGB-SCRE-0005) [PS-CATALOGB-SCRE-0005]
ID: SWHJ9-R-0345
Recovered from: PS-CATALOGB-SCRE-0005
The system SHALL provide a screen `search` titled `Search` in `en_US`, `検索` in `ja_JP` and `检索` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: PS-CATALOGB-SCRE-0005 holds
- **GIVEN** the `search` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a screen `search` titled `Search` in `en_US`, `検索` in `ja_JP` and `检索` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen general_error display (PS-CATALOGB-SCRE-0006) [PS-CATALOGB-SCRE-0006]
ID: SWHJ9-R-0346
Recovered from: PS-CATALOGB-SCRE-0006
The system SHALL provide a screen `general_error` titled `General Error` in `en_US`, `General Error` in `ja_JP` and `一般错误` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: PS-CATALOGB-SCRE-0006 holds
- **GIVEN** the `general_error` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide a screen `general_error` titled `General Error` in `en_US`, `General Error` in `ja_JP` and `一般错误` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: render every screen with the template `/template.jsp` [PS-CATALOGB-REQU-0007]
ID: SWHJ9-R-0340
Recovered from: PS-CATALOGB-REQU-0007
The system SHALL render every screen with the template `/template.jsp` unless a screen names another.

#### Scenario: PS-CATALOGB-REQU-0007 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** All pages share one common page layout.
- **THEN** the system satisfies: render every screen with the template `/template.jsp` unless a screen names another.

### Requirement: the request `changelocale.do` is made THEN the [PS-CATALOGB-WORK-0001]
ID: SWHJ9-R-0347
Recovered from: PS-CATALOGB-WORK-0001
WHEN the request `changelocale.do` is made THEN the system SHALL process a change-locale event and then use the client-state flow handler to choose the next screen.

#### Scenario: PS-CATALOGB-WORK-0001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The shopper can switch language and return to where they were.
- **THEN** the system satisfies: WHEN the request `changelocale.do` is made THEN the system SHALL process a change-locale event and then use the client-state flow handler to choose the next screen.

### Requirement: a general failure occurs WHEN the failure [PS-CATALOGB-BUSI-0002]
ID: SWHJ9-R-2828
Recovered from: PS-CATALOGB-BUSI-0002
GIVEN a general failure occurs WHEN the failure is raised THEN the system SHALL show the screen `error`.

#### Scenario: PS-CATALOGB-BUSI-0002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** If a general failure occurs, the shopper is shown the matching error page.
- **THEN** the system satisfies: GIVEN a general failure occurs WHEN the failure is raised THEN the system SHALL show the screen `error`.

### Requirement: Screen MAIN display (WAF-SCR-SCREEN-0001) [WAF-SCR-SCREEN-0001]
ID: SWHJ9-R-0351
Recovered from: WAF-SCR-SCREEN-0001
The system SHALL provide the screen `MAIN` with the page title `Welcome to Java Pet Store Demo`, composed from the template parts banner, body, pet footer, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0001 holds
- **GIVEN** the `MAIN` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `MAIN` with the page title `Welcome to Java Pet Store Demo`, composed from the template parts banner, body, pet footer, footer and a developer annotation panel.

### Requirement: Screen ERROR display (WAF-SCR-SCREEN-0002) [WAF-SCR-SCREEN-0002]
ID: SWHJ9-R-0352
Recovered from: WAF-SCR-SCREEN-0002
The system SHALL provide the screen `ERROR` with the page title `Error`, composed from the template parts banner, body, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0002 holds
- **GIVEN** the `ERROR` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `ERROR` with the page title `Error`, composed from the template parts banner, body, footer and a developer annotation panel.

### Requirement: Screen SEARCH display (WAF-SCR-SCREEN-0003) [WAF-SCR-SCREEN-0003]
ID: SWHJ9-R-0353
Recovered from: WAF-SCR-SCREEN-0003
The system SHALL provide the screen `SEARCH` with the page title `Search`, composed from the template parts banner, top index, body, pet footer, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0003 holds
- **GIVEN** the `SEARCH` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `SEARCH` with the page title `Search`, composed from the template parts banner, top index, body, pet footer, footer and a developer annotation panel.

### Requirement: Screen CATALOG display (WAF-SCR-SCREEN-0005) [WAF-SCR-SCREEN-0005]
ID: SWHJ9-R-0354
Recovered from: WAF-SCR-SCREEN-0005
The system SHALL provide the screen `CATALOG` with the page title `Catalog`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0005 holds
- **GIVEN** the `CATALOG` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `CATALOG` with the page title `Catalog`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen CATEGORY display (WAF-SCR-SCREEN-0006) [WAF-SCR-SCREEN-0006]
ID: SWHJ9-R-0355
Recovered from: WAF-SCR-SCREEN-0006
The system SHALL provide the screen `CATEGORY` with the page title `Product Category`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0006 holds
- **GIVEN** the `CATEGORY` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `CATEGORY` with the page title `Product Category`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen PRODUCT display (WAF-SCR-SCREEN-0007) [WAF-SCR-SCREEN-0007]
ID: SWHJ9-R-0356
Recovered from: WAF-SCR-SCREEN-0007
The system SHALL provide the screen `PRODUCT` with the page title `Product Category`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0007 holds
- **GIVEN** the `PRODUCT` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `PRODUCT` with the page title `Product Category`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen PRODUCT_DETAILS display (WAF-SCR-SCREEN-0008) [WAF-SCR-SCREEN-0008]
ID: SWHJ9-R-0357
Recovered from: WAF-SCR-SCREEN-0008
The system SHALL provide the screen `PRODUCT_DETAILS` with the page title `Product Information`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0008 holds
- **GIVEN** the `PRODUCT_DETAILS` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `PRODUCT_DETAILS` with the page title `Product Information`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen HELP display (WAF-SCR-SCREEN-0013) [WAF-SCR-SCREEN-0013]
ID: SWHJ9-R-0358
Recovered from: WAF-SCR-SCREEN-0013
The system SHALL provide the screen `HELP` with the page title `Help`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0013 holds
- **GIVEN** the `HELP` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the screen `HELP` with the page title `Help`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen waf display (WAF-DMO-SCREEN-0001) [WAF-DMO-SCREEN-0001]
ID: SWHJ9-R-2867
Recovered from: WAF-DMO-SCREEN-0001
The system SHALL provide the framework demonstration screen `waf` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0001 holds
- **GIVEN** the `waf` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `waf` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen locale_action display (WAF-DMO-SCREEN-0002) [WAF-DMO-SCREEN-0002]
ID: SWHJ9-R-2868
Recovered from: WAF-DMO-SCREEN-0002
The system SHALL provide the framework demonstration screen `locale_action` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0002 holds
- **GIVEN** the `locale_action` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `locale_action` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen locale_change_success display (WAF-DMO-SCREEN-0003) [WAF-DMO-SCREEN-0003]
ID: SWHJ9-R-2869
Recovered from: WAF-DMO-SCREEN-0003
The system SHALL provide the framework demonstration screen `locale_change_success` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0003 holds
- **GIVEN** the `locale_change_success` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `locale_change_success` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen taglibs display (WAF-DMO-SCREEN-0004) [WAF-DMO-SCREEN-0004]
ID: SWHJ9-R-2870
Recovered from: WAF-DMO-SCREEN-0004
The system SHALL provide the framework demonstration screen `taglibs` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the `special` template (`/template2.jsp`).

#### Scenario: WAF-DMO-SCREEN-0004 holds
- **GIVEN** the `taglibs` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `taglibs` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the `special` template (`/template2.jsp`).

### Requirement: Screen templating display (WAF-DMO-SCREEN-0005) [WAF-DMO-SCREEN-0005]
ID: SWHJ9-R-2871
Recovered from: WAF-DMO-SCREEN-0005
The system SHALL provide the framework demonstration screen `templating` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0005 holds
- **GIVEN** the `templating` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `templating` titled `Welcome to the WAF`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen cachetag display (WAF-DMO-SCREEN-0006) [WAF-DMO-SCREEN-0006]
ID: SWHJ9-R-2872
Recovered from: WAF-DMO-SCREEN-0006
The system SHALL provide the framework demonstration screen `cachetag` titled `Cache Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0006 holds
- **GIVEN** the `cachetag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `cachetag` titled `Cache Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen clientstatetag display (WAF-DMO-SCREEN-0007) [WAF-DMO-SCREEN-0007]
ID: SWHJ9-R-2873
Recovered from: WAF-DMO-SCREEN-0007
The system SHALL provide the framework demonstration screen `clientstatetag` titled `Client State Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0007 holds
- **GIVEN** the `clientstatetag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `clientstatetag` titled `Client State Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen selecttag display (WAF-DMO-SCREEN-0008) [WAF-DMO-SCREEN-0008]
ID: SWHJ9-R-2874
Recovered from: WAF-DMO-SCREEN-0008
The system SHALL provide the framework demonstration screen `selecttag` titled `Select Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0008 holds
- **GIVEN** the `selecttag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `selecttag` titled `Select Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen inputtag display (WAF-DMO-SCREEN-0009) [WAF-DMO-SCREEN-0009]
ID: SWHJ9-R-2875
Recovered from: WAF-DMO-SCREEN-0009
The system SHALL provide the framework demonstration screen `inputtag` titled `Input Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0009 holds
- **GIVEN** the `inputtag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `inputtag` titled `Input Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen checkboxtag display (WAF-DMO-SCREEN-0010) [WAF-DMO-SCREEN-0010]
ID: SWHJ9-R-2876
Recovered from: WAF-DMO-SCREEN-0010
The system SHALL provide the framework demonstration screen `checkboxtag` titled `Checkbox Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0010 holds
- **GIVEN** the `checkboxtag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `checkboxtag` titled `Checkbox Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen formtag display (WAF-DMO-SCREEN-0011) [WAF-DMO-SCREEN-0011]
ID: SWHJ9-R-2877
Recovered from: WAF-DMO-SCREEN-0011
The system SHALL provide the framework demonstration screen `formtag` titled `Form Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0011 holds
- **GIVEN** the `formtag` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `formtag` titled `Form Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: Screen clientstatetag_test display (WAF-DMO-SCREEN-0012) [WAF-DMO-SCREEN-0012]
ID: SWHJ9-R-2878
Recovered from: WAF-DMO-SCREEN-0012
The system SHALL provide the framework demonstration screen `clientstatetag_test` titled `Client Cache Link Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

#### Scenario: WAF-DMO-SCREEN-0012 holds
- **GIVEN** the `clientstatetag_test` screen is part of the storefront
- **WHEN** the screen is requested and displayed
- **THEN** the system satisfies: provide the framework demonstration screen `clientstatetag_test` titled `Client Cache Link Tag`, composed of banner, sidebar, body and footer parts on the default template (`/template.jsp`).

### Requirement: render every storefront screen in one common [WAF-TPL-REQ-0001]
ID: SWHJ9-R-0359
Recovered from: WAF-TPL-REQ-0001
The system SHALL render every storefront screen in one common page template, composed from the screen's named parts.

#### Scenario: WAF-TPL-REQ-0001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** All storefront pages share one common page layout.
- **THEN** the system satisfies: render every storefront screen in one common page template, composed from the screen's named parts.

### Requirement: render the demonstration screens in `/template.jsp` by [WAF-TPL-REQ-0002]
ID: SWHJ9-R-2881
Recovered from: WAF-TPL-REQ-0002
The system SHALL render the demonstration screens in `/template.jsp` by default, and the screen `taglibs` in the alternative template named `special` (`/template2.jsp`).

#### Scenario: WAF-TPL-REQ-0002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Framework sample pages use the standard layout; one sample page uses an alternative layout.
- **THEN** the system satisfies: render the demonstration screens in `/template.jsp` by default, and the screen `taglibs` in the alternative template named `special` (`/template2.jsp`).

### Requirement: show the screens `MAIN`, `SEARCH`, `CATEGORY`, `PRODUCT`, [WAF-NAV-REQ-0002]
ID: SWHJ9-R-0350
Recovered from: WAF-NAV-REQ-0002
The system SHALL show the screens `MAIN`, `SEARCH`, `CATEGORY`, `PRODUCT`, `CATALOG`, `ERROR`, `HELP` and `PRODUCT_DETAILS` at the addresses `/main`, `/search`, `/category`, `/product`, `/catalog`, `/error`, `/help` and `/productdetails` respectively, without requiring sign-in.

#### Scenario: WAF-NAV-REQ-0002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Shoppers can open the main, search, category, product, catalog, error, help and product detail pages without signing in.
- **THEN** the system satisfies: show the screens `MAIN`, `SEARCH`, `CATEGORY`, `PRODUCT`, `CATALOG`, `ERROR`, `HELP` and `PRODUCT_DETAILS` at the addresses `/main`, `/search`, `/category`, `/product`, `/catalog`, `/error`, `/help` and `/productdetails` respectively, without requiring sign-in.

### Requirement: a request at `/language` WHEN it is [WAF-LNG-WF-0001]
ID: SWHJ9-R-0348
Recovered from: WAF-LNG-WF-0001
GIVEN a request at `/language` WHEN it is processed THEN the system SHALL run a language handler and show the screen `MAIN`.

#### Scenario: WAF-LNG-WF-0001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** Choosing a language returns the shopper to the main page.
- **THEN** the system satisfies: GIVEN a request at `/language` WHEN it is processed THEN the system SHALL run a language handler and show the screen `MAIN`.

### Requirement: offer the storefront screens in `en_US` and [WAF-LOC-REQ-0001]
ID: SWHJ9-R-0349
Recovered from: WAF-LOC-REQ-0001
The system SHALL offer the storefront screens in `en_US` and `ja_JP`, each from its own screen definition file.

#### Scenario: WAF-LOC-REQ-0001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The shop is available in English (US) and Japanese.
- **THEN** the system satisfies: offer the storefront screens in `en_US` and `ja_JP`, each from its own screen definition file.

### Requirement: a request at `changelocale.do` WHEN it is [WAF-LOC-WF-0002]
ID: SWHJ9-R-2880
Recovered from: WAF-LOC-WF-0002
GIVEN a request at `changelocale.do` WHEN it is processed THEN the system SHALL change the locale and show `locale_change_success.screen`; and a request at `changeclientchachelinklocale.do` SHALL use the same action and a client-state flow handler.

#### Scenario: WAF-LOC-WF-0002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** A locale-change request changes the shop language and shows a confirmation page.
- **THEN** the system satisfies: GIVEN a request at `changelocale.do` WHEN it is processed THEN the system SHALL change the locale and show `locale_change_success.screen`; and a request at `changeclientchachelinklocale.do` SHALL use the same action and a client-state flow handler.

### Requirement: the general-failure exception of the framework WHEN [WAF-ERR-REQ-0002]
ID: SWHJ9-R-2879
Recovered from: WAF-ERR-REQ-0002
GIVEN the general-failure exception of the framework WHEN raised THEN the system SHALL show `error.screen`.

#### Scenario: WAF-ERR-REQ-0002 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** An unexpected failure shows an error page.
- **THEN** the system satisfies: GIVEN the general-failure exception of the framework WHEN raised THEN the system SHALL show `error.screen`.

### Requirement: offer the catalog in locales `en_US,ja_JP,zh_CN` with [CONF-CATALOG-BROWSING-REQ-0001]
ID: SWHJ9-R-0167
Recovered from: CONF-CATALOG-BROWSING-REQ-0001
The system SHALL offer the catalog in locales `en_US,ja_JP,zh_CN` with default locale `en_US`, and SHALL show `2` items per catalog page (`catalog.pageSize=2`).

#### Scenario: CONF-CATALOG-BROWSING-REQ-0001 holds
- **GIVEN** the catalog-browsing capability is in operation
- **WHEN** The storefront catalog is available in English (US), Japanese and Simplified Chinese, defaults to English (US), and lists two entries per page.
- **THEN** the system satisfies: offer the catalog in locales `en_US,ja_JP,zh_CN` with default locale `en_US`, and SHALL show `2` items per catalog page (`catalog.pageSize=2`).

### Requirement: store a `category` with a unique `catid` [DDL-DM-ENT-0001]
ID: SWHJ9-R-0009
Recovered from: DDL-DM-ENT-0001
The system SHALL store a `category` with a unique `catid` of up to 10 characters (`char(10)`, `varchar2(10)` on Oracle), required.

#### Scenario: DDL-DM-ENT-0001 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: store a `category` with a unique `catid` of up to 10 characters (`char(10)`, `varchar2(10)` on Oracle), required.

### Requirement: store category details per category and locale, [DDL-DM-ENT-0002]
ID: SWHJ9-R-0010
Recovered from: DDL-DM-ENT-0002
The system SHALL store category details per category and locale, keyed by (`catid`, `locale`), with `name` (max 80) and `locale` (max 10) required, `image` and `descn` (max 255) optional, and `catid` referencing `category`.

#### Scenario: DDL-DM-ENT-0002 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: store category details per category and locale, keyed by (`catid`, `locale`), with `name` (max 80) and `locale` (max 10) required, `image` and `descn` (max 255) optional, and `catid` referencing `category`.

### Requirement: store locale-specific item details in `item_details`, one [DDL2-DM-ENT-0002]
ID: SWHJ9-R-0001
Recovered from: DDL2-DM-ENT-0002
The system SHALL store locale-specific item details in `item_details`, one row per (`itemid`, `locale`), each requiring `listprice` decimal(10,2), `unitcost` decimal(10,2), `image` (up to 255 characters) and `descn` (up to 255 characters), with optional `attr1` to `attr5` (up to 80 characters each), and `itemid` SHALL reference an existing `item`.

#### Scenario: DDL2-DM-ENT-0002 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: store locale-specific item details in `item_details`, one row per (`itemid`, `locale`), each requiring `listprice` decimal(10,2), `unitcost` decimal(10,2), `image` (up to 255 characters) and `descn` (up to 255 characters), with optional `attr1` to `attr5` (up to 80 characters each), and `itemid` SHALL reference an existing `item`.

### Requirement: store each product with a mandatory `productid` [DDL3-PRODUCT-0001]
ID: SWHJ9-R-0012
Recovered from: DDL3-PRODUCT-0001
The system SHALL store each product with a mandatory `productid` (10 characters, unique) and a mandatory `catid` that references an existing category (`category.catid`).

#### Scenario: DDL3-PRODUCT-0001 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: store each product with a mandatory `productid` (10 characters, unique) and a mandatory `catid` that references an existing category (`category.catid`).

### Requirement: store product descriptions per product and locale, [DDL3-PRODDET-0001]
ID: SWHJ9-R-0011
Recovered from: DDL3-PRODDET-0001
The system SHALL store product descriptions per product and locale, keyed by (`productid`, `locale`), with `productid` referencing an existing product, a mandatory `name` of at most 80 characters, and optional `image` and `descn` of at most 255 characters.

#### Scenario: DDL3-PRODDET-0001 holds
- **GIVEN** the data store of the catalog
- **WHEN** catalog data is stored
- **THEN** the system satisfies: store product descriptions per product and locale, keyed by (`productid`, `locale`), with `productid` referencing an existing product, a mandatory `name` of at most 80 characters, and optional `image` and `descn` of at most 255 characters.

