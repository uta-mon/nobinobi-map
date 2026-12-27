// @__NO_SIDE_EFFECTS__
function _o(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const n of t.split(",")) e[n] = 1;
  return (n) => n in e;
}
const fe = {}, In = [], xt = () => {
}, el = () => !1, Js = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), Ys = (t) => t.startsWith("onUpdate:"), Te = Object.assign, yo = (t, e) => {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}, zf = Object.prototype.hasOwnProperty, te = (t, e) => zf.call(t, e), K = Array.isArray, fn = (t) => Qn(t) === "[object Map]", Kn = (t) => Qn(t) === "[object Set]", va = (t) => Qn(t) === "[object Date]", Y = (t) => typeof t == "function", be = (t) => typeof t == "string", Rt = (t) => typeof t == "symbol", he = (t) => t !== null && typeof t == "object", tl = (t) => (he(t) || Y(t)) && Y(t.then) && Y(t.catch), nl = Object.prototype.toString, Qn = (t) => nl.call(t), Wf = (t) => Qn(t).slice(8, -1), rl = (t) => Qn(t) === "[object Object]", bo = (t) => be(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, fr = /* @__PURE__ */ _o(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Kf = 1e4, Xs = (t) => {
  let e = /* @__PURE__ */ Object.create(null), n = 0;
  return ((r) => {
    const s = e[r];
    return s !== void 0 ? s : (++n > Kf && (e = /* @__PURE__ */ Object.create(null), n = 1), e[r] = t(r));
  });
}, Gf = /-\w/g, ut = /* @__PURE__ */ Xs((t) => t.replace(Gf, (e) => e.slice(1).toUpperCase())), qf = /\B([A-Z])/g, Mn = /* @__PURE__ */ Xs(
  (t) => t.replace(qf, "-$1").toLowerCase()
), sl = /* @__PURE__ */ Xs((t) => t.charAt(0).toUpperCase() + t.slice(1)), pi = /* @__PURE__ */ Xs((t) => t ? `on${sl(t)}` : ""), At = (t, e) => !Object.is(t, e), os = (t, ...e) => {
  for (let n = 0; n < t.length; n++)
    t[n](...e);
}, il = (t, e, n, r = !1) => {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, vo = (t) => {
  const e = parseFloat(t);
  return isNaN(e) ? t : e;
};
let wa;
const Zs = () => wa || (wa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function wo(t) {
  if (K(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
      const r = t[n], s = be(r) ? Zf(r) : wo(r);
      if (s)
        for (const i in s)
          e[i] = s[i];
    }
    return e;
  } else if (be(t) || he(t))
    return t;
}
const Jf = /;(?![^(]*\))/g, Yf = /:([^]+)/, Xf = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Zf(t) {
  const e = {};
  return t.replace(Xf, (n) => n.startsWith("/*") ? "" : n).split(Jf).forEach((n) => {
    if (n) {
      const r = n.split(Yf);
      r.length > 1 && (e[r[0].trim()] = r[1].trim());
    }
  }), e;
}
function Qs(t) {
  let e = "";
  if (be(t))
    e = t;
  else if (K(t))
    for (let n = 0; n < t.length; n++) {
      const r = Qs(t[n]);
      r && (e += r + " ");
    }
  else if (he(t))
    for (const n in t)
      t[n] && (e += n + " ");
  return e.trim();
}
const Qf = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", eh = /* @__PURE__ */ _o(Qf);
function ol(t) {
  return !!t || t === "";
}
function th(t, e, n) {
  if (t.length !== e.length) return !1;
  let r = !0;
  for (let s = 0; r && s < t.length; s++)
    r = er(t[s], e[s], n);
  return r;
}
function Ia(t, e, n) {
  if (t.size !== e.size) return !1;
  const r = Array.from(e), s = new Uint8Array(r.length);
  for (const i of t) {
    let o = -1;
    for (let a = 0; a < r.length; a++)
      if (!s[a] && er(i, r[a], n)) {
        o = a;
        break;
      }
    if (o < 0) return !1;
    s[o] = 1;
  }
  return !0;
}
function nh(t, e, n) {
  let r = fn(t), s = fn(e);
  if (r || s || (r = Kn(t), s = Kn(e), r || s))
    return r && s ? Ia(t, e, n) : !1;
  const i = Object.keys(t).length, o = Object.keys(e).length;
  if (i !== o)
    return !1;
  for (const a in t) {
    const c = te(t, a), l = te(e, a);
    if (c && !l || !c && l || !er(t[a], e[a], n))
      return !1;
  }
  return Ta(t) === Ta(e);
}
function Ea(t, e, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, i] = n;
  if (s.has(t) || i.has(e))
    return s.get(t) === e && i.get(e) === t;
  s.set(t, e), i.set(e, t);
  const o = r(t, e, n);
  return s.delete(t), i.delete(e), o;
}
function er(t, e, n) {
  if (t === e) return !0;
  let r = va(t), s = va(e);
  return r || s ? r && s ? t.getTime() === e.getTime() : !1 : (r = Rt(t), s = Rt(e), r || s ? t === e : (r = K(t), s = K(e), r || s ? r && s ? Ea(t, e, n, th) : !1 : (r = he(t), s = he(e), r || s ? !r || !s ? !1 : Ea(t, e, n, nh) : String(t) === String(e))));
}
function al(t, e) {
  return t.findIndex((n) => er(n, e));
}
function Ta(t) {
  return Object.getPrototypeOf(t) === null && t[Symbol.toPrimitive] == null && typeof t.toString != "function" && typeof t.valueOf != "function" ? Qn(t) : String(t);
}
const cl = (t) => !!(t && t.__v_isRef === !0), ye = (t) => be(t) ? t : t == null ? "" : K(t) || he(t) && (t.toString === nl || !Y(t.toString)) ? cl(t) ? ye(t.value) : JSON.stringify(t, ll, 2) : String(t), ll = (t, e) => cl(e) ? ll(t, e.value) : fn(e) ? {
  [`Map(${e.size})`]: [...e.entries()].reduce(
    (n, [r, s], i) => (n[gi(r, i) + " =>"] = s, n),
    {}
  )
} : Kn(e) ? {
  [`Set(${e.size})`]: [...e.values()].map((n) => gi(n))
} : Rt(e) ? gi(e) : he(e) && !K(e) && !rl(e) ? String(e) : e, gi = (t, e = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Rt(t) ? `Symbol(${(n = t.description) != null ? n : e})` : t
  );
};
let Ie;
class ul {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e = !1) {
    this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Ie && (Ie.active ? (this.parent = Ie, this.index = (Ie.scopes || (Ie.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let e, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (e = 0, n = r.length; e < n; e++)
          r[e].pause();
      }
      for (e = 0, n = this.effects.length; e < n; e++)
        this.effects[e].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let e, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (e = 0, n = s.length; e < n; e++)
          s[e].resume();
      }
      const r = this.effects.slice();
      for (e = 0, n = r.length; e < n; e++)
        r[e].resume();
    }
  }
  run(e) {
    if (this._active) {
      const n = Ie;
      try {
        return Ie = this, e();
      } finally {
        Ie = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ie, Ie = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ie === this)
        Ie = this.prevScope;
      else {
        let e = Ie;
        for (; e; ) {
          if (e.prevScope === this) {
            e.prevScope = this.prevScope;
            break;
          }
          e = e.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(e) {
    if (this._active) {
      this._active = !1;
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, r = s.length; n < r; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !e) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function fl() {
  return Ie;
}
function rh(t, e = !1) {
  Ie && (Ie.active ? Ie.cleanups.push(t) : t());
}
let de;
const mi = /* @__PURE__ */ new WeakSet();
class hl {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ie && (Ie.active ? Ie.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, mi.has(this) && (mi.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || pl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Sa(this), gl(this);
    const e = de, n = ft;
    de = this, ft = !0;
    try {
      return this.fn();
    } finally {
      ml(this), de = e, ft = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep)
        To(e);
      this.deps = this.depsTail = void 0, Sa(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? mi.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Hi(this) && this.run();
  }
  get dirty() {
    return Hi(this);
  }
}
let dl = 0, hr, dr;
function pl(t, e = !1) {
  if (t.flags |= 8, e) {
    t.next = dr, dr = t;
    return;
  }
  t.next = hr, hr = t;
}
function Io() {
  dl++;
}
function Eo() {
  if (--dl > 0)
    return;
  if (dr) {
    let e = dr;
    for (dr = void 0; e; ) {
      const n = e.next;
      e.next = void 0, e.flags &= -9, e = n;
    }
  }
  let t;
  for (; hr; ) {
    let e = hr;
    for (hr = void 0; e; ) {
      const n = e.next;
      if (e.next = void 0, e.flags &= -9, e.flags & 1)
        try {
          e.trigger();
        } catch (r) {
          t || (t = r);
        }
      e = n;
    }
  }
  if (t) throw t;
}
function gl(t) {
  for (let e = t.deps; e; e = e.nextDep)
    e.version = -1, e.prevActiveLink = e.dep.activeLink, e.dep.activeLink = e;
}
function ml(t) {
  let e, n = t.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), To(r), sh(r)) : e = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  t.deps = e, t.depsTail = n;
}
function Hi(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (_l(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function _l(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === Ir) || (t.globalVersion = Ir, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !Hi(t))))
    return;
  t.flags |= 2;
  const e = t.dep, n = de, r = ft;
  de = t, ft = !0;
  try {
    gl(t);
    const s = t.fn(t._value);
    (e.version === 0 || At(s, t._value)) && (t.flags |= 128, t._value = s, e.version++);
  } catch (s) {
    throw e.version++, s;
  } finally {
    de = n, ft = r, ml(t), t.flags &= -3;
  }
}
function To(t, e = !1) {
  const { dep: n, prevSub: r, nextSub: s } = t;
  if (r && (r.nextSub = s, t.prevSub = void 0), s && (s.prevSub = r, t.nextSub = void 0), n.subs === t && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      To(i, !0);
  }
  !e && !--n.sc && n.map && n.map.delete(n.key);
}
function sh(t) {
  const { prevDep: e, nextDep: n } = t;
  e && (e.nextDep = n, t.prevDep = void 0), n && (n.prevDep = e, t.nextDep = void 0);
}
let ft = !0;
const yl = [];
function Ct() {
  yl.push(ft), ft = !1;
}
function kt() {
  const t = yl.pop();
  ft = t === void 0 ? !0 : t;
}
function Sa(t) {
  const { cleanup: e } = t;
  if (t.cleanup = void 0, e) {
    const n = de;
    de = void 0;
    try {
      e();
    } finally {
      de = n;
    }
  }
}
let Ir = 0;
class ih {
  constructor(e, n) {
    this.sub = e, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class So {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e) {
    this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(e) {
    if (!de || !ft || de === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== de)
      n = this.activeLink = new ih(de, this), de.deps ? (n.prevDep = de.depsTail, de.depsTail.nextDep = n, de.depsTail = n) : de.deps = de.depsTail = n, bl(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = de.depsTail, n.nextDep = void 0, de.depsTail.nextDep = n, de.depsTail = n, de.deps === n && (de.deps = r);
    }
    return n;
  }
  trigger(e) {
    this.version++, Ir++, this.notify(e);
  }
  notify(e) {
    Io();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Eo();
    }
  }
}
function bl(t) {
  if (t.dep.sc++, t.sub.flags & 4) {
    const e = t.dep.computed;
    if (e && !t.dep.subs) {
      e.flags |= 20;
      for (let r = e.deps; r; r = r.nextDep)
        bl(r);
    }
    const n = t.dep.subs;
    n !== t && (t.prevSub = n, n && (n.nextSub = t)), t.dep.subs = t;
  }
}
const Bi = /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ Symbol(
  ""
), zi = /* @__PURE__ */ Symbol(
  ""
), Gn = /* @__PURE__ */ Symbol(
  ""
);
function ke(t, e, n) {
  if (ft && de) {
    let r = Bi.get(t);
    r || Bi.set(t, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new So()), s.map = r, s.key = n), s.track();
  }
}
function zt(t, e, n, r, s, i) {
  const o = Bi.get(t);
  if (!o) {
    Ir++;
    return;
  }
  const a = (c) => {
    c && c.trigger();
  };
  if (Io(), e === "clear")
    o.forEach(a);
  else {
    const c = K(t), l = c && bo(n);
    if (c && n === "length") {
      const h = Number(r);
      o.forEach((g, w) => {
        (w === "length" || w === Gn || !Rt(w) && w >= h) && a(g);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), l && a(o.get(Gn)), e) {
        case "add":
          c ? l && a(o.get("length")) : (a(o.get(Sn)), fn(t) && a(o.get(zi)));
          break;
        case "delete":
          c || (a(o.get(Sn)), fn(t) && a(o.get(zi)));
          break;
        case "set":
          fn(t) && a(o.get(Sn));
          break;
      }
  }
  Eo();
}
function Ln(t) {
  const e = /* @__PURE__ */ ne(t);
  return e === t || (ke(e, "iterate", Gn), /* @__PURE__ */ rt(t)) ? e : /* @__PURE__ */ Dt(t) ? /* @__PURE__ */ hn(t) ? e.map((n) => Pn(dt(n))) : e.map(Pn) : e.map(dt);
}
function Ao(t) {
  return ke(t = /* @__PURE__ */ ne(t), "iterate", Gn), t;
}
const oh = (t) => Pn(dt(t));
function Ht(t) {
  return /* @__PURE__ */ Dt(t) ? /* @__PURE__ */ hn(t) ? oh : Pn : dt;
}
const ah = {
  __proto__: null,
  [Symbol.iterator]() {
    return _i(this, Symbol.iterator, Ht(this));
  },
  concat(...t) {
    return Ln(this).concat(
      ...t.map((e) => K(e) ? Ln(e) : e)
    );
  },
  entries() {
    const t = Ht(this);
    return _i(this, "entries", (e) => (e[1] = t(e[1]), e));
  },
  every(t, e) {
    return $t(this, "every", t, e, void 0, arguments);
  },
  filter(t, e) {
    return $t(
      this,
      "filter",
      t,
      e,
      (n) => n.map(Ht(this)),
      arguments
    );
  },
  find(t, e) {
    return $t(
      this,
      "find",
      t,
      e,
      // only the found item is wrapped, so read the flags only then
      (n) => Ht(this)(n),
      arguments
    );
  },
  findIndex(t, e) {
    return $t(this, "findIndex", t, e, void 0, arguments);
  },
  findLast(t, e) {
    return $t(
      this,
      "findLast",
      t,
      e,
      // only the found item is wrapped, so read the flags only then
      (n) => Ht(this)(n),
      arguments
    );
  },
  findLastIndex(t, e) {
    return $t(this, "findLastIndex", t, e, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(t, e) {
    return $t(this, "forEach", t, e, void 0, arguments);
  },
  includes(...t) {
    return yi(this, "includes", t);
  },
  indexOf(...t) {
    return yi(this, "indexOf", t);
  },
  join(t) {
    return Ln(this).join(t);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...t) {
    return yi(this, "lastIndexOf", t);
  },
  map(t, e) {
    return $t(this, "map", t, e, void 0, arguments);
  },
  pop() {
    return sr(this, "pop");
  },
  push(...t) {
    return sr(this, "push", t);
  },
  reduce(t, ...e) {
    return xa(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return xa(this, "reduceRight", t, e);
  },
  shift() {
    return sr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(t, e) {
    return $t(this, "some", t, e, void 0, arguments);
  },
  splice(...t) {
    return sr(this, "splice", t);
  },
  toReversed() {
    return Ln(this).toReversed();
  },
  toSorted(t) {
    return Ln(this).toSorted(t);
  },
  toSpliced(...t) {
    return Ln(this).toSpliced(...t);
  },
  unshift(...t) {
    return sr(this, "unshift", t);
  },
  values() {
    return _i(this, "values", Ht(this));
  }
};
function _i(t, e, n) {
  const r = Ao(t), s = r[e], i = s.call(r);
  if (r !== t && !/* @__PURE__ */ rt(t)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => Aa(i.next(), n), s !== vl[e] && Object.defineProperties(o, {
        return: {
          get() {
            const a = i.return;
            return typeof a == "function" ? a.bind(i) : a;
          }
        },
        throw: {
          get() {
            const a = i.throw;
            return typeof a == "function" ? a.bind(i) : a;
          }
        }
      }), o;
    }
    i._next = i.next, i.next = () => Aa(i._next(), n);
  }
  return i;
}
function Aa(t, e) {
  return t.done || (t.value = e(t.value)), t;
}
const vl = Array.prototype;
function $t(t, e, n, r, s, i) {
  const o = Ao(t), a = o !== t && !/* @__PURE__ */ rt(t), c = o[e];
  if (c !== vl[e]) {
    const g = c.apply(t, i);
    return a ? dt(g) : g;
  }
  let l = n;
  if (o !== t)
    if (a) {
      const g = Ht(t);
      l = function(w, x) {
        return n.call(this, g(w), x, t);
      };
    } else n.length > 2 && (l = function(g, w) {
      return n.call(this, g, w, t);
    });
  const h = c.call(o, l, r);
  return a && s ? s(h) : h;
}
function xa(t, e, n, r) {
  const s = Ao(t), i = s !== t && !/* @__PURE__ */ rt(t);
  let o = n, a = !1;
  if (s !== t)
    if (i) {
      const l = Ht(t);
      a = r.length === 0, o = function(h, g, w) {
        return a && (a = !1, h = l(h)), n.call(this, h, l(g), w, t);
      };
    } else n.length > 3 && (o = function(l, h, g) {
      return n.call(this, l, h, g, t);
    });
  const c = s[e](o, ...r);
  return a ? Ht(t)(c) : c;
}
function yi(t, e, n) {
  const r = /* @__PURE__ */ ne(t);
  ke(r, "iterate", Gn);
  const s = r[e](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Ro(n[0]) ? (n[0] = /* @__PURE__ */ ne(n[0]), r[e](...n)) : s;
}
function sr(t, e, n = []) {
  Ct(), Io();
  const r = (/* @__PURE__ */ ne(t))[e].apply(t, n);
  return Eo(), kt(), r;
}
const ch = /* @__PURE__ */ _o("__proto__,__v_isRef,__isVue"), wl = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(Rt)
);
function lh(t) {
  Rt(t) || (t = String(t));
  const e = /* @__PURE__ */ ne(this);
  return ke(e, "has", t), e.hasOwnProperty(t);
}
class Il {
  constructor(e = !1, n = !1) {
    this._isReadonly = e, this._isShallow = n;
  }
  get(e, n, r) {
    if (n === "__v_skip") return e.__v_skip;
    const s = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return r === (s ? i ? bh : Al : i ? Sl : Tl).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(r) ? e : void 0;
    const o = K(e);
    if (!s) {
      let c;
      if (o && (c = ah[n]))
        return c;
      if (n === "hasOwnProperty")
        return lh;
    }
    const a = Reflect.get(
      e,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Oe(e) ? e : r
    );
    if ((Rt(n) ? wl.has(n) : ch(n)) || (s || ke(e, "get", n), i))
      return a;
    if (/* @__PURE__ */ Oe(a)) {
      const c = o && bo(n) ? a : a.value;
      return s && he(c) ? /* @__PURE__ */ Ki(c) : c;
    }
    return he(a) ? s ? /* @__PURE__ */ Ki(a) : /* @__PURE__ */ No(a) : a;
  }
}
class El extends Il {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, n, r, s) {
    let i = e[n];
    const o = K(e) && bo(n);
    if (!this._isShallow) {
      const l = /* @__PURE__ */ Dt(i);
      if (!/* @__PURE__ */ rt(r) && !/* @__PURE__ */ Dt(r) && (i = /* @__PURE__ */ ne(i), r = /* @__PURE__ */ ne(r)), !o && /* @__PURE__ */ Oe(i) && !/* @__PURE__ */ Oe(r))
        return l || (i.value = r), !0;
    }
    const a = o ? Number(n) < e.length : te(e, n), c = Reflect.set(
      e,
      n,
      r,
      /* @__PURE__ */ Oe(e) ? e : s
    );
    return e === /* @__PURE__ */ ne(s) && c && (a ? At(r, i) && zt(e, "set", n, r) : zt(e, "add", n, r)), c;
  }
  deleteProperty(e, n) {
    const r = te(e, n);
    e[n];
    const s = Reflect.deleteProperty(e, n);
    return s && r && zt(e, "delete", n, void 0), s;
  }
  has(e, n) {
    const r = Reflect.has(e, n);
    return (!Rt(n) || !wl.has(n)) && ke(e, "has", n), r;
  }
  ownKeys(e) {
    return ke(
      e,
      "iterate",
      K(e) ? "length" : Sn
    ), Reflect.ownKeys(e);
  }
}
class uh extends Il {
  constructor(e = !1) {
    super(!0, e);
  }
  set(e, n) {
    return !0;
  }
  deleteProperty(e, n) {
    return !0;
  }
}
const fh = /* @__PURE__ */ new El(), hh = /* @__PURE__ */ new uh(), dh = /* @__PURE__ */ new El(!0);
const Wi = (t) => t, Jr = (t) => Reflect.getPrototypeOf(t);
function ph(t, e, n) {
  return function(...r) {
    const s = this.__v_raw, i = /* @__PURE__ */ ne(s), o = fn(i), a = t === "entries" || t === Symbol.iterator && o, c = t === "keys" && o, l = s[t](...r), h = n ? Wi : e ? Pn : dt;
    return !e && ke(
      i,
      "iterate",
      c ? zi : Sn
    ), Te(
      // inheriting all iterator properties
      Object.create(l),
      {
        // iterator protocol
        next() {
          const { value: g, done: w } = l.next();
          return w ? { value: g, done: w } : {
            value: a ? [h(g[0]), h(g[1])] : h(g),
            done: w
          };
        }
      }
    );
  };
}
function Yr(t) {
  return function(...e) {
    return t === "delete" ? !1 : t === "clear" ? void 0 : this;
  };
}
function gh(t, e) {
  const n = {
    get(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ ne(i), a = /* @__PURE__ */ ne(s);
      t || (At(s, a) && ke(o, "get", s), ke(o, "get", a));
      const { has: c } = Jr(o), l = e ? Wi : t ? Pn : dt;
      if (c.call(o, s))
        return l(i.get(s));
      if (c.call(o, a))
        return l(i.get(a));
      i !== o && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !t && ke(/* @__PURE__ */ ne(s), "iterate", Sn), s.size;
    },
    has(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ ne(i), a = /* @__PURE__ */ ne(s);
      return t || (At(s, a) && ke(o, "has", s), ke(o, "has", a)), s === a ? i.has(s) : i.has(s) || i.has(a);
    },
    forEach(s, i) {
      const o = this, a = o.__v_raw, c = /* @__PURE__ */ ne(a), l = e ? Wi : t ? Pn : dt;
      return !t && ke(c, "iterate", Sn), a.forEach((h, g) => s.call(i, l(h), l(g), o));
    }
  };
  return Te(
    n,
    t ? {
      add: Yr("add"),
      set: Yr("set"),
      delete: Yr("delete"),
      clear: Yr("clear")
    } : {
      add(s) {
        const i = /* @__PURE__ */ ne(this), o = Jr(i), a = /* @__PURE__ */ ne(s), c = !e && !/* @__PURE__ */ rt(s) && !/* @__PURE__ */ Dt(s) ? a : s;
        return o.has.call(i, c) || At(s, c) && o.has.call(i, s) || At(a, c) && o.has.call(i, a) || (i.add(c), zt(i, "add", c, c)), this;
      },
      set(s, i) {
        !e && !/* @__PURE__ */ rt(i) && !/* @__PURE__ */ Dt(i) && (i = /* @__PURE__ */ ne(i));
        const o = /* @__PURE__ */ ne(this), { has: a, get: c } = Jr(o);
        let l = a.call(o, s);
        l || (s = /* @__PURE__ */ ne(s), l = a.call(o, s));
        const h = c.call(o, s);
        return o.set(s, i), l ? At(i, h) && zt(o, "set", s, i) : zt(o, "add", s, i), this;
      },
      delete(s) {
        const i = /* @__PURE__ */ ne(this), { has: o, get: a } = Jr(i);
        let c = o.call(i, s);
        c || (s = /* @__PURE__ */ ne(s), c = o.call(i, s)), a && a.call(i, s);
        const l = i.delete(s);
        return c && zt(i, "delete", s, void 0), l;
      },
      clear() {
        const s = /* @__PURE__ */ ne(this), i = s.size !== 0, o = s.clear();
        return i && zt(
          s,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = ph(s, t, e);
  }), n;
}
function xo(t, e) {
  const n = gh(t, e);
  return (r, s, i) => s === "__v_isReactive" ? !t : s === "__v_isReadonly" ? t : s === "__v_isShallow" ? e : s === "__v_raw" ? r : Reflect.get(
    te(n, s) && s in r ? n : r,
    s,
    i
  );
}
const mh = {
  get: /* @__PURE__ */ xo(!1, !1)
}, _h = {
  get: /* @__PURE__ */ xo(!1, !0)
}, yh = {
  get: /* @__PURE__ */ xo(!0, !1)
};
const Tl = /* @__PURE__ */ new WeakMap(), Sl = /* @__PURE__ */ new WeakMap(), Al = /* @__PURE__ */ new WeakMap(), bh = /* @__PURE__ */ new WeakMap();
function vh(t) {
  switch (t) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function No(t) {
  return /* @__PURE__ */ Dt(t) ? t : Po(
    t,
    !1,
    fh,
    mh,
    Tl
  );
}
// @__NO_SIDE_EFFECTS__
function wh(t) {
  return Po(
    t,
    !1,
    dh,
    _h,
    Sl
  );
}
// @__NO_SIDE_EFFECTS__
function Ki(t) {
  return Po(
    t,
    !0,
    hh,
    yh,
    Al
  );
}
function Po(t, e, n, r, s) {
  if (!he(t) || t.__v_raw && !(e && t.__v_isReactive) || t.__v_skip || !Object.isExtensible(t))
    return t;
  const i = s.get(t);
  if (i)
    return i;
  const o = vh(Wf(t));
  if (o === 0)
    return t;
  const a = new Proxy(
    t,
    o === 2 ? r : n
  );
  return s.set(t, a), a;
}
// @__NO_SIDE_EFFECTS__
function hn(t) {
  return /* @__PURE__ */ Dt(t) ? /* @__PURE__ */ hn(t.__v_raw) : !!(t && t.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Dt(t) {
  return !!(t && t.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function rt(t) {
  return !!(t && t.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Ro(t) {
  return t ? !!t.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ne(t) {
  const e = t && t.__v_raw;
  return e ? /* @__PURE__ */ ne(e) : t;
}
function Ih(t) {
  return !te(t, "__v_skip") && Object.isExtensible(t) && il(t, "__v_skip", !0), t;
}
const dt = (t) => he(t) ? /* @__PURE__ */ No(t) : t, Pn = (t) => he(t) ? /* @__PURE__ */ Ki(t) : t;
// @__NO_SIDE_EFFECTS__
function Oe(t) {
  return t ? t.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function at(t) {
  return Eh(t, !1);
}
function Eh(t, e) {
  return /* @__PURE__ */ Oe(t) ? t : new Th(t, e);
}
class Th {
  constructor(e, n) {
    this.dep = new So(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? e : /* @__PURE__ */ ne(e), this._value = n ? e : dt(e), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(e) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ rt(e) || /* @__PURE__ */ Dt(e);
    e = r ? e : /* @__PURE__ */ ne(e), At(e, n) && (this._rawValue = e, this._value = r ? e : dt(e), this.dep.trigger());
  }
}
function as(t) {
  return /* @__PURE__ */ Oe(t) ? t.value : t;
}
const Sh = {
  get: (t, e, n) => e === "__v_raw" ? t : as(Reflect.get(t, e, n)),
  set: (t, e, n, r) => {
    const s = t[e];
    return /* @__PURE__ */ Oe(s) && !/* @__PURE__ */ Oe(n) ? (s.value = n, !0) : Reflect.set(t, e, n, r);
  }
};
function xl(t) {
  return /* @__PURE__ */ hn(t) ? t : new Proxy(t, Sh);
}
class Ah {
  constructor(e, n, r) {
    this.fn = e, this.setter = n, this._value = void 0, this.dep = new So(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ir - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    de !== this)
      return pl(this, !0), !0;
  }
  get value() {
    const e = this.dep.track();
    return _l(this), e && (e.version = this.dep.version), this._value;
  }
  set value(e) {
    this.setter && this.setter(e);
  }
}
// @__NO_SIDE_EFFECTS__
function xh(t, e, n = !1) {
  let r, s;
  return Y(t) ? r = t : (r = t.get, s = t.set), new Ah(r, s, n);
}
const Xr = {}, Is = /* @__PURE__ */ new WeakMap();
let yn;
function Nh(t, e = !1, n = yn) {
  if (n) {
    let r = Is.get(n);
    r || Is.set(n, r = []), r.push(t);
  }
}
function Ph(t, e, n = fe) {
  const { immediate: r, deep: s, once: i, scheduler: o, augmentJob: a, call: c, onStop: l } = n, h = (W) => s ? W : /* @__PURE__ */ rt(W) || s === !1 || s === 0 ? It(W, 1) : It(W);
  let g, w, x, I, T = !1, D = !1;
  if (/* @__PURE__ */ Oe(t) ? (w = () => t.value, T = /* @__PURE__ */ rt(t)) : /* @__PURE__ */ hn(t) ? (w = () => h(t), T = !0) : K(t) ? (D = !0, T = t.some((W) => /* @__PURE__ */ hn(W) || /* @__PURE__ */ rt(W)), w = () => t.map((W) => {
    if (/* @__PURE__ */ Oe(W))
      return W.value;
    if (/* @__PURE__ */ hn(W))
      return h(W);
    if (Y(W))
      return c ? c(W, 2) : W();
  })) : Y(t) ? e ? w = c ? () => c(t, 2) : t : w = () => {
    if (x) {
      Ct();
      try {
        x();
      } finally {
        kt();
      }
    }
    const W = yn;
    yn = g;
    try {
      return c ? c(t, 3, [I]) : t(I);
    } finally {
      yn = W;
    }
  } : w = xt, e && s) {
    const W = w, p = s === !0 ? 1 / 0 : s;
    w = () => It(W(), D ? p + 1 : p);
  }
  const U = fl(), M = () => {
    g.stop(), U && U.active && yo(U.effects, g);
  };
  let J = !1;
  if (i && e) {
    const W = e;
    e = (...p) => {
      J = !0;
      try {
        return W(...p);
      } finally {
        M();
      }
    };
  }
  let X = D ? new Array(t.length).fill(Xr) : Xr;
  const pe = (W) => {
    if (!(J || !(g.flags & 1) || !g.dirty && !W))
      if (e) {
        const p = g.run();
        if (W || s || T || (D ? p.some((u, d) => At(u, X[d])) : At(p, X))) {
          const u = yn;
          Ct();
          try {
            x && x(), yn = g;
            const d = [
              p,
              // pass undefined as the old value when it's changed for the first time
              X === Xr ? void 0 : D && X[0] === Xr ? [] : X,
              I
            ];
            X = p, c ? c(e, 3, d) : (
              // @ts-expect-error
              e(...d)
            );
          } finally {
            yn = u, kt();
          }
        }
      } else
        g.run();
  };
  return a && a(pe), g = new hl(w), g.scheduler = o ? () => o(pe, !1) : pe, I = (W) => Nh(W, !1, g), x = g.onStop = () => {
    const W = Is.get(g);
    if (W) {
      if (c)
        c(W, 4);
      else
        for (const p of W) p();
      Is.delete(g);
    }
  }, l && (g.onStop = () => {
    x(), l();
  }), e ? r ? pe(!0) : X = g.run() : o ? o(pe.bind(null, !0), !0) : g.run(), M.pause = g.pause.bind(g), M.resume = g.resume.bind(g), M.stop = M, M;
}
function It(t, e = 1 / 0, n) {
  if (e <= 0 || !he(t) || t.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(t) || 0) >= e))
    return t;
  if (n.set(t, e), e--, /* @__PURE__ */ Oe(t))
    It(t.value, e, n);
  else if (K(t))
    if (/* @__PURE__ */ hn(t) && !/* @__PURE__ */ Dt(t) && !/* @__PURE__ */ rt(t)) {
      const r = /* @__PURE__ */ ne(t);
      ke(r, "iterate", Gn);
      for (let s = 0; s < r.length; s++) {
        const i = r[s];
        It(/* @__PURE__ */ Oe(i) ? i : dt(i), e, n);
      }
    } else
      for (let r = 0; r < t.length; r++)
        It(t[r], e, n);
  else if (Kn(t) || fn(t))
    t.forEach((r) => {
      It(r, e, n);
    });
  else if (rl(t)) {
    for (const s in t)
      It(t[s], e, n);
    const r = /* @__PURE__ */ ne(t);
    for (const s of Object.getOwnPropertySymbols(r))
      Object.prototype.propertyIsEnumerable.call(r, s) && It(t[s], e, n);
  }
  return t;
}
function Fr(t, e, n, r) {
  try {
    return r ? t(...r) : t();
  } catch (s) {
    ei(s, e, n);
  }
}
function pt(t, e, n, r) {
  if (Y(t)) {
    const s = Fr(t, e, n, r);
    return s && tl(s) && s.catch((i) => {
      ei(i, e, n, void 0, !0);
    }), s;
  }
  if (K(t)) {
    const s = [];
    for (let i = 0; i < t.length; i++)
      s.push(pt(t[i], e, n, r));
    return s;
  }
}
function ei(t, e, n, r = !0, s = !1) {
  const i = e ? e.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: a } = e && e.appContext.config || fe;
  if (e) {
    let c = e.parent;
    const l = e.proxy, h = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; c; ) {
      const g = c.ec;
      if (g && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || c.scope.active)) {
        for (let w = 0; w < g.length; w++)
          if (g[w](t, l, h) === !1)
            return;
      }
      c = c.parent;
    }
    if (o) {
      Ct(), Fr(o, null, 10, [
        t,
        l,
        h
      ]), kt();
      return;
    }
  }
  Rh(t, n, i, r, a);
}
function Rh(t, e, n, r = !0, s = !1) {
  if (s)
    throw t;
  console.error(t);
}
const Le = [];
let ct = -1;
const Et = [];
let rn = null, Fn = 0;
const Nl = /* @__PURE__ */ Promise.resolve();
let Es = null;
function Ch(t) {
  const e = Es || Nl;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function kh(t) {
  let e = ct + 1, n = Le.length;
  for (; e < n; ) {
    const r = e + n >>> 1, s = Le[r], i = Er(s);
    i < t || i === t && s.flags & 2 ? e = r + 1 : n = r;
  }
  return e;
}
function Co(t) {
  if (!(t.flags & 1)) {
    const e = Er(t), n = Le[Le.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= Er(n) ? Le.push(t) : Le.splice(kh(e), 0, t), t.flags |= 1, Pl();
  }
}
function Pl() {
  Es || (Es = Nl.then(kl));
}
function Dh(t) {
  if (!K(t))
    rn && t.id === -1 ? rn.splice(Fn + 1, 0, t) : t.flags & 1 || (Et.push(t), t.flags |= 1);
  else
    for (let e = 0; e < t.length; e++)
      Et.push(t[e]);
  Pl();
}
function Rl(t, e, n, r = ct + 1) {
  for (; r < Le.length; r++) {
    const s = Le[r];
    if (s && s.flags & 2) {
      if (t && s.id !== t.uid || e !== void 0 && !(s.id >= e))
        continue;
      Le.splice(r, 1), r = t ? r - 1 : ct, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Cl(t, e, n = 0) {
  if (Et.length) {
    let r = Et, s = 0;
    if (e) {
      r = [];
      for (let o = 0; o < Et.length; o++) {
        const a = Et[o];
        (a.i !== void 0 ? !a.i || a.i.uid < n : e.has(a)) ? Et[s++] = a : r.push(a);
      }
    }
    const i = [...new Set(r)].sort((o, a) => Er(o) - Er(a));
    if (Et.length = s, rn) {
      for (let o = 0; o < i.length; o++)
        rn.push(i[o]);
      return;
    }
    for (rn = i, Fn = 0; Fn < rn.length; Fn++) {
      const o = rn[Fn];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    rn = null, Fn = 0;
  }
}
let bi = !1;
function Oh(t, e) {
  if (bi) {
    t();
    return;
  }
  const n = e === void 0 ? void 0 : new Set(Et);
  t(), bi = !0;
  try {
    Rl(void 0, e), Cl(void 0, n, e);
  } finally {
    bi = !1;
  }
}
const Er = (t) => t.id == null ? t.flags & 2 ? -1 : 1 / 0 : t.id;
function kl(t) {
  try {
    for (ct = 0; ct < Le.length; ct++) {
      const e = Le[ct];
      e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Fr(
        e,
        e.i,
        e.i ? 15 : 14
      ), e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; ct < Le.length; ct++) {
      const e = Le[ct];
      e && (e.flags &= -2);
    }
    ct = -1, Le.length = 0, Cl(), Es = null, (Le.length || Et.length) && kl();
  }
}
let nt = null, Dl = null;
function Ts(t) {
  const e = nt;
  return nt = t, Dl = t && t.type.__scopeId || null, e;
}
function Vh(t, e = nt, n) {
  if (!e || t._n)
    return t;
  const r = (...s) => {
    r._d && ja(-1);
    const i = Ts(e), o = An.length;
    let a;
    try {
      a = t(...s);
    } finally {
      for (let c = An.length; c > o; c--) su();
      Ts(i), r._d && ja(1);
    }
    return a;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Na(t, e) {
  if (nt === null)
    return t;
  const n = si(nt), r = t.dirs || (t.dirs = []);
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    let o = i[0];
    const a = i[1], c = i[2], l = i[3] === void 0 ? fe : i[3];
    o && (Y(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && It(a), r.push({
      dir: o,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: c,
      modifiers: l
    }));
  }
  return t;
}
function mn(t, e, n, r) {
  let s = t;
  if (r === "beforeMount")
    t._mount = t;
  else if (r === "beforeUpdate") {
    const a = e && e._mount;
    a && (a._latest = t, t._mount = a);
  } else if (r === "mounted") {
    const a = t._latest;
    t._mount = t._latest = void 0, a && (s = a, a._mount = void 0);
  }
  const i = s.dirs, o = e && e.dirs;
  for (let a = 0; a < i.length; a++) {
    let c = i[a];
    o ? c.oldValue = o[a].value : r === "mounted" && c.oldValue !== void 0 && (c = Te({}, c, { oldValue: void 0 }));
    let l = c.dir[r];
    l && (Ct(), pt(l, n, 8, [
      t.el,
      c,
      s,
      e
    ]), kt());
  }
}
function Mh(t, e) {
  if (Fe) {
    let n = Fe.provides;
    const r = Fe.parent && Fe.parent.provides;
    r === n && (n = Fe.provides = Object.create(r)), n[t] = e;
  }
}
function cs(t, e, n = !1) {
  const r = Ud();
  if (r || Bn) {
    let s = Bn ? Bn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && t in s)
      return s[t];
    if (arguments.length > 1)
      return n && Y(e) ? e.call(r && r.proxy) : e;
  }
}
const Uh = /* @__PURE__ */ Symbol.for("v-scx"), Lh = () => cs(Uh);
function vi(t, e, n) {
  return Ol(t, e, n);
}
function Ol(t, e, n = fe) {
  const { immediate: r, deep: s, flush: i, once: o } = n, a = Te({}, n), c = e && r || !e && i !== "post";
  let l;
  if (xr) {
    if (i === "sync") {
      const I = Lh();
      l = I.__watcherHandles || (I.__watcherHandles = []);
    } else if (!c) {
      const I = () => {
      };
      return I.stop = xt, I.resume = xt, I.pause = xt, I;
    }
  }
  let h = Fe, g;
  if (h && fl() !== h.scope)
    if (h.scope.active) {
      const I = h.scope.run(() => new ul());
      I.run(
        () => rh(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              h = null, g && (g.i = null);
            })
          )
        )
      ), a.onStop = () => I.stop();
    } else
      h = null;
  a.call = (I, T, D) => pt(I, h, T, D);
  let w = !1;
  i === "post" ? a.scheduler = (I) => {
    I.i = h, Me(I, h && h.suspense);
  } : i !== "sync" && (w = !0, a.scheduler = (I, T) => {
    T ? I() : Co(I);
  }), a.augmentJob = (I) => {
    g = I, e && (I.flags |= 4), w && (I.flags |= 2, h && (I.id = h.uid, I.i = h));
  };
  const x = Ph(t, e, a);
  return xr && (l ? l.push(x) : c && x()), x;
}
function Fh(t, e, n) {
  const r = this.proxy, s = be(t) ? t.includes(".") ? Vl(r, t) : () => r[t] : t.bind(r, r);
  let i;
  Y(e) ? i = e : (i = e.handler, n = e);
  const o = $r(this), a = Ol(s, i.bind(r), n);
  return o(), a;
}
function Vl(t, e) {
  const n = e.split(".");
  return () => {
    let r = t;
    for (let s = 0; s < n.length && r; s++)
      r = r[n[s]];
    return r;
  };
}
const nn = /* @__PURE__ */ new WeakMap(), Ml = /* @__PURE__ */ Symbol("_vte"), ti = (t) => t.__isTeleport, vn = (t) => t && (t.disabled || t.disabled === ""), $h = (t) => t && (t.defer || t.defer === ""), Pa = (t) => typeof SVGElement < "u" && t instanceof SVGElement, Ra = (t) => typeof MathMLElement == "function" && t instanceof MathMLElement, Gi = (t, e) => {
  const n = t && t.to;
  return be(n) ? e ? e(n) : null : n;
}, jh = {
  name: "Teleport",
  __isTeleport: !0,
  process(t, e, n, r, s, i, o, a, c, l) {
    const {
      mc: h,
      pc: g,
      pbc: w,
      o: { insert: x, querySelector: I, createText: T, createComment: D, parentNode: U }
    } = l, M = vn(e.props);
    let { dynamicChildren: J } = e;
    const X = (p, u, d) => {
      p.shapeFlag & 16 && h(
        p.children,
        u,
        d,
        s,
        i,
        o,
        a,
        c
      );
    }, pe = (p = e) => {
      const u = vn(p.props), d = p.target = Gi(p.props, I), b = qi(d, p, T, x);
      d && (o !== "svg" && Pa(d) ? o = "svg" : o !== "mathml" && Ra(d) && (o = "mathml"), s && s.isCE && (s.ce._teleportTargets || (s.ce._teleportTargets = /* @__PURE__ */ new Set())).add(d), u || (X(p, d, b), ar(p, !1)));
    }, W = (p) => {
      const u = () => {
        if (nn.get(p) === u) {
          if (nn.delete(p), vn(p.props)) {
            const d = U(p.el) || n;
            X(p, d, p.anchor), ar(p, !0);
          }
          pe(p);
        }
      };
      nn.set(p, u), Me(u, i);
    };
    if (t == null) {
      const p = e.el = T(""), u = e.anchor = T("");
      if (x(p, n, r), x(u, n, r), $h(e.props) || i && i.pendingBranch) {
        W(e);
        return;
      }
      M && (X(e, n, u), ar(e, !0)), pe();
    } else {
      e.el = t.el;
      const p = e.anchor = t.anchor, u = nn.get(t);
      if (u) {
        u.flags |= 8, nn.delete(t), W(e);
        return;
      }
      e.targetStart = t.targetStart;
      const d = e.target = t.target, b = e.targetAnchor = t.targetAnchor, y = vn(t.props), v = y ? n : d, m = y ? p : b;
      if (o === "svg" || Pa(d) ? o = "svg" : (o === "mathml" || Ra(d)) && (o = "mathml"), J ? (w(
        t.dynamicChildren,
        J,
        v,
        s,
        i,
        o,
        a
      ), Vo(t, e, !0)) : c || g(
        t,
        e,
        v,
        m,
        s,
        i,
        o,
        a,
        !1
      ), M)
        y ? e.props && t.props && e.props.to !== t.props.to && (e.props.to = t.props.to) : Zr(
          e,
          n,
          p,
          l,
          1
        );
      else if ((e.props && e.props.to) !== (t.props && t.props.to)) {
        const Ne = Gi(e.props, I);
        Ne && (e.target = Ne, Zr(
          e,
          Ne,
          null,
          l,
          0
        ));
      } else y && Zr(
        e,
        d,
        b,
        l,
        1
      );
      ar(e, M);
    }
  },
  remove(t, e, n, { um: r, o: { remove: s } }, i) {
    const {
      shapeFlag: o,
      children: a,
      anchor: c,
      targetStart: l,
      targetAnchor: h,
      target: g,
      props: w
    } = t, x = vn(w), I = i || !x, T = nn.get(t);
    if (T && (T.flags |= 8, nn.delete(t)), g && (s(l), s(h)), i && s(c), !T && (x || g) && o & 16)
      for (let D = 0; D < a.length; D++) {
        const U = a[D];
        r(
          U,
          e,
          n,
          I,
          !!U.dynamicChildren
        );
      }
  },
  move: Zr,
  hydrate: Hh
};
function Zr(t, e, n, { o: { insert: r }, m: s }, i = 2) {
  i === 0 && (t.targetStart && r(t.targetStart, e, n), r(t.targetAnchor, e, n), n = t.targetAnchor);
  const { el: o, anchor: a, shapeFlag: c, children: l, props: h } = t, g = i === 2;
  if (g && r(o, e, n), !nn.has(t) && (!g || vn(h)) && c & 16)
    for (let w = 0; w < l.length; w++)
      s(
        l[w],
        e,
        n,
        2
      );
  g && r(a, e, n);
}
function Hh(t, e, n, r, s, i, {
  o: { nextSibling: o, parentNode: a, querySelector: c, insert: l, createText: h }
}, g) {
  function w(D, U) {
    let M = U;
    for (; M; ) {
      if (M && M.nodeType === 8) {
        if (M.data === "teleport start anchor")
          e.targetStart = M;
        else if (M.data === "teleport anchor") {
          e.targetAnchor = M, D._lpa = e.targetAnchor && o(e.targetAnchor);
          break;
        }
      }
      M = o(M);
    }
  }
  function x(D, U) {
    U.anchor = g(
      o(D),
      U,
      a(D),
      n,
      r,
      s,
      i
    );
  }
  const I = e.target = Gi(
    e.props,
    c
  ), T = vn(e.props);
  if (I) {
    const D = I._lpa || I.firstChild;
    if (e.shapeFlag & 16)
      if (T)
        w(I, D), x(t, e), e.targetAnchor || qi(
          I,
          e,
          h,
          l,
          // if target is the same as the main view, insert anchors before current node
          // to avoid hydrating mismatch
          a(t) === I ? t : null
        );
      else {
        e.anchor = o(t), w(I, D);
        const U = !!e.targetAnchor;
        U || qi(I, e, h, l), g(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          U ? D && o(D) : null,
          e,
          I,
          n,
          r,
          s,
          i,
          e.targetAnchor
        );
      }
    ar(e, T);
  } else T && e.shapeFlag & 16 && (x(t, e), e.targetStart = t, e.targetAnchor = o(t));
  return e.anchor && o(e.anchor);
}
const Bh = jh;
function ar(t, e) {
  const n = t.ctx;
  n && n.ut && (e ? n.ut(t.el, t.anchor) : n.ut(t.targetStart, t.targetAnchor));
}
function qi(t, e, n, r, s = null) {
  const i = e.targetStart = n(""), o = e.targetAnchor = n("");
  return i[Ml] = o, t && (r(i, t, s), r(o, t, s)), o;
}
const wi = /* @__PURE__ */ Symbol("_leaveCb");
function zh(t) {
  let e = t[0];
  if (t.length > 1) {
    for (const n of t)
      if (n.type !== gt) {
        e = n;
        break;
      }
  }
  return e;
}
function Ul(t) {
  if (!ko(t))
    return ti(t.type) && t.children ? zh(t.children) : t;
  if (t.component)
    return t.component.subTree;
  const { shapeFlag: e, children: n } = t;
  if (n) {
    if (e & 16)
      return n[0];
    if (e & 32 && Y(n.default))
      return n.default();
  }
}
function pr(t, e) {
  if (t.shapeFlag & 6 && t.component) {
    t.transition = e;
    const n = t.component.subTree;
    pr(
      ti(n.type) && Ul(n) || n,
      e
    );
  } else if (t.shapeFlag & 128) {
    const n = t.suspense;
    if (n) {
      const r = n.isHydrating ? n.pendingBranch : n.activeBranch;
      r && pr(r, e.clone(r));
    } else
      t.ssContent.transition = e.clone(t.ssContent), t.ssFallback.transition = e.clone(t.ssFallback);
  } else if (t.transition = e, t.type === Ae && K(t.children)) {
    const n = Kl(t.children, !1);
    n && pr(n, e);
  }
}
function Ji(t) {
  if (t.component)
    return Ji(t.component.subTree);
  if (t.type === Ae) {
    const e = K(t.children) && Kl(t.children, !1);
    return e ? Ji(e) : void 0;
  }
  if (t.type !== gt)
    return t;
}
// @__NO_SIDE_EFFECTS__
function Wh(t, e) {
  return Y(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Te({ name: t.name }, e, { setup: t })
  ) : t;
}
function Ll(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
function Ca(t, e) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(t, e)) && !n.configurable);
}
const Ss = /* @__PURE__ */ new WeakMap();
function gr(t, e, n, r, s = !1) {
  if (K(t)) {
    t.forEach(
      (T, D) => gr(
        T,
        e && (K(e) ? e[D] : e),
        n,
        r,
        s
      )
    );
    return;
  }
  if (mr(r) && !s) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && gr(t, e, n, r.component.subTree);
    return;
  }
  const i = r.shapeFlag & 4 ? si(r.component) : r.el, o = s ? null : i, { i: a, r: c } = t, l = e && e.r, h = a.refs === fe ? a.refs = {} : a.refs, g = a.setupState, w = /* @__PURE__ */ ne(g), x = g === fe ? el : (T) => Ca(h, T) ? !1 : te(w, T), I = (T, D) => !(D && Ca(h, D));
  if (l != null && l !== c) {
    if (ka(e), be(l))
      h[l] = null, x(l) && (g[l] = null);
    else if (/* @__PURE__ */ Oe(l)) {
      const T = e;
      I(l, T.k) && (l.value = null), T.k && (h[T.k] = null);
    }
  }
  if (Y(c))
    Fr(c, a, 12, [o, h]);
  else {
    const T = be(c), D = /* @__PURE__ */ Oe(c);
    if (T || D) {
      const U = () => {
        if (t.f) {
          const M = T ? x(c) ? g[c] : h[c] : I() || !t.k ? c.value : h[t.k];
          if (s)
            K(M) && yo(M, i);
          else if (K(M))
            M.includes(i) || M.push(i);
          else if (T)
            h[c] = [i], x(c) && (g[c] = h[c]);
          else {
            const J = [i];
            I(c, t.k) && (c.value = J), t.k && (h[t.k] = J);
          }
        } else T ? (h[c] = o, x(c) && (g[c] = o)) : D && (I(c, t.k) && (c.value = o), t.k && (h[t.k] = o));
      };
      if (o) {
        const M = () => {
          U(), Ss.delete(t);
        };
        M.id = -1, Ss.set(t, M), Me(M, n);
      } else
        ka(t), U();
    }
  }
}
function ka(t) {
  const e = Ss.get(t);
  e && (e.flags |= 8, Ss.delete(t));
}
Zs().requestIdleCallback;
Zs().cancelIdleCallback;
const mr = (t) => !!t.type.__asyncLoader, ko = (t) => t.type.__isKeepAlive;
function Kh(t, e) {
  Fl(t, "a", e);
}
function Gh(t, e) {
  Fl(t, "da", e);
}
function Fl(t, e, n = Fe) {
  const r = t.__wdc || (t.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return t();
  });
  if (Tr(e, r, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      ko(s.parent.vnode) && qh(r, e, n, s), s = s.parent;
  }
}
function qh(t, e, n, r) {
  const s = Tr(
    e,
    t,
    r,
    !0
    /* prepend */
  ), i = Tr(
    "um",
    () => yo(r[e], s),
    n
  );
  i.flags = 16;
}
function Tr(t, e, n = Fe, r = !1) {
  if (n) {
    const s = n[t] || (n[t] = []), i = e.__weh || (e.__weh = (...o) => {
      Ct();
      const a = $r(n), c = pt(e, n, t, o);
      return a(), kt(), c;
    });
    return r ? s.unshift(i) : s.push(i), i;
  }
}
const Qt = (t) => (e, n = Fe) => {
  (!xr || t === "sp") && Tr(t, (...r) => e(...r), n);
}, Jh = Qt("bm"), $l = Qt("m"), Yh = Qt(
  "bu"
), Xh = Qt("u"), jl = Qt(
  "bum"
), Zh = Qt("um"), Qh = Qt(
  "sp"
), ed = Qt("rtg"), td = Qt("rtc");
function nd(t, e = Fe) {
  Tr("ec", t, e);
}
const rd = /* @__PURE__ */ Symbol.for("v-ndc"), Yi = (t) => t ? lu(t) ? si(t) : Yi(t.parent) : null, _r = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Te(/* @__PURE__ */ Object.create(null), {
    $: (t) => t,
    $el: (t) => t.vnode.el,
    $data: (t) => t.data,
    $props: (t) => t.props,
    $attrs: (t) => t.attrs,
    $slots: (t) => t.slots,
    $refs: (t) => t.refs,
    $parent: (t) => Yi(t.parent),
    $root: (t) => Yi(t.root),
    $host: (t) => t.ce,
    $emit: (t) => t.emit,
    $options: (t) => Bl(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      Co(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = Ch.bind(t.proxy)),
    $watch: (t) => Fh.bind(t)
  })
), Ii = (t, e) => t !== fe && !t.__isScriptSetup && te(t, e), sd = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: i, accessCache: o, type: a, appContext: c } = t;
    if (e[0] !== "$") {
      const w = o[e];
      if (w !== void 0)
        switch (w) {
          case 1:
            return r[e];
          case 2:
            return s[e];
          case 4:
            return n[e];
          case 3:
            return i[e];
        }
      else {
        if (Ii(r, e))
          return o[e] = 1, r[e];
        if (s !== fe && te(s, e))
          return o[e] = 2, s[e];
        if (te(i, e))
          return o[e] = 3, i[e];
        if (n !== fe && te(n, e))
          return o[e] = 4, n[e];
        Xi && (o[e] = 0);
      }
    }
    const l = _r[e];
    let h, g;
    if (l)
      return e === "$attrs" && ke(t.attrs, "get", ""), l(t);
    if (
      // css module (injected by vue-loader)
      (h = a.__cssModules) && (h = h[e])
    )
      return h;
    if (n !== fe && te(n, e))
      return o[e] = 4, n[e];
    if (
      // global properties
      g = c.config.globalProperties, te(g, e)
    )
      return g[e];
  },
  set({ _: t }, e, n) {
    const { data: r, setupState: s, ctx: i } = t;
    return Ii(s, e) ? (s[e] = n, !0) : r !== fe && te(r, e) ? (r[e] = n, !0) : te(t.props, e) || e[0] === "$" && e.slice(1) in t ? !1 : (i[e] = n, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: n, ctx: r, appContext: s, props: i, type: o }
  }, a) {
    let c;
    return !!(n[a] || t !== fe && a[0] !== "$" && te(t, a) || Ii(e, a) || te(i, a) || te(r, a) || te(_r, a) || te(s.config.globalProperties, a) || (c = o.__cssModules) && c[a]);
  },
  defineProperty(t, e, n) {
    return n.get != null ? t._.accessCache[e] = 0 : te(n, "value") && this.set(t, e, n.value, null), Reflect.defineProperty(t, e, n);
  }
};
function Da(t) {
  return K(t) ? t.reduce(
    (e, n) => (e[n] = null, e),
    {}
  ) : t;
}
let Xi = !0;
function id(t) {
  const e = Bl(t), n = t.proxy, r = t.ctx;
  Xi = !1, e.beforeCreate && Oa(e.beforeCreate, t, "bc");
  const {
    // state
    data: s,
    computed: i,
    methods: o,
    watch: a,
    provide: c,
    inject: l,
    // lifecycle
    created: h,
    beforeMount: g,
    mounted: w,
    beforeUpdate: x,
    updated: I,
    activated: T,
    deactivated: D,
    beforeDestroy: U,
    beforeUnmount: M,
    destroyed: J,
    unmounted: X,
    render: pe,
    renderTracked: W,
    renderTriggered: p,
    errorCaptured: u,
    serverPrefetch: d,
    // public API
    expose: b,
    inheritAttrs: y,
    // assets
    components: v,
    directives: m,
    filters: Ne
  } = e;
  if (l && od(l, r, null), o)
    for (const ge in o) {
      const se = o[ge];
      Y(se) && (r[ge] = se.bind(n));
    }
  if (s) {
    const ge = s.call(n, n);
    he(ge) && (t.data = /* @__PURE__ */ No(ge));
  }
  if (Xi = !0, i)
    for (const ge in i) {
      const se = i[ge], Ut = Y(se) ? se.bind(n, n) : Y(se.get) ? se.get.bind(n, n) : xt, Un = !Y(se) && Y(se.set) ? se.set.bind(n) : xt, _t = fs({
        get: Ut,
        set: Un
      });
      Object.defineProperty(r, ge, {
        enumerable: !0,
        configurable: !0,
        get: () => _t.value,
        set: (ze) => _t.value = ze
      });
    }
  if (a)
    for (const ge in a)
      Hl(a[ge], r, n, ge);
  if (c) {
    const ge = Y(c) ? c.call(n) : c;
    Reflect.ownKeys(ge).forEach((se) => {
      Mh(se, ge[se]);
    });
  }
  h && Oa(h, t, "c");
  function ve(ge, se) {
    K(se) ? se.forEach((Ut) => ge(Ut.bind(n))) : se && ge(se.bind(n));
  }
  if (ve(Jh, g), ve($l, w), ve(Yh, x), ve(Xh, I), ve(Kh, T), ve(Gh, D), ve(nd, u), ve(td, W), ve(ed, p), ve(jl, M), ve(Zh, X), ve(Qh, d), K(b))
    if (b.length) {
      const ge = t.exposed || (t.exposed = {});
      b.forEach((se) => {
        Object.defineProperty(ge, se, {
          get: () => n[se],
          set: (Ut) => n[se] = Ut,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  pe && t.render === xt && (t.render = pe), y != null && (t.inheritAttrs = y), v && (t.components = v), m && (t.directives = m), d && Ll(t);
}
function od(t, e, n = xt) {
  K(t) && (t = Zi(t));
  for (const r in t) {
    const s = t[r];
    let i;
    he(s) ? "default" in s ? i = cs(
      s.from || r,
      s.default,
      !0
    ) : i = cs(s.from || r) : i = cs(s), /* @__PURE__ */ Oe(i) ? Object.defineProperty(e, r, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : e[r] = i;
  }
}
function Oa(t, e, n) {
  pt(
    K(t) ? t.map((r) => r.bind(e.proxy)) : t.bind(e.proxy),
    e,
    n
  );
}
function Hl(t, e, n, r) {
  let s = r.includes(".") ? Vl(n, r) : () => n[r];
  if (be(t)) {
    const i = e[t];
    Y(i) && vi(s, i);
  } else if (Y(t))
    vi(s, t.bind(n));
  else if (he(t))
    if (K(t))
      t.forEach((i) => Hl(i, e, n, r));
    else {
      const i = Y(t.handler) ? t.handler.bind(n) : e[t.handler];
      Y(i) && vi(s, i, t);
    }
}
function Bl(t) {
  const e = t.type, { mixins: n, extends: r } = e, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = t.appContext, a = i.get(e);
  let c;
  return a ? c = a : !s.length && !n && !r ? c = e : (c = {}, s.length && s.forEach(
    (l) => As(c, l, o, !0)
  ), As(c, e, o)), he(e) && i.set(e, c), c;
}
function As(t, e, n, r = !1) {
  const { mixins: s, extends: i } = e;
  i && As(t, i, n, !0), s && s.forEach(
    (o) => As(t, o, n, !0)
  );
  for (const o in e)
    if (!(r && o === "expose")) {
      const a = ad[o] || n && n[o];
      t[o] = a ? a(t[o], e[o]) : e[o];
    }
  return t;
}
const ad = {
  data: Va,
  props: Ma,
  emits: Ma,
  // objects
  methods: cr,
  computed: cr,
  // lifecycle
  beforeCreate: Ue,
  created: Ue,
  beforeMount: Ue,
  mounted: Ue,
  beforeUpdate: Ue,
  updated: Ue,
  beforeDestroy: Ue,
  beforeUnmount: Ue,
  destroyed: Ue,
  unmounted: Ue,
  activated: Ue,
  deactivated: Ue,
  errorCaptured: Ue,
  serverPrefetch: Ue,
  // assets
  components: cr,
  directives: cr,
  // watch
  watch: ld,
  // provide / inject
  provide: Va,
  inject: cd
};
function Va(t, e) {
  return e ? t ? function() {
    return Te(
      Y(t) ? t.call(this, this) : t,
      Y(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function cd(t, e) {
  return cr(Zi(t), Zi(e));
}
function Zi(t) {
  if (K(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++)
      e[t[n]] = t[n];
    return e;
  }
  return t;
}
function Ue(t, e) {
  return t ? [...new Set([].concat(t, e))] : e;
}
function cr(t, e) {
  return t ? Te(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function Ma(t, e) {
  return t ? K(t) && K(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : Te(
    /* @__PURE__ */ Object.create(null),
    Da(t),
    Da(e ?? {})
  ) : e;
}
function ld(t, e) {
  if (!t) return e;
  if (!e) return t;
  const n = Te(/* @__PURE__ */ Object.create(null), t);
  for (const r in e)
    n[r] = Ue(t[r], e[r]);
  return n;
}
function zl() {
  return {
    app: null,
    config: {
      isNativeTag: el,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let ud = 0;
function fd(t, e) {
  return function(r, s = null) {
    Y(r) || (r = Te({}, r)), s != null && !he(s) && (s = null);
    const i = zl(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let c = !1;
    const l = i.app = {
      _uid: ud++,
      _component: r,
      _props: s,
      _container: null,
      _context: i,
      _instance: null,
      version: Bd,
      get config() {
        return i.config;
      },
      set config(h) {
      },
      use(h, ...g) {
        return o.has(h) || (h && Y(h.install) ? (o.add(h), h.install(l, ...g)) : Y(h) && (o.add(h), h(l, ...g))), l;
      },
      mixin(h) {
        return i.mixins.includes(h) || i.mixins.push(h), l;
      },
      component(h, g) {
        return g ? (i.components[h] = g, l) : i.components[h];
      },
      directive(h, g) {
        return g ? (i.directives[h] = g, l) : i.directives[h];
      },
      mount(h, g, w) {
        if (!c) {
          const x = l._ceVNode || Zt(r, s);
          return x.appContext = i, w === !0 ? w = "svg" : w === !1 && (w = void 0), t(x, h, w), c = !0, l._container = h, h.__vue_app__ = l, si(x.component);
        }
      },
      onUnmount(h) {
        a.push(h);
      },
      unmount() {
        c && (pt(
          a,
          l._instance,
          16
        ), t(null, l._container), delete l._container.__vue_app__);
      },
      provide(h, g) {
        return i.provides[h] = g, l;
      },
      runWithContext(h) {
        const g = Bn;
        Bn = l;
        try {
          return h();
        } finally {
          Bn = g;
        }
      }
    };
    return l;
  };
}
let Bn = null;
const hd = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${ut(e)}Modifiers`] || t[`${Mn(e)}Modifiers`];
function dd(t, e, ...n) {
  if (t.isUnmounted) return;
  const r = t.vnode.props || fe;
  let s = n;
  const i = e.startsWith("update:"), o = i && hd(r, e.slice(7));
  o && (o.trim && (s = n.map((h) => be(h) ? h.trim() : h)), o.number && (s = s.map(vo)));
  let a, c = r[a = pi(e)] || // also try camelCase event handler (#2249)
  r[a = pi(ut(e))];
  !c && i && (c = r[a = pi(Mn(e))]), c && pt(
    c,
    t,
    6,
    s
  );
  const l = r[a + "Once"];
  if (l) {
    if (!t.emitted)
      t.emitted = {};
    else if (t.emitted[a])
      return;
    t.emitted[a] = !0, pt(
      l,
      t,
      6,
      s
    );
  }
}
const pd = /* @__PURE__ */ new WeakMap();
function Wl(t, e, n = !1) {
  const r = n ? pd : e.emitsCache, s = r.get(t);
  if (s !== void 0)
    return s;
  const i = t.emits;
  let o = {}, a = !1;
  if (!Y(t)) {
    const c = (l) => {
      const h = Wl(l, e, !0);
      h && (a = !0, Te(o, h));
    };
    !n && e.mixins.length && e.mixins.forEach(c), t.extends && c(t.extends), t.mixins && t.mixins.forEach(c);
  }
  return !i && !a ? (he(t) && r.set(t, null), null) : (K(i) ? i.forEach((c) => o[c] = null) : Te(o, i), he(t) && r.set(t, o), o);
}
function ni(t, e) {
  return !t || !Js(e) ? !1 : (e = e.slice(2), e = e === "Once" ? e : e.replace(/Once$/, ""), te(t, e[0].toLowerCase() + e.slice(1)) || te(t, Mn(e)) || te(t, e));
}
function Ua(t) {
  const {
    type: e,
    vnode: n,
    proxy: r,
    withProxy: s,
    propsOptions: [i],
    slots: o,
    attrs: a,
    emit: c,
    render: l,
    renderCache: h,
    props: g,
    data: w,
    setupState: x,
    ctx: I,
    inheritAttrs: T
  } = t, D = Ts(t);
  let U, M;
  try {
    if (n.shapeFlag & 4) {
      const X = s || r, pe = X;
      U = Tt(
        l.call(
          pe,
          X,
          h,
          g,
          x,
          w,
          I
        )
      ), M = a;
    } else {
      const X = e;
      U = Tt(
        X.length > 1 ? X(
          g,
          { attrs: a, slots: o, emit: c }
        ) : X(
          g,
          null
        )
      ), M = e.props ? a : gd(a);
    }
  } catch (X) {
    An.length = 0, ei(X, t, 1), U = Zt(gt);
  }
  let J = U;
  if (M && T !== !1) {
    const X = Object.keys(M), { shapeFlag: pe } = J;
    X.length && pe & 7 && (i && X.some(Ys) && (M = md(
      M,
      i
    )), J = qn(J, M, !1, !0));
  }
  if (n.dirs && (J = qn(J, null, !1, !0), J.dirs = J.dirs ? J.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const X = ti(J.type) && Ul(J) || J;
    pr(X, n.transition);
  }
  return U = J, Ts(D), U;
}
function Kl(t, e = !0) {
  let n;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (Mo(s)) {
      if (s.type !== gt || s.children === "v-if") {
        if (n)
          return;
        n = s;
      }
    } else
      return;
  }
  return n;
}
const gd = (t) => {
  let e;
  for (const n in t)
    (n === "class" || n === "style" || Js(n)) && ((e || (e = {}))[n] = t[n]);
  return e;
}, md = (t, e) => {
  const n = {};
  for (const r in t)
    (!Ys(r) || !(r.slice(9) in e)) && (n[r] = t[r]);
  return n;
};
function _d(t, e, n) {
  const { props: r, children: s, component: i } = t, { props: o, children: a, patchFlag: c } = e, l = i.emitsOptions;
  if (e.dirs || e.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return r ? La(r, o, l) : !!o;
    if (c & 8) {
      const h = e.dynamicProps;
      for (let g = 0; g < h.length; g++) {
        const w = h[g];
        if (Gl(o, r, w) && !ni(l, w))
          return !0;
      }
    }
  } else
    return (s || a) && (!a || !a.$stable) ? !0 : r === o ? !1 : r ? o ? La(r, o, l) : !0 : !!o;
  return !1;
}
function La(t, e, n) {
  const r = Object.keys(e);
  if (r.length !== Object.keys(t).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const i = r[s];
    if (!te(t, i) || Gl(e, t, i) && !ni(n, i))
      return !0;
  }
  return !1;
}
function Gl(t, e, n) {
  const r = t[n], s = e[n];
  return n === "style" && he(r) && he(s) ? !er(r, s) : r !== s;
}
function yd({ vnode: t, parent: e, suspense: n }, r) {
  for (; e; ) {
    const s = e.subTree;
    if (s.suspense && s.suspense.activeBranch === t && (s.suspense.vnode.el = s.el = r, t = s), s === t)
      (t = e.vnode).el = r, e = e.parent;
    else
      break;
  }
  n && n.activeBranch === t && (n.vnode.el = r);
}
const ql = {}, Jl = () => Object.create(ql), Yl = (t) => Object.getPrototypeOf(t) === ql;
function bd(t, e, n, r = !1) {
  const s = {}, i = Jl();
  t.propsDefaults = /* @__PURE__ */ Object.create(null), Xl(t, e, s, i);
  for (const o in t.propsOptions[0])
    o in s || (s[o] = void 0);
  n ? t.props = r ? s : /* @__PURE__ */ wh(s) : t.type.props ? t.props = s : t.props = i, t.attrs = i;
}
function vd(t, e, n, r) {
  const {
    props: s,
    attrs: i,
    vnode: { patchFlag: o }
  } = t, a = /* @__PURE__ */ ne(s), [c] = t.propsOptions;
  let l = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const h = t.vnode.dynamicProps;
      for (let g = 0; g < h.length; g++) {
        let w = h[g];
        if (ni(t.emitsOptions, w))
          continue;
        const x = e[w];
        if (c)
          if (te(i, w))
            x !== i[w] && (i[w] = x, l = !0);
          else {
            const I = ut(w);
            s[I] = Qi(
              c,
              a,
              I,
              x,
              t,
              !1
            );
          }
        else
          x !== i[w] && (i[w] = x, l = !0);
      }
    }
  } else {
    Xl(t, e, s, i) && (l = !0);
    let h;
    for (const g in a)
      (!e || // for camelCase
      !te(e, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((h = Mn(g)) === g || !te(e, h))) && (c ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[h] !== void 0) && (s[g] = Qi(
        c,
        a,
        g,
        void 0,
        t,
        !0
      )) : delete s[g]);
    if (i !== a)
      for (const g in i)
        (!e || !te(e, g)) && (delete i[g], l = !0);
  }
  l && zt(t.attrs, "set", "");
}
function Xl(t, e, n, r) {
  const [s, i] = t.propsOptions;
  let o = !1, a;
  if (e)
    for (let c in e) {
      if (fr(c))
        continue;
      const l = e[c];
      let h;
      s && te(s, h = ut(c)) ? !i || !i.includes(h) ? n[h] = l : (a || (a = {}))[h] = l : ni(t.emitsOptions, c) || (!(c in r) || l !== r[c]) && (r[c] = l, o = !0);
    }
  if (i) {
    const c = /* @__PURE__ */ ne(n), l = a || fe;
    for (let h = 0; h < i.length; h++) {
      const g = i[h];
      n[g] = Qi(
        s,
        c,
        g,
        l[g],
        t,
        !te(l, g)
      );
    }
  }
  return o;
}
function Qi(t, e, n, r, s, i) {
  const o = t[n];
  if (o != null) {
    const a = te(o, "default");
    if (a && r === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && Y(c)) {
        const { propsDefaults: l } = s;
        if (n in l)
          r = l[n];
        else {
          const h = $r(s);
          r = l[n] = c.call(
            null,
            e
          ), h();
        }
      } else
        r = c;
      s.ce && s.ce._setProp(n, r);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !a ? r = !1 : o[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === Mn(n)) && (r = !0));
  }
  return r;
}
const wd = /* @__PURE__ */ new WeakMap();
function Zl(t, e, n = !1) {
  const r = n ? wd : e.propsCache, s = r.get(t);
  if (s)
    return s;
  const i = t.props, o = {}, a = [];
  let c = !1;
  if (!Y(t)) {
    const h = (g) => {
      c = !0;
      const [w, x] = Zl(g, e, !0);
      Te(o, w), x && a.push(...x);
    };
    !n && e.mixins.length && e.mixins.forEach(h), t.extends && h(t.extends), t.mixins && t.mixins.forEach(h);
  }
  if (!i && !c)
    return he(t) && r.set(t, In), In;
  if (K(i))
    for (let h = 0; h < i.length; h++) {
      const g = ut(i[h]);
      Fa(g) && (o[g] = fe);
    }
  else if (i)
    for (const h in i) {
      const g = ut(h);
      if (Fa(g)) {
        const w = i[h], x = o[g] = K(w) || Y(w) ? { type: w } : Te({}, w), I = x.type;
        let T = !1, D = !0;
        if (K(I))
          for (let U = 0; U < I.length; ++U) {
            const M = I[U], J = Y(M) && M.name;
            if (J === "Boolean") {
              T = !0;
              break;
            } else J === "String" && (D = !1);
          }
        else
          T = Y(I) && I.name === "Boolean";
        x[
          0
          /* shouldCast */
        ] = T, x[
          1
          /* shouldCastTrue */
        ] = D, (T || te(x, "default")) && a.push(g);
      }
    }
  const l = [o, a];
  return he(t) && r.set(t, l), l;
}
function Fa(t) {
  return t[0] !== "$" && !fr(t);
}
const Do = (t) => t === "_" || t === "_ctx" || t === "$stable", Oo = (t) => K(t) ? t.map(Tt) : [Tt(t)], Id = (t, e, n) => {
  if (e._n)
    return e;
  const r = Vh((...s) => Oo(e(...s)), n);
  return r._c = !1, r;
}, Ql = (t, e, n) => {
  const r = t._ctx;
  for (const s in t) {
    if (Do(s)) continue;
    const i = t[s];
    if (Y(i))
      e[s] = Id(s, i, r);
    else if (i != null) {
      const o = Oo(i);
      e[s] = () => o;
    }
  }
}, eu = (t, e) => {
  const n = Oo(e);
  t.slots.default = () => n;
}, tu = (t, e, n) => {
  for (const r in e)
    (n || !Do(r)) && (t[r] = e[r]);
}, Ed = (t, e, n) => {
  const r = t.slots = Jl();
  if (t.vnode.shapeFlag & 32) {
    const s = e._;
    s ? (tu(r, e, n), n && il(r, "_", s, !0)) : Ql(e, r);
  } else e && eu(t, e);
}, Td = (t, e, n) => {
  const { vnode: r, slots: s } = t;
  let i = !0, o = fe;
  if (r.shapeFlag & 32) {
    const a = e._;
    a ? n && a === 1 ? i = !1 : tu(s, e, n) : (i = !e.$stable, Ql(e, s)), o = e;
  } else e && (eu(t, e), o = { default: 1 });
  if (i)
    for (const a in s)
      !Do(a) && o[a] == null && delete s[a];
}, Me = Rd;
function Sd(t) {
  return Ad(t);
}
function Ad(t, e) {
  const n = Zs();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: s,
    patchProp: i,
    createElement: o,
    createText: a,
    createComment: c,
    setText: l,
    setElementText: h,
    parentNode: g,
    nextSibling: w,
    setScopeId: x = xt,
    insertStaticContent: I
  } = t, T = (f, _, E, P = null, S = null, N = null, O = void 0, k = null, C = !!_.dynamicChildren) => {
    if (f === _)
      return;
    f && !ir(f, _) && (P = Ze(f), ze(f, S, N, !0), f = null), _.patchFlag === -2 && (C = !1, _.dynamicChildren = null), _.dynamicChildren && f && f.dynamicChildren && f.dynamicChildren.hasOnce && (_.dynamicChildren === In && (_.dynamicChildren = []), _.dynamicChildren.hasOnce = !0);
    const { type: A, ref: L, shapeFlag: V } = _;
    switch (A) {
      case ri:
        D(f, _, E, P);
        break;
      case gt:
        U(f, _, E, P);
        break;
      case ls:
        f == null && M(_, E, P, O);
        break;
      case Ae:
        v(
          f,
          _,
          E,
          P,
          S,
          N,
          O,
          k,
          C
        );
        break;
      default:
        V & 1 ? pe(
          f,
          _,
          E,
          P,
          S,
          N,
          O,
          k,
          C
        ) : V & 6 ? m(
          f,
          _,
          E,
          P,
          S,
          N,
          O,
          k,
          C
        ) : (V & 64 || V & 128) && A.process(
          f,
          _,
          E,
          P,
          S,
          N,
          O,
          k,
          C,
          je
        );
    }
    L != null && S ? gr(L, f && f.ref, N, _ || f, !_) : L == null && f && f.ref != null && gr(f.ref, null, N, f, !0);
  }, D = (f, _, E, P) => {
    if (f == null)
      r(
        _.el = a(_.children),
        E,
        P
      );
    else {
      const S = _.el = f.el;
      _.children !== f.children && l(S, _.children);
    }
  }, U = (f, _, E, P) => {
    f == null ? r(
      _.el = c(_.children || ""),
      E,
      P
    ) : _.el = f.el;
  }, M = (f, _, E, P) => {
    [f.el, f.anchor] = I(
      f.children,
      _,
      E,
      P,
      f.el,
      f.anchor
    );
  }, J = ({ el: f, anchor: _ }, E, P) => {
    let S;
    for (; f && f !== _; )
      S = w(f), r(f, E, P), f = S;
    r(_, E, P);
  }, X = ({ el: f, anchor: _ }) => {
    let E;
    for (; f && f !== _; )
      E = w(f), s(f), f = E;
    s(_);
  }, pe = (f, _, E, P, S, N, O, k, C) => {
    if (_.type === "svg" ? O = "svg" : _.type === "math" && (O = "mathml"), f == null)
      W(
        _,
        E,
        P,
        S,
        N,
        O,
        k,
        C
      );
    else {
      const A = f.el && f.el._isVueCE ? f.el : null;
      try {
        A && A._beginPatch(), d(
          f,
          _,
          S,
          N,
          O,
          k,
          C
        );
      } finally {
        A && A._endPatch();
      }
    }
  }, W = (f, _, E, P, S, N, O, k) => {
    let C, A;
    const { props: L, shapeFlag: V, transition: $, dirs: G } = f;
    if (C = f.el = o(
      f.type,
      N,
      L && L.is,
      L
    ), V & 8 ? h(C, f.children) : V & 16 && u(
      f.children,
      C,
      null,
      P,
      S,
      Ei(f, N),
      O,
      k
    ), G && mn(f, null, P, "created"), p(C, f, f.scopeId, O, P), L) {
      for (const ce in L)
        ce !== "value" && !fr(ce) && i(C, ce, null, L[ce], N, P);
      "value" in L && i(C, "value", null, L.value, N), (A = L.onVnodeBeforeMount) && vt(A, P, f);
    }
    G && mn(f, null, P, "beforeMount");
    const ee = xd(S, $);
    ee ? $.beforeEnter(C) : $ && !$.persisted && (C[Pd] = !0), r(C, _, E), ((A = L && L.onVnodeMounted) || ee || G) && Me(() => {
      A && vt(A, P, f), ee && $.enter(C), G && mn(f, null, P, "mounted");
    }, S);
  }, p = (f, _, E, P, S) => {
    if (E && x(f, E), P)
      for (let N = 0; N < P.length; N++)
        x(f, P[N]);
    if (S) {
      let N = S.subTree;
      if (_ === N || ru(N.type) && (N.ssContent === _ || N.ssFallback === _)) {
        const O = S.vnode;
        p(
          f,
          O,
          O.scopeId,
          O.slotScopeIds,
          S.parent
        );
      }
    }
  }, u = (f, _, E, P, S, N, O, k, C = 0) => {
    for (let A = C; A < f.length; A++) {
      const L = f[A] = k ? St(f[A]) : Tt(f[A]);
      T(
        null,
        L,
        _,
        E,
        P,
        S,
        N,
        O,
        k
      );
    }
  }, d = (f, _, E, P, S, N, O) => {
    const k = _.el = f.el;
    let { patchFlag: C, dynamicChildren: A, dirs: L } = _;
    C |= f.patchFlag & 16;
    const V = f.props || fe, $ = _.props || fe;
    let G;
    if (E && _n(E, !1), (G = $.onVnodeBeforeUpdate) && vt(G, E, _, f), L && mn(_, f, E, "beforeUpdate"), E && _n(E, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    A && (!f.dynamicChildren || f.dynamicChildren.length !== A.length) && (C = 0, O = !1, A = null), (V.innerHTML && $.innerHTML == null || V.textContent && $.textContent == null) && h(k, ""), A ? b(
      f.dynamicChildren,
      A,
      k,
      E,
      P,
      Ei(_, S),
      N
    ) : O || se(
      f,
      _,
      k,
      null,
      E,
      P,
      Ei(_, S),
      N,
      !1
    ), C > 0) {
      if (C & 16)
        y(k, V, $, E, S);
      else if (C & 2 && V.class !== $.class && i(k, "class", null, $.class, S), C & 4 && i(k, "style", V.style, $.style, S), C & 8) {
        const ee = _.dynamicProps;
        for (let ce = 0; ce < ee.length; ce++) {
          const ae = ee[ce], we = V[ae], Pe = $[ae];
          (Pe !== we || ae === "value") && i(k, ae, we, Pe, S, E);
        }
      }
      C & 1 && f.children !== _.children && h(k, _.children);
    } else !O && A == null && y(k, V, $, E, S);
    ((G = $.onVnodeUpdated) || L) && Me(() => {
      G && vt(G, E, _, f), L && mn(_, f, E, "updated");
    }, P);
  }, b = (f, _, E, P, S, N, O) => {
    for (let k = 0; k < _.length; k++) {
      const C = f[k], A = _[k], L = C.el || yr(C), V = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        L && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (C.type === Ae || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ir(C, A) || // - In the case of a component, it could contain anything.
        C.shapeFlag & 198) ? g(L) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          E
        )
      );
      T(
        C,
        A,
        V,
        null,
        P,
        S,
        N,
        O,
        !0
      );
    }
  }, y = (f, _, E, P, S) => {
    if (_ !== E) {
      if (_ !== fe)
        for (const N in _)
          !fr(N) && !(N in E) && i(
            f,
            N,
            _[N],
            null,
            S,
            P
          );
      for (const N in E) {
        if (fr(N)) continue;
        const O = E[N], k = _[N];
        O !== k && N !== "value" && i(f, N, k, O, S, P);
      }
      "value" in E && i(f, "value", _.value, E.value, S);
    }
  }, v = (f, _, E, P, S, N, O, k, C) => {
    const A = _.el = f ? f.el : a(""), L = _.anchor = f ? f.anchor : a("");
    let { patchFlag: V, dynamicChildren: $, slotScopeIds: G } = _;
    G && (k = k ? k.concat(G) : G), f == null ? (r(A, E, P), r(L, E, P), u(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      _.children || [],
      E,
      L,
      S,
      N,
      O,
      k,
      C
    )) : V > 0 && V & 64 && $ && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === $.length ? (b(
      f.dynamicChildren,
      $,
      E,
      S,
      N,
      O,
      k
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (_.key != null || S && _ === S.subTree) && Vo(
      f,
      _,
      !0
      /* shallow */
    )) : se(
      f,
      _,
      E,
      L,
      S,
      N,
      O,
      k,
      C
    );
  }, m = (f, _, E, P, S, N, O, k, C) => {
    _.slotScopeIds = k, f == null ? _.shapeFlag & 512 ? S.ctx.activate(
      _,
      E,
      P,
      O,
      C
    ) : Ne(
      _,
      E,
      P,
      S,
      N,
      O,
      C
    ) : mt(f, _, C);
  }, Ne = (f, _, E, P, S, N, O) => {
    const k = f.component = Md(
      f,
      P,
      S
    );
    if (ko(f) && (k.ctx.renderer = je), Ld(k, !1, O), k.asyncDep) {
      if (S && S.registerDep(
        k,
        ve,
        O,
        N
      ), !f.el) {
        const C = k.subTree = Zt(gt);
        U(null, C, _, E), f.placeholder = C.el;
      }
    } else
      ve(
        k,
        f,
        _,
        E,
        S,
        N,
        O
      );
  }, mt = (f, _, E) => {
    const P = _.component = f.component;
    if (_d(f, _, E))
      if (P.asyncDep && !P.asyncResolved) {
        _.el = f.el, _.placeholder = f.placeholder, ge(P, _, E);
        return;
      } else
        P.next = _, P.update();
    else
      _.el = f.el, _.placeholder = f.placeholder, P.vnode = _;
  }, ve = (f, _, E, P, S, N, O) => {
    const k = () => {
      if (f.isMounted) {
        let { next: V, bu: $, u: G, parent: ee, vnode: ce } = f;
        {
          const yt = nu(f);
          if (yt) {
            V && (V.el = ce.el, ge(f, V, O)), yt.asyncDep.then(() => {
              const Ft = () => {
                f.job.flags & 8 || (S && S.pendingBranch ? Me(Ft, S) : A());
              };
              Ft.flags = 48, Me(Ft, S);
            });
            return;
          }
        }
        let ae = V, we;
        _n(f, !1), V ? (V.el = ce.el, ge(f, V, O)) : V = ce, $ && os($), (we = V.props && V.props.onVnodeBeforeUpdate) && vt(we, ee, V, ce), _n(f, !0);
        const Pe = Ua(f), ot = f.subTree;
        f.subTree = Pe, T(
          ot,
          Pe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            ot.el || yr(ot)
          ),
          // anchor may have changed if it's in a fragment
          Ze(ot),
          f,
          S,
          N
        ), V.el = Pe.el, ae === null && yd(f, Pe.el), G && Me(G, S), (we = V.props && V.props.onVnodeUpdated) && Me(
          () => vt(we, ee, V, ce),
          S
        );
      } else {
        let V;
        const { el: $, props: G } = _, { bm: ee, m: ce, parent: ae, root: we, type: Pe } = f, ot = mr(_);
        _n(f, !1), ee && os(ee), !ot && (V = G && G.onVnodeBeforeMount) && vt(V, ae, _), _n(f, !0);
        {
          we.ce && we.ce._hasShadowRoot() && we.ce._injectChildStyle(
            Pe,
            f.parent ? f.parent.type : void 0
          );
          const yt = f.subTree = Ua(f);
          T(
            null,
            yt,
            E,
            P,
            f,
            S,
            N
          ), _.el = yt.el;
        }
        if (ce && Me(ce, S), !ot && (V = G && G.onVnodeMounted)) {
          const yt = _;
          Me(
            () => vt(V, ae, yt),
            S
          );
        }
        (_.shapeFlag & 256 || ae && mr(ae.vnode) && ae.vnode.shapeFlag & 256) && f.a && Me(f.a, S), f.isMounted = !0, _ = E = P = null;
      }
    };
    f.scope.on();
    const C = f.effect = new hl(k);
    f.scope.off();
    const A = f.update = C.run.bind(C), L = f.job = C.runIfDirty.bind(C);
    L.i = f, L.id = f.uid, C.scheduler = () => Co(L), _n(f, !0), A();
  }, ge = (f, _, E) => {
    _.component = f;
    const P = f.vnode.props;
    f.vnode = _, f.next = null, vd(f, _.props, P, E), Td(f, _.children, E), Ct(), Rl(f), kt();
  }, se = (f, _, E, P, S, N, O, k, C = !1) => {
    const A = f && f.children, L = f ? f.shapeFlag : 0, V = _.children, { patchFlag: $, shapeFlag: G } = _;
    if ($ > 0) {
      if ($ & 128) {
        Un(
          A,
          V,
          E,
          P,
          S,
          N,
          O,
          k,
          C
        );
        return;
      } else if ($ & 256) {
        Ut(
          A,
          V,
          E,
          P,
          S,
          N,
          O,
          k,
          C
        );
        return;
      }
    }
    G & 8 ? (L & 16 && ie(A, S, N), V !== A && h(E, V)) : L & 16 ? G & 16 ? Un(
      A,
      V,
      E,
      P,
      S,
      N,
      O,
      k,
      C
    ) : ie(A, S, N, !0) : (L & 8 && h(E, ""), G & 16 && u(
      V,
      E,
      P,
      S,
      N,
      O,
      k,
      C
    ));
  }, Ut = (f, _, E, P, S, N, O, k, C) => {
    f = f || In, _ = _ || In;
    const A = f.length, L = _.length, V = Math.min(A, L);
    let $;
    for ($ = 0; $ < V; $++) {
      const G = _[$] = C ? St(_[$]) : Tt(_[$]);
      T(
        f[$],
        G,
        E,
        null,
        S,
        N,
        O,
        k,
        C
      );
    }
    A > L ? ie(
      f,
      S,
      N,
      !0,
      !1,
      V
    ) : u(
      _,
      E,
      P,
      S,
      N,
      O,
      k,
      C,
      V
    );
  }, Un = (f, _, E, P, S, N, O, k, C) => {
    let A = 0;
    const L = _.length;
    let V = f.length - 1, $ = L - 1;
    for (; A <= V && A <= $; ) {
      const G = f[A], ee = _[A] = C ? St(_[A]) : Tt(_[A]);
      if (ir(G, ee))
        T(
          G,
          ee,
          E,
          null,
          S,
          N,
          O,
          k,
          C
        );
      else
        break;
      A++;
    }
    for (; A <= V && A <= $; ) {
      const G = f[V], ee = _[$] = C ? St(_[$]) : Tt(_[$]);
      if (ir(G, ee))
        T(
          G,
          ee,
          E,
          null,
          S,
          N,
          O,
          k,
          C
        );
      else
        break;
      V--, $--;
    }
    if (A > V) {
      if (A <= $) {
        const G = $ + 1, ee = G < L ? _[G].el : P;
        for (; A <= $; )
          T(
            null,
            _[A] = C ? St(_[A]) : Tt(_[A]),
            E,
            ee,
            S,
            N,
            O,
            k,
            C
          ), A++;
      }
    } else if (A > $)
      for (; A <= V; )
        ze(f[A], S, N, !0), A++;
    else {
      const G = A, ee = A, ce = /* @__PURE__ */ new Map();
      for (A = ee; A <= $; A++) {
        const We = _[A] = C ? St(_[A]) : Tt(_[A]);
        We.key != null && ce.set(We.key, A);
      }
      let ae, we = 0;
      const Pe = $ - ee + 1;
      let ot = !1, yt = 0;
      const Ft = new Array(Pe);
      for (A = 0; A < Pe; A++) Ft[A] = 0;
      for (A = G; A <= V; A++) {
        const We = f[A];
        if (we >= Pe) {
          ze(We, S, N, !0);
          continue;
        }
        let bt;
        if (We.key != null)
          bt = ce.get(We.key);
        else
          for (ae = ee; ae <= $; ae++)
            if (Ft[ae - ee] === 0 && ir(We, _[ae])) {
              bt = ae;
              break;
            }
        bt === void 0 ? ze(We, S, N, !0) : (Ft[bt - ee] = A + 1, bt >= yt ? yt = bt : ot = !0, T(
          We,
          _[bt],
          E,
          null,
          S,
          N,
          O,
          k,
          C
        ), we++);
      }
      const _a = ot ? Nd(Ft) : In;
      for (ae = _a.length - 1, A = Pe - 1; A >= 0; A--) {
        const We = ee + A, bt = _[We], ya = _[We + 1], ba = We + 1 < L ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          ya.el || yr(ya)
        ) : P;
        Ft[A] === 0 ? T(
          null,
          bt,
          E,
          ba,
          S,
          N,
          O,
          k,
          C
        ) : ot && (ae < 0 || A !== _a[ae] ? _t(bt, E, ba, 2) : ae--);
      }
    }
  }, _t = (f, _, E, P, S = null) => {
    const { el: N, type: O, transition: k, children: C, shapeFlag: A } = f;
    if (A & 6) {
      _t(f.component.subTree, _, E, P);
      return;
    }
    if (A & 128) {
      f.suspense.move(_, E, P);
      return;
    }
    if (A & 64) {
      O.move(f, _, E, je);
      return;
    }
    if (O === Ae) {
      r(N, _, E);
      for (let V = 0; V < C.length; V++)
        _t(C[V], _, E, P);
      r(f.anchor, _, E);
      return;
    }
    if (O === ls) {
      J(f, _, E);
      return;
    }
    if (P !== 2 && A & 1 && k)
      if (P === 0)
        k.persisted && !N[wi] ? r(N, _, E) : (k.beforeEnter(N), r(N, _, E), Me(() => k.enter(N), S));
      else {
        const { leave: V, delayLeave: $, afterLeave: G } = k, ee = () => {
          f.ctx.isUnmounted ? s(N) : r(N, _, E);
        }, ce = () => {
          const ae = N._isLeaving || !!N[wi];
          N._isLeaving && N[wi](
            !0
            /* cancelled */
          ), k.persisted && !ae ? ee() : V(N, () => {
            ee(), G && G();
          });
        };
        $ ? $(N, ee, ce) : ce();
      }
    else
      r(N, _, E);
  }, ze = (f, _, E, P = !1, S = !1) => {
    const {
      type: N,
      props: O,
      ref: k,
      children: C,
      dynamicChildren: A,
      shapeFlag: L,
      patchFlag: V,
      dirs: $,
      cacheIndex: G,
      memo: ee
    } = f;
    if ((V === -2 || A && A.hasOnce) && (S = !1), k != null && (Ct(), gr(k, null, E, f, !0), kt()), G != null && (!f.ctx || f.ctx === _) && (_.renderCache[G] = void 0), L & 256 && _.ctx.deactivate(f))
      return;
    const ce = L & 1 && $, ae = !mr(f);
    let we;
    if (ae && (we = O && O.onVnodeBeforeUnmount) && vt(we, _, f), L & 6)
      j(f.component, E, P);
    else {
      if (L & 128) {
        f.suspense.unmount(E, P);
        return;
      }
      ce && mn(f, null, _, "beforeUnmount"), L & 64 ? f.type.remove(
        f,
        _,
        E,
        je,
        P
      ) : A && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !A.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (N !== Ae || V > 0 && V & 64) ? ie(
        A,
        _,
        E,
        !1,
        !0
      ) : (N === Ae && V & 384 || !S && L & 16) && ie(C, _, E), P && qr(f);
    }
    const Pe = ee != null && G == null;
    (ae && (we = O && O.onVnodeUnmounted) || ce || Pe) && Me(() => {
      we && vt(we, _, f), ce && mn(f, null, _, "unmounted"), Pe && (f.el = null);
    }, E);
  }, qr = (f) => {
    const { type: _, el: E, anchor: P, transition: S } = f, N = _ === Ae;
    if (N && !S) {
      Z(E, P);
      return;
    }
    if (_ === ls) {
      X(f), S && !S.persisted && S.afterLeave && S.afterLeave();
      return;
    }
    const O = N ? Ji(f) : f, k = () => {
      N ? g(E) && Z(E, P) : s(E), S && !S.persisted && S.afterLeave && S.afterLeave();
    };
    if (O && O.shapeFlag & 1 && S && !S.persisted) {
      const { leave: C, delayLeave: A } = S, L = O.el, V = () => C(L, k);
      A ? A(L, k, V) : V();
    } else
      k();
  }, Z = (f, _) => {
    let E;
    for (; f !== _; )
      E = w(f), s(f), f = E;
    s(_);
  }, j = (f, _, E) => {
    const { bum: P, scope: S, job: N, subTree: O, um: k, m: C, a: A } = f;
    $a(C), $a(A), P && os(P), S.stop(), N ? (N.flags |= 8, ze(O, f, _, E)) : O && (O.transition = f.vnode.transition, ze(O, f, _, E)), k && Me(k, _);
    const L = () => {
      f.isUnmounted = !0;
    };
    L.flags = 16, Me(L, _);
  }, ie = (f, _, E, P = !1, S = !1, N = 0) => {
    for (let O = N; O < f.length; O++)
      ze(f[O], _, E, P, S);
  }, Ze = (f) => {
    if (f.shapeFlag & 6)
      return Ze(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const _ = w(f.anchor || f.el), E = _ && _[Ml];
    return E ? w(E) : _;
  }, Lt = (f, _, E) => {
    const P = f && _._vnode ? void 0 : f && f.component ? f.component.uid : Vd();
    Oh(() => {
      f == null ? _._vnode && ze(_._vnode, null, null, !0) : T(
        _._vnode || null,
        f,
        _,
        null,
        null,
        null,
        E
      ), _._vnode = f;
    }, P);
  }, je = {
    p: T,
    um: ze,
    m: _t,
    r: qr,
    mt: Ne,
    mc: u,
    pc: se,
    pbc: b,
    n: Ze,
    o: t
  };
  return {
    render: Lt,
    hydrate: void 0,
    createApp: fd(Lt)
  };
}
function Ei({ type: t, props: e }, n) {
  return n === "svg" && t === "foreignObject" || n === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : n;
}
function _n({ effect: t, job: e }, n) {
  n ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function xd(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function Vo(t, e, n = !1) {
  const r = t.children, s = e.children;
  if (K(r) && K(s))
    for (let i = 0; i < r.length; i++) {
      const o = r[i];
      let a = s[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = s[i] = St(s[i]), a.el = o.el), !n && a.patchFlag !== -2 && Vo(o, a)), a.type === ri && (a.patchFlag === -1 && (a = s[i] = St(a)), a.el = o.el), a.type === ls && (a = s[i] = St(a), a.el = o.el, a.anchor = o.anchor), a.type === gt && !a.el && (a.el = o.el);
    }
}
function Nd(t) {
  const e = t.slice(), n = [0];
  let r, s, i, o, a;
  const c = t.length;
  for (r = 0; r < c; r++) {
    const l = t[r];
    if (l !== 0) {
      if (s = n[n.length - 1], t[s] < l) {
        e[r] = s, n.push(r);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        a = i + o >> 1, t[n[a]] < l ? i = a + 1 : o = a;
      l < t[n[i]] && (i > 0 && (e[r] = n[i - 1]), n[i] = r);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = e[o];
  return n;
}
function nu(t) {
  const e = t.subTree.component;
  if (e)
    return e.asyncDep && !e.asyncResolved ? e : nu(e);
}
function $a(t) {
  if (t)
    for (let e = 0; e < t.length; e++)
      t[e].flags |= 8;
}
function yr(t) {
  if (t.placeholder)
    return t.placeholder;
  const e = t.component;
  if (e)
    return yr(e.subTree);
  const n = t.suspense;
  return n && n.activeBranch ? yr(n.activeBranch) : null;
}
const ru = (t) => t.__isSuspense, Pd = /* @__PURE__ */ Symbol("_deferredEnter");
function Rd(t, e) {
  e && e.pendingBranch ? K(t) ? e.effects.push(...t) : e.effects.push(t) : Dh(t);
}
const Ae = /* @__PURE__ */ Symbol.for("v-fgt"), ri = /* @__PURE__ */ Symbol.for("v-txt"), gt = /* @__PURE__ */ Symbol.for("v-cmt"), ls = /* @__PURE__ */ Symbol.for("v-stc"), An = [];
let qe = null;
function oe(t = !1) {
  An.push(qe = t ? null : []);
}
function su() {
  An.pop(), qe = An[An.length - 1] || null;
}
let Sr = 1;
function ja(t, e = !1) {
  Sr += t, t < 0 && qe && e && (qe.hasOnce = !0);
}
function iu(t) {
  return t.dynamicChildren = Sr > 0 ? qe || In : null, su(), Sr > 0 && qe && qe.push(t), t;
}
function le(t, e, n, r, s, i) {
  return iu(
    z(
      t,
      e,
      n,
      r,
      s,
      i,
      !0
    )
  );
}
function ou(t, e, n, r, s) {
  return iu(
    Zt(
      t,
      e,
      n,
      r,
      s,
      !0
    )
  );
}
function Mo(t) {
  return t ? t.__v_isVNode === !0 : !1;
}
function ir(t, e) {
  return t.type === e.type && t.key === e.key;
}
const au = ({ key: t }) => t ?? null, us = ({
  ref: t,
  ref_key: e,
  ref_for: n
}) => (typeof t == "number" && (t = "" + t), t != null ? be(t) || /* @__PURE__ */ Oe(t) || Y(t) ? { i: nt, r: t, k: e, f: !!n } : t : null);
function z(t, e = null, n = null, r = 0, s = null, i = t === Ae ? 0 : 1, o = !1, a = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t,
    props: e,
    key: e && au(e),
    ref: e && us(e),
    scopeId: Dl,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: r,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: nt
  };
  return a ? (xs(c, n), i & 128 && t.normalize(c)) : n && (c.shapeFlag |= be(n) ? 8 : 16), Sr > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  qe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && qe.push(c), c;
}
const Zt = Cd;
function Cd(t, e = null, n = null, r = 0, s = null, i = !1) {
  if ((!t || t === rd) && (t = gt), Mo(t)) {
    const a = qn(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    if (n && xs(a, n), Sr > 0 && !i && qe) {
      const c = a.shapeFlag & 6 ? qe.indexOf(t) : -1;
      c > -1 ? qe[c] = a : qe.push(a);
    }
    return a.patchFlag = -2, a;
  }
  if (Hd(t) && (t = t.__vccOpts), e) {
    e = kd(e);
    let { class: a, style: c } = e;
    a && !be(a) && (e.class = Qs(a)), he(c) && (/* @__PURE__ */ Ro(c) && !K(c) && (c = Te({}, c)), e.style = wo(c));
  }
  const o = be(t) ? 1 : ru(t) ? 128 : ti(t) ? 64 : he(t) ? 4 : Y(t) ? 2 : 0;
  return z(
    t,
    e,
    n,
    r,
    s,
    o,
    i,
    !0
  );
}
function kd(t) {
  return t ? /* @__PURE__ */ Ro(t) ? Te({}, t) : Yl(t) ? Te({}, t[fu] || t) : t : null;
}
function qn(t, e, n = !1, r = !1) {
  const { props: s, ref: i, patchFlag: o, children: a, transition: c } = t, l = e ? Dd(s || {}, e) : s, h = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t.type,
    props: l,
    key: l && au(l),
    ref: e && e.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? K(i) ? i.concat(us(e)) : [i, us(e)] : us(e)
    ) : i,
    scopeId: t.scopeId,
    slotScopeIds: t.slotScopeIds,
    children: a,
    target: t.target,
    targetStart: t.targetStart,
    targetAnchor: t.targetAnchor,
    staticCount: t.staticCount,
    shapeFlag: t.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: e && t.type !== Ae ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: t.dynamicProps,
    dynamicChildren: t.dynamicChildren,
    appContext: t.appContext,
    dirs: t.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: t.component,
    suspense: t.suspense,
    ssContent: t.ssContent && qn(t.ssContent),
    ssFallback: t.ssFallback && qn(t.ssFallback),
    placeholder: t.placeholder,
    el: t.el,
    anchor: t.anchor,
    ctx: t.ctx,
    ce: t.ce,
    cacheIndex: t.cacheIndex
  };
  return c && r && pr(
    h,
    c.clone(h)
  ), h;
}
function $n(t = " ", e = 0) {
  return Zt(ri, null, t, e);
}
function Ve(t = "", e = !1) {
  return e ? (oe(), ou(gt, null, t)) : Zt(gt, null, t);
}
function Tt(t) {
  return t == null || typeof t == "boolean" ? Zt(gt) : K(t) ? Zt(
    Ae,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : Mo(t) ? St(t) : Zt(ri, null, String(t));
}
function St(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : qn(t);
}
function xs(t, e) {
  let n = 0;
  const { shapeFlag: r } = t;
  if (e == null)
    e = null;
  else if (K(e))
    n = 16;
  else if (typeof e == "object")
    if (r & 65) {
      const s = e.default;
      s && (s._c && (s._d = !1), xs(t, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = e._;
      !s && !Yl(e) ? e._ctx = nt : s === 3 && nt && (nt.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else if (Y(e)) {
    if (r & 65) {
      xs(t, { default: e });
      return;
    }
    e = { default: e, _ctx: nt }, n = 32;
  } else
    e = String(e), r & 64 ? (n = 16, e = [$n(e)]) : n = 8;
  t.children = e, t.shapeFlag |= n;
}
function Dd(...t) {
  const e = {};
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    for (const s in r)
      if (s === "class")
        e.class !== r.class && (e.class = Qs([e.class, r.class]));
      else if (s === "style")
        e.style = wo([e.style, r.style]);
      else if (Js(s)) {
        const i = e[s], o = r[s];
        o && i !== o && !(K(i) && i.includes(o)) ? e[s] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Ys(s) && (e[s] = o);
      } else s !== "" && (e[s] = r[s]);
  }
  return e;
}
function vt(t, e, n, r = null) {
  pt(t, e, 7, [
    n,
    r
  ]);
}
const Od = /* @__PURE__ */ zl();
let cu = 0;
function Vd() {
  return cu;
}
function Md(t, e, n) {
  const r = t.type, s = (e ? e.appContext : t.appContext) || Od, i = {
    uid: cu++,
    vnode: t,
    type: r,
    parent: e,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new ul(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: e ? e.provides : Object.create(s.provides),
    ids: e ? e.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Zl(r, s),
    emitsOptions: Wl(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: fe,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: fe,
    data: fe,
    props: fe,
    attrs: fe,
    slots: fe,
    refs: fe,
    setupState: fe,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = e ? e.root : i, i.emit = dd.bind(null, i), t.ce && t.ce(i), i;
}
let Fe = null;
const Ud = () => Fe || nt;
let Ns, Ar;
{
  const t = Zs(), e = (n, r) => {
    let s;
    return (s = t[n]) || (s = t[n] = []), s.push(r), (i) => {
      s.length > 1 ? s.forEach((o) => o(i)) : s[0](i);
    };
  };
  Ns = e(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Fe = n
  ), Ar = e(
    "__VUE_SSR_SETTERS__",
    (n) => xr = n
  );
}
const $r = (t) => {
  const e = Fe;
  return Ns(t), t.scope.on(), () => {
    t.scope.off(), Ns(e);
  };
}, Ha = () => {
  Fe && Fe.scope.off(), Ns(null);
};
function lu(t) {
  return t.vnode.shapeFlag & 4;
}
let xr = !1;
function Ld(t, e = !1, n = !1) {
  e && Ar(e);
  const { props: r, children: s } = t.vnode, i = lu(t);
  bd(t, r, i, e), Ed(t, s, n || e);
  const o = i ? Fd(t, e) : void 0;
  return e && Ar(!1), o;
}
function Fd(t, e) {
  const n = t.type;
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, sd);
  const { setup: r } = n;
  if (r) {
    Ct();
    const s = t.setupContext = r.length > 1 ? jd(t) : null, i = $r(t), o = Fr(
      r,
      t,
      0,
      [
        t.props,
        s
      ]
    ), a = tl(o);
    if (kt(), i(), (a || t.sp) && !mr(t) && Ll(t), a) {
      if (o.then(Ha, Ha), e)
        return o.then((c) => {
          Ar(!0);
          try {
            Ba(t, c, e);
          } finally {
            Ar(!1);
          }
        }).catch((c) => {
          ei(c, t, 0, void 0, !0), t.ssrRender = (l, h) => h("<!---->");
        });
      t.asyncDep = o;
    } else
      Ba(t, o);
  } else
    uu(t);
}
function Ba(t, e, n) {
  Y(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : he(e) && (t.setupState = xl(e)), uu(t);
}
function uu(t, e, n) {
  const r = t.type;
  t.render || (t.render = r.render || xt);
  {
    const s = $r(t);
    Ct();
    try {
      id(t);
    } finally {
      kt(), s();
    }
  }
}
const fu = /* @__PURE__ */ Symbol(), $d = {
  get(t, e) {
    return ke(t, "get", ""), e === fu ? t : t[e];
  }
};
function jd(t) {
  const e = (n) => {
    t.exposed = n || {};
  };
  return {
    attrs: new Proxy(t.attrs, $d),
    slots: t.slots,
    emit: t.emit,
    expose: e
  };
}
function si(t) {
  return t.exposed ? t.exposeProxy || (t.exposeProxy = new Proxy(xl(Ih(t.exposed)), {
    get(e, n) {
      if (n in e)
        return e[n];
      if (n in _r)
        return _r[n](t);
    },
    has(e, n) {
      return n in e || n in _r;
    }
  })) : t.proxy;
}
function Hd(t) {
  return Y(t) && "__vccOpts" in t;
}
const fs = (t, e) => /* @__PURE__ */ xh(t, e, xr), Bd = "3.5.48";
let eo;
const za = typeof window < "u" && window.trustedTypes;
if (za)
  try {
    eo = /* @__PURE__ */ za.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch {
  }
const hu = eo ? (t) => eo.createHTML(t) : (t) => t, zd = "http://www.w3.org/2000/svg", Wd = "http://www.w3.org/1998/Math/MathML", jt = typeof document < "u" ? document : null, Wa = jt && /* @__PURE__ */ jt.createElement("template"), Kd = {
  insert: (t, e, n) => {
    e.insertBefore(t, n || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, n, r) => {
    const s = e === "svg" ? jt.createElementNS(zd, t) : e === "mathml" ? jt.createElementNS(Wd, t) : n ? jt.createElement(t, { is: n }) : jt.createElement(t);
    return t === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (t) => jt.createTextNode(t),
  createComment: (t) => jt.createComment(t),
  setText: (t, e) => {
    t.nodeValue = e;
  },
  setElementText: (t, e) => {
    t.textContent = e;
  },
  parentNode: (t) => t.parentNode,
  nextSibling: (t) => t.nextSibling,
  querySelector: (t) => jt.querySelector(t),
  setScopeId(t, e) {
    t.setAttribute(e, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(t, e, n, r, s, i) {
    const o = n ? n.previousSibling : e.lastChild;
    if (s && (s === i || s.nextSibling))
      for (; e.insertBefore(s.cloneNode(!0), n), !(s === i || !(s = s.nextSibling)); )
        ;
    else {
      Wa.innerHTML = hu(
        r === "svg" ? `<svg>${t}</svg>` : r === "mathml" ? `<math>${t}</math>` : t
      );
      const a = Wa.content;
      if (r === "svg" || r === "mathml") {
        const c = a.firstChild;
        for (; c.firstChild; )
          a.appendChild(c.firstChild);
        a.removeChild(c);
      }
      e.insertBefore(a, n);
    }
    return [
      // first
      o ? o.nextSibling : e.firstChild,
      // last
      n ? n.previousSibling : e.lastChild
    ];
  }
}, Gd = /* @__PURE__ */ Symbol("_vtc");
function qd(t, e, n) {
  const r = t[Gd];
  r && (e = (e ? [e, ...r] : [...r]).join(" ")), e == null ? t.removeAttribute("class") : n ? t.setAttribute("class", e) : t.className = e;
}
const Ka = /* @__PURE__ */ Symbol("_vod"), Jd = /* @__PURE__ */ Symbol("_vsh"), Yd = /* @__PURE__ */ Symbol(""), Xd = /(?:^|;)\s*display\s*:/;
function Zd(t, e, n) {
  const r = t.style, s = be(n);
  let i = !1;
  if (n && !s) {
    if (e)
      if (be(e))
        for (const o of e.split(";")) {
          const a = o.slice(0, o.indexOf(":")).trim();
          n[a] == null && lr(r, a, "");
        }
      else
        for (const o in e)
          n[o] == null && lr(r, o, "");
    for (const o in n) {
      o === "display" && (i = !0);
      const a = n[o];
      a != null ? ep(
        t,
        o,
        !be(e) && e ? e[o] : void 0,
        a
      ) || lr(r, o, a) : lr(r, o, "");
    }
  } else if (s) {
    if (e !== n) {
      const o = r[Yd];
      o && (n += ";" + o), r.cssText = n, i = Xd.test(n);
    }
  } else e && t.removeAttribute("style");
  Ka in t && ((!s || e !== n) && (t[Ka] = i ? r.display : ""), t[Jd] && (r.display = "none"));
}
const Qr = /\s*!important$/;
function lr(t, e, n) {
  if (K(n))
    n.forEach((r) => lr(t, e, r));
  else if (n == null && (n = ""), e.startsWith("--"))
    Qr.test(n) ? t.setProperty(e, n.replace(Qr, ""), "important") : t.setProperty(e, n);
  else {
    const r = Qd(t, e);
    Qr.test(n) ? t.setProperty(
      Mn(r),
      n.replace(Qr, ""),
      "important"
    ) : t[r] = n;
  }
}
const Ga = ["Webkit", "Moz", "ms"], Ti = {};
function Qd(t, e) {
  const n = Ti[e];
  if (n)
    return n;
  let r = ut(e);
  if (r !== "filter" && r in t)
    return Ti[e] = r;
  r = sl(r);
  for (let s = 0; s < Ga.length; s++) {
    const i = Ga[s] + r;
    if (i in t)
      return Ti[e] = i;
  }
  return e;
}
function ep(t, e, n, r) {
  return t.tagName === "TEXTAREA" && (e === "width" || e === "height") && be(r) && n === r;
}
const qa = "http://www.w3.org/1999/xlink";
function Ja(t, e, n, r, s, i = eh(e)) {
  r && e.startsWith("xlink:") ? n == null ? t.removeAttributeNS(qa, e.slice(6, e.length)) : t.setAttributeNS(qa, e, n) : n == null || i && !ol(n) ? t.removeAttribute(e) : t.setAttribute(
    e,
    i ? "" : Rt(n) ? String(n) : n
  );
}
function Ya(t, e, n, r, s) {
  if (e === "innerHTML" || e === "textContent") {
    n != null && (t[e] = e === "innerHTML" ? hu(n) : n);
    return;
  }
  const i = t.tagName;
  if (e === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const a = i === "OPTION" ? t.getAttribute("value") || "" : t.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      t.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== c || !("_value" in t)) && (t.value = c), n == null && t.removeAttribute(e), t._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const a = typeof t[e];
    a === "boolean" ? n = ol(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
  }
  try {
    t[e] = n;
  } catch {
  }
  o && t.removeAttribute(s || e);
}
function wn(t, e, n, r) {
  t.addEventListener(e, n, r);
}
function tp(t, e, n, r) {
  t.removeEventListener(e, n, r);
}
const Xa = /* @__PURE__ */ Symbol("_vei");
function np(t, e, n, r, s = null) {
  const i = t[Xa] || (t[Xa] = {}), o = i[e];
  if (r && o)
    o.value = r;
  else {
    const [a, c] = ip(e);
    if (r) {
      const l = i[e] = cp(
        r,
        s
      );
      wn(t, a, l, c);
    } else o && (tp(t, a, o, c), i[e] = void 0);
  }
}
const rp = /(Once|Passive|Capture)$/, sp = /^on:?(?:Once|Passive|Capture)$/;
function ip(t) {
  let e, n;
  for (; (n = t.match(rp)) && !sp.test(t); )
    e || (e = {}), t = t.slice(0, t.length - n[1].length), e[n[1].toLowerCase()] = !0;
  return [t[2] === ":" ? t.slice(3) : Mn(t.slice(2)), e];
}
let Si = 0;
const op = /* @__PURE__ */ Promise.resolve(), ap = () => Si || (op.then(() => Si = 0), Si = Date.now());
function cp(t, e) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (K(s)) {
      const i = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        i.call(r), r._stopped = !0;
      };
      const o = s.slice(), a = [r];
      for (let c = 0; c < o.length && !r._stopped; c++) {
        const l = o[c];
        l && pt(
          l,
          e,
          5,
          a
        );
      }
    } else
      pt(
        s,
        e,
        5,
        [r]
      );
  };
  return n.value = t, n.attached = ap(), n;
}
const Za = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // lowercase letter
t.charCodeAt(2) > 96 && t.charCodeAt(2) < 123, lp = (t, e, n, r, s, i) => {
  const o = s === "svg";
  e === "class" ? qd(t, r, o) : e === "style" ? Zd(t, n, r) : Js(e) ? Ys(e) || np(t, e, n, r, i) : (e[0] === "." ? (e = e.slice(1), !0) : e[0] === "^" ? (e = e.slice(1), !1) : up(t, e, r, o)) ? (Ya(t, e, r), !t.tagName.includes("-") && (e === "value" || e === "checked" || e === "selected") && Ja(t, e, r, o, i, e !== "value")) : /* #11081 force set props for possible async custom element */ t._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (fp(t, e) || // @ts-expect-error _def is private
  t._def.__asyncLoader && (/[A-Z]/.test(e) || !be(r))) ? Ya(t, ut(e), r, i, e) : (e === "true-value" ? t._trueValue = r : e === "false-value" && (t._falseValue = r), Ja(t, e, r, o));
};
function up(t, e, n, r) {
  if (r)
    return !!(e === "innerHTML" || e === "textContent" || e in t && Za(e) && Y(n));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "sandbox" && t.tagName === "IFRAME" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const s = t.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Za(e) && be(n) ? !1 : e in t;
}
function fp(t, e) {
  const n = (
    // @ts-expect-error _def is private
    t._def.props
  );
  if (!n)
    return !1;
  const r = ut(e);
  return Array.isArray(n) ? n.some((s) => ut(s) === r) : Object.keys(n).some((s) => ut(s) === r);
}
const Ps = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return K(e) ? (n) => os(e, n) : e;
};
function hp(t) {
  t.target.composing = !0;
}
function Qa(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const En = /* @__PURE__ */ Symbol("_assign"), es = /* @__PURE__ */ Symbol("_initialValue");
function Ai(t, e, n) {
  return e && (t = t.trim()), n && (t = vo(t)), t;
}
const dp = {
  created(t, { modifiers: { lazy: e, trim: n, number: r } }, s) {
    t.parentNode && (t.type === "text" ? t[es] = t.defaultValue.replace(/[\r\n]/g, "") : t.type === "textarea" && (t[es] = t.defaultValue.replace(/\r\n?/g, `
`))), t[En] = Ps(s);
    const i = r || s.props && s.props.type === "number";
    wn(t, e ? "change" : "input", (o) => {
      o.target.composing || t[En](Ai(t.value, n, i));
    }), (n || i) && wn(t, "change", () => {
      t.value = Ai(t.value, n, i);
    }), e || (wn(t, "compositionstart", hp), wn(t, "compositionend", Qa), wn(t, "change", Qa));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e, modifiers: { trim: n, number: r } }) {
    const s = e ?? "", i = t[es];
    delete t[es], i !== void 0 && (t.type === "text" || t.type === "textarea") && t.value !== i ? t[En](Ai(t.value, n, r)) : t.value = s;
  },
  beforeUpdate(t, { value: e, oldValue: n, modifiers: { lazy: r, trim: s, number: i } }, o) {
    if (t[En] = Ps(o), t.composing) return;
    const a = (i || t.type === "number") && !/^0\d/.test(t.value) ? vo(t.value) : t.value, c = e ?? "";
    if (a === c)
      return;
    const l = t.getRootNode();
    (l instanceof Document || l instanceof ShadowRoot) && l.activeElement === t && t.type !== "range" && (r && e === n || s && t.value.trim() === c) || (t.value = c);
  }
}, pp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(t, e, n) {
    t[En] = Ps(n), wn(t, "change", () => {
      const r = t._modelValue, s = gp(t), i = t.checked, o = t[En];
      if (K(r)) {
        const a = al(r, s), c = a !== -1;
        if (i && !c)
          o(r.concat(s));
        else if (!i && c) {
          const l = [...r];
          l.splice(a, 1), o(l);
        }
      } else if (Kn(r)) {
        const a = new Set(r);
        i ? a.add(s) : a.delete(s), o(a);
      } else
        o(du(t, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ec,
  beforeUpdate(t, e, n) {
    t[En] = Ps(n), ec(t, e, n);
  }
};
function ec(t, { value: e, oldValue: n }, r) {
  t._modelValue = e;
  let s;
  if (K(e))
    s = al(e, r.props.value) > -1;
  else if (Kn(e))
    s = e.has(r.props.value);
  else {
    if (e === n) return;
    s = er(e, du(t, !0));
  }
  t.checked !== s && (t.checked = s);
}
function gp(t) {
  return "_value" in t ? t._value : t.value;
}
function du(t, e) {
  const n = e ? "_trueValue" : "_falseValue";
  return n in t ? t[n] : e;
}
const mp = ["ctrl", "shift", "alt", "meta"], _p = {
  stop: (t) => t.stopPropagation(),
  prevent: (t) => t.preventDefault(),
  self: (t) => t.target !== t.currentTarget,
  ctrl: (t) => !t.ctrlKey,
  shift: (t) => !t.shiftKey,
  alt: (t) => !t.altKey,
  meta: (t) => !t.metaKey,
  left: (t) => "button" in t && t.button !== 0,
  middle: (t) => "button" in t && t.button !== 1,
  right: (t) => "button" in t && t.button !== 2,
  exact: (t, e) => mp.some((n) => t[`${n}Key`] && !e.includes(n))
}, yp = (t, e) => {
  if (!t) return t;
  const n = t._withMods || (t._withMods = {}), r = e.join(".");
  return n[r] || (n[r] = ((s, ...i) => {
    for (let o = 0; o < e.length; o++) {
      const a = _p[e[o]];
      if (a && a(s, e)) return;
    }
    return t(s, ...i);
  }));
}, bp = /* @__PURE__ */ Te({ patchProp: lp }, Kd);
let tc;
function vp() {
  return tc || (tc = Sd(bp));
}
const wp = ((...t) => {
  const e = vp().createApp(...t), { mount: n } = e;
  return e.mount = (r) => {
    const s = Ep(r);
    if (!s) return;
    const i = e._component;
    !Y(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const o = n(s, !1, Ip(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o;
  }, e;
});
function Ip(t) {
  if (t instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && t instanceof MathMLElement)
    return "mathml";
}
function Ep(t) {
  return be(t) ? document.querySelector(t) : t;
}
const Tp = () => {
};
const pu = function(t) {
  const e = [];
  let n = 0;
  for (let r = 0; r < t.length; r++) {
    let s = t.charCodeAt(r);
    s < 128 ? e[n++] = s : s < 2048 ? (e[n++] = s >> 6 | 192, e[n++] = s & 63 | 128) : (s & 64512) === 55296 && r + 1 < t.length && (t.charCodeAt(r + 1) & 64512) === 56320 ? (s = 65536 + ((s & 1023) << 10) + (t.charCodeAt(++r) & 1023), e[n++] = s >> 18 | 240, e[n++] = s >> 12 & 63 | 128, e[n++] = s >> 6 & 63 | 128, e[n++] = s & 63 | 128) : (e[n++] = s >> 12 | 224, e[n++] = s >> 6 & 63 | 128, e[n++] = s & 63 | 128);
  }
  return e;
}, Sp = function(t) {
  const e = [];
  let n = 0, r = 0;
  for (; n < t.length; ) {
    const s = t[n++];
    if (s < 128)
      e[r++] = String.fromCharCode(s);
    else if (s > 191 && s < 224) {
      const i = t[n++];
      e[r++] = String.fromCharCode((s & 31) << 6 | i & 63);
    } else if (s > 239 && s < 365) {
      const i = t[n++], o = t[n++], a = t[n++], c = ((s & 7) << 18 | (i & 63) << 12 | (o & 63) << 6 | a & 63) - 65536;
      e[r++] = String.fromCharCode(55296 + (c >> 10)), e[r++] = String.fromCharCode(56320 + (c & 1023));
    } else {
      const i = t[n++], o = t[n++];
      e[r++] = String.fromCharCode((s & 15) << 12 | (i & 63) << 6 | o & 63);
    }
  }
  return e.join("");
}, gu = {
  /**
   * Maps bytes to characters.
   */
  byteToCharMap_: null,
  /**
   * Maps characters to bytes.
   */
  charToByteMap_: null,
  /**
   * Maps bytes to websafe characters.
   * @private
   */
  byteToCharMapWebSafe_: null,
  /**
   * Maps websafe characters to bytes.
   * @private
   */
  charToByteMapWebSafe_: null,
  /**
   * Our default alphabet, shared between
   * ENCODED_VALS and ENCODED_VALS_WEBSAFE
   */
  ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  /**
   * Our default alphabet. Value 64 (=) is special; it means "nothing."
   */
  get ENCODED_VALS() {
    return this.ENCODED_VALS_BASE + "+/=";
  },
  /**
   * Our websafe alphabet.
   */
  get ENCODED_VALS_WEBSAFE() {
    return this.ENCODED_VALS_BASE + "-_.";
  },
  /**
   * Whether this browser supports the atob and btoa functions. This extension
   * started at Mozilla but is now implemented by many browsers. We use the
   * ASSUME_* variables to avoid pulling in the full useragent detection library
   * but still allowing the standard per-browser compilations.
   *
   */
  HAS_NATIVE_SUPPORT: typeof atob == "function",
  /**
   * Base64-encode an array of bytes.
   *
   * @param input An array of bytes (numbers with
   *     value in [0, 255]) to encode.
   * @param webSafe Boolean indicating we should use the
   *     alternative alphabet.
   * @return The base64 encoded string.
   */
  encodeByteArray(t, e) {
    if (!Array.isArray(t))
      throw Error("encodeByteArray takes an array as a parameter");
    this.init_();
    const n = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, r = [];
    for (let s = 0; s < t.length; s += 3) {
      const i = t[s], o = s + 1 < t.length, a = o ? t[s + 1] : 0, c = s + 2 < t.length, l = c ? t[s + 2] : 0, h = i >> 2, g = (i & 3) << 4 | a >> 4;
      let w = (a & 15) << 2 | l >> 6, x = l & 63;
      c || (x = 64, o || (w = 64)), r.push(n[h], n[g], n[w], n[x]);
    }
    return r.join("");
  },
  /**
   * Base64-encode a string.
   *
   * @param input A string to encode.
   * @param webSafe If true, we should use the
   *     alternative alphabet.
   * @return The base64 encoded string.
   */
  encodeString(t, e) {
    return this.HAS_NATIVE_SUPPORT && !e ? btoa(t) : this.encodeByteArray(pu(t), e);
  },
  /**
   * Base64-decode a string.
   *
   * @param input to decode.
   * @param webSafe True if we should use the
   *     alternative alphabet.
   * @return string representing the decoded value.
   */
  decodeString(t, e) {
    return this.HAS_NATIVE_SUPPORT && !e ? atob(t) : Sp(this.decodeStringToByteArray(t, e));
  },
  /**
   * Base64-decode a string.
   *
   * In base-64 decoding, groups of four characters are converted into three
   * bytes.  If the encoder did not apply padding, the input length may not
   * be a multiple of 4.
   *
   * In this case, the last group will have fewer than 4 characters, and
   * padding will be inferred.  If the group has one or two characters, it decodes
   * to one byte.  If the group has three characters, it decodes to two bytes.
   *
   * @param input Input to decode.
   * @param webSafe True if we should use the web-safe alphabet.
   * @return bytes representing the decoded value.
   */
  decodeStringToByteArray(t, e) {
    this.init_();
    const n = e ? this.charToByteMapWebSafe_ : this.charToByteMap_, r = [];
    for (let s = 0; s < t.length; ) {
      const i = n[t.charAt(s++)], a = s < t.length ? n[t.charAt(s)] : 0;
      ++s;
      const l = s < t.length ? n[t.charAt(s)] : 64;
      ++s;
      const g = s < t.length ? n[t.charAt(s)] : 64;
      if (++s, i == null || a == null || l == null || g == null)
        throw new Ap();
      const w = i << 2 | a >> 4;
      if (r.push(w), l !== 64) {
        const x = a << 4 & 240 | l >> 2;
        if (r.push(x), g !== 64) {
          const I = l << 6 & 192 | g;
          r.push(I);
        }
      }
    }
    return r;
  },
  /**
   * Lazy static initialization function. Called before
   * accessing any of the static map variables.
   * @private
   */
  init_() {
    if (!this.byteToCharMap_) {
      this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
      for (let t = 0; t < this.ENCODED_VALS.length; t++)
        this.byteToCharMap_[t] = this.ENCODED_VALS.charAt(t), this.charToByteMap_[this.byteToCharMap_[t]] = t, this.byteToCharMapWebSafe_[t] = this.ENCODED_VALS_WEBSAFE.charAt(t), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]] = t, t >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)] = t, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)] = t);
    }
  }
};
class Ap extends Error {
  constructor() {
    super(...arguments), this.name = "DecodeBase64StringError";
  }
}
const xp = function(t) {
  const e = pu(t);
  return gu.encodeByteArray(e, !0);
}, Rs = function(t) {
  return xp(t).replace(/\./g, "");
}, mu = function(t) {
  try {
    return gu.decodeString(t, !0);
  } catch (e) {
    console.error("base64Decode failed: ", e);
  }
  return null;
};
function Np() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unable to locate global object.");
}
const Pp = () => Np().__FIREBASE_DEFAULTS__, Rp = () => {
  if (typeof process > "u" || typeof process.env > "u")
    return;
  const t = process.env.__FIREBASE_DEFAULTS__;
  if (t)
    return JSON.parse(t);
}, Cp = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i, kp = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i, nc = /* @__PURE__ */ new Set();
function xi(t) {
  nc.has(t) || (nc.add(t), console.warn(`[@firebase/util] ${t}`));
}
function Dp(t) {
  if (typeof t != "string")
    return !1;
  const e = kp.exec(t);
  if (!e)
    return !1;
  const n = Number(e[1]);
  return n >= 1 && n <= 65535;
}
function Op(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return;
  const e = t;
  if ("forceEnvironment" in e && (xi("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."), delete e.forceEnvironment), "emulatorHosts" in e) {
    const n = typeof location < "u" && location ? location.hostname : document.location?.hostname;
    if (!n || !Cp.test(n))
      xi(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${n || "unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`), delete e.emulatorHosts;
    else if (!e.emulatorHosts || typeof e.emulatorHosts != "object" || Array.isArray(e.emulatorHosts))
      delete e.emulatorHosts;
    else {
      for (const r of Object.keys(e.emulatorHosts)) {
        const s = e.emulatorHosts[r];
        Dp(s) || (xi(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`), delete e.emulatorHosts[r]);
      }
      Object.keys(e.emulatorHosts).length === 0 && delete e.emulatorHosts;
    }
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
const Vp = () => {
  if (typeof document > "u")
    return;
  let t;
  try {
    t = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
  } catch {
    return;
  }
  const e = t && mu(t[1]);
  return e ? Op(JSON.parse(e)) : void 0;
}, Uo = () => {
  try {
    return Tp() || Pp() || Rp() || Vp();
  } catch (t) {
    console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);
    return;
  }
}, Mp = (t) => Uo()?.emulatorHosts?.[t], Up = (t) => {
  const e = Mp(t);
  if (!e)
    return;
  const n = e.lastIndexOf(":");
  if (n <= 0 || n + 1 === e.length)
    throw new Error(`Invalid host ${e} with no separate hostname and port!`);
  const r = parseInt(e.substring(n + 1), 10);
  return e[0] === "[" ? [e.substring(1, n - 1), r] : [e.substring(0, n), r];
}, _u = () => Uo()?.config, Lp = (t) => Uo()?.[`_${t}`];
class Fp {
  constructor() {
    this.reject = () => {
    }, this.resolve = () => {
    }, this.promise = new Promise((e, n) => {
      this.resolve = e, this.reject = n;
    });
  }
  /**
   * Our API internals are not promisified and cannot because our callback APIs have subtle expectations around
   * invoking promises inline, which Promises are forbidden to do. This method accepts an optional node-style callback
   * and returns a node-style callback which will resolve or reject the Deferred's promise.
   */
  wrapCallback(e) {
    return (n, r) => {
      n ? this.reject(n) : this.resolve(r), typeof e == "function" && (this.promise.catch(() => {
      }), e.length === 1 ? e(n) : e(n, r));
    };
  }
}
function $p(t, e) {
  if (t.uid)
    throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
  const n = {
    alg: "none",
    type: "JWT"
  }, r = e || "demo-project", s = t.iat || 0, i = t.sub || t.user_id;
  if (!i)
    throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");
  const o = {
    // Set all required fields to decent defaults
    iss: `https://securetoken.google.com/${r}`,
    aud: r,
    iat: s,
    exp: s + 3600,
    auth_time: s,
    sub: i,
    user_id: i,
    firebase: {
      sign_in_provider: "custom",
      identities: {}
    },
    // Override with user options
    ...t
  };
  return [
    Rs(JSON.stringify(n)),
    Rs(JSON.stringify(o)),
    ""
  ].join(".");
}
function $e() {
  return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "";
}
function jp() {
  return typeof window < "u" && // @ts-ignore Setting up an broadly applicable index signature for Window
  // just to deal with this case would probably be a bad idea.
  !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test($e());
}
function Hp() {
  return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers";
}
function Bp() {
  const t = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0;
  return typeof t == "object" && t.id !== void 0;
}
function zp() {
  return typeof navigator == "object" && navigator.product === "ReactNative";
}
function Wp() {
  const t = $e();
  return t.indexOf("MSIE ") >= 0 || t.indexOf("Trident/") >= 0;
}
function Kp() {
  try {
    return typeof indexedDB == "object";
  } catch {
    return !1;
  }
}
function Gp() {
  return new Promise((t, e) => {
    try {
      let n = !0;
      const r = "validate-browser-context-for-indexeddb-analytics-module", s = self.indexedDB.open(r);
      s.onsuccess = () => {
        s.result.close(), n || self.indexedDB.deleteDatabase(r), t(!0);
      }, s.onupgradeneeded = () => {
        n = !1;
      }, s.onerror = () => {
        e(s.error?.message || "");
      };
    } catch (n) {
      e(n);
    }
  });
}
const qp = "FirebaseError";
class Mt extends Error {
  constructor(e, n, r) {
    super(n), this.code = e, this.customData = r, this.name = qp, Object.setPrototypeOf(this, Mt.prototype), Error.captureStackTrace && Error.captureStackTrace(this, jr.prototype.create);
  }
}
class jr {
  constructor(e, n, r) {
    this.service = e, this.serviceName = n, this.errors = r;
  }
  create(e, ...n) {
    const r = n[0] || {}, s = `${this.service}/${e}`, i = this.errors[e], o = i ? Jp(i, r) : "Error", a = `${this.serviceName}: ${o} (${s}).`;
    return new Mt(s, a, r);
  }
}
function Jp(t, e) {
  try {
    let n = 0, r = "";
    for (; n < t.length; ) {
      const s = t.indexOf("{$", n);
      if (s === -1) {
        r += t.substring(n);
        break;
      }
      const i = t.indexOf("}", s + 2);
      if (i === -1) {
        r += t.substring(n);
        break;
      }
      const o = t.substring(s + 2, i), a = e[o];
      r += t.substring(n, s) + (a != null ? String(a) : `<${o}?>`), n = i + 1;
    }
    return r;
  } catch {
    return t;
  }
}
function Yp(t) {
  for (const e in t)
    if (Object.prototype.hasOwnProperty.call(t, e))
      return !1;
  return !0;
}
function Nr(t, e) {
  if (t === e)
    return !0;
  const n = Object.keys(t), r = Object.keys(e);
  for (const s of n) {
    if (!r.includes(s))
      return !1;
    const i = t[s], o = e[s];
    if (rc(i) && rc(o)) {
      if (!Nr(i, o))
        return !1;
    } else if (i !== o)
      return !1;
  }
  for (const s of r)
    if (!n.includes(s))
      return !1;
  return !0;
}
function rc(t) {
  return t !== null && typeof t == "object";
}
function Hr(t) {
  const e = [];
  for (const [n, r] of Object.entries(t))
    Array.isArray(r) ? r.forEach((s) => {
      e.push(encodeURIComponent(n) + "=" + encodeURIComponent(s));
    }) : e.push(encodeURIComponent(n) + "=" + encodeURIComponent(r));
  return e.length ? "&" + e.join("&") : "";
}
function Xp(t, e) {
  const n = new Zp(t, e);
  return n.subscribe.bind(n);
}
class Zp {
  /**
   * @param executor Function which can make calls to a single Observer
   *     as a proxy.
   * @param onNoObservers Callback when count of Observers goes to zero.
   */
  constructor(e, n) {
    this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = n, this.task.then(() => {
      e(this);
    }).catch((r) => {
      this.error(r);
    });
  }
  next(e) {
    this.forEachObserver((n) => {
      n.next(e);
    });
  }
  error(e) {
    this.forEachObserver((n) => {
      n.error(e);
    }), this.close(e);
  }
  complete() {
    this.forEachObserver((e) => {
      e.complete();
    }), this.close();
  }
  /**
   * Subscribe function that can be used to add an Observer to the fan-out list.
   *
   * - We require that no event is sent to a subscriber synchronously to their
   *   call to subscribe().
   */
  subscribe(e, n, r) {
    let s;
    if (e === void 0 && n === void 0 && r === void 0)
      throw new Error("Missing Observer.");
    Qp(e, [
      "next",
      "error",
      "complete"
    ]) ? s = e : s = {
      next: e,
      error: n,
      complete: r
    }, s.next === void 0 && (s.next = Ni), s.error === void 0 && (s.error = Ni), s.complete === void 0 && (s.complete = Ni);
    const i = this.unsubscribeOne.bind(this, this.observers.length);
    return this.finalized && this.task.then(() => {
      try {
        this.finalError ? s.error(this.finalError) : s.complete();
      } catch {
      }
    }), this.observers.push(s), i;
  }
  // Unsubscribe is synchronous - we guarantee that no events are sent to
  // any unsubscribed Observer.
  unsubscribeOne(e) {
    this.observers === void 0 || this.observers[e] === void 0 || (delete this.observers[e], this.observerCount -= 1, this.observerCount === 0 && this.onNoObservers !== void 0 && this.onNoObservers(this));
  }
  forEachObserver(e) {
    if (!this.finalized)
      for (let n = 0; n < this.observers.length; n++)
        this.sendOne(n, e);
  }
  // Call the Observer via one of it's callback function. We are careful to
  // confirm that the observe has not been unsubscribed since this asynchronous
  // function had been queued.
  sendOne(e, n) {
    this.task.then(() => {
      if (this.observers !== void 0 && this.observers[e] !== void 0)
        try {
          n(this.observers[e]);
        } catch (r) {
          typeof console < "u" && console.error && console.error(r);
        }
    });
  }
  close(e) {
    this.finalized || (this.finalized = !0, e !== void 0 && (this.finalError = e), this.task.then(() => {
      this.observers = void 0, this.onNoObservers = void 0;
    }));
  }
}
function Qp(t, e) {
  if (typeof t != "object" || t === null)
    return !1;
  for (const n of e)
    if (n in t && typeof t[n] == "function")
      return !0;
  return !1;
}
function Ni() {
}
function Be(t) {
  return t && t._delegate ? t._delegate : t;
}
function ii(t) {
  try {
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t).hostname : t).endsWith(".cloudworkstations.dev");
  } catch {
    return !1;
  }
}
async function eg(t) {
  return (await fetch(t, {
    credentials: "include"
  })).ok;
}
class Rn {
  /**
   *
   * @param name The public service name, e.g. app, auth, firestore, database
   * @param instanceFactory Service factory responsible for creating the public interface
   * @param type whether the service provided by the component is public or private
   */
  constructor(e, n, r) {
    this.name = e, this.instanceFactory = n, this.type = r, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null;
  }
  setInstantiationMode(e) {
    return this.instantiationMode = e, this;
  }
  setMultipleInstances(e) {
    return this.multipleInstances = e, this;
  }
  setServiceProps(e) {
    return this.serviceProps = e, this;
  }
  setInstanceCreatedCallback(e) {
    return this.onInstanceCreated = e, this;
  }
}
const bn = "[DEFAULT]";
class tg {
  constructor(e, n) {
    this.name = e, this.container = n, this.component = null, this.instances = /* @__PURE__ */ new Map(), this.instancesDeferred = /* @__PURE__ */ new Map(), this.instancesOptions = /* @__PURE__ */ new Map(), this.onInitCallbacks = /* @__PURE__ */ new Map();
  }
  /**
   * @param identifier A provider can provide multiple instances of a service
   * if this.component.multipleInstances is true.
   */
  get(e) {
    const n = this.normalizeInstanceIdentifier(e);
    if (!this.instancesDeferred.has(n)) {
      const r = new Fp();
      if (this.instancesDeferred.set(n, r), this.isInitialized(n) || this.shouldAutoInitialize())
        try {
          const s = this.getOrInitializeService({
            instanceIdentifier: n
          });
          s && r.resolve(s);
        } catch {
        }
    }
    return this.instancesDeferred.get(n).promise;
  }
  getImmediate(e) {
    const n = this.normalizeInstanceIdentifier(e?.identifier), r = e?.optional ?? !1;
    if (this.isInitialized(n) || this.shouldAutoInitialize())
      try {
        return this.getOrInitializeService({
          instanceIdentifier: n
        });
      } catch (s) {
        if (r)
          return null;
        throw s;
      }
    else {
      if (r)
        return null;
      throw Error(`Service ${this.name} is not available`);
    }
  }
  getComponent() {
    return this.component;
  }
  setComponent(e) {
    if (e.name !== this.name)
      throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
    if (this.component)
      throw Error(`Component for ${this.name} has already been provided`);
    if (this.component = e, !!this.shouldAutoInitialize()) {
      if (rg(e))
        try {
          this.getOrInitializeService({ instanceIdentifier: bn });
        } catch {
        }
      for (const [n, r] of this.instancesDeferred.entries()) {
        const s = this.normalizeInstanceIdentifier(n);
        try {
          const i = this.getOrInitializeService({
            instanceIdentifier: s
          });
          r.resolve(i);
        } catch {
        }
      }
    }
  }
  clearInstance(e = bn) {
    this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e);
  }
  // app.delete() will call this method on every provider to delete the services
  // TODO: should we mark the provider as deleted?
  async delete() {
    const e = Array.from(this.instances.values());
    await Promise.all([
      ...e.filter((n) => "INTERNAL" in n).map((n) => n.INTERNAL.delete()),
      ...e.filter((n) => "_delete" in n).map((n) => n._delete())
    ]);
  }
  isComponentSet() {
    return this.component != null;
  }
  isInitialized(e = bn) {
    return this.instances.has(e);
  }
  getOptions(e = bn) {
    return this.instancesOptions.get(e) || {};
  }
  initialize(e = {}) {
    const { options: n = {} } = e, r = this.normalizeInstanceIdentifier(e.instanceIdentifier);
    if (this.isInitialized(r))
      throw Error(`${this.name}(${r}) has already been initialized`);
    if (!this.isComponentSet())
      throw Error(`Component ${this.name} has not been registered yet`);
    const s = this.getOrInitializeService({
      instanceIdentifier: r,
      options: n
    });
    for (const [i, o] of this.instancesDeferred.entries()) {
      const a = this.normalizeInstanceIdentifier(i);
      r === a && o.resolve(s);
    }
    return s;
  }
  /**
   *
   * @param callback - a function that will be invoked  after the provider has been initialized by calling provider.initialize().
   * The function is invoked SYNCHRONOUSLY, so it should not execute any longrunning tasks in order to not block the program.
   *
   * @param identifier An optional instance identifier
   * @returns a function to unregister the callback
   */
  onInit(e, n) {
    const r = this.normalizeInstanceIdentifier(n), s = this.onInitCallbacks.get(r) ?? /* @__PURE__ */ new Set();
    s.add(e), this.onInitCallbacks.set(r, s);
    const i = this.instances.get(r);
    return i && e(i, r), () => {
      s.delete(e);
    };
  }
  /**
   * Invoke onInit callbacks synchronously
   * @param instance the service instance`
   */
  invokeOnInitCallbacks(e, n) {
    const r = this.onInitCallbacks.get(n);
    if (r)
      for (const s of r)
        try {
          s(e, n);
        } catch {
        }
  }
  getOrInitializeService({ instanceIdentifier: e, options: n = {} }) {
    let r = this.instances.get(e);
    if (!r && this.component && (r = this.component.instanceFactory(this.container, {
      instanceIdentifier: ng(e),
      options: n
    }), this.instances.set(e, r), this.instancesOptions.set(e, n), this.invokeOnInitCallbacks(r, e), this.component.onInstanceCreated))
      try {
        this.component.onInstanceCreated(this.container, e, r);
      } catch {
      }
    return r || null;
  }
  normalizeInstanceIdentifier(e = bn) {
    return this.component ? this.component.multipleInstances ? e : bn : e;
  }
  shouldAutoInitialize() {
    return !!this.component && this.component.instantiationMode !== "EXPLICIT";
  }
}
function ng(t) {
  return t === bn ? void 0 : t;
}
function rg(t) {
  return t.instantiationMode === "EAGER";
}
class sg {
  constructor(e) {
    this.name = e, this.providers = /* @__PURE__ */ new Map();
  }
  /**
   *
   * @param component Component being added
   * @param overwrite When a component with the same name has already been registered,
   * if overwrite is true: overwrite the existing component with the new component and create a new
   * provider with the new component. It can be useful in tests where you want to use different mocks
   * for different tests.
   * if overwrite is false: throw an exception
   */
  addComponent(e) {
    const n = this.getProvider(e.name);
    if (n.isComponentSet())
      throw new Error(`Component ${e.name} has already been registered with ${this.name}`);
    n.setComponent(e);
  }
  addOrOverwriteComponent(e) {
    this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e);
  }
  /**
   * getProvider provides a type safe interface where it can only be called with a field name
   * present in NameServiceMapping interface.
   *
   * Firebase SDKs providing services should extend NameServiceMapping interface to register
   * themselves.
   */
  getProvider(e) {
    if (this.providers.has(e))
      return this.providers.get(e);
    const n = new tg(e, this);
    return this.providers.set(e, n), n;
  }
  getProviders() {
    return Array.from(this.providers.values());
  }
}
var sc;
(function(t) {
  t.LAZY = "LAZY", t.EAGER = "EAGER", t.EXPLICIT = "EXPLICIT";
})(sc || (sc = {}));
var ic;
(function(t) {
  t.PUBLIC = "PUBLIC", t.PRIVATE = "PRIVATE", t.VERSION = "VERSION";
})(ic || (ic = {}));
var re;
(function(t) {
  t[t.DEBUG = 0] = "DEBUG", t[t.VERBOSE = 1] = "VERBOSE", t[t.INFO = 2] = "INFO", t[t.WARN = 3] = "WARN", t[t.ERROR = 4] = "ERROR", t[t.SILENT = 5] = "SILENT";
})(re || (re = {}));
const ig = {
  debug: re.DEBUG,
  verbose: re.VERBOSE,
  info: re.INFO,
  warn: re.WARN,
  error: re.ERROR,
  silent: re.SILENT
}, og = re.INFO, ag = {
  [re.DEBUG]: "log",
  [re.VERBOSE]: "log",
  [re.INFO]: "info",
  [re.WARN]: "warn",
  [re.ERROR]: "error"
}, cg = (t, e, ...n) => {
  if (e < t.logLevel)
    return;
  const r = (/* @__PURE__ */ new Date()).toISOString(), s = ag[e];
  if (s)
    console[s](`[${r}]  ${t.name}:`, ...n);
  else
    throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`);
};
class Lo {
  /**
   * Gives you an instance of a Logger to capture messages according to
   * Firebase's logging scheme.
   *
   * @param name The name that the logs will be associated with
   */
  constructor(e) {
    this.name = e, this._logLevel = og, this._logHandler = cg, this._userLogHandler = null;
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(e) {
    if (!(e in re))
      throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
    this._logLevel = e;
  }
  // Workaround for setter/getter having to be the same type.
  setLogLevel(e) {
    this._logLevel = typeof e == "string" ? ig[e] : e;
  }
  get logHandler() {
    return this._logHandler;
  }
  set logHandler(e) {
    if (typeof e != "function")
      throw new TypeError("Value assigned to `logHandler` must be a function");
    this._logHandler = e;
  }
  get userLogHandler() {
    return this._userLogHandler;
  }
  set userLogHandler(e) {
    this._userLogHandler = e;
  }
  /**
   * The functions below are all based on the `console` interface
   */
  debug(...e) {
    this._userLogHandler && this._userLogHandler(this, re.DEBUG, ...e), this._logHandler(this, re.DEBUG, ...e);
  }
  log(...e) {
    this._userLogHandler && this._userLogHandler(this, re.VERBOSE, ...e), this._logHandler(this, re.VERBOSE, ...e);
  }
  info(...e) {
    this._userLogHandler && this._userLogHandler(this, re.INFO, ...e), this._logHandler(this, re.INFO, ...e);
  }
  warn(...e) {
    this._userLogHandler && this._userLogHandler(this, re.WARN, ...e), this._logHandler(this, re.WARN, ...e);
  }
  error(...e) {
    this._userLogHandler && this._userLogHandler(this, re.ERROR, ...e), this._logHandler(this, re.ERROR, ...e);
  }
}
const lg = (t, e) => e.some((n) => t instanceof n);
let oc, ac;
function ug() {
  return oc || (oc = [
    IDBDatabase,
    IDBObjectStore,
    IDBIndex,
    IDBCursor,
    IDBTransaction
  ]);
}
function fg() {
  return ac || (ac = [
    IDBCursor.prototype.advance,
    IDBCursor.prototype.continue,
    IDBCursor.prototype.continuePrimaryKey
  ]);
}
const yu = /* @__PURE__ */ new WeakMap(), to = /* @__PURE__ */ new WeakMap(), bu = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Fo = /* @__PURE__ */ new WeakMap();
function hg(t) {
  const e = new Promise((n, r) => {
    const s = () => {
      t.removeEventListener("success", i), t.removeEventListener("error", o);
    }, i = () => {
      n(dn(t.result)), s();
    }, o = () => {
      r(t.error), s();
    };
    t.addEventListener("success", i), t.addEventListener("error", o);
  });
  return e.then((n) => {
    n instanceof IDBCursor && yu.set(n, t);
  }).catch(() => {
  }), Fo.set(e, t), e;
}
function dg(t) {
  if (to.has(t))
    return;
  const e = new Promise((n, r) => {
    const s = () => {
      t.removeEventListener("complete", i), t.removeEventListener("error", o), t.removeEventListener("abort", o);
    }, i = () => {
      n(), s();
    }, o = () => {
      r(t.error || new DOMException("AbortError", "AbortError")), s();
    };
    t.addEventListener("complete", i), t.addEventListener("error", o), t.addEventListener("abort", o);
  });
  to.set(t, e);
}
let no = {
  get(t, e, n) {
    if (t instanceof IDBTransaction) {
      if (e === "done")
        return to.get(t);
      if (e === "objectStoreNames")
        return t.objectStoreNames || bu.get(t);
      if (e === "store")
        return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
    }
    return dn(t[e]);
  },
  set(t, e, n) {
    return t[e] = n, !0;
  },
  has(t, e) {
    return t instanceof IDBTransaction && (e === "done" || e === "store") ? !0 : e in t;
  }
};
function pg(t) {
  no = t(no);
}
function gg(t) {
  return t === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype) ? function(e, ...n) {
    const r = t.call(Ri(this), e, ...n);
    return bu.set(r, e.sort ? e.sort() : [e]), dn(r);
  } : fg().includes(t) ? function(...e) {
    return t.apply(Ri(this), e), dn(yu.get(this));
  } : function(...e) {
    return dn(t.apply(Ri(this), e));
  };
}
function mg(t) {
  return typeof t == "function" ? gg(t) : (t instanceof IDBTransaction && dg(t), lg(t, ug()) ? new Proxy(t, no) : t);
}
function dn(t) {
  if (t instanceof IDBRequest)
    return hg(t);
  if (Pi.has(t))
    return Pi.get(t);
  const e = mg(t);
  return e !== t && (Pi.set(t, e), Fo.set(e, t)), e;
}
const Ri = (t) => Fo.get(t);
function _g(t, e, { blocked: n, upgrade: r, blocking: s, terminated: i } = {}) {
  const o = indexedDB.open(t, e), a = dn(o);
  return r && o.addEventListener("upgradeneeded", (c) => {
    r(dn(o.result), c.oldVersion, c.newVersion, dn(o.transaction), c);
  }), n && o.addEventListener("blocked", (c) => n(
    // Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
    c.oldVersion,
    c.newVersion,
    c
  )), a.then((c) => {
    i && c.addEventListener("close", () => i()), s && c.addEventListener("versionchange", (l) => s(l.oldVersion, l.newVersion, l));
  }).catch(() => {
  }), a;
}
const yg = ["get", "getKey", "getAll", "getAllKeys", "count"], bg = ["put", "add", "delete", "clear"], Ci = /* @__PURE__ */ new Map();
function cc(t, e) {
  if (!(t instanceof IDBDatabase && !(e in t) && typeof e == "string"))
    return;
  if (Ci.get(e))
    return Ci.get(e);
  const n = e.replace(/FromIndex$/, ""), r = e !== n, s = bg.includes(n);
  if (
    // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
    !(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(s || yg.includes(n))
  )
    return;
  const i = async function(o, ...a) {
    const c = this.transaction(o, s ? "readwrite" : "readonly");
    let l = c.store;
    return r && (l = l.index(a.shift())), (await Promise.all([
      l[n](...a),
      s && c.done
    ]))[0];
  };
  return Ci.set(e, i), i;
}
pg((t) => ({
  ...t,
  get: (e, n, r) => cc(e, n) || t.get(e, n, r),
  has: (e, n) => !!cc(e, n) || t.has(e, n)
}));
class vg {
  constructor(e) {
    this.container = e;
  }
  // In initial implementation, this will be called by installations on
  // auth token refresh, and installations will send this string.
  getPlatformInfoString() {
    return this.container.getProviders().map((n) => {
      if (wg(n)) {
        const r = n.getImmediate();
        return `${r.library}/${r.version}`;
      } else
        return null;
    }).filter((n) => n).join(" ");
  }
}
function wg(t) {
  return t.getComponent()?.type === "VERSION";
}
const ro = "@firebase/app", lc = "0.16.8";
const Ot = new Lo("@firebase/app"), Ig = "@firebase/app-compat", Eg = "@firebase/analytics-compat", Tg = "@firebase/analytics", Sg = "@firebase/app-check-compat", Ag = "@firebase/app-check", xg = "@firebase/auth", Ng = "@firebase/auth-compat", Pg = "@firebase/crashlytics", Rg = "@firebase/database", Cg = "@firebase/data-connect", kg = "@firebase/database-compat", Dg = "@firebase/functions", Og = "@firebase/functions-compat", Vg = "@firebase/installations", Mg = "@firebase/installations-compat", Ug = "@firebase/messaging", Lg = "@firebase/messaging-compat", Fg = "@firebase/performance", $g = "@firebase/performance-compat", jg = "@firebase/remote-config", Hg = "@firebase/remote-config-compat", Bg = "@firebase/storage", zg = "@firebase/storage-compat", Wg = "@firebase/firestore", Kg = "@firebase/ai", Gg = "@firebase/firestore-compat", qg = "firebase", Jg = "13.5.0";
const so = "[DEFAULT]", Yg = {
  [ro]: "fire-core",
  [Ig]: "fire-core-compat",
  [Tg]: "fire-analytics",
  [Eg]: "fire-analytics-compat",
  [Ag]: "fire-app-check",
  [Sg]: "fire-app-check-compat",
  [xg]: "fire-auth",
  [Ng]: "fire-auth-compat",
  [Pg]: "fire-cls",
  [Rg]: "fire-rtdb",
  [Cg]: "fire-data-connect",
  [kg]: "fire-rtdb-compat",
  [Dg]: "fire-fn",
  [Og]: "fire-fn-compat",
  [Vg]: "fire-iid",
  [Mg]: "fire-iid-compat",
  [Ug]: "fire-fcm",
  [Lg]: "fire-fcm-compat",
  [Fg]: "fire-perf",
  [$g]: "fire-perf-compat",
  [jg]: "fire-rc",
  [Hg]: "fire-rc-compat",
  [Bg]: "fire-gcs",
  [zg]: "fire-gcs-compat",
  [Wg]: "fire-fst",
  [Gg]: "fire-fst-compat",
  [Kg]: "fire-vertex",
  "fire-js": "fire-js",
  // Platform identifier for JS SDK.
  [qg]: "fire-js-all"
};
const Cs = /* @__PURE__ */ new Map(), Xg = /* @__PURE__ */ new Map(), io = /* @__PURE__ */ new Map();
function uc(t, e) {
  try {
    t.container.addComponent(e);
  } catch (n) {
    Ot.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`, n);
  }
}
function Jn(t) {
  const e = t.name;
  if (io.has(e))
    return Ot.debug(`There were multiple attempts to register component ${e}.`), !1;
  io.set(e, t);
  for (const n of Cs.values())
    uc(n, t);
  for (const n of Xg.values())
    uc(n, t);
  return !0;
}
function vu(t, e) {
  const n = t.container.getProvider("heartbeat").getImmediate({ optional: !0 });
  return n && n.triggerHeartbeat(), t.container.getProvider(e);
}
function lt(t) {
  return t == null ? !1 : t.settings !== void 0;
}
const Zg = {
  "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
  "bad-app-name": "Illegal App name: '{$appName}'",
  "duplicate-app": "Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.",
  "app-deleted": "Firebase App named '{$appName}' already deleted",
  "server-app-deleted": "Firebase Server App has been deleted",
  "no-options": "Need to provide options, when not being deployed to hosting via source.",
  "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
  "invalid-log-argument": "First argument to `onLog` must be null or a function.",
  "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
  "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
  "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
  "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
  "finalization-registry-not-supported": "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
  "invalid-server-app-environment": "FirebaseServerApp is not for use in browser environments."
}, Gt = new jr("app", "Firebase", Zg);
class Qg {
  constructor(e, n, r) {
    this._isDeleted = !1, this._options = { ...e }, this._config = { ...n }, this._name = n.name, this._automaticDataCollectionEnabled = n.automaticDataCollectionEnabled, this._container = r, this.container.addComponent(new Rn(
      "app",
      () => this,
      "PUBLIC"
      /* ComponentType.PUBLIC */
    ));
  }
  get automaticDataCollectionEnabled() {
    return this.checkDestroyed(), this._automaticDataCollectionEnabled;
  }
  set automaticDataCollectionEnabled(e) {
    this.checkDestroyed(), this._automaticDataCollectionEnabled = e;
  }
  get name() {
    return this.checkDestroyed(), this._name;
  }
  get options() {
    return this.checkDestroyed(), this._options;
  }
  get config() {
    return this.checkDestroyed(), this._config;
  }
  get container() {
    return this._container;
  }
  get isDeleted() {
    return this._isDeleted;
  }
  set isDeleted(e) {
    this._isDeleted = e;
  }
  /**
   * This function will throw an Error if the App has already been deleted -
   * use before performing API actions on the App.
   */
  checkDestroyed() {
    if (this.isDeleted)
      throw Gt.create("app-deleted", { appName: this._name });
  }
}
const tr = Jg;
function wu(t, e = {}) {
  let n = t;
  typeof e != "object" && (e = { name: e });
  const r = {
    name: so,
    automaticDataCollectionEnabled: !0,
    ...e
  }, s = r.name;
  if (typeof s != "string" || !s)
    throw Gt.create("bad-app-name", {
      appName: String(s)
    });
  if (n || (n = _u()), !n)
    throw Gt.create(
      "no-options"
      /* AppError.NO_OPTIONS */
    );
  const i = Cs.get(s);
  if (i)
    if (Nr(n, i.options)) {
      if (Nr(r, i.config))
        return i;
      throw Gt.create("duplicate-app", {
        appName: s,
        mismatchedParam: "config",
        oldValue: JSON.stringify(i.config),
        newValue: JSON.stringify(r)
      });
    } else throw Gt.create("duplicate-app", {
      appName: s,
      mismatchedParam: "options",
      oldValue: JSON.stringify(i.options),
      newValue: JSON.stringify(n)
    });
  const o = new sg(s);
  for (const c of io.values())
    o.addComponent(c);
  const a = new Qg(n, r, o);
  return Cs.set(s, a), a;
}
function em(t = so) {
  const e = Cs.get(t);
  if (!e && t === so && _u())
    return wu();
  if (!e)
    throw Gt.create("no-app", { appName: t });
  return e;
}
function pn(t, e, n) {
  let r = Yg[t] ?? t;
  n && (r += `-${n}`);
  const s = r.match(/\s|\//), i = e.match(/\s|\//);
  if (s || i) {
    const o = [
      `Unable to register library "${r}" with version "${e}":`
    ];
    s && o.push(`library name "${r}" contains illegal characters (whitespace or "/")`), s && i && o.push("and"), i && o.push(`version name "${e}" contains illegal characters (whitespace or "/")`), Ot.warn(o.join(" "));
    return;
  }
  Jn(new Rn(
    `${r}-version`,
    () => ({ library: r, version: e }),
    "VERSION"
    /* ComponentType.VERSION */
  ));
}
const tm = "firebase-heartbeat-database", nm = 1, Pr = "firebase-heartbeat-store";
let ki = null;
function Iu() {
  return ki || (ki = _g(tm, nm, {
    upgrade: (t, e) => {
      switch (e) {
        case 0:
          try {
            t.createObjectStore(Pr);
          } catch (n) {
            console.warn(n);
          }
      }
    }
  }).catch((t) => {
    throw Gt.create("idb-open", {
      originalErrorMessage: t.message
    });
  })), ki;
}
async function rm(t) {
  try {
    const n = (await Iu()).transaction(Pr), r = await n.objectStore(Pr).get(Eu(t));
    return await n.done, r;
  } catch (e) {
    if (e instanceof Mt)
      Ot.warn(e.message);
    else {
      const n = Gt.create("idb-get", {
        originalErrorMessage: e?.message
      });
      Ot.warn(n.message);
    }
  }
}
async function fc(t, e) {
  try {
    const r = (await Iu()).transaction(Pr, "readwrite");
    await r.objectStore(Pr).put(e, Eu(t)), await r.done;
  } catch (n) {
    if (n instanceof Mt)
      Ot.warn(n.message);
    else {
      const r = Gt.create("idb-set", {
        originalErrorMessage: n?.message
      });
      Ot.warn(r.message);
    }
  }
}
function Eu(t) {
  return `${t.name}!${t.options.appId}`;
}
const sm = 1024, im = 30;
class om {
  constructor(e) {
    this.container = e, this._heartbeatsCache = null;
    const n = this.container.getProvider("app").getImmediate();
    this._storage = new cm(n), this._heartbeatsCachePromise = this._storage.read().then((r) => (this._heartbeatsCache = r, r));
  }
  /**
   * Called to report a heartbeat. The function will generate
   * a HeartbeatsByUserAgent object, update heartbeatsCache, and persist it
   * to IndexedDB.
   * Note that we only store one heartbeat per day. So if a heartbeat for today is
   * already logged, subsequent calls to this function in the same day will be ignored.
   */
  async triggerHeartbeat() {
    try {
      const n = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(), r = hc();
      if (this._heartbeatsCache?.heartbeats == null && (this._heartbeatsCache = await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null) || this._heartbeatsCache.lastSentHeartbeatDate === r || this._heartbeatsCache.heartbeats.some((s) => s.date === r))
        return;
      if (this._heartbeatsCache.heartbeats.push({ date: r, agent: n }), this._heartbeatsCache.heartbeats.length > im) {
        const s = lm(this._heartbeatsCache.heartbeats);
        this._heartbeatsCache.heartbeats.splice(s, 1);
      }
      return this._storage.overwrite(this._heartbeatsCache);
    } catch (e) {
      Ot.warn(e);
    }
  }
  /**
   * Returns a base64 encoded string which can be attached to the heartbeat-specific header directly.
   * It also clears all heartbeats from memory as well as in IndexedDB.
   *
   * NOTE: Consuming product SDKs should not send the header if this method
   * returns an empty string.
   */
  async getHeartbeatsHeader() {
    try {
      if (this._heartbeatsCache === null && await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null || this._heartbeatsCache.heartbeats.length === 0)
        return "";
      const e = hc(), { heartbeatsToSend: n, unsentEntries: r } = am(this._heartbeatsCache.heartbeats), s = Rs(JSON.stringify({ version: 2, heartbeats: n }));
      return this._heartbeatsCache.lastSentHeartbeatDate = e, r.length > 0 ? (this._heartbeatsCache.heartbeats = r, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), s;
    } catch (e) {
      return Ot.warn(e), "";
    }
  }
}
function hc() {
  return (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
}
function am(t, e = sm) {
  const n = [];
  let r = t.slice();
  for (const s of t) {
    const i = n.find((o) => o.agent === s.agent);
    if (i) {
      if (i.dates.push(s.date), dc(n) > e) {
        i.dates.pop();
        break;
      }
    } else if (n.push({
      agent: s.agent,
      dates: [s.date]
    }), dc(n) > e) {
      n.pop();
      break;
    }
    r = r.slice(1);
  }
  return {
    heartbeatsToSend: n,
    unsentEntries: r
  };
}
class cm {
  constructor(e) {
    this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
  }
  async runIndexedDBEnvironmentCheck() {
    return Kp() ? Gp().then(() => !0).catch(() => !1) : !1;
  }
  /**
   * Read all heartbeats.
   */
  async read() {
    if (await this._canUseIndexedDBPromise) {
      const n = await rm(this.app);
      return n?.heartbeats ? n : { heartbeats: [] };
    } else
      return { heartbeats: [] };
  }
  // overwrite the storage with the provided heartbeats
  async overwrite(e) {
    if (await this._canUseIndexedDBPromise) {
      const r = await this.read();
      return fc(this.app, {
        lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? r.lastSentHeartbeatDate,
        heartbeats: e.heartbeats
      });
    } else
      return;
  }
  // add heartbeats
  async add(e) {
    if (await this._canUseIndexedDBPromise) {
      const r = await this.read();
      return fc(this.app, {
        lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? r.lastSentHeartbeatDate,
        heartbeats: [
          ...r.heartbeats,
          ...e.heartbeats
        ]
      });
    } else
      return;
  }
}
function dc(t) {
  return Rs(
    // heartbeatsCache wrapper properties
    JSON.stringify({ version: 2, heartbeats: t })
  ).length;
}
function lm(t) {
  if (t.length === 0)
    return -1;
  let e = 0, n = t[0].date;
  for (let r = 1; r < t.length; r++)
    t[r].date < n && (n = t[r].date, e = r);
  return e;
}
function um(t) {
  Jn(new Rn(
    "platform-logger",
    (e) => new vg(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), Jn(new Rn(
    "heartbeat",
    (e) => new om(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), pn(ro, lc, t), pn(ro, lc, "esm2020"), pn("fire-js", "");
}
const oo = "firebase-js-sdk-policy", fm = [
  "https://www.googletagmanager.com/gtag/js",
  "https://apis.google.com/js/api.js",
  "https://www.google.com/recaptcha/api.js",
  "https://www.google.com/recaptcha/enterprise.js"
];
let ts, Tu = !1;
function Su(t) {
  if (!fm.some((n) => t.startsWith(n) && // Only allow a query string after the allowed URL, so that e.g.
  // "https://apis.google.com/js/api.js.evil.com" is rejected.
  (t.length === n.length || t.charAt(n.length) === "?")))
    throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);
  return t;
}
function hm() {
  if (ts === void 0) {
    ts = null;
    const t = typeof window < "u" ? window.trustedTypes : void 0;
    if (t?.createPolicy)
      try {
        ts = t.createPolicy(oo, { createScriptURL: Su });
      } catch {
        Tu = !0;
      }
  }
  return ts;
}
function dm(t, e) {
  Su(e);
  const n = hm();
  if (n) {
    t.src = n.createScriptURL(e);
    return;
  }
  try {
    t.src = e;
  } catch (r) {
    throw Tu && Ot.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${oo}" Trusted Types policy. To fix this, add "${oo}" to the trusted-types directive of the page's Content-Security-Policy.`), r;
  }
}
um("");
var pm = "firebase", gm = "13.5.1";
pn(pm, gm, "app");
function Au() {
  return {
    "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
  };
}
const mm = Au, xu = new jr("auth", "Firebase", Au());
const ks = new Lo("@firebase/auth");
function hs(t, ...e) {
  ks.logLevel <= re.WARN && ks.warn(`Auth (${tr}): ${t}`, ...e);
}
function ds(t, ...e) {
  ks.logLevel <= re.ERROR && ks.error(`Auth (${tr}): ${t}`, ...e);
}
function en(t, ...e) {
  throw $o(t, ...e);
}
function st(t, ...e) {
  return $o(t, ...e);
}
function Rr(t, e, n) {
  const r = {
    ...mm(),
    [e]: n
  };
  return new jr("auth", "Firebase", r).create(e, {
    appName: t.name
  });
}
function xn(t) {
  return Rr(t, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function _m(t, e, n) {
  const r = n;
  if (!(e instanceof r))
    throw r.name !== e.constructor.name && en(
      t,
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    ), Rr(t, "argument-error", `Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`);
}
function $o(t, ...e) {
  if (typeof t != "string") {
    const n = e[0], r = [...e.slice(1)];
    return r[0] && (r[0].appName = t.name), t._errorFactory.create(n, ...r);
  }
  return xu.create(t, ...e);
}
function q(t, e, ...n) {
  if (!t)
    throw $o(e, ...n);
}
function qt(t) {
  const e = "INTERNAL ASSERTION FAILED: " + t;
  throw ds(e), new Error(e);
}
function Cn(t, e) {
  t || qt(e);
}
function ao() {
  return typeof self < "u" && self.location?.href || "";
}
function ym() {
  return pc() === "http:" || pc() === "https:";
}
function pc() {
  return typeof self < "u" && self.location?.protocol || null;
}
function bm() {
  return typeof navigator < "u" && navigator && "onLine" in navigator && typeof navigator.onLine == "boolean" && // Apply only for traditional web apps and Chrome extensions.
  // This is especially true for Cordova apps which have unreliable
  // navigator.onLine behavior unless cordova-plugin-network-information is
  // installed which overwrites the native navigator.onLine value and
  // defines navigator.connection.
  (ym() || Bp() || "connection" in navigator) ? navigator.onLine : !0;
}
function vm() {
  if (typeof navigator > "u")
    return null;
  const t = navigator;
  return (
    // Most reliable, but only supported in Chrome/Firefox.
    t.languages && t.languages[0] || // Supported in most browsers, but returns the language of the browser
    // UI, not the language set in browser settings.
    t.language || // Couldn't determine language.
    null
  );
}
class Br {
  constructor(e, n) {
    this.shortDelay = e, this.longDelay = n, Cn(n > e, "Short delay should be less than long delay!"), this.isMobile = jp() || zp();
  }
  get() {
    return bm() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay);
  }
}
function jo(t, e) {
  Cn(t.emulator, "Emulator should always be set here");
  const { url: n } = t.emulator;
  return e ? `${n}${e.startsWith("/") ? e.slice(1) : e}` : n;
}
class Nu {
  static initialize(e, n, r) {
    this.fetchImpl = e, n && (this.headersImpl = n), r && (this.responseImpl = r);
  }
  static fetch() {
    if (this.fetchImpl)
      return this.fetchImpl;
    if (typeof self < "u" && "fetch" in self)
      return self.fetch;
    if (typeof globalThis < "u" && globalThis.fetch)
      return globalThis.fetch;
    if (typeof fetch < "u")
      return fetch;
    qt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static headers() {
    if (this.headersImpl)
      return this.headersImpl;
    if (typeof self < "u" && "Headers" in self)
      return self.Headers;
    if (typeof globalThis < "u" && globalThis.Headers)
      return globalThis.Headers;
    if (typeof Headers < "u")
      return Headers;
    qt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static response() {
    if (this.responseImpl)
      return this.responseImpl;
    if (typeof self < "u" && "Response" in self)
      return self.Response;
    if (typeof globalThis < "u" && globalThis.Response)
      return globalThis.Response;
    if (typeof Response < "u")
      return Response;
    qt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
}
const wm = {
  // Custom token errors.
  CREDENTIAL_MISMATCH: "custom-token-mismatch",
  // This can only happen if the SDK sends a bad request.
  MISSING_CUSTOM_TOKEN: "internal-error",
  // Create Auth URI errors.
  INVALID_IDENTIFIER: "invalid-email",
  // This can only happen if the SDK sends a bad request.
  MISSING_CONTINUE_URI: "internal-error",
  // Sign in with email and password errors (some apply to sign up too).
  INVALID_PASSWORD: "wrong-password",
  // This can only happen if the SDK sends a bad request.
  MISSING_PASSWORD: "missing-password",
  // Thrown if Email Enumeration Protection is enabled in the project and the email or password is
  // invalid.
  INVALID_LOGIN_CREDENTIALS: "invalid-credential",
  // Sign up with email and password errors.
  EMAIL_EXISTS: "email-already-in-use",
  PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
  // Verify assertion for sign in with credential errors:
  INVALID_IDP_RESPONSE: "invalid-credential",
  INVALID_PENDING_TOKEN: "invalid-credential",
  FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
  // This can only happen if the SDK sends a bad request.
  MISSING_REQ_TYPE: "internal-error",
  // Send Password reset email errors:
  EMAIL_NOT_FOUND: "user-not-found",
  RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
  EXPIRED_OOB_CODE: "expired-action-code",
  INVALID_OOB_CODE: "invalid-action-code",
  // This can only happen if the SDK sends a bad request.
  MISSING_OOB_CODE: "internal-error",
  // Operations that require ID token in request:
  CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
  INVALID_ID_TOKEN: "invalid-user-token",
  TOKEN_EXPIRED: "user-token-expired",
  USER_NOT_FOUND: "user-token-expired",
  // Other errors.
  TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
  PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "password-does-not-meet-requirements",
  // Phone Auth related errors.
  INVALID_CODE: "invalid-verification-code",
  INVALID_SESSION_INFO: "invalid-verification-id",
  INVALID_TEMPORARY_PROOF: "invalid-credential",
  MISSING_SESSION_INFO: "missing-verification-id",
  SESSION_EXPIRED: "code-expired",
  // Other action code errors when additional settings passed.
  // MISSING_CONTINUE_URI is getting mapped to INTERNAL_ERROR above.
  // This is OK as this error will be caught by client side validation.
  MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
  UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
  // getProjectConfig errors when clientId is passed.
  INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
  // User actions (sign-up or deletion) disabled errors.
  ADMIN_ONLY_OPERATION: "admin-restricted-operation",
  // Multi factor related errors.
  INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
  MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
  MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
  MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
  SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
  SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
  // Blocking functions related errors.
  BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
  // Recaptcha related errors.
  RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
  MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
  INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
  INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
  MISSING_CLIENT_TYPE: "missing-client-type",
  MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
  INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
  INVALID_REQ_TYPE: "invalid-req-type"
  /* AuthErrorCode.INVALID_REQ_TYPE */
};
const Im = [
  "/v1/accounts:signInWithCustomToken",
  "/v1/accounts:signInWithEmailLink",
  "/v1/accounts:signInWithIdp",
  "/v1/accounts:signInWithPassword",
  "/v1/accounts:signInWithPhoneNumber",
  "/v1/token"
  /* Endpoint.TOKEN */
], Em = new Br(3e4, 6e4), Pu = /* @__PURE__ */ new WeakMap();
function Tm(t) {
  return t instanceof Mt ? Pu.get(t) : void 0;
}
function Ho(t, e) {
  return t.tenantId && !e.tenantId ? {
    ...e,
    tenantId: t.tenantId
  } : e;
}
async function nr(t, e, n, r, s = {}) {
  return Ru(t, s, async () => {
    let i = {}, o = {};
    r && (e === "GET" ? o = r : i = {
      body: JSON.stringify(r)
    });
    const a = Hr({
      ...o,
      key: t.config.apiKey
    }).slice(1), c = await t._getAdditionalHeaders();
    c[
      "Content-Type"
      /* HttpHeader.CONTENT_TYPE */
    ] = "application/json", t.languageCode && (c[
      "X-Firebase-Locale"
      /* HttpHeader.X_FIREBASE_LOCALE */
    ] = t.languageCode);
    const l = {
      method: e,
      headers: c,
      ...i
    };
    return Hp() || (l.referrerPolicy = "strict-origin-when-cross-origin"), t.emulatorConfig && ii(t.emulatorConfig.host) && (l.credentials = "include"), Nu.fetch()(await Cu(t, t.config.apiHost, n, a), l);
  });
}
async function Ru(t, e, n) {
  t._canInitEmulator = !1;
  const r = { ...wm, ...e };
  try {
    const s = new Am(t), i = await Promise.race([
      n(),
      s.promise
    ]);
    s.clearNetworkTimeout();
    const o = await i.json();
    if ("needConfirmation" in o)
      throw ns(t, "account-exists-with-different-credential", o);
    if (i.ok && !("errorMessage" in o))
      return o;
    {
      const a = i.ok ? o.errorMessage : o.error.message, [c, l] = a.split(" : ");
      let h;
      if (c === "FEDERATED_USER_ID_ALREADY_LINKED")
        h = ns(t, "credential-already-in-use", o);
      else if (c === "EMAIL_EXISTS")
        h = ns(t, "email-already-in-use", o);
      else if (c === "USER_DISABLED")
        h = ns(t, "user-disabled", o);
      else {
        const g = r[c] || c.toLowerCase().replace(/[_\s]+/g, "-");
        h = l ? Rr(t, g, l) : st(t, g);
      }
      throw i.ok || Pu.set(h, i.status), h;
    }
  } catch (s) {
    if (s instanceof Mt)
      throw s;
    en(t, "network-request-failed", { message: String(s) });
  }
}
async function Sm(t, e, n, r, s = {}) {
  const i = await nr(t, e, n, r, s);
  return "mfaPendingCredential" in i && en(t, "multi-factor-auth-required", {
    _serverResponse: i
  }), i;
}
async function Cu(t, e, n, r) {
  const s = `${e}${n}?${r}`, i = t, o = i.config.emulator ? jo(t.config, s) : `${t.config.apiScheme}://${s}`;
  return Im.includes(n) && (await i._persistenceManagerAvailable, i._getPersistenceType() === "COOKIE") ? i._getPersistence()._getFinalTarget(o).toString() : o;
}
class Am {
  clearNetworkTimeout() {
    clearTimeout(this.timer);
  }
  constructor(e) {
    this.auth = e, this.timer = null, this.promise = new Promise((n, r) => {
      this.timer = setTimeout(() => r(st(
        this.auth,
        "network-request-failed"
        /* AuthErrorCode.NETWORK_REQUEST_FAILED */
      )), Em.get());
    });
  }
}
function ns(t, e, n) {
  const r = {
    appName: t.name
  };
  n.email && (r.email = n.email), n.phoneNumber && (r.phoneNumber = n.phoneNumber);
  const s = st(t, e, r);
  return s.customData._tokenResponse = n, s;
}
async function xm(t, e) {
  return nr(t, "POST", "/v1/accounts:delete", e);
}
async function Ds(t, e) {
  return nr(t, "POST", "/v1/accounts:lookup", e);
}
function br(t) {
  if (t)
    try {
      const e = new Date(Number(t));
      if (!isNaN(e.getTime()))
        return e.toUTCString();
    } catch {
    }
}
async function Nm(t, e = !1) {
  const n = Be(t), r = await n.getIdToken(e), s = Bo(r);
  q(
    s && s.exp && s.auth_time && s.iat,
    n.auth,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  );
  const i = typeof s.firebase == "object" ? s.firebase : void 0, o = i?.sign_in_provider;
  return {
    claims: s,
    token: r,
    authTime: br(Di(s.auth_time)),
    issuedAtTime: br(Di(s.iat)),
    expirationTime: br(Di(s.exp)),
    signInProvider: o || null,
    signInSecondFactor: i?.sign_in_second_factor || null
  };
}
function Di(t) {
  return Number(t) * 1e3;
}
function Bo(t) {
  const [e, n, r] = t.split(".");
  if (e === void 0 || n === void 0 || r === void 0)
    return ds("JWT malformed, contained fewer than 3 sections"), null;
  try {
    const s = mu(n);
    return s ? JSON.parse(s) : (ds("Failed to decode base64 JWT payload"), null);
  } catch (s) {
    return ds("Caught error parsing JWT payload as JSON", s?.toString()), null;
  }
}
function gc(t) {
  const e = Bo(t);
  return q(
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), q(
    typeof e.exp < "u",
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), q(
    typeof e.iat < "u",
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Number(e.exp) - Number(e.iat);
}
async function Cr(t, e, n = !1) {
  if (n)
    return e;
  try {
    return await e;
  } catch (r) {
    throw zo(r) && t.auth.currentUser === t && await t.auth.signOut(), r;
  }
}
function zo(t) {
  return t instanceof Mt ? t.code === "auth/user-disabled" || t.code === "auth/user-token-expired" : !1;
}
class Pm {
  constructor(e) {
    this.user = e, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4, this.runId = 0;
  }
  _start() {
    this.isRunning || (this.isRunning = !0, this.runId++, this.schedule(this.runId));
  }
  _stop() {
    this.isRunning && (this.isRunning = !1, this.runId++, this.timerId !== null && (clearTimeout(this.timerId), this.timerId = null));
  }
  getInterval(e) {
    if (e) {
      const n = this.errorBackoff;
      return this.errorBackoff = Math.min(
        this.errorBackoff * 2,
        96e4
        /* Duration.RETRY_BACKOFF_MAX */
      ), n;
    } else {
      this.errorBackoff = 3e4;
      const r = (this.user.stsTokenManager.expirationTime ?? 0) - Date.now() - 3e5;
      return Math.max(0, r);
    }
  }
  schedule(e, n = !1) {
    if (!this.isRunning || e !== this.runId)
      return;
    this.timerId !== null && (clearTimeout(this.timerId), this.timerId = null);
    const r = this.getInterval(n);
    this.timerId = setTimeout(async () => {
      this.timerId = null, await this.iteration(e);
    }, r);
  }
  isRetryableError(e) {
    if (zo(e))
      return !1;
    const n = e?.code;
    if (n === "auth/network-request-failed" || n === "auth/too-many-requests" || n === "auth/quota-exceeded" || n === "auth/try-again-later")
      return !0;
    const r = Tm(e);
    return r !== void 0 && (r === 429 || r >= 500 && r < 600);
  }
  async iteration(e) {
    if (!(!this.isRunning || e !== this.runId)) {
      try {
        await this.user.getIdToken(!0);
      } catch (n) {
        if (!this.isRunning || e !== this.runId)
          return;
        this.isRetryableError(n) ? this.schedule(
          e,
          /* wasError */
          !0
        ) : this._stop();
        return;
      }
      this.schedule(e);
    }
  }
}
class co {
  constructor(e, n) {
    this.createdAt = e, this.lastLoginAt = n, this._initializeTime();
  }
  _initializeTime() {
    this.lastSignInTime = br(this.lastLoginAt), this.creationTime = br(this.createdAt);
  }
  _copy(e) {
    this.createdAt = e.createdAt, this.lastLoginAt = e.lastLoginAt, this._initializeTime();
  }
  toJSON() {
    return {
      createdAt: this.createdAt,
      lastLoginAt: this.lastLoginAt
    };
  }
}
async function Os(t) {
  const e = t.auth, n = await t.getIdToken(), r = await Cr(t, Ds(e, { idToken: n }));
  q(
    r?.users.length,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  );
  const s = r.users[0];
  t._notifyReloadListener(s);
  const i = s.providerUserInfo?.length ? ku(s.providerUserInfo) : [], o = Cm(t.providerData, i), a = t.isAnonymous, c = !(t.email && s.passwordHash) && !o?.length, l = a ? c : !1, h = {
    uid: s.localId,
    displayName: s.displayName || null,
    photoURL: s.photoUrl || null,
    email: s.email || null,
    emailVerified: s.emailVerified || !1,
    phoneNumber: s.phoneNumber || null,
    tenantId: s.tenantId || null,
    providerData: o,
    metadata: new co(s.createdAt, s.lastLoginAt),
    isAnonymous: l
  };
  Object.assign(t, h);
}
async function Rm(t) {
  const e = Be(t);
  await Os(e), await e.auth._persistUserIfCurrent(e), e.auth._notifyListenersIfCurrent(e);
}
function Cm(t, e) {
  return [...t.filter((r) => !e.some((s) => s.providerId === r.providerId)), ...e];
}
function ku(t) {
  return t.map(({ providerId: e, ...n }) => ({
    providerId: e,
    uid: n.rawId || "",
    displayName: n.displayName || null,
    email: n.email || null,
    phoneNumber: n.phoneNumber || null,
    photoURL: n.photoUrl || null
  }));
}
async function km(t, e) {
  const n = await Ru(t, {}, async () => {
    const r = Hr({
      grant_type: "refresh_token",
      refresh_token: e
    }).slice(1), { tokenApiHost: s, apiKey: i } = t.config, o = await Cu(t, s, "/v1/token", `key=${i}`), a = await t._getAdditionalHeaders();
    a[
      "Content-Type"
      /* HttpHeader.CONTENT_TYPE */
    ] = "application/x-www-form-urlencoded";
    const c = {
      method: "POST",
      headers: a,
      body: r
    };
    return t.emulatorConfig && ii(t.emulatorConfig.host) && (c.credentials = "include"), Nu.fetch()(o, c);
  });
  return {
    accessToken: n.access_token,
    expiresIn: n.expires_in,
    refreshToken: n.refresh_token
  };
}
async function Dm(t, e) {
  return nr(t, "POST", "/v2/accounts:revokeToken", Ho(t, e));
}
class zn {
  constructor() {
    this.refreshToken = null, this.accessToken = null, this.expirationTime = null;
  }
  get isExpired() {
    return !this.expirationTime || Date.now() > this.expirationTime - 3e5;
  }
  updateFromServerResponse(e) {
    q(
      e.idToken,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), q(
      typeof e.idToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), q(
      typeof e.refreshToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = "expiresIn" in e && typeof e.expiresIn < "u" ? Number(e.expiresIn) : gc(e.idToken);
    this.updateTokensAndExpiration(e.idToken, e.refreshToken, n);
  }
  updateFromIdToken(e) {
    q(
      e.length !== 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = gc(e);
    this.updateTokensAndExpiration(e, null, n);
  }
  async getToken(e, n = !1) {
    return !n && this.accessToken && !this.isExpired ? this.accessToken : (q(
      this.refreshToken,
      e,
      "user-token-expired"
      /* AuthErrorCode.TOKEN_EXPIRED */
    ), this.refreshToken ? (await this.refresh(e, this.refreshToken), this.accessToken) : null);
  }
  clearRefreshToken() {
    this.refreshToken = null;
  }
  async refresh(e, n) {
    const { accessToken: r, refreshToken: s, expiresIn: i } = await km(e, n);
    this.updateTokensAndExpiration(r, s, Number(i));
  }
  updateTokensAndExpiration(e, n, r) {
    this.refreshToken = n || null, this.accessToken = e || null, this.expirationTime = Date.now() + r * 1e3;
  }
  static fromJSON(e, n) {
    const { refreshToken: r, accessToken: s, expirationTime: i } = n, o = new zn();
    return r && (q(typeof r == "string", "internal-error", {
      appName: e
    }), o.refreshToken = r), s && (q(typeof s == "string", "internal-error", {
      appName: e
    }), o.accessToken = s), i && (q(typeof i == "number", "internal-error", {
      appName: e
    }), o.expirationTime = i), o;
  }
  toJSON() {
    return {
      refreshToken: this.refreshToken,
      accessToken: this.accessToken,
      expirationTime: this.expirationTime
    };
  }
  _assign(e) {
    this.accessToken = e.accessToken, this.refreshToken = e.refreshToken, this.expirationTime = e.expirationTime;
  }
  _clone() {
    return Object.assign(new zn(), this.toJSON());
  }
  _performRefresh() {
    return qt("not implemented");
  }
}
function tn(t, e) {
  q(typeof t == "string" || typeof t > "u", "internal-error", { appName: e });
}
class et {
  constructor({ uid: e, auth: n, stsTokenManager: r, ...s }) {
    this.providerId = "firebase", this.proactiveRefresh = new Pm(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = n, this.stsTokenManager = r, this.accessToken = r.accessToken, this.displayName = s.displayName || null, this.email = s.email || null, this.emailVerified = s.emailVerified || !1, this.phoneNumber = s.phoneNumber || null, this.photoURL = s.photoURL || null, this.isAnonymous = s.isAnonymous || !1, this.tenantId = s.tenantId || null, this.providerData = s.providerData ? [...s.providerData] : [], this.metadata = new co(s.createdAt || void 0, s.lastLoginAt || void 0);
  }
  async getIdToken(e) {
    const n = await Cr(this, this.stsTokenManager.getToken(this.auth, e));
    if (q(
      n,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.accessToken !== n) {
      this.accessToken = n;
      try {
        await this.auth._persistUserIfCurrent(this);
      } catch (r) {
        hs(`Failed to persist refreshed token: ${r}`);
      }
      this.auth._notifyListenersIfCurrent(this);
    }
    return n;
  }
  getIdTokenResult(e) {
    return Nm(this, e);
  }
  reload() {
    return Rm(this);
  }
  _assign(e) {
    this !== e && (q(
      this.uid === e.uid,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map((n) => ({ ...n })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager), this.accessToken = this.stsTokenManager.accessToken);
  }
  _clone(e) {
    const n = new et({
      ...this,
      auth: e,
      stsTokenManager: this.stsTokenManager._clone()
    });
    return n.metadata._copy(this.metadata), n;
  }
  _onReload(e) {
    q(
      !this.reloadListener,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.reloadListener = e, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null);
  }
  _notifyReloadListener(e) {
    this.reloadListener ? this.reloadListener(e) : this.reloadUserInfo = e;
  }
  _startProactiveRefresh() {
    this.proactiveRefresh._start();
  }
  _stopProactiveRefresh() {
    this.proactiveRefresh._stop();
  }
  async _updateTokensIfNecessary(e, n = !1) {
    let r = !1;
    e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), r = !0), n && await Os(this), await this.auth._persistUserIfCurrent(this), r && this.auth._notifyListenersIfCurrent(this);
  }
  async delete() {
    if (lt(this.auth.app))
      return Promise.reject(xn(this.auth));
    const e = await this.getIdToken();
    return await Cr(this, xm(this.auth, { idToken: e })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut();
  }
  toJSON() {
    return {
      uid: this.uid,
      email: this.email || void 0,
      emailVerified: this.emailVerified,
      displayName: this.displayName || void 0,
      isAnonymous: this.isAnonymous,
      photoURL: this.photoURL || void 0,
      phoneNumber: this.phoneNumber || void 0,
      tenantId: this.tenantId || void 0,
      providerData: this.providerData.map((e) => ({ ...e })),
      stsTokenManager: this.stsTokenManager.toJSON(),
      // Redirect event ID must be maintained in case there is a pending
      // redirect event.
      _redirectEventId: this._redirectEventId,
      ...this.metadata.toJSON(),
      // Required for compatibility with the legacy SDK (go/firebase-auth-sdk-persistence-parsing):
      apiKey: this.auth.config.apiKey,
      appName: this.auth.name
      // Missing authDomain will be tolerated by the legacy SDK.
      // stsTokenManager.apiKey isn't actually required (despite the legacy SDK persisting it).
    };
  }
  get refreshToken() {
    return this.stsTokenManager.refreshToken || "";
  }
  static _fromJSON(e, n) {
    const r = n.displayName ?? void 0, s = n.email ?? void 0, i = n.phoneNumber ?? void 0, o = n.photoURL ?? void 0, a = n.tenantId ?? void 0, c = n._redirectEventId ?? void 0, l = n.createdAt ?? void 0, h = n.lastLoginAt ?? void 0, { uid: g, emailVerified: w, isAnonymous: x, providerData: I, stsTokenManager: T } = n;
    q(
      g && T,
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const D = zn.fromJSON(this.name, T);
    q(
      typeof g == "string",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), tn(r, e.name), tn(s, e.name), q(
      typeof w == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), q(
      typeof x == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), tn(i, e.name), tn(o, e.name), tn(a, e.name), tn(c, e.name), tn(l, e.name), tn(h, e.name);
    const U = new et({
      uid: g,
      auth: e,
      email: s,
      emailVerified: w,
      displayName: r,
      isAnonymous: x,
      photoURL: o,
      phoneNumber: i,
      tenantId: a,
      stsTokenManager: D,
      createdAt: l,
      lastLoginAt: h
    });
    return I && Array.isArray(I) && (U.providerData = I.map((M) => ({ ...M }))), c && (U._redirectEventId = c), U;
  }
  /**
   * Initialize a User from an idToken server response
   * @param auth
   * @param idTokenResponse
   */
  static async _fromIdTokenResponse(e, n, r = !1) {
    const s = new zn();
    s.updateFromServerResponse(n);
    const i = new et({
      uid: n.localId,
      auth: e,
      stsTokenManager: s,
      isAnonymous: r
    });
    return await Os(i), i;
  }
  /**
   * Initialize a User from an idToken server response
   * @param auth
   * @param idTokenResponse
   */
  static async _fromGetAccountInfoResponse(e, n, r) {
    const s = n.users[0];
    q(
      s.localId !== void 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const i = s.providerUserInfo !== void 0 ? ku(s.providerUserInfo) : [], o = !(s.email && s.passwordHash) && !i?.length, a = new zn();
    a.updateFromIdToken(r);
    const c = new et({
      uid: s.localId,
      auth: e,
      stsTokenManager: a,
      isAnonymous: o
    }), l = {
      uid: s.localId,
      displayName: s.displayName || null,
      photoURL: s.photoUrl || null,
      email: s.email || null,
      emailVerified: s.emailVerified || !1,
      phoneNumber: s.phoneNumber || null,
      tenantId: s.tenantId || null,
      providerData: i,
      metadata: new co(s.createdAt, s.lastLoginAt),
      isAnonymous: !(s.email && s.passwordHash) && !i?.length
    };
    return Object.assign(c, l), c;
  }
}
const mc = /* @__PURE__ */ new Map();
function Jt(t) {
  Cn(t instanceof Function, "Expected a class definition");
  let e = mc.get(t);
  return e ? (Cn(e instanceof t, "Instance stored in cache mismatched with class"), e) : (e = new t(), mc.set(t, e), e);
}
class Du {
  constructor() {
    this.type = "NONE", this.storage = {};
  }
  async _isAvailable() {
    return !0;
  }
  async _set(e, n) {
    this.storage[e] = n;
  }
  async _get(e) {
    const n = this.storage[e];
    return n === void 0 ? null : n;
  }
  async _remove(e) {
    delete this.storage[e];
  }
  _addListener(e, n) {
  }
  _removeListener(e, n) {
  }
}
Du.type = "NONE";
const _c = Du;
function ps(t, e, n) {
  return `firebase:${t}:${e}:${n}`;
}
class Nn {
  constructor(e, n, r, s = null) {
    this.persistence = e, this.auth = n, this.userKey = r;
    const { config: i, name: o } = this.auth;
    this.fullUserKey = ps(this.userKey, i.apiKey, o), this.fullPersistenceKey = ps("persistence", i.apiKey, o), this.initialUser = s, this.boundEventHandler = () => {
      Promise.resolve(n._onStorageEvent()).catch(() => {
      });
    };
    try {
      this.persistence._addListener(this.fullUserKey, this.boundEventHandler);
    } catch {
    }
  }
  clearInitialUser() {
    this.initialUser = null;
  }
  _consumeInitialUser() {
    const e = this.initialUser;
    return this.clearInitialUser(), e;
  }
  setCurrentUser(e) {
    return this.clearInitialUser(), this.persistence._set(this.fullUserKey, e.toJSON());
  }
  async setCurrentUserIfSameUid(e) {
    if (this.clearInitialUser(), !this.persistence._setIf)
      return await this.persistence._set(this.fullUserKey, e.toJSON()), { persisted: !0 };
    const n = await this.persistence._setIf(this.fullUserKey, e.toJSON(), (s) => typeof s == "object" && s !== null && s.uid === e.uid);
    if (n.persisted)
      return { persisted: !0 };
    const r = n.existingValue ?? null;
    if (!r || typeof r != "object")
      return { persisted: !1, storedUser: null };
    try {
      return {
        persisted: !1,
        storedUser: et._fromJSON(this.auth, r)
      };
    } catch {
      return { persisted: !1, storedUser: null };
    }
  }
  async getCurrentUser() {
    this.clearInitialUser();
    const e = await this.persistence._get(this.fullUserKey);
    if (!e)
      return null;
    if (typeof e == "string") {
      const n = await Ds(this.auth, { idToken: e }).catch(() => {
      });
      return n ? et._fromGetAccountInfoResponse(this.auth, n, e) : null;
    }
    return et._fromJSON(this.auth, e);
  }
  removeCurrentUser() {
    return this.clearInitialUser(), this.persistence._remove(this.fullUserKey);
  }
  savePersistenceForRedirect() {
    return this.persistence._set(this.fullPersistenceKey, this.persistence.type);
  }
  async setPersistence(e) {
    if (this.persistence === e)
      return;
    this.clearInitialUser();
    const n = await this.getCurrentUser();
    if (await this.removeCurrentUser(), this.persistence = e, n)
      return this.setCurrentUser(n);
  }
  delete() {
    this.clearInitialUser();
    try {
      this.persistence._removeListener(this.fullUserKey, this.boundEventHandler);
    } catch {
    }
  }
  static async create(e, n, r = "authUser") {
    if (!n.length)
      return new Nn(Jt(_c), e, r);
    const s = ps(r, e.config.apiKey, e.name);
    let i = null, o = null;
    const a = /* @__PURE__ */ new Set();
    for (const I of n) {
      let T = null;
      try {
        T = await I._get(s);
      } catch {
        a.add(I);
        continue;
      }
      if (T)
        try {
          let D;
          if (typeof T == "string") {
            const U = await Ds(e, {
              idToken: T
            }).catch(() => {
            });
            if (!U)
              break;
            D = await et._fromGetAccountInfoResponse(e, U, T);
          } else
            D = et._fromJSON(e, T);
          i = D, o = I;
          break;
        } catch {
        }
    }
    const c = /* @__PURE__ */ new Set(), l = (await Promise.all(n.map(async (I) => {
      try {
        if (I._probeAvailability) {
          const { available: T, timedOut: D } = await I._probeAvailability();
          if (T)
            return I;
          D && (a.add(I), c.add(I));
          return;
        }
        if (await I._isAvailable())
          return I;
      } catch {
        return;
      }
    }))).filter((I) => I);
    let h = l[0] || Jt(_c), g = null;
    o && i && (o !== h && (g = i), h = o);
    const w = c.has(h) ? i : null, x = l.filter((I) => I._shouldAllowMigration);
    return !h._shouldAllowMigration || !x.length && !c.has(h) ? new Nn(h, e, r, w) : (c.has(h) || (h = x[0], g && await h._set(s, g.toJSON())), await Promise.all(n.map(async (I) => {
      if (I !== h && !a.has(I))
        try {
          await I._remove(s);
        } catch {
        }
    })), new Nn(h, e, r, w));
  }
}
function yc(t) {
  const e = t.toLowerCase();
  if (e.includes("opera/") || e.includes("opr/") || e.includes("opios/"))
    return "Opera";
  if (Uu(e))
    return "IEMobile";
  if (e.includes("msie") || e.includes("trident/"))
    return "IE";
  if (e.includes("edge/"))
    return "Edge";
  if (Ou(e))
    return "Firefox";
  if (e.includes("silk/"))
    return "Silk";
  if (Fu(e))
    return "Blackberry";
  if ($u(e))
    return "Webos";
  if (Vu(e))
    return "Safari";
  if ((e.includes("chrome/") || Mu(e)) && !e.includes("edge/"))
    return "Chrome";
  if (Lu(e))
    return "Android";
  {
    const n = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/, r = t.match(n);
    if (r?.length === 2)
      return r[1];
  }
  return "Other";
}
function Ou(t = $e()) {
  return /firefox\//i.test(t);
}
function Vu(t = $e()) {
  const e = t.toLowerCase();
  return e.includes("safari/") && !e.includes("chrome/") && !e.includes("crios/") && !e.includes("android");
}
function Mu(t = $e()) {
  return /crios\//i.test(t);
}
function Uu(t = $e()) {
  return /iemobile/i.test(t);
}
function Lu(t = $e()) {
  return /android/i.test(t);
}
function Fu(t = $e()) {
  return /blackberry/i.test(t);
}
function $u(t = $e()) {
  return /webos/i.test(t);
}
function Wo(t = $e()) {
  return /iphone|ipad|ipod/i.test(t) || /macintosh/i.test(t) && /mobile/i.test(t);
}
function Om(t = $e()) {
  return Wo(t) && !!window.navigator?.standalone;
}
function Vm() {
  return Wp() && document.documentMode === 10;
}
function ju(t = $e()) {
  return Wo(t) || Lu(t) || $u(t) || Fu(t) || /windows phone/i.test(t) || Uu(t);
}
function Hu(t, e = []) {
  let n;
  switch (t) {
    case "Browser":
      n = yc($e());
      break;
    case "Worker":
      n = `${yc($e())}-${t}`;
      break;
    default:
      n = t;
  }
  const r = e.length ? e.join(",") : "FirebaseCore-web";
  return `${n}/JsCore/${tr}/${r}`;
}
class Mm {
  constructor(e) {
    this.auth = e, this.queue = [];
  }
  pushCallback(e, n) {
    const r = (i) => new Promise((o, a) => {
      try {
        const c = e(i);
        o(c);
      } catch (c) {
        a(c);
      }
    });
    r.onAbort = n, this.queue.push(r);
    const s = this.queue.length - 1;
    return () => {
      this.queue[s] = () => Promise.resolve();
    };
  }
  async runMiddleware(e) {
    if (this.auth.currentUser === e)
      return;
    const n = [];
    try {
      for (const r of this.queue)
        await r(e), r.onAbort && n.push(r.onAbort);
    } catch (r) {
      n.reverse();
      for (const s of n)
        try {
          s();
        } catch {
        }
      throw this.auth._errorFactory.create("login-blocked", {
        originalMessage: r?.message
      });
    }
  }
}
async function Um(t, e = {}) {
  return nr(t, "GET", "/v2/passwordPolicy", Ho(t, e));
}
const Lm = 6;
class Fm {
  constructor(e) {
    const n = e.customStrengthOptions;
    this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = n.minPasswordLength ?? Lm, n.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = n.maxPasswordLength), n.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = n.containsLowercaseCharacter), n.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = n.containsUppercaseCharacter), n.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = n.containsNumericCharacter), n.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = n.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED" && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = e.allowedNonAlphanumericCharacters?.join("") ?? "", this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1, this.schemaVersion = e.schemaVersion;
  }
  validatePassword(e) {
    const n = {
      isValid: !0,
      passwordPolicy: this
    };
    return this.validatePasswordLengthOptions(e, n), this.validatePasswordCharacterOptions(e, n), n.isValid && (n.isValid = n.meetsMinPasswordLength ?? !0), n.isValid && (n.isValid = n.meetsMaxPasswordLength ?? !0), n.isValid && (n.isValid = n.containsLowercaseLetter ?? !0), n.isValid && (n.isValid = n.containsUppercaseLetter ?? !0), n.isValid && (n.isValid = n.containsNumericCharacter ?? !0), n.isValid && (n.isValid = n.containsNonAlphanumericCharacter ?? !0), n;
  }
  /**
   * Validates that the password meets the length options for the policy.
   *
   * @param password Password to validate.
   * @param status Validation status.
   */
  validatePasswordLengthOptions(e, n) {
    const r = this.customStrengthOptions.minPasswordLength, s = this.customStrengthOptions.maxPasswordLength;
    r && (n.meetsMinPasswordLength = e.length >= r), s && (n.meetsMaxPasswordLength = e.length <= s);
  }
  /**
   * Validates that the password meets the character options for the policy.
   *
   * @param password Password to validate.
   * @param status Validation status.
   */
  validatePasswordCharacterOptions(e, n) {
    this.updatePasswordCharacterOptionsStatuses(
      n,
      /* containsLowercaseCharacter= */
      !1,
      /* containsUppercaseCharacter= */
      !1,
      /* containsNumericCharacter= */
      !1,
      /* containsNonAlphanumericCharacter= */
      !1
    );
    let r;
    for (let s = 0; s < e.length; s++)
      r = e.charAt(s), this.updatePasswordCharacterOptionsStatuses(
        n,
        /* containsLowercaseCharacter= */
        r >= "a" && r <= "z",
        /* containsUppercaseCharacter= */
        r >= "A" && r <= "Z",
        /* containsNumericCharacter= */
        r >= "0" && r <= "9",
        /* containsNonAlphanumericCharacter= */
        this.allowedNonAlphanumericCharacters.includes(r)
      );
  }
  /**
   * Updates the running validation status with the statuses for the character options.
   * Expected to be called each time a character is processed to update each option status
   * based on the current character.
   *
   * @param status Validation status.
   * @param containsLowercaseCharacter Whether the character is a lowercase letter.
   * @param containsUppercaseCharacter Whether the character is an uppercase letter.
   * @param containsNumericCharacter Whether the character is a numeric character.
   * @param containsNonAlphanumericCharacter Whether the character is a non-alphanumeric character.
   */
  updatePasswordCharacterOptionsStatuses(e, n, r, s, i) {
    this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter || (e.containsLowercaseLetter = n)), this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter || (e.containsUppercaseLetter = r)), this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter || (e.containsNumericCharacter = s)), this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter || (e.containsNonAlphanumericCharacter = i));
  }
}
class $m {
  constructor(e, n, r, s) {
    this.app = e, this.heartbeatServiceProvider = n, this.appCheckServiceProvider = r, this.config = s, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new bc(this), this.idTokenSubscription = new bc(this), this.beforeStateQueue = new Mm(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = xu, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = { appVerificationDisabledForTesting: !1 }, this.frameworks = [], this.name = e.name, this.clientVersion = s.sdkClientVersion, this._persistenceManagerAvailable = new Promise((i) => this._resolvePersistenceManagerAvailable = i);
  }
  _initializeWithPersistence(e, n) {
    return n && (this._popupRedirectResolver = Jt(n)), this._initializationPromise = this.queue(async () => {
      if (!this._deleted) {
        try {
          this.persistenceManager = await Nn.create(this, e);
        } catch (r) {
          hs(`Failed to initialize persistence: ${r}`), this.persistenceManager = await Nn.create(this, []);
        } finally {
          this._resolvePersistenceManagerAvailable?.();
        }
        if (!this._deleted) {
          if (this._popupRedirectResolver?._shouldInitProactively)
            try {
              await this._popupRedirectResolver._initialize(this);
            } catch {
            }
          try {
            await this.initializeCurrentUser(n);
          } catch (r) {
            hs(`Failed to initialize current user: ${r}`);
          }
          this.lastNotifiedUid = this.currentUser?.uid || null, !this._deleted && (this._isInitialized = !0);
        }
      }
    }), this._initializationPromise;
  }
  /**
   * If the persistence is changed in another window, the user manager will let us know
   */
  async _onStorageEvent() {
    if (this._deleted)
      return;
    let e = null;
    await this.queue(async () => {
      if (this._deleted)
        return;
      const n = await this.assertedPersistence.getCurrentUser();
      if (!this._deleted && !(!this.currentUser && !n)) {
        if (this.currentUser && n && this.currentUser.uid === n.uid) {
          const r = this._currentUser.stsTokenManager.accessToken;
          if (this._currentUser._assign(n), this._currentUser.stsTokenManager.accessToken && !this._currentUser.stsTokenManager.isExpired) {
            r !== this._currentUser.stsTokenManager.accessToken && this.notifyAuthListeners();
            return;
          }
          e = this._currentUser;
          return;
        }
        n && q(
          this.tenantId === n.tenantId,
          this,
          "tenant-id-mismatch"
          /* AuthErrorCode.TENANT_ID_MISMATCH */
        ), await this.directlySetCurrentUser(
          n,
          /* persistBeforeUpdatingState */
          !1,
          /* skipPersistence */
          !0
        ), this.notifyAuthListeners();
      }
    }), e && !this._deleted && await e.getIdToken();
  }
  async initializeCurrentUserFromIdToken(e) {
    try {
      const n = await Ds(this, { idToken: e }), r = await et._fromGetAccountInfoResponse(this, n, e);
      await this.directlySetCurrentUser(r);
    } catch (n) {
      console.warn("FirebaseServerApp could not login user with provided authIdToken: ", n), await this.directlySetCurrentUser(null);
    }
  }
  async initializeCurrentUser(e) {
    if (lt(this.app)) {
      const o = this.app.settings.authIdToken;
      return o ? new Promise((a) => {
        setTimeout(() => this.initializeCurrentUserFromIdToken(o).then(a, a));
      }) : this.directlySetCurrentUser(null);
    }
    const n = this.assertedPersistence._consumeInitialUser() ?? await this.assertedPersistence.getCurrentUser(), r = n ? JSON.stringify(n.toJSON()) : null;
    let s = n, i = !1;
    if (e && this.config.authDomain) {
      await this.getOrInitRedirectPersistenceManager();
      const o = this.redirectUser?._redirectEventId, a = s?._redirectEventId, c = await this.tryRedirectSignIn(e);
      (!o || o === a) && c?.user && (s = c.user, i = !0);
    }
    if (!s)
      return this.directlySetCurrentUser(null);
    if (!s._redirectEventId) {
      if (i)
        try {
          await this.beforeStateQueue.runMiddleware(s);
        } catch (o) {
          s = n, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(o));
        }
      return s ? this.reloadAndSetCurrentUserOrClear(s, s === n ? r : null) : this.directlySetCurrentUser(null);
    }
    return q(
      this._popupRedirectResolver,
      this,
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    ), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === s._redirectEventId ? this.directlySetCurrentUser(
      s,
      /* persistBeforeUpdatingState */
      !1,
      /* skipPersistence */
      s === n
    ) : this.reloadAndSetCurrentUserOrClear(s, s === n ? r : null);
  }
  async tryRedirectSignIn(e) {
    let n = null;
    try {
      n = await this._popupRedirectResolver._completeRedirectFn(this, e, !0);
    } catch {
      await this._setRedirectUser(null);
    }
    return n;
  }
  async reloadAndSetCurrentUserOrClear(e, n = null) {
    try {
      await Os(e);
    } catch (i) {
      if (zo(i))
        return this.directlySetCurrentUser(null);
    }
    const r = n !== null, s = r && JSON.stringify(e.toJSON()) === n;
    return !r || s ? this.directlySetCurrentUser(
      e,
      /* persistBeforeUpdatingState */
      !1,
      /* skipPersistence */
      s
    ) : (await this.directlySetCurrentUser(
      e,
      /* persistBeforeUpdatingState */
      !1,
      /* skipPersistence */
      !0
    ), this.directlyPersistUserIfSameUid(e));
  }
  useDeviceLanguage() {
    this.languageCode = vm();
  }
  async _delete() {
    this._deleted = !0;
  }
  async updateCurrentUser(e) {
    if (lt(this.app))
      return Promise.reject(xn(this));
    const n = e ? Be(e) : null;
    return n && q(
      n.auth.config.apiKey === this.config.apiKey,
      this,
      "invalid-user-token"
      /* AuthErrorCode.INVALID_AUTH */
    ), this._updateCurrentUser(n && n._clone(this));
  }
  async _updateCurrentUser(e, n = !1) {
    if (!this._deleted)
      return e && q(
        this.tenantId === e.tenantId,
        this,
        "tenant-id-mismatch"
        /* AuthErrorCode.TENANT_ID_MISMATCH */
      ), n || await this.beforeStateQueue.runMiddleware(e), this.queue(async () => {
        this._deleted || (await this.directlySetCurrentUser(
          e,
          /* persistBeforeUpdatingState */
          !0
        ), this.notifyAuthListeners());
      });
  }
  async signOut() {
    return lt(this.app) ? Promise.reject(xn(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(
      null,
      /* skipBeforeStateCallbacks */
      !0
    ));
  }
  setPersistence(e) {
    return lt(this.app) ? Promise.reject(xn(this)) : this.queue(async () => {
      await this.assertedPersistence.setPersistence(Jt(e));
    });
  }
  _getRecaptchaConfig() {
    return this.tenantId == null ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId];
  }
  async validatePassword(e) {
    this._getPasswordPolicyInternal() || await this._updatePasswordPolicy();
    const n = this._getPasswordPolicyInternal();
    return n.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {})) : n.validatePassword(e);
  }
  _getPasswordPolicyInternal() {
    return this.tenantId === null ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId];
  }
  async _updatePasswordPolicy() {
    const e = await Um(this), n = new Fm(e);
    this.tenantId === null ? this._projectPasswordPolicy = n : this._tenantPasswordPolicies[this.tenantId] = n;
  }
  _getPersistenceType() {
    return this.assertedPersistence.persistence.type;
  }
  _getPersistence() {
    return this.assertedPersistence.persistence;
  }
  _updateErrorMap(e) {
    this._errorFactory = new jr("auth", "Firebase", e());
  }
  onAuthStateChanged(e, n, r) {
    return this.registerStateListener(this.authStateSubscription, e, n, r);
  }
  beforeAuthStateChanged(e, n) {
    return this.beforeStateQueue.pushCallback(e, n);
  }
  onIdTokenChanged(e, n, r) {
    return this.registerStateListener(this.idTokenSubscription, e, n, r);
  }
  authStateReady() {
    return new Promise((e, n) => {
      if (this.currentUser)
        e();
      else {
        const r = this.onAuthStateChanged(() => {
          r(), e();
        }, n);
      }
    });
  }
  /**
   * Revokes the given access token. Currently only supports Apple OAuth access tokens.
   */
  async revokeAccessToken(e) {
    if (this.currentUser) {
      const n = await this.currentUser.getIdToken(), r = {
        providerId: "apple.com",
        tokenType: "ACCESS_TOKEN",
        token: e,
        idToken: n
      };
      this.tenantId != null && (r.tenantId = this.tenantId), await Dm(this, r);
    }
  }
  toJSON() {
    return {
      apiKey: this.config.apiKey,
      authDomain: this.config.authDomain,
      appName: this.name,
      currentUser: this._currentUser?.toJSON()
    };
  }
  async _setRedirectUser(e, n) {
    const r = await this.getOrInitRedirectPersistenceManager(n);
    return e === null ? r.removeCurrentUser() : r.setCurrentUser(e);
  }
  async getOrInitRedirectPersistenceManager(e) {
    if (!this.redirectPersistenceManager) {
      const n = e && Jt(e) || this._popupRedirectResolver;
      q(
        n,
        this,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      ), this.redirectPersistenceManager = await Nn.create(
        this,
        [Jt(n._redirectPersistence)],
        "redirectUser"
        /* KeyName.REDIRECT_USER */
      ), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser();
    }
    return this.redirectPersistenceManager;
  }
  async _redirectUserForId(e) {
    return this._isInitialized && await this.queue(async () => {
    }), this._currentUser?._redirectEventId === e ? this._currentUser : this.redirectUser?._redirectEventId === e ? this.redirectUser : null;
  }
  async directlyPersistUserIfSameUid(e) {
    if (e !== this.currentUser || this._deleted || !this.persistenceManager)
      return;
    let n;
    try {
      n = await this.persistenceManager.setCurrentUserIfSameUid(e);
    } catch (r) {
      const s = r?.message || String(r), i = Rr(this, "internal-error", `An internal AuthError has occurred: ${s}`);
      throw i.customData = { originalError: r }, i;
    }
    if (!(this._deleted || e !== this.currentUser) && !n.persisted) {
      const r = n.storedUser ?? null;
      r && q(
        this.tenantId === r.tenantId,
        this,
        "tenant-id-mismatch"
        /* AuthErrorCode.TENANT_ID_MISMATCH */
      ), await this.directlySetCurrentUser(
        r,
        /* persistBeforeUpdatingState */
        !1,
        /* skipPersistence */
        !0
      ), this.notifyAuthListeners();
    }
  }
  async _persistUserIfCurrent(e) {
    if (e === this.currentUser)
      return this.queue(() => this.directlyPersistUserIfSameUid(e));
  }
  /** Notifies listeners only if the user is current */
  _notifyListenersIfCurrent(e) {
    e === this.currentUser && this.notifyAuthListeners();
  }
  _key() {
    return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`;
  }
  _startProactiveRefresh() {
    this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh();
  }
  _stopProactiveRefresh() {
    this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh();
  }
  /** Returns the current user cast as the internal type */
  get _currentUser() {
    return this.currentUser;
  }
  notifyAuthListeners() {
    if (!this._isInitialized || this._deleted)
      return;
    this.idTokenSubscription.next(this.currentUser);
    const e = this.currentUser?.uid ?? null;
    this.lastNotifiedUid !== e && (this.lastNotifiedUid = e, this.authStateSubscription.next(this.currentUser));
  }
  registerStateListener(e, n, r, s) {
    if (this._deleted)
      return () => {
      };
    const i = typeof n == "function" ? n : n.next.bind(n);
    let o = !1;
    const a = this._isInitialized ? Promise.resolve() : this._initializationPromise;
    if (q(
      a,
      this,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), a.then(() => {
      o || i(this.currentUser);
    }).catch((c) => {
      if (!o)
        if (typeof n != "function" && n.error)
          n.error(c);
        else if (r)
          r(c);
        else
          throw c;
    }), typeof n == "function") {
      const c = e.addObserver(n, r, s);
      return () => {
        o = !0, c();
      };
    } else {
      const c = e.addObserver(n);
      return () => {
        o = !0, c();
      };
    }
  }
  /**
   * Unprotected (from race conditions) method to set the current user. This
   * should only be called from within a queued callback. This is necessary
   * because the queue shouldn't rely on another queued callback.
   */
  async directlySetCurrentUser(e, n = !1, r = !1) {
    const s = () => {
      this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && !this._deleted && e._startProactiveRefresh(), this.currentUser = e;
    };
    if ((!n || r) && s(), this.persistenceManager && !r)
      try {
        e ? await this.persistenceManager.setCurrentUser(e) : await this.persistenceManager.removeCurrentUser();
      } catch (i) {
        const o = i?.message || String(i), a = Rr(this, "internal-error", `An internal AuthError has occurred: ${o}`);
        throw a.customData = { originalError: i }, a;
      }
    if (n && !r) {
      if (this._deleted) {
        this.currentUser && this._currentUser._stopProactiveRefresh();
        return;
      }
      s();
    }
  }
  queue(e) {
    return this.operations = this.operations.then(e, e), this.operations;
  }
  get assertedPersistence() {
    return q(
      this.persistenceManager,
      this,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.persistenceManager;
  }
  _logFramework(e) {
    !e || this.frameworks.includes(e) || (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = Hu(this.config.clientPlatform, this._getFrameworks()));
  }
  _getFrameworks() {
    return this.frameworks;
  }
  async _getAdditionalHeaders() {
    const e = {
      "X-Client-Version": this.clientVersion
    };
    this.app.options.appId && (e[
      "X-Firebase-gmpid"
      /* HttpHeader.X_FIREBASE_GMPID */
    ] = this.app.options.appId);
    const n = await this.heartbeatServiceProvider.getImmediate({
      optional: !0
    })?.getHeartbeatsHeader();
    n && (e[
      "X-Firebase-Client"
      /* HttpHeader.X_FIREBASE_CLIENT */
    ] = n);
    const r = await this._getAppCheckToken();
    return r && (e[
      "X-Firebase-AppCheck"
      /* HttpHeader.X_FIREBASE_APP_CHECK */
    ] = r), e;
  }
  async _getAppCheckToken() {
    if (lt(this.app) && this.app.settings.appCheckToken)
      return this.app.settings.appCheckToken;
    const e = await this.appCheckServiceProvider.getImmediate({ optional: !0 })?.getToken();
    return e?.error && hs(`Error while retrieving App Check token: ${e.error}`), e?.token;
  }
}
function Ko(t) {
  return Be(t);
}
class bc {
  constructor(e) {
    this.auth = e, this.observer = null, this.addObserver = Xp((n) => this.observer = n);
  }
  get next() {
    return q(
      this.observer,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.observer.next.bind(this.observer);
  }
}
let Go = {
  async loadJS() {
    throw new Error("Unable to load external scripts");
  },
  recaptchaV2Script: "",
  recaptchaEnterpriseScript: "",
  gapiScript: ""
};
function jm(t) {
  Go = t;
}
function Hm(t) {
  return Go.loadJS(t);
}
function Bm() {
  return Go.gapiScript;
}
function zm(t) {
  return `__${t}${Math.floor(Math.random() * 1e6)}`;
}
function Wm(t, e) {
  const n = vu(t, "auth");
  if (n.isInitialized()) {
    const s = n.getImmediate(), i = n.getOptions();
    if (Nr(i, e ?? {}))
      return s;
    en(
      s,
      "already-initialized"
      /* AuthErrorCode.ALREADY_INITIALIZED */
    );
  }
  return n.initialize({ options: e });
}
function Km(t, e) {
  const n = e?.persistence || [], r = (Array.isArray(n) ? n : [n]).map(Jt);
  e?.errorMap && t._updateErrorMap(e.errorMap), t._initializeWithPersistence(r, e?.popupRedirectResolver);
}
class Bu {
  /** @internal */
  constructor(e, n) {
    this.providerId = e, this.signInMethod = n;
  }
  /**
   * Returns a JSON-serializable representation of this object.
   *
   * @returns a JSON-serializable representation of this object.
   */
  toJSON() {
    return qt("not implemented");
  }
  /** @internal */
  _getIdTokenResponse(e) {
    return qt("not implemented");
  }
  /** @internal */
  _linkToIdToken(e, n) {
    return qt("not implemented");
  }
  /** @internal */
  _getReauthenticationResolver(e) {
    return qt("not implemented");
  }
}
async function Wn(t, e) {
  return Sm(t, "POST", "/v1/accounts:signInWithIdp", Ho(t, e));
}
const Gm = "http://localhost";
class kn extends Bu {
  constructor() {
    super(...arguments), this.pendingToken = null;
  }
  /** @internal */
  static _fromParams(e) {
    const n = new kn(e.providerId, e.signInMethod);
    return e.idToken || e.accessToken ? (e.idToken && (n.idToken = e.idToken), e.accessToken && (n.accessToken = e.accessToken), e.nonce && !e.pendingToken && (n.nonce = e.nonce), e.pendingToken && (n.pendingToken = e.pendingToken)) : e.oauthToken && e.oauthTokenSecret ? (n.accessToken = e.oauthToken, n.secret = e.oauthTokenSecret) : en(
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    ), n;
  }
  /** {@inheritdoc AuthCredential.toJSON}  */
  toJSON() {
    return {
      idToken: this.idToken,
      accessToken: this.accessToken,
      secret: this.secret,
      nonce: this.nonce,
      pendingToken: this.pendingToken,
      providerId: this.providerId,
      signInMethod: this.signInMethod
    };
  }
  /**
   * Static method to deserialize a JSON representation of an object into an
   * {@link  AuthCredential}.
   *
   * @param json - Input can be either Object or the stringified representation of the object.
   * When string is provided, JSON.parse would be called first.
   *
   * @returns If the JSON input does not represent an {@link  AuthCredential}, null is returned.
   */
  static fromJSON(e) {
    const n = typeof e == "string" ? JSON.parse(e) : e, { providerId: r, signInMethod: s, ...i } = n;
    if (!r || !s)
      return null;
    const o = new kn(r, s);
    return o.idToken = i.idToken || void 0, o.accessToken = i.accessToken || void 0, o.secret = i.secret, o.nonce = i.nonce, o.pendingToken = i.pendingToken || null, o;
  }
  /** @internal */
  _getIdTokenResponse(e) {
    const n = this.buildRequest();
    return Wn(e, n);
  }
  /** @internal */
  _linkToIdToken(e, n) {
    const r = this.buildRequest();
    return r.idToken = n, Wn(e, r);
  }
  /** @internal */
  _getReauthenticationResolver(e) {
    const n = this.buildRequest();
    return n.autoCreate = !1, Wn(e, n);
  }
  buildRequest() {
    const e = {
      requestUri: Gm,
      returnSecureToken: !0
    };
    if (this.pendingToken)
      e.pendingToken = this.pendingToken;
    else {
      const n = {};
      this.idToken && (n.id_token = this.idToken), this.accessToken && (n.access_token = this.accessToken), this.secret && (n.oauth_token_secret = this.secret), n.providerId = this.providerId, this.nonce && !this.pendingToken && (n.nonce = this.nonce), e.postBody = Hr(n);
    }
    return e;
  }
}
class qo {
  /**
   * Constructor for generic OAuth providers.
   *
   * @param providerId - Provider for which credentials should be generated.
   */
  constructor(e) {
    this.providerId = e, this.defaultLanguageCode = null, this.customParameters = {};
  }
  /**
   * Set the language gode.
   *
   * @param languageCode - language code
   */
  setDefaultLanguage(e) {
    this.defaultLanguageCode = e;
  }
  /**
   * Sets the OAuth custom parameters to pass in an OAuth request for popup and redirect sign-in
   * operations.
   *
   * @remarks
   * For a detailed list, check the reserved required OAuth 2.0 parameters such as `client_id`,
   * `redirect_uri`, `scope`, `response_type`, and `state` are not allowed and will be ignored.
   *
   * @param customOAuthParameters - The custom OAuth parameters to pass in the OAuth request.
   */
  setCustomParameters(e) {
    return this.customParameters = e, this;
  }
  /**
   * Retrieve the current list of {@link CustomParameters}.
   */
  getCustomParameters() {
    return this.customParameters;
  }
}
class zr extends qo {
  constructor() {
    super(...arguments), this.scopes = [];
  }
  /**
   * Add an OAuth scope to the credential.
   *
   * @param scope - Provider OAuth scope to add.
   */
  addScope(e) {
    return this.scopes.includes(e) || this.scopes.push(e), this;
  }
  /**
   * Retrieve the current list of OAuth scopes.
   */
  getScopes() {
    return [...this.scopes];
  }
}
class sn extends zr {
  constructor() {
    super(
      "facebook.com"
      /* ProviderId.FACEBOOK */
    );
  }
  /**
   * Creates a credential for Facebook.
   *
   * @example
   * ```javascript
   * // `event` from the Facebook auth.authResponseChange callback.
   * const credential = FacebookAuthProvider.credential(event.authResponse.accessToken);
   * const result = await signInWithCredential(credential);
   * ```
   *
   * @param accessToken - Facebook access token.
   */
  static credential(e) {
    return kn._fromParams({
      providerId: sn.PROVIDER_ID,
      signInMethod: sn.FACEBOOK_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return sn.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return sn.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken)
      return null;
    try {
      return sn.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
sn.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
sn.PROVIDER_ID = "facebook.com";
class Wt extends zr {
  constructor() {
    super(
      "google.com"
      /* ProviderId.GOOGLE */
    ), this.addScope("profile");
  }
  /**
   * Creates a credential for Google. At least one of ID token and access token is required.
   *
   * @example
   * ```javascript
   * // \`googleUser\` from the onsuccess Google Sign In callback.
   * const credential = GoogleAuthProvider.credential(googleUser.getAuthResponse().id_token);
   * const result = await signInWithCredential(credential);
   * ```
   *
   * @param idToken - Google ID token.
   * @param accessToken - Google access token.
   */
  static credential(e, n) {
    return kn._fromParams({
      providerId: Wt.PROVIDER_ID,
      signInMethod: Wt.GOOGLE_SIGN_IN_METHOD,
      idToken: e,
      accessToken: n
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return Wt.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return Wt.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e)
      return null;
    const { oauthIdToken: n, oauthAccessToken: r } = e;
    if (!n && !r)
      return null;
    try {
      return Wt.credential(n, r);
    } catch {
      return null;
    }
  }
}
Wt.GOOGLE_SIGN_IN_METHOD = "google.com";
Wt.PROVIDER_ID = "google.com";
class on extends zr {
  constructor() {
    super(
      "github.com"
      /* ProviderId.GITHUB */
    );
  }
  /**
   * Creates a credential for GitHub.
   *
   * @param accessToken - GitHub access token.
   */
  static credential(e) {
    return kn._fromParams({
      providerId: on.PROVIDER_ID,
      signInMethod: on.GITHUB_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return on.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return on.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken)
      return null;
    try {
      return on.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
on.GITHUB_SIGN_IN_METHOD = "github.com";
on.PROVIDER_ID = "github.com";
class an extends zr {
  constructor() {
    super(
      "twitter.com"
      /* ProviderId.TWITTER */
    );
  }
  /**
   * Creates a credential for Twitter.
   *
   * @param token - Twitter access token.
   * @param secret - Twitter secret.
   */
  static credential(e, n) {
    return kn._fromParams({
      providerId: an.PROVIDER_ID,
      signInMethod: an.TWITTER_SIGN_IN_METHOD,
      oauthToken: e,
      oauthTokenSecret: n
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return an.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return an.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e)
      return null;
    const { oauthAccessToken: n, oauthTokenSecret: r } = e;
    if (!n || !r)
      return null;
    try {
      return an.credential(n, r);
    } catch {
      return null;
    }
  }
}
an.TWITTER_SIGN_IN_METHOD = "twitter.com";
an.PROVIDER_ID = "twitter.com";
class Yn {
  constructor(e) {
    this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType;
  }
  static async _fromIdTokenResponse(e, n, r, s = !1) {
    const i = await et._fromIdTokenResponse(e, r, s), o = vc(r);
    return new Yn({
      user: i,
      providerId: o,
      _tokenResponse: r,
      operationType: n
    });
  }
  static async _forOperation(e, n, r) {
    await e._updateTokensIfNecessary(
      r,
      /* reload */
      !0
    );
    const s = vc(r);
    return new Yn({
      user: e,
      providerId: s,
      _tokenResponse: r,
      operationType: n
    });
  }
}
function vc(t) {
  return t.providerId ? t.providerId : "phoneNumber" in t ? "phone" : null;
}
class Vs extends Mt {
  constructor(e, n, r, s) {
    super(n.code, n.message), this.operationType = r, this.user = s, Object.setPrototypeOf(this, Vs.prototype), this.customData = {
      appName: e.name,
      tenantId: e.tenantId ?? void 0,
      _serverResponse: n.customData._serverResponse,
      operationType: r
    };
  }
  static _fromErrorAndOperation(e, n, r, s) {
    return new Vs(e, n, r, s);
  }
}
function zu(t, e, n, r) {
  return (e === "reauthenticate" ? n._getReauthenticationResolver(t) : n._getIdTokenResponse(t)).catch((i) => {
    throw i.code === "auth/multi-factor-auth-required" ? Vs._fromErrorAndOperation(t, i, e, r) : i;
  });
}
async function qm(t, e, n = !1) {
  const r = await Cr(t, e._linkToIdToken(t.auth, await t.getIdToken()), n);
  return Yn._forOperation(t, "link", r);
}
async function Jm(t, e, n = !1) {
  const { auth: r } = t;
  if (lt(r.app))
    return Promise.reject(xn(r));
  const s = "reauthenticate";
  try {
    const i = await Cr(t, zu(r, s, e, t), n);
    q(
      i.idToken,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const o = Bo(i.idToken);
    q(
      o,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const { sub: a } = o;
    return q(
      t.uid === a,
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), Yn._forOperation(t, s, i);
  } catch (i) {
    throw i?.code === "auth/user-not-found" && en(
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), i;
  }
}
async function Ym(t, e, n = !1) {
  if (lt(t.app))
    return Promise.reject(xn(t));
  const r = "signIn", s = await zu(t, r, e), i = await Yn._fromIdTokenResponse(t, r, s);
  return n || await t._updateCurrentUser(i.user), i;
}
function Xm(t, e, n, r) {
  return Be(t).onAuthStateChanged(e, n, r);
}
function Oi(t) {
  return Be(t).signOut();
}
const wc = "__sak";
class Wu {
  constructor(e, n) {
    this.storageRetriever = e, this.type = n;
  }
  _isAvailable() {
    try {
      return this.storage ? (this.storage.setItem(wc, "1"), this.storage.removeItem(wc), Promise.resolve(!0)) : Promise.resolve(!1);
    } catch {
      return Promise.resolve(!1);
    }
  }
  _set(e, n) {
    return this.storage.setItem(e, JSON.stringify(n)), Promise.resolve();
  }
  _get(e) {
    const n = this.storage.getItem(e);
    return Promise.resolve(n ? JSON.parse(n) : null);
  }
  _remove(e) {
    return this.storage.removeItem(e), Promise.resolve();
  }
  get storage() {
    return this.storageRetriever();
  }
}
const Zm = 1e3, Qm = 10;
class Ku extends Wu {
  constructor() {
    super(
      () => window.localStorage,
      "LOCAL"
      /* PersistenceType.LOCAL */
    ), this.boundEventHandler = (e, n) => this.onStorageEvent(e, n), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.fallbackToPolling = ju(), this._shouldAllowMigration = !0;
  }
  forAllChangedKeys(e) {
    for (const n of Object.keys(this.listeners)) {
      const r = this.storage.getItem(n), s = this.localCache[n];
      r !== s && e(n, s, r);
    }
  }
  onStorageEvent(e, n = !1) {
    if (!e.key) {
      this.forAllChangedKeys((o, a, c) => {
        this.notifyListeners(o, c);
      });
      return;
    }
    const r = e.key;
    n ? this.detachListener() : this.stopPolling();
    const s = () => {
      const o = this.storage.getItem(r);
      !n && this.localCache[r] === o || this.notifyListeners(r, o);
    }, i = this.storage.getItem(r);
    Vm() && i !== e.newValue && e.newValue !== e.oldValue ? setTimeout(s, Qm) : s();
  }
  notifyListeners(e, n) {
    this.localCache[e] = n;
    const r = this.listeners[e];
    if (r)
      for (const s of Array.from(r))
        s(n && JSON.parse(n));
  }
  startPolling() {
    this.stopPolling(), this.pollTimer = setInterval(() => {
      this.forAllChangedKeys((e, n, r) => {
        this.onStorageEvent(
          new StorageEvent("storage", {
            key: e,
            oldValue: n,
            newValue: r
          }),
          /* poll */
          !0
        );
      });
    }, Zm);
  }
  stopPolling() {
    this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null);
  }
  attachListener() {
    window.addEventListener("storage", this.boundEventHandler);
  }
  detachListener() {
    window.removeEventListener("storage", this.boundEventHandler);
  }
  _addListener(e, n) {
    Object.keys(this.listeners).length === 0 && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[e] || (this.listeners[e] = /* @__PURE__ */ new Set(), this.localCache[e] = this.storage.getItem(e)), this.listeners[e].add(n);
  }
  _removeListener(e, n) {
    this.listeners[e] && (this.listeners[e].delete(n), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.detachListener(), this.stopPolling());
  }
  // Update local cache on base operations:
  async _set(e, n) {
    await super._set(e, n), this.localCache[e] = JSON.stringify(n);
  }
  async _get(e) {
    const n = await super._get(e);
    return this.localCache[e] = JSON.stringify(n), n;
  }
  async _remove(e) {
    await super._remove(e), delete this.localCache[e];
  }
}
Ku.type = "LOCAL";
const e0 = Ku;
class Gu extends Wu {
  constructor() {
    super(
      () => window.sessionStorage,
      "SESSION"
      /* PersistenceType.SESSION */
    );
  }
  _addListener(e, n) {
  }
  _removeListener(e, n) {
  }
}
Gu.type = "SESSION";
const qu = Gu;
function Ju(t = "", e = 10) {
  let n = "";
  for (let r = 0; r < e; r++)
    n += Math.floor(Math.random() * 10);
  return t + n;
}
function gn() {
  return window;
}
function t0(t) {
  gn().location.href = t;
}
new Br(3e4, 6e4);
function Yu(t, e) {
  return e ? Jt(e) : (q(
    t._popupRedirectResolver,
    t,
    "argument-error"
    /* AuthErrorCode.ARGUMENT_ERROR */
  ), t._popupRedirectResolver);
}
class Jo extends Bu {
  constructor(e) {
    super(
      "custom",
      "custom"
      /* ProviderId.CUSTOM */
    ), this.params = e;
  }
  _getIdTokenResponse(e) {
    return Wn(e, this._buildIdpRequest());
  }
  _linkToIdToken(e, n) {
    return Wn(e, this._buildIdpRequest(n));
  }
  _getReauthenticationResolver(e) {
    return Wn(e, this._buildIdpRequest());
  }
  _buildIdpRequest(e) {
    const n = {
      requestUri: this.params.requestUri,
      sessionId: this.params.sessionId,
      postBody: this.params.postBody,
      tenantId: this.params.tenantId,
      pendingToken: this.params.pendingToken,
      returnSecureToken: !0,
      returnIdpCredential: !0
    };
    return e && (n.idToken = e), n;
  }
}
function n0(t) {
  return Ym(t.auth, new Jo(t), t.bypassAuthState);
}
function r0(t) {
  const { auth: e, user: n } = t;
  return q(
    n,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Jm(n, new Jo(t), t.bypassAuthState);
}
async function s0(t) {
  const { auth: e, user: n } = t;
  return q(
    n,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), qm(n, new Jo(t), t.bypassAuthState);
}
class Xu {
  constructor(e, n, r, s, i = !1) {
    this.auth = e, this.resolver = r, this.user = s, this.bypassAuthState = i, this.pendingPromise = null, this.eventManager = null, this.isProcessingEvent = !1, this.filter = Array.isArray(n) ? n : [n];
  }
  execute() {
    return new Promise(async (e, n) => {
      this.pendingPromise = { resolve: e, reject: n };
      try {
        if (this.eventManager = await this.resolver._initialize(this.auth), !this.pendingPromise || (await this.onExecution(), !this.pendingPromise))
          return;
        this.eventManager.registerConsumer(this);
      } catch (r) {
        this.reject(r);
      }
    });
  }
  async onAuthEvent(e) {
    if (!this.pendingPromise || this.isProcessingEvent)
      return;
    this.isProcessingEvent = !0, this.unregisterConsumer();
    const { urlResponse: n, sessionId: r, postBody: s, tenantId: i, error: o, type: a } = e;
    if (o) {
      this.reject(o);
      return;
    }
    const c = {
      auth: this.auth,
      requestUri: n,
      sessionId: r,
      tenantId: i || void 0,
      postBody: s || void 0,
      user: this.user,
      bypassAuthState: this.bypassAuthState
    };
    let l;
    try {
      l = await this.getIdpTask(a)(c);
    } catch (h) {
      this.reject(h);
      return;
    }
    this.resolve(l);
  }
  onError(e) {
    this.isProcessingEvent || this.reject(e);
  }
  getIdpTask(e) {
    switch (e) {
      case "signInViaPopup":
      case "signInViaRedirect":
        return n0;
      case "linkViaPopup":
      case "linkViaRedirect":
        return s0;
      case "reauthViaPopup":
      case "reauthViaRedirect":
        return r0;
      default:
        en(
          this.auth,
          "internal-error"
          /* AuthErrorCode.INTERNAL_ERROR */
        );
    }
  }
  resolve(e) {
    if (!this.pendingPromise)
      return;
    const { resolve: n } = this.pendingPromise;
    this.pendingPromise = null, n(e), this.unregisterAndCleanUp();
  }
  reject(e) {
    if (!this.pendingPromise)
      return;
    const { reject: n } = this.pendingPromise;
    this.pendingPromise = null, n(e), this.unregisterAndCleanUp();
  }
  unregisterConsumer() {
    this.eventManager && (this.eventManager.unregisterConsumer(this), this.eventManager = null);
  }
  unregisterAndCleanUp() {
    this.unregisterConsumer(), this.pendingPromise = null, this.cleanUp();
  }
}
const i0 = new Br(2e3, 1e4);
async function o0(t, e, n) {
  if (lt(t.app))
    return Promise.reject(st(
      t,
      "operation-not-supported-in-this-environment"
      /* AuthErrorCode.OPERATION_NOT_SUPPORTED */
    ));
  const r = Ko(t);
  _m(t, e, qo);
  const s = Yu(r, n);
  return new cn(r, "signInViaPopup", e, s).executeNotNull();
}
class cn extends Xu {
  constructor(e, n, r, s, i) {
    super(e, n, s, i), this.provider = r, this.authWindow = null, this.pollId = null, this.pollStopped = !1, cn.currentPopupAction && cn.currentPopupAction.cancel(), cn.currentPopupAction = this;
  }
  async executeNotNull() {
    const e = await this.execute();
    return q(
      e,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), e;
  }
  async onExecution() {
    Cn(this.filter.length === 1, "Popup operations only handle one event");
    const e = Ju();
    if (this.authWindow = await this.resolver._openPopup(
      this.auth,
      this.provider,
      this.filter[0],
      // There's always one, see constructor
      e
    ), this.pollStopped) {
      this.authWindow.close(), this.authWindow = null;
      return;
    }
    this.authWindow.associatedEvent = e, this.resolver._originValidation(this.auth).catch((n) => {
      this.reject(n);
    }), this.resolver._isIframeWebStorageSupported(this.auth, (n) => {
      n || this.reject(st(
        this.auth,
        "web-storage-unsupported"
        /* AuthErrorCode.WEB_STORAGE_UNSUPPORTED */
      ));
    }), this.pollUserCancellation();
  }
  onAuthEvent(e) {
    return this.stopPolling(), super.onAuthEvent(e);
  }
  get eventId() {
    return this.authWindow?.associatedEvent || null;
  }
  cancel() {
    this.reject(st(
      this.auth,
      "cancelled-popup-request"
      /* AuthErrorCode.EXPIRED_POPUP_REQUEST */
    ));
  }
  cleanUp() {
    this.authWindow && this.authWindow.close(), this.stopPolling(), this.authWindow = null, cn.currentPopupAction === this && (cn.currentPopupAction = null);
  }
  stopPolling() {
    this.pollStopped = !0, this.pollId !== null && (window.clearTimeout(this.pollId), this.pollId = null);
  }
  pollUserCancellation() {
    const e = () => {
      if (!this.pollStopped) {
        if (this.authWindow?.window?.closed) {
          this.pollId = window.setTimeout(
            () => {
              this.pollId = null, !this.pollStopped && this.reject(st(
                this.auth,
                "popup-closed-by-user"
                /* AuthErrorCode.POPUP_CLOSED_BY_USER */
              ));
            },
            2e3
            /* _Timeout.AUTH_EVENT */
          );
          return;
        }
        this.pollId = window.setTimeout(e, i0.get());
      }
    };
    e();
  }
}
cn.currentPopupAction = null;
const a0 = "pendingRedirect", gs = /* @__PURE__ */ new Map();
class c0 extends Xu {
  constructor(e, n, r = !1) {
    super(e, [
      "signInViaRedirect",
      "linkViaRedirect",
      "reauthViaRedirect",
      "unknown"
      /* AuthEventType.UNKNOWN */
    ], n, void 0, r), this.eventId = null;
  }
  /**
   * Override the execute function; if we already have a redirect result, then
   * just return it.
   */
  async execute() {
    let e = gs.get(this.auth._key());
    if (!e) {
      try {
        const r = await l0(this.resolver, this.auth) ? await super.execute() : null;
        e = () => Promise.resolve(r);
      } catch (n) {
        e = () => Promise.reject(n);
      }
      gs.set(this.auth._key(), e);
    }
    return this.bypassAuthState || gs.set(this.auth._key(), () => Promise.resolve(null)), e();
  }
  async onAuthEvent(e) {
    if (e.type === "signInViaRedirect")
      return super.onAuthEvent(e);
    if (e.type === "unknown") {
      this.resolve(null);
      return;
    }
    if (e.eventId) {
      const n = await this.auth._redirectUserForId(e.eventId);
      if (n)
        return this.user = n, super.onAuthEvent(e);
      this.resolve(null);
    }
  }
  async onExecution() {
  }
  cleanUp() {
  }
}
async function l0(t, e) {
  const n = h0(e), r = f0(t);
  if (!await r._isAvailable())
    return !1;
  const s = await r._get(n) === "true";
  return await r._remove(n), s;
}
function u0(t, e) {
  gs.set(t._key(), e);
}
function f0(t) {
  return Jt(t._redirectPersistence);
}
function h0(t) {
  return ps(a0, t.config.apiKey, t.name);
}
async function d0(t, e, n = !1) {
  if (lt(t.app))
    return Promise.reject(xn(t));
  const r = Ko(t), s = Yu(r, e), o = await new c0(r, s, n).execute();
  return o && !n && (delete o.user._redirectEventId, await r._persistUserIfCurrent(o.user), await r._setRedirectUser(null, e)), o;
}
const p0 = 600 * 1e3;
class g0 {
  constructor(e) {
    this.auth = e, this.cachedEventUids = /* @__PURE__ */ new Set(), this.consumers = /* @__PURE__ */ new Set(), this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now();
  }
  registerConsumer(e) {
    this.consumers.add(e), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, e) && (this.sendToConsumer(this.queuedRedirectEvent, e), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null);
  }
  unregisterConsumer(e) {
    this.consumers.delete(e);
  }
  onEvent(e) {
    if (this.hasEventBeenHandled(e))
      return !1;
    let n = !1;
    return this.consumers.forEach((r) => {
      this.isEventForConsumer(e, r) && (n = !0, this.sendToConsumer(e, r), this.saveEventToCache(e));
    }), this.hasHandledPotentialRedirect || !m0(e) || (this.hasHandledPotentialRedirect = !0, n || (this.queuedRedirectEvent = e, n = !0)), n;
  }
  sendToConsumer(e, n) {
    if (e.error && !Zu(e)) {
      const r = e.error.code?.split("auth/")[1] || "internal-error";
      n.onError(st(this.auth, r));
    } else
      n.onAuthEvent(e);
  }
  isEventForConsumer(e, n) {
    const r = n.eventId === null || !!e.eventId && e.eventId === n.eventId;
    return n.filter.includes(e.type) && r;
  }
  hasEventBeenHandled(e) {
    return Date.now() - this.lastProcessedEventTime >= p0 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ic(e));
  }
  saveEventToCache(e) {
    this.cachedEventUids.add(Ic(e)), this.lastProcessedEventTime = Date.now();
  }
}
function Ic(t) {
  return [t.type, t.eventId, t.sessionId, t.tenantId].filter((e) => e).join("-");
}
function Zu({ type: t, error: e }) {
  return t === "unknown" && e?.code === "auth/no-auth-event";
}
function m0(t) {
  switch (t.type) {
    case "signInViaRedirect":
    case "linkViaRedirect":
    case "reauthViaRedirect":
      return !0;
    case "unknown":
      return Zu(t);
    default:
      return !1;
  }
}
async function _0(t, e = {}) {
  return nr(t, "GET", "/v1/projects", e);
}
const y0 = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, b0 = /^https?/;
async function v0(t) {
  if (t.config.emulator)
    return;
  const { authorizedDomains: e } = await _0(t);
  for (const n of e)
    try {
      if (w0(n))
        return;
    } catch {
    }
  en(
    t,
    "unauthorized-domain"
    /* AuthErrorCode.INVALID_ORIGIN */
  );
}
function w0(t) {
  const e = ao(), { protocol: n, hostname: r } = new URL(e);
  if (t.startsWith("chrome-extension://")) {
    const o = new URL(t);
    return o.hostname === "" && r === "" ? n === "chrome-extension:" && t.replace("chrome-extension://", "") === e.replace("chrome-extension://", "") : n === "chrome-extension:" && o.hostname === r;
  }
  if (!b0.test(n))
    return !1;
  if (y0.test(t))
    return r === t;
  const s = t.replace(/\./g, "\\.");
  return new RegExp("^(.+\\." + s + "|" + s + ")$", "i").test(r);
}
const I0 = new Br(3e4, 6e4);
function Ec() {
  const t = gn().___jsl;
  if (t?.H) {
    for (const e of Object.keys(t.H))
      if (t.H[e].r = t.H[e].r || [], t.H[e].L = t.H[e].L || [], t.H[e].r = [...t.H[e].L], t.CP)
        for (let n = 0; n < t.CP.length; n++)
          t.CP[n] = null;
  }
}
function E0(t) {
  return new Promise((e, n) => {
    function r() {
      Ec(), gapi.load("gapi.iframes", {
        callback: () => {
          e(gapi.iframes.getContext());
        },
        ontimeout: () => {
          Ec(), n(st(
            t,
            "network-request-failed"
            /* AuthErrorCode.NETWORK_REQUEST_FAILED */
          ));
        },
        timeout: I0.get()
      });
    }
    if (gn().gapi?.iframes?.Iframe)
      e(gapi.iframes.getContext());
    else if (gn().gapi?.load)
      r();
    else {
      const s = zm("iframefcb");
      return gn()[s] = () => {
        gapi.load ? r() : n(st(
          t,
          "network-request-failed"
          /* AuthErrorCode.NETWORK_REQUEST_FAILED */
        ));
      }, Hm(`${Bm()}?onload=${s}`).catch((i) => n(i));
    }
  }).catch((e) => {
    throw ms = null, e;
  });
}
let ms = null;
function T0(t) {
  return ms = ms || E0(t), ms;
}
const S0 = new Br(5e3, 15e3), A0 = "__/auth/iframe", x0 = "emulator/auth/iframe", N0 = {
  style: {
    position: "absolute",
    top: "-100px",
    width: "1px",
    height: "1px"
  },
  "aria-hidden": "true",
  tabindex: "-1"
}, P0 = /* @__PURE__ */ new Map([
  ["identitytoolkit.googleapis.com", "p"],
  // production
  ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
  // staging
  ["test-identitytoolkit.sandbox.googleapis.com", "t"]
  // test
]);
function R0(t) {
  const e = t.config;
  q(
    e.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  );
  const n = e.emulator ? jo(e, x0) : `https://${t.config.authDomain}/${A0}`, r = {
    apiKey: e.apiKey,
    appName: t.name,
    v: tr
  }, s = P0.get(t.config.apiHost);
  s && (r.eid = s);
  const i = t._getFrameworks();
  return i.length && (r.fw = i.join(",")), `${n}?${Hr(r).slice(1)}`;
}
async function C0(t) {
  const e = await T0(t), n = gn().gapi;
  return q(
    n,
    t,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), e.open({
    where: document.body,
    url: R0(t),
    messageHandlersFilter: n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
    attributes: N0,
    dontclear: !0
  }, (r) => new Promise(async (s, i) => {
    await r.restyle({
      // Prevent iframe from closing on mouse out.
      setHideOnLeave: !1
    });
    const o = st(
      t,
      "network-request-failed"
      /* AuthErrorCode.NETWORK_REQUEST_FAILED */
    ), a = gn().setTimeout(() => {
      i(o);
    }, S0.get());
    function c() {
      gn().clearTimeout(a), s(r);
    }
    r.ping(c).then(c, () => {
      i(o);
    });
  }));
}
const k0 = {
  location: "yes",
  resizable: "yes",
  statusbar: "yes",
  toolbar: "no"
}, D0 = 500, O0 = 600, V0 = "_blank", M0 = "http://localhost";
class Tc {
  constructor(e) {
    this.window = e, this.associatedEvent = null;
  }
  close() {
    if (this.window)
      try {
        this.window.close();
      } catch {
      }
  }
}
function U0(t, e, n, r = D0, s = O0) {
  const i = Math.max((window.screen.availHeight - s) / 2, 0).toString(), o = Math.max((window.screen.availWidth - r) / 2, 0).toString();
  let a = "";
  const c = {
    ...k0,
    width: r.toString(),
    height: s.toString(),
    top: i,
    left: o
  }, l = $e().toLowerCase();
  n && (a = Mu(l) ? V0 : n), Ou(l) && (e = e || M0, c.scrollbars = "yes");
  const h = Object.entries(c).reduce((w, [x, I]) => `${w}${x}=${I},`, "");
  if (Om(l) && a !== "_self")
    return L0(e || "", a), new Tc(null);
  const g = window.open(e || "", a, h);
  q(
    g,
    t,
    "popup-blocked"
    /* AuthErrorCode.POPUP_BLOCKED */
  );
  try {
    g.focus();
  } catch {
  }
  return new Tc(g);
}
function L0(t, e) {
  const n = document.createElement("a");
  n.href = t, n.target = e;
  const r = document.createEvent("MouseEvent");
  r.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), n.dispatchEvent(r);
}
const F0 = "__/auth/handler", $0 = "emulator/auth/handler", j0 = encodeURIComponent("fac");
async function Sc(t, e, n, r, s, i) {
  q(
    t.config.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  ), q(
    t.config.apiKey,
    t,
    "invalid-api-key"
    /* AuthErrorCode.INVALID_API_KEY */
  );
  const o = {
    apiKey: t.config.apiKey,
    appName: t.name,
    authType: n,
    redirectUrl: r,
    v: tr,
    eventId: s
  };
  if (e instanceof qo) {
    e.setDefaultLanguage(t.languageCode), o.providerId = e.providerId || "", Yp(e.getCustomParameters()) || (o.customParameters = JSON.stringify(e.getCustomParameters()));
    for (const [h, g] of Object.entries({}))
      o[h] = g;
  }
  if (e instanceof zr) {
    const h = e.getScopes().filter((g) => g !== "");
    h.length > 0 && (o.scopes = h.join(","));
  }
  t.tenantId && (o.tid = t.tenantId);
  const a = o;
  for (const h of Object.keys(a))
    a[h] === void 0 && delete a[h];
  const c = await t._getAppCheckToken(), l = c ? `#${j0}=${encodeURIComponent(c)}` : "";
  return `${H0(t)}?${Hr(a).slice(1)}${l}`;
}
function H0({ config: t }) {
  return t.emulator ? jo(t, $0) : `https://${t.authDomain}/${F0}`;
}
const Vi = "webStorageSupport";
class B0 {
  constructor() {
    this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = qu, this._completeRedirectFn = d0, this._overrideRedirectResult = u0;
  }
  // Wrapping in async even though we don't await anywhere in order
  // to make sure errors are raised as promise rejections
  async _openPopup(e, n, r, s) {
    Cn(this.eventManagers[e._key()]?.manager, "_initialize() not called before _openPopup()");
    const i = await Sc(e, n, r, ao(), s);
    return U0(e, i, Ju());
  }
  async _openRedirect(e, n, r, s) {
    await this._originValidation(e);
    const i = await Sc(e, n, r, ao(), s);
    return t0(i), new Promise(() => {
    });
  }
  _initialize(e) {
    const n = e._key();
    if (this.eventManagers[n]) {
      const { manager: s, promise: i } = this.eventManagers[n];
      return s ? Promise.resolve(s) : (Cn(i, "If manager is not set, promise should be"), i);
    }
    const r = this.initAndGetManager(e);
    return this.eventManagers[n] = { promise: r }, r.catch(() => {
      delete this.eventManagers[n];
    }), r;
  }
  async initAndGetManager(e) {
    const n = await C0(e), r = new g0(e);
    return n.register("authEvent", (s) => (q(
      s?.authEvent,
      e,
      "invalid-auth-event"
      /* AuthErrorCode.INVALID_AUTH_EVENT */
    ), {
      status: r.onEvent(s.authEvent) ? "ACK" : "ERROR"
      /* GapiOutcome.ERROR */
    }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[e._key()] = { manager: r }, this.iframes[e._key()] = n, r;
  }
  _isIframeWebStorageSupported(e, n) {
    this.iframes[e._key()].send(Vi, { type: Vi }, (s) => {
      const i = s?.[0]?.[Vi];
      i !== void 0 && n(!!i), en(
        e,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
    }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
  }
  _originValidation(e) {
    const n = e._key();
    return this.originValidationPromises[n] || (this.originValidationPromises[n] = v0(e)), this.originValidationPromises[n];
  }
  get _shouldInitProactively() {
    return ju() || Vu() || Wo();
  }
}
const z0 = B0;
var Ac = "@firebase/auth", xc = "1.13.13";
class W0 {
  constructor(e) {
    this.auth = e, this.internalListeners = /* @__PURE__ */ new Map();
  }
  getUid() {
    return this.assertAuthConfigured(), this.auth.currentUser?.uid || null;
  }
  async getToken(e) {
    return this.assertAuthConfigured(), await this.auth._initializationPromise, this.auth.currentUser ? { accessToken: await this.auth.currentUser.getIdToken(e) } : null;
  }
  addAuthTokenListener(e) {
    if (this.assertAuthConfigured(), this.internalListeners.has(e))
      return;
    const n = this.auth.onIdTokenChanged((r) => {
      e(r?.stsTokenManager.accessToken || null);
    });
    this.internalListeners.set(e, n), this.updateProactiveRefresh();
  }
  removeAuthTokenListener(e) {
    this.assertAuthConfigured();
    const n = this.internalListeners.get(e);
    n && (this.internalListeners.delete(e), n(), this.updateProactiveRefresh());
  }
  assertAuthConfigured() {
    q(
      this.auth._initializationPromise,
      "dependent-sdk-initialized-before-auth"
      /* AuthErrorCode.DEPENDENT_SDK_INIT_BEFORE_AUTH */
    );
  }
  updateProactiveRefresh() {
    this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh();
  }
}
function K0(t) {
  switch (t) {
    case "Node":
      return "node";
    case "ReactNative":
      return "rn";
    case "Worker":
      return "webworker";
    case "Cordova":
      return "cordova";
    case "WebExtension":
      return "web-extension";
    default:
      return;
  }
}
function G0(t) {
  Jn(new Rn(
    "auth",
    (e, { options: n }) => {
      const r = e.getProvider("app").getImmediate(), s = e.getProvider("heartbeat"), i = e.getProvider("app-check-internal"), { apiKey: o, authDomain: a } = r.options;
      q(o && !o.includes(":"), "invalid-api-key", { appName: r.name });
      const c = {
        apiKey: o,
        authDomain: a,
        clientPlatform: t,
        apiHost: "identitytoolkit.googleapis.com",
        tokenApiHost: "securetoken.googleapis.com",
        apiScheme: "https",
        sdkClientVersion: Hu(t)
      }, l = new $m(r, s, i, c);
      return Km(l, n), l;
    },
    "PUBLIC"
    /* ComponentType.PUBLIC */
  ).setInstantiationMode(
    "EXPLICIT"
    /* InstantiationMode.EXPLICIT */
  ).setInstanceCreatedCallback((e, n, r) => {
    e.getProvider(
      "auth-internal"
      /* _ComponentName.AUTH_INTERNAL */
    ).initialize();
  })), Jn(new Rn(
    "auth-internal",
    (e) => {
      const n = Ko(e.getProvider(
        "auth"
        /* _ComponentName.AUTH */
      ).getImmediate());
      return ((r) => new W0(r))(n);
    },
    "PRIVATE"
    /* ComponentType.PRIVATE */
  ).setInstantiationMode(
    "EXPLICIT"
    /* InstantiationMode.EXPLICIT */
  )), pn(Ac, xc, K0(t)), pn(Ac, xc, "esm2020");
}
function q0() {
  return document.getElementsByTagName("head")?.[0] ?? document;
}
function J0(t) {
  return new Promise((e, n) => {
    const r = document.createElement("script");
    try {
      dm(r, t);
    } catch (s) {
      n(s);
      return;
    }
    r.onload = e, r.onerror = (s) => {
      const i = st(
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      i.customData = s, n(i);
    }, r.type = "text/javascript", r.charset = "UTF-8", q0().appendChild(r);
  });
}
const Y0 = 300;
Lp("authIdTokenMaxAge");
jm({
  loadJS: J0,
  gapiScript: "https://apis.google.com/js/api.js",
  recaptchaV2Script: "https://www.google.com/recaptcha/api.js",
  recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render="
});
G0(
  "Browser"
  /* ClientPlatform.BROWSER */
);
var Nc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
var Qu;
(function() {
  var t;
  function e(p, u) {
    function d() {
    }
    d.prototype = u.prototype, p.F = u.prototype, p.prototype = new d(), p.prototype.constructor = p, p.D = function(b, y, v) {
      for (var m = Array(arguments.length - 2), Ne = 2; Ne < arguments.length; Ne++) m[Ne - 2] = arguments[Ne];
      return u.prototype[y].apply(b, m);
    };
  }
  function n() {
    this.blockSize = -1;
  }
  function r() {
    this.blockSize = -1, this.blockSize = 64, this.g = Array(4), this.C = Array(this.blockSize), this.o = this.h = 0, this.u();
  }
  e(r, n), r.prototype.u = function() {
    this.g[0] = 1732584193, this.g[1] = 4023233417, this.g[2] = 2562383102, this.g[3] = 271733878, this.o = this.h = 0;
  };
  function s(p, u, d) {
    d || (d = 0);
    const b = Array(16);
    if (typeof u == "string") for (var y = 0; y < 16; ++y) b[y] = u.charCodeAt(d++) | u.charCodeAt(d++) << 8 | u.charCodeAt(d++) << 16 | u.charCodeAt(d++) << 24;
    else for (y = 0; y < 16; ++y) b[y] = u[d++] | u[d++] << 8 | u[d++] << 16 | u[d++] << 24;
    u = p.g[0], d = p.g[1], y = p.g[2];
    let v = p.g[3], m;
    m = u + (v ^ d & (y ^ v)) + b[0] + 3614090360 & 4294967295, u = d + (m << 7 & 4294967295 | m >>> 25), m = v + (y ^ u & (d ^ y)) + b[1] + 3905402710 & 4294967295, v = u + (m << 12 & 4294967295 | m >>> 20), m = y + (d ^ v & (u ^ d)) + b[2] + 606105819 & 4294967295, y = v + (m << 17 & 4294967295 | m >>> 15), m = d + (u ^ y & (v ^ u)) + b[3] + 3250441966 & 4294967295, d = y + (m << 22 & 4294967295 | m >>> 10), m = u + (v ^ d & (y ^ v)) + b[4] + 4118548399 & 4294967295, u = d + (m << 7 & 4294967295 | m >>> 25), m = v + (y ^ u & (d ^ y)) + b[5] + 1200080426 & 4294967295, v = u + (m << 12 & 4294967295 | m >>> 20), m = y + (d ^ v & (u ^ d)) + b[6] + 2821735955 & 4294967295, y = v + (m << 17 & 4294967295 | m >>> 15), m = d + (u ^ y & (v ^ u)) + b[7] + 4249261313 & 4294967295, d = y + (m << 22 & 4294967295 | m >>> 10), m = u + (v ^ d & (y ^ v)) + b[8] + 1770035416 & 4294967295, u = d + (m << 7 & 4294967295 | m >>> 25), m = v + (y ^ u & (d ^ y)) + b[9] + 2336552879 & 4294967295, v = u + (m << 12 & 4294967295 | m >>> 20), m = y + (d ^ v & (u ^ d)) + b[10] + 4294925233 & 4294967295, y = v + (m << 17 & 4294967295 | m >>> 15), m = d + (u ^ y & (v ^ u)) + b[11] + 2304563134 & 4294967295, d = y + (m << 22 & 4294967295 | m >>> 10), m = u + (v ^ d & (y ^ v)) + b[12] + 1804603682 & 4294967295, u = d + (m << 7 & 4294967295 | m >>> 25), m = v + (y ^ u & (d ^ y)) + b[13] + 4254626195 & 4294967295, v = u + (m << 12 & 4294967295 | m >>> 20), m = y + (d ^ v & (u ^ d)) + b[14] + 2792965006 & 4294967295, y = v + (m << 17 & 4294967295 | m >>> 15), m = d + (u ^ y & (v ^ u)) + b[15] + 1236535329 & 4294967295, d = y + (m << 22 & 4294967295 | m >>> 10), m = u + (y ^ v & (d ^ y)) + b[1] + 4129170786 & 4294967295, u = d + (m << 5 & 4294967295 | m >>> 27), m = v + (d ^ y & (u ^ d)) + b[6] + 3225465664 & 4294967295, v = u + (m << 9 & 4294967295 | m >>> 23), m = y + (u ^ d & (v ^ u)) + b[11] + 643717713 & 4294967295, y = v + (m << 14 & 4294967295 | m >>> 18), m = d + (v ^ u & (y ^ v)) + b[0] + 3921069994 & 4294967295, d = y + (m << 20 & 4294967295 | m >>> 12), m = u + (y ^ v & (d ^ y)) + b[5] + 3593408605 & 4294967295, u = d + (m << 5 & 4294967295 | m >>> 27), m = v + (d ^ y & (u ^ d)) + b[10] + 38016083 & 4294967295, v = u + (m << 9 & 4294967295 | m >>> 23), m = y + (u ^ d & (v ^ u)) + b[15] + 3634488961 & 4294967295, y = v + (m << 14 & 4294967295 | m >>> 18), m = d + (v ^ u & (y ^ v)) + b[4] + 3889429448 & 4294967295, d = y + (m << 20 & 4294967295 | m >>> 12), m = u + (y ^ v & (d ^ y)) + b[9] + 568446438 & 4294967295, u = d + (m << 5 & 4294967295 | m >>> 27), m = v + (d ^ y & (u ^ d)) + b[14] + 3275163606 & 4294967295, v = u + (m << 9 & 4294967295 | m >>> 23), m = y + (u ^ d & (v ^ u)) + b[3] + 4107603335 & 4294967295, y = v + (m << 14 & 4294967295 | m >>> 18), m = d + (v ^ u & (y ^ v)) + b[8] + 1163531501 & 4294967295, d = y + (m << 20 & 4294967295 | m >>> 12), m = u + (y ^ v & (d ^ y)) + b[13] + 2850285829 & 4294967295, u = d + (m << 5 & 4294967295 | m >>> 27), m = v + (d ^ y & (u ^ d)) + b[2] + 4243563512 & 4294967295, v = u + (m << 9 & 4294967295 | m >>> 23), m = y + (u ^ d & (v ^ u)) + b[7] + 1735328473 & 4294967295, y = v + (m << 14 & 4294967295 | m >>> 18), m = d + (v ^ u & (y ^ v)) + b[12] + 2368359562 & 4294967295, d = y + (m << 20 & 4294967295 | m >>> 12), m = u + (d ^ y ^ v) + b[5] + 4294588738 & 4294967295, u = d + (m << 4 & 4294967295 | m >>> 28), m = v + (u ^ d ^ y) + b[8] + 2272392833 & 4294967295, v = u + (m << 11 & 4294967295 | m >>> 21), m = y + (v ^ u ^ d) + b[11] + 1839030562 & 4294967295, y = v + (m << 16 & 4294967295 | m >>> 16), m = d + (y ^ v ^ u) + b[14] + 4259657740 & 4294967295, d = y + (m << 23 & 4294967295 | m >>> 9), m = u + (d ^ y ^ v) + b[1] + 2763975236 & 4294967295, u = d + (m << 4 & 4294967295 | m >>> 28), m = v + (u ^ d ^ y) + b[4] + 1272893353 & 4294967295, v = u + (m << 11 & 4294967295 | m >>> 21), m = y + (v ^ u ^ d) + b[7] + 4139469664 & 4294967295, y = v + (m << 16 & 4294967295 | m >>> 16), m = d + (y ^ v ^ u) + b[10] + 3200236656 & 4294967295, d = y + (m << 23 & 4294967295 | m >>> 9), m = u + (d ^ y ^ v) + b[13] + 681279174 & 4294967295, u = d + (m << 4 & 4294967295 | m >>> 28), m = v + (u ^ d ^ y) + b[0] + 3936430074 & 4294967295, v = u + (m << 11 & 4294967295 | m >>> 21), m = y + (v ^ u ^ d) + b[3] + 3572445317 & 4294967295, y = v + (m << 16 & 4294967295 | m >>> 16), m = d + (y ^ v ^ u) + b[6] + 76029189 & 4294967295, d = y + (m << 23 & 4294967295 | m >>> 9), m = u + (d ^ y ^ v) + b[9] + 3654602809 & 4294967295, u = d + (m << 4 & 4294967295 | m >>> 28), m = v + (u ^ d ^ y) + b[12] + 3873151461 & 4294967295, v = u + (m << 11 & 4294967295 | m >>> 21), m = y + (v ^ u ^ d) + b[15] + 530742520 & 4294967295, y = v + (m << 16 & 4294967295 | m >>> 16), m = d + (y ^ v ^ u) + b[2] + 3299628645 & 4294967295, d = y + (m << 23 & 4294967295 | m >>> 9), m = u + (y ^ (d | ~v)) + b[0] + 4096336452 & 4294967295, u = d + (m << 6 & 4294967295 | m >>> 26), m = v + (d ^ (u | ~y)) + b[7] + 1126891415 & 4294967295, v = u + (m << 10 & 4294967295 | m >>> 22), m = y + (u ^ (v | ~d)) + b[14] + 2878612391 & 4294967295, y = v + (m << 15 & 4294967295 | m >>> 17), m = d + (v ^ (y | ~u)) + b[5] + 4237533241 & 4294967295, d = y + (m << 21 & 4294967295 | m >>> 11), m = u + (y ^ (d | ~v)) + b[12] + 1700485571 & 4294967295, u = d + (m << 6 & 4294967295 | m >>> 26), m = v + (d ^ (u | ~y)) + b[3] + 2399980690 & 4294967295, v = u + (m << 10 & 4294967295 | m >>> 22), m = y + (u ^ (v | ~d)) + b[10] + 4293915773 & 4294967295, y = v + (m << 15 & 4294967295 | m >>> 17), m = d + (v ^ (y | ~u)) + b[1] + 2240044497 & 4294967295, d = y + (m << 21 & 4294967295 | m >>> 11), m = u + (y ^ (d | ~v)) + b[8] + 1873313359 & 4294967295, u = d + (m << 6 & 4294967295 | m >>> 26), m = v + (d ^ (u | ~y)) + b[15] + 4264355552 & 4294967295, v = u + (m << 10 & 4294967295 | m >>> 22), m = y + (u ^ (v | ~d)) + b[6] + 2734768916 & 4294967295, y = v + (m << 15 & 4294967295 | m >>> 17), m = d + (v ^ (y | ~u)) + b[13] + 1309151649 & 4294967295, d = y + (m << 21 & 4294967295 | m >>> 11), m = u + (y ^ (d | ~v)) + b[4] + 4149444226 & 4294967295, u = d + (m << 6 & 4294967295 | m >>> 26), m = v + (d ^ (u | ~y)) + b[11] + 3174756917 & 4294967295, v = u + (m << 10 & 4294967295 | m >>> 22), m = y + (u ^ (v | ~d)) + b[2] + 718787259 & 4294967295, y = v + (m << 15 & 4294967295 | m >>> 17), m = d + (v ^ (y | ~u)) + b[9] + 3951481745 & 4294967295, p.g[0] = p.g[0] + u & 4294967295, p.g[1] = p.g[1] + (y + (m << 21 & 4294967295 | m >>> 11)) & 4294967295, p.g[2] = p.g[2] + y & 4294967295, p.g[3] = p.g[3] + v & 4294967295;
  }
  r.prototype.v = function(p, u) {
    u === void 0 && (u = p.length);
    const d = u - this.blockSize, b = this.C;
    let y = this.h, v = 0;
    for (; v < u; ) {
      if (y == 0) for (; v <= d; ) s(this, p, v), v += this.blockSize;
      if (typeof p == "string") {
        for (; v < u; )
          if (b[y++] = p.charCodeAt(v++), y == this.blockSize) {
            s(this, b), y = 0;
            break;
          }
      } else for (; v < u; ) if (b[y++] = p[v++], y == this.blockSize) {
        s(this, b), y = 0;
        break;
      }
    }
    this.h = y, this.o += u;
  }, r.prototype.A = function() {
    var p = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h);
    p[0] = 128;
    for (var u = 1; u < p.length - 8; ++u) p[u] = 0;
    u = this.o * 8;
    for (var d = p.length - 8; d < p.length; ++d) p[d] = u & 255, u /= 256;
    for (this.v(p), p = Array(16), u = 0, d = 0; d < 4; ++d) for (let b = 0; b < 32; b += 8) p[u++] = this.g[d] >>> b & 255;
    return p;
  };
  function i(p, u) {
    var d = a;
    return Object.prototype.hasOwnProperty.call(d, p) ? d[p] : d[p] = u(p);
  }
  function o(p, u) {
    this.h = u;
    const d = [];
    let b = !0;
    for (let y = p.length - 1; y >= 0; y--) {
      const v = p[y] | 0;
      b && v == u || (d[y] = v, b = !1);
    }
    this.g = d;
  }
  var a = {};
  function c(p) {
    return -128 <= p && p < 128 ? i(p, function(u) {
      return new o([u | 0], u < 0 ? -1 : 0);
    }) : new o([p | 0], p < 0 ? -1 : 0);
  }
  function l(p) {
    if (isNaN(p) || !isFinite(p)) return g;
    if (p < 0) return D(l(-p));
    const u = [];
    let d = 1;
    for (let b = 0; p >= d; b++) u[b] = p / d | 0, d *= 4294967296;
    return new o(u, 0);
  }
  function h(p, u) {
    if (p.length == 0) throw Error("number format error: empty string");
    if (u = u || 10, u < 2 || 36 < u) throw Error("radix out of range: " + u);
    if (p.charAt(0) == "-") return D(h(p.substring(1), u));
    if (p.indexOf("-") >= 0) throw Error('number format error: interior "-" character');
    const d = l(Math.pow(u, 8));
    let b = g;
    for (let v = 0; v < p.length; v += 8) {
      var y = Math.min(8, p.length - v);
      const m = parseInt(p.substring(v, v + y), u);
      y < 8 ? (y = l(Math.pow(u, y)), b = b.j(y).add(l(m))) : (b = b.j(d), b = b.add(l(m)));
    }
    return b;
  }
  var g = c(0), w = c(1), x = c(16777216);
  t = o.prototype, t.m = function() {
    if (T(this)) return -D(this).m();
    let p = 0, u = 1;
    for (let d = 0; d < this.g.length; d++) {
      const b = this.i(d);
      p += (b >= 0 ? b : 4294967296 + b) * u, u *= 4294967296;
    }
    return p;
  }, t.toString = function(p) {
    if (p = p || 10, p < 2 || 36 < p) throw Error("radix out of range: " + p);
    if (I(this)) return "0";
    if (T(this)) return "-" + D(this).toString(p);
    const u = l(Math.pow(p, 6));
    var d = this;
    let b = "";
    for (; ; ) {
      const y = X(d, u).g;
      d = U(d, y.j(u));
      let v = ((d.g.length > 0 ? d.g[0] : d.h) >>> 0).toString(p);
      if (d = y, I(d)) return v + b;
      for (; v.length < 6; ) v = "0" + v;
      b = v + b;
    }
  }, t.i = function(p) {
    return p < 0 ? 0 : p < this.g.length ? this.g[p] : this.h;
  };
  function I(p) {
    if (p.h != 0) return !1;
    for (let u = 0; u < p.g.length; u++) if (p.g[u] != 0) return !1;
    return !0;
  }
  function T(p) {
    return p.h == -1;
  }
  t.l = function(p) {
    return p = U(this, p), T(p) ? -1 : I(p) ? 0 : 1;
  };
  function D(p) {
    const u = p.g.length, d = [];
    for (let b = 0; b < u; b++) d[b] = ~p.g[b];
    return new o(d, ~p.h).add(w);
  }
  t.abs = function() {
    return T(this) ? D(this) : this;
  }, t.add = function(p) {
    const u = Math.max(this.g.length, p.g.length), d = [];
    let b = 0;
    for (let y = 0; y <= u; y++) {
      let v = b + (this.i(y) & 65535) + (p.i(y) & 65535), m = (v >>> 16) + (this.i(y) >>> 16) + (p.i(y) >>> 16);
      b = m >>> 16, v &= 65535, m &= 65535, d[y] = m << 16 | v;
    }
    return new o(d, d[d.length - 1] & -2147483648 ? -1 : 0);
  };
  function U(p, u) {
    return p.add(D(u));
  }
  t.j = function(p) {
    if (I(this) || I(p)) return g;
    if (T(this)) return T(p) ? D(this).j(D(p)) : D(D(this).j(p));
    if (T(p)) return D(this.j(D(p)));
    if (this.l(x) < 0 && p.l(x) < 0) return l(this.m() * p.m());
    const u = this.g.length + p.g.length, d = [];
    for (var b = 0; b < 2 * u; b++) d[b] = 0;
    for (b = 0; b < this.g.length; b++) for (let y = 0; y < p.g.length; y++) {
      const v = this.i(b) >>> 16, m = this.i(b) & 65535, Ne = p.i(y) >>> 16, mt = p.i(y) & 65535;
      d[2 * b + 2 * y] += m * mt, M(d, 2 * b + 2 * y), d[2 * b + 2 * y + 1] += v * mt, M(d, 2 * b + 2 * y + 1), d[2 * b + 2 * y + 1] += m * Ne, M(d, 2 * b + 2 * y + 1), d[2 * b + 2 * y + 2] += v * Ne, M(d, 2 * b + 2 * y + 2);
    }
    for (p = 0; p < u; p++) d[p] = d[2 * p + 1] << 16 | d[2 * p];
    for (p = u; p < 2 * u; p++) d[p] = 0;
    return new o(d, 0);
  };
  function M(p, u) {
    for (; (p[u] & 65535) != p[u]; ) p[u + 1] += p[u] >>> 16, p[u] &= 65535, u++;
  }
  function J(p, u) {
    this.g = p, this.h = u;
  }
  function X(p, u) {
    if (I(u)) throw Error("division by zero");
    if (I(p)) return new J(g, g);
    if (T(p)) return u = X(D(p), u), new J(D(u.g), D(u.h));
    if (T(u)) return u = X(p, D(u)), new J(D(u.g), u.h);
    if (p.g.length > 30) {
      if (T(p) || T(u)) throw Error("slowDivide_ only works with positive integers.");
      for (var d = w, b = u; b.l(p) <= 0; ) d = pe(d), b = pe(b);
      var y = W(d, 1), v = W(b, 1);
      for (b = W(b, 2), d = W(d, 2); !I(b); ) {
        var m = v.add(b);
        m.l(p) <= 0 && (y = y.add(d), v = m), b = W(b, 1), d = W(d, 1);
      }
      return u = U(p, y.j(u)), new J(y, u);
    }
    for (y = g; p.l(u) >= 0; ) {
      for (d = Math.max(1, Math.floor(p.m() / u.m())), b = Math.ceil(Math.log(d) / Math.LN2), b = b <= 48 ? 1 : Math.pow(2, b - 48), v = l(d), m = v.j(u); T(m) || m.l(p) > 0; ) d -= b, v = l(d), m = v.j(u);
      I(v) && (v = w), y = y.add(v), p = U(p, m);
    }
    return new J(y, p);
  }
  t.B = function(p) {
    return X(this, p).h;
  }, t.and = function(p) {
    const u = Math.max(this.g.length, p.g.length), d = [];
    for (let b = 0; b < u; b++) d[b] = this.i(b) & p.i(b);
    return new o(d, this.h & p.h);
  }, t.or = function(p) {
    const u = Math.max(this.g.length, p.g.length), d = [];
    for (let b = 0; b < u; b++) d[b] = this.i(b) | p.i(b);
    return new o(d, this.h | p.h);
  }, t.xor = function(p) {
    const u = Math.max(this.g.length, p.g.length), d = [];
    for (let b = 0; b < u; b++) d[b] = this.i(b) ^ p.i(b);
    return new o(d, this.h ^ p.h);
  };
  function pe(p) {
    const u = p.g.length + 1, d = [];
    for (let b = 0; b < u; b++) d[b] = p.i(b) << 1 | p.i(b - 1) >>> 31;
    return new o(d, p.h);
  }
  function W(p, u) {
    const d = u >> 5;
    u %= 32;
    const b = p.g.length - d, y = [];
    for (let v = 0; v < b; v++) y[v] = u > 0 ? p.i(v + d) >>> u | p.i(v + d + 1) << 32 - u : p.i(v + d);
    return new o(y, p.h);
  }
  r.prototype.digest = r.prototype.A, r.prototype.reset = r.prototype.u, r.prototype.update = r.prototype.v, o.prototype.add = o.prototype.add, o.prototype.multiply = o.prototype.j, o.prototype.modulo = o.prototype.B, o.prototype.compare = o.prototype.l, o.prototype.toNumber = o.prototype.m, o.prototype.toString = o.prototype.toString, o.prototype.getBits = o.prototype.i, o.fromNumber = l, o.fromString = h, Qu = o;
}).apply(typeof Nc < "u" ? Nc : typeof self < "u" ? self : typeof window < "u" ? window : {});
function Re(t, e, n, r) {
  if (n === "a" && !r) throw new TypeError("Private accessor was defined without a getter");
  if (typeof e == "function" ? t !== e || !r : !e.has(t)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n === "m" ? r : n === "a" ? r.call(t) : r ? r.value : e.get(t);
}
class He {
  constructor(e) {
    this.uid = e;
  }
  isAuthenticated() {
    return this.uid != null;
  }
  /**
   * Returns a key representing this user, suitable for inclusion in a
   * dictionary.
   */
  toKey() {
    return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user";
  }
  isEqual(e) {
    return e.uid === this.uid;
  }
}
He.UNAUTHENTICATED = new He(null), // TODO(mikelehen): Look into getting a proper uid-equivalent for
// non-FirebaseAuth providers.
He.GOOGLE_CREDENTIALS = new He("google-credentials-uid"), He.FIRST_PARTY = new He("first-party-uid"), He.MOCK_USER = new He("mock-user");
let rr = "13.5.0";
function X0(t) {
  rr = t;
}
const Dn = new Lo("@firebase/firestore");
function Z0(t) {
  Dn.setLogLevel(t);
}
function On(t, ...e) {
  if (Dn.logLevel <= re.DEBUG) {
    const n = e.map(Yo);
    Dn.debug(`Firestore (${rr}): ${t}`, ...n);
  }
}
function oi(t, ...e) {
  if (Dn.logLevel <= re.ERROR) {
    const n = e.map(Yo);
    Dn.error(`Firestore (${rr}): ${t}`, ...n);
  }
}
function ef(t, ...e) {
  if (Dn.logLevel <= re.WARN) {
    const n = e.map(Yo);
    Dn.warn(`Firestore (${rr}): ${t}`, ...n);
  }
}
function Yo(t) {
  if (typeof t == "string") return t;
  try {
    return (function(n) {
      return JSON.stringify(n);
    })(t);
  } catch {
    return t;
  }
}
function _e(t, e, n) {
  let r = "Unexpected state";
  typeof e == "string" ? r = e : n = e, tf(t, r, n);
}
function tf(t, e, n) {
  let r = `FIRESTORE (${rr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;
  if (n !== void 0) try {
    r += " CONTEXT: " + JSON.stringify(n);
  } catch {
    r += " CONTEXT: " + n;
  }
  throw oi(r), new Error(r);
}
function Ye(t, e, n, r) {
  let s = "Unexpected state";
  typeof n == "string" ? s = n : r = n, t || tf(e, s, r);
}
function nf(t, e) {
  return t;
}
const R = {
  // Causes are copied from:
  // https://github.com/grpc/grpc/blob/bceec94ea4fc5f0085d81235d8e1c06798dc341a/include/grpc%2B%2B/impl/codegen/status_code_enum.h
  /** Not an error; returned on success. */
  OK: "ok",
  /** The operation was cancelled (typically by the caller). */
  CANCELLED: "cancelled",
  /** Unknown error or an error from a different error domain. */
  UNKNOWN: "unknown",
  /**
   * Client specified an invalid argument. Note that this differs from
   * FAILED_PRECONDITION. INVALID_ARGUMENT indicates arguments that are
   * problematic regardless of the state of the system (e.g., a malformed file
   * name).
   */
  INVALID_ARGUMENT: "invalid-argument",
  /**
   * Deadline expired before operation could complete. For operations that
   * change the state of the system, this error may be returned even if the
   * operation has completed successfully. For example, a successful response
   * from a server could have been delayed long enough for the deadline to
   * expire.
   */
  DEADLINE_EXCEEDED: "deadline-exceeded",
  /** Some requested entity (e.g., file or directory) was not found. */
  NOT_FOUND: "not-found",
  /**
   * Some entity that we attempted to create (e.g., file or directory) already
   * exists.
   */
  ALREADY_EXISTS: "already-exists",
  /**
   * The caller does not have permission to execute the specified operation.
   * PERMISSION_DENIED must not be used for rejections caused by exhausting
   * some resource (use RESOURCE_EXHAUSTED instead for those errors).
   * PERMISSION_DENIED must not be used if the caller cannot be identified
   * (use UNAUTHENTICATED instead for those errors).
   */
  PERMISSION_DENIED: "permission-denied",
  /**
   * The request does not have valid authentication credentials for the
   * operation.
   */
  UNAUTHENTICATED: "unauthenticated",
  /**
   * Some resource has been exhausted, perhaps a per-user quota, or perhaps the
   * entire file system is out of space.
   */
  RESOURCE_EXHAUSTED: "resource-exhausted",
  /**
   * Operation was rejected because the system is not in a state required for
   * the operation's execution. For example, directory to be deleted may be
   * non-empty, an rmdir operation is applied to a non-directory, etc.
   *
   * A litmus test that may help a service implementor in deciding
   * between FAILED_PRECONDITION, ABORTED, and UNAVAILABLE:
   *  (a) Use UNAVAILABLE if the client can retry just the failing call.
   *  (b) Use ABORTED if the client should retry at a higher-level
   *      (e.g., restarting a read-modify-write sequence).
   *  (c) Use FAILED_PRECONDITION if the client should not retry until
   *      the system state has been explicitly fixed. E.g., if an "rmdir"
   *      fails because the directory is non-empty, FAILED_PRECONDITION
   *      should be returned since the client should not retry unless
   *      they have first fixed up the directory by deleting files from it.
   *  (d) Use FAILED_PRECONDITION if the client performs conditional
   *      REST Get/Update/Delete on a resource and the resource on the
   *      server does not match the condition. E.g., conflicting
   *      read-modify-write on the same resource.
   */
  FAILED_PRECONDITION: "failed-precondition",
  /**
   * The operation was aborted, typically due to a concurrency issue like
   * sequencer check failures, transaction aborts, etc.
   *
   * See litmus test above for deciding between FAILED_PRECONDITION, ABORTED,
   * and UNAVAILABLE.
   */
  ABORTED: "aborted",
  /**
   * Operation was attempted past the valid range. E.g., seeking or reading
   * past end of file.
   *
   * Unlike INVALID_ARGUMENT, this error indicates a problem that may be fixed
   * if the system state changes. For example, a 32-bit file system will
   * generate INVALID_ARGUMENT if asked to read at an offset that is not in the
   * range [0,2^32-1], but it will generate OUT_OF_RANGE if asked to read from
   * an offset past the current file size.
   *
   * There is a fair bit of overlap between FAILED_PRECONDITION and
   * OUT_OF_RANGE. We recommend using OUT_OF_RANGE (the more specific error)
   * when it applies so that callers who are iterating through a space can
   * easily look for an OUT_OF_RANGE error to detect when they are done.
   */
  OUT_OF_RANGE: "out-of-range",
  /** Operation is not implemented or not supported/enabled in this service. */
  UNIMPLEMENTED: "unimplemented",
  /**
   * Internal errors. Means some invariants expected by underlying System has
   * been broken. If you see one of these errors, Something is very broken.
   */
  INTERNAL: "internal",
  /**
   * The service is currently unavailable. This is a most likely a transient
   * condition and may be corrected by retrying with a backoff.
   *
   * See litmus test above for deciding between FAILED_PRECONDITION, ABORTED,
   * and UNAVAILABLE.
   */
  UNAVAILABLE: "unavailable",
  /** Unrecoverable data loss or corruption. */
  DATA_LOSS: "data-loss"
};
class B extends Mt {
  /** @hideconstructor */
  constructor(e, n) {
    super(e, n), this.code = e, this.message = n, // HACK: We write a toString property directly because Error is not a real
    // class and so inheritance does not work correctly. We could alternatively
    // do the same "back-door inheritance" trick that FirebaseError does.
    this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`;
  }
}
class rf {
  constructor(e, n) {
    this.user = n, this.type = "OAuth", this.headers = /* @__PURE__ */ new Map(), this.headers.set("Authorization", `Bearer ${e}`);
  }
}
class Q0 {
  getToken() {
    return Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
    e.enqueueRetryable(() => n(He.UNAUTHENTICATED));
  }
  shutdown() {
  }
}
class e_ {
  constructor(e) {
    this.token = e, /**
     * Stores the listener registered with setChangeListener()
     * This isn't actually necessary since the UID never changes, but we use this
     * to verify the listen contract is adhered to in tests.
     */
    this.changeListener = null;
  }
  getToken() {
    return Promise.resolve(this.token);
  }
  invalidateToken() {
  }
  start(e, n) {
    this.changeListener = n, // Fire with initial user.
    e.enqueueRetryable(() => n(this.token.user));
  }
  shutdown() {
    this.changeListener = null;
  }
}
class t_ {
  constructor(e) {
    this.auth = null, e.onInit((n) => {
      this.auth = n;
    });
  }
  getToken() {
    return this.auth ? this.auth.getToken().then((e) => e ? (Ye(typeof e.accessToken == "string", 42297, {
      fe: e
    }), new rf(e.accessToken, new He(this.auth.getUid()))) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
  }
  shutdown() {
  }
}
class n_ {
  constructor(e, n, r) {
    this.he = e, this.de = n, this.me = r, this.type = "FirstParty", this.user = He.FIRST_PARTY, this.Ee = /* @__PURE__ */ new Map();
  }
  /**
   * Gets an authorization token, using a provided factory function, or return
   * null.
   */
  Ve() {
    return this.me ? this.me() : null;
  }
  get headers() {
    this.Ee.set("X-Goog-AuthUser", this.he);
    const e = this.Ve();
    return e && this.Ee.set("Authorization", e), this.de && this.Ee.set("X-Goog-Iam-Authorization-Token", this.de), this.Ee;
  }
}
class r_ {
  constructor(e, n, r) {
    this.he = e, this.de = n, this.me = r;
  }
  getToken() {
    return Promise.resolve(new n_(this.he, this.de, this.me));
  }
  start(e, n) {
    e.enqueueRetryable(() => n(He.FIRST_PARTY));
  }
  shutdown() {
  }
  invalidateToken() {
  }
}
class Pc {
  constructor(e) {
    this.value = e, this.type = "AppCheck", this.headers = /* @__PURE__ */ new Map(), e && e.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
  }
}
class s_ {
  constructor(e, n) {
    this.Te = n, this.appCheck = null, this.Ie = null, lt(e) && e.settings.appCheckToken && (this.Ie = e.settings.appCheckToken), n.onInit((r) => {
      this.appCheck = r;
    });
  }
  getToken() {
    return this.Ie ? Promise.resolve(new Pc(this.Ie)) : this.appCheck ? this.appCheck.getToken().then((e) => e ? (Ye(typeof e.token == "string", 3470, {
      tokenResult: e
    }), new Pc(e.token)) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
  }
  shutdown() {
  }
}
class i_ {
  /**
   * Constructs a DatabaseInfo using the provided host, databaseId and
   * persistenceKey.
   *
   * @param databaseId - The database to use.
   * @param appId - The Firebase App Id.
   * @param persistenceKey - A unique identifier for this Firestore's local
   * storage (used in conjunction with the databaseId).
   * @param host - The Firestore backend host to connect to.
   * @param ssl - Whether to use SSL when connecting.
   * @param forceLongPolling - Whether to use the forceLongPolling option
   * when using WebChannel as the network transport.
   * @param autoDetectLongPolling - Whether to use the detectBufferingProxy
   * option when using WebChannel as the network transport.
   * @param longPollingOptions - Options that configure long-polling.
   * @param useFetchStreams - Whether to use the Fetch API instead of
   * XMLHTTPRequest
   */
  constructor(e, n, r, s, i, o, a, c, l, h, g, w, x) {
    this.databaseId = e, this.appId = n, this.persistenceKey = r, this.host = s, this.ssl = i, this.forceLongPolling = o, this.autoDetectLongPolling = a, this.longPollingOptions = c, this.useFetchStreams = l, this.isUsingEmulator = h, this.apiKey = g, this._customHeaders = w, this.grpcFlowControlWindow = x;
  }
}
const lo = "(default)";
class kr {
  constructor(e, n) {
    this.projectId = e, this.database = n || lo;
  }
  static empty() {
    return new kr("", "");
  }
  get isDefaultDatabase() {
    return this.database === lo;
  }
  isEqual(e) {
    return e instanceof kr && e.projectId === this.projectId && e.database === this.database;
  }
}
function o_(t, e) {
  if (!Object.prototype.hasOwnProperty.apply(t.options, ["projectId"])) throw new B(R.INVALID_ARGUMENT, '"projectId" not provided in firebase.initializeApp.');
  return new kr(t.options.projectId, e);
}
function a_(t) {
  const e = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    typeof self < "u" && (self.crypto || self.msCrypto)
  ), n = new Uint8Array(t);
  if (e && typeof e.getRandomValues == "function") e.getRandomValues(n);
  else
    for (let r = 0; r < t; r++) n[r] = Math.floor(256 * Math.random());
  return n;
}
class c_ {
  static newId() {
    const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", n = 62 * Math.floor(4.129032258064516);
    let r = "";
    for (; r.length < 20; ) {
      const s = a_(40);
      for (let i = 0; i < s.length; ++i)
        r.length < 20 && s[i] < n && (r += e.charAt(s[i] % 62));
    }
    return r;
  }
}
function Vt(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function Xo(t, e) {
  const n = Math.min(t.length, e.length);
  for (let r = 0; r < n; r++) {
    const s = t.charAt(r), i = e.charAt(r);
    if (s !== i) return Mi(s) === Mi(i) ? Vt(s, i) : Mi(s) ? 1 : -1;
  }
  return Vt(t.length, e.length);
}
const l_ = 55296, u_ = 57343;
function Mi(t) {
  const e = t.charCodeAt(0);
  return e >= l_ && e <= u_;
}
function sf(t, e, n) {
  return t.length === e.length && t.every((r, s) => n(r, e[s]));
}
const Rc = "__name__";
class wt {
  constructor(e, n, r) {
    n === void 0 ? n = 0 : n > e.length && _e(637, {
      offset: n,
      range: e.length
    }), r === void 0 ? r = e.length - n : r > e.length - n && _e(1746, {
      length: r,
      range: e.length - n
    }), this.segments = e, this.offset = n, this.len = r;
  }
  get length() {
    return this.len;
  }
  isEqual(e) {
    return wt.comparator(this, e) === 0;
  }
  child(e) {
    const n = this.segments.slice(this.offset, this.limit());
    return e instanceof wt ? e.forEach((r) => {
      n.push(r);
    }) : n.push(e), this.construct(n);
  }
  /** The index of one past the last segment of the path. */
  limit() {
    return this.offset + this.length;
  }
  popFirst(e) {
    return e = e === void 0 ? 1 : e, this.construct(this.segments, this.offset + e, this.length - e);
  }
  popLast() {
    return this.construct(this.segments, this.offset, this.length - 1);
  }
  firstSegment() {
    return this.segments[this.offset];
  }
  lastSegment() {
    return this.get(this.length - 1);
  }
  get(e) {
    return this.segments[this.offset + e];
  }
  isEmpty() {
    return this.length === 0;
  }
  isPrefixOf(e) {
    if (e.length < this.length) return !1;
    for (let n = 0; n < this.length; n++) if (this.get(n) !== e.get(n)) return !1;
    return !0;
  }
  isImmediateParentOf(e) {
    if (this.length + 1 !== e.length) return !1;
    for (let n = 0; n < this.length; n++) if (this.get(n) !== e.get(n)) return !1;
    return !0;
  }
  forEach(e) {
    for (let n = this.offset, r = this.limit(); n < r; n++) e(this.segments[n]);
  }
  toArray() {
    return this.segments.slice(this.offset, this.limit());
  }
  /**
   * Compare 2 paths segment by segment, prioritizing numeric IDs
   * (e.g., "__id123__") in numeric ascending order, followed by string
   * segments in lexicographical order.
   */
  static comparator(e, n) {
    const r = Math.min(e.length, n.length);
    for (let s = 0; s < r; s++) {
      const i = wt.compareSegments(e.get(s), n.get(s));
      if (i !== 0) return i;
    }
    return Vt(e.length, n.length);
  }
  static compareSegments(e, n) {
    const r = wt.isNumericId(e), s = wt.isNumericId(n);
    return r && !s ? -1 : !r && s ? 1 : r && s ? wt.extractNumericId(e).compare(wt.extractNumericId(n)) : Xo(e, n);
  }
  // Checks if a segment is a numeric ID (starts with "__id" and ends with "__").
  static isNumericId(e) {
    return e.startsWith("__id") && e.endsWith("__");
  }
  static extractNumericId(e) {
    return Qu.fromString(e.substring(4, e.length - 2));
  }
}
class xe extends wt {
  construct(e, n, r) {
    return new xe(e, n, r);
  }
  canonicalString() {
    return this.toArray().join("/");
  }
  toString() {
    return this.canonicalString();
  }
  toStringWithLeadingSlash() {
    return `/${this.canonicalString()}`;
  }
  /**
   * Returns a string representation of this path
   * where each path segment has been encoded with
   * `encodeURIComponent`.
   */
  toUriEncodedString() {
    return this.toArray().map(encodeURIComponent).join("/");
  }
  /**
   * Creates a resource path from the given slash-delimited string. If multiple
   * arguments are provided, all components are combined. Leading and trailing
   * slashes from all components are ignored.
   */
  static fromString(...e) {
    const n = [];
    for (const r of e) {
      if (r.indexOf("//") >= 0) throw new B(R.INVALID_ARGUMENT, `Invalid segment (${r}). Paths must not contain // in them.`);
      n.push(...r.split("/").filter((s) => s.length > 0));
    }
    return new xe(n);
  }
  static emptyPath() {
    return new xe([]);
  }
}
const f_ = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
let Dr = class jn extends wt {
  construct(e, n, r) {
    return new jn(e, n, r);
  }
  /**
   * Returns true if the string could be used as a segment in a field path
   * without escaping.
   */
  static isValidIdentifier(e) {
    return f_.test(e);
  }
  canonicalString() {
    return this.toArray().map((e) => (e = e.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), jn.isValidIdentifier(e) || (e = "`" + e + "`"), e)).join(".");
  }
  toString() {
    return this.canonicalString();
  }
  /**
   * Returns true if this field references the key of a document.
   */
  isKeyField() {
    return this.length === 1 && this.get(0) === Rc;
  }
  /**
   * The field designating the key of a document.
   */
  static keyField() {
    return new jn([Rc]);
  }
  /**
   * Parses a field string from the given server-formatted string.
   *
   * - Splitting the empty string is not allowed (for now at least).
   * - Empty segments within the string (e.g. if there are two consecutive
   *   separators) are not allowed.
   *
   * TODO(b/37244157): we should make this more strict. Right now, it allows
   * non-identifier path components, even if they aren't escaped.
   */
  static fromServerFormat(e) {
    const n = [];
    let r = "", s = 0;
    const i = () => {
      if (r.length === 0) throw new B(R.INVALID_ARGUMENT, `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
      n.push(r), r = "";
    };
    let o = !1;
    for (; s < e.length; ) {
      const a = e[s];
      if (a === "\\") {
        if (s + 1 === e.length) throw new B(R.INVALID_ARGUMENT, "Path has trailing escape character: " + e);
        const c = e[s + 1];
        if (c !== "\\" && c !== "." && c !== "`") throw new B(R.INVALID_ARGUMENT, "Path has invalid escape sequence: " + e);
        r += c, s += 2;
      } else a === "`" ? (o = !o, s++) : a !== "." || o ? (r += a, s++) : (i(), s++);
    }
    if (i(), o) throw new B(R.INVALID_ARGUMENT, "Unterminated ` in path: " + e);
    return new jn(n);
  }
  static emptyPath() {
    return new jn([]);
  }
};
class Je {
  constructor(e) {
    this.path = e;
  }
  static fromPath(e) {
    return new Je(xe.fromString(e));
  }
  static fromName(e) {
    return new Je(xe.fromString(e).popFirst(5));
  }
  static empty() {
    return new Je(xe.emptyPath());
  }
  get collectionGroup() {
    return this.path.popLast().lastSegment();
  }
  /** Returns true if the document is in the specified collectionId. */
  hasCollectionId(e) {
    return this.path.length >= 2 && this.path.get(this.path.length - 2) === e;
  }
  /** Returns the collection group (i.e. the name of the parent collection) for this key. */
  getCollectionGroup() {
    return this.path.get(this.path.length - 2);
  }
  /** Returns the fully qualified path to the parent collection. */
  getCollectionPath() {
    return this.path.popLast();
  }
  isEqual(e) {
    return e !== null && xe.comparator(this.path, e.path) === 0;
  }
  toString() {
    return this.path.toString();
  }
  static comparator(e, n) {
    return xe.comparator(e.path, n.path);
  }
  static isDocumentKey(e) {
    return e.length % 2 == 0;
  }
  /**
   * Creates and returns a new document key with the given segments.
   *
   * @param segments - The segments of the path to the document
   * @returns A new instance of DocumentKey
   */
  static fromSegments(e) {
    return new Je(new xe(e.slice()));
  }
}
function h_(t, e, n) {
  if (!n) throw new B(R.INVALID_ARGUMENT, `Function ${t}() cannot be called with an empty ${e}.`);
}
function Cc(t) {
  if (!Je.isDocumentKey(t)) throw new B(R.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`);
}
function of(t) {
  return typeof t == "object" && t !== null && (Object.getPrototypeOf(t) === Object.prototype || Object.getPrototypeOf(t) === null);
}
function Zo(t) {
  if (t === void 0) return "undefined";
  if (t === null) return "null";
  if (typeof t == "string") return t.length > 20 && (t = `${t.substring(0, 20)}...`), JSON.stringify(t);
  if (typeof t == "number" || typeof t == "boolean") return "" + t;
  if (typeof t == "object") {
    if (t instanceof Array) return "an array";
    {
      const e = (
        /** try to get the constructor name for an object. */
        (function(r) {
          return r.constructor ? r.constructor.name : null;
        })(t)
      );
      return e ? `a custom ${e} object` : "an object";
    }
  }
  return typeof t == "function" ? "a function" : _e(12329, {
    type: typeof t
  });
}
function Qo(t, e) {
  if ("_delegate" in t && // Unwrap Compat types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (t = t._delegate), !(t instanceof e)) {
    if (e.name === t.constructor.name) throw new B(R.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
    {
      const n = Zo(t);
      throw new B(R.INVALID_ARGUMENT, `Expected type '${e.name}', but it was: ${n}`);
    }
  }
  return t;
}
function af(t) {
  const e = {};
  return t.timeoutSeconds !== void 0 && (e.timeoutSeconds = t.timeoutSeconds), e;
}
let rs = null;
function d_() {
  return rs === null ? rs = (function() {
    return 268435456 + Math.round(2147483648 * Math.random());
  })() : rs++, "0x" + rs.toString(16);
}
function p_(t) {
  return t == null;
}
function Ms(t) {
  return t === 0 && 1 / t == -1 / 0;
}
const Ui = "RestConnection", g_ = {
  BatchGetDocuments: "batchGet",
  Commit: "commit",
  RunQuery: "runQuery",
  RunAggregationQuery: "runAggregationQuery",
  ExecutePipeline: "executePipeline"
};
class m_ {
  get Ae() {
    return !1;
  }
  constructor(e) {
    this.databaseInfo = e, this.databaseId = e.databaseId;
    const n = e.ssl ? "https" : "http", r = encodeURIComponent(this.databaseId.projectId), s = encodeURIComponent(this.databaseId.database);
    this.Re = n + "://" + e.host, this.Pe = `projects/${r}/databases/${s}`, this.ye = this.databaseId.database === lo ? `project_id=${r}` : `project_id=${r}&database_id=${s}`;
  }
  be(e, n, r, s, i) {
    const o = d_(), a = this.we(e, n.toUriEncodedString());
    On(Ui, `Sending RPC '${e}' ${o}:`, a, r);
    const c = {
      "google-cloud-resource-prefix": this.Pe,
      "x-goog-request-params": this.ye
    };
    this.ge(c, s, i);
    const { host: l } = new URL(a), h = ii(l);
    return this.Fe(e, a, c, r, h).then((g) => (On(Ui, `Received RPC '${e}' ${o}: `, g), g), (g) => {
      throw ef(Ui, `RPC '${e}' ${o} failed with error: `, g, "url: ", a, "request:", r), g;
    });
  }
  ve(e, n, r, s, i, o) {
    return this.be(e, n, r, s, i);
  }
  /**
   * Modifies the headers for a request, adding any authorization token if
   * present and any additional headers for the request.
   */
  ge(e, n, r) {
    if (e["X-Goog-Api-Client"] = // SDK_VERSION is updated to different value at runtime depending on the entry point,
    // so we need to get its value when we need it in a function.
    (function() {
      return "gl-js/ fire/" + rr;
    })(), // Content-Type: text/plain will avoid preflight requests which might
    // mess with CORS and redirects by proxies. If we add custom headers
    // we will need to change this code to potentially use the $httpOverwrite
    // parameter supported by ESF to avoid triggering preflight requests.
    e["Content-Type"] = "text/plain", this.databaseInfo.appId && (e["X-Firebase-GMPID"] = this.databaseInfo.appId), n && n.headers.forEach((s, i) => e[i] = s), r && r.headers.forEach((s, i) => e[i] = s), this.databaseInfo._customHeaders) for (const s of Object.keys(this.databaseInfo._customHeaders)) e[s] = this.databaseInfo._customHeaders[s];
  }
  we(e, n) {
    const r = g_[e];
    let s = `${this.Re}/v1/${n}:${r}`;
    return this.databaseInfo.apiKey && (s = `${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`), s;
  }
  /**
   * Closes and cleans up any resources associated with the connection. This
   * implementation is a no-op because there are no resources associated
   * with the RestConnection that need to be cleaned up.
   */
  terminate() {
  }
}
var kc, Q, Se, Hn, uo, _s, ys, ur;
function __(t) {
  switch (t) {
    case R.OK:
      return _e(64938);
    case R.CANCELLED:
    case R.UNKNOWN:
    case R.DEADLINE_EXCEEDED:
    case R.RESOURCE_EXHAUSTED:
    case R.INTERNAL:
    case R.UNAVAILABLE:
    // Unauthenticated means something went wrong with our token and we need
    // to retry with new credentials which will happen automatically.
    case R.UNAUTHENTICATED:
      return !1;
    case R.INVALID_ARGUMENT:
    case R.NOT_FOUND:
    case R.ALREADY_EXISTS:
    case R.PERMISSION_DENIED:
    case R.FAILED_PRECONDITION:
    // Aborted might be retried in some scenarios, but that is dependent on
    // the context and should handled individually by the calling code.
    // See https://cloud.google.com/apis/design/errors.
    case R.ABORTED:
    case R.OUT_OF_RANGE:
    case R.UNIMPLEMENTED:
    case R.DATA_LOSS:
      return !0;
    default:
      return _e(15467, {
        code: t
      });
  }
}
function Dc(t) {
  if (t === void 0) return oi("RPC_ERROR", "HTTP error has no status"), R.UNKNOWN;
  switch (t) {
    case 200:
      return R.OK;
    case 400:
      return R.FAILED_PRECONDITION;
    // Other possibilities based on the forward mapping
    // return Code.INVALID_ARGUMENT;
    // return Code.OUT_OF_RANGE;
    case 401:
      return R.UNAUTHENTICATED;
    case 403:
      return R.PERMISSION_DENIED;
    case 404:
      return R.NOT_FOUND;
    case 409:
      return R.ABORTED;
    // Other possibilities:
    // return Code.ALREADY_EXISTS;
    case 416:
      return R.OUT_OF_RANGE;
    case 429:
      return R.RESOURCE_EXHAUSTED;
    case 499:
      return R.CANCELLED;
    case 500:
      return R.UNKNOWN;
    // Other possibilities:
    // return Code.INTERNAL;
    // return Code.DATA_LOSS;
    case 501:
      return R.UNIMPLEMENTED;
    case 503:
      return R.UNAVAILABLE;
    case 504:
      return R.DEADLINE_EXCEEDED;
    default:
      return t >= 200 && t < 300 ? R.OK : t >= 400 && t < 500 ? R.FAILED_PRECONDITION : t >= 500 && t < 600 ? R.INTERNAL : R.UNKNOWN;
  }
}
(Q = kc || (kc = {}))[Q.OK = 0] = "OK", Q[Q.CANCELLED = 1] = "CANCELLED", Q[Q.UNKNOWN = 2] = "UNKNOWN", Q[Q.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", Q[Q.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", Q[Q.NOT_FOUND = 5] = "NOT_FOUND", Q[Q.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", Q[Q.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", Q[Q.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", Q[Q.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", Q[Q.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", Q[Q.ABORTED = 10] = "ABORTED", Q[Q.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", Q[Q.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", Q[Q.INTERNAL = 13] = "INTERNAL", Q[Q.UNAVAILABLE = 14] = "UNAVAILABLE", Q[Q.DATA_LOSS = 15] = "DATA_LOSS";
class y_ extends m_ {
  xe(e, n) {
    throw new Error("Not supported by FetchConnection");
  }
  async Fe(e, n, r, s, i) {
    const o = JSON.stringify(s);
    let a;
    try {
      const c = {
        method: "POST",
        headers: r,
        body: o
      };
      i && (c.credentials = "include"), a = await fetch(n, c);
    } catch (c) {
      const l = c, h = l?.message, g = l?.cause ? String(l.cause) : void 0, w = (h && g ? `${h} (${g})` : h ?? g) ?? l?.statusText ?? String(c);
      throw new B(Dc(l?.status), `Request failed with error: ${w}`);
    }
    if (!a.ok) {
      let c = await a.json();
      Array.isArray(c) && (c = c[0]);
      const l = c?.error?.message;
      throw new B(Dc(a.status), `Request failed with error: ${l ?? a.statusText}`);
    }
    return a.json();
  }
}
class b_ extends Error {
  constructor() {
    super(...arguments), this.name = "Base64DecodeError";
  }
}
class it {
  constructor(e) {
    this.binaryString = e;
  }
  static fromBase64String(e) {
    const n = (function(s) {
      try {
        return atob(s);
      } catch (i) {
        throw typeof DOMException < "u" && i instanceof DOMException ? new b_("Invalid base64 string: " + i) : i;
      }
    })(e);
    return new it(n);
  }
  static fromUint8Array(e) {
    const n = (
      /**
      * Helper function to convert an Uint8array to a binary string.
      */
      (function(s) {
        let i = "";
        for (let o = 0; o < s.length; ++o) i += String.fromCharCode(s[o]);
        return i;
      })(e)
    );
    return new it(n);
  }
  [Symbol.iterator]() {
    let e = 0;
    return {
      next: () => e < this.binaryString.length ? {
        value: this.binaryString.charCodeAt(e++),
        done: !1
      } : {
        value: void 0,
        done: !0
      }
    };
  }
  toBase64() {
    return (function(n) {
      return btoa(n);
    })(this.binaryString);
  }
  toUint8Array() {
    return (function(n) {
      const r = new Uint8Array(n.length);
      for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
      return r;
    })(this.binaryString);
  }
  approximateByteSize() {
    return 2 * this.binaryString.length;
  }
  compareTo(e) {
    return Vt(this.binaryString, e.binaryString);
  }
  isEqual(e) {
    return this.binaryString === e.binaryString;
  }
}
function Or(t) {
  let e = 0;
  for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e++;
  return e;
}
function Wr(t, e) {
  for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e(n, t[n]);
}
it.EMPTY_BYTE_STRING = new it("");
class H {
  constructor() {
    this.exponent = 0, this.De = 0n, this.Ne = 0n, // Buffers used internally
    // The order of words in the arrays is big-endian: the highest part is in buff[0] (in buff[1] for
    // buffers of 10 words)
    this.Se = new Array(4).fill(0n), this.Ce = new Array(6).fill(0n), this.Be = new Array(6).fill(0n), this.Qe = new Array(6).fill(0n), this.Oe = new Array(12).fill(0n);
  }
  static Me(e, n) {
    let r = new H();
    return r.parse(e, n), r;
  }
  parse(e, n) {
    n += e.length - 1, // digits is viewed as x.yyy below.
    this.exponent = 0, this.De = 0n, this.Ne = 0n;
    let r = this.Qe, s = this.qe(e, r);
    if (s == 0 && this.isEmpty(r) || (n += s) < H.Le) return;
    if (n > H.Ue) return void (this.exponent = Number(H.$e));
    let i = this.ke(n, r);
    this.je(n, i, r);
  }
  qe(e, n) {
    for (let i = 0; i < 6; i++) n[i] = 0n;
    let r = 0;
    for (; r < e.length && e[r] == 0; ) r += 1;
    if (r == e.length) return 0;
    let s = -r;
    if (e.length - r > H.Ke) {
      let i = e[H.Ke] >= 5, o = new Array(H.Ke).fill(0);
      for (let a = 0; a < H.Ke; a++) o[a] = e[a + r];
      i && // Round-up: add carry
      (s += this.ze(o)), e = o, r = 0;
    }
    for (let i = e.length - 1; i >= r; i--)
      n[0] |= BigInt(e[i]) << 32n, this.We(n);
    return s;
  }
  // Divides the unpacked value stored in the given buffer by 10
  // @param buffer contains the unpacked value to divide (32 least significant bits are used)
  We(e) {
    let n = e.length;
    for (let r = 0; r < n; r++) {
      let s = e[r] % 10n;
      e[r] = e[r] / 10n, r + 1 < n && (e[r + 1] += s << 32n);
    }
  }
  // Checks if the buffer is empty (contains nothing but zeros)
  // @param buffer the buffer to check
  // @return {@code true} if the buffer is empty, {@code false} otherwise
  isEmpty(e) {
    for (let n = 0; n < e.length; n++) if (e[n] != 0n) return !1;
    return !0;
  }
  // Adds one to a decimal number represented as a sequence of decimal digits. propagates carry as
  // needed, so that {@code addCarryTo("6789") = "6790", addCarryTo("9999") = "10000"} etc.
  // @return 1 if an additional higher "1" was added in front of the number as a result of
  //     rounding-up, 0 otherwise
  ze(e) {
    for (let n = e.length - 1; n >= 0; n--) {
      if (e[n] != 9) return e[n] = e[n] + 1, 0;
      e[n] = 0;
    }
    return e[0] = 1, 1;
  }
  // Finds binary exponent, using decimal exponent and mantissa.<br>
  // exp2 = exp10 * log<sub>2</sub>(10) + log<sub>2</sub>(mant)<br>
  // @param exp10 decimal exponent
  // @param mantissa array of longs containing decimal mantissa (divided by 10)
  // @return found value of binary exponent
  ke(e, n) {
    let r = n[0] << 31n | n[1] >> 1n, s = Number(r) / H.Ge;
    return Math.floor(Number(e) * H.Je + this.log2(s));
  }
  // Calculates log<sub>2</sub> of the given x
  // @param x argument that can't be 0
  // @return the value of log<sub>2</sub>(x)
  log2(e) {
    return H.He * Math.log(e);
  }
  je(e, n, r) {
    let s = this.Se;
    this.Ye(-n, s);
    let i = this.Oe;
    this.Xe(r, s, i), // product in buff_12x32
    this.Ze(i), // "Quasidecimals" are numbers divided by 10
    // The powerOf2[0] is stored as an unsigned value
    BigInt(s[0]) != BigInt(-e) && // For some combinations of exp2 and exp10, additional multiplication needed
    // (see mant2_from_M_E_e.xls)
    this.Ze(i), // compensate possible inaccuracy of logarithms used to compute exp2
    n += this.et(i), // add bias
    // For subnormal values, exp2 <= 0. We just return 0 for them, as they are
    // far from any range we are interested in.
    (n += H.tt) <= 0 || (n += this.rt(i), // round up, may require exponent correction
    BigInt(n) >= H.$e ? this.exponent = Number(H.$e) : (this.exponent = Number(n), this.De = (i[0] << 32n) + i[1] & 0xffffffffffffffffn, this.Ne = (i[2] << 32n) + i[3] & 0xffffffffffffffffn));
  }
  // Calculates the required power and returns the result in the quasidecimal format (an array of
  // longs, where result[0] is the decimal exponent of the resulting value, and result[1] --
  // result[3] contain 192 bits of the mantissa divided by ten (so that 8 looks like
  // <pre>{@code {1, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCDL}}}</pre>
  // uses arrays <b><i>buffer4x64B</b>, buffer6x32A, buffer6x32B, buffer12x32</i></b>,
  // @param exp the power to raise 2 to
  // @param power (result) the value of {@code2^exp}
  Ye(e, n) {
    if (e == 0) return void this.nt(H.it[0], n);
    let r = H.it;
    e < 0 && (e = -e, r = H.st);
    let s = H.ot, i = 32, o = !0;
    for (; e > 0; ) e >= s && // the current bit in the exponent is 1
    (o ? (
      // 4 longs, power[0] -- decimal (?) exponent, power[1..3] -- 192 bits of mantissa
      (this.nt(r[i], n), o = !1)
    ) : (
      // Multiply by the corresponding power of 2
      this.ut(n, r[i], n)
    ), e -= s), i -= 1, s *= 0.5;
  }
  // Copies from into to.
  nt(e, n) {
    for (let r = 0; r < n.length; r++) n[r] = e[r];
  }
  // Multiplies two quasidecimal numbers contained in buffers of 3 x 64 bits with exponents, puts
  // the product to <b><i>buffer4x64B</i></b><br>
  // and returns it. Both each of the buffers and the product contain 4 longs - exponent and 3 x 64
  // bits of mantissa. If the higher word of mantissa of the product is less than
  // 0x1999_9999_9999_9999L (i.e. mantissa is less than 0.1) multiplies mantissa by 10 and adjusts
  // the exponent respectively.
  ut(e, n, r) {
    this._t(e, n, this.Oe);
    let s = this.ct(this.Oe);
    this.lt(this.Oe, r), // result[0] is a signed int64 value stored in an uint64
    r[0] = e[0] + n[0] + BigInt(s);
  }
  // Multiplies mantissas of two packed quasidecimal values (each is an array of 4 longs, exponent +
  // 3 x 64 bits of mantissa) Returns the product as unpacked buffer of 12 x 32 (12 x 32 bits of
  // product)
  // uses arrays <b><i>buffer6x32A, buffer6x32B</b></i>
  // @param factor1 an array of longs containing factor 1 as packed quasidecimal
  // @param factor2 an array of longs containing factor 2 as packed quasidecimal
  // @param result an array of 12 longs filled with the product of mantissas
  _t(e, n, r) {
    for (let s = 0; s < r.length; s++) r[s] = 0n;
    this.ft(e, this.Ce), this.ft(n, this.Be);
    for (let s = 5; s >= 0; s--)
      for (let i = 5; i >= 0; i--) {
        let o = this.Ce[s] * this.Be[i];
        r[i + s + 1] = r[i + s + 1] + (o & H.ht) & 0xffffffffffffffffn, r[i + s] = r[i + s] + (o >> 32n) & 0xffffffffffffffffn;
      }
    for (let s = 11; s >= 1; s--) r[s - 1] = r[s - 1] + (r[s] >> 32n) & 0xffffffffffffffffn, r[s] &= H.ht;
  }
  // Corrects possible underflow of the decimal mantissa, passed in in the {@code mantissa}, by
  // multiplying it by a power of ten. The corresponding value to adjust the decimal exponent is
  // returned as the result
  // @param mantissa a buffer containing the mantissa to be corrected
  // @return a corrective (addition) that is needed to adjust the decimal exponent of the number
  ct(e) {
    let n = 0;
    for (; this.dt(e); )
      this.Ze(e), n -= 1;
    return n;
  }
  // Checks if the unpacked quasidecimal value held in the given buffer is less than one (in this
  // format, one is represented as { 0x1999_9999L, 0x9999_9999L, 0x9999_9999L,...}
  // @param buffer a buffer containing the value to check
  // @return {@code true}, if the value is less than one
  dt(e) {
    if (e[0] < 0x19999999n) return !0;
    if (e[0] > 0x19999999n) return !1;
    for (let n = 1; n < e.length; n++) {
      if (e[n] < 0x99999999n) return !0;
      if (e[n] > 0x99999999n) return !1;
    }
    return !1;
  }
  // Multiplies unpacked 192-bit value by a packed 192-bit factor <br>
  // uses static arrays <b><i>buffer6x32B</i></b>
  // @param factor1 a buffer containing unpacked quasidecimal mantissa (6 x 32 bits)
  // @param factor2 an array of 4 longs containing packed quasidecimal power of two
  // @param product a buffer of at least 12 longs to hold the product
  Xe(e, n, r) {
    for (let o = 0; o < r.length; o++) r[o] = 0n;
    let s = this.Be;
    this.ft(n, s);
    let i = e.length;
    for (let o = i - 1; o >= 0; o--)
      for (let a = i - 1; a >= 0; a--) {
        let c = e[o] * s[a];
        r[a + o + 1] = r[a + o + 1] + (c & H.ht) & 0xffffffffffffffffn, r[a + o] = r[a + o] + (c >> 32n) & 0xffffffffffffffffn;
      }
    for (let o = 11; o >= 1; o--) r[o - 1] = r[o - 1] + (r[o] >> 32n) & 0xffffffffffffffffn, r[o] &= H.ht;
  }
  // Multiplies the unpacked value stored in the given buffer by 10
  // @param buffer contains the unpacked value to multiply (32 least significant bits are used)
  Ze(e) {
    let n = e.length - 1;
    e[0] &= H.ht, e[n] *= 10n;
    for (let r = n - 1; r >= 0; r--) e[r] = 10n * e[r] + (e[r + 1] >> 32n) & 0xffffffffffffffffn, e[r + 1] &= H.ht;
  }
  // Makes sure that the (unpacked) mantissa is normalized,
  // i.e. buff[0] contains 1 in bit 32 (the implied integer part) and higher 32 of mantissa in bits 31..0,
  // and buff[1]..buff[4] contain other 96 bits of mantissa in their lower halves:
  // <pre>0x0000_0001_XXXX_XXXXL, 0x0000_0000_XXXX_XXXXL...</pre>
  // If necessary, divides the mantissa by appropriate power of 2 to make it normal.
  // @param mantissa a buffer containing unpacked mantissa
  // @return if the mantissa was not normal initially, a correction that should be added to the result's exponent, or 0 otherwise
  et(e) {
    let n = 31 - H.Et(e[0]);
    return n != 0 && this.Vt(e, n), n;
  }
  // Rounds up the contents of the unpacked buffer to 128 bits by adding unity one bit lower than
  // the lowest of these 128 bits. If carry propagates up to bit 33 of buff[0], shifts the buffer
  // rightwards to keep it normalized.
  // @param mantissa the buffer to get rounded
  // @return 1 if the buffer was shifted, 0 otherwise
  rt(e) {
    return this.Tt(e, 5, 100n), // to compensate possible inaccuracy
    this.Tt(e, 4, 0x80000000n), (e[0] & H.It << 1n) != 0n ? (
      // carry's got propagated beyond the highest bit
      (this.Vt(e, 1), 1)
    ) : 0;
  }
  // converts 192 most significant bits of the mantissa of a number from an unpacked quasidecimal
  // form (where 32 least significant bits only used) to a packed quasidecimal form (where buff[0]
  // contains the exponent and buff[1]..buff[3] contain 3 x 64 = 192 bits of mantissa)
  // @param unpackedMant a buffer of at least 6 longs containing an unpacked value
  // @param result a buffer of at least 4 long to hold the packed value
  // @return packedQD192 with words 1..3 filled with the packed mantissa. packedQD192[0] is not
  //     affected.
  lt(e, n) {
    n[1] = (e[0] << 32n) + e[1], n[2] = (e[2] << 32n) + e[3], n[3] = (e[4] << 32n) + e[5];
  }
  // Unpacks the mantissa of a 192-bit quasidecimal (4 longs: exp10, mantHi, mantMid, mantLo) to a
  // buffer of 6 longs, where the least significant 32 bits of each long contains respective 32 bits
  // of the mantissa
  // @param qd192 array of 4 longs containing the number to unpack
  // @param buff_6x32 buffer of 6 long to hold the unpacked mantissa
  ft(e, n) {
    n[0] = e[1] >> 32n, n[1] = e[1] & H.ht, n[2] = e[2] >> 32n, n[3] = e[2] & H.ht, n[4] = e[3] >> 32n, n[5] = e[3] & H.ht;
  }
  // Divides the contents of the buffer by 2^exp2<br>
  // (shifts the buffer rightwards by exp2 if the exp2 is positive, and leftwards if it's negative),
  // keeping it unpacked (only lower 32 bits of each element are used, except the buff[0] whose
  // higher half is intended to contain integer part)
  // @param buffer the buffer to divide
  // @param exp2 the exponent of the power of two to divide by, expected to be
  Vt(e, n) {
    let r = e.length - 1, s = BigInt(32 - Math.abs(n));
    if (n > 0) {
      let i = BigInt(n);
      for (let o = r + 1 - 1; o >= 1; o--) e[o] = e[o] >> i | e[o - 1] << s & H.ht;
      e[0] = e[0] >> i;
    } else if (n < 0) {
      let i = BigInt(-n);
      e[0] = 0xffffffffffffffffn & (e[0] << i | e[1] >> s);
      for (let o = 1; o < r; o++) e[o] = 0xffffffffffffffffn & (e[o] << i & H.ht | e[o + 1] >> s);
      e[r] = e[r] << i & H.ht;
    }
  }
  // Adds the summand to the idx'th word of the unpacked value stored in the buffer
  // and propagates carry as necessary
  // @param buff the buffer to add the summand to
  // @param idx  the index of the element to which the summand is to be added
  // @param summand the summand to add to the idx'th element of the buffer
  Tt(e, n, r) {
    let s = n;
    e[s] = e[s] + r & 0xffffffffffffffffn;
    for (let i = s + 1 - 1; i >= 1 && (e[i] & H.It) != 0n; i--) e[i] &= H.ht, e[i - 1] += 1n;
  }
  static Et(e) {
    let n = Number(e >> 32n);
    return n == 0 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e))) : Math.clz32(n);
  }
}
H.Ke = 59, // Max value of the decimal exponent, corresponds to EXPONENT_OF_MAX_VALUE
H.Ue = 646456993, // Min value of the decimal exponent, corresponds to EXPONENT_OF_MIN_NORMAL
H.Le = -646457032, // (2^63) / 10 =~ 9.223372e17
H.Ge = 922337203685477600, // Just for convenience: 0x8000_0000_0000_0000L
H.At = 0x8000000000000000n, // Just for convenience: 0x8000_0000L, 2^31
H.ot = 2147483648, // Just for convenience: 0x0000_0000_FFFF_FFFFL
H.ht = 0x00000000ffffffffn, // Just for convenience: 0xFFFF_FFFF_0000_0000L;
H.It = 0xffffffff00000000n, // Approximate value of log<sub>2</sub>(10)
H.Je = Math.log(10) / Math.log(2), // Approximate value of log<sub>2</sub>(e)
H.He = 1 / Math.log(2), // The value of the exponent (biased) corresponding to {@code 1.0 == 2^0}; equals to 2_147_483_647
// ({@code 0x7FFF_FFFF}).
H.tt = 2147483647, // The value of the exponent (biased), corresponding to {@code Infinity}, {@code _Infinty}, and
// {@code NaN}
H.$e = 0xffffffffn, // An array of positive powers of two, each value consists of 4 longs: decimal exponent and 3 x 64
// bits of mantissa, divided by ten Used to find an arbitrary power of 2 (by powerOfTwo(long exp))
H.it = [
  // 0: 2^0 =   1 = 0.1e1
  [1n, 0x1999999999999999n, 0x9999999999999999n, 0x999999999999999an],
  // 1: 2^(2^0) =   2^1 =   2 = 0.2e1
  [1n, 0x3333333333333333n, 0x3333333333333333n, 0x3333333333333334n],
  // ***
  // 2: 2^(2^1) =   2^2 =   4 = 0.4e1
  [1n, 0x6666666666666666n, 0x6666666666666666n, 0x6666666666666667n],
  // ***
  // 3: 2^(2^2) =   2^4 =   16 = 0.16e2
  [2n, 0x28f5c28f5c28f5c2n, 0x8f5c28f5c28f5c28n, 0xf5c28f5c28f5c290n],
  // ***
  // 4: 2^(2^3) =   2^8 =   256 = 0.256e3
  [3n, 0x4189374bc6a7ef9dn, 0xb22d0e5604189374n, 0xbc6a7ef9db22d0e6n],
  // ***
  // 5: 2^(2^4) =   2^16 =   65536 = 0.65536e5
  [5n, 0xa7c5ac471b478423n, 0x0fcf80dc33721d53n, 0xcddd6e04c0592104n],
  // 6: 2^(2^5) =   2^32 =   4294967296 = 0.4294967296e10
  [10n, 0x6df37f675ef6eadfn, 0x5ab9a2072d44268dn, 0x97df837e6748956en],
  // 7: 2^(2^6) =   2^64 =   18446744073709551616 = 0.18446744073709551616e20
  [20n, 0x2f394219248446ban, 0xa23d2ec729af3d61n, 0x0607aa0167dd94cbn],
  // 8: 2^(2^7) =   2^128 =   340282366920938463463374607431768211456 =
  // 0.340282366920938463463374607431768211456e39
  [39n, 0x571cbec554b60dbbn, 0xd5f64baf0506840dn, 0x451db70d5904029bn],
  // 9: 2^(2^8) =   2^256 =
  // 1.1579208923731619542357098500868790785326998466564056403945758401E+77 =
  // 0.11579208923731619542357098500868790785326998466564056403945758401e78
  [78n, 0x1da48ce468e7c702n, 0x6520247d3556476dn, 0x1469caf6db224cfan],
  // ***
  // 10: 2^(2^9) =   2^512 =
  // 1.3407807929942597099574024998205846127479365820592393377723561444E+154 =
  // 0.13407807929942597099574024998205846127479365820592393377723561444e155
  [155n, 0x2252f0e5b39769dcn, 0x9ae2eea30ca3ade0n, 0xeeaa3c08dfe84e30n],
  // 11: 2^(2^10) =   2^1024 =
  // 1.7976931348623159077293051907890247336179769789423065727343008116E+308 =
  // 0.17976931348623159077293051907890247336179769789423065727343008116e309
  [309n, 0x2e055c9a3f6ba793n, 0x16583a816eb60a59n, 0x22c4b0826cf1ebf7n],
  // 12: 2^(2^11) =   2^2048 =
  // 3.2317006071311007300714876688669951960444102669715484032130345428E+616 =
  // 0.32317006071311007300714876688669951960444102669715484032130345428e617
  [617n, 0x52bb45e9cf23f17fn, 0x7688c07606e50364n, 0xb34479aa9d449a57n],
  // 13: 2^(2^12) =   2^4096 =
  // 1.0443888814131525066917527107166243825799642490473837803842334833E+1233 =
  // 0.10443888814131525066917527107166243825799642490473837803842334833e1234
  [1234n, 0x1abc81c8ff5f846cn, 0x8f5e3c9853e38c97n, 0x45060097f3bf9296n],
  // 14: 2^(2^13) =   2^8192 =
  // 1.0907481356194159294629842447337828624482641619962326924318327862E+2466 =
  // 0.10907481356194159294629842447337828624482641619962326924318327862e2467
  [2467n, 0x1bec53b510daa7b4n, 0x48369ed77dbb0eb1n, 0x3b05587b2187b41en],
  // 15: 2^(2^14) =   2^16384 =
  // 1.1897314953572317650857593266280071307634446870965102374726748212E+4932 =
  // 0.11897314953572317650857593266280071307634446870965102374726748212e4933
  [4933n, 0x1e75063a5ba91326n, 0x8abfb8e460016ae3n, 0x28008702d29e8a3cn],
  // 16: 2^(2^15) =   2^32768 =
  // 1.4154610310449547890015530277449516013481307114723881672343857483E+9864 =
  // 0.14154610310449547890015530277449516013481307114723881672343857483e9865
  [9865n, 0x243c5d8bb5c5fa55n, 0x40c6d248c5881915n, 0x4c0fd99fd5befc22n],
  // 17: 2^(2^16) =   2^65536 =
  // 2.0035299304068464649790723515602557504478254755697514192650169737E+19728 =
  // 0.20035299304068464649790723515602557504478254755697514192650169737e19729
  [19729n, 0x334a5570c3f4ef3cn, 0xa13c36c43f979c90n, 0xda7ac473555fb7a8n],
  // 18: 2^(2^17) =   2^131072 =
  // 4.0141321820360630391660606060388767343771510270414189955825538065E+39456 =
  // 0.40141321820360630391660606060388767343771510270414189955825538065e39457
  [39457n, 0x66c304445dd98f3bn, 0xa8c293a20e47a41bn, 0x4c5b03dc12604964n],
  // 19: 2^(2^18) =   2^262144 =
  // 1.6113257174857604736195721184520050106440238745496695174763712505E+78913 =
  // 0.16113257174857604736195721184520050106440238745496695174763712505e78914
  [78914n, 0x293ffbf5fb028cc4n, 0x89d3e5ff44238406n, 0x369a339e1bfe8c9bn],
  // 20: 2^(2^19) =   2^524288 =
  // 2.5963705678310007761265964957268828277447343763484560463573654868E+157826 =
  // 0.25963705678310007761265964957268828277447343763484560463573654868e157827
  [157827n, 0x427792fbb68e5d20n, 0x7b297cd9fc154b62n, 0xf09142114aa9a20cn],
  // 21: 2^(2^20) =   2^1048576 =
  // 6.7411401254990734022690651047042454376201859485326882846944915676E+315652 =
  // 0.67411401254990734022690651047042454376201859485326882846944915676e315653
  [315653n, 0xac92bc65ad5c08fcn, 0x00beeb115a566c19n, 0x4ba882d8a4622437n],
  // 22: 2^(2^21) =   2^2097152 =
  // 4.5442970191613663099961595907970650433180103994591456270882095573E+631305 =
  // 0.45442970191613663099961595907970650433180103994591456270882095573e631306
  [631306n, 0x745581440f92e80en, 0x4da822cf7f896f41n, 0x509d598678164ecdn],
  // 23: 2^(2^22) =   2^4194304 =
  // 2.0650635398358879243991194945816501695274360493029670347841664177E+1262611 =
  // 0.20650635398358879243991194945816501695274360493029670347841664177e1262612
  [1262612n, 0x34dd99b4c69523a5n, 0x64bc2e8f0d8b1044n, 0xb03b1c96da5dd349n],
  // 24: 2^(2^23) =   2^8388608 =
  // 4.2644874235595278724327289260856157547554200794957122157246170406E+2525222 =
  // 0.42644874235595278724327289260856157547554200794957122157246170406e2525223
  [2525223n, 0x6d2bbea9d6d25a08n, 0xa0a4606a88e96b70n, 0x182063bbc2fe8520n],
  // 25: 2^(2^24) =   2^16777216 =
  // 1.8185852985697380078927713277749906189248596809789408311078112486E+5050445 =
  // 0.18185852985697380078927713277749906189248596809789408311078112486e5050446
  [5050446n, 0x2e8e47d63bfdd6e3n, 0x2b55fa8976eaa3e9n, 0x1a6b9d3086412a73n],
  // 26: 2^(2^25) =   2^33554432 =
  // 3.3072524881739831340558051919726975471129152081195558970611353362E+10100890 =
  // 0.33072524881739831340558051919726975471129152081195558970611353362e10100891
  [10100891n, 0x54aa68efa1d719dfn, 0xd8505806612c5c8fn, 0xad068837fee8b43an],
  // 27: 2^(2^26) =   2^67108864 =
  // 1.0937919020533002449982468634925923461910249420785622990340704603E+20201781 =
  // 0.10937919020533002449982468634925923461910249420785622990340704603e20201782
  [20201782n, 0x1c00464ccb7bae77n, 0x9e3877784c77982cn, 0xd94af3b61717404fn],
  // 28: 2^(2^27) =   2^134217728 =
  // 1.1963807249973763567102377630870670302911237824129274789063323723E+40403562 =
  // 0.11963807249973763567102377630870670302911237824129274789063323723e40403563
  [40403563n, 0x1ea099c8be2b6cd0n, 0x8bfb6d539fa50466n, 0x6d3bc37e69a84218n],
  // 29: 2^(2^28) =   2^268435456 =
  // 1.4313268391452478724777126233530788980596273340675193575004129517E+80807124 =
  // 0.14313268391452478724777126233530788980596273340675193575004129517e80807125
  [80807125n, 0x24a457f466ce8d18n, 0xf2c8f3b81bc6bb59n, 0xa78c757692e02d49n],
  // 30: 2^(2^29) =   2^536870912 =
  // 2.0486965204575262773910959587280218683219330308711312100181276813E+161614248 =
  // 0.20486965204575262773910959587280218683219330308711312100181276813e161614249
  [161614249n, 0x347256677aba6b53n, 0x3fbf90d30611a67cn, 0x1e039d87e0bdb32bn],
  // 31: 2^(2^30) =   2^1073741824 =
  // 4.1971574329347753848087162337676781412761959309467052555732924370E+323228496 =
  // 0.41971574329347753848087162337676781412761959309467052555732924370e323228497
  [323228497n, 0x6b727daf0fd3432an, 0x71f71121f9e4200fn, 0x8fcd9942d486c10cn],
  // 32: 2^(2^31) =   2^2147483648 =
  // 1.7616130516839633532074931497918402856671115581881347960233679023E+646456993 =
  // 0.17616130516839633532074931497918402856671115581881347960233679023e646456994
  [646456994n, 0x2d18e84484d91f78n, 0x4079bfe7829dec6fn, 0x21551643e365abc6n]
], // An array of negative powers of two, each value consists of 4 longs: decimal exponent and 3 x 64
// bits of mantissa, divided by ten. Used to find an arbitrary power of 2 (by powerOfTwo(long exp))
H.st = [
  // v18
  // 0: 2^0 =   1 = 0.1e1
  [1n, 0x1999999999999999n, 0x9999999999999999n, 0x999999999999999an],
  // 1: 2^-(2^0) =   2^-1 =   0.5 = 0.5e0
  [0n, 0x8000000000000000n, 0x0000000000000000n, 0x0000000000000000n],
  // 2: 2^-(2^1) =   2^-2 =   0.25 = 0.25e0
  //      {0, 0x4000_0000_0000_0000L, 0x0000_0000_0000_0000L, 0x0000_0000_0000_0000L},
  [0n, 0x4000000000000000n, 0x0000000000000000n, 0x0000000000000001n],
  // ***
  // 3: 2^-(2^2) =   2^-4 =   0.0625 = 0.625e-1
  [-1n, 0xa000000000000000n, 0x0000000000000000n, 0x0000000000000000n],
  // 4: 2^-(2^3) =   2^-8 =   0.00390625 = 0.390625e-2
  [-2n, 0x6400000000000000n, 0x0000000000000000n, 0x0000000000000000n],
  // 5: 2^-(2^4) =   2^-16 =   0.0000152587890625 = 0.152587890625e-4
  [-4n, 0x2710000000000000n, 0x0000000000000000n, 0x0000000000000001n],
  // ***
  // 6: 2^-(2^5) =   2^-32 =   2.3283064365386962890625E-10 = 0.23283064365386962890625e-9
  [-9n, 0x3b9aca0000000000n, 0x0000000000000000n, 0x0000000000000001n],
  // ***
  // 7: 2^-(2^6) =   2^-64 =   5.42101086242752217003726400434970855712890625E-20 =
  // 0.542101086242752217003726400434970855712890625e-19
  [-19n, 0x8ac7230489e80000n, 0x0000000000000000n, 0x0000000000000000n],
  // 8: 2^-(2^7) =   2^-128 =
  // 2.9387358770557187699218413430556141945466638919302188037718792657E-39 =
  // 0.29387358770557187699218413430556141945466638919302188037718792657e-38
  [-38n, 0x4b3b4ca85a86c47an, 0x098a224000000000n, 0x0000000000000001n],
  // ***
  // 9: 2^-(2^8) =   2^-256 =
  // 8.6361685550944446253863518628003995711160003644362813850237034700E-78 =
  // 0.86361685550944446253863518628003995711160003644362813850237034700e-77
  [-77n, 0xdd15fe86affad912n, 0x49ef0eb713f39eben, 0xaa987b6e6fd2a002n],
  // 10: 2^-(2^9) =   2^-512 =
  // 7.4583407312002067432909653154629338373764715346004068942715183331E-155 =
  // 0.74583407312002067432909653154629338373764715346004068942715183331e-154
  [-154n, 0xbeeefb584aff8603n, 0xaafb550ffacfd8fan, 0x5ca47e4f88d45371n],
  // 11: 2^-(2^10) =   2^-1024 =
  // 5.5626846462680034577255817933310101605480399511558295763833185421E-309 =
  // 0.55626846462680034577255817933310101605480399511558295763833185421e-308
  [-308n, 0x8e679c2f5e44ff8fn, 0x570f09eaa7ea7648n, 0x5961db50c6d2b888n],
  // ***
  // 12: 2^-(2^11) =   2^-2048 =
  // 3.0943460473825782754801833699711978538925563038849690459540984582E-617 =
  // 0.30943460473825782754801833699711978538925563038849690459540984582e-616
  [-616n, 0x4f371b3399fc2ab0n, 0x8170041c9feb05aan, 0xc7c343447c75bcf6n],
  // 13: 2^-(2^12) =   2^-4096 =
  // 9.5749774609521853579467310122804202420597417413514981491308464986E-1234 =
  // 0.95749774609521853579467310122804202420597417413514981491308464986e-1233
  [-1233n, 0xf51e928179013fd3n, 0xde4bd12cde4d985cn, 0x4a573ca6f94bff14n],
  // 14: 2^-(2^13) =   2^-8192 =
  // 9.1680193377742358281070619602424158297818248567928361864131947526E-2467 =
  // 0.91680193377742358281070619602424158297818248567928361864131947526e-2466
  [-2466n, 0xeab388127bccaff7n, 0x1667639142b9fbaen, 0x775ec9995e1039fbn],
  // 15: 2^-(2^14) =   2^-16384 =
  // 8.4052578577802337656566945433043815064951983621161781002720680748E-4933 =
  // 0.84052578577802337656566945433043815064951983621161781002720680748e-4932
  [-4932n, 0xd72cb2a95c7ef6ccn, 0xe81bf1e825ba7515n, 0xc2feb521d6cb5dcdn],
  // 16: 2^-(2^15) =   2^-32768 =
  // 7.0648359655776364427774021878587184537374439102725065590941425796E-9865 =
  // 0.70648359655776364427774021878587184537374439102725065590941425796e-9864
  [-9864n, 0xb4dc1be6604502dcn, 0xd491079b8eef6535n, 0x578d3965d24de84dn],
  // ***
  // 17: 2^-(2^16) =   2^-65536 =
  // 4.9911907220519294656590574792132451973746770423207674161425040336E-19729 =
  // 0.49911907220519294656590574792132451973746770423207674161425040336e-19728
  [-19728n, 0x7fc6447bee60ea43n, 0x2548da5c8b125b27n, 0x5f42d1142f41d349n],
  // ***
  // 18: 2^-(2^17) =   2^-131072 =
  // 2.4911984823897261018394507280431349807329035271689521242878455599E-39457 =
  // 0.24911984823897261018394507280431349807329035271689521242878455599e-39456
  [-39456n, 0x3fc65180f88af8fbn, 0x6a6915f383349413n, 0x063c3708b6ceb291n],
  // ***
  // 19: 2^-(2^18) =   2^-262144 =
  // 6.2060698786608744707483205572846793091942192651991171731773832448E-78914 =
  // 0.62060698786608744707483205572846793091942192651991171731773832448e-78913
  [-78913n, 0x9ee0197c8dcd55bfn, 0x2b2b9b942c38f4a2n, 0x0f8ba634e9c706aen],
  // 20: 2^-(2^19) =   2^-524288 =
  // 3.8515303338821801176537443725392116267291403078581314096728076497E-157827 =
  // 0.38515303338821801176537443725392116267291403078581314096728076497e-157826
  [-157826n, 0x629963a25b8b2d79n, 0xd00b9d2286f70876n, 0xe97004700c3644fcn],
  // ***
  // 21: 2^-(2^20) =   2^-1048576 =
  // 1.4834285912814577854404052243709225888043963245995136935174170977E-315653 =
  // 0.14834285912814577854404052243709225888043963245995136935174170977e-315652
  [-315652n, 0x25f9cc308ceef4f3n, 0x40f19543911a4546n, 0xa2cd389452cfc366n],
  // 22: 2^-(2^21) =   2^-2097152 =
  // 2.2005603854312903332428997579002102976620485709683755186430397089E-631306 =
  // 0.22005603854312903332428997579002102976620485709683755186430397089e-631305
  [-631305n, 0x385597b0d47e76b8n, 0x1b9f67e103bf2329n, 0xc3119848595985f7n],
  // 23: 2^-(2^22) =   2^-4194304 =
  // 4.8424660099295090687215589310713586524081268589231053824420510106E-1262612 =
  // 0.48424660099295090687215589310713586524081268589231053824420510106e-1262611
  [-1262611n, 0x7bf795d276c12f66n, 0x66a61d62a446659an, 0xa1a4d73bebf093d5n],
  // ***
  // 24: 2^-(2^23) =   2^-8388608 =
  // 2.3449477057322620222546775527242476219043877555386221929831430440E-2525223 =
  // 0.23449477057322620222546775527242476219043877555386221929831430440e-2525222
  [-2525222n, 0x3c07d96ab1ed7799n, 0xcb7355c22cc05ac0n, 0x4ffc0ab73b1f6a49n],
  // ***
  // 25: 2^-(2^24) =   2^-16777216 =
  // 5.4987797426189993226257377747879918011694025935111951649826798628E-5050446 =
  // 0.54987797426189993226257377747879918011694025935111951649826798628e-5050445
  [-5050445n, 0x8cc4cd8c3edefb9an, 0x6c8ff86a90a97e0cn, 0x166cfddbf98b71bfn],
  // ***
  // 26: 2^-(2^25) =   2^-33554432 =
  // 3.0236578657837068435515418409027857523343464783010706819696074665E-10100891 =
  // 0.30236578657837068435515418409027857523343464783010706819696074665e-10100890
  [-10100890n, 0x4d67d81cc88e1228n, 0x1d7cfb06666b79b3n, 0x7b916728aaa4e70dn],
  // ***
  // 27: 2^-(2^26) =   2^-67108864 =
  // 9.1425068893156809483320844568740945600482370635012633596231964471E-20201782 =
  // 0.91425068893156809483320844568740945600482370635012633596231964471e-20201781
  [-20201781n, 0xea0c55494e7a552dn, 0xb88cb9484bb86c61n, 0x8d44893c610bb7dfn],
  // ***
  // 28: 2^-(2^27) =   2^-134217728 =
  // 8.3585432221184688810803924874542310018191301711943564624682743545E-40403563 =
  // 0.83585432221184688810803924874542310018191301711943564624682743545e-40403562
  [-40403562n, 0xd5fa8c821ec0c24an, 0xa80e46e764e0f8b0n, 0xa7276bfa432fac7en],
  // 29: 2^-(2^28) =   2^-268435456 =
  // 6.9865244796022595809958912202005005328020601847785697028605460277E-80807125 =
  // 0.69865244796022595809958912202005005328020601847785697028605460277e-80807124
  [-80807124n, 0xb2dae307426f6791n, 0xc970b82f58b12918n, 0x0472592f7f39190en],
  // 30: 2^-(2^29) =   2^-536870912 =
  // 4.8811524304081624052042871019605298977947353140996212667810837790E-161614249 =
  // 0.48811524304081624052042871019605298977947353140996212667810837790e-161614248
  //      {-161614248, 0x7cf5_1edd_8a15_f1c9L, 0x656d_ab34_98f8_e697L, 0x12da_a2a8_0e53_c809L},
  [-161614248n, 0x7cf51edd8a15f1c9n, 0x656dab3498f8e697n, 0x12daa2a80e53c807n],
  // 31: 2^-(2^30) =   2^-1073741824 =
  // 2.3825649048879510732161697817326745204151961255592397879550237608E-323228497 =
  // 0.23825649048879510732161697817326745204151961255592397879550237608e-323228496
  [-323228496n, 0x3cfe609ab5883c50n, 0xbec8b5d22b198871n, 0xe18477703b4622b4n],
  // 32: 2^-(2^31) =   2^-2147483648 =
  // 5.6766155260037313438164181629489689531186932477276639365773003794E-646456994 =
  // 0.56766155260037313438164181629489689531186932477276639365773003794e-646456993
  [-646456993n, 0x9152447b9d7cda9an, 0x3b4d3f6110d77aadn, 0xfa81bad1c394adb4n]
];
class F {
  constructor(e, n, r, s) {
    this.negative = e, this.Rt = n, this.De = r, this.Ne = s;
  }
  /** Return the (unbiased) exponent of this {@link Quadruple}. */
  exponent() {
    return this.Rt - H.tt;
  }
  /** Return true if this {@link Quadruple} is -0 or +0 */
  Pt() {
    return this.Rt === 0 && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is -infinity or +infinity */
  yt() {
    return this.Rt === Re(F, Se, "f", Hn) && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is a NaN. */
  isNaN() {
    return this.Rt === Re(F, Se, "f", Hn) && !(this.De === 0n && this.Ne === 0n);
  }
  /** Compare two quadruples, with -0 < 0, and all NaNs equal and larger than all numbers. */
  compareTo(e) {
    if (this.isNaN()) return e.isNaN() ? 0 : 1;
    if (e.isNaN()) return -1;
    let n, r;
    if (this.negative) {
      if (!e.negative) return -1;
      n = 1, r = -1;
    } else {
      if (e.negative) return 1;
      n = -1, r = 1;
    }
    return this.Rt < e.Rt ? n : this.Rt > e.Rt ? r : this.De < e.De ? n : this.De > e.De ? r : this.Ne < e.Ne ? n : this.Ne > e.Ne ? r : 0;
  }
  debug() {
    return (this.negative ? "+" : "-") + Re(F, Se, "m", uo).call(F, this.De) + Re(F, Se, "m", uo).call(F, this.Ne) + "*2^" + this.exponent();
  }
  static fromNumber(e) {
    if (isNaN(e)) return F.NaN;
    if (!isFinite(e)) return e < 0 ? F.bt : F.wt;
    if (e === 0)
      return Math.sign(1 / e) > 0 ? F.gt : F.Ft;
    const n = new DataView(new ArrayBuffer(8));
    n.setFloat64(0, e);
    const r = n.getBigUint64(0);
    let s = BigInt.asUintN(64, r << 12n), i = 2047 & Number(r >> 52n);
    if (i === 0) {
      const o = H.Et(s);
      s = o < 63 ? s << BigInt(o + 1) : 0n, i = -o;
    }
    return new F(e < 0, Re(F, Se, "m", ur).call(F, i - 1023), s, 0n);
  }
  /**
   * Converts a decimal number to a {@link Quadruple}. The supported format (no whitespace allowed)
   * is:
   *
   * <ul>
   *   <li><code>NaN</code> for Quadruple.NaN
   *   <li><code>Infinity</code> or <code>+Infinity</code> for Quadruple.POSITIVE_INFINITY
   *   <li><code>-Infinity</code> for Quadruple.NEGATIVE_INFINITY
   *   <li>String matching the regular expression: <code>[+-]?[0-9]*(\.[0-9]*)?([eE][+-]?[0-9]+)?</code> - the exponent cannot be more
   *       than 9 digits, and the whole string cannot be empty
   * </ul>
   */
  static fromString(e) {
    if (e === "NaN") return F.NaN;
    if (e === "-Infinity") return F.bt;
    if (e === "Infinity" || e === "+Infinity") return F.wt;
    const n = new Array(e.length).fill(0);
    let r = 0, s = 0, i = 0, o = !1;
    for (e[r] === "-" ? (o = !0, r++) : e[r] === "+" && r++; Re(F, Se, "m", _s).call(F, e, r); ) n[s++] = Re(F, Se, "m", ys).call(F, e, r++);
    if (e[r] === ".") {
      const c = ++r;
      for (; Re(F, Se, "m", _s).call(F, e, r); ) n[s++] = Re(F, Se, "m", ys).call(F, e, r++);
      i = c - r;
    }
    if (e[r] === "e" || e[r] === "E") {
      let c = 0;
      r++;
      let l = 1;
      e[r] === "-" ? (l = -1, r++) : e[r] === "+" && r++;
      const h = r;
      for (; Re(F, Se, "m", _s).call(F, e, r); ) if (c = 10 * c + Re(F, Se, "m", ys).call(F, e, r++), r - h > 9) throw new Error("Exponent too large " + e);
      if (r === h) throw new Error("Invalid number " + e);
      i += c * l;
    }
    if (s === 0 || r !== e.length) throw new Error("Invalid number " + e);
    const a = H.Me(n.slice(0, s), i);
    return new F(o, a.exponent, a.De, a.Ne);
  }
}
Se = F, uo = function(e) {
  return e.toString(16).padStart(16, "0");
}, _s = function(e, n) {
  const r = e.codePointAt(n);
  return r !== void 0 && r >= 48 && r <= 57;
}, ys = function(e, n) {
  return e.codePointAt(n) - 48;
}, ur = function(e) {
  return e + H.tt;
}, Hn = {
  value: Number(H.$e)
}, F.gt = new F(!1, 0, 0n, 0n), F.Ft = new F(!0, 0, 0n, 0n), F.NaN = new F(!1, Re(F, Se, "f", Hn), 1n << 63n, 0n), F.bt = new F(!0, Re(F, Se, "f", Hn), 0n, 0n), F.wt = new F(!1, Re(F, Se, "f", Hn), 0n, 0n), new F(!0, Re(F, Se, "m", ur).call(F, 63), 0n, 0n), new F(!1, Re(F, Se, "m", ur).call(F, 0), 0n, 0n), new F(!0, Re(F, Se, "m", ur).call(F, 0), 0n, 0n);
const v_ = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function Vr(t) {
  if (Ye(!!t, 39018), typeof t == "string") {
    let e = 0;
    const n = v_.exec(t);
    if (Ye(!!n, 46558, {
      timestamp: t
    }), n[1]) {
      let s = n[1];
      s = (s + "000000000").substr(0, 9), e = Number(s);
    }
    const r = new Date(t);
    return {
      seconds: Math.floor(r.getTime() / 1e3),
      nanos: e
    };
  }
  return {
    seconds: Ke(t.seconds),
    nanos: Ke(t.nanos)
  };
}
function Ke(t) {
  return typeof t == "number" ? t : typeof t == "string" ? Number(t) : 0;
}
function Us(t) {
  return typeof t == "string" ? it.fromBase64String(t) : it.fromUint8Array(t);
}
function Xe(t, e) {
  const n = {
    typeString: t
  };
  return e && (n.value = e), n;
}
function Kr(t, e) {
  if (!of(t)) throw new B(R.INVALID_ARGUMENT, "JSON must be an object");
  let n;
  for (const r in e) if (e[r]) {
    const s = e[r].typeString, i = "value" in e[r] ? {
      value: e[r].value
    } : void 0, o = e[r].optional;
    if (!(r in t)) {
      if (o) continue;
      n = `JSON missing required field: '${r}'`;
      break;
    }
    const a = t[r];
    if (s && typeof a !== s) {
      n = `JSON field '${r}' must be a ${s}.`;
      break;
    }
    if (i !== void 0 && a !== i.value) {
      n = `Expected '${r}' field to equal '${i.value}'`;
      break;
    }
  }
  if (n) throw new B(R.INVALID_ARGUMENT, n);
  return !0;
}
const Oc = -62135596800, Vc = 1e6;
class me {
  /**
   * Creates a new timestamp with the current date, with millisecond precision.
   *
   * @returns a new timestamp representing the current date.
   */
  static now() {
    return me.fromMillis(Date.now());
  }
  /**
   * Creates a new timestamp from the given date.
   *
   * @param date - The date to initialize the `Timestamp` from.
   * @returns A new `Timestamp` representing the same point in time as the given
   *     date.
   */
  static fromDate(e) {
    return me.fromMillis(e.getTime());
  }
  /**
   * Creates a new timestamp from the given number of milliseconds.
   *
   * @param milliseconds - Number of milliseconds since Unix epoch
   *     1970-01-01T00:00:00Z.
   * @returns A new `Timestamp` representing the same point in time as the given
   *     number of milliseconds.
   */
  static fromMillis(e) {
    const n = Math.floor(e / 1e3), r = Math.floor((e - 1e3 * n) * Vc);
    return new me(n, r);
  }
  /**
   * Creates a new timestamp from the given `Temporal.Instant`.
   *
   * @param instant - The `Temporal.Instant` to initialize the `Timestamp` from.
   * @returns A new `Timestamp` representing the same point in time as the given
   *     instant.
   */
  static fromInstant(e) {
    if (!e || typeof e.vt != "bigint") throw new B(R.INVALID_ARGUMENT, "Invalid Temporal.Instant object provided.");
    return me._fromEpochNanoseconds(e.vt);
  }
  static _fromEpochNanoseconds(e) {
    let n, r;
    if (e >= 0n) n = Number(e / 1000000000n), r = Number(e % 1000000000n);
    else {
      const s = e % 1000000000n;
      s === 0n ? (n = Number(e / 1000000000n), r = 0) : (n = Number(e / 1000000000n - 1n), r = Number(s + 1000000000n));
    }
    return new me(n, r);
  }
  /**
   * Creates a new timestamp.
   *
   * @param seconds - The number of seconds of UTC time since Unix epoch
   *     1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to
   *     9999-12-31T23:59:59Z inclusive.
   * @param nanoseconds - The non-negative fractions of a second at nanosecond
   *     resolution. Negative second values with fractions must still have
   *     non-negative nanoseconds values that count forward in time. Must be
   *     from 0 to 999,999,999 inclusive.
   */
  constructor(e, n) {
    if (this.seconds = e, this.nanoseconds = n, n < 0) throw new B(R.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (n >= 1e9) throw new B(R.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (e < Oc) throw new B(R.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
    if (e >= 253402300800) throw new B(R.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
  }
  /**
   * Converts a `Timestamp` to a JavaScript `Date` object. This conversion
   * causes a loss of precision since `Date` objects only support millisecond
   * precision.
   *
   * @returns JavaScript `Date` object representing the same point in time as
   *     this `Timestamp`, with millisecond precision.
   */
  toDate() {
    return new Date(this.toMillis());
  }
  /**
   * Converts a `Timestamp` to a numeric timestamp (in milliseconds since
   * epoch). This operation causes a loss of precision.
   *
   * @returns The point in time corresponding to this timestamp, represented as
   *     the number of milliseconds since Unix epoch 1970-01-01T00:00:00Z.
   */
  toMillis() {
    return 1e3 * this.seconds + this.nanoseconds / Vc;
  }
  /**
   * Converts a `Timestamp` to a `Temporal.Instant` object.
   *
   * @returns `Temporal.Instant` object representing the same point in time as
   *     this `Timestamp`.
   */
  toInstant() {
    if (typeof Temporal > "u" || !Temporal.Instant) throw new B(R.FAILED_PRECONDITION, "The Temporal object is not available in the current environment.");
    const e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
    return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e);
  }
  _compareTo(e) {
    return this.seconds === e.seconds ? Vt(this.nanoseconds, e.nanoseconds) : Vt(this.seconds, e.seconds);
  }
  /**
   * Returns true if this `Timestamp` is equal to the provided one.
   *
   * @param other - The `Timestamp` to compare against.
   * @returns true if this `Timestamp` is equal to the provided one.
   */
  isEqual(e) {
    return e.seconds === this.seconds && e.nanoseconds === this.nanoseconds;
  }
  /** Returns a textual representation of this `Timestamp`. */
  toString() {
    return "Timestamp(seconds=" + this.seconds + ", nanoseconds=" + this.nanoseconds + ")";
  }
  /**
   * Returns a JSON-serializable representation of this `Timestamp`.
   */
  toJSON() {
    return {
      type: me._jsonSchemaVersion,
      seconds: this.seconds,
      nanoseconds: this.nanoseconds
    };
  }
  /**
   * Builds a `Timestamp` instance from a JSON object created by {@link Timestamp.toJSON}.
   */
  static fromJSON(e) {
    if (Kr(e, me._jsonSchema)) return new me(e.seconds, e.nanoseconds);
  }
  /**
   * Converts this object to a primitive string, which allows `Timestamp` objects
   * to be compared using the `>`, `<=`, `>=` and `>` operators.
   */
  valueOf() {
    const e = this.seconds - Oc;
    return String(e).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0");
  }
}
me._jsonSchemaVersion = "firestore/timestamp/1.0", me._jsonSchema = {
  type: Xe("string", me._jsonSchemaVersion),
  seconds: Xe("number"),
  nanoseconds: Xe("number")
};
function w_(t) {
  return (t?.mapValue?.fields || {}).__type__?.stringValue === "server_timestamp";
}
function cf(t) {
  const e = t.mapValue.fields.__previous_value__;
  return w_(e) ? cf(e) : e;
}
function fo(t) {
  const e = Vr(t.mapValue.fields.__local_write_time__.timestampValue);
  return new me(e.seconds, e.nanos);
}
const lf = "__type__", uf = "__vector__", ff = "value", I_ = "server_timestamp", hf = "__min__", ea = "__max__", un = "__regex__", Ls = "pattern", Fs = "options", Mr = "__oid__", Gr = "__int__", Xn = "__decimal128__", Tn = "__request_timestamp__", $s = "seconds", js = "increment", ai = "__binary__";
var ue, Qe;
(Qe = ue || (ue = {})).xt = "regexValue", Qe.Dt = "bsonObjectIdValue", Qe.Nt = "int32Value", Qe.St = "decimal128Value", Qe.Ct = "bsonTimestampValue", Qe.Bt = "bsonBinaryValue", Qe.Qt = "minKeyValue", Qe.Ot = "maxKeyValue", Qe.Mt = "maxValue", Qe.qt = "vectorValue", Qe.Lt = "serverTimestampValue", Qe.Ut = "regularMapValue";
const Mc = {
  [uf]: ue.qt,
  [ea]: ue.Mt,
  [I_]: ue.Lt
}, df = {
  [un]: ue.xt,
  [Mr]: ue.Dt,
  [Gr]: ue.Nt,
  [Xn]: ue.St,
  [Tn]: ue.Ct,
  [ai]: ue.Bt,
  [hf]: ue.Qt,
  [ea]: ue.Ot
};
function ho(t) {
  if ("nullValue" in t) return 0;
  if ("booleanValue" in t) return 2;
  if ("integerValue" in t || "doubleValue" in t) return 3;
  if ("timestampValue" in t) return 4;
  if ("stringValue" in t) return 7;
  if ("bytesValue" in t) return 8;
  if ("referenceValue" in t) return 9;
  if ("geoPointValue" in t) return 11;
  if ("arrayValue" in t) return 13;
  if (!("mapValue" in t)) return _e(28295, {
    value: t
  });
  switch ((function(r) {
    if (!r.mapValue?.fields) return ue.Ut;
    const s = r.mapValue.fields, i = s[lf]?.stringValue;
    if (i && Mc[i]) return Mc[i];
    if (Or(s) === 1) {
      const o = Object.keys(s);
      return df[o[0]] ?? ue.Ut;
    }
    return ue.Ut;
  })(t)) {
    case ue.Lt:
      return 6;
    case ue.Mt:
      return 9007199254740991;
    case ue.qt:
      return 14;
    case ue.xt:
      return 12;
    case ue.Dt:
      return 10;
    case ue.Nt:
    case ue.St:
      return 3;
    case ue.Ct:
      return 5;
    case ue.Bt:
      return 8;
    case ue.Qt:
      return 1;
    case ue.Ot:
      return 16;
    default:
      return 15;
  }
}
function po(t, e, n) {
  if (t === e) return !0;
  const r = ho(t);
  if (r !== ho(e)) return !1;
  switch (r) {
    case 0:
    case 9007199254740991:
    // MaxKeys are all equal.
    case 16:
    // MinKeys are all equal.
    case 1:
      return !0;
    case 2:
      return t.booleanValue === e.booleanValue;
    case 6:
      return fo(t).isEqual(fo(e));
    case 4:
      return (function(i, o) {
        if (typeof i.timestampValue == "string" && typeof o.timestampValue == "string" && i.timestampValue.length === o.timestampValue.length)
          return i.timestampValue === o.timestampValue;
        const a = Vr(i.timestampValue), c = Vr(o.timestampValue);
        return a.seconds === c.seconds && a.nanos === c.nanos;
      })(t, e);
    case 7:
      return t.stringValue === e.stringValue;
    case 8:
      return (function(i, o) {
        return S_(i, o) === 0;
      })(t, e);
    case 9:
      return t.referenceValue === e.referenceValue;
    case 11:
      return (function(i, o) {
        return Ke(i.geoPointValue.latitude) === Ke(o.geoPointValue.latitude) && Ke(i.geoPointValue.longitude) === Ke(o.geoPointValue.longitude);
      })(t, e);
    case 3:
      return (function(i, o, a) {
        if (Zn(i) && Zn(o)) return pf(i, o) === 0;
        if ("integerValue" in i && "integerValue" in o || Hs(i) && Hs(o)) return Ur(i) === Ur(o);
        let c, l;
        return !("doubleValue" in i) || !("doubleValue" in o) ? !1 : (c = Ke(i.doubleValue), l = Ke(o.doubleValue), c === l ? Ms(c) === Ms(l) : !!(a === void 0 || a.kt) && isNaN(c) && isNaN(l));
      })(t, e, n);
    case 13:
      return sf(t.arrayValue.values || [], e.arrayValue.values || [], (s, i) => po(s, i, n));
    case 14:
    case 15:
      return (function(i, o, a) {
        const c = i.mapValue.fields || {}, l = o.mapValue.fields || {};
        if (Or(c) !== Or(l)) return !1;
        for (const h in c) if (c.hasOwnProperty(h) && (l[h] === void 0 || !po(c[h], l[h], a))) return !1;
        return !0;
      })(t, e, n);
    case 5:
      return T_(t, e) === 0;
    case 12:
      return A_(t, e) === 0;
    case 10:
      return x_(t, e) === 0;
    default:
      return _e(52216, {
        left: t
      });
  }
}
function Ur(t) {
  let e;
  return e = Hs(t) ? t.mapValue.fields[Gr].integerValue : t.integerValue || t.doubleValue, Ke(e);
}
function E_(t) {
  return t.mapValue.fields[Xn].stringValue;
}
function Uc(t, e) {
  if (Zn(t) || Zn(e)) return pf(t, e);
  const n = Ur(t), r = Ur(e);
  return isNaN(n) ? isNaN(r) ? 0 : -1 : isNaN(r) ? 1 : Vt(n, r);
}
function pf(t, e) {
  const n = Lc(t), r = Lc(e);
  return n.Pt() && r.Pt() ? 0 : (
    // NaN sorts equal to itself and before any other number.
    n.isNaN() ? r.isNaN() ? 0 : -1 : r.isNaN() ? 1 : n.compareTo(r)
  );
}
function Lc(t) {
  return Zn(t) ? F.fromString(E_(t)) : F.fromNumber(Ur(t));
}
function T_(t, e) {
  const n = t.mapValue.fields?.[Tn].mapValue?.fields?.[$s], r = e.mapValue.fields?.[Tn].mapValue?.fields?.[$s], s = t.mapValue.fields?.[Tn].mapValue?.fields?.[js], i = e.mapValue.fields?.[Tn].mapValue?.fields?.[js], o = Uc(n, r);
  return o !== 0 ? o : Uc(s, i);
}
function Fc(t) {
  if ("bytesValue" in t) return {
    subtype: 0,
    bytes: Us(t.bytesValue)
  };
  const e = t.mapValue?.fields, n = e?.[ai], r = n?.bytesValue;
  if (!r) throw new Error("Received incorrect value for BsonBinaryData");
  const s = Us(r).toUint8Array();
  if (s.length === 0) throw new Error("Received empty bytesValue for BsonBinaryData");
  const i = s[0], o = s.slice(1);
  return {
    subtype: i,
    bytes: it.fromUint8Array(o)
  };
}
function S_(t, e) {
  const n = Fc(t), r = Fc(e);
  return n.subtype !== r.subtype ? n.subtype < r.subtype ? -1 : 1 : n.bytes.compareTo(r.bytes);
}
function A_(t, e) {
  const n = t.mapValue.fields, r = n?.[un]?.mapValue?.fields?.[Ls]?.stringValue ?? "", s = n?.[un]?.mapValue?.fields?.[Fs]?.stringValue ?? "", i = e.mapValue.fields, o = i?.[un]?.mapValue?.fields?.[Ls]?.stringValue ?? "", a = i?.[un]?.mapValue?.fields?.[Fs]?.stringValue ?? "", c = Xo(r, o);
  return c !== 0 ? c : Vt(s, a);
}
function x_(t, e) {
  return Xo(t.mapValue.fields?.[Mr]?.stringValue ?? "", e.mapValue.fields?.[Mr]?.stringValue ?? "");
}
function Zn(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return Or(e) === 1 && e[Xn] && !!e[Xn].stringValue;
}
function Hs(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return Or(e) === 1 && e[Gr]?.integerValue !== void 0;
}
function Li(t) {
  return !!t && "mapValue" in t;
}
function vr(t) {
  if (t.geoPointValue) return {
    geoPointValue: {
      ...t.geoPointValue
    }
  };
  if (t.timestampValue && typeof t.timestampValue == "object") return {
    timestampValue: {
      ...t.timestampValue
    }
  };
  if (t.mapValue) {
    const e = {
      mapValue: {
        fields: {}
      }
    };
    return Wr(t.mapValue.fields, (n, r) => e.mapValue.fields[n] = vr(r)), e;
  }
  if (t.arrayValue) {
    const e = {
      arrayValue: {
        values: []
      }
    };
    for (let n = 0; n < (t.arrayValue.values || []).length; ++n) e.arrayValue.values[n] = vr(t.arrayValue.values[n]);
    return e;
  }
  return {
    ...t
  };
}
new Set(Object.values(df));
class Ee {
  static fromTimestamp(e) {
    return new Ee(e);
  }
  static min() {
    return new Ee(new me(0, 0));
  }
  static max() {
    return new Ee(new me(253402300799, 999999999));
  }
  constructor(e) {
    this.timestamp = e;
  }
  compareTo(e) {
    return this.timestamp._compareTo(e.timestamp);
  }
  isEqual(e) {
    return this.timestamp.isEqual(e.timestamp);
  }
  /** Returns a number representation of the version for use in spec tests. */
  toMicroseconds() {
    return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1e3;
  }
  toString() {
    return "SnapshotVersion(" + this.timestamp.toString() + ")";
  }
  toTimestamp() {
    return this.timestamp;
  }
}
class Bs {
  constructor(e, n) {
    this.comparator = e, this.root = n || Ce.EMPTY;
  }
  // Returns a copy of the map, with the specified key/value added or replaced.
  insert(e, n) {
    return new Bs(this.comparator, this.root.insert(e, n, this.comparator).copy(null, null, Ce.BLACK, null, null));
  }
  // Returns a copy of the map, with the specified key removed.
  remove(e) {
    return new Bs(this.comparator, this.root.remove(e, this.comparator).copy(null, null, Ce.BLACK, null, null));
  }
  // Returns the value of the node with the given key, or null.
  get(e) {
    let n = this.root;
    for (; !n.isEmpty(); ) {
      const r = this.comparator(e, n.key);
      if (r === 0) return n.value;
      r < 0 ? n = n.left : r > 0 && (n = n.right);
    }
    return null;
  }
  // Returns the index of the element in this sorted map, or -1 if it doesn't
  // exist.
  indexOf(e) {
    let n = 0, r = this.root;
    for (; !r.isEmpty(); ) {
      const s = this.comparator(e, r.key);
      if (s === 0) return n + r.left.size;
      s < 0 ? r = r.left : (
        // Count all nodes left of the node plus the node itself
        (n += r.left.size + 1, r = r.right)
      );
    }
    return -1;
  }
  isEmpty() {
    return this.root.isEmpty();
  }
  // Returns the total number of nodes in the map.
  get size() {
    return this.root.size;
  }
  // Returns the minimum key in the map.
  minKey() {
    return this.root.minKey();
  }
  // Returns the maximum key in the map.
  maxKey() {
    return this.root.maxKey();
  }
  // Traverses the map in key order and calls the specified action function
  // for each key/value pair. If action returns true, traversal is aborted.
  // Returns the first truthy value returned by action, or the last falsey
  // value returned by action.
  inorderTraversal(e) {
    return this.root.inorderTraversal(e);
  }
  forEach(e) {
    this.inorderTraversal((n, r) => (e(n, r), !1));
  }
  toString() {
    const e = [];
    return this.inorderTraversal((n, r) => (e.push(`${n}:${r}`), !1)), `{${e.join(", ")}}`;
  }
  // Traverses the map in reverse key order and calls the specified action
  // function for each key/value pair. If action returns true, traversal is
  // aborted.
  // Returns the first truthy value returned by action, or the last falsey
  // value returned by action.
  reverseTraversal(e) {
    return this.root.reverseTraversal(e);
  }
  // Returns an iterator over the SortedMap.
  getIterator() {
    return new ss(this.root, null, this.comparator, !1);
  }
  getIteratorFrom(e) {
    return new ss(this.root, e, this.comparator, !1);
  }
  getReverseIterator() {
    return new ss(this.root, null, this.comparator, !0);
  }
  getReverseIteratorFrom(e) {
    return new ss(this.root, e, this.comparator, !0);
  }
}
class ss {
  constructor(e, n, r, s) {
    this.isReverse = s, this.nodeStack = [];
    let i = 1;
    for (; !e.isEmpty(); ) if (i = n ? r(e.key, n) : 1, // flip the comparison if we're going in reverse
    n && s && (i *= -1), i < 0)
      e = this.isReverse ? e.left : e.right;
    else {
      if (i === 0) {
        this.nodeStack.push(e);
        break;
      }
      this.nodeStack.push(e), e = this.isReverse ? e.right : e.left;
    }
  }
  getNext() {
    let e = this.nodeStack.pop();
    const n = {
      key: e.key,
      value: e.value
    };
    if (this.isReverse) for (e = e.left; !e.isEmpty(); ) this.nodeStack.push(e), e = e.right;
    else for (e = e.right; !e.isEmpty(); ) this.nodeStack.push(e), e = e.left;
    return n;
  }
  hasNext() {
    return this.nodeStack.length > 0;
  }
  peek() {
    if (this.nodeStack.length === 0) return null;
    const e = this.nodeStack[this.nodeStack.length - 1];
    return {
      key: e.key,
      value: e.value
    };
  }
}
class Ce {
  constructor(e, n, r, s, i) {
    this.key = e, this.value = n, this.color = r ?? Ce.RED, this.left = s ?? Ce.EMPTY, this.right = i ?? Ce.EMPTY, this.size = this.left.size + 1 + this.right.size;
  }
  // Returns a copy of the current node, optionally replacing pieces of it.
  copy(e, n, r, s, i) {
    return new Ce(e ?? this.key, n ?? this.value, r ?? this.color, s ?? this.left, i ?? this.right);
  }
  isEmpty() {
    return !1;
  }
  // Traverses the tree in key order and calls the specified action function
  // for each node. If action returns true, traversal is aborted.
  // Returns the first truthy value returned by action, or the last falsey
  // value returned by action.
  inorderTraversal(e) {
    return this.left.inorderTraversal(e) || e(this.key, this.value) || this.right.inorderTraversal(e);
  }
  // Traverses the tree in reverse key order and calls the specified action
  // function for each node. If action returns true, traversal is aborted.
  // Returns the first truthy value returned by action, or the last falsey
  // value returned by action.
  reverseTraversal(e) {
    return this.right.reverseTraversal(e) || e(this.key, this.value) || this.left.reverseTraversal(e);
  }
  // Returns the minimum node in the tree.
  min() {
    return this.left.isEmpty() ? this : this.left.min();
  }
  // Returns the maximum key in the tree.
  minKey() {
    return this.min().key;
  }
  // Returns the maximum key in the tree.
  maxKey() {
    return this.right.isEmpty() ? this.key : this.right.maxKey();
  }
  // Returns new tree, with the key/value added.
  insert(e, n, r) {
    let s = this;
    const i = r(e, s.key);
    return s = i < 0 ? s.copy(null, null, null, s.left.insert(e, n, r), null) : i === 0 ? s.copy(null, n, null, null, null) : s.copy(null, null, null, null, s.right.insert(e, n, r)), s.fixUp();
  }
  removeMin() {
    if (this.left.isEmpty()) return Ce.EMPTY;
    let e = this;
    return e.left.isRed() || e.left.left.isRed() || (e = e.moveRedLeft()), e = e.copy(null, null, null, e.left.removeMin(), null), e.fixUp();
  }
  // Returns new tree, with the specified item removed.
  remove(e, n) {
    let r, s = this;
    if (n(e, s.key) < 0) s.left.isEmpty() || s.left.isRed() || s.left.left.isRed() || (s = s.moveRedLeft()), s = s.copy(null, null, null, s.left.remove(e, n), null);
    else {
      if (s.left.isRed() && (s = s.rotateRight()), s.right.isEmpty() || s.right.isRed() || s.right.left.isRed() || (s = s.moveRedRight()), n(e, s.key) === 0) {
        if (s.right.isEmpty()) return Ce.EMPTY;
        r = s.right.min(), s = s.copy(r.key, r.value, null, null, s.right.removeMin());
      }
      s = s.copy(null, null, null, null, s.right.remove(e, n));
    }
    return s.fixUp();
  }
  isRed() {
    return this.color;
  }
  // Returns new tree after performing any needed rotations.
  fixUp() {
    let e = this;
    return e.right.isRed() && !e.left.isRed() && (e = e.rotateLeft()), e.left.isRed() && e.left.left.isRed() && (e = e.rotateRight()), e.left.isRed() && e.right.isRed() && (e = e.colorFlip()), e;
  }
  moveRedLeft() {
    let e = this.colorFlip();
    return e.right.left.isRed() && (e = e.copy(null, null, null, null, e.right.rotateRight()), e = e.rotateLeft(), e = e.colorFlip()), e;
  }
  moveRedRight() {
    let e = this.colorFlip();
    return e.left.left.isRed() && (e = e.rotateRight(), e = e.colorFlip()), e;
  }
  rotateLeft() {
    const e = this.copy(null, null, Ce.RED, null, this.right.left);
    return this.right.copy(null, null, this.color, e, null);
  }
  rotateRight() {
    const e = this.copy(null, null, Ce.RED, this.left.right, null);
    return this.left.copy(null, null, this.color, null, e);
  }
  colorFlip() {
    const e = this.left.copy(null, null, !this.left.color, null, null), n = this.right.copy(null, null, !this.right.color, null, null);
    return this.copy(null, null, !this.color, e, n);
  }
  // For testing.
  checkMaxDepth() {
    const e = this.check();
    return Math.pow(2, e) <= this.size + 1;
  }
  // In a balanced RB tree, the black-depth (number of black nodes) from root to
  // leaves is equal on both sides.  This function verifies that or asserts.
  check() {
    if (this.isRed() && this.left.isRed()) throw _e(43730, {
      key: this.key,
      value: this.value
    });
    if (this.right.isRed()) throw _e(14113, {
      key: this.key,
      value: this.value
    });
    const e = this.left.check();
    if (e !== this.right.check()) throw _e(27949);
    return e + (this.isRed() ? 0 : 1);
  }
}
Ce.EMPTY = null, Ce.RED = !0, Ce.BLACK = !1;
Ce.EMPTY = new // Represents an empty node (a leaf node in the Red-Black Tree).
class {
  constructor() {
    this.size = 0;
  }
  get key() {
    throw _e(57766);
  }
  get value() {
    throw _e(16141);
  }
  get color() {
    throw _e(16727);
  }
  get left() {
    throw _e(29726);
  }
  get right() {
    throw _e(36894);
  }
  // Returns a copy of the current node.
  copy(e, n, r, s, i) {
    return this;
  }
  // Returns a copy of the tree, with the specified key/value added.
  insert(e, n, r) {
    return new Ce(e, n);
  }
  // Returns a copy of the tree, with the specified key removed.
  remove(e, n) {
    return this;
  }
  isEmpty() {
    return !0;
  }
  inorderTraversal(e) {
    return !1;
  }
  reverseTraversal(e) {
    return !1;
  }
  minKey() {
    return null;
  }
  maxKey() {
    return null;
  }
  isRed() {
    return !1;
  }
  // For testing.
  checkMaxDepth() {
    return !0;
  }
  check() {
    return 0;
  }
}();
class zs {
  constructor(e) {
    this.comparator = e, this.data = new Bs(this.comparator);
  }
  has(e) {
    return this.data.get(e) !== null;
  }
  first() {
    return this.data.minKey();
  }
  last() {
    return this.data.maxKey();
  }
  get size() {
    return this.data.size;
  }
  indexOf(e) {
    return this.data.indexOf(e);
  }
  /** Iterates elements in order defined by "comparator" */
  forEach(e) {
    this.data.inorderTraversal((n, r) => (e(n), !1));
  }
  /** Iterates over `elem`s such that: range[0] &lt;= elem &lt; range[1]. */
  forEachInRange(e, n) {
    const r = this.data.getIteratorFrom(e[0]);
    for (; r.hasNext(); ) {
      const s = r.getNext();
      if (this.comparator(s.key, e[1]) >= 0) return;
      n(s.key);
    }
  }
  /**
   * Iterates over `elem`s such that: start &lt;= elem until false is returned.
   */
  forEachWhile(e, n) {
    let r;
    for (r = n !== void 0 ? this.data.getIteratorFrom(n) : this.data.getIterator(); r.hasNext(); )
      if (!e(r.getNext().key)) return;
  }
  /** Finds the least element greater than or equal to `elem`. */
  firstAfterOrEqual(e) {
    const n = this.data.getIteratorFrom(e);
    return n.hasNext() ? n.getNext().key : null;
  }
  getIterator() {
    return new $c(this.data.getIterator());
  }
  getIteratorFrom(e) {
    return new $c(this.data.getIteratorFrom(e));
  }
  /** Inserts or updates an element */
  add(e) {
    return this.copy(this.data.remove(e).insert(e, !0));
  }
  /** Deletes an element */
  delete(e) {
    return this.has(e) ? this.copy(this.data.remove(e)) : this;
  }
  isEmpty() {
    return this.data.isEmpty();
  }
  unionWith(e) {
    let n = this;
    return n.size < e.size && (n = e, e = this), e.forEach((r) => {
      n = n.add(r);
    }), n;
  }
  isEqual(e) {
    if (!(e instanceof zs) || this.size !== e.size) return !1;
    const n = this.data.getIterator(), r = e.data.getIterator();
    for (; n.hasNext(); ) {
      const s = n.getNext().key, i = r.getNext().key;
      if (this.comparator(s, i) !== 0) return !1;
    }
    return !0;
  }
  toArray() {
    const e = [];
    return this.forEach((n) => {
      e.push(n);
    }), e;
  }
  toString() {
    const e = [];
    return this.forEach((n) => e.push(n)), "SortedSet(" + e.toString() + ")";
  }
  copy(e) {
    const n = new zs(this.comparator);
    return n.data = e, n;
  }
}
class $c {
  constructor(e) {
    this.iter = e;
  }
  getNext() {
    return this.iter.getNext().key;
  }
  hasNext() {
    return this.iter.hasNext();
  }
}
class Vn {
  constructor(e) {
    this.fields = e, // TODO(dimond): validation of FieldMask
    // Sort the field mask to support `FieldMask.isEqual()` and assert below.
    e.sort(Dr.comparator);
  }
  static empty() {
    return new Vn([]);
  }
  /**
   * Returns a new FieldMask object that is the result of adding all the given
   * fields paths to this field mask.
   */
  unionWith(e) {
    let n = new zs(Dr.comparator);
    for (const r of this.fields) n = n.add(r);
    for (const r of e) n = n.add(r);
    return new Vn(n.toArray());
  }
  /**
   * Verifies that `fieldPath` is included by at least one field in this field
   * mask.
   *
   * This is an O(n) operation, where `n` is the size of the field mask.
   */
  covers(e) {
    for (const n of this.fields) if (n.isPrefixOf(e)) return !0;
    return !1;
  }
  isEqual(e) {
    return sf(this.fields, e.fields, (n, r) => n.isEqual(r));
  }
}
class tt {
  constructor(e) {
    this.value = e;
  }
  static empty() {
    return new tt({
      mapValue: {}
    });
  }
  /**
   * Returns the value at the given path or null.
   *
   * @param path - the path to search
   * @returns The value at the path or null if the path is not set.
   */
  field(e) {
    if (e.isEmpty()) return this.value;
    {
      let n = this.value;
      for (let r = 0; r < e.length - 1; ++r) if (n = (n.mapValue.fields || {})[e.get(r)], !Li(n)) return null;
      return n = (n.mapValue.fields || {})[e.lastSegment()], n || null;
    }
  }
  /**
   * Sets the field to the provided value.
   *
   * @param path - The field path to set.
   * @param value - The value to set.
   */
  set(e, n) {
    this.getFieldsMap(e.popLast())[e.lastSegment()] = vr(n);
  }
  /**
   * Sets the provided fields to the provided values.
   *
   * @param data - A map of fields to values (or null for deletes).
   */
  setAll(e) {
    let n = Dr.emptyPath(), r = {}, s = [];
    e.forEach((o, a) => {
      if (!n.isImmediateParentOf(a)) {
        const c = this.getFieldsMap(n);
        this.applyChanges(c, r, s), r = {}, s = [], n = a.popLast();
      }
      o ? r[a.lastSegment()] = vr(o) : s.push(a.lastSegment());
    });
    const i = this.getFieldsMap(n);
    this.applyChanges(i, r, s);
  }
  /**
   * Removes the field at the specified path. If there is no field at the
   * specified path, nothing is changed.
   *
   * @param path - The field path to remove.
   */
  delete(e) {
    const n = this.field(e.popLast());
    Li(n) && n.mapValue.fields && delete n.mapValue.fields[e.lastSegment()];
  }
  isEqual(e) {
    return po(this.value, e.value);
  }
  /**
   * Returns the map that contains the leaf element of `path`. If the parent
   * entry does not yet exist, or if it is not a map, a new map will be created.
   */
  getFieldsMap(e) {
    let n = this.value;
    n.mapValue.fields || (n.mapValue = {
      fields: {}
    });
    for (let r = 0; r < e.length; ++r) {
      let s = n.mapValue.fields[e.get(r)];
      Li(s) && s.mapValue.fields || (s = {
        mapValue: {
          fields: {}
        }
      }, n.mapValue.fields[e.get(r)] = s), n = s;
    }
    return n.mapValue.fields;
  }
  /**
   * Modifies `fieldsMap` by adding, replacing or deleting the specified
   * entries.
   */
  applyChanges(e, n, r) {
    Wr(n, (s, i) => e[s] = i);
    for (const s of r) delete e[s];
  }
  clone() {
    return new tt(vr(this.value));
  }
}
class Bt {
  constructor(e, n, r, s, i, o, a) {
    this.key = e, this.documentType = n, this.version = r, this.readTime = s, this.createTime = i, this.data = o, this.documentState = a;
  }
  /**
   * Creates a document with no known version or data, but which can serve as
   * base document for mutations.
   */
  static newInvalidDocument(e) {
    return new Bt(
      e,
      0,
      /* version */
      Ee.min(),
      /* readTime */
      Ee.min(),
      /* createTime */
      Ee.min(),
      tt.empty(),
      0
      /* DocumentState.SYNCED */
    );
  }
  /**
   * Creates a new document that is known to exist with the given data at the
   * given version.
   */
  static newFoundDocument(e, n, r, s) {
    return new Bt(
      e,
      1,
      /* version */
      n,
      /* readTime */
      Ee.min(),
      /* createTime */
      r,
      s,
      0
      /* DocumentState.SYNCED */
    );
  }
  /** Creates a new document that is known to not exist at the given version. */
  static newNoDocument(e, n) {
    return new Bt(
      e,
      2,
      /* version */
      n,
      /* readTime */
      Ee.min(),
      /* createTime */
      Ee.min(),
      tt.empty(),
      0
      /* DocumentState.SYNCED */
    );
  }
  /**
   * Creates a new document that is known to exist at the given version but
   * whose data is not known (e.g. a document that was updated without a known
   * base document).
   */
  static newUnknownDocument(e, n) {
    return new Bt(
      e,
      3,
      /* version */
      n,
      /* readTime */
      Ee.min(),
      /* createTime */
      Ee.min(),
      tt.empty(),
      2
      /* DocumentState.HAS_COMMITTED_MUTATIONS */
    );
  }
  /**
   * Changes the document type to indicate that it exists and that its version
   * and data are known.
   */
  convertToFoundDocument(e, n) {
    return !this.createTime.isEqual(Ee.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = n, this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it doesn't exist at the given
   * version.
   */
  convertToNoDocument(e) {
    return this.version = e, this.documentType = 2, this.data = tt.empty(), this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it exists at a given version but
   * that its data is not known (e.g. a document that was updated without a known
   * base document).
   */
  convertToUnknownDocument(e) {
    return this.version = e, this.documentType = 3, this.data = tt.empty(), this.documentState = 2, this;
  }
  setHasCommittedMutations() {
    return this.documentState = 2, this;
  }
  setHasLocalMutations() {
    return this.documentState = 1, this.version = Ee.min(), this;
  }
  setReadTime(e) {
    return this.readTime = e, this;
  }
  get hasLocalMutations() {
    return this.documentState === 1;
  }
  get hasCommittedMutations() {
    return this.documentState === 2;
  }
  get hasPendingWrites() {
    return this.hasLocalMutations || this.hasCommittedMutations;
  }
  isValidDocument() {
    return this.documentType !== 0;
  }
  isFoundDocument() {
    return this.documentType === 1;
  }
  isNoDocument() {
    return this.documentType === 2;
  }
  isUnknownDocument() {
    return this.documentType === 3;
  }
  isEqual(e) {
    return e instanceof Bt && this.key.isEqual(e.key) && this.version.isEqual(e.version) && this.documentType === e.documentType && this.documentState === e.documentState && this.data.isEqual(e.data);
  }
  mutableCopy() {
    return new Bt(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState);
  }
  toString() {
    return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`;
  }
}
class N_ {
  /**
   * Initializes a Query with a path and optional additional query constraints.
   * Path must currently be empty if this is a collection group query.
   */
  constructor(e, n = null, r = [], s = [], i = null, o = "F", a = null, c = null) {
    this.path = e, this.collectionGroup = n, this.explicitOrderBy = r, this.filters = s, this.limit = i, this.limitType = o, this.startAt = a, this.endAt = c, this.Wt = null, // The corresponding `Target` of this `Query` instance, for use with
    // non-aggregate queries.
    this.Gt = null, // The corresponding `Target` of this `Query` instance, for use with
    // aggregate queries. Unlike targets for non-aggregate queries,
    // aggregate query targets do not contain normalized order-bys, they only
    // contain explicit order-bys.
    this.Jt = null, this.startAt, this.endAt;
  }
}
function gf(t, e) {
  if (t.useProto3Json) {
    if (isNaN(e)) return {
      doubleValue: "NaN"
    };
    if (e === 1 / 0) return {
      doubleValue: "Infinity"
    };
    if (e === -1 / 0) return {
      doubleValue: "-Infinity"
    };
  }
  return {
    doubleValue: Ms(e) ? "-0" : e
  };
}
function bs(t) {
  return {
    integerValue: "" + t
  };
}
function P_(t, e, n) {
  return (function(s) {
    return typeof s == "number" && Number.isInteger(s) && !Ms(s) && s <= Number.MAX_SAFE_INTEGER && s >= Number.MIN_SAFE_INTEGER;
  })(e) ? bs(e) : gf(t, e);
}
class ci {
  constructor() {
    this._ = void 0;
  }
}
class mf extends ci {
}
class R_ extends ci {
  constructor(e) {
    super(), this.elements = e;
  }
}
class C_ extends ci {
  constructor(e) {
    super(), this.elements = e;
  }
}
class ta extends ci {
  constructor(e, n) {
    super(), this.serializer = e, this.Ht = n;
  }
}
class k_ extends ta {
}
class D_ extends ta {
}
class O_ extends ta {
}
class V_ {
  constructor(e, n) {
    this.field = e, this.transform = n;
  }
}
class Kt {
  constructor(e, n) {
    this.updateTime = e, this.exists = n;
  }
  /** Creates a new empty Precondition. */
  static none() {
    return new Kt();
  }
  /** Creates a new Precondition with an exists flag. */
  static exists(e) {
    return new Kt(void 0, e);
  }
  /** Creates a new Precondition based on a version a document exists at. */
  static updateTime(e) {
    return new Kt(e);
  }
  /** Returns whether this Precondition is empty. */
  get isNone() {
    return this.updateTime === void 0 && this.exists === void 0;
  }
  isEqual(e) {
    return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime);
  }
}
class li {
}
class _f extends li {
  constructor(e, n, r, s = []) {
    super(), this.key = e, this.value = n, this.precondition = r, this.fieldTransforms = s, this.type = 0;
  }
  getFieldMask() {
    return null;
  }
}
class na extends li {
  constructor(e, n, r, s, i = []) {
    super(), this.key = e, this.data = n, this.fieldMask = r, this.precondition = s, this.fieldTransforms = i, this.type = 1;
  }
  getFieldMask() {
    return this.fieldMask;
  }
}
class yf extends li {
  constructor(e, n) {
    super(), this.key = e, this.precondition = n, this.type = 2, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
class bf extends li {
  constructor(e, n) {
    super(), this.key = e, this.precondition = n, this.type = 3, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
class M_ {
  constructor(e, n) {
    this.databaseId = e, this.useProto3Json = n;
  }
}
function vs(t, e) {
  return t.useProto3Json ? `${new Date(1e3 * e.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + e.nanoseconds).slice(-9)}Z` : {
    seconds: "" + e.seconds,
    nanos: e.nanoseconds
  };
}
function jc(t, e) {
  return t.useProto3Json ? e.toBase64() : e.toUint8Array();
}
function U_(t, e) {
  return vs(t, e.toTimestamp());
}
function Fi(t) {
  return Ye(!!t, 49232), Ee.fromTimestamp((function(n) {
    const r = Vr(n);
    return new me(r.seconds, r.nanos);
  })(t));
}
function vf(t, e) {
  return go(t, e).canonicalString();
}
function go(t, e) {
  const n = (function(s) {
    return new xe(["projects", s.projectId, "databases", s.database]);
  })(t).child("documents");
  return e === void 0 ? n : n.child(e);
}
function Ws(t, e) {
  return vf(t.databaseId, e.path);
}
function Hc(t, e) {
  const n = (function(s) {
    const i = xe.fromString(s);
    return Ye(wf(i), 10190, {
      key: i.toString()
    }), i;
  })(e);
  if (n.get(1) !== t.databaseId.projectId) throw new B(R.INVALID_ARGUMENT, "Tried to deserialize key from different project: " + n.get(1) + " vs " + t.databaseId.projectId);
  if (n.get(3) !== t.databaseId.database) throw new B(R.INVALID_ARGUMENT, "Tried to deserialize key from different database: " + n.get(3) + " vs " + t.databaseId.database);
  return new Je((function(s) {
    return Ye(s.length > 4 && s.get(4) === "documents", 29091, {
      key: s.toString()
    }), s.popFirst(5);
  })(n));
}
function Bc(t, e, n) {
  return {
    name: Ws(t, e),
    fields: n.value.mapValue.fields
  };
}
function L_(t, e) {
  return "found" in e ? (function(r, s) {
    Ye(!!s.found, 43571), s.found.name, s.found.updateTime;
    const i = Hc(r, s.found.name), o = Fi(s.found.updateTime), a = s.found.createTime ? Fi(s.found.createTime) : Ee.min(), c = new tt({
      mapValue: {
        fields: s.found.fields
      }
    });
    return Bt.newFoundDocument(i, o, a, c);
  })(t, e) : "missing" in e ? (function(r, s) {
    Ye(!!s.missing, 3894), Ye(!!s.readTime, 22933);
    const i = Hc(r, s.missing), o = Fi(s.readTime);
    return Bt.newNoDocument(i, o);
  })(t, e) : _e(7234, {
    result: e
  });
}
function F_(t, e) {
  let n;
  if (e instanceof _f) n = {
    update: Bc(t, e.key, e.value)
  };
  else if (e instanceof yf) n = {
    delete: Ws(t, e.key)
  };
  else if (e instanceof na) n = {
    update: Bc(t, e.key, e.data),
    updateMask: $_(e.fieldMask)
  };
  else {
    if (!(e instanceof bf)) return _e(16599, {
      Yt: e.type
    });
    n = {
      verify: Ws(t, e.key)
    };
  }
  return e.fieldTransforms.length > 0 && (n.updateTransforms = e.fieldTransforms.map((r) => (function(i, o) {
    const a = o.transform;
    if (a instanceof mf) return {
      fieldPath: o.field.canonicalString(),
      setToServerValue: "REQUEST_TIME"
    };
    if (a instanceof R_) return {
      fieldPath: o.field.canonicalString(),
      appendMissingElements: {
        values: a.elements
      }
    };
    if (a instanceof C_) return {
      fieldPath: o.field.canonicalString(),
      removeAllFromArray: {
        values: a.elements
      }
    };
    if (a instanceof k_) return {
      fieldPath: o.field.canonicalString(),
      increment: a.Ht
    };
    if (a instanceof D_) return {
      fieldPath: o.field.canonicalString(),
      minimum: a.Ht
    };
    if (a instanceof O_) return {
      fieldPath: o.field.canonicalString(),
      maximum: a.Ht
    };
    throw _e(20930, {
      transform: o.transform
    });
  })(0, r))), e.precondition.isNone || (n.currentDocument = (function(s, i) {
    return i.updateTime !== void 0 ? {
      updateTime: U_(s, i.updateTime)
    } : i.exists !== void 0 ? {
      exists: i.exists
    } : _e(27497);
  })(t, e.precondition)), n;
}
function $_(t) {
  const e = [];
  return t.fields.forEach((n) => e.push(n.canonicalString())), {
    fieldPaths: e
  };
}
function wf(t) {
  return t.length >= 4 && t.get(0) === "projects" && t.get(2) === "databases";
}
function If(t) {
  return !!t && typeof t._toProto == "function" && t._protoValueType === "ProtoValue";
}
function ra(t) {
  return new M_(
    t,
    /* useProto3Json= */
    !0
  );
}
class j_ {
}
class H_ extends j_ {
  constructor(e, n, r, s) {
    super(), this.authCredentials = e, this.appCheckCredentials = n, this.connection = r, this.serializer = s, this.Zt = !1;
  }
  er() {
    if (this.Zt) throw new B(R.FAILED_PRECONDITION, "The client has already been terminated.");
  }
  /** Invokes the provided RPC with auth and AppCheck tokens. */
  be(e, n, r, s) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([i, o]) => this.connection.be(e, go(n, r), s, i, o)).catch((i) => {
      throw i.name === "FirebaseError" ? (i.code === R.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), i) : new B(R.UNKNOWN, i.toString());
    });
  }
  /** Invokes the provided RPC with streamed results with auth and AppCheck tokens. */
  ve(e, n, r, s, i) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([o, a]) => this.connection.ve(e, go(n, r), s, o, a, i)).catch((o) => {
      throw o.name === "FirebaseError" ? (o.code === R.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), o) : new B(R.UNKNOWN, o.toString());
    });
  }
  terminate() {
    this.Zt = !0, this.connection.terminate();
  }
}
async function B_(t, e) {
  const n = nf(t), r = {
    writes: e.map((s) => F_(n.serializer, s))
  };
  await n.be("Commit", n.serializer.databaseId, xe.emptyPath(), r);
}
async function Ef(t, e) {
  const n = nf(t), r = {
    documents: e.map((a) => Ws(n.serializer, a))
  }, s = await n.ve("BatchGetDocuments", n.serializer.databaseId, xe.emptyPath(), r, e.length), i = /* @__PURE__ */ new Map();
  s.forEach((a) => {
    const c = L_(n.serializer, a);
    i.set(c.key.toString(), c);
  });
  const o = [];
  return e.forEach((a) => {
    const c = i.get(a.toString());
    Ye(!!c, 55234, {
      key: a
    }), o.push(c);
  }), o;
}
const Tf = "ComponentProvider", wr = /* @__PURE__ */ new Map();
function Sf(t) {
  if (t._terminated) throw new B(R.FAILED_PRECONDITION, "The client has already been terminated.");
  if (!wr.has(t)) {
    On(Tf, "Initializing Datastore");
    const e = (function(i) {
      return new y_(i);
    })((function(i, o, a, c, l) {
      return new i_(i, o, a, l.host, l.ssl, l.experimentalForceLongPolling, l.experimentalAutoDetectLongPolling, af(l.experimentalLongPollingOptions), l.useFetchStreams, l.isUsingEmulator, c, l._customHeaders, l.grpcFlowControlWindow);
    })(t._databaseId, t.app.options.appId || "", t._persistenceKey, t.app.options.apiKey, t._freezeSettings())), n = ra(t._databaseId), r = (function(i, o, a, c) {
      return new H_(i, o, a, c);
    })(t._authCredentials, t._appCheckCredentials, e, n);
    wr.set(t, r);
  }
  return wr.get(t);
}
const z_ = 1048576, Af = "firestore.googleapis.com", zc = !0;
class Wc {
  constructor(e) {
    if (e.host === void 0) {
      if (e.ssl !== void 0) throw new B(R.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set");
      this.host = Af, this.ssl = zc;
    } else this.host = e.host, this.ssl = e.ssl ?? zc;
    if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = {
      ...e._customHeaders
    }), e.cacheSizeBytes === void 0) this.cacheSizeBytes = 41943040;
    else {
      if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < z_) throw new B(R.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
      this.cacheSizeBytes = e.cacheSizeBytes;
    }
    if ((function(r, s, i, o) {
      if (s === !0 && o === !0) throw new B(R.INVALID_ARGUMENT, `${r} and ${i} cannot be used together.`);
    })("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = !1 : e.experimentalAutoDetectLongPolling === void 0 ? this.experimentalAutoDetectLongPolling = !0 : (
      // For backwards compatibility, coerce the value to boolean even though
      // the TypeScript compiler has narrowed the type to boolean already.
      // noinspection PointlessBooleanExpressionJS
      this.experimentalAutoDetectLongPolling = !!e.experimentalAutoDetectLongPolling
    ), this.experimentalLongPollingOptions = af(e.experimentalLongPollingOptions ?? {}), (function(r) {
      if (r.timeoutSeconds !== void 0) {
        if (isNaN(r.timeoutSeconds)) throw new B(R.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);
        if (r.timeoutSeconds < 5) throw new B(R.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);
        if (r.timeoutSeconds > 30) throw new B(R.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`);
      }
    })(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== void 0) {
      if (typeof e.grpcFlowControlWindow != "number" || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e.grpcFlowControlWindow)) throw new B(R.INVALID_ARGUMENT, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
      this.grpcFlowControlWindow = e.grpcFlowControlWindow;
    }
  }
  isEqual(e) {
    return this.host === e.host && this.ssl === e.ssl && this.credentials === e.credentials && this.cacheSizeBytes === e.cacheSizeBytes && this.experimentalForceLongPolling === e.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e.experimentalAutoDetectLongPolling && (function(r, s) {
      return r.timeoutSeconds === s.timeoutSeconds;
    })(this.experimentalLongPollingOptions, e.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e.ignoreUndefinedProperties && this.useFetchStreams === e.useFetchStreams && this.grpcFlowControlWindow === e.grpcFlowControlWindow && (function(r, s) {
      if (r === s) return !0;
      if (!r || !s) return !1;
      const i = Object.keys(r), o = Object.keys(s);
      if (i.length !== o.length) return !1;
      for (const a of i) if (r[a] !== s[a]) return !1;
      return !0;
    })(this._customHeaders, e._customHeaders);
  }
}
class ui {
  /** @hideconstructor */
  constructor(e, n, r, s) {
    this._authCredentials = e, this._appCheckCredentials = n, this._databaseId = r, this._app = s, /**
     * Whether it's a Firestore or Firestore Lite instance.
     */
    this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new Wc({}), this._settingsFrozen = !1, this._emulatorOptions = {}, // A task that is assigned when the terminate() is invoked and resolved when
    // all components have shut down. Otherwise, Firestore is not terminated,
    // which can mean either the FirestoreClient is in the process of starting,
    // or restarting.
    this._terminateTask = "notTerminated";
  }
  /**
   * The {@link @firebase/app#FirebaseApp} associated with this `Firestore` service
   * instance.
   */
  get app() {
    if (!this._app) throw new B(R.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return this._terminateTask !== "notTerminated";
  }
  _setSettings(e) {
    if (this._settingsFrozen) throw new B(R.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
    this._settings = new Wc(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = (function(r) {
      if (!r) return new Q0();
      switch (r.type) {
        case "firstParty":
          return new r_(r.sessionIndex || "0", r.iamToken || null, r.authTokenFactory || null);
        case "provider":
          return r.client;
        default:
          throw new B(R.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type");
      }
    })(e.credentials));
  }
  _getSettings() {
    return this._settings;
  }
  _getEmulatorOptions() {
    return this._emulatorOptions;
  }
  _freezeSettings() {
    return this._settingsFrozen = !0, this._settings;
  }
  _delete() {
    return this._terminateTask === "notTerminated" && (this._terminateTask = this._terminate()), this._terminateTask;
  }
  async _restart() {
    this._terminateTask === "notTerminated" ? await this._terminate() : this._terminateTask = "notTerminated";
  }
  /** Returns a JSON-serializable representation of this `Firestore` instance. */
  toJSON() {
    return {
      app: this._app,
      databaseId: this._databaseId,
      settings: this._settings
    };
  }
  /**
   * Terminates all components used by this client. Subclasses can override
   * this method to clean up their own dependencies, but must also call this
   * method.
   *
   * Only ever called once.
   */
  _terminate() {
    return (function(n) {
      const r = wr.get(n);
      r && (On(Tf, "Removing Datastore"), wr.delete(n), r.terminate());
    })(this), Promise.resolve();
  }
}
function W_(t, e) {
  const n = typeof t == "object" ? t : em(), r = typeof t == "string" ? t : "(default)", s = vu(n, "firestore/lite").getImmediate({
    identifier: r
  });
  if (!s._initialized) {
    const i = Up("firestore");
    i && K_(s, ...i);
  }
  return s;
}
function K_(t, e, n, r = {}) {
  t = Qo(t, ui);
  const s = ii(e), i = t._getSettings(), o = {
    ...i,
    emulatorOptions: t._getEmulatorOptions()
  }, a = `${e}:${n}`;
  s && eg(`https://${a}`), i.host !== Af && i.host !== a && ef("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");
  const c = {
    ...i,
    host: a,
    ssl: s,
    emulatorOptions: r
  };
  if (!Nr(c, o) && (t._setSettings(c), r.mockUserToken)) {
    let l, h;
    if (typeof r.mockUserToken == "string") l = r.mockUserToken, h = He.MOCK_USER;
    else {
      l = $p(r.mockUserToken, t._app?.options.projectId);
      const g = r.mockUserToken.sub || r.mockUserToken.user_id;
      if (!g) throw new B(R.INVALID_ARGUMENT, "mockUserToken must contain 'sub' or 'user_id' field!");
      h = new He(g);
    }
    t._authCredentials = new e_(new rf(l, h));
  }
}
class sa {
  // This is the lite version of the Query class in the main SDK.
  /** @hideconstructor protected */
  constructor(e, n, r) {
    this.converter = n, this._query = r, /** The type of this Firestore reference. */
    this.type = "query", this.firestore = e;
  }
  withConverter(e) {
    return new sa(this.firestore, e, this._query);
  }
}
class De {
  /** @hideconstructor */
  constructor(e, n, r) {
    this.converter = n, this._key = r, /** The type of this Firestore reference. */
    this.type = "document", this.firestore = e;
  }
  get _path() {
    return this._key.path;
  }
  /**
   * The document's identifier within its collection.
   */
  get id() {
    return this._key.path.lastSegment();
  }
  /**
   * A string representing the path of the referenced document (relative
   * to the root of the database).
   */
  get path() {
    return this._key.path.canonicalString();
  }
  /**
   * The collection this `DocumentReference` belongs to.
   */
  get parent() {
    return new Lr(this.firestore, this.converter, this._key.path.popLast());
  }
  withConverter(e) {
    return new De(this.firestore, e, this._key);
  }
  /**
   * Returns a JSON-serializable representation of this `DocumentReference` instance.
   *
   * @returns a JSON representation of this object.
   */
  toJSON() {
    return {
      type: De._jsonSchemaVersion,
      referencePath: this._key.toString()
    };
  }
  static fromJSON(e, n, r) {
    if (Kr(n, De._jsonSchema)) return new De(e, r || null, new Je(xe.fromString(n.referencePath)));
  }
}
De._jsonSchemaVersion = "firestore/documentReference/1.0", De._jsonSchema = {
  type: Xe("string", De._jsonSchemaVersion),
  referencePath: Xe("string")
};
class Lr extends sa {
  /** @hideconstructor */
  constructor(e, n, r) {
    super(e, n, (function(i) {
      return new N_(i);
    })(r)), this._path = r, /** The type of this Firestore reference. */
    this.type = "collection";
  }
  /** The collection's identifier. */
  get id() {
    return this._query.path.lastSegment();
  }
  /**
   * A string representing the path of the referenced collection (relative
   * to the root of the database).
   */
  get path() {
    return this._query.path.canonicalString();
  }
  /**
   * A reference to the containing `DocumentReference` if this is a
   * subcollection. If this isn't a subcollection, the reference is null.
   */
  get parent() {
    const e = this._path.popLast();
    return e.isEmpty() ? null : new De(
      this.firestore,
      /* converter= */
      null,
      new Je(e)
    );
  }
  withConverter(e) {
    return new Lr(this.firestore, e, this._path);
  }
}
function xf(t, e, ...n) {
  if (t = Be(t), // We allow omission of 'pathString' but explicitly prohibit passing in both
  // 'undefined' and 'null'.
  arguments.length === 1 && (e = c_.newId()), h_("doc", "path", e), t instanceof ui) {
    const r = xe.fromString(e, ...n);
    return Cc(r), new De(
      t,
      /* converter= */
      null,
      new Je(r)
    );
  }
  {
    if (!(t instanceof De || t instanceof Lr)) throw new B(R.INVALID_ARGUMENT, "Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const r = t._path.child(xe.fromString(e, ...n));
    return Cc(r), new De(t.firestore, t instanceof Lr ? t.converter : null, new Je(r));
  }
}
class Ge {
  /** @hideconstructor */
  constructor(e, n = 0) {
    if (this.subtype = n, !Number.isInteger(n) || n < 0 || n > 255) throw new B(R.INVALID_ARGUMENT, "The subtype for Bytes must be a value in the inclusive [0, 255] range.");
    this._byteString = e;
  }
  /**
   * Creates a new `Bytes` object from the given Base64 string, converting it to
   * bytes.
   *
   * @param base64 - The Base64 string used to create the `Bytes` object.
   * @param subtype - Optional subtype value.
   */
  static fromBase64String(e, n = 0) {
    try {
      return new Ge(it.fromBase64String(e), n);
    } catch (r) {
      throw new B(R.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + r);
    }
  }
  /**
   * Creates a new `Bytes` object from the given Uint8Array.
   *
   * @param array - The Uint8Array used to create the `Bytes` object.
   * @param subtype - Optional subtype value.
   */
  static fromUint8Array(e, n = 0) {
    return new Ge(it.fromUint8Array(e), n);
  }
  /**
   * Returns the underlying bytes as a Base64-encoded string.
   *
   * @returns The Base64-encoded string created from the `Bytes` object.
   */
  toBase64() {
    return this._byteString.toBase64();
  }
  /**
   * Returns the underlying bytes in a new `Uint8Array`.
   *
   * @returns The Uint8Array created from the `Bytes` object.
   */
  toUint8Array() {
    return this._byteString.toUint8Array();
  }
  /**
   * Returns the underlying bytes as a `Uint8Array`.
   *
   * @returns The Uint8Array created from the `Bytes` object.
   */
  get data() {
    return this.toUint8Array();
  }
  /**
   * Returns a string representation of the `Bytes` object.
   *
   * @returns A string representation of the `Bytes` object.
   */
  toString() {
    return "Bytes(base64: " + this.toBase64() + ", subtype: " + this.subtype + ")";
  }
  /**
   * Returns true if this `Bytes` object is equal to the provided one.
   *
   * @param other - The `Bytes` object to compare against.
   * @returns true if this `Bytes` object is equal to the provided one.
   */
  isEqual(e) {
    return this.subtype === e.subtype && this._byteString.isEqual(e._byteString);
  }
  /**
   * Returns a JSON-serializable representation of this `Bytes` instance.
   *
   * @returns a JSON representation of this object.
   */
  toJSON() {
    const e = {
      type: Ge._jsonSchemaVersion,
      bytes: this.toBase64()
    };
    return this.subtype !== 0 && (e.subtype = this.subtype), e;
  }
  /**
   * Builds a `Bytes` instance from a JSON object created by {@link Bytes.toJSON}.
   *
   * @param json - a JSON object represention of a `Bytes` instance
   * @returns an instance of {@link Bytes} if the JSON object could be parsed. Throws a
   * {@link FirestoreError} if an error occurs.
   */
  static fromJSON(e) {
    if (Kr(e, Ge._jsonSchema)) {
      const n = e.subtype ?? 0;
      return Ge.fromBase64String(e.bytes, n);
    }
  }
}
Ge._jsonSchemaVersion = "firestore/bytes/1.0", Ge._jsonSchema = {
  type: Xe("string", Ge._jsonSchemaVersion),
  bytes: Xe("string"),
  subtype: {
    ...Xe("number"),
    optional: !0
  }
};
class ia {
  /**
   * Creates a `FieldPath` from the provided field names. If more than one field
   * name is provided, the path will point to a nested field in a document.
   *
   * @param fieldNames - A list of field names.
   */
  constructor(...e) {
    for (let n = 0; n < e.length; ++n) if (e[n].length === 0) throw new B(R.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty.");
    this._internalPath = new Dr(e);
  }
  /**
   * Returns true if this `FieldPath` is equal to the provided one.
   *
   * @param other - The `FieldPath` to compare against.
   * @returns true if this `FieldPath` is equal to the provided one.
   */
  isEqual(e) {
    return this._internalPath.isEqual(e._internalPath);
  }
}
class oa {
  constructor(e) {
    this.value = e;
  }
  /**
   * Returns true if this `BsonObjectId` is equal to the provided one.
   *
   * @param other - The `BsonObjectId` to compare against.
   * @return 'true' if this `BsonObjectId` is equal to the provided one.
   */
  isEqual(e) {
    return this.value === e.value;
  }
}
class aa {
  constructor(e, n) {
    if (this.seconds = e, this.increment = n, !Number.isInteger(e) || e < 0 || e > 4294967295) throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");
    if (!Number.isInteger(n) || n < 0 || n > 4294967295) throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).");
  }
  /**
   * Returns true if this `BsonTimestamp` is equal to the provided one.
   *
   * @param other -  The `BsonTimestamp` to compare against.
   * @return 'true' if this `BsonTimestamp` is equal to the provided one.
   */
  isEqual(e) {
    return this.seconds === e.seconds && this.increment === e.increment;
  }
}
class ca {
  constructor(e) {
    this.stringValue = e, this.value = F.fromString(e);
  }
  /**
   * Returns true if this `Decimal128Value` is equal to the provided one.
   *
   * @param other - The `Decimal128Value` to compare against.
   * @return 'true' if this `Decimal128Value` is equal to the provided one.
   */
  isEqual(e) {
    return !(!this.value.Pt() || !e.value.Pt()) || this.value.compareTo(e.value) === 0;
  }
  /**
   * Returns a JSON-serializable representation of this `Decimal128Value` instance.
   *
   * @returns a JSON representation of this object.
   */
  toJSON() {
    return {
      rr: {
        stringValue: this.stringValue
      }
    };
  }
}
class fi {
  /**
   * @param _methodName - The public API endpoint that returns this class.
   * @hideconstructor
   */
  constructor(e) {
    this._methodName = e;
  }
}
class Nt {
  /**
   * Creates a new immutable `GeoPoint` object with the provided latitude and
   * longitude values.
   * @param latitude - The latitude as number between -90 and 90.
   * @param longitude - The longitude as number between -180 and 180.
   */
  constructor(e, n) {
    if (!isFinite(e) || e < -90 || e > 90) throw new B(R.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e);
    if (!isFinite(n) || n < -180 || n > 180) throw new B(R.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + n);
    this._lat = e, this._long = n;
  }
  /**
   * The latitude of this `GeoPoint` instance.
   */
  get latitude() {
    return this._lat;
  }
  /**
   * The longitude of this `GeoPoint` instance.
   */
  get longitude() {
    return this._long;
  }
  /**
   * Returns true if this `GeoPoint` is equal to the provided one.
   *
   * @param other - The `GeoPoint` to compare against.
   * @returns true if this `GeoPoint` is equal to the provided one.
   */
  isEqual(e) {
    return this._lat === e._lat && this._long === e._long;
  }
  /**
   * Actually private to JS consumers of our API, so this function is prefixed
   * with an underscore.
   */
  _compareTo(e) {
    return Vt(this._lat, e._lat) || Vt(this._long, e._long);
  }
  /**
   * Returns a JSON-serializable representation of this `GeoPoint` instance.
   *
   * @returns a JSON representation of this object.
   */
  toJSON() {
    return {
      latitude: this._lat,
      longitude: this._long,
      type: Nt._jsonSchemaVersion
    };
  }
  /**
   * Builds a `GeoPoint` instance from a JSON object created by {@link GeoPoint.toJSON}.
   *
   * @param json - a JSON object represention of a `GeoPoint` instance
   * @returns an instance of {@link GeoPoint} if the JSON object could be parsed. Throws a
   * {@link FirestoreError} if an error occurs.
   */
  static fromJSON(e) {
    if (Kr(e, Nt._jsonSchema)) return new Nt(e.latitude, e.longitude);
  }
}
Nt._jsonSchemaVersion = "firestore/geoPoint/1.0", Nt._jsonSchema = {
  type: Xe("string", Nt._jsonSchemaVersion),
  latitude: Xe("number"),
  longitude: Xe("number")
};
class la {
  constructor(e) {
    this.value = e;
  }
  /**
   * Returns true if this `Int32Value` is equal to the provided one.
   *
   * @param other - The `Int32Value` to compare against.
   * @return 'true' if this `Int32Value` is equal to the provided one.
   */
  isEqual(e) {
    return this.value === e.value;
  }
}
class Yt {
  constructor() {
    this.type = "MaxKey";
  }
  static instance() {
    return Yt.MAX_KEY_VALUE_INSTANCE || (Yt.MAX_KEY_VALUE_INSTANCE = new Yt()), Yt.MAX_KEY_VALUE_INSTANCE;
  }
}
Yt.MAX_KEY_VALUE_INSTANCE = null;
class Xt {
  constructor() {
    this.type = "MinKey";
  }
  static instance() {
    return Xt.MIN_KEY_VALUE_INSTANCE || (Xt.MIN_KEY_VALUE_INSTANCE = new Xt()), Xt.MIN_KEY_VALUE_INSTANCE;
  }
}
Xt.MIN_KEY_VALUE_INSTANCE = null;
class ua {
  constructor(e, n) {
    this.pattern = e, this.options = n;
  }
  /**
   * Returns true if this `RegexValue` is equal to the provided one.
   *
   * @param other - The `RegexValue` to compare against.
   * @return 'true' if this `RegexValue` is equal to the provided one.
   */
  isEqual(e) {
    return this.pattern === e.pattern && this.options === e.options;
  }
}
class ht {
  /**
   * @private
   * @internal
   */
  constructor(e) {
    this._values = (e || []).map((n) => n);
  }
  /**
   * Returns a copy of the raw number array form of the vector.
   */
  toArray() {
    return this._values.map((e) => e);
  }
  /**
   * Returns `true` if the two `VectorValue` values have the same raw number arrays, returns `false` otherwise.
   */
  isEqual(e) {
    return (function(r, s) {
      if (r.length !== s.length) return !1;
      for (let i = 0; i < r.length; ++i) if (r[i] !== s[i]) return !1;
      return !0;
    })(this._values, e._values);
  }
  /**
   * Returns a JSON-serializable representation of this `VectorValue` instance.
   *
   * @returns a JSON representation of this object.
   */
  toJSON() {
    return {
      type: ht._jsonSchemaVersion,
      vectorValues: this._values
    };
  }
  /**
   * Builds a `VectorValue` instance from a JSON object created by {@link VectorValue.toJSON}.
   *
   * @param json - a JSON object represention of a `VectorValue` instance.
   * @returns an instance of {@link VectorValue} if the JSON object could be parsed. Throws a
   * {@link FirestoreError} if an error occurs.
   */
  static fromJSON(e) {
    if (Kr(e, ht._jsonSchema)) {
      if (Array.isArray(e.vectorValues) && e.vectorValues.every((n) => typeof n == "number")) return new ht(e.vectorValues);
      throw new B(R.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array");
    }
  }
}
ht._jsonSchemaVersion = "firestore/vectorValue/1.0", ht._jsonSchema = {
  type: Xe("string", ht._jsonSchemaVersion),
  vectorValues: Xe("object")
};
const G_ = /^__.*__$/;
class q_ {
  constructor(e, n, r) {
    this.data = e, this.fieldMask = n, this.fieldTransforms = r;
  }
  toMutation(e, n) {
    return this.fieldMask !== null ? new na(e, this.data, this.fieldMask, n, this.fieldTransforms) : new _f(e, this.data, n, this.fieldTransforms);
  }
}
class Nf {
  constructor(e, n, r) {
    this.data = e, this.fieldMask = n, this.fieldTransforms = r;
  }
  toMutation(e, n) {
    return new na(e, this.data, this.fieldMask, n, this.fieldTransforms);
  }
}
function Pf(t) {
  switch (t) {
    case 0:
    // fall through
    case 2:
    // fall through
    case 1:
      return !0;
    case 3:
    case 4:
      return !1;
    default:
      throw _e(40011, {
        dataSource: t
      });
  }
}
class fa {
  /**
   * Initializes a ParseContext with the given source and path.
   *
   * @param settings - The settings for the parser.
   * @param databaseId - The database ID of the Firestore instance.
   * @param serializer - The serializer to use to generate the Value proto.
   * @param ignoreUndefinedProperties - Whether to ignore undefined properties
   * rather than throw.
   * @param fieldTransforms - A mutable list of field transforms encountered
   * while parsing the data.
   * @param fieldMask - A mutable list of field paths encountered while parsing
   * the data.
   *
   * TODO(b/34871131): We don't support array paths right now, so path can be
   * null to indicate the context represents any location within an array (in
   * which case certain features will not work and errors will be somewhat
   * compromised).
   */
  constructor(e, n, r, s, i, o) {
    this.settings = e, this.databaseId = n, this.serializer = r, this.ignoreUndefinedProperties = s, // Minor hack: If fieldTransforms is undefined, we assume this is an
    // external call and we need to validate the entire path.
    i === void 0 && this.validatePath(), this.fieldTransforms = i || [], this.fieldMask = o || [];
  }
  get path() {
    return this.settings.path;
  }
  get dataSource() {
    return this.settings.dataSource;
  }
  /** Returns a new context with the specified settings overwritten. */
  contextWith(e) {
    return new fa({
      ...this.settings,
      ...e
    }, this.databaseId, this.serializer, this.ignoreUndefinedProperties, this.fieldTransforms, this.fieldMask);
  }
  childContextForField(e) {
    const n = this.path?.child(e), r = this.contextWith({
      path: n,
      arrayElement: !1
    });
    return r.validatePathSegment(e), r;
  }
  childContextForFieldPath(e) {
    const n = this.path?.child(e), r = this.contextWith({
      path: n,
      arrayElement: !1
    });
    return r.validatePath(), r;
  }
  childContextForArray(e) {
    return this.contextWith({
      path: void 0,
      arrayElement: !0
    });
  }
  createError(e) {
    return Gs(e, this.settings.methodName, this.settings.hasConverter || !1, this.path, this.settings.targetDoc);
  }
  /** Returns 'true' if 'fieldPath' was traversed when creating this context. */
  contains(e) {
    return this.fieldMask.find((n) => e.isPrefixOf(n)) !== void 0 || this.fieldTransforms.find((n) => e.isPrefixOf(n.field)) !== void 0;
  }
  validatePath() {
    if (this.path) for (let e = 0; e < this.path.length; e++) this.validatePathSegment(this.path.get(e));
  }
  validatePathSegment(e) {
    if (e.length === 0) throw this.createError("Document fields must not be empty");
    if (Pf(this.dataSource) && G_.test(e)) throw this.createError('Document fields cannot begin and end with "__"');
  }
}
class J_ {
  constructor(e, n, r) {
    this.databaseId = e, this.ignoreUndefinedProperties = n, this.serializer = r || ra(e);
  }
  /** Creates a new top-level parse context. */
  createContext(e, n, r, s = !1) {
    return new fa({
      dataSource: e,
      methodName: n,
      targetDoc: r,
      path: Dr.emptyPath(),
      arrayElement: !1,
      hasConverter: s
    }, this.databaseId, this.serializer, this.ignoreUndefinedProperties);
  }
}
function Y_(t) {
  const e = t._freezeSettings(), n = ra(t._databaseId);
  return new J_(t._databaseId, !!e.ignoreUndefinedProperties, n);
}
function X_(t, e, n, r, s, i = {}) {
  const o = t.createContext(i.merge || i.mergeFields ? 2 : 0, e, n, s);
  da("Data must be an object, but it was:", o, r);
  const a = Rf(r, o);
  let c, l;
  if (i.merge) c = new Vn(o.fieldMask), l = o.fieldTransforms;
  else if (i.mergeFields) {
    const h = [];
    for (const g of i.mergeFields) {
      const w = Ks(e, g, n);
      if (!o.contains(w)) throw new B(R.INVALID_ARGUMENT, `Field '${w}' is specified in your field mask but missing from your input data.`);
      Of(h, w) || h.push(w);
    }
    c = new Vn(h), l = o.fieldTransforms.filter((g) => c.covers(g.field));
  } else c = null, l = o.fieldTransforms;
  return new q_(new tt(a), c, l);
}
class hi extends fi {
  _toFieldTransform(e) {
    if (e.dataSource !== 2) throw e.dataSource === 1 ? e.createError(`${this._methodName}() can only appear at the top level of your update data`) : e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);
    return e.fieldMask.push(e.path), null;
  }
  isEqual(e) {
    return e instanceof hi;
  }
}
class ha extends fi {
  _toFieldTransform(e) {
    return new V_(e.path, new mf());
  }
  isEqual(e) {
    return e instanceof ha;
  }
}
function Z_(t, e, n, r) {
  const s = t.createContext(1, e, n);
  da("Data must be an object, but it was:", s, r);
  const i = [], o = tt.empty();
  Wr(r, (c, l) => {
    const h = Df(e, c, n);
    l = Be(l);
    const g = s.childContextForFieldPath(h);
    if (l instanceof hi)
      i.push(h);
    else {
      const w = di(l, g);
      w != null && (i.push(h), o.set(h, w));
    }
  });
  const a = new Vn(i);
  return new Nf(o, a, s.fieldTransforms);
}
function Q_(t, e, n, r, s, i) {
  const o = t.createContext(1, e, n), a = [Ks(e, r, n)], c = [s];
  if (i.length % 2 != 0) throw new B(R.INVALID_ARGUMENT, `Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);
  for (let w = 0; w < i.length; w += 2) a.push(Ks(e, i[w])), c.push(i[w + 1]);
  const l = [], h = tt.empty();
  for (let w = a.length - 1; w >= 0; --w) if (!Of(l, a[w])) {
    const x = a[w];
    let I = c[w];
    I = Be(I);
    const T = o.childContextForFieldPath(x);
    if (I instanceof hi)
      l.push(x);
    else {
      const D = di(I, T);
      D != null && (l.push(x), h.set(x, D));
    }
  }
  const g = new Vn(l);
  return new Nf(h, g, o.fieldTransforms);
}
function di(t, e, n) {
  if (kf(
    // Unwrap the API type from the Compat SDK. This will return the API type
    // from firestore-exp.
    t = Be(t)
  )) return da("Unsupported field value:", e, t), Rf(t, e);
  if (t instanceof fi)
    return (function(s, i) {
      if (!Pf(i.dataSource)) throw i.createError(`${s._methodName}() can only be used with update() and set()`);
      if (!i.path) throw i.createError(`${s._methodName}() is not currently supported inside arrays`);
      const o = s._toFieldTransform(i);
      o && i.fieldTransforms.push(o);
    })(t, e), null;
  if (t === void 0 && e.ignoreUndefinedProperties)
    return null;
  if (
    // If context.path is null we are inside an array and we don't support
    // field mask paths more granular than the top-level array.
    e.path && e.fieldMask.push(e.path), t instanceof Array
  ) {
    if (e.settings.arrayElement && e.dataSource !== 4) throw e.createError("Nested arrays are not supported");
    return (function(s, i) {
      const o = [];
      let a = 0;
      for (const c of s) {
        let l = di(c, i.childContextForArray(a));
        l == null && // Just include nulls in the array for fields being replaced with a
        // sentinel.
        (l = {
          nullValue: "NULL_VALUE"
        }), o.push(l), a++;
      }
      return {
        arrayValue: {
          values: o
        }
      };
    })(t, e);
  }
  return (function(s, i, o) {
    if ((s = Be(s)) === null) return {
      nullValue: "NULL_VALUE"
    };
    if (typeof s == "number") return P_(i.serializer, s);
    if (typeof s == "boolean") return {
      booleanValue: s
    };
    if (typeof s == "string") return {
      stringValue: s
    };
    if (s instanceof Date) {
      const a = me.fromDate(s);
      return {
        timestampValue: vs(i.serializer, a)
      };
    }
    if (s instanceof me) {
      const a = new me(s.seconds, 1e3 * Math.floor(s.nanoseconds / 1e3));
      return {
        timestampValue: vs(i.serializer, a)
      };
    }
    if (Cf(s)) {
      const a = me.fromInstant(s), c = new me(a.seconds, 1e3 * Math.floor(a.nanoseconds / 1e3));
      return {
        timestampValue: vs(i.serializer, c)
      };
    }
    if (s instanceof Nt) return {
      geoPointValue: {
        latitude: s.latitude,
        longitude: s.longitude
      }
    };
    if (s instanceof Ge) return s.subtype === 0 ? {
      bytesValue: jc(i.serializer, s._byteString)
    } : (
      /**
      * Parses Bytes with a non-zero subtype.
      */
      (function(c, l) {
        const h = l.toUint8Array(), g = new Uint8Array(h.length + 1);
        return g[0] = l.subtype, // Concatenate the rest of the data starting at index 1.
        g.set(
          h,
          /* offset */
          1
        ), {
          mapValue: {
            fields: {
              [ai]: {
                bytesValue: jc(c, it.fromUint8Array(g))
              }
            }
          }
        };
      })(i.serializer, s)
    );
    if (s instanceof De) {
      const a = i.databaseId, c = s.firestore._databaseId;
      if (!c.isEqual(a)) throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${a.projectId}/${a.database}`);
      return {
        referenceValue: vf(s.firestore._databaseId || i.databaseId, s._key.path)
      };
    }
    if (s instanceof ht)
      return (function(c, l) {
        const h = c instanceof ht ? c.toArray() : c;
        return {
          mapValue: {
            fields: {
              [lf]: {
                stringValue: uf
              },
              [ff]: {
                arrayValue: {
                  values: h.map((w) => {
                    if (typeof w != "number") throw l.createError("VectorValues must only contain numeric values.");
                    return gf(l.serializer, w);
                  })
                }
              }
            }
          }
        };
      })(s, i);
    if (s instanceof ua) return (function(c) {
      return {
        mapValue: {
          fields: {
            [un]: {
              mapValue: {
                fields: {
                  [Ls]: {
                    stringValue: c.pattern
                  },
                  [Fs]: {
                    stringValue: c.options
                  }
                }
              }
            }
          }
        }
      };
    })(s);
    if (s instanceof oa) return (function(c) {
      return {
        mapValue: {
          fields: {
            [Mr]: {
              stringValue: c.value
            }
          }
        }
      };
    })(s);
    if (s instanceof la) return (function(c) {
      return {
        mapValue: {
          fields: {
            [Gr]: bs(c.value)
          }
        }
      };
    })(s);
    if (s instanceof ca) return (function(c) {
      return {
        mapValue: {
          fields: {
            [Xn]: {
              stringValue: c.stringValue
            }
          }
        }
      };
    })(s);
    if (s instanceof aa) return (function(c) {
      return {
        mapValue: {
          fields: {
            [Tn]: {
              mapValue: {
                fields: {
                  [$s]: bs(c.seconds),
                  [js]: bs(c.increment)
                }
              }
            }
          }
        }
      };
    })(s);
    if (s instanceof Xt) return (function() {
      return {
        mapValue: {
          fields: {
            [hf]: {
              nullValue: "NULL_VALUE"
            }
          }
        }
      };
    })();
    if (s instanceof Yt) return (function() {
      return {
        mapValue: {
          fields: {
            [ea]: {
              nullValue: "NULL_VALUE"
            }
          }
        }
      };
    })();
    if (If(s)) return s._toProto(i.serializer);
    throw i.createError(`Unsupported field value: ${Zo(s)}`);
  })(t, e);
}
function Rf(t, e) {
  const n = {};
  return (function(s) {
    for (const i in s) if (Object.prototype.hasOwnProperty.call(s, i)) return !1;
    return !0;
  })(t) ? (
    // If we encounter an empty object, we explicitly add it to the update
    // mask to ensure that the server creates a map entry.
    e.path && e.path.length > 0 && e.fieldMask.push(e.path)
  ) : Wr(t, (r, s) => {
    const i = di(s, e.childContextForField(r));
    i != null && (n[r] = i);
  }), {
    mapValue: {
      fields: n
    }
  };
}
function Cf(t) {
  if (typeof t != "object" || t === null) return !1;
  if (typeof Temporal < "u" && typeof Temporal.Instant == "function" && t instanceof Temporal.Instant)
    return !0;
  const e = t;
  return e[Symbol.toStringTag] === "Temporal.Instant" && typeof e.vt == "bigint";
}
function kf(t) {
  return !(typeof t != "object" || t === null || t instanceof Array || t instanceof Date || t instanceof me || t instanceof Nt || t instanceof Ge || t instanceof De || t instanceof fi || t instanceof ht || t instanceof Xt || t instanceof Yt || t instanceof la || t instanceof ca || t instanceof ua || t instanceof oa || t instanceof aa || Cf(t) || If(t));
}
function da(t, e, n) {
  if (!kf(n) || !of(n)) {
    const r = Zo(n);
    throw r === "an object" ? e.createError(t + " a custom object") : e.createError(t + " " + r);
  }
}
function Ks(t, e, n) {
  if (
    // If required, replace the FieldPath Compat class with the firestore-exp
    // FieldPath.
    (e = Be(e)) instanceof ia
  ) return e._internalPath;
  if (typeof e == "string") return Df(t, e);
  throw Gs(
    "Field path arguments must be of type string or ",
    t,
    /* hasConverter= */
    !1,
    /* path= */
    void 0,
    n
  );
}
const ey = new RegExp("[~\\*/\\[\\]]");
function Df(t, e, n) {
  if (e.search(ey) >= 0) throw Gs(
    `Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,
    t,
    /* hasConverter= */
    !1,
    /* path= */
    void 0,
    n
  );
  try {
    return new ia(...e.split("."))._internalPath;
  } catch {
    throw Gs(
      `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,
      t,
      /* hasConverter= */
      !1,
      /* path= */
      void 0,
      n
    );
  }
}
function Gs(t, e, n, r, s) {
  const i = r && !r.isEmpty(), o = s !== void 0;
  let a = `Function ${e}() called with invalid data`;
  n && (a += " (via `toFirestore()`)"), a += ". ";
  let c = "";
  return (i || o) && (c += " (found", i && (c += ` in field ${r}`), o && (c += ` in document ${s}`), c += ")"), new B(R.INVALID_ARGUMENT, a + t + c);
}
function Of(t, e) {
  return t.some((n) => n.isEqual(e));
}
class qs {
  // Note: This class is stripped down version of the DocumentSnapshot in
  // the legacy SDK. The changes are:
  // - No support for SnapshotMetadata.
  // - No support for SnapshotOptions.
  /** @hideconstructor protected */
  constructor(e, n, r, s, i) {
    this._firestore = e, this._userDataWriter = n, this._key = r, this._document = s, this._converter = i;
  }
  /** Property of the `DocumentSnapshot` that provides the document's ID. */
  get id() {
    return this._key.path.lastSegment();
  }
  /**
   * The `DocumentReference` for the document included in the `DocumentSnapshot`.
   */
  get ref() {
    return new De(this._firestore, this._converter, this._key);
  }
  /**
   * Signals whether or not the document at the snapshot's location exists.
   *
   * @returns true if the document exists.
   */
  exists() {
    return this._document !== null;
  }
  /**
   * Retrieves all fields in the document as an `Object`. Returns `undefined` if
   * the document doesn't exist.
   *
   * @returns An `Object` containing all fields in the document or `undefined`
   * if the document doesn't exist.
   */
  data() {
    if (this._document) {
      if (this._converter) {
        const e = new ty(
          this._firestore,
          this._userDataWriter,
          this._key,
          this._document,
          /* converter= */
          null
        );
        return this._converter.fromFirestore(e);
      }
      return this._userDataWriter.convertValue(this._document.data.value);
    }
  }
  /**
   * @internal
   * @private
   *
   * Retrieves all fields in the document as a proto Value. Returns `undefined` if
   * the document doesn't exist.
   *
   * @returns An `Object` containing all fields in the document or `undefined`
   * if the document doesn't exist.
   */
  _fieldsProto() {
    return this._document?.data.clone().value.mapValue.fields ?? void 0;
  }
  /**
   * Retrieves the field specified by `fieldPath`. Returns `undefined` if the
   * document or field doesn't exist.
   *
   * @param fieldPath - The path (for example 'foo' or 'foo.bar') to a specific
   * field.
   * @returns The data at the specified field location or undefined if no such
   * field exists in the document.
   */
  // We are using `any` here to avoid an explicit cast by our users.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  get(e) {
    if (this._document) {
      const n = this._document.data.field(Ks("DocumentSnapshot.get", e));
      if (n !== null) return this._userDataWriter.convertValue(n);
    }
  }
}
class ty extends qs {
  /**
   * Retrieves all fields in the document as an `Object`.
   *
   * @override
   * @returns An `Object` containing all fields in the document.
   */
  data() {
    return super.data();
  }
}
class ny {
  convertValue(e, n = "none") {
    switch (ho(e)) {
      case 0:
        return null;
      case 2:
        return e.booleanValue;
      case 3:
        if ("mapValue" in e) {
          if (Hs(e)) return this.convertToInt32Value(e.mapValue);
          if (Zn(e)) return this.convertToDecimal128Value(e.mapValue);
        }
        return Ke(e.integerValue || e.doubleValue);
      case 4:
        return this.convertTimestamp(e.timestampValue);
      case 6:
        return this.convertServerTimestamp(e, n);
      case 7:
        return e.stringValue;
      case 8:
        return "bytesValue" in e ? this.convertBytes(Us(e.bytesValue)) : this.convertToBytesWithSubtype(e.mapValue);
      case 9:
        return this.convertReference(e.referenceValue);
      case 11:
        return this.convertGeoPoint(e.geoPointValue);
      case 13:
        return this.convertArray(e.arrayValue, n);
      case 15:
        return this.convertObject(e.mapValue, n);
      case 14:
        return this.convertVectorValue(e.mapValue);
      case 12:
        return this.convertToRegexValue(e.mapValue);
      case 10:
        return this.convertToBsonObjectId(e.mapValue);
      case 5:
        return this.convertToBsonTimestamp(e.mapValue);
      case 16:
        return Yt.instance();
      case 1:
        return Xt.instance();
      default:
        throw _e(62114, {
          value: e
        });
    }
  }
  convertObject(e, n) {
    return this.convertObjectMap(e.fields, n);
  }
  /**
   * @internal
   */
  convertObjectMap(e, n = "none") {
    const r = {};
    return Wr(e, (s, i) => {
      r[s] = this.convertValue(i, n);
    }), r;
  }
  /**
   * @internal
   */
  convertVectorValue(e) {
    const n = e.fields?.[ff].arrayValue?.values?.map((r) => Ke(r.doubleValue));
    return new ht(n);
  }
  convertToBsonObjectId(e) {
    const n = e.fields?.[Mr]?.stringValue ?? "";
    return new oa(n);
  }
  convertToBytesWithSubtype(e) {
    const n = e.fields?.[ai], r = n?.bytesValue;
    if (!r) throw new Error("Received incorrect bytesValue for Bytes with subtype");
    const s = Us(r).toUint8Array();
    if (s.length === 0) throw new Error("Received empty bytesValue for Bytes with subtype");
    const i = s[0], o = s.slice(1);
    return new Ge(it.fromUint8Array(o), i);
  }
  convertToBsonTimestamp(e) {
    const n = e.fields?.[Tn], r = Number(n?.mapValue?.fields?.[$s]?.integerValue), s = Number(n?.mapValue?.fields?.[js]?.integerValue);
    return new aa(r, s);
  }
  convertToRegexValue(e) {
    const n = e.fields?.[un]?.mapValue?.fields?.[Ls]?.stringValue ?? "", r = e.fields?.[un]?.mapValue?.fields?.[Fs]?.stringValue ?? "";
    return new ua(n, r);
  }
  convertToInt32Value(e) {
    const n = Number(e.fields?.[Gr]?.integerValue);
    return new la(n);
  }
  convertToDecimal128Value(e) {
    const n = e.fields?.[Xn]?.stringValue ?? "";
    return new ca(n);
  }
  convertGeoPoint(e) {
    return new Nt(Ke(e.latitude), Ke(e.longitude));
  }
  convertArray(e, n) {
    return (e.values || []).map((r) => this.convertValue(r, n));
  }
  convertServerTimestamp(e, n) {
    switch (n) {
      case "previous":
        const r = cf(e);
        return r == null ? null : this.convertValue(r, n);
      case "estimate":
        return this.convertTimestamp(fo(e));
      default:
        return null;
    }
  }
  convertTimestamp(e) {
    const n = Vr(e);
    return new me(n.seconds, n.nanos);
  }
  convertDocumentKey(e, n) {
    const r = xe.fromString(e);
    Ye(wf(r), 9688, {
      name: e
    });
    const s = new kr(r.get(1), r.get(3)), i = new Je(r.popFirst(5));
    return s.isEqual(n) || // TODO(b/64130202): Somehow support foreign references.
    oi(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`), i;
  }
}
function ry(t, e, n) {
  let r;
  return r = t ? n && (n.merge || n.mergeFields) ? t.toFirestore(e, n) : t.toFirestore(e) : e, r;
}
class Vf extends ny {
  constructor(e) {
    super(), this.firestore = e;
  }
  convertBytes(e) {
    return new Ge(e);
  }
  convertReference(e) {
    const n = this.convertDocumentKey(e, this.firestore._databaseId);
    return new De(
      this.firestore,
      /* converter= */
      null,
      n
    );
  }
}
function sy(t) {
  const e = Sf((t = Qo(t, De)).firestore), n = new Vf(t.firestore);
  return Ef(e, [t._key]).then((r) => {
    Ye(r.length === 1, 15618);
    const s = r[0];
    return new qs(t.firestore, n, t._key, s.isFoundDocument() ? s : null, t.converter);
  });
}
function Mf() {
  return new ha("serverTimestamp");
}
const Kc = "4.21.0";
class pa {
  constructor() {
    this.promise = new Promise((e, n) => {
      this.resolve = e, this.reject = n;
    });
  }
}
class Uf {
  constructor(e, n, r = 1e3, s = 1.5, i = 6e4) {
    this.t = e, this.timerId = n, this.i = r, this.o = s, this.h = i, this.u = 0, this.l = null, /** The last backoff attempt, as epoch milliseconds. */
    this._ = Date.now(), this.reset();
  }
  /**
   * Resets the backoff delay.
   *
   * The very next backoffAndWait() will have no delay. If it is called again
   * (i.e. due to an error), initialDelayMs (plus jitter) will be used, and
   * subsequent ones will increase according to the backoffFactor.
   */
  reset() {
    this.u = 0;
  }
  /**
   * Resets the backoff delay to the maximum delay (e.g. for use after a
   * RESOURCE_EXHAUSTED error).
   */
  m() {
    this.u = this.h;
  }
  /**
   * Returns a promise that resolves after currentDelayMs, and increases the
   * delay for any subsequent attempts. If there was a pending backoff operation
   * already, it will be canceled.
   */
  A(e) {
    this.cancel();
    const n = Math.floor(this.u + this.p()), r = Math.max(0, Date.now() - this._), s = Math.max(0, n - r);
    s > 0 && On("ExponentialBackoff", `Backing off for ${s} ms (base delay: ${this.u} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`), this.l = this.t.enqueueAfterDelay(this.timerId, s, () => (this._ = Date.now(), e())), // Apply backoff factor to determine next delay and ensure it is within
    // bounds.
    this.u *= this.o, this.u < this.i && (this.u = this.i), this.u > this.h && (this.u = this.h);
  }
  T() {
    this.l !== null && (this.l.skipDelay(), this.l = null);
  }
  cancel() {
    this.l !== null && (this.l.cancel(), this.l = null);
  }
  /** Returns a random value in the range [-currentBaseMs/2, currentBaseMs/2] */
  p() {
    return (Math.random() - 0.5) * this.u;
  }
}
function is(t, e) {
  if ((t = Be(t)).firestore !== e) throw new B(R.INVALID_ARGUMENT, "Provided document reference is from a different Firestore instance.");
  return t;
}
let iy = class {
  constructor(e) {
    this.datastore = e, // The version of each document that was read during this transaction.
    this.readVersions = /* @__PURE__ */ new Map(), this.mutations = [], this.committed = !1, /**
     * A deferred usage error that occurred previously in this transaction that
     * will cause the transaction to fail once it actually commits.
     */
    this.lastTransactionError = null, /**
     * Set of documents that have been written in the transaction.
     *
     * When there's more than one write to the same key in a transaction, any
     * writes after the first are handled differently.
     */
    this.writtenDocs = /* @__PURE__ */ new Set();
  }
  async lookup(e) {
    if (this.ensureCommitNotCalled(), this.mutations.length > 0) throw this.lastTransactionError = new B(R.INVALID_ARGUMENT, "Firestore transactions require all reads to be executed before all writes."), this.lastTransactionError;
    const n = await Ef(this.datastore, e);
    return n.forEach((r) => this.recordVersion(r)), n;
  }
  set(e, n) {
    this.write(n.toMutation(e, this.precondition(e))), this.writtenDocs.add(e.toString());
  }
  update(e, n) {
    try {
      this.write(n.toMutation(e, this.preconditionForUpdate(e)));
    } catch (r) {
      this.lastTransactionError = r;
    }
    this.writtenDocs.add(e.toString());
  }
  delete(e) {
    this.write(new yf(e, this.precondition(e))), this.writtenDocs.add(e.toString());
  }
  async commit() {
    if (this.ensureCommitNotCalled(), this.lastTransactionError) throw this.lastTransactionError;
    const e = this.readVersions;
    this.mutations.forEach((n) => {
      e.delete(n.key.toString());
    }), // For each document that was read but not written to, we want to perform
    // a `verify` operation.
    e.forEach((n, r) => {
      const s = Je.fromPath(r);
      this.mutations.push(new bf(s, this.precondition(s)));
    }), await B_(this.datastore, this.mutations), this.committed = !0;
  }
  recordVersion(e) {
    let n;
    if (e.isFoundDocument()) n = e.version;
    else {
      if (!e.isNoDocument()) throw _e(50498, {
        R: e.constructor.name
      });
      n = Ee.min();
    }
    const r = this.readVersions.get(e.key.toString());
    if (r) {
      if (!n.isEqual(r))
        throw new B(R.ABORTED, "Document version changed between two reads.");
    } else this.readVersions.set(e.key.toString(), n);
  }
  /**
   * Returns the version of this document when it was read in this transaction,
   * as a precondition, or no precondition if it was not read.
   */
  precondition(e) {
    const n = this.readVersions.get(e.toString());
    return !this.writtenDocs.has(e.toString()) && n ? n.isEqual(Ee.min()) ? Kt.exists(!1) : Kt.updateTime(n) : Kt.none();
  }
  /**
   * Returns the precondition for a document if the operation is an update.
   */
  preconditionForUpdate(e) {
    const n = this.readVersions.get(e.toString());
    if (!this.writtenDocs.has(e.toString()) && n) {
      if (n.isEqual(Ee.min()))
        throw new B(R.INVALID_ARGUMENT, "Can't update a document that doesn't exist.");
      return Kt.updateTime(n);
    }
    return Kt.exists(!0);
  }
  write(e) {
    this.ensureCommitNotCalled(), this.mutations.push(e);
  }
  ensureCommitNotCalled() {
  }
};
const oy = {
  maxAttempts: 5
};
class ay {
  constructor(e, n, r, s, i) {
    this.asyncQueue = e, this.datastore = n, this.options = r, this.updateFunction = s, this.deferred = i, this.I = r.maxAttempts, this.P = new Uf(
      this.asyncQueue,
      "transaction_retry"
      /* TimerId.TransactionRetry */
    );
  }
  /** Runs the transaction and sets the result on deferred. */
  V() {
    this.I -= 1, this.D();
  }
  D() {
    this.P.A(async () => {
      const e = new iy(this.datastore), n = this.v(e);
      n && n.then((r) => {
        this.asyncQueue.enqueueAndForget(() => e.commit().then(() => {
          this.deferred.resolve(r);
        }).catch((s) => {
          this.F(s);
        }));
      }).catch((r) => {
        this.F(r);
      });
    });
  }
  v(e) {
    try {
      const n = this.updateFunction(e);
      return !p_(n) && n.catch && n.then ? n : (this.deferred.reject(Error("Transaction callback must return a Promise")), null);
    } catch (n) {
      return this.deferred.reject(n), null;
    }
  }
  F(e) {
    this.I > 0 && this.B(e) ? (this.I -= 1, this.asyncQueue.enqueueAndForget(() => (this.D(), Promise.resolve()))) : this.deferred.reject(e);
  }
  B(e) {
    if (e?.name === "FirebaseError") {
      const n = e.code;
      return n === "aborted" || n === "failed-precondition" || n === "already-exists" || !__(n);
    }
    return !1;
  }
}
function $i() {
  return typeof document < "u" ? document : null;
}
class ga {
  constructor(e, n, r, s, i) {
    this.asyncQueue = e, this.timerId = n, this.targetTimeMs = r, this.op = s, this.removalCallback = i, this.deferred = new pa(), this.then = this.deferred.promise.then.bind(this.deferred.promise), // It's normal for the deferred promise to be canceled (due to cancellation)
    // and so we attach a dummy catch callback to avoid
    // 'UnhandledPromiseRejectionWarning' log spam.
    this.deferred.promise.catch((o) => {
    });
  }
  get promise() {
    return this.deferred.promise;
  }
  /**
   * Creates and returns a DelayedOperation that has been scheduled to be
   * executed on the provided asyncQueue after the provided delayMs.
   *
   * @param asyncQueue - The queue to schedule the operation on.
   * @param id - A Timer ID identifying the type of operation this is.
   * @param delayMs - The delay (ms) before the operation should be scheduled.
   * @param op - The operation to run.
   * @param removalCallback - A callback to be called synchronously once the
   *   operation is executed or canceled, notifying the AsyncQueue to remove it
   *   from its delayedOperations list.
   *   PORTING NOTE: This exists to prevent making removeDelayedOperation() and
   *   the DelayedOperation class public.
   */
  static createAndSchedule(e, n, r, s, i) {
    const o = Date.now() + r, a = new ga(e, n, o, s, i);
    return a.start(r), a;
  }
  /**
   * Starts the timer. This is called immediately after construction by
   * createAndSchedule().
   */
  start(e) {
    this.timerHandle = setTimeout(() => this.handleDelayElapsed(), e);
  }
  /**
   * Queues the operation to run immediately (if it hasn't already been run or
   * canceled).
   */
  skipDelay() {
    return this.handleDelayElapsed();
  }
  /**
   * Cancels the operation if it hasn't already been executed or canceled. The
   * promise will be rejected.
   *
   * As long as the operation has not yet been run, calling cancel() provides a
   * guarantee that the operation will not be run.
   */
  cancel(e) {
    this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new B(R.CANCELLED, "Operation cancelled" + (e ? ": " + e : ""))));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() => this.timerHandle !== null ? (this.clearTimeout(), this.op().then((e) => this.deferred.resolve(e))) : Promise.resolve());
  }
  clearTimeout() {
    this.timerHandle !== null && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null);
  }
}
const Gc = "AsyncQueue";
class cy {
  constructor(e = Promise.resolve()) {
    this.k = [], // Is this AsyncQueue being shut down? Once it is set to true, it will not
    // be changed again.
    this.O = !1, // Operations scheduled to be queued in the future. Operations are
    // automatically removed after they are run or canceled.
    this.C = [], // visible for testing
    this.S = null, // Flag set while there's an outstanding AsyncQueue operation, used for
    // assertion sanity-checks.
    this.q = !1, // Enabled during shutdown on Safari to prevent future access to IndexedDB.
    this.M = !1, // List of TimerIds to fast-forward delays for.
    this.N = [], // Backoff timer used to schedule retries for retryable operations
    this.P = new Uf(
      this,
      "async_queue_retry"
      /* TimerId.AsyncQueueRetry */
    ), // Visibility handler that triggers an immediate retry of all retryable
    // operations. Meant to speed up recovery when we regain file system access
    // after page comes into foreground.
    this.L = () => {
      const r = $i();
      r && On(Gc, "Visibility state changed to " + r.visibilityState), this.P.T();
    }, this.W = e;
    const n = $i();
    n && typeof n.addEventListener == "function" && n.addEventListener("visibilitychange", this.L);
  }
  get isShuttingDown() {
    return this.O;
  }
  /**
   * Adds a new operation to the queue without waiting for it to complete (i.e.
   * we ignore the Promise result).
   */
  enqueueAndForget(e) {
    this.enqueue(e);
  }
  enqueueAndForgetEvenWhileRestricted(e) {
    this.U(), // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.j(e);
  }
  enterRestrictedMode(e) {
    if (!this.O) {
      this.O = !0, this.M = e || !1;
      const n = $i();
      n && typeof n.removeEventListener == "function" && n.removeEventListener("visibilitychange", this.L);
    }
  }
  enqueue(e) {
    if (this.U(), this.O)
      return new Promise(() => {
      });
    const n = new pa();
    return this.j(() => this.O && this.M ? Promise.resolve() : (e().then(n.resolve, n.reject), n.promise)).then(() => n.promise);
  }
  enqueueRetryable(e) {
    this.enqueueAndForget(() => (this.k.push(e), this.$()));
  }
  /**
   * Runs the next operation from the retryable queue. If the operation fails,
   * reschedules with backoff.
   */
  async $() {
    if (this.k.length !== 0) {
      try {
        await this.k[0](), this.k.shift(), this.P.reset();
      } catch (e) {
        if (!(function(r) {
          return r.name === "IndexedDbTransactionError";
        })(e)) throw e;
        On(Gc, "Operation failed with retryable error: " + e);
      }
      this.k.length > 0 && // If there are additional operations, we re-schedule `retryNextOp()`.
      // This is necessary to run retryable operations that failed during
      // their initial attempt since we don't know whether they are already
      // enqueued. If, for example, `op1`, `op2`, `op3` are enqueued and `op1`
      // needs to  be re-run, we will run `op1`, `op1`, `op2` using the
      // already enqueued calls to `retryNextOp()`. `op3()` will then run in the
      // call scheduled here.
      // Since `backoffAndRun()` cancels an existing backoff and schedules a
      // new backoff on every call, there is only ever a single additional
      // operation in the queue.
      this.P.A(() => this.$());
    }
  }
  j(e) {
    const n = this.W.then(() => (this.q = !0, e().catch((r) => {
      this.S = r, this.q = !1;
      const s = qc(r);
      throw oi("INTERNAL UNHANDLED ERROR: ", s), r;
    }).then((r) => (this.q = !1, r))));
    return this.W = n, n;
  }
  enqueueAfterDelay(e, n, r) {
    this.U(), // Fast-forward delays for timerIds that have been overridden.
    this.N.indexOf(e) > -1 && (n = 0);
    const s = ga.createAndSchedule(this, e, n, r, (i) => this.G(i));
    return this.C.push(s), s;
  }
  U() {
    this.S && _e(47125, {
      K: qc(this.S)
    });
  }
  verifyOperationInProgress() {
  }
  /**
   * Waits until all currently queued tasks are finished executing. Delayed
   * operations are not run.
   */
  async H() {
    let e;
    do
      e = this.W, await e;
    while (e !== this.W);
  }
  /**
   * For Tests: Determine if a delayed operation with a particular TimerId
   * exists.
   */
  J(e) {
    for (const n of this.C) if (n.timerId === e) return !0;
    return !1;
  }
  /**
   * For Tests: Runs some or all delayed operations early.
   *
   * @param lastTimerId - Delayed operations up to and including this TimerId
   * will be drained. Pass TimerId.All to run all delayed operations.
   * @returns a Promise that resolves once all operations have been run.
   */
  X(e) {
    return this.H().then(() => {
      this.C.sort((n, r) => n.targetTimeMs - r.targetTimeMs);
      for (const n of this.C) if (n.skipDelay(), e !== "all" && n.timerId === e) break;
      return this.H();
    });
  }
  /**
   * For Tests: Skip all subsequent delays for a timer id.
   */
  Y(e) {
    this.N.push(e);
  }
  /** Called once a DelayedOperation is run or canceled. */
  G(e) {
    const n = this.C.indexOf(e);
    this.C.splice(n, 1);
  }
}
function qc(t) {
  let e = t.message || "";
  return t.stack && (e = t.stack.includes(t.message) ? t.stack : t.message + `
` + t.stack), e;
}
class ly {
  /** @hideconstructor */
  constructor(e, n) {
    this._firestore = e, this._transaction = n, this._dataReader = Y_(e);
  }
  /**
   * Reads the document referenced by the provided {@link DocumentReference}.
   *
   * @param documentRef - A reference to the document to be read.
   * @returns A `DocumentSnapshot` with the read data.
   */
  get(e) {
    const n = is(e, this._firestore), r = new Vf(this._firestore);
    return this._transaction.lookup([n._key]).then((s) => {
      if (!s || s.length !== 1) return _e(24041);
      const i = s[0];
      if (i.isFoundDocument()) return new qs(this._firestore, r, i.key, i, n.converter);
      if (i.isNoDocument()) return new qs(this._firestore, r, n._key, null, n.converter);
      throw _e(18433, {
        doc: i
      });
    });
  }
  set(e, n, r) {
    const s = is(e, this._firestore), i = ry(s.converter, n, r), o = X_(this._dataReader, "Transaction.set", s._key, i, s.converter !== null, r);
    return this._transaction.set(s._key, o), this;
  }
  update(e, n, r, ...s) {
    const i = is(e, this._firestore);
    let o;
    return o = typeof (n = Be(n)) == "string" || n instanceof ia ? Q_(this._dataReader, "Transaction.update", i._key, n, r, s) : Z_(this._dataReader, "Transaction.update", i._key, n), this._transaction.update(i._key, o), this;
  }
  /**
   * Deletes the document referred to by the provided {@link DocumentReference}.
   *
   * @param documentRef - A reference to the document to be deleted.
   * @returns This `Transaction` instance. Used for chaining method calls.
   */
  delete(e) {
    const n = is(e, this._firestore);
    return this._transaction.delete(n._key), this;
  }
}
function Lf(t, e, n) {
  t = Qo(t, ui);
  const r = Sf(t), s = {
    ...oy,
    ...n
  };
  (function(a) {
    if (a.maxAttempts < 1) throw new B(R.INVALID_ARGUMENT, "Max attempts must be at least 1");
  })(s);
  const i = new pa();
  return new ay((function() {
    return new cy();
  })(), r, s, (o) => e(new ly(t, o)), i).V(), i.promise;
}
(function() {
  X0(`${tr}_lite`), Jn(new Rn("firestore/lite", (e, { instanceIdentifier: n, options: r }) => {
    const s = e.getProvider("app").getImmediate(), i = new ui(new t_(e.getProvider("auth-internal")), new s_(s, e.getProvider("app-check-internal")), o_(s, n), s);
    return r && i._setSettings(r), i;
  }, "PUBLIC").setMultipleInstances(!0)), // RUNTIME_ENV and BUILD_TARGET are replaced by real values during the compilation
  pn("firestore-lite", Kc, ""), pn("firestore-lite", Kc, "esm2020");
})();
const ws = () => ({ uid: "", revision: "" });
function ln(t) {
  const e = t.trim().replace(/[０-９]/g, (n) => String.fromCharCode(n.charCodeAt(0) - 65248));
  return /^[1-9][0-9]{8,9}$/.test(e) ? e : "";
}
function uy(t) {
  if (!t || typeof t != "object") return null;
  const { apiKey: e, authDomain: n, projectId: r, appId: s } = t;
  return [e, n, r, s].some((i) => typeof i != "string") || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(r) || r.startsWith("demo-") || n !== r + ".firebaseapp.com" || !/^[A-Za-z0-9_-]{20,128}$/.test(e) || !/^1:[0-9]+:web:[a-f0-9]+$/i.test(s) ? null : { apiKey: e, authDomain: n, projectId: r, appId: s };
}
function Ff(t, e) {
  if (t.uid !== e.uid || t.revision !== e.revision)
    throw Object.assign(new Error("Link changed"), { code: "link/conflict" });
}
function or(t) {
  switch (t?.code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "ログインをキャンセルしました。";
    case "auth/popup-blocked":
      return "ポップアップがブロックされました。このサイトで許可して、もう一度お試しください。";
    case "auth/unauthorized-domain":
      return "このサイトはログインの承認済みドメインに未登録です。";
    case "auth/web-storage-unsupported":
      return "このブラウザではログイン状態を保持できません。ブラウザの保存設定をご確認ください。";
    case "auth/operation-not-allowed":
    case "auth/invalid-api-key":
    case "auth/configuration-not-found":
      return "Googleログインの設定を確認してください。";
    case "permission-denied":
      return "UIDにアクセスできません。再ログイン後も続く場合は、配信者にFirestoreのルール確認をご依頼ください。";
    case "link/conflict":
      return "別の画面でUIDが変更されました。最新の登録内容を確認してからやり直してください。";
    case "link/invalid":
      return "登録データの形式が正しくありません。配信者にお問い合わせください。";
    case "link/session":
    case "auth/user-token-expired":
    case "unauthenticated":
      return "ログインの有効期限が切れました。もう一度ログインしてください。";
    case "resource-exhausted":
    case "auth/too-many-requests":
      return "利用が集中しています。少し待ってからお試しください。";
    default:
      return "接続を確認できませんでした。通信環境を確認して再試行してください。";
  }
}
const Jc = 9e5;
function Pt(t) {
  return Object.assign(new Error(t), { code: t });
}
function ma(t, e) {
  if (!t || t !== e || ln(t) !== t)
    throw Pt("sync/unlinked");
}
function $f(t, e) {
  if (ma(e, e), typeof t != "string") throw Pt("sync/invalid");
  if (t.length > Jc || new TextEncoder().encode(t).length > Jc)
    throw Pt("sync/size");
  try {
    const n = JSON.parse(t);
    if (n?.version === 2 && n.scope === e && Array.isArray(n.items) && n.items.length <= 1e4 && JSON.stringify({ version: 2, scope: e, items: n.items }) === t)
      return n.items.length;
  } catch {
  }
  throw Pt("sync/invalid");
}
function Yc(t, e) {
  if (t?.revision !== e?.revision || t?.stamp !== e?.stamp)
    throw Pt("sync/conflict");
}
function jf(t) {
  return t.seconds + "." + t.nanoseconds;
}
function mo(t) {
  if (!t.exists()) return ws();
  const e = t.data(), n = e.updatedAt;
  if (typeof e.genshinUid != "string" || !e.genshinUid || ln(e.genshinUid) !== e.genshinUid || !(n instanceof me))
    throw Pt("link/invalid");
  return { uid: e.genshinUid, revision: jf(n) };
}
function fy(t, e) {
  if (!t.exists()) return null;
  const { genshinUid: n, revision: r, updatedAt: s, payload: i } = t.data();
  if (n !== e || !Number.isSafeInteger(r) || r < 1 || !(s instanceof me))
    throw Pt("sync/invalid");
  return {
    revision: r,
    updatedAt: s.toMillis(),
    stamp: jf(s),
    payload: i,
    count: $f(i, e)
  };
}
async function Hf(t, e, n, r, s) {
  if (ma(n, e.uid), s && s.payload !== null && !$f(s.payload, n))
    throw Pt("sync/invalid");
  const i = xf(t.firestore, "artifactVaults", t.id, "saves", n), o = await Lf(t.firestore, async (a) => {
    r(), Ff(e, mo(await a.get(t)));
    const c = fy(await a.get(i), n);
    if (r(), !s) return c;
    if (Yc(s.expected, c), s.payload === null) {
      if (!c) throw Pt("sync/conflict");
      a.delete(i);
    } else
      a.set(i, {
        genshinUid: n,
        updatedAt: Mf(),
        revision: (c?.revision ?? 0) + 1,
        payload: s.payload
      });
    return null;
  }).catch(async (a) => {
    if (s && a?.code === "permission-denied") {
      const c = await Hf(
        t,
        e,
        n,
        r
      );
      Yc(s.expected, c);
    }
    throw a;
  });
  return r(), o;
}
const hy = !1;
async function dy(t = !1) {
  const e = ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname);
  if (location.protocol !== "https:" && !(e && location.protocol === "http:"))
    return null;
  const n = /\.(firebaseapp\.com|web\.app)$/.test(location.hostname), r = t ? "./teyvat-account/firebase-config.json" : "./firebase-config.json", s = n && !t ? [r, "/__/firebase/init.json"] : [r];
  for (const i of s) {
    const o = await fetch(i, {
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(8e3)
    });
    if (o.status === 404) continue;
    if (!o.ok) throw new Error("Config missing");
    const a = await o.json();
    if (Object.keys(a).length === 0) continue;
    const c = uy(a);
    if (!c)
      throw Object.assign(new Error("Invalid web configuration"), {
        code: "auth/configuration-not-found"
      });
    return c;
  }
  return null;
}
function py(t) {
  const e = "zcl:" + t + ":link-changed";
  let n;
  try {
    n = new BroadcastChannel(e);
  } catch {
  }
  return {
    subscribe(r) {
      const s = (i) => {
        i.key === e && i.newValue && r();
      };
      return n ? n.onmessage = r : window.addEventListener("storage", s), () => {
        n?.close(), window.removeEventListener("storage", s);
      };
    },
    notify() {
      try {
        n ? n.postMessage("refresh") : (localStorage.setItem(e, "1"), localStorage.removeItem(e));
      } catch {
      }
    }
  };
}
function Bf(t) {
  try {
    const e = t ? window.localStorage : window.sessionStorage, n = "zcl:probe:" + crypto.randomUUID();
    return e.setItem(n, "1"), e.removeItem(n), !0;
  } catch {
    return !1;
  }
}
function gy(t) {
  Z0("error");
  function e(g) {
    const w = wu(
      t,
      g ? "teyvat-common" : "teyvat-tab"
    ), x = Wm(w, {
      persistence: g ? e0 : qu
    }), I = W_(w);
    return { auth: x, db: I, remembered: g };
  }
  const n = e(!0), r = e(!1), s = py(t.projectId), i = () => n.auth.currentUser ? n : r;
  function o(g) {
    let w = !1, x = !1, I;
    const T = () => {
      if (!w || x) return;
      const { auth: U, remembered: M } = i(), J = U.currentUser;
      M && r.auth.currentUser && Oi(r.auth).catch(() => {
      }), I !== J && (I = J, g(
        J ? {
          uid: J.uid,
          displayName: J.displayName,
          email: J.email,
          remembered: M
        } : null
      ));
    }, D = [n, r].map(
      ({ auth: U }) => Xm(U, T)
    );
    return Promise.all([
      n.auth.authStateReady(),
      r.auth.authStateReady()
    ]).then(() => {
      w = !0, T();
    }), () => {
      x = !0, D.forEach((U) => U());
    };
  }
  const a = new Wt();
  a.setCustomParameters({ prompt: "select_account" });
  function c(g) {
    const { auth: w, db: x } = i();
    if (!g || w.currentUser?.uid !== g)
      throw Object.assign(new Error("Session changed"), {
        code: "link/session"
      });
    return xf(x, "artifactUidLinks", g);
  }
  async function l(g) {
    const w = await sy(c(g));
    return c(g), mo(w);
  }
  async function h(g, w, x) {
    if (x !== null && (!x || ln(x) !== x))
      throw Object.assign(new Error("Invalid UID"), { code: "link/invalid" });
    const I = c(g);
    await Lf(I.firestore, async (T) => {
      const D = mo(await T.get(I));
      c(g), Ff(w, D), x === null ? T.delete(I) : T.set(I, { genshinUid: x, updatedAt: Mf() });
    }), s.notify();
  }
  return {
    onLinkChange: s.subscribe,
    listen: o,
    async signIn(g) {
      if (i().auth.currentUser) return;
      if (!Bf(g))
        throw Object.assign(new Error("Storage not available"), {
          code: "auth/web-storage-unsupported"
        });
      const { auth: w } = g ? n : r;
      await o0(w, a, z0);
    },
    async logout() {
      r.auth.currentUser && await Oi(r.auth), n.auth.currentUser && await Oi(n.auth);
    },
    read: l,
    change: h,
    cloud(g, w, x, I, T) {
      const D = c(g);
      return Hf(
        D,
        w,
        x,
        () => {
          c(g), I();
        },
        T
      );
    }
  };
}
const my = ["title", "aria-label"], _y = { class: "account-title" }, yy = { id: "account-title" }, by = {
  key: 0,
  class: "tag"
}, vy = {
  key: 1,
  role: "status"
}, wy = { key: 0 }, Iy = { class: "remember" }, Ey = ["disabled"], Ty = {
  id: "remember-help",
  class: "remember-help",
  "aria-live": "polite"
}, Sy = ["disabled"], Ay = { class: "identity" }, xy = {
  class: "monogram",
  "aria-hidden": "true"
}, Ny = { class: "session-scope" }, Py = {
  key: 0,
  class: "saved-link"
}, Ry = { class: "saved-uid" }, Cy = ["disabled"], ky = {
  key: 1,
  class: "confirm-link",
  role: "group",
  "aria-label": "UIDの確認"
}, Dy = { key: 0 }, Oy = { key: 0 }, Vy = { key: 1 }, My = { key: 2 }, Uy = { class: "actions" }, Ly = ["disabled"], Fy = ["disabled"], $y = { for: "link-game-uid" }, jy = { class: "uid-line" }, Hy = ["disabled"], By = ["disabled"], zy = {
  key: 1,
  class: "manage"
}, Wy = ["disabled"], Ky = ["disabled"], Gy = {
  key: 4,
  role: "status",
  class: "notice"
}, qy = {
  key: 5,
  role: "alert",
  class: "error"
}, Jy = ["href"], Yy = {
  key: 8,
  class: "privacy"
}, Xy = ["disabled"], Zy = ["disabled"], Xc = "登録内容を確認しています…", Zc = "保存中…", Qy = /* @__PURE__ */ Wh({
  __name: "AccountPanel",
  props: {
    suggestion: { type: String },
    navigation: { type: Boolean },
    otherApp: { type: String },
    portal: { type: null }
  },
  emits: ["link", "sessionEnd", "lookup", "open", "switchApp"],
  setup(t, { expose: e, emit: n }) {
    const r = t, s = n, i = /* @__PURE__ */ at(), o = /* @__PURE__ */ at(
      "checking"
    ), a = /* @__PURE__ */ at(null), c = /* @__PURE__ */ at(ws()), l = /* @__PURE__ */ at(!1), h = /* @__PURE__ */ at(""), g = /* @__PURE__ */ at(""), w = /* @__PURE__ */ at(""), x = /* @__PURE__ */ at(""), I = fs(() => !!x.value), T = /* @__PURE__ */ at(null), D = fs(() => ln(h.value)), U = location.protocol === "file:";
    let M, J;
    const X = !U && Bf(!0), pe = /* @__PURE__ */ at(X);
    let W, p = 0, u = !1;
    function d() {
      if (a.value) {
        if (I.value) {
          u = !0;
          return;
        }
        ve("別の画面で登録内容が更新されました。", !0);
      }
    }
    function b(Z) {
      Z === p && (x.value = "", u && (u = !1, d()));
    }
    function y() {
      h.value = c.value.uid ? "" : ln(r.suggestion), T.value = null;
    }
    function v(Z) {
      s("open"), I.value || (w.value = "", y(), Z && l.value && ln(Z) !== c.value.uid && (h.value = ln(Z))), i.value.showModal();
    }
    const m = fs(
      () => !r.navigation && a.value && l.value && c.value.uid ? {
        uid: c.value.uid,
        name: a.value.email || a.value.displayName || "Googleアカウント"
      } : null
    );
    async function Ne(Z, j) {
      const ie = m.value;
      ma(Z, ie?.uid || "");
      const Ze = () => {
        if (!ie || ie !== m.value || I.value)
          throw Pt("link/session");
      };
      return Ze(), M.cloud(a.value.uid, c.value, Z, Ze, j);
    }
    e({ open: v, syncSession: m, cloud: Ne });
    function mt() {
      i.value.close();
    }
    async function ve(Z = "", j = !1) {
      if (!a.value) return;
      const ie = ++p, Ze = a.value.uid, Lt = c.value.uid;
      x.value = Xc, g.value = w.value = "", j || (T.value = null);
      try {
        const je = await M.read(Ze);
        if (ie !== p || j && l.value && je.uid === c.value.uid && je.revision === c.value.revision)
          return;
        T.value = null, c.value = je, l.value = !0, h.value = je.uid || Lt ? "" : ln(r.suggestion), s("link", je.uid), w.value = Z || (Lt !== je.uid && Lt ? "最新の登録内容を読み込みました。" : "");
      } catch (je) {
        if (ie !== p) return;
        l.value = !1, T.value = null, c.value = ws(), h.value = "", s("link", ""), g.value = or(je);
      } finally {
        b(ie);
      }
    }
    function ge(Z) {
      p++, u = !1;
      const j = a.value;
      a.value = Z, o.value = "ready", l.value = !1, c.value = ws(), T.value = null, g.value = x.value = w.value = h.value = "", j && j.uid !== Z?.uid && s("sessionEnd"), Z && ve();
    }
    async function se() {
      o.value = "checking", g.value = "";
      try {
        const Z = await dy(r.navigation);
        if (!Z) {
          o.value = "unconfigured";
          return;
        }
        M = gy(Z), J = M.listen(ge), W = M.onLinkChange(d);
      } catch (Z) {
        o.value = "failed", g.value = or(Z);
      }
    }
    $l(se), jl(() => {
      p++, J?.(), W?.();
    });
    async function Ut() {
      if (I.value || a.value) return;
      const Z = p;
      g.value = w.value = "", x.value = "Googleアカウントを選んでください…";
      try {
        await M.signIn(pe.value);
      } catch (j) {
        Z === p && (g.value = or(j));
      } finally {
        b(Z);
      }
    }
    async function Un() {
      if (!(!a.value || x.value === Zc)) {
        p++, x.value = "ログアウトしています…", g.value = "";
        try {
          await M.logout(), mt();
        } catch (Z) {
          x.value = "", g.value = or(Z);
        }
      }
    }
    function _t(Z) {
      if (!(!l.value || I.value)) {
        if (w.value = g.value = "", Z === "change" && !D.value) {
          g.value = "原神のUIDは、0以外で始まる9桁または10桁の数字で入力してください。";
          return;
        }
        T.value = Z;
      }
    }
    async function ze() {
      const Z = T.value;
      if (!a.value || !l.value || !Z || I.value) return;
      const j = Z === "remove" ? null : D.value;
      if (j === "") return;
      const ie = ++p;
      g.value = w.value = "", x.value = Zc;
      try {
        if (await M.change(a.value.uid, c.value, j), ie !== p) return;
        T.value = null, await ve(
          j ? "UIDを紐付けました。" : "UIDの紐付けを解除しました。"
        );
      } catch (Ze) {
        if (ie !== p) return;
        const Lt = or(Ze);
        T.value = null, Ze?.code === "link/conflict" ? await ve(Lt) : (g.value = Lt, b(ie));
      }
    }
    function qr() {
      !l.value || !c.value.uid || I.value || (mt(), s("lookup", c.value.uid));
    }
    return (Z, j) => (oe(), le(Ae, null, [
      z("button", {
        type: "button",
        class: Qs(["account-open", { connected: a.value }]),
        title: a.value ? "アカウント管理" : "Googleでログイン",
        "aria-label": a.value ? "アカウントとUIDの管理" : "ログインとUIDの紐付け",
        onClick: j[0] || (j[0] = (ie) => v())
      }, [
        j[9] || (j[9] = z("svg", {
          width: "21",
          height: "21",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "aria-hidden": "true"
        }, [
          z("circle", {
            cx: "12",
            cy: "8",
            r: "3.6"
          }),
          z("path", {
            d: "M4.5 20a7.5 6 0 0 1 15 0",
            "stroke-linecap": "round"
          })
        ], -1)),
        z("span", null, ye(a.value ? "アカウント" : "ログイン"), 1)
      ], 10, my),
      (oe(), ou(Bh, {
        to: t.portal || "body"
      }, [
        z("dialog", {
          ref_key: "panel",
          ref: i,
          class: "account-panel",
          "aria-labelledby": "account-title"
        }, [
          z("div", _y, [
            z("div", null, [
              j[10] || (j[10] = z("small", { class: "suite" }, "テイワット共通アカウント", -1)),
              z("h2", yy, ye(a.value ? "アカウント管理" : "ログイン"), 1)
            ]),
            z("button", {
              type: "button",
              "aria-label": "アカウント画面を閉じる",
              class: "plain",
              onClick: mt
            }, " × ")
          ]),
          as(hy) ? (oe(), le("small", by, "ローカル試験用・架空のアカウントのみ")) : Ve("", !0),
          o.value === "checking" ? (oe(), le("div", vy, " ログイン設定を確認しています… ")) : o.value === "unconfigured" ? (oe(), le(Ae, { key: 2 }, [
            z("h3", null, ye(U ? "単体HTMLはゲスト用です" : "Googleログインの準備が必要です"), 1),
            z("p", null, ye(U ? "アカウントを使うには配信先のWeb版を開いてください。" : "このサイトにはFirebaseの設定がまだありません。"), 1),
            z("p", null, ye(t.navigation ? "ログインしなくても地図を利用できます。" : "今のままでも、公開キャラの診断や画面読み取りを利用できます。"), 1),
            U ? Ve("", !0) : (oe(), le("details", wy, [...j[11] || (j[11] = [
              z("summary", null, "配信者向けの設定方法", -1),
              z("p", null, " 配布物の GOOGLE_LOGIN.md を参照し、Google認証とFirestoreのルールを設定してください。公開設定を反映後にページを再読み込みしてください。 ", -1)
            ])]))
          ], 64)) : o.value === "ready" ? (oe(), le(Ae, { key: 3 }, [
            a.value ? (oe(), le(Ae, { key: 1 }, [
              z("div", Ay, [
                z("span", xy, ye(Array.from(a.value.displayName || a.value.email || "G")[0]), 1),
                z("div", null, [
                  z("strong", null, ye(a.value.displayName || "Googleアカウント"), 1),
                  z("small", null, ye(a.value.email), 1)
                ])
              ]),
              z("small", Ny, ye(a.value.remembered ? "このブラウザでログインを保持中です。ログアウトすると両アプリからサインアウトします。" : "このタブだけでログイン中です。タブを閉じるとログインは終了します。"), 1),
              l.value ? (oe(), le(Ae, { key: 0 }, [
                c.value.uid ? (oe(), le("div", Py, [
                  z("div", null, [
                    j[16] || (j[16] = z("small", null, "登録中の原神UID", -1)),
                    z("b", Ry, ye(c.value.uid), 1)
                  ]),
                  t.navigation ? Ve("", !0) : (oe(), le("button", {
                    key: 0,
                    type: "button",
                    class: "primary lookup-saved",
                    disabled: I.value,
                    onClick: qr
                  }, " 診断を開く ", 8, Cy))
                ])) : Ve("", !0),
                T.value ? (oe(), le("div", ky, [
                  z("h3", null, ye(T.value === "remove" ? "紐付けを解除しますか？" : c.value.uid ? "登録するUIDを変更しますか？" : "このUIDを紐付けますか？"), 1),
                  z("p", null, [
                    $n(ye(c.value.uid), 1),
                    T.value === "change" ? (oe(), le("span", Dy, ye(c.value.uid ? " → " : "") + ye(D.value), 1)) : Ve("", !0)
                  ]),
                  T.value === "remove" ? (oe(), le("small", Oy, "ナビと聖遺物ラボの両方で登録が解除されます。")) : (oe(), le("small", Vy, "ナビと聖遺物ラボで使う原神UIDを保存します。原神アカウントの所有者を証明する機能ではありません。")),
                  c.value.uid ? (oe(), le("small", My, " UID " + ye(c.value.uid) + " の倉庫は、この端末にもクラウドにも残ります。クラウドのデータを削除する場合は、先に聖遺物ラボの倉庫で「クラウドから削除」を選んでください。 ", 1)) : Ve("", !0),
                  z("div", Uy, [
                    z("button", {
                      type: "button",
                      disabled: I.value,
                      onClick: j[2] || (j[2] = (ie) => T.value = null)
                    }, " キャンセル", 8, Ly),
                    z("button", {
                      type: "button",
                      class: "primary confirm-save",
                      disabled: I.value,
                      onClick: ze
                    }, ye(T.value === "remove" ? "解除する" : c.value.uid ? "変更する" : "紐付ける"), 9, Fy)
                  ])
                ])) : (oe(), le("form", {
                  key: 2,
                  class: "edit-link",
                  onSubmit: j[5] || (j[5] = yp((ie) => _t("change"), ["prevent"]))
                }, [
                  z("label", $y, ye(c.value.uid ? "変更先の原神UID" : "原神のUID"), 1),
                  z("div", jy, [
                    Na(z("input", {
                      type: "text",
                      id: "link-game-uid",
                      "onUpdate:modelValue": j[3] || (j[3] = (ie) => h.value = ie),
                      inputmode: "numeric",
                      autocomplete: "off",
                      placeholder: "9〜10桁の数字",
                      disabled: I.value,
                      onInput: j[4] || (j[4] = (ie) => g.value = w.value = "")
                    }, null, 40, Hy), [
                      [dp, h.value]
                    ]),
                    z("button", {
                      type: "submit",
                      class: "primary link-uid",
                      disabled: I.value || !h.value.trim() || !!c.value.uid && D.value === c.value.uid
                    }, ye(c.value.uid ? "変更" : "紐付け"), 9, By)
                  ])
                ], 32))
              ], 64)) : Ve("", !0),
              T.value ? Ve("", !0) : (oe(), le("div", zy, [
                z("button", {
                  type: "button",
                  class: "link",
                  disabled: I.value,
                  onClick: j[6] || (j[6] = (ie) => ve("最新の登録内容を確認しました。"))
                }, ye(l.value ? "登録内容を再取得" : "再読み込み"), 9, Wy),
                l.value && c.value.uid ? (oe(), le("button", {
                  key: 0,
                  type: "button",
                  class: "link remove-link",
                  disabled: I.value,
                  onClick: j[7] || (j[7] = (ie) => _t("remove"))
                }, " 紐付けを解除 ", 8, Ky)) : Ve("", !0)
              ]))
            ], 64)) : (oe(), le(Ae, { key: 0 }, [
              j[14] || (j[14] = z("h3", null, "ナビと聖遺物ラボで共通のUID", -1)),
              j[15] || (j[15] = z("p", null, "一度ログインすれば、どちらのアプリでも同じ原神UIDを使えます。", -1)),
              z("label", Iy, [
                Na(z("input", {
                  class: "remember-login",
                  type: "checkbox",
                  "onUpdate:modelValue": j[1] || (j[1] = (ie) => pe.value = ie),
                  disabled: I.value || !as(X),
                  "aria-describedby": "remember-help"
                }, null, 8, Ey), [
                  [pp, pe.value]
                ]),
                j[12] || (j[12] = z("span", null, "ログイン状態を保持する", -1))
              ]),
              z("small", Ty, ye(as(X) ? pe.value ? "次回も自動でログインします。共有端末ではチェックを外してください。" : "このタブでのみ有効です。同じタブでアプリを切り替えられます。" : "このブラウザではログイン状態を保持できません。"), 1),
              z("button", {
                type: "button",
                class: "google-sign-in",
                disabled: I.value,
                onClick: Ut
              }, [...j[13] || (j[13] = [
                z("svg", {
                  "aria-hidden": "true",
                  width: "20",
                  height: "20",
                  viewBox: "0 0 24 24"
                }, [
                  z("path", {
                    fill: "#4285F4",
                    d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.75 3.27-8.1Z"
                  }),
                  z("path", {
                    fill: "#34A853",
                    d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"
                  }),
                  z("path", {
                    fill: "#FBBC05",
                    d: "M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.43.34-2.09V7.07H2.15A11 11 0 0 0 1 12c0 1.77.42 3.44 1.15 4.93Z"
                  }),
                  z("path", {
                    fill: "#EA4335",
                    d: "M12 5.38c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.11 14.97 1 12 1a11 11 0 0 0-9.85 6.07l3.69 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
                  })
                ], -1),
                $n("Google でログイン ", -1)
              ])], 8, Sy)
            ], 64))
          ], 64)) : Ve("", !0),
          x.value || w.value ? (oe(), le("p", Gy, ye(x.value || w.value), 1)) : Ve("", !0),
          g.value ? (oe(), le("p", qy, ye(g.value), 1)) : Ve("", !0),
          o.value === "failed" ? (oe(), le("button", {
            key: 6,
            type: "button",
            class: "wide",
            onClick: se
          }, " 再試行 ")) : Ve("", !0),
          t.otherApp && !U && !T.value && !I.value ? (oe(), le("a", {
            key: 7,
            href: t.otherApp,
            onClick: j[8] || (j[8] = (ie) => s("switchApp", ie)),
            class: "switch-app"
          }, [
            $n(ye(t.navigation ? "聖遺物ラボを開く" : "ナビゲーションを開く") + " ", 1),
            j[17] || (j[17] = z("span", { "aria-hidden": "true" }, "→", -1))
          ], 8, Jy)) : Ve("", !0),
          o.value === "ready" ? (oe(), le("small", Yy, [
            j[18] || (j[18] = $n("認証にはFirebaseを使い、両アプリで原神UIDと更新日時を共有します。聖遺物はラボでクラウド保存を選んだときだけ送信します。ルートや成長記録は端末に残ります。", -1)),
            t.navigation ? Ve("", !0) : (oe(), le(Ae, { key: 0 }, [
              $n("診断時にUIDをEnka.Networkへ送ります。")
            ], 64))
          ])) : Ve("", !0),
          a.value ? (oe(), le("button", {
            key: 9,
            type: "button",
            class: "link account-exit",
            disabled: I.value && x.value !== Xc,
            onClick: Un
          }, " ログアウト ", 8, Xy)) : (oe(), le("button", {
            key: 10,
            type: "button",
            class: "link account-exit",
            disabled: I.value,
            onClick: mt
          }, " ゲストで続ける ", 8, Zy))
        ], 512)
      ], 8, ["to"]))
    ], 64));
  }
}), eb = ".session-scope[data-v-f49555ff]{margin:0 0 16px;font-size:12px;color:var(--muted)}.suite[data-v-f49555ff]{margin:0 0 3px;color:var(--blue);font-weight:650;font-size:12px;letter-spacing:.04em}.remember[data-v-f49555ff]{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:15px;font-weight:600;color:var(--ink);min-height:44px;padding:0 14px;border-radius:13px 13px 0 0;background:var(--soft)}.remember-login[data-v-f49555ff]{width:19px;height:19px;margin:0;flex:none;cursor:pointer}.remember-help[data-v-f49555ff]{display:block;background:var(--soft);margin:0;padding:0 14px 13px 43px;font-size:12px;border-radius:0 0 13px 13px}.switch-app[data-v-f49555ff]{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;font-weight:600;font-size:14px;text-decoration:none;color:var(--blue)}.switch-app[data-v-f49555ff]:hover{text-decoration:underline}.account-open[data-v-f49555ff]{display:flex;align-items:center;justify-content:center;gap:5px;font-size:14px;color:var(--blue);border-color:var(--border);border-radius:22px;padding:6px 12px;min-height:40px;white-space:nowrap}.account-open.connected[data-v-f49555ff]{background:var(--soft);border-color:transparent}.account-panel[data-v-f49555ff]{padding:24px;width:min(456px,calc(100% - 24px));margin:auto;max-height:90dvh;text-align:left;box-shadow:0 20px 84px #111e4533;overscroll-behavior:contain;overflow-wrap:anywhere;white-space:normal}.account-panel[data-v-f49555ff]::backdrop{background:#07132777}.account-title[data-v-f49555ff],.identity[data-v-f49555ff],.saved-link[data-v-f49555ff],.uid-line[data-v-f49555ff],.manage[data-v-f49555ff],.actions[data-v-f49555ff],.google-sign-in[data-v-f49555ff]{display:flex;align-items:center;gap:12px}.account-title[data-v-f49555ff],.saved-link[data-v-f49555ff],.manage[data-v-f49555ff]{justify-content:space-between}.account-title h2[data-v-f49555ff]{margin:0;font-size:22px}.account-title button[data-v-f49555ff]{font-size:25px;line-height:1;min-width:44px;margin-right:-8px}.account-panel p[data-v-f49555ff]{font-size:14px;margin:10px 0 14px}.account-panel h3[data-v-f49555ff]{font-size:16px}.google-sign-in[data-v-f49555ff]{justify-content:center;min-height:46px;border-radius:24px;border-color:#747775;color:#1f1f1f;background:#fff;font-weight:500;font-size:14px;width:100%;margin:20px 0}.google-sign-in[data-v-f49555ff]:hover{background:#f2f6fd}.identity[data-v-f49555ff]{margin:14px 0 20px}.identity strong[data-v-f49555ff]{color:var(--ink);font-size:17px;line-height:1.45}.identity>div[data-v-f49555ff]{min-width:0}.identity small[data-v-f49555ff],.saved-link small[data-v-f49555ff]{margin:0}.monogram[data-v-f49555ff]{border-radius:50%;width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#165fbd;font-size:20px;font-weight:700;flex:none}.edit-link label[data-v-f49555ff]{color:var(--ink);font-size:14px;font-weight:600}.saved-link[data-v-f49555ff],.confirm-link[data-v-f49555ff]{border-radius:14px;padding:14px;background:var(--soft);margin:8px 0 16px;flex-wrap:wrap}.saved-uid[data-v-f49555ff]{display:block;font-size:21px;letter-spacing:.035em}.confirm-link h3[data-v-f49555ff]{margin:0}.confirm-link p[data-v-f49555ff]{font-size:18px;font-weight:700;color:var(--ink)}.uid-line[data-v-f49555ff]{margin-top:6px;gap:8px}.uid-line button[data-v-f49555ff],.actions button[data-v-f49555ff]{flex:none}.actions[data-v-f49555ff]{margin-top:18px;justify-content:flex-end}.manage[data-v-f49555ff]{margin:8px -6px;gap:4px;flex-wrap:wrap}.manage button[data-v-f49555ff]{font-size:13px}.account-panel .notice[data-v-f49555ff]{color:var(--blue);font-weight:600}.account-panel .error[data-v-f49555ff],.account-panel .remove-link[data-v-f49555ff]{color:light-dark(#b12d24,#ffa499)}.privacy[data-v-f49555ff]{border-top:1px solid var(--border);padding-top:15px;line-height:1.8;margin-top:18px}.account-exit[data-v-f49555ff]{display:block;margin:12px auto 0}@media(max-width:767px){.account-open span[data-v-f49555ff]{display:none}.account-open[data-v-f49555ff]{height:40px;width:40px;flex:none;padding:0}.account-panel[data-v-f49555ff]{padding:18px}}", tb = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [r, s] of e)
    n[r] = s;
  return n;
}, Qc = /* @__PURE__ */ tb(Qy, [["styles", [eb]], ["__scopeId", "data-v-f49555ff"]]), nb = ':host{display:block;color-scheme:light;--ink: #1d1d1f;--muted: #58687f;--blue: #065fbd;--button: #0866d5;--paper: white;--border: #dbe3ef;--soft: #edf5ff;--bg: #f5f7fb;color:var(--ink);font:16px/1.6 system-ui,Hiragino Kaku Gothic ProN,Yu Gothic,sans-serif;letter-spacing:normal;white-space:normal}*{box-sizing:border-box}button,input{font:inherit;min-height:44px;padding:8px 13px;background:var(--paper);border:1px solid var(--border);border-radius:12px;min-width:0;max-width:100%;color:inherit}button,summary{cursor:pointer}button{font-size:15px;font-weight:600}button:hover{background:var(--soft);border-color:var(--blue)}button:disabled{opacity:.55;cursor:default}button.primary{background:var(--button);color:#fff;border-color:transparent}button.primary:hover{background:#004daa}small{display:block;font-size:13px;line-height:1.6;font-weight:500;color:var(--muted)}input:not([type=checkbox]){width:100%}input[type=checkbox]{min-height:0;accent-color:var(--blue)}:focus-visible{outline:3px solid var(--blue);outline-offset:2px}button.plain,button.link{background:none;border-color:transparent;color:var(--blue);padding:6px 8px}button.plain:hover,button.link:hover{background:var(--soft)}dialog{background:var(--paper);border:1px solid var(--border);border-radius:18px;color:var(--ink);font:inherit;letter-spacing:normal;line-height:1.6}:host button.account-open{padding:0;width:36px;height:36px;min-height:36px;background:transparent;border:0;color:#242429}:host button.account-open.connected,:host button.account-open:hover{background:#e6efff;color:#004daa}:host button.account-open span{display:none}:host button.account-open.connected:after{content:"";width:7px;height:7px;border-radius:50%;position:absolute;background:#087a55;transform:translate(10px,9px);border:1px solid white}', ji = document.getElementById("teyvat-account");
if (ji && !ji.shadowRoot) {
  const t = ji.attachShadow({ mode: "open" }), e = document.createElement("style");
  e.textContent = [nb, ...Qc.styles || []].join(`
`);
  const n = document.createElement("div");
  t.append(e, n);
  const r = document.createElement("div");
  r.id = "teyvat-account-layer";
  const s = document.createElement("div");
  r.attachShadow({ mode: "open" }).append(e.cloneNode(!0), s);
  for (const i of ["click", "keydown", "keyup", "pointerdown", "wheel"])
    r.addEventListener(i, (o) => o.stopPropagation());
  document.body.append(r), wp(Qc, {
    suggestion: "",
    navigation: !0,
    portal: s,
    otherApp: "./artifact-lab/"
  }).mount(n);
}
