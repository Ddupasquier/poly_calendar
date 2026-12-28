import { describe, expect, it } from "vitest";
import { profileSaveFailureMessage } from "$lib/utils/profile/profileFields";

describe("a refused profile save", () => {
	it("explains a taken or invalid username", () => {
		expect(profileSaveFailureMessage("username", "23505")).toMatch(/taken/);
		expect(profileSaveFailureMessage("username", "23514")).toMatch(/spaces/);
	});

	it("does not blame the username for other failures", () => {
		expect(profileSaveFailureMessage("username", undefined)).toMatch(
			/wasn’t saved/,
		);
		expect(profileSaveFailureMessage("phone", "23505")).toMatch(/wasn’t saved/);
	});
});
