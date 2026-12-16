const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    page.setDefaultTimeout(4500);
    page.on("pageerror", (err) => console.log(err.message));
    page.on("response", (r) => {
      if (r.status() >= 400) console.log(r.status(), r.url());
    });
    await page.goto("http://localhost:8794");
    await page.fill("[name=pin]", "1234");
    await page.click("button");
    await page.waitForTimeout(1400);
    console.log((await page.locator("body").innerText()).slice(0, 800));
    await page.screenshot({ path: "mobile.png", fullPage: true });
    const field = (name) => page.locator('[name="' + name + '"]');
    const click = (name) =>
      page.getByRole("button", { name, exact: true }).click();
    assert.equal(await field("load").count(), 0);
    await click("Settings");
    await page.locator(".ruleGrid").waitFor();
    assert.equal(await page.locator(".ruleGrid input").count(), 8);
    assert.doesNotMatch(
      await page.locator(".ruleGrid").innerText(),
      /Load type/i,
    );
    await click("Daily entry");
    const request = page.request,
      url = "http://localhost:8794/api/entries?station=pangidi";
    const get = async () => await (await request.get(url)).json();
    const legacy = {
      id: crypto.randomUUID(),
      date: new Date().toISOString().slice(0, 10),
      feeder: "RB Nagar",
      event: "EL",
      duration: "01:23:45",
      load: "Station Load",
      max: 27,
      maxTime: "01:00:00",
      min: 2,
      minTime: "02:00:00",
    };
    assert.equal((await request.post(url, { data: legacy })).status(), 200);
    const before = await get();
    await field("feeder").selectOption({ index: 1 });
    await field("event").selectOption({ index: 1 });
    await field("duration").fill("011000");
    for (const i of [0, 1])
      for (const [k, v] of Object.entries({
        max: String(12 + i),
        min: String(i),
        maxTime: "1011",
        minTime: "0022",
      }))
        await field(i + "-" + k).fill(v);
    await click("Submit interruption");
    await page
      .getByText("Interruption saved.", { exact: false })
      .first()
      .waitFor();
    assert.equal(await field("0-max").inputValue(), "12");
    assert.equal(await field("duration").inputValue(), "");
    await field("duration").fill("001500");
    await field("1-min").fill("25");
    await click("Submit load readings");
    await page.getByText(/maximum must be at least/).waitFor();
    assert.equal((await get()).length, before.length + 1);
    await field("1-min").fill("1");
    await page.locator(".dateTrigger").click();
    const chosen = page
      .locator("dialog[open] button[aria-pressed=false]")
      .first();
    const chosenDate = await chosen.getAttribute("aria-label");
    await chosen.click();
    const post = page.waitForRequest(
      (r) => r.url() === url && r.method() === "POST",
    );
    await click("Submit load readings");
    await page
      .getByText("Load readings saved.", { exact: false })
      .first()
      .waitFor();
    assert.equal(await field("duration").inputValue(), "00:15:00");
    assert.equal(await field("0-max").inputValue(), "");
    const payload = (await post).postDataJSON();
    assert.ok(payload.entries.every((row) => row.date === chosenDate));
    assert.equal(payload.entries[0].maxTime, "10:11:00");
    assert.equal(payload.entries[0].minTime, "00:22:00");
    assert.equal((await request.post(url, { data: payload })).status(), 200);
    const after = await get();
    assert.equal(after.length, before.length + 3);
    for (const row of before)
      assert.deepEqual(
        after.find((r) => r.id === row.id),
        row,
      );
    for (const row of payload.entries)
      assert.deepEqual(
        after.find((r) => r.id === row.id),
        row,
      );
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      390,
    );
    await click("Register");
    await page.getByText("Station Load", { exact: true }).first().waitFor();
    await page
      .locator("td")
      .getByText("10:11", { exact: true })
      .first()
      .waitFor();
    const loadRow = page
      .locator("tbody tr")
      .filter({ hasText: "11KV Voltage" })
      .first();
    await loadRow.getByText("Delete").click();
    await page
      .locator("#delete-detail")
      .getByText(/11KV Voltage/)
      .waitFor();
    await click("Cancel");
    await loadRow.getByText("Edit").click();
    await field("maxTime").waitFor();
    assert.equal(await field("feeder").count(), 0);
    await click("Cancel");
    await page
      .locator("tbody tr")
      .filter({ hasText: "Pangidi Town" })
      .first()
      .getByText("Edit")
      .click();
    await field("feeder").waitFor();
    assert.equal(await field("maxTime").count(), 0);
    await click("Cancel");
    const partial = structuredClone(payload);
    partial.entries[0].id = crypto.randomUUID();
    assert.equal((await request.post(url, { data: partial })).status(), 409);
    assert.deepEqual(await get(), after);
    await page
      .locator("tr")
      .filter({ hasText: "RB Nagar" })
      .first()
      .getByText("Edit", { exact: true })
      .click();
    assert.equal(await field("max").inputValue(), "27");
    assert.equal(await field("duration").inputValue(), "01:23:45");
    assert.equal(await field("maxTime").inputValue(), "01:00");
    assert.equal(await field("minTime").inputValue(), "02:00");
    await click("Cancel");
    assert.deepEqual(await get(), after);
    await page.setViewportSize({ width: 1280, height: 900 });
    await click("Daily entry");
    await page.getByText("Submit load readings").waitFor();
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      1280,
    );
    if (process.env.PAGINATION_TEST) {
      for (let i = 0; i < 125; i++) {
        const record = {
          ...legacy,
          id: crypto.randomUUID(),
          date: "2021-01-01",
          max: 100 + i,
        };
        assert.equal((await request.post(url, { data: record })).status(), 200);
      }
      const pages = Math.ceil((after.length + 125) / 25);
      await click("Register");
      const waitPage = (number) =>
        page
          .locator(
            '.registerPages [aria-current="page"][aria-label="Page ' +
              number +
              '"]',
          )
          .waitFor();
      await waitPage(1);
      await click("Page " + pages);
      await waitPage(pages);
      assert.equal(
        await page.locator("tbody tr").count(),
        (after.length + 125) % 25 || 25,
      );
      await click("Previous page");
      await waitPage(pages - 1);
      await click("Next page");
      await waitPage(pages);
      await click("Page 1");
      await waitPage(1);
      await page.setViewportSize({ width: 390, height: 844 });
      await click("Page " + pages);
      await waitPage(pages);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        390,
      );

      await click("Page 1");
      await waitPage(1);
      await page.locator(".registerPages").screenshot({ path: "pager.png" });
      await click("Page 2");
      await waitPage(2);
      await click("Page 3");
      await waitPage(3);
      await click("Next page");
      await waitPage(4);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        390,
      );
      console.log("pagination passed", pages);
    }
    console.log("passed");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
