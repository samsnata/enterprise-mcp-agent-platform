# enterprise-mcp-agent-platform

**Implementation status:** An executable, standard-library-only domain baseline with automated unit-test source. This is not yet a deployed application or a benchmarked production platform.

## Architecture

- [Architecture and customer acceptance criteria](docs/architecture.md)
- [Typed domain logic](src/core.py)
- [Unit tests](tests/test_core.py)

## Reproduce

Requires Python 3.10+; no third-party packages.

```bash
python -m unittest discover -s tests -v
```

## Next engineering milestones

1. Introduce typed API adapters without coupling core logic to infrastructure.
2. Extend integration tests to cover failure handling, multi-tenancy and authorization.
3. Add evaluation fixtures and measurable acceptance thresholds.
4. Run sandbox and gated pilot evaluations before considering production rollout.

**Data and safety:** examples must use synthetic or appropriately licensed data; no secrets, patient records, customer credentials or sensitive financial data. See [LICENSE](LICENSE) for source rights.
