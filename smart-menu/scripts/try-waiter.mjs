// Talks to the running local server: node scripts/try-waiter.mjs
const tries = [
  ['en', ['milk'], 'I will have two tavë kosi and one grilled trout please'],
  ['sq', [], 'We are two, something to share, no meat'],
  ['en', [], 'Cosa mi consiglia con il trilece?'],
  ['sq', [], 'a keni parkim?'],
  ['sq', [], 'Diçka e lehtë, pa qumësht'],
  ['sq', [], 'Tavolinë për 4, të shtunën në darkë'],
  ['sq', [], 'kam alergji nga arrat, çfarë të ha?'],
]
for (const [lang, needs, text] of tries) {
  const t = Date.now()
  const r = await fetch('http://localhost:5180/api/waiter', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang, needs, messages: [{ role: 'user', text }] }) })
  console.log(r.status, Date.now() - t + 'ms', JSON.stringify(await r.json()))
}
