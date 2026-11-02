import {sqliteTable, text, integer, uniqueIndex, index} from 'drizzle-orm/sqlite-core';

export const records=sqliteTable('records',{
 seq:integer('seq').primaryKey({autoIncrement:true}),owner:text('owner').notNull(),kind:text('kind').notNull(),
 recordId:text('record_id').notNull(),revision:integer('revision').notNull(),payload:text('payload').notNull(),
 hash:text('hash').notNull(),origin:text('origin').notNull(),createdAt:text('created_at').notNull()
},t=>[uniqueIndex('record_revision').on(t.owner,t.kind,t.recordId,t.revision),index('record_owner_seq').on(t.owner,t.seq)]);
export const devices=sqliteTable('devices',{
 id:text('id').primaryKey(),owner:text('owner').notNull(),name:text('name').notNull(),tokenHash:text('token_hash').notNull(),
 createdAt:text('created_at').notNull(),revoked:integer('revoked').notNull().default(0),lastSeen:text('last_seen'),
 ack:integer('ack').notNull().default(0),status:text('status').notNull().default('Waiting for laptop')
});
export const imageJobs=sqliteTable('image_jobs',{
 id:text('id').primaryKey(),owner:text('owner').notNull(),prompt:text('prompt').notNull(),source:text('source').notNull(),
 state:text('state').notNull().default('queued'),device:text('device'),createdAt:text('created_at').notNull(),
 updatedAt:text('updated_at').notNull(),resultKey:text('result_key'),resultHash:text('result_hash'),error:text('error')
});
export const guideUsage=sqliteTable('guide_usage',{
 id:text('id').primaryKey(),count:integer('count').notNull().default(0),lastAt:integer('last_at').notNull().default(0)
});
