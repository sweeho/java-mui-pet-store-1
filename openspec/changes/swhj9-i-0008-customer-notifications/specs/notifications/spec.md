## ADDED Requirements

### Requirement: render the order-approval notice as an HTML (OPC-NOTIF-REQ-0001)
ID: SWHJ9-R-0741
Recovered from: OPC-NOTIF-REQ-0001
The system SHALL render the order-approval notice as an HTML page titled `Java Pet Store: Order <OrderId>`, reading "Thank you for placing an order with Java Pet Store 1.3.2", then "Your order <OrderId> has been" followed by the status text, then "Thank you for shopping with us." (the `en_US` variant ends "Thanks for shopping with us."). GIVEN the order status contains `APPROVED` THEN the status text is "approved!" followed by "We will now fulfill your order."; GIVEN it contains `DENIED` THEN it is "denied unfortunately." followed by "Sorry we could not place your order."

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0741.01
- **GIVEN** the notification is generated for an order
- **WHEN** the notice is rendered for its locale
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: render the order-approval notice for ja_JP with (OPC-NOTIF-REQ-0002)
ID: SWHJ9-R-0742
Recovered from: OPC-NOTIF-REQ-0002
The system SHALL render the order-approval notice for `ja_JP` with title `Java ペット屋さん: 注文確認` and, GIVEN a status containing `APPROVED`, the text `承りました!` then `発送の手配をいたします。`, and GIVEN `DENIED`, the text `受け取れません。` then `大変申し訳ございませんが、ご注文を受け付けることができませんでした。`; and for `zh_CN` with title `Java 宠物店：定单<OrderId>` and `被批准！` / `不幸被拒绝。`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0742.01
- **GIVEN** the notification is generated for an order
- **WHEN** the notice is rendered for its locale
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: render the order-completed notice as an HTML (OPC-NOTIF-REQ-0003)
ID: SWHJ9-R-0743
Recovered from: OPC-NOTIF-REQ-0003
The system SHALL render the order-completed notice as an HTML page titled `Java Pet Store: Order Completed <OrderId>`, reading "Thank you for placing an order with Java Pet Store 1.3.2", "Your entire order <OrderId> has been shipped and now your order is completed.", then "Your entire order was:" and a table with columns `Category`, `Product #`, `Quantity`, `Unit Price`, one row per line item showing its category id, product id, quantity and unit price formatted `$#,##0.00`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0743.01
- **GIVEN** the notification is generated for an order
- **WHEN** the notice is rendered for its locale
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: render the order-completed notice for ja_JP with (OPC-NOTIF-REQ-0004)
ID: SWHJ9-R-3030
Recovered from: OPC-NOTIF-REQ-0004
The system SHALL render the order-completed notice for `ja_JP` with title `Java ペット屋さん: 注文完了 <OrderId>`, headers `カテゴリ`, `商品#`, `品数`, `単価` and unit price formatted `￥#,##0`; and for `zh_CN` with title `Java 宠物店：订单完成<OrderId>`, headers `类别`, `产品#`, `数量`, `单价` and unit price formatted `$#,##0.00`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3030.01
- **GIVEN** the notification is generated for an order
- **WHEN** the notice is rendered for its locale
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: render the partial-shipment notice as an HTML (OPC-NOTIF-REQ-0005)
ID: SWHJ9-R-0744
Recovered from: OPC-NOTIF-REQ-0005
The system SHALL render the partial-shipment notice as an HTML page titled `Java Pet Store: Shipped Order <OrderId>`, reading "Thank you for placing an order with Java Pet Store 1.3.2", "This part of your order <OrderId> has been shipped", "The contents of this shipment are:" and a table with columns `Category`, `Product #`, `Quantity`, `Unit Price`, one row per line item showing category id, product id, quantity and unit price formatted `$#,##0.00`. It SHALL accept an invoice either without a namespace or in the `http://blueprints.j2ee.sun.com/TPAInvoice` namespace.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0744.01
- **GIVEN** the notification is generated for an order
- **WHEN** the notice is rendered for its locale
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: render the partial-shipment notice for ja_JP with (OPC-NOTIF-REQ-0006)
ID: SWHJ9-R-3031
Recovered from: OPC-NOTIF-REQ-0006
The system SHALL render the partial-shipment notice for `ja_JP` with title `Java ペット屋さん: 発送`, headers `カテゴリ`, `商品#`, `匹数`, `単価` and unit price formatted `￥#,##0`; and for `zh_CN` with title `Java 宠物店：已发送定单<OrderId>`, text `定单<OrderId>的部分商品已经运出`, headers `类别`, `产品#`, `数量`, `单价` and unit price formatted `$#,##0.00`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3031.01
- **GIVEN** the notification is generated for an order
- **WHEN** the notice is rendered for its locale
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: send confirmation, approval or completed-order mail by (CONF-NOTIFICATIONS-REQ-0001)
ID: SWHJ9-R-0707
Recovered from: CONF-NOTIFICATIONS-REQ-0001
The system SHALL NOT send confirmation, approval or completed-order mail by default (`opc.mail.sendConfirmation=false`, `opc.mail.sendApproval=false`, `opc.mail.sendCompletedOrder=false`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0707.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: process each invoice message arriving from the (LDG-L0-11-001)
ID: SWHJ9-R-2129
Recovered from: LDG-L0-11-001
The system SHALL process each invoice message arriving from the supplier on a topic with the customer-relations invoice mail handler, all or nothing within a container-managed transaction.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2129.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: hold a Boolean setting param/SendConfirmationMail for the (LDG-L0-11-002)
ID: SWHJ9-R-3016
Recovered from: LDG-L0-11-002
The system SHALL hold a Boolean setting `param/SendConfirmationMail` for the confirmation mail; the value is redacted, and its role in controlling confirmation mail sending is inferred from the name only.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3016.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: hold a Boolean setting param/xml/validation/Invoice with a (LDG-L0-11-003)
ID: SWHJ9-R-3017
Recovered from: LDG-L0-11-003
The system SHALL hold a Boolean setting `param/xml/validation/Invoice` with a redacted value; its effect on invoice validation is inferred from the name only.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3017.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: hold a Boolean setting param/xml/XSDValidation with a (LDG-L0-11-004)
ID: SWHJ9-R-3018
Recovered from: LDG-L0-11-004
The system SHALL hold a Boolean setting `param/xml/XSDValidation` with a redacted value; its effect is inferred from the name only.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3018.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the invoice mail handler local references (LDG-L0-11-005)
ID: SWHJ9-R-2130
Recovered from: LDG-L0-11-005
The system SHALL give the invoice mail handler local references to the purchase order, contact info, address, credit card and line item entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2130.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the invoice mail handler a container-authenticated (LDG-L0-11-006)
ID: SWHJ9-R-0708
Recovered from: LDG-L0-11-006
The system SHALL give the invoice mail handler a container-authenticated, shareable queue connection factory, a container-authenticated entity catalog URL with no sharing scope, and a mail queue destination of queue type.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0708.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: process each order approval message arriving on (LDG-L0-11-007)
ID: SWHJ9-R-0709
Recovered from: LDG-L0-11-007
The system SHALL process each order approval message arriving on a queue with the order approval mail handler, all or nothing within a container-managed transaction. The handler description SHALL read `opc node to process Invoice from the Supplier`, copied from the invoice handler.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0709.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: hold a Boolean setting param/SendApprovalMail with a (LDG-L0-11-008)
ID: SWHJ9-R-3019
Recovered from: LDG-L0-11-008
The system SHALL hold a Boolean setting `param/SendApprovalMail` with a redacted value; its effect is inferred from the name only.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3019.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: hold a Boolean setting param/xml/validation/OrderApproval with a (LDG-L0-11-009)
ID: SWHJ9-R-3020
Recovered from: LDG-L0-11-009
The system SHALL hold a Boolean setting `param/xml/validation/OrderApproval` with a redacted value; its effect is inferred from the name only.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3020.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the approval mail handler local references (LDG-L0-11-010)
ID: SWHJ9-R-2131
Recovered from: LDG-L0-11-010
The system SHALL give the approval mail handler local references to the purchase order, contact info, address, credit card and line item entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2131.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the approval mail handler a JMS (LDG-L0-11-011)
ID: SWHJ9-R-2132
Recovered from: LDG-L0-11-011
The system SHALL give the approval mail handler a JMS queue connection factory, an entity catalog URL and a mail queue.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2132.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: process each completed order message arriving on (LDG-L0-11-012)
ID: SWHJ9-R-3021
Recovered from: LDG-L0-11-012
The system SHALL process each completed order message arriving on a queue with the completed order mail handler, all or nothing within a container-managed transaction. The handler SHALL have the same local references as the other mail handlers, no entity catalog URL reference and no XML validation settings. Its description SHALL read `opc node to process Completed order from InvoiceMDB`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3021.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: hold a Boolean setting param/SendCompletedOrderMail with a (LDG-L0-11-013)
ID: SWHJ9-R-3022
Recovered from: LDG-L0-11-013
The system SHALL hold a Boolean setting `param/SendCompletedOrderMail` with a redacted value; its effect is inferred from the name only.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3022.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the completed order mail handler local (LDG-L0-11-014)
ID: SWHJ9-R-2133
Recovered from: LDG-L0-11-014
The system SHALL give the completed order mail handler local references to the purchase order, contact info, address, credit card and line item entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2133.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the completed order mail handler a (LDG-L0-11-015)
ID: SWHJ9-R-2134
Recovered from: LDG-L0-11-015
The system SHALL give the completed order mail handler a JMS queue connection factory and a mail queue, and no entity catalog URL.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2134.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the invoice mail handler local references (LDG-L0-11-019)
ID: SWHJ9-R-0710
Recovered from: LDG-L0-11-019
The system SHALL give the invoice mail handler local references to the contact info, address, credit card and line item entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0710.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: let the invoice mail handler read the (LDG-L0-11-020)
ID: SWHJ9-R-0711
Recovered from: LDG-L0-11-020
The system SHALL let the invoice mail handler read the entity catalog URL with container-managed authentication.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0711.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the approval mail handler local references (LDG-L0-11-021)
ID: SWHJ9-R-0712
Recovered from: LDG-L0-11-021
The system SHALL give the approval mail handler local references to the purchase order, contact info, address and credit card entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0712.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the approval mail handler a container-authenticated (LDG-L0-11-022)
ID: SWHJ9-R-0713
Recovered from: LDG-L0-11-022
The system SHALL give the approval mail handler a container-authenticated, shareable JMS queue connection factory.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0713.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the completed order mail handler local (LDG-L0-11-023)
ID: SWHJ9-R-0714
Recovered from: LDG-L0-11-023
The system SHALL give the completed order mail handler local references to the purchase order, contact info, address and line item entities.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0714.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: listen on the topic jms/opc/InvoiceTopic via jms/TopicConnectionFactory (LDG-L0-13-006)
ID: SWHJ9-R-2135
Recovered from: LDG-L0-13-006
The system SHALL listen on the topic `jms/opc/InvoiceTopic` via `jms/TopicConnectionFactory` for invoice mail. The system SHALL map the queue factory to `jms/opc/QueueConnectionFactory`, the entity catalog URL to `http://localhost:8000/opc/EntityCatalog.jsp`, and the mail queue to `jms/opc/MailQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2135.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: listen on jms/opc/MailOrderApprovalQueue via jms/QueueConnectionFactory for order (LDG-L0-13-007)
ID: SWHJ9-R-2136
Recovered from: LDG-L0-13-007
The system SHALL listen on `jms/opc/MailOrderApprovalQueue` via `jms/QueueConnectionFactory` for order approval mail. The system SHALL map the factory to `jms/opc/QueueConnectionFactory`, the catalog URL to `http://localhost:8000/opc/EntityCatalog.jsp`, and the mail queue to `jms/opc/MailQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2136.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: listen on jms/opc/MailCompletedOrderQueue for completed order mail (LDG-L0-13-008)
ID: SWHJ9-R-2137
Recovered from: LDG-L0-13-008
The system SHALL listen on `jms/opc/MailCompletedOrderQueue` for completed order mail, use the factory `jms/opc/QueueConnectionFactory`, and place mail on `jms/opc/MailQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2137.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: send mail by listening on the queue (LDG-L0-13-009)
ID: SWHJ9-R-2138
Recovered from: LDG-L0-13-009
The system SHALL send mail by listening on the queue `jms/opc/MailQueue` in the mailer module.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2138.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: bind the mail session resource reference to (LDG-L0-14-001)
ID: SWHJ9-R-2139
Recovered from: LDG-L0-14-001
The system SHALL bind the mail session resource reference to the container mail resource `mail/opc/MailSession`, with mail configuration name `yourname`, sender `customerservice@javapetstoredemo.com` and host `mymailserver`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2139.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the mailer message-driven component is deployed (LDG-L0-14-036)
ID: SWHJ9-R-3023
Recovered from: LDG-L0-14-036
WHEN the mailer message-driven component is deployed, THEN the system SHALL use the connection factory `jms/QueueConnectionFactory`. WHEN the purchase order, address and contact info components are deployed, THEN the system SHALL create their tables at deploy and drop them at undeploy (`create-table-deploy` `true`, `delete-table-undeploy` `true`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3023.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: include the EJB module asyncsender-ejb.jar (LDG-L0-15-031)
ID: SWHJ9-R-2140
Recovered from: LDG-L0-15-031
The system SHALL include the EJB module `asyncsender-ejb.jar`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2140.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve reference ejb/AsyncSender to ejb/petstore/asyncsender/AsyncSender (LDG-L0-51-005)
ID: SWHJ9-R-2141
Recovered from: LDG-L0-51-005
The system SHALL resolve reference `ejb/AsyncSender` to `ejb/petstore/asyncsender/AsyncSender`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2141.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the AsyncSender local component home under (LDG-L0-59-001)
ID: SWHJ9-R-2142
Recovered from: LDG-L0-59-001
The system SHALL resolve the AsyncSender local component home under the name `java:comp/env/ejb/AsyncSender`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2142.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the queue connection factory under java:comp/env/jms/QueueConnectionFactory (LDG-L0-59-002)
ID: SWHJ9-R-2143
Recovered from: LDG-L0-59-002
The system SHALL resolve the queue connection factory under `java:comp/env/jms/QueueConnectionFactory`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2143.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: resolve the async sender queue under java:comp/env/jms/AsyncSenderQueue (LDG-L0-59-003)
ID: SWHJ9-R-2144
Recovered from: LDG-L0-59-003
The system SHALL resolve the async sender queue under `java:comp/env/jms/AsyncSenderQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2144.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: provide the async sender as a stateless (LDG-L0-59-004)
ID: SWHJ9-R-0715
Recovered from: LDG-L0-59-004
The system SHALL provide the async sender as a stateless, local-only component with container-managed transactions, running under the caller's identity, using the queue connection factory `jms/QueueConnectionFactory` and the queue reference `jms/AsyncSenderQueue` of type `javax.jms.Queue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0715.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use the connection factory jms/QueueConnectionFactory of type (LDG-L0-59-005)
ID: SWHJ9-R-2145
Recovered from: LDG-L0-59-005
The system SHALL use the connection factory `jms/QueueConnectionFactory` of type `javax.jms.QueueConnectionFactory`, with container authentication and shareable scope.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2145.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow any caller, with no role required (LDG-L0-59-006)
ID: SWHJ9-R-3024
Recovered from: LDG-L0-59-006
The system SHALL allow any caller, with no role required, to invoke getPrimaryKey, getEJBLocalHome, remove(Object), remove(), isIdentical, sendAMessage(String) and create() on the async sender. GIVEN a method not in that list, WHEN it is considered, THEN no permission is declared for it (for example getHandle and getEJBMetaData).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3024.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: run sendAMessage(String) inside a transaction, joining the (LDG-L0-59-007)
ID: SWHJ9-R-3025
Recovered from: LDG-L0-59-007
The system SHALL run sendAMessage(String) inside a transaction, joining the caller's transaction or starting one. GIVEN any other method, THEN no transaction attribute is declared for it.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3025.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The OPC enterprise application SHALL include the (LDG-L0-7-016)
ID: SWHJ9-R-2146
Recovered from: LDG-L0-7-016
The OPC enterprise application SHALL include the mailer EJB module `mailer-ejb.jar`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2146.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN a mail data (LDG-L0-73-001)
ID: SWHJ9-R-0716
Recovered from: LDG-L0-73-001
The system SHALL, WHEN a mail data source is created from a string, encode the content as bytes in `UTF-8` and keep the given mime type, and silently ignore an unsupported-encoding failure. GIVEN the data string is null WHEN the data source is created THEN the system SHALL fail with a null-reference error that is not caught.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0716.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, GIVEN the data source (LDG-L0-73-002)
ID: SWHJ9-R-2147
Recovered from: LDG-L0-73-002
The system SHALL, GIVEN the data source holds no data WHEN its input stream is requested THEN fail with an I/O error `no data`; otherwise the system SHALL return a stream over the bytes.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2147.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL NOT support an output (LDG-L0-73-003)
ID: SWHJ9-R-2148
Recovered from: LDG-L0-73-003
'The system SHALL NOT support an output stream on the mail data source: WHEN one is requested THEN it SHALL fail with an I/O error `cannot do this`.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2148.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the mail data source dummy (LDG-L0-73-004)
ID: SWHJ9-R-2149
Recovered from: LDG-L0-73-004
The system SHALL name the mail data source `dummy`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2149.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow a mailer failure exception to be (LDG-L0-73-005)
ID: SWHJ9-R-2150
Recovered from: LDG-L0-73-005
The system SHALL allow a mailer failure exception to be created with no message.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2150.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow a mailer failure exception to carry (LDG-L0-73-006)
ID: SWHJ9-R-2151
Recovered from: LDG-L0-73-006
The system SHALL allow a mailer failure exception to carry an explanatory message.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2151.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: allow the mailer constants holder to be (LDG-L0-73-007)
ID: SWHJ9-R-2152
Recovered from: LDG-L0-73-007
The system SHALL NOT allow the mailer constants holder to be instantiated.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2152.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: look up the mail session at java:comp/env/mail/MailSession (LDG-L0-73-008)
ID: SWHJ9-R-2153
Recovered from: LDG-L0-73-008
The system SHALL look up the mail session at `java:comp/env/mail/MailSession`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2153.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: process purchase orders through a queue-driven message (LDG-L0-73-009)
ID: SWHJ9-R-3026
Recovered from: LDG-L0-73-009
The system SHALL process purchase orders through a queue-driven message bean with container-managed transactions. The destination type SHALL be a queue (`javax.jms.Queue`), and no destination name is bound in the descriptor.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3026.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: give the mailer bean a container-authenticated, shareable (LDG-L0-73-010)
ID: SWHJ9-R-2154
Recovered from: LDG-L0-73-010
The system SHALL give the mailer bean a container-authenticated, shareable mail session resource of type `javax.mail.Session`, named `mail/MailSession`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2154.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: handle each message received by the mailer (LDG-L0-73-011)
ID: SWHJ9-R-2155
Recovered from: LDG-L0-73-011
The system SHALL handle each message received by the mailer bean within a transaction, all or nothing.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2155.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: return the mime type given at construction (LDG-L0-73-017)
ID: SWHJ9-R-0717
Recovered from: LDG-L0-73-017
The system SHALL return the mime type given at construction, unchanged, as the content type of the mail data source.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0717.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: read the switches for sending confirmation, approval (LDG-L0-8-005)
ID: SWHJ9-R-2156
Recovered from: LDG-L0-8-005
The system SHALL read the switches for sending confirmation, approval and completed-order mail from `java:comp/env/param/SendConfirmationMail`, `java:comp/env/param/SendApprovalMail` and `java:comp/env/param/SendCompletedOrderMail`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2156.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the customer relations queue that notifies (LDG-L0-9-003)
ID: SWHJ9-R-2157
Recovered from: LDG-L0-9-003
The system SHALL name the customer relations queue that notifies customers of order status by email `java:comp/env/jms/OrderApprovalMailQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2157.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the queue that notifies customers of (LDG-L0-9-004)
ID: SWHJ9-R-2158
Recovered from: LDG-L0-9-004
The system SHALL name the queue that notifies customers of completed orders by email `java:comp/env/jms/CompletedOrderMailQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2158.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the mail sender queue java:comp/env/jms/MailQueue (LDG-L0-9-006)
ID: SWHJ9-R-2159
Recovered from: LDG-L0-9-006
The system SHALL name the mail sender queue `java:comp/env/jms/MailQueue`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2159.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN a formatter exception (LDG-L1-5-001)
ID: SWHJ9-R-2160
Recovered from: LDG-L1-5-001
The system SHALL, WHEN a formatter exception is created with a message and/or a wrapped exception, keep the detail message and the wrapped exception. GIVEN a message-only form, THEN the wrapped exception is `null`. GIVEN an exception-only form, THEN the message is `null`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2160.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN the root cause (LDG-L1-5-002)
ID: SWHJ9-R-2161
Recovered from: LDG-L1-5-002
The system SHALL, WHEN the root cause of a formatter exception is requested, recurse into the wrapped exception if it is a formatter exception. Otherwise it SHALL return the wrapped exception, or the formatter exception itself when none is wrapped.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2161.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN the string form (LDG-L1-5-003)
ID: SWHJ9-R-2162
Recovered from: LDG-L1-5-003
The system SHALL, WHEN the string form of a formatter exception is requested, delegate to the nested formatter exception's string form if the wrapped exception is one. Otherwise it SHALL use the wrapped exception's string form, or the default string form when nothing is wrapped.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2162.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN the mail content (LDG-L1-5-004)
ID: SWHJ9-R-0718
Recovered from: LDG-L1-5-004
The system SHALL, WHEN the mail content formatter is constructed, store the style sheet path before creating the transformer factory. GIVEN creating the transformer factory fails, THEN the system SHALL throw a formatter exception wrapping the cause, with a `null` message.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0718.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL, WHEN no transformer is (LDG-L1-5-005)
ID: SWHJ9-R-0719
Recovered from: LDG-L1-5-005
'The system SHALL, WHEN no transformer is cached for the locale (a null locale is a valid key), load the style sheet resource for the locale, compile it and cache it by locale; the cache is not synchronized. GIVEN the style sheet resource is not found, THEN the system SHALL throw a formatter exception with message `No style sheet found for locale: ` followed by the locale. GIVEN the style sheet fails to compile, THEN the system SHALL throw a formatter exception wrapping the cause.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0719.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, GIVEN a non-null locale (LDG-L1-5-006)
ID: SWHJ9-R-2163
Recovered from: LDG-L1-5-006
The system SHALL, GIVEN a non-null locale, insert `_` plus the locale before the last extension of the style sheet path, or append it if the path has no `.`. GIVEN a null locale, THEN the system SHALL use the path unchanged.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2163.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN the locale is (LDG-L1-5-007)
ID: SWHJ9-R-2164
Recovered from: LDG-L1-5-007
The system SHALL, WHEN the locale is set, store the locale without clearing the cached result.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2164.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN a document is (LDG-L1-5-008)
ID: SWHJ9-R-2165
Recovered from: LDG-L1-5-008
The system SHALL, WHEN a document is set as a source or as text, store the source and clear the cached result; text SHALL be wrapped as a stream source.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2165.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN the document is (LDG-L1-5-009)
ID: SWHJ9-R-2166
Recovered from: LDG-L1-5-009
The system SHALL, WHEN the document is requested, format it once if there is no cached result and return the result as a stream source. GIVEN formatting fails, THEN the system SHALL throw an XML document exception wrapping the failure.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2166.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN the document is (LDG-L1-5-010)
ID: SWHJ9-R-2167
Recovered from: LDG-L1-5-010
The system SHALL, WHEN the document is requested as a string, format it once if there is no cached result and return the string. GIVEN formatting fails, THEN the system SHALL throw an XML document exception wrapping the failure.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2167.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN formatting, clear the (LDG-L1-5-011)
ID: SWHJ9-R-3027
Recovered from: LDG-L1-5-011
The system SHALL, WHEN formatting, clear the transformer parameters, transform the source and return the output decoded using the transformer's output encoding. GIVEN any failure, THEN the system SHALL throw a formatter exception wrapping the cause. GIVEN no document was set when the document or document string is requested, THEN the transform is attempted with a null source and the failure is wrapped as a formatter exception and then as an XML document exception.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3027.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: send mail as a message from the (LDG-L1-8-001)
ID: SWHJ9-R-0720
Recovered from: LDG-L1-8-001
The system SHALL send mail as a message from the mail session with the default sender, recipients parsed from the given address (non-strict), the given subject, the body as `text/html`, header `X-Mailer` set to `JavaMailer`, and sent date set to now. GIVEN mail is sent WHEN a locale is supplied THEN the system SHALL send the body as given, with no localisation.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0720.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL, WHEN any exception occurs (LDG-L1-8-002)
ID: SWHJ9-R-0721
Recovered from: LDG-L1-8-002
'The system SHALL, WHEN any exception occurs while creating or sending mail, print the exception to standard error with the prefix `createAndSendMail exception : ` and fail with the error `Failure while sending mail`, discarding the original cause.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0721.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN setting up the (LDG-L2-2-016)
ID: SWHJ9-R-2168
Recovered from: LDG-L2-2-016
The system SHALL, WHEN setting up the mail transition, look up the queue connection factory and the mail sender queue and build a helper. GIVEN the lookup fails, THEN the system SHALL raise a transition failure.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2168.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: send the XML mail message to the (LDG-L2-2-017)
ID: SWHJ9-R-2169
Recovered from: LDG-L2-2-017
The system SHALL send the XML mail message to the mailer queue WHEN it is not null. GIVEN the message is null, THEN the system SHALL send nothing. GIVEN the JMS send fails, THEN the system SHALL raise a transition failure.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2169.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, on setup of the (LDG-L2-3-001)
ID: SWHJ9-R-2170
Recovered from: LDG-L2-3-001
The system SHALL, on setup of the invoice mail transition, obtain the queue connection factory and the mail sender queue and prepare a helper for sending mail messages. GIVEN a lookup fails during setup WHEN setup runs THEN the system SHALL rethrow the failure as a transition failure wrapping the original cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2170.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: send the transition's XML message to the (LDG-L2-3-002)
ID: SWHJ9-R-2171
Recovered from: LDG-L2-3-002
The system SHALL send the transition's XML message to the mail sender queue when the message is not null, and SHALL send nothing when it is null. GIVEN sending fails with a messaging error WHEN the transition runs THEN the system SHALL rethrow it as a transition failure wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2171.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, on setup of the (LDG-L2-3-003)
ID: SWHJ9-R-2172
Recovered from: LDG-L2-3-003
The system SHALL, on setup of the order approval mail transition, obtain the queue connection factory and the mail sender queue and prepare a queue helper. GIVEN a lookup fails during setup WHEN setup runs THEN the system SHALL rethrow it as a transition failure wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2172.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: send each XML message of the batch (LDG-L2-3-004)
ID: SWHJ9-R-0722
Recovered from: LDG-L2-3-004
The system SHALL send each XML message of the batch to the mail sender queue in iteration order, one message per entry. GIVEN sending fails WHEN the transition runs THEN the system SHALL raise a transition failure wrapping the cause and SHALL NOT send the remaining entries. GIVEN the batch is null WHEN the transition runs THEN a null pointer error SHALL propagate unwrapped. GIVEN an entry is null WHEN the transition runs THEN the system SHALL send it as-is, without a null check.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0722.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: send the XML order approval string as (LDG-L2-3-007)
ID: SWHJ9-R-0723
Recovered from: LDG-L2-3-007
The system SHALL send the XML order approval string as a single message to the mail queue. GIVEN a messaging error WHEN sending THEN the error SHALL propagate to the caller unwrapped.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0723.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: acquire no resources when the invoice mail (LDG-L2-3-010)
ID: SWHJ9-R-2173
Recovered from: LDG-L2-3-010
The system SHALL acquire no resources when the invoice mail transition is constructed; the queue connection factory, mail sender queue and queue helper SHALL stay unset until setup is called.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2173.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: acquire no resources when the order approval (LDG-L2-3-011)
ID: SWHJ9-R-2174
Recovered from: LDG-L2-3-011
The system SHALL acquire no resources when the order approval mail transition is constructed; the queue connection factory, mail sender queue and queue helper SHALL stay unset until setup is called.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2174.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, when the asynchronous sender (LDG-L2-5-001)
ID: SWHJ9-R-2175
Recovered from: LDG-L2-5-001
The system SHALL, when the asynchronous sender component is created, obtain the queue connection factory and the asynchronous sender queue through the service locator and keep them for later sends. GIVEN the service locator raises a lookup error during creation WHEN creation runs THEN the system SHALL fail creation with an error wrapping the cause, with message `AsyncSenderEJB.ejbCreate failed`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2175.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL, when asked to send (LDG-L2-5-002)
ID: SWHJ9-R-3028
Recovered from: LDG-L2-5-002
'The system SHALL, when asked to send a message, create a queue connection, then a session with transacted=`true` and acknowledge mode `0`, then a sender, and send the text message to the queue. The system SHALL set the message text without validation, including a null or empty message. GIVEN any exception occurs while sending WHEN the send fails THEN the system SHALL print the stack trace and throw an error wrapping the cause with message `askMDBToSendAMessage: Error!`, including a failure when setting the text. The system SHALL always, after the send attempt whether it succeeded or failed, close the queue connection if it is not null and ignore any exception from the close. The system SHALL close only the connection and not the session or sender explicitly. The system SHALL NOT commit the transacted session explicitly, so delivery depends on the container transaction and the send may not be delivered.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3028.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing when the container calls construction (LDG-L2-5-003)
ID: SWHJ9-R-0724
Recovered from: LDG-L2-5-003
The system SHALL do nothing when the container calls construction, setting the session context, removal, activation or passivation on the stateless sender component, and SHALL NOT store the session context.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0724.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: declare the DTD public id -//Sun Microsystems (LDG-L3-7-001)
ID: SWHJ9-R-2176
Recovered from: LDG-L3-7-001
The system SHALL declare the DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD OPC Mail 1.0//EN` in Mail XML documents.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2176.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: use /com/sun/j2ee/blueprints/mailer/rsrc/schemas/Mail.dtd as the default DTD system (LDG-L3-7-002)
ID: SWHJ9-R-2177
Recovered from: LDG-L3-7-002
The system SHALL use `/com/sun/j2ee/blueprints/mailer/rsrc/schemas/Mail.dtd` as the default DTD system id.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2177.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: validate mail XML on parsing by default (LDG-L3-7-003)
ID: SWHJ9-R-2178
Recovered from: LDG-L3-7-003
The system SHALL validate mail XML on parsing by default (`true`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2178.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: name the mail XML elements Mail, Address (LDG-L3-7-004)
ID: SWHJ9-R-2179
Recovered from: LDG-L3-7-004
The system SHALL name the mail XML elements `Mail`, `Address`, `Subject` and `Content`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2179.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: store the address, subject and content given (LDG-L3-7-005)
ID: SWHJ9-R-2180
Recovered from: LDG-L3-7-005
The system SHALL store the address, subject and content given to the Mail constructor; the private no-argument constructor SHALL leave them null.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2180.01
- **GIVEN** a mail is to be sent
- **WHEN** the mail document is built
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: GIVEN serialization without a catalog WHEN toXML(Result) (LDG-L3-7-006)
ID: SWHJ9-R-2181
Recovered from: LDG-L3-7-006
GIVEN serialization without a catalog WHEN toXML(Result) or toXML() is called THEN the system SHALL serialize with no entity catalog URL, using the default DTD system id.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2181.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the entity catalog URL is not (LDG-L3-7-007)
ID: SWHJ9-R-2182
Recovered from: LDG-L3-7-007
WHEN the entity catalog URL is not null THEN the system SHALL serialize using the public id and the catalog URL; otherwise it SHALL use the public id and the default system id with the default encoding.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2182.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN any exception is thrown while serializing (LDG-L3-7-008)
ID: SWHJ9-R-0725
Recovered from: LDG-L3-7-008
WHEN any exception is thrown while serializing to a string THEN the system SHALL wrap it in a new XML document exception; on success it SHALL return the XML string decoded in the default encoding.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0725.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: default fromXML to no catalog and validating (LDG-L3-7-009)
ID: SWHJ9-R-2183
Recovered from: LDG-L3-7-009
The system SHALL default fromXML to no catalog and validating `true`, parse with the DTD public id and build the Mail from the root element.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2183.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN an XML document exception occurs while (LDG-L3-7-010)
ID: SWHJ9-R-3029
Recovered from: LDG-L3-7-010
WHEN an XML document exception occurs while parsing a string THEN the system SHALL print the root cause message to stderr and rethrow it wrapped in a new XML document exception. The system SHALL parse the string from a string reader and SHALL NOT catch exceptions other than the XML document exception there.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-3029.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create a new document and append the (LDG-L3-7-011)
ID: SWHJ9-R-2184
Recovered from: LDG-L3-7-011
The system SHALL create a new document and append the Mail root element to it.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2184.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: build the Mail element with children in (LDG-L3-7-012)
ID: SWHJ9-R-0726
Recovered from: LDG-L3-7-012
The system SHALL build the Mail element with children in the order `Address`, `Subject`, `Content`; null handling is delegated to the append helper and is not shown.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0726.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: WHEN the node is an element named (LDG-L3-7-013)
ID: SWHJ9-R-2185
Recovered from: LDG-L3-7-013
WHEN the node is an element named `Mail` THEN the system SHALL read the `Address`, `Subject` and `Content` children in that order as required content; otherwise it SHALL throw an XML document exception `Mail element expected.`

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2185.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'WHEN args.length <= 1 THEN the system (LDG-L3-7-014)
ID: SWHJ9-R-0727
Recovered from: LDG-L3-7-014
'WHEN args.length <= 1 THEN the system SHALL read the file (`Mail.xml`), print the content of the round-tripped mail and exit `0`. WHEN an IOException or XML document exception occurs THEN it SHALL print the error to stderr (root cause for XML exceptions) and exit `2`. WHEN more than one argument is given THEN it SHALL print `Usage: ` and exit `1`.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0727.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL use the mail subject (LDG-L4-1-012)
ID: SWHJ9-R-2186
Recovered from: LDG-L4-1-012
'The system SHALL use the mail subject prefix `Java Pet Store Order Shipped: ` followed by the order id.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2186.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: format the invoice with the style sheet (LDG-L4-1-013)
ID: SWHJ9-R-2187
Recovered from: LDG-L4-1-013
The system SHALL format the invoice with the style sheet `/com/sun/j2ee/blueprints/opc/rsrc/xsl/PartialInvoice.xsl`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2187.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN the invoice mail (LDG-L4-1-014)
ID: SWHJ9-R-2188
Recovered from: LDG-L4-1-014
The system SHALL, WHEN the invoice mail bean is created, read the send-confirmation-mail flag, build an invoice document handler with the catalog URL, invoice validation and XSD validation flags, look up the purchase order home, set up the mail transition and create the mail content formatter. GIVEN a lookup, transition, formatter or XML document error during setup, THEN the system SHALL rethrow it as an EJBException wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2188.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN sendConfirmationMail is true (LDG-L4-1-015)
ID: SWHJ9-R-0728
Recovered from: LDG-L4-1-015
The system SHALL, WHEN sendConfirmationMail is true, convert the invoice text to mail XML and send it via the transition; otherwise the message is ignored. GIVEN an XML, transition, JMS, formatter or finder failure, THEN the system SHALL rethrow it as an EJBException. GIVEN the incoming message is not a text message, THEN a ClassCastException SHALL propagate uncaught and not wrapped in an EJBException.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0728.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: take the order id from the invoice (LDG-L4-1-016)
ID: SWHJ9-R-0729
Recovered from: LDG-L4-1-016
The system SHALL take the order id from the invoice document and use the purchase order's email and locale for the mail. GIVEN the purchase order lookup fails with a finder error, THEN the error SHALL propagate and be wrapped as an EJBException.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0729.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: wrap the mail XML in transition info (LDG-L4-1-017)
ID: SWHJ9-R-2189
Recovered from: LDG-L4-1-017
The system SHALL wrap the mail XML in transition info and pass it to the transition delegate.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2189.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: do nothing in the invoice mail bean (LDG-L4-1-018)
ID: SWHJ9-R-2190
Recovered from: LDG-L4-1-018
The system SHALL do nothing in the invoice mail bean constructor; all setup happens at bean creation.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2190.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: release or clean up nothing when the (LDG-L4-1-019)
ID: SWHJ9-R-2191
Recovered from: LDG-L4-1-019
The system SHALL release or clean up nothing when the invoice mail bean is removed.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2191.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: default sendConfirmationMail to false on bean creation (LDG-L4-1-020)
ID: SWHJ9-R-0730
Recovered from: LDG-L4-1-020
The system SHALL default sendConfirmationMail to `false` on bean creation. GIVEN it is `false`, THEN invoice messages SHALL be silently dropped and no mail sent.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0730.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN a message arrives (LDG-L4-6-001)
ID: SWHJ9-R-0731
Recovered from: LDG-L4-6-001
The system SHALL, WHEN a message arrives in the mailer queue, treat it as text, parse it as an XML mail and send the mail to the address with its subject and content using the default locale. GIVEN a mail-sending failure occurs WHEN sending the mail THEN the system SHALL ignore it without logging and complete message handling normally.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0731.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, GIVEN the message XML (LDG-L4-6-002)
ID: SWHJ9-R-0732
Recovered from: LDG-L4-6-002
The system SHALL, GIVEN the message XML cannot be parsed, throw an EJB exception with text starting `MailerMDB.onMessage`. The system SHALL, GIVEN a JMS error occurs reading the message, throw an EJB exception with text starting `MailerMDB.onMessage`. GIVEN the message is not a text message WHEN it is processed THEN the system SHALL let the resulting cast error propagate uncaught.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0732.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL start the mail subject (LDG-L5-1-007)
ID: SWHJ9-R-2192
Recovered from: LDG-L5-1-007
'The system SHALL start the mail subject with the prefix `Java Pet Store Order Status: ` followed by the order id.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2192.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: format the mail content using the style (LDG-L5-1-008)
ID: SWHJ9-R-2193
Recovered from: LDG-L5-1-008
The system SHALL format the mail content using the style sheet `/com/sun/j2ee/blueprints/opc/rsrc/xsl/OrderApproval.xsl`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2193.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, when the approval mail (LDG-L5-1-009)
ID: SWHJ9-R-2194
Recovered from: LDG-L5-1-009
The system SHALL, when the approval mail bean is created, read the send-approval-mail flag, look up the purchase order home, the entity catalog URL and the order-approval validation flag, and set up the transition delegate and the mail formatter. GIVEN a service lookup, transition setup or formatter creation fails during creation, THEN creation SHALL fail with an EJBException wrapping the cause.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2194.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, when a message is (LDG-L5-1-010)
ID: SWHJ9-R-0733
Recovered from: LDG-L5-1-010
The system SHALL, when a message is received, read it as a text message and extract its text; if the send-confirmation-mail flag is true, SHALL perform the mail work and then the transition; otherwise SHALL do nothing. GIVEN the message is not a text message, THEN a ClassCastException SHALL be raised and not wrapped. GIVEN an XML, transition, JMS, formatter or finder error, THEN it SHALL be wrapped in an EJBException and rethrown. GIVEN the flag is false, THEN the message SHALL be consumed and silently dropped with no order updates or mails.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0733.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL, for each changed order (LDG-L5-1-011)
ID: SWHJ9-R-0734
Recovered from: LDG-L5-1-011
'The system SHALL, for each changed order, build the mail from the customer email, the subject `Java Pet Store Order Status: ` plus the order id, and the message, after parsing the order approval XML with validation governed by the configured XML validation flag and entity catalog URL. GIVEN a finder error occurs, THEN it SHALL propagate from the work step and be wrapped in an EJBException by the message handler, and no mails SHALL be sent for any order because the transition runs only after the loop.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0734.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, when the mailing list (LDG-L5-1-012)
ID: SWHJ9-R-2195
Recovered from: LDG-L5-1-012
The system SHALL, when the mailing list is ready, hand the list to the transition delegate to send the mails.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2195.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, when the message-driven bean (LDG-L5-1-013)
ID: SWHJ9-R-2196
Recovered from: LDG-L5-1-013
The system SHALL, when the message-driven bean is constructed, perform no work; all resources are acquired later at bean creation.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2196.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, when the bean is (LDG-L5-1-014)
ID: SWHJ9-R-2197
Recovered from: LDG-L5-1-014
The system SHALL, when the bean is removed, release or clean up nothing.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2197.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL set the subject of (LDG-L7-2-001)
ID: SWHJ9-R-2198
Recovered from: LDG-L7-2-001
'The system SHALL set the subject of the completed order mail to `Java Pet Store Order COMPLETED: ` followed by the order id.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2198.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: format the completed order mail content using (LDG-L7-2-002)
ID: SWHJ9-R-2199
Recovered from: LDG-L7-2-002
The system SHALL format the completed order mail content using the style sheet `/com/sun/j2ee/blueprints/opc/rsrc/xsl/CompletedOrder.xsl`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2199.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, on creation of the (LDG-L7-2-003)
ID: SWHJ9-R-0735
Recovered from: LDG-L7-2-003
The system SHALL, on creation of the completed order mail handler, read the send-completed-order-mail boolean setting, look up the purchase order home, set up the mail transition delegate and build the mail content formatter with the completed order style sheet. GIVEN a service locator, transition or formatter failure during creation WHEN it occurs THEN the system SHALL fail with an EJB exception wrapping the cause, and SHALL print only a formatter failure to standard error.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0735.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: The system SHALL, WHEN a message is (LDG-L7-2-004)
ID: SWHJ9-R-0736
Recovered from: LDG-L7-2-004
The system SHALL, WHEN a message is received and the send-confirmation-mail setting is true, process the message text (the order id) by building the mail and sending it via the transition. GIVEN the setting is false WHEN a message is received THEN the system SHALL consume the message, build and send no mail, and raise no error. GIVEN an XML document, transition, JMS, formatter or finder failure while handling the message WHEN it occurs THEN the system SHALL fail with an EJB exception wrapping the cause, and SHALL also print a formatter failure to standard error. GIVEN the received message is not a text message WHEN it is handled THEN the system SHALL let the resulting ClassCastException propagate uncaught.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0736.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: 'The system SHALL find the purchase order (LDG-L7-2-005)
ID: SWHJ9-R-0737
Recovered from: LDG-L7-2-005
'The system SHALL find the purchase order by the received id, format its DOM with the order''s locale via the style sheet, and build a mail XML addressed to the order''s email with the subject `Java Pet Store Order COMPLETED: ` followed by the order id. GIVEN the order does not exist WHEN it is looked up THEN the system SHALL raise a finder failure.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0737.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: wrap the mail XML in transition info (LDG-L7-2-006)
ID: SWHJ9-R-0738
Recovered from: LDG-L7-2-006
The system SHALL wrap the mail XML in transition info and send it via the transition delegate to the mailer.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0738.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: perform no action when the completed order (LDG-L7-2-007)
ID: SWHJ9-R-0739
Recovered from: LDG-L7-2-007
The system SHALL perform no action when the completed order mail handler is removed.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0739.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: represent each outgoing mail as a Mail (MAILER-NOTIFICATIONS-ENT-0001)
ID: SWHJ9-R-0740
Recovered from: MAILER-NOTIFICATIONS-ENT-0001
The system SHALL represent each outgoing mail as a `Mail` document with exactly three elements in this order: `Address`, `Subject` and `Content`, each holding character data.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0740.01
- **GIVEN** a mail is to be sent
- **WHEN** the mail document is built
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: define a mail document with root Mail (XMLD-NOTIF-INT-0008)
ID: SWHJ9-R-0745
Recovered from: XMLD-NOTIF-INT-0008
The system SHALL define a mail document with root `Mail` containing, in order, `Address`, `Subject` and `Content`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0745.01
- **GIVEN** the mailer integration is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes
