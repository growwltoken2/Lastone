// src/lib/server/db/schema.ts
import {
  pgTable,
  serial,
  integer,
  text,
  timestamp,
  pgEnum,
  decimal,
  boolean
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const userRole = pgEnum('role', ['admin', 'cashier']);
export const orderStatus = pgEnum('order_status', ['pending', 'completed', 'cancelled']);
export const paymentMethod = pgEnum('payment_method', ['cash', 'gcash', 'credit_card']);

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: userRole('role').default('cashier').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
});

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export const customer = pgTable('customer', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').unique(),
  phone: text('phone')
});

export const product = pgTable('product', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  stock: integer('stock').notNull().default(0)
});

export const order = pgTable('order', {
  id: serial('id').primaryKey(),
  customerId: integer('customer_id')
    .references(() => customer.id, { onDelete: 'cascade' }),
  userId: text('user_id')
    .references(() => user.id, { onDelete: 'cascade' }), 
  status: orderStatus('status').default('pending').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
});

export const orderItem = pgTable('order_item', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id')
    .notNull()
    .references(() => order.id, { onDelete: 'cascade' }),
  productId: integer('product_id')
    .notNull()
    .references(() => product.id, { onDelete: 'cascade' }),
  quantity: integer('quantity').notNull().default(1),
  price: decimal('price', { precision: 10, scale: 2 }).notNull() });

export const payment = pgTable('payment', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id')
    .notNull()
    .references(() => order.id, { onDelete: 'cascade' }),
  method: paymentMethod('method').notNull(),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
});

export const orderRelations = relations(order, ({ one, many }) => ({
  customer: one(customer, {
    fields: [order.customerId],
    references: [customer.id]
  }),
  cashier: one(user, {
    fields: [order.userId],
    references: [user.id]
  }),
  items: many(orderItem),
  payments: many(payment)
}));

export const orderItemRelations = relations(orderItem, ({ one }) => ({
  order: one(order, {
    fields: [orderItem.orderId],
    references: [order.id]
  }),
  product: one(product, {
    fields: [orderItem.productId],
    references: [product.id]
  })
}));

export const paymentRelations = relations(payment, ({ one }) => ({
  order: one(order, {
    fields: [payment.orderId],
    references: [order.id]
  })
}));

export type User = typeof user.$inferSelect;
export type Customer = typeof customer.$inferSelect;
export type Product = typeof product.$inferSelect;
export type Order = typeof order.$inferSelect;
