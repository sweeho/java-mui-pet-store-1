    create table account (
        status nvarchar(20) not null,
        account_id nvarchar(40) not null,
        card_id nvarchar(40) not null,
        contact_id nvarchar(40) not null,
        primary key (account_id)
    );

    create table address (
        zip_code nvarchar(20) not null,
        address_id nvarchar(40) not null,
        country nvarchar(40) not null,
        state nvarchar(40) not null,
        city nvarchar(80) not null,
        street_name1 nvarchar(80) not null,
        street_name2 nvarchar(80),
        primary key (address_id)
    );

    create table app_user (
        id bigint not null,
        name nvarchar(200) not null,
        email nvarchar(320) not null,
        primary key (id)
    );

    create table category (
        catid nvarchar(10) not null,
        primary key (catid)
    );

    create table category_details (
        catid nvarchar(10) not null,
        locale nvarchar(10) not null,
        name nvarchar(80) not null,
        descn nvarchar(255),
        image nvarchar(255),
        primary key (catid, locale)
    );

    create table contact_info (
        address_id nvarchar(40) not null,
        contact_id nvarchar(40) not null,
        telephone nvarchar(40) not null,
        family_name nvarchar(80) not null,
        given_name nvarchar(80) not null,
        email nvarchar(120) not null,
        primary key (contact_id)
    );

    create table counter (
        counter int not null,
        name nvarchar(40) not null,
        primary key (name)
    );

    create table credit_card (
        expiry_date nvarchar(10) not null,
        card_id nvarchar(40) not null,
        card_number nvarchar(40) not null,
        card_type nvarchar(40) not null,
        primary key (card_id)
    );

    create table customer (
        account_id nvarchar(40) not null,
        profile_id nvarchar(40) not null,
        user_id nvarchar(50) not null,
        primary key (user_id)
    );

    create table inventory (
        quantity int not null,
        item_id nvarchar(10) not null,
        primary key (item_id),
        constraint ck_inventory_qty check (quantity >= 0)
    );

    create table item (
        itemid nvarchar(10) not null,
        productid nvarchar(10) not null,
        primary key (itemid)
    );

    create table item_details (
        listprice numeric(10,2) not null,
        unitcost numeric(10,2) not null,
        itemid nvarchar(10) not null,
        locale nvarchar(10) not null,
        attr1 nvarchar(80),
        attr2 nvarchar(80),
        attr3 nvarchar(80),
        attr4 nvarchar(80),
        attr5 nvarchar(80),
        descn nvarchar(255) not null,
        image nvarchar(255) not null,
        primary key (itemid, locale)
    );

    create table order_manager (
        status nvarchar(20) not null,
        order_id nvarchar(40) not null,
        primary key (order_id),
        constraint ck_order_manager_status check (status in ('PENDING','APPROVED','DENIED','COMPLETED'))
    );

    create table po_line_item (
        quantity int not null,
        quantity_shipped int not null,
        unit_price numeric(12,2) not null,
        category_id nvarchar(10) not null,
        item_id nvarchar(10) not null,
        line_number nvarchar(10) not null,
        product_id nvarchar(10) not null,
        po_id nvarchar(40) not null,
        primary key (line_number, po_id),
        constraint ck_po_line_qty check (quantity > 0),
        constraint ck_po_line_shipped check (quantity_shipped <= quantity)
    );

    create table product (
        catid nvarchar(10) not null,
        productid nvarchar(10) not null,
        primary key (productid)
    );

    create table product_details (
        locale nvarchar(10) not null,
        productid nvarchar(10) not null,
        name nvarchar(80) not null,
        descn nvarchar(255),
        image nvarchar(255),
        primary key (locale, productid)
    );

    create table profile (
        banner_preference bit not null,
        my_list_preference bit not null,
        favorite_category nvarchar(10),
        preferred_language nvarchar(10) not null,
        profile_id nvarchar(40) not null,
        primary key (profile_id)
    );

    create table purchase_order (
        po_value numeric(12,2) not null,
        po_date bigint not null,
        po_locale nvarchar(10) not null,
        card_id nvarchar(40) not null,
        contact_id nvarchar(40) not null,
        po_id nvarchar(40) not null,
        po_user_id nvarchar(50) not null,
        po_email_id nvarchar(120) not null,
        primary key (po_id)
    );

    create table signon_user (
        username nvarchar(50) not null,
        password nvarchar(100) not null,
        primary key (username)
    );

    create table supplier_line_item (
        quantity int not null,
        quantity_shipped int not null,
        unit_price numeric(12,2) not null,
        category_id nvarchar(10) not null,
        item_id nvarchar(10) not null,
        line_number nvarchar(10) not null,
        product_id nvarchar(10) not null,
        po_id nvarchar(40) not null,
        primary key (line_number, po_id)
    );

    create table supplier_order (
        po_date bigint not null,
        po_status nvarchar(20) not null,
        contact_id nvarchar(40) not null,
        po_id nvarchar(40) not null,
        primary key (po_id),
        constraint ck_supplier_order_status check (po_status in ('PENDING','COMPLETED'))
    );

    alter table account 
       add constraint UKhn8a361grcosdfqon7yu1nllc unique (card_id);

    alter table account 
       add constraint UK9xdyxodxocnqogbvhuu2qjlh1 unique (contact_id);

    alter table app_user 
       add constraint UK1j9d9a06i600gd43uu3km82jw unique (email);

    alter table contact_info 
       add constraint UK8bfghyry5sjp8runqi3krvdg9 unique (address_id);

    alter table customer 
       add constraint UKjwt2qo9oj3wd7ribjkymryp8s unique (account_id);

    alter table customer 
       add constraint UKc0fyp05g9fvynw9ldda3j8cah unique (profile_id);

    create index ix_item_productid 
       on item (productid);

    create index ix_order_manager_status 
       on order_manager (status);

    create index ix_product_catid 
       on product (catid);

    create index ix_po_user 
       on purchase_order (po_user_id);

    create index ix_po_date 
       on purchase_order (po_date);

    alter table purchase_order 
       add constraint UKdekn5ce2qyjom1odex5qewf1s unique (card_id);

    alter table purchase_order 
       add constraint UKqcf523v7spfpkjaj3u026dbie unique (contact_id);

    alter table account 
       add constraint FKhhdonbmj02mkyj4pthr3nii4w 
       foreign key (card_id) 
       references credit_card;

    alter table account 
       add constraint FK2x2rrpc6492v4tp2lyixq7yn 
       foreign key (contact_id) 
       references contact_info;

    alter table category_details 
       add constraint FK3uchna4lc2ab1rgki7xep1r7a 
       foreign key (catid) 
       references category;

    alter table contact_info 
       add constraint FKmgmidb0k93h4j2wmq5tjmrnxi 
       foreign key (address_id) 
       references address;

    alter table customer 
       add constraint FKn9x2k8svpxj3r328iy1rpur83 
       foreign key (account_id) 
       references account;

    alter table customer 
       add constraint FKmwgebtim34y0y7wpvae9hr0y5 
       foreign key (profile_id) 
       references profile;

    alter table customer 
       add constraint FKaymvfu82u435x02v06vqlqtbv 
       foreign key (user_id) 
       references signon_user;

    alter table item 
       add constraint FK2ltdskt1syqkei1yxj8c1eiug 
       foreign key (productid) 
       references product;

    alter table item_details 
       add constraint FK61qrj3pg2em10mby4susbr79f 
       foreign key (itemid) 
       references item;

    alter table po_line_item 
       add constraint FKho9s40cnfu60puua53aos4gra 
       foreign key (po_id) 
       references purchase_order;

    alter table product 
       add constraint FKq6hhjex8p6noh29xumcr247oc 
       foreign key (catid) 
       references category;

    alter table product_details 
       add constraint FKs90wkglr1gh6v9vhky0ojkhi 
       foreign key (productid) 
       references product;

    alter table purchase_order 
       add constraint FKakp60u0icvci8ngoqkxklxb07 
       foreign key (card_id) 
       references credit_card;

    alter table purchase_order 
       add constraint FKmbqef93n9ncc81jfc9lpp3200 
       foreign key (contact_id) 
       references contact_info;

    alter table supplier_line_item 
       add constraint FKmf16xyyoapeab0btgui2bl75y 
       foreign key (po_id) 
       references supplier_order;

    alter table supplier_order 
       add constraint FKivmqbwhdjpwrhwxbgtwmfdup2 
       foreign key (contact_id) 
       references contact_info;
