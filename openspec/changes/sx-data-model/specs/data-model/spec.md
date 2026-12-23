## ADDED Requirements

### Requirement: store data in a database named PetStoreDB (CONF-DATA-MODEL-REQ-0001)
ID: SWHJ9-R-2967
Recovered from: CONF-DATA-MODEL-REQ-0001
The system SHALL store data in a database named `PetStoreDB` under `/var/petstore/db`, reached embedded (`jdbc:derby:/var/petstore/db/PetStoreDB`) or over the network (`jdbc:derby://localhost:1527//var/petstore/db/PetStoreDB`), with dialect `cloudscape`.

#### Scenario: CONF-DATA-MODEL-REQ-0001 behaviour
- **GIVEN** the situation described by record CONF-DATA-MODEL-REQ-0001
- **WHEN** the situation arises in the data model
- **THEN** All data is held in one embedded-capable database that batch jobs reach over the local network.

### Requirement: store named integer counters keyed by name (DDL-DM-ENT-0009)
ID: SWHJ9-R-0014
Recovered from: DDL-DM-ENT-0009
The system SHALL store named integer counters keyed by `name` (max 40), with `counter` required.

#### Scenario: DDL-DM-ENT-0009 behaviour
- **GIVEN** the situation described by record DDL-DM-ENT-0009
- **WHEN** the situation arises in the data model
- **THEN** Named counters hold a number, such as for generating ids.

### Requirement: store each sellable item in item with (DDL2-DM-ENT-0001)
ID: SWHJ9-R-0015
Recovered from: DDL2-DM-ENT-0001
The system SHALL store each sellable item in `item` with a mandatory `itemid` (primary key) and a mandatory `productid` that references an existing `product`.

#### Scenario: DDL2-DM-ENT-0001 behaviour
- **GIVEN** the situation described by record DDL2-DM-ENT-0001
- **WHEN** the situation arises in the data model
- **THEN** Every item has an identifier and must belong to an existing product.

### Requirement: maintain non-unique indexes ix_product_catid on product (catid) (DDL2-DM-REQ-0006)
ID: SWHJ9-R-0008
Recovered from: DDL2-DM-REQ-0006
The system SHALL maintain non-unique indexes `ix_product_catid` on `product (catid)`, `ix_item_productid` on `item (productid)`, `ix_po_user` on `purchase_order (po_user_id)`, `ix_po_date` on `purchase_order (po_date)` and `ix_order_manager_status` on `order_manager (status)`.

#### Scenario: DDL2-DM-REQ-0006 behaviour
- **GIVEN** the situation described by record DDL2-DM-REQ-0006
- **WHEN** the situation arises in the data model
- **THEN** Lookups of products by category, items by product, purchase orders by user or date, and orders by status are expected to be fast.

### Requirement: refuse any po_line_item row whose quantity is (DDL3-CKQTY-0001)
ID: SWHJ9-R-0016
Recovered from: DDL3-CKQTY-0001
The system SHALL refuse any `po_line_item` row whose `quantity` is not greater than `0`.

#### Scenario: DDL3-CKQTY-0001 behaviour
- **GIVEN** the situation described by record DDL3-CKQTY-0001
- **WHEN** the situation arises in the data model
- **THEN** An order line must always be for at least one unit.

### Requirement: provide a view v_order_status that returns, for (DDL4-DATA-MODEL-ENTITY-0001)
ID: SWHJ9-R-0017
Recovered from: DDL4-DATA-MODEL-ENTITY-0001
The system SHALL provide a view `v_order_status` that returns, for each purchase order joined to its order manager row on `order_manager.order_id = purchase_order.po_id`, the columns `po_id`, `po_user_id`, `po_date`, `po_value` and the manager's `status`; an order with no matching order manager row is not returned. The definition is identical in the Cloudscape and Oracle schemas.

#### Scenario: DDL4-DATA-MODEL-ENTITY-0001 behaviour
- **GIVEN** the situation described by record DDL4-DATA-MODEL-ENTITY-0001
- **WHEN** the situation arises in the data model
- **THEN** Order status can be looked up in one place that shows each order's id, customer, date, value and current status. Orders that have no status record do not appear.

### Requirement: provide the XML tag choose that establishes (LDG-L0-100-001)
ID: SWHJ9-R-1538
Recovered from: LDG-L0-100-001
The system SHALL provide the XML tag `choose` that establishes a context for mutually exclusive conditional operations (`when`/`otherwise`), with body content `JSP`.

#### Scenario: LDG-L0-100-001 behaviour
- **GIVEN** the situation described by record LDG-L0-100-001
- **WHEN** the situation arises in the data model
- **THEN** The choose tag groups mutually exclusive conditions.

### Requirement: provide the XML tag out that outputs (LDG-L0-100-002)
ID: SWHJ9-R-1539
Recovered from: LDG-L0-100-002
The system SHALL provide the XML tag `out` that outputs the value of an XPath expression, with body content `empty`.

#### Scenario: LDG-L0-100-002 behaviour
- **GIVEN** the situation described by record LDG-L0-100-002
- **WHEN** the situation arises in the data model
- **THEN** The out tag prints an XPath result.

### Requirement: require attribute select of tag out (required (LDG-L0-100-003)
ID: SWHJ9-R-1540
Recovered from: LDG-L0-100-003
The system SHALL require attribute `select` of tag `out` (required `true`) and SHALL NOT accept runtime expressions for it (rtexprvalue `false`).

#### Scenario: LDG-L0-100-003 behaviour
- **GIVEN** the situation described by record LDG-L0-100-003
- **WHEN** the situation arises in the data model
- **THEN** The select attribute of out is mandatory and static.

### Requirement: treat attribute escapeXml of tag out as (LDG-L0-100-004)
ID: SWHJ9-R-0477
Recovered from: LDG-L0-100-004
The system SHALL treat attribute `escapeXml` of tag `out` as optional (required `false`) and not accepting runtime expressions (rtexprvalue `false`).

#### Scenario: LDG-L0-100-004 behaviour
- **GIVEN** the situation described by record LDG-L0-100-004
- **WHEN** the situation arises in the data model
- **THEN** escapeXml of out is optional and static.

### Requirement: provide tag if with body content JSP (LDG-L0-100-005)
ID: SWHJ9-R-1541
Recovered from: LDG-L0-100-005
The system SHALL provide tag `if` with body content `JSP`; GIVEN the supplied XPath expression WHEN it evaluates to `true` as a boolean THEN the body is evaluated.

#### Scenario: LDG-L0-100-005 behaviour
- **GIVEN** the situation described by record LDG-L0-100-005
- **WHEN** the situation arises in the data model
- **THEN** The if tag runs its body when the XPath expression is true.

### Requirement: require attribute select of tag if (required (LDG-L0-100-006)
ID: SWHJ9-R-1542
Recovered from: LDG-L0-100-006
The system SHALL require attribute `select` of tag `if` (required `true`) and SHALL NOT accept runtime expressions for it.

#### Scenario: LDG-L0-100-006 behaviour
- **GIVEN** the situation described by record LDG-L0-100-006
- **WHEN** the situation arises in the data model
- **THEN** select of if is mandatory and static.

### Requirement: treat attribute var of tag if as (LDG-L0-100-007)
ID: SWHJ9-R-1543
Recovered from: LDG-L0-100-007
The system SHALL treat attribute `var` of tag `if` as optional (required `false`).

#### Scenario: LDG-L0-100-007 behaviour
- **GIVEN** the situation described by record LDG-L0-100-007
- **WHEN** the situation arises in the data model
- **THEN** var of if is optional.

### Requirement: treat attribute scope of tag if as (LDG-L0-100-008)
ID: SWHJ9-R-1544
Recovered from: LDG-L0-100-008
The system SHALL treat attribute `scope` of tag `if` as optional (required `false`).

#### Scenario: LDG-L0-100-008 behaviour
- **GIVEN** the situation described by record LDG-L0-100-008
- **WHEN** the situation arises in the data model
- **THEN** scope of if is optional.

### Requirement: provide tag forEach for XML iteration, with (LDG-L0-100-009)
ID: SWHJ9-R-1545
Recovered from: LDG-L0-100-009
The system SHALL provide tag `forEach` for XML iteration, with body content `JSP`.

#### Scenario: LDG-L0-100-009 behaviour
- **GIVEN** the situation described by record LDG-L0-100-009
- **WHEN** the situation arises in the data model
- **THEN** forEach iterates over XML nodes.

### Requirement: treat attribute var of tag forEach as (LDG-L0-100-010)
ID: SWHJ9-R-1546
Recovered from: LDG-L0-100-010
The system SHALL treat attribute `var` of tag `forEach` as optional (required `false`).

#### Scenario: LDG-L0-100-010 behaviour
- **GIVEN** the situation described by record LDG-L0-100-010
- **WHEN** the situation arises in the data model
- **THEN** var of forEach is optional.

### Requirement: require attribute select of tag forEach (required (LDG-L0-100-011)
ID: SWHJ9-R-1547
Recovered from: LDG-L0-100-011
The system SHALL require attribute `select` of tag `forEach` (required `true`).

#### Scenario: LDG-L0-100-011 behaviour
- **GIVEN** the situation described by record LDG-L0-100-011
- **WHEN** the situation arises in the data model
- **THEN** select of forEach is mandatory.

### Requirement: provide tag otherwise, a subtag of choose (LDG-L0-100-012)
ID: SWHJ9-R-0478
Recovered from: LDG-L0-100-012
The system SHALL provide tag `otherwise`, a subtag of `choose` with body content `JSP`; GIVEN all prior `when` conditions WHEN they all evaluated to `false` THEN its body runs.

#### Scenario: LDG-L0-100-012 behaviour
- **GIVEN** the situation described by record LDG-L0-100-012
- **WHEN** the situation arises in the data model
- **THEN** otherwise runs when no when matched.

### Requirement: provide tag param that adds a parameter (LDG-L0-100-013)
ID: SWHJ9-R-1548
Recovered from: LDG-L0-100-013
The system SHALL provide tag `param` that adds a parameter to the Transformer of the containing `transform` tag, with body content `JSP`.

#### Scenario: LDG-L0-100-013 behaviour
- **GIVEN** the situation described by record LDG-L0-100-013
- **WHEN** the situation arises in the data model
- **THEN** param passes a parameter to a transform.

### Requirement: require attribute name of tag param (required (LDG-L0-100-014)
ID: SWHJ9-R-1549
Recovered from: LDG-L0-100-014
The system SHALL require attribute `name` of tag `param` (required `true`).

#### Scenario: LDG-L0-100-014 behaviour
- **GIVEN** the situation described by record LDG-L0-100-014
- **WHEN** the situation arises in the data model
- **THEN** name of param is mandatory.

### Requirement: treat attribute value of tag param as (LDG-L0-100-015)
ID: SWHJ9-R-2968
Recovered from: LDG-L0-100-015
The system SHALL treat attribute `value` of tag `param` as optional (required `false`). The system SHALL declare rtexprvalue `false` for all attributes in the library.

#### Scenario: LDG-L0-100-015 behaviour
- **GIVEN** the situation described by record LDG-L0-100-015
- **WHEN** the situation arises in the data model
- **THEN** value of param is optional; no attribute in the library accepts runtime expressions.

### Requirement: provide tag parse that parses XML from (LDG-L0-100-016)
ID: SWHJ9-R-2969
Recovered from: LDG-L0-100-016
The system SHALL provide tag `parse` that parses XML from the `xml` attribute or the body, with body content `JSP`. The system SHALL validate the `parse` tag with tei-class `org.apache.taglibs.standard.tei.XmlParseTEI`.

#### Scenario: LDG-L0-100-016 behaviour
- **GIVEN** the situation described by record LDG-L0-100-016
- **WHEN** the situation arises in the data model
- **THEN** parse reads XML from attribute or body and is validated by a helper class.

### Requirement: treat attribute var of tag parse as (LDG-L0-100-017)
ID: SWHJ9-R-1550
Recovered from: LDG-L0-100-017
The system SHALL treat attribute `var` of tag `parse` as optional.

#### Scenario: LDG-L0-100-017 behaviour
- **GIVEN** the situation described by record LDG-L0-100-017
- **WHEN** the situation arises in the data model
- **THEN** var of parse is optional.

### Requirement: treat attribute varDom of tag parse as (LDG-L0-100-018)
ID: SWHJ9-R-1551
Recovered from: LDG-L0-100-018
The system SHALL treat attribute `varDom` of tag `parse` as optional.

#### Scenario: LDG-L0-100-018 behaviour
- **GIVEN** the situation described by record LDG-L0-100-018
- **WHEN** the situation arises in the data model
- **THEN** varDom of parse is optional.

### Requirement: treat attribute scope of tag parse as (LDG-L0-100-019)
ID: SWHJ9-R-1552
Recovered from: LDG-L0-100-019
The system SHALL treat attribute `scope` of tag `parse` as optional.

#### Scenario: LDG-L0-100-019 behaviour
- **GIVEN** the situation described by record LDG-L0-100-019
- **WHEN** the situation arises in the data model
- **THEN** scope of parse is optional.

### Requirement: treat attribute scopeDom of tag parse as (LDG-L0-100-020)
ID: SWHJ9-R-1553
Recovered from: LDG-L0-100-020
The system SHALL treat attribute `scopeDom` of tag `parse` as optional.

#### Scenario: LDG-L0-100-020 behaviour
- **GIVEN** the situation described by record LDG-L0-100-020
- **WHEN** the situation arises in the data model
- **THEN** scopeDom of parse is optional.

### Requirement: treat attribute xml of tag parse as (LDG-L0-100-021)
ID: SWHJ9-R-1554
Recovered from: LDG-L0-100-021
The system SHALL treat attribute `xml` of tag `parse` as optional.

#### Scenario: LDG-L0-100-021 behaviour
- **GIVEN** the situation described by record LDG-L0-100-021
- **WHEN** the situation arises in the data model
- **THEN** xml of parse is optional.

### Requirement: treat attribute systemId of tag parse as (LDG-L0-100-022)
ID: SWHJ9-R-1555
Recovered from: LDG-L0-100-022
The system SHALL treat attribute `systemId` of tag `parse` as optional.

#### Scenario: LDG-L0-100-022 behaviour
- **GIVEN** the situation described by record LDG-L0-100-022
- **WHEN** the situation arises in the data model
- **THEN** systemId of parse is optional.

### Requirement: treat attribute filter of tag parse as (LDG-L0-100-023)
ID: SWHJ9-R-1556
Recovered from: LDG-L0-100-023
The system SHALL treat attribute `filter` of tag `parse` as optional.

#### Scenario: LDG-L0-100-023 behaviour
- **GIVEN** the situation described by record LDG-L0-100-023
- **WHEN** the situation arises in the data model
- **THEN** filter of parse is optional.

### Requirement: provide tag set that saves the result (LDG-L0-100-024)
ID: SWHJ9-R-1557
Recovered from: LDG-L0-100-024
The system SHALL provide tag `set` that saves the result of an XPath expression in a scope, with body content `empty`.

#### Scenario: LDG-L0-100-024 behaviour
- **GIVEN** the situation described by record LDG-L0-100-024
- **WHEN** the situation arises in the data model
- **THEN** set stores an XPath result.

### Requirement: require attribute var of tag set (required (LDG-L0-100-025)
ID: SWHJ9-R-1558
Recovered from: LDG-L0-100-025
The system SHALL require attribute `var` of tag `set` (required `true`).

#### Scenario: LDG-L0-100-025 behaviour
- **GIVEN** the situation described by record LDG-L0-100-025
- **WHEN** the situation arises in the data model
- **THEN** var of set is mandatory.

### Requirement: treat attribute select of tag set as (LDG-L0-100-026)
ID: SWHJ9-R-1559
Recovered from: LDG-L0-100-026
The system SHALL treat attribute `select` of tag `set` as optional (required `false`).

#### Scenario: LDG-L0-100-026 behaviour
- **GIVEN** the situation described by record LDG-L0-100-026
- **WHEN** the situation arises in the data model
- **THEN** select of set is optional.

### Requirement: treat attribute scope of tag set as (LDG-L0-100-027)
ID: SWHJ9-R-1560
Recovered from: LDG-L0-100-027
The system SHALL treat attribute `scope` of tag `set` as optional.

#### Scenario: LDG-L0-100-027 behaviour
- **GIVEN** the situation described by record LDG-L0-100-027
- **WHEN** the situation arises in the data model
- **THEN** scope of set is optional.

### Requirement: provide tag transform that transforms a source (LDG-L0-100-028)
ID: SWHJ9-R-2970
Recovered from: LDG-L0-100-028
The system SHALL provide tag `transform` that transforms a source XML document with an XSLT stylesheet, with body content `JSP`. The system SHALL validate the `transform` tag with tei-class `org.apache.taglibs.standard.tei.XmlTransformTEI`.

#### Scenario: LDG-L0-100-028 behaviour
- **GIVEN** the situation described by record LDG-L0-100-028
- **WHEN** the situation arises in the data model
- **THEN** transform applies an XSLT stylesheet to XML and is validated by a helper class.

### Requirement: treat attribute var of tag transform as (LDG-L0-100-029)
ID: SWHJ9-R-1561
Recovered from: LDG-L0-100-029
The system SHALL treat attribute `var` of tag `transform` as optional.

#### Scenario: LDG-L0-100-029 behaviour
- **GIVEN** the situation described by record LDG-L0-100-029
- **WHEN** the situation arises in the data model
- **THEN** var of transform is optional.

### Requirement: treat attribute scope of tag transform as (LDG-L0-100-030)
ID: SWHJ9-R-1562
Recovered from: LDG-L0-100-030
The system SHALL treat attribute `scope` of tag `transform` as optional.

#### Scenario: LDG-L0-100-030 behaviour
- **GIVEN** the situation described by record LDG-L0-100-030
- **WHEN** the situation arises in the data model
- **THEN** scope of transform is optional.

### Requirement: treat attribute result of tag transform as (LDG-L0-100-031)
ID: SWHJ9-R-1563
Recovered from: LDG-L0-100-031
The system SHALL treat attribute `result` of tag `transform` as optional.

#### Scenario: LDG-L0-100-031 behaviour
- **GIVEN** the situation described by record LDG-L0-100-031
- **WHEN** the situation arises in the data model
- **THEN** result of transform is optional.

### Requirement: treat attribute xml of tag transform as (LDG-L0-100-032)
ID: SWHJ9-R-1564
Recovered from: LDG-L0-100-032
The system SHALL treat attribute `xml` of tag `transform` as optional.

#### Scenario: LDG-L0-100-032 behaviour
- **GIVEN** the situation described by record LDG-L0-100-032
- **WHEN** the situation arises in the data model
- **THEN** xml of transform is optional.

### Requirement: treat attribute xmlSystemId of tag transform as (LDG-L0-100-033)
ID: SWHJ9-R-1565
Recovered from: LDG-L0-100-033
The system SHALL treat attribute `xmlSystemId` of tag `transform` as optional.

#### Scenario: LDG-L0-100-033 behaviour
- **GIVEN** the situation described by record LDG-L0-100-033
- **WHEN** the situation arises in the data model
- **THEN** xmlSystemId of transform is optional.

### Requirement: treat attribute xslt of tag transform as (LDG-L0-100-034)
ID: SWHJ9-R-1566
Recovered from: LDG-L0-100-034
The system SHALL treat attribute `xslt` of tag `transform` as optional.

#### Scenario: LDG-L0-100-034 behaviour
- **GIVEN** the situation described by record LDG-L0-100-034
- **WHEN** the situation arises in the data model
- **THEN** xslt of transform is optional.

### Requirement: treat attribute xsltSystemId of tag transform as (LDG-L0-100-035)
ID: SWHJ9-R-1567
Recovered from: LDG-L0-100-035
The system SHALL treat attribute `xsltSystemId` of tag `transform` as optional.

#### Scenario: LDG-L0-100-035 behaviour
- **GIVEN** the situation described by record LDG-L0-100-035
- **WHEN** the situation arises in the data model
- **THEN** xsltSystemId of transform is optional.

### Requirement: provide tag when with body content JSP (LDG-L0-100-036)
ID: SWHJ9-R-1568
Recovered from: LDG-L0-100-036
The system SHALL provide tag `when` with body content `JSP`; GIVEN its expression WHEN it evaluates to `true` THEN its body is included.

#### Scenario: LDG-L0-100-036 behaviour
- **GIVEN** the situation described by record LDG-L0-100-036
- **WHEN** the situation arises in the data model
- **THEN** when includes its body if its expression is true.

### Requirement: require attribute select of tag when (required (LDG-L0-100-037)
ID: SWHJ9-R-1569
Recovered from: LDG-L0-100-037
The system SHALL require attribute `select` of tag `when` (required `true`).

#### Scenario: LDG-L0-100-037 behaviour
- **GIVEN** the situation described by record LDG-L0-100-037
- **WHEN** the situation arises in the data model
- **THEN** select of when is mandatory.

### Requirement: include the EJB module waf-ejb.jar in the (LDG-L0-100-038)
ID: SWHJ9-R-1570
Recovered from: LDG-L0-100-038
The system SHALL include the EJB module `waf-ejb.jar` in the application.

#### Scenario: LDG-L0-100-038 behaviour
- **GIVEN** the situation described by record LDG-L0-100-038
- **WHEN** the situation arises in the data model
- **THEN** The application contains the EJB module waf-ejb.jar.

### Requirement: include the web module waf.war with context (LDG-L0-100-039)
ID: SWHJ9-R-1571
Recovered from: LDG-L0-100-039
The system SHALL include the web module `waf.war` with context root `waf` in the application.

#### Scenario: LDG-L0-100-039 behaviour
- **GIVEN** the situation described by record LDG-L0-100-039
- **WHEN** the situation arises in the data model
- **THEN** The application contains the web module waf.war at context root waf.

### Requirement: configure validator JstlXmlTLV with an expressionAttributes list (LDG-L0-100-040)
ID: SWHJ9-R-2971
Recovered from: LDG-L0-100-040
The system SHALL configure validator JstlXmlTLV with an expressionAttributes list naming the tag:attribute combinations that accept expressions (`out:escapeXml`, `parse:xml`, `parse:systemId`, `parse:filter`, `transform:xml`, `transform:xmlSystemId`, `transform:xslt`, `transform:xsltSystemId`, `transform:result`), which the validator uses to determine which attributes need syntax validation; GIVEN this, every attribute in the TLD still declares rtexprvalue `false`. The system SHALL declare the library with prefix `x` and URI `http://java.sun.com/jstl/xml`, where `if` has optional var/scope and `set` has required var.

#### Scenario: LDG-L0-100-040 behaviour
- **GIVEN** the situation described by record LDG-L0-100-040
- **WHEN** the situation arises in the data model
- **THEN** The XML tag library validator lists attributes that accept expressions, though every attribute declares no runtime expressions.

### Requirement: when screen flow data is constructed, store (LDG-L0-103-001)
ID: SWHJ9-R-1572
Recovered from: LDG-L0-103-001
The system SHALL, when screen flow data is constructed, store the exception mappings and the default screen as given.

#### Scenario: LDG-L0-103-001 behaviour
- **GIVEN** the situation described by record LDG-L0-103-001
- **WHEN** the situation arises in the data model
- **THEN** Screen flow data keeps the exception mappings and default screen it is created with.

### Requirement: render screen flow data as text in (LDG-L0-103-002)
ID: SWHJ9-R-1573
Recovered from: LDG-L0-103-002
The system SHALL render screen flow data as text in the form `ScreenFlowData: {defaultScreen=` default screen `, ` then ` exceptionMappings=` mappings `}`.

#### Scenario: LDG-L0-103-002 behaviour
- **GIVEN** the situation described by record LDG-L0-103-002
- **WHEN** the situation arises in the data model
- **THEN** The text form of screen flow data lists the default screen and then the exception mappings in a fixed format.

### Requirement: define the web key constants, with the (LDG-L0-103-006)
ID: SWHJ9-R-0479
Recovered from: LDG-L0-103-006
The system SHALL define the web key constants, with the client controller key value `com.sun.j2ee.blueprints.waf.EJB_CLIENT_CONTROLLER ` including a trailing space.

#### Scenario: LDG-L0-103-006 behaviour
- **GIVEN** the situation described by record LDG-L0-103-006
- **WHEN** the situation arises in the data model
- **THEN** Shared web key constants are defined; the client controller key value ends with a trailing space.

### Requirement: allow an event exception to be created (LDG-L0-103-007)
ID: SWHJ9-R-1574
Recovered from: LDG-L0-103-007
The system SHALL allow an event exception to be created with no message or with a message string.

#### Scenario: LDG-L0-103-007 behaviour
- **GIVEN** the situation described by record LDG-L0-103-007
- **WHEN** the situation arises in the data model
- **THEN** Event exceptions may be created with or without a message.

### Requirement: store the payload given when an event (LDG-L0-103-008)
ID: SWHJ9-R-1575
Recovered from: LDG-L0-103-008
The system SHALL store the payload given when an event response is created.

#### Scenario: LDG-L0-103-008 behaviour
- **GIVEN** the situation described by record LDG-L0-103-008
- **WHEN** the situation arises in the data model
- **THEN** An event response keeps its payload.

### Requirement: return the stored payload of an event (LDG-L0-103-009)
ID: SWHJ9-R-0480
Recovered from: LDG-L0-103-009
The system SHALL return the stored payload of an event response, which is null by default.

#### Scenario: LDG-L0-103-009 behaviour
- **GIVEN** the situation described by record LDG-L0-103-009
- **WHEN** the situation arises in the data model
- **THEN** The payload is returned as stored, null if none.

### Requirement: return the stored default screen and the (LDG-L0-103-010)
ID: SWHJ9-R-0481
Recovered from: LDG-L0-103-010
The system SHALL return the stored default screen and the stored exception mappings themselves, not a copy; the default screen is null by default.

#### Scenario: LDG-L0-103-010 behaviour
- **GIVEN** the situation described by record LDG-L0-103-010
- **WHEN** the situation arises in the data model
- **THEN** Screen flow data returns its stored values directly.

### Requirement: store the value given to the EJB (LDG-L0-104-001)
ID: SWHJ9-R-0482
Recovered from: LDG-L0-104-001
The system SHALL store the value given to the EJB action class name setter on an event, including `null`, and SHALL NOT process any command in the event itself.

#### Scenario: LDG-L0-104-001 behaviour
- **GIVEN** the situation described by record LDG-L0-104-001
- **WHEN** the situation arises in the data model
- **THEN** An event simply remembers the action class name it is given, including no value; it does not run anything.

### Requirement: return null as the event name WHEN (LDG-L0-104-002)
ID: SWHJ9-R-1576
Recovered from: LDG-L0-104-002
The system SHALL return `null` as the event name WHEN a base event does not override the name.

#### Scenario: LDG-L0-104-002 behaviour
- **GIVEN** the situation described by record LDG-L0-104-002
- **WHEN** the situation arises in the data model
- **THEN** A base event has no name unless a specific event type supplies one.

### Requirement: raise an unchecked application exception carrying the (LDG-L0-104-005)
ID: SWHJ9-R-1577
Recovered from: LDG-L0-104-005
The system SHALL raise an unchecked application exception carrying the given message WHEN it is constructed with a message.

#### Scenario: LDG-L0-104-005 behaviour
- **GIVEN** the situation described by record LDG-L0-104-005
- **WHEN** the situation arises in the data model
- **THEN** Application errors are unchecked and carry the message they were given.

### Requirement: raise an unchecked general-failure exception carrying the (LDG-L0-104-006)
ID: SWHJ9-R-1578
Recovered from: LDG-L0-104-006
The system SHALL raise an unchecked general-failure exception carrying the message and no stored cause WHEN constructed with a message only.

#### Scenario: LDG-L0-104-006 behaviour
- **GIVEN** the situation described by record LDG-L0-104-006
- **WHEN** the situation arises in the data model
- **THEN** A general failure created with only a message has no underlying cause.

### Requirement: return Received throwable with Message: followed by (LDG-L0-104-007)
ID: SWHJ9-R-1579
Recovered from: LDG-L0-104-007
The system SHALL return `Received throwable with Message: ` followed by the stored throwable''s message WHEN the throwable is requested. GIVEN no throwable was stored (message-only construction) WHEN requested THEN a null pointer failure SHALL occur.

#### Scenario: LDG-L0-104-007 behaviour
- **GIVEN** the situation described by record LDG-L0-104-007
- **WHEN** the situation arises in the data model
- **THEN** The general failure reports the underlying cause's message with a fixed prefix; it fails if there is no cause.

### Requirement: NOT allow the JNDI names constants class (LDG-L0-104-008)
ID: SWHJ9-R-1580
Recovered from: LDG-L0-104-008
The system SHALL NOT allow the JNDI names constants class to be instantiated.

#### Scenario: LDG-L0-104-008 behaviour
- **GIVEN** the situation described by record LDG-L0-104-008
- **WHEN** the situation arises in the data model
- **THEN** The names holder cannot be created as an object.

### Requirement: use java:comp/env/ejb/EJBController as the name of the (LDG-L0-104-009)
ID: SWHJ9-R-1581
Recovered from: LDG-L0-104-009
The system SHALL use `java:comp/env/ejb/EJBController` as the name of the EJB controller home.

#### Scenario: LDG-L0-104-009 behaviour
- **GIVEN** the situation described by record LDG-L0-104-009
- **WHEN** the situation arises in the data model
- **THEN** The EJB controller home is looked up by a fixed name.

### Requirement: use java:comp/env/param/ComponentManager as the component manager name (LDG-L0-104-010)
ID: SWHJ9-R-1582
Recovered from: LDG-L0-104-010
The system SHALL use `java:comp/env/param/ComponentManager` as the component manager name.

#### Scenario: LDG-L0-104-010 behaviour
- **GIVEN** the situation described by record LDG-L0-104-010
- **WHEN** the situation arises in the data model
- **THEN** The component manager is looked up by a fixed name.

### Requirement: use java:comp/env/param/WebController as the default web controller (LDG-L0-104-011)
ID: SWHJ9-R-1583
Recovered from: LDG-L0-104-011
The system SHALL use `java:comp/env/param/WebController` as the default web controller name.

#### Scenario: LDG-L0-104-011 behaviour
- **GIVEN** the situation described by record LDG-L0-104-011
- **WHEN** the situation arises in the data model
- **THEN** The default web controller is looked up by a fixed name.

### Requirement: set the exception message to the given (LDG-L0-104-015)
ID: SWHJ9-R-1584
Recovered from: LDG-L0-104-015
The system SHALL set the exception message to the given string and store the given throwable as the wrapped cause WHEN a general-failure exception is constructed with a message and a throwable. GIVEN no throwable was stored WHEN the throwable is requested THEN a null reference failure SHALL occur, as with the single-argument constructor.

#### Scenario: LDG-L0-104-015 behaviour
- **GIVEN** the situation described by record LDG-L0-104-015
- **WHEN** the situation arises in the data model
- **THEN** A general failure built with a message and cause keeps both and reports the cause later.

### Requirement: return null WHEN the EJB action class (LDG-L0-104-016)
ID: SWHJ9-R-0483
Recovered from: LDG-L0-104-016
The system SHALL return `null` WHEN the EJB action class name is read on a new event with none set.

#### Scenario: LDG-L0-104-016 behaviour
- **GIVEN** the situation described by record LDG-L0-104-016
- **WHEN** the situation arises in the data model
- **THEN** A new event has no action class name by default.

### Requirement: provide a client_cache_link tag with JSP body (LDG-L0-105-001)
ID: SWHJ9-R-1585
Recovered from: LDG-L0-105-001
The system SHALL provide a `client_cache_link` tag with JSP body content that renders a button or image link inside a form carrying the current page parameters and request attributes as hidden form variables serialized as Base 64 encoded strings, so a flow handler can forward to a page with the same attributes.

#### Scenario: LDG-L0-105-001 behaviour
- **GIVEN** the situation described by record LDG-L0-105-001
- **WHEN** the situation arises in the data model
- **THEN** A link tag renders a button or image link that carries the current page's parameters and attributes as hidden encoded values so the next page keeps them.

### Requirement: require attribute id on the client cache (LDG-L0-105-002)
ID: SWHJ9-R-1586
Recovered from: LDG-L0-105-002
The system SHALL require attribute `id` on the client cache link tag and accept runtime expressions for it.

#### Scenario: LDG-L0-105-002 behaviour
- **GIVEN** the situation described by record LDG-L0-105-002
- **WHEN** the situation arises in the data model
- **THEN** The id attribute is mandatory and may be computed at runtime.

### Requirement: require attribute targetURL on the client cache (LDG-L0-105-003)
ID: SWHJ9-R-1587
Recovered from: LDG-L0-105-003
The system SHALL require attribute `targetURL` on the client cache link tag and accept runtime expressions for it.

#### Scenario: LDG-L0-105-003 behaviour
- **GIVEN** the situation described by record LDG-L0-105-003
- **WHEN** the situation arises in the data model
- **THEN** The targetURL attribute is mandatory and may be computed at runtime.

### Requirement: treat attribute encodeRequestParameters as optional and accept (LDG-L0-105-004)
ID: SWHJ9-R-1588
Recovered from: LDG-L0-105-004
The system SHALL treat attribute `encodeRequestParameters` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-105-004 behaviour
- **GIVEN** the situation described by record LDG-L0-105-004
- **WHEN** the situation arises in the data model
- **THEN** The encodeRequestParameters attribute is optional and may be computed at runtime.

### Requirement: treat attribute alt as optional and accept (LDG-L0-105-005)
ID: SWHJ9-R-1589
Recovered from: LDG-L0-105-005
The system SHALL treat attribute `alt` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-105-005 behaviour
- **GIVEN** the situation described by record LDG-L0-105-005
- **WHEN** the situation arises in the data model
- **THEN** The alt attribute is optional and may be computed at runtime.

### Requirement: treat attribute encodeRequestAttributes as optional and accept (LDG-L0-105-006)
ID: SWHJ9-R-1590
Recovered from: LDG-L0-105-006
The system SHALL treat attribute `encodeRequestAttributes` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-105-006 behaviour
- **GIVEN** the situation described by record LDG-L0-105-006
- **WHEN** the situation arises in the data model
- **THEN** The encodeRequestAttributes attribute is optional and may be computed at runtime.

### Requirement: treat attribute buttonText as optional and accept (LDG-L0-105-007)
ID: SWHJ9-R-1591
Recovered from: LDG-L0-105-007
The system SHALL treat attribute `buttonText` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-105-007 behaviour
- **GIVEN** the situation described by record LDG-L0-105-007
- **WHEN** the situation arises in the data model
- **THEN** The buttonText attribute is optional and may be computed at runtime.

### Requirement: treat attribute imageURL as optional and accept (LDG-L0-105-008)
ID: SWHJ9-R-1592
Recovered from: LDG-L0-105-008
The system SHALL treat attribute `imageURL` as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-105-008 behaviour
- **GIVEN** the situation described by record LDG-L0-105-008
- **WHEN** the situation arises in the data model
- **THEN** The imageURL attribute is optional and may be computed at runtime.

### Requirement: provide a param tag with JSP body (LDG-L0-105-009)
ID: SWHJ9-R-1593
Recovered from: LDG-L0-105-009
The system SHALL provide a `param` tag with JSP body content that specifies a parameter used with the client cache link tag.

#### Scenario: LDG-L0-105-009 behaviour
- **GIVEN** the situation described by record LDG-L0-105-009
- **WHEN** the situation arises in the data model
- **THEN** A param tag supplies a parameter for the client cache link.

### Requirement: require attribute name on the param tag (LDG-L0-105-010)
ID: SWHJ9-R-1594
Recovered from: LDG-L0-105-010
The system SHALL require attribute `name` on the `param` tag and accept runtime expressions for it.

#### Scenario: LDG-L0-105-010 behaviour
- **GIVEN** the situation described by record LDG-L0-105-010
- **WHEN** the situation arises in the data model
- **THEN** The param name is mandatory and may be computed at runtime.

### Requirement: require attribute value on the param tag (LDG-L0-105-011)
ID: SWHJ9-R-1595
Recovered from: LDG-L0-105-011
The system SHALL require attribute `value` on the `param` tag and accept runtime expressions for it.

#### Scenario: LDG-L0-105-011 behaviour
- **GIVEN** the situation described by record LDG-L0-105-011
- **WHEN** the situation arises in the data model
- **THEN** The param value is mandatory and may be computed at runtime.

### Requirement: provide a cache tag with JSP body (LDG-L0-105-012)
ID: SWHJ9-R-1596
Recovered from: LDG-L0-105-012
The system SHALL provide a `cache` tag with JSP body content that enables content to be refreshed only after a specific amount of time.

#### Scenario: LDG-L0-105-012 behaviour
- **GIVEN** the situation described by record LDG-L0-105-012
- **WHEN** the situation arises in the data model
- **THEN** A cache tag keeps page content until a set time has passed before refreshing it.

### Requirement: require attribute scope on the cache tag (LDG-L0-105-013)
ID: SWHJ9-R-1597
Recovered from: LDG-L0-105-013
The system SHALL require attribute `scope` on the `cache` tag and accept runtime expressions for it.

#### Scenario: LDG-L0-105-013 behaviour
- **GIVEN** the situation described by record LDG-L0-105-013
- **WHEN** the situation arises in the data model
- **THEN** The cache scope is mandatory and may be computed at runtime.

### Requirement: treat attribute duration of the cache tag (LDG-L0-105-014)
ID: SWHJ9-R-1598
Recovered from: LDG-L0-105-014
The system SHALL treat attribute `duration` of the `cache` tag as optional and accept runtime expressions for it.

#### Scenario: LDG-L0-105-014 behaviour
- **GIVEN** the situation described by record LDG-L0-105-014
- **WHEN** the situation arises in the data model
- **THEN** The cache duration is optional and may be computed at runtime.

### Requirement: require attribute name on the cache tag (LDG-L0-105-015)
ID: SWHJ9-R-1599
Recovered from: LDG-L0-105-015
The system SHALL require attribute `name` on the `cache` tag and accept runtime expressions for it.

#### Scenario: LDG-L0-105-015 behaviour
- **GIVEN** the situation described by record LDG-L0-105-015
- **WHEN** the situation arises in the data model
- **THEN** The cache name is mandatory and may be computed at runtime.

### Requirement: provide a form tag with JSP body (LDG-L0-105-016)
ID: SWHJ9-R-0484
Recovered from: LDG-L0-105-016
The system SHALL provide a `form` tag with JSP body content that provides a form whose input can be validated upon submission, and the attributes `name`, `action` and `method` of the tag SHALL accept runtime expressions.

#### Scenario: LDG-L0-105-016 behaviour
- **GIVEN** the situation described by record LDG-L0-105-016
- **WHEN** the situation arises in the data model
- **THEN** A form tag provides a form whose input is validated on submission; its name, action and method may be computed at runtime.

### Requirement: require attribute name on the form tag (LDG-L0-105-017)
ID: SWHJ9-R-1600
Recovered from: LDG-L0-105-017
The system SHALL require attribute `name` on the `form` tag.

#### Scenario: LDG-L0-105-017 behaviour
- **GIVEN** the situation described by record LDG-L0-105-017
- **WHEN** the situation arises in the data model
- **THEN** The form name is mandatory.

### Requirement: require attribute action on the form tag (LDG-L0-105-018)
ID: SWHJ9-R-1601
Recovered from: LDG-L0-105-018
The system SHALL require attribute `action` on the `form` tag.

#### Scenario: LDG-L0-105-018 behaviour
- **GIVEN** the situation described by record LDG-L0-105-018
- **WHEN** the situation arises in the data model
- **THEN** The form action is mandatory.

### Requirement: require attribute method on the form tag (LDG-L0-105-019)
ID: SWHJ9-R-1602
Recovered from: LDG-L0-105-019
The system SHALL require attribute `method` on the `form` tag.

#### Scenario: LDG-L0-105-019 behaviour
- **GIVEN** the situation described by record LDG-L0-105-019
- **WHEN** the situation arises in the data model
- **THEN** The form method is mandatory.

### Requirement: provide a checkbox tag with JSP body (LDG-L0-105-020)
ID: SWHJ9-R-1603
Recovered from: LDG-L0-105-020
The system SHALL provide a `checkbox` tag with JSP body content that is an enhanced version of the html Checkbox input tag.

#### Scenario: LDG-L0-105-020 behaviour
- **GIVEN** the situation described by record LDG-L0-105-020
- **WHEN** the situation arises in the data model
- **THEN** An enhanced checkbox tag is available.

### Requirement: treat attribute name of the checkbox tag (LDG-L0-105-021)
ID: SWHJ9-R-1604
Recovered from: LDG-L0-105-021
The system SHALL treat attribute `name` of the `checkbox` tag as optional.

#### Scenario: LDG-L0-105-021 behaviour
- **GIVEN** the situation described by record LDG-L0-105-021
- **WHEN** the situation arises in the data model
- **THEN** The checkbox name is optional.

### Requirement: provide a checked tag with JSP body (LDG-L0-105-022)
ID: SWHJ9-R-1605
Recovered from: LDG-L0-105-022
The system SHALL provide a `checked` tag with JSP body content that is used with the checkbox to specify whether the checkbox is checked.

#### Scenario: LDG-L0-105-022 behaviour
- **GIVEN** the situation described by record LDG-L0-105-022
- **WHEN** the situation arises in the data model
- **THEN** A checked tag sets whether a checkbox is checked.

### Requirement: treat attribute name of the checked tag (LDG-L0-105-023)
ID: SWHJ9-R-1606
Recovered from: LDG-L0-105-023
The system SHALL treat attribute `name` of the `checked` tag as optional.

#### Scenario: LDG-L0-105-023 behaviour
- **GIVEN** the situation described by record LDG-L0-105-023
- **WHEN** the situation arises in the data model
- **THEN** The checked name is optional.

### Requirement: provide an input tag with JSP body (LDG-L0-105-024)
ID: SWHJ9-R-0485
Recovered from: LDG-L0-105-024
The system SHALL provide an `input` tag with JSP body content that is an input field that can be validated, used with the form tag, and all its attributes (`type`, `size`, `name`, `validation`, `maxlength`, `cssClass`, `value`) SHALL accept runtime expressions.

#### Scenario: LDG-L0-105-024 behaviour
- **GIVEN** the situation described by record LDG-L0-105-024
- **WHEN** the situation arises in the data model
- **THEN** A validated input field tag is used within the form tag; all its attributes may be computed at runtime.

### Requirement: require attribute type on the input tag (LDG-L0-105-025)
ID: SWHJ9-R-1607
Recovered from: LDG-L0-105-025
The system SHALL require attribute `type` on the `input` tag.

#### Scenario: LDG-L0-105-025 behaviour
- **GIVEN** the situation described by record LDG-L0-105-025
- **WHEN** the situation arises in the data model
- **THEN** The input type is mandatory.

### Requirement: treat attribute size of the input tag (LDG-L0-105-026)
ID: SWHJ9-R-1608
Recovered from: LDG-L0-105-026
The system SHALL treat attribute `size` of the `input` tag as optional.

#### Scenario: LDG-L0-105-026 behaviour
- **GIVEN** the situation described by record LDG-L0-105-026
- **WHEN** the situation arises in the data model
- **THEN** The input size is optional.

### Requirement: treat attribute name of the input tag (LDG-L0-105-027)
ID: SWHJ9-R-1609
Recovered from: LDG-L0-105-027
The system SHALL treat attribute `name` of the `input` tag as optional.

#### Scenario: LDG-L0-105-027 behaviour
- **GIVEN** the situation described by record LDG-L0-105-027
- **WHEN** the situation arises in the data model
- **THEN** The input name is optional.

### Requirement: treat attribute validation of the input tag (LDG-L0-105-028)
ID: SWHJ9-R-1610
Recovered from: LDG-L0-105-028
The system SHALL treat attribute `validation` of the `input` tag as optional.

#### Scenario: LDG-L0-105-028 behaviour
- **GIVEN** the situation described by record LDG-L0-105-028
- **WHEN** the situation arises in the data model
- **THEN** The input validation is optional.

### Requirement: treat attribute maxlength of the input tag (LDG-L0-105-029)
ID: SWHJ9-R-1611
Recovered from: LDG-L0-105-029
The system SHALL treat attribute `maxlength` of the `input` tag as optional.

#### Scenario: LDG-L0-105-029 behaviour
- **GIVEN** the situation described by record LDG-L0-105-029
- **WHEN** the situation arises in the data model
- **THEN** The input maxlength is optional.

### Requirement: treat attribute cssClass of the input tag (LDG-L0-105-030)
ID: SWHJ9-R-1612
Recovered from: LDG-L0-105-030
The system SHALL treat attribute `cssClass` of the `input` tag as optional.

#### Scenario: LDG-L0-105-030 behaviour
- **GIVEN** the situation described by record LDG-L0-105-030
- **WHEN** the situation arises in the data model
- **THEN** The input cssClass is optional.

### Requirement: treat attribute value of the input tag (LDG-L0-105-031)
ID: SWHJ9-R-1613
Recovered from: LDG-L0-105-031
The system SHALL treat attribute `value` of the `input` tag as optional.

#### Scenario: LDG-L0-105-031 behaviour
- **GIVEN** the situation described by record LDG-L0-105-031
- **WHEN** the situation arises in the data model
- **THEN** The input value is optional.

### Requirement: declare a name tag with JSP body (LDG-L0-105-032)
ID: SWHJ9-R-0486
Recovered from: LDG-L0-105-032
The system SHALL declare a `name` tag with JSP body content and no documentation (FIXME), and the tags `name`, `value` and `selected` SHALL declare no attributes.

#### Scenario: LDG-L0-105-032 behaviour
- **GIVEN** the situation described by record LDG-L0-105-032
- **WHEN** the situation arises in the data model
- **THEN** The name tag is declared without documentation; name, value and selected tags have no attributes.

### Requirement: declare a value tag with JSP body (LDG-L0-105-033)
ID: SWHJ9-R-0487
Recovered from: LDG-L0-105-033
The system SHALL declare a `value` tag with JSP body content and no documentation (FIXME).

#### Scenario: LDG-L0-105-033 behaviour
- **GIVEN** the situation described by record LDG-L0-105-033
- **WHEN** the situation arises in the data model
- **THEN** The value tag is declared without documentation.

### Requirement: declare a select tag with JSP body (LDG-L0-105-034)
ID: SWHJ9-R-0488
Recovered from: LDG-L0-105-034
The system SHALL declare a `select` tag with JSP body content and no documentation (FIXME), and the attributes of select (`name`, `size`, `editable`), option (`value`), checkbox (`name`) and checked (`name`) SHALL accept runtime expressions.

#### Scenario: LDG-L0-105-034 behaviour
- **GIVEN** the situation described by record LDG-L0-105-034
- **WHEN** the situation arises in the data model
- **THEN** The select tag is declared without documentation; the attributes of select, option, checkbox and checked may be computed at runtime.

### Requirement: require attribute name on the select tag (LDG-L0-105-035)
ID: SWHJ9-R-1614
Recovered from: LDG-L0-105-035
The system SHALL require attribute `name` on the `select` tag.

#### Scenario: LDG-L0-105-035 behaviour
- **GIVEN** the situation described by record LDG-L0-105-035
- **WHEN** the situation arises in the data model
- **THEN** The select name is mandatory.

### Requirement: treat attribute size of the select tag (LDG-L0-105-036)
ID: SWHJ9-R-1615
Recovered from: LDG-L0-105-036
The system SHALL treat attribute `size` of the `select` tag as optional.

#### Scenario: LDG-L0-105-036 behaviour
- **GIVEN** the situation described by record LDG-L0-105-036
- **WHEN** the situation arises in the data model
- **THEN** The select size is optional.

### Requirement: treat attribute editable of the select tag (LDG-L0-105-037)
ID: SWHJ9-R-1616
Recovered from: LDG-L0-105-037
The system SHALL treat attribute `editable` of the `select` tag as optional.

#### Scenario: LDG-L0-105-037 behaviour
- **GIVEN** the situation described by record LDG-L0-105-037
- **WHEN** the situation arises in the data model
- **THEN** The select editable setting is optional.

### Requirement: declare a selected tag with JSP body (LDG-L0-105-038)
ID: SWHJ9-R-0489
Recovered from: LDG-L0-105-038
The system SHALL declare a `selected` tag with JSP body content and no documentation (FIXME).

#### Scenario: LDG-L0-105-038 behaviour
- **GIVEN** the situation described by record LDG-L0-105-038
- **WHEN** the situation arises in the data model
- **THEN** The selected tag is declared without documentation.

### Requirement: declare an option tag with JSP body (LDG-L0-105-039)
ID: SWHJ9-R-0490
Recovered from: LDG-L0-105-039
The system SHALL declare an `option` tag with JSP body content and no documentation (FIXME).

#### Scenario: LDG-L0-105-039 behaviour
- **GIVEN** the situation described by record LDG-L0-105-039
- **WHEN** the situation arises in the data model
- **THEN** The option tag is declared without documentation.

### Requirement: require attribute value on the option tag (LDG-L0-105-040)
ID: SWHJ9-R-1617
Recovered from: LDG-L0-105-040
The system SHALL require attribute `value` on the `option` tag.

#### Scenario: LDG-L0-105-040 behaviour
- **GIVEN** the situation described by record LDG-L0-105-040
- **WHEN** the situation arises in the data model
- **THEN** The option value is mandatory.

### Requirement: declare the tag library with tlibversion 1.0 (LDG-L0-105-041)
ID: SWHJ9-R-0491
Recovered from: LDG-L0-105-041
The system SHALL declare the tag library with tlibversion `1.0`, jspversion `1.1`, shortname `WafTags`, an empty uri, and info `BluePrints Web Application Framework Tags`.

#### Scenario: LDG-L0-105-041 behaviour
- **GIVEN** the situation described by record LDG-L0-105-041
- **WHEN** the situation arises in the data model
- **THEN** The tag library is identified as WafTags version 1.0 for JSP 1.1 with the description 'BluePrints Web Application Framework Tags'.

### Requirement: the system SHALL register a component manager (LDG-L0-106-001)
ID: SWHJ9-R-1618
Recovered from: LDG-L0-106-001
WHEN the web application starts THEN the system SHALL register a component manager to receive application lifecycle events.

#### Scenario: LDG-L0-106-001 behaviour
- **GIVEN** the situation described by record LDG-L0-106-001
- **WHEN** the situation arises in the data model
- **THEN** A component manager is notified of application lifecycle events when the web application starts.

### Requirement: define the component manager implementation class through (LDG-L0-106-007)
ID: SWHJ9-R-1619
Recovered from: LDG-L0-106-007
The system SHALL define the component manager implementation class through a String environment entry.

#### Scenario: LDG-L0-106-007 behaviour
- **GIVEN** the situation described by record LDG-L0-106-007
- **WHEN** the situation arises in the data model
- **THEN** The component manager implementation is configured by an environment entry.

### Requirement: define the web controller implementation class through (LDG-L0-106-008)
ID: SWHJ9-R-1620
Recovered from: LDG-L0-106-008
The system SHALL define the web controller implementation class through a String environment entry.

#### Scenario: LDG-L0-106-008 behaviour
- **GIVEN** the situation described by record LDG-L0-106-008
- **WHEN** the situation arises in the data model
- **THEN** The web controller implementation is configured by an environment entry.

### Requirement: let the web tier reference the session (LDG-L0-106-009)
ID: SWHJ9-R-1621
Recovered from: LDG-L0-106-009
The system SHALL let the web tier reference the session controller component through its local interface.

#### Scenario: LDG-L0-106-009 behaviour
- **GIVEN** the situation described by record LDG-L0-106-009
- **WHEN** the situation arises in the data model
- **THEN** The web tier uses the session controller through a local reference.

### Requirement: Tag Libraries page (LDG-L0-109-001)
ID: SWHJ9-R-0492
Recovered from: LDG-L0-109-001
The system SHALL show a page with the heading `Tag Libraries`. The page SHALL offer a section `Smart Tags` with links `Client State Tag` and `Cache Tag`. The page SHALL always show a section `Form Tags` with links `Form Tag`, `Input Tag`, `Select Tag` and `Checkbox Tag`.

#### Scenario: Tag Libraries page case 1
- **GIVEN** the Tag Libraries page is displayed
- **WHEN** the page renders
- **THEN** it shows the heading `Tag Libraries`, a section `Smart Tags` with links `Client State Tag` and `Cache Tag`, and always a section `Form Tags` with links `Form Tag`, `Input Tag`, `Select Tag` and `Checkbox Tag`

### Requirement: Page layout template (LDG-L0-109-002)
ID: SWHJ9-R-2972
Recovered from: LDG-L0-109-002
The system SHALL render the page layout as UTF-8 HTML (`text/html;charset=UTF-8`) inserting title, banner, sidebar, body and footer parameters, with the sidebar in a `25%` width column and the body in a `75%` width column. GIVEN the sidebar cell carries the misspelled attribute `bgccolor="gray"` WHEN the page renders THEN no gray background SHALL be applied, and the page body background SHALL be `white`. The system SHALL place the banner above and the footer below the table, centered, with the table `100%` wide and high and `border="0"`.

#### Scenario: Page layout template case 1
- **GIVEN** a page is rendered with the layout template
- **WHEN** the page renders as UTF-8 HTML (`text/html;charset=UTF-8`)
- **THEN** the banner is centered above and the footer centered below a table `100%` wide and high with no border, holding the sidebar in a `25%` column and the body in a `75%` column, with page background `white` and no gray sidebar background

### Requirement: Second page layout template (LDG-L0-109-003)
ID: SWHJ9-R-0493
Recovered from: LDG-L0-109-003
The system SHALL render the second page layout as UTF-8 HTML (`text/html;charset=UTF-8`) inserting title, banner, sidebar, body and footer parameters, with the sidebar in a `25%` width column and the body in a `75%` width column, identical to the other template. GIVEN the sidebar cell carries the misspelled attribute `bgccolor="gray"` WHEN the page renders THEN no gray background SHALL be applied.

#### Scenario: Second page layout template case 1
- **GIVEN** a page is rendered with the second layout template
- **WHEN** the page renders as UTF-8 HTML (`text/html;charset=UTF-8`)
- **THEN** it shows the same structure as the first layout: a `25%` sidebar column and a `75%` body column, with no gray sidebar background

### Requirement: run the event controller as a stateful (LDG-L0-110-005)
ID: SWHJ9-R-1622
Recovered from: LDG-L0-110-005
The system SHALL run the event controller as a stateful session component with container-managed transactions.

#### Scenario: LDG-L0-110-005 behaviour
- **GIVEN** the situation described by record LDG-L0-110-005
- **WHEN** the situation arises in the data model
- **THEN** The event controller keeps state per client session and the container manages its transactions.

### Requirement: the system SHALL run it inside a (LDG-L0-110-006)
ID: SWHJ9-R-0494
Recovered from: LDG-L0-110-006
WHEN the event processing method is invoked through the local interface with an event parameter THEN the system SHALL run it inside a transaction, joining an existing one or starting one if none exists.

#### Scenario: LDG-L0-110-006 behaviour
- **GIVEN** the situation described by record LDG-L0-110-006
- **WHEN** the situation arises in the data model
- **THEN** Processing an event always happens within a transaction, and it is only available through the local interface.

### Requirement: resolve the web module's reference to the (LDG-L0-111-001)
ID: SWHJ9-R-1623
Recovered from: LDG-L0-111-001
The system SHALL resolve the web module's reference to the controller bean to the JNDI name `ejb/waf/waf/EJBController`.

#### Scenario: LDG-L0-111-001 behaviour
- **GIVEN** the situation described by record LDG-L0-111-001
- **WHEN** the situation arises in the data model
- **THEN** The web module's reference `ejb/EJBController` is mapped to the deployed name `ejb/waf/waf/EJBController`.

### Requirement: bind the EJBController enterprise bean to the (LDG-L0-111-002)
ID: SWHJ9-R-1624
Recovered from: LDG-L0-111-002
The system SHALL bind the EJBController enterprise bean to the JNDI name `ejb/waf/waf/EJBController`.

#### Scenario: LDG-L0-111-002 behaviour
- **GIVEN** the situation described by record LDG-L0-111-002
- **WHEN** the situation arises in the data model
- **THEN** The controller bean is published under the name `ejb/waf/waf/EJBController`.

### Requirement: deploy the web module opc.war with context (LDG-L0-13-010)
ID: SWHJ9-R-0495
Recovered from: LDG-L0-13-010
The system SHALL deploy the web module `opc.war` with context root `opc`. The system SHALL give the enterprise beans module `opc-ejb.jar` unique-id `0` and the mailer module `mailer-ejb.jar` unique-id `0`.

#### Scenario: LDG-L0-13-010 behaviour
- **GIVEN** the situation described by record LDG-L0-13-010
- **WHEN** the situation arises in the data model
- **THEN** The web module is served at the context root opc, and both EJB modules have unique id 0.

### Requirement: the system SHALL drop the process manager (LDG-L0-14-007)
ID: SWHJ9-R-1625
Recovered from: LDG-L0-14-007
GIVEN table deletion on undeploy is enabled (`true`), WHEN the application is undeployed, THEN the system SHALL drop the process manager table.

#### Scenario: LDG-L0-14-007 behaviour
- **GIVEN** the situation described by record LDG-L0-14-007
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the manager table.

### Requirement: the system SHALL create the process manager (LDG-L0-14-009)
ID: SWHJ9-R-1626
Recovered from: LDG-L0-14-009
GIVEN table creation on deploy is enabled, WHEN the application is deployed, THEN the system SHALL create the process manager table with `orderId` and `status` as `VARCHAR(255)` and primary key on `orderId`.

#### Scenario: LDG-L0-14-009 behaviour
- **GIVEN** the situation described by record LDG-L0-14-009
- **WHEN** the situation arises in the data model
- **THEN** Deploying creates the manager table keyed by order id.

### Requirement: drop the contact info table on undeploy (LDG-L0-14-018)
ID: SWHJ9-R-1627
Recovered from: LDG-L0-14-018
The system SHALL drop the contact info table on undeploy.

#### Scenario: LDG-L0-14-018 behaviour
- **GIVEN** the situation described by record LDG-L0-14-018
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the contact info table.

### Requirement: on deploy, create the contact info table (LDG-L0-14-020)
ID: SWHJ9-R-1628
Recovered from: LDG-L0-14-020
The system SHALL, on deploy, create the contact info table with `__PMPrimaryKey` as `LONGINT` primary key, `__reverse_contactInfo_poId` as `VARCHAR(255)`, `_address___PMPrimaryKey` as `LONGINT`, and email, familyName, givenName and telephone as `VARCHAR(255)`.

#### Scenario: LDG-L0-14-020 behaviour
- **GIVEN** the situation described by record LDG-L0-14-020
- **WHEN** the situation arises in the data model
- **THEN** Deploying creates the contact info table with these columns.

### Requirement: drop the address table on undeploy (LDG-L0-14-025)
ID: SWHJ9-R-1629
Recovered from: LDG-L0-14-025
The system SHALL drop the address table on undeploy.

#### Scenario: LDG-L0-14-025 behaviour
- **GIVEN** the situation described by record LDG-L0-14-025
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the address table.

### Requirement: on deploy, create the address table with (LDG-L0-14-027)
ID: SWHJ9-R-1630
Recovered from: LDG-L0-14-027
The system SHALL, on deploy, create the address table with `__PMPrimaryKey` and `__reverse_address___PMPrimaryKey` as `LONGINT`, city, country, state, streetName1, streetName2 and zipCode as `VARCHAR(255)`, and primary key `__PMPrimaryKey`.

#### Scenario: LDG-L0-14-027 behaviour
- **GIVEN** the situation described by record LDG-L0-14-027
- **WHEN** the situation arises in the data model
- **THEN** Deploying creates the address table with these columns.

### Requirement: drop the purchase order table on undeploy (LDG-L0-14-033)
ID: SWHJ9-R-1631
Recovered from: LDG-L0-14-033
The system SHALL drop the purchase order table on undeploy.

#### Scenario: LDG-L0-14-033 behaviour
- **GIVEN** the situation described by record LDG-L0-14-033
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the purchase order table.

### Requirement: access the process manager data source jdbc/opc/OPCDB (LDG-L0-14-035)
ID: SWHJ9-R-2973
Recovered from: LDG-L0-14-035
The system SHALL access the process manager data source `jdbc/opc/OPCDB` as default principal `estoreuser`. WHEN the persistent beans are deployed or undeployed, THEN the system SHALL create their tables at deploy and drop them at undeploy (`create-table-deploy` `true`, `delete-table-undeploy` `true`), so undeploy deletes all data. WHEN the process manager component is accessed, THEN the system SHALL require `username_password` authentication in realm `default`, with transport integrity, confidentiality and trust establishment supported.

#### Scenario: LDG-L0-14-035 behaviour
- **GIVEN** the situation described by record LDG-L0-14-035
- **WHEN** the situation arises in the data model
- **THEN** The database is accessed as a fixed user; tables are created on deploy and dropped on undeploy, erasing data; the process manager requires username and password.

### Requirement: on deployment, create the purchase order table (LDG-L0-15-001)
ID: SWHJ9-R-2961
Recovered from: LDG-L0-15-001
The system SHALL, on deployment, create the purchase order table `PurchaseOrderEJBTable` with columns `_contactInfo___PMPrimaryKey` LONGINT, `_creditCard___PMPrimaryKey` LONGINT, `poDate` LONGINT NOT NULL, `poEmailId`, `poId`, `poLocale`, `poUserId` each VARCHAR(255), `poValue` REAL NOT NULL, with primary key `poId` (`pk_PurchaseOrderEJBTabl`). GIVEN the purchase order table is created THEN the system SHALL store the credit card number unencrypted as VARCHAR(255) and SHALL define no foreign key constraints on the contact info or credit card keys.

#### Scenario: LDG-L0-15-001 behaviour
- **GIVEN** the situation described by record LDG-L0-15-001
- **WHEN** the situation arises in the data model
- **THEN** The purchase order table is created at deployment with the listed columns and key. Card numbers are stored in plain text and there are no foreign keys to contact info or credit card.

### Requirement: bind the line item bean under ejb/opc/po/LineItem (LDG-L0-15-003)
ID: SWHJ9-R-1632
Recovered from: LDG-L0-15-003
The system SHALL bind the line item bean under `ejb/opc/po/LineItem`, create its table on deploy and drop it on undeploy.

#### Scenario: LDG-L0-15-003 behaviour
- **GIVEN** the situation described by record LDG-L0-15-003
- **WHEN** the situation arises in the data model
- **THEN** The line item component has a fixed name; its table is created on deploy and dropped on undeploy.

### Requirement: when a line item is created, insert (LDG-L0-15-004)
ID: SWHJ9-R-1633
Recovered from: LDG-L0-15-004
The system SHALL, when a line item is created, insert a row with the key and the seven data columns.

#### Scenario: LDG-L0-15-004 behaviour
- **GIVEN** the situation described by record LDG-L0-15-004
- **WHEN** the situation arises in the data model
- **THEN** Creating a line item inserts the key and seven data columns.

### Requirement: on undeploy, drop LineItemEJBTable (LDG-L0-15-005)
ID: SWHJ9-R-1634
Recovered from: LDG-L0-15-005
The system SHALL, on undeploy, drop `LineItemEJBTable`.

#### Scenario: LDG-L0-15-005 behaviour
- **GIVEN** the situation described by record LDG-L0-15-005
- **WHEN** the situation arises in the data model
- **THEN** The line item table is dropped on undeploy.

### Requirement: on line item find by primary key (LDG-L0-15-006)
ID: SWHJ9-R-1635
Recovered from: LDG-L0-15-006
The system SHALL, on line item find by primary key, select the key where the key equals the parameter.

#### Scenario: LDG-L0-15-006 behaviour
- **GIVEN** the situation described by record LDG-L0-15-006
- **WHEN** the situation arises in the data model
- **THEN** Line items are found by primary key.

### Requirement: on deploy, create LineItemEJBTable with __PMPrimaryKey LONGINT (LDG-L0-15-007)
ID: SWHJ9-R-1636
Recovered from: LDG-L0-15-007
The system SHALL, on deploy, create `LineItemEJBTable` with `__PMPrimaryKey` LONGINT; `categoryId`, `itemId`, `lineNumber`, `productId` VARCHAR(255); `quantity` INTEGER NOT NULL; `quantityShipped` INTEGER NOT NULL; `unitPrice` REAL NOT NULL; primary key `__PMPrimaryKey`.

#### Scenario: LDG-L0-15-007 behaviour
- **GIVEN** the situation described by record LDG-L0-15-007
- **WHEN** the situation arises in the data model
- **THEN** The line item table is created with the listed columns and key.

### Requirement: bind the credit card bean under ejb/opc/po/CreditCard (LDG-L0-15-008)
ID: SWHJ9-R-0096
Recovered from: LDG-L0-15-008
The system SHALL bind the credit card bean under `ejb/opc/po/CreditCard`, create its table on deploy and drop it on undeploy.

#### Scenario: LDG-L0-15-008 behaviour
- **GIVEN** the situation described by record LDG-L0-15-008
- **WHEN** the situation arises in the data model
- **THEN** The credit card component has a fixed name; its table is created on deploy and dropped on undeploy.

### Requirement: when a credit card is created, insert (LDG-L0-15-009)
ID: SWHJ9-R-0097
Recovered from: LDG-L0-15-009
The system SHALL, when a credit card is created, insert a row with the key and four data columns.

#### Scenario: LDG-L0-15-009 behaviour
- **GIVEN** the situation described by record LDG-L0-15-009
- **WHEN** the situation arises in the data model
- **THEN** Creating a credit card inserts key and four data columns.

### Requirement: on undeploy, drop CreditCardEJBTable (LDG-L0-15-010)
ID: SWHJ9-R-0098
Recovered from: LDG-L0-15-010
The system SHALL, on undeploy, drop `CreditCardEJBTable`.

#### Scenario: LDG-L0-15-010 behaviour
- **GIVEN** the situation described by record LDG-L0-15-010
- **WHEN** the situation arises in the data model
- **THEN** The credit card table is dropped on undeploy.

### Requirement: on credit card find by primary key (LDG-L0-15-011)
ID: SWHJ9-R-0099
Recovered from: LDG-L0-15-011
The system SHALL, on credit card find by primary key, select the key where the key equals the parameter.

#### Scenario: LDG-L0-15-011 behaviour
- **GIVEN** the situation described by record LDG-L0-15-011
- **WHEN** the situation arises in the data model
- **THEN** Credit cards are found by primary key.

### Requirement: on deploy, create CreditCardEJBTable with __PMPrimaryKey LONGINT (LDG-L0-15-012)
ID: SWHJ9-R-2962
Recovered from: LDG-L0-15-012
The system SHALL, on deploy, create `CreditCardEJBTable` with `__PMPrimaryKey` LONGINT and VARCHAR(255) columns `__reverse_creditCard_poId`, `cardNumber`, `cardType`, `expiryDate`, storing the card number as plain VARCHAR, with primary key `__PMPrimaryKey`. GIVEN the credit card table THEN all columns other than the key SHALL be nullable.

#### Scenario: LDG-L0-15-012 behaviour
- **GIVEN** the situation described by record LDG-L0-15-012
- **WHEN** the situation arises in the data model
- **THEN** The credit card table is created with plain-text card number; non-key columns accept nulls.

### Requirement: use datasource jdbc/opc/OPCDB for container-managed persistence with (LDG-L0-15-013)
ID: SWHJ9-R-1637
Recovered from: LDG-L0-15-013
The system SHALL use datasource `jdbc/opc/OPCDB` for container-managed persistence with default resource principal user `estoreuser`.

#### Scenario: LDG-L0-15-013 behaviour
- **GIVEN** the situation described by record LDG-L0-15-013
- **WHEN** the situation arises in the data model
- **THEN** Order persistence uses one datasource and a default database user.

### Requirement: WHEN a line item is stored, update (LDG-L0-15-014)
ID: SWHJ9-R-1638
Recovered from: LDG-L0-15-014
The system SHALL, WHEN a line item is stored, update its category id, item id, line number, product id, quantity, quantity shipped and unit price, identified by primary key.

#### Scenario: LDG-L0-15-014 behaviour
- **GIVEN** the situation described by record LDG-L0-15-014
- **WHEN** the situation arises in the data model
- **THEN** Saving a line item updates all its data fields for that line item.

### Requirement: WHEN a line item is loaded, select (LDG-L0-15-015)
ID: SWHJ9-R-1639
Recovered from: LDG-L0-15-015
The system SHALL, WHEN a line item is loaded, select its seven data columns by primary key.

#### Scenario: LDG-L0-15-015 behaviour
- **GIVEN** the situation described by record LDG-L0-15-015
- **WHEN** the situation arises in the data model
- **THEN** Loading a line item reads its seven data fields by key.

### Requirement: WHEN a line item is removed, delete (LDG-L0-15-016)
ID: SWHJ9-R-1640
Recovered from: LDG-L0-15-016
The system SHALL, WHEN a line item is removed, delete its row by primary key.

#### Scenario: LDG-L0-15-016 behaviour
- **GIVEN** the situation described by record LDG-L0-15-016
- **WHEN** the situation arises in the data model
- **THEN** Removing a line item deletes its row.

### Requirement: WHEN a credit card is stored, update (LDG-L0-15-017)
ID: SWHJ9-R-0100
Recovered from: LDG-L0-15-017
The system SHALL, WHEN a credit card is stored, update its purchase order reference, card number, card type and expiry date by primary key.

#### Scenario: LDG-L0-15-017 behaviour
- **GIVEN** the situation described by record LDG-L0-15-017
- **WHEN** the situation arises in the data model
- **THEN** Saving a credit card updates its order link, number, type and expiry date.

### Requirement: WHEN a credit card is loaded, select (LDG-L0-15-018)
ID: SWHJ9-R-0101
Recovered from: LDG-L0-15-018
The system SHALL, WHEN a credit card is loaded, select its four data columns by primary key.

#### Scenario: LDG-L0-15-018 behaviour
- **GIVEN** the situation described by record LDG-L0-15-018
- **WHEN** the situation arises in the data model
- **THEN** Loading a credit card reads its four data fields by key.

### Requirement: WHEN a credit card is removed, delete (LDG-L0-15-019)
ID: SWHJ9-R-0102
Recovered from: LDG-L0-15-019
The system SHALL, WHEN a credit card is removed, delete its row by primary key.

#### Scenario: LDG-L0-15-019 behaviour
- **GIVEN** the situation described by record LDG-L0-15-019
- **WHEN** the situation arises in the data model
- **THEN** Removing a credit card deletes its row.

### Requirement: WHEN a line-item-to-purchase-order join row is stored (LDG-L0-15-020)
ID: SWHJ9-R-1641
Recovered from: LDG-L0-15-020
The system SHALL, WHEN a line-item-to-purchase-order join row is stored, update the purchase order id for the line item key in the join table.

#### Scenario: LDG-L0-15-020 behaviour
- **GIVEN** the situation described by record LDG-L0-15-020
- **WHEN** the situation arises in the data model
- **THEN** Saving the link between a line item and its order updates the order id.

### Requirement: WHEN line items of a purchase order (LDG-L0-15-021)
ID: SWHJ9-R-1642
Recovered from: LDG-L0-15-021
The system SHALL, WHEN line items of a purchase order are sought, select line item keys where the purchase order id equals the given parameter.

#### Scenario: LDG-L0-15-021 behaviour
- **GIVEN** the situation described by record LDG-L0-15-021
- **WHEN** the situation arises in the data model
- **THEN** Finding an order's line items returns the keys of line items whose order id matches.

### Requirement: WHEN a join row is removed, delete (LDG-L0-15-022)
ID: SWHJ9-R-1643
Recovered from: LDG-L0-15-022
The system SHALL, WHEN a join row is removed, delete it by line item key.

#### Scenario: LDG-L0-15-022 behaviour
- **GIVEN** the situation described by record LDG-L0-15-022
- **WHEN** the situation arises in the data model
- **THEN** Removing the link deletes it by line item key.

### Requirement: WHEN a join row is loaded, select (LDG-L0-15-023)
ID: SWHJ9-R-1644
Recovered from: LDG-L0-15-023
The system SHALL, WHEN a join row is loaded, select the purchase order id by line item key.

#### Scenario: LDG-L0-15-023 behaviour
- **GIVEN** the situation described by record LDG-L0-15-023
- **WHEN** the situation arises in the data model
- **THEN** Loading the link reads the order id by line item key.

### Requirement: WHEN a join row is found by (LDG-L0-15-024)
ID: SWHJ9-R-1645
Recovered from: LDG-L0-15-024
The system SHALL, WHEN a join row is found by primary key, select the line item key where it equals the given parameter.

#### Scenario: LDG-L0-15-024 behaviour
- **GIVEN** the situation described by record LDG-L0-15-024
- **WHEN** the situation arises in the data model
- **THEN** Finding a link by key returns the matching line item key.

### Requirement: WHEN a join row is created, insert (LDG-L0-15-025)
ID: SWHJ9-R-1646
Recovered from: LDG-L0-15-025
The system SHALL, WHEN a join row is created, insert the line item key and the purchase order id.

#### Scenario: LDG-L0-15-025 behaviour
- **GIVEN** the situation described by record LDG-L0-15-025
- **WHEN** the situation arises in the data model
- **THEN** Creating the link stores line item key and order id.

### Requirement: WHEN the application is undeployed, drop the (LDG-L0-15-026)
ID: SWHJ9-R-1647
Recovered from: LDG-L0-15-026
The system SHALL, WHEN the application is undeployed, drop the join table.

#### Scenario: LDG-L0-15-026 behaviour
- **GIVEN** the situation described by record LDG-L0-15-026
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the line-item-to-order link table.

### Requirement: WHEN the application is deployed, create the (LDG-L0-15-027)
ID: SWHJ9-R-1648
Recovered from: LDG-L0-15-027
The system SHALL, WHEN the application is deployed, create the join table for the relationship from purchase order line items to line items, with `_LineItemEJB___PMPrimaryKey` as LONGINT and `_PurchaseOrderEJB_poId` as VARCHAR(255), and a primary key on the line item key.

#### Scenario: LDG-L0-15-027 behaviour
- **GIVEN** the situation described by record LDG-L0-15-027
- **WHEN** the situation arises in the data model
- **THEN** Deploying creates the table linking orders to line items, keyed by line item.

### Requirement: WHEN the purchase order of a line (LDG-L0-15-028)
ID: SWHJ9-R-1649
Recovered from: LDG-L0-15-028
The system SHALL, WHEN the purchase order of a line item is sought, select the purchase order id by line item key.

#### Scenario: LDG-L0-15-028 behaviour
- **GIVEN** the situation described by record LDG-L0-15-028
- **WHEN** the situation arises in the data model
- **THEN** Finding a line item's order returns the order id by line item key.

### Requirement: include the EJB module petstore-ejb.jar in the (LDG-L0-15-029)
ID: SWHJ9-R-1650
Recovered from: LDG-L0-15-029
The system SHALL include the EJB module `petstore-ejb.jar` in the application.

#### Scenario: LDG-L0-15-029 behaviour
- **GIVEN** the situation described by record LDG-L0-15-029
- **WHEN** the situation arises in the data model
- **THEN** The application packages the petstore EJB module.

### Requirement: include the EJB module uidgen-ejb.jar (LDG-L0-15-034)
ID: SWHJ9-R-1651
Recovered from: LDG-L0-15-034
The system SHALL include the EJB module `uidgen-ejb.jar`.

#### Scenario: LDG-L0-15-034 behaviour
- **GIVEN** the situation described by record LDG-L0-15-034
- **WHEN** the situation arises in the data model
- **THEN** The application packages the unique id generator EJB module.

### Requirement: look up the account home under java:comp/env/ejb/Account (LDG-L0-18-006)
ID: SWHJ9-R-0496
Recovered from: LDG-L0-18-006
The system SHALL look up the account home under `java:comp/env/ejb/Account`.

#### Scenario: LDG-L0-18-006 behaviour
- **GIVEN** the situation described by record LDG-L0-18-006
- **WHEN** the situation arises in the data model
- **THEN** The account component is located under a fixed lookup name.

### Requirement: use the XML account element tag Account (LDG-L0-18-007)
ID: SWHJ9-R-0497
Recovered from: LDG-L0-18-007
The system SHALL use the XML account element tag `Account`.

#### Scenario: LDG-L0-18-007 behaviour
- **GIVEN** the situation described by record LDG-L0-18-007
- **WHEN** the situation arises in the data model
- **THEN** Account data in XML uses the tag Account.

### Requirement: return the stored account WHEN the account (LDG-L0-18-014)
ID: SWHJ9-R-0498
Recovered from: LDG-L0-18-014
The system SHALL return the stored account WHEN the account is requested, and the account is null until populated.

#### Scenario: LDG-L0-18-014 behaviour
- **GIVEN** the situation described by record LDG-L0-18-014
- **WHEN** the situation arises in the data model
- **THEN** The account is empty until populated.

### Requirement: define the address component reference name as (LDG-L0-19-001)
ID: SWHJ9-R-0499
Recovered from: LDG-L0-19-001
The system SHALL define the address component reference name as `java:comp/env/ejb/Address`; GIVEN the populator, THEN no lookup using this name is performed.

#### Scenario: LDG-L0-19-001 behaviour
- **GIVEN** the situation described by record LDG-L0-19-001
- **WHEN** the situation arises in the data model
- **THEN** The address data loader holds a reference name for the address component but does not use it.

### Requirement: name the address XML elements Address, StreetName0 (LDG-L0-19-002)
ID: SWHJ9-R-1652
Recovered from: LDG-L0-19-002
The system SHALL name the address XML elements `Address`, `StreetName[0]`, `StreetName[1]`, `City`, `State`, `ZipCode` and `Country`.

#### Scenario: LDG-L0-19-002 behaviour
- **GIVEN** the situation described by record LDG-L0-19-002
- **WHEN** the situation arises in the data model
- **THEN** Address seed data uses these element names.

### Requirement: store the root tag given at construction (LDG-L0-19-003)
ID: SWHJ9-R-1653
Recovered from: LDG-L0-19-003
The system SHALL store the root tag given at construction of the address populator.

#### Scenario: LDG-L0-19-003 behaviour
- **GIVEN** the situation described by record LDG-L0-19-003
- **WHEN** the situation arises in the data model
- **THEN** The address loader remembers its root tag.

### Requirement: have the address populator check always return (LDG-L0-19-004)
ID: SWHJ9-R-1654
Recovered from: LDG-L0-19-004
The system SHALL have the address populator check always return `true`.

#### Scenario: LDG-L0-19-004 behaviour
- **GIVEN** the situation described by record LDG-L0-19-004
- **WHEN** the situation arises in the data model
- **THEN** The address check always passes.

### Requirement: name the category details XML items CategoryDetails (LDG-L0-19-005)
ID: SWHJ9-R-0500
Recovered from: LDG-L0-19-005
The system SHALL name the category details XML items `CategoryDetails`, `Name`, `Description`, `Image` and the locale `CategoryDetails/@xml:lang`.

#### Scenario: LDG-L0-19-005 behaviour
- **GIVEN** the situation described by record LDG-L0-19-005
- **WHEN** the situation arises in the data model
- **THEN** Category details seed data uses these element names, with the locale taken from the language attribute.

### Requirement: store the root tag and the SQL (LDG-L0-19-006)
ID: SWHJ9-R-1655
Recovered from: LDG-L0-19-006
The system SHALL store the root tag and the SQL statements map given at construction of the category details populator.

#### Scenario: LDG-L0-19-006 behaviour
- **GIVEN** the situation described by record LDG-L0-19-006
- **WHEN** the situation arises in the data model
- **THEN** The loader remembers its root tag and SQL statements.

### Requirement: name category XML elements Categories and Category (LDG-L0-19-007)
ID: SWHJ9-R-1656
Recovered from: LDG-L0-19-007
The system SHALL name category XML elements `Categories` and `Category`, and read the id from `Category/@id`.

#### Scenario: LDG-L0-19-007 behaviour
- **GIVEN** the situation described by record LDG-L0-19-007
- **WHEN** the situation arises in the data model
- **THEN** Category seed data uses these names and id attribute.

### Requirement: define the contact info component reference name (LDG-L0-19-008)
ID: SWHJ9-R-0501
Recovered from: LDG-L0-19-008
The system SHALL define the contact info component reference name as `java:comp/env/ejb/ContactInfo`; GIVEN the populator, THEN no lookup using it is performed.

#### Scenario: LDG-L0-19-008 behaviour
- **GIVEN** the situation described by record LDG-L0-19-008
- **WHEN** the situation arises in the data model
- **THEN** The name is held but not used.

### Requirement: define the credit card component reference name (LDG-L0-19-009)
ID: SWHJ9-R-0502
Recovered from: LDG-L0-19-009
The system SHALL define the credit card component reference name as `java:comp/env/ejb/CreditCard`; GIVEN the populator, THEN no lookup using it is performed.

#### Scenario: LDG-L0-19-009 behaviour
- **GIVEN** the situation described by record LDG-L0-19-009
- **WHEN** the situation arises in the data model
- **THEN** The name is held but not used.

### Requirement: store the root tag given at construction (LDG-L0-19-010)
ID: SWHJ9-R-1657
Recovered from: LDG-L0-19-010
The system SHALL store the root tag given at construction of the credit card populator.

#### Scenario: LDG-L0-19-010 behaviour
- **GIVEN** the situation described by record LDG-L0-19-010
- **WHEN** the situation arises in the data model
- **THEN** The loader remembers its root tag.

### Requirement: have the credit card populator check always (LDG-L0-19-011)
ID: SWHJ9-R-1658
Recovered from: LDG-L0-19-011
The system SHALL have the credit card populator check always return `true`.

#### Scenario: LDG-L0-19-011 behaviour
- **GIVEN** the situation described by record LDG-L0-19-011
- **WHEN** the situation arises in the data model
- **THEN** The credit card check always passes.

### Requirement: define the customer component reference name as (LDG-L0-19-012)
ID: SWHJ9-R-0503
Recovered from: LDG-L0-19-012
The system SHALL define the customer component reference name as `java:comp/env/ejb/Customer`; GIVEN the populator, THEN no lookup using it is performed.

#### Scenario: LDG-L0-19-012 behaviour
- **GIVEN** the situation described by record LDG-L0-19-012
- **WHEN** the situation arises in the data model
- **THEN** The name is held but not used.

### Requirement: WHEN inserting category details, THE system SHALL (LDG-L0-19-013)
ID: SWHJ9-R-0504
Recovered from: LDG-L0-19-013
WHEN inserting category details, THE system SHALL pass parameters in this order: category id (`Category/@id`), name (`Name`), image (`Image`), description (`Description`), locale (`CategoryDetails/@xml:lang`).

#### Scenario: LDG-L0-19-013 behaviour
- **GIVEN** the situation described by record LDG-L0-19-013
- **WHEN** the situation arises in the data model
- **THEN** Category details are inserted with id, name, image, description, locale in that order.

### Requirement: WHEN inserting a category, THE system SHALL (LDG-L0-19-014)
ID: SWHJ9-R-0505
Recovered from: LDG-L0-19-014
WHEN inserting a category, THE system SHALL pass only the category id (`Category/@id`) as parameter.

#### Scenario: LDG-L0-19-014 behaviour
- **GIVEN** the situation described by record LDG-L0-19-014
- **WHEN** the situation arises in the data model
- **THEN** Only the category id is inserted as parameter.

### Requirement: return from the contact info getter the (LDG-L0-19-015)
ID: SWHJ9-R-2974
Recovered from: LDG-L0-19-015
The system SHALL return from the contact info getter the contact info held, which is null until populated.

#### Scenario: LDG-L0-19-015 behaviour
- **GIVEN** the situation described by record LDG-L0-19-015
- **WHEN** the situation arises in the data model
- **THEN** Contact info is empty until populated.

### Requirement: return from the address getter the held (LDG-L0-19-016)
ID: SWHJ9-R-2975
Recovered from: LDG-L0-19-016
The system SHALL return from the address getter the held address, with no default.

#### Scenario: LDG-L0-19-016 behaviour
- **GIVEN** the situation described by record LDG-L0-19-016
- **WHEN** the situation arises in the data model
- **THEN** The held address is returned; no default.

### Requirement: return from the credit card getter the (LDG-L0-19-017)
ID: SWHJ9-R-2976
Recovered from: LDG-L0-19-017
The system SHALL return from the credit card getter the held credit card, with no default.

#### Scenario: LDG-L0-19-017 behaviour
- **GIVEN** the situation described by record LDG-L0-19-017
- **WHEN** the situation arises in the data model
- **THEN** The held credit card is returned; no default.

### Requirement: use ItemDetails as the XML element name (LDG-L0-20-001)
ID: SWHJ9-R-1659
Recovered from: LDG-L0-20-001
The system SHALL use `ItemDetails` as the XML element name for item details when populating data.

#### Scenario: LDG-L0-20-001 behaviour
- **GIVEN** the situation described by record LDG-L0-20-001
- **WHEN** the situation arises in the data model
- **THEN** Item details are read from an element named ItemDetails.

### Requirement: use ListPrice as the XML element for (LDG-L0-20-002)
ID: SWHJ9-R-1660
Recovered from: LDG-L0-20-002
The system SHALL use `ListPrice` as the XML element for the list price.

#### Scenario: LDG-L0-20-002 behaviour
- **GIVEN** the situation described by record LDG-L0-20-002
- **WHEN** the situation arises in the data model
- **THEN** List price is read from an element named ListPrice.

### Requirement: use UnitCost as the XML element for (LDG-L0-20-003)
ID: SWHJ9-R-1661
Recovered from: LDG-L0-20-003
The system SHALL use `UnitCost` as the XML element for the unit cost.

#### Scenario: LDG-L0-20-003 behaviour
- **GIVEN** the situation described by record LDG-L0-20-003
- **WHEN** the situation arises in the data model
- **THEN** Unit cost is read from an element named UnitCost.

### Requirement: read the first attribute from the path (LDG-L0-20-004)
ID: SWHJ9-R-1662
Recovered from: LDG-L0-20-004
The system SHALL read the first attribute from the path `Attribute[0]`.

#### Scenario: LDG-L0-20-004 behaviour
- **GIVEN** the situation described by record LDG-L0-20-004
- **WHEN** the situation arises in the data model
- **THEN** First item attribute comes from Attribute[0].

### Requirement: read the second attribute from the path (LDG-L0-20-005)
ID: SWHJ9-R-1663
Recovered from: LDG-L0-20-005
The system SHALL read the second attribute from the path `Attribute[1]`.

#### Scenario: LDG-L0-20-005 behaviour
- **GIVEN** the situation described by record LDG-L0-20-005
- **WHEN** the situation arises in the data model
- **THEN** Second item attribute comes from Attribute[1].

### Requirement: read the third attribute from the path (LDG-L0-20-006)
ID: SWHJ9-R-1664
Recovered from: LDG-L0-20-006
The system SHALL read the third attribute from the path `Attribute[2]`.

#### Scenario: LDG-L0-20-006 behaviour
- **GIVEN** the situation described by record LDG-L0-20-006
- **WHEN** the situation arises in the data model
- **THEN** Third item attribute comes from Attribute[2].

### Requirement: read the fourth attribute from the path (LDG-L0-20-007)
ID: SWHJ9-R-1665
Recovered from: LDG-L0-20-007
The system SHALL read the fourth attribute from the path `Attribute[3]`.

#### Scenario: LDG-L0-20-007 behaviour
- **GIVEN** the situation described by record LDG-L0-20-007
- **WHEN** the situation arises in the data model
- **THEN** Fourth item attribute comes from Attribute[3].

### Requirement: read the fifth attribute from the path (LDG-L0-20-008)
ID: SWHJ9-R-1666
Recovered from: LDG-L0-20-008
The system SHALL read the fifth attribute from the path `Attribute[4]`.

#### Scenario: LDG-L0-20-008 behaviour
- **GIVEN** the situation described by record LDG-L0-20-008
- **WHEN** the situation arises in the data model
- **THEN** Fifth item attribute comes from Attribute[4].

### Requirement: use Image as the XML element for (LDG-L0-20-009)
ID: SWHJ9-R-1667
Recovered from: LDG-L0-20-009
The system SHALL use `Image` as the XML element for the item image.

#### Scenario: LDG-L0-20-009 behaviour
- **GIVEN** the situation described by record LDG-L0-20-009
- **WHEN** the situation arises in the data model
- **THEN** Item image is read from an element named Image.

### Requirement: use Description as the XML element for (LDG-L0-20-010)
ID: SWHJ9-R-1668
Recovered from: LDG-L0-20-010
The system SHALL use `Description` as the XML element for the item description.

#### Scenario: LDG-L0-20-010 behaviour
- **GIVEN** the situation described by record LDG-L0-20-010
- **WHEN** the situation arises in the data model
- **THEN** Item description is read from an element named Description.

### Requirement: take the item details locale from ItemDetails/@xml:lang (LDG-L0-20-011)
ID: SWHJ9-R-1669
Recovered from: LDG-L0-20-011
The system SHALL take the item details locale from `ItemDetails/@xml:lang`.

#### Scenario: LDG-L0-20-011 behaviour
- **GIVEN** the situation described by record LDG-L0-20-011
- **WHEN** the situation arises in the data model
- **THEN** The locale of item details comes from the xml:lang attribute of ItemDetails.

### Requirement: WHEN the item details populator is constructed (LDG-L0-20-012)
ID: SWHJ9-R-1670
Recovered from: LDG-L0-20-012
WHEN the item details populator is constructed, the system SHALL store the root tag and the SQL statements map.

#### Scenario: LDG-L0-20-012 behaviour
- **GIVEN** the situation described by record LDG-L0-20-012
- **WHEN** the situation arises in the data model
- **THEN** The populator keeps the root tag and SQL statements it was given.

### Requirement: WHEN inserting item details, the system SHALL (LDG-L0-20-013)
ID: SWHJ9-R-0506
Recovered from: LDG-L0-20-013
WHEN inserting item details, the system SHALL pass parameters in this order: `Item/@id`, `ListPrice`, `UnitCost`, `ItemDetails/@xml:lang`, `Attribute[0]`, `Attribute[1]`, `Attribute[2]`, `Attribute[3]`, `Attribute[4]`, `Image`, `Description`.

#### Scenario: LDG-L0-20-013 behaviour
- **GIVEN** the situation described by record LDG-L0-20-013
- **WHEN** the situation arises in the data model
- **THEN** Item details insert uses a fixed parameter order.

### Requirement: use Items as the root XML element (LDG-L0-20-014)
ID: SWHJ9-R-1671
Recovered from: LDG-L0-20-014
The system SHALL use `Items` as the root XML element for items.

#### Scenario: LDG-L0-20-014 behaviour
- **GIVEN** the situation described by record LDG-L0-20-014
- **WHEN** the situation arises in the data model
- **THEN** Items root element is Items.

### Requirement: use Item as the XML element for (LDG-L0-20-015)
ID: SWHJ9-R-1672
Recovered from: LDG-L0-20-015
The system SHALL use `Item` as the XML element for an item.

#### Scenario: LDG-L0-20-015 behaviour
- **GIVEN** the situation described by record LDG-L0-20-015
- **WHEN** the situation arises in the data model
- **THEN** Item element is Item.

### Requirement: read the item id from Item/@id (LDG-L0-20-016)
ID: SWHJ9-R-1673
Recovered from: LDG-L0-20-016
The system SHALL read the item id from `Item/@id`.

#### Scenario: LDG-L0-20-016 behaviour
- **GIVEN** the situation described by record LDG-L0-20-016
- **WHEN** the situation arises in the data model
- **THEN** Item id comes from the id attribute of Item.

### Requirement: read the item product from Item/@product, and (LDG-L0-20-017)
ID: SWHJ9-R-1674
Recovered from: LDG-L0-20-017
The system SHALL read the item product from `Item/@product`, and the item insert SHALL take parameters in the order id then product.

#### Scenario: LDG-L0-20-017 behaviour
- **GIVEN** the situation described by record LDG-L0-20-017
- **WHEN** the situation arises in the data model
- **THEN** Item product comes from the product attribute; insert order is id, then product.

### Requirement: WHEN a populate exception is created with (LDG-L0-20-018)
ID: SWHJ9-R-1675
Recovered from: LDG-L0-20-018
WHEN a populate exception is created with a message and an exception, the system SHALL keep the message and wrap the given exception.

#### Scenario: LDG-L0-20-018 behaviour
- **GIVEN** the situation described by record LDG-L0-20-018
- **WHEN** the situation arises in the data model
- **THEN** Populate errors keep their message and the wrapped error.

### Requirement: WHEN a populate exception is created with (LDG-L0-20-019)
ID: SWHJ9-R-1676
Recovered from: LDG-L0-20-019
WHEN a populate exception is created with a message only, the system SHALL wrap no exception (null).

#### Scenario: LDG-L0-20-019 behaviour
- **GIVEN** the situation described by record LDG-L0-20-019
- **WHEN** the situation arises in the data model
- **THEN** A message-only populate error wraps nothing.

### Requirement: WHEN a populate exception is created with (LDG-L0-20-020)
ID: SWHJ9-R-1677
Recovered from: LDG-L0-20-020
WHEN a populate exception is created with an exception only, the system SHALL have a null message.

#### Scenario: LDG-L0-20-020 behaviour
- **GIVEN** the situation described by record LDG-L0-20-020
- **WHEN** the situation arises in the data model
- **THEN** An exception-only populate error has no message.

### Requirement: the system SHALL resolve it recursively. OTHERWISE (LDG-L0-20-021)
ID: SWHJ9-R-1678
Recovered from: LDG-L0-20-021
GIVEN the wrapped exception is a populate exception, WHEN the root cause is requested, THEN the system SHALL resolve it recursively. OTHERWISE the system SHALL return itself if no exception is wrapped, else the wrapped exception.

#### Scenario: LDG-L0-20-021 behaviour
- **GIVEN** the situation described by record LDG-L0-20-021
- **WHEN** the situation arises in the data model
- **THEN** Root cause lookup follows nested populate errors; otherwise returns itself or the wrapped error.

### Requirement: name the create operation create (LDG-L0-20-022)
ID: SWHJ9-R-1679
Recovered from: LDG-L0-20-022
The system SHALL name the create operation `create`.

#### Scenario: LDG-L0-20-022 behaviour
- **GIVEN** the situation described by record LDG-L0-20-022
- **WHEN** the situation arises in the data model
- **THEN** Create operation name is create.

### Requirement: name the insert operation insert (LDG-L0-20-023)
ID: SWHJ9-R-1680
Recovered from: LDG-L0-20-023
The system SHALL name the insert operation `insert`.

#### Scenario: LDG-L0-20-023 behaviour
- **GIVEN** the situation described by record LDG-L0-20-023
- **WHEN** the situation arises in the data model
- **THEN** Insert operation name is insert.

### Requirement: name the drop operation drop (LDG-L0-20-024)
ID: SWHJ9-R-1681
Recovered from: LDG-L0-20-024
The system SHALL name the drop operation `drop`.

#### Scenario: LDG-L0-20-024 behaviour
- **GIVEN** the situation described by record LDG-L0-20-024
- **WHEN** the situation arises in the data model
- **THEN** Drop operation name is drop.

### Requirement: name the check operation check (LDG-L0-20-025)
ID: SWHJ9-R-1682
Recovered from: LDG-L0-20-025
The system SHALL name the check operation `check`.

#### Scenario: LDG-L0-20-025 behaviour
- **GIVEN** the situation described by record LDG-L0-20-025
- **WHEN** the situation arises in the data model
- **THEN** Check operation name is check.

### Requirement: use the database driver RmiJdbc.RJDriver for populating (LDG-L0-20-026)
ID: SWHJ9-R-1683
Recovered from: LDG-L0-20-026
The system SHALL use the database driver `RmiJdbc.RJDriver` for populating.

#### Scenario: LDG-L0-20-026 behaviour
- **GIVEN** the situation described by record LDG-L0-20-026
- **WHEN** the situation arises in the data model
- **THEN** The populate tool uses the RmiJdbc.RJDriver database driver.

### Requirement: NOT allow the populate utility class to (LDG-L0-20-027)
ID: SWHJ9-R-1684
Recovered from: LDG-L0-20-027
The system SHALL NOT allow the populate utility class to be instantiated.

#### Scenario: LDG-L0-20-027 behaviour
- **GIVEN** the situation described by record LDG-L0-20-027
- **WHEN** the situation arises in the data model
- **THEN** The utility class is not instantiable.

### Requirement: build an SQL statement key as table (LDG-L0-20-028)
ID: SWHJ9-R-0507
Recovered from: LDG-L0-20-028
The system SHALL build an SQL statement key as table, then `.`, then operation, WHEN always, with no null or empty check.

#### Scenario: LDG-L0-20-028 behaviour
- **GIVEN** the situation described by record LDG-L0-20-028
- **WHEN** the situation arises in the data model
- **THEN** Statement keys are table.operation, with no checks on empty values.

### Requirement: use ProductDetails as the XML element for (LDG-L0-20-029)
ID: SWHJ9-R-1685
Recovered from: LDG-L0-20-029
The system SHALL use `ProductDetails` as the XML element for product details.

#### Scenario: LDG-L0-20-029 behaviour
- **GIVEN** the situation described by record LDG-L0-20-029
- **WHEN** the situation arises in the data model
- **THEN** Product details element is ProductDetails.

### Requirement: use Name as the XML element for (LDG-L0-20-030)
ID: SWHJ9-R-1686
Recovered from: LDG-L0-20-030
The system SHALL use `Name` as the XML element for the product name.

#### Scenario: LDG-L0-20-030 behaviour
- **GIVEN** the situation described by record LDG-L0-20-030
- **WHEN** the situation arises in the data model
- **THEN** Product name element is Name.

### Requirement: use Image as the XML element for (LDG-L0-20-031)
ID: SWHJ9-R-1687
Recovered from: LDG-L0-20-031
The system SHALL use `Image` as the XML element for the product image.

#### Scenario: LDG-L0-20-031 behaviour
- **GIVEN** the situation described by record LDG-L0-20-031
- **WHEN** the situation arises in the data model
- **THEN** Product image element is Image.

### Requirement: use Description as the XML element for (LDG-L0-20-032)
ID: SWHJ9-R-1688
Recovered from: LDG-L0-20-032
The system SHALL use `Description` as the XML element for the product description.

#### Scenario: LDG-L0-20-032 behaviour
- **GIVEN** the situation described by record LDG-L0-20-032
- **WHEN** the situation arises in the data model
- **THEN** Product description element is Description.

### Requirement: WHEN inserting product details, the system SHALL (LDG-L0-20-033)
ID: SWHJ9-R-0508
Recovered from: LDG-L0-20-033
WHEN inserting product details, the system SHALL take the locale from `ProductDetails/@xml:lang` and pass parameters in this order: the product id, the locale, `Name`, `Image`, `Description`.

#### Scenario: LDG-L0-20-033 behaviour
- **GIVEN** the situation described by record LDG-L0-20-033
- **WHEN** the situation arises in the data model
- **THEN** Product details insert takes the locale from xml:lang and uses a fixed parameter order.

### Requirement: WHEN the product details populator is constructed (LDG-L0-20-034)
ID: SWHJ9-R-1689
Recovered from: LDG-L0-20-034
WHEN the product details populator is constructed, the system SHALL store the root tag and the SQL statements map.

#### Scenario: LDG-L0-20-034 behaviour
- **GIVEN** the situation described by record LDG-L0-20-034
- **WHEN** the situation arises in the data model
- **THEN** The populator keeps the root tag and SQL statements it was given.

### Requirement: use Products as the root XML element (LDG-L0-21-001)
ID: SWHJ9-R-1690
Recovered from: LDG-L0-21-001
The system SHALL use `Products` as the root XML element tag for product population.

#### Scenario: LDG-L0-21-001 behaviour
- **GIVEN** the situation described by record LDG-L0-21-001
- **WHEN** the situation arises in the data model
- **THEN** Product load files have a root element named Products.

### Requirement: use Product as the tag of each (LDG-L0-21-002)
ID: SWHJ9-R-1691
Recovered from: LDG-L0-21-002
The system SHALL use `Product` as the tag of each product element in product population.

#### Scenario: LDG-L0-21-002 behaviour
- **GIVEN** the situation described by record LDG-L0-21-002
- **WHEN** the situation arises in the data model
- **THEN** Each product in the load file is a Product element.

### Requirement: read the product id from Product/@id and (LDG-L0-21-003)
ID: SWHJ9-R-1692
Recovered from: LDG-L0-21-003
The system SHALL read the product id from `Product/@id` and the category from `Product/@category`, and pass them to the INSERT in that order: id, then category.

#### Scenario: LDG-L0-21-003 behaviour
- **GIVEN** the situation described by record LDG-L0-21-003
- **WHEN** the situation arises in the data model
- **THEN** Product id and category come from attributes and are inserted id first, then category.

### Requirement: look up the Profile home at java:comp/env/ejb/Profile (LDG-L0-21-004)
ID: SWHJ9-R-1693
Recovered from: LDG-L0-21-004
The system SHALL look up the Profile home at `java:comp/env/ejb/Profile`.

#### Scenario: LDG-L0-21-004 behaviour
- **GIVEN** the situation described by record LDG-L0-21-004
- **WHEN** the situation arises in the data model
- **THEN** The profile component is located at a fixed name.

### Requirement: use the profile XML element tags Profile (LDG-L0-21-005)
ID: SWHJ9-R-1694
Recovered from: LDG-L0-21-005
The system SHALL use the profile XML element tags `Profile`, `PreferredLanguage`, `FavoriteCategory`, `MyListPreference` and `BannerPreference`.

#### Scenario: LDG-L0-21-005 behaviour
- **GIVEN** the situation described by record LDG-L0-21-005
- **WHEN** the situation arises in the data model
- **THEN** Profile load files use these five element names.

### Requirement: store the root tag when a profile (LDG-L0-21-006)
ID: SWHJ9-R-1695
Recovered from: LDG-L0-21-006
The system SHALL store the root tag when a profile populator is constructed.

#### Scenario: LDG-L0-21-006 behaviour
- **GIVEN** the situation described by record LDG-L0-21-006
- **WHEN** the situation arises in the data model
- **THEN** The profile loader remembers its root tag.

### Requirement: have the profile populator check always return (LDG-L0-21-007)
ID: SWHJ9-R-1696
Recovered from: LDG-L0-21-007
The system SHALL have the profile populator check always return `true`.

#### Scenario: LDG-L0-21-007 behaviour
- **GIVEN** the situation described by record LDG-L0-21-007
- **WHEN** the situation arises in the data model
- **THEN** The profile pre-check never blocks loading.

### Requirement: look up the User home at java:comp/env/ejb/User (LDG-L0-21-008)
ID: SWHJ9-R-1697
Recovered from: LDG-L0-21-008
The system SHALL look up the User home at `java:comp/env/ejb/User`.

#### Scenario: LDG-L0-21-008 behaviour
- **GIVEN** the situation described by record LDG-L0-21-008
- **WHEN** the situation arises in the data model
- **THEN** The user component is located at a fixed name.

### Requirement: use the user XML tags: root Users (LDG-L0-21-009)
ID: SWHJ9-R-1698
Recovered from: LDG-L0-21-009
The system SHALL use the user XML tags: root `Users`, element `User`, id from `User/@id`, password element `Password`.

#### Scenario: LDG-L0-21-009 behaviour
- **GIVEN** the situation described by record LDG-L0-21-009
- **WHEN** the situation arises in the data model
- **THEN** User load files use these element and attribute names.

### Requirement: store the root tag when a user (LDG-L0-21-010)
ID: SWHJ9-R-1699
Recovered from: LDG-L0-21-010
The system SHALL store the root tag when a user populator is constructed.

#### Scenario: LDG-L0-21-010 behaviour
- **GIVEN** the situation described by record LDG-L0-21-010
- **WHEN** the situation arises in the data model
- **THEN** The user loader remembers its root tag.

### Requirement: use the handler states OFF=0, READY=1, PARSING=2 (LDG-L0-21-011)
ID: SWHJ9-R-1700
Recovered from: LDG-L0-21-011
The system SHALL use the handler states OFF=`0`, READY=`1`, PARSING=`2`.

#### Scenario: LDG-L0-21-011 behaviour
- **GIVEN** the situation described by record LDG-L0-21-011
- **WHEN** the situation arises in the data model
- **THEN** The XML loader has three states with numeric values 0, 1, 2.

### Requirement: store the root element tag, the element (LDG-L0-21-012)
ID: SWHJ9-R-1701
Recovered from: LDG-L0-21-012
The system SHALL store the root element tag, the element tag and the lazy-instantiation flag when the XML handler is constructed.

#### Scenario: LDG-L0-21-012 behaviour
- **GIVEN** the situation described by record LDG-L0-21-012
- **WHEN** the situation arises in the data model
- **THEN** The handler remembers its tags and lazy flag.

### Requirement: the context map SHALL NOT be cleared (LDG-L0-21-013)
ID: SWHJ9-R-0509
Recovered from: LDG-L0-21-013
WHEN a document starts, the system SHALL reset the state to OFF, clear the values, empty the buffer, then notify the parent. GIVEN a new document, THEN the context map SHALL NOT be cleared, only values, so context entries persist across documents.

#### Scenario: LDG-L0-21-013 behaviour
- **GIVEN** the situation described by record LDG-L0-21-013
- **WHEN** the situation arises in the data model
- **THEN** Starting a document resets state, values and buffer but keeps context entries from earlier documents.

### Requirement: the system SHALL append them to the (LDG-L0-21-014)
ID: SWHJ9-R-0510
Recovered from: LDG-L0-21-014
GIVEN state PARSING, WHEN characters arrive, THEN the system SHALL append them to the buffer only and not forward them. GIVEN state READY, THEN the system SHALL append them to the buffer and also forward them to the parent. GIVEN state OFF, THEN the system SHALL only forward them to the parent.

#### Scenario: LDG-L0-21-014 behaviour
- **GIVEN** the situation described by record LDG-L0-21-014
- **WHEN** the situation arises in the data model
- **THEN** Text handling depends on the state: buffer only, buffer and forward, or forward only.

### Requirement: WHEN a fatal parse error occurs, the (LDG-L0-21-015)
ID: SWHJ9-R-1702
Recovered from: LDG-L0-21-015
WHEN a fatal parse error occurs, the system SHALL print `[Fatal Error]: ` plus the message to stderr and rethrow the exception.

#### Scenario: LDG-L0-21-015 behaviour
- **GIVEN** the situation described by record LDG-L0-21-015
- **WHEN** the situation arises in the data model
- **THEN** Fatal parse errors are reported and stop loading.

### Requirement: WHEN a parse warning or non-fatal error (LDG-L0-21-016)
ID: SWHJ9-R-1703
Recovered from: LDG-L0-21-016
WHEN a parse warning or non-fatal error occurs, the system SHALL only print it to stderr as `[Warning]: ` or `[Error]: ` and continue parsing without throwing.

#### Scenario: LDG-L0-21-016 behaviour
- **GIVEN** the situation described by record LDG-L0-21-016
- **WHEN** the situation arises in the data model
- **THEN** Non-fatal problems are printed and ignored.

### Requirement: WHEN the attribute name is xml:lang, the (LDG-L0-21-017)
ID: SWHJ9-R-1704
Recovered from: LDG-L0-21-017
WHEN the attribute name is `xml:lang`, the system SHALL replace `-` with `_` in the value; other attributes SHALL stay unchanged.

#### Scenario: LDG-L0-21-017 behaviour
- **GIVEN** the situation described by record LDG-L0-21-017
- **WHEN** the situation arises in the data model
- **THEN** Language codes like en-US become en_US.

### Requirement: the system SHALL store it in the (LDG-L0-21-018)
ID: SWHJ9-R-0511
Recovered from: LDG-L0-21-018
GIVEN the values map has no entry for the name, WHEN a value is set, THEN the system SHALL store it in the supplied map under the name and under `name[0]`. GIVEN the values map has an entry for the name, THEN the system SHALL store it in the supplied map under the first `name[i]` (i from `1`) not already present in that map and leave the unindexed key unchanged.

#### Scenario: LDG-L0-21-018 behaviour
- **GIVEN** the situation described by record LDG-L0-21-018
- **WHEN** the situation arises in the data model
- **THEN** Repeated values are stored with indexed keys; the existence check uses values while writes go to the supplied map.

### Requirement: WHEN the name is not in values (LDG-L0-21-019)
ID: SWHJ9-R-1705
Recovered from: LDG-L0-21-019
WHEN the name is not in values, the system SHALL fall back to the context map value, which may be null.

#### Scenario: LDG-L0-21-019 behaviour
- **GIVEN** the situation described by record LDG-L0-21-019
- **WHEN** the situation arises in the data model
- **THEN** Missing values fall back to context.

### Requirement: NOT allow the JNDI names class to (LDG-L0-21-020)
ID: SWHJ9-R-1706
Recovered from: LDG-L0-21-020
The system SHALL NOT allow the JNDI names class to be instantiated.

#### Scenario: LDG-L0-21-020 behaviour
- **GIVEN** the situation described by record LDG-L0-21-020
- **WHEN** the situation arises in the data model
- **THEN** The name constants class is not instantiable.

### Requirement: define the central EJB home names java:comp/env/ejb/ShoppingController (LDG-L0-21-021)
ID: SWHJ9-R-1707
Recovered from: LDG-L0-21-021
The system SHALL define the central EJB home names `java:comp/env/ejb/ShoppingController`, `java:comp/env/ejb/ShoppingClientFacade`, `java:comp/env/ejb/UniqueIdGenerator`, `java:comp/env/ejb/SignOn`, `java:comp/env/ejb/Customer`, `java:comp/env/ejb/ShoppingCart` and `java:comp/env/ejb/AsyncSender`.

#### Scenario: LDG-L0-21-021 behaviour
- **GIVEN** the situation described by record LDG-L0-21-021
- **WHEN** the situation arises in the data model
- **THEN** Central components are found at these fixed names.

### Requirement: WHEN the XML parser reports a parse (LDG-L0-21-022)
ID: SWHJ9-R-1708
Recovered from: LDG-L0-21-022
WHEN the XML parser reports a parse warning, the system SHALL write the warning message to standard error prefixed with `[Warning]: ` and continue parsing without throwing.

#### Scenario: LDG-L0-21-022 behaviour
- **GIVEN** the situation described by record LDG-L0-21-022
- **WHEN** the situation arises in the data model
- **THEN** Warnings are printed and loading continues.

### Requirement: configure the populate servlet with SQL file (LDG-L0-22-016)
ID: SWHJ9-R-1709
Recovered from: LDG-L0-22-016
The system SHALL configure the populate servlet with SQL file `/populate/PopulateSQL.xml`, data `/populate/Populate-UTF8.xml` and database `cloudscape`.

#### Scenario: LDG-L0-22-016 behaviour
- **GIVEN** the situation described by record LDG-L0-22-016
- **WHEN** the situation arises in the data model
- **THEN** Database population uses the stated SQL and data files for Cloudscape.

### Requirement: handle requests to /Populate with the populate (LDG-L0-22-019)
ID: SWHJ9-R-2977
Recovered from: LDG-L0-22-019
The system SHALL handle requests to `/Populate` with the populate servlet. GIVEN the populate servlet has no load-on-startup and no security constraint is declared WHEN anyone requests `/Populate` THEN it is reachable without restriction.

#### Scenario: LDG-L0-22-019 behaviour
- **GIVEN** the situation described by record LDG-L0-22-019
- **WHEN** the situation arises in the data model
- **THEN** The populate URL is open to anyone; no security constraint exists.

### Requirement: bind the catalog database resource reference of (LDG-L0-49-001)
ID: SWHJ9-R-1710
Recovered from: LDG-L0-49-001
The system SHALL bind the catalog database resource reference of the storefront web module to the data source `jdbc/petstore/PetStoreDB`, using the default resource principal user `estoreuser`.

#### Scenario: LDG-L0-49-001 behaviour
- **GIVEN** the situation described by record LDG-L0-49-001
- **WHEN** the situation arises in the data model
- **THEN** The storefront connects to its catalog database through the pet store data source using the user estoreuser.

### Requirement: persist the credit card bean so that (LDG-L0-49-004)
ID: SWHJ9-R-0103
Recovered from: LDG-L0-49-004
The system SHALL persist the credit card bean so that store updates reverse key, cardNumber, cardType and expiryDate by primary key (`UPDATE "CreditCardEJBTable"`), load selects them, delete removes the row by key, create inserts all five columns, findByPrimaryKey selects the key, and deleteTable runs `DROP TABLE "CreditCardEJBTable"`.

#### Scenario: LDG-L0-49-004 behaviour
- **GIVEN** the situation described by record LDG-L0-49-004
- **WHEN** the situation arises in the data model
- **THEN** Credit card records are stored, loaded, created, found and deleted by primary key in the credit card table, and the table can be dropped.

### Requirement: create the credit card table with LONGINT (LDG-L0-49-005)
ID: SWHJ9-R-2978
Recovered from: LDG-L0-49-005
The system SHALL create the credit card table with `LONGINT` columns __PMPrimaryKey and __reverse_creditCard___PMPrimaryKey, `VARCHAR(255)` columns cardNumber, cardType and expiryDate, and primary key constraint `pk_CreditCardEJBTabl` on __PMPrimaryKey; create-table-deploy is `true` and delete-table-undeploy is `true`.

#### Scenario: LDG-L0-49-005 behaviour
- **GIVEN** the situation described by record LDG-L0-49-005
- **WHEN** the situation arises in the data model
- **THEN** The credit card table is created at deployment and dropped at undeployment, with a numeric key and three text columns.

### Requirement: persist the address bean so that store (LDG-L0-49-007)
ID: SWHJ9-R-0104
Recovered from: LDG-L0-49-007
The system SHALL persist the address bean so that store, load and create handle reverse key, city, country, state, streetName1, streetName2 and zipCode; delete and find act by key; and the table can be dropped.

#### Scenario: LDG-L0-49-007 behaviour
- **GIVEN** the situation described by record LDG-L0-49-007
- **WHEN** the situation arises in the data model
- **THEN** Address records are stored, loaded, created, found and deleted by key.

### Requirement: create AddressEJBTable with LONGINT key columns, VARCHAR(255) (LDG-L0-49-008)
ID: SWHJ9-R-0105
Recovered from: LDG-L0-49-008
The system SHALL create `AddressEJBTable` with `LONGINT` key columns, `VARCHAR(255)` text columns and primary key `pk_AddressEJBTabl` on __PMPrimaryKey, created at deploy and dropped at undeploy.

#### Scenario: LDG-L0-49-008 behaviour
- **GIVEN** the situation described by record LDG-L0-49-008
- **WHEN** the situation arises in the data model
- **THEN** The address table is created at deployment and dropped at undeployment.

### Requirement: persist the contact info bean so that (LDG-L0-49-011)
ID: SWHJ9-R-0106
Recovered from: LDG-L0-49-011
The system SHALL persist the contact info bean so that store, load and create handle reverse key, address key, email, familyName, givenName and telephone; delete and find act by key; and the table can be dropped.

#### Scenario: LDG-L0-49-011 behaviour
- **GIVEN** the situation described by record LDG-L0-49-011
- **WHEN** the situation arises in the data model
- **THEN** Contact info records are stored, loaded, created, found and deleted by key.

### Requirement: create ContactInfoEJBTable with LONGINT key columns and (LDG-L0-49-012)
ID: SWHJ9-R-0107
Recovered from: LDG-L0-49-012
The system SHALL create `ContactInfoEJBTable` with `LONGINT` key columns and `VARCHAR(255)` columns email, familyName, givenName and telephone, primary key `pk_ContactInfoEJBTabl` on __PMPrimaryKey, created at deploy and dropped at undeploy.

#### Scenario: LDG-L0-49-012 behaviour
- **GIVEN** the situation described by record LDG-L0-49-012
- **WHEN** the situation arises in the data model
- **THEN** The contact info table is created at deployment and dropped at undeployment.

### Requirement: persist the account bean so that store (LDG-L0-49-016)
ID: SWHJ9-R-2979
Recovered from: LDG-L0-49-016
The system SHALL persist the account bean so that store, load and create handle reverse userId, contactInfo key, creditCard key and status; delete and find act by key; and the table can be dropped. The create-table statement and table deploy flags are not shown in the source examined.

#### Scenario: LDG-L0-49-016 behaviour
- **GIVEN** the situation described by record LDG-L0-49-016
- **WHEN** the situation arises in the data model
- **THEN** Account records are stored, loaded, created, found and deleted by key.

### Requirement: on deploy of the account bean, create (LDG-L0-50-001)
ID: SWHJ9-R-1711
Recovered from: LDG-L0-50-001
The system SHALL, on deploy of the account bean, create table `AccountEJBTable` with columns `__PMPrimaryKey` LONGINT, `__reverse_account_userId` VARCHAR(255), `_contactInfo___PMPrimaryKey` LONGINT, `_creditCard___PMPrimaryKey` LONGINT and `status` VARCHAR(255), with primary key `__PMPrimaryKey` named `pk_AccountEJBTabl`.

#### Scenario: LDG-L0-50-001 behaviour
- **GIVEN** the situation described by record LDG-L0-50-001
- **WHEN** the situation arises in the data model
- **THEN** Deploying the account component creates the account table with its fixed columns and primary key.

### Requirement: WHEN a customer is stored, update the (LDG-L0-50-004)
ID: SWHJ9-R-1712
Recovered from: LDG-L0-50-004
The system SHALL, WHEN a customer is stored, update the account key and profile key of the customer row matching the userId.

#### Scenario: LDG-L0-50-004 behaviour
- **GIVEN** the situation described by record LDG-L0-50-004
- **WHEN** the situation arises in the data model
- **THEN** Saving a customer updates its account and profile links by user id.

### Requirement: WHEN a customer is loaded, select the (LDG-L0-50-005)
ID: SWHJ9-R-1713
Recovered from: LDG-L0-50-005
The system SHALL, WHEN a customer is loaded, select the account key and profile key of the row matching the userId.

#### Scenario: LDG-L0-50-005 behaviour
- **GIVEN** the situation described by record LDG-L0-50-005
- **WHEN** the situation arises in the data model
- **THEN** Loading a customer reads its account and profile links by user id.

### Requirement: WHEN a customer is removed, delete the (LDG-L0-50-006)
ID: SWHJ9-R-1714
Recovered from: LDG-L0-50-006
The system SHALL, WHEN a customer is removed, delete the customer row matching the userId.

#### Scenario: LDG-L0-50-006 behaviour
- **GIVEN** the situation described by record LDG-L0-50-006
- **WHEN** the situation arises in the data model
- **THEN** Removing a customer deletes its row by user id.

### Requirement: WHEN a customer is created, insert a (LDG-L0-50-007)
ID: SWHJ9-R-1715
Recovered from: LDG-L0-50-007
The system SHALL, WHEN a customer is created, insert a row holding the account key, profile key and userId.

#### Scenario: LDG-L0-50-007 behaviour
- **GIVEN** the situation described by record LDG-L0-50-007
- **WHEN** the situation arises in the data model
- **THEN** Creating a customer stores its account link, profile link and user id.

### Requirement: on undeploy, drop table CustomerEJBTable (LDG-L0-50-008)
ID: SWHJ9-R-1716
Recovered from: LDG-L0-50-008
The system SHALL, on undeploy, drop table `CustomerEJBTable`.

#### Scenario: LDG-L0-50-008 behaviour
- **GIVEN** the situation described by record LDG-L0-50-008
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the customer table.

### Requirement: WHEN a customer is found by primary (LDG-L0-50-009)
ID: SWHJ9-R-1717
Recovered from: LDG-L0-50-009
The system SHALL, WHEN a customer is found by primary key, select the userId where the userId matches.

#### Scenario: LDG-L0-50-009 behaviour
- **GIVEN** the situation described by record LDG-L0-50-009
- **WHEN** the situation arises in the data model
- **THEN** Finding a customer by key looks up its user id.

### Requirement: on deploy, create CustomerEJBTable with _account___PMPrimaryKey LONGINT (LDG-L0-50-010)
ID: SWHJ9-R-1718
Recovered from: LDG-L0-50-010
The system SHALL, on deploy, create `CustomerEJBTable` with `_account___PMPrimaryKey` LONGINT, `_profile___PMPrimaryKey` LONGINT and `userId` VARCHAR(255), with primary key `userId` named `pk_CustomerEJBTabl`.

#### Scenario: LDG-L0-50-010 behaviour
- **GIVEN** the situation described by record LDG-L0-50-010
- **WHEN** the situation arises in the data model
- **THEN** Deploying creates the customer table with its columns and primary key.

### Requirement: WHEN all customers are requested, return every (LDG-L0-50-011)
ID: SWHJ9-R-1719
Recovered from: LDG-L0-50-011
The system SHALL, WHEN all customers are requested, return every userId in the customer table.

#### Scenario: LDG-L0-50-011 behaviour
- **GIVEN** the situation described by record LDG-L0-50-011
- **WHEN** the situation arises in the data model
- **THEN** Listing all customers returns every user id.

### Requirement: WHEN a profile is stored, update the (LDG-L0-50-013)
ID: SWHJ9-R-1720
Recovered from: LDG-L0-50-013
The system SHALL, WHEN a profile is stored, update the reverse userId, bannerPreference, favoriteCategory, myListPreference and preferredLanguage of the row matching the primary key.

#### Scenario: LDG-L0-50-013 behaviour
- **GIVEN** the situation described by record LDG-L0-50-013
- **WHEN** the situation arises in the data model
- **THEN** Saving a profile updates its user id link and four preferences.

### Requirement: WHEN a profile is loaded, select the (LDG-L0-50-014)
ID: SWHJ9-R-1721
Recovered from: LDG-L0-50-014
The system SHALL, WHEN a profile is loaded, select the five profile columns of the row matching the primary key.

#### Scenario: LDG-L0-50-014 behaviour
- **GIVEN** the situation described by record LDG-L0-50-014
- **WHEN** the situation arises in the data model
- **THEN** Loading a profile reads its five columns by key.

### Requirement: WHEN a profile is removed, delete the (LDG-L0-50-015)
ID: SWHJ9-R-1722
Recovered from: LDG-L0-50-015
The system SHALL, WHEN a profile is removed, delete the row matching the primary key.

#### Scenario: LDG-L0-50-015 behaviour
- **GIVEN** the situation described by record LDG-L0-50-015
- **WHEN** the situation arises in the data model
- **THEN** Removing a profile deletes its row by key.

### Requirement: WHEN a profile is created, insert a (LDG-L0-50-016)
ID: SWHJ9-R-1723
Recovered from: LDG-L0-50-016
The system SHALL, WHEN a profile is created, insert a row with six columns.

#### Scenario: LDG-L0-50-016 behaviour
- **GIVEN** the situation described by record LDG-L0-50-016
- **WHEN** the situation arises in the data model
- **THEN** Creating a profile stores six column values.

### Requirement: on undeploy, drop table ProfileEJBTable (LDG-L0-50-017)
ID: SWHJ9-R-1724
Recovered from: LDG-L0-50-017
The system SHALL, on undeploy, drop table `ProfileEJBTable`.

#### Scenario: LDG-L0-50-017 behaviour
- **GIVEN** the situation described by record LDG-L0-50-017
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the profile table.

### Requirement: WHEN a profile is found by primary (LDG-L0-50-018)
ID: SWHJ9-R-1725
Recovered from: LDG-L0-50-018
The system SHALL, WHEN a profile is found by primary key, select the key where the key matches.

#### Scenario: LDG-L0-50-018 behaviour
- **GIVEN** the situation described by record LDG-L0-50-018
- **WHEN** the situation arises in the data model
- **THEN** Finding a profile by key looks up its key.

### Requirement: on deploy, create ProfileEJBTable with __PMPrimaryKey LONGINT (LDG-L0-50-019)
ID: SWHJ9-R-0512
Recovered from: LDG-L0-50-019
The system SHALL, on deploy, create `ProfileEJBTable` with `__PMPrimaryKey` LONGINT, `__reverse_profile_userId` VARCHAR(255), `bannerPreference` BOOLEAN NOT NULL, `favoriteCategory` VARCHAR(255), `myListPreference` BOOLEAN NOT NULL and `preferredLanguage` VARCHAR(255), with primary key `__PMPrimaryKey` named `pk_ProfileEJBTabl`. GIVEN profile table creation, THEN only bannerPreference and myListPreference are `BOOLEAN NOT NULL` and the other columns are nullable.

#### Scenario: LDG-L0-50-019 behaviour
- **GIVEN** the situation described by record LDG-L0-50-019
- **WHEN** the situation arises in the data model
- **THEN** The profile table is created with its columns; the two boolean preferences are mandatory and the rest are optional.

### Requirement: WHEN a user is stored, update the (LDG-L0-50-021)
ID: SWHJ9-R-2980
Recovered from: LDG-L0-50-021
The system SHALL, WHEN a user is stored, update the password of the row matching the userName.

#### Scenario: LDG-L0-50-021 behaviour
- **GIVEN** the situation described by record LDG-L0-50-021
- **WHEN** the situation arises in the data model
- **THEN** Saving a user updates its password by user name.

### Requirement: WHEN a user is loaded, select the (LDG-L0-50-022)
ID: SWHJ9-R-2981
Recovered from: LDG-L0-50-022
The system SHALL, WHEN a user is loaded, select the password by userName.

#### Scenario: LDG-L0-50-022 behaviour
- **GIVEN** the situation described by record LDG-L0-50-022
- **WHEN** the situation arises in the data model
- **THEN** Loading a user reads its password by user name.

### Requirement: WHEN a user is removed, delete the (LDG-L0-50-023)
ID: SWHJ9-R-0513
Recovered from: LDG-L0-50-023
The system SHALL, WHEN a user is removed, delete the row matching the userName.

#### Scenario: LDG-L0-50-023 behaviour
- **GIVEN** the situation described by record LDG-L0-50-023
- **WHEN** the situation arises in the data model
- **THEN** Removing a user deletes its row by user name.

### Requirement: WHEN a user is created, insert the (LDG-L0-50-024)
ID: SWHJ9-R-2982
Recovered from: LDG-L0-50-024
The system SHALL, WHEN a user is created, insert the password and userName.

#### Scenario: LDG-L0-50-024 behaviour
- **GIVEN** the situation described by record LDG-L0-50-024
- **WHEN** the situation arises in the data model
- **THEN** Creating a user stores its password and user name.

### Requirement: on undeploy, drop table UserEJBTable (LDG-L0-50-025)
ID: SWHJ9-R-0514
Recovered from: LDG-L0-50-025
The system SHALL, on undeploy, drop table `UserEJBTable`.

#### Scenario: LDG-L0-50-025 behaviour
- **GIVEN** the situation described by record LDG-L0-50-025
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the user table.

### Requirement: WHEN a user is found by primary (LDG-L0-50-026)
ID: SWHJ9-R-0515
Recovered from: LDG-L0-50-026
The system SHALL, WHEN a user is found by primary key, select the userName where it matches.

#### Scenario: LDG-L0-50-026 behaviour
- **GIVEN** the situation described by record LDG-L0-50-026
- **WHEN** the situation arises in the data model
- **THEN** Finding a user by key looks up its user name.

### Requirement: on deploy, create UserEJBTable with password VARCHAR(255) (LDG-L0-50-027)
ID: SWHJ9-R-0516
Recovered from: LDG-L0-50-027
The system SHALL, on deploy, create `UserEJBTable` with `password` VARCHAR(255) and `userName` VARCHAR(255), with primary key `userName` named `pk_UserEJBTabl`.

#### Scenario: LDG-L0-50-027 behaviour
- **GIVEN** the situation described by record LDG-L0-50-027
- **WHEN** the situation arises in the data model
- **THEN** Deploying creates the user table with its columns and primary key.

### Requirement: WHEN all users are requested, return every (LDG-L0-50-028)
ID: SWHJ9-R-0517
Recovered from: LDG-L0-50-028
The system SHALL, WHEN all users are requested, return every userName.

#### Scenario: LDG-L0-50-028 behaviour
- **GIVEN** the situation described by record LDG-L0-50-028
- **WHEN** the situation arises in the data model
- **THEN** Listing all users returns every user name.

### Requirement: create the tables of the Customer, Profile (LDG-L0-50-038)
ID: SWHJ9-R-0518
Recovered from: LDG-L0-50-038
The system SHALL create the tables of the Customer, Profile, User and Account beans at deploy and drop them at undeploy (`true`). The system SHALL access the database for the customer and signon beans through data source `jdbc/petstore/PetStoreDB` with default principal `estoreuser`.

#### Scenario: LDG-L0-50-038 behaviour
- **GIVEN** the situation described by record LDG-L0-50-038
- **WHEN** the situation arises in the data model
- **THEN** Tables for customer, profile, user and account are created on deploy and dropped on undeploy; these beans use the pet store data source as estoreuser.

### Requirement: publish CounterEJB at ejb/petstore/uidgen/Counter (LDG-L0-51-011)
ID: SWHJ9-R-1726
Recovered from: LDG-L0-51-011
The system SHALL publish CounterEJB at `ejb/petstore/uidgen/Counter`.

#### Scenario: LDG-L0-51-011 behaviour
- **GIVEN** the situation described by record LDG-L0-51-011
- **WHEN** the situation arises in the data model
- **THEN** The counter bean is published under its name.

### Requirement: WHEN storing a counter, update the counter (LDG-L0-51-012)
ID: SWHJ9-R-1727
Recovered from: LDG-L0-51-012
The system SHALL, WHEN storing a counter, update the counter value by name using `UPDATE "CounterEJBTable" SET "counter" = ?  WHERE "name" = ?`.

#### Scenario: LDG-L0-51-012 behaviour
- **GIVEN** the situation described by record LDG-L0-51-012
- **WHEN** the situation arises in the data model
- **THEN** Storing a counter updates its value by name.

### Requirement: WHEN loading a counter, select it by (LDG-L0-51-013)
ID: SWHJ9-R-1728
Recovered from: LDG-L0-51-013
The system SHALL, WHEN loading a counter, select it by name using `SELECT "counter" FROM "CounterEJBTable" WHERE "name" = ?`.

#### Scenario: LDG-L0-51-013 behaviour
- **GIVEN** the situation described by record LDG-L0-51-013
- **WHEN** the situation arises in the data model
- **THEN** Loading a counter selects its value by name.

### Requirement: WHEN removing a counter, delete the row (LDG-L0-51-014)
ID: SWHJ9-R-1729
Recovered from: LDG-L0-51-014
The system SHALL, WHEN removing a counter, delete the row by name using `DELETE FROM "CounterEJBTable" WHERE "name" = ?`.

#### Scenario: LDG-L0-51-014 behaviour
- **GIVEN** the situation described by record LDG-L0-51-014
- **WHEN** the situation arises in the data model
- **THEN** Removing a counter deletes its row by name.

### Requirement: WHEN creating a counter, insert counter and (LDG-L0-51-015)
ID: SWHJ9-R-1730
Recovered from: LDG-L0-51-015
The system SHALL, WHEN creating a counter, insert counter and name using `INSERT INTO "CounterEJBTable" ( "counter" , "name" ) VALUES (  ?  ,  ?  )`.

#### Scenario: LDG-L0-51-015 behaviour
- **GIVEN** the situation described by record LDG-L0-51-015
- **WHEN** the situation arises in the data model
- **THEN** Creating a counter inserts its value and name.

### Requirement: WHEN the table is deleted and delete-table-undeploy (LDG-L0-51-016)
ID: SWHJ9-R-0519
Recovered from: LDG-L0-51-016
The system SHALL, WHEN the table is deleted and delete-table-undeploy is true, drop the table using `DROP TABLE "CounterEJBTable"`.

#### Scenario: LDG-L0-51-016 behaviour
- **GIVEN** the situation described by record LDG-L0-51-016
- **WHEN** the situation arises in the data model
- **THEN** On undeploy the counter table is dropped.

### Requirement: WHEN finding a counter by primary key (LDG-L0-51-017)
ID: SWHJ9-R-1731
Recovered from: LDG-L0-51-017
The system SHALL, WHEN finding a counter by primary key, select the name using `SELECT "name" FROM "CounterEJBTable" WHERE "name" = ?`.

#### Scenario: LDG-L0-51-017 behaviour
- **GIVEN** the situation described by record LDG-L0-51-017
- **WHEN** the situation arises in the data model
- **THEN** Finding a counter by key selects the matching name.

### Requirement: WHEN creating the table, define CounterEJBTable with (LDG-L0-51-018)
ID: SWHJ9-R-1732
Recovered from: LDG-L0-51-018
The system SHALL, WHEN creating the table, define CounterEJBTable with `counter` as `INTEGER NOT NULL` and `name` as `VARCHAR(255)`, with primary key `name` named `pk_CounterEJBTabl`.

#### Scenario: LDG-L0-51-018 behaviour
- **GIVEN** the situation described by record LDG-L0-51-018
- **WHEN** the situation arises in the data model
- **THEN** The counter table has a non-null integer counter and a 255-character name key.

### Requirement: create the counter table at deploy and (LDG-L0-51-019)
ID: SWHJ9-R-1733
Recovered from: LDG-L0-51-019
The system SHALL create the counter table at deploy and delete it at undeploy. The system SHALL set, for the Counter and UniqueIdGenerator beans, transport integrity, confidentiality, trust in target and trust in client to `supported`, username/password authentication in realm `default` to required (`true`), and caller propagation to `supported`. The system SHALL use data source `jdbc/petstore/PetStoreDB` with user `estoreuser` for container-managed persistence.

#### Scenario: LDG-L0-51-019 behaviour
- **GIVEN** the situation described by record LDG-L0-51-019
- **WHEN** the situation arises in the data model
- **THEN** The counter table exists between deploy and undeploy. The counter and ID generator beans support but do not require transport security, require username/password login in realm default, and persistence uses the pet store database with user estoreuser.

### Requirement: leave the ejb/Counter reference of UniqueIdGeneratorEJB with (LDG-L0-51-020)
ID: SWHJ9-R-2983
Recovered from: LDG-L0-51-020
The system SHALL leave the `ejb/Counter` reference of UniqueIdGeneratorEJB with an empty name, bound to no name. The system SHALL assign unique-id `0` to module `uidgen-ejb.jar` and unique-id `0` to module `cart-ejb.jar`.

#### Scenario: LDG-L0-51-020 behaviour
- **GIVEN** the situation described by record LDG-L0-51-020
- **WHEN** the situation arises in the data model
- **THEN** The ID generator's counter reference has no binding, and both modules carry unique id 0.

### Requirement: publish UniqueIdGeneratorEJB at ejb/petstore/uidgen/UniqueIdGenerator (LDG-L0-51-021)
ID: SWHJ9-R-1734
Recovered from: LDG-L0-51-021
The system SHALL publish UniqueIdGeneratorEJB at `ejb/petstore/uidgen/UniqueIdGenerator`.

#### Scenario: LDG-L0-51-021 behaviour
- **GIVEN** the situation described by record LDG-L0-51-021
- **WHEN** the situation arises in the data model
- **THEN** The unique ID generator is published under its name.

### Requirement: use parser states OFF=0, READY=1 and PARSING=2 (LDG-L0-52-011)
ID: SWHJ9-R-1735
Recovered from: LDG-L0-52-011
The system SHALL use parser states OFF=`0`, READY=`1` and PARSING=`2`.

#### Scenario: LDG-L0-52-011 behaviour
- **GIVEN** the situation described by record LDG-L0-52-011
- **WHEN** the situation arises in the data model
- **THEN** The XML loader has three states with fixed numeric values.

### Requirement: store the root element tag, the element (LDG-L0-52-012)
ID: SWHJ9-R-1736
Recovered from: LDG-L0-52-012
The system SHALL store the root element tag, the element tag and the lazy instantiation flag given when the XML database handler is created.

#### Scenario: LDG-L0-52-012 behaviour
- **GIVEN** the situation described by record LDG-L0-52-012
- **WHEN** the situation arises in the data model
- **THEN** The handler remembers its root tag, element tag and lazy flag.

### Requirement: WHEN a document starts, reset the state (LDG-L0-52-013)
ID: SWHJ9-R-1737
Recovered from: LDG-L0-52-013
The system SHALL, WHEN a document starts, reset the state to OFF, clear the values, empty the buffer and then pass the event on.

#### Scenario: LDG-L0-52-013 behaviour
- **GIVEN** the situation described by record LDG-L0-52-013
- **WHEN** the situation arises in the data model
- **THEN** Each new document starts from a clean state.

### Requirement: handle character data by state: GIVEN state (LDG-L0-52-014)
ID: SWHJ9-R-1738
Recovered from: LDG-L0-52-014
The system SHALL handle character data by state: GIVEN state PARSING THEN buffer the text only; GIVEN state READY THEN buffer the text and also forward it; GIVEN any other state THEN only forward it.

#### Scenario: LDG-L0-52-014 behaviour
- **GIVEN** the situation described by record LDG-L0-52-014
- **WHEN** the situation arises in the data model
- **THEN** Text is buffered or forwarded depending on the loader state.

### Requirement: WHEN the parser reports an error, write (LDG-L0-52-015)
ID: SWHJ9-R-0520
Recovered from: LDG-L0-52-015
The system SHALL, WHEN the parser reports an error, write the message to standard error prefixed `[Error]: ` and continue parsing without throwing; WHEN it reports a warning it SHALL prefix `[Warning]: ` and continue.

#### Scenario: LDG-L0-52-015 behaviour
- **GIVEN** the situation described by record LDG-L0-52-015
- **WHEN** the situation arises in the data model
- **THEN** Parse errors and warnings are printed and parsing goes on.

### Requirement: WHEN a fatal parse error occurs, print (LDG-L0-52-016)
ID: SWHJ9-R-1739
Recovered from: LDG-L0-52-016
The system SHALL, WHEN a fatal parse error occurs, print `[Fatal Error]: ` followed by the message and rethrow the exception.

#### Scenario: LDG-L0-52-016 behaviour
- **GIVEN** the situation described by record LDG-L0-52-016
- **WHEN** the situation arises in the data model
- **THEN** Fatal parse errors are printed and stop processing.

### Requirement: store a value in the passed map (LDG-L0-52-017)
ID: SWHJ9-R-0521
Recovered from: LDG-L0-52-017
The system SHALL store a value in the passed map as follows: GIVEN the values map has no entry for the name WHEN setting THEN put the value under the name and under `name[0]`; GIVEN the values map already has the name THEN store it at the first `name[i]`, i starting from 1, where the passed map has no entry.

#### Scenario: LDG-L0-52-017 behaviour
- **GIVEN** the situation described by record LDG-L0-52-017
- **WHEN** the situation arises in the data model
- **THEN** Repeated values for the same name are stored under indexed keys.

### Requirement: return the values entry for a name (LDG-L0-52-018)
ID: SWHJ9-R-0522
Recovered from: LDG-L0-52-018
The system SHALL return the values entry for a name when found, taking precedence; GIVEN the name is not in the values THEN fall back to the context value, which may be null.

#### Scenario: LDG-L0-52-018 behaviour
- **GIVEN** the situation described by record LDG-L0-52-018
- **WHEN** the situation arises in the data model
- **THEN** Lookup prefers parsed values, then the context value.

### Requirement: WHEN the XML parser reports a warning (LDG-L0-52-019)
ID: SWHJ9-R-1740
Recovered from: LDG-L0-52-019
The system SHALL, WHEN the XML parser reports a warning, write the message to standard error prefixed `[Warning]:` and continue parsing without throwing.

#### Scenario: LDG-L0-52-019 behaviour
- **GIVEN** the situation described by record LDG-L0-52-019
- **WHEN** the situation arises in the data model
- **THEN** Parser warnings are printed and ignored.

### Requirement: map the populate servlet to /Populate with (LDG-L0-53-007)
ID: SWHJ9-R-1741
Recovered from: LDG-L0-53-007
The system SHALL map the populate servlet to `/Populate` with init parameter `PopulateData` set to `/populate/Populate-UTF8.xml`.

#### Scenario: LDG-L0-53-007 behaviour
- **GIVEN** the situation described by record LDG-L0-53-007
- **WHEN** the situation arises in the data model
- **THEN** The populate function loads its data from the given file.

### Requirement: Populating page auto-refresh (LDG-L0-54-007)
ID: SWHJ9-R-0523
Recovered from: LDG-L0-54-007
The system SHALL, WHEN the populating page loads, refresh after `0` seconds to Populate?success_page=`//petstore/main.screen`&forcefully=<value of request parameter `forcefully`>, with the page title `Java[tm] Pet Store Demo 1.3.2`. GIVEN the parameter is absent THEN the URL carries the literal `null`. The value SHALL be printed unescaped and unvalidated, and the META tag is not closed.

#### Scenario: Populating page auto-refresh case 1
- **GIVEN** the populating page is requested with request parameter `forcefully` set to `true`
- **WHEN** the page loads
- **THEN** the page title is `Java[tm] Pet Store Demo 1.3.2` and the browser refreshes after `0` seconds to Populate?success_page=`//petstore/main.screen`&forcefully=`true`

#### Scenario: Populating page auto-refresh case 2
- **GIVEN** the populating page is requested without parameter `forcefully`
- **WHEN** the page loads
- **THEN** the refresh URL carries the literal `null` as the value of `forcefully`

### Requirement: Populating page banner (LDG-L0-54-008)
ID: SWHJ9-R-0524
Recovered from: LDG-L0-54-008
The system SHALL show the banner text `Java™ Pet Store Demo 1.3.2` (via &#153;), a link to http://java.sun.com/j2ee/blueprints/ labelled `Java BluePrints for the Enterprise`, and in red the message `Please wait while the Java Pet Store Supplier Application is being populated...`.

#### Scenario: Populating page banner case 1
- **GIVEN** the populating page is displayed
- **WHEN** the page renders
- **THEN** it shows the banner text `Java™ Pet Store Demo 1.3.2`, a link to http://java.sun.com/j2ee/blueprints/ labelled `Java BluePrints for the Enterprise`, and in red the message `Please wait while the Java Pet Store Supplier Application is being populated...`

### Requirement: store, load, delete, create, drop and find (LDG-L0-56-004)
ID: SWHJ9-R-1742
Recovered from: LDG-L0-56-004
The system SHALL store, load, delete, create, drop and find line items by primary key `__PMPrimaryKey` in the table `LineItemEJBTable`.

#### Scenario: LDG-L0-56-004 behaviour
- **GIVEN** the situation described by record LDG-L0-56-004
- **WHEN** the situation arises in the data model
- **THEN** Line items are persisted in one table and found by their primary key.

### Requirement: create LineItemEJBTable on deploy and drop it (LDG-L0-56-005)
ID: SWHJ9-R-0525
Recovered from: LDG-L0-56-005
The system SHALL create `LineItemEJBTable` on deploy and drop it on undeploy, with nullable `VARCHAR(255)` columns categoryId, itemId, lineNumber and productId; `__PMPrimaryKey` as `LONGINT`; `quantity INTEGER NOT NULL`; `quantityShipped INTEGER NOT NULL`; `unitPrice REAL NOT NULL`; and primary key constraint `pk_LineItemEJBTabl` on `__PMPrimaryKey`.

#### Scenario: LDG-L0-56-005 behaviour
- **GIVEN** the situation described by record LDG-L0-56-005
- **WHEN** the situation arises in the data model
- **THEN** The line item table has defined columns, is created at deployment and removed at undeployment.

### Requirement: store, load, delete, create, drop and find (LDG-L0-56-007)
ID: SWHJ9-R-1743
Recovered from: LDG-L0-56-007
The system SHALL store, load, delete, create, drop and find addresses by primary key in the table `AddressEJBTable`.

#### Scenario: LDG-L0-56-007 behaviour
- **GIVEN** the situation described by record LDG-L0-56-007
- **WHEN** the situation arises in the data model
- **THEN** Addresses are persisted in one table and found by primary key.

### Requirement: create AddressEJBTable on deploy and delete it (LDG-L0-56-008)
ID: SWHJ9-R-1744
Recovered from: LDG-L0-56-008
The system SHALL create `AddressEJBTable` on deploy and delete it on undeploy, with nullable `VARCHAR(255)` address columns, a reverse-address key column of type `LONGINT`, and primary key `__PMPrimaryKey` (constraint `pk_AddressEJBTabl`).

#### Scenario: LDG-L0-56-008 behaviour
- **GIVEN** the situation described by record LDG-L0-56-008
- **WHEN** the situation arises in the data model
- **THEN** The address table has text address columns and a key, created at deployment and removed at undeployment.

### Requirement: store, load, delete, create, drop and find (LDG-L0-56-010)
ID: SWHJ9-R-1745
Recovered from: LDG-L0-56-010
The system SHALL store, load, delete, create, drop and find supplier orders keyed by `poId` in the table `SupplierOrderEJBTable`.

#### Scenario: LDG-L0-56-010 behaviour
- **GIVEN** the situation described by record LDG-L0-56-010
- **WHEN** the situation arises in the data model
- **THEN** Supplier orders are persisted in one table keyed by purchase order id.

### Requirement: create SupplierOrderEJBTable on deploy and drop it (LDG-L0-56-011)
ID: SWHJ9-R-0526
Recovered from: LDG-L0-56-011
The system SHALL create `SupplierOrderEJBTable` on deploy and drop it on undeploy, with `_contactInfo___PMPrimaryKey` `LONGINT` nullable, `poDate LONGINT NOT NULL`, `poId` `VARCHAR(255)` as primary key `pk_SupplierOrderEJBTabl`, and `poStatus` `VARCHAR(255)` nullable.

#### Scenario: LDG-L0-56-011 behaviour
- **GIVEN** the situation described by record LDG-L0-56-011
- **WHEN** the situation arises in the data model
- **THEN** The supplier order table has defined columns and is created at deployment and removed at undeployment.

### Requirement: store, load, delete, create, drop and find (LDG-L0-56-013)
ID: SWHJ9-R-1746
Recovered from: LDG-L0-56-013
The system SHALL store, load, delete, create, drop and find contact records by primary key in the table `ContactInfoEJBTable`.

#### Scenario: LDG-L0-56-013 behaviour
- **GIVEN** the situation described by record LDG-L0-56-013
- **WHEN** the situation arises in the data model
- **THEN** Contact information is persisted in one table and found by primary key.

### Requirement: link orders, contacts and addresses by foreign (LDG-L0-56-015)
ID: SWHJ9-R-0527
Recovered from: LDG-L0-56-015
The system SHALL link orders, contacts and addresses by foreign key columns: SupplierOrder stores `_contactInfo___PMPrimaryKey`; ContactInfo stores `__reverse_contactInfo_poId` and `_address___PMPrimaryKey`; Address stores `__reverse_address___PMPrimaryKey`.

#### Scenario: LDG-L0-56-015 behaviour
- **GIVEN** the situation described by record LDG-L0-56-015
- **WHEN** the situation arises in the data model
- **THEN** Orders, contacts and addresses are related through key columns in their tables.

### Requirement: on deployment, create the contact info table (LDG-L0-57-001)
ID: SWHJ9-R-1747
Recovered from: LDG-L0-57-001
The system SHALL, on deployment, create the contact info table `ContactInfoEJBTable` with columns `__PMPrimaryKey` LONGINT, `__reverse_contactInfo_poId` VARCHAR(255), `_address___PMPrimaryKey` LONGINT, `email` VARCHAR(255), `familyName` VARCHAR(255), `givenName` VARCHAR(255), `telephone` VARCHAR(255), with primary key `pk_ContactInfoEJBTabl` on `__PMPrimaryKey`.

#### Scenario: LDG-L0-57-001 behaviour
- **GIVEN** the situation described by record LDG-L0-57-001
- **WHEN** the situation arises in the data model
- **THEN** Deploying the supplier app creates the contact info table with its columns and primary key.

### Requirement: on undeploy, drop the order-to-line-item join table (LDG-L0-57-008)
ID: SWHJ9-R-1748
Recovered from: LDG-L0-57-008
The system SHALL, on undeploy, drop the order-to-line-item join table.

#### Scenario: LDG-L0-57-008 behaviour
- **GIVEN** the situation described by record LDG-L0-57-008
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the join table.

### Requirement: on deployment, create the join table with (LDG-L0-57-009)
ID: SWHJ9-R-1749
Recovered from: LDG-L0-57-009
The system SHALL, on deployment, create the join table with `_LineItemEJB___PMPrimaryKey` LONGINT and `_SupplierOrderEJB_poId` VARCHAR(255), with the primary key on the line item key.

#### Scenario: LDG-L0-57-009 behaviour
- **GIVEN** the situation described by record LDG-L0-57-009
- **WHEN** the situation arises in the data model
- **THEN** Deploying creates the order/line-item join table keyed by line item.

### Requirement: on undeploy, drop the inventory table (LDG-L0-57-023)
ID: SWHJ9-R-1750
Recovered from: LDG-L0-57-023
The system SHALL, on undeploy, drop the inventory table.

#### Scenario: LDG-L0-57-023 behaviour
- **GIVEN** the situation described by record LDG-L0-57-023
- **WHEN** the situation arises in the data model
- **THEN** Undeploying removes the inventory table.

### Requirement: on deployment, create InventoryEJBTable with itemId VARCHAR(255) (LDG-L0-57-025)
ID: SWHJ9-R-0528
Recovered from: LDG-L0-57-025
The system SHALL, on deployment, create `InventoryEJBTable` with `itemId` VARCHAR(255) and `quantity` INTEGER NOT NULL, with primary key `pk_InventoryEJBTabl` on `itemId`. GIVEN the inventory quantity column WHEN a row is stored THEN quantity is `INTEGER NOT NULL`, itemId is the only key and there is no default value.

#### Scenario: LDG-L0-57-025 behaviour
- **GIVEN** the situation described by record LDG-L0-57-025
- **WHEN** the situation arises in the data model
- **THEN** The inventory table holds item id (key) and a mandatory quantity with no default.

### Requirement: create the inventory table at deploy and (LDG-L0-57-027)
ID: SWHJ9-R-0529
Recovered from: LDG-L0-57-027
The system SHALL create the inventory table at deploy and drop it at undeploy (create-table-deploy and delete-table-undeploy `true`), and use datasource `jdbc/supplier/SupplierDB` under default principal `estoreuser` for CMP persistence. GIVEN the contact info and order-line-item join tables WHEN deployed or undeployed THEN the join table is created at deploy and dropped at undeploy (flags `true`). GIVEN supplier CMP beans WHEN persisted THEN the datasource is accessed with default principal `estoreuser`.

#### Scenario: LDG-L0-57-027 behaviour
- **GIVEN** the situation described by record LDG-L0-57-027
- **WHEN** the situation arises in the data model
- **THEN** Supplier tables are created on deploy and dropped on undeploy, and persistence uses the supplier database as user estoreuser.

### Requirement: manage the Address entity as container-managed persistence (LDG-L0-58-001)
ID: SWHJ9-R-0530
Recovered from: LDG-L0-58-001
The system SHALL manage the Address entity as container-managed persistence version `2.x` with abstract schema `Address`, non-reentrant (`False`), exposed through local home and local interfaces only, running under the caller's identity, with primary key type `java.lang.Object`.

#### Scenario: LDG-L0-58-001 behaviour
- **GIVEN** the situation described by record LDG-L0-58-001
- **WHEN** the situation arises in the data model
- **THEN** Addresses are stored as container-managed entities, not reentrant, available only to local callers, and run with the caller's identity.

### Requirement: persist for an Address the fields zipCode (LDG-L0-58-002)
ID: SWHJ9-R-1751
Recovered from: LDG-L0-58-002
The system SHALL persist for an Address the fields `zipCode`, `streetName2`, `state`, `streetName1`, `city` and `country`.

#### Scenario: LDG-L0-58-002 behaviour
- **GIVEN** the situation described by record LDG-L0-58-002
- **WHEN** the situation arises in the data model
- **THEN** An address stores zip code, two street lines, state, city and country.

### Requirement: allow any caller to invoke all listed (LDG-L0-58-003)
ID: SWHJ9-R-0531
Recovered from: LDG-L0-58-003
The system SHALL allow any caller to invoke all listed Address local and local-home methods (getters, setters, getData, getPrimaryKey, getEJBLocalHome, isIdentical, remove, create variants, findByPrimaryKey) without requiring any role (unchecked). GIVEN a create on the local home WHEN invoked THEN the system SHALL allow creating an Address with no arguments, with six String arguments, or with an Address data object, and finding it by primary key, with no validation declared.

#### Scenario: LDG-L0-58-003 behaviour
- **GIVEN** the situation described by record LDG-L0-58-003
- **WHEN** the situation arises in the data model
- **THEN** No role is needed to use any address operation. Addresses can be created empty, from six text values or from an address data object, and found by key. Nothing is validated.

### Requirement: run only the 14 listed Address Local (LDG-L0-58-004)
ID: SWHJ9-R-0532
Recovered from: LDG-L0-58-004
The system SHALL run only the 14 listed Address Local interface methods within a transaction (`Required`). GIVEN getPrimaryKey, getEJBLocalHome, isIdentical or any LocalHome method (create, remove, findByPrimaryKey) WHEN invoked THEN no transaction attribute is declared for them.

#### Scenario: LDG-L0-58-004 behaviour
- **GIVEN** the situation described by record LDG-L0-58-004
- **WHEN** the situation arises in the data model
- **THEN** Fourteen listed address operations always run within a transaction. The other operations have no declared transaction setting.

### Requirement: use the product table name product (LDG-L0-62-010)
ID: SWHJ9-R-1752
Recovered from: LDG-L0-62-010
The system SHALL use the product table name `product`.

#### Scenario: LDG-L0-62-010 behaviour
- **GIVEN** the situation described by record LDG-L0-62-010
- **WHEN** the situation arises in the data model
- **THEN** Product table is named product.

### Requirement: use the category table name category (LDG-L0-62-011)
ID: SWHJ9-R-1753
Recovered from: LDG-L0-62-011
The system SHALL use the category table name `category`.

#### Scenario: LDG-L0-62-011 behaviour
- **GIVEN** the situation described by record LDG-L0-62-011
- **WHEN** the situation arises in the data model
- **THEN** Category table is named category.

### Requirement: use the item table name item (LDG-L0-62-012)
ID: SWHJ9-R-1754
Recovered from: LDG-L0-62-012
The system SHALL use the item table name `item`.

#### Scenario: LDG-L0-62-012 behaviour
- **GIVEN** the situation described by record LDG-L0-62-012
- **WHEN** the situation arises in the data model
- **THEN** Item table is named item.

### Requirement: leave the table name unchanged for the (LDG-L0-62-013)
ID: SWHJ9-R-2984
Recovered from: LDG-L0-62-013
The system SHALL leave the table name unchanged for the US locale, append suffix `_ja` for the Japan locale, append suffix `_zh` for the China locale, and leave it unchanged for any other locale. GIVEN the locale is null WHEN the table name is resolved THEN a NullPointerException SHALL be thrown, because no null check exists.

#### Scenario: LDG-L0-62-013 behaviour
- **GIVEN** the situation described by record LDG-L0-62-013
- **WHEN** the situation arises in the data model
- **THEN** Table names get a locale suffix: _ja for Japan, _zh for China, none otherwise. A null locale causes an error.

### Requirement: NOT allow the constants class to be (LDG-L0-62-014)
ID: SWHJ9-R-1755
Recovered from: LDG-L0-62-014
The system SHALL NOT allow the constants class to be instantiated.

#### Scenario: LDG-L0-62-014 behaviour
- **GIVEN** the situation described by record LDG-L0-62-014
- **WHEN** the situation arises in the data model
- **THEN** The constants holder cannot be instantiated.

### Requirement: persist contact information as a container-managed, non-reentrant (LDG-L0-64-001)
ID: SWHJ9-R-2985
Recovered from: LDG-L0-64-001
The system SHALL persist contact information as a container-managed, non-reentrant entity with abstract schema `ContactInfo`, using the caller's identity. GIVEN the primary key of ContactInfo and of Address WHEN keys are defined THEN the key type is `java.lang.Object` and is unconstrained.

#### Scenario: LDG-L0-64-001 behaviour
- **GIVEN** the situation described by record LDG-L0-64-001
- **WHEN** the situation arises in the data model
- **THEN** Contact information is a stored business record whose key is not constrained; the Address record uses the same kind of key.

### Requirement: persist the field telephone on ContactInfo (LDG-L0-64-002)
ID: SWHJ9-R-0108
Recovered from: LDG-L0-64-002
The system SHALL persist the field `telephone` on ContactInfo.

#### Scenario: LDG-L0-64-002 behaviour
- **GIVEN** the situation described by record LDG-L0-64-002
- **WHEN** the situation arises in the data model
- **THEN** A contact record stores a telephone number.

### Requirement: persist the field familyName on ContactInfo (LDG-L0-64-003)
ID: SWHJ9-R-0109
Recovered from: LDG-L0-64-003
The system SHALL persist the field `familyName` on ContactInfo.

#### Scenario: LDG-L0-64-003 behaviour
- **GIVEN** the situation described by record LDG-L0-64-003
- **WHEN** the situation arises in the data model
- **THEN** A contact record stores a family name.

### Requirement: persist the field email on ContactInfo (LDG-L0-64-004)
ID: SWHJ9-R-0110
Recovered from: LDG-L0-64-004
The system SHALL persist the field `email` on ContactInfo.

#### Scenario: LDG-L0-64-004 behaviour
- **GIVEN** the situation described by record LDG-L0-64-004
- **WHEN** the situation arises in the data model
- **THEN** A contact record stores an email address.

### Requirement: persist the field givenName on ContactInfo (LDG-L0-64-005)
ID: SWHJ9-R-0111
Recovered from: LDG-L0-64-005
The system SHALL persist the field `givenName` on ContactInfo.

#### Scenario: LDG-L0-64-005 behaviour
- **GIVEN** the situation described by record LDG-L0-64-005
- **WHEN** the situation arises in the data model
- **THEN** A contact record stores a given name.

### Requirement: let ContactInfo reference the Address entity through (LDG-L0-64-006)
ID: SWHJ9-R-0112
Recovered from: LDG-L0-64-006
The system SHALL let ContactInfo reference the Address entity through a local reference.

#### Scenario: LDG-L0-64-006 behaviour
- **GIVEN** the situation described by record LDG-L0-64-006
- **WHEN** the situation arises in the data model
- **THEN** A contact record links to an address record.

### Requirement: persist addresses as a container-managed, non-reentrant entity (LDG-L0-64-007)
ID: SWHJ9-R-0113
Recovered from: LDG-L0-64-007
The system SHALL persist addresses as a container-managed, non-reentrant entity with abstract schema `Address`, using the caller's identity.

#### Scenario: LDG-L0-64-007 behaviour
- **GIVEN** the situation described by record LDG-L0-64-007
- **WHEN** the situation arises in the data model
- **THEN** Addresses are stored as their own business record.

### Requirement: persist the field zipCode on Address (LDG-L0-64-008)
ID: SWHJ9-R-0114
Recovered from: LDG-L0-64-008
The system SHALL persist the field `zipCode` on Address.

#### Scenario: LDG-L0-64-008 behaviour
- **GIVEN** the situation described by record LDG-L0-64-008
- **WHEN** the situation arises in the data model
- **THEN** An address stores a zip code.

### Requirement: persist the field streetName2 on Address (LDG-L0-64-009)
ID: SWHJ9-R-0115
Recovered from: LDG-L0-64-009
The system SHALL persist the field `streetName2` on Address.

#### Scenario: LDG-L0-64-009 behaviour
- **GIVEN** the situation described by record LDG-L0-64-009
- **WHEN** the situation arises in the data model
- **THEN** An address stores a second street line.

### Requirement: persist the field state on Address (LDG-L0-64-010)
ID: SWHJ9-R-0116
Recovered from: LDG-L0-64-010
The system SHALL persist the field `state` on Address.

#### Scenario: LDG-L0-64-010 behaviour
- **GIVEN** the situation described by record LDG-L0-64-010
- **WHEN** the situation arises in the data model
- **THEN** An address stores a state.

### Requirement: persist the field streetName1 on Address (LDG-L0-64-011)
ID: SWHJ9-R-0117
Recovered from: LDG-L0-64-011
The system SHALL persist the field `streetName1` on Address.

#### Scenario: LDG-L0-64-011 behaviour
- **GIVEN** the situation described by record LDG-L0-64-011
- **WHEN** the situation arises in the data model
- **THEN** An address stores a first street line.

### Requirement: persist the field city on Address (LDG-L0-64-012)
ID: SWHJ9-R-0118
Recovered from: LDG-L0-64-012
The system SHALL persist the field `city` on Address.

#### Scenario: LDG-L0-64-012 behaviour
- **GIVEN** the situation described by record LDG-L0-64-012
- **WHEN** the situation arises in the data model
- **THEN** An address stores a city.

### Requirement: persist the field country on Address (LDG-L0-64-013)
ID: SWHJ9-R-0119
Recovered from: LDG-L0-64-013
The system SHALL persist the field `country` on Address.

#### Scenario: LDG-L0-64-013 behaviour
- **GIVEN** the situation described by record LDG-L0-64-013
- **WHEN** the situation arises in the data model
- **THEN** An address stores a country.

### Requirement: give each ContactInfo exactly one Address. GIVEN (LDG-L0-64-014)
ID: SWHJ9-R-2963
Recovered from: LDG-L0-64-014
The system SHALL give each ContactInfo exactly one Address. GIVEN a ContactInfo is deleted WHEN the deletion occurs THEN its related Address is deleted too. The relationship SHALL be one-way from ContactInfo to Address, and Address has no link back to ContactInfo.

#### Scenario: LDG-L0-64-014 behaviour
- **GIVEN** the situation described by record LDG-L0-64-014
- **WHEN** the situation arises in the data model
- **THEN** Each contact has exactly one address. Deleting a contact deletes its address. The link goes only from contact to address.

### Requirement: run removal of a ContactInfo within a (LDG-L0-64-016)
ID: SWHJ9-R-0533
Recovered from: LDG-L0-64-016
The system SHALL run removal of a ContactInfo within a transaction. GIVEN setGivenName, getAddress, getData, the create methods or remove() on ContactInfo, or any Address method, WHEN called THEN no transaction attribute is declared.

#### Scenario: LDG-L0-64-016 behaviour
- **GIVEN** the situation described by record LDG-L0-64-016
- **WHEN** the situation arises in the data model
- **THEN** Removing a contact is done inside a transaction. Other contact operations and all address operations have no declared transaction rule.

### Requirement: read the telephone of a ContactInfo within (LDG-L0-64-017)
ID: SWHJ9-R-1756
Recovered from: LDG-L0-64-017
The system SHALL read the telephone of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-017 behaviour
- **GIVEN** the situation described by record LDG-L0-64-017
- **WHEN** the situation arises in the data model
- **THEN** Reading the telephone happens inside a transaction.

### Requirement: set the family name of a ContactInfo (LDG-L0-64-018)
ID: SWHJ9-R-1757
Recovered from: LDG-L0-64-018
The system SHALL set the family name of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-018 behaviour
- **GIVEN** the situation described by record LDG-L0-64-018
- **WHEN** the situation arises in the data model
- **THEN** Changing the family name happens inside a transaction.

### Requirement: read the family name of a ContactInfo (LDG-L0-64-019)
ID: SWHJ9-R-1758
Recovered from: LDG-L0-64-019
The system SHALL read the family name of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-019 behaviour
- **GIVEN** the situation described by record LDG-L0-64-019
- **WHEN** the situation arises in the data model
- **THEN** Reading the family name happens inside a transaction.

### Requirement: set the email of a ContactInfo within (LDG-L0-64-020)
ID: SWHJ9-R-1759
Recovered from: LDG-L0-64-020
The system SHALL set the email of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-020 behaviour
- **GIVEN** the situation described by record LDG-L0-64-020
- **WHEN** the situation arises in the data model
- **THEN** Changing the email happens inside a transaction.

### Requirement: look up a ContactInfo by its key (LDG-L0-64-021)
ID: SWHJ9-R-1760
Recovered from: LDG-L0-64-021
The system SHALL look up a ContactInfo by its key within a transaction.

#### Scenario: LDG-L0-64-021 behaviour
- **GIVEN** the situation described by record LDG-L0-64-021
- **WHEN** the situation arises in the data model
- **THEN** Finding a contact by key happens inside a transaction.

### Requirement: set the telephone of a ContactInfo within (LDG-L0-64-022)
ID: SWHJ9-R-1761
Recovered from: LDG-L0-64-022
The system SHALL set the telephone of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-022 behaviour
- **GIVEN** the situation described by record LDG-L0-64-022
- **WHEN** the situation arises in the data model
- **THEN** Changing the telephone happens inside a transaction.

### Requirement: read the given name of a ContactInfo (LDG-L0-64-023)
ID: SWHJ9-R-1762
Recovered from: LDG-L0-64-023
The system SHALL read the given name of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-023 behaviour
- **GIVEN** the situation described by record LDG-L0-64-023
- **WHEN** the situation arises in the data model
- **THEN** Reading the given name happens inside a transaction.

### Requirement: read the email of a ContactInfo within (LDG-L0-64-024)
ID: SWHJ9-R-1763
Recovered from: LDG-L0-64-024
The system SHALL read the email of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-024 behaviour
- **GIVEN** the situation described by record LDG-L0-64-024
- **WHEN** the situation arises in the data model
- **THEN** Reading the email happens inside a transaction.

### Requirement: set the address of a ContactInfo within (LDG-L0-64-025)
ID: SWHJ9-R-1764
Recovered from: LDG-L0-64-025
The system SHALL set the address of a ContactInfo within a transaction.

#### Scenario: LDG-L0-64-025 behaviour
- **GIVEN** the situation described by record LDG-L0-64-025
- **WHEN** the situation arises in the data model
- **THEN** Changing the address of a contact happens inside a transaction.

### Requirement: run ContactInfo removal within a transaction, joining (LDG-L0-65-001)
ID: SWHJ9-R-1765
Recovered from: LDG-L0-65-001
The system SHALL run ContactInfo removal within a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-65-001 behaviour
- **GIVEN** the situation described by record LDG-L0-65-001
- **WHEN** the situation arises in the data model
- **THEN** Removing a contact info record is done inside a transaction.

### Requirement: run reading the ContactInfo address within a (LDG-L0-65-002)
ID: SWHJ9-R-1766
Recovered from: LDG-L0-65-002
The system SHALL run reading the ContactInfo address within a transaction.

#### Scenario: LDG-L0-65-002 behaviour
- **GIVEN** the situation described by record LDG-L0-65-002
- **WHEN** the situation arises in the data model
- **THEN** Reading the address of a contact info record is done inside a transaction.

### Requirement: run setting the ContactInfo given name within (LDG-L0-65-003)
ID: SWHJ9-R-1767
Recovered from: LDG-L0-65-003
The system SHALL run setting the ContactInfo given name within a transaction.

#### Scenario: LDG-L0-65-003 behaviour
- **GIVEN** the situation described by record LDG-L0-65-003
- **WHEN** the situation arises in the data model
- **THEN** Changing the given name on a contact info record is done inside a transaction.

### Requirement: run reading the ContactInfo data within a (LDG-L0-65-004)
ID: SWHJ9-R-1768
Recovered from: LDG-L0-65-004
The system SHALL run reading the ContactInfo data within a transaction.

#### Scenario: LDG-L0-65-004 behaviour
- **GIVEN** the situation described by record LDG-L0-65-004
- **WHEN** the situation arises in the data model
- **THEN** Reading contact info data is done inside a transaction.

### Requirement: run ContactInfo creation from given name, other (LDG-L0-65-005)
ID: SWHJ9-R-1769
Recovered from: LDG-L0-65-005
The system SHALL run ContactInfo creation from given name, other string fields and an address within a transaction.

#### Scenario: LDG-L0-65-005 behaviour
- **GIVEN** the situation described by record LDG-L0-65-005
- **WHEN** the situation arises in the data model
- **THEN** Creating a contact info from four text values and an address is done inside a transaction.

### Requirement: run ContactInfo creation from another ContactInfo within (LDG-L0-65-006)
ID: SWHJ9-R-1770
Recovered from: LDG-L0-65-006
The system SHALL run ContactInfo creation from another ContactInfo within a transaction.

#### Scenario: LDG-L0-65-006 behaviour
- **GIVEN** the situation described by record LDG-L0-65-006
- **WHEN** the situation arises in the data model
- **THEN** Creating a contact info from an existing contact info is done inside a transaction.

### Requirement: run reading the Address country within a (LDG-L0-65-007)
ID: SWHJ9-R-1771
Recovered from: LDG-L0-65-007
The system SHALL run reading the Address country within a transaction.

#### Scenario: LDG-L0-65-007 behaviour
- **GIVEN** the situation described by record LDG-L0-65-007
- **WHEN** the situation arises in the data model
- **THEN** Reading the country of an address is done inside a transaction.

### Requirement: run setting the Address second street line (LDG-L0-65-008)
ID: SWHJ9-R-1772
Recovered from: LDG-L0-65-008
The system SHALL run setting the Address second street line within a transaction.

#### Scenario: LDG-L0-65-008 behaviour
- **GIVEN** the situation described by record LDG-L0-65-008
- **WHEN** the situation arises in the data model
- **THEN** Changing the second street line of an address is done inside a transaction.

### Requirement: run setting the Address first street line (LDG-L0-65-009)
ID: SWHJ9-R-1773
Recovered from: LDG-L0-65-009
The system SHALL run setting the Address first street line within a transaction.

#### Scenario: LDG-L0-65-009 behaviour
- **GIVEN** the situation described by record LDG-L0-65-009
- **WHEN** the situation arises in the data model
- **THEN** Changing the first street line of an address is done inside a transaction.

### Requirement: run reading the Address zip code within (LDG-L0-65-010)
ID: SWHJ9-R-1774
Recovered from: LDG-L0-65-010
The system SHALL run reading the Address zip code within a transaction.

#### Scenario: LDG-L0-65-010 behaviour
- **GIVEN** the situation described by record LDG-L0-65-010
- **WHEN** the situation arises in the data model
- **THEN** Reading the zip code of an address is done inside a transaction.

### Requirement: run setting the Address state within a (LDG-L0-65-011)
ID: SWHJ9-R-1775
Recovered from: LDG-L0-65-011
The system SHALL run setting the Address state within a transaction.

#### Scenario: LDG-L0-65-011 behaviour
- **GIVEN** the situation described by record LDG-L0-65-011
- **WHEN** the situation arises in the data model
- **THEN** Changing the state of an address is done inside a transaction.

### Requirement: run reading the Address city within a (LDG-L0-65-012)
ID: SWHJ9-R-1776
Recovered from: LDG-L0-65-012
The system SHALL run reading the Address city within a transaction.

#### Scenario: LDG-L0-65-012 behaviour
- **GIVEN** the situation described by record LDG-L0-65-012
- **WHEN** the situation arises in the data model
- **THEN** Reading the city of an address is done inside a transaction.

### Requirement: run Address removal within a transaction (LDG-L0-65-013)
ID: SWHJ9-R-1777
Recovered from: LDG-L0-65-013
The system SHALL run Address removal within a transaction.

#### Scenario: LDG-L0-65-013 behaviour
- **GIVEN** the situation described by record LDG-L0-65-013
- **WHEN** the situation arises in the data model
- **THEN** Removing an address is done inside a transaction.

### Requirement: run setting the Address zip code within (LDG-L0-65-014)
ID: SWHJ9-R-1778
Recovered from: LDG-L0-65-014
The system SHALL run setting the Address zip code within a transaction.

#### Scenario: LDG-L0-65-014 behaviour
- **GIVEN** the situation described by record LDG-L0-65-014
- **WHEN** the situation arises in the data model
- **THEN** Changing the zip code of an address is done inside a transaction.

### Requirement: run reading the Address second street line (LDG-L0-65-015)
ID: SWHJ9-R-1779
Recovered from: LDG-L0-65-015
The system SHALL run reading the Address second street line within a transaction.

#### Scenario: LDG-L0-65-015 behaviour
- **GIVEN** the situation described by record LDG-L0-65-015
- **WHEN** the situation arises in the data model
- **THEN** Reading the second street line of an address is done inside a transaction.

### Requirement: run reading the Address first street line (LDG-L0-65-016)
ID: SWHJ9-R-1780
Recovered from: LDG-L0-65-016
The system SHALL run reading the Address first street line within a transaction.

#### Scenario: LDG-L0-65-016 behaviour
- **GIVEN** the situation described by record LDG-L0-65-016
- **WHEN** the situation arises in the data model
- **THEN** Reading the first street line of an address is done inside a transaction.

### Requirement: run setting the Address country within a (LDG-L0-65-017)
ID: SWHJ9-R-1781
Recovered from: LDG-L0-65-017
The system SHALL run setting the Address country within a transaction.

#### Scenario: LDG-L0-65-017 behaviour
- **GIVEN** the situation described by record LDG-L0-65-017
- **WHEN** the situation arises in the data model
- **THEN** Changing the country of an address is done inside a transaction.

### Requirement: run reading the Address state within a (LDG-L0-65-018)
ID: SWHJ9-R-1782
Recovered from: LDG-L0-65-018
The system SHALL run reading the Address state within a transaction.

#### Scenario: LDG-L0-65-018 behaviour
- **GIVEN** the situation described by record LDG-L0-65-018
- **WHEN** the situation arises in the data model
- **THEN** Reading the state of an address is done inside a transaction.

### Requirement: run setting the Address city within a (LDG-L0-65-019)
ID: SWHJ9-R-1783
Recovered from: LDG-L0-65-019
The system SHALL run setting the Address city within a transaction.

#### Scenario: LDG-L0-65-019 behaviour
- **GIVEN** the situation described by record LDG-L0-65-019
- **WHEN** the situation arises in the data model
- **THEN** Changing the city of an address is done inside a transaction.

### Requirement: persist Customer as a container-managed entity keyed (LDG-L0-68-001)
ID: SWHJ9-R-0534
Recovered from: LDG-L0-68-001
The system SHALL persist Customer as a container-managed entity keyed by the `userId` string, non-reentrant, with abstract schema `Customer`. The system SHALL have every entity run with the caller's identity (`use-caller-identity`).

#### Scenario: LDG-L0-68-001 behaviour
- **GIVEN** the situation described by record LDG-L0-68-001
- **WHEN** the situation arises in the data model
- **THEN** A customer record is stored by the container and identified by its user ID. All entities act under the identity of the caller.

### Requirement: link each Customer to a local Profile (LDG-L0-68-002)
ID: SWHJ9-R-1784
Recovered from: LDG-L0-68-002
The system SHALL link each Customer to a local Profile entity and a local Account entity.

#### Scenario: LDG-L0-68-002 behaviour
- **GIVEN** the situation described by record LDG-L0-68-002
- **WHEN** the situation arises in the data model
- **THEN** A customer is linked to its profile and its account.

### Requirement: return all Customer entities when the find-all-customers (LDG-L0-68-003)
ID: SWHJ9-R-1785
Recovered from: LDG-L0-68-003
The system SHALL return all Customer entities when the find-all-customers query is called.

#### Scenario: LDG-L0-68-003 behaviour
- **GIVEN** the situation described by record LDG-L0-68-003
- **WHEN** the situation arises in the data model
- **THEN** Looking up all customers returns every customer.

### Requirement: persist Profile as a container-managed entity with (LDG-L0-68-004)
ID: SWHJ9-R-0535
Recovered from: LDG-L0-68-004
The system SHALL persist Profile as a container-managed entity with fields `preferredLanguage`, `myListPreference`, `favoriteCategory` and `bannerPreference`. The system SHALL declare Profile, CreditCard, ContactInfo, Address and Account as container-managed, non-reentrant, CMP 2.x entities with primary key class `java.lang.Object`.

#### Scenario: LDG-L0-68-004 behaviour
- **GIVEN** the situation described by record LDG-L0-68-004
- **WHEN** the situation arises in the data model
- **THEN** A profile stores language, list, favorite category and banner preferences. The profile, credit card, contact info, address and account records are all container-stored with a generic key.

### Requirement: persist CreditCard as a container-managed entity with (LDG-L0-68-005)
ID: SWHJ9-R-0120
Recovered from: LDG-L0-68-005
The system SHALL persist CreditCard as a container-managed entity with fields `cardType`, `expiryDate` and `cardNumber`.

#### Scenario: LDG-L0-68-005 behaviour
- **GIVEN** the situation described by record LDG-L0-68-005
- **WHEN** the situation arises in the data model
- **THEN** A credit card stores card type, expiry date and card number.

### Requirement: persist ContactInfo as a container-managed entity with (LDG-L0-68-006)
ID: SWHJ9-R-0121
Recovered from: LDG-L0-68-006
The system SHALL persist ContactInfo as a container-managed entity with fields `familyName`, `telephone`, `givenName` and `email`, and a local reference to Address.

#### Scenario: LDG-L0-68-006 behaviour
- **GIVEN** the situation described by record LDG-L0-68-006
- **WHEN** the situation arises in the data model
- **THEN** Contact info stores family name, telephone, given name and email, and links to an address.

### Requirement: persist Address as a container-managed entity with (LDG-L0-68-007)
ID: SWHJ9-R-0122
Recovered from: LDG-L0-68-007
The system SHALL persist Address as a container-managed entity with fields `zipCode`, `state`, `streetName2`, `streetName1`, `country` and `city`.

#### Scenario: LDG-L0-68-007 behaviour
- **GIVEN** the situation described by record LDG-L0-68-007
- **WHEN** the situation arises in the data model
- **THEN** An address stores zip code, state, two street lines, country and city.

### Requirement: persist Account as a container-managed entity with (LDG-L0-68-008)
ID: SWHJ9-R-1786
Recovered from: LDG-L0-68-008
The system SHALL persist Account as a container-managed entity with field `status` and local references to CreditCard and ContactInfo.

#### Scenario: LDG-L0-68-008 behaviour
- **GIVEN** the situation described by record LDG-L0-68-008
- **WHEN** the situation arises in the data model
- **THEN** An account has a status and links to a credit card and contact info.

### Requirement: relate Customer one-to-one with Account through account (LDG-L0-68-009)
ID: SWHJ9-R-2986
Recovered from: LDG-L0-68-009
The system SHALL relate Customer one-to-one with Account through `account` on the Customer side. GIVEN a Customer is deleted, THEN the system SHALL also delete its Account. The relation SHALL be unidirectional, with no relation field on the Account side. All five relations SHALL have an empty relation name and a relation field on one side only.

#### Scenario: LDG-L0-68-009 behaviour
- **GIVEN** the situation described by record LDG-L0-68-009
- **WHEN** the situation arises in the data model
- **THEN** Each customer has one account, and deleting the customer deletes the account. The link is one-way. None of the five relations has a name.

### Requirement: relate ContactInfo one-to-one with Address through address (LDG-L0-68-010)
ID: SWHJ9-R-1787
Recovered from: LDG-L0-68-010
The system SHALL relate ContactInfo one-to-one with Address through `address`. GIVEN a ContactInfo is deleted, THEN the system SHALL delete its Address.

#### Scenario: LDG-L0-68-010 behaviour
- **GIVEN** the situation described by record LDG-L0-68-010
- **WHEN** the situation arises in the data model
- **THEN** Contact info has one address; deleting the contact info deletes the address.

### Requirement: relate Customer one-to-one with Profile through profile (LDG-L0-68-011)
ID: SWHJ9-R-1788
Recovered from: LDG-L0-68-011
The system SHALL relate Customer one-to-one with Profile through `profile`. GIVEN a Customer is deleted, THEN the system SHALL delete its Profile.

#### Scenario: LDG-L0-68-011 behaviour
- **GIVEN** the situation described by record LDG-L0-68-011
- **WHEN** the situation arises in the data model
- **THEN** A customer has one profile; deleting the customer deletes the profile.

### Requirement: relate Account one-to-one with ContactInfo through contactInfo (LDG-L0-68-012)
ID: SWHJ9-R-1789
Recovered from: LDG-L0-68-012
The system SHALL relate Account one-to-one with ContactInfo through `contactInfo`. GIVEN an Account is deleted, THEN the system SHALL delete its ContactInfo.

#### Scenario: LDG-L0-68-012 behaviour
- **GIVEN** the situation described by record LDG-L0-68-012
- **WHEN** the situation arises in the data model
- **THEN** An account has one contact info; deleting the account deletes it.

### Requirement: relate Account one-to-one with CreditCard through creditCard (LDG-L0-68-013)
ID: SWHJ9-R-1790
Recovered from: LDG-L0-68-013
The system SHALL relate Account one-to-one with CreditCard through `creditCard`. GIVEN an Account is deleted, THEN the system SHALL delete its CreditCard.

#### Scenario: LDG-L0-68-013 behaviour
- **GIVEN** the situation described by record LDG-L0-68-013
- **WHEN** the situation arises in the data model
- **THEN** An account has one credit card; deleting the account deletes it.

### Requirement: run setting the address on contact info (LDG-L0-71-001)
ID: SWHJ9-R-1791
Recovered from: LDG-L0-71-001
The system SHALL run setting the address on contact info within a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-71-001 behaviour
- **GIVEN** the situation described by record LDG-L0-71-001
- **WHEN** the situation arises in the data model
- **THEN** Setting the address on contact info always happens inside a transaction.

### Requirement: run removal of contact info within a (LDG-L0-71-002)
ID: SWHJ9-R-1792
Recovered from: LDG-L0-71-002
The system SHALL run removal of contact info within a transaction.

#### Scenario: LDG-L0-71-002 behaviour
- **GIVEN** the situation described by record LDG-L0-71-002
- **WHEN** the situation arises in the data model
- **THEN** Removing contact info always happens inside a transaction.

### Requirement: run reading the address of contact info (LDG-L0-71-003)
ID: SWHJ9-R-1793
Recovered from: LDG-L0-71-003
The system SHALL run reading the address of contact info within a transaction.

#### Scenario: LDG-L0-71-003 behaviour
- **GIVEN** the situation described by record LDG-L0-71-003
- **WHEN** the situation arises in the data model
- **THEN** Reading the address of contact info happens inside a transaction.

### Requirement: run setting the given name on contact (LDG-L0-71-004)
ID: SWHJ9-R-1794
Recovered from: LDG-L0-71-004
The system SHALL run setting the given name on contact info within a transaction.

#### Scenario: LDG-L0-71-004 behaviour
- **GIVEN** the situation described by record LDG-L0-71-004
- **WHEN** the situation arises in the data model
- **THEN** Setting the given name happens inside a transaction.

### Requirement: run reading contact info data within a (LDG-L0-71-005)
ID: SWHJ9-R-1795
Recovered from: LDG-L0-71-005
The system SHALL run reading contact info data within a transaction.

#### Scenario: LDG-L0-71-005 behaviour
- **GIVEN** the situation described by record LDG-L0-71-005
- **WHEN** the situation arises in the data model
- **THEN** Reading contact info data happens inside a transaction.

### Requirement: run creation of contact info from four (LDG-L0-71-006)
ID: SWHJ9-R-1796
Recovered from: LDG-L0-71-006
The system SHALL run creation of contact info from four strings and an address within a transaction.

#### Scenario: LDG-L0-71-006 behaviour
- **GIVEN** the situation described by record LDG-L0-71-006
- **WHEN** the situation arises in the data model
- **THEN** Creating contact info from four text values and an address happens inside a transaction.

### Requirement: run no-argument creation of contact info within (LDG-L0-71-007)
ID: SWHJ9-R-1797
Recovered from: LDG-L0-71-007
The system SHALL run no-argument creation of contact info within a transaction.

#### Scenario: LDG-L0-71-007 behaviour
- **GIVEN** the situation described by record LDG-L0-71-007
- **WHEN** the situation arises in the data model
- **THEN** Creating empty contact info happens inside a transaction.

### Requirement: run reading an address country within a (LDG-L0-71-008)
ID: SWHJ9-R-1798
Recovered from: LDG-L0-71-008
The system SHALL run reading an address country within a transaction.

#### Scenario: LDG-L0-71-008 behaviour
- **GIVEN** the situation described by record LDG-L0-71-008
- **WHEN** the situation arises in the data model
- **THEN** Reading an address country happens inside a transaction.

### Requirement: run setting address street name 2 within (LDG-L0-71-009)
ID: SWHJ9-R-1799
Recovered from: LDG-L0-71-009
The system SHALL run setting address street name 2 within a transaction.

#### Scenario: LDG-L0-71-009 behaviour
- **GIVEN** the situation described by record LDG-L0-71-009
- **WHEN** the situation arises in the data model
- **THEN** Setting street name 2 happens inside a transaction.

### Requirement: run setting address street name 1 within (LDG-L0-71-010)
ID: SWHJ9-R-1800
Recovered from: LDG-L0-71-010
The system SHALL run setting address street name 1 within a transaction.

#### Scenario: LDG-L0-71-010 behaviour
- **GIVEN** the situation described by record LDG-L0-71-010
- **WHEN** the situation arises in the data model
- **THEN** Setting street name 1 happens inside a transaction.

### Requirement: run reading an address zip code within (LDG-L0-71-011)
ID: SWHJ9-R-1801
Recovered from: LDG-L0-71-011
The system SHALL run reading an address zip code within a transaction.

#### Scenario: LDG-L0-71-011 behaviour
- **GIVEN** the situation described by record LDG-L0-71-011
- **WHEN** the situation arises in the data model
- **THEN** Reading the zip code happens inside a transaction.

### Requirement: run setting an address state within a (LDG-L0-71-012)
ID: SWHJ9-R-1802
Recovered from: LDG-L0-71-012
The system SHALL run setting an address state within a transaction.

#### Scenario: LDG-L0-71-012 behaviour
- **GIVEN** the situation described by record LDG-L0-71-012
- **WHEN** the situation arises in the data model
- **THEN** Setting the state happens inside a transaction.

### Requirement: run reading an address city within a (LDG-L0-71-013)
ID: SWHJ9-R-1803
Recovered from: LDG-L0-71-013
The system SHALL run reading an address city within a transaction.

#### Scenario: LDG-L0-71-013 behaviour
- **GIVEN** the situation described by record LDG-L0-71-013
- **WHEN** the situation arises in the data model
- **THEN** Reading the city happens inside a transaction.

### Requirement: run removal of an address within a (LDG-L0-71-014)
ID: SWHJ9-R-1804
Recovered from: LDG-L0-71-014
The system SHALL run removal of an address within a transaction.

#### Scenario: LDG-L0-71-014 behaviour
- **GIVEN** the situation described by record LDG-L0-71-014
- **WHEN** the situation arises in the data model
- **THEN** Removing an address happens inside a transaction.

### Requirement: run setting an address zip code within (LDG-L0-71-015)
ID: SWHJ9-R-1805
Recovered from: LDG-L0-71-015
The system SHALL run setting an address zip code within a transaction.

#### Scenario: LDG-L0-71-015 behaviour
- **GIVEN** the situation described by record LDG-L0-71-015
- **WHEN** the situation arises in the data model
- **THEN** Setting the zip code happens inside a transaction.

### Requirement: run reading address street name 2 within (LDG-L0-71-016)
ID: SWHJ9-R-1806
Recovered from: LDG-L0-71-016
The system SHALL run reading address street name 2 within a transaction.

#### Scenario: LDG-L0-71-016 behaviour
- **GIVEN** the situation described by record LDG-L0-71-016
- **WHEN** the situation arises in the data model
- **THEN** Reading street name 2 happens inside a transaction.

### Requirement: run reading address street name 1 within (LDG-L0-71-017)
ID: SWHJ9-R-1807
Recovered from: LDG-L0-71-017
The system SHALL run reading address street name 1 within a transaction.

#### Scenario: LDG-L0-71-017 behaviour
- **GIVEN** the situation described by record LDG-L0-71-017
- **WHEN** the situation arises in the data model
- **THEN** Reading street name 1 happens inside a transaction.

### Requirement: run setting an address country within a (LDG-L0-71-018)
ID: SWHJ9-R-1808
Recovered from: LDG-L0-71-018
The system SHALL run setting an address country within a transaction.

#### Scenario: LDG-L0-71-018 behaviour
- **GIVEN** the situation described by record LDG-L0-71-018
- **WHEN** the situation arises in the data model
- **THEN** Setting the country happens inside a transaction.

### Requirement: run reading an address state within a (LDG-L0-71-019)
ID: SWHJ9-R-1809
Recovered from: LDG-L0-71-019
The system SHALL run reading an address state within a transaction.

#### Scenario: LDG-L0-71-019 behaviour
- **GIVEN** the situation described by record LDG-L0-71-019
- **WHEN** the situation arises in the data model
- **THEN** Reading the state happens inside a transaction.

### Requirement: run setting an address city within a (LDG-L0-71-020)
ID: SWHJ9-R-1810
Recovered from: LDG-L0-71-020
The system SHALL run setting an address city within a transaction.

#### Scenario: LDG-L0-71-020 behaviour
- **GIVEN** the situation described by record LDG-L0-71-020
- **WHEN** the situation arises in the data model
- **THEN** Setting the city happens inside a transaction.

### Requirement: run reading address data within a transaction (LDG-L0-71-021)
ID: SWHJ9-R-1811
Recovered from: LDG-L0-71-021
The system SHALL run reading address data within a transaction.

#### Scenario: LDG-L0-71-021 behaviour
- **GIVEN** the situation described by record LDG-L0-71-021
- **WHEN** the situation arises in the data model
- **THEN** Reading address data happens inside a transaction.

### Requirement: run creation of an address from six (LDG-L0-71-022)
ID: SWHJ9-R-1812
Recovered from: LDG-L0-71-022
The system SHALL run creation of an address from six strings within a transaction.

#### Scenario: LDG-L0-71-022 behaviour
- **GIVEN** the situation described by record LDG-L0-71-022
- **WHEN** the situation arises in the data model
- **THEN** Creating an address from six text values happens inside a transaction.

### Requirement: run no-argument creation of an address within (LDG-L0-71-023)
ID: SWHJ9-R-1813
Recovered from: LDG-L0-71-023
The system SHALL run no-argument creation of an address within a transaction.

#### Scenario: LDG-L0-71-023 behaviour
- **GIVEN** the situation described by record LDG-L0-71-023
- **WHEN** the situation arises in the data model
- **THEN** Creating an empty address happens inside a transaction.

### Requirement: run finding an address by primary key (LDG-L0-71-024)
ID: SWHJ9-R-1814
Recovered from: LDG-L0-71-024
The system SHALL run finding an address by primary key within a transaction.

#### Scenario: LDG-L0-71-024 behaviour
- **GIVEN** the situation described by record LDG-L0-71-024
- **WHEN** the situation arises in the data model
- **THEN** Looking up an address by key happens inside a transaction.

### Requirement: default the request target encoding to ASCII (LDG-L0-72-003)
ID: SWHJ9-R-1815
Recovered from: LDG-L0-72-003
The system SHALL default the request target encoding to `ASCII` before the filter is initialised.

#### Scenario: LDG-L0-72-003 behaviour
- **GIVEN** the situation described by record LDG-L0-72-003
- **WHEN** the situation arises in the data model
- **THEN** Before setup, the character encoding used for requests is ASCII.

### Requirement: set the target encoding on filter initialisation (LDG-L0-72-004)
ID: SWHJ9-R-0536
Recovered from: LDG-L0-72-004
The system SHALL set the target encoding on filter initialisation from the init parameter `encoding`, overriding the default. GIVEN no `encoding` init parameter WHEN the filter is initialised THEN the target encoding SHALL become null, and the request filter SHALL set the request character encoding to null with no null check or fallback to `ASCII`.

#### Scenario: LDG-L0-72-004 behaviour
- **GIVEN** the situation described by record LDG-L0-72-004
- **WHEN** the situation arises in the data model
- **THEN** The encoding comes from the configured setting. If it is missing, the encoding becomes empty and the ASCII default is not used.

### Requirement: clear the filter configuration and the target (LDG-L0-72-005)
ID: SWHJ9-R-1816
Recovered from: LDG-L0-72-005
The system SHALL clear the filter configuration and the target encoding to null when the filter is destroyed.

#### Scenario: LDG-L0-72-005 behaviour
- **GIVEN** the situation described by record LDG-L0-72-005
- **WHEN** the situation arises in the data model
- **THEN** On shutdown the filter's settings and encoding are cleared.

### Requirement: for every request, set the request character (LDG-L0-72-006)
ID: SWHJ9-R-2987
Recovered from: LDG-L0-72-006
The system SHALL, for every request, set the request character encoding to the target encoding and then pass the request and response unchanged to the next filter in the chain. GIVEN a non-HTTP request WHEN it is filtered THEN the system SHALL fail with a ClassCastException, because the request is cast to an HTTP request without a type check.

#### Scenario: LDG-L0-72-006 behaviour
- **GIVEN** the situation described by record LDG-L0-72-006
- **WHEN** the situation arises in the data model
- **THEN** Every request gets the configured encoding and is then passed on. A non-web request causes a failure.

### Requirement: hold line items as a container-managed persistence (LDG-L0-72-007)
ID: SWHJ9-R-2964
Recovered from: LDG-L0-72-007
The system SHALL hold line items as a container-managed persistence (2.x) entity with abstract schema `LineItem`, non-reentrant, using the caller identity, with the primary key class declared as `java.lang.Object`.

#### Scenario: LDG-L0-72-007 behaviour
- **GIVEN** the situation described by record LDG-L0-72-007
- **WHEN** the situation arises in the data model
- **THEN** Line items are stored by the container, not reentrant, using the caller's identity. The primary key type is a generic object.

### Requirement: persist the line item field category id (LDG-L0-72-008)
ID: SWHJ9-R-0123
Recovered from: LDG-L0-72-008
The system SHALL persist the line item field category id.

#### Scenario: LDG-L0-72-008 behaviour
- **GIVEN** the situation described by record LDG-L0-72-008
- **WHEN** the situation arises in the data model
- **THEN** A line item stores its category id.

### Requirement: persist the line item field product id (LDG-L0-72-009)
ID: SWHJ9-R-0124
Recovered from: LDG-L0-72-009
The system SHALL persist the line item field product id.

#### Scenario: LDG-L0-72-009 behaviour
- **GIVEN** the situation described by record LDG-L0-72-009
- **WHEN** the situation arises in the data model
- **THEN** A line item stores its product id.

### Requirement: persist the line item field item id (LDG-L0-72-010)
ID: SWHJ9-R-0125
Recovered from: LDG-L0-72-010
The system SHALL persist the line item field item id.

#### Scenario: LDG-L0-72-010 behaviour
- **GIVEN** the situation described by record LDG-L0-72-010
- **WHEN** the situation arises in the data model
- **THEN** A line item stores its item id.

### Requirement: persist the line item field line number (LDG-L0-72-011)
ID: SWHJ9-R-0126
Recovered from: LDG-L0-72-011
The system SHALL persist the line item field line number.

#### Scenario: LDG-L0-72-011 behaviour
- **GIVEN** the situation described by record LDG-L0-72-011
- **WHEN** the situation arises in the data model
- **THEN** A line item stores its line number.

### Requirement: persist the line item field quantity (LDG-L0-72-012)
ID: SWHJ9-R-0127
Recovered from: LDG-L0-72-012
The system SHALL persist the line item field quantity.

#### Scenario: LDG-L0-72-012 behaviour
- **GIVEN** the situation described by record LDG-L0-72-012
- **WHEN** the situation arises in the data model
- **THEN** A line item stores its quantity.

### Requirement: persist the line item field unit price (LDG-L0-72-013)
ID: SWHJ9-R-0128
Recovered from: LDG-L0-72-013
The system SHALL persist the line item field unit price.

#### Scenario: LDG-L0-72-013 behaviour
- **GIVEN** the situation described by record LDG-L0-72-013
- **WHEN** the situation arises in the data model
- **THEN** A line item stores its unit price.

### Requirement: persist the line item field quantity shipped (LDG-L0-72-014)
ID: SWHJ9-R-0129
Recovered from: LDG-L0-72-014
The system SHALL persist the line item field quantity shipped.

#### Scenario: LDG-L0-72-014 behaviour
- **GIVEN** the situation described by record LDG-L0-72-014
- **WHEN** the situation arises in the data model
- **THEN** A line item stores the quantity shipped.

### Requirement: persist a purchase order as a container-managed (LDG-L0-77-001)
ID: SWHJ9-R-1817
Recovered from: LDG-L0-77-001
The system SHALL persist a purchase order as a container-managed entity keyed by a string order identifier, non-reentrant, executing with the caller's identity, and SHALL store for it the fields `poId` (primary key), `poUserId`, `poEmailId`, `poDate`, `poLocale` and `poValue`.

#### Scenario: LDG-L0-77-001 behaviour
- **GIVEN** the situation described by record LDG-L0-77-001
- **WHEN** the situation arises in the data model
- **THEN** A purchase order is stored with an order id (its key), user id, email id, date, locale and value.

### Requirement: link a purchase order to its contact (LDG-L0-77-002)
ID: SWHJ9-R-1818
Recovered from: LDG-L0-77-002
The system SHALL link a purchase order to its contact info, address, credit card and line item records.

#### Scenario: LDG-L0-77-002 behaviour
- **GIVEN** the situation described by record LDG-L0-77-002
- **WHEN** the situation arises in the data model
- **THEN** A purchase order refers to contact info, address, credit card and line items.

### Requirement: the system SHALL return the purchase orders (LDG-L0-77-003)
ID: SWHJ9-R-1819
Recovered from: LDG-L0-77-003
GIVEN two long date values WHEN purchase orders are searched between dates THEN the system SHALL return the purchase orders whose order date is between the two values, inclusive.

#### Scenario: LDG-L0-77-003 behaviour
- **GIVEN** the situation described by record LDG-L0-77-003
- **WHEN** the situation arises in the data model
- **THEN** Finding orders between two dates returns orders dated on or between them.

### Requirement: persist contact info with the fields telephone (LDG-L0-77-004)
ID: SWHJ9-R-0537
Recovered from: LDG-L0-77-004
The system SHALL persist contact info with the fields `telephone`, `familyName`, `email` and `givenName` and a reference to an address. The system SHALL use container-generated keys, not exposed as a field, for contact info, address, credit card and line item entities.

#### Scenario: LDG-L0-77-004 behaviour
- **GIVEN** the situation described by record LDG-L0-77-004
- **WHEN** the situation arises in the data model
- **THEN** Contact info holds telephone, family name, email, given name and an address. Contact info, address, credit card and line item have keys generated by the container.

### Requirement: persist an address with the fields zipCode (LDG-L0-77-005)
ID: SWHJ9-R-1820
Recovered from: LDG-L0-77-005
The system SHALL persist an address with the fields `zipCode`, `streetName2`, `state`, `streetName1`, `city` and `country`.

#### Scenario: LDG-L0-77-005 behaviour
- **GIVEN** the situation described by record LDG-L0-77-005
- **WHEN** the situation arises in the data model
- **THEN** An address holds zip code, two street lines, state, city and country.

### Requirement: persist a credit card with the fields (LDG-L0-77-006)
ID: SWHJ9-R-0130
Recovered from: LDG-L0-77-006
The system SHALL persist a credit card with the fields `expiryDate`, `cardType` and `cardNumber`.

#### Scenario: LDG-L0-77-006 behaviour
- **GIVEN** the situation described by record LDG-L0-77-006
- **WHEN** the situation arises in the data model
- **THEN** A credit card holds expiry date, type and number.

### Requirement: persist a line item with the fields (LDG-L0-77-007)
ID: SWHJ9-R-0131
Recovered from: LDG-L0-77-007
The system SHALL persist a line item with the fields `categoryId`, `productId`, `itemId`, `lineNumber`, `quantity`, `unitPrice` and `quantityShipped`.

#### Scenario: LDG-L0-77-007 behaviour
- **GIVEN** the situation described by record LDG-L0-77-007
- **WHEN** the situation arises in the data model
- **THEN** A line item holds category, product, item, line number, quantity, unit price and quantity shipped.

### Requirement: give each purchase order exactly one contact (LDG-L0-77-008)
ID: SWHJ9-R-0538
Recovered from: LDG-L0-77-008
The system SHALL give each purchase order exactly one contact info, one-to-one and unidirectional. GIVEN a purchase order is deleted WHEN its contact info is removed by cascade THEN the system SHALL also delete the contact info and, through the address cascade, its address.

#### Scenario: LDG-L0-77-008 behaviour
- **GIVEN** the situation described by record LDG-L0-77-008
- **WHEN** the situation arises in the data model
- **THEN** Each order has one contact info. Deleting an order deletes its contact info and its address.

### Requirement: give each contact info exactly one address (LDG-L0-77-009)
ID: SWHJ9-R-0539
Recovered from: LDG-L0-77-009
The system SHALL give each contact info exactly one address, one-to-one and unidirectional, reachable only from the contact info side, with deletion of the contact info cascading to the address.

#### Scenario: LDG-L0-77-009 behaviour
- **GIVEN** the situation described by record LDG-L0-77-009
- **WHEN** the situation arises in the data model
- **THEN** Each contact info has one address. It is reachable only from the contact info, and deleting it deletes the address.

### Requirement: give each purchase order exactly one credit (LDG-L0-77-010)
ID: SWHJ9-R-0132
Recovered from: LDG-L0-77-010
The system SHALL give each purchase order exactly one credit card, one-to-one and unidirectional, with deletion cascading to the credit card.

#### Scenario: LDG-L0-77-010 behaviour
- **GIVEN** the situation described by record LDG-L0-77-010
- **WHEN** the situation arises in the data model
- **THEN** Each order has one credit card, deleted with the order.

### Requirement: relate one purchase order to many line (LDG-L0-78-001)
ID: SWHJ9-R-1821
Recovered from: LDG-L0-78-001
The system SHALL relate one purchase order to many line items through a one-way collection of line items, with no reference from the line item back to the purchase order. GIVEN a purchase order is deleted, WHEN the delete occurs, THEN the system SHALL delete its line items too (`cascade-delete`).

#### Scenario: LDG-L0-78-001 behaviour
- **GIVEN** the situation described by record LDG-L0-78-001
- **WHEN** the situation arises in the data model
- **THEN** A purchase order owns many line items. Line items do not point back to the order. Deleting an order deletes its line items.

### Requirement: run the contact info address read inside (LDG-L0-79-001)
ID: SWHJ9-R-1822
Recovered from: LDG-L0-79-001
The system SHALL run the contact info address read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-001 behaviour
- **GIVEN** the situation described by record LDG-L0-79-001
- **WHEN** the situation arises in the data model
- **THEN** Reading a contact's address is done within a transaction.

### Requirement: run the contact info given-name update inside (LDG-L0-79-002)
ID: SWHJ9-R-1823
Recovered from: LDG-L0-79-002
The system SHALL run the contact info given-name update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-002 behaviour
- **GIVEN** the situation described by record LDG-L0-79-002
- **WHEN** the situation arises in the data model
- **THEN** Setting a contact's given name is done within a transaction.

### Requirement: run the contact info data retrieval inside (LDG-L0-79-003)
ID: SWHJ9-R-1824
Recovered from: LDG-L0-79-003
The system SHALL run the contact info data retrieval inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-003 behaviour
- **GIVEN** the situation described by record LDG-L0-79-003
- **WHEN** the situation arises in the data model
- **THEN** Retrieving contact data is done within a transaction.

### Requirement: run contact info creation from four strings (LDG-L0-79-004)
ID: SWHJ9-R-1825
Recovered from: LDG-L0-79-004
The system SHALL run contact info creation from four strings and an address inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-004 behaviour
- **GIVEN** the situation described by record LDG-L0-79-004
- **WHEN** the situation arises in the data model
- **THEN** Creating a contact from four strings and an address is done within a transaction.

### Requirement: run no-argument contact info creation inside a (LDG-L0-79-005)
ID: SWHJ9-R-1826
Recovered from: LDG-L0-79-005
The system SHALL run no-argument contact info creation inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-005 behaviour
- **GIVEN** the situation described by record LDG-L0-79-005
- **WHEN** the situation arises in the data model
- **THEN** Creating an empty contact is done within a transaction.

### Requirement: run the address country read inside a (LDG-L0-79-006)
ID: SWHJ9-R-1827
Recovered from: LDG-L0-79-006
The system SHALL run the address country read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-006 behaviour
- **GIVEN** the situation described by record LDG-L0-79-006
- **WHEN** the situation arises in the data model
- **THEN** Reading an address country is done within a transaction.

### Requirement: run the address street name 2 update (LDG-L0-79-007)
ID: SWHJ9-R-1828
Recovered from: LDG-L0-79-007
The system SHALL run the address street name 2 update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-007 behaviour
- **GIVEN** the situation described by record LDG-L0-79-007
- **WHEN** the situation arises in the data model
- **THEN** Setting address street name 2 is done within a transaction.

### Requirement: run the address street name 1 update (LDG-L0-79-008)
ID: SWHJ9-R-1829
Recovered from: LDG-L0-79-008
The system SHALL run the address street name 1 update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-008 behaviour
- **GIVEN** the situation described by record LDG-L0-79-008
- **WHEN** the situation arises in the data model
- **THEN** Setting address street name 1 is done within a transaction.

### Requirement: run the address zip code read inside (LDG-L0-79-009)
ID: SWHJ9-R-1830
Recovered from: LDG-L0-79-009
The system SHALL run the address zip code read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-009 behaviour
- **GIVEN** the situation described by record LDG-L0-79-009
- **WHEN** the situation arises in the data model
- **THEN** Reading an address zip code is done within a transaction.

### Requirement: run the address state update inside a (LDG-L0-79-010)
ID: SWHJ9-R-1831
Recovered from: LDG-L0-79-010
The system SHALL run the address state update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-010 behaviour
- **GIVEN** the situation described by record LDG-L0-79-010
- **WHEN** the situation arises in the data model
- **THEN** Setting an address state is done within a transaction.

### Requirement: run the address city read inside a (LDG-L0-79-011)
ID: SWHJ9-R-1832
Recovered from: LDG-L0-79-011
The system SHALL run the address city read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-011 behaviour
- **GIVEN** the situation described by record LDG-L0-79-011
- **WHEN** the situation arises in the data model
- **THEN** Reading an address city is done within a transaction.

### Requirement: run address removal inside a transaction, joining (LDG-L0-79-012)
ID: SWHJ9-R-1833
Recovered from: LDG-L0-79-012
The system SHALL run address removal inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-012 behaviour
- **GIVEN** the situation described by record LDG-L0-79-012
- **WHEN** the situation arises in the data model
- **THEN** Removing an address is done within a transaction.

### Requirement: run the address zip code update inside (LDG-L0-79-013)
ID: SWHJ9-R-1834
Recovered from: LDG-L0-79-013
The system SHALL run the address zip code update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-013 behaviour
- **GIVEN** the situation described by record LDG-L0-79-013
- **WHEN** the situation arises in the data model
- **THEN** Setting an address zip code is done within a transaction.

### Requirement: run the address street name 2 read (LDG-L0-79-014)
ID: SWHJ9-R-1835
Recovered from: LDG-L0-79-014
The system SHALL run the address street name 2 read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-014 behaviour
- **GIVEN** the situation described by record LDG-L0-79-014
- **WHEN** the situation arises in the data model
- **THEN** Reading address street name 2 is done within a transaction.

### Requirement: run the address street name 1 read (LDG-L0-79-015)
ID: SWHJ9-R-1836
Recovered from: LDG-L0-79-015
The system SHALL run the address street name 1 read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-015 behaviour
- **GIVEN** the situation described by record LDG-L0-79-015
- **WHEN** the situation arises in the data model
- **THEN** Reading address street name 1 is done within a transaction.

### Requirement: run the address country update inside a (LDG-L0-79-016)
ID: SWHJ9-R-1837
Recovered from: LDG-L0-79-016
The system SHALL run the address country update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-016 behaviour
- **GIVEN** the situation described by record LDG-L0-79-016
- **WHEN** the situation arises in the data model
- **THEN** Setting an address country is done within a transaction.

### Requirement: run the address state read inside a (LDG-L0-79-017)
ID: SWHJ9-R-1838
Recovered from: LDG-L0-79-017
The system SHALL run the address state read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-017 behaviour
- **GIVEN** the situation described by record LDG-L0-79-017
- **WHEN** the situation arises in the data model
- **THEN** Reading an address state is done within a transaction.

### Requirement: run the address city update inside a (LDG-L0-79-018)
ID: SWHJ9-R-1839
Recovered from: LDG-L0-79-018
The system SHALL run the address city update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-018 behaviour
- **GIVEN** the situation described by record LDG-L0-79-018
- **WHEN** the situation arises in the data model
- **THEN** Setting an address city is done within a transaction.

### Requirement: run address data retrieval inside a transaction (LDG-L0-79-019)
ID: SWHJ9-R-1840
Recovered from: LDG-L0-79-019
The system SHALL run address data retrieval inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-019 behaviour
- **GIVEN** the situation described by record LDG-L0-79-019
- **WHEN** the situation arises in the data model
- **THEN** Retrieving address data is done within a transaction.

### Requirement: run address creation from six strings inside (LDG-L0-79-020)
ID: SWHJ9-R-1841
Recovered from: LDG-L0-79-020
The system SHALL run address creation from six strings inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-020 behaviour
- **GIVEN** the situation described by record LDG-L0-79-020
- **WHEN** the situation arises in the data model
- **THEN** Creating an address from six strings is done within a transaction.

### Requirement: run no-argument address creation inside a transaction (LDG-L0-79-021)
ID: SWHJ9-R-1842
Recovered from: LDG-L0-79-021
The system SHALL run no-argument address creation inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-021 behaviour
- **GIVEN** the situation described by record LDG-L0-79-021
- **WHEN** the situation arises in the data model
- **THEN** Creating an empty address is done within a transaction.

### Requirement: run the address lookup by primary key (LDG-L0-79-022)
ID: SWHJ9-R-1843
Recovered from: LDG-L0-79-022
The system SHALL run the address lookup by primary key inside a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-79-022 behaviour
- **GIVEN** the situation described by record LDG-L0-79-022
- **WHEN** the situation arises in the data model
- **THEN** Finding an address by key is done within a transaction.

### Requirement: run reading a credit card's number within (LDG-L0-80-001)
ID: SWHJ9-R-1844
Recovered from: LDG-L0-80-001
The system SHALL run reading a credit card's number within a transaction, joining the caller's transaction or starting one.

#### Scenario: LDG-L0-80-001 behaviour
- **GIVEN** the situation described by record LDG-L0-80-001
- **WHEN** the situation arises in the data model
- **THEN** Reading a credit card number always happens inside a transaction.

### Requirement: run setting a credit card's number within (LDG-L0-80-002)
ID: SWHJ9-R-1845
Recovered from: LDG-L0-80-002
The system SHALL run setting a credit card's number within a transaction.

#### Scenario: LDG-L0-80-002 behaviour
- **GIVEN** the situation described by record LDG-L0-80-002
- **WHEN** the situation arises in the data model
- **THEN** Changing a credit card number always happens inside a transaction.

### Requirement: run reading a credit card's type within (LDG-L0-80-003)
ID: SWHJ9-R-1846
Recovered from: LDG-L0-80-003
The system SHALL run reading a credit card's type within a transaction.

#### Scenario: LDG-L0-80-003 behaviour
- **GIVEN** the situation described by record LDG-L0-80-003
- **WHEN** the situation arises in the data model
- **THEN** Reading a credit card type happens inside a transaction.

### Requirement: run reading a credit card's data within (LDG-L0-80-004)
ID: SWHJ9-R-1847
Recovered from: LDG-L0-80-004
The system SHALL run reading a credit card's data within a transaction.

#### Scenario: LDG-L0-80-004 behaviour
- **GIVEN** the situation described by record LDG-L0-80-004
- **WHEN** the situation arises in the data model
- **THEN** Reading credit card data happens inside a transaction.

### Requirement: run reading a line item's category id (LDG-L0-80-005)
ID: SWHJ9-R-1848
Recovered from: LDG-L0-80-005
The system SHALL run reading a line item's category id within a transaction.

#### Scenario: LDG-L0-80-005 behaviour
- **GIVEN** the situation described by record LDG-L0-80-005
- **WHEN** the situation arises in the data model
- **THEN** Reading a line item category id happens inside a transaction.

### Requirement: run reading a line item's product id (LDG-L0-80-006)
ID: SWHJ9-R-1849
Recovered from: LDG-L0-80-006
The system SHALL run reading a line item's product id within a transaction.

#### Scenario: LDG-L0-80-006 behaviour
- **GIVEN** the situation described by record LDG-L0-80-006
- **WHEN** the situation arises in the data model
- **THEN** Reading a line item product id happens inside a transaction.

### Requirement: run reading a line item's item id (LDG-L0-80-007)
ID: SWHJ9-R-1850
Recovered from: LDG-L0-80-007
The system SHALL run reading a line item's item id within a transaction.

#### Scenario: LDG-L0-80-007 behaviour
- **GIVEN** the situation described by record LDG-L0-80-007
- **WHEN** the situation arises in the data model
- **THEN** Reading a line item item id happens inside a transaction.

### Requirement: run reading a line item's line number (LDG-L0-80-008)
ID: SWHJ9-R-1851
Recovered from: LDG-L0-80-008
The system SHALL run reading a line item's line number within a transaction.

#### Scenario: LDG-L0-80-008 behaviour
- **GIVEN** the situation described by record LDG-L0-80-008
- **WHEN** the situation arises in the data model
- **THEN** Reading a line number happens inside a transaction.

### Requirement: run reading a line item's quantity within (LDG-L0-80-009)
ID: SWHJ9-R-1852
Recovered from: LDG-L0-80-009
The system SHALL run reading a line item's quantity within a transaction.

#### Scenario: LDG-L0-80-009 behaviour
- **GIVEN** the situation described by record LDG-L0-80-009
- **WHEN** the situation arises in the data model
- **THEN** Reading a line item quantity happens inside a transaction.

### Requirement: run reading a line item's unit price (LDG-L0-80-010)
ID: SWHJ9-R-0133
Recovered from: LDG-L0-80-010
The system SHALL run reading a line item's unit price within a transaction.

#### Scenario: LDG-L0-80-010 behaviour
- **GIVEN** the situation described by record LDG-L0-80-010
- **WHEN** the situation arises in the data model
- **THEN** Reading a line item unit price happens inside a transaction.

### Requirement: run reading a line item's shipped quantity (LDG-L0-80-011)
ID: SWHJ9-R-1853
Recovered from: LDG-L0-80-011
The system SHALL run reading a line item's shipped quantity within a transaction.

#### Scenario: LDG-L0-80-011 behaviour
- **GIVEN** the situation described by record LDG-L0-80-011
- **WHEN** the situation arises in the data model
- **THEN** Reading the shipped quantity happens inside a transaction.

### Requirement: run setting a line item's shipped quantity (LDG-L0-80-012)
ID: SWHJ9-R-1854
Recovered from: LDG-L0-80-012
The system SHALL run setting a line item's shipped quantity within a transaction.

#### Scenario: LDG-L0-80-012 behaviour
- **GIVEN** the situation described by record LDG-L0-80-012
- **WHEN** the situation arises in the data model
- **THEN** Updating the shipped quantity happens inside a transaction.

### Requirement: run reading a line item's data within (LDG-L0-80-013)
ID: SWHJ9-R-1855
Recovered from: LDG-L0-80-013
The system SHALL run reading a line item's data within a transaction.

#### Scenario: LDG-L0-80-013 behaviour
- **GIVEN** the situation described by record LDG-L0-80-013
- **WHEN** the situation arises in the data model
- **THEN** Reading line item data happens inside a transaction.

### Requirement: run creating a line item from four (LDG-L0-80-014)
ID: SWHJ9-R-1856
Recovered from: LDG-L0-80-014
The system SHALL run creating a line item from four strings, an integer, a float and an integer within a transaction.

#### Scenario: LDG-L0-80-014 behaviour
- **GIVEN** the situation described by record LDG-L0-80-014
- **WHEN** the situation arises in the data model
- **THEN** Creating a line item from raw values happens inside a transaction.

### Requirement: run creating a line item from another (LDG-L0-80-015)
ID: SWHJ9-R-1857
Recovered from: LDG-L0-80-015
The system SHALL run creating a line item from another line item and an integer within a transaction.

#### Scenario: LDG-L0-80-015 behaviour
- **GIVEN** the situation described by record LDG-L0-80-015
- **WHEN** the situation arises in the data model
- **THEN** Creating a line item from an existing line item happens inside a transaction.

### Requirement: run finding a line item by primary (LDG-L0-80-016)
ID: SWHJ9-R-1858
Recovered from: LDG-L0-80-016
The system SHALL run finding a line item by primary key within a transaction.

#### Scenario: LDG-L0-80-016 behaviour
- **GIVEN** the situation described by record LDG-L0-80-016
- **WHEN** the situation arises in the data model
- **THEN** Looking up a line item by key happens inside a transaction.

### Requirement: WHEN a service locator error is created (LDG-L0-80-017)
ID: SWHJ9-R-1859
Recovered from: LDG-L0-80-017
The system SHALL, WHEN a service locator error is created with a message and an exception, set the message and store the wrapped exception.

#### Scenario: LDG-L0-80-017 behaviour
- **GIVEN** the situation described by record LDG-L0-80-017
- **WHEN** the situation arises in the data model
- **THEN** A locator error built from a message and a cause keeps both.

### Requirement: WHEN a service locator error is created (LDG-L0-80-018)
ID: SWHJ9-R-1860
Recovered from: LDG-L0-80-018
The system SHALL, WHEN a service locator error is created with a message only, hold no wrapped exception (null).

#### Scenario: LDG-L0-80-018 behaviour
- **GIVEN** the situation described by record LDG-L0-80-018
- **WHEN** the situation arises in the data model
- **THEN** A locator error built from a message alone has no cause.

### Requirement: WHEN a service locator error is created (LDG-L0-80-019)
ID: SWHJ9-R-1861
Recovered from: LDG-L0-80-019
The system SHALL, WHEN a service locator error is created with an exception only, hold a null message.

#### Scenario: LDG-L0-80-019 behaviour
- **GIVEN** the situation described by record LDG-L0-80-019
- **WHEN** the situation arises in the data model
- **THEN** A locator error built from a cause alone has no message.

### Requirement: GIVEN the wrapped exception is a service (LDG-L0-80-020)
ID: SWHJ9-R-1862
Recovered from: LDG-L0-80-020
The system SHALL, GIVEN the wrapped exception is a service locator error, WHEN the root cause is requested, THEN return the root cause recursively. Otherwise it SHALL return the error itself if there is no wrapped exception, else the wrapped exception.

#### Scenario: LDG-L0-80-020 behaviour
- **GIVEN** the situation described by record LDG-L0-80-020
- **WHEN** the situation arises in the data model
- **THEN** The root cause is found by following nested locator errors; with no cause, the error itself is the root.

### Requirement: GIVEN the wrapped exception is a service (LDG-L0-80-021)
ID: SWHJ9-R-1863
Recovered from: LDG-L0-80-021
The system SHALL, GIVEN the wrapped exception is a service locator error, WHEN the string form is requested, THEN return that wrapped exception's string form. Otherwise it SHALL return the default string form if there is no wrapped exception, else the wrapped exception's string form.

#### Scenario: LDG-L0-80-021 behaviour
- **GIVEN** the situation described by record LDG-L0-80-021
- **WHEN** the situation arises in the data model
- **THEN** The text of a locator error is that of its cause when one exists.

### Requirement: WHEN the wrapped exception of a service (LDG-L0-80-024)
ID: SWHJ9-R-0540
Recovered from: LDG-L0-80-024
The system SHALL, WHEN the wrapped exception of a service locator error is requested, return the directly wrapped exception, or null if none, without recursion.

#### Scenario: LDG-L0-80-024 behaviour
- **GIVEN** the situation described by record LDG-L0-80-024
- **WHEN** the situation arises in the data model
- **THEN** Asking for the cause returns only the direct cause, or nothing.

### Requirement: persist the unique-ID counter as a container-managed (LDG-L0-87-001)
ID: SWHJ9-R-1864
Recovered from: LDG-L0-87-001
The system SHALL persist the unique-ID counter as a container-managed persistence (2.x) entity with abstract schema `Counter`, primary key of type `java.lang.String` held in field `name`, non-reentrant, using caller identity.

#### Scenario: LDG-L0-87-001 behaviour
- **GIVEN** the situation described by record LDG-L0-87-001
- **WHEN** the situation arises in the data model
- **THEN** Counters used for generating unique IDs are stored as persistent entities keyed by a string name; they are not reentrant.

### Requirement: persist a field counter on the Counter (LDG-L0-87-002)
ID: SWHJ9-R-1865
Recovered from: LDG-L0-87-002
The system SHALL persist a field `counter` on the Counter entity.

#### Scenario: LDG-L0-87-002 behaviour
- **GIVEN** the situation described by record LDG-L0-87-002
- **WHEN** the situation arises in the data model
- **THEN** The counter entity stores a counter value.

### Requirement: persist a field name on the Counter (LDG-L0-87-003)
ID: SWHJ9-R-1866
Recovered from: LDG-L0-87-003
The system SHALL persist a field `name` on the Counter entity, which is its primary key.

#### Scenario: LDG-L0-87-003 behaviour
- **GIVEN** the situation described by record LDG-L0-87-003
- **WHEN** the situation arises in the data model
- **THEN** The counter entity is identified by its name.

### Requirement: provide the unique ID generator as a (LDG-L0-87-004)
ID: SWHJ9-R-1867
Recovered from: LDG-L0-87-004
The system SHALL provide the unique ID generator as a stateless service with container-managed transactions, using caller identity.

#### Scenario: LDG-L0-87-004 behaviour
- **GIVEN** the situation described by record LDG-L0-87-004
- **WHEN** the situation arises in the data model
- **THEN** The unique ID generator keeps no state between calls and its transactions are managed by the container.

### Requirement: let the generator reference the Counter entity (LDG-L0-87-005)
ID: SWHJ9-R-1868
Recovered from: LDG-L0-87-005
The system SHALL let the generator reference the Counter entity through a local reference linked to the counter entity bean.

#### Scenario: LDG-L0-87-005 behaviour
- **GIVEN** the situation described by record LDG-L0-87-005
- **WHEN** the situation arises in the data model
- **THEN** The ID generator uses the counter entity locally.

### Requirement: the system SHALL allow the call without (LDG-L0-87-006)
ID: SWHJ9-R-1869
Recovered from: LDG-L0-87-006
GIVEN any caller WHEN the caller invokes Counter methods getPrimaryKey, getEJBLocalHome, remove(Object), remove(), isIdentical, create(String), getNextValue or findByPrimaryKey(String) THEN the system SHALL allow the call without requiring any role.

#### Scenario: LDG-L0-87-006 behaviour
- **GIVEN** the situation described by record LDG-L0-87-006
- **WHEN** the situation arises in the data model
- **THEN** Anyone can call the counter operations; no role is required.

### Requirement: the system SHALL allow the call without (LDG-L0-87-007)
ID: SWHJ9-R-1870
Recovered from: LDG-L0-87-007
GIVEN any caller WHEN the caller invokes UniqueIdGenerator methods getPrimaryKey, getEJBLocalHome, remove(Object), remove(), isIdentical, getUniqueId(String) or create() THEN the system SHALL allow the call without requiring any role.

#### Scenario: LDG-L0-87-007 behaviour
- **GIVEN** the situation described by record LDG-L0-87-007
- **WHEN** the situation arises in the data model
- **THEN** Anyone can call the ID generator operations; no role is required.

### Requirement: run Counter remove() within a transaction. GIVEN (LDG-L0-87-008)
ID: SWHJ9-R-2988
Recovered from: LDG-L0-87-008
The system SHALL run Counter remove() within a transaction. GIVEN transaction attributes are declared only for Counter remove(), create(String), getNextValue and getUniqueId WHEN other methods such as findByPrimaryKey are called THEN the system SHALL apply no declared transaction attribute.

#### Scenario: LDG-L0-87-008 behaviour
- **GIVEN** the situation described by record LDG-L0-87-008
- **WHEN** the situation arises in the data model
- **THEN** Removing a counter happens inside a transaction. Other methods such as lookup by key have no declared transaction setting.

### Requirement: run Counter create(String) within a transaction (LDG-L0-87-009)
ID: SWHJ9-R-1871
Recovered from: LDG-L0-87-009
The system SHALL run Counter create(String) within a transaction.

#### Scenario: LDG-L0-87-009 behaviour
- **GIVEN** the situation described by record LDG-L0-87-009
- **WHEN** the situation arises in the data model
- **THEN** Creating a counter happens inside a transaction.

### Requirement: run Counter getNextValue within a transaction, all (LDG-L0-87-010)
ID: SWHJ9-R-1872
Recovered from: LDG-L0-87-010
The system SHALL run Counter getNextValue within a transaction, all or nothing.

#### Scenario: LDG-L0-87-010 behaviour
- **GIVEN** the situation described by record LDG-L0-87-010
- **WHEN** the situation arises in the data model
- **THEN** Getting the next counter value is all or nothing.

### Requirement: run getUniqueId(String) within a transaction (LDG-L0-87-011)
ID: SWHJ9-R-1873
Recovered from: LDG-L0-87-011
The system SHALL run getUniqueId(String) within a transaction.

#### Scenario: LDG-L0-87-011 behaviour
- **GIVEN** the situation described by record LDG-L0-87-011
- **WHEN** the situation arises in the data model
- **THEN** Generating a unique ID happens inside a transaction.

### Requirement: keep debugging off with the fixed value (LDG-L0-87-012)
ID: SWHJ9-R-0541
Recovered from: LDG-L0-87-012
The system SHALL keep debugging off with the fixed value `false`. GIVEN the debugging flag is a compile-time constant `false` WHEN any Debug output is requested THEN the system SHALL produce no output and SHALL NOT allow it to be switched on at runtime.

#### Scenario: LDG-L0-87-012 behaviour
- **GIVEN** the situation described by record LDG-L0-87-012
- **WHEN** the situation arises in the data model
- **THEN** Debug output is permanently disabled.

### Requirement: the system SHALL write the message to (LDG-L0-87-013)
ID: SWHJ9-R-1874
Recovered from: LDG-L0-87-013
GIVEN debugging is on WHEN print(String) is called THEN the system SHALL write the message to standard error; otherwise the system SHALL write nothing.

#### Scenario: LDG-L0-87-013 behaviour
- **GIVEN** the situation described by record LDG-L0-87-013
- **WHEN** the situation arises in the data model
- **THEN** When debugging is on, messages go to standard error; otherwise nothing is written.

### Requirement: the system SHALL write the message prefixed (LDG-L0-87-014)
ID: SWHJ9-R-1875
Recovered from: LDG-L0-87-014
GIVEN debugging is on WHEN println(String) is called THEN the system SHALL write the message prefixed with `>>` to standard error.

#### Scenario: LDG-L0-87-014 behaviour
- **GIVEN** the situation described by record LDG-L0-87-014
- **WHEN** the situation arises in the data model
- **THEN** Debug lines are prefixed with `>>` on standard error when debugging is on.

### Requirement: the system SHALL write Received throwable with (LDG-L0-87-015)
ID: SWHJ9-R-0542
Recovered from: LDG-L0-87-015
GIVEN debugging is on WHEN a throwable is printed THEN the system SHALL write `Received throwable with Message: ` plus the message to standard output, then the supplied msg to standard output if it is not null, then the stack trace to standard error. The Exception overloads SHALL delegate to this behaviour, and the Exception-only overload SHALL pass a null msg.

#### Scenario: LDG-L0-87-015 behaviour
- **GIVEN** the situation described by record LDG-L0-87-015
- **WHEN** the situation arises in the data model
- **THEN** When debugging is on, an error report shows a header and message on standard output and the stack trace on standard error.

### Requirement: keep diagnostic tracing to standard error disabled (LDG-L0-88-001)
ID: SWHJ9-R-1876
Recovered from: LDG-L0-88-001
The system SHALL keep diagnostic tracing to standard error disabled in the entity resolver, with the tracing switch fixed at `false`.

#### Scenario: LDG-L0-88-001 behaviour
- **GIVEN** the situation described by record LDG-L0-88-001
- **WHEN** the situation arises in the data model
- **THEN** Entity resolver diagnostic tracing is off.

### Requirement: use /com/sun/j2ee/blueprints/xmldocuments/rsrc/EntityCatalog.properties as the default entity catalog (LDG-L0-88-002)
ID: SWHJ9-R-1877
Recovered from: LDG-L0-88-002
The system SHALL use `/com/sun/j2ee/blueprints/xmldocuments/rsrc/EntityCatalog.properties` as the default entity catalog resource.

#### Scenario: LDG-L0-88-002 behaviour
- **GIVEN** the situation described by record LDG-L0-88-002
- **WHEN** the situation arises in the data model
- **THEN** The default entity catalog is a fixed resource.

### Requirement: the system SHALL create it with no (LDG-L0-88-003)
ID: SWHJ9-R-1878
Recovered from: LDG-L0-88-003
GIVEN the default constructor is used WHEN a resolver is created THEN the system SHALL create it with no parent resolver.

#### Scenario: LDG-L0-88-003 behaviour
- **GIVEN** the situation described by record LDG-L0-88-003
- **WHEN** the situation arises in the data model
- **THEN** The default resolver has no parent resolver.

### Requirement: the system SHALL load its properties; GIVEN (LDG-L0-88-004)
ID: SWHJ9-R-0543
Recovered from: LDG-L0-88-004
WHEN the default catalog resource is found THEN the system SHALL load its properties; GIVEN an IOException occurs THEN the system SHALL print `Can''t load from resource: ` followed by the catalog resource name, `: ` and the exception to standard error, and keep the catalog (possibly partially loaded). WHEN the default catalog resource is not found THEN the system SHALL continue silently with an empty catalog, printing a message only if tracing is on.

#### Scenario: LDG-L0-88-004 behaviour
- **GIVEN** the situation described by record LDG-L0-88-004
- **WHEN** the situation arises in the data model
- **THEN** The default catalog is loaded if present. Load errors are reported to stderr and the resolver continues. A missing catalog gives an empty catalog.

### Requirement: the system SHALL use no parent resolver (LDG-L0-88-005)
ID: SWHJ9-R-1879
Recovered from: LDG-L0-88-005
WHEN the constructor taking only a URL is used THEN the system SHALL use no parent resolver.

#### Scenario: LDG-L0-88-005 behaviour
- **GIVEN** the situation described by record LDG-L0-88-005
- **WHEN** the situation arises in the data model
- **THEN** The URL-only resolver has no parent.

### Requirement: the system SHALL create a new catalog (LDG-L0-88-006)
ID: SWHJ9-R-0544
Recovered from: LDG-L0-88-006
WHEN the entity catalog URL is non-null THEN the system SHALL create a new catalog with the default catalog as defaults and load the URL entries into it; GIVEN a null URL THEN the system SHALL ignore it; GIVEN an IOException THEN the system SHALL print a `Can''t load from resource: ` message with the URL and the exception, and continue.

#### Scenario: LDG-L0-88-006 behaviour
- **GIVEN** the situation described by record LDG-L0-88-006
- **WHEN** the situation arises in the data model
- **THEN** A catalog URL adds entries on top of the default catalog. Errors are reported and ignored.

### Requirement: the system SHALL use no parent resolver (LDG-L0-88-007)
ID: SWHJ9-R-1880
Recovered from: LDG-L0-88-007
WHEN the constructor taking only Properties is used THEN the system SHALL use no parent resolver.

#### Scenario: LDG-L0-88-007 behaviour
- **GIVEN** the situation described by record LDG-L0-88-007
- **WHEN** the situation arises in the data model
- **THEN** The Properties-only resolver has no parent.

### Requirement: the system SHALL copy the entries into (LDG-L0-88-008)
ID: SWHJ9-R-0545
Recovered from: LDG-L0-88-008
WHEN Properties are supplied THEN the system SHALL copy the entries into a new catalog that has the default catalog as defaults. GIVEN a null catalog is supplied THEN the system SHALL fail with a NullPointerException.

#### Scenario: LDG-L0-88-008 behaviour
- **GIVEN** the situation described by record LDG-L0-88-008
- **WHEN** the situation arises in the data model
- **THEN** Supplied entries override the defaults. A null catalog causes an error.

### Requirement: the system SHALL first parse it as (LDG-L0-88-009)
ID: SWHJ9-R-2989
Recovered from: LDG-L0-88-009
WHEN an entity location is given THEN the system SHALL first parse it as a URL and open it, swallowing parse or open failures. GIVEN no stream was opened THEN the system SHALL try the classpath resource, using the URL path if it parsed, else the raw string, swallowing exceptions. GIVEN a stream was obtained THEN the system SHALL return an input source with system id set to the original string; otherwise it SHALL return null. GIVEN the URL opens successfully THEN the system SHALL use the stream as-is and skip the resource fallback.

#### Scenario: LDG-L0-88-009 behaviour
- **GIVEN** the situation described by record LDG-L0-88-009
- **WHEN** the situation arises in the data model
- **THEN** Entity locations are tried as URLs, then as classpath resources. Nothing found returns null.

### Requirement: the system SHALL return the catalog mapping (LDG-L0-88-010)
ID: SWHJ9-R-1881
Recovered from: LDG-L0-88-010
GIVEN a catalog exists and the URI is not null WHEN a URI is mapped THEN the system SHALL return the catalog mapping of the URI; otherwise it SHALL return null.

#### Scenario: LDG-L0-88-010 behaviour
- **GIVEN** the situation described by record LDG-L0-88-010
- **WHEN** the situation arises in the data model
- **THEN** URIs are mapped through the catalog.

### Requirement: the system SHALL ask it first and (LDG-L0-88-011)
ID: SWHJ9-R-0546
Recovered from: LDG-L0-88-011
WHEN a parent resolver exists THEN the system SHALL ask it first and return its source if non-null, swallowing any parent exception and continuing. GIVEN the entity URI is non-null and the catalog maps it to a non-null value THEN the system SHALL resolve the mapped location, and if not found fall through to the entity URL. GIVEN it is not resolved via the catalog and the entity URL is non-null THEN the system SHALL resolve using the entity URL and return it if found. GIVEN nothing is resolved THEN the system SHALL return null silently; GIVEN an exception occurs in the catalog/URL phase THEN the system SHALL print `Cannot resolve ` + entity URI + ` using: ` + catalog + the exception to standard error and return null.

#### Scenario: LDG-L0-88-011 behaviour
- **GIVEN** the situation described by record LDG-L0-88-011
- **WHEN** the situation arises in the data model
- **THEN** Entities resolve through the parent, then the catalog, then the URL. Nothing found returns null.

### Requirement: the system SHALL throw an unsupported-operation error (LDG-L0-88-012)
ID: SWHJ9-R-1882
Recovered from: LDG-L0-88-012
WHEN setDocument is called on the default document editor THEN the system SHALL throw an unsupported-operation error with `Can't set the source on this document editor.`

#### Scenario: LDG-L0-88-012 behaviour
- **GIVEN** the situation described by record LDG-L0-88-012
- **WHEN** the situation arises in the data model
- **THEN** The default editor cannot set a source.

### Requirement: the system SHALL throw an unsupported-operation error (LDG-L0-88-013)
ID: SWHJ9-R-1883
Recovered from: LDG-L0-88-013
WHEN getDocument is called on the default document editor THEN the system SHALL throw an unsupported-operation error with `Can't get the source on this document editor.`

#### Scenario: LDG-L0-88-013 behaviour
- **GIVEN** the situation described by record LDG-L0-88-013
- **WHEN** the situation arises in the data model
- **THEN** The default editor cannot return a source.

### Requirement: the system SHALL throw an unsupported-operation error (LDG-L0-88-014)
ID: SWHJ9-R-1884
Recovered from: LDG-L0-88-014
WHEN copyDocument is called on the default document editor THEN the system SHALL throw an unsupported-operation error with `Can't copy from this document editor.`

#### Scenario: LDG-L0-88-014 behaviour
- **GIVEN** the situation described by record LDG-L0-88-014
- **WHEN** the situation arises in the data model
- **THEN** The default editor cannot copy a document.

### Requirement: store the validating flag on the default (LDG-L0-88-015)
ID: SWHJ9-R-1885
Recovered from: LDG-L0-88-015
The system SHALL store the validating flag on the default document editor, defaulting to `false`.

#### Scenario: LDG-L0-88-015 behaviour
- **GIVEN** the situation described by record LDG-L0-88-015
- **WHEN** the situation arises in the data model
- **THEN** Validation is off by default.

### Requirement: store the entity catalog URL on the (LDG-L0-88-016)
ID: SWHJ9-R-1886
Recovered from: LDG-L0-88-016
The system SHALL store the entity catalog URL on the default document editor, defaulting to null.

#### Scenario: LDG-L0-88-016 behaviour
- **GIVEN** the situation described by record LDG-L0-88-016
- **WHEN** the situation arises in the data model
- **THEN** No catalog URL by default.

### Requirement: store the supporting-XSD flag on the default (LDG-L0-88-017)
ID: SWHJ9-R-1887
Recovered from: LDG-L0-88-017
The system SHALL store the supporting-XSD flag on the default document editor, defaulting to `false`.

#### Scenario: LDG-L0-88-017 behaviour
- **GIVEN** the situation described by record LDG-L0-88-017
- **WHEN** the situation arises in the data model
- **THEN** Supporting XSD is off by default.

### Requirement: the system SHALL return the stored values (LDG-L0-88-018)
ID: SWHJ9-R-0547
Recovered from: LDG-L0-88-018
WHEN the getters on the default document editor are called THEN the system SHALL return the stored values for validating, entity catalog URL and supporting-XSD, which default to `false`, `null` and `false`.

#### Scenario: LDG-L0-88-018 behaviour
- **GIVEN** the situation described by record LDG-L0-88-018
- **WHEN** the situation arises in the data model
- **THEN** Getters return stored settings with those defaults.

### Requirement: create an XML document exception carrying a (LDG-L0-89-001)
ID: SWHJ9-R-1888
Recovered from: LDG-L0-89-001
The system SHALL create an XML document exception carrying a given detail message and store the wrapped exception supplied with it.

#### Scenario: LDG-L0-89-001 behaviour
- **GIVEN** the situation described by record LDG-L0-89-001
- **WHEN** the situation arises in the data model
- **THEN** An XML document error can be created with a message and the underlying error that caused it; both are kept.

### Requirement: GIVEN only a message, WHEN an XML (LDG-L0-89-002)
ID: SWHJ9-R-1889
Recovered from: LDG-L0-89-002
The system SHALL, GIVEN only a message, WHEN an XML document exception is created, THEN create it with that message and a wrapped exception of `null`.

#### Scenario: LDG-L0-89-002 behaviour
- **GIVEN** the situation described by record LDG-L0-89-002
- **WHEN** the situation arises in the data model
- **THEN** An XML document error created with only a message has no underlying cause.

### Requirement: GIVEN only a wrapped exception, WHEN an (LDG-L0-89-003)
ID: SWHJ9-R-1890
Recovered from: LDG-L0-89-003
The system SHALL, GIVEN only a wrapped exception, WHEN an XML document exception is created, THEN create it with a `null` detail message wrapping that exception.

#### Scenario: LDG-L0-89-003 behaviour
- **GIVEN** the situation described by record LDG-L0-89-003
- **WHEN** the situation arises in the data model
- **THEN** An XML document error created with only an underlying error has no message of its own.

### Requirement: WHEN the wrapped exception is itself an (LDG-L0-89-004)
ID: SWHJ9-R-1891
Recovered from: LDG-L0-89-004
The system SHALL, WHEN the wrapped exception is itself an XML document exception, return the root cause obtained recursively from the wrapped exception. The system SHALL, WHEN the wrapped exception is not an XML document exception, return the exception itself if nothing is wrapped, otherwise the wrapped exception.

#### Scenario: LDG-L0-89-004 behaviour
- **GIVEN** the situation described by record LDG-L0-89-004
- **WHEN** the situation arises in the data model
- **THEN** The root cause is found by following nested XML document errors; otherwise it is the wrapped error, or the error itself if none is wrapped.

### Requirement: WHEN the wrapped exception is an XML (LDG-L0-89-005)
ID: SWHJ9-R-1892
Recovered from: LDG-L0-89-005
The system SHALL, WHEN the wrapped exception is an XML document exception, use the string form of the wrapped exception. The system SHALL, WHEN the wrapped exception is not an XML document exception, use the standard string form if nothing is wrapped, otherwise the string form of the wrapped exception, without the own message.

#### Scenario: LDG-L0-89-005 behaviour
- **GIVEN** the situation described by record LDG-L0-89-005
- **WHEN** the situation arises in the data model
- **THEN** The text shown for an XML document error is that of the wrapped error when there is one; the error's own message is not included.

### Requirement: provide a catch tag that catches any (LDG-L0-92-001)
ID: SWHJ9-R-1893
Recovered from: LDG-L0-92-001
The system SHALL provide a `catch` tag that catches any Throwable raised in its body, optionally exposes it, and whose body content is `JSP`.

#### Scenario: LDG-L0-92-001 behaviour
- **GIVEN** the situation described by record LDG-L0-92-001
- **WHEN** the situation arises in the data model
- **THEN** The catch tag traps any error thrown inside it and can optionally expose it.

### Requirement: treat the catch attribute var as optional (LDG-L0-92-002)
ID: SWHJ9-R-0548
Recovered from: LDG-L0-92-002
The system SHALL treat the `catch` attribute `var` as optional. GIVEN any attribute of any tag declared in the library WHEN it is used THEN the system SHALL NOT accept JSP runtime scriptlet expressions (`rtexprvalue` is `false`) and SHALL evaluate expressions only through the library's own expression support.

#### Scenario: LDG-L0-92-002 behaviour
- **GIVEN** the situation described by record LDG-L0-92-002
- **WHEN** the situation arises in the data model
- **THEN** The catch var attribute is optional. No attribute of any tag accepts scriptlet expressions; only the library's own expression support evaluates them.

### Requirement: provide a choose tag that establishes context (LDG-L0-92-003)
ID: SWHJ9-R-1894
Recovered from: LDG-L0-92-003
The system SHALL provide a `choose` tag that establishes context for mutually exclusive when/otherwise operations, with body content `JSP`.

#### Scenario: LDG-L0-92-003 behaviour
- **GIVEN** the situation described by record LDG-L0-92-003
- **WHEN** the situation arises in the data model
- **THEN** The choose tag wraps mutually exclusive when/otherwise branches.

### Requirement: provide an out tag that outputs expression (LDG-L0-92-004)
ID: SWHJ9-R-1895
Recovered from: LDG-L0-92-004
The system SHALL provide an `out` tag that outputs expression values, with body content `JSP`.

#### Scenario: LDG-L0-92-004 behaviour
- **GIVEN** the situation described by record LDG-L0-92-004
- **WHEN** the situation arises in the data model
- **THEN** The out tag prints expression values.

### Requirement: require the out attribute value (LDG-L0-92-005)
ID: SWHJ9-R-1896
Recovered from: LDG-L0-92-005
The system SHALL require the `out` attribute `value`.

#### Scenario: LDG-L0-92-005 behaviour
- **GIVEN** the situation described by record LDG-L0-92-005
- **WHEN** the situation arises in the data model
- **THEN** out requires value.

### Requirement: treat the out attribute default as optional (LDG-L0-92-006)
ID: SWHJ9-R-1897
Recovered from: LDG-L0-92-006
The system SHALL treat the `out` attribute `default` as optional.

#### Scenario: LDG-L0-92-006 behaviour
- **GIVEN** the situation described by record LDG-L0-92-006
- **WHEN** the situation arises in the data model
- **THEN** out default is optional.

### Requirement: treat the out attribute escapeXml as optional (LDG-L0-92-007)
ID: SWHJ9-R-1898
Recovered from: LDG-L0-92-007
The system SHALL treat the `out` attribute `escapeXml` as optional.

#### Scenario: LDG-L0-92-007 behaviour
- **GIVEN** the situation described by record LDG-L0-92-007
- **WHEN** the situation arises in the data model
- **THEN** out escapeXml is optional.

### Requirement: provide an if tag that evaluates its (LDG-L0-92-008)
ID: SWHJ9-R-1899
Recovered from: LDG-L0-92-008
The system SHALL provide an `if` tag that evaluates its body when the condition is true and optionally exposes a Boolean variable.

#### Scenario: LDG-L0-92-008 behaviour
- **GIVEN** the situation described by record LDG-L0-92-008
- **WHEN** the situation arises in the data model
- **THEN** if runs its body when the condition is true and can expose the result.

### Requirement: require the if attribute test (LDG-L0-92-009)
ID: SWHJ9-R-1900
Recovered from: LDG-L0-92-009
The system SHALL require the `if` attribute `test`.

#### Scenario: LDG-L0-92-009 behaviour
- **GIVEN** the situation described by record LDG-L0-92-009
- **WHEN** the situation arises in the data model
- **THEN** if requires test.

### Requirement: treat the if attribute var as optional (LDG-L0-92-010)
ID: SWHJ9-R-1901
Recovered from: LDG-L0-92-010
The system SHALL treat the `if` attribute `var` as optional.

#### Scenario: LDG-L0-92-010 behaviour
- **GIVEN** the situation described by record LDG-L0-92-010
- **WHEN** the situation arises in the data model
- **THEN** if var is optional.

### Requirement: treat the if attribute scope as optional (LDG-L0-92-011)
ID: SWHJ9-R-1902
Recovered from: LDG-L0-92-011
The system SHALL treat the `if` attribute `scope` as optional.

#### Scenario: LDG-L0-92-011 behaviour
- **GIVEN** the situation described by record LDG-L0-92-011
- **WHEN** the situation arises in the data model
- **THEN** if scope is optional.

### Requirement: provide an import tag that retrieves an (LDG-L0-92-012)
ID: SWHJ9-R-2990
Recovered from: LDG-L0-92-012
The system SHALL provide an `import` tag that retrieves an absolute or relative URL and exposes the contents to the page, as a String in `var` or as a Reader in `varReader`. WHEN the tag is used THEN the system SHALL check its `var` and `varReader` attributes with an attached validator.

#### Scenario: LDG-L0-92-012 behaviour
- **GIVEN** the situation described by record LDG-L0-92-012
- **WHEN** the situation arises in the data model
- **THEN** import fetches a URL and exposes content as text or reader; its var/varReader attributes are validated.

### Requirement: require the import attribute url (LDG-L0-92-013)
ID: SWHJ9-R-1903
Recovered from: LDG-L0-92-013
The system SHALL require the `import` attribute `url`.

#### Scenario: LDG-L0-92-013 behaviour
- **GIVEN** the situation described by record LDG-L0-92-013
- **WHEN** the situation arises in the data model
- **THEN** import requires url.

### Requirement: treat the import attribute var as optional (LDG-L0-92-014)
ID: SWHJ9-R-1904
Recovered from: LDG-L0-92-014
The system SHALL treat the `import` attribute `var` as optional.

#### Scenario: LDG-L0-92-014 behaviour
- **GIVEN** the situation described by record LDG-L0-92-014
- **WHEN** the situation arises in the data model
- **THEN** import var is optional.

### Requirement: treat the import attribute scope as optional (LDG-L0-92-015)
ID: SWHJ9-R-1905
Recovered from: LDG-L0-92-015
The system SHALL treat the `import` attribute `scope` as optional.

#### Scenario: LDG-L0-92-015 behaviour
- **GIVEN** the situation described by record LDG-L0-92-015
- **WHEN** the situation arises in the data model
- **THEN** import scope is optional.

### Requirement: treat the import attribute varReader as optional (LDG-L0-92-016)
ID: SWHJ9-R-1906
Recovered from: LDG-L0-92-016
The system SHALL treat the `import` attribute `varReader` as optional.

#### Scenario: LDG-L0-92-016 behaviour
- **GIVEN** the situation described by record LDG-L0-92-016
- **WHEN** the situation arises in the data model
- **THEN** import varReader is optional.

### Requirement: treat the import attribute context as optional (LDG-L0-92-017)
ID: SWHJ9-R-1907
Recovered from: LDG-L0-92-017
The system SHALL treat the `import` attribute `context` as optional.

#### Scenario: LDG-L0-92-017 behaviour
- **GIVEN** the situation described by record LDG-L0-92-017
- **WHEN** the situation arises in the data model
- **THEN** import context is optional.

### Requirement: treat the import attribute charEncoding as optional (LDG-L0-92-018)
ID: SWHJ9-R-1908
Recovered from: LDG-L0-92-018
The system SHALL treat the `import` attribute `charEncoding` as optional.

#### Scenario: LDG-L0-92-018 behaviour
- **GIVEN** the situation described by record LDG-L0-92-018
- **WHEN** the situation arises in the data model
- **THEN** import charEncoding is optional.

### Requirement: provide a forEach tag as the basic (LDG-L0-92-019)
ID: SWHJ9-R-2991
Recovered from: LDG-L0-92-019
The system SHALL provide a `forEach` tag as the basic iteration tag, accepting many collection types with subsetting. WHEN `forEach` and `forTokens` are used THEN the system SHALL validate attribute combinations for `forEach` and `import` with extra-info classes; `forEach` has no required attribute.

#### Scenario: LDG-L0-92-019 behaviour
- **GIVEN** the situation described by record LDG-L0-92-019
- **WHEN** the situation arises in the data model
- **THEN** forEach iterates over many collection types with subsetting; attribute combinations are validated and no attribute is required.

### Requirement: treat the forEach attribute items as optional (LDG-L0-92-020)
ID: SWHJ9-R-1909
Recovered from: LDG-L0-92-020
The system SHALL treat the `forEach` attribute `items` as optional.

#### Scenario: LDG-L0-92-020 behaviour
- **GIVEN** the situation described by record LDG-L0-92-020
- **WHEN** the situation arises in the data model
- **THEN** forEach items is optional.

### Requirement: treat the forEach attribute begin as optional (LDG-L0-92-021)
ID: SWHJ9-R-1910
Recovered from: LDG-L0-92-021
The system SHALL treat the `forEach` attribute `begin` as optional.

#### Scenario: LDG-L0-92-021 behaviour
- **GIVEN** the situation described by record LDG-L0-92-021
- **WHEN** the situation arises in the data model
- **THEN** forEach begin is optional.

### Requirement: treat the forEach attribute end as optional (LDG-L0-92-022)
ID: SWHJ9-R-1911
Recovered from: LDG-L0-92-022
The system SHALL treat the `forEach` attribute `end` as optional.

#### Scenario: LDG-L0-92-022 behaviour
- **GIVEN** the situation described by record LDG-L0-92-022
- **WHEN** the situation arises in the data model
- **THEN** forEach end is optional.

### Requirement: treat the forEach attribute step as optional (LDG-L0-92-023)
ID: SWHJ9-R-1912
Recovered from: LDG-L0-92-023
The system SHALL treat the `forEach` attribute `step` as optional.

#### Scenario: LDG-L0-92-023 behaviour
- **GIVEN** the situation described by record LDG-L0-92-023
- **WHEN** the situation arises in the data model
- **THEN** forEach step is optional.

### Requirement: treat the forEach attribute var as optional (LDG-L0-92-024)
ID: SWHJ9-R-1913
Recovered from: LDG-L0-92-024
The system SHALL treat the `forEach` attribute `var` as optional.

#### Scenario: LDG-L0-92-024 behaviour
- **GIVEN** the situation described by record LDG-L0-92-024
- **WHEN** the situation arises in the data model
- **THEN** forEach var is optional.

### Requirement: treat the forEach attribute varStatus as optional (LDG-L0-92-025)
ID: SWHJ9-R-1914
Recovered from: LDG-L0-92-025
The system SHALL treat the `forEach` attribute `varStatus` as optional.

#### Scenario: LDG-L0-92-025 behaviour
- **GIVEN** the situation described by record LDG-L0-92-025
- **WHEN** the situation arises in the data model
- **THEN** forEach varStatus is optional.

### Requirement: provide a forTokens tag that iterates over (LDG-L0-92-026)
ID: SWHJ9-R-1915
Recovered from: LDG-L0-92-026
The system SHALL provide a `forTokens` tag that iterates over tokens separated by the supplied delimiters.

#### Scenario: LDG-L0-92-026 behaviour
- **GIVEN** the situation described by record LDG-L0-92-026
- **WHEN** the situation arises in the data model
- **THEN** forTokens iterates over delimited tokens.

### Requirement: require the forTokens attribute items (LDG-L0-92-027)
ID: SWHJ9-R-1916
Recovered from: LDG-L0-92-027
The system SHALL require the `forTokens` attribute `items`.

#### Scenario: LDG-L0-92-027 behaviour
- **GIVEN** the situation described by record LDG-L0-92-027
- **WHEN** the situation arises in the data model
- **THEN** forTokens requires items.

### Requirement: require the forTokens attribute delims (LDG-L0-92-028)
ID: SWHJ9-R-1917
Recovered from: LDG-L0-92-028
The system SHALL require the `forTokens` attribute `delims`.

#### Scenario: LDG-L0-92-028 behaviour
- **GIVEN** the situation described by record LDG-L0-92-028
- **WHEN** the situation arises in the data model
- **THEN** forTokens requires delims.

### Requirement: treat the forTokens attribute begin as optional (LDG-L0-92-029)
ID: SWHJ9-R-1918
Recovered from: LDG-L0-92-029
The system SHALL treat the `forTokens` attribute `begin` as optional.

#### Scenario: LDG-L0-92-029 behaviour
- **GIVEN** the situation described by record LDG-L0-92-029
- **WHEN** the situation arises in the data model
- **THEN** forTokens begin is optional.

### Requirement: treat the forTokens attribute end as optional (LDG-L0-92-030)
ID: SWHJ9-R-1919
Recovered from: LDG-L0-92-030
The system SHALL treat the `forTokens` attribute `end` as optional.

#### Scenario: LDG-L0-92-030 behaviour
- **GIVEN** the situation described by record LDG-L0-92-030
- **WHEN** the situation arises in the data model
- **THEN** forTokens end is optional.

### Requirement: treat the forTokens attribute step as optional (LDG-L0-92-031)
ID: SWHJ9-R-1920
Recovered from: LDG-L0-92-031
The system SHALL treat the `forTokens` attribute `step` as optional.

#### Scenario: LDG-L0-92-031 behaviour
- **GIVEN** the situation described by record LDG-L0-92-031
- **WHEN** the situation arises in the data model
- **THEN** forTokens step is optional.

### Requirement: treat the forTokens attribute var as optional (LDG-L0-92-032)
ID: SWHJ9-R-1921
Recovered from: LDG-L0-92-032
The system SHALL treat the `forTokens` attribute `var` as optional.

#### Scenario: LDG-L0-92-032 behaviour
- **GIVEN** the situation described by record LDG-L0-92-032
- **WHEN** the situation arises in the data model
- **THEN** forTokens var is optional.

### Requirement: treat the forTokens attribute varStatus as optional (LDG-L0-92-033)
ID: SWHJ9-R-1922
Recovered from: LDG-L0-92-033
The system SHALL treat the `forTokens` attribute `varStatus` as optional.

#### Scenario: LDG-L0-92-033 behaviour
- **GIVEN** the situation described by record LDG-L0-92-033
- **WHEN** the situation arises in the data model
- **THEN** forTokens varStatus is optional.

### Requirement: the otherwise tag SHALL run its body (LDG-L0-92-034)
ID: SWHJ9-R-1923
Recovered from: LDG-L0-92-034
GIVEN a `choose` block WHEN all prior `when` conditions evaluated to false THEN the `otherwise` tag SHALL run its body.

#### Scenario: LDG-L0-92-034 behaviour
- **GIVEN** the situation described by record LDG-L0-92-034
- **WHEN** the situation arises in the data model
- **THEN** otherwise runs only when every earlier when was false.

### Requirement: provide a param tag that adds a (LDG-L0-92-035)
ID: SWHJ9-R-1924
Recovered from: LDG-L0-92-035
The system SHALL provide a `param` tag that adds a parameter to the URL of the containing `import` tag.

#### Scenario: LDG-L0-92-035 behaviour
- **GIVEN** the situation described by record LDG-L0-92-035
- **WHEN** the situation arises in the data model
- **THEN** param adds a parameter to the enclosing import URL.

### Requirement: require the param attribute name (LDG-L0-92-036)
ID: SWHJ9-R-1925
Recovered from: LDG-L0-92-036
The system SHALL require the `param` attribute `name`.

#### Scenario: LDG-L0-92-036 behaviour
- **GIVEN** the situation described by record LDG-L0-92-036
- **WHEN** the situation arises in the data model
- **THEN** param requires name.

### Requirement: treat the param attribute value as optional (LDG-L0-92-037)
ID: SWHJ9-R-1926
Recovered from: LDG-L0-92-037
The system SHALL treat the `param` attribute `value` as optional.

#### Scenario: LDG-L0-92-037 behaviour
- **GIVEN** the situation described by record LDG-L0-92-037
- **WHEN** the situation arises in the data model
- **THEN** param value is optional.

### Requirement: provide a redirect tag that redirects to (LDG-L0-92-038)
ID: SWHJ9-R-1927
Recovered from: LDG-L0-92-038
The system SHALL provide a `redirect` tag that redirects to a new URL.

#### Scenario: LDG-L0-92-038 behaviour
- **GIVEN** the situation described by record LDG-L0-92-038
- **WHEN** the situation arises in the data model
- **THEN** redirect sends the user to a new URL.

### Requirement: treat the redirect attribute var as optional (LDG-L0-92-039)
ID: SWHJ9-R-1928
Recovered from: LDG-L0-92-039
The system SHALL treat the `redirect` attribute `var` as optional.

#### Scenario: LDG-L0-92-039 behaviour
- **GIVEN** the situation described by record LDG-L0-92-039
- **WHEN** the situation arises in the data model
- **THEN** redirect var is optional.

### Requirement: treat the redirect attribute scope as optional (LDG-L0-92-040)
ID: SWHJ9-R-1929
Recovered from: LDG-L0-92-040
The system SHALL treat the `redirect` attribute `scope` as optional.

#### Scenario: LDG-L0-92-040 behaviour
- **GIVEN** the situation described by record LDG-L0-92-040
- **WHEN** the situation arises in the data model
- **THEN** redirect scope is optional.

### Requirement: treat the redirect attribute url as optional (LDG-L0-92-041)
ID: SWHJ9-R-1930
Recovered from: LDG-L0-92-041
The system SHALL treat the `redirect` attribute `url` as optional.

#### Scenario: LDG-L0-92-041 behaviour
- **GIVEN** the situation described by record LDG-L0-92-041
- **WHEN** the situation arises in the data model
- **THEN** redirect url is optional.

### Requirement: treat the redirect attribute context as optional (LDG-L0-92-042)
ID: SWHJ9-R-1931
Recovered from: LDG-L0-92-042
The system SHALL treat the `redirect` attribute `context` as optional.

#### Scenario: LDG-L0-92-042 behaviour
- **GIVEN** the situation described by record LDG-L0-92-042
- **WHEN** the situation arises in the data model
- **THEN** redirect context is optional.

### Requirement: provide a remove tag that removes a (LDG-L0-92-043)
ID: SWHJ9-R-1932
Recovered from: LDG-L0-92-043
The system SHALL provide a `remove` tag that removes a scoped variable, from a particular scope if specified, with body content `empty`.

#### Scenario: LDG-L0-92-043 behaviour
- **GIVEN** the situation described by record LDG-L0-92-043
- **WHEN** the situation arises in the data model
- **THEN** remove deletes a scoped variable; no body allowed.

### Requirement: require the remove attribute var (LDG-L0-92-044)
ID: SWHJ9-R-1933
Recovered from: LDG-L0-92-044
The system SHALL require the `remove` attribute `var`.

#### Scenario: LDG-L0-92-044 behaviour
- **GIVEN** the situation described by record LDG-L0-92-044
- **WHEN** the situation arises in the data model
- **THEN** remove requires var.

### Requirement: treat the remove attribute scope as optional (LDG-L0-92-045)
ID: SWHJ9-R-1934
Recovered from: LDG-L0-92-045
The system SHALL treat the `remove` attribute `scope` as optional.

#### Scenario: LDG-L0-92-045 behaviour
- **GIVEN** the situation described by record LDG-L0-92-045
- **WHEN** the situation arises in the data model
- **THEN** remove scope is optional.

### Requirement: the system SHALL validate the syntax of (LDG-L0-92-046)
ID: SWHJ9-R-0549
Recovered from: LDG-L0-92-046
GIVEN the validator's expression-attribute list (including `out:value`, `if:test`, `forEach:items`, `when:test`, `param:encode`, `set:property`, `url:value`, and pairs for tags not declared in this part of the file, and `param:encode` which `param` does not declare) WHEN the library is processed THEN the system SHALL validate the syntax of the listed attributes, all declared attributes having `rtexprvalue` `false`. The system SHALL identify the library by URI `http://java.sun.com/jstl/core`, short name `c`, version `1.0`, JSP version `1.2`.

#### Scenario: LDG-L0-92-046 behaviour
- **GIVEN** the situation described by record LDG-L0-92-046
- **WHEN** the situation arises in the data model
- **THEN** Listed expression attributes are syntax-checked; the library is identified as core, short name c, version 1.0, JSP 1.2.

### Requirement: provide a transaction tag that gives nested (LDG-L0-97-009)
ID: SWHJ9-R-1935
Recovered from: LDG-L0-97-009
The system SHALL provide a `transaction` tag that gives nested database actions a shared connection and executes all their statements as one transaction (all or nothing); optional `dataSource` and `isolation` SHALL accept request-time expressions.

#### Scenario: LDG-L0-97-009 behaviour
- **GIVEN** the situation described by record LDG-L0-97-009
- **WHEN** the situation arises in the data model
- **THEN** A transaction tag runs nested database actions together as one all-or-nothing unit.

### Requirement: provide a query tag that executes SQL (LDG-L0-97-010)
ID: SWHJ9-R-1936
Recovered from: LDG-L0-97-010
The system SHALL provide a `query` tag that executes SQL from its body or `sql` attribute; `var` SHALL be required and not accept request-time expressions; `scope` SHALL be optional; `sql`, `dataSource`, `startRow` and `maxRows` SHALL be optional and accept request-time expressions.

#### Scenario: LDG-L0-97-010 behaviour
- **GIVEN** the situation described by record LDG-L0-97-010
- **WHEN** the situation arises in the data model
- **THEN** A query tag runs SQL and stores results in a required variable.

### Requirement: provide an update tag that executes the (LDG-L0-97-011)
ID: SWHJ9-R-0550
Recovered from: LDG-L0-97-011
The system SHALL provide an `update` tag that executes the SQL update from its body or `sql` attribute, with JSP body; `var`, `scope`, `sql`, `dataSource` SHALL be optional; `sql` and `dataSource` SHALL accept request-time expressions, `var` and `scope` SHALL NOT.

#### Scenario: LDG-L0-97-011 behaviour
- **GIVEN** the situation described by record LDG-L0-97-011
- **WHEN** the situation arises in the data model
- **THEN** An update tag runs a SQL update; all attributes are optional.

### Requirement: provide a param tag that sets an (LDG-L0-97-012)
ID: SWHJ9-R-1937
Recovered from: LDG-L0-97-012
The system SHALL provide a `param` tag that sets an SQL statement parameter; `value` SHALL be optional and accept a request-time expression.

#### Scenario: LDG-L0-97-012 behaviour
- **GIVEN** the situation described by record LDG-L0-97-012
- **WHEN** the situation arises in the data model
- **THEN** A param tag sets a parameter on a SQL statement.

### Requirement: provide a dateParam tag that sets an (LDG-L0-97-013)
ID: SWHJ9-R-0551
Recovered from: LDG-L0-97-013
The system SHALL provide a `dateParam` tag that sets an SQL parameter to the specified `java.util.Date` value; `value` SHALL be required, `type` optional, both SHALL accept request-time expressions, and the body SHALL be JSP.

#### Scenario: LDG-L0-97-013 behaviour
- **GIVEN** the situation described by record LDG-L0-97-013
- **WHEN** the situation arises in the data model
- **THEN** A dateParam tag sets a date parameter on a SQL statement.

### Requirement: provide a setDataSource tag that creates a (LDG-L0-97-014)
ID: SWHJ9-R-0552
Recovered from: LDG-L0-97-014
The system SHALL provide a `setDataSource` tag that creates a simple DataSource suitable only for prototyping, with an empty body; `var` and `scope` SHALL NOT accept request-time expressions, while `dataSource`, `driver`, `url`, `user` and `password` SHALL.

#### Scenario: LDG-L0-97-014 behaviour
- **GIVEN** the situation described by record LDG-L0-97-014
- **WHEN** the situation arises in the data model
- **THEN** A setDataSource tag creates a simple data source for prototyping only.

### Requirement: the system SHALL apply a validator providing (LDG-L0-97-015)
ID: SWHJ9-R-2992
Recovered from: LDG-L0-97-015
GIVEN the sql taglib is validated, THEN the system SHALL apply a validator providing core validation for JSTL tags.

#### Scenario: LDG-L0-97-015 behaviour
- **GIVEN** the situation described by record LDG-L0-97-015
- **WHEN** the situation arises in the data model
- **THEN** The SQL tag library is checked by a JSTL validator.

### Requirement: provide a transaction tag that gives nested (LDG-L0-98-001)
ID: SWHJ9-R-2993
Recovered from: LDG-L0-98-001
The system SHALL provide a `transaction` tag that gives nested database actions a shared connection and runs all their statements as one transaction (all or nothing), with JSP body content. GIVEN the tags are implemented by the EL variants of the JSTL sql tag classes WHEN the library is used THEN the `transaction` tag SHALL be implemented by `org.apache.taglibs.standard.tag.el.sql.TransactionTag` and the other tags by the matching EL classes.

#### Scenario: LDG-L0-98-001 behaviour
- **GIVEN** the situation described by record LDG-L0-98-001
- **WHEN** the situation arises in the data model
- **THEN** The transaction tag makes all nested database statements succeed or fail together. The tags use the expression-language versions of the standard SQL tag classes.

### Requirement: treat the dataSource attribute of the transaction (LDG-L0-98-002)
ID: SWHJ9-R-1938
Recovered from: LDG-L0-98-002
The system SHALL treat the `dataSource` attribute of the `transaction` tag as optional.

#### Scenario: LDG-L0-98-002 behaviour
- **GIVEN** the situation described by record LDG-L0-98-002
- **WHEN** the situation arises in the data model
- **THEN** The transaction tag's dataSource attribute is optional.

### Requirement: treat the isolation attribute of the transaction (LDG-L0-98-003)
ID: SWHJ9-R-1939
Recovered from: LDG-L0-98-003
The system SHALL treat the `isolation` attribute of the `transaction` tag as optional.

#### Scenario: LDG-L0-98-003 behaviour
- **GIVEN** the situation described by record LDG-L0-98-003
- **WHEN** the situation arises in the data model
- **THEN** The transaction tag's isolation attribute is optional.

### Requirement: provide a query tag that executes the (LDG-L0-98-004)
ID: SWHJ9-R-0553
Recovered from: LDG-L0-98-004
The system SHALL provide a `query` tag that executes the SQL query given in its body or via the `sql` attribute, with JSP body content. GIVEN the attributes `var`, `scope`, `sql`, `dataSource`, `startRow`, `maxRows` WHEN they are used THEN none SHALL accept a JSP runtime expression (`false`); expression support is only through the validator's expression-attribute list.

#### Scenario: LDG-L0-98-004 behaviour
- **GIVEN** the situation described by record LDG-L0-98-004
- **WHEN** the situation arises in the data model
- **THEN** The query tag runs the SQL given in its body or sql attribute. Its attributes do not accept runtime expressions directly; expressions are handled only by the library validator.

### Requirement: require the var attribute of the query (LDG-L0-98-005)
ID: SWHJ9-R-1940
Recovered from: LDG-L0-98-005
The system SHALL require the `var` attribute of the `query` tag (`required=true`).

#### Scenario: LDG-L0-98-005 behaviour
- **GIVEN** the situation described by record LDG-L0-98-005
- **WHEN** the situation arises in the data model
- **THEN** The query tag's var attribute is mandatory.

### Requirement: treat the scope attribute of the query (LDG-L0-98-006)
ID: SWHJ9-R-1941
Recovered from: LDG-L0-98-006
The system SHALL treat the `scope` attribute of the `query` tag as optional.

#### Scenario: LDG-L0-98-006 behaviour
- **GIVEN** the situation described by record LDG-L0-98-006
- **WHEN** the situation arises in the data model
- **THEN** The query tag's scope attribute is optional.

### Requirement: treat the sql attribute of the query (LDG-L0-98-007)
ID: SWHJ9-R-1942
Recovered from: LDG-L0-98-007
The system SHALL treat the `sql` attribute of the `query` tag as optional.

#### Scenario: LDG-L0-98-007 behaviour
- **GIVEN** the situation described by record LDG-L0-98-007
- **WHEN** the situation arises in the data model
- **THEN** The query tag's sql attribute is optional.

### Requirement: treat the dataSource attribute of the query (LDG-L0-98-008)
ID: SWHJ9-R-1943
Recovered from: LDG-L0-98-008
The system SHALL treat the `dataSource` attribute of the `query` tag as optional.

#### Scenario: LDG-L0-98-008 behaviour
- **GIVEN** the situation described by record LDG-L0-98-008
- **WHEN** the situation arises in the data model
- **THEN** The query tag's dataSource attribute is optional.

### Requirement: treat the startRow attribute of the query (LDG-L0-98-009)
ID: SWHJ9-R-1944
Recovered from: LDG-L0-98-009
The system SHALL treat the `startRow` attribute of the `query` tag as optional.

#### Scenario: LDG-L0-98-009 behaviour
- **GIVEN** the situation described by record LDG-L0-98-009
- **WHEN** the situation arises in the data model
- **THEN** The query tag's startRow attribute is optional.

### Requirement: treat the maxRows attribute of the query (LDG-L0-98-010)
ID: SWHJ9-R-1945
Recovered from: LDG-L0-98-010
The system SHALL treat the `maxRows` attribute of the `query` tag as optional.

#### Scenario: LDG-L0-98-010 behaviour
- **GIVEN** the situation described by record LDG-L0-98-010
- **WHEN** the situation arises in the data model
- **THEN** The query tag's maxRows attribute is optional.

### Requirement: provide an update tag that executes the (LDG-L0-98-011)
ID: SWHJ9-R-1946
Recovered from: LDG-L0-98-011
The system SHALL provide an `update` tag that executes the SQL update given in its body or via the `sql` attribute, with JSP body content.

#### Scenario: LDG-L0-98-011 behaviour
- **GIVEN** the situation described by record LDG-L0-98-011
- **WHEN** the situation arises in the data model
- **THEN** The update tag runs the SQL update given in its body or sql attribute.

### Requirement: treat the var attribute of the update (LDG-L0-98-012)
ID: SWHJ9-R-1947
Recovered from: LDG-L0-98-012
The system SHALL treat the `var` attribute of the `update` tag as optional.

#### Scenario: LDG-L0-98-012 behaviour
- **GIVEN** the situation described by record LDG-L0-98-012
- **WHEN** the situation arises in the data model
- **THEN** The update tag's var attribute is optional.

### Requirement: treat the scope attribute of the update (LDG-L0-98-013)
ID: SWHJ9-R-1948
Recovered from: LDG-L0-98-013
The system SHALL treat the `scope` attribute of the `update` tag as optional.

#### Scenario: LDG-L0-98-013 behaviour
- **GIVEN** the situation described by record LDG-L0-98-013
- **WHEN** the situation arises in the data model
- **THEN** The update tag's scope attribute is optional.

### Requirement: treat the sql attribute of the update (LDG-L0-98-014)
ID: SWHJ9-R-1949
Recovered from: LDG-L0-98-014
The system SHALL treat the `sql` attribute of the `update` tag as optional.

#### Scenario: LDG-L0-98-014 behaviour
- **GIVEN** the situation described by record LDG-L0-98-014
- **WHEN** the situation arises in the data model
- **THEN** The update tag's sql attribute is optional.

### Requirement: treat the dataSource attribute of the update (LDG-L0-98-015)
ID: SWHJ9-R-1950
Recovered from: LDG-L0-98-015
The system SHALL treat the `dataSource` attribute of the `update` tag as optional.

#### Scenario: LDG-L0-98-015 behaviour
- **GIVEN** the situation described by record LDG-L0-98-015
- **WHEN** the situation arises in the data model
- **THEN** The update tag's dataSource attribute is optional.

### Requirement: provide a param tag that sets a (LDG-L0-98-016)
ID: SWHJ9-R-1951
Recovered from: LDG-L0-98-016
The system SHALL provide a `param` tag that sets a parameter in an SQL statement to the specified value, with JSP body content.

#### Scenario: LDG-L0-98-016 behaviour
- **GIVEN** the situation described by record LDG-L0-98-016
- **WHEN** the situation arises in the data model
- **THEN** The param tag sets a value for an SQL statement parameter.

### Requirement: treat the value attribute of the param (LDG-L0-98-017)
ID: SWHJ9-R-1952
Recovered from: LDG-L0-98-017
The system SHALL treat the `value` attribute of the `param` tag as optional.

#### Scenario: LDG-L0-98-017 behaviour
- **GIVEN** the situation described by record LDG-L0-98-017
- **WHEN** the situation arises in the data model
- **THEN** The param tag's value attribute is optional.

### Requirement: provide a dateParam tag that sets an (LDG-L0-98-018)
ID: SWHJ9-R-2994
Recovered from: LDG-L0-98-018
The system SHALL provide a `dateParam` tag that sets an SQL statement parameter to the specified java.util.Date value, with JSP body content. GIVEN `value` and `type` of `dateParam` are also validator expression attributes WHEN the library is used THEN they SHALL be the only attributes with runtime expressions enabled (`true`) in the library.

#### Scenario: LDG-L0-98-018 behaviour
- **GIVEN** the situation described by record LDG-L0-98-018
- **WHEN** the situation arises in the data model
- **THEN** The dateParam tag sets a date parameter in an SQL statement. Its value and type attributes are the only ones in the library accepting runtime expressions.

### Requirement: require the value attribute of the dateParam (LDG-L0-98-019)
ID: SWHJ9-R-1953
Recovered from: LDG-L0-98-019
The system SHALL require the `value` attribute of the `dateParam` tag (`required=true`) and accept runtime expressions for it (`rtexprvalue=true`).

#### Scenario: LDG-L0-98-019 behaviour
- **GIVEN** the situation described by record LDG-L0-98-019
- **WHEN** the situation arises in the data model
- **THEN** The dateParam value attribute is mandatory and can be a runtime expression.

### Requirement: treat the type attribute of the dateParam (LDG-L0-98-020)
ID: SWHJ9-R-1954
Recovered from: LDG-L0-98-020
The system SHALL treat the `type` attribute of the `dateParam` tag as optional (`required=false`) and accept runtime expressions for it (`rtexprvalue=true`).

#### Scenario: LDG-L0-98-020 behaviour
- **GIVEN** the situation described by record LDG-L0-98-020
- **WHEN** the situation arises in the data model
- **THEN** The dateParam type attribute is optional and can be a runtime expression.

### Requirement: provide a setDataSource tag that creates a (LDG-L0-98-021)
ID: SWHJ9-R-1955
Recovered from: LDG-L0-98-021
The system SHALL provide a `setDataSource` tag that creates a simple DataSource suitable only for prototyping, and its body SHALL be empty.

#### Scenario: LDG-L0-98-021 behaviour
- **GIVEN** the situation described by record LDG-L0-98-021
- **WHEN** the situation arises in the data model
- **THEN** The setDataSource tag creates a simple data source meant only for prototyping; it has no body.

### Requirement: treat the var attribute of the setDataSource (LDG-L0-98-022)
ID: SWHJ9-R-1956
Recovered from: LDG-L0-98-022
The system SHALL treat the `var` attribute of the `setDataSource` tag as optional.

#### Scenario: LDG-L0-98-022 behaviour
- **GIVEN** the situation described by record LDG-L0-98-022
- **WHEN** the situation arises in the data model
- **THEN** setDataSource var is optional.

### Requirement: treat the scope attribute of the setDataSource (LDG-L0-98-023)
ID: SWHJ9-R-1957
Recovered from: LDG-L0-98-023
The system SHALL treat the `scope` attribute of the `setDataSource` tag as optional.

#### Scenario: LDG-L0-98-023 behaviour
- **GIVEN** the situation described by record LDG-L0-98-023
- **WHEN** the situation arises in the data model
- **THEN** setDataSource scope is optional.

### Requirement: treat the dataSource attribute of the setDataSource (LDG-L0-98-024)
ID: SWHJ9-R-1958
Recovered from: LDG-L0-98-024
The system SHALL treat the `dataSource` attribute of the `setDataSource` tag as optional.

#### Scenario: LDG-L0-98-024 behaviour
- **GIVEN** the situation described by record LDG-L0-98-024
- **WHEN** the situation arises in the data model
- **THEN** setDataSource dataSource is optional.

### Requirement: treat the driver attribute of the setDataSource (LDG-L0-98-025)
ID: SWHJ9-R-1959
Recovered from: LDG-L0-98-025
The system SHALL treat the `driver` attribute of the `setDataSource` tag as optional.

#### Scenario: LDG-L0-98-025 behaviour
- **GIVEN** the situation described by record LDG-L0-98-025
- **WHEN** the situation arises in the data model
- **THEN** setDataSource driver is optional.

### Requirement: treat the url attribute of the setDataSource (LDG-L0-98-026)
ID: SWHJ9-R-1960
Recovered from: LDG-L0-98-026
The system SHALL treat the `url` attribute of the `setDataSource` tag as optional.

#### Scenario: LDG-L0-98-026 behaviour
- **GIVEN** the situation described by record LDG-L0-98-026
- **WHEN** the situation arises in the data model
- **THEN** setDataSource url is optional.

### Requirement: treat the user attribute of the setDataSource (LDG-L0-98-027)
ID: SWHJ9-R-1961
Recovered from: LDG-L0-98-027
The system SHALL treat the `user` attribute of the `setDataSource` tag as optional.

#### Scenario: LDG-L0-98-027 behaviour
- **GIVEN** the situation described by record LDG-L0-98-027
- **WHEN** the situation arises in the data model
- **THEN** setDataSource user is optional.

### Requirement: treat the password attribute of the setDataSource (LDG-L0-98-028)
ID: SWHJ9-R-1962
Recovered from: LDG-L0-98-028
The system SHALL treat the `password` attribute of the `setDataSource` tag as optional.

#### Scenario: LDG-L0-98-028 behaviour
- **GIVEN** the situation described by record LDG-L0-98-028
- **WHEN** the situation arises in the data model
- **THEN** setDataSource password is optional.

### Requirement: have the library validator check the syntax (LDG-L0-98-029)
ID: SWHJ9-R-0554
Recovered from: LDG-L0-98-029
The system SHALL have the library validator check the syntax of expressions for these tag:attribute combinations: `transaction` dataSource and isolation; `query` sql, dataSource, startRow, maxRows; `update` sql, dataSource; `param` value; `dateParam` value, type; `setDataSource` dataSource, driver, url, user, password.

#### Scenario: LDG-L0-98-029 behaviour
- **GIVEN** the situation described by record LDG-L0-98-029
- **WHEN** the situation arises in the data model
- **THEN** The library validator checks expression syntax for the listed tag attributes.

### Requirement: create a single shared service locator instance (LDG-L1-10-001)
ID: SWHJ9-R-1963
Recovered from: LDG-L1-10-001
The system SHALL create a single shared service locator instance when the locator class is loaded. GIVEN creation of the instance fails with a service locator error WHEN the class is loaded THEN the system SHALL print the failure to the standard error stream, swallow it, and leave the shared instance null so that requesting the instance returns null.

#### Scenario: LDG-L1-10-001 behaviour
- **GIVEN** the situation described by record LDG-L1-10-001
- **WHEN** the situation arises in the data model
- **THEN** The shared service locator is created at start-up. If creation fails, the failure is only logged to standard error and the instance stays empty (null).

### Requirement: on construction of the service locator, open (LDG-L1-10-002)
ID: SWHJ9-R-0555
Recovered from: LDG-L1-10-002
The system SHALL, on construction of the service locator, open a naming context and create an empty synchronized cache map. GIVEN a naming error or any other error occurs during construction WHEN constructing THEN the system SHALL throw a service locator error wrapping the original cause.

#### Scenario: LDG-L1-10-002 behaviour
- **GIVEN** the situation described by record LDG-L1-10-002
- **WHEN** the situation arises in the data model
- **THEN** Building the locator opens a naming context and an empty thread-safe cache. Any failure is wrapped, with its cause, in a service locator error and thrown.

### Requirement: return the cached local home when the (LDG-L1-10-003)
ID: SWHJ9-R-1964
Recovered from: LDG-L1-10-003
The system SHALL return the cached local home when the JNDI name is already cached; otherwise it SHALL look the name up, cache it under that name and return it. GIVEN the lookup or cast fails WHEN getting a local home THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-003 behaviour
- **GIVEN** the situation described by record LDG-L1-10-003
- **WHEN** the situation arises in the data model
- **THEN** A local home is looked up once per name and then reused from the cache. Lookup failures are wrapped in a service locator error.

### Requirement: return the cached remote home when the (LDG-L1-10-004)
ID: SWHJ9-R-0556
Recovered from: LDG-L1-10-004
The system SHALL return the cached remote home when the name is cached; otherwise it SHALL look up the name, narrow it to the given class, cache it and return it. GIVEN the lookup or narrowing fails WHEN getting a remote home THEN the system SHALL throw a service locator error wrapping the cause. GIVEN the cache key is only the JNDI name WHEN a name is already cached THEN the system SHALL return the cached object regardless of the class passed, and a cached object of a different type SHALL cause a class cast error wrapped in a service locator error.

#### Scenario: LDG-L1-10-004 behaviour
- **GIVEN** the situation described by record LDG-L1-10-004
- **WHEN** the situation arises in the data model
- **THEN** Remote homes are cached by name only. A cached name is returned even if a different type is requested, which fails with a wrapped cast error. Lookup failures are wrapped.

### Requirement: return the cached queue connection factory when (LDG-L1-10-005)
ID: SWHJ9-R-1965
Recovered from: LDG-L1-10-005
The system SHALL return the cached queue connection factory when the name is cached; otherwise it SHALL look it up, cache it and return it. GIVEN the lookup fails WHEN getting it THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-005 behaviour
- **GIVEN** the situation described by record LDG-L1-10-005
- **WHEN** the situation arises in the data model
- **THEN** Queue connection factories are cached by name; lookup failures are wrapped in a service locator error.

### Requirement: return the cached queue when the name (LDG-L1-10-006)
ID: SWHJ9-R-1966
Recovered from: LDG-L1-10-006
The system SHALL return the cached queue when the name is cached; otherwise it SHALL look it up, cache it and return it. GIVEN the lookup fails WHEN getting a queue THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-006 behaviour
- **GIVEN** the situation described by record LDG-L1-10-006
- **WHEN** the situation arises in the data model
- **THEN** Queues are cached by name; lookup failures are wrapped in a service locator error.

### Requirement: return the cached topic connection factory when (LDG-L1-10-007)
ID: SWHJ9-R-1967
Recovered from: LDG-L1-10-007
The system SHALL return the cached topic connection factory when the name is cached; otherwise it SHALL look it up, cache it and return it. GIVEN the lookup fails WHEN getting it THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-007 behaviour
- **GIVEN** the situation described by record LDG-L1-10-007
- **WHEN** the situation arises in the data model
- **THEN** Topic connection factories are cached by name; lookup failures are wrapped in a service locator error.

### Requirement: return the cached topic when the name (LDG-L1-10-008)
ID: SWHJ9-R-1968
Recovered from: LDG-L1-10-008
The system SHALL return the cached topic when the name is cached; otherwise it SHALL look it up, cache it and return it. GIVEN the lookup fails WHEN getting a topic THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-008 behaviour
- **GIVEN** the situation described by record LDG-L1-10-008
- **WHEN** the situation arises in the data model
- **THEN** Topics are cached by name; lookup failures are wrapped in a service locator error.

### Requirement: return the cached data source when the (LDG-L1-10-009)
ID: SWHJ9-R-1969
Recovered from: LDG-L1-10-009
The system SHALL return the cached data source when the name is cached; otherwise it SHALL look it up, cache it and return it. GIVEN the lookup fails WHEN getting a data source THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-009 behaviour
- **GIVEN** the situation described by record LDG-L1-10-009
- **WHEN** the situation arises in the data model
- **THEN** Data sources are cached by name; lookup failures are wrapped in a service locator error.

### Requirement: look up the environment entry as a (LDG-L1-10-010)
ID: SWHJ9-R-1970
Recovered from: LDG-L1-10-010
The system SHALL look up the environment entry as a URL on every call, without caching. GIVEN the lookup fails WHEN getting a URL THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-010 behaviour
- **GIVEN** the situation described by record LDG-L1-10-010
- **WHEN** the situation arises in the data model
- **THEN** URL environment entries are looked up fresh each time; failures are wrapped in a service locator error.

### Requirement: look up the boolean environment entry on (LDG-L1-10-011)
ID: SWHJ9-R-0557
Recovered from: LDG-L1-10-011
The system SHALL look up the boolean environment entry on every call and unbox the Boolean result after the try block. GIVEN the lookup fails WHEN getting a boolean THEN the system SHALL throw a service locator error wrapping the cause. GIVEN the lookup returns null or an absent value WHEN getting a boolean THEN the system SHALL throw a null pointer error outside the try block, not wrapped in a service locator error.

#### Scenario: LDG-L1-10-011 behaviour
- **GIVEN** the situation described by record LDG-L1-10-011
- **WHEN** the situation arises in the data model
- **THEN** Boolean settings are looked up each time. Lookup failures are wrapped, but a missing (null) value causes an unwrapped null pointer error.

### Requirement: look up the environment entry as a (LDG-L1-10-012)
ID: SWHJ9-R-1971
Recovered from: LDG-L1-10-012
The system SHALL look up the environment entry as a String on every call, uncached, and return it. GIVEN the lookup fails WHEN getting a string THEN the system SHALL throw a service locator error wrapping the cause.

#### Scenario: LDG-L1-10-012 behaviour
- **GIVEN** the situation described by record LDG-L1-10-012
- **WHEN** the situation arises in the data model
- **THEN** String environment entries are looked up fresh each time; failures are wrapped in a service locator error.

### Requirement: return the shared service locator instance when (LDG-L1-10-013)
ID: SWHJ9-R-0558
Recovered from: LDG-L1-10-013
The system SHALL return the shared service locator instance when it is requested, without any check, so that the result is null if static initialization failed.

#### Scenario: LDG-L1-10-013 behaviour
- **GIVEN** the situation described by record LDG-L1-10-013
- **WHEN** the situation arises in the data model
- **THEN** Asking for the locator returns the shared instance, which is null if start-up creation failed.

### Requirement: WHEN a counter is created with a (LDG-L1-12-001)
ID: SWHJ9-R-0559
Recovered from: LDG-L1-12-001
The system SHALL, WHEN a counter is created with a name, set the counter name to the supplied name and set the count to `0`, accepting any name (null or empty) without validation.

#### Scenario: LDG-L1-12-001 behaviour
- **GIVEN** the situation described by record LDG-L1-12-001
- **WHEN** the situation arises in the data model
- **THEN** A new counter starts at 0 with the given name. Any name is accepted, even empty or missing.

### Requirement: WHEN a counter has been created, take (LDG-L1-12-002)
ID: SWHJ9-R-1972
Recovered from: LDG-L1-12-002
The system SHALL, WHEN a counter has been created, take no further action.

#### Scenario: LDG-L1-12-002 behaviour
- **GIVEN** the situation described by record LDG-L1-12-002
- **WHEN** the situation arises in the data model
- **THEN** Nothing happens after a counter is created.

### Requirement: WHEN the next value of a counter (LDG-L1-12-003)
ID: SWHJ9-R-0560
Recovered from: LDG-L1-12-003
The system SHALL, WHEN the next value of a counter is requested, increment the stored count by `1`, save it, and return the counter name followed directly by the new count as text with no separator (e.g. name followed by `1` on the first call). GIVEN the count is an int, THEN no overflow check is made.

#### Scenario: LDG-L1-12-003 behaviour
- **GIVEN** the situation described by record LDG-L1-12-003
- **WHEN** the situation arises in the data model
- **THEN** Each request for the next value adds 1 to the counter and returns the name immediately followed by the new number, with no separator. Overflow is not checked.

### Requirement: WHEN the entity context of a counter (LDG-L1-12-004)
ID: SWHJ9-R-1973
Recovered from: LDG-L1-12-004
The system SHALL, WHEN the entity context of a counter is unset, clear the stored context reference.

#### Scenario: LDG-L1-12-004 behaviour
- **GIVEN** the situation described by record LDG-L1-12-004
- **WHEN** the situation arises in the data model
- **THEN** When the counter's container context is removed, the stored reference is cleared.

### Requirement: take no action on remove, activate, passivate (LDG-L1-12-005)
ID: SWHJ9-R-1974
Recovered from: LDG-L1-12-005
The system SHALL take no action on remove, activate, passivate, store or load of a counter, and SHALL never reject a remove.

#### Scenario: LDG-L1-12-005 behaviour
- **GIVEN** the situation described by record LDG-L1-12-005
- **WHEN** the situation arises in the data model
- **THEN** Removing, activating, passivating, storing or loading a counter does nothing extra, and removal is always allowed.

### Requirement: WHEN an XML document editor factory is (LDG-L1-12-006)
ID: SWHJ9-R-1975
Recovered from: LDG-L1-12-006
The system SHALL, WHEN an XML document editor factory is constructed without arguments, create it with an empty catalog.

#### Scenario: LDG-L1-12-006 behaviour
- **GIVEN** the situation described by record LDG-L1-12-006
- **WHEN** the situation arises in the data model
- **THEN** A factory created with no arguments has no schema mappings.

### Requirement: WHEN the factory is constructed with a (LDG-L1-12-007)
ID: SWHJ9-R-2995
Recovered from: LDG-L1-12-007
The system SHALL, WHEN the factory is constructed with a catalog URL, load the catalog properties from the URL stream. GIVEN reading fails, THEN the system SHALL raise an XML document error with message `Can''t load from resource: ` followed by the URL, wrapping the IO error. GIVEN the URL is null, THEN a NullPointerException SHALL propagate unwrapped.

#### Scenario: LDG-L1-12-007 behaviour
- **GIVEN** the situation described by record LDG-L1-12-007
- **WHEN** the situation arises in the data model
- **THEN** The factory loads its mappings from a catalog URL. A read failure gives the error "Can''t load from resource: " plus the URL. A missing URL causes an unwrapped null-pointer error.

### Requirement: WHEN the schema URI has a mapped (LDG-L1-12-008)
ID: SWHJ9-R-1976
Recovered from: LDG-L1-12-008
The system SHALL, WHEN the schema URI has a mapped class name in the catalog, create and return an editor of that class. GIVEN no mapping exists for the schema URI, THEN the system SHALL raise an XML document error with message `No mapping for schema: ` followed by the URI, with no wrapped exception.

#### Scenario: LDG-L1-12-008 behaviour
- **GIVEN** the situation described by record LDG-L1-12-008
- **WHEN** the situation arises in the data model
- **THEN** An editor is created from the class mapped to the schema. Without a mapping, the error is "No mapping for schema: " plus the URI.

### Requirement: WHEN instantiating an editor by class name (LDG-L1-12-009)
ID: SWHJ9-R-1977
Recovered from: LDG-L1-12-009
The system SHALL, WHEN instantiating an editor by class name, load the class and create a new instance. GIVEN any failure, THEN the system SHALL raise an XML document error with message `Can''t instantiate XDE: ` followed by the class name, wrapping the cause.

#### Scenario: LDG-L1-12-009 behaviour
- **GIVEN** the situation described by record LDG-L1-12-009
- **WHEN** the situation arises in the data model
- **THEN** An editor is created from its class name. Any failure gives the error "Can''t instantiate XDE: " plus the class name.

### Requirement: WHEN the entity context of a counter (LDG-L1-12-010)
ID: SWHJ9-R-0561
Recovered from: LDG-L1-12-010
The system SHALL, WHEN the entity context of a counter is set, store the supplied context reference.

#### Scenario: LDG-L1-12-010 behaviour
- **GIVEN** the situation described by record LDG-L1-12-010
- **WHEN** the situation arises in the data model
- **THEN** The counter keeps the container context it is given.

### Requirement: use UTF-8 as the default encoding for (LDG-L1-13-001)
ID: SWHJ9-R-1978
Recovered from: LDG-L1-13-001
The system SHALL use `UTF-8` as the default encoding for XML documents.

#### Scenario: LDG-L1-13-001 behaviour
- **GIVEN** the situation described by record LDG-L1-13-001
- **WHEN** the situation arises in the data model
- **THEN** XML documents default to UTF-8 encoding.

### Requirement: locate XML schemas under the directory path (LDG-L1-13-002)
ID: SWHJ9-R-1979
Recovered from: LDG-L1-13-002
The system SHALL locate XML schemas under the directory path `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/`.

#### Scenario: LDG-L1-13-002 behaviour
- **GIVEN** the situation described by record LDG-L1-13-002
- **WHEN** the situation arises in the data model
- **THEN** Schemas are loaded from a fixed directory path.

### Requirement: use http://java.sun.com/xml/jaxp/properties/schemaLanguage as the JAXP schema language (LDG-L1-13-003)
ID: SWHJ9-R-1980
Recovered from: LDG-L1-13-003
The system SHALL use `http://java.sun.com/xml/jaxp/properties/schemaLanguage` as the JAXP schema language property.

#### Scenario: LDG-L1-13-003 behaviour
- **GIVEN** the situation described by record LDG-L1-13-003
- **WHEN** the situation arises in the data model
- **THEN** The JAXP schema language property name is fixed.

### Requirement: use http://java.sun.com/xml/jaxp/properties/schemaSource as the JAXP schema source (LDG-L1-13-004)
ID: SWHJ9-R-1981
Recovered from: LDG-L1-13-004
The system SHALL use `http://java.sun.com/xml/jaxp/properties/schemaSource` as the JAXP schema source property.

#### Scenario: LDG-L1-13-004 behaviour
- **GIVEN** the situation described by record LDG-L1-13-004
- **WHEN** the situation arises in the data model
- **THEN** The JAXP schema source property name is fixed.

### Requirement: use http://www.w3.org/2001/XMLSchema as the W3C XML schema (LDG-L1-13-005)
ID: SWHJ9-R-1982
Recovered from: LDG-L1-13-005
The system SHALL use `http://www.w3.org/2001/XMLSchema` as the W3C XML schema constant.

#### Scenario: LDG-L1-13-005 behaviour
- **GIVEN** the situation described by record LDG-L1-13-005
- **WHEN** the situation arises in the data model
- **THEN** The W3C XML schema constant is fixed.

### Requirement: use xsi:schemaLocation as the schema location qualified (LDG-L1-13-006)
ID: SWHJ9-R-1983
Recovered from: LDG-L1-13-006
The system SHALL use `xsi:schemaLocation` as the schema location qualified name.

#### Scenario: LDG-L1-13-006 behaviour
- **GIVEN** the situation described by record LDG-L1-13-006
- **WHEN** the situation arises in the data model
- **THEN** The schema location attribute name is fixed.

### Requirement: use http://www.w3.org/2001/XMLSchema-instance as the schema instance namespace (LDG-L1-13-007)
ID: SWHJ9-R-1984
Recovered from: LDG-L1-13-007
The system SHALL use `http://www.w3.org/2001/XMLSchema-instance` as the schema instance namespace.

#### Scenario: LDG-L1-13-007 behaviour
- **GIVEN** the situation described by record LDG-L1-13-007
- **WHEN** the situation arises in the data model
- **THEN** The schema instance namespace is fixed.

### Requirement: use http://xml.org/sax/features/namespace-prefixes as the SAX namespace-prefixes feature (LDG-L1-13-008)
ID: SWHJ9-R-1985
Recovered from: LDG-L1-13-008
The system SHALL use `http://xml.org/sax/features/namespace-prefixes` as the SAX namespace-prefixes feature.

#### Scenario: LDG-L1-13-008 behaviour
- **GIVEN** the situation described by record LDG-L1-13-008
- **WHEN** the situation arises in the data model
- **THEN** The SAX namespace-prefixes feature name is fixed.

### Requirement: the system SHALL throw an error with (LDG-L1-13-009)
ID: SWHJ9-R-0562
Recovered from: LDG-L1-13-009
GIVEN an attribute is not optional WHEN the attribute lookup returns null THEN the system SHALL throw an error with message `Attribute <name> of <tag> expected.`; otherwise it SHALL return the value, possibly an empty string. (Absent attributes yield an empty string, so the error is effectively never raised.)

#### Scenario: LDG-L1-13-009 behaviour
- **GIVEN** the situation described by record LDG-L1-13-009
- **WHEN** the situation arises in the data model
- **THEN** A required attribute that is null raises an error; otherwise its value is returned, even if empty.

### Requirement: the system SHALL throw an error with (LDG-L1-13-010)
ID: SWHJ9-R-0563
Recovered from: LDG-L1-13-010
GIVEN an integer attribute WHEN parsing fails, including an empty, absent or null attribute, THEN the system SHALL throw an error with message `<tag>/@<name> attribute: value format error.` carrying the cause; the missing-attribute error SHALL pass through unchanged.

#### Scenario: LDG-L1-13-010 behaviour
- **GIVEN** the situation described by record LDG-L1-13-010
- **WHEN** the situation arises in the data model
- **THEN** A non-integer attribute value raises a format error.

### Requirement: the system SHALL return it; otherwise it (LDG-L1-13-011)
ID: SWHJ9-R-1986
Recovered from: LDG-L1-13-011
GIVEN a first-child lookup WHEN the first element child (the only one examined) has the given tag name THEN the system SHALL return it; otherwise it SHALL throw `<name> element expected as first child of <tag>.` if not optional, or return null if optional.

#### Scenario: LDG-L1-13-011 behaviour
- **GIVEN** the situation described by record LDG-L1-13-011
- **WHEN** the situation arises in the data model
- **THEN** Only the first element child is checked for the expected tag.

### Requirement: return the first child element matching the (LDG-L1-13-012)
ID: SWHJ9-R-1987
Recovered from: LDG-L1-13-012
The system SHALL return the first child element matching the given tag name from among all children; GIVEN none matches WHEN not optional THEN it SHALL throw `<name> element expected as child of <tag>.`, and WHEN optional THEN return null.

#### Scenario: LDG-L1-13-012 behaviour
- **GIVEN** the situation described by record LDG-L1-13-012
- **WHEN** the situation arises in the data model
- **THEN** Finds the first matching child element anywhere among the children.

### Requirement: return the first following sibling element with (LDG-L1-13-013)
ID: SWHJ9-R-1988
Recovered from: LDG-L1-13-013
The system SHALL return the first following sibling element with the given name (defaulting to the element's own tag), skipping non-matching siblings; GIVEN none exists WHEN not optional THEN it SHALL throw `<name> element expected after <tag>.`, and WHEN optional THEN return null.

#### Scenario: LDG-L1-13-013 behaviour
- **GIVEN** the situation described by record LDG-L1-13-013
- **WHEN** the situation arises in the data model
- **THEN** Finds the next sibling element with a matching name, skipping others.

### Requirement: return the next element sibling only if (LDG-L1-13-014)
ID: SWHJ9-R-0564
Recovered from: LDG-L1-13-014
The system SHALL return the next element sibling only if its tag matches; otherwise it SHALL throw `<name> element expected after <tag>.` if not optional, or return null if optional.

#### Scenario: LDG-L1-13-014 behaviour
- **GIVEN** the situation described by record LDG-L1-13-014
- **WHEN** the situation arises in the data model
- **THEN** Only the immediately next element sibling is checked.

### Requirement: return the concatenation of text and CDATA (LDG-L1-13-015)
ID: SWHJ9-R-0565
Recovered from: LDG-L1-13-015
The system SHALL return the concatenation of text and CDATA children of an element; GIVEN the content is empty WHEN not optional THEN it SHALL throw `<tag> element: content expected.`; WHEN optional THEN it SHALL return an empty string with no error; WHEN a DOM exception occurs while reading text data THEN it SHALL be silently ignored.

#### Scenario: LDG-L1-13-015 behaviour
- **GIVEN** the situation described by record LDG-L1-13-015
- **WHEN** the situation arises in the data model
- **THEN** Element text is returned; empty required content is an error.

### Requirement: the system SHALL throw <tag> element: content (LDG-L1-13-016)
ID: SWHJ9-R-0566
Recovered from: LDG-L1-13-016
GIVEN integer content WHEN it is not a valid integer THEN the system SHALL throw `<tag> element: content format error.` wrapping the cause; GIVEN optional content is empty THEN the empty string SHALL be parsed and the same error thrown, so optional has no effect for numeric content.

#### Scenario: LDG-L1-13-016 behaviour
- **GIVEN** the situation described by record LDG-L1-13-016
- **WHEN** the situation arises in the data model
- **THEN** Invalid or empty integer content raises a format error.

### Requirement: the system SHALL throw <tag> element: content (LDG-L1-13-017)
ID: SWHJ9-R-1989
Recovered from: LDG-L1-13-017
GIVEN float content WHEN it is not a valid float THEN the system SHALL throw `<tag> element: content format error.` wrapping the cause.

#### Scenario: LDG-L1-13-017 behaviour
- **GIVEN** the situation described by record LDG-L1-13-017
- **WHEN** the situation arises in the data model
- **THEN** Invalid float content raises a format error.

### Requirement: the system SHALL throw Attribute <name> of (LDG-L1-13-018)
ID: SWHJ9-R-0567
Recovered from: LDG-L1-13-018
GIVEN a namespaced attribute is not optional WHEN the lookup returns null THEN the system SHALL throw `Attribute <name> of <tag> expected.` (effectively never, since absent attributes yield an empty string).

#### Scenario: LDG-L1-13-018 behaviour
- **GIVEN** the situation described by record LDG-L1-13-018
- **WHEN** the situation arises in the data model
- **THEN** A null required namespaced attribute raises an error.

### Requirement: the system SHALL throw <tag>/@<name> attribute: value (LDG-L1-13-019)
ID: SWHJ9-R-1990
Recovered from: LDG-L1-13-019
GIVEN a namespaced attribute WHEN it is not a valid integer THEN the system SHALL throw `<tag>/@<name> attribute: value format error.` wrapping the cause.

#### Scenario: LDG-L1-13-019 behaviour
- **GIVEN** the situation described by record LDG-L1-13-019
- **WHEN** the situation arises in the data model
- **THEN** Non-integer namespaced attribute raises a format error.

### Requirement: return the first element child when its (LDG-L1-13-020)
ID: SWHJ9-R-0568
Recovered from: LDG-L1-13-020
The system SHALL return the first element child when its local name and namespace URI match; otherwise it SHALL throw `<name> element expected as first child of <tag>.` if not optional, or return null if optional. GIVEN the child has a null namespace URI or local name THEN a null-pointer error occurs.

#### Scenario: LDG-L1-13-020 behaviour
- **GIVEN** the situation described by record LDG-L1-13-020
- **WHEN** the situation arises in the data model
- **THEN** Namespace-aware first-child check.

### Requirement: prevent instantiation of the XML utility class (LDG-L1-13-021)
ID: SWHJ9-R-1991
Recovered from: LDG-L1-13-021
The system SHALL prevent instantiation of the XML utility class from outside the class.

#### Scenario: LDG-L1-13-021 behaviour
- **GIVEN** the situation described by record LDG-L1-13-021
- **WHEN** the situation arises in the data model
- **THEN** The utility class cannot be instantiated externally.

### Requirement: return an attribute value as a string (LDG-L1-13-022)
ID: SWHJ9-R-1992
Recovered from: LDG-L1-13-022
The system SHALL return an attribute value as a string using the same optional flag as the generic attribute lookup; GIVEN the value is null and not optional THEN it SHALL throw `Attribute <name> of <tag> expected.`

#### Scenario: LDG-L1-13-022 behaviour
- **GIVEN** the situation described by record LDG-L1-13-022
- **WHEN** the situation arises in the data model
- **THEN** String attribute access delegates to the generic lookup.

### Requirement: return an element''s text content as a (LDG-L1-13-023)
ID: SWHJ9-R-1993
Recovered from: LDG-L1-13-023
The system SHALL return an element''s text content as a string using the same optional flag as the generic content lookup; GIVEN the content is empty and not optional THEN it SHALL throw `<tag> element: content expected.`

#### Scenario: LDG-L1-13-023 behaviour
- **GIVEN** the situation described by record LDG-L1-13-023
- **WHEN** the situation arises in the data model
- **THEN** String content access delegates to the generic lookup.

### Requirement: return a namespaced attribute value as a (LDG-L1-13-024)
ID: SWHJ9-R-1994
Recovered from: LDG-L1-13-024
The system SHALL return a namespaced attribute value as a string using the same optional flag as the namespace attribute lookup; GIVEN the value is null and not optional THEN it SHALL throw `Attribute <name> of <tag> expected.`

#### Scenario: LDG-L1-13-024 behaviour
- **GIVEN** the situation described by record LDG-L1-13-024
- **WHEN** the situation arises in the data model
- **THEN** Namespaced string attribute access delegates to the namespace lookup.

### Requirement: the system SHALL use the element's own (LDG-L1-13-025)
ID: SWHJ9-R-0569
Recovered from: LDG-L1-13-025
GIVEN a sibling lookup without a name THEN the system SHALL use the element's own tag name.

#### Scenario: LDG-L1-13-025 behaviour
- **GIVEN** the situation described by record LDG-L1-13-025
- **WHEN** the situation arises in the data model
- **THEN** Sibling lookup defaults to the element's own tag name.

### Requirement: when parsing an XML source without a (LDG-L1-14-001)
ID: SWHJ9-R-0570
Recovered from: LDG-L1-14-001
The system SHALL, when parsing an XML source without a system id, set the system id to the schemas directory path so relative URIs resolve. The system SHALL wrap any exception raised while building the parser or parsing the source in an XML document exception. GIVEN validation is on WHEN the document type public id does not match the expected public id THEN the system SHALL throw an XML document exception with message `Document not of type: ` followed by the expected public id. GIVEN validation is off THEN the system SHALL skip the document type check and return the document. The system SHALL build the parser with the validating flag, an error handler and a custom entity resolver built from the catalog URL.

#### Scenario: LDG-L1-14-001 behaviour
- **GIVEN** the situation described by record LDG-L1-14-001
- **WHEN** the situation arises in the data model
- **THEN** XML documents are parsed with relative references resolved against the schemas directory. Parse failures become a single XML document error. When validating, a document of the wrong type is rejected with `Document not of type: ` plus the expected id. Without validation no type check is done.

### Requirement: on a fatal parse error while parsing (LDG-L1-14-002)
ID: SWHJ9-R-1995
Recovered from: LDG-L1-14-002
The system SHALL, on a fatal parse error while parsing an XML document, print `[Fatal Error]: ` followed by the message to stderr and rethrow the parse exception. The system SHALL only log warnings (`[Warning]: `) and errors (`[Error]: `) and continue parsing.

#### Scenario: LDG-L1-14-002 behaviour
- **GIVEN** the situation described by record LDG-L1-14-002
- **WHEN** the situation arises in the data model
- **THEN** Fatal XML parse errors are printed and abort parsing; warnings and errors are logged and parsing goes on.

### Requirement: create a namespace-aware document builder. GIVEN any (LDG-L1-14-003)
ID: SWHJ9-R-1996
Recovered from: LDG-L1-14-003
The system SHALL create a namespace-aware document builder. GIVEN any exception occurs creating it THEN the system SHALL print the stack trace and throw an XML document exception wrapping the cause.

#### Scenario: LDG-L1-14-003 behaviour
- **GIVEN** the situation described by record LDG-L1-14-003
- **WHEN** the situation arises in the data model
- **THEN** Document builders are namespace-aware; creation failures are reported as an XML document error.

### Requirement: when creating a parser with a catalog (LDG-L1-14-004)
ID: SWHJ9-R-1997
Recovered from: LDG-L1-14-004
The system SHALL, when creating a parser with a catalog URL, delegate to parser creation using a new entity resolver built from that URL.

#### Scenario: LDG-L1-14-004 behaviour
- **GIVEN** the situation described by record LDG-L1-14-004
- **WHEN** the situation arises in the data model
- **THEN** A parser created from a catalog URL uses an entity resolver built from that URL.

### Requirement: when XSD support is true, set the (LDG-L1-14-005)
ID: SWHJ9-R-0571
Recovered from: LDG-L1-14-005
The system SHALL, when XSD support is true, set the W3C XML schema language and the schema source mapped via the resolver; GIVEN an unrecognized-property failure THEN the system SHALL print it to stderr and ignore it. The system SHALL always make the parser validating per the flag and namespace-aware, enable the namespace-prefixes feature (ignoring a SAX exception on it) and set the entity resolver. GIVEN any exception creating the parser THEN the system SHALL print the stack trace and throw an XML document exception wrapping the cause. WHEN the SAX parser reports a warning or error THEN the system SHALL print `[Warning]: ` or `[Error]: ` plus the message to stderr and continue.

#### Scenario: LDG-L1-14-005 behaviour
- **GIVEN** the situation described by record LDG-L1-14-005
- **WHEN** the situation arises in the data model
- **THEN** Parsers are configured for schema validation when requested, are namespace-aware, tolerate unsupported settings, and log warnings and errors without stopping.

### Requirement: on a fatal error in the SAX (LDG-L1-14-006)
ID: SWHJ9-R-1998
Recovered from: LDG-L1-14-006
The system SHALL, on a fatal error in the SAX parser, print `[Fatal Error]: ` and rethrow the parse exception, and SHALL only log warnings and errors.

#### Scenario: LDG-L1-14-006 behaviour
- **GIVEN** the situation described by record LDG-L1-14-006
- **WHEN** the situation arises in the data model
- **THEN** Fatal SAX errors are printed and rethrown; warnings and errors are only logged.

### Requirement: return a new empty document from a (LDG-L1-14-007)
ID: SWHJ9-R-1999
Recovered from: LDG-L1-14-007
The system SHALL return a new empty document from a namespace-aware builder when creating a document.

#### Scenario: LDG-L1-14-007 behaviour
- **GIVEN** the situation described by record LDG-L1-14-007
- **WHEN** the situation arises in the data model
- **THEN** Creating a document yields a new empty document.

### Requirement: return a new transformer when creating one (LDG-L1-14-008)
ID: SWHJ9-R-2000
Recovered from: LDG-L1-14-008
The system SHALL return a new transformer when creating one. GIVEN an exception THEN the system SHALL print the stack trace and throw an XML document exception wrapping the cause.

#### Scenario: LDG-L1-14-008 behaviour
- **GIVEN** the situation described by record LDG-L1-14-008
- **WHEN** the situation arises in the data model
- **THEN** Transformer creation failures are reported as an XML document error.

### Requirement: the system SHALL accept it only if (LDG-L1-14-009)
ID: SWHJ9-R-2001
Recovered from: LDG-L1-14-009
GIVEN a document has a doctype THEN the system SHALL accept it only if its public id is non-null and equals the expected public id. GIVEN a document has no doctype THEN the system SHALL accept it (`true`).

#### Scenario: LDG-L1-14-009 behaviour
- **GIVEN** the situation described by record LDG-L1-14-009
- **WHEN** the situation arises in the data model
- **THEN** A document passes the type check when its public id matches, or when it has no doctype.

### Requirement: the system SHALL print Warning: or Error (LDG-L1-14-013)
ID: SWHJ9-R-0572
Recovered from: LDG-L1-14-013
WHEN the parser reports a warning or error during XML document parsing THEN the system SHALL print `[Warning]: ` or `[Error]: ` plus the message to stderr and continue.

#### Scenario: LDG-L1-14-013 behaviour
- **GIVEN** the situation described by record LDG-L1-14-013
- **WHEN** the situation arises in the data model
- **THEN** Parse warnings and errors are logged and parsing continues.

### Requirement: evaluate the body of the input tag (LDG-L1-17-001)
ID: SWHJ9-R-2002
Recovered from: LDG-L1-17-001
The system SHALL evaluate the body of the input tag as buffered content when the tag starts.

#### Scenario: LDG-L1-17-001 behaviour
- **GIVEN** the situation described by record LDG-L1-17-001
- **WHEN** the situation arises in the data model
- **THEN** The body of an input tag is buffered when the tag begins.

### Requirement: at the end of an input tag (LDG-L1-17-002)
ID: SWHJ9-R-2003
Recovered from: LDG-L1-17-002
The system SHALL, at the end of an input tag, GIVEN the tag is inside a form tag and a validation attribute is set, register the field name and type with the form as a validated field. The system SHALL always emit an element starting with `<input`, including ` type="<type>"`, and ending with `>`. WHEN size > 0 THEN it SHALL add ` size="`; WHEN name is not null THEN it SHALL add ` name="`; WHEN value is not null THEN it SHALL add ` value="` with the value not escaped.

#### Scenario: LDG-L1-17-002 behaviour
- **GIVEN** the situation described by record LDG-L1-17-002
- **WHEN** the situation arises in the data model
- **THEN** Input tag registers validated fields with the enclosing form and renders an input element with optional size, name and unescaped value attributes.

### Requirement: WHEN cssClass is not null, add class=" (LDG-L1-17-003)
ID: SWHJ9-R-0573
Recovered from: LDG-L1-17-003
The system SHALL, WHEN cssClass is not null, add ` class="`, and WHEN maxlength > 0, add ` maxlength="`. WHEN an IOException occurs writing output THEN the system SHALL raise a tag exception with message prefixed `InputTag: `. After every end tag, whether or not an error occurred, the system SHALL reset value, name, type, size, validation, maxlength and cssClass to null/`0`. GIVEN the type attribute is not set, WHEN the tag ends THEN the system SHALL emit ` type="null"` literally, with no default or validation.

#### Scenario: LDG-L1-17-003 behaviour
- **GIVEN** the situation described by record LDG-L1-17-003
- **WHEN** the situation arises in the data model
- **THEN** Class and maxlength attributes are optional, write errors raise a tag exception, attributes reset after each use, and a missing type renders as the literal null.

### Requirement: WHEN the end tag is processed normally (LDG-L1-17-004)
ID: SWHJ9-R-0574
Recovered from: LDG-L1-17-004
The system SHALL, WHEN the end tag is processed normally, evaluate the rest of the page, and SHALL emit attributes in the order size, type, name, value, class, maxlength.

#### Scenario: LDG-L1-17-004 behaviour
- **GIVEN** the situation described by record LDG-L1-17-004
- **WHEN** the situation arises in the data model
- **THEN** Page continues after the input tag; attributes appear in a fixed order.

### Requirement: WHEN the option value is non-blank and (LDG-L1-17-005)
ID: SWHJ9-R-0575
Recovered from: LDG-L1-17-005
The system SHALL, WHEN the option value is non-blank and body text is non-blank, add an option to the enclosing select with the value and body text as label. WHEN the value is non-blank and body text is blank THEN it SHALL add the option using the value as label. WHEN the value is null or blank THEN it SHALL add no option, clear the body and skip it. GIVEN no enclosing select tag and a non-blank value, THEN a NullPointerException occurs because the select is not null-checked.

#### Scenario: LDG-L1-17-005 behaviour
- **GIVEN** the situation described by record LDG-L1-17-005
- **WHEN** the situation arises in the data model
- **THEN** Option tags add choices to the enclosing select; blank values add nothing; missing select fails.

### Requirement: WHEN the body text is non-blank, set (LDG-L1-17-006)
ID: SWHJ9-R-0576
Recovered from: LDG-L1-17-006
The system SHALL, WHEN the body text is non-blank, set the selected value on the enclosing select to the untrimmed body text and skip the body; the body SHALL be cleared either way.

#### Scenario: LDG-L1-17-006 behaviour
- **GIVEN** the situation described by record LDG-L1-17-006
- **WHEN** the situation arises in the data model
- **THEN** Selected tag sets the select's chosen value from its body text.

### Requirement: WHEN a screens registry is constructed, create (LDG-L1-17-007)
ID: SWHJ9-R-2004
Recovered from: LDG-L1-17-007
The system SHALL, WHEN a screens registry is constructed, create an empty screen map and an empty template map and store the default template.

#### Scenario: LDG-L1-17-007 behaviour
- **GIVEN** the situation described by record LDG-L1-17-007
- **WHEN** the situation arises in the data model
- **THEN** New screens registry starts empty with a default template.

### Requirement: GIVEN a screen name already present, replace (LDG-L1-17-008)
ID: SWHJ9-R-2005
Recovered from: LDG-L1-17-008
The system SHALL, GIVEN a screen name already present, replace it with the new screen.

#### Scenario: LDG-L1-17-008 behaviour
- **GIVEN** the situation described by record LDG-L1-17-008
- **WHEN** the situation arises in the data model
- **THEN** Adding a screen with an existing name replaces it.

### Requirement: GIVEN a template name already present, replace (LDG-L1-17-009)
ID: SWHJ9-R-2006
Recovered from: LDG-L1-17-009
The system SHALL, GIVEN a template name already present, replace it with the new URL.

#### Scenario: LDG-L1-17-009 behaviour
- **GIVEN** the situation described by record LDG-L1-17-009
- **WHEN** the situation arises in the data model
- **THEN** Adding a template with an existing name replaces it.

### Requirement: return the screen WHEN defined; otherwise it (LDG-L1-17-010)
ID: SWHJ9-R-2007
Recovered from: LDG-L1-17-010
The system SHALL return the screen WHEN defined; otherwise it SHALL write `Screens Error: Screen <name> not defined.` to stderr and return null.

#### Scenario: LDG-L1-17-010 behaviour
- **GIVEN** the situation described by record LDG-L1-17-010
- **WHEN** the situation arises in the data model
- **THEN** Looking up an undefined screen logs an error and returns nothing.

### Requirement: return whether the screen name is defined (LDG-L1-17-011)
ID: SWHJ9-R-2008
Recovered from: LDG-L1-17-011
The system SHALL return whether the screen name is defined.

#### Scenario: LDG-L1-17-011 behaviour
- **GIVEN** the situation described by record LDG-L1-17-011
- **WHEN** the situation arises in the data model
- **THEN** Reports whether a screen is defined.

### Requirement: return whether the template name is defined (LDG-L1-17-012)
ID: SWHJ9-R-2009
Recovered from: LDG-L1-17-012
The system SHALL return whether the template name is defined.

#### Scenario: LDG-L1-17-012 behaviour
- **GIVEN** the situation described by record LDG-L1-17-012
- **WHEN** the situation arises in the data model
- **THEN** Reports whether a template is defined.

### Requirement: WHEN the screen is defined and its (LDG-L1-17-013)
ID: SWHJ9-R-2010
Recovered from: LDG-L1-17-013
The system SHALL, WHEN the screen is defined and its template name is non-null and registered, return that template URL; if the screen''s template is null or unregistered it SHALL return the default template. WHEN the screen is not defined THEN it SHALL log `Screens:getTemplate() error: Screen <name> not defined.` to stderr and return null.

#### Scenario: LDG-L1-17-013 behaviour
- **GIVEN** the situation described by record LDG-L1-17-013
- **WHEN** the situation arises in the data model
- **THEN** Template lookup falls back to the default; undefined screens log an error.

### Requirement: produce a string form of the form (LDG-L1-17-014)
ID: SWHJ9-R-2011
Recovered from: LDG-L1-17-014
The system SHALL produce a string form of the form `[Screens: defaultTemplate=<default>, screenMap=<screens>, templateMap=<templates>]`.

#### Scenario: LDG-L1-17-014 behaviour
- **GIVEN** the situation described by record LDG-L1-17-014
- **WHEN** the situation arises in the data model
- **THEN** String form lists default template, screen map and template map.

### Requirement: when the category details populator is constructed (LDG-L1-6-002)
ID: SWHJ9-R-2012
Recovered from: LDG-L1-6-002
The system SHALL, when the category details populator is constructed with only the SQL map, use the category XML root tag `XML_CATEGORY`.

#### Scenario: LDG-L1-6-002 behaviour
- **GIVEN** the situation described by record LDG-L1-6-002
- **WHEN** the situation arises in the data model
- **THEN** Category detail loading defaults to the category XML root tag.

### Requirement: when the category populator is constructed, store (LDG-L1-6-003)
ID: SWHJ9-R-2013
Recovered from: LDG-L1-6-003
The system SHALL, when the category populator is constructed, store the root tag and SQL map and create a category details populator with the category tag `XML_CATEGORY`.

#### Scenario: LDG-L1-6-003 behaviour
- **GIVEN** the situation described by record LDG-L1-6-003
- **WHEN** the situation arises in the data model
- **THEN** The category loader remembers its root tag and SQL and prepares a category details loader.

### Requirement: when the contact info populator is constructed (LDG-L1-6-004)
ID: SWHJ9-R-2014
Recovered from: LDG-L1-6-004
The system SHALL, when the contact info populator is constructed, store the root tag and create an address populator with the same root tag.

#### Scenario: LDG-L1-6-004 behaviour
- **GIVEN** the situation described by record LDG-L1-6-004
- **WHEN** the situation arises in the data model
- **THEN** The contact info loader uses the same root tag for its address loader.

### Requirement: return, from the contact info populator check (LDG-L1-6-005)
ID: SWHJ9-R-0577
Recovered from: LDG-L1-6-005
The system SHALL return, from the contact info populator check, the result of the address populator's check.

#### Scenario: LDG-L1-6-005 behaviour
- **GIVEN** the situation described by record LDG-L1-6-005
- **WHEN** the situation arises in the data model
- **THEN** The contact info seed check gives the address check result.

### Requirement: return false from the customer populator check (LDG-L1-6-006)
ID: SWHJ9-R-2015
Recovered from: LDG-L1-6-006
The system SHALL return `false` from the customer populator check WHEN no customers are found (null or empty), and `true` WHEN at least one customer exists. GIVEN any exception during lookup or finder WHEN the check runs THEN the system SHALL swallow it and return `false`.

#### Scenario: LDG-L1-6-006 behaviour
- **GIVEN** the situation described by record LDG-L1-6-006
- **WHEN** the situation arises in the data model
- **THEN** Customer seed data counts as present only if at least one customer exists; any error counts as absent.

### Requirement: when the item details populator is constructed (LDG-L1-6-007)
ID: SWHJ9-R-2016
Recovered from: LDG-L1-6-007
The system SHALL, when the item details populator is constructed with the SQL map, use the item XML root tag `XML_ITEM`.

#### Scenario: LDG-L1-6-007 behaviour
- **GIVEN** the situation described by record LDG-L1-6-007
- **WHEN** the situation arises in the data model
- **THEN** Item detail loading defaults to the item XML root tag.

### Requirement: when the item populator is constructed, store (LDG-L1-6-008)
ID: SWHJ9-R-2017
Recovered from: LDG-L1-6-008
The system SHALL, when the item populator is constructed, store the root tag and SQL map and create an item details populator with `XML_ITEM`.

#### Scenario: LDG-L1-6-008 behaviour
- **GIVEN** the situation described by record LDG-L1-6-008
- **WHEN** the situation arises in the data model
- **THEN** The item loader remembers its root tag and SQL and prepares an item details loader.

### Requirement: WHEN parameter names are non-null, bind each (LDG-L1-6-009)
ID: SWHJ9-R-0578
Recovered from: LDG-L1-6-009
The system SHALL, WHEN parameter names are non-null, bind each handler value as a string at position i+1 in order. The system SHALL return true if the executed statement's result set has a row, otherwise true if the update count is greater than 0, otherwise false, and close the statement. GIVEN a SQLException WHEN the statement runs THEN the system SHALL throw a populate exception carrying the SQL statement and the cause, and the statement is not closed.

#### Scenario: LDG-L1-6-009 behaviour
- **GIVEN** the situation described by record LDG-L1-6-009
- **WHEN** the situation arises in the data model
- **THEN** Seed SQL runs with values bound in order and reports whether it found or changed rows. A database error is reported with the SQL text.

### Requirement: print a statement by splitting it on (LDG-L1-6-010)
ID: SWHJ9-R-0579
Recovered from: LDG-L1-6-010
The system SHALL print a statement by splitting it on `?`, printing each `?` replaced by the handler value for the next parameter name (unquoted) and other text as-is, then printing `;` and a newline. GIVEN more `?` than parameter names, or null parameter names WHEN printing THEN the system SHALL fail with an uncaught runtime exception (array index out of bounds or null pointer).

#### Scenario: LDG-L1-6-010 behaviour
- **GIVEN** the situation described by record LDG-L1-6-010
- **WHEN** the situation arises in the data model
- **THEN** Printed SQL has values substituted for placeholders and ends with a semicolon. Mismatched parameters cause an unhandled error.

### Requirement: when the product details populator is constructed (LDG-L1-6-011)
ID: SWHJ9-R-2018
Recovered from: LDG-L1-6-011
The system SHALL, when the product details populator is constructed with the SQL map, use the product XML root tag `XML_PRODUCT`.

#### Scenario: LDG-L1-6-011 behaviour
- **GIVEN** the situation described by record LDG-L1-6-011
- **WHEN** the situation arises in the data model
- **THEN** Product detail loading defaults to the product XML root tag.

### Requirement: when the product populator is constructed, store (LDG-L1-6-012)
ID: SWHJ9-R-2019
Recovered from: LDG-L1-6-012
The system SHALL, when the product populator is constructed, store the root tag and SQL map and create a product details populator with `XML_PRODUCT`.

#### Scenario: LDG-L1-6-012 behaviour
- **GIVEN** the situation described by record LDG-L1-6-012
- **WHEN** the situation arises in the data model
- **THEN** The product loader remembers its root tag and SQL and prepares a product details loader.

### Requirement: when the user populator is constructed by (LDG-L1-6-013)
ID: SWHJ9-R-2020
Recovered from: LDG-L1-6-013
The system SHALL, when the user populator is constructed by default, use the users XML root tag `XML_USERS`.

#### Scenario: LDG-L1-6-013 behaviour
- **GIVEN** the situation described by record LDG-L1-6-013
- **WHEN** the situation arises in the data model
- **THEN** User loading defaults to the users XML root tag.

### Requirement: return false from the user populator check (LDG-L1-6-014)
ID: SWHJ9-R-2021
Recovered from: LDG-L1-6-014
The system SHALL return `false` from the user populator check WHEN there are no users (null or empty), and `true` otherwise. GIVEN any exception WHEN the check runs THEN the system SHALL swallow it and return `false`.

#### Scenario: LDG-L1-6-014 behaviour
- **GIVEN** the situation described by record LDG-L1-6-014
- **WHEN** the situation arises in the data model
- **THEN** User seed data counts as present only if users exist; any error counts as absent.

### Requirement: default the lazy-instantiation flag to false when (LDG-L1-6-015)
ID: SWHJ9-R-2022
Recovered from: LDG-L1-6-015
The system SHALL default the lazy-instantiation flag to `false` when the XML database handler is constructed with three arguments.

#### Scenario: LDG-L1-6-015 behaviour
- **GIVEN** the situation described by record LDG-L1-6-015
- **WHEN** the situation arises in the data model
- **THEN** The petstore data loader does not instantiate lazily by default.

### Requirement: return the supplied default string WHEN the (LDG-L1-6-016)
ID: SWHJ9-R-2023
Recovered from: LDG-L1-6-016
The system SHALL return the supplied default string WHEN the looked-up value is null.

#### Scenario: LDG-L1-6-016 behaviour
- **GIVEN** the situation described by record LDG-L1-6-016
- **WHEN** the situation arises in the data model
- **THEN** A missing text value falls back to the default.

### Requirement: parse a non-null value as a boolean (LDG-L1-6-017)
ID: SWHJ9-R-2024
Recovered from: LDG-L1-6-017
The system SHALL parse a non-null value as a boolean and return the supplied default WHEN the value is null.

#### Scenario: LDG-L1-6-017 behaviour
- **GIVEN** the situation described by record LDG-L1-6-017
- **WHEN** the situation arises in the data model
- **THEN** A missing true/false value falls back to the default.

### Requirement: return the parsed integer WHEN the value (LDG-L1-6-018)
ID: SWHJ9-R-2025
Recovered from: LDG-L1-6-018
The system SHALL return the parsed integer WHEN the value is non-null and numeric. GIVEN a null or non-numeric value THEN the system SHALL swallow the number format error and return the default.

#### Scenario: LDG-L1-6-018 behaviour
- **GIVEN** the situation described by record LDG-L1-6-018
- **WHEN** the situation arises in the data model
- **THEN** A missing or non-numeric number falls back to the default.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-001)
ID: SWHJ9-R-0580
Recovered from: LDG-L1-9-001
The system SHALL fail with a lookup error wrapping the original cause when creating the initial naming context fails. GIVEN creation raises a naming error WHEN the locator is constructed THEN the system SHALL raise a lookup error carrying the naming error as its cause, with no message set by the locator. GIVEN creation raises any other exception WHEN the locator is constructed THEN the system SHALL raise a lookup error wrapping that exception.

#### Scenario: LDG-L1-9-001 behaviour
- **GIVEN** the situation described by record LDG-L1-9-001
- **WHEN** the situation arises in the data model
- **THEN** If the naming context cannot be created, the locator fails with a lookup error that carries the original cause. No message is set by the locator.

### Requirement: return a successful lookup result cast to (LDG-L1-9-002)
ID: SWHJ9-R-0581
Recovered from: LDG-L1-9-002
The system SHALL return a successful lookup result cast to the expected type, with no caching, and each locator instance SHALL have its own naming context.

#### Scenario: LDG-L1-9-002 behaviour
- **GIVEN** the situation described by record LDG-L1-9-002
- **WHEN** the situation arises in the data model
- **THEN** Every successful lookup (queue, topic, data source, URL, string and others) returns the object as the expected type. Nothing is cached, and each locator instance has its own naming context.

### Requirement: return the local home lookup result cast (LDG-L1-9-003)
ID: SWHJ9-R-0582
Recovered from: LDG-L1-9-003
The system SHALL return the local home lookup result cast to the local home type. GIVEN the lookup raises a naming error WHEN looking up a local home by name THEN the system SHALL fail with a lookup error wrapping it. GIVEN the lookup raises any other exception, including a wrong-type cast failure, WHEN looking up a local home THEN the system SHALL fail with a lookup error wrapping it.

#### Scenario: LDG-L1-9-003 behaviour
- **GIVEN** the situation described by record LDG-L1-9-003
- **WHEN** the situation arises in the data model
- **THEN** A local home lookup returns the object as a local home. Naming errors and other errors, including a wrong type, fail with a lookup error wrapping the cause.

### Requirement: look up a remote home by name (LDG-L1-9-004)
ID: SWHJ9-R-0583
Recovered from: LDG-L1-9-004
The system SHALL look up a remote home by name, narrow the reference to the given class and return it as a remote home. GIVEN the lookup raises a naming error WHEN looking up a remote home THEN the system SHALL fail with a lookup error wrapping it. GIVEN the lookup or narrowing raises any other exception WHEN looking up a remote home THEN the system SHALL fail with a lookup error wrapping it.

#### Scenario: LDG-L1-9-004 behaviour
- **GIVEN** the situation described by record LDG-L1-9-004
- **WHEN** the situation arises in the data model
- **THEN** A remote home lookup finds the object, narrows it to the requested class and returns it. Any failure becomes a lookup error wrapping the cause.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-005)
ID: SWHJ9-R-2026
Recovered from: LDG-L1-9-005
The system SHALL fail with a lookup error wrapping the cause when the queue connection factory lookup raises a naming error or any other exception.

#### Scenario: LDG-L1-9-005 behaviour
- **GIVEN** the situation described by record LDG-L1-9-005
- **WHEN** the situation arises in the data model
- **THEN** If the queue connection factory cannot be found, the lookup fails with a lookup error wrapping the cause.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-006)
ID: SWHJ9-R-2027
Recovered from: LDG-L1-9-006
The system SHALL fail with a lookup error wrapping the cause when the queue lookup raises a naming error or any other exception.

#### Scenario: LDG-L1-9-006 behaviour
- **GIVEN** the situation described by record LDG-L1-9-006
- **WHEN** the situation arises in the data model
- **THEN** If the queue cannot be found, the lookup fails with a lookup error wrapping the cause.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-007)
ID: SWHJ9-R-2028
Recovered from: LDG-L1-9-007
The system SHALL fail with a lookup error wrapping the cause when the topic connection factory lookup raises a naming error or any other exception.

#### Scenario: LDG-L1-9-007 behaviour
- **GIVEN** the situation described by record LDG-L1-9-007
- **WHEN** the situation arises in the data model
- **THEN** If the topic connection factory cannot be found, the lookup fails with a lookup error wrapping the cause.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-008)
ID: SWHJ9-R-2029
Recovered from: LDG-L1-9-008
The system SHALL fail with a lookup error wrapping the cause when the topic lookup raises a naming error or any other exception.

#### Scenario: LDG-L1-9-008 behaviour
- **GIVEN** the situation described by record LDG-L1-9-008
- **WHEN** the situation arises in the data model
- **THEN** If the topic cannot be found, the lookup fails with a lookup error wrapping the cause.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-009)
ID: SWHJ9-R-2030
Recovered from: LDG-L1-9-009
The system SHALL fail with a lookup error wrapping the cause when the data source lookup raises a naming error or any other exception.

#### Scenario: LDG-L1-9-009 behaviour
- **GIVEN** the situation described by record LDG-L1-9-009
- **WHEN** the situation arises in the data model
- **THEN** If the data source cannot be found, the lookup fails with a lookup error wrapping the cause.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-010)
ID: SWHJ9-R-2031
Recovered from: LDG-L1-9-010
The system SHALL fail with a lookup error wrapping the cause when the URL environment entry lookup raises a naming error or any other exception.

#### Scenario: LDG-L1-9-010 behaviour
- **GIVEN** the situation described by record LDG-L1-9-010
- **WHEN** the situation arises in the data model
- **THEN** If a URL setting cannot be found, the lookup fails with a lookup error wrapping the cause.

### Requirement: return the boolean value of a Boolean (LDG-L1-9-011)
ID: SWHJ9-R-0584
Recovered from: LDG-L1-9-011
The system SHALL return the boolean value of a Boolean environment entry on a successful lookup. GIVEN the entry lookup returns null WHEN the value is unboxed THEN the system SHALL raise an unwrapped null-pointer error, not a lookup error. GIVEN the lookup raises a naming error THEN the system SHALL fail with a lookup error wrapping it. GIVEN the lookup raises any other exception THEN the system SHALL fail with a lookup error wrapping it.

#### Scenario: LDG-L1-9-011 behaviour
- **GIVEN** the situation described by record LDG-L1-9-011
- **WHEN** the situation arises in the data model
- **THEN** A boolean setting is returned as true or false. A missing (null) entry causes a raw null-pointer error rather than a lookup error. Other failures become a lookup error wrapping the cause.

### Requirement: fail with a lookup error wrapping the (LDG-L1-9-012)
ID: SWHJ9-R-2032
Recovered from: LDG-L1-9-012
The system SHALL fail with a lookup error wrapping the cause when the string environment entry lookup raises a naming error or any other exception.

#### Scenario: LDG-L1-9-012 behaviour
- **GIVEN** the situation described by record LDG-L1-9-012
- **WHEN** the situation arises in the data model
- **THEN** If a string setting cannot be found, the lookup fails with a lookup error wrapping the cause.

### Requirement: read the populate servlet configuration from init (LDG-L10-2-001)
ID: SWHJ9-R-2033
Recovered from: LDG-L10-2-001
The system SHALL read the populate servlet configuration from init parameters named `PopulateSQL`, `PopulateData` and `Database`.

#### Scenario: LDG-L10-2-001 behaviour
- **GIVEN** the situation described by record LDG-L10-2-001
- **WHEN** the situation arises in the data model
- **THEN** The data populate tool is configured by three settings: SQL file, data file and database type.

### Requirement: GIVEN an init parameter is absent, default (LDG-L10-2-002)
ID: SWHJ9-R-2034
Recovered from: LDG-L10-2-002
The system SHALL, GIVEN an init parameter is absent, default the SQL path to `/populate/PopulateSQL.xml`, the data path to `/populate/Populate-UTF8.xml` and the database to `cloudscape`.

#### Scenario: LDG-L10-2-002 behaviour
- **GIVEN** the situation described by record LDG-L10-2-002
- **WHEN** the situation arises in the data model
- **THEN** Missing settings fall back to the default SQL file, data file and the cloudscape database.

### Requirement: control populate and redirection through request parameters (LDG-L10-2-003)
ID: SWHJ9-R-2035
Recovered from: LDG-L10-2-003
The system SHALL control populate and redirection through request parameters `success_page`, `error_page` and `forcefully` and the header `Referer`.

#### Scenario: LDG-L10-2-003 behaviour
- **GIVEN** the situation described by record LDG-L10-2-003
- **WHEN** the situation arises in the data model
- **THEN** The populate request accepts success page, error page and forced-mode parameters, and uses the Referer header.

### Requirement: recognise in the SQL XML the elements (LDG-L10-2-004)
ID: SWHJ9-R-2036
Recovered from: LDG-L10-2-004
The system SHALL recognise in the SQL XML the elements `DatabaseStatements` (attribute `database`), `TableStatements` (attribute `table`), `CreateStatement`, `InsertStatement`, `DropStatement` and `CheckStatement`.

#### Scenario: LDG-L10-2-004 behaviour
- **GIVEN** the situation described by record LDG-L10-2-004
- **WHEN** the situation arises in the data model
- **THEN** The SQL definition file uses a fixed set of element and attribute names.

### Requirement: on init, use the defaults for any (LDG-L10-2-005)
ID: SWHJ9-R-2996
Recovered from: LDG-L10-2-005
The system SHALL, on init, use the defaults for any missing database, data path and SQL path (database `cloudscape`) and load the SQL statements with a validating, namespace-aware parser. WHEN any exception occurs during init THEN the system SHALL fail init. GIVEN the configured database has no section in the SQL file, WHEN init runs THEN no statements SHALL be loaded and init SHALL still succeed.

#### Scenario: LDG-L10-2-005 behaviour
- **GIVEN** the situation described by record LDG-L10-2-005
- **WHEN** the situation arises in the data model
- **THEN** Startup loads SQL statements using defaults when needed; any error fails startup, but a missing database section does not.

### Requirement: handle a GET request the same as (LDG-L10-2-006)
ID: SWHJ9-R-2037
Recovered from: LDG-L10-2-006
The system SHALL handle a GET request the same as a POST request.

#### Scenario: LDG-L10-2-006 behaviour
- **GIVEN** the situation described by record LDG-L10-2-006
- **WHEN** the situation arises in the data model
- **THEN** GET and POST behave identically.

### Requirement: on every request, invalidate the HTTP session (LDG-L10-2-007)
ID: SWHJ9-R-0585
Recovered from: LDG-L10-2-007
The system SHALL, on every request, invalidate the HTTP session (creating one first if none exists, because EJB references are no longer valid) before populating, and SHALL force populate only when `forcefully` parses as true. GIVEN the data is already populated and not forced, WHEN populate succeeds THEN nothing SHALL be reloaded and the result SHALL NOT be reported to the caller (the populate return value is ignored).

#### Scenario: LDG-L10-2-007 behaviour
- **GIVEN** the situation described by record LDG-L10-2-007
- **WHEN** the situation arises in the data model
- **THEN** Each request resets the session, then populates; forced reload only on request; no result is reported.

### Requirement: WHEN populate fails and no error_page is (LDG-L10-2-008)
ID: SWHJ9-R-0586
Recovered from: LDG-L10-2-008
The system SHALL, WHEN populate fails and no `error_page` is given, print the root cause message to stderr and throw an error with message prefix `Populate exception occured :`. WHEN populate fails and `error_page` is given THEN the system SHALL redirect to the error page and then continue into the success/Referer redirect logic, which may attempt a second redirect (raising an IllegalStateException after commit). WHEN `success_page` is given THEN the system SHALL redirect to it; ELSE WHEN `Referer` is given THEN redirect to the Referer; if neither, no redirect.

#### Scenario: LDG-L10-2-008 behaviour
- **GIVEN** the situation described by record LDG-L10-2-008
- **WHEN** the situation arises in the data model
- **THEN** Failures show an error or redirect to the error page; success redirects to the success page or Referer.

### Requirement: throw a populate error WHEN XML reader (LDG-L10-2-009)
ID: SWHJ9-R-0587
Recovered from: LDG-L10-2-009
The system SHALL throw a populate error WHEN XML reader creation fails. WHEN not forced THEN the system SHALL check catalog, customers and users and treat the data as already populated only if all are true, ignoring a check error (treated as not populated). WHEN forced or not already populated THEN the system SHALL drop and create the catalog tables and parse the data file with the user, customer and catalog populators chained on the reader.

#### Scenario: LDG-L10-2-009 behaviour
- **GIVEN** the situation described by record LDG-L10-2-009
- **WHEN** the situation arises in the data model
- **THEN** Populate checks existing data, and if needed recreates tables and loads users, customers and catalog.

### Requirement: wrap any exception while setting up or (LDG-L10-2-010)
ID: SWHJ9-R-0588
Recovered from: LDG-L10-2-010
The system SHALL wrap any exception while setting up or parsing the data file in a populate error, while drop/create table failures propagate as thrown. WHEN a connection is not null THEN the system SHALL close it in a finally step and ignore close errors.

#### Scenario: LDG-L10-2-010 behaviour
- **GIVEN** the situation described by record LDG-L10-2-010
- **WHEN** the situation arises in the data model
- **THEN** Parsing errors are wrapped; table failures are not; connections always closed.

### Requirement: WHEN the datasource lookup or connection fails (LDG-L10-2-011)
ID: SWHJ9-R-2038
Recovered from: LDG-L10-2-011
The system SHALL, WHEN the datasource lookup or connection fails, raise a populate error with message `Can't get catalog data source connection`.

#### Scenario: LDG-L10-2-011 behaviour
- **GIVEN** the situation described by record LDG-L10-2-011
- **WHEN** the situation arises in the data model
- **THEN** A connection failure reports a fixed message.

### Requirement: WHEN a redirect path starts with // (LDG-L10-2-012)
ID: SWHJ9-R-2039
Recovered from: LDG-L10-2-012
The system SHALL, WHEN a redirect path starts with `//`, redirect to the URL resolved against the request URL with the path minus its first character. WHEN the path does not start with `//` THEN the system SHALL redirect to the context path plus the path, adding `/` if the path lacks a leading `/`.

#### Scenario: LDG-L10-2-012 behaviour
- **GIVEN** the situation described by record LDG-L10-2-012
- **WHEN** the situation arises in the data model
- **THEN** Redirect paths are resolved either against the request URL or the application context.

### Requirement: resolve a resource path to a URL (LDG-L10-2-013)
ID: SWHJ9-R-2040
Recovered from: LDG-L10-2-013
The system SHALL resolve a resource path to a URL string: use the path WHEN it is a valid URL; otherwise the servlet context resource URL if found, otherwise the raw path.

#### Scenario: LDG-L10-2-013 behaviour
- **GIVEN** the situation described by record LDG-L10-2-013
- **WHEN** the situation arises in the data model
- **THEN** Resource paths resolve to a URL, falling back to the raw path.

### Requirement: interrupt parsing once the selected database section (LDG-L10-2-014)
ID: SWHJ9-R-2041
Recovered from: LDG-L10-2-014
The system SHALL interrupt parsing once the selected database section ends, and SHALL ignore that interruption.

#### Scenario: LDG-L10-2-014 behaviour
- **GIVEN** the situation described by record LDG-L10-2-014
- **WHEN** the situation arises in the data model
- **THEN** SQL loading stops after the chosen database section.

### Requirement: start collecting statements WHEN a DatabaseStatements element (LDG-L10-2-015)
ID: SWHJ9-R-0589
Recovered from: LDG-L10-2-015
The system SHALL start collecting statements WHEN a `DatabaseStatements` element has a `database` attribute equal to the configured database. WHEN a `TableStatements` element occurs inside the selected database THEN it SHALL record the `table` attribute as the current table. WHEN a Create, Insert, Drop or Check statement element starts THEN it SHALL set the operation to create, insert, drop or check and clear the buffer. GIVEN a `DatabaseStatements` element lacks the `database` attribute, THEN a NullPointerException occurs and init fails (wrapped by init).

#### Scenario: LDG-L10-2-015 behaviour
- **GIVEN** the situation described by record LDG-L10-2-015
- **WHEN** the situation arises in the data model
- **THEN** The SQL file is read element by element for the selected database; a missing database attribute fails startup.

### Requirement: append text to the statement WHEN inside (LDG-L10-2-016)
ID: SWHJ9-R-2042
Recovered from: LDG-L10-2-016
The system SHALL append text to the statement WHEN inside the selected entry with a table and operation set.

#### Scenario: LDG-L10-2-016 behaviour
- **GIVEN** the situation described by record LDG-L10-2-016
- **WHEN** the situation arises in the data model
- **THEN** Statement text is accumulated while reading.

### Requirement: stop parsing at the end of DatabaseStatements (LDG-L10-2-017)
ID: SWHJ9-R-2043
Recovered from: LDG-L10-2-017
The system SHALL stop parsing at the end of `DatabaseStatements`, clear the table at the end of `TableStatements`, and at the end of a statement element store the statement text under a key built from the operation and table, then reset the buffer and operation.

#### Scenario: LDG-L10-2-017 behaviour
- **GIVEN** the situation described by record LDG-L10-2-017
- **WHEN** the situation arises in the data model
- **THEN** End of elements finalises statements and stops parsing at the database section end.

### Requirement: WHEN the parser is in the ready (LDG-L10-3-001)
ID: SWHJ9-R-2044
Recovered from: LDG-L10-3-001
The system SHALL, WHEN the parser is in the ready state and a start element matches the configured element tag, enter the parsing state, clear the values map, and store each normalized attribute under the key `<element>/@<attr>`. GIVEN lazy instantiation is set, WHEN the matched element starts, THEN the system SHALL create the entity immediately and return without passing the start event to the superclass. GIVEN creation fails with a populate error at element start, THEN the system SHALL rethrow it as a SAX error carrying the same message and the root cause.

#### Scenario: LDG-L10-3-001 behaviour
- **GIVEN** the situation described by record LDG-L10-3-001
- **WHEN** the situation arises in the data model
- **THEN** When the data loader reaches the start of a record element it begins collecting that record's attributes. With lazy instantiation the record is created straight away. A creation failure is reported as a parsing error with the same message and cause.

### Requirement: WHEN the parser is in the off (LDG-L10-3-002)
ID: SWHJ9-R-2997
Recovered from: LDG-L10-3-002
The system SHALL, WHEN the parser is in the off state and the start element is the root tag, switch to the ready state and clear the context. The system SHALL, WHEN the state is ready after these checks (including a root element that just switched from off, and non-target elements), store each normalized attribute in the context under `<element>/@<attr>`. The system SHALL pass the start event to the superclass when the state is ready or off, and SHALL NOT pass it while in the parsing state. GIVEN the state is off and the element is not the root tag, THEN the system SHALL NOT store its attributes but SHALL still pass the start event to the superclass.

#### Scenario: LDG-L10-3-002 behaviour
- **GIVEN** the situation described by record LDG-L10-3-002
- **WHEN** the situation arises in the data model
- **THEN** The loader starts listening at the root element, clearing its context. Attributes of elements are kept while it is listening. Elements before the root are ignored but still passed on. Start events are not passed on while a record is being collected.

### Requirement: WHEN an element ends in the ready (LDG-L10-3-003)
ID: SWHJ9-R-0590
Recovered from: LDG-L10-3-003
The system SHALL, WHEN an element ends in the ready state, switch to the off state if it is the root tag; otherwise store the buffered text in the context under the element name and clear the buffer. The system SHALL, WHEN an element ends in the parsing state and equals the element tag, create the entity if lazy instantiation is not set or update it if it is set, then return to the ready state and clear the buffer; other elements ending in the parsing state SHALL store their buffer text into the values. GIVEN create or update fails with a populate error at element end, THEN the system SHALL rethrow it as a SAX error with the message and root cause and SHALL NOT reset the state to ready.

#### Scenario: LDG-L10-3-003 behaviour
- **GIVEN** the situation described by record LDG-L10-3-003
- **WHEN** the situation arises in the data model
- **THEN** At the end of a record element the loader saves the record, creating it or, if already created lazily, updating it, then goes back to listening. Text of inner elements is kept. Failures are reported as parsing errors and the loader stays in its record state.

### Requirement: pass the end event to the superclass (LDG-L10-3-004)
ID: SWHJ9-R-0591
Recovered from: LDG-L10-3-004
The system SHALL pass the end event to the superclass when the state is not parsing after processing. GIVEN the state is ready and the end element is the root tag, THEN the system SHALL switch to the off state and pass the end event to the superclass.

#### Scenario: LDG-L10-3-004 behaviour
- **GIVEN** the situation described by record LDG-L10-3-004
- **WHEN** the situation arises in the data model
- **THEN** End events are passed on unless a record is being collected, including the end of the root element.

### Requirement: the system SHALL run no action and (LDG-L11-1-004)
ID: SWHJ9-R-2045
Recovered from: LDG-L11-1-004
GIVEN an event has no action class name (`null`), WHEN the event is processed, THEN the system SHALL run no action and return a `null` response. WHEN the action class name is already cached, THEN the system SHALL reuse the cached action; otherwise it SHALL instantiate the class by name and cache it. GIVEN loading the action fails, WHEN the event is processed, THEN the system SHALL write `StateMachine: error loading ` followed by the error to standard error, continue with no action and return a `null` response.

#### Scenario: LDG-L11-1-004 behaviour
- **GIVEN** the situation described by record LDG-L11-1-004
- **WHEN** the situation arises in the data model
- **THEN** Events without an action do nothing and return nothing. Actions are created once and reused. If an action cannot be loaded, an error is logged and nothing is returned.

### Requirement: the system SHALL propagate the exception to (LDG-L11-1-005)
ID: SWHJ9-R-0592
Recovered from: LDG-L11-1-005
WHEN an action was loaded, the system SHALL initialise it with the state machine, then run its start step, then perform the event, then run its end step, in that order, and return the response from the perform step. GIVEN the initialise, start, perform or end step throws, WHEN the action runs, THEN the system SHALL propagate the exception to the caller without catching it and SHALL skip the end step.

#### Scenario: LDG-L11-1-005 behaviour
- **GIVEN** the situation described by record LDG-L11-1-005
- **WHEN** the situation arises in the data model
- **THEN** A loaded action is initialised, started, performed and ended in order, and the result of performing is returned. Errors in these steps are not handled, are passed to the caller, and skip the end step.

### Requirement: when an account populator is created, store (LDG-L2-4-002)
ID: SWHJ9-R-2046
Recovered from: LDG-L2-4-002
The system SHALL, when an account populator is created, store the given root tag and create a contact info populator and a credit card populator using the same root tag.

#### Scenario: LDG-L2-4-002 behaviour
- **GIVEN** the situation described by record LDG-L2-4-002
- **WHEN** the situation arises in the data model
- **THEN** The account data loader keeps its root tag and creates contact and credit card loaders with the same tag.

### Requirement: construct the category populator using the categories (LDG-L2-4-003)
ID: SWHJ9-R-2047
Recovered from: LDG-L2-4-003
The system SHALL construct the category populator using the categories XML root tag `XML_CATEGORIES` and the given SQL statements map. GIVEN construction fails WHEN constructing THEN a populate error may propagate.

#### Scenario: LDG-L2-4-003 behaviour
- **GIVEN** the situation described by record LDG-L2-4-003
- **WHEN** the situation arises in the data model
- **THEN** The category data loader is built with the categories XML root tag and the supplied SQL statements; populate errors may escape.

### Requirement: construct the item populator using the items (LDG-L2-4-004)
ID: SWHJ9-R-2048
Recovered from: LDG-L2-4-004
The system SHALL construct the item populator using the items XML root tag `XML_ITEMS` and the given SQL map. GIVEN construction fails WHEN constructing THEN a populate error may propagate.

#### Scenario: LDG-L2-4-004 behaviour
- **GIVEN** the situation described by record LDG-L2-4-004
- **WHEN** the situation arises in the data model
- **THEN** The item data loader is built with the items XML root tag and the supplied SQL; populate errors may escape.

### Requirement: construct the product populator using the products (LDG-L2-4-005)
ID: SWHJ9-R-2049
Recovered from: LDG-L2-4-005
The system SHALL construct the product populator using the products XML root tag `XML_PRODUCTS` and the given SQL map. GIVEN construction fails WHEN constructing THEN a populate error may propagate.

#### Scenario: LDG-L2-4-005 behaviour
- **GIVEN** the situation described by record LDG-L2-4-005
- **WHEN** the situation arises in the data model
- **THEN** The product data loader is built with the products XML root tag and the supplied SQL; populate errors may escape.

### Requirement: WHEN a SQL statement exists for the (LDG-L2-4-006)
ID: SWHJ9-R-2050
Recovered from: LDG-L2-4-006
The system SHALL, WHEN a SQL statement exists for the requested key, execute it with the parameter names and handler and return its result. GIVEN no statement exists for the key WHEN executing THEN the system SHALL raise a populate error with message `No statement found for: <key>`.

#### Scenario: LDG-L2-4-006 behaviour
- **GIVEN** the situation described by record LDG-L2-4-006
- **WHEN** the situation arises in the data model
- **THEN** A known SQL key is executed and its result returned; an unknown key fails with ''No statement found for: <key>''.

### Requirement: WHEN a statement exists for the key (LDG-L2-4-007)
ID: SWHJ9-R-0593
Recovered from: LDG-L2-4-007
The system SHALL, WHEN a statement exists for the key in the SQL statements map, delegate to the statement-printing routine with the statement, parameter names and handler and return nothing. GIVEN no statement exists for the key WHEN printing THEN the system SHALL raise a populate error with message `No statement found for: <key>`.

#### Scenario: LDG-L2-4-007 behaviour
- **GIVEN** the situation described by record LDG-L2-4-007
- **WHEN** the situation arises in the data model
- **THEN** Printing a known SQL key delegates to the print routine; an unknown key fails with ''No statement found for: <key>''. The substitution and printing itself is not shown in this code.

### Requirement: WHEN the profile home is not yet (LDG-L2-4-008)
ID: SWHJ9-R-2051
Recovered from: LDG-L2-4-008
The system SHALL, WHEN the profile home is not yet cached, look up the profile home and then create a profile with language, favorite category, my list and banner preferences. GIVEN any exception during lookup or creation WHEN creating a profile THEN the system SHALL raise a populate error wrapping the cause with message `Could not create: <message>`.

#### Scenario: LDG-L2-4-008 behaviour
- **GIVEN** the situation described by record LDG-L2-4-008
- **WHEN** the situation arises in the data model
- **THEN** Profile loading creates a profile with language, favorite category, my-list and banner preferences; any failure is reported as ''Could not create: <message>''.

### Requirement: on every user creation call, find the (LDG-L2-4-009)
ID: SWHJ9-R-0594
Recovered from: LDG-L2-4-009
The system SHALL, on every user creation call, find the user by primary key and remove it, ignoring any exception, then always create the user and return it; the home lookup runs only when the home is not cached. GIVEN an existing user with the same id cannot be found or removed WHEN creating THEN the exception SHALL be silently swallowed and creation SHALL proceed. GIVEN any exception during lookup or creation WHEN creating THEN the system SHALL raise a populate error wrapping the cause with message `Could not create: <message>`.

#### Scenario: LDG-L2-4-009 behaviour
- **GIVEN** the situation described by record LDG-L2-4-009
- **WHEN** the situation arises in the data model
- **THEN** Creating a user first tries to delete any existing one with the same id, ignoring failures, then creates it; lookup/create failures are reported as ''Could not create: <message>''.

### Requirement: WHEN a generator instance is created, look (LDG-L2-7-010)
ID: SWHJ9-R-2052
Recovered from: LDG-L2-7-010
The system SHALL, WHEN a generator instance is created, look up the Counter local home at `java:comp/env/ejb/Counter`. GIVEN the lookup fails THEN the system SHALL fail with an EJBException whose message is `UniqueIdGeneratorEJB Got naming exception! ` followed by the naming message.

#### Scenario: LDG-L2-7-010 behaviour
- **GIVEN** the situation described by record LDG-L2-7-010
- **WHEN** the situation arises in the data model
- **THEN** The id generator locates the Counter data home at startup; failure gives a message starting `UniqueIdGeneratorEJB Got naming exception! `.

### Requirement: WHEN a unique id is requested for (LDG-L2-7-011)
ID: SWHJ9-R-2053
Recovered from: LDG-L2-7-011
The system SHALL, WHEN a unique id is requested for a prefix, return the next value of the counter named by the prefix.

#### Scenario: LDG-L2-7-011 behaviour
- **GIVEN** the situation described by record LDG-L2-7-011
- **WHEN** the situation arises in the data model
- **THEN** Each prefix has its own counter; requesting an id returns the counter's next value.

### Requirement: GIVEN no counter with the name exists (LDG-L2-7-012)
ID: SWHJ9-R-2998
Recovered from: LDG-L2-7-012
The system SHALL, GIVEN no counter with the name exists, create a new counter with that name. GIVEN counter creation fails THEN the system SHALL fail with an EJBException with message `Could not create counter ` + name + `. Error: ` + message. GIVEN concurrent requests for a new prefix, the find-then-create is not synchronized, so both may try to create and the loser''s creation may fail with that EJBException.

#### Scenario: LDG-L2-7-012 behaviour
- **GIVEN** the situation described by record LDG-L2-7-012
- **WHEN** the situation arises in the data model
- **THEN** Missing counters are created on demand; creation failure gives an error message, and simultaneous first requests for a new prefix can fail.

### Requirement: perform no action when the container sets (LDG-L2-7-015)
ID: SWHJ9-R-2054
Recovered from: LDG-L2-7-015
The system SHALL perform no action when the container sets the session context, removes, activates or passivates the unique id generator session bean.

#### Scenario: LDG-L2-7-015 behaviour
- **GIVEN** the situation described by record LDG-L2-7-015
- **WHEN** the situation arises in the data model
- **THEN** Lifecycle callbacks of the id generator do nothing.

### Requirement: return the first child element, scanning children (LDG-L2-8-001)
ID: SWHJ9-R-2055
Recovered from: LDG-L2-8-001
The system SHALL return the first child element, scanning children in order, that has the given local name and namespace URI. GIVEN no matching child exists WHEN the child is not optional THEN the system SHALL fail with an XML document error `<name> element expected as child of <parent tag name>.`. GIVEN no matching child exists WHEN the child is optional THEN the system SHALL return null.

#### Scenario: LDG-L2-8-001 behaviour
- **GIVEN** the situation described by record LDG-L2-8-001
- **WHEN** the situation arises in the data model
- **THEN** Finds the first child element with a given name and namespace; if none, it fails with a message naming the element and parent, unless the child is optional, in which case it returns nothing.

### Requirement: find a later sibling element with the (LDG-L2-8-002)
ID: SWHJ9-R-2056
Recovered from: LDG-L2-8-002
The system SHALL find a later sibling element with the same namespace and local name as the given element.

#### Scenario: LDG-L2-8-002 behaviour
- **GIVEN** the situation described by record LDG-L2-8-002
- **WHEN** the situation arises in the data model
- **THEN** Finds a later sibling with the same name and namespace as the given element.

### Requirement: return the first following element sibling matching (LDG-L2-8-003)
ID: SWHJ9-R-2057
Recovered from: LDG-L2-8-003
The system SHALL return the first following element sibling matching the given name and namespace, skipping non-matching elements. GIVEN no match exists WHEN the sibling is not optional THEN the system SHALL fail with an XML document error `<name> element expected after <tag>.`. GIVEN no match exists WHEN the sibling is optional THEN the system SHALL return null.

#### Scenario: LDG-L2-8-003 behaviour
- **GIVEN** the situation described by record LDG-L2-8-003
- **WHEN** the situation arises in the data model
- **THEN** Searches all following siblings for a match, skipping others; fails with a message if none is found and it is required, otherwise returns nothing.

### Requirement: look for the immediately next element sibling (LDG-L2-8-004)
ID: SWHJ9-R-2966
Recovered from: LDG-L2-8-004
The system SHALL look for the immediately next element sibling, the first element sibling only, with the same namespace and local name as the given element.

#### Scenario: LDG-L2-8-004 behaviour
- **GIVEN** the situation described by record LDG-L2-8-004
- **WHEN** the situation arises in the data model
- **THEN** Looks only at the very next element sibling, matching on the element's own name and namespace.

### Requirement: return the first element sibling after the (LDG-L2-8-005)
ID: SWHJ9-R-0595
Recovered from: LDG-L2-8-005
The system SHALL return the first element sibling after the given element when it has the requested local name and namespace URI, skipping non-element siblings and stopping the search at the first element sibling that does not match, so later matching siblings are not found. GIVEN no match exists WHEN the sibling is not optional THEN the system SHALL fail with an XML document error `<name> element expected after <tagName>.`. GIVEN no match exists WHEN the sibling is optional THEN the system SHALL return null.

#### Scenario: LDG-L2-8-005 behaviour
- **GIVEN** the situation described by record LDG-L2-8-005
- **WHEN** the situation arises in the data model
- **THEN** Only the immediately following element can match; non-element nodes are skipped, but a non-matching element ends the search. A missing required sibling is an error with a message, an optional one returns nothing.

### Requirement: create an element holding a text node (LDG-L2-8-006)
ID: SWHJ9-R-0596
Recovered from: LDG-L2-8-006
The system SHALL create an element holding a text node with the given value. GIVEN the value is null WHEN an element is created THEN the system SHALL fail with an illegal argument error `XMLDocumentUtils.createElement: value of <name> element can''t be null.`.

#### Scenario: LDG-L2-8-006 behaviour
- **GIVEN** the situation described by record LDG-L2-8-006
- **WHEN** the situation arises in the data model
- **THEN** Creates a text element; a null value is rejected with a message.

### Requirement: create an element whose text is the (LDG-L2-8-007)
ID: SWHJ9-R-0597
Recovered from: LDG-L2-8-007
The system SHALL create an element whose text is the long value as a decimal string.

#### Scenario: LDG-L2-8-007 behaviour
- **GIVEN** the situation described by record LDG-L2-8-007
- **WHEN** the situation arises in the data model
- **THEN** Creates an element with a whole number as text.

### Requirement: create an element whose text is the (LDG-L2-8-008)
ID: SWHJ9-R-0598
Recovered from: LDG-L2-8-008
The system SHALL create an element whose text is the float value rendered as Float.toString produces.

#### Scenario: LDG-L2-8-008 behaviour
- **GIVEN** the situation described by record LDG-L2-8-008
- **WHEN** the situation arises in the data model
- **THEN** Creates an element with a decimal number as text.

### Requirement: create a named element containing the given (LDG-L2-8-009)
ID: SWHJ9-R-0599
Recovered from: LDG-L2-8-009
The system SHALL create a named element containing the given child element.

#### Scenario: LDG-L2-8-009 behaviour
- **GIVEN** the situation described by record LDG-L2-8-009
- **WHEN** the situation arises in the data model
- **THEN** Wraps a child element in a new named element.

### Requirement: append a child element with the value (LDG-L2-8-010)
ID: SWHJ9-R-0600
Recovered from: LDG-L2-8-010
The system SHALL append a child element with the value text. GIVEN the value is null WHEN a child is appended THEN the system SHALL append the element with empty text `""` instead of failing.

#### Scenario: LDG-L2-8-010 behaviour
- **GIVEN** the situation described by record LDG-L2-8-010
- **WHEN** the situation arises in the data model
- **THEN** Appends a text child; a null value becomes empty text.

### Requirement: append a child element whose text is (LDG-L2-8-011)
ID: SWHJ9-R-0601
Recovered from: LDG-L2-8-011
The system SHALL append a child element whose text is the long value.

#### Scenario: LDG-L2-8-011 behaviour
- **GIVEN** the situation described by record LDG-L2-8-011
- **WHEN** the situation arises in the data model
- **THEN** Appends a child with a whole number as text.

### Requirement: append a child element whose text is (LDG-L2-8-012)
ID: SWHJ9-R-0602
Recovered from: LDG-L2-8-012
The system SHALL append a child element whose text is the float value.

#### Scenario: LDG-L2-8-012 behaviour
- **GIVEN** the situation described by record LDG-L2-8-012
- **WHEN** the situation arises in the data model
- **THEN** Appends a child with a decimal number as text.

### Requirement: append the child using the root node's (LDG-L2-8-013)
ID: SWHJ9-R-0603
Recovered from: LDG-L2-8-013
The system SHALL append the child using the root node's owner document.

#### Scenario: LDG-L2-8-013 behaviour
- **GIVEN** the situation described by record LDG-L2-8-013
- **WHEN** the situation arises in the data model
- **THEN** Appends a child using the root's own document.

### Requirement: create a namespaced element with the given (LDG-L2-8-014)
ID: SWHJ9-R-0604
Recovered from: LDG-L2-8-014
The system SHALL create a namespaced element with the given text value. GIVEN the value is null WHEN a namespaced element is created THEN the system SHALL fail with an illegal argument error `XMLDocumentUtils.createElement: value of <name> element can''t be null.`.

#### Scenario: LDG-L2-8-014 behaviour
- **GIVEN** the situation described by record LDG-L2-8-014
- **WHEN** the situation arises in the data model
- **THEN** Creates a namespaced text element; a null value is rejected with a message.

### Requirement: create a namespaced element whose text is (LDG-L2-8-015)
ID: SWHJ9-R-0605
Recovered from: LDG-L2-8-015
The system SHALL create a namespaced element whose text is the long value.

#### Scenario: LDG-L2-8-015 behaviour
- **GIVEN** the situation described by record LDG-L2-8-015
- **WHEN** the situation arises in the data model
- **THEN** Creates a namespaced element with a whole number.

### Requirement: create a namespaced element whose text is (LDG-L2-8-016)
ID: SWHJ9-R-0606
Recovered from: LDG-L2-8-016
The system SHALL create a namespaced element whose text is the float value.

#### Scenario: LDG-L2-8-016 behaviour
- **GIVEN** the situation described by record LDG-L2-8-016
- **WHEN** the situation arises in the data model
- **THEN** Creates a namespaced element with a decimal number.

### Requirement: create the wrapper element without the namespace (LDG-L2-8-017)
ID: SWHJ9-R-0607
Recovered from: LDG-L2-8-017
The system SHALL create the wrapper element without the namespace, ignoring the namespace URI, and append the child element to it.

#### Scenario: LDG-L2-8-017 behaviour
- **GIVEN** the situation described by record LDG-L2-8-017
- **WHEN** the situation arises in the data model
- **THEN** The wrapper element has no namespace even though one is supplied.

### Requirement: the system SHALL append the namespaced element (LDG-L2-8-018)
ID: SWHJ9-R-0608
Recovered from: LDG-L2-8-018
GIVEN the value is null WHEN a namespaced child is appended THEN the system SHALL append the namespaced element with empty text `""`.

#### Scenario: LDG-L2-8-018 behaviour
- **GIVEN** the situation described by record LDG-L2-8-018
- **WHEN** the situation arises in the data model
- **THEN** A null value gives an empty namespaced child.

### Requirement: append a namespaced child whose text is (LDG-L2-8-019)
ID: SWHJ9-R-0609
Recovered from: LDG-L2-8-019
The system SHALL append a namespaced child whose text is the long value.

#### Scenario: LDG-L2-8-019 behaviour
- **GIVEN** the situation described by record LDG-L2-8-019
- **WHEN** the situation arises in the data model
- **THEN** Appends a namespaced child with a whole number.

### Requirement: append a namespaced child whose text is (LDG-L2-8-020)
ID: SWHJ9-R-0610
Recovered from: LDG-L2-8-020
The system SHALL append a namespaced child whose text is the float value.

#### Scenario: LDG-L2-8-020 behaviour
- **GIVEN** the situation described by record LDG-L2-8-020
- **WHEN** the situation arises in the data model
- **THEN** Appends a namespaced child with a decimal number.

### Requirement: append a namespaced child using the root (LDG-L2-8-021)
ID: SWHJ9-R-0611
Recovered from: LDG-L2-8-021
The system SHALL append a namespaced child using the root node's owner document. The declared parameter order is name then namespace URI, but the values are forwarded in the order namespace URI then name.

#### Scenario: LDG-L2-8-021 behaviour
- **GIVEN** the situation described by record LDG-L2-8-021
- **WHEN** the situation arises in the data model
- **THEN** Appends a namespaced child using the root's document; the name and namespace arguments are passed on swapped relative to their declared order.

### Requirement: serialize a document with output method xml (LDG-L2-8-022)
ID: SWHJ9-R-0612
Recovered from: LDG-L2-8-022
The system SHALL serialize a document with output method `xml`, the given encoding and indentation `yes`. GIVEN XSD support is false WHEN serializing THEN the system SHALL set the DOCTYPE public id, and the DOCTYPE system id only if the DTD system id is not null. GIVEN XSD support is true WHEN serializing THEN the system SHALL set no doctype. GIVEN any exception occurs during serialization THEN the system SHALL print the stack trace to standard error and fail with an XML document error wrapping the cause.

#### Scenario: LDG-L2-8-022 behaviour
- **GIVEN** the situation described by record LDG-L2-8-022
- **WHEN** the situation arises in the data model
- **THEN** Writes indented XML in the given encoding, with a DOCTYPE only in DTD mode; any failure is logged and rethrown wrapped.

### Requirement: serialize the document with the DTD ids (LDG-L2-8-023)
ID: SWHJ9-R-0613
Recovered from: LDG-L2-8-023
The system SHALL serialize the document with the DTD ids and XSD support false.

#### Scenario: LDG-L2-8-023 behaviour
- **GIVEN** the situation described by record LDG-L2-8-023
- **WHEN** the situation arises in the data model
- **THEN** Serializes in DTD mode.

### Requirement: the system SHALL use the default encoding (LDG-L2-8-024)
ID: SWHJ9-R-0614
Recovered from: LDG-L2-8-024
GIVEN no encoding is given WHEN serializing THEN the system SHALL use the default encoding.

#### Scenario: LDG-L2-8-024 behaviour
- **GIVEN** the situation described by record LDG-L2-8-024
- **WHEN** the situation arises in the data model
- **THEN** Uses the default encoding when none is given.

### Requirement: the system SHALL use the default encoding (LDG-L2-8-025)
ID: SWHJ9-R-0615
Recovered from: LDG-L2-8-025
GIVEN no encoding is given WHEN serializing with a catalog URL THEN the system SHALL use the default encoding.

#### Scenario: LDG-L2-8-025 behaviour
- **GIVEN** the situation described by record LDG-L2-8-025
- **WHEN** the situation arises in the data model
- **THEN** Uses the default encoding when none is given, with a catalog.

### Requirement: map the DTD public id to a (LDG-L2-8-026)
ID: SWHJ9-R-0616
Recovered from: LDG-L2-8-026
The system SHALL map the DTD public id to a system id via the catalog and then serialize. GIVEN any exception occurs THEN the system SHALL print it and fail with an XML document error wrapping the cause.

#### Scenario: LDG-L2-8-026 behaviour
- **GIVEN** the situation described by record LDG-L2-8-026
- **WHEN** the situation arises in the data model
- **THEN** Resolves the DTD via the catalog, then serializes; failures are printed and wrapped.

### Requirement: serialize with the default encoding and the (LDG-L2-8-027)
ID: SWHJ9-R-0617
Recovered from: LDG-L2-8-027
The system SHALL serialize with the default encoding and the given XSD support flag.

#### Scenario: LDG-L2-8-027 behaviour
- **GIVEN** the situation described by record LDG-L2-8-027
- **WHEN** the situation arises in the data model
- **THEN** Serializes with default encoding and the chosen schema mode.

### Requirement: map the public id via the catalog (LDG-L2-8-028)
ID: SWHJ9-R-0618
Recovered from: LDG-L2-8-028
The system SHALL map the public id via the catalog and serialize honoring the XSD support flag. GIVEN any exception occurs THEN the system SHALL print it and fail with an XML document error wrapping the cause.

#### Scenario: LDG-L2-8-028 behaviour
- **GIVEN** the situation described by record LDG-L2-8-028
- **WHEN** the situation arises in the data model
- **THEN** Resolves via the catalog and serializes per the schema mode; failures are printed and wrapped.

### Requirement: the system SHALL use its node directly (LDG-L2-8-029)
ID: SWHJ9-R-0619
Recovered from: LDG-L2-8-029
GIVEN the source is a DOM source WHEN deserializing THEN the system SHALL use its node directly; otherwise the system SHALL transform the source into a node. GIVEN the node is null or not a document WHEN deserializing THEN the system SHALL fail with an XML document error `Document node required.`. GIVEN XSD support is false and the document type check fails THEN the system SHALL fail with an XML document error `Document not of type: <DTD public id>`.

#### Scenario: LDG-L2-8-029 behaviour
- **GIVEN** the situation described by record LDG-L2-8-029
- **WHEN** the situation arises in the data model
- **THEN** Reads a document from a source, rejecting non-documents and, in DTD mode, documents of the wrong type.

### Requirement: transform the source into a DOM result (LDG-L2-8-030)
ID: SWHJ9-R-0620
Recovered from: LDG-L2-8-030
The system SHALL transform the source into a DOM result and return its document.

#### Scenario: LDG-L2-8-030 behaviour
- **GIVEN** the situation described by record LDG-L2-8-030
- **WHEN** the situation arises in the data model
- **THEN** Transforms a source into a document.

### Requirement: the system SHALL set the system id (LDG-L2-8-031)
ID: SWHJ9-R-0621
Recovered from: LDG-L2-8-031
GIVEN the source is not a DOM source and has no system id WHEN transforming THEN the system SHALL set the system id to the schemas directory path as base URI. GIVEN a stream source cannot be converted to an input source THEN the system SHALL fail with an XML document error `Can't convert this source.`; a SAX source SHALL be used as is and a stream source SHALL be wrapped in a SAX source. GIVEN the SAX source has no XML reader THEN the system SHALL create a parser with validating, XSD support, entity resolver and public id and set its reader. GIVEN any exception occurs THEN the system SHALL print the stack trace and fail with an XML document error wrapping the cause.

#### Scenario: LDG-L2-8-031 behaviour
- **GIVEN** the situation described by record LDG-L2-8-031
- **WHEN** the situation arises in the data model
- **THEN** Prepares sources for parsing with a base location and validating parser; unconvertible sources and any failure raise a wrapped error.

### Requirement: deserialize the source with a new transformer (LDG-L2-8-032)
ID: SWHJ9-R-0622
Recovered from: LDG-L2-8-032
The system SHALL deserialize the source with a new transformer and XSD support false, applying the DTD type check.

#### Scenario: LDG-L2-8-032 behaviour
- **GIVEN** the situation described by record LDG-L2-8-032
- **WHEN** the situation arises in the data model
- **THEN** Reads a document in DTD mode with type checking.

### Requirement: WHEN populating category_details with no connection, print (LDG-L3-2-010)
ID: SWHJ9-R-0623
Recovered from: LDG-L3-2-010
The system SHALL, WHEN populating `category_details` with no connection, print the insert statement; otherwise it SHALL execute it. Update SHALL do nothing. Failures raise a populate error.

#### Scenario: LDG-L3-2-010 behaviour
- **GIVEN** the situation described by record LDG-L3-2-010
- **WHEN** the situation arises in the data model
- **THEN** Category details are printed or inserted; updates do nothing.

### Requirement: run check, drop and create table statements (LDG-L3-2-011)
ID: SWHJ9-R-2058
Recovered from: LDG-L3-2-011
The system SHALL run check, drop and create table statements for `category_details`, and check SHALL return the result. Failures raise a populate error.

#### Scenario: LDG-L3-2-011 behaviour
- **GIVEN** the situation described by record LDG-L3-2-011
- **WHEN** the situation arises in the data model
- **THEN** Table check, drop and create for category details.

### Requirement: WHEN a customer populator is constructed, store (LDG-L3-2-012)
ID: SWHJ9-R-2059
Recovered from: LDG-L3-2-012
The system SHALL, WHEN a customer populator is constructed, store the root tag and create the account and profile populators with it.

#### Scenario: LDG-L3-2-012 behaviour
- **GIVEN** the situation described by record LDG-L3-2-012
- **WHEN** the situation arises in the data model
- **THEN** Customer populator passes its root tag to account and profile populators.

### Requirement: WHEN populating item_details with no connection, print (LDG-L3-2-013)
ID: SWHJ9-R-2060
Recovered from: LDG-L3-2-013
The system SHALL, WHEN populating `item_details` with no connection, print the insert; otherwise execute it. Update SHALL do nothing. Failures raise a populate error.

#### Scenario: LDG-L3-2-013 behaviour
- **GIVEN** the situation described by record LDG-L3-2-013
- **WHEN** the situation arises in the data model
- **THEN** Item details are printed or inserted; updates do nothing.

### Requirement: run check, drop and create table statements (LDG-L3-2-014)
ID: SWHJ9-R-2061
Recovered from: LDG-L3-2-014
The system SHALL run check, drop and create table statements for `item_details`. Failures raise a populate error.

#### Scenario: LDG-L3-2-014 behaviour
- **GIVEN** the situation described by record LDG-L3-2-014
- **WHEN** the situation arises in the data model
- **THEN** Table check, drop and create for item details.

### Requirement: WHEN populating product_details with no connection, print (LDG-L3-2-015)
ID: SWHJ9-R-2062
Recovered from: LDG-L3-2-015
The system SHALL, WHEN populating `product_details` with no connection, print the insert; otherwise execute it. Update SHALL do nothing. Failures raise a populate error.

#### Scenario: LDG-L3-2-015 behaviour
- **GIVEN** the situation described by record LDG-L3-2-015
- **WHEN** the situation arises in the data model
- **THEN** Product details are printed or inserted; updates do nothing.

### Requirement: run check, drop and create table statements (LDG-L3-2-016)
ID: SWHJ9-R-2063
Recovered from: LDG-L3-2-016
The system SHALL run check, drop and create table statements for `product_details`. Failures raise a populate error.

#### Scenario: LDG-L3-2-016 behaviour
- **GIVEN** the situation described by record LDG-L3-2-016
- **WHEN** the situation arises in the data model
- **THEN** Table check, drop and create for product details.

### Requirement: WHEN a profile element is created, create (LDG-L3-2-017)
ID: SWHJ9-R-2064
Recovered from: LDG-L3-2-017
The system SHALL, WHEN a profile element is created, create the profile from preferred language, favorite category (required), and mylist and banner preferences (boolean). Update SHALL do nothing. Failures raise a populate error.

#### Scenario: LDG-L3-2-017 behaviour
- **GIVEN** the situation described by record LDG-L3-2-017
- **WHEN** the situation arises in the data model
- **THEN** Profiles are created from language, favorite category and boolean preferences.

### Requirement: WHEN a user element is created, create (LDG-L3-2-018)
ID: SWHJ9-R-2065
Recovered from: LDG-L3-2-018
The system SHALL, WHEN a user element is created, create the user from id and password values. Update SHALL do nothing. Failures raise a populate error.

#### Scenario: LDG-L3-2-018 behaviour
- **GIVEN** the situation described by record LDG-L3-2-018
- **WHEN** the situation arises in the data model
- **THEN** Users are created from id and password.

### Requirement: represent an address in XML using public (LDG-L3-3-003)
ID: SWHJ9-R-0134
Recovered from: LDG-L3-3-003
The system SHALL represent an address in XML using public DTD id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD Address 1.1//EN`, system DTD path `/com/sun/j2ee/blueprints/address/rsrc/schemas/Address.dtd` and element names `Address`, `StreetName`, `City`, `State`, `Country`, `ZipCode`.

#### Scenario: LDG-L3-3-003 behaviour
- **GIVEN** the situation described by record LDG-L3-3-003
- **WHEN** the situation arises in the data model
- **THEN** Addresses are exchanged as XML with a fixed DTD identifier and fixed element names.

### Requirement: create an address either empty or with (LDG-L3-3-004)
ID: SWHJ9-R-0135
Recovered from: LDG-L3-3-004
The system SHALL create an address either empty or with all six fields (street name 1, street name 2, city, state, zip code, country) set from the supplied arguments.

#### Scenario: LDG-L3-3-004 behaviour
- **GIVEN** the situation described by record LDG-L3-3-004
- **WHEN** the situation arises in the data model
- **THEN** An address can be created blank or with all six fields given.

### Requirement: assign address field values through setters with (LDG-L3-3-005)
ID: SWHJ9-R-0136
Recovered from: LDG-L3-3-005
The system SHALL assign address field values through setters with no validation.

#### Scenario: LDG-L3-3-005 behaviour
- **GIVEN** the situation described by record LDG-L3-3-005
- **WHEN** the situation arises in the data model
- **THEN** Address values are stored as given without checks.

### Requirement: write an address to XML with elements (LDG-L3-3-006)
ID: SWHJ9-R-2999
Recovered from: LDG-L3-3-006
The system SHALL write an address to XML with elements in the order first StreetName, City, State, ZipCode, Country. GIVEN streetName2 is not null and not empty THEN the system SHALL write a second StreetName element. The first StreetName, City, State, ZipCode and Country SHALL be written unconditionally, even if null; only the second street is conditional.

#### Scenario: LDG-L3-3-006 behaviour
- **GIVEN** the situation described by record LDG-L3-3-006
- **WHEN** the situation arises in the data model
- **THEN** Address XML always contains the main fields in a fixed order; the second street line appears only when filled in.

### Requirement: the system SHALL read the required StreetName (LDG-L3-3-007)
ID: SWHJ9-R-2960
Recovered from: LDG-L3-3-007
GIVEN a node is an element named Address WHEN parsing THEN the system SHALL read the required StreetName, an optional second StreetName, then City, State, ZipCode, Country in order. GIVEN the node is not an element named Address THEN the system SHALL fail with an XML document error with message `Address element expected.` The second StreetName is optional; other children are fetched with the required flag false, and missing ones raise errors via the utility.

#### Scenario: LDG-L3-3-007 behaviour
- **GIVEN** the situation described by record LDG-L3-3-007
- **WHEN** the situation arises in the data model
- **THEN** Parsing address XML needs an Address element; otherwise it fails with a clear message.

### Requirement: render an address as text in the (LDG-L3-3-008)
ID: SWHJ9-R-2066
Recovered from: LDG-L3-3-008
The system SHALL render an address as text in the form `Address[streeName1=..., streetName2=..., city=..., state=..., zipCode=..., country=...]`.

#### Scenario: LDG-L3-3-008 behaviour
- **GIVEN** the situation described by record LDG-L3-3-008
- **WHEN** the situation arises in the data model
- **THEN** An address prints as a bracketed list of its fields; the first label is spelled `streeName1`.

### Requirement: the system SHALL print the category insert (LDG-L4-2-007)
ID: SWHJ9-R-2067
Recovered from: LDG-L4-2-007
WHEN there is no connection THEN the system SHALL print the category insert statement; otherwise it SHALL execute it. Update SHALL do nothing.

#### Scenario: LDG-L4-2-007 behaviour
- **GIVEN** the situation described by record LDG-L4-2-007
- **WHEN** the situation arises in the data model
- **THEN** Category data load prints the insert without a database connection, otherwise runs it.

### Requirement: report the category check as true only (LDG-L4-2-008)
ID: SWHJ9-R-2068
Recovered from: LDG-L4-2-008
The system SHALL report the category check as true only if both the category check and the category details check pass.

#### Scenario: LDG-L4-2-008 behaviour
- **GIVEN** the situation described by record LDG-L4-2-008
- **WHEN** the situation arises in the data model
- **THEN** Category data is OK only if both checks pass.

### Requirement: drop the category details tables first, ignoring (LDG-L4-2-009)
ID: SWHJ9-R-0624
Recovered from: LDG-L4-2-009
The system SHALL drop the category details tables first, ignoring failures, then drop the category table; a category table drop failure SHALL propagate. GIVEN a details drop failure THEN the exception SHALL be swallowed with no output.

#### Scenario: LDG-L4-2-009 behaviour
- **GIVEN** the situation described by record LDG-L4-2-009
- **WHEN** the situation arises in the data model
- **THEN** Details tables are dropped silently first, then category; category drop errors surface.

### Requirement: create the category table, then the category (LDG-L4-2-010)
ID: SWHJ9-R-2069
Recovered from: LDG-L4-2-010
The system SHALL create the category table, then the category details tables.

#### Scenario: LDG-L4-2-010 behaviour
- **GIVEN** the situation described by record LDG-L4-2-010
- **WHEN** the situation arises in the data model
- **THEN** Category table created before details tables.

### Requirement: the system SHALL use the default customers (LDG-L4-2-011)
ID: SWHJ9-R-0625
Recovered from: LDG-L4-2-011
WHEN the customer populator is constructed without arguments THEN the system SHALL use the default customers XML source; construction may fail with a populate error.

#### Scenario: LDG-L4-2-011 behaviour
- **GIVEN** the situation described by record LDG-L4-2-011
- **WHEN** the situation arises in the data model
- **THEN** Default customer loading uses the default customers XML.

### Requirement: the system SHALL print the item insert (LDG-L4-2-012)
ID: SWHJ9-R-2070
Recovered from: LDG-L4-2-012
WHEN there is no connection THEN the system SHALL print the item insert statement; otherwise it SHALL execute it. Update SHALL do nothing.

#### Scenario: LDG-L4-2-012 behaviour
- **GIVEN** the situation described by record LDG-L4-2-012
- **WHEN** the situation arises in the data model
- **THEN** Item load prints or executes insert; no updates.

### Requirement: report the item check as true only (LDG-L4-2-013)
ID: SWHJ9-R-2071
Recovered from: LDG-L4-2-013
The system SHALL report the item check as true only if both the item and item details checks pass.

#### Scenario: LDG-L4-2-013 behaviour
- **GIVEN** the situation described by record LDG-L4-2-013
- **WHEN** the situation arises in the data model
- **THEN** Item data OK only if both checks pass.

### Requirement: drop the item details tables first, silently (LDG-L4-2-014)
ID: SWHJ9-R-2072
Recovered from: LDG-L4-2-014
The system SHALL drop the item details tables first, silently ignoring failure, then the item table.

#### Scenario: LDG-L4-2-014 behaviour
- **GIVEN** the situation described by record LDG-L4-2-014
- **WHEN** the situation arises in the data model
- **THEN** Item details dropped first silently, then item.

### Requirement: create the item table, then the item (LDG-L4-2-015)
ID: SWHJ9-R-2073
Recovered from: LDG-L4-2-015
The system SHALL create the item table, then the item details tables.

#### Scenario: LDG-L4-2-015 behaviour
- **GIVEN** the situation described by record LDG-L4-2-015
- **WHEN** the situation arises in the data model
- **THEN** Item table created before details.

### Requirement: the system SHALL print the product insert (LDG-L4-2-016)
ID: SWHJ9-R-2074
Recovered from: LDG-L4-2-016
WHEN there is no connection THEN the system SHALL print the product insert statement; otherwise it SHALL execute it. Update SHALL do nothing.

#### Scenario: LDG-L4-2-016 behaviour
- **GIVEN** the situation described by record LDG-L4-2-016
- **WHEN** the situation arises in the data model
- **THEN** Product load prints or executes insert; no updates.

### Requirement: report the product check as true only (LDG-L4-2-017)
ID: SWHJ9-R-2075
Recovered from: LDG-L4-2-017
The system SHALL report the product check as true only if both the product and product details checks pass.

#### Scenario: LDG-L4-2-017 behaviour
- **GIVEN** the situation described by record LDG-L4-2-017
- **WHEN** the situation arises in the data model
- **THEN** Product data OK only if both checks pass.

### Requirement: drop the product details tables first, ignoring (LDG-L4-2-018)
ID: SWHJ9-R-2076
Recovered from: LDG-L4-2-018
The system SHALL drop the product details tables first, ignoring failure, then the product table.

#### Scenario: LDG-L4-2-018 behaviour
- **GIVEN** the situation described by record LDG-L4-2-018
- **WHEN** the situation arises in the data model
- **THEN** Product details dropped first, failures swallowed.

### Requirement: create the product table, then the product (LDG-L4-2-019)
ID: SWHJ9-R-2077
Recovered from: LDG-L4-2-019
The system SHALL create the product table, then the product details tables.

#### Scenario: LDG-L4-2-019 behaviour
- **GIVEN** the situation described by record LDG-L4-2-019
- **WHEN** the situation arises in the data model
- **THEN** Product table created before details.

### Requirement: the system SHALL parse the given file (LDG-L4-2-020)
ID: SWHJ9-R-3000
Recovered from: LDG-L4-2-020
WHEN at most one argument is given THEN the system SHALL parse the given file (default `User.xml`) with a validating parser (validation enabled on the parser factory) and exit with `0`. GIVEN any exception during parsing THEN the system SHALL print the message followed by `: ` and the exception to standard error and exit with `2`.

#### Scenario: LDG-L4-2-020 behaviour
- **GIVEN** the situation described by record LDG-L4-2-020
- **WHEN** the situation arises in the data model
- **THEN** The user populator parses a user file with validation; success exits 0, errors exit 2.

### Requirement: the system SHALL print Usage: with file-name (LDG-L4-2-021)
ID: SWHJ9-R-0626
Recovered from: LDG-L4-2-021
WHEN more than one argument is given THEN the system SHALL print `Usage: ` with `[file-name]` and exit with `1`; the same usage and exit `1` apply if the try block does not exit.

#### Scenario: LDG-L4-2-021 behaviour
- **GIVEN** the situation described by record LDG-L4-2-021
- **WHEN** the situation arises in the data model
- **THEN** Too many arguments prints usage and exits 1.

### Requirement: the system SHALL do nothing, so existing (LDG-L4-2-024)
ID: SWHJ9-R-0627
Recovered from: LDG-L4-2-024
WHEN update is called on the category handler THEN the system SHALL do nothing, so existing rows are never updated.

#### Scenario: LDG-L4-2-024 behaviour
- **GIVEN** the situation described by record LDG-L4-2-024
- **WHEN** the situation arises in the data model
- **THEN** Existing category rows are never updated.

### Requirement: WHEN the populate servlet initialises, use the (LDG-L4-3-001)
ID: SWHJ9-R-2078
Recovered from: LDG-L4-3-001
The system SHALL, WHEN the populate servlet initialises, use the value of init parameter `PopulateData` as the populate data path, and default to `/populate/Populate-UTF8.xml` WHEN that parameter is absent.

#### Scenario: LDG-L4-3-001 behaviour
- **GIVEN** the situation described by record LDG-L4-3-001
- **WHEN** the situation arises in the data model
- **THEN** The supplier data loader reads its data file from a configured path, defaulting to /populate/Populate-UTF8.xml.

### Requirement: WHEN a populate request arrives, read request (LDG-L4-3-002)
ID: SWHJ9-R-2079
Recovered from: LDG-L4-3-002
The system SHALL, WHEN a populate request arrives, read request parameters `success_page`, `error_page`, `forcefully` and header `Referer`, and populate, using forced mode only WHEN `forcefully` parses as true.

#### Scenario: LDG-L4-3-002 behaviour
- **GIVEN** the situation described by record LDG-L4-3-002
- **WHEN** the situation arises in the data model
- **THEN** A populate request reads the success page, error page, forcefully flag and referer; forced populating happens only if the flag is true.

### Requirement: GIVEN populate throws a populate exception and (LDG-L4-3-003)
ID: SWHJ9-R-0628
Recovered from: LDG-L4-3-003
The system SHALL, GIVEN populate throws a populate exception and no `error_page` parameter is given, write the root cause message to stderr and throw a servlet exception with message `Populate exception occured :` followed by the exception message and the root cause, without reaching the success/referer redirect. GIVEN `error_page` is given, WHEN populate fails THEN the system SHALL redirect to it without returning. WHEN populate ends (including after an error page redirect), the system SHALL redirect to `success_page` if non-null, else to `Referer` if non-null, else issue no redirect; a second redirect after the error redirect may be attempted and may raise an illegal state exception.

#### Scenario: LDG-L4-3-003 behaviour
- **GIVEN** the situation described by record LDG-L4-3-003
- **WHEN** the situation arises in the data model
- **THEN** On populate failure without an error page, an error is raised with the message. With an error page, it redirects there and then may still try the success or referer redirect, which can fail.

### Requirement: handle a GET request to populate identically (LDG-L4-3-004)
ID: SWHJ9-R-2080
Recovered from: LDG-L4-3-004
The system SHALL handle a GET request to populate identically to a POST request.

#### Scenario: LDG-L4-3-004 behaviour
- **GIVEN** the situation described by record LDG-L4-3-004
- **WHEN** the situation arises in the data model
- **THEN** GET and POST behave the same for populating.

### Requirement: WHEN populate is not forced, run the (LDG-L4-3-005)
ID: SWHJ9-R-0629
Recovered from: LDG-L4-3-005
The system SHALL, WHEN populate is not forced, run the inventory check and ignore a populate exception from it (leaving already-populated false so populating proceeds), parse the data if forced or not already populated, and return forcefully OR not already-populated (the caller ignores the return value). GIVEN populate is not forced and inventory is already populated, the system SHALL NOT parse data and SHALL change nothing. WHEN any exception occurs during parse or setup, the system SHALL wrap it in a populate exception.

#### Scenario: LDG-L4-3-005 behaviour
- **GIVEN** the situation described by record LDG-L4-3-005
- **WHEN** the situation arises in the data model
- **THEN** Data is loaded only if forced or not already loaded; any failure is reported as a populate exception.

### Requirement: WHEN the path is not a valid (LDG-L4-3-006)
ID: SWHJ9-R-0630
Recovered from: LDG-L4-3-006
The system SHALL, WHEN the path is not a valid URL, use the servlet context resource URL string for it, and the path itself if that is null; a valid URL is returned as its string form.

#### Scenario: LDG-L4-3-006 behaviour
- **GIVEN** the situation described by record LDG-L4-3-006
- **WHEN** the situation arises in the data model
- **THEN** A resource path that is not a URL is resolved through the web application, falling back to the path itself.

### Requirement: redirect a path starting with // to (LDG-L4-3-007)
ID: SWHJ9-R-0631
Recovered from: LDG-L4-3-007
The system SHALL redirect a path starting with `//` to the URL resolved against the request URL with the path minus its first character, and SHALL redirect other paths to the context path plus the path, adding `/` if missing. The system SHALL NOT validate the redirect path, so any caller-supplied `success_page` or `error_page` is followed, including a host via the `//` prefix.

#### Scenario: LDG-L4-3-007 behaviour
- **GIVEN** the situation described by record LDG-L4-3-007
- **WHEN** the situation arises in the data model
- **THEN** Redirect targets are not validated, so callers can redirect to any location including other hosts.

### Requirement: WHEN state is READY and the element (LDG-L4-3-008)
ID: SWHJ9-R-0632
Recovered from: LDG-L4-3-008
The system SHALL, WHEN state is READY and the element equals the item element tag, set state to PARSING, clear values, store attributes as `element/@attr`, and create immediately if lazy instantiation. WHEN create fails, the system SHALL throw a SAX exception with the same message and root cause. WHEN state is OFF and the root element is seen, the system SHALL set state READY and clear context. WHEN state is READY after the item check, the system SHALL store attributes in context; the superclass start handling applies when READY or OFF (including after the OFF to READY transition), and non-item start elements in PARSING are not passed on.

#### Scenario: LDG-L4-3-008 behaviour
- **GIVEN** the situation described by record LDG-L4-3-008
- **WHEN** the situation arises in the data model
- **THEN** The data file parser tracks states and stores attributes, failing with a parse error if creation fails.

### Requirement: WHEN an element ends in READY state (LDG-L4-3-009)
ID: SWHJ9-R-3001
Recovered from: LDG-L4-3-009
The system SHALL, WHEN an element ends in READY state, set state OFF if it is the root element (and pass the event to the superclass), otherwise store the text buffer in context under the element name and clear the buffer; non-root, non-item end elements in READY are also passed to the superclass. GIVEN a later element with the same name ends, THEN it overwrites the earlier context value.

#### Scenario: LDG-L4-3-009 behaviour
- **GIVEN** the situation described by record LDG-L4-3-009
- **WHEN** the situation arises in the data model
- **THEN** Element text is kept by element name; a later same-named element overwrites it; root end turns parsing off.

### Requirement: WHEN create or update fails at an (LDG-L4-3-010)
ID: SWHJ9-R-2081
Recovered from: LDG-L4-3-010
The system SHALL, WHEN create or update fails at an end element, throw a SAX exception with the same message and root cause.

#### Scenario: LDG-L4-3-010 behaviour
- **GIVEN** the situation described by record LDG-L4-3-010
- **WHEN** the situation arises in the data model
- **THEN** Create or update failures surface as parse errors.

### Requirement: WHEN an address is created with six (LDG-L4-3-011)
ID: SWHJ9-R-0137
Recovered from: LDG-L4-3-011
The system SHALL, WHEN an address is created with six strings, set street name 1, street name 2, city, state, zip code and country without validation.

#### Scenario: LDG-L4-3-011 behaviour
- **GIVEN** the situation described by record LDG-L4-3-011
- **WHEN** the situation arises in the data model
- **THEN** Addresses are stored as given without validation.

### Requirement: WHEN an address is created from an (LDG-L4-3-012)
ID: SWHJ9-R-0138
Recovered from: LDG-L4-3-012
The system SHALL, WHEN an address is created from an Address object, copy all six fields from it.

#### Scenario: LDG-L4-3-012 behaviour
- **GIVEN** the situation described by record LDG-L4-3-012
- **WHEN** the situation arises in the data model
- **THEN** Creating from an address copies all fields.

### Requirement: WHEN an address is created with no (LDG-L4-3-013)
ID: SWHJ9-R-0139
Recovered from: LDG-L4-3-013
The system SHALL, WHEN an address is created with no arguments, create it with all fields unset.

#### Scenario: LDG-L4-3-013 behaviour
- **GIVEN** the situation described by record LDG-L4-3-013
- **WHEN** the situation arises in the data model
- **THEN** An empty address can be created.

### Requirement: return an Address with street name 1 (LDG-L4-3-014)
ID: SWHJ9-R-0140
Recovered from: LDG-L4-3-014
The system SHALL return an Address with street name 1, street name 2, city, state, zip code and country copied.

#### Scenario: LDG-L4-3-014 behaviour
- **GIVEN** the situation described by record LDG-L4-3-014
- **WHEN** the situation arises in the data model
- **THEN** Reading an address returns all six fields.

### Requirement: clear the context when it is unset (LDG-L4-3-015)
ID: SWHJ9-R-0141
Recovered from: LDG-L4-3-015
The system SHALL clear the context when it is unset, and SHALL do nothing on remove, activate, passivate, store and load callbacks.

#### Scenario: LDG-L4-3-015 behaviour
- **GIVEN** the situation described by record LDG-L4-3-015
- **WHEN** the situation arises in the data model
- **THEN** Address lifecycle callbacks do nothing apart from clearing context.

### Requirement: WHEN the credit card entity context is (LDG-L4-5-007)
ID: SWHJ9-R-2082
Recovered from: LDG-L4-5-007
The system SHALL, WHEN the credit card entity context is unset, clear the context; remove, activate, passivate, store and load SHALL do nothing.

#### Scenario: LDG-L4-5-007 behaviour
- **GIVEN** the situation described by record LDG-L4-5-007
- **WHEN** the situation arises in the data model
- **THEN** Credit card lifecycle callbacks do nothing, except that unsetting the context clears it.

### Requirement: for line item lifecycle callbacks, do nothing (LDG-L4-5-011)
ID: SWHJ9-R-0633
Recovered from: LDG-L4-5-011
The system SHALL, for line item lifecycle callbacks, do nothing on remove, activate, passivate, store and load; setEntityContext SHALL store the context; unsetEntityContext SHALL NOT clear the context.

#### Scenario: LDG-L4-5-011 behaviour
- **GIVEN** the situation described by record LDG-L4-5-011
- **WHEN** the situation arises in the data model
- **THEN** Line item lifecycle callbacks do nothing; the context is stored when set and not cleared when unset.

### Requirement: WHEN the line item entity context is (LDG-L4-5-012)
ID: SWHJ9-R-0634
Recovered from: LDG-L4-5-012
The system SHALL, WHEN the line item entity context is set, store the context in a field, and SHALL NOT clear it when the context is unset.

#### Scenario: LDG-L4-5-012 behaviour
- **GIVEN** the situation described by record LDG-L4-5-012
- **WHEN** the situation arises in the data model
- **THEN** The line item keeps its context once set, even after unset.

### Requirement: WHEN the credit card entity context is (LDG-L4-5-013)
ID: SWHJ9-R-0635
Recovered from: LDG-L4-5-013
The system SHALL, WHEN the credit card entity context is set, store the context.

#### Scenario: LDG-L4-5-013 behaviour
- **GIVEN** the situation described by record LDG-L4-5-013
- **WHEN** the situation arises in the data model
- **THEN** The credit card keeps the context it is given.

### Requirement: when populating an address, look up the (LDG-L5-3-005)
ID: SWHJ9-R-2083
Recovered from: LDG-L5-3-005
The system SHALL, when populating an address, look up the address home once if not yet obtained, create an address and set street 1, street 2, city, state, zip and country. GIVEN any exception occurs creating the address THEN the system SHALL raise a populate error with message `Could not create: ` followed by the cause message.

#### Scenario: LDG-L5-3-005 behaviour
- **GIVEN** the situation described by record LDG-L5-3-005
- **WHEN** the situation arises in the data model
- **THEN** Seed addresses are created with all fields; failures report ''Could not create: '' and the cause.

### Requirement: use Catalog as the XML root tag (LDG-L5-3-006)
ID: SWHJ9-R-2084
Recovered from: LDG-L5-3-006
The system SHALL use `Catalog` as the XML root tag for catalog data.

#### Scenario: LDG-L5-3-006 behaviour
- **GIVEN** the situation described by record LDG-L5-3-006
- **WHEN** the situation arises in the data model
- **THEN** Catalog XML data starts with a Catalog element.

### Requirement: use the database user estoreuser for catalog (LDG-L5-3-007)
ID: SWHJ9-R-2085
Recovered from: LDG-L5-3-007
The system SHALL use the database user `estoreuser` for catalog population.

#### Scenario: LDG-L5-3-007 behaviour
- **GIVEN** the situation described by record LDG-L5-3-007
- **WHEN** the situation arises in the data model
- **THEN** Catalog population uses the database user estoreuser.

### Requirement: on construction of the catalog populator, create (LDG-L5-3-008)
ID: SWHJ9-R-2086
Recovered from: LDG-L5-3-008
The system SHALL, on construction of the catalog populator, create category, product and item populators with the SQL map; a populate error MAY propagate.

#### Scenario: LDG-L5-3-008 behaviour
- **GIVEN** the situation described by record LDG-L5-3-008
- **WHEN** the situation arises in the data model
- **THEN** The catalog populator creates the three sub-populators.

### Requirement: on setup, chain the XML filters in (LDG-L5-3-009)
ID: SWHJ9-R-2087
Recovered from: LDG-L5-3-009
The system SHALL, on setup, chain the XML filters in order category, product, item and return the last.

#### Scenario: LDG-L5-3-009 behaviour
- **GIVEN** the situation described by record LDG-L5-3-009
- **WHEN** the situation arises in the data model
- **THEN** Catalog XML is processed by category, product, then item filters.

### Requirement: return true from the catalog check only (LDG-L5-3-010)
ID: SWHJ9-R-0636
Recovered from: LDG-L5-3-010
The system SHALL return true from the catalog check only if the category, product and item checks all return true, evaluated in that order with short-circuit so later checks are skipped once one is false. A populate error SHALL propagate.

#### Scenario: LDG-L5-3-010 behaviour
- **GIVEN** the situation described by record LDG-L5-3-010
- **WHEN** the situation arises in the data model
- **THEN** The catalog is valid only if all three checks pass.

### Requirement: drop the item table, then the product (LDG-L5-3-011)
ID: SWHJ9-R-2088
Recovered from: LDG-L5-3-011
The system SHALL drop the item table, then the product table, then the category table, and SHALL silently ignore failures of each drop.

#### Scenario: LDG-L5-3-011 behaviour
- **GIVEN** the situation described by record LDG-L5-3-011
- **WHEN** the situation arises in the data model
- **THEN** Tables are dropped in order item, product, category; failures are ignored.

### Requirement: create the category table, then the product (LDG-L5-3-012)
ID: SWHJ9-R-2089
Recovered from: LDG-L5-3-012
The system SHALL create the category table, then the product table, then the item table; a populate error SHALL propagate.

#### Scenario: LDG-L5-3-012 behaviour
- **GIVEN** the situation described by record LDG-L5-3-012
- **WHEN** the situation arises in the data model
- **THEN** Tables are created in order category, product, item.

### Requirement: when populating a credit card, look up (LDG-L5-3-013)
ID: SWHJ9-R-2090
Recovered from: LDG-L5-3-013
The system SHALL, when populating a credit card, look up the home once if not yet obtained, then create the credit card with number, type and expiry. GIVEN any exception THEN the system SHALL raise a populate error with message `Could not create: ` followed by the cause message.

#### Scenario: LDG-L5-3-013 behaviour
- **GIVEN** the situation described by record LDG-L5-3-013
- **WHEN** the situation arises in the data model
- **THEN** Seed credit cards are created; failures report ''Could not create: '' and the cause.

### Requirement: hold the database password as a hard-coded (LDG-L5-3-014)
ID: SWHJ9-R-2965
Recovered from: LDG-L5-3-014
The system SHALL hold the database password as a hard-coded constant alongside the database user in the catalog populator.

#### Scenario: LDG-L5-3-014 behaviour
- **GIVEN** the situation described by record LDG-L5-3-014
- **WHEN** the situation arises in the data model
- **THEN** The population database password is fixed in the code next to the user name.

### Requirement: WHEN a contact info is created with (LDG-L5-5-001)
ID: SWHJ9-R-0142
Recovered from: LDG-L5-5-001
The system SHALL, WHEN a contact info is created with no arguments, create it with no field values set and return null.

#### Scenario: LDG-L5-5-001 behaviour
- **GIVEN** the situation described by record LDG-L5-5-001
- **WHEN** the situation arises in the data model
- **THEN** Creating an empty contact record leaves all its fields unset.

### Requirement: WHEN a contact info has been created (LDG-L5-5-002)
ID: SWHJ9-R-2091
Recovered from: LDG-L5-5-002
The system SHALL, WHEN a contact info has been created with no arguments, create a new empty address and link it to the contact info. GIVEN the address home lookup fails with a service locator error during this step, THEN the system SHALL fail the creation with a create error carrying `ContactInfoEJB error: ServiceLocator exception looking up address`.

#### Scenario: LDG-L5-5-002 behaviour
- **GIVEN** the situation described by record LDG-L5-5-002
- **WHEN** the situation arises in the data model
- **THEN** After creating an empty contact, an empty address is created and attached. If the address service cannot be found, creation fails with the stated message.

### Requirement: WHEN a contact info is created with (LDG-L5-5-003)
ID: SWHJ9-R-3002
Recovered from: LDG-L5-5-003
The system SHALL, WHEN a contact info is created with given name, family name, telephone, email and address, store the given name, family name, telephone and email and return null. The system SHALL NOT validate the supplied names, telephone, email or address, and SHALL accept null values as given.

#### Scenario: LDG-L5-5-003 behaviour
- **GIVEN** the situation described by record LDG-L5-5-003
- **WHEN** the situation arises in the data model
- **THEN** Creating a contact with explicit details stores them as given, with no validation; nulls are accepted.

### Requirement: WHEN a contact info is post-created with (LDG-L5-5-004)
ID: SWHJ9-R-0143
Recovered from: LDG-L5-5-004
The system SHALL, WHEN a contact info is post-created with explicit fields, link the supplied address as the contact's address.

#### Scenario: LDG-L5-5-004 behaviour
- **GIVEN** the situation described by record LDG-L5-5-004
- **WHEN** the situation arises in the data model
- **THEN** The address passed in becomes the contact's address.

### Requirement: WHEN a contact info is created from (LDG-L5-5-005)
ID: SWHJ9-R-0144
Recovered from: LDG-L5-5-005
The system SHALL, WHEN a contact info is created from a contact info data object, copy the given name, family name, phone (stored as telephone) and email.

#### Scenario: LDG-L5-5-005 behaviour
- **GIVEN** the situation described by record LDG-L5-5-005
- **WHEN** the situation arises in the data model
- **THEN** Creating a contact from a data object copies name, family name, phone and email.

### Requirement: WHEN a contact info is post-created from (LDG-L5-5-006)
ID: SWHJ9-R-0637
Recovered from: LDG-L5-5-006
The system SHALL, WHEN a contact info is post-created from a contact info data object, create a new address from the data object''s address and link it. GIVEN the address home lookup fails with a service locator error, THEN the system SHALL fail creation with a create error carrying `ContactInfoEJB error: ServiceLocator exception looking up address`. The system SHALL NOT check for a null contact info or null address, and SHALL convert only service locator errors to a create error, not other failures.

#### Scenario: LDG-L5-5-006 behaviour
- **GIVEN** the situation described by record LDG-L5-5-006
- **WHEN** the situation arises in the data model
- **THEN** Post-creation builds and links a new address from the data object. Service lookup failure gives the stated error; nulls and other failures are not handled.

### Requirement: WHEN contact info data is requested, return (LDG-L5-5-007)
ID: SWHJ9-R-0638
Recovered from: LDG-L5-5-007
The system SHALL, WHEN contact info data is requested, return a contact info with given name, family name, phone (from telephone), email and the address data. GIVEN no address is linked, WHEN data is requested, THEN the system dereferences the address without a null check and a NullPointerException is possible.

#### Scenario: LDG-L5-5-007 behaviour
- **GIVEN** the situation described by record LDG-L5-5-007
- **WHEN** the situation arises in the data model
- **THEN** Retrieving a contact returns its details and address; with no address linked, retrieval can fail with a null pointer error.

### Requirement: WHEN the entity context is unset, clear (LDG-L5-5-008)
ID: SWHJ9-R-2092
Recovered from: LDG-L5-5-008
The system SHALL, WHEN the entity context is unset, clear the context reference.

#### Scenario: LDG-L5-5-008 behaviour
- **GIVEN** the situation described by record LDG-L5-5-008
- **WHEN** the situation arises in the data model
- **THEN** Context reference is cleared when unset.

### Requirement: WHEN remove, activate, passivate, store or load (LDG-L5-5-009)
ID: SWHJ9-R-3003
Recovered from: LDG-L5-5-009
The system SHALL, WHEN remove, activate, passivate, store or load callbacks are invoked, do nothing, as all five have empty bodies. The system SHALL NOT remove the address explicitly on remove; any address removal depends on container cascade-delete not shown in this code.

#### Scenario: LDG-L5-5-009 behaviour
- **GIVEN** the situation described by record LDG-L5-5-009
- **WHEN** the situation arises in the data model
- **THEN** Lifecycle callbacks do nothing; removing a contact does not itself remove its address.

### Requirement: WHEN the entity context is set, store (LDG-L5-5-010)
ID: SWHJ9-R-0639
Recovered from: LDG-L5-5-010
The system SHALL, WHEN the entity context is set, store the context reference.

#### Scenario: LDG-L5-5-010 behaviour
- **GIVEN** the situation described by record LDG-L5-5-010
- **WHEN** the situation arises in the data model
- **THEN** The context reference is stored when set.

### Requirement: on setup of the address populator, return (LDG-L6-1-004)
ID: SWHJ9-R-2093
Recovered from: LDG-L6-1-004
The system SHALL, on setup of the address populator, return an XML handler for the address tag; the update step SHALL do nothing.

#### Scenario: LDG-L6-1-004 behaviour
- **GIVEN** the situation described by record LDG-L6-1-004
- **WHEN** the situation arises in the data model
- **THEN** Address seed data is read through a handler for the address tag; update does nothing.

### Requirement: when an address element is created, create (LDG-L6-1-005)
ID: SWHJ9-R-0640
Recovered from: LDG-L6-1-005
The system SHALL, when an address element is created, create an address from its six values and assign it to the address field.

#### Scenario: LDG-L6-1-005 behaviour
- **GIVEN** the situation described by record LDG-L6-1-005
- **WHEN** the situation arises in the data model
- **THEN** An address element in seed data produces an address built from six values.

### Requirement: look up the contact info home through (LDG-L6-1-006)
ID: SWHJ9-R-0641
Recovered from: LDG-L6-1-006
The system SHALL look up the contact info home through JNDI when it is not yet held, then always create the contact info and return it. GIVEN any exception during lookup or create, THEN the system SHALL raise a populate error wrapping the cause with message prefixed `Could not create: `.

#### Scenario: LDG-L6-1-006 behaviour
- **GIVEN** the situation described by record LDG-L6-1-006
- **WHEN** the situation arises in the data model
- **THEN** Contact info is created for seed data; a failure produces an error starting with ''Could not create: ''.

### Requirement: on setup of the credit card populator (LDG-L6-1-007)
ID: SWHJ9-R-2094
Recovered from: LDG-L6-1-007
The system SHALL, on setup of the credit card populator, return an XML handler for the credit card tag; the update step SHALL do nothing.

#### Scenario: LDG-L6-1-007 behaviour
- **GIVEN** the situation described by record LDG-L6-1-007
- **WHEN** the situation arises in the data model
- **THEN** Credit card seed data is read through a handler for the credit card tag; update does nothing.

### Requirement: when a credit card element is created (LDG-L6-1-008)
ID: SWHJ9-R-0642
Recovered from: LDG-L6-1-008
The system SHALL, when a credit card element is created, create the credit card and assign it to the credit card field.

#### Scenario: LDG-L6-1-008 behaviour
- **GIVEN** the situation described by record LDG-L6-1-008
- **WHEN** the situation arises in the data model
- **THEN** A credit card element in seed data produces a credit card.

### Requirement: return the combination (logical AND) of the (LDG-L7-4-007)
ID: SWHJ9-R-2095
Recovered from: LDG-L7-4-007
The system SHALL return the combination (logical AND) of the contact info check and the credit card check when the account populator check is called.

#### Scenario: LDG-L7-4-007 behaviour
- **GIVEN** the situation described by record LDG-L7-4-007
- **WHEN** the situation arises in the data model
- **THEN** The populator check passes only if both contact info and credit card checks pass.

### Requirement: WHEN creating an account and the home (LDG-L7-4-008)
ID: SWHJ9-R-2096
Recovered from: LDG-L7-4-008
The system SHALL, WHEN creating an account and the home is not yet looked up, look up the account home, then create an account with Active status using the contact info and credit card. GIVEN any exception during account creation, THEN the system SHALL throw a populate exception with the message prefixed with `Could not create: `.

#### Scenario: LDG-L7-4-008 behaviour
- **GIVEN** the situation described by record LDG-L7-4-008
- **WHEN** the situation arises in the data model
- **THEN** Populated accounts are created as Active; failures report ''Could not create: '' plus the cause.

### Requirement: WHEN a contact info element is created (LDG-L7-4-009)
ID: SWHJ9-R-2097
Recovered from: LDG-L7-4-009
The system SHALL, WHEN a contact info element is created from the XML, create contact info from the given name, family name, phone, email and the address populator's address.

#### Scenario: LDG-L7-4-009 behaviour
- **GIVEN** the situation described by record LDG-L7-4-009
- **WHEN** the situation arises in the data model
- **THEN** Contact info is built from name, phone, email and address in the seed XML.

### Requirement: do nothing when a contact info element (LDG-L7-4-010)
ID: SWHJ9-R-2098
Recovered from: LDG-L7-4-010
The system SHALL do nothing when a contact info element is updated.

#### Scenario: LDG-L7-4-010 behaviour
- **GIVEN** the situation described by record LDG-L7-4-010
- **WHEN** the situation arises in the data model
- **THEN** Updating contact info during population has no effect.

### Requirement: when an account element is parsed for (LDG-L8-1-010)
ID: SWHJ9-R-2099
Recovered from: LDG-L8-1-010
The system SHALL, when an account element is parsed for creation, create an account from the values of the contact info and credit card populators.

#### Scenario: LDG-L8-1-010 behaviour
- **GIVEN** the situation described by record LDG-L8-1-010
- **WHEN** the situation arises in the data model
- **THEN** Seed data loading builds accounts from contact and credit card data.

### Requirement: do nothing when an account element is (LDG-L8-1-011)
ID: SWHJ9-R-2100
Recovered from: LDG-L8-1-011
The system SHALL do nothing when an account element is processed as an update.

#### Scenario: LDG-L8-1-011 behaviour
- **GIVEN** the situation described by record LDG-L8-1-011
- **WHEN** the situation arises in the data model
- **THEN** Account updates in seed data are ignored.

### Requirement: when creating a customer, remove any existing (LDG-L8-1-012)
ID: SWHJ9-R-0643
Recovered from: LDG-L8-1-012
The system SHALL, when creating a customer, remove any existing customer with the same id (ignoring any exception) and then create the new customer with that id; the home is looked up only when not already held. GIVEN an account is supplied THEN the system SHALL copy status, contact info and credit card to the customer''s account and remove the source account. GIVEN a profile is supplied THEN the system SHALL copy preferred language, favorite category, my list and banner preferences to the customer''s profile and remove the source profile. GIVEN the account or profile is null THEN the system SHALL skip that copy and create the customer with defaults. GIVEN any exception during creation THEN the system SHALL fail with `Could not create: ` plus the cause.

#### Scenario: LDG-L8-1-012 behaviour
- **GIVEN** the situation described by record LDG-L8-1-012
- **WHEN** the situation arises in the data model
- **THEN** Seed customers replace existing ones and copy account and profile data when provided.

### Requirement: when setting up the customer populator with (LDG-L9-3-003)
ID: SWHJ9-R-0644
Recovered from: LDG-L9-3-003
The system SHALL, when setting up the customer populator with an XML reader, return a handler for the customer element that chains the account populator and then the profile populator over the reader and uses the root tag.

#### Scenario: LDG-L9-3-003 behaviour
- **GIVEN** the situation described by record LDG-L9-3-003
- **WHEN** the situation arises in the data model
- **THEN** Loading customer seed data reads the customer element, together with its account and profile data.

### Requirement: do nothing when a customer element is (LDG-L9-3-004)
ID: SWHJ9-R-2101
Recovered from: LDG-L9-3-004
The system SHALL do nothing when a customer element is updated during population.

#### Scenario: LDG-L9-3-004 behaviour
- **GIVEN** the situation described by record LDG-L9-3-004
- **WHEN** the situation arises in the data model
- **THEN** Existing customers are not changed when seed data is reloaded.

### Requirement: when a customer element is created during (LDG-L9-3-005)
ID: SWHJ9-R-2102
Recovered from: LDG-L9-3-005
The system SHALL, when a customer element is created during population, create a customer with the id from the XML, the populated account and the populated profile.

#### Scenario: LDG-L9-3-005 behaviour
- **GIVEN** the situation described by record LDG-L9-3-005
- **WHEN** the situation arises in the data model
- **THEN** Seed data creates a customer using the XML id, account and profile.

### Requirement: resolve the public identifiers TPA-LineItem 1.0, TPA-SupplierOrder (OPC-DATA-REQ-0001)
ID: SWHJ9-R-0645
Recovered from: OPC-DATA-REQ-0001
The system SHALL resolve the public identifiers `TPA-LineItem 1.0`, `TPA-SupplierOrder 1.0` and `TPA-Invoice 1.0` (publisher `Sun Microsystems, Inc. - J2EE Blueprints Group`) to the bundled `TPALineItem.dtd`, `TPASupplierOrder.dtd` and `TPAInvoice.dtd`, and the namespaces `http://blueprints.j2ee.sun.com/TPALineItem`, `.../TPAInvoice` and `.../TPASupplierOrder` to the bundled `.xsd` files, so exchanged documents validate against local schemas.

#### Scenario: OPC-DATA-REQ-0001 behaviour
- **GIVEN** the situation described by record OPC-DATA-REQ-0001
- **WHEN** the situation arises in the data model
- **THEN** Order, shipment and invoice documents exchanged with suppliers are checked against schemas shipped with the application, not fetched from the internet.

### Requirement: hold each category as a row keyed (PS-DATAMODE-ENTI-0001)
ID: SWHJ9-R-2103
Recovered from: PS-DATAMODE-ENTI-0001
The system SHALL hold each category as a row keyed by `catid` (not null, `pk_category`), and each category name per locale in `category_details`, keyed by (`catid`, `locale`), with `catid` referencing an existing category, a mandatory `name` of at most 80 characters and optional `image` and `descn` of at most 255 characters.

#### Scenario: PS-DATAMODE-ENTI-0001 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-ENTI-0001
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL hold each category as a row keyed by `catid` (not null, `pk_category`), and each category name per locale in `category_details`, keyed by (`catid`, `locale`), with `catid` referencing an existing category, a mandatory `name` of at most 80 characters and optional `image` and `descn` of at most 255 characters.

### Requirement: hold each product as a row keyed (PS-DATAMODE-ENTI-0002)
ID: SWHJ9-R-2104
Recovered from: PS-DATAMODE-ENTI-0002
The system SHALL hold each product as a row keyed by `productid` (not null, `pk_product`) with `catid` required and a foreign key to `category`, and each product name per locale in `product_details`, keyed by (`productid`, `locale`), with a mandatory `name` of at most 80 characters and optional `image` and `descn` of at most 255 characters.

#### Scenario: PS-DATAMODE-ENTI-0002 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-ENTI-0002
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL hold each product as a row keyed by `productid` (not null, `pk_product`) with `catid` required and a foreign key to `category`, and each product name per locale in `product_details`, keyed by (`productid`, `locale`), with a mandatory `name` of at most 80 characters and optional `image` and `descn` of at most 255 characters.

### Requirement: hold each item as a row keyed (PS-DATAMODE-ENTI-0003)
ID: SWHJ9-R-0145
Recovered from: PS-DATAMODE-ENTI-0003
The system SHALL hold each item as a row keyed by `itemid` (not null, `pk_item`) with `productid` required and a foreign key to `product`, and item details per locale in `item_details`, keyed by (`itemid`, `locale`), holding `listprice` and `unitcost` as decimal(10,2) not null, `image` and `descn` not null, and optional `attr1` to `attr5` of at most 80 characters.

#### Scenario: PS-DATAMODE-ENTI-0003 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-ENTI-0003
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL hold each item as a row keyed by `itemid` (not null, `pk_item`) with `productid` required and a foreign key to `product`, and item details per locale in `item_details`, keyed by (`itemid`, `locale`), holding `listprice` and `unitcost` as decimal(10,2) not null, `image` and `descn` not null, and optional `attr1` to `attr5` of at most 80 characters.

### Requirement: provide catalog table definitions for two database (PS-DATAMODE-REQU-0001)
ID: SWHJ9-R-2105
Recovered from: PS-DATAMODE-REQU-0001
The system SHALL provide catalog table definitions for two database vendors, `cloudscape` and `oracle`, which differ only in that identifier columns declared char(10) in `cloudscape` are varchar(10) in `oracle` and the item image is varchar(255).

#### Scenario: PS-DATAMODE-REQU-0001 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0001
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL provide catalog table definitions for two database vendors, `cloudscape` and `oracle`, which differ only in that identifier columns declared char(10) in `cloudscape` are varchar(10) in `oracle` and the item image is varchar(255).

### Requirement: provide seed data of 5 categories (FISH (PS-DATAMODE-REQU-0002)
ID: SWHJ9-R-0646
Recovered from: PS-DATAMODE-REQU-0002
The system SHALL provide seed data of `5` categories (`FISH`, `DOGS`, `REPTILES`, `CATS`, `BIRDS`), `16` products and `28` items, each carrying details in `en-US`, `ja-JP` and `zh-CN` (item `EST-15` has no `ja-JP` details).

#### Scenario: PS-DATAMODE-REQU-0002 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0002
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL provide seed data of `5` categories (`FISH`, `DOGS`, `REPTILES`, `CATS`, `BIRDS`), `16` products and `28` items, each carrying details in `en-US`, `ja-JP` and `zh-CN` (item `EST-15` has no `ja-JP` details).

### Requirement: provide seed item prices per locale, such (PS-DATAMODE-REQU-0003)
ID: SWHJ9-R-3004
Recovered from: PS-DATAMODE-REQU-0003
The system SHALL provide seed item prices per locale, such that item `EST-1` has `ListPrice` `16.50` and `UnitCost` `10.00` for `en-US`; other items and locales carry their own `ListPrice` and `UnitCost` values in the seed document.

#### Scenario: PS-DATAMODE-REQU-0003 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0003
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL provide seed item prices per locale, such that item `EST-1` has `ListPrice` `16.50` and `UnitCost` `10.00` for `en-US`; other items and locales carry their own `ListPrice` and `UnitCost` values in the seed document.

### Requirement: provide seed sign-on users with ids j2ee (PS-DATAMODE-REQU-0004)
ID: SWHJ9-R-0647
Recovered from: PS-DATAMODE-REQU-0004
The system SHALL provide seed sign-on users with ids `j2ee`, `j2ee-ja`, `shopper` and `j2ee-zh`, each with a password, and seed customers with the same ids.

#### Scenario: PS-DATAMODE-REQU-0004 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0004
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL provide seed sign-on users with ids `j2ee`, `j2ee-ja`, `shopper` and `j2ee-zh`, each with a password, and seed customers with the same ids.

### Requirement: the system SHALL set PreferredLanguage to en_US (PS-DATAMODE-REQU-0005)
ID: SWHJ9-R-0648
Recovered from: PS-DATAMODE-REQU-0005
GIVEN a seed customer WHEN the profile is loaded THEN the system SHALL set `PreferredLanguage` to `en_US` (`shopper`, `j2ee`), `ja_JP` (`j2ee-ja`) or `zh_CN` (`j2ee-zh`), with `FavoriteCategory` `REPTILES`, `MyListPreference` `true` and `BannerPreference` `false`.

#### Scenario: PS-DATAMODE-REQU-0005 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0005
- **WHEN** the situation arises in the data model
- **THEN** GIVEN a seed customer WHEN the profile is loaded THEN the system SHALL set `PreferredLanguage` to `en_US` (`shopper`, `j2ee`), `ja_JP` (`j2ee-ja`) or `zh_CN` (`j2ee-zh`), with `FavoriteCategory` `REPTILES`, `MyListPreference` `true` and `BannerPreference` `false`.

### Requirement: be structured as Populate (Users, Customers, Catalog) (PS-DATAMODE-REQU-0006)
ID: SWHJ9-R-2106
Recovered from: PS-DATAMODE-REQU-0006
The seed document SHALL be structured as `Populate (Users, Customers, Catalog)`, with `Catalog (Categories, Products, Items)`, `User (Password)` and `Customer (Account, Profile)`, where `Account` holds a required `ContactInfo` and an optional `CreditCard`.

#### Scenario: PS-DATAMODE-REQU-0006 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0006
- **WHEN** the situation arises in the data model
- **THEN** The seed document SHALL be structured as `Populate (Users, Customers, Catalog)`, with `Catalog (Categories, Products, Items)`, `User (Password)` and `Customer (Account, Profile)`, where `Account` holds a required `ContactInfo` and an optional `CreditCard`.

### Requirement: require ContactInfo to hold FamilyName, GivenName, Address (PS-DATAMODE-REQU-0007)
ID: SWHJ9-R-0146
Recovered from: PS-DATAMODE-REQU-0007
The seed document SHALL require `ContactInfo` to hold `FamilyName`, `GivenName`, `Address`, `Email` and `Phone`; `Address` to hold one or two `StreetName`, `City`, `State`, `ZipCode` and an optional `Country`; `CreditCard` to hold `CardNumber`, `CardType` and `ExpiryDate`.

#### Scenario: PS-DATAMODE-REQU-0007 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0007
- **WHEN** the situation arises in the data model
- **THEN** The seed document SHALL require `ContactInfo` to hold `FamilyName`, `GivenName`, `Address`, `Email` and `Phone`; `Address` to hold one or two `StreetName`, `City`, `State`, `ZipCode` and an optional `Country`; `CreditCard` to hold `CardNumber`, `CardType` and `ExpiryDate`.

### Requirement: require ItemDetails to hold ListPrice, UnitCost, zero (PS-DATAMODE-REQU-0008)
ID: SWHJ9-R-2107
Recovered from: PS-DATAMODE-REQU-0008
The seed document SHALL require `ItemDetails` to hold `ListPrice`, `UnitCost`, zero to five `Attribute` elements, then `Image` and `Description`, in that order, with a required `xml:lang`.

#### Scenario: PS-DATAMODE-REQU-0008 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-REQU-0008
- **WHEN** the situation arises in the data model
- **THEN** The seed document SHALL require `ItemDetails` to hold `ListPrice`, `UnitCost`, zero to five `Attribute` elements, then `Image` and `Description`, in that order, with a required `xml:lang`.

### Requirement: for each of the six catalog tables (PS-DATAMODE-WORK-0001)
ID: SWHJ9-R-0649
Recovered from: PS-DATAMODE-WORK-0001
The system SHALL, for each of the six catalog tables (`category`, `category_details`, `product`, `product_details`, `item`, `item_details`), provide a check statement (`select * from <table>`), a create statement, an insert statement taking positional parameters and a drop statement, for each dialect.

#### Scenario: PS-DATAMODE-WORK-0001 behaviour
- **GIVEN** the situation described by record PS-DATAMODE-WORK-0001
- **WHEN** the situation arises in the data model
- **THEN** The system SHALL, for each of the six catalog tables (`category`, `category_details`, `product`, `product_details`, `item`, `item_details`), provide a check statement (`select * from <table>`), a create statement, an insert statement taking positional parameters and a drop statement, for each dialect.

### Requirement: keep the Product table product with: productid (PS-DATAMODEL-ENT-0003)
ID: SWHJ9-R-2108
Recovered from: PS-DATAMODEL-ENT-0003
The system SHALL keep the Product table `product` with: `productid` char(10) not null, `catid` char(10) not null; primary key `pk_product`; foreign key `fk_product_1` to category (cloudscape dialect; the oracle dialect uses varchar(10) for the char(10) columns and varchar(255) for item image).

#### Scenario: PS-DATAMODEL-ENT-0003 behaviour
- **GIVEN** the situation described by record PS-DATAMODEL-ENT-0003
- **WHEN** the situation arises in the data model
- **THEN** The catalog stores product records with the required and optional fields and links to its parent record, so that nothing exists without its parent.

### Requirement: keep the Item table item with: itemid (PS-DATAMODEL-ENT-0005)
ID: SWHJ9-R-2109
Recovered from: PS-DATAMODEL-ENT-0005
The system SHALL keep the Item table `item` with: `itemid` char(10) not null, `productid` char(10) not null; primary key `pk_item`; foreign key `fk_item_1` to product (cloudscape dialect; the oracle dialect uses varchar(10) for the char(10) columns and varchar(255) for item image).

#### Scenario: PS-DATAMODEL-ENT-0005 behaviour
- **GIVEN** the situation described by record PS-DATAMODEL-ENT-0005
- **WHEN** the situation arises in the data model
- **THEN** The catalog stores item records with the required and optional fields and links to its parent record, so that nothing exists without its parent.

### Requirement: hold catalog read statements for two database (PS-DATAMODEL-REQ-0001)
ID: SWHJ9-R-0650
Recovered from: PS-DATAMODEL-REQ-0001
The system SHALL hold catalog read statements for two database dialects, `cloudscape` (ANSI joins) and `oracle` (comma joins with where-clause equality), for the seven methods `GET_CATEGORY`, `GET_CATEGORIES`, `GET_PRODUCT`, `GET_PRODUCTS`, `GET_ITEM`, `GET_ITEMS`, `SEARCH_ITEMS`.

#### Scenario: PS-DATAMODEL-REQ-0001 behaviour
- **GIVEN** the situation described by record PS-DATAMODEL-REQ-0001
- **WHEN** the situation arises in the data model
- **THEN** The catalog can run on either of two supported databases, with the same results.

### Requirement: be seeded with five categories FISH, DOGS (PS-DATAMODEL-SEED-0001)
ID: SWHJ9-R-0651
Recovered from: PS-DATAMODEL-SEED-0001
The system SHALL be seeded with five categories `FISH`, `DOGS`, `REPTILES`, `CATS`, `BIRDS`, each named in `en-US` (`Fish`, `Dogs`, `Reptiles`, `Cats`, `Birds`), `ja-JP` and `zh-CN`.

#### Scenario: PS-DATAMODEL-SEED-0001 behaviour
- **GIVEN** the situation described by record PS-DATAMODEL-SEED-0001
- **WHEN** the situation arises in the data model
- **THEN** The sample catalog has five animal categories, each named in English, Japanese and Chinese.

### Requirement: create three XA datasources, each creating its (SETUP-DATA-MODEL-ENTITY-0001)
ID: SWHJ9-R-0652
Recovered from: SETUP-DATA-MODEL-ENTITY-0001
The setup procedure SHALL create three XA datasources, each creating its Cloudscape database on first use: `jdbc/petstore/PetStoreDB` (database `PetStoreDB`), `jdbc/supplier/SupplierDB` (database `SupplierDB`) and `jdbc/opc/OPCDB` (database `OPCDB`).

#### Scenario: SETUP-DATA-MODEL-ENTITY-0001 behaviour
- **GIVEN** the situation described by record SETUP-DATA-MODEL-ENTITY-0001
- **WHEN** the situation arises in the data model
- **THEN** The installer sets up three separate databases: one for the store, one for the supplier and one for order processing.

### Requirement: for each of petstore.ear, opc.ear, supplier.ear and (SETUP-DATA-MODEL-WORKFLOW-0001)
ID: SWHJ9-R-0653
Recovered from: SETUP-DATA-MODEL-WORKFLOW-0001
The deploy step SHALL, for each of `petstore.ear`, `opc.ear`, `supplier.ear` and `petstoreadmin.ear` in that order, first generate its SQL and then deploy it to the configured server, and SHALL then tell the operator to restart the database and server and browse to `http://${j2ee.server.name}:${j2ee.server.port}/petstore`.

#### Scenario: SETUP-DATA-MODEL-WORKFLOW-0001 behaviour
- **GIVEN** the situation described by record SETUP-DATA-MODEL-WORKFLOW-0001
- **WHEN** the situation arises in the data model
- **THEN** Installing the application generates the database tables for each of the four applications and then deploys them; afterwards the operator restarts the database and server.

### Requirement: resolve the schema namespaces http://blueprints.j2ee.sun.com/TPALineItem, http://blueprints.j2ee.sun.com/TPAInvoice and (XMLD-DATAMOD-INT-0011)
ID: SWHJ9-R-0654
Recovered from: XMLD-DATAMOD-INT-0011
The system SHALL resolve the schema namespaces `http://blueprints.j2ee.sun.com/TPALineItem`, `http://blueprints.j2ee.sun.com/TPAInvoice` and `http://blueprints.j2ee.sun.com/TPASupplierOrder` to the bundled XSD files, and the public identifiers for PurchaseOrder, SupplierOrder, LineItem, Address, ContactInfo and CreditCard (version `1.1`) to DTDs in the corresponding component packages.

#### Scenario: XMLD-DATAMOD-INT-0011 behaviour
- **GIVEN** the situation described by record XMLD-DATAMOD-INT-0011
- **WHEN** the situation arises in the data model
- **THEN** Document formats are looked up locally from the application's own copies instead of being downloaded.
