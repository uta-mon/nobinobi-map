// @__NO_SIDE_EFFECTS__
function vo(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const n of t.split(",")) e[n] = 1;
  return (n) => n in e;
}
const he = {}, Tn = [], Et = () => {
}, sl = () => !1, Ys = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), Xs = (t) => t.startsWith("onUpdate:"), Se = Object.assign, wo = (t, e) => {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}, Gf = Object.prototype.hasOwnProperty, re = (t, e) => Gf.call(t, e), q = Array.isArray, ln = (t) => er(t) === "[object Map]", Gn = (t) => er(t) === "[object Set]", Ea = (t) => er(t) === "[object Date]", X = (t) => typeof t == "function", ve = (t) => typeof t == "string", At = (t) => typeof t == "symbol", de = (t) => t !== null && typeof t == "object", il = (t) => (de(t) || X(t)) && X(t.then) && X(t.catch), ol = Object.prototype.toString, er = (t) => ol.call(t), qf = (t) => er(t).slice(8, -1), al = (t) => er(t) === "[object Object]", Io = (t) => ve(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, fr = /* @__PURE__ */ vo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Jf = 1e4, Zs = (t) => {
  let e = /* @__PURE__ */ Object.create(null), n = 0;
  return ((r) => {
    const s = e[r];
    return s !== void 0 ? s : (++n > Jf && (e = /* @__PURE__ */ Object.create(null), n = 1), e[r] = t(r));
  });
}, Yf = /-\w/g, ct = /* @__PURE__ */ Zs((t) => t.replace(Yf, (e) => e.slice(1).toUpperCase())), Xf = /\B([A-Z])/g, Ln = /* @__PURE__ */ Zs(
  (t) => t.replace(Xf, "-$1").toLowerCase()
), cl = /* @__PURE__ */ Zs((t) => t.charAt(0).toUpperCase() + t.slice(1)), mi = /* @__PURE__ */ Zs((t) => t ? `on${cl(t)}` : ""), It = (t, e) => !Object.is(t, e), as = (t, ...e) => {
  for (let n = 0; n < t.length; n++)
    t[n](...e);
}, ll = (t, e, n, r = !1) => {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, Eo = (t) => {
  const e = parseFloat(t);
  return isNaN(e) ? t : e;
};
let Ta;
const Qs = () => Ta || (Ta = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function To(t) {
  if (q(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
      const r = t[n], s = ve(r) ? th(r) : To(r);
      if (s)
        for (const i in s)
          e[i] = s[i];
    }
    return e;
  } else if (ve(t) || de(t))
    return t;
}
const Zf = /;(?![^(]*\))/g, Qf = /:([^]+)/, eh = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function th(t) {
  const e = {};
  return t.replace(eh, (n) => n.startsWith("/*") ? "" : n).split(Zf).forEach((n) => {
    if (n) {
      const r = n.split(Qf);
      r.length > 1 && (e[r[0].trim()] = r[1].trim());
    }
  }), e;
}
function ei(t) {
  let e = "";
  if (ve(t))
    e = t;
  else if (q(t))
    for (let n = 0; n < t.length; n++) {
      const r = ei(t[n]);
      r && (e += r + " ");
    }
  else if (de(t))
    for (const n in t)
      t[n] && (e += n + " ");
  return e.trim();
}
const nh = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", rh = /* @__PURE__ */ vo(nh);
function ul(t) {
  return !!t || t === "";
}
function sh(t, e, n) {
  if (t.length !== e.length) return !1;
  let r = !0;
  for (let s = 0; r && s < t.length; s++)
    r = tr(t[s], e[s], n);
  return r;
}
function Sa(t, e, n) {
  if (t.size !== e.size) return !1;
  const r = Array.from(e), s = new Uint8Array(r.length);
  for (const i of t) {
    let o = -1;
    for (let a = 0; a < r.length; a++)
      if (!s[a] && tr(i, r[a], n)) {
        o = a;
        break;
      }
    if (o < 0) return !1;
    s[o] = 1;
  }
  return !0;
}
function ih(t, e, n) {
  let r = ln(t), s = ln(e);
  if (r || s || (r = Gn(t), s = Gn(e), r || s))
    return r && s ? Sa(t, e, n) : !1;
  const i = Object.keys(t).length, o = Object.keys(e).length;
  if (i !== o)
    return !1;
  for (const a in t) {
    const c = re(t, a), l = re(e, a);
    if (c && !l || !c && l || !tr(t[a], e[a], n))
      return !1;
  }
  return xa(t) === xa(e);
}
function Aa(t, e, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, i] = n;
  if (s.has(t) || i.has(e))
    return s.get(t) === e && i.get(e) === t;
  s.set(t, e), i.set(e, t);
  const o = r(t, e, n);
  return s.delete(t), i.delete(e), o;
}
function tr(t, e, n) {
  if (t === e) return !0;
  let r = Ea(t), s = Ea(e);
  return r || s ? r && s ? t.getTime() === e.getTime() : !1 : (r = At(t), s = At(e), r || s ? t === e : (r = q(t), s = q(e), r || s ? r && s ? Aa(t, e, n, sh) : !1 : (r = de(t), s = de(e), r || s ? !r || !s ? !1 : Aa(t, e, n, ih) : String(t) === String(e))));
}
function fl(t, e) {
  return t.findIndex((n) => tr(n, e));
}
function xa(t) {
  return Object.getPrototypeOf(t) === null && t[Symbol.toPrimitive] == null && typeof t.toString != "function" && typeof t.valueOf != "function" ? er(t) : String(t);
}
const hl = (t) => !!(t && t.__v_isRef === !0), ue = (t) => ve(t) ? t : t == null ? "" : q(t) || de(t) && (t.toString === ol || !X(t.toString)) ? hl(t) ? ue(t.value) : JSON.stringify(t, dl, 2) : String(t), dl = (t, e) => hl(e) ? dl(t, e.value) : ln(e) ? {
  [`Map(${e.size})`]: [...e.entries()].reduce(
    (n, [r, s], i) => (n[yi(r, i) + " =>"] = s, n),
    {}
  )
} : Gn(e) ? {
  [`Set(${e.size})`]: [...e.values()].map((n) => yi(n))
} : At(e) ? yi(e) : de(e) && !q(e) && !al(e) ? String(e) : e, yi = (t, e = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    At(t) ? `Symbol(${(n = t.description) != null ? n : e})` : t
  );
};
let Ie;
class pl {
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
function gl() {
  return Ie;
}
function oh(t, e = !1) {
  Ie && (Ie.active ? Ie.cleanups.push(t) : t());
}
let ge;
const _i = /* @__PURE__ */ new WeakSet();
class ml {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ie && (Ie.active ? Ie.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, _i.has(this) && (_i.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || _l(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Na(this), bl(this);
    const e = ge, n = lt;
    ge = this, lt = !0;
    try {
      return this.fn();
    } finally {
      vl(this), ge = e, lt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep)
        xo(e);
      this.deps = this.depsTail = void 0, Na(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? _i.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let yl = 0, hr, dr;
function _l(t, e = !1) {
  if (t.flags |= 8, e) {
    t.next = dr, dr = t;
    return;
  }
  t.next = hr, hr = t;
}
function So() {
  yl++;
}
function Ao() {
  if (--yl > 0)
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
function bl(t) {
  for (let e = t.deps; e; e = e.nextDep)
    e.version = -1, e.prevActiveLink = e.dep.activeLink, e.dep.activeLink = e;
}
function vl(t) {
  let e, n = t.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), xo(r), ah(r)) : e = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  t.deps = e, t.depsTail = n;
}
function Hi(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (wl(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function wl(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === Ir) || (t.globalVersion = Ir, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !Hi(t))))
    return;
  t.flags |= 2;
  const e = t.dep, n = ge, r = lt;
  ge = t, lt = !0;
  try {
    bl(t);
    const s = t.fn(t._value);
    (e.version === 0 || It(s, t._value)) && (t.flags |= 128, t._value = s, e.version++);
  } catch (s) {
    throw e.version++, s;
  } finally {
    ge = n, lt = r, vl(t), t.flags &= -3;
  }
}
function xo(t, e = !1) {
  const { dep: n, prevSub: r, nextSub: s } = t;
  if (r && (r.nextSub = s, t.prevSub = void 0), s && (s.prevSub = r, t.nextSub = void 0), n.subs === t && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      xo(i, !0);
  }
  !e && !--n.sc && n.map && n.map.delete(n.key);
}
function ah(t) {
  const { prevDep: e, nextDep: n } = t;
  e && (e.nextDep = n, t.prevDep = void 0), n && (n.prevDep = e, t.nextDep = void 0);
}
let lt = !0;
const Il = [];
function xt() {
  Il.push(lt), lt = !1;
}
function Nt() {
  const t = Il.pop();
  lt = t === void 0 ? !0 : t;
}
function Na(t) {
  const { cleanup: e } = t;
  if (t.cleanup = void 0, e) {
    const n = ge;
    ge = void 0;
    try {
      e();
    } finally {
      ge = n;
    }
  }
}
let Ir = 0;
class ch {
  constructor(e, n) {
    this.sub = e, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class No {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e) {
    this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(e) {
    if (!ge || !lt || ge === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ge)
      n = this.activeLink = new ch(ge, this), ge.deps ? (n.prevDep = ge.depsTail, ge.depsTail.nextDep = n, ge.depsTail = n) : ge.deps = ge.depsTail = n, El(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = ge.depsTail, n.nextDep = void 0, ge.depsTail.nextDep = n, ge.depsTail = n, ge.deps === n && (ge.deps = r);
    }
    return n;
  }
  trigger(e) {
    this.version++, Ir++, this.notify(e);
  }
  notify(e) {
    So();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ao();
    }
  }
}
function El(t) {
  if (t.dep.sc++, t.sub.flags & 4) {
    const e = t.dep.computed;
    if (e && !t.dep.subs) {
      e.flags |= 20;
      for (let r = e.deps; r; r = r.nextDep)
        El(r);
    }
    const n = t.dep.subs;
    n !== t && (t.prevSub = n, n && (n.nextSub = t)), t.dep.subs = t;
  }
}
const zi = /* @__PURE__ */ new WeakMap(), xn = /* @__PURE__ */ Symbol(
  ""
), Wi = /* @__PURE__ */ Symbol(
  ""
), qn = /* @__PURE__ */ Symbol(
  ""
);
function Re(t, e, n) {
  if (lt && ge) {
    let r = zi.get(t);
    r || zi.set(t, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new No()), s.map = r, s.key = n), s.track();
  }
}
function $t(t, e, n, r, s, i) {
  const o = zi.get(t);
  if (!o) {
    Ir++;
    return;
  }
  const a = (c) => {
    c && c.trigger();
  };
  if (So(), e === "clear")
    o.forEach(a);
  else {
    const c = q(t), l = c && Io(n);
    if (c && n === "length") {
      const f = Number(r);
      o.forEach((m, I) => {
        (I === "length" || I === qn || !At(I) && I >= f) && a(m);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), l && a(o.get(qn)), e) {
        case "add":
          c ? l && a(o.get("length")) : (a(o.get(xn)), ln(t) && a(o.get(Wi)));
          break;
        case "delete":
          c || (a(o.get(xn)), ln(t) && a(o.get(Wi)));
          break;
        case "set":
          ln(t) && a(o.get(xn));
          break;
      }
  }
  Ao();
}
function Fn(t) {
  const e = /* @__PURE__ */ ie(t);
  return e === t || (Re(e, "iterate", qn), /* @__PURE__ */ tt(t)) ? e : /* @__PURE__ */ Ct(t) ? /* @__PURE__ */ un(t) ? e.map((n) => Pn(ft(n))) : e.map(Pn) : e.map(ft);
}
function Co(t) {
  return Re(t = /* @__PURE__ */ ie(t), "iterate", qn), t;
}
const lh = (t) => Pn(ft(t));
function Lt(t) {
  return /* @__PURE__ */ Ct(t) ? /* @__PURE__ */ un(t) ? lh : Pn : ft;
}
const uh = {
  __proto__: null,
  [Symbol.iterator]() {
    return bi(this, Symbol.iterator, Lt(this));
  },
  concat(...t) {
    return Fn(this).concat(
      ...t.map((e) => q(e) ? Fn(e) : e)
    );
  },
  entries() {
    const t = Lt(this);
    return bi(this, "entries", (e) => (e[1] = t(e[1]), e));
  },
  every(t, e) {
    return Mt(this, "every", t, e, void 0, arguments);
  },
  filter(t, e) {
    return Mt(
      this,
      "filter",
      t,
      e,
      (n) => n.map(Lt(this)),
      arguments
    );
  },
  find(t, e) {
    return Mt(
      this,
      "find",
      t,
      e,
      // only the found item is wrapped, so read the flags only then
      (n) => Lt(this)(n),
      arguments
    );
  },
  findIndex(t, e) {
    return Mt(this, "findIndex", t, e, void 0, arguments);
  },
  findLast(t, e) {
    return Mt(
      this,
      "findLast",
      t,
      e,
      // only the found item is wrapped, so read the flags only then
      (n) => Lt(this)(n),
      arguments
    );
  },
  findLastIndex(t, e) {
    return Mt(this, "findLastIndex", t, e, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(t, e) {
    return Mt(this, "forEach", t, e, void 0, arguments);
  },
  includes(...t) {
    return vi(this, "includes", t);
  },
  indexOf(...t) {
    return vi(this, "indexOf", t);
  },
  join(t) {
    return Fn(this).join(t);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...t) {
    return vi(this, "lastIndexOf", t);
  },
  map(t, e) {
    return Mt(this, "map", t, e, void 0, arguments);
  },
  pop() {
    return ir(this, "pop");
  },
  push(...t) {
    return ir(this, "push", t);
  },
  reduce(t, ...e) {
    return ka(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return ka(this, "reduceRight", t, e);
  },
  shift() {
    return ir(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(t, e) {
    return Mt(this, "some", t, e, void 0, arguments);
  },
  splice(...t) {
    return ir(this, "splice", t);
  },
  toReversed() {
    return Fn(this).toReversed();
  },
  toSorted(t) {
    return Fn(this).toSorted(t);
  },
  toSpliced(...t) {
    return Fn(this).toSpliced(...t);
  },
  unshift(...t) {
    return ir(this, "unshift", t);
  },
  values() {
    return bi(this, "values", Lt(this));
  }
};
function bi(t, e, n) {
  const r = Co(t), s = r[e], i = s.call(r);
  if (r !== t && !/* @__PURE__ */ tt(t)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => Ca(i.next(), n), s !== Tl[e] && Object.defineProperties(o, {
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
    i._next = i.next, i.next = () => Ca(i._next(), n);
  }
  return i;
}
function Ca(t, e) {
  return t.done || (t.value = e(t.value)), t;
}
const Tl = Array.prototype;
function Mt(t, e, n, r, s, i) {
  const o = Co(t), a = o !== t && !/* @__PURE__ */ tt(t), c = o[e];
  if (c !== Tl[e]) {
    const m = c.apply(t, i);
    return a ? ft(m) : m;
  }
  let l = n;
  if (o !== t)
    if (a) {
      const m = Lt(t);
      l = function(I, A) {
        return n.call(this, m(I), A, t);
      };
    } else n.length > 2 && (l = function(m, I) {
      return n.call(this, m, I, t);
    });
  const f = c.call(o, l, r);
  return a && s ? s(f) : f;
}
function ka(t, e, n, r) {
  const s = Co(t), i = s !== t && !/* @__PURE__ */ tt(t);
  let o = n, a = !1;
  if (s !== t)
    if (i) {
      const l = Lt(t);
      a = r.length === 0, o = function(f, m, I) {
        return a && (a = !1, f = l(f)), n.call(this, f, l(m), I, t);
      };
    } else n.length > 3 && (o = function(l, f, m) {
      return n.call(this, l, f, m, t);
    });
  const c = s[e](o, ...r);
  return a ? Lt(t)(c) : c;
}
function vi(t, e, n) {
  const r = /* @__PURE__ */ ie(t);
  Re(r, "iterate", qn);
  const s = r[e](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Do(n[0]) ? (n[0] = /* @__PURE__ */ ie(n[0]), r[e](...n)) : s;
}
function ir(t, e, n = []) {
  xt(), So();
  const r = (/* @__PURE__ */ ie(t))[e].apply(t, n);
  return Ao(), Nt(), r;
}
const fh = /* @__PURE__ */ vo("__proto__,__v_isRef,__isVue"), Sl = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(At)
);
function hh(t) {
  At(t) || (t = String(t));
  const e = /* @__PURE__ */ ie(this);
  return Re(e, "has", t), e.hasOwnProperty(t);
}
class Al {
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
      return r === (s ? i ? Ih : kl : i ? Cl : Nl).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(r) ? e : void 0;
    const o = q(e);
    if (!s) {
      let c;
      if (o && (c = uh[n]))
        return c;
      if (n === "hasOwnProperty")
        return hh;
    }
    const a = Reflect.get(
      e,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Oe(e) ? e : r
    );
    if ((At(n) ? Sl.has(n) : fh(n)) || (s || Re(e, "get", n), i))
      return a;
    if (/* @__PURE__ */ Oe(a)) {
      const c = o && Io(n) ? a : a.value;
      return s && de(c) ? /* @__PURE__ */ Gi(c) : c;
    }
    return de(a) ? s ? /* @__PURE__ */ Gi(a) : /* @__PURE__ */ Po(a) : a;
  }
}
class xl extends Al {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, n, r, s) {
    let i = e[n];
    const o = q(e) && Io(n);
    if (!this._isShallow) {
      const l = /* @__PURE__ */ Ct(i);
      if (!/* @__PURE__ */ tt(r) && !/* @__PURE__ */ Ct(r) && (i = /* @__PURE__ */ ie(i), r = /* @__PURE__ */ ie(r)), !o && /* @__PURE__ */ Oe(i) && !/* @__PURE__ */ Oe(r))
        return l || (i.value = r), !0;
    }
    const a = o ? Number(n) < e.length : re(e, n), c = Reflect.set(
      e,
      n,
      r,
      /* @__PURE__ */ Oe(e) ? e : s
    );
    return e === /* @__PURE__ */ ie(s) && c && (a ? It(r, i) && $t(e, "set", n, r) : $t(e, "add", n, r)), c;
  }
  deleteProperty(e, n) {
    const r = re(e, n);
    e[n];
    const s = Reflect.deleteProperty(e, n);
    return s && r && $t(e, "delete", n, void 0), s;
  }
  has(e, n) {
    const r = Reflect.has(e, n);
    return (!At(n) || !Sl.has(n)) && Re(e, "has", n), r;
  }
  ownKeys(e) {
    return Re(
      e,
      "iterate",
      q(e) ? "length" : xn
    ), Reflect.ownKeys(e);
  }
}
class dh extends Al {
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
const ph = /* @__PURE__ */ new xl(), gh = /* @__PURE__ */ new dh(), mh = /* @__PURE__ */ new xl(!0);
const Ki = (t) => t, Jr = (t) => Reflect.getPrototypeOf(t);
function yh(t, e, n) {
  return function(...r) {
    const s = this.__v_raw, i = /* @__PURE__ */ ie(s), o = ln(i), a = t === "entries" || t === Symbol.iterator && o, c = t === "keys" && o, l = s[t](...r), f = n ? Ki : e ? Pn : ft;
    return !e && Re(
      i,
      "iterate",
      c ? Wi : xn
    ), Se(
      // inheriting all iterator properties
      Object.create(l),
      {
        // iterator protocol
        next() {
          const { value: m, done: I } = l.next();
          return I ? { value: m, done: I } : {
            value: a ? [f(m[0]), f(m[1])] : f(m),
            done: I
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
function _h(t, e) {
  const n = {
    get(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ ie(i), a = /* @__PURE__ */ ie(s);
      t || (It(s, a) && Re(o, "get", s), Re(o, "get", a));
      const { has: c } = Jr(o), l = e ? Ki : t ? Pn : ft;
      if (c.call(o, s))
        return l(i.get(s));
      if (c.call(o, a))
        return l(i.get(a));
      i !== o && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !t && Re(/* @__PURE__ */ ie(s), "iterate", xn), s.size;
    },
    has(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ ie(i), a = /* @__PURE__ */ ie(s);
      return t || (It(s, a) && Re(o, "has", s), Re(o, "has", a)), s === a ? i.has(s) : i.has(s) || i.has(a);
    },
    forEach(s, i) {
      const o = this, a = o.__v_raw, c = /* @__PURE__ */ ie(a), l = e ? Ki : t ? Pn : ft;
      return !t && Re(c, "iterate", xn), a.forEach((f, m) => s.call(i, l(f), l(m), o));
    }
  };
  return Se(
    n,
    t ? {
      add: Yr("add"),
      set: Yr("set"),
      delete: Yr("delete"),
      clear: Yr("clear")
    } : {
      add(s) {
        const i = /* @__PURE__ */ ie(this), o = Jr(i), a = /* @__PURE__ */ ie(s), c = !e && !/* @__PURE__ */ tt(s) && !/* @__PURE__ */ Ct(s) ? a : s;
        return o.has.call(i, c) || It(s, c) && o.has.call(i, s) || It(a, c) && o.has.call(i, a) || (i.add(c), $t(i, "add", c, c)), this;
      },
      set(s, i) {
        !e && !/* @__PURE__ */ tt(i) && !/* @__PURE__ */ Ct(i) && (i = /* @__PURE__ */ ie(i));
        const o = /* @__PURE__ */ ie(this), { has: a, get: c } = Jr(o);
        let l = a.call(o, s);
        l || (s = /* @__PURE__ */ ie(s), l = a.call(o, s));
        const f = c.call(o, s);
        return o.set(s, i), l ? It(i, f) && $t(o, "set", s, i) : $t(o, "add", s, i), this;
      },
      delete(s) {
        const i = /* @__PURE__ */ ie(this), { has: o, get: a } = Jr(i);
        let c = o.call(i, s);
        c || (s = /* @__PURE__ */ ie(s), c = o.call(i, s)), a && a.call(i, s);
        const l = i.delete(s);
        return c && $t(i, "delete", s, void 0), l;
      },
      clear() {
        const s = /* @__PURE__ */ ie(this), i = s.size !== 0, o = s.clear();
        return i && $t(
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
    n[s] = yh(s, t, e);
  }), n;
}
function ko(t, e) {
  const n = _h(t, e);
  return (r, s, i) => s === "__v_isReactive" ? !t : s === "__v_isReadonly" ? t : s === "__v_isShallow" ? e : s === "__v_raw" ? r : Reflect.get(
    re(n, s) && s in r ? n : r,
    s,
    i
  );
}
const bh = {
  get: /* @__PURE__ */ ko(!1, !1)
}, vh = {
  get: /* @__PURE__ */ ko(!1, !0)
}, wh = {
  get: /* @__PURE__ */ ko(!0, !1)
};
const Nl = /* @__PURE__ */ new WeakMap(), Cl = /* @__PURE__ */ new WeakMap(), kl = /* @__PURE__ */ new WeakMap(), Ih = /* @__PURE__ */ new WeakMap();
function Eh(t) {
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
function Po(t) {
  return /* @__PURE__ */ Ct(t) ? t : Ro(
    t,
    !1,
    ph,
    bh,
    Nl
  );
}
// @__NO_SIDE_EFFECTS__
function Th(t) {
  return Ro(
    t,
    !1,
    mh,
    vh,
    Cl
  );
}
// @__NO_SIDE_EFFECTS__
function Gi(t) {
  return Ro(
    t,
    !0,
    gh,
    wh,
    kl
  );
}
function Ro(t, e, n, r, s) {
  if (!de(t) || t.__v_raw && !(e && t.__v_isReactive) || t.__v_skip || !Object.isExtensible(t))
    return t;
  const i = s.get(t);
  if (i)
    return i;
  const o = Eh(qf(t));
  if (o === 0)
    return t;
  const a = new Proxy(
    t,
    o === 2 ? r : n
  );
  return s.set(t, a), a;
}
// @__NO_SIDE_EFFECTS__
function un(t) {
  return /* @__PURE__ */ Ct(t) ? /* @__PURE__ */ un(t.__v_raw) : !!(t && t.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ct(t) {
  return !!(t && t.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function tt(t) {
  return !!(t && t.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Do(t) {
  return t ? !!t.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ie(t) {
  const e = t && t.__v_raw;
  return e ? /* @__PURE__ */ ie(e) : t;
}
function Sh(t) {
  return !re(t, "__v_skip") && Object.isExtensible(t) && ll(t, "__v_skip", !0), t;
}
const ft = (t) => de(t) ? /* @__PURE__ */ Po(t) : t, Pn = (t) => de(t) ? /* @__PURE__ */ Gi(t) : t;
// @__NO_SIDE_EFFECTS__
function Oe(t) {
  return t ? t.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Ve(t) {
  return Ah(t, !1);
}
function Ah(t, e) {
  return /* @__PURE__ */ Oe(t) ? t : new xh(t, e);
}
class xh {
  constructor(e, n) {
    this.dep = new No(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? e : /* @__PURE__ */ ie(e), this._value = n ? e : ft(e), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(e) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ tt(e) || /* @__PURE__ */ Ct(e);
    e = r ? e : /* @__PURE__ */ ie(e), It(e, n) && (this._rawValue = e, this._value = r ? e : ft(e), this.dep.trigger());
  }
}
function cs(t) {
  return /* @__PURE__ */ Oe(t) ? t.value : t;
}
const Nh = {
  get: (t, e, n) => e === "__v_raw" ? t : cs(Reflect.get(t, e, n)),
  set: (t, e, n, r) => {
    const s = t[e];
    return /* @__PURE__ */ Oe(s) && !/* @__PURE__ */ Oe(n) ? (s.value = n, !0) : Reflect.set(t, e, n, r);
  }
};
function Pl(t) {
  return /* @__PURE__ */ un(t) ? t : new Proxy(t, Nh);
}
class Ch {
  constructor(e, n, r) {
    this.fn = e, this.setter = n, this._value = void 0, this.dep = new No(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ir - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ge !== this)
      return _l(this, !0), !0;
  }
  get value() {
    const e = this.dep.track();
    return wl(this), e && (e.version = this.dep.version), this._value;
  }
  set value(e) {
    this.setter && this.setter(e);
  }
}
// @__NO_SIDE_EFFECTS__
function kh(t, e, n = !1) {
  let r, s;
  return X(t) ? r = t : (r = t.get, s = t.set), new Ch(r, s, n);
}
const Xr = {}, Es = /* @__PURE__ */ new WeakMap();
let bn;
function Ph(t, e = !1, n = bn) {
  if (n) {
    let r = Es.get(n);
    r || Es.set(n, r = []), r.push(t);
  }
}
function Rh(t, e, n = he) {
  const { immediate: r, deep: s, once: i, scheduler: o, augmentJob: a, call: c, onStop: l } = n, f = (G) => s ? G : /* @__PURE__ */ tt(G) || s === !1 || s === 0 ? _t(G, 1) : _t(G);
  let m, I, A, w, T = !1, R = !1;
  if (/* @__PURE__ */ Oe(t) ? (I = () => t.value, T = /* @__PURE__ */ tt(t)) : /* @__PURE__ */ un(t) ? (I = () => f(t), T = !0) : q(t) ? (R = !0, T = t.some((G) => /* @__PURE__ */ un(G) || /* @__PURE__ */ tt(G)), I = () => t.map((G) => {
    if (/* @__PURE__ */ Oe(G))
      return G.value;
    if (/* @__PURE__ */ un(G))
      return f(G);
    if (X(G))
      return c ? c(G, 2) : G();
  })) : X(t) ? e ? I = c ? () => c(t, 2) : t : I = () => {
    if (A) {
      xt();
      try {
        A();
      } finally {
        Nt();
      }
    }
    const G = bn;
    bn = m;
    try {
      return c ? c(t, 3, [w]) : t(w);
    } finally {
      bn = G;
    }
  } : I = Et, e && s) {
    const G = I, p = s === !0 ? 1 / 0 : s;
    I = () => _t(G(), R ? p + 1 : p);
  }
  const F = gl(), L = () => {
    m.stop(), F && F.active && wo(F.effects, m);
  };
  let Y = !1;
  if (i && e) {
    const G = e;
    e = (...p) => {
      Y = !0;
      try {
        return G(...p);
      } finally {
        L();
      }
    };
  }
  let Z = R ? new Array(t.length).fill(Xr) : Xr;
  const se = (G) => {
    if (!(Y || !(m.flags & 1) || !m.dirty && !G))
      if (e) {
        const p = m.run();
        if (G || s || T || (R ? p.some((u, h) => It(u, Z[h])) : It(p, Z))) {
          const u = bn;
          xt();
          try {
            A && A(), bn = m;
            const h = [
              p,
              // pass undefined as the old value when it's changed for the first time
              Z === Xr ? void 0 : R && Z[0] === Xr ? [] : Z,
              w
            ];
            Z = p, c ? c(e, 3, h) : (
              // @ts-expect-error
              e(...h)
            );
          } finally {
            bn = u, Nt();
          }
        }
      } else
        m.run();
  };
  return a && a(se), m = new ml(I), m.scheduler = o ? () => o(se, !1) : se, w = (G) => Ph(G, !1, m), A = m.onStop = () => {
    const G = Es.get(m);
    if (G) {
      if (c)
        c(G, 4);
      else
        for (const p of G) p();
      Es.delete(m);
    }
  }, l && (m.onStop = () => {
    A(), l();
  }), e ? r ? se(!0) : Z = m.run() : o ? o(se.bind(null, !0), !0) : m.run(), L.pause = m.pause.bind(m), L.resume = m.resume.bind(m), L.stop = L, L;
}
function _t(t, e = 1 / 0, n) {
  if (e <= 0 || !de(t) || t.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(t) || 0) >= e))
    return t;
  if (n.set(t, e), e--, /* @__PURE__ */ Oe(t))
    _t(t.value, e, n);
  else if (q(t))
    if (/* @__PURE__ */ un(t) && !/* @__PURE__ */ Ct(t) && !/* @__PURE__ */ tt(t)) {
      const r = /* @__PURE__ */ ie(t);
      Re(r, "iterate", qn);
      for (let s = 0; s < r.length; s++) {
        const i = r[s];
        _t(/* @__PURE__ */ Oe(i) ? i : ft(i), e, n);
      }
    } else
      for (let r = 0; r < t.length; r++)
        _t(t[r], e, n);
  else if (Gn(t) || ln(t))
    t.forEach((r) => {
      _t(r, e, n);
    });
  else if (al(t)) {
    for (const s in t)
      _t(t[s], e, n);
    const r = /* @__PURE__ */ ie(t);
    for (const s of Object.getOwnPropertySymbols(r))
      Object.prototype.propertyIsEnumerable.call(r, s) && _t(t[s], e, n);
  }
  return t;
}
function Fr(t, e, n, r) {
  try {
    return r ? t(...r) : t();
  } catch (s) {
    ti(s, e, n);
  }
}
function ht(t, e, n, r) {
  if (X(t)) {
    const s = Fr(t, e, n, r);
    return s && il(s) && s.catch((i) => {
      ti(i, e, n, void 0, !0);
    }), s;
  }
  if (q(t)) {
    const s = [];
    for (let i = 0; i < t.length; i++)
      s.push(ht(t[i], e, n, r));
    return s;
  }
}
function ti(t, e, n, r = !0, s = !1) {
  const i = e ? e.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: a } = e && e.appContext.config || he;
  if (e) {
    let c = e.parent;
    const l = e.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; c; ) {
      const m = c.ec;
      if (m && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || c.scope.active)) {
        for (let I = 0; I < m.length; I++)
          if (m[I](t, l, f) === !1)
            return;
      }
      c = c.parent;
    }
    if (o) {
      xt(), Fr(o, null, 10, [
        t,
        l,
        f
      ]), Nt();
      return;
    }
  }
  Dh(t, n, i, r, a);
}
function Dh(t, e, n, r = !0, s = !1) {
  if (s)
    throw t;
  console.error(t);
}
const Le = [];
let ot = -1;
const bt = [];
let tn = null, jn = 0;
const Rl = /* @__PURE__ */ Promise.resolve();
let Ts = null;
function Oh(t) {
  const e = Ts || Rl;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function Vh(t) {
  let e = ot + 1, n = Le.length;
  for (; e < n; ) {
    const r = e + n >>> 1, s = Le[r], i = Er(s);
    i < t || i === t && s.flags & 2 ? e = r + 1 : n = r;
  }
  return e;
}
function Oo(t) {
  if (!(t.flags & 1)) {
    const e = Er(t), n = Le[Le.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= Er(n) ? Le.push(t) : Le.splice(Vh(e), 0, t), t.flags |= 1, Dl();
  }
}
function Dl() {
  Ts || (Ts = Rl.then(Ml));
}
function Mh(t) {
  if (!q(t))
    tn && t.id === -1 ? tn.splice(jn + 1, 0, t) : t.flags & 1 || (bt.push(t), t.flags |= 1);
  else
    for (let e = 0; e < t.length; e++)
      bt.push(t[e]);
  Dl();
}
function Ol(t, e, n, r = ot + 1) {
  for (; r < Le.length; r++) {
    const s = Le[r];
    if (s && s.flags & 2) {
      if (t && s.id !== t.uid || e !== void 0 && !(s.id >= e))
        continue;
      Le.splice(r, 1), r = t ? r - 1 : ot, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Vl(t, e, n = 0) {
  if (bt.length) {
    let r = bt, s = 0;
    if (e) {
      r = [];
      for (let o = 0; o < bt.length; o++) {
        const a = bt[o];
        (a.i !== void 0 ? !a.i || a.i.uid < n : e.has(a)) ? bt[s++] = a : r.push(a);
      }
    }
    const i = [...new Set(r)].sort((o, a) => Er(o) - Er(a));
    if (bt.length = s, tn) {
      for (let o = 0; o < i.length; o++)
        tn.push(i[o]);
      return;
    }
    for (tn = i, jn = 0; jn < tn.length; jn++) {
      const o = tn[jn];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    tn = null, jn = 0;
  }
}
let wi = !1;
function Uh(t, e) {
  if (wi) {
    t();
    return;
  }
  const n = e === void 0 ? void 0 : new Set(bt);
  t(), wi = !0;
  try {
    Ol(void 0, e), Vl(void 0, n, e);
  } finally {
    wi = !1;
  }
}
const Er = (t) => t.id == null ? t.flags & 2 ? -1 : 1 / 0 : t.id;
function Ml(t) {
  try {
    for (ot = 0; ot < Le.length; ot++) {
      const e = Le[ot];
      e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Fr(
        e,
        e.i,
        e.i ? 15 : 14
      ), e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; ot < Le.length; ot++) {
      const e = Le[ot];
      e && (e.flags &= -2);
    }
    ot = -1, Le.length = 0, Vl(), Ts = null, (Le.length || bt.length) && Ml();
  }
}
let et = null, Ul = null;
function Ss(t) {
  const e = et;
  return et = t, Ul = t && t.type.__scopeId || null, e;
}
function Lh(t, e = et, n) {
  if (!e || t._n)
    return t;
  const r = (...s) => {
    r._d && za(-1);
    const i = Ss(e), o = Nn.length;
    let a;
    try {
      a = t(...s);
    } finally {
      for (let c = Nn.length; c > o; c--) cu();
      Ss(i), r._d && za(1);
    }
    return a;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Pa(t, e) {
  if (et === null)
    return t;
  const n = ii(et), r = t.dirs || (t.dirs = []);
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    let o = i[0];
    const a = i[1], c = i[2], l = i[3] === void 0 ? he : i[3];
    o && (X(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && _t(a), r.push({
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
function yn(t, e, n, r) {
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
    o ? c.oldValue = o[a].value : r === "mounted" && c.oldValue !== void 0 && (c = Se({}, c, { oldValue: void 0 }));
    let l = c.dir[r];
    l && (xt(), ht(l, n, 8, [
      t.el,
      c,
      s,
      e
    ]), Nt());
  }
}
function Fh(t, e) {
  if (Fe) {
    let n = Fe.provides;
    const r = Fe.parent && Fe.parent.provides;
    r === n && (n = Fe.provides = Object.create(r)), n[t] = e;
  }
}
function ls(t, e, n = !1) {
  const r = $d();
  if (r || zn) {
    let s = zn ? zn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && t in s)
      return s[t];
    if (arguments.length > 1)
      return n && X(e) ? e.call(r && r.proxy) : e;
  }
}
const $h = /* @__PURE__ */ Symbol.for("v-scx"), jh = () => ls($h);
function Ii(t, e, n) {
  return Ll(t, e, n);
}
function Ll(t, e, n = he) {
  const { immediate: r, deep: s, flush: i, once: o } = n, a = Se({}, n), c = e && r || !e && i !== "post";
  let l;
  if (xr) {
    if (i === "sync") {
      const w = jh();
      l = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!c) {
      const w = () => {
      };
      return w.stop = Et, w.resume = Et, w.pause = Et, w;
    }
  }
  let f = Fe, m;
  if (f && gl() !== f.scope)
    if (f.scope.active) {
      const w = f.scope.run(() => new pl());
      w.run(
        () => oh(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, m && (m.i = null);
            })
          )
        )
      ), a.onStop = () => w.stop();
    } else
      f = null;
  a.call = (w, T, R) => ht(w, f, T, R);
  let I = !1;
  i === "post" ? a.scheduler = (w) => {
    w.i = f, Me(w, f && f.suspense);
  } : i !== "sync" && (I = !0, a.scheduler = (w, T) => {
    T ? w() : Oo(w);
  }), a.augmentJob = (w) => {
    m = w, e && (w.flags |= 4), I && (w.flags |= 2, f && (w.id = f.uid, w.i = f));
  };
  const A = Rh(t, e, a);
  return xr && (l ? l.push(A) : c && A()), A;
}
function Bh(t, e, n) {
  const r = this.proxy, s = ve(t) ? t.includes(".") ? Fl(r, t) : () => r[t] : t.bind(r, r);
  let i;
  X(e) ? i = e : (i = e.handler, n = e);
  const o = $r(this), a = Ll(s, i.bind(r), n);
  return o(), a;
}
function Fl(t, e) {
  const n = e.split(".");
  return () => {
    let r = t;
    for (let s = 0; s < n.length && r; s++)
      r = r[n[s]];
    return r;
  };
}
const en = /* @__PURE__ */ new WeakMap(), $l = /* @__PURE__ */ Symbol("_vte"), ni = (t) => t.__isTeleport, In = (t) => t && (t.disabled || t.disabled === ""), Hh = (t) => t && (t.defer || t.defer === ""), Ra = (t) => typeof SVGElement < "u" && t instanceof SVGElement, Da = (t) => typeof MathMLElement == "function" && t instanceof MathMLElement, qi = (t, e) => {
  const n = t && t.to;
  return ve(n) ? e ? e(n) : null : n;
}, zh = {
  name: "Teleport",
  __isTeleport: !0,
  process(t, e, n, r, s, i, o, a, c, l) {
    const {
      mc: f,
      pc: m,
      pbc: I,
      o: { insert: A, querySelector: w, createText: T, createComment: R, parentNode: F }
    } = l, L = In(e.props);
    let { dynamicChildren: Y } = e;
    const Z = (p, u, h) => {
      p.shapeFlag & 16 && f(
        p.children,
        u,
        h,
        s,
        i,
        o,
        a,
        c
      );
    }, se = (p = e) => {
      const u = In(p.props), h = p.target = qi(p.props, w), _ = Ji(h, p, T, A);
      h && (o !== "svg" && Ra(h) ? o = "svg" : o !== "mathml" && Da(h) && (o = "mathml"), s && s.isCE && (s.ce._teleportTargets || (s.ce._teleportTargets = /* @__PURE__ */ new Set())).add(h), u || (Z(p, h, _), ar(p, !1)));
    }, G = (p) => {
      const u = () => {
        if (en.get(p) === u) {
          if (en.delete(p), In(p.props)) {
            const h = F(p.el) || n;
            Z(p, h, p.anchor), ar(p, !0);
          }
          se(p);
        }
      };
      en.set(p, u), Me(u, i);
    };
    if (t == null) {
      const p = e.el = T(""), u = e.anchor = T("");
      if (A(p, n, r), A(u, n, r), Hh(e.props) || i && i.pendingBranch) {
        G(e);
        return;
      }
      L && (Z(e, n, u), ar(e, !0)), se();
    } else {
      e.el = t.el;
      const p = e.anchor = t.anchor, u = en.get(t);
      if (u) {
        u.flags |= 8, en.delete(t), G(e);
        return;
      }
      e.targetStart = t.targetStart;
      const h = e.target = t.target, _ = e.targetAnchor = t.targetAnchor, b = In(t.props), v = b ? n : h, g = b ? p : _;
      if (o === "svg" || Ra(h) ? o = "svg" : (o === "mathml" || Da(h)) && (o = "mathml"), Y ? (I(
        t.dynamicChildren,
        Y,
        v,
        s,
        i,
        o,
        a
      ), Lo(t, e, !0)) : c || m(
        t,
        e,
        v,
        g,
        s,
        i,
        o,
        a,
        !1
      ), L)
        b ? e.props && t.props && e.props.to !== t.props.to && (e.props.to = t.props.to) : Zr(
          e,
          n,
          p,
          l,
          1
        );
      else if ((e.props && e.props.to) !== (t.props && t.props.to)) {
        const Ne = qi(e.props, w);
        Ne && (e.target = Ne, Zr(
          e,
          Ne,
          null,
          l,
          0
        ));
      } else b && Zr(
        e,
        h,
        _,
        l,
        1
      );
      ar(e, L);
    }
  },
  remove(t, e, n, { um: r, o: { remove: s } }, i) {
    const {
      shapeFlag: o,
      children: a,
      anchor: c,
      targetStart: l,
      targetAnchor: f,
      target: m,
      props: I
    } = t, A = In(I), w = i || !A, T = en.get(t);
    if (T && (T.flags |= 8, en.delete(t)), m && (s(l), s(f)), i && s(c), !T && (A || m) && o & 16)
      for (let R = 0; R < a.length; R++) {
        const F = a[R];
        r(
          F,
          e,
          n,
          w,
          !!F.dynamicChildren
        );
      }
  },
  move: Zr,
  hydrate: Wh
};
function Zr(t, e, n, { o: { insert: r }, m: s }, i = 2) {
  i === 0 && (t.targetStart && r(t.targetStart, e, n), r(t.targetAnchor, e, n), n = t.targetAnchor);
  const { el: o, anchor: a, shapeFlag: c, children: l, props: f } = t, m = i === 2;
  if (m && r(o, e, n), !en.has(t) && (!m || In(f)) && c & 16)
    for (let I = 0; I < l.length; I++)
      s(
        l[I],
        e,
        n,
        2
      );
  m && r(a, e, n);
}
function Wh(t, e, n, r, s, i, {
  o: { nextSibling: o, parentNode: a, querySelector: c, insert: l, createText: f }
}, m) {
  function I(R, F) {
    let L = F;
    for (; L; ) {
      if (L && L.nodeType === 8) {
        if (L.data === "teleport start anchor")
          e.targetStart = L;
        else if (L.data === "teleport anchor") {
          e.targetAnchor = L, R._lpa = e.targetAnchor && o(e.targetAnchor);
          break;
        }
      }
      L = o(L);
    }
  }
  function A(R, F) {
    F.anchor = m(
      o(R),
      F,
      a(R),
      n,
      r,
      s,
      i
    );
  }
  const w = e.target = qi(
    e.props,
    c
  ), T = In(e.props);
  if (w) {
    const R = w._lpa || w.firstChild;
    if (e.shapeFlag & 16)
      if (T)
        I(w, R), A(t, e), e.targetAnchor || Ji(
          w,
          e,
          f,
          l,
          // if target is the same as the main view, insert anchors before current node
          // to avoid hydrating mismatch
          a(t) === w ? t : null
        );
      else {
        e.anchor = o(t), I(w, R);
        const F = !!e.targetAnchor;
        F || Ji(w, e, f, l), m(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          F ? R && o(R) : null,
          e,
          w,
          n,
          r,
          s,
          i,
          e.targetAnchor
        );
      }
    ar(e, T);
  } else T && e.shapeFlag & 16 && (A(t, e), e.targetStart = t, e.targetAnchor = o(t));
  return e.anchor && o(e.anchor);
}
const Kh = zh;
function ar(t, e) {
  const n = t.ctx;
  n && n.ut && (e ? n.ut(t.el, t.anchor) : n.ut(t.targetStart, t.targetAnchor));
}
function Ji(t, e, n, r, s = null) {
  const i = e.targetStart = n(""), o = e.targetAnchor = n("");
  return i[$l] = o, t && (r(i, t, s), r(o, t, s)), o;
}
const Ei = /* @__PURE__ */ Symbol("_leaveCb");
function Gh(t) {
  let e = t[0];
  if (t.length > 1) {
    for (const n of t)
      if (n.type !== dt) {
        e = n;
        break;
      }
  }
  return e;
}
function jl(t) {
  if (!Vo(t))
    return ni(t.type) && t.children ? Gh(t.children) : t;
  if (t.component)
    return t.component.subTree;
  const { shapeFlag: e, children: n } = t;
  if (n) {
    if (e & 16)
      return n[0];
    if (e & 32 && X(n.default))
      return n.default();
  }
}
function pr(t, e) {
  if (t.shapeFlag & 6 && t.component) {
    t.transition = e;
    const n = t.component.subTree;
    pr(
      ni(n.type) && jl(n) || n,
      e
    );
  } else if (t.shapeFlag & 128) {
    const n = t.suspense;
    if (n) {
      const r = n.isHydrating ? n.pendingBranch : n.activeBranch;
      r && pr(r, e.clone(r));
    } else
      t.ssContent.transition = e.clone(t.ssContent), t.ssFallback.transition = e.clone(t.ssFallback);
  } else if (t.transition = e, t.type === Ee && q(t.children)) {
    const n = Yl(t.children, !1);
    n && pr(n, e);
  }
}
function Yi(t) {
  if (t.component)
    return Yi(t.component.subTree);
  if (t.type === Ee) {
    const e = q(t.children) && Yl(t.children, !1);
    return e ? Yi(e) : void 0;
  }
  if (t.type !== dt)
    return t;
}
// @__NO_SIDE_EFFECTS__
function qh(t, e) {
  return X(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Se({ name: t.name }, e, { setup: t })
  ) : t;
}
function Bl(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
function Oa(t, e) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(t, e)) && !n.configurable);
}
const As = /* @__PURE__ */ new WeakMap();
function gr(t, e, n, r, s = !1) {
  if (q(t)) {
    t.forEach(
      (T, R) => gr(
        T,
        e && (q(e) ? e[R] : e),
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
  const i = r.shapeFlag & 4 ? ii(r.component) : r.el, o = s ? null : i, { i: a, r: c } = t, l = e && e.r, f = a.refs === he ? a.refs = {} : a.refs, m = a.setupState, I = /* @__PURE__ */ ie(m), A = m === he ? sl : (T) => Oa(f, T) ? !1 : re(I, T), w = (T, R) => !(R && Oa(f, R));
  if (l != null && l !== c) {
    if (Va(e), ve(l))
      f[l] = null, A(l) && (m[l] = null);
    else if (/* @__PURE__ */ Oe(l)) {
      const T = e;
      w(l, T.k) && (l.value = null), T.k && (f[T.k] = null);
    }
  }
  if (X(c))
    Fr(c, a, 12, [o, f]);
  else {
    const T = ve(c), R = /* @__PURE__ */ Oe(c);
    if (T || R) {
      const F = () => {
        if (t.f) {
          const L = T ? A(c) ? m[c] : f[c] : w() || !t.k ? c.value : f[t.k];
          if (s)
            q(L) && wo(L, i);
          else if (q(L))
            L.includes(i) || L.push(i);
          else if (T)
            f[c] = [i], A(c) && (m[c] = f[c]);
          else {
            const Y = [i];
            w(c, t.k) && (c.value = Y), t.k && (f[t.k] = Y);
          }
        } else T ? (f[c] = o, A(c) && (m[c] = o)) : R && (w(c, t.k) && (c.value = o), t.k && (f[t.k] = o));
      };
      if (o) {
        const L = () => {
          F(), As.delete(t);
        };
        L.id = -1, As.set(t, L), Me(L, n);
      } else
        Va(t), F();
    }
  }
}
function Va(t) {
  const e = As.get(t);
  e && (e.flags |= 8, As.delete(t));
}
Qs().requestIdleCallback;
Qs().cancelIdleCallback;
const mr = (t) => !!t.type.__asyncLoader, Vo = (t) => t.type.__isKeepAlive;
function Jh(t, e) {
  Hl(t, "a", e);
}
function Yh(t, e) {
  Hl(t, "da", e);
}
function Hl(t, e, n = Fe) {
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
      Vo(s.parent.vnode) && Xh(r, e, n, s), s = s.parent;
  }
}
function Xh(t, e, n, r) {
  const s = Tr(
    e,
    t,
    r,
    !0
    /* prepend */
  ), i = Tr(
    "um",
    () => wo(r[e], s),
    n
  );
  i.flags = 16;
}
function Tr(t, e, n = Fe, r = !1) {
  if (n) {
    const s = n[t] || (n[t] = []), i = e.__weh || (e.__weh = (...o) => {
      xt();
      const a = $r(n), c = ht(e, n, t, o);
      return a(), Nt(), c;
    });
    return r ? s.unshift(i) : s.push(i), i;
  }
}
const Jt = (t) => (e, n = Fe) => {
  (!xr || t === "sp") && Tr(t, (...r) => e(...r), n);
}, Zh = Jt("bm"), zl = Jt("m"), Qh = Jt(
  "bu"
), ed = Jt("u"), Wl = Jt(
  "bum"
), td = Jt("um"), nd = Jt(
  "sp"
), rd = Jt("rtg"), sd = Jt("rtc");
function id(t, e = Fe) {
  Tr("ec", t, e);
}
const od = /* @__PURE__ */ Symbol.for("v-ndc"), Xi = (t) => t ? du(t) ? ii(t) : Xi(t.parent) : null, yr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Se(/* @__PURE__ */ Object.create(null), {
    $: (t) => t,
    $el: (t) => t.vnode.el,
    $data: (t) => t.data,
    $props: (t) => t.props,
    $attrs: (t) => t.attrs,
    $slots: (t) => t.slots,
    $refs: (t) => t.refs,
    $parent: (t) => Xi(t.parent),
    $root: (t) => Xi(t.root),
    $host: (t) => t.ce,
    $emit: (t) => t.emit,
    $options: (t) => Gl(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      Oo(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = Oh.bind(t.proxy)),
    $watch: (t) => Bh.bind(t)
  })
), Ti = (t, e) => t !== he && !t.__isScriptSetup && re(t, e), ad = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: i, accessCache: o, type: a, appContext: c } = t;
    if (e[0] !== "$") {
      const I = o[e];
      if (I !== void 0)
        switch (I) {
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
        if (Ti(r, e))
          return o[e] = 1, r[e];
        if (s !== he && re(s, e))
          return o[e] = 2, s[e];
        if (re(i, e))
          return o[e] = 3, i[e];
        if (n !== he && re(n, e))
          return o[e] = 4, n[e];
        Zi && (o[e] = 0);
      }
    }
    const l = yr[e];
    let f, m;
    if (l)
      return e === "$attrs" && Re(t.attrs, "get", ""), l(t);
    if (
      // css module (injected by vue-loader)
      (f = a.__cssModules) && (f = f[e])
    )
      return f;
    if (n !== he && re(n, e))
      return o[e] = 4, n[e];
    if (
      // global properties
      m = c.config.globalProperties, re(m, e)
    )
      return m[e];
  },
  set({ _: t }, e, n) {
    const { data: r, setupState: s, ctx: i } = t;
    return Ti(s, e) ? (s[e] = n, !0) : r !== he && re(r, e) ? (r[e] = n, !0) : re(t.props, e) || e[0] === "$" && e.slice(1) in t ? !1 : (i[e] = n, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: n, ctx: r, appContext: s, props: i, type: o }
  }, a) {
    let c;
    return !!(n[a] || t !== he && a[0] !== "$" && re(t, a) || Ti(e, a) || re(i, a) || re(r, a) || re(yr, a) || re(s.config.globalProperties, a) || (c = o.__cssModules) && c[a]);
  },
  defineProperty(t, e, n) {
    return n.get != null ? t._.accessCache[e] = 0 : re(n, "value") && this.set(t, e, n.value, null), Reflect.defineProperty(t, e, n);
  }
};
function Ma(t) {
  return q(t) ? t.reduce(
    (e, n) => (e[n] = null, e),
    {}
  ) : t;
}
let Zi = !0;
function cd(t) {
  const e = Gl(t), n = t.proxy, r = t.ctx;
  Zi = !1, e.beforeCreate && Ua(e.beforeCreate, t, "bc");
  const {
    // state
    data: s,
    computed: i,
    methods: o,
    watch: a,
    provide: c,
    inject: l,
    // lifecycle
    created: f,
    beforeMount: m,
    mounted: I,
    beforeUpdate: A,
    updated: w,
    activated: T,
    deactivated: R,
    beforeDestroy: F,
    beforeUnmount: L,
    destroyed: Y,
    unmounted: Z,
    render: se,
    renderTracked: G,
    renderTriggered: p,
    errorCaptured: u,
    serverPrefetch: h,
    // public API
    expose: _,
    inheritAttrs: b,
    // assets
    components: v,
    directives: g,
    filters: Ne
  } = e;
  if (l && ld(l, r, null), o)
    for (const ce in o) {
      const oe = o[ce];
      X(oe) && (r[ce] = oe.bind(n));
    }
  if (s) {
    const ce = s.call(n, n);
    de(ce) && (t.data = /* @__PURE__ */ Po(ce));
  }
  if (Zi = !0, i)
    for (const ce in i) {
      const oe = i[ce], be = X(oe) ? oe.bind(n, n) : X(oe.get) ? oe.get.bind(n, n) : Et, Dt = !X(oe) && X(oe.set) ? oe.set.bind(n) : Et, st = hs({
        get: be,
        set: Dt
      });
      Object.defineProperty(r, ce, {
        enumerable: !0,
        configurable: !0,
        get: () => st.value,
        set: (Be) => st.value = Be
      });
    }
  if (a)
    for (const ce in a)
      Kl(a[ce], r, n, ce);
  if (c) {
    const ce = X(c) ? c.call(n) : c;
    Reflect.ownKeys(ce).forEach((oe) => {
      Fh(oe, ce[oe]);
    });
  }
  f && Ua(f, t, "c");
  function _e(ce, oe) {
    q(oe) ? oe.forEach((be) => ce(be.bind(n))) : oe && ce(oe.bind(n));
  }
  if (_e(Zh, m), _e(zl, I), _e(Qh, A), _e(ed, w), _e(Jh, T), _e(Yh, R), _e(id, u), _e(sd, G), _e(rd, p), _e(Wl, L), _e(td, Z), _e(nd, h), q(_))
    if (_.length) {
      const ce = t.exposed || (t.exposed = {});
      _.forEach((oe) => {
        Object.defineProperty(ce, oe, {
          get: () => n[oe],
          set: (be) => n[oe] = be,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  se && t.render === Et && (t.render = se), b != null && (t.inheritAttrs = b), v && (t.components = v), g && (t.directives = g), h && Bl(t);
}
function ld(t, e, n = Et) {
  q(t) && (t = Qi(t));
  for (const r in t) {
    const s = t[r];
    let i;
    de(s) ? "default" in s ? i = ls(
      s.from || r,
      s.default,
      !0
    ) : i = ls(s.from || r) : i = ls(s), /* @__PURE__ */ Oe(i) ? Object.defineProperty(e, r, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : e[r] = i;
  }
}
function Ua(t, e, n) {
  ht(
    q(t) ? t.map((r) => r.bind(e.proxy)) : t.bind(e.proxy),
    e,
    n
  );
}
function Kl(t, e, n, r) {
  let s = r.includes(".") ? Fl(n, r) : () => n[r];
  if (ve(t)) {
    const i = e[t];
    X(i) && Ii(s, i);
  } else if (X(t))
    Ii(s, t.bind(n));
  else if (de(t))
    if (q(t))
      t.forEach((i) => Kl(i, e, n, r));
    else {
      const i = X(t.handler) ? t.handler.bind(n) : e[t.handler];
      X(i) && Ii(s, i, t);
    }
}
function Gl(t) {
  const e = t.type, { mixins: n, extends: r } = e, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = t.appContext, a = i.get(e);
  let c;
  return a ? c = a : !s.length && !n && !r ? c = e : (c = {}, s.length && s.forEach(
    (l) => xs(c, l, o, !0)
  ), xs(c, e, o)), de(e) && i.set(e, c), c;
}
function xs(t, e, n, r = !1) {
  const { mixins: s, extends: i } = e;
  i && xs(t, i, n, !0), s && s.forEach(
    (o) => xs(t, o, n, !0)
  );
  for (const o in e)
    if (!(r && o === "expose")) {
      const a = ud[o] || n && n[o];
      t[o] = a ? a(t[o], e[o]) : e[o];
    }
  return t;
}
const ud = {
  data: La,
  props: Fa,
  emits: Fa,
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
  watch: hd,
  // provide / inject
  provide: La,
  inject: fd
};
function La(t, e) {
  return e ? t ? function() {
    return Se(
      X(t) ? t.call(this, this) : t,
      X(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function fd(t, e) {
  return cr(Qi(t), Qi(e));
}
function Qi(t) {
  if (q(t)) {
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
  return t ? Se(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function Fa(t, e) {
  return t ? q(t) && q(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : Se(
    /* @__PURE__ */ Object.create(null),
    Ma(t),
    Ma(e ?? {})
  ) : e;
}
function hd(t, e) {
  if (!t) return e;
  if (!e) return t;
  const n = Se(/* @__PURE__ */ Object.create(null), t);
  for (const r in e)
    n[r] = Ue(t[r], e[r]);
  return n;
}
function ql() {
  return {
    app: null,
    config: {
      isNativeTag: sl,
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
let dd = 0;
function pd(t, e) {
  return function(r, s = null) {
    X(r) || (r = Se({}, r)), s != null && !de(s) && (s = null);
    const i = ql(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let c = !1;
    const l = i.app = {
      _uid: dd++,
      _component: r,
      _props: s,
      _container: null,
      _context: i,
      _instance: null,
      version: Kd,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...m) {
        return o.has(f) || (f && X(f.install) ? (o.add(f), f.install(l, ...m)) : X(f) && (o.add(f), f(l, ...m))), l;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), l;
      },
      component(f, m) {
        return m ? (i.components[f] = m, l) : i.components[f];
      },
      directive(f, m) {
        return m ? (i.directives[f] = m, l) : i.directives[f];
      },
      mount(f, m, I) {
        if (!c) {
          const A = l._ceVNode || qt(r, s);
          return A.appContext = i, I === !0 ? I = "svg" : I === !1 && (I = void 0), t(A, f, I), c = !0, l._container = f, f.__vue_app__ = l, ii(A.component);
        }
      },
      onUnmount(f) {
        a.push(f);
      },
      unmount() {
        c && (ht(
          a,
          l._instance,
          16
        ), t(null, l._container), delete l._container.__vue_app__);
      },
      provide(f, m) {
        return i.provides[f] = m, l;
      },
      runWithContext(f) {
        const m = zn;
        zn = l;
        try {
          return f();
        } finally {
          zn = m;
        }
      }
    };
    return l;
  };
}
let zn = null;
const gd = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${ct(e)}Modifiers`] || t[`${Ln(e)}Modifiers`];
function md(t, e, ...n) {
  if (t.isUnmounted) return;
  const r = t.vnode.props || he;
  let s = n;
  const i = e.startsWith("update:"), o = i && gd(r, e.slice(7));
  o && (o.trim && (s = n.map((f) => ve(f) ? f.trim() : f)), o.number && (s = s.map(Eo)));
  let a, c = r[a = mi(e)] || // also try camelCase event handler (#2249)
  r[a = mi(ct(e))];
  !c && i && (c = r[a = mi(Ln(e))]), c && ht(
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
    t.emitted[a] = !0, ht(
      l,
      t,
      6,
      s
    );
  }
}
const yd = /* @__PURE__ */ new WeakMap();
function Jl(t, e, n = !1) {
  const r = n ? yd : e.emitsCache, s = r.get(t);
  if (s !== void 0)
    return s;
  const i = t.emits;
  let o = {}, a = !1;
  if (!X(t)) {
    const c = (l) => {
      const f = Jl(l, e, !0);
      f && (a = !0, Se(o, f));
    };
    !n && e.mixins.length && e.mixins.forEach(c), t.extends && c(t.extends), t.mixins && t.mixins.forEach(c);
  }
  return !i && !a ? (de(t) && r.set(t, null), null) : (q(i) ? i.forEach((c) => o[c] = null) : Se(o, i), de(t) && r.set(t, o), o);
}
function ri(t, e) {
  return !t || !Ys(e) ? !1 : (e = e.slice(2), e = e === "Once" ? e : e.replace(/Once$/, ""), re(t, e[0].toLowerCase() + e.slice(1)) || re(t, Ln(e)) || re(t, e));
}
function $a(t) {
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
    renderCache: f,
    props: m,
    data: I,
    setupState: A,
    ctx: w,
    inheritAttrs: T
  } = t, R = Ss(t);
  let F, L;
  try {
    if (n.shapeFlag & 4) {
      const Z = s || r, se = Z;
      F = vt(
        l.call(
          se,
          Z,
          f,
          m,
          A,
          I,
          w
        )
      ), L = a;
    } else {
      const Z = e;
      F = vt(
        Z.length > 1 ? Z(
          m,
          { attrs: a, slots: o, emit: c }
        ) : Z(
          m,
          null
        )
      ), L = e.props ? a : _d(a);
    }
  } catch (Z) {
    Nn.length = 0, ti(Z, t, 1), F = qt(dt);
  }
  let Y = F;
  if (L && T !== !1) {
    const Z = Object.keys(L), { shapeFlag: se } = Y;
    Z.length && se & 7 && (i && Z.some(Xs) && (L = bd(
      L,
      i
    )), Y = Jn(Y, L, !1, !0));
  }
  if (n.dirs && (Y = Jn(Y, null, !1, !0), Y.dirs = Y.dirs ? Y.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const Z = ni(Y.type) && jl(Y) || Y;
    pr(Z, n.transition);
  }
  return F = Y, Ss(R), F;
}
function Yl(t, e = !0) {
  let n;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (Fo(s)) {
      if (s.type !== dt || s.children === "v-if") {
        if (n)
          return;
        n = s;
      }
    } else
      return;
  }
  return n;
}
const _d = (t) => {
  let e;
  for (const n in t)
    (n === "class" || n === "style" || Ys(n)) && ((e || (e = {}))[n] = t[n]);
  return e;
}, bd = (t, e) => {
  const n = {};
  for (const r in t)
    (!Xs(r) || !(r.slice(9) in e)) && (n[r] = t[r]);
  return n;
};
function vd(t, e, n) {
  const { props: r, children: s, component: i } = t, { props: o, children: a, patchFlag: c } = e, l = i.emitsOptions;
  if (e.dirs || e.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return r ? ja(r, o, l) : !!o;
    if (c & 8) {
      const f = e.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        const I = f[m];
        if (Xl(o, r, I) && !ri(l, I))
          return !0;
      }
    }
  } else
    return (s || a) && (!a || !a.$stable) ? !0 : r === o ? !1 : r ? o ? ja(r, o, l) : !0 : !!o;
  return !1;
}
function ja(t, e, n) {
  const r = Object.keys(e);
  if (r.length !== Object.keys(t).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const i = r[s];
    if (!re(t, i) || Xl(e, t, i) && !ri(n, i))
      return !0;
  }
  return !1;
}
function Xl(t, e, n) {
  const r = t[n], s = e[n];
  return n === "style" && de(r) && de(s) ? !tr(r, s) : r !== s;
}
function wd({ vnode: t, parent: e, suspense: n }, r) {
  for (; e; ) {
    const s = e.subTree;
    if (s.suspense && s.suspense.activeBranch === t && (s.suspense.vnode.el = s.el = r, t = s), s === t)
      (t = e.vnode).el = r, e = e.parent;
    else
      break;
  }
  n && n.activeBranch === t && (n.vnode.el = r);
}
const Zl = {}, Ql = () => Object.create(Zl), eu = (t) => Object.getPrototypeOf(t) === Zl;
function Id(t, e, n, r = !1) {
  const s = {}, i = Ql();
  t.propsDefaults = /* @__PURE__ */ Object.create(null), tu(t, e, s, i);
  for (const o in t.propsOptions[0])
    o in s || (s[o] = void 0);
  n ? t.props = r ? s : /* @__PURE__ */ Th(s) : t.type.props ? t.props = s : t.props = i, t.attrs = i;
}
function Ed(t, e, n, r) {
  const {
    props: s,
    attrs: i,
    vnode: { patchFlag: o }
  } = t, a = /* @__PURE__ */ ie(s), [c] = t.propsOptions;
  let l = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = t.vnode.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        let I = f[m];
        if (ri(t.emitsOptions, I))
          continue;
        const A = e[I];
        if (c)
          if (re(i, I))
            A !== i[I] && (i[I] = A, l = !0);
          else {
            const w = ct(I);
            s[w] = eo(
              c,
              a,
              w,
              A,
              t,
              !1
            );
          }
        else
          A !== i[I] && (i[I] = A, l = !0);
      }
    }
  } else {
    tu(t, e, s, i) && (l = !0);
    let f;
    for (const m in a)
      (!e || // for camelCase
      !re(e, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ln(m)) === m || !re(e, f))) && (c ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[f] !== void 0) && (s[m] = eo(
        c,
        a,
        m,
        void 0,
        t,
        !0
      )) : delete s[m]);
    if (i !== a)
      for (const m in i)
        (!e || !re(e, m)) && (delete i[m], l = !0);
  }
  l && $t(t.attrs, "set", "");
}
function tu(t, e, n, r) {
  const [s, i] = t.propsOptions;
  let o = !1, a;
  if (e)
    for (let c in e) {
      if (fr(c))
        continue;
      const l = e[c];
      let f;
      s && re(s, f = ct(c)) ? !i || !i.includes(f) ? n[f] = l : (a || (a = {}))[f] = l : ri(t.emitsOptions, c) || (!(c in r) || l !== r[c]) && (r[c] = l, o = !0);
    }
  if (i) {
    const c = /* @__PURE__ */ ie(n), l = a || he;
    for (let f = 0; f < i.length; f++) {
      const m = i[f];
      n[m] = eo(
        s,
        c,
        m,
        l[m],
        t,
        !re(l, m)
      );
    }
  }
  return o;
}
function eo(t, e, n, r, s, i) {
  const o = t[n];
  if (o != null) {
    const a = re(o, "default");
    if (a && r === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && X(c)) {
        const { propsDefaults: l } = s;
        if (n in l)
          r = l[n];
        else {
          const f = $r(s);
          r = l[n] = c.call(
            null,
            e
          ), f();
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
    ] && (r === "" || r === Ln(n)) && (r = !0));
  }
  return r;
}
const Td = /* @__PURE__ */ new WeakMap();
function nu(t, e, n = !1) {
  const r = n ? Td : e.propsCache, s = r.get(t);
  if (s)
    return s;
  const i = t.props, o = {}, a = [];
  let c = !1;
  if (!X(t)) {
    const f = (m) => {
      c = !0;
      const [I, A] = nu(m, e, !0);
      Se(o, I), A && a.push(...A);
    };
    !n && e.mixins.length && e.mixins.forEach(f), t.extends && f(t.extends), t.mixins && t.mixins.forEach(f);
  }
  if (!i && !c)
    return de(t) && r.set(t, Tn), Tn;
  if (q(i))
    for (let f = 0; f < i.length; f++) {
      const m = ct(i[f]);
      Ba(m) && (o[m] = he);
    }
  else if (i)
    for (const f in i) {
      const m = ct(f);
      if (Ba(m)) {
        const I = i[f], A = o[m] = q(I) || X(I) ? { type: I } : Se({}, I), w = A.type;
        let T = !1, R = !0;
        if (q(w))
          for (let F = 0; F < w.length; ++F) {
            const L = w[F], Y = X(L) && L.name;
            if (Y === "Boolean") {
              T = !0;
              break;
            } else Y === "String" && (R = !1);
          }
        else
          T = X(w) && w.name === "Boolean";
        A[
          0
          /* shouldCast */
        ] = T, A[
          1
          /* shouldCastTrue */
        ] = R, (T || re(A, "default")) && a.push(m);
      }
    }
  const l = [o, a];
  return de(t) && r.set(t, l), l;
}
function Ba(t) {
  return t[0] !== "$" && !fr(t);
}
const Mo = (t) => t === "_" || t === "_ctx" || t === "$stable", Uo = (t) => q(t) ? t.map(vt) : [vt(t)], Sd = (t, e, n) => {
  if (e._n)
    return e;
  const r = Lh((...s) => Uo(e(...s)), n);
  return r._c = !1, r;
}, ru = (t, e, n) => {
  const r = t._ctx;
  for (const s in t) {
    if (Mo(s)) continue;
    const i = t[s];
    if (X(i))
      e[s] = Sd(s, i, r);
    else if (i != null) {
      const o = Uo(i);
      e[s] = () => o;
    }
  }
}, su = (t, e) => {
  const n = Uo(e);
  t.slots.default = () => n;
}, iu = (t, e, n) => {
  for (const r in e)
    (n || !Mo(r)) && (t[r] = e[r]);
}, Ad = (t, e, n) => {
  const r = t.slots = Ql();
  if (t.vnode.shapeFlag & 32) {
    const s = e._;
    s ? (iu(r, e, n), n && ll(r, "_", s, !0)) : ru(e, r);
  } else e && su(t, e);
}, xd = (t, e, n) => {
  const { vnode: r, slots: s } = t;
  let i = !0, o = he;
  if (r.shapeFlag & 32) {
    const a = e._;
    a ? n && a === 1 ? i = !1 : iu(s, e, n) : (i = !e.$stable, ru(e, s)), o = e;
  } else e && (su(t, e), o = { default: 1 });
  if (i)
    for (const a in s)
      !Mo(a) && o[a] == null && delete s[a];
}, Me = Dd;
function Nd(t) {
  return Cd(t);
}
function Cd(t, e) {
  const n = Qs();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: s,
    patchProp: i,
    createElement: o,
    createText: a,
    createComment: c,
    setText: l,
    setElementText: f,
    parentNode: m,
    nextSibling: I,
    setScopeId: A = Et,
    insertStaticContent: w
  } = t, T = (d, y, E, C = null, S = null, x = null, M = void 0, V = null, O = !!y.dynamicChildren) => {
    if (d === y)
      return;
    d && !or(d, y) && (C = Ot(d), Be(d, S, x, !0), d = null), y.patchFlag === -2 && (O = !1, y.dynamicChildren = null), y.dynamicChildren && d && d.dynamicChildren && d.dynamicChildren.hasOnce && (y.dynamicChildren === Tn && (y.dynamicChildren = []), y.dynamicChildren.hasOnce = !0);
    const { type: N, ref: $, shapeFlag: U } = y;
    switch (N) {
      case si:
        R(d, y, E, C);
        break;
      case dt:
        F(d, y, E, C);
        break;
      case us:
        d == null && L(y, E, C, M);
        break;
      case Ee:
        v(
          d,
          y,
          E,
          C,
          S,
          x,
          M,
          V,
          O
        );
        break;
      default:
        U & 1 ? se(
          d,
          y,
          E,
          C,
          S,
          x,
          M,
          V,
          O
        ) : U & 6 ? g(
          d,
          y,
          E,
          C,
          S,
          x,
          M,
          V,
          O
        ) : (U & 64 || U & 128) && N.process(
          d,
          y,
          E,
          C,
          S,
          x,
          M,
          V,
          O,
          Zt
        );
    }
    $ != null && S ? gr($, d && d.ref, x, y || d, !y) : $ == null && d && d.ref != null && gr(d.ref, null, x, d, !0);
  }, R = (d, y, E, C) => {
    if (d == null)
      r(
        y.el = a(y.children),
        E,
        C
      );
    else {
      const S = y.el = d.el;
      y.children !== d.children && l(S, y.children);
    }
  }, F = (d, y, E, C) => {
    d == null ? r(
      y.el = c(y.children || ""),
      E,
      C
    ) : y.el = d.el;
  }, L = (d, y, E, C) => {
    [d.el, d.anchor] = w(
      d.children,
      y,
      E,
      C,
      d.el,
      d.anchor
    );
  }, Y = ({ el: d, anchor: y }, E, C) => {
    let S;
    for (; d && d !== y; )
      S = I(d), r(d, E, C), d = S;
    r(y, E, C);
  }, Z = ({ el: d, anchor: y }) => {
    let E;
    for (; d && d !== y; )
      E = I(d), s(d), d = E;
    s(y);
  }, se = (d, y, E, C, S, x, M, V, O) => {
    if (y.type === "svg" ? M = "svg" : y.type === "math" && (M = "mathml"), d == null)
      G(
        y,
        E,
        C,
        S,
        x,
        M,
        V,
        O
      );
    else {
      const N = d.el && d.el._isVueCE ? d.el : null;
      try {
        N && N._beginPatch(), h(
          d,
          y,
          S,
          x,
          M,
          V,
          O
        );
      } finally {
        N && N._endPatch();
      }
    }
  }, G = (d, y, E, C, S, x, M, V) => {
    let O, N;
    const { props: $, shapeFlag: U, transition: j, dirs: k } = d;
    if (O = d.el = o(
      d.type,
      x,
      $ && $.is,
      $
    ), U & 8 ? f(O, d.children) : U & 16 && u(
      d.children,
      O,
      null,
      C,
      S,
      Si(d, x),
      M,
      V
    ), k && yn(d, null, C, "created"), p(O, d, d.scopeId, M, C), $) {
      for (const B in $)
        B !== "value" && !fr(B) && i(O, B, null, $[B], x, C);
      "value" in $ && i(O, "value", null, $.value, x), (N = $.onVnodeBeforeMount) && mt(N, C, d);
    }
    k && yn(d, null, C, "beforeMount");
    const P = kd(S, j);
    P ? j.beforeEnter(O) : j && !j.persisted && (O[Rd] = !0), r(O, y, E), ((N = $ && $.onVnodeMounted) || P || k) && Me(() => {
      N && mt(N, C, d), P && j.enter(O), k && yn(d, null, C, "mounted");
    }, S);
  }, p = (d, y, E, C, S) => {
    if (E && A(d, E), C)
      for (let x = 0; x < C.length; x++)
        A(d, C[x]);
    if (S) {
      let x = S.subTree;
      if (y === x || au(x.type) && (x.ssContent === y || x.ssFallback === y)) {
        const M = S.vnode;
        p(
          d,
          M,
          M.scopeId,
          M.slotScopeIds,
          S.parent
        );
      }
    }
  }, u = (d, y, E, C, S, x, M, V, O = 0) => {
    for (let N = O; N < d.length; N++) {
      const $ = d[N] = V ? wt(d[N]) : vt(d[N]);
      T(
        null,
        $,
        y,
        E,
        C,
        S,
        x,
        M,
        V
      );
    }
  }, h = (d, y, E, C, S, x, M) => {
    const V = y.el = d.el;
    let { patchFlag: O, dynamicChildren: N, dirs: $ } = y;
    O |= d.patchFlag & 16;
    const U = d.props || he, j = y.props || he;
    let k;
    if (E && _n(E, !1), (k = j.onVnodeBeforeUpdate) && mt(k, E, y, d), $ && yn(y, d, E, "beforeUpdate"), E && _n(E, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    N && (!d.dynamicChildren || d.dynamicChildren.length !== N.length) && (O = 0, M = !1, N = null), (U.innerHTML && j.innerHTML == null || U.textContent && j.textContent == null) && f(V, ""), N ? _(
      d.dynamicChildren,
      N,
      V,
      E,
      C,
      Si(y, S),
      x
    ) : M || oe(
      d,
      y,
      V,
      null,
      E,
      C,
      Si(y, S),
      x,
      !1
    ), O > 0) {
      if (O & 16)
        b(V, U, j, E, S);
      else if (O & 2 && U.class !== j.class && i(V, "class", null, j.class, S), O & 4 && i(V, "style", U.style, j.style, S), O & 8) {
        const P = y.dynamicProps;
        for (let B = 0; B < P.length; B++) {
          const te = P[B], le = U[te], pe = j[te];
          (pe !== le || te === "value") && i(V, te, le, pe, S, E);
        }
      }
      O & 1 && d.children !== y.children && f(V, y.children);
    } else !M && N == null && b(V, U, j, E, S);
    ((k = j.onVnodeUpdated) || $) && Me(() => {
      k && mt(k, E, y, d), $ && yn(y, d, E, "updated");
    }, C);
  }, _ = (d, y, E, C, S, x, M) => {
    for (let V = 0; V < y.length; V++) {
      const O = d[V], N = y[V], $ = O.el || _r(O), U = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        $ && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (O.type === Ee || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !or(O, N) || // - In the case of a component, it could contain anything.
        O.shapeFlag & 198) ? m($) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          E
        )
      );
      T(
        O,
        N,
        U,
        null,
        C,
        S,
        x,
        M,
        !0
      );
    }
  }, b = (d, y, E, C, S) => {
    if (y !== E) {
      if (y !== he)
        for (const x in y)
          !fr(x) && !(x in E) && i(
            d,
            x,
            y[x],
            null,
            S,
            C
          );
      for (const x in E) {
        if (fr(x)) continue;
        const M = E[x], V = y[x];
        M !== V && x !== "value" && i(d, x, V, M, S, C);
      }
      "value" in E && i(d, "value", y.value, E.value, S);
    }
  }, v = (d, y, E, C, S, x, M, V, O) => {
    const N = y.el = d ? d.el : a(""), $ = y.anchor = d ? d.anchor : a("");
    let { patchFlag: U, dynamicChildren: j, slotScopeIds: k } = y;
    k && (V = V ? V.concat(k) : k), d == null ? (r(N, E, C), r($, E, C), u(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      y.children || [],
      E,
      $,
      S,
      x,
      M,
      V,
      O
    )) : U > 0 && U & 64 && j && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    d.dynamicChildren && d.dynamicChildren.length === j.length ? (_(
      d.dynamicChildren,
      j,
      E,
      S,
      x,
      M,
      V
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (y.key != null || S && y === S.subTree) && Lo(
      d,
      y,
      !0
      /* shallow */
    )) : oe(
      d,
      y,
      E,
      $,
      S,
      x,
      M,
      V,
      O
    );
  }, g = (d, y, E, C, S, x, M, V, O) => {
    y.slotScopeIds = V, d == null ? y.shapeFlag & 512 ? S.ctx.activate(
      y,
      E,
      C,
      M,
      O
    ) : Ne(
      y,
      E,
      C,
      S,
      x,
      M,
      O
    ) : pn(d, y, O);
  }, Ne = (d, y, E, C, S, x, M) => {
    const V = d.component = Fd(
      d,
      C,
      S
    );
    if (Vo(d) && (V.ctx.renderer = Zt), jd(V, !1, M), V.asyncDep) {
      if (S && S.registerDep(
        V,
        _e,
        M,
        x
      ), !d.el) {
        const O = V.subTree = qt(dt);
        F(null, O, y, E), d.placeholder = O.el;
      }
    } else
      _e(
        V,
        d,
        y,
        E,
        S,
        x,
        M
      );
  }, pn = (d, y, E) => {
    const C = y.component = d.component;
    if (vd(d, y, E))
      if (C.asyncDep && !C.asyncResolved) {
        y.el = d.el, y.placeholder = d.placeholder, ce(C, y, E);
        return;
      } else
        C.next = y, C.update();
    else
      y.el = d.el, y.placeholder = d.placeholder, C.vnode = y;
  }, _e = (d, y, E, C, S, x, M) => {
    const V = () => {
      if (d.isMounted) {
        let { next: U, bu: j, u: k, parent: P, vnode: B } = d;
        {
          const pt = ou(d);
          if (pt) {
            U && (U.el = B.el, ce(d, U, M)), pt.asyncDep.then(() => {
              const Vt = () => {
                d.job.flags & 8 || (S && S.pendingBranch ? Me(Vt, S) : N());
              };
              Vt.flags = 48, Me(Vt, S);
            });
            return;
          }
        }
        let te = U, le;
        _n(d, !1), U ? (U.el = B.el, ce(d, U, M)) : U = B, j && as(j), (le = U.props && U.props.onVnodeBeforeUpdate) && mt(le, P, U, B), _n(d, !0);
        const pe = $a(d), it = d.subTree;
        d.subTree = pe, T(
          it,
          pe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          m(
            it.el || _r(it)
          ),
          // anchor may have changed if it's in a fragment
          Ot(it),
          d,
          S,
          x
        ), U.el = pe.el, te === null && wd(d, pe.el), k && Me(k, S), (le = U.props && U.props.onVnodeUpdated) && Me(
          () => mt(le, P, U, B),
          S
        );
      } else {
        let U;
        const { el: j, props: k } = y, { bm: P, m: B, parent: te, root: le, type: pe } = d, it = mr(y);
        _n(d, !1), P && as(P), !it && (U = k && k.onVnodeBeforeMount) && mt(U, te, y), _n(d, !0);
        {
          le.ce && le.ce._hasShadowRoot() && le.ce._injectChildStyle(
            pe,
            d.parent ? d.parent.type : void 0
          );
          const pt = d.subTree = $a(d);
          T(
            null,
            pt,
            E,
            C,
            d,
            S,
            x
          ), y.el = pt.el;
        }
        if (B && Me(B, S), !it && (U = k && k.onVnodeMounted)) {
          const pt = y;
          Me(
            () => mt(U, te, pt),
            S
          );
        }
        (y.shapeFlag & 256 || te && mr(te.vnode) && te.vnode.shapeFlag & 256) && d.a && Me(d.a, S), d.isMounted = !0, y = E = C = null;
      }
    };
    d.scope.on();
    const O = d.effect = new ml(V);
    d.scope.off();
    const N = d.update = O.run.bind(O), $ = d.job = O.runIfDirty.bind(O);
    $.i = d, $.id = d.uid, O.scheduler = () => Oo($), _n(d, !0), N();
  }, ce = (d, y, E) => {
    y.component = d;
    const C = d.vnode.props;
    d.vnode = y, d.next = null, Ed(d, y.props, C, E), xd(d, y.children, E), xt(), Ol(d), Nt();
  }, oe = (d, y, E, C, S, x, M, V, O = !1) => {
    const N = d && d.children, $ = d ? d.shapeFlag : 0, U = y.children, { patchFlag: j, shapeFlag: k } = y;
    if (j > 0) {
      if (j & 128) {
        Dt(
          N,
          U,
          E,
          C,
          S,
          x,
          M,
          V,
          O
        );
        return;
      } else if (j & 256) {
        be(
          N,
          U,
          E,
          C,
          S,
          x,
          M,
          V,
          O
        );
        return;
      }
    }
    k & 8 ? ($ & 16 && Ce(N, S, x), U !== N && f(E, U)) : $ & 16 ? k & 16 ? Dt(
      N,
      U,
      E,
      C,
      S,
      x,
      M,
      V,
      O
    ) : Ce(N, S, x, !0) : ($ & 8 && f(E, ""), k & 16 && u(
      U,
      E,
      C,
      S,
      x,
      M,
      V,
      O
    ));
  }, be = (d, y, E, C, S, x, M, V, O) => {
    d = d || Tn, y = y || Tn;
    const N = d.length, $ = y.length, U = Math.min(N, $);
    let j;
    for (j = 0; j < U; j++) {
      const k = y[j] = O ? wt(y[j]) : vt(y[j]);
      T(
        d[j],
        k,
        E,
        null,
        S,
        x,
        M,
        V,
        O
      );
    }
    N > $ ? Ce(
      d,
      S,
      x,
      !0,
      !1,
      U
    ) : u(
      y,
      E,
      C,
      S,
      x,
      M,
      V,
      O,
      U
    );
  }, Dt = (d, y, E, C, S, x, M, V, O) => {
    let N = 0;
    const $ = y.length;
    let U = d.length - 1, j = $ - 1;
    for (; N <= U && N <= j; ) {
      const k = d[N], P = y[N] = O ? wt(y[N]) : vt(y[N]);
      if (or(k, P))
        T(
          k,
          P,
          E,
          null,
          S,
          x,
          M,
          V,
          O
        );
      else
        break;
      N++;
    }
    for (; N <= U && N <= j; ) {
      const k = d[U], P = y[j] = O ? wt(y[j]) : vt(y[j]);
      if (or(k, P))
        T(
          k,
          P,
          E,
          null,
          S,
          x,
          M,
          V,
          O
        );
      else
        break;
      U--, j--;
    }
    if (N > U) {
      if (N <= j) {
        const k = j + 1, P = k < $ ? y[k].el : C;
        for (; N <= j; )
          T(
            null,
            y[N] = O ? wt(y[N]) : vt(y[N]),
            E,
            P,
            S,
            x,
            M,
            V,
            O
          ), N++;
      }
    } else if (N > j)
      for (; N <= U; )
        Be(d[N], S, x, !0), N++;
    else {
      const k = N, P = N, B = /* @__PURE__ */ new Map();
      for (N = P; N <= j; N++) {
        const ze = y[N] = O ? wt(y[N]) : vt(y[N]);
        ze.key != null && B.set(ze.key, N);
      }
      let te, le = 0;
      const pe = j - P + 1;
      let it = !1, pt = 0;
      const Vt = new Array(pe);
      for (N = 0; N < pe; N++) Vt[N] = 0;
      for (N = k; N <= U; N++) {
        const ze = d[N];
        if (le >= pe) {
          Be(ze, S, x, !0);
          continue;
        }
        let gt;
        if (ze.key != null)
          gt = B.get(ze.key);
        else
          for (te = P; te <= j; te++)
            if (Vt[te - P] === 0 && or(ze, y[te])) {
              gt = te;
              break;
            }
        gt === void 0 ? Be(ze, S, x, !0) : (Vt[gt - P] = N + 1, gt >= pt ? pt = gt : it = !0, T(
          ze,
          y[gt],
          E,
          null,
          S,
          x,
          M,
          V,
          O
        ), le++);
      }
      const va = it ? Pd(Vt) : Tn;
      for (te = va.length - 1, N = pe - 1; N >= 0; N--) {
        const ze = P + N, gt = y[ze], wa = y[ze + 1], Ia = ze + 1 < $ ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          wa.el || _r(wa)
        ) : C;
        Vt[N] === 0 ? T(
          null,
          gt,
          E,
          Ia,
          S,
          x,
          M,
          V,
          O
        ) : it && (te < 0 || N !== va[te] ? st(gt, E, Ia, 2) : te--);
      }
    }
  }, st = (d, y, E, C, S = null) => {
    const { el: x, type: M, transition: V, children: O, shapeFlag: N } = d;
    if (N & 6) {
      st(d.component.subTree, y, E, C);
      return;
    }
    if (N & 128) {
      d.suspense.move(y, E, C);
      return;
    }
    if (N & 64) {
      M.move(d, y, E, Zt);
      return;
    }
    if (M === Ee) {
      r(x, y, E);
      for (let U = 0; U < O.length; U++)
        st(O[U], y, E, C);
      r(d.anchor, y, E);
      return;
    }
    if (M === us) {
      Y(d, y, E);
      return;
    }
    if (C !== 2 && N & 1 && V)
      if (C === 0)
        V.persisted && !x[Ei] ? r(x, y, E) : (V.beforeEnter(x), r(x, y, E), Me(() => V.enter(x), S));
      else {
        const { leave: U, delayLeave: j, afterLeave: k } = V, P = () => {
          d.ctx.isUnmounted ? s(x) : r(x, y, E);
        }, B = () => {
          const te = x._isLeaving || !!x[Ei];
          x._isLeaving && x[Ei](
            !0
            /* cancelled */
          ), V.persisted && !te ? P() : U(x, () => {
            P(), k && k();
          });
        };
        j ? j(x, P, B) : B();
      }
    else
      r(x, y, E);
  }, Be = (d, y, E, C = !1, S = !1) => {
    const {
      type: x,
      props: M,
      ref: V,
      children: O,
      dynamicChildren: N,
      shapeFlag: $,
      patchFlag: U,
      dirs: j,
      cacheIndex: k,
      memo: P
    } = d;
    if ((U === -2 || N && N.hasOnce) && (S = !1), V != null && (xt(), gr(V, null, E, d, !0), Nt()), k != null && (!d.ctx || d.ctx === y) && (y.renderCache[k] = void 0), $ & 256 && y.ctx.deactivate(d))
      return;
    const B = $ & 1 && j, te = !mr(d);
    let le;
    if (te && (le = M && M.onVnodeBeforeUnmount) && mt(le, y, d), $ & 6)
      qr(d.component, E, C);
    else {
      if ($ & 128) {
        d.suspense.unmount(E, C);
        return;
      }
      B && yn(d, null, y, "beforeUnmount"), $ & 64 ? d.type.remove(
        d,
        y,
        E,
        Zt,
        C
      ) : N && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !N.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (x !== Ee || U > 0 && U & 64) ? Ce(
        N,
        y,
        E,
        !1,
        !0
      ) : (x === Ee && U & 384 || !S && $ & 16) && Ce(O, y, E), C && gn(d);
    }
    const pe = P != null && k == null;
    (te && (le = M && M.onVnodeUnmounted) || B || pe) && Me(() => {
      le && mt(le, y, d), B && yn(d, null, y, "unmounted"), pe && (d.el = null);
    }, E);
  }, gn = (d) => {
    const { type: y, el: E, anchor: C, transition: S } = d, x = y === Ee;
    if (x && !S) {
      Xt(E, C);
      return;
    }
    if (y === us) {
      Z(d), S && !S.persisted && S.afterLeave && S.afterLeave();
      return;
    }
    const M = x ? Yi(d) : d, V = () => {
      x ? m(E) && Xt(E, C) : s(E), S && !S.persisted && S.afterLeave && S.afterLeave();
    };
    if (M && M.shapeFlag & 1 && S && !S.persisted) {
      const { leave: O, delayLeave: N } = S, $ = M.el, U = () => O($, V);
      N ? N($, V, U) : U();
    } else
      V();
  }, Xt = (d, y) => {
    let E;
    for (; d !== y; )
      E = I(d), s(d), d = E;
    s(y);
  }, qr = (d, y, E) => {
    const { bum: C, scope: S, job: x, subTree: M, um: V, m: O, a: N } = d;
    Ha(O), Ha(N), C && as(C), S.stop(), x ? (x.flags |= 8, Be(M, d, y, E)) : M && (M.transition = d.vnode.transition, Be(M, d, y, E)), V && Me(V, y);
    const $ = () => {
      d.isUnmounted = !0;
    };
    $.flags = 16, Me($, y);
  }, Ce = (d, y, E, C = !1, S = !1, x = 0) => {
    for (let M = x; M < d.length; M++)
      Be(d[M], y, E, C, S);
  }, Ot = (d) => {
    if (d.shapeFlag & 6)
      return Ot(d.component.subTree);
    if (d.shapeFlag & 128)
      return d.suspense.next();
    const y = I(d.anchor || d.el), E = y && y[$l];
    return E ? I(E) : y;
  }, mn = (d, y, E) => {
    const C = d && y._vnode ? void 0 : d && d.component ? d.component.uid : Ld();
    Uh(() => {
      d == null ? y._vnode && Be(y._vnode, null, null, !0) : T(
        y._vnode || null,
        d,
        y,
        null,
        null,
        null,
        E
      ), y._vnode = d;
    }, C);
  }, Zt = {
    p: T,
    um: Be,
    m: st,
    r: gn,
    mt: Ne,
    mc: u,
    pc: oe,
    pbc: _,
    n: Ot,
    o: t
  };
  return {
    render: mn,
    hydrate: void 0,
    createApp: pd(mn)
  };
}
function Si({ type: t, props: e }, n) {
  return n === "svg" && t === "foreignObject" || n === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : n;
}
function _n({ effect: t, job: e }, n) {
  n ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function kd(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function Lo(t, e, n = !1) {
  const r = t.children, s = e.children;
  if (q(r) && q(s))
    for (let i = 0; i < r.length; i++) {
      const o = r[i];
      let a = s[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = s[i] = wt(s[i]), a.el = o.el), !n && a.patchFlag !== -2 && Lo(o, a)), a.type === si && (a.patchFlag === -1 && (a = s[i] = wt(a)), a.el = o.el), a.type === us && (a = s[i] = wt(a), a.el = o.el, a.anchor = o.anchor), a.type === dt && !a.el && (a.el = o.el);
    }
}
function Pd(t) {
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
function ou(t) {
  const e = t.subTree.component;
  if (e)
    return e.asyncDep && !e.asyncResolved ? e : ou(e);
}
function Ha(t) {
  if (t)
    for (let e = 0; e < t.length; e++)
      t[e].flags |= 8;
}
function _r(t) {
  if (t.placeholder)
    return t.placeholder;
  const e = t.component;
  if (e)
    return _r(e.subTree);
  const n = t.suspense;
  return n && n.activeBranch ? _r(n.activeBranch) : null;
}
const au = (t) => t.__isSuspense, Rd = /* @__PURE__ */ Symbol("_deferredEnter");
function Dd(t, e) {
  e && e.pendingBranch ? q(t) ? e.effects.push(...t) : e.effects.push(t) : Mh(t);
}
const Ee = /* @__PURE__ */ Symbol.for("v-fgt"), si = /* @__PURE__ */ Symbol.for("v-txt"), dt = /* @__PURE__ */ Symbol.for("v-cmt"), us = /* @__PURE__ */ Symbol.for("v-stc"), Nn = [];
let Ge = null;
function Q(t = !1) {
  Nn.push(Ge = t ? null : []);
}
function cu() {
  Nn.pop(), Ge = Nn[Nn.length - 1] || null;
}
let Sr = 1;
function za(t, e = !1) {
  Sr += t, t < 0 && Ge && e && (Ge.hasOnce = !0);
}
function lu(t) {
  return t.dynamicChildren = Sr > 0 ? Ge || Tn : null, cu(), Sr > 0 && Ge && Ge.push(t), t;
}
function ee(t, e, n, r, s, i) {
  return lu(
    W(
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
function uu(t, e, n, r, s) {
  return lu(
    qt(
      t,
      e,
      n,
      r,
      s,
      !0
    )
  );
}
function Fo(t) {
  return t ? t.__v_isVNode === !0 : !1;
}
function or(t, e) {
  return t.type === e.type && t.key === e.key;
}
const fu = ({ key: t }) => t ?? null, fs = ({
  ref: t,
  ref_key: e,
  ref_for: n
}) => (typeof t == "number" && (t = "" + t), t != null ? ve(t) || /* @__PURE__ */ Oe(t) || X(t) ? { i: et, r: t, k: e, f: !!n } : t : null);
function W(t, e = null, n = null, r = 0, s = null, i = t === Ee ? 0 : 1, o = !1, a = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t,
    props: e,
    key: e && fu(e),
    ref: e && fs(e),
    scopeId: Ul,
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
    ctx: et
  };
  return a ? (Ns(c, n), i & 128 && t.normalize(c)) : n && (c.shapeFlag |= ve(n) ? 8 : 16), Sr > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ge && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Ge.push(c), c;
}
const qt = Od;
function Od(t, e = null, n = null, r = 0, s = null, i = !1) {
  if ((!t || t === od) && (t = dt), Fo(t)) {
    const a = Jn(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    if (n && Ns(a, n), Sr > 0 && !i && Ge) {
      const c = a.shapeFlag & 6 ? Ge.indexOf(t) : -1;
      c > -1 ? Ge[c] = a : Ge.push(a);
    }
    return a.patchFlag = -2, a;
  }
  if (Wd(t) && (t = t.__vccOpts), e) {
    e = Vd(e);
    let { class: a, style: c } = e;
    a && !ve(a) && (e.class = ei(a)), de(c) && (/* @__PURE__ */ Do(c) && !q(c) && (c = Se({}, c)), e.style = To(c));
  }
  const o = ve(t) ? 1 : au(t) ? 128 : ni(t) ? 64 : de(t) ? 4 : X(t) ? 2 : 0;
  return W(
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
function Vd(t) {
  return t ? /* @__PURE__ */ Do(t) ? Se({}, t) : eu(t) ? Se({}, t[gu] || t) : t : null;
}
function Jn(t, e, n = !1, r = !1) {
  const { props: s, ref: i, patchFlag: o, children: a, transition: c } = t, l = e ? Md(s || {}, e) : s, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t.type,
    props: l,
    key: l && fu(l),
    ref: e && e.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? q(i) ? i.concat(fs(e)) : [i, fs(e)] : fs(e)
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
    patchFlag: e && t.type !== Ee ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: t.ssContent && Jn(t.ssContent),
    ssFallback: t.ssFallback && Jn(t.ssFallback),
    placeholder: t.placeholder,
    el: t.el,
    anchor: t.anchor,
    ctx: t.ctx,
    ce: t.ce,
    cacheIndex: t.cacheIndex
  };
  return c && r && pr(
    f,
    c.clone(f)
  ), f;
}
function vn(t = " ", e = 0) {
  return qt(si, null, t, e);
}
function we(t = "", e = !1) {
  return e ? (Q(), uu(dt, null, t)) : qt(dt, null, t);
}
function vt(t) {
  return t == null || typeof t == "boolean" ? qt(dt) : q(t) ? qt(
    Ee,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : Fo(t) ? wt(t) : qt(si, null, String(t));
}
function wt(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : Jn(t);
}
function Ns(t, e) {
  let n = 0;
  const { shapeFlag: r } = t;
  if (e == null)
    e = null;
  else if (q(e))
    n = 16;
  else if (typeof e == "object")
    if (r & 65) {
      const s = e.default;
      s && (s._c && (s._d = !1), Ns(t, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = e._;
      !s && !eu(e) ? e._ctx = et : s === 3 && et && (et.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else if (X(e)) {
    if (r & 65) {
      Ns(t, { default: e });
      return;
    }
    e = { default: e, _ctx: et }, n = 32;
  } else
    e = String(e), r & 64 ? (n = 16, e = [vn(e)]) : n = 8;
  t.children = e, t.shapeFlag |= n;
}
function Md(...t) {
  const e = {};
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    for (const s in r)
      if (s === "class")
        e.class !== r.class && (e.class = ei([e.class, r.class]));
      else if (s === "style")
        e.style = To([e.style, r.style]);
      else if (Ys(s)) {
        const i = e[s], o = r[s];
        o && i !== o && !(q(i) && i.includes(o)) ? e[s] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Xs(s) && (e[s] = o);
      } else s !== "" && (e[s] = r[s]);
  }
  return e;
}
function mt(t, e, n, r = null) {
  ht(t, e, 7, [
    n,
    r
  ]);
}
const Ud = /* @__PURE__ */ ql();
let hu = 0;
function Ld() {
  return hu;
}
function Fd(t, e, n) {
  const r = t.type, s = (e ? e.appContext : t.appContext) || Ud, i = {
    uid: hu++,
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
    scope: new pl(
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
    propsOptions: nu(r, s),
    emitsOptions: Jl(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: he,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: he,
    data: he,
    props: he,
    attrs: he,
    slots: he,
    refs: he,
    setupState: he,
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
  return i.ctx = { _: i }, i.root = e ? e.root : i, i.emit = md.bind(null, i), t.ce && t.ce(i), i;
}
let Fe = null;
const $d = () => Fe || et;
let Cs, Ar;
{
  const t = Qs(), e = (n, r) => {
    let s;
    return (s = t[n]) || (s = t[n] = []), s.push(r), (i) => {
      s.length > 1 ? s.forEach((o) => o(i)) : s[0](i);
    };
  };
  Cs = e(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Fe = n
  ), Ar = e(
    "__VUE_SSR_SETTERS__",
    (n) => xr = n
  );
}
const $r = (t) => {
  const e = Fe;
  return Cs(t), t.scope.on(), () => {
    t.scope.off(), Cs(e);
  };
}, Wa = () => {
  Fe && Fe.scope.off(), Cs(null);
};
function du(t) {
  return t.vnode.shapeFlag & 4;
}
let xr = !1;
function jd(t, e = !1, n = !1) {
  e && Ar(e);
  const { props: r, children: s } = t.vnode, i = du(t);
  Id(t, r, i, e), Ad(t, s, n || e);
  const o = i ? Bd(t, e) : void 0;
  return e && Ar(!1), o;
}
function Bd(t, e) {
  const n = t.type;
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, ad);
  const { setup: r } = n;
  if (r) {
    xt();
    const s = t.setupContext = r.length > 1 ? zd(t) : null, i = $r(t), o = Fr(
      r,
      t,
      0,
      [
        t.props,
        s
      ]
    ), a = il(o);
    if (Nt(), i(), (a || t.sp) && !mr(t) && Bl(t), a) {
      if (o.then(Wa, Wa), e)
        return o.then((c) => {
          Ar(!0);
          try {
            Ka(t, c, e);
          } finally {
            Ar(!1);
          }
        }).catch((c) => {
          ti(c, t, 0, void 0, !0), t.ssrRender = (l, f) => f("<!---->");
        });
      t.asyncDep = o;
    } else
      Ka(t, o);
  } else
    pu(t);
}
function Ka(t, e, n) {
  X(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : de(e) && (t.setupState = Pl(e)), pu(t);
}
function pu(t, e, n) {
  const r = t.type;
  t.render || (t.render = r.render || Et);
  {
    const s = $r(t);
    xt();
    try {
      cd(t);
    } finally {
      Nt(), s();
    }
  }
}
const gu = /* @__PURE__ */ Symbol(), Hd = {
  get(t, e) {
    return Re(t, "get", ""), e === gu ? t : t[e];
  }
};
function zd(t) {
  const e = (n) => {
    t.exposed = n || {};
  };
  return {
    attrs: new Proxy(t.attrs, Hd),
    slots: t.slots,
    emit: t.emit,
    expose: e
  };
}
function ii(t) {
  return t.exposed ? t.exposeProxy || (t.exposeProxy = new Proxy(Pl(Sh(t.exposed)), {
    get(e, n) {
      if (n in e)
        return e[n];
      if (n in yr)
        return yr[n](t);
    },
    has(e, n) {
      return n in e || n in yr;
    }
  })) : t.proxy;
}
function Wd(t) {
  return X(t) && "__vccOpts" in t;
}
const hs = (t, e) => /* @__PURE__ */ kh(t, e, xr), Kd = "3.5.48";
let to;
const Ga = typeof window < "u" && window.trustedTypes;
if (Ga)
  try {
    to = /* @__PURE__ */ Ga.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch {
  }
const mu = to ? (t) => to.createHTML(t) : (t) => t, Gd = "http://www.w3.org/2000/svg", qd = "http://www.w3.org/1998/Math/MathML", Ut = typeof document < "u" ? document : null, qa = Ut && /* @__PURE__ */ Ut.createElement("template"), Jd = {
  insert: (t, e, n) => {
    e.insertBefore(t, n || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, n, r) => {
    const s = e === "svg" ? Ut.createElementNS(Gd, t) : e === "mathml" ? Ut.createElementNS(qd, t) : n ? Ut.createElement(t, { is: n }) : Ut.createElement(t);
    return t === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (t) => Ut.createTextNode(t),
  createComment: (t) => Ut.createComment(t),
  setText: (t, e) => {
    t.nodeValue = e;
  },
  setElementText: (t, e) => {
    t.textContent = e;
  },
  parentNode: (t) => t.parentNode,
  nextSibling: (t) => t.nextSibling,
  querySelector: (t) => Ut.querySelector(t),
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
      qa.innerHTML = mu(
        r === "svg" ? `<svg>${t}</svg>` : r === "mathml" ? `<math>${t}</math>` : t
      );
      const a = qa.content;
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
}, Yd = /* @__PURE__ */ Symbol("_vtc");
function Xd(t, e, n) {
  const r = t[Yd];
  r && (e = (e ? [e, ...r] : [...r]).join(" ")), e == null ? t.removeAttribute("class") : n ? t.setAttribute("class", e) : t.className = e;
}
const Ja = /* @__PURE__ */ Symbol("_vod"), Zd = /* @__PURE__ */ Symbol("_vsh"), Qd = /* @__PURE__ */ Symbol(""), ep = /(?:^|;)\s*display\s*:/;
function tp(t, e, n) {
  const r = t.style, s = ve(n);
  let i = !1;
  if (n && !s) {
    if (e)
      if (ve(e))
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
      a != null ? rp(
        t,
        o,
        !ve(e) && e ? e[o] : void 0,
        a
      ) || lr(r, o, a) : lr(r, o, "");
    }
  } else if (s) {
    if (e !== n) {
      const o = r[Qd];
      o && (n += ";" + o), r.cssText = n, i = ep.test(n);
    }
  } else e && t.removeAttribute("style");
  Ja in t && ((!s || e !== n) && (t[Ja] = i ? r.display : ""), t[Zd] && (r.display = "none"));
}
const Qr = /\s*!important$/;
function lr(t, e, n) {
  if (q(n))
    n.forEach((r) => lr(t, e, r));
  else if (n == null && (n = ""), e.startsWith("--"))
    Qr.test(n) ? t.setProperty(e, n.replace(Qr, ""), "important") : t.setProperty(e, n);
  else {
    const r = np(t, e);
    Qr.test(n) ? t.setProperty(
      Ln(r),
      n.replace(Qr, ""),
      "important"
    ) : t[r] = n;
  }
}
const Ya = ["Webkit", "Moz", "ms"], Ai = {};
function np(t, e) {
  const n = Ai[e];
  if (n)
    return n;
  let r = ct(e);
  if (r !== "filter" && r in t)
    return Ai[e] = r;
  r = cl(r);
  for (let s = 0; s < Ya.length; s++) {
    const i = Ya[s] + r;
    if (i in t)
      return Ai[e] = i;
  }
  return e;
}
function rp(t, e, n, r) {
  return t.tagName === "TEXTAREA" && (e === "width" || e === "height") && ve(r) && n === r;
}
const Xa = "http://www.w3.org/1999/xlink";
function Za(t, e, n, r, s, i = rh(e)) {
  r && e.startsWith("xlink:") ? n == null ? t.removeAttributeNS(Xa, e.slice(6, e.length)) : t.setAttributeNS(Xa, e, n) : n == null || i && !ul(n) ? t.removeAttribute(e) : t.setAttribute(
    e,
    i ? "" : At(n) ? String(n) : n
  );
}
function Qa(t, e, n, r, s) {
  if (e === "innerHTML" || e === "textContent") {
    n != null && (t[e] = e === "innerHTML" ? mu(n) : n);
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
    a === "boolean" ? n = ul(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
  }
  try {
    t[e] = n;
  } catch {
  }
  o && t.removeAttribute(s || e);
}
function En(t, e, n, r) {
  t.addEventListener(e, n, r);
}
function sp(t, e, n, r) {
  t.removeEventListener(e, n, r);
}
const ec = /* @__PURE__ */ Symbol("_vei");
function ip(t, e, n, r, s = null) {
  const i = t[ec] || (t[ec] = {}), o = i[e];
  if (r && o)
    o.value = r;
  else {
    const [a, c] = cp(e);
    if (r) {
      const l = i[e] = fp(
        r,
        s
      );
      En(t, a, l, c);
    } else o && (sp(t, a, o, c), i[e] = void 0);
  }
}
const op = /(Once|Passive|Capture)$/, ap = /^on:?(?:Once|Passive|Capture)$/;
function cp(t) {
  let e, n;
  for (; (n = t.match(op)) && !ap.test(t); )
    e || (e = {}), t = t.slice(0, t.length - n[1].length), e[n[1].toLowerCase()] = !0;
  return [t[2] === ":" ? t.slice(3) : Ln(t.slice(2)), e];
}
let xi = 0;
const lp = /* @__PURE__ */ Promise.resolve(), up = () => xi || (lp.then(() => xi = 0), xi = Date.now());
function fp(t, e) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (q(s)) {
      const i = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        i.call(r), r._stopped = !0;
      };
      const o = s.slice(), a = [r];
      for (let c = 0; c < o.length && !r._stopped; c++) {
        const l = o[c];
        l && ht(
          l,
          e,
          5,
          a
        );
      }
    } else
      ht(
        s,
        e,
        5,
        [r]
      );
  };
  return n.value = t, n.attached = up(), n;
}
const tc = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // lowercase letter
t.charCodeAt(2) > 96 && t.charCodeAt(2) < 123, hp = (t, e, n, r, s, i) => {
  const o = s === "svg";
  e === "class" ? Xd(t, r, o) : e === "style" ? tp(t, n, r) : Ys(e) ? Xs(e) || ip(t, e, n, r, i) : (e[0] === "." ? (e = e.slice(1), !0) : e[0] === "^" ? (e = e.slice(1), !1) : dp(t, e, r, o)) ? (Qa(t, e, r), !t.tagName.includes("-") && (e === "value" || e === "checked" || e === "selected") && Za(t, e, r, o, i, e !== "value")) : /* #11081 force set props for possible async custom element */ t._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (pp(t, e) || // @ts-expect-error _def is private
  t._def.__asyncLoader && (/[A-Z]/.test(e) || !ve(r))) ? Qa(t, ct(e), r, i, e) : (e === "true-value" ? t._trueValue = r : e === "false-value" && (t._falseValue = r), Za(t, e, r, o));
};
function dp(t, e, n, r) {
  if (r)
    return !!(e === "innerHTML" || e === "textContent" || e in t && tc(e) && X(n));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "sandbox" && t.tagName === "IFRAME" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const s = t.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return tc(e) && ve(n) ? !1 : e in t;
}
function pp(t, e) {
  const n = (
    // @ts-expect-error _def is private
    t._def.props
  );
  if (!n)
    return !1;
  const r = ct(e);
  return Array.isArray(n) ? n.some((s) => ct(s) === r) : Object.keys(n).some((s) => ct(s) === r);
}
const ks = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return q(e) ? (n) => as(e, n) : e;
};
function gp(t) {
  t.target.composing = !0;
}
function nc(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const Sn = /* @__PURE__ */ Symbol("_assign"), es = /* @__PURE__ */ Symbol("_initialValue");
function Ni(t, e, n) {
  return e && (t = t.trim()), n && (t = Eo(t)), t;
}
const mp = {
  created(t, { modifiers: { lazy: e, trim: n, number: r } }, s) {
    t.parentNode && (t.type === "text" ? t[es] = t.defaultValue.replace(/[\r\n]/g, "") : t.type === "textarea" && (t[es] = t.defaultValue.replace(/\r\n?/g, `
`))), t[Sn] = ks(s);
    const i = r || s.props && s.props.type === "number";
    En(t, e ? "change" : "input", (o) => {
      o.target.composing || t[Sn](Ni(t.value, n, i));
    }), (n || i) && En(t, "change", () => {
      t.value = Ni(t.value, n, i);
    }), e || (En(t, "compositionstart", gp), En(t, "compositionend", nc), En(t, "change", nc));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e, modifiers: { trim: n, number: r } }) {
    const s = e ?? "", i = t[es];
    delete t[es], i !== void 0 && (t.type === "text" || t.type === "textarea") && t.value !== i ? t[Sn](Ni(t.value, n, r)) : t.value = s;
  },
  beforeUpdate(t, { value: e, oldValue: n, modifiers: { lazy: r, trim: s, number: i } }, o) {
    if (t[Sn] = ks(o), t.composing) return;
    const a = (i || t.type === "number") && !/^0\d/.test(t.value) ? Eo(t.value) : t.value, c = e ?? "";
    if (a === c)
      return;
    const l = t.getRootNode();
    (l instanceof Document || l instanceof ShadowRoot) && l.activeElement === t && t.type !== "range" && (r && e === n || s && t.value.trim() === c) || (t.value = c);
  }
}, yp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(t, e, n) {
    t[Sn] = ks(n), En(t, "change", () => {
      const r = t._modelValue, s = _p(t), i = t.checked, o = t[Sn];
      if (q(r)) {
        const a = fl(r, s), c = a !== -1;
        if (i && !c)
          o(r.concat(s));
        else if (!i && c) {
          const l = [...r];
          l.splice(a, 1), o(l);
        }
      } else if (Gn(r)) {
        const a = new Set(r);
        i ? a.add(s) : a.delete(s), o(a);
      } else
        o(yu(t, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: rc,
  beforeUpdate(t, e, n) {
    t[Sn] = ks(n), rc(t, e, n);
  }
};
function rc(t, { value: e, oldValue: n }, r) {
  t._modelValue = e;
  let s;
  if (q(e))
    s = fl(e, r.props.value) > -1;
  else if (Gn(e))
    s = e.has(r.props.value);
  else {
    if (e === n) return;
    s = tr(e, yu(t, !0));
  }
  t.checked !== s && (t.checked = s);
}
function _p(t) {
  return "_value" in t ? t._value : t.value;
}
function yu(t, e) {
  const n = e ? "_trueValue" : "_falseValue";
  return n in t ? t[n] : e;
}
const bp = ["ctrl", "shift", "alt", "meta"], vp = {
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
  exact: (t, e) => bp.some((n) => t[`${n}Key`] && !e.includes(n))
}, wp = (t, e) => {
  if (!t) return t;
  const n = t._withMods || (t._withMods = {}), r = e.join(".");
  return n[r] || (n[r] = ((s, ...i) => {
    for (let o = 0; o < e.length; o++) {
      const a = vp[e[o]];
      if (a && a(s, e)) return;
    }
    return t(s, ...i);
  }));
}, Ip = /* @__PURE__ */ Se({ patchProp: hp }, Jd);
let sc;
function Ep() {
  return sc || (sc = Nd(Ip));
}
const Tp = ((...t) => {
  const e = Ep().createApp(...t), { mount: n } = e;
  return e.mount = (r) => {
    const s = Ap(r);
    if (!s) return;
    const i = e._component;
    !X(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const o = n(s, !1, Sp(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o;
  }, e;
});
function Sp(t) {
  if (t instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && t instanceof MathMLElement)
    return "mathml";
}
function Ap(t) {
  return ve(t) ? document.querySelector(t) : t;
}
const xp = () => {
};
const _u = function(t) {
  const e = [];
  let n = 0;
  for (let r = 0; r < t.length; r++) {
    let s = t.charCodeAt(r);
    s < 128 ? e[n++] = s : s < 2048 ? (e[n++] = s >> 6 | 192, e[n++] = s & 63 | 128) : (s & 64512) === 55296 && r + 1 < t.length && (t.charCodeAt(r + 1) & 64512) === 56320 ? (s = 65536 + ((s & 1023) << 10) + (t.charCodeAt(++r) & 1023), e[n++] = s >> 18 | 240, e[n++] = s >> 12 & 63 | 128, e[n++] = s >> 6 & 63 | 128, e[n++] = s & 63 | 128) : (e[n++] = s >> 12 | 224, e[n++] = s >> 6 & 63 | 128, e[n++] = s & 63 | 128);
  }
  return e;
}, Np = function(t) {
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
}, bu = {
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
      const i = t[s], o = s + 1 < t.length, a = o ? t[s + 1] : 0, c = s + 2 < t.length, l = c ? t[s + 2] : 0, f = i >> 2, m = (i & 3) << 4 | a >> 4;
      let I = (a & 15) << 2 | l >> 6, A = l & 63;
      c || (A = 64, o || (I = 64)), r.push(n[f], n[m], n[I], n[A]);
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
    return this.HAS_NATIVE_SUPPORT && !e ? btoa(t) : this.encodeByteArray(_u(t), e);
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
    return this.HAS_NATIVE_SUPPORT && !e ? atob(t) : Np(this.decodeStringToByteArray(t, e));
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
      const m = s < t.length ? n[t.charAt(s)] : 64;
      if (++s, i == null || a == null || l == null || m == null)
        throw new Cp();
      const I = i << 2 | a >> 4;
      if (r.push(I), l !== 64) {
        const A = a << 4 & 240 | l >> 2;
        if (r.push(A), m !== 64) {
          const w = l << 6 & 192 | m;
          r.push(w);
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
class Cp extends Error {
  constructor() {
    super(...arguments), this.name = "DecodeBase64StringError";
  }
}
const kp = function(t) {
  const e = _u(t);
  return bu.encodeByteArray(e, !0);
}, Ps = function(t) {
  return kp(t).replace(/\./g, "");
}, vu = function(t) {
  try {
    return bu.decodeString(t, !0);
  } catch (e) {
    console.error("base64Decode failed: ", e);
  }
  return null;
};
function Pp() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unable to locate global object.");
}
const Rp = () => Pp().__FIREBASE_DEFAULTS__, Dp = () => {
  if (typeof process > "u" || typeof process.env > "u")
    return;
  const t = process.env.__FIREBASE_DEFAULTS__;
  if (t)
    return JSON.parse(t);
}, Op = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i, Vp = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i, ic = /* @__PURE__ */ new Set();
function Ci(t) {
  ic.has(t) || (ic.add(t), console.warn(`[@firebase/util] ${t}`));
}
function Mp(t) {
  if (typeof t != "string")
    return !1;
  const e = Vp.exec(t);
  if (!e)
    return !1;
  const n = Number(e[1]);
  return n >= 1 && n <= 65535;
}
function Up(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return;
  const e = t;
  if ("forceEnvironment" in e && (Ci("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."), delete e.forceEnvironment), "emulatorHosts" in e) {
    const n = typeof location < "u" && location ? location.hostname : document.location?.hostname;
    if (!n || !Op.test(n))
      Ci(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${n || "unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`), delete e.emulatorHosts;
    else if (!e.emulatorHosts || typeof e.emulatorHosts != "object" || Array.isArray(e.emulatorHosts))
      delete e.emulatorHosts;
    else {
      for (const r of Object.keys(e.emulatorHosts)) {
        const s = e.emulatorHosts[r];
        Mp(s) || (Ci(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`), delete e.emulatorHosts[r]);
      }
      Object.keys(e.emulatorHosts).length === 0 && delete e.emulatorHosts;
    }
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
const Lp = () => {
  if (typeof document > "u")
    return;
  let t;
  try {
    t = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
  } catch {
    return;
  }
  const e = t && vu(t[1]);
  return e ? Up(JSON.parse(e)) : void 0;
}, $o = () => {
  try {
    return xp() || Rp() || Dp() || Lp();
  } catch (t) {
    console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);
    return;
  }
}, Fp = (t) => $o()?.emulatorHosts?.[t], $p = (t) => {
  const e = Fp(t);
  if (!e)
    return;
  const n = e.lastIndexOf(":");
  if (n <= 0 || n + 1 === e.length)
    throw new Error(`Invalid host ${e} with no separate hostname and port!`);
  const r = parseInt(e.substring(n + 1), 10);
  return e[0] === "[" ? [e.substring(1, n - 1), r] : [e.substring(0, n), r];
}, wu = () => $o()?.config, jp = (t) => $o()?.[`_${t}`];
class Bp {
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
function Hp(t, e) {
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
    Ps(JSON.stringify(n)),
    Ps(JSON.stringify(o)),
    ""
  ].join(".");
}
function $e() {
  return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "";
}
function zp() {
  return typeof window < "u" && // @ts-ignore Setting up an broadly applicable index signature for Window
  // just to deal with this case would probably be a bad idea.
  !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test($e());
}
function Wp() {
  return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers";
}
function Kp() {
  const t = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0;
  return typeof t == "object" && t.id !== void 0;
}
function Gp() {
  return typeof navigator == "object" && navigator.product === "ReactNative";
}
function qp() {
  const t = $e();
  return t.indexOf("MSIE ") >= 0 || t.indexOf("Trident/") >= 0;
}
function Jp() {
  try {
    return typeof indexedDB == "object";
  } catch {
    return !1;
  }
}
function Yp() {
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
const Xp = "FirebaseError";
class Rt extends Error {
  constructor(e, n, r) {
    super(n), this.code = e, this.customData = r, this.name = Xp, Object.setPrototypeOf(this, Rt.prototype), Error.captureStackTrace && Error.captureStackTrace(this, jr.prototype.create);
  }
}
class jr {
  constructor(e, n, r) {
    this.service = e, this.serviceName = n, this.errors = r;
  }
  create(e, ...n) {
    const r = n[0] || {}, s = `${this.service}/${e}`, i = this.errors[e], o = i ? Zp(i, r) : "Error", a = `${this.serviceName}: ${o} (${s}).`;
    return new Rt(s, a, r);
  }
}
function Zp(t, e) {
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
function Qp(t) {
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
    if (oc(i) && oc(o)) {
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
function oc(t) {
  return t !== null && typeof t == "object";
}
function Br(t) {
  const e = [];
  for (const [n, r] of Object.entries(t))
    Array.isArray(r) ? r.forEach((s) => {
      e.push(encodeURIComponent(n) + "=" + encodeURIComponent(s));
    }) : e.push(encodeURIComponent(n) + "=" + encodeURIComponent(r));
  return e.length ? "&" + e.join("&") : "";
}
function eg(t, e) {
  const n = new tg(t, e);
  return n.subscribe.bind(n);
}
class tg {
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
    ng(e, [
      "next",
      "error",
      "complete"
    ]) ? s = e : s = {
      next: e,
      error: n,
      complete: r
    }, s.next === void 0 && (s.next = ki), s.error === void 0 && (s.error = ki), s.complete === void 0 && (s.complete = ki);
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
function ng(t, e) {
  if (typeof t != "object" || t === null)
    return !1;
  for (const n of e)
    if (n in t && typeof t[n] == "function")
      return !0;
  return !1;
}
function ki() {
}
function je(t) {
  return t && t._delegate ? t._delegate : t;
}
function oi(t) {
  try {
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t).hostname : t).endsWith(".cloudworkstations.dev");
  } catch {
    return !1;
  }
}
async function rg(t) {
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
const wn = "[DEFAULT]";
class sg {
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
      const r = new Bp();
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
      if (og(e))
        try {
          this.getOrInitializeService({ instanceIdentifier: wn });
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
  clearInstance(e = wn) {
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
  isInitialized(e = wn) {
    return this.instances.has(e);
  }
  getOptions(e = wn) {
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
      instanceIdentifier: ig(e),
      options: n
    }), this.instances.set(e, r), this.instancesOptions.set(e, n), this.invokeOnInitCallbacks(r, e), this.component.onInstanceCreated))
      try {
        this.component.onInstanceCreated(this.container, e, r);
      } catch {
      }
    return r || null;
  }
  normalizeInstanceIdentifier(e = wn) {
    return this.component ? this.component.multipleInstances ? e : wn : e;
  }
  shouldAutoInitialize() {
    return !!this.component && this.component.instantiationMode !== "EXPLICIT";
  }
}
function ig(t) {
  return t === wn ? void 0 : t;
}
function og(t) {
  return t.instantiationMode === "EAGER";
}
class ag {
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
    const n = new sg(e, this);
    return this.providers.set(e, n), n;
  }
  getProviders() {
    return Array.from(this.providers.values());
  }
}
var ac;
(function(t) {
  t.LAZY = "LAZY", t.EAGER = "EAGER", t.EXPLICIT = "EXPLICIT";
})(ac || (ac = {}));
var cc;
(function(t) {
  t.PUBLIC = "PUBLIC", t.PRIVATE = "PRIVATE", t.VERSION = "VERSION";
})(cc || (cc = {}));
var ae;
(function(t) {
  t[t.DEBUG = 0] = "DEBUG", t[t.VERBOSE = 1] = "VERBOSE", t[t.INFO = 2] = "INFO", t[t.WARN = 3] = "WARN", t[t.ERROR = 4] = "ERROR", t[t.SILENT = 5] = "SILENT";
})(ae || (ae = {}));
const cg = {
  debug: ae.DEBUG,
  verbose: ae.VERBOSE,
  info: ae.INFO,
  warn: ae.WARN,
  error: ae.ERROR,
  silent: ae.SILENT
}, lg = ae.INFO, ug = {
  [ae.DEBUG]: "log",
  [ae.VERBOSE]: "log",
  [ae.INFO]: "info",
  [ae.WARN]: "warn",
  [ae.ERROR]: "error"
}, fg = (t, e, ...n) => {
  if (e < t.logLevel)
    return;
  const r = (/* @__PURE__ */ new Date()).toISOString(), s = ug[e];
  if (s)
    console[s](`[${r}]  ${t.name}:`, ...n);
  else
    throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`);
};
class jo {
  /**
   * Gives you an instance of a Logger to capture messages according to
   * Firebase's logging scheme.
   *
   * @param name The name that the logs will be associated with
   */
  constructor(e) {
    this.name = e, this._logLevel = lg, this._logHandler = fg, this._userLogHandler = null;
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(e) {
    if (!(e in ae))
      throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
    this._logLevel = e;
  }
  // Workaround for setter/getter having to be the same type.
  setLogLevel(e) {
    this._logLevel = typeof e == "string" ? cg[e] : e;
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
    this._userLogHandler && this._userLogHandler(this, ae.DEBUG, ...e), this._logHandler(this, ae.DEBUG, ...e);
  }
  log(...e) {
    this._userLogHandler && this._userLogHandler(this, ae.VERBOSE, ...e), this._logHandler(this, ae.VERBOSE, ...e);
  }
  info(...e) {
    this._userLogHandler && this._userLogHandler(this, ae.INFO, ...e), this._logHandler(this, ae.INFO, ...e);
  }
  warn(...e) {
    this._userLogHandler && this._userLogHandler(this, ae.WARN, ...e), this._logHandler(this, ae.WARN, ...e);
  }
  error(...e) {
    this._userLogHandler && this._userLogHandler(this, ae.ERROR, ...e), this._logHandler(this, ae.ERROR, ...e);
  }
}
const hg = (t, e) => e.some((n) => t instanceof n);
let lc, uc;
function dg() {
  return lc || (lc = [
    IDBDatabase,
    IDBObjectStore,
    IDBIndex,
    IDBCursor,
    IDBTransaction
  ]);
}
function pg() {
  return uc || (uc = [
    IDBCursor.prototype.advance,
    IDBCursor.prototype.continue,
    IDBCursor.prototype.continuePrimaryKey
  ]);
}
const Iu = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), Eu = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Bo = /* @__PURE__ */ new WeakMap();
function gg(t) {
  const e = new Promise((n, r) => {
    const s = () => {
      t.removeEventListener("success", i), t.removeEventListener("error", o);
    }, i = () => {
      n(fn(t.result)), s();
    }, o = () => {
      r(t.error), s();
    };
    t.addEventListener("success", i), t.addEventListener("error", o);
  });
  return e.then((n) => {
    n instanceof IDBCursor && Iu.set(n, t);
  }).catch(() => {
  }), Bo.set(e, t), e;
}
function mg(t) {
  if (no.has(t))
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
  no.set(t, e);
}
let ro = {
  get(t, e, n) {
    if (t instanceof IDBTransaction) {
      if (e === "done")
        return no.get(t);
      if (e === "objectStoreNames")
        return t.objectStoreNames || Eu.get(t);
      if (e === "store")
        return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
    }
    return fn(t[e]);
  },
  set(t, e, n) {
    return t[e] = n, !0;
  },
  has(t, e) {
    return t instanceof IDBTransaction && (e === "done" || e === "store") ? !0 : e in t;
  }
};
function yg(t) {
  ro = t(ro);
}
function _g(t) {
  return t === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype) ? function(e, ...n) {
    const r = t.call(Ri(this), e, ...n);
    return Eu.set(r, e.sort ? e.sort() : [e]), fn(r);
  } : pg().includes(t) ? function(...e) {
    return t.apply(Ri(this), e), fn(Iu.get(this));
  } : function(...e) {
    return fn(t.apply(Ri(this), e));
  };
}
function bg(t) {
  return typeof t == "function" ? _g(t) : (t instanceof IDBTransaction && mg(t), hg(t, dg()) ? new Proxy(t, ro) : t);
}
function fn(t) {
  if (t instanceof IDBRequest)
    return gg(t);
  if (Pi.has(t))
    return Pi.get(t);
  const e = bg(t);
  return e !== t && (Pi.set(t, e), Bo.set(e, t)), e;
}
const Ri = (t) => Bo.get(t);
function vg(t, e, { blocked: n, upgrade: r, blocking: s, terminated: i } = {}) {
  const o = indexedDB.open(t, e), a = fn(o);
  return r && o.addEventListener("upgradeneeded", (c) => {
    r(fn(o.result), c.oldVersion, c.newVersion, fn(o.transaction), c);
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
const wg = ["get", "getKey", "getAll", "getAllKeys", "count"], Ig = ["put", "add", "delete", "clear"], Di = /* @__PURE__ */ new Map();
function fc(t, e) {
  if (!(t instanceof IDBDatabase && !(e in t) && typeof e == "string"))
    return;
  if (Di.get(e))
    return Di.get(e);
  const n = e.replace(/FromIndex$/, ""), r = e !== n, s = Ig.includes(n);
  if (
    // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
    !(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(s || wg.includes(n))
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
  return Di.set(e, i), i;
}
yg((t) => ({
  ...t,
  get: (e, n, r) => fc(e, n) || t.get(e, n, r),
  has: (e, n) => !!fc(e, n) || t.has(e, n)
}));
class Eg {
  constructor(e) {
    this.container = e;
  }
  // In initial implementation, this will be called by installations on
  // auth token refresh, and installations will send this string.
  getPlatformInfoString() {
    return this.container.getProviders().map((n) => {
      if (Tg(n)) {
        const r = n.getImmediate();
        return `${r.library}/${r.version}`;
      } else
        return null;
    }).filter((n) => n).join(" ");
  }
}
function Tg(t) {
  return t.getComponent()?.type === "VERSION";
}
const so = "@firebase/app", hc = "0.16.8";
const kt = new jo("@firebase/app"), Sg = "@firebase/app-compat", Ag = "@firebase/analytics-compat", xg = "@firebase/analytics", Ng = "@firebase/app-check-compat", Cg = "@firebase/app-check", kg = "@firebase/auth", Pg = "@firebase/auth-compat", Rg = "@firebase/crashlytics", Dg = "@firebase/database", Og = "@firebase/data-connect", Vg = "@firebase/database-compat", Mg = "@firebase/functions", Ug = "@firebase/functions-compat", Lg = "@firebase/installations", Fg = "@firebase/installations-compat", $g = "@firebase/messaging", jg = "@firebase/messaging-compat", Bg = "@firebase/performance", Hg = "@firebase/performance-compat", zg = "@firebase/remote-config", Wg = "@firebase/remote-config-compat", Kg = "@firebase/storage", Gg = "@firebase/storage-compat", qg = "@firebase/firestore", Jg = "@firebase/ai", Yg = "@firebase/firestore-compat", Xg = "firebase", Zg = "13.5.0";
const io = "[DEFAULT]", Qg = {
  [so]: "fire-core",
  [Sg]: "fire-core-compat",
  [xg]: "fire-analytics",
  [Ag]: "fire-analytics-compat",
  [Cg]: "fire-app-check",
  [Ng]: "fire-app-check-compat",
  [kg]: "fire-auth",
  [Pg]: "fire-auth-compat",
  [Rg]: "fire-cls",
  [Dg]: "fire-rtdb",
  [Og]: "fire-data-connect",
  [Vg]: "fire-rtdb-compat",
  [Mg]: "fire-fn",
  [Ug]: "fire-fn-compat",
  [Lg]: "fire-iid",
  [Fg]: "fire-iid-compat",
  [$g]: "fire-fcm",
  [jg]: "fire-fcm-compat",
  [Bg]: "fire-perf",
  [Hg]: "fire-perf-compat",
  [zg]: "fire-rc",
  [Wg]: "fire-rc-compat",
  [Kg]: "fire-gcs",
  [Gg]: "fire-gcs-compat",
  [qg]: "fire-fst",
  [Yg]: "fire-fst-compat",
  [Jg]: "fire-vertex",
  "fire-js": "fire-js",
  // Platform identifier for JS SDK.
  [Xg]: "fire-js-all"
};
const Rs = /* @__PURE__ */ new Map(), em = /* @__PURE__ */ new Map(), oo = /* @__PURE__ */ new Map();
function dc(t, e) {
  try {
    t.container.addComponent(e);
  } catch (n) {
    kt.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`, n);
  }
}
function Yn(t) {
  const e = t.name;
  if (oo.has(e))
    return kt.debug(`There were multiple attempts to register component ${e}.`), !1;
  oo.set(e, t);
  for (const n of Rs.values())
    dc(n, t);
  for (const n of em.values())
    dc(n, t);
  return !0;
}
function Tu(t, e) {
  const n = t.container.getProvider("heartbeat").getImmediate({ optional: !0 });
  return n && n.triggerHeartbeat(), t.container.getProvider(e);
}
function at(t) {
  return t == null ? !1 : t.settings !== void 0;
}
const tm = {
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
}, Ht = new jr("app", "Firebase", tm);
class nm {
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
      throw Ht.create("app-deleted", { appName: this._name });
  }
}
const nr = Zg;
function ao(t, e = {}) {
  let n = t;
  typeof e != "object" && (e = { name: e });
  const r = {
    name: io,
    automaticDataCollectionEnabled: !0,
    ...e
  }, s = r.name;
  if (typeof s != "string" || !s)
    throw Ht.create("bad-app-name", {
      appName: String(s)
    });
  if (n || (n = wu()), !n)
    throw Ht.create(
      "no-options"
      /* AppError.NO_OPTIONS */
    );
  const i = Rs.get(s);
  if (i)
    if (Nr(n, i.options)) {
      if (Nr(r, i.config))
        return i;
      throw Ht.create("duplicate-app", {
        appName: s,
        mismatchedParam: "config",
        oldValue: JSON.stringify(i.config),
        newValue: JSON.stringify(r)
      });
    } else throw Ht.create("duplicate-app", {
      appName: s,
      mismatchedParam: "options",
      oldValue: JSON.stringify(i.options),
      newValue: JSON.stringify(n)
    });
  const o = new ag(s);
  for (const c of oo.values())
    o.addComponent(c);
  const a = new nm(n, r, o);
  return Rs.set(s, a), a;
}
function rm(t = io) {
  const e = Rs.get(t);
  if (!e && t === io && wu())
    return ao();
  if (!e)
    throw Ht.create("no-app", { appName: t });
  return e;
}
function hn(t, e, n) {
  let r = Qg[t] ?? t;
  n && (r += `-${n}`);
  const s = r.match(/\s|\//), i = e.match(/\s|\//);
  if (s || i) {
    const o = [
      `Unable to register library "${r}" with version "${e}":`
    ];
    s && o.push(`library name "${r}" contains illegal characters (whitespace or "/")`), s && i && o.push("and"), i && o.push(`version name "${e}" contains illegal characters (whitespace or "/")`), kt.warn(o.join(" "));
    return;
  }
  Yn(new Rn(
    `${r}-version`,
    () => ({ library: r, version: e }),
    "VERSION"
    /* ComponentType.VERSION */
  ));
}
const sm = "firebase-heartbeat-database", im = 1, Cr = "firebase-heartbeat-store";
let Oi = null;
function Su() {
  return Oi || (Oi = vg(sm, im, {
    upgrade: (t, e) => {
      switch (e) {
        case 0:
          try {
            t.createObjectStore(Cr);
          } catch (n) {
            console.warn(n);
          }
      }
    }
  }).catch((t) => {
    throw Ht.create("idb-open", {
      originalErrorMessage: t.message
    });
  })), Oi;
}
async function om(t) {
  try {
    const n = (await Su()).transaction(Cr), r = await n.objectStore(Cr).get(Au(t));
    return await n.done, r;
  } catch (e) {
    if (e instanceof Rt)
      kt.warn(e.message);
    else {
      const n = Ht.create("idb-get", {
        originalErrorMessage: e?.message
      });
      kt.warn(n.message);
    }
  }
}
async function pc(t, e) {
  try {
    const r = (await Su()).transaction(Cr, "readwrite");
    await r.objectStore(Cr).put(e, Au(t)), await r.done;
  } catch (n) {
    if (n instanceof Rt)
      kt.warn(n.message);
    else {
      const r = Ht.create("idb-set", {
        originalErrorMessage: n?.message
      });
      kt.warn(r.message);
    }
  }
}
function Au(t) {
  return `${t.name}!${t.options.appId}`;
}
const am = 1024, cm = 30;
class lm {
  constructor(e) {
    this.container = e, this._heartbeatsCache = null;
    const n = this.container.getProvider("app").getImmediate();
    this._storage = new fm(n), this._heartbeatsCachePromise = this._storage.read().then((r) => (this._heartbeatsCache = r, r));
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
      const n = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(), r = gc();
      if (this._heartbeatsCache?.heartbeats == null && (this._heartbeatsCache = await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null) || this._heartbeatsCache.lastSentHeartbeatDate === r || this._heartbeatsCache.heartbeats.some((s) => s.date === r))
        return;
      if (this._heartbeatsCache.heartbeats.push({ date: r, agent: n }), this._heartbeatsCache.heartbeats.length > cm) {
        const s = hm(this._heartbeatsCache.heartbeats);
        this._heartbeatsCache.heartbeats.splice(s, 1);
      }
      return this._storage.overwrite(this._heartbeatsCache);
    } catch (e) {
      kt.warn(e);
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
      const e = gc(), { heartbeatsToSend: n, unsentEntries: r } = um(this._heartbeatsCache.heartbeats), s = Ps(JSON.stringify({ version: 2, heartbeats: n }));
      return this._heartbeatsCache.lastSentHeartbeatDate = e, r.length > 0 ? (this._heartbeatsCache.heartbeats = r, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), s;
    } catch (e) {
      return kt.warn(e), "";
    }
  }
}
function gc() {
  return (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
}
function um(t, e = am) {
  const n = [];
  let r = t.slice();
  for (const s of t) {
    const i = n.find((o) => o.agent === s.agent);
    if (i) {
      if (i.dates.push(s.date), mc(n) > e) {
        i.dates.pop();
        break;
      }
    } else if (n.push({
      agent: s.agent,
      dates: [s.date]
    }), mc(n) > e) {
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
class fm {
  constructor(e) {
    this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
  }
  async runIndexedDBEnvironmentCheck() {
    return Jp() ? Yp().then(() => !0).catch(() => !1) : !1;
  }
  /**
   * Read all heartbeats.
   */
  async read() {
    if (await this._canUseIndexedDBPromise) {
      const n = await om(this.app);
      return n?.heartbeats ? n : { heartbeats: [] };
    } else
      return { heartbeats: [] };
  }
  // overwrite the storage with the provided heartbeats
  async overwrite(e) {
    if (await this._canUseIndexedDBPromise) {
      const r = await this.read();
      return pc(this.app, {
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
      return pc(this.app, {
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
function mc(t) {
  return Ps(
    // heartbeatsCache wrapper properties
    JSON.stringify({ version: 2, heartbeats: t })
  ).length;
}
function hm(t) {
  if (t.length === 0)
    return -1;
  let e = 0, n = t[0].date;
  for (let r = 1; r < t.length; r++)
    t[r].date < n && (n = t[r].date, e = r);
  return e;
}
function dm(t) {
  Yn(new Rn(
    "platform-logger",
    (e) => new Eg(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), Yn(new Rn(
    "heartbeat",
    (e) => new lm(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), hn(so, hc, t), hn(so, hc, "esm2020"), hn("fire-js", "");
}
const co = "firebase-js-sdk-policy", pm = [
  "https://www.googletagmanager.com/gtag/js",
  "https://apis.google.com/js/api.js",
  "https://www.google.com/recaptcha/api.js",
  "https://www.google.com/recaptcha/enterprise.js"
];
let ts, xu = !1;
function Nu(t) {
  if (!pm.some((n) => t.startsWith(n) && // Only allow a query string after the allowed URL, so that e.g.
  // "https://apis.google.com/js/api.js.evil.com" is rejected.
  (t.length === n.length || t.charAt(n.length) === "?")))
    throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);
  return t;
}
function gm() {
  if (ts === void 0) {
    ts = null;
    const t = typeof window < "u" ? window.trustedTypes : void 0;
    if (t?.createPolicy)
      try {
        ts = t.createPolicy(co, { createScriptURL: Nu });
      } catch {
        xu = !0;
      }
  }
  return ts;
}
function mm(t, e) {
  Nu(e);
  const n = gm();
  if (n) {
    t.src = n.createScriptURL(e);
    return;
  }
  try {
    t.src = e;
  } catch (r) {
    throw xu && kt.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${co}" Trusted Types policy. To fix this, add "${co}" to the trusted-types directive of the page's Content-Security-Policy.`), r;
  }
}
dm("");
var ym = "firebase", _m = "13.5.1";
hn(ym, _m, "app");
function Cu() {
  return {
    "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
  };
}
const bm = Cu, ku = new jr("auth", "Firebase", Cu());
const Ds = new jo("@firebase/auth");
function ds(t, ...e) {
  Ds.logLevel <= ae.WARN && Ds.warn(`Auth (${nr}): ${t}`, ...e);
}
function ps(t, ...e) {
  Ds.logLevel <= ae.ERROR && Ds.error(`Auth (${nr}): ${t}`, ...e);
}
function Yt(t, ...e) {
  throw Ho(t, ...e);
}
function nt(t, ...e) {
  return Ho(t, ...e);
}
function kr(t, e, n) {
  const r = {
    ...bm(),
    [e]: n
  };
  return new jr("auth", "Firebase", r).create(e, {
    appName: t.name
  });
}
function Cn(t) {
  return kr(t, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function vm(t, e, n) {
  const r = n;
  if (!(e instanceof r))
    throw r.name !== e.constructor.name && Yt(
      t,
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    ), kr(t, "argument-error", `Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`);
}
function Ho(t, ...e) {
  if (typeof t != "string") {
    const n = e[0], r = [...e.slice(1)];
    return r[0] && (r[0].appName = t.name), t._errorFactory.create(n, ...r);
  }
  return ku.create(t, ...e);
}
function J(t, e, ...n) {
  if (!t)
    throw Ho(e, ...n);
}
function zt(t) {
  const e = "INTERNAL ASSERTION FAILED: " + t;
  throw ps(e), new Error(e);
}
function Dn(t, e) {
  t || zt(e);
}
function lo() {
  return typeof self < "u" && self.location?.href || "";
}
function wm() {
  return yc() === "http:" || yc() === "https:";
}
function yc() {
  return typeof self < "u" && self.location?.protocol || null;
}
function Im() {
  return typeof navigator < "u" && navigator && "onLine" in navigator && typeof navigator.onLine == "boolean" && // Apply only for traditional web apps and Chrome extensions.
  // This is especially true for Cordova apps which have unreliable
  // navigator.onLine behavior unless cordova-plugin-network-information is
  // installed which overwrites the native navigator.onLine value and
  // defines navigator.connection.
  (wm() || Kp() || "connection" in navigator) ? navigator.onLine : !0;
}
function Em() {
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
class Hr {
  constructor(e, n) {
    this.shortDelay = e, this.longDelay = n, Dn(n > e, "Short delay should be less than long delay!"), this.isMobile = zp() || Gp();
  }
  get() {
    return Im() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay);
  }
}
function zo(t, e) {
  Dn(t.emulator, "Emulator should always be set here");
  const { url: n } = t.emulator;
  return e ? `${n}${e.startsWith("/") ? e.slice(1) : e}` : n;
}
class Pu {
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
    zt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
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
    zt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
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
    zt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
}
const Tm = {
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
const Sm = [
  "/v1/accounts:signInWithCustomToken",
  "/v1/accounts:signInWithEmailLink",
  "/v1/accounts:signInWithIdp",
  "/v1/accounts:signInWithPassword",
  "/v1/accounts:signInWithPhoneNumber",
  "/v1/token"
  /* Endpoint.TOKEN */
], Am = new Hr(3e4, 6e4), Ru = /* @__PURE__ */ new WeakMap();
function xm(t) {
  return t instanceof Rt ? Ru.get(t) : void 0;
}
function Wo(t, e) {
  return t.tenantId && !e.tenantId ? {
    ...e,
    tenantId: t.tenantId
  } : e;
}
async function rr(t, e, n, r, s = {}) {
  return Du(t, s, async () => {
    let i = {}, o = {};
    r && (e === "GET" ? o = r : i = {
      body: JSON.stringify(r)
    });
    const a = Br({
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
    return Wp() || (l.referrerPolicy = "strict-origin-when-cross-origin"), t.emulatorConfig && oi(t.emulatorConfig.host) && (l.credentials = "include"), Pu.fetch()(await Ou(t, t.config.apiHost, n, a), l);
  });
}
async function Du(t, e, n) {
  t._canInitEmulator = !1;
  const r = { ...Tm, ...e };
  try {
    const s = new Cm(t), i = await Promise.race([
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
      let f;
      if (c === "FEDERATED_USER_ID_ALREADY_LINKED")
        f = ns(t, "credential-already-in-use", o);
      else if (c === "EMAIL_EXISTS")
        f = ns(t, "email-already-in-use", o);
      else if (c === "USER_DISABLED")
        f = ns(t, "user-disabled", o);
      else {
        const m = r[c] || c.toLowerCase().replace(/[_\s]+/g, "-");
        f = l ? kr(t, m, l) : nt(t, m);
      }
      throw i.ok || Ru.set(f, i.status), f;
    }
  } catch (s) {
    if (s instanceof Rt)
      throw s;
    Yt(t, "network-request-failed", { message: String(s) });
  }
}
async function Nm(t, e, n, r, s = {}) {
  const i = await rr(t, e, n, r, s);
  return "mfaPendingCredential" in i && Yt(t, "multi-factor-auth-required", {
    _serverResponse: i
  }), i;
}
async function Ou(t, e, n, r) {
  const s = `${e}${n}?${r}`, i = t, o = i.config.emulator ? zo(t.config, s) : `${t.config.apiScheme}://${s}`;
  return Sm.includes(n) && (await i._persistenceManagerAvailable, i._getPersistenceType() === "COOKIE") ? i._getPersistence()._getFinalTarget(o).toString() : o;
}
class Cm {
  clearNetworkTimeout() {
    clearTimeout(this.timer);
  }
  constructor(e) {
    this.auth = e, this.timer = null, this.promise = new Promise((n, r) => {
      this.timer = setTimeout(() => r(nt(
        this.auth,
        "network-request-failed"
        /* AuthErrorCode.NETWORK_REQUEST_FAILED */
      )), Am.get());
    });
  }
}
function ns(t, e, n) {
  const r = {
    appName: t.name
  };
  n.email && (r.email = n.email), n.phoneNumber && (r.phoneNumber = n.phoneNumber);
  const s = nt(t, e, r);
  return s.customData._tokenResponse = n, s;
}
async function km(t, e) {
  return rr(t, "POST", "/v1/accounts:delete", e);
}
async function Os(t, e) {
  return rr(t, "POST", "/v1/accounts:lookup", e);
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
async function Pm(t, e = !1) {
  const n = je(t), r = await n.getIdToken(e), s = Ko(r);
  J(
    s && s.exp && s.auth_time && s.iat,
    n.auth,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  );
  const i = typeof s.firebase == "object" ? s.firebase : void 0, o = i?.sign_in_provider;
  return {
    claims: s,
    token: r,
    authTime: br(Vi(s.auth_time)),
    issuedAtTime: br(Vi(s.iat)),
    expirationTime: br(Vi(s.exp)),
    signInProvider: o || null,
    signInSecondFactor: i?.sign_in_second_factor || null
  };
}
function Vi(t) {
  return Number(t) * 1e3;
}
function Ko(t) {
  const [e, n, r] = t.split(".");
  if (e === void 0 || n === void 0 || r === void 0)
    return ps("JWT malformed, contained fewer than 3 sections"), null;
  try {
    const s = vu(n);
    return s ? JSON.parse(s) : (ps("Failed to decode base64 JWT payload"), null);
  } catch (s) {
    return ps("Caught error parsing JWT payload as JSON", s?.toString()), null;
  }
}
function _c(t) {
  const e = Ko(t);
  return J(
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), J(
    typeof e.exp < "u",
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), J(
    typeof e.iat < "u",
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Number(e.exp) - Number(e.iat);
}
async function Pr(t, e, n = !1) {
  if (n)
    return e;
  try {
    return await e;
  } catch (r) {
    throw Go(r) && t.auth.currentUser === t && await t.auth.signOut(), r;
  }
}
function Go(t) {
  return t instanceof Rt ? t.code === "auth/user-disabled" || t.code === "auth/user-token-expired" : !1;
}
class Rm {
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
    if (Go(e))
      return !1;
    const n = e?.code;
    if (n === "auth/network-request-failed" || n === "auth/too-many-requests" || n === "auth/quota-exceeded" || n === "auth/try-again-later")
      return !0;
    const r = xm(e);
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
class uo {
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
async function Vs(t) {
  const e = t.auth, n = await t.getIdToken(), r = await Pr(t, Os(e, { idToken: n }));
  J(
    r?.users.length,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  );
  const s = r.users[0];
  t._notifyReloadListener(s);
  const i = s.providerUserInfo?.length ? Vu(s.providerUserInfo) : [], o = Om(t.providerData, i), a = t.isAnonymous, c = !(t.email && s.passwordHash) && !o?.length, l = a ? c : !1, f = {
    uid: s.localId,
    displayName: s.displayName || null,
    photoURL: s.photoUrl || null,
    email: s.email || null,
    emailVerified: s.emailVerified || !1,
    phoneNumber: s.phoneNumber || null,
    tenantId: s.tenantId || null,
    providerData: o,
    metadata: new uo(s.createdAt, s.lastLoginAt),
    isAnonymous: l
  };
  Object.assign(t, f);
}
async function Dm(t) {
  const e = je(t);
  await Vs(e), await e.auth._persistUserIfCurrent(e), e.auth._notifyListenersIfCurrent(e);
}
function Om(t, e) {
  return [...t.filter((r) => !e.some((s) => s.providerId === r.providerId)), ...e];
}
function Vu(t) {
  return t.map(({ providerId: e, ...n }) => ({
    providerId: e,
    uid: n.rawId || "",
    displayName: n.displayName || null,
    email: n.email || null,
    phoneNumber: n.phoneNumber || null,
    photoURL: n.photoUrl || null
  }));
}
async function Vm(t, e) {
  const n = await Du(t, {}, async () => {
    const r = Br({
      grant_type: "refresh_token",
      refresh_token: e
    }).slice(1), { tokenApiHost: s, apiKey: i } = t.config, o = await Ou(t, s, "/v1/token", `key=${i}`), a = await t._getAdditionalHeaders();
    a[
      "Content-Type"
      /* HttpHeader.CONTENT_TYPE */
    ] = "application/x-www-form-urlencoded";
    const c = {
      method: "POST",
      headers: a,
      body: r
    };
    return t.emulatorConfig && oi(t.emulatorConfig.host) && (c.credentials = "include"), Pu.fetch()(o, c);
  });
  return {
    accessToken: n.access_token,
    expiresIn: n.expires_in,
    refreshToken: n.refresh_token
  };
}
async function Mm(t, e) {
  return rr(t, "POST", "/v2/accounts:revokeToken", Wo(t, e));
}
class Wn {
  constructor() {
    this.refreshToken = null, this.accessToken = null, this.expirationTime = null;
  }
  get isExpired() {
    return !this.expirationTime || Date.now() > this.expirationTime - 3e5;
  }
  updateFromServerResponse(e) {
    J(
      e.idToken,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), J(
      typeof e.idToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), J(
      typeof e.refreshToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = "expiresIn" in e && typeof e.expiresIn < "u" ? Number(e.expiresIn) : _c(e.idToken);
    this.updateTokensAndExpiration(e.idToken, e.refreshToken, n);
  }
  updateFromIdToken(e) {
    J(
      e.length !== 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = _c(e);
    this.updateTokensAndExpiration(e, null, n);
  }
  async getToken(e, n = !1) {
    return !n && this.accessToken && !this.isExpired ? this.accessToken : (J(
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
    const { accessToken: r, refreshToken: s, expiresIn: i } = await Vm(e, n);
    this.updateTokensAndExpiration(r, s, Number(i));
  }
  updateTokensAndExpiration(e, n, r) {
    this.refreshToken = n || null, this.accessToken = e || null, this.expirationTime = Date.now() + r * 1e3;
  }
  static fromJSON(e, n) {
    const { refreshToken: r, accessToken: s, expirationTime: i } = n, o = new Wn();
    return r && (J(typeof r == "string", "internal-error", {
      appName: e
    }), o.refreshToken = r), s && (J(typeof s == "string", "internal-error", {
      appName: e
    }), o.accessToken = s), i && (J(typeof i == "number", "internal-error", {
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
    return Object.assign(new Wn(), this.toJSON());
  }
  _performRefresh() {
    return zt("not implemented");
  }
}
function Qt(t, e) {
  J(typeof t == "string" || typeof t > "u", "internal-error", { appName: e });
}
class Ze {
  constructor({ uid: e, auth: n, stsTokenManager: r, ...s }) {
    this.providerId = "firebase", this.proactiveRefresh = new Rm(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = n, this.stsTokenManager = r, this.accessToken = r.accessToken, this.displayName = s.displayName || null, this.email = s.email || null, this.emailVerified = s.emailVerified || !1, this.phoneNumber = s.phoneNumber || null, this.photoURL = s.photoURL || null, this.isAnonymous = s.isAnonymous || !1, this.tenantId = s.tenantId || null, this.providerData = s.providerData ? [...s.providerData] : [], this.metadata = new uo(s.createdAt || void 0, s.lastLoginAt || void 0);
  }
  async getIdToken(e) {
    const n = await Pr(this, this.stsTokenManager.getToken(this.auth, e));
    if (J(
      n,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.accessToken !== n) {
      this.accessToken = n;
      try {
        await this.auth._persistUserIfCurrent(this);
      } catch (r) {
        ds(`Failed to persist refreshed token: ${r}`);
      }
      this.auth._notifyListenersIfCurrent(this);
    }
    return n;
  }
  getIdTokenResult(e) {
    return Pm(this, e);
  }
  reload() {
    return Dm(this);
  }
  _assign(e) {
    this !== e && (J(
      this.uid === e.uid,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map((n) => ({ ...n })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager), this.accessToken = this.stsTokenManager.accessToken);
  }
  _clone(e) {
    const n = new Ze({
      ...this,
      auth: e,
      stsTokenManager: this.stsTokenManager._clone()
    });
    return n.metadata._copy(this.metadata), n;
  }
  _onReload(e) {
    J(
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
    e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), r = !0), n && await Vs(this), await this.auth._persistUserIfCurrent(this), r && this.auth._notifyListenersIfCurrent(this);
  }
  async delete() {
    if (at(this.auth.app))
      return Promise.reject(Cn(this.auth));
    const e = await this.getIdToken();
    return await Pr(this, km(this.auth, { idToken: e })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut();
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
    const r = n.displayName ?? void 0, s = n.email ?? void 0, i = n.phoneNumber ?? void 0, o = n.photoURL ?? void 0, a = n.tenantId ?? void 0, c = n._redirectEventId ?? void 0, l = n.createdAt ?? void 0, f = n.lastLoginAt ?? void 0, { uid: m, emailVerified: I, isAnonymous: A, providerData: w, stsTokenManager: T } = n;
    J(
      m && T,
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const R = Wn.fromJSON(this.name, T);
    J(
      typeof m == "string",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), Qt(r, e.name), Qt(s, e.name), J(
      typeof I == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), J(
      typeof A == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), Qt(i, e.name), Qt(o, e.name), Qt(a, e.name), Qt(c, e.name), Qt(l, e.name), Qt(f, e.name);
    const F = new Ze({
      uid: m,
      auth: e,
      email: s,
      emailVerified: I,
      displayName: r,
      isAnonymous: A,
      photoURL: o,
      phoneNumber: i,
      tenantId: a,
      stsTokenManager: R,
      createdAt: l,
      lastLoginAt: f
    });
    return w && Array.isArray(w) && (F.providerData = w.map((L) => ({ ...L }))), c && (F._redirectEventId = c), F;
  }
  /**
   * Initialize a User from an idToken server response
   * @param auth
   * @param idTokenResponse
   */
  static async _fromIdTokenResponse(e, n, r = !1) {
    const s = new Wn();
    s.updateFromServerResponse(n);
    const i = new Ze({
      uid: n.localId,
      auth: e,
      stsTokenManager: s,
      isAnonymous: r
    });
    return await Vs(i), i;
  }
  /**
   * Initialize a User from an idToken server response
   * @param auth
   * @param idTokenResponse
   */
  static async _fromGetAccountInfoResponse(e, n, r) {
    const s = n.users[0];
    J(
      s.localId !== void 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const i = s.providerUserInfo !== void 0 ? Vu(s.providerUserInfo) : [], o = !(s.email && s.passwordHash) && !i?.length, a = new Wn();
    a.updateFromIdToken(r);
    const c = new Ze({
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
      metadata: new uo(s.createdAt, s.lastLoginAt),
      isAnonymous: !(s.email && s.passwordHash) && !i?.length
    };
    return Object.assign(c, l), c;
  }
}
const bc = /* @__PURE__ */ new Map();
function Wt(t) {
  Dn(t instanceof Function, "Expected a class definition");
  let e = bc.get(t);
  return e ? (Dn(e instanceof t, "Instance stored in cache mismatched with class"), e) : (e = new t(), bc.set(t, e), e);
}
class Mu {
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
Mu.type = "NONE";
const fo = Mu;
function gs(t, e, n) {
  return `firebase:${t}:${e}:${n}`;
}
class kn {
  constructor(e, n, r, s = null) {
    this.persistence = e, this.auth = n, this.userKey = r;
    const { config: i, name: o } = this.auth;
    this.fullUserKey = gs(this.userKey, i.apiKey, o), this.fullPersistenceKey = gs("persistence", i.apiKey, o), this.initialUser = s, this.boundEventHandler = () => {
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
        storedUser: Ze._fromJSON(this.auth, r)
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
      const n = await Os(this.auth, { idToken: e }).catch(() => {
      });
      return n ? Ze._fromGetAccountInfoResponse(this.auth, n, e) : null;
    }
    return Ze._fromJSON(this.auth, e);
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
      return new kn(Wt(fo), e, r);
    const s = gs(r, e.config.apiKey, e.name);
    let i = null, o = null;
    const a = /* @__PURE__ */ new Set();
    for (const w of n) {
      let T = null;
      try {
        T = await w._get(s);
      } catch {
        a.add(w);
        continue;
      }
      if (T)
        try {
          let R;
          if (typeof T == "string") {
            const F = await Os(e, {
              idToken: T
            }).catch(() => {
            });
            if (!F)
              break;
            R = await Ze._fromGetAccountInfoResponse(e, F, T);
          } else
            R = Ze._fromJSON(e, T);
          i = R, o = w;
          break;
        } catch {
        }
    }
    const c = /* @__PURE__ */ new Set(), l = (await Promise.all(n.map(async (w) => {
      try {
        if (w._probeAvailability) {
          const { available: T, timedOut: R } = await w._probeAvailability();
          if (T)
            return w;
          R && (a.add(w), c.add(w));
          return;
        }
        if (await w._isAvailable())
          return w;
      } catch {
        return;
      }
    }))).filter((w) => w);
    let f = l[0] || Wt(fo), m = null;
    o && i && (o !== f && (m = i), f = o);
    const I = c.has(f) ? i : null, A = l.filter((w) => w._shouldAllowMigration);
    return !f._shouldAllowMigration || !A.length && !c.has(f) ? new kn(f, e, r, I) : (c.has(f) || (f = A[0], m && await f._set(s, m.toJSON())), await Promise.all(n.map(async (w) => {
      if (w !== f && !a.has(w))
        try {
          await w._remove(s);
        } catch {
        }
    })), new kn(f, e, r, I));
  }
}
function vc(t) {
  const e = t.toLowerCase();
  if (e.includes("opera/") || e.includes("opr/") || e.includes("opios/"))
    return "Opera";
  if ($u(e))
    return "IEMobile";
  if (e.includes("msie") || e.includes("trident/"))
    return "IE";
  if (e.includes("edge/"))
    return "Edge";
  if (Uu(e))
    return "Firefox";
  if (e.includes("silk/"))
    return "Silk";
  if (Bu(e))
    return "Blackberry";
  if (Hu(e))
    return "Webos";
  if (Lu(e))
    return "Safari";
  if ((e.includes("chrome/") || Fu(e)) && !e.includes("edge/"))
    return "Chrome";
  if (ju(e))
    return "Android";
  {
    const n = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/, r = t.match(n);
    if (r?.length === 2)
      return r[1];
  }
  return "Other";
}
function Uu(t = $e()) {
  return /firefox\//i.test(t);
}
function Lu(t = $e()) {
  const e = t.toLowerCase();
  return e.includes("safari/") && !e.includes("chrome/") && !e.includes("crios/") && !e.includes("android");
}
function Fu(t = $e()) {
  return /crios\//i.test(t);
}
function $u(t = $e()) {
  return /iemobile/i.test(t);
}
function ju(t = $e()) {
  return /android/i.test(t);
}
function Bu(t = $e()) {
  return /blackberry/i.test(t);
}
function Hu(t = $e()) {
  return /webos/i.test(t);
}
function qo(t = $e()) {
  return /iphone|ipad|ipod/i.test(t) || /macintosh/i.test(t) && /mobile/i.test(t);
}
function Um(t = $e()) {
  return qo(t) && !!window.navigator?.standalone;
}
function Lm() {
  return qp() && document.documentMode === 10;
}
function zu(t = $e()) {
  return qo(t) || ju(t) || Hu(t) || Bu(t) || /windows phone/i.test(t) || $u(t);
}
function Wu(t, e = []) {
  let n;
  switch (t) {
    case "Browser":
      n = vc($e());
      break;
    case "Worker":
      n = `${vc($e())}-${t}`;
      break;
    default:
      n = t;
  }
  const r = e.length ? e.join(",") : "FirebaseCore-web";
  return `${n}/JsCore/${nr}/${r}`;
}
class Fm {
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
async function $m(t, e = {}) {
  return rr(t, "GET", "/v2/passwordPolicy", Wo(t, e));
}
const jm = 6;
class Bm {
  constructor(e) {
    const n = e.customStrengthOptions;
    this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = n.minPasswordLength ?? jm, n.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = n.maxPasswordLength), n.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = n.containsLowercaseCharacter), n.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = n.containsUppercaseCharacter), n.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = n.containsNumericCharacter), n.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = n.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED" && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = e.allowedNonAlphanumericCharacters?.join("") ?? "", this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1, this.schemaVersion = e.schemaVersion;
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
class Hm {
  constructor(e, n, r, s) {
    this.app = e, this.heartbeatServiceProvider = n, this.appCheckServiceProvider = r, this.config = s, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new wc(this), this.idTokenSubscription = new wc(this), this.beforeStateQueue = new Fm(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = ku, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = { appVerificationDisabledForTesting: !1 }, this.frameworks = [], this.name = e.name, this.clientVersion = s.sdkClientVersion, this._persistenceManagerAvailable = new Promise((i) => this._resolvePersistenceManagerAvailable = i);
  }
  _initializeWithPersistence(e, n) {
    return n && (this._popupRedirectResolver = Wt(n)), this._initializationPromise = this.queue(async () => {
      if (!this._deleted) {
        try {
          this.persistenceManager = await kn.create(this, e);
        } catch (r) {
          ds(`Failed to initialize persistence: ${r}`), this.persistenceManager = await kn.create(this, []);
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
            ds(`Failed to initialize current user: ${r}`);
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
        n && J(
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
      const n = await Os(this, { idToken: e }), r = await Ze._fromGetAccountInfoResponse(this, n, e);
      await this.directlySetCurrentUser(r);
    } catch (n) {
      console.warn("FirebaseServerApp could not login user with provided authIdToken: ", n), await this.directlySetCurrentUser(null);
    }
  }
  async initializeCurrentUser(e) {
    if (at(this.app)) {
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
    return J(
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
      await Vs(e);
    } catch (i) {
      if (Go(i))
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
    this.languageCode = Em();
  }
  async _delete() {
    this._deleted = !0;
  }
  async updateCurrentUser(e) {
    if (at(this.app))
      return Promise.reject(Cn(this));
    const n = e ? je(e) : null;
    return n && J(
      n.auth.config.apiKey === this.config.apiKey,
      this,
      "invalid-user-token"
      /* AuthErrorCode.INVALID_AUTH */
    ), this._updateCurrentUser(n && n._clone(this));
  }
  async _updateCurrentUser(e, n = !1) {
    if (!this._deleted)
      return e && J(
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
    return at(this.app) ? Promise.reject(Cn(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(
      null,
      /* skipBeforeStateCallbacks */
      !0
    ));
  }
  setPersistence(e) {
    return at(this.app) ? Promise.reject(Cn(this)) : this.queue(async () => {
      await this.assertedPersistence.setPersistence(Wt(e));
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
    const e = await $m(this), n = new Bm(e);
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
      this.tenantId != null && (r.tenantId = this.tenantId), await Mm(this, r);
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
      const n = e && Wt(e) || this._popupRedirectResolver;
      J(
        n,
        this,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      ), this.redirectPersistenceManager = await kn.create(
        this,
        [Wt(n._redirectPersistence)],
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
      const s = r?.message || String(r), i = kr(this, "internal-error", `An internal AuthError has occurred: ${s}`);
      throw i.customData = { originalError: r }, i;
    }
    if (!(this._deleted || e !== this.currentUser) && !n.persisted) {
      const r = n.storedUser ?? null;
      r && J(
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
    if (J(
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
        const o = i?.message || String(i), a = kr(this, "internal-error", `An internal AuthError has occurred: ${o}`);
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
    return J(
      this.persistenceManager,
      this,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.persistenceManager;
  }
  _logFramework(e) {
    !e || this.frameworks.includes(e) || (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = Wu(this.config.clientPlatform, this._getFrameworks()));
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
    if (at(this.app) && this.app.settings.appCheckToken)
      return this.app.settings.appCheckToken;
    const e = await this.appCheckServiceProvider.getImmediate({ optional: !0 })?.getToken();
    return e?.error && ds(`Error while retrieving App Check token: ${e.error}`), e?.token;
  }
}
function Jo(t) {
  return je(t);
}
class wc {
  constructor(e) {
    this.auth = e, this.observer = null, this.addObserver = eg((n) => this.observer = n);
  }
  get next() {
    return J(
      this.observer,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.observer.next.bind(this.observer);
  }
}
let Yo = {
  async loadJS() {
    throw new Error("Unable to load external scripts");
  },
  recaptchaV2Script: "",
  recaptchaEnterpriseScript: "",
  gapiScript: ""
};
function zm(t) {
  Yo = t;
}
function Wm(t) {
  return Yo.loadJS(t);
}
function Km() {
  return Yo.gapiScript;
}
function Gm(t) {
  return `__${t}${Math.floor(Math.random() * 1e6)}`;
}
function Ic(t, e) {
  const n = Tu(t, "auth");
  if (n.isInitialized()) {
    const s = n.getImmediate(), i = n.getOptions();
    if (Nr(i, e ?? {}))
      return s;
    Yt(
      s,
      "already-initialized"
      /* AuthErrorCode.ALREADY_INITIALIZED */
    );
  }
  return n.initialize({ options: e });
}
function qm(t, e) {
  const n = e?.persistence || [], r = (Array.isArray(n) ? n : [n]).map(Wt);
  e?.errorMap && t._updateErrorMap(e.errorMap), t._initializeWithPersistence(r, e?.popupRedirectResolver);
}
class Ku {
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
    return zt("not implemented");
  }
  /** @internal */
  _getIdTokenResponse(e) {
    return zt("not implemented");
  }
  /** @internal */
  _linkToIdToken(e, n) {
    return zt("not implemented");
  }
  /** @internal */
  _getReauthenticationResolver(e) {
    return zt("not implemented");
  }
}
async function Kn(t, e) {
  return Nm(t, "POST", "/v1/accounts:signInWithIdp", Wo(t, e));
}
const Jm = "http://localhost";
class On extends Ku {
  constructor() {
    super(...arguments), this.pendingToken = null;
  }
  /** @internal */
  static _fromParams(e) {
    const n = new On(e.providerId, e.signInMethod);
    return e.idToken || e.accessToken ? (e.idToken && (n.idToken = e.idToken), e.accessToken && (n.accessToken = e.accessToken), e.nonce && !e.pendingToken && (n.nonce = e.nonce), e.pendingToken && (n.pendingToken = e.pendingToken)) : e.oauthToken && e.oauthTokenSecret ? (n.accessToken = e.oauthToken, n.secret = e.oauthTokenSecret) : Yt(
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
    const o = new On(r, s);
    return o.idToken = i.idToken || void 0, o.accessToken = i.accessToken || void 0, o.secret = i.secret, o.nonce = i.nonce, o.pendingToken = i.pendingToken || null, o;
  }
  /** @internal */
  _getIdTokenResponse(e) {
    const n = this.buildRequest();
    return Kn(e, n);
  }
  /** @internal */
  _linkToIdToken(e, n) {
    const r = this.buildRequest();
    return r.idToken = n, Kn(e, r);
  }
  /** @internal */
  _getReauthenticationResolver(e) {
    const n = this.buildRequest();
    return n.autoCreate = !1, Kn(e, n);
  }
  buildRequest() {
    const e = {
      requestUri: Jm,
      returnSecureToken: !0
    };
    if (this.pendingToken)
      e.pendingToken = this.pendingToken;
    else {
      const n = {};
      this.idToken && (n.id_token = this.idToken), this.accessToken && (n.access_token = this.accessToken), this.secret && (n.oauth_token_secret = this.secret), n.providerId = this.providerId, this.nonce && !this.pendingToken && (n.nonce = this.nonce), e.postBody = Br(n);
    }
    return e;
  }
}
class Xo {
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
class zr extends Xo {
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
class nn extends zr {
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
    return On._fromParams({
      providerId: nn.PROVIDER_ID,
      signInMethod: nn.FACEBOOK_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return nn.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return nn.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken)
      return null;
    try {
      return nn.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
nn.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
nn.PROVIDER_ID = "facebook.com";
class jt extends zr {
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
    return On._fromParams({
      providerId: jt.PROVIDER_ID,
      signInMethod: jt.GOOGLE_SIGN_IN_METHOD,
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
    return jt.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return jt.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e)
      return null;
    const { oauthIdToken: n, oauthAccessToken: r } = e;
    if (!n && !r)
      return null;
    try {
      return jt.credential(n, r);
    } catch {
      return null;
    }
  }
}
jt.GOOGLE_SIGN_IN_METHOD = "google.com";
jt.PROVIDER_ID = "google.com";
class rn extends zr {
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
    return On._fromParams({
      providerId: rn.PROVIDER_ID,
      signInMethod: rn.GITHUB_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return rn.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return rn.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken)
      return null;
    try {
      return rn.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
rn.GITHUB_SIGN_IN_METHOD = "github.com";
rn.PROVIDER_ID = "github.com";
class sn extends zr {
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
    return On._fromParams({
      providerId: sn.PROVIDER_ID,
      signInMethod: sn.TWITTER_SIGN_IN_METHOD,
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
    if (!e)
      return null;
    const { oauthAccessToken: n, oauthTokenSecret: r } = e;
    if (!n || !r)
      return null;
    try {
      return sn.credential(n, r);
    } catch {
      return null;
    }
  }
}
sn.TWITTER_SIGN_IN_METHOD = "twitter.com";
sn.PROVIDER_ID = "twitter.com";
class Xn {
  constructor(e) {
    this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType;
  }
  static async _fromIdTokenResponse(e, n, r, s = !1) {
    const i = await Ze._fromIdTokenResponse(e, r, s), o = Ec(r);
    return new Xn({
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
    const s = Ec(r);
    return new Xn({
      user: e,
      providerId: s,
      _tokenResponse: r,
      operationType: n
    });
  }
}
function Ec(t) {
  return t.providerId ? t.providerId : "phoneNumber" in t ? "phone" : null;
}
class Ms extends Rt {
  constructor(e, n, r, s) {
    super(n.code, n.message), this.operationType = r, this.user = s, Object.setPrototypeOf(this, Ms.prototype), this.customData = {
      appName: e.name,
      tenantId: e.tenantId ?? void 0,
      _serverResponse: n.customData._serverResponse,
      operationType: r
    };
  }
  static _fromErrorAndOperation(e, n, r, s) {
    return new Ms(e, n, r, s);
  }
}
function Gu(t, e, n, r) {
  return (e === "reauthenticate" ? n._getReauthenticationResolver(t) : n._getIdTokenResponse(t)).catch((i) => {
    throw i.code === "auth/multi-factor-auth-required" ? Ms._fromErrorAndOperation(t, i, e, r) : i;
  });
}
async function Ym(t, e, n = !1) {
  const r = await Pr(t, e._linkToIdToken(t.auth, await t.getIdToken()), n);
  return Xn._forOperation(t, "link", r);
}
async function Xm(t, e, n = !1) {
  const { auth: r } = t;
  if (at(r.app))
    return Promise.reject(Cn(r));
  const s = "reauthenticate";
  try {
    const i = await Pr(t, Gu(r, s, e, t), n);
    J(
      i.idToken,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const o = Ko(i.idToken);
    J(
      o,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const { sub: a } = o;
    return J(
      t.uid === a,
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), Xn._forOperation(t, s, i);
  } catch (i) {
    throw i?.code === "auth/user-not-found" && Yt(
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), i;
  }
}
async function Zm(t, e, n = !1) {
  if (at(t.app))
    return Promise.reject(Cn(t));
  const r = "signIn", s = await Gu(t, r, e), i = await Xn._fromIdTokenResponse(t, r, s);
  return n || await t._updateCurrentUser(i.user), i;
}
function Qm(t, e, n, r) {
  return je(t).onAuthStateChanged(e, n, r);
}
function e0(t, e) {
  return je(t).updateCurrentUser(e);
}
function rs(t) {
  return je(t).signOut();
}
const Tc = "__sak";
class qu {
  constructor(e, n) {
    this.storageRetriever = e, this.type = n;
  }
  _isAvailable() {
    try {
      return this.storage ? (this.storage.setItem(Tc, "1"), this.storage.removeItem(Tc), Promise.resolve(!0)) : Promise.resolve(!1);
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
const t0 = 1e3, n0 = 10;
class Ju extends qu {
  constructor() {
    super(
      () => window.localStorage,
      "LOCAL"
      /* PersistenceType.LOCAL */
    ), this.boundEventHandler = (e, n) => this.onStorageEvent(e, n), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.fallbackToPolling = zu(), this._shouldAllowMigration = !0;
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
    Lm() && i !== e.newValue && e.newValue !== e.oldValue ? setTimeout(s, n0) : s();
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
    }, t0);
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
Ju.type = "LOCAL";
const r0 = Ju;
class Yu extends qu {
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
Yu.type = "SESSION";
const Xu = Yu;
function Zu(t = "", e = 10) {
  let n = "";
  for (let r = 0; r < e; r++)
    n += Math.floor(Math.random() * 10);
  return t + n;
}
function dn() {
  return window;
}
function s0(t) {
  dn().location.href = t;
}
new Hr(3e4, 6e4);
function Qu(t, e) {
  return e ? Wt(e) : (J(
    t._popupRedirectResolver,
    t,
    "argument-error"
    /* AuthErrorCode.ARGUMENT_ERROR */
  ), t._popupRedirectResolver);
}
class Zo extends Ku {
  constructor(e) {
    super(
      "custom",
      "custom"
      /* ProviderId.CUSTOM */
    ), this.params = e;
  }
  _getIdTokenResponse(e) {
    return Kn(e, this._buildIdpRequest());
  }
  _linkToIdToken(e, n) {
    return Kn(e, this._buildIdpRequest(n));
  }
  _getReauthenticationResolver(e) {
    return Kn(e, this._buildIdpRequest());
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
function i0(t) {
  return Zm(t.auth, new Zo(t), t.bypassAuthState);
}
function o0(t) {
  const { auth: e, user: n } = t;
  return J(
    n,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Xm(n, new Zo(t), t.bypassAuthState);
}
async function a0(t) {
  const { auth: e, user: n } = t;
  return J(
    n,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Ym(n, new Zo(t), t.bypassAuthState);
}
class ef {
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
    } catch (f) {
      this.reject(f);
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
        return i0;
      case "linkViaPopup":
      case "linkViaRedirect":
        return a0;
      case "reauthViaPopup":
      case "reauthViaRedirect":
        return o0;
      default:
        Yt(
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
const c0 = new Hr(2e3, 1e4);
async function l0(t, e, n) {
  if (at(t.app))
    return Promise.reject(nt(
      t,
      "operation-not-supported-in-this-environment"
      /* AuthErrorCode.OPERATION_NOT_SUPPORTED */
    ));
  const r = Jo(t);
  vm(t, e, Xo);
  const s = Qu(r, n);
  return new on(r, "signInViaPopup", e, s).executeNotNull();
}
class on extends ef {
  constructor(e, n, r, s, i) {
    super(e, n, s, i), this.provider = r, this.authWindow = null, this.pollId = null, this.pollStopped = !1, on.currentPopupAction && on.currentPopupAction.cancel(), on.currentPopupAction = this;
  }
  async executeNotNull() {
    const e = await this.execute();
    return J(
      e,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), e;
  }
  async onExecution() {
    Dn(this.filter.length === 1, "Popup operations only handle one event");
    const e = Zu();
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
      n || this.reject(nt(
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
    this.reject(nt(
      this.auth,
      "cancelled-popup-request"
      /* AuthErrorCode.EXPIRED_POPUP_REQUEST */
    ));
  }
  cleanUp() {
    this.authWindow && this.authWindow.close(), this.stopPolling(), this.authWindow = null, on.currentPopupAction === this && (on.currentPopupAction = null);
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
              this.pollId = null, !this.pollStopped && this.reject(nt(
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
        this.pollId = window.setTimeout(e, c0.get());
      }
    };
    e();
  }
}
on.currentPopupAction = null;
const u0 = "pendingRedirect", ms = /* @__PURE__ */ new Map();
class f0 extends ef {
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
    let e = ms.get(this.auth._key());
    if (!e) {
      try {
        const r = await h0(this.resolver, this.auth) ? await super.execute() : null;
        e = () => Promise.resolve(r);
      } catch (n) {
        e = () => Promise.reject(n);
      }
      ms.set(this.auth._key(), e);
    }
    return this.bypassAuthState || ms.set(this.auth._key(), () => Promise.resolve(null)), e();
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
async function h0(t, e) {
  const n = g0(e), r = p0(t);
  if (!await r._isAvailable())
    return !1;
  const s = await r._get(n) === "true";
  return await r._remove(n), s;
}
function d0(t, e) {
  ms.set(t._key(), e);
}
function p0(t) {
  return Wt(t._redirectPersistence);
}
function g0(t) {
  return gs(u0, t.config.apiKey, t.name);
}
async function m0(t, e, n = !1) {
  if (at(t.app))
    return Promise.reject(Cn(t));
  const r = Jo(t), s = Qu(r, e), o = await new f0(r, s, n).execute();
  return o && !n && (delete o.user._redirectEventId, await r._persistUserIfCurrent(o.user), await r._setRedirectUser(null, e)), o;
}
const y0 = 600 * 1e3;
class _0 {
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
    }), this.hasHandledPotentialRedirect || !b0(e) || (this.hasHandledPotentialRedirect = !0, n || (this.queuedRedirectEvent = e, n = !0)), n;
  }
  sendToConsumer(e, n) {
    if (e.error && !tf(e)) {
      const r = e.error.code?.split("auth/")[1] || "internal-error";
      n.onError(nt(this.auth, r));
    } else
      n.onAuthEvent(e);
  }
  isEventForConsumer(e, n) {
    const r = n.eventId === null || !!e.eventId && e.eventId === n.eventId;
    return n.filter.includes(e.type) && r;
  }
  hasEventBeenHandled(e) {
    return Date.now() - this.lastProcessedEventTime >= y0 && this.cachedEventUids.clear(), this.cachedEventUids.has(Sc(e));
  }
  saveEventToCache(e) {
    this.cachedEventUids.add(Sc(e)), this.lastProcessedEventTime = Date.now();
  }
}
function Sc(t) {
  return [t.type, t.eventId, t.sessionId, t.tenantId].filter((e) => e).join("-");
}
function tf({ type: t, error: e }) {
  return t === "unknown" && e?.code === "auth/no-auth-event";
}
function b0(t) {
  switch (t.type) {
    case "signInViaRedirect":
    case "linkViaRedirect":
    case "reauthViaRedirect":
      return !0;
    case "unknown":
      return tf(t);
    default:
      return !1;
  }
}
async function v0(t, e = {}) {
  return rr(t, "GET", "/v1/projects", e);
}
const w0 = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, I0 = /^https?/;
async function E0(t) {
  if (t.config.emulator)
    return;
  const { authorizedDomains: e } = await v0(t);
  for (const n of e)
    try {
      if (T0(n))
        return;
    } catch {
    }
  Yt(
    t,
    "unauthorized-domain"
    /* AuthErrorCode.INVALID_ORIGIN */
  );
}
function T0(t) {
  const e = lo(), { protocol: n, hostname: r } = new URL(e);
  if (t.startsWith("chrome-extension://")) {
    const o = new URL(t);
    return o.hostname === "" && r === "" ? n === "chrome-extension:" && t.replace("chrome-extension://", "") === e.replace("chrome-extension://", "") : n === "chrome-extension:" && o.hostname === r;
  }
  if (!I0.test(n))
    return !1;
  if (w0.test(t))
    return r === t;
  const s = t.replace(/\./g, "\\.");
  return new RegExp("^(.+\\." + s + "|" + s + ")$", "i").test(r);
}
const S0 = new Hr(3e4, 6e4);
function Ac() {
  const t = dn().___jsl;
  if (t?.H) {
    for (const e of Object.keys(t.H))
      if (t.H[e].r = t.H[e].r || [], t.H[e].L = t.H[e].L || [], t.H[e].r = [...t.H[e].L], t.CP)
        for (let n = 0; n < t.CP.length; n++)
          t.CP[n] = null;
  }
}
function A0(t) {
  return new Promise((e, n) => {
    function r() {
      Ac(), gapi.load("gapi.iframes", {
        callback: () => {
          e(gapi.iframes.getContext());
        },
        ontimeout: () => {
          Ac(), n(nt(
            t,
            "network-request-failed"
            /* AuthErrorCode.NETWORK_REQUEST_FAILED */
          ));
        },
        timeout: S0.get()
      });
    }
    if (dn().gapi?.iframes?.Iframe)
      e(gapi.iframes.getContext());
    else if (dn().gapi?.load)
      r();
    else {
      const s = Gm("iframefcb");
      return dn()[s] = () => {
        gapi.load ? r() : n(nt(
          t,
          "network-request-failed"
          /* AuthErrorCode.NETWORK_REQUEST_FAILED */
        ));
      }, Wm(`${Km()}?onload=${s}`).catch((i) => n(i));
    }
  }).catch((e) => {
    throw ys = null, e;
  });
}
let ys = null;
function x0(t) {
  return ys = ys || A0(t), ys;
}
const N0 = new Hr(5e3, 15e3), C0 = "__/auth/iframe", k0 = "emulator/auth/iframe", P0 = {
  style: {
    position: "absolute",
    top: "-100px",
    width: "1px",
    height: "1px"
  },
  "aria-hidden": "true",
  tabindex: "-1"
}, R0 = /* @__PURE__ */ new Map([
  ["identitytoolkit.googleapis.com", "p"],
  // production
  ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
  // staging
  ["test-identitytoolkit.sandbox.googleapis.com", "t"]
  // test
]);
function D0(t) {
  const e = t.config;
  J(
    e.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  );
  const n = e.emulator ? zo(e, k0) : `https://${t.config.authDomain}/${C0}`, r = {
    apiKey: e.apiKey,
    appName: t.name,
    v: nr
  }, s = R0.get(t.config.apiHost);
  s && (r.eid = s);
  const i = t._getFrameworks();
  return i.length && (r.fw = i.join(",")), `${n}?${Br(r).slice(1)}`;
}
async function O0(t) {
  const e = await x0(t), n = dn().gapi;
  return J(
    n,
    t,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), e.open({
    where: document.body,
    url: D0(t),
    messageHandlersFilter: n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
    attributes: P0,
    dontclear: !0
  }, (r) => new Promise(async (s, i) => {
    await r.restyle({
      // Prevent iframe from closing on mouse out.
      setHideOnLeave: !1
    });
    const o = nt(
      t,
      "network-request-failed"
      /* AuthErrorCode.NETWORK_REQUEST_FAILED */
    ), a = dn().setTimeout(() => {
      i(o);
    }, N0.get());
    function c() {
      dn().clearTimeout(a), s(r);
    }
    r.ping(c).then(c, () => {
      i(o);
    });
  }));
}
const V0 = {
  location: "yes",
  resizable: "yes",
  statusbar: "yes",
  toolbar: "no"
}, M0 = 500, U0 = 600, L0 = "_blank", F0 = "http://localhost";
class xc {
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
function $0(t, e, n, r = M0, s = U0) {
  const i = Math.max((window.screen.availHeight - s) / 2, 0).toString(), o = Math.max((window.screen.availWidth - r) / 2, 0).toString();
  let a = "";
  const c = {
    ...V0,
    width: r.toString(),
    height: s.toString(),
    top: i,
    left: o
  }, l = $e().toLowerCase();
  n && (a = Fu(l) ? L0 : n), Uu(l) && (e = e || F0, c.scrollbars = "yes");
  const f = Object.entries(c).reduce((I, [A, w]) => `${I}${A}=${w},`, "");
  if (Um(l) && a !== "_self")
    return j0(e || "", a), new xc(null);
  const m = window.open(e || "", a, f);
  J(
    m,
    t,
    "popup-blocked"
    /* AuthErrorCode.POPUP_BLOCKED */
  );
  try {
    m.focus();
  } catch {
  }
  return new xc(m);
}
function j0(t, e) {
  const n = document.createElement("a");
  n.href = t, n.target = e;
  const r = document.createEvent("MouseEvent");
  r.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), n.dispatchEvent(r);
}
const B0 = "__/auth/handler", H0 = "emulator/auth/handler", z0 = encodeURIComponent("fac");
async function Nc(t, e, n, r, s, i) {
  J(
    t.config.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  ), J(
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
    v: nr,
    eventId: s
  };
  if (e instanceof Xo) {
    e.setDefaultLanguage(t.languageCode), o.providerId = e.providerId || "", Qp(e.getCustomParameters()) || (o.customParameters = JSON.stringify(e.getCustomParameters()));
    for (const [f, m] of Object.entries({}))
      o[f] = m;
  }
  if (e instanceof zr) {
    const f = e.getScopes().filter((m) => m !== "");
    f.length > 0 && (o.scopes = f.join(","));
  }
  t.tenantId && (o.tid = t.tenantId);
  const a = o;
  for (const f of Object.keys(a))
    a[f] === void 0 && delete a[f];
  const c = await t._getAppCheckToken(), l = c ? `#${z0}=${encodeURIComponent(c)}` : "";
  return `${W0(t)}?${Br(a).slice(1)}${l}`;
}
function W0({ config: t }) {
  return t.emulator ? zo(t, H0) : `https://${t.authDomain}/${B0}`;
}
const Mi = "webStorageSupport";
class K0 {
  constructor() {
    this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = Xu, this._completeRedirectFn = m0, this._overrideRedirectResult = d0;
  }
  // Wrapping in async even though we don't await anywhere in order
  // to make sure errors are raised as promise rejections
  async _openPopup(e, n, r, s) {
    Dn(this.eventManagers[e._key()]?.manager, "_initialize() not called before _openPopup()");
    const i = await Nc(e, n, r, lo(), s);
    return $0(e, i, Zu());
  }
  async _openRedirect(e, n, r, s) {
    await this._originValidation(e);
    const i = await Nc(e, n, r, lo(), s);
    return s0(i), new Promise(() => {
    });
  }
  _initialize(e) {
    const n = e._key();
    if (this.eventManagers[n]) {
      const { manager: s, promise: i } = this.eventManagers[n];
      return s ? Promise.resolve(s) : (Dn(i, "If manager is not set, promise should be"), i);
    }
    const r = this.initAndGetManager(e);
    return this.eventManagers[n] = { promise: r }, r.catch(() => {
      delete this.eventManagers[n];
    }), r;
  }
  async initAndGetManager(e) {
    const n = await O0(e), r = new _0(e);
    return n.register("authEvent", (s) => (J(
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
    this.iframes[e._key()].send(Mi, { type: Mi }, (s) => {
      const i = s?.[0]?.[Mi];
      i !== void 0 && n(!!i), Yt(
        e,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
    }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
  }
  _originValidation(e) {
    const n = e._key();
    return this.originValidationPromises[n] || (this.originValidationPromises[n] = E0(e)), this.originValidationPromises[n];
  }
  get _shouldInitProactively() {
    return zu() || Lu() || qo();
  }
}
const Cc = K0;
var kc = "@firebase/auth", Pc = "1.13.13";
class G0 {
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
    J(
      this.auth._initializationPromise,
      "dependent-sdk-initialized-before-auth"
      /* AuthErrorCode.DEPENDENT_SDK_INIT_BEFORE_AUTH */
    );
  }
  updateProactiveRefresh() {
    this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh();
  }
}
function q0(t) {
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
function J0(t) {
  Yn(new Rn(
    "auth",
    (e, { options: n }) => {
      const r = e.getProvider("app").getImmediate(), s = e.getProvider("heartbeat"), i = e.getProvider("app-check-internal"), { apiKey: o, authDomain: a } = r.options;
      J(o && !o.includes(":"), "invalid-api-key", { appName: r.name });
      const c = {
        apiKey: o,
        authDomain: a,
        clientPlatform: t,
        apiHost: "identitytoolkit.googleapis.com",
        tokenApiHost: "securetoken.googleapis.com",
        apiScheme: "https",
        sdkClientVersion: Wu(t)
      }, l = new Hm(r, s, i, c);
      return qm(l, n), l;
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
  })), Yn(new Rn(
    "auth-internal",
    (e) => {
      const n = Jo(e.getProvider(
        "auth"
        /* _ComponentName.AUTH */
      ).getImmediate());
      return ((r) => new G0(r))(n);
    },
    "PRIVATE"
    /* ComponentType.PRIVATE */
  ).setInstantiationMode(
    "EXPLICIT"
    /* InstantiationMode.EXPLICIT */
  )), hn(kc, Pc, q0(t)), hn(kc, Pc, "esm2020");
}
function Y0() {
  return document.getElementsByTagName("head")?.[0] ?? document;
}
function X0(t) {
  return new Promise((e, n) => {
    const r = document.createElement("script");
    try {
      mm(r, t);
    } catch (s) {
      n(s);
      return;
    }
    r.onload = e, r.onerror = (s) => {
      const i = nt(
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      i.customData = s, n(i);
    }, r.type = "text/javascript", r.charset = "UTF-8", Y0().appendChild(r);
  });
}
const Z0 = 300;
jp("authIdTokenMaxAge");
zm({
  loadJS: X0,
  gapiScript: "https://apis.google.com/js/api.js",
  recaptchaV2Script: "https://www.google.com/recaptcha/api.js",
  recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render="
});
J0(
  "Browser"
  /* ClientPlatform.BROWSER */
);
var Rc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
var nf;
(function() {
  var t;
  function e(p, u) {
    function h() {
    }
    h.prototype = u.prototype, p.F = u.prototype, p.prototype = new h(), p.prototype.constructor = p, p.D = function(_, b, v) {
      for (var g = Array(arguments.length - 2), Ne = 2; Ne < arguments.length; Ne++) g[Ne - 2] = arguments[Ne];
      return u.prototype[b].apply(_, g);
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
  function s(p, u, h) {
    h || (h = 0);
    const _ = Array(16);
    if (typeof u == "string") for (var b = 0; b < 16; ++b) _[b] = u.charCodeAt(h++) | u.charCodeAt(h++) << 8 | u.charCodeAt(h++) << 16 | u.charCodeAt(h++) << 24;
    else for (b = 0; b < 16; ++b) _[b] = u[h++] | u[h++] << 8 | u[h++] << 16 | u[h++] << 24;
    u = p.g[0], h = p.g[1], b = p.g[2];
    let v = p.g[3], g;
    g = u + (v ^ h & (b ^ v)) + _[0] + 3614090360 & 4294967295, u = h + (g << 7 & 4294967295 | g >>> 25), g = v + (b ^ u & (h ^ b)) + _[1] + 3905402710 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = b + (h ^ v & (u ^ h)) + _[2] + 606105819 & 4294967295, b = v + (g << 17 & 4294967295 | g >>> 15), g = h + (u ^ b & (v ^ u)) + _[3] + 3250441966 & 4294967295, h = b + (g << 22 & 4294967295 | g >>> 10), g = u + (v ^ h & (b ^ v)) + _[4] + 4118548399 & 4294967295, u = h + (g << 7 & 4294967295 | g >>> 25), g = v + (b ^ u & (h ^ b)) + _[5] + 1200080426 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = b + (h ^ v & (u ^ h)) + _[6] + 2821735955 & 4294967295, b = v + (g << 17 & 4294967295 | g >>> 15), g = h + (u ^ b & (v ^ u)) + _[7] + 4249261313 & 4294967295, h = b + (g << 22 & 4294967295 | g >>> 10), g = u + (v ^ h & (b ^ v)) + _[8] + 1770035416 & 4294967295, u = h + (g << 7 & 4294967295 | g >>> 25), g = v + (b ^ u & (h ^ b)) + _[9] + 2336552879 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = b + (h ^ v & (u ^ h)) + _[10] + 4294925233 & 4294967295, b = v + (g << 17 & 4294967295 | g >>> 15), g = h + (u ^ b & (v ^ u)) + _[11] + 2304563134 & 4294967295, h = b + (g << 22 & 4294967295 | g >>> 10), g = u + (v ^ h & (b ^ v)) + _[12] + 1804603682 & 4294967295, u = h + (g << 7 & 4294967295 | g >>> 25), g = v + (b ^ u & (h ^ b)) + _[13] + 4254626195 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = b + (h ^ v & (u ^ h)) + _[14] + 2792965006 & 4294967295, b = v + (g << 17 & 4294967295 | g >>> 15), g = h + (u ^ b & (v ^ u)) + _[15] + 1236535329 & 4294967295, h = b + (g << 22 & 4294967295 | g >>> 10), g = u + (b ^ v & (h ^ b)) + _[1] + 4129170786 & 4294967295, u = h + (g << 5 & 4294967295 | g >>> 27), g = v + (h ^ b & (u ^ h)) + _[6] + 3225465664 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = b + (u ^ h & (v ^ u)) + _[11] + 643717713 & 4294967295, b = v + (g << 14 & 4294967295 | g >>> 18), g = h + (v ^ u & (b ^ v)) + _[0] + 3921069994 & 4294967295, h = b + (g << 20 & 4294967295 | g >>> 12), g = u + (b ^ v & (h ^ b)) + _[5] + 3593408605 & 4294967295, u = h + (g << 5 & 4294967295 | g >>> 27), g = v + (h ^ b & (u ^ h)) + _[10] + 38016083 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = b + (u ^ h & (v ^ u)) + _[15] + 3634488961 & 4294967295, b = v + (g << 14 & 4294967295 | g >>> 18), g = h + (v ^ u & (b ^ v)) + _[4] + 3889429448 & 4294967295, h = b + (g << 20 & 4294967295 | g >>> 12), g = u + (b ^ v & (h ^ b)) + _[9] + 568446438 & 4294967295, u = h + (g << 5 & 4294967295 | g >>> 27), g = v + (h ^ b & (u ^ h)) + _[14] + 3275163606 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = b + (u ^ h & (v ^ u)) + _[3] + 4107603335 & 4294967295, b = v + (g << 14 & 4294967295 | g >>> 18), g = h + (v ^ u & (b ^ v)) + _[8] + 1163531501 & 4294967295, h = b + (g << 20 & 4294967295 | g >>> 12), g = u + (b ^ v & (h ^ b)) + _[13] + 2850285829 & 4294967295, u = h + (g << 5 & 4294967295 | g >>> 27), g = v + (h ^ b & (u ^ h)) + _[2] + 4243563512 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = b + (u ^ h & (v ^ u)) + _[7] + 1735328473 & 4294967295, b = v + (g << 14 & 4294967295 | g >>> 18), g = h + (v ^ u & (b ^ v)) + _[12] + 2368359562 & 4294967295, h = b + (g << 20 & 4294967295 | g >>> 12), g = u + (h ^ b ^ v) + _[5] + 4294588738 & 4294967295, u = h + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ h ^ b) + _[8] + 2272392833 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = b + (v ^ u ^ h) + _[11] + 1839030562 & 4294967295, b = v + (g << 16 & 4294967295 | g >>> 16), g = h + (b ^ v ^ u) + _[14] + 4259657740 & 4294967295, h = b + (g << 23 & 4294967295 | g >>> 9), g = u + (h ^ b ^ v) + _[1] + 2763975236 & 4294967295, u = h + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ h ^ b) + _[4] + 1272893353 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = b + (v ^ u ^ h) + _[7] + 4139469664 & 4294967295, b = v + (g << 16 & 4294967295 | g >>> 16), g = h + (b ^ v ^ u) + _[10] + 3200236656 & 4294967295, h = b + (g << 23 & 4294967295 | g >>> 9), g = u + (h ^ b ^ v) + _[13] + 681279174 & 4294967295, u = h + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ h ^ b) + _[0] + 3936430074 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = b + (v ^ u ^ h) + _[3] + 3572445317 & 4294967295, b = v + (g << 16 & 4294967295 | g >>> 16), g = h + (b ^ v ^ u) + _[6] + 76029189 & 4294967295, h = b + (g << 23 & 4294967295 | g >>> 9), g = u + (h ^ b ^ v) + _[9] + 3654602809 & 4294967295, u = h + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ h ^ b) + _[12] + 3873151461 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = b + (v ^ u ^ h) + _[15] + 530742520 & 4294967295, b = v + (g << 16 & 4294967295 | g >>> 16), g = h + (b ^ v ^ u) + _[2] + 3299628645 & 4294967295, h = b + (g << 23 & 4294967295 | g >>> 9), g = u + (b ^ (h | ~v)) + _[0] + 4096336452 & 4294967295, u = h + (g << 6 & 4294967295 | g >>> 26), g = v + (h ^ (u | ~b)) + _[7] + 1126891415 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = b + (u ^ (v | ~h)) + _[14] + 2878612391 & 4294967295, b = v + (g << 15 & 4294967295 | g >>> 17), g = h + (v ^ (b | ~u)) + _[5] + 4237533241 & 4294967295, h = b + (g << 21 & 4294967295 | g >>> 11), g = u + (b ^ (h | ~v)) + _[12] + 1700485571 & 4294967295, u = h + (g << 6 & 4294967295 | g >>> 26), g = v + (h ^ (u | ~b)) + _[3] + 2399980690 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = b + (u ^ (v | ~h)) + _[10] + 4293915773 & 4294967295, b = v + (g << 15 & 4294967295 | g >>> 17), g = h + (v ^ (b | ~u)) + _[1] + 2240044497 & 4294967295, h = b + (g << 21 & 4294967295 | g >>> 11), g = u + (b ^ (h | ~v)) + _[8] + 1873313359 & 4294967295, u = h + (g << 6 & 4294967295 | g >>> 26), g = v + (h ^ (u | ~b)) + _[15] + 4264355552 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = b + (u ^ (v | ~h)) + _[6] + 2734768916 & 4294967295, b = v + (g << 15 & 4294967295 | g >>> 17), g = h + (v ^ (b | ~u)) + _[13] + 1309151649 & 4294967295, h = b + (g << 21 & 4294967295 | g >>> 11), g = u + (b ^ (h | ~v)) + _[4] + 4149444226 & 4294967295, u = h + (g << 6 & 4294967295 | g >>> 26), g = v + (h ^ (u | ~b)) + _[11] + 3174756917 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = b + (u ^ (v | ~h)) + _[2] + 718787259 & 4294967295, b = v + (g << 15 & 4294967295 | g >>> 17), g = h + (v ^ (b | ~u)) + _[9] + 3951481745 & 4294967295, p.g[0] = p.g[0] + u & 4294967295, p.g[1] = p.g[1] + (b + (g << 21 & 4294967295 | g >>> 11)) & 4294967295, p.g[2] = p.g[2] + b & 4294967295, p.g[3] = p.g[3] + v & 4294967295;
  }
  r.prototype.v = function(p, u) {
    u === void 0 && (u = p.length);
    const h = u - this.blockSize, _ = this.C;
    let b = this.h, v = 0;
    for (; v < u; ) {
      if (b == 0) for (; v <= h; ) s(this, p, v), v += this.blockSize;
      if (typeof p == "string") {
        for (; v < u; )
          if (_[b++] = p.charCodeAt(v++), b == this.blockSize) {
            s(this, _), b = 0;
            break;
          }
      } else for (; v < u; ) if (_[b++] = p[v++], b == this.blockSize) {
        s(this, _), b = 0;
        break;
      }
    }
    this.h = b, this.o += u;
  }, r.prototype.A = function() {
    var p = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h);
    p[0] = 128;
    for (var u = 1; u < p.length - 8; ++u) p[u] = 0;
    u = this.o * 8;
    for (var h = p.length - 8; h < p.length; ++h) p[h] = u & 255, u /= 256;
    for (this.v(p), p = Array(16), u = 0, h = 0; h < 4; ++h) for (let _ = 0; _ < 32; _ += 8) p[u++] = this.g[h] >>> _ & 255;
    return p;
  };
  function i(p, u) {
    var h = a;
    return Object.prototype.hasOwnProperty.call(h, p) ? h[p] : h[p] = u(p);
  }
  function o(p, u) {
    this.h = u;
    const h = [];
    let _ = !0;
    for (let b = p.length - 1; b >= 0; b--) {
      const v = p[b] | 0;
      _ && v == u || (h[b] = v, _ = !1);
    }
    this.g = h;
  }
  var a = {};
  function c(p) {
    return -128 <= p && p < 128 ? i(p, function(u) {
      return new o([u | 0], u < 0 ? -1 : 0);
    }) : new o([p | 0], p < 0 ? -1 : 0);
  }
  function l(p) {
    if (isNaN(p) || !isFinite(p)) return m;
    if (p < 0) return R(l(-p));
    const u = [];
    let h = 1;
    for (let _ = 0; p >= h; _++) u[_] = p / h | 0, h *= 4294967296;
    return new o(u, 0);
  }
  function f(p, u) {
    if (p.length == 0) throw Error("number format error: empty string");
    if (u = u || 10, u < 2 || 36 < u) throw Error("radix out of range: " + u);
    if (p.charAt(0) == "-") return R(f(p.substring(1), u));
    if (p.indexOf("-") >= 0) throw Error('number format error: interior "-" character');
    const h = l(Math.pow(u, 8));
    let _ = m;
    for (let v = 0; v < p.length; v += 8) {
      var b = Math.min(8, p.length - v);
      const g = parseInt(p.substring(v, v + b), u);
      b < 8 ? (b = l(Math.pow(u, b)), _ = _.j(b).add(l(g))) : (_ = _.j(h), _ = _.add(l(g)));
    }
    return _;
  }
  var m = c(0), I = c(1), A = c(16777216);
  t = o.prototype, t.m = function() {
    if (T(this)) return -R(this).m();
    let p = 0, u = 1;
    for (let h = 0; h < this.g.length; h++) {
      const _ = this.i(h);
      p += (_ >= 0 ? _ : 4294967296 + _) * u, u *= 4294967296;
    }
    return p;
  }, t.toString = function(p) {
    if (p = p || 10, p < 2 || 36 < p) throw Error("radix out of range: " + p);
    if (w(this)) return "0";
    if (T(this)) return "-" + R(this).toString(p);
    const u = l(Math.pow(p, 6));
    var h = this;
    let _ = "";
    for (; ; ) {
      const b = Z(h, u).g;
      h = F(h, b.j(u));
      let v = ((h.g.length > 0 ? h.g[0] : h.h) >>> 0).toString(p);
      if (h = b, w(h)) return v + _;
      for (; v.length < 6; ) v = "0" + v;
      _ = v + _;
    }
  }, t.i = function(p) {
    return p < 0 ? 0 : p < this.g.length ? this.g[p] : this.h;
  };
  function w(p) {
    if (p.h != 0) return !1;
    for (let u = 0; u < p.g.length; u++) if (p.g[u] != 0) return !1;
    return !0;
  }
  function T(p) {
    return p.h == -1;
  }
  t.l = function(p) {
    return p = F(this, p), T(p) ? -1 : w(p) ? 0 : 1;
  };
  function R(p) {
    const u = p.g.length, h = [];
    for (let _ = 0; _ < u; _++) h[_] = ~p.g[_];
    return new o(h, ~p.h).add(I);
  }
  t.abs = function() {
    return T(this) ? R(this) : this;
  }, t.add = function(p) {
    const u = Math.max(this.g.length, p.g.length), h = [];
    let _ = 0;
    for (let b = 0; b <= u; b++) {
      let v = _ + (this.i(b) & 65535) + (p.i(b) & 65535), g = (v >>> 16) + (this.i(b) >>> 16) + (p.i(b) >>> 16);
      _ = g >>> 16, v &= 65535, g &= 65535, h[b] = g << 16 | v;
    }
    return new o(h, h[h.length - 1] & -2147483648 ? -1 : 0);
  };
  function F(p, u) {
    return p.add(R(u));
  }
  t.j = function(p) {
    if (w(this) || w(p)) return m;
    if (T(this)) return T(p) ? R(this).j(R(p)) : R(R(this).j(p));
    if (T(p)) return R(this.j(R(p)));
    if (this.l(A) < 0 && p.l(A) < 0) return l(this.m() * p.m());
    const u = this.g.length + p.g.length, h = [];
    for (var _ = 0; _ < 2 * u; _++) h[_] = 0;
    for (_ = 0; _ < this.g.length; _++) for (let b = 0; b < p.g.length; b++) {
      const v = this.i(_) >>> 16, g = this.i(_) & 65535, Ne = p.i(b) >>> 16, pn = p.i(b) & 65535;
      h[2 * _ + 2 * b] += g * pn, L(h, 2 * _ + 2 * b), h[2 * _ + 2 * b + 1] += v * pn, L(h, 2 * _ + 2 * b + 1), h[2 * _ + 2 * b + 1] += g * Ne, L(h, 2 * _ + 2 * b + 1), h[2 * _ + 2 * b + 2] += v * Ne, L(h, 2 * _ + 2 * b + 2);
    }
    for (p = 0; p < u; p++) h[p] = h[2 * p + 1] << 16 | h[2 * p];
    for (p = u; p < 2 * u; p++) h[p] = 0;
    return new o(h, 0);
  };
  function L(p, u) {
    for (; (p[u] & 65535) != p[u]; ) p[u + 1] += p[u] >>> 16, p[u] &= 65535, u++;
  }
  function Y(p, u) {
    this.g = p, this.h = u;
  }
  function Z(p, u) {
    if (w(u)) throw Error("division by zero");
    if (w(p)) return new Y(m, m);
    if (T(p)) return u = Z(R(p), u), new Y(R(u.g), R(u.h));
    if (T(u)) return u = Z(p, R(u)), new Y(R(u.g), u.h);
    if (p.g.length > 30) {
      if (T(p) || T(u)) throw Error("slowDivide_ only works with positive integers.");
      for (var h = I, _ = u; _.l(p) <= 0; ) h = se(h), _ = se(_);
      var b = G(h, 1), v = G(_, 1);
      for (_ = G(_, 2), h = G(h, 2); !w(_); ) {
        var g = v.add(_);
        g.l(p) <= 0 && (b = b.add(h), v = g), _ = G(_, 1), h = G(h, 1);
      }
      return u = F(p, b.j(u)), new Y(b, u);
    }
    for (b = m; p.l(u) >= 0; ) {
      for (h = Math.max(1, Math.floor(p.m() / u.m())), _ = Math.ceil(Math.log(h) / Math.LN2), _ = _ <= 48 ? 1 : Math.pow(2, _ - 48), v = l(h), g = v.j(u); T(g) || g.l(p) > 0; ) h -= _, v = l(h), g = v.j(u);
      w(v) && (v = I), b = b.add(v), p = F(p, g);
    }
    return new Y(b, p);
  }
  t.B = function(p) {
    return Z(this, p).h;
  }, t.and = function(p) {
    const u = Math.max(this.g.length, p.g.length), h = [];
    for (let _ = 0; _ < u; _++) h[_] = this.i(_) & p.i(_);
    return new o(h, this.h & p.h);
  }, t.or = function(p) {
    const u = Math.max(this.g.length, p.g.length), h = [];
    for (let _ = 0; _ < u; _++) h[_] = this.i(_) | p.i(_);
    return new o(h, this.h | p.h);
  }, t.xor = function(p) {
    const u = Math.max(this.g.length, p.g.length), h = [];
    for (let _ = 0; _ < u; _++) h[_] = this.i(_) ^ p.i(_);
    return new o(h, this.h ^ p.h);
  };
  function se(p) {
    const u = p.g.length + 1, h = [];
    for (let _ = 0; _ < u; _++) h[_] = p.i(_) << 1 | p.i(_ - 1) >>> 31;
    return new o(h, p.h);
  }
  function G(p, u) {
    const h = u >> 5;
    u %= 32;
    const _ = p.g.length - h, b = [];
    for (let v = 0; v < _; v++) b[v] = u > 0 ? p.i(v + h) >>> u | p.i(v + h + 1) << 32 - u : p.i(v + h);
    return new o(b, p.h);
  }
  r.prototype.digest = r.prototype.A, r.prototype.reset = r.prototype.u, r.prototype.update = r.prototype.v, o.prototype.add = o.prototype.add, o.prototype.multiply = o.prototype.j, o.prototype.modulo = o.prototype.B, o.prototype.compare = o.prototype.l, o.prototype.toNumber = o.prototype.m, o.prototype.toString = o.prototype.toString, o.prototype.getBits = o.prototype.i, o.fromNumber = l, o.fromString = f, nf = o;
}).apply(typeof Rc < "u" ? Rc : typeof self < "u" ? self : typeof window < "u" ? window : {});
function ke(t, e, n, r) {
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
let sr = "13.5.0";
function Q0(t) {
  sr = t;
}
const Vn = new jo("@firebase/firestore");
function ey(t) {
  Vn.setLogLevel(t);
}
function Mn(t, ...e) {
  if (Vn.logLevel <= ae.DEBUG) {
    const n = e.map(Qo);
    Vn.debug(`Firestore (${sr}): ${t}`, ...n);
  }
}
function ai(t, ...e) {
  if (Vn.logLevel <= ae.ERROR) {
    const n = e.map(Qo);
    Vn.error(`Firestore (${sr}): ${t}`, ...n);
  }
}
function rf(t, ...e) {
  if (Vn.logLevel <= ae.WARN) {
    const n = e.map(Qo);
    Vn.warn(`Firestore (${sr}): ${t}`, ...n);
  }
}
function Qo(t) {
  if (typeof t == "string") return t;
  try {
    return (function(n) {
      return JSON.stringify(n);
    })(t);
  } catch {
    return t;
  }
}
function ye(t, e, n) {
  let r = "Unexpected state";
  typeof e == "string" ? r = e : n = e, sf(t, r, n);
}
function sf(t, e, n) {
  let r = `FIRESTORE (${sr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;
  if (n !== void 0) try {
    r += " CONTEXT: " + JSON.stringify(n);
  } catch {
    r += " CONTEXT: " + n;
  }
  throw ai(r), new Error(r);
}
function Je(t, e, n, r) {
  let s = "Unexpected state";
  typeof n == "string" ? s = n : r = n, t || sf(e, s, r);
}
function of(t, e) {
  return t;
}
const D = {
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
class K extends Rt {
  /** @hideconstructor */
  constructor(e, n) {
    super(e, n), this.code = e, this.message = n, // HACK: We write a toString property directly because Error is not a real
    // class and so inheritance does not work correctly. We could alternatively
    // do the same "back-door inheritance" trick that FirebaseError does.
    this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`;
  }
}
class af {
  constructor(e, n) {
    this.user = n, this.type = "OAuth", this.headers = /* @__PURE__ */ new Map(), this.headers.set("Authorization", `Bearer ${e}`);
  }
}
class ty {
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
class ny {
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
class ry {
  constructor(e) {
    this.auth = null, e.onInit((n) => {
      this.auth = n;
    });
  }
  getToken() {
    return this.auth ? this.auth.getToken().then((e) => e ? (Je(typeof e.accessToken == "string", 42297, {
      fe: e
    }), new af(e.accessToken, new He(this.auth.getUid()))) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
  }
  shutdown() {
  }
}
class sy {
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
class iy {
  constructor(e, n, r) {
    this.he = e, this.de = n, this.me = r;
  }
  getToken() {
    return Promise.resolve(new sy(this.he, this.de, this.me));
  }
  start(e, n) {
    e.enqueueRetryable(() => n(He.FIRST_PARTY));
  }
  shutdown() {
  }
  invalidateToken() {
  }
}
class Dc {
  constructor(e) {
    this.value = e, this.type = "AppCheck", this.headers = /* @__PURE__ */ new Map(), e && e.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
  }
}
class oy {
  constructor(e, n) {
    this.Te = n, this.appCheck = null, this.Ie = null, at(e) && e.settings.appCheckToken && (this.Ie = e.settings.appCheckToken), n.onInit((r) => {
      this.appCheck = r;
    });
  }
  getToken() {
    return this.Ie ? Promise.resolve(new Dc(this.Ie)) : this.appCheck ? this.appCheck.getToken().then((e) => e ? (Je(typeof e.token == "string", 3470, {
      tokenResult: e
    }), new Dc(e.token)) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
  }
  shutdown() {
  }
}
class ay {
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
  constructor(e, n, r, s, i, o, a, c, l, f, m, I, A) {
    this.databaseId = e, this.appId = n, this.persistenceKey = r, this.host = s, this.ssl = i, this.forceLongPolling = o, this.autoDetectLongPolling = a, this.longPollingOptions = c, this.useFetchStreams = l, this.isUsingEmulator = f, this.apiKey = m, this._customHeaders = I, this.grpcFlowControlWindow = A;
  }
}
const ho = "(default)";
class Rr {
  constructor(e, n) {
    this.projectId = e, this.database = n || ho;
  }
  static empty() {
    return new Rr("", "");
  }
  get isDefaultDatabase() {
    return this.database === ho;
  }
  isEqual(e) {
    return e instanceof Rr && e.projectId === this.projectId && e.database === this.database;
  }
}
function cy(t, e) {
  if (!Object.prototype.hasOwnProperty.apply(t.options, ["projectId"])) throw new K(D.INVALID_ARGUMENT, '"projectId" not provided in firebase.initializeApp.');
  return new Rr(t.options.projectId, e);
}
function ly(t) {
  const e = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    typeof self < "u" && (self.crypto || self.msCrypto)
  ), n = new Uint8Array(t);
  if (e && typeof e.getRandomValues == "function") e.getRandomValues(n);
  else
    for (let r = 0; r < t; r++) n[r] = Math.floor(256 * Math.random());
  return n;
}
class uy {
  static newId() {
    const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", n = 62 * Math.floor(4.129032258064516);
    let r = "";
    for (; r.length < 20; ) {
      const s = ly(40);
      for (let i = 0; i < s.length; ++i)
        r.length < 20 && s[i] < n && (r += e.charAt(s[i] % 62));
    }
    return r;
  }
}
function Pt(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function ea(t, e) {
  const n = Math.min(t.length, e.length);
  for (let r = 0; r < n; r++) {
    const s = t.charAt(r), i = e.charAt(r);
    if (s !== i) return Ui(s) === Ui(i) ? Pt(s, i) : Ui(s) ? 1 : -1;
  }
  return Pt(t.length, e.length);
}
const fy = 55296, hy = 57343;
function Ui(t) {
  const e = t.charCodeAt(0);
  return e >= fy && e <= hy;
}
function cf(t, e, n) {
  return t.length === e.length && t.every((r, s) => n(r, e[s]));
}
const Oc = "__name__";
class yt {
  constructor(e, n, r) {
    n === void 0 ? n = 0 : n > e.length && ye(637, {
      offset: n,
      range: e.length
    }), r === void 0 ? r = e.length - n : r > e.length - n && ye(1746, {
      length: r,
      range: e.length - n
    }), this.segments = e, this.offset = n, this.len = r;
  }
  get length() {
    return this.len;
  }
  isEqual(e) {
    return yt.comparator(this, e) === 0;
  }
  child(e) {
    const n = this.segments.slice(this.offset, this.limit());
    return e instanceof yt ? e.forEach((r) => {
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
      const i = yt.compareSegments(e.get(s), n.get(s));
      if (i !== 0) return i;
    }
    return Pt(e.length, n.length);
  }
  static compareSegments(e, n) {
    const r = yt.isNumericId(e), s = yt.isNumericId(n);
    return r && !s ? -1 : !r && s ? 1 : r && s ? yt.extractNumericId(e).compare(yt.extractNumericId(n)) : ea(e, n);
  }
  // Checks if a segment is a numeric ID (starts with "__id" and ends with "__").
  static isNumericId(e) {
    return e.startsWith("__id") && e.endsWith("__");
  }
  static extractNumericId(e) {
    return nf.fromString(e.substring(4, e.length - 2));
  }
}
class xe extends yt {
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
      if (r.indexOf("//") >= 0) throw new K(D.INVALID_ARGUMENT, `Invalid segment (${r}). Paths must not contain // in them.`);
      n.push(...r.split("/").filter((s) => s.length > 0));
    }
    return new xe(n);
  }
  static emptyPath() {
    return new xe([]);
  }
}
const dy = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
let Dr = class Bn extends yt {
  construct(e, n, r) {
    return new Bn(e, n, r);
  }
  /**
   * Returns true if the string could be used as a segment in a field path
   * without escaping.
   */
  static isValidIdentifier(e) {
    return dy.test(e);
  }
  canonicalString() {
    return this.toArray().map((e) => (e = e.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), Bn.isValidIdentifier(e) || (e = "`" + e + "`"), e)).join(".");
  }
  toString() {
    return this.canonicalString();
  }
  /**
   * Returns true if this field references the key of a document.
   */
  isKeyField() {
    return this.length === 1 && this.get(0) === Oc;
  }
  /**
   * The field designating the key of a document.
   */
  static keyField() {
    return new Bn([Oc]);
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
      if (r.length === 0) throw new K(D.INVALID_ARGUMENT, `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
      n.push(r), r = "";
    };
    let o = !1;
    for (; s < e.length; ) {
      const a = e[s];
      if (a === "\\") {
        if (s + 1 === e.length) throw new K(D.INVALID_ARGUMENT, "Path has trailing escape character: " + e);
        const c = e[s + 1];
        if (c !== "\\" && c !== "." && c !== "`") throw new K(D.INVALID_ARGUMENT, "Path has invalid escape sequence: " + e);
        r += c, s += 2;
      } else a === "`" ? (o = !o, s++) : a !== "." || o ? (r += a, s++) : (i(), s++);
    }
    if (i(), o) throw new K(D.INVALID_ARGUMENT, "Unterminated ` in path: " + e);
    return new Bn(n);
  }
  static emptyPath() {
    return new Bn([]);
  }
};
class qe {
  constructor(e) {
    this.path = e;
  }
  static fromPath(e) {
    return new qe(xe.fromString(e));
  }
  static fromName(e) {
    return new qe(xe.fromString(e).popFirst(5));
  }
  static empty() {
    return new qe(xe.emptyPath());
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
    return new qe(new xe(e.slice()));
  }
}
function py(t, e, n) {
  if (!n) throw new K(D.INVALID_ARGUMENT, `Function ${t}() cannot be called with an empty ${e}.`);
}
function Vc(t) {
  if (!qe.isDocumentKey(t)) throw new K(D.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`);
}
function lf(t) {
  return typeof t == "object" && t !== null && (Object.getPrototypeOf(t) === Object.prototype || Object.getPrototypeOf(t) === null);
}
function ta(t) {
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
  return typeof t == "function" ? "a function" : ye(12329, {
    type: typeof t
  });
}
function na(t, e) {
  if ("_delegate" in t && // Unwrap Compat types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (t = t._delegate), !(t instanceof e)) {
    if (e.name === t.constructor.name) throw new K(D.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
    {
      const n = ta(t);
      throw new K(D.INVALID_ARGUMENT, `Expected type '${e.name}', but it was: ${n}`);
    }
  }
  return t;
}
function uf(t) {
  const e = {};
  return t.timeoutSeconds !== void 0 && (e.timeoutSeconds = t.timeoutSeconds), e;
}
let ss = null;
function gy() {
  return ss === null ? ss = (function() {
    return 268435456 + Math.round(2147483648 * Math.random());
  })() : ss++, "0x" + ss.toString(16);
}
function my(t) {
  return t == null;
}
function Us(t) {
  return t === 0 && 1 / t == -1 / 0;
}
const Li = "RestConnection", yy = {
  BatchGetDocuments: "batchGet",
  Commit: "commit",
  RunQuery: "runQuery",
  RunAggregationQuery: "runAggregationQuery",
  ExecutePipeline: "executePipeline"
};
class _y {
  get Ae() {
    return !1;
  }
  constructor(e) {
    this.databaseInfo = e, this.databaseId = e.databaseId;
    const n = e.ssl ? "https" : "http", r = encodeURIComponent(this.databaseId.projectId), s = encodeURIComponent(this.databaseId.database);
    this.Re = n + "://" + e.host, this.Pe = `projects/${r}/databases/${s}`, this.ye = this.databaseId.database === ho ? `project_id=${r}` : `project_id=${r}&database_id=${s}`;
  }
  be(e, n, r, s, i) {
    const o = gy(), a = this.we(e, n.toUriEncodedString());
    Mn(Li, `Sending RPC '${e}' ${o}:`, a, r);
    const c = {
      "google-cloud-resource-prefix": this.Pe,
      "x-goog-request-params": this.ye
    };
    this.ge(c, s, i);
    const { host: l } = new URL(a), f = oi(l);
    return this.Fe(e, a, c, r, f).then((m) => (Mn(Li, `Received RPC '${e}' ${o}: `, m), m), (m) => {
      throw rf(Li, `RPC '${e}' ${o} failed with error: `, m, "url: ", a, "request:", r), m;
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
      return "gl-js/ fire/" + sr;
    })(), // Content-Type: text/plain will avoid preflight requests which might
    // mess with CORS and redirects by proxies. If we add custom headers
    // we will need to change this code to potentially use the $httpOverwrite
    // parameter supported by ESF to avoid triggering preflight requests.
    e["Content-Type"] = "text/plain", this.databaseInfo.appId && (e["X-Firebase-GMPID"] = this.databaseInfo.appId), n && n.headers.forEach((s, i) => e[i] = s), r && r.headers.forEach((s, i) => e[i] = s), this.databaseInfo._customHeaders) for (const s of Object.keys(this.databaseInfo._customHeaders)) e[s] = this.databaseInfo._customHeaders[s];
  }
  we(e, n) {
    const r = yy[e];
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
var Mc, ne, Ae, Hn, po, _s, bs, ur;
function by(t) {
  switch (t) {
    case D.OK:
      return ye(64938);
    case D.CANCELLED:
    case D.UNKNOWN:
    case D.DEADLINE_EXCEEDED:
    case D.RESOURCE_EXHAUSTED:
    case D.INTERNAL:
    case D.UNAVAILABLE:
    // Unauthenticated means something went wrong with our token and we need
    // to retry with new credentials which will happen automatically.
    case D.UNAUTHENTICATED:
      return !1;
    case D.INVALID_ARGUMENT:
    case D.NOT_FOUND:
    case D.ALREADY_EXISTS:
    case D.PERMISSION_DENIED:
    case D.FAILED_PRECONDITION:
    // Aborted might be retried in some scenarios, but that is dependent on
    // the context and should handled individually by the calling code.
    // See https://cloud.google.com/apis/design/errors.
    case D.ABORTED:
    case D.OUT_OF_RANGE:
    case D.UNIMPLEMENTED:
    case D.DATA_LOSS:
      return !0;
    default:
      return ye(15467, {
        code: t
      });
  }
}
function Uc(t) {
  if (t === void 0) return ai("RPC_ERROR", "HTTP error has no status"), D.UNKNOWN;
  switch (t) {
    case 200:
      return D.OK;
    case 400:
      return D.FAILED_PRECONDITION;
    // Other possibilities based on the forward mapping
    // return Code.INVALID_ARGUMENT;
    // return Code.OUT_OF_RANGE;
    case 401:
      return D.UNAUTHENTICATED;
    case 403:
      return D.PERMISSION_DENIED;
    case 404:
      return D.NOT_FOUND;
    case 409:
      return D.ABORTED;
    // Other possibilities:
    // return Code.ALREADY_EXISTS;
    case 416:
      return D.OUT_OF_RANGE;
    case 429:
      return D.RESOURCE_EXHAUSTED;
    case 499:
      return D.CANCELLED;
    case 500:
      return D.UNKNOWN;
    // Other possibilities:
    // return Code.INTERNAL;
    // return Code.DATA_LOSS;
    case 501:
      return D.UNIMPLEMENTED;
    case 503:
      return D.UNAVAILABLE;
    case 504:
      return D.DEADLINE_EXCEEDED;
    default:
      return t >= 200 && t < 300 ? D.OK : t >= 400 && t < 500 ? D.FAILED_PRECONDITION : t >= 500 && t < 600 ? D.INTERNAL : D.UNKNOWN;
  }
}
(ne = Mc || (Mc = {}))[ne.OK = 0] = "OK", ne[ne.CANCELLED = 1] = "CANCELLED", ne[ne.UNKNOWN = 2] = "UNKNOWN", ne[ne.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", ne[ne.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", ne[ne.NOT_FOUND = 5] = "NOT_FOUND", ne[ne.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", ne[ne.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", ne[ne.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", ne[ne.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", ne[ne.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", ne[ne.ABORTED = 10] = "ABORTED", ne[ne.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", ne[ne.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", ne[ne.INTERNAL = 13] = "INTERNAL", ne[ne.UNAVAILABLE = 14] = "UNAVAILABLE", ne[ne.DATA_LOSS = 15] = "DATA_LOSS";
class vy extends _y {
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
      const l = c, f = l?.message, m = l?.cause ? String(l.cause) : void 0, I = (f && m ? `${f} (${m})` : f ?? m) ?? l?.statusText ?? String(c);
      throw new K(Uc(l?.status), `Request failed with error: ${I}`);
    }
    if (!a.ok) {
      let c = await a.json();
      Array.isArray(c) && (c = c[0]);
      const l = c?.error?.message;
      throw new K(Uc(a.status), `Request failed with error: ${l ?? a.statusText}`);
    }
    return a.json();
  }
}
class wy extends Error {
  constructor() {
    super(...arguments), this.name = "Base64DecodeError";
  }
}
class rt {
  constructor(e) {
    this.binaryString = e;
  }
  static fromBase64String(e) {
    const n = (function(s) {
      try {
        return atob(s);
      } catch (i) {
        throw typeof DOMException < "u" && i instanceof DOMException ? new wy("Invalid base64 string: " + i) : i;
      }
    })(e);
    return new rt(n);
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
    return new rt(n);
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
    return Pt(this.binaryString, e.binaryString);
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
rt.EMPTY_BYTE_STRING = new rt("");
class z {
  constructor() {
    this.exponent = 0, this.De = 0n, this.Ne = 0n, // Buffers used internally
    // The order of words in the arrays is big-endian: the highest part is in buff[0] (in buff[1] for
    // buffers of 10 words)
    this.Se = new Array(4).fill(0n), this.Ce = new Array(6).fill(0n), this.Be = new Array(6).fill(0n), this.Qe = new Array(6).fill(0n), this.Oe = new Array(12).fill(0n);
  }
  static Me(e, n) {
    let r = new z();
    return r.parse(e, n), r;
  }
  parse(e, n) {
    n += e.length - 1, // digits is viewed as x.yyy below.
    this.exponent = 0, this.De = 0n, this.Ne = 0n;
    let r = this.Qe, s = this.qe(e, r);
    if (s == 0 && this.isEmpty(r) || (n += s) < z.Le) return;
    if (n > z.Ue) return void (this.exponent = Number(z.$e));
    let i = this.ke(n, r);
    this.je(n, i, r);
  }
  qe(e, n) {
    for (let i = 0; i < 6; i++) n[i] = 0n;
    let r = 0;
    for (; r < e.length && e[r] == 0; ) r += 1;
    if (r == e.length) return 0;
    let s = -r;
    if (e.length - r > z.Ke) {
      let i = e[z.Ke] >= 5, o = new Array(z.Ke).fill(0);
      for (let a = 0; a < z.Ke; a++) o[a] = e[a + r];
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
    let r = n[0] << 31n | n[1] >> 1n, s = Number(r) / z.Ge;
    return Math.floor(Number(e) * z.Je + this.log2(s));
  }
  // Calculates log<sub>2</sub> of the given x
  // @param x argument that can't be 0
  // @return the value of log<sub>2</sub>(x)
  log2(e) {
    return z.He * Math.log(e);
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
    (n += z.tt) <= 0 || (n += this.rt(i), // round up, may require exponent correction
    BigInt(n) >= z.$e ? this.exponent = Number(z.$e) : (this.exponent = Number(n), this.De = (i[0] << 32n) + i[1] & 0xffffffffffffffffn, this.Ne = (i[2] << 32n) + i[3] & 0xffffffffffffffffn));
  }
  // Calculates the required power and returns the result in the quasidecimal format (an array of
  // longs, where result[0] is the decimal exponent of the resulting value, and result[1] --
  // result[3] contain 192 bits of the mantissa divided by ten (so that 8 looks like
  // <pre>{@code {1, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCDL}}}</pre>
  // uses arrays <b><i>buffer4x64B</b>, buffer6x32A, buffer6x32B, buffer12x32</i></b>,
  // @param exp the power to raise 2 to
  // @param power (result) the value of {@code2^exp}
  Ye(e, n) {
    if (e == 0) return void this.nt(z.it[0], n);
    let r = z.it;
    e < 0 && (e = -e, r = z.st);
    let s = z.ot, i = 32, o = !0;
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
        r[i + s + 1] = r[i + s + 1] + (o & z.ht) & 0xffffffffffffffffn, r[i + s] = r[i + s] + (o >> 32n) & 0xffffffffffffffffn;
      }
    for (let s = 11; s >= 1; s--) r[s - 1] = r[s - 1] + (r[s] >> 32n) & 0xffffffffffffffffn, r[s] &= z.ht;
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
        r[a + o + 1] = r[a + o + 1] + (c & z.ht) & 0xffffffffffffffffn, r[a + o] = r[a + o] + (c >> 32n) & 0xffffffffffffffffn;
      }
    for (let o = 11; o >= 1; o--) r[o - 1] = r[o - 1] + (r[o] >> 32n) & 0xffffffffffffffffn, r[o] &= z.ht;
  }
  // Multiplies the unpacked value stored in the given buffer by 10
  // @param buffer contains the unpacked value to multiply (32 least significant bits are used)
  Ze(e) {
    let n = e.length - 1;
    e[0] &= z.ht, e[n] *= 10n;
    for (let r = n - 1; r >= 0; r--) e[r] = 10n * e[r] + (e[r + 1] >> 32n) & 0xffffffffffffffffn, e[r + 1] &= z.ht;
  }
  // Makes sure that the (unpacked) mantissa is normalized,
  // i.e. buff[0] contains 1 in bit 32 (the implied integer part) and higher 32 of mantissa in bits 31..0,
  // and buff[1]..buff[4] contain other 96 bits of mantissa in their lower halves:
  // <pre>0x0000_0001_XXXX_XXXXL, 0x0000_0000_XXXX_XXXXL...</pre>
  // If necessary, divides the mantissa by appropriate power of 2 to make it normal.
  // @param mantissa a buffer containing unpacked mantissa
  // @return if the mantissa was not normal initially, a correction that should be added to the result's exponent, or 0 otherwise
  et(e) {
    let n = 31 - z.Et(e[0]);
    return n != 0 && this.Vt(e, n), n;
  }
  // Rounds up the contents of the unpacked buffer to 128 bits by adding unity one bit lower than
  // the lowest of these 128 bits. If carry propagates up to bit 33 of buff[0], shifts the buffer
  // rightwards to keep it normalized.
  // @param mantissa the buffer to get rounded
  // @return 1 if the buffer was shifted, 0 otherwise
  rt(e) {
    return this.Tt(e, 5, 100n), // to compensate possible inaccuracy
    this.Tt(e, 4, 0x80000000n), (e[0] & z.It << 1n) != 0n ? (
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
    n[0] = e[1] >> 32n, n[1] = e[1] & z.ht, n[2] = e[2] >> 32n, n[3] = e[2] & z.ht, n[4] = e[3] >> 32n, n[5] = e[3] & z.ht;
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
      for (let o = r + 1 - 1; o >= 1; o--) e[o] = e[o] >> i | e[o - 1] << s & z.ht;
      e[0] = e[0] >> i;
    } else if (n < 0) {
      let i = BigInt(-n);
      e[0] = 0xffffffffffffffffn & (e[0] << i | e[1] >> s);
      for (let o = 1; o < r; o++) e[o] = 0xffffffffffffffffn & (e[o] << i & z.ht | e[o + 1] >> s);
      e[r] = e[r] << i & z.ht;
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
    for (let i = s + 1 - 1; i >= 1 && (e[i] & z.It) != 0n; i--) e[i] &= z.ht, e[i - 1] += 1n;
  }
  static Et(e) {
    let n = Number(e >> 32n);
    return n == 0 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e))) : Math.clz32(n);
  }
}
z.Ke = 59, // Max value of the decimal exponent, corresponds to EXPONENT_OF_MAX_VALUE
z.Ue = 646456993, // Min value of the decimal exponent, corresponds to EXPONENT_OF_MIN_NORMAL
z.Le = -646457032, // (2^63) / 10 =~ 9.223372e17
z.Ge = 922337203685477600, // Just for convenience: 0x8000_0000_0000_0000L
z.At = 0x8000000000000000n, // Just for convenience: 0x8000_0000L, 2^31
z.ot = 2147483648, // Just for convenience: 0x0000_0000_FFFF_FFFFL
z.ht = 0x00000000ffffffffn, // Just for convenience: 0xFFFF_FFFF_0000_0000L;
z.It = 0xffffffff00000000n, // Approximate value of log<sub>2</sub>(10)
z.Je = Math.log(10) / Math.log(2), // Approximate value of log<sub>2</sub>(e)
z.He = 1 / Math.log(2), // The value of the exponent (biased) corresponding to {@code 1.0 == 2^0}; equals to 2_147_483_647
// ({@code 0x7FFF_FFFF}).
z.tt = 2147483647, // The value of the exponent (biased), corresponding to {@code Infinity}, {@code _Infinty}, and
// {@code NaN}
z.$e = 0xffffffffn, // An array of positive powers of two, each value consists of 4 longs: decimal exponent and 3 x 64
// bits of mantissa, divided by ten Used to find an arbitrary power of 2 (by powerOfTwo(long exp))
z.it = [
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
z.st = [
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
class H {
  constructor(e, n, r, s) {
    this.negative = e, this.Rt = n, this.De = r, this.Ne = s;
  }
  /** Return the (unbiased) exponent of this {@link Quadruple}. */
  exponent() {
    return this.Rt - z.tt;
  }
  /** Return true if this {@link Quadruple} is -0 or +0 */
  Pt() {
    return this.Rt === 0 && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is -infinity or +infinity */
  yt() {
    return this.Rt === ke(H, Ae, "f", Hn) && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is a NaN. */
  isNaN() {
    return this.Rt === ke(H, Ae, "f", Hn) && !(this.De === 0n && this.Ne === 0n);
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
    return (this.negative ? "+" : "-") + ke(H, Ae, "m", po).call(H, this.De) + ke(H, Ae, "m", po).call(H, this.Ne) + "*2^" + this.exponent();
  }
  static fromNumber(e) {
    if (isNaN(e)) return H.NaN;
    if (!isFinite(e)) return e < 0 ? H.bt : H.wt;
    if (e === 0)
      return Math.sign(1 / e) > 0 ? H.gt : H.Ft;
    const n = new DataView(new ArrayBuffer(8));
    n.setFloat64(0, e);
    const r = n.getBigUint64(0);
    let s = BigInt.asUintN(64, r << 12n), i = 2047 & Number(r >> 52n);
    if (i === 0) {
      const o = z.Et(s);
      s = o < 63 ? s << BigInt(o + 1) : 0n, i = -o;
    }
    return new H(e < 0, ke(H, Ae, "m", ur).call(H, i - 1023), s, 0n);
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
    if (e === "NaN") return H.NaN;
    if (e === "-Infinity") return H.bt;
    if (e === "Infinity" || e === "+Infinity") return H.wt;
    const n = new Array(e.length).fill(0);
    let r = 0, s = 0, i = 0, o = !1;
    for (e[r] === "-" ? (o = !0, r++) : e[r] === "+" && r++; ke(H, Ae, "m", _s).call(H, e, r); ) n[s++] = ke(H, Ae, "m", bs).call(H, e, r++);
    if (e[r] === ".") {
      const c = ++r;
      for (; ke(H, Ae, "m", _s).call(H, e, r); ) n[s++] = ke(H, Ae, "m", bs).call(H, e, r++);
      i = c - r;
    }
    if (e[r] === "e" || e[r] === "E") {
      let c = 0;
      r++;
      let l = 1;
      e[r] === "-" ? (l = -1, r++) : e[r] === "+" && r++;
      const f = r;
      for (; ke(H, Ae, "m", _s).call(H, e, r); ) if (c = 10 * c + ke(H, Ae, "m", bs).call(H, e, r++), r - f > 9) throw new Error("Exponent too large " + e);
      if (r === f) throw new Error("Invalid number " + e);
      i += c * l;
    }
    if (s === 0 || r !== e.length) throw new Error("Invalid number " + e);
    const a = z.Me(n.slice(0, s), i);
    return new H(o, a.exponent, a.De, a.Ne);
  }
}
Ae = H, po = function(e) {
  return e.toString(16).padStart(16, "0");
}, _s = function(e, n) {
  const r = e.codePointAt(n);
  return r !== void 0 && r >= 48 && r <= 57;
}, bs = function(e, n) {
  return e.codePointAt(n) - 48;
}, ur = function(e) {
  return e + z.tt;
}, Hn = {
  value: Number(z.$e)
}, H.gt = new H(!1, 0, 0n, 0n), H.Ft = new H(!0, 0, 0n, 0n), H.NaN = new H(!1, ke(H, Ae, "f", Hn), 1n << 63n, 0n), H.bt = new H(!0, ke(H, Ae, "f", Hn), 0n, 0n), H.wt = new H(!1, ke(H, Ae, "f", Hn), 0n, 0n), new H(!0, ke(H, Ae, "m", ur).call(H, 63), 0n, 0n), new H(!1, ke(H, Ae, "m", ur).call(H, 0), 0n, 0n), new H(!0, ke(H, Ae, "m", ur).call(H, 0), 0n, 0n);
const Iy = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function Vr(t) {
  if (Je(!!t, 39018), typeof t == "string") {
    let e = 0;
    const n = Iy.exec(t);
    if (Je(!!n, 46558, {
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
    seconds: We(t.seconds),
    nanos: We(t.nanos)
  };
}
function We(t) {
  return typeof t == "number" ? t : typeof t == "string" ? Number(t) : 0;
}
function Ls(t) {
  return typeof t == "string" ? rt.fromBase64String(t) : rt.fromUint8Array(t);
}
function Ye(t, e) {
  const n = {
    typeString: t
  };
  return e && (n.value = e), n;
}
function Kr(t, e) {
  if (!lf(t)) throw new K(D.INVALID_ARGUMENT, "JSON must be an object");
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
  if (n) throw new K(D.INVALID_ARGUMENT, n);
  return !0;
}
const Lc = -62135596800, Fc = 1e6;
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
    const n = Math.floor(e / 1e3), r = Math.floor((e - 1e3 * n) * Fc);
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
    if (!e || typeof e.vt != "bigint") throw new K(D.INVALID_ARGUMENT, "Invalid Temporal.Instant object provided.");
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
    if (this.seconds = e, this.nanoseconds = n, n < 0) throw new K(D.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (n >= 1e9) throw new K(D.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (e < Lc) throw new K(D.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
    if (e >= 253402300800) throw new K(D.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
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
    return 1e3 * this.seconds + this.nanoseconds / Fc;
  }
  /**
   * Converts a `Timestamp` to a `Temporal.Instant` object.
   *
   * @returns `Temporal.Instant` object representing the same point in time as
   *     this `Timestamp`.
   */
  toInstant() {
    if (typeof Temporal > "u" || !Temporal.Instant) throw new K(D.FAILED_PRECONDITION, "The Temporal object is not available in the current environment.");
    const e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
    return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e);
  }
  _compareTo(e) {
    return this.seconds === e.seconds ? Pt(this.nanoseconds, e.nanoseconds) : Pt(this.seconds, e.seconds);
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
    const e = this.seconds - Lc;
    return String(e).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0");
  }
}
me._jsonSchemaVersion = "firestore/timestamp/1.0", me._jsonSchema = {
  type: Ye("string", me._jsonSchemaVersion),
  seconds: Ye("number"),
  nanoseconds: Ye("number")
};
function Ey(t) {
  return (t?.mapValue?.fields || {}).__type__?.stringValue === "server_timestamp";
}
function ff(t) {
  const e = t.mapValue.fields.__previous_value__;
  return Ey(e) ? ff(e) : e;
}
function go(t) {
  const e = Vr(t.mapValue.fields.__local_write_time__.timestampValue);
  return new me(e.seconds, e.nanos);
}
const hf = "__type__", df = "__vector__", pf = "value", Ty = "server_timestamp", gf = "__min__", ra = "__max__", cn = "__regex__", Fs = "pattern", $s = "options", Mr = "__oid__", Gr = "__int__", Zn = "__decimal128__", An = "__request_timestamp__", js = "seconds", Bs = "increment", ci = "__binary__";
var fe, Xe;
(Xe = fe || (fe = {})).xt = "regexValue", Xe.Dt = "bsonObjectIdValue", Xe.Nt = "int32Value", Xe.St = "decimal128Value", Xe.Ct = "bsonTimestampValue", Xe.Bt = "bsonBinaryValue", Xe.Qt = "minKeyValue", Xe.Ot = "maxKeyValue", Xe.Mt = "maxValue", Xe.qt = "vectorValue", Xe.Lt = "serverTimestampValue", Xe.Ut = "regularMapValue";
const $c = {
  [df]: fe.qt,
  [ra]: fe.Mt,
  [Ty]: fe.Lt
}, mf = {
  [cn]: fe.xt,
  [Mr]: fe.Dt,
  [Gr]: fe.Nt,
  [Zn]: fe.St,
  [An]: fe.Ct,
  [ci]: fe.Bt,
  [gf]: fe.Qt,
  [ra]: fe.Ot
};
function mo(t) {
  if ("nullValue" in t) return 0;
  if ("booleanValue" in t) return 2;
  if ("integerValue" in t || "doubleValue" in t) return 3;
  if ("timestampValue" in t) return 4;
  if ("stringValue" in t) return 7;
  if ("bytesValue" in t) return 8;
  if ("referenceValue" in t) return 9;
  if ("geoPointValue" in t) return 11;
  if ("arrayValue" in t) return 13;
  if (!("mapValue" in t)) return ye(28295, {
    value: t
  });
  switch ((function(r) {
    if (!r.mapValue?.fields) return fe.Ut;
    const s = r.mapValue.fields, i = s[hf]?.stringValue;
    if (i && $c[i]) return $c[i];
    if (Or(s) === 1) {
      const o = Object.keys(s);
      return mf[o[0]] ?? fe.Ut;
    }
    return fe.Ut;
  })(t)) {
    case fe.Lt:
      return 6;
    case fe.Mt:
      return 9007199254740991;
    case fe.qt:
      return 14;
    case fe.xt:
      return 12;
    case fe.Dt:
      return 10;
    case fe.Nt:
    case fe.St:
      return 3;
    case fe.Ct:
      return 5;
    case fe.Bt:
      return 8;
    case fe.Qt:
      return 1;
    case fe.Ot:
      return 16;
    default:
      return 15;
  }
}
function yo(t, e, n) {
  if (t === e) return !0;
  const r = mo(t);
  if (r !== mo(e)) return !1;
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
      return go(t).isEqual(go(e));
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
        return xy(i, o) === 0;
      })(t, e);
    case 9:
      return t.referenceValue === e.referenceValue;
    case 11:
      return (function(i, o) {
        return We(i.geoPointValue.latitude) === We(o.geoPointValue.latitude) && We(i.geoPointValue.longitude) === We(o.geoPointValue.longitude);
      })(t, e);
    case 3:
      return (function(i, o, a) {
        if (Qn(i) && Qn(o)) return yf(i, o) === 0;
        if ("integerValue" in i && "integerValue" in o || Hs(i) && Hs(o)) return Ur(i) === Ur(o);
        let c, l;
        return !("doubleValue" in i) || !("doubleValue" in o) ? !1 : (c = We(i.doubleValue), l = We(o.doubleValue), c === l ? Us(c) === Us(l) : !!(a === void 0 || a.kt) && isNaN(c) && isNaN(l));
      })(t, e, n);
    case 13:
      return cf(t.arrayValue.values || [], e.arrayValue.values || [], (s, i) => yo(s, i, n));
    case 14:
    case 15:
      return (function(i, o, a) {
        const c = i.mapValue.fields || {}, l = o.mapValue.fields || {};
        if (Or(c) !== Or(l)) return !1;
        for (const f in c) if (c.hasOwnProperty(f) && (l[f] === void 0 || !yo(c[f], l[f], a))) return !1;
        return !0;
      })(t, e, n);
    case 5:
      return Ay(t, e) === 0;
    case 12:
      return Ny(t, e) === 0;
    case 10:
      return Cy(t, e) === 0;
    default:
      return ye(52216, {
        left: t
      });
  }
}
function Ur(t) {
  let e;
  return e = Hs(t) ? t.mapValue.fields[Gr].integerValue : t.integerValue || t.doubleValue, We(e);
}
function Sy(t) {
  return t.mapValue.fields[Zn].stringValue;
}
function jc(t, e) {
  if (Qn(t) || Qn(e)) return yf(t, e);
  const n = Ur(t), r = Ur(e);
  return isNaN(n) ? isNaN(r) ? 0 : -1 : isNaN(r) ? 1 : Pt(n, r);
}
function yf(t, e) {
  const n = Bc(t), r = Bc(e);
  return n.Pt() && r.Pt() ? 0 : (
    // NaN sorts equal to itself and before any other number.
    n.isNaN() ? r.isNaN() ? 0 : -1 : r.isNaN() ? 1 : n.compareTo(r)
  );
}
function Bc(t) {
  return Qn(t) ? H.fromString(Sy(t)) : H.fromNumber(Ur(t));
}
function Ay(t, e) {
  const n = t.mapValue.fields?.[An].mapValue?.fields?.[js], r = e.mapValue.fields?.[An].mapValue?.fields?.[js], s = t.mapValue.fields?.[An].mapValue?.fields?.[Bs], i = e.mapValue.fields?.[An].mapValue?.fields?.[Bs], o = jc(n, r);
  return o !== 0 ? o : jc(s, i);
}
function Hc(t) {
  if ("bytesValue" in t) return {
    subtype: 0,
    bytes: Ls(t.bytesValue)
  };
  const e = t.mapValue?.fields, n = e?.[ci], r = n?.bytesValue;
  if (!r) throw new Error("Received incorrect value for BsonBinaryData");
  const s = Ls(r).toUint8Array();
  if (s.length === 0) throw new Error("Received empty bytesValue for BsonBinaryData");
  const i = s[0], o = s.slice(1);
  return {
    subtype: i,
    bytes: rt.fromUint8Array(o)
  };
}
function xy(t, e) {
  const n = Hc(t), r = Hc(e);
  return n.subtype !== r.subtype ? n.subtype < r.subtype ? -1 : 1 : n.bytes.compareTo(r.bytes);
}
function Ny(t, e) {
  const n = t.mapValue.fields, r = n?.[cn]?.mapValue?.fields?.[Fs]?.stringValue ?? "", s = n?.[cn]?.mapValue?.fields?.[$s]?.stringValue ?? "", i = e.mapValue.fields, o = i?.[cn]?.mapValue?.fields?.[Fs]?.stringValue ?? "", a = i?.[cn]?.mapValue?.fields?.[$s]?.stringValue ?? "", c = ea(r, o);
  return c !== 0 ? c : Pt(s, a);
}
function Cy(t, e) {
  return ea(t.mapValue.fields?.[Mr]?.stringValue ?? "", e.mapValue.fields?.[Mr]?.stringValue ?? "");
}
function Qn(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return Or(e) === 1 && e[Zn] && !!e[Zn].stringValue;
}
function Hs(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return Or(e) === 1 && e[Gr]?.integerValue !== void 0;
}
function Fi(t) {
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
new Set(Object.values(mf));
class Te {
  static fromTimestamp(e) {
    return new Te(e);
  }
  static min() {
    return new Te(new me(0, 0));
  }
  static max() {
    return new Te(new me(253402300799, 999999999));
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
class zs {
  constructor(e, n) {
    this.comparator = e, this.root = n || Pe.EMPTY;
  }
  // Returns a copy of the map, with the specified key/value added or replaced.
  insert(e, n) {
    return new zs(this.comparator, this.root.insert(e, n, this.comparator).copy(null, null, Pe.BLACK, null, null));
  }
  // Returns a copy of the map, with the specified key removed.
  remove(e) {
    return new zs(this.comparator, this.root.remove(e, this.comparator).copy(null, null, Pe.BLACK, null, null));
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
    return new is(this.root, null, this.comparator, !1);
  }
  getIteratorFrom(e) {
    return new is(this.root, e, this.comparator, !1);
  }
  getReverseIterator() {
    return new is(this.root, null, this.comparator, !0);
  }
  getReverseIteratorFrom(e) {
    return new is(this.root, e, this.comparator, !0);
  }
}
class is {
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
class Pe {
  constructor(e, n, r, s, i) {
    this.key = e, this.value = n, this.color = r ?? Pe.RED, this.left = s ?? Pe.EMPTY, this.right = i ?? Pe.EMPTY, this.size = this.left.size + 1 + this.right.size;
  }
  // Returns a copy of the current node, optionally replacing pieces of it.
  copy(e, n, r, s, i) {
    return new Pe(e ?? this.key, n ?? this.value, r ?? this.color, s ?? this.left, i ?? this.right);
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
    if (this.left.isEmpty()) return Pe.EMPTY;
    let e = this;
    return e.left.isRed() || e.left.left.isRed() || (e = e.moveRedLeft()), e = e.copy(null, null, null, e.left.removeMin(), null), e.fixUp();
  }
  // Returns new tree, with the specified item removed.
  remove(e, n) {
    let r, s = this;
    if (n(e, s.key) < 0) s.left.isEmpty() || s.left.isRed() || s.left.left.isRed() || (s = s.moveRedLeft()), s = s.copy(null, null, null, s.left.remove(e, n), null);
    else {
      if (s.left.isRed() && (s = s.rotateRight()), s.right.isEmpty() || s.right.isRed() || s.right.left.isRed() || (s = s.moveRedRight()), n(e, s.key) === 0) {
        if (s.right.isEmpty()) return Pe.EMPTY;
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
    const e = this.copy(null, null, Pe.RED, null, this.right.left);
    return this.right.copy(null, null, this.color, e, null);
  }
  rotateRight() {
    const e = this.copy(null, null, Pe.RED, this.left.right, null);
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
    if (this.isRed() && this.left.isRed()) throw ye(43730, {
      key: this.key,
      value: this.value
    });
    if (this.right.isRed()) throw ye(14113, {
      key: this.key,
      value: this.value
    });
    const e = this.left.check();
    if (e !== this.right.check()) throw ye(27949);
    return e + (this.isRed() ? 0 : 1);
  }
}
Pe.EMPTY = null, Pe.RED = !0, Pe.BLACK = !1;
Pe.EMPTY = new // Represents an empty node (a leaf node in the Red-Black Tree).
class {
  constructor() {
    this.size = 0;
  }
  get key() {
    throw ye(57766);
  }
  get value() {
    throw ye(16141);
  }
  get color() {
    throw ye(16727);
  }
  get left() {
    throw ye(29726);
  }
  get right() {
    throw ye(36894);
  }
  // Returns a copy of the current node.
  copy(e, n, r, s, i) {
    return this;
  }
  // Returns a copy of the tree, with the specified key/value added.
  insert(e, n, r) {
    return new Pe(e, n);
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
class Ws {
  constructor(e) {
    this.comparator = e, this.data = new zs(this.comparator);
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
    return new zc(this.data.getIterator());
  }
  getIteratorFrom(e) {
    return new zc(this.data.getIteratorFrom(e));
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
    if (!(e instanceof Ws) || this.size !== e.size) return !1;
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
    const n = new Ws(this.comparator);
    return n.data = e, n;
  }
}
class zc {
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
class Un {
  constructor(e) {
    this.fields = e, // TODO(dimond): validation of FieldMask
    // Sort the field mask to support `FieldMask.isEqual()` and assert below.
    e.sort(Dr.comparator);
  }
  static empty() {
    return new Un([]);
  }
  /**
   * Returns a new FieldMask object that is the result of adding all the given
   * fields paths to this field mask.
   */
  unionWith(e) {
    let n = new Ws(Dr.comparator);
    for (const r of this.fields) n = n.add(r);
    for (const r of e) n = n.add(r);
    return new Un(n.toArray());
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
    return cf(this.fields, e.fields, (n, r) => n.isEqual(r));
  }
}
class Qe {
  constructor(e) {
    this.value = e;
  }
  static empty() {
    return new Qe({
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
      for (let r = 0; r < e.length - 1; ++r) if (n = (n.mapValue.fields || {})[e.get(r)], !Fi(n)) return null;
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
    Fi(n) && n.mapValue.fields && delete n.mapValue.fields[e.lastSegment()];
  }
  isEqual(e) {
    return yo(this.value, e.value);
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
      Fi(s) && s.mapValue.fields || (s = {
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
    return new Qe(vr(this.value));
  }
}
class Ft {
  constructor(e, n, r, s, i, o, a) {
    this.key = e, this.documentType = n, this.version = r, this.readTime = s, this.createTime = i, this.data = o, this.documentState = a;
  }
  /**
   * Creates a document with no known version or data, but which can serve as
   * base document for mutations.
   */
  static newInvalidDocument(e) {
    return new Ft(
      e,
      0,
      /* version */
      Te.min(),
      /* readTime */
      Te.min(),
      /* createTime */
      Te.min(),
      Qe.empty(),
      0
      /* DocumentState.SYNCED */
    );
  }
  /**
   * Creates a new document that is known to exist with the given data at the
   * given version.
   */
  static newFoundDocument(e, n, r, s) {
    return new Ft(
      e,
      1,
      /* version */
      n,
      /* readTime */
      Te.min(),
      /* createTime */
      r,
      s,
      0
      /* DocumentState.SYNCED */
    );
  }
  /** Creates a new document that is known to not exist at the given version. */
  static newNoDocument(e, n) {
    return new Ft(
      e,
      2,
      /* version */
      n,
      /* readTime */
      Te.min(),
      /* createTime */
      Te.min(),
      Qe.empty(),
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
    return new Ft(
      e,
      3,
      /* version */
      n,
      /* readTime */
      Te.min(),
      /* createTime */
      Te.min(),
      Qe.empty(),
      2
      /* DocumentState.HAS_COMMITTED_MUTATIONS */
    );
  }
  /**
   * Changes the document type to indicate that it exists and that its version
   * and data are known.
   */
  convertToFoundDocument(e, n) {
    return !this.createTime.isEqual(Te.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = n, this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it doesn't exist at the given
   * version.
   */
  convertToNoDocument(e) {
    return this.version = e, this.documentType = 2, this.data = Qe.empty(), this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it exists at a given version but
   * that its data is not known (e.g. a document that was updated without a known
   * base document).
   */
  convertToUnknownDocument(e) {
    return this.version = e, this.documentType = 3, this.data = Qe.empty(), this.documentState = 2, this;
  }
  setHasCommittedMutations() {
    return this.documentState = 2, this;
  }
  setHasLocalMutations() {
    return this.documentState = 1, this.version = Te.min(), this;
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
    return e instanceof Ft && this.key.isEqual(e.key) && this.version.isEqual(e.version) && this.documentType === e.documentType && this.documentState === e.documentState && this.data.isEqual(e.data);
  }
  mutableCopy() {
    return new Ft(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState);
  }
  toString() {
    return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`;
  }
}
class ky {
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
function _f(t, e) {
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
    doubleValue: Us(e) ? "-0" : e
  };
}
function vs(t) {
  return {
    integerValue: "" + t
  };
}
function Py(t, e, n) {
  return (function(s) {
    return typeof s == "number" && Number.isInteger(s) && !Us(s) && s <= Number.MAX_SAFE_INTEGER && s >= Number.MIN_SAFE_INTEGER;
  })(e) ? vs(e) : _f(t, e);
}
class li {
  constructor() {
    this._ = void 0;
  }
}
class bf extends li {
}
class Ry extends li {
  constructor(e) {
    super(), this.elements = e;
  }
}
class Dy extends li {
  constructor(e) {
    super(), this.elements = e;
  }
}
class sa extends li {
  constructor(e, n) {
    super(), this.serializer = e, this.Ht = n;
  }
}
class Oy extends sa {
}
class Vy extends sa {
}
class My extends sa {
}
class Uy {
  constructor(e, n) {
    this.field = e, this.transform = n;
  }
}
class Bt {
  constructor(e, n) {
    this.updateTime = e, this.exists = n;
  }
  /** Creates a new empty Precondition. */
  static none() {
    return new Bt();
  }
  /** Creates a new Precondition with an exists flag. */
  static exists(e) {
    return new Bt(void 0, e);
  }
  /** Creates a new Precondition based on a version a document exists at. */
  static updateTime(e) {
    return new Bt(e);
  }
  /** Returns whether this Precondition is empty. */
  get isNone() {
    return this.updateTime === void 0 && this.exists === void 0;
  }
  isEqual(e) {
    return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime);
  }
}
class ui {
}
class vf extends ui {
  constructor(e, n, r, s = []) {
    super(), this.key = e, this.value = n, this.precondition = r, this.fieldTransforms = s, this.type = 0;
  }
  getFieldMask() {
    return null;
  }
}
class ia extends ui {
  constructor(e, n, r, s, i = []) {
    super(), this.key = e, this.data = n, this.fieldMask = r, this.precondition = s, this.fieldTransforms = i, this.type = 1;
  }
  getFieldMask() {
    return this.fieldMask;
  }
}
class wf extends ui {
  constructor(e, n) {
    super(), this.key = e, this.precondition = n, this.type = 2, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
class If extends ui {
  constructor(e, n) {
    super(), this.key = e, this.precondition = n, this.type = 3, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
class Ly {
  constructor(e, n) {
    this.databaseId = e, this.useProto3Json = n;
  }
}
function ws(t, e) {
  return t.useProto3Json ? `${new Date(1e3 * e.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + e.nanoseconds).slice(-9)}Z` : {
    seconds: "" + e.seconds,
    nanos: e.nanoseconds
  };
}
function Wc(t, e) {
  return t.useProto3Json ? e.toBase64() : e.toUint8Array();
}
function Fy(t, e) {
  return ws(t, e.toTimestamp());
}
function $i(t) {
  return Je(!!t, 49232), Te.fromTimestamp((function(n) {
    const r = Vr(n);
    return new me(r.seconds, r.nanos);
  })(t));
}
function Ef(t, e) {
  return _o(t, e).canonicalString();
}
function _o(t, e) {
  const n = (function(s) {
    return new xe(["projects", s.projectId, "databases", s.database]);
  })(t).child("documents");
  return e === void 0 ? n : n.child(e);
}
function Ks(t, e) {
  return Ef(t.databaseId, e.path);
}
function Kc(t, e) {
  const n = (function(s) {
    const i = xe.fromString(s);
    return Je(Tf(i), 10190, {
      key: i.toString()
    }), i;
  })(e);
  if (n.get(1) !== t.databaseId.projectId) throw new K(D.INVALID_ARGUMENT, "Tried to deserialize key from different project: " + n.get(1) + " vs " + t.databaseId.projectId);
  if (n.get(3) !== t.databaseId.database) throw new K(D.INVALID_ARGUMENT, "Tried to deserialize key from different database: " + n.get(3) + " vs " + t.databaseId.database);
  return new qe((function(s) {
    return Je(s.length > 4 && s.get(4) === "documents", 29091, {
      key: s.toString()
    }), s.popFirst(5);
  })(n));
}
function Gc(t, e, n) {
  return {
    name: Ks(t, e),
    fields: n.value.mapValue.fields
  };
}
function $y(t, e) {
  return "found" in e ? (function(r, s) {
    Je(!!s.found, 43571), s.found.name, s.found.updateTime;
    const i = Kc(r, s.found.name), o = $i(s.found.updateTime), a = s.found.createTime ? $i(s.found.createTime) : Te.min(), c = new Qe({
      mapValue: {
        fields: s.found.fields
      }
    });
    return Ft.newFoundDocument(i, o, a, c);
  })(t, e) : "missing" in e ? (function(r, s) {
    Je(!!s.missing, 3894), Je(!!s.readTime, 22933);
    const i = Kc(r, s.missing), o = $i(s.readTime);
    return Ft.newNoDocument(i, o);
  })(t, e) : ye(7234, {
    result: e
  });
}
function jy(t, e) {
  let n;
  if (e instanceof vf) n = {
    update: Gc(t, e.key, e.value)
  };
  else if (e instanceof wf) n = {
    delete: Ks(t, e.key)
  };
  else if (e instanceof ia) n = {
    update: Gc(t, e.key, e.data),
    updateMask: By(e.fieldMask)
  };
  else {
    if (!(e instanceof If)) return ye(16599, {
      Yt: e.type
    });
    n = {
      verify: Ks(t, e.key)
    };
  }
  return e.fieldTransforms.length > 0 && (n.updateTransforms = e.fieldTransforms.map((r) => (function(i, o) {
    const a = o.transform;
    if (a instanceof bf) return {
      fieldPath: o.field.canonicalString(),
      setToServerValue: "REQUEST_TIME"
    };
    if (a instanceof Ry) return {
      fieldPath: o.field.canonicalString(),
      appendMissingElements: {
        values: a.elements
      }
    };
    if (a instanceof Dy) return {
      fieldPath: o.field.canonicalString(),
      removeAllFromArray: {
        values: a.elements
      }
    };
    if (a instanceof Oy) return {
      fieldPath: o.field.canonicalString(),
      increment: a.Ht
    };
    if (a instanceof Vy) return {
      fieldPath: o.field.canonicalString(),
      minimum: a.Ht
    };
    if (a instanceof My) return {
      fieldPath: o.field.canonicalString(),
      maximum: a.Ht
    };
    throw ye(20930, {
      transform: o.transform
    });
  })(0, r))), e.precondition.isNone || (n.currentDocument = (function(s, i) {
    return i.updateTime !== void 0 ? {
      updateTime: Fy(s, i.updateTime)
    } : i.exists !== void 0 ? {
      exists: i.exists
    } : ye(27497);
  })(t, e.precondition)), n;
}
function By(t) {
  const e = [];
  return t.fields.forEach((n) => e.push(n.canonicalString())), {
    fieldPaths: e
  };
}
function Tf(t) {
  return t.length >= 4 && t.get(0) === "projects" && t.get(2) === "databases";
}
function Sf(t) {
  return !!t && typeof t._toProto == "function" && t._protoValueType === "ProtoValue";
}
function oa(t) {
  return new Ly(
    t,
    /* useProto3Json= */
    !0
  );
}
class Hy {
}
class zy extends Hy {
  constructor(e, n, r, s) {
    super(), this.authCredentials = e, this.appCheckCredentials = n, this.connection = r, this.serializer = s, this.Zt = !1;
  }
  er() {
    if (this.Zt) throw new K(D.FAILED_PRECONDITION, "The client has already been terminated.");
  }
  /** Invokes the provided RPC with auth and AppCheck tokens. */
  be(e, n, r, s) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([i, o]) => this.connection.be(e, _o(n, r), s, i, o)).catch((i) => {
      throw i.name === "FirebaseError" ? (i.code === D.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), i) : new K(D.UNKNOWN, i.toString());
    });
  }
  /** Invokes the provided RPC with streamed results with auth and AppCheck tokens. */
  ve(e, n, r, s, i) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([o, a]) => this.connection.ve(e, _o(n, r), s, o, a, i)).catch((o) => {
      throw o.name === "FirebaseError" ? (o.code === D.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), o) : new K(D.UNKNOWN, o.toString());
    });
  }
  terminate() {
    this.Zt = !0, this.connection.terminate();
  }
}
async function Wy(t, e) {
  const n = of(t), r = {
    writes: e.map((s) => jy(n.serializer, s))
  };
  await n.be("Commit", n.serializer.databaseId, xe.emptyPath(), r);
}
async function Af(t, e) {
  const n = of(t), r = {
    documents: e.map((a) => Ks(n.serializer, a))
  }, s = await n.ve("BatchGetDocuments", n.serializer.databaseId, xe.emptyPath(), r, e.length), i = /* @__PURE__ */ new Map();
  s.forEach((a) => {
    const c = $y(n.serializer, a);
    i.set(c.key.toString(), c);
  });
  const o = [];
  return e.forEach((a) => {
    const c = i.get(a.toString());
    Je(!!c, 55234, {
      key: a
    }), o.push(c);
  }), o;
}
const xf = "ComponentProvider", wr = /* @__PURE__ */ new Map();
function Nf(t) {
  if (t._terminated) throw new K(D.FAILED_PRECONDITION, "The client has already been terminated.");
  if (!wr.has(t)) {
    Mn(xf, "Initializing Datastore");
    const e = (function(i) {
      return new vy(i);
    })((function(i, o, a, c, l) {
      return new ay(i, o, a, l.host, l.ssl, l.experimentalForceLongPolling, l.experimentalAutoDetectLongPolling, uf(l.experimentalLongPollingOptions), l.useFetchStreams, l.isUsingEmulator, c, l._customHeaders, l.grpcFlowControlWindow);
    })(t._databaseId, t.app.options.appId || "", t._persistenceKey, t.app.options.apiKey, t._freezeSettings())), n = oa(t._databaseId), r = (function(i, o, a, c) {
      return new zy(i, o, a, c);
    })(t._authCredentials, t._appCheckCredentials, e, n);
    wr.set(t, r);
  }
  return wr.get(t);
}
const Ky = 1048576, Cf = "firestore.googleapis.com", qc = !0;
class Jc {
  constructor(e) {
    if (e.host === void 0) {
      if (e.ssl !== void 0) throw new K(D.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set");
      this.host = Cf, this.ssl = qc;
    } else this.host = e.host, this.ssl = e.ssl ?? qc;
    if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = {
      ...e._customHeaders
    }), e.cacheSizeBytes === void 0) this.cacheSizeBytes = 41943040;
    else {
      if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < Ky) throw new K(D.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
      this.cacheSizeBytes = e.cacheSizeBytes;
    }
    if ((function(r, s, i, o) {
      if (s === !0 && o === !0) throw new K(D.INVALID_ARGUMENT, `${r} and ${i} cannot be used together.`);
    })("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = !1 : e.experimentalAutoDetectLongPolling === void 0 ? this.experimentalAutoDetectLongPolling = !0 : (
      // For backwards compatibility, coerce the value to boolean even though
      // the TypeScript compiler has narrowed the type to boolean already.
      // noinspection PointlessBooleanExpressionJS
      this.experimentalAutoDetectLongPolling = !!e.experimentalAutoDetectLongPolling
    ), this.experimentalLongPollingOptions = uf(e.experimentalLongPollingOptions ?? {}), (function(r) {
      if (r.timeoutSeconds !== void 0) {
        if (isNaN(r.timeoutSeconds)) throw new K(D.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);
        if (r.timeoutSeconds < 5) throw new K(D.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);
        if (r.timeoutSeconds > 30) throw new K(D.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`);
      }
    })(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== void 0) {
      if (typeof e.grpcFlowControlWindow != "number" || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e.grpcFlowControlWindow)) throw new K(D.INVALID_ARGUMENT, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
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
class fi {
  /** @hideconstructor */
  constructor(e, n, r, s) {
    this._authCredentials = e, this._appCheckCredentials = n, this._databaseId = r, this._app = s, /**
     * Whether it's a Firestore or Firestore Lite instance.
     */
    this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new Jc({}), this._settingsFrozen = !1, this._emulatorOptions = {}, // A task that is assigned when the terminate() is invoked and resolved when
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
    if (!this._app) throw new K(D.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return this._terminateTask !== "notTerminated";
  }
  _setSettings(e) {
    if (this._settingsFrozen) throw new K(D.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
    this._settings = new Jc(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = (function(r) {
      if (!r) return new ty();
      switch (r.type) {
        case "firstParty":
          return new iy(r.sessionIndex || "0", r.iamToken || null, r.authTokenFactory || null);
        case "provider":
          return r.client;
        default:
          throw new K(D.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type");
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
      r && (Mn(xf, "Removing Datastore"), wr.delete(n), r.terminate());
    })(this), Promise.resolve();
  }
}
function Gy(t, e) {
  const n = typeof t == "object" ? t : rm(), r = typeof t == "string" ? t : "(default)", s = Tu(n, "firestore/lite").getImmediate({
    identifier: r
  });
  if (!s._initialized) {
    const i = $p("firestore");
    i && qy(s, ...i);
  }
  return s;
}
function qy(t, e, n, r = {}) {
  t = na(t, fi);
  const s = oi(e), i = t._getSettings(), o = {
    ...i,
    emulatorOptions: t._getEmulatorOptions()
  }, a = `${e}:${n}`;
  s && rg(`https://${a}`), i.host !== Cf && i.host !== a && rf("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");
  const c = {
    ...i,
    host: a,
    ssl: s,
    emulatorOptions: r
  };
  if (!Nr(c, o) && (t._setSettings(c), r.mockUserToken)) {
    let l, f;
    if (typeof r.mockUserToken == "string") l = r.mockUserToken, f = He.MOCK_USER;
    else {
      l = Hp(r.mockUserToken, t._app?.options.projectId);
      const m = r.mockUserToken.sub || r.mockUserToken.user_id;
      if (!m) throw new K(D.INVALID_ARGUMENT, "mockUserToken must contain 'sub' or 'user_id' field!");
      f = new He(m);
    }
    t._authCredentials = new ny(new af(l, f));
  }
}
class aa {
  // This is the lite version of the Query class in the main SDK.
  /** @hideconstructor protected */
  constructor(e, n, r) {
    this.converter = n, this._query = r, /** The type of this Firestore reference. */
    this.type = "query", this.firestore = e;
  }
  withConverter(e) {
    return new aa(this.firestore, e, this._query);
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
    if (Kr(n, De._jsonSchema)) return new De(e, r || null, new qe(xe.fromString(n.referencePath)));
  }
}
De._jsonSchemaVersion = "firestore/documentReference/1.0", De._jsonSchema = {
  type: Ye("string", De._jsonSchemaVersion),
  referencePath: Ye("string")
};
class Lr extends aa {
  /** @hideconstructor */
  constructor(e, n, r) {
    super(e, n, (function(i) {
      return new ky(i);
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
      new qe(e)
    );
  }
  withConverter(e) {
    return new Lr(this.firestore, e, this._path);
  }
}
function kf(t, e, ...n) {
  if (t = je(t), // We allow omission of 'pathString' but explicitly prohibit passing in both
  // 'undefined' and 'null'.
  arguments.length === 1 && (e = uy.newId()), py("doc", "path", e), t instanceof fi) {
    const r = xe.fromString(e, ...n);
    return Vc(r), new De(
      t,
      /* converter= */
      null,
      new qe(r)
    );
  }
  {
    if (!(t instanceof De || t instanceof Lr)) throw new K(D.INVALID_ARGUMENT, "Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const r = t._path.child(xe.fromString(e, ...n));
    return Vc(r), new De(t.firestore, t instanceof Lr ? t.converter : null, new qe(r));
  }
}
class Ke {
  /** @hideconstructor */
  constructor(e, n = 0) {
    if (this.subtype = n, !Number.isInteger(n) || n < 0 || n > 255) throw new K(D.INVALID_ARGUMENT, "The subtype for Bytes must be a value in the inclusive [0, 255] range.");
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
      return new Ke(rt.fromBase64String(e), n);
    } catch (r) {
      throw new K(D.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + r);
    }
  }
  /**
   * Creates a new `Bytes` object from the given Uint8Array.
   *
   * @param array - The Uint8Array used to create the `Bytes` object.
   * @param subtype - Optional subtype value.
   */
  static fromUint8Array(e, n = 0) {
    return new Ke(rt.fromUint8Array(e), n);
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
      type: Ke._jsonSchemaVersion,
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
    if (Kr(e, Ke._jsonSchema)) {
      const n = e.subtype ?? 0;
      return Ke.fromBase64String(e.bytes, n);
    }
  }
}
Ke._jsonSchemaVersion = "firestore/bytes/1.0", Ke._jsonSchema = {
  type: Ye("string", Ke._jsonSchemaVersion),
  bytes: Ye("string"),
  subtype: {
    ...Ye("number"),
    optional: !0
  }
};
class ca {
  /**
   * Creates a `FieldPath` from the provided field names. If more than one field
   * name is provided, the path will point to a nested field in a document.
   *
   * @param fieldNames - A list of field names.
   */
  constructor(...e) {
    for (let n = 0; n < e.length; ++n) if (e[n].length === 0) throw new K(D.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty.");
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
class la {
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
class ua {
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
class fa {
  constructor(e) {
    this.stringValue = e, this.value = H.fromString(e);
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
class hi {
  /**
   * @param _methodName - The public API endpoint that returns this class.
   * @hideconstructor
   */
  constructor(e) {
    this._methodName = e;
  }
}
class Tt {
  /**
   * Creates a new immutable `GeoPoint` object with the provided latitude and
   * longitude values.
   * @param latitude - The latitude as number between -90 and 90.
   * @param longitude - The longitude as number between -180 and 180.
   */
  constructor(e, n) {
    if (!isFinite(e) || e < -90 || e > 90) throw new K(D.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e);
    if (!isFinite(n) || n < -180 || n > 180) throw new K(D.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + n);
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
    return Pt(this._lat, e._lat) || Pt(this._long, e._long);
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
      type: Tt._jsonSchemaVersion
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
    if (Kr(e, Tt._jsonSchema)) return new Tt(e.latitude, e.longitude);
  }
}
Tt._jsonSchemaVersion = "firestore/geoPoint/1.0", Tt._jsonSchema = {
  type: Ye("string", Tt._jsonSchemaVersion),
  latitude: Ye("number"),
  longitude: Ye("number")
};
class ha {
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
class Kt {
  constructor() {
    this.type = "MaxKey";
  }
  static instance() {
    return Kt.MAX_KEY_VALUE_INSTANCE || (Kt.MAX_KEY_VALUE_INSTANCE = new Kt()), Kt.MAX_KEY_VALUE_INSTANCE;
  }
}
Kt.MAX_KEY_VALUE_INSTANCE = null;
class Gt {
  constructor() {
    this.type = "MinKey";
  }
  static instance() {
    return Gt.MIN_KEY_VALUE_INSTANCE || (Gt.MIN_KEY_VALUE_INSTANCE = new Gt()), Gt.MIN_KEY_VALUE_INSTANCE;
  }
}
Gt.MIN_KEY_VALUE_INSTANCE = null;
class da {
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
class ut {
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
      type: ut._jsonSchemaVersion,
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
    if (Kr(e, ut._jsonSchema)) {
      if (Array.isArray(e.vectorValues) && e.vectorValues.every((n) => typeof n == "number")) return new ut(e.vectorValues);
      throw new K(D.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array");
    }
  }
}
ut._jsonSchemaVersion = "firestore/vectorValue/1.0", ut._jsonSchema = {
  type: Ye("string", ut._jsonSchemaVersion),
  vectorValues: Ye("object")
};
const Jy = /^__.*__$/;
class Yy {
  constructor(e, n, r) {
    this.data = e, this.fieldMask = n, this.fieldTransforms = r;
  }
  toMutation(e, n) {
    return this.fieldMask !== null ? new ia(e, this.data, this.fieldMask, n, this.fieldTransforms) : new vf(e, this.data, n, this.fieldTransforms);
  }
}
class Pf {
  constructor(e, n, r) {
    this.data = e, this.fieldMask = n, this.fieldTransforms = r;
  }
  toMutation(e, n) {
    return new ia(e, this.data, this.fieldMask, n, this.fieldTransforms);
  }
}
function Rf(t) {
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
      throw ye(40011, {
        dataSource: t
      });
  }
}
class pa {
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
    return new pa({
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
    return qs(e, this.settings.methodName, this.settings.hasConverter || !1, this.path, this.settings.targetDoc);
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
    if (Rf(this.dataSource) && Jy.test(e)) throw this.createError('Document fields cannot begin and end with "__"');
  }
}
class Xy {
  constructor(e, n, r) {
    this.databaseId = e, this.ignoreUndefinedProperties = n, this.serializer = r || oa(e);
  }
  /** Creates a new top-level parse context. */
  createContext(e, n, r, s = !1) {
    return new pa({
      dataSource: e,
      methodName: n,
      targetDoc: r,
      path: Dr.emptyPath(),
      arrayElement: !1,
      hasConverter: s
    }, this.databaseId, this.serializer, this.ignoreUndefinedProperties);
  }
}
function Zy(t) {
  const e = t._freezeSettings(), n = oa(t._databaseId);
  return new Xy(t._databaseId, !!e.ignoreUndefinedProperties, n);
}
function Qy(t, e, n, r, s, i = {}) {
  const o = t.createContext(i.merge || i.mergeFields ? 2 : 0, e, n, s);
  ma("Data must be an object, but it was:", o, r);
  const a = Df(r, o);
  let c, l;
  if (i.merge) c = new Un(o.fieldMask), l = o.fieldTransforms;
  else if (i.mergeFields) {
    const f = [];
    for (const m of i.mergeFields) {
      const I = Gs(e, m, n);
      if (!o.contains(I)) throw new K(D.INVALID_ARGUMENT, `Field '${I}' is specified in your field mask but missing from your input data.`);
      Uf(f, I) || f.push(I);
    }
    c = new Un(f), l = o.fieldTransforms.filter((m) => c.covers(m.field));
  } else c = null, l = o.fieldTransforms;
  return new Yy(new Qe(a), c, l);
}
class di extends hi {
  _toFieldTransform(e) {
    if (e.dataSource !== 2) throw e.dataSource === 1 ? e.createError(`${this._methodName}() can only appear at the top level of your update data`) : e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);
    return e.fieldMask.push(e.path), null;
  }
  isEqual(e) {
    return e instanceof di;
  }
}
class ga extends hi {
  _toFieldTransform(e) {
    return new Uy(e.path, new bf());
  }
  isEqual(e) {
    return e instanceof ga;
  }
}
function e_(t, e, n, r) {
  const s = t.createContext(1, e, n);
  ma("Data must be an object, but it was:", s, r);
  const i = [], o = Qe.empty();
  Wr(r, (c, l) => {
    const f = Mf(e, c, n);
    l = je(l);
    const m = s.childContextForFieldPath(f);
    if (l instanceof di)
      i.push(f);
    else {
      const I = pi(l, m);
      I != null && (i.push(f), o.set(f, I));
    }
  });
  const a = new Un(i);
  return new Pf(o, a, s.fieldTransforms);
}
function t_(t, e, n, r, s, i) {
  const o = t.createContext(1, e, n), a = [Gs(e, r, n)], c = [s];
  if (i.length % 2 != 0) throw new K(D.INVALID_ARGUMENT, `Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);
  for (let I = 0; I < i.length; I += 2) a.push(Gs(e, i[I])), c.push(i[I + 1]);
  const l = [], f = Qe.empty();
  for (let I = a.length - 1; I >= 0; --I) if (!Uf(l, a[I])) {
    const A = a[I];
    let w = c[I];
    w = je(w);
    const T = o.childContextForFieldPath(A);
    if (w instanceof di)
      l.push(A);
    else {
      const R = pi(w, T);
      R != null && (l.push(A), f.set(A, R));
    }
  }
  const m = new Un(l);
  return new Pf(f, m, o.fieldTransforms);
}
function pi(t, e, n) {
  if (Vf(
    // Unwrap the API type from the Compat SDK. This will return the API type
    // from firestore-exp.
    t = je(t)
  )) return ma("Unsupported field value:", e, t), Df(t, e);
  if (t instanceof hi)
    return (function(s, i) {
      if (!Rf(i.dataSource)) throw i.createError(`${s._methodName}() can only be used with update() and set()`);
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
        let l = pi(c, i.childContextForArray(a));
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
    if ((s = je(s)) === null) return {
      nullValue: "NULL_VALUE"
    };
    if (typeof s == "number") return Py(i.serializer, s);
    if (typeof s == "boolean") return {
      booleanValue: s
    };
    if (typeof s == "string") return {
      stringValue: s
    };
    if (s instanceof Date) {
      const a = me.fromDate(s);
      return {
        timestampValue: ws(i.serializer, a)
      };
    }
    if (s instanceof me) {
      const a = new me(s.seconds, 1e3 * Math.floor(s.nanoseconds / 1e3));
      return {
        timestampValue: ws(i.serializer, a)
      };
    }
    if (Of(s)) {
      const a = me.fromInstant(s), c = new me(a.seconds, 1e3 * Math.floor(a.nanoseconds / 1e3));
      return {
        timestampValue: ws(i.serializer, c)
      };
    }
    if (s instanceof Tt) return {
      geoPointValue: {
        latitude: s.latitude,
        longitude: s.longitude
      }
    };
    if (s instanceof Ke) return s.subtype === 0 ? {
      bytesValue: Wc(i.serializer, s._byteString)
    } : (
      /**
      * Parses Bytes with a non-zero subtype.
      */
      (function(c, l) {
        const f = l.toUint8Array(), m = new Uint8Array(f.length + 1);
        return m[0] = l.subtype, // Concatenate the rest of the data starting at index 1.
        m.set(
          f,
          /* offset */
          1
        ), {
          mapValue: {
            fields: {
              [ci]: {
                bytesValue: Wc(c, rt.fromUint8Array(m))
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
        referenceValue: Ef(s.firestore._databaseId || i.databaseId, s._key.path)
      };
    }
    if (s instanceof ut)
      return (function(c, l) {
        const f = c instanceof ut ? c.toArray() : c;
        return {
          mapValue: {
            fields: {
              [hf]: {
                stringValue: df
              },
              [pf]: {
                arrayValue: {
                  values: f.map((I) => {
                    if (typeof I != "number") throw l.createError("VectorValues must only contain numeric values.");
                    return _f(l.serializer, I);
                  })
                }
              }
            }
          }
        };
      })(s, i);
    if (s instanceof da) return (function(c) {
      return {
        mapValue: {
          fields: {
            [cn]: {
              mapValue: {
                fields: {
                  [Fs]: {
                    stringValue: c.pattern
                  },
                  [$s]: {
                    stringValue: c.options
                  }
                }
              }
            }
          }
        }
      };
    })(s);
    if (s instanceof la) return (function(c) {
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
    if (s instanceof ha) return (function(c) {
      return {
        mapValue: {
          fields: {
            [Gr]: vs(c.value)
          }
        }
      };
    })(s);
    if (s instanceof fa) return (function(c) {
      return {
        mapValue: {
          fields: {
            [Zn]: {
              stringValue: c.stringValue
            }
          }
        }
      };
    })(s);
    if (s instanceof ua) return (function(c) {
      return {
        mapValue: {
          fields: {
            [An]: {
              mapValue: {
                fields: {
                  [js]: vs(c.seconds),
                  [Bs]: vs(c.increment)
                }
              }
            }
          }
        }
      };
    })(s);
    if (s instanceof Gt) return (function() {
      return {
        mapValue: {
          fields: {
            [gf]: {
              nullValue: "NULL_VALUE"
            }
          }
        }
      };
    })();
    if (s instanceof Kt) return (function() {
      return {
        mapValue: {
          fields: {
            [ra]: {
              nullValue: "NULL_VALUE"
            }
          }
        }
      };
    })();
    if (Sf(s)) return s._toProto(i.serializer);
    throw i.createError(`Unsupported field value: ${ta(s)}`);
  })(t, e);
}
function Df(t, e) {
  const n = {};
  return (function(s) {
    for (const i in s) if (Object.prototype.hasOwnProperty.call(s, i)) return !1;
    return !0;
  })(t) ? (
    // If we encounter an empty object, we explicitly add it to the update
    // mask to ensure that the server creates a map entry.
    e.path && e.path.length > 0 && e.fieldMask.push(e.path)
  ) : Wr(t, (r, s) => {
    const i = pi(s, e.childContextForField(r));
    i != null && (n[r] = i);
  }), {
    mapValue: {
      fields: n
    }
  };
}
function Of(t) {
  if (typeof t != "object" || t === null) return !1;
  if (typeof Temporal < "u" && typeof Temporal.Instant == "function" && t instanceof Temporal.Instant)
    return !0;
  const e = t;
  return e[Symbol.toStringTag] === "Temporal.Instant" && typeof e.vt == "bigint";
}
function Vf(t) {
  return !(typeof t != "object" || t === null || t instanceof Array || t instanceof Date || t instanceof me || t instanceof Tt || t instanceof Ke || t instanceof De || t instanceof hi || t instanceof ut || t instanceof Gt || t instanceof Kt || t instanceof ha || t instanceof fa || t instanceof da || t instanceof la || t instanceof ua || Of(t) || Sf(t));
}
function ma(t, e, n) {
  if (!Vf(n) || !lf(n)) {
    const r = ta(n);
    throw r === "an object" ? e.createError(t + " a custom object") : e.createError(t + " " + r);
  }
}
function Gs(t, e, n) {
  if (
    // If required, replace the FieldPath Compat class with the firestore-exp
    // FieldPath.
    (e = je(e)) instanceof ca
  ) return e._internalPath;
  if (typeof e == "string") return Mf(t, e);
  throw qs(
    "Field path arguments must be of type string or ",
    t,
    /* hasConverter= */
    !1,
    /* path= */
    void 0,
    n
  );
}
const n_ = new RegExp("[~\\*/\\[\\]]");
function Mf(t, e, n) {
  if (e.search(n_) >= 0) throw qs(
    `Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,
    t,
    /* hasConverter= */
    !1,
    /* path= */
    void 0,
    n
  );
  try {
    return new ca(...e.split("."))._internalPath;
  } catch {
    throw qs(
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
function qs(t, e, n, r, s) {
  const i = r && !r.isEmpty(), o = s !== void 0;
  let a = `Function ${e}() called with invalid data`;
  n && (a += " (via `toFirestore()`)"), a += ". ";
  let c = "";
  return (i || o) && (c += " (found", i && (c += ` in field ${r}`), o && (c += ` in document ${s}`), c += ")"), new K(D.INVALID_ARGUMENT, a + t + c);
}
function Uf(t, e) {
  return t.some((n) => n.isEqual(e));
}
class Js {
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
        const e = new r_(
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
      const n = this._document.data.field(Gs("DocumentSnapshot.get", e));
      if (n !== null) return this._userDataWriter.convertValue(n);
    }
  }
}
class r_ extends Js {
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
class s_ {
  convertValue(e, n = "none") {
    switch (mo(e)) {
      case 0:
        return null;
      case 2:
        return e.booleanValue;
      case 3:
        if ("mapValue" in e) {
          if (Hs(e)) return this.convertToInt32Value(e.mapValue);
          if (Qn(e)) return this.convertToDecimal128Value(e.mapValue);
        }
        return We(e.integerValue || e.doubleValue);
      case 4:
        return this.convertTimestamp(e.timestampValue);
      case 6:
        return this.convertServerTimestamp(e, n);
      case 7:
        return e.stringValue;
      case 8:
        return "bytesValue" in e ? this.convertBytes(Ls(e.bytesValue)) : this.convertToBytesWithSubtype(e.mapValue);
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
        return Kt.instance();
      case 1:
        return Gt.instance();
      default:
        throw ye(62114, {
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
    const n = e.fields?.[pf].arrayValue?.values?.map((r) => We(r.doubleValue));
    return new ut(n);
  }
  convertToBsonObjectId(e) {
    const n = e.fields?.[Mr]?.stringValue ?? "";
    return new la(n);
  }
  convertToBytesWithSubtype(e) {
    const n = e.fields?.[ci], r = n?.bytesValue;
    if (!r) throw new Error("Received incorrect bytesValue for Bytes with subtype");
    const s = Ls(r).toUint8Array();
    if (s.length === 0) throw new Error("Received empty bytesValue for Bytes with subtype");
    const i = s[0], o = s.slice(1);
    return new Ke(rt.fromUint8Array(o), i);
  }
  convertToBsonTimestamp(e) {
    const n = e.fields?.[An], r = Number(n?.mapValue?.fields?.[js]?.integerValue), s = Number(n?.mapValue?.fields?.[Bs]?.integerValue);
    return new ua(r, s);
  }
  convertToRegexValue(e) {
    const n = e.fields?.[cn]?.mapValue?.fields?.[Fs]?.stringValue ?? "", r = e.fields?.[cn]?.mapValue?.fields?.[$s]?.stringValue ?? "";
    return new da(n, r);
  }
  convertToInt32Value(e) {
    const n = Number(e.fields?.[Gr]?.integerValue);
    return new ha(n);
  }
  convertToDecimal128Value(e) {
    const n = e.fields?.[Zn]?.stringValue ?? "";
    return new fa(n);
  }
  convertGeoPoint(e) {
    return new Tt(We(e.latitude), We(e.longitude));
  }
  convertArray(e, n) {
    return (e.values || []).map((r) => this.convertValue(r, n));
  }
  convertServerTimestamp(e, n) {
    switch (n) {
      case "previous":
        const r = ff(e);
        return r == null ? null : this.convertValue(r, n);
      case "estimate":
        return this.convertTimestamp(go(e));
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
    Je(Tf(r), 9688, {
      name: e
    });
    const s = new Rr(r.get(1), r.get(3)), i = new qe(r.popFirst(5));
    return s.isEqual(n) || // TODO(b/64130202): Somehow support foreign references.
    ai(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`), i;
  }
}
function i_(t, e, n) {
  let r;
  return r = t ? n && (n.merge || n.mergeFields) ? t.toFirestore(e, n) : t.toFirestore(e) : e, r;
}
class Lf extends s_ {
  constructor(e) {
    super(), this.firestore = e;
  }
  convertBytes(e) {
    return new Ke(e);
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
function o_(t) {
  const e = Nf((t = na(t, De)).firestore), n = new Lf(t.firestore);
  return Af(e, [t._key]).then((r) => {
    Je(r.length === 1, 15618);
    const s = r[0];
    return new Js(t.firestore, n, t._key, s.isFoundDocument() ? s : null, t.converter);
  });
}
function Ff() {
  return new ga("serverTimestamp");
}
const Yc = "4.21.0";
class ya {
  constructor() {
    this.promise = new Promise((e, n) => {
      this.resolve = e, this.reject = n;
    });
  }
}
class $f {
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
    s > 0 && Mn("ExponentialBackoff", `Backing off for ${s} ms (base delay: ${this.u} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`), this.l = this.t.enqueueAfterDelay(this.timerId, s, () => (this._ = Date.now(), e())), // Apply backoff factor to determine next delay and ensure it is within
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
function os(t, e) {
  if ((t = je(t)).firestore !== e) throw new K(D.INVALID_ARGUMENT, "Provided document reference is from a different Firestore instance.");
  return t;
}
let a_ = class {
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
    if (this.ensureCommitNotCalled(), this.mutations.length > 0) throw this.lastTransactionError = new K(D.INVALID_ARGUMENT, "Firestore transactions require all reads to be executed before all writes."), this.lastTransactionError;
    const n = await Af(this.datastore, e);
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
    this.write(new wf(e, this.precondition(e))), this.writtenDocs.add(e.toString());
  }
  async commit() {
    if (this.ensureCommitNotCalled(), this.lastTransactionError) throw this.lastTransactionError;
    const e = this.readVersions;
    this.mutations.forEach((n) => {
      e.delete(n.key.toString());
    }), // For each document that was read but not written to, we want to perform
    // a `verify` operation.
    e.forEach((n, r) => {
      const s = qe.fromPath(r);
      this.mutations.push(new If(s, this.precondition(s)));
    }), await Wy(this.datastore, this.mutations), this.committed = !0;
  }
  recordVersion(e) {
    let n;
    if (e.isFoundDocument()) n = e.version;
    else {
      if (!e.isNoDocument()) throw ye(50498, {
        R: e.constructor.name
      });
      n = Te.min();
    }
    const r = this.readVersions.get(e.key.toString());
    if (r) {
      if (!n.isEqual(r))
        throw new K(D.ABORTED, "Document version changed between two reads.");
    } else this.readVersions.set(e.key.toString(), n);
  }
  /**
   * Returns the version of this document when it was read in this transaction,
   * as a precondition, or no precondition if it was not read.
   */
  precondition(e) {
    const n = this.readVersions.get(e.toString());
    return !this.writtenDocs.has(e.toString()) && n ? n.isEqual(Te.min()) ? Bt.exists(!1) : Bt.updateTime(n) : Bt.none();
  }
  /**
   * Returns the precondition for a document if the operation is an update.
   */
  preconditionForUpdate(e) {
    const n = this.readVersions.get(e.toString());
    if (!this.writtenDocs.has(e.toString()) && n) {
      if (n.isEqual(Te.min()))
        throw new K(D.INVALID_ARGUMENT, "Can't update a document that doesn't exist.");
      return Bt.updateTime(n);
    }
    return Bt.exists(!0);
  }
  write(e) {
    this.ensureCommitNotCalled(), this.mutations.push(e);
  }
  ensureCommitNotCalled() {
  }
};
const c_ = {
  maxAttempts: 5
};
class l_ {
  constructor(e, n, r, s, i) {
    this.asyncQueue = e, this.datastore = n, this.options = r, this.updateFunction = s, this.deferred = i, this.I = r.maxAttempts, this.P = new $f(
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
      const e = new a_(this.datastore), n = this.v(e);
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
      return !my(n) && n.catch && n.then ? n : (this.deferred.reject(Error("Transaction callback must return a Promise")), null);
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
      return n === "aborted" || n === "failed-precondition" || n === "already-exists" || !by(n);
    }
    return !1;
  }
}
function ji() {
  return typeof document < "u" ? document : null;
}
class _a {
  constructor(e, n, r, s, i) {
    this.asyncQueue = e, this.timerId = n, this.targetTimeMs = r, this.op = s, this.removalCallback = i, this.deferred = new ya(), this.then = this.deferred.promise.then.bind(this.deferred.promise), // It's normal for the deferred promise to be canceled (due to cancellation)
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
    const o = Date.now() + r, a = new _a(e, n, o, s, i);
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
    this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new K(D.CANCELLED, "Operation cancelled" + (e ? ": " + e : ""))));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() => this.timerHandle !== null ? (this.clearTimeout(), this.op().then((e) => this.deferred.resolve(e))) : Promise.resolve());
  }
  clearTimeout() {
    this.timerHandle !== null && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null);
  }
}
const Xc = "AsyncQueue";
class u_ {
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
    this.P = new $f(
      this,
      "async_queue_retry"
      /* TimerId.AsyncQueueRetry */
    ), // Visibility handler that triggers an immediate retry of all retryable
    // operations. Meant to speed up recovery when we regain file system access
    // after page comes into foreground.
    this.L = () => {
      const r = ji();
      r && Mn(Xc, "Visibility state changed to " + r.visibilityState), this.P.T();
    }, this.W = e;
    const n = ji();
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
      const n = ji();
      n && typeof n.removeEventListener == "function" && n.removeEventListener("visibilitychange", this.L);
    }
  }
  enqueue(e) {
    if (this.U(), this.O)
      return new Promise(() => {
      });
    const n = new ya();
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
        Mn(Xc, "Operation failed with retryable error: " + e);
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
      const s = Zc(r);
      throw ai("INTERNAL UNHANDLED ERROR: ", s), r;
    }).then((r) => (this.q = !1, r))));
    return this.W = n, n;
  }
  enqueueAfterDelay(e, n, r) {
    this.U(), // Fast-forward delays for timerIds that have been overridden.
    this.N.indexOf(e) > -1 && (n = 0);
    const s = _a.createAndSchedule(this, e, n, r, (i) => this.G(i));
    return this.C.push(s), s;
  }
  U() {
    this.S && ye(47125, {
      K: Zc(this.S)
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
function Zc(t) {
  let e = t.message || "";
  return t.stack && (e = t.stack.includes(t.message) ? t.stack : t.message + `
` + t.stack), e;
}
class f_ {
  /** @hideconstructor */
  constructor(e, n) {
    this._firestore = e, this._transaction = n, this._dataReader = Zy(e);
  }
  /**
   * Reads the document referenced by the provided {@link DocumentReference}.
   *
   * @param documentRef - A reference to the document to be read.
   * @returns A `DocumentSnapshot` with the read data.
   */
  get(e) {
    const n = os(e, this._firestore), r = new Lf(this._firestore);
    return this._transaction.lookup([n._key]).then((s) => {
      if (!s || s.length !== 1) return ye(24041);
      const i = s[0];
      if (i.isFoundDocument()) return new Js(this._firestore, r, i.key, i, n.converter);
      if (i.isNoDocument()) return new Js(this._firestore, r, n._key, null, n.converter);
      throw ye(18433, {
        doc: i
      });
    });
  }
  set(e, n, r) {
    const s = os(e, this._firestore), i = i_(s.converter, n, r), o = Qy(this._dataReader, "Transaction.set", s._key, i, s.converter !== null, r);
    return this._transaction.set(s._key, o), this;
  }
  update(e, n, r, ...s) {
    const i = os(e, this._firestore);
    let o;
    return o = typeof (n = je(n)) == "string" || n instanceof ca ? t_(this._dataReader, "Transaction.update", i._key, n, r, s) : e_(this._dataReader, "Transaction.update", i._key, n), this._transaction.update(i._key, o), this;
  }
  /**
   * Deletes the document referred to by the provided {@link DocumentReference}.
   *
   * @param documentRef - A reference to the document to be deleted.
   * @returns This `Transaction` instance. Used for chaining method calls.
   */
  delete(e) {
    const n = os(e, this._firestore);
    return this._transaction.delete(n._key), this;
  }
}
function jf(t, e, n) {
  t = na(t, fi);
  const r = Nf(t), s = {
    ...c_,
    ...n
  };
  (function(a) {
    if (a.maxAttempts < 1) throw new K(D.INVALID_ARGUMENT, "Max attempts must be at least 1");
  })(s);
  const i = new ya();
  return new l_((function() {
    return new u_();
  })(), r, s, (o) => e(new f_(t, o)), i).V(), i.promise;
}
(function() {
  Q0(`${nr}_lite`), Yn(new Rn("firestore/lite", (e, { instanceIdentifier: n, options: r }) => {
    const s = e.getProvider("app").getImmediate(), i = new fi(new ry(e.getProvider("auth-internal")), new oy(s, e.getProvider("app-check-internal")), cy(s, n), s);
    return r && i._setSettings(r), i;
  }, "PUBLIC").setMultipleInstances(!0)), // RUNTIME_ENV and BUILD_TARGET are replaced by real values during the compilation
  hn("firestore-lite", Yc, ""), hn("firestore-lite", Yc, "esm2020");
})();
const Is = () => ({ uid: "", revision: "" });
function an(t) {
  const e = t.trim().replace(/[０-９]/g, (n) => String.fromCharCode(n.charCodeAt(0) - 65248));
  return /^[1-9][0-9]{8,9}$/.test(e) ? e : "";
}
function h_(t) {
  if (!t || typeof t != "object") return null;
  const { apiKey: e, authDomain: n, projectId: r, appId: s } = t;
  return [e, n, r, s].some((i) => typeof i != "string") || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(r) || r.startsWith("demo-") || n !== r + ".firebaseapp.com" || !/^[A-Za-z0-9_-]{20,128}$/.test(e) || !/^1:[0-9]+:web:[a-f0-9]+$/i.test(s) ? null : { apiKey: e, authDomain: n, projectId: r, appId: s };
}
function Bf(t, e) {
  if (t.uid !== e.uid || t.revision !== e.revision)
    throw Object.assign(new Error("Link changed"), { code: "link/conflict" });
}
function $n(t) {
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
const Qc = 9e5;
function St(t) {
  return Object.assign(new Error(t), { code: t });
}
function ba(t, e) {
  if (!t || t !== e || an(t) !== t)
    throw St("sync/unlinked");
}
function Hf(t, e) {
  if (ba(e, e), typeof t != "string") throw St("sync/invalid");
  if (t.length > Qc || new TextEncoder().encode(t).length > Qc)
    throw St("sync/size");
  try {
    const n = JSON.parse(t);
    if (n?.version === 2 && n.scope === e && Array.isArray(n.items) && n.items.length <= 1e4 && JSON.stringify({ version: 2, scope: e, items: n.items }) === t)
      return n.items.length;
  } catch {
  }
  throw St("sync/invalid");
}
function el(t, e) {
  if (t?.revision !== e?.revision || t?.stamp !== e?.stamp)
    throw St("sync/conflict");
}
function zf(t) {
  return t.seconds + "." + t.nanoseconds;
}
function bo(t) {
  if (!t.exists()) return Is();
  const e = t.data(), n = e.updatedAt;
  if (typeof e.genshinUid != "string" || !e.genshinUid || an(e.genshinUid) !== e.genshinUid || !(n instanceof me))
    throw St("link/invalid");
  return { uid: e.genshinUid, revision: zf(n) };
}
function d_(t, e) {
  if (!t.exists()) return null;
  const { genshinUid: n, revision: r, updatedAt: s, payload: i } = t.data();
  if (n !== e || !Number.isSafeInteger(r) || r < 1 || !(s instanceof me))
    throw St("sync/invalid");
  return {
    revision: r,
    updatedAt: s.toMillis(),
    stamp: zf(s),
    payload: i,
    count: Hf(i, e)
  };
}
async function Wf(t, e, n, r, s) {
  if (ba(n, e.uid), s && s.payload !== null && !Hf(s.payload, n))
    throw St("sync/invalid");
  const i = kf(t.firestore, "artifactVaults", t.id, "saves", n), o = await jf(t.firestore, async (a) => {
    r(), Bf(e, bo(await a.get(t)));
    const c = d_(await a.get(i), n);
    if (r(), !s) return c;
    if (el(s.expected, c), s.payload === null) {
      if (!c) throw St("sync/conflict");
      a.delete(i);
    } else
      a.set(i, {
        genshinUid: n,
        updatedAt: Ff(),
        revision: (c?.revision ?? 0) + 1,
        payload: s.payload
      });
    return null;
  }).catch(async (a) => {
    if (s && a?.code === "permission-denied") {
      const c = await Wf(
        t,
        e,
        n,
        r
      );
      el(s.expected, c);
    }
    throw a;
  });
  return r(), o;
}
const p_ = !1;
async function g_(t = !1) {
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
    const c = h_(a);
    if (!c)
      throw Object.assign(new Error("Invalid web configuration"), {
        code: "auth/configuration-not-found"
      });
    return c;
  }
  return null;
}
function m_(t) {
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
function Kf(t) {
  try {
    const e = t ? window.localStorage : window.sessionStorage, n = "zcl:probe:" + crypto.randomUUID();
    return e.setItem(n, "1"), e.removeItem(n), !0;
  } catch {
    return !1;
  }
}
function y_(t) {
  ey("error");
  function e(A) {
    const w = ao(
      t,
      A ? "teyvat-common" : "teyvat-tab"
    ), T = Ic(w, {
      persistence: A ? r0 : Xu
    }), R = Gy(w);
    return { auth: T, db: R, remembered: A };
  }
  const n = e(!0), r = e(!1), s = m_(t.projectId), i = () => n.auth.currentUser ? n : r;
  function o(A) {
    let w = !1, T = !1, R;
    const F = () => {
      if (!w || T) return;
      const { auth: Y, remembered: Z } = i(), se = Y.currentUser;
      Z && r.auth.currentUser && rs(r.auth).catch(() => {
      }), R !== se && (R = se, A(
        se ? {
          uid: se.uid,
          displayName: se.displayName,
          email: se.email,
          remembered: Z
        } : null
      ));
    }, L = [n, r].map(
      ({ auth: Y }) => Qm(Y, F)
    );
    return Promise.all([
      n.auth.authStateReady(),
      r.auth.authStateReady()
    ]).then(() => {
      w = !0, F();
    }), () => {
      T = !0, L.forEach((Y) => Y());
    };
  }
  const a = new jt();
  a.setCustomParameters({ prompt: "select_account" });
  let c;
  function l() {
    return c || (c = Ic(ao(t, "teyvat-popup"), {
      persistence: fo,
      popupRedirectResolver: Cc
    })), c;
  }
  function f(A) {
    const { auth: w, db: T } = i();
    if (!A || w.currentUser?.uid !== A)
      throw Object.assign(new Error("Session changed"), {
        code: "link/session"
      });
    return kf(T, "artifactUidLinks", A);
  }
  async function m(A) {
    const w = await o_(f(A));
    return f(A), bo(w);
  }
  async function I(A, w, T) {
    if (T !== null && (!T || an(T) !== T))
      throw Object.assign(new Error("Invalid UID"), { code: "link/invalid" });
    const R = f(A);
    await jf(R.firestore, async (F) => {
      const L = bo(await F.get(R));
      f(A), Bf(w, L), T === null ? F.delete(R) : F.set(R, { genshinUid: T, updatedAt: Ff() });
    }), s.notify();
  }
  return {
    onLinkChange: s.subscribe,
    listen: o,
    prepareSignIn: () => l().authStateReady(),
    async signIn(A, w) {
      if (i().auth.currentUser) return;
      if (!Kf(A))
        throw Object.assign(new Error("Storage not available"), {
          code: "auth/web-storage-unsupported"
        });
      const { auth: T } = A ? n : r, R = l(), F = await l0(R, a, Cc);
      try {
        !w.aborted && !i().auth.currentUser && await e0(T, F.user);
      } finally {
        R.currentUser === F.user && await rs(R).catch(() => {
        });
      }
    },
    async logout() {
      r.auth.currentUser && await rs(r.auth), n.auth.currentUser && await rs(n.auth);
    },
    read: m,
    change: I,
    cloud(A, w, T, R, F) {
      const L = f(A);
      return Wf(
        L,
        w,
        T,
        () => {
          f(A), R();
        },
        F
      );
    }
  };
}
const __ = ["title", "aria-label"], b_ = { class: "account-title" }, v_ = { id: "account-title" }, w_ = {
  key: 0,
  class: "tag"
}, I_ = {
  key: 1,
  role: "status"
}, E_ = { key: 0 }, T_ = { key: 0 }, S_ = { key: 1 }, A_ = ["href", "target"], x_ = { "aria-hidden": "true" }, N_ = { key: 0 }, C_ = { key: 1 }, k_ = { key: 2 }, P_ = { class: "remember" }, R_ = ["disabled"], D_ = {
  id: "remember-help",
  class: "remember-help",
  "aria-live": "polite"
}, O_ = ["disabled"], V_ = {
  key: 3,
  class: "waiting-login"
}, M_ = {
  key: 0,
  role: "status"
}, U_ = {
  key: 1,
  href: "../",
  class: "lab-sign-in"
}, L_ = { class: "identity" }, F_ = {
  class: "monogram",
  "aria-hidden": "true"
}, $_ = { class: "session-scope" }, j_ = {
  key: 0,
  class: "saved-link"
}, B_ = { class: "saved-uid" }, H_ = ["disabled"], z_ = {
  key: 1,
  class: "confirm-link",
  role: "group",
  "aria-label": "UIDの確認"
}, W_ = { key: 0 }, K_ = { key: 0 }, G_ = { key: 1 }, q_ = { key: 2 }, J_ = { class: "actions" }, Y_ = ["disabled"], X_ = ["disabled"], Z_ = { for: "link-game-uid" }, Q_ = { class: "uid-line" }, eb = ["disabled"], tb = ["disabled"], nb = {
  key: 3,
  class: "manage"
}, rb = ["disabled"], sb = ["disabled"], ib = {
  key: 4,
  role: "status",
  class: "notice"
}, ob = {
  key: 5,
  role: "alert",
  class: "error"
}, ab = ["href"], cb = {
  key: 8,
  class: "privacy"
}, lb = ["disabled"], tl = "登録内容を確認しています…", nl = "保存中…", ub = /* @__PURE__ */ qh({
  __name: "AccountPanel",
  props: {
    suggestion: { type: String },
    navigation: { type: Boolean },
    otherApp: { type: String },
    portal: { type: null }
  },
  emits: ["link", "sessionEnd", "lookup", "open", "switchApp"],
  setup(t, { expose: e, emit: n }) {
    const r = t, s = n, i = /* @__PURE__ */ Ve(), o = /* @__PURE__ */ Ve(
      "checking"
    ), a = /* @__PURE__ */ Ve(null), c = /* @__PURE__ */ Ve(Is()), l = /* @__PURE__ */ Ve(!1), f = /* @__PURE__ */ Ve(""), m = /* @__PURE__ */ Ve(""), I = /* @__PURE__ */ Ve(""), A = /* @__PURE__ */ Ve(""), w = hs(() => !!A.value), T = /* @__PURE__ */ Ve(null), R = hs(() => an(f.value)), F = location.protocol === "file:";
    let L, Y;
    const Z = !F && Kf(!0), se = /* @__PURE__ */ Ve(Z);
    let G, p = 0;
    const u = !!r.navigation && !!r.otherApp && !F && (/iP(?:hone|ad|od)/i.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), h = /* @__PURE__ */ Ve(null), _ = /* @__PURE__ */ Ve(u), b = () => document.getElementById("castToggle")?.getAttribute("aria-pressed") === "true" || document.getElementById("castVideo")?.srcObject?.active === !0, v = /* @__PURE__ */ Ve(!1);
    function g(k) {
      const P = k.currentTarget, B = b() || k.ctrlKey || k.metaKey || k.shiftKey;
      P.target = B ? "_blank" : "_self", P.hash = B ? "nav-login-tab" : "nav-login", Ce();
    }
    function Ne() {
      _.value = !1, m.value = I.value = "", Ot();
    }
    function pn() {
      i.value?.open || (h.value = null, Ce());
    }
    const _e = /* @__PURE__ */ Ve(!1), ce = /* @__PURE__ */ Ve(!1);
    let oe = !1, be, Dt = 0, st = 0, Be = 0;
    function gn() {
      Dt && (window.clearTimeout(Dt), Dt = 0, st -= Math.max(0, Date.now() - Be));
    }
    function Xt() {
      if (gn(), !be || document.hidden) return;
      Be = Date.now();
      const k = be;
      Dt = window.setTimeout(() => {
        be === k && (Ce(), m.value = "ログインの応答がありません。Googleのタブが残っていれば閉じてから、もう一度お試しください。");
      }, Math.max(0, st));
    }
    function qr(k) {
      return be = new AbortController(), st = k, document.addEventListener("visibilitychange", Xt), window.addEventListener("pagehide", gn), window.addEventListener("pageshow", Xt), Xt(), be;
    }
    function Ce() {
      be && (gn(), document.removeEventListener("visibilitychange", Xt), window.removeEventListener("pagehide", gn), window.removeEventListener("pageshow", Xt), be.abort(), be = void 0, _e.value = ce.value = !1);
    }
    async function Ot() {
      if (_.value || be || oe || a.value || o.value !== "ready" || !i.value?.open) return;
      const k = qr(12e3);
      ce.value = !0;
      try {
        await L.prepareSignIn(), be === k && (oe = !0);
      } catch (P) {
        be === k && (m.value = $n(P));
      } finally {
        be === k && Ce();
      }
    }
    let mn = !1;
    function Zt() {
      if (a.value) {
        if (w.value) {
          mn = !0;
          return;
        }
        x("別の画面で登録内容が更新されました。", !0);
      }
    }
    function gi(k) {
      k === p && (A.value = "", mn && (mn = !1, Zt()));
    }
    function d() {
      f.value = c.value.uid ? "" : an(r.suggestion), T.value = null;
    }
    function y(k) {
      !i.value?.open && u && (v.value = b(), _.value = !0), s("open"), w.value || (I.value = "", d(), k && l.value && an(k) !== c.value.uid && (f.value = an(k))), i.value.showModal(), Ot();
    }
    const E = hs(
      () => !r.navigation && a.value && l.value && c.value.uid ? {
        uid: c.value.uid,
        name: a.value.email || a.value.displayName || "Googleアカウント"
      } : null
    );
    async function C(k, P) {
      const B = E.value;
      ba(k, B?.uid || "");
      const te = () => {
        if (!B || B !== E.value || w.value)
          throw St("link/session");
      };
      return te(), L.cloud(a.value.uid, c.value, k, te, P);
    }
    e({ open: y, syncSession: E, cloud: C });
    function S() {
      Ce(), i.value.close();
    }
    async function x(k = "", P = !1) {
      if (!a.value) return;
      const B = ++p, te = a.value.uid, le = c.value.uid;
      A.value = tl, m.value = I.value = "", P || (T.value = null);
      try {
        const pe = await L.read(te);
        if (B !== p || P && l.value && pe.uid === c.value.uid && pe.revision === c.value.revision)
          return;
        T.value = null, c.value = pe, l.value = !0, f.value = pe.uid || le ? "" : an(r.suggestion), s("link", pe.uid), I.value = k || (le !== pe.uid && le ? "最新の登録内容を読み込みました。" : "");
      } catch (pe) {
        if (B !== p) return;
        l.value = !1, T.value = null, c.value = Is(), f.value = "", s("link", ""), m.value = $n(pe);
      } finally {
        gi(B);
      }
    }
    function M(k) {
      const P = k && h.value === "same" && _e.value && i.value?.open;
      Ce(), p++, mn = !1;
      const B = a.value;
      if (a.value = k, o.value = "ready", l.value = !1, c.value = Is(), T.value = null, m.value = A.value = I.value = f.value = "", B && B.uid !== k?.uid && s("sessionEnd"), P) {
        h.value = null, window.location.replace("../");
        return;
      }
      k ? x() : Ot();
    }
    async function V() {
      o.value = "checking", m.value = "";
      try {
        const k = await g_(r.navigation);
        if (!k) {
          o.value = "unconfigured";
          return;
        }
        L = y_(k), Y = L.listen(M), G = L.onLinkChange(Zt);
      } catch (k) {
        o.value = "failed", m.value = $n(k);
      }
    }
    zl(() => {
      if (V(), r.navigation || F || !r.otherApp) return;
      const k = location.hash;
      k !== "#nav-login" && k !== "#nav-login-tab" || (h.value = k === "#nav-login" ? "same" : "separate", history.replaceState(history.state, "", location.pathname + location.search), y());
    }), Wl(() => {
      Ce(), p++, Y?.(), G?.();
    });
    async function O() {
      if (w.value || a.value || be) return;
      if (m.value = I.value = "", !oe) {
        await Ot(), oe && !a.value && (I.value = "準備できました。「Google でログイン」を押してください。");
        return;
      }
      const k = qr(45e3);
      _e.value = !0;
      try {
        await L.signIn(se.value, k.signal);
      } catch (P) {
        be === k && (m.value = $n(P));
      } finally {
        be === k && Ce();
      }
    }
    async function N() {
      if (!(!a.value || A.value === nl)) {
        p++, A.value = "ログアウトしています…", m.value = "";
        try {
          await L.logout(), S();
        } catch (k) {
          A.value = "", m.value = $n(k);
        }
      }
    }
    function $(k) {
      if (!(!l.value || w.value)) {
        if (I.value = m.value = "", k === "change" && !R.value) {
          m.value = "原神のUIDは、0以外で始まる9桁または10桁の数字で入力してください。";
          return;
        }
        T.value = k;
      }
    }
    async function U() {
      const k = T.value;
      if (!a.value || !l.value || !k || w.value) return;
      const P = k === "remove" ? null : R.value;
      if (P === "") return;
      const B = ++p;
      m.value = I.value = "", A.value = nl;
      try {
        if (await L.change(a.value.uid, c.value, P), B !== p) return;
        T.value = null, await x(
          P ? "UIDを紐付けました。" : "UIDの紐付けを解除しました。"
        );
      } catch (te) {
        if (B !== p) return;
        const le = $n(te);
        T.value = null, te?.code === "link/conflict" ? await x(le) : (m.value = le, gi(B));
      }
    }
    function j() {
      !l.value || !c.value.uid || w.value || (S(), s("lookup", c.value.uid));
    }
    return (k, P) => (Q(), ee(Ee, null, [
      W("button", {
        type: "button",
        class: ei(["account-open", { connected: a.value }]),
        title: a.value ? "アカウント管理" : "Googleでログイン",
        "aria-label": a.value ? "アカウントとUIDの管理" : "ログインとUIDの紐付け",
        onClick: P[0] || (P[0] = (B) => y())
      }, [
        P[9] || (P[9] = W("svg", {
          width: "21",
          height: "21",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "aria-hidden": "true"
        }, [
          W("circle", {
            cx: "12",
            cy: "8",
            r: "3.6"
          }),
          W("path", {
            d: "M4.5 20a7.5 6 0 0 1 15 0",
            "stroke-linecap": "round"
          })
        ], -1)),
        W("span", null, ue(a.value ? "アカウント" : "ログイン"), 1)
      ], 10, __),
      (Q(), uu(Kh, {
        to: t.portal || "body"
      }, [
        W("dialog", {
          ref_key: "panel",
          ref: i,
          class: "account-panel",
          "aria-labelledby": "account-title",
          onCancel: Ce,
          onClose: pn
        }, [
          W("div", b_, [
            W("div", null, [
              P[10] || (P[10] = W("small", { class: "suite" }, "テイワット共通アカウント", -1)),
              W("h2", v_, ue(a.value ? "アカウント管理" : h.value ? "ナビにログイン" : "ログイン"), 1)
            ]),
            W("button", {
              type: "button",
              "aria-label": "アカウント画面を閉じる",
              class: "plain",
              onClick: S
            }, " × ")
          ]),
          cs(p_) ? (Q(), ee("small", w_, "ローカル試験用・架空のアカウントのみ")) : we("", !0),
          o.value === "checking" ? (Q(), ee("div", I_, " ログイン設定を確認しています… ")) : o.value === "unconfigured" ? (Q(), ee(Ee, { key: 2 }, [
            W("h3", null, ue(F ? "単体HTMLはゲスト用です" : "Googleログインの準備が必要です"), 1),
            W("p", null, ue(F ? "アカウントを使うには配信先のWeb版を開いてください。" : "このサイトにはFirebaseの設定がまだありません。"), 1),
            W("p", null, ue(t.navigation ? "ログインしなくても地図を利用できます。" : "今のままでも、公開キャラの診断や画面読み取りを利用できます。"), 1),
            F ? we("", !0) : (Q(), ee("details", E_, [...P[11] || (P[11] = [
              W("summary", null, "配信者向けの設定方法", -1),
              W("p", null, " 配布物の GOOGLE_LOGIN.md を参照し、Google認証とFirestoreのルールを設定してください。公開設定を反映後にページを再読み込みしてください。 ", -1)
            ])]))
          ], 64)) : o.value === "ready" ? (Q(), ee(Ee, { key: 3 }, [
            a.value ? (Q(), ee(Ee, { key: 1 }, [
              h.value === "separate" ? (Q(), ee("p", M_, ue(a.value.remembered ? "ログインしました。共有中のナビのタブに戻ってください。" : "このタブだけでログインしました。元のタブではゲストのままです。"), 1)) : we("", !0),
              h.value === "same" ? (Q(), ee("a", U_, "ログイン済みです。ナビに戻る →")) : we("", !0),
              W("div", L_, [
                W("span", F_, ue(Array.from(a.value.displayName || a.value.email || "G")[0]), 1),
                W("div", null, [
                  W("strong", null, ue(a.value.displayName || "Googleアカウント"), 1),
                  W("small", null, ue(a.value.email), 1)
                ])
              ]),
              W("small", $_, ue(a.value.remembered ? "このブラウザでログインを保持中です。ログアウトすると両アプリからサインアウトします。" : "このタブだけでログイン中です。タブを閉じるとログインは終了します。"), 1),
              l.value ? (Q(), ee(Ee, { key: 2 }, [
                c.value.uid ? (Q(), ee("div", j_, [
                  W("div", null, [
                    P[16] || (P[16] = W("small", null, "登録中の原神UID", -1)),
                    W("b", B_, ue(c.value.uid), 1)
                  ]),
                  t.navigation ? we("", !0) : (Q(), ee("button", {
                    key: 0,
                    type: "button",
                    class: "primary lookup-saved",
                    disabled: w.value,
                    onClick: j
                  }, " 診断を開く ", 8, H_))
                ])) : we("", !0),
                T.value ? (Q(), ee("div", z_, [
                  W("h3", null, ue(T.value === "remove" ? "紐付けを解除しますか？" : c.value.uid ? "登録するUIDを変更しますか？" : "このUIDを紐付けますか？"), 1),
                  W("p", null, [
                    vn(ue(c.value.uid), 1),
                    T.value === "change" ? (Q(), ee("span", W_, ue(c.value.uid ? " → " : "") + ue(R.value), 1)) : we("", !0)
                  ]),
                  T.value === "remove" ? (Q(), ee("small", K_, "ナビと聖遺物ラボの両方で登録が解除されます。")) : (Q(), ee("small", G_, "ナビと聖遺物ラボで使う原神UIDを保存します。原神アカウントの所有者を証明する機能ではありません。")),
                  c.value.uid ? (Q(), ee("small", q_, " UID " + ue(c.value.uid) + " の倉庫は、この端末にもクラウドにも残ります。クラウドのデータを削除する場合は、先に聖遺物ラボの倉庫で「クラウドから削除」を選んでください。 ", 1)) : we("", !0),
                  W("div", J_, [
                    W("button", {
                      type: "button",
                      disabled: w.value,
                      onClick: P[2] || (P[2] = (B) => T.value = null)
                    }, " キャンセル", 8, Y_),
                    W("button", {
                      type: "button",
                      class: "primary confirm-save",
                      disabled: w.value,
                      onClick: U
                    }, ue(T.value === "remove" ? "解除する" : c.value.uid ? "変更する" : "紐付ける"), 9, X_)
                  ])
                ])) : (Q(), ee("form", {
                  key: 2,
                  class: "edit-link",
                  onSubmit: P[5] || (P[5] = wp((B) => $("change"), ["prevent"]))
                }, [
                  W("label", Z_, ue(c.value.uid ? "変更先の原神UID" : "原神のUID"), 1),
                  W("div", Q_, [
                    Pa(W("input", {
                      type: "text",
                      id: "link-game-uid",
                      "onUpdate:modelValue": P[3] || (P[3] = (B) => f.value = B),
                      inputmode: "numeric",
                      autocomplete: "off",
                      placeholder: "9〜10桁の数字",
                      disabled: w.value,
                      onInput: P[4] || (P[4] = (B) => m.value = I.value = "")
                    }, null, 40, eb), [
                      [mp, f.value]
                    ]),
                    W("button", {
                      type: "submit",
                      class: "primary link-uid",
                      disabled: w.value || !f.value.trim() || !!c.value.uid && R.value === c.value.uid
                    }, ue(c.value.uid ? "変更" : "紐付け"), 9, tb)
                  ])
                ], 32))
              ], 64)) : we("", !0),
              T.value ? we("", !0) : (Q(), ee("div", nb, [
                W("button", {
                  type: "button",
                  class: "link",
                  disabled: w.value,
                  onClick: P[6] || (P[6] = (B) => x("最新の登録内容を確認しました。"))
                }, ue(l.value ? "登録内容を再取得" : "再読み込み"), 9, rb),
                l.value && c.value.uid ? (Q(), ee("button", {
                  key: 0,
                  type: "button",
                  class: "link remove-link",
                  disabled: w.value,
                  onClick: P[7] || (P[7] = (B) => $("remove"))
                }, " 紐付けを解除 ", 8, sb)) : we("", !0)
              ]))
            ], 64)) : (Q(), ee(Ee, { key: 0 }, [
              _.value ? (Q(), ee(Ee, { key: 0 }, [
                v.value ? (Q(), ee("p", T_, "共有を続けたまま、別のタブで聖遺物ラボを開きます。ログイン状態の保持をオンにするとナビにも反映されます。")) : (Q(), ee("p", S_, "聖遺物ラボの共通ログイン画面を開きます。Googleでログインすると、自動でナビに戻ります。")),
                W("a", {
                  class: "lab-sign-in",
                  href: t.otherApp + (v.value ? "#nav-login-tab" : "#nav-login"),
                  target: v.value ? "_blank" : "_self",
                  rel: "noopener",
                  onClick: g
                }, [
                  P[12] || (P[12] = vn(" 聖遺物ラボでログイン ", -1)),
                  W("span", x_, ue(v.value ? "↗" : "→"), 1)
                ], 8, A_),
                W("button", {
                  type: "button",
                  class: "link direct-login",
                  onClick: Ne
                }, "この画面で直接ログインする")
              ], 64)) : (Q(), ee(Ee, { key: 1 }, [
                h.value === "same" ? (Q(), ee("p", N_, "下のボタンからGoogleでログインすると、自動でナビに戻ります。")) : h.value === "separate" ? (Q(), ee("p", C_, "画面共有中のナビは元のタブにあります。ログイン状態の保持をオンにすると、元のタブにも反映されます。")) : (Q(), ee("p", k_, "ログインすると、ナビと聖遺物ラボで登録したUIDを共有できます。地図とスコア診断はゲストでも使えます。")),
                W("label", P_, [
                  Pa(W("input", {
                    class: "remember-login",
                    type: "checkbox",
                    "onUpdate:modelValue": P[1] || (P[1] = (B) => se.value = B),
                    disabled: w.value || _e.value || !cs(Z),
                    "aria-describedby": "remember-help"
                  }, null, 8, R_), [
                    [yp, se.value]
                  ]),
                  P[13] || (P[13] = W("span", null, "ログイン状態を保持する", -1))
                ]),
                W("small", D_, ue(cs(Z) ? se.value ? "次回も自動でログインします。共有端末ではチェックを外してください。" : "このタブでのみ有効です。同じタブでアプリを切り替えられます。" : "このブラウザではログイン状態を保持できません。"), 1),
                W("button", {
                  type: "button",
                  class: "google-sign-in",
                  disabled: w.value || _e.value || ce.value,
                  onClick: O
                }, [
                  P[14] || (P[14] = W("svg", {
                    "aria-hidden": "true",
                    width: "20",
                    height: "20",
                    viewBox: "0 0 24 24"
                  }, [
                    W("path", {
                      fill: "#4285F4",
                      d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.75 3.27-8.1Z"
                    }),
                    W("path", {
                      fill: "#34A853",
                      d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"
                    }),
                    W("path", {
                      fill: "#FBBC05",
                      d: "M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.43.34-2.09V7.07H2.15A11 11 0 0 0 1 12c0 1.77.42 3.44 1.15 4.93Z"
                    }),
                    W("path", {
                      fill: "#EA4335",
                      d: "M12 5.38c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.11 14.97 1 12 1a11 11 0 0 0-9.85 6.07l3.69 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
                    })
                  ], -1)),
                  vn(ue(ce.value ? "ログインの準備中…" : _e.value ? "Googleの応答を待っています…" : "Google でログイン"), 1)
                ], 8, O_),
                _e.value ? (Q(), ee("div", V_, [
                  P[15] || (P[15] = W("p", { role: "status" }, "Googleのタブでアカウントを選んでください。開かない場合は、待機をやめて再試行できます。", -1)),
                  W("button", {
                    type: "button",
                    class: "wide",
                    onClick: Ce
                  }, "待機をやめる")
                ])) : we("", !0)
              ], 64)),
              h.value === "same" ? (Q(), ee("a", {
                key: 2,
                class: "link account-exit return-map",
                href: "../",
                onClick: Ce
              }, "ログインせずナビに戻る")) : (Q(), ee("button", {
                key: 3,
                type: "button",
                class: "link account-exit",
                onClick: S
              }, "ゲストで続ける"))
            ], 64))
          ], 64)) : we("", !0),
          A.value || I.value ? (Q(), ee("p", ib, ue(A.value || I.value), 1)) : we("", !0),
          m.value ? (Q(), ee("p", ob, ue(m.value), 1)) : we("", !0),
          o.value === "failed" ? (Q(), ee("button", {
            key: 6,
            type: "button",
            class: "wide",
            onClick: V
          }, " 再試行 ")) : we("", !0),
          t.otherApp && !F && !h.value && !(_.value && !a.value && o.value === "ready") && !T.value && !w.value && !_e.value ? (Q(), ee("a", {
            key: 7,
            href: t.otherApp,
            onClick: P[8] || (P[8] = (B) => s("switchApp", B)),
            class: "switch-app"
          }, [
            vn(ue(t.navigation ? "聖遺物ラボを開く" : "ナビゲーションを開く") + " ", 1),
            P[17] || (P[17] = W("span", { "aria-hidden": "true" }, "→", -1))
          ], 8, ab)) : we("", !0),
          o.value === "ready" ? (Q(), ee("small", cb, [
            P[18] || (P[18] = vn("認証にはFirebaseを使い、両アプリで原神UIDと更新日時を共有します。聖遺物はラボでクラウド保存を選んだときだけ送信します。ルートや成長記録は端末に残ります。", -1)),
            t.navigation ? we("", !0) : (Q(), ee(Ee, { key: 0 }, [
              vn("診断時にUIDをEnka.Networkへ送ります。")
            ], 64))
          ])) : we("", !0),
          a.value ? (Q(), ee("button", {
            key: 9,
            type: "button",
            class: "link account-exit",
            disabled: w.value && A.value !== tl,
            onClick: N
          }, " ログアウト ", 8, lb)) : o.value !== "ready" ? (Q(), ee("button", {
            key: 10,
            type: "button",
            class: "link account-exit",
            onClick: S
          }, " ゲストで続ける ")) : we("", !0)
        ], 544)
      ], 8, ["to"]))
    ], 64));
  }
}), fb = ".lab-sign-in[data-v-29dab4d4]{display:flex;align-items:center;justify-content:center;gap:10px;min-height:50px;border-radius:12px;padding:8px 12px;background:#0866d5;color:#fff;text-decoration:none;font-weight:650}.lab-sign-in[data-v-29dab4d4]:focus-visible{outline:3px solid var(--blue);outline-offset:3px}.direct-login[data-v-29dab4d4]{display:block;margin:12px auto 0}.return-map[data-v-29dab4d4]{text-decoration:none;text-align:center;min-height:44px;line-height:44px}.session-scope[data-v-29dab4d4]{margin:0 0 16px;font-size:12px;color:var(--muted)}.suite[data-v-29dab4d4]{margin:0 0 3px;color:var(--blue);font-weight:650;font-size:12px;letter-spacing:.04em}.remember[data-v-29dab4d4]{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:15px;font-weight:600;color:var(--ink);min-height:44px;padding:0 14px;border-radius:13px 13px 0 0;background:var(--soft)}.remember-login[data-v-29dab4d4]{width:19px;height:19px;margin:0;flex:none;cursor:pointer}.remember-help[data-v-29dab4d4]{display:block;background:var(--soft);margin:0;padding:0 14px 13px 43px;font-size:12px;border-radius:0 0 13px 13px}.switch-app[data-v-29dab4d4]{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;font-weight:600;font-size:14px;text-decoration:none;color:var(--blue)}.switch-app[data-v-29dab4d4]:hover{text-decoration:underline}.account-open[data-v-29dab4d4]{display:flex;align-items:center;justify-content:center;gap:5px;font-size:14px;color:var(--blue);border-color:var(--border);border-radius:22px;padding:6px 12px;min-height:40px;white-space:nowrap}.account-open.connected[data-v-29dab4d4]{background:var(--soft);border-color:transparent}.account-panel[data-v-29dab4d4]{padding:24px;width:min(456px,calc(100% - 24px));margin:auto;max-height:90dvh;max-height:min(94dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 18px));overflow-y:auto;text-align:left;box-shadow:0 20px 84px #111e4533;overscroll-behavior:contain;overflow-wrap:anywhere;white-space:normal}.account-panel[data-v-29dab4d4]::backdrop{background:#07132777}.account-title[data-v-29dab4d4],.identity[data-v-29dab4d4],.saved-link[data-v-29dab4d4],.uid-line[data-v-29dab4d4],.manage[data-v-29dab4d4],.actions[data-v-29dab4d4],.google-sign-in[data-v-29dab4d4]{display:flex;align-items:center;gap:12px}.account-title[data-v-29dab4d4],.saved-link[data-v-29dab4d4],.manage[data-v-29dab4d4]{justify-content:space-between}.account-title[data-v-29dab4d4]{position:sticky;top:-2px;z-index:1;background:var(--paper)}.waiting-login p[data-v-29dab4d4]{color:var(--blue)}.waiting-login button[data-v-29dab4d4]{width:100%;min-height:44px}.account-title h2[data-v-29dab4d4]{margin:0;font-size:22px}.account-title button[data-v-29dab4d4]{font-size:25px;line-height:1;min-width:44px;margin-right:-8px}.account-panel p[data-v-29dab4d4]{font-size:14px;margin:10px 0 14px}.account-panel h3[data-v-29dab4d4]{font-size:16px}.google-sign-in[data-v-29dab4d4]{justify-content:center;min-height:46px;border-radius:24px;border-color:#747775;color:#1f1f1f;background:#fff;font-weight:500;font-size:14px;width:100%;margin:20px 0}.google-sign-in[data-v-29dab4d4]:hover{background:#f2f6fd}.identity[data-v-29dab4d4]{margin:14px 0 20px}.identity strong[data-v-29dab4d4]{color:var(--ink);font-size:17px;line-height:1.45}.identity>div[data-v-29dab4d4]{min-width:0}.identity small[data-v-29dab4d4],.saved-link small[data-v-29dab4d4]{margin:0}.monogram[data-v-29dab4d4]{border-radius:50%;width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#165fbd;font-size:20px;font-weight:700;flex:none}.edit-link label[data-v-29dab4d4]{color:var(--ink);font-size:14px;font-weight:600}.saved-link[data-v-29dab4d4],.confirm-link[data-v-29dab4d4]{border-radius:14px;padding:14px;background:var(--soft);margin:8px 0 16px;flex-wrap:wrap}.saved-uid[data-v-29dab4d4]{display:block;font-size:21px;letter-spacing:.035em}.confirm-link h3[data-v-29dab4d4]{margin:0}.confirm-link p[data-v-29dab4d4]{font-size:18px;font-weight:700;color:var(--ink)}.uid-line[data-v-29dab4d4]{margin-top:6px;gap:8px}.uid-line button[data-v-29dab4d4],.actions button[data-v-29dab4d4]{flex:none}.actions[data-v-29dab4d4]{margin-top:18px;justify-content:flex-end}.manage[data-v-29dab4d4]{margin:8px -6px;gap:4px;flex-wrap:wrap}.manage button[data-v-29dab4d4]{font-size:13px}.account-panel .notice[data-v-29dab4d4]{color:var(--blue);font-weight:600}.account-panel .error[data-v-29dab4d4],.account-panel .remove-link[data-v-29dab4d4]{color:light-dark(#b12d24,#ffa499)}.privacy[data-v-29dab4d4]{border-top:1px solid var(--border);padding-top:15px;line-height:1.8;margin-top:18px}.account-exit[data-v-29dab4d4]{display:block;margin:12px auto 0}@media(max-width:767px){.account-open span[data-v-29dab4d4]{display:none}.account-open[data-v-29dab4d4]{height:40px;width:40px;flex:none;padding:0}.account-panel[data-v-29dab4d4]{padding:18px}}", hb = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [r, s] of e)
    n[r] = s;
  return n;
}, rl = /* @__PURE__ */ hb(ub, [["styles", [fb]], ["__scopeId", "data-v-29dab4d4"]]), db = ':host{display:block;color-scheme:light;--ink: #1d1d1f;--muted: #58687f;--blue: #065fbd;--button: #0866d5;--paper: white;--border: #dbe3ef;--soft: #edf5ff;--bg: #f5f7fb;color:var(--ink);font:16px/1.6 system-ui,Hiragino Kaku Gothic ProN,Yu Gothic,sans-serif;letter-spacing:normal;white-space:normal}*{box-sizing:border-box}button,input{font:inherit;min-height:44px;padding:8px 13px;background:var(--paper);border:1px solid var(--border);border-radius:12px;min-width:0;max-width:100%;color:inherit}button,summary{cursor:pointer}button{font-size:15px;font-weight:600}button:hover{background:var(--soft);border-color:var(--blue)}button:disabled{opacity:.55;cursor:default}button.primary{background:var(--button);color:#fff;border-color:transparent}button.primary:hover{background:#004daa}small{display:block;font-size:13px;line-height:1.6;font-weight:500;color:var(--muted)}input:not([type=checkbox]){width:100%}input[type=checkbox]{min-height:0;accent-color:var(--blue)}:focus-visible{outline:3px solid var(--blue);outline-offset:2px}button.plain,button.link{background:none;border-color:transparent;color:var(--blue);padding:6px 8px}button.plain:hover,button.link:hover{background:var(--soft)}dialog{background:var(--paper);border:1px solid var(--border);border-radius:18px;color:var(--ink);font:inherit;letter-spacing:normal;line-height:1.6}:host button.account-open{padding:0;width:36px;height:36px;min-height:36px;background:transparent;border:0;color:#242429}:host button.account-open.connected,:host button.account-open:hover{background:#e6efff;color:#004daa}:host button.account-open span{display:none}:host button.account-open.connected:after{content:"";width:7px;height:7px;border-radius:50%;position:absolute;background:#087a55;transform:translate(10px,9px);border:1px solid white}', Bi = document.getElementById("teyvat-account");
if (Bi && !Bi.shadowRoot) {
  const t = Bi.attachShadow({ mode: "open" }), e = document.createElement("style");
  e.textContent = [db, ...rl.styles || []].join(`
`);
  const n = document.createElement("div");
  t.append(e, n);
  const r = document.createElement("div");
  r.id = "teyvat-account-layer";
  const s = document.createElement("div");
  r.attachShadow({ mode: "open" }).append(e.cloneNode(!0), s);
  for (const i of ["click", "keydown", "keyup", "pointerdown", "wheel"])
    r.addEventListener(i, (o) => o.stopPropagation());
  document.body.append(r), Tp(rl, {
    suggestion: "",
    navigation: !0,
    portal: s,
    otherApp: "./artifact-lab/"
  }).mount(n);
}
