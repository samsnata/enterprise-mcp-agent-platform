/**
 * Zero-dependency tool authorization gate. Production deployments must back
 * approvals and idempotency keys with a durable, transactional store.
 */
export class ToolGateway {
  #executed = new Set();
  constructor(registry) {
    if (!registry || typeof registry !== "object" || Array.isArray(registry)) {
      throw new TypeError("Tool registry must be an object");
    }
    this.registry = registry;
  }
  execute({ principal, tenantId, toolName, mode, approved = false, idempotencyKey = "" }) {
    if (!principal?.userId || !principal?.tenantId || !tenantId || principal.tenantId !== tenantId) {
      return { status: "denied", reason: "tenant_boundary" };
    }
    if (typeof toolName !== "string" || !Object.hasOwn(this.registry, toolName) ||
        !Array.isArray(principal.allowedTools) || !principal.allowedTools.includes(toolName)) {
      return { status: "denied", reason: "tool_not_allowed" };
    }
    const policy = this.registry[toolName];
    if (!["read", "write"].includes(mode) || !policy?.allowedModes?.includes(mode)) {
      return { status: "denied", reason: "mode_not_allowed" };
    }
    if (mode === "write") {
      if (!approved || typeof idempotencyKey !== "string" || idempotencyKey.trim().length < 8) {
        return { status: "denied", reason: "approval_and_idempotency_required" };
      }
      const identity = JSON.stringify([tenantId, toolName, idempotencyKey]);
      if (this.#executed.has(identity)) return { status: "duplicate", reason: "already_executed" };
      this.#executed.add(identity);
    }
    return { status: "authorized", reason: "policy_passed" };
  }
}
