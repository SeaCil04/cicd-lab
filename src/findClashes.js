
const { hasClash } = require('./clash');

function findClashes(sessions) {
    const pairs = [];

    for (let i = 0; i < sessions.length; i++) {
        for (let j = i + 1; j < sessions.length; j++) {
            const a = sessions[i];
            const b = sessions[j];

            if (hasClash(a, b)) {
                pairs.push([a, b]);
            }
        }
    }

    return pairs;
}

module.exports = { findClashes };
