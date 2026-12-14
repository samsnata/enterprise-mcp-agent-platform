"""Typed tool authorization and human-approval gate for enterprise agents."""
from dataclasses import dataclass
from enum import Enum

class Mode(str, Enum):
    READ = "read"
    WRITE = "write"

@dataclass(frozen=True)
class Principal:
    user_id: str
    tenant_id: str
    allowed_tools: frozenset[str]

@dataclass(frozen=True)
class ToolRequest:
    tenant_id: str
    tool: str
    mode: Mode
    idempotency_key: str = ""

@dataclass(frozen=True)
class Authorization:
    allowed: bool
    reason: str

def authorize(principal: Principal, request: ToolRequest, approved: bool = False) -> Authorization:
    if not principal.user_id or not principal.tenant_id or not request.tenant_id:
        return Authorization(False, "missing_identity")
    if principal.tenant_id != request.tenant_id:
        return Authorization(False, "tenant_boundary")
    if request.tool not in principal.allowed_tools:
        return Authorization(False, "tool_not_allowed")
    if request.mode == Mode.WRITE and (not approved or not request.idempotency_key.strip()):
        return Authorization(False, "approval_and_idempotency_required")
    return Authorization(True, "authorized")
