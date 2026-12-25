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

### Requirement: Show the order-completed notice in Japanese and Chinese [SWHJ9-R-3030]
ID: SWHJ9-R-3030
Recovered from: OPC-NOTIF-REQ-0004
The system SHALL render the order-completed notice for `ja_JP` with the title `Java ペット屋さん: 注文完了 <OrderId>`, the headers `カテゴリ`, `商品#`, `品数` and `単価`, and the unit price formatted `￥#,##0`. For `zh_CN` it SHALL render the title `Java 宠物店：订单完成<OrderId>` and the headers `类别`, `产品#`, `数量` and `单价`, and SHALL format the unit price with the currency symbol agreed for the Chinese market and two decimals.

#### Scenario: Japanese completed notice
ID: SWHJ9-R-3030.02
- **GIVEN** a completed order whose locale is `ja_JP` and a unit price of 1500
- **WHEN** the notice is rendered
- **THEN** the title and headers are the Japanese ones and the price is shown as `￥1,500`

#### Scenario: Chinese completed notice
ID: SWHJ9-R-3030.03
- **GIVEN** a completed order whose locale is `zh_CN` and a unit price of 1500
- **WHEN** the notice is rendered
- **THEN** the title and headers are the Chinese ones and the price shows the agreed currency symbol for the Chinese market with two decimals, 1,500.00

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
The system SHALL render the partial-shipment notice for `ja_JP` with the title `Java ペット屋さん: 発送`, the headers `カテゴリ`, `商品#`, `匹数` and `単価`, and the unit price formatted `￥#,##0`. For `zh_CN` it SHALL render the title `Java 宠物店：已发送定单<OrderId>`, the sentence "定单<OrderId>的部分商品已经运出" and the headers `类别`, `产品#`, `数量` and `单价`, and SHALL format the unit price with the currency symbol agreed for the Chinese market and two decimals.

#### Scenario: Japanese partial shipment notice
ID: SWHJ9-R-3031.02
- **GIVEN** a partial shipment whose locale is `ja_JP` and a unit price of 1500
- **WHEN** the notice is rendered
- **THEN** the title and headers are the Japanese ones and the price is shown as `￥1,500`

#### Scenario: Chinese partial shipment notice
ID: SWHJ9-R-3031.03
- **GIVEN** a partial shipment whose locale is `zh_CN` and a unit price of 1500
- **WHEN** the notice is rendered
- **THEN** the title, sentence and headers are the Chinese ones and the price shows the agreed currency symbol for the Chinese market with two decimals, 1,500.00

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

### Requirement: Operator switch for invoice document validation [SWHJ9-R-3017]
ID: SWHJ9-R-3017
Recovered from: LDG-L0-11-003
The system SHALL let the operator switch the validation of incoming invoice documents on or off.

#### Scenario: Validation switched on
ID: SWHJ9-R-3017.02
- **GIVEN** invoice validation is switched on and an invoice document that breaks its definition arrives
- **WHEN** the invoice is read
- **THEN** reading fails with an XML document error

#### Scenario: Validation switched off
ID: SWHJ9-R-3017.03
- **GIVEN** invoice validation is switched off and an invoice document that breaks its definition arrives
- **WHEN** the invoice is read
- **THEN** the document is read without a validation error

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

### Requirement: Receive invoice messages for invoice mail [SWHJ9-R-2135]
ID: SWHJ9-R-2135
Recovered from: LDG-L0-13-006
The system SHALL receive each invoice message that the supplier publishes on the invoice topic, and SHALL hand it to invoice mail handling so that invoice mail can be sent. It SHALL use the mail queue as the place where the resulting mail is queued for sending, and SHALL read the invoice's order data using the configured entity catalog location.

#### Scenario: Invoice message is received
ID: SWHJ9-R-2135.02
- **GIVEN** the supplier publishes an invoice message on the invoice topic
- **WHEN** the message is delivered
- **THEN** the system receives it and handles it as invoice mail input, queuing the resulting mail on the mail queue when sending confirmation mail is switched on

#### Scenario: No message published
ID: SWHJ9-R-2135.03
- **GIVEN** no invoice message has been published
- **WHEN** time passes
- **THEN** no invoice mail is built and nothing is queued on the mail queue

### Requirement: Receive order approval messages for approval mail [SWHJ9-R-2136]
ID: SWHJ9-R-2136
Recovered from: LDG-L0-13-007
The system SHALL receive each order approval message placed on the order approval queue, and SHALL hand it to order approval mail handling so that order status mail can be sent. It SHALL use the mail queue as the place where the resulting mail is queued for sending, and SHALL read the order data using the configured entity catalog location.

#### Scenario: Order approval message is received
ID: SWHJ9-R-2136.02
- **GIVEN** an order approval message is placed on the order approval queue
- **WHEN** the message is delivered
- **THEN** the system receives it and handles it as order approval mail input, queuing the resulting mail on the mail queue

#### Scenario: Empty approval queue
ID: SWHJ9-R-2136.03
- **GIVEN** no message is on the order approval queue
- **WHEN** time passes
- **THEN** no approval mail is built and nothing is queued on the mail queue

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

### Requirement: Send a message to the asynchronous sender queue on behalf of the caller [SWHJ9-R-0715]
ID: SWHJ9-R-0715
Recovered from: LDG-L0-59-004
The system SHALL let other parts of the application ask it to send a text message to the asynchronous sender queue, acting under the identity of the caller and as part of the caller's transaction. It SHALL NOT be reachable from outside the application.

#### Scenario: Internal caller sends a message
ID: SWHJ9-R-0715.02
- **GIVEN** a part of the application is acting for an identified user
- **WHEN** it asks for a text message to be sent to the asynchronous sender queue
- **THEN** the message is sent under that user's identity

#### Scenario: External caller is refused
ID: SWHJ9-R-0715.03
- **GIVEN** a caller outside the application
- **WHEN** it tries to ask for a message to be sent
- **THEN** the request is refused

### Requirement: Create mail content from text with a mime type [SWHJ9-R-0716]
ID: SWHJ9-R-0716
Recovered from: LDG-L0-73-001
The system SHALL, WHEN mail content is created from a string and a mime type, store the string as bytes encoded in `UTF-8` and keep the given mime type. IF the string cannot be encoded, the system SHALL report an encoding error immediately when the content is created, and the error SHALL name the cause.

#### Scenario: Text is stored as UTF-8
ID: SWHJ9-R-0716.02
- **GIVEN** the string "héllo" and the mime type text/html
- **WHEN** mail content is created
- **THEN** reading the content gives the UTF-8 bytes of "héllo" and the type is text/html

#### Scenario: Content that cannot be encoded
ID: SWHJ9-R-0716.03
- **GIVEN** a string that cannot be encoded
- **WHEN** mail content is created
- **THEN** an encoding error naming the cause is reported at once and no content is created

### Requirement: Read the bytes of mail content [SWHJ9-R-2147]
ID: SWHJ9-R-2147
Recovered from: LDG-L0-73-002
The system SHALL, WHEN the bytes of a piece of mail content are requested, return a stream over the bytes of the content. Because content that cannot be encoded is rejected when it is created, no content without bytes exists.

#### Scenario: Read content
ID: SWHJ9-R-2147.02
- **GIVEN** mail content created from the text "hello"
- **WHEN** its bytes are read
- **THEN** the stream gives the bytes of "hello"

#### Scenario: Content that cannot be encoded
ID: SWHJ9-R-2147.03
- **GIVEN** text that cannot be encoded
- **WHEN** mail content is created
- **THEN** an encoding error naming the cause is reported at once, so there is nothing to read

### Requirement: Handle each mailer message all or nothing [SWHJ9-R-2155]
ID: SWHJ9-R-2155
Recovered from: LDG-L0-73-011
The system SHALL handle each message received by the mailer as one all-or-nothing unit: if handling completes, all its effects are kept; if it fails, none of them are kept.

#### Scenario: Mailer message handled
ID: SWHJ9-R-2155.02
- **GIVEN** a message is waiting for the mailer
- **WHEN** handling completes
- **THEN** all effects of handling are kept

#### Scenario: Mailer message fails
ID: SWHJ9-R-2155.03
- **GIVEN** a message is waiting for the mailer
- **WHEN** handling fails halfway
- **THEN** none of its effects are kept

### Requirement: Report the mime type of mail content [SWHJ9-R-0717]
ID: SWHJ9-R-0717
Recovered from: LDG-L0-73-017
The system SHALL report, as the content type of a piece of mail content, exactly the mime type given when the content was created.

#### Scenario: Content type equals given type
ID: SWHJ9-R-0717.02
- **GIVEN** mail content created with the mime type text/html
- **WHEN** its content type is asked for
- **THEN** text/html is returned unchanged

### Requirement: Switch confirmation, approval and completed order mail on or off [SWHJ9-R-2156]
ID: SWHJ9-R-2156
Recovered from: LDG-L0-8-005
The system SHALL let the operator switch each of three kinds of mail on or off separately: confirmation mail, approval mail and completed order mail.

#### Scenario: Switch one kind on
ID: SWHJ9-R-2156.02
- **GIVEN** all three kinds are off
- **WHEN** the operator switches approval mail on
- **THEN** approval mail is sent and the other two kinds are still not sent

### Requirement: Fail clearly when the mail formatter cannot be set up [SWHJ9-R-0718]
ID: SWHJ9-R-0718
Recovered from: LDG-L1-5-004
The system SHALL, WHEN a mail content formatter is created for a style sheet and the transformation facility cannot be initialised, fail the creation with a formatter error that carries the underlying cause and has no message text of its own.

#### Scenario: Formatter set up succeeds
ID: SWHJ9-R-0718.02
- **GIVEN** a style sheet location
- **WHEN** a mail content formatter is created and the transformation facility is available
- **THEN** the formatter is created and ready to format

#### Scenario: Transformation facility unavailable
ID: SWHJ9-R-0718.03
- **GIVEN** a style sheet location and a transformation facility that cannot be initialised
- **WHEN** a mail content formatter is created
- **THEN** creation fails with a formatter error that carries the cause and has no message text of its own

### Requirement: Use the style sheet for the recipient's locale [SWHJ9-R-0719]
ID: SWHJ9-R-0719
Recovered from: LDG-L1-5-005
The system SHALL, WHEN formatting for a locale, use a compiled style sheet for that locale, loading and compiling it the first time that locale is used and reusing it afterwards; no locale at all is a valid locale. GIVEN no style sheet exists for the locale, THEN the system SHALL fail with a formatter error with the message `No style sheet found for locale: ` followed by the locale. GIVEN the style sheet cannot be compiled, THEN the system SHALL fail with a formatter error that carries the cause.

#### Scenario: Style sheet found
ID: SWHJ9-R-0719.02
- **GIVEN** a style sheet exists for the locale ja_JP
- **WHEN** content is formatted for ja_JP
- **THEN** the content is formatted with that style sheet

#### Scenario: No locale given
ID: SWHJ9-R-0719.03
- **GIVEN** no locale is supplied
- **WHEN** content is formatted
- **THEN** the style sheet for no locale is used

#### Scenario: Style sheet missing
ID: SWHJ9-R-0719.04
- **GIVEN** no style sheet exists for the locale
- **WHEN** content is formatted for it
- **THEN** a formatter error with the message `No style sheet found for locale: ` followed by the locale is raised

#### Scenario: Style sheet does not compile
ID: SWHJ9-R-0719.05
- **GIVEN** a style sheet for the locale that is invalid
- **WHEN** content is formatted for it
- **THEN** a formatter error carrying the cause is raised

### Requirement: Pick the style sheet variant for a locale [SWHJ9-R-2163]
ID: SWHJ9-R-2163
Recovered from: LDG-L1-5-006
The system SHALL, GIVEN a locale, use the style sheet whose name is the base name with `_` and the locale inserted before the last `.` of the name, or appended to the name if it has no `.`. GIVEN no locale, THEN the system SHALL use the base name unchanged.

#### Scenario: Name with extension
ID: SWHJ9-R-2163.02
- **GIVEN** base name OrderApproval.xsl and locale ja_JP
- **WHEN** the style sheet is chosen
- **THEN** OrderApproval_ja_JP.xsl is used

#### Scenario: Name without extension
ID: SWHJ9-R-2163.03
- **GIVEN** base name OrderApproval and locale ja_JP
- **WHEN** the style sheet is chosen
- **THEN** OrderApproval_ja_JP is used

#### Scenario: No locale
ID: SWHJ9-R-2163.04
- **GIVEN** base name OrderApproval.xsl and no locale
- **WHEN** the style sheet is chosen
- **THEN** OrderApproval.xsl is used

### Requirement: Format again when the locale changes [SWHJ9-R-2164]
ID: SWHJ9-R-2164
Recovered from: LDG-L1-5-007
The system SHALL, WHEN the locale is set to a locale different from the one used for the already formatted result, discard that result so that the next document request is formatted for the new locale.

#### Scenario: Locale changed
ID: SWHJ9-R-2164.02
- **GIVEN** a document already formatted for en_US
- **WHEN** the locale is set to ja_JP and the document is requested
- **THEN** the document is formatted again and is in ja_JP

#### Scenario: Same locale
ID: SWHJ9-R-2164.03
- **GIVEN** a document already formatted for en_US
- **WHEN** the locale is set to en_US and the document is requested
- **THEN** the earlier result is returned

### Requirement: Provide the formatted document as a stream [SWHJ9-R-2166]
ID: SWHJ9-R-2166
Recovered from: LDG-L1-5-009
The system SHALL, WHEN the document is requested, format it once if no formatted result exists and return the result as a stream. GIVEN formatting fails, THEN the system SHALL fail with an XML document error that carries the failure. Setting a locale different from the one used for the formatted result SHALL discard that result, so the next request is formatted for the new locale.

#### Scenario: Formatted once
ID: SWHJ9-R-2166.02
- **GIVEN** a document and a locale
- **WHEN** the document is requested twice
- **THEN** it is formatted once and both requests return the same result

#### Scenario: Locale changed
ID: SWHJ9-R-2166.03
- **GIVEN** a document formatted for en_US
- **WHEN** the locale is set to ja_JP and the document is requested
- **THEN** it is formatted again for ja_JP

#### Scenario: Formatting fails
ID: SWHJ9-R-2166.04
- **GIVEN** a document that cannot be formatted
- **WHEN** it is requested
- **THEN** an XML document error carrying the failure is raised

### Requirement: Provide the formatted document as text [SWHJ9-R-2167]
ID: SWHJ9-R-2167
Recovered from: LDG-L1-5-010
The system SHALL, WHEN the document is requested as text, format it once if no formatted result exists and return the text. GIVEN formatting fails, THEN the system SHALL fail with an XML document error that carries the failure.

#### Scenario: Text returned
ID: SWHJ9-R-2167.02
- **GIVEN** a document
- **WHEN** it is requested as text twice
- **THEN** it is formatted once and the same text is returned both times

#### Scenario: Formatting fails
ID: SWHJ9-R-2167.03
- **GIVEN** a document that cannot be formatted
- **WHEN** it is requested as text
- **THEN** an XML document error carrying the failure is raised

### Requirement: Format a document and report formatting failures [SWHJ9-R-3027]
ID: SWHJ9-R-3027
Recovered from: LDG-L1-5-011
The system SHALL, when formatting a document, apply the style sheet to the document without any earlier parameters and return the result as text in the encoding the style sheet declares for its output. IF anything fails, THEN it SHALL fail with a formatter error that carries the cause. IF the document or the document text is requested before any document was set, THEN formatting SHALL fail and the failure SHALL be reported as an XML document error that carries the formatter error.

#### Scenario: Formatted text in declared encoding
ID: SWHJ9-R-3027.02
- **GIVEN** a document and a style sheet that declares an output encoding
- **WHEN** the document is formatted
- **THEN** the text returned is the result decoded using that output encoding

#### Scenario: Formatting failure
ID: SWHJ9-R-3027.03
- **GIVEN** a document the style sheet cannot transform
- **WHEN** the document is formatted
- **THEN** formatting fails with a formatter error carrying the cause

#### Scenario: No document set
ID: SWHJ9-R-3027.04
- **GIVEN** no document was set
- **WHEN** the document text is requested
- **THEN** the request fails with an XML document error whose cause is a formatter error

#### Scenario: No document set for document request
ID: SWHJ9-R-3027.05
- **GIVEN** no document was set
- **WHEN** the document is requested as a stream
- **THEN** the request fails with an XML document error whose cause is a formatter error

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

### Requirement: Send the completed order mail to the mailer [SWHJ9-R-2169]
ID: SWHJ9-R-2169
Recovered from: LDG-L2-2-017
The system SHALL send the XML mail message to the mailer queue WHEN it is not empty, and SHALL send nothing when it is empty. GIVEN sending fails, THEN the system SHALL fail with a transition failure carrying the cause.

#### Scenario: Message sent
ID: SWHJ9-R-2169.02
- **GIVEN** a completed order mail message
- **WHEN** the transition runs
- **THEN** the message is placed on the mailer queue

#### Scenario: Empty message
ID: SWHJ9-R-2169.03
- **GIVEN** no mail message
- **WHEN** the transition runs
- **THEN** nothing is sent

#### Scenario: Sending fails
ID: SWHJ9-R-2169.04
- **GIVEN** the messaging service rejects the send
- **WHEN** the transition runs
- **THEN** a transition failure carrying the cause is raised

### Requirement: Set up sending of invoice mail [SWHJ9-R-2170]
ID: SWHJ9-R-2170
Recovered from: LDG-L2-3-001
The system SHALL, WHEN the invoice mail transition is set up, obtain what it needs to place messages on the mail sender queue. GIVEN that cannot be obtained, THEN setup SHALL fail with a transition failure carrying the original cause.

#### Scenario: Setup succeeds
ID: SWHJ9-R-2170.02
- **GIVEN** the mail sender queue is available
- **WHEN** the invoice mail transition is set up
- **THEN** it is ready to send mail messages

#### Scenario: Setup fails
ID: SWHJ9-R-2170.03
- **GIVEN** the mail sender queue cannot be found
- **WHEN** the invoice mail transition is set up
- **THEN** setup fails with a transition failure carrying the original cause

### Requirement: Send the invoice mail message to the mail sender queue [SWHJ9-R-2171]
ID: SWHJ9-R-2171
Recovered from: LDG-L2-3-002
The system SHALL send the transition's XML message to the mail sender queue when it is not empty, and SHALL send nothing when it is empty. GIVEN sending fails with a messaging error, THEN the system SHALL fail with a transition failure carrying the cause.

#### Scenario: Message sent
ID: SWHJ9-R-2171.02
- **GIVEN** an XML mail message
- **WHEN** the transition runs
- **THEN** it is placed on the mail sender queue

#### Scenario: Empty message
ID: SWHJ9-R-2171.03
- **GIVEN** no XML message
- **WHEN** the transition runs
- **THEN** nothing is sent

#### Scenario: Messaging error
ID: SWHJ9-R-2171.04
- **GIVEN** the send is rejected
- **WHEN** the transition runs
- **THEN** a transition failure carrying the cause is raised

### Requirement: Fail order approval mail setup when the mail queue is unavailable [SWHJ9-R-2172]
ID: SWHJ9-R-2172
Recovered from: LDG-L2-3-003
The system SHALL, when it sets up the sending of order approval mail, obtain what it needs to place messages on the mail queue. IF that cannot be obtained, THEN setup SHALL fail with a transition failure that carries the original cause.

#### Scenario: Setup succeeds
ID: SWHJ9-R-2172.02
- **GIVEN** the mail queue is available
- **WHEN** order approval mail sending is set up
- **THEN** setup completes and messages can be placed on the mail queue

#### Scenario: Setup fails on unavailable queue
ID: SWHJ9-R-2172.03
- **GIVEN** the mail queue cannot be obtained
- **WHEN** order approval mail sending is set up
- **THEN** setup fails with a transition failure whose cause is the original error

### Requirement: Send each message of a batch to the mail sender [SWHJ9-R-0722]
ID: SWHJ9-R-0722
Recovered from: LDG-L2-3-004
The system SHALL send each XML message of a batch to the mail sender queue in the order of the batch, one message per entry. A missing batch SHALL be treated as an empty batch and nothing is sent. An empty entry SHALL be skipped and not sent. GIVEN sending fails, THEN the system SHALL fail with a transition failure carrying the cause and SHALL NOT send the remaining entries.

#### Scenario: Batch sent in order
ID: SWHJ9-R-0722.02
- **GIVEN** a batch of three XML messages
- **WHEN** the transition runs
- **THEN** three messages are sent to the mail sender queue in the batch order

#### Scenario: Missing batch
ID: SWHJ9-R-0722.03
- **GIVEN** no batch is supplied
- **WHEN** the transition runs
- **THEN** nothing is sent and no error is raised

#### Scenario: Empty entry skipped
ID: SWHJ9-R-0722.04
- **GIVEN** a batch whose second entry is empty
- **WHEN** the transition runs
- **THEN** the other entries are sent in order and the empty one is not sent

#### Scenario: Sending fails
ID: SWHJ9-R-0722.05
- **GIVEN** a batch of three messages and the second send fails
- **WHEN** the transition runs
- **THEN** a transition failure carrying the cause is raised and the third message is not sent

### Requirement: Send the order approval XML as one mail message [SWHJ9-R-0723]
ID: SWHJ9-R-0723
Recovered from: LDG-L2-3-007
The system SHALL send the XML order approval text as a single message to the mail queue. GIVEN a messaging error occurs while sending, THEN the error SHALL reach the caller unchanged.

#### Scenario: Single message sent
ID: SWHJ9-R-0723.02
- **GIVEN** an order approval XML text
- **WHEN** it is sent
- **THEN** exactly one message with that text is placed on the mail queue

#### Scenario: Messaging error
ID: SWHJ9-R-0723.03
- **GIVEN** the messaging service rejects the send
- **WHEN** the text is sent
- **THEN** the caller receives the same messaging error, not a wrapped one

### Requirement: Fail the asynchronous sender when its queue is unavailable [SWHJ9-R-2175]
ID: SWHJ9-R-2175
Recovered from: LDG-L2-5-001
The system SHALL make the asynchronous message sender available only when it has obtained the queue connection facility and the asynchronous sender queue. IF either cannot be obtained, THEN the sender SHALL NOT become available and the failure SHALL be reported as an error that carries the original cause.

#### Scenario: Sender available
ID: SWHJ9-R-2175.02
- **GIVEN** the connection facility and the sender queue can be obtained
- **WHEN** the sender is made available
- **THEN** later requests to send a message use that queue

#### Scenario: Sender unavailable
ID: SWHJ9-R-2175.03
- **GIVEN** looking up the queue or the connection facility fails
- **WHEN** the sender is made available
- **THEN** it fails with an error carrying the original cause

### Requirement: Send a text message to the asynchronous queue [SWHJ9-R-3028]
ID: SWHJ9-R-3028
Recovered from: LDG-L2-5-002
The system SHALL, when asked to send a text message, place that text as a message on the queue, as part of the caller's transaction. It SHALL NOT commit anything itself, so the message is delivered only if the caller's transaction completes, and it may not be delivered otherwise. The system SHALL accept any text without validation, including a null or empty message. GIVEN any failure occurs while sending, including a failure when setting the text, THEN the system SHALL write the failure with its stack trace to the error output and fail with an error that carries the cause and has the message `askMDBToSendAMessage: Error!`. After every send attempt, whether it succeeded or failed, the system SHALL release the connection to the queue if one was obtained, and SHALL ignore any failure while releasing it.

#### Scenario: Send a text message
ID: SWHJ9-R-3028.02
- **GIVEN** the caller is in a transaction
- **WHEN** the caller asks the system to send a text message
- **THEN** the message is placed on the queue and is delivered once the caller's transaction completes

#### Scenario: Send a null or empty message
ID: SWHJ9-R-3028.03
- **GIVEN** the caller is in a transaction
- **WHEN** the caller asks to send a null message or an empty message
- **THEN** the request is accepted without validation and sent

#### Scenario: Sending fails
ID: SWHJ9-R-3028.04
- **GIVEN** the queue cannot take the message
- **WHEN** the caller asks to send a text message
- **THEN** the stack trace is written to the error output and the caller gets an error with the message `askMDBToSendAMessage: Error!` that carries the cause

#### Scenario: Caller transaction does not complete
ID: SWHJ9-R-3028.05
- **GIVEN** the caller is in a transaction that is rolled back
- **WHEN** the caller has asked to send a text message
- **THEN** the message is not delivered

#### Scenario: Release failure ignored
ID: SWHJ9-R-3028.06
- **GIVEN** releasing the connection to the queue fails after a successful send
- **WHEN** the send attempt ends
- **THEN** the failure is ignored and the caller sees no error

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

### Requirement: Validate mail XML by default [SWHJ9-R-2178]
ID: SWHJ9-R-2178
Recovered from: LDG-L3-7-003
The system SHALL, when it reads a mail from XML text and the caller does not say otherwise, validate the XML against the mail document definition.

#### Scenario: Invalid mail rejected by default
ID: SWHJ9-R-2178.02
- **GIVEN** mail XML text that does not follow the mail document definition
- **WHEN** it is read without saying whether to validate
- **THEN** reading fails with an XML document error

#### Scenario: Valid mail accepted by default
ID: SWHJ9-R-2178.03
- **GIVEN** mail XML text that follows the mail document definition
- **WHEN** it is read without saying whether to validate
- **THEN** the mail is returned

### Requirement: name the mail XML elements Mail, Address (LDG-L3-7-004)
ID: SWHJ9-R-2179
Recovered from: LDG-L3-7-004
The system SHALL name the mail XML elements `Mail`, `Address`, `Subject` and `Content`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2179.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: A mail holds its address, subject and content [SWHJ9-R-2180]
ID: SWHJ9-R-2180
Recovered from: LDG-L3-7-005
The system SHALL create a mail from an address, a subject and a content, and SHALL return exactly those three values when they are read back from that mail.

#### Scenario: Values read back unchanged
ID: SWHJ9-R-2180.02
- **GIVEN** a mail created with address `a@b.com`, subject `Hello` and content `Body`
- **WHEN** its address, subject and content are read
- **THEN** they are `a@b.com`, `Hello` and `Body`

### Requirement: WHEN the entity catalog URL is not (LDG-L3-7-007)
ID: SWHJ9-R-2182
Recovered from: LDG-L3-7-007
WHEN the entity catalog URL is not null THEN the system SHALL serialize using the public id and the catalog URL; otherwise it SHALL use the public id and the default system id with the default encoding.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2182.01
- **GIVEN** the notifications capability is in operation
- **WHEN** the situation described by the requirement occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Produce the XML text of a document or fail with a document error [SWHJ9-R-0725]
ID: SWHJ9-R-0725
Recovered from: LDG-L3-7-008
The system SHALL, WHEN a document is turned into XML text, return the XML text; if anything goes wrong while doing so, it SHALL fail with an XML document error that carries the original cause.

#### Scenario: Document turned into text
ID: SWHJ9-R-0725.02
- **GIVEN** a valid document
- **WHEN** it is turned into XML text
- **THEN** the XML text of the document is returned

#### Scenario: Serialisation fails
ID: SWHJ9-R-0725.03
- **GIVEN** a document that cannot be serialised
- **WHEN** it is turned into XML text
- **THEN** an XML document error carrying the original cause is raised

### Requirement: Read a mail from XML text with defaults [SWHJ9-R-2183]
ID: SWHJ9-R-2183
Recovered from: LDG-L3-7-009
The system SHALL, when asked to read a mail from XML text without a catalog location, validate the text (validation on by default), check it against the mail document definition identified by its public id, and return a mail built from the root element's address, subject and content.

#### Scenario: Read a valid mail
ID: SWHJ9-R-2183.02
- **GIVEN** XML text with a Mail root holding Address, Subject and Content
- **WHEN** it is read with no catalog location and no validation choice
- **THEN** a mail with that address, subject and content is returned

#### Scenario: Reject a mail with the wrong root
ID: SWHJ9-R-2183.03
- **GIVEN** XML text whose root element is not Mail
- **WHEN** it is read
- **THEN** reading fails with an XML document error

### Requirement: Report a failure reading mail XML text [SWHJ9-R-3029]
ID: SWHJ9-R-3029
Recovered from: LDG-L3-7-010
The system SHALL, when reading a mail from XML text fails with an XML document error, write the message of the root cause to the error output and fail with a new XML document error that carries the original error. Any other kind of failure SHALL NOT be changed by this step.

#### Scenario: XML document error rethrown
ID: SWHJ9-R-3029.02
- **GIVEN** mail XML text that cannot be read as a mail
- **WHEN** it is read
- **THEN** the root cause message is written to the error output and the read fails with an XML document error carrying the original error

#### Scenario: Other failures untouched
ID: SWHJ9-R-3029.03
- **GIVEN** a failure of another kind occurs while reading
- **WHEN** it is read
- **THEN** that failure is reported as it is, not as an XML document error

### Requirement: Turn a mail into an XML document [SWHJ9-R-2184]
ID: SWHJ9-R-2184
Recovered from: LDG-L3-7-011
The system SHALL turn a mail into a new XML document whose root element is `Mail`, holding the mail's address, subject and content.

#### Scenario: Mail becomes a document
ID: SWHJ9-R-2184.02
- **GIVEN** a mail with an address, a subject and a content
- **WHEN** it is turned into an XML document
- **THEN** the document has a root element Mail with the Address, Subject and Content elements

### Requirement: WHEN the node is an element named (LDG-L3-7-013)
ID: SWHJ9-R-2185
Recovered from: LDG-L3-7-013
WHEN the node is an element named `Mail` THEN the system SHALL read the `Address`, `Subject` and `Content` children in that order as required content; otherwise it SHALL throw an XML document exception `Mail element expected.`

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2185.01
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

### Requirement: Start invoice mail handling [SWHJ9-R-2188]
ID: SWHJ9-R-2188
Recovered from: LDG-L4-1-014
The system SHALL, when invoice mail handling is started, read the setting that says whether confirmation mail is sent, read the entity catalog location, the invoice validation setting and the schema validation setting, find the purchase orders, set up the sending of mail and prepare the mail content formatter. IF any of these steps fails, THEN starting SHALL fail with an error that carries the original cause.

#### Scenario: Start succeeds
ID: SWHJ9-R-2188.02
- **GIVEN** all resources and settings are available
- **WHEN** invoice mail handling is started
- **THEN** it is ready to handle invoice messages

#### Scenario: Start fails on missing purchase orders
ID: SWHJ9-R-2188.03
- **GIVEN** the purchase orders cannot be found
- **WHEN** invoice mail handling is started
- **THEN** starting fails with an error carrying the original cause

#### Scenario: Start fails on formatter error
ID: SWHJ9-R-2188.04
- **GIVEN** the mail content formatter cannot be prepared
- **WHEN** invoice mail handling is started
- **THEN** starting fails with an error carrying the original cause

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

### Requirement: Refuse unreadable mailer messages [SWHJ9-R-0732]
ID: SWHJ9-R-0732
Recovered from: LDG-L4-6-002
The system SHALL, GIVEN the mailer message holds XML that cannot be parsed, fail handling of the message with an error whose text identifies the mailer message handling. The same SHALL apply GIVEN a messaging error occurs while reading the message. GIVEN the message is not a text message, THEN handling SHALL fail with the resulting error unchanged and not wrapped.

#### Scenario: Unparseable XML
ID: SWHJ9-R-0732.02
- **GIVEN** a text message that is not valid mail XML
- **WHEN** it is handled
- **THEN** handling fails with an error whose text identifies the mailer message handling

#### Scenario: Messaging error while reading
ID: SWHJ9-R-0732.03
- **GIVEN** reading the message fails
- **WHEN** it is handled
- **THEN** handling fails with an error whose text identifies the mailer message handling

#### Scenario: Not a text message
ID: SWHJ9-R-0732.04
- **GIVEN** a message that is not text
- **WHEN** it is handled
- **THEN** handling fails with the resulting error, unwrapped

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

### Requirement: Start order approval mail handling [SWHJ9-R-2194]
ID: SWHJ9-R-2194
Recovered from: LDG-L5-1-009
The system SHALL, when order approval mail handling is started, read the setting that says whether approval mail is sent, find the purchase orders, read the entity catalog location and the order approval validation setting, set up the sending of mail and prepare the mail content formatter. IF any of these steps fails, THEN starting SHALL fail with an error that carries the original cause.

#### Scenario: Start succeeds
ID: SWHJ9-R-2194.02
- **GIVEN** all resources and settings are available
- **WHEN** order approval mail handling is started
- **THEN** it is ready to handle order approval messages

#### Scenario: Start fails on lookup
ID: SWHJ9-R-2194.03
- **GIVEN** the purchase orders cannot be found
- **WHEN** order approval mail handling is started
- **THEN** starting fails with an error carrying the original cause

#### Scenario: Start fails on mail setup
ID: SWHJ9-R-2194.04
- **GIVEN** the setup of mail sending fails
- **WHEN** order approval mail handling is started
- **THEN** starting fails with an error carrying the original cause

### Requirement: Handle an invoice message when confirmation mail is on [SWHJ9-R-0733]
ID: SWHJ9-R-0733
Recovered from: LDG-L5-1-010
The system SHALL, WHEN a message arrives, read it as text and, only if sending confirmation mail is switched on, build the mail from it and then send it. GIVEN the message is not a text message, THEN handling SHALL fail with the resulting error unchanged. GIVEN an XML, transition, messaging, formatting or lookup error, THEN handling SHALL fail with an error carrying the cause. GIVEN the switch is off, THEN the message SHALL be consumed and silently dropped, with no order updates and no mails.

#### Scenario: Switch on
ID: SWHJ9-R-0733.02
- **GIVEN** sending confirmation mail is on
- **WHEN** a text message arrives
- **THEN** the mail is built and then sent

#### Scenario: Switch off
ID: SWHJ9-R-0733.03
- **GIVEN** sending confirmation mail is off
- **WHEN** a text message arrives
- **THEN** the message is consumed, no mail is sent and no order is updated

#### Scenario: Not text
ID: SWHJ9-R-0733.04
- **GIVEN** a message that is not text
- **WHEN** it arrives
- **THEN** handling fails with the resulting error unwrapped

#### Scenario: Formatting error
ID: SWHJ9-R-0733.05
- **GIVEN** the style sheet cannot be applied
- **WHEN** a text message arrives with the switch on
- **THEN** handling fails with an error carrying the cause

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

### Requirement: Set up the completed order mail handler [SWHJ9-R-0735]
ID: SWHJ9-R-0735
Recovered from: LDG-L7-2-003
The system SHALL, WHEN the completed order mail handler is started, read the setting that says whether completed order mail is sent, find the purchase orders, set up the sending of mail to the mailer and prepare the mail content formatter with the completed order style sheet. GIVEN any of these steps fails, THEN starting SHALL fail with an error carrying the cause, and only a formatter failure SHALL also be written to the error output.

#### Scenario: Start succeeds
ID: SWHJ9-R-0735.02
- **GIVEN** all resources are available
- **WHEN** the handler is started
- **THEN** it is ready to handle completed order messages

#### Scenario: Formatter fails
ID: SWHJ9-R-0735.03
- **GIVEN** the completed order style sheet cannot be prepared
- **WHEN** the handler is started
- **THEN** starting fails with an error carrying the cause and the failure is written to the error output

#### Scenario: Lookup fails
ID: SWHJ9-R-0735.04
- **GIVEN** a required resource cannot be found
- **WHEN** the handler is started
- **THEN** starting fails with an error carrying the cause and nothing is written to the error output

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

### Requirement: Hand the mail to the mailer for sending [SWHJ9-R-0738]
ID: SWHJ9-R-0738
Recovered from: LDG-L7-2-006
The system SHALL hand each completed mail document over for sending so that it reaches the mailer.

#### Scenario: Mail reaches mailer
ID: SWHJ9-R-0738.02
- **GIVEN** a built mail document
- **WHEN** the mail is handed over for sending
- **THEN** the mailer receives it and sends it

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
