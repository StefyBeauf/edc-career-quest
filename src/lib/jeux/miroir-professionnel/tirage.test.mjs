import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tirerParcours } from './tirage.ts'
import { QUESTIONS_MIROIR as Q, QUOTAS, RELANCES } from '../../content/univers3-negociation-m1-miroir.ts'

test('1 000 tirages respectent quotas, unicité, Q50 en dernier et relances', () => {
  for (let n = 0; n < 1000; n++) {
    const p = tirerParcours(Q, QUOTAS, RELANCES.length)
    const categories = p.map(e => Q.find(q => q.id === e.id).categorie)
    assert.equal(p.length, 20)
    assert.equal(new Set(p.map(e => e.id)).size, 20)
    for (const c of [1, 2, 3, 4, 5, 6]) assert.equal(categories.filter(x => x === c).length, QUOTAS[c])
    assert.deepEqual(categories, [...categories].sort())
    assert.equal(p[19].id, 50)
    assert.ok(p[18].id >= 46 && p[18].id <= 49)
    p.forEach((e, i) => {
      assert.ok(e.relance >= 0 && e.relance < RELANCES.length)
      if (i) assert.notEqual(e.relance, p[i - 1].relance)
    })
  }
})
