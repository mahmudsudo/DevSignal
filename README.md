# DevSignal

Local incident triage prototype. Paste a JSON array of events with service, message and severity (info, warn, error or critical). Analyze groups identical service/message pairs, retaining the highest severity and sorting by severity then count.

## Run
Open index.html in a browser. No credentials or network requests are required.

## Tests
With Node.js installed, run `node engine.test.cjs`.

## Status
This is a deterministic local prototype, not an AI-powered production incident platform. The tests have been added but have not been executed in CI. Next steps: validate with the hackathon requirements, add an AI-assisted explanation with a real provider, test and deploy.
