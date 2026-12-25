import test from 'node:test';
import assert from 'node:assert/strict';
import Task from '../src/models/Task.js';
import { getTasks } from '../src/controllers/taskController.js';

function createResponse() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

async function runGetTasks(query) {
  let capturedFilter;
  const originalFind = Task.find;

  Task.find = (filter) => ({
    sort: async () => {
      capturedFilter = filter;
      return [];
    }
  });

  const res = createResponse();
  try {
    await getTasks({ query }, res, (error) => {
      throw error;
    });
  } finally {
    Task.find = originalFind;
  }

  return { res, filter: capturedFilter };
}

test('normal search input trims and filters title and description', async () => {
  const { res, filter } = await runGetTasks({ search: '  demo  ' });

  assert.equal(res.statusCode, 200);
  assert.deepEqual(filter.$or, [
    { title: { $regex: 'demo', $options: 'i' } },
    { description: { $regex: 'demo', $options: 'i' } }
  ]);
});

test('whitespace-only search does not add a filter', async () => {
  const { res, filter } = await runGetTasks({ search: '   ' });

  assert.equal(res.statusCode, 200);
  assert.equal('$or' in filter, false);
});

test('search longer than 100 characters returns HTTP 400', async () => {
  let findCalled = false;
  const originalFind = Task.find;
  Task.find = () => {
    findCalled = true;
    throw new Error('Task.find should not be called');
  };

  const res = createResponse();
  try {
    await getTasks({ query: { search: 'a'.repeat(101) } }, res, (error) => {
      throw error;
    });
  } finally {
    Task.find = originalFind;
  }

  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.body, { message: 'Search cannot exceed 100 characters' });
  assert.equal(findCalled, false);
});

test('regex special characters are escaped and treated literally', async () => {
  const { res, filter } = await runGetTasks({ search: 'a.*+?^${}()|[]\\' });
  const escaped = 'a\\.\\*\\+\\?\\^\\$\\{\\}\\(\\)\\|\\[\\]\\\\';

  assert.equal(res.statusCode, 200);
  assert.deepEqual(filter.$or, [
    { title: { $regex: escaped, $options: 'i' } },
    { description: { $regex: escaped, $options: 'i' } }
  ]);
});

test('repeated and non-string search parameters return HTTP 400', async () => {
  for (const search of [['one', 'two'], 123, null]) {
    let findCalled = false;
    const originalFind = Task.find;
    Task.find = () => {
      findCalled = true;
      throw new Error('Task.find should not be called');
    };

    const res = createResponse();
    try {
      await getTasks({ query: { search } }, res, (error) => {
        throw error;
      });
    } finally {
      Task.find = originalFind;
    }

    assert.equal(res.statusCode, 400);
    assert.deepEqual(res.body, { message: 'Search must be a string' });
    assert.equal(findCalled, false);
  }
});
