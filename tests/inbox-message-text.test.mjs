import assert from "node:assert/strict";
import { test } from "node:test";
import { messageText } from "../dist/server/inbox/service.js";

test("Beeper rich text is readable and cannot execute markup", () => {
	const result = messageText('<p>Ciao <strong>mondo</strong><br>vai a <a href="https://example.com">sito</a></p><script>evil()</script>');
	assert.match(result, /Ciao mondo\nvai a sito \[https:\/\/example\.com\]/);
	assert.doesNotMatch(result, /<|evil/);
	assert.equal(messageText('2 < 3 e x > 1'), '2 < 3 e x > 1');
});
