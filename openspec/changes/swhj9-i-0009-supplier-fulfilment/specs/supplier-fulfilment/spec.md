## ADDED Requirements

### Requirement: The OPC enterprise application SHALL include the purchase order (LDG-L0-7-015)
ID: SWHJ9-R-2675
Recovered from: LDG-L0-7-015
The OPC enterprise application SHALL include the purchase order EJB module `po-ejb.jar`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2675.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the supplier purchase order queue java:comp/env/jms/PurchaseOrderQueue (LDG-L0-9-005)
ID: SWHJ9-R-2747
Recovered from: LDG-L0-9-005
The system SHALL name the supplier purchase order queue `java:comp/env/jms/PurchaseOrderQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2747.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: listen on jms/opc/OrderApprovalQueue for order approval. The system SHALL (LDG-L0-13-005)
ID: SWHJ9-R-2592
Recovered from: LDG-L0-13-005
The system SHALL listen on `jms/opc/OrderApprovalQueue` for order approval. The system SHALL map the process manager reference to `ejb/opc/processmanager/ProcessManager`, the queue factory to `jms/opc/QueueConnectionFactory`, the entity catalog URL to `http://localhost:8000/opc/EntityCatalog.jsp`, the mail queue to `jms/opc/MailOrderApprovalQueue`, and the supplier purchase order queue to `jms/supplier/PurchaseOrderQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2592.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: include the EJB module supplierpo-ejb.jar in the supplier application (LDG-L0-51-022)
ID: SWHJ9-R-2593
Recovered from: LDG-L0-51-022
The system SHALL include the EJB module `supplierpo-ejb.jar` in the supplier application.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2593.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: serve web module supplier.war at context root supplier (LDG-L0-51-023)
ID: SWHJ9-R-2594
Recovered from: LDG-L0-51-023
The system SHALL serve web module `supplier.war` at context root `supplier`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2594.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: include the EJB module supplier-ejb.jar in the supplier application (LDG-L0-51-024)
ID: SWHJ9-R-2595
Recovered from: LDG-L0-51-024
The system SHALL include the EJB module `supplier-ejb.jar` in the supplier application.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2595.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the inventory EJB lookup java:comp/env/ejb/Inventory in the supplier (LDG-L0-51-026)
ID: SWHJ9-R-2596
Recovered from: LDG-L0-51-026
The system SHALL name the inventory EJB lookup `java:comp/env/ejb/Inventory` in the supplier inventory web module.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2596.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the order fulfillment facade lookup java:comp/env/ejb/OrderFulfillmentFacade (LDG-L0-51-027)
ID: SWHJ9-R-2597
Recovered from: LDG-L0-51-027
The system SHALL name the order fulfillment facade lookup `java:comp/env/ejb/OrderFulfillmentFacade`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2597.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the user transaction lookup java:comp/UserTransaction (LDG-L0-51-028)
ID: SWHJ9-R-2598
Recovered from: LDG-L0-51-028
The system SHALL name the user transaction lookup `java:comp/UserTransaction`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2598.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the supplier order transition delegate lookup java:comp/env/param/transitiondelegate/SupplierOrderTD (LDG-L0-51-029)
ID: SWHJ9-R-2599
Recovered from: LDG-L0-51-029
The system SHALL name the supplier order transition delegate lookup `java:comp/env/param/transitiondelegate/SupplierOrderTD`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2599.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: prevent instantiation of the inventory web name constants holder (LDG-L0-51-030)
ID: SWHJ9-R-2600
Recovered from: LDG-L0-51-030
The system SHALL prevent instantiation of the inventory web name constants holder.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2600.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: prevent instantiation of the order fulfillment name constants holder (LDG-L0-51-031)
ID: SWHJ9-R-2601
Recovered from: LDG-L0-51-031
The system SHALL prevent instantiation of the order fulfillment name constants holder.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2601.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the supplier order EJB lookup java:comp/env/ejb/SupplierOrder (LDG-L0-51-032)
ID: SWHJ9-R-2602
Recovered from: LDG-L0-51-032
The system SHALL name the supplier order EJB lookup `java:comp/env/ejb/SupplierOrder`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2602.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the line item EJB lookup java:comp/env/ejb/LineItem (LDG-L0-51-033)
ID: SWHJ9-R-2603
Recovered from: LDG-L0-51-033
The system SHALL name the line item EJB lookup `java:comp/env/ejb/LineItem`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2603.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the inventory EJB lookup java:comp/env/ejb/Inventory in order fulfillment (LDG-L0-51-034)
ID: SWHJ9-R-2604
Recovered from: LDG-L0-51-034
The system SHALL name the inventory EJB lookup `java:comp/env/ejb/Inventory` in order fulfillment.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2604.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the XML validation parameter for supplier order java:comp/env/param/xml/validation/SupplierOrder (LDG-L0-51-035)
ID: SWHJ9-R-2605
Recovered from: LDG-L0-51-035
The system SHALL name the XML validation parameter for supplier order `java:comp/env/param/xml/validation/SupplierOrder`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2605.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the XSD validation parameter for supplier order java:comp/env/param/xml/xsdvalidation/SupplierOrder (LDG-L0-51-036)
ID: SWHJ9-R-2606
Recovered from: LDG-L0-51-036
The system SHALL name the XSD validation parameter for supplier order `java:comp/env/param/xml/xsdvalidation/SupplierOrder`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2606.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the XSD validation parameter for invoice java:comp/env/param/xml/xsdvalidation/Invoice (LDG-L0-51-037)
ID: SWHJ9-R-2607
Recovered from: LDG-L0-51-037
The system SHALL name the XSD validation parameter for invoice `java:comp/env/param/xml/xsdvalidation/Invoice`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2607.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the supplier order schema parameter java:comp/env/param/xml/SupplierOrderSchema (LDG-L0-51-038)
ID: SWHJ9-R-2608
Recovered from: LDG-L0-51-038
The system SHALL name the supplier order schema parameter `java:comp/env/param/xml/SupplierOrderSchema`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2608.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the entity catalog URL lookup java:comp/env/url/EntityCatalogURL (LDG-L0-51-039)
ID: SWHJ9-R-2609
Recovered from: LDG-L0-51-039
The system SHALL name the entity catalog URL lookup `java:comp/env/url/EntityCatalogURL`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2609.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: obtain the topic connection factory used to send invoices (LDG-L0-52-001)
ID: SWHJ9-R-2610
Recovered from: LDG-L0-52-001
The system SHALL obtain the topic connection factory used to send invoices from the location `java:comp/env/jms/TopicConnectionFactory`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2610.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the invoice topic at java:comp/env/jms/opc/InvoiceTopic (LDG-L0-52-002)
ID: SWHJ9-R-2611
Recovered from: LDG-L0-52-002
The system SHALL look up the invoice topic at `java:comp/env/jms/opc/InvoiceTopic`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2611.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the order fulfillment facade at java:comp/env/ejb/OrderFulfillmentFacade (LDG-L0-52-003)
ID: SWHJ9-R-2612
Recovered from: LDG-L0-52-003
The system SHALL look up the order fulfillment facade at `java:comp/env/ejb/OrderFulfillmentFacade`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2612.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the supplier order transition delegate parameter at (LDG-L0-52-004)
ID: SWHJ9-R-2613
Recovered from: LDG-L0-52-004
The system SHALL look up the supplier order transition delegate parameter at `java:comp/env/param/transitiondelegate/SupplierOrderTD`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2613.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: prevent the supplier process-PO constants class from being instantiated (LDG-L0-52-005)
ID: SWHJ9-R-2614
Recovered from: LDG-L0-52-005
The system SHALL prevent the supplier process-PO constants class from being instantiated.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2614.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the inventory home at java:comp/env/ejb/Inventory (LDG-L0-52-006)
ID: SWHJ9-R-2615
Recovered from: LDG-L0-52-006
The system SHALL look up the inventory home at `java:comp/env/ejb/Inventory`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2615.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: read inventory populate XML using root InventoryList, element Inventory (LDG-L0-52-007)
ID: SWHJ9-R-0928
Recovered from: LDG-L0-52-007
The system SHALL read inventory populate XML using root `InventoryList`, element `Inventory`, id path `Inventory/@id` and quantity path `Inventory/@quantity`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0928.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store the root tag given when an inventory populator (LDG-L0-52-008)
ID: SWHJ9-R-2616
Recovered from: LDG-L0-52-008
The system SHALL store the root tag given when an inventory populator is created.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2616.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let a populate exception carry a message and an (LDG-L0-52-009)
ID: SWHJ9-R-2617
Recovered from: LDG-L0-52-009
The system SHALL let a populate exception carry a message and an optional wrapped exception, where the message-only and exception-only forms use null for the missing part.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2617.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the root cause of a populate exception: GIVEN (LDG-L0-52-010)
ID: SWHJ9-R-2618
Recovered from: LDG-L0-52-010
The system SHALL return the root cause of a populate exception: GIVEN the wrapped exception is a populate exception WHEN the root cause is requested THEN recurse to its root cause; otherwise return the wrapped exception, or the exception itself if none is wrapped.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2618.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: prevent instantiation of the supplier JNDI names holder (LDG-L0-53-001)
ID: SWHJ9-R-2619
Recovered from: LDG-L0-53-001
The system SHALL prevent instantiation of the supplier JNDI names holder.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2619.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the topic connection factory at java:comp/env/jms/TopicConnectionFactory (LDG-L0-53-002)
ID: SWHJ9-R-2620
Recovered from: LDG-L0-53-002
The system SHALL look up the topic connection factory at `java:comp/env/jms/TopicConnectionFactory`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2620.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the invoice topic at java:comp/env/jms/opc/InvoiceTopic (LDG-L0-53-003)
ID: SWHJ9-R-2621
Recovered from: LDG-L0-53-003
The system SHALL look up the invoice topic at `java:comp/env/jms/opc/InvoiceTopic`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2621.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: keep the given topic connection factory and topic in (LDG-L0-53-004)
ID: SWHJ9-R-2622
Recovered from: LDG-L0-53-004
The system SHALL keep the given topic connection factory and topic in the sender for later publishing.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2622.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on sending a message, create a connection, a non-transacted (LDG-L0-53-005)
ID: SWHJ9-R-0929
Recovered from: LDG-L0-53-005
The system SHALL, on sending a message, create a connection, a non-transacted session with `Session.AUTO_ACKNOWLEDGE`, a publisher and a text message holding the string, and publish it. The system SHALL NOT start the connection and SHALL NOT check the message for null or empty. GIVEN the connection exists after the send attempt, WHEN the attempt succeeds or fails, THEN the system SHALL close the connection. GIVEN a messaging failure, WHEN sending, THEN the JMSException SHALL propagate to the caller after the connection is closed.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0929.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: map the receiver request processor to /RcvrRequestProcessor (LDG-L0-53-006)
ID: SWHJ9-R-2623
Recovered from: LDG-L0-53-006
The system SHALL map the receiver request processor to `/RcvrRequestProcessor`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2623.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use topic connection factory resource jms/TopicConnectionFactory of type javax.jms.TopicConnectionFactory (LDG-L0-53-009)
ID: SWHJ9-R-2624
Recovered from: LDG-L0-53-009
The system SHALL use topic connection factory resource `jms/TopicConnectionFactory` of type `javax.jms.TopicConnectionFactory`, authenticated by `Container` and `Shareable`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2624.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: configure a string environment entry param/transitiondelegate/SupplierOrderTD (LDG-L0-53-013)
ID: SWHJ9-R-0930
Recovered from: LDG-L0-53-013
The system SHALL configure a string environment entry `param/transitiondelegate/SupplierOrderTD`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0930.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: reference the order fulfilment facade session bean through local (LDG-L0-53-014)
ID: SWHJ9-R-2625
Recovered from: LDG-L0-53-014
The system SHALL reference the order fulfilment facade session bean through local reference `ejb/OrderFulfillmentFacade`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2625.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: reference the inventory entity bean through local reference ejb/Inventory (LDG-L0-53-015)
ID: SWHJ9-R-2626
Recovered from: LDG-L0-53-015
The system SHALL reference the inventory entity bean through local reference `ejb/Inventory`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2626.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: show a page titled >Java Pet Store - Supplier (LDG-L0-53-016)
ID: SWHJ9-R-2627
Recovered from: LDG-L0-53-016
The system SHALL show a page titled `>Java Pet Store - Supplier Home Page` with heading `Java Pet Store - Supplier Home Page` and message `Inventory was updated successfully !!!!!`. The system SHALL offer prompt `To view current inventory, click here :` with button `Display Inventory`; WHEN clicked, THEN it SHALL post to the request processor with currentScreen `displayinventory`. The system SHALL offer prompt `To logout of Pet Store Supplier, click here :` with button `Logout`; WHEN clicked, THEN it SHALL post with currentScreen `logout`.

#### Scenario: Surface displayed and used
ID: SWHJ9-R-2627.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: use index.html as the welcome file. The system SHALL (LDG-L0-53-017)
ID: SWHJ9-R-0931
Recovered from: LDG-L0-53-017
The system SHALL use `index.html` as the welcome file. The system SHALL declare resource environment reference `jms/opc/InvoiceTopic` of type `javax.jms.Topic`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0931.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: display the supplier home page titled and headed Java (LDG-L0-54-002)
ID: SWHJ9-R-2628
Recovered from: LDG-L0-54-002
The system SHALL display the supplier home page titled and headed `Java Pet Store - Supplier Home Page`, explaining that the application enables updating inventory items, filling items marked `Back Ordered`.

#### Scenario: Surface displayed and used
ID: SWHJ9-R-2628.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: offer a Display Inventory button with the prompt To (LDG-L0-54-003)
ID: SWHJ9-R-2629
Recovered from: LDG-L0-54-003
The system SHALL offer a `Display Inventory` button with the prompt `To view current inventory, click here :` that submits to the supplier request processor with screen `displayinventory`, and a `Logout` button with the prompt `To logout of Pet Store Supplier, click here :` that submits with screen `logout`.

#### Scenario: Surface displayed and used
ID: SWHJ9-R-2629.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: keep Inventory as a persistent, non-reentrant entity keyed by (LDG-L0-55-001)
ID: SWHJ9-R-0932
Recovered from: LDG-L0-55-001
The system SHALL keep Inventory as a persistent, non-reentrant entity keyed by a String item identifier (`itemId`), persisting `itemId` as the primary key. GIVEN an Inventory call WHEN the security identity is determined THEN the system SHALL use the caller's identity (`use-caller-identity`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0932.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: persist a quantity field for each Inventory item (LDG-L0-55-002)
ID: SWHJ9-R-2630
Recovered from: LDG-L0-55-002
The system SHALL persist a `quantity` field for each Inventory item.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2630.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN all inventory items are requested THEN the system (LDG-L0-55-003)
ID: SWHJ9-R-2631
Recovered from: LDG-L0-55-003
WHEN all inventory items are requested THEN the system SHALL return all Inventory items using the query `Select OBJECT(a) From Inventory a`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2631.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: declare the supplier order message consumer with destination type (LDG-L0-55-004)
ID: SWHJ9-R-0933
Recovered from: LDG-L0-55-004
The system SHALL declare the supplier order message consumer with destination type `javax.jms.Queue`, transaction type `Container`, and a resource environment reference `jms/opc/InvoiceTopic` of type `javax.jms.Topic`. The descriptor does not state that it publishes or what it processes.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0933.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide the supplier order consumer a String setting param/transitiondelegate/SupplierOrderTD (LDG-L0-55-005)
ID: SWHJ9-R-0934
Recovered from: LDG-L0-55-005
The system SHALL provide the supplier order consumer a String setting `param/transitiondelegate/SupplierOrderTD` (value redacted).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0934.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the supplier order consumer a local reference ejb/OrderFulfillmentFacade (LDG-L0-55-006)
ID: SWHJ9-R-0935
Recovered from: LDG-L0-55-006
The system SHALL give the supplier order consumer a local reference `ejb/OrderFulfillmentFacade` of type Session, linked to `OrderFulfillmentFacadeEJB`. Delegation is not shown by the descriptor.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0935.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide the supplier order consumer a container-authenticated, shareable queue (LDG-L0-55-007)
ID: SWHJ9-R-2632
Recovered from: LDG-L0-55-007
The system SHALL provide the supplier order consumer a container-authenticated, shareable queue connection factory.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2632.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide the supplier order consumer a container-authenticated, shareable topic (LDG-L0-55-008)
ID: SWHJ9-R-2633
Recovered from: LDG-L0-55-008
The system SHALL provide the supplier order consumer a container-authenticated, shareable topic connection factory.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2633.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run order fulfilment as a stateless service with container-managed (LDG-L0-55-009)
ID: SWHJ9-R-2634
Recovered from: LDG-L0-55-009
The system SHALL run order fulfilment as a stateless service with container-managed transactions.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2634.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide a Boolean setting param/xml/validation/SupplierOrder configuring supplier order XML (LDG-L0-55-010)
ID: SWHJ9-R-0936
Recovered from: LDG-L0-55-010
The system SHALL provide a Boolean setting `param/xml/validation/SupplierOrder` configuring supplier order XML validation (value redacted).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0936.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide a Boolean setting param/xml/xsdvalidation/SupplierOrder configuring XSD validation of (LDG-L0-55-011)
ID: SWHJ9-R-0937
Recovered from: LDG-L0-55-011
The system SHALL provide a Boolean setting `param/xml/xsdvalidation/SupplierOrder` configuring XSD validation of supplier orders (value redacted).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0937.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide a Boolean setting param/xml/xsdvalidation/Invoice configuring XSD validation of (LDG-L0-55-012)
ID: SWHJ9-R-0938
Recovered from: LDG-L0-55-012
The system SHALL provide a Boolean setting `param/xml/xsdvalidation/Invoice` configuring XSD validation of invoices (value redacted).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0938.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide a String setting param/xml/SupplierOrderSchema giving the supplier order (LDG-L0-55-013)
ID: SWHJ9-R-0939
Recovered from: LDG-L0-55-013
The system SHALL provide a String setting `param/xml/SupplierOrderSchema` giving the supplier order schema (value redacted).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0939.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let order fulfilment reference the SupplierOrder entity locally (LDG-L0-55-014)
ID: SWHJ9-R-2635
Recovered from: LDG-L0-55-014
The system SHALL let order fulfilment reference the SupplierOrder entity locally.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2635.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let order fulfilment reference the Address entity locally (LDG-L0-55-015)
ID: SWHJ9-R-2636
Recovered from: LDG-L0-55-015
The system SHALL let order fulfilment reference the Address entity locally.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2636.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let order fulfilment reference the ContactInfo entity locally (LDG-L0-55-016)
ID: SWHJ9-R-2637
Recovered from: LDG-L0-55-016
The system SHALL let order fulfilment reference the ContactInfo entity locally.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2637.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let order fulfilment reference the LineItem entity locally (LDG-L0-55-017)
ID: SWHJ9-R-2638
Recovered from: LDG-L0-55-017
The system SHALL let order fulfilment reference the LineItem entity locally.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2638.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let order fulfilment reference the Inventory entity locally (LDG-L0-55-018)
ID: SWHJ9-R-2639
Recovered from: LDG-L0-55-018
The system SHALL let order fulfilment reference the Inventory entity locally.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2639.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give order fulfilment the entity catalog URL as a (LDG-L0-55-019)
ID: SWHJ9-R-0940
Recovered from: LDG-L0-55-019
The system SHALL give order fulfilment the entity catalog URL as a container-authenticated URL resource of type `java.net.URL`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0940.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow any caller, with no role required, to invoke (LDG-L0-55-020)
ID: SWHJ9-R-0162
Recovered from: LDG-L0-55-020
The system SHALL allow any caller, with no role required, to invoke all Inventory methods (`unchecked`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0162.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow all supplier order consumer methods with no role (LDG-L0-55-021)
ID: SWHJ9-R-0163
Recovered from: LDG-L0-55-021
The system SHALL allow all supplier order consumer methods with no role required (`unchecked`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0163.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow all order fulfilment methods with no role required (LDG-L0-55-022)
ID: SWHJ9-R-0164
Recovered from: LDG-L0-55-022
The system SHALL allow all order fulfilment methods with no role required (`unchecked`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0164.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the item identifier of an inventory item is (LDG-L0-55-023)
ID: SWHJ9-R-2640
Recovered from: LDG-L0-55-023
WHEN the item identifier of an inventory item is read THEN the system SHALL run it in a transaction, joining the caller's or starting one (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2640.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the quantity of an inventory item is read (LDG-L0-55-024)
ID: SWHJ9-R-2641
Recovered from: LDG-L0-55-024
WHEN the quantity of an inventory item is read THEN the system SHALL run it in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2641.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN an inventory quantity is set THEN the system (LDG-L0-55-025)
ID: SWHJ9-R-2642
Recovered from: LDG-L0-55-025
WHEN an inventory quantity is set THEN the system SHALL run it in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2642.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN an inventory quantity is reduced THEN the system (LDG-L0-55-026)
ID: SWHJ9-R-2643
Recovered from: LDG-L0-55-026
WHEN an inventory quantity is reduced THEN the system SHALL run it in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2643.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN an inventory item is created with an item (LDG-L0-55-027)
ID: SWHJ9-R-2644
Recovered from: LDG-L0-55-027
WHEN an inventory item is created with an item identifier and quantity THEN the system SHALL run it in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2644.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN an inventory item is looked up by primary (LDG-L0-55-028)
ID: SWHJ9-R-2645
Recovered from: LDG-L0-55-028
WHEN an inventory item is looked up by primary key THEN the system SHALL run it in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2645.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN all inventory items are listed THEN the system (LDG-L0-55-029)
ID: SWHJ9-R-2646
Recovered from: LDG-L0-55-029
WHEN all inventory items are listed THEN the system SHALL run it in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2646.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a message arrives at the supplier order consumer (LDG-L0-55-030)
ID: SWHJ9-R-2647
Recovered from: LDG-L0-55-030
WHEN a message arrives at the supplier order consumer THEN the system SHALL process it in a transaction (`Required`), all or nothing.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2647.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a purchase order is processed by identifier THEN (LDG-L0-55-031)
ID: SWHJ9-R-2648
Recovered from: LDG-L0-55-031
WHEN a purchase order is processed by identifier THEN the system SHALL run it in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2648.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN pending purchase orders are processed THEN the system (LDG-L0-55-032)
ID: SWHJ9-R-3082
Recovered from: LDG-L0-55-032
WHEN pending purchase orders are processed THEN the system SHALL run it in a transaction (`Required`). The system declares no transaction attribute for other Inventory methods (such as remove and other home methods) nor for order fulfilment beyond processing a purchase order and processing pending purchase orders.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3082.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: bind the topic connection factory reference jms/TopicConnectionFactory of the (LDG-L0-56-001)
ID: SWHJ9-R-2649
Recovered from: LDG-L0-56-001
The system SHALL bind the topic connection factory reference `jms/TopicConnectionFactory` of the supplier web module to the JNDI name `jms/supplier/TopicConnectionFactory`, with default resource principal `j2ee`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2649.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: map the resource environment reference jms/opc/InvoiceTopic to the JNDI (LDG-L0-56-002)
ID: SWHJ9-R-2650
Recovered from: LDG-L0-56-002
The system SHALL map the resource environment reference `jms/opc/InvoiceTopic` to the JNDI name `jms/opc/InvoiceTopic`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2650.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: bind LineItemEJB to ejb/supplier/supplierpo/LineItemEJB (LDG-L0-56-003)
ID: SWHJ9-R-2651
Recovered from: LDG-L0-56-003
The system SHALL bind LineItemEJB to `ejb/supplier/supplierpo/LineItemEJB`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2651.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: bind AddressEJB to ejb/supplier/supplierpo/AddressEJB (LDG-L0-56-006)
ID: SWHJ9-R-2652
Recovered from: LDG-L0-56-006
The system SHALL bind AddressEJB to `ejb/supplier/supplierpo/AddressEJB`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2652.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: bind SupplierOrderEJB to ejb/supplier/supplierpo/SupplierOrder, map its ejb/ContactInfo reference to (LDG-L0-56-009)
ID: SWHJ9-R-0941
Recovered from: LDG-L0-56-009
The system SHALL bind SupplierOrderEJB to `ejb/supplier/supplierpo/SupplierOrder`, map its `ejb/ContactInfo` reference to `ejb/supplier/supplierpo/ContactInfo` and its `ejb/LineItem` reference to `ejb/supplier/supplierpo/LineItem`, and bind ContactInfoEJB to `ejb/supplier/supplierpo/ContactInfo` with its `ejb/Address` reference mapped to `ejb/supplier/supplierpo/Address`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0941.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when orders are found by status with a String (LDG-L0-56-012)
ID: SWHJ9-R-2653
Recovered from: LDG-L0-56-012
The system SHALL, when orders are found by status with a String status, return the distinct `poId` of orders whose `poStatus` equals the status.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2653.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when storing the order-to-line-item relationship row, update the order (LDG-L0-57-002)
ID: SWHJ9-R-2654
Recovered from: LDG-L0-57-002
The system SHALL, when storing the order-to-line-item relationship row, update the order id of the join row for a given line item.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2654.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when finding line items by order, select the line (LDG-L0-57-003)
ID: SWHJ9-R-2655
Recovered from: LDG-L0-57-003
The system SHALL, when finding line items by order, select the line item keys whose order id matches.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2655.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when deleting a relationship row, delete the join row (LDG-L0-57-004)
ID: SWHJ9-R-2656
Recovered from: LDG-L0-57-004
The system SHALL, when deleting a relationship row, delete the join row by line item key.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2656.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when loading a relationship row, select the order id (LDG-L0-57-005)
ID: SWHJ9-R-2657
Recovered from: LDG-L0-57-005
The system SHALL, when loading a relationship row, select the order id for a line item key.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2657.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on find by primary key on the join table (LDG-L0-57-006)
ID: SWHJ9-R-2658
Recovered from: LDG-L0-57-006
The system SHALL, on find by primary key on the join table, select the line item key where it equals the given key.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2658.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when creating a relationship row, insert the line item (LDG-L0-57-007)
ID: SWHJ9-R-2659
Recovered from: LDG-L0-57-007
The system SHALL, when creating a relationship row, insert the line item key and the order id.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2659.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on find by sink key, select the order id (LDG-L0-57-010)
ID: SWHJ9-R-2660
Recovered from: LDG-L0-57-010
The system SHALL, on find by sink key, select the order id for a line item key.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2660.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: bind the purchase order message-driven bean to the queue (LDG-L0-57-011)
ID: SWHJ9-R-2661
Recovered from: LDG-L0-57-011
The system SHALL bind the purchase order message-driven bean to the queue `jms/supplier/PurchaseOrderQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2661.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the order bean's resource env ref jms/opc/InvoiceTopic to (LDG-L0-57-012)
ID: SWHJ9-R-2662
Recovered from: LDG-L0-57-012
The system SHALL resolve the order bean's resource env ref `jms/opc/InvoiceTopic` to `jms/opc/InvoiceTopic`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2662.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: map jms/QueueConnectionFactory to jms/supplier/QueueConnectionFactory with default principal j2ee (LDG-L0-57-013)
ID: SWHJ9-R-2663
Recovered from: LDG-L0-57-013
The system SHALL map `jms/QueueConnectionFactory` to `jms/supplier/QueueConnectionFactory` with default principal `j2ee`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2663.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: map jms/TopicConnectionFactory to jms/supplier/TopicConnectionFactory with default principal j2ee (LDG-L0-57-014)
ID: SWHJ9-R-2664
Recovered from: LDG-L0-57-014
The system SHALL map `jms/TopicConnectionFactory` to `jms/supplier/TopicConnectionFactory` with default principal `j2ee`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2664.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the message-driven bean's ejb/OrderFulfillmentFacade ref and the facade (LDG-L0-57-015)
ID: SWHJ9-R-2665
Recovered from: LDG-L0-57-015
The system SHALL resolve the message-driven bean's `ejb/OrderFulfillmentFacade` ref and the facade bean to `ejb/supplier/OrderFulfillment/OrderFulfillmentFacade`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2665.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the facade's url/EntityCatalogURL to http://localhost:8000/opc/EntityCatalog.jsp (LDG-L0-57-016)
ID: SWHJ9-R-2666
Recovered from: LDG-L0-57-016
The system SHALL resolve the facade's `url/EntityCatalogURL` to `http://localhost:8000/opc/EntityCatalog.jsp`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2666.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the facade refs: SupplierOrder to ejb/supplier/supplierpo/SupplierOrder, Address to (LDG-L0-57-017)
ID: SWHJ9-R-2667
Recovered from: LDG-L0-57-017
The system SHALL resolve the facade refs: SupplierOrder to `ejb/supplier/supplierpo/SupplierOrder`, Address to `ejb/supplier/supplierpo/Address`, LineItem to `ejb/supplier/supplierpo/LineItem`, and Inventory to `ejb/supplier/supplier/Inventory`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2667.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: bind the inventory bean to ejb/supplier/supplier/Inventory (LDG-L0-57-018)
ID: SWHJ9-R-2668
Recovered from: LDG-L0-57-018
The system SHALL bind the inventory bean to `ejb/supplier/supplier/Inventory`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2668.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when storing inventory, update the quantity by item id (LDG-L0-57-019)
ID: SWHJ9-R-2669
Recovered from: LDG-L0-57-019
The system SHALL, when storing inventory, update the quantity by item id.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2669.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when loading inventory, select the quantity by item id (LDG-L0-57-020)
ID: SWHJ9-R-2670
Recovered from: LDG-L0-57-020
The system SHALL, when loading inventory, select the quantity by item id.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2670.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when removing inventory, delete the row by item id (LDG-L0-57-021)
ID: SWHJ9-R-2671
Recovered from: LDG-L0-57-021
The system SHALL, when removing inventory, delete the row by item id.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2671.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when creating inventory, insert the item id and quantity (LDG-L0-57-022)
ID: SWHJ9-R-2672
Recovered from: LDG-L0-57-022
The system SHALL, when creating inventory, insert the item id and quantity.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2672.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when finding inventory by primary key, select the item (LDG-L0-57-024)
ID: SWHJ9-R-2673
Recovered from: LDG-L0-57-024
The system SHALL, when finding inventory by primary key, select the item id where the item id matches.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2673.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: for findAllInventoryItems on the local home, select all item (LDG-L0-57-026)
ID: SWHJ9-R-2674
Recovered from: LDG-L0-57-026
The system SHALL, for findAllInventoryItems on the local home, select all item ids from the inventory table.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2674.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the contact info component under the name java:comp/env/ejb/ContactInfo (LDG-L0-83-001)
ID: SWHJ9-R-2676
Recovered from: LDG-L0-83-001
The system SHALL resolve the contact info component under the name `java:comp/env/ejb/ContactInfo`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2676.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the address component under the name java:comp/env/ejb/Address (LDG-L0-83-002)
ID: SWHJ9-R-2677
Recovered from: LDG-L0-83-002
The system SHALL resolve the address component under the name `java:comp/env/ejb/Address`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2677.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the line item component under the name java:comp/env/ejb/LineItem (LDG-L0-83-003)
ID: SWHJ9-R-2678
Recovered from: LDG-L0-83-003
The system SHALL resolve the line item component under the name `java:comp/env/ejb/LineItem`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2678.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the supplier order component under the name java:comp/env/ejb/SupplierOrder (LDG-L0-83-004)
ID: SWHJ9-R-2679
Recovered from: LDG-L0-83-004
The system SHALL resolve the supplier order component under the name `java:comp/env/ejb/SupplierOrder`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2679.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give an order that is placed but not yet (LDG-L0-83-005)
ID: SWHJ9-R-2680
Recovered from: LDG-L0-83-005
The system SHALL give an order that is placed but not yet approved the status `PENDING`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2680.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give an approved order the status APPROVED (LDG-L0-83-006)
ID: SWHJ9-R-2681
Recovered from: LDG-L0-83-006
The system SHALL give an approved order the status `APPROVED`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2681.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give a denied order the status DENIED (LDG-L0-83-007)
ID: SWHJ9-R-2682
Recovered from: LDG-L0-83-007
The system SHALL give a denied order the status `DENIED`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2682.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give a completed order the status COMPLETED. The order (LDG-L0-83-008)
ID: SWHJ9-R-2683
Recovered from: LDG-L0-83-008
The system SHALL give a completed order the status `COMPLETED`. The order lifecycle SHALL be `PENDING` to `APPROVED` to `COMPLETED`, or `PENDING` to `DENIED`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2683.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: NOT allow the lookup-name holder to be instantiated from (LDG-L0-83-009)
ID: SWHJ9-R-2684
Recovered from: LDG-L0-83-009
The system SHALL NOT allow the lookup-name holder to be instantiated from outside its own class.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2684.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: persist a supplier order as a container-managed entity keyed (LDG-L0-84-001)
ID: SWHJ9-R-0942
Recovered from: LDG-L0-84-001
The system SHALL persist a supplier order as a container-managed entity keyed by a String order identifier (`poId`) with order date (`poDate`) and order status (`poStatus`), non-reentrant. GIVEN supplier order, contact info, address or line item entities execute, THEN each SHALL run with the caller's identity (`use-caller-identity`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0942.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let a supplier order hold local references to contact (LDG-L0-84-002)
ID: SWHJ9-R-2685
Recovered from: LDG-L0-84-002
The system SHALL let a supplier order hold local references to contact info, address and line item entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2685.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: GIVEN a status string, WHEN supplier orders are looked (LDG-L0-84-003)
ID: SWHJ9-R-2686
Recovered from: LDG-L0-84-003
GIVEN a status string, WHEN supplier orders are looked up by status, THEN the system SHALL return the distinct supplier orders whose status equals that string.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2686.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: persist contact info with telephone, family name, email and (LDG-L0-84-004)
ID: SWHJ9-R-0943
Recovered from: LDG-L0-84-004
The system SHALL persist contact info with telephone, family name, email and given name and a local reference to an address. The system SHALL use `java.lang.Object` as the primary key class of contact info, address and line item entities, with no primary key field declared.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0943.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: persist an address with zip code, street name 2 (LDG-L0-84-005)
ID: SWHJ9-R-2687
Recovered from: LDG-L0-84-005
The system SHALL persist an address with zip code, street name 2, state, street name 1, city and country.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2687.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: persist a line item with category id, product id (LDG-L0-84-006)
ID: SWHJ9-R-2688
Recovered from: LDG-L0-84-006
The system SHALL persist a line item with category id, product id, item id, line number, quantity, unit price and quantity shipped.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2688.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: relate each supplier order one-to-one, unidirectionally, to its contact (LDG-L0-84-007)
ID: SWHJ9-R-2689
Recovered from: LDG-L0-84-007
The system SHALL relate each supplier order one-to-one, unidirectionally, to its contact info, and WHEN the order is deleted THEN the system SHALL delete its contact info.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2689.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: relate each contact info one-to-one to its address, and (LDG-L0-84-008)
ID: SWHJ9-R-0944
Recovered from: LDG-L0-84-008
The system SHALL relate each contact info one-to-one to its address, and WHEN the contact info is deleted THEN the system SHALL delete its address. The relation SHALL have an empty relation name.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0944.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: relate each supplier order to many line items through (LDG-L0-84-009)
ID: SWHJ9-R-0945
Recovered from: LDG-L0-84-009
The system SHALL relate each supplier order to many line items through a collection, one-way (no field on the line item side), and WHEN the order is deleted THEN the system SHALL delete its line items.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0945.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow any caller, without role restriction, to invoke all (LDG-L0-84-010)
ID: SWHJ9-R-0165
Recovered from: LDG-L0-84-010
The system SHALL allow any caller, without role restriction, to invoke all methods of the supplier order, contact info, address and line item entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0165.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the supplier order local methods get order id (LDG-L0-84-011)
ID: SWHJ9-R-3083
Recovered from: LDG-L0-84-011
WHEN the supplier order local methods get order id, get order date, get order status, set order status (String) or get contact info are called, THEN the system SHALL run them within a transaction, joining the caller's or starting one. No transaction attribute SHALL be declared for contact info, address or line item methods or for other supplier order methods such as the find-by-status finder.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3083.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the contact info of a supplier order (LDG-L0-85-001)
ID: SWHJ9-R-2690
Recovered from: LDG-L0-85-001
The system SHALL run setting the contact info of a supplier order inside a transaction, joining an existing one or starting one, so that the change is all or nothing.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2690.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run retrieval of the line items of a supplier (LDG-L0-85-002)
ID: SWHJ9-R-2691
Recovered from: LDG-L0-85-002
The system SHALL run retrieval of the line items of a supplier order inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2691.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run adding a line item to a supplier order (LDG-L0-85-003)
ID: SWHJ9-R-2692
Recovered from: LDG-L0-85-003
The system SHALL run adding a line item to a supplier order inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2692.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run retrieval of all items of a supplier order (LDG-L0-85-004)
ID: SWHJ9-R-2693
Recovered from: LDG-L0-85-004
The system SHALL run retrieval of all items of a supplier order inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2693.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run retrieval of the data of a supplier order (LDG-L0-85-005)
ID: SWHJ9-R-0946
Recovered from: LDG-L0-85-005
The system SHALL run retrieval of the data of a supplier order inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0946.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run creation of a supplier order from supplier order (LDG-L0-85-006)
ID: SWHJ9-R-2694
Recovered from: LDG-L0-85-006
The system SHALL run creation of a supplier order from supplier order data inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2694.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run lookup of a supplier order by primary key (LDG-L0-85-007)
ID: SWHJ9-R-2695
Recovered from: LDG-L0-85-007
The system SHALL run lookup of a supplier order by primary key inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2695.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run lookup of supplier orders by status inside a (LDG-L0-85-008)
ID: SWHJ9-R-2696
Recovered from: LDG-L0-85-008
The system SHALL run lookup of supplier orders by status inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2696.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run removal of a contact info by key inside (LDG-L0-85-009)
ID: SWHJ9-R-2697
Recovered from: LDG-L0-85-009
The system SHALL run removal of a contact info by key inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2697.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the telephone of a contact info inside (LDG-L0-85-010)
ID: SWHJ9-R-2698
Recovered from: LDG-L0-85-010
The system SHALL run reading the telephone of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2698.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the family name of a contact info (LDG-L0-85-011)
ID: SWHJ9-R-2699
Recovered from: LDG-L0-85-011
The system SHALL run setting the family name of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2699.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the family name of a contact info (LDG-L0-85-012)
ID: SWHJ9-R-2700
Recovered from: LDG-L0-85-012
The system SHALL run reading the family name of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2700.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the email of a contact info inside (LDG-L0-85-013)
ID: SWHJ9-R-2701
Recovered from: LDG-L0-85-013
The system SHALL run setting the email of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2701.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run lookup of a contact info by primary key (LDG-L0-85-014)
ID: SWHJ9-R-2702
Recovered from: LDG-L0-85-014
The system SHALL run lookup of a contact info by primary key inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2702.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the telephone of a contact info inside (LDG-L0-85-015)
ID: SWHJ9-R-2703
Recovered from: LDG-L0-85-015
The system SHALL run setting the telephone of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2703.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the given name of a contact info (LDG-L0-85-016)
ID: SWHJ9-R-2704
Recovered from: LDG-L0-85-016
The system SHALL run reading the given name of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2704.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the email of a contact info inside (LDG-L0-85-017)
ID: SWHJ9-R-2705
Recovered from: LDG-L0-85-017
The system SHALL run reading the email of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2705.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the address of a contact info inside (LDG-L0-85-018)
ID: SWHJ9-R-2706
Recovered from: LDG-L0-85-018
The system SHALL run setting the address of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2706.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run removal of a contact info through its own (LDG-L0-85-019)
ID: SWHJ9-R-2707
Recovered from: LDG-L0-85-019
The system SHALL run removal of a contact info through its own interface inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2707.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the address of a contact info inside (LDG-L0-85-020)
ID: SWHJ9-R-2708
Recovered from: LDG-L0-85-020
The system SHALL run reading the address of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2708.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the given name of a contact info (LDG-L0-85-021)
ID: SWHJ9-R-2709
Recovered from: LDG-L0-85-021
The system SHALL run setting the given name of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2709.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run creation of a contact info from given name (LDG-L0-85-022)
ID: SWHJ9-R-2710
Recovered from: LDG-L0-85-022
The system SHALL run creation of a contact info from given name, family name, telephone, email and address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2710.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run creation of an empty contact info inside a (LDG-L0-85-023)
ID: SWHJ9-R-2711
Recovered from: LDG-L0-85-023
The system SHALL run creation of an empty contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2711.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run creation of a contact info from another contact (LDG-L0-85-024)
ID: SWHJ9-R-2712
Recovered from: LDG-L0-85-024
The system SHALL run creation of a contact info from another contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2712.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run retrieval of the data of a contact info (LDG-L0-85-025)
ID: SWHJ9-R-2713
Recovered from: LDG-L0-85-025
The system SHALL run retrieval of the data of a contact info inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2713.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the country of an address inside a (LDG-L0-85-026)
ID: SWHJ9-R-2714
Recovered from: LDG-L0-85-026
The system SHALL run reading the country of an address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2714.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the second street name of an address (LDG-L0-85-027)
ID: SWHJ9-R-2715
Recovered from: LDG-L0-85-027
The system SHALL run setting the second street name of an address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2715.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the first street name of an address (LDG-L0-85-028)
ID: SWHJ9-R-2716
Recovered from: LDG-L0-85-028
The system SHALL run setting the first street name of an address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2716.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the zip code of an address inside (LDG-L0-85-029)
ID: SWHJ9-R-2717
Recovered from: LDG-L0-85-029
The system SHALL run reading the zip code of an address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2717.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run setting the state of an address inside a (LDG-L0-85-030)
ID: SWHJ9-R-2718
Recovered from: LDG-L0-85-030
The system SHALL run setting the state of an address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2718.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run reading the city of an address inside a (LDG-L0-85-031)
ID: SWHJ9-R-2719
Recovered from: LDG-L0-85-031
The system SHALL run reading the city of an address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2719.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run removal of an address inside a transaction (LDG-L0-85-032)
ID: SWHJ9-R-2720
Recovered from: LDG-L0-85-032
The system SHALL run removal of an address inside a transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2720.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run retrieval of supplier order data inside a transaction (LDG-L0-85-033)
ID: SWHJ9-R-0947
Recovered from: LDG-L0-85-033
The system SHALL run retrieval of supplier order data inside a transaction, the declaration being repeated identically a second time with the same effect.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0947.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the address zip code update in a transaction (LDG-L0-86-001)
ID: SWHJ9-R-2721
Recovered from: LDG-L0-86-001
The system SHALL run the address zip code update in a transaction, joining the caller's transaction or starting a new one (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2721.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the address street name 2 read in a (LDG-L0-86-002)
ID: SWHJ9-R-2722
Recovered from: LDG-L0-86-002
The system SHALL run the address street name 2 read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2722.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the address street name 1 read in a (LDG-L0-86-003)
ID: SWHJ9-R-2723
Recovered from: LDG-L0-86-003
The system SHALL run the address street name 1 read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2723.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the address country update in a transaction (Required) (LDG-L0-86-004)
ID: SWHJ9-R-2724
Recovered from: LDG-L0-86-004
The system SHALL run the address country update in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2724.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the address state read in a transaction (Required) (LDG-L0-86-005)
ID: SWHJ9-R-2725
Recovered from: LDG-L0-86-005
The system SHALL run the address state read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2725.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the address city update in a transaction (Required) (LDG-L0-86-006)
ID: SWHJ9-R-2726
Recovered from: LDG-L0-86-006
The system SHALL run the address city update in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2726.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run address creation from six String values in a (LDG-L0-86-007)
ID: SWHJ9-R-2727
Recovered from: LDG-L0-86-007
The system SHALL run address creation from six String values in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2727.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run address creation with no arguments in a transaction (LDG-L0-86-008)
ID: SWHJ9-R-2728
Recovered from: LDG-L0-86-008
The system SHALL run address creation with no arguments in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2728.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run an address lookup by primary key in a (LDG-L0-86-009)
ID: SWHJ9-R-2729
Recovered from: LDG-L0-86-009
The system SHALL run an address lookup by primary key in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2729.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run address creation from an existing address in a (LDG-L0-86-010)
ID: SWHJ9-R-2730
Recovered from: LDG-L0-86-010
The system SHALL run address creation from an existing address in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2730.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the address data read in a transaction (Required) (LDG-L0-86-011)
ID: SWHJ9-R-2731
Recovered from: LDG-L0-86-011
The system SHALL run the address data read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2731.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item category id read in a (LDG-L0-86-012)
ID: SWHJ9-R-2732
Recovered from: LDG-L0-86-012
The system SHALL run the line item category id read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2732.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item product id read in a (LDG-L0-86-013)
ID: SWHJ9-R-2733
Recovered from: LDG-L0-86-013
The system SHALL run the line item product id read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2733.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item item id read in a (LDG-L0-86-014)
ID: SWHJ9-R-2734
Recovered from: LDG-L0-86-014
The system SHALL run the line item item id read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2734.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item line number read in a (LDG-L0-86-015)
ID: SWHJ9-R-2735
Recovered from: LDG-L0-86-015
The system SHALL run the line item line number read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2735.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item quantity read in a transaction (LDG-L0-86-016)
ID: SWHJ9-R-2736
Recovered from: LDG-L0-86-016
The system SHALL run the line item quantity read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2736.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item unit price read in a (LDG-L0-86-017)
ID: SWHJ9-R-0166
Recovered from: LDG-L0-86-017
The system SHALL run the line item unit price read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0166.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item quantity shipped read in a (LDG-L0-86-018)
ID: SWHJ9-R-2737
Recovered from: LDG-L0-86-018
The system SHALL run the line item quantity shipped read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2737.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item quantity shipped update in a (LDG-L0-86-019)
ID: SWHJ9-R-2738
Recovered from: LDG-L0-86-019
The system SHALL run the line item quantity shipped update in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2738.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run line item creation from four String values, an (LDG-L0-86-020)
ID: SWHJ9-R-0948
Recovered from: LDG-L0-86-020
The system SHALL run line item creation from four String values, an int, a float and an int in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0948.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run line item creation from an existing line item (LDG-L0-86-021)
ID: SWHJ9-R-2739
Recovered from: LDG-L0-86-021
The system SHALL run line item creation from an existing line item and an int in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2739.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run a line item lookup by primary key in (LDG-L0-86-022)
ID: SWHJ9-R-2740
Recovered from: LDG-L0-86-022
The system SHALL run a line item lookup by primary key in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2740.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run the line item data read in a transaction (LDG-L0-86-023)
ID: SWHJ9-R-2741
Recovered from: LDG-L0-86-023
The system SHALL run the line item data read in a transaction (`Required`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2741.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the line item XML namespace http://blueprints.j2ee.sun.com/TPALineItem (LDG-L0-89-006)
ID: SWHJ9-R-2742
Recovered from: LDG-L0-89-006
The system SHALL use the line item XML namespace `http://blueprints.j2ee.sun.com/TPALineItem`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2742.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the namespace prefix tpali for line item XML (LDG-L0-89-007)
ID: SWHJ9-R-2743
Recovered from: LDG-L0-89-007
The system SHALL use the namespace prefix `tpali` for line item XML.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2743.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the line item element as the prefix,  (LDG-L0-89-008)
ID: SWHJ9-R-2744
Recovered from: LDG-L0-89-008
The system SHALL name the line item element as the prefix, `:`, then `LineItem`, i.e. `tpali:LineItem`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2744.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the line item attribute names categoryId, productId, itemId (LDG-L0-89-009)
ID: SWHJ9-R-2745
Recovered from: LDG-L0-89-009
The system SHALL use the line item attribute names `categoryId`, `productId`, `itemId`, `lineNo`, `quantity` and `unitPrice`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2745.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a line item is added, create a tpali:LineItem (LDG-L0-89-010)
ID: SWHJ9-R-3080
Recovered from: LDG-L0-89-010
The system SHALL, WHEN a line item is added, create a `tpali:LineItem` element with an `xmlns:tpali` declaration, set the six attributes in the namespace `http://blueprints.j2ee.sun.com/TPALineItem` (quantity as the integer's decimal text, unitPrice as the float's default text), and append it to the line items element. The system SHALL write the attributes with unprefixed names (`categoryId`, etc.) while the element name uses the `tpali:` prefix. The system SHALL render unitPrice without rounding or formatting (e.g. `10.0`). The system SHALL NOT validate arguments: null ids, negative quantity or price are accepted. GIVEN null string arguments or namespace errors, THEN a runtime exception propagates to the caller with no catch.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3080.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: NOT allow the line item utility to be instantiated (LDG-L0-89-011)
ID: SWHJ9-R-2746
Recovered from: LDG-L0-89-011
The system SHALL NOT allow the line item utility to be instantiated.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2746.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on reducing inventory, set the quantity to the current (LDG-L1-6-019)
ID: SWHJ9-R-2748
Recovered from: LDG-L1-6-019
The system SHALL, on reducing inventory, set the quantity to the current quantity minus the given amount, with no check against the quantity going negative.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2748.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on creating an inventory entry, set the item id (LDG-L1-6-020)
ID: SWHJ9-R-2749
Recovered from: LDG-L1-6-020
The system SHALL, on creating an inventory entry, set the item id and quantity and return `null`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2749.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: perform no action in the post-create, remove, activate, passivate (LDG-L1-6-021)
ID: SWHJ9-R-0949
Recovered from: LDG-L1-6-021
The system SHALL perform no action in the post-create, remove, activate, passivate, store, load and unset-context callbacks of an inventory entry, and SHALL store the entity context when it is set.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0949.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when the inventory populator is constructed by default, use (LDG-L1-6-022)
ID: SWHJ9-R-2750
Recovered from: LDG-L1-6-022
The system SHALL, when the inventory populator is constructed by default, use the inventory list XML root tag `XML_INVENTORYLIST`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2750.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return false from the inventory populator check WHEN there (LDG-L1-6-023)
ID: SWHJ9-R-2751
Recovered from: LDG-L1-6-023
The system SHALL return `false` from the inventory populator check WHEN there are no inventory items, and `true` otherwise. GIVEN any exception WHEN the check runs THEN the system SHALL swallow it and return `false`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2751.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: default the lazy flag to false when the supplier (LDG-L1-6-024)
ID: SWHJ9-R-2752
Recovered from: LDG-L1-6-024
The system SHALL default the lazy flag to `false` when the supplier XML database handler is constructed with three arguments.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2752.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the supplied value for a name when that (LDG-L1-7-001)
ID: SWHJ9-R-2753
Recovered from: LDG-L1-7-001
The system SHALL return the supplied value for a name when that value is not null, and otherwise SHALL return the supplied default string.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2753.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the value is not null, return the boolean (LDG-L1-7-002)
ID: SWHJ9-R-2754
Recovered from: LDG-L1-7-002
The system SHALL, WHEN the value is not null, return the boolean parse of the value (true only for case-insensitive `true`), and otherwise SHALL return the default boolean.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2754.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the value is not null and parses as (LDG-L1-7-003)
ID: SWHJ9-R-2755
Recovered from: LDG-L1-7-003
The system SHALL, WHEN the value is not null and parses as an integer, return that integer. GIVEN the value is null or not a number THEN the system SHALL return the default int and ignore the NumberFormatException.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2755.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a line item's item id is in the (LDG-L1-8-006)
ID: SWHJ9-R-0950
Recovered from: LDG-L1-8-006
The system SHALL, WHEN a line item's item id is in the shipped-quantity map, add the mapped shipped quantity to the line item's quantity shipped cumulatively, with no cap at the ordered quantity.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0950.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: report the order as not complete (false) WHEN any (LDG-L1-8-007)
ID: SWHJ9-R-0951
Recovered from: LDG-L1-8-007
The system SHALL report the order as not complete (`false`) WHEN any line item has quantity different from quantity shipped, including over-shipment. The system SHALL report the order as completely fulfilled (`true`) WHEN all line items have quantity equal to quantity shipped. GIVEN the purchase order has no line items WHEN processed THEN the system SHALL report `true`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0951.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: initialise no state WHEN the purchase order helper is (LDG-L1-8-011)
ID: SWHJ9-R-2756
Recovered from: LDG-L1-8-011
The system SHALL initialise no state WHEN the purchase order helper is constructed.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2756.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: perform no action when the inventory display bean is (LDG-L2-4-010)
ID: SWHJ9-R-2757
Recovered from: LDG-L2-4-010
The system SHALL perform no action when the inventory display bean is constructed.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2757.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when retrieving inventory, look up the home only when (LDG-L2-4-011)
ID: SWHJ9-R-0952
Recovered from: LDG-L2-4-011
The system SHALL, when retrieving inventory, look up the home only when not cached and run the finder on each call. GIVEN a service locator failure or finder failure WHEN retrieving inventory THEN the system SHALL only print the stack trace and return null, indistinguishable from no result; other exceptions SHALL not be caught.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0952.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on every inventory creation call, remove any existing inventory (LDG-L2-4-012)
ID: SWHJ9-R-0953
Recovered from: LDG-L2-4-012
The system SHALL, on every inventory creation call, remove any existing inventory ignoring any exception and then always create inventory with the given id and quantity; the home lookup runs only when not cached. GIVEN any exception WHEN creating inventory THEN the system SHALL raise a populate error wrapping the cause with message `Could not create: <message>`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0953.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: perform no action when the supplier order transition delegate (LDG-L2-4-013)
ID: SWHJ9-R-2758
Recovered from: LDG-L2-4-013
The system SHALL perform no action when the supplier order transition delegate is constructed.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2758.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on setup, look up the topic connection factory and (LDG-L2-4-014)
ID: SWHJ9-R-2759
Recovered from: LDG-L2-4-014
The system SHALL, on setup, look up the topic connection factory and the invoice topic and create a sender. GIVEN the lookup fails WHEN setting up THEN the system SHALL raise a transition error wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2759.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: publish the transition's XML message as the invoice to (LDG-L2-4-015)
ID: SWHJ9-R-2760
Recovered from: LDG-L2-4-015
The system SHALL publish the transition's XML message as the invoice to the invoice topic. GIVEN a messaging failure while sending WHEN publishing THEN the system SHALL raise a transition error wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2760.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when a process manager instance is created, look up (LDG-L2-7-001)
ID: SWHJ9-R-2761
Recovered from: LDG-L2-7-001
The system SHALL, when a process manager instance is created, look up the Manager local home at `java:comp/env/ejb/Manager`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2761.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: GIVEN the Manager home naming lookup fails during creation (LDG-L2-7-002)
ID: SWHJ9-R-2762
Recovered from: LDG-L2-7-002
The system SHALL, GIVEN the Manager home naming lookup fails during creation, fail with an EJBException whose message is `Got naming exception! ` followed by the naming exception message.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2762.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a new purchase order is received to start (LDG-L2-7-003)
ID: SWHJ9-R-3084
Recovered from: LDG-L2-7-003
The system SHALL, WHEN a new purchase order is received to start the fulfilment workflow, create a Manager entity with the given order id and status. The system SHALL NOT validate the order id or status; GIVEN creation fails THEN the creation error propagates to the caller.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3084.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a status update is requested for an order (LDG-L2-7-004)
ID: SWHJ9-R-2763
Recovered from: LDG-L2-7-004
The system SHALL, WHEN a status update is requested for an order, find the Manager by order id and set its status to the given status. GIVEN the order is not found THEN the finder error propagates.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2763.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the status of an order is requested, return (LDG-L2-7-005)
ID: SWHJ9-R-2764
Recovered from: LDG-L2-7-005
The system SHALL, WHEN the status of an order is requested, return the status of the Manager found by order id. GIVEN the order is not found THEN the finder error propagates.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2764.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: perform no action when the container sets the session (LDG-L2-7-013)
ID: SWHJ9-R-2765
Recovered from: LDG-L2-7-013
The system SHALL perform no action when the container sets the session context, activates, passivates or removes the process manager session bean.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2765.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN an inventory element is created, create inventory with (LDG-L3-2-019)
ID: SWHJ9-R-2778
Recovered from: LDG-L3-2-019
The system SHALL, WHEN an inventory element is created, create inventory with id and quantity defaulting to `0`. Update SHALL do nothing. Failures raise a populate error.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2778.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: display the inventory update page titled Update Inventory with (LDG-L3-3-001)
ID: SWHJ9-R-0958
Recovered from: LDG-L3-3-001
The system SHALL display the inventory update page titled `Update Inventory` with heading `Inventory Update Page` and instruction text `The existing inventory of all items is displayed below. Please enter the new quantity, check the adjacent box and, when all updates are done, click "submit" button`. GIVEN the user is in role `administrator` THEN the system SHALL show a post form carrying hidden fields currentScreen=`updateinventory` and action=`updateinventory`. GIVEN the user is not in role `administrator` THEN the system SHALL show `You are not authorised to update the status of orders.`

#### Scenario: Surface displayed and used
ID: SWHJ9-R-0958.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: GIVEN the inventory collection returned is not null THEN (LDG-L3-3-002)
ID: SWHJ9-R-0959
Recovered from: LDG-L3-3-002
GIVEN the inventory collection returned is not null THEN the system SHALL display a table with column headers `Item Id`, `Existing Quantity`, `New Quantity`, `Update`. WHEN displaying each inventory item THEN the system SHALL show a row with the item id, the existing quantity, a text input of size 6 named `qty_` plus the item id, and a checkbox named `item_` plus the item id with value `false`, and the form SHALL end with an image submit button `images/button_submit.gif`. GIVEN the inventory collection is null THEN the system SHALL show `There are no items in inventory at all !!!!!!`. WHEN an administrator submits the form THEN the checkbox value SHALL be `false`, the text inputs SHALL have no prefilled value and the page SHALL NOT validate quantities.

#### Scenario: Surface displayed and used
ID: SWHJ9-R-0959.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: use the DTD public id -//Sun Microsystems, Inc. - (LDG-L3-9-001)
ID: SWHJ9-R-2779
Recovered from: LDG-L3-9-001
The system SHALL use the DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-Invoice 1.0//EN` for the invoice document WHEN in DTD mode.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2779.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the XSD public id http://blueprints.j2ee.sun.com/TPAInvoice for the invoice (LDG-L3-9-002)
ID: SWHJ9-R-2780
Recovered from: LDG-L3-9-002
The system SHALL use the XSD public id `http://blueprints.j2ee.sun.com/TPAInvoice` for the invoice document WHEN in XSD mode.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2780.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: place invoice elements in the namespace http://blueprints.j2ee.sun.com/TPAInvoice with the (LDG-L3-9-003)
ID: SWHJ9-R-2781
Recovered from: LDG-L3-9-003
The system SHALL place invoice elements in the namespace `http://blueprints.j2ee.sun.com/TPAInvoice` with the prefix `tpai`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2781.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the default schema locations /com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.dtd and /com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.xsd WHEN (LDG-L3-9-004)
ID: SWHJ9-R-2782
Recovered from: LDG-L3-9-004
The system SHALL use the default schema locations `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.dtd` and `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.xsd` WHEN no catalog mapping exists.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2782.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name invoice elements tpai:Invoice, tpai:OrderId, tpai:UserId, tpai:OrderDate, tpai:ShippingDate and (LDG-L3-9-005)
ID: SWHJ9-R-2783
Recovered from: LDG-L3-9-005
The system SHALL name invoice elements `tpai:Invoice`, `tpai:OrderId`, `tpai:UserId`, `tpai:OrderDate`, `tpai:ShippingDate` and `tpai:LineItems`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2783.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: format invoice dates as yyyy-MM-dd (LDG-L3-9-006)
ID: SWHJ9-R-2784
Recovered from: LDG-L3-9-006
The system SHALL format invoice dates as `yyyy-MM-dd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2784.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use no catalog and DTD mode (XSD validation false) (LDG-L3-9-007)
ID: SWHJ9-R-2785
Recovered from: LDG-L3-9-007
The system SHALL use no catalog and DTD mode (XSD validation `false`) WHEN the invoice document is created with the default constructor.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2785.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the catalog mapping for the XSD public (LDG-L3-9-008)
ID: SWHJ9-R-2786
Recovered from: LDG-L3-9-008
The system SHALL look up the catalog mapping for the XSD public id if XSD is supported, else for the DTD public id, WHEN the invoice document is constructed with a catalog URL and flag. The system SHALL use the mapped id if non-null, else the default XSD or DTD system id. GIVEN an exception while resolving the system id, THEN the system SHALL print the stack trace to stderr and throw an XMLDocumentException wrapping it.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2786.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create an empty document and clear all element fields (LDG-L3-9-009)
ID: SWHJ9-R-2787
Recovered from: LDG-L3-9-009
The system SHALL create an empty document and clear all element fields WHEN a new invoice document is requested.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2787.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create the root tpai:Invoice in the namespace with an (LDG-L3-9-010)
ID: SWHJ9-R-0960
Recovered from: LDG-L3-9-010
The system SHALL create the root `tpai:Invoice` in the namespace with an `xmlns:tpai` attribute and append the five element fields in order WHEN copyDocument is called. GIVEN any field is unset, THEN appendChild(null) is unguarded and fails with an unwrapped runtime exception. The system SHALL serialize using the XSD public id if XSD is supported, else the DTD public id, with default encoding. GIVEN copyDocument is called more than once, THEN each call appends a new root element to the same document without clearing it, so a second call fails or duplicates the root.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0960.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the DOM source of the serialized document WHEN (LDG-L3-9-011)
ID: SWHJ9-R-2788
Recovered from: LDG-L3-9-011
The system SHALL return the DOM source of the serialized document WHEN the document is requested.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2788.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the serialized text in default encoding WHEN the (LDG-L3-9-012)
ID: SWHJ9-R-2789
Recovered from: LDG-L3-9-012
The system SHALL return the serialized text in default encoding WHEN the document is requested as a string. GIVEN any exception, THEN the system SHALL throw an XMLDocumentException wrapping it.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2789.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create the order id and user id elements without (LDG-L3-9-013)
ID: SWHJ9-R-0961
Recovered from: LDG-L3-9-013
The system SHALL create the order id and user id elements without a null check in these setters; no IllegalArgumentException for null is raised in them.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0961.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create the order date and shipping date elements formatted (LDG-L3-9-014)
ID: SWHJ9-R-2790
Recovered from: LDG-L3-9-014
The system SHALL create the order date and shipping date elements formatted `yyyy-MM-dd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2790.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create the line item container on the first call (LDG-L3-9-015)
ID: SWHJ9-R-0962
Recovered from: LDG-L3-9-015
The system SHALL create the line item container on the first call only and add a line item through the helper on every call, without validation.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0962.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: build a sample invoice using 007, Bond... James Bond (LDG-L3-9-016)
ID: SWHJ9-R-0963
Recovered from: LDG-L3-9-016
The system SHALL build a sample invoice using `007`, `Bond... James Bond`, `GUN`, `BERETTA`, `001` and `1000`, print it and exit with code `0` WHEN main runs. The sample invoice SHALL use quantity `1`, unit price `1000` and the current date for both shipping date and order date. GIVEN an XMLDocumentException, THEN the system SHALL print the root cause to stderr and exit with code `2`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0963.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: GIVEN setOrderDate or setShippingDate is called with null, THEN (LDG-L3-9-017)
ID: SWHJ9-R-3087
Recovered from: LDG-L3-9-017
GIVEN setOrderDate or setShippingDate is called with null, THEN the system SHALL fail with an unchecked NullPointerException, as there is no validation.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3087.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the fixed DTD public id -//Sun Microsystems, Inc (LDG-L3-10-001)
ID: SWHJ9-R-2766
Recovered from: LDG-L3-10-001
The system SHALL use the fixed DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN` for the supplier order document.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2766.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the fixed XSD public id http://blueprints.j2ee.sun.com/TPASupplierOrder for the (LDG-L3-10-002)
ID: SWHJ9-R-2767
Recovered from: LDG-L3-10-002
The system SHALL use the fixed XSD public id `http://blueprints.j2ee.sun.com/TPASupplierOrder` for the supplier order document.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2767.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the fixed XML namespace http://blueprints.j2ee.sun.com/TPASupplierOrder for the supplier (LDG-L3-10-003)
ID: SWHJ9-R-2768
Recovered from: LDG-L3-10-003
The system SHALL use the fixed XML namespace `http://blueprints.j2ee.sun.com/TPASupplierOrder` for the supplier order document.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2768.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the fixed XML prefix tpaso for the supplier (LDG-L3-10-004)
ID: SWHJ9-R-2769
Recovered from: LDG-L3-10-004
The system SHALL use the fixed XML prefix `tpaso` for the supplier order document.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2769.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the default DTD system id /com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPASupplierOrder.dtd (LDG-L3-10-005)
ID: SWHJ9-R-2770
Recovered from: LDG-L3-10-005
The system SHALL use the default DTD system id `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPASupplierOrder.dtd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2770.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the default XSD system id /com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPASupplierOrder.xsd (LDG-L3-10-006)
ID: SWHJ9-R-2771
Recovered from: LDG-L3-10-006
The system SHALL use the default XSD system id `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPASupplierOrder.xsd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2771.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the supplier order elements as the prefix tpaso (LDG-L3-10-007)
ID: SWHJ9-R-2772
Recovered from: LDG-L3-10-007
The system SHALL name the supplier order elements as the prefix `tpaso` + `:` + local name: `tpaso:SupplierOrder`, `tpaso:OrderId`, `tpaso:OrderDate`, `tpaso:ShippingAddress`, `tpaso:FirstName`, `tpaso:LastName`, `tpaso:Street`, `tpaso:City`, `tpaso:State`, `tpaso:Country`, `tpaso:ZipCode`, `tpaso:Email`, `tpaso:Phone`, `tpaso:LineItems`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2772.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: format order dates as yyyy-MM-dd (LDG-L3-10-008)
ID: SWHJ9-R-2773
Recovered from: LDG-L3-10-008
The system SHALL format order dates as `yyyy-MM-dd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2773.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the default constructor is used, behave as no (LDG-L3-10-009)
ID: SWHJ9-R-2774
Recovered from: LDG-L3-10-009
The system SHALL, WHEN the default constructor is used, behave as no entity catalog URL (`null`) and XSD validation off (`false`, DTD mode).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2774.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the XSD public id for catalog lookup when (LDG-L3-10-010)
ID: SWHJ9-R-3085
Recovered from: LDG-L3-10-010
The system SHALL use the XSD public id for catalog lookup when XSD is supported, else the DTD public id. GIVEN the catalog mapping is null, THEN the system id SHALL be the XSD system id when XSD is supported, otherwise the DTD system id; a non-null mapping SHALL be used. WHEN any exception occurs while creating the entity resolver or mapping the URI, THEN the system SHALL print the stack trace to System.err and throw an XMLDocumentException wrapping the cause. Document builder and transformer creation is outside that handling, so their failures SHALL propagate unwrapped.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3085.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a new document is requested, create a fresh (LDG-L3-10-011)
ID: SWHJ9-R-2775
Recovered from: LDG-L3-10-011
The system SHALL, WHEN a new document is requested, create a fresh empty document and clear the order id, order date, shipping address and line items elements.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2775.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the document is copied, create the root element (LDG-L3-10-012)
ID: SWHJ9-R-0954
Recovered from: LDG-L3-10-012
The system SHALL, WHEN the document is copied, create the root element, declare `xmlns:tpaso` (namespace `http://www.w3.org/2000/xmlns/`, attribute prefix `xmlns:`), append the children in order, then append the root to the document. It SHALL serialize with the XSD public id if XSD is supported else the DTD public id, using the resolved system id and default encoding, with a freshly created transformer. GIVEN no order id, order date, shipping address or line item was set, THEN the corresponding part is null and appended without check; no validation of required parts occurs. Null parts are appended without a guard and calling twice would fail.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0954.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the serialized document as a DOM source (LDG-L3-10-013)
ID: SWHJ9-R-2776
Recovered from: LDG-L3-10-013
The system SHALL return the serialized document as a DOM source.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2776.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the document serialized as a string in default (LDG-L3-10-014)
ID: SWHJ9-R-2777
Recovered from: LDG-L3-10-014
The system SHALL return the document serialized as a string in default encoding; GIVEN any exception, THEN it SHALL throw an XMLDocumentException wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2777.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the order id is set, create the order (LDG-L3-10-015)
ID: SWHJ9-R-0955
Recovered from: LDG-L3-10-015
The system SHALL, WHEN the order id is set, create the order id element via the utility; the class itself performs no null validation.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0955.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the order date is set, create the order (LDG-L3-10-016)
ID: SWHJ9-R-0956
Recovered from: LDG-L3-10-016
The system SHALL, WHEN the order date is set, create the order date element with the date formatted `yyyy-MM-dd`. GIVEN a null date, THEN a NullPointerException occurs.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0956.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the shipping address is set, create the shipping (LDG-L3-10-017)
ID: SWHJ9-R-0957
Recovered from: LDG-L3-10-017
The system SHALL, WHEN the shipping address is set, create the shipping address element with its children in order; null-to-empty handling is in the utility, not in this class.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0957.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the first line item is added (line items (LDG-L3-10-018)
ID: SWHJ9-R-3086
Recovered from: LDG-L3-10-018
The system SHALL, WHEN the first line item is added (line items element null), create the line items element and add the line item to it; subsequent line items SHALL be added to the same line items element. The unit price SHALL be accepted as a float. No argument validation occurs and runtime exceptions propagate.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3086.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN run as a program, build a sample order (LDG-L4-6-011)
ID: SWHJ9-R-2791
Recovered from: LDG-L4-6-011
The system SHALL, WHEN run as a program, build a sample order and print it, then exit `0`; the sample uses `007`, `James`, `Bond`, `Seventh Street`, `London`, `LD`, `Great Britain`, `77007`, `james.bond@mi6.uk.gov`, `700 777 7777`, `GUN`, `BERETTA`, `001`, `1000`. GIVEN an XML document error THEN it SHALL print the root cause and exit `2`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2791.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the trace switch is true, print SupplierOrder.toXML: followed (LDG-L5-7-001)
ID: SWHJ9-R-0964
Recovered from: LDG-L5-7-001
The system SHALL, WHEN the trace switch is true, print `SupplierOrder.toXML: ` followed by the XML to the error stream when serialising a supplier order to XML, and SHALL print the input buffer to the error stream when reading from an XML string regardless of the trace switch.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0964.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the fixed DTD public id -//Sun Microsystems, Inc (LDG-L5-7-002)
ID: SWHJ9-R-2792
Recovered from: LDG-L5-7-002
The system SHALL use the fixed DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD SupplierOrder 1.1//EN` for a supplier order document.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2792.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the default DTD system id /com/sun/j2ee/blueprints/supplierpo/rsrc/schemas/SupplierOrder.dtd (LDG-L5-7-003)
ID: SWHJ9-R-2793
Recovered from: LDG-L5-7-003
The system SHALL use the default DTD system id `/com/sun/j2ee/blueprints/supplierpo/rsrc/schemas/SupplierOrder.dtd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2793.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN reading a supplier order from XML without an (LDG-L5-7-004)
ID: SWHJ9-R-2794
Recovered from: LDG-L5-7-004
The system SHALL, WHEN reading a supplier order from XML without an explicit validating flag, validate the document (default `true`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2794.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the XML elements SupplierOrder (root), OrderId, OrderDate and (LDG-L5-7-005)
ID: SWHJ9-R-2795
Recovered from: LDG-L5-7-005
The system SHALL name the XML elements `SupplierOrder` (root), `OrderId`, `OrderDate` and `ShippingInfo`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2795.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: write and read the order date in format yyyy-MM-dd (LDG-L5-7-006)
ID: SWHJ9-R-0965
Recovered from: LDG-L5-7-006
The system SHALL write and read the order date in format `yyyy-MM-dd`. GIVEN an unparseable date WHEN read THEN the system SHALL replace it with the current date.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0965.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create a new supplier order with all fields null (LDG-L5-7-007)
ID: SWHJ9-R-0966
Recovered from: LDG-L5-7-007
The system SHALL create a new supplier order with all fields null, including order id, order date, shipping info and line items.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0966.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: set the shipping contact info of a supplier order (LDG-L5-7-008)
ID: SWHJ9-R-2796
Recovered from: LDG-L5-7-008
The system SHALL set the shipping contact info of a supplier order.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2796.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the first line item is added and the (LDG-L5-7-009)
ID: SWHJ9-R-2797
Recovered from: LDG-L5-7-009
The system SHALL, WHEN the first line item is added and the list does not exist, create the list and then append the line item.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2797.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN no catalog URL is given, serialise to XML (LDG-L5-7-010)
ID: SWHJ9-R-2798
Recovered from: LDG-L5-7-010
The system SHALL, WHEN no catalog URL is given, serialise to XML with a null catalog URL.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2798.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a catalog URL is given, pass it to (LDG-L5-7-011)
ID: SWHJ9-R-0967
Recovered from: LDG-L5-7-011
The system SHALL, WHEN a catalog URL is given, pass it to the XML writer with the DTD public id; otherwise it SHALL pass the DTD public id and the DTD system id.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0967.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the trace constant is true, print SupplierOrder.toXML: plus (LDG-L5-7-012)
ID: SWHJ9-R-0968
Recovered from: LDG-L5-7-012
The system SHALL, WHEN the trace constant is true, print `SupplierOrder.toXML: ` plus the XML to the error stream and return the string. GIVEN any exception during serialisation THEN the system SHALL wrap it in an XML document exception.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0968.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN no explicit options are given, parse with a (LDG-L5-7-013)
ID: SWHJ9-R-2799
Recovered from: LDG-L5-7-013
The system SHALL, WHEN no explicit options are given, parse with a null catalog URL and validation on (`true`), then build the order from the DOM.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2799.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN parsing from a string, always print the whole (LDG-L5-7-014)
ID: SWHJ9-R-0969
Recovered from: LDG-L5-7-014
The system SHALL, WHEN parsing from a string, always print the whole input XML to the error stream (not conditional on trace) and then parse it. GIVEN an XML document exception while parsing THEN the system SHALL print the root cause message to the error stream and throw a new XML document exception wrapping it; a null root cause causes a NullPointerException and other exception types are not caught.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0969.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create a new document with the order as root (LDG-L5-7-015)
ID: SWHJ9-R-2800
Recovered from: LDG-L5-7-015
The system SHALL create a new document with the order as root element.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2800.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: write elements in the order OrderId, OrderDate (yyyy-MM-dd), ShippingInfo (LDG-L5-7-016)
ID: SWHJ9-R-2801
Recovered from: LDG-L5-7-016
The system SHALL write elements in the order `OrderId`, `OrderDate` (`yyyy-MM-dd`), `ShippingInfo` wrapping the contact info, then each line item in order. GIVEN a null order date, shipping info or line items THEN a NullPointerException occurs.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2801.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: build the order from the root element of the (LDG-L5-7-017)
ID: SWHJ9-R-2802
Recovered from: LDG-L5-7-017
The system SHALL build the order from the root element of the document.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2802.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the node is an element named SupplierOrder, read (LDG-L5-7-018)
ID: SWHJ9-R-0970
Recovered from: LDG-L5-7-018
The system SHALL, WHEN the node is an element named `SupplierOrder`, read the children in fixed order, with the first children read with flag `false` and later line items with `true`. GIVEN a missing or unparseable `OrderDate` THEN the system SHALL reset the date to the current date, swallow the exception and print `OrderDate: <message> reset to current date.` to the error stream. GIVEN a node that is not a `SupplierOrder` element THEN the system SHALL throw an XML document exception with `SupplierOrder element expected.`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0970.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN at most one argument is given, exit 0 (LDG-L5-7-019)
ID: SWHJ9-R-0971
Recovered from: LDG-L5-7-019
The system SHALL, WHEN at most one argument is given, exit `0` after the second write, with the file name `SupplierOrder.xml` also used as system id. GIVEN an IO, XML document or other exception THEN the system SHALL print the stack trace to the error stream and exit `2`. GIVEN more than one argument THEN the system SHALL print `Usage: <class name> [file-name]` to the error stream and exit `1`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0971.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a start-document event occurs in the main SAX (LDG-L5-7-020)
ID: SWHJ9-R-0972
Recovered from: LDG-L5-7-020
The system SHALL, WHEN a start-document event occurs in the main SAX filter, print `StartDocument` to the error stream and then forward it to the content handler.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0972.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: GIVEN no line items were added, return null rather (LDG-L5-7-021)
ID: SWHJ9-R-0973
Recovered from: LDG-L5-7-021
The system SHALL, GIVEN no line items were added, return null rather than an empty collection when line items are requested.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0973.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: on default construction of the supplier order XML document (LDG-L6-1-009)
ID: SWHJ9-R-2803
Recovered from: LDG-L6-1-009
The system SHALL, on default construction of the supplier order XML document handler, use validating `true`, no entity catalog and the default schema URI `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2803.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store the given URL, validating flag and schema URI (LDG-L6-1-010)
ID: SWHJ9-R-0974
Recovered from: LDG-L6-1-010
The system SHALL store the given URL, validating flag and schema URI for later transformation. GIVEN the style sheet catalog resource `/com/sun/j2ee/blueprints/supplier/rsrc/SupplierOrderStyleSheetCatalog.properties` is missing or unreadable, THEN it SHALL print `Can't access resource: ` or `Can't load from resource: ` to stderr and continue with an empty catalog. WHEN supportingXSD is non-null, it SHALL read a JVM system property named by the catalog value (suffix `.XSDSupport`), not parse the value as true/false. WHEN a style sheet path is configured and non-blank, it SHALL build the transformer from that style sheet; GIVEN the resource is not found, THEN it SHALL throw an error `Can't access style sheet: `; GIVEN compile fails, THEN it SHALL throw a wrapped error. WHEN no style sheet path is configured, it SHALL use the default transformer, with failure wrapped in an XML document error.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0974.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when a document is given as a string, parse (LDG-L6-1-011)
ID: SWHJ9-R-2804
Recovered from: LDG-L6-1-011
The system SHALL, when a document is given as a string, parse it as a stream source.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2804.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when a document is set, clear the previous order (LDG-L6-1-012)
ID: SWHJ9-R-2805
Recovered from: LDG-L6-1-012
The system SHALL, when a document is set, clear the previous order, then transform the source with the schema URI, catalog, validating and XSD flags and build the supplier order.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2805.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: GIVEN the command-line tool is run with 2 or (LDG-L6-1-013)
ID: SWHJ9-R-0975
Recovered from: LDG-L6-1-013
GIVEN the command-line tool is run with 2 or more arguments, THEN the system SHALL print usage and exit with code `1`. GIVEN no arguments, THEN the system SHALL fail with an uncaught array index error, with no usage message and no exit code `1`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0975.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the last parsed supplier order, or null if (LDG-L6-1-014)
ID: SWHJ9-R-0976
Recovered from: LDG-L6-1-014
The system SHALL return the last parsed supplier order, or null if none was set or parsing failed.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0976.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: append a line item added to a supplier order (LDG-L6-4-001)
ID: SWHJ9-R-2806
Recovered from: LDG-L6-4-001
The system SHALL append a line item added to a supplier order to that order's line item collection.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2806.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a supplier order is created from a supplier (LDG-L6-4-002)
ID: SWHJ9-R-2807
Recovered from: LDG-L6-4-002
The system SHALL, WHEN a supplier order is created from a supplier order data object, copy the order id, copy the order date as time from epoch, and set the status to the pending status `PENDING`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2807.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a supplier order is post-created, create a contact (LDG-L6-4-003)
ID: SWHJ9-R-3088
Recovered from: LDG-L6-4-003
The system SHALL, WHEN a supplier order is post-created, create a contact info from the shipping info and link it to the order, then create a line item for each line item of the order data with quantity shipped `0` and add it to the order. GIVEN a ServiceLocator failure during post-create, THEN the system SHALL fail creation with a create error whose message is `ServiceLocator Ex while persisting PO CMR : ` followed by the cause message. GIVEN the order data has no line items (null collection), THEN post-create SHALL fail with an unchecked null-pointer error because iteration occurs before the null check. GIVEN a failure other than a ServiceLocator failure (e.g. contact info or line item creation fails with a create error), THEN the system SHALL propagate it unwrapped to the caller.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3088.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN all items of a supplier order are requested (LDG-L6-4-004)
ID: SWHJ9-R-2808
Recovered from: LDG-L6-4-004
The system SHALL, WHEN all items of a supplier order are requested, return null if the line item collection is null; otherwise return a new list containing the data object of each line item.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2808.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN supplier order data is requested, return a supplier (LDG-L6-4-005)
ID: SWHJ9-R-0977
Recovered from: LDG-L6-4-005
The system SHALL, WHEN supplier order data is requested, return a supplier order with the order id, order date and the data of every line item, excluding the status; shipping info SHALL be set from the new object's own (null) shipping info, so contact info is not copied. GIVEN the line item collection is null, THEN the request SHALL fail with an unchecked null-pointer error because no null check precedes iteration.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0977.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: perform no action in the supplier order lifecycle callbacks (LDG-L6-4-006)
ID: SWHJ9-R-0978
Recovered from: LDG-L6-4-006
The system SHALL perform no action in the supplier order lifecycle callbacks unsetEntityContext, ejbRemove, ejbActivate, ejbPassivate, ejbStore and ejbLoad; ejbRemove SHALL never raise a remove error.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0978.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store the entity context supplied by the container in (LDG-L6-4-007)
ID: SWHJ9-R-0979
Recovered from: LDG-L6-4-007
The system SHALL store the entity context supplied by the container in a private field of the supplier order.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0979.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: build the supplier PO with the order id, the (LDG-L7-3-008)
ID: SWHJ9-R-0980
Recovered from: LDG-L7-3-008
The system SHALL build the supplier PO with the order id, the date converted from the stored long value to a date, and the shipping address from contact info (given and family names, street name 1, city, state, country, zip, email, telephone); street name 2 SHALL NOT be sent. For each line item the system SHALL add category, product, item id, line number, quantity and unit price, and return the document as a string.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0980.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when the order fulfillment facade is created, build the (LDG-L7-5-001)
ID: SWHJ9-R-2809
Recovered from: LDG-L7-5-001
The system SHALL, when the order fulfillment facade is created, build the invoice document handler and the supplier order document handler from the configured catalog URL, validation flags and supplier order schema, and look up the purchase order and inventory data access homes. GIVEN an XML document error or a service lookup error occurs during creation, THEN the system SHALL fail the creation with a runtime error wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2809.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up inventory by the line item's item id (LDG-L7-5-002)
ID: SWHJ9-R-3089
Recovered from: LDG-L7-5-002
The system SHALL look up inventory by the line item's item id and, WHEN the inventory quantity is less than the line item quantity, return `false` and leave inventory unreduced; otherwise it SHALL reduce inventory by the line item quantity and return `true`. GIVEN an inventory quantity equal to the line quantity, THEN the system SHALL treat it as sufficient (only strictly less fails). GIVEN no inventory record exists for the item, THEN the system SHALL swallow the error and return `false`, so the item is not fulfilled now.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3089.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create an invoice with the order id from the (LDG-L7-5-003)
ID: SWHJ9-R-2810
Recovered from: LDG-L7-5-003
The system SHALL create an invoice with the order id from the purchase order, the order date from the purchase order date, and the shipping date set to the current date. The system SHALL set the invoice user id to `Dear PetStore Customer`. WHEN a purchase order line item's item id is among the shipped items, the system SHALL add that line item (category, product, item id, line number, quantity, unit price) to the invoice and SHALL omit all others.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2810.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: when processing an order, skip a line item whose (LDG-L7-5-004)
ID: SWHJ9-R-0981
Recovered from: LDG-L7-5-004
The system SHALL, when processing an order, skip a line item whose quantity equals its quantity shipped. WHEN the inventory check fails for a line item, the system SHALL mark the order as not all available and skip the item, leaving it unshipped. WHEN the inventory check succeeds, the system SHALL set the quantity shipped to the quantity, record the item as completed and mark an invoice as required. WHEN all items remain available after the loop (including orders where every item was already shipped or none was shipped in this pass), the system SHALL set the purchase order status to `COMPLETED`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0981.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN an invoice is required (at least one item (LDG-L7-5-005)
ID: SWHJ9-R-0982
Recovered from: LDG-L7-5-005
The system SHALL, WHEN an invoice is required (at least one item shipped in this pass), create and return the invoice XML, otherwise return null; the `COMPLETED` status is already set before invoice creation. GIVEN invoice creation raises an XML document error, THEN the system SHALL print the message prefixed `OrderFulfillmentFacade` to standard output, return null, and keep the inventory reductions and shipped quantities already made. GIVEN some items cannot be fulfilled, THEN the system SHALL leave the order status unchanged (not `COMPLETED`), keep the order eligible for later fulfilment and keep items shipped so far (partial shipment).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0982.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN purchase order XML is received, parse it into (LDG-L7-5-006)
ID: SWHJ9-R-2811
Recovered from: LDG-L7-5-006
The system SHALL, WHEN purchase order XML is received, parse it into a supplier order, persist it, try to fulfil it and return the invoice XML or null. GIVEN a create error or an XML document error, THEN the system SHALL propagate it to the caller.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2811.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: find orders with status PENDING and attempt fulfilment of (LDG-L7-5-007)
ID: SWHJ9-R-3081
Recovered from: LDG-L7-5-007
The system SHALL find orders with status `PENDING` and attempt fulfilment of each, adding each produced invoice to the returned collection and omitting null invoices. GIVEN an XML document error is thrown while processing an order, THEN the system SHALL swallow it and print `OrderFulfillmentFacade:` followed by the exception. GIVEN no pending orders are found (null) or none yield invoices, THEN the system SHALL return an empty collection. GIVEN the finder fails, THEN the system SHALL propagate the error to the caller.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3081.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing when the order fulfillment facade is constructed (LDG-L7-5-010)
ID: SWHJ9-R-2812
Recovered from: LDG-L7-5-010
The system SHALL do nothing when the order fulfillment facade is constructed; all setup happens in the create step.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2812.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing in the post-create step of the order (LDG-L7-5-011)
ID: SWHJ9-R-2813
Recovered from: LDG-L7-5-011
The system SHALL do nothing in the post-create step of the order fulfillment facade.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2813.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing when the order fulfillment facade is removed (LDG-L7-5-012)
ID: SWHJ9-R-2814
Recovered from: LDG-L7-5-012
The system SHALL do nothing when the order fulfillment facade is removed and SHALL NOT release resources.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2814.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing when the order fulfillment facade is activated (LDG-L7-5-013)
ID: SWHJ9-R-2815
Recovered from: LDG-L7-5-013
The system SHALL do nothing when the order fulfillment facade is activated.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2815.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing when the order fulfillment facade is passivated (LDG-L7-5-014)
ID: SWHJ9-R-2816
Recovered from: LDG-L7-5-014
The system SHALL do nothing when the order fulfillment facade is passivated.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2816.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the supplier inventory request servlet is initialised, look (LDG-L8-2-001)
ID: SWHJ9-R-2817
Recovered from: LDG-L8-2-001
The system SHALL, WHEN the supplier inventory request servlet is initialised, look up the inventory local home and the order fulfillment facade local home and create the facade used to process pending purchase orders. GIVEN a lookup or creation error occurs WHEN initialising THEN the system SHALL only print the error and continue with null references.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2817.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a request parameter name (trimmed) starts with item_ (LDG-L8-2-002)
ID: SWHJ9-R-0983
Recovered from: LDG-L8-2-002
The system SHALL, WHEN a request parameter name (trimmed) starts with `item_`, take the item id as the rest of the name after `item_`. WHEN parameter `qty_<itemId>` is null or empty THEN the system SHALL skip the item with no update. WHEN the parsed quantity is `0` or greater THEN the system SHALL find the inventory by item id and set its quantity to the value; negative quantities are ignored. GIVEN a FinderException occurs on an item WHEN updating THEN the system SHALL print it only, abort the remaining loop, keep earlier updates, and proceed to process purchase orders and commit. GIVEN a non-numeric quantity WHEN updating THEN the NumberFormatException SHALL be uncaught.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0983.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: for each invoice in the collection, build a transition (LDG-L8-2-003)
ID: SWHJ9-R-2818
Recovered from: LDG-L8-2-003
The system SHALL, for each invoice in the collection, build a transition delegate from the configured class name, set it up and perform a transition with the invoice XML. GIVEN a service-locator or transition error WHEN sending an invoice THEN the system SHALL print and swallow it.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2818.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a GET request is received, set the fromDoGet (LDG-L8-2-004)
ID: SWHJ9-R-2819
Recovered from: LDG-L8-2-004
The system SHALL, WHEN a GET request is received, set the fromDoGet flag to true, delegate to the POST handling, then reset the flag to false.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2819.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: forward to /index.jsp WHEN the request came via GET (LDG-L8-2-005)
ID: SWHJ9-R-2820
Recovered from: LDG-L8-2-005
The system SHALL forward to `/index.jsp` WHEN the request came via GET. WHEN a POST has currentScreen (trimmed) equal to `logout` THEN the system SHALL forward to `/logout.jsp`; GIVEN currentScreen is missing THEN a NullPointerException occurs. WHEN currentScreen equals `displayinventory` THEN the system SHALL forward to `/displayinventory.jsp`.

#### Scenario: Surface displayed and used
ID: SWHJ9-R-2820.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: WHEN currentScreen equals updateinventory, begin a transaction, update inventory (LDG-L8-2-006)
ID: SWHJ9-R-3090
Recovered from: LDG-L8-2-006
The system SHALL, WHEN currentScreen equals `updateinventory`, begin a transaction, update inventory, process pending purchase orders, send invoices, commit, and forward to `/back.jsp`. GIVEN a handled exception WHEN doing so THEN the system SHALL only print it, with no forward, no rollback and an empty response; sendInvoices swallows its own exceptions so the commit still occurs; a NumberFormatException is not caught, leaving the transaction open and propagating; a FinderException is caught in the update so commit proceeds. WHEN currentScreen matches none of `logout`, `displayinventory`, `updateinventory` THEN the system SHALL produce no forward and no response. The logout and displayinventory checks SHALL be independent, not else-if, and processing continues after a forward.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3090.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the supplier order message-driven bean is created, create (LDG-L8-2-007)
ID: SWHJ9-R-2821
Recovered from: LDG-L8-2-007
The system SHALL, WHEN the supplier order message-driven bean is created, create the order facade and a transition delegate from the configured class name and set it up. GIVEN a CreateException, TransitionException or ServiceLocatorException THEN the system SHALL rethrow it as an EJBException.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2821.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN a text message is received, process the PO (LDG-L8-2-008)
ID: SWHJ9-R-2822
Recovered from: LDG-L8-2-008
The system SHALL, WHEN a text message is received, process the PO XML and, WHEN processing returns a non-null invoice, send the invoice via a transition; WHEN null (not shipped) nothing is sent and it waits for inventory. GIVEN a TransitionException, CreateException, XMLDocumentException or JMSException THEN the system SHALL rethrow it as an EJBException.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2822.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing in the message-driven bean constructor; setup of (LDG-L8-2-009)
ID: SWHJ9-R-2823
Recovered from: LDG-L8-2-009
The system SHALL do nothing in the message-driven bean constructor; setup of the order facade and transition delegate is done at creation.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2823.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing when the bean is removed; no resources (LDG-L8-2-010)
ID: SWHJ9-R-2824
Recovered from: LDG-L8-2-010
The system SHALL do nothing when the bean is removed; no resources are released.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2824.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: GIVEN concurrent requests WHEN handled THEN the system SHALL (LDG-L8-2-011)
ID: SWHJ9-R-0984
Recovered from: LDG-L8-2-011
GIVEN concurrent requests WHEN handled THEN the system SHALL share the fromDoGet flag across them, so a request can see another request's flag value.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0984.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: transform an incoming supplier order document in the TPA (SUP-SUPPLIER-FULFILMENT-INTEGRATION-0001)
ID: SWHJ9-R-0991
Recovered from: SUP-SUPPLIER-FULFILMENT-INTEGRATION-0001
The system SHALL transform an incoming supplier order document in the TPA supplier order format into a SupplierOrder document of DTD version `SupplierOrder 1.1`, carrying `OrderId` and `OrderDate` copied from the incoming order.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0991.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: map the order's shipping address into ShippingInfo/ContactInfo with FamilyName (SUP-SUPPLIER-FULFILMENT-INTEGRATION-0002)
ID: SWHJ9-R-0992
Recovered from: SUP-SUPPLIER-FULFILMENT-INTEGRATION-0002
The system SHALL map the order's shipping address into `ShippingInfo/ContactInfo` with `FamilyName` taken from the source `FirstName`, `GivenName` from the source `LastName`, an `Address` of `StreetName` (from `Street`), `City`, `State`, `ZipCode` and `Country`, then `Email` and `Phone`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0992.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: map each order line item into a LineItem with (SUP-SUPPLIER-FULFILMENT-INTEGRATION-0003)
ID: SWHJ9-R-0993
Recovered from: SUP-SUPPLIER-FULFILMENT-INTEGRATION-0003
The system SHALL map each order line item into a `LineItem` with `CategoryId`, `ProductId`, `ItemId`, `LineNum` (from `lineNo`), `Quantity` and `UnitPrice`, read from the line item's attributes.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0993.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: select the order stylesheet /com/sun/j2ee/blueprints/supplier/rsrc/xsl/TPASupplierOrder.xsl for a document identified (SUP-SUPPLIER-FULFILMENT-INTEGRATION-0004)
ID: SWHJ9-R-0994
Recovered from: SUP-SUPPLIER-FULFILMENT-INTEGRATION-0004
The system SHALL select the order stylesheet `/com/sun/j2ee/blueprints/supplier/rsrc/xsl/TPASupplierOrder.xsl` for a document identified by the public id `TPA-SupplierOrder 1.0` (with XSD support `false`) or by the namespace `http://blueprints.j2ee.sun.com/TPASupplierOrder` (with XSD support `true`); the `SupplierOrder 1.1` public id has no stylesheet and XSD support `false`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0994.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: show a supplier entry page titled Java Pet Store (SUP-SUPPLIER-FULFILMENT-SCREEN-0001)
ID: SWHJ9-R-0995
Recovered from: SUP-SUPPLIER-FULFILMENT-SCREEN-0001
The system SHALL show a supplier entry page titled `Java Pet Store - Supplier application` with a link `Click here to enter Supplier` leading to the supplier's order processing entry point.

#### Scenario: Surface displayed and used
ID: SWHJ9-R-0995.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: start the supplier's inventory with 29 inventory rows, EST-1 (SUP-DATA-MODEL-ENTITY-0001)
ID: SWHJ9-R-0990
Recovered from: SUP-DATA-MODEL-ENTITY-0001
The system SHALL start the supplier's inventory with 29 inventory rows, `EST-1` to `EST-29`, each with quantity `10000`; every `Inventory` requires an `id` and a `quantity`, and an inventory list holds at least one inventory.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0990.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: represent a purchase order document with, in order, the (PO-SUPF-ENT-0001)
ID: SWHJ9-R-0985
Recovered from: PO-SUPF-ENT-0001
The system SHALL represent a purchase order document with, in order, the elements `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard` and one or more `LineItem`, and a `locale` attribute that defaults to `en_US`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0985.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: carry ShippingInfo and BillingInfo each as exactly one ContactInfo (PO-SUPF-ENT-0002)
ID: SWHJ9-R-0986
Recovered from: PO-SUPF-ENT-0002
The system SHALL carry `ShippingInfo` and `BillingInfo` each as exactly one `ContactInfo`, and SHALL take the contact, line item and credit card structures from the shared ContactInfo 1.1, LineItem 1.1 and CreditCard 1.1 definitions; `OrderId`, `UserId`, `EmailId`, `OrderDate` and `TotalPrice` are plain text values.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0986.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: compose the purchase order document with the contact, line (PO-SUPF-INT-0001)
ID: SWHJ9-R-0987
Recovered from: PO-SUPF-INT-0001
The system SHALL compose the purchase order document with the contact, line item and credit card definitions of the shared contact information, line item and credit card schemas.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0987.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: exchange a supplier purchase order as a SupplierOrder document (SPO-SF-INT-0001)
ID: SWHJ9-R-0988
Recovered from: SPO-SF-INT-0001
The system SHALL exchange a supplier purchase order as a `SupplierOrder` document containing, in this order, one `OrderId`, one `OrderDate`, one `ShippingInfo` and one or more `LineItem` elements, where `OrderId` and `OrderDate` are text and `ShippingInfo` contains exactly one `ContactInfo`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0988.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: define the ContactInfo and LineItem parts of a supplier (SPO-SF-INT-0002)
ID: SWHJ9-R-0989
Recovered from: SPO-SF-INT-0002
The system SHALL define the `ContactInfo` and `LineItem` parts of a supplier order by the shared definitions `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD ContactInfo 1.1//EN` and `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD LineItem 1.1//EN`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0989.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: exchange a third-party supplier order document whose root element (XMLD-SUPPFUL-INT-0003)
ID: SWHJ9-R-2825
Recovered from: XMLD-SUPPFUL-INT-0003
The system SHALL exchange a third-party supplier order document whose root element is `SupplierOrder` (namespace `http://blueprints.j2ee.sun.com/TPASupplierOrder`) containing, in order, `OrderId` (string), `OrderDate` (date), `ShippingAddress` and `LineItems` with one or more line items and no two sharing the same `itemId`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2825.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: require a supplier order's ShippingAddress to carry, in order (XMLD-SUPPFUL-INT-0004)
ID: SWHJ9-R-2826
Recovered from: XMLD-SUPPFUL-INT-0004
The system SHALL require a supplier order's `ShippingAddress` to carry, in order, `FirstName`, `LastName`, `Street`, `City`, `State`, `Country`, `ZipCode`, `Email` and `Phone`, each a string.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2826.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: define a legacy supplier order document with root SupplierOrder (XMLD-SUPPFUL-INT-0009)
ID: SWHJ9-R-0996
Recovered from: XMLD-SUPPFUL-INT-0009
The system SHALL define a legacy supplier order document with root `SupplierOrder` containing, in order, `orderid`, `orderdate`, `shipaddress` and one or more `lineitem`; `shipaddress` holds `firstname`, `lastname`, `street`, `city`, `state`, `country` and `zip`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0996.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: validate supplier order XML (supplier.xml.validation.SupplierOrder=true) and SHALL NOT validate (CONF-SUPPLIER-FULFILMENT-REQ-0001)
ID: SWHJ9-R-0927
Recovered from: CONF-SUPPLIER-FULFILMENT-REQ-0001
The system SHALL validate supplier order XML (`supplier.xml.validation.SupplierOrder=true`) and SHALL NOT validate supplier order or invoice XML against XSD (`supplier.xml.xsdValidation.SupplierOrder=false`, `supplier.xml.xsdValidation.Invoice=false`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0927.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store stock per item keyed by item_id (max 10) (DDL-DM-ENT-0008)
ID: SWHJ9-R-0021
Recovered from: DDL-DM-ENT-0008
The system SHALL store stock per item keyed by `item_id` (max 10), with integer `quantity` required.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0021.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store supplier purchase order lines in po_line_item, one row (DDL2-DM-ENT-0003)
ID: SWHJ9-R-0161
Recovered from: DDL2-DM-ENT-0003
The system SHALL store supplier purchase order lines in `po_line_item`, one row per (`po_id`, `line_number`), each requiring `category_id`, `product_id`, `item_id`, `quantity`, `unit_price` and `quantity_shipped`, and `po_id` SHALL reference an existing `purchase_order`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0161.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store each supplier order with a unique mandatory po_id (DDL3-SORD-0001)
ID: SWHJ9-R-0025
Recovered from: DDL3-SORD-0001
The system SHALL store each supplier order with a unique mandatory `po_id`, mandatory `po_date`, mandatory `po_status` of at most 20 characters, and a mandatory `contact_id` referencing an existing contact.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0025.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store each supplier line item keyed by (po_id, line_number) (DDL3-SLI-0001)
ID: SWHJ9-R-0024
Recovered from: DDL3-SLI-0001
The system SHALL store each supplier line item keyed by (`po_id`, `line_number`), with `po_id` referencing an existing supplier order, and mandatory `category_id`, `product_id`, `item_id`, `quantity`, `unit_price` and `quantity_shipped`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0024.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: refuse any po_line_item row whose quantity_shipped is greater than (DDL3-CKSHIP-0001)
ID: SWHJ9-R-0022
Recovered from: DDL3-CKSHIP-0001
The system SHALL refuse any `po_line_item` row whose `quantity_shipped` is greater than `quantity`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0022.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: refuse any supplier_order row whose po_status is not PENDING (DDL3-CKSTAT-0001)
ID: SWHJ9-R-0023
Recovered from: DDL3-CKSTAT-0001
The system SHALL refuse any `supplier_order` row whose `po_status` is not `PENDING` or `COMPLETED`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0023.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

