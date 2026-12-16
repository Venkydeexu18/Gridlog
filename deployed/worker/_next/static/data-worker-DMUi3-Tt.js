import { env as e } from "cloudflare:workers";
import { createRequire as t } from "module";
var n = [
    `Pangidi Town`,
    `RB Nagar`,
    `KV Banjara`,
    `Korrathenda`,
    `Donabanda`,
    `LV-1`,
    `LV-2`,
    `33KV`,
  ],
  r = [`EL`, `OL`, `ELOL`, `LC`, `BD`, `IF`],
  i = [`Station Load`, `11KV Voltage`];
function a(e) {
  if (!e) return 0;
  let [t, n, r] = e.split(`:`).map(Number);
  return t * 3600 + n * 60 + r;
}
function o(e) {
  return [Math.floor(e / 3600), Math.floor(e / 60) % 60, e % 60]
    .map((e) => String(e).padStart(2, `0`))
    .join(`:`);
}
function s(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    typeof t.date == `string` &&
    typeof t.feeder == `string` &&
    typeof t.event == `string` &&
    typeof t.load == `string` &&
    (t.max === null || (typeof t.max == `number` && Number.isFinite(t.max))) &&
    (t.min === null || (typeof t.min == `number` && Number.isFinite(t.min))) &&
    typeof t.id == `string` &&
    /^[a-f0-9-]{36}$/i.test(t.id) &&
    /^\d{4}-\d{2}-\d{2}$/.test(t.date) &&
    !isNaN(Date.parse(t.date)) &&
    new Date(t.date).toISOString().slice(0, 10) === t.date &&
    [t.feeder, t.event, t.load].every((e) => e.length <= 80) &&
    [t.duration, t.maxTime, t.minTime].every(
      (e) =>
        typeof e == `string` && (!e || /^\d{2,5}:[0-5]\d:[0-5]\d$/.test(e)),
    ) &&
    (t.max === null || t.min === null || t.max >= t.min)
  );
}
var c = () => e.DB;
async function l() {
  return (
    (await c()
      .prepare(`SELECT coalesce(max(rowid),0) AS n FROM records`)
      .first(`n`)) ?? 0
  );
}
async function* u(e, t, n) {
  let r = [`station=?`, `rowid<=?`],
    i = [e, n];
  t.month &&
    (r.push(`date>=? AND date<=?`), i.push(t.month + `-01`, t.month + `-31`));
  for (let e of [`feeder`, `event`, `load`])
    t[e] && (r.push(`json_extract(data,'$.` + e + `')=?`), i.push(t[e]));
  let a;
  for (;;) {
    let e =
        `SELECT data,date,created,id FROM records WHERE ` +
        r.join(` AND `) +
        (a ? ` AND (date,created,id)>(?,?,?)` : ``) +
        ` ORDER BY date,created,id LIMIT 500`,
      { results: t } = await c()
        .prepare(e)
        .bind(...i, ...(a ?? []))
        .all();
    if (!t.length || (yield t.map((e) => JSON.parse(e.data)), t.length < 500))
      return;
    let n = t[t.length - 1];
    a = [n.date, n.created, n.id];
  }
}
async function d(e, t) {
  let n =
      `SELECT data,date,created,id FROM records WHERE station=? ` +
      (t ? `AND (date,created,id)<(?,?,?) ` : ``) +
      `ORDER BY date DESC,created DESC,id DESC LIMIT 26`,
    { results: r } = await c()
      .prepare(n)
      .bind(e, ...(t ?? []))
      .all(),
    i = r.length > 25;
  i && r.pop();
  let a = r.at(-1);
  return {
    rows: r.map((e) => JSON.parse(e.data)),
    next: i && a ? JSON.stringify([a.date, a.created, a.id]) : null,
  };
}
async function f(e, t) {
  let [n, r] = await c().batch([
    c()
      .prepare(
        `SELECT count(*) AS count,count(distinct nullif(json_extract(data,'$.feeder'),'')) AS feeders,coalesce(sum(CAST(substr(t,1,length(t)-6) AS INTEGER)*3600+CAST(substr(t,-5,2) AS INTEGER)*60+CAST(substr(t,-2) AS INTEGER)),0) AS total FROM (SELECT data,json_extract(data,'$.duration') t FROM records WHERE station=? AND date=?)`,
      )
      .bind(e, t),
    c()
      .prepare(
        `SELECT data FROM records WHERE station=? ORDER BY date DESC,created DESC,id DESC LIMIT 3`,
      )
      .bind(e),
  ]);
  return {
    ...n.results[0],
    rows: r.results.map((e) => JSON.parse(String(e.data))),
  };
}
async function p(e) {
  let t = [];
  for await (let n of u(e, {}, await l())) t.push(...n);
  return t;
}
var m = `INSERT INTO register_history(event_id,at,action,detail,station) `;
async function h(t, n, r, i = crypto.randomUUID(), a = Date.now()) {
  await e.DB.prepare(m + `VALUES(?,?,?,?,?) ON CONFLICT(event_id) DO NOTHING`)
    .bind(i, a, n, r, t)
    .run();
}
async function g(t, n, r, i) {
  let a = e.DB,
    o = JSON.stringify(r),
    s = Date.now(),
    c,
    l = [r.date, r.feeder, r.event, r.duration, r.load]
      .filter(Boolean)
      .join(" · ");
  if (n === `Entry added`)
    c = a
      .prepare(
        `INSERT INTO records(id,date,data,created,station) VALUES(?,?,?,?,?) ON CONFLICT(id) DO NOTHING`,
      )
      .bind(r.id, r.date, o, s, t);
  else if (n === `Entry deleted`)
    c = a
      .prepare(`DELETE FROM records WHERE station=? AND id=? AND data=?`)
      .bind(t, r.id, o);
  else {
    let e = JSON.stringify(i);
    c = a
      .prepare(
        `UPDATE records SET date=?,data=? WHERE station=? AND id=? AND data=? AND data<>?`,
      )
      .bind(r.date, o, t, r.id, e, o);
    let n = {
        date: `Date`,
        feeder: `Feeder`,
        event: `Interruption`,
        duration: `Duration`,
        load: `Load`,
        max: `Max`,
        min: `Min`,
        maxTime: `Max duration`,
        minTime: `Min duration`,
      },
      s = Object.keys(n)
        .filter((e) => r[e] !== i[e])
        .map((e) => n[e] + ` ` + i[e] + ` → ` + r[e]);
    s.length && (l += ` · ` + s.join(`, `));
  }
  let [u] = await a.batch([
    c,
    a
      .prepare(m + `SELECT ?,?,?,?,? WHERE changes()>0`)
      .bind(crypto.randomUUID(), s, n, l, t),
  ]);
  if (u.meta.changes) return !0;
  let d = await a
    .prepare(`SELECT data FROM records WHERE station=? AND id=?`)
    .bind(t, r.id)
    .first(`data`);
  return n === `Entry deleted` ? d === null : d === o;
}
var _ = {
    date: `Entry date`,
    feeder: `Feeder name`,
    event: `Interruption`,
    duration: `Interruption duration`,
    load: `Load type`,
    max: `Maximum value`,
    maxTime: `Max duration`,
    min: `Minimum value`,
    minTime: `Min duration`,
  },
  v = { feeder: `Feeder names`, event: `Interruptions`, load: `Load types` },
  y = Object.keys(_),
  mandatoryOptions = y.filter((key) => key !== "load"),
  b = {
    id: `pangidi`,
    name: `Pangidi Sub Station`,
    version: 0,
    options: { feeder: n, event: r, load: i },
    required: mandatoryOptions,
  },
  x = (e) => new URL(e.url).searchParams.get(`station`) ?? `pangidi`;
function S(e, t, n) {
  for (let n of t.required)
    if (e[n] === `` || e[n] === null) return _[n] + ` is required.`;
  for (let r of Object.keys(v))
    if (e[r] && !t.options[r].includes(e[r]) && e[r] !== n?.[r])
      return `Choose a current ` + _[r].toLowerCase() + ` in ` + t.name + `.`;
  return y.some((t) => t !== `date` && e[t] !== `` && e[t] !== null)
    ? ``
    : `Enter at least one reading or selection.`;
}
function C(e) {
  const config = JSON.parse(e.config);
  return {
    id: e.id,
    name: e.name,
    version: e.version,
    ...config,
    required: config.required.filter((key) => key !== "load"),
  };
}
async function w(t) {
  let n = await e.DB.prepare(`SELECT * FROM stations WHERE id=?`)
    .bind(t)
    .first();
  return n ? C(n) : t === `pangidi` ? b : null;
}
async function T() {
  let { results: t } = await e.DB.prepare(
      `SELECT * FROM stations ORDER BY name_key`,
    ).all(),
    n = t.find((e) => e.id === `pangidi`);
  return [n ? C(n) : b, ...t.filter((e) => e.id !== `pangidi`).map(C)];
}
async function E(e) {
  return Response.json(await p(x(e)), {
    headers: { "Cache-Control": `no-store` },
  });
}
var D = () =>
  new Response(`This entry changed. Refresh Register and try again.`, {
    status: 409,
  });
const interruptionFields = ["feeder", "event", "duration"];
const readingFields = ["load", "max", "min", "maxTime", "minTime"];
function entryKind(row) {
  const interruption = interruptionFields.some((k) => row[k]);
  const load = readingFields.some((k) => row[k] !== "" && row[k] !== null);
  return interruption && load
    ? "combined"
    : interruption
      ? "interruption"
      : load
        ? "loads"
        : "empty";
}
function sectionRules(station, kind) {
  const skip =
    kind === "loads"
      ? interruptionFields
      : kind === "interruption"
        ? readingFields
        : [];
  return {
    ...station,
    required: station.required.filter((k) => !skip.includes(k)),
  };
}
async function saveSection(req, { kind, entries }) {
  const invalid = (text) => new Response(text, { status: 422 });
  if (
    !Array.isArray(entries) ||
    !entries.length ||
    !["loads", "interruption"].includes(kind) ||
    (kind === "interruption" && entries.length !== 1) ||
    entries.some((row) => !s(row) || entryKind(row) !== kind)
  )
    return invalid("Check the readings and durations.");
  const station = await w(x(req));
  if (!station) return new Response("Station not found", { status: 404 });
  const rules = sectionRules(station, kind);
  const types = new Set(),
    ids = new Set();
  for (const row of entries) {
    if (ids.has(row.id) || row.date !== entries[0].date)
      return invalid("Check the entry date and submit again.");
    ids.add(row.id);
    const problem = S(row, rules);
    if (problem) return invalid((row.load ? row.load + " · " : "") + problem);
    if (kind === "loads") {
      if (
        !row.load ||
        types.has(row.load) ||
        (row.max === null && row.min === null && !row.maxTime && !row.minTime)
      )
        return invalid("Check each load type and its values.");
      types.add(row.load);
    }
  }
  const db = e.DB,
    at = Date.now();
  const writes = [];
  for (const row of entries) {
    const detail = [row.date, row.feeder, row.event, row.duration, row.load]
      .filter(Boolean)
      .join(" · ");
    writes.push(
      db
        .prepare(
          "INSERT INTO records(id,date,data,created,station) VALUES(?,?,?,?,?)",
        )
        .bind(row.id, row.date, JSON.stringify(row), at, station.id),
      db
        .prepare(m + "VALUES(?,?,?,?,?)")
        .bind(crypto.randomUUID(), at, "Entry added", detail, station.id),
    );
  }
  // A duplicate ID rolls back the whole batch. Recognize only an exact retry.
  try {
    await db.batch(writes);
  } catch (err) {
    const prior = await db
      .prepare(
        "SELECT id,data FROM records WHERE station=? AND id IN (SELECT value FROM json_each(?))",
      )
      .bind(station.id, JSON.stringify([...ids]))
      .all();
    if (!prior.results.length) throw err;
    const saved = new Map(prior.results.map((row) => [row.id, row.data]));
    if (!entries.every((row) => saved.get(row.id) === JSON.stringify(row)))
      return D();
  }
  return Response.json({ saved: true });
}

async function O(e) {
  let t = await e.json().catch(() => null);
  if (t?.kind) return saveSection(e, t);
  if (!s(t))
    return new Response(`Check the readings and durations.`, { status: 400 });
  let n = await w(x(e));
  if (!n) return new Response(`Station not found`, { status: 404 });
  let r = S(t, n);
  return r
    ? new Response(r, { status: 422 })
    : (await g(n.id, `Entry added`, t))
      ? Response.json({ saved: !0 })
      : D();
}
async function k(e) {
  let t = await e.json().catch(() => null),
    n = t?.original,
    r = t?.entry;
  if (!s(n) || !s(r) || n.id !== r.id)
    return new Response(`Invalid entry`, { status: 400 });
  let i = await w(x(e));
  if (!i) return new Response(`Station not found`, { status: 404 });
  if (n.load && !r.load)
    return new Response("Select a load type.", { status: 422 });
  let a = S(r, sectionRules(i, entryKind(n)), n);
  return a
    ? new Response(a, { status: 422 })
    : (await g(i.id, `Entry edited`, r, n))
      ? Response.json({ saved: !0 })
      : D();
}
async function A(e) {
  let t = await e.json().catch(() => null);
  return s(t)
    ? (await g(x(e), `Entry deleted`, t))
      ? Response.json({ deleted: !0 })
      : D()
    : new Response(`Invalid entry`, { status: 400 });
}
var j = [
  "Master Excel download requested",
  `File linked`,
  `File unlinked`,
  `Local master updated`,
  `Local master update failed`,
  `Local master update cancelled`,
];
async function M(t) {
  let n = new URL(t.url).searchParams,
    r = Number(n.get(`before`) ?? 2 ** 53 - 1);
  if (!Number.isSafeInteger(r) || r <= 0)
    return new Response(`Invalid page`, { status: 400 });
  let i = n.get(`date`),
    a = [n.get(`station`) ?? `pangidi`, r],
    o = `station=? AND seq<?`;
  if (i !== null) {
    let e = Date.parse(i + `T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(i) ||
      !Number.isFinite(e) ||
      new Date(e).toISOString().slice(0, 10) !== i
    )
      return new Response(`Invalid date`, { status: 400 });
    let t = Date.parse(i + `T00:00:00+05:30`);
    ((o += ` AND at>=? AND at<?`), a.push(t, t + 864e5));
  }
  let { results: s } = await e.DB.prepare(
      `SELECT seq,at,action,detail FROM register_history WHERE ` +
        o +
        ` ORDER BY seq DESC LIMIT 26`,
    )
      .bind(...a)
      .all(),
    c = s.length > 25;
  return (
    c && s.pop(),
    Response.json(
      { rows: s, next: c ? s.at(-1).seq : null },
      { headers: { "Cache-Control": `no-store` } },
    )
  );
}
async function N(e) {
  let t = await e.json().catch(() => null);
  return !t ||
    !j.some((e) => e === t.action) ||
    typeof t.detail != `string` ||
    t.detail.length > 700 ||
    !Number.isSafeInteger(t.at) ||
    t.at <= 0 ||
    typeof t.id != `string` ||
    !/^[a-f0-9-]{36}$/i.test(t.id)
    ? new Response(`Invalid event`, { status: 400 })
    : (await h(
        new URL(e.url).searchParams.get(`station`) ?? `pangidi`,
        t.action,
        t.detail,
        t.id,
        t.at,
      ),
      Response.json({ logged: !0 }));
}
async function P() {
  return Response.json(await T(), { headers: { "Cache-Control": `no-store` } });
}
var F = (e, t = 400) => new Response(e, { status: t }),
  ee = (e) =>
    typeof e == `string` &&
    !!e.trim() &&
    e.trim().length <= 80 &&
    !/[\x00-\x1f\x7f]/.test(e);
async function I(t) {
  let n = await t.json().catch(() => null);
  if (!n) return F(`Invalid settings.`);
  let r = e.DB,
    i = n.op === `create`,
    a = i ? crypto.randomUUID() : (n.id ?? ``),
    o = i ? null : await w(a);
  if (!i && !o) return F(`Station not found.`, 404);
  if (o && o.version !== n.version)
    return F(`Settings changed. Review the latest settings and retry.`, 409);
  let s = i ? n.name : o?.name;
  if (!ee(s)) return F(`Enter a station name of up to 80 characters.`);
  let c = s.trim();
  if (i && c.toLowerCase() === b.name.toLowerCase())
    return F(`That station already exists.`);
  let l = o
      ? structuredClone({ options: o.options, required: o.required })
      : {
          options: { feeder: [], event: [], load: [] },
          required: [...mandatoryOptions],
        },
    u = c;
  if (!i)
    if (
      n.op === `rule` &&
      mandatoryOptions.includes(n.field) &&
      typeof n.required == `boolean`
    ) {
      let e = n.field;
      ((l.required = l.required.filter((t) => t !== e)),
        n.required && l.required.push(e),
        (u = _[e] + ` set to ` + (n.required ? `mandatory` : `optional`)));
    } else if (
      n.category &&
      Object.hasOwn(v, n.category) &&
      [`add`, `rename`, `remove`].includes(n.op ?? ``)
    ) {
      let e = l.options[n.category],
        t = typeof n.value == `string` ? n.value.trim() : ``,
        r = e.indexOf(n.previous ?? ``);
      if (n.op !== `add` && r < 0) return F(`Option has changed.`, 409);
      if (
        n.op !== `remove` &&
        (!ee(t) ||
          e.some((e, n) => n !== r && e.toLowerCase() === t.toLowerCase()))
      )
        return F(`Enter a unique name of up to 80 characters.`);
      (n.op === `add`
        ? e.push(t)
        : n.op === `rename`
          ? (e[r] = t)
          : e.splice(r, 1),
        (u =
          v[n.category] +
          ` · ` +
          (n.op === `rename`
            ? n.previous + ` → ` + t
            : n.op === `add`
              ? `Added ` + t
              : `Removed ` + n.previous)));
    } else return F(`Unknown settings action.`);
  let d = (o?.version ?? 0) + 1,
    f =
      d === 1
        ? r
            .prepare(
              `INSERT INTO stations(id,name,name_key,config,version) VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING`,
            )
            .bind(a, c, c.toLowerCase(), JSON.stringify(l), d)
        : r
            .prepare(
              `UPDATE stations SET config=?,version=? WHERE id=? AND version=?`,
            )
            .bind(JSON.stringify(l), d, a, n.version),
    [p] = await r.batch([
      f,
      r
        .prepare(
          `INSERT INTO register_history(event_id,at,action,detail,station) SELECT ?,?,?,?,? WHERE changes()>0`,
        )
        .bind(
          crypto.randomUUID(),
          Date.now(),
          i ? `Substation created` : `Settings changed`,
          u,
          a,
        ),
    ]);
  return p.meta.changes
    ? Response.json({ id: a, name: c, version: d, ...l })
    : F(
        `A station with that name exists or its settings changed. Review and retry.`,
        409,
      );
}
var L = class {
  constructor() {
    ((this.map = new Map()), (this.position = 0));
  }
  add(e) {
    let t = this.position++,
      n = JSON.stringify([e.feeder, e.event, e.load]),
      r = this.map.get(n);
    (r ||
      ((r = {
        feeder: e.feeder,
        event: e.event,
        load: e.load,
        count: 0,
        total: 0,
        high: e,
        low: e,
        highOrder: t,
        lowOrder: t,
      }),
      this.map.set(n, r)),
      r.count++,
      (r.total += a(e.duration)),
      e.max !== null &&
        (r.high.max === null || e.max > r.high.max) &&
        ((r.high = e), (r.highOrder = t)),
      e.min !== null &&
        (r.low.min === null || e.min < r.low.min) &&
        ((r.low = e), (r.lowOrder = t)));
  }
  values() {
    return Array.from(this.map.values());
  }
};
function R(e, t = ``, n = ``, r = ``) {
  let i = new Map(),
    a = new Map();
  for (let o of e) {
    if ((t && o.feeder !== t) || (n && o.event !== n) || (r && o.load !== r))
      continue;
    let e = JSON.stringify([o.feeder, o.event]),
      s = i.get(e) ?? { feeder: o.feeder, event: o.event, count: 0, total: 0 };
    if (
      (o.event && ((s.count += o.count), (s.total += o.total), i.set(e, s)),
      !o.load || (o.high.max === null && o.low.min === null))
    )
      continue;
    let c = a.get(o.load);
    if (!c) {
      a.set(o.load, {
        load: o.load,
        high: o.high,
        low: o.low,
        highOrder: o.highOrder,
        lowOrder: o.lowOrder,
      });
      continue;
    }
    (o.high.max !== null &&
      (c.high.max === null ||
        o.high.max > c.high.max ||
        (o.high.max === c.high.max && o.highOrder < c.highOrder)) &&
      ((c.high = o.high), (c.highOrder = o.highOrder)),
      o.low.min !== null &&
        (c.low.min === null ||
          o.low.min < c.low.min ||
          (o.low.min === c.low.min && o.lowOrder < c.lowOrder)) &&
        ((c.low = o.low), (c.lowOrder = o.lowOrder)));
  }
  return {
    groups: Array.from(i.values())
      .sort(
        (e, t) =>
          e.feeder.localeCompare(t.feeder) || e.event.localeCompare(t.event),
      )
      .map((e) => ({ ...e, duration: o(e.total) })),
    extremes: Array.from(a.values()).sort((e, t) =>
      e.load.localeCompare(t.load),
    ),
  };
}
async function z(e) {
  let t = new URL(e.url).searchParams.get(`station`) ?? `pangidi`,
    n = new URL(e.url).searchParams,
    r = (e) => Response.json(e, { headers: { "Cache-Control": `no-store` } });
  if (
    n.get(`view`) === `day` &&
    /^\d{4}-\d{2}-\d{2}$/.test(n.get(`date`) ?? ``)
  )
    return r(await f(t, n.get(`date`)));
  if (
    n.get(`view`) === `month` &&
    /^\d{4}-(0[1-9]|1[0-2])$/.test(n.get(`month`) ?? ``)
  ) {
    let e = new L();
    for await (let r of u(t, { month: n.get(`month`) }, await l()))
      for (let t of r) e.add(t);
    return r({ buckets: e.values() });
  }
  if (n.get(`view`) === `register`) {
    if (n.has("page")) {
      const requested = Number(n.get("page"));
      if (!Number.isSafeInteger(requested) || requested < 1)
        return new Response("Invalid page", { status: 400 });
      const size = 25;
      const count = await c()
        .prepare("SELECT count(*) AS total FROM records WHERE station=?")
        .bind(t)
        .first("total");
      const pages = Math.max(1, Math.ceil(count / size)),
        page = Math.min(pages, requested);
      const { results } = await c()
        .prepare(
          "SELECT data FROM records WHERE station=? ORDER BY date DESC,created DESC,id DESC LIMIT ? OFFSET ?",
        )
        .bind(t, size, (page - 1) * size)
        .all();
      return r({
        page,
        pages,
        rows: results.map((row) => JSON.parse(row.data)),
      });
    }
    let e = null;
    if (n.has(`before`)) {
      try {
        e = JSON.parse(n.get(`before`));
      } catch {
        return new Response(`Invalid cursor`, { status: 400 });
      }
      if (
        !Array.isArray(e) ||
        e.length !== 3 ||
        typeof e[0] != `string` ||
        !Number.isSafeInteger(e[1]) ||
        typeof e[2] != `string`
      )
        return new Response(`Invalid cursor`, { status: 400 });
    }
    return r(await d(t, e));
  }
  return new Response(`Invalid view`, { status: 400 });
}
var B = t(`/`);
try {
  B(`worker_threads`).Worker;
} catch {}
var V = Uint8Array,
  H = Uint16Array,
  te = Uint32Array,
  ne = new V([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0, 0, 0, 0,
  ]),
  re = new V([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 0, 0,
  ]),
  ie = new V([
    16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
  ]),
  ae = function (e, t) {
    for (var n = new H(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
    for (var i = new te(n[30]), r = 1; r < 30; ++r)
      for (var a = n[r]; a < n[r + 1]; ++a) i[a] = ((a - n[r]) << 5) | r;
    return [n, i];
  },
  U = ae(ne, 2),
  oe = U[0],
  se = U[1];
((oe[28] = 258), (se[258] = 28));
var ce = ae(re, 0);
ce[0];
for (var le = ce[1], W = new H(32768), G = 0; G < 32768; ++G) {
  var K = ((G & 43690) >>> 1) | ((G & 21845) << 1);
  ((K = ((K & 52428) >>> 2) | ((K & 13107) << 2)),
    (K = ((K & 61680) >>> 4) | ((K & 3855) << 4)),
    (W[G] = (((K & 65280) >>> 8) | ((K & 255) << 8)) >>> 1));
}
for (
  var q = function (e, t, n) {
      for (var r = e.length, i = 0, a = new H(t); i < r; ++i)
        e[i] && ++a[e[i] - 1];
      var o = new H(t);
      for (i = 0; i < t; ++i) o[i] = (o[i - 1] + a[i - 1]) << 1;
      var s;
      if (n) {
        s = new H(1 << t);
        var c = 15 - t;
        for (i = 0; i < r; ++i)
          if (e[i])
            for (
              var l = (i << 4) | e[i],
                u = t - e[i],
                d = o[e[i] - 1]++ << u,
                f = d | ((1 << u) - 1);
              d <= f;
              ++d
            )
              s[W[d] >>> c] = l;
      } else
        for (s = new H(r), i = 0; i < r; ++i)
          e[i] && (s[i] = W[o[e[i] - 1]++] >>> (15 - e[i]));
      return s;
    },
    J = new V(288),
    G = 0;
  G < 144;
  ++G
)
  J[G] = 8;
for (var G = 144; G < 256; ++G) J[G] = 9;
for (var G = 256; G < 280; ++G) J[G] = 7;
for (var G = 280; G < 288; ++G) J[G] = 8;
for (var ue = new V(32), G = 0; G < 32; ++G) ue[G] = 5;
var de = q(J, 9, 0),
  fe = q(ue, 5, 0),
  pe = function (e) {
    return ((e + 7) / 8) | 0;
  },
  me = function (e, t, n) {
    ((t == null || t < 0) && (t = 0),
      (n == null || n > e.length) && (n = e.length));
    var r = new (
      e.BYTES_PER_ELEMENT == 2 ? H : e.BYTES_PER_ELEMENT == 4 ? te : V
    )(n - t);
    return (r.set(e.subarray(t, n)), r);
  },
  he = [
    `unexpected EOF`,
    `invalid block type`,
    `invalid length/literal`,
    `invalid distance`,
    `stream finished`,
    `no stream handler`,
    ,
    `no callback`,
    `invalid UTF-8 data`,
    `extra field too long`,
    `date not in range 1980-2099`,
    `filename too long`,
    `stream finishing`,
    `invalid zip data`,
  ],
  Y = function (e, t, n) {
    var r = Error(t || he[e]);
    if (
      ((r.code = e),
      Error.captureStackTrace && Error.captureStackTrace(r, Y),
      !n)
    )
      throw r;
    return r;
  },
  X = function (e, t, n) {
    n <<= t & 7;
    var r = (t / 8) | 0;
    ((e[r] |= n), (e[r + 1] |= n >>> 8));
  },
  ge = function (e, t, n) {
    n <<= t & 7;
    var r = (t / 8) | 0;
    ((e[r] |= n), (e[r + 1] |= n >>> 8), (e[r + 2] |= n >>> 16));
  },
  _e = function (e, t) {
    for (var n = [], r = 0; r < e.length; ++r)
      e[r] && n.push({ s: r, f: e[r] });
    var i = n.length,
      a = n.slice();
    if (!i) return [we, 0];
    if (i == 1) {
      var o = new V(n[0].s + 1);
      return ((o[n[0].s] = 1), [o, 1]);
    }
    (n.sort(function (e, t) {
      return e.f - t.f;
    }),
      n.push({ s: -1, f: 25001 }));
    var s = n[0],
      c = n[1],
      l = 0,
      u = 1,
      d = 2;
    for (n[0] = { s: -1, f: s.f + c.f, l: s, r: c }; u != i - 1;)
      ((s = n[n[l].f < n[d].f ? l++ : d++]),
        (c = n[l != u && n[l].f < n[d].f ? l++ : d++]),
        (n[u++] = { s: -1, f: s.f + c.f, l: s, r: c }));
    for (var f = a[0].s, r = 1; r < i; ++r) a[r].s > f && (f = a[r].s);
    var p = new H(f + 1),
      m = ve(n[u - 1], p, 0);
    if (m > t) {
      var r = 0,
        h = 0,
        g = m - t,
        _ = 1 << g;
      for (
        a.sort(function (e, t) {
          return p[t.s] - p[e.s] || e.f - t.f;
        });
        r < i;
        ++r
      ) {
        var v = a[r].s;
        if (p[v] > t) ((h += _ - (1 << (m - p[v]))), (p[v] = t));
        else break;
      }
      for (h >>>= g; h > 0;) {
        var y = a[r].s;
        p[y] < t ? (h -= 1 << (t - p[y]++ - 1)) : ++r;
      }
      for (; r >= 0 && h; --r) {
        var b = a[r].s;
        p[b] == t && (--p[b], ++h);
      }
      m = t;
    }
    return [new V(p), m];
  },
  ve = function (e, t, n) {
    return e.s == -1
      ? Math.max(ve(e.l, t, n + 1), ve(e.r, t, n + 1))
      : (t[e.s] = n);
  },
  ye = function (e) {
    for (var t = e.length; t && !e[--t];);
    for (
      var n = new H(++t),
        r = 0,
        i = e[0],
        a = 1,
        o = function (e) {
          n[r++] = e;
        },
        s = 1;
      s <= t;
      ++s
    )
      if (e[s] == i && s != t) ++a;
      else {
        if (!i && a > 2) {
          for (; a > 138; a -= 138) o(32754);
          a > 2 &&
            (o(a > 10 ? ((a - 11) << 5) | 28690 : ((a - 3) << 5) | 12305),
            (a = 0));
        } else if (a > 3) {
          for (o(i), --a; a > 6; a -= 6) o(8304);
          a > 2 && (o(((a - 3) << 5) | 8208), (a = 0));
        }
        for (; a--;) o(i);
        ((a = 1), (i = e[s]));
      }
    return [n.subarray(0, r), t];
  },
  be = function (e, t) {
    for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
    return n;
  },
  xe = function (e, t, n) {
    var r = n.length,
      i = pe(t + 2);
    ((e[i] = r & 255),
      (e[i + 1] = r >>> 8),
      (e[i + 2] = e[i] ^ 255),
      (e[i + 3] = e[i + 1] ^ 255));
    for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
    return (i + 4 + r) * 8;
  },
  Se = function (e, t, n, r, i, a, o, s, c, l, u) {
    (X(t, u++, n), ++i[256]);
    for (
      var d = _e(i, 15),
        f = d[0],
        p = d[1],
        m = _e(a, 15),
        h = m[0],
        g = m[1],
        _ = ye(f),
        v = _[0],
        y = _[1],
        b = ye(h),
        x = b[0],
        S = b[1],
        C = new H(19),
        w = 0;
      w < v.length;
      ++w
    )
      C[v[w] & 31]++;
    for (var w = 0; w < x.length; ++w) C[x[w] & 31]++;
    for (
      var T = _e(C, 7), E = T[0], D = T[1], O = 19;
      O > 4 && !E[ie[O - 1]];
      --O
    );
    var k = (l + 5) << 3,
      A = be(i, J) + be(a, ue) + o,
      j =
        be(i, f) +
        be(a, h) +
        o +
        14 +
        3 * O +
        be(C, E) +
        (2 * C[16] + 3 * C[17] + 7 * C[18]);
    if (k <= A && k <= j) return xe(t, u, e.subarray(c, c + l));
    var M, N, P, F;
    if ((X(t, u, 1 + (j < A)), (u += 2), j < A)) {
      ((M = q(f, p, 0)), (N = f), (P = q(h, g, 0)), (F = h));
      var ee = q(E, D, 0);
      (X(t, u, y - 257), X(t, u + 5, S - 1), X(t, u + 10, O - 4), (u += 14));
      for (var w = 0; w < O; ++w) X(t, u + 3 * w, E[ie[w]]);
      u += 3 * O;
      for (var I = [v, x], L = 0; L < 2; ++L)
        for (var R = I[L], w = 0; w < R.length; ++w) {
          var z = R[w] & 31;
          (X(t, u, ee[z]),
            (u += E[z]),
            z > 15 && (X(t, u, (R[w] >>> 5) & 127), (u += R[w] >>> 12)));
        }
    } else ((M = de), (N = J), (P = fe), (F = ue));
    for (var w = 0; w < s; ++w)
      if (r[w] > 255) {
        var z = (r[w] >>> 18) & 31;
        (ge(t, u, M[z + 257]),
          (u += N[z + 257]),
          z > 7 && (X(t, u, (r[w] >>> 23) & 31), (u += ne[z])));
        var B = r[w] & 31;
        (ge(t, u, P[B]),
          (u += F[B]),
          B > 3 && (ge(t, u, (r[w] >>> 5) & 8191), (u += re[B])));
      } else (ge(t, u, M[r[w]]), (u += N[r[w]]));
    return (ge(t, u, M[256]), u + N[256]);
  },
  Ce = new te([
    65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632,
  ]),
  we = new V(0),
  Te = function (e, t, n, r, i, a) {
    var o = e.length,
      s = new V(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i),
      c = s.subarray(r, s.length - i),
      l = 0;
    if (!t || o < 8)
      for (var u = 0; u <= o; u += 65535) {
        var d = u + 65535;
        (d >= o && (c[l >> 3] = a), (l = xe(c, l + 1, e.subarray(u, d))));
      }
    else {
      for (
        var f = Ce[t - 1],
          p = f >>> 13,
          m = f & 8191,
          h = (1 << n) - 1,
          g = new H(32768),
          _ = new H(h + 1),
          v = Math.ceil(n / 3),
          y = 2 * v,
          b = function (t) {
            return (e[t] ^ (e[t + 1] << v) ^ (e[t + 2] << y)) & h;
          },
          x = new te(25e3),
          S = new H(288),
          C = new H(32),
          w = 0,
          T = 0,
          u = 0,
          E = 0,
          D = 0,
          O = 0;
        u < o;
        ++u
      ) {
        var k = b(u),
          A = u & 32767,
          j = _[k];
        if (((g[A] = j), (_[k] = A), D <= u)) {
          var M = o - u;
          if ((w > 7e3 || E > 24576) && M > 423) {
            ((l = Se(e, c, 0, x, S, C, T, E, O, u - O, l)),
              (E = w = T = 0),
              (O = u));
            for (var N = 0; N < 286; ++N) S[N] = 0;
            for (var N = 0; N < 30; ++N) C[N] = 0;
          }
          var P = 2,
            F = 0,
            ee = m,
            I = (A - j) & 32767;
          if (M > 2 && k == b(u - I))
            for (
              var L = Math.min(p, M) - 1,
                R = Math.min(32767, u),
                z = Math.min(258, M);
              I <= R && --ee && A != j;
            ) {
              if (e[u + P] == e[u + P - I]) {
                for (var B = 0; B < z && e[u + B] == e[u + B - I]; ++B);
                if (B > P) {
                  if (((P = B), (F = I), B > L)) break;
                  for (
                    var ie = Math.min(I, B - 2), ae = 0, N = 0;
                    N < ie;
                    ++N
                  ) {
                    var U = (u - I + N + 32768) & 32767,
                      oe = (U - g[U] + 32768) & 32767;
                    oe > ae && ((ae = oe), (j = U));
                  }
                }
              }
              ((A = j), (j = g[A]), (I += (A - j + 32768) & 32767));
            }
          if (F) {
            x[E++] = 268435456 | (se[P] << 18) | le[F];
            var ce = se[P] & 31,
              W = le[F] & 31;
            ((T += ne[ce] + re[W]), ++S[257 + ce], ++C[W], (D = u + P), ++w);
          } else ((x[E++] = e[u]), ++S[e[u]]);
        }
      }
      ((l = Se(e, c, a, x, S, C, T, E, O, u - O, l)),
        !a && l & 7 && (l = xe(c, l + 1, we)));
    }
    return me(s, 0, r + pe(l) + i);
  },
  Ee = (function () {
    for (var e = new Int32Array(256), t = 0; t < 256; ++t) {
      for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ (n >>> 1);
      e[t] = n;
    }
    return e;
  })(),
  De = function () {
    var e = -1;
    return {
      p: function (t) {
        for (var n = e, r = 0; r < t.length; ++r)
          n = Ee[(n & 255) ^ t[r]] ^ (n >>> 8);
        e = n;
      },
      d: function () {
        return ~e;
      },
    };
  },
  Oe = function (e, t, n, r, i) {
    return Te(
      e,
      t.level == null ? 6 : t.level,
      t.mem == null
        ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5)
        : 12 + t.mem,
      n,
      r,
      !i,
    );
  },
  ke = function (e, t) {
    var n = {};
    for (var r in e) n[r] = e[r];
    for (var r in t) n[r] = t[r];
    return n;
  },
  Z = function (e, t, n) {
    for (; n; ++t) ((e[t] = n), (n >>>= 8));
  },
  Ae = (function () {
    function e(e, t) {
      (!t && typeof e == `function` && ((t = e), (e = {})),
        (this.ondata = t),
        (this.o = e || {}));
    }
    return (
      (e.prototype.p = function (e, t) {
        this.ondata(Oe(e, this.o, 0, 0, !t), t);
      }),
      (e.prototype.push = function (e, t) {
        (this.ondata || Y(5), this.d && Y(4), (this.d = t), this.p(e, t || !1));
      }),
      e
    );
  })(),
  je = typeof TextEncoder < `u` && new TextEncoder(),
  Me = typeof TextDecoder < `u` && new TextDecoder();
try {
  Me.decode(we, { stream: !0 });
} catch {}
function Q(e, t) {
  if (t) {
    for (var n = new V(e.length), r = 0; r < e.length; ++r)
      n[r] = e.charCodeAt(r);
    return n;
  }
  if (je) return je.encode(e);
  for (
    var i = e.length,
      a = new V(e.length + (e.length >> 1)),
      o = 0,
      s = function (e) {
        a[o++] = e;
      },
      r = 0;
    r < i;
    ++r
  ) {
    if (o + 5 > a.length) {
      var c = new V(o + 8 + ((i - r) << 1));
      (c.set(a), (a = c));
    }
    var l = e.charCodeAt(r);
    l < 128 || t
      ? s(l)
      : l < 2048
        ? (s(192 | (l >> 6)), s(128 | (l & 63)))
        : l > 55295 && l < 57344
          ? ((l = (65536 + (l & 1047552)) | (e.charCodeAt(++r) & 1023)),
            s(240 | (l >> 18)),
            s(128 | ((l >> 12) & 63)),
            s(128 | ((l >> 6) & 63)),
            s(128 | (l & 63)))
          : (s(224 | (l >> 12)), s(128 | ((l >> 6) & 63)), s(128 | (l & 63)));
  }
  return me(a, 0, o);
}
var Ne = function (e) {
    return e == 1 ? 3 : e < 6 ? 2 : +(e == 9);
  },
  Pe = function (e) {
    var t = 0;
    if (e)
      for (var n in e) {
        var r = e[n].length;
        (r > 65535 && Y(9), (t += r + 4));
      }
    return t;
  },
  Fe = function (e, t, n, r, i, a, o, s) {
    var c = r.length,
      l = n.extra,
      u = s && s.length,
      d = Pe(l);
    (Z(e, t, o == null ? 67324752 : 33639248),
      (t += 4),
      o != null && ((e[t++] = 20), (e[t++] = n.os)),
      (e[t] = 20),
      (t += 2),
      (e[t++] = (n.flag << 1) | (a < 0 && 8)),
      (e[t++] = i && 8),
      (e[t++] = n.compression & 255),
      (e[t++] = n.compression >> 8));
    var f = new Date(n.mtime == null ? Date.now() : n.mtime),
      p = f.getFullYear() - 1980;
    if (
      ((p < 0 || p > 119) && Y(10),
      Z(
        e,
        t,
        (p << 25) |
          ((f.getMonth() + 1) << 21) |
          (f.getDate() << 16) |
          (f.getHours() << 11) |
          (f.getMinutes() << 5) |
          (f.getSeconds() >>> 1),
      ),
      (t += 4),
      a != -1 &&
        (Z(e, t, n.crc), Z(e, t + 4, a < 0 ? -a - 2 : a), Z(e, t + 8, n.size)),
      Z(e, t + 12, c),
      Z(e, t + 14, d),
      (t += 16),
      o != null &&
        (Z(e, t, u), Z(e, t + 6, n.attrs), Z(e, t + 10, o), (t += 14)),
      e.set(r, t),
      (t += c),
      d)
    )
      for (var m in l) {
        var h = l[m],
          g = h.length;
        (Z(e, t, +m), Z(e, t + 2, g), e.set(h, t + 4), (t += 4 + g));
      }
    return (u && (e.set(s, t), (t += u)), t);
  },
  Ie = function (e, t, n, r, i) {
    (Z(e, t, 101010256),
      Z(e, t + 8, n),
      Z(e, t + 10, n),
      Z(e, t + 12, r),
      Z(e, t + 16, i));
  },
  Le = (function () {
    function e(e) {
      ((this.filename = e),
        (this.c = De()),
        (this.size = 0),
        (this.compression = 0));
    }
    return (
      (e.prototype.process = function (e, t) {
        this.ondata(null, e, t);
      }),
      (e.prototype.push = function (e, t) {
        (this.ondata || Y(5),
          this.c.p(e),
          (this.size += e.length),
          t && (this.crc = this.c.d()),
          this.process(e, t || !1));
      }),
      e
    );
  })(),
  Re = (function () {
    function e(e, t) {
      var n = this;
      ((t ||= {}),
        Le.call(this, e),
        (this.d = new Ae(t, function (e, t) {
          n.ondata(null, e, t);
        })),
        (this.compression = 8),
        (this.flag = Ne(t.level)));
    }
    return (
      (e.prototype.process = function (e, t) {
        try {
          this.d.push(e, t);
        } catch (e) {
          this.ondata(e, null, t);
        }
      }),
      (e.prototype.push = function (e, t) {
        Le.prototype.push.call(this, e, t);
      }),
      e
    );
  })(),
  ze = (function () {
    function e(e) {
      ((this.ondata = e), (this.u = []), (this.d = 1));
    }
    return (
      (e.prototype.add = function (e) {
        var t = this;
        if ((this.ondata || Y(5), this.d & 2))
          this.ondata(Y(4 + (this.d & 1) * 8, 0, 1), null, !1);
        else {
          var n = Q(e.filename),
            r = n.length,
            i = e.comment,
            a = i && Q(i),
            o = r != e.filename.length || (a && i.length != a.length),
            s = r + Pe(e.extra) + 30;
          r > 65535 && this.ondata(Y(11, 0, 1), null, !1);
          var c = new V(s);
          Fe(c, 0, e, n, o, -1);
          var l = [c],
            u = function () {
              for (var e = 0, n = l; e < n.length; e++) {
                var r = n[e];
                t.ondata(null, r, !1);
              }
              l = [];
            },
            d = this.d;
          this.d = 0;
          var f = this.u.length,
            p = ke(e, {
              f: n,
              u: o,
              o: a,
              t: function () {
                e.terminate && e.terminate();
              },
              r: function () {
                if ((u(), d)) {
                  var e = t.u[f + 1];
                  e ? e.r() : (t.d = 1);
                }
                d = 1;
              },
            }),
            m = 0;
          ((e.ondata = function (n, r, i) {
            if (n) (t.ondata(n, r, i), t.terminate());
            else if (((m += r.length), l.push(r), i)) {
              var a = new V(16);
              (Z(a, 0, 134695760),
                Z(a, 4, e.crc),
                Z(a, 8, m),
                Z(a, 12, e.size),
                l.push(a),
                (p.c = m),
                (p.b = s + m + 16),
                (p.crc = e.crc),
                (p.size = e.size),
                d && p.r(),
                (d = 1));
            } else d && u();
          }),
            this.u.push(p));
        }
      }),
      (e.prototype.end = function () {
        var e = this;
        if (this.d & 2) {
          this.ondata(Y(4 + (this.d & 1) * 8, 0, 1), null, !0);
          return;
        }
        (this.d
          ? this.e()
          : this.u.push({
              r: function () {
                e.d & 1 && (e.u.splice(-1, 1), e.e());
              },
              t: function () {},
            }),
          (this.d = 3));
      }),
      (e.prototype.e = function () {
        for (var e = 0, t = 0, n = 0, r = 0, i = this.u; r < i.length; r++) {
          var a = i[r];
          n += 46 + a.f.length + Pe(a.extra) + (a.o ? a.o.length : 0);
        }
        for (var o = new V(n + 22), s = 0, c = this.u; s < c.length; s++) {
          var a = c[s];
          (Fe(o, e, a, a.f, a.u, -a.c - 2, t, a.o),
            (e += 46 + a.f.length + Pe(a.extra) + (a.o ? a.o.length : 0)),
            (t += a.b));
        }
        (Ie(o, e, this.u.length, n, t), this.ondata(null, o, !0), (this.d = 2));
      }),
      (e.prototype.terminate = function () {
        for (var e = 0, t = this.u; e < t.length; e++) t[e].t();
        this.d = 2;
      }),
      e
    );
  })(),
  $ = (e) => (e ? { time: e } : ``),
  Be = (e) =>
    e.replaceAll(`&`, `&amp;`).replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`),
  Ve = [`Daily register`, `Interruption analysis`, `Load analysis`],
  He = [
    `Entry`,
    `Day`,
    `Date`,
    `Substation`,
    `Feeder`,
    `Interruption`,
    `Duration`,
    `Load`,
    `Maximum`,
    `Max duration`,
    `Minimum`,
    `Min duration`,
  ];
function Ue(sheets = Ve) {
  let e = {},
    t = (t, n) => (e[t] = Q(`<?xml version="1.0" encoding="UTF-8"?>` + n)),
    n = `http://schemas.openxmlformats.org/spreadsheetml/2006/main`,
    r = (e) =>
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      e.join(``) +
      `</Relationships>`,
    i = (e, t, n) =>
      `<Relationship Id="rId` +
      e +
      `" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/` +
      t +
      `" Target="` +
      n +
      `"/>`;
  return (
    t(`_rels/.rels`, r([i(1, `officeDocument`, `xl/workbook.xml`)])),
    t(
      `[Content_Types].xml`,
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>` +
        [
          `workbook`,
          `styles`,
          ...sheets.map((e, t) => `worksheets/sheet` + (t + 1)),
        ]
          .map(
            (e, t) =>
              `<Override PartName="/xl/` +
              e +
              `.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.` +
              ([`sheet.main`, `styles`][t] || `worksheet`) +
              `+xml"/>`,
          )
          .join(``) +
        `</Types>`,
    ),
    t(
      `xl/workbook.xml`,
      `<workbook xmlns="` +
        n +
        `" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>` +
        sheets
          .map(
            (e, t) =>
              `<sheet name="` +
              e +
              `" sheetId="` +
              (t + 1) +
              `" r:id="rId` +
              (t + 1) +
              `"/>`,
          )
          .join(``) +
        `</sheets></workbook>`,
    ),
    t(
      `xl/_rels/workbook.xml.rels`,
      r([
        ...sheets.map((e, t) =>
          i(t + 1, `worksheet`, `worksheets/sheet` + (t + 1) + `.xml`),
        ),
        i(sheets.length + 1, `styles`, `styles.xml`),
      ]),
    ),
    t(
      `xl/styles.xml`,
      `<styleSheet xmlns="` +
        n +
        `"><numFmts count="1"><numFmt numFmtId="164" formatCode="[hh]:mm:ss"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF173954"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" applyFill="1" applyFont="1"/><xf numFmtId="164" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    ),
    e
  );
}
function We(e) {
  return (
    `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="` +
    e +
    `" width="21" customWidth="1"/></cols><sheetData>`
  );
}
function Ge(e, t) {
  return (
    `</sheetData><autoFilter ref="A1:` +
    String.fromCharCode(64 + e) +
    t +
    `"/></worksheet>`
  );
}
function Ke(e, t) {
  let n = e
    .map((e, n) => {
      let r = String.fromCharCode(65 + n) + t;
      return typeof e == `string`
        ? `<c r="` +
            r +
            `" s="` +
            +(t === 1) +
            `" t="inlineStr"><is><t>` +
            Be(e) +
            `</t></is></c>`
        : `<c r="` +
            r +
            `" s="` +
            (typeof e == `number` ? 0 : 2) +
            `"><v>` +
            (typeof e == `number` ? e : a(e.time) / 86400) +
            `</v></c>`;
    })
    .join(``);
  return `<row r="` + t + `">` + n + `</row>`;
}
function monthlyStyles(original) {
  const fills = ["146C64", "E5EFFB", "DDF3EC", "F4F8FC"]
    .map(
      (color) =>
        '<fill><patternFill patternType="solid"><fgColor rgb="FF' +
        color +
        '"/><bgColor indexed="64"/></patternFill></fill>',
    )
    .join("");
  const border =
    "<border>" +
    ["left", "right", "top", "bottom"]
      .map(
        (edge) =>
          "<" + edge + ' style="thin"><color rgb="FFCCDCE8"/></' + edge + ">",
      )
      .join("") +
    "<diagonal/></border>";
  const formats = [
    [2, 3],
    [3, 1],
    [4, 2],
    [5, 2],
    [0, 0],
    [6, 0],
    [0, 2, 0, "left"],
    [6, 2, 0, "left"],
    [0, 0, 165],
    [6, 0, 165],
    [0, 0, 164],
    [6, 0, 164],
    [0, 0, 166],
    [6, 0, 166],
    [2, 1],
  ];
  const styles = formats
    .map(
      ([fill, font, format = 0, align = "center"]) =>
        '<xf xfId="0" fontId="' +
        font +
        '" fillId="' +
        fill +
        '" borderId="1" numFmtId="' +
        format +
        '" applyNumberFormat="1" applyAlignment="1" applyBorder="1" applyFill="1" applyFont="1"><alignment horizontal="' +
        align +
        '" vertical="center" wrapText="1"/></xf>',
    )
    .join("");
  return Q(
    new TextDecoder()
      .decode(original)
      .replace('numFmts count="1"', 'numFmts count="3"')
      .replace(
        "</numFmts>",
        '<numFmt numFmtId="165" formatCode="[hh]:mm"/><numFmt numFmtId="166" formatCode="dd-mm-yy"/></numFmts>',
      )
      .replace('fonts count="2"', 'fonts count="4"')
      .replace(
        "</fonts>",
        '<font><b/><color rgb="FF173954"/><sz val="10"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="15"/><name val="Calibri"/></font></fonts>',
      )
      .replace('fills count="3"', 'fills count="7"')
      .replace("</fills>", fills + "</fills>")
      .replace('borders count="1"', 'borders count="2"')
      .replace("</borders>", border + "</borders>")
      .replace('cellXfs count="3"', 'cellXfs count="18"')
      .replace("</cellXfs>", styles + "</cellXfs>"),
  );
}
function monthlySheet(
  { station, month, feeder, event, load },
  groups,
  extremes,
) {
  const names = [
    ...new Set([
      ...(feeder ? [feeder] : station.options.feeder),
      ...groups.map((group) => group.feeder),
    ]),
  ];
  const events = [
    ...new Set([
      ...(event ? [event] : station.options.event),
      ...groups.map((group) => group.event),
    ]),
  ];
  const records = names.map((name) => ({ name, cells: new Map() }));
  const byName = new Map(records.map((record) => [record.name, record]));
  const normalize = (name) => name.toLowerCase().replace(/[\s-]+/g, "");
  for (const group of groups)
    byName.get(group.feeder).cells.set(group.event, group);
  for (const reading of extremes) {
    const matches = records.filter(
      (record) => normalize(record.name) === normalize(reading.load),
    );
    const record =
      byName.get(reading.load) ?? (matches.length === 1 ? matches[0] : null);
    if (record && !record.reading) record.reading = reading;
    else records.push({ name: reading.load, cells: new Map(), reading });
  }
  const visible = records.filter(
    (record) =>
      record.cells.size ||
      record.reading ||
      (!event && !load && byName.has(record.name)),
  );
  const column = (index) => {
    let label = "";
    while (index > 0) {
      index--;
      label = String.fromCharCode(65 + (index % 26)) + label;
      index = Math.floor(index / 26);
    }
    return label;
  };
  const widths = [
    7,
    24,
    ...events.flatMap(() => [15, 12]),
    11,
    11,
    13,
    11,
    11,
    13,
  ];
  const merges = [],
    lines = [];
  function cell(index, row, value, style) {
    const tag = '<c r="' + column(index) + row + '" s="' + style + '"';
    return typeof value === "number"
      ? tag + "><v>" + value + "</v></c>"
      : tag + ' t="inlineStr"><is><t>' + Be(value ?? "—") + "</t></is></c>";
  }
  const headers = Array.from({ length: 4 }, () =>
    Array(widths.length).fill(""),
  );
  function header(left, top, right, bottom, text, style) {
    if (left !== right || top !== bottom)
      merges.push(
        '<mergeCell ref="' +
          column(left) +
          top +
          ":" +
          column(right) +
          bottom +
          '"/>',
      );
    for (let row = top; row <= bottom; row++)
      for (let index = left; index <= right; index++)
        headers[row - 1][index - 1] = cell(
          index,
          row,
          row === top && index === left ? text : "",
          style,
        );
  }
  const end = widths.length;
  const period = new Date(month + "-01T00:00:00Z").toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  header(
    1,
    1,
    end,
    1,
    [station.name, period + " report", feeder, event, load]
      .filter(Boolean)
      .join("  |  "),
    3,
  );
  header(1, 2, 1, 4, "S.No.", 17);
  header(2, 2, 2, 4, "Feeder name", 17);
  if (events.length) header(3, 2, end - 6, 2, "Interruptions", 17);
  events.forEach((type, index) => {
    const start = index * 2 + 3;
    header(start, 3, start + 1, 3, type, 5);
    header(start, 4, start, 4, "Occurrences", 5);
    header(start + 1, 4, start + 1, 4, "Duration", 5);
  });
  header(end - 5, 2, end, 2, "Load data", 4);
  ["Maximum", "Minimum"].forEach((label, index) => {
    const start = end - 5 + 3 * index;
    header(start, 3, start + 2, 3, label, 6);
    ["Load", "Time", "Date"].forEach((title, offset) =>
      header(start + offset, 4, start + offset, 4, title, 6),
    );
  });
  const line = (row, height, cells) =>
    lines.push(
      '<row r="' +
        row +
        '" ht="' +
        height +
        '" customHeight="1">' +
        cells.join("") +
        "</row>",
    );
  headers.forEach((cells, index) =>
    line(index + 1, index === 0 ? 34 : 24, cells),
  );
  visible.forEach((record, index) => {
    const stripe = index % 2,
      row = index + 5,
      cells = [];
    const add = (value, style = 7) =>
      cells.push(cell(cells.length + 1, row, value, style + stripe));
    const time = (value) =>
      value
        ? add(a(value) / 86400, value.endsWith(":00") ? 11 : 13)
        : add(null);
    add(index + 1);
    add(record.name || "Unassigned", 9);
    for (const type of events) {
      const group = record.cells.get(type);
      add(group?.count);
      time(group?.duration);
    }
    for (const maximum of [true, false]) {
      const reading = maximum ? record.reading?.high : record.reading?.low;
      const value = maximum ? reading?.max : reading?.min;
      add(value);
      time(value == null ? null : maximum ? reading.maxTime : reading.minTime);
      if (value == null) add(null);
      else add(Date.parse(reading.date) / 86400000 + 25569, 15);
    }
    line(row, Math.max(23, 16 * Math.ceil(record.name.length / 19)), cells);
  });
  const columns = widths
    .map(
      (width, index) =>
        '<col min="' +
        (index + 1) +
        '" max="' +
        (index + 1) +
        '" width="' +
        width +
        '" customWidth="1"/>',
    )
    .join("");
  return Q(
    '<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane xSplit="2" ySplit="4" topLeftCell="C5" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols>' +
      columns +
      "</cols><sheetData>" +
      lines.join("") +
      '</sheetData><mergeCells count="' +
      merges.length +
      '">' +
      merges.join("") +
      '</mergeCells><printOptions horizontalCentered="1"/><pageMargins left="0.25" right="0.25" top="0.35" bottom="0.35" header="0.15" footer="0.15"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>',
  );
}
function qe(e, t, report) {
  const offset = report ? 1 : 0;
  let n,
    r,
    i = 1,
    a = 0,
    o = ``,
    s = 0,
    c = new L();
  function l(e) {
    let t = new Re(e, { level: 1 });
    return (n.add(t), t);
  }
  return new ReadableStream({
    start(e) {
      n = new ze((t, n, r) => {
        if (t) {
          e.error(t);
          return;
        }
        (n.length && (s++, e.enqueue(n)), r && e.close());
      });
      for (let [e, t] of Object.entries(
        Ue(report ? ["Monthly analysis", ...Ve] : Ve),
      ))
        l(e).push(report && e === "xl/styles.xml" ? monthlyStyles(t) : t, !0);
      ((r = l("xl/worksheets/sheet" + (1 + offset) + ".xml")),
        r.push(Q(We(12) + Ke(He, 1))));
    },
    async pull() {
      let u = s;
      for (; s === u;) {
        let n = await e.next();
        if (n.done) break;
        let l = ``;
        for (let e of n.value)
          (e.date !== o && (a++, (o = e.date)),
            c.add(e),
            (l += Ke(
              [
                i,
                a,
                e.date,
                t,
                e.feeder,
                e.event,
                $(e.duration),
                e.load,
                e.max ?? ``,
                $(e.maxTime),
                e.min ?? ``,
                $(e.minTime),
              ],
              ++i,
            )));
        if ((r.push(Q(l)), s !== u)) return;
      }
      r.push(Q(Ge(12, i)), !0);
      let { groups: d, extremes: f } = R(c.values());
      if (report) {
        const configured = report.load ? [report.load] :
          report.feeder || report.event ? [] : report.station.options.load;
        const recorded = new Set(f.map(reading => reading.load));
        for (const name of configured) {
          if (!recorded.has(name)) f.push({ load: name });
        }
        l("xl/worksheets/sheet1.xml").push(monthlySheet(report, d, f), true);
      }
      ([
        [
          [`Feeder`, `Interruption`, `Occurrences`, `Duration`],
          ...d.map((e) => [e.feeder, e.event, e.count, $(e.duration)]),
        ],
        [
          [
            `Load`,
            `Maximum`,
            `Date of max`,
            `Feeder at max`,
            `Max duration`,
            `Minimum`,
            `Date of min`,
            `Feeder at min`,
            `Min duration`,
          ],
          ...f.map(({ load: e, high: t, low: n }) => !t && !n ? [e, ...Array(8).fill("—")] : [
            e,
            t.max ?? ``,
            t.max === null ? `` : t.date,
            t.max === null ? `` : t.feeder,
            t.max === null ? `` : $(t.maxTime),
            n.min ?? ``,
            n.min === null ? `` : n.date,
            n.min === null ? `` : n.feeder,
            n.min === null ? `` : $(n.minTime),
          ]),
        ],
      ].forEach((e, t) => {
        let n = e[0].length;
        l(`xl/worksheets/sheet` + (t + 2 + offset) + `.xml`).push(
          Q(We(n) + e.map((e, t) => Ke(e, t + 1)).join(``) + Ge(n, e.length)),
          !0,
        );
      }),
        n.end());
    },
    async cancel() {
      await e.return(void 0);
    },
  });
}
// Only read a bounded range of the station's existing (date,created,id) index.
// Take the revision and rows together so concurrent edits cannot mix snapshots.
async function workbookPage(params, station) {
  const db = c(),
    size = 500;
  const revisionQuery = db
    .prepare(
      "SELECT seq FROM register_history WHERE station=? AND action IN ('Entry added','Entry edited','Entry deleted','Settings changed','Substation created') ORDER BY seq DESC LIMIT 1",
    )
    .bind(station.id);
  if (params.get("check") === "revision") {
    return Response.json(
      { revision: String((await revisionQuery.first("seq")) ?? 0) },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  }
  let cursor = null;
  if (params.has("after")) {
    try {
      cursor = JSON.parse(params.get("after"));
    } catch {
      return F("Invalid cursor.");
    }
    if (
      !Array.isArray(cursor) ||
      cursor.length !== 3 ||
      typeof cursor[0] !== "string" ||
      !Number.isSafeInteger(cursor[1]) ||
      typeof cursor[2] !== "string"
    )
      return F("Invalid cursor.");
  }
  const [history, page] = await db.batch([
    revisionQuery,
    db
      .prepare(
        "SELECT date,created,id,data FROM records WHERE station=?" +
          (cursor ? " AND (date,created,id)>(?,?,?)" : "") +
          " ORDER BY date,created,id LIMIT 501",
      )
      .bind(station.id, ...(cursor || [])),
  ]);
  const revision = String(history.results[0]?.seq ?? 0);
  if (cursor && params.get("revision") !== revision)
    return F("Register changed. Please retry.", 409);
  const rows = page.results,
    more = rows.length > size;
  if (more) rows.pop();
  const last = rows.at(-1);
  return Response.json(
    {
      revision,
      station: station.id,
      name: station.name,
      rows: rows.map((row) => row.data),
      next: more ? [last.date, last.created, last.id] : null,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

async function Je(e) {
  let t = new URL(e.url).searchParams,
    n = await w(t.get(`station`) ?? `pangidi`);
  if (!n) return new Response(`Station not found`, { status: 404 });
  if (t.get("part") === "register-v1") return workbookPage(t, n);
  let r = t.get(`month`),
    i = t.get(`feeder`),
    a = t.get(`event`),
    o = t.get(`load`);
  if (
    (r && !/^\d{4}-(0[1-9]|1[0-2])$/.test(r)) ||
    (i && i.length > 80) ||
    (a && a.length > 80) ||
    (o && o.length > 80) ||
    ((i || a || o) && !r)
  )
    return new Response(`Invalid report filters`, { status: 400 });
  let s = u(n.id, { month: r, feeder: i, event: a, load: o }, await l()),
    c = [
      n.id === `pangidi` ? `Pangidi` : n.name,
      r || `master-register`,
      i,
      a,
      o,
    ]
      .filter(Boolean)
      .join(`-`);
  return (
    t.get(`purpose`) !== `sync` &&
      (await h(
        n.id,
        r
          ? i || a || o
            ? `Filtered Excel download requested`
            : `Monthly Excel download requested`
          : `Master Excel download requested`,
        c + `.xlsx`,
      )),
    new Response(
      qe(
        s,
        n.name,
        r ? { station: n, month: r, feeder: i, event: a, load: o } : null,
      ),
      {
        headers: {
          "Content-Type": `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,
          "Content-Disposition":
            `attachment; filename="` +
            c.replace(/[^a-zA-Z0-9 ._-]/g, `_`) +
            `.xlsx"; filename*=UTF-8''` +
            encodeURIComponent(c + `.xlsx`),
          "Cache-Control": `no-store`,
        },
      },
    )
  );
}
var Ye = {
  "/api/entries": { GET: E, POST: O, PATCH: k, DELETE: A },
  "/api/history": { GET: M, POST: N },
  "/api/stations": { GET: P, POST: I },
  "/api/views": { GET: z },
  "/api/workbook": { GET: Je },
};
function Xe(e) {
  let t = Ye[new URL(e.url).pathname],
    n = t?.[e.method];
  return n
    ? n(e)
    : new Response(`Unknown data operation`, { status: t ? 405 : 404 });
}
export { Xe as serveData };
