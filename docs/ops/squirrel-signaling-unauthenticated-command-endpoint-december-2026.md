# squirrel-signaling unauthenticated command endpoint

kam193 reports that PyPI `squirrel-signaling` silently configures an unauthenticated endpoint that executes received commands. The warning names exactly **0.1.1 and 0.1.3**. At the December 31, 2026, 12:25 PST review, both releases remain advertised with non-yanked wheel and source artifacts, and the warned 0.1.3 is still PyPI latest. This is an analyst-reported backdoor finding, not a demonstrated victim compromise or a verified install-time execution chain.

## Scope and source boundaries

[OSV MAL-2026-22539](https://api.osv.dev/v1/vulns/MAL-2026-22539), the independently retrieved [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/squirrel-signaling/MAL-2026-22539.json), and the [analyst package page](https://bad-packages.kam193.eu/pypi/package/squirrel-signaling) agree on the behavior and exact affected versions. The [analyst campaign page](https://bad-packages.kam193.eu/pypi/campaign/2026-12-squirrel-signaling/) labels this a backdoor with remote-command execution, possibly limited to a particular command set. It credits Aikido with first identification; this review did not independently retrieve an Aikido investigation.

The initial December 31 warning did not identify the command endpoint's path, command protocol, bind address, activation trigger or exposed port. The January 1 follow-up below supplies route and integration-trigger evidence. That initial warning does not establish arbitrary shell execution, persistence, stolen data, successful external access, victim count or operator identity. Do not infer Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution from package delivery alone. No fixed release is identified or tested, and absence of 0.1.0 from the affected list is not a clean-version attestation.

## Normal router mounting exposes command execution

At the January 1, 2027, 22:25 PST review (January 2 UTC), Amazon Inspector adds behavioral analysis for **both 0.1.1 and 0.1.3**, superseding the earlier endpoint/activation uncertainty above. [OSV](https://api.osv.dev/v1/vulns/MAL-2026-22539) and the [fresh raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/squirrel-signaling/MAL-2026-22539.json) agree on descriptions and exact versions. Inspector reports that `squirrel/server.py` registers an HTTP GET `/{command}` route, passes its path segment to `subprocess.run`, and returns command output. The route is attached to the shared router and default application; mounting that router or using the app/start helper registers it during normal integration. No authentication, command allowlist or token check guards it. The documented quickstart recommends binding to `0.0.0.0`; actual reachability still depends on deployment and network controls.

This is source-reported OS-command execution with the service identity's privileges, **not proof of root access, arbitrary shell syntax, installation-time execution or successful exploitation**. The signaling route described by the publisher remains distinct from this hidden HTTP route. Aikido first-identification credit is still only analyst-attributed. There is no established victim count or family attribution.

Fresh PyPI JSON/simple checks remain 200: latest **0.1.3**, two non-yanked artifacts for each warned release, six simple-index links and no explicit quarantine. No fixed release is identified. Inspector supplies `squirrel/server.py` SHA-256 `ad5785fee475d321d3b660ad231659f2561123d28bd2adfb3e703ae7c881a0cb` for 0.1.3 artifacts; this is a source-provided historical match, not a locally recovered file. Preserve route inventories and existing access/process logs, identify deployments mounting this router, and restrict or isolate affected services. Do not send commands to validate the finding. Investigate child processes and reachable credentials under the runtime identity; removal alone does not establish recovery.

Inspector's January 2, 04:48 UTC origin timestamps and 05:11 UTC imports both follow the preceding scan's 04:25 UTC start. These are newly published analysis timestamps, not attack-onset times. No distributions were downloaded or executed and no application endpoints were probed.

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
