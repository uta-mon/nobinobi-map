// @__NO_SIDE_EFFECTS__
function vo(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const n of t.split(",")) e[n] = 1;
  return (n) => n in e;
}
const le = {}, wn = [], Tt = () => {
}, sl = () => !1, Ys = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), Xs = (t) => t.startsWith("onUpdate:"), we = Object.assign, wo = (t, e) => {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}, Kf = Object.prototype.hasOwnProperty, ee = (t, e) => Kf.call(t, e), W = Array.isArray, cn = (t) => Zn(t) === "[object Map]", Wn = (t) => Zn(t) === "[object Set]", Ea = (t) => Zn(t) === "[object Date]", J = (t) => typeof t == "function", me = (t) => typeof t == "string", xt = (t) => typeof t == "symbol", ue = (t) => t !== null && typeof t == "object", il = (t) => (ue(t) || J(t)) && J(t.then) && J(t.catch), ol = Object.prototype.toString, Zn = (t) => ol.call(t), qf = (t) => Zn(t).slice(8, -1), al = (t) => Zn(t) === "[object Object]", Io = (t) => me(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, fr = /* @__PURE__ */ vo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Jf = 1e4, Zs = (t) => {
  let e = /* @__PURE__ */ Object.create(null), n = 0;
  return ((r) => {
    const s = e[r];
    return s !== void 0 ? s : (++n > Jf && (e = /* @__PURE__ */ Object.create(null), n = 1), e[r] = t(r));
  });
}, Yf = /-\w/g, ot = /* @__PURE__ */ Zs((t) => t.replace(Yf, (e) => e.slice(1).toUpperCase())), Xf = /\B([A-Z])/g, Vn = /* @__PURE__ */ Zs(
  (t) => t.replace(Xf, "-$1").toLowerCase()
), cl = /* @__PURE__ */ Zs((t) => t.charAt(0).toUpperCase() + t.slice(1)), mi = /* @__PURE__ */ Zs((t) => t ? `on${cl(t)}` : ""), Et = (t, e) => !Object.is(t, e), as = (t, ...e) => {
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
  if (W(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
      const r = t[n], s = me(r) ? th(r) : To(r);
      if (s)
        for (const i in s)
          e[i] = s[i];
    }
    return e;
  } else if (me(t) || ue(t))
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
  if (me(t))
    e = t;
  else if (W(t))
    for (let n = 0; n < t.length; n++) {
      const r = ei(t[n]);
      r && (e += r + " ");
    }
  else if (ue(t))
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
    r = Qn(t[s], e[s], n);
  return r;
}
function Sa(t, e, n) {
  if (t.size !== e.size) return !1;
  const r = Array.from(e), s = new Uint8Array(r.length);
  for (const i of t) {
    let o = -1;
    for (let a = 0; a < r.length; a++)
      if (!s[a] && Qn(i, r[a], n)) {
        o = a;
        break;
      }
    if (o < 0) return !1;
    s[o] = 1;
  }
  return !0;
}
function ih(t, e, n) {
  let r = cn(t), s = cn(e);
  if (r || s || (r = Wn(t), s = Wn(e), r || s))
    return r && s ? Sa(t, e, n) : !1;
  const i = Object.keys(t).length, o = Object.keys(e).length;
  if (i !== o)
    return !1;
  for (const a in t) {
    const c = ee(t, a), l = ee(e, a);
    if (c && !l || !c && l || !Qn(t[a], e[a], n))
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
function Qn(t, e, n) {
  if (t === e) return !0;
  let r = Ea(t), s = Ea(e);
  return r || s ? r && s ? t.getTime() === e.getTime() : !1 : (r = xt(t), s = xt(e), r || s ? t === e : (r = W(t), s = W(e), r || s ? r && s ? Aa(t, e, n, sh) : !1 : (r = ue(t), s = ue(e), r || s ? !r || !s ? !1 : Aa(t, e, n, ih) : String(t) === String(e))));
}
function fl(t, e) {
  return t.findIndex((n) => Qn(n, e));
}
function xa(t) {
  return Object.getPrototypeOf(t) === null && t[Symbol.toPrimitive] == null && typeof t.toString != "function" && typeof t.valueOf != "function" ? Zn(t) : String(t);
}
const hl = (t) => !!(t && t.__v_isRef === !0), de = (t) => me(t) ? t : t == null ? "" : W(t) || ue(t) && (t.toString === ol || !J(t.toString)) ? hl(t) ? de(t.value) : JSON.stringify(t, dl, 2) : String(t), dl = (t, e) => hl(e) ? dl(t, e.value) : cn(e) ? {
  [`Map(${e.size})`]: [...e.entries()].reduce(
    (n, [r, s], i) => (n[yi(r, i) + " =>"] = s, n),
    {}
  )
} : Wn(e) ? {
  [`Set(${e.size})`]: [...e.values()].map((n) => yi(n))
} : xt(e) ? yi(e) : ue(e) && !W(e) && !al(e) ? String(e) : e, yi = (t, e = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    xt(t) ? `Symbol(${(n = t.description) != null ? n : e})` : t
  );
};
let be;
class pl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e = !1) {
    this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && be && (be.active ? (this.parent = be, this.index = (be.scopes || (be.scopes = [])).push(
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
      const n = be;
      try {
        return be = this, e();
      } finally {
        be = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = be, be = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (be === this)
        be = this.prevScope;
      else {
        let e = be;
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
  return be;
}
function oh(t, e = !1) {
  be && (be.active ? be.cleanups.push(t) : t());
}
let he;
const _i = /* @__PURE__ */ new WeakSet();
class ml {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, be && (be.active ? be.effects.push(this) : this.flags &= -2);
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
    const e = he, n = at;
    he = this, at = !0;
    try {
      return this.fn();
    } finally {
      vl(this), he = e, at = n, this.flags &= -3;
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
    Bi(this) && this.run();
  }
  get dirty() {
    return Bi(this);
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
function Bi(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (wl(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function wl(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === Ir) || (t.globalVersion = Ir, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !Bi(t))))
    return;
  t.flags |= 2;
  const e = t.dep, n = he, r = at;
  he = t, at = !0;
  try {
    bl(t);
    const s = t.fn(t._value);
    (e.version === 0 || Et(s, t._value)) && (t.flags |= 128, t._value = s, e.version++);
  } catch (s) {
    throw e.version++, s;
  } finally {
    he = n, at = r, vl(t), t.flags &= -3;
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
let at = !0;
const Il = [];
function Nt() {
  Il.push(at), at = !1;
}
function Ct() {
  const t = Il.pop();
  at = t === void 0 ? !0 : t;
}
function Na(t) {
  const { cleanup: e } = t;
  if (t.cleanup = void 0, e) {
    const n = he;
    he = void 0;
    try {
      e();
    } finally {
      he = n;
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
    if (!he || !at || he === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== he)
      n = this.activeLink = new ch(he, this), he.deps ? (n.prevDep = he.depsTail, he.depsTail.nextDep = n, he.depsTail = n) : he.deps = he.depsTail = n, El(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = he.depsTail, n.nextDep = void 0, he.depsTail.nextDep = n, he.depsTail = n, he.deps === n && (he.deps = r);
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
const zi = /* @__PURE__ */ new WeakMap(), Tn = /* @__PURE__ */ Symbol(
  ""
), Wi = /* @__PURE__ */ Symbol(
  ""
), Gn = /* @__PURE__ */ Symbol(
  ""
);
function Re(t, e, n) {
  if (at && he) {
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
    const c = W(t), l = c && Io(n);
    if (c && n === "length") {
      const f = Number(r);
      o.forEach((m, E) => {
        (E === "length" || E === Gn || !xt(E) && E >= f) && a(m);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), l && a(o.get(Gn)), e) {
        case "add":
          c ? l && a(o.get("length")) : (a(o.get(Tn)), cn(t) && a(o.get(Wi)));
          break;
        case "delete":
          c || (a(o.get(Tn)), cn(t) && a(o.get(Wi)));
          break;
        case "set":
          cn(t) && a(o.get(Tn));
          break;
      }
  }
  Ao();
}
function Mn(t) {
  const e = /* @__PURE__ */ ne(t);
  return e === t || (Re(e, "iterate", Gn), /* @__PURE__ */ Qe(t)) ? e : /* @__PURE__ */ Rt(t) ? /* @__PURE__ */ ln(t) ? e.map((n) => Nn(lt(n))) : e.map(Nn) : e.map(lt);
}
function Co(t) {
  return Re(t = /* @__PURE__ */ ne(t), "iterate", Gn), t;
}
const lh = (t) => Nn(lt(t));
function Lt(t) {
  return /* @__PURE__ */ Rt(t) ? /* @__PURE__ */ ln(t) ? lh : Nn : lt;
}
const uh = {
  __proto__: null,
  [Symbol.iterator]() {
    return bi(this, Symbol.iterator, Lt(this));
  },
  concat(...t) {
    return Mn(this).concat(
      ...t.map((e) => W(e) ? Mn(e) : e)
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
    return Mn(this).join(t);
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
    return Ra(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return Ra(this, "reduceRight", t, e);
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
    return Mn(this).toReversed();
  },
  toSorted(t) {
    return Mn(this).toSorted(t);
  },
  toSpliced(...t) {
    return Mn(this).toSpliced(...t);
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
  if (r !== t && !/* @__PURE__ */ Qe(t)) {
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
  const o = Co(t), a = o !== t && !/* @__PURE__ */ Qe(t), c = o[e];
  if (c !== Tl[e]) {
    const m = c.apply(t, i);
    return a ? lt(m) : m;
  }
  let l = n;
  if (o !== t)
    if (a) {
      const m = Lt(t);
      l = function(E, C) {
        return n.call(this, m(E), C, t);
      };
    } else n.length > 2 && (l = function(m, E) {
      return n.call(this, m, E, t);
    });
  const f = c.call(o, l, r);
  return a && s ? s(f) : f;
}
function Ra(t, e, n, r) {
  const s = Co(t), i = s !== t && !/* @__PURE__ */ Qe(t);
  let o = n, a = !1;
  if (s !== t)
    if (i) {
      const l = Lt(t);
      a = r.length === 0, o = function(f, m, E) {
        return a && (a = !1, f = l(f)), n.call(this, f, l(m), E, t);
      };
    } else n.length > 3 && (o = function(l, f, m) {
      return n.call(this, l, f, m, t);
    });
  const c = s[e](o, ...r);
  return a ? Lt(t)(c) : c;
}
function vi(t, e, n) {
  const r = /* @__PURE__ */ ne(t);
  Re(r, "iterate", Gn);
  const s = r[e](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Do(n[0]) ? (n[0] = /* @__PURE__ */ ne(n[0]), r[e](...n)) : s;
}
function ir(t, e, n = []) {
  Nt(), So();
  const r = (/* @__PURE__ */ ne(t))[e].apply(t, n);
  return Ao(), Ct(), r;
}
const fh = /* @__PURE__ */ vo("__proto__,__v_isRef,__isVue"), Sl = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(xt)
);
function hh(t) {
  xt(t) || (t = String(t));
  const e = /* @__PURE__ */ ne(this);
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
      return r === (s ? i ? Ih : Rl : i ? Cl : Nl).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(r) ? e : void 0;
    const o = W(e);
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
      /* @__PURE__ */ ke(e) ? e : r
    );
    if ((xt(n) ? Sl.has(n) : fh(n)) || (s || Re(e, "get", n), i))
      return a;
    if (/* @__PURE__ */ ke(a)) {
      const c = o && Io(n) ? a : a.value;
      return s && ue(c) ? /* @__PURE__ */ Ki(c) : c;
    }
    return ue(a) ? s ? /* @__PURE__ */ Ki(a) : /* @__PURE__ */ Po(a) : a;
  }
}
class xl extends Al {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, n, r, s) {
    let i = e[n];
    const o = W(e) && Io(n);
    if (!this._isShallow) {
      const l = /* @__PURE__ */ Rt(i);
      if (!/* @__PURE__ */ Qe(r) && !/* @__PURE__ */ Rt(r) && (i = /* @__PURE__ */ ne(i), r = /* @__PURE__ */ ne(r)), !o && /* @__PURE__ */ ke(i) && !/* @__PURE__ */ ke(r))
        return l || (i.value = r), !0;
    }
    const a = o ? Number(n) < e.length : ee(e, n), c = Reflect.set(
      e,
      n,
      r,
      /* @__PURE__ */ ke(e) ? e : s
    );
    return e === /* @__PURE__ */ ne(s) && c && (a ? Et(r, i) && $t(e, "set", n, r) : $t(e, "add", n, r)), c;
  }
  deleteProperty(e, n) {
    const r = ee(e, n);
    e[n];
    const s = Reflect.deleteProperty(e, n);
    return s && r && $t(e, "delete", n, void 0), s;
  }
  has(e, n) {
    const r = Reflect.has(e, n);
    return (!xt(n) || !Sl.has(n)) && Re(e, "has", n), r;
  }
  ownKeys(e) {
    return Re(
      e,
      "iterate",
      W(e) ? "length" : Tn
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
const Gi = (t) => t, Jr = (t) => Reflect.getPrototypeOf(t);
function yh(t, e, n) {
  return function(...r) {
    const s = this.__v_raw, i = /* @__PURE__ */ ne(s), o = cn(i), a = t === "entries" || t === Symbol.iterator && o, c = t === "keys" && o, l = s[t](...r), f = n ? Gi : e ? Nn : lt;
    return !e && Re(
      i,
      "iterate",
      c ? Wi : Tn
    ), we(
      // inheriting all iterator properties
      Object.create(l),
      {
        // iterator protocol
        next() {
          const { value: m, done: E } = l.next();
          return E ? { value: m, done: E } : {
            value: a ? [f(m[0]), f(m[1])] : f(m),
            done: E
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
      const i = this.__v_raw, o = /* @__PURE__ */ ne(i), a = /* @__PURE__ */ ne(s);
      t || (Et(s, a) && Re(o, "get", s), Re(o, "get", a));
      const { has: c } = Jr(o), l = e ? Gi : t ? Nn : lt;
      if (c.call(o, s))
        return l(i.get(s));
      if (c.call(o, a))
        return l(i.get(a));
      i !== o && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !t && Re(/* @__PURE__ */ ne(s), "iterate", Tn), s.size;
    },
    has(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ ne(i), a = /* @__PURE__ */ ne(s);
      return t || (Et(s, a) && Re(o, "has", s), Re(o, "has", a)), s === a ? i.has(s) : i.has(s) || i.has(a);
    },
    forEach(s, i) {
      const o = this, a = o.__v_raw, c = /* @__PURE__ */ ne(a), l = e ? Gi : t ? Nn : lt;
      return !t && Re(c, "iterate", Tn), a.forEach((f, m) => s.call(i, l(f), l(m), o));
    }
  };
  return we(
    n,
    t ? {
      add: Yr("add"),
      set: Yr("set"),
      delete: Yr("delete"),
      clear: Yr("clear")
    } : {
      add(s) {
        const i = /* @__PURE__ */ ne(this), o = Jr(i), a = /* @__PURE__ */ ne(s), c = !e && !/* @__PURE__ */ Qe(s) && !/* @__PURE__ */ Rt(s) ? a : s;
        return o.has.call(i, c) || Et(s, c) && o.has.call(i, s) || Et(a, c) && o.has.call(i, a) || (i.add(c), $t(i, "add", c, c)), this;
      },
      set(s, i) {
        !e && !/* @__PURE__ */ Qe(i) && !/* @__PURE__ */ Rt(i) && (i = /* @__PURE__ */ ne(i));
        const o = /* @__PURE__ */ ne(this), { has: a, get: c } = Jr(o);
        let l = a.call(o, s);
        l || (s = /* @__PURE__ */ ne(s), l = a.call(o, s));
        const f = c.call(o, s);
        return o.set(s, i), l ? Et(i, f) && $t(o, "set", s, i) : $t(o, "add", s, i), this;
      },
      delete(s) {
        const i = /* @__PURE__ */ ne(this), { has: o, get: a } = Jr(i);
        let c = o.call(i, s);
        c || (s = /* @__PURE__ */ ne(s), c = o.call(i, s)), a && a.call(i, s);
        const l = i.delete(s);
        return c && $t(i, "delete", s, void 0), l;
      },
      clear() {
        const s = /* @__PURE__ */ ne(this), i = s.size !== 0, o = s.clear();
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
function Ro(t, e) {
  const n = _h(t, e);
  return (r, s, i) => s === "__v_isReactive" ? !t : s === "__v_isReadonly" ? t : s === "__v_isShallow" ? e : s === "__v_raw" ? r : Reflect.get(
    ee(n, s) && s in r ? n : r,
    s,
    i
  );
}
const bh = {
  get: /* @__PURE__ */ Ro(!1, !1)
}, vh = {
  get: /* @__PURE__ */ Ro(!1, !0)
}, wh = {
  get: /* @__PURE__ */ Ro(!0, !1)
};
const Nl = /* @__PURE__ */ new WeakMap(), Cl = /* @__PURE__ */ new WeakMap(), Rl = /* @__PURE__ */ new WeakMap(), Ih = /* @__PURE__ */ new WeakMap();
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
  return /* @__PURE__ */ Rt(t) ? t : ko(
    t,
    !1,
    ph,
    bh,
    Nl
  );
}
// @__NO_SIDE_EFFECTS__
function Th(t) {
  return ko(
    t,
    !1,
    mh,
    vh,
    Cl
  );
}
// @__NO_SIDE_EFFECTS__
function Ki(t) {
  return ko(
    t,
    !0,
    gh,
    wh,
    Rl
  );
}
function ko(t, e, n, r, s) {
  if (!ue(t) || t.__v_raw && !(e && t.__v_isReactive) || t.__v_skip || !Object.isExtensible(t))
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
function ln(t) {
  return /* @__PURE__ */ Rt(t) ? /* @__PURE__ */ ln(t.__v_raw) : !!(t && t.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Rt(t) {
  return !!(t && t.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Qe(t) {
  return !!(t && t.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Do(t) {
  return t ? !!t.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ne(t) {
  const e = t && t.__v_raw;
  return e ? /* @__PURE__ */ ne(e) : t;
}
function Sh(t) {
  return !ee(t, "__v_skip") && Object.isExtensible(t) && ll(t, "__v_skip", !0), t;
}
const lt = (t) => ue(t) ? /* @__PURE__ */ Po(t) : t, Nn = (t) => ue(t) ? /* @__PURE__ */ Ki(t) : t;
// @__NO_SIDE_EFFECTS__
function ke(t) {
  return t ? t.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function He(t) {
  return Ah(t, !1);
}
function Ah(t, e) {
  return /* @__PURE__ */ ke(t) ? t : new xh(t, e);
}
class xh {
  constructor(e, n) {
    this.dep = new No(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? e : /* @__PURE__ */ ne(e), this._value = n ? e : lt(e), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(e) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ Qe(e) || /* @__PURE__ */ Rt(e);
    e = r ? e : /* @__PURE__ */ ne(e), Et(e, n) && (this._rawValue = e, this._value = r ? e : lt(e), this.dep.trigger());
  }
}
function cs(t) {
  return /* @__PURE__ */ ke(t) ? t.value : t;
}
const Nh = {
  get: (t, e, n) => e === "__v_raw" ? t : cs(Reflect.get(t, e, n)),
  set: (t, e, n, r) => {
    const s = t[e];
    return /* @__PURE__ */ ke(s) && !/* @__PURE__ */ ke(n) ? (s.value = n, !0) : Reflect.set(t, e, n, r);
  }
};
function Pl(t) {
  return /* @__PURE__ */ ln(t) ? t : new Proxy(t, Nh);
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
    he !== this)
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
function Rh(t, e, n = !1) {
  let r, s;
  return J(t) ? r = t : (r = t.get, s = t.set), new Ch(r, s, n);
}
const Xr = {}, Es = /* @__PURE__ */ new WeakMap();
let yn;
function Ph(t, e = !1, n = yn) {
  if (n) {
    let r = Es.get(n);
    r || Es.set(n, r = []), r.push(t);
  }
}
function kh(t, e, n = le) {
  const { immediate: r, deep: s, once: i, scheduler: o, augmentJob: a, call: c, onStop: l } = n, f = (z) => s ? z : /* @__PURE__ */ Qe(z) || s === !1 || s === 0 ? bt(z, 1) : bt(z);
  let m, E, C, I, A = !1, D = !1;
  if (/* @__PURE__ */ ke(t) ? (E = () => t.value, A = /* @__PURE__ */ Qe(t)) : /* @__PURE__ */ ln(t) ? (E = () => f(t), A = !0) : W(t) ? (D = !0, A = t.some((z) => /* @__PURE__ */ ln(z) || /* @__PURE__ */ Qe(z)), E = () => t.map((z) => {
    if (/* @__PURE__ */ ke(z))
      return z.value;
    if (/* @__PURE__ */ ln(z))
      return f(z);
    if (J(z))
      return c ? c(z, 2) : z();
  })) : J(t) ? e ? E = c ? () => c(t, 2) : t : E = () => {
    if (C) {
      Nt();
      try {
        C();
      } finally {
        Ct();
      }
    }
    const z = yn;
    yn = m;
    try {
      return c ? c(t, 3, [I]) : t(I);
    } finally {
      yn = z;
    }
  } : E = Tt, e && s) {
    const z = E, p = s === !0 ? 1 / 0 : s;
    E = () => bt(z(), D ? p + 1 : p);
  }
  const L = gl(), M = () => {
    m.stop(), L && L.active && wo(L.effects, m);
  };
  let q = !1;
  if (i && e) {
    const z = e;
    e = (...p) => {
      q = !0;
      try {
        return z(...p);
      } finally {
        M();
      }
    };
  }
  let Y = D ? new Array(t.length).fill(Xr) : Xr;
  const te = (z) => {
    if (!(q || !(m.flags & 1) || !m.dirty && !z))
      if (e) {
        const p = m.run();
        if (z || s || A || (D ? p.some((u, d) => Et(u, Y[d])) : Et(p, Y))) {
          const u = yn;
          Nt();
          try {
            C && C(), yn = m;
            const d = [
              p,
              // pass undefined as the old value when it's changed for the first time
              Y === Xr ? void 0 : D && Y[0] === Xr ? [] : Y,
              I
            ];
            Y = p, c ? c(e, 3, d) : (
              // @ts-expect-error
              e(...d)
            );
          } finally {
            yn = u, Ct();
          }
        }
      } else
        m.run();
  };
  return a && a(te), m = new ml(E), m.scheduler = o ? () => o(te, !1) : te, I = (z) => Ph(z, !1, m), C = m.onStop = () => {
    const z = Es.get(m);
    if (z) {
      if (c)
        c(z, 4);
      else
        for (const p of z) p();
      Es.delete(m);
    }
  }, l && (m.onStop = () => {
    C(), l();
  }), e ? r ? te(!0) : Y = m.run() : o ? o(te.bind(null, !0), !0) : m.run(), M.pause = m.pause.bind(m), M.resume = m.resume.bind(m), M.stop = M, M;
}
function bt(t, e = 1 / 0, n) {
  if (e <= 0 || !ue(t) || t.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(t) || 0) >= e))
    return t;
  if (n.set(t, e), e--, /* @__PURE__ */ ke(t))
    bt(t.value, e, n);
  else if (W(t))
    if (/* @__PURE__ */ ln(t) && !/* @__PURE__ */ Rt(t) && !/* @__PURE__ */ Qe(t)) {
      const r = /* @__PURE__ */ ne(t);
      Re(r, "iterate", Gn);
      for (let s = 0; s < r.length; s++) {
        const i = r[s];
        bt(/* @__PURE__ */ ke(i) ? i : lt(i), e, n);
      }
    } else
      for (let r = 0; r < t.length; r++)
        bt(t[r], e, n);
  else if (Wn(t) || cn(t))
    t.forEach((r) => {
      bt(r, e, n);
    });
  else if (al(t)) {
    for (const s in t)
      bt(t[s], e, n);
    const r = /* @__PURE__ */ ne(t);
    for (const s of Object.getOwnPropertySymbols(r))
      Object.prototype.propertyIsEnumerable.call(r, s) && bt(t[s], e, n);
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
function ut(t, e, n, r) {
  if (J(t)) {
    const s = Fr(t, e, n, r);
    return s && il(s) && s.catch((i) => {
      ti(i, e, n, void 0, !0);
    }), s;
  }
  if (W(t)) {
    const s = [];
    for (let i = 0; i < t.length; i++)
      s.push(ut(t[i], e, n, r));
    return s;
  }
}
function ti(t, e, n, r = !0, s = !1) {
  const i = e ? e.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: a } = e && e.appContext.config || le;
  if (e) {
    let c = e.parent;
    const l = e.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; c; ) {
      const m = c.ec;
      if (m && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || c.scope.active)) {
        for (let E = 0; E < m.length; E++)
          if (m[E](t, l, f) === !1)
            return;
      }
      c = c.parent;
    }
    if (o) {
      Nt(), Fr(o, null, 10, [
        t,
        l,
        f
      ]), Ct();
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
const Ve = [];
let st = -1;
const vt = [];
let en = null, Ln = 0;
const kl = /* @__PURE__ */ Promise.resolve();
let Ts = null;
function Oh(t) {
  const e = Ts || kl;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function Vh(t) {
  let e = st + 1, n = Ve.length;
  for (; e < n; ) {
    const r = e + n >>> 1, s = Ve[r], i = Er(s);
    i < t || i === t && s.flags & 2 ? e = r + 1 : n = r;
  }
  return e;
}
function Oo(t) {
  if (!(t.flags & 1)) {
    const e = Er(t), n = Ve[Ve.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= Er(n) ? Ve.push(t) : Ve.splice(Vh(e), 0, t), t.flags |= 1, Dl();
  }
}
function Dl() {
  Ts || (Ts = kl.then(Ml));
}
function Mh(t) {
  if (!W(t))
    en && t.id === -1 ? en.splice(Ln + 1, 0, t) : t.flags & 1 || (vt.push(t), t.flags |= 1);
  else
    for (let e = 0; e < t.length; e++)
      vt.push(t[e]);
  Dl();
}
function Ol(t, e, n, r = st + 1) {
  for (; r < Ve.length; r++) {
    const s = Ve[r];
    if (s && s.flags & 2) {
      if (t && s.id !== t.uid || e !== void 0 && !(s.id >= e))
        continue;
      Ve.splice(r, 1), r = t ? r - 1 : st, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Vl(t, e, n = 0) {
  if (vt.length) {
    let r = vt, s = 0;
    if (e) {
      r = [];
      for (let o = 0; o < vt.length; o++) {
        const a = vt[o];
        (a.i !== void 0 ? !a.i || a.i.uid < n : e.has(a)) ? vt[s++] = a : r.push(a);
      }
    }
    const i = [...new Set(r)].sort((o, a) => Er(o) - Er(a));
    if (vt.length = s, en) {
      for (let o = 0; o < i.length; o++)
        en.push(i[o]);
      return;
    }
    for (en = i, Ln = 0; Ln < en.length; Ln++) {
      const o = en[Ln];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    en = null, Ln = 0;
  }
}
let wi = !1;
function Uh(t, e) {
  if (wi) {
    t();
    return;
  }
  const n = e === void 0 ? void 0 : new Set(vt);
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
    for (st = 0; st < Ve.length; st++) {
      const e = Ve[st];
      e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Fr(
        e,
        e.i,
        e.i ? 15 : 14
      ), e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; st < Ve.length; st++) {
      const e = Ve[st];
      e && (e.flags &= -2);
    }
    st = -1, Ve.length = 0, Vl(), Ts = null, (Ve.length || vt.length) && Ml();
  }
}
let Ze = null, Ul = null;
function Ss(t) {
  const e = Ze;
  return Ze = t, Ul = t && t.type.__scopeId || null, e;
}
function Lh(t, e = Ze, n) {
  if (!e || t._n)
    return t;
  const r = (...s) => {
    r._d && za(-1);
    const i = Ss(e), o = Sn.length;
    let a;
    try {
      a = t(...s);
    } finally {
      for (let c = Sn.length; c > o; c--) cu();
      Ss(i), r._d && za(1);
    }
    return a;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Pa(t, e) {
  if (Ze === null)
    return t;
  const n = ii(Ze), r = t.dirs || (t.dirs = []);
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    let o = i[0];
    const a = i[1], c = i[2], l = i[3] === void 0 ? le : i[3];
    o && (J(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && bt(a), r.push({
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
function gn(t, e, n, r) {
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
    o ? c.oldValue = o[a].value : r === "mounted" && c.oldValue !== void 0 && (c = we({}, c, { oldValue: void 0 }));
    let l = c.dir[r];
    l && (Nt(), ut(l, n, 8, [
      t.el,
      c,
      s,
      e
    ]), Ct());
  }
}
function Fh(t, e) {
  if (Me) {
    let n = Me.provides;
    const r = Me.parent && Me.parent.provides;
    r === n && (n = Me.provides = Object.create(r)), n[t] = e;
  }
}
function ls(t, e, n = !1) {
  const r = $d();
  if (r || Hn) {
    let s = Hn ? Hn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && t in s)
      return s[t];
    if (arguments.length > 1)
      return n && J(e) ? e.call(r && r.proxy) : e;
  }
}
const $h = /* @__PURE__ */ Symbol.for("v-scx"), jh = () => ls($h);
function Ii(t, e, n) {
  return Ll(t, e, n);
}
function Ll(t, e, n = le) {
  const { immediate: r, deep: s, flush: i, once: o } = n, a = we({}, n), c = e && r || !e && i !== "post";
  let l;
  if (xr) {
    if (i === "sync") {
      const I = jh();
      l = I.__watcherHandles || (I.__watcherHandles = []);
    } else if (!c) {
      const I = () => {
      };
      return I.stop = Tt, I.resume = Tt, I.pause = Tt, I;
    }
  }
  let f = Me, m;
  if (f && gl() !== f.scope)
    if (f.scope.active) {
      const I = f.scope.run(() => new pl());
      I.run(
        () => oh(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, m && (m.i = null);
            })
          )
        )
      ), a.onStop = () => I.stop();
    } else
      f = null;
  a.call = (I, A, D) => ut(I, f, A, D);
  let E = !1;
  i === "post" ? a.scheduler = (I) => {
    I.i = f, De(I, f && f.suspense);
  } : i !== "sync" && (E = !0, a.scheduler = (I, A) => {
    A ? I() : Oo(I);
  }), a.augmentJob = (I) => {
    m = I, e && (I.flags |= 4), E && (I.flags |= 2, f && (I.id = f.uid, I.i = f));
  };
  const C = kh(t, e, a);
  return xr && (l ? l.push(C) : c && C()), C;
}
function Hh(t, e, n) {
  const r = this.proxy, s = me(t) ? t.includes(".") ? Fl(r, t) : () => r[t] : t.bind(r, r);
  let i;
  J(e) ? i = e : (i = e.handler, n = e);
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
const Qt = /* @__PURE__ */ new WeakMap(), $l = /* @__PURE__ */ Symbol("_vte"), ni = (t) => t.__isTeleport, bn = (t) => t && (t.disabled || t.disabled === ""), Bh = (t) => t && (t.defer || t.defer === ""), ka = (t) => typeof SVGElement < "u" && t instanceof SVGElement, Da = (t) => typeof MathMLElement == "function" && t instanceof MathMLElement, qi = (t, e) => {
  const n = t && t.to;
  return me(n) ? e ? e(n) : null : n;
}, zh = {
  name: "Teleport",
  __isTeleport: !0,
  process(t, e, n, r, s, i, o, a, c, l) {
    const {
      mc: f,
      pc: m,
      pbc: E,
      o: { insert: C, querySelector: I, createText: A, createComment: D, parentNode: L }
    } = l, M = bn(e.props);
    let { dynamicChildren: q } = e;
    const Y = (p, u, d) => {
      p.shapeFlag & 16 && f(
        p.children,
        u,
        d,
        s,
        i,
        o,
        a,
        c
      );
    }, te = (p = e) => {
      const u = bn(p.props), d = p.target = qi(p.props, I), b = Ji(d, p, A, C);
      d && (o !== "svg" && ka(d) ? o = "svg" : o !== "mathml" && Da(d) && (o = "mathml"), s && s.isCE && (s.ce._teleportTargets || (s.ce._teleportTargets = /* @__PURE__ */ new Set())).add(d), u || (Y(p, d, b), ar(p, !1)));
    }, z = (p) => {
      const u = () => {
        if (Qt.get(p) === u) {
          if (Qt.delete(p), bn(p.props)) {
            const d = L(p.el) || n;
            Y(p, d, p.anchor), ar(p, !0);
          }
          te(p);
        }
      };
      Qt.set(p, u), De(u, i);
    };
    if (t == null) {
      const p = e.el = A(""), u = e.anchor = A("");
      if (C(p, n, r), C(u, n, r), Bh(e.props) || i && i.pendingBranch) {
        z(e);
        return;
      }
      M && (Y(e, n, u), ar(e, !0)), te();
    } else {
      e.el = t.el;
      const p = e.anchor = t.anchor, u = Qt.get(t);
      if (u) {
        u.flags |= 8, Qt.delete(t), z(e);
        return;
      }
      e.targetStart = t.targetStart;
      const d = e.target = t.target, b = e.targetAnchor = t.targetAnchor, y = bn(t.props), v = y ? n : d, g = y ? p : b;
      if (o === "svg" || ka(d) ? o = "svg" : (o === "mathml" || Da(d)) && (o = "mathml"), q ? (E(
        t.dynamicChildren,
        q,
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
      ), M)
        y ? e.props && t.props && e.props.to !== t.props.to && (e.props.to = t.props.to) : Zr(
          e,
          n,
          p,
          l,
          1
        );
      else if ((e.props && e.props.to) !== (t.props && t.props.to)) {
        const Ie = qi(e.props, I);
        Ie && (e.target = Ie, Zr(
          e,
          Ie,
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
      targetAnchor: f,
      target: m,
      props: E
    } = t, C = bn(E), I = i || !C, A = Qt.get(t);
    if (A && (A.flags |= 8, Qt.delete(t)), m && (s(l), s(f)), i && s(c), !A && (C || m) && o & 16)
      for (let D = 0; D < a.length; D++) {
        const L = a[D];
        r(
          L,
          e,
          n,
          I,
          !!L.dynamicChildren
        );
      }
  },
  move: Zr,
  hydrate: Wh
};
function Zr(t, e, n, { o: { insert: r }, m: s }, i = 2) {
  i === 0 && (t.targetStart && r(t.targetStart, e, n), r(t.targetAnchor, e, n), n = t.targetAnchor);
  const { el: o, anchor: a, shapeFlag: c, children: l, props: f } = t, m = i === 2;
  if (m && r(o, e, n), !Qt.has(t) && (!m || bn(f)) && c & 16)
    for (let E = 0; E < l.length; E++)
      s(
        l[E],
        e,
        n,
        2
      );
  m && r(a, e, n);
}
function Wh(t, e, n, r, s, i, {
  o: { nextSibling: o, parentNode: a, querySelector: c, insert: l, createText: f }
}, m) {
  function E(D, L) {
    let M = L;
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
  function C(D, L) {
    L.anchor = m(
      o(D),
      L,
      a(D),
      n,
      r,
      s,
      i
    );
  }
  const I = e.target = qi(
    e.props,
    c
  ), A = bn(e.props);
  if (I) {
    const D = I._lpa || I.firstChild;
    if (e.shapeFlag & 16)
      if (A)
        E(I, D), C(t, e), e.targetAnchor || Ji(
          I,
          e,
          f,
          l,
          // if target is the same as the main view, insert anchors before current node
          // to avoid hydrating mismatch
          a(t) === I ? t : null
        );
      else {
        e.anchor = o(t), E(I, D);
        const L = !!e.targetAnchor;
        L || Ji(I, e, f, l), m(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          L ? D && o(D) : null,
          e,
          I,
          n,
          r,
          s,
          i,
          e.targetAnchor
        );
      }
    ar(e, A);
  } else A && e.shapeFlag & 16 && (C(t, e), e.targetStart = t, e.targetAnchor = o(t));
  return e.anchor && o(e.anchor);
}
const Gh = zh;
function ar(t, e) {
  const n = t.ctx;
  n && n.ut && (e ? n.ut(t.el, t.anchor) : n.ut(t.targetStart, t.targetAnchor));
}
function Ji(t, e, n, r, s = null) {
  const i = e.targetStart = n(""), o = e.targetAnchor = n("");
  return i[$l] = o, t && (r(i, t, s), r(o, t, s)), o;
}
const Ei = /* @__PURE__ */ Symbol("_leaveCb");
function Kh(t) {
  let e = t[0];
  if (t.length > 1) {
    for (const n of t)
      if (n.type !== ft) {
        e = n;
        break;
      }
  }
  return e;
}
function jl(t) {
  if (!Vo(t))
    return ni(t.type) && t.children ? Kh(t.children) : t;
  if (t.component)
    return t.component.subTree;
  const { shapeFlag: e, children: n } = t;
  if (n) {
    if (e & 16)
      return n[0];
    if (e & 32 && J(n.default))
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
  } else if (t.transition = e, t.type === Se && W(t.children)) {
    const n = Yl(t.children, !1);
    n && pr(n, e);
  }
}
function Yi(t) {
  if (t.component)
    return Yi(t.component.subTree);
  if (t.type === Se) {
    const e = W(t.children) && Yl(t.children, !1);
    return e ? Yi(e) : void 0;
  }
  if (t.type !== ft)
    return t;
}
// @__NO_SIDE_EFFECTS__
function qh(t, e) {
  return J(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    we({ name: t.name }, e, { setup: t })
  ) : t;
}
function Hl(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
function Oa(t, e) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(t, e)) && !n.configurable);
}
const As = /* @__PURE__ */ new WeakMap();
function gr(t, e, n, r, s = !1) {
  if (W(t)) {
    t.forEach(
      (A, D) => gr(
        A,
        e && (W(e) ? e[D] : e),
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
  const i = r.shapeFlag & 4 ? ii(r.component) : r.el, o = s ? null : i, { i: a, r: c } = t, l = e && e.r, f = a.refs === le ? a.refs = {} : a.refs, m = a.setupState, E = /* @__PURE__ */ ne(m), C = m === le ? sl : (A) => Oa(f, A) ? !1 : ee(E, A), I = (A, D) => !(D && Oa(f, D));
  if (l != null && l !== c) {
    if (Va(e), me(l))
      f[l] = null, C(l) && (m[l] = null);
    else if (/* @__PURE__ */ ke(l)) {
      const A = e;
      I(l, A.k) && (l.value = null), A.k && (f[A.k] = null);
    }
  }
  if (J(c))
    Fr(c, a, 12, [o, f]);
  else {
    const A = me(c), D = /* @__PURE__ */ ke(c);
    if (A || D) {
      const L = () => {
        if (t.f) {
          const M = A ? C(c) ? m[c] : f[c] : I() || !t.k ? c.value : f[t.k];
          if (s)
            W(M) && wo(M, i);
          else if (W(M))
            M.includes(i) || M.push(i);
          else if (A)
            f[c] = [i], C(c) && (m[c] = f[c]);
          else {
            const q = [i];
            I(c, t.k) && (c.value = q), t.k && (f[t.k] = q);
          }
        } else A ? (f[c] = o, C(c) && (m[c] = o)) : D && (I(c, t.k) && (c.value = o), t.k && (f[t.k] = o));
      };
      if (o) {
        const M = () => {
          L(), As.delete(t);
        };
        M.id = -1, As.set(t, M), De(M, n);
      } else
        Va(t), L();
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
  Bl(t, "a", e);
}
function Yh(t, e) {
  Bl(t, "da", e);
}
function Bl(t, e, n = Me) {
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
function Tr(t, e, n = Me, r = !1) {
  if (n) {
    const s = n[t] || (n[t] = []), i = e.__weh || (e.__weh = (...o) => {
      Nt();
      const a = $r(n), c = ut(e, n, t, o);
      return a(), Ct(), c;
    });
    return r ? s.unshift(i) : s.push(i), i;
  }
}
const Jt = (t) => (e, n = Me) => {
  (!xr || t === "sp") && Tr(t, (...r) => e(...r), n);
}, Zh = Jt("bm"), zl = Jt("m"), Qh = Jt(
  "bu"
), ed = Jt("u"), Wl = Jt(
  "bum"
), td = Jt("um"), nd = Jt(
  "sp"
), rd = Jt("rtg"), sd = Jt("rtc");
function id(t, e = Me) {
  Tr("ec", t, e);
}
const od = /* @__PURE__ */ Symbol.for("v-ndc"), Xi = (t) => t ? du(t) ? ii(t) : Xi(t.parent) : null, yr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ we(/* @__PURE__ */ Object.create(null), {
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
    $options: (t) => Kl(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      Oo(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = Oh.bind(t.proxy)),
    $watch: (t) => Hh.bind(t)
  })
), Ti = (t, e) => t !== le && !t.__isScriptSetup && ee(t, e), ad = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: i, accessCache: o, type: a, appContext: c } = t;
    if (e[0] !== "$") {
      const E = o[e];
      if (E !== void 0)
        switch (E) {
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
        if (s !== le && ee(s, e))
          return o[e] = 2, s[e];
        if (ee(i, e))
          return o[e] = 3, i[e];
        if (n !== le && ee(n, e))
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
    if (n !== le && ee(n, e))
      return o[e] = 4, n[e];
    if (
      // global properties
      m = c.config.globalProperties, ee(m, e)
    )
      return m[e];
  },
  set({ _: t }, e, n) {
    const { data: r, setupState: s, ctx: i } = t;
    return Ti(s, e) ? (s[e] = n, !0) : r !== le && ee(r, e) ? (r[e] = n, !0) : ee(t.props, e) || e[0] === "$" && e.slice(1) in t ? !1 : (i[e] = n, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: n, ctx: r, appContext: s, props: i, type: o }
  }, a) {
    let c;
    return !!(n[a] || t !== le && a[0] !== "$" && ee(t, a) || Ti(e, a) || ee(i, a) || ee(r, a) || ee(yr, a) || ee(s.config.globalProperties, a) || (c = o.__cssModules) && c[a]);
  },
  defineProperty(t, e, n) {
    return n.get != null ? t._.accessCache[e] = 0 : ee(n, "value") && this.set(t, e, n.value, null), Reflect.defineProperty(t, e, n);
  }
};
function Ma(t) {
  return W(t) ? t.reduce(
    (e, n) => (e[n] = null, e),
    {}
  ) : t;
}
let Zi = !0;
function cd(t) {
  const e = Kl(t), n = t.proxy, r = t.ctx;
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
    mounted: E,
    beforeUpdate: C,
    updated: I,
    activated: A,
    deactivated: D,
    beforeDestroy: L,
    beforeUnmount: M,
    destroyed: q,
    unmounted: Y,
    render: te,
    renderTracked: z,
    renderTriggered: p,
    errorCaptured: u,
    serverPrefetch: d,
    // public API
    expose: b,
    inheritAttrs: y,
    // assets
    components: v,
    directives: g,
    filters: Ie
  } = e;
  if (l && ld(l, r, null), o)
    for (const fe in o) {
      const X = o[fe];
      J(X) && (r[fe] = X.bind(n));
    }
  if (s) {
    const fe = s.call(n, n);
    ue(fe) && (t.data = /* @__PURE__ */ Po(fe));
  }
  if (Zi = !0, i)
    for (const fe in i) {
      const X = i[fe], nt = J(X) ? X.bind(n, n) : J(X.get) ? X.get.bind(n, n) : Tt, Ot = !J(X) && J(X.set) ? X.set.bind(n) : Tt, dt = hs({
        get: nt,
        set: Ot
      });
      Object.defineProperty(r, fe, {
        enumerable: !0,
        configurable: !0,
        get: () => dt.value,
        set: (Fe) => dt.value = Fe
      });
    }
  if (a)
    for (const fe in a)
      Gl(a[fe], r, n, fe);
  if (c) {
    const fe = J(c) ? c.call(n) : c;
    Reflect.ownKeys(fe).forEach((X) => {
      Fh(X, fe[X]);
    });
  }
  f && Ua(f, t, "c");
  function ye(fe, X) {
    W(X) ? X.forEach((nt) => fe(nt.bind(n))) : X && fe(X.bind(n));
  }
  if (ye(Zh, m), ye(zl, E), ye(Qh, C), ye(ed, I), ye(Jh, A), ye(Yh, D), ye(id, u), ye(sd, z), ye(rd, p), ye(Wl, M), ye(td, Y), ye(nd, d), W(b))
    if (b.length) {
      const fe = t.exposed || (t.exposed = {});
      b.forEach((X) => {
        Object.defineProperty(fe, X, {
          get: () => n[X],
          set: (nt) => n[X] = nt,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  te && t.render === Tt && (t.render = te), y != null && (t.inheritAttrs = y), v && (t.components = v), g && (t.directives = g), d && Hl(t);
}
function ld(t, e, n = Tt) {
  W(t) && (t = Qi(t));
  for (const r in t) {
    const s = t[r];
    let i;
    ue(s) ? "default" in s ? i = ls(
      s.from || r,
      s.default,
      !0
    ) : i = ls(s.from || r) : i = ls(s), /* @__PURE__ */ ke(i) ? Object.defineProperty(e, r, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : e[r] = i;
  }
}
function Ua(t, e, n) {
  ut(
    W(t) ? t.map((r) => r.bind(e.proxy)) : t.bind(e.proxy),
    e,
    n
  );
}
function Gl(t, e, n, r) {
  let s = r.includes(".") ? Fl(n, r) : () => n[r];
  if (me(t)) {
    const i = e[t];
    J(i) && Ii(s, i);
  } else if (J(t))
    Ii(s, t.bind(n));
  else if (ue(t))
    if (W(t))
      t.forEach((i) => Gl(i, e, n, r));
    else {
      const i = J(t.handler) ? t.handler.bind(n) : e[t.handler];
      J(i) && Ii(s, i, t);
    }
}
function Kl(t) {
  const e = t.type, { mixins: n, extends: r } = e, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = t.appContext, a = i.get(e);
  let c;
  return a ? c = a : !s.length && !n && !r ? c = e : (c = {}, s.length && s.forEach(
    (l) => xs(c, l, o, !0)
  ), xs(c, e, o)), ue(e) && i.set(e, c), c;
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
  beforeCreate: Oe,
  created: Oe,
  beforeMount: Oe,
  mounted: Oe,
  beforeUpdate: Oe,
  updated: Oe,
  beforeDestroy: Oe,
  beforeUnmount: Oe,
  destroyed: Oe,
  unmounted: Oe,
  activated: Oe,
  deactivated: Oe,
  errorCaptured: Oe,
  serverPrefetch: Oe,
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
    return we(
      J(t) ? t.call(this, this) : t,
      J(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function fd(t, e) {
  return cr(Qi(t), Qi(e));
}
function Qi(t) {
  if (W(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++)
      e[t[n]] = t[n];
    return e;
  }
  return t;
}
function Oe(t, e) {
  return t ? [...new Set([].concat(t, e))] : e;
}
function cr(t, e) {
  return t ? we(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function Fa(t, e) {
  return t ? W(t) && W(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : we(
    /* @__PURE__ */ Object.create(null),
    Ma(t),
    Ma(e ?? {})
  ) : e;
}
function hd(t, e) {
  if (!t) return e;
  if (!e) return t;
  const n = we(/* @__PURE__ */ Object.create(null), t);
  for (const r in e)
    n[r] = Oe(t[r], e[r]);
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
    J(r) || (r = we({}, r)), s != null && !ue(s) && (s = null);
    const i = ql(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let c = !1;
    const l = i.app = {
      _uid: dd++,
      _component: r,
      _props: s,
      _container: null,
      _context: i,
      _instance: null,
      version: Gd,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...m) {
        return o.has(f) || (f && J(f.install) ? (o.add(f), f.install(l, ...m)) : J(f) && (o.add(f), f(l, ...m))), l;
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
      mount(f, m, E) {
        if (!c) {
          const C = l._ceVNode || qt(r, s);
          return C.appContext = i, E === !0 ? E = "svg" : E === !1 && (E = void 0), t(C, f, E), c = !0, l._container = f, f.__vue_app__ = l, ii(C.component);
        }
      },
      onUnmount(f) {
        a.push(f);
      },
      unmount() {
        c && (ut(
          a,
          l._instance,
          16
        ), t(null, l._container), delete l._container.__vue_app__);
      },
      provide(f, m) {
        return i.provides[f] = m, l;
      },
      runWithContext(f) {
        const m = Hn;
        Hn = l;
        try {
          return f();
        } finally {
          Hn = m;
        }
      }
    };
    return l;
  };
}
let Hn = null;
const gd = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${ot(e)}Modifiers`] || t[`${Vn(e)}Modifiers`];
function md(t, e, ...n) {
  if (t.isUnmounted) return;
  const r = t.vnode.props || le;
  let s = n;
  const i = e.startsWith("update:"), o = i && gd(r, e.slice(7));
  o && (o.trim && (s = n.map((f) => me(f) ? f.trim() : f)), o.number && (s = s.map(Eo)));
  let a, c = r[a = mi(e)] || // also try camelCase event handler (#2249)
  r[a = mi(ot(e))];
  !c && i && (c = r[a = mi(Vn(e))]), c && ut(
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
    t.emitted[a] = !0, ut(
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
  if (!J(t)) {
    const c = (l) => {
      const f = Jl(l, e, !0);
      f && (a = !0, we(o, f));
    };
    !n && e.mixins.length && e.mixins.forEach(c), t.extends && c(t.extends), t.mixins && t.mixins.forEach(c);
  }
  return !i && !a ? (ue(t) && r.set(t, null), null) : (W(i) ? i.forEach((c) => o[c] = null) : we(o, i), ue(t) && r.set(t, o), o);
}
function ri(t, e) {
  return !t || !Ys(e) ? !1 : (e = e.slice(2), e = e === "Once" ? e : e.replace(/Once$/, ""), ee(t, e[0].toLowerCase() + e.slice(1)) || ee(t, Vn(e)) || ee(t, e));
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
    data: E,
    setupState: C,
    ctx: I,
    inheritAttrs: A
  } = t, D = Ss(t);
  let L, M;
  try {
    if (n.shapeFlag & 4) {
      const Y = s || r, te = Y;
      L = wt(
        l.call(
          te,
          Y,
          f,
          m,
          C,
          E,
          I
        )
      ), M = a;
    } else {
      const Y = e;
      L = wt(
        Y.length > 1 ? Y(
          m,
          { attrs: a, slots: o, emit: c }
        ) : Y(
          m,
          null
        )
      ), M = e.props ? a : _d(a);
    }
  } catch (Y) {
    Sn.length = 0, ti(Y, t, 1), L = qt(ft);
  }
  let q = L;
  if (M && A !== !1) {
    const Y = Object.keys(M), { shapeFlag: te } = q;
    Y.length && te & 7 && (i && Y.some(Xs) && (M = bd(
      M,
      i
    )), q = Kn(q, M, !1, !0));
  }
  if (n.dirs && (q = Kn(q, null, !1, !0), q.dirs = q.dirs ? q.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const Y = ni(q.type) && jl(q) || q;
    pr(Y, n.transition);
  }
  return L = q, Ss(D), L;
}
function Yl(t, e = !0) {
  let n;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (Fo(s)) {
      if (s.type !== ft || s.children === "v-if") {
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
        const E = f[m];
        if (Xl(o, r, E) && !ri(l, E))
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
    if (!ee(t, i) || Xl(e, t, i) && !ri(n, i))
      return !0;
  }
  return !1;
}
function Xl(t, e, n) {
  const r = t[n], s = e[n];
  return n === "style" && ue(r) && ue(s) ? !Qn(r, s) : r !== s;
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
  } = t, a = /* @__PURE__ */ ne(s), [c] = t.propsOptions;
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
        let E = f[m];
        if (ri(t.emitsOptions, E))
          continue;
        const C = e[E];
        if (c)
          if (ee(i, E))
            C !== i[E] && (i[E] = C, l = !0);
          else {
            const I = ot(E);
            s[I] = eo(
              c,
              a,
              I,
              C,
              t,
              !1
            );
          }
        else
          C !== i[E] && (i[E] = C, l = !0);
      }
    }
  } else {
    tu(t, e, s, i) && (l = !0);
    let f;
    for (const m in a)
      (!e || // for camelCase
      !ee(e, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Vn(m)) === m || !ee(e, f))) && (c ? n && // for camelCase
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
        (!e || !ee(e, m)) && (delete i[m], l = !0);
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
      s && ee(s, f = ot(c)) ? !i || !i.includes(f) ? n[f] = l : (a || (a = {}))[f] = l : ri(t.emitsOptions, c) || (!(c in r) || l !== r[c]) && (r[c] = l, o = !0);
    }
  if (i) {
    const c = /* @__PURE__ */ ne(n), l = a || le;
    for (let f = 0; f < i.length; f++) {
      const m = i[f];
      n[m] = eo(
        s,
        c,
        m,
        l[m],
        t,
        !ee(l, m)
      );
    }
  }
  return o;
}
function eo(t, e, n, r, s, i) {
  const o = t[n];
  if (o != null) {
    const a = ee(o, "default");
    if (a && r === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && J(c)) {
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
    ] && (r === "" || r === Vn(n)) && (r = !0));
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
  if (!J(t)) {
    const f = (m) => {
      c = !0;
      const [E, C] = nu(m, e, !0);
      we(o, E), C && a.push(...C);
    };
    !n && e.mixins.length && e.mixins.forEach(f), t.extends && f(t.extends), t.mixins && t.mixins.forEach(f);
  }
  if (!i && !c)
    return ue(t) && r.set(t, wn), wn;
  if (W(i))
    for (let f = 0; f < i.length; f++) {
      const m = ot(i[f]);
      Ha(m) && (o[m] = le);
    }
  else if (i)
    for (const f in i) {
      const m = ot(f);
      if (Ha(m)) {
        const E = i[f], C = o[m] = W(E) || J(E) ? { type: E } : we({}, E), I = C.type;
        let A = !1, D = !0;
        if (W(I))
          for (let L = 0; L < I.length; ++L) {
            const M = I[L], q = J(M) && M.name;
            if (q === "Boolean") {
              A = !0;
              break;
            } else q === "String" && (D = !1);
          }
        else
          A = J(I) && I.name === "Boolean";
        C[
          0
          /* shouldCast */
        ] = A, C[
          1
          /* shouldCastTrue */
        ] = D, (A || ee(C, "default")) && a.push(m);
      }
    }
  const l = [o, a];
  return ue(t) && r.set(t, l), l;
}
function Ha(t) {
  return t[0] !== "$" && !fr(t);
}
const Mo = (t) => t === "_" || t === "_ctx" || t === "$stable", Uo = (t) => W(t) ? t.map(wt) : [wt(t)], Sd = (t, e, n) => {
  if (e._n)
    return e;
  const r = Lh((...s) => Uo(e(...s)), n);
  return r._c = !1, r;
}, ru = (t, e, n) => {
  const r = t._ctx;
  for (const s in t) {
    if (Mo(s)) continue;
    const i = t[s];
    if (J(i))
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
  let i = !0, o = le;
  if (r.shapeFlag & 32) {
    const a = e._;
    a ? n && a === 1 ? i = !1 : iu(s, e, n) : (i = !e.$stable, ru(e, s)), o = e;
  } else e && (su(t, e), o = { default: 1 });
  if (i)
    for (const a in s)
      !Mo(a) && o[a] == null && delete s[a];
}, De = Dd;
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
    nextSibling: E,
    setScopeId: C = Tt,
    insertStaticContent: I
  } = t, A = (h, _, S, P = null, N = null, w = null, T = void 0, R = null, k = !!_.dynamicChildren) => {
    if (h === _)
      return;
    h && !or(h, _) && (P = pt(h), Fe(h, N, w, !0), h = null), _.patchFlag === -2 && (k = !1, _.dynamicChildren = null), _.dynamicChildren && h && h.dynamicChildren && h.dynamicChildren.hasOnce && (_.dynamicChildren === wn && (_.dynamicChildren = []), _.dynamicChildren.hasOnce = !0);
    const { type: x, ref: U, shapeFlag: V } = _;
    switch (x) {
      case si:
        D(h, _, S, P);
        break;
      case ft:
        L(h, _, S, P);
        break;
      case us:
        h == null && M(_, S, P, T);
        break;
      case Se:
        v(
          h,
          _,
          S,
          P,
          N,
          w,
          T,
          R,
          k
        );
        break;
      default:
        V & 1 ? te(
          h,
          _,
          S,
          P,
          N,
          w,
          T,
          R,
          k
        ) : V & 6 ? g(
          h,
          _,
          S,
          P,
          N,
          w,
          T,
          R,
          k
        ) : (V & 64 || V & 128) && x.process(
          h,
          _,
          S,
          P,
          N,
          w,
          T,
          R,
          k,
          pn
        );
    }
    U != null && N ? gr(U, h && h.ref, w, _ || h, !_) : U == null && h && h.ref != null && gr(h.ref, null, w, h, !0);
  }, D = (h, _, S, P) => {
    if (h == null)
      r(
        _.el = a(_.children),
        S,
        P
      );
    else {
      const N = _.el = h.el;
      _.children !== h.children && l(N, _.children);
    }
  }, L = (h, _, S, P) => {
    h == null ? r(
      _.el = c(_.children || ""),
      S,
      P
    ) : _.el = h.el;
  }, M = (h, _, S, P) => {
    [h.el, h.anchor] = I(
      h.children,
      _,
      S,
      P,
      h.el,
      h.anchor
    );
  }, q = ({ el: h, anchor: _ }, S, P) => {
    let N;
    for (; h && h !== _; )
      N = E(h), r(h, S, P), h = N;
    r(_, S, P);
  }, Y = ({ el: h, anchor: _ }) => {
    let S;
    for (; h && h !== _; )
      S = E(h), s(h), h = S;
    s(_);
  }, te = (h, _, S, P, N, w, T, R, k) => {
    if (_.type === "svg" ? T = "svg" : _.type === "math" && (T = "mathml"), h == null)
      z(
        _,
        S,
        P,
        N,
        w,
        T,
        R,
        k
      );
    else {
      const x = h.el && h.el._isVueCE ? h.el : null;
      try {
        x && x._beginPatch(), d(
          h,
          _,
          N,
          w,
          T,
          R,
          k
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, z = (h, _, S, P, N, w, T, R) => {
    let k, x;
    const { props: U, shapeFlag: V, transition: $, dirs: G } = h;
    if (k = h.el = o(
      h.type,
      w,
      U && U.is,
      U
    ), V & 8 ? f(k, h.children) : V & 16 && u(
      h.children,
      k,
      null,
      P,
      N,
      Si(h, w),
      T,
      R
    ), G && gn(h, null, P, "created"), p(k, h, h.scopeId, T, P), U) {
      for (const ae in U)
        ae !== "value" && !fr(ae) && i(k, ae, null, U[ae], w, P);
      "value" in U && i(k, "value", null, U.value, w), (x = U.onVnodeBeforeMount) && yt(x, P, h);
    }
    G && gn(h, null, P, "beforeMount");
    const Q = Rd(N, $);
    Q ? $.beforeEnter(k) : $ && !$.persisted && (k[kd] = !0), r(k, _, S), ((x = U && U.onVnodeMounted) || Q || G) && De(() => {
      x && yt(x, P, h), Q && $.enter(k), G && gn(h, null, P, "mounted");
    }, N);
  }, p = (h, _, S, P, N) => {
    if (S && C(h, S), P)
      for (let w = 0; w < P.length; w++)
        C(h, P[w]);
    if (N) {
      let w = N.subTree;
      if (_ === w || au(w.type) && (w.ssContent === _ || w.ssFallback === _)) {
        const T = N.vnode;
        p(
          h,
          T,
          T.scopeId,
          T.slotScopeIds,
          N.parent
        );
      }
    }
  }, u = (h, _, S, P, N, w, T, R, k = 0) => {
    for (let x = k; x < h.length; x++) {
      const U = h[x] = R ? It(h[x]) : wt(h[x]);
      A(
        null,
        U,
        _,
        S,
        P,
        N,
        w,
        T,
        R
      );
    }
  }, d = (h, _, S, P, N, w, T) => {
    const R = _.el = h.el;
    let { patchFlag: k, dynamicChildren: x, dirs: U } = _;
    k |= h.patchFlag & 16;
    const V = h.props || le, $ = _.props || le;
    let G;
    if (S && mn(S, !1), (G = $.onVnodeBeforeUpdate) && yt(G, S, _, h), U && gn(_, h, S, "beforeUpdate"), S && mn(S, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    x && (!h.dynamicChildren || h.dynamicChildren.length !== x.length) && (k = 0, T = !1, x = null), (V.innerHTML && $.innerHTML == null || V.textContent && $.textContent == null) && f(R, ""), x ? b(
      h.dynamicChildren,
      x,
      R,
      S,
      P,
      Si(_, N),
      w
    ) : T || X(
      h,
      _,
      R,
      null,
      S,
      P,
      Si(_, N),
      w,
      !1
    ), k > 0) {
      if (k & 16)
        y(R, V, $, S, N);
      else if (k & 2 && V.class !== $.class && i(R, "class", null, $.class, N), k & 4 && i(R, "style", V.style, $.style, N), k & 8) {
        const Q = _.dynamicProps;
        for (let ae = 0; ae < Q.length; ae++) {
          const ie = Q[ae], _e = V[ie], xe = $[ie];
          (xe !== _e || ie === "value") && i(R, ie, _e, xe, N, S);
        }
      }
      k & 1 && h.children !== _.children && f(R, _.children);
    } else !T && x == null && y(R, V, $, S, N);
    ((G = $.onVnodeUpdated) || U) && De(() => {
      G && yt(G, S, _, h), U && gn(_, h, S, "updated");
    }, P);
  }, b = (h, _, S, P, N, w, T) => {
    for (let R = 0; R < _.length; R++) {
      const k = h[R], x = _[R], U = k.el || _r(k), V = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        U && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (k.type === Se || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !or(k, x) || // - In the case of a component, it could contain anything.
        k.shapeFlag & 198) ? m(U) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      A(
        k,
        x,
        V,
        null,
        P,
        N,
        w,
        T,
        !0
      );
    }
  }, y = (h, _, S, P, N) => {
    if (_ !== S) {
      if (_ !== le)
        for (const w in _)
          !fr(w) && !(w in S) && i(
            h,
            w,
            _[w],
            null,
            N,
            P
          );
      for (const w in S) {
        if (fr(w)) continue;
        const T = S[w], R = _[w];
        T !== R && w !== "value" && i(h, w, R, T, N, P);
      }
      "value" in S && i(h, "value", _.value, S.value, N);
    }
  }, v = (h, _, S, P, N, w, T, R, k) => {
    const x = _.el = h ? h.el : a(""), U = _.anchor = h ? h.anchor : a("");
    let { patchFlag: V, dynamicChildren: $, slotScopeIds: G } = _;
    G && (R = R ? R.concat(G) : G), h == null ? (r(x, S, P), r(U, S, P), u(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      _.children || [],
      S,
      U,
      N,
      w,
      T,
      R,
      k
    )) : V > 0 && V & 64 && $ && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    h.dynamicChildren && h.dynamicChildren.length === $.length ? (b(
      h.dynamicChildren,
      $,
      S,
      N,
      w,
      T,
      R
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (_.key != null || N && _ === N.subTree) && Lo(
      h,
      _,
      !0
      /* shallow */
    )) : X(
      h,
      _,
      S,
      U,
      N,
      w,
      T,
      R,
      k
    );
  }, g = (h, _, S, P, N, w, T, R, k) => {
    _.slotScopeIds = R, h == null ? _.shapeFlag & 512 ? N.ctx.activate(
      _,
      S,
      P,
      T,
      k
    ) : Ie(
      _,
      S,
      P,
      N,
      w,
      T,
      k
    ) : ht(h, _, k);
  }, Ie = (h, _, S, P, N, w, T) => {
    const R = h.component = Fd(
      h,
      P,
      N
    );
    if (Vo(h) && (R.ctx.renderer = pn), jd(R, !1, T), R.asyncDep) {
      if (N && N.registerDep(
        R,
        ye,
        T,
        w
      ), !h.el) {
        const k = R.subTree = qt(ft);
        L(null, k, _, S), h.placeholder = k.el;
      }
    } else
      ye(
        R,
        h,
        _,
        S,
        N,
        w,
        T
      );
  }, ht = (h, _, S) => {
    const P = _.component = h.component;
    if (vd(h, _, S))
      if (P.asyncDep && !P.asyncResolved) {
        _.el = h.el, _.placeholder = h.placeholder, fe(P, _, S);
        return;
      } else
        P.next = _, P.update();
    else
      _.el = h.el, _.placeholder = h.placeholder, P.vnode = _;
  }, ye = (h, _, S, P, N, w, T) => {
    const R = () => {
      if (h.isMounted) {
        let { next: V, bu: $, u: G, parent: Q, vnode: ae } = h;
        {
          const gt = ou(h);
          if (gt) {
            V && (V.el = ae.el, fe(h, V, T)), gt.asyncDep.then(() => {
              const Vt = () => {
                h.job.flags & 8 || (N && N.pendingBranch ? De(Vt, N) : x());
              };
              Vt.flags = 48, De(Vt, N);
            });
            return;
          }
        }
        let ie = V, _e;
        mn(h, !1), V ? (V.el = ae.el, fe(h, V, T)) : V = ae, $ && as($), (_e = V.props && V.props.onVnodeBeforeUpdate) && yt(_e, Q, V, ae), mn(h, !0);
        const xe = $a(h), rt = h.subTree;
        h.subTree = xe, A(
          rt,
          xe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          m(
            rt.el || _r(rt)
          ),
          // anchor may have changed if it's in a fragment
          pt(rt),
          h,
          N,
          w
        ), V.el = xe.el, ie === null && wd(h, xe.el), G && De(G, N), (_e = V.props && V.props.onVnodeUpdated) && De(
          () => yt(_e, Q, V, ae),
          N
        );
      } else {
        let V;
        const { el: $, props: G } = _, { bm: Q, m: ae, parent: ie, root: _e, type: xe } = h, rt = mr(_);
        mn(h, !1), Q && as(Q), !rt && (V = G && G.onVnodeBeforeMount) && yt(V, ie, _), mn(h, !0);
        {
          _e.ce && _e.ce._hasShadowRoot() && _e.ce._injectChildStyle(
            xe,
            h.parent ? h.parent.type : void 0
          );
          const gt = h.subTree = $a(h);
          A(
            null,
            gt,
            S,
            P,
            h,
            N,
            w
          ), _.el = gt.el;
        }
        if (ae && De(ae, N), !rt && (V = G && G.onVnodeMounted)) {
          const gt = _;
          De(
            () => yt(V, ie, gt),
            N
          );
        }
        (_.shapeFlag & 256 || ie && mr(ie.vnode) && ie.vnode.shapeFlag & 256) && h.a && De(h.a, N), h.isMounted = !0, _ = S = P = null;
      }
    };
    h.scope.on();
    const k = h.effect = new ml(R);
    h.scope.off();
    const x = h.update = k.run.bind(k), U = h.job = k.runIfDirty.bind(k);
    U.i = h, U.id = h.uid, k.scheduler = () => Oo(U), mn(h, !0), x();
  }, fe = (h, _, S) => {
    _.component = h;
    const P = h.vnode.props;
    h.vnode = _, h.next = null, Ed(h, _.props, P, S), xd(h, _.children, S), Nt(), Ol(h), Ct();
  }, X = (h, _, S, P, N, w, T, R, k = !1) => {
    const x = h && h.children, U = h ? h.shapeFlag : 0, V = _.children, { patchFlag: $, shapeFlag: G } = _;
    if ($ > 0) {
      if ($ & 128) {
        Ot(
          x,
          V,
          S,
          P,
          N,
          w,
          T,
          R,
          k
        );
        return;
      } else if ($ & 256) {
        nt(
          x,
          V,
          S,
          P,
          N,
          w,
          T,
          R,
          k
        );
        return;
      }
    }
    G & 8 ? (U & 16 && dn(x, N, w), V !== x && f(S, V)) : U & 16 ? G & 16 ? Ot(
      x,
      V,
      S,
      P,
      N,
      w,
      T,
      R,
      k
    ) : dn(x, N, w, !0) : (U & 8 && f(S, ""), G & 16 && u(
      V,
      S,
      P,
      N,
      w,
      T,
      R,
      k
    ));
  }, nt = (h, _, S, P, N, w, T, R, k) => {
    h = h || wn, _ = _ || wn;
    const x = h.length, U = _.length, V = Math.min(x, U);
    let $;
    for ($ = 0; $ < V; $++) {
      const G = _[$] = k ? It(_[$]) : wt(_[$]);
      A(
        h[$],
        G,
        S,
        null,
        N,
        w,
        T,
        R,
        k
      );
    }
    x > U ? dn(
      h,
      N,
      w,
      !0,
      !1,
      V
    ) : u(
      _,
      S,
      P,
      N,
      w,
      T,
      R,
      k,
      V
    );
  }, Ot = (h, _, S, P, N, w, T, R, k) => {
    let x = 0;
    const U = _.length;
    let V = h.length - 1, $ = U - 1;
    for (; x <= V && x <= $; ) {
      const G = h[x], Q = _[x] = k ? It(_[x]) : wt(_[x]);
      if (or(G, Q))
        A(
          G,
          Q,
          S,
          null,
          N,
          w,
          T,
          R,
          k
        );
      else
        break;
      x++;
    }
    for (; x <= V && x <= $; ) {
      const G = h[V], Q = _[$] = k ? It(_[$]) : wt(_[$]);
      if (or(G, Q))
        A(
          G,
          Q,
          S,
          null,
          N,
          w,
          T,
          R,
          k
        );
      else
        break;
      V--, $--;
    }
    if (x > V) {
      if (x <= $) {
        const G = $ + 1, Q = G < U ? _[G].el : P;
        for (; x <= $; )
          A(
            null,
            _[x] = k ? It(_[x]) : wt(_[x]),
            S,
            Q,
            N,
            w,
            T,
            R,
            k
          ), x++;
      }
    } else if (x > $)
      for (; x <= V; )
        Fe(h[x], N, w, !0), x++;
    else {
      const G = x, Q = x, ae = /* @__PURE__ */ new Map();
      for (x = Q; x <= $; x++) {
        const je = _[x] = k ? It(_[x]) : wt(_[x]);
        je.key != null && ae.set(je.key, x);
      }
      let ie, _e = 0;
      const xe = $ - Q + 1;
      let rt = !1, gt = 0;
      const Vt = new Array(xe);
      for (x = 0; x < xe; x++) Vt[x] = 0;
      for (x = G; x <= V; x++) {
        const je = h[x];
        if (_e >= xe) {
          Fe(je, N, w, !0);
          continue;
        }
        let mt;
        if (je.key != null)
          mt = ae.get(je.key);
        else
          for (ie = Q; ie <= $; ie++)
            if (Vt[ie - Q] === 0 && or(je, _[ie])) {
              mt = ie;
              break;
            }
        mt === void 0 ? Fe(je, N, w, !0) : (Vt[mt - Q] = x + 1, mt >= gt ? gt = mt : rt = !0, A(
          je,
          _[mt],
          S,
          null,
          N,
          w,
          T,
          R,
          k
        ), _e++);
      }
      const va = rt ? Pd(Vt) : wn;
      for (ie = va.length - 1, x = xe - 1; x >= 0; x--) {
        const je = Q + x, mt = _[je], wa = _[je + 1], Ia = je + 1 < U ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          wa.el || _r(wa)
        ) : P;
        Vt[x] === 0 ? A(
          null,
          mt,
          S,
          Ia,
          N,
          w,
          T,
          R,
          k
        ) : rt && (ie < 0 || x !== va[ie] ? dt(mt, S, Ia, 2) : ie--);
      }
    }
  }, dt = (h, _, S, P, N = null) => {
    const { el: w, type: T, transition: R, children: k, shapeFlag: x } = h;
    if (x & 6) {
      dt(h.component.subTree, _, S, P);
      return;
    }
    if (x & 128) {
      h.suspense.move(_, S, P);
      return;
    }
    if (x & 64) {
      T.move(h, _, S, pn);
      return;
    }
    if (T === Se) {
      r(w, _, S);
      for (let V = 0; V < k.length; V++)
        dt(k[V], _, S, P);
      r(h.anchor, _, S);
      return;
    }
    if (T === us) {
      q(h, _, S);
      return;
    }
    if (P !== 2 && x & 1 && R)
      if (P === 0)
        R.persisted && !w[Ei] ? r(w, _, S) : (R.beforeEnter(w), r(w, _, S), De(() => R.enter(w), N));
      else {
        const { leave: V, delayLeave: $, afterLeave: G } = R, Q = () => {
          h.ctx.isUnmounted ? s(w) : r(w, _, S);
        }, ae = () => {
          const ie = w._isLeaving || !!w[Ei];
          w._isLeaving && w[Ei](
            !0
            /* cancelled */
          ), R.persisted && !ie ? Q() : V(w, () => {
            Q(), G && G();
          });
        };
        $ ? $(w, Q, ae) : ae();
      }
    else
      r(w, _, S);
  }, Fe = (h, _, S, P = !1, N = !1) => {
    const {
      type: w,
      props: T,
      ref: R,
      children: k,
      dynamicChildren: x,
      shapeFlag: U,
      patchFlag: V,
      dirs: $,
      cacheIndex: G,
      memo: Q
    } = h;
    if ((V === -2 || x && x.hasOnce) && (N = !1), R != null && (Nt(), gr(R, null, S, h, !0), Ct()), G != null && (!h.ctx || h.ctx === _) && (_.renderCache[G] = void 0), U & 256 && _.ctx.deactivate(h))
      return;
    const ae = U & 1 && $, ie = !mr(h);
    let _e;
    if (ie && (_e = T && T.onVnodeBeforeUnmount) && yt(_e, _, h), U & 6)
      sr(h.component, S, P);
    else {
      if (U & 128) {
        h.suspense.unmount(S, P);
        return;
      }
      ae && gn(h, null, _, "beforeUnmount"), U & 64 ? h.type.remove(
        h,
        _,
        S,
        pn,
        P
      ) : x && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !x.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (w !== Se || V > 0 && V & 64) ? dn(
        x,
        _,
        S,
        !1,
        !0
      ) : (w === Se && V & 384 || !N && U & 16) && dn(k, _, S), P && qr(h);
    }
    const xe = Q != null && G == null;
    (ie && (_e = T && T.onVnodeUnmounted) || ae || xe) && De(() => {
      _e && yt(_e, _, h), ae && gn(h, null, _, "unmounted"), xe && (h.el = null);
    }, S);
  }, qr = (h) => {
    const { type: _, el: S, anchor: P, transition: N } = h, w = _ === Se;
    if (w && !N) {
      rr(S, P);
      return;
    }
    if (_ === us) {
      Y(h), N && !N.persisted && N.afterLeave && N.afterLeave();
      return;
    }
    const T = w ? Yi(h) : h, R = () => {
      w ? m(S) && rr(S, P) : s(S), N && !N.persisted && N.afterLeave && N.afterLeave();
    };
    if (T && T.shapeFlag & 1 && N && !N.persisted) {
      const { leave: k, delayLeave: x } = N, U = T.el, V = () => k(U, R);
      x ? x(U, R, V) : V();
    } else
      R();
  }, rr = (h, _) => {
    let S;
    for (; h !== _; )
      S = E(h), s(h), h = S;
    s(_);
  }, sr = (h, _, S) => {
    const { bum: P, scope: N, job: w, subTree: T, um: R, m: k, a: x } = h;
    Ba(k), Ba(x), P && as(P), N.stop(), w ? (w.flags |= 8, Fe(T, h, _, S)) : T && (T.transition = h.vnode.transition, Fe(T, h, _, S)), R && De(R, _);
    const U = () => {
      h.isUnmounted = !0;
    };
    U.flags = 16, De(U, _);
  }, dn = (h, _, S, P = !1, N = !1, w = 0) => {
    for (let T = w; T < h.length; T++)
      Fe(h[T], _, S, P, N);
  }, pt = (h) => {
    if (h.shapeFlag & 6)
      return pt(h.component.subTree);
    if (h.shapeFlag & 128)
      return h.suspense.next();
    const _ = E(h.anchor || h.el), S = _ && _[$l];
    return S ? E(S) : _;
  }, Xt = (h, _, S) => {
    const P = h && _._vnode ? void 0 : h && h.component ? h.component.uid : Ld();
    Uh(() => {
      h == null ? _._vnode && Fe(_._vnode, null, null, !0) : A(
        _._vnode || null,
        h,
        _,
        null,
        null,
        null,
        S
      ), _._vnode = h;
    }, P);
  }, pn = {
    p: A,
    um: Fe,
    m: dt,
    r: qr,
    mt: Ie,
    mc: u,
    pc: X,
    pbc: b,
    n: pt,
    o: t
  };
  return {
    render: Xt,
    hydrate: void 0,
    createApp: pd(Xt)
  };
}
function Si({ type: t, props: e }, n) {
  return n === "svg" && t === "foreignObject" || n === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : n;
}
function mn({ effect: t, job: e }, n) {
  n ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function Rd(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function Lo(t, e, n = !1) {
  const r = t.children, s = e.children;
  if (W(r) && W(s))
    for (let i = 0; i < r.length; i++) {
      const o = r[i];
      let a = s[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = s[i] = It(s[i]), a.el = o.el), !n && a.patchFlag !== -2 && Lo(o, a)), a.type === si && (a.patchFlag === -1 && (a = s[i] = It(a)), a.el = o.el), a.type === us && (a = s[i] = It(a), a.el = o.el, a.anchor = o.anchor), a.type === ft && !a.el && (a.el = o.el);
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
function Ba(t) {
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
const au = (t) => t.__isSuspense, kd = /* @__PURE__ */ Symbol("_deferredEnter");
function Dd(t, e) {
  e && e.pendingBranch ? W(t) ? e.effects.push(...t) : e.effects.push(t) : Mh(t);
}
const Se = /* @__PURE__ */ Symbol.for("v-fgt"), si = /* @__PURE__ */ Symbol.for("v-txt"), ft = /* @__PURE__ */ Symbol.for("v-cmt"), us = /* @__PURE__ */ Symbol.for("v-stc"), Sn = [];
let We = null;
function re(t = !1) {
  Sn.push(We = t ? null : []);
}
function cu() {
  Sn.pop(), We = Sn[Sn.length - 1] || null;
}
let Sr = 1;
function za(t, e = !1) {
  Sr += t, t < 0 && We && e && (We.hasOnce = !0);
}
function lu(t) {
  return t.dynamicChildren = Sr > 0 ? We || wn : null, cu(), Sr > 0 && We && We.push(t), t;
}
function oe(t, e, n, r, s, i) {
  return lu(
    B(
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
}) => (typeof t == "number" && (t = "" + t), t != null ? me(t) || /* @__PURE__ */ ke(t) || J(t) ? { i: Ze, r: t, k: e, f: !!n } : t : null);
function B(t, e = null, n = null, r = 0, s = null, i = t === Se ? 0 : 1, o = !1, a = !1) {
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
    ctx: Ze
  };
  return a ? (Ns(c, n), i & 128 && t.normalize(c)) : n && (c.shapeFlag |= me(n) ? 8 : 16), Sr > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  We && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && We.push(c), c;
}
const qt = Od;
function Od(t, e = null, n = null, r = 0, s = null, i = !1) {
  if ((!t || t === od) && (t = ft), Fo(t)) {
    const a = Kn(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    if (n && Ns(a, n), Sr > 0 && !i && We) {
      const c = a.shapeFlag & 6 ? We.indexOf(t) : -1;
      c > -1 ? We[c] = a : We.push(a);
    }
    return a.patchFlag = -2, a;
  }
  if (Wd(t) && (t = t.__vccOpts), e) {
    e = Vd(e);
    let { class: a, style: c } = e;
    a && !me(a) && (e.class = ei(a)), ue(c) && (/* @__PURE__ */ Do(c) && !W(c) && (c = we({}, c)), e.style = To(c));
  }
  const o = me(t) ? 1 : au(t) ? 128 : ni(t) ? 64 : ue(t) ? 4 : J(t) ? 2 : 0;
  return B(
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
  return t ? /* @__PURE__ */ Do(t) ? we({}, t) : eu(t) ? we({}, t[gu] || t) : t : null;
}
function Kn(t, e, n = !1, r = !1) {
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
      n && i ? W(i) ? i.concat(fs(e)) : [i, fs(e)] : fs(e)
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
    patchFlag: e && t.type !== Se ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: t.ssContent && Kn(t.ssContent),
    ssFallback: t.ssFallback && Kn(t.ssFallback),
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
function Fn(t = " ", e = 0) {
  return qt(si, null, t, e);
}
function Ee(t = "", e = !1) {
  return e ? (re(), uu(ft, null, t)) : qt(ft, null, t);
}
function wt(t) {
  return t == null || typeof t == "boolean" ? qt(ft) : W(t) ? qt(
    Se,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : Fo(t) ? It(t) : qt(si, null, String(t));
}
function It(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : Kn(t);
}
function Ns(t, e) {
  let n = 0;
  const { shapeFlag: r } = t;
  if (e == null)
    e = null;
  else if (W(e))
    n = 16;
  else if (typeof e == "object")
    if (r & 65) {
      const s = e.default;
      s && (s._c && (s._d = !1), Ns(t, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = e._;
      !s && !eu(e) ? e._ctx = Ze : s === 3 && Ze && (Ze.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else if (J(e)) {
    if (r & 65) {
      Ns(t, { default: e });
      return;
    }
    e = { default: e, _ctx: Ze }, n = 32;
  } else
    e = String(e), r & 64 ? (n = 16, e = [Fn(e)]) : n = 8;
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
        o && i !== o && !(W(i) && i.includes(o)) ? e[s] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Xs(s) && (e[s] = o);
      } else s !== "" && (e[s] = r[s]);
  }
  return e;
}
function yt(t, e, n, r = null) {
  ut(t, e, 7, [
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
    propsDefaults: le,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: le,
    data: le,
    props: le,
    attrs: le,
    slots: le,
    refs: le,
    setupState: le,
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
let Me = null;
const $d = () => Me || Ze;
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
    (n) => Me = n
  ), Ar = e(
    "__VUE_SSR_SETTERS__",
    (n) => xr = n
  );
}
const $r = (t) => {
  const e = Me;
  return Cs(t), t.scope.on(), () => {
    t.scope.off(), Cs(e);
  };
}, Wa = () => {
  Me && Me.scope.off(), Cs(null);
};
function du(t) {
  return t.vnode.shapeFlag & 4;
}
let xr = !1;
function jd(t, e = !1, n = !1) {
  e && Ar(e);
  const { props: r, children: s } = t.vnode, i = du(t);
  Id(t, r, i, e), Ad(t, s, n || e);
  const o = i ? Hd(t, e) : void 0;
  return e && Ar(!1), o;
}
function Hd(t, e) {
  const n = t.type;
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, ad);
  const { setup: r } = n;
  if (r) {
    Nt();
    const s = t.setupContext = r.length > 1 ? zd(t) : null, i = $r(t), o = Fr(
      r,
      t,
      0,
      [
        t.props,
        s
      ]
    ), a = il(o);
    if (Ct(), i(), (a || t.sp) && !mr(t) && Hl(t), a) {
      if (o.then(Wa, Wa), e)
        return o.then((c) => {
          Ar(!0);
          try {
            Ga(t, c, e);
          } finally {
            Ar(!1);
          }
        }).catch((c) => {
          ti(c, t, 0, void 0, !0), t.ssrRender = (l, f) => f("<!---->");
        });
      t.asyncDep = o;
    } else
      Ga(t, o);
  } else
    pu(t);
}
function Ga(t, e, n) {
  J(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : ue(e) && (t.setupState = Pl(e)), pu(t);
}
function pu(t, e, n) {
  const r = t.type;
  t.render || (t.render = r.render || Tt);
  {
    const s = $r(t);
    Nt();
    try {
      cd(t);
    } finally {
      Ct(), s();
    }
  }
}
const gu = /* @__PURE__ */ Symbol(), Bd = {
  get(t, e) {
    return Re(t, "get", ""), e === gu ? t : t[e];
  }
};
function zd(t) {
  const e = (n) => {
    t.exposed = n || {};
  };
  return {
    attrs: new Proxy(t.attrs, Bd),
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
  return J(t) && "__vccOpts" in t;
}
const hs = (t, e) => /* @__PURE__ */ Rh(t, e, xr), Gd = "3.5.48";
let to;
const Ka = typeof window < "u" && window.trustedTypes;
if (Ka)
  try {
    to = /* @__PURE__ */ Ka.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch {
  }
const mu = to ? (t) => to.createHTML(t) : (t) => t, Kd = "http://www.w3.org/2000/svg", qd = "http://www.w3.org/1998/Math/MathML", Ut = typeof document < "u" ? document : null, qa = Ut && /* @__PURE__ */ Ut.createElement("template"), Jd = {
  insert: (t, e, n) => {
    e.insertBefore(t, n || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, n, r) => {
    const s = e === "svg" ? Ut.createElementNS(Kd, t) : e === "mathml" ? Ut.createElementNS(qd, t) : n ? Ut.createElement(t, { is: n }) : Ut.createElement(t);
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
  const r = t.style, s = me(n);
  let i = !1;
  if (n && !s) {
    if (e)
      if (me(e))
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
        !me(e) && e ? e[o] : void 0,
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
  if (W(n))
    n.forEach((r) => lr(t, e, r));
  else if (n == null && (n = ""), e.startsWith("--"))
    Qr.test(n) ? t.setProperty(e, n.replace(Qr, ""), "important") : t.setProperty(e, n);
  else {
    const r = np(t, e);
    Qr.test(n) ? t.setProperty(
      Vn(r),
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
  let r = ot(e);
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
  return t.tagName === "TEXTAREA" && (e === "width" || e === "height") && me(r) && n === r;
}
const Xa = "http://www.w3.org/1999/xlink";
function Za(t, e, n, r, s, i = rh(e)) {
  r && e.startsWith("xlink:") ? n == null ? t.removeAttributeNS(Xa, e.slice(6, e.length)) : t.setAttributeNS(Xa, e, n) : n == null || i && !ul(n) ? t.removeAttribute(e) : t.setAttribute(
    e,
    i ? "" : xt(n) ? String(n) : n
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
function vn(t, e, n, r) {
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
      vn(t, a, l, c);
    } else o && (sp(t, a, o, c), i[e] = void 0);
  }
}
const op = /(Once|Passive|Capture)$/, ap = /^on:?(?:Once|Passive|Capture)$/;
function cp(t) {
  let e, n;
  for (; (n = t.match(op)) && !ap.test(t); )
    e || (e = {}), t = t.slice(0, t.length - n[1].length), e[n[1].toLowerCase()] = !0;
  return [t[2] === ":" ? t.slice(3) : Vn(t.slice(2)), e];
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
    if (W(s)) {
      const i = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        i.call(r), r._stopped = !0;
      };
      const o = s.slice(), a = [r];
      for (let c = 0; c < o.length && !r._stopped; c++) {
        const l = o[c];
        l && ut(
          l,
          e,
          5,
          a
        );
      }
    } else
      ut(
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
  t._def.__asyncLoader && (/[A-Z]/.test(e) || !me(r))) ? Qa(t, ot(e), r, i, e) : (e === "true-value" ? t._trueValue = r : e === "false-value" && (t._falseValue = r), Za(t, e, r, o));
};
function dp(t, e, n, r) {
  if (r)
    return !!(e === "innerHTML" || e === "textContent" || e in t && tc(e) && J(n));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "sandbox" && t.tagName === "IFRAME" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const s = t.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return tc(e) && me(n) ? !1 : e in t;
}
function pp(t, e) {
  const n = (
    // @ts-expect-error _def is private
    t._def.props
  );
  if (!n)
    return !1;
  const r = ot(e);
  return Array.isArray(n) ? n.some((s) => ot(s) === r) : Object.keys(n).some((s) => ot(s) === r);
}
const Rs = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return W(e) ? (n) => as(e, n) : e;
};
function gp(t) {
  t.target.composing = !0;
}
function nc(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const In = /* @__PURE__ */ Symbol("_assign"), es = /* @__PURE__ */ Symbol("_initialValue");
function Ni(t, e, n) {
  return e && (t = t.trim()), n && (t = Eo(t)), t;
}
const mp = {
  created(t, { modifiers: { lazy: e, trim: n, number: r } }, s) {
    t.parentNode && (t.type === "text" ? t[es] = t.defaultValue.replace(/[\r\n]/g, "") : t.type === "textarea" && (t[es] = t.defaultValue.replace(/\r\n?/g, `
`))), t[In] = Rs(s);
    const i = r || s.props && s.props.type === "number";
    vn(t, e ? "change" : "input", (o) => {
      o.target.composing || t[In](Ni(t.value, n, i));
    }), (n || i) && vn(t, "change", () => {
      t.value = Ni(t.value, n, i);
    }), e || (vn(t, "compositionstart", gp), vn(t, "compositionend", nc), vn(t, "change", nc));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e, modifiers: { trim: n, number: r } }) {
    const s = e ?? "", i = t[es];
    delete t[es], i !== void 0 && (t.type === "text" || t.type === "textarea") && t.value !== i ? t[In](Ni(t.value, n, r)) : t.value = s;
  },
  beforeUpdate(t, { value: e, oldValue: n, modifiers: { lazy: r, trim: s, number: i } }, o) {
    if (t[In] = Rs(o), t.composing) return;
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
    t[In] = Rs(n), vn(t, "change", () => {
      const r = t._modelValue, s = _p(t), i = t.checked, o = t[In];
      if (W(r)) {
        const a = fl(r, s), c = a !== -1;
        if (i && !c)
          o(r.concat(s));
        else if (!i && c) {
          const l = [...r];
          l.splice(a, 1), o(l);
        }
      } else if (Wn(r)) {
        const a = new Set(r);
        i ? a.add(s) : a.delete(s), o(a);
      } else
        o(yu(t, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: rc,
  beforeUpdate(t, e, n) {
    t[In] = Rs(n), rc(t, e, n);
  }
};
function rc(t, { value: e, oldValue: n }, r) {
  t._modelValue = e;
  let s;
  if (W(e))
    s = fl(e, r.props.value) > -1;
  else if (Wn(e))
    s = e.has(r.props.value);
  else {
    if (e === n) return;
    s = Qn(e, yu(t, !0));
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
}, Ip = /* @__PURE__ */ we({ patchProp: hp }, Jd);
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
    !J(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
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
  return me(t) ? document.querySelector(t) : t;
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
      let E = (a & 15) << 2 | l >> 6, C = l & 63;
      c || (C = 64, o || (E = 64)), r.push(n[f], n[m], n[E], n[C]);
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
      const E = i << 2 | a >> 4;
      if (r.push(E), l !== 64) {
        const C = a << 4 & 240 | l >> 2;
        if (r.push(C), m !== 64) {
          const I = l << 6 & 192 | m;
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
class Cp extends Error {
  constructor() {
    super(...arguments), this.name = "DecodeBase64StringError";
  }
}
const Rp = function(t) {
  const e = _u(t);
  return bu.encodeByteArray(e, !0);
}, Ps = function(t) {
  return Rp(t).replace(/\./g, "");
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
const kp = () => Pp().__FIREBASE_DEFAULTS__, Dp = () => {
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
    return xp() || kp() || Dp() || Lp();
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
class Hp {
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
function Bp(t, e) {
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
function Ue() {
  return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "";
}
function zp() {
  return typeof window < "u" && // @ts-ignore Setting up an broadly applicable index signature for Window
  // just to deal with this case would probably be a bad idea.
  !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ue());
}
function Wp() {
  return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers";
}
function Gp() {
  const t = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0;
  return typeof t == "object" && t.id !== void 0;
}
function Kp() {
  return typeof navigator == "object" && navigator.product === "ReactNative";
}
function qp() {
  const t = Ue();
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
class Dt extends Error {
  constructor(e, n, r) {
    super(n), this.code = e, this.customData = r, this.name = Xp, Object.setPrototypeOf(this, Dt.prototype), Error.captureStackTrace && Error.captureStackTrace(this, jr.prototype.create);
  }
}
class jr {
  constructor(e, n, r) {
    this.service = e, this.serviceName = n, this.errors = r;
  }
  create(e, ...n) {
    const r = n[0] || {}, s = `${this.service}/${e}`, i = this.errors[e], o = i ? Zp(i, r) : "Error", a = `${this.serviceName}: ${o} (${s}).`;
    return new Dt(s, a, r);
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
function Hr(t) {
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
    }, s.next === void 0 && (s.next = Ri), s.error === void 0 && (s.error = Ri), s.complete === void 0 && (s.complete = Ri);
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
function Ri() {
}
function Le(t) {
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
class Cn {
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
const _n = "[DEFAULT]";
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
      const r = new Hp();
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
          this.getOrInitializeService({ instanceIdentifier: _n });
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
  clearInstance(e = _n) {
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
  isInitialized(e = _n) {
    return this.instances.has(e);
  }
  getOptions(e = _n) {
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
  normalizeInstanceIdentifier(e = _n) {
    return this.component ? this.component.multipleInstances ? e : _n : e;
  }
  shouldAutoInitialize() {
    return !!this.component && this.component.instantiationMode !== "EXPLICIT";
  }
}
function ig(t) {
  return t === _n ? void 0 : t;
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
var se;
(function(t) {
  t[t.DEBUG = 0] = "DEBUG", t[t.VERBOSE = 1] = "VERBOSE", t[t.INFO = 2] = "INFO", t[t.WARN = 3] = "WARN", t[t.ERROR = 4] = "ERROR", t[t.SILENT = 5] = "SILENT";
})(se || (se = {}));
const cg = {
  debug: se.DEBUG,
  verbose: se.VERBOSE,
  info: se.INFO,
  warn: se.WARN,
  error: se.ERROR,
  silent: se.SILENT
}, lg = se.INFO, ug = {
  [se.DEBUG]: "log",
  [se.VERBOSE]: "log",
  [se.INFO]: "info",
  [se.WARN]: "warn",
  [se.ERROR]: "error"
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
    if (!(e in se))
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
    this._userLogHandler && this._userLogHandler(this, se.DEBUG, ...e), this._logHandler(this, se.DEBUG, ...e);
  }
  log(...e) {
    this._userLogHandler && this._userLogHandler(this, se.VERBOSE, ...e), this._logHandler(this, se.VERBOSE, ...e);
  }
  info(...e) {
    this._userLogHandler && this._userLogHandler(this, se.INFO, ...e), this._logHandler(this, se.INFO, ...e);
  }
  warn(...e) {
    this._userLogHandler && this._userLogHandler(this, se.WARN, ...e), this._logHandler(this, se.WARN, ...e);
  }
  error(...e) {
    this._userLogHandler && this._userLogHandler(this, se.ERROR, ...e), this._logHandler(this, se.ERROR, ...e);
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
const Iu = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), Eu = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Ho = /* @__PURE__ */ new WeakMap();
function gg(t) {
  const e = new Promise((n, r) => {
    const s = () => {
      t.removeEventListener("success", i), t.removeEventListener("error", o);
    }, i = () => {
      n(un(t.result)), s();
    }, o = () => {
      r(t.error), s();
    };
    t.addEventListener("success", i), t.addEventListener("error", o);
  });
  return e.then((n) => {
    n instanceof IDBCursor && Iu.set(n, t);
  }).catch(() => {
  }), Ho.set(e, t), e;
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
    return un(t[e]);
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
    const r = t.call(ki(this), e, ...n);
    return Eu.set(r, e.sort ? e.sort() : [e]), un(r);
  } : pg().includes(t) ? function(...e) {
    return t.apply(ki(this), e), un(Iu.get(this));
  } : function(...e) {
    return un(t.apply(ki(this), e));
  };
}
function bg(t) {
  return typeof t == "function" ? _g(t) : (t instanceof IDBTransaction && mg(t), hg(t, dg()) ? new Proxy(t, ro) : t);
}
function un(t) {
  if (t instanceof IDBRequest)
    return gg(t);
  if (Pi.has(t))
    return Pi.get(t);
  const e = bg(t);
  return e !== t && (Pi.set(t, e), Ho.set(e, t)), e;
}
const ki = (t) => Ho.get(t);
function vg(t, e, { blocked: n, upgrade: r, blocking: s, terminated: i } = {}) {
  const o = indexedDB.open(t, e), a = un(o);
  return r && o.addEventListener("upgradeneeded", (c) => {
    r(un(o.result), c.oldVersion, c.newVersion, un(o.transaction), c);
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
const Pt = new jo("@firebase/app"), Sg = "@firebase/app-compat", Ag = "@firebase/analytics-compat", xg = "@firebase/analytics", Ng = "@firebase/app-check-compat", Cg = "@firebase/app-check", Rg = "@firebase/auth", Pg = "@firebase/auth-compat", kg = "@firebase/crashlytics", Dg = "@firebase/database", Og = "@firebase/data-connect", Vg = "@firebase/database-compat", Mg = "@firebase/functions", Ug = "@firebase/functions-compat", Lg = "@firebase/installations", Fg = "@firebase/installations-compat", $g = "@firebase/messaging", jg = "@firebase/messaging-compat", Hg = "@firebase/performance", Bg = "@firebase/performance-compat", zg = "@firebase/remote-config", Wg = "@firebase/remote-config-compat", Gg = "@firebase/storage", Kg = "@firebase/storage-compat", qg = "@firebase/firestore", Jg = "@firebase/ai", Yg = "@firebase/firestore-compat", Xg = "firebase", Zg = "13.5.0";
const io = "[DEFAULT]", Qg = {
  [so]: "fire-core",
  [Sg]: "fire-core-compat",
  [xg]: "fire-analytics",
  [Ag]: "fire-analytics-compat",
  [Cg]: "fire-app-check",
  [Ng]: "fire-app-check-compat",
  [Rg]: "fire-auth",
  [Pg]: "fire-auth-compat",
  [kg]: "fire-cls",
  [Dg]: "fire-rtdb",
  [Og]: "fire-data-connect",
  [Vg]: "fire-rtdb-compat",
  [Mg]: "fire-fn",
  [Ug]: "fire-fn-compat",
  [Lg]: "fire-iid",
  [Fg]: "fire-iid-compat",
  [$g]: "fire-fcm",
  [jg]: "fire-fcm-compat",
  [Hg]: "fire-perf",
  [Bg]: "fire-perf-compat",
  [zg]: "fire-rc",
  [Wg]: "fire-rc-compat",
  [Gg]: "fire-gcs",
  [Kg]: "fire-gcs-compat",
  [qg]: "fire-fst",
  [Yg]: "fire-fst-compat",
  [Jg]: "fire-vertex",
  "fire-js": "fire-js",
  // Platform identifier for JS SDK.
  [Xg]: "fire-js-all"
};
const ks = /* @__PURE__ */ new Map(), em = /* @__PURE__ */ new Map(), oo = /* @__PURE__ */ new Map();
function dc(t, e) {
  try {
    t.container.addComponent(e);
  } catch (n) {
    Pt.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`, n);
  }
}
function qn(t) {
  const e = t.name;
  if (oo.has(e))
    return Pt.debug(`There were multiple attempts to register component ${e}.`), !1;
  oo.set(e, t);
  for (const n of ks.values())
    dc(n, t);
  for (const n of em.values())
    dc(n, t);
  return !0;
}
function Tu(t, e) {
  const n = t.container.getProvider("heartbeat").getImmediate({ optional: !0 });
  return n && n.triggerHeartbeat(), t.container.getProvider(e);
}
function it(t) {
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
}, Bt = new jr("app", "Firebase", tm);
class nm {
  constructor(e, n, r) {
    this._isDeleted = !1, this._options = { ...e }, this._config = { ...n }, this._name = n.name, this._automaticDataCollectionEnabled = n.automaticDataCollectionEnabled, this._container = r, this.container.addComponent(new Cn(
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
      throw Bt.create("app-deleted", { appName: this._name });
  }
}
const er = Zg;
function ao(t, e = {}) {
  let n = t;
  typeof e != "object" && (e = { name: e });
  const r = {
    name: io,
    automaticDataCollectionEnabled: !0,
    ...e
  }, s = r.name;
  if (typeof s != "string" || !s)
    throw Bt.create("bad-app-name", {
      appName: String(s)
    });
  if (n || (n = wu()), !n)
    throw Bt.create(
      "no-options"
      /* AppError.NO_OPTIONS */
    );
  const i = ks.get(s);
  if (i)
    if (Nr(n, i.options)) {
      if (Nr(r, i.config))
        return i;
      throw Bt.create("duplicate-app", {
        appName: s,
        mismatchedParam: "config",
        oldValue: JSON.stringify(i.config),
        newValue: JSON.stringify(r)
      });
    } else throw Bt.create("duplicate-app", {
      appName: s,
      mismatchedParam: "options",
      oldValue: JSON.stringify(i.options),
      newValue: JSON.stringify(n)
    });
  const o = new ag(s);
  for (const c of oo.values())
    o.addComponent(c);
  const a = new nm(n, r, o);
  return ks.set(s, a), a;
}
function rm(t = io) {
  const e = ks.get(t);
  if (!e && t === io && wu())
    return ao();
  if (!e)
    throw Bt.create("no-app", { appName: t });
  return e;
}
function fn(t, e, n) {
  let r = Qg[t] ?? t;
  n && (r += `-${n}`);
  const s = r.match(/\s|\//), i = e.match(/\s|\//);
  if (s || i) {
    const o = [
      `Unable to register library "${r}" with version "${e}":`
    ];
    s && o.push(`library name "${r}" contains illegal characters (whitespace or "/")`), s && i && o.push("and"), i && o.push(`version name "${e}" contains illegal characters (whitespace or "/")`), Pt.warn(o.join(" "));
    return;
  }
  qn(new Cn(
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
    throw Bt.create("idb-open", {
      originalErrorMessage: t.message
    });
  })), Oi;
}
async function om(t) {
  try {
    const n = (await Su()).transaction(Cr), r = await n.objectStore(Cr).get(Au(t));
    return await n.done, r;
  } catch (e) {
    if (e instanceof Dt)
      Pt.warn(e.message);
    else {
      const n = Bt.create("idb-get", {
        originalErrorMessage: e?.message
      });
      Pt.warn(n.message);
    }
  }
}
async function pc(t, e) {
  try {
    const r = (await Su()).transaction(Cr, "readwrite");
    await r.objectStore(Cr).put(e, Au(t)), await r.done;
  } catch (n) {
    if (n instanceof Dt)
      Pt.warn(n.message);
    else {
      const r = Bt.create("idb-set", {
        originalErrorMessage: n?.message
      });
      Pt.warn(r.message);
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
      Pt.warn(e);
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
      return Pt.warn(e), "";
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
  qn(new Cn(
    "platform-logger",
    (e) => new Eg(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), qn(new Cn(
    "heartbeat",
    (e) => new lm(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), fn(so, hc, t), fn(so, hc, "esm2020"), fn("fire-js", "");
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
    throw xu && Pt.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${co}" Trusted Types policy. To fix this, add "${co}" to the trusted-types directive of the page's Content-Security-Policy.`), r;
  }
}
dm("");
var ym = "firebase", _m = "13.5.1";
fn(ym, _m, "app");
function Cu() {
  return {
    "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
  };
}
const bm = Cu, Ru = new jr("auth", "Firebase", Cu());
const Ds = new jo("@firebase/auth");
function ds(t, ...e) {
  Ds.logLevel <= se.WARN && Ds.warn(`Auth (${er}): ${t}`, ...e);
}
function ps(t, ...e) {
  Ds.logLevel <= se.ERROR && Ds.error(`Auth (${er}): ${t}`, ...e);
}
function Yt(t, ...e) {
  throw Bo(t, ...e);
}
function et(t, ...e) {
  return Bo(t, ...e);
}
function Rr(t, e, n) {
  const r = {
    ...bm(),
    [e]: n
  };
  return new jr("auth", "Firebase", r).create(e, {
    appName: t.name
  });
}
function An(t) {
  return Rr(t, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function vm(t, e, n) {
  const r = n;
  if (!(e instanceof r))
    throw r.name !== e.constructor.name && Yt(
      t,
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    ), Rr(t, "argument-error", `Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`);
}
function Bo(t, ...e) {
  if (typeof t != "string") {
    const n = e[0], r = [...e.slice(1)];
    return r[0] && (r[0].appName = t.name), t._errorFactory.create(n, ...r);
  }
  return Ru.create(t, ...e);
}
function K(t, e, ...n) {
  if (!t)
    throw Bo(e, ...n);
}
function zt(t) {
  const e = "INTERNAL ASSERTION FAILED: " + t;
  throw ps(e), new Error(e);
}
function Rn(t, e) {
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
  (wm() || Gp() || "connection" in navigator) ? navigator.onLine : !0;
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
class Br {
  constructor(e, n) {
    this.shortDelay = e, this.longDelay = n, Rn(n > e, "Short delay should be less than long delay!"), this.isMobile = zp() || Kp();
  }
  get() {
    return Im() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay);
  }
}
function zo(t, e) {
  Rn(t.emulator, "Emulator should always be set here");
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
], Am = new Br(3e4, 6e4), ku = /* @__PURE__ */ new WeakMap();
function xm(t) {
  return t instanceof Dt ? ku.get(t) : void 0;
}
function Wo(t, e) {
  return t.tenantId && !e.tenantId ? {
    ...e,
    tenantId: t.tenantId
  } : e;
}
async function tr(t, e, n, r, s = {}) {
  return Du(t, s, async () => {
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
        f = l ? Rr(t, m, l) : et(t, m);
      }
      throw i.ok || ku.set(f, i.status), f;
    }
  } catch (s) {
    if (s instanceof Dt)
      throw s;
    Yt(t, "network-request-failed", { message: String(s) });
  }
}
async function Nm(t, e, n, r, s = {}) {
  const i = await tr(t, e, n, r, s);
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
      this.timer = setTimeout(() => r(et(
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
  const s = et(t, e, r);
  return s.customData._tokenResponse = n, s;
}
async function Rm(t, e) {
  return tr(t, "POST", "/v1/accounts:delete", e);
}
async function Os(t, e) {
  return tr(t, "POST", "/v1/accounts:lookup", e);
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
  const n = Le(t), r = await n.getIdToken(e), s = Go(r);
  K(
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
function Go(t) {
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
  const e = Go(t);
  return K(
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), K(
    typeof e.exp < "u",
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), K(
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
    throw Ko(r) && t.auth.currentUser === t && await t.auth.signOut(), r;
  }
}
function Ko(t) {
  return t instanceof Dt ? t.code === "auth/user-disabled" || t.code === "auth/user-token-expired" : !1;
}
class km {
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
    if (Ko(e))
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
  K(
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
  const e = Le(t);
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
    const r = Hr({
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
  return tr(t, "POST", "/v2/accounts:revokeToken", Wo(t, e));
}
class Bn {
  constructor() {
    this.refreshToken = null, this.accessToken = null, this.expirationTime = null;
  }
  get isExpired() {
    return !this.expirationTime || Date.now() > this.expirationTime - 3e5;
  }
  updateFromServerResponse(e) {
    K(
      e.idToken,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), K(
      typeof e.idToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), K(
      typeof e.refreshToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = "expiresIn" in e && typeof e.expiresIn < "u" ? Number(e.expiresIn) : _c(e.idToken);
    this.updateTokensAndExpiration(e.idToken, e.refreshToken, n);
  }
  updateFromIdToken(e) {
    K(
      e.length !== 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = _c(e);
    this.updateTokensAndExpiration(e, null, n);
  }
  async getToken(e, n = !1) {
    return !n && this.accessToken && !this.isExpired ? this.accessToken : (K(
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
    const { refreshToken: r, accessToken: s, expirationTime: i } = n, o = new Bn();
    return r && (K(typeof r == "string", "internal-error", {
      appName: e
    }), o.refreshToken = r), s && (K(typeof s == "string", "internal-error", {
      appName: e
    }), o.accessToken = s), i && (K(typeof i == "number", "internal-error", {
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
    return Object.assign(new Bn(), this.toJSON());
  }
  _performRefresh() {
    return zt("not implemented");
  }
}
function Zt(t, e) {
  K(typeof t == "string" || typeof t > "u", "internal-error", { appName: e });
}
class Ye {
  constructor({ uid: e, auth: n, stsTokenManager: r, ...s }) {
    this.providerId = "firebase", this.proactiveRefresh = new km(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = n, this.stsTokenManager = r, this.accessToken = r.accessToken, this.displayName = s.displayName || null, this.email = s.email || null, this.emailVerified = s.emailVerified || !1, this.phoneNumber = s.phoneNumber || null, this.photoURL = s.photoURL || null, this.isAnonymous = s.isAnonymous || !1, this.tenantId = s.tenantId || null, this.providerData = s.providerData ? [...s.providerData] : [], this.metadata = new uo(s.createdAt || void 0, s.lastLoginAt || void 0);
  }
  async getIdToken(e) {
    const n = await Pr(this, this.stsTokenManager.getToken(this.auth, e));
    if (K(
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
    this !== e && (K(
      this.uid === e.uid,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map((n) => ({ ...n })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager), this.accessToken = this.stsTokenManager.accessToken);
  }
  _clone(e) {
    const n = new Ye({
      ...this,
      auth: e,
      stsTokenManager: this.stsTokenManager._clone()
    });
    return n.metadata._copy(this.metadata), n;
  }
  _onReload(e) {
    K(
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
    if (it(this.auth.app))
      return Promise.reject(An(this.auth));
    const e = await this.getIdToken();
    return await Pr(this, Rm(this.auth, { idToken: e })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut();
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
    const r = n.displayName ?? void 0, s = n.email ?? void 0, i = n.phoneNumber ?? void 0, o = n.photoURL ?? void 0, a = n.tenantId ?? void 0, c = n._redirectEventId ?? void 0, l = n.createdAt ?? void 0, f = n.lastLoginAt ?? void 0, { uid: m, emailVerified: E, isAnonymous: C, providerData: I, stsTokenManager: A } = n;
    K(
      m && A,
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const D = Bn.fromJSON(this.name, A);
    K(
      typeof m == "string",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), Zt(r, e.name), Zt(s, e.name), K(
      typeof E == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), K(
      typeof C == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), Zt(i, e.name), Zt(o, e.name), Zt(a, e.name), Zt(c, e.name), Zt(l, e.name), Zt(f, e.name);
    const L = new Ye({
      uid: m,
      auth: e,
      email: s,
      emailVerified: E,
      displayName: r,
      isAnonymous: C,
      photoURL: o,
      phoneNumber: i,
      tenantId: a,
      stsTokenManager: D,
      createdAt: l,
      lastLoginAt: f
    });
    return I && Array.isArray(I) && (L.providerData = I.map((M) => ({ ...M }))), c && (L._redirectEventId = c), L;
  }
  /**
   * Initialize a User from an idToken server response
   * @param auth
   * @param idTokenResponse
   */
  static async _fromIdTokenResponse(e, n, r = !1) {
    const s = new Bn();
    s.updateFromServerResponse(n);
    const i = new Ye({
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
    K(
      s.localId !== void 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const i = s.providerUserInfo !== void 0 ? Vu(s.providerUserInfo) : [], o = !(s.email && s.passwordHash) && !i?.length, a = new Bn();
    a.updateFromIdToken(r);
    const c = new Ye({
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
  Rn(t instanceof Function, "Expected a class definition");
  let e = bc.get(t);
  return e ? (Rn(e instanceof t, "Instance stored in cache mismatched with class"), e) : (e = new t(), bc.set(t, e), e);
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
class xn {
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
        storedUser: Ye._fromJSON(this.auth, r)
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
      return n ? Ye._fromGetAccountInfoResponse(this.auth, n, e) : null;
    }
    return Ye._fromJSON(this.auth, e);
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
      return new xn(Wt(fo), e, r);
    const s = gs(r, e.config.apiKey, e.name);
    let i = null, o = null;
    const a = /* @__PURE__ */ new Set();
    for (const I of n) {
      let A = null;
      try {
        A = await I._get(s);
      } catch {
        a.add(I);
        continue;
      }
      if (A)
        try {
          let D;
          if (typeof A == "string") {
            const L = await Os(e, {
              idToken: A
            }).catch(() => {
            });
            if (!L)
              break;
            D = await Ye._fromGetAccountInfoResponse(e, L, A);
          } else
            D = Ye._fromJSON(e, A);
          i = D, o = I;
          break;
        } catch {
        }
    }
    const c = /* @__PURE__ */ new Set(), l = (await Promise.all(n.map(async (I) => {
      try {
        if (I._probeAvailability) {
          const { available: A, timedOut: D } = await I._probeAvailability();
          if (A)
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
    let f = l[0] || Wt(fo), m = null;
    o && i && (o !== f && (m = i), f = o);
    const E = c.has(f) ? i : null, C = l.filter((I) => I._shouldAllowMigration);
    return !f._shouldAllowMigration || !C.length && !c.has(f) ? new xn(f, e, r, E) : (c.has(f) || (f = C[0], m && await f._set(s, m.toJSON())), await Promise.all(n.map(async (I) => {
      if (I !== f && !a.has(I))
        try {
          await I._remove(s);
        } catch {
        }
    })), new xn(f, e, r, E));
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
  if (Hu(e))
    return "Blackberry";
  if (Bu(e))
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
function Uu(t = Ue()) {
  return /firefox\//i.test(t);
}
function Lu(t = Ue()) {
  const e = t.toLowerCase();
  return e.includes("safari/") && !e.includes("chrome/") && !e.includes("crios/") && !e.includes("android");
}
function Fu(t = Ue()) {
  return /crios\//i.test(t);
}
function $u(t = Ue()) {
  return /iemobile/i.test(t);
}
function ju(t = Ue()) {
  return /android/i.test(t);
}
function Hu(t = Ue()) {
  return /blackberry/i.test(t);
}
function Bu(t = Ue()) {
  return /webos/i.test(t);
}
function qo(t = Ue()) {
  return /iphone|ipad|ipod/i.test(t) || /macintosh/i.test(t) && /mobile/i.test(t);
}
function Um(t = Ue()) {
  return qo(t) && !!window.navigator?.standalone;
}
function Lm() {
  return qp() && document.documentMode === 10;
}
function zu(t = Ue()) {
  return qo(t) || ju(t) || Bu(t) || Hu(t) || /windows phone/i.test(t) || $u(t);
}
function Wu(t, e = []) {
  let n;
  switch (t) {
    case "Browser":
      n = vc(Ue());
      break;
    case "Worker":
      n = `${vc(Ue())}-${t}`;
      break;
    default:
      n = t;
  }
  const r = e.length ? e.join(",") : "FirebaseCore-web";
  return `${n}/JsCore/${er}/${r}`;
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
  return tr(t, "GET", "/v2/passwordPolicy", Wo(t, e));
}
const jm = 6;
class Hm {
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
class Bm {
  constructor(e, n, r, s) {
    this.app = e, this.heartbeatServiceProvider = n, this.appCheckServiceProvider = r, this.config = s, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new wc(this), this.idTokenSubscription = new wc(this), this.beforeStateQueue = new Fm(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Ru, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = { appVerificationDisabledForTesting: !1 }, this.frameworks = [], this.name = e.name, this.clientVersion = s.sdkClientVersion, this._persistenceManagerAvailable = new Promise((i) => this._resolvePersistenceManagerAvailable = i);
  }
  _initializeWithPersistence(e, n) {
    return n && (this._popupRedirectResolver = Wt(n)), this._initializationPromise = this.queue(async () => {
      if (!this._deleted) {
        try {
          this.persistenceManager = await xn.create(this, e);
        } catch (r) {
          ds(`Failed to initialize persistence: ${r}`), this.persistenceManager = await xn.create(this, []);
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
        n && K(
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
      const n = await Os(this, { idToken: e }), r = await Ye._fromGetAccountInfoResponse(this, n, e);
      await this.directlySetCurrentUser(r);
    } catch (n) {
      console.warn("FirebaseServerApp could not login user with provided authIdToken: ", n), await this.directlySetCurrentUser(null);
    }
  }
  async initializeCurrentUser(e) {
    if (it(this.app)) {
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
    return K(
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
      if (Ko(i))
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
    if (it(this.app))
      return Promise.reject(An(this));
    const n = e ? Le(e) : null;
    return n && K(
      n.auth.config.apiKey === this.config.apiKey,
      this,
      "invalid-user-token"
      /* AuthErrorCode.INVALID_AUTH */
    ), this._updateCurrentUser(n && n._clone(this));
  }
  async _updateCurrentUser(e, n = !1) {
    if (!this._deleted)
      return e && K(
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
    return it(this.app) ? Promise.reject(An(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(
      null,
      /* skipBeforeStateCallbacks */
      !0
    ));
  }
  setPersistence(e) {
    return it(this.app) ? Promise.reject(An(this)) : this.queue(async () => {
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
    const e = await $m(this), n = new Hm(e);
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
      K(
        n,
        this,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      ), this.redirectPersistenceManager = await xn.create(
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
      const s = r?.message || String(r), i = Rr(this, "internal-error", `An internal AuthError has occurred: ${s}`);
      throw i.customData = { originalError: r }, i;
    }
    if (!(this._deleted || e !== this.currentUser) && !n.persisted) {
      const r = n.storedUser ?? null;
      r && K(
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
    if (K(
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
    return K(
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
    if (it(this.app) && this.app.settings.appCheckToken)
      return this.app.settings.appCheckToken;
    const e = await this.appCheckServiceProvider.getImmediate({ optional: !0 })?.getToken();
    return e?.error && ds(`Error while retrieving App Check token: ${e.error}`), e?.token;
  }
}
function Jo(t) {
  return Le(t);
}
class wc {
  constructor(e) {
    this.auth = e, this.observer = null, this.addObserver = eg((n) => this.observer = n);
  }
  get next() {
    return K(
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
function Gm() {
  return Yo.gapiScript;
}
function Km(t) {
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
class Gu {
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
async function zn(t, e) {
  return Nm(t, "POST", "/v1/accounts:signInWithIdp", Wo(t, e));
}
const Jm = "http://localhost";
class Pn extends Gu {
  constructor() {
    super(...arguments), this.pendingToken = null;
  }
  /** @internal */
  static _fromParams(e) {
    const n = new Pn(e.providerId, e.signInMethod);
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
    const o = new Pn(r, s);
    return o.idToken = i.idToken || void 0, o.accessToken = i.accessToken || void 0, o.secret = i.secret, o.nonce = i.nonce, o.pendingToken = i.pendingToken || null, o;
  }
  /** @internal */
  _getIdTokenResponse(e) {
    const n = this.buildRequest();
    return zn(e, n);
  }
  /** @internal */
  _linkToIdToken(e, n) {
    const r = this.buildRequest();
    return r.idToken = n, zn(e, r);
  }
  /** @internal */
  _getReauthenticationResolver(e) {
    const n = this.buildRequest();
    return n.autoCreate = !1, zn(e, n);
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
      this.idToken && (n.id_token = this.idToken), this.accessToken && (n.access_token = this.accessToken), this.secret && (n.oauth_token_secret = this.secret), n.providerId = this.providerId, this.nonce && !this.pendingToken && (n.nonce = this.nonce), e.postBody = Hr(n);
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
class tn extends zr {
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
    return Pn._fromParams({
      providerId: tn.PROVIDER_ID,
      signInMethod: tn.FACEBOOK_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return tn.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return tn.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken)
      return null;
    try {
      return tn.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
tn.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
tn.PROVIDER_ID = "facebook.com";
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
    return Pn._fromParams({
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
class nn extends zr {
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
    return Pn._fromParams({
      providerId: nn.PROVIDER_ID,
      signInMethod: nn.GITHUB_SIGN_IN_METHOD,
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
nn.GITHUB_SIGN_IN_METHOD = "github.com";
nn.PROVIDER_ID = "github.com";
class rn extends zr {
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
    return Pn._fromParams({
      providerId: rn.PROVIDER_ID,
      signInMethod: rn.TWITTER_SIGN_IN_METHOD,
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
    if (!e)
      return null;
    const { oauthAccessToken: n, oauthTokenSecret: r } = e;
    if (!n || !r)
      return null;
    try {
      return rn.credential(n, r);
    } catch {
      return null;
    }
  }
}
rn.TWITTER_SIGN_IN_METHOD = "twitter.com";
rn.PROVIDER_ID = "twitter.com";
class Jn {
  constructor(e) {
    this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType;
  }
  static async _fromIdTokenResponse(e, n, r, s = !1) {
    const i = await Ye._fromIdTokenResponse(e, r, s), o = Ec(r);
    return new Jn({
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
    return new Jn({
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
class Ms extends Dt {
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
function Ku(t, e, n, r) {
  return (e === "reauthenticate" ? n._getReauthenticationResolver(t) : n._getIdTokenResponse(t)).catch((i) => {
    throw i.code === "auth/multi-factor-auth-required" ? Ms._fromErrorAndOperation(t, i, e, r) : i;
  });
}
async function Ym(t, e, n = !1) {
  const r = await Pr(t, e._linkToIdToken(t.auth, await t.getIdToken()), n);
  return Jn._forOperation(t, "link", r);
}
async function Xm(t, e, n = !1) {
  const { auth: r } = t;
  if (it(r.app))
    return Promise.reject(An(r));
  const s = "reauthenticate";
  try {
    const i = await Pr(t, Ku(r, s, e, t), n);
    K(
      i.idToken,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const o = Go(i.idToken);
    K(
      o,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const { sub: a } = o;
    return K(
      t.uid === a,
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), Jn._forOperation(t, s, i);
  } catch (i) {
    throw i?.code === "auth/user-not-found" && Yt(
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), i;
  }
}
async function Zm(t, e, n = !1) {
  if (it(t.app))
    return Promise.reject(An(t));
  const r = "signIn", s = await Ku(t, r, e), i = await Jn._fromIdTokenResponse(t, r, s);
  return n || await t._updateCurrentUser(i.user), i;
}
function Qm(t, e, n, r) {
  return Le(t).onAuthStateChanged(e, n, r);
}
function e0(t, e) {
  return Le(t).updateCurrentUser(e);
}
function rs(t) {
  return Le(t).signOut();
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
function hn() {
  return window;
}
function s0(t) {
  hn().location.href = t;
}
new Br(3e4, 6e4);
function Qu(t, e) {
  return e ? Wt(e) : (K(
    t._popupRedirectResolver,
    t,
    "argument-error"
    /* AuthErrorCode.ARGUMENT_ERROR */
  ), t._popupRedirectResolver);
}
class Zo extends Gu {
  constructor(e) {
    super(
      "custom",
      "custom"
      /* ProviderId.CUSTOM */
    ), this.params = e;
  }
  _getIdTokenResponse(e) {
    return zn(e, this._buildIdpRequest());
  }
  _linkToIdToken(e, n) {
    return zn(e, this._buildIdpRequest(n));
  }
  _getReauthenticationResolver(e) {
    return zn(e, this._buildIdpRequest());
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
  return K(
    n,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Xm(n, new Zo(t), t.bypassAuthState);
}
async function a0(t) {
  const { auth: e, user: n } = t;
  return K(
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
const c0 = new Br(2e3, 1e4);
async function l0(t, e, n) {
  if (it(t.app))
    return Promise.reject(et(
      t,
      "operation-not-supported-in-this-environment"
      /* AuthErrorCode.OPERATION_NOT_SUPPORTED */
    ));
  const r = Jo(t);
  vm(t, e, Xo);
  const s = Qu(r, n);
  return new sn(r, "signInViaPopup", e, s).executeNotNull();
}
class sn extends ef {
  constructor(e, n, r, s, i) {
    super(e, n, s, i), this.provider = r, this.authWindow = null, this.pollId = null, this.pollStopped = !1, sn.currentPopupAction && sn.currentPopupAction.cancel(), sn.currentPopupAction = this;
  }
  async executeNotNull() {
    const e = await this.execute();
    return K(
      e,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), e;
  }
  async onExecution() {
    Rn(this.filter.length === 1, "Popup operations only handle one event");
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
      n || this.reject(et(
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
    this.reject(et(
      this.auth,
      "cancelled-popup-request"
      /* AuthErrorCode.EXPIRED_POPUP_REQUEST */
    ));
  }
  cleanUp() {
    this.authWindow && this.authWindow.close(), this.stopPolling(), this.authWindow = null, sn.currentPopupAction === this && (sn.currentPopupAction = null);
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
              this.pollId = null, !this.pollStopped && this.reject(et(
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
sn.currentPopupAction = null;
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
  if (it(t.app))
    return Promise.reject(An(t));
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
      n.onError(et(this.auth, r));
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
  return tr(t, "GET", "/v1/projects", e);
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
const S0 = new Br(3e4, 6e4);
function Ac() {
  const t = hn().___jsl;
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
          Ac(), n(et(
            t,
            "network-request-failed"
            /* AuthErrorCode.NETWORK_REQUEST_FAILED */
          ));
        },
        timeout: S0.get()
      });
    }
    if (hn().gapi?.iframes?.Iframe)
      e(gapi.iframes.getContext());
    else if (hn().gapi?.load)
      r();
    else {
      const s = Km("iframefcb");
      return hn()[s] = () => {
        gapi.load ? r() : n(et(
          t,
          "network-request-failed"
          /* AuthErrorCode.NETWORK_REQUEST_FAILED */
        ));
      }, Wm(`${Gm()}?onload=${s}`).catch((i) => n(i));
    }
  }).catch((e) => {
    throw ys = null, e;
  });
}
let ys = null;
function x0(t) {
  return ys = ys || A0(t), ys;
}
const N0 = new Br(5e3, 15e3), C0 = "__/auth/iframe", R0 = "emulator/auth/iframe", P0 = {
  style: {
    position: "absolute",
    top: "-100px",
    width: "1px",
    height: "1px"
  },
  "aria-hidden": "true",
  tabindex: "-1"
}, k0 = /* @__PURE__ */ new Map([
  ["identitytoolkit.googleapis.com", "p"],
  // production
  ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
  // staging
  ["test-identitytoolkit.sandbox.googleapis.com", "t"]
  // test
]);
function D0(t) {
  const e = t.config;
  K(
    e.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  );
  const n = e.emulator ? zo(e, R0) : `https://${t.config.authDomain}/${C0}`, r = {
    apiKey: e.apiKey,
    appName: t.name,
    v: er
  }, s = k0.get(t.config.apiHost);
  s && (r.eid = s);
  const i = t._getFrameworks();
  return i.length && (r.fw = i.join(",")), `${n}?${Hr(r).slice(1)}`;
}
async function O0(t) {
  const e = await x0(t), n = hn().gapi;
  return K(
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
    const o = et(
      t,
      "network-request-failed"
      /* AuthErrorCode.NETWORK_REQUEST_FAILED */
    ), a = hn().setTimeout(() => {
      i(o);
    }, N0.get());
    function c() {
      hn().clearTimeout(a), s(r);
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
  }, l = Ue().toLowerCase();
  n && (a = Fu(l) ? L0 : n), Uu(l) && (e = e || F0, c.scrollbars = "yes");
  const f = Object.entries(c).reduce((E, [C, I]) => `${E}${C}=${I},`, "");
  if (Um(l) && a !== "_self")
    return j0(e || "", a), new xc(null);
  const m = window.open(e || "", a, f);
  K(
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
const H0 = "__/auth/handler", B0 = "emulator/auth/handler", z0 = encodeURIComponent("fac");
async function Nc(t, e, n, r, s, i) {
  K(
    t.config.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  ), K(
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
    v: er,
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
  return `${W0(t)}?${Hr(a).slice(1)}${l}`;
}
function W0({ config: t }) {
  return t.emulator ? zo(t, B0) : `https://${t.authDomain}/${H0}`;
}
const Mi = "webStorageSupport";
class G0 {
  constructor() {
    this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = Xu, this._completeRedirectFn = m0, this._overrideRedirectResult = d0;
  }
  // Wrapping in async even though we don't await anywhere in order
  // to make sure errors are raised as promise rejections
  async _openPopup(e, n, r, s) {
    Rn(this.eventManagers[e._key()]?.manager, "_initialize() not called before _openPopup()");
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
      return s ? Promise.resolve(s) : (Rn(i, "If manager is not set, promise should be"), i);
    }
    const r = this.initAndGetManager(e);
    return this.eventManagers[n] = { promise: r }, r.catch(() => {
      delete this.eventManagers[n];
    }), r;
  }
  async initAndGetManager(e) {
    const n = await O0(e), r = new _0(e);
    return n.register("authEvent", (s) => (K(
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
const Cc = G0;
var Rc = "@firebase/auth", Pc = "1.13.13";
class K0 {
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
    K(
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
  qn(new Cn(
    "auth",
    (e, { options: n }) => {
      const r = e.getProvider("app").getImmediate(), s = e.getProvider("heartbeat"), i = e.getProvider("app-check-internal"), { apiKey: o, authDomain: a } = r.options;
      K(o && !o.includes(":"), "invalid-api-key", { appName: r.name });
      const c = {
        apiKey: o,
        authDomain: a,
        clientPlatform: t,
        apiHost: "identitytoolkit.googleapis.com",
        tokenApiHost: "securetoken.googleapis.com",
        apiScheme: "https",
        sdkClientVersion: Wu(t)
      }, l = new Bm(r, s, i, c);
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
  })), qn(new Cn(
    "auth-internal",
    (e) => {
      const n = Jo(e.getProvider(
        "auth"
        /* _ComponentName.AUTH */
      ).getImmediate());
      return ((r) => new K0(r))(n);
    },
    "PRIVATE"
    /* ComponentType.PRIVATE */
  ).setInstantiationMode(
    "EXPLICIT"
    /* InstantiationMode.EXPLICIT */
  )), fn(Rc, Pc, q0(t)), fn(Rc, Pc, "esm2020");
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
      const i = et(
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
var kc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
var nf;
(function() {
  var t;
  function e(p, u) {
    function d() {
    }
    d.prototype = u.prototype, p.F = u.prototype, p.prototype = new d(), p.prototype.constructor = p, p.D = function(b, y, v) {
      for (var g = Array(arguments.length - 2), Ie = 2; Ie < arguments.length; Ie++) g[Ie - 2] = arguments[Ie];
      return u.prototype[y].apply(b, g);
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
    let v = p.g[3], g;
    g = u + (v ^ d & (y ^ v)) + b[0] + 3614090360 & 4294967295, u = d + (g << 7 & 4294967295 | g >>> 25), g = v + (y ^ u & (d ^ y)) + b[1] + 3905402710 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = y + (d ^ v & (u ^ d)) + b[2] + 606105819 & 4294967295, y = v + (g << 17 & 4294967295 | g >>> 15), g = d + (u ^ y & (v ^ u)) + b[3] + 3250441966 & 4294967295, d = y + (g << 22 & 4294967295 | g >>> 10), g = u + (v ^ d & (y ^ v)) + b[4] + 4118548399 & 4294967295, u = d + (g << 7 & 4294967295 | g >>> 25), g = v + (y ^ u & (d ^ y)) + b[5] + 1200080426 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = y + (d ^ v & (u ^ d)) + b[6] + 2821735955 & 4294967295, y = v + (g << 17 & 4294967295 | g >>> 15), g = d + (u ^ y & (v ^ u)) + b[7] + 4249261313 & 4294967295, d = y + (g << 22 & 4294967295 | g >>> 10), g = u + (v ^ d & (y ^ v)) + b[8] + 1770035416 & 4294967295, u = d + (g << 7 & 4294967295 | g >>> 25), g = v + (y ^ u & (d ^ y)) + b[9] + 2336552879 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = y + (d ^ v & (u ^ d)) + b[10] + 4294925233 & 4294967295, y = v + (g << 17 & 4294967295 | g >>> 15), g = d + (u ^ y & (v ^ u)) + b[11] + 2304563134 & 4294967295, d = y + (g << 22 & 4294967295 | g >>> 10), g = u + (v ^ d & (y ^ v)) + b[12] + 1804603682 & 4294967295, u = d + (g << 7 & 4294967295 | g >>> 25), g = v + (y ^ u & (d ^ y)) + b[13] + 4254626195 & 4294967295, v = u + (g << 12 & 4294967295 | g >>> 20), g = y + (d ^ v & (u ^ d)) + b[14] + 2792965006 & 4294967295, y = v + (g << 17 & 4294967295 | g >>> 15), g = d + (u ^ y & (v ^ u)) + b[15] + 1236535329 & 4294967295, d = y + (g << 22 & 4294967295 | g >>> 10), g = u + (y ^ v & (d ^ y)) + b[1] + 4129170786 & 4294967295, u = d + (g << 5 & 4294967295 | g >>> 27), g = v + (d ^ y & (u ^ d)) + b[6] + 3225465664 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = y + (u ^ d & (v ^ u)) + b[11] + 643717713 & 4294967295, y = v + (g << 14 & 4294967295 | g >>> 18), g = d + (v ^ u & (y ^ v)) + b[0] + 3921069994 & 4294967295, d = y + (g << 20 & 4294967295 | g >>> 12), g = u + (y ^ v & (d ^ y)) + b[5] + 3593408605 & 4294967295, u = d + (g << 5 & 4294967295 | g >>> 27), g = v + (d ^ y & (u ^ d)) + b[10] + 38016083 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = y + (u ^ d & (v ^ u)) + b[15] + 3634488961 & 4294967295, y = v + (g << 14 & 4294967295 | g >>> 18), g = d + (v ^ u & (y ^ v)) + b[4] + 3889429448 & 4294967295, d = y + (g << 20 & 4294967295 | g >>> 12), g = u + (y ^ v & (d ^ y)) + b[9] + 568446438 & 4294967295, u = d + (g << 5 & 4294967295 | g >>> 27), g = v + (d ^ y & (u ^ d)) + b[14] + 3275163606 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = y + (u ^ d & (v ^ u)) + b[3] + 4107603335 & 4294967295, y = v + (g << 14 & 4294967295 | g >>> 18), g = d + (v ^ u & (y ^ v)) + b[8] + 1163531501 & 4294967295, d = y + (g << 20 & 4294967295 | g >>> 12), g = u + (y ^ v & (d ^ y)) + b[13] + 2850285829 & 4294967295, u = d + (g << 5 & 4294967295 | g >>> 27), g = v + (d ^ y & (u ^ d)) + b[2] + 4243563512 & 4294967295, v = u + (g << 9 & 4294967295 | g >>> 23), g = y + (u ^ d & (v ^ u)) + b[7] + 1735328473 & 4294967295, y = v + (g << 14 & 4294967295 | g >>> 18), g = d + (v ^ u & (y ^ v)) + b[12] + 2368359562 & 4294967295, d = y + (g << 20 & 4294967295 | g >>> 12), g = u + (d ^ y ^ v) + b[5] + 4294588738 & 4294967295, u = d + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ d ^ y) + b[8] + 2272392833 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = y + (v ^ u ^ d) + b[11] + 1839030562 & 4294967295, y = v + (g << 16 & 4294967295 | g >>> 16), g = d + (y ^ v ^ u) + b[14] + 4259657740 & 4294967295, d = y + (g << 23 & 4294967295 | g >>> 9), g = u + (d ^ y ^ v) + b[1] + 2763975236 & 4294967295, u = d + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ d ^ y) + b[4] + 1272893353 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = y + (v ^ u ^ d) + b[7] + 4139469664 & 4294967295, y = v + (g << 16 & 4294967295 | g >>> 16), g = d + (y ^ v ^ u) + b[10] + 3200236656 & 4294967295, d = y + (g << 23 & 4294967295 | g >>> 9), g = u + (d ^ y ^ v) + b[13] + 681279174 & 4294967295, u = d + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ d ^ y) + b[0] + 3936430074 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = y + (v ^ u ^ d) + b[3] + 3572445317 & 4294967295, y = v + (g << 16 & 4294967295 | g >>> 16), g = d + (y ^ v ^ u) + b[6] + 76029189 & 4294967295, d = y + (g << 23 & 4294967295 | g >>> 9), g = u + (d ^ y ^ v) + b[9] + 3654602809 & 4294967295, u = d + (g << 4 & 4294967295 | g >>> 28), g = v + (u ^ d ^ y) + b[12] + 3873151461 & 4294967295, v = u + (g << 11 & 4294967295 | g >>> 21), g = y + (v ^ u ^ d) + b[15] + 530742520 & 4294967295, y = v + (g << 16 & 4294967295 | g >>> 16), g = d + (y ^ v ^ u) + b[2] + 3299628645 & 4294967295, d = y + (g << 23 & 4294967295 | g >>> 9), g = u + (y ^ (d | ~v)) + b[0] + 4096336452 & 4294967295, u = d + (g << 6 & 4294967295 | g >>> 26), g = v + (d ^ (u | ~y)) + b[7] + 1126891415 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = y + (u ^ (v | ~d)) + b[14] + 2878612391 & 4294967295, y = v + (g << 15 & 4294967295 | g >>> 17), g = d + (v ^ (y | ~u)) + b[5] + 4237533241 & 4294967295, d = y + (g << 21 & 4294967295 | g >>> 11), g = u + (y ^ (d | ~v)) + b[12] + 1700485571 & 4294967295, u = d + (g << 6 & 4294967295 | g >>> 26), g = v + (d ^ (u | ~y)) + b[3] + 2399980690 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = y + (u ^ (v | ~d)) + b[10] + 4293915773 & 4294967295, y = v + (g << 15 & 4294967295 | g >>> 17), g = d + (v ^ (y | ~u)) + b[1] + 2240044497 & 4294967295, d = y + (g << 21 & 4294967295 | g >>> 11), g = u + (y ^ (d | ~v)) + b[8] + 1873313359 & 4294967295, u = d + (g << 6 & 4294967295 | g >>> 26), g = v + (d ^ (u | ~y)) + b[15] + 4264355552 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = y + (u ^ (v | ~d)) + b[6] + 2734768916 & 4294967295, y = v + (g << 15 & 4294967295 | g >>> 17), g = d + (v ^ (y | ~u)) + b[13] + 1309151649 & 4294967295, d = y + (g << 21 & 4294967295 | g >>> 11), g = u + (y ^ (d | ~v)) + b[4] + 4149444226 & 4294967295, u = d + (g << 6 & 4294967295 | g >>> 26), g = v + (d ^ (u | ~y)) + b[11] + 3174756917 & 4294967295, v = u + (g << 10 & 4294967295 | g >>> 22), g = y + (u ^ (v | ~d)) + b[2] + 718787259 & 4294967295, y = v + (g << 15 & 4294967295 | g >>> 17), g = d + (v ^ (y | ~u)) + b[9] + 3951481745 & 4294967295, p.g[0] = p.g[0] + u & 4294967295, p.g[1] = p.g[1] + (y + (g << 21 & 4294967295 | g >>> 11)) & 4294967295, p.g[2] = p.g[2] + y & 4294967295, p.g[3] = p.g[3] + v & 4294967295;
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
    if (isNaN(p) || !isFinite(p)) return m;
    if (p < 0) return D(l(-p));
    const u = [];
    let d = 1;
    for (let b = 0; p >= d; b++) u[b] = p / d | 0, d *= 4294967296;
    return new o(u, 0);
  }
  function f(p, u) {
    if (p.length == 0) throw Error("number format error: empty string");
    if (u = u || 10, u < 2 || 36 < u) throw Error("radix out of range: " + u);
    if (p.charAt(0) == "-") return D(f(p.substring(1), u));
    if (p.indexOf("-") >= 0) throw Error('number format error: interior "-" character');
    const d = l(Math.pow(u, 8));
    let b = m;
    for (let v = 0; v < p.length; v += 8) {
      var y = Math.min(8, p.length - v);
      const g = parseInt(p.substring(v, v + y), u);
      y < 8 ? (y = l(Math.pow(u, y)), b = b.j(y).add(l(g))) : (b = b.j(d), b = b.add(l(g)));
    }
    return b;
  }
  var m = c(0), E = c(1), C = c(16777216);
  t = o.prototype, t.m = function() {
    if (A(this)) return -D(this).m();
    let p = 0, u = 1;
    for (let d = 0; d < this.g.length; d++) {
      const b = this.i(d);
      p += (b >= 0 ? b : 4294967296 + b) * u, u *= 4294967296;
    }
    return p;
  }, t.toString = function(p) {
    if (p = p || 10, p < 2 || 36 < p) throw Error("radix out of range: " + p);
    if (I(this)) return "0";
    if (A(this)) return "-" + D(this).toString(p);
    const u = l(Math.pow(p, 6));
    var d = this;
    let b = "";
    for (; ; ) {
      const y = Y(d, u).g;
      d = L(d, y.j(u));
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
  function A(p) {
    return p.h == -1;
  }
  t.l = function(p) {
    return p = L(this, p), A(p) ? -1 : I(p) ? 0 : 1;
  };
  function D(p) {
    const u = p.g.length, d = [];
    for (let b = 0; b < u; b++) d[b] = ~p.g[b];
    return new o(d, ~p.h).add(E);
  }
  t.abs = function() {
    return A(this) ? D(this) : this;
  }, t.add = function(p) {
    const u = Math.max(this.g.length, p.g.length), d = [];
    let b = 0;
    for (let y = 0; y <= u; y++) {
      let v = b + (this.i(y) & 65535) + (p.i(y) & 65535), g = (v >>> 16) + (this.i(y) >>> 16) + (p.i(y) >>> 16);
      b = g >>> 16, v &= 65535, g &= 65535, d[y] = g << 16 | v;
    }
    return new o(d, d[d.length - 1] & -2147483648 ? -1 : 0);
  };
  function L(p, u) {
    return p.add(D(u));
  }
  t.j = function(p) {
    if (I(this) || I(p)) return m;
    if (A(this)) return A(p) ? D(this).j(D(p)) : D(D(this).j(p));
    if (A(p)) return D(this.j(D(p)));
    if (this.l(C) < 0 && p.l(C) < 0) return l(this.m() * p.m());
    const u = this.g.length + p.g.length, d = [];
    for (var b = 0; b < 2 * u; b++) d[b] = 0;
    for (b = 0; b < this.g.length; b++) for (let y = 0; y < p.g.length; y++) {
      const v = this.i(b) >>> 16, g = this.i(b) & 65535, Ie = p.i(y) >>> 16, ht = p.i(y) & 65535;
      d[2 * b + 2 * y] += g * ht, M(d, 2 * b + 2 * y), d[2 * b + 2 * y + 1] += v * ht, M(d, 2 * b + 2 * y + 1), d[2 * b + 2 * y + 1] += g * Ie, M(d, 2 * b + 2 * y + 1), d[2 * b + 2 * y + 2] += v * Ie, M(d, 2 * b + 2 * y + 2);
    }
    for (p = 0; p < u; p++) d[p] = d[2 * p + 1] << 16 | d[2 * p];
    for (p = u; p < 2 * u; p++) d[p] = 0;
    return new o(d, 0);
  };
  function M(p, u) {
    for (; (p[u] & 65535) != p[u]; ) p[u + 1] += p[u] >>> 16, p[u] &= 65535, u++;
  }
  function q(p, u) {
    this.g = p, this.h = u;
  }
  function Y(p, u) {
    if (I(u)) throw Error("division by zero");
    if (I(p)) return new q(m, m);
    if (A(p)) return u = Y(D(p), u), new q(D(u.g), D(u.h));
    if (A(u)) return u = Y(p, D(u)), new q(D(u.g), u.h);
    if (p.g.length > 30) {
      if (A(p) || A(u)) throw Error("slowDivide_ only works with positive integers.");
      for (var d = E, b = u; b.l(p) <= 0; ) d = te(d), b = te(b);
      var y = z(d, 1), v = z(b, 1);
      for (b = z(b, 2), d = z(d, 2); !I(b); ) {
        var g = v.add(b);
        g.l(p) <= 0 && (y = y.add(d), v = g), b = z(b, 1), d = z(d, 1);
      }
      return u = L(p, y.j(u)), new q(y, u);
    }
    for (y = m; p.l(u) >= 0; ) {
      for (d = Math.max(1, Math.floor(p.m() / u.m())), b = Math.ceil(Math.log(d) / Math.LN2), b = b <= 48 ? 1 : Math.pow(2, b - 48), v = l(d), g = v.j(u); A(g) || g.l(p) > 0; ) d -= b, v = l(d), g = v.j(u);
      I(v) && (v = E), y = y.add(v), p = L(p, g);
    }
    return new q(y, p);
  }
  t.B = function(p) {
    return Y(this, p).h;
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
  function te(p) {
    const u = p.g.length + 1, d = [];
    for (let b = 0; b < u; b++) d[b] = p.i(b) << 1 | p.i(b - 1) >>> 31;
    return new o(d, p.h);
  }
  function z(p, u) {
    const d = u >> 5;
    u %= 32;
    const b = p.g.length - d, y = [];
    for (let v = 0; v < b; v++) y[v] = u > 0 ? p.i(v + d) >>> u | p.i(v + d + 1) << 32 - u : p.i(v + d);
    return new o(y, p.h);
  }
  r.prototype.digest = r.prototype.A, r.prototype.reset = r.prototype.u, r.prototype.update = r.prototype.v, o.prototype.add = o.prototype.add, o.prototype.multiply = o.prototype.j, o.prototype.modulo = o.prototype.B, o.prototype.compare = o.prototype.l, o.prototype.toNumber = o.prototype.m, o.prototype.toString = o.prototype.toString, o.prototype.getBits = o.prototype.i, o.fromNumber = l, o.fromString = f, nf = o;
}).apply(typeof kc < "u" ? kc : typeof self < "u" ? self : typeof window < "u" ? window : {});
function Ne(t, e, n, r) {
  if (n === "a" && !r) throw new TypeError("Private accessor was defined without a getter");
  if (typeof e == "function" ? t !== e || !r : !e.has(t)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n === "m" ? r : n === "a" ? r.call(t) : r ? r.value : e.get(t);
}
class $e {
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
$e.UNAUTHENTICATED = new $e(null), // TODO(mikelehen): Look into getting a proper uid-equivalent for
// non-FirebaseAuth providers.
$e.GOOGLE_CREDENTIALS = new $e("google-credentials-uid"), $e.FIRST_PARTY = new $e("first-party-uid"), $e.MOCK_USER = new $e("mock-user");
let nr = "13.5.0";
function Q0(t) {
  nr = t;
}
const kn = new jo("@firebase/firestore");
function ey(t) {
  kn.setLogLevel(t);
}
function Dn(t, ...e) {
  if (kn.logLevel <= se.DEBUG) {
    const n = e.map(Qo);
    kn.debug(`Firestore (${nr}): ${t}`, ...n);
  }
}
function ai(t, ...e) {
  if (kn.logLevel <= se.ERROR) {
    const n = e.map(Qo);
    kn.error(`Firestore (${nr}): ${t}`, ...n);
  }
}
function rf(t, ...e) {
  if (kn.logLevel <= se.WARN) {
    const n = e.map(Qo);
    kn.warn(`Firestore (${nr}): ${t}`, ...n);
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
function ge(t, e, n) {
  let r = "Unexpected state";
  typeof e == "string" ? r = e : n = e, sf(t, r, n);
}
function sf(t, e, n) {
  let r = `FIRESTORE (${nr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;
  if (n !== void 0) try {
    r += " CONTEXT: " + JSON.stringify(n);
  } catch {
    r += " CONTEXT: " + n;
  }
  throw ai(r), new Error(r);
}
function Ke(t, e, n, r) {
  let s = "Unexpected state";
  typeof n == "string" ? s = n : r = n, t || sf(e, s, r);
}
function of(t, e) {
  return t;
}
const O = {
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
class H extends Dt {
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
    e.enqueueRetryable(() => n($e.UNAUTHENTICATED));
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
    return this.auth ? this.auth.getToken().then((e) => e ? (Ke(typeof e.accessToken == "string", 42297, {
      fe: e
    }), new af(e.accessToken, new $e(this.auth.getUid()))) : null) : Promise.resolve(null);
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
    this.he = e, this.de = n, this.me = r, this.type = "FirstParty", this.user = $e.FIRST_PARTY, this.Ee = /* @__PURE__ */ new Map();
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
    e.enqueueRetryable(() => n($e.FIRST_PARTY));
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
    this.Te = n, this.appCheck = null, this.Ie = null, it(e) && e.settings.appCheckToken && (this.Ie = e.settings.appCheckToken), n.onInit((r) => {
      this.appCheck = r;
    });
  }
  getToken() {
    return this.Ie ? Promise.resolve(new Dc(this.Ie)) : this.appCheck ? this.appCheck.getToken().then((e) => e ? (Ke(typeof e.token == "string", 3470, {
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
  constructor(e, n, r, s, i, o, a, c, l, f, m, E, C) {
    this.databaseId = e, this.appId = n, this.persistenceKey = r, this.host = s, this.ssl = i, this.forceLongPolling = o, this.autoDetectLongPolling = a, this.longPollingOptions = c, this.useFetchStreams = l, this.isUsingEmulator = f, this.apiKey = m, this._customHeaders = E, this.grpcFlowControlWindow = C;
  }
}
const ho = "(default)";
class kr {
  constructor(e, n) {
    this.projectId = e, this.database = n || ho;
  }
  static empty() {
    return new kr("", "");
  }
  get isDefaultDatabase() {
    return this.database === ho;
  }
  isEqual(e) {
    return e instanceof kr && e.projectId === this.projectId && e.database === this.database;
  }
}
function cy(t, e) {
  if (!Object.prototype.hasOwnProperty.apply(t.options, ["projectId"])) throw new H(O.INVALID_ARGUMENT, '"projectId" not provided in firebase.initializeApp.');
  return new kr(t.options.projectId, e);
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
function kt(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function ea(t, e) {
  const n = Math.min(t.length, e.length);
  for (let r = 0; r < n; r++) {
    const s = t.charAt(r), i = e.charAt(r);
    if (s !== i) return Ui(s) === Ui(i) ? kt(s, i) : Ui(s) ? 1 : -1;
  }
  return kt(t.length, e.length);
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
class _t {
  constructor(e, n, r) {
    n === void 0 ? n = 0 : n > e.length && ge(637, {
      offset: n,
      range: e.length
    }), r === void 0 ? r = e.length - n : r > e.length - n && ge(1746, {
      length: r,
      range: e.length - n
    }), this.segments = e, this.offset = n, this.len = r;
  }
  get length() {
    return this.len;
  }
  isEqual(e) {
    return _t.comparator(this, e) === 0;
  }
  child(e) {
    const n = this.segments.slice(this.offset, this.limit());
    return e instanceof _t ? e.forEach((r) => {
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
      const i = _t.compareSegments(e.get(s), n.get(s));
      if (i !== 0) return i;
    }
    return kt(e.length, n.length);
  }
  static compareSegments(e, n) {
    const r = _t.isNumericId(e), s = _t.isNumericId(n);
    return r && !s ? -1 : !r && s ? 1 : r && s ? _t.extractNumericId(e).compare(_t.extractNumericId(n)) : ea(e, n);
  }
  // Checks if a segment is a numeric ID (starts with "__id" and ends with "__").
  static isNumericId(e) {
    return e.startsWith("__id") && e.endsWith("__");
  }
  static extractNumericId(e) {
    return nf.fromString(e.substring(4, e.length - 2));
  }
}
class Ae extends _t {
  construct(e, n, r) {
    return new Ae(e, n, r);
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
      if (r.indexOf("//") >= 0) throw new H(O.INVALID_ARGUMENT, `Invalid segment (${r}). Paths must not contain // in them.`);
      n.push(...r.split("/").filter((s) => s.length > 0));
    }
    return new Ae(n);
  }
  static emptyPath() {
    return new Ae([]);
  }
}
const dy = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
let Dr = class $n extends _t {
  construct(e, n, r) {
    return new $n(e, n, r);
  }
  /**
   * Returns true if the string could be used as a segment in a field path
   * without escaping.
   */
  static isValidIdentifier(e) {
    return dy.test(e);
  }
  canonicalString() {
    return this.toArray().map((e) => (e = e.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), $n.isValidIdentifier(e) || (e = "`" + e + "`"), e)).join(".");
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
    return new $n([Oc]);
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
      if (r.length === 0) throw new H(O.INVALID_ARGUMENT, `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
      n.push(r), r = "";
    };
    let o = !1;
    for (; s < e.length; ) {
      const a = e[s];
      if (a === "\\") {
        if (s + 1 === e.length) throw new H(O.INVALID_ARGUMENT, "Path has trailing escape character: " + e);
        const c = e[s + 1];
        if (c !== "\\" && c !== "." && c !== "`") throw new H(O.INVALID_ARGUMENT, "Path has invalid escape sequence: " + e);
        r += c, s += 2;
      } else a === "`" ? (o = !o, s++) : a !== "." || o ? (r += a, s++) : (i(), s++);
    }
    if (i(), o) throw new H(O.INVALID_ARGUMENT, "Unterminated ` in path: " + e);
    return new $n(n);
  }
  static emptyPath() {
    return new $n([]);
  }
};
class Ge {
  constructor(e) {
    this.path = e;
  }
  static fromPath(e) {
    return new Ge(Ae.fromString(e));
  }
  static fromName(e) {
    return new Ge(Ae.fromString(e).popFirst(5));
  }
  static empty() {
    return new Ge(Ae.emptyPath());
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
    return e !== null && Ae.comparator(this.path, e.path) === 0;
  }
  toString() {
    return this.path.toString();
  }
  static comparator(e, n) {
    return Ae.comparator(e.path, n.path);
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
    return new Ge(new Ae(e.slice()));
  }
}
function py(t, e, n) {
  if (!n) throw new H(O.INVALID_ARGUMENT, `Function ${t}() cannot be called with an empty ${e}.`);
}
function Vc(t) {
  if (!Ge.isDocumentKey(t)) throw new H(O.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`);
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
  return typeof t == "function" ? "a function" : ge(12329, {
    type: typeof t
  });
}
function na(t, e) {
  if ("_delegate" in t && // Unwrap Compat types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (t = t._delegate), !(t instanceof e)) {
    if (e.name === t.constructor.name) throw new H(O.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
    {
      const n = ta(t);
      throw new H(O.INVALID_ARGUMENT, `Expected type '${e.name}', but it was: ${n}`);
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
    Dn(Li, `Sending RPC '${e}' ${o}:`, a, r);
    const c = {
      "google-cloud-resource-prefix": this.Pe,
      "x-goog-request-params": this.ye
    };
    this.ge(c, s, i);
    const { host: l } = new URL(a), f = oi(l);
    return this.Fe(e, a, c, r, f).then((m) => (Dn(Li, `Received RPC '${e}' ${o}: `, m), m), (m) => {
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
      return "gl-js/ fire/" + nr;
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
var Mc, Z, Te, jn, po, _s, bs, ur;
function by(t) {
  switch (t) {
    case O.OK:
      return ge(64938);
    case O.CANCELLED:
    case O.UNKNOWN:
    case O.DEADLINE_EXCEEDED:
    case O.RESOURCE_EXHAUSTED:
    case O.INTERNAL:
    case O.UNAVAILABLE:
    // Unauthenticated means something went wrong with our token and we need
    // to retry with new credentials which will happen automatically.
    case O.UNAUTHENTICATED:
      return !1;
    case O.INVALID_ARGUMENT:
    case O.NOT_FOUND:
    case O.ALREADY_EXISTS:
    case O.PERMISSION_DENIED:
    case O.FAILED_PRECONDITION:
    // Aborted might be retried in some scenarios, but that is dependent on
    // the context and should handled individually by the calling code.
    // See https://cloud.google.com/apis/design/errors.
    case O.ABORTED:
    case O.OUT_OF_RANGE:
    case O.UNIMPLEMENTED:
    case O.DATA_LOSS:
      return !0;
    default:
      return ge(15467, {
        code: t
      });
  }
}
function Uc(t) {
  if (t === void 0) return ai("RPC_ERROR", "HTTP error has no status"), O.UNKNOWN;
  switch (t) {
    case 200:
      return O.OK;
    case 400:
      return O.FAILED_PRECONDITION;
    // Other possibilities based on the forward mapping
    // return Code.INVALID_ARGUMENT;
    // return Code.OUT_OF_RANGE;
    case 401:
      return O.UNAUTHENTICATED;
    case 403:
      return O.PERMISSION_DENIED;
    case 404:
      return O.NOT_FOUND;
    case 409:
      return O.ABORTED;
    // Other possibilities:
    // return Code.ALREADY_EXISTS;
    case 416:
      return O.OUT_OF_RANGE;
    case 429:
      return O.RESOURCE_EXHAUSTED;
    case 499:
      return O.CANCELLED;
    case 500:
      return O.UNKNOWN;
    // Other possibilities:
    // return Code.INTERNAL;
    // return Code.DATA_LOSS;
    case 501:
      return O.UNIMPLEMENTED;
    case 503:
      return O.UNAVAILABLE;
    case 504:
      return O.DEADLINE_EXCEEDED;
    default:
      return t >= 200 && t < 300 ? O.OK : t >= 400 && t < 500 ? O.FAILED_PRECONDITION : t >= 500 && t < 600 ? O.INTERNAL : O.UNKNOWN;
  }
}
(Z = Mc || (Mc = {}))[Z.OK = 0] = "OK", Z[Z.CANCELLED = 1] = "CANCELLED", Z[Z.UNKNOWN = 2] = "UNKNOWN", Z[Z.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", Z[Z.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", Z[Z.NOT_FOUND = 5] = "NOT_FOUND", Z[Z.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", Z[Z.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", Z[Z.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", Z[Z.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", Z[Z.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", Z[Z.ABORTED = 10] = "ABORTED", Z[Z.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", Z[Z.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", Z[Z.INTERNAL = 13] = "INTERNAL", Z[Z.UNAVAILABLE = 14] = "UNAVAILABLE", Z[Z.DATA_LOSS = 15] = "DATA_LOSS";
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
      const l = c, f = l?.message, m = l?.cause ? String(l.cause) : void 0, E = (f && m ? `${f} (${m})` : f ?? m) ?? l?.statusText ?? String(c);
      throw new H(Uc(l?.status), `Request failed with error: ${E}`);
    }
    if (!a.ok) {
      let c = await a.json();
      Array.isArray(c) && (c = c[0]);
      const l = c?.error?.message;
      throw new H(Uc(a.status), `Request failed with error: ${l ?? a.statusText}`);
    }
    return a.json();
  }
}
class wy extends Error {
  constructor() {
    super(...arguments), this.name = "Base64DecodeError";
  }
}
class tt {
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
    return new tt(n);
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
    return new tt(n);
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
    return kt(this.binaryString, e.binaryString);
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
tt.EMPTY_BYTE_STRING = new tt("");
class j {
  constructor() {
    this.exponent = 0, this.De = 0n, this.Ne = 0n, // Buffers used internally
    // The order of words in the arrays is big-endian: the highest part is in buff[0] (in buff[1] for
    // buffers of 10 words)
    this.Se = new Array(4).fill(0n), this.Ce = new Array(6).fill(0n), this.Be = new Array(6).fill(0n), this.Qe = new Array(6).fill(0n), this.Oe = new Array(12).fill(0n);
  }
  static Me(e, n) {
    let r = new j();
    return r.parse(e, n), r;
  }
  parse(e, n) {
    n += e.length - 1, // digits is viewed as x.yyy below.
    this.exponent = 0, this.De = 0n, this.Ne = 0n;
    let r = this.Qe, s = this.qe(e, r);
    if (s == 0 && this.isEmpty(r) || (n += s) < j.Le) return;
    if (n > j.Ue) return void (this.exponent = Number(j.$e));
    let i = this.ke(n, r);
    this.je(n, i, r);
  }
  qe(e, n) {
    for (let i = 0; i < 6; i++) n[i] = 0n;
    let r = 0;
    for (; r < e.length && e[r] == 0; ) r += 1;
    if (r == e.length) return 0;
    let s = -r;
    if (e.length - r > j.Ke) {
      let i = e[j.Ke] >= 5, o = new Array(j.Ke).fill(0);
      for (let a = 0; a < j.Ke; a++) o[a] = e[a + r];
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
    let r = n[0] << 31n | n[1] >> 1n, s = Number(r) / j.Ge;
    return Math.floor(Number(e) * j.Je + this.log2(s));
  }
  // Calculates log<sub>2</sub> of the given x
  // @param x argument that can't be 0
  // @return the value of log<sub>2</sub>(x)
  log2(e) {
    return j.He * Math.log(e);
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
    (n += j.tt) <= 0 || (n += this.rt(i), // round up, may require exponent correction
    BigInt(n) >= j.$e ? this.exponent = Number(j.$e) : (this.exponent = Number(n), this.De = (i[0] << 32n) + i[1] & 0xffffffffffffffffn, this.Ne = (i[2] << 32n) + i[3] & 0xffffffffffffffffn));
  }
  // Calculates the required power and returns the result in the quasidecimal format (an array of
  // longs, where result[0] is the decimal exponent of the resulting value, and result[1] --
  // result[3] contain 192 bits of the mantissa divided by ten (so that 8 looks like
  // <pre>{@code {1, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCDL}}}</pre>
  // uses arrays <b><i>buffer4x64B</b>, buffer6x32A, buffer6x32B, buffer12x32</i></b>,
  // @param exp the power to raise 2 to
  // @param power (result) the value of {@code2^exp}
  Ye(e, n) {
    if (e == 0) return void this.nt(j.it[0], n);
    let r = j.it;
    e < 0 && (e = -e, r = j.st);
    let s = j.ot, i = 32, o = !0;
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
        r[i + s + 1] = r[i + s + 1] + (o & j.ht) & 0xffffffffffffffffn, r[i + s] = r[i + s] + (o >> 32n) & 0xffffffffffffffffn;
      }
    for (let s = 11; s >= 1; s--) r[s - 1] = r[s - 1] + (r[s] >> 32n) & 0xffffffffffffffffn, r[s] &= j.ht;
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
        r[a + o + 1] = r[a + o + 1] + (c & j.ht) & 0xffffffffffffffffn, r[a + o] = r[a + o] + (c >> 32n) & 0xffffffffffffffffn;
      }
    for (let o = 11; o >= 1; o--) r[o - 1] = r[o - 1] + (r[o] >> 32n) & 0xffffffffffffffffn, r[o] &= j.ht;
  }
  // Multiplies the unpacked value stored in the given buffer by 10
  // @param buffer contains the unpacked value to multiply (32 least significant bits are used)
  Ze(e) {
    let n = e.length - 1;
    e[0] &= j.ht, e[n] *= 10n;
    for (let r = n - 1; r >= 0; r--) e[r] = 10n * e[r] + (e[r + 1] >> 32n) & 0xffffffffffffffffn, e[r + 1] &= j.ht;
  }
  // Makes sure that the (unpacked) mantissa is normalized,
  // i.e. buff[0] contains 1 in bit 32 (the implied integer part) and higher 32 of mantissa in bits 31..0,
  // and buff[1]..buff[4] contain other 96 bits of mantissa in their lower halves:
  // <pre>0x0000_0001_XXXX_XXXXL, 0x0000_0000_XXXX_XXXXL...</pre>
  // If necessary, divides the mantissa by appropriate power of 2 to make it normal.
  // @param mantissa a buffer containing unpacked mantissa
  // @return if the mantissa was not normal initially, a correction that should be added to the result's exponent, or 0 otherwise
  et(e) {
    let n = 31 - j.Et(e[0]);
    return n != 0 && this.Vt(e, n), n;
  }
  // Rounds up the contents of the unpacked buffer to 128 bits by adding unity one bit lower than
  // the lowest of these 128 bits. If carry propagates up to bit 33 of buff[0], shifts the buffer
  // rightwards to keep it normalized.
  // @param mantissa the buffer to get rounded
  // @return 1 if the buffer was shifted, 0 otherwise
  rt(e) {
    return this.Tt(e, 5, 100n), // to compensate possible inaccuracy
    this.Tt(e, 4, 0x80000000n), (e[0] & j.It << 1n) != 0n ? (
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
    n[0] = e[1] >> 32n, n[1] = e[1] & j.ht, n[2] = e[2] >> 32n, n[3] = e[2] & j.ht, n[4] = e[3] >> 32n, n[5] = e[3] & j.ht;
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
      for (let o = r + 1 - 1; o >= 1; o--) e[o] = e[o] >> i | e[o - 1] << s & j.ht;
      e[0] = e[0] >> i;
    } else if (n < 0) {
      let i = BigInt(-n);
      e[0] = 0xffffffffffffffffn & (e[0] << i | e[1] >> s);
      for (let o = 1; o < r; o++) e[o] = 0xffffffffffffffffn & (e[o] << i & j.ht | e[o + 1] >> s);
      e[r] = e[r] << i & j.ht;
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
    for (let i = s + 1 - 1; i >= 1 && (e[i] & j.It) != 0n; i--) e[i] &= j.ht, e[i - 1] += 1n;
  }
  static Et(e) {
    let n = Number(e >> 32n);
    return n == 0 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e))) : Math.clz32(n);
  }
}
j.Ke = 59, // Max value of the decimal exponent, corresponds to EXPONENT_OF_MAX_VALUE
j.Ue = 646456993, // Min value of the decimal exponent, corresponds to EXPONENT_OF_MIN_NORMAL
j.Le = -646457032, // (2^63) / 10 =~ 9.223372e17
j.Ge = 922337203685477600, // Just for convenience: 0x8000_0000_0000_0000L
j.At = 0x8000000000000000n, // Just for convenience: 0x8000_0000L, 2^31
j.ot = 2147483648, // Just for convenience: 0x0000_0000_FFFF_FFFFL
j.ht = 0x00000000ffffffffn, // Just for convenience: 0xFFFF_FFFF_0000_0000L;
j.It = 0xffffffff00000000n, // Approximate value of log<sub>2</sub>(10)
j.Je = Math.log(10) / Math.log(2), // Approximate value of log<sub>2</sub>(e)
j.He = 1 / Math.log(2), // The value of the exponent (biased) corresponding to {@code 1.0 == 2^0}; equals to 2_147_483_647
// ({@code 0x7FFF_FFFF}).
j.tt = 2147483647, // The value of the exponent (biased), corresponding to {@code Infinity}, {@code _Infinty}, and
// {@code NaN}
j.$e = 0xffffffffn, // An array of positive powers of two, each value consists of 4 longs: decimal exponent and 3 x 64
// bits of mantissa, divided by ten Used to find an arbitrary power of 2 (by powerOfTwo(long exp))
j.it = [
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
j.st = [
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
    return this.Rt - j.tt;
  }
  /** Return true if this {@link Quadruple} is -0 or +0 */
  Pt() {
    return this.Rt === 0 && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is -infinity or +infinity */
  yt() {
    return this.Rt === Ne(F, Te, "f", jn) && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is a NaN. */
  isNaN() {
    return this.Rt === Ne(F, Te, "f", jn) && !(this.De === 0n && this.Ne === 0n);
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
    return (this.negative ? "+" : "-") + Ne(F, Te, "m", po).call(F, this.De) + Ne(F, Te, "m", po).call(F, this.Ne) + "*2^" + this.exponent();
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
      const o = j.Et(s);
      s = o < 63 ? s << BigInt(o + 1) : 0n, i = -o;
    }
    return new F(e < 0, Ne(F, Te, "m", ur).call(F, i - 1023), s, 0n);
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
    for (e[r] === "-" ? (o = !0, r++) : e[r] === "+" && r++; Ne(F, Te, "m", _s).call(F, e, r); ) n[s++] = Ne(F, Te, "m", bs).call(F, e, r++);
    if (e[r] === ".") {
      const c = ++r;
      for (; Ne(F, Te, "m", _s).call(F, e, r); ) n[s++] = Ne(F, Te, "m", bs).call(F, e, r++);
      i = c - r;
    }
    if (e[r] === "e" || e[r] === "E") {
      let c = 0;
      r++;
      let l = 1;
      e[r] === "-" ? (l = -1, r++) : e[r] === "+" && r++;
      const f = r;
      for (; Ne(F, Te, "m", _s).call(F, e, r); ) if (c = 10 * c + Ne(F, Te, "m", bs).call(F, e, r++), r - f > 9) throw new Error("Exponent too large " + e);
      if (r === f) throw new Error("Invalid number " + e);
      i += c * l;
    }
    if (s === 0 || r !== e.length) throw new Error("Invalid number " + e);
    const a = j.Me(n.slice(0, s), i);
    return new F(o, a.exponent, a.De, a.Ne);
  }
}
Te = F, po = function(e) {
  return e.toString(16).padStart(16, "0");
}, _s = function(e, n) {
  const r = e.codePointAt(n);
  return r !== void 0 && r >= 48 && r <= 57;
}, bs = function(e, n) {
  return e.codePointAt(n) - 48;
}, ur = function(e) {
  return e + j.tt;
}, jn = {
  value: Number(j.$e)
}, F.gt = new F(!1, 0, 0n, 0n), F.Ft = new F(!0, 0, 0n, 0n), F.NaN = new F(!1, Ne(F, Te, "f", jn), 1n << 63n, 0n), F.bt = new F(!0, Ne(F, Te, "f", jn), 0n, 0n), F.wt = new F(!1, Ne(F, Te, "f", jn), 0n, 0n), new F(!0, Ne(F, Te, "m", ur).call(F, 63), 0n, 0n), new F(!1, Ne(F, Te, "m", ur).call(F, 0), 0n, 0n), new F(!0, Ne(F, Te, "m", ur).call(F, 0), 0n, 0n);
const Iy = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function Vr(t) {
  if (Ke(!!t, 39018), typeof t == "string") {
    let e = 0;
    const n = Iy.exec(t);
    if (Ke(!!n, 46558, {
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
    seconds: Be(t.seconds),
    nanos: Be(t.nanos)
  };
}
function Be(t) {
  return typeof t == "number" ? t : typeof t == "string" ? Number(t) : 0;
}
function Ls(t) {
  return typeof t == "string" ? tt.fromBase64String(t) : tt.fromUint8Array(t);
}
function qe(t, e) {
  const n = {
    typeString: t
  };
  return e && (n.value = e), n;
}
function Gr(t, e) {
  if (!lf(t)) throw new H(O.INVALID_ARGUMENT, "JSON must be an object");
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
  if (n) throw new H(O.INVALID_ARGUMENT, n);
  return !0;
}
const Lc = -62135596800, Fc = 1e6;
class pe {
  /**
   * Creates a new timestamp with the current date, with millisecond precision.
   *
   * @returns a new timestamp representing the current date.
   */
  static now() {
    return pe.fromMillis(Date.now());
  }
  /**
   * Creates a new timestamp from the given date.
   *
   * @param date - The date to initialize the `Timestamp` from.
   * @returns A new `Timestamp` representing the same point in time as the given
   *     date.
   */
  static fromDate(e) {
    return pe.fromMillis(e.getTime());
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
    return new pe(n, r);
  }
  /**
   * Creates a new timestamp from the given `Temporal.Instant`.
   *
   * @param instant - The `Temporal.Instant` to initialize the `Timestamp` from.
   * @returns A new `Timestamp` representing the same point in time as the given
   *     instant.
   */
  static fromInstant(e) {
    if (!e || typeof e.vt != "bigint") throw new H(O.INVALID_ARGUMENT, "Invalid Temporal.Instant object provided.");
    return pe._fromEpochNanoseconds(e.vt);
  }
  static _fromEpochNanoseconds(e) {
    let n, r;
    if (e >= 0n) n = Number(e / 1000000000n), r = Number(e % 1000000000n);
    else {
      const s = e % 1000000000n;
      s === 0n ? (n = Number(e / 1000000000n), r = 0) : (n = Number(e / 1000000000n - 1n), r = Number(s + 1000000000n));
    }
    return new pe(n, r);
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
    if (this.seconds = e, this.nanoseconds = n, n < 0) throw new H(O.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (n >= 1e9) throw new H(O.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (e < Lc) throw new H(O.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
    if (e >= 253402300800) throw new H(O.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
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
    if (typeof Temporal > "u" || !Temporal.Instant) throw new H(O.FAILED_PRECONDITION, "The Temporal object is not available in the current environment.");
    const e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
    return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e);
  }
  _compareTo(e) {
    return this.seconds === e.seconds ? kt(this.nanoseconds, e.nanoseconds) : kt(this.seconds, e.seconds);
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
      type: pe._jsonSchemaVersion,
      seconds: this.seconds,
      nanoseconds: this.nanoseconds
    };
  }
  /**
   * Builds a `Timestamp` instance from a JSON object created by {@link Timestamp.toJSON}.
   */
  static fromJSON(e) {
    if (Gr(e, pe._jsonSchema)) return new pe(e.seconds, e.nanoseconds);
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
pe._jsonSchemaVersion = "firestore/timestamp/1.0", pe._jsonSchema = {
  type: qe("string", pe._jsonSchemaVersion),
  seconds: qe("number"),
  nanoseconds: qe("number")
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
  return new pe(e.seconds, e.nanos);
}
const hf = "__type__", df = "__vector__", pf = "value", Ty = "server_timestamp", gf = "__min__", ra = "__max__", an = "__regex__", Fs = "pattern", $s = "options", Mr = "__oid__", Kr = "__int__", Yn = "__decimal128__", En = "__request_timestamp__", js = "seconds", Hs = "increment", ci = "__binary__";
var ce, Je;
(Je = ce || (ce = {})).xt = "regexValue", Je.Dt = "bsonObjectIdValue", Je.Nt = "int32Value", Je.St = "decimal128Value", Je.Ct = "bsonTimestampValue", Je.Bt = "bsonBinaryValue", Je.Qt = "minKeyValue", Je.Ot = "maxKeyValue", Je.Mt = "maxValue", Je.qt = "vectorValue", Je.Lt = "serverTimestampValue", Je.Ut = "regularMapValue";
const $c = {
  [df]: ce.qt,
  [ra]: ce.Mt,
  [Ty]: ce.Lt
}, mf = {
  [an]: ce.xt,
  [Mr]: ce.Dt,
  [Kr]: ce.Nt,
  [Yn]: ce.St,
  [En]: ce.Ct,
  [ci]: ce.Bt,
  [gf]: ce.Qt,
  [ra]: ce.Ot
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
  if (!("mapValue" in t)) return ge(28295, {
    value: t
  });
  switch ((function(r) {
    if (!r.mapValue?.fields) return ce.Ut;
    const s = r.mapValue.fields, i = s[hf]?.stringValue;
    if (i && $c[i]) return $c[i];
    if (Or(s) === 1) {
      const o = Object.keys(s);
      return mf[o[0]] ?? ce.Ut;
    }
    return ce.Ut;
  })(t)) {
    case ce.Lt:
      return 6;
    case ce.Mt:
      return 9007199254740991;
    case ce.qt:
      return 14;
    case ce.xt:
      return 12;
    case ce.Dt:
      return 10;
    case ce.Nt:
    case ce.St:
      return 3;
    case ce.Ct:
      return 5;
    case ce.Bt:
      return 8;
    case ce.Qt:
      return 1;
    case ce.Ot:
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
        return Be(i.geoPointValue.latitude) === Be(o.geoPointValue.latitude) && Be(i.geoPointValue.longitude) === Be(o.geoPointValue.longitude);
      })(t, e);
    case 3:
      return (function(i, o, a) {
        if (Xn(i) && Xn(o)) return yf(i, o) === 0;
        if ("integerValue" in i && "integerValue" in o || Bs(i) && Bs(o)) return Ur(i) === Ur(o);
        let c, l;
        return !("doubleValue" in i) || !("doubleValue" in o) ? !1 : (c = Be(i.doubleValue), l = Be(o.doubleValue), c === l ? Us(c) === Us(l) : !!(a === void 0 || a.kt) && isNaN(c) && isNaN(l));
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
      return ge(52216, {
        left: t
      });
  }
}
function Ur(t) {
  let e;
  return e = Bs(t) ? t.mapValue.fields[Kr].integerValue : t.integerValue || t.doubleValue, Be(e);
}
function Sy(t) {
  return t.mapValue.fields[Yn].stringValue;
}
function jc(t, e) {
  if (Xn(t) || Xn(e)) return yf(t, e);
  const n = Ur(t), r = Ur(e);
  return isNaN(n) ? isNaN(r) ? 0 : -1 : isNaN(r) ? 1 : kt(n, r);
}
function yf(t, e) {
  const n = Hc(t), r = Hc(e);
  return n.Pt() && r.Pt() ? 0 : (
    // NaN sorts equal to itself and before any other number.
    n.isNaN() ? r.isNaN() ? 0 : -1 : r.isNaN() ? 1 : n.compareTo(r)
  );
}
function Hc(t) {
  return Xn(t) ? F.fromString(Sy(t)) : F.fromNumber(Ur(t));
}
function Ay(t, e) {
  const n = t.mapValue.fields?.[En].mapValue?.fields?.[js], r = e.mapValue.fields?.[En].mapValue?.fields?.[js], s = t.mapValue.fields?.[En].mapValue?.fields?.[Hs], i = e.mapValue.fields?.[En].mapValue?.fields?.[Hs], o = jc(n, r);
  return o !== 0 ? o : jc(s, i);
}
function Bc(t) {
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
    bytes: tt.fromUint8Array(o)
  };
}
function xy(t, e) {
  const n = Bc(t), r = Bc(e);
  return n.subtype !== r.subtype ? n.subtype < r.subtype ? -1 : 1 : n.bytes.compareTo(r.bytes);
}
function Ny(t, e) {
  const n = t.mapValue.fields, r = n?.[an]?.mapValue?.fields?.[Fs]?.stringValue ?? "", s = n?.[an]?.mapValue?.fields?.[$s]?.stringValue ?? "", i = e.mapValue.fields, o = i?.[an]?.mapValue?.fields?.[Fs]?.stringValue ?? "", a = i?.[an]?.mapValue?.fields?.[$s]?.stringValue ?? "", c = ea(r, o);
  return c !== 0 ? c : kt(s, a);
}
function Cy(t, e) {
  return ea(t.mapValue.fields?.[Mr]?.stringValue ?? "", e.mapValue.fields?.[Mr]?.stringValue ?? "");
}
function Xn(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return Or(e) === 1 && e[Yn] && !!e[Yn].stringValue;
}
function Bs(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return Or(e) === 1 && e[Kr]?.integerValue !== void 0;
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
class ve {
  static fromTimestamp(e) {
    return new ve(e);
  }
  static min() {
    return new ve(new pe(0, 0));
  }
  static max() {
    return new ve(new pe(253402300799, 999999999));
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
    this.comparator = e, this.root = n || Ce.EMPTY;
  }
  // Returns a copy of the map, with the specified key/value added or replaced.
  insert(e, n) {
    return new zs(this.comparator, this.root.insert(e, n, this.comparator).copy(null, null, Ce.BLACK, null, null));
  }
  // Returns a copy of the map, with the specified key removed.
  remove(e) {
    return new zs(this.comparator, this.root.remove(e, this.comparator).copy(null, null, Ce.BLACK, null, null));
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
    if (this.isRed() && this.left.isRed()) throw ge(43730, {
      key: this.key,
      value: this.value
    });
    if (this.right.isRed()) throw ge(14113, {
      key: this.key,
      value: this.value
    });
    const e = this.left.check();
    if (e !== this.right.check()) throw ge(27949);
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
    throw ge(57766);
  }
  get value() {
    throw ge(16141);
  }
  get color() {
    throw ge(16727);
  }
  get left() {
    throw ge(29726);
  }
  get right() {
    throw ge(36894);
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
class On {
  constructor(e) {
    this.fields = e, // TODO(dimond): validation of FieldMask
    // Sort the field mask to support `FieldMask.isEqual()` and assert below.
    e.sort(Dr.comparator);
  }
  static empty() {
    return new On([]);
  }
  /**
   * Returns a new FieldMask object that is the result of adding all the given
   * fields paths to this field mask.
   */
  unionWith(e) {
    let n = new Ws(Dr.comparator);
    for (const r of this.fields) n = n.add(r);
    for (const r of e) n = n.add(r);
    return new On(n.toArray());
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
class Xe {
  constructor(e) {
    this.value = e;
  }
  static empty() {
    return new Xe({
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
    return new Xe(vr(this.value));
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
      ve.min(),
      /* readTime */
      ve.min(),
      /* createTime */
      ve.min(),
      Xe.empty(),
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
      ve.min(),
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
      ve.min(),
      /* createTime */
      ve.min(),
      Xe.empty(),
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
      ve.min(),
      /* createTime */
      ve.min(),
      Xe.empty(),
      2
      /* DocumentState.HAS_COMMITTED_MUTATIONS */
    );
  }
  /**
   * Changes the document type to indicate that it exists and that its version
   * and data are known.
   */
  convertToFoundDocument(e, n) {
    return !this.createTime.isEqual(ve.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = n, this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it doesn't exist at the given
   * version.
   */
  convertToNoDocument(e) {
    return this.version = e, this.documentType = 2, this.data = Xe.empty(), this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it exists at a given version but
   * that its data is not known (e.g. a document that was updated without a known
   * base document).
   */
  convertToUnknownDocument(e) {
    return this.version = e, this.documentType = 3, this.data = Xe.empty(), this.documentState = 2, this;
  }
  setHasCommittedMutations() {
    return this.documentState = 2, this;
  }
  setHasLocalMutations() {
    return this.documentState = 1, this.version = ve.min(), this;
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
class Ry {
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
class ky extends li {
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
class Ht {
  constructor(e, n) {
    this.updateTime = e, this.exists = n;
  }
  /** Creates a new empty Precondition. */
  static none() {
    return new Ht();
  }
  /** Creates a new Precondition with an exists flag. */
  static exists(e) {
    return new Ht(void 0, e);
  }
  /** Creates a new Precondition based on a version a document exists at. */
  static updateTime(e) {
    return new Ht(e);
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
  return Ke(!!t, 49232), ve.fromTimestamp((function(n) {
    const r = Vr(n);
    return new pe(r.seconds, r.nanos);
  })(t));
}
function Ef(t, e) {
  return _o(t, e).canonicalString();
}
function _o(t, e) {
  const n = (function(s) {
    return new Ae(["projects", s.projectId, "databases", s.database]);
  })(t).child("documents");
  return e === void 0 ? n : n.child(e);
}
function Gs(t, e) {
  return Ef(t.databaseId, e.path);
}
function Gc(t, e) {
  const n = (function(s) {
    const i = Ae.fromString(s);
    return Ke(Tf(i), 10190, {
      key: i.toString()
    }), i;
  })(e);
  if (n.get(1) !== t.databaseId.projectId) throw new H(O.INVALID_ARGUMENT, "Tried to deserialize key from different project: " + n.get(1) + " vs " + t.databaseId.projectId);
  if (n.get(3) !== t.databaseId.database) throw new H(O.INVALID_ARGUMENT, "Tried to deserialize key from different database: " + n.get(3) + " vs " + t.databaseId.database);
  return new Ge((function(s) {
    return Ke(s.length > 4 && s.get(4) === "documents", 29091, {
      key: s.toString()
    }), s.popFirst(5);
  })(n));
}
function Kc(t, e, n) {
  return {
    name: Gs(t, e),
    fields: n.value.mapValue.fields
  };
}
function $y(t, e) {
  return "found" in e ? (function(r, s) {
    Ke(!!s.found, 43571), s.found.name, s.found.updateTime;
    const i = Gc(r, s.found.name), o = $i(s.found.updateTime), a = s.found.createTime ? $i(s.found.createTime) : ve.min(), c = new Xe({
      mapValue: {
        fields: s.found.fields
      }
    });
    return Ft.newFoundDocument(i, o, a, c);
  })(t, e) : "missing" in e ? (function(r, s) {
    Ke(!!s.missing, 3894), Ke(!!s.readTime, 22933);
    const i = Gc(r, s.missing), o = $i(s.readTime);
    return Ft.newNoDocument(i, o);
  })(t, e) : ge(7234, {
    result: e
  });
}
function jy(t, e) {
  let n;
  if (e instanceof vf) n = {
    update: Kc(t, e.key, e.value)
  };
  else if (e instanceof wf) n = {
    delete: Gs(t, e.key)
  };
  else if (e instanceof ia) n = {
    update: Kc(t, e.key, e.data),
    updateMask: Hy(e.fieldMask)
  };
  else {
    if (!(e instanceof If)) return ge(16599, {
      Yt: e.type
    });
    n = {
      verify: Gs(t, e.key)
    };
  }
  return e.fieldTransforms.length > 0 && (n.updateTransforms = e.fieldTransforms.map((r) => (function(i, o) {
    const a = o.transform;
    if (a instanceof bf) return {
      fieldPath: o.field.canonicalString(),
      setToServerValue: "REQUEST_TIME"
    };
    if (a instanceof ky) return {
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
    throw ge(20930, {
      transform: o.transform
    });
  })(0, r))), e.precondition.isNone || (n.currentDocument = (function(s, i) {
    return i.updateTime !== void 0 ? {
      updateTime: Fy(s, i.updateTime)
    } : i.exists !== void 0 ? {
      exists: i.exists
    } : ge(27497);
  })(t, e.precondition)), n;
}
function Hy(t) {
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
class By {
}
class zy extends By {
  constructor(e, n, r, s) {
    super(), this.authCredentials = e, this.appCheckCredentials = n, this.connection = r, this.serializer = s, this.Zt = !1;
  }
  er() {
    if (this.Zt) throw new H(O.FAILED_PRECONDITION, "The client has already been terminated.");
  }
  /** Invokes the provided RPC with auth and AppCheck tokens. */
  be(e, n, r, s) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([i, o]) => this.connection.be(e, _o(n, r), s, i, o)).catch((i) => {
      throw i.name === "FirebaseError" ? (i.code === O.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), i) : new H(O.UNKNOWN, i.toString());
    });
  }
  /** Invokes the provided RPC with streamed results with auth and AppCheck tokens. */
  ve(e, n, r, s, i) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([o, a]) => this.connection.ve(e, _o(n, r), s, o, a, i)).catch((o) => {
      throw o.name === "FirebaseError" ? (o.code === O.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), o) : new H(O.UNKNOWN, o.toString());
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
  await n.be("Commit", n.serializer.databaseId, Ae.emptyPath(), r);
}
async function Af(t, e) {
  const n = of(t), r = {
    documents: e.map((a) => Gs(n.serializer, a))
  }, s = await n.ve("BatchGetDocuments", n.serializer.databaseId, Ae.emptyPath(), r, e.length), i = /* @__PURE__ */ new Map();
  s.forEach((a) => {
    const c = $y(n.serializer, a);
    i.set(c.key.toString(), c);
  });
  const o = [];
  return e.forEach((a) => {
    const c = i.get(a.toString());
    Ke(!!c, 55234, {
      key: a
    }), o.push(c);
  }), o;
}
const xf = "ComponentProvider", wr = /* @__PURE__ */ new Map();
function Nf(t) {
  if (t._terminated) throw new H(O.FAILED_PRECONDITION, "The client has already been terminated.");
  if (!wr.has(t)) {
    Dn(xf, "Initializing Datastore");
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
const Gy = 1048576, Cf = "firestore.googleapis.com", qc = !0;
class Jc {
  constructor(e) {
    if (e.host === void 0) {
      if (e.ssl !== void 0) throw new H(O.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set");
      this.host = Cf, this.ssl = qc;
    } else this.host = e.host, this.ssl = e.ssl ?? qc;
    if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = {
      ...e._customHeaders
    }), e.cacheSizeBytes === void 0) this.cacheSizeBytes = 41943040;
    else {
      if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < Gy) throw new H(O.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
      this.cacheSizeBytes = e.cacheSizeBytes;
    }
    if ((function(r, s, i, o) {
      if (s === !0 && o === !0) throw new H(O.INVALID_ARGUMENT, `${r} and ${i} cannot be used together.`);
    })("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = !1 : e.experimentalAutoDetectLongPolling === void 0 ? this.experimentalAutoDetectLongPolling = !0 : (
      // For backwards compatibility, coerce the value to boolean even though
      // the TypeScript compiler has narrowed the type to boolean already.
      // noinspection PointlessBooleanExpressionJS
      this.experimentalAutoDetectLongPolling = !!e.experimentalAutoDetectLongPolling
    ), this.experimentalLongPollingOptions = uf(e.experimentalLongPollingOptions ?? {}), (function(r) {
      if (r.timeoutSeconds !== void 0) {
        if (isNaN(r.timeoutSeconds)) throw new H(O.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);
        if (r.timeoutSeconds < 5) throw new H(O.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);
        if (r.timeoutSeconds > 30) throw new H(O.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`);
      }
    })(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== void 0) {
      if (typeof e.grpcFlowControlWindow != "number" || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e.grpcFlowControlWindow)) throw new H(O.INVALID_ARGUMENT, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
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
    if (!this._app) throw new H(O.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return this._terminateTask !== "notTerminated";
  }
  _setSettings(e) {
    if (this._settingsFrozen) throw new H(O.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
    this._settings = new Jc(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = (function(r) {
      if (!r) return new ty();
      switch (r.type) {
        case "firstParty":
          return new iy(r.sessionIndex || "0", r.iamToken || null, r.authTokenFactory || null);
        case "provider":
          return r.client;
        default:
          throw new H(O.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type");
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
      r && (Dn(xf, "Removing Datastore"), wr.delete(n), r.terminate());
    })(this), Promise.resolve();
  }
}
function Ky(t, e) {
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
    if (typeof r.mockUserToken == "string") l = r.mockUserToken, f = $e.MOCK_USER;
    else {
      l = Bp(r.mockUserToken, t._app?.options.projectId);
      const m = r.mockUserToken.sub || r.mockUserToken.user_id;
      if (!m) throw new H(O.INVALID_ARGUMENT, "mockUserToken must contain 'sub' or 'user_id' field!");
      f = new $e(m);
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
class Pe {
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
    return new Pe(this.firestore, e, this._key);
  }
  /**
   * Returns a JSON-serializable representation of this `DocumentReference` instance.
   *
   * @returns a JSON representation of this object.
   */
  toJSON() {
    return {
      type: Pe._jsonSchemaVersion,
      referencePath: this._key.toString()
    };
  }
  static fromJSON(e, n, r) {
    if (Gr(n, Pe._jsonSchema)) return new Pe(e, r || null, new Ge(Ae.fromString(n.referencePath)));
  }
}
Pe._jsonSchemaVersion = "firestore/documentReference/1.0", Pe._jsonSchema = {
  type: qe("string", Pe._jsonSchemaVersion),
  referencePath: qe("string")
};
class Lr extends aa {
  /** @hideconstructor */
  constructor(e, n, r) {
    super(e, n, (function(i) {
      return new Ry(i);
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
    return e.isEmpty() ? null : new Pe(
      this.firestore,
      /* converter= */
      null,
      new Ge(e)
    );
  }
  withConverter(e) {
    return new Lr(this.firestore, e, this._path);
  }
}
function Rf(t, e, ...n) {
  if (t = Le(t), // We allow omission of 'pathString' but explicitly prohibit passing in both
  // 'undefined' and 'null'.
  arguments.length === 1 && (e = uy.newId()), py("doc", "path", e), t instanceof fi) {
    const r = Ae.fromString(e, ...n);
    return Vc(r), new Pe(
      t,
      /* converter= */
      null,
      new Ge(r)
    );
  }
  {
    if (!(t instanceof Pe || t instanceof Lr)) throw new H(O.INVALID_ARGUMENT, "Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const r = t._path.child(Ae.fromString(e, ...n));
    return Vc(r), new Pe(t.firestore, t instanceof Lr ? t.converter : null, new Ge(r));
  }
}
class ze {
  /** @hideconstructor */
  constructor(e, n = 0) {
    if (this.subtype = n, !Number.isInteger(n) || n < 0 || n > 255) throw new H(O.INVALID_ARGUMENT, "The subtype for Bytes must be a value in the inclusive [0, 255] range.");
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
      return new ze(tt.fromBase64String(e), n);
    } catch (r) {
      throw new H(O.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + r);
    }
  }
  /**
   * Creates a new `Bytes` object from the given Uint8Array.
   *
   * @param array - The Uint8Array used to create the `Bytes` object.
   * @param subtype - Optional subtype value.
   */
  static fromUint8Array(e, n = 0) {
    return new ze(tt.fromUint8Array(e), n);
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
      type: ze._jsonSchemaVersion,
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
    if (Gr(e, ze._jsonSchema)) {
      const n = e.subtype ?? 0;
      return ze.fromBase64String(e.bytes, n);
    }
  }
}
ze._jsonSchemaVersion = "firestore/bytes/1.0", ze._jsonSchema = {
  type: qe("string", ze._jsonSchemaVersion),
  bytes: qe("string"),
  subtype: {
    ...qe("number"),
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
    for (let n = 0; n < e.length; ++n) if (e[n].length === 0) throw new H(O.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty.");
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
class hi {
  /**
   * @param _methodName - The public API endpoint that returns this class.
   * @hideconstructor
   */
  constructor(e) {
    this._methodName = e;
  }
}
class St {
  /**
   * Creates a new immutable `GeoPoint` object with the provided latitude and
   * longitude values.
   * @param latitude - The latitude as number between -90 and 90.
   * @param longitude - The longitude as number between -180 and 180.
   */
  constructor(e, n) {
    if (!isFinite(e) || e < -90 || e > 90) throw new H(O.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e);
    if (!isFinite(n) || n < -180 || n > 180) throw new H(O.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + n);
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
    return kt(this._lat, e._lat) || kt(this._long, e._long);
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
      type: St._jsonSchemaVersion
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
    if (Gr(e, St._jsonSchema)) return new St(e.latitude, e.longitude);
  }
}
St._jsonSchemaVersion = "firestore/geoPoint/1.0", St._jsonSchema = {
  type: qe("string", St._jsonSchemaVersion),
  latitude: qe("number"),
  longitude: qe("number")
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
class Gt {
  constructor() {
    this.type = "MaxKey";
  }
  static instance() {
    return Gt.MAX_KEY_VALUE_INSTANCE || (Gt.MAX_KEY_VALUE_INSTANCE = new Gt()), Gt.MAX_KEY_VALUE_INSTANCE;
  }
}
Gt.MAX_KEY_VALUE_INSTANCE = null;
class Kt {
  constructor() {
    this.type = "MinKey";
  }
  static instance() {
    return Kt.MIN_KEY_VALUE_INSTANCE || (Kt.MIN_KEY_VALUE_INSTANCE = new Kt()), Kt.MIN_KEY_VALUE_INSTANCE;
  }
}
Kt.MIN_KEY_VALUE_INSTANCE = null;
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
class ct {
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
      type: ct._jsonSchemaVersion,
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
    if (Gr(e, ct._jsonSchema)) {
      if (Array.isArray(e.vectorValues) && e.vectorValues.every((n) => typeof n == "number")) return new ct(e.vectorValues);
      throw new H(O.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array");
    }
  }
}
ct._jsonSchemaVersion = "firestore/vectorValue/1.0", ct._jsonSchema = {
  type: qe("string", ct._jsonSchemaVersion),
  vectorValues: qe("object")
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
function kf(t) {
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
      throw ge(40011, {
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
    if (kf(this.dataSource) && Jy.test(e)) throw this.createError('Document fields cannot begin and end with "__"');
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
  if (i.merge) c = new On(o.fieldMask), l = o.fieldTransforms;
  else if (i.mergeFields) {
    const f = [];
    for (const m of i.mergeFields) {
      const E = Ks(e, m, n);
      if (!o.contains(E)) throw new H(O.INVALID_ARGUMENT, `Field '${E}' is specified in your field mask but missing from your input data.`);
      Uf(f, E) || f.push(E);
    }
    c = new On(f), l = o.fieldTransforms.filter((m) => c.covers(m.field));
  } else c = null, l = o.fieldTransforms;
  return new Yy(new Xe(a), c, l);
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
  const i = [], o = Xe.empty();
  Wr(r, (c, l) => {
    const f = Mf(e, c, n);
    l = Le(l);
    const m = s.childContextForFieldPath(f);
    if (l instanceof di)
      i.push(f);
    else {
      const E = pi(l, m);
      E != null && (i.push(f), o.set(f, E));
    }
  });
  const a = new On(i);
  return new Pf(o, a, s.fieldTransforms);
}
function t_(t, e, n, r, s, i) {
  const o = t.createContext(1, e, n), a = [Ks(e, r, n)], c = [s];
  if (i.length % 2 != 0) throw new H(O.INVALID_ARGUMENT, `Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);
  for (let E = 0; E < i.length; E += 2) a.push(Ks(e, i[E])), c.push(i[E + 1]);
  const l = [], f = Xe.empty();
  for (let E = a.length - 1; E >= 0; --E) if (!Uf(l, a[E])) {
    const C = a[E];
    let I = c[E];
    I = Le(I);
    const A = o.childContextForFieldPath(C);
    if (I instanceof di)
      l.push(C);
    else {
      const D = pi(I, A);
      D != null && (l.push(C), f.set(C, D));
    }
  }
  const m = new On(l);
  return new Pf(f, m, o.fieldTransforms);
}
function pi(t, e, n) {
  if (Vf(
    // Unwrap the API type from the Compat SDK. This will return the API type
    // from firestore-exp.
    t = Le(t)
  )) return ma("Unsupported field value:", e, t), Df(t, e);
  if (t instanceof hi)
    return (function(s, i) {
      if (!kf(i.dataSource)) throw i.createError(`${s._methodName}() can only be used with update() and set()`);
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
    if ((s = Le(s)) === null) return {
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
      const a = pe.fromDate(s);
      return {
        timestampValue: ws(i.serializer, a)
      };
    }
    if (s instanceof pe) {
      const a = new pe(s.seconds, 1e3 * Math.floor(s.nanoseconds / 1e3));
      return {
        timestampValue: ws(i.serializer, a)
      };
    }
    if (Of(s)) {
      const a = pe.fromInstant(s), c = new pe(a.seconds, 1e3 * Math.floor(a.nanoseconds / 1e3));
      return {
        timestampValue: ws(i.serializer, c)
      };
    }
    if (s instanceof St) return {
      geoPointValue: {
        latitude: s.latitude,
        longitude: s.longitude
      }
    };
    if (s instanceof ze) return s.subtype === 0 ? {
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
                bytesValue: Wc(c, tt.fromUint8Array(m))
              }
            }
          }
        };
      })(i.serializer, s)
    );
    if (s instanceof Pe) {
      const a = i.databaseId, c = s.firestore._databaseId;
      if (!c.isEqual(a)) throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${a.projectId}/${a.database}`);
      return {
        referenceValue: Ef(s.firestore._databaseId || i.databaseId, s._key.path)
      };
    }
    if (s instanceof ct)
      return (function(c, l) {
        const f = c instanceof ct ? c.toArray() : c;
        return {
          mapValue: {
            fields: {
              [hf]: {
                stringValue: df
              },
              [pf]: {
                arrayValue: {
                  values: f.map((E) => {
                    if (typeof E != "number") throw l.createError("VectorValues must only contain numeric values.");
                    return _f(l.serializer, E);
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
            [an]: {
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
            [Kr]: vs(c.value)
          }
        }
      };
    })(s);
    if (s instanceof fa) return (function(c) {
      return {
        mapValue: {
          fields: {
            [Yn]: {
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
            [En]: {
              mapValue: {
                fields: {
                  [js]: vs(c.seconds),
                  [Hs]: vs(c.increment)
                }
              }
            }
          }
        }
      };
    })(s);
    if (s instanceof Kt) return (function() {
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
    if (s instanceof Gt) return (function() {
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
  return !(typeof t != "object" || t === null || t instanceof Array || t instanceof Date || t instanceof pe || t instanceof St || t instanceof ze || t instanceof Pe || t instanceof hi || t instanceof ct || t instanceof Kt || t instanceof Gt || t instanceof ha || t instanceof fa || t instanceof da || t instanceof la || t instanceof ua || Of(t) || Sf(t));
}
function ma(t, e, n) {
  if (!Vf(n) || !lf(n)) {
    const r = ta(n);
    throw r === "an object" ? e.createError(t + " a custom object") : e.createError(t + " " + r);
  }
}
function Ks(t, e, n) {
  if (
    // If required, replace the FieldPath Compat class with the firestore-exp
    // FieldPath.
    (e = Le(e)) instanceof ca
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
  return (i || o) && (c += " (found", i && (c += ` in field ${r}`), o && (c += ` in document ${s}`), c += ")"), new H(O.INVALID_ARGUMENT, a + t + c);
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
    return new Pe(this._firestore, this._converter, this._key);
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
      const n = this._document.data.field(Ks("DocumentSnapshot.get", e));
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
          if (Bs(e)) return this.convertToInt32Value(e.mapValue);
          if (Xn(e)) return this.convertToDecimal128Value(e.mapValue);
        }
        return Be(e.integerValue || e.doubleValue);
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
        return Gt.instance();
      case 1:
        return Kt.instance();
      default:
        throw ge(62114, {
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
    const n = e.fields?.[pf].arrayValue?.values?.map((r) => Be(r.doubleValue));
    return new ct(n);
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
    return new ze(tt.fromUint8Array(o), i);
  }
  convertToBsonTimestamp(e) {
    const n = e.fields?.[En], r = Number(n?.mapValue?.fields?.[js]?.integerValue), s = Number(n?.mapValue?.fields?.[Hs]?.integerValue);
    return new ua(r, s);
  }
  convertToRegexValue(e) {
    const n = e.fields?.[an]?.mapValue?.fields?.[Fs]?.stringValue ?? "", r = e.fields?.[an]?.mapValue?.fields?.[$s]?.stringValue ?? "";
    return new da(n, r);
  }
  convertToInt32Value(e) {
    const n = Number(e.fields?.[Kr]?.integerValue);
    return new ha(n);
  }
  convertToDecimal128Value(e) {
    const n = e.fields?.[Yn]?.stringValue ?? "";
    return new fa(n);
  }
  convertGeoPoint(e) {
    return new St(Be(e.latitude), Be(e.longitude));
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
    return new pe(n.seconds, n.nanos);
  }
  convertDocumentKey(e, n) {
    const r = Ae.fromString(e);
    Ke(Tf(r), 9688, {
      name: e
    });
    const s = new kr(r.get(1), r.get(3)), i = new Ge(r.popFirst(5));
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
    return new ze(e);
  }
  convertReference(e) {
    const n = this.convertDocumentKey(e, this.firestore._databaseId);
    return new Pe(
      this.firestore,
      /* converter= */
      null,
      n
    );
  }
}
function o_(t) {
  const e = Nf((t = na(t, Pe)).firestore), n = new Lf(t.firestore);
  return Af(e, [t._key]).then((r) => {
    Ke(r.length === 1, 15618);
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
    s > 0 && Dn("ExponentialBackoff", `Backing off for ${s} ms (base delay: ${this.u} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`), this.l = this.t.enqueueAfterDelay(this.timerId, s, () => (this._ = Date.now(), e())), // Apply backoff factor to determine next delay and ensure it is within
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
  if ((t = Le(t)).firestore !== e) throw new H(O.INVALID_ARGUMENT, "Provided document reference is from a different Firestore instance.");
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
    if (this.ensureCommitNotCalled(), this.mutations.length > 0) throw this.lastTransactionError = new H(O.INVALID_ARGUMENT, "Firestore transactions require all reads to be executed before all writes."), this.lastTransactionError;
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
      const s = Ge.fromPath(r);
      this.mutations.push(new If(s, this.precondition(s)));
    }), await Wy(this.datastore, this.mutations), this.committed = !0;
  }
  recordVersion(e) {
    let n;
    if (e.isFoundDocument()) n = e.version;
    else {
      if (!e.isNoDocument()) throw ge(50498, {
        R: e.constructor.name
      });
      n = ve.min();
    }
    const r = this.readVersions.get(e.key.toString());
    if (r) {
      if (!n.isEqual(r))
        throw new H(O.ABORTED, "Document version changed between two reads.");
    } else this.readVersions.set(e.key.toString(), n);
  }
  /**
   * Returns the version of this document when it was read in this transaction,
   * as a precondition, or no precondition if it was not read.
   */
  precondition(e) {
    const n = this.readVersions.get(e.toString());
    return !this.writtenDocs.has(e.toString()) && n ? n.isEqual(ve.min()) ? Ht.exists(!1) : Ht.updateTime(n) : Ht.none();
  }
  /**
   * Returns the precondition for a document if the operation is an update.
   */
  preconditionForUpdate(e) {
    const n = this.readVersions.get(e.toString());
    if (!this.writtenDocs.has(e.toString()) && n) {
      if (n.isEqual(ve.min()))
        throw new H(O.INVALID_ARGUMENT, "Can't update a document that doesn't exist.");
      return Ht.updateTime(n);
    }
    return Ht.exists(!0);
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
    this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new H(O.CANCELLED, "Operation cancelled" + (e ? ": " + e : ""))));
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
      r && Dn(Xc, "Visibility state changed to " + r.visibilityState), this.P.T();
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
        Dn(Xc, "Operation failed with retryable error: " + e);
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
    this.S && ge(47125, {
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
      if (!s || s.length !== 1) return ge(24041);
      const i = s[0];
      if (i.isFoundDocument()) return new Js(this._firestore, r, i.key, i, n.converter);
      if (i.isNoDocument()) return new Js(this._firestore, r, n._key, null, n.converter);
      throw ge(18433, {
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
    return o = typeof (n = Le(n)) == "string" || n instanceof ca ? t_(this._dataReader, "Transaction.update", i._key, n, r, s) : e_(this._dataReader, "Transaction.update", i._key, n), this._transaction.update(i._key, o), this;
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
    if (a.maxAttempts < 1) throw new H(O.INVALID_ARGUMENT, "Max attempts must be at least 1");
  })(s);
  const i = new ya();
  return new l_((function() {
    return new u_();
  })(), r, s, (o) => e(new f_(t, o)), i).V(), i.promise;
}
(function() {
  Q0(`${er}_lite`), qn(new Cn("firestore/lite", (e, { instanceIdentifier: n, options: r }) => {
    const s = e.getProvider("app").getImmediate(), i = new fi(new ry(e.getProvider("auth-internal")), new oy(s, e.getProvider("app-check-internal")), cy(s, n), s);
    return r && i._setSettings(r), i;
  }, "PUBLIC").setMultipleInstances(!0)), // RUNTIME_ENV and BUILD_TARGET are replaced by real values during the compilation
  fn("firestore-lite", Yc, ""), fn("firestore-lite", Yc, "esm2020");
})();
const Is = () => ({ uid: "", revision: "" });
function on(t) {
  const e = t.trim().replace(/[０-９]/g, (n) => String.fromCharCode(n.charCodeAt(0) - 65248));
  return /^[1-9][0-9]{8,9}$/.test(e) ? e : "";
}
function h_(t) {
  if (!t || typeof t != "object") return null;
  const { apiKey: e, authDomain: n, projectId: r, appId: s } = t;
  return [e, n, r, s].some((i) => typeof i != "string") || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(r) || r.startsWith("demo-") || n !== r + ".firebaseapp.com" || !/^[A-Za-z0-9_-]{20,128}$/.test(e) || !/^1:[0-9]+:web:[a-f0-9]+$/i.test(s) ? null : { apiKey: e, authDomain: n, projectId: r, appId: s };
}
function Hf(t, e) {
  if (t.uid !== e.uid || t.revision !== e.revision)
    throw Object.assign(new Error("Link changed"), { code: "link/conflict" });
}
function Un(t) {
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
function At(t) {
  return Object.assign(new Error(t), { code: t });
}
function ba(t, e) {
  if (!t || t !== e || on(t) !== t)
    throw At("sync/unlinked");
}
function Bf(t, e) {
  if (ba(e, e), typeof t != "string") throw At("sync/invalid");
  if (t.length > Qc || new TextEncoder().encode(t).length > Qc)
    throw At("sync/size");
  try {
    const n = JSON.parse(t);
    if (n?.version === 2 && n.scope === e && Array.isArray(n.items) && n.items.length <= 1e4 && JSON.stringify({ version: 2, scope: e, items: n.items }) === t)
      return n.items.length;
  } catch {
  }
  throw At("sync/invalid");
}
function el(t, e) {
  if (t?.revision !== e?.revision || t?.stamp !== e?.stamp)
    throw At("sync/conflict");
}
function zf(t) {
  return t.seconds + "." + t.nanoseconds;
}
function bo(t) {
  if (!t.exists()) return Is();
  const e = t.data(), n = e.updatedAt;
  if (typeof e.genshinUid != "string" || !e.genshinUid || on(e.genshinUid) !== e.genshinUid || !(n instanceof pe))
    throw At("link/invalid");
  return { uid: e.genshinUid, revision: zf(n) };
}
function d_(t, e) {
  if (!t.exists()) return null;
  const { genshinUid: n, revision: r, updatedAt: s, payload: i } = t.data();
  if (n !== e || !Number.isSafeInteger(r) || r < 1 || !(s instanceof pe))
    throw At("sync/invalid");
  return {
    revision: r,
    updatedAt: s.toMillis(),
    stamp: zf(s),
    payload: i,
    count: Bf(i, e)
  };
}
async function Wf(t, e, n, r, s) {
  if (ba(n, e.uid), s && s.payload !== null && !Bf(s.payload, n))
    throw At("sync/invalid");
  const i = Rf(t.firestore, "artifactVaults", t.id, "saves", n), o = await jf(t.firestore, async (a) => {
    r(), Hf(e, bo(await a.get(t)));
    const c = d_(await a.get(i), n);
    if (r(), !s) return c;
    if (el(s.expected, c), s.payload === null) {
      if (!c) throw At("sync/conflict");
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
function Gf(t) {
  try {
    const e = t ? window.localStorage : window.sessionStorage, n = "zcl:probe:" + crypto.randomUUID();
    return e.setItem(n, "1"), e.removeItem(n), !0;
  } catch {
    return !1;
  }
}
function y_(t) {
  ey("error");
  function e(C) {
    const I = ao(
      t,
      C ? "teyvat-common" : "teyvat-tab"
    ), A = Ic(I, {
      persistence: C ? r0 : Xu
    }), D = Ky(I);
    return { auth: A, db: D, remembered: C };
  }
  const n = e(!0), r = e(!1), s = m_(t.projectId), i = () => n.auth.currentUser ? n : r;
  function o(C) {
    let I = !1, A = !1, D;
    const L = () => {
      if (!I || A) return;
      const { auth: q, remembered: Y } = i(), te = q.currentUser;
      Y && r.auth.currentUser && rs(r.auth).catch(() => {
      }), D !== te && (D = te, C(
        te ? {
          uid: te.uid,
          displayName: te.displayName,
          email: te.email,
          remembered: Y
        } : null
      ));
    }, M = [n, r].map(
      ({ auth: q }) => Qm(q, L)
    );
    return Promise.all([
      n.auth.authStateReady(),
      r.auth.authStateReady()
    ]).then(() => {
      I = !0, L();
    }), () => {
      A = !0, M.forEach((q) => q());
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
  function f(C) {
    const { auth: I, db: A } = i();
    if (!C || I.currentUser?.uid !== C)
      throw Object.assign(new Error("Session changed"), {
        code: "link/session"
      });
    return Rf(A, "artifactUidLinks", C);
  }
  async function m(C) {
    const I = await o_(f(C));
    return f(C), bo(I);
  }
  async function E(C, I, A) {
    if (A !== null && (!A || on(A) !== A))
      throw Object.assign(new Error("Invalid UID"), { code: "link/invalid" });
    const D = f(C);
    await jf(D.firestore, async (L) => {
      const M = bo(await L.get(D));
      f(C), Hf(I, M), A === null ? L.delete(D) : L.set(D, { genshinUid: A, updatedAt: Ff() });
    }), s.notify();
  }
  return {
    onLinkChange: s.subscribe,
    listen: o,
    prepareSignIn: () => l().authStateReady(),
    async signIn(C, I) {
      if (i().auth.currentUser) return;
      if (!Gf(C))
        throw Object.assign(new Error("Storage not available"), {
          code: "auth/web-storage-unsupported"
        });
      const { auth: A } = C ? n : r, D = l(), L = await l0(D, a, Cc);
      try {
        !I.aborted && !i().auth.currentUser && await e0(A, L.user);
      } finally {
        D.currentUser === L.user && await rs(D).catch(() => {
        });
      }
    },
    async logout() {
      r.auth.currentUser && await rs(r.auth), n.auth.currentUser && await rs(n.auth);
    },
    read: m,
    change: E,
    cloud(C, I, A, D, L) {
      const M = f(C);
      return Wf(
        M,
        I,
        A,
        () => {
          f(C), D();
        },
        L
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
}, E_ = { key: 0 }, T_ = { class: "remember" }, S_ = ["disabled"], A_ = {
  id: "remember-help",
  class: "remember-help",
  "aria-live": "polite"
}, x_ = ["disabled"], N_ = {
  key: 0,
  class: "waiting-login"
}, C_ = { class: "identity" }, R_ = {
  class: "monogram",
  "aria-hidden": "true"
}, P_ = { class: "session-scope" }, k_ = {
  key: 0,
  class: "saved-link"
}, D_ = { class: "saved-uid" }, O_ = ["disabled"], V_ = {
  key: 1,
  class: "confirm-link",
  role: "group",
  "aria-label": "UIDの確認"
}, M_ = { key: 0 }, U_ = { key: 0 }, L_ = { key: 1 }, F_ = { key: 2 }, $_ = { class: "actions" }, j_ = ["disabled"], H_ = ["disabled"], B_ = { for: "link-game-uid" }, z_ = { class: "uid-line" }, W_ = ["disabled"], G_ = ["disabled"], K_ = {
  key: 1,
  class: "manage"
}, q_ = ["disabled"], J_ = ["disabled"], Y_ = {
  key: 4,
  role: "status",
  class: "notice"
}, X_ = {
  key: 5,
  role: "alert",
  class: "error"
}, Z_ = ["href"], Q_ = {
  key: 8,
  class: "privacy"
}, eb = ["disabled"], tl = "登録内容を確認しています…", nl = "保存中…", tb = /* @__PURE__ */ qh({
  __name: "AccountPanel",
  props: {
    suggestion: { type: String },
    navigation: { type: Boolean },
    otherApp: { type: String },
    portal: { type: null }
  },
  emits: ["link", "sessionEnd", "lookup", "open", "switchApp"],
  setup(t, { expose: e, emit: n }) {
    const r = t, s = n, i = /* @__PURE__ */ He(), o = /* @__PURE__ */ He(
      "checking"
    ), a = /* @__PURE__ */ He(null), c = /* @__PURE__ */ He(Is()), l = /* @__PURE__ */ He(!1), f = /* @__PURE__ */ He(""), m = /* @__PURE__ */ He(""), E = /* @__PURE__ */ He(""), C = /* @__PURE__ */ He(""), I = hs(() => !!C.value), A = /* @__PURE__ */ He(null), D = hs(() => on(f.value)), L = location.protocol === "file:";
    let M, q;
    const Y = !L && Gf(!0), te = /* @__PURE__ */ He(Y);
    let z, p = 0;
    const u = /* @__PURE__ */ He(!1), d = /* @__PURE__ */ He(!1);
    let b = !1, y, v = 0, g = 0, Ie = 0;
    function ht() {
      v && (window.clearTimeout(v), v = 0, g -= Math.max(0, Date.now() - Ie));
    }
    function ye() {
      if (ht(), !y || document.hidden) return;
      Ie = Date.now();
      const w = y;
      v = window.setTimeout(() => {
        y === w && (X(), m.value = "ログインの応答がありません。Googleのタブが残っていれば閉じてから、もう一度お試しください。");
      }, Math.max(0, g));
    }
    function fe(w) {
      return y = new AbortController(), g = w, document.addEventListener("visibilitychange", ye), window.addEventListener("pagehide", ht), window.addEventListener("pageshow", ye), ye(), y;
    }
    function X() {
      y && (ht(), document.removeEventListener("visibilitychange", ye), window.removeEventListener("pagehide", ht), window.removeEventListener("pageshow", ye), y.abort(), y = void 0, u.value = d.value = !1);
    }
    async function nt() {
      if (y || b || a.value || o.value !== "ready" || !i.value?.open) return;
      const w = fe(12e3);
      d.value = !0;
      try {
        await M.prepareSignIn(), y === w && (b = !0);
      } catch (T) {
        y === w && (m.value = Un(T));
      } finally {
        y === w && X();
      }
    }
    let Ot = !1;
    function dt() {
      if (a.value) {
        if (I.value) {
          Ot = !0;
          return;
        }
        Xt("別の画面で登録内容が更新されました。", !0);
      }
    }
    function Fe(w) {
      w === p && (C.value = "", Ot && (Ot = !1, dt()));
    }
    function qr() {
      f.value = c.value.uid ? "" : on(r.suggestion), A.value = null;
    }
    function rr(w) {
      s("open"), I.value || (E.value = "", qr(), w && l.value && on(w) !== c.value.uid && (f.value = on(w))), i.value.showModal(), nt();
    }
    const sr = hs(
      () => !r.navigation && a.value && l.value && c.value.uid ? {
        uid: c.value.uid,
        name: a.value.email || a.value.displayName || "Googleアカウント"
      } : null
    );
    async function dn(w, T) {
      const R = sr.value;
      ba(w, R?.uid || "");
      const k = () => {
        if (!R || R !== sr.value || I.value)
          throw At("link/session");
      };
      return k(), M.cloud(a.value.uid, c.value, w, k, T);
    }
    e({ open: rr, syncSession: sr, cloud: dn });
    function pt() {
      X(), i.value.close();
    }
    async function Xt(w = "", T = !1) {
      if (!a.value) return;
      const R = ++p, k = a.value.uid, x = c.value.uid;
      C.value = tl, m.value = E.value = "", T || (A.value = null);
      try {
        const U = await M.read(k);
        if (R !== p || T && l.value && U.uid === c.value.uid && U.revision === c.value.revision)
          return;
        A.value = null, c.value = U, l.value = !0, f.value = U.uid || x ? "" : on(r.suggestion), s("link", U.uid), E.value = w || (x !== U.uid && x ? "最新の登録内容を読み込みました。" : "");
      } catch (U) {
        if (R !== p) return;
        l.value = !1, A.value = null, c.value = Is(), f.value = "", s("link", ""), m.value = Un(U);
      } finally {
        Fe(R);
      }
    }
    function pn(w) {
      X(), p++, Ot = !1;
      const T = a.value;
      a.value = w, o.value = "ready", l.value = !1, c.value = Is(), A.value = null, m.value = C.value = E.value = f.value = "", T && T.uid !== w?.uid && s("sessionEnd"), w ? Xt() : nt();
    }
    async function gi() {
      o.value = "checking", m.value = "";
      try {
        const w = await g_(r.navigation);
        if (!w) {
          o.value = "unconfigured";
          return;
        }
        M = y_(w), q = M.listen(pn), z = M.onLinkChange(dt);
      } catch (w) {
        o.value = "failed", m.value = Un(w);
      }
    }
    zl(gi), Wl(() => {
      X(), p++, q?.(), z?.();
    });
    async function h() {
      if (I.value || a.value || y) return;
      if (m.value = E.value = "", !b) {
        await nt(), b && !a.value && (E.value = "準備できました。「Google でログイン」を押してください。");
        return;
      }
      const w = fe(45e3);
      u.value = !0;
      try {
        await M.signIn(te.value, w.signal);
      } catch (T) {
        y === w && (m.value = Un(T));
      } finally {
        y === w && X();
      }
    }
    async function _() {
      if (!(!a.value || C.value === nl)) {
        p++, C.value = "ログアウトしています…", m.value = "";
        try {
          await M.logout(), pt();
        } catch (w) {
          C.value = "", m.value = Un(w);
        }
      }
    }
    function S(w) {
      if (!(!l.value || I.value)) {
        if (E.value = m.value = "", w === "change" && !D.value) {
          m.value = "原神のUIDは、0以外で始まる9桁または10桁の数字で入力してください。";
          return;
        }
        A.value = w;
      }
    }
    async function P() {
      const w = A.value;
      if (!a.value || !l.value || !w || I.value) return;
      const T = w === "remove" ? null : D.value;
      if (T === "") return;
      const R = ++p;
      m.value = E.value = "", C.value = nl;
      try {
        if (await M.change(a.value.uid, c.value, T), R !== p) return;
        A.value = null, await Xt(
          T ? "UIDを紐付けました。" : "UIDの紐付けを解除しました。"
        );
      } catch (k) {
        if (R !== p) return;
        const x = Un(k);
        A.value = null, k?.code === "link/conflict" ? await Xt(x) : (m.value = x, Fe(R));
      }
    }
    function N() {
      !l.value || !c.value.uid || I.value || (pt(), s("lookup", c.value.uid));
    }
    return (w, T) => (re(), oe(Se, null, [
      B("button", {
        type: "button",
        class: ei(["account-open", { connected: a.value }]),
        title: a.value ? "アカウント管理" : "Googleでログイン",
        "aria-label": a.value ? "アカウントとUIDの管理" : "ログインとUIDの紐付け",
        onClick: T[0] || (T[0] = (R) => rr())
      }, [
        T[10] || (T[10] = B("svg", {
          width: "21",
          height: "21",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "aria-hidden": "true"
        }, [
          B("circle", {
            cx: "12",
            cy: "8",
            r: "3.6"
          }),
          B("path", {
            d: "M4.5 20a7.5 6 0 0 1 15 0",
            "stroke-linecap": "round"
          })
        ], -1)),
        B("span", null, de(a.value ? "アカウント" : "ログイン"), 1)
      ], 10, __),
      (re(), uu(Gh, {
        to: t.portal || "body"
      }, [
        B("dialog", {
          ref_key: "panel",
          ref: i,
          class: "account-panel",
          "aria-labelledby": "account-title",
          onCancel: X,
          onClose: T[9] || (T[9] = (R) => !i.value?.open && X())
        }, [
          B("div", b_, [
            B("div", null, [
              T[11] || (T[11] = B("small", { class: "suite" }, "テイワット共通アカウント", -1)),
              B("h2", v_, de(a.value ? "アカウント管理" : "ログイン"), 1)
            ]),
            B("button", {
              type: "button",
              "aria-label": "アカウント画面を閉じる",
              class: "plain",
              onClick: pt
            }, " × ")
          ]),
          cs(p_) ? (re(), oe("small", w_, "ローカル試験用・架空のアカウントのみ")) : Ee("", !0),
          o.value === "checking" ? (re(), oe("div", I_, " ログイン設定を確認しています… ")) : o.value === "unconfigured" ? (re(), oe(Se, { key: 2 }, [
            B("h3", null, de(L ? "単体HTMLはゲスト用です" : "Googleログインの準備が必要です"), 1),
            B("p", null, de(L ? "アカウントを使うには配信先のWeb版を開いてください。" : "このサイトにはFirebaseの設定がまだありません。"), 1),
            B("p", null, de(t.navigation ? "ログインしなくても地図を利用できます。" : "今のままでも、公開キャラの診断や画面読み取りを利用できます。"), 1),
            L ? Ee("", !0) : (re(), oe("details", E_, [...T[12] || (T[12] = [
              B("summary", null, "配信者向けの設定方法", -1),
              B("p", null, " 配布物の GOOGLE_LOGIN.md を参照し、Google認証とFirestoreのルールを設定してください。公開設定を反映後にページを再読み込みしてください。 ", -1)
            ])]))
          ], 64)) : o.value === "ready" ? (re(), oe(Se, { key: 3 }, [
            a.value ? (re(), oe(Se, { key: 1 }, [
              B("div", C_, [
                B("span", R_, de(Array.from(a.value.displayName || a.value.email || "G")[0]), 1),
                B("div", null, [
                  B("strong", null, de(a.value.displayName || "Googleアカウント"), 1),
                  B("small", null, de(a.value.email), 1)
                ])
              ]),
              B("small", P_, de(a.value.remembered ? "このブラウザでログインを保持中です。ログアウトすると両アプリからサインアウトします。" : "このタブだけでログイン中です。タブを閉じるとログインは終了します。"), 1),
              l.value ? (re(), oe(Se, { key: 0 }, [
                c.value.uid ? (re(), oe("div", k_, [
                  B("div", null, [
                    T[17] || (T[17] = B("small", null, "登録中の原神UID", -1)),
                    B("b", D_, de(c.value.uid), 1)
                  ]),
                  t.navigation ? Ee("", !0) : (re(), oe("button", {
                    key: 0,
                    type: "button",
                    class: "primary lookup-saved",
                    disabled: I.value,
                    onClick: N
                  }, " 診断を開く ", 8, O_))
                ])) : Ee("", !0),
                A.value ? (re(), oe("div", V_, [
                  B("h3", null, de(A.value === "remove" ? "紐付けを解除しますか？" : c.value.uid ? "登録するUIDを変更しますか？" : "このUIDを紐付けますか？"), 1),
                  B("p", null, [
                    Fn(de(c.value.uid), 1),
                    A.value === "change" ? (re(), oe("span", M_, de(c.value.uid ? " → " : "") + de(D.value), 1)) : Ee("", !0)
                  ]),
                  A.value === "remove" ? (re(), oe("small", U_, "ナビと聖遺物ラボの両方で登録が解除されます。")) : (re(), oe("small", L_, "ナビと聖遺物ラボで使う原神UIDを保存します。原神アカウントの所有者を証明する機能ではありません。")),
                  c.value.uid ? (re(), oe("small", F_, " UID " + de(c.value.uid) + " の倉庫は、この端末にもクラウドにも残ります。クラウドのデータを削除する場合は、先に聖遺物ラボの倉庫で「クラウドから削除」を選んでください。 ", 1)) : Ee("", !0),
                  B("div", $_, [
                    B("button", {
                      type: "button",
                      disabled: I.value,
                      onClick: T[2] || (T[2] = (R) => A.value = null)
                    }, " キャンセル", 8, j_),
                    B("button", {
                      type: "button",
                      class: "primary confirm-save",
                      disabled: I.value,
                      onClick: P
                    }, de(A.value === "remove" ? "解除する" : c.value.uid ? "変更する" : "紐付ける"), 9, H_)
                  ])
                ])) : (re(), oe("form", {
                  key: 2,
                  class: "edit-link",
                  onSubmit: T[5] || (T[5] = wp((R) => S("change"), ["prevent"]))
                }, [
                  B("label", B_, de(c.value.uid ? "変更先の原神UID" : "原神のUID"), 1),
                  B("div", z_, [
                    Pa(B("input", {
                      type: "text",
                      id: "link-game-uid",
                      "onUpdate:modelValue": T[3] || (T[3] = (R) => f.value = R),
                      inputmode: "numeric",
                      autocomplete: "off",
                      placeholder: "9〜10桁の数字",
                      disabled: I.value,
                      onInput: T[4] || (T[4] = (R) => m.value = E.value = "")
                    }, null, 40, W_), [
                      [mp, f.value]
                    ]),
                    B("button", {
                      type: "submit",
                      class: "primary link-uid",
                      disabled: I.value || !f.value.trim() || !!c.value.uid && D.value === c.value.uid
                    }, de(c.value.uid ? "変更" : "紐付け"), 9, G_)
                  ])
                ], 32))
              ], 64)) : Ee("", !0),
              A.value ? Ee("", !0) : (re(), oe("div", K_, [
                B("button", {
                  type: "button",
                  class: "link",
                  disabled: I.value,
                  onClick: T[6] || (T[6] = (R) => Xt("最新の登録内容を確認しました。"))
                }, de(l.value ? "登録内容を再取得" : "再読み込み"), 9, q_),
                l.value && c.value.uid ? (re(), oe("button", {
                  key: 0,
                  type: "button",
                  class: "link remove-link",
                  disabled: I.value,
                  onClick: T[7] || (T[7] = (R) => S("remove"))
                }, " 紐付けを解除 ", 8, J_)) : Ee("", !0)
              ]))
            ], 64)) : (re(), oe(Se, { key: 0 }, [
              T[16] || (T[16] = B("p", null, "ログインすると、ナビと聖遺物ラボで登録したUIDを共有できます。地図とスコア診断はゲストでも使えます。", -1)),
              B("label", T_, [
                Pa(B("input", {
                  class: "remember-login",
                  type: "checkbox",
                  "onUpdate:modelValue": T[1] || (T[1] = (R) => te.value = R),
                  disabled: I.value || u.value || !cs(Y),
                  "aria-describedby": "remember-help"
                }, null, 8, S_), [
                  [yp, te.value]
                ]),
                T[13] || (T[13] = B("span", null, "ログイン状態を保持する", -1))
              ]),
              B("small", A_, de(cs(Y) ? te.value ? "次回も自動でログインします。共有端末ではチェックを外してください。" : "このタブでのみ有効です。同じタブでアプリを切り替えられます。" : "このブラウザではログイン状態を保持できません。"), 1),
              B("button", {
                type: "button",
                class: "google-sign-in",
                disabled: I.value || u.value || d.value,
                onClick: h
              }, [
                T[14] || (T[14] = B("svg", {
                  "aria-hidden": "true",
                  width: "20",
                  height: "20",
                  viewBox: "0 0 24 24"
                }, [
                  B("path", {
                    fill: "#4285F4",
                    d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.75 3.27-8.1Z"
                  }),
                  B("path", {
                    fill: "#34A853",
                    d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"
                  }),
                  B("path", {
                    fill: "#FBBC05",
                    d: "M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.43.34-2.09V7.07H2.15A11 11 0 0 0 1 12c0 1.77.42 3.44 1.15 4.93Z"
                  }),
                  B("path", {
                    fill: "#EA4335",
                    d: "M12 5.38c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.11 14.97 1 12 1a11 11 0 0 0-9.85 6.07l3.69 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
                  })
                ], -1)),
                Fn(de(d.value ? "ログインの準備中…" : u.value ? "Googleの応答を待っています…" : "Google でログイン"), 1)
              ], 8, x_),
              u.value ? (re(), oe("div", N_, [
                T[15] || (T[15] = B("p", { role: "status" }, "Googleのタブでアカウントを選んでください。開かない場合は、待機をやめて再試行できます。", -1)),
                B("button", {
                  type: "button",
                  class: "wide",
                  onClick: X
                }, "待機をやめる")
              ])) : Ee("", !0),
              B("button", {
                type: "button",
                class: "link account-exit",
                onClick: pt
              }, "ゲストで続ける")
            ], 64))
          ], 64)) : Ee("", !0),
          C.value || E.value ? (re(), oe("p", Y_, de(C.value || E.value), 1)) : Ee("", !0),
          m.value ? (re(), oe("p", X_, de(m.value), 1)) : Ee("", !0),
          o.value === "failed" ? (re(), oe("button", {
            key: 6,
            type: "button",
            class: "wide",
            onClick: gi
          }, " 再試行 ")) : Ee("", !0),
          t.otherApp && !L && !A.value && !I.value && !u.value ? (re(), oe("a", {
            key: 7,
            href: t.otherApp,
            onClick: T[8] || (T[8] = (R) => s("switchApp", R)),
            class: "switch-app"
          }, [
            Fn(de(t.navigation ? "聖遺物ラボを開く" : "ナビゲーションを開く") + " ", 1),
            T[18] || (T[18] = B("span", { "aria-hidden": "true" }, "→", -1))
          ], 8, Z_)) : Ee("", !0),
          o.value === "ready" ? (re(), oe("small", Q_, [
            T[19] || (T[19] = Fn("認証にはFirebaseを使い、両アプリで原神UIDと更新日時を共有します。聖遺物はラボでクラウド保存を選んだときだけ送信します。ルートや成長記録は端末に残ります。", -1)),
            t.navigation ? Ee("", !0) : (re(), oe(Se, { key: 0 }, [
              Fn("診断時にUIDをEnka.Networkへ送ります。")
            ], 64))
          ])) : Ee("", !0),
          a.value ? (re(), oe("button", {
            key: 9,
            type: "button",
            class: "link account-exit",
            disabled: I.value && C.value !== tl,
            onClick: _
          }, " ログアウト ", 8, eb)) : o.value !== "ready" ? (re(), oe("button", {
            key: 10,
            type: "button",
            class: "link account-exit",
            onClick: pt
          }, " ゲストで続ける ")) : Ee("", !0)
        ], 544)
      ], 8, ["to"]))
    ], 64));
  }
}), nb = ".session-scope[data-v-0a2bac36]{margin:0 0 16px;font-size:12px;color:var(--muted)}.suite[data-v-0a2bac36]{margin:0 0 3px;color:var(--blue);font-weight:650;font-size:12px;letter-spacing:.04em}.remember[data-v-0a2bac36]{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:15px;font-weight:600;color:var(--ink);min-height:44px;padding:0 14px;border-radius:13px 13px 0 0;background:var(--soft)}.remember-login[data-v-0a2bac36]{width:19px;height:19px;margin:0;flex:none;cursor:pointer}.remember-help[data-v-0a2bac36]{display:block;background:var(--soft);margin:0;padding:0 14px 13px 43px;font-size:12px;border-radius:0 0 13px 13px}.switch-app[data-v-0a2bac36]{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;font-weight:600;font-size:14px;text-decoration:none;color:var(--blue)}.switch-app[data-v-0a2bac36]:hover{text-decoration:underline}.account-open[data-v-0a2bac36]{display:flex;align-items:center;justify-content:center;gap:5px;font-size:14px;color:var(--blue);border-color:var(--border);border-radius:22px;padding:6px 12px;min-height:40px;white-space:nowrap}.account-open.connected[data-v-0a2bac36]{background:var(--soft);border-color:transparent}.account-panel[data-v-0a2bac36]{padding:24px;width:min(456px,calc(100% - 24px));margin:auto;max-height:90dvh;max-height:min(94dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 18px));overflow-y:auto;text-align:left;box-shadow:0 20px 84px #111e4533;overscroll-behavior:contain;overflow-wrap:anywhere;white-space:normal}.account-panel[data-v-0a2bac36]::backdrop{background:#07132777}.account-title[data-v-0a2bac36],.identity[data-v-0a2bac36],.saved-link[data-v-0a2bac36],.uid-line[data-v-0a2bac36],.manage[data-v-0a2bac36],.actions[data-v-0a2bac36],.google-sign-in[data-v-0a2bac36]{display:flex;align-items:center;gap:12px}.account-title[data-v-0a2bac36],.saved-link[data-v-0a2bac36],.manage[data-v-0a2bac36]{justify-content:space-between}.account-title[data-v-0a2bac36]{position:sticky;top:-2px;z-index:1;background:var(--paper)}.waiting-login p[data-v-0a2bac36]{color:var(--blue)}.waiting-login button[data-v-0a2bac36]{width:100%;min-height:44px}.account-title h2[data-v-0a2bac36]{margin:0;font-size:22px}.account-title button[data-v-0a2bac36]{font-size:25px;line-height:1;min-width:44px;margin-right:-8px}.account-panel p[data-v-0a2bac36]{font-size:14px;margin:10px 0 14px}.account-panel h3[data-v-0a2bac36]{font-size:16px}.google-sign-in[data-v-0a2bac36]{justify-content:center;min-height:46px;border-radius:24px;border-color:#747775;color:#1f1f1f;background:#fff;font-weight:500;font-size:14px;width:100%;margin:20px 0}.google-sign-in[data-v-0a2bac36]:hover{background:#f2f6fd}.identity[data-v-0a2bac36]{margin:14px 0 20px}.identity strong[data-v-0a2bac36]{color:var(--ink);font-size:17px;line-height:1.45}.identity>div[data-v-0a2bac36]{min-width:0}.identity small[data-v-0a2bac36],.saved-link small[data-v-0a2bac36]{margin:0}.monogram[data-v-0a2bac36]{border-radius:50%;width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#165fbd;font-size:20px;font-weight:700;flex:none}.edit-link label[data-v-0a2bac36]{color:var(--ink);font-size:14px;font-weight:600}.saved-link[data-v-0a2bac36],.confirm-link[data-v-0a2bac36]{border-radius:14px;padding:14px;background:var(--soft);margin:8px 0 16px;flex-wrap:wrap}.saved-uid[data-v-0a2bac36]{display:block;font-size:21px;letter-spacing:.035em}.confirm-link h3[data-v-0a2bac36]{margin:0}.confirm-link p[data-v-0a2bac36]{font-size:18px;font-weight:700;color:var(--ink)}.uid-line[data-v-0a2bac36]{margin-top:6px;gap:8px}.uid-line button[data-v-0a2bac36],.actions button[data-v-0a2bac36]{flex:none}.actions[data-v-0a2bac36]{margin-top:18px;justify-content:flex-end}.manage[data-v-0a2bac36]{margin:8px -6px;gap:4px;flex-wrap:wrap}.manage button[data-v-0a2bac36]{font-size:13px}.account-panel .notice[data-v-0a2bac36]{color:var(--blue);font-weight:600}.account-panel .error[data-v-0a2bac36],.account-panel .remove-link[data-v-0a2bac36]{color:light-dark(#b12d24,#ffa499)}.privacy[data-v-0a2bac36]{border-top:1px solid var(--border);padding-top:15px;line-height:1.8;margin-top:18px}.account-exit[data-v-0a2bac36]{display:block;margin:12px auto 0}@media(max-width:767px){.account-open span[data-v-0a2bac36]{display:none}.account-open[data-v-0a2bac36]{height:40px;width:40px;flex:none;padding:0}.account-panel[data-v-0a2bac36]{padding:18px}}", rb = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [r, s] of e)
    n[r] = s;
  return n;
}, rl = /* @__PURE__ */ rb(tb, [["styles", [nb]], ["__scopeId", "data-v-0a2bac36"]]), sb = ':host{display:block;color-scheme:light;--ink: #1d1d1f;--muted: #58687f;--blue: #065fbd;--button: #0866d5;--paper: white;--border: #dbe3ef;--soft: #edf5ff;--bg: #f5f7fb;color:var(--ink);font:16px/1.6 system-ui,Hiragino Kaku Gothic ProN,Yu Gothic,sans-serif;letter-spacing:normal;white-space:normal}*{box-sizing:border-box}button,input{font:inherit;min-height:44px;padding:8px 13px;background:var(--paper);border:1px solid var(--border);border-radius:12px;min-width:0;max-width:100%;color:inherit}button,summary{cursor:pointer}button{font-size:15px;font-weight:600}button:hover{background:var(--soft);border-color:var(--blue)}button:disabled{opacity:.55;cursor:default}button.primary{background:var(--button);color:#fff;border-color:transparent}button.primary:hover{background:#004daa}small{display:block;font-size:13px;line-height:1.6;font-weight:500;color:var(--muted)}input:not([type=checkbox]){width:100%}input[type=checkbox]{min-height:0;accent-color:var(--blue)}:focus-visible{outline:3px solid var(--blue);outline-offset:2px}button.plain,button.link{background:none;border-color:transparent;color:var(--blue);padding:6px 8px}button.plain:hover,button.link:hover{background:var(--soft)}dialog{background:var(--paper);border:1px solid var(--border);border-radius:18px;color:var(--ink);font:inherit;letter-spacing:normal;line-height:1.6}:host button.account-open{padding:0;width:36px;height:36px;min-height:36px;background:transparent;border:0;color:#242429}:host button.account-open.connected,:host button.account-open:hover{background:#e6efff;color:#004daa}:host button.account-open span{display:none}:host button.account-open.connected:after{content:"";width:7px;height:7px;border-radius:50%;position:absolute;background:#087a55;transform:translate(10px,9px);border:1px solid white}', Hi = document.getElementById("teyvat-account");
if (Hi && !Hi.shadowRoot) {
  const t = Hi.attachShadow({ mode: "open" }), e = document.createElement("style");
  e.textContent = [sb, ...rl.styles || []].join(`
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
