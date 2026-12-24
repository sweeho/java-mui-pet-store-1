## Context

Legacy implementation notes for notifications (Java Pet Store 1.3.2, J2EE).

## Legacy implementation

- Three message-driven beans consume order events: the invoice mail handler (topic `jms/opc/InvoiceTopic`), the order approval handler (`jms/opc/MailOrderApprovalQueue`) and the completed order handler (`jms/opc/MailCompletedOrderQueue`). Each builds a `Mail` XML document and hands it to a transition delegate, which sends it to `jms/opc/MailQueue`.
- The mailer MDB (`mailer-ejb.jar`) parses the `Mail` XML (DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD OPC Mail 1.0//EN`) and sends it with the JavaMail session `mail/opc/MailSession`.
- Content is produced by XSLT 1.0 style sheets `OrderApproval.xsl`, `CompletedOrder.xsl`, `PartialInvoice.xsl`, with locale variants chosen by inserting `_<locale>` before the extension. The notice screens in spec.md are these stylesheets' output.
- `asyncsender-ejb.jar` provides a stateless local sender over `jms/QueueConnectionFactory` and `jms/AsyncSenderQueue`.
- Many requirements are deployment-descriptor wiring (resource references, container transactions); they are kept as recovered records and not judged as business rules.
- Sending flags are env-entries whose values are redacted in the source; defaults come from `opc.mail.*` configuration (false).

## Target design

### Components
- Notice composer: builds the order confirmation, approval, partial-shipment and completed notices, chosen by order locale (default, ja_JP, zh_CN).
- Mail sender: asynchronous, controlled by three switches SendConfirmationMail, SendApprovalMail and SendCompletedOrderMail, all defaulting to false.
- Subjects: `Java Pet Store Order Status: `, `Java Pet Store Order Shipped: ` and `Java Pet Store Order COMPLETED: ` followed by the order id.

### Data
- Reads order, line items and customer email; stores nothing except optional send logs, which the spec does not require. Switch values are configuration.

### Interfaces
- In: order events from `order-processing`.
- Out: mail to the customer. Other channels such as SMS are out of scope.
- Open: the mail transport. The stack lists no mail component; one would need a stack component request.

### Stack choices
- Spring Framework 7.1.1 asynchronous execution; Spring Boot 4.2.1 configuration properties for the switches.
- Mail library: open (see Interfaces).
- Micrometer 1.18.1 counters for mails sent; WireMock 3.13.2 or an equivalent fake for tests.
