
const test = require('node:test');
const assert = require('node:assert/strict');

const { findClashes } = require('../src/findClashes');

test('No sessions should return an empty list', () => {
    const sessions = [];

    assert.deepEqual(findClashes(sessions), []);
});

test('Two overlapping sessions in the same room should return one pair', () => {
    const sessionA = {
        room: 'A',
        day: 'Monday',
        start: 540,
        end: 600
    };

    const sessionB = {
        room: 'A',
        day: 'Monday',
        start: 570,
        end: 630
    };

    const result = findClashes([sessionA, sessionB]);

    assert.equal(result.length, 1);
    assert.deepEqual(result[0], [sessionA, sessionB]);
});

test('Back-to-back sessions should not clash', () => {
    const sessionA = {
        room: 'A',
        day: 'Monday',
        start: 540,
        end: 600
    };

    const sessionB = {
        room: 'A',
        day: 'Monday',
        start: 600,
        end: 660
    };

    assert.deepEqual(findClashes([sessionA, sessionB]), []);
});

test('Each clashing pair should appear only once', () => {
    const sessionA = {
        room: 'A',
        day: 'Monday',
        start: 540,
        end: 600
    };

    const sessionB = {
        room: 'A',
        day: 'Monday',
        start: 570,
        end: 630
    };

    const result = findClashes([sessionA, sessionB]);

    assert.equal(result.length, 1);
    assert.deepEqual(result, [[sessionA, sessionB]]);
});
