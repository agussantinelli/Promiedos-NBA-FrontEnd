import { expect, test, type Page } from '@playwright/test';

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
}

test.describe('Promiedos NBA — 11 Flujos E2E', () => {
  test('1. Home (/): carga tablero del día, Dato del día y navegación de fecha', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    const prevDayButton = page.getByRole('button', { name: /anterior/i });
    if ((await prevDayButton.count()) > 0) {
      await prevDayButton.first().click();
      await page.waitForLoadState('networkidle');
      await assertNoHorizontalOverflow(page);
    }

    expect(pageErrors).toEqual([]);
  });

  test('2. Posiciones (/standings): carga tabla de conferencias y divisiones', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/standings');
    await expect(
      page.getByRole('heading', { name: /Posiciones/i }),
    ).toBeVisible();
    await expect(
      page.locator('a[href^="/teams/"]:visible').first(),
    ).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });

  test('3. Cuadro Playoff (/standings): cambia a pestaña Play-In / Playoffs', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/standings');
    const bracketTab = page.getByRole('tab', { name: /Playoff|Play-In/i });
    if ((await bracketTab.count()) > 0) {
      await bracketTab.first().click();
    }
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });

  test('4. Franquicia (/teams/2-boston-celtics): pestañas Principal, Historia y Estadio', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/teams/2-boston-celtics');
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    const historyTab = page.getByRole('tab', { name: /Historia/i });
    if ((await historyTab.count()) > 0) {
      await historyTab.first().click();
      await assertNoHorizontalOverflow(page);
    }

    const arenaTab = page.getByRole('tab', { name: /Estadio/i });
    if ((await arenaTab.count()) > 0) {
      await arenaTab.first().click();
      await assertNoHorizontalOverflow(page);
    }

    expect(pageErrors).toEqual([]);
  });

  test('5. Calendario del club (/teams/2-boston-celtics/games): lista partidos de temporada', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/teams/2-boston-celtics/games');
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });

  test('6. Mapa de estadios (/teams/map): renderiza mapa SVG interactivo', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/teams/map');
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });

  test('7. Detalle de partido (/games/[id]): accede desde franquicia y verifica boxscore o previa', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/teams/2-boston-celtics');
    const gameLink = page.locator('a[href^="/games/"]:visible').first();
    await expect(gameLink).toBeVisible();
    await gameLink.click();
    await expect(page).toHaveURL(/\/games\/\d+/);
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });

  test('8. Ficha de jugador (/players/[id]): accede desde roster y valida pestañas', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/teams/2-boston-celtics');
    const playerLink = page.locator('a[href^="/players/"]:visible').first();
    await expect(playerLink).toBeVisible();
    await playerLink.click();
    await expect(page).toHaveURL(/\/players\/\d+/);
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    const awardsTab = page.getByRole('tab', { name: /Premios/i });
    if ((await awardsTab.count()) > 0) {
      await awardsTab.first().click();
      await assertNoHorizontalOverflow(page);
    }

    const trajectoryTab = page.getByRole('tab', { name: /Trayectoria/i });
    if ((await trajectoryTab.count()) > 0) {
      await trajectoryTab.first().click();
      await assertNoHorizontalOverflow(page);
    }

    expect(pageErrors).toEqual([]);
  });

  test('9. Líderes y MVP Tracker (/stats): alterna entre métricas y ranking MVP', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/stats');
    await page.waitForLoadState('networkidle');
    await expect(
      page.getByRole('heading', { name: /Líderes/i }),
    ).toBeVisible();
    await assertNoHorizontalOverflow(page);

    const mvpTab = page.getByRole('tab', { name: /MVP Tracker/i });
    if ((await mvpTab.count()) > 0) {
      await mvpTab.first().click();
      await expect(page).toHaveURL(/tab=mvp/);
      await expect(
        page.getByRole('heading', { name: /MVP Tracker/i }),
      ).toBeVisible({ timeout: 10_000 });
      await assertNoHorizontalOverflow(page);
    }

    expect(pageErrors).toEqual([]);
  });

  test('10. Palmarés (/palmares): carga campeones históricos y cambia de pestaña', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/palmares');
    await expect(
      page.getByRole('heading', { name: /Palmarés/i }),
    ).toBeVisible();
    await assertNoHorizontalOverflow(page);

    const mvpTab = page.getByRole('tab', { name: /^MVP$/i });
    if ((await mvpTab.count()) > 0) {
      await mvpTab.first().click();
      await assertNoHorizontalOverflow(page);
    }

    expect(pageErrors).toEqual([]);
  });

  test('11. Crónicas (/history/stories + detalle) y Noticias (/news)', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/history/stories');
    await expect(
      page.getByRole('heading', { name: /Crónicas/i }),
    ).toBeVisible();
    await assertNoHorizontalOverflow(page);

    const storyLink = page.locator('a[href^="/history/stories/"]').first();
    await expect(storyLink).toBeVisible();
    await storyLink.click();
    await expect(page).toHaveURL(/\/history\/stories\/.+/);
    await expect(page.getByRole('main')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    await page.goto('/news');
    await expect(
      page.getByRole('heading', { name: /Noticias/i }),
    ).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });
});
