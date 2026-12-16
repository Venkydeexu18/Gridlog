import { r as e } from "./rolldown-runtime-C60lm6uB.js";
import { i as t, r as n } from "./framework-D_rUT4EX.js";
import { t as r } from "./access-tSqf9PJ_.js";
var i = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  a = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  o = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) =>
      n ? n.toUpperCase() : t.toLowerCase(),
    ),
  s = (e) => {
    let t = o(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  c = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  l = (e) => {
    for (let t in e)
      if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
    return !1;
  },
  u = e(t(), 1),
  d = (0, u.createContext)({}),
  f = () => (0, u.useContext)(d),
  p = (0, u.forwardRef)(
    (
      {
        color: e,
        size: t,
        strokeWidth: n,
        absoluteStrokeWidth: r,
        className: a = ``,
        children: o,
        iconNode: s,
        ...d
      },
      p,
    ) => {
      let {
          size: m = 24,
          strokeWidth: h = 2,
          absoluteStrokeWidth: g = !1,
          color: _ = `currentColor`,
          className: v = ``,
        } = f() ?? {},
        y = (r ?? g) ? (Number(n ?? h) * 24) / Number(t ?? m) : (n ?? h);
      return (0, u.createElement)(
        `svg`,
        {
          ref: p,
          ...c,
          width: t ?? m ?? c.width,
          height: t ?? m ?? c.height,
          stroke: e ?? _,
          strokeWidth: y,
          className: i(`lucide`, v, a),
          ...(!o && !l(d) && { "aria-hidden": `true` }),
          ...d,
        },
        [
          ...s.map(([e, t]) => (0, u.createElement)(e, t)),
          ...(Array.isArray(o) ? o : [o]),
        ],
      );
    },
  ),
  m = (e, t) => {
    let n = (0, u.forwardRef)(({ className: n, ...r }, o) =>
      (0, u.createElement)(p, {
        ref: o,
        iconNode: t,
        className: i(`lucide-${a(s(e))}`, `lucide-${e}`, n),
        ...r,
      }),
    );
    return ((n.displayName = s(e)), n);
  },
  h = m(`activity`, [
    [
      `path`,
      {
        d: `M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,
        key: `169zse`,
      },
    ],
  ]),
  g = m(`book-open`, [
    [`path`, { d: `M12 5v16`, key: `1f6ucr` }],
    [
      `path`,
      {
        d: `M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,
        key: `1fyvmf`,
      },
    ],
  ]),
  _ = m(`calendar-days`, [
    [`path`, { d: `M8 2v3`, key: `1ioesn` }],
    [`path`, { d: `M16 2v3`, key: `otl347` }],
    [
      `rect`,
      { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` },
    ],
    [`path`, { d: `M3 9h18`, key: `1pudct` }],
    [`path`, { d: `M8 13h.01`, key: `1sbv64` }],
    [`path`, { d: `M12 13h.01`, key: `y0uutt` }],
    [`path`, { d: `M16 13h.01`, key: `wip0gl` }],
    [`path`, { d: `M8 17h.01`, key: `p3bg7i` }],
    [`path`, { d: `M12 17h.01`, key: `p32p05` }],
    [`path`, { d: `M16 17h.01`, key: `ql8jdd` }],
  ]),
  v = m(`chart-no-axes-column-increasing`, [
    [`path`, { d: `M5 21v-6`, key: `1hz6c0` }],
    [`path`, { d: `M12 21V9`, key: `uvy0l4` }],
    [`path`, { d: `M19 21V3`, key: `11j9sm` }],
  ]),
  y = m(`chevron-down`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]),
  b = m(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  x = m(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]),
  ee = m(`clipboard-list`, [
    [
      `rect`,
      {
        width: `8`,
        height: `4`,
        x: `8`,
        y: `2`,
        rx: `1`,
        ry: `1`,
        key: `tgr4d6`,
      },
    ],
    [
      `path`,
      {
        d: `M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,
        key: `116196`,
      },
    ],
    [`path`, { d: `M12 11h4`, key: `1jrz19` }],
    [`path`, { d: `M12 16h4`, key: `n85exb` }],
    [`path`, { d: `M8 11h.01`, key: `1dfujw` }],
    [`path`, { d: `M8 16h.01`, key: `18s6g9` }],
  ]),
  S = m(`clock-3`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 6v6h4`, key: `135r8i` }],
  ]),
  C = m(`download`, [
    [`path`, { d: `M12 15V3`, key: `m9g1x1` }],
    [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
    [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }],
  ]),
  w = m(`file-spreadsheet`, [
    [
      `path`,
      {
        d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
        key: `1oefj6`,
      },
    ],
    [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
    [`path`, { d: `M8 13h2`, key: `yr2amv` }],
    [`path`, { d: `M14 13h2`, key: `un5t4a` }],
    [`path`, { d: `M8 17h2`, key: `2yhykz` }],
    [`path`, { d: `M14 17h2`, key: `10kma7` }],
  ]),
  T = m(`lock-keyhole`, [
    [`circle`, { cx: `12`, cy: `16`, r: `1`, key: `1au0dj` }],
    [
      `rect`,
      { x: `3`, y: `10`, width: `18`, height: `12`, rx: `2`, key: `6s8ecr` },
    ],
    [`path`, { d: `M7 10V7a5 5 0 0 1 10 0v3`, key: `1pqi11` }],
  ]),
  te = m(`map-pin`, [
    [
      `path`,
      {
        d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
        key: `1r0f0z`,
      },
    ],
    [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
  ]),
  E = m(`notebook-pen`, [
    [
      `path`,
      {
        d: `M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`,
        key: `re6nr2`,
      },
    ],
    [`path`, { d: `M2 6h4`, key: `aawbzj` }],
    [`path`, { d: `M2 10h4`, key: `l0bgd4` }],
    [`path`, { d: `M2 14h4`, key: `1gsvsf` }],
    [`path`, { d: `M2 18h4`, key: `1bu2t1` }],
    [
      `path`,
      {
        d: `M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`,
        key: `pqwjuv`,
      },
    ],
  ]),
  ne = m(`rotate-ccw-clock`, [
    [
      `path`,
      { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` },
    ],
    [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }],
    [`path`, { d: `M12 7v5l4 2`, key: `1fdv2h` }],
  ]),
  re = m(`save`, [
    [
      `path`,
      {
        d: `M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,
        key: `1c8476`,
      },
    ],
    [`path`, { d: `M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`, key: `1ydtos` }],
    [`path`, { d: `M7 3v4a1 1 0 0 0 1 1h7`, key: `t51u73` }],
  ]),
  ie = m(`settings`, [
    [
      `path`,
      {
        d: `M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,
        key: `1i5ecw`,
      },
    ],
    [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
  ]),
  D = m(`x`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]),
  O = m(`zap`, [
    [
      `path`,
      {
        d: `M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z`,
        key: `1v7up4`,
      },
    ],
  ]);
function ae(e) {
  return [Math.floor(e / 3600), Math.floor(e / 60) % 60, e % 60]
    .map((e) => String(e).padStart(2, `0`))
    .join(`:`);
}
var k = {
    date: `Entry date`,
    feeder: `Feeder name`,
    event: `Interruption`,
    duration: `Interruption duration`,
    max: `Maximum value`,
    maxTime: `Max duration`,
    min: `Minimum value`,
    minTime: `Min duration`,
  },
  oe = { feeder: `Feeder names`, event: `Interruptions`, load: `Load types` },
  A = Object.keys(k),
  j = n();
function se({ station: e, update: t, busy: n, setBusy: i, reload: a }) {
  let [o, s] = (0, u.useState)(``),
    [c, l] = (0, u.useState)(`feeder`),
    [d, f] = (0, u.useState)(``),
    [p, m] = (0, u.useState)(null),
    [h, g] = (0, u.useState)(``),
    [_, v] = (0, u.useState)(``);
  async function y(n) {
    (i(!0), s(``));
    try {
      let r = await fetch(`/api/stations`, {
        method: `POST`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify({ ...n, id: e.id, version: e.version }),
      });
      if (!r.ok) {
        let e = await r.text();
        throw (r.status === 409 && (await a()), Error(e));
      }
      (t(await r.json()), f(``), m(null), v(``), s(`Settings saved.`));
    } catch (e) {
      s(e instanceof Error ? e.message : `Could not save settings.`);
    } finally {
      i(!1);
    }
  }
  return (0, j.jsxs)(`section`, {
    className: `card`,
    children: [
      (0, j.jsx)(`div`, {
        className: `cardhead`,
        children: (0, j.jsxs)(`div`, {
          children: [
            (0, j.jsx)(`h2`, { children: `Settings` }),
            (0, j.jsx)(`p`, { children: e.name }),
          ],
        }),
      }),
      (0, j.jsxs)(`fieldset`, {
        className: `settingsBody`,
        disabled: n,
        children: [
          (0, j.jsxs)(`section`, {
            children: [
              (0, j.jsx)(`h3`, { children: `Entry options` }),
              (0, j.jsxs)(`label`, {
                children: [
                  `Manage list`,
                  (0, j.jsx)(`select`, {
                    value: c,
                    onChange: (e) => {
                      (l(e.target.value), m(null), f(``), v(``));
                    },
                    children: Object.entries(oe).map(([e, t]) =>
                      (0, j.jsx)(`option`, { value: e, children: t }, e),
                    ),
                  }),
                ],
              }),
              (0, j.jsx)(`ul`, {
                children: e.options[c].map((e) =>
                  (0, j.jsxs)(
                    `li`,
                    {
                      children: [
                        (0, j.jsx)(`span`, { children: e }),
                        (0, j.jsx)(`button`, {
                          className: `editRow`,
                          onClick: () => {
                            (m(e), f(e), v(``));
                          },
                          children: `Edit`,
                        }),
                        (0, j.jsx)(`button`, {
                          className: `deleteRow`,
                          onClick: () => {
                            (v(e), m(null), f(``));
                          },
                          children: `Delete`,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              _ &&
                (0, j.jsxs)(`div`, {
                  role: `group`,
                  className: `settingConfirm`,
                  children: [
                    (0, j.jsxs)(`p`, {
                      children: [
                        `Remove `,
                        (0, j.jsx)(`strong`, { children: _ }),
                        ` from new entries? Existing entries keep their recorded value.`,
                      ],
                    }),
                    (0, j.jsx)(`button`, {
                      className: `secondary`,
                      onClick: () => v(``),
                      children: `Cancel`,
                    }),
                    ` `,
                    (0, j.jsx)(`button`, {
                      className: `danger`,
                      onClick: () =>
                        y({ op: `remove`, category: c, previous: _ }),
                      children: `Remove option`,
                    }),
                  ],
                }),
              (0, j.jsxs)(`form`, {
                onSubmit: (e) => {
                  (e.preventDefault(),
                    y({
                      op: p ? `rename` : `add`,
                      category: c,
                      value: d,
                      previous: p ?? void 0,
                    }));
                },
                children: [
                  (0, j.jsxs)(`label`, {
                    children: [
                      p ? `Edit option` : `New option`,
                      (0, j.jsx)(`input`, {
                        value: d,
                        required: !0,
                        maxLength: 80,
                        onChange: (e) => f(e.target.value),
                      }),
                    ],
                  }),
                  (0, j.jsx)(`button`, {
                    className: `primary`,
                    children: p ? `Save name` : `Add option`,
                  }),
                  p &&
                    (0, j.jsx)(`button`, {
                      type: `button`,
                      className: `secondary`,
                      onClick: () => {
                        (m(null), f(``));
                      },
                      children: `Cancel`,
                    }),
                ],
              }),
            ],
          }),
          (0, j.jsxs)(`section`, {
            children: [
              (0, j.jsx)(`h3`, { children: `Mandatory entry fields` }),
              (0, j.jsx)(`p`, {
                children: `Entry date applies to both forms. Other checked fields apply only to their section. Each load type appears automatically.`,
              }),
              (0, j.jsx)(`div`, {
                className: `ruleGrid`,
                children: A.map((t) =>
                  (0, j.jsxs)(
                    `label`,
                    {
                      children: [
                        (0, j.jsx)(`input`, {
                          type: `checkbox`,
                          checked: e.required.includes(t),
                          onChange: (e) =>
                            y({
                              op: `rule`,
                              field: t,
                              required: e.target.checked,
                            }),
                        }),
                        k[t],
                      ],
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
          (0, j.jsxs)(`section`, {
            children: [
              (0, j.jsx)(`h3`, { children: `Add substation` }),
              (0, j.jsx)(`p`, {
                children: `A new station starts with an empty register. Add feeders, interruptions and load types above.`,
              }),
              (0, j.jsxs)(`form`, {
                onSubmit: (e) => {
                  (e.preventDefault(), y({ op: `create`, name: h }));
                },
                children: [
                  (0, j.jsxs)(`label`, {
                    children: [
                      `New substation name`,
                      (0, j.jsx)(`input`, {
                        required: !0,
                        value: h,
                        maxLength: 80,
                        onChange: (e) => g(e.target.value),
                      }),
                    ],
                  }),
                  (0, j.jsx)(`button`, {
                    className: `primary`,
                    children: `Create substation`,
                  }),
                ],
              }),
            ],
          }),
          (0, j.jsx)(r, { station: e.id }),
        ],
      }),
      (0, j.jsx)(`p`, {
        className: `settingsStatus`,
        role: `status`,
        children: o,
      }),
    ],
  });
}
function ce(e, t = ``, n = ``, r = ``) {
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
      .map((e) => ({ ...e, duration: ae(e.total) })),
    extremes: Array.from(a.values()).sort((e, t) =>
      e.load.localeCompare(t.load),
    ),
  };
}
var le = Array.from({ length: 12 }, (e, t) =>
    new Date(2020, t, 1).toLocaleString(`en-GB`, { month: `long` }),
  ),
  M = (e) => String(e).padStart(2, `0`);
function ue({
  label: e,
  value: t,
  onChange: n,
  monthOnly: r = !1,
  allowAllDates: i = !1,
  emptyLabel: a = `All dates`,
  required: o = !1,
}) {
  let s = (0, u.useRef)(null),
    c = (0, u.useId)(),
    [l, d] = (0, u.useState)(2026),
    [f, p] = (0, u.useState)(0),
    [m, h] = (0, u.useState)(!1),
    g = l + `-` + M(f + 1),
    v = (new Date(l, f, 1).getDay() + 6) % 7,
    ee = new Date(l, f + 1, 0).getDate();
  function S() {
    let [e, n] = (
      t ||
      new Intl.DateTimeFormat(`en-CA`, {
        timeZone: `Asia/Kolkata`,
        year: `numeric`,
        month: `2-digit`,
        day: `2-digit`,
      }).format(new Date())
    )
      .split(`-`)
      .map(Number);
    (d(e), p(n - 1), h(r), s.current?.showModal());
  }
  function C(e) {
    if (m) {
      d(l + e);
      return;
    }
    let t = new Date(l, f + e, 1);
    (d(t.getFullYear()), p(t.getMonth()));
  }
  function w(e) {
    (n(e), s.current?.close());
  }
  let T = t
    ? new Date(t + (r ? `-01` : ``) + `T12:00:00`).toLocaleDateString(`en-GB`, {
        day: r ? void 0 : `numeric`,
        month: r ? `long` : `short`,
        year: `numeric`,
      })
    : i
      ? a
      : `Select`;
  return (0, j.jsxs)(`div`, {
    className: `period`,
    children: [
      (0, j.jsxs)(`span`, {
        id: c,
        children: [
          e,
          o &&
            (0, j.jsx)(`span`, {
              className: `requiredMark`,
              "aria-label": `required`,
              children: ` *`,
            }),
        ],
      }),
      (0, j.jsxs)(`button`, {
        type: `button`,
        className: `dateTrigger`,
        disabled: !t && !i,
        "aria-labelledby": c + ` ` + c + `-value`,
        "aria-haspopup": `dialog`,
        onClick: S,
        children: [
          (0, j.jsx)(_, { size: 16 }),
          (0, j.jsx)(`span`, { id: c + `-value`, children: T }),
          (0, j.jsx)(y, { size: 14 }),
        ],
      }),
      (0, j.jsx)(`dialog`, {
        ref: s,
        className: `calendar`,
        "aria-label": e,
        onClick: (e) => {
          e.target === s.current && s.current.close();
        },
        children: (0, j.jsxs)(`div`, {
          className: `calendarBody`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `calendarTitle`,
              children: [
                (0, j.jsx)(`strong`, { children: e }),
                (0, j.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Close picker`,
                  onClick: () => s.current?.close(),
                  children: (0, j.jsx)(D, { size: 18 }),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `calendarNav`,
              children: [
                (0, j.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Previous ` + (m ? `year` : `month`),
                  onClick: () => C(-1),
                  children: (0, j.jsx)(b, {}),
                }),
                m
                  ? (0, j.jsx)(`strong`, { children: l })
                  : (0, j.jsxs)(`button`, {
                      type: `button`,
                      onClick: () => h(!0),
                      children: [le[f], ` `, l, (0, j.jsx)(y, { size: 15 })],
                    }),
                (0, j.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Next ` + (m ? `year` : `month`),
                  onClick: () => C(1),
                  children: (0, j.jsx)(x, {}),
                }),
              ],
            }),
            m
              ? (0, j.jsx)(`div`, {
                  className: `monthGrid`,
                  children: le.map((e, n) =>
                    (0, j.jsx)(
                      `button`,
                      {
                        type: `button`,
                        "aria-pressed": t.slice(0, 7) === l + `-` + M(n + 1),
                        onClick: () => {
                          r ? w(l + `-` + M(n + 1)) : (p(n), h(!1));
                        },
                        children: e.slice(0, 3),
                      },
                      e,
                    ),
                  ),
                })
              : (0, j.jsxs)(`div`, {
                  className: `dayGrid`,
                  children: [
                    [`Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`, `Su`].map((e) =>
                      (0, j.jsx)(`small`, { children: e }, e),
                    ),
                    Array.from({ length: v }, (e, t) =>
                      (0, j.jsx)(`span`, {}, `blank` + t),
                    ),
                    Array.from({ length: ee }, (e, n) => {
                      let r = g + `-` + M(n + 1);
                      return (0, j.jsx)(
                        `button`,
                        {
                          type: `button`,
                          "aria-label": r,
                          "aria-pressed": r === t,
                          onClick: () => w(r),
                          children: n + 1,
                        },
                        r,
                      );
                    }),
                  ],
                }),
            i &&
              (0, j.jsx)(`button`, {
                type: `button`,
                className: `todayLink`,
                onClick: () => w(``),
                children: a,
              }),
            (0, j.jsx)(`button`, {
              type: `button`,
              className: `todayLink`,
              onClick: () => {
                let e = new Intl.DateTimeFormat(`en-CA`, {
                  timeZone: `Asia/Kolkata`,
                  year: `numeric`,
                  month: `2-digit`,
                  day: `2-digit`,
                }).format(new Date());
                w(r ? e.slice(0, 7) : e);
              },
              children: r ? `This month` : `Today`,
            }),
          ],
        }),
      }),
    ],
  });
}
var de = new Intl.DateTimeFormat(`en-IN`, {
  dateStyle: `medium`,
  timeStyle: `medium`,
  timeZone: `Asia/Kolkata`,
});
function fe({ revision: e, station: t }) {
  let [n, r] = (0, u.useState)([]),
    [i, a] = (0, u.useState)(0),
    [o, s] = (0, u.useState)(null),
    [c, l] = (0, u.useState)(!1),
    [d, f] = (0, u.useState)(``),
    p = n.at(-1);
  return (
    (0, u.useEffect)(() => {
      let e = () => a((e) => e + 1);
      return (
        window.addEventListener(`register-history`, e),
        window.addEventListener(`focus`, e),
        () => {
          (window.removeEventListener(`register-history`, e),
            window.removeEventListener(`focus`, e));
        }
      );
    }, []),
    (0, u.useEffect)(() => {
      let e = new AbortController();
      (l(!1), s(null));
      let n = new URLSearchParams({ station: t });
      return (
        d && n.set(`date`, d),
        p && n.set(`before`, String(p)),
        fetch(`/api/history?` + n, { cache: `no-store`, signal: e.signal })
          .then(async (t) => {
            if (!t.ok) throw Error();
            let n = await t.json();
            e.signal.aborted || s(n);
          })
          .catch(() => {
            e.signal.aborted || l(!0);
          }),
        () => e.abort()
      );
    }, [t, p, i, e, d]),
    (0, j.jsx)(`section`, {
      className: `history`,
      children: (0, j.jsxs)(`div`, {
        className: `historyBody`,
        children: [
          (0, j.jsxs)(`div`, {
            className: `historyHead`,
            children: [
              (0, j.jsx)(`h3`, { children: `Register history` }),
              (0, j.jsx)(`button`, {
                className: `editRow`,
                onClick: () => {
                  (r([]), a((e) => e + 1));
                },
                children: `Refresh`,
              }),
            ],
          }),
          (0, j.jsx)(`div`, {
            className: `filters`,
            children: (0, j.jsx)(ue, {
              label: `Action date`,
              value: d,
              allowAllDates: !0,
              onChange: (e) => {
                (f(e), r([]));
              },
            }),
          }),
          c
            ? (0, j.jsx)(`p`, {
                role: `alert`,
                children: `Could not load history. Tap Refresh to retry.`,
              })
            : o
              ? o.rows.length
                ? (0, j.jsx)(`ol`, {
                    children: o.rows.map((e) =>
                      (0, j.jsxs)(
                        `li`,
                        {
                          children: [
                            (0, j.jsx)(`strong`, { children: e.action }),
                            (0, j.jsxs)(`time`, {
                              dateTime: new Date(e.at).toISOString(),
                              children: [de.format(e.at), ` IST`],
                            }),
                            (0, j.jsx)(`p`, { children: e.detail }),
                          ],
                        },
                        e.seq,
                      ),
                    ),
                  })
                : (0, j.jsx)(`p`, {
                    children: d
                      ? `No actions recorded on this date.`
                      : `No actions recorded yet.`,
                  })
              : (0, j.jsx)(`p`, { children: `Loading history…` }),
          (n.length > 0 || o?.next) &&
            (0, j.jsxs)(`div`, {
              className: `pager`,
              children: [
                (0, j.jsx)(`button`, {
                  className: `secondary`,
                  disabled: !n.length,
                  onClick: () => r((e) => e.slice(0, -1)),
                  children: `Newer`,
                }),
                (0, j.jsx)(`button`, {
                  className: `secondary`,
                  disabled: !o?.next,
                  onClick: () => r((e) => [...e, o.next]),
                  children: `Older`,
                }),
              ],
            }),
        ],
      }),
    })
  );
}
function pe({ row: e, onCancel: t, onConfirm: n }) {
  let r = (0, u.useRef)(null);
  return (
    (0, u.useEffect)(() => {
      r.current?.showModal();
    }, []),
    (0, j.jsxs)(`dialog`, {
      ref: r,
      className: `deleteDialog`,
      "aria-labelledby": `delete-title`,
      "aria-describedby": `delete-detail`,
      onCancel: t,
      children: [
        (0, j.jsx)(`h2`, {
          id: `delete-title`,
          children: `Delete this entry?`,
        }),
        (0, j.jsxs)(`p`, {
          id: `delete-detail`,
          children: [
            <strong>{[e.feeder, e.load].filter(Boolean).join(" · ")}</strong>,
            " · " +
              [
                e.date,
                e.event,
                e.duration,
                e.max != null ? "Max " + e.max : "",
                e.min != null ? "Min " + e.min : "",
              ]
                .filter(Boolean)
                .join(" · "),
          ],
        }),
        (0, j.jsx)(`p`, {
          children: `This removes the entry from the register and reports. The deletion will appear in history.`,
        }),
        (0, j.jsxs)(`div`, {
          className: `entryButtons`,
          children: [
            (0, j.jsx)(`button`, {
              autoFocus: !0,
              className: `secondary`,
              onClick: t,
              children: `Cancel`,
            }),
            (0, j.jsx)(`button`, {
              className: `danger`,
              onClick: n,
              children: `Delete entry`,
            }),
          ],
        }),
      ],
    })
  );
}
var N = `gridlog-history-`;
async function P(e) {
  if (
    !(
      await fetch(
        `/api/history?station=` + encodeURIComponent(e.station ?? `pangidi`),
        {
          method: `POST`,
          headers: { "Content-Type": `application/json` },
          body: JSON.stringify(e),
          keepalive: !0,
        },
      )
    ).ok
  )
    throw Error(`History unavailable`);
  try {
    localStorage.removeItem(N + e.id);
  } catch {}
  window.dispatchEvent(new Event(`register-history`));
}
function F(e, t, n) {
  let r = {
    station: e,
    id: crypto.randomUUID(),
    at: Date.now(),
    action: t,
    detail: n,
  };
  try {
    localStorage.setItem(N + r.id, JSON.stringify(r));
  } catch {}
  P(r).catch(() => {});
}
async function I() {
  try {
    for (let e of Object.keys(localStorage).filter((e) => e.startsWith(N))) {
      let t = localStorage.getItem(e);
      t && (await P(JSON.parse(t)));
    }
  } catch {}
}
var L = `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;
async function R(e, t, n, r) {
  let i,
    a = new Promise((e, a) => {
      i = setTimeout(() => {
        (a(Error(n)), r?.());
      }, t);
    });
  try {
    return await Promise.race([e, a]);
  } finally {
    clearTimeout(i);
  }
}
function buildMaster(station, progress) {
  return new Promise((resolve, reject) => {
    const job = new Worker("/gridlog-master-v2.js");
    let timer;
    function finish(error, result) {
      clearTimeout(timer);
      job.terminate();
      error ? reject(new Error(error)) : resolve(result);
    }
    function heartbeat() {
      clearTimeout(timer);
      timer = setTimeout(
        () => finish("The export stopped responding. Please retry."),
        120000,
      );
    }
    heartbeat();
    job.onerror = () =>
      finish("Could not start the Excel export. Refresh Gridlog and retry.");
    job.onmessage = ({ data }) => {
      if (data.error) return finish(data.error);
      if (data.file) return finish(null, data);
      heartbeat();
      progress("Building Excel · " + data.count.toLocaleString() + " entries");
    };
    job.postMessage(station);
  });
}

async function masterRevision(id) {
  const res = await fetch(
    "/api/workbook?part=register-v1&check=revision&station=" +
      encodeURIComponent(id),
    { cache: "no-store", signal: AbortSignal.timeout(15000) },
  );
  if (!res.ok)
    throw Error("Could not check the register. Reopen Gridlog when connected.");
  const { revision } = await res.json();
  if (typeof revision !== "string")
    throw Error("Refresh Gridlog to check the local master.");
  return revision;
}
async function z(e, t, n, guard) {
  let saved;
  let r = new AbortController();
  async function i() {
    n(`Downloading the current register…`);
    const { file: i, revision, count } = await buildMaster(e, n);
    if (revision !== (await masterRevision(e)))
      throw Error("The register changed during export. Retry the update.");
    await guard();
    n(`Writing ` + t.name + `…`);
    let a;
    try {
      ((a = await R(
        t.createWritable().then((e) => {
          if (r.signal.aborted)
            throw (e.abort().catch(() => {}), Error(`File update cancelled.`));
          return e;
        }),
        2e4,
        `Could not open the linked workbook for writing. Close it in Excel and retry.`,
        () => r.abort(),
      )),
        await R(
          a.write(i),
          6e4,
          `Writing the workbook timed out. Close it in Excel and retry.`,
        ),
        n(`Finishing the file update…`),
        await R(
          a.close(),
          3e4,
          `The browser did not confirm the file update. Close the workbook and retry.`,
        ));
      const written = await t.getFile();
      if (written.size !== i.size)
        throw Error("Could not verify the saved workbook.");
      saved = {
        revision,
        count,
        size: written.size,
        modified: written.lastModified,
      };
    } catch (e) {
      throw (a && a.abort().catch(() => {}), e);
    }
  }
  navigator.locks
    ? await navigator.locks.request(
        `gridlog-master-write`,
        { ifAvailable: !0 },
        async (e) => {
          if (!e)
            throw Error(
              `Another tab is updating the local master. Close the other logbook tab and retry.`,
            );
          await i();
        },
      )
    : await i();
  return saved;
}
var me = `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;
async function B() {
  return new Promise((e, t) => {
    let n = indexedDB.open(`gridlog-workbooks`, 1);
    ((n.onupgradeneeded = () => n.result.createObjectStore(`files`)),
      (n.onsuccess = () => e(n.result)),
      (n.onerror = () => t(n.error)));
  });
}
async function he(e, t) {
  let n = await B();
  try {
    let r = await new Promise((t, r) => {
      let i = n.transaction(`files`),
        a = i.objectStore(`files`),
        o = a.getAllKeys(),
        s = a.getAll();
      ((i.oncomplete = () =>
        t(
          s.result.flatMap((t, n) => (o.result[n] === e ? [] : [t.file ?? t])),
        )),
        (i.onabort = () => r(i.error)));
    });
    for (let e of r)
      if (await t.isSameEntry(e))
        throw Error(
          `This workbook is linked to another substation. Choose a separate file.`,
        );
  } finally {
    n.close();
  }
}
async function V(e, t) {
  let n = await B();
  try {
    return await new Promise((r, i) => {
      let a = n.transaction(`files`, t === void 0 ? `readonly` : `readwrite`),
        o = a.objectStore(`files`),
        s = t === void 0 ? o.get(e) : t === null ? o.delete(e) : o.put(t, e);
      ((a.oncomplete = () => {
        let e = t === void 0 ? s.result : void 0;
        r(e && (`file` in e ? e : { file: e, updated: null }));
      }),
        (a.onabort = () => i(a.error)));
    });
  } finally {
    n.close();
  }
}
function ge(e) {
  let t = e.id === `pangidi` ? `master` : `master-` + e.id,
    n =
      (e.id === `pangidi`
        ? `Pangidi`
        : e.name.replace(/[^\p{L}\p{N} _-]/gu, `_`)) + `-master-register.xlsx`,
    [r, i] = (0, u.useState)(),
    [a, o] = (0, u.useState)(!1),
    [s, c] = (0, u.useState)(!1),
    [l, d] = (0, u.useState)(``),
    [f, p] = (0, u.useState)(null),
    [m, h] = (0, u.useState)(!1),
    [g, _] = (0, u.useState)(!1),
    v = (0, u.useRef)(!1);
  (0, u.useEffect)(
    () => (
      I(),
      window.addEventListener(`online`, I),
      () => window.removeEventListener(`online`, I)
    ),
    [],
  );
  const [state, setState] = u.useState("");
  async function y(e, stamp) {
    let n = Date.now();
    (i(e), p(n), _(!1));
    try {
      return (
        await R(
          V(t, { file: e, updated: n, ...stamp }),
          5e3,
          `Link storage timed out.`,
        ),
        !0
      );
    } catch {
      return !1;
    }
  }
  (0, u.useEffect)(() => {
    if (typeof window.showSaveFilePicker != `function`) {
      h(!0);
      return;
    }
    (o(!0),
      R(V(t), 8e3, `Link lookup timed out.`)
        .then(async (e) => {
          e &&
            (i(e.file),
            p(e.updated),
            _(
              (await R(
                e.file.queryPermission({ mode: `readwrite` }),
                5e3,
                `Permission check timed out.`,
              )) !== `granted`,
            ));
        })
        .catch(() => d(`Could not check the local workbook link.`))
        .finally(() => h(!0)));
  }, []);
  async function b(i, a, background = false) {
    if (v.current) return `A local master update is already running.`;
    if (!i && !r) return ``;
    ((v.current = !0), c(!0));
    try {
      let o = r;
      if (!o)
        (d(`Choose the local master workbook in the file picker.`),
          (o = await R(
            window.showSaveFilePicker({
              suggestedName: n,
              types: [
                { description: `Excel workbook`, accept: { [me]: [`.xlsx`] } },
              ],
              excludeAcceptAllOption: !0,
            }),
            12e4,
            `File selection timed out. Tap Link local master to retry.`,
          )));
      else {
        d(
          i
            ? `Checking file access. Allow writing if your browser asks.`
            : `Checking file access…`,
        );
        let e = { mode: `readwrite` };
        if (
          (await R(
            a ?? (i ? o.requestPermission(e) : o.queryPermission(e)),
            2e4,
            `The browser did not confirm file access. Retry Update local master and allow writing.`,
          )) !== `granted`
        )
          throw (
            _(!0),
            Error(
              `File permission needed. In Register, tap Update local master and allow writing.`,
            )
          );
      }
      let s = o,
        c = async () => {
          await R(he(t, s), 8000, "Could not verify this station’s file link.");
          const original = await s.getFile();
          if (r) {
            const link = await V(t);
            if (!link?.file || !(await link.file.isSameEntry(s)))
              throw Error("Workbook link changed. Refresh Gridlog.");
            const same =
              link.modified != null
                ? original.lastModified === link.modified &&
                  original.size === link.size
                : link.updated &&
                  Math.abs(original.lastModified - link.updated) < 10000;
            if (!same) {
              if (!i)
                throw Error(
                  "Local file changed. Review it before choosing Update local master.",
                );
              if (
                !window.confirm(
                  "This file may have been edited outside Gridlog. Replace it with the current register? Save a separate copy first if needed.",
                )
              )
                throw new DOMException("Cancelled", "AbortError");
            }
            if (background && link.revision === (await masterRevision(e.id)))
              return "current";
          }
          const stamp = await z(e.id, s, d, async () => {
            const current = await s.getFile();
            if (
              current.size !== original.size ||
              current.lastModified !== original.lastModified
            )
              throw Error(
                "Workbook changed during export. No file was replaced.",
              );
            if (r) {
              const link = await V(t);
              if (!link?.file || !(await link.file.isSameEntry(s)))
                throw Error("Workbook link changed. Refresh Gridlog.");
            }
          });
          return y(s, stamp);
        },
        l = navigator.locks
          ? await navigator.locks.request(
              `gridlog-station-file`,
              { ifAvailable: !0 },
              (e) => {
                if (!e)
                  throw Error(
                    `Another workbook update is running. Retry in a moment.`,
                  );
                return c();
              },
            )
          : await c();
      if (l === "current") {
        d("");
        setState("Up to date");
        return "";
      }
      setState("Updated");
      (r || F(e.id, `File linked`, o.name),
        F(e.id, `Local master updated`, o.name));
      let u = l
        ? `Local master updated.`
        : `Workbook updated. Link it again after reopening this browser.`;
      return (d(u), u);
    } catch (t) {
      let n =
        t instanceof DOMException && t.name === `AbortError`
          ? `Local workbook update cancelled.`
          : t instanceof Error && t.name === `Error`
            ? t.message
            : `Could not write the workbook. Close it in Excel, check file access, and retry.`;
      setState("Update pending");
      return (
        !background &&
          F(
            e.id,
            t instanceof DOMException && t.name === `AbortError`
              ? `Local master update cancelled`
              : `Local master update failed`,
            [r?.name, n].filter(Boolean).join(` · `),
          ),
        d(n),
        n
      );
    } finally {
      ((v.current = !1), c(!1));
    }
  }
  const [exporting, setExporting] = u.useState(false);
  async function downloadMaster() {
    if (exporting || s) return;
    setExporting(true);
    d("Preparing Excel…");
    try {
      const { file, count } = await buildMaster(e.id, d);
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = n;
      document.body.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
      F(e.id, "Master Excel download requested", n);
      d("Excel ready · " + count.toLocaleString() + " entries");
    } catch (error) {
      d(error.message || "Could not export Excel. Please retry.");
    } finally {
      setExporting(false);
    }
  }
  let x = () => b(!0),
    ee = () =>
      r
        ? R(
            r.requestPermission({ mode: `readwrite` }),
            2e4,
            `File access timed out.`,
          ).catch(() => `denied`)
        : void 0,
    S = async (e) => {
      let t = await b(!1, e);
      return t ? ` ` + t : ``;
    },
    T = (0, u.useRef)(null);
  // Only the original browser link may refresh an existing workbook.
  u.useEffect(() => {
    if (!m || !r) return;
    let disposed = false,
      checking = false;
    async function retry() {
      if (
        disposed ||
        checking ||
        v.current ||
        document.hidden ||
        !navigator.onLine
      )
        return;
      checking = true;
      try {
        const allowed = await r.queryPermission({ mode: "readwrite" });
        if (disposed || v.current) return;
        _(allowed !== "granted");
        if (allowed !== "granted") {
          setState("Permission needed");
          return;
        }
        const link = await V(t);
        if (!link?.file || !(await link.file.isSameEntry(r))) return;
        const revision = await masterRevision(e.id);
        if (disposed || v.current) return;
        if (link.revision === revision) {
          const current = await r.getFile();
          if (disposed) return;
          if (
            current.size === link.size &&
            current.lastModified === link.modified
          ) {
            p(link.updated);
            setState("Up to date");
            return;
          }
          setState("File changed outside Gridlog");
          return;
        }
        setState("Updating");
        await b(false, Promise.resolve("granted"), true);
      } catch {
        if (!disposed) setState("Update pending");
      } finally {
        checking = false;
      }
    }
    retry();
    window.addEventListener("online", retry);
    window.addEventListener("focus", retry);
    document.addEventListener("visibilitychange", retry);
    return () => {
      disposed = true;
      window.removeEventListener("online", retry);
      window.removeEventListener("focus", retry);
      document.removeEventListener("visibilitychange", retry);
    };
  }, [m, r, t]);
  async function te() {
    if ((T.current?.close(), !(!r || v.current))) {
      ((v.current = !0), c(!0));
      try {
        (await V(t, null),
          r && F(e.id, `File unlinked`, r.name),
          i(void 0),
          p(null),
          _(!1),
          d(`Workbook unlinked.`));
      } catch {
        d(`Could not unlink the workbook. Try again.`);
      } finally {
        ((v.current = !1), c(!1));
      }
    }
  }
  let E = (0, j.jsxs)(`div`, {
    className: `syncInfo`,
    role: `status`,
    children: [
      (0, j.jsx)(w, { size: 18 }),
      (0, j.jsxs)(`div`, {
        children: [
          (0, j.jsx)(`strong`, {
            children: m
              ? r
                ? `Linked · ` + r.name
                : a
                  ? `Local master unlinked`
                  : `Local master · manual downloads`
              : `Checking local master…`,
          }),
          r
            ? (0, j.jsxs)(`small`, {
                children: [
                  f
                    ? `Last updated ` +
                      new Intl.DateTimeFormat(void 0, {
                        dateStyle: `medium`,
                        timeStyle: `medium`,
                      }).format(f)
                    : `Last update time not recorded`,
                  g ? " · Write permission needed" : state ? " · " + state : "",
                  g && (
                    <button
                      type="button"
                      className="link"
                      disabled={s}
                      onClick={x}
                    >
                      Allow access and update
                    </button>
                  ),
                ],
              })
            : m && a
              ? (0, j.jsx)(`small`, {
                  children: `Link a workbook in Register.`,
                })
              : null,
        ],
      }),
    ],
  });
  return {
    controls: (0, j.jsxs)(`div`, {
      className: `masterFiles`,
      children: [
        r && E,
        (0, j.jsxs)(`div`, {
          className: `fileButtons`,
          children: [
            a &&
              (0, j.jsxs)(`button`, {
                className: `primary`,
                disabled: s,
                onClick: x,
                children: [
                  (0, j.jsx)(w, { size: 17 }),
                  s
                    ? `Updating…`
                    : r
                      ? `Update local master`
                      : `Link local master`,
                ],
              }),
            (0, j.jsxs)(`button`, {
              className: a ? `secondary` : `primary`,
              type: "button",
              disabled: s || exporting,
              onClick: downloadMaster,
              children: [
                (0, j.jsx)(C, { size: 17 }),
                exporting ? "Preparing Excel…" : `Download master Excel`,
              ],
            }),
            r &&
              (0, j.jsxs)(j.Fragment, {
                children: [
                  (0, j.jsx)(`button`, {
                    type: `button`,
                    className: `secondary`,
                    disabled: s,
                    "aria-haspopup": `dialog`,
                    onClick: () => T.current?.showModal(),
                    children: `Unlink file`,
                  }),
                  (0, j.jsxs)(`dialog`, {
                    ref: T,
                    className: `deleteDialog`,
                    "aria-labelledby": `unlink-title`,
                    "aria-describedby": `unlink-detail`,
                    children: [
                      (0, j.jsx)(`h2`, {
                        id: `unlink-title`,
                        children: `Unlink this workbook?`,
                      }),
                      (0, j.jsxs)(`p`, {
                        id: `unlink-detail`,
                        children: [
                          (0, j.jsx)(`strong`, { children: r.name }),
                          ` will stay on this device. Gridlog will stop updating it automatically.`,
                        ],
                      }),
                      (0, j.jsxs)(`div`, {
                        className: `entryButtons`,
                        children: [
                          (0, j.jsx)(`button`, {
                            type: `button`,
                            autoFocus: !0,
                            className: `secondary`,
                            onClick: () => T.current?.close(),
                            children: `Cancel`,
                          }),
                          (0, j.jsx)(`button`, {
                            type: `button`,
                            className: `danger`,
                            onClick: te,
                            children: `Unlink workbook`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
        !r &&
          (0, j.jsx)(`p`, {
            children: a
              ? `Choose your existing master workbook to replace its contents with the current register and keep updating that file.`
              : `To keep one local copy, save the download to the same folder and choose Replace if your device offers it.`,
          }),
        (0, j.jsx)(`span`, { role: `status`, children: l }),
      ],
    }),
    afterSave: S,
    editAccess: ee,
    indicator: E,
    loaded: m && !s,
    busy: s || exporting,
  };
}
var H = () =>
    new Intl.DateTimeFormat(`en-CA`, {
      timeZone: `Asia/Kolkata`,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
    }).format(new Date()),
  U = (e) =>
    new Date(e + `T12:00:00`).toLocaleDateString(`en-GB`, {
      day: `numeric`,
      month: `short`,
      year: `numeric`,
    }),
  _e = [`Daily entry`, `Monthly analysis`, `Register`, `History`, `Settings`];
function ve({ label: e, required: t }) {
  return (0, j.jsxs)(`span`, {
    children: [
      e,
      t
        ? (0, j.jsx)(`span`, {
            className: `requiredMark`,
            "aria-hidden": `true`,
            children: ` *`,
          })
        : null,
    ],
  });
}
function ye({
  label: e,
  name: t,
  options: n,
  hint: r,
  value: i = ``,
  required: a = !0,
}) {
  return (0, j.jsxs)(`label`, {
    children: [
      (0, j.jsx)(ve, { label: e, required: a }),
      (0, j.jsxs)(`select`, {
        name: t,
        required: a,
        defaultValue: i,
        children: [
          (0, j.jsx)(`option`, { disabled: a, value: ``, children: r }),
          Array.from(new Set([...n, ...(i ? [i] : [])])).map((e) =>
            (0, j.jsx)(`option`, { children: e }, e),
          ),
        ],
      }),
    ],
  });
}
function loadDisplay(value) {
  return value?.replace(/^(\d{2,5}:\d{2}):00$/, "$1") ?? "";
}
function loadStorage(value) {
  return /^\d{2,5}:\d{2}$/.test(value) ? value + ":00" : value;
}
function W(e, minutesOnly) {
  let t = e.value,
    n = e.selectionStart ?? t.length,
    r = t.replace(/\D/g, ``).slice(0, minutesOnly ? 7 : 9),
    i = Math.max(2, r.length - (minutesOnly ? 2 : 4)),
    a = [r.slice(0, i), r.slice(i, i + 2), r.slice(i + 2)]
      .filter(Boolean)
      .join(`:`);
  if (a === t) return;
  let o = t.slice(0, n).replace(/\D/g, ``).length,
    s = 0,
    c = 0;
  for (; s < a.length && c < o;) (a[s] !== `:` && c++, s++);
  ((e.value = a), e.setSelectionRange(s, s));
}
function be({ label: e, name: t, value: n, required: r = !0 }) {
  const minutesOnly =
    t.endsWith("Time") &&
    (!n || loadDisplay(n) !== n || n.split(":").length === 2);
  return (0, j.jsxs)(`label`, {
    children: [
      (0, j.jsx)(ve, { label: e, required: r }),
      (0, j.jsxs)(`span`, {
        className: `inputIcon`,
        children: [
          (0, j.jsx)(`input`, {
            name: t,
            defaultValue: minutesOnly ? loadDisplay(n) : n,
            inputMode: `numeric`,
            onInput: (e) => W(e.currentTarget, minutesOnly),
            required: r,
            placeholder: minutesOnly ? "00:00" : `00:00:00`,
            pattern: minutesOnly
              ? "[0-9]{2,5}:[0-5][0-9]"
              : `[0-9]{2,5}:[0-5][0-9]:[0-5][0-9]`,
            title: minutesOnly
              ? "Enter hours and minutes, for example 10:30"
              : `Enter hours, minutes and seconds, for example 01:30:00`,
          }),
          (0, j.jsx)(S, { size: 16 }),
        ],
      }),
    ],
  });
}
function xe({ rows: e, onEdit: t, onDelete: n, busy: r }) {
  return e.length
    ? (0, j.jsx)(`div`, {
        className: `scroll`,
        children: (0, j.jsxs)(`table`, {
          children: [
            (0, j.jsx)(`thead`, {
              children: (0, j.jsxs)(`tr`, {
                children: [
                  (0, j.jsx)(`th`, { children: `Actions` }),
                  [
                    `Date`,
                    `Feeder`,
                    `Interruption`,
                    `Duration`,
                    `Load`,
                    `Max`,
                    `Max duration`,
                    `Min`,
                    `Min duration`,
                  ].map((e) => (0, j.jsx)(`th`, { children: e }, e)),
                ],
              }),
            }),
            (0, j.jsx)(`tbody`, {
              children: e.map((e) =>
                (0, j.jsxs)(
                  `tr`,
                  {
                    children: [
                      (0, j.jsxs)(`td`, {
                        children: [
                          (0, j.jsx)(`button`, {
                            className: `editRow`,
                            disabled: r,
                            onClick: () => t(e),
                            "aria-label":
                              `Edit ` +
                              (e.feeder || e.load) +
                              ` entry on ` +
                              U(e.date),
                            children: `Edit`,
                          }),
                          ` `,
                          (0, j.jsx)(`button`, {
                            className: `deleteRow`,
                            disabled: r,
                            "aria-label":
                              `Delete ` +
                              (e.feeder || e.load) +
                              ` entry on ` +
                              U(e.date),
                            onClick: () => n(e),
                            children: `Delete`,
                          }),
                        ],
                      }),
                      [
                        U(e.date),
                        e.feeder,
                        e.event,
                        e.duration,
                        e.load,
                        e.max,
                        loadDisplay(e.maxTime),
                        e.min,
                        loadDisplay(e.minTime),
                      ].map((e, t) =>
                        (0, j.jsx)(
                          `td`,
                          { children: e === null || e === `` ? `—` : e },
                          t,
                        ),
                      ),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
      })
    : (0, j.jsx)(`p`, {
        className: `empty`,
        children: `No entries for this period.`,
      });
}
function Se() {
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`header`, {
        children: (0, j.jsx)(`div`, {
          className: `bar loadingBar`,
          children: (0, j.jsxs)(`div`, {
            className: `brand`,
            children: [
              (0, j.jsx)(`span`, {
                children: (0, j.jsx)(O, { fill: `currentColor`, size: 24 }),
              }),
              `Gridlog`,
            ],
          }),
        }),
      }),
      (0, j.jsxs)(`main`, {
        className: `stationLoading`,
        children: [
          (0, j.jsxs)(`section`, {
            className: `hero`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `eyebrow`,
                children: [
                  (0, j.jsx)(`span`, { className: `line` }),
                  `STATION LOGBOOK`,
                ],
              }),
              (0, j.jsx)(`h1`, {
                role: `status`,
                children: `Loading your workspace…`,
              }),
            ],
          }),
          (0, j.jsx)(`div`, {
            className: `layout`,
            "aria-hidden": `true`,
            children: [4, 2].map((e) =>
              (0, j.jsxs)(
                `div`,
                {
                  className: `card loadingCard`,
                  children: [
                    (0, j.jsxs)(`div`, {
                      className: `cardhead`,
                      children: [(0, j.jsx)(`i`, {}), (0, j.jsx)(`b`, {})],
                    }),
                    (0, j.jsx)(`div`, {
                      className: `fields`,
                      children: Array.from({ length: e }, (e, t) =>
                        (0, j.jsxs)(
                          `div`,
                          {
                            className: `loadingField`,
                            children: [
                              (0, j.jsx)(`b`, {}),
                              (0, j.jsx)(`i`, {}),
                            ],
                          },
                          t,
                        ),
                      ),
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function G() {
  let [e, t] = (0, u.useState)([]),
    [n, r] = (0, u.useState)(`pangidi`),
    [i, a] = (0, u.useState)(`Daily entry`),
    [o, s] = (0, u.useState)(!1);
  async function c() {
    let e = await fetch(`/api/stations`, { cache: `no-store` });
    if (!e.ok) throw Error(`Could not load substations.`);
    let n = await e.json();
    return (t(n), s(!1), n);
  }
  (0, u.useEffect)(() => {
    c()
      .then((e) => {
        try {
          let t = localStorage.getItem(`gridlog-station`);
          e.some((e) => e.id === t) && r(t);
        } catch {}
      })
      .catch(() => s(!0));
  }, []);
  function l(e) {
    r(e);
    try {
      localStorage.setItem(`gridlog-station`, e);
    } catch {}
  }
  function d(e) {
    (t((t) =>
      t.some((t) => t.id === e.id)
        ? t.map((t) => (t.id === e.id ? e : t))
        : [...t, e],
    ),
      l(e.id));
  }
  let f = e.find((e) => e.id === n) ?? e[0];
  return !f && !o
    ? (0, j.jsx)(Se, {})
    : f
      ? (0, j.jsx)(
          K,
          {
            station: f,
            stations: e,
            tab: i,
            setTab: a,
            choose: l,
            update: d,
            reload: async () => {
              await c();
            },
          },
          f.id,
        )
      : (0, j.jsxs)(`main`, {
          children: [
            (0, j.jsx)(`p`, {
              className: `notice`,
              children: `Could not load substations.`,
            }),
            o &&
              (0, j.jsx)(`button`, {
                className: `secondary`,
                onClick: () => {
                  (s(!1), c().catch(() => s(!0)));
                },
                children: `Retry`,
              }),
          ],
        });
}
function K({
  station: e,
  stations: t,
  tab: n,
  setTab: r,
  choose: i,
  update: a,
  reload: o,
}) {
  let { feeder: s, event: c, load: l } = e.options,
    d = (t) =>
      e.required.includes(t) &&
      !(
        P &&
        ((loadOnly && ["feeder", "event", "duration"].includes(t)) ||
          (interruptionOnly &&
            ["load", "max", "min", "maxTime", "minTime"].includes(t)))
      ),
    [f, p] = (0, u.useState)(``),
    [m, y] = (0, u.useState)(``),
    [b, x] = (0, u.useState)(!1),
    [w, D] = (0, u.useState)(``),
    [k, oe] = (0, u.useState)(``),
    [A, le] = (0, u.useState)(``),
    [M, de] = (0, u.useState)(``),
    N = ge(e),
    [P, F] = (0, u.useState)(null),
    [I, L] = (0, u.useState)(``),
    [R, z] = (0, u.useState)(null);
  async function me(t) {
    (z(null), x(!0), D(``));
    let n = N.editAccess();
    try {
      let r = await fetch(`/api/entries?station=` + e.id, {
        method: `DELETE`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify(t),
      });
      if (r.status === 409) {
        (D(`This entry changed. Review the latest version before deleting.`),
          J());
        return;
      }
      if (!r.ok) throw Error();
      (D(`Entry deleted.`), q(1), J(), await N.afterSave(n));
    } catch {
      D(
        `Deletion could not be confirmed. Refresh the register before retrying.`,
      );
    } finally {
      x(!1);
    }
  }
  let B = P ? I : f;
  const loadOnly = P && !P.feeder && !P.event && !P.duration;
  const interruptionOnly =
    P &&
    !P.load &&
    P.max === null &&
    P.min === null &&
    !P.maxTime &&
    !P.minTime;
  function he(e) {
    (F(e), L(e.date), D(``), window.scrollTo(0, 0));
  }
  function V() {
    (F(null), D(``), J());
  }
  let W = new URLSearchParams({ month: m, station: e.id });
  (k && W.set(`feeder`, k), A && W.set(`event`, A), M && W.set(`load`, M));
  let Se = !!(k || A || M),
    G = (0, u.useRef)({ body: ``, id: `` }),
    [registerPage, q] = (0, u.useState)(1),
    [we, Te] = (0, u.useState)(0),
    J = () => Te((e) => e + 1),
    Ee =
      n === `Register`
        ? `view=register&page=` + registerPage
        : n === `Daily entry`
          ? `view=day&date=` + (f || H())
          : `view=month&month=` + m,
    Y = `/api/views?station=` + e.id + `&` + Ee.replace(/&before=$/, ``),
    [X, De] = (0, u.useState)(),
    Z = X?.url === Y ? X.data : void 0,
    Oe = X?.url === Y && X.error ? `Could not load this view.` : ``,
    Q = !!Z,
    ke = Z?.rows ?? [];
  ((0, u.useEffect)(() => {
    let e = H();
    (p(e), y(e.slice(0, 7)));
  }, []),
    (0, u.useEffect)(() => {
      if (!m || n === `Settings` || n === `History`) return;
      let e = new AbortController();
      return (
        fetch(Y, { cache: `no-store`, signal: e.signal })
          .then(async (t) => {
            if (!t.ok) throw Error();
            let n = await t.json();
            e.signal.aborted || De({ url: Y, data: n });
          })
          .catch(() => {
            e.signal.aborted || De({ url: Y, error: !0 });
          }),
        () => e.abort()
      );
    }, [Y, we, m, n]));
  let $ = (0, u.useMemo)(() => ce(Z?.buckets ?? [], k, A, M), [Z, k, A, M]);
  async function Ae(t) {
    if ((t.preventDefault(), b)) return;
    let n = t.currentTarget,
      r = {
        feeder: "",
        event: "",
        duration: "",
        load: "",
        max: "",
        min: "",
        maxTime: "",
        minTime: "",
        ...Object.fromEntries(new FormData(n)),
      };
    if (r.max !== `` && r.min !== `` && +r.max < +r.min) {
      D(`Maximum must be greater than or equal to minimum.`);
      return;
    }
    let i = P ? N.editAccess() : void 0,
      a = {
        ...r,
        maxTime: loadStorage(r.maxTime),
        minTime: loadStorage(r.minTime),
        date: B || H(),
        max: r.max === `` ? null : Number(r.max),
        min: r.min === `` ? null : Number(r.min),
      },
      s = JSON.stringify(a);
    (G.current.body !== s && (G.current = { body: s, id: crypto.randomUUID() }),
      x(!0),
      D(``));
    try {
      let t = await fetch(`/api/entries?station=` + e.id, {
        method: P ? `PATCH` : `POST`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify(
          P
            ? { original: P, entry: { ...a, id: P.id } }
            : { ...a, id: G.current.id },
        ),
      });
      if (t.status === 422) {
        (D(await t.text()), await o());
        return;
      }
      if (t.status === 409) {
        (D(await t.text()), J());
        return;
      }
      if (!t.ok) throw Error();
      ((G.current = { body: ``, id: `` }), n.reset());
      let r = P ? `Entry updated.` : `Entry saved to the register.`;
      (D(r), q(1), J(), F(null));
      let s = await N.afterSave(i);
      P || D(r + s);
    } catch {
      D(`Save could not be confirmed. Retry with the same values.`);
    } finally {
      x(!1);
    }
  }
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`header`, {
        children: (0, j.jsxs)(`div`, {
          className: `bar`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `brand`,
              children: [
                (0, j.jsx)(`span`, {
                  children: (0, j.jsx)(O, { fill: `currentColor`, size: 24 }),
                }),
                `Gridlog`,
              ],
            }),
            (0, j.jsx)(`nav`, {
              children: _e.map((e, t) => {
                let i = [E, v, g, ne, ie][t];
                return (0, j.jsxs)(
                  `button`,
                  {
                    "aria-current": n === e ? `page` : void 0,
                    className: n === e ? `active` : ``,
                    disabled: b,
                    onClick: () => {
                      (F(null), D(``), r(e));
                    },
                    children: [(0, j.jsx)(i, { size: 17 }), e],
                  },
                  e,
                );
              }),
            }),
            (0, j.jsxs)(`div`, {
              className: `headerActions`,
              children: [
                (0, j.jsx)(`form`, {
                  action: `/access/lock`,
                  method: `post`,
                  children: (0, j.jsx)(`button`, {
                    className: `lockButton`,
                    type: `submit`,
                    "aria-label": `Lock Gridlog`,
                    title: `Lock Gridlog`,
                    children: (0, j.jsx)(T, {
                      size: 19,
                      "aria-hidden": `true`,
                    }),
                  }),
                }),
                t.length > 1
                  ? (0, j.jsxs)(`label`, {
                      className: `station stationSwitch`,
                      children: [
                        (0, j.jsx)(te, { size: 15 }),
                        (0, j.jsx)(`select`, {
                          "aria-label": `Active substation`,
                          disabled: b || N.busy,
                          value: e.id,
                          onChange: (e) => i(e.target.value),
                          children: t.map((e) =>
                            (0, j.jsx)(
                              `option`,
                              { value: e.id, children: e.name },
                              e.id,
                            ),
                          ),
                        }),
                      ],
                    })
                  : (0, j.jsxs)(`span`, {
                      className: `station`,
                      children: [(0, j.jsx)(te, { size: 15 }), e.name],
                    }),
              ],
            }),
          ],
        }),
      }),
      (0, j.jsxs)(`main`, {
        children: [
          (0, j.jsx)(`section`, {
            className: `hero`,
            children: (0, j.jsxs)(`div`, {
              children: [
                (0, j.jsxs)(`div`, {
                  className: `eyebrow`,
                  children: [
                    (0, j.jsx)(`span`, { className: `line` }),
                    ` STATION WORKSPACE`,
                  ],
                }),
                (0, j.jsx)(`h1`, { children: e.name }),
                (0, j.jsx)(`p`, { children: `Daily operations & reporting` }),
              ],
            }),
          }),
          Oe &&
            (0, j.jsxs)(`div`, {
              role: `alert`,
              className: `notice`,
              children: [
                Oe,
                ` `,
                (0, j.jsx)(`button`, { onClick: J, children: `Retry` }),
              ],
            }),
          n === `Settings`
            ? (0, j.jsx)(se, {
                station: e,
                update: a,
                busy: b,
                setBusy: x,
                reload: o,
              })
            : n === `History`
              ? (0, j.jsx)(`section`, {
                  className: `card reports`,
                  children: (0, j.jsx)(fe, { revision: we, station: e.id }),
                })
              : n === `Daily entry` || P
                ? (0, j.jsxs)(`div`, {
                    className: `layout`,
                    children: [
                      (0, j.jsxs)(`section`, {
                        className: `card`,
                        children: [
                          (0, j.jsxs)(`div`, {
                            className: `cardhead`,
                            children: [
                              (0, j.jsx)(`span`, {
                                className: `tile`,
                                children: (0, j.jsx)(E, {}),
                              }),
                              (0, j.jsxs)(`div`, {
                                children: [
                                  (0, j.jsx)(`h2`, {
                                    children: P
                                      ? `Edit register entry`
                                      : `Daily entry`,
                                  }),
                                  (0, j.jsx)(`p`, {
                                    children: P
                                      ? `Update the readings for this entry.`
                                      : `Record feeder interruptions and load readings.`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          !P
                            ? j.jsx(DailyEntry, {
                                station: e,
                                date: B,
                                setDate: p,
                                busy: b,
                                setBusy: x,
                                sync: N,
                                refresh: () => {
                                  q(1);
                                  J();
                                },
                                reload: o,
                              })
                            : (0, j.jsxs)(
                                `form`,
                                {
                                  onSubmit: Ae,
                                  children: [
                                    (0, j.jsxs)(`div`, {
                                      className: `fields`,
                                      children: [
                                        (0, j.jsxs)(`div`, {
                                          className: `pair`,
                                          children: [
                                            (0, j.jsx)(ue, {
                                              required: d(`date`),
                                              label: `Entry date`,
                                              emptyLabel: `Use today`,
                                              allowAllDates: !d(`date`),
                                              value: B,
                                              onChange: P ? L : p,
                                            }),
                                            (0, j.jsxs)(`dl`, {
                                              className: `stationName`,
                                              children: [
                                                (0, j.jsx)(`dt`, {
                                                  children: `Substation name`,
                                                }),
                                                (0, j.jsx)(`dd`, {
                                                  children: e.name,
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        !loadOnly &&
                                          (0, j.jsx)(ye, {
                                            label: `Feeder name`,
                                            name: `feeder`,
                                            required: d(`feeder`),
                                            value: P?.feeder,
                                            options: s,
                                            hint: `Select feeder`,
                                          }),
                                        !loadOnly &&
                                          (0, j.jsxs)(`div`, {
                                            className: `pair`,
                                            children: [
                                              (0, j.jsx)(ye, {
                                                label: `Interruption`,
                                                name: `event`,
                                                required: d(`event`),
                                                value: P?.event,
                                                options: c,
                                                hint: `Select interruption`,
                                              }),
                                              (0, j.jsx)(be, {
                                                label: `Duration`,
                                                name: `duration`,
                                                required: d(`duration`),
                                                value: P?.duration,
                                              }),
                                            ],
                                          }),
                                      ],
                                    }),
                                    !interruptionOnly &&
                                      (0, j.jsxs)(`div`, {
                                        className: `fields load`,
                                        children: [
                                          (0, j.jsxs)(`h3`, {
                                            children: [
                                              (0, j.jsx)(h, { size: 18 }),
                                              `Load readings`,
                                            ],
                                          }),
                                          (0, j.jsx)(ye, {
                                            label: `Load type`,
                                            name: `load`,
                                            required: Boolean(P?.load),
                                            value: P?.load,
                                            options: l,
                                            hint: `Select load type`,
                                          }),
                                          [`max`, `min`].map((e, t) =>
                                            (0, j.jsxs)(
                                              `div`,
                                              {
                                                className: `pair`,
                                                children: [
                                                  (0, j.jsxs)(`label`, {
                                                    children: [
                                                      (0, j.jsx)(ve, {
                                                        label: t
                                                          ? `Minimum value`
                                                          : `Maximum value`,
                                                        required: d(
                                                          t ? `min` : `max`,
                                                        ),
                                                      }),
                                                      (0, j.jsx)(`input`, {
                                                        name: e,
                                                        defaultValue:
                                                          (t
                                                            ? P?.min
                                                            : P?.max) ?? ``,
                                                        type: `number`,
                                                        step: `any`,
                                                        required: d(
                                                          t ? `min` : `max`,
                                                        ),
                                                        placeholder: `Enter value`,
                                                      }),
                                                    ],
                                                  }),
                                                  (0, j.jsx)(be, {
                                                    label: t
                                                      ? `Min duration`
                                                      : `Max duration`,
                                                    name: e + `Time`,
                                                    required: d(
                                                      t ? `minTime` : `maxTime`,
                                                    ),
                                                    value: t
                                                      ? P?.minTime
                                                      : P?.maxTime,
                                                  }),
                                                ],
                                              },
                                              e,
                                            ),
                                          ),
                                        ],
                                      }),
                                    (0, j.jsxs)(`div`, {
                                      className: `actions syncActions`,
                                      children: [
                                        N.indicator,
                                        (0, j.jsxs)(`div`, {
                                          className: `entryButtons`,
                                          children: [
                                            P &&
                                              (0, j.jsx)(`button`, {
                                                type: `button`,
                                                className: `secondary`,
                                                disabled: b,
                                                onClick: V,
                                                children: `Cancel`,
                                              }),
                                            (0, j.jsxs)(`button`, {
                                              disabled:
                                                b ||
                                                (!B && d(`date`)) ||
                                                !N.loaded,
                                              className: `primary`,
                                              children: [
                                                (0, j.jsx)(re, { size: 17 }),
                                                b
                                                  ? `Saving…`
                                                  : P
                                                    ? `Save changes`
                                                    : `Submit entry`,
                                              ],
                                            }),
                                          ],
                                        }),
                                        w &&
                                          (0, j.jsx)(`span`, {
                                            className: `entryMessage`,
                                            role: `status`,
                                            children: w,
                                          }),
                                      ],
                                    }),
                                  ],
                                },
                                P?.id ?? `new`,
                              ),
                        ],
                      }),
                      !P &&
                        (0, j.jsxs)(`aside`, {
                          children: [
                            (0, j.jsxs)(`section`, {
                              className: `card side`,
                              children: [
                                (0, j.jsxs)(`div`, {
                                  className: `sidehead`,
                                  children: [
                                    (0, j.jsx)(`span`, {
                                      className: `tile aqua`,
                                      children: (0, j.jsx)(h, {}),
                                    }),
                                    (0, j.jsx)(`h2`, {
                                      children: `Daily overview`,
                                    }),
                                  ],
                                }),
                                (0, j.jsxs)(`p`, {
                                  className: `subdate`,
                                  children: [
                                    (0, j.jsx)(_, { size: 15 }),
                                    U(f || H()),
                                  ],
                                }),
                                (0, j.jsxs)(`div`, {
                                  className: `metrics`,
                                  children: [
                                    (0, j.jsxs)(`div`, {
                                      children: [
                                        (0, j.jsx)(`strong`, {
                                          children: Q ? Z?.count : `—`,
                                        }),
                                        (0, j.jsx)(`small`, {
                                          children: `Entries logged`,
                                        }),
                                      ],
                                    }),
                                    (0, j.jsxs)(`div`, {
                                      children: [
                                        (0, j.jsx)(`strong`, {
                                          children: Q ? Z?.feeders : `—`,
                                        }),
                                        (0, j.jsx)(`small`, {
                                          children: `Feeders logged`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, j.jsxs)(`div`, {
                                  className: `total`,
                                  children: [
                                    (0, j.jsx)(S, { size: 18 }),
                                    (0, j.jsx)(`span`, {
                                      children: `Total interruption`,
                                    }),
                                    (0, j.jsx)(`b`, {
                                      children: Q ? ae(Z?.total ?? 0) : `—`,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, j.jsxs)(`section`, {
                              className: `card side`,
                              children: [
                                (0, j.jsxs)(`div`, {
                                  className: `sidehead`,
                                  children: [
                                    (0, j.jsx)(`span`, {
                                      className: `tile gold`,
                                      children: (0, j.jsx)(g, {}),
                                    }),
                                    (0, j.jsx)(`h2`, {
                                      children: `Recent entries`,
                                    }),
                                  ],
                                }),
                                ke.length
                                  ? ke.map((e) =>
                                      (0, j.jsxs)(
                                        `div`,
                                        {
                                          className: `recent`,
                                          children: [
                                            (0, j.jsx)(`b`, {
                                              children: e.feeder || e.load,
                                            }),
                                            (0, j.jsxs)(`span`, {
                                              children: [
                                                e.event || e.duration
                                                  ? [e.event, e.duration]
                                                      .filter(Boolean)
                                                      .join(" · ")
                                                  : "Max " +
                                                    (e.max ?? "—") +
                                                    " · Min " +
                                                    (e.min ?? "—"),
                                              ],
                                            }),
                                            (0, j.jsx)(`small`, {
                                              children: U(e.date),
                                            }),
                                          ],
                                        },
                                        e.id,
                                      ),
                                    )
                                  : (0, j.jsxs)(`div`, {
                                      className: `blank`,
                                      children: [
                                        (0, j.jsx)(ee, { size: 29 }),
                                        (0, j.jsx)(`b`, {
                                          children: Q
                                            ? `No entries yet`
                                            : `Loading register…`,
                                        }),
                                        (0, j.jsx)(`p`, {
                                          children: `Your saved entries appear here.`,
                                        }),
                                      ],
                                    }),
                                (0, j.jsx)(`button`, {
                                  className: `link`,
                                  onClick: () => r(`Register`),
                                  children: `View register`,
                                }),
                              ],
                            }),
                          ],
                        }),
                    ],
                  })
                : (0, j.jsxs)(`section`, {
                    className: `card reports`,
                    children: [
                      (0, j.jsxs)(`div`, {
                        className: `cardhead`,
                        children: [
                          (0, j.jsx)(`span`, {
                            className: `tile`,
                            children:
                              n === `Register`
                                ? (0, j.jsx)(g, {})
                                : (0, j.jsx)(v, {}),
                          }),
                          (0, j.jsxs)(`div`, {
                            children: [
                              (0, j.jsx)(`h2`, {
                                children:
                                  n === `Register`
                                    ? `Station register`
                                    : `Monthly analysis`,
                              }),
                              (0, j.jsx)(`p`, {
                                children:
                                  n === `Register`
                                    ? `All saved entries, organized by date.`
                                    : `Interruption totals and load extremes for the selected month.`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, j.jsx)(`div`, {
                        className: `reportbody`,
                        children:
                          n === `Register`
                            ? (0, j.jsxs)(j.Fragment, {
                                children: [
                                  N.controls,
                                  R &&
                                    (0, j.jsx)(pe, {
                                      row: R,
                                      onCancel: () => z(null),
                                      onConfirm: () => me(R),
                                    }),
                                  w &&
                                    (0, j.jsx)(`p`, {
                                      role: `status`,
                                      children: w,
                                    }),
                                  Q
                                    ? (0, j.jsx)(xe, {
                                        rows: ke,
                                        onEdit: he,
                                        onDelete: z,
                                        busy: b || !N.loaded,
                                      })
                                    : (0, j.jsx)(`p`, {
                                        role: `status`,
                                        children: `Loading entries…`,
                                      }),
                                  Z?.pages && (
                                    <RegisterPages
                                      page={Z.page}
                                      pages={Z.pages}
                                      go={q}
                                    />
                                  ),
                                ],
                              })
                            : (0, j.jsxs)(j.Fragment, {
                                children: [
                                  (0, j.jsxs)(`div`, {
                                    className: `filters`,
                                    children: [
                                      (0, j.jsx)(ue, {
                                        label: `Report month`,
                                        value: m,
                                        onChange: y,
                                        monthOnly: !0,
                                      }),
                                      (0, j.jsxs)(`label`, {
                                        children: [
                                          `Feeder filter`,
                                          (0, j.jsxs)(`select`, {
                                            value: k,
                                            onChange: (e) => oe(e.target.value),
                                            children: [
                                              (0, j.jsx)(`option`, {
                                                value: ``,
                                                children: `All feeders`,
                                              }),
                                              Array.from(
                                                new Set([
                                                  ...s,
                                                  ...(Z?.buckets ?? [])
                                                    .map((e) => e.feeder)
                                                    .filter(Boolean),
                                                ]),
                                              ).map((e) =>
                                                (0, j.jsx)(
                                                  `option`,
                                                  { children: e },
                                                  e,
                                                ),
                                              ),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, j.jsxs)(`label`, {
                                        children: [
                                          `Interruption filter`,
                                          (0, j.jsxs)(`select`, {
                                            value: A,
                                            onChange: (e) => le(e.target.value),
                                            children: [
                                              (0, j.jsx)(`option`, {
                                                value: ``,
                                                children: `All interruptions`,
                                              }),
                                              Array.from(
                                                new Set([
                                                  ...c,
                                                  ...(Z?.buckets ?? [])
                                                    .map((e) => e.event)
                                                    .filter(Boolean),
                                                ]),
                                              ).map((e) =>
                                                (0, j.jsx)(
                                                  `option`,
                                                  { children: e },
                                                  e,
                                                ),
                                              ),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, j.jsxs)(`label`, {
                                        children: [
                                          `Load filter`,
                                          (0, j.jsxs)(`select`, {
                                            value: M,
                                            onChange: (e) => de(e.target.value),
                                            children: [
                                              (0, j.jsx)(`option`, {
                                                value: ``,
                                                children: `All loads`,
                                              }),
                                              Array.from(
                                                new Set([
                                                  ...l,
                                                  ...(Z?.buckets ?? [])
                                                    .map((e) => e.load)
                                                    .filter(Boolean),
                                                ]),
                                              ).map((e) =>
                                                (0, j.jsx)(
                                                  `option`,
                                                  { children: e },
                                                  e,
                                                ),
                                              ),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  m &&
                                    (0, j.jsxs)(`div`, {
                                      className: `fileButtons`,
                                      children: [
                                        Se &&
                                          (0, j.jsxs)(`a`, {
                                            className: `primary`,
                                            href: `/api/workbook?` + W,
                                            children: [
                                              (0, j.jsx)(C, { size: 17 }),
                                              `Filtered report Excel`,
                                            ],
                                          }),
                                        (0, j.jsxs)(`a`, {
                                          className: Se
                                            ? `secondary`
                                            : `primary`,
                                          href:
                                            `/api/workbook?station=` +
                                            e.id +
                                            `&month=` +
                                            m,
                                          children: [
                                            (0, j.jsx)(C, { size: 17 }),
                                            `Full month Excel`,
                                          ],
                                        }),
                                      ],
                                    }),
                                  Q ? <MonthlyReport report={$} station={e} month={m} feeder={k} event={A} load={M} /> : <p role="status">Loading monthly report…</p>,
                                ],
                              }),
                      }),
                    ],
                  }),
          (0, j.jsxs)(`footer`, {
            children: [
              (0, j.jsx)(O, { size: 15 }),
              ` Gridlog `,
              (0, j.jsx)(`span`, { children: `Station logbook` }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { G as default };

function MonthlyReport({report,station,month,feeder,event,load}) {
  const [view,choose]=u.useState("All");
  const {groups,extremes}=report;
  const configured=load?[load]:feeder||event?[]:station.options.load;
  const recorded=new Set(extremes.map(reading=>reading.load));
  const missing=configured.filter(name=>!recorded.has(name)).map(name=>({load:name}));
  if(!groups.length&&!extremes.length&&!missing.length)return <p className="empty">No readings for this selection.</p>;
  const unique=values=>Array.from(new Set(values));
  const names=unique([...(feeder?[feeder]:station.options.feeder),...groups.map(group=>group.feeder)]);
  const events=unique([...(event?[event]:station.options.event),...groups.map(group=>group.event)]);
  const normalize=name=>name.toLowerCase().replace(/[\s-]+/g,"");
  const rows=names.map(name=>({name,cells:new Map()}));
  const byName=new Map(rows.map(row=>[row.name,row]));
  for(const group of groups)byName.get(group.feeder).cells.set(group.event,group);
  for(const reading of [...extremes,...missing]){
    const matches=rows.filter(row=>normalize(row.name)===normalize(reading.load));
    const row=byName.get(reading.load)??(matches.length===1?matches[0]:null);
    if(row&&!row.reading)row.reading=reading;
    else rows.push({name:reading.load,cells:new Map(),reading});
  }
  const showEvents=view!=="Load data"&&events.length>0;
  const showLoads=view!=="Interruptions"||!events.length;
  const visible=rows.filter(row=> (showEvents&&row.cells.size)||(showLoads&&row.reading)||
    (showEvents&&!event&&!load&&byName.has(row.name)));
  const total=groups.reduce((sum,group)=>sum+group.count,0);
  const duration=seconds=>ae(seconds).replace(/:00$/,"");
  const dateLabel=date=>new Date(date+"T12:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"short"});
  const headings=showEvents?events:[];
  const sides=showLoads?["Maximum","Minimum"]:[];
  return <section className="monthlyGrid">
    <style>{`
      main:has(.monthlyGrid){max-width:1660px}
      .reportbody:has(.monthlyGrid){grid-template-columns:minmax(0,1fr)}
      .monthlyGrid{min-width:0;color:#183550}
      .monthlyGrid .tools{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:5px 0 14px}
      .monthlyGrid .tools strong{font-size:16px;display:block}
      .monthlyGrid .tools small{color:#506980;font-size:13px}
      .monthlyGrid .switch{display:flex;background:#edf3f9;padding:3px;border-radius:9px;gap:2px}
      .monthlyGrid .switch button{border-radius:7px;padding:8px 11px;font-size:13px;font-weight:600}
      .monthlyGrid button[aria-pressed=true]{background:white;color:#145fba;box-shadow:0 1px 4px #1c456522}
      .monthlyGrid .sheet{overflow:auto;border:1px solid #d6e2ed;border-radius:11px;max-height:68vh}
      .monthlyGrid table{border-collapse:separate;border-spacing:0;font-size:13px;font-variant-numeric:tabular-nums}
      .monthlyGrid td,.monthlyGrid th{text-align:center;padding:11px 5px;line-height:18px}
      .monthlyGrid thead{position:sticky;top:0;z-index:3}
      .monthlyGrid thead th{background:#edf4fc;color:#214f81}
      .monthlyGrid thead tr:first-child th{background:#183c62;color:white;letter-spacing:.2px}
      .monthlyGrid thead tr:last-child th{font-size:12px;font-weight:500;background:#f6f9fd}
      .monthlyGrid thead .loads{background:#116963!important}
      .monthlyGrid thead .reading{background:#e2f4ef;color:#105e53}
      .monthlyGrid tr:nth-child(even){background:#f7fafd}
      .monthlyGrid tbody tr:hover{background:#eaf4ff}
      .monthlyGrid tbody tr:last-child>*{border-bottom:0}
      .monthlyGrid .start{border-left:1px solid #d6e2ed}
      .monthlyGrid .name{position:sticky;left:0;text-align:left;z-index:2;min-width:148px;max-width:190px;white-space:normal;overflow-wrap:anywhere;box-shadow:2px 0 3px #16365712}
      .monthlyGrid tbody .name{background:white}
      .monthlyGrid tbody tr:nth-child(even) .name{background:#f7fafd}
      .monthlyGrid .name span{display:inline-block;min-width:25px;color:#73889c;font-weight:400}
      .monthlyGrid .dash{color:#9badbf}
      .monthlyGrid .value{font-weight:650;color:#11665c}
      .monthlyGrid .hint{font-size:12px;color:#536b82;margin:10px 0 0}
      @media(max-width:600px){.monthlyGrid .name{min-width:109px;max-width:109px}.monthlyGrid .name span{display:none}.monthlyGrid .switch button{padding:8px}.monthlyGrid td,.monthlyGrid th{padding:9px 6px}}
    `}</style>
    <div className="tools">
      <div><strong>{station.name} · {new Date(month+"-01T12:00:00").toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</strong>
      <small>{total} {total===1?"occurrence":"occurrences"} · {duration(groups.reduce((sum,group)=>sum+group.total,0))} total duration</small></div>
      <div className="switch" role="group" aria-label="Report columns">{["All","Interruptions","Load data"].map(label=><button key={label} type="button" aria-pressed={view===label} onClick={()=>choose(label)}>{label}</button>)}</div>
    </div>
    {visible.length?<div className="sheet" tabIndex={0} role="region" aria-label="Monthly analysis by feeder">
      <table><thead>
        <tr><th className="name" rowSpan={3} scope="col">Feeder / load</th>
          {showEvents&&<th colSpan={events.length*2}>Interruptions</th>}
          {showLoads&&<th className="loads" colSpan={6}>Load data</th>}</tr>
        <tr>{headings.map(type=><th className="start" key={type} colSpan={2}>{type}</th>)}
          {sides.map(side=><th className="start reading" key={side} colSpan={3}>{side}</th>)}</tr>
        <tr>{headings.map(type=><u.Fragment key={type}><th className="start">Occurrences</th><th>Duration</th></u.Fragment>)}
          {sides.map(side=><u.Fragment key={side}><th className="start">Load</th><th>Time</th><th>Date</th></u.Fragment>)}</tr>
      </thead><tbody>{visible.map((row,index)=><tr key={row.name+"-"+index}>
        <th scope="row" className="name"><span>{index+1}</span>{row.name||"Unassigned"}</th>
        {headings.map(type=>{
          const cell=row.cells.get(type);
          return <u.Fragment key={type}><td className={cell?"start":"start dash"}>{cell?.count??"—"}</td><td className={cell?"":"dash"}>{cell?duration(cell.total):"—"}</td></u.Fragment>
        })}
        {sides.map(side=>{
          const maximum=side==="Maximum",record=maximum?row.reading?.high:row.reading?.low;
          const value=maximum?record?.max:record?.min;
          return <u.Fragment key={side}><td className={value==null?"start dash":"start value"}>{value??"—"}</td>
            <td>{value==null?"—":loadDisplay(maximum?record.maxTime:record.minTime)||"—"}</td>
            <td>{value==null?"—":dateLabel(record.date)}</td></u.Fragment>
        })}
      </tr>)}</tbody></table>
    </div>:<p className="empty">No {view.toLowerCase()} for this selection.</p>}
    <p className="hint">Scroll across for more columns. Durations include seconds when needed. A dash means no reading.</p>
  </section>
}

function DailyEntry({
  station,
  date,
  setDate,
  busy,
  setBusy,
  sync,
  refresh,
  reload,
}) {
  const { feeder, event, load } = station.options;
  const required = (key) => station.required.includes(key);
  const [notice, message] = u.useState({});
  const retries = u.useRef({});
  const disabled = busy || !sync.loaded || (!date && required("date"));
  async function submit(ev, kind) {
    ev.preventDefault();
    if (disabled) return;
    const form = ev.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const base = {
      date: date || H(),
      feeder: "",
      event: "",
      duration: "",
      load: "",
      max: null,
      maxTime: "",
      min: null,
      minTime: "",
    };
    const tell = (text) => message({ kind, text });
    const rows = [];
    if (kind === "interruption") {
      if (!values.feeder && !values.event && !values.duration)
        return tell("Enter an interruption first.");
      rows.push({
        ...base,
        feeder: values.feeder,
        event: values.event,
        duration: values.duration,
      });
    } else {
      for (const [index, type] of load.entries()) {
        const row = { ...base, load: type };
        for (const field of ["max", "min", "maxTime", "minTime"]) {
          const value = values[index + "-" + field];
          if (value !== "")
            row[field] = field.endsWith("Time")
              ? loadStorage(value)
              : Number(value);
        }
        if (
          row.max === null &&
          row.min === null &&
          !row.maxTime &&
          !row.minTime
        )
          continue;
        if (row.max !== null && row.min !== null && row.max < row.min)
          return tell(type + ": maximum must be at least the minimum.");
        rows.push(row);
      }
      if (!rows.length) return tell("Enter at least one load reading.");
    }
    const key = JSON.stringify(rows);
    if (retries.current[kind]?.key !== key)
      retries.current[kind] = {
        key,
        entries: rows.map((row) => ({ ...row, id: crypto.randomUUID() })),
      };
    const permission = sync.editAccess();
    setBusy(true);
    tell("Saving…");
    try {
      const response = await fetch(
        "/api/entries?station=" + encodeURIComponent(station.id),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind,
            entries: retries.current[kind].entries,
          }),
        },
      );
      if (response.status === 422 || response.status === 409) {
        tell(await response.text());
        await reload().catch(() => {});
        return;
      }
      if (!response.ok || !(await response.json()).saved) throw Error();
      delete retries.current[kind];
      form.reset();
      refresh();
      const done =
        kind === "loads" ? "Load readings saved." : "Interruption saved.";
      tell(done);
      try {
        tell(done + ((await sync.afterSave(permission)) || ""));
      } catch {
        tell(done + " Check workbook sync.");
      }
    } catch {
      tell("Save could not be confirmed. Retry with the same values.");
    } finally {
      setBusy(false);
    }
  }
  const actions = (kind, label) => (
    <div className="actions syncActions">
      {kind === "loads" && sync.indicator}
      <div className="entryButtons">
        <button className="primary" type="submit" disabled={disabled}>
          <Save size={17} />
          {label}
        </button>
      </div>
      {notice.kind === kind && (
        <span role="status" className="entryMessage">
          {notice.text}
        </span>
      )}
    </div>
  );
  const Picker = ye,
    Duration = be,
    DateField = ue,
    Label = ve,
    Bolt = h,
    Save = re;
  return (
    <div>
      <div className="fields" style={{ paddingBottom: 0 }}>
        <div className="pair">
          <DateField
            required={required("date")}
            label="Entry date"
            emptyLabel="Use today"
            allowAllDates={!required("date")}
            value={date}
            onChange={(value) => {
              if (!busy) setDate(value);
            }}
          />
          <dl className="stationName">
            <dt>Substation name</dt>
            <dd>{station.name}</dd>
          </dl>
        </div>
      </div>
      <form onSubmit={(ev) => submit(ev, "interruption")}>
        <fieldset
          disabled={busy}
          className="fields"
          style={{ border: 0, margin: 0, minWidth: 0 }}
        >
          <Picker
            label="Feeder name"
            name="feeder"
            options={feeder}
            hint="Select feeder"
            required={required("feeder")}
          />
          <div className="pair">
            <Picker
              label="Interruption"
              name="event"
              options={event}
              hint="Select interruption"
              required={required("event")}
            />
            <Duration
              label="Duration"
              name="duration"
              required={required("duration")}
            />
          </div>
        </fieldset>
        {actions("interruption", "Submit interruption")}
      </form>
      <form onSubmit={(ev) => submit(ev, "loads")}>
        <div className="fields load">
          <h3>
            <Bolt size={18} />
            Load readings
          </h3>
          {!load.length && (
            <p>Add a load type in Settings to enter readings.</p>
          )}
          {load.map((type, index) => (
            <fieldset
              key={type}
              disabled={busy}
              style={{
                minWidth: 0,
                margin: 0,
                padding: "12px 0 0",
                border: 0,
                borderTop: "1px solid #e3eaf0",
                display: "grid",
                gap: 13,
              }}
            >
              <legend
                style={{
                  fontWeight: 650,
                  fontSize: 15,
                  color: "#1a568e",
                  paddingRight: 10,
                  overflowWrap: "anywhere",
                }}
              >
                {type}
              </legend>
              {["max", "min"].map((field) => (
                <div key={field} className="pair">
                  <label>
                    <Label
                      label={
                        field === "max" ? "Maximum value" : "Minimum value"
                      }
                      required={required(field)}
                    />
                    <input
                      type="number"
                      step="any"
                      name={index + "-" + field}
                      required={required(field)}
                      placeholder="Enter value"
                    />
                  </label>
                  <Duration
                    label={field === "max" ? "Max duration" : "Min duration"}
                    name={index + "-" + field + "Time"}
                    required={required(field + "Time")}
                  />
                </div>
              ))}
            </fieldset>
          ))}
        </div>
        {load.length > 0 && actions("loads", "Submit load readings")}
      </form>
    </div>
  );
}

function RegisterPages({ page, pages, go }) {
  const numbers =
    pages <= 5
      ? Array.from({ length: pages }, (_, i) => i + 1)
      : page <= 2
        ? [1, 2, ...(page === 2 ? [3] : []), null, pages]
        : page >= pages - 1
          ? [
              1,
              null,
              ...(page === pages - 1 ? [pages - 2] : []),
              pages - 1,
              pages,
            ]
          : [
              1,
              page === 3 ? 2 : null,
              page,
              page === pages - 2 ? pages - 1 : null,
              pages,
            ];
  const arrow = (step, label) => (
    <button
      type="button"
      aria-label={label}
      disabled={page + step < 1 || page + step > pages}
      onClick={() => go(page + step)}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 20 20"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={step < 0 ? "M12 5l-5 5 5 5" : "M8 5l5 5-5 5"} />
      </svg>
    </button>
  );
  return (
    <div
      className="pager registerPages"
      role="navigation"
      aria-label={`Register pages, page ${page} of ${pages}`}
    >
      <style>{`
      .pager.registerPages{justify-content:center;gap:4px;color:#36516f}
      .registerPages button{display:grid;place-items:center;min-width:0;width:38px;height:38px;border-radius:8px;padding:0;font-weight:600;font-variant-numeric:tabular-nums}
      .registerPages button:hover:enabled{background:#eef5ff;color:#185ac2}
      .registerPages button[aria-current=page],.registerPages button[aria-current=page]:hover{background:#236bd2;color:white;cursor:default}
      .registerPages span{width:22px;text-align:center;color:#697d95}
      @media(max-width:380px){.pager.registerPages{gap:1px}.registerPages button{width:34px}}
    `}</style>
      {arrow(-1, "Previous page")}
      {numbers.map((number, index) =>
        number === null ? (
          <span key={"gap" + index} aria-hidden="true">
            …
          </span>
        ) : (
          <button
            type="button"
            key={number}
            aria-label={`Page ${number}`}
            aria-current={number === page ? "page" : undefined}
            onClick={() => go(number)}
          >
            {number}
          </button>
        ),
      )}
      {arrow(1, "Next page")}
    </div>
  );
}
