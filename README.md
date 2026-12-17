# HGSE APESIA · Student organization website

A prospective member wants to know who runs the organization and how to
get involved. Someone returning after a conference may be looking for an
older program instead. This React site gives both readers a direct path
into Harvard GSE APESIA's work.

[Organization website](https://apesia.org/) · [Route definitions](src/App.js)

![APESIA site preview from June 2024](https://github.com/CharlieChenyuZhang/hgse-apesia/assets/22360911/89bf2a06-11af-4504-85d8-5030a830342e)

## Find a page

| Reader's question | Path |
| --- | --- |
| What does APESIA do? | `/about-us` and `/constitution` |
| Who is involved? | `/team` and `/alumni` |
| How can I participate? | `/hiring` and `/events` |
| What was on the EdSpark 2023 program? | `/edspark2023` |
| Where are the supporting event pages? | `/speakers`, `/schedule` and `/sponsor` |

The [navigation bar](src/components/ResponsiveAppBar.js) presents a
smaller set of destinations than the full route map. A page can remain
accessible by direct link after an event leaves the menu.

## Run and review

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
and mobile layouts. Treat event dates, recruitment copy and the preview
as historical material until confirmed by the organization.
