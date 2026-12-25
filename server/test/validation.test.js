import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import Task from '../src/models/Task.js';

test('rejects a task with no title', async () => {
  const task = new Task({ description: 'Missing title' });
  await assert.rejects(task.validate(), /Title is required/);
});
test('rejects unsupported status and priority values', async () => {
  const task = new Task({ title: 'Valid title', status: 'Blocked', priority: 'Urgent' });
  await assert.rejects(task.validate());
});
test('accepts valid task defaults and trims title', async () => {
  const task = new Task({ title: '  Plan demo  ' });
  await task.validate();
  assert.equal(task.title, 'Plan demo');
  assert.equal(task.status, 'Todo');
  assert.equal(task.priority, 'Medium');
});
test('Mongoose task model is registered', () => {
  assert.equal(mongoose.models.Task, Task);
});
