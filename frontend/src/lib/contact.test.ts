import { test } from "node:test";
import assert from "node:assert/strict";
import { strings } from "./strings";
import { PRIVACY, TERMS } from "./legal";

/**
 * 09.12.2026 — se renunță la wastehouse.ro: adresa de contact e contact@eco360.ro, aplicația e pe app.eco360.ro.
 *
 * <p>Proba citește tot textul de ecran și cele două documente publice, nu doar rândurile schimbate azi: ramura
 * `juridic-v25` (draft) încă scrie „contact@wastehouse.ro rămâne”, iar la îmbinare adresa veche ar intra înapoi
 * fără să se vadă.
 */
const text = JSON.stringify({ strings, TERMS, PRIVACY });

test("nicio adresă de e-mail pe wastehouse.ro", () => {
  assert.deepEqual(text.match(/[\w.+-]+@wastehouse\.ro/g) ?? [], []);
});

test("aplicația nu mai e trimisă pe app.wastehouse.ro", () => {
  assert.equal(text.includes("app.wastehouse.ro"), false);
});

test("adresa de contact din aplicație e contact@eco360.ro", () => {
  assert.equal(strings.legal.contactEmail, "contact@eco360.ro");
});
