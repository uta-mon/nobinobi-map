function Xf(t) {
  let e;
  const n = /* @__PURE__ */ new WeakSet();
  function r(s) {
    const o = s.composedPath()[0];
    if (!(o instanceof HTMLDialogElement) || !o.open) return;
    const a = o.getBoundingClientRect();
    if (s.clientX < a.left || s.clientX >= a.right || s.clientY < a.top || s.clientY >= a.bottom) return o;
  }
  const i = (s, o) => t.addEventListener(s, o, !0);
  i("input", (s) => {
    const o = s.composedPath()[0];
    if (!(o instanceof Element) || !o.matches("input,select,textarea") || o.matches("[type=file],[type=range],.airu-react *")) return;
    const a = o.closest("dialog");
    a && (a.matches(".manual,.talent-panel") || o.matches(".account-panel .uid-line input,.collection .manage-row input,.collection .storage-options input")) && n.add(a);
  }), i("close", (s) => {
    const o = s.composedPath()[0];
    o instanceof HTMLDialogElement && n.delete(o), o === e?.dialog && (e = void 0);
  }), i("pointerdown", (s) => {
    if (e = void 0, !s.isPrimary || s.button !== 0) return;
    const o = r(s);
    o && (e = { dialog: o, id: s.pointerId, x: s.clientX, y: s.clientY, released: !1 });
  }), i("pointercancel", () => {
    e = void 0;
  }), i("pointermove", (s) => {
    e && !e.released && (e.id !== s.pointerId || Math.hypot(s.clientX - e.x, s.clientY - e.y) > 12) && (e = void 0);
  }), i("pointerup", (s) => {
    e && e.id === s.pointerId && e.dialog === r(s) && Math.hypot(s.clientX - e.x, s.clientY - e.y) <= 12 ? e.released = !0 : e = void 0;
  }), i("click", (s) => {
    const o = e;
    if (e = void 0, !o?.released || !s.isTrusted || !s.detail || s.button !== 0 || r(s) !== o.dialog) return;
    const a = o.dialog;
    s.preventDefault(), s.stopPropagation(), !(n.has(a) && !confirm("入力した内容が失われることがあります。閉じますか？")) && (a.matches(".capture") && [...a.querySelectorAll("video")].some((l) => l.srcObject?.active) && !confirm("画面共有を停止して閉じますか？") || (typeof a.requestClose == "function" ? a.requestClose() : a.dispatchEvent(new Event("cancel", { cancelable: !0 })) && a.open && a.close()));
  });
}
// @__NO_SIDE_EFFECTS__
function So(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const n of t.split(",")) e[n] = 1;
  return (n) => n in e;
}
const pe = {}, Pn = [], At = () => {
}, hc = () => !1, es = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), ts = (t) => t.startsWith("onUpdate:"), ke = Object.assign, No = (t, e) => {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}, Yf = Object.prototype.hasOwnProperty, se = (t, e) => Yf.call(t, e), q = Array.isArray, mn = (t) => rr(t) === "[object Map]", Yn = (t) => rr(t) === "[object Set]", Ca = (t) => rr(t) === "[object Date]", te = (t) => typeof t == "function", ve = (t) => typeof t == "string", Rt = (t) => typeof t == "symbol", he = (t) => t !== null && typeof t == "object", dc = (t) => (he(t) || te(t)) && te(t.then) && te(t.catch), pc = Object.prototype.toString, rr = (t) => pc.call(t), Zf = (t) => rr(t).slice(8, -1), gc = (t) => rr(t) === "[object Object]", xo = (t) => ve(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, gr = /* @__PURE__ */ So(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Qf = 1e4, ns = (t) => {
  let e = /* @__PURE__ */ Object.create(null), n = 0;
  return ((r) => {
    const i = e[r];
    return i !== void 0 ? i : (++n > Qf && (e = /* @__PURE__ */ Object.create(null), n = 1), e[r] = t(r));
  });
}, $f = /-\w/g, dt = /* @__PURE__ */ ns((t) => t.replace($f, (e) => e.slice(1).toUpperCase())), eh = /\B([A-Z])/g, zn = /* @__PURE__ */ ns(
  (t) => t.replace(eh, "-$1").toLowerCase()
), mc = /* @__PURE__ */ ns((t) => t.charAt(0).toUpperCase() + t.slice(1)), Is = /* @__PURE__ */ ns((t) => t ? `on${mc(t)}` : ""), xt = (t, e) => !Object.is(t, e), fi = (t, ...e) => {
  for (let n = 0; n < t.length; n++)
    t[n](...e);
}, yc = (t, e, n, r = !1) => {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, Ao = (t) => {
  const e = parseFloat(t);
  return isNaN(e) ? t : e;
};
let Oa;
const rs = () => Oa || (Oa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Po(t) {
  if (q(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
      const r = t[n], i = ve(r) ? ih(r) : Po(r);
      if (i)
        for (const s in i)
          e[s] = i[s];
    }
    return e;
  } else if (ve(t) || he(t))
    return t;
}
const th = /;(?![^(]*\))/g, nh = /:([^]+)/, rh = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ih(t) {
  const e = {};
  return t.replace(rh, (n) => n.startsWith("/*") ? "" : n).split(th).forEach((n) => {
    if (n) {
      const r = n.split(nh);
      r.length > 1 && (e[r[0].trim()] = r[1].trim());
    }
  }), e;
}
function is(t) {
  let e = "";
  if (ve(t))
    e = t;
  else if (q(t))
    for (let n = 0; n < t.length; n++) {
      const r = is(t[n]);
      r && (e += r + " ");
    }
  else if (he(t))
    for (const n in t)
      t[n] && (e += n + " ");
  return e.trim();
}
const sh = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", oh = /* @__PURE__ */ So(sh);
function bc(t) {
  return !!t || t === "";
}
function ah(t, e, n) {
  if (t.length !== e.length) return !1;
  let r = !0;
  for (let i = 0; r && i < t.length; i++)
    r = ir(t[i], e[i], n);
  return r;
}
function Da(t, e, n) {
  if (t.size !== e.size) return !1;
  const r = Array.from(e), i = new Uint8Array(r.length);
  for (const s of t) {
    let o = -1;
    for (let a = 0; a < r.length; a++)
      if (!i[a] && ir(s, r[a], n)) {
        o = a;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function lh(t, e, n) {
  let r = mn(t), i = mn(e);
  if (r || i || (r = Yn(t), i = Yn(e), r || i))
    return r && i ? Da(t, e, n) : !1;
  const s = Object.keys(t).length, o = Object.keys(e).length;
  if (s !== o)
    return !1;
  for (const a in t) {
    const l = se(t, a), c = se(e, a);
    if (l && !c || !l && c || !ir(t[a], e[a], n))
      return !1;
  }
  return Ua(t) === Ua(e);
}
function Ma(t, e, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, s] = n;
  if (i.has(t) || s.has(e))
    return i.get(t) === e && s.get(e) === t;
  i.set(t, e), s.set(e, t);
  const o = r(t, e, n);
  return i.delete(t), s.delete(e), o;
}
function ir(t, e, n) {
  if (t === e) return !0;
  let r = Ca(t), i = Ca(e);
  return r || i ? r && i ? t.getTime() === e.getTime() : !1 : (r = Rt(t), i = Rt(e), r || i ? t === e : (r = q(t), i = q(e), r || i ? r && i ? Ma(t, e, n, ah) : !1 : (r = he(t), i = he(e), r || i ? !r || !i ? !1 : Ma(t, e, n, lh) : String(t) === String(e))));
}
function vc(t, e) {
  return t.findIndex((n) => ir(n, e));
}
function Ua(t) {
  return Object.getPrototypeOf(t) === null && t[Symbol.toPrimitive] == null && typeof t.toString != "function" && typeof t.valueOf != "function" ? rr(t) : String(t);
}
const Ic = (t) => !!(t && t.__v_isRef === !0), ue = (t) => ve(t) ? t : t == null ? "" : q(t) || he(t) && (t.toString === pc || !te(t.toString)) ? Ic(t) ? ue(t.value) : JSON.stringify(t, wc, 2) : String(t), wc = (t, e) => Ic(e) ? wc(t, e.value) : mn(e) ? {
  [`Map(${e.size})`]: [...e.entries()].reduce(
    (n, [r, i], s) => (n[ws(r, s) + " =>"] = i, n),
    {}
  )
} : Yn(e) ? {
  [`Set(${e.size})`]: [...e.values()].map((n) => ws(n))
} : Rt(e) ? ws(e) : he(e) && !q(e) && !gc(e) ? String(e) : e, ws = (t, e = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Rt(t) ? `Symbol(${(n = t.description) != null ? n : e})` : t
  );
};
let Ae;
class Tc {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e = !1) {
    this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Ae && (Ae.active ? (this.parent = Ae, this.index = (Ae.scopes || (Ae.scopes = [])).push(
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
        const i = this.scopes.slice();
        for (e = 0, n = i.length; e < n; e++)
          i[e].resume();
      }
      const r = this.effects.slice();
      for (e = 0, n = r.length; e < n; e++)
        r[e].resume();
    }
  }
  run(e) {
    if (this._active) {
      const n = Ae;
      try {
        return Ae = this, e();
      } finally {
        Ae = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ae, Ae = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ae === this)
        Ae = this.prevScope;
      else {
        let e = Ae;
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
        const i = this.scopes.slice();
        for (n = 0, r = i.length; n < r; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !e) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Ec() {
  return Ae;
}
function ch(t, e = !1) {
  Ae && (Ae.active ? Ae.cleanups.push(t) : t());
}
let ge;
const Ts = /* @__PURE__ */ new WeakSet();
class Sc {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ae && (Ae.active ? Ae.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ts.has(this) && (Ts.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || xc(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Va(this), Ac(this);
    const e = ge, n = pt;
    ge = this, pt = !0;
    try {
      return this.fn();
    } finally {
      Pc(this), ge = e, pt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep)
        Co(e);
      this.deps = this.depsTail = void 0, Va(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ts.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ks(this) && this.run();
  }
  get dirty() {
    return Ks(this);
  }
}
let Nc = 0, mr, yr;
function xc(t, e = !1) {
  if (t.flags |= 8, e) {
    t.next = yr, yr = t;
    return;
  }
  t.next = mr, mr = t;
}
function ko() {
  Nc++;
}
function Ro() {
  if (--Nc > 0)
    return;
  if (yr) {
    let e = yr;
    for (yr = void 0; e; ) {
      const n = e.next;
      e.next = void 0, e.flags &= -9, e = n;
    }
  }
  let t;
  for (; mr; ) {
    let e = mr;
    for (mr = void 0; e; ) {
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
function Ac(t) {
  for (let e = t.deps; e; e = e.nextDep)
    e.version = -1, e.prevActiveLink = e.dep.activeLink, e.dep.activeLink = e;
}
function Pc(t) {
  let e, n = t.depsTail, r = n;
  for (; r; ) {
    const i = r.prevDep;
    r.version === -1 ? (r === n && (n = i), Co(r), uh(r)) : e = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = i;
  }
  t.deps = e, t.depsTail = n;
}
function Ks(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (kc(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function kc(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === Ar) || (t.globalVersion = Ar, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !Ks(t))))
    return;
  t.flags |= 2;
  const e = t.dep, n = ge, r = pt;
  ge = t, pt = !0;
  try {
    Ac(t);
    const i = t.fn(t._value);
    (e.version === 0 || xt(i, t._value)) && (t.flags |= 128, t._value = i, e.version++);
  } catch (i) {
    throw e.version++, i;
  } finally {
    ge = n, pt = r, Pc(t), t.flags &= -3;
  }
}
function Co(t, e = !1) {
  const { dep: n, prevSub: r, nextSub: i } = t;
  if (r && (r.nextSub = i, t.prevSub = void 0), i && (i.prevSub = r, t.nextSub = void 0), n.subs === t && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      Co(s, !0);
  }
  !e && !--n.sc && n.map && n.map.delete(n.key);
}
function uh(t) {
  const { prevDep: e, nextDep: n } = t;
  e && (e.nextDep = n, t.prevDep = void 0), n && (n.prevDep = e, t.nextDep = void 0);
}
let pt = !0;
const Rc = [];
function Ct() {
  Rc.push(pt), pt = !1;
}
function Ot() {
  const t = Rc.pop();
  pt = t === void 0 ? !0 : t;
}
function Va(t) {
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
let Ar = 0;
class fh {
  constructor(e, n) {
    this.sub = e, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Oo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e) {
    this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(e) {
    if (!ge || !pt || ge === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ge)
      n = this.activeLink = new fh(ge, this), ge.deps ? (n.prevDep = ge.depsTail, ge.depsTail.nextDep = n, ge.depsTail = n) : ge.deps = ge.depsTail = n, Cc(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = ge.depsTail, n.nextDep = void 0, ge.depsTail.nextDep = n, ge.depsTail = n, ge.deps === n && (ge.deps = r);
    }
    return n;
  }
  trigger(e) {
    this.version++, Ar++, this.notify(e);
  }
  notify(e) {
    ko();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ro();
    }
  }
}
function Cc(t) {
  if (t.dep.sc++, t.sub.flags & 4) {
    const e = t.dep.computed;
    if (e && !t.dep.subs) {
      e.flags |= 20;
      for (let r = e.deps; r; r = r.nextDep)
        Cc(r);
    }
    const n = t.dep.subs;
    n !== t && (t.prevSub = n, n && (n.nextSub = t)), t.dep.subs = t;
  }
}
const qs = /* @__PURE__ */ new WeakMap(), Cn = /* @__PURE__ */ Symbol(
  ""
), Xs = /* @__PURE__ */ Symbol(
  ""
), Zn = /* @__PURE__ */ Symbol(
  ""
);
function Ve(t, e, n) {
  if (pt && ge) {
    let r = qs.get(t);
    r || qs.set(t, r = /* @__PURE__ */ new Map());
    let i = r.get(n);
    i || (r.set(n, i = new Oo()), i.map = r, i.key = n), i.track();
  }
}
function Wt(t, e, n, r, i, s) {
  const o = qs.get(t);
  if (!o) {
    Ar++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (ko(), e === "clear")
    o.forEach(a);
  else {
    const l = q(t), c = l && xo(n);
    if (l && n === "length") {
      const u = Number(r);
      o.forEach((m, w) => {
        (w === "length" || w === Zn || !Rt(w) && w >= u) && a(m);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), c && a(o.get(Zn)), e) {
        case "add":
          l ? c && a(o.get("length")) : (a(o.get(Cn)), mn(t) && a(o.get(Xs)));
          break;
        case "delete":
          l || (a(o.get(Cn)), mn(t) && a(o.get(Xs)));
          break;
        case "set":
          mn(t) && a(o.get(Cn));
          break;
      }
  }
  Ro();
}
function Hn(t) {
  const e = /* @__PURE__ */ oe(t);
  return e === t || (Ve(e, "iterate", Zn), /* @__PURE__ */ $e(t)) ? e : /* @__PURE__ */ mt(t) ? /* @__PURE__ */ Qt(t) ? e.map((n) => In(nt(n))) : e.map(In) : e.map(nt);
}
function ss(t) {
  return Ve(t = /* @__PURE__ */ oe(t), "iterate", Zn), t;
}
const hh = (t) => In(nt(t));
function Ht(t) {
  return /* @__PURE__ */ mt(t) ? /* @__PURE__ */ Qt(t) ? hh : In : nt;
}
const dh = {
  __proto__: null,
  [Symbol.iterator]() {
    return Es(this, Symbol.iterator, Ht(this));
  },
  concat(...t) {
    return Hn(this).concat(
      ...t.map((e) => q(e) ? Hn(e) : e)
    );
  },
  entries() {
    const t = Ht(this);
    return Es(this, "entries", (e) => (e[1] = t(e[1]), e));
  },
  every(t, e) {
    return Ft(this, "every", t, e, void 0, arguments);
  },
  filter(t, e) {
    return Ft(
      this,
      "filter",
      t,
      e,
      (n) => n.map(Ht(this)),
      arguments
    );
  },
  find(t, e) {
    return Ft(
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
    return Ft(this, "findIndex", t, e, void 0, arguments);
  },
  findLast(t, e) {
    return Ft(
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
    return Ft(this, "findLastIndex", t, e, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(t, e) {
    return Ft(this, "forEach", t, e, void 0, arguments);
  },
  includes(...t) {
    return Ss(this, "includes", t);
  },
  indexOf(...t) {
    return Ss(this, "indexOf", t);
  },
  join(t) {
    return Hn(this).join(t);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...t) {
    return Ss(this, "lastIndexOf", t);
  },
  map(t, e) {
    return Ft(this, "map", t, e, void 0, arguments);
  },
  pop() {
    return cr(this, "pop");
  },
  push(...t) {
    return cr(this, "push", t);
  },
  reduce(t, ...e) {
    return La(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return La(this, "reduceRight", t, e);
  },
  shift() {
    return cr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(t, e) {
    return Ft(this, "some", t, e, void 0, arguments);
  },
  splice(...t) {
    return cr(this, "splice", t);
  },
  toReversed() {
    return Hn(this).toReversed();
  },
  toSorted(t) {
    return Hn(this).toSorted(t);
  },
  toSpliced(...t) {
    return Hn(this).toSpliced(...t);
  },
  unshift(...t) {
    return cr(this, "unshift", t);
  },
  values() {
    return Es(this, "values", Ht(this));
  }
};
function Es(t, e, n) {
  const r = ss(t), i = r[e], s = i.call(r);
  if (r !== t && !/* @__PURE__ */ $e(t)) {
    if (s[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(s));
      return o.next = () => _a(s.next(), n), i !== Oc[e] && Object.defineProperties(o, {
        return: {
          get() {
            const a = s.return;
            return typeof a == "function" ? a.bind(s) : a;
          }
        },
        throw: {
          get() {
            const a = s.throw;
            return typeof a == "function" ? a.bind(s) : a;
          }
        }
      }), o;
    }
    s._next = s.next, s.next = () => _a(s._next(), n);
  }
  return s;
}
function _a(t, e) {
  return t.done || (t.value = e(t.value)), t;
}
const Oc = Array.prototype;
function Ft(t, e, n, r, i, s) {
  const o = ss(t), a = o !== t && !/* @__PURE__ */ $e(t), l = o[e];
  if (l !== Oc[e]) {
    const m = l.apply(t, s);
    return a ? nt(m) : m;
  }
  let c = n;
  if (o !== t)
    if (a) {
      const m = Ht(t);
      c = function(w, N) {
        return n.call(this, m(w), N, t);
      };
    } else n.length > 2 && (c = function(m, w) {
      return n.call(this, m, w, t);
    });
  const u = l.call(o, c, r);
  return a && i ? i(u) : u;
}
function La(t, e, n, r) {
  const i = ss(t), s = i !== t && !/* @__PURE__ */ $e(t);
  let o = n, a = !1;
  if (i !== t)
    if (s) {
      const c = Ht(t);
      a = r.length === 0, o = function(u, m, w) {
        return a && (a = !1, u = c(u)), n.call(this, u, c(m), w, t);
      };
    } else n.length > 3 && (o = function(c, u, m) {
      return n.call(this, c, u, m, t);
    });
  const l = i[e](o, ...r);
  return a ? Ht(t)(l) : l;
}
function Ss(t, e, n) {
  const r = /* @__PURE__ */ oe(t);
  Ve(r, "iterate", Zn);
  const i = r[e](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ Vo(n[0]) ? (n[0] = /* @__PURE__ */ oe(n[0]), r[e](...n)) : i;
}
function cr(t, e, n = []) {
  Ct(), ko();
  const r = (/* @__PURE__ */ oe(t))[e].apply(t, n);
  return Ro(), Ot(), r;
}
const ph = /* @__PURE__ */ So("__proto__,__v_isRef,__isVue"), Dc = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(Rt)
);
function gh(t) {
  Rt(t) || (t = String(t));
  const e = /* @__PURE__ */ oe(this);
  return Ve(e, "has", t), e.hasOwnProperty(t);
}
class Mc {
  constructor(e = !1, n = !1) {
    this._isReadonly = e, this._isShallow = n;
  }
  get(e, n, r) {
    if (n === "__v_skip") return e.__v_skip;
    const i = this._isReadonly, s = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return s;
    if (n === "__v_raw")
      return r === (i ? s ? Nh : Lc : s ? _c : Vc).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(r) ? e : void 0;
    const o = q(e);
    if (!i) {
      let l;
      if (o && (l = dh[n]))
        return l;
      if (n === "hasOwnProperty")
        return gh;
    }
    const a = Reflect.get(
      e,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Le(e) ? e : r
    );
    if ((Rt(n) ? Dc.has(n) : ph(n)) || (i || Ve(e, "get", n), s))
      return a;
    if (/* @__PURE__ */ Le(a)) {
      const l = o && xo(n) ? a : a.value;
      return i && he(l) ? /* @__PURE__ */ Zs(l) : l;
    }
    return he(a) ? i ? /* @__PURE__ */ Zs(a) : /* @__PURE__ */ Mo(a) : a;
  }
}
class Uc extends Mc {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, n, r, i) {
    let s = e[n];
    const o = q(e) && xo(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ mt(s);
      if (!/* @__PURE__ */ $e(r) && !/* @__PURE__ */ mt(r) && (s = /* @__PURE__ */ oe(s), r = /* @__PURE__ */ oe(r)), !o && /* @__PURE__ */ Le(s) && !/* @__PURE__ */ Le(r))
        return c || (s.value = r), !0;
    }
    const a = o ? Number(n) < e.length : se(e, n), l = Reflect.set(
      e,
      n,
      r,
      /* @__PURE__ */ Le(e) ? e : i
    );
    return e === /* @__PURE__ */ oe(i) && l && (a ? xt(r, s) && Wt(e, "set", n, r) : Wt(e, "add", n, r)), l;
  }
  deleteProperty(e, n) {
    const r = se(e, n);
    e[n];
    const i = Reflect.deleteProperty(e, n);
    return i && r && Wt(e, "delete", n, void 0), i;
  }
  has(e, n) {
    const r = Reflect.has(e, n);
    return (!Rt(n) || !Dc.has(n)) && Ve(e, "has", n), r;
  }
  ownKeys(e) {
    return Ve(
      e,
      "iterate",
      q(e) ? "length" : Cn
    ), Reflect.ownKeys(e);
  }
}
class mh extends Mc {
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
const yh = /* @__PURE__ */ new Uc(), bh = /* @__PURE__ */ new mh(), vh = /* @__PURE__ */ new Uc(!0);
const Ys = (t) => t, $r = (t) => Reflect.getPrototypeOf(t);
function Ih(t, e, n) {
  return function(...r) {
    const i = this.__v_raw, s = /* @__PURE__ */ oe(i), o = mn(s), a = t === "entries" || t === Symbol.iterator && o, l = t === "keys" && o, c = i[t](...r), u = n ? Ys : e ? In : nt;
    return !e && Ve(
      s,
      "iterate",
      l ? Xs : Cn
    ), ke(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: m, done: w } = c.next();
          return w ? { value: m, done: w } : {
            value: a ? [u(m[0]), u(m[1])] : u(m),
            done: w
          };
        }
      }
    );
  };
}
function ei(t) {
  return function(...e) {
    return t === "delete" ? !1 : t === "clear" ? void 0 : this;
  };
}
function wh(t, e) {
  const n = {
    get(i) {
      const s = this.__v_raw, o = /* @__PURE__ */ oe(s), a = /* @__PURE__ */ oe(i);
      t || (xt(i, a) && Ve(o, "get", i), Ve(o, "get", a));
      const { has: l } = $r(o), c = e ? Ys : t ? In : nt;
      if (l.call(o, i))
        return c(s.get(i));
      if (l.call(o, a))
        return c(s.get(a));
      s !== o && s.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !t && Ve(/* @__PURE__ */ oe(i), "iterate", Cn), i.size;
    },
    has(i) {
      const s = this.__v_raw, o = /* @__PURE__ */ oe(s), a = /* @__PURE__ */ oe(i);
      return t || (xt(i, a) && Ve(o, "has", i), Ve(o, "has", a)), i === a ? s.has(i) : s.has(i) || s.has(a);
    },
    forEach(i, s) {
      const o = this, a = o.__v_raw, l = /* @__PURE__ */ oe(a), c = e ? Ys : t ? In : nt;
      return !t && Ve(l, "iterate", Cn), a.forEach((u, m) => i.call(s, c(u), c(m), o));
    }
  };
  return ke(
    n,
    t ? {
      add: ei("add"),
      set: ei("set"),
      delete: ei("delete"),
      clear: ei("clear")
    } : {
      add(i) {
        const s = /* @__PURE__ */ oe(this), o = $r(s), a = /* @__PURE__ */ oe(i), l = !e && !/* @__PURE__ */ $e(i) && !/* @__PURE__ */ mt(i) ? a : i;
        return o.has.call(s, l) || xt(i, l) && o.has.call(s, i) || xt(a, l) && o.has.call(s, a) || (s.add(l), Wt(s, "add", l, l)), this;
      },
      set(i, s) {
        !e && !/* @__PURE__ */ $e(s) && !/* @__PURE__ */ mt(s) && (s = /* @__PURE__ */ oe(s));
        const o = /* @__PURE__ */ oe(this), { has: a, get: l } = $r(o);
        let c = a.call(o, i);
        c || (i = /* @__PURE__ */ oe(i), c = a.call(o, i));
        const u = l.call(o, i);
        return o.set(i, s), c ? xt(s, u) && Wt(o, "set", i, s) : Wt(o, "add", i, s), this;
      },
      delete(i) {
        const s = /* @__PURE__ */ oe(this), { has: o, get: a } = $r(s);
        let l = o.call(s, i);
        l || (i = /* @__PURE__ */ oe(i), l = o.call(s, i)), a && a.call(s, i);
        const c = s.delete(i);
        return l && Wt(s, "delete", i, void 0), c;
      },
      clear() {
        const i = /* @__PURE__ */ oe(this), s = i.size !== 0, o = i.clear();
        return s && Wt(
          i,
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
  ].forEach((i) => {
    n[i] = Ih(i, t, e);
  }), n;
}
function Do(t, e) {
  const n = wh(t, e);
  return (r, i, s) => i === "__v_isReactive" ? !t : i === "__v_isReadonly" ? t : i === "__v_isShallow" ? e : i === "__v_raw" ? r : Reflect.get(
    se(n, i) && i in r ? n : r,
    i,
    s
  );
}
const Th = {
  get: /* @__PURE__ */ Do(!1, !1)
}, Eh = {
  get: /* @__PURE__ */ Do(!1, !0)
}, Sh = {
  get: /* @__PURE__ */ Do(!0, !1)
};
const Vc = /* @__PURE__ */ new WeakMap(), _c = /* @__PURE__ */ new WeakMap(), Lc = /* @__PURE__ */ new WeakMap(), Nh = /* @__PURE__ */ new WeakMap();
function xh(t) {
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
function Mo(t) {
  return /* @__PURE__ */ mt(t) ? t : Uo(
    t,
    !1,
    yh,
    Th,
    Vc
  );
}
// @__NO_SIDE_EFFECTS__
function Ah(t) {
  return Uo(
    t,
    !1,
    vh,
    Eh,
    _c
  );
}
// @__NO_SIDE_EFFECTS__
function Zs(t) {
  return Uo(
    t,
    !0,
    bh,
    Sh,
    Lc
  );
}
function Uo(t, e, n, r, i) {
  if (!he(t) || t.__v_raw && !(e && t.__v_isReactive) || t.__v_skip || !Object.isExtensible(t))
    return t;
  const s = i.get(t);
  if (s)
    return s;
  const o = xh(Zf(t));
  if (o === 0)
    return t;
  const a = new Proxy(
    t,
    o === 2 ? r : n
  );
  return i.set(t, a), a;
}
// @__NO_SIDE_EFFECTS__
function Qt(t) {
  return /* @__PURE__ */ mt(t) ? /* @__PURE__ */ Qt(t.__v_raw) : !!(t && t.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function mt(t) {
  return !!(t && t.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function $e(t) {
  return !!(t && t.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Vo(t) {
  return t ? !!t.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function oe(t) {
  const e = t && t.__v_raw;
  return e ? /* @__PURE__ */ oe(e) : t;
}
function Ph(t) {
  return !se(t, "__v_skip") && Object.isExtensible(t) && yc(t, "__v_skip", !0), t;
}
const nt = (t) => he(t) ? /* @__PURE__ */ Mo(t) : t, In = (t) => he(t) ? /* @__PURE__ */ Zs(t) : t;
// @__NO_SIDE_EFFECTS__
function Le(t) {
  return t ? t.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function xe(t) {
  return kh(t, !1);
}
function kh(t, e) {
  return /* @__PURE__ */ Le(t) ? t : new Rh(t, e);
}
class Rh {
  constructor(e, n) {
    this.dep = new Oo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? e : /* @__PURE__ */ oe(e), this._value = n ? e : nt(e), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(e) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ $e(e) || /* @__PURE__ */ mt(e);
    e = r ? e : /* @__PURE__ */ oe(e), xt(e, n) && (this._rawValue = e, this._value = r ? e : nt(e), this.dep.trigger());
  }
}
function ze(t) {
  return /* @__PURE__ */ Le(t) ? t.value : t;
}
const Ch = {
  get: (t, e, n) => e === "__v_raw" ? t : ze(Reflect.get(t, e, n)),
  set: (t, e, n, r) => {
    const i = t[e];
    return /* @__PURE__ */ Le(i) && !/* @__PURE__ */ Le(n) ? (i.value = n, !0) : Reflect.set(t, e, n, r);
  }
};
function Fc(t) {
  return /* @__PURE__ */ Qt(t) ? t : new Proxy(t, Ch);
}
class Oh {
  constructor(e, n, r) {
    this.fn = e, this.setter = n, this._value = void 0, this.dep = new Oo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ar - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ge !== this)
      return xc(this, !0), !0;
  }
  get value() {
    const e = this.dep.track();
    return kc(this), e && (e.version = this.dep.version), this._value;
  }
  set value(e) {
    this.setter && this.setter(e);
  }
}
// @__NO_SIDE_EFFECTS__
function Dh(t, e, n = !1) {
  let r, i;
  return te(t) ? r = t : (r = t.get, i = t.set), new Oh(r, i, n);
}
const ti = {}, xi = /* @__PURE__ */ new WeakMap();
let Sn;
function Mh(t, e = !1, n = Sn) {
  if (n) {
    let r = xi.get(n);
    r || xi.set(n, r = []), r.push(t);
  }
}
function Uh(t, e, n = pe) {
  const { immediate: r, deep: i, once: s, scheduler: o, augmentJob: a, call: l, onStop: c } = n, u = (B) => i ? B : /* @__PURE__ */ $e(B) || i === !1 || i === 0 ? Tt(B, 1) : Tt(B);
  let m, w, N, T, S = !1, x = !1;
  if (/* @__PURE__ */ Le(t) ? (w = () => t.value, S = /* @__PURE__ */ $e(t)) : /* @__PURE__ */ Qt(t) ? (w = () => u(t), S = !0) : q(t) ? (x = !0, S = t.some((B) => /* @__PURE__ */ Qt(B) || /* @__PURE__ */ $e(B)), w = () => t.map((B) => {
    if (/* @__PURE__ */ Le(B))
      return B.value;
    if (/* @__PURE__ */ Qt(B))
      return u(B);
    if (te(B))
      return l ? l(B, 2) : B();
  })) : te(t) ? e ? w = l ? () => l(t, 2) : t : w = () => {
    if (N) {
      Ct();
      try {
        N();
      } finally {
        Ot();
      }
    }
    const B = Sn;
    Sn = m;
    try {
      return l ? l(t, 3, [T]) : t(T);
    } finally {
      Sn = B;
    }
  } : w = At, e && i) {
    const B = w, g = i === !0 ? 1 / 0 : i;
    w = () => Tt(B(), x ? g + 1 : g);
  }
  const L = Ec(), M = () => {
    m.stop(), L && L.active && No(L.effects, m);
  };
  let H = !1;
  if (s && e) {
    const B = e;
    e = (...g) => {
      H = !0;
      try {
        return B(...g);
      } finally {
        M();
      }
    };
  }
  let $ = x ? new Array(t.length).fill(ti) : ti;
  const ne = (B) => {
    if (!(H || !(m.flags & 1) || !m.dirty && !B))
      if (e) {
        const g = m.run();
        if (B || i || S || (x ? g.some((f, d) => xt(f, $[d])) : xt(g, $))) {
          const f = Sn;
          Ct();
          try {
            N && N(), Sn = m;
            const d = [
              g,
              // pass undefined as the old value when it's changed for the first time
              $ === ti ? void 0 : x && $[0] === ti ? [] : $,
              T
            ];
            $ = g, l ? l(e, 3, d) : (
              // @ts-expect-error
              e(...d)
            );
          } finally {
            Sn = f, Ot();
          }
        }
      } else
        m.run();
  };
  return a && a(ne), m = new Sc(w), m.scheduler = o ? () => o(ne, !1) : ne, T = (B) => Mh(B, !1, m), N = m.onStop = () => {
    const B = xi.get(m);
    if (B) {
      if (l)
        l(B, 4);
      else
        for (const g of B) g();
      xi.delete(m);
    }
  }, c && (m.onStop = () => {
    N(), c();
  }), e ? r ? ne(!0) : $ = m.run() : o ? o(ne.bind(null, !0), !0) : m.run(), M.pause = m.pause.bind(m), M.resume = m.resume.bind(m), M.stop = M, M;
}
function Tt(t, e = 1 / 0, n) {
  if (e <= 0 || !he(t) || t.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(t) || 0) >= e))
    return t;
  if (n.set(t, e), e--, /* @__PURE__ */ Le(t))
    Tt(t.value, e, n);
  else if (q(t))
    if (/* @__PURE__ */ Qt(t) && !/* @__PURE__ */ mt(t) && !/* @__PURE__ */ $e(t)) {
      const r = /* @__PURE__ */ oe(t);
      Ve(r, "iterate", Zn);
      for (let i = 0; i < r.length; i++) {
        const s = r[i];
        Tt(/* @__PURE__ */ Le(s) ? s : nt(s), e, n);
      }
    } else
      for (let r = 0; r < t.length; r++)
        Tt(t[r], e, n);
  else if (Yn(t) || mn(t))
    t.forEach((r) => {
      Tt(r, e, n);
    });
  else if (gc(t)) {
    for (const i in t)
      Tt(t[i], e, n);
    const r = /* @__PURE__ */ oe(t);
    for (const i of Object.getOwnPropertySymbols(r))
      Object.prototype.propertyIsEnumerable.call(r, i) && Tt(t[i], e, n);
  }
  return t;
}
function Wr(t, e, n, r) {
  try {
    return r ? t(...r) : t();
  } catch (i) {
    os(i, e, n);
  }
}
function yt(t, e, n, r) {
  if (te(t)) {
    const i = Wr(t, e, n, r);
    return i && dc(i) && i.catch((s) => {
      os(s, e, n, void 0, !0);
    }), i;
  }
  if (q(t)) {
    const i = [];
    for (let s = 0; s < t.length; s++)
      i.push(yt(t[s], e, n, r));
    return i;
  }
}
function os(t, e, n, r = !0, i = !1) {
  const s = e ? e.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: a } = e && e.appContext.config || pe;
  if (e) {
    let l = e.parent;
    const c = e.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const m = l.ec;
      if (m && !l.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || l.scope.active)) {
        for (let w = 0; w < m.length; w++)
          if (m[w](t, c, u) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      Ct(), Wr(o, null, 10, [
        t,
        c,
        u
      ]), Ot();
      return;
    }
  }
  Vh(t, n, s, r, a);
}
function Vh(t, e, n, r = !0, i = !1) {
  if (i)
    throw t;
  console.error(t);
}
const Be = [];
let ft = -1;
const Et = [];
let cn = null, Wn = 0;
const jc = /* @__PURE__ */ Promise.resolve();
let Ai = null;
function _h(t) {
  const e = Ai || jc;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function Lh(t) {
  let e = ft + 1, n = Be.length;
  for (; e < n; ) {
    const r = e + n >>> 1, i = Be[r], s = Pr(i);
    s < t || s === t && i.flags & 2 ? e = r + 1 : n = r;
  }
  return e;
}
function _o(t) {
  if (!(t.flags & 1)) {
    const e = Pr(t), n = Be[Be.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= Pr(n) ? Be.push(t) : Be.splice(Lh(e), 0, t), t.flags |= 1, zc();
  }
}
function zc() {
  Ai || (Ai = jc.then(Wc));
}
function Fh(t) {
  if (!q(t))
    cn && t.id === -1 ? cn.splice(Wn + 1, 0, t) : t.flags & 1 || (Et.push(t), t.flags |= 1);
  else
    for (let e = 0; e < t.length; e++)
      Et.push(t[e]);
  zc();
}
function Hc(t, e, n, r = ft + 1) {
  for (; r < Be.length; r++) {
    const i = Be[r];
    if (i && i.flags & 2) {
      if (t && i.id !== t.uid || e !== void 0 && !(i.id >= e))
        continue;
      Be.splice(r, 1), r = t ? r - 1 : ft, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Bc(t, e, n = 0) {
  if (Et.length) {
    let r = Et, i = 0;
    if (e) {
      r = [];
      for (let o = 0; o < Et.length; o++) {
        const a = Et[o];
        (a.i !== void 0 ? !a.i || a.i.uid < n : e.has(a)) ? Et[i++] = a : r.push(a);
      }
    }
    const s = [...new Set(r)].sort((o, a) => Pr(o) - Pr(a));
    if (Et.length = i, cn) {
      for (let o = 0; o < s.length; o++)
        cn.push(s[o]);
      return;
    }
    for (cn = s, Wn = 0; Wn < cn.length; Wn++) {
      const o = cn[Wn];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    cn = null, Wn = 0;
  }
}
let Ns = !1;
function jh(t, e) {
  if (Ns) {
    t();
    return;
  }
  const n = e === void 0 ? void 0 : new Set(Et);
  t(), Ns = !0;
  try {
    Hc(void 0, e), Bc(void 0, n, e);
  } finally {
    Ns = !1;
  }
}
const Pr = (t) => t.id == null ? t.flags & 2 ? -1 : 1 / 0 : t.id;
function Wc(t) {
  try {
    for (ft = 0; ft < Be.length; ft++) {
      const e = Be[ft];
      e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Wr(
        e,
        e.i,
        e.i ? 15 : 14
      ), e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; ft < Be.length; ft++) {
      const e = Be[ft];
      e && (e.flags &= -2);
    }
    ft = -1, Be.length = 0, Bc(), Ai = null, (Be.length || Et.length) && Wc();
  }
}
let lt = null, Jc = null;
function Pi(t) {
  const e = lt;
  return lt = t, Jc = t && t.type.__scopeId || null, e;
}
function zh(t, e = lt, n) {
  if (!e || t._n)
    return t;
  const r = (...i) => {
    r._d && Qa(-1);
    const s = Pi(e), o = On.length;
    let a;
    try {
      a = t(...i);
    } finally {
      for (let l = On.length; l > o; l--) pu();
      Pi(s), r._d && Qa(1);
    }
    return a;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Fa(t, e) {
  if (lt === null)
    return t;
  const n = us(lt), r = t.dirs || (t.dirs = []);
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    let o = s[0];
    const a = s[1], l = s[2], c = s[3] === void 0 ? pe : s[3];
    o && (te(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && Tt(a), r.push({
      dir: o,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return t;
}
function Tn(t, e, n, r) {
  let i = t;
  if (r === "beforeMount")
    t._mount = t;
  else if (r === "beforeUpdate") {
    const a = e && e._mount;
    a && (a._latest = t, t._mount = a);
  } else if (r === "mounted") {
    const a = t._latest;
    t._mount = t._latest = void 0, a && (i = a, a._mount = void 0);
  }
  const s = i.dirs, o = e && e.dirs;
  for (let a = 0; a < s.length; a++) {
    let l = s[a];
    o ? l.oldValue = o[a].value : r === "mounted" && l.oldValue !== void 0 && (l = ke({}, l, { oldValue: void 0 }));
    let c = l.dir[r];
    c && (Ct(), yt(c, n, 8, [
      t.el,
      l,
      i,
      e
    ]), Ot());
  }
}
function Hh(t, e) {
  if (We) {
    let n = We.provides;
    const r = We.parent && We.parent.provides;
    r === n && (n = We.provides = Object.create(r)), n[t] = e;
  }
}
function hi(t, e, n = !1) {
  const r = Wd();
  if (r || Kn) {
    let i = Kn ? Kn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (i && t in i)
      return i[t];
    if (arguments.length > 1)
      return n && te(e) ? e.call(r && r.proxy) : e;
  }
}
const Bh = /* @__PURE__ */ Symbol.for("v-scx"), Wh = () => hi(Bh);
function di(t, e, n) {
  return Gc(t, e, n);
}
function Gc(t, e, n = pe) {
  const { immediate: r, deep: i, flush: s, once: o } = n, a = ke({}, n), l = e && r || !e && s !== "post";
  let c;
  if (Or) {
    if (s === "sync") {
      const T = Wh();
      c = T.__watcherHandles || (T.__watcherHandles = []);
    } else if (!l) {
      const T = () => {
      };
      return T.stop = At, T.resume = At, T.pause = At, T;
    }
  }
  let u = We, m;
  if (u && Ec() !== u.scope)
    if (u.scope.active) {
      const T = u.scope.run(() => new Tc());
      T.run(
        () => ch(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              u = null, m && (m.i = null);
            })
          )
        )
      ), a.onStop = () => T.stop();
    } else
      u = null;
  a.call = (T, S, x) => yt(T, u, S, x);
  let w = !1;
  s === "post" ? a.scheduler = (T) => {
    T.i = u, je(T, u && u.suspense);
  } : s !== "sync" && (w = !0, a.scheduler = (T, S) => {
    S ? T() : _o(T);
  }), a.augmentJob = (T) => {
    m = T, e && (T.flags |= 4), w && (T.flags |= 2, u && (T.id = u.uid, T.i = u));
  };
  const N = Uh(t, e, a);
  return Or && (c ? c.push(N) : l && N()), N;
}
function Jh(t, e, n) {
  const r = this.proxy, i = ve(t) ? t.includes(".") ? Kc(r, t) : () => r[t] : t.bind(r, r);
  let s;
  te(e) ? s = e : (s = e.handler, n = e);
  const o = Jr(this), a = Gc(i, s.bind(r), n);
  return o(), a;
}
function Kc(t, e) {
  const n = e.split(".");
  return () => {
    let r = t;
    for (let i = 0; i < n.length && r; i++)
      r = r[n[i]];
    return r;
  };
}
const ln = /* @__PURE__ */ new WeakMap(), qc = /* @__PURE__ */ Symbol("_vte"), as = (t) => t.__isTeleport, xn = (t) => t && (t.disabled || t.disabled === ""), Gh = (t) => t && (t.defer || t.defer === ""), ja = (t) => typeof SVGElement < "u" && t instanceof SVGElement, za = (t) => typeof MathMLElement == "function" && t instanceof MathMLElement, Qs = (t, e) => {
  const n = t && t.to;
  return ve(n) ? e ? e(n) : null : n;
}, Kh = {
  name: "Teleport",
  __isTeleport: !0,
  process(t, e, n, r, i, s, o, a, l, c) {
    const {
      mc: u,
      pc: m,
      pbc: w,
      o: { insert: N, querySelector: T, createText: S, createComment: x, parentNode: L }
    } = c, M = xn(e.props);
    let { dynamicChildren: H } = e;
    const $ = (g, f, d) => {
      g.shapeFlag & 16 && u(
        g.children,
        f,
        d,
        i,
        s,
        o,
        a,
        l
      );
    }, ne = (g = e) => {
      const f = xn(g.props), d = g.target = Qs(g.props, T), v = $s(d, g, S, N);
      d && (o !== "svg" && ja(d) ? o = "svg" : o !== "mathml" && za(d) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(d), f || ($(g, d, v), fr(g, !1)));
    }, B = (g) => {
      const f = () => {
        if (ln.get(g) === f) {
          if (ln.delete(g), xn(g.props)) {
            const d = L(g.el) || n;
            $(g, d, g.anchor), fr(g, !0);
          }
          ne(g);
        }
      };
      ln.set(g, f), je(f, s);
    };
    if (t == null) {
      const g = e.el = S(""), f = e.anchor = S("");
      if (N(g, n, r), N(f, n, r), Gh(e.props) || s && s.pendingBranch) {
        B(e);
        return;
      }
      M && ($(e, n, f), fr(e, !0)), ne();
    } else {
      e.el = t.el;
      const g = e.anchor = t.anchor, f = ln.get(t);
      if (f) {
        f.flags |= 8, ln.delete(t), B(e);
        return;
      }
      e.targetStart = t.targetStart;
      const d = e.target = t.target, v = e.targetAnchor = t.targetAnchor, b = xn(t.props), I = b ? n : d, p = b ? g : v;
      if (o === "svg" || ja(d) ? o = "svg" : (o === "mathml" || za(d)) && (o = "mathml"), H ? (w(
        t.dynamicChildren,
        H,
        I,
        i,
        s,
        o,
        a
      ), Bo(t, e, !0)) : l || m(
        t,
        e,
        I,
        p,
        i,
        s,
        o,
        a,
        !1
      ), M)
        b ? e.props && t.props && e.props.to !== t.props.to && (e.props.to = t.props.to) : ni(
          e,
          n,
          g,
          c,
          1
        );
      else if ((e.props && e.props.to) !== (t.props && t.props.to)) {
        const Te = Qs(e.props, T);
        Te && (e.target = Te, ni(
          e,
          Te,
          null,
          c,
          0
        ));
      } else b && ni(
        e,
        d,
        v,
        c,
        1
      );
      fr(e, M);
    }
  },
  remove(t, e, n, { um: r, o: { remove: i } }, s) {
    const {
      shapeFlag: o,
      children: a,
      anchor: l,
      targetStart: c,
      targetAnchor: u,
      target: m,
      props: w
    } = t, N = xn(w), T = s || !N, S = ln.get(t);
    if (S && (S.flags |= 8, ln.delete(t)), m && (i(c), i(u)), s && i(l), !S && (N || m) && o & 16)
      for (let x = 0; x < a.length; x++) {
        const L = a[x];
        r(
          L,
          e,
          n,
          T,
          !!L.dynamicChildren
        );
      }
  },
  move: ni,
  hydrate: qh
};
function ni(t, e, n, { o: { insert: r }, m: i }, s = 2) {
  s === 0 && (t.targetStart && r(t.targetStart, e, n), r(t.targetAnchor, e, n), n = t.targetAnchor);
  const { el: o, anchor: a, shapeFlag: l, children: c, props: u } = t, m = s === 2;
  if (m && r(o, e, n), !ln.has(t) && (!m || xn(u)) && l & 16)
    for (let w = 0; w < c.length; w++)
      i(
        c[w],
        e,
        n,
        2
      );
  m && r(a, e, n);
}
function qh(t, e, n, r, i, s, {
  o: { nextSibling: o, parentNode: a, querySelector: l, insert: c, createText: u }
}, m) {
  function w(x, L) {
    let M = L;
    for (; M; ) {
      if (M && M.nodeType === 8) {
        if (M.data === "teleport start anchor")
          e.targetStart = M;
        else if (M.data === "teleport anchor") {
          e.targetAnchor = M, x._lpa = e.targetAnchor && o(e.targetAnchor);
          break;
        }
      }
      M = o(M);
    }
  }
  function N(x, L) {
    L.anchor = m(
      o(x),
      L,
      a(x),
      n,
      r,
      i,
      s
    );
  }
  const T = e.target = Qs(
    e.props,
    l
  ), S = xn(e.props);
  if (T) {
    const x = T._lpa || T.firstChild;
    if (e.shapeFlag & 16)
      if (S)
        w(T, x), N(t, e), e.targetAnchor || $s(
          T,
          e,
          u,
          c,
          // if target is the same as the main view, insert anchors before current node
          // to avoid hydrating mismatch
          a(t) === T ? t : null
        );
      else {
        e.anchor = o(t), w(T, x);
        const L = !!e.targetAnchor;
        L || $s(T, e, u, c), m(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          L ? x && o(x) : null,
          e,
          T,
          n,
          r,
          i,
          s,
          e.targetAnchor
        );
      }
    fr(e, S);
  } else S && e.shapeFlag & 16 && (N(t, e), e.targetStart = t, e.targetAnchor = o(t));
  return e.anchor && o(e.anchor);
}
const Xh = Kh;
function fr(t, e) {
  const n = t.ctx;
  n && n.ut && (e ? n.ut(t.el, t.anchor) : n.ut(t.targetStart, t.targetAnchor));
}
function $s(t, e, n, r, i = null) {
  const s = e.targetStart = n(""), o = e.targetAnchor = n("");
  return s[qc] = o, t && (r(s, t, i), r(o, t, i)), o;
}
const xs = /* @__PURE__ */ Symbol("_leaveCb");
function Yh(t) {
  let e = t[0];
  if (t.length > 1) {
    for (const n of t)
      if (n.type !== bt) {
        e = n;
        break;
      }
  }
  return e;
}
function Xc(t) {
  if (!Lo(t))
    return as(t.type) && t.children ? Yh(t.children) : t;
  if (t.component)
    return t.component.subTree;
  const { shapeFlag: e, children: n } = t;
  if (n) {
    if (e & 16)
      return n[0];
    if (e & 32 && te(n.default))
      return n.default();
  }
}
function br(t, e) {
  if (t.shapeFlag & 6 && t.component) {
    t.transition = e;
    const n = t.component.subTree;
    br(
      as(n.type) && Xc(n) || n,
      e
    );
  } else if (t.shapeFlag & 128) {
    const n = t.suspense;
    if (n) {
      const r = n.isHydrating ? n.pendingBranch : n.activeBranch;
      r && br(r, e.clone(r));
    } else
      t.ssContent.transition = e.clone(t.ssContent), t.ssFallback.transition = e.clone(t.ssFallback);
  } else if (t.transition = e, t.type === Ne && q(t.children)) {
    const n = nu(t.children, !1);
    n && br(n, e);
  }
}
function eo(t) {
  if (t.component)
    return eo(t.component.subTree);
  if (t.type === Ne) {
    const e = q(t.children) && nu(t.children, !1);
    return e ? eo(e) : void 0;
  }
  if (t.type !== bt)
    return t;
}
// @__NO_SIDE_EFFECTS__
function Zh(t, e) {
  return te(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ke({ name: t.name }, e, { setup: t })
  ) : t;
}
function Yc(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
function Ha(t, e) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(t, e)) && !n.configurable);
}
const ki = /* @__PURE__ */ new WeakMap();
function vr(t, e, n, r, i = !1) {
  if (q(t)) {
    t.forEach(
      (S, x) => vr(
        S,
        e && (q(e) ? e[x] : e),
        n,
        r,
        i
      )
    );
    return;
  }
  if (Ir(r) && !i) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && vr(t, e, n, r.component.subTree);
    return;
  }
  const s = r.shapeFlag & 4 ? us(r.component) : r.el, o = i ? null : s, { i: a, r: l } = t, c = e && e.r, u = a.refs === pe ? a.refs = {} : a.refs, m = a.setupState, w = /* @__PURE__ */ oe(m), N = m === pe ? hc : (S) => Ha(u, S) ? !1 : se(w, S), T = (S, x) => !(x && Ha(u, x));
  if (c != null && c !== l) {
    if (Ba(e), ve(c))
      u[c] = null, N(c) && (m[c] = null);
    else if (/* @__PURE__ */ Le(c)) {
      const S = e;
      T(c, S.k) && (c.value = null), S.k && (u[S.k] = null);
    }
  }
  if (te(l))
    Wr(l, a, 12, [o, u]);
  else {
    const S = ve(l), x = /* @__PURE__ */ Le(l);
    if (S || x) {
      const L = () => {
        if (t.f) {
          const M = S ? N(l) ? m[l] : u[l] : T() || !t.k ? l.value : u[t.k];
          if (i)
            q(M) && No(M, s);
          else if (q(M))
            M.includes(s) || M.push(s);
          else if (S)
            u[l] = [s], N(l) && (m[l] = u[l]);
          else {
            const H = [s];
            T(l, t.k) && (l.value = H), t.k && (u[t.k] = H);
          }
        } else S ? (u[l] = o, N(l) && (m[l] = o)) : x && (T(l, t.k) && (l.value = o), t.k && (u[t.k] = o));
      };
      if (o) {
        const M = () => {
          L(), ki.delete(t);
        };
        M.id = -1, ki.set(t, M), je(M, n);
      } else
        Ba(t), L();
    }
  }
}
function Ba(t) {
  const e = ki.get(t);
  e && (e.flags |= 8, ki.delete(t));
}
rs().requestIdleCallback;
rs().cancelIdleCallback;
const Ir = (t) => !!t.type.__asyncLoader, Lo = (t) => t.type.__isKeepAlive;
function Qh(t, e) {
  Zc(t, "a", e);
}
function $h(t, e) {
  Zc(t, "da", e);
}
function Zc(t, e, n = We) {
  const r = t.__wdc || (t.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return t();
  });
  if (kr(e, r, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      Lo(i.parent.vnode) && ed(r, e, n, i), i = i.parent;
  }
}
function ed(t, e, n, r) {
  const i = kr(
    e,
    t,
    r,
    !0
    /* prepend */
  ), s = kr(
    "um",
    () => No(r[e], i),
    n
  );
  s.flags = 16;
}
function kr(t, e, n = We, r = !1) {
  if (n) {
    const i = n[t] || (n[t] = []), s = e.__weh || (e.__weh = (...o) => {
      Ct();
      const a = Jr(n), l = yt(e, n, t, o);
      return a(), Ot(), l;
    });
    return r ? i.unshift(s) : i.push(s), s;
  }
}
const en = (t) => (e, n = We) => {
  (!Or || t === "sp") && kr(t, (...r) => e(...r), n);
}, td = en("bm"), Fo = en("m"), nd = en(
  "bu"
), rd = en("u"), jo = en(
  "bum"
), id = en("um"), sd = en(
  "sp"
), od = en("rtg"), ad = en("rtc");
function ld(t, e = We) {
  kr("ec", t, e);
}
const cd = /* @__PURE__ */ Symbol.for("v-ndc");
function ud(t, e, n, r) {
  let i;
  const s = n, o = q(t);
  if (o || ve(t)) {
    const a = o && /* @__PURE__ */ Qt(t);
    let l = !1, c = !1;
    a && (l = !/* @__PURE__ */ $e(t), c = /* @__PURE__ */ mt(t), t = ss(t)), i = new Array(t.length);
    for (let u = 0, m = t.length; u < m; u++)
      i[u] = e(
        l ? c ? In(nt(t[u])) : nt(t[u]) : t[u],
        u,
        void 0,
        s
      );
  } else if (typeof t == "number")
    if (!Number.isInteger(t) || t < 0)
      i = [];
    else {
      i = new Array(t);
      for (let a = 0; a < t; a++)
        i[a] = e(a + 1, a, void 0, s);
    }
  else if (he(t))
    if (t[Symbol.iterator])
      i = Array.from(
        t,
        (a, l) => e(a, l, void 0, s)
      );
    else {
      const a = Object.keys(t);
      i = new Array(a.length);
      for (let l = 0, c = a.length; l < c; l++) {
        const u = a[l];
        i[l] = e(t[u], u, l, s);
      }
    }
  else
    i = [];
  return i;
}
const to = (t) => t ? vu(t) ? us(t) : to(t.parent) : null, wr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ke(/* @__PURE__ */ Object.create(null), {
    $: (t) => t,
    $el: (t) => t.vnode.el,
    $data: (t) => t.data,
    $props: (t) => t.props,
    $attrs: (t) => t.attrs,
    $slots: (t) => t.slots,
    $refs: (t) => t.refs,
    $parent: (t) => to(t.parent),
    $root: (t) => to(t.root),
    $host: (t) => t.ce,
    $emit: (t) => t.emit,
    $options: (t) => $c(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      _o(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = _h.bind(t.proxy)),
    $watch: (t) => Jh.bind(t)
  })
), As = (t, e) => t !== pe && !t.__isScriptSetup && se(t, e), fd = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: i, props: s, accessCache: o, type: a, appContext: l } = t;
    if (e[0] !== "$") {
      const w = o[e];
      if (w !== void 0)
        switch (w) {
          case 1:
            return r[e];
          case 2:
            return i[e];
          case 4:
            return n[e];
          case 3:
            return s[e];
        }
      else {
        if (As(r, e))
          return o[e] = 1, r[e];
        if (i !== pe && se(i, e))
          return o[e] = 2, i[e];
        if (se(s, e))
          return o[e] = 3, s[e];
        if (n !== pe && se(n, e))
          return o[e] = 4, n[e];
        no && (o[e] = 0);
      }
    }
    const c = wr[e];
    let u, m;
    if (c)
      return e === "$attrs" && Ve(t.attrs, "get", ""), c(t);
    if (
      // css module (injected by vue-loader)
      (u = a.__cssModules) && (u = u[e])
    )
      return u;
    if (n !== pe && se(n, e))
      return o[e] = 4, n[e];
    if (
      // global properties
      m = l.config.globalProperties, se(m, e)
    )
      return m[e];
  },
  set({ _: t }, e, n) {
    const { data: r, setupState: i, ctx: s } = t;
    return As(i, e) ? (i[e] = n, !0) : r !== pe && se(r, e) ? (r[e] = n, !0) : se(t.props, e) || e[0] === "$" && e.slice(1) in t ? !1 : (s[e] = n, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: n, ctx: r, appContext: i, props: s, type: o }
  }, a) {
    let l;
    return !!(n[a] || t !== pe && a[0] !== "$" && se(t, a) || As(e, a) || se(s, a) || se(r, a) || se(wr, a) || se(i.config.globalProperties, a) || (l = o.__cssModules) && l[a]);
  },
  defineProperty(t, e, n) {
    return n.get != null ? t._.accessCache[e] = 0 : se(n, "value") && this.set(t, e, n.value, null), Reflect.defineProperty(t, e, n);
  }
};
function Wa(t) {
  return q(t) ? t.reduce(
    (e, n) => (e[n] = null, e),
    {}
  ) : t;
}
let no = !0;
function hd(t) {
  const e = $c(t), n = t.proxy, r = t.ctx;
  no = !1, e.beforeCreate && Ja(e.beforeCreate, t, "bc");
  const {
    // state
    data: i,
    computed: s,
    methods: o,
    watch: a,
    provide: l,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: m,
    mounted: w,
    beforeUpdate: N,
    updated: T,
    activated: S,
    deactivated: x,
    beforeDestroy: L,
    beforeUnmount: M,
    destroyed: H,
    unmounted: $,
    render: ne,
    renderTracked: B,
    renderTriggered: g,
    errorCaptured: f,
    serverPrefetch: d,
    // public API
    expose: v,
    inheritAttrs: b,
    // assets
    components: I,
    directives: p,
    filters: Te
  } = e;
  if (c && dd(c, r, null), o)
    for (const ye in o) {
      const fe = o[ye];
      te(fe) && (r[ye] = fe.bind(n));
    }
  if (i) {
    const ye = i.call(n, n);
    he(ye) && (t.data = /* @__PURE__ */ Mo(ye));
  }
  if (no = !0, s)
    for (const ye in s) {
      const fe = s[ye], Vt = te(fe) ? fe.bind(n, n) : te(fe.get) ? fe.get.bind(n, n) : At, qe = !te(fe) && te(fe.set) ? fe.set.bind(n) : At, rt = Er({
        get: Vt,
        set: qe
      });
      Object.defineProperty(r, ye, {
        enumerable: !0,
        configurable: !0,
        get: () => rt.value,
        set: (Fe) => rt.value = Fe
      });
    }
  if (a)
    for (const ye in a)
      Qc(a[ye], r, n, ye);
  if (l) {
    const ye = te(l) ? l.call(n) : l;
    Reflect.ownKeys(ye).forEach((fe) => {
      Hh(fe, ye[fe]);
    });
  }
  u && Ja(u, t, "c");
  function Ee(ye, fe) {
    q(fe) ? fe.forEach((Vt) => ye(Vt.bind(n))) : fe && ye(fe.bind(n));
  }
  if (Ee(td, m), Ee(Fo, w), Ee(nd, N), Ee(rd, T), Ee(Qh, S), Ee($h, x), Ee(ld, f), Ee(ad, B), Ee(od, g), Ee(jo, M), Ee(id, $), Ee(sd, d), q(v))
    if (v.length) {
      const ye = t.exposed || (t.exposed = {});
      v.forEach((fe) => {
        Object.defineProperty(ye, fe, {
          get: () => n[fe],
          set: (Vt) => n[fe] = Vt,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  ne && t.render === At && (t.render = ne), b != null && (t.inheritAttrs = b), I && (t.components = I), p && (t.directives = p), d && Yc(t);
}
function dd(t, e, n = At) {
  q(t) && (t = ro(t));
  for (const r in t) {
    const i = t[r];
    let s;
    he(i) ? "default" in i ? s = hi(
      i.from || r,
      i.default,
      !0
    ) : s = hi(i.from || r) : s = hi(i), /* @__PURE__ */ Le(s) ? Object.defineProperty(e, r, {
      enumerable: !0,
      configurable: !0,
      get: () => s.value,
      set: (o) => s.value = o
    }) : e[r] = s;
  }
}
function Ja(t, e, n) {
  yt(
    q(t) ? t.map((r) => r.bind(e.proxy)) : t.bind(e.proxy),
    e,
    n
  );
}
function Qc(t, e, n, r) {
  let i = r.includes(".") ? Kc(n, r) : () => n[r];
  if (ve(t)) {
    const s = e[t];
    te(s) && di(i, s);
  } else if (te(t))
    di(i, t.bind(n));
  else if (he(t))
    if (q(t))
      t.forEach((s) => Qc(s, e, n, r));
    else {
      const s = te(t.handler) ? t.handler.bind(n) : e[t.handler];
      te(s) && di(i, s, t);
    }
}
function $c(t) {
  const e = t.type, { mixins: n, extends: r } = e, {
    mixins: i,
    optionsCache: s,
    config: { optionMergeStrategies: o }
  } = t.appContext, a = s.get(e);
  let l;
  return a ? l = a : !i.length && !n && !r ? l = e : (l = {}, i.length && i.forEach(
    (c) => Ri(l, c, o, !0)
  ), Ri(l, e, o)), he(e) && s.set(e, l), l;
}
function Ri(t, e, n, r = !1) {
  const { mixins: i, extends: s } = e;
  s && Ri(t, s, n, !0), i && i.forEach(
    (o) => Ri(t, o, n, !0)
  );
  for (const o in e)
    if (!(r && o === "expose")) {
      const a = pd[o] || n && n[o];
      t[o] = a ? a(t[o], e[o]) : e[o];
    }
  return t;
}
const pd = {
  data: Ga,
  props: Ka,
  emits: Ka,
  // objects
  methods: hr,
  computed: hr,
  // lifecycle
  beforeCreate: He,
  created: He,
  beforeMount: He,
  mounted: He,
  beforeUpdate: He,
  updated: He,
  beforeDestroy: He,
  beforeUnmount: He,
  destroyed: He,
  unmounted: He,
  activated: He,
  deactivated: He,
  errorCaptured: He,
  serverPrefetch: He,
  // assets
  components: hr,
  directives: hr,
  // watch
  watch: md,
  // provide / inject
  provide: Ga,
  inject: gd
};
function Ga(t, e) {
  return e ? t ? function() {
    return ke(
      te(t) ? t.call(this, this) : t,
      te(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function gd(t, e) {
  return hr(ro(t), ro(e));
}
function ro(t) {
  if (q(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++)
      e[t[n]] = t[n];
    return e;
  }
  return t;
}
function He(t, e) {
  return t ? [...new Set([].concat(t, e))] : e;
}
function hr(t, e) {
  return t ? ke(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function Ka(t, e) {
  return t ? q(t) && q(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : ke(
    /* @__PURE__ */ Object.create(null),
    Wa(t),
    Wa(e ?? {})
  ) : e;
}
function md(t, e) {
  if (!t) return e;
  if (!e) return t;
  const n = ke(/* @__PURE__ */ Object.create(null), t);
  for (const r in e)
    n[r] = He(t[r], e[r]);
  return n;
}
function eu() {
  return {
    app: null,
    config: {
      isNativeTag: hc,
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
let yd = 0;
function bd(t, e) {
  return function(r, i = null) {
    te(r) || (r = ke({}, r)), i != null && !he(i) && (i = null);
    const s = eu(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const c = s.app = {
      _uid: yd++,
      _component: r,
      _props: i,
      _container: null,
      _context: s,
      _instance: null,
      version: Yd,
      get config() {
        return s.config;
      },
      set config(u) {
      },
      use(u, ...m) {
        return o.has(u) || (u && te(u.install) ? (o.add(u), u.install(c, ...m)) : te(u) && (o.add(u), u(c, ...m))), c;
      },
      mixin(u) {
        return s.mixins.includes(u) || s.mixins.push(u), c;
      },
      component(u, m) {
        return m ? (s.components[u] = m, c) : s.components[u];
      },
      directive(u, m) {
        return m ? (s.directives[u] = m, c) : s.directives[u];
      },
      mount(u, m, w) {
        if (!l) {
          const N = c._ceVNode || $t(r, i);
          return N.appContext = s, w === !0 ? w = "svg" : w === !1 && (w = void 0), t(N, u, w), l = !0, c._container = u, u.__vue_app__ = c, us(N.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        l && (yt(
          a,
          c._instance,
          16
        ), t(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, m) {
        return s.provides[u] = m, c;
      },
      runWithContext(u) {
        const m = Kn;
        Kn = c;
        try {
          return u();
        } finally {
          Kn = m;
        }
      }
    };
    return c;
  };
}
let Kn = null;
const vd = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${dt(e)}Modifiers`] || t[`${zn(e)}Modifiers`];
function Id(t, e, ...n) {
  if (t.isUnmounted) return;
  const r = t.vnode.props || pe;
  let i = n;
  const s = e.startsWith("update:"), o = s && vd(r, e.slice(7));
  o && (o.trim && (i = n.map((u) => ve(u) ? u.trim() : u)), o.number && (i = i.map(Ao)));
  let a, l = r[a = Is(e)] || // also try camelCase event handler (#2249)
  r[a = Is(dt(e))];
  !l && s && (l = r[a = Is(zn(e))]), l && yt(
    l,
    t,
    6,
    i
  );
  const c = r[a + "Once"];
  if (c) {
    if (!t.emitted)
      t.emitted = {};
    else if (t.emitted[a])
      return;
    t.emitted[a] = !0, yt(
      c,
      t,
      6,
      i
    );
  }
}
const wd = /* @__PURE__ */ new WeakMap();
function tu(t, e, n = !1) {
  const r = n ? wd : e.emitsCache, i = r.get(t);
  if (i !== void 0)
    return i;
  const s = t.emits;
  let o = {}, a = !1;
  if (!te(t)) {
    const l = (c) => {
      const u = tu(c, e, !0);
      u && (a = !0, ke(o, u));
    };
    !n && e.mixins.length && e.mixins.forEach(l), t.extends && l(t.extends), t.mixins && t.mixins.forEach(l);
  }
  return !s && !a ? (he(t) && r.set(t, null), null) : (q(s) ? s.forEach((l) => o[l] = null) : ke(o, s), he(t) && r.set(t, o), o);
}
function ls(t, e) {
  return !t || !es(e) ? !1 : (e = e.slice(2), e = e === "Once" ? e : e.replace(/Once$/, ""), se(t, e[0].toLowerCase() + e.slice(1)) || se(t, zn(e)) || se(t, e));
}
function qa(t) {
  const {
    type: e,
    vnode: n,
    proxy: r,
    withProxy: i,
    propsOptions: [s],
    slots: o,
    attrs: a,
    emit: l,
    render: c,
    renderCache: u,
    props: m,
    data: w,
    setupState: N,
    ctx: T,
    inheritAttrs: S
  } = t, x = Pi(t);
  let L, M;
  try {
    if (n.shapeFlag & 4) {
      const $ = i || r, ne = $;
      L = St(
        c.call(
          ne,
          $,
          u,
          m,
          N,
          w,
          T
        )
      ), M = a;
    } else {
      const $ = e;
      L = St(
        $.length > 1 ? $(
          m,
          { attrs: a, slots: o, emit: l }
        ) : $(
          m,
          null
        )
      ), M = e.props ? a : Td(a);
    }
  } catch ($) {
    On.length = 0, os($, t, 1), L = $t(bt);
  }
  let H = L;
  if (M && S !== !1) {
    const $ = Object.keys(M), { shapeFlag: ne } = H;
    $.length && ne & 7 && (s && $.some(ts) && (M = Ed(
      M,
      s
    )), H = Qn(H, M, !1, !0));
  }
  if (n.dirs && (H = Qn(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const $ = as(H.type) && Xc(H) || H;
    br($, n.transition);
  }
  return L = H, Pi(x), L;
}
function nu(t, e = !0) {
  let n;
  for (let r = 0; r < t.length; r++) {
    const i = t[r];
    if (Wo(i)) {
      if (i.type !== bt || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const Td = (t) => {
  let e;
  for (const n in t)
    (n === "class" || n === "style" || es(n)) && ((e || (e = {}))[n] = t[n]);
  return e;
}, Ed = (t, e) => {
  const n = {};
  for (const r in t)
    (!ts(r) || !(r.slice(9) in e)) && (n[r] = t[r]);
  return n;
};
function Sd(t, e, n) {
  const { props: r, children: i, component: s } = t, { props: o, children: a, patchFlag: l } = e, c = s.emitsOptions;
  if (e.dirs || e.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return r ? Xa(r, o, c) : !!o;
    if (l & 8) {
      const u = e.dynamicProps;
      for (let m = 0; m < u.length; m++) {
        const w = u[m];
        if (ru(o, r, w) && !ls(c, w))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : r === o ? !1 : r ? o ? Xa(r, o, c) : !0 : !!o;
  return !1;
}
function Xa(t, e, n) {
  const r = Object.keys(e);
  if (r.length !== Object.keys(t).length)
    return !0;
  for (let i = 0; i < r.length; i++) {
    const s = r[i];
    if (!se(t, s) || ru(e, t, s) && !ls(n, s))
      return !0;
  }
  return !1;
}
function ru(t, e, n) {
  const r = t[n], i = e[n];
  return n === "style" && he(r) && he(i) ? !ir(r, i) : r !== i;
}
function Nd({ vnode: t, parent: e, suspense: n }, r) {
  for (; e; ) {
    const i = e.subTree;
    if (i.suspense && i.suspense.activeBranch === t && (i.suspense.vnode.el = i.el = r, t = i), i === t)
      (t = e.vnode).el = r, e = e.parent;
    else
      break;
  }
  n && n.activeBranch === t && (n.vnode.el = r);
}
const iu = {}, su = () => Object.create(iu), ou = (t) => Object.getPrototypeOf(t) === iu;
function xd(t, e, n, r = !1) {
  const i = {}, s = su();
  t.propsDefaults = /* @__PURE__ */ Object.create(null), au(t, e, i, s);
  for (const o in t.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? t.props = r ? i : /* @__PURE__ */ Ah(i) : t.type.props ? t.props = i : t.props = s, t.attrs = s;
}
function Ad(t, e, n, r) {
  const {
    props: i,
    attrs: s,
    vnode: { patchFlag: o }
  } = t, a = /* @__PURE__ */ oe(i), [l] = t.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const u = t.vnode.dynamicProps;
      for (let m = 0; m < u.length; m++) {
        let w = u[m];
        if (ls(t.emitsOptions, w))
          continue;
        const N = e[w];
        if (l)
          if (se(s, w))
            N !== s[w] && (s[w] = N, c = !0);
          else {
            const T = dt(w);
            i[T] = io(
              l,
              a,
              T,
              N,
              t,
              !1
            );
          }
        else
          N !== s[w] && (s[w] = N, c = !0);
      }
    }
  } else {
    au(t, e, i, s) && (c = !0);
    let u;
    for (const m in a)
      (!e || // for camelCase
      !se(e, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = zn(m)) === m || !se(e, u))) && (l ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[u] !== void 0) && (i[m] = io(
        l,
        a,
        m,
        void 0,
        t,
        !0
      )) : delete i[m]);
    if (s !== a)
      for (const m in s)
        (!e || !se(e, m)) && (delete s[m], c = !0);
  }
  c && Wt(t.attrs, "set", "");
}
function au(t, e, n, r) {
  const [i, s] = t.propsOptions;
  let o = !1, a;
  if (e)
    for (let l in e) {
      if (gr(l))
        continue;
      const c = e[l];
      let u;
      i && se(i, u = dt(l)) ? !s || !s.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : ls(t.emitsOptions, l) || (!(l in r) || c !== r[l]) && (r[l] = c, o = !0);
    }
  if (s) {
    const l = /* @__PURE__ */ oe(n), c = a || pe;
    for (let u = 0; u < s.length; u++) {
      const m = s[u];
      n[m] = io(
        i,
        l,
        m,
        c[m],
        t,
        !se(c, m)
      );
    }
  }
  return o;
}
function io(t, e, n, r, i, s) {
  const o = t[n];
  if (o != null) {
    const a = se(o, "default");
    if (a && r === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && te(l)) {
        const { propsDefaults: c } = i;
        if (n in c)
          r = c[n];
        else {
          const u = Jr(i);
          r = c[n] = l.call(
            null,
            e
          ), u();
        }
      } else
        r = l;
      i.ce && i.ce._setProp(n, r);
    }
    o[
      0
      /* shouldCast */
    ] && (s && !a ? r = !1 : o[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === zn(n)) && (r = !0));
  }
  return r;
}
const Pd = /* @__PURE__ */ new WeakMap();
function lu(t, e, n = !1) {
  const r = n ? Pd : e.propsCache, i = r.get(t);
  if (i)
    return i;
  const s = t.props, o = {}, a = [];
  let l = !1;
  if (!te(t)) {
    const u = (m) => {
      l = !0;
      const [w, N] = lu(m, e, !0);
      ke(o, w), N && a.push(...N);
    };
    !n && e.mixins.length && e.mixins.forEach(u), t.extends && u(t.extends), t.mixins && t.mixins.forEach(u);
  }
  if (!s && !l)
    return he(t) && r.set(t, Pn), Pn;
  if (q(s))
    for (let u = 0; u < s.length; u++) {
      const m = dt(s[u]);
      Ya(m) && (o[m] = pe);
    }
  else if (s)
    for (const u in s) {
      const m = dt(u);
      if (Ya(m)) {
        const w = s[u], N = o[m] = q(w) || te(w) ? { type: w } : ke({}, w), T = N.type;
        let S = !1, x = !0;
        if (q(T))
          for (let L = 0; L < T.length; ++L) {
            const M = T[L], H = te(M) && M.name;
            if (H === "Boolean") {
              S = !0;
              break;
            } else H === "String" && (x = !1);
          }
        else
          S = te(T) && T.name === "Boolean";
        N[
          0
          /* shouldCast */
        ] = S, N[
          1
          /* shouldCastTrue */
        ] = x, (S || se(N, "default")) && a.push(m);
      }
    }
  const c = [o, a];
  return he(t) && r.set(t, c), c;
}
function Ya(t) {
  return t[0] !== "$" && !gr(t);
}
const zo = (t) => t === "_" || t === "_ctx" || t === "$stable", Ho = (t) => q(t) ? t.map(St) : [St(t)], kd = (t, e, n) => {
  if (e._n)
    return e;
  const r = zh((...i) => Ho(e(...i)), n);
  return r._c = !1, r;
}, cu = (t, e, n) => {
  const r = t._ctx;
  for (const i in t) {
    if (zo(i)) continue;
    const s = t[i];
    if (te(s))
      e[i] = kd(i, s, r);
    else if (s != null) {
      const o = Ho(s);
      e[i] = () => o;
    }
  }
}, uu = (t, e) => {
  const n = Ho(e);
  t.slots.default = () => n;
}, fu = (t, e, n) => {
  for (const r in e)
    (n || !zo(r)) && (t[r] = e[r]);
}, Rd = (t, e, n) => {
  const r = t.slots = su();
  if (t.vnode.shapeFlag & 32) {
    const i = e._;
    i ? (fu(r, e, n), n && yc(r, "_", i, !0)) : cu(e, r);
  } else e && uu(t, e);
}, Cd = (t, e, n) => {
  const { vnode: r, slots: i } = t;
  let s = !0, o = pe;
  if (r.shapeFlag & 32) {
    const a = e._;
    a ? n && a === 1 ? s = !1 : fu(i, e, n) : (s = !e.$stable, cu(e, i)), o = e;
  } else e && (uu(t, e), o = { default: 1 });
  if (s)
    for (const a in i)
      !zo(a) && o[a] == null && delete i[a];
}, je = _d;
function Od(t) {
  return Dd(t);
}
function Dd(t, e) {
  const n = rs();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: i,
    patchProp: s,
    createElement: o,
    createText: a,
    createComment: l,
    setText: c,
    setElementText: u,
    parentNode: m,
    nextSibling: w,
    setScopeId: N = At,
    insertStaticContent: T
  } = t, S = (h, y, E, R = null, P = null, k = null, D = void 0, U = null, O = !!y.dynamicChildren) => {
    if (h === y)
      return;
    h && !ur(h, y) && (R = _t(h), Fe(h, P, k, !0), h = null), y.patchFlag === -2 && (O = !1, y.dynamicChildren = null), y.dynamicChildren && h && h.dynamicChildren && h.dynamicChildren.hasOnce && (y.dynamicChildren === Pn && (y.dynamicChildren = []), y.dynamicChildren.hasOnce = !0);
    const { type: A, ref: z, shapeFlag: _ } = y;
    switch (A) {
      case cs:
        x(h, y, E, R);
        break;
      case bt:
        L(h, y, E, R);
        break;
      case pi:
        h == null && M(y, E, R, D);
        break;
      case Ne:
        I(
          h,
          y,
          E,
          R,
          P,
          k,
          D,
          U,
          O
        );
        break;
      default:
        _ & 1 ? ne(
          h,
          y,
          E,
          R,
          P,
          k,
          D,
          U,
          O
        ) : _ & 6 ? p(
          h,
          y,
          E,
          R,
          P,
          k,
          D,
          U,
          O
        ) : (_ & 64 || _ & 128) && A.process(
          h,
          y,
          E,
          R,
          P,
          k,
          D,
          U,
          O,
          on
        );
    }
    z != null && P ? vr(z, h && h.ref, k, y || h, !y) : z == null && h && h.ref != null && vr(h.ref, null, k, h, !0);
  }, x = (h, y, E, R) => {
    if (h == null)
      r(
        y.el = a(y.children),
        E,
        R
      );
    else {
      const P = y.el = h.el;
      y.children !== h.children && c(P, y.children);
    }
  }, L = (h, y, E, R) => {
    h == null ? r(
      y.el = l(y.children || ""),
      E,
      R
    ) : y.el = h.el;
  }, M = (h, y, E, R) => {
    [h.el, h.anchor] = T(
      h.children,
      y,
      E,
      R,
      h.el,
      h.anchor
    );
  }, H = ({ el: h, anchor: y }, E, R) => {
    let P;
    for (; h && h !== y; )
      P = w(h), r(h, E, R), h = P;
    r(y, E, R);
  }, $ = ({ el: h, anchor: y }) => {
    let E;
    for (; h && h !== y; )
      E = w(h), i(h), h = E;
    i(y);
  }, ne = (h, y, E, R, P, k, D, U, O) => {
    if (y.type === "svg" ? D = "svg" : y.type === "math" && (D = "mathml"), h == null)
      B(
        y,
        E,
        R,
        P,
        k,
        D,
        U,
        O
      );
    else {
      const A = h.el && h.el._isVueCE ? h.el : null;
      try {
        A && A._beginPatch(), d(
          h,
          y,
          P,
          k,
          D,
          U,
          O
        );
      } finally {
        A && A._endPatch();
      }
    }
  }, B = (h, y, E, R, P, k, D, U) => {
    let O, A;
    const { props: z, shapeFlag: _, transition: W, dirs: X } = h;
    if (O = h.el = o(
      h.type,
      k,
      z && z.is,
      z
    ), _ & 8 ? u(O, h.children) : _ & 16 && f(
      h.children,
      O,
      null,
      R,
      P,
      Ps(h, k),
      D,
      U
    ), X && Tn(h, null, R, "created"), g(O, h, h.scopeId, D, R), z) {
      for (const ae in z)
        ae !== "value" && !gr(ae) && s(O, ae, null, z[ae], k, R);
      "value" in z && s(O, "value", null, z.value, k), (A = z.onVnodeBeforeMount) && It(A, R, h);
    }
    X && Tn(h, null, R, "beforeMount");
    const re = Md(P, W);
    re ? W.beforeEnter(O) : W && !W.persisted && (O[Vd] = !0), r(O, y, E), ((A = z && z.onVnodeMounted) || re || X) && je(() => {
      A && It(A, R, h), re && W.enter(O), X && Tn(h, null, R, "mounted");
    }, P);
  }, g = (h, y, E, R, P) => {
    if (E && N(h, E), R)
      for (let k = 0; k < R.length; k++)
        N(h, R[k]);
    if (P) {
      let k = P.subTree;
      if (y === k || du(k.type) && (k.ssContent === y || k.ssFallback === y)) {
        const D = P.vnode;
        g(
          h,
          D,
          D.scopeId,
          D.slotScopeIds,
          P.parent
        );
      }
    }
  }, f = (h, y, E, R, P, k, D, U, O = 0) => {
    for (let A = O; A < h.length; A++) {
      const z = h[A] = U ? Nt(h[A]) : St(h[A]);
      S(
        null,
        z,
        y,
        E,
        R,
        P,
        k,
        D,
        U
      );
    }
  }, d = (h, y, E, R, P, k, D) => {
    const U = y.el = h.el;
    let { patchFlag: O, dynamicChildren: A, dirs: z } = y;
    O |= h.patchFlag & 16;
    const _ = h.props || pe, W = y.props || pe;
    let X;
    if (E && En(E, !1), (X = W.onVnodeBeforeUpdate) && It(X, E, y, h), z && Tn(y, h, E, "beforeUpdate"), E && En(E, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    A && (!h.dynamicChildren || h.dynamicChildren.length !== A.length) && (O = 0, D = !1, A = null), (_.innerHTML && W.innerHTML == null || _.textContent && W.textContent == null) && u(U, ""), A ? v(
      h.dynamicChildren,
      A,
      U,
      E,
      R,
      Ps(y, P),
      k
    ) : D || fe(
      h,
      y,
      U,
      null,
      E,
      R,
      Ps(y, P),
      k,
      !1
    ), O > 0) {
      if (O & 16)
        b(U, _, W, E, P);
      else if (O & 2 && _.class !== W.class && s(U, "class", null, W.class, P), O & 4 && s(U, "style", _.style, W.style, P), O & 8) {
        const re = y.dynamicProps;
        for (let ae = 0; ae < re.length; ae++) {
          const le = re[ae], Ie = _[le], F = W[le];
          (F !== Ie || le === "value") && s(U, le, Ie, F, P, E);
        }
      }
      O & 1 && h.children !== y.children && u(U, y.children);
    } else !D && A == null && b(U, _, W, E, P);
    ((X = W.onVnodeUpdated) || z) && je(() => {
      X && It(X, E, y, h), z && Tn(y, h, E, "updated");
    }, R);
  }, v = (h, y, E, R, P, k, D) => {
    for (let U = 0; U < y.length; U++) {
      const O = h[U], A = y[U], z = O.el || Tr(O), _ = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        z && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (O.type === Ne || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ur(O, A) || // - In the case of a component, it could contain anything.
        O.shapeFlag & 198) ? m(z) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          E
        )
      );
      S(
        O,
        A,
        _,
        null,
        R,
        P,
        k,
        D,
        !0
      );
    }
  }, b = (h, y, E, R, P) => {
    if (y !== E) {
      if (y !== pe)
        for (const k in y)
          !gr(k) && !(k in E) && s(
            h,
            k,
            y[k],
            null,
            P,
            R
          );
      for (const k in E) {
        if (gr(k)) continue;
        const D = E[k], U = y[k];
        D !== U && k !== "value" && s(h, k, U, D, P, R);
      }
      "value" in E && s(h, "value", y.value, E.value, P);
    }
  }, I = (h, y, E, R, P, k, D, U, O) => {
    const A = y.el = h ? h.el : a(""), z = y.anchor = h ? h.anchor : a("");
    let { patchFlag: _, dynamicChildren: W, slotScopeIds: X } = y;
    X && (U = U ? U.concat(X) : X), h == null ? (r(A, E, R), r(z, E, R), f(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      y.children || [],
      E,
      z,
      P,
      k,
      D,
      U,
      O
    )) : _ > 0 && _ & 64 && W && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    h.dynamicChildren && h.dynamicChildren.length === W.length ? (v(
      h.dynamicChildren,
      W,
      E,
      P,
      k,
      D,
      U
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (y.key != null || P && y === P.subTree) && Bo(
      h,
      y,
      !0
      /* shallow */
    )) : fe(
      h,
      y,
      E,
      z,
      P,
      k,
      D,
      U,
      O
    );
  }, p = (h, y, E, R, P, k, D, U, O) => {
    y.slotScopeIds = U, h == null ? y.shapeFlag & 512 ? P.ctx.activate(
      y,
      E,
      R,
      D,
      O
    ) : Te(
      y,
      E,
      R,
      P,
      k,
      D,
      O
    ) : nn(h, y, O);
  }, Te = (h, y, E, R, P, k, D) => {
    const U = h.component = Bd(
      h,
      R,
      P
    );
    if (Lo(h) && (U.ctx.renderer = on), Jd(U, !1, D), U.asyncDep) {
      if (P && P.registerDep(
        U,
        Ee,
        D,
        k
      ), !h.el) {
        const O = U.subTree = $t(bt);
        L(null, O, y, E), h.placeholder = O.el;
      }
    } else
      Ee(
        U,
        h,
        y,
        E,
        P,
        k,
        D
      );
  }, nn = (h, y, E) => {
    const R = y.component = h.component;
    if (Sd(h, y, E))
      if (R.asyncDep && !R.asyncResolved) {
        y.el = h.el, y.placeholder = h.placeholder, ye(R, y, E);
        return;
      } else
        R.next = y, R.update();
    else
      y.el = h.el, y.placeholder = h.placeholder, R.vnode = y;
  }, Ee = (h, y, E, R, P, k, D) => {
    const U = () => {
      if (h.isMounted) {
        let { next: _, bu: W, u: X, parent: re, vnode: ae } = h;
        {
          const Y = hu(h);
          if (Y) {
            _ && (_.el = ae.el, ye(h, _, D)), Y.asyncDep.then(() => {
              const Ce = () => {
                h.job.flags & 8 || (P && P.pendingBranch ? je(Ce, P) : A());
              };
              Ce.flags = 48, je(Ce, P);
            });
            return;
          }
        }
        let le = _, Ie;
        En(h, !1), _ ? (_.el = ae.el, ye(h, _, D)) : _ = ae, W && fi(W), (Ie = _.props && _.props.onVnodeBeforeUpdate) && It(Ie, re, _, ae), En(h, !0);
        const F = qa(h), V = h.subTree;
        h.subTree = F, S(
          V,
          F,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          m(
            V.el || Tr(V)
          ),
          // anchor may have changed if it's in a fragment
          _t(V),
          h,
          P,
          k
        ), _.el = F.el, le === null && Nd(h, F.el), X && je(X, P), (Ie = _.props && _.props.onVnodeUpdated) && je(
          () => It(Ie, re, _, ae),
          P
        );
      } else {
        let _;
        const { el: W, props: X } = y, { bm: re, m: ae, parent: le, root: Ie, type: F } = h, V = Ir(y);
        En(h, !1), re && fi(re), !V && (_ = X && X.onVnodeBeforeMount) && It(_, le, y), En(h, !0);
        {
          Ie.ce && Ie.ce._hasShadowRoot() && Ie.ce._injectChildStyle(
            F,
            h.parent ? h.parent.type : void 0
          );
          const Y = h.subTree = qa(h);
          S(
            null,
            Y,
            E,
            R,
            h,
            P,
            k
          ), y.el = Y.el;
        }
        if (ae && je(ae, P), !V && (_ = X && X.onVnodeMounted)) {
          const Y = y;
          je(
            () => It(_, le, Y),
            P
          );
        }
        (y.shapeFlag & 256 || le && Ir(le.vnode) && le.vnode.shapeFlag & 256) && h.a && je(h.a, P), h.isMounted = !0, y = E = R = null;
      }
    };
    h.scope.on();
    const O = h.effect = new Sc(U);
    h.scope.off();
    const A = h.update = O.run.bind(O), z = h.job = O.runIfDirty.bind(O);
    z.i = h, z.id = h.uid, O.scheduler = () => _o(z), En(h, !0), A();
  }, ye = (h, y, E) => {
    y.component = h;
    const R = h.vnode.props;
    h.vnode = y, h.next = null, Ad(h, y.props, R, E), Cd(h, y.children, E), Ct(), Hc(h), Ot();
  }, fe = (h, y, E, R, P, k, D, U, O = !1) => {
    const A = h && h.children, z = h ? h.shapeFlag : 0, _ = y.children, { patchFlag: W, shapeFlag: X } = y;
    if (W > 0) {
      if (W & 128) {
        qe(
          A,
          _,
          E,
          R,
          P,
          k,
          D,
          U,
          O
        );
        return;
      } else if (W & 256) {
        Vt(
          A,
          _,
          E,
          R,
          P,
          k,
          D,
          U,
          O
        );
        return;
      }
    }
    X & 8 ? (z & 16 && rn(A, P, k), _ !== A && u(E, _)) : z & 16 ? X & 16 ? qe(
      A,
      _,
      E,
      R,
      P,
      k,
      D,
      U,
      O
    ) : rn(A, P, k, !0) : (z & 8 && u(E, ""), X & 16 && f(
      _,
      E,
      R,
      P,
      k,
      D,
      U,
      O
    ));
  }, Vt = (h, y, E, R, P, k, D, U, O) => {
    h = h || Pn, y = y || Pn;
    const A = h.length, z = y.length, _ = Math.min(A, z);
    let W;
    for (W = 0; W < _; W++) {
      const X = y[W] = O ? Nt(y[W]) : St(y[W]);
      S(
        h[W],
        X,
        E,
        null,
        P,
        k,
        D,
        U,
        O
      );
    }
    A > z ? rn(
      h,
      P,
      k,
      !0,
      !1,
      _
    ) : f(
      y,
      E,
      R,
      P,
      k,
      D,
      U,
      O,
      _
    );
  }, qe = (h, y, E, R, P, k, D, U, O) => {
    let A = 0;
    const z = y.length;
    let _ = h.length - 1, W = z - 1;
    for (; A <= _ && A <= W; ) {
      const X = h[A], re = y[A] = O ? Nt(y[A]) : St(y[A]);
      if (ur(X, re))
        S(
          X,
          re,
          E,
          null,
          P,
          k,
          D,
          U,
          O
        );
      else
        break;
      A++;
    }
    for (; A <= _ && A <= W; ) {
      const X = h[_], re = y[W] = O ? Nt(y[W]) : St(y[W]);
      if (ur(X, re))
        S(
          X,
          re,
          E,
          null,
          P,
          k,
          D,
          U,
          O
        );
      else
        break;
      _--, W--;
    }
    if (A > _) {
      if (A <= W) {
        const X = W + 1, re = X < z ? y[X].el : R;
        for (; A <= W; )
          S(
            null,
            y[A] = O ? Nt(y[A]) : St(y[A]),
            E,
            re,
            P,
            k,
            D,
            U,
            O
          ), A++;
      }
    } else if (A > W)
      for (; A <= _; )
        Fe(h[A], P, k, !0), A++;
    else {
      const X = A, re = A, ae = /* @__PURE__ */ new Map();
      for (A = re; A <= W; A++) {
        const we = y[A] = O ? Nt(y[A]) : St(y[A]);
        we.key != null && ae.set(we.key, A);
      }
      let le, Ie = 0;
      const F = W - re + 1;
      let V = !1, Y = 0;
      const Ce = new Array(F);
      for (A = 0; A < F; A++) Ce[A] = 0;
      for (A = X; A <= _; A++) {
        const we = h[A];
        if (Ie >= F) {
          Fe(we, P, k, !0);
          continue;
        }
        let vt;
        if (we.key != null)
          vt = ae.get(we.key);
        else
          for (le = re; le <= W; le++)
            if (Ce[le - re] === 0 && ur(we, y[le])) {
              vt = le;
              break;
            }
        vt === void 0 ? Fe(we, P, k, !0) : (Ce[vt - re] = A + 1, vt >= Y ? Y = vt : V = !0, S(
          we,
          y[vt],
          E,
          null,
          P,
          k,
          D,
          U,
          O
        ), Ie++);
      }
      const Lt = V ? Ud(Ce) : Pn;
      for (le = Lt.length - 1, A = F - 1; A >= 0; A--) {
        const we = re + A, vt = y[we], ka = y[we + 1], Ra = we + 1 < z ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          ka.el || Tr(ka)
        ) : R;
        Ce[A] === 0 ? S(
          null,
          vt,
          E,
          Ra,
          P,
          k,
          D,
          U,
          O
        ) : V && (le < 0 || A !== Lt[le] ? rt(vt, E, Ra, 2) : le--);
      }
    }
  }, rt = (h, y, E, R, P = null) => {
    const { el: k, type: D, transition: U, children: O, shapeFlag: A } = h;
    if (A & 6) {
      rt(h.component.subTree, y, E, R);
      return;
    }
    if (A & 128) {
      h.suspense.move(y, E, R);
      return;
    }
    if (A & 64) {
      D.move(h, y, E, on);
      return;
    }
    if (D === Ne) {
      r(k, y, E);
      for (let _ = 0; _ < O.length; _++)
        rt(O[_], y, E, R);
      r(h.anchor, y, E);
      return;
    }
    if (D === pi) {
      H(h, y, E);
      return;
    }
    if (R !== 2 && A & 1 && U)
      if (R === 0)
        U.persisted && !k[xs] ? r(k, y, E) : (U.beforeEnter(k), r(k, y, E), je(() => U.enter(k), P));
      else {
        const { leave: _, delayLeave: W, afterLeave: X } = U, re = () => {
          h.ctx.isUnmounted ? i(k) : r(k, y, E);
        }, ae = () => {
          const le = k._isLeaving || !!k[xs];
          k._isLeaving && k[xs](
            !0
            /* cancelled */
          ), U.persisted && !le ? re() : _(k, () => {
            re(), X && X();
          });
        };
        W ? W(k, re, ae) : ae();
      }
    else
      r(k, y, E);
  }, Fe = (h, y, E, R = !1, P = !1) => {
    const {
      type: k,
      props: D,
      ref: U,
      children: O,
      dynamicChildren: A,
      shapeFlag: z,
      patchFlag: _,
      dirs: W,
      cacheIndex: X,
      memo: re
    } = h;
    if ((_ === -2 || A && A.hasOnce) && (P = !1), U != null && (Ct(), vr(U, null, E, h, !0), Ot()), X != null && (!h.ctx || h.ctx === y) && (y.renderCache[X] = void 0), z & 256 && y.ctx.deactivate(h))
      return;
    const ae = z & 1 && W, le = !Ir(h);
    let Ie;
    if (le && (Ie = D && D.onVnodeBeforeUnmount) && It(Ie, y, h), z & 6)
      lr(h.component, E, R);
    else {
      if (z & 128) {
        h.suspense.unmount(E, R);
        return;
      }
      ae && Tn(h, null, y, "beforeUnmount"), z & 64 ? h.type.remove(
        h,
        y,
        E,
        on,
        R
      ) : A && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !A.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (k !== Ne || _ > 0 && _ & 64) ? rn(
        A,
        y,
        E,
        !1,
        !0
      ) : (k === Ne && _ & 384 || !P && z & 16) && rn(O, y, E), R && Re(h);
    }
    const F = re != null && X == null;
    (le && (Ie = D && D.onVnodeUnmounted) || ae || F) && je(() => {
      Ie && It(Ie, y, h), ae && Tn(h, null, y, "unmounted"), F && (h.el = null);
    }, E);
  }, Re = (h) => {
    const { type: y, el: E, anchor: R, transition: P } = h, k = y === Ne;
    if (k && !P) {
      wn(E, R);
      return;
    }
    if (y === pi) {
      $(h), P && !P.persisted && P.afterLeave && P.afterLeave();
      return;
    }
    const D = k ? eo(h) : h, U = () => {
      k ? m(E) && wn(E, R) : i(E), P && !P.persisted && P.afterLeave && P.afterLeave();
    };
    if (D && D.shapeFlag & 1 && P && !P.persisted) {
      const { leave: O, delayLeave: A } = P, z = D.el, _ = () => O(z, U);
      A ? A(z, U, _) : _();
    } else
      U();
  }, wn = (h, y) => {
    let E;
    for (; h !== y; )
      E = w(h), i(h), h = E;
    i(y);
  }, lr = (h, y, E) => {
    const { bum: R, scope: P, job: k, subTree: D, um: U, m: O, a: A } = h;
    Za(O), Za(A), R && fi(R), P.stop(), k ? (k.flags |= 8, Fe(D, h, y, E)) : D && (D.transition = h.vnode.transition, Fe(D, h, y, E)), U && je(U, y);
    const z = () => {
      h.isUnmounted = !0;
    };
    z.flags = 16, je(z, y);
  }, rn = (h, y, E, R = !1, P = !1, k = 0) => {
    for (let D = k; D < h.length; D++)
      Fe(h[D], y, E, R, P);
  }, _t = (h) => {
    if (h.shapeFlag & 6)
      return _t(h.component.subTree);
    if (h.shapeFlag & 128)
      return h.suspense.next();
    const y = w(h.anchor || h.el), E = y && y[qc];
    return E ? w(E) : y;
  }, sn = (h, y, E) => {
    const R = h && y._vnode ? void 0 : h && h.component ? h.component.uid : Hd();
    jh(() => {
      h == null ? y._vnode && Fe(y._vnode, null, null, !0) : S(
        y._vnode || null,
        h,
        y,
        null,
        null,
        null,
        E
      ), y._vnode = h;
    }, R);
  }, on = {
    p: S,
    um: Fe,
    m: rt,
    r: Re,
    mt: Te,
    mc: f,
    pc: fe,
    pbc: v,
    n: _t,
    o: t
  };
  return {
    render: sn,
    hydrate: void 0,
    createApp: bd(sn)
  };
}
function Ps({ type: t, props: e }, n) {
  return n === "svg" && t === "foreignObject" || n === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : n;
}
function En({ effect: t, job: e }, n) {
  n ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function Md(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function Bo(t, e, n = !1) {
  const r = t.children, i = e.children;
  if (q(r) && q(i))
    for (let s = 0; s < r.length; s++) {
      const o = r[s];
      let a = i[s];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[s] = Nt(i[s]), a.el = o.el), !n && a.patchFlag !== -2 && Bo(o, a)), a.type === cs && (a.patchFlag === -1 && (a = i[s] = Nt(a)), a.el = o.el), a.type === pi && (a = i[s] = Nt(a), a.el = o.el, a.anchor = o.anchor), a.type === bt && !a.el && (a.el = o.el);
    }
}
function Ud(t) {
  const e = t.slice(), n = [0];
  let r, i, s, o, a;
  const l = t.length;
  for (r = 0; r < l; r++) {
    const c = t[r];
    if (c !== 0) {
      if (i = n[n.length - 1], t[i] < c) {
        e[r] = i, n.push(r);
        continue;
      }
      for (s = 0, o = n.length - 1; s < o; )
        a = s + o >> 1, t[n[a]] < c ? s = a + 1 : o = a;
      c < t[n[s]] && (s > 0 && (e[r] = n[s - 1]), n[s] = r);
    }
  }
  for (s = n.length, o = n[s - 1]; s-- > 0; )
    n[s] = o, o = e[o];
  return n;
}
function hu(t) {
  const e = t.subTree.component;
  if (e)
    return e.asyncDep && !e.asyncResolved ? e : hu(e);
}
function Za(t) {
  if (t)
    for (let e = 0; e < t.length; e++)
      t[e].flags |= 8;
}
function Tr(t) {
  if (t.placeholder)
    return t.placeholder;
  const e = t.component;
  if (e)
    return Tr(e.subTree);
  const n = t.suspense;
  return n && n.activeBranch ? Tr(n.activeBranch) : null;
}
const du = (t) => t.__isSuspense, Vd = /* @__PURE__ */ Symbol("_deferredEnter");
function _d(t, e) {
  e && e.pendingBranch ? q(t) ? e.effects.push(...t) : e.effects.push(t) : Fh(t);
}
const Ne = /* @__PURE__ */ Symbol.for("v-fgt"), cs = /* @__PURE__ */ Symbol.for("v-txt"), bt = /* @__PURE__ */ Symbol.for("v-cmt"), pi = /* @__PURE__ */ Symbol.for("v-stc"), On = [];
let Ze = null;
function Z(t = !1) {
  On.push(Ze = t ? null : []);
}
function pu() {
  On.pop(), Ze = On[On.length - 1] || null;
}
let Rr = 1;
function Qa(t, e = !1) {
  Rr += t, t < 0 && Ze && e && (Ze.hasOnce = !0);
}
function gu(t) {
  return t.dynamicChildren = Rr > 0 ? Ze || Pn : null, pu(), Rr > 0 && Ze && Ze.push(t), t;
}
function ee(t, e, n, r, i, s) {
  return gu(
    j(
      t,
      e,
      n,
      r,
      i,
      s,
      !0
    )
  );
}
function mu(t, e, n, r, i) {
  return gu(
    $t(
      t,
      e,
      n,
      r,
      i,
      !0
    )
  );
}
function Wo(t) {
  return t ? t.__v_isVNode === !0 : !1;
}
function ur(t, e) {
  return t.type === e.type && t.key === e.key;
}
const yu = ({ key: t }) => t ?? null, gi = ({
  ref: t,
  ref_key: e,
  ref_for: n
}) => (typeof t == "number" && (t = "" + t), t != null ? ve(t) || /* @__PURE__ */ Le(t) || te(t) ? { i: lt, r: t, k: e, f: !!n } : t : null);
function j(t, e = null, n = null, r = 0, i = null, s = t === Ne ? 0 : 1, o = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t,
    props: e,
    key: e && yu(e),
    ref: e && gi(e),
    scopeId: Jc,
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
    shapeFlag: s,
    patchFlag: r,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: lt
  };
  return a ? (Ci(l, n), s & 128 && t.normalize(l)) : n && (l.shapeFlag |= ve(n) ? 8 : 16), Rr > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ze && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ze.push(l), l;
}
const $t = Ld;
function Ld(t, e = null, n = null, r = 0, i = null, s = !1) {
  if ((!t || t === cd) && (t = bt), Wo(t)) {
    const a = Qn(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    if (n && Ci(a, n), Rr > 0 && !s && Ze) {
      const l = a.shapeFlag & 6 ? Ze.indexOf(t) : -1;
      l > -1 ? Ze[l] = a : Ze.push(a);
    }
    return a.patchFlag = -2, a;
  }
  if (Xd(t) && (t = t.__vccOpts), e) {
    e = Fd(e);
    let { class: a, style: l } = e;
    a && !ve(a) && (e.class = is(a)), he(l) && (/* @__PURE__ */ Vo(l) && !q(l) && (l = ke({}, l)), e.style = Po(l));
  }
  const o = ve(t) ? 1 : du(t) ? 128 : as(t) ? 64 : he(t) ? 4 : te(t) ? 2 : 0;
  return j(
    t,
    e,
    n,
    r,
    i,
    o,
    s,
    !0
  );
}
function Fd(t) {
  return t ? /* @__PURE__ */ Vo(t) ? ke({}, t) : ou(t) ? ke({}, t[wu] || t) : t : null;
}
function Qn(t, e, n = !1, r = !1) {
  const { props: i, ref: s, patchFlag: o, children: a, transition: l } = t, c = e ? jd(i || {}, e) : i, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t.type,
    props: c,
    key: c && yu(c),
    ref: e && e.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? q(s) ? s.concat(gi(e)) : [s, gi(e)] : gi(e)
    ) : s,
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
    patchFlag: e && t.type !== Ne ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: t.dynamicProps,
    dynamicChildren: t.dynamicChildren,
    appContext: t.appContext,
    dirs: t.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: t.component,
    suspense: t.suspense,
    ssContent: t.ssContent && Qn(t.ssContent),
    ssFallback: t.ssFallback && Qn(t.ssFallback),
    placeholder: t.placeholder,
    el: t.el,
    anchor: t.anchor,
    ctx: t.ctx,
    ce: t.ce,
    cacheIndex: t.cacheIndex
  };
  return l && r && br(
    u,
    l.clone(u)
  ), u;
}
function jt(t = " ", e = 0) {
  return $t(cs, null, t, e);
}
function Se(t = "", e = !1) {
  return e ? (Z(), mu(bt, null, t)) : $t(bt, null, t);
}
function St(t) {
  return t == null || typeof t == "boolean" ? $t(bt) : q(t) ? $t(
    Ne,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : Wo(t) ? Nt(t) : $t(cs, null, String(t));
}
function Nt(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : Qn(t);
}
function Ci(t, e) {
  let n = 0;
  const { shapeFlag: r } = t;
  if (e == null)
    e = null;
  else if (q(e))
    n = 16;
  else if (typeof e == "object")
    if (r & 65) {
      const i = e.default;
      i && (i._c && (i._d = !1), Ci(t, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = e._;
      !i && !ou(e) ? e._ctx = lt : i === 3 && lt && (lt.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else if (te(e)) {
    if (r & 65) {
      Ci(t, { default: e });
      return;
    }
    e = { default: e, _ctx: lt }, n = 32;
  } else
    e = String(e), r & 64 ? (n = 16, e = [jt(e)]) : n = 8;
  t.children = e, t.shapeFlag |= n;
}
function jd(...t) {
  const e = {};
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    for (const i in r)
      if (i === "class")
        e.class !== r.class && (e.class = is([e.class, r.class]));
      else if (i === "style")
        e.style = Po([e.style, r.style]);
      else if (es(i)) {
        const s = e[i], o = r[i];
        o && s !== o && !(q(s) && s.includes(o)) ? e[i] = s ? [].concat(s, o) : o : o == null && s == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ts(i) && (e[i] = o);
      } else i !== "" && (e[i] = r[i]);
  }
  return e;
}
function It(t, e, n, r = null) {
  yt(t, e, 7, [
    n,
    r
  ]);
}
const zd = /* @__PURE__ */ eu();
let bu = 0;
function Hd() {
  return bu;
}
function Bd(t, e, n) {
  const r = t.type, i = (e ? e.appContext : t.appContext) || zd, s = {
    uid: bu++,
    vnode: t,
    type: r,
    parent: e,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Tc(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: e ? e.provides : Object.create(i.provides),
    ids: e ? e.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: lu(r, i),
    emitsOptions: tu(r, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: pe,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: pe,
    data: pe,
    props: pe,
    attrs: pe,
    slots: pe,
    refs: pe,
    setupState: pe,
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
  return s.ctx = { _: s }, s.root = e ? e.root : s, s.emit = Id.bind(null, s), t.ce && t.ce(s), s;
}
let We = null;
const Wd = () => We || lt;
let Oi, Cr;
{
  const t = rs(), e = (n, r) => {
    let i;
    return (i = t[n]) || (i = t[n] = []), i.push(r), (s) => {
      i.length > 1 ? i.forEach((o) => o(s)) : i[0](s);
    };
  };
  Oi = e(
    "__VUE_INSTANCE_SETTERS__",
    (n) => We = n
  ), Cr = e(
    "__VUE_SSR_SETTERS__",
    (n) => Or = n
  );
}
const Jr = (t) => {
  const e = We;
  return Oi(t), t.scope.on(), () => {
    t.scope.off(), Oi(e);
  };
}, $a = () => {
  We && We.scope.off(), Oi(null);
};
function vu(t) {
  return t.vnode.shapeFlag & 4;
}
let Or = !1;
function Jd(t, e = !1, n = !1) {
  e && Cr(e);
  const { props: r, children: i } = t.vnode, s = vu(t);
  xd(t, r, s, e), Rd(t, i, n || e);
  const o = s ? Gd(t, e) : void 0;
  return e && Cr(!1), o;
}
function Gd(t, e) {
  const n = t.type;
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, fd);
  const { setup: r } = n;
  if (r) {
    Ct();
    const i = t.setupContext = r.length > 1 ? qd(t) : null, s = Jr(t), o = Wr(
      r,
      t,
      0,
      [
        t.props,
        i
      ]
    ), a = dc(o);
    if (Ot(), s(), (a || t.sp) && !Ir(t) && Yc(t), a) {
      if (o.then($a, $a), e)
        return o.then((l) => {
          Cr(!0);
          try {
            el(t, l, e);
          } finally {
            Cr(!1);
          }
        }).catch((l) => {
          os(l, t, 0, void 0, !0), t.ssrRender = (c, u) => u("<!---->");
        });
      t.asyncDep = o;
    } else
      el(t, o);
  } else
    Iu(t);
}
function el(t, e, n) {
  te(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : he(e) && (t.setupState = Fc(e)), Iu(t);
}
function Iu(t, e, n) {
  const r = t.type;
  t.render || (t.render = r.render || At);
  {
    const i = Jr(t);
    Ct();
    try {
      hd(t);
    } finally {
      Ot(), i();
    }
  }
}
const wu = /* @__PURE__ */ Symbol(), Kd = {
  get(t, e) {
    return Ve(t, "get", ""), e === wu ? t : t[e];
  }
};
function qd(t) {
  const e = (n) => {
    t.exposed = n || {};
  };
  return {
    attrs: new Proxy(t.attrs, Kd),
    slots: t.slots,
    emit: t.emit,
    expose: e
  };
}
function us(t) {
  return t.exposed ? t.exposeProxy || (t.exposeProxy = new Proxy(Fc(Ph(t.exposed)), {
    get(e, n) {
      if (n in e)
        return e[n];
      if (n in wr)
        return wr[n](t);
    },
    has(e, n) {
      return n in e || n in wr;
    }
  })) : t.proxy;
}
function Xd(t) {
  return te(t) && "__vccOpts" in t;
}
const Er = (t, e) => /* @__PURE__ */ Dh(t, e, Or), Yd = "3.5.48";
let so;
const tl = typeof window < "u" && window.trustedTypes;
if (tl)
  try {
    so = /* @__PURE__ */ tl.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch {
  }
const Tu = so ? (t) => so.createHTML(t) : (t) => t, Zd = "http://www.w3.org/2000/svg", Qd = "http://www.w3.org/1998/Math/MathML", zt = typeof document < "u" ? document : null, nl = zt && /* @__PURE__ */ zt.createElement("template"), $d = {
  insert: (t, e, n) => {
    e.insertBefore(t, n || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, n, r) => {
    const i = e === "svg" ? zt.createElementNS(Zd, t) : e === "mathml" ? zt.createElementNS(Qd, t) : n ? zt.createElement(t, { is: n }) : zt.createElement(t);
    return t === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
  },
  createText: (t) => zt.createTextNode(t),
  createComment: (t) => zt.createComment(t),
  setText: (t, e) => {
    t.nodeValue = e;
  },
  setElementText: (t, e) => {
    t.textContent = e;
  },
  parentNode: (t) => t.parentNode,
  nextSibling: (t) => t.nextSibling,
  querySelector: (t) => zt.querySelector(t),
  setScopeId(t, e) {
    t.setAttribute(e, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(t, e, n, r, i, s) {
    const o = n ? n.previousSibling : e.lastChild;
    if (i && (i === s || i.nextSibling))
      for (; e.insertBefore(i.cloneNode(!0), n), !(i === s || !(i = i.nextSibling)); )
        ;
    else {
      nl.innerHTML = Tu(
        r === "svg" ? `<svg>${t}</svg>` : r === "mathml" ? `<math>${t}</math>` : t
      );
      const a = nl.content;
      if (r === "svg" || r === "mathml") {
        const l = a.firstChild;
        for (; l.firstChild; )
          a.appendChild(l.firstChild);
        a.removeChild(l);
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
}, ep = /* @__PURE__ */ Symbol("_vtc");
function tp(t, e, n) {
  const r = t[ep];
  r && (e = (e ? [e, ...r] : [...r]).join(" ")), e == null ? t.removeAttribute("class") : n ? t.setAttribute("class", e) : t.className = e;
}
const rl = /* @__PURE__ */ Symbol("_vod"), np = /* @__PURE__ */ Symbol("_vsh"), rp = /* @__PURE__ */ Symbol(""), ip = /(?:^|;)\s*display\s*:/;
function sp(t, e, n) {
  const r = t.style, i = ve(n);
  let s = !1;
  if (n && !i) {
    if (e)
      if (ve(e))
        for (const o of e.split(";")) {
          const a = o.slice(0, o.indexOf(":")).trim();
          n[a] == null && dr(r, a, "");
        }
      else
        for (const o in e)
          n[o] == null && dr(r, o, "");
    for (const o in n) {
      o === "display" && (s = !0);
      const a = n[o];
      a != null ? ap(
        t,
        o,
        !ve(e) && e ? e[o] : void 0,
        a
      ) || dr(r, o, a) : dr(r, o, "");
    }
  } else if (i) {
    if (e !== n) {
      const o = r[rp];
      o && (n += ";" + o), r.cssText = n, s = ip.test(n);
    }
  } else e && t.removeAttribute("style");
  rl in t && ((!i || e !== n) && (t[rl] = s ? r.display : ""), t[np] && (r.display = "none"));
}
const ri = /\s*!important$/;
function dr(t, e, n) {
  if (q(n))
    n.forEach((r) => dr(t, e, r));
  else if (n == null && (n = ""), e.startsWith("--"))
    ri.test(n) ? t.setProperty(e, n.replace(ri, ""), "important") : t.setProperty(e, n);
  else {
    const r = op(t, e);
    ri.test(n) ? t.setProperty(
      zn(r),
      n.replace(ri, ""),
      "important"
    ) : t[r] = n;
  }
}
const il = ["Webkit", "Moz", "ms"], ks = {};
function op(t, e) {
  const n = ks[e];
  if (n)
    return n;
  let r = dt(e);
  if (r !== "filter" && r in t)
    return ks[e] = r;
  r = mc(r);
  for (let i = 0; i < il.length; i++) {
    const s = il[i] + r;
    if (s in t)
      return ks[e] = s;
  }
  return e;
}
function ap(t, e, n, r) {
  return t.tagName === "TEXTAREA" && (e === "width" || e === "height") && ve(r) && n === r;
}
const sl = "http://www.w3.org/1999/xlink";
function ol(t, e, n, r, i, s = oh(e)) {
  r && e.startsWith("xlink:") ? n == null ? t.removeAttributeNS(sl, e.slice(6, e.length)) : t.setAttributeNS(sl, e, n) : n == null || s && !bc(n) ? t.removeAttribute(e) : t.setAttribute(
    e,
    s ? "" : Rt(n) ? String(n) : n
  );
}
function al(t, e, n, r, i) {
  if (e === "innerHTML" || e === "textContent") {
    n != null && (t[e] = e === "innerHTML" ? Tu(n) : n);
    return;
  }
  const s = t.tagName;
  if (e === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    const a = s === "OPTION" ? t.getAttribute("value") || "" : t.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      t.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== l || !("_value" in t)) && (t.value = l), n == null && t.removeAttribute(e), t._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const a = typeof t[e];
    a === "boolean" ? n = bc(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
  }
  try {
    t[e] = n;
  } catch {
  }
  o && t.removeAttribute(i || e);
}
function An(t, e, n, r) {
  t.addEventListener(e, n, r);
}
function lp(t, e, n, r) {
  t.removeEventListener(e, n, r);
}
const ll = /* @__PURE__ */ Symbol("_vei");
function cp(t, e, n, r, i = null) {
  const s = t[ll] || (t[ll] = {}), o = s[e];
  if (r && o)
    o.value = r;
  else {
    const [a, l] = hp(e);
    if (r) {
      const c = s[e] = gp(
        r,
        i
      );
      An(t, a, c, l);
    } else o && (lp(t, a, o, l), s[e] = void 0);
  }
}
const up = /(Once|Passive|Capture)$/, fp = /^on:?(?:Once|Passive|Capture)$/;
function hp(t) {
  let e, n;
  for (; (n = t.match(up)) && !fp.test(t); )
    e || (e = {}), t = t.slice(0, t.length - n[1].length), e[n[1].toLowerCase()] = !0;
  return [t[2] === ":" ? t.slice(3) : zn(t.slice(2)), e];
}
let Rs = 0;
const dp = /* @__PURE__ */ Promise.resolve(), pp = () => Rs || (dp.then(() => Rs = 0), Rs = Date.now());
function gp(t, e) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const i = n.value;
    if (q(i)) {
      const s = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        s.call(r), r._stopped = !0;
      };
      const o = i.slice(), a = [r];
      for (let l = 0; l < o.length && !r._stopped; l++) {
        const c = o[l];
        c && yt(
          c,
          e,
          5,
          a
        );
      }
    } else
      yt(
        i,
        e,
        5,
        [r]
      );
  };
  return n.value = t, n.attached = pp(), n;
}
const cl = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // lowercase letter
t.charCodeAt(2) > 96 && t.charCodeAt(2) < 123, mp = (t, e, n, r, i, s) => {
  const o = i === "svg";
  e === "class" ? tp(t, r, o) : e === "style" ? sp(t, n, r) : es(e) ? ts(e) || cp(t, e, n, r, s) : (e[0] === "." ? (e = e.slice(1), !0) : e[0] === "^" ? (e = e.slice(1), !1) : yp(t, e, r, o)) ? (al(t, e, r), !t.tagName.includes("-") && (e === "value" || e === "checked" || e === "selected") && ol(t, e, r, o, s, e !== "value")) : /* #11081 force set props for possible async custom element */ t._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (bp(t, e) || // @ts-expect-error _def is private
  t._def.__asyncLoader && (/[A-Z]/.test(e) || !ve(r))) ? al(t, dt(e), r, s, e) : (e === "true-value" ? t._trueValue = r : e === "false-value" && (t._falseValue = r), ol(t, e, r, o));
};
function yp(t, e, n, r) {
  if (r)
    return !!(e === "innerHTML" || e === "textContent" || e in t && cl(e) && te(n));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "sandbox" && t.tagName === "IFRAME" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const i = t.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return cl(e) && ve(n) ? !1 : e in t;
}
function bp(t, e) {
  const n = (
    // @ts-expect-error _def is private
    t._def.props
  );
  if (!n)
    return !1;
  const r = dt(e);
  return Array.isArray(n) ? n.some((i) => dt(i) === r) : Object.keys(n).some((i) => dt(i) === r);
}
const Di = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return q(e) ? (n) => fi(e, n) : e;
};
function vp(t) {
  t.target.composing = !0;
}
function ul(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const kn = /* @__PURE__ */ Symbol("_assign"), ii = /* @__PURE__ */ Symbol("_initialValue");
function Cs(t, e, n) {
  return e && (t = t.trim()), n && (t = Ao(t)), t;
}
const Ip = {
  created(t, { modifiers: { lazy: e, trim: n, number: r } }, i) {
    t.parentNode && (t.type === "text" ? t[ii] = t.defaultValue.replace(/[\r\n]/g, "") : t.type === "textarea" && (t[ii] = t.defaultValue.replace(/\r\n?/g, `
`))), t[kn] = Di(i);
    const s = r || i.props && i.props.type === "number";
    An(t, e ? "change" : "input", (o) => {
      o.target.composing || t[kn](Cs(t.value, n, s));
    }), (n || s) && An(t, "change", () => {
      t.value = Cs(t.value, n, s);
    }), e || (An(t, "compositionstart", vp), An(t, "compositionend", ul), An(t, "change", ul));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e, modifiers: { trim: n, number: r } }) {
    const i = e ?? "", s = t[ii];
    delete t[ii], s !== void 0 && (t.type === "text" || t.type === "textarea") && t.value !== s ? t[kn](Cs(t.value, n, r)) : t.value = i;
  },
  beforeUpdate(t, { value: e, oldValue: n, modifiers: { lazy: r, trim: i, number: s } }, o) {
    if (t[kn] = Di(o), t.composing) return;
    const a = (s || t.type === "number") && !/^0\d/.test(t.value) ? Ao(t.value) : t.value, l = e ?? "";
    if (a === l)
      return;
    const c = t.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === t && t.type !== "range" && (r && e === n || i && t.value.trim() === l) || (t.value = l);
  }
}, wp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(t, e, n) {
    t[kn] = Di(n), An(t, "change", () => {
      const r = t._modelValue, i = Tp(t), s = t.checked, o = t[kn];
      if (q(r)) {
        const a = vc(r, i), l = a !== -1;
        if (s && !l)
          o(r.concat(i));
        else if (!s && l) {
          const c = [...r];
          c.splice(a, 1), o(c);
        }
      } else if (Yn(r)) {
        const a = new Set(r);
        s ? a.add(i) : a.delete(i), o(a);
      } else
        o(Eu(t, s));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: fl,
  beforeUpdate(t, e, n) {
    t[kn] = Di(n), fl(t, e, n);
  }
};
function fl(t, { value: e, oldValue: n }, r) {
  t._modelValue = e;
  let i;
  if (q(e))
    i = vc(e, r.props.value) > -1;
  else if (Yn(e))
    i = e.has(r.props.value);
  else {
    if (e === n) return;
    i = ir(e, Eu(t, !0));
  }
  t.checked !== i && (t.checked = i);
}
function Tp(t) {
  return "_value" in t ? t._value : t.value;
}
function Eu(t, e) {
  const n = e ? "_trueValue" : "_falseValue";
  return n in t ? t[n] : e;
}
const Ep = ["ctrl", "shift", "alt", "meta"], Sp = {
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
  exact: (t, e) => Ep.some((n) => t[`${n}Key`] && !e.includes(n))
}, Np = (t, e) => {
  if (!t) return t;
  const n = t._withMods || (t._withMods = {}), r = e.join(".");
  return n[r] || (n[r] = ((i, ...s) => {
    for (let o = 0; o < e.length; o++) {
      const a = Sp[e[o]];
      if (a && a(i, e)) return;
    }
    return t(i, ...s);
  }));
}, xp = /* @__PURE__ */ ke({ patchProp: mp }, $d);
let hl;
function Ap() {
  return hl || (hl = Od(xp));
}
const Pp = ((...t) => {
  const e = Ap().createApp(...t), { mount: n } = e;
  return e.mount = (r) => {
    const i = Rp(r);
    if (!i) return;
    const s = e._component;
    !te(s) && !s.render && !s.template && (s.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, kp(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, e;
});
function kp(t) {
  if (t instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && t instanceof MathMLElement)
    return "mathml";
}
function Rp(t) {
  return ve(t) ? document.querySelector(t) : t;
}
const Cp = () => {
};
const Su = function(t) {
  const e = [];
  let n = 0;
  for (let r = 0; r < t.length; r++) {
    let i = t.charCodeAt(r);
    i < 128 ? e[n++] = i : i < 2048 ? (e[n++] = i >> 6 | 192, e[n++] = i & 63 | 128) : (i & 64512) === 55296 && r + 1 < t.length && (t.charCodeAt(r + 1) & 64512) === 56320 ? (i = 65536 + ((i & 1023) << 10) + (t.charCodeAt(++r) & 1023), e[n++] = i >> 18 | 240, e[n++] = i >> 12 & 63 | 128, e[n++] = i >> 6 & 63 | 128, e[n++] = i & 63 | 128) : (e[n++] = i >> 12 | 224, e[n++] = i >> 6 & 63 | 128, e[n++] = i & 63 | 128);
  }
  return e;
}, Op = function(t) {
  const e = [];
  let n = 0, r = 0;
  for (; n < t.length; ) {
    const i = t[n++];
    if (i < 128)
      e[r++] = String.fromCharCode(i);
    else if (i > 191 && i < 224) {
      const s = t[n++];
      e[r++] = String.fromCharCode((i & 31) << 6 | s & 63);
    } else if (i > 239 && i < 365) {
      const s = t[n++], o = t[n++], a = t[n++], l = ((i & 7) << 18 | (s & 63) << 12 | (o & 63) << 6 | a & 63) - 65536;
      e[r++] = String.fromCharCode(55296 + (l >> 10)), e[r++] = String.fromCharCode(56320 + (l & 1023));
    } else {
      const s = t[n++], o = t[n++];
      e[r++] = String.fromCharCode((i & 15) << 12 | (s & 63) << 6 | o & 63);
    }
  }
  return e.join("");
}, Nu = {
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
    for (let i = 0; i < t.length; i += 3) {
      const s = t[i], o = i + 1 < t.length, a = o ? t[i + 1] : 0, l = i + 2 < t.length, c = l ? t[i + 2] : 0, u = s >> 2, m = (s & 3) << 4 | a >> 4;
      let w = (a & 15) << 2 | c >> 6, N = c & 63;
      l || (N = 64, o || (w = 64)), r.push(n[u], n[m], n[w], n[N]);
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
    return this.HAS_NATIVE_SUPPORT && !e ? btoa(t) : this.encodeByteArray(Su(t), e);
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
    return this.HAS_NATIVE_SUPPORT && !e ? atob(t) : Op(this.decodeStringToByteArray(t, e));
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
    for (let i = 0; i < t.length; ) {
      const s = n[t.charAt(i++)], a = i < t.length ? n[t.charAt(i)] : 0;
      ++i;
      const c = i < t.length ? n[t.charAt(i)] : 64;
      ++i;
      const m = i < t.length ? n[t.charAt(i)] : 64;
      if (++i, s == null || a == null || c == null || m == null)
        throw new Dp();
      const w = s << 2 | a >> 4;
      if (r.push(w), c !== 64) {
        const N = a << 4 & 240 | c >> 2;
        if (r.push(N), m !== 64) {
          const T = c << 6 & 192 | m;
          r.push(T);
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
class Dp extends Error {
  constructor() {
    super(...arguments), this.name = "DecodeBase64StringError";
  }
}
const Mp = function(t) {
  const e = Su(t);
  return Nu.encodeByteArray(e, !0);
}, Mi = function(t) {
  return Mp(t).replace(/\./g, "");
}, xu = function(t) {
  try {
    return Nu.decodeString(t, !0);
  } catch (e) {
    console.error("base64Decode failed: ", e);
  }
  return null;
};
function Up() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unable to locate global object.");
}
const Vp = () => Up().__FIREBASE_DEFAULTS__, _p = () => {
  if (typeof process > "u" || typeof process.env > "u")
    return;
  const t = process.env.__FIREBASE_DEFAULTS__;
  if (t)
    return JSON.parse(t);
}, Lp = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i, Fp = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i, dl = /* @__PURE__ */ new Set();
function Os(t) {
  dl.has(t) || (dl.add(t), console.warn(`[@firebase/util] ${t}`));
}
function jp(t) {
  if (typeof t != "string")
    return !1;
  const e = Fp.exec(t);
  if (!e)
    return !1;
  const n = Number(e[1]);
  return n >= 1 && n <= 65535;
}
function zp(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return;
  const e = t;
  if ("forceEnvironment" in e && (Os("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."), delete e.forceEnvironment), "emulatorHosts" in e) {
    const n = typeof location < "u" && location ? location.hostname : document.location?.hostname;
    if (!n || !Lp.test(n))
      Os(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${n || "unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`), delete e.emulatorHosts;
    else if (!e.emulatorHosts || typeof e.emulatorHosts != "object" || Array.isArray(e.emulatorHosts))
      delete e.emulatorHosts;
    else {
      for (const r of Object.keys(e.emulatorHosts)) {
        const i = e.emulatorHosts[r];
        jp(i) || (Os(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(i)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`), delete e.emulatorHosts[r]);
      }
      Object.keys(e.emulatorHosts).length === 0 && delete e.emulatorHosts;
    }
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
const Hp = () => {
  if (typeof document > "u")
    return;
  let t;
  try {
    t = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
  } catch {
    return;
  }
  const e = t && xu(t[1]);
  return e ? zp(JSON.parse(e)) : void 0;
}, Jo = () => {
  try {
    return Cp() || Vp() || _p() || Hp();
  } catch (t) {
    console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);
    return;
  }
}, Bp = (t) => Jo()?.emulatorHosts?.[t], Wp = (t) => {
  const e = Bp(t);
  if (!e)
    return;
  const n = e.lastIndexOf(":");
  if (n <= 0 || n + 1 === e.length)
    throw new Error(`Invalid host ${e} with no separate hostname and port!`);
  const r = parseInt(e.substring(n + 1), 10);
  return e[0] === "[" ? [e.substring(1, n - 1), r] : [e.substring(0, n), r];
}, Au = () => Jo()?.config, Jp = (t) => Jo()?.[`_${t}`];
class Gp {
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
function Kp(t, e) {
  if (t.uid)
    throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
  const n = {
    alg: "none",
    type: "JWT"
  }, r = e || "demo-project", i = t.iat || 0, s = t.sub || t.user_id;
  if (!s)
    throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");
  const o = {
    // Set all required fields to decent defaults
    iss: `https://securetoken.google.com/${r}`,
    aud: r,
    iat: i,
    exp: i + 3600,
    auth_time: i,
    sub: s,
    user_id: s,
    firebase: {
      sign_in_provider: "custom",
      identities: {}
    },
    // Override with user options
    ...t
  };
  return [
    Mi(JSON.stringify(n)),
    Mi(JSON.stringify(o)),
    ""
  ].join(".");
}
function Je() {
  return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "";
}
function qp() {
  return typeof window < "u" && // @ts-ignore Setting up an broadly applicable index signature for Window
  // just to deal with this case would probably be a bad idea.
  !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Je());
}
function Xp() {
  return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers";
}
function Yp() {
  const t = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0;
  return typeof t == "object" && t.id !== void 0;
}
function Zp() {
  return typeof navigator == "object" && navigator.product === "ReactNative";
}
function Qp() {
  const t = Je();
  return t.indexOf("MSIE ") >= 0 || t.indexOf("Trident/") >= 0;
}
function $p() {
  try {
    return typeof indexedDB == "object";
  } catch {
    return !1;
  }
}
function eg() {
  return new Promise((t, e) => {
    try {
      let n = !0;
      const r = "validate-browser-context-for-indexeddb-analytics-module", i = self.indexedDB.open(r);
      i.onsuccess = () => {
        i.result.close(), n || self.indexedDB.deleteDatabase(r), t(!0);
      }, i.onupgradeneeded = () => {
        n = !1;
      }, i.onerror = () => {
        e(i.error?.message || "");
      };
    } catch (n) {
      e(n);
    }
  });
}
const tg = "FirebaseError";
class Ut extends Error {
  constructor(e, n, r) {
    super(n), this.code = e, this.customData = r, this.name = tg, Object.setPrototypeOf(this, Ut.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Gr.prototype.create);
  }
}
class Gr {
  constructor(e, n, r) {
    this.service = e, this.serviceName = n, this.errors = r;
  }
  create(e, ...n) {
    const r = n[0] || {}, i = `${this.service}/${e}`, s = this.errors[e], o = s ? ng(s, r) : "Error", a = `${this.serviceName}: ${o} (${i}).`;
    return new Ut(i, a, r);
  }
}
function ng(t, e) {
  try {
    let n = 0, r = "";
    for (; n < t.length; ) {
      const i = t.indexOf("{$", n);
      if (i === -1) {
        r += t.substring(n);
        break;
      }
      const s = t.indexOf("}", i + 2);
      if (s === -1) {
        r += t.substring(n);
        break;
      }
      const o = t.substring(i + 2, s), a = e[o];
      r += t.substring(n, i) + (a != null ? String(a) : `<${o}?>`), n = s + 1;
    }
    return r;
  } catch {
    return t;
  }
}
function rg(t) {
  for (const e in t)
    if (Object.prototype.hasOwnProperty.call(t, e))
      return !1;
  return !0;
}
function Dr(t, e) {
  if (t === e)
    return !0;
  const n = Object.keys(t), r = Object.keys(e);
  for (const i of n) {
    if (!r.includes(i))
      return !1;
    const s = t[i], o = e[i];
    if (pl(s) && pl(o)) {
      if (!Dr(s, o))
        return !1;
    } else if (s !== o)
      return !1;
  }
  for (const i of r)
    if (!n.includes(i))
      return !1;
  return !0;
}
function pl(t) {
  return t !== null && typeof t == "object";
}
function Kr(t) {
  const e = [];
  for (const [n, r] of Object.entries(t))
    Array.isArray(r) ? r.forEach((i) => {
      e.push(encodeURIComponent(n) + "=" + encodeURIComponent(i));
    }) : e.push(encodeURIComponent(n) + "=" + encodeURIComponent(r));
  return e.length ? "&" + e.join("&") : "";
}
function ig(t, e) {
  const n = new sg(t, e);
  return n.subscribe.bind(n);
}
class sg {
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
    let i;
    if (e === void 0 && n === void 0 && r === void 0)
      throw new Error("Missing Observer.");
    og(e, [
      "next",
      "error",
      "complete"
    ]) ? i = e : i = {
      next: e,
      error: n,
      complete: r
    }, i.next === void 0 && (i.next = Ds), i.error === void 0 && (i.error = Ds), i.complete === void 0 && (i.complete = Ds);
    const s = this.unsubscribeOne.bind(this, this.observers.length);
    return this.finalized && this.task.then(() => {
      try {
        this.finalError ? i.error(this.finalError) : i.complete();
      } catch {
      }
    }), this.observers.push(i), s;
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
function og(t, e) {
  if (typeof t != "object" || t === null)
    return !1;
  for (const n of e)
    if (n in t && typeof t[n] == "function")
      return !0;
  return !1;
}
function Ds() {
}
function Ge(t) {
  return t && t._delegate ? t._delegate : t;
}
function fs(t) {
  try {
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t).hostname : t).endsWith(".cloudworkstations.dev");
  } catch {
    return !1;
  }
}
async function ag(t) {
  return (await fetch(t, {
    credentials: "include"
  })).ok;
}
class Un {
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
const Nn = "[DEFAULT]";
class lg {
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
      const r = new Gp();
      if (this.instancesDeferred.set(n, r), this.isInitialized(n) || this.shouldAutoInitialize())
        try {
          const i = this.getOrInitializeService({
            instanceIdentifier: n
          });
          i && r.resolve(i);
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
      } catch (i) {
        if (r)
          return null;
        throw i;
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
      if (ug(e))
        try {
          this.getOrInitializeService({ instanceIdentifier: Nn });
        } catch {
        }
      for (const [n, r] of this.instancesDeferred.entries()) {
        const i = this.normalizeInstanceIdentifier(n);
        try {
          const s = this.getOrInitializeService({
            instanceIdentifier: i
          });
          r.resolve(s);
        } catch {
        }
      }
    }
  }
  clearInstance(e = Nn) {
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
  isInitialized(e = Nn) {
    return this.instances.has(e);
  }
  getOptions(e = Nn) {
    return this.instancesOptions.get(e) || {};
  }
  initialize(e = {}) {
    const { options: n = {} } = e, r = this.normalizeInstanceIdentifier(e.instanceIdentifier);
    if (this.isInitialized(r))
      throw Error(`${this.name}(${r}) has already been initialized`);
    if (!this.isComponentSet())
      throw Error(`Component ${this.name} has not been registered yet`);
    const i = this.getOrInitializeService({
      instanceIdentifier: r,
      options: n
    });
    for (const [s, o] of this.instancesDeferred.entries()) {
      const a = this.normalizeInstanceIdentifier(s);
      r === a && o.resolve(i);
    }
    return i;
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
    const r = this.normalizeInstanceIdentifier(n), i = this.onInitCallbacks.get(r) ?? /* @__PURE__ */ new Set();
    i.add(e), this.onInitCallbacks.set(r, i);
    const s = this.instances.get(r);
    return s && e(s, r), () => {
      i.delete(e);
    };
  }
  /**
   * Invoke onInit callbacks synchronously
   * @param instance the service instance`
   */
  invokeOnInitCallbacks(e, n) {
    const r = this.onInitCallbacks.get(n);
    if (r)
      for (const i of r)
        try {
          i(e, n);
        } catch {
        }
  }
  getOrInitializeService({ instanceIdentifier: e, options: n = {} }) {
    let r = this.instances.get(e);
    if (!r && this.component && (r = this.component.instanceFactory(this.container, {
      instanceIdentifier: cg(e),
      options: n
    }), this.instances.set(e, r), this.instancesOptions.set(e, n), this.invokeOnInitCallbacks(r, e), this.component.onInstanceCreated))
      try {
        this.component.onInstanceCreated(this.container, e, r);
      } catch {
      }
    return r || null;
  }
  normalizeInstanceIdentifier(e = Nn) {
    return this.component ? this.component.multipleInstances ? e : Nn : e;
  }
  shouldAutoInitialize() {
    return !!this.component && this.component.instantiationMode !== "EXPLICIT";
  }
}
function cg(t) {
  return t === Nn ? void 0 : t;
}
function ug(t) {
  return t.instantiationMode === "EAGER";
}
class fg {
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
    const n = new lg(e, this);
    return this.providers.set(e, n), n;
  }
  getProviders() {
    return Array.from(this.providers.values());
  }
}
var gl;
(function(t) {
  t.LAZY = "LAZY", t.EAGER = "EAGER", t.EXPLICIT = "EXPLICIT";
})(gl || (gl = {}));
var ml;
(function(t) {
  t.PUBLIC = "PUBLIC", t.PRIVATE = "PRIVATE", t.VERSION = "VERSION";
})(ml || (ml = {}));
var ce;
(function(t) {
  t[t.DEBUG = 0] = "DEBUG", t[t.VERBOSE = 1] = "VERBOSE", t[t.INFO = 2] = "INFO", t[t.WARN = 3] = "WARN", t[t.ERROR = 4] = "ERROR", t[t.SILENT = 5] = "SILENT";
})(ce || (ce = {}));
const hg = {
  debug: ce.DEBUG,
  verbose: ce.VERBOSE,
  info: ce.INFO,
  warn: ce.WARN,
  error: ce.ERROR,
  silent: ce.SILENT
}, dg = ce.INFO, pg = {
  [ce.DEBUG]: "log",
  [ce.VERBOSE]: "log",
  [ce.INFO]: "info",
  [ce.WARN]: "warn",
  [ce.ERROR]: "error"
}, gg = (t, e, ...n) => {
  if (e < t.logLevel)
    return;
  const r = (/* @__PURE__ */ new Date()).toISOString(), i = pg[e];
  if (i)
    console[i](`[${r}]  ${t.name}:`, ...n);
  else
    throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`);
};
class Go {
  /**
   * Gives you an instance of a Logger to capture messages according to
   * Firebase's logging scheme.
   *
   * @param name The name that the logs will be associated with
   */
  constructor(e) {
    this.name = e, this._logLevel = dg, this._logHandler = gg, this._userLogHandler = null;
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(e) {
    if (!(e in ce))
      throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
    this._logLevel = e;
  }
  // Workaround for setter/getter having to be the same type.
  setLogLevel(e) {
    this._logLevel = typeof e == "string" ? hg[e] : e;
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
    this._userLogHandler && this._userLogHandler(this, ce.DEBUG, ...e), this._logHandler(this, ce.DEBUG, ...e);
  }
  log(...e) {
    this._userLogHandler && this._userLogHandler(this, ce.VERBOSE, ...e), this._logHandler(this, ce.VERBOSE, ...e);
  }
  info(...e) {
    this._userLogHandler && this._userLogHandler(this, ce.INFO, ...e), this._logHandler(this, ce.INFO, ...e);
  }
  warn(...e) {
    this._userLogHandler && this._userLogHandler(this, ce.WARN, ...e), this._logHandler(this, ce.WARN, ...e);
  }
  error(...e) {
    this._userLogHandler && this._userLogHandler(this, ce.ERROR, ...e), this._logHandler(this, ce.ERROR, ...e);
  }
}
const mg = (t, e) => e.some((n) => t instanceof n);
let yl, bl;
function yg() {
  return yl || (yl = [
    IDBDatabase,
    IDBObjectStore,
    IDBIndex,
    IDBCursor,
    IDBTransaction
  ]);
}
function bg() {
  return bl || (bl = [
    IDBCursor.prototype.advance,
    IDBCursor.prototype.continue,
    IDBCursor.prototype.continuePrimaryKey
  ]);
}
const Pu = /* @__PURE__ */ new WeakMap(), oo = /* @__PURE__ */ new WeakMap(), ku = /* @__PURE__ */ new WeakMap(), Ms = /* @__PURE__ */ new WeakMap(), Ko = /* @__PURE__ */ new WeakMap();
function vg(t) {
  const e = new Promise((n, r) => {
    const i = () => {
      t.removeEventListener("success", s), t.removeEventListener("error", o);
    }, s = () => {
      n(yn(t.result)), i();
    }, o = () => {
      r(t.error), i();
    };
    t.addEventListener("success", s), t.addEventListener("error", o);
  });
  return e.then((n) => {
    n instanceof IDBCursor && Pu.set(n, t);
  }).catch(() => {
  }), Ko.set(e, t), e;
}
function Ig(t) {
  if (oo.has(t))
    return;
  const e = new Promise((n, r) => {
    const i = () => {
      t.removeEventListener("complete", s), t.removeEventListener("error", o), t.removeEventListener("abort", o);
    }, s = () => {
      n(), i();
    }, o = () => {
      r(t.error || new DOMException("AbortError", "AbortError")), i();
    };
    t.addEventListener("complete", s), t.addEventListener("error", o), t.addEventListener("abort", o);
  });
  oo.set(t, e);
}
let ao = {
  get(t, e, n) {
    if (t instanceof IDBTransaction) {
      if (e === "done")
        return oo.get(t);
      if (e === "objectStoreNames")
        return t.objectStoreNames || ku.get(t);
      if (e === "store")
        return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
    }
    return yn(t[e]);
  },
  set(t, e, n) {
    return t[e] = n, !0;
  },
  has(t, e) {
    return t instanceof IDBTransaction && (e === "done" || e === "store") ? !0 : e in t;
  }
};
function wg(t) {
  ao = t(ao);
}
function Tg(t) {
  return t === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype) ? function(e, ...n) {
    const r = t.call(Us(this), e, ...n);
    return ku.set(r, e.sort ? e.sort() : [e]), yn(r);
  } : bg().includes(t) ? function(...e) {
    return t.apply(Us(this), e), yn(Pu.get(this));
  } : function(...e) {
    return yn(t.apply(Us(this), e));
  };
}
function Eg(t) {
  return typeof t == "function" ? Tg(t) : (t instanceof IDBTransaction && Ig(t), mg(t, yg()) ? new Proxy(t, ao) : t);
}
function yn(t) {
  if (t instanceof IDBRequest)
    return vg(t);
  if (Ms.has(t))
    return Ms.get(t);
  const e = Eg(t);
  return e !== t && (Ms.set(t, e), Ko.set(e, t)), e;
}
const Us = (t) => Ko.get(t);
function Sg(t, e, { blocked: n, upgrade: r, blocking: i, terminated: s } = {}) {
  const o = indexedDB.open(t, e), a = yn(o);
  return r && o.addEventListener("upgradeneeded", (l) => {
    r(yn(o.result), l.oldVersion, l.newVersion, yn(o.transaction), l);
  }), n && o.addEventListener("blocked", (l) => n(
    // Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
    l.oldVersion,
    l.newVersion,
    l
  )), a.then((l) => {
    s && l.addEventListener("close", () => s()), i && l.addEventListener("versionchange", (c) => i(c.oldVersion, c.newVersion, c));
  }).catch(() => {
  }), a;
}
const Ng = ["get", "getKey", "getAll", "getAllKeys", "count"], xg = ["put", "add", "delete", "clear"], Vs = /* @__PURE__ */ new Map();
function vl(t, e) {
  if (!(t instanceof IDBDatabase && !(e in t) && typeof e == "string"))
    return;
  if (Vs.get(e))
    return Vs.get(e);
  const n = e.replace(/FromIndex$/, ""), r = e !== n, i = xg.includes(n);
  if (
    // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
    !(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || Ng.includes(n))
  )
    return;
  const s = async function(o, ...a) {
    const l = this.transaction(o, i ? "readwrite" : "readonly");
    let c = l.store;
    return r && (c = c.index(a.shift())), (await Promise.all([
      c[n](...a),
      i && l.done
    ]))[0];
  };
  return Vs.set(e, s), s;
}
wg((t) => ({
  ...t,
  get: (e, n, r) => vl(e, n) || t.get(e, n, r),
  has: (e, n) => !!vl(e, n) || t.has(e, n)
}));
class Ag {
  constructor(e) {
    this.container = e;
  }
  // In initial implementation, this will be called by installations on
  // auth token refresh, and installations will send this string.
  getPlatformInfoString() {
    return this.container.getProviders().map((n) => {
      if (Pg(n)) {
        const r = n.getImmediate();
        return `${r.library}/${r.version}`;
      } else
        return null;
    }).filter((n) => n).join(" ");
  }
}
function Pg(t) {
  return t.getComponent()?.type === "VERSION";
}
const lo = "@firebase/app", Il = "0.16.8";
const Dt = new Go("@firebase/app"), kg = "@firebase/app-compat", Rg = "@firebase/analytics-compat", Cg = "@firebase/analytics", Og = "@firebase/app-check-compat", Dg = "@firebase/app-check", Mg = "@firebase/auth", Ug = "@firebase/auth-compat", Vg = "@firebase/crashlytics", _g = "@firebase/database", Lg = "@firebase/data-connect", Fg = "@firebase/database-compat", jg = "@firebase/functions", zg = "@firebase/functions-compat", Hg = "@firebase/installations", Bg = "@firebase/installations-compat", Wg = "@firebase/messaging", Jg = "@firebase/messaging-compat", Gg = "@firebase/performance", Kg = "@firebase/performance-compat", qg = "@firebase/remote-config", Xg = "@firebase/remote-config-compat", Yg = "@firebase/storage", Zg = "@firebase/storage-compat", Qg = "@firebase/firestore", $g = "@firebase/ai", em = "@firebase/firestore-compat", tm = "firebase", nm = "13.5.0";
const co = "[DEFAULT]", rm = {
  [lo]: "fire-core",
  [kg]: "fire-core-compat",
  [Cg]: "fire-analytics",
  [Rg]: "fire-analytics-compat",
  [Dg]: "fire-app-check",
  [Og]: "fire-app-check-compat",
  [Mg]: "fire-auth",
  [Ug]: "fire-auth-compat",
  [Vg]: "fire-cls",
  [_g]: "fire-rtdb",
  [Lg]: "fire-data-connect",
  [Fg]: "fire-rtdb-compat",
  [jg]: "fire-fn",
  [zg]: "fire-fn-compat",
  [Hg]: "fire-iid",
  [Bg]: "fire-iid-compat",
  [Wg]: "fire-fcm",
  [Jg]: "fire-fcm-compat",
  [Gg]: "fire-perf",
  [Kg]: "fire-perf-compat",
  [qg]: "fire-rc",
  [Xg]: "fire-rc-compat",
  [Yg]: "fire-gcs",
  [Zg]: "fire-gcs-compat",
  [Qg]: "fire-fst",
  [em]: "fire-fst-compat",
  [$g]: "fire-vertex",
  "fire-js": "fire-js",
  // Platform identifier for JS SDK.
  [tm]: "fire-js-all"
};
const Ui = /* @__PURE__ */ new Map(), im = /* @__PURE__ */ new Map(), uo = /* @__PURE__ */ new Map();
function wl(t, e) {
  try {
    t.container.addComponent(e);
  } catch (n) {
    Dt.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`, n);
  }
}
function $n(t) {
  const e = t.name;
  if (uo.has(e))
    return Dt.debug(`There were multiple attempts to register component ${e}.`), !1;
  uo.set(e, t);
  for (const n of Ui.values())
    wl(n, t);
  for (const n of im.values())
    wl(n, t);
  return !0;
}
function Ru(t, e) {
  const n = t.container.getProvider("heartbeat").getImmediate({ optional: !0 });
  return n && n.triggerHeartbeat(), t.container.getProvider(e);
}
function ht(t) {
  return t == null ? !1 : t.settings !== void 0;
}
const sm = {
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
}, Kt = new Gr("app", "Firebase", sm);
class om {
  constructor(e, n, r) {
    this._isDeleted = !1, this._options = { ...e }, this._config = { ...n }, this._name = n.name, this._automaticDataCollectionEnabled = n.automaticDataCollectionEnabled, this._container = r, this.container.addComponent(new Un(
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
      throw Kt.create("app-deleted", { appName: this._name });
  }
}
const sr = nm;
function fo(t, e = {}) {
  let n = t;
  typeof e != "object" && (e = { name: e });
  const r = {
    name: co,
    automaticDataCollectionEnabled: !0,
    ...e
  }, i = r.name;
  if (typeof i != "string" || !i)
    throw Kt.create("bad-app-name", {
      appName: String(i)
    });
  if (n || (n = Au()), !n)
    throw Kt.create(
      "no-options"
      /* AppError.NO_OPTIONS */
    );
  const s = Ui.get(i);
  if (s)
    if (Dr(n, s.options)) {
      if (Dr(r, s.config))
        return s;
      throw Kt.create("duplicate-app", {
        appName: i,
        mismatchedParam: "config",
        oldValue: JSON.stringify(s.config),
        newValue: JSON.stringify(r)
      });
    } else throw Kt.create("duplicate-app", {
      appName: i,
      mismatchedParam: "options",
      oldValue: JSON.stringify(s.options),
      newValue: JSON.stringify(n)
    });
  const o = new fg(i);
  for (const l of uo.values())
    o.addComponent(l);
  const a = new om(n, r, o);
  return Ui.set(i, a), a;
}
function am(t = co) {
  const e = Ui.get(t);
  if (!e && t === co && Au())
    return fo();
  if (!e)
    throw Kt.create("no-app", { appName: t });
  return e;
}
function bn(t, e, n) {
  let r = rm[t] ?? t;
  n && (r += `-${n}`);
  const i = r.match(/\s|\//), s = e.match(/\s|\//);
  if (i || s) {
    const o = [
      `Unable to register library "${r}" with version "${e}":`
    ];
    i && o.push(`library name "${r}" contains illegal characters (whitespace or "/")`), i && s && o.push("and"), s && o.push(`version name "${e}" contains illegal characters (whitespace or "/")`), Dt.warn(o.join(" "));
    return;
  }
  $n(new Un(
    `${r}-version`,
    () => ({ library: r, version: e }),
    "VERSION"
    /* ComponentType.VERSION */
  ));
}
const lm = "firebase-heartbeat-database", cm = 1, Mr = "firebase-heartbeat-store";
let _s = null;
function Cu() {
  return _s || (_s = Sg(lm, cm, {
    upgrade: (t, e) => {
      switch (e) {
        case 0:
          try {
            t.createObjectStore(Mr);
          } catch (n) {
            console.warn(n);
          }
      }
    }
  }).catch((t) => {
    throw Kt.create("idb-open", {
      originalErrorMessage: t.message
    });
  })), _s;
}
async function um(t) {
  try {
    const n = (await Cu()).transaction(Mr), r = await n.objectStore(Mr).get(Ou(t));
    return await n.done, r;
  } catch (e) {
    if (e instanceof Ut)
      Dt.warn(e.message);
    else {
      const n = Kt.create("idb-get", {
        originalErrorMessage: e?.message
      });
      Dt.warn(n.message);
    }
  }
}
async function Tl(t, e) {
  try {
    const r = (await Cu()).transaction(Mr, "readwrite");
    await r.objectStore(Mr).put(e, Ou(t)), await r.done;
  } catch (n) {
    if (n instanceof Ut)
      Dt.warn(n.message);
    else {
      const r = Kt.create("idb-set", {
        originalErrorMessage: n?.message
      });
      Dt.warn(r.message);
    }
  }
}
function Ou(t) {
  return `${t.name}!${t.options.appId}`;
}
const fm = 1024, hm = 30;
class dm {
  constructor(e) {
    this.container = e, this._heartbeatsCache = null;
    const n = this.container.getProvider("app").getImmediate();
    this._storage = new gm(n), this._heartbeatsCachePromise = this._storage.read().then((r) => (this._heartbeatsCache = r, r));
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
      const n = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(), r = El();
      if (this._heartbeatsCache?.heartbeats == null && (this._heartbeatsCache = await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null) || this._heartbeatsCache.lastSentHeartbeatDate === r || this._heartbeatsCache.heartbeats.some((i) => i.date === r))
        return;
      if (this._heartbeatsCache.heartbeats.push({ date: r, agent: n }), this._heartbeatsCache.heartbeats.length > hm) {
        const i = mm(this._heartbeatsCache.heartbeats);
        this._heartbeatsCache.heartbeats.splice(i, 1);
      }
      return this._storage.overwrite(this._heartbeatsCache);
    } catch (e) {
      Dt.warn(e);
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
      const e = El(), { heartbeatsToSend: n, unsentEntries: r } = pm(this._heartbeatsCache.heartbeats), i = Mi(JSON.stringify({ version: 2, heartbeats: n }));
      return this._heartbeatsCache.lastSentHeartbeatDate = e, r.length > 0 ? (this._heartbeatsCache.heartbeats = r, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), i;
    } catch (e) {
      return Dt.warn(e), "";
    }
  }
}
function El() {
  return (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
}
function pm(t, e = fm) {
  const n = [];
  let r = t.slice();
  for (const i of t) {
    const s = n.find((o) => o.agent === i.agent);
    if (s) {
      if (s.dates.push(i.date), Sl(n) > e) {
        s.dates.pop();
        break;
      }
    } else if (n.push({
      agent: i.agent,
      dates: [i.date]
    }), Sl(n) > e) {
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
class gm {
  constructor(e) {
    this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
  }
  async runIndexedDBEnvironmentCheck() {
    return $p() ? eg().then(() => !0).catch(() => !1) : !1;
  }
  /**
   * Read all heartbeats.
   */
  async read() {
    if (await this._canUseIndexedDBPromise) {
      const n = await um(this.app);
      return n?.heartbeats ? n : { heartbeats: [] };
    } else
      return { heartbeats: [] };
  }
  // overwrite the storage with the provided heartbeats
  async overwrite(e) {
    if (await this._canUseIndexedDBPromise) {
      const r = await this.read();
      return Tl(this.app, {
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
      return Tl(this.app, {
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
function Sl(t) {
  return Mi(
    // heartbeatsCache wrapper properties
    JSON.stringify({ version: 2, heartbeats: t })
  ).length;
}
function mm(t) {
  if (t.length === 0)
    return -1;
  let e = 0, n = t[0].date;
  for (let r = 1; r < t.length; r++)
    t[r].date < n && (n = t[r].date, e = r);
  return e;
}
function ym(t) {
  $n(new Un(
    "platform-logger",
    (e) => new Ag(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), $n(new Un(
    "heartbeat",
    (e) => new dm(e),
    "PRIVATE"
    /* ComponentType.PRIVATE */
  )), bn(lo, Il, t), bn(lo, Il, "esm2020"), bn("fire-js", "");
}
const ho = "firebase-js-sdk-policy", bm = [
  "https://www.googletagmanager.com/gtag/js",
  "https://apis.google.com/js/api.js",
  "https://www.google.com/recaptcha/api.js",
  "https://www.google.com/recaptcha/enterprise.js"
];
let si, Du = !1;
function Mu(t) {
  if (!bm.some((n) => t.startsWith(n) && // Only allow a query string after the allowed URL, so that e.g.
  // "https://apis.google.com/js/api.js.evil.com" is rejected.
  (t.length === n.length || t.charAt(n.length) === "?")))
    throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);
  return t;
}
function vm() {
  if (si === void 0) {
    si = null;
    const t = typeof window < "u" ? window.trustedTypes : void 0;
    if (t?.createPolicy)
      try {
        si = t.createPolicy(ho, { createScriptURL: Mu });
      } catch {
        Du = !0;
      }
  }
  return si;
}
function Im(t, e) {
  Mu(e);
  const n = vm();
  if (n) {
    t.src = n.createScriptURL(e);
    return;
  }
  try {
    t.src = e;
  } catch (r) {
    throw Du && Dt.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${ho}" Trusted Types policy. To fix this, add "${ho}" to the trusted-types directive of the page's Content-Security-Policy.`), r;
  }
}
ym("");
var Nl = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
var Uu;
(function() {
  var t;
  function e(g, f) {
    function d() {
    }
    d.prototype = f.prototype, g.F = f.prototype, g.prototype = new d(), g.prototype.constructor = g, g.D = function(v, b, I) {
      for (var p = Array(arguments.length - 2), Te = 2; Te < arguments.length; Te++) p[Te - 2] = arguments[Te];
      return f.prototype[b].apply(v, p);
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
  function i(g, f, d) {
    d || (d = 0);
    const v = Array(16);
    if (typeof f == "string") for (var b = 0; b < 16; ++b) v[b] = f.charCodeAt(d++) | f.charCodeAt(d++) << 8 | f.charCodeAt(d++) << 16 | f.charCodeAt(d++) << 24;
    else for (b = 0; b < 16; ++b) v[b] = f[d++] | f[d++] << 8 | f[d++] << 16 | f[d++] << 24;
    f = g.g[0], d = g.g[1], b = g.g[2];
    let I = g.g[3], p;
    p = f + (I ^ d & (b ^ I)) + v[0] + 3614090360 & 4294967295, f = d + (p << 7 & 4294967295 | p >>> 25), p = I + (b ^ f & (d ^ b)) + v[1] + 3905402710 & 4294967295, I = f + (p << 12 & 4294967295 | p >>> 20), p = b + (d ^ I & (f ^ d)) + v[2] + 606105819 & 4294967295, b = I + (p << 17 & 4294967295 | p >>> 15), p = d + (f ^ b & (I ^ f)) + v[3] + 3250441966 & 4294967295, d = b + (p << 22 & 4294967295 | p >>> 10), p = f + (I ^ d & (b ^ I)) + v[4] + 4118548399 & 4294967295, f = d + (p << 7 & 4294967295 | p >>> 25), p = I + (b ^ f & (d ^ b)) + v[5] + 1200080426 & 4294967295, I = f + (p << 12 & 4294967295 | p >>> 20), p = b + (d ^ I & (f ^ d)) + v[6] + 2821735955 & 4294967295, b = I + (p << 17 & 4294967295 | p >>> 15), p = d + (f ^ b & (I ^ f)) + v[7] + 4249261313 & 4294967295, d = b + (p << 22 & 4294967295 | p >>> 10), p = f + (I ^ d & (b ^ I)) + v[8] + 1770035416 & 4294967295, f = d + (p << 7 & 4294967295 | p >>> 25), p = I + (b ^ f & (d ^ b)) + v[9] + 2336552879 & 4294967295, I = f + (p << 12 & 4294967295 | p >>> 20), p = b + (d ^ I & (f ^ d)) + v[10] + 4294925233 & 4294967295, b = I + (p << 17 & 4294967295 | p >>> 15), p = d + (f ^ b & (I ^ f)) + v[11] + 2304563134 & 4294967295, d = b + (p << 22 & 4294967295 | p >>> 10), p = f + (I ^ d & (b ^ I)) + v[12] + 1804603682 & 4294967295, f = d + (p << 7 & 4294967295 | p >>> 25), p = I + (b ^ f & (d ^ b)) + v[13] + 4254626195 & 4294967295, I = f + (p << 12 & 4294967295 | p >>> 20), p = b + (d ^ I & (f ^ d)) + v[14] + 2792965006 & 4294967295, b = I + (p << 17 & 4294967295 | p >>> 15), p = d + (f ^ b & (I ^ f)) + v[15] + 1236535329 & 4294967295, d = b + (p << 22 & 4294967295 | p >>> 10), p = f + (b ^ I & (d ^ b)) + v[1] + 4129170786 & 4294967295, f = d + (p << 5 & 4294967295 | p >>> 27), p = I + (d ^ b & (f ^ d)) + v[6] + 3225465664 & 4294967295, I = f + (p << 9 & 4294967295 | p >>> 23), p = b + (f ^ d & (I ^ f)) + v[11] + 643717713 & 4294967295, b = I + (p << 14 & 4294967295 | p >>> 18), p = d + (I ^ f & (b ^ I)) + v[0] + 3921069994 & 4294967295, d = b + (p << 20 & 4294967295 | p >>> 12), p = f + (b ^ I & (d ^ b)) + v[5] + 3593408605 & 4294967295, f = d + (p << 5 & 4294967295 | p >>> 27), p = I + (d ^ b & (f ^ d)) + v[10] + 38016083 & 4294967295, I = f + (p << 9 & 4294967295 | p >>> 23), p = b + (f ^ d & (I ^ f)) + v[15] + 3634488961 & 4294967295, b = I + (p << 14 & 4294967295 | p >>> 18), p = d + (I ^ f & (b ^ I)) + v[4] + 3889429448 & 4294967295, d = b + (p << 20 & 4294967295 | p >>> 12), p = f + (b ^ I & (d ^ b)) + v[9] + 568446438 & 4294967295, f = d + (p << 5 & 4294967295 | p >>> 27), p = I + (d ^ b & (f ^ d)) + v[14] + 3275163606 & 4294967295, I = f + (p << 9 & 4294967295 | p >>> 23), p = b + (f ^ d & (I ^ f)) + v[3] + 4107603335 & 4294967295, b = I + (p << 14 & 4294967295 | p >>> 18), p = d + (I ^ f & (b ^ I)) + v[8] + 1163531501 & 4294967295, d = b + (p << 20 & 4294967295 | p >>> 12), p = f + (b ^ I & (d ^ b)) + v[13] + 2850285829 & 4294967295, f = d + (p << 5 & 4294967295 | p >>> 27), p = I + (d ^ b & (f ^ d)) + v[2] + 4243563512 & 4294967295, I = f + (p << 9 & 4294967295 | p >>> 23), p = b + (f ^ d & (I ^ f)) + v[7] + 1735328473 & 4294967295, b = I + (p << 14 & 4294967295 | p >>> 18), p = d + (I ^ f & (b ^ I)) + v[12] + 2368359562 & 4294967295, d = b + (p << 20 & 4294967295 | p >>> 12), p = f + (d ^ b ^ I) + v[5] + 4294588738 & 4294967295, f = d + (p << 4 & 4294967295 | p >>> 28), p = I + (f ^ d ^ b) + v[8] + 2272392833 & 4294967295, I = f + (p << 11 & 4294967295 | p >>> 21), p = b + (I ^ f ^ d) + v[11] + 1839030562 & 4294967295, b = I + (p << 16 & 4294967295 | p >>> 16), p = d + (b ^ I ^ f) + v[14] + 4259657740 & 4294967295, d = b + (p << 23 & 4294967295 | p >>> 9), p = f + (d ^ b ^ I) + v[1] + 2763975236 & 4294967295, f = d + (p << 4 & 4294967295 | p >>> 28), p = I + (f ^ d ^ b) + v[4] + 1272893353 & 4294967295, I = f + (p << 11 & 4294967295 | p >>> 21), p = b + (I ^ f ^ d) + v[7] + 4139469664 & 4294967295, b = I + (p << 16 & 4294967295 | p >>> 16), p = d + (b ^ I ^ f) + v[10] + 3200236656 & 4294967295, d = b + (p << 23 & 4294967295 | p >>> 9), p = f + (d ^ b ^ I) + v[13] + 681279174 & 4294967295, f = d + (p << 4 & 4294967295 | p >>> 28), p = I + (f ^ d ^ b) + v[0] + 3936430074 & 4294967295, I = f + (p << 11 & 4294967295 | p >>> 21), p = b + (I ^ f ^ d) + v[3] + 3572445317 & 4294967295, b = I + (p << 16 & 4294967295 | p >>> 16), p = d + (b ^ I ^ f) + v[6] + 76029189 & 4294967295, d = b + (p << 23 & 4294967295 | p >>> 9), p = f + (d ^ b ^ I) + v[9] + 3654602809 & 4294967295, f = d + (p << 4 & 4294967295 | p >>> 28), p = I + (f ^ d ^ b) + v[12] + 3873151461 & 4294967295, I = f + (p << 11 & 4294967295 | p >>> 21), p = b + (I ^ f ^ d) + v[15] + 530742520 & 4294967295, b = I + (p << 16 & 4294967295 | p >>> 16), p = d + (b ^ I ^ f) + v[2] + 3299628645 & 4294967295, d = b + (p << 23 & 4294967295 | p >>> 9), p = f + (b ^ (d | ~I)) + v[0] + 4096336452 & 4294967295, f = d + (p << 6 & 4294967295 | p >>> 26), p = I + (d ^ (f | ~b)) + v[7] + 1126891415 & 4294967295, I = f + (p << 10 & 4294967295 | p >>> 22), p = b + (f ^ (I | ~d)) + v[14] + 2878612391 & 4294967295, b = I + (p << 15 & 4294967295 | p >>> 17), p = d + (I ^ (b | ~f)) + v[5] + 4237533241 & 4294967295, d = b + (p << 21 & 4294967295 | p >>> 11), p = f + (b ^ (d | ~I)) + v[12] + 1700485571 & 4294967295, f = d + (p << 6 & 4294967295 | p >>> 26), p = I + (d ^ (f | ~b)) + v[3] + 2399980690 & 4294967295, I = f + (p << 10 & 4294967295 | p >>> 22), p = b + (f ^ (I | ~d)) + v[10] + 4293915773 & 4294967295, b = I + (p << 15 & 4294967295 | p >>> 17), p = d + (I ^ (b | ~f)) + v[1] + 2240044497 & 4294967295, d = b + (p << 21 & 4294967295 | p >>> 11), p = f + (b ^ (d | ~I)) + v[8] + 1873313359 & 4294967295, f = d + (p << 6 & 4294967295 | p >>> 26), p = I + (d ^ (f | ~b)) + v[15] + 4264355552 & 4294967295, I = f + (p << 10 & 4294967295 | p >>> 22), p = b + (f ^ (I | ~d)) + v[6] + 2734768916 & 4294967295, b = I + (p << 15 & 4294967295 | p >>> 17), p = d + (I ^ (b | ~f)) + v[13] + 1309151649 & 4294967295, d = b + (p << 21 & 4294967295 | p >>> 11), p = f + (b ^ (d | ~I)) + v[4] + 4149444226 & 4294967295, f = d + (p << 6 & 4294967295 | p >>> 26), p = I + (d ^ (f | ~b)) + v[11] + 3174756917 & 4294967295, I = f + (p << 10 & 4294967295 | p >>> 22), p = b + (f ^ (I | ~d)) + v[2] + 718787259 & 4294967295, b = I + (p << 15 & 4294967295 | p >>> 17), p = d + (I ^ (b | ~f)) + v[9] + 3951481745 & 4294967295, g.g[0] = g.g[0] + f & 4294967295, g.g[1] = g.g[1] + (b + (p << 21 & 4294967295 | p >>> 11)) & 4294967295, g.g[2] = g.g[2] + b & 4294967295, g.g[3] = g.g[3] + I & 4294967295;
  }
  r.prototype.v = function(g, f) {
    f === void 0 && (f = g.length);
    const d = f - this.blockSize, v = this.C;
    let b = this.h, I = 0;
    for (; I < f; ) {
      if (b == 0) for (; I <= d; ) i(this, g, I), I += this.blockSize;
      if (typeof g == "string") {
        for (; I < f; )
          if (v[b++] = g.charCodeAt(I++), b == this.blockSize) {
            i(this, v), b = 0;
            break;
          }
      } else for (; I < f; ) if (v[b++] = g[I++], b == this.blockSize) {
        i(this, v), b = 0;
        break;
      }
    }
    this.h = b, this.o += f;
  }, r.prototype.A = function() {
    var g = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h);
    g[0] = 128;
    for (var f = 1; f < g.length - 8; ++f) g[f] = 0;
    f = this.o * 8;
    for (var d = g.length - 8; d < g.length; ++d) g[d] = f & 255, f /= 256;
    for (this.v(g), g = Array(16), f = 0, d = 0; d < 4; ++d) for (let v = 0; v < 32; v += 8) g[f++] = this.g[d] >>> v & 255;
    return g;
  };
  function s(g, f) {
    var d = a;
    return Object.prototype.hasOwnProperty.call(d, g) ? d[g] : d[g] = f(g);
  }
  function o(g, f) {
    this.h = f;
    const d = [];
    let v = !0;
    for (let b = g.length - 1; b >= 0; b--) {
      const I = g[b] | 0;
      v && I == f || (d[b] = I, v = !1);
    }
    this.g = d;
  }
  var a = {};
  function l(g) {
    return -128 <= g && g < 128 ? s(g, function(f) {
      return new o([f | 0], f < 0 ? -1 : 0);
    }) : new o([g | 0], g < 0 ? -1 : 0);
  }
  function c(g) {
    if (isNaN(g) || !isFinite(g)) return m;
    if (g < 0) return x(c(-g));
    const f = [];
    let d = 1;
    for (let v = 0; g >= d; v++) f[v] = g / d | 0, d *= 4294967296;
    return new o(f, 0);
  }
  function u(g, f) {
    if (g.length == 0) throw Error("number format error: empty string");
    if (f = f || 10, f < 2 || 36 < f) throw Error("radix out of range: " + f);
    if (g.charAt(0) == "-") return x(u(g.substring(1), f));
    if (g.indexOf("-") >= 0) throw Error('number format error: interior "-" character');
    const d = c(Math.pow(f, 8));
    let v = m;
    for (let I = 0; I < g.length; I += 8) {
      var b = Math.min(8, g.length - I);
      const p = parseInt(g.substring(I, I + b), f);
      b < 8 ? (b = c(Math.pow(f, b)), v = v.j(b).add(c(p))) : (v = v.j(d), v = v.add(c(p)));
    }
    return v;
  }
  var m = l(0), w = l(1), N = l(16777216);
  t = o.prototype, t.m = function() {
    if (S(this)) return -x(this).m();
    let g = 0, f = 1;
    for (let d = 0; d < this.g.length; d++) {
      const v = this.i(d);
      g += (v >= 0 ? v : 4294967296 + v) * f, f *= 4294967296;
    }
    return g;
  }, t.toString = function(g) {
    if (g = g || 10, g < 2 || 36 < g) throw Error("radix out of range: " + g);
    if (T(this)) return "0";
    if (S(this)) return "-" + x(this).toString(g);
    const f = c(Math.pow(g, 6));
    var d = this;
    let v = "";
    for (; ; ) {
      const b = $(d, f).g;
      d = L(d, b.j(f));
      let I = ((d.g.length > 0 ? d.g[0] : d.h) >>> 0).toString(g);
      if (d = b, T(d)) return I + v;
      for (; I.length < 6; ) I = "0" + I;
      v = I + v;
    }
  }, t.i = function(g) {
    return g < 0 ? 0 : g < this.g.length ? this.g[g] : this.h;
  };
  function T(g) {
    if (g.h != 0) return !1;
    for (let f = 0; f < g.g.length; f++) if (g.g[f] != 0) return !1;
    return !0;
  }
  function S(g) {
    return g.h == -1;
  }
  t.l = function(g) {
    return g = L(this, g), S(g) ? -1 : T(g) ? 0 : 1;
  };
  function x(g) {
    const f = g.g.length, d = [];
    for (let v = 0; v < f; v++) d[v] = ~g.g[v];
    return new o(d, ~g.h).add(w);
  }
  t.abs = function() {
    return S(this) ? x(this) : this;
  }, t.add = function(g) {
    const f = Math.max(this.g.length, g.g.length), d = [];
    let v = 0;
    for (let b = 0; b <= f; b++) {
      let I = v + (this.i(b) & 65535) + (g.i(b) & 65535), p = (I >>> 16) + (this.i(b) >>> 16) + (g.i(b) >>> 16);
      v = p >>> 16, I &= 65535, p &= 65535, d[b] = p << 16 | I;
    }
    return new o(d, d[d.length - 1] & -2147483648 ? -1 : 0);
  };
  function L(g, f) {
    return g.add(x(f));
  }
  t.j = function(g) {
    if (T(this) || T(g)) return m;
    if (S(this)) return S(g) ? x(this).j(x(g)) : x(x(this).j(g));
    if (S(g)) return x(this.j(x(g)));
    if (this.l(N) < 0 && g.l(N) < 0) return c(this.m() * g.m());
    const f = this.g.length + g.g.length, d = [];
    for (var v = 0; v < 2 * f; v++) d[v] = 0;
    for (v = 0; v < this.g.length; v++) for (let b = 0; b < g.g.length; b++) {
      const I = this.i(v) >>> 16, p = this.i(v) & 65535, Te = g.i(b) >>> 16, nn = g.i(b) & 65535;
      d[2 * v + 2 * b] += p * nn, M(d, 2 * v + 2 * b), d[2 * v + 2 * b + 1] += I * nn, M(d, 2 * v + 2 * b + 1), d[2 * v + 2 * b + 1] += p * Te, M(d, 2 * v + 2 * b + 1), d[2 * v + 2 * b + 2] += I * Te, M(d, 2 * v + 2 * b + 2);
    }
    for (g = 0; g < f; g++) d[g] = d[2 * g + 1] << 16 | d[2 * g];
    for (g = f; g < 2 * f; g++) d[g] = 0;
    return new o(d, 0);
  };
  function M(g, f) {
    for (; (g[f] & 65535) != g[f]; ) g[f + 1] += g[f] >>> 16, g[f] &= 65535, f++;
  }
  function H(g, f) {
    this.g = g, this.h = f;
  }
  function $(g, f) {
    if (T(f)) throw Error("division by zero");
    if (T(g)) return new H(m, m);
    if (S(g)) return f = $(x(g), f), new H(x(f.g), x(f.h));
    if (S(f)) return f = $(g, x(f)), new H(x(f.g), f.h);
    if (g.g.length > 30) {
      if (S(g) || S(f)) throw Error("slowDivide_ only works with positive integers.");
      for (var d = w, v = f; v.l(g) <= 0; ) d = ne(d), v = ne(v);
      var b = B(d, 1), I = B(v, 1);
      for (v = B(v, 2), d = B(d, 2); !T(v); ) {
        var p = I.add(v);
        p.l(g) <= 0 && (b = b.add(d), I = p), v = B(v, 1), d = B(d, 1);
      }
      return f = L(g, b.j(f)), new H(b, f);
    }
    for (b = m; g.l(f) >= 0; ) {
      for (d = Math.max(1, Math.floor(g.m() / f.m())), v = Math.ceil(Math.log(d) / Math.LN2), v = v <= 48 ? 1 : Math.pow(2, v - 48), I = c(d), p = I.j(f); S(p) || p.l(g) > 0; ) d -= v, I = c(d), p = I.j(f);
      T(I) && (I = w), b = b.add(I), g = L(g, p);
    }
    return new H(b, g);
  }
  t.B = function(g) {
    return $(this, g).h;
  }, t.and = function(g) {
    const f = Math.max(this.g.length, g.g.length), d = [];
    for (let v = 0; v < f; v++) d[v] = this.i(v) & g.i(v);
    return new o(d, this.h & g.h);
  }, t.or = function(g) {
    const f = Math.max(this.g.length, g.g.length), d = [];
    for (let v = 0; v < f; v++) d[v] = this.i(v) | g.i(v);
    return new o(d, this.h | g.h);
  }, t.xor = function(g) {
    const f = Math.max(this.g.length, g.g.length), d = [];
    for (let v = 0; v < f; v++) d[v] = this.i(v) ^ g.i(v);
    return new o(d, this.h ^ g.h);
  };
  function ne(g) {
    const f = g.g.length + 1, d = [];
    for (let v = 0; v < f; v++) d[v] = g.i(v) << 1 | g.i(v - 1) >>> 31;
    return new o(d, g.h);
  }
  function B(g, f) {
    const d = f >> 5;
    f %= 32;
    const v = g.g.length - d, b = [];
    for (let I = 0; I < v; I++) b[I] = f > 0 ? g.i(I + d) >>> f | g.i(I + d + 1) << 32 - f : g.i(I + d);
    return new o(b, g.h);
  }
  r.prototype.digest = r.prototype.A, r.prototype.reset = r.prototype.u, r.prototype.update = r.prototype.v, o.prototype.add = o.prototype.add, o.prototype.multiply = o.prototype.j, o.prototype.modulo = o.prototype.B, o.prototype.compare = o.prototype.l, o.prototype.toNumber = o.prototype.m, o.prototype.toString = o.prototype.toString, o.prototype.getBits = o.prototype.i, o.fromNumber = c, o.fromString = u, Uu = o;
}).apply(typeof Nl < "u" ? Nl : typeof self < "u" ? self : typeof window < "u" ? window : {});
function Me(t, e, n, r) {
  if (n === "a" && !r) throw new TypeError("Private accessor was defined without a getter");
  if (typeof e == "function" ? t !== e || !r : !e.has(t)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n === "m" ? r : n === "a" ? r.call(t) : r ? r.value : e.get(t);
}
class Ke {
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
Ke.UNAUTHENTICATED = new Ke(null), // TODO(mikelehen): Look into getting a proper uid-equivalent for
// non-FirebaseAuth providers.
Ke.GOOGLE_CREDENTIALS = new Ke("google-credentials-uid"), Ke.FIRST_PARTY = new Ke("first-party-uid"), Ke.MOCK_USER = new Ke("mock-user");
let or = "13.5.0";
function wm(t) {
  or = t;
}
const Vn = new Go("@firebase/firestore");
function Tm(t) {
  Vn.setLogLevel(t);
}
function _n(t, ...e) {
  if (Vn.logLevel <= ce.DEBUG) {
    const n = e.map(qo);
    Vn.debug(`Firestore (${or}): ${t}`, ...n);
  }
}
function hs(t, ...e) {
  if (Vn.logLevel <= ce.ERROR) {
    const n = e.map(qo);
    Vn.error(`Firestore (${or}): ${t}`, ...n);
  }
}
function Vu(t, ...e) {
  if (Vn.logLevel <= ce.WARN) {
    const n = e.map(qo);
    Vn.warn(`Firestore (${or}): ${t}`, ...n);
  }
}
function qo(t) {
  if (typeof t == "string") return t;
  try {
    return (function(n) {
      return JSON.stringify(n);
    })(t);
  } catch {
    return t;
  }
}
function be(t, e, n) {
  let r = "Unexpected state";
  typeof e == "string" ? r = e : n = e, _u(t, r, n);
}
function _u(t, e, n) {
  let r = `FIRESTORE (${or}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;
  if (n !== void 0) try {
    r += " CONTEXT: " + JSON.stringify(n);
  } catch {
    r += " CONTEXT: " + n;
  }
  throw hs(r), new Error(r);
}
function et(t, e, n, r) {
  let i = "Unexpected state";
  typeof n == "string" ? i = n : r = n, t || _u(e, i, r);
}
function Lu(t, e) {
  return t;
}
const C = {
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
class K extends Ut {
  /** @hideconstructor */
  constructor(e, n) {
    super(e, n), this.code = e, this.message = n, // HACK: We write a toString property directly because Error is not a real
    // class and so inheritance does not work correctly. We could alternatively
    // do the same "back-door inheritance" trick that FirebaseError does.
    this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`;
  }
}
class Fu {
  constructor(e, n) {
    this.user = n, this.type = "OAuth", this.headers = /* @__PURE__ */ new Map(), this.headers.set("Authorization", `Bearer ${e}`);
  }
}
class Em {
  getToken() {
    return Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
    e.enqueueRetryable(() => n(Ke.UNAUTHENTICATED));
  }
  shutdown() {
  }
}
class Sm {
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
class Nm {
  constructor(e) {
    this.auth = null, e.onInit((n) => {
      this.auth = n;
    });
  }
  getToken() {
    return this.auth ? this.auth.getToken().then((e) => e ? (et(typeof e.accessToken == "string", 42297, {
      fe: e
    }), new Fu(e.accessToken, new Ke(this.auth.getUid()))) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
  }
  shutdown() {
  }
}
class xm {
  constructor(e, n, r) {
    this.he = e, this.de = n, this.me = r, this.type = "FirstParty", this.user = Ke.FIRST_PARTY, this.Ee = /* @__PURE__ */ new Map();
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
class Am {
  constructor(e, n, r) {
    this.he = e, this.de = n, this.me = r;
  }
  getToken() {
    return Promise.resolve(new xm(this.he, this.de, this.me));
  }
  start(e, n) {
    e.enqueueRetryable(() => n(Ke.FIRST_PARTY));
  }
  shutdown() {
  }
  invalidateToken() {
  }
}
class xl {
  constructor(e) {
    this.value = e, this.type = "AppCheck", this.headers = /* @__PURE__ */ new Map(), e && e.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
  }
}
class Pm {
  constructor(e, n) {
    this.Te = n, this.appCheck = null, this.Ie = null, ht(e) && e.settings.appCheckToken && (this.Ie = e.settings.appCheckToken), n.onInit((r) => {
      this.appCheck = r;
    });
  }
  getToken() {
    return this.Ie ? Promise.resolve(new xl(this.Ie)) : this.appCheck ? this.appCheck.getToken().then((e) => e ? (et(typeof e.token == "string", 3470, {
      tokenResult: e
    }), new xl(e.token)) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e, n) {
  }
  shutdown() {
  }
}
class km {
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
  constructor(e, n, r, i, s, o, a, l, c, u, m, w, N) {
    this.databaseId = e, this.appId = n, this.persistenceKey = r, this.host = i, this.ssl = s, this.forceLongPolling = o, this.autoDetectLongPolling = a, this.longPollingOptions = l, this.useFetchStreams = c, this.isUsingEmulator = u, this.apiKey = m, this._customHeaders = w, this.grpcFlowControlWindow = N;
  }
}
const po = "(default)";
class Ur {
  constructor(e, n) {
    this.projectId = e, this.database = n || po;
  }
  static empty() {
    return new Ur("", "");
  }
  get isDefaultDatabase() {
    return this.database === po;
  }
  isEqual(e) {
    return e instanceof Ur && e.projectId === this.projectId && e.database === this.database;
  }
}
function Rm(t, e) {
  if (!Object.prototype.hasOwnProperty.apply(t.options, ["projectId"])) throw new K(C.INVALID_ARGUMENT, '"projectId" not provided in firebase.initializeApp.');
  return new Ur(t.options.projectId, e);
}
function Cm(t) {
  const e = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    typeof self < "u" && (self.crypto || self.msCrypto)
  ), n = new Uint8Array(t);
  if (e && typeof e.getRandomValues == "function") e.getRandomValues(n);
  else
    for (let r = 0; r < t; r++) n[r] = Math.floor(256 * Math.random());
  return n;
}
class Om {
  static newId() {
    const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", n = 62 * Math.floor(4.129032258064516);
    let r = "";
    for (; r.length < 20; ) {
      const i = Cm(40);
      for (let s = 0; s < i.length; ++s)
        r.length < 20 && i[s] < n && (r += e.charAt(i[s] % 62));
    }
    return r;
  }
}
function Mt(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function Xo(t, e) {
  const n = Math.min(t.length, e.length);
  for (let r = 0; r < n; r++) {
    const i = t.charAt(r), s = e.charAt(r);
    if (i !== s) return Ls(i) === Ls(s) ? Mt(i, s) : Ls(i) ? 1 : -1;
  }
  return Mt(t.length, e.length);
}
const Dm = 55296, Mm = 57343;
function Ls(t) {
  const e = t.charCodeAt(0);
  return e >= Dm && e <= Mm;
}
function ju(t, e, n) {
  return t.length === e.length && t.every((r, i) => n(r, e[i]));
}
const Al = "__name__";
class wt {
  constructor(e, n, r) {
    n === void 0 ? n = 0 : n > e.length && be(637, {
      offset: n,
      range: e.length
    }), r === void 0 ? r = e.length - n : r > e.length - n && be(1746, {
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
    for (let i = 0; i < r; i++) {
      const s = wt.compareSegments(e.get(i), n.get(i));
      if (s !== 0) return s;
    }
    return Mt(e.length, n.length);
  }
  static compareSegments(e, n) {
    const r = wt.isNumericId(e), i = wt.isNumericId(n);
    return r && !i ? -1 : !r && i ? 1 : r && i ? wt.extractNumericId(e).compare(wt.extractNumericId(n)) : Xo(e, n);
  }
  // Checks if a segment is a numeric ID (starts with "__id" and ends with "__").
  static isNumericId(e) {
    return e.startsWith("__id") && e.endsWith("__");
  }
  static extractNumericId(e) {
    return Uu.fromString(e.substring(4, e.length - 2));
  }
}
class De extends wt {
  construct(e, n, r) {
    return new De(e, n, r);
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
      if (r.indexOf("//") >= 0) throw new K(C.INVALID_ARGUMENT, `Invalid segment (${r}). Paths must not contain // in them.`);
      n.push(...r.split("/").filter((i) => i.length > 0));
    }
    return new De(n);
  }
  static emptyPath() {
    return new De([]);
  }
}
const Um = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
let Vr = class Jn extends wt {
  construct(e, n, r) {
    return new Jn(e, n, r);
  }
  /**
   * Returns true if the string could be used as a segment in a field path
   * without escaping.
   */
  static isValidIdentifier(e) {
    return Um.test(e);
  }
  canonicalString() {
    return this.toArray().map((e) => (e = e.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), Jn.isValidIdentifier(e) || (e = "`" + e + "`"), e)).join(".");
  }
  toString() {
    return this.canonicalString();
  }
  /**
   * Returns true if this field references the key of a document.
   */
  isKeyField() {
    return this.length === 1 && this.get(0) === Al;
  }
  /**
   * The field designating the key of a document.
   */
  static keyField() {
    return new Jn([Al]);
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
    let r = "", i = 0;
    const s = () => {
      if (r.length === 0) throw new K(C.INVALID_ARGUMENT, `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
      n.push(r), r = "";
    };
    let o = !1;
    for (; i < e.length; ) {
      const a = e[i];
      if (a === "\\") {
        if (i + 1 === e.length) throw new K(C.INVALID_ARGUMENT, "Path has trailing escape character: " + e);
        const l = e[i + 1];
        if (l !== "\\" && l !== "." && l !== "`") throw new K(C.INVALID_ARGUMENT, "Path has invalid escape sequence: " + e);
        r += l, i += 2;
      } else a === "`" ? (o = !o, i++) : a !== "." || o ? (r += a, i++) : (s(), i++);
    }
    if (s(), o) throw new K(C.INVALID_ARGUMENT, "Unterminated ` in path: " + e);
    return new Jn(n);
  }
  static emptyPath() {
    return new Jn([]);
  }
};
class Qe {
  constructor(e) {
    this.path = e;
  }
  static fromPath(e) {
    return new Qe(De.fromString(e));
  }
  static fromName(e) {
    return new Qe(De.fromString(e).popFirst(5));
  }
  static empty() {
    return new Qe(De.emptyPath());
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
    return e !== null && De.comparator(this.path, e.path) === 0;
  }
  toString() {
    return this.path.toString();
  }
  static comparator(e, n) {
    return De.comparator(e.path, n.path);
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
    return new Qe(new De(e.slice()));
  }
}
function Vm(t, e, n) {
  if (!n) throw new K(C.INVALID_ARGUMENT, `Function ${t}() cannot be called with an empty ${e}.`);
}
function Pl(t) {
  if (!Qe.isDocumentKey(t)) throw new K(C.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`);
}
function zu(t) {
  return typeof t == "object" && t !== null && (Object.getPrototypeOf(t) === Object.prototype || Object.getPrototypeOf(t) === null);
}
function Yo(t) {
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
  return typeof t == "function" ? "a function" : be(12329, {
    type: typeof t
  });
}
function Zo(t, e) {
  if ("_delegate" in t && // Unwrap Compat types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (t = t._delegate), !(t instanceof e)) {
    if (e.name === t.constructor.name) throw new K(C.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
    {
      const n = Yo(t);
      throw new K(C.INVALID_ARGUMENT, `Expected type '${e.name}', but it was: ${n}`);
    }
  }
  return t;
}
function Hu(t) {
  const e = {};
  return t.timeoutSeconds !== void 0 && (e.timeoutSeconds = t.timeoutSeconds), e;
}
let oi = null;
function _m() {
  return oi === null ? oi = (function() {
    return 268435456 + Math.round(2147483648 * Math.random());
  })() : oi++, "0x" + oi.toString(16);
}
function Lm(t) {
  return t == null;
}
function Vi(t) {
  return t === 0 && 1 / t == -1 / 0;
}
const Fs = "RestConnection", Fm = {
  BatchGetDocuments: "batchGet",
  Commit: "commit",
  RunQuery: "runQuery",
  RunAggregationQuery: "runAggregationQuery",
  ExecutePipeline: "executePipeline"
};
class jm {
  get Ae() {
    return !1;
  }
  constructor(e) {
    this.databaseInfo = e, this.databaseId = e.databaseId;
    const n = e.ssl ? "https" : "http", r = encodeURIComponent(this.databaseId.projectId), i = encodeURIComponent(this.databaseId.database);
    this.Re = n + "://" + e.host, this.Pe = `projects/${r}/databases/${i}`, this.ye = this.databaseId.database === po ? `project_id=${r}` : `project_id=${r}&database_id=${i}`;
  }
  be(e, n, r, i, s) {
    const o = _m(), a = this.we(e, n.toUriEncodedString());
    _n(Fs, `Sending RPC '${e}' ${o}:`, a, r);
    const l = {
      "google-cloud-resource-prefix": this.Pe,
      "x-goog-request-params": this.ye
    };
    this.ge(l, i, s);
    const { host: c } = new URL(a), u = fs(c);
    return this.Fe(e, a, l, r, u).then((m) => (_n(Fs, `Received RPC '${e}' ${o}: `, m), m), (m) => {
      throw Vu(Fs, `RPC '${e}' ${o} failed with error: `, m, "url: ", a, "request:", r), m;
    });
  }
  ve(e, n, r, i, s, o) {
    return this.be(e, n, r, i, s);
  }
  /**
   * Modifies the headers for a request, adding any authorization token if
   * present and any additional headers for the request.
   */
  ge(e, n, r) {
    if (e["X-Goog-Api-Client"] = // SDK_VERSION is updated to different value at runtime depending on the entry point,
    // so we need to get its value when we need it in a function.
    (function() {
      return "gl-js/ fire/" + or;
    })(), // Content-Type: text/plain will avoid preflight requests which might
    // mess with CORS and redirects by proxies. If we add custom headers
    // we will need to change this code to potentially use the $httpOverwrite
    // parameter supported by ESF to avoid triggering preflight requests.
    e["Content-Type"] = "text/plain", this.databaseInfo.appId && (e["X-Firebase-GMPID"] = this.databaseInfo.appId), n && n.headers.forEach((i, s) => e[s] = i), r && r.headers.forEach((i, s) => e[s] = i), this.databaseInfo._customHeaders) for (const i of Object.keys(this.databaseInfo._customHeaders)) e[i] = this.databaseInfo._customHeaders[i];
  }
  we(e, n) {
    const r = Fm[e];
    let i = `${this.Re}/v1/${n}:${r}`;
    return this.databaseInfo.apiKey && (i = `${i}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`), i;
  }
  /**
   * Closes and cleans up any resources associated with the connection. This
   * implementation is a no-op because there are no resources associated
   * with the RestConnection that need to be cleaned up.
   */
  terminate() {
  }
}
var kl, ie, Oe, Gn, go, mi, yi, pr;
function zm(t) {
  switch (t) {
    case C.OK:
      return be(64938);
    case C.CANCELLED:
    case C.UNKNOWN:
    case C.DEADLINE_EXCEEDED:
    case C.RESOURCE_EXHAUSTED:
    case C.INTERNAL:
    case C.UNAVAILABLE:
    // Unauthenticated means something went wrong with our token and we need
    // to retry with new credentials which will happen automatically.
    case C.UNAUTHENTICATED:
      return !1;
    case C.INVALID_ARGUMENT:
    case C.NOT_FOUND:
    case C.ALREADY_EXISTS:
    case C.PERMISSION_DENIED:
    case C.FAILED_PRECONDITION:
    // Aborted might be retried in some scenarios, but that is dependent on
    // the context and should handled individually by the calling code.
    // See https://cloud.google.com/apis/design/errors.
    case C.ABORTED:
    case C.OUT_OF_RANGE:
    case C.UNIMPLEMENTED:
    case C.DATA_LOSS:
      return !0;
    default:
      return be(15467, {
        code: t
      });
  }
}
function Rl(t) {
  if (t === void 0) return hs("RPC_ERROR", "HTTP error has no status"), C.UNKNOWN;
  switch (t) {
    case 200:
      return C.OK;
    case 400:
      return C.FAILED_PRECONDITION;
    // Other possibilities based on the forward mapping
    // return Code.INVALID_ARGUMENT;
    // return Code.OUT_OF_RANGE;
    case 401:
      return C.UNAUTHENTICATED;
    case 403:
      return C.PERMISSION_DENIED;
    case 404:
      return C.NOT_FOUND;
    case 409:
      return C.ABORTED;
    // Other possibilities:
    // return Code.ALREADY_EXISTS;
    case 416:
      return C.OUT_OF_RANGE;
    case 429:
      return C.RESOURCE_EXHAUSTED;
    case 499:
      return C.CANCELLED;
    case 500:
      return C.UNKNOWN;
    // Other possibilities:
    // return Code.INTERNAL;
    // return Code.DATA_LOSS;
    case 501:
      return C.UNIMPLEMENTED;
    case 503:
      return C.UNAVAILABLE;
    case 504:
      return C.DEADLINE_EXCEEDED;
    default:
      return t >= 200 && t < 300 ? C.OK : t >= 400 && t < 500 ? C.FAILED_PRECONDITION : t >= 500 && t < 600 ? C.INTERNAL : C.UNKNOWN;
  }
}
(ie = kl || (kl = {}))[ie.OK = 0] = "OK", ie[ie.CANCELLED = 1] = "CANCELLED", ie[ie.UNKNOWN = 2] = "UNKNOWN", ie[ie.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", ie[ie.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", ie[ie.NOT_FOUND = 5] = "NOT_FOUND", ie[ie.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", ie[ie.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", ie[ie.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", ie[ie.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", ie[ie.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", ie[ie.ABORTED = 10] = "ABORTED", ie[ie.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", ie[ie.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", ie[ie.INTERNAL = 13] = "INTERNAL", ie[ie.UNAVAILABLE = 14] = "UNAVAILABLE", ie[ie.DATA_LOSS = 15] = "DATA_LOSS";
class Hm extends jm {
  xe(e, n) {
    throw new Error("Not supported by FetchConnection");
  }
  async Fe(e, n, r, i, s) {
    const o = JSON.stringify(i);
    let a;
    try {
      const l = {
        method: "POST",
        headers: r,
        body: o
      };
      s && (l.credentials = "include"), a = await fetch(n, l);
    } catch (l) {
      const c = l, u = c?.message, m = c?.cause ? String(c.cause) : void 0, w = (u && m ? `${u} (${m})` : u ?? m) ?? c?.statusText ?? String(l);
      throw new K(Rl(c?.status), `Request failed with error: ${w}`);
    }
    if (!a.ok) {
      let l = await a.json();
      Array.isArray(l) && (l = l[0]);
      const c = l?.error?.message;
      throw new K(Rl(a.status), `Request failed with error: ${c ?? a.statusText}`);
    }
    return a.json();
  }
}
class Bm extends Error {
  constructor() {
    super(...arguments), this.name = "Base64DecodeError";
  }
}
class ut {
  constructor(e) {
    this.binaryString = e;
  }
  static fromBase64String(e) {
    const n = (function(i) {
      try {
        return atob(i);
      } catch (s) {
        throw typeof DOMException < "u" && s instanceof DOMException ? new Bm("Invalid base64 string: " + s) : s;
      }
    })(e);
    return new ut(n);
  }
  static fromUint8Array(e) {
    const n = (
      /**
      * Helper function to convert an Uint8array to a binary string.
      */
      (function(i) {
        let s = "";
        for (let o = 0; o < i.length; ++o) s += String.fromCharCode(i[o]);
        return s;
      })(e)
    );
    return new ut(n);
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
      for (let i = 0; i < n.length; i++) r[i] = n.charCodeAt(i);
      return r;
    })(this.binaryString);
  }
  approximateByteSize() {
    return 2 * this.binaryString.length;
  }
  compareTo(e) {
    return Mt(this.binaryString, e.binaryString);
  }
  isEqual(e) {
    return this.binaryString === e.binaryString;
  }
}
function _r(t) {
  let e = 0;
  for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e++;
  return e;
}
function qr(t, e) {
  for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e(n, t[n]);
}
ut.EMPTY_BYTE_STRING = new ut("");
class G {
  constructor() {
    this.exponent = 0, this.De = 0n, this.Ne = 0n, // Buffers used internally
    // The order of words in the arrays is big-endian: the highest part is in buff[0] (in buff[1] for
    // buffers of 10 words)
    this.Se = new Array(4).fill(0n), this.Ce = new Array(6).fill(0n), this.Be = new Array(6).fill(0n), this.Qe = new Array(6).fill(0n), this.Oe = new Array(12).fill(0n);
  }
  static Me(e, n) {
    let r = new G();
    return r.parse(e, n), r;
  }
  parse(e, n) {
    n += e.length - 1, // digits is viewed as x.yyy below.
    this.exponent = 0, this.De = 0n, this.Ne = 0n;
    let r = this.Qe, i = this.qe(e, r);
    if (i == 0 && this.isEmpty(r) || (n += i) < G.Le) return;
    if (n > G.Ue) return void (this.exponent = Number(G.$e));
    let s = this.ke(n, r);
    this.je(n, s, r);
  }
  qe(e, n) {
    for (let s = 0; s < 6; s++) n[s] = 0n;
    let r = 0;
    for (; r < e.length && e[r] == 0; ) r += 1;
    if (r == e.length) return 0;
    let i = -r;
    if (e.length - r > G.Ke) {
      let s = e[G.Ke] >= 5, o = new Array(G.Ke).fill(0);
      for (let a = 0; a < G.Ke; a++) o[a] = e[a + r];
      s && // Round-up: add carry
      (i += this.ze(o)), e = o, r = 0;
    }
    for (let s = e.length - 1; s >= r; s--)
      n[0] |= BigInt(e[s]) << 32n, this.We(n);
    return i;
  }
  // Divides the unpacked value stored in the given buffer by 10
  // @param buffer contains the unpacked value to divide (32 least significant bits are used)
  We(e) {
    let n = e.length;
    for (let r = 0; r < n; r++) {
      let i = e[r] % 10n;
      e[r] = e[r] / 10n, r + 1 < n && (e[r + 1] += i << 32n);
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
    let r = n[0] << 31n | n[1] >> 1n, i = Number(r) / G.Ge;
    return Math.floor(Number(e) * G.Je + this.log2(i));
  }
  // Calculates log<sub>2</sub> of the given x
  // @param x argument that can't be 0
  // @return the value of log<sub>2</sub>(x)
  log2(e) {
    return G.He * Math.log(e);
  }
  je(e, n, r) {
    let i = this.Se;
    this.Ye(-n, i);
    let s = this.Oe;
    this.Xe(r, i, s), // product in buff_12x32
    this.Ze(s), // "Quasidecimals" are numbers divided by 10
    // The powerOf2[0] is stored as an unsigned value
    BigInt(i[0]) != BigInt(-e) && // For some combinations of exp2 and exp10, additional multiplication needed
    // (see mant2_from_M_E_e.xls)
    this.Ze(s), // compensate possible inaccuracy of logarithms used to compute exp2
    n += this.et(s), // add bias
    // For subnormal values, exp2 <= 0. We just return 0 for them, as they are
    // far from any range we are interested in.
    (n += G.tt) <= 0 || (n += this.rt(s), // round up, may require exponent correction
    BigInt(n) >= G.$e ? this.exponent = Number(G.$e) : (this.exponent = Number(n), this.De = (s[0] << 32n) + s[1] & 0xffffffffffffffffn, this.Ne = (s[2] << 32n) + s[3] & 0xffffffffffffffffn));
  }
  // Calculates the required power and returns the result in the quasidecimal format (an array of
  // longs, where result[0] is the decimal exponent of the resulting value, and result[1] --
  // result[3] contain 192 bits of the mantissa divided by ten (so that 8 looks like
  // <pre>{@code {1, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCCL, 0xCCCC_.._CCCDL}}}</pre>
  // uses arrays <b><i>buffer4x64B</b>, buffer6x32A, buffer6x32B, buffer12x32</i></b>,
  // @param exp the power to raise 2 to
  // @param power (result) the value of {@code2^exp}
  Ye(e, n) {
    if (e == 0) return void this.nt(G.it[0], n);
    let r = G.it;
    e < 0 && (e = -e, r = G.st);
    let i = G.ot, s = 32, o = !0;
    for (; e > 0; ) e >= i && // the current bit in the exponent is 1
    (o ? (
      // 4 longs, power[0] -- decimal (?) exponent, power[1..3] -- 192 bits of mantissa
      (this.nt(r[s], n), o = !1)
    ) : (
      // Multiply by the corresponding power of 2
      this.ut(n, r[s], n)
    ), e -= i), s -= 1, i *= 0.5;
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
    let i = this.ct(this.Oe);
    this.lt(this.Oe, r), // result[0] is a signed int64 value stored in an uint64
    r[0] = e[0] + n[0] + BigInt(i);
  }
  // Multiplies mantissas of two packed quasidecimal values (each is an array of 4 longs, exponent +
  // 3 x 64 bits of mantissa) Returns the product as unpacked buffer of 12 x 32 (12 x 32 bits of
  // product)
  // uses arrays <b><i>buffer6x32A, buffer6x32B</b></i>
  // @param factor1 an array of longs containing factor 1 as packed quasidecimal
  // @param factor2 an array of longs containing factor 2 as packed quasidecimal
  // @param result an array of 12 longs filled with the product of mantissas
  _t(e, n, r) {
    for (let i = 0; i < r.length; i++) r[i] = 0n;
    this.ft(e, this.Ce), this.ft(n, this.Be);
    for (let i = 5; i >= 0; i--)
      for (let s = 5; s >= 0; s--) {
        let o = this.Ce[i] * this.Be[s];
        r[s + i + 1] = r[s + i + 1] + (o & G.ht) & 0xffffffffffffffffn, r[s + i] = r[s + i] + (o >> 32n) & 0xffffffffffffffffn;
      }
    for (let i = 11; i >= 1; i--) r[i - 1] = r[i - 1] + (r[i] >> 32n) & 0xffffffffffffffffn, r[i] &= G.ht;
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
    let i = this.Be;
    this.ft(n, i);
    let s = e.length;
    for (let o = s - 1; o >= 0; o--)
      for (let a = s - 1; a >= 0; a--) {
        let l = e[o] * i[a];
        r[a + o + 1] = r[a + o + 1] + (l & G.ht) & 0xffffffffffffffffn, r[a + o] = r[a + o] + (l >> 32n) & 0xffffffffffffffffn;
      }
    for (let o = 11; o >= 1; o--) r[o - 1] = r[o - 1] + (r[o] >> 32n) & 0xffffffffffffffffn, r[o] &= G.ht;
  }
  // Multiplies the unpacked value stored in the given buffer by 10
  // @param buffer contains the unpacked value to multiply (32 least significant bits are used)
  Ze(e) {
    let n = e.length - 1;
    e[0] &= G.ht, e[n] *= 10n;
    for (let r = n - 1; r >= 0; r--) e[r] = 10n * e[r] + (e[r + 1] >> 32n) & 0xffffffffffffffffn, e[r + 1] &= G.ht;
  }
  // Makes sure that the (unpacked) mantissa is normalized,
  // i.e. buff[0] contains 1 in bit 32 (the implied integer part) and higher 32 of mantissa in bits 31..0,
  // and buff[1]..buff[4] contain other 96 bits of mantissa in their lower halves:
  // <pre>0x0000_0001_XXXX_XXXXL, 0x0000_0000_XXXX_XXXXL...</pre>
  // If necessary, divides the mantissa by appropriate power of 2 to make it normal.
  // @param mantissa a buffer containing unpacked mantissa
  // @return if the mantissa was not normal initially, a correction that should be added to the result's exponent, or 0 otherwise
  et(e) {
    let n = 31 - G.Et(e[0]);
    return n != 0 && this.Vt(e, n), n;
  }
  // Rounds up the contents of the unpacked buffer to 128 bits by adding unity one bit lower than
  // the lowest of these 128 bits. If carry propagates up to bit 33 of buff[0], shifts the buffer
  // rightwards to keep it normalized.
  // @param mantissa the buffer to get rounded
  // @return 1 if the buffer was shifted, 0 otherwise
  rt(e) {
    return this.Tt(e, 5, 100n), // to compensate possible inaccuracy
    this.Tt(e, 4, 0x80000000n), (e[0] & G.It << 1n) != 0n ? (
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
    n[0] = e[1] >> 32n, n[1] = e[1] & G.ht, n[2] = e[2] >> 32n, n[3] = e[2] & G.ht, n[4] = e[3] >> 32n, n[5] = e[3] & G.ht;
  }
  // Divides the contents of the buffer by 2^exp2<br>
  // (shifts the buffer rightwards by exp2 if the exp2 is positive, and leftwards if it's negative),
  // keeping it unpacked (only lower 32 bits of each element are used, except the buff[0] whose
  // higher half is intended to contain integer part)
  // @param buffer the buffer to divide
  // @param exp2 the exponent of the power of two to divide by, expected to be
  Vt(e, n) {
    let r = e.length - 1, i = BigInt(32 - Math.abs(n));
    if (n > 0) {
      let s = BigInt(n);
      for (let o = r + 1 - 1; o >= 1; o--) e[o] = e[o] >> s | e[o - 1] << i & G.ht;
      e[0] = e[0] >> s;
    } else if (n < 0) {
      let s = BigInt(-n);
      e[0] = 0xffffffffffffffffn & (e[0] << s | e[1] >> i);
      for (let o = 1; o < r; o++) e[o] = 0xffffffffffffffffn & (e[o] << s & G.ht | e[o + 1] >> i);
      e[r] = e[r] << s & G.ht;
    }
  }
  // Adds the summand to the idx'th word of the unpacked value stored in the buffer
  // and propagates carry as necessary
  // @param buff the buffer to add the summand to
  // @param idx  the index of the element to which the summand is to be added
  // @param summand the summand to add to the idx'th element of the buffer
  Tt(e, n, r) {
    let i = n;
    e[i] = e[i] + r & 0xffffffffffffffffn;
    for (let s = i + 1 - 1; s >= 1 && (e[s] & G.It) != 0n; s--) e[s] &= G.ht, e[s - 1] += 1n;
  }
  static Et(e) {
    let n = Number(e >> 32n);
    return n == 0 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e))) : Math.clz32(n);
  }
}
G.Ke = 59, // Max value of the decimal exponent, corresponds to EXPONENT_OF_MAX_VALUE
G.Ue = 646456993, // Min value of the decimal exponent, corresponds to EXPONENT_OF_MIN_NORMAL
G.Le = -646457032, // (2^63) / 10 =~ 9.223372e17
G.Ge = 922337203685477600, // Just for convenience: 0x8000_0000_0000_0000L
G.At = 0x8000000000000000n, // Just for convenience: 0x8000_0000L, 2^31
G.ot = 2147483648, // Just for convenience: 0x0000_0000_FFFF_FFFFL
G.ht = 0x00000000ffffffffn, // Just for convenience: 0xFFFF_FFFF_0000_0000L;
G.It = 0xffffffff00000000n, // Approximate value of log<sub>2</sub>(10)
G.Je = Math.log(10) / Math.log(2), // Approximate value of log<sub>2</sub>(e)
G.He = 1 / Math.log(2), // The value of the exponent (biased) corresponding to {@code 1.0 == 2^0}; equals to 2_147_483_647
// ({@code 0x7FFF_FFFF}).
G.tt = 2147483647, // The value of the exponent (biased), corresponding to {@code Infinity}, {@code _Infinty}, and
// {@code NaN}
G.$e = 0xffffffffn, // An array of positive powers of two, each value consists of 4 longs: decimal exponent and 3 x 64
// bits of mantissa, divided by ten Used to find an arbitrary power of 2 (by powerOfTwo(long exp))
G.it = [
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
G.st = [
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
class J {
  constructor(e, n, r, i) {
    this.negative = e, this.Rt = n, this.De = r, this.Ne = i;
  }
  /** Return the (unbiased) exponent of this {@link Quadruple}. */
  exponent() {
    return this.Rt - G.tt;
  }
  /** Return true if this {@link Quadruple} is -0 or +0 */
  Pt() {
    return this.Rt === 0 && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is -infinity or +infinity */
  yt() {
    return this.Rt === Me(J, Oe, "f", Gn) && this.De === 0n && this.Ne === 0n;
  }
  /** Return true if this {@link Quadruple} is a NaN. */
  isNaN() {
    return this.Rt === Me(J, Oe, "f", Gn) && !(this.De === 0n && this.Ne === 0n);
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
    return (this.negative ? "+" : "-") + Me(J, Oe, "m", go).call(J, this.De) + Me(J, Oe, "m", go).call(J, this.Ne) + "*2^" + this.exponent();
  }
  static fromNumber(e) {
    if (isNaN(e)) return J.NaN;
    if (!isFinite(e)) return e < 0 ? J.bt : J.wt;
    if (e === 0)
      return Math.sign(1 / e) > 0 ? J.gt : J.Ft;
    const n = new DataView(new ArrayBuffer(8));
    n.setFloat64(0, e);
    const r = n.getBigUint64(0);
    let i = BigInt.asUintN(64, r << 12n), s = 2047 & Number(r >> 52n);
    if (s === 0) {
      const o = G.Et(i);
      i = o < 63 ? i << BigInt(o + 1) : 0n, s = -o;
    }
    return new J(e < 0, Me(J, Oe, "m", pr).call(J, s - 1023), i, 0n);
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
    if (e === "NaN") return J.NaN;
    if (e === "-Infinity") return J.bt;
    if (e === "Infinity" || e === "+Infinity") return J.wt;
    const n = new Array(e.length).fill(0);
    let r = 0, i = 0, s = 0, o = !1;
    for (e[r] === "-" ? (o = !0, r++) : e[r] === "+" && r++; Me(J, Oe, "m", mi).call(J, e, r); ) n[i++] = Me(J, Oe, "m", yi).call(J, e, r++);
    if (e[r] === ".") {
      const l = ++r;
      for (; Me(J, Oe, "m", mi).call(J, e, r); ) n[i++] = Me(J, Oe, "m", yi).call(J, e, r++);
      s = l - r;
    }
    if (e[r] === "e" || e[r] === "E") {
      let l = 0;
      r++;
      let c = 1;
      e[r] === "-" ? (c = -1, r++) : e[r] === "+" && r++;
      const u = r;
      for (; Me(J, Oe, "m", mi).call(J, e, r); ) if (l = 10 * l + Me(J, Oe, "m", yi).call(J, e, r++), r - u > 9) throw new Error("Exponent too large " + e);
      if (r === u) throw new Error("Invalid number " + e);
      s += l * c;
    }
    if (i === 0 || r !== e.length) throw new Error("Invalid number " + e);
    const a = G.Me(n.slice(0, i), s);
    return new J(o, a.exponent, a.De, a.Ne);
  }
}
Oe = J, go = function(e) {
  return e.toString(16).padStart(16, "0");
}, mi = function(e, n) {
  const r = e.codePointAt(n);
  return r !== void 0 && r >= 48 && r <= 57;
}, yi = function(e, n) {
  return e.codePointAt(n) - 48;
}, pr = function(e) {
  return e + G.tt;
}, Gn = {
  value: Number(G.$e)
}, J.gt = new J(!1, 0, 0n, 0n), J.Ft = new J(!0, 0, 0n, 0n), J.NaN = new J(!1, Me(J, Oe, "f", Gn), 1n << 63n, 0n), J.bt = new J(!0, Me(J, Oe, "f", Gn), 0n, 0n), J.wt = new J(!1, Me(J, Oe, "f", Gn), 0n, 0n), new J(!0, Me(J, Oe, "m", pr).call(J, 63), 0n, 0n), new J(!1, Me(J, Oe, "m", pr).call(J, 0), 0n, 0n), new J(!0, Me(J, Oe, "m", pr).call(J, 0), 0n, 0n);
const Wm = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function Lr(t) {
  if (et(!!t, 39018), typeof t == "string") {
    let e = 0;
    const n = Wm.exec(t);
    if (et(!!n, 46558, {
      timestamp: t
    }), n[1]) {
      let i = n[1];
      i = (i + "000000000").substr(0, 9), e = Number(i);
    }
    const r = new Date(t);
    return {
      seconds: Math.floor(r.getTime() / 1e3),
      nanos: e
    };
  }
  return {
    seconds: Xe(t.seconds),
    nanos: Xe(t.nanos)
  };
}
function Xe(t) {
  return typeof t == "number" ? t : typeof t == "string" ? Number(t) : 0;
}
function _i(t) {
  return typeof t == "string" ? ut.fromBase64String(t) : ut.fromUint8Array(t);
}
function tt(t, e) {
  const n = {
    typeString: t
  };
  return e && (n.value = e), n;
}
function Xr(t, e) {
  if (!zu(t)) throw new K(C.INVALID_ARGUMENT, "JSON must be an object");
  let n;
  for (const r in e) if (e[r]) {
    const i = e[r].typeString, s = "value" in e[r] ? {
      value: e[r].value
    } : void 0, o = e[r].optional;
    if (!(r in t)) {
      if (o) continue;
      n = `JSON missing required field: '${r}'`;
      break;
    }
    const a = t[r];
    if (i && typeof a !== i) {
      n = `JSON field '${r}' must be a ${i}.`;
      break;
    }
    if (s !== void 0 && a !== s.value) {
      n = `Expected '${r}' field to equal '${s.value}'`;
      break;
    }
  }
  if (n) throw new K(C.INVALID_ARGUMENT, n);
  return !0;
}
const Cl = -62135596800, Ol = 1e6;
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
    const n = Math.floor(e / 1e3), r = Math.floor((e - 1e3 * n) * Ol);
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
    if (!e || typeof e.vt != "bigint") throw new K(C.INVALID_ARGUMENT, "Invalid Temporal.Instant object provided.");
    return me._fromEpochNanoseconds(e.vt);
  }
  static _fromEpochNanoseconds(e) {
    let n, r;
    if (e >= 0n) n = Number(e / 1000000000n), r = Number(e % 1000000000n);
    else {
      const i = e % 1000000000n;
      i === 0n ? (n = Number(e / 1000000000n), r = 0) : (n = Number(e / 1000000000n - 1n), r = Number(i + 1000000000n));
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
    if (this.seconds = e, this.nanoseconds = n, n < 0) throw new K(C.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (n >= 1e9) throw new K(C.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + n);
    if (e < Cl) throw new K(C.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
    if (e >= 253402300800) throw new K(C.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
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
    return 1e3 * this.seconds + this.nanoseconds / Ol;
  }
  /**
   * Converts a `Timestamp` to a `Temporal.Instant` object.
   *
   * @returns `Temporal.Instant` object representing the same point in time as
   *     this `Timestamp`.
   */
  toInstant() {
    if (typeof Temporal > "u" || !Temporal.Instant) throw new K(C.FAILED_PRECONDITION, "The Temporal object is not available in the current environment.");
    const e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
    return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e);
  }
  _compareTo(e) {
    return this.seconds === e.seconds ? Mt(this.nanoseconds, e.nanoseconds) : Mt(this.seconds, e.seconds);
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
    if (Xr(e, me._jsonSchema)) return new me(e.seconds, e.nanoseconds);
  }
  /**
   * Converts this object to a primitive string, which allows `Timestamp` objects
   * to be compared using the `>`, `<=`, `>=` and `>` operators.
   */
  valueOf() {
    const e = this.seconds - Cl;
    return String(e).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0");
  }
}
me._jsonSchemaVersion = "firestore/timestamp/1.0", me._jsonSchema = {
  type: tt("string", me._jsonSchemaVersion),
  seconds: tt("number"),
  nanoseconds: tt("number")
};
function Jm(t) {
  return (t?.mapValue?.fields || {}).__type__?.stringValue === "server_timestamp";
}
function Bu(t) {
  const e = t.mapValue.fields.__previous_value__;
  return Jm(e) ? Bu(e) : e;
}
function mo(t) {
  const e = Lr(t.mapValue.fields.__local_write_time__.timestampValue);
  return new me(e.seconds, e.nanos);
}
const Wu = "__type__", Ju = "__vector__", Gu = "value", Gm = "server_timestamp", Ku = "__min__", Qo = "__max__", gn = "__regex__", Li = "pattern", Fi = "options", Fr = "__oid__", Yr = "__int__", er = "__decimal128__", Rn = "__request_timestamp__", ji = "seconds", zi = "increment", ds = "__binary__";
var de, st;
(st = de || (de = {})).xt = "regexValue", st.Dt = "bsonObjectIdValue", st.Nt = "int32Value", st.St = "decimal128Value", st.Ct = "bsonTimestampValue", st.Bt = "bsonBinaryValue", st.Qt = "minKeyValue", st.Ot = "maxKeyValue", st.Mt = "maxValue", st.qt = "vectorValue", st.Lt = "serverTimestampValue", st.Ut = "regularMapValue";
const Dl = {
  [Ju]: de.qt,
  [Qo]: de.Mt,
  [Gm]: de.Lt
}, qu = {
  [gn]: de.xt,
  [Fr]: de.Dt,
  [Yr]: de.Nt,
  [er]: de.St,
  [Rn]: de.Ct,
  [ds]: de.Bt,
  [Ku]: de.Qt,
  [Qo]: de.Ot
};
function yo(t) {
  if ("nullValue" in t) return 0;
  if ("booleanValue" in t) return 2;
  if ("integerValue" in t || "doubleValue" in t) return 3;
  if ("timestampValue" in t) return 4;
  if ("stringValue" in t) return 7;
  if ("bytesValue" in t) return 8;
  if ("referenceValue" in t) return 9;
  if ("geoPointValue" in t) return 11;
  if ("arrayValue" in t) return 13;
  if (!("mapValue" in t)) return be(28295, {
    value: t
  });
  switch ((function(r) {
    if (!r.mapValue?.fields) return de.Ut;
    const i = r.mapValue.fields, s = i[Wu]?.stringValue;
    if (s && Dl[s]) return Dl[s];
    if (_r(i) === 1) {
      const o = Object.keys(i);
      return qu[o[0]] ?? de.Ut;
    }
    return de.Ut;
  })(t)) {
    case de.Lt:
      return 6;
    case de.Mt:
      return 9007199254740991;
    case de.qt:
      return 14;
    case de.xt:
      return 12;
    case de.Dt:
      return 10;
    case de.Nt:
    case de.St:
      return 3;
    case de.Ct:
      return 5;
    case de.Bt:
      return 8;
    case de.Qt:
      return 1;
    case de.Ot:
      return 16;
    default:
      return 15;
  }
}
function bo(t, e, n) {
  if (t === e) return !0;
  const r = yo(t);
  if (r !== yo(e)) return !1;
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
      return mo(t).isEqual(mo(e));
    case 4:
      return (function(s, o) {
        if (typeof s.timestampValue == "string" && typeof o.timestampValue == "string" && s.timestampValue.length === o.timestampValue.length)
          return s.timestampValue === o.timestampValue;
        const a = Lr(s.timestampValue), l = Lr(o.timestampValue);
        return a.seconds === l.seconds && a.nanos === l.nanos;
      })(t, e);
    case 7:
      return t.stringValue === e.stringValue;
    case 8:
      return (function(s, o) {
        return Xm(s, o) === 0;
      })(t, e);
    case 9:
      return t.referenceValue === e.referenceValue;
    case 11:
      return (function(s, o) {
        return Xe(s.geoPointValue.latitude) === Xe(o.geoPointValue.latitude) && Xe(s.geoPointValue.longitude) === Xe(o.geoPointValue.longitude);
      })(t, e);
    case 3:
      return (function(s, o, a) {
        if (tr(s) && tr(o)) return Xu(s, o) === 0;
        if ("integerValue" in s && "integerValue" in o || Hi(s) && Hi(o)) return jr(s) === jr(o);
        let l, c;
        return !("doubleValue" in s) || !("doubleValue" in o) ? !1 : (l = Xe(s.doubleValue), c = Xe(o.doubleValue), l === c ? Vi(l) === Vi(c) : !!(a === void 0 || a.kt) && isNaN(l) && isNaN(c));
      })(t, e, n);
    case 13:
      return ju(t.arrayValue.values || [], e.arrayValue.values || [], (i, s) => bo(i, s, n));
    case 14:
    case 15:
      return (function(s, o, a) {
        const l = s.mapValue.fields || {}, c = o.mapValue.fields || {};
        if (_r(l) !== _r(c)) return !1;
        for (const u in l) if (l.hasOwnProperty(u) && (c[u] === void 0 || !bo(l[u], c[u], a))) return !1;
        return !0;
      })(t, e, n);
    case 5:
      return qm(t, e) === 0;
    case 12:
      return Ym(t, e) === 0;
    case 10:
      return Zm(t, e) === 0;
    default:
      return be(52216, {
        left: t
      });
  }
}
function jr(t) {
  let e;
  return e = Hi(t) ? t.mapValue.fields[Yr].integerValue : t.integerValue || t.doubleValue, Xe(e);
}
function Km(t) {
  return t.mapValue.fields[er].stringValue;
}
function Ml(t, e) {
  if (tr(t) || tr(e)) return Xu(t, e);
  const n = jr(t), r = jr(e);
  return isNaN(n) ? isNaN(r) ? 0 : -1 : isNaN(r) ? 1 : Mt(n, r);
}
function Xu(t, e) {
  const n = Ul(t), r = Ul(e);
  return n.Pt() && r.Pt() ? 0 : (
    // NaN sorts equal to itself and before any other number.
    n.isNaN() ? r.isNaN() ? 0 : -1 : r.isNaN() ? 1 : n.compareTo(r)
  );
}
function Ul(t) {
  return tr(t) ? J.fromString(Km(t)) : J.fromNumber(jr(t));
}
function qm(t, e) {
  const n = t.mapValue.fields?.[Rn].mapValue?.fields?.[ji], r = e.mapValue.fields?.[Rn].mapValue?.fields?.[ji], i = t.mapValue.fields?.[Rn].mapValue?.fields?.[zi], s = e.mapValue.fields?.[Rn].mapValue?.fields?.[zi], o = Ml(n, r);
  return o !== 0 ? o : Ml(i, s);
}
function Vl(t) {
  if ("bytesValue" in t) return {
    subtype: 0,
    bytes: _i(t.bytesValue)
  };
  const e = t.mapValue?.fields, n = e?.[ds], r = n?.bytesValue;
  if (!r) throw new Error("Received incorrect value for BsonBinaryData");
  const i = _i(r).toUint8Array();
  if (i.length === 0) throw new Error("Received empty bytesValue for BsonBinaryData");
  const s = i[0], o = i.slice(1);
  return {
    subtype: s,
    bytes: ut.fromUint8Array(o)
  };
}
function Xm(t, e) {
  const n = Vl(t), r = Vl(e);
  return n.subtype !== r.subtype ? n.subtype < r.subtype ? -1 : 1 : n.bytes.compareTo(r.bytes);
}
function Ym(t, e) {
  const n = t.mapValue.fields, r = n?.[gn]?.mapValue?.fields?.[Li]?.stringValue ?? "", i = n?.[gn]?.mapValue?.fields?.[Fi]?.stringValue ?? "", s = e.mapValue.fields, o = s?.[gn]?.mapValue?.fields?.[Li]?.stringValue ?? "", a = s?.[gn]?.mapValue?.fields?.[Fi]?.stringValue ?? "", l = Xo(r, o);
  return l !== 0 ? l : Mt(i, a);
}
function Zm(t, e) {
  return Xo(t.mapValue.fields?.[Fr]?.stringValue ?? "", e.mapValue.fields?.[Fr]?.stringValue ?? "");
}
function tr(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return _r(e) === 1 && e[er] && !!e[er].stringValue;
}
function Hi(t) {
  if (!t.mapValue?.fields) return !1;
  const e = t.mapValue.fields;
  return _r(e) === 1 && e[Yr]?.integerValue !== void 0;
}
function js(t) {
  return !!t && "mapValue" in t;
}
function Sr(t) {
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
    return qr(t.mapValue.fields, (n, r) => e.mapValue.fields[n] = Sr(r)), e;
  }
  if (t.arrayValue) {
    const e = {
      arrayValue: {
        values: []
      }
    };
    for (let n = 0; n < (t.arrayValue.values || []).length; ++n) e.arrayValue.values[n] = Sr(t.arrayValue.values[n]);
    return e;
  }
  return {
    ...t
  };
}
new Set(Object.values(qu));
class Pe {
  static fromTimestamp(e) {
    return new Pe(e);
  }
  static min() {
    return new Pe(new me(0, 0));
  }
  static max() {
    return new Pe(new me(253402300799, 999999999));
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
class Bi {
  constructor(e, n) {
    this.comparator = e, this.root = n || Ue.EMPTY;
  }
  // Returns a copy of the map, with the specified key/value added or replaced.
  insert(e, n) {
    return new Bi(this.comparator, this.root.insert(e, n, this.comparator).copy(null, null, Ue.BLACK, null, null));
  }
  // Returns a copy of the map, with the specified key removed.
  remove(e) {
    return new Bi(this.comparator, this.root.remove(e, this.comparator).copy(null, null, Ue.BLACK, null, null));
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
      const i = this.comparator(e, r.key);
      if (i === 0) return n + r.left.size;
      i < 0 ? r = r.left : (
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
    return new ai(this.root, null, this.comparator, !1);
  }
  getIteratorFrom(e) {
    return new ai(this.root, e, this.comparator, !1);
  }
  getReverseIterator() {
    return new ai(this.root, null, this.comparator, !0);
  }
  getReverseIteratorFrom(e) {
    return new ai(this.root, e, this.comparator, !0);
  }
}
class ai {
  constructor(e, n, r, i) {
    this.isReverse = i, this.nodeStack = [];
    let s = 1;
    for (; !e.isEmpty(); ) if (s = n ? r(e.key, n) : 1, // flip the comparison if we're going in reverse
    n && i && (s *= -1), s < 0)
      e = this.isReverse ? e.left : e.right;
    else {
      if (s === 0) {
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
class Ue {
  constructor(e, n, r, i, s) {
    this.key = e, this.value = n, this.color = r ?? Ue.RED, this.left = i ?? Ue.EMPTY, this.right = s ?? Ue.EMPTY, this.size = this.left.size + 1 + this.right.size;
  }
  // Returns a copy of the current node, optionally replacing pieces of it.
  copy(e, n, r, i, s) {
    return new Ue(e ?? this.key, n ?? this.value, r ?? this.color, i ?? this.left, s ?? this.right);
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
    let i = this;
    const s = r(e, i.key);
    return i = s < 0 ? i.copy(null, null, null, i.left.insert(e, n, r), null) : s === 0 ? i.copy(null, n, null, null, null) : i.copy(null, null, null, null, i.right.insert(e, n, r)), i.fixUp();
  }
  removeMin() {
    if (this.left.isEmpty()) return Ue.EMPTY;
    let e = this;
    return e.left.isRed() || e.left.left.isRed() || (e = e.moveRedLeft()), e = e.copy(null, null, null, e.left.removeMin(), null), e.fixUp();
  }
  // Returns new tree, with the specified item removed.
  remove(e, n) {
    let r, i = this;
    if (n(e, i.key) < 0) i.left.isEmpty() || i.left.isRed() || i.left.left.isRed() || (i = i.moveRedLeft()), i = i.copy(null, null, null, i.left.remove(e, n), null);
    else {
      if (i.left.isRed() && (i = i.rotateRight()), i.right.isEmpty() || i.right.isRed() || i.right.left.isRed() || (i = i.moveRedRight()), n(e, i.key) === 0) {
        if (i.right.isEmpty()) return Ue.EMPTY;
        r = i.right.min(), i = i.copy(r.key, r.value, null, null, i.right.removeMin());
      }
      i = i.copy(null, null, null, null, i.right.remove(e, n));
    }
    return i.fixUp();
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
    const e = this.copy(null, null, Ue.RED, null, this.right.left);
    return this.right.copy(null, null, this.color, e, null);
  }
  rotateRight() {
    const e = this.copy(null, null, Ue.RED, this.left.right, null);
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
    if (this.isRed() && this.left.isRed()) throw be(43730, {
      key: this.key,
      value: this.value
    });
    if (this.right.isRed()) throw be(14113, {
      key: this.key,
      value: this.value
    });
    const e = this.left.check();
    if (e !== this.right.check()) throw be(27949);
    return e + (this.isRed() ? 0 : 1);
  }
}
Ue.EMPTY = null, Ue.RED = !0, Ue.BLACK = !1;
Ue.EMPTY = new // Represents an empty node (a leaf node in the Red-Black Tree).
class {
  constructor() {
    this.size = 0;
  }
  get key() {
    throw be(57766);
  }
  get value() {
    throw be(16141);
  }
  get color() {
    throw be(16727);
  }
  get left() {
    throw be(29726);
  }
  get right() {
    throw be(36894);
  }
  // Returns a copy of the current node.
  copy(e, n, r, i, s) {
    return this;
  }
  // Returns a copy of the tree, with the specified key/value added.
  insert(e, n, r) {
    return new Ue(e, n);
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
class Wi {
  constructor(e) {
    this.comparator = e, this.data = new Bi(this.comparator);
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
      const i = r.getNext();
      if (this.comparator(i.key, e[1]) >= 0) return;
      n(i.key);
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
    return new _l(this.data.getIterator());
  }
  getIteratorFrom(e) {
    return new _l(this.data.getIteratorFrom(e));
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
    if (!(e instanceof Wi) || this.size !== e.size) return !1;
    const n = this.data.getIterator(), r = e.data.getIterator();
    for (; n.hasNext(); ) {
      const i = n.getNext().key, s = r.getNext().key;
      if (this.comparator(i, s) !== 0) return !1;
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
    const n = new Wi(this.comparator);
    return n.data = e, n;
  }
}
class _l {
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
class Ln {
  constructor(e) {
    this.fields = e, // TODO(dimond): validation of FieldMask
    // Sort the field mask to support `FieldMask.isEqual()` and assert below.
    e.sort(Vr.comparator);
  }
  static empty() {
    return new Ln([]);
  }
  /**
   * Returns a new FieldMask object that is the result of adding all the given
   * fields paths to this field mask.
   */
  unionWith(e) {
    let n = new Wi(Vr.comparator);
    for (const r of this.fields) n = n.add(r);
    for (const r of e) n = n.add(r);
    return new Ln(n.toArray());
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
    return ju(this.fields, e.fields, (n, r) => n.isEqual(r));
  }
}
class ot {
  constructor(e) {
    this.value = e;
  }
  static empty() {
    return new ot({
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
      for (let r = 0; r < e.length - 1; ++r) if (n = (n.mapValue.fields || {})[e.get(r)], !js(n)) return null;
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
    this.getFieldsMap(e.popLast())[e.lastSegment()] = Sr(n);
  }
  /**
   * Sets the provided fields to the provided values.
   *
   * @param data - A map of fields to values (or null for deletes).
   */
  setAll(e) {
    let n = Vr.emptyPath(), r = {}, i = [];
    e.forEach((o, a) => {
      if (!n.isImmediateParentOf(a)) {
        const l = this.getFieldsMap(n);
        this.applyChanges(l, r, i), r = {}, i = [], n = a.popLast();
      }
      o ? r[a.lastSegment()] = Sr(o) : i.push(a.lastSegment());
    });
    const s = this.getFieldsMap(n);
    this.applyChanges(s, r, i);
  }
  /**
   * Removes the field at the specified path. If there is no field at the
   * specified path, nothing is changed.
   *
   * @param path - The field path to remove.
   */
  delete(e) {
    const n = this.field(e.popLast());
    js(n) && n.mapValue.fields && delete n.mapValue.fields[e.lastSegment()];
  }
  isEqual(e) {
    return bo(this.value, e.value);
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
      let i = n.mapValue.fields[e.get(r)];
      js(i) && i.mapValue.fields || (i = {
        mapValue: {
          fields: {}
        }
      }, n.mapValue.fields[e.get(r)] = i), n = i;
    }
    return n.mapValue.fields;
  }
  /**
   * Modifies `fieldsMap` by adding, replacing or deleting the specified
   * entries.
   */
  applyChanges(e, n, r) {
    qr(n, (i, s) => e[i] = s);
    for (const i of r) delete e[i];
  }
  clone() {
    return new ot(Sr(this.value));
  }
}
class Bt {
  constructor(e, n, r, i, s, o, a) {
    this.key = e, this.documentType = n, this.version = r, this.readTime = i, this.createTime = s, this.data = o, this.documentState = a;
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
      Pe.min(),
      /* readTime */
      Pe.min(),
      /* createTime */
      Pe.min(),
      ot.empty(),
      0
      /* DocumentState.SYNCED */
    );
  }
  /**
   * Creates a new document that is known to exist with the given data at the
   * given version.
   */
  static newFoundDocument(e, n, r, i) {
    return new Bt(
      e,
      1,
      /* version */
      n,
      /* readTime */
      Pe.min(),
      /* createTime */
      r,
      i,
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
      Pe.min(),
      /* createTime */
      Pe.min(),
      ot.empty(),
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
      Pe.min(),
      /* createTime */
      Pe.min(),
      ot.empty(),
      2
      /* DocumentState.HAS_COMMITTED_MUTATIONS */
    );
  }
  /**
   * Changes the document type to indicate that it exists and that its version
   * and data are known.
   */
  convertToFoundDocument(e, n) {
    return !this.createTime.isEqual(Pe.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = n, this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it doesn't exist at the given
   * version.
   */
  convertToNoDocument(e) {
    return this.version = e, this.documentType = 2, this.data = ot.empty(), this.documentState = 0, this;
  }
  /**
   * Changes the document type to indicate that it exists at a given version but
   * that its data is not known (e.g. a document that was updated without a known
   * base document).
   */
  convertToUnknownDocument(e) {
    return this.version = e, this.documentType = 3, this.data = ot.empty(), this.documentState = 2, this;
  }
  setHasCommittedMutations() {
    return this.documentState = 2, this;
  }
  setHasLocalMutations() {
    return this.documentState = 1, this.version = Pe.min(), this;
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
class Qm {
  /**
   * Initializes a Query with a path and optional additional query constraints.
   * Path must currently be empty if this is a collection group query.
   */
  constructor(e, n = null, r = [], i = [], s = null, o = "F", a = null, l = null) {
    this.path = e, this.collectionGroup = n, this.explicitOrderBy = r, this.filters = i, this.limit = s, this.limitType = o, this.startAt = a, this.endAt = l, this.Wt = null, // The corresponding `Target` of this `Query` instance, for use with
    // non-aggregate queries.
    this.Gt = null, // The corresponding `Target` of this `Query` instance, for use with
    // aggregate queries. Unlike targets for non-aggregate queries,
    // aggregate query targets do not contain normalized order-bys, they only
    // contain explicit order-bys.
    this.Jt = null, this.startAt, this.endAt;
  }
}
function Yu(t, e) {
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
    doubleValue: Vi(e) ? "-0" : e
  };
}
function bi(t) {
  return {
    integerValue: "" + t
  };
}
function $m(t, e, n) {
  return (function(i) {
    return typeof i == "number" && Number.isInteger(i) && !Vi(i) && i <= Number.MAX_SAFE_INTEGER && i >= Number.MIN_SAFE_INTEGER;
  })(e) ? bi(e) : Yu(t, e);
}
class ps {
  constructor() {
    this._ = void 0;
  }
}
class Zu extends ps {
}
class e0 extends ps {
  constructor(e) {
    super(), this.elements = e;
  }
}
class t0 extends ps {
  constructor(e) {
    super(), this.elements = e;
  }
}
class $o extends ps {
  constructor(e, n) {
    super(), this.serializer = e, this.Ht = n;
  }
}
class n0 extends $o {
}
class r0 extends $o {
}
class i0 extends $o {
}
class s0 {
  constructor(e, n) {
    this.field = e, this.transform = n;
  }
}
class Jt {
  constructor(e, n) {
    this.updateTime = e, this.exists = n;
  }
  /** Creates a new empty Precondition. */
  static none() {
    return new Jt();
  }
  /** Creates a new Precondition with an exists flag. */
  static exists(e) {
    return new Jt(void 0, e);
  }
  /** Creates a new Precondition based on a version a document exists at. */
  static updateTime(e) {
    return new Jt(e);
  }
  /** Returns whether this Precondition is empty. */
  get isNone() {
    return this.updateTime === void 0 && this.exists === void 0;
  }
  isEqual(e) {
    return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime);
  }
}
class gs {
}
class Qu extends gs {
  constructor(e, n, r, i = []) {
    super(), this.key = e, this.value = n, this.precondition = r, this.fieldTransforms = i, this.type = 0;
  }
  getFieldMask() {
    return null;
  }
}
class ea extends gs {
  constructor(e, n, r, i, s = []) {
    super(), this.key = e, this.data = n, this.fieldMask = r, this.precondition = i, this.fieldTransforms = s, this.type = 1;
  }
  getFieldMask() {
    return this.fieldMask;
  }
}
class $u extends gs {
  constructor(e, n) {
    super(), this.key = e, this.precondition = n, this.type = 2, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
class ef extends gs {
  constructor(e, n) {
    super(), this.key = e, this.precondition = n, this.type = 3, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
class o0 {
  constructor(e, n) {
    this.databaseId = e, this.useProto3Json = n;
  }
}
function vi(t, e) {
  return t.useProto3Json ? `${new Date(1e3 * e.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + e.nanoseconds).slice(-9)}Z` : {
    seconds: "" + e.seconds,
    nanos: e.nanoseconds
  };
}
function Ll(t, e) {
  return t.useProto3Json ? e.toBase64() : e.toUint8Array();
}
function a0(t, e) {
  return vi(t, e.toTimestamp());
}
function zs(t) {
  return et(!!t, 49232), Pe.fromTimestamp((function(n) {
    const r = Lr(n);
    return new me(r.seconds, r.nanos);
  })(t));
}
function tf(t, e) {
  return vo(t, e).canonicalString();
}
function vo(t, e) {
  const n = (function(i) {
    return new De(["projects", i.projectId, "databases", i.database]);
  })(t).child("documents");
  return e === void 0 ? n : n.child(e);
}
function Ji(t, e) {
  return tf(t.databaseId, e.path);
}
function Fl(t, e) {
  const n = (function(i) {
    const s = De.fromString(i);
    return et(nf(s), 10190, {
      key: s.toString()
    }), s;
  })(e);
  if (n.get(1) !== t.databaseId.projectId) throw new K(C.INVALID_ARGUMENT, "Tried to deserialize key from different project: " + n.get(1) + " vs " + t.databaseId.projectId);
  if (n.get(3) !== t.databaseId.database) throw new K(C.INVALID_ARGUMENT, "Tried to deserialize key from different database: " + n.get(3) + " vs " + t.databaseId.database);
  return new Qe((function(i) {
    return et(i.length > 4 && i.get(4) === "documents", 29091, {
      key: i.toString()
    }), i.popFirst(5);
  })(n));
}
function jl(t, e, n) {
  return {
    name: Ji(t, e),
    fields: n.value.mapValue.fields
  };
}
function l0(t, e) {
  return "found" in e ? (function(r, i) {
    et(!!i.found, 43571), i.found.name, i.found.updateTime;
    const s = Fl(r, i.found.name), o = zs(i.found.updateTime), a = i.found.createTime ? zs(i.found.createTime) : Pe.min(), l = new ot({
      mapValue: {
        fields: i.found.fields
      }
    });
    return Bt.newFoundDocument(s, o, a, l);
  })(t, e) : "missing" in e ? (function(r, i) {
    et(!!i.missing, 3894), et(!!i.readTime, 22933);
    const s = Fl(r, i.missing), o = zs(i.readTime);
    return Bt.newNoDocument(s, o);
  })(t, e) : be(7234, {
    result: e
  });
}
function c0(t, e) {
  let n;
  if (e instanceof Qu) n = {
    update: jl(t, e.key, e.value)
  };
  else if (e instanceof $u) n = {
    delete: Ji(t, e.key)
  };
  else if (e instanceof ea) n = {
    update: jl(t, e.key, e.data),
    updateMask: u0(e.fieldMask)
  };
  else {
    if (!(e instanceof ef)) return be(16599, {
      Yt: e.type
    });
    n = {
      verify: Ji(t, e.key)
    };
  }
  return e.fieldTransforms.length > 0 && (n.updateTransforms = e.fieldTransforms.map((r) => (function(s, o) {
    const a = o.transform;
    if (a instanceof Zu) return {
      fieldPath: o.field.canonicalString(),
      setToServerValue: "REQUEST_TIME"
    };
    if (a instanceof e0) return {
      fieldPath: o.field.canonicalString(),
      appendMissingElements: {
        values: a.elements
      }
    };
    if (a instanceof t0) return {
      fieldPath: o.field.canonicalString(),
      removeAllFromArray: {
        values: a.elements
      }
    };
    if (a instanceof n0) return {
      fieldPath: o.field.canonicalString(),
      increment: a.Ht
    };
    if (a instanceof r0) return {
      fieldPath: o.field.canonicalString(),
      minimum: a.Ht
    };
    if (a instanceof i0) return {
      fieldPath: o.field.canonicalString(),
      maximum: a.Ht
    };
    throw be(20930, {
      transform: o.transform
    });
  })(0, r))), e.precondition.isNone || (n.currentDocument = (function(i, s) {
    return s.updateTime !== void 0 ? {
      updateTime: a0(i, s.updateTime)
    } : s.exists !== void 0 ? {
      exists: s.exists
    } : be(27497);
  })(t, e.precondition)), n;
}
function u0(t) {
  const e = [];
  return t.fields.forEach((n) => e.push(n.canonicalString())), {
    fieldPaths: e
  };
}
function nf(t) {
  return t.length >= 4 && t.get(0) === "projects" && t.get(2) === "databases";
}
function rf(t) {
  return !!t && typeof t._toProto == "function" && t._protoValueType === "ProtoValue";
}
function ta(t) {
  return new o0(
    t,
    /* useProto3Json= */
    !0
  );
}
class f0 {
}
class h0 extends f0 {
  constructor(e, n, r, i) {
    super(), this.authCredentials = e, this.appCheckCredentials = n, this.connection = r, this.serializer = i, this.Zt = !1;
  }
  er() {
    if (this.Zt) throw new K(C.FAILED_PRECONDITION, "The client has already been terminated.");
  }
  /** Invokes the provided RPC with auth and AppCheck tokens. */
  be(e, n, r, i) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([s, o]) => this.connection.be(e, vo(n, r), i, s, o)).catch((s) => {
      throw s.name === "FirebaseError" ? (s.code === C.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), s) : new K(C.UNKNOWN, s.toString());
    });
  }
  /** Invokes the provided RPC with streamed results with auth and AppCheck tokens. */
  ve(e, n, r, i, s) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([o, a]) => this.connection.ve(e, vo(n, r), i, o, a, s)).catch((o) => {
      throw o.name === "FirebaseError" ? (o.code === C.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), o) : new K(C.UNKNOWN, o.toString());
    });
  }
  terminate() {
    this.Zt = !0, this.connection.terminate();
  }
}
async function d0(t, e) {
  const n = Lu(t), r = {
    writes: e.map((i) => c0(n.serializer, i))
  };
  await n.be("Commit", n.serializer.databaseId, De.emptyPath(), r);
}
async function sf(t, e) {
  const n = Lu(t), r = {
    documents: e.map((a) => Ji(n.serializer, a))
  }, i = await n.ve("BatchGetDocuments", n.serializer.databaseId, De.emptyPath(), r, e.length), s = /* @__PURE__ */ new Map();
  i.forEach((a) => {
    const l = l0(n.serializer, a);
    s.set(l.key.toString(), l);
  });
  const o = [];
  return e.forEach((a) => {
    const l = s.get(a.toString());
    et(!!l, 55234, {
      key: a
    }), o.push(l);
  }), o;
}
const of = "ComponentProvider", Nr = /* @__PURE__ */ new Map();
function af(t) {
  if (t._terminated) throw new K(C.FAILED_PRECONDITION, "The client has already been terminated.");
  if (!Nr.has(t)) {
    _n(of, "Initializing Datastore");
    const e = (function(s) {
      return new Hm(s);
    })((function(s, o, a, l, c) {
      return new km(s, o, a, c.host, c.ssl, c.experimentalForceLongPolling, c.experimentalAutoDetectLongPolling, Hu(c.experimentalLongPollingOptions), c.useFetchStreams, c.isUsingEmulator, l, c._customHeaders, c.grpcFlowControlWindow);
    })(t._databaseId, t.app.options.appId || "", t._persistenceKey, t.app.options.apiKey, t._freezeSettings())), n = ta(t._databaseId), r = (function(s, o, a, l) {
      return new h0(s, o, a, l);
    })(t._authCredentials, t._appCheckCredentials, e, n);
    Nr.set(t, r);
  }
  return Nr.get(t);
}
const p0 = 1048576, lf = "firestore.googleapis.com", zl = !0;
class Hl {
  constructor(e) {
    if (e.host === void 0) {
      if (e.ssl !== void 0) throw new K(C.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set");
      this.host = lf, this.ssl = zl;
    } else this.host = e.host, this.ssl = e.ssl ?? zl;
    if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = {
      ...e._customHeaders
    }), e.cacheSizeBytes === void 0) this.cacheSizeBytes = 41943040;
    else {
      if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < p0) throw new K(C.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
      this.cacheSizeBytes = e.cacheSizeBytes;
    }
    if ((function(r, i, s, o) {
      if (i === !0 && o === !0) throw new K(C.INVALID_ARGUMENT, `${r} and ${s} cannot be used together.`);
    })("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = !1 : e.experimentalAutoDetectLongPolling === void 0 ? this.experimentalAutoDetectLongPolling = !0 : (
      // For backwards compatibility, coerce the value to boolean even though
      // the TypeScript compiler has narrowed the type to boolean already.
      // noinspection PointlessBooleanExpressionJS
      this.experimentalAutoDetectLongPolling = !!e.experimentalAutoDetectLongPolling
    ), this.experimentalLongPollingOptions = Hu(e.experimentalLongPollingOptions ?? {}), (function(r) {
      if (r.timeoutSeconds !== void 0) {
        if (isNaN(r.timeoutSeconds)) throw new K(C.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);
        if (r.timeoutSeconds < 5) throw new K(C.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);
        if (r.timeoutSeconds > 30) throw new K(C.INVALID_ARGUMENT, `invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`);
      }
    })(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== void 0) {
      if (typeof e.grpcFlowControlWindow != "number" || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e.grpcFlowControlWindow)) throw new K(C.INVALID_ARGUMENT, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
      this.grpcFlowControlWindow = e.grpcFlowControlWindow;
    }
  }
  isEqual(e) {
    return this.host === e.host && this.ssl === e.ssl && this.credentials === e.credentials && this.cacheSizeBytes === e.cacheSizeBytes && this.experimentalForceLongPolling === e.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e.experimentalAutoDetectLongPolling && (function(r, i) {
      return r.timeoutSeconds === i.timeoutSeconds;
    })(this.experimentalLongPollingOptions, e.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e.ignoreUndefinedProperties && this.useFetchStreams === e.useFetchStreams && this.grpcFlowControlWindow === e.grpcFlowControlWindow && (function(r, i) {
      if (r === i) return !0;
      if (!r || !i) return !1;
      const s = Object.keys(r), o = Object.keys(i);
      if (s.length !== o.length) return !1;
      for (const a of s) if (r[a] !== i[a]) return !1;
      return !0;
    })(this._customHeaders, e._customHeaders);
  }
}
class ms {
  /** @hideconstructor */
  constructor(e, n, r, i) {
    this._authCredentials = e, this._appCheckCredentials = n, this._databaseId = r, this._app = i, /**
     * Whether it's a Firestore or Firestore Lite instance.
     */
    this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new Hl({}), this._settingsFrozen = !1, this._emulatorOptions = {}, // A task that is assigned when the terminate() is invoked and resolved when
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
    if (!this._app) throw new K(C.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return this._terminateTask !== "notTerminated";
  }
  _setSettings(e) {
    if (this._settingsFrozen) throw new K(C.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
    this._settings = new Hl(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = (function(r) {
      if (!r) return new Em();
      switch (r.type) {
        case "firstParty":
          return new Am(r.sessionIndex || "0", r.iamToken || null, r.authTokenFactory || null);
        case "provider":
          return r.client;
        default:
          throw new K(C.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type");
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
      const r = Nr.get(n);
      r && (_n(of, "Removing Datastore"), Nr.delete(n), r.terminate());
    })(this), Promise.resolve();
  }
}
function g0(t, e) {
  const n = typeof t == "object" ? t : am(), r = typeof t == "string" ? t : "(default)", i = Ru(n, "firestore/lite").getImmediate({
    identifier: r
  });
  if (!i._initialized) {
    const s = Wp("firestore");
    s && m0(i, ...s);
  }
  return i;
}
function m0(t, e, n, r = {}) {
  t = Zo(t, ms);
  const i = fs(e), s = t._getSettings(), o = {
    ...s,
    emulatorOptions: t._getEmulatorOptions()
  }, a = `${e}:${n}`;
  i && ag(`https://${a}`), s.host !== lf && s.host !== a && Vu("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");
  const l = {
    ...s,
    host: a,
    ssl: i,
    emulatorOptions: r
  };
  if (!Dr(l, o) && (t._setSettings(l), r.mockUserToken)) {
    let c, u;
    if (typeof r.mockUserToken == "string") c = r.mockUserToken, u = Ke.MOCK_USER;
    else {
      c = Kp(r.mockUserToken, t._app?.options.projectId);
      const m = r.mockUserToken.sub || r.mockUserToken.user_id;
      if (!m) throw new K(C.INVALID_ARGUMENT, "mockUserToken must contain 'sub' or 'user_id' field!");
      u = new Ke(m);
    }
    t._authCredentials = new Sm(new Fu(c, u));
  }
}
class na {
  // This is the lite version of the Query class in the main SDK.
  /** @hideconstructor protected */
  constructor(e, n, r) {
    this.converter = n, this._query = r, /** The type of this Firestore reference. */
    this.type = "query", this.firestore = e;
  }
  withConverter(e) {
    return new na(this.firestore, e, this._query);
  }
}
class _e {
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
    return new zr(this.firestore, this.converter, this._key.path.popLast());
  }
  withConverter(e) {
    return new _e(this.firestore, e, this._key);
  }
  /**
   * Returns a JSON-serializable representation of this `DocumentReference` instance.
   *
   * @returns a JSON representation of this object.
   */
  toJSON() {
    return {
      type: _e._jsonSchemaVersion,
      referencePath: this._key.toString()
    };
  }
  static fromJSON(e, n, r) {
    if (Xr(n, _e._jsonSchema)) return new _e(e, r || null, new Qe(De.fromString(n.referencePath)));
  }
}
_e._jsonSchemaVersion = "firestore/documentReference/1.0", _e._jsonSchema = {
  type: tt("string", _e._jsonSchemaVersion),
  referencePath: tt("string")
};
class zr extends na {
  /** @hideconstructor */
  constructor(e, n, r) {
    super(e, n, (function(s) {
      return new Qm(s);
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
    return e.isEmpty() ? null : new _e(
      this.firestore,
      /* converter= */
      null,
      new Qe(e)
    );
  }
  withConverter(e) {
    return new zr(this.firestore, e, this._path);
  }
}
function ra(t, e, ...n) {
  if (t = Ge(t), // We allow omission of 'pathString' but explicitly prohibit passing in both
  // 'undefined' and 'null'.
  arguments.length === 1 && (e = Om.newId()), Vm("doc", "path", e), t instanceof ms) {
    const r = De.fromString(e, ...n);
    return Pl(r), new _e(
      t,
      /* converter= */
      null,
      new Qe(r)
    );
  }
  {
    if (!(t instanceof _e || t instanceof zr)) throw new K(C.INVALID_ARGUMENT, "Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const r = t._path.child(De.fromString(e, ...n));
    return Pl(r), new _e(t.firestore, t instanceof zr ? t.converter : null, new Qe(r));
  }
}
class Ye {
  /** @hideconstructor */
  constructor(e, n = 0) {
    if (this.subtype = n, !Number.isInteger(n) || n < 0 || n > 255) throw new K(C.INVALID_ARGUMENT, "The subtype for Bytes must be a value in the inclusive [0, 255] range.");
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
      return new Ye(ut.fromBase64String(e), n);
    } catch (r) {
      throw new K(C.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + r);
    }
  }
  /**
   * Creates a new `Bytes` object from the given Uint8Array.
   *
   * @param array - The Uint8Array used to create the `Bytes` object.
   * @param subtype - Optional subtype value.
   */
  static fromUint8Array(e, n = 0) {
    return new Ye(ut.fromUint8Array(e), n);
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
      type: Ye._jsonSchemaVersion,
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
    if (Xr(e, Ye._jsonSchema)) {
      const n = e.subtype ?? 0;
      return Ye.fromBase64String(e.bytes, n);
    }
  }
}
Ye._jsonSchemaVersion = "firestore/bytes/1.0", Ye._jsonSchema = {
  type: tt("string", Ye._jsonSchemaVersion),
  bytes: tt("string"),
  subtype: {
    ...tt("number"),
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
    for (let n = 0; n < e.length; ++n) if (e[n].length === 0) throw new K(C.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty.");
    this._internalPath = new Vr(e);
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
class sa {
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
class oa {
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
class aa {
  constructor(e) {
    this.stringValue = e, this.value = J.fromString(e);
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
class ys {
  /**
   * @param _methodName - The public API endpoint that returns this class.
   * @hideconstructor
   */
  constructor(e) {
    this._methodName = e;
  }
}
class Pt {
  /**
   * Creates a new immutable `GeoPoint` object with the provided latitude and
   * longitude values.
   * @param latitude - The latitude as number between -90 and 90.
   * @param longitude - The longitude as number between -180 and 180.
   */
  constructor(e, n) {
    if (!isFinite(e) || e < -90 || e > 90) throw new K(C.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e);
    if (!isFinite(n) || n < -180 || n > 180) throw new K(C.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + n);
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
    return Mt(this._lat, e._lat) || Mt(this._long, e._long);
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
      type: Pt._jsonSchemaVersion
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
    if (Xr(e, Pt._jsonSchema)) return new Pt(e.latitude, e.longitude);
  }
}
Pt._jsonSchemaVersion = "firestore/geoPoint/1.0", Pt._jsonSchema = {
  type: tt("string", Pt._jsonSchemaVersion),
  latitude: tt("number"),
  longitude: tt("number")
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
class qt {
  constructor() {
    this.type = "MaxKey";
  }
  static instance() {
    return qt.MAX_KEY_VALUE_INSTANCE || (qt.MAX_KEY_VALUE_INSTANCE = new qt()), qt.MAX_KEY_VALUE_INSTANCE;
  }
}
qt.MAX_KEY_VALUE_INSTANCE = null;
class Xt {
  constructor() {
    this.type = "MinKey";
  }
  static instance() {
    return Xt.MIN_KEY_VALUE_INSTANCE || (Xt.MIN_KEY_VALUE_INSTANCE = new Xt()), Xt.MIN_KEY_VALUE_INSTANCE;
  }
}
Xt.MIN_KEY_VALUE_INSTANCE = null;
class ca {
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
class gt {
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
    return (function(r, i) {
      if (r.length !== i.length) return !1;
      for (let s = 0; s < r.length; ++s) if (r[s] !== i[s]) return !1;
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
      type: gt._jsonSchemaVersion,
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
    if (Xr(e, gt._jsonSchema)) {
      if (Array.isArray(e.vectorValues) && e.vectorValues.every((n) => typeof n == "number")) return new gt(e.vectorValues);
      throw new K(C.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array");
    }
  }
}
gt._jsonSchemaVersion = "firestore/vectorValue/1.0", gt._jsonSchema = {
  type: tt("string", gt._jsonSchemaVersion),
  vectorValues: tt("object")
};
const y0 = /^__.*__$/;
class b0 {
  constructor(e, n, r) {
    this.data = e, this.fieldMask = n, this.fieldTransforms = r;
  }
  toMutation(e, n) {
    return this.fieldMask !== null ? new ea(e, this.data, this.fieldMask, n, this.fieldTransforms) : new Qu(e, this.data, n, this.fieldTransforms);
  }
}
class cf {
  constructor(e, n, r) {
    this.data = e, this.fieldMask = n, this.fieldTransforms = r;
  }
  toMutation(e, n) {
    return new ea(e, this.data, this.fieldMask, n, this.fieldTransforms);
  }
}
function uf(t) {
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
      throw be(40011, {
        dataSource: t
      });
  }
}
class ua {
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
  constructor(e, n, r, i, s, o) {
    this.settings = e, this.databaseId = n, this.serializer = r, this.ignoreUndefinedProperties = i, // Minor hack: If fieldTransforms is undefined, we assume this is an
    // external call and we need to validate the entire path.
    s === void 0 && this.validatePath(), this.fieldTransforms = s || [], this.fieldMask = o || [];
  }
  get path() {
    return this.settings.path;
  }
  get dataSource() {
    return this.settings.dataSource;
  }
  /** Returns a new context with the specified settings overwritten. */
  contextWith(e) {
    return new ua({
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
    return Ki(e, this.settings.methodName, this.settings.hasConverter || !1, this.path, this.settings.targetDoc);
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
    if (uf(this.dataSource) && y0.test(e)) throw this.createError('Document fields cannot begin and end with "__"');
  }
}
class v0 {
  constructor(e, n, r) {
    this.databaseId = e, this.ignoreUndefinedProperties = n, this.serializer = r || ta(e);
  }
  /** Creates a new top-level parse context. */
  createContext(e, n, r, i = !1) {
    return new ua({
      dataSource: e,
      methodName: n,
      targetDoc: r,
      path: Vr.emptyPath(),
      arrayElement: !1,
      hasConverter: i
    }, this.databaseId, this.serializer, this.ignoreUndefinedProperties);
  }
}
function I0(t) {
  const e = t._freezeSettings(), n = ta(t._databaseId);
  return new v0(t._databaseId, !!e.ignoreUndefinedProperties, n);
}
function w0(t, e, n, r, i, s = {}) {
  const o = t.createContext(s.merge || s.mergeFields ? 2 : 0, e, n, i);
  ha("Data must be an object, but it was:", o, r);
  const a = ff(r, o);
  let l, c;
  if (s.merge) l = new Ln(o.fieldMask), c = o.fieldTransforms;
  else if (s.mergeFields) {
    const u = [];
    for (const m of s.mergeFields) {
      const w = Gi(e, m, n);
      if (!o.contains(w)) throw new K(C.INVALID_ARGUMENT, `Field '${w}' is specified in your field mask but missing from your input data.`);
      gf(u, w) || u.push(w);
    }
    l = new Ln(u), c = o.fieldTransforms.filter((m) => l.covers(m.field));
  } else l = null, c = o.fieldTransforms;
  return new b0(new ot(a), l, c);
}
class bs extends ys {
  _toFieldTransform(e) {
    if (e.dataSource !== 2) throw e.dataSource === 1 ? e.createError(`${this._methodName}() can only appear at the top level of your update data`) : e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);
    return e.fieldMask.push(e.path), null;
  }
  isEqual(e) {
    return e instanceof bs;
  }
}
class fa extends ys {
  _toFieldTransform(e) {
    return new s0(e.path, new Zu());
  }
  isEqual(e) {
    return e instanceof fa;
  }
}
function T0(t, e, n, r) {
  const i = t.createContext(1, e, n);
  ha("Data must be an object, but it was:", i, r);
  const s = [], o = ot.empty();
  qr(r, (l, c) => {
    const u = pf(e, l, n);
    c = Ge(c);
    const m = i.childContextForFieldPath(u);
    if (c instanceof bs)
      s.push(u);
    else {
      const w = vs(c, m);
      w != null && (s.push(u), o.set(u, w));
    }
  });
  const a = new Ln(s);
  return new cf(o, a, i.fieldTransforms);
}
function E0(t, e, n, r, i, s) {
  const o = t.createContext(1, e, n), a = [Gi(e, r, n)], l = [i];
  if (s.length % 2 != 0) throw new K(C.INVALID_ARGUMENT, `Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);
  for (let w = 0; w < s.length; w += 2) a.push(Gi(e, s[w])), l.push(s[w + 1]);
  const c = [], u = ot.empty();
  for (let w = a.length - 1; w >= 0; --w) if (!gf(c, a[w])) {
    const N = a[w];
    let T = l[w];
    T = Ge(T);
    const S = o.childContextForFieldPath(N);
    if (T instanceof bs)
      c.push(N);
    else {
      const x = vs(T, S);
      x != null && (c.push(N), u.set(N, x));
    }
  }
  const m = new Ln(c);
  return new cf(u, m, o.fieldTransforms);
}
function vs(t, e, n) {
  if (df(
    // Unwrap the API type from the Compat SDK. This will return the API type
    // from firestore-exp.
    t = Ge(t)
  )) return ha("Unsupported field value:", e, t), ff(t, e);
  if (t instanceof ys)
    return (function(i, s) {
      if (!uf(s.dataSource)) throw s.createError(`${i._methodName}() can only be used with update() and set()`);
      if (!s.path) throw s.createError(`${i._methodName}() is not currently supported inside arrays`);
      const o = i._toFieldTransform(s);
      o && s.fieldTransforms.push(o);
    })(t, e), null;
  if (t === void 0 && e.ignoreUndefinedProperties)
    return null;
  if (
    // If context.path is null we are inside an array and we don't support
    // field mask paths more granular than the top-level array.
    e.path && e.fieldMask.push(e.path), t instanceof Array
  ) {
    if (e.settings.arrayElement && e.dataSource !== 4) throw e.createError("Nested arrays are not supported");
    return (function(i, s) {
      const o = [];
      let a = 0;
      for (const l of i) {
        let c = vs(l, s.childContextForArray(a));
        c == null && // Just include nulls in the array for fields being replaced with a
        // sentinel.
        (c = {
          nullValue: "NULL_VALUE"
        }), o.push(c), a++;
      }
      return {
        arrayValue: {
          values: o
        }
      };
    })(t, e);
  }
  return (function(i, s, o) {
    if ((i = Ge(i)) === null) return {
      nullValue: "NULL_VALUE"
    };
    if (typeof i == "number") return $m(s.serializer, i);
    if (typeof i == "boolean") return {
      booleanValue: i
    };
    if (typeof i == "string") return {
      stringValue: i
    };
    if (i instanceof Date) {
      const a = me.fromDate(i);
      return {
        timestampValue: vi(s.serializer, a)
      };
    }
    if (i instanceof me) {
      const a = new me(i.seconds, 1e3 * Math.floor(i.nanoseconds / 1e3));
      return {
        timestampValue: vi(s.serializer, a)
      };
    }
    if (hf(i)) {
      const a = me.fromInstant(i), l = new me(a.seconds, 1e3 * Math.floor(a.nanoseconds / 1e3));
      return {
        timestampValue: vi(s.serializer, l)
      };
    }
    if (i instanceof Pt) return {
      geoPointValue: {
        latitude: i.latitude,
        longitude: i.longitude
      }
    };
    if (i instanceof Ye) return i.subtype === 0 ? {
      bytesValue: Ll(s.serializer, i._byteString)
    } : (
      /**
      * Parses Bytes with a non-zero subtype.
      */
      (function(l, c) {
        const u = c.toUint8Array(), m = new Uint8Array(u.length + 1);
        return m[0] = c.subtype, // Concatenate the rest of the data starting at index 1.
        m.set(
          u,
          /* offset */
          1
        ), {
          mapValue: {
            fields: {
              [ds]: {
                bytesValue: Ll(l, ut.fromUint8Array(m))
              }
            }
          }
        };
      })(s.serializer, i)
    );
    if (i instanceof _e) {
      const a = s.databaseId, l = i.firestore._databaseId;
      if (!l.isEqual(a)) throw s.createError(`Document reference is for database ${l.projectId}/${l.database} but should be for database ${a.projectId}/${a.database}`);
      return {
        referenceValue: tf(i.firestore._databaseId || s.databaseId, i._key.path)
      };
    }
    if (i instanceof gt)
      return (function(l, c) {
        const u = l instanceof gt ? l.toArray() : l;
        return {
          mapValue: {
            fields: {
              [Wu]: {
                stringValue: Ju
              },
              [Gu]: {
                arrayValue: {
                  values: u.map((w) => {
                    if (typeof w != "number") throw c.createError("VectorValues must only contain numeric values.");
                    return Yu(c.serializer, w);
                  })
                }
              }
            }
          }
        };
      })(i, s);
    if (i instanceof ca) return (function(l) {
      return {
        mapValue: {
          fields: {
            [gn]: {
              mapValue: {
                fields: {
                  [Li]: {
                    stringValue: l.pattern
                  },
                  [Fi]: {
                    stringValue: l.options
                  }
                }
              }
            }
          }
        }
      };
    })(i);
    if (i instanceof sa) return (function(l) {
      return {
        mapValue: {
          fields: {
            [Fr]: {
              stringValue: l.value
            }
          }
        }
      };
    })(i);
    if (i instanceof la) return (function(l) {
      return {
        mapValue: {
          fields: {
            [Yr]: bi(l.value)
          }
        }
      };
    })(i);
    if (i instanceof aa) return (function(l) {
      return {
        mapValue: {
          fields: {
            [er]: {
              stringValue: l.stringValue
            }
          }
        }
      };
    })(i);
    if (i instanceof oa) return (function(l) {
      return {
        mapValue: {
          fields: {
            [Rn]: {
              mapValue: {
                fields: {
                  [ji]: bi(l.seconds),
                  [zi]: bi(l.increment)
                }
              }
            }
          }
        }
      };
    })(i);
    if (i instanceof Xt) return (function() {
      return {
        mapValue: {
          fields: {
            [Ku]: {
              nullValue: "NULL_VALUE"
            }
          }
        }
      };
    })();
    if (i instanceof qt) return (function() {
      return {
        mapValue: {
          fields: {
            [Qo]: {
              nullValue: "NULL_VALUE"
            }
          }
        }
      };
    })();
    if (rf(i)) return i._toProto(s.serializer);
    throw s.createError(`Unsupported field value: ${Yo(i)}`);
  })(t, e);
}
function ff(t, e) {
  const n = {};
  return (function(i) {
    for (const s in i) if (Object.prototype.hasOwnProperty.call(i, s)) return !1;
    return !0;
  })(t) ? (
    // If we encounter an empty object, we explicitly add it to the update
    // mask to ensure that the server creates a map entry.
    e.path && e.path.length > 0 && e.fieldMask.push(e.path)
  ) : qr(t, (r, i) => {
    const s = vs(i, e.childContextForField(r));
    s != null && (n[r] = s);
  }), {
    mapValue: {
      fields: n
    }
  };
}
function hf(t) {
  if (typeof t != "object" || t === null) return !1;
  if (typeof Temporal < "u" && typeof Temporal.Instant == "function" && t instanceof Temporal.Instant)
    return !0;
  const e = t;
  return e[Symbol.toStringTag] === "Temporal.Instant" && typeof e.vt == "bigint";
}
function df(t) {
  return !(typeof t != "object" || t === null || t instanceof Array || t instanceof Date || t instanceof me || t instanceof Pt || t instanceof Ye || t instanceof _e || t instanceof ys || t instanceof gt || t instanceof Xt || t instanceof qt || t instanceof la || t instanceof aa || t instanceof ca || t instanceof sa || t instanceof oa || hf(t) || rf(t));
}
function ha(t, e, n) {
  if (!df(n) || !zu(n)) {
    const r = Yo(n);
    throw r === "an object" ? e.createError(t + " a custom object") : e.createError(t + " " + r);
  }
}
function Gi(t, e, n) {
  if (
    // If required, replace the FieldPath Compat class with the firestore-exp
    // FieldPath.
    (e = Ge(e)) instanceof ia
  ) return e._internalPath;
  if (typeof e == "string") return pf(t, e);
  throw Ki(
    "Field path arguments must be of type string or ",
    t,
    /* hasConverter= */
    !1,
    /* path= */
    void 0,
    n
  );
}
const S0 = new RegExp("[~\\*/\\[\\]]");
function pf(t, e, n) {
  if (e.search(S0) >= 0) throw Ki(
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
    throw Ki(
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
function Ki(t, e, n, r, i) {
  const s = r && !r.isEmpty(), o = i !== void 0;
  let a = `Function ${e}() called with invalid data`;
  n && (a += " (via `toFirestore()`)"), a += ". ";
  let l = "";
  return (s || o) && (l += " (found", s && (l += ` in field ${r}`), o && (l += ` in document ${i}`), l += ")"), new K(C.INVALID_ARGUMENT, a + t + l);
}
function gf(t, e) {
  return t.some((n) => n.isEqual(e));
}
class qi {
  // Note: This class is stripped down version of the DocumentSnapshot in
  // the legacy SDK. The changes are:
  // - No support for SnapshotMetadata.
  // - No support for SnapshotOptions.
  /** @hideconstructor protected */
  constructor(e, n, r, i, s) {
    this._firestore = e, this._userDataWriter = n, this._key = r, this._document = i, this._converter = s;
  }
  /** Property of the `DocumentSnapshot` that provides the document's ID. */
  get id() {
    return this._key.path.lastSegment();
  }
  /**
   * The `DocumentReference` for the document included in the `DocumentSnapshot`.
   */
  get ref() {
    return new _e(this._firestore, this._converter, this._key);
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
        const e = new N0(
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
      const n = this._document.data.field(Gi("DocumentSnapshot.get", e));
      if (n !== null) return this._userDataWriter.convertValue(n);
    }
  }
}
class N0 extends qi {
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
class x0 {
  convertValue(e, n = "none") {
    switch (yo(e)) {
      case 0:
        return null;
      case 2:
        return e.booleanValue;
      case 3:
        if ("mapValue" in e) {
          if (Hi(e)) return this.convertToInt32Value(e.mapValue);
          if (tr(e)) return this.convertToDecimal128Value(e.mapValue);
        }
        return Xe(e.integerValue || e.doubleValue);
      case 4:
        return this.convertTimestamp(e.timestampValue);
      case 6:
        return this.convertServerTimestamp(e, n);
      case 7:
        return e.stringValue;
      case 8:
        return "bytesValue" in e ? this.convertBytes(_i(e.bytesValue)) : this.convertToBytesWithSubtype(e.mapValue);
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
        return qt.instance();
      case 1:
        return Xt.instance();
      default:
        throw be(62114, {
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
    return qr(e, (i, s) => {
      r[i] = this.convertValue(s, n);
    }), r;
  }
  /**
   * @internal
   */
  convertVectorValue(e) {
    const n = e.fields?.[Gu].arrayValue?.values?.map((r) => Xe(r.doubleValue));
    return new gt(n);
  }
  convertToBsonObjectId(e) {
    const n = e.fields?.[Fr]?.stringValue ?? "";
    return new sa(n);
  }
  convertToBytesWithSubtype(e) {
    const n = e.fields?.[ds], r = n?.bytesValue;
    if (!r) throw new Error("Received incorrect bytesValue for Bytes with subtype");
    const i = _i(r).toUint8Array();
    if (i.length === 0) throw new Error("Received empty bytesValue for Bytes with subtype");
    const s = i[0], o = i.slice(1);
    return new Ye(ut.fromUint8Array(o), s);
  }
  convertToBsonTimestamp(e) {
    const n = e.fields?.[Rn], r = Number(n?.mapValue?.fields?.[ji]?.integerValue), i = Number(n?.mapValue?.fields?.[zi]?.integerValue);
    return new oa(r, i);
  }
  convertToRegexValue(e) {
    const n = e.fields?.[gn]?.mapValue?.fields?.[Li]?.stringValue ?? "", r = e.fields?.[gn]?.mapValue?.fields?.[Fi]?.stringValue ?? "";
    return new ca(n, r);
  }
  convertToInt32Value(e) {
    const n = Number(e.fields?.[Yr]?.integerValue);
    return new la(n);
  }
  convertToDecimal128Value(e) {
    const n = e.fields?.[er]?.stringValue ?? "";
    return new aa(n);
  }
  convertGeoPoint(e) {
    return new Pt(Xe(e.latitude), Xe(e.longitude));
  }
  convertArray(e, n) {
    return (e.values || []).map((r) => this.convertValue(r, n));
  }
  convertServerTimestamp(e, n) {
    switch (n) {
      case "previous":
        const r = Bu(e);
        return r == null ? null : this.convertValue(r, n);
      case "estimate":
        return this.convertTimestamp(mo(e));
      default:
        return null;
    }
  }
  convertTimestamp(e) {
    const n = Lr(e);
    return new me(n.seconds, n.nanos);
  }
  convertDocumentKey(e, n) {
    const r = De.fromString(e);
    et(nf(r), 9688, {
      name: e
    });
    const i = new Ur(r.get(1), r.get(3)), s = new Qe(r.popFirst(5));
    return i.isEqual(n) || // TODO(b/64130202): Somehow support foreign references.
    hs(`A document reference to ${s} refers to a different database (${i.projectId}/${i.database}), which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`), s;
  }
}
function A0(t, e, n) {
  let r;
  return r = t ? n && (n.merge || n.mergeFields) ? t.toFirestore(e, n) : t.toFirestore(e) : e, r;
}
class mf extends x0 {
  constructor(e) {
    super(), this.firestore = e;
  }
  convertBytes(e) {
    return new Ye(e);
  }
  convertReference(e) {
    const n = this.convertDocumentKey(e, this.firestore._databaseId);
    return new _e(
      this.firestore,
      /* converter= */
      null,
      n
    );
  }
}
function P0(t) {
  const e = af((t = Zo(t, _e)).firestore), n = new mf(t.firestore);
  return sf(e, [t._key]).then((r) => {
    et(r.length === 1, 15618);
    const i = r[0];
    return new qi(t.firestore, n, t._key, i.isFoundDocument() ? i : null, t.converter);
  });
}
function da() {
  return new fa("serverTimestamp");
}
const Bl = "4.21.0";
class pa {
  constructor() {
    this.promise = new Promise((e, n) => {
      this.resolve = e, this.reject = n;
    });
  }
}
class yf {
  constructor(e, n, r = 1e3, i = 1.5, s = 6e4) {
    this.t = e, this.timerId = n, this.i = r, this.o = i, this.h = s, this.u = 0, this.l = null, /** The last backoff attempt, as epoch milliseconds. */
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
    const n = Math.floor(this.u + this.p()), r = Math.max(0, Date.now() - this._), i = Math.max(0, n - r);
    i > 0 && _n("ExponentialBackoff", `Backing off for ${i} ms (base delay: ${this.u} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`), this.l = this.t.enqueueAfterDelay(this.timerId, i, () => (this._ = Date.now(), e())), // Apply backoff factor to determine next delay and ensure it is within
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
function li(t, e) {
  if ((t = Ge(t)).firestore !== e) throw new K(C.INVALID_ARGUMENT, "Provided document reference is from a different Firestore instance.");
  return t;
}
let k0 = class {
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
    if (this.ensureCommitNotCalled(), this.mutations.length > 0) throw this.lastTransactionError = new K(C.INVALID_ARGUMENT, "Firestore transactions require all reads to be executed before all writes."), this.lastTransactionError;
    const n = await sf(this.datastore, e);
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
    this.write(new $u(e, this.precondition(e))), this.writtenDocs.add(e.toString());
  }
  async commit() {
    if (this.ensureCommitNotCalled(), this.lastTransactionError) throw this.lastTransactionError;
    const e = this.readVersions;
    this.mutations.forEach((n) => {
      e.delete(n.key.toString());
    }), // For each document that was read but not written to, we want to perform
    // a `verify` operation.
    e.forEach((n, r) => {
      const i = Qe.fromPath(r);
      this.mutations.push(new ef(i, this.precondition(i)));
    }), await d0(this.datastore, this.mutations), this.committed = !0;
  }
  recordVersion(e) {
    let n;
    if (e.isFoundDocument()) n = e.version;
    else {
      if (!e.isNoDocument()) throw be(50498, {
        R: e.constructor.name
      });
      n = Pe.min();
    }
    const r = this.readVersions.get(e.key.toString());
    if (r) {
      if (!n.isEqual(r))
        throw new K(C.ABORTED, "Document version changed between two reads.");
    } else this.readVersions.set(e.key.toString(), n);
  }
  /**
   * Returns the version of this document when it was read in this transaction,
   * as a precondition, or no precondition if it was not read.
   */
  precondition(e) {
    const n = this.readVersions.get(e.toString());
    return !this.writtenDocs.has(e.toString()) && n ? n.isEqual(Pe.min()) ? Jt.exists(!1) : Jt.updateTime(n) : Jt.none();
  }
  /**
   * Returns the precondition for a document if the operation is an update.
   */
  preconditionForUpdate(e) {
    const n = this.readVersions.get(e.toString());
    if (!this.writtenDocs.has(e.toString()) && n) {
      if (n.isEqual(Pe.min()))
        throw new K(C.INVALID_ARGUMENT, "Can't update a document that doesn't exist.");
      return Jt.updateTime(n);
    }
    return Jt.exists(!0);
  }
  write(e) {
    this.ensureCommitNotCalled(), this.mutations.push(e);
  }
  ensureCommitNotCalled() {
  }
};
const R0 = {
  maxAttempts: 5
};
class C0 {
  constructor(e, n, r, i, s) {
    this.asyncQueue = e, this.datastore = n, this.options = r, this.updateFunction = i, this.deferred = s, this.I = r.maxAttempts, this.P = new yf(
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
      const e = new k0(this.datastore), n = this.v(e);
      n && n.then((r) => {
        this.asyncQueue.enqueueAndForget(() => e.commit().then(() => {
          this.deferred.resolve(r);
        }).catch((i) => {
          this.F(i);
        }));
      }).catch((r) => {
        this.F(r);
      });
    });
  }
  v(e) {
    try {
      const n = this.updateFunction(e);
      return !Lm(n) && n.catch && n.then ? n : (this.deferred.reject(Error("Transaction callback must return a Promise")), null);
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
      return n === "aborted" || n === "failed-precondition" || n === "already-exists" || !zm(n);
    }
    return !1;
  }
}
function Hs() {
  return typeof document < "u" ? document : null;
}
class ga {
  constructor(e, n, r, i, s) {
    this.asyncQueue = e, this.timerId = n, this.targetTimeMs = r, this.op = i, this.removalCallback = s, this.deferred = new pa(), this.then = this.deferred.promise.then.bind(this.deferred.promise), // It's normal for the deferred promise to be canceled (due to cancellation)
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
  static createAndSchedule(e, n, r, i, s) {
    const o = Date.now() + r, a = new ga(e, n, o, i, s);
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
    this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new K(C.CANCELLED, "Operation cancelled" + (e ? ": " + e : ""))));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() => this.timerHandle !== null ? (this.clearTimeout(), this.op().then((e) => this.deferred.resolve(e))) : Promise.resolve());
  }
  clearTimeout() {
    this.timerHandle !== null && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null);
  }
}
const Wl = "AsyncQueue";
class O0 {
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
    this.P = new yf(
      this,
      "async_queue_retry"
      /* TimerId.AsyncQueueRetry */
    ), // Visibility handler that triggers an immediate retry of all retryable
    // operations. Meant to speed up recovery when we regain file system access
    // after page comes into foreground.
    this.L = () => {
      const r = Hs();
      r && _n(Wl, "Visibility state changed to " + r.visibilityState), this.P.T();
    }, this.W = e;
    const n = Hs();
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
      const n = Hs();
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
        _n(Wl, "Operation failed with retryable error: " + e);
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
      const i = Jl(r);
      throw hs("INTERNAL UNHANDLED ERROR: ", i), r;
    }).then((r) => (this.q = !1, r))));
    return this.W = n, n;
  }
  enqueueAfterDelay(e, n, r) {
    this.U(), // Fast-forward delays for timerIds that have been overridden.
    this.N.indexOf(e) > -1 && (n = 0);
    const i = ga.createAndSchedule(this, e, n, r, (s) => this.G(s));
    return this.C.push(i), i;
  }
  U() {
    this.S && be(47125, {
      K: Jl(this.S)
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
function Jl(t) {
  let e = t.message || "";
  return t.stack && (e = t.stack.includes(t.message) ? t.stack : t.message + `
` + t.stack), e;
}
class D0 {
  /** @hideconstructor */
  constructor(e, n) {
    this._firestore = e, this._transaction = n, this._dataReader = I0(e);
  }
  /**
   * Reads the document referenced by the provided {@link DocumentReference}.
   *
   * @param documentRef - A reference to the document to be read.
   * @returns A `DocumentSnapshot` with the read data.
   */
  get(e) {
    const n = li(e, this._firestore), r = new mf(this._firestore);
    return this._transaction.lookup([n._key]).then((i) => {
      if (!i || i.length !== 1) return be(24041);
      const s = i[0];
      if (s.isFoundDocument()) return new qi(this._firestore, r, s.key, s, n.converter);
      if (s.isNoDocument()) return new qi(this._firestore, r, n._key, null, n.converter);
      throw be(18433, {
        doc: s
      });
    });
  }
  set(e, n, r) {
    const i = li(e, this._firestore), s = A0(i.converter, n, r), o = w0(this._dataReader, "Transaction.set", i._key, s, i.converter !== null, r);
    return this._transaction.set(i._key, o), this;
  }
  update(e, n, r, ...i) {
    const s = li(e, this._firestore);
    let o;
    return o = typeof (n = Ge(n)) == "string" || n instanceof ia ? E0(this._dataReader, "Transaction.update", s._key, n, r, i) : T0(this._dataReader, "Transaction.update", s._key, n), this._transaction.update(s._key, o), this;
  }
  /**
   * Deletes the document referred to by the provided {@link DocumentReference}.
   *
   * @param documentRef - A reference to the document to be deleted.
   * @returns This `Transaction` instance. Used for chaining method calls.
   */
  delete(e) {
    const n = li(e, this._firestore);
    return this._transaction.delete(n._key), this;
  }
}
function ma(t, e, n) {
  t = Zo(t, ms);
  const r = af(t), i = {
    ...R0,
    ...n
  };
  (function(a) {
    if (a.maxAttempts < 1) throw new K(C.INVALID_ARGUMENT, "Max attempts must be at least 1");
  })(i);
  const s = new pa();
  return new C0((function() {
    return new O0();
  })(), r, i, (o) => e(new D0(t, o)), s).V(), s.promise;
}
(function() {
  wm(`${sr}_lite`), $n(new Un("firestore/lite", (e, { instanceIdentifier: n, options: r }) => {
    const i = e.getProvider("app").getImmediate(), s = new ms(new Nm(e.getProvider("auth-internal")), new Pm(i, e.getProvider("app-check-internal")), Rm(i, n), i);
    return r && s._setSettings(r), s;
  }, "PUBLIC").setMultipleInstances(!0)), // RUNTIME_ENV and BUILD_TARGET are replaced by real values during the compilation
  bn("firestore-lite", Bl, ""), bn("firestore-lite", Bl, "esm2020");
})();
const Ii = () => ({ uid: "", revision: "" });
function un(t) {
  const e = t.trim().replace(/[０-９]/g, (n) => String.fromCharCode(n.charCodeAt(0) - 65248));
  return /^[1-9][0-9]{8,9}$/.test(e) ? e : "";
}
function M0(t) {
  if (!t || typeof t != "object") return null;
  const { apiKey: e, authDomain: n, projectId: r, appId: i } = t;
  return [e, n, r, i].some((s) => typeof s != "string") || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(r) || r.startsWith("demo-") || n !== r + ".firebaseapp.com" || !/^[A-Za-z0-9_-]{20,128}$/.test(e) || !/^1:[0-9]+:web:[a-f0-9]+$/i.test(i) ? null : { apiKey: e, authDomain: n, projectId: r, appId: i };
}
function ya(t, e) {
  if (t.uid !== e.uid || t.revision !== e.revision)
    throw Object.assign(new Error("Link changed"), { code: "link/conflict" });
}
function Bn(t) {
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
const Gl = 9e5;
function kt(t) {
  return Object.assign(new Error(t), { code: t });
}
function ba(t, e) {
  if (!t || t !== e || un(t) !== t)
    throw kt("sync/unlinked");
}
function bf(t, e) {
  if (ba(e, e), typeof t != "string") throw kt("sync/invalid");
  if (t.length > Gl || new TextEncoder().encode(t).length > Gl)
    throw kt("sync/size");
  try {
    const n = JSON.parse(t);
    if (n?.version === 2 && n.scope === e && Array.isArray(n.items) && n.items.length <= 1e4 && JSON.stringify({ version: 2, scope: e, items: n.items }) === t)
      return n.items.length;
  } catch {
  }
  throw kt("sync/invalid");
}
function Kl(t, e) {
  if (t?.revision !== e?.revision || t?.stamp !== e?.stamp)
    throw kt("sync/conflict");
}
function vf(t) {
  return t.seconds + "." + t.nanoseconds;
}
function Xi(t) {
  if (!t.exists()) return Ii();
  const e = t.data(), n = e.updatedAt;
  if (typeof e.genshinUid != "string" || !e.genshinUid || un(e.genshinUid) !== e.genshinUid || !(n instanceof me))
    throw kt("link/invalid");
  return { uid: e.genshinUid, revision: vf(n) };
}
function U0(t, e) {
  if (!t.exists()) return null;
  const { genshinUid: n, revision: r, updatedAt: i, payload: s } = t.data();
  if (n !== e || !Number.isSafeInteger(r) || r < 1 || !(i instanceof me))
    throw kt("sync/invalid");
  return {
    revision: r,
    updatedAt: i.toMillis(),
    stamp: vf(i),
    payload: s,
    count: bf(s, e)
  };
}
async function If(t, e, n, r, i) {
  if (ba(n, e.uid), i && i.payload !== null && !bf(i.payload, n))
    throw kt("sync/invalid");
  const s = ra(t.firestore, "artifactVaults", t.id, "saves", n), o = await ma(t.firestore, async (a) => {
    r(), ya(e, Xi(await a.get(t)));
    const l = U0(await a.get(s), n);
    if (r(), !i) return l;
    if (Kl(i.expected, l), i.payload === null) {
      if (!l) throw kt("sync/conflict");
      a.delete(s);
    } else
      a.set(s, {
        genshinUid: n,
        updatedAt: da(),
        revision: (l?.revision ?? 0) + 1,
        payload: i.payload
      });
    return null;
  }).catch(async (a) => {
    if (i && a?.code === "permission-denied") {
      const l = await If(
        t,
        e,
        n,
        r
      );
      Kl(i.expected, l);
    }
    throw a;
  });
  return r(), o;
}
async function V0(t, e, n, r) {
  const { uid: i, action: s, stamp: o, payload: a } = r, l = () => {
    throw Error("invalid");
  };
  if (l(), s === "write") {
    (typeof a != "string" || new TextEncoder().encode(a).length > 85e4) && l();
    const m = JSON.parse(a);
    (m.version !== 106 || m.uid !== i) && l();
  }
  const c = ra(t.firestore, "navigationVaults", t.id, "saves", i), u = await ma(t.firestore, async (m) => {
    n(), ya(e, Xi(await m.get(t)));
    const N = (await m.get(c)).data();
    n(), N && (N.genshinUid !== i || !Number.isSafeInteger(N.revision) || N.revision < 1 || !(N.updatedAt instanceof me) || typeof N.payload != "string") && l();
    const T = N?.revision || 0, S = e.revision + "/" + T + "/" + (N ? N.updatedAt.seconds + "." + N.updatedAt.nanoseconds : "empty");
    if (s === "read") return { revision: T, stamp: S, payload: N?.payload ?? null };
    if (o !== S) throw Error("conflict");
    return m.set(c, { genshinUid: i, revision: T + 1, updatedAt: da(), payload: a }), { revision: T + 1 };
  });
  return n(), u;
}
var _0 = "firebase", L0 = "13.5.1";
bn(_0, L0, "app");
function wf() {
  return {
    "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
  };
}
const F0 = wf, Tf = new Gr("auth", "Firebase", wf());
const Yi = new Go("@firebase/auth");
function wi(t, ...e) {
  Yi.logLevel <= ce.WARN && Yi.warn(`Auth (${sr}): ${t}`, ...e);
}
function Ti(t, ...e) {
  Yi.logLevel <= ce.ERROR && Yi.error(`Auth (${sr}): ${t}`, ...e);
}
function tn(t, ...e) {
  throw va(t, ...e);
}
function ct(t, ...e) {
  return va(t, ...e);
}
function Hr(t, e, n) {
  const r = {
    ...F0(),
    [e]: n
  };
  return new Gr("auth", "Firebase", r).create(e, {
    appName: t.name
  });
}
function Dn(t) {
  return Hr(t, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function j0(t, e, n) {
  const r = n;
  if (!(e instanceof r))
    throw r.name !== e.constructor.name && tn(
      t,
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    ), Hr(t, "argument-error", `Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`);
}
function va(t, ...e) {
  if (typeof t != "string") {
    const n = e[0], r = [...e.slice(1)];
    return r[0] && (r[0].appName = t.name), t._errorFactory.create(n, ...r);
  }
  return Tf.create(t, ...e);
}
function Q(t, e, ...n) {
  if (!t)
    throw va(e, ...n);
}
function Yt(t) {
  const e = "INTERNAL ASSERTION FAILED: " + t;
  throw Ti(e), new Error(e);
}
function Fn(t, e) {
  t || Yt(e);
}
function Io() {
  return typeof self < "u" && self.location?.href || "";
}
function z0() {
  return ql() === "http:" || ql() === "https:";
}
function ql() {
  return typeof self < "u" && self.location?.protocol || null;
}
function H0() {
  return typeof navigator < "u" && navigator && "onLine" in navigator && typeof navigator.onLine == "boolean" && // Apply only for traditional web apps and Chrome extensions.
  // This is especially true for Cordova apps which have unreliable
  // navigator.onLine behavior unless cordova-plugin-network-information is
  // installed which overwrites the native navigator.onLine value and
  // defines navigator.connection.
  (z0() || Yp() || "connection" in navigator) ? navigator.onLine : !0;
}
function B0() {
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
class Zr {
  constructor(e, n) {
    this.shortDelay = e, this.longDelay = n, Fn(n > e, "Short delay should be less than long delay!"), this.isMobile = qp() || Zp();
  }
  get() {
    return H0() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay);
  }
}
function Ia(t, e) {
  Fn(t.emulator, "Emulator should always be set here");
  const { url: n } = t.emulator;
  return e ? `${n}${e.startsWith("/") ? e.slice(1) : e}` : n;
}
class Ef {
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
    Yt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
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
    Yt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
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
    Yt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
}
const W0 = {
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
const J0 = [
  "/v1/accounts:signInWithCustomToken",
  "/v1/accounts:signInWithEmailLink",
  "/v1/accounts:signInWithIdp",
  "/v1/accounts:signInWithPassword",
  "/v1/accounts:signInWithPhoneNumber",
  "/v1/token"
  /* Endpoint.TOKEN */
], G0 = new Zr(3e4, 6e4), Sf = /* @__PURE__ */ new WeakMap();
function K0(t) {
  return t instanceof Ut ? Sf.get(t) : void 0;
}
function wa(t, e) {
  return t.tenantId && !e.tenantId ? {
    ...e,
    tenantId: t.tenantId
  } : e;
}
async function ar(t, e, n, r, i = {}) {
  return Nf(t, i, async () => {
    let s = {}, o = {};
    r && (e === "GET" ? o = r : s = {
      body: JSON.stringify(r)
    });
    const a = Kr({
      ...o,
      key: t.config.apiKey
    }).slice(1), l = await t._getAdditionalHeaders();
    l[
      "Content-Type"
      /* HttpHeader.CONTENT_TYPE */
    ] = "application/json", t.languageCode && (l[
      "X-Firebase-Locale"
      /* HttpHeader.X_FIREBASE_LOCALE */
    ] = t.languageCode);
    const c = {
      method: e,
      headers: l,
      ...s
    };
    return Xp() || (c.referrerPolicy = "strict-origin-when-cross-origin"), t.emulatorConfig && fs(t.emulatorConfig.host) && (c.credentials = "include"), Ef.fetch()(await xf(t, t.config.apiHost, n, a), c);
  });
}
async function Nf(t, e, n) {
  t._canInitEmulator = !1;
  const r = { ...W0, ...e };
  try {
    const i = new X0(t), s = await Promise.race([
      n(),
      i.promise
    ]);
    i.clearNetworkTimeout();
    const o = await s.json();
    if ("needConfirmation" in o)
      throw ci(t, "account-exists-with-different-credential", o);
    if (s.ok && !("errorMessage" in o))
      return o;
    {
      const a = s.ok ? o.errorMessage : o.error.message, [l, c] = a.split(" : ");
      let u;
      if (l === "FEDERATED_USER_ID_ALREADY_LINKED")
        u = ci(t, "credential-already-in-use", o);
      else if (l === "EMAIL_EXISTS")
        u = ci(t, "email-already-in-use", o);
      else if (l === "USER_DISABLED")
        u = ci(t, "user-disabled", o);
      else {
        const m = r[l] || l.toLowerCase().replace(/[_\s]+/g, "-");
        u = c ? Hr(t, m, c) : ct(t, m);
      }
      throw s.ok || Sf.set(u, s.status), u;
    }
  } catch (i) {
    if (i instanceof Ut)
      throw i;
    tn(t, "network-request-failed", { message: String(i) });
  }
}
async function q0(t, e, n, r, i = {}) {
  const s = await ar(t, e, n, r, i);
  return "mfaPendingCredential" in s && tn(t, "multi-factor-auth-required", {
    _serverResponse: s
  }), s;
}
async function xf(t, e, n, r) {
  const i = `${e}${n}?${r}`, s = t, o = s.config.emulator ? Ia(t.config, i) : `${t.config.apiScheme}://${i}`;
  return J0.includes(n) && (await s._persistenceManagerAvailable, s._getPersistenceType() === "COOKIE") ? s._getPersistence()._getFinalTarget(o).toString() : o;
}
class X0 {
  clearNetworkTimeout() {
    clearTimeout(this.timer);
  }
  constructor(e) {
    this.auth = e, this.timer = null, this.promise = new Promise((n, r) => {
      this.timer = setTimeout(() => r(ct(
        this.auth,
        "network-request-failed"
        /* AuthErrorCode.NETWORK_REQUEST_FAILED */
      )), G0.get());
    });
  }
}
function ci(t, e, n) {
  const r = {
    appName: t.name
  };
  n.email && (r.email = n.email), n.phoneNumber && (r.phoneNumber = n.phoneNumber);
  const i = ct(t, e, r);
  return i.customData._tokenResponse = n, i;
}
async function Y0(t, e) {
  return ar(t, "POST", "/v1/accounts:delete", e);
}
async function Zi(t, e) {
  return ar(t, "POST", "/v1/accounts:lookup", e);
}
function xr(t) {
  if (t)
    try {
      const e = new Date(Number(t));
      if (!isNaN(e.getTime()))
        return e.toUTCString();
    } catch {
    }
}
async function Z0(t, e = !1) {
  const n = Ge(t), r = await n.getIdToken(e), i = Ta(r);
  Q(
    i && i.exp && i.auth_time && i.iat,
    n.auth,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  );
  const s = typeof i.firebase == "object" ? i.firebase : void 0, o = s?.sign_in_provider;
  return {
    claims: i,
    token: r,
    authTime: xr(Bs(i.auth_time)),
    issuedAtTime: xr(Bs(i.iat)),
    expirationTime: xr(Bs(i.exp)),
    signInProvider: o || null,
    signInSecondFactor: s?.sign_in_second_factor || null
  };
}
function Bs(t) {
  return Number(t) * 1e3;
}
function Ta(t) {
  const [e, n, r] = t.split(".");
  if (e === void 0 || n === void 0 || r === void 0)
    return Ti("JWT malformed, contained fewer than 3 sections"), null;
  try {
    const i = xu(n);
    return i ? JSON.parse(i) : (Ti("Failed to decode base64 JWT payload"), null);
  } catch (i) {
    return Ti("Caught error parsing JWT payload as JSON", i?.toString()), null;
  }
}
function Xl(t) {
  const e = Ta(t);
  return Q(
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Q(
    typeof e.exp < "u",
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Q(
    typeof e.iat < "u",
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), Number(e.exp) - Number(e.iat);
}
async function Br(t, e, n = !1) {
  if (n)
    return e;
  try {
    return await e;
  } catch (r) {
    throw Ea(r) && t.auth.currentUser === t && await t.auth.signOut(), r;
  }
}
function Ea(t) {
  return t instanceof Ut ? t.code === "auth/user-disabled" || t.code === "auth/user-token-expired" : !1;
}
class Q0 {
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
    if (Ea(e))
      return !1;
    const n = e?.code;
    if (n === "auth/network-request-failed" || n === "auth/too-many-requests" || n === "auth/quota-exceeded" || n === "auth/try-again-later")
      return !0;
    const r = K0(e);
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
class wo {
  constructor(e, n) {
    this.createdAt = e, this.lastLoginAt = n, this._initializeTime();
  }
  _initializeTime() {
    this.lastSignInTime = xr(this.lastLoginAt), this.creationTime = xr(this.createdAt);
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
async function Qi(t) {
  const e = t.auth, n = await t.getIdToken(), r = await Br(t, Zi(e, { idToken: n }));
  Q(
    r?.users.length,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  );
  const i = r.users[0];
  t._notifyReloadListener(i);
  const s = i.providerUserInfo?.length ? Af(i.providerUserInfo) : [], o = ey(t.providerData, s), a = t.isAnonymous, l = !(t.email && i.passwordHash) && !o?.length, c = a ? l : !1, u = {
    uid: i.localId,
    displayName: i.displayName || null,
    photoURL: i.photoUrl || null,
    email: i.email || null,
    emailVerified: i.emailVerified || !1,
    phoneNumber: i.phoneNumber || null,
    tenantId: i.tenantId || null,
    providerData: o,
    metadata: new wo(i.createdAt, i.lastLoginAt),
    isAnonymous: c
  };
  Object.assign(t, u);
}
async function $0(t) {
  const e = Ge(t);
  await Qi(e), await e.auth._persistUserIfCurrent(e), e.auth._notifyListenersIfCurrent(e);
}
function ey(t, e) {
  return [...t.filter((r) => !e.some((i) => i.providerId === r.providerId)), ...e];
}
function Af(t) {
  return t.map(({ providerId: e, ...n }) => ({
    providerId: e,
    uid: n.rawId || "",
    displayName: n.displayName || null,
    email: n.email || null,
    phoneNumber: n.phoneNumber || null,
    photoURL: n.photoUrl || null
  }));
}
async function ty(t, e) {
  const n = await Nf(t, {}, async () => {
    const r = Kr({
      grant_type: "refresh_token",
      refresh_token: e
    }).slice(1), { tokenApiHost: i, apiKey: s } = t.config, o = await xf(t, i, "/v1/token", `key=${s}`), a = await t._getAdditionalHeaders();
    a[
      "Content-Type"
      /* HttpHeader.CONTENT_TYPE */
    ] = "application/x-www-form-urlencoded";
    const l = {
      method: "POST",
      headers: a,
      body: r
    };
    return t.emulatorConfig && fs(t.emulatorConfig.host) && (l.credentials = "include"), Ef.fetch()(o, l);
  });
  return {
    accessToken: n.access_token,
    expiresIn: n.expires_in,
    refreshToken: n.refresh_token
  };
}
async function ny(t, e) {
  return ar(t, "POST", "/v2/accounts:revokeToken", wa(t, e));
}
class qn {
  constructor() {
    this.refreshToken = null, this.accessToken = null, this.expirationTime = null;
  }
  get isExpired() {
    return !this.expirationTime || Date.now() > this.expirationTime - 3e5;
  }
  updateFromServerResponse(e) {
    Q(
      e.idToken,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), Q(
      typeof e.idToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), Q(
      typeof e.refreshToken < "u",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = "expiresIn" in e && typeof e.expiresIn < "u" ? Number(e.expiresIn) : Xl(e.idToken);
    this.updateTokensAndExpiration(e.idToken, e.refreshToken, n);
  }
  updateFromIdToken(e) {
    Q(
      e.length !== 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const n = Xl(e);
    this.updateTokensAndExpiration(e, null, n);
  }
  async getToken(e, n = !1) {
    return !n && this.accessToken && !this.isExpired ? this.accessToken : (Q(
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
    const { accessToken: r, refreshToken: i, expiresIn: s } = await ty(e, n);
    this.updateTokensAndExpiration(r, i, Number(s));
  }
  updateTokensAndExpiration(e, n, r) {
    this.refreshToken = n || null, this.accessToken = e || null, this.expirationTime = Date.now() + r * 1e3;
  }
  static fromJSON(e, n) {
    const { refreshToken: r, accessToken: i, expirationTime: s } = n, o = new qn();
    return r && (Q(typeof r == "string", "internal-error", {
      appName: e
    }), o.refreshToken = r), i && (Q(typeof i == "string", "internal-error", {
      appName: e
    }), o.accessToken = i), s && (Q(typeof s == "number", "internal-error", {
      appName: e
    }), o.expirationTime = s), o;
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
    return Object.assign(new qn(), this.toJSON());
  }
  _performRefresh() {
    return Yt("not implemented");
  }
}
function an(t, e) {
  Q(typeof t == "string" || typeof t > "u", "internal-error", { appName: e });
}
class at {
  constructor({ uid: e, auth: n, stsTokenManager: r, ...i }) {
    this.providerId = "firebase", this.proactiveRefresh = new Q0(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = n, this.stsTokenManager = r, this.accessToken = r.accessToken, this.displayName = i.displayName || null, this.email = i.email || null, this.emailVerified = i.emailVerified || !1, this.phoneNumber = i.phoneNumber || null, this.photoURL = i.photoURL || null, this.isAnonymous = i.isAnonymous || !1, this.tenantId = i.tenantId || null, this.providerData = i.providerData ? [...i.providerData] : [], this.metadata = new wo(i.createdAt || void 0, i.lastLoginAt || void 0);
  }
  async getIdToken(e) {
    const n = await Br(this, this.stsTokenManager.getToken(this.auth, e));
    if (Q(
      n,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.accessToken !== n) {
      this.accessToken = n;
      try {
        await this.auth._persistUserIfCurrent(this);
      } catch (r) {
        wi(`Failed to persist refreshed token: ${r}`);
      }
      this.auth._notifyListenersIfCurrent(this);
    }
    return n;
  }
  getIdTokenResult(e) {
    return Z0(this, e);
  }
  reload() {
    return $0(this);
  }
  _assign(e) {
    this !== e && (Q(
      this.uid === e.uid,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map((n) => ({ ...n })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager), this.accessToken = this.stsTokenManager.accessToken);
  }
  _clone(e) {
    const n = new at({
      ...this,
      auth: e,
      stsTokenManager: this.stsTokenManager._clone()
    });
    return n.metadata._copy(this.metadata), n;
  }
  _onReload(e) {
    Q(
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
    e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), r = !0), n && await Qi(this), await this.auth._persistUserIfCurrent(this), r && this.auth._notifyListenersIfCurrent(this);
  }
  async delete() {
    if (ht(this.auth.app))
      return Promise.reject(Dn(this.auth));
    const e = await this.getIdToken();
    return await Br(this, Y0(this.auth, { idToken: e })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut();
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
    const r = n.displayName ?? void 0, i = n.email ?? void 0, s = n.phoneNumber ?? void 0, o = n.photoURL ?? void 0, a = n.tenantId ?? void 0, l = n._redirectEventId ?? void 0, c = n.createdAt ?? void 0, u = n.lastLoginAt ?? void 0, { uid: m, emailVerified: w, isAnonymous: N, providerData: T, stsTokenManager: S } = n;
    Q(
      m && S,
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const x = qn.fromJSON(this.name, S);
    Q(
      typeof m == "string",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), an(r, e.name), an(i, e.name), Q(
      typeof w == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), Q(
      typeof N == "boolean",
      e,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), an(s, e.name), an(o, e.name), an(a, e.name), an(l, e.name), an(c, e.name), an(u, e.name);
    const L = new at({
      uid: m,
      auth: e,
      email: i,
      emailVerified: w,
      displayName: r,
      isAnonymous: N,
      photoURL: o,
      phoneNumber: s,
      tenantId: a,
      stsTokenManager: x,
      createdAt: c,
      lastLoginAt: u
    });
    return T && Array.isArray(T) && (L.providerData = T.map((M) => ({ ...M }))), l && (L._redirectEventId = l), L;
  }
  /**
   * Initialize a User from an idToken server response
   * @param auth
   * @param idTokenResponse
   */
  static async _fromIdTokenResponse(e, n, r = !1) {
    const i = new qn();
    i.updateFromServerResponse(n);
    const s = new at({
      uid: n.localId,
      auth: e,
      stsTokenManager: i,
      isAnonymous: r
    });
    return await Qi(s), s;
  }
  /**
   * Initialize a User from an idToken server response
   * @param auth
   * @param idTokenResponse
   */
  static async _fromGetAccountInfoResponse(e, n, r) {
    const i = n.users[0];
    Q(
      i.localId !== void 0,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const s = i.providerUserInfo !== void 0 ? Af(i.providerUserInfo) : [], o = !(i.email && i.passwordHash) && !s?.length, a = new qn();
    a.updateFromIdToken(r);
    const l = new at({
      uid: i.localId,
      auth: e,
      stsTokenManager: a,
      isAnonymous: o
    }), c = {
      uid: i.localId,
      displayName: i.displayName || null,
      photoURL: i.photoUrl || null,
      email: i.email || null,
      emailVerified: i.emailVerified || !1,
      phoneNumber: i.phoneNumber || null,
      tenantId: i.tenantId || null,
      providerData: s,
      metadata: new wo(i.createdAt, i.lastLoginAt),
      isAnonymous: !(i.email && i.passwordHash) && !s?.length
    };
    return Object.assign(l, c), l;
  }
}
const Yl = /* @__PURE__ */ new Map();
function Zt(t) {
  Fn(t instanceof Function, "Expected a class definition");
  let e = Yl.get(t);
  return e ? (Fn(e instanceof t, "Instance stored in cache mismatched with class"), e) : (e = new t(), Yl.set(t, e), e);
}
class Pf {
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
Pf.type = "NONE";
const To = Pf;
function Ei(t, e, n) {
  return `firebase:${t}:${e}:${n}`;
}
class Mn {
  constructor(e, n, r, i = null) {
    this.persistence = e, this.auth = n, this.userKey = r;
    const { config: s, name: o } = this.auth;
    this.fullUserKey = Ei(this.userKey, s.apiKey, o), this.fullPersistenceKey = Ei("persistence", s.apiKey, o), this.initialUser = i, this.boundEventHandler = () => {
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
    const n = await this.persistence._setIf(this.fullUserKey, e.toJSON(), (i) => typeof i == "object" && i !== null && i.uid === e.uid);
    if (n.persisted)
      return { persisted: !0 };
    const r = n.existingValue ?? null;
    if (!r || typeof r != "object")
      return { persisted: !1, storedUser: null };
    try {
      return {
        persisted: !1,
        storedUser: at._fromJSON(this.auth, r)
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
      const n = await Zi(this.auth, { idToken: e }).catch(() => {
      });
      return n ? at._fromGetAccountInfoResponse(this.auth, n, e) : null;
    }
    return at._fromJSON(this.auth, e);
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
      return new Mn(Zt(To), e, r);
    const i = Ei(r, e.config.apiKey, e.name);
    let s = null, o = null;
    const a = /* @__PURE__ */ new Set();
    for (const T of n) {
      let S = null;
      try {
        S = await T._get(i);
      } catch {
        a.add(T);
        continue;
      }
      if (S)
        try {
          let x;
          if (typeof S == "string") {
            const L = await Zi(e, {
              idToken: S
            }).catch(() => {
            });
            if (!L)
              break;
            x = await at._fromGetAccountInfoResponse(e, L, S);
          } else
            x = at._fromJSON(e, S);
          s = x, o = T;
          break;
        } catch {
        }
    }
    const l = /* @__PURE__ */ new Set(), c = (await Promise.all(n.map(async (T) => {
      try {
        if (T._probeAvailability) {
          const { available: S, timedOut: x } = await T._probeAvailability();
          if (S)
            return T;
          x && (a.add(T), l.add(T));
          return;
        }
        if (await T._isAvailable())
          return T;
      } catch {
        return;
      }
    }))).filter((T) => T);
    let u = c[0] || Zt(To), m = null;
    o && s && (o !== u && (m = s), u = o);
    const w = l.has(u) ? s : null, N = c.filter((T) => T._shouldAllowMigration);
    return !u._shouldAllowMigration || !N.length && !l.has(u) ? new Mn(u, e, r, w) : (l.has(u) || (u = N[0], m && await u._set(i, m.toJSON())), await Promise.all(n.map(async (T) => {
      if (T !== u && !a.has(T))
        try {
          await T._remove(i);
        } catch {
        }
    })), new Mn(u, e, r, w));
  }
}
function Zl(t) {
  const e = t.toLowerCase();
  if (e.includes("opera/") || e.includes("opr/") || e.includes("opios/"))
    return "Opera";
  if (Of(e))
    return "IEMobile";
  if (e.includes("msie") || e.includes("trident/"))
    return "IE";
  if (e.includes("edge/"))
    return "Edge";
  if (kf(e))
    return "Firefox";
  if (e.includes("silk/"))
    return "Silk";
  if (Mf(e))
    return "Blackberry";
  if (Uf(e))
    return "Webos";
  if (Rf(e))
    return "Safari";
  if ((e.includes("chrome/") || Cf(e)) && !e.includes("edge/"))
    return "Chrome";
  if (Df(e))
    return "Android";
  {
    const n = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/, r = t.match(n);
    if (r?.length === 2)
      return r[1];
  }
  return "Other";
}
function kf(t = Je()) {
  return /firefox\//i.test(t);
}
function Rf(t = Je()) {
  const e = t.toLowerCase();
  return e.includes("safari/") && !e.includes("chrome/") && !e.includes("crios/") && !e.includes("android");
}
function Cf(t = Je()) {
  return /crios\//i.test(t);
}
function Of(t = Je()) {
  return /iemobile/i.test(t);
}
function Df(t = Je()) {
  return /android/i.test(t);
}
function Mf(t = Je()) {
  return /blackberry/i.test(t);
}
function Uf(t = Je()) {
  return /webos/i.test(t);
}
function Sa(t = Je()) {
  return /iphone|ipad|ipod/i.test(t) || /macintosh/i.test(t) && /mobile/i.test(t);
}
function ry(t = Je()) {
  return Sa(t) && !!window.navigator?.standalone;
}
function iy() {
  return Qp() && document.documentMode === 10;
}
function Vf(t = Je()) {
  return Sa(t) || Df(t) || Uf(t) || Mf(t) || /windows phone/i.test(t) || Of(t);
}
function _f(t, e = []) {
  let n;
  switch (t) {
    case "Browser":
      n = Zl(Je());
      break;
    case "Worker":
      n = `${Zl(Je())}-${t}`;
      break;
    default:
      n = t;
  }
  const r = e.length ? e.join(",") : "FirebaseCore-web";
  return `${n}/JsCore/${sr}/${r}`;
}
class sy {
  constructor(e) {
    this.auth = e, this.queue = [];
  }
  pushCallback(e, n) {
    const r = (s) => new Promise((o, a) => {
      try {
        const l = e(s);
        o(l);
      } catch (l) {
        a(l);
      }
    });
    r.onAbort = n, this.queue.push(r);
    const i = this.queue.length - 1;
    return () => {
      this.queue[i] = () => Promise.resolve();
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
      for (const i of n)
        try {
          i();
        } catch {
        }
      throw this.auth._errorFactory.create("login-blocked", {
        originalMessage: r?.message
      });
    }
  }
}
async function oy(t, e = {}) {
  return ar(t, "GET", "/v2/passwordPolicy", wa(t, e));
}
const ay = 6;
class ly {
  constructor(e) {
    const n = e.customStrengthOptions;
    this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = n.minPasswordLength ?? ay, n.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = n.maxPasswordLength), n.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = n.containsLowercaseCharacter), n.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = n.containsUppercaseCharacter), n.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = n.containsNumericCharacter), n.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = n.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED" && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = e.allowedNonAlphanumericCharacters?.join("") ?? "", this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1, this.schemaVersion = e.schemaVersion;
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
    const r = this.customStrengthOptions.minPasswordLength, i = this.customStrengthOptions.maxPasswordLength;
    r && (n.meetsMinPasswordLength = e.length >= r), i && (n.meetsMaxPasswordLength = e.length <= i);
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
    for (let i = 0; i < e.length; i++)
      r = e.charAt(i), this.updatePasswordCharacterOptionsStatuses(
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
  updatePasswordCharacterOptionsStatuses(e, n, r, i, s) {
    this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter || (e.containsLowercaseLetter = n)), this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter || (e.containsUppercaseLetter = r)), this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter || (e.containsNumericCharacter = i)), this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter || (e.containsNonAlphanumericCharacter = s));
  }
}
class cy {
  constructor(e, n, r, i) {
    this.app = e, this.heartbeatServiceProvider = n, this.appCheckServiceProvider = r, this.config = i, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Ql(this), this.idTokenSubscription = new Ql(this), this.beforeStateQueue = new sy(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Tf, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = { appVerificationDisabledForTesting: !1 }, this.frameworks = [], this.name = e.name, this.clientVersion = i.sdkClientVersion, this._persistenceManagerAvailable = new Promise((s) => this._resolvePersistenceManagerAvailable = s);
  }
  _initializeWithPersistence(e, n) {
    return n && (this._popupRedirectResolver = Zt(n)), this._initializationPromise = this.queue(async () => {
      if (!this._deleted) {
        try {
          this.persistenceManager = await Mn.create(this, e);
        } catch (r) {
          wi(`Failed to initialize persistence: ${r}`), this.persistenceManager = await Mn.create(this, []);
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
            wi(`Failed to initialize current user: ${r}`);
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
        n && Q(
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
      const n = await Zi(this, { idToken: e }), r = await at._fromGetAccountInfoResponse(this, n, e);
      await this.directlySetCurrentUser(r);
    } catch (n) {
      console.warn("FirebaseServerApp could not login user with provided authIdToken: ", n), await this.directlySetCurrentUser(null);
    }
  }
  async initializeCurrentUser(e) {
    if (ht(this.app)) {
      const o = this.app.settings.authIdToken;
      return o ? new Promise((a) => {
        setTimeout(() => this.initializeCurrentUserFromIdToken(o).then(a, a));
      }) : this.directlySetCurrentUser(null);
    }
    const n = this.assertedPersistence._consumeInitialUser() ?? await this.assertedPersistence.getCurrentUser(), r = n ? JSON.stringify(n.toJSON()) : null;
    let i = n, s = !1;
    if (e && this.config.authDomain) {
      await this.getOrInitRedirectPersistenceManager();
      const o = this.redirectUser?._redirectEventId, a = i?._redirectEventId, l = await this.tryRedirectSignIn(e);
      (!o || o === a) && l?.user && (i = l.user, s = !0);
    }
    if (!i)
      return this.directlySetCurrentUser(null);
    if (!i._redirectEventId) {
      if (s)
        try {
          await this.beforeStateQueue.runMiddleware(i);
        } catch (o) {
          i = n, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(o));
        }
      return i ? this.reloadAndSetCurrentUserOrClear(i, i === n ? r : null) : this.directlySetCurrentUser(null);
    }
    return Q(
      this._popupRedirectResolver,
      this,
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    ), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === i._redirectEventId ? this.directlySetCurrentUser(
      i,
      /* persistBeforeUpdatingState */
      !1,
      /* skipPersistence */
      i === n
    ) : this.reloadAndSetCurrentUserOrClear(i, i === n ? r : null);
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
      await Qi(e);
    } catch (s) {
      if (Ea(s))
        return this.directlySetCurrentUser(null);
    }
    const r = n !== null, i = r && JSON.stringify(e.toJSON()) === n;
    return !r || i ? this.directlySetCurrentUser(
      e,
      /* persistBeforeUpdatingState */
      !1,
      /* skipPersistence */
      i
    ) : (await this.directlySetCurrentUser(
      e,
      /* persistBeforeUpdatingState */
      !1,
      /* skipPersistence */
      !0
    ), this.directlyPersistUserIfSameUid(e));
  }
  useDeviceLanguage() {
    this.languageCode = B0();
  }
  async _delete() {
    this._deleted = !0;
  }
  async updateCurrentUser(e) {
    if (ht(this.app))
      return Promise.reject(Dn(this));
    const n = e ? Ge(e) : null;
    return n && Q(
      n.auth.config.apiKey === this.config.apiKey,
      this,
      "invalid-user-token"
      /* AuthErrorCode.INVALID_AUTH */
    ), this._updateCurrentUser(n && n._clone(this));
  }
  async _updateCurrentUser(e, n = !1) {
    if (!this._deleted)
      return e && Q(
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
    return ht(this.app) ? Promise.reject(Dn(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(
      null,
      /* skipBeforeStateCallbacks */
      !0
    ));
  }
  setPersistence(e) {
    return ht(this.app) ? Promise.reject(Dn(this)) : this.queue(async () => {
      await this.assertedPersistence.setPersistence(Zt(e));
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
    const e = await oy(this), n = new ly(e);
    this.tenantId === null ? this._projectPasswordPolicy = n : this._tenantPasswordPolicies[this.tenantId] = n;
  }
  _getPersistenceType() {
    return this.assertedPersistence.persistence.type;
  }
  _getPersistence() {
    return this.assertedPersistence.persistence;
  }
  _updateErrorMap(e) {
    this._errorFactory = new Gr("auth", "Firebase", e());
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
      this.tenantId != null && (r.tenantId = this.tenantId), await ny(this, r);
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
      const n = e && Zt(e) || this._popupRedirectResolver;
      Q(
        n,
        this,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      ), this.redirectPersistenceManager = await Mn.create(
        this,
        [Zt(n._redirectPersistence)],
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
      const i = r?.message || String(r), s = Hr(this, "internal-error", `An internal AuthError has occurred: ${i}`);
      throw s.customData = { originalError: r }, s;
    }
    if (!(this._deleted || e !== this.currentUser) && !n.persisted) {
      const r = n.storedUser ?? null;
      r && Q(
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
  registerStateListener(e, n, r, i) {
    if (this._deleted)
      return () => {
      };
    const s = typeof n == "function" ? n : n.next.bind(n);
    let o = !1;
    const a = this._isInitialized ? Promise.resolve() : this._initializationPromise;
    if (Q(
      a,
      this,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), a.then(() => {
      o || s(this.currentUser);
    }).catch((l) => {
      if (!o)
        if (typeof n != "function" && n.error)
          n.error(l);
        else if (r)
          r(l);
        else
          throw l;
    }), typeof n == "function") {
      const l = e.addObserver(n, r, i);
      return () => {
        o = !0, l();
      };
    } else {
      const l = e.addObserver(n);
      return () => {
        o = !0, l();
      };
    }
  }
  /**
   * Unprotected (from race conditions) method to set the current user. This
   * should only be called from within a queued callback. This is necessary
   * because the queue shouldn't rely on another queued callback.
   */
  async directlySetCurrentUser(e, n = !1, r = !1) {
    const i = () => {
      this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && !this._deleted && e._startProactiveRefresh(), this.currentUser = e;
    };
    if ((!n || r) && i(), this.persistenceManager && !r)
      try {
        e ? await this.persistenceManager.setCurrentUser(e) : await this.persistenceManager.removeCurrentUser();
      } catch (s) {
        const o = s?.message || String(s), a = Hr(this, "internal-error", `An internal AuthError has occurred: ${o}`);
        throw a.customData = { originalError: s }, a;
      }
    if (n && !r) {
      if (this._deleted) {
        this.currentUser && this._currentUser._stopProactiveRefresh();
        return;
      }
      i();
    }
  }
  queue(e) {
    return this.operations = this.operations.then(e, e), this.operations;
  }
  get assertedPersistence() {
    return Q(
      this.persistenceManager,
      this,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.persistenceManager;
  }
  _logFramework(e) {
    !e || this.frameworks.includes(e) || (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = _f(this.config.clientPlatform, this._getFrameworks()));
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
    if (ht(this.app) && this.app.settings.appCheckToken)
      return this.app.settings.appCheckToken;
    const e = await this.appCheckServiceProvider.getImmediate({ optional: !0 })?.getToken();
    return e?.error && wi(`Error while retrieving App Check token: ${e.error}`), e?.token;
  }
}
function Na(t) {
  return Ge(t);
}
class Ql {
  constructor(e) {
    this.auth = e, this.observer = null, this.addObserver = ig((n) => this.observer = n);
  }
  get next() {
    return Q(
      this.observer,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), this.observer.next.bind(this.observer);
  }
}
let xa = {
  async loadJS() {
    throw new Error("Unable to load external scripts");
  },
  recaptchaV2Script: "",
  recaptchaEnterpriseScript: "",
  gapiScript: ""
};
function uy(t) {
  xa = t;
}
function fy(t) {
  return xa.loadJS(t);
}
function hy() {
  return xa.gapiScript;
}
function dy(t) {
  return `__${t}${Math.floor(Math.random() * 1e6)}`;
}
function $l(t, e) {
  const n = Ru(t, "auth");
  if (n.isInitialized()) {
    const i = n.getImmediate(), s = n.getOptions();
    if (Dr(s, e ?? {}))
      return i;
    tn(
      i,
      "already-initialized"
      /* AuthErrorCode.ALREADY_INITIALIZED */
    );
  }
  return n.initialize({ options: e });
}
function py(t, e) {
  const n = e?.persistence || [], r = (Array.isArray(n) ? n : [n]).map(Zt);
  e?.errorMap && t._updateErrorMap(e.errorMap), t._initializeWithPersistence(r, e?.popupRedirectResolver);
}
class Lf {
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
    return Yt("not implemented");
  }
  /** @internal */
  _getIdTokenResponse(e) {
    return Yt("not implemented");
  }
  /** @internal */
  _linkToIdToken(e, n) {
    return Yt("not implemented");
  }
  /** @internal */
  _getReauthenticationResolver(e) {
    return Yt("not implemented");
  }
}
async function Xn(t, e) {
  return q0(t, "POST", "/v1/accounts:signInWithIdp", wa(t, e));
}
const gy = "http://localhost";
class jn extends Lf {
  constructor() {
    super(...arguments), this.pendingToken = null;
  }
  /** @internal */
  static _fromParams(e) {
    const n = new jn(e.providerId, e.signInMethod);
    return e.idToken || e.accessToken ? (e.idToken && (n.idToken = e.idToken), e.accessToken && (n.accessToken = e.accessToken), e.nonce && !e.pendingToken && (n.nonce = e.nonce), e.pendingToken && (n.pendingToken = e.pendingToken)) : e.oauthToken && e.oauthTokenSecret ? (n.accessToken = e.oauthToken, n.secret = e.oauthTokenSecret) : tn(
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
    const n = typeof e == "string" ? JSON.parse(e) : e, { providerId: r, signInMethod: i, ...s } = n;
    if (!r || !i)
      return null;
    const o = new jn(r, i);
    return o.idToken = s.idToken || void 0, o.accessToken = s.accessToken || void 0, o.secret = s.secret, o.nonce = s.nonce, o.pendingToken = s.pendingToken || null, o;
  }
  /** @internal */
  _getIdTokenResponse(e) {
    const n = this.buildRequest();
    return Xn(e, n);
  }
  /** @internal */
  _linkToIdToken(e, n) {
    const r = this.buildRequest();
    return r.idToken = n, Xn(e, r);
  }
  /** @internal */
  _getReauthenticationResolver(e) {
    const n = this.buildRequest();
    return n.autoCreate = !1, Xn(e, n);
  }
  buildRequest() {
    const e = {
      requestUri: gy,
      returnSecureToken: !0
    };
    if (this.pendingToken)
      e.pendingToken = this.pendingToken;
    else {
      const n = {};
      this.idToken && (n.id_token = this.idToken), this.accessToken && (n.access_token = this.accessToken), this.secret && (n.oauth_token_secret = this.secret), n.providerId = this.providerId, this.nonce && !this.pendingToken && (n.nonce = this.nonce), e.postBody = Kr(n);
    }
    return e;
  }
}
class Aa {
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
class Qr extends Aa {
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
class fn extends Qr {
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
    return jn._fromParams({
      providerId: fn.PROVIDER_ID,
      signInMethod: fn.FACEBOOK_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return fn.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return fn.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken)
      return null;
    try {
      return fn.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
fn.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
fn.PROVIDER_ID = "facebook.com";
class Gt extends Qr {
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
    return jn._fromParams({
      providerId: Gt.PROVIDER_ID,
      signInMethod: Gt.GOOGLE_SIGN_IN_METHOD,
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
    return Gt.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return Gt.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e)
      return null;
    const { oauthIdToken: n, oauthAccessToken: r } = e;
    if (!n && !r)
      return null;
    try {
      return Gt.credential(n, r);
    } catch {
      return null;
    }
  }
}
Gt.GOOGLE_SIGN_IN_METHOD = "google.com";
Gt.PROVIDER_ID = "google.com";
class hn extends Qr {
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
    return jn._fromParams({
      providerId: hn.PROVIDER_ID,
      signInMethod: hn.GITHUB_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromResult(e) {
    return hn.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return hn.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken)
      return null;
    try {
      return hn.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
hn.GITHUB_SIGN_IN_METHOD = "github.com";
hn.PROVIDER_ID = "github.com";
class dn extends Qr {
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
    return jn._fromParams({
      providerId: dn.PROVIDER_ID,
      signInMethod: dn.TWITTER_SIGN_IN_METHOD,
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
    return dn.credentialFromTaggedObject(e);
  }
  /**
   * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
   * thrown during a sign-in, link, or reauthenticate operation.
   *
   * @param userCredential - The user credential.
   */
  static credentialFromError(e) {
    return dn.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e }) {
    if (!e)
      return null;
    const { oauthAccessToken: n, oauthTokenSecret: r } = e;
    if (!n || !r)
      return null;
    try {
      return dn.credential(n, r);
    } catch {
      return null;
    }
  }
}
dn.TWITTER_SIGN_IN_METHOD = "twitter.com";
dn.PROVIDER_ID = "twitter.com";
class nr {
  constructor(e) {
    this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType;
  }
  static async _fromIdTokenResponse(e, n, r, i = !1) {
    const s = await at._fromIdTokenResponse(e, r, i), o = ec(r);
    return new nr({
      user: s,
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
    const i = ec(r);
    return new nr({
      user: e,
      providerId: i,
      _tokenResponse: r,
      operationType: n
    });
  }
}
function ec(t) {
  return t.providerId ? t.providerId : "phoneNumber" in t ? "phone" : null;
}
class $i extends Ut {
  constructor(e, n, r, i) {
    super(n.code, n.message), this.operationType = r, this.user = i, Object.setPrototypeOf(this, $i.prototype), this.customData = {
      appName: e.name,
      tenantId: e.tenantId ?? void 0,
      _serverResponse: n.customData._serverResponse,
      operationType: r
    };
  }
  static _fromErrorAndOperation(e, n, r, i) {
    return new $i(e, n, r, i);
  }
}
function Ff(t, e, n, r) {
  return (e === "reauthenticate" ? n._getReauthenticationResolver(t) : n._getIdTokenResponse(t)).catch((s) => {
    throw s.code === "auth/multi-factor-auth-required" ? $i._fromErrorAndOperation(t, s, e, r) : s;
  });
}
async function my(t, e, n = !1) {
  const r = await Br(t, e._linkToIdToken(t.auth, await t.getIdToken()), n);
  return nr._forOperation(t, "link", r);
}
async function yy(t, e, n = !1) {
  const { auth: r } = t;
  if (ht(r.app))
    return Promise.reject(Dn(r));
  const i = "reauthenticate";
  try {
    const s = await Br(t, Ff(r, i, e, t), n);
    Q(
      s.idToken,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const o = Ta(s.idToken);
    Q(
      o,
      r,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const { sub: a } = o;
    return Q(
      t.uid === a,
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), nr._forOperation(t, i, s);
  } catch (s) {
    throw s?.code === "auth/user-not-found" && tn(
      r,
      "user-mismatch"
      /* AuthErrorCode.USER_MISMATCH */
    ), s;
  }
}
async function by(t, e, n = !1) {
  if (ht(t.app))
    return Promise.reject(Dn(t));
  const r = "signIn", i = await Ff(t, r, e), s = await nr._fromIdTokenResponse(t, r, i);
  return n || await t._updateCurrentUser(s.user), s;
}
function vy(t, e, n, r) {
  return Ge(t).onAuthStateChanged(e, n, r);
}
function Iy(t, e) {
  return Ge(t).updateCurrentUser(e);
}
function ui(t) {
  return Ge(t).signOut();
}
const tc = "__sak";
class jf {
  constructor(e, n) {
    this.storageRetriever = e, this.type = n;
  }
  _isAvailable() {
    try {
      return this.storage ? (this.storage.setItem(tc, "1"), this.storage.removeItem(tc), Promise.resolve(!0)) : Promise.resolve(!1);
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
const wy = 1e3, Ty = 10;
class zf extends jf {
  constructor() {
    super(
      () => window.localStorage,
      "LOCAL"
      /* PersistenceType.LOCAL */
    ), this.boundEventHandler = (e, n) => this.onStorageEvent(e, n), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.fallbackToPolling = Vf(), this._shouldAllowMigration = !0;
  }
  forAllChangedKeys(e) {
    for (const n of Object.keys(this.listeners)) {
      const r = this.storage.getItem(n), i = this.localCache[n];
      r !== i && e(n, i, r);
    }
  }
  onStorageEvent(e, n = !1) {
    if (!e.key) {
      this.forAllChangedKeys((o, a, l) => {
        this.notifyListeners(o, l);
      });
      return;
    }
    const r = e.key;
    n ? this.detachListener() : this.stopPolling();
    const i = () => {
      const o = this.storage.getItem(r);
      !n && this.localCache[r] === o || this.notifyListeners(r, o);
    }, s = this.storage.getItem(r);
    iy() && s !== e.newValue && e.newValue !== e.oldValue ? setTimeout(i, Ty) : i();
  }
  notifyListeners(e, n) {
    this.localCache[e] = n;
    const r = this.listeners[e];
    if (r)
      for (const i of Array.from(r))
        i(n && JSON.parse(n));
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
    }, wy);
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
zf.type = "LOCAL";
const Ey = zf;
class Hf extends jf {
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
Hf.type = "SESSION";
const Bf = Hf;
function Wf(t = "", e = 10) {
  let n = "";
  for (let r = 0; r < e; r++)
    n += Math.floor(Math.random() * 10);
  return t + n;
}
function vn() {
  return window;
}
function Sy(t) {
  vn().location.href = t;
}
new Zr(3e4, 6e4);
function Jf(t, e) {
  return e ? Zt(e) : (Q(
    t._popupRedirectResolver,
    t,
    "argument-error"
    /* AuthErrorCode.ARGUMENT_ERROR */
  ), t._popupRedirectResolver);
}
class Pa extends Lf {
  constructor(e) {
    super(
      "custom",
      "custom"
      /* ProviderId.CUSTOM */
    ), this.params = e;
  }
  _getIdTokenResponse(e) {
    return Xn(e, this._buildIdpRequest());
  }
  _linkToIdToken(e, n) {
    return Xn(e, this._buildIdpRequest(n));
  }
  _getReauthenticationResolver(e) {
    return Xn(e, this._buildIdpRequest());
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
function Ny(t) {
  return by(t.auth, new Pa(t), t.bypassAuthState);
}
function xy(t) {
  const { auth: e, user: n } = t;
  return Q(
    n,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), yy(n, new Pa(t), t.bypassAuthState);
}
async function Ay(t) {
  const { auth: e, user: n } = t;
  return Q(
    n,
    e,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), my(n, new Pa(t), t.bypassAuthState);
}
class Gf {
  constructor(e, n, r, i, s = !1) {
    this.auth = e, this.resolver = r, this.user = i, this.bypassAuthState = s, this.pendingPromise = null, this.eventManager = null, this.isProcessingEvent = !1, this.filter = Array.isArray(n) ? n : [n];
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
    const { urlResponse: n, sessionId: r, postBody: i, tenantId: s, error: o, type: a } = e;
    if (o) {
      this.reject(o);
      return;
    }
    const l = {
      auth: this.auth,
      requestUri: n,
      sessionId: r,
      tenantId: s || void 0,
      postBody: i || void 0,
      user: this.user,
      bypassAuthState: this.bypassAuthState
    };
    let c;
    try {
      c = await this.getIdpTask(a)(l);
    } catch (u) {
      this.reject(u);
      return;
    }
    this.resolve(c);
  }
  onError(e) {
    this.isProcessingEvent || this.reject(e);
  }
  getIdpTask(e) {
    switch (e) {
      case "signInViaPopup":
      case "signInViaRedirect":
        return Ny;
      case "linkViaPopup":
      case "linkViaRedirect":
        return Ay;
      case "reauthViaPopup":
      case "reauthViaRedirect":
        return xy;
      default:
        tn(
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
const Py = new Zr(2e3, 1e4);
async function ky(t, e, n) {
  if (ht(t.app))
    return Promise.reject(ct(
      t,
      "operation-not-supported-in-this-environment"
      /* AuthErrorCode.OPERATION_NOT_SUPPORTED */
    ));
  const r = Na(t);
  j0(t, e, Aa);
  const i = Jf(r, n);
  return new pn(r, "signInViaPopup", e, i).executeNotNull();
}
class pn extends Gf {
  constructor(e, n, r, i, s) {
    super(e, n, i, s), this.provider = r, this.authWindow = null, this.pollId = null, this.pollStopped = !1, pn.currentPopupAction && pn.currentPopupAction.cancel(), pn.currentPopupAction = this;
  }
  async executeNotNull() {
    const e = await this.execute();
    return Q(
      e,
      this.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    ), e;
  }
  async onExecution() {
    Fn(this.filter.length === 1, "Popup operations only handle one event");
    const e = Wf();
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
      n || this.reject(ct(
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
    this.reject(ct(
      this.auth,
      "cancelled-popup-request"
      /* AuthErrorCode.EXPIRED_POPUP_REQUEST */
    ));
  }
  cleanUp() {
    this.authWindow && this.authWindow.close(), this.stopPolling(), this.authWindow = null, pn.currentPopupAction === this && (pn.currentPopupAction = null);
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
              this.pollId = null, !this.pollStopped && this.reject(ct(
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
        this.pollId = window.setTimeout(e, Py.get());
      }
    };
    e();
  }
}
pn.currentPopupAction = null;
const Ry = "pendingRedirect", Si = /* @__PURE__ */ new Map();
class Cy extends Gf {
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
    let e = Si.get(this.auth._key());
    if (!e) {
      try {
        const r = await Oy(this.resolver, this.auth) ? await super.execute() : null;
        e = () => Promise.resolve(r);
      } catch (n) {
        e = () => Promise.reject(n);
      }
      Si.set(this.auth._key(), e);
    }
    return this.bypassAuthState || Si.set(this.auth._key(), () => Promise.resolve(null)), e();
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
async function Oy(t, e) {
  const n = Uy(e), r = My(t);
  if (!await r._isAvailable())
    return !1;
  const i = await r._get(n) === "true";
  return await r._remove(n), i;
}
function Dy(t, e) {
  Si.set(t._key(), e);
}
function My(t) {
  return Zt(t._redirectPersistence);
}
function Uy(t) {
  return Ei(Ry, t.config.apiKey, t.name);
}
async function Vy(t, e, n = !1) {
  if (ht(t.app))
    return Promise.reject(Dn(t));
  const r = Na(t), i = Jf(r, e), o = await new Cy(r, i, n).execute();
  return o && !n && (delete o.user._redirectEventId, await r._persistUserIfCurrent(o.user), await r._setRedirectUser(null, e)), o;
}
const _y = 600 * 1e3;
class Ly {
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
    }), this.hasHandledPotentialRedirect || !Fy(e) || (this.hasHandledPotentialRedirect = !0, n || (this.queuedRedirectEvent = e, n = !0)), n;
  }
  sendToConsumer(e, n) {
    if (e.error && !Kf(e)) {
      const r = e.error.code?.split("auth/")[1] || "internal-error";
      n.onError(ct(this.auth, r));
    } else
      n.onAuthEvent(e);
  }
  isEventForConsumer(e, n) {
    const r = n.eventId === null || !!e.eventId && e.eventId === n.eventId;
    return n.filter.includes(e.type) && r;
  }
  hasEventBeenHandled(e) {
    return Date.now() - this.lastProcessedEventTime >= _y && this.cachedEventUids.clear(), this.cachedEventUids.has(nc(e));
  }
  saveEventToCache(e) {
    this.cachedEventUids.add(nc(e)), this.lastProcessedEventTime = Date.now();
  }
}
function nc(t) {
  return [t.type, t.eventId, t.sessionId, t.tenantId].filter((e) => e).join("-");
}
function Kf({ type: t, error: e }) {
  return t === "unknown" && e?.code === "auth/no-auth-event";
}
function Fy(t) {
  switch (t.type) {
    case "signInViaRedirect":
    case "linkViaRedirect":
    case "reauthViaRedirect":
      return !0;
    case "unknown":
      return Kf(t);
    default:
      return !1;
  }
}
async function jy(t, e = {}) {
  return ar(t, "GET", "/v1/projects", e);
}
const zy = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, Hy = /^https?/;
async function By(t) {
  if (t.config.emulator)
    return;
  const { authorizedDomains: e } = await jy(t);
  for (const n of e)
    try {
      if (Wy(n))
        return;
    } catch {
    }
  tn(
    t,
    "unauthorized-domain"
    /* AuthErrorCode.INVALID_ORIGIN */
  );
}
function Wy(t) {
  const e = Io(), { protocol: n, hostname: r } = new URL(e);
  if (t.startsWith("chrome-extension://")) {
    const o = new URL(t);
    return o.hostname === "" && r === "" ? n === "chrome-extension:" && t.replace("chrome-extension://", "") === e.replace("chrome-extension://", "") : n === "chrome-extension:" && o.hostname === r;
  }
  if (!Hy.test(n))
    return !1;
  if (zy.test(t))
    return r === t;
  const i = t.replace(/\./g, "\\.");
  return new RegExp("^(.+\\." + i + "|" + i + ")$", "i").test(r);
}
const Jy = new Zr(3e4, 6e4);
function rc() {
  const t = vn().___jsl;
  if (t?.H) {
    for (const e of Object.keys(t.H))
      if (t.H[e].r = t.H[e].r || [], t.H[e].L = t.H[e].L || [], t.H[e].r = [...t.H[e].L], t.CP)
        for (let n = 0; n < t.CP.length; n++)
          t.CP[n] = null;
  }
}
function Gy(t) {
  return new Promise((e, n) => {
    function r() {
      rc(), gapi.load("gapi.iframes", {
        callback: () => {
          e(gapi.iframes.getContext());
        },
        ontimeout: () => {
          rc(), n(ct(
            t,
            "network-request-failed"
            /* AuthErrorCode.NETWORK_REQUEST_FAILED */
          ));
        },
        timeout: Jy.get()
      });
    }
    if (vn().gapi?.iframes?.Iframe)
      e(gapi.iframes.getContext());
    else if (vn().gapi?.load)
      r();
    else {
      const i = dy("iframefcb");
      return vn()[i] = () => {
        gapi.load ? r() : n(ct(
          t,
          "network-request-failed"
          /* AuthErrorCode.NETWORK_REQUEST_FAILED */
        ));
      }, fy(`${hy()}?onload=${i}`).catch((s) => n(s));
    }
  }).catch((e) => {
    throw Ni = null, e;
  });
}
let Ni = null;
function Ky(t) {
  return Ni = Ni || Gy(t), Ni;
}
const qy = new Zr(5e3, 15e3), Xy = "__/auth/iframe", Yy = "emulator/auth/iframe", Zy = {
  style: {
    position: "absolute",
    top: "-100px",
    width: "1px",
    height: "1px"
  },
  "aria-hidden": "true",
  tabindex: "-1"
}, Qy = /* @__PURE__ */ new Map([
  ["identitytoolkit.googleapis.com", "p"],
  // production
  ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
  // staging
  ["test-identitytoolkit.sandbox.googleapis.com", "t"]
  // test
]);
function $y(t) {
  const e = t.config;
  Q(
    e.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  );
  const n = e.emulator ? Ia(e, Yy) : `https://${t.config.authDomain}/${Xy}`, r = {
    apiKey: e.apiKey,
    appName: t.name,
    v: sr
  }, i = Qy.get(t.config.apiHost);
  i && (r.eid = i);
  const s = t._getFrameworks();
  return s.length && (r.fw = s.join(",")), `${n}?${Kr(r).slice(1)}`;
}
async function eb(t) {
  const e = await Ky(t), n = vn().gapi;
  return Q(
    n,
    t,
    "internal-error"
    /* AuthErrorCode.INTERNAL_ERROR */
  ), e.open({
    where: document.body,
    url: $y(t),
    messageHandlersFilter: n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
    attributes: Zy,
    dontclear: !0
  }, (r) => new Promise(async (i, s) => {
    await r.restyle({
      // Prevent iframe from closing on mouse out.
      setHideOnLeave: !1
    });
    const o = ct(
      t,
      "network-request-failed"
      /* AuthErrorCode.NETWORK_REQUEST_FAILED */
    ), a = vn().setTimeout(() => {
      s(o);
    }, qy.get());
    function l() {
      vn().clearTimeout(a), i(r);
    }
    r.ping(l).then(l, () => {
      s(o);
    });
  }));
}
const tb = {
  location: "yes",
  resizable: "yes",
  statusbar: "yes",
  toolbar: "no"
}, nb = 500, rb = 600, ib = "_blank", sb = "http://localhost";
class ic {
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
function ob(t, e, n, r = nb, i = rb) {
  const s = Math.max((window.screen.availHeight - i) / 2, 0).toString(), o = Math.max((window.screen.availWidth - r) / 2, 0).toString();
  let a = "";
  const l = {
    ...tb,
    width: r.toString(),
    height: i.toString(),
    top: s,
    left: o
  }, c = Je().toLowerCase();
  n && (a = Cf(c) ? ib : n), kf(c) && (e = e || sb, l.scrollbars = "yes");
  const u = Object.entries(l).reduce((w, [N, T]) => `${w}${N}=${T},`, "");
  if (ry(c) && a !== "_self")
    return ab(e || "", a), new ic(null);
  const m = window.open(e || "", a, u);
  Q(
    m,
    t,
    "popup-blocked"
    /* AuthErrorCode.POPUP_BLOCKED */
  );
  try {
    m.focus();
  } catch {
  }
  return new ic(m);
}
function ab(t, e) {
  const n = document.createElement("a");
  n.href = t, n.target = e;
  const r = document.createEvent("MouseEvent");
  r.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), n.dispatchEvent(r);
}
const lb = "__/auth/handler", cb = "emulator/auth/handler", ub = encodeURIComponent("fac");
async function sc(t, e, n, r, i, s) {
  Q(
    t.config.authDomain,
    t,
    "auth-domain-config-required"
    /* AuthErrorCode.MISSING_AUTH_DOMAIN */
  ), Q(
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
    v: sr,
    eventId: i
  };
  if (e instanceof Aa) {
    e.setDefaultLanguage(t.languageCode), o.providerId = e.providerId || "", rg(e.getCustomParameters()) || (o.customParameters = JSON.stringify(e.getCustomParameters()));
    for (const [u, m] of Object.entries({}))
      o[u] = m;
  }
  if (e instanceof Qr) {
    const u = e.getScopes().filter((m) => m !== "");
    u.length > 0 && (o.scopes = u.join(","));
  }
  t.tenantId && (o.tid = t.tenantId);
  const a = o;
  for (const u of Object.keys(a))
    a[u] === void 0 && delete a[u];
  const l = await t._getAppCheckToken(), c = l ? `#${ub}=${encodeURIComponent(l)}` : "";
  return `${fb(t)}?${Kr(a).slice(1)}${c}`;
}
function fb({ config: t }) {
  return t.emulator ? Ia(t, cb) : `https://${t.authDomain}/${lb}`;
}
const Ws = "webStorageSupport";
class hb {
  constructor() {
    this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = Bf, this._completeRedirectFn = Vy, this._overrideRedirectResult = Dy;
  }
  // Wrapping in async even though we don't await anywhere in order
  // to make sure errors are raised as promise rejections
  async _openPopup(e, n, r, i) {
    Fn(this.eventManagers[e._key()]?.manager, "_initialize() not called before _openPopup()");
    const s = await sc(e, n, r, Io(), i);
    return ob(e, s, Wf());
  }
  async _openRedirect(e, n, r, i) {
    await this._originValidation(e);
    const s = await sc(e, n, r, Io(), i);
    return Sy(s), new Promise(() => {
    });
  }
  _initialize(e) {
    const n = e._key();
    if (this.eventManagers[n]) {
      const { manager: i, promise: s } = this.eventManagers[n];
      return i ? Promise.resolve(i) : (Fn(s, "If manager is not set, promise should be"), s);
    }
    const r = this.initAndGetManager(e);
    return this.eventManagers[n] = { promise: r }, r.catch(() => {
      delete this.eventManagers[n];
    }), r;
  }
  async initAndGetManager(e) {
    const n = await eb(e), r = new Ly(e);
    return n.register("authEvent", (i) => (Q(
      i?.authEvent,
      e,
      "invalid-auth-event"
      /* AuthErrorCode.INVALID_AUTH_EVENT */
    ), {
      status: r.onEvent(i.authEvent) ? "ACK" : "ERROR"
      /* GapiOutcome.ERROR */
    }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[e._key()] = { manager: r }, this.iframes[e._key()] = n, r;
  }
  _isIframeWebStorageSupported(e, n) {
    this.iframes[e._key()].send(Ws, { type: Ws }, (i) => {
      const s = i?.[0]?.[Ws];
      s !== void 0 && n(!!s), tn(
        e,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
    }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
  }
  _originValidation(e) {
    const n = e._key();
    return this.originValidationPromises[n] || (this.originValidationPromises[n] = By(e)), this.originValidationPromises[n];
  }
  get _shouldInitProactively() {
    return Vf() || Rf() || Sa();
  }
}
const oc = hb;
var ac = "@firebase/auth", lc = "1.13.13";
class db {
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
    Q(
      this.auth._initializationPromise,
      "dependent-sdk-initialized-before-auth"
      /* AuthErrorCode.DEPENDENT_SDK_INIT_BEFORE_AUTH */
    );
  }
  updateProactiveRefresh() {
    this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh();
  }
}
function pb(t) {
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
function gb(t) {
  $n(new Un(
    "auth",
    (e, { options: n }) => {
      const r = e.getProvider("app").getImmediate(), i = e.getProvider("heartbeat"), s = e.getProvider("app-check-internal"), { apiKey: o, authDomain: a } = r.options;
      Q(o && !o.includes(":"), "invalid-api-key", { appName: r.name });
      const l = {
        apiKey: o,
        authDomain: a,
        clientPlatform: t,
        apiHost: "identitytoolkit.googleapis.com",
        tokenApiHost: "securetoken.googleapis.com",
        apiScheme: "https",
        sdkClientVersion: _f(t)
      }, c = new cy(r, i, s, l);
      return py(c, n), c;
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
  })), $n(new Un(
    "auth-internal",
    (e) => {
      const n = Na(e.getProvider(
        "auth"
        /* _ComponentName.AUTH */
      ).getImmediate());
      return ((r) => new db(r))(n);
    },
    "PRIVATE"
    /* ComponentType.PRIVATE */
  ).setInstantiationMode(
    "EXPLICIT"
    /* InstantiationMode.EXPLICIT */
  )), bn(ac, lc, pb(t)), bn(ac, lc, "esm2020");
}
function mb() {
  return document.getElementsByTagName("head")?.[0] ?? document;
}
function yb(t) {
  return new Promise((e, n) => {
    const r = document.createElement("script");
    try {
      Im(r, t);
    } catch (i) {
      n(i);
      return;
    }
    r.onload = e, r.onerror = (i) => {
      const s = ct(
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      s.customData = i, n(s);
    }, r.type = "text/javascript", r.charset = "UTF-8", mb().appendChild(r);
  });
}
const bb = 300;
Jp("authIdTokenMaxAge");
uy({
  loadJS: yb,
  gapiScript: "https://apis.google.com/js/api.js",
  recaptchaV2Script: "https://www.google.com/recaptcha/api.js",
  recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render="
});
gb(
  "Browser"
  /* ClientPlatform.BROWSER */
);
const vb = !1;
async function Ib(t = !1) {
  const e = ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname);
  if (location.protocol !== "https:" && !(e && location.protocol === "http:"))
    return null;
  const n = /\.(firebaseapp\.com|web\.app)$/.test(location.hostname), r = t ? "./teyvat-account/firebase-config.json" : "./firebase-config.json", i = n && !t ? [r, "/__/firebase/init.json"] : [r];
  for (const s of i) {
    const o = await fetch(s, {
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(8e3)
    });
    if (o.status === 404) continue;
    if (!o.ok) throw new Error("Config missing");
    const a = await o.json();
    if (Object.keys(a).length === 0) continue;
    const l = M0(a);
    if (!l)
      throw Object.assign(new Error("Invalid web configuration"), {
        code: "auth/configuration-not-found"
      });
    return l;
  }
  return null;
}
function wb(t) {
  const e = "zcl:" + t + ":link-changed";
  let n;
  try {
    n = new BroadcastChannel(e);
  } catch {
  }
  return {
    subscribe(r) {
      const i = (s) => {
        s.key === e && s.newValue && r();
      };
      return n ? n.onmessage = r : window.addEventListener("storage", i), () => {
        n?.close(), window.removeEventListener("storage", i);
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
function qf(t) {
  try {
    const e = t ? window.localStorage : window.sessionStorage, n = "zcl:probe:" + crypto.randomUUID();
    return e.setItem(n, "1"), e.removeItem(n), !0;
  } catch {
    return !1;
  }
}
function Tb(t) {
  Tm("error");
  function e(N) {
    const T = fo(
      t,
      N ? "teyvat-common" : "teyvat-tab"
    ), S = $l(T, {
      persistence: N ? Ey : Bf
    }), x = g0(T);
    return { auth: S, db: x, remembered: N };
  }
  const n = e(!0), r = e(!1), i = wb(t.projectId), s = () => n.auth.currentUser ? n : r;
  function o(N) {
    let T = !1, S = !1, x;
    const L = () => {
      if (!T || S) return;
      const { auth: H, remembered: $ } = s(), ne = H.currentUser;
      $ && r.auth.currentUser && ui(r.auth).catch(() => {
      }), x !== ne && (x = ne, N(
        ne ? {
          uid: ne.uid,
          displayName: ne.displayName,
          email: ne.email,
          remembered: $
        } : null
      ));
    }, M = [n, r].map(
      ({ auth: H }) => vy(H, L)
    );
    return Promise.all([
      n.auth.authStateReady(),
      r.auth.authStateReady()
    ]).then(() => {
      T = !0, L();
    }), () => {
      S = !0, M.forEach((H) => H());
    };
  }
  const a = new Gt();
  a.setCustomParameters({ prompt: "select_account" });
  let l;
  function c() {
    return l || (l = $l(fo(t, "teyvat-popup"), {
      persistence: To,
      popupRedirectResolver: oc
    })), l;
  }
  function u(N) {
    const { auth: T, db: S } = s();
    if (!N || T.currentUser?.uid !== N)
      throw Object.assign(new Error("Session changed"), {
        code: "link/session"
      });
    return ra(S, "artifactUidLinks", N);
  }
  async function m(N) {
    const T = await P0(u(N));
    return u(N), Xi(T);
  }
  async function w(N, T, S) {
    if (S !== null && (!S || un(S) !== S))
      throw Object.assign(new Error("Invalid UID"), { code: "link/invalid" });
    const x = u(N);
    await ma(x.firestore, async (L) => {
      const M = Xi(await L.get(x));
      u(N), ya(T, M), S === null ? L.delete(x) : L.set(x, { genshinUid: S, updatedAt: da() });
    }), i.notify();
  }
  return {
    onLinkChange: i.subscribe,
    listen: o,
    prepareSignIn: () => c().authStateReady(),
    async signIn(N, T) {
      if (s().auth.currentUser) return;
      if (!qf(N))
        throw Object.assign(new Error("Storage not available"), {
          code: "auth/web-storage-unsupported"
        });
      const { auth: S } = N ? n : r, x = c(), L = await ky(x, a, oc);
      try {
        !T.aborted && !s().auth.currentUser && await Iy(S, L.user);
      } finally {
        x.currentUser === L.user && await ui(x).catch(() => {
        });
      }
    },
    async logout() {
      r.auth.currentUser && await ui(r.auth), n.auth.currentUser && await ui(n.auth);
    },
    read: m,
    change: w,
    navigation(N, T, S, x) {
      return V0(u(N), T, () => {
        u(N), S();
      }, x);
    },
    cloud(N, T, S, x, L) {
      const M = u(N);
      return If(
        M,
        T,
        S,
        () => {
          u(N), x();
        },
        L
      );
    }
  };
}
const Eo = { default: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMjQiIGZpbGw9IiNlNWVmZmYiLz48Y2lyY2xlIGN4PSIyNCIgY3k9IjE3IiByPSI3IiBmaWxsPSJub25lIiBzdHJva2U9IiMwODY2ZDUiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0xMCAzOGExNCAxMiAwIDAgMSAyOCAwIiBmaWxsPSJub25lIiBzdHJva2U9IiMwODY2ZDUiIHN0cm9rZS13aWR0aD0iMyIvPjwvc3ZnPg==", airu: "data:image/png;base64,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", sky: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMjQiIGZpbGw9IiMzMzQ2OGYiLz48cGF0aCBmaWxsPSIjZmZmNWI2IiBkPSJtMjEgNiA0LjUgMTMuNUwzOSAyNGwtMTMuNSA0LjVMMjEgNDJsLTQuNS0xMy41TDMgMjRsMTMuNS00LjVaIi8+PHBhdGggZmlsbD0iI2E1ZGJmZiIgZD0ibTM2IDYgMiA1IDUgMi01IDItMiA1LTItNS01LTIgNS0yWiIvPjwvc3ZnPg==", flower: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMjQiIGZpbGw9IiNmOGQ0ZGUiLz48ZyBmaWxsPSIjY2Q0NzcyIj48ZWxsaXBzZSBjeD0iMjQiIGN5PSIxNSIgcng9IjYuOCIgcnk9IjkiIHRyYW5zZm9ybT0icm90YXRlKDAgMjQgMjQpIi8+PGVsbGlwc2UgY3g9IjI0IiBjeT0iMTUiIHJ4PSI2LjgiIHJ5PSI5IiB0cmFuc2Zvcm09InJvdGF0ZSg3MiAyNCAyNCkiLz48ZWxsaXBzZSBjeD0iMjQiIGN5PSIxNSIgcng9IjYuOCIgcnk9IjkiIHRyYW5zZm9ybT0icm90YXRlKDE0NCAyNCAyNCkiLz48ZWxsaXBzZSBjeD0iMjQiIGN5PSIxNSIgcng9IjYuOCIgcnk9IjkiIHRyYW5zZm9ybT0icm90YXRlKDIxNiAyNCAyNCkiLz48ZWxsaXBzZSBjeD0iMjQiIGN5PSIxNSIgcng9IjYuOCIgcnk9IjkiIHRyYW5zZm9ybT0icm90YXRlKDI4OCAyNCAyNCkiLz48L2c+PGNpcmNsZSBjeD0iMjQiIGN5PSIyNCIgcj0iNSIgZmlsbD0iI2ZmZjBhOSIvPjwvc3ZnPg==", peak: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMjQiIGZpbGw9IiNjZmVmZWIiLz48Y2lyY2xlIGN4PSIzNCIgY3k9IjE0IiByPSI2IiBmaWxsPSIjZmZhZDU4Ii8+PHBhdGggZmlsbD0iIzE0NzY2NiIgZD0iTTMgMzUgMTkgMTBsMTEgMTYgNS03IDExIDE2WiIvPjxwYXRoIGZpbGw9IndoaXRlIiBkPSJtMTIgMjEgNy0xMSA4IDEyLTgtNFoiLz48L3N2Zz4=", sea: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMjQiIGZpbGw9IiMxODdhY2IiLz48cGF0aCBmaWxsPSIjYjFlZmZmIiBkPSJNMyAyOFExMSA3IDMxIDExIDE1IDE2IDI5IDI1IDM4IDMxIDQ1IDI0IDQyIDQyIDI0IDQyIDggNDIgMyAyOFoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTAgMjRxNy0xNCAyMS0xMy0xMyA2LTUgMTMtOS01LTE2IDBaIi8+PC9zdmc+" }, Eb = /^data:image\/jpeg;base64,[a-zA-Z0-9+/]+={0,2}$/;
function Js(t) {
  return Object.hasOwn(Eo, t) || t.length <= 32768 && Eb.test(t);
}
function Sb(t, e) {
  const n = () => "teyvat.badge.v1." + (t() ? "member." + t() : "guest"), r = /* @__PURE__ */ xe(), i = /* @__PURE__ */ xe("default"), s = /* @__PURE__ */ xe(""), o = /* @__PURE__ */ xe(!1), a = [
    ["default", "標準"],
    ["airu", "アイル"],
    ["sky", "星空"],
    ["flower", "花"],
    ["peak", "山"],
    ["sea", "波"]
  ].map(([x, L]) => ({ id: x, name: L, src: Eo[x] })), l = Er(() => Eo[i.value] ?? i.value);
  let c = 0;
  function u(x) {
    i.value = Js(x) ? x : "default";
  }
  function m() {
    c++, o.value = !1, s.value = "";
    try {
      u(localStorage.getItem(n()) || "default");
    } catch {
      u("default"), s.value = "この端末では設定の保存が制限されています。";
    }
  }
  function w(x) {
    if (Js(x)) {
      c++, o.value = !1;
      try {
        x === "default" ? localStorage.removeItem(n()) : localStorage.setItem(n(), x);
      } catch {
        s.value = "保存できませんでした。ブラウザの保存設定や空き容量を確認してください。";
        return;
      }
      u(x), s.value = x === "default" ? "標準に戻しました。" : "アイコンを変更しました。";
    }
  }
  function N(x) {
    (!x.key || x.key === n()) && m();
  }
  di(t, () => {
    r.value && (r.value.open = !1), m();
  }, { immediate: !0, flush: "sync" }), Fo(() => {
    window.addEventListener("storage", N), window.addEventListener("pageshow", m);
  }), jo(() => {
    c++, window.removeEventListener("storage", N), window.removeEventListener("pageshow", m);
  });
  async function T(x) {
    const L = x.target, M = L.files?.[0];
    if (L.value = "", !M) return;
    if (M.size > 12 * 1024 * 1024 || !/^image\/(jpeg|png|webp|heic|heif)$/.test(M.type)) {
      s.value = "12 MB 以内の写真を選んでください。JPEG・PNG がおすすめです。";
      return;
    }
    const H = ++c;
    o.value = !0, s.value = "写真を読み込み中…";
    const $ = URL.createObjectURL(M);
    try {
      const ne = new Image();
      if (ne.src = $, await ne.decode(), H !== c) return;
      const B = ne.naturalWidth, g = ne.naturalHeight, f = Math.min(B, g);
      if (!f || B * g > 5e7) throw Error();
      const d = document.createElement("canvas");
      d.width = d.height = 96;
      const v = d.getContext("2d");
      if (!v) throw Error();
      v.fillStyle = "#fff", v.fillRect(0, 0, 96, 96), v.drawImage(ne, (B - f) / 2, (g - f) / 2, f, f, 0, 0, 96, 96);
      const b = d.toDataURL("image/jpeg", 0.86);
      if (!Js(b)) throw Error();
      w(b);
    } catch {
      H === c && (s.value = "読み込めませんでした。別の JPEG・PNG をお試しください。");
    } finally {
      URL.revokeObjectURL($), H === c && (o.value = !1);
    }
  }
  function S() {
    c++, o.value = !1, s.value = "", r.value && (r.value.open = !1);
  }
  return { chosen: i, src: l, choices: a, choose: w, message: s, processing: o, picker: r, pick: T, end: S };
}
const Nb = ["title", "aria-label"], xb = ["src"], Ab = {
  key: 1,
  width: "21",
  height: "21",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.8",
  "aria-hidden": "true"
}, Pb = { class: "account-title" }, kb = { id: "account-title" }, Rb = ["src"], Cb = {
  class: "badge-list",
  role: "group",
  "aria-label": "アカウントのアイコン"
}, Ob = ["aria-pressed", "onClick"], Db = ["src"], Mb = { class: "badge-upload" }, Ub = ["disabled"], Vb = {
  key: 0,
  role: "status"
}, _b = {
  key: 0,
  class: "tag"
}, Lb = {
  key: 1,
  role: "status"
}, Fb = { key: 0 }, jb = { key: 0 }, zb = { key: 1 }, Hb = ["href", "target"], Bb = { "aria-hidden": "true" }, Wb = { key: 0 }, Jb = { key: 1 }, Gb = { key: 2 }, Kb = { class: "remember" }, qb = ["disabled"], Xb = {
  id: "remember-help",
  class: "remember-help",
  "aria-live": "polite"
}, Yb = ["disabled"], Zb = {
  key: 3,
  class: "waiting-login"
}, Qb = {
  key: 0,
  role: "status"
}, $b = {
  key: 1,
  href: "../",
  class: "lab-sign-in"
}, ev = { class: "identity" }, tv = {
  class: "monogram",
  "aria-hidden": "true"
}, nv = { class: "session-scope" }, rv = {
  key: 0,
  class: "saved-link"
}, iv = { class: "saved-uid" }, sv = ["disabled"], ov = {
  key: 1,
  class: "confirm-link",
  role: "group",
  "aria-label": "UIDの確認"
}, av = { key: 0 }, lv = { key: 0 }, cv = { key: 1 }, uv = { key: 2 }, fv = { class: "actions" }, hv = ["disabled"], dv = ["disabled"], pv = { for: "link-game-uid" }, gv = { class: "uid-line" }, mv = ["disabled"], yv = ["disabled"], bv = {
  key: 3,
  class: "manage"
}, vv = ["disabled"], Iv = ["disabled"], wv = {
  key: 4,
  role: "status",
  class: "notice"
}, Tv = {
  key: 5,
  role: "alert",
  class: "error"
}, Ev = ["href"], Sv = {
  key: 8,
  class: "privacy"
}, Nv = ["disabled"], cc = "登録内容を確認しています…", uc = "保存中…", xv = /* @__PURE__ */ Zh({
  __name: "AccountPanel",
  props: {
    suggestion: { type: String },
    navigation: { type: Boolean },
    otherApp: { type: String },
    portal: { type: null }
  },
  emits: ["link", "sessionEnd", "lookup", "open", "switchApp"],
  setup(t, { expose: e, emit: n }) {
    const r = t, i = n, s = /* @__PURE__ */ xe(), o = /* @__PURE__ */ xe(
      "checking"
    ), a = /* @__PURE__ */ xe(null), l = Sb(() => a.value?.uid), { picker: c, src: u, chosen: m } = l, w = /* @__PURE__ */ xe(Ii()), N = /* @__PURE__ */ xe(!1), T = /* @__PURE__ */ xe(""), S = /* @__PURE__ */ xe(""), x = /* @__PURE__ */ xe(""), L = /* @__PURE__ */ xe(""), M = Er(() => !!L.value), H = /* @__PURE__ */ xe(null), $ = Er(() => un(T.value)), ne = location.protocol === "file:";
    let B, g;
    const f = !ne && qf(!0), d = /* @__PURE__ */ xe(f);
    let v, b = 0;
    const I = !!r.navigation && !!r.otherApp && !ne && (/iP(?:hone|ad|od)/i.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), p = /* @__PURE__ */ xe(null), Te = /* @__PURE__ */ xe(I), nn = () => document.getElementById("phone100")?.getAttribute("aria-pressed") === "true" || document.getElementById("castToggle")?.getAttribute("aria-pressed") === "true" || document.getElementById("castVideo")?.srcObject?.active === !0, Ee = /* @__PURE__ */ xe(!1);
    function ye(F) {
      const V = F.currentTarget, Y = nn() || F.ctrlKey || F.metaKey || F.shiftKey;
      V.target = Y ? "_blank" : "_self", V.hash = Y ? "nav-login-tab" : "nav-login", it();
    }
    function fe() {
      Te.value = !1, S.value = x.value = "", h();
    }
    function Vt() {
      s.value?.open || l.end(), !s.value?.open && (p.value = null, it());
    }
    const qe = /* @__PURE__ */ xe(!1), rt = /* @__PURE__ */ xe(!1);
    let Fe = !1, Re, wn = 0, lr = 0, rn = 0;
    function _t() {
      wn && (window.clearTimeout(wn), wn = 0, lr -= Math.max(0, Date.now() - rn));
    }
    function sn() {
      if (_t(), !Re || document.hidden) return;
      rn = Date.now();
      const F = Re;
      wn = window.setTimeout(() => {
        Re === F && (it(), S.value = "ログインの応答がありません。Googleのタブが残っていれば閉じてから、もう一度お試しください。");
      }, Math.max(0, lr));
    }
    function on(F) {
      return Re = new AbortController(), lr = F, document.addEventListener("visibilitychange", sn), window.addEventListener("pagehide", _t), window.addEventListener("pageshow", sn), sn(), Re;
    }
    function it() {
      Re && (_t(), document.removeEventListener("visibilitychange", sn), window.removeEventListener("pagehide", _t), window.removeEventListener("pageshow", sn), Re.abort(), Re = void 0, qe.value = rt.value = !1);
    }
    async function h() {
      if (Te.value || Re || Fe || a.value || o.value !== "ready" || !s.value?.open) return;
      const F = on(12e3);
      rt.value = !0;
      try {
        await B.prepareSignIn(), Re === F && (Fe = !0);
      } catch (V) {
        Re === F && (S.value = Bn(V));
      } finally {
        Re === F && it();
      }
    }
    let y = !1;
    function E() {
      if (a.value) {
        if (M.value) {
          y = !0;
          return;
        }
        z("別の画面で登録内容が更新されました。", !0);
      }
    }
    function R(F) {
      F === b && (L.value = "", y && (y = !1, E()));
    }
    function P() {
      T.value = w.value.uid ? "" : un(r.suggestion), H.value = null;
    }
    function k(F) {
      !s.value?.open && I && (Ee.value = nn(), Te.value = !0), i("open"), M.value || (x.value = "", P(), F && N.value && un(F) !== w.value.uid && (T.value = un(F))), s.value.showModal(), h();
    }
    const D = Er(
      () => !r.navigation && a.value && N.value && w.value.uid ? {
        uid: w.value.uid,
        name: a.value.email || a.value.displayName || "Googleアカウント"
      } : null
    );
    async function U(F, V) {
      const Y = D.value;
      ba(F, Y?.uid || "");
      const Ce = () => {
        if (!Y || Y !== D.value || M.value)
          throw kt("link/session");
      };
      return Ce(), B.cloud(a.value.uid, w.value, F, Ce, V);
    }
    async function O(F) {
      return { error: "disabled" };
    }
    e({ open: k, syncSession: D, cloud: U, journeySync: O });
    function A() {
      it(), s.value.close();
    }
    async function z(F = "", V = !1) {
      if (!a.value) return;
      const Y = ++b, Ce = a.value.uid, Lt = w.value.uid;
      L.value = cc, S.value = x.value = "", V || (H.value = null);
      try {
        const we = await B.read(Ce);
        if (Y !== b || V && N.value && we.uid === w.value.uid && we.revision === w.value.revision)
          return;
        H.value = null, w.value = we, N.value = !0, T.value = we.uid || Lt ? "" : un(r.suggestion), i("link", we.uid), x.value = F || (Lt !== we.uid && Lt ? "最新の登録内容を読み込みました。" : "");
      } catch (we) {
        if (Y !== b) return;
        N.value = !1, H.value = null, w.value = Ii(), T.value = "", i("link", ""), S.value = Bn(we);
      } finally {
        R(Y);
      }
    }
    function _(F) {
      const V = F && p.value === "same" && qe.value && s.value?.open;
      it(), b++, y = !1;
      const Y = a.value;
      if (a.value = F, o.value = "ready", N.value = !1, w.value = Ii(), H.value = null, S.value = L.value = x.value = T.value = "", Y && Y.uid !== F?.uid && i("sessionEnd"), V) {
        p.value = null, window.location.replace("../");
        return;
      }
      F ? z() : h();
    }
    async function W() {
      o.value = "checking", S.value = "";
      try {
        const F = await Ib(r.navigation);
        if (!F) {
          o.value = "unconfigured";
          return;
        }
        B = Tb(F), g = B.listen(_), v = B.onLinkChange(E);
      } catch (F) {
        o.value = "failed", S.value = Bn(F);
      }
    }
    Fo(() => {
      if (W(), r.navigation || ne || !r.otherApp) return;
      const F = location.hash;
      F !== "#nav-login" && F !== "#nav-login-tab" || (p.value = F === "#nav-login" ? "same" : "separate", history.replaceState(history.state, "", location.pathname + location.search), k());
    }), jo(() => {
      it(), b++, g?.(), v?.();
    });
    async function X() {
      if (M.value || a.value || Re) return;
      if (S.value = x.value = "", !Fe) {
        await h(), Fe && !a.value && (x.value = "準備できました。「Google でログイン」を押してください。");
        return;
      }
      const F = on(45e3);
      qe.value = !0;
      try {
        await B.signIn(d.value, F.signal);
      } catch (V) {
        Re === F && (S.value = Bn(V));
      } finally {
        Re === F && it();
      }
    }
    async function re() {
      if (!(!a.value || L.value === uc)) {
        b++, L.value = "ログアウトしています…", S.value = "";
        try {
          await B.logout(), A();
        } catch (F) {
          L.value = "", S.value = Bn(F);
        }
      }
    }
    function ae(F) {
      if (!(!N.value || M.value)) {
        if (x.value = S.value = "", F === "change" && !$.value) {
          S.value = "原神のUIDは、0以外で始まる9桁または10桁の数字で入力してください。";
          return;
        }
        H.value = F;
      }
    }
    async function le() {
      const F = H.value;
      if (!a.value || !N.value || !F || M.value) return;
      const V = F === "remove" ? null : $.value;
      if (V === "") return;
      const Y = ++b;
      S.value = x.value = "", L.value = uc;
      try {
        if (await B.change(a.value.uid, w.value, V), Y !== b) return;
        H.value = null, await z(
          V ? "UIDを紐付けました。" : "UIDの紐付けを解除しました。"
        );
      } catch (Ce) {
        if (Y !== b) return;
        const Lt = Bn(Ce);
        H.value = null, Ce?.code === "link/conflict" ? await z(Lt) : (S.value = Lt, R(Y));
      }
    }
    function Ie() {
      !N.value || !w.value.uid || M.value || (A(), i("lookup", w.value.uid));
    }
    return (F, V) => (Z(), ee(Ne, null, [
      j("button", {
        type: "button",
        class: is(["account-open", { connected: a.value }]),
        title: a.value ? "アカウント管理" : "Googleでログイン",
        "aria-label": a.value ? "アカウントとUIDの管理" : "ログインとUIDの紐付け",
        onClick: V[0] || (V[0] = (Y) => k())
      }, [
        ze(m) !== "default" ? (Z(), ee("img", {
          key: 0,
          src: ze(u),
          width: "32",
          height: "32",
          alt: ""
        }, null, 8, xb)) : (Z(), ee("svg", Ab, [...V[10] || (V[10] = [
          j("circle", {
            cx: "12",
            cy: "8",
            r: "3.6"
          }, null, -1),
          j("path", {
            d: "M4.5 20a7.5 6 0 0 1 15 0",
            "stroke-linecap": "round"
          }, null, -1)
        ])])),
        j("span", null, ue(a.value ? "アカウント" : "ログイン"), 1)
      ], 10, Nb),
      (Z(), mu(Xh, {
        to: t.portal || "body"
      }, [
        j("dialog", {
          ref_key: "panel",
          ref: s,
          class: "account-panel",
          "aria-labelledby": "account-title",
          onCancel: it,
          onClose: Vt
        }, [
          j("div", Pb, [
            j("div", null, [
              V[11] || (V[11] = j("small", { class: "suite" }, "テイワット共通アカウント", -1)),
              j("h2", kb, ue(a.value ? "アカウント管理" : p.value ? "ナビにログイン" : "ログイン"), 1)
            ]),
            j("button", {
              type: "button",
              "aria-label": "アカウント画面を閉じる",
              class: "plain",
              onClick: A
            }, " × ")
          ]),
          j("details", {
            class: "badge-edit",
            ref_key: "badgePicker",
            ref: c
          }, [
            j("summary", null, [
              j("img", {
                width: "34",
                height: "34",
                src: ze(u),
                alt: ""
              }, null, 8, Rb),
              V[12] || (V[12] = j("span", null, "アイコンを変更", -1)),
              V[13] || (V[13] = j("svg", {
                "aria-hidden": "true",
                width: "18",
                height: "18",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                j("path", { d: "m6 9 6 6 6-6" })
              ], -1))
            ]),
            j("div", Cb, [
              (Z(!0), ee(Ne, null, ud(ze(l).choices, (Y) => (Z(), ee("button", {
                key: Y.id,
                type: "button",
                "aria-pressed": ze(m) === Y.id,
                onClick: (Ce) => ze(l).choose(Y.id)
              }, [
                j("img", {
                  src: Y.src,
                  width: "36",
                  height: "36",
                  alt: ""
                }, null, 8, Db),
                jt(ue(Y.name), 1)
              ], 8, Ob))), 128))
            ]),
            j("label", Mb, [
              j("input", {
                type: "file",
                accept: "image/jpeg,image/png,image/webp,image/heic,image/heif",
                disabled: ze(l).processing.value,
                onChange: V[1] || (V[1] = //@ts-ignore
                (...Y) => ze(l).pick && ze(l).pick(...Y))
              }, null, 40, Ub),
              V[14] || (V[14] = j("svg", {
                width: "18",
                height: "18",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.8",
                "aria-hidden": "true"
              }, [
                j("rect", {
                  x: "3",
                  y: "4",
                  width: "18",
                  height: "16",
                  rx: "3"
                }),
                j("circle", {
                  cx: "9",
                  cy: "9",
                  r: "1.5"
                }),
                j("path", { d: "m4 17 5-4 3 3 4-5 5 6" })
              ], -1)),
              V[15] || (V[15] = jt(" 写真を選ぶ ", -1))
            ]),
            V[16] || (V[16] = j("small", null, "写真は中央を正方形に切り抜き、この端末だけに保存します。Google の画像は変わりません。", -1)),
            ze(l).message.value ? (Z(), ee("small", Vb, ue(ze(l).message.value), 1)) : Se("", !0)
          ], 512),
          ze(vb) ? (Z(), ee("small", _b, "ローカル試験用・架空のアカウントのみ")) : Se("", !0),
          o.value === "checking" ? (Z(), ee("div", Lb, " ログイン設定を確認しています… ")) : o.value === "unconfigured" ? (Z(), ee(Ne, { key: 2 }, [
            j("h3", null, ue(ne ? "単体HTMLはゲスト用です" : "Googleログインの準備が必要です"), 1),
            j("p", null, ue(ne ? "アカウントを使うには配信先のWeb版を開いてください。" : "このサイトにはFirebaseの設定がまだありません。"), 1),
            j("p", null, ue(t.navigation ? "ログインしなくても地図を利用できます。" : "今のままでも、公開キャラの診断や画面読み取りを利用できます。"), 1),
            ne ? Se("", !0) : (Z(), ee("details", Fb, [...V[17] || (V[17] = [
              j("summary", null, "配信者向けの設定方法", -1),
              j("p", null, " 配布物の GOOGLE_LOGIN.md を参照し、Google認証とFirestoreのルールを設定してください。公開設定を反映後にページを再読み込みしてください。 ", -1)
            ])]))
          ], 64)) : o.value === "ready" ? (Z(), ee(Ne, { key: 3 }, [
            a.value ? (Z(), ee(Ne, { key: 1 }, [
              p.value === "separate" ? (Z(), ee("p", Qb, ue(a.value.remembered ? "ログインしました。共有中のナビのタブに戻ってください。" : "このタブだけでログインしました。元のタブではゲストのままです。"), 1)) : Se("", !0),
              p.value === "same" ? (Z(), ee("a", $b, "ログイン済みです。ナビに戻る →")) : Se("", !0),
              j("div", ev, [
                j("span", tv, ue(Array.from(a.value.displayName || a.value.email || "G")[0]), 1),
                j("div", null, [
                  j("strong", null, ue(a.value.displayName || "Googleアカウント"), 1),
                  j("small", null, ue(a.value.email), 1)
                ])
              ]),
              j("small", nv, ue(a.value.remembered ? "このブラウザでログインを保持中です。ログアウトすると両アプリからサインアウトします。" : "このタブだけでログイン中です。タブを閉じるとログインは終了します。"), 1),
              N.value ? (Z(), ee(Ne, { key: 2 }, [
                w.value.uid ? (Z(), ee("div", rv, [
                  j("div", null, [
                    V[22] || (V[22] = j("small", null, "登録中の原神UID", -1)),
                    j("b", iv, ue(w.value.uid), 1)
                  ]),
                  t.navigation ? Se("", !0) : (Z(), ee("button", {
                    key: 0,
                    type: "button",
                    class: "primary lookup-saved",
                    disabled: M.value,
                    onClick: Ie
                  }, " 診断を開く ", 8, sv))
                ])) : Se("", !0),
                H.value ? (Z(), ee("div", ov, [
                  j("h3", null, ue(H.value === "remove" ? "紐付けを解除しますか？" : w.value.uid ? "登録するUIDを変更しますか？" : "このUIDを紐付けますか？"), 1),
                  j("p", null, [
                    jt(ue(w.value.uid), 1),
                    H.value === "change" ? (Z(), ee("span", av, ue(w.value.uid ? " → " : "") + ue($.value), 1)) : Se("", !0)
                  ]),
                  H.value === "remove" ? (Z(), ee("small", lv, "ナビと聖遺物ラボの両方で登録が解除されます。")) : (Z(), ee("small", cv, "ナビと聖遺物ラボで使う原神UIDを保存します。原神アカウントの所有者を証明する機能ではありません。")),
                  w.value.uid ? (Z(), ee("small", uv, " UID " + ue(w.value.uid) + " の倉庫は、この端末にもクラウドにも残ります。クラウドのデータを削除する場合は、先に聖遺物ラボの倉庫で「クラウドから削除」を選んでください。 ", 1)) : Se("", !0),
                  j("div", fv, [
                    j("button", {
                      type: "button",
                      disabled: M.value,
                      onClick: V[3] || (V[3] = (Y) => H.value = null)
                    }, " キャンセル", 8, hv),
                    j("button", {
                      type: "button",
                      class: "primary confirm-save",
                      disabled: M.value,
                      onClick: le
                    }, ue(H.value === "remove" ? "解除する" : w.value.uid ? "変更する" : "紐付ける"), 9, dv)
                  ])
                ])) : (Z(), ee("form", {
                  key: 2,
                  class: "edit-link",
                  onSubmit: V[6] || (V[6] = Np((Y) => ae("change"), ["prevent"]))
                }, [
                  j("label", pv, ue(w.value.uid ? "変更先の原神UID" : "原神のUID"), 1),
                  j("div", gv, [
                    Fa(j("input", {
                      type: "text",
                      id: "link-game-uid",
                      "onUpdate:modelValue": V[4] || (V[4] = (Y) => T.value = Y),
                      inputmode: "numeric",
                      autocomplete: "off",
                      placeholder: "9〜10桁の数字",
                      disabled: M.value,
                      onInput: V[5] || (V[5] = (Y) => S.value = x.value = "")
                    }, null, 40, mv), [
                      [Ip, T.value]
                    ]),
                    j("button", {
                      type: "submit",
                      class: "primary link-uid",
                      disabled: M.value || !T.value.trim() || !!w.value.uid && $.value === w.value.uid
                    }, ue(w.value.uid ? "変更" : "紐付け"), 9, yv)
                  ])
                ], 32))
              ], 64)) : Se("", !0),
              H.value ? Se("", !0) : (Z(), ee("div", bv, [
                j("button", {
                  type: "button",
                  class: "link",
                  disabled: M.value,
                  onClick: V[7] || (V[7] = (Y) => z("最新の登録内容を確認しました。"))
                }, ue(N.value ? "登録内容を再取得" : "再読み込み"), 9, vv),
                N.value && w.value.uid ? (Z(), ee("button", {
                  key: 0,
                  type: "button",
                  class: "link remove-link",
                  disabled: M.value,
                  onClick: V[8] || (V[8] = (Y) => ae("remove"))
                }, " 紐付けを解除 ", 8, Iv)) : Se("", !0)
              ]))
            ], 64)) : (Z(), ee(Ne, { key: 0 }, [
              Te.value ? (Z(), ee(Ne, { key: 0 }, [
                Ee.value ? (Z(), ee("p", jb, "共有を続けたまま、別のタブで聖遺物ラボを開きます。ログイン状態の保持をオンにするとナビにも反映されます。")) : (Z(), ee("p", zb, "聖遺物ラボの共通ログイン画面を開きます。Googleでログインすると、自動でナビに戻ります。")),
                j("a", {
                  class: "lab-sign-in",
                  href: t.otherApp + (Ee.value ? "#nav-login-tab" : "#nav-login"),
                  target: Ee.value ? "_blank" : "_self",
                  rel: "noopener",
                  onClick: ye
                }, [
                  V[18] || (V[18] = jt(" 聖遺物ラボでログイン ", -1)),
                  j("span", Bb, ue(Ee.value ? "↗" : "→"), 1)
                ], 8, Hb),
                j("button", {
                  type: "button",
                  class: "link direct-login",
                  onClick: fe
                }, "この画面で直接ログインする")
              ], 64)) : (Z(), ee(Ne, { key: 1 }, [
                p.value === "same" ? (Z(), ee("p", Wb, "下のボタンからGoogleでログインすると、自動でナビに戻ります。")) : p.value === "separate" ? (Z(), ee("p", Jb, "画面共有中のナビは元のタブにあります。ログイン状態の保持をオンにすると、元のタブにも反映されます。")) : (Z(), ee("p", Gb, "ログインすると、ナビと聖遺物ラボで登録したUIDを共有できます。地図とスコア診断はゲストでも使えます。")),
                j("label", Kb, [
                  Fa(j("input", {
                    class: "remember-login",
                    type: "checkbox",
                    "onUpdate:modelValue": V[2] || (V[2] = (Y) => d.value = Y),
                    disabled: M.value || qe.value || !ze(f),
                    "aria-describedby": "remember-help"
                  }, null, 8, qb), [
                    [wp, d.value]
                  ]),
                  V[19] || (V[19] = j("span", null, "ログイン状態を保持する", -1))
                ]),
                j("small", Xb, ue(ze(f) ? d.value ? "次回も自動でログインします。共有端末ではチェックを外してください。" : "このタブでのみ有効です。同じタブでアプリを切り替えられます。" : "このブラウザではログイン状態を保持できません。"), 1),
                j("button", {
                  type: "button",
                  class: "google-sign-in",
                  disabled: M.value || qe.value || rt.value,
                  onClick: X
                }, [
                  V[20] || (V[20] = j("svg", {
                    "aria-hidden": "true",
                    width: "20",
                    height: "20",
                    viewBox: "0 0 24 24"
                  }, [
                    j("path", {
                      fill: "#4285F4",
                      d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.75 3.27-8.1Z"
                    }),
                    j("path", {
                      fill: "#34A853",
                      d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"
                    }),
                    j("path", {
                      fill: "#FBBC05",
                      d: "M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.43.34-2.09V7.07H2.15A11 11 0 0 0 1 12c0 1.77.42 3.44 1.15 4.93Z"
                    }),
                    j("path", {
                      fill: "#EA4335",
                      d: "M12 5.38c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.11 14.97 1 12 1a11 11 0 0 0-9.85 6.07l3.69 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
                    })
                  ], -1)),
                  jt(ue(rt.value ? "ログインの準備中…" : qe.value ? "Googleの応答を待っています…" : "Google でログイン"), 1)
                ], 8, Yb),
                qe.value ? (Z(), ee("div", Zb, [
                  V[21] || (V[21] = j("p", { role: "status" }, "Googleのタブでアカウントを選んでください。開かない場合は、待機をやめて再試行できます。", -1)),
                  j("button", {
                    type: "button",
                    class: "wide",
                    onClick: it
                  }, "待機をやめる")
                ])) : Se("", !0)
              ], 64)),
              p.value === "same" ? (Z(), ee("a", {
                key: 2,
                class: "link account-exit return-map",
                href: "../",
                onClick: it
              }, "ログインせずナビに戻る")) : (Z(), ee("button", {
                key: 3,
                type: "button",
                class: "link account-exit",
                onClick: A
              }, "ゲストで続ける"))
            ], 64))
          ], 64)) : Se("", !0),
          L.value || x.value ? (Z(), ee("p", wv, ue(L.value || x.value), 1)) : Se("", !0),
          S.value ? (Z(), ee("p", Tv, ue(S.value), 1)) : Se("", !0),
          o.value === "failed" ? (Z(), ee("button", {
            key: 6,
            type: "button",
            class: "wide",
            onClick: W
          }, " 再試行 ")) : Se("", !0),
          t.otherApp && !ne && !p.value && !(Te.value && !a.value && o.value === "ready") && !H.value && !M.value && !qe.value ? (Z(), ee("a", {
            key: 7,
            href: t.otherApp,
            onClick: V[9] || (V[9] = (Y) => i("switchApp", Y)),
            class: "switch-app"
          }, [
            jt(ue(t.navigation ? "聖遺物ラボを開く" : "ナビゲーションを開く") + " ", 1),
            V[23] || (V[23] = j("span", { "aria-hidden": "true" }, "→", -1))
          ], 8, Ev)) : Se("", !0),
          o.value === "ready" ? (Z(), ee("small", Sv, [
            V[24] || (V[24] = jt("認証にはFirebaseを使い、両アプリで原神UIDと更新日時を共有します。聖遺物はラボでクラウド保存を選んだときだけ送信します。ルートや成長記録は端末に残ります。", -1)),
            t.navigation ? Se("", !0) : (Z(), ee(Ne, { key: 0 }, [
              jt("診断時にUIDをEnka.Networkへ送ります。")
            ], 64))
          ])) : Se("", !0),
          a.value ? (Z(), ee("button", {
            key: 9,
            type: "button",
            class: "link account-exit",
            disabled: M.value && L.value !== cc,
            onClick: re
          }, " ログアウト ", 8, Nv)) : o.value !== "ready" ? (Z(), ee("button", {
            key: 10,
            type: "button",
            class: "link account-exit",
            onClick: A
          }, " ゲストで続ける ")) : Se("", !0)
        ], 544)
      ], 8, ["to"]))
    ], 64));
  }
}), Av = ".lab-sign-in[data-v-b434d8da]{display:flex;align-items:center;justify-content:center;gap:10px;min-height:50px;border-radius:12px;padding:8px 12px;background:#0866d5;color:#fff;text-decoration:none;font-weight:650}.lab-sign-in[data-v-b434d8da]:focus-visible{outline:3px solid var(--blue);outline-offset:3px}.direct-login[data-v-b434d8da]{display:block;margin:12px auto 0}.return-map[data-v-b434d8da]{text-decoration:none;text-align:center;min-height:44px;line-height:44px}.session-scope[data-v-b434d8da]{margin:0 0 16px;font-size:12px;color:var(--muted)}.suite[data-v-b434d8da]{margin:0 0 3px;color:var(--blue);font-weight:650;font-size:12px;letter-spacing:.04em}.remember[data-v-b434d8da]{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:15px;font-weight:600;color:var(--ink);min-height:44px;padding:0 14px;border-radius:13px 13px 0 0;background:var(--soft)}.remember-login[data-v-b434d8da]{width:19px;height:19px;margin:0;flex:none;cursor:pointer}.remember-help[data-v-b434d8da]{display:block;background:var(--soft);margin:0;padding:0 14px 13px 43px;font-size:12px;border-radius:0 0 13px 13px}.switch-app[data-v-b434d8da]{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;font-weight:600;font-size:14px;text-decoration:none;color:var(--blue)}.switch-app[data-v-b434d8da]:hover{text-decoration:underline}.account-open[data-v-b434d8da]{display:flex;align-items:center;justify-content:center;gap:5px;font-size:14px;color:var(--blue);border-color:var(--border);border-radius:22px;padding:6px 12px;min-height:40px;white-space:nowrap}.account-open.connected[data-v-b434d8da]{background:var(--soft);border-color:transparent}.account-panel[data-v-b434d8da]{padding:24px;width:min(456px,calc(100% - 24px));margin:auto;max-height:90dvh;max-height:min(94dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 18px));overflow-y:auto;text-align:left;box-shadow:0 20px 84px #111e4533;overscroll-behavior:contain;overflow-wrap:anywhere;white-space:normal}.account-panel[data-v-b434d8da]::backdrop{background:#07132777}.account-title[data-v-b434d8da],.identity[data-v-b434d8da],.saved-link[data-v-b434d8da],.uid-line[data-v-b434d8da],.manage[data-v-b434d8da],.actions[data-v-b434d8da],.google-sign-in[data-v-b434d8da]{display:flex;align-items:center;gap:12px}.account-title[data-v-b434d8da],.saved-link[data-v-b434d8da],.manage[data-v-b434d8da]{justify-content:space-between}.account-title[data-v-b434d8da]{position:sticky;top:-2px;z-index:1;background:var(--paper)}.waiting-login p[data-v-b434d8da]{color:var(--blue)}.waiting-login button[data-v-b434d8da]{width:100%;min-height:44px}.account-title h2[data-v-b434d8da]{margin:0;font-size:22px}.account-title button[data-v-b434d8da]{font-size:25px;line-height:1;min-width:44px;margin-right:-8px}.account-panel p[data-v-b434d8da]{font-size:14px;margin:10px 0 14px}.account-panel h3[data-v-b434d8da]{font-size:16px}.google-sign-in[data-v-b434d8da]{justify-content:center;min-height:46px;border-radius:24px;border-color:#747775;color:#1f1f1f;background:#fff;font-weight:500;font-size:14px;width:100%;margin:20px 0}.google-sign-in[data-v-b434d8da]:hover{background:#f2f6fd}.identity[data-v-b434d8da]{margin:14px 0 20px}.identity strong[data-v-b434d8da]{color:var(--ink);font-size:17px;line-height:1.45}.identity>div[data-v-b434d8da]{min-width:0}.identity small[data-v-b434d8da],.saved-link small[data-v-b434d8da]{margin:0}.monogram[data-v-b434d8da]{border-radius:50%;width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#165fbd;font-size:20px;font-weight:700;flex:none}.edit-link label[data-v-b434d8da]{color:var(--ink);font-size:14px;font-weight:600}.saved-link[data-v-b434d8da],.confirm-link[data-v-b434d8da]{border-radius:14px;padding:14px;background:var(--soft);margin:8px 0 16px;flex-wrap:wrap}.saved-uid[data-v-b434d8da]{display:block;font-size:21px;letter-spacing:.035em}.confirm-link h3[data-v-b434d8da]{margin:0}.confirm-link p[data-v-b434d8da]{font-size:18px;font-weight:700;color:var(--ink)}.uid-line[data-v-b434d8da]{margin-top:6px;gap:8px}.uid-line button[data-v-b434d8da],.actions button[data-v-b434d8da]{flex:none}.actions[data-v-b434d8da]{margin-top:18px;justify-content:flex-end}.manage[data-v-b434d8da]{margin:8px -6px;gap:4px;flex-wrap:wrap}.manage button[data-v-b434d8da]{font-size:13px}.account-panel .notice[data-v-b434d8da]{color:var(--blue);font-weight:600}.account-panel .error[data-v-b434d8da],.account-panel .remove-link[data-v-b434d8da]{color:light-dark(#b12d24,#ffa499)}.privacy[data-v-b434d8da]{border-top:1px solid var(--border);padding-top:15px;line-height:1.8;margin-top:18px}.account-exit[data-v-b434d8da]{display:block;margin:12px auto 0}@media(max-width:767px){.account-open span[data-v-b434d8da]{display:none}.account-open[data-v-b434d8da]{height:40px;width:40px;flex:none;padding:0}.account-panel[data-v-b434d8da]{padding:18px}}.account-open img[data-v-b434d8da],.badge-edit img[data-v-b434d8da]{display:block;border-radius:50%;object-fit:cover;flex:none}.account-open img[data-v-b434d8da]{width:32px;height:32px}.account-panel .badge-edit[data-v-b434d8da]{margin:10px 0 16px;padding:0;border:0;border-radius:14px;background:var(--soft);color:var(--blue);font-size:14px}.badge-edit summary[data-v-b434d8da],.badge-upload[data-v-b434d8da]{display:flex;align-items:center;gap:10px;cursor:pointer;font-weight:600;min-height:46px;padding:6px 12px}.badge-edit summary[data-v-b434d8da]{list-style:none}.badge-edit summary[data-v-b434d8da]::-webkit-details-marker{display:none}.badge-edit summary svg[data-v-b434d8da]{margin-left:auto}.badge-edit[open] summary svg[data-v-b434d8da]{transform:rotate(180deg)}.badge-list[data-v-b434d8da]{display:grid;grid-template-columns:repeat(auto-fit,minmax(50px,1fr));gap:4px;margin:4px 10px}.badge-list button[data-v-b434d8da]{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;gap:3px;padding:4px 0;background:transparent;border:2px solid transparent;border-radius:12px;color:var(--ink);font-size:12px;font-weight:600}.badge-list button[aria-pressed=true][data-v-b434d8da]{background:var(--paper);border-color:var(--blue)}.badge-list button[data-v-b434d8da]:hover{background:var(--paper)}.badge-upload[data-v-b434d8da]{position:relative;justify-content:center;overflow:hidden;background:var(--paper);border-radius:10px;margin:8px 10px}.badge-upload[data-v-b434d8da]:focus-within{outline:2px solid var(--blue)}.badge-upload input[data-v-b434d8da]{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}.account-panel .badge-edit small[data-v-b434d8da]{display:block;color:var(--muted);line-height:1.55;font-size:12px;margin:0;padding:0 12px 10px}.account-panel .badge-edit small[role=status][data-v-b434d8da]{color:var(--blue)}@media(max-width:445px){.badge-list[data-v-b434d8da]{grid-template-columns:repeat(3,1fr)}}", Pv = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [r, i] of e)
    n[r] = i;
  return n;
}, fc = /* @__PURE__ */ Pv(xv, [["styles", [Av]], ["__scopeId", "data-v-b434d8da"]]), kv = ':host{display:block;color-scheme:light;--ink: #1d1d1f;--muted: #58687f;--blue: #065fbd;--button: #0866d5;--paper: white;--border: #dbe3ef;--soft: #edf5ff;--bg: #f5f7fb;color:var(--ink);font:16px/1.6 system-ui,Hiragino Kaku Gothic ProN,Yu Gothic,sans-serif;letter-spacing:normal;white-space:normal}*{box-sizing:border-box}button,input{font:inherit;min-height:44px;padding:8px 13px;background:var(--paper);border:1px solid var(--border);border-radius:12px;min-width:0;max-width:100%;color:inherit}button,summary{cursor:pointer}button{font-size:15px;font-weight:600}button:hover{background:var(--soft);border-color:var(--blue)}button:disabled{opacity:.55;cursor:default}button.primary{background:var(--button);color:#fff;border-color:transparent}button.primary:hover{background:#004daa}small{display:block;font-size:13px;line-height:1.6;font-weight:500;color:var(--muted)}input:not([type=checkbox]){width:100%}input[type=checkbox]{min-height:0;accent-color:var(--blue)}:focus-visible{outline:3px solid var(--blue);outline-offset:2px}button.plain,button.link{background:none;border-color:transparent;color:var(--blue);padding:6px 8px}button.plain:hover,button.link:hover{background:var(--soft)}dialog{background:var(--paper);border:1px solid var(--border);border-radius:18px;color:var(--ink);font:inherit;letter-spacing:normal;line-height:1.6}:host button.account-open{padding:0;width:36px;height:36px;min-height:36px;background:transparent;border:0;color:#242429}:host button.account-open.connected,:host button.account-open:hover{background:#e6efff;color:#004daa}:host button.account-open span{display:none}:host button.account-open.connected:after{content:"";width:7px;height:7px;border-radius:50%;position:absolute;background:#087a55;transform:translate(10px,9px);border:1px solid white}', Gs = document.getElementById("teyvat-account");
if (Gs && !Gs.shadowRoot) {
  const t = Gs.attachShadow({ mode: "open" }), e = document.createElement("style");
  e.textContent = [kv, ...fc.styles || []].join(`
`);
  const n = document.createElement("div");
  t.append(e, n);
  const r = document.createElement("div");
  r.id = "teyvat-account-layer";
  const i = document.createElement("div");
  r.attachShadow({ mode: "open" }).append(e.cloneNode(!0), i);
  for (const o of ["click", "keydown", "keyup", "pointerdown", "wheel"])
    r.addEventListener(o, (a) => a.stopPropagation());
  document.body.append(r), Xf(r.shadowRoot);
  const s = Pp(fc, {
    suggestion: "",
    navigation: !0,
    onLink: (o) => window.dispatchEvent(new CustomEvent("tn-uid", { detail: o })),
    onSessionEnd: () => window.dispatchEvent(new CustomEvent("tn-uid", { detail: "" })),
    portal: i,
    otherApp: "./artifact-lab/"
  }).mount(n);
  window.navigationSync = (o) => s.journeySync(o);
}
