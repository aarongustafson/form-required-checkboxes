export function mount(root) {
	const controller = new AbortController();
	const options = { signal: controller.signal };
	const results = [...root.querySelectorAll('.form-result')].map((result) => [
		result,
		result.hidden,
	]);
	root.addEventListener(
		'submit',
		(event) => {
			const form = event.target;
			const result = form.querySelector('.form-result');
			if (event.defaultPrevented || !result) return;
			event.preventDefault();
			if (
				!form.checkValidity() ||
				[...form.querySelectorAll('form-required-checkboxes')].some(
					(group) => !group.matches(':defined'),
				)
			)
				return;
			result.hidden = false;
		},
		options,
	);
	for (const type of ['reset', 'input']) {
		root.addEventListener(
			type,
			(event) => {
				const result = event.target
					.closest('form')
					?.querySelector('.form-result');
				if (result) result.hidden = true;
			},
			options,
		);
	}
	return () => {
		controller.abort();
		for (const [result, hidden] of results) result.hidden = hidden;
	};
}
