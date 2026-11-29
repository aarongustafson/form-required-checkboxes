import '@aarongustafson/form-required-checkboxes/define.js';

const group = document.createElement('form-required-checkboxes');
const refreshed: boolean = group.refresh();
const count: number = group.checkedCount;
const enhanced: boolean = group.enhanced;
const valid: boolean | null = group.valid;
group.addEventListener('form-required-checkboxes:change', (event) => {
	const selected: number = event.detail.checkedCount;
	console.log(selected);
});
console.log(refreshed, count, enhanced, valid);
