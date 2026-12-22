import { readFileSync } from 'node:fs';
import { afterEach, expect, it, vi } from 'vitest';
import { mount as mountForm } from '../examples/form-behavior.js';
import { mount as mountState } from '../examples/live-state/behavior.js';

afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
});

function fixture(name) {
	const root = document.createElement('div');
	root.innerHTML = readFileSync(`examples/${name}/example.html`, 'utf8');
	document.body.append(root);
	return root;
}

it('scopes form feedback and restores its authored state on cleanup', () => {
	const first = fixture('spanish-messages');
	const second = fixture('spanish-messages');
	const group = first.querySelector('form-required-checkboxes');
	for (const checkbox of [...group.querySelectorAll('input')].slice(0, 2))
		checkbox.checked = true;
	group.refresh();
	const dispose = mountForm(first);
	const form = first.querySelector('form');
	const result = first.querySelector('.form-result');
	expect(group.valid).toBe(true);
	expect(form.checkValidity()).toBe(true);
	// Happy DOM does not implement :defined; browser tests cover that gate.
	vi.spyOn(group, 'matches').mockReturnValue(true);
	form.dispatchEvent(
		new Event('submit', { bubbles: true, cancelable: true }),
	);
	expect(result.hidden).toBe(false);
	expect(second.querySelector('.form-result').hidden).toBe(true);
	dispose();
	expect(result.hidden).toBe(true);
	form.dispatchEvent(
		new Event('submit', { bubbles: true, cancelable: true }),
	);
	expect(result.hidden).toBe(true);
});

it('retains edited selections and removes live-state listeners before remounting', () => {
	const root = fixture('live-state');
	const group = root.querySelector('form-required-checkboxes');
	const checkbox = group.querySelector('input');
	const dispose = mountState(root);
	root.querySelector('[data-allow-three]').click();
	expect(group.required).toBe('1-3');
	dispose();
	const output = root.querySelector('#group-state');
	expect(output.hidden).toBe(true);
	group.dispatchEvent(new CustomEvent('form-required-checkboxes:change'));
	expect(output.hidden).toBe(true);
	const disposeAgain = mountState(root);
	expect(group.querySelector('input')).toBe(checkbox);
	expect(checkbox.checked).toBe(true);
	expect(output.textContent).toContain('1 selected.');
	disposeAgain();
});

it('does not re-enable a disposed integration when registration arrives later', async () => {
	const root = fixture('live-state');
	let resolve;
	const ready = new Promise((complete) => {
		resolve = complete;
	});
	vi.spyOn(customElements, 'get').mockReturnValue(undefined);
	vi.spyOn(customElements, 'whenDefined').mockReturnValue(ready);
	const dispose = mountState(root);
	expect(root.querySelector('[data-allow-three]').disabled).toBe(true);
	dispose();
	resolve();
	await ready;
	expect(root.querySelector('[data-allow-three]').disabled).toBe(true);
	expect(root.querySelector('#group-state').hidden).toBe(true);
});

it('keeps reset available in the copied state integration and mounts on a document', async () => {
	const catalog = JSON.parse(readFileSync('examples/catalog.json', 'utf8'));
	const example = catalog.examples.find(({ id }) => id === 'live-state');
	document.body.innerHTML = example.sources
		.filter(({ file }) => file === 'live-state/example.html')
		.map(({ code }) => code)
		.join('\n');
	const reset = document.querySelector('button[type="reset"]');
	expect(reset).not.toBeNull();
	const dispose = mountState(document);
	document.querySelector('[data-allow-three]').click();
	const inputs = document.querySelectorAll('input');
	inputs[0].checked = false;
	inputs[0].dispatchEvent(new Event('change', { bubbles: true }));
	expect(document.querySelector('#group-state').textContent).toContain(
		'0 selected.',
	);
	reset.click();
	await vi.waitFor(() => {
		expect(document.querySelector('#group-state').textContent).toContain(
			'1 selected.',
		);
	});
	dispose();
});
