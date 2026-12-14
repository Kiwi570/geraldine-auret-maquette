/* Parcours propres à la maquette Géraldine Auret : panier (total, deux onglets, donnée abîmée, commande simulée),
   voir au mur (proportion à l'échelle), filtres des œuvres et de la boutique, visionneuse (ouverture, Échap), statuts des dates. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Panier : deux pièces, total exact, identique dans un second onglet. */
    await page.goto(BASE + '/boutique', { waitUntil: 'load' });
    await attendrePret(page);
    await page.evaluate(() => { try { localStorage.removeItem('ga:panier'); } catch {} });
    await page.reload({ waitUntil: 'load' }); await attendrePret(page);
    await page.locator('[data-ajouter="encre-1"]').click();
    await page.locator('[data-ajouter="ncv-3"]').click();
    await attendre(1200);
    const total = await page.locator('[data-panier-total]').textContent();
    if (!/760/.test((total || '').replace(/\s/g, ''))) R.echec('panier', `total affiché « ${total} » au lieu de 760 €`, { page: '/boutique', taille: '390×844' });
    const autre = await ctx.newPage();
    await autre.goto(BASE + '/boutique', { waitUntil: 'load' }); await attendrePret(autre);
    const nb = await autre.locator('[data-panier-nb]').textContent();
    if (nb.trim() !== '2') R.echec('panier', `le second onglet montre ${nb} pièce(s) au lieu de 2`, { page: '/boutique' });
    await autre.close();
    /* Commande simulée : le panier se vide, le message s'affiche. */
    await page.locator('[data-panier-ouvrir]').click();
    await page.locator('[data-panier-commander]').click();
    await attendre(300);
    if (await page.locator('[data-panier-message]').isHidden()) R.echec('panier', 'la commande simulée n’affiche pas son message', { page: '/boutique' });
    if ((await page.locator('[data-panier-nb]').textContent()).trim() !== '0') R.echec('panier', 'le panier n’est pas vidé après la commande', { page: '/boutique' });
    await page.keyboard.press('Escape');
    /* Donnée abîmée : le site ne bloque pas. */
    await page.evaluate(() => localStorage.setItem('ga:panier', '{abîmé'));
    await page.reload({ waitUntil: 'load' });
    if ((await attendrePret(page)) === 'jamais-pret') R.echec('panier', 'une donnée abîmée bloque le site', { page: '/boutique' });
    /* Voir au mur : BEYOND BLUE, 89 cm de large sur un mur de 400 cm = 22 % de sa largeur. */
    await page.goto(BASE + '/boutique?oeuvre=beyond-blue#mur', { waitUntil: 'load' }); await attendrePret(page);
    const part = await page.evaluate(() => { const s = document.querySelector('[data-mur-salon]').getBoundingClientRect(); const o = document.querySelector('[data-mur-oeuvre]').getBoundingClientRect(); return o.width / s.width; });
    if (Math.abs(part - 89 / 400) > 0.02) R.echec('voir-au-mur', `BEYOND BLUE occupe ${(part * 100).toFixed(1)} % du mur au lieu de ${(89 / 4).toFixed(1)} %`, { page: '/boutique' });
    /* Filtres de la boutique : « Encres » ne laisse que trois pièces. */
    await page.locator('.b-filtres [data-cat="encre"]').click(); await attendre(500);
    const enc = await page.locator('.b-carte:not(.cachee)').count();
    if (enc !== 3) R.echec('filtres', `le filtre Encres montre ${enc} pièce(s) au lieu de 3`, { page: '/boutique' });
    if (!/type=encre/.test(page.url())) R.echec('filtres', 'le filtre n’est pas gardé dans l’adresse', { page: '/boutique' });
    /* Œuvres : filtre par série et visionneuse. */
    await page.goto(BASE + '/oeuvres?serie=encres', { waitUntil: 'load' }); await attendrePret(page);
    const vis = await page.locator('.o-serie:not(.cachee)').count();
    if (vis !== 1) R.echec('filtres', `?serie=encres montre ${vis} série(s)`, { page: '/oeuvres' });
    await page.locator('.o-serie:not(.cachee) .o-ouvrir').first().click(); await attendre(400);
    if (await page.locator('#visionneuse').isHidden()) R.echec('visionneuse', 'la visionneuse ne s’ouvre pas', { page: '/oeuvres' });
    await page.keyboard.press('Escape'); await attendre(300);
    if (await page.locator('#visionneuse').isVisible()) R.echec('visionneuse', 'Échap ne ferme pas la visionneuse', { page: '/oeuvres' });
    /* Statuts : les expositions de 2024 et 2025 sont « Terminé ». */
    await page.goto(BASE + '/actualites', { waitUntil: 'load' }); await attendrePret(page);
    const st = await page.evaluate(() => [...document.querySelectorAll('.n-actu')].filter((li) => /2024|2025/.test(li.querySelector('.actu-dates').textContent)).map((li) => li.querySelector('[data-statut]').textContent));
    if (st.some((s) => s !== 'Terminé')) R.echec('statuts', `une date passée n’est pas « Terminé » : ${st.join(', ')}`, { page: '/actualites' });
  } finally { await ctx.close(); }
}
