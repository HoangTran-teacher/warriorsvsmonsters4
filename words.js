/* words.js - game "Hiệp sĩ diệt quái" – Bài: Thành phố & Where were you last summer? (was/were).
   words: w = từ, e = emoji, vi = nghĩa. fills: câu chọn đáp án. tfills: câu gõ từ. mist: câu sai (i = vị trí từ sai, bắt đầu từ 0; fix = từ đúng). */
const CT = [
  { w: 'Bangkok', e: '🛕', vi: 'Băng Cốc (Thái Lan)' }, { w: 'London', e: '🎡', vi: 'Luân Đôn (Anh)' },
  { w: 'Sydney', e: '🎭', vi: 'Xít-ni (Úc)' }, { w: 'Tokyo', e: '🗼', vi: 'Tô-ky-ô (Nhật Bản)' }
];
const DATA = {
  title: 'Hiệp sĩ diệt quái – Thành phố',
  hint: 'Câu hỏi: Where were you last summer? – I was in ...',
  scramble: true,
  words: [...CT, { w: 'last summer', e: '☀️', vi: 'mùa hè năm ngoái' }, { w: 'last weekend', e: '📅', vi: 'cuối tuần trước' }],
  pools: { cities: CT.map(o => o.w) },
  fills: [
    ...CT.map(o => ({ s: 'Where were you last summer? – I was in ___.', a: o.w, e: o.e, h: o.vi, p: 'cities' })),
    ...CT.map(o => ({ s: 'Where were you last weekend? – I was in ___.', a: o.w, e: o.e, h: o.vi, p: 'cities' })),
    { s: 'I ___ in Tokyo last summer.', a: 'was', ops: ['was', 'were', 'am', 'is'] },
    { s: 'We ___ in London last weekend.', a: 'were', ops: ['were', 'was', 'are', 'is'] },
    { s: 'Where ___ you last weekend?', a: 'were', ops: ['were', 'was', 'did', 'are'] },
    { s: 'Where ___ she last summer?', a: 'was', ops: ['was', 'were', 'did', 'is'] },
    { s: 'They ___ in Sydney last summer.', a: 'were', ops: ['were', 'was', 'are', 'is'] },
    { s: 'He ___ in Bangkok last weekend.', a: 'was', ops: ['was', 'were', 'is', 'am'] },
    { s: 'I was in Bangkok ___ summer.', a: 'last', ops: ['last', 'next', 'ago', 'in'] }
  ],
  tfills: [
    { s: 'Where ___ you last summer?', a: ['were'], h: '(be ➜ quá khứ)' }, { s: 'I ___ in Tokyo last summer.', a: ['was'], h: '(be ➜ quá khứ)' },
    { s: 'We ___ in London last weekend.', a: ['were'], h: '(be ➜ quá khứ)' }, { s: 'She ___ in Sydney last summer.', a: ['was'], h: '(be ➜ quá khứ)' },
    { s: 'Where were you last summer? – I was in ___.', a: ['Bangkok'], h: '(thủ đô Thái Lan)' }, { s: 'Where were you last weekend? – I was in ___.', a: ['London'], h: '(thủ đô nước Anh)' },
    { s: 'Where were you last summer? – I was in ___.', a: ['Tokyo'], h: '(thủ đô Nhật Bản)' }, { s: 'Where were you last weekend? – I was in ___.', a: ['Sydney'], h: '(thành phố của Úc)' },
    { s: 'Were you in London? – Yes, I ___.', a: ['was'] }, { s: 'Were you in Tokyo? – No, I ___.', a: ['wasn\'t', 'was not'] }
  ],
  mist: [
    { s: 'Where was you last summer?', i: 1, fix: 'were' }, { s: 'I were in Tokyo last summer.', i: 1, fix: 'was' },
    { s: 'We was in London last weekend.', i: 1, fix: 'were' }, { s: 'She were in Sydney last summer.', i: 1, fix: 'was' },
    { s: 'Where are you last weekend?', i: 1, fix: 'were' }, { s: 'I was on Bangkok last summer.', i: 2, fix: 'in' },
    { s: 'They was in Tokyo last weekend.', i: 1, fix: 'were' }, { s: 'I am in London last summer.', i: 1, fix: 'was' },
    { s: 'Where were you last summer? I were in Sydney.', i: 6, fix: 'was' }
  ]
};
