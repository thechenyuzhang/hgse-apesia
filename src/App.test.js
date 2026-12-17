import { routes } from "./App";

test("site navigation and archived event pages have distinct routes", () => {
  const paths = routes.map(({ path }) => path);
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths).toEqual(expect.arrayContaining([
    "/", "/about-us", "/team", "/alumni", "/hiring", "/events", "/edspark2023",
  ]));
});
