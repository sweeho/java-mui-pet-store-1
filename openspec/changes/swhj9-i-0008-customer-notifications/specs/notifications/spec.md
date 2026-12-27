## ADDED Requirements

### Requirement: Show the order approval notice [SWHJ9-R-0741]
ID: SWHJ9-R-0741
Recovered from: OPC-NOTIF-REQ-0001
The system SHALL render the order approval notice as an HTML page titled "Java Pet Store: Order <OrderId>", reading "Thank you for placing an order with Java Pet Store 1.3.2", then "Your order <OrderId> has been" followed by the status text, then "Thank you for shopping with us." (the `en_US` variant ends "Thanks for shopping with us."). GIVEN the order status contains `APPROVED`, THEN the status text is "approved!" followed by "We will now fulfill your order.". GIVEN it contains `DENIED`, THEN it is "denied unfortunately." followed by "Sorry we could not place your order.". For any other status the notice SHALL show a complete sentence stating the status, in the form "The status of your order <OrderId> is <status>." in place of the status text.

#### Scenario: Approved order
ID: SWHJ9-R-0741.02
- **GIVEN** order 1001 with a status containing `APPROVED`
- **WHEN** the notice is rendered
- **THEN** it reads "Your order 1001 has been approved!" followed by "We will now fulfill your order."

#### Scenario: Denied order
ID: SWHJ9-R-0741.03
- **GIVEN** order 1001 with a status containing `DENIED`
- **WHEN** the notice is rendered
- **THEN** it reads "Your order 1001 has been denied unfortunately." followed by "Sorry we could not place your order."

#### Scenario: Other status
ID: SWHJ9-R-0741.04
- **GIVEN** order 1001 with status PENDING
- **WHEN** the notice is rendered
- **THEN** it shows the complete sentence "The status of your order 1001 is PENDING." and no approved or denied text

#### Scenario: English US closing
ID: SWHJ9-R-0741.05
- **GIVEN** an order with locale `en_US`
- **WHEN** the notice is rendered
- **THEN** it ends with "Thanks for shopping with us."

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

### Requirement: Show the completed-order notice in Japanese and Chinese [SWHJ9-R-3030]
ID: SWHJ9-R-3030
Recovered from: OPC-NOTIF-REQ-0004
The system SHALL render the order-completed notice for an order whose locale is `ja_JP` with the title `Java ペット屋さん: 注文完了 <OrderId>`, the column headers `カテゴリ`, `商品#`, `品数`, `単価`, and each unit price written with the symbol ￥ before the amount, a comma as the thousands separator and no decimals (for example ￥1,500). The system SHALL render the order-completed notice for an order whose locale is `zh_CN` with the title `Java 宠物店：订单完成<OrderId>`, the column headers `类别`, `产品#`, `数量`, `单价`, and each unit price written with the currency symbol ¥ (U+00A5) before the amount, a comma as the thousands separator and two decimals (for example ¥1,500.00). No currency conversion SHALL be applied to the amount.

#### Scenario: Japanese completed-order notice
ID: SWHJ9-R-3030.04
- **GIVEN** a completed order whose locale is ja_JP, id 1001, with one line item of unit price 1500
- **WHEN** the order-completed notice is produced
- **THEN** the title is `Java ペット屋さん: 注文完了 1001`, the headers are `カテゴリ`, `商品#`, `品数`, `単価` and the unit price reads ￥1,500

#### Scenario: Chinese completed-order notice with yen price
ID: SWHJ9-R-3030.05
- **GIVEN** a completed order whose locale is zh_CN, id 1001, with one line item of unit price 1500
- **WHEN** the order-completed notice is produced
- **THEN** the title is `Java 宠物店：订单完成1001`, the headers are `类别`, `产品#`, `数量`, `单价` and the unit price reads ¥1,500.00

#### Scenario: Chinese price with no thousands
ID: SWHJ9-R-3030.06
- **GIVEN** a completed order whose locale is zh_CN with a line item of unit price 25
- **WHEN** the order-completed notice is produced
- **THEN** the unit price reads ¥25.00, with the amount unchanged by any conversion

### Requirement: render the partial-shipment notice as an HTML (OPC-NOTIF-REQ-0005)
ID: SWHJ9-R-0744
Recovered from: OPC-NOTIF-REQ-0005
The system SHALL render the partial-shipment notice as an HTML page titled `Java Pet Store: Shipped Order <OrderId>`, reading "Thank you for placing an order with Java Pet Store 1.3.2", "This part of your order <OrderId> has been shipped", "The contents of this shipment are:" and a table with columns `Category`, `Product #`, `Quantity`, `Unit Price`, one row per line item showing category id, product id, quantity and unit price formatted `$#,##0.00`. It SHALL accept an invoice either without a namespace or in the `http://blueprints.j2ee.sun.com/TPAInvoice` namespace.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0744.01
- **GIVEN** the notification is generated for an order
- **WHEN** the notice is rendered for its locale
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Show the partial-shipment notice in Japanese and Chinese [SWHJ9-R-3031]
ID: SWHJ9-R-3031
Recovered from: OPC-NOTIF-REQ-0006
The system SHALL render the partial-shipment notice for an order whose locale is `ja_JP` with the title `Java ペット屋さん: 発送`, the column headers `カテゴリ`, `商品#`, `匹数`, `単価`, and each unit price written with the symbol ￥ before the amount, a comma as the thousands separator and no decimals (for example ￥1,500). The system SHALL render the partial-shipment notice for an order whose locale is `zh_CN` with the title `Java 宠物店：已发送定单<OrderId>`, the text `定单<OrderId>的部分商品已经运出`, the column headers `类别`, `产品#`, `数量`, `单价`, and each unit price written with the currency symbol ¥ (U+00A5) before the amount, a comma as the thousands separator and two decimals (for example ¥1,500.00). No currency conversion SHALL be applied to the amount.

#### Scenario: Japanese partial-shipment notice
ID: SWHJ9-R-3031.04
- **GIVEN** a partial shipment of an order whose locale is ja_JP with one line item of unit price 1500
- **WHEN** the partial-shipment notice is produced
- **THEN** the title is `Java ペット屋さん: 発送`, the headers are `カテゴリ`, `商品#`, `匹数`, `単価` and the unit price reads ￥1,500

#### Scenario: Chinese partial-shipment notice with yen price
ID: SWHJ9-R-3031.05
- **GIVEN** a partial shipment of order 1001 whose locale is zh_CN with one line item of unit price 1500
- **WHEN** the partial-shipment notice is produced
- **THEN** the title is `Java 宠物店：已发送定单1001`, the text `定单1001的部分商品已经运出` is shown, the headers are `类别`, `产品#`, `数量`, `单价` and the unit price reads ¥1,500.00

#### Scenario: Chinese partial-shipment price with small amount
ID: SWHJ9-R-3031.06
- **GIVEN** a partial shipment of an order whose locale is zh_CN with a line item of unit price 25
- **WHEN** the partial-shipment notice is produced
- **THEN** the unit price reads ¥25.00, with the amount unchanged by any conversion

### Requirement: send confirmation, approval or completed-order mail by (CONF-NOTIFICATIONS-REQ-0001)
ID: SWHJ9-R-0707
Recovered from: CONF-NOTIFICATIONS-REQ-0001
The system SHALL NOT send confirmation, approval or completed-order mail by default (`opc.mail.sendConfirmation=false`, `opc.mail.sendApproval=false`, `opc.mail.sendCompletedOrder=false`).

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0707.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Handle supplier invoice messages all or nothing [SWHJ9-R-2129]
ID: SWHJ9-R-2129
Recovered from: LDG-L0-11-001
The system SHALL handle each invoice message that arrives from the supplier on the invoice topic as one all-or-nothing unit: if handling completes, all its effects are kept; if handling fails, none of its effects are kept.

#### Scenario: Invoice handling completes
ID: SWHJ9-R-2129.02
- **GIVEN** an invoice message from the supplier arrives on the invoice topic
- **WHEN** the system handles the message and handling completes
- **THEN** all effects of handling the message are kept

#### Scenario: Invoice handling fails
ID: SWHJ9-R-2129.03
- **GIVEN** an invoice message from the supplier arrives on the invoice topic
- **WHEN** handling the message fails part way
- **THEN** none of the effects of handling that message are kept

### Requirement: Handle order approval messages all or nothing [SWHJ9-R-0709]
ID: SWHJ9-R-0709
Recovered from: LDG-L0-11-007
The system SHALL handle each order approval message that arrives on the order approval queue as one all-or-nothing unit: if handling completes, all its effects are kept; if handling fails, none of its effects are kept. The handler SHALL be described as the node that processes order approvals, and its description SHALL NOT say that it processes supplier invoices.

#### Scenario: Approval handling completes
ID: SWHJ9-R-0709.02
- **GIVEN** an order approval message is on the order approval queue
- **WHEN** the system handles the message and handling completes
- **THEN** all effects of handling the message are kept

#### Scenario: Approval handling fails
ID: SWHJ9-R-0709.03
- **GIVEN** an order approval message is on the order approval queue
- **WHEN** handling the message fails part way
- **THEN** none of the effects of handling that message are kept

#### Scenario: Handler description
ID: SWHJ9-R-0709.04
- **GIVEN** the order approval handler is deployed
- **WHEN** an operator reads its description
- **THEN** the description says it is the node that processes order approvals and does not mention supplier invoices

### Requirement: Handle completed order messages all or nothing [SWHJ9-R-3021]
ID: SWHJ9-R-3021
Recovered from: LDG-L0-11-012
The system SHALL handle each completed order message that arrives on the completed order queue as one all-or-nothing unit: if handling completes, all its effects are kept; if handling fails, none of its effects are kept.

#### Scenario: Completed order handling completes
ID: SWHJ9-R-3021.02
- **GIVEN** a completed order message is on the completed order queue
- **WHEN** the system handles the message and handling completes
- **THEN** all effects of handling the message are kept

#### Scenario: Completed order handling fails
ID: SWHJ9-R-3021.03
- **GIVEN** a completed order message is on the completed order queue
- **WHEN** handling the message fails part way
- **THEN** none of the effects of handling that message are kept

### Requirement: Send mail from the customer service address through the mail server [SWHJ9-R-2139]
ID: SWHJ9-R-2139
Recovered from: LDG-L0-14-001
The system SHALL send all mail from the sender address `customerservice@javapetstoredemo.com` through the mail server whose host name is `mymailserver` by default; the operator SHALL be able to change the host.

#### Scenario: Sender address
ID: SWHJ9-R-2139.02
- **GIVEN** a mail is sent
- **WHEN** the recipient looks at it
- **THEN** it comes from `customerservice@javapetstoredemo.com`

#### Scenario: Mail server
ID: SWHJ9-R-2139.03
- **GIVEN** no host setting has been changed
- **WHEN** a mail is sent
- **THEN** it is handed to the mail server `mymailserver`

### Requirement: Switch confirmation, approval and completed order mail on or off [SWHJ9-R-2156]
ID: SWHJ9-R-2156
Recovered from: LDG-L0-8-005
The system SHALL let the operator switch each of three kinds of mail on or off separately: confirmation mail, approval mail and completed order mail.

#### Scenario: Switch one kind on
ID: SWHJ9-R-2156.02
- **GIVEN** all three kinds are off
- **WHEN** the operator switches approval mail on
- **THEN** approval mail is sent and the other two kinds are still not sent

### Requirement: Send mail as HTML from the default sender [SWHJ9-R-0720]
ID: SWHJ9-R-0720
Recovered from: LDG-L1-8-001
The system SHALL send each mail from the default sender to the recipients given in the address (several addresses allowed, parsed leniently), with the given subject, the body as `text/html`, the header `X-Mailer` set to `JavaMailer`, and the sent date set to the time of sending. GIVEN a locale is supplied, THEN the body SHALL be sent as given, without localisation.

#### Scenario: Mail is sent
ID: SWHJ9-R-0720.02
- **GIVEN** an address, a subject and an HTML body
- **WHEN** the mail is sent
- **THEN** the recipient receives it from the default sender with that subject, an HTML body, header `X-Mailer` set to `JavaMailer` and the current date

#### Scenario: Locale does not change the body
ID: SWHJ9-R-0720.03
- **GIVEN** a body and a locale
- **WHEN** the mail is sent
- **THEN** the body is delivered exactly as given

### Requirement: Report a mail failure with a generic message and keep the cause [SWHJ9-R-0721]
ID: SWHJ9-R-0721
Recovered from: LDG-L1-8-002
The system SHALL, WHEN creating or sending mail fails for any reason, fail with the error message `Failure while sending mail`, keep the original cause attached to that error, and write the cause to the application log.

#### Scenario: Sending fails
ID: SWHJ9-R-0721.02
- **GIVEN** the mail server is unreachable
- **WHEN** mail is sent
- **THEN** the request fails with the message `Failure while sending mail`, the original cause is attached and the cause is written to the application log

### Requirement: 'The system SHALL use the mail subject (LDG-L4-1-012)
ID: SWHJ9-R-2186
Recovered from: LDG-L4-1-012
'The system SHALL use the mail subject prefix `Java Pet Store Order Shipped: ` followed by the order id.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2186.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Mail a confirmation for an invoice message [SWHJ9-R-0728]
ID: SWHJ9-R-0728
Recovered from: LDG-L4-1-015
The system SHALL, WHEN an invoice message arrives and sending confirmation mail is switched on, convert the invoice text into a mail and send it; otherwise the message is ignored. GIVEN an XML, transition, messaging, formatting or purchase-order lookup failure, THEN handling the message SHALL fail with an error carrying the cause, except that GIVEN the purchase order for the invoice cannot be found, THEN the system SHALL write the failure to the log and move the message aside after a limited number of delivery attempts, and SHALL NOT redeliver it indefinitely. GIVEN the incoming message is not a text message, THEN handling SHALL fail with the resulting error unchanged, not wrapped.

#### Scenario: Confirmation on
ID: SWHJ9-R-0728.02
- **GIVEN** sending confirmation mail is on and an invoice message for an existing order arrives
- **WHEN** the message is handled
- **THEN** a confirmation mail is sent

#### Scenario: Confirmation off
ID: SWHJ9-R-0728.03
- **GIVEN** sending confirmation mail is off
- **WHEN** an invoice message arrives
- **THEN** the message is consumed and no mail is sent

#### Scenario: Purchase order not found
ID: SWHJ9-R-0728.04
- **GIVEN** confirmation mail is on and the invoice refers to an order that does not exist
- **WHEN** the message is handled and delivery is attempted repeatedly
- **THEN** each failure is logged and after a limited number of attempts the message is moved aside and not redelivered

#### Scenario: Messaging failure
ID: SWHJ9-R-0728.05
- **GIVEN** sending the mail fails with a messaging error
- **WHEN** the message is handled
- **THEN** handling fails with an error carrying the cause

#### Scenario: Not a text message
ID: SWHJ9-R-0728.06
- **GIVEN** a message that is not text
- **WHEN** it is handled
- **THEN** handling fails with the resulting error, unwrapped

### Requirement: Use the purchase order's email and locale for the invoice mail [SWHJ9-R-0729]
ID: SWHJ9-R-0729
Recovered from: LDG-L4-1-016
The system SHALL take the order id from the invoice document and use the email address and locale of that purchase order for the mail. GIVEN the purchase order cannot be found, THEN the lookup failure SHALL make handling of the message fail and be treated as stated for invoice messages.

#### Scenario: Order found
ID: SWHJ9-R-0729.02
- **GIVEN** an invoice for order 1001 whose purchase order has email a@b.com and locale ja_JP
- **WHEN** the mail is built
- **THEN** the mail is addressed to a@b.com and formatted for ja_JP

#### Scenario: Order missing
ID: SWHJ9-R-0729.03
- **GIVEN** an invoice for an order that does not exist
- **WHEN** the mail is built
- **THEN** handling of the message fails as stated for a missing purchase order

### Requirement: Confirmation mail is off by default and drops invoice messages [SWHJ9-R-0730]
ID: SWHJ9-R-0730
Recovered from: LDG-L4-1-020
The system SHALL start with sending confirmation mail switched off. GIVEN it is switched off, THEN invoice messages SHALL be consumed and silently dropped and no mail SHALL be sent.

#### Scenario: Default off
ID: SWHJ9-R-0730.02
- **GIVEN** a fresh installation with no settings changed
- **WHEN** an invoice message arrives
- **THEN** the message is consumed and no mail is sent

### Requirement: Send the mail in each mailer message and log failures [SWHJ9-R-0731]
ID: SWHJ9-R-0731
Recovered from: LDG-L4-6-001
The system SHALL, WHEN a message arrives in the mailer queue, read it as text, parse it as an XML mail and send the mail to its address with its subject and content using the default locale. GIVEN sending the mail fails, THEN the system SHALL write a log entry with the recipient and the reason and still complete handling of the message normally.

#### Scenario: Mail sent
ID: SWHJ9-R-0731.02
- **GIVEN** a text message holding a valid XML mail
- **WHEN** the message arrives
- **THEN** the mail is sent to its address with its subject and content

#### Scenario: Sending fails
ID: SWHJ9-R-0731.03
- **GIVEN** a valid XML mail and a mail server that is not set up
- **WHEN** the message arrives
- **THEN** a log entry names the recipient and the reason and the message is consumed without error

### Requirement: 'The system SHALL start the mail subject (LDG-L5-1-007)
ID: SWHJ9-R-2192
Recovered from: LDG-L5-1-007
'The system SHALL start the mail subject with the prefix `Java Pet Store Order Status: ` followed by the order id.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2192.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Format order approval mail with the approval notice layout [SWHJ9-R-2193]
ID: SWHJ9-R-2193
Recovered from: LDG-L5-1-008
The system SHALL produce the content of an order approval mail by formatting the order approval document with the order approval notice layout, choosing the layout for the order's locale as the locale rules of the formatter state.

#### Scenario: Approval mail content formatted
ID: SWHJ9-R-2193.02
- **GIVEN** an order approval document for an order
- **WHEN** the approval mail content is created
- **THEN** the content is the order approval notice for that order

#### Scenario: Locale specific approval notice
ID: SWHJ9-R-2193.03
- **GIVEN** an order approval document for an order whose locale is `ja_JP`
- **WHEN** the approval mail content is created
- **THEN** the content is the Japanese order approval notice

### Requirement: Send approval mail when an order approval message arrives [SWHJ9-R-0733]
ID: SWHJ9-R-0733
Recovered from: LDG-L5-1-010
The system SHALL, WHEN a message arrives, read it as text and, only if sending approval mail is switched on, build the mail from it and then send it. GIVEN the message is not a text message, THEN handling SHALL fail with the resulting error unchanged. GIVEN an XML, transition, messaging, formatting or lookup error, other than the purchase order of one changed order not being found, THEN handling SHALL fail with an error carrying the cause. GIVEN the purchase order of one changed order cannot be found, THEN that order SHALL be logged and skipped and the mails for the remaining orders SHALL still be sent. GIVEN the switch is off, THEN the message SHALL be consumed and silently dropped, with no order updates and no mails.

#### Scenario: Approval mail switch on
ID: SWHJ9-R-0733.08
- **GIVEN** Sending approval mail is switched on
- **WHEN** A text message with an order approval document arrives
- **THEN** The mail is built from the message and then sent

#### Scenario: Approval mail switch off
ID: SWHJ9-R-0733.09
- **GIVEN** Sending approval mail is switched off
- **WHEN** A text message with an order approval document arrives
- **THEN** The message is consumed and silently dropped, no mail is sent and no order is updated

#### Scenario: Approval switch is separate from confirmation mail
ID: SWHJ9-R-0733.10
- **GIVEN** Sending confirmation mail is on and sending approval mail is off
- **WHEN** An order approval message arrives
- **THEN** The message is consumed and dropped and no approval mail is sent

#### Scenario: Message is not text
ID: SWHJ9-R-0733.11
- **GIVEN** Sending approval mail is on and a message that is not a text message
- **WHEN** It arrives
- **THEN** Handling fails with the resulting error unchanged

#### Scenario: Mail cannot be formatted
ID: SWHJ9-R-0733.12
- **GIVEN** Sending approval mail is on and the mail content cannot be formatted
- **WHEN** A text message arrives
- **THEN** Handling fails with an error carrying the cause

#### Scenario: Purchase order of one changed order is missing
ID: SWHJ9-R-0733.07
- **GIVEN** Sending approval mail is on and an approval document has two changed orders, one without a purchase order
- **WHEN** The message is handled
- **THEN** The missing order is logged and skipped, the other order's mail is sent, and handling does not fail

### Requirement: Mail every customer whose order status changed [SWHJ9-R-0734]
ID: SWHJ9-R-0734
Recovered from: LDG-L5-1-011
The system SHALL, for each changed order in an order approval document, build a mail from the customer's email, the subject `Java Pet Store Order Status: ` followed by the order id, and the status message, after reading the document with validation as governed by the configured XML validation setting and entity catalog location. GIVEN the purchase order of one changed order cannot be found, THEN the system SHALL log that order, skip it and still send the mails for the remaining orders. Mails SHALL be handed over for sending after all orders have been processed.

#### Scenario: All orders found
ID: SWHJ9-R-0734.02
- **GIVEN** an approval document with three changed orders that all exist
- **WHEN** it is processed
- **THEN** three mails with subject `Java Pet Store Order Status: ` plus each order id are sent to each customer's email

#### Scenario: One order missing
ID: SWHJ9-R-0734.03
- **GIVEN** an approval document with three changed orders, one of which does not exist
- **WHEN** it is processed
- **THEN** the missing order is logged and the two other mails are sent

#### Scenario: Invalid document
ID: SWHJ9-R-0734.04
- **GIVEN** a document that fails validation
- **WHEN** it is processed
- **THEN** processing fails with an error carrying the cause and no mails are sent

### Requirement: 'The system SHALL set the subject of (LDG-L7-2-001)
ID: SWHJ9-R-2198
Recovered from: LDG-L7-2-001
'The system SHALL set the subject of the completed order mail to `Java Pet Store Order COMPLETED: ` followed by the order id.'

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2198.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Mail the customer when an order is completed [SWHJ9-R-0736]
ID: SWHJ9-R-0736
Recovered from: LDG-L7-2-004
The system SHALL, WHEN a message holding an order id arrives and sending completed order mail is switched on, build the completed order mail for that order and send it. GIVEN the switch is off, THEN the message SHALL be consumed, no mail built or sent and no error raised. GIVEN an XML document, transition, messaging, formatting or lookup failure, THEN handling SHALL fail with an error carrying the cause, and a formatting failure SHALL also be written to the error output. GIVEN the message is not a text message, THEN handling SHALL fail with the resulting error unchanged.

#### Scenario: Switch on
ID: SWHJ9-R-0736.02
- **GIVEN** completed order mail is on
- **WHEN** a message with order id 1001 arrives
- **THEN** the mail for order 1001 is built and sent

#### Scenario: Switch off
ID: SWHJ9-R-0736.03
- **GIVEN** completed order mail is off
- **WHEN** a message arrives
- **THEN** it is consumed, no mail is sent and no error is raised

#### Scenario: Formatting failure
ID: SWHJ9-R-0736.04
- **GIVEN** the style sheet cannot be applied
- **WHEN** a message arrives with the switch on
- **THEN** handling fails with an error carrying the cause and the failure is written to the error output

#### Scenario: Not a text message
ID: SWHJ9-R-0736.05
- **GIVEN** a message that is not text
- **WHEN** it arrives
- **THEN** handling fails with the resulting error unwrapped

### Requirement: Build the completed order mail [SWHJ9-R-0737]
ID: SWHJ9-R-0737
Recovered from: LDG-L7-2-005
The system SHALL find the purchase order by the received id, format its content for the order's locale with the completed order style sheet, and build a mail addressed to the order's email with the subject `Java Pet Store Order COMPLETED: ` followed by the order id. GIVEN the order does not exist, THEN the system SHALL fail with a not-found failure for the order.

#### Scenario: Order exists
ID: SWHJ9-R-0737.02
- **GIVEN** order 1001 exists with email a@b.com and locale en_US
- **WHEN** its completed mail is built
- **THEN** the mail is addressed to a@b.com, has the subject `Java Pet Store Order COMPLETED: 1001` and a body formatted for en_US

#### Scenario: Order missing
ID: SWHJ9-R-0737.03
- **GIVEN** no order with the received id
- **WHEN** its completed mail is built
- **THEN** a not-found failure is raised
