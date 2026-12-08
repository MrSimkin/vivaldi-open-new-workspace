import test from "node:test";
import assert from "node:assert/strict";
import {describeListFailure} from "../extension/bridge-diagnostics.js";
const cases = [
  [
    "BRIDGE_UNAVAILABLE",
    "es",
    "No se ha comprobado su instalación."
  ],
  [
    "BRIDGE_UNAVAILABLE",
    "en",
    "installation has not been checked"
  ],
  [
    "BRIDGE_TIMEOUT",
    "es",
    "causa no está confirmada"
  ],
  [
    "BRIDGE_RESPONSE_INVALID",
    "en",
    "Incompatibility is possible"
  ],
  [
    "CATALOG_INVALID",
    "es",
    "no pudo validarse"
  ],
  [
    "INVALID_WINDOWS",
    "en",
    "Window data could not be validated"
  ],
  [
    "READ_TIMEOUT",
    "en",
    "timed out"
  ],
  [
    "BRIDGE_REJECTED",
    "es",
    "rechazó"
  ],
  [
    "unexpected secret path",
    "en",
    "(LIST_FAILED)"
  ],
  [
    "constructor",
    "es",
    "(LIST_FAILED)"
  ],
  [
    "__proto__",
    "en",
    "(LIST_FAILED)"
  ],
  [
    null,
    "es",
    "(LIST_FAILED)"
  ],
  [
    "API_UNAVAILABLE",
    "fr",
    "API requerida"
  ]
];
for(const [code,lang,expected] of cases) test(String(code)+" "+lang,()=>assert.ok(describeListFailure(code,lang).includes(expected)));
test("unknown diagnostics never expose arbitrary text",()=>assert.ok(!describeListFailure("unexpected secret path","en").includes("unexpected secret path")));
