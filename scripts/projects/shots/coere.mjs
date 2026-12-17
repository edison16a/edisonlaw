/**
 * Coere: the home page of coere.ai, with the funding banner, the headline and the dashboard tiles.
 * Source: the live site at https://www.coere.ai. The dashboard it draws holds made up chats.
 * The site sits behind Vercel's bot check, which can turn a headless browser away. Then run the
 * site's own checkout (github.com/Coere-ai/frontend, `npm run dev`) and point COERE_URL at it,
 * for example COERE_URL=http://localhost:3210.
 */
const SITE = process.env.COERE_URL ?? 'https://www.coere.ai';

export async function capture({ openPage }) {
  const local = new URL(SITE).hostname === 'localhost';
  const page = await openPage({ width: 1440, height: 900, scale: 2, colorScheme: 'dark', local });
  await page.goto(SITE, { waitUntil: 'networkidle', timeout: 120_000 });
  await page.locator('h1').first().waitFor({ state: 'attached', timeout: 60_000 });
  // Turns down the cookie choice, which would sit over the dashboard tile.
  await page.getByRole('button', { name: 'Reject all' }).click({ timeout: 15_000 }).catch(() => {});
  // A dev server's own badge, from the site's checkout, is not part of the page.
  if (local) await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
  // The hero's background and tiles settle as they animate in.
  await page.waitForTimeout(6000);
  return { png: await page.screenshot(), quality: 0.92 };
}
