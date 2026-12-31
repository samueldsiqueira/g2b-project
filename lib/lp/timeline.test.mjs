import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DOMAIN, yearToPct, tipAlign } from './timeline.ts';

test('domínio de 1995 a 2027', () => {
	assert.deepEqual(DOMAIN, { start: 1995, end: 2027 });
});

test('yearToPct', () => {
	assert.equal(yearToPct(1995), 0);
	assert.equal(yearToPct(2011), 50);
	assert.equal(yearToPct(2026), 96.875);
});

test('yearToPct limita nas pontas', () => {
	assert.equal(yearToPct(1990), 0);
	assert.equal(yearToPct(2030), 100);
});

test('tipAlign mantém a dica dentro do gráfico', () => {
	assert.equal(tipAlign(5), 'start');
	assert.equal(tipAlign(50), 'center');
	assert.equal(tipAlign(90), 'end');
});
