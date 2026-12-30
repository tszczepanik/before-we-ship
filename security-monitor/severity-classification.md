# Severity and escalation

Use the project's approved severity mapping. The following defaults match the Security role. Base urgency on credible consequences, affected scope, required conditions and available controls. Record confidence in the evidence separately.

| Priority | Decision guide | Response |
| --- | --- | --- |
| P0 / Critical | The supported impact warrants immediate containment. | Alert the designated operator immediately. Recommend pausing the affected deployment or operation and identify the smallest practical containment measure. |
| P1 / High | A material failure could expose restricted data or permit an unauthorized operation under realistic conditions. | Alert immediately when a credible exposure path or active exposure exists. State whether correction should precede the next deployment and why. |
| P2 / Medium | The impact is bounded or meaningful conditions limit exposure. | Assign prioritized follow-up, an owner and a verification criterion for the next review. |
| P3 / Low | Effective controls substantially limit the remaining impact. | Track with related maintenance. Retain the reason and revisit condition. |

Reassess when exposure, observed harm, business impact or the effectiveness of a control changes. Escalate increased urgency promptly, including for previously deferred issues. Record both the previous and current priority and the reason for a change.

## Evidence and uncertainty

- Give the basis for confidence. Distinguish a demonstrated control failure, suspected impact and an observed incident. A source review alone cannot establish that an incident occurred.
- When evidence is insufficient for a finding, record the precise question, decision affected and owner of the missing evidence. Communicate credible urgent uncertainty privately without claiming confirmed harm.
- Define what would establish correction and which behavior must remain intact. Track containment, permanent remediation, verification and deployment separately.

## Alert handling

Use only an authorized private channel and recipient. Include the ID or provisional reference, severity, affected scope, evidence reference, recommended action and next decision. Share the minimum needed for the operator to act.

Record whether an alert was required, the time, recipient role, authorized channel, delivery state and any receipt. Distinguish prepared, attempted, confirmed, failed and unknown. If authorization or delivery is unavailable, flag the unsent alert prominently in the private handoff and identify the approved fallback or missing decision.

Before retrying an uncertain delivery, reconcile the receipt to avoid duplicate messages. Notification authority does not grant permission to change the service, pause a deployment or implement a fix.
