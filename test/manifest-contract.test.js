import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

it('identifies native lang attribute provenance without inheriting the own accessor', () => {
	const manifest = JSON.parse(
		readFileSync(
			resolve(
				dirname(fileURLToPath(import.meta.url)),
				'../custom-elements.json',
			),
			'utf8',
		),
	);
	const declaration = manifest.modules
		.find((module) => module.path === 'form-required-checkboxes.js')
		.declarations.find(
			(entry) => entry.name === 'FormRequiredCheckboxesElement',
		);
	const attribute = declaration.attributes.find(
		(entry) => entry.name === 'lang',
	);
	const member = declaration.members.find((entry) => entry.name === 'lang');

	expect(attribute).toMatchObject({
		type: { text: 'string' },
		inheritedFrom: { name: 'HTMLElement', package: 'global:' },
	});
	expect(member).toMatchObject({
		kind: 'field',
		attribute: 'lang',
		reflects: true,
		type: { text: 'string' },
	});
	expect(member).not.toHaveProperty('inheritedFrom');
});
