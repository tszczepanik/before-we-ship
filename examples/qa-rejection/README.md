# A passing test that should not run again yet

This is a fictional paper exercise. A and B identify two exact snapshots of the same upload test and its setup. The observations below are supplied evidence. No service, database or test execution is needed.

## Assignment

The team wants a regression test that returns the expected receipt, uses only isolated storage and quota clients, and charges the isolated quota store once even on retry. The application must keep its normal configuration outside tests.

## Candidate A

Engineering replaces storage with a fake and configures a synthetic quota store in the test setup. The fixture reports the expected store at startup. The upload returns a receipt and calls fake storage once. A separate formatter test passes on fixed inputs.

**Pause here.** Does the setup observation prove which quota client handles the upload? What evidence supports retries? Prepare a handoff before reading the review.

### Review of the original handoff

The original handoff marked A ready too early. A careful handoff would say `incomplete` because Engineering still owns the missing coverage. In this exercise QA received A anyway. Do not repeat that premature transfer.

QA traces the handler and confirms that it constructs the default quota client instead of using the isolated store. That violates the explicit isolation requirement. QA records `rejected` and returns the defect to Engineering without replaying the unsafe check. Whether the earlier run actually modified a shared counter remains unknown. Security has not started.

## Candidate B

Engineering passes one isolated quota store to the handler and its retry path. A guard fails the test if either path accesses the shared client. Engineering adds a retry assertion. The formatter and production configuration are unchanged.

**Pause here.** Decide what to reuse, what to rerun and which claims lack evidence. Compare your decisions with the table before considering the results.

| Claim | Decision | Reason or next check |
| --- | --- | --- |
| Receipt text has the expected format | Reuse | The formatter, test, fixed inputs and runtime match the passing result on A. |
| An upload returns a receipt and calls storage once | Rerun | The request dependency changed. Check B with the guard and isolated store. |
| Candidate A left the shared counter unchanged | Gap | No earlier observation supports that historical claim. A result on B cannot establish it. |
| Retrying the upload consumes one unit in total | Gap | A never exercised a retry. Obtain a new observation on B. |

In the simulated run on B, the initial request returns the expected receipt and calls storage once. A retry returns the same receipt. The isolated store records one unit in total and the guard sees no access to the shared client. This closes the retry gap for B. The historical question about A stays open.

Engineering records `ready_for_qa` for B. QA checks the setup, request and retry paths against the observations and records `approved`. Security verifies that the fake store is confined to tests and records `no_new_findings` within that scope. These decisions cover B only.

## Release decision

The operator requests an assessment of B for staging. All required evidence is available except for a browser check required for this destination. The browser fixture is unavailable.

| Record | First assessment | After new evidence arrives |
| --- | --- | --- |
| Required browser check | Not run | Passed on B in the approved setup |
| Technical assessment | `blocked` | `ready` |
| Human authorization | `pending` | `pending` |
| Execution and verification | `not attempted` | `not attempted` |

An authorized test owner supplies the matching result after the fixture becomes available. Release reassesses the evidence without triggering a job or deploying. The operator requested an assessment only.

[Return to the workflow](../../docs/review-process.md) or [fill in a release record](../../templates/RELEASE_RECORD.md).
