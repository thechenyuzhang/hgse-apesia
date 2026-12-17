# HGSE APESIA · Finding the people behind an event

<img src="src/assets/apesia-logo.png" alt="HGSE APESIA" width="170">

I served as **Sponsorship Chair** for HGSE APESIA. That role is listed in the [team directory](src/components/Team.js). A visitor looking for the person responsible for sponsorship can start with a role and open a profile, even if they have never met anyone on the team.

[Organization website](https://apesia.org/) · [React route map](src/App.js)

## Two ways through the site

| Visitor | Path through the archive |
| --- | --- |
| A prospective member | Start at `/about-us`, open a card on `/team` for a biography, then check `/hiring` or `/events`. The `/alumni` page covers earlier members. |
| An EdSpark attendee | Follow the [event timeline](src/components/Events.js) to [EdSpark 2023](src/components/EventsEdspark2023.js) for the May 20 program at Gutman Library. The direct route is `/edspark2023`. |

The [responsive navigation](src/components/ResponsiveAppBar.js) keeps six destinations in the menu. Direct links preserve access to older pages without giving every conference its own tab. The route map also includes `/constitution`, `/speakers`, `/schedule` and `/sponsor`. The [Sponsor page](src/components/Sponsors.js) is a placeholder.

Dates, recruitment notices and roles describe the archive. Check with the organization for current information.

<details>
<summary>Run the site and check a direct link</summary>

```sh
npm ci
npm start
```

Open [the local home page](http://localhost:3000/). At a narrow viewport,
select **About Us** from the menu and verify that the menu closes. Visit
`/edspark2023` directly and reload. Browser-history routing requires a
host that returns the application entry point for deep links.

Run `npm test -- --watchAll=false` to check the route list and
`npm run build` for the static bundle. For content changes, edit the
appropriate [page component](src/components/) and verify both desktop
and mobile layouts.

</details>
