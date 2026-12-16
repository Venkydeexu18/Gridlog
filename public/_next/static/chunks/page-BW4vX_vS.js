import { r as e } from "./rolldown-runtime-C60lm6uB.js";
import { i as t, r as n } from "./framework-D_rUT4EX.js";
import { t as r } from "./access-tSqf9PJ_.js";
var i = (...e2) => e2.filter((e3, t2, n2) => !!e3 && e3.trim() !== `` && n2.indexOf(e3) === t2).join(` `).trim(), a = (e2) => e2.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(), o = (e2) => e2.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (e3, t2, n2) => n2 ? n2.toUpperCase() : t2.toLowerCase()
), s = (e2) => {
  let t2 = o(e2);
  return t2.charAt(0).toUpperCase() + t2.slice(1);
}, c = {
  xmlns: `http://www.w3.org/2000/svg`,
  width: 24,
  height: 24,
  viewBox: `0 0 24 24`,
  fill: `none`,
  stroke: `currentColor`,
  strokeWidth: 2,
  strokeLinecap: `round`,
  strokeLinejoin: `round`
}, l = (e2) => {
  for (let t2 in e2)
    if (t2.startsWith(`aria-`) || t2 === `role` || t2 === `title`) return true;
  return false;
}, u = e(t(), 1), d = (0, u.createContext)({}), f = () => (0, u.useContext)(d), p = (0, u.forwardRef)(
  ({
    color: e2,
    size: t2,
    strokeWidth: n2,
    absoluteStrokeWidth: r2,
    className: a2 = ``,
    children: o2,
    iconNode: s2,
    ...d2
  }, p2) => {
    let {
      size: m2 = 24,
      strokeWidth: h2 = 2,
      absoluteStrokeWidth: g2 = false,
      color: _2 = `currentColor`,
      className: v2 = ``
    } = f() ?? {}, y2 = r2 ?? g2 ? Number(n2 ?? h2) * 24 / Number(t2 ?? m2) : n2 ?? h2;
    return (0, u.createElement)(
      `svg`,
      {
        ref: p2,
        ...c,
        width: t2 ?? m2 ?? c.width,
        height: t2 ?? m2 ?? c.height,
        stroke: e2 ?? _2,
        strokeWidth: y2,
        className: i(`lucide`, v2, a2),
        ...!o2 && !l(d2) && { "aria-hidden": `true` },
        ...d2
      },
      [
        ...s2.map(([e3, t3]) => (0, u.createElement)(e3, t3)),
        ...Array.isArray(o2) ? o2 : [o2]
      ]
    );
  }
), m = (e2, t2) => {
  let n2 = (0, u.forwardRef)(
    ({ className: n3, ...r2 }, o2) => (0, u.createElement)(p, {
      ref: o2,
      iconNode: t2,
      className: i(`lucide-${a(s(e2))}`, `lucide-${e2}`, n3),
      ...r2
    })
  );
  return n2.displayName = s(e2), n2;
}, h = m(`activity`, [
  [
    `path`,
    {
      d: `M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,
      key: `169zse`
    }
  ]
]), g = m(`book-open`, [
  [`path`, { d: `M12 5v16`, key: `1f6ucr` }],
  [
    `path`,
    {
      d: `M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,
      key: `1fyvmf`
    }
  ]
]), _ = m(`calendar-days`, [
  [`path`, { d: `M8 2v3`, key: `1ioesn` }],
  [`path`, { d: `M16 2v3`, key: `otl347` }],
  [
    `rect`,
    { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` }
  ],
  [`path`, { d: `M3 9h18`, key: `1pudct` }],
  [`path`, { d: `M8 13h.01`, key: `1sbv64` }],
  [`path`, { d: `M12 13h.01`, key: `y0uutt` }],
  [`path`, { d: `M16 13h.01`, key: `wip0gl` }],
  [`path`, { d: `M8 17h.01`, key: `p3bg7i` }],
  [`path`, { d: `M12 17h.01`, key: `p32p05` }],
  [`path`, { d: `M16 17h.01`, key: `ql8jdd` }]
]), v = m(`chart-no-axes-column-increasing`, [
  [`path`, { d: `M5 21v-6`, key: `1hz6c0` }],
  [`path`, { d: `M12 21V9`, key: `uvy0l4` }],
  [`path`, { d: `M19 21V3`, key: `11j9sm` }]
]), y = m(`chevron-down`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]), b = m(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]), x = m(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]), ee = m(`clipboard-list`, [
  [
    `rect`,
    {
      width: `8`,
      height: `4`,
      x: `8`,
      y: `2`,
      rx: `1`,
      ry: `1`,
      key: `tgr4d6`
    }
  ],
  [
    `path`,
    {
      d: `M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,
      key: `116196`
    }
  ],
  [`path`, { d: `M12 11h4`, key: `1jrz19` }],
  [`path`, { d: `M12 16h4`, key: `n85exb` }],
  [`path`, { d: `M8 11h.01`, key: `1dfujw` }],
  [`path`, { d: `M8 16h.01`, key: `18s6g9` }]
]), S = m(`clock-3`, [
  [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
  [`path`, { d: `M12 6v6h4`, key: `135r8i` }]
]), C = m(`download`, [
  [`path`, { d: `M12 15V3`, key: `m9g1x1` }],
  [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
  [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }]
]), w = m(`file-spreadsheet`, [
  [
    `path`,
    {
      d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
      key: `1oefj6`
    }
  ],
  [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
  [`path`, { d: `M8 13h2`, key: `yr2amv` }],
  [`path`, { d: `M14 13h2`, key: `un5t4a` }],
  [`path`, { d: `M8 17h2`, key: `2yhykz` }],
  [`path`, { d: `M14 17h2`, key: `10kma7` }]
]), T = m(`lock-keyhole`, [
  [`circle`, { cx: `12`, cy: `16`, r: `1`, key: `1au0dj` }],
  [
    `rect`,
    { x: `3`, y: `10`, width: `18`, height: `12`, rx: `2`, key: `6s8ecr` }
  ],
  [`path`, { d: `M7 10V7a5 5 0 0 1 10 0v3`, key: `1pqi11` }]
]), te = m(`map-pin`, [
  [
    `path`,
    {
      d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
      key: `1r0f0z`
    }
  ],
  [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }]
]), E = m(`notebook-pen`, [
  [
    `path`,
    {
      d: `M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`,
      key: `re6nr2`
    }
  ],
  [`path`, { d: `M2 6h4`, key: `aawbzj` }],
  [`path`, { d: `M2 10h4`, key: `l0bgd4` }],
  [`path`, { d: `M2 14h4`, key: `1gsvsf` }],
  [`path`, { d: `M2 18h4`, key: `1bu2t1` }],
  [
    `path`,
    {
      d: `M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`,
      key: `pqwjuv`
    }
  ]
]), ne = m(`rotate-ccw-clock`, [
  [
    `path`,
    { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` }
  ],
  [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }],
  [`path`, { d: `M12 7v5l4 2`, key: `1fdv2h` }]
]), re = m(`save`, [
  [
    `path`,
    {
      d: `M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,
      key: `1c8476`
    }
  ],
  [`path`, { d: `M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`, key: `1ydtos` }],
  [`path`, { d: `M7 3v4a1 1 0 0 0 1 1h7`, key: `t51u73` }]
]), ie = m(`settings`, [
  [
    `path`,
    {
      d: `M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,
      key: `1i5ecw`
    }
  ],
  [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }]
]), D = m(`x`, [
  [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
  [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }]
]), O = m(`zap`, [
  [
    `path`,
    {
      d: `M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z`,
      key: `1v7up4`
    }
  ]
]);
function ae(e2) {
  return [Math.floor(e2 / 3600), Math.floor(e2 / 60) % 60, e2 % 60].map((e3) => String(e3).padStart(2, `0`)).join(`:`);
}
var k = {
  date: `Entry date`,
  feeder: `Feeder name`,
  event: `Interruption`,
  duration: `Interruption duration`,
  max: `Maximum value`,
  maxTime: `Max duration`,
  min: `Minimum value`,
  minTime: `Min duration`
}, oe = { feeder: `Feeder names`, event: `Interruptions`, load: `Load types` }, A = Object.keys(k), j = n();
function se({ station: e2, update: t2, busy: n2, setBusy: i2, reload: a2 }) {
  let [o2, s2] = (0, u.useState)(``), [c2, l2] = (0, u.useState)(`feeder`), [d2, f2] = (0, u.useState)(``), [p2, m2] = (0, u.useState)(null), [h2, g2] = (0, u.useState)(``), [_2, v2] = (0, u.useState)(``);
  async function y2(n3) {
    i2(true), s2(``);
    try {
      let r2 = await fetch(`/api/stations`, {
        method: `POST`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify({ ...n3, id: e2.id, version: e2.version })
      });
      if (!r2.ok) {
        let e3 = await r2.text();
        throw r2.status === 409 && await a2(), Error(e3);
      }
      t2(await r2.json()), f2(``), m2(null), v2(``), s2(`Settings saved.`);
    } catch (e3) {
      s2(e3 instanceof Error ? e3.message : `Could not save settings.`);
    } finally {
      i2(false);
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
            (0, j.jsx)(`p`, { children: e2.name })
          ]
        })
      }),
      (0, j.jsxs)(`fieldset`, {
        className: `settingsBody`,
        disabled: n2,
        children: [
          (0, j.jsxs)(`section`, {
            children: [
              (0, j.jsx)(`h3`, { children: `Entry options` }),
              (0, j.jsxs)(`label`, {
                children: [
                  `Manage list`,
                  (0, j.jsx)(`select`, {
                    value: c2,
                    onChange: (e3) => {
                      l2(e3.target.value), m2(null), f2(``), v2(``);
                    },
                    children: Object.entries(oe).map(
                      ([e3, t3]) => (0, j.jsx)(`option`, { value: e3, children: t3 }, e3)
                    )
                  })
                ]
              }),
              (0, j.jsx)(`ul`, {
                children: e2.options[c2].map(
                  (e3) => (0, j.jsxs)(
                    `li`,
                    {
                      children: [
                        (0, j.jsx)(`span`, { children: e3 }),
                        (0, j.jsx)(`button`, {
                          className: `editRow`,
                          onClick: () => {
                            m2(e3), f2(e3), v2(``);
                          },
                          children: `Edit`
                        }),
                        (0, j.jsx)(`button`, {
                          className: `deleteRow`,
                          onClick: () => {
                            v2(e3), m2(null), f2(``);
                          },
                          children: `Delete`
                        })
                      ]
                    },
                    e3
                  )
                )
              }),
              _2 && (0, j.jsxs)(`div`, {
                role: `group`,
                className: `settingConfirm`,
                children: [
                  (0, j.jsxs)(`p`, {
                    children: [
                      `Remove `,
                      (0, j.jsx)(`strong`, { children: _2 }),
                      ` from new entries? Existing entries keep their recorded value.`
                    ]
                  }),
                  (0, j.jsx)(`button`, {
                    className: `secondary`,
                    onClick: () => v2(``),
                    children: `Cancel`
                  }),
                  ` `,
                  (0, j.jsx)(`button`, {
                    className: `danger`,
                    onClick: () => y2({ op: `remove`, category: c2, previous: _2 }),
                    children: `Remove option`
                  })
                ]
              }),
              (0, j.jsxs)(`form`, {
                onSubmit: (e3) => {
                  e3.preventDefault(), y2({
                    op: p2 ? `rename` : `add`,
                    category: c2,
                    value: d2,
                    previous: p2 ?? void 0
                  });
                },
                children: [
                  (0, j.jsxs)(`label`, {
                    children: [
                      p2 ? `Edit option` : `New option`,
                      (0, j.jsx)(`input`, {
                        value: d2,
                        required: true,
                        maxLength: 80,
                        onChange: (e3) => f2(e3.target.value)
                      })
                    ]
                  }),
                  (0, j.jsx)(`button`, {
                    className: `primary`,
                    children: p2 ? `Save name` : `Add option`
                  }),
                  p2 && (0, j.jsx)(`button`, {
                    type: `button`,
                    className: `secondary`,
                    onClick: () => {
                      m2(null), f2(``);
                    },
                    children: `Cancel`
                  })
                ]
              })
            ]
          }),
          (0, j.jsxs)(`section`, {
            children: [
              (0, j.jsx)(`h3`, { children: `Mandatory entry fields` }),
              (0, j.jsx)(`p`, {
                children: `Entry date applies to both forms. Other checked fields apply only to their section. Each load type appears automatically.`
              }),
              (0, j.jsx)(`div`, {
                className: `ruleGrid`,
                children: A.map(
                  (t3) => (0, j.jsxs)(
                    `label`,
                    {
                      children: [
                        (0, j.jsx)(`input`, {
                          type: `checkbox`,
                          checked: e2.required.includes(t3),
                          onChange: (e3) => y2({
                            op: `rule`,
                            field: t3,
                            required: e3.target.checked
                          })
                        }),
                        k[t3]
                      ]
                    },
                    t3
                  )
                )
              })
            ]
          }),
          (0, j.jsxs)(`section`, {
            children: [
              (0, j.jsx)(`h3`, { children: `Add substation` }),
              (0, j.jsx)(`p`, {
                children: `A new station starts with an empty register. Add feeders, interruptions and load types above.`
              }),
              (0, j.jsxs)(`form`, {
                onSubmit: (e3) => {
                  e3.preventDefault(), y2({ op: `create`, name: h2 });
                },
                children: [
                  (0, j.jsxs)(`label`, {
                    children: [
                      `New substation name`,
                      (0, j.jsx)(`input`, {
                        required: true,
                        value: h2,
                        maxLength: 80,
                        onChange: (e3) => g2(e3.target.value)
                      })
                    ]
                  }),
                  (0, j.jsx)(`button`, {
                    className: `primary`,
                    children: `Create substation`
                  })
                ]
              })
            ]
          }),
          (0, j.jsx)(r, { station: e2.id })
        ]
      }),
      (0, j.jsx)(`p`, {
        className: `settingsStatus`,
        role: `status`,
        children: o2
      })
    ]
  });
}
function ce(e2, t2 = ``, n2 = ``, r2 = ``) {
  let i2 = /* @__PURE__ */ new Map(), a2 = /* @__PURE__ */ new Map();
  for (let o2 of e2) {
    if (t2 && o2.feeder !== t2 || n2 && o2.event !== n2 || r2 && o2.load !== r2)
      continue;
    let e3 = JSON.stringify([o2.feeder, o2.event]), s2 = i2.get(e3) ?? { feeder: o2.feeder, event: o2.event, count: 0, total: 0 };
    if (o2.event && (s2.count += o2.count, s2.total += o2.total, i2.set(e3, s2)), !o2.load || o2.high.max === null && o2.low.min === null)
      continue;
    let c2 = a2.get(o2.load);
    if (!c2) {
      a2.set(o2.load, {
        load: o2.load,
        high: o2.high,
        low: o2.low,
        highOrder: o2.highOrder,
        lowOrder: o2.lowOrder
      });
      continue;
    }
    o2.high.max !== null && (c2.high.max === null || o2.high.max > c2.high.max || o2.high.max === c2.high.max && o2.highOrder < c2.highOrder) && (c2.high = o2.high, c2.highOrder = o2.highOrder), o2.low.min !== null && (c2.low.min === null || o2.low.min < c2.low.min || o2.low.min === c2.low.min && o2.lowOrder < c2.lowOrder) && (c2.low = o2.low, c2.lowOrder = o2.lowOrder);
  }
  return {
    groups: Array.from(i2.values()).sort(
      (e3, t3) => e3.feeder.localeCompare(t3.feeder) || e3.event.localeCompare(t3.event)
    ).map((e3) => ({ ...e3, duration: ae(e3.total) })),
    extremes: Array.from(a2.values()).sort(
      (e3, t3) => e3.load.localeCompare(t3.load)
    )
  };
}
var le = Array.from(
  { length: 12 },
  (e2, t2) => new Date(2020, t2, 1).toLocaleString(`en-GB`, { month: `long` })
), M = (e2) => String(e2).padStart(2, `0`);
function ue({
  label: e2,
  value: t2,
  onChange: n2,
  monthOnly: r2 = false,
  allowAllDates: i2 = false,
  emptyLabel: a2 = `All dates`,
  required: o2 = false
}) {
  let s2 = (0, u.useRef)(null), c2 = (0, u.useId)(), [l2, d2] = (0, u.useState)(2026), [f2, p2] = (0, u.useState)(0), [m2, h2] = (0, u.useState)(false), g2 = l2 + `-` + M(f2 + 1), v2 = (new Date(l2, f2, 1).getDay() + 6) % 7, ee2 = new Date(l2, f2 + 1, 0).getDate();
  function S2() {
    let [e3, n3] = (t2 || new Intl.DateTimeFormat(`en-CA`, {
      timeZone: `Asia/Kolkata`,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`
    }).format(/* @__PURE__ */ new Date())).split(`-`).map(Number);
    d2(e3), p2(n3 - 1), h2(r2), s2.current?.showModal();
  }
  function C2(e3) {
    if (m2) {
      d2(l2 + e3);
      return;
    }
    let t3 = new Date(l2, f2 + e3, 1);
    d2(t3.getFullYear()), p2(t3.getMonth());
  }
  function w2(e3) {
    n2(e3), s2.current?.close();
  }
  let T2 = t2 ? (/* @__PURE__ */ new Date(t2 + (r2 ? `-01` : ``) + `T12:00:00`)).toLocaleDateString(`en-GB`, {
    day: r2 ? void 0 : `numeric`,
    month: r2 ? `long` : `short`,
    year: `numeric`
  }) : i2 ? a2 : `Select`;
  return (0, j.jsxs)(`div`, {
    className: `period`,
    children: [
      (0, j.jsxs)(`span`, {
        id: c2,
        children: [
          e2,
          o2 && (0, j.jsx)(`span`, {
            className: `requiredMark`,
            "aria-label": `required`,
            children: ` *`
          })
        ]
      }),
      (0, j.jsxs)(`button`, {
        type: `button`,
        className: `dateTrigger`,
        disabled: !t2 && !i2,
        "aria-labelledby": c2 + ` ` + c2 + `-value`,
        "aria-haspopup": `dialog`,
        onClick: S2,
        children: [
          (0, j.jsx)(_, { size: 16 }),
          (0, j.jsx)(`span`, { id: c2 + `-value`, children: T2 }),
          (0, j.jsx)(y, { size: 14 })
        ]
      }),
      (0, j.jsx)(`dialog`, {
        ref: s2,
        className: `calendar`,
        "aria-label": e2,
        onClick: (e3) => {
          e3.target === s2.current && s2.current.close();
        },
        children: (0, j.jsxs)(`div`, {
          className: `calendarBody`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `calendarTitle`,
              children: [
                (0, j.jsx)(`strong`, { children: e2 }),
                (0, j.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Close picker`,
                  onClick: () => s2.current?.close(),
                  children: (0, j.jsx)(D, { size: 18 })
                })
              ]
            }),
            (0, j.jsxs)(`div`, {
              className: `calendarNav`,
              children: [
                (0, j.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Previous ` + (m2 ? `year` : `month`),
                  onClick: () => C2(-1),
                  children: (0, j.jsx)(b, {})
                }),
                m2 ? (0, j.jsx)(`strong`, { children: l2 }) : (0, j.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => h2(true),
                  children: [le[f2], ` `, l2, (0, j.jsx)(y, { size: 15 })]
                }),
                (0, j.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Next ` + (m2 ? `year` : `month`),
                  onClick: () => C2(1),
                  children: (0, j.jsx)(x, {})
                })
              ]
            }),
            m2 ? (0, j.jsx)(`div`, {
              className: `monthGrid`,
              children: le.map(
                (e3, n3) => (0, j.jsx)(
                  `button`,
                  {
                    type: `button`,
                    "aria-pressed": t2.slice(0, 7) === l2 + `-` + M(n3 + 1),
                    onClick: () => {
                      r2 ? w2(l2 + `-` + M(n3 + 1)) : (p2(n3), h2(false));
                    },
                    children: e3.slice(0, 3)
                  },
                  e3
                )
              )
            }) : (0, j.jsxs)(`div`, {
              className: `dayGrid`,
              children: [
                [`Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`, `Su`].map(
                  (e3) => (0, j.jsx)(`small`, { children: e3 }, e3)
                ),
                Array.from(
                  { length: v2 },
                  (e3, t3) => (0, j.jsx)(`span`, {}, `blank` + t3)
                ),
                Array.from({ length: ee2 }, (e3, n3) => {
                  let r3 = g2 + `-` + M(n3 + 1);
                  return (0, j.jsx)(
                    `button`,
                    {
                      type: `button`,
                      "aria-label": r3,
                      "aria-pressed": r3 === t2,
                      onClick: () => w2(r3),
                      children: n3 + 1
                    },
                    r3
                  );
                })
              ]
            }),
            i2 && (0, j.jsx)(`button`, {
              type: `button`,
              className: `todayLink`,
              onClick: () => w2(``),
              children: a2
            }),
            (0, j.jsx)(`button`, {
              type: `button`,
              className: `todayLink`,
              onClick: () => {
                let e3 = new Intl.DateTimeFormat(`en-CA`, {
                  timeZone: `Asia/Kolkata`,
                  year: `numeric`,
                  month: `2-digit`,
                  day: `2-digit`
                }).format(/* @__PURE__ */ new Date());
                w2(r2 ? e3.slice(0, 7) : e3);
              },
              children: r2 ? `This month` : `Today`
            })
          ]
        })
      })
    ]
  });
}
var de = new Intl.DateTimeFormat(`en-IN`, {
  dateStyle: `medium`,
  timeStyle: `medium`,
  timeZone: `Asia/Kolkata`
});
function fe({ revision: e2, station: t2 }) {
  let [n2, r2] = (0, u.useState)([]), [i2, a2] = (0, u.useState)(0), [o2, s2] = (0, u.useState)(null), [c2, l2] = (0, u.useState)(false), [d2, f2] = (0, u.useState)(``), p2 = n2.at(-1);
  return (0, u.useEffect)(() => {
    let e3 = () => a2((e4) => e4 + 1);
    return window.addEventListener(`register-history`, e3), window.addEventListener(`focus`, e3), () => {
      window.removeEventListener(`register-history`, e3), window.removeEventListener(`focus`, e3);
    };
  }, []), (0, u.useEffect)(() => {
    let e3 = new AbortController();
    l2(false), s2(null);
    let n3 = new URLSearchParams({ station: t2 });
    return d2 && n3.set(`date`, d2), p2 && n3.set(`before`, String(p2)), fetch(`/api/history?` + n3, { cache: `no-store`, signal: e3.signal }).then(async (t3) => {
      if (!t3.ok) throw Error();
      let n4 = await t3.json();
      e3.signal.aborted || s2(n4);
    }).catch(() => {
      e3.signal.aborted || l2(true);
    }), () => e3.abort();
  }, [t2, p2, i2, e2, d2]), (0, j.jsx)(`section`, {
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
                r2([]), a2((e3) => e3 + 1);
              },
              children: `Refresh`
            })
          ]
        }),
        (0, j.jsx)(`div`, {
          className: `filters`,
          children: (0, j.jsx)(ue, {
            label: `Action date`,
            value: d2,
            allowAllDates: true,
            onChange: (e3) => {
              f2(e3), r2([]);
            }
          })
        }),
        c2 ? (0, j.jsx)(`p`, {
          role: `alert`,
          children: `Could not load history. Tap Refresh to retry.`
        }) : o2 ? o2.rows.length ? (0, j.jsx)(`ol`, {
          children: o2.rows.map(
            (e3) => (0, j.jsxs)(
              `li`,
              {
                children: [
                  (0, j.jsx)(`strong`, { children: e3.action }),
                  (0, j.jsxs)(`time`, {
                    dateTime: new Date(e3.at).toISOString(),
                    children: [de.format(e3.at), ` IST`]
                  }),
                  (0, j.jsx)(`p`, { children: e3.detail })
                ]
              },
              e3.seq
            )
          )
        }) : (0, j.jsx)(`p`, {
          children: d2 ? `No actions recorded on this date.` : `No actions recorded yet.`
        }) : (0, j.jsx)(`p`, { children: `Loading history\u2026` }),
        (n2.length > 0 || o2?.next) && (0, j.jsxs)(`div`, {
          className: `pager`,
          children: [
            (0, j.jsx)(`button`, {
              className: `secondary`,
              disabled: !n2.length,
              onClick: () => r2((e3) => e3.slice(0, -1)),
              children: `Newer`
            }),
            (0, j.jsx)(`button`, {
              className: `secondary`,
              disabled: !o2?.next,
              onClick: () => r2((e3) => [...e3, o2.next]),
              children: `Older`
            })
          ]
        })
      ]
    })
  });
}
function pe({ row: e2, onCancel: t2, onConfirm: n2 }) {
  let r2 = (0, u.useRef)(null);
  return (0, u.useEffect)(() => {
    r2.current?.showModal();
  }, []), (0, j.jsxs)(`dialog`, {
    ref: r2,
    className: `deleteDialog`,
    "aria-labelledby": `delete-title`,
    "aria-describedby": `delete-detail`,
    onCancel: t2,
    children: [
      (0, j.jsx)(`h2`, {
        id: `delete-title`,
        children: `Delete this entry?`
      }),
      (0, j.jsxs)(`p`, {
        id: `delete-detail`,
        children: [
          /* @__PURE__ */ u.createElement("strong", null, [e2.feeder, e2.load].filter(Boolean).join(" \xB7 ")),
          " \xB7 " + [
            e2.date,
            e2.event,
            e2.duration,
            e2.max != null ? "Max " + e2.max : "",
            e2.min != null ? "Min " + e2.min : ""
          ].filter(Boolean).join(" \xB7 ")
        ]
      }),
      (0, j.jsx)(`p`, {
        children: `This removes the entry from the register and reports. The deletion will appear in history.`
      }),
      (0, j.jsxs)(`div`, {
        className: `entryButtons`,
        children: [
          (0, j.jsx)(`button`, {
            autoFocus: true,
            className: `secondary`,
            onClick: t2,
            children: `Cancel`
          }),
          (0, j.jsx)(`button`, {
            className: `danger`,
            onClick: n2,
            children: `Delete entry`
          })
        ]
      })
    ]
  });
}
var N = `gridlog-history-`;
async function P(e2) {
  if (!(await fetch(
    `/api/history?station=` + encodeURIComponent(e2.station ?? `pangidi`),
    {
      method: `POST`,
      headers: { "Content-Type": `application/json` },
      body: JSON.stringify(e2),
      keepalive: true
    }
  )).ok)
    throw Error(`History unavailable`);
  try {
    localStorage.removeItem(N + e2.id);
  } catch {
  }
  window.dispatchEvent(new Event(`register-history`));
}
function F(e2, t2, n2) {
  let r2 = {
    station: e2,
    id: crypto.randomUUID(),
    at: Date.now(),
    action: t2,
    detail: n2
  };
  try {
    localStorage.setItem(N + r2.id, JSON.stringify(r2));
  } catch {
  }
  P(r2).catch(() => {
  });
}
async function I() {
  try {
    for (let e2 of Object.keys(localStorage).filter((e3) => e3.startsWith(N))) {
      let t2 = localStorage.getItem(e2);
      t2 && await P(JSON.parse(t2));
    }
  } catch {
  }
}
var L = `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;
async function R(e2, t2, n2, r2) {
  let i2, a2 = new Promise((e3, a3) => {
    i2 = setTimeout(() => {
      a3(Error(n2)), r2?.();
    }, t2);
  });
  try {
    return await Promise.race([e2, a2]);
  } finally {
    clearTimeout(i2);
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
        12e4
      );
    }
    heartbeat();
    job.onerror = () => finish("Could not start the Excel export. Refresh Gridlog and retry.");
    job.onmessage = ({ data }) => {
      if (data.error) return finish(data.error);
      if (data.file) return finish(null, data);
      heartbeat();
      progress("Building Excel \xB7 " + data.count.toLocaleString() + " entries");
    };
    job.postMessage(station);
  });
}
async function masterRevision(id) {
  const res = await fetch(
    "/api/workbook?part=register-v1&check=revision&station=" + encodeURIComponent(id),
    { cache: "no-store", signal: AbortSignal.timeout(15e3) }
  );
  if (!res.ok)
    throw Error("Could not check the register. Reopen Gridlog when connected.");
  const { revision } = await res.json();
  if (typeof revision !== "string")
    throw Error("Refresh Gridlog to check the local master.");
  return revision;
}
async function z(e2, t2, n2, guard) {
  let saved;
  let r2 = new AbortController();
  async function i2() {
    n2(`Downloading the current register\u2026`);
    const { file: i3, revision, count } = await buildMaster(e2, n2);
    if (revision !== await masterRevision(e2))
      throw Error("The register changed during export. Retry the update.");
    await guard();
    n2(`Writing ` + t2.name + `\u2026`);
    let a2;
    try {
      a2 = await R(
        t2.createWritable().then((e3) => {
          if (r2.signal.aborted)
            throw e3.abort().catch(() => {
            }), Error(`File update cancelled.`);
          return e3;
        }),
        2e4,
        `Could not open the linked workbook for writing. Close it in Excel and retry.`,
        () => r2.abort()
      ), await R(
        a2.write(i3),
        6e4,
        `Writing the workbook timed out. Close it in Excel and retry.`
      ), n2(`Finishing the file update\u2026`), await R(
        a2.close(),
        3e4,
        `The browser did not confirm the file update. Close the workbook and retry.`
      );
      const written = await t2.getFile();
      if (written.size !== i3.size)
        throw Error("Could not verify the saved workbook.");
      saved = {
        revision,
        count,
        size: written.size,
        modified: written.lastModified
      };
    } catch (e3) {
      throw a2 && a2.abort().catch(() => {
      }), e3;
    }
  }
  navigator.locks ? await navigator.locks.request(
    `gridlog-master-write`,
    { ifAvailable: true },
    async (e3) => {
      if (!e3)
        throw Error(
          `Another tab is updating the local master. Close the other logbook tab and retry.`
        );
      await i2();
    }
  ) : await i2();
  return saved;
}
var me = `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;
async function B() {
  return new Promise((e2, t2) => {
    let n2 = indexedDB.open(`gridlog-workbooks`, 1);
    n2.onupgradeneeded = () => n2.result.createObjectStore(`files`), n2.onsuccess = () => e2(n2.result), n2.onerror = () => t2(n2.error);
  });
}
async function he(e2, t2) {
  let n2 = await B();
  try {
    let r2 = await new Promise((t3, r3) => {
      let i2 = n2.transaction(`files`), a2 = i2.objectStore(`files`), o2 = a2.getAllKeys(), s2 = a2.getAll();
      i2.oncomplete = () => t3(
        s2.result.flatMap((t4, n3) => o2.result[n3] === e2 ? [] : [t4.file ?? t4])
      ), i2.onabort = () => r3(i2.error);
    });
    for (let e3 of r2)
      if (await t2.isSameEntry(e3))
        throw Error(
          `This workbook is linked to another substation. Choose a separate file.`
        );
  } finally {
    n2.close();
  }
}
async function V(e2, t2) {
  let n2 = await B();
  try {
    return await new Promise((r2, i2) => {
      let a2 = n2.transaction(`files`, t2 === void 0 ? `readonly` : `readwrite`), o2 = a2.objectStore(`files`), s2 = t2 === void 0 ? o2.get(e2) : t2 === null ? o2.delete(e2) : o2.put(t2, e2);
      a2.oncomplete = () => {
        let e3 = t2 === void 0 ? s2.result : void 0;
        r2(e3 && (`file` in e3 ? e3 : { file: e3, updated: null }));
      }, a2.onabort = () => i2(a2.error);
    });
  } finally {
    n2.close();
  }
}
function ge(e2) {
  let t2 = e2.id === `pangidi` ? `master` : `master-` + e2.id, n2 = (e2.id === `pangidi` ? `Pangidi` : e2.name.replace(/[^\p{L}\p{N} _-]/gu, `_`)) + `-master-register.xlsx`, [r2, i2] = (0, u.useState)(), [a2, o2] = (0, u.useState)(false), [s2, c2] = (0, u.useState)(false), [l2, d2] = (0, u.useState)(``), [f2, p2] = (0, u.useState)(null), [m2, h2] = (0, u.useState)(false), [g2, _2] = (0, u.useState)(false), v2 = (0, u.useRef)(false);
  (0, u.useEffect)(
    () => (I(), window.addEventListener(`online`, I), () => window.removeEventListener(`online`, I)),
    []
  );
  const [state, setState] = u.useState("");
  async function y2(e3, stamp) {
    let n3 = Date.now();
    i2(e3), p2(n3), _2(false);
    try {
      return await R(
        V(t2, { file: e3, updated: n3, ...stamp }),
        5e3,
        `Link storage timed out.`
      ), true;
    } catch {
      return false;
    }
  }
  (0, u.useEffect)(() => {
    if (typeof window.showSaveFilePicker != `function`) {
      h2(true);
      return;
    }
    o2(true), R(V(t2), 8e3, `Link lookup timed out.`).then(async (e3) => {
      e3 && (i2(e3.file), p2(e3.updated), _2(
        await R(
          e3.file.queryPermission({ mode: `readwrite` }),
          5e3,
          `Permission check timed out.`
        ) !== `granted`
      ));
    }).catch(() => d2(`Could not check the local workbook link.`)).finally(() => h2(true));
  }, []);
  async function b2(i3, a3, background = false) {
    if (v2.current) return `A local master update is already running.`;
    if (!i3 && !r2) return ``;
    v2.current = true, c2(true);
    try {
      let o3 = r2;
      if (!o3)
        d2(`Choose the local master workbook in the file picker.`), o3 = await R(
          window.showSaveFilePicker({
            suggestedName: n2,
            types: [
              { description: `Excel workbook`, accept: { [me]: [`.xlsx`] } }
            ],
            excludeAcceptAllOption: true
          }),
          12e4,
          `File selection timed out. Tap Link local master to retry.`
        );
      else {
        d2(
          i3 ? `Checking file access. Allow writing if your browser asks.` : `Checking file access\u2026`
        );
        let e3 = { mode: `readwrite` };
        if (await R(
          a3 ?? (i3 ? o3.requestPermission(e3) : o3.queryPermission(e3)),
          2e4,
          `The browser did not confirm file access. Retry Update local master and allow writing.`
        ) !== `granted`)
          throw _2(true), Error(
            `File permission needed. In Register, tap Update local master and allow writing.`
          );
      }
      let s3 = o3, c3 = async () => {
        await R(he(t2, s3), 8e3, "Could not verify this station\u2019s file link.");
        const original = await s3.getFile();
        if (r2) {
          const link = await V(t2);
          if (!link?.file || !await link.file.isSameEntry(s3))
            throw Error("Workbook link changed. Refresh Gridlog.");
          const same = link.modified != null ? original.lastModified === link.modified && original.size === link.size : link.updated && Math.abs(original.lastModified - link.updated) < 1e4;
          if (!same) {
            if (!i3)
              throw Error(
                "Local file changed. Review it before choosing Update local master."
              );
            if (!window.confirm(
              "This file may have been edited outside Gridlog. Replace it with the current register? Save a separate copy first if needed."
            ))
              throw new DOMException("Cancelled", "AbortError");
          }
          if (background && link.revision === await masterRevision(e2.id))
            return "current";
        }
        const stamp = await z(e2.id, s3, d2, async () => {
          const current = await s3.getFile();
          if (current.size !== original.size || current.lastModified !== original.lastModified)
            throw Error(
              "Workbook changed during export. No file was replaced."
            );
          if (r2) {
            const link = await V(t2);
            if (!link?.file || !await link.file.isSameEntry(s3))
              throw Error("Workbook link changed. Refresh Gridlog.");
          }
        });
        return y2(s3, stamp);
      }, l3 = navigator.locks ? await navigator.locks.request(
        `gridlog-station-file`,
        { ifAvailable: true },
        (e3) => {
          if (!e3)
            throw Error(
              `Another workbook update is running. Retry in a moment.`
            );
          return c3();
        }
      ) : await c3();
      if (l3 === "current") {
        d2("");
        setState("Up to date");
        return "";
      }
      setState("Updated");
      r2 || F(e2.id, `File linked`, o3.name), F(e2.id, `Local master updated`, o3.name);
      let u2 = l3 ? `Local master updated.` : `Workbook updated. Link it again after reopening this browser.`;
      return d2(u2), u2;
    } catch (t3) {
      let n3 = t3 instanceof DOMException && t3.name === `AbortError` ? `Local workbook update cancelled.` : t3 instanceof Error && t3.name === `Error` ? t3.message : `Could not write the workbook. Close it in Excel, check file access, and retry.`;
      setState("Update pending");
      return !background && F(
        e2.id,
        t3 instanceof DOMException && t3.name === `AbortError` ? `Local master update cancelled` : `Local master update failed`,
        [r2?.name, n3].filter(Boolean).join(` \xB7 `)
      ), d2(n3), n3;
    } finally {
      v2.current = false, c2(false);
    }
  }
  const [exporting, setExporting] = u.useState(false);
  async function downloadMaster() {
    if (exporting || s2) return;
    setExporting(true);
    d2("Preparing Excel\u2026");
    try {
      const { file, count } = await buildMaster(e2.id, d2);
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = n2;
      document.body.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 6e4);
      }
      F(e2.id, "Master Excel download requested", n2);
      d2("Excel ready \xB7 " + count.toLocaleString() + " entries");
    } catch (error) {
      d2(error.message || "Could not export Excel. Please retry.");
    } finally {
      setExporting(false);
    }
  }
  let x2 = () => b2(true), ee2 = () => r2 ? R(
    r2.requestPermission({ mode: `readwrite` }),
    2e4,
    `File access timed out.`
  ).catch(() => `denied`) : void 0, S2 = async (e3) => {
    let t3 = await b2(false, e3);
    return t3 ? ` ` + t3 : ``;
  }, T2 = (0, u.useRef)(null);
  u.useEffect(() => {
    if (!m2 || !r2) return;
    let disposed = false, checking = false;
    async function retry() {
      if (disposed || checking || v2.current || document.hidden || !navigator.onLine)
        return;
      checking = true;
      try {
        const allowed = await r2.queryPermission({ mode: "readwrite" });
        if (disposed || v2.current) return;
        _2(allowed !== "granted");
        if (allowed !== "granted") {
          setState("Permission needed");
          return;
        }
        const link = await V(t2);
        if (!link?.file || !await link.file.isSameEntry(r2)) return;
        const revision = await masterRevision(e2.id);
        if (disposed || v2.current) return;
        if (link.revision === revision) {
          const current = await r2.getFile();
          if (disposed) return;
          if (current.size === link.size && current.lastModified === link.modified) {
            p2(link.updated);
            setState("Up to date");
            return;
          }
          setState("File changed outside Gridlog");
          return;
        }
        setState("Updating");
        await b2(false, Promise.resolve("granted"), true);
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
  }, [m2, r2, t2]);
  async function te2() {
    if (T2.current?.close(), !(!r2 || v2.current)) {
      v2.current = true, c2(true);
      try {
        await V(t2, null), r2 && F(e2.id, `File unlinked`, r2.name), i2(void 0), p2(null), _2(false), d2(`Workbook unlinked.`);
      } catch {
        d2(`Could not unlink the workbook. Try again.`);
      } finally {
        v2.current = false, c2(false);
      }
    }
  }
  let E2 = (0, j.jsxs)(`div`, {
    className: `syncInfo`,
    role: `status`,
    children: [
      (0, j.jsx)(w, { size: 18 }),
      (0, j.jsxs)(`div`, {
        children: [
          (0, j.jsx)(`strong`, {
            children: m2 ? r2 ? `Linked \xB7 ` + r2.name : a2 ? `Local master unlinked` : `Local master \xB7 manual downloads` : `Checking local master\u2026`
          }),
          r2 ? (0, j.jsxs)(`small`, {
            children: [
              f2 ? `Last updated ` + new Intl.DateTimeFormat(void 0, {
                dateStyle: `medium`,
                timeStyle: `medium`
              }).format(f2) : `Last update time not recorded`,
              g2 ? " \xB7 Write permission needed" : state ? " \xB7 " + state : "",
              g2 && /* @__PURE__ */ u.createElement(
                "button",
                {
                  type: "button",
                  className: "link",
                  disabled: s2,
                  onClick: x2
                },
                "Allow access and update"
              )
            ]
          }) : m2 && a2 ? (0, j.jsx)(`small`, {
            children: `Link a workbook in Register.`
          }) : null
        ]
      })
    ]
  });
  return {
    controls: (0, j.jsxs)(`div`, {
      className: `masterFiles`,
      children: [
        r2 && E2,
        (0, j.jsxs)(`div`, {
          className: `fileButtons`,
          children: [
            a2 && (0, j.jsxs)(`button`, {
              className: `primary`,
              disabled: s2,
              onClick: x2,
              children: [
                (0, j.jsx)(w, { size: 17 }),
                s2 ? `Updating\u2026` : r2 ? `Update local master` : `Link local master`
              ]
            }),
            (0, j.jsxs)(`button`, {
              className: a2 ? `secondary` : `primary`,
              type: "button",
              disabled: s2 || exporting,
              onClick: downloadMaster,
              children: [
                (0, j.jsx)(C, { size: 17 }),
                exporting ? "Preparing Excel\u2026" : `Download master Excel`
              ]
            }),
            r2 && (0, j.jsxs)(j.Fragment, {
              children: [
                (0, j.jsx)(`button`, {
                  type: `button`,
                  className: `secondary`,
                  disabled: s2,
                  "aria-haspopup": `dialog`,
                  onClick: () => T2.current?.showModal(),
                  children: `Unlink file`
                }),
                (0, j.jsxs)(`dialog`, {
                  ref: T2,
                  className: `deleteDialog`,
                  "aria-labelledby": `unlink-title`,
                  "aria-describedby": `unlink-detail`,
                  children: [
                    (0, j.jsx)(`h2`, {
                      id: `unlink-title`,
                      children: `Unlink this workbook?`
                    }),
                    (0, j.jsxs)(`p`, {
                      id: `unlink-detail`,
                      children: [
                        (0, j.jsx)(`strong`, { children: r2.name }),
                        ` will stay on this device. Gridlog will stop updating it automatically.`
                      ]
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `entryButtons`,
                      children: [
                        (0, j.jsx)(`button`, {
                          type: `button`,
                          autoFocus: true,
                          className: `secondary`,
                          onClick: () => T2.current?.close(),
                          children: `Cancel`
                        }),
                        (0, j.jsx)(`button`, {
                          type: `button`,
                          className: `danger`,
                          onClick: te2,
                          children: `Unlink workbook`
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        }),
        !r2 && (0, j.jsx)(`p`, {
          children: a2 ? `Choose your existing master workbook to replace its contents with the current register and keep updating that file.` : `To keep one local copy, save the download to the same folder and choose Replace if your device offers it.`
        }),
        (0, j.jsx)(`span`, { role: `status`, children: l2 })
      ]
    }),
    afterSave: S2,
    editAccess: ee2,
    indicator: E2,
    loaded: m2 && !s2,
    busy: s2 || exporting
  };
}
var H = () => new Intl.DateTimeFormat(`en-CA`, {
  timeZone: `Asia/Kolkata`,
  year: `numeric`,
  month: `2-digit`,
  day: `2-digit`
}).format(/* @__PURE__ */ new Date()), U = (e2) => (/* @__PURE__ */ new Date(e2 + `T12:00:00`)).toLocaleDateString(`en-GB`, {
  day: `numeric`,
  month: `short`,
  year: `numeric`
}), _e = [`Daily entry`, `Monthly analysis`, `Register`, `History`, `Settings`];
function ve({ label: e2, required: t2 }) {
  return (0, j.jsxs)(`span`, {
    children: [
      e2,
      t2 ? (0, j.jsx)(`span`, {
        className: `requiredMark`,
        "aria-hidden": `true`,
        children: ` *`
      }) : null
    ]
  });
}
function ye({
  label: e2,
  name: t2,
  options: n2,
  hint: r2,
  value: i2 = ``,
  required: a2 = true
}) {
  return (0, j.jsxs)(`label`, {
    children: [
      (0, j.jsx)(ve, { label: e2, required: a2 }),
      (0, j.jsxs)(`select`, {
        name: t2,
        required: a2,
        defaultValue: i2,
        children: [
          (0, j.jsx)(`option`, { disabled: a2, value: ``, children: r2 }),
          Array.from(/* @__PURE__ */ new Set([...n2, ...i2 ? [i2] : []])).map(
            (e3) => (0, j.jsx)(`option`, { children: e3 }, e3)
          )
        ]
      })
    ]
  });
}
function loadDisplay(value) {
  return value?.replace(/^(\d{2,5}:\d{2}):00$/, "$1") ?? "";
}
function loadStorage(value) {
  return /^\d{2,5}:\d{2}$/.test(value) ? value + ":00" : value;
}
function W(e2, minutesOnly) {
  let t2 = e2.value, n2 = e2.selectionStart ?? t2.length, r2 = t2.replace(/\D/g, ``).slice(0, minutesOnly ? 7 : 9), i2 = Math.max(2, r2.length - (minutesOnly ? 2 : 4)), a2 = [r2.slice(0, i2), r2.slice(i2, i2 + 2), r2.slice(i2 + 2)].filter(Boolean).join(`:`);
  if (a2 === t2) return;
  let o2 = t2.slice(0, n2).replace(/\D/g, ``).length, s2 = 0, c2 = 0;
  for (; s2 < a2.length && c2 < o2; ) a2[s2] !== `:` && c2++, s2++;
  e2.value = a2, e2.setSelectionRange(s2, s2);
}
function be({ label: e2, name: t2, value: n2, required: r2 = true }) {
  const minutesOnly = t2.endsWith("Time") && (!n2 || loadDisplay(n2) !== n2 || n2.split(":").length === 2);
  return (0, j.jsxs)(`label`, {
    children: [
      (0, j.jsx)(ve, { label: e2, required: r2 }),
      (0, j.jsxs)(`span`, {
        className: `inputIcon`,
        children: [
          (0, j.jsx)(`input`, {
            name: t2,
            defaultValue: minutesOnly ? loadDisplay(n2) : n2,
            inputMode: `numeric`,
            onInput: (e3) => W(e3.currentTarget, minutesOnly),
            required: r2,
            placeholder: minutesOnly ? "00:00" : `00:00:00`,
            pattern: minutesOnly ? "[0-9]{2,5}:[0-5][0-9]" : `[0-9]{2,5}:[0-5][0-9]:[0-5][0-9]`,
            title: minutesOnly ? "Enter hours and minutes, for example 10:30" : `Enter hours, minutes and seconds, for example 01:30:00`
          }),
          (0, j.jsx)(S, { size: 16 })
        ]
      })
    ]
  });
}
function xe({ rows: e2, onEdit: t2, onDelete: n2, busy: r2 }) {
  return e2.length ? (0, j.jsx)(`div`, {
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
                `Min duration`
              ].map((e3) => (0, j.jsx)(`th`, { children: e3 }, e3))
            ]
          })
        }),
        (0, j.jsx)(`tbody`, {
          children: e2.map(
            (e3) => (0, j.jsxs)(
              `tr`,
              {
                children: [
                  (0, j.jsxs)(`td`, {
                    children: [
                      (0, j.jsx)(`button`, {
                        className: `editRow`,
                        disabled: r2,
                        onClick: () => t2(e3),
                        "aria-label": `Edit ` + (e3.feeder || e3.load) + ` entry on ` + U(e3.date),
                        children: `Edit`
                      }),
                      ` `,
                      (0, j.jsx)(`button`, {
                        className: `deleteRow`,
                        disabled: r2,
                        "aria-label": `Delete ` + (e3.feeder || e3.load) + ` entry on ` + U(e3.date),
                        onClick: () => n2(e3),
                        children: `Delete`
                      })
                    ]
                  }),
                  [
                    U(e3.date),
                    e3.feeder,
                    e3.event,
                    e3.duration,
                    e3.load,
                    e3.max,
                    loadDisplay(e3.maxTime),
                    e3.min,
                    loadDisplay(e3.minTime)
                  ].map(
                    (e4, t3) => (0, j.jsx)(
                      `td`,
                      { children: e4 === null || e4 === `` ? `\u2014` : e4 },
                      t3
                    )
                  )
                ]
              },
              e3.id
            )
          )
        })
      ]
    })
  }) : (0, j.jsx)(`p`, {
    className: `empty`,
    children: `No entries for this period.`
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
                children: (0, j.jsx)(O, { fill: `currentColor`, size: 24 })
              }),
              `Gridlog`
            ]
          })
        })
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
                  `STATION LOGBOOK`
                ]
              }),
              (0, j.jsx)(`h1`, {
                role: `status`,
                children: `Loading your workspace\u2026`
              })
            ]
          }),
          (0, j.jsx)(`div`, {
            className: `layout`,
            "aria-hidden": `true`,
            children: [4, 2].map(
              (e2) => (0, j.jsxs)(
                `div`,
                {
                  className: `card loadingCard`,
                  children: [
                    (0, j.jsxs)(`div`, {
                      className: `cardhead`,
                      children: [(0, j.jsx)(`i`, {}), (0, j.jsx)(`b`, {})]
                    }),
                    (0, j.jsx)(`div`, {
                      className: `fields`,
                      children: Array.from(
                        { length: e2 },
                        (e3, t2) => (0, j.jsxs)(
                          `div`,
                          {
                            className: `loadingField`,
                            children: [
                              (0, j.jsx)(`b`, {}),
                              (0, j.jsx)(`i`, {})
                            ]
                          },
                          t2
                        )
                      )
                    })
                  ]
                },
                e2
              )
            )
          })
        ]
      })
    ]
  });
}
function G() {
  let [e2, t2] = (0, u.useState)([]), [n2, r2] = (0, u.useState)(`pangidi`), [i2, a2] = (0, u.useState)(`Daily entry`), [o2, s2] = (0, u.useState)(false);
  async function c2() {
    let e3 = await fetch(`/api/stations`, { cache: `no-store` });
    if (!e3.ok) throw Error(`Could not load substations.`);
    let n3 = await e3.json();
    return t2(n3), s2(false), n3;
  }
  (0, u.useEffect)(() => {
    c2().then((e3) => {
      try {
        let t3 = localStorage.getItem(`gridlog-station`);
        e3.some((e4) => e4.id === t3) && r2(t3);
      } catch {
      }
    }).catch(() => s2(true));
  }, []);
  function l2(e3) {
    r2(e3);
    try {
      localStorage.setItem(`gridlog-station`, e3);
    } catch {
    }
  }
  function d2(e3) {
    t2(
      (t3) => t3.some((t4) => t4.id === e3.id) ? t3.map((t4) => t4.id === e3.id ? e3 : t4) : [...t3, e3]
    ), l2(e3.id);
  }
  let f2 = e2.find((e3) => e3.id === n2) ?? e2[0];
  return !f2 && !o2 ? (0, j.jsx)(Se, {}) : f2 ? (0, j.jsx)(
    K,
    {
      station: f2,
      stations: e2,
      tab: i2,
      setTab: a2,
      choose: l2,
      update: d2,
      reload: async () => {
        await c2();
      }
    },
    f2.id
  ) : (0, j.jsxs)(`main`, {
    children: [
      (0, j.jsx)(`p`, {
        className: `notice`,
        children: `Could not load substations.`
      }),
      o2 && (0, j.jsx)(`button`, {
        className: `secondary`,
        onClick: () => {
          s2(false), c2().catch(() => s2(true));
        },
        children: `Retry`
      })
    ]
  });
}
function K({
  station: e2,
  stations: t2,
  tab: n2,
  setTab: r2,
  choose: i2,
  update: a2,
  reload: o2
}) {
  let { feeder: s2, event: c2, load: l2 } = e2.options, d2 = (t3) => e2.required.includes(t3) && !(P2 && (loadOnly && ["feeder", "event", "duration"].includes(t3) || interruptionOnly && ["load", "max", "min", "maxTime", "minTime"].includes(t3))), [f2, p2] = (0, u.useState)(``), [m2, y2] = (0, u.useState)(``), [b2, x2] = (0, u.useState)(false), [w2, D2] = (0, u.useState)(``), [k2, oe2] = (0, u.useState)(``), [A2, le2] = (0, u.useState)(``), [M2, de2] = (0, u.useState)(``), N2 = ge(e2), [P2, F2] = (0, u.useState)(null), [I2, L2] = (0, u.useState)(``), [R2, z2] = (0, u.useState)(null);
  async function me2(t3) {
    z2(null), x2(true), D2(``);
    let n3 = N2.editAccess();
    try {
      let r3 = await fetch(`/api/entries?station=` + e2.id, {
        method: `DELETE`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify(t3)
      });
      if (r3.status === 409) {
        D2(`This entry changed. Review the latest version before deleting.`), J();
        return;
      }
      if (!r3.ok) throw Error();
      D2(`Entry deleted.`), q(1), J(), await N2.afterSave(n3);
    } catch {
      D2(
        `Deletion could not be confirmed. Refresh the register before retrying.`
      );
    } finally {
      x2(false);
    }
  }
  let B2 = P2 ? I2 : f2;
  const loadOnly = P2 && !P2.feeder && !P2.event && !P2.duration;
  const interruptionOnly = P2 && !P2.load && P2.max === null && P2.min === null && !P2.maxTime && !P2.minTime;
  function he2(e3) {
    F2(e3), L2(e3.date), D2(``), window.scrollTo(0, 0);
  }
  function V2() {
    F2(null), D2(``), J();
  }
  let W2 = new URLSearchParams({ month: m2, station: e2.id });
  k2 && W2.set(`feeder`, k2), A2 && W2.set(`event`, A2), M2 && W2.set(`load`, M2);
  let Se2 = !!(k2 || A2 || M2), G2 = (0, u.useRef)({ body: ``, id: `` }), [registerPage, q] = (0, u.useState)(1), [we, Te] = (0, u.useState)(0), J = () => Te((e3) => e3 + 1), Ee = n2 === `Register` ? `view=register&page=` + registerPage : n2 === `Daily entry` ? `view=day&date=` + (f2 || H()) : `view=month&month=` + m2, Y = `/api/views?station=` + e2.id + `&` + Ee.replace(/&before=$/, ``), [X, De] = (0, u.useState)(), Z = X?.url === Y ? X.data : void 0, Oe = X?.url === Y && X.error ? `Could not load this view.` : ``, Q = !!Z, ke = Z?.rows ?? [];
  (0, u.useEffect)(() => {
    let e3 = H();
    p2(e3), y2(e3.slice(0, 7));
  }, []), (0, u.useEffect)(() => {
    if (!m2 || n2 === `Settings` || n2 === `History`) return;
    let e3 = new AbortController();
    return fetch(Y, { cache: `no-store`, signal: e3.signal }).then(async (t3) => {
      if (!t3.ok) throw Error();
      let n3 = await t3.json();
      e3.signal.aborted || De({ url: Y, data: n3 });
    }).catch(() => {
      e3.signal.aborted || De({ url: Y, error: true });
    }), () => e3.abort();
  }, [Y, we, m2, n2]);
  let $ = (0, u.useMemo)(() => ce(Z?.buckets ?? [], k2, A2, M2), [Z, k2, A2, M2]);
  async function Ae(t3) {
    if (t3.preventDefault(), b2) return;
    let n3 = t3.currentTarget, r3 = {
      feeder: "",
      event: "",
      duration: "",
      load: "",
      max: "",
      min: "",
      maxTime: "",
      minTime: "",
      ...Object.fromEntries(new FormData(n3))
    };
    if (r3.max !== `` && r3.min !== `` && +r3.max < +r3.min) {
      D2(`Maximum must be greater than or equal to minimum.`);
      return;
    }
    let i3 = P2 ? N2.editAccess() : void 0, a3 = {
      ...r3,
      maxTime: loadStorage(r3.maxTime),
      minTime: loadStorage(r3.minTime),
      date: B2 || H(),
      max: r3.max === `` ? null : Number(r3.max),
      min: r3.min === `` ? null : Number(r3.min)
    }, s3 = JSON.stringify(a3);
    G2.current.body !== s3 && (G2.current = { body: s3, id: crypto.randomUUID() }), x2(true), D2(``);
    try {
      let t4 = await fetch(`/api/entries?station=` + e2.id, {
        method: P2 ? `PATCH` : `POST`,
        headers: { "Content-Type": `application/json` },
        body: JSON.stringify(
          P2 ? { original: P2, entry: { ...a3, id: P2.id } } : { ...a3, id: G2.current.id }
        )
      });
      if (t4.status === 422) {
        D2(await t4.text()), await o2();
        return;
      }
      if (t4.status === 409) {
        D2(await t4.text()), J();
        return;
      }
      if (!t4.ok) throw Error();
      G2.current = { body: ``, id: `` }, n3.reset();
      let r4 = P2 ? `Entry updated.` : `Entry saved to the register.`;
      D2(r4), q(1), J(), F2(null);
      let s4 = await N2.afterSave(i3);
      P2 || D2(r4 + s4);
    } catch {
      D2(`Save could not be confirmed. Retry with the same values.`);
    } finally {
      x2(false);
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
                  children: (0, j.jsx)(O, { fill: `currentColor`, size: 24 })
                }),
                `Gridlog`
              ]
            }),
            (0, j.jsx)(`nav`, {
              children: _e.map((e3, t3) => {
                let i3 = [E, v, g, ne, ie][t3];
                return (0, j.jsxs)(
                  `button`,
                  {
                    "aria-current": n2 === e3 ? `page` : void 0,
                    className: n2 === e3 ? `active` : ``,
                    disabled: b2,
                    onClick: () => {
                      F2(null), D2(``), r2(e3);
                    },
                    children: [(0, j.jsx)(i3, { size: 17 }), e3]
                  },
                  e3
                );
              })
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
                      "aria-hidden": `true`
                    })
                  })
                }),
                t2.length > 1 ? (0, j.jsxs)(`label`, {
                  className: `station stationSwitch`,
                  children: [
                    (0, j.jsx)(te, { size: 15 }),
                    (0, j.jsx)(`select`, {
                      "aria-label": `Active substation`,
                      disabled: b2 || N2.busy,
                      value: e2.id,
                      onChange: (e3) => i2(e3.target.value),
                      children: t2.map(
                        (e3) => (0, j.jsx)(
                          `option`,
                          { value: e3.id, children: e3.name },
                          e3.id
                        )
                      )
                    })
                  ]
                }) : (0, j.jsxs)(`span`, {
                  className: `station`,
                  children: [(0, j.jsx)(te, { size: 15 }), e2.name]
                })
              ]
            })
          ]
        })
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
                    ` STATION WORKSPACE`
                  ]
                }),
                (0, j.jsx)(`h1`, { children: e2.name }),
                (0, j.jsx)(`p`, { children: `Daily operations & reporting` })
              ]
            })
          }),
          Oe && (0, j.jsxs)(`div`, {
            role: `alert`,
            className: `notice`,
            children: [
              Oe,
              ` `,
              (0, j.jsx)(`button`, { onClick: J, children: `Retry` })
            ]
          }),
          n2 === `Settings` ? (0, j.jsx)(se, {
            station: e2,
            update: a2,
            busy: b2,
            setBusy: x2,
            reload: o2
          }) : n2 === `History` ? (0, j.jsx)(`section`, {
            className: `card reports`,
            children: (0, j.jsx)(fe, { revision: we, station: e2.id })
          }) : n2 === `Daily entry` || P2 ? (0, j.jsxs)(`div`, {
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
                        children: (0, j.jsx)(E, {})
                      }),
                      (0, j.jsxs)(`div`, {
                        children: [
                          (0, j.jsx)(`h2`, {
                            children: P2 ? `Edit register entry` : `Daily entry`
                          }),
                          (0, j.jsx)(`p`, {
                            children: P2 ? `Update the readings for this entry.` : `Record feeder interruptions and load readings.`
                          })
                        ]
                      })
                    ]
                  }),
                  !P2 ? j.jsx(DailyEntry, {
                    station: e2,
                    date: B2,
                    setDate: p2,
                    busy: b2,
                    setBusy: x2,
                    sync: N2,
                    refresh: () => {
                      q(1);
                      J();
                    },
                    reload: o2
                  }) : (0, j.jsxs)(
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
                                  required: d2(`date`),
                                  label: `Entry date`,
                                  emptyLabel: `Use today`,
                                  allowAllDates: !d2(`date`),
                                  value: B2,
                                  onChange: P2 ? L2 : p2
                                }),
                                (0, j.jsxs)(`dl`, {
                                  className: `stationName`,
                                  children: [
                                    (0, j.jsx)(`dt`, {
                                      children: `Substation name`
                                    }),
                                    (0, j.jsx)(`dd`, {
                                      children: e2.name
                                    })
                                  ]
                                })
                              ]
                            }),
                            !loadOnly && (0, j.jsx)(ye, {
                              label: `Feeder name`,
                              name: `feeder`,
                              required: d2(`feeder`),
                              value: P2?.feeder,
                              options: s2,
                              hint: `Select feeder`
                            }),
                            !loadOnly && (0, j.jsxs)(`div`, {
                              className: `pair`,
                              children: [
                                (0, j.jsx)(ye, {
                                  label: `Interruption`,
                                  name: `event`,
                                  required: d2(`event`),
                                  value: P2?.event,
                                  options: c2,
                                  hint: `Select interruption`
                                }),
                                (0, j.jsx)(be, {
                                  label: `Duration`,
                                  name: `duration`,
                                  required: d2(`duration`),
                                  value: P2?.duration
                                })
                              ]
                            })
                          ]
                        }),
                        !interruptionOnly && (0, j.jsxs)(`div`, {
                          className: `fields load`,
                          children: [
                            (0, j.jsxs)(`h3`, {
                              children: [
                                (0, j.jsx)(h, { size: 18 }),
                                `Load readings`
                              ]
                            }),
                            (0, j.jsx)(ye, {
                              label: `Load type`,
                              name: `load`,
                              required: Boolean(P2?.load),
                              value: P2?.load,
                              options: l2,
                              hint: `Select load type`
                            }),
                            [`max`, `min`].map(
                              (e3, t3) => (0, j.jsxs)(
                                `div`,
                                {
                                  className: `pair`,
                                  children: [
                                    (0, j.jsxs)(`label`, {
                                      children: [
                                        (0, j.jsx)(ve, {
                                          label: t3 ? `Minimum value` : `Maximum value`,
                                          required: d2(
                                            t3 ? `min` : `max`
                                          )
                                        }),
                                        (0, j.jsx)(`input`, {
                                          name: e3,
                                          defaultValue: (t3 ? P2?.min : P2?.max) ?? ``,
                                          type: `number`,
                                          step: `any`,
                                          required: d2(
                                            t3 ? `min` : `max`
                                          ),
                                          placeholder: `Enter value`
                                        })
                                      ]
                                    }),
                                    (0, j.jsx)(be, {
                                      label: t3 ? `Min duration` : `Max duration`,
                                      name: e3 + `Time`,
                                      required: d2(
                                        t3 ? `minTime` : `maxTime`
                                      ),
                                      value: t3 ? P2?.minTime : P2?.maxTime
                                    })
                                  ]
                                },
                                e3
                              )
                            )
                          ]
                        }),
                        (0, j.jsxs)(`div`, {
                          className: `actions syncActions`,
                          children: [
                            N2.indicator,
                            (0, j.jsxs)(`div`, {
                              className: `entryButtons`,
                              children: [
                                P2 && (0, j.jsx)(`button`, {
                                  type: `button`,
                                  className: `secondary`,
                                  disabled: b2,
                                  onClick: V2,
                                  children: `Cancel`
                                }),
                                (0, j.jsxs)(`button`, {
                                  disabled: b2 || !B2 && d2(`date`) || !N2.loaded,
                                  className: `primary`,
                                  children: [
                                    (0, j.jsx)(re, { size: 17 }),
                                    b2 ? `Saving\u2026` : P2 ? `Save changes` : `Submit entry`
                                  ]
                                })
                              ]
                            }),
                            w2 && (0, j.jsx)(`span`, {
                              className: `entryMessage`,
                              role: `status`,
                              children: w2
                            })
                          ]
                        })
                      ]
                    },
                    P2?.id ?? `new`
                  )
                ]
              }),
              !P2 && (0, j.jsxs)(`aside`, {
                children: [
                  (0, j.jsxs)(`section`, {
                    className: `card side`,
                    children: [
                      (0, j.jsxs)(`div`, {
                        className: `sidehead`,
                        children: [
                          (0, j.jsx)(`span`, {
                            className: `tile aqua`,
                            children: (0, j.jsx)(h, {})
                          }),
                          (0, j.jsx)(`h2`, {
                            children: `Daily overview`
                          })
                        ]
                      }),
                      (0, j.jsxs)(`p`, {
                        className: `subdate`,
                        children: [
                          (0, j.jsx)(_, { size: 15 }),
                          U(f2 || H())
                        ]
                      }),
                      (0, j.jsxs)(`div`, {
                        className: `metrics`,
                        children: [
                          (0, j.jsxs)(`div`, {
                            children: [
                              (0, j.jsx)(`strong`, {
                                children: Q ? Z?.count : `\u2014`
                              }),
                              (0, j.jsx)(`small`, {
                                children: `Entries logged`
                              })
                            ]
                          }),
                          (0, j.jsxs)(`div`, {
                            children: [
                              (0, j.jsx)(`strong`, {
                                children: Q ? Z?.feeders : `\u2014`
                              }),
                              (0, j.jsx)(`small`, {
                                children: `Feeders logged`
                              })
                            ]
                          })
                        ]
                      }),
                      (0, j.jsxs)(`div`, {
                        className: `total`,
                        children: [
                          (0, j.jsx)(S, { size: 18 }),
                          (0, j.jsx)(`span`, {
                            children: `Total interruption`
                          }),
                          (0, j.jsx)(`b`, {
                            children: Q ? ae(Z?.total ?? 0) : `\u2014`
                          })
                        ]
                      })
                    ]
                  }),
                  (0, j.jsxs)(`section`, {
                    className: `card side`,
                    children: [
                      (0, j.jsxs)(`div`, {
                        className: `sidehead`,
                        children: [
                          (0, j.jsx)(`span`, {
                            className: `tile gold`,
                            children: (0, j.jsx)(g, {})
                          }),
                          (0, j.jsx)(`h2`, {
                            children: `Recent entries`
                          })
                        ]
                      }),
                      ke.length ? ke.map(
                        (e3) => (0, j.jsxs)(
                          `div`,
                          {
                            className: `recent`,
                            children: [
                              (0, j.jsx)(`b`, {
                                children: e3.feeder || e3.load
                              }),
                              (0, j.jsxs)(`span`, {
                                children: [
                                  e3.event || e3.duration ? [e3.event, e3.duration].filter(Boolean).join(" \xB7 ") : "Max " + (e3.max ?? "\u2014") + " \xB7 Min " + (e3.min ?? "\u2014")
                                ]
                              }),
                              (0, j.jsx)(`small`, {
                                children: U(e3.date)
                              })
                            ]
                          },
                          e3.id
                        )
                      ) : (0, j.jsxs)(`div`, {
                        className: `blank`,
                        children: [
                          (0, j.jsx)(ee, { size: 29 }),
                          (0, j.jsx)(`b`, {
                            children: Q ? `No entries yet` : `Loading register\u2026`
                          }),
                          (0, j.jsx)(`p`, {
                            children: `Your saved entries appear here.`
                          })
                        ]
                      }),
                      (0, j.jsx)(`button`, {
                        className: `link`,
                        onClick: () => r2(`Register`),
                        children: `View register`
                      })
                    ]
                  })
                ]
              })
            ]
          }) : (0, j.jsxs)(`section`, {
            className: `card reports`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `cardhead`,
                children: [
                  (0, j.jsx)(`span`, {
                    className: `tile`,
                    children: n2 === `Register` ? (0, j.jsx)(g, {}) : (0, j.jsx)(v, {})
                  }),
                  (0, j.jsxs)(`div`, {
                    children: [
                      (0, j.jsx)(`h2`, {
                        children: n2 === `Register` ? `Station register` : `Monthly analysis`
                      }),
                      (0, j.jsx)(`p`, {
                        children: n2 === `Register` ? `All saved entries, organized by date.` : `Interruption totals and load extremes for the selected month.`
                      })
                    ]
                  })
                ]
              }),
              (0, j.jsx)(`div`, {
                className: `reportbody`,
                children: n2 === `Register` ? (0, j.jsxs)(j.Fragment, {
                  children: [
                    N2.controls,
                    R2 && (0, j.jsx)(pe, {
                      row: R2,
                      onCancel: () => z2(null),
                      onConfirm: () => me2(R2)
                    }),
                    w2 && (0, j.jsx)(`p`, {
                      role: `status`,
                      children: w2
                    }),
                    Q ? (0, j.jsx)(xe, {
                      rows: ke,
                      onEdit: he2,
                      onDelete: z2,
                      busy: b2 || !N2.loaded
                    }) : (0, j.jsx)(`p`, {
                      role: `status`,
                      children: `Loading entries\u2026`
                    }),
                    Z?.pages && /* @__PURE__ */ u.createElement(
                      RegisterPages,
                      {
                        page: Z.page,
                        pages: Z.pages,
                        go: q
                      }
                    )
                  ]
                }) : (0, j.jsxs)(j.Fragment, {
                  children: [
                    (0, j.jsxs)(`div`, {
                      className: `filters`,
                      children: [
                        (0, j.jsx)(ue, {
                          label: `Report month`,
                          value: m2,
                          onChange: y2,
                          monthOnly: true
                        }),
                        (0, j.jsxs)(`label`, {
                          children: [
                            `Feeder filter`,
                            (0, j.jsxs)(`select`, {
                              value: k2,
                              onChange: (e3) => oe2(e3.target.value),
                              children: [
                                (0, j.jsx)(`option`, {
                                  value: ``,
                                  children: `All feeders`
                                }),
                                Array.from(
                                  /* @__PURE__ */ new Set([
                                    ...s2,
                                    ...(Z?.buckets ?? []).map((e3) => e3.feeder).filter(Boolean)
                                  ])
                                ).map(
                                  (e3) => (0, j.jsx)(
                                    `option`,
                                    { children: e3 },
                                    e3
                                  )
                                )
                              ]
                            })
                          ]
                        }),
                        (0, j.jsxs)(`label`, {
                          children: [
                            `Interruption filter`,
                            (0, j.jsxs)(`select`, {
                              value: A2,
                              onChange: (e3) => le2(e3.target.value),
                              children: [
                                (0, j.jsx)(`option`, {
                                  value: ``,
                                  children: `All interruptions`
                                }),
                                Array.from(
                                  /* @__PURE__ */ new Set([
                                    ...c2,
                                    ...(Z?.buckets ?? []).map((e3) => e3.event).filter(Boolean)
                                  ])
                                ).map(
                                  (e3) => (0, j.jsx)(
                                    `option`,
                                    { children: e3 },
                                    e3
                                  )
                                )
                              ]
                            })
                          ]
                        }),
                        (0, j.jsxs)(`label`, {
                          children: [
                            `Load filter`,
                            (0, j.jsxs)(`select`, {
                              value: M2,
                              onChange: (e3) => de2(e3.target.value),
                              children: [
                                (0, j.jsx)(`option`, {
                                  value: ``,
                                  children: `All loads`
                                }),
                                Array.from(
                                  /* @__PURE__ */ new Set([
                                    ...l2,
                                    ...(Z?.buckets ?? []).map((e3) => e3.load).filter(Boolean)
                                  ])
                                ).map(
                                  (e3) => (0, j.jsx)(
                                    `option`,
                                    { children: e3 },
                                    e3
                                  )
                                )
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    m2 && (0, j.jsxs)(`div`, {
                      className: `fileButtons`,
                      children: [
                        Se2 && (0, j.jsxs)(`a`, {
                          className: `primary`,
                          href: `/api/workbook?` + W2,
                          children: [
                            (0, j.jsx)(C, { size: 17 }),
                            `Filtered report Excel`
                          ]
                        }),
                        (0, j.jsxs)(`a`, {
                          className: Se2 ? `secondary` : `primary`,
                          href: `/api/workbook?station=` + e2.id + `&month=` + m2,
                          children: [
                            (0, j.jsx)(C, { size: 17 }),
                            `Full month Excel`
                          ]
                        })
                      ]
                    }),
                    Q ? /* @__PURE__ */ u.createElement(MonthlyReport, { report: $, station: e2, month: m2, feeder: k2, event: A2, load: M2 }) : /* @__PURE__ */ u.createElement("p", { role: "status" }, "Loading monthly report\u2026")
                  ]
                })
              })
            ]
          }),
          (0, j.jsxs)(`footer`, {
            children: [
              (0, j.jsx)(O, { size: 15 }),
              ` Gridlog `,
              (0, j.jsx)(`span`, { children: `Station logbook` })
            ]
          })
        ]
      })
    ]
  });
}
export { G as default };
function MonthlyReport({ report, station, month, feeder, event, load }) {
  const [view, choose] = u.useState("All");
  const { groups, extremes } = report;
  const configured = load ? [load] : feeder || event ? [] : station.options.load;
  const recorded = new Set(extremes.map((reading) => reading.load));
  const missing = configured.filter((name) => !recorded.has(name)).map((name) => ({ load: name }));
  if (!groups.length && !extremes.length && !missing.length) return /* @__PURE__ */ u.createElement("p", { className: "empty" }, "No readings for this selection.");
  const unique = (values) => Array.from(new Set(values));
  const names = unique([...feeder ? [feeder] : station.options.feeder, ...groups.map((group) => group.feeder)]);
  const events = unique([...event ? [event] : station.options.event, ...groups.map((group) => group.event)]);
  const normalize = (name) => name.toLowerCase().replace(/[\s-]+/g, "");
  const rows = names.map((name) => ({ name, cells: /* @__PURE__ */ new Map() }));
  const byName = new Map(rows.map((row) => [row.name, row]));
  for (const group of groups) byName.get(group.feeder).cells.set(group.event, group);
  for (const reading of [...extremes, ...missing]) {
    const matches = rows.filter((row2) => normalize(row2.name) === normalize(reading.load));
    const row = byName.get(reading.load) ?? (matches.length === 1 ? matches[0] : null);
    if (row && !row.reading) row.reading = reading;
    else rows.push({ name: reading.load, cells: /* @__PURE__ */ new Map(), reading });
  }
  const showEvents = view !== "Load data" && events.length > 0;
  const showLoads = view !== "Interruptions" || !events.length;
  const visible = rows.filter((row) => showEvents && row.cells.size || showLoads && row.reading || showEvents && !event && !load && byName.has(row.name));
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  const duration = (seconds) => ae(seconds).replace(/:00$/, "");
  const dateLabel = (date) => (/* @__PURE__ */ new Date(date + "T12:00:00")).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  const headings = showEvents ? events : [];
  const sides = showLoads ? ["Maximum", "Minimum"] : [];
  return /* @__PURE__ */ u.createElement("section", { className: "monthlyGrid" }, /* @__PURE__ */ u.createElement("style", null, `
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
    `), /* @__PURE__ */ u.createElement("div", { className: "tools" }, /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("strong", null, station.name, " \xB7 ", (/* @__PURE__ */ new Date(month + "-01T12:00:00")).toLocaleDateString("en-GB", { month: "long", year: "numeric" })), /* @__PURE__ */ u.createElement("small", null, total, " ", total === 1 ? "occurrence" : "occurrences", " \xB7 ", duration(groups.reduce((sum, group) => sum + group.total, 0)), " total duration")), /* @__PURE__ */ u.createElement("div", { className: "switch", role: "group", "aria-label": "Report columns" }, ["All", "Interruptions", "Load data"].map((label) => /* @__PURE__ */ u.createElement("button", { key: label, type: "button", "aria-pressed": view === label, onClick: () => choose(label) }, label)))), visible.length ? /* @__PURE__ */ u.createElement("div", { className: "sheet", tabIndex: 0, role: "region", "aria-label": "Monthly analysis by feeder" }, /* @__PURE__ */ u.createElement("table", null, /* @__PURE__ */ u.createElement("thead", null, /* @__PURE__ */ u.createElement("tr", null, /* @__PURE__ */ u.createElement("th", { className: "name", rowSpan: 3, scope: "col" }, "Feeder / load"), showEvents && /* @__PURE__ */ u.createElement("th", { colSpan: events.length * 2 }, "Interruptions"), showLoads && /* @__PURE__ */ u.createElement("th", { className: "loads", colSpan: 6 }, "Load data")), /* @__PURE__ */ u.createElement("tr", null, headings.map((type) => /* @__PURE__ */ u.createElement("th", { className: "start", key: type, colSpan: 2 }, type)), sides.map((side) => /* @__PURE__ */ u.createElement("th", { className: "start reading", key: side, colSpan: 3 }, side))), /* @__PURE__ */ u.createElement("tr", null, headings.map((type) => /* @__PURE__ */ u.createElement(u.Fragment, { key: type }, /* @__PURE__ */ u.createElement("th", { className: "start" }, "Occurrences"), /* @__PURE__ */ u.createElement("th", null, "Duration"))), sides.map((side) => /* @__PURE__ */ u.createElement(u.Fragment, { key: side }, /* @__PURE__ */ u.createElement("th", { className: "start" }, "Load"), /* @__PURE__ */ u.createElement("th", null, "Time"), /* @__PURE__ */ u.createElement("th", null, "Date"))))), /* @__PURE__ */ u.createElement("tbody", null, visible.map((row, index) => /* @__PURE__ */ u.createElement("tr", { key: row.name + "-" + index }, /* @__PURE__ */ u.createElement("th", { scope: "row", className: "name" }, /* @__PURE__ */ u.createElement("span", null, index + 1), row.name || "Unassigned"), headings.map((type) => {
    const cell = row.cells.get(type);
    return /* @__PURE__ */ u.createElement(u.Fragment, { key: type }, /* @__PURE__ */ u.createElement("td", { className: cell ? "start" : "start dash" }, cell?.count ?? "\u2014"), /* @__PURE__ */ u.createElement("td", { className: cell ? "" : "dash" }, cell ? duration(cell.total) : "\u2014"));
  }), sides.map((side) => {
    const maximum = side === "Maximum", record = maximum ? row.reading?.high : row.reading?.low;
    const value = maximum ? record?.max : record?.min;
    return /* @__PURE__ */ u.createElement(u.Fragment, { key: side }, /* @__PURE__ */ u.createElement("td", { className: value == null ? "start dash" : "start value" }, value ?? "\u2014"), /* @__PURE__ */ u.createElement("td", null, value == null ? "\u2014" : loadDisplay(maximum ? record.maxTime : record.minTime) || "\u2014"), /* @__PURE__ */ u.createElement("td", null, value == null ? "\u2014" : dateLabel(record.date)));
  })))))) : /* @__PURE__ */ u.createElement("p", { className: "empty" }, "No ", view.toLowerCase(), " for this selection."), /* @__PURE__ */ u.createElement("p", { className: "hint" }, "Scroll across for more columns. Durations include seconds when needed. A dash means no reading."));
}
function DailyEntry({
  station,
  date,
  setDate,
  busy,
  setBusy,
  sync,
  refresh,
  reload
}) {
  const { feeder, event, load } = station.options;
  const required = (key) => station.required.includes(key);
  const [notice, message] = u.useState({});
  const retries = u.useRef({});
  const disabled = busy || !sync.loaded || !date && required("date");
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
      minTime: ""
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
        duration: values.duration
      });
    } else {
      for (const [index, type] of load.entries()) {
        const row = { ...base, load: type };
        for (const field of ["max", "min", "maxTime", "minTime"]) {
          const value = values[index + "-" + field];
          if (value !== "")
            row[field] = field.endsWith("Time") ? loadStorage(value) : Number(value);
        }
        if (row.max === null && row.min === null && !row.maxTime && !row.minTime)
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
        entries: rows.map((row) => ({ ...row, id: crypto.randomUUID() }))
      };
    const permission = sync.editAccess();
    setBusy(true);
    tell("Saving\u2026");
    try {
      const response = await fetch(
        "/api/entries?station=" + encodeURIComponent(station.id),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind,
            entries: retries.current[kind].entries
          })
        }
      );
      if (response.status === 422 || response.status === 409) {
        tell(await response.text());
        await reload().catch(() => {
        });
        return;
      }
      if (!response.ok || !(await response.json()).saved) throw Error();
      delete retries.current[kind];
      form.reset();
      refresh();
      const done = kind === "loads" ? "Load readings saved." : "Interruption saved.";
      tell(done);
      try {
        tell(done + (await sync.afterSave(permission) || ""));
      } catch {
        tell(done + " Check workbook sync.");
      }
    } catch {
      tell("Save could not be confirmed. Retry with the same values.");
    } finally {
      setBusy(false);
    }
  }
  const actions = (kind, label) => /* @__PURE__ */ u.createElement("div", { className: "actions syncActions" }, kind === "loads" && sync.indicator, /* @__PURE__ */ u.createElement("div", { className: "entryButtons" }, /* @__PURE__ */ u.createElement("button", { className: "primary", type: "submit", disabled }, /* @__PURE__ */ u.createElement(Save, { size: 17 }), label)), notice.kind === kind && /* @__PURE__ */ u.createElement("span", { role: "status", className: "entryMessage" }, notice.text));
  const Picker = ye, Duration = be, DateField = ue, Label = ve, Bolt = h, Save = re;
  return /* @__PURE__ */ u.createElement("div", null, /* @__PURE__ */ u.createElement("div", { className: "fields", style: { paddingBottom: 0 } }, /* @__PURE__ */ u.createElement("div", { className: "pair" }, /* @__PURE__ */ u.createElement(
    DateField,
    {
      required: required("date"),
      label: "Entry date",
      emptyLabel: "Use today",
      allowAllDates: !required("date"),
      value: date,
      onChange: (value) => {
        if (!busy) setDate(value);
      }
    }
  ), /* @__PURE__ */ u.createElement("dl", { className: "stationName" }, /* @__PURE__ */ u.createElement("dt", null, "Substation name"), /* @__PURE__ */ u.createElement("dd", null, station.name)))), /* @__PURE__ */ u.createElement("form", { onSubmit: (ev) => submit(ev, "interruption") }, /* @__PURE__ */ u.createElement(
    "fieldset",
    {
      disabled: busy,
      className: "fields",
      style: { border: 0, margin: 0, minWidth: 0 }
    },
    /* @__PURE__ */ u.createElement(
      Picker,
      {
        label: "Feeder name",
        name: "feeder",
        options: feeder,
        hint: "Select feeder",
        required: required("feeder")
      }
    ),
    /* @__PURE__ */ u.createElement("div", { className: "pair" }, /* @__PURE__ */ u.createElement(
      Picker,
      {
        label: "Interruption",
        name: "event",
        options: event,
        hint: "Select interruption",
        required: required("event")
      }
    ), /* @__PURE__ */ u.createElement(
      Duration,
      {
        label: "Duration",
        name: "duration",
        required: required("duration")
      }
    ))
  ), actions("interruption", "Submit interruption")), /* @__PURE__ */ u.createElement("form", { onSubmit: (ev) => submit(ev, "loads") }, /* @__PURE__ */ u.createElement("div", { className: "fields load" }, /* @__PURE__ */ u.createElement("h3", null, /* @__PURE__ */ u.createElement(Bolt, { size: 18 }), "Load readings"), !load.length && /* @__PURE__ */ u.createElement("p", null, "Add a load type in Settings to enter readings."), load.map((type, index) => /* @__PURE__ */ u.createElement(
    "fieldset",
    {
      key: type,
      disabled: busy,
      style: {
        minWidth: 0,
        margin: 0,
        padding: "12px 0 0",
        border: 0,
        borderTop: "1px solid #e3eaf0",
        display: "grid",
        gap: 13
      }
    },
    /* @__PURE__ */ u.createElement(
      "legend",
      {
        style: {
          fontWeight: 650,
          fontSize: 15,
          color: "#1a568e",
          paddingRight: 10,
          overflowWrap: "anywhere"
        }
      },
      type
    ),
    ["max", "min"].map((field) => /* @__PURE__ */ u.createElement("div", { key: field, className: "pair" }, /* @__PURE__ */ u.createElement("label", null, /* @__PURE__ */ u.createElement(
      Label,
      {
        label: field === "max" ? "Maximum value" : "Minimum value",
        required: required(field)
      }
    ), /* @__PURE__ */ u.createElement(
      "input",
      {
        type: "number",
        step: "any",
        name: index + "-" + field,
        required: required(field),
        placeholder: "Enter value"
      }
    )), /* @__PURE__ */ u.createElement(
      Duration,
      {
        label: field === "max" ? "Max duration" : "Min duration",
        name: index + "-" + field + "Time",
        required: required(field + "Time")
      }
    )))
  ))), load.length > 0 && actions("loads", "Submit load readings")));
}
function RegisterPages({ page, pages, go }) {
  const numbers = pages <= 5 ? Array.from({ length: pages }, (_2, i2) => i2 + 1) : page <= 2 ? [1, 2, ...page === 2 ? [3] : [], null, pages] : page >= pages - 1 ? [
    1,
    null,
    ...page === pages - 1 ? [pages - 2] : [],
    pages - 1,
    pages
  ] : [
    1,
    page === 3 ? 2 : null,
    page,
    page === pages - 2 ? pages - 1 : null,
    pages
  ];
  const arrow = (step, label) => /* @__PURE__ */ u.createElement(
    "button",
    {
      type: "button",
      "aria-label": label,
      disabled: page + step < 1 || page + step > pages,
      onClick: () => go(page + step)
    },
    /* @__PURE__ */ u.createElement(
      "svg",
      {
        width: "17",
        height: "17",
        viewBox: "0 0 20 20",
        "aria-hidden": "true",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      /* @__PURE__ */ u.createElement("path", { d: step < 0 ? "M12 5l-5 5 5 5" : "M8 5l5 5-5 5" })
    )
  );
  return /* @__PURE__ */ u.createElement(
    "div",
    {
      className: "pager registerPages",
      role: "navigation",
      "aria-label": `Register pages, page ${page} of ${pages}`
    },
    /* @__PURE__ */ u.createElement("style", null, `
      .pager.registerPages{justify-content:center;gap:4px;color:#36516f}
      .registerPages button{display:grid;place-items:center;min-width:0;width:38px;height:38px;border-radius:8px;padding:0;font-weight:600;font-variant-numeric:tabular-nums}
      .registerPages button:hover:enabled{background:#eef5ff;color:#185ac2}
      .registerPages button[aria-current=page],.registerPages button[aria-current=page]:hover{background:#236bd2;color:white;cursor:default}
      .registerPages span{width:22px;text-align:center;color:#697d95}
      @media(max-width:380px){.pager.registerPages{gap:1px}.registerPages button{width:34px}}
    `),
    arrow(-1, "Previous page"),
    numbers.map(
      (number, index) => number === null ? /* @__PURE__ */ u.createElement("span", { key: "gap" + index, "aria-hidden": "true" }, "\u2026") : /* @__PURE__ */ u.createElement(
        "button",
        {
          type: "button",
          key: number,
          "aria-label": `Page ${number}`,
          "aria-current": number === page ? "page" : void 0,
          onClick: () => go(number)
        },
        number
      )
    ),
    arrow(1, "Next page")
  );
}
