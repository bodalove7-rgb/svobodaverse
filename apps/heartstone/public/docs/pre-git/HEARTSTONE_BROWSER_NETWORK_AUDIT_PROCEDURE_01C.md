# HeartStone Browser Network Audit Procedure 01C

**Status:** Proposed destination-only verification / no execution authorized.

Do not run browser verification against protected OneDrive source, because ATLAS_BROWSER_CHECK.js writes QA images.

After a future authorized copy and hash verification, run browser verification only inside the destination copy. The localhost-only claim must be checked with a concrete network-request audit:

1. Start Edge headless with a temporary user-data directory and a local debugging port.
2. Attach to Chrome DevTools Protocol before navigation.
3. Enable the CDP Network domain.
4. Record every Network.requestWillBeSent URL during the browser check.
5. Fail verification if any request host is not 127.0.0.1, localhost, or an allowed local file/internal browser URL.
6. Save the request ledger beside the QA results.
7. Require normal browser-check success plus a clean network ledger before Git initialization.

Required evidence:

- Browser check exit code 0.
- ATLAS BROWSER CHECK PASSED present.
- Node and Edge versions recorded.
- QA output ignored by .gitignore.
- Network request ledger contains no external request.

Any external request, missing ledger, browser failure, or ambiguity returns to TriBodas council before Git initialization.