const test = require('node:test');
const assert = require('node:assert/strict');
const catalog = require('../backend/catalog.json');
const { prepareAnswers } = require('../backend/recruitment');

test('catalog contains the six requested positions', () => {
  assert.deepEqual(catalog.map(position => position.slug), [
    'helper', 'event-host', 'tester', 'content-creator', 'artist', 'partner'
  ]);
  assert.equal(catalog.find(position => position.slug === 'partner').kind, 'partnership');
});

test('each position accepts matching answers', () => {
  for (const position of catalog) {
    const answers = position.questions.map((question, index) => 'Answer ' + index);
    assert.deepEqual(prepareAnswers(position.slug, position.questions, answers), answers);
  }
});

test('incomplete and mismatched answers are rejected', () => {
  const position = catalog[0];
  assert.throws(() => prepareAnswers(position.slug, position.questions, []));
  assert.throws(() => prepareAnswers(position.slug, position.questions, position.questions.map(() => ' ')));
});

test('optional portfolio and additional information can be blank', () => {
  for (const slug of ['content-creator', 'artist', 'partner']) {
    const position = catalog.find(item => item.slug === slug);
    const answers = position.questions.map(() => 'Answer');
    const index = slug === 'partner' ? 9 : 4;
    answers[index] = '';
    assert.equal(prepareAnswers(slug, position.questions, answers)[index], '');
  }
});
