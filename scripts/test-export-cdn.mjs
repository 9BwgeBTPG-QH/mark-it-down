#!/usr/bin/env node
import assert from 'node:assert/strict';
import { faqCategories, faqJsonLd } from '../content/faq.ts';
import { privacySections } from '../content/privacy.ts';

for (const lang of ['en', 'ja']) {
  const thirdParty = privacySections[lang].find(section => section.id === 'third-party');
  const offline = faqCategories[lang].flatMap(category => category.items).find(question =>
    question.question === (lang === 'en' ? 'Can I use Mark It Down offline?' : 'オフラインでも使えますか？'));
  const answer = faqJsonLd[lang].mainEntity.find(item => item.name === offline.question).acceptedAnswer.text;
  const privacyText = JSON.stringify(thirdParty);
  const faqText = JSON.stringify(offline);
  for (const [surface, text] of [['privacy', privacyText], ['FAQ', faqText], ['FAQ JSON-LD', answer]]) {
    assert.match(text, /jsDelivr/i, `${lang} ${surface}: identifies the CDN`);
    assert.match(text, /self.contained/i, `${lang} ${surface}: covers self-contained HTML`);
    assert.match(text, /font|フォント/i, `${lang} ${surface}: explains the font dependency`);
  }
  assert.match(privacyText, lang === 'en' ? /open/i : /開/, `${lang} privacy: explains when the document connects`);
}
console.log('[test-export-cdn] EN/JA privacy, FAQ, and structured data disclose the export dependency');
