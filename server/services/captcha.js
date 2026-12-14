const crypto = require('crypto');

const challenges = new Map();
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function prune() {
  const now = Date.now();
  for (const [id, row] of challenges) {
    if (row.expires <= now) challenges.delete(id);
  }
  while (challenges.size > 500) {
    const oldest = challenges.keys().next().value;
    challenges.delete(oldest);
  }
}

function svg(code) {
  const letters = code
    .split('')
    .map((char, index) => {
      const x = 16 + index * 28;
      const y = 36 + crypto.randomInt(-3, 4);
      const rotate = crypto.randomInt(-16, 17);
      return `<text x="${x}" y="${y}" fill="#0F5C4C" font-size="28" font-family="Georgia, serif" transform="rotate(${rotate} ${x} ${y})">${char}</text>`;
    })
    .join('');
  const lines = Array.from({ length: 5 }, () => {
    const x1 = crypto.randomInt(0, 160);
    const y1 = crypto.randomInt(0, 56);
    const x2 = crypto.randomInt(0, 160);
    const y2 = crypto.randomInt(0, 56);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b7cdc4" stroke-width="1" />`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="56" viewBox="0 0 160 56"><rect width="160" height="56" fill="#f4f7f5"/>${lines}${letters}</svg>`;
}

function createCaptcha() {
  prune();
  let code = '';
  for (let index = 0; index < 5; index += 1) {
    code += alphabet[crypto.randomInt(alphabet.length)];
  }
  const id = crypto.randomBytes(16).toString('hex');
  challenges.set(id, { answer: code, expires: Date.now() + 10 * 60 * 1000 });
  return { id, image: svg(code) };
}

function verifyCaptcha(id, answer) {
  const key = String(id || '');
  const row = challenges.get(key);
  challenges.delete(key);
  if (!row || row.expires <= Date.now()) return false;
  return String(answer || '').trim().toUpperCase() === row.answer;
}

module.exports = { createCaptcha, verifyCaptcha };
