# Storm-3429 abuses Ivanti integration credentials

Microsoft's December 22, 2026 report describes vendor-held credentials becoming access to customer-owned Entra applications. Investigations began December 18; Microsoft assesses agentic offensive framework use.

## Observed activity

Storm-3429 used Ivanti ITSM integration credentials for Graph discovery and mailbox searches. In some tenants it added application secrets or certificates and subsequently used them. Where permissions allowed, it retrieved Azure storage keys and AKS credentials. Ivanti cannot rotate or disable these customer-owned identities.

## Defensive priorities

- Inventory Ivanti-linked service principals, permissions, and credentials. Preserve sign-in and audit evidence before containment.
- Rotate exposed integration credentials; investigate other applications for unauthorized credentials rather than stopping at the original identity.
- Correlate service-principal sign-ins, Graph mailbox access, and application-credential changes. Confirm legitimate automation with application owners.
- Review downstream cloud credentials and restrict integration permissions.

These are defensive triage priorities, not confirmation that every integration was compromised.

## Source

[Microsoft Security Research, December 22, 2026](https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/), reviewed December 25. Follow its primary Ivanti notice and hunting guidance for evolving incident status.
