import test from 'node:test';
import assert from 'node:assert/strict';

import { createTodo, toggleTodo } from '../src/todo.js';

test('createTodo trims input', () => {
  const todo = createTodo('  買い物  ');
  assert.equal(todo.title, '買い物');
  assert.equal(todo.completed, false);
  assert.equal(typeof todo.id, 'string');
});

test('createTodo throws on empty value', () => {
  assert.throws(() => createTodo('   '), /Todo text is required/);
});

test('toggleTodo flips completed flag', () => {
  const next = toggleTodo({ id: '1', title: '掃除', completed: false });
  assert.equal(next.completed, true);
});
