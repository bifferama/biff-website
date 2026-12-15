import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyPronouns, pronounSet, pronouns } from "./pronouns.ts";

describe("pronouns", () => {
  it("defaults to she/her so the EPK bio wording stays intact", () => {
    assert.equal(pronounSet, "she/her");
    assert.equal(pronouns.subject, "she");
    assert.equal(pronouns.object, "her");
    assert.equal(pronouns.possessive, "her");
    assert.equal(pronouns.reflexive, "herself");
  });

  it("fills third-person tokens", () => {
    assert.equal(
      applyPronouns("{{Subject}} quit {{possessive}} job and took {{object}} with {{reflexive}}."),
      "She quit her job and took her with herself.",
    );
  });

  it("can render another set without editing the bios", () => {
    const they = {
      subject: "they",
      object: "them",
      possessive: "their",
      reflexive: "themselves",
    };
    assert.equal(applyPronouns("{{Subject}} left {{possessive}} job.", they), "They left their job.");
  });
});
