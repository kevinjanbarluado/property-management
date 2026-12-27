import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { app } from './app.js';
import { resetStore } from './store.js';

let server: Server;
let base: string;

const maria = { firstName: 'Maria', lastName: 'Santos', email: 'maria@example.com', mobileNumber: '+63 917 555 0101' };
const home = { address: '24 Mabini Street, Makati', type: 'House', bedrooms: 3, bathrooms: 2, rentAmount: 45000, status: 'vacant' };

const call = async (method: string, path: string, body?: unknown) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: res.status, body: (await res.json()) as any };
};

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://localhost:${(server.address() as AddressInfo).port}/api`;
});
beforeEach(resetStore);
after(() => server.close());

test('creates, updates and deletes an agent', async () => {
  const created = await call('POST', '/agents', maria);
  assert.equal(created.status, 201);
  const updated = await call('PUT', `/agents/${created.body.id}`, { lastName: 'Reyes' });
  assert.equal(updated.body.lastName, 'Reyes');
  assert.equal(updated.body.firstName, 'Maria');
  assert.equal((await call('DELETE', `/agents/${created.body.id}`)).status, 200);
  assert.deepEqual((await call('GET', '/agents')).body, []);
});

test('rejects a duplicate email, ignoring case', async () => {
  await call('POST', '/agents', maria);
  assert.equal((await call('POST', '/agents', { ...maria, email: 'MARIA@example.com' })).status, 409);
});

test('an update cannot blank a field or change the id', async () => {
  const { body: agent } = await call('POST', '/agents', maria);
  assert.equal((await call('PUT', `/agents/${agent.id}`, { firstName: '' })).status, 400);
  assert.equal((await call('PUT', `/agents/${agent.id}`, { id: 'hacked' })).body.id, agent.id);
});

test('creates, updates and deletes a property', async () => {
  const { body: agent } = await call('POST', '/agents', maria);
  const created = await call('POST', '/properties', { ...home, agentId: agent.id });
  assert.equal(created.status, 201);
  assert.equal(created.body.rentAmount, 45000);
  const updated = await call('PUT', `/properties/${created.body.id}`, { status: 'occupied' });
  assert.equal(updated.body.status, 'occupied');
  assert.equal(updated.body.address, home.address);
  assert.equal((await call('DELETE', `/properties/${created.body.id}`)).status, 200);
  assert.equal((await call('GET', `/properties/${created.body.id}`)).status, 404);
});

test('a property needs an agent that exists', async () => {
  const res = await call('POST', '/properties', { ...home, agentId: '123e4567-e89b-42d3-a456-426614174000' });
  assert.equal(res.status, 400);
  assert.equal(res.body.error, 'Agent not found');
});

test('rejects bad property values', async () => {
  const { body: agent } = await call('POST', '/agents', maria);
  const res = await call('POST', '/properties', { ...home, agentId: agent.id, rentAmount: -1, bedrooms: 1.5, status: 'sold' });
  assert.equal(res.status, 400);
  assert.equal(res.body.details.length, 3);
});

test('an agent with properties cannot be deleted', async () => {
  const { body: agent } = await call('POST', '/agents', maria);
  await call('POST', '/properties', { ...home, agentId: agent.id });
  assert.equal((await call('DELETE', `/agents/${agent.id}`)).status, 409);
  assert.equal((await call('GET', '/agents')).body.length, 1);
});

test('answers broken or missing JSON with a 400', async () => {
  assert.equal((await call('POST', '/agents', '{oops')).status, 400);
  assert.equal((await call('POST', '/agents')).status, 400);
});
