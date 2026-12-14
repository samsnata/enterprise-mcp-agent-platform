import test from "node:test";
import assert from "node:assert/strict";
import { ToolGateway } from "../tool-gateway.mjs";
const gateway = () => new ToolGateway({ "crm.update": { allowedModes: ["read", "write"] } });
const principal = { userId: "u1", tenantId: "a", allowedTools: ["crm.update"] };
test("rejects cross-tenant calls", () => {
  assert.equal(gateway().execute({ principal, tenantId: "b", toolName: "crm.update", mode: "read" }).status, "denied");
});
test("requires approval and idempotency", () => {
  const gate = gateway();
  const req = { principal, tenantId: "a", toolName: "crm.update", mode: "write", idempotencyKey: "request-0001" };
  assert.equal(gate.execute(req).status, "denied");
  assert.equal(gate.execute({ ...req, approved: true }).status, "authorized");
  assert.equal(gate.execute({ ...req, approved: true }).status, "duplicate");
});
test("tool allowlist is enforced", () => {
  assert.equal(gateway().execute({ principal, tenantId: "a", toolName: "shell.run", mode: "read" }).status, "denied");
});
