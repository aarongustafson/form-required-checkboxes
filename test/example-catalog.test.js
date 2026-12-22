import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('publishes the complete ordered checkbox walkthrough without inline document defaults', () => {
	const catalog = JSON.parse(readFileSync('examples/catalog.json', 'utf8'));
	expect(catalog.examples.map(({ id }) => id)).toEqual([
		'choose-three-skills',
		'native-validation',
		'require-two-to-four',
		'optional-maximum',
		'custom-messages',
		'shared-messages',
		'live-state',
		'spanish-messages',
		'french-messages',
		'manual-registration',
		'guarded-registration',
	]);
	for (const [id, lang] of [
		['spanish-messages', 'es'],
		['french-messages', 'fr'],
	])
		expect(catalog.examples.find((example) => example.id === id).lang).toBe(
			lang,
		);
	for (const id of [
		'shared-messages',
		'manual-registration',
		'guarded-registration',
	])
		expect(
			catalog.examples.find((example) => example.id === id).storybook,
		).toBe(false);
	const state = catalog.examples.find(
		(example) => example.id === 'live-state',
	);
	expect(state.behavior).toContain('export function mount(root)');
	const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
	expect(pkg.exports['./examples/catalog.json']).toBe(
		'./examples/catalog.json',
	);
	expect(pkg.files).toContain('examples/form-behavior.js');
	expect(catalog.publicFiles).toContain('translations.js');
});
