# T-ShirtStore Rails backend API
### Online T-Shirt Store

## Description

  Given our current econimic situation, its time to get entrepreneurial, so time to sell some items online and build an online store. 
  This is an online T-Shirt store built with a Rails API backend / PostgreSQL and a JavaScript React frontend. The goal of this applicaiton is to stretch my Rails API skills and as a stretch my authentication skills. Also there are some stretch challenges using React on the front end with regards UI. Finally for this project I am using Tailwind CSS to increase my frontend design skills. So I hope you enjoy my application. 

## Frontend
see - https://github.com/anthonymartin36/t-shirtstore/frontend/

## User Stories 
A Customer can:

  <p>
* Be able to view a list of T-shirts on the home page.<br />
* Be able to be able to view a category of T-shirts. <br />
* Be able to view an individual T-shirt. <br />
  </p><p>
* Be able to track a non-logged in customer via Cookies or Session or hiden field. <br /> 
  </p><p>
* Be able to add an item to a Wishlist. <br />
* Be able to remove an item to a Wishlist. <br />
  </p><p>
* Be able to add an item to a Shopping Cart. <br />
* Be able to remove an item to a Shopping Cart. <br />
  </p><p>
* Be able to add an item from a Wishlist to a cart. <br />
* Be able to add an item to a Shopping Cart from a Wishlist. <br />
  </p><p>
* Be able to create an account. <br />
* Be able to be able to login an account. <br />  
* Be able to be able to logout an account. <br />  
  </p><p>  
* Be able to complete a purchase. <br />
* Be able to confirm the shipping of a purchase, via email. <br />
* I want the customer to be able to logout an account. <br />  
  </p><p>
* Be able to see Account Details <br /> 
* Be able to see Shipping Details. <br />
* Be able to see Partial Payment Details <br />
  </p><p>
* Mobile/Tablet/Destop view of the store.<br />
  </p>
<br />
</p>
</p>

## Database ERD

Tables: Customer, User, Product, Category, Image, Cart, Wishlist, Order, Order Item, Payment, Shipment, Allowlisted JWT, Password Reset Request, JWT Denylist, Newsletter Subscription

![ERD Image](http://raw.githubusercontent.com/anthonymartin36/t-shirtstore/refs/heads/main/frontend/public/t-shirtstoreERD.PNG)

<details>
<summary>DBML Source (paste into dbdiagram.io to regenerate)</summary>

```dbml
Table customers {
  id integer [pk]
  name varchar
  email varchar [unique]
  encrypted_password varchar
  address varchar
  phone_number varchar
  provider varchar
  uid varchar
  user_id integer
  confirmation_token varchar
  confirmed_at datetime
  confirmation_sent_at datetime
  unconfirmed_email varchar
  reset_password_token varchar
  reset_password_sent_at datetime
  remember_created_at datetime
  created_at datetime
  updated_at datetime
}

Table users {
  id integer [pk]
  guest_token varchar [unique, not null]
  cart_id integer
  wishlist_id integer
  created_at datetime
  updated_at datetime
}

Table products {
  id integer [pk]
  SKU varchar
  description text
  material text
  price decimal
  stock integer
  size varchar
  colour varchar
  category_id integer
  image_id integer
  created_at datetime
  updated_at datetime
}

Table categories {
  id integer [pk]
  name varchar
  created_at datetime
  updated_at datetime
}

Table images {
  id integer [pk]
  image_name varchar
  image_alt varchar
  image_url varchar
  created_at datetime
  updated_at datetime
}

Table carts {
  id integer [pk]
  quantity integer
  product_id integer
  user_id integer
  created_at datetime
  updated_at datetime
}

Table wishlists {
  id integer [pk]
  quantity integer
  product_id integer
  user_id integer
  created_at datetime
  updated_at datetime
}

Table orders {
  id integer [pk]
  customer_id integer
  shipment_id integer
  payment_id integer
  cost_price decimal
  tax decimal
  courier_cost decimal
  total decimal
  created_at datetime
  updated_at datetime
}

Table order_items {
  id integer [pk]
  quantity integer
  price decimal
  product_id integer
  order_id integer
  created_at datetime
  updated_at datetime
}

Table payments {
  id integer [pk]
  card_name varchar
  card_number varchar
  expiry_date varchar
  cvv varchar
  customer_id integer
  created_at datetime
  updated_at datetime
}

Table shipments {
  id integer [pk]
  full_name varchar
  address varchar
  city varchar
  postal_code varchar
  country varchar
  customer_id integer
  created_at datetime
  updated_at datetime
}

Table allowlisted_jwts {
  id integer [pk]
  customer_id integer [not null]
  jti varchar [unique, not null]
  aud varchar
  exp datetime [not null]
  remote_ip varchar
  os_data varchar
  browser_data varchar
  device_data varchar
  created_at datetime
  updated_at datetime
}

Table password_reset_requests {
  id integer [pk]
  customer_id integer [not null]
  requested_at datetime [not null]
  completed_at datetime
  ip_address varchar
  created_at datetime
  updated_at datetime
}

Table jwt_denylists {
  id integer [pk]
  jti varchar [unique, not null]
  exp datetime [not null]
}

Table newsletter_subscriptions {
  id integer [pk]
  email varchar [unique, not null]
  subscribed_at datetime [not null]
  created_at datetime
  updated_at datetime
}

// Customer <-> User (one-to-one)
Ref: customers.user_id - users.id

// JWT auth
Ref: allowlisted_jwts.customer_id > customers.id
Ref: password_reset_requests.customer_id > customers.id

// Products
Ref: products.category_id > categories.id
Ref: products.image_id > images.id

// Cart and Wishlist (scoped to user, works for guests and authenticated customers)
Ref: carts.user_id > users.id
Ref: carts.product_id > products.id
Ref: wishlists.user_id > users.id
Ref: wishlists.product_id > products.id
Ref: users.cart_id > carts.id
Ref: users.wishlist_id > wishlists.id

// Orders
Ref: orders.customer_id > customers.id
Ref: orders.payment_id > payments.id
Ref: orders.shipment_id > shipments.id
Ref: order_items.order_id > orders.id
Ref: order_items.product_id > products.id

// Payment and Shipment
Ref: payments.customer_id > customers.id
Ref: shipments.customer_id > customers.id
```

</details>

## API Calls

### Auth

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| POST | /api/v1/login | No | Email and password login | `{ customer: { id, email }, token }` and Authorization header |
| DELETE | /api/v1/logout | Yes - JWT | Email logout, revokes JWT | 204 No Content |
| POST | /api/v1/glogin | No | Google OAuth login or register | `{ customer: { id, email }, token }` and Authorization header |
| DELETE | /api/v1/glogout | Yes - JWT | Google logout, revokes JWT | 204 No Content |
| POST | /api/v1/register | No | Register a new customer | Customer object |
| POST | /api/v1/reset_password | No | Request a password reset email | 200 OK |
| PUT | /api/v1/reset_password | No | Set a new password via reset token | 200 OK |
| GET | /api/v1/confirmation | No | Confirm email address with token | Redirect |
| POST | /api/v1/confirmation | No | Resend confirmation email | 200 OK |

### Customer

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| GET | /api/v1/customers/me | Yes - JWT | Current customer profile | `{ id, name, email, address, phone_number, provider, member_since }` |
| GET | /api/v1/customers/payments | Yes - JWT | Most recent payment record | `[{ id, card_name, card_number, expiry_date, used_on }]` |
| GET | /api/v1/customers/shipments | Yes - JWT | Most recent shipment record | `[{ id, full_name, address, city, postal_code, country, shipped_on }]` |
| GET | /api/v1/customers/orders | Yes - JWT | All orders with line items | `[{ id, cost_price, tax, courier_cost, total, ordered_on, items[] }]` |

### Products

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| GET | /api/v1/products | No | Get all products | Array of product objects |
| GET | /api/v1/products/:id | No | Get a single product | Single product object |

### Categories

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| GET | /api/v1/categories | No | Get all categories | Array of category objects |
| GET | /api/v1/categories/:id | No | Get a single category | Single category object |

### Orders

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| POST | /api/v1/orders | Yes - JWT | Create an order from cart items | `{ message, order_id }` |
| GET | /api/v1/orders/latest | Yes - JWT | Get the latest order with full details | `{ id, cost_price, tax, courier_cost, total, payment, shipping, items[] }` |

### Cart

Cart works for both authenticated customers and anonymous guests via a guest_token cookie.

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| GET | /api/v1/carts | Guest | Get all cart items for the current user | Array of cart items with product and image |
| POST | /api/v1/carts | Guest | Add an item to the cart | Cart object |
| GET | /api/v1/carts/:id | Guest | Get a specific cart item | Cart object |
| PATCH | /api/v1/carts/:id | Guest | Update a cart item | Cart object |
| DELETE | /api/v1/carts/:id | Guest | Remove a cart item | 204 No Content |
| GET | /api/v1/carts/:id/quantity | Guest | Get the quantity for a cart item | `{ quantity }` |
| PATCH | /api/v1/carts/:id/update_quantity | Guest | Set a new quantity, 0 deletes the item | `{ quantity }` or `{ message: "Cart item deleted" }` |
| GET | /api/v1/carts/product/:product_id | Guest | Find a cart item by product | `{ cartid, quantity }` |

### Wishlist

Wishlist works for both authenticated customers and anonymous guests via a guest_token cookie.

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| GET | /api/v1/wishlists | Guest | Get all wishlist items for the current user | Array of wishlist items with product and image |
| POST | /api/v1/wishlists | Guest | Add an item to the wishlist | Wishlist object |
| GET | /api/v1/wishlists/:id | Guest | Get a specific wishlist item | Wishlist object |
| PATCH | /api/v1/wishlists/:id | Guest | Update a wishlist item | Wishlist object |
| DELETE | /api/v1/wishlists/:id | Guest | Remove a wishlist item | 204 No Content |
| GET | /api/v1/wishlists/:id/quantity | Guest | Get the quantity for a wishlist item | `{ quantity }` |
| PATCH | /api/v1/wishlists/:id/update_quantity | Guest | Set a new quantity, 0 deletes the item | `{ quantity }` or `{ message: "wishlist item deleted" }` |
| POST | /api/v1/wishlists/:id/cart | Guest | Move a wishlist item to the cart | `{ message }` |
| GET | /api/v1/wishlists/product/:product_id | Guest | Find a wishlist item by product | `{ wishlistid, quantity }` |

### Newsletter

| Method | Endpoint | Protected | Usage | Response |
| --- | --- | --- | --- | --- |
| POST | /api/v1/newsletter_subscriptions | No | Subscribe an email address | `{ message: "Subscribed." }` |




