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

## Target design

### Components
- Admin entry limited to the administrator role.
- Order list with status; approve and deny actions on pending orders.
- Sales charts: pie of sales per category and bar of sales counts, built from order data.
- Localised labels and a refresh action.

### Data
- Reads orders, line items and categories; writes only the approve or deny decision through `order-processing`.
- Open: the legacy admin client is a desktop application; the PRD assumes web pages.

### Interfaces
- Screens: admin entry, orders view (non-pending), process pending orders, sales charts.
- Endpoints (proposed): `GET /api/admin/orders`, `POST /api/admin/orders/{id}/approve`, `POST /api/admin/orders/{id}/deny`, `GET /api/admin/sales`; all require the administrator role, closing the unprotected-endpoint risk the manifest notes.
- Decisions are sent asynchronously to `order-processing`; the mechanism is open.

### Stack choices
- React 19.3.1, MUI 9.6.0, MUI X Data Grid 9.19.0 and MUI X Charts 9.19.0.
- Spring Security 7.2.1 `@PreAuthorize`; Spring Data JPA 4.2.1 queries; TanStack Query 5.108.7 for refresh.
- Playwright 1.60.0 for the review and approve journey.
