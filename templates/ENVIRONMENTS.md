# Environment and resource catalog

Use this document before selecting a connection, login, test resource, migration target or release destination. Record logical names, approved uses and safe verification methods. Keep credentials, URLs, private identifiers, session data and connection values outside this catalog.

| Mapping confirmed by | Confirmation date | Catalog owner | Next review trigger |
| --- | --- | --- | --- |
| | | | |

## Confirmed environments

Keep only real environments. If local work and integration tests share a resource, record that relationship explicitly. Add separate rows for independently deployed instances.

| Logical target | Permitted use | Application and data resources | Shared state to preserve | Forbidden substitutes |
| --- | --- | --- | --- | --- |
| Local development | | | | |
| Integration or browser tests | | | | |
| Staging | | | | |
| Production | | | | |

## Connections and access

| Logical target | Resource or dependency | Configuration alias or source | Required role and allowed actions | Safe identity check |
| --- | --- | --- | --- | --- |
| | | | | |

- Document aliases that select the same resource. Distinguish application access, read-only investigation, scoped data corrections and migration privileges.
- Cover authentication, storage, queues, email, payments and external integrations where relevant. Note sandbox settings, shared dependencies and any live side effects that a test double leaves reachable.
- Describe supported local startup and login, the required synthetic identity and session scope, and how to confirm the browser and application select the intended backend. Never paste a session or bypass access controls.

## Verify before acting

Reuse the confirmed mapping. For each proposed operation, verify the actual resource and effective role using approved read-only evidence. A branch, variable, filename or successful connection alone cannot establish identity. Record the result with the operation.

| Intended target and action | Observed target and role | Evidence and time | Match, mismatch or unverified | Next step |
| --- | --- | --- | --- | --- |
| | | | | |

Stop the affected operation on a mismatch or missing verification. Preserve the known mapping and state exactly which check is missing. Never switch to a live resource or provision a replacement to bypass the gap.

## Operations and recovery

| Action and target | Authorized owner | Required approval and scope | Preservation and recovery | Post-check |
| --- | --- | --- | --- | --- |
| | | | | |

- For shared test resources, specify fixture ownership and cleanup limits. Keep unrelated records intact. Distinguish fresh installation checks from migration checks on existing data.
- For operational corrections, record the affected scope, expected before and after states, audit requirements and recovery steps. Do not change data to make a smoke test pass.
- Specify separate decisions for migrations, infrastructure, deployment, rollback and restore. Identify protected backups, compatible versions and how recovery is verified. A catalog entry grants no permission.
- Refresh this catalog when mappings, access roles, dependencies, isolation rules or supported procedures change. Identify retired resources and their replacements.
