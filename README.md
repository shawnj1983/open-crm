# Alfred CRM

> **A CRM that files your conversations for you.**
>
> An Alfred Automations Hub product. Connect Gmail or Outlook and your conversations and meetings land on the right companies and contacts.

Contact: [alfredautomationhub.me@proton.me](mailto:alfredautomationhub.me@proton.me)

## Features

- Companies, contacts, deals, tasks and notes, with custom fields and saved views.
- Gmail, Google Calendar and Outlook capture, read only. It never sends or drafts mail.
- Website tracking: visitors and form submissions become contacts.
- CSV import and export.
- MCP tools for Claude Code, Cursor and your other AI clients.

## Install on EveryApp

From an Every App checkout, install this repository, then configure it:

```bash
pnpm everyapp install https://github.com/every-app/open-crm
pnpm everyapp configure crm
```

That URL is the upstream OpenCRM release. To install this Alfred CRM fork, pass this repository's URL to `pnpm everyapp install` instead.

Needs R2 enabled on your Cloudflare account. Details: [everyapp.com/docs/apps/crm](https://everyapp.com/docs/apps/crm)

Development: [docs/development.md](docs/development.md). Self-hosting: [docs/self-hosting.md](docs/self-hosting.md).

## Credit

Alfred CRM is a fork of [OpenCRM](https://github.com/every-app/open-crm) (MIT), which started as a port of [Comp AI's CRM](https://github.com/trycompai/crm) (MIT). The upstream copyright notice and license are unchanged in [LICENSE](LICENSE). See [NOTICE](NOTICE).
