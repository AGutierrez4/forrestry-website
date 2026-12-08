// Live check (website staging, www.forrestry.dev): v2 pages, words in the HTML, redirects, buttons, contact form into the OTM Sales Platform. No AI.
import { chromium } from 'playwright';
const { SB_URL, SB_SECRET } = process.env;
const BYPASS = JSON.parse(process.env.BYPASS || '{}');
const K = BYPASS['www.forrestry.dev'] ?? '';
const SITE = 'https://www.forrestry.dev';
const H = { 'x-vercel-protection-bypass': K };
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log(`${c ? 'PASS' : 'FAIL'} ${m}`); };
const svc = async (path, method = 'GET') => { const r = await fetch(`${SB_URL}${path}`, { method, headers: { apikey: SB_SECRET, Authorization: `Bearer ${SB_SECRET}` } }); const t = await r.text(); return t ? JSON.parse(t) : null; };
const pages = { '/': 'Teach once. Sell to the whole room.', '/how-it-works': 'Four products. One business brain.', '/sales-platform': 'The home base for every launch.', '/funnelstudio': 'Talk through your offer.', '/audienceanswered': 'Be the one who answered their question.', '/brandstory': 'A website that makes your customer the hero.', '/for/coaches': 'Fill the room. Enroll the program.', '/for/consultants': 'Let your expertise do the first meeting.', '/for/vibe-coders': 'You shipped the app.', '/for/agencies': 'Every client. One platform.', '/pricing': 'One subscription. Every product.', '/about': 'Built by a founder who hit the wall', '/contact': 'Talk to a person.', '/learning-center': 'Answers for people who sell by teaching.', '/privacy': 'Privacy Policy', '/terms': 'Terms of Service', '/acceptable-use': 'Acceptable Use Policy' };
const stamp = Date.now(); const email = `success+site-contact-${stamp}@simulator.amazonses.com`;
const b = await chromium.launch();
try {
  for (const [path, h1] of Object.entries(pages)) {
    const r = await fetch(SITE + path, { headers: H });
    const html = await r.text();
    ok(r.status === 200 && html.includes(h1.replace(/’/g, '’')) && /noindex/.test(r.headers.get('x-robots-tag') ?? ''), `${path}: live, headline in the HTML without JavaScript, noindex`);
  }
  const home = await (await fetch(SITE + '/', { headers: H })).text();
  ok(home.includes('$197') && home.includes('$347') && !home.includes('$97/mo') && !home.includes('buy.stripe.com'), 'home: new prices, no old $97 price or Payment Link');
  ok(home.includes('https://account.forrestry.dev/signup?return_to=') && home.includes('https://account.forrestry.dev/signin'), 'buttons go to the staging account app (sign up, then plan choice)');
  ok(!/<script[^>]+type="module"/.test(home), 'home ships no JavaScript bundle');
  for (const [from, to] of [['/funnel-studio', '/funnelstudio'], ['/masterclass', '/'], ['/crm', '/sales-platform']]) {
    const r = await fetch(SITE + from, { headers: H, redirect: 'manual' });
    ok([301, 308].includes(r.status) && (r.headers.get('location') ?? '').replace(SITE, '').replace(/\/$/, '') === to.replace(/\/$/, ''), `${from} redirects to ${to} (${r.status} ${r.headers.get('location')})`);
  }
  // Owner feedback 2026-12-08.
  const brit = /\b(colour|enrol\b|enrolment|centre|honour|labelled|organis|recognis|favour|behaviour|licence|cancelled|programme|analyse|catalogue|whilst)/i;
  let britHits = [];
  for (const path of Object.keys(pages)) { const t = (await (await fetch(SITE + path, { headers: H })).text()).replace(/<[^>]+>/g, ' '); const m = t.match(brit); if (m) britHits.push(`${path}: ${m[0]}`); }
  ok(britHits.length === 0, `U.S. English on every page (${britHits.join(', ') || 'no British spellings'})`);
  const pg = await b.newContext({ viewport: { width: 1440, height: 900 }, extraHTTPHeaders: { ...H, 'x-vercel-set-bypass-cookie': 'samesitenone' } });
  const d = await pg.newPage();
  await d.goto(SITE + '/');
  const cards = await d.locator('a.card').allInnerTexts();
  ok(cards.length === 4 && cards.every((c) => !/by\s*forrestry\.ai/.test(c)), 'home product cards: wordmarks without "by forrestry.ai"');
  ok((await d.locator('main p .wm').count()) === 0, 'no wordmarks inside paragraph text');
  const natural = await d.locator('a.card .wm-p').first().evaluate((e) => getComputedStyle(e).color);
  ok(natural === 'rgb(15, 23, 42)', `Explore links keep the wordmark's own colors (${natural})`);
  for (const [path, want] of [['/funnelstudio', 'rgb(79, 70, 229)'], ['/audienceanswered', 'rgb(56, 189, 248)'], ['/brandstory', 'rgb(251, 146, 60)'], ['/sales-platform', 'rgb(16, 185, 129)']]) {
    await d.goto(SITE + path);
    const bg = await d.locator('main .btn-primary').first().evaluate((e) => getComputedStyle(e).backgroundColor);
    const by = await d.locator('main section').first().innerText();
    ok(bg === want && !/by\s*forrestry\.ai/.test(by), `${path}: accent buttons (${bg}) and a mark without the byline`);
  }
  await d.goto(SITE + '/how-it-works');
  ok((await d.locator('main section').first().locator('svg').count()) > 0 && /forrestry\.ai/.test(await d.locator('main section').first().innerText()), 'How it works: the forrestry.ai mark at the top');
  ok(!(await d.locator('header nav a[href="/learning-center"]').count()), 'Learning Center is out of the menu until new articles exist');
  const ctx = await b.newContext({ viewport: { width: 390, height: 860 }, extraHTTPHeaders: { ...H, 'x-vercel-set-bypass-cookie': 'samesitenone' } });
  const p = await ctx.newPage();
  await p.goto(SITE + '/');
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'phone: no sideways scrolling on home');
  await p.locator('label[for=menu-toggle]').click();
  ok(await p.getByRole('link', { name: 'Pricing' }).first().isVisible(), 'phone: the menu opens without JavaScript');
  await p.goto(SITE + '/contact?topic=agency');
  ok((await p.locator('select[name=topic]').inputValue()) === 'Agency plan', 'contact: agency links pick the Agency topic');
  await p.fill('input[name=first_name]', 'Website Check');
  await p.fill('input[name=email]', email);
  await p.fill('textarea[name=message]', 'Live check of the website contact form.');
  await Promise.all([p.waitForURL(/contact\/thanks/, { timeout: 20000 }).catch(() => null), p.click('button[type=submit]')]);
  const body = await p.locator('body').innerText().catch(() => '');
  ok(/Thanks, we got your message/.test(body) && /\/contact\/thanks/.test(p.url()), `contact: the visitor sees the thank-you (${body.slice(0, 60).replace(/\s+/g, ' ')})`);
  let c = [];
  for (let i = 0; i < 6 && !c.length; i++) { c = await svc(`/rest/v1/crm_contacts?email=eq.${encodeURIComponent(email)}&select=id,first_name,brand_id`); if (!c.length) await new Promise((x) => setTimeout(x, 2000)); }
  ok(c.length === 1 && c[0].first_name === 'Website Check' && c[0].brand_id === '8b95cd93-ac93-442d-bb6c-8e82c3be3d44', 'contact: the message is a contact in your staging OTM Sales Platform (Forrestry.ai brand)');
  if (c[0]) await svc(`/rest/v1/crm_contacts?id=eq.${c[0].id}`, 'DELETE');
} catch (e) { fails++; console.log('FAIL error ' + e.message); } finally { await b.close(); console.log(fails ? `${fails} failed` : 'all passed'); }
