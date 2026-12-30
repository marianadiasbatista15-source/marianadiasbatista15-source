import assert from 'node:assert/strict'

function minutes(date, timeZone) {
  const local = new Intl.DateTimeFormat('en-GB', {
    timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).format(date)
  const [h, m] = local.split(':').map(Number)
  return h * 60 + m
}

for (const [day, hour, ny, ams, expected] of [
  [26, 14, 10, 15, true],
  [29, 13, 9, 15, true],
  [30, 14, 10, 16, true],
  [29, 15, 11, 17, false]
]) {
  const start = new Date(Date.UTC(2027, 2, day, hour))
  const end = new Date(start.getTime() + 45 * 60000)
  const windows = [['America/New_York', 9, 11], ['Europe/Amsterdam', 15, 17]]
  const times = windows.map(([zone]) => minutes(start, zone))
  assert.deepEqual(times, [ny * 60, ams * 60])
  const fits = windows.every(([zone, from, to], i) =>
    times[i] >= from * 60 && minutes(end, zone) <= to * 60)
  assert.equal(fits, expected)
  console.log(start.toISOString(), ny + ':00 NY', ams + ':00 Amsterdam', fits ? 'fits' : 'outside availability')
}
