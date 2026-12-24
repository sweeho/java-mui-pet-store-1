import type { ComponentType } from "react";

import {
  CardIcon,
  CartIcon,
  CatalogIcon,
  ClockIcon,
  DataIcon,
  MailIcon,
  OrdersIcon,
  PersonIcon,
  TruckIcon,
} from "./components/icons";

export type AreaGroup = "store" | "operations";

/** One primary area of the application: the single record the rail, the landing page and the router read. */
export interface Area {
  key: string;
  /** The label in the rail, the breadcrumb and the page heading. */
  label: string;
  path: string;
  group: AreaGroup;
  /** The landing card's title, which starts with the rail label. */
  cardTitle: string;
  cardText: string;
  /** What the placeholder page says about the area. */
  summary: string;
  /** The empty frame's own words, where an area has them; otherwise "coming soon". */
  empty?: { title: string; message: string };
  Icon: ComponentType<{ fontSize?: "small" | "medium" | "inherit" | "large" }>;
}

export const AREAS: readonly Area[] = [
  {
    key: "catalog-browsing",
    label: "Catalog",
    path: "/catalog",
    group: "store",
    cardTitle: "Catalog — browse and search",
    cardText: "Fish, dogs, cats, reptiles and birds. Search by keyword.",
    summary: "Browse pets by category or search by keyword.",
    Icon: CatalogIcon,
  },
  {
    key: "shopping-cart",
    label: "Cart",
    path: "/cart",
    group: "store",
    cardTitle: "Cart — your shopping cart",
    cardText: "Change quantities, remove items and see your total.",
    summary: "Items you add from the catalog appear here until you check out.",
    empty: {
      title: "Your Shopping Cart is Empty.",
      message: "Add a pet from the catalog and it will show up here with its price and your total.",
    },
    Icon: CartIcon,
  },
  {
    key: "checkout-and-payment",
    label: "Checkout",
    path: "/checkout",
    group: "store",
    cardTitle: "Checkout — billing, shipping and payment",
    cardText: "Enter addresses and card details, then place the order.",
    summary: "Enter billing, shipping and payment details, then place the order.",
    Icon: CardIcon,
  },
  {
    key: "customer-account-signon",
    label: "Account",
    path: "/account",
    group: "store",
    cardTitle: "Account — sign in and profile",
    cardText: "Create an account, choose your language and favourite category.",
    summary: "Sign in and manage your profile.",
    Icon: PersonIcon,
  },
  {
    key: "order-administration",
    label: "Orders",
    path: "/orders",
    group: "operations",
    cardTitle: "Orders — order administration",
    cardText: "Approve or deny pending orders and see sales by category.",
    summary: "Review pending orders, approve or deny them, and see sales by category.",
    Icon: OrdersIcon,
  },
  {
    key: "supplier-fulfilment",
    label: "Suppliers",
    path: "/suppliers",
    group: "operations",
    cardTitle: "Suppliers — fulfilment and inventory",
    cardText: "Ship received orders and update stock.",
    summary: "Ship received orders and update stock.",
    Icon: TruckIcon,
  },
  {
    key: "notifications",
    label: "Notifications",
    path: "/notifications",
    group: "operations",
    cardTitle: "Notifications — order mail",
    cardText: "Turn confirmation, approval and completion mail on or off.",
    summary: "Turn confirmation, approval and completion mail on or off.",
    Icon: MailIcon,
  },
  {
    key: "nightly-batch-operations",
    label: "Nightly jobs",
    path: "/nightly-jobs",
    group: "operations",
    cardTitle: "Nightly jobs — batch runs and logs",
    cardText: "Backup, order extract, reports, purge and checks.",
    summary: "Backup, order extract, reports, purge and checks.",
    Icon: ClockIcon,
  },
  {
    key: "data-model",
    label: "Reference data",
    path: "/data-model",
    group: "operations",
    cardTitle: "Reference data — schema and seed data",
    cardText: "Categories, products and items in three locales.",
    summary: "Categories, products and items in three locales.",
    Icon: DataIcon,
  },
];

export const STORE_AREAS = AREAS.filter((a) => a.group === "store");
export const OPERATIONS_AREAS = AREAS.filter((a) => a.group === "operations");

export const PRODUCT_NAME = "Pet Store";
