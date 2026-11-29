const assert = require('node:assert/strict');
const test = require('node:test');
const { createTaskStore, execute } = require('../src/schema');

test('queries the local task fixture', async () => {
  const result = await execute('{ tasks { id title status } }');

  assert.equal(result.errors, undefined);
  assert.deepEqual(result.data.tasks.map((task) => task.id), ['1', '2']);
});

test('mutations update the in-memory task store', async () => {
  const store = createTaskStore();
  const result = await execute(
    'mutation Complete($id: ID!) { completeTask(id: $id) { id status } }',
    { id: '1' },
    store,
  );

  assert.equal(result.errors, undefined);
  assert.equal(result.data.completeTask.id, '1');
  assert.equal(result.data.completeTask.status, 'COMPLETED');
  assert.equal(store.tasks[0].status, 'COMPLETED');
});

test('returns GraphQL validation errors for unknown fields', async () => {
  const result = await execute('{ tasks { id missingField } }');

  assert.ok(result.errors);
  assert.match(result.errors[0].message, /Cannot query field "missingField"/);
});
