# Gridlog

The public copy removes private build secrets. Draft and prerender integrations can use the optional environment bindings `GRIDLOG_DRAFT_SECRET` and `GRIDLOG_PRERENDER_SECRET`. The deployed entry point redirects HTTP requests for the Gridlog site to HTTPS.

Gridlog is a station logbook for feeder interruptions and load readings. It runs on Cloudflare Workers with D1 storage.

The repository root contains the editable application and local build. The `deployed/` directory preserves the Worker and static files for release `7e8a14b9-d18a-4b7f-83bb-6a8a17441072`, including the versioned browser assets. The local build uses a separate demo database and disables the production redirect. Building locally does not update the archived release.

## Monthly analysis

The monthly report groups occurrences and durations by feeder and interruption. It shows maximum and minimum loads with times and dates. Configured load types appear with dashes before any readings are recorded. Full and filtered monthly workbooks open on the summary and include the daily register and both analysis sheets.

## Local development

This is a working local copy reconstructed from the deployed Worker modules and public browser build. It contains no live database, user records, live PIN, or Cloudflare credentials. The example uses the site's built-in station defaults. Custom stations and load lists come from the database and will differ in this demo.

## Run locally

Use Node.js 22 or newer and npm. In this directory run

```sh
npm ci
npm start
```

Open http://localhost:8794 and enter demo PIN **1234**. Stop with Ctrl+C. The local demo database persists in .wrangler. Use only sample records here. Leave your real master workbook unlinked.

## Daily entry

The selected date and station apply to both forms. Submit interruption saves the feeder, interruption and duration. Submit load readings saves one register row per completed load type, in one transaction. Each type has independent maximum and minimum values and durations. Station settings determine mandatory fields. Entirely blank optional groups are skipped. A successful save clears only that form.

The existing single-record editor remains available for previous combined entries. No production migration is included or required for these changes. The local schema and demo PIN in demo.sql are for this local copy only. Do not publish the demo configuration or run demo.sql against a live database.

## Source and checks

- Edit DailyEntry in page.jsx. The build command generates the browser page in public/_next/static/chunks.
- The Worker handles section validation and inserts in saveSection in worker/_next/static/data-worker-DMUi3-Tt.js. Other framework modules are compiled output.
- With the demo running, use `npx playwright install chromium` and `npm test` in another terminal. The tests add synthetic records to the local demo only. They assume the default PIN and station options.

## Load durations and register navigation

Enter hours and minutes for Max duration and Min duration. The app keeps the existing HH:MM:SS storage format by appending zero seconds. Existing nonzero seconds remain visible and editable if encountered. Interruption durations keep seconds. The register shows 25 records per page for the current station. The first and last page numbers stay visible. Select a number to jump directly or use the arrows to move one page.

For a multi-page test on a disposable demo database only, run `PAGINATION_TEST=1 npm test`. This adds 125 extra sample rows.

## Station settings

Choose Settings → Entry options → Manage list → Load types to add, rename or remove a type. Each type generates its own maximum, minimum and duration inputs when you open Daily entry for that station. The eight mandatory field switches cover the shared date, three interruption inputs and four reading inputs. The reading switches apply to every listed type. Previously saved rows retain their recorded load name. Register editing keeps the load selector for corrections.

## Full workbook exports

Download master Excel and local master updates use public/gridlog-master-v2.js to generate all three sheets in a background browser worker. The read-only workbookPage handler uses ordered batches of 500 records per request and checks the station revision between batches. The browser offers a download or opens the linked file for writing only after the complete compressed workbook is available. A changed register during a multi-page download causes the export to stop. Retry after updates finish.

Keep the tab open while exporting. If file permissions expire, open Register in the browser where you linked the file, select Update local master, and allow writing. A successful update replaces that linked file with the current register. Keep a separate copy of any manual edits. Monthly and filtered Excel links still use the original monthly report path.

## Catch-up for a linked workbook

The current app uses gridlog-master-v2.js and records a revision, file size and last modified time for each successful local update in that browser. When the station opens, regains focus, becomes visible or comes back online, the browser checks its own existing link. If write permission is available and the linked file still matches its saved metadata, a pending revision is synced automatically. Older links use the last successful update time to check the previous write. Review any file-change warning before replacing a manually edited workbook. With permission missing, choose Allow access and update on the linked device. No local file access is possible while that device is offline or the app is closed.
