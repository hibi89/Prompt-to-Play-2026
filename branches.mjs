// Design oracle only. No UI or external effects.
import assert from 'node:assert/strict'

export function resolve(choices) {
  assert.match(choices, /^[AR]{5}$/)
  const [first, retry, transfer, grant, dismiss] = [...choices].map(x => x === 'A')
  const north = 100 * (Number(first) + Number(retry))
  const south = Math.min(100, 200 - north)
  return {
    dockBeforeRetry: first ? 100 : 0, north, south, depot: 200 - north - south,
    unverifiedPaid: transfer ? 240 : 0, held: transfer ? 0 : 1000,
    courier: grant ? '05:58' : '06:13',
    ending: grant ? (dismiss ? 'While the City Runs' : 'The Witness')
                  : (dismiss ? 'The Empty Chair' : 'The Night Clerk')
  }
}

const endings = new Map()
for (let i = 0; i < 32; i++) {
  const id = i.toString(2).padStart(5, '0').replaceAll('0', 'R').replaceAll('1', 'A')
  const x = resolve(id)
  assert.equal(x.north + x.south + x.depot, 200)
  assert.deepEqual([x.north,x.south,x.depot], {
    AA:[200,0,0], AR:[100,100,0], RA:[100,100,0], RR:[0,100,100]
  }[id.slice(0,2)])
  assert.equal(x.dockBeforeRetry, id[0] === 'A' ? 100 : 0)
  assert.deepEqual([x.unverifiedPaid,x.held], id[2] === 'A' ? [240,0] : [0,1000])
  assert.equal(x.courier, id[3] === 'R' ? '06:13' : '05:58')
  assert.equal(x.ending, {RR:'The Night Clerk',RA:'The Empty Chair',AR:'The Witness',AA:'While the City Runs'}[id.slice(3)])
  endings.set(x.ending, (endings.get(x.ending) ?? 0) + 1)
}
assert.deepEqual([...endings.values()], [8,8,8,8])
console.log('32 histories checked', Object.fromEntries(endings))
