# Legacy implementation notes: order-administration

These notes describe how the LEGACY application implements the capability. The visible contract of each screen is in `specs/order-administration/spec.md`.

## Structure
- Admin web module (context root `admin`): a static landing page, `AdminRequestProcessor` (GET forwards to `/index.jsp`; POST handles `currentScreen` `logout` and `manageorders`, the latter emitting a Java Web Start JNLP) and `ApplRequestProcessor`, the rich-client XML endpoint (no security constraint; the first `Type` element selects `GETORDERS`, `UPDATESTATUS` or chart requests).
- Admin web access is restricted to the `administrator` role for `/AdminRequestProcessor`.
- Swing rich client (`PetStoreAdminClient`) talks to the server through an HTTP POST proxy sending XML documents, with a fixed placeholder `JSESSIONID`-style header; requests are run off the event thread on a shared work queue.
- Server side: the OPC admin facade (stateless session bean, remote interface) uses the purchase-order finder and process manager; approvals are sent as an asynchronous JMS message through the AsyncSender component to the order approval queue.
- Packaged as the `AdminEAR` enterprise archive; built with Ant, which requires `J2EE_HOME`.

## Quirks worth knowing
- Several defects are recorded as-is (unescaped status in XML, missing no-data chart message, a welcome file named `index.html` while the page is `index.jsp`, German bundle not localising statuses). Whether each is intended is for the Business Owner.
- Many records are generic Swing plumbing (table sorter, table map, status bar, about-box animation); they are kept because the extraction recorded them.
