# Refactor specification index

Use one row per proposed refactor. Link the ID to its specification and
summarize the behavior or responsibility that needs to change. Read the
[authoring guide](README.md) before adding the first entry.

| ID and specification | Purpose | Finding references | Status | Review and accepted revision | Implementation and verification |
|---|---|---|---|---|---|
| [RF-001-trading-sql](RF-001-trading-sql.md) | Trading SQL parameters and driver update | mysql2, six native advisory IDs in RF-001 | Proposed | [Design #2](https://github.com/zazzcode/VCX-nestjs-fixed/pull/2) at `bac230b35538106be39c2c13e9d4cc18374d4b77`. Owner decision pending | [Implementation draft](https://github.com/zazzcode/VCX-nestjs-fixed/pulls?q=is%3Apr+head%3Aremediation-mysql-driver). Build, binding tests and local MySQL passed. Hosted integration and residual dependencies remain open. |

Use **Proposed**, **Accepted**, **In progress**, **Verified**, **Deferred**
or **Superseded**. For deferred work, record the owner and retry condition
in the specification. Link a replacement when a design is superseded.
Keep the accepted revision pinned even as implementation progresses.
