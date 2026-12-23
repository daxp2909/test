const { test, expect } = require('@playwright/test');

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/daxp2909@gmail.com';
let submissions;
let respond;

test.beforeEach(async ({ page }) => {
    submissions = 0;
    // Block all third-party requests so tests never send mail or record analytics.
    await page.route(url => url.hostname !== 'localhost', route => route.abort());
    await page.route(FORM_ENDPOINT, route => {
        submissions += 1;
        return respond(route);
    });
    await page.goto('/');
});

async function submitForm(page) {
    await page.getByLabel('Your name').fill('Test Visitor');
    await page.getByLabel('Your email').fill('visitor@example.com');
    await page.getByLabel('Your message').fill('Hello');
    await page.getByRole('button', { name: 'Send Message' }).click();
}

const reply = (status, body) => route => route.fulfill({
    status,
    json: body,
    headers: { 'access-control-allow-origin': '*' },
});

test('internal links and local files resolve', async ({ page, request }) => {
    const refs = await page.locator('[href], [src]').evaluateAll(elements =>
        elements.map(el => el.getAttribute('href') || el.getAttribute('src')));
    for (const ref of refs) {
        if (ref.startsWith('#')) {
            await expect(page.locator(`[id="${ref.slice(1)}"]`), ref).toHaveCount(1);
        } else if (!/^(https?|mailto):/.test(ref)) {
            expect((await request.get(ref)).status(), ref).toBe(200);
        }
    }
});

test('email link opens a message to the right address', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'daxp2909@gmail.com' }))
        .toHaveAttribute('href', 'mailto:daxp2909@gmail.com');
});

test('accepted message shows success and clears the form', async ({ page }) => {
    respond = reply(200, { success: 'true' });
    await submitForm(page);
    await expect(page.locator('#form-status')).toHaveClass('success');
    await expect(page.getByLabel('Your message')).toHaveValue('');
});

for (const [name, handler] of [
    ['rejected with a 200 status', reply(200, { success: 'false', message: 'Needs activation' })],
    ['server error', reply(500, { message: 'Broken' })],
    ['network failure', route => route.abort()],
]) {
    test(`${name} shows an error and keeps the message`, async ({ page }) => {
        respond = handler;
        await submitForm(page);
        await expect(page.locator('#form-status')).toHaveClass('error');
        await expect(page.getByLabel('Your message')).toHaveValue('Hello');
        await expect(page.getByRole('button', { name: 'Send Message' })).toBeEnabled();
    });
}

test('a later failure replaces an earlier success', async ({ page }) => {
    respond = reply(200, { success: 'true' });
    await submitForm(page);
    await expect(page.locator('#form-status')).toHaveClass('success');
    respond = reply(500, {});
    await submitForm(page);
    await expect(page.locator('#form-status')).toHaveClass('error');
});

test('cannot be submitted twice while sending', async ({ page }) => {
    let release;
    const held = new Promise(resolve => { release = resolve; });
    respond = async route => {
        await held;
        return reply(200, { success: 'true' })(route);
    };
    await submitForm(page);
    await expect(page.getByRole('button', { name: 'Send Message' })).toBeDisabled();
    await page.locator('#contact-form').evaluate(form => form.dispatchEvent(
        new Event('submit', { cancelable: true, bubbles: true })));
    release();
    await expect(page.locator('#form-status')).toHaveClass('success');
    expect(submissions).toBe(1);
});
