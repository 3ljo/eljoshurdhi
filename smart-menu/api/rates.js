import { getRates } from './_rates.js'

export async function GET() {
  return Response.json(await getRates(), { headers: { 'cache-control': 'public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400' } })
}
