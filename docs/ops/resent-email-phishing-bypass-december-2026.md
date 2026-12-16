# Consumer-to-Corporate Re-Sent Email Phishing Bypass

**First seen:** December 3, 2026 (Unit 42 publication)
**Type:** Phishing delivery vector via employee-configured email re-sending rules
**Source:** [Unit 42, "The Risk of Consumer-to-Corporate Re-Sent Emails"](https://unit42.paloaltonetworks.com/resent-email-phishing-bypass/) (Dec 3, 2026; Roni Yehanov)

## Summary

Phishing campaigns are actively entering corporate environments through an unmonitored, employee-configured email routing mechanism. When employees set up automated redirecting or re-sending rules on their personal email accounts to automatically redirect personal messages into their work inboxes, they inadvertently create an unvetted pathway for consumer-targeted phishing lures to bypass enterprise defenses. In an investigation across 37 organizations, Unit 42 found that 380 of more than 7,000 re-sent emails contained hidden text elements associated with common phishing tactics. 90% of those phishing emails successfully bypassed corporate secure email gateways (SEGs) and reached corporate inboxes directly.

## Mechanism

Unlike standard forwarding, the underlying design of re-sending configurations makes them far riskier when handling phishing emails. Rather than repackaging the email as a new message, redirecting passes the original email straight through, leaving out any "forwarded" labels and routing victim replies directly back to the attacker. This unmonitored entry vector becomes even more critical as organizations deploy AI-driven workflows and assistants across internal communications. As AI security tools often check an email's context and language, hidden benign text helps the payload to bypass detections. Furthermore, when external phishing lures enter via re-sent configurations, they can continue accumulating inside dormant corporate inboxes, where malicious content may be automatically ingested, indexed and acted upon without any human interaction.

## Defender guidance

- Audit employee personal-to-corporate email re-sending rules.
- Monitor for hidden text elements in inbound emails.
- Treat re-sent emails as untrusted input even when they appear to originate from a known sender.
- AI-driven workflows and assistants should not ingest re-sent emails without human review.

## Tags
- ops
- phishing
- email
- re-sending
- secure email gateway
- AI
- Unit 42
