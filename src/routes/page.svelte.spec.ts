import { page } from '@vitest/browser/context';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
	it('recalculates the total from the per-serving cost when batch size changes', async () => {
		render(Page, { data: { posts: [] } });
		await page.getByText('Try a batch calculation').click();
		const total = page.getByRole('status');
		await expect.element(total).toHaveTextContent('Rp 7,500 for 1 serving');
		await page.getByRole('button', { name: '25', exact: true }).click();
		await expect.element(total).toHaveTextContent('Rp 187,500 for 25 servings');
		await page.getByRole('button', { name: '10', exact: true }).click();
		await expect.element(total).toHaveTextContent('Rp 75,000 for 10 servings');
	});
});
