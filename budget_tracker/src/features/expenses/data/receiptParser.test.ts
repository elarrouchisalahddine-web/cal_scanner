/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseReceiptReply } from './receiptParser';

test('parses JSON wrapped in extra text', () => {
  const r = parseReceiptReply('Sure! ```json\n{"name":"Carrefour","amount":"42.5","category":"Groceries","items":"milk, bread"}\n```');
  assert.deepEqual(r, { ok: true, value: { name: 'Carrefour', amount: 42.5, category: 'groceries', note: 'milk, bread' } });
});

test('unknown category falls back to other', () => {
  const r = parseReceiptReply('{"name":"X","amount":3,"category":"pets"}');
  assert.ok(r.ok && r.value.category === 'other');
});

test('rejects a missing total', () => {
  const r = parseReceiptReply('{"name":"X","amount":0}');
  assert.equal(r.ok, false);
});
