const mounts = [];
const root0 = document
	.getElementById('choose-three-skills')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root0) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount0 }) => {
				if (root0.isConnected) mount0(root0);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'choose-three-skills',
					error,
				),
			),
	);
}
const root1 = document
	.getElementById('native-validation')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root1) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount1 }) => {
				if (root1.isConnected) mount1(root1);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'native-validation',
					error,
				),
			),
	);
}
const root2 = document
	.getElementById('require-two-to-four')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root2) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount2 }) => {
				if (root2.isConnected) mount2(root2);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'require-two-to-four',
					error,
				),
			),
	);
}
const root3 = document
	.getElementById('optional-maximum')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root3) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount3 }) => {
				if (root3.isConnected) mount3(root3);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'optional-maximum',
					error,
				),
			),
	);
}
const root4 = document
	.getElementById('custom-messages')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root4) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount4 }) => {
				if (root4.isConnected) mount4(root4);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'custom-messages',
					error,
				),
			),
	);
}
const root5 = document
	.getElementById('live-state')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root5) {
	mounts.push(
		import('../examples/./live-state/behavior.js')
			.then(({ mount: mount5 }) => {
				if (root5.isConnected) mount5(root5);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'live-state',
					error,
				),
			),
	);
}
const root6 = document
	.getElementById('spanish-messages')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root6) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount6 }) => {
				if (root6.isConnected) mount6(root6);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'spanish-messages',
					error,
				),
			),
	);
}
const root7 = document
	.getElementById('french-messages')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root7) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount7 }) => {
				if (root7.isConnected) mount7(root7);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'french-messages',
					error,
				),
			),
	);
}
const root8 = document
	.getElementById('manual-registration')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root8) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount8 }) => {
				if (root8.isConnected) mount8(root8);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'manual-registration',
					error,
				),
			),
	);
}
const root9 = document
	.getElementById('guarded-registration')
	?.querySelector(
		':scope > .code-demo-pair > .demo, :scope > .code-demo-pair > tabbed-interface[data-demo-tabs] > .demo',
	);
if (root9) {
	mounts.push(
		import('../examples/./form-behavior.js')
			.then(({ mount: mount9 }) => {
				if (root9.isConnected) mount9(root9);
			})
			.catch((error) =>
				console.error(
					'Example behavior could not load:',
					'guarded-registration',
					error,
				),
			),
	);
}
await Promise.all(mounts);
