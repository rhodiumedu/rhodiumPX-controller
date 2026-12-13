declare const rhodiumPX_EXPECTED_VERSION: string;
declare const CONTROLLER_VERSION: string;

export const VERSION = CONTROLLER_VERSION;

function assertVersionMatch(
	packageName: string,
	expected: string,
	actual: string
) {
	if (expected !== actual) {
		throw new Error(
			`${packageName} version mismatch: this build expects ${expected}, but the loaded runtime is ${actual}`
		);
	}
}

export function assertRuntimerhodiumPXVersion() {
	if (typeof $rhodiumPX === "undefined") {
		throw new Error(
			"@mercuryworkshop/rhodiumPX is not loaded. Load rhodiumPX before the controller."
		);
	}

	assertVersionMatch(
		"@mercuryworkshop/rhodiumPX",
		rhodiumPX_EXPECTED_VERSION,
		$rhodiumPX.versionInfo.version
	);
}
