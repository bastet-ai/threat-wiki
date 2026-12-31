# squirrel-signaling unauthenticated command endpoint

kam193 reports that PyPI `squirrel-signaling` silently configures an unauthenticated endpoint that executes received commands. The warning names exactly **0.1.1 and 0.1.3**. At the December 31, 2026, 12:25 PST review, both releases remain advertised with non-yanked wheel and source artifacts, and the warned 0.1.3 is still PyPI latest. This is an analyst-reported backdoor finding, not a demonstrated victim compromise or a verified install-time execution chain.

## Scope and source boundaries

[OSV MAL-2026-22539](https://api.osv.dev/v1/vulns/MAL-2026-22539), the independently retrieved [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/squirrel-signaling/MAL-2026-22539.json), and the [analyst package page](https://bad-packages.kam193.eu/pypi/package/squirrel-signaling) agree on the behavior and exact affected versions. The [analyst campaign page](https://bad-packages.kam193.eu/pypi/campaign/2026-12-squirrel-signaling/) labels this a backdoor with remote-command execution, possibly limited to a particular command set. It credits Aikido with first identification; this review did not independently retrieve an Aikido investigation.

The available warning does not identify the command endpoint's path, command protocol, bind address, activation trigger or exposed port. It does not establish arbitrary shell execution, persistence, stolen data, successful external access, victim count or operator identity. Do not infer Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution from package delivery alone. No fixed release is identified or tested, and absence of 0.1.0 from the affected list is not a clean-version attestation.

## Registry observation and deployment context

The exact [PyPI JSON metadata](https://pypi.org/pypi/squirrel-signaling/json) returns 200, advertising latest **0.1.3** and releases 0.1.0, 0.1.1 and 0.1.3. Each warned release has two non-yanked artifacts. The [simple index](https://pypi.org/simple/squirrel-signaling/) returns 200 with six distribution links and no explicit quarantine marker. Metadata visibility is not an execution test, and this wiki downloaded no distributions.

Publisher-supplied metadata describes room-based WebSocket signaling for FastAPI applications, with server-helper and router-mounting usage. This is useful inventory context, not proof that the advertised signaling route is the malicious command endpoint or that installing the project starts a listener. The advertised route and server examples must not be substituted for missing analyst evidence about the backdoor's actual activation or network exposure.

## Passive triage and containment

- Search existing dependency inventories, lockfiles, build logs, deployment manifests and caches for the exact project and warned versions. Do not install, import or start the package to test it.
- If present in a deployed application, preserve artifacts, process/network timelines and existing application logs before replacing it with a reviewed alternative. Record whether the application actually loaded the dependency; package presence alone is not evidence of remote command execution.
- Correlate already collected FastAPI/Uvicorn process telemetry, listener records, reverse-proxy configuration and application-route inventories. Investigate unexplained unauthenticated command-handling routes and unusual child processes, without sending test commands to production or reported infrastructure.
- Restrict or isolate suspected workloads using existing controls. If execution is suspected, investigate the runtime identity's accessible files and credentials; revoke or rotate exposed secrets from a clean environment after preserving relevant evidence. Removing the dependency alone does not establish recovery.

## Review scope

The source publication at 17:48 UTC and origin import at 18:13 UTC precede the previous scan's 18:25 UTC start, although that scan captured a 404 for this advisory. OSV's record modification at 18:30 UTC follows that start. This is newly observed coverage, not a newly timed attack. Registry artifact timestamps date the warned releases to December 27, not a verified compromise onset. Wider scan evidence and discovery limits are recorded in the [source index](../notes/source-index.md).

Public advisory and registry metadata only: no distributions or exploits downloaded or executed, protected data accessed, credentials tested, application endpoints probed or reported infrastructure contacted.
