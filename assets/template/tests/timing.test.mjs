import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, minutes, outcome, arrivalText } from '../public/timing.js';

const leg = {
  arriveBy:'18:05', bufferMinutes:15,
  estimates:{transit:{minutes:32, checkedAt:'2026-11-20'}, taxi:{minutes:15, checkedAt:'2026-11-20'}}
};
test('leaving late is different from arriving late', () => {
  const trip = compare(leg, '17:20', 'transit');
  assert.equal(arrivalText(trip),'17:52');
  assert.equal(trip.margin,13);
  assert.equal(outcome(trip),'缓冲差 2 分钟');
  assert.equal(compare(leg, '17:18', 'transit').spare,0);
  assert.equal(compare(leg, '17:20', 'taxi').spare,15);
  assert.equal(compare(leg, '17:35', 'taxi').spare,0);
  assert.equal(compare(leg, '17:36', 'taxi').spare,-1);
  assert.equal(outcome(compare(leg, '17:51', 'taxi')),'预计晚到 1 分钟');
  assert.equal(arrivalText(compare(leg,'23:56','taxi')),'次日 00:11');
});
test('missing evidence, invalid clocks and missing buffer do not become zero', () => {
  for(const value of ['24:00','17:60','-1:00','',null]) assert.equal(minutes(value),null);
  for(const broken of [{bufferMinutes:undefined},{estimates:{}},{estimates:{taxi:{minutes:15}}}])
    assert.equal(compare({...leg,...broken},'17:20','taxi'),null);
  assert.equal(compare({...leg,bufferMinutes:0},'17:50','taxi').spare,0);
});
