# Unit ddl-export-default-003

Read through the DDL export adapter (ddl-export@1.1.0). 20 item(s). Cite each requirement with the trace kind, path and anchor given for its item.

## table product

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `product`
- lines: 30-34

```sql
CREATE TABLE product (
  productid char(10) not null,
  catid char(10) not null,
  constraint pk_product primary key (productid),
  constraint fk_product_1 foreign key (catid) references category (catid));
```

## table product_details

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `product_details`
- lines: 38-45

```sql
CREATE TABLE product_details (
  productid char(10) not null,
  locale char(10) not null,
  name varchar(80) not null,
  image varchar(255),
  descn varchar(255),
  constraint pk_product_details primary key (productid, locale),
  constraint fk_product_details_1 foreign key (productid) references product (productid));
```

## table signon_user

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `signon_user`
- lines: 74-77

```sql
CREATE TABLE signon_user (
  username varchar(50) not null,
  password varchar(50) not null,
  constraint pk_signon_user primary key (username));
```

## table profile

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `profile`
- lines: 125-131

```sql
CREATE TABLE profile (
  profile_id varchar(40) not null,
  preferred_language varchar(10) not null,
  favorite_category char(10),
  my_list_preference smallint not null,
  banner_preference smallint not null,
  constraint pk_profile primary key (profile_id));
```

## table purchase_order

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `purchase_order`
- lines: 146-157

```sql
CREATE TABLE purchase_order (
  po_id varchar(40) not null,
  po_user_id varchar(50) not null,
  po_email_id varchar(120) not null,
  po_date bigint not null,
  po_locale varchar(10) not null,
  po_value double not null,
  contact_id varchar(40) not null,
  card_id varchar(40) not null,
  constraint pk_purchase_order primary key (po_id),
  constraint fk_purchase_order_1 foreign key (contact_id) references contact_info (contact_id),
  constraint fk_purchase_order_2 foreign key (card_id) references credit_card (card_id));
```

## table supplier_order

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `supplier_order`
- lines: 182-188

```sql
CREATE TABLE supplier_order (
  po_id varchar(40) not null,
  po_date bigint not null,
  po_status varchar(20) not null,
  contact_id varchar(40) not null,
  constraint pk_supplier_order primary key (po_id),
  constraint fk_supplier_order_1 foreign key (contact_id) references contact_info (contact_id));
```

## table supplier_line_item

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `supplier_line_item`
- lines: 192-202

```sql
CREATE TABLE supplier_line_item (
  po_id varchar(40) not null,
  line_number varchar(10) not null,
  category_id char(10) not null,
  product_id char(10) not null,
  item_id char(10) not null,
  quantity integer not null,
  unit_price double not null,
  quantity_shipped integer not null,
  constraint pk_supplier_line_item primary key (po_id, line_number),
  constraint fk_supplier_line_item_1 foreign key (po_id) references supplier_order (po_id));
```

## constraint po_line_item.ck_po_line_qty

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `po_line_item.ck_po_line_qty`
- lines: 232-232
- touches: reads po_line_item

```sql
ALTER TABLE po_line_item ADD CONSTRAINT ck_po_line_qty CHECK (quantity > 0);
```

## constraint po_line_item.ck_po_line_shipped

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `po_line_item.ck_po_line_shipped`
- lines: 233-233
- touches: reads po_line_item

```sql
ALTER TABLE po_line_item ADD CONSTRAINT ck_po_line_shipped CHECK (quantity_shipped <= quantity);
```

## constraint supplier_order.ck_supplier_order_status

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `supplier_order.ck_supplier_order_status`
- lines: 235-235
- touches: reads supplier_order

```sql
ALTER TABLE supplier_order ADD CONSTRAINT ck_supplier_order_status CHECK (po_status in ('PENDING','COMPLETED'));
```

## table product

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `product`
- lines: 30-34

```sql
CREATE TABLE product (
  productid varchar2(10) not null,
  catid varchar2(10) not null,
  constraint pk_product primary key (productid),
  constraint fk_product_1 foreign key (catid) references category (catid));
```

## table product_details

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `product_details`
- lines: 38-45

```sql
CREATE TABLE product_details (
  productid varchar2(10) not null,
  locale varchar2(10) not null,
  name varchar2(80) not null,
  image varchar2(255),
  descn varchar2(255),
  constraint pk_product_details primary key (productid, locale),
  constraint fk_product_details_1 foreign key (productid) references product (productid));
```

## table signon_user

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `signon_user`
- lines: 74-77

```sql
CREATE TABLE signon_user (
  username varchar2(50) not null,
  password varchar2(50) not null,
  constraint pk_signon_user primary key (username));
```

## table profile

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `profile`
- lines: 125-131

```sql
CREATE TABLE profile (
  profile_id varchar2(40) not null,
  preferred_language varchar2(10) not null,
  favorite_category varchar2(10),
  my_list_preference number(1) not null,
  banner_preference number(1) not null,
  constraint pk_profile primary key (profile_id));
```

## table purchase_order

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `purchase_order`
- lines: 146-157

```sql
CREATE TABLE purchase_order (
  po_id varchar2(40) not null,
  po_user_id varchar2(50) not null,
  po_email_id varchar2(120) not null,
  po_date number(19) not null,
  po_locale varchar2(10) not null,
  po_value number(12,2) not null,
  contact_id varchar2(40) not null,
  card_id varchar2(40) not null,
  constraint pk_purchase_order primary key (po_id),
  constraint fk_purchase_order_1 foreign key (contact_id) references contact_info (contact_id),
  constraint fk_purchase_order_2 foreign key (card_id) references credit_card (card_id));
```

## table supplier_order

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `supplier_order`
- lines: 182-188

```sql
CREATE TABLE supplier_order (
  po_id varchar2(40) not null,
  po_date number(19) not null,
  po_status varchar2(20) not null,
  contact_id varchar2(40) not null,
  constraint pk_supplier_order primary key (po_id),
  constraint fk_supplier_order_1 foreign key (contact_id) references contact_info (contact_id));
```

## table supplier_line_item

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `supplier_line_item`
- lines: 192-202

```sql
CREATE TABLE supplier_line_item (
  po_id varchar2(40) not null,
  line_number varchar2(10) not null,
  category_id varchar2(10) not null,
  product_id varchar2(10) not null,
  item_id varchar2(10) not null,
  quantity integer not null,
  unit_price number(12,2) not null,
  quantity_shipped integer not null,
  constraint pk_supplier_line_item primary key (po_id, line_number),
  constraint fk_supplier_line_item_1 foreign key (po_id) references supplier_order (po_id));
```

## constraint po_line_item.ck_po_line_qty

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `po_line_item.ck_po_line_qty`
- lines: 232-232
- touches: reads po_line_item

```sql
ALTER TABLE po_line_item ADD CONSTRAINT ck_po_line_qty CHECK (quantity > 0);
```

## constraint po_line_item.ck_po_line_shipped

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `po_line_item.ck_po_line_shipped`
- lines: 233-233
- touches: reads po_line_item

```sql
ALTER TABLE po_line_item ADD CONSTRAINT ck_po_line_shipped CHECK (quantity_shipped <= quantity);
```

## constraint supplier_order.ck_supplier_order_status

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `supplier_order.ck_supplier_order_status`
- lines: 235-235
- touches: reads supplier_order

```sql
ALTER TABLE supplier_order ADD CONSTRAINT ck_supplier_order_status CHECK (po_status in ('PENDING','COMPLETED'));
```
