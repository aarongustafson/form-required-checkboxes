export function mount(root) {
	const group = root.querySelector('#state-group');
	const output = root.querySelector('#group-state');
	const allow = root.querySelector('[data-allow-three]');
	const initial = { text: output.textContent, hidden: output.hidden };
	const controller = new AbortController();
	const options = { signal: controller.signal };
	const showState = () => {
		const validity = group.valid
			? output.dataset.validMessage
			: output.dataset.invalidMessage;
		output.textContent = output.dataset.message
			.replace('{count}', String(group.checkedCount))
			.replace('{validity}', validity);
		output.hidden = false;
	};
	group.addEventListener(
		'form-required-checkboxes:change',
		showState,
		options,
	);
	allow.disabled = true;
	const ready = () => {
		if (controller.signal.aborted || !group.refresh()) return;
		allow.disabled = false;
		showState();
	};
	const registry = (root.ownerDocument ?? root).defaultView.customElements;
	if (registry.get('form-required-checkboxes')) ready();
	else registry.whenDefined('form-required-checkboxes').then(ready);
	allow.addEventListener(
		'click',
		() => {
			group.required = '1-3';
			showState();
		},
		options,
	);
	return () => {
		controller.abort();
		allow.disabled = true;
		output.textContent = initial.text;
		output.hidden = initial.hidden;
	};
}
