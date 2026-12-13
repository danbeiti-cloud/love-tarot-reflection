import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readLoveTarot, responseSchema } from './reading.mjs';

const fixture = name => JSON.parse(readFileSync(new URL('../references/' + name + '.json', import.meta.url), 'utf8'));
const legacy = fixture('contract-example');
const { zh, en } = fixture('relationship-examples');
const mock = reply => async () => JSON.stringify(reply);

test('omitting spread preserves the original contract', async () => {
  const actual = await readLoveTarot(legacy.request, async options => {
    assert.deepEqual(options.responseSchema, responseSchema);
    return JSON.stringify(legacy.response);
  });
  assert.deepEqual(actual, legacy.response);
  const explicit = await readLoveTarot({ ...legacy.request, spread: 'reflection' }, mock(legacy.response));
  assert.deepEqual(explicit, actual);
});

for (const [sample, roles, kind, question] of [
  [zh, ['对方的心意', '关系的关键', '近期走向'], 'turn', '我们还有可能吗？'],
  [en, ['Their feelings', 'The turning point', "What's ahead"], 'reinforcement', 'Is this going anywhere?'],
]) {
  test('relationship spread in ' + sample.request.language, async () => {
    const result = await readLoveTarot(sample.request, async ({ messages, responseSchema: schema }) => {
      const data = JSON.parse(messages[1].content);
      assert.deepEqual(data.cards.map(c => c.role), roles);
      assert.equal(schema.properties.focus.maximum, data.sourceLines.length);
      assert.equal(schema.properties.focus.type, 'integer');
      assert.ok(data.questionLines.some(q => q.trim() === question));
      data.cards.forEach((card, i) => assert.ok(sample.response.paragraphs[i].includes(card.name), card.name));
      return JSON.stringify(sample.response);
    });
    assert.equal(result.focus, question);
    assert.equal(result.synthesis.kind, kind);
    result.evidence.forEach(line => assert.ok(line && sample.request.story.includes(line)));
  });
}

test('explicit focus wins and zero yields an empty excerpt', async () => {
  const focus = '分开两个月了';
  const result = await readLoveTarot({ ...zh.request, focus }, mock({ ...zh.response, evidence: [0, 2, 0] }));
  assert.equal(result.focus, focus);
  assert.deepEqual(result.evidence, ['', '他还会发以前一起听的歌。', '']);
});

test('orientation selects the reversed meaning', async () => {
  const request = structuredClone(en.request);
  request.picks[0].reversed = true;
  await readLoveTarot(request, async ({ messages }) => {
    const card = JSON.parse(messages[1].content).cards[0];
    assert.equal(card.orientation, 'reversed');
    assert.equal(card.meaning, fixture('deckaura-cards').cards[46].reversed_meaning);
    return JSON.stringify(en.response);
  });
});

test('invalid spread and repeated cards fail before generation', async () => {
  const fail = () => assert.fail('unexpected model call');
  await assert.rejects(readLoveTarot({ ...zh.request, spread: 'invalid' }, fail), /invalid spread/);
  await assert.rejects(readLoveTarot({ ...zh.request, picks: Array(3).fill(zh.request.picks[0]) }, fail), /distinct/);
});

test('reject invalid references, positions, kinds and missing card names', async () => {
  for (const change of [{ focus: 6 }, { evidence: [1, -1, 0] }, { focus: '5' }]) {
    await assert.rejects(readLoveTarot(zh.request, mock({ ...zh.response, ...change })), /invalid reply/);
  }
  for (const change of [{ positions: [3, 1] }, { positions: [1, 2] }, { kind: 5 }, { text: '圣杯六' }]) {
    const synthesis = { ...zh.response.synthesis, ...change };
    await assert.rejects(readLoveTarot(zh.request, mock({ ...zh.response, synthesis })), /invalid card synthesis/);
  }
});
