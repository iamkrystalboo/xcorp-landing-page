import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:5173';

async function verifyCSSVariables(page) {
  const bodyBg = await page.evaluate(() =>
    getComputedStyle(document.body).getPropertyValue('--bg-primary').trim()
  );
  expect(bodyBg).toBeTruthy();
}

// ── Homepage ─────────────────────────────────────────────
test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
  });

  test('should render hero with title, CTA, and microcopy', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Still juggling Excel, Slack');
    await expect(page.getByText('XCorp replaces your scattered stack')).toBeVisible();
    await expect(page.locator('a').filter({ hasText: 'Start Free for 30 Days' }).first()).toBeVisible();
    await expect(page.locator('a').filter({ hasText: 'Watch a 3-minute demo' }).first()).toBeVisible();
    await expect(page.getByText('Setup in under 10 min')).toBeVisible();
  });

  test('should render problem section cards', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);

    const cards = page.locator('section').filter({ hasText: 'The problem' }).locator('.card');
    await expect(cards.first()).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Too many logins' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Reporting takes forever' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Nothing talks to each other' })).toBeVisible();
  });

  test('should render solution product cards', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.waitForTimeout(500);

    await expect(page.locator('h3').filter({ hasText: 'Goals & Performance' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Project & Task Management' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'HR & People' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Automation' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'AI Assistant' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Analytics' })).toBeVisible();
  });

  test('should render social proof section', async ({ page }) => {
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    for (let i = 0; i < 8; i++) {
      await page.evaluate(() => window.scrollBy(0, 600));
      await page.waitForTimeout(200);
    }

    await expect(page.getByText('Companies using XCorp')).toBeVisible();
    await expect(page.getByText('Reduction in reporting time')).toBeVisible();
    await expect(page.getByText('Average satisfaction score')).toBeVisible();
    await expect(page.getByText('Max cost savings vs. old stack')).toBeVisible();
    await expect(page.getByText('XCorp replaced Asana')).toBeVisible();
  });

  test('should render persona paths section', async ({ page }) => {
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    for (let i = 0; i < 12; i++) {
      await page.evaluate(() => window.scrollBy(0, 600));
      await page.waitForTimeout(200);
    }

    await expect(page.getByText('HR without spreadsheets')).toBeVisible();
    await expect(page.getByText('Projects that actually ship')).toBeVisible();
    await expect(page.getByText('One dashboard to lead')).toBeVisible();
  });

  test('should render pricing teaser section', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    await expect(page.getByText('Simple, transparent pricing')).toBeVisible();
    await expect(page.getByText('Start free. Pay only')).toBeVisible();
  });

  test('should render final CTA section', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    await expect(page.locator('h2').filter({ hasText: 'Stop switching tabs' })).toBeVisible();
    const trialBtn = page.locator('section').filter({ hasText: 'Stop switching' }).locator('a').filter({ hasText: 'Start Free' });
    await expect(trialBtn).toBeVisible();
  });
});

// ── Navigation ───────────────────────────────────────────
test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
  });

  test('should render navbar with logo and links', async ({ page }) => {
    const logo = page.locator('header a img[alt="XCorp"]');
    await expect(logo).toBeVisible();
    await expect(page.locator('nav').filter({ hasText: 'Products' }).first()).toBeVisible();
    await expect(page.locator('nav').filter({ hasText: 'Pricing' }).first()).toBeVisible();
    await expect(page.locator('a').filter({ hasText: 'Log in' })).toBeVisible();
    await expect(page.locator('header a').filter({ hasText: 'Start Free Trial' })).toBeVisible();
  });

  test('should navigate to /pricing via navbar', async ({ page }) => {
    await page.locator('a').filter({ hasText: 'Pricing' }).first().click();
    await page.waitForURL('**/pricing');
    await expect(page.locator('h1')).toContainText('pricing');
  });

  test('should navigate to /products via dropdown', async ({ page }) => {
    await page.locator('button').filter({ hasText: 'Products' }).hover();
    await page.waitForTimeout(300);
    const viewAll = page.locator('a').filter({ hasText: 'View all features' }).first();
    await expect(viewAll).toBeVisible();
    await viewAll.click();
    await page.waitForURL('**/products');
    await expect(page.getByText('Five powerful modules')).toBeVisible();
  });

  test('should navigate to /solutions via dropdown', async ({ page }) => {
    await page.locator('button').filter({ hasText: 'Solutions' }).hover();
    await page.waitForTimeout(300);
    const header = page.locator('header');
    await expect(header.locator('a').filter({ hasText: 'HR Teams' })).toBeVisible();
  });

  test('should open and close mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.locator('button[aria-label="Open menu"]').click();
    await expect(page.locator('button[aria-label="Close menu"]')).toBeVisible();
    const drawer = page.locator('.fixed.inset-0.z-50');
    await expect(drawer.locator('text=Products')).toBeVisible();
    await expect(drawer.locator('text=Pricing')).toBeVisible();
    await expect(drawer.locator('text=Log in')).toBeVisible();
    await page.locator('button[aria-label="Close menu"]').click();
    await expect(page.locator('button[aria-label="Close menu"]')).not.toBeVisible();
  });
});

// ── Footer ───────────────────────────────────────────────
test.describe('Footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
  });

  test('should render footer with all link columns', async ({ page }) => {
    const footer = page.locator('footer');
    await expect(footer.locator('text=XCorp').first()).toBeVisible();
    await expect(footer.locator('text=Goals & OKR')).toBeVisible();
    await expect(footer.locator('text=Pricing')).toBeVisible();
    await expect(footer.locator('text=For HR Teams')).toBeVisible();
    await expect(footer.locator('text=Help Center')).toBeVisible();
    await expect(footer.locator('text=Blog')).toBeVisible();
    await expect(footer.locator('text=Contact Sales')).toBeVisible();
    await expect(footer.locator('text=Schedule Demo')).toBeVisible();
  });

  test('should show copyright and policy links', async ({ page }) => {
    const footer = page.locator('footer');
    await expect(footer.locator('text=2026 XCorp. All rights reserved.')).toBeVisible();
    await expect(footer.locator('text=Privacy Policy')).toBeVisible();
    await expect(footer.locator('text=Terms of Service')).toBeVisible();
  });
});

// ── Pages ────────────────────────────────────────────────
test.describe('Page routing and rendering', () => {
  const pages = [
    '/', '/products', '/solutions', '/pricing', '/customers', '/about',
    '/login', '/signup', '/demo', '/security', '/contact-sales',
    '/resources/help', '/resources/integrations', '/resources/blog',
    '/policy/privacy', '/policy/terms', '/nonexistent-page',
  ];

  for (const route of pages) {
    test(`should render ${route}`, async ({ page }) => {
      await page.goto(BASE + route);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('body')).not.toBeEmpty();
      await expect(page.locator('#root')).not.toBeEmpty();
      await verifyCSSVariables(page);
    });
  }

  test('should show 404 page', async ({ page }) => {
    await page.goto(BASE + '/random/nonexistent');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Page not found')).toBeVisible();
    await expect(page.locator('text=404')).toBeVisible();
    await expect(page.locator('a').filter({ hasText: 'Back to home' })).toBeVisible();
  });
});

// ── Pricing ──────────────────────────────────────────────
test.describe('Pricing page features', () => {
  test('should render all pricing plans', async ({ page }) => {
    await page.goto(BASE + '/pricing');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h3').filter({ hasText: 'Basic Ops' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Full Ops' })).toBeVisible();
    await expect(page.locator('h3').filter({ hasText: 'Advanced Ops' })).toBeVisible();
  });

  test('should toggle annual/monthly', async ({ page }) => {
    await page.goto(BASE + '/pricing');
    await page.waitForLoadState('networkidle');
    const toggle = page.locator('button[aria-label="Toggle annual billing"]');
    await toggle.click();
    await page.waitForTimeout(300);
    await expect(page.locator('text=Save 20%')).toBeVisible();
  });

  test('should render FAQ accordion', async ({ page }) => {
    await page.goto(BASE + '/pricing');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    await expect(page.locator('text=Frequently asked questions')).toBeVisible();
  });
});

// ── CSS / Styling ─────────────────────────────────────────
test.describe('CSS and styling', () => {
  test('should have correct CSS variables', async ({ page }) => {
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
    const vars = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return {
        bgPrimary: style.getPropertyValue('--bg-primary').trim(),
        textPrimary: style.getPropertyValue('--text-primary').trim(),
        accent: style.getPropertyValue('--accent').trim(),
        border: style.getPropertyValue('--border').trim(),
      };
    });
    expect(vars.bgPrimary).toBe('#FFFFFF');
    expect(vars.textPrimary).toBe('#111827');
    expect(vars.accent).toBe('#2563EB');
    expect(vars.border).toBe('#E5E7EB');
  });

  test('should render section-badge, card, and btn-primary', async ({ page }) => {
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.section-badge').first()).toBeVisible();
    await expect(page.locator('.btn-primary').first()).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);
    await expect(page.locator('.card').first()).toBeVisible();
  });
});

// ── Auth pages ────────────────────────────────────────────
test.describe('Auth pages', () => {
  test('signup page has form', async ({ page }) => {
    await page.goto(BASE + '/signup');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1').filter({ hasText: 'Start your free' })).toBeVisible();
    await expect(page.locator('input').first()).toBeVisible();
  });

  test('login page has form', async ({ page }) => {
    await page.goto(BASE + '/login');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1').filter({ hasText: 'Welcome back' })).toBeVisible();
    await expect(page.locator('input').first()).toBeVisible();
  });
});

// ── Detail Pages ──────────────────────────────────────────
test.describe('Product detail pages', () => {
  for (const slug of ['okr', 'project', 'automation', 'hr', 'ai']) {
    test(`products/${slug}`, async ({ page }) => {
      await page.goto(BASE + `/products/${slug}`);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('body')).not.toBeEmpty();
      await verifyCSSVariables(page);
    });
  }
});

test.describe('Solution detail pages', () => {
  for (const slug of ['for-hr', 'for-pm', 'for-ceo']) {
    test(`solutions/${slug}`, async ({ page }) => {
      await page.goto(BASE + `/solutions/${slug}`);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('body')).not.toBeEmpty();
      await verifyCSSVariables(page);
    });
  }
});

// ── Responsive ─────────────────────────────────────────────
test.describe('Responsive layout', () => {
  test('tablet (768px)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('mobile (375px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(BASE + '/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('button[aria-label="Open menu"]')).toBeVisible();
    await expect(page.locator('nav').filter({ hasText: 'Products' }).first()).not.toBeVisible();
  });
});
