function e(e) {
	return e.trim().toLowerCase().replace(/\.$/, "").replace(/:\d+$/, "");
}
function t(t, n) {
	let r = e(t), i = e(n);
	return r === i || r.endsWith(`.${i}`);
}
function n(e) {
	return t(e, "bailuhub.cn") ? "baidu" : t(e, "bailuhub.com") ? "ga4" : "none";
}
//#endregion
//#region ../../../../../Volumes/BailuHub/Projects/BYS/Source/bys-sites/src/analytics-consent.mjs
var r = /^\/(?:(?:en|zh-cn|zh-tw|fr|de|es|ja)(?:\/learn(?:\/(?:first-lesson|getting-started|launch-faq))?)?\/?)?$/, i = /^(?:|#|#s[0-4]|#ask|#product|#app-preview|#user-guides|#topic-(?:start|chat|controls|ipad|settings))$/;
function a(e, t = "", n = "") {
	if (!(r.test(e) || /^\/(?:en|zh-cn)\/learn\/(?:3d-practice|practice-at-home|beginner-mistakes|whole-body-coordination)\/?$/.test(e) || /^\/(?:en|zh-cn|zh-tw)\/guide(?:\/(?:first-practice|first-chat|voice-controls|gesture-menu|model-turns|step-away-resume|practice-notes|ipad-first-practice|ipad-practice|ipad-back-to-chat|voice-preferences|language-settings))?\/?$/.test(e)) || !i.test(n)) return !1;
	let a = new URLSearchParams(t), o = /* @__PURE__ */ new Set();
	for (let [e, t] of a) {
		if (!/^(?:utm_source|utm_medium|utm_campaign|utm_content|utm_term)$/.test(e) || o.has(e) || !/^[a-zA-Z0-9_-]{1,64}$/.test(t)) return !1;
		o.add(e);
	}
	return !0;
}
//#endregion
//#region ../../../../../Volumes/BailuHub/Projects/BYS/Source/bys-sites/src/analytics.ts
var o = !1, s = !1;
function c() {
	return a(location.pathname, location.search, location.hash);
}
function l(e, t = 80) {
	return e.replace(/\s+/g, " ").trim().slice(0, t);
}
function u(e, t) {
	if (document.getElementById(e)) return;
	let n = document.createElement("script");
	n.id = e, n.async = !0, n.src = t, n.referrerPolicy = e === "bys-baidu-analytics" ? "origin" : "no-referrer";
	let r = document.documentElement.dataset;
	r.analyticsLoadState = "loading", r.analyticsWasLoaded = "false";
	let i = window.setTimeout(() => {
		r.analyticsLoadState = "timed-out";
	}, 12e3), a = (e) => {
		window.clearTimeout(i), r.analyticsLoadState = e, r.analyticsWasLoaded = String(e === "loaded");
	};
	n.onload = () => a("loaded"), n.onerror = () => a("failed"), document.head.appendChild(n), r.analyticsScriptInserted = "true";
}
function d() {
	let e = "G-SDM8RB0M6N";
	return /^G-[A-Z0-9]+$/.test(e) ? e : null;
}
function f() {
	let e = { page_referrer: "" };
	try {
		let t = new URL(window.__bailuLanguageArrivalOrigin || document.referrer);
		(t.protocol === "https:" || t.protocol === "http:") && (e.page_referrer = t.origin);
	} catch {}
	let t = new URLSearchParams(location.search);
	for (let [n, r] of Object.entries({
		utm_source: "campaign_source",
		utm_medium: "campaign_medium",
		utm_campaign: "campaign_name",
		utm_content: "campaign_content",
		utm_term: "campaign_term"
	})) {
		let i = t.get(n);
		i && (e[r] = i);
	}
	return e;
}
function p(e) {
	return (...t) => {
		o && c() && e(...t);
	};
}
function m(e, t) {
	let n = /* @__PURE__ */ new Set();
	window.addEventListener("scroll", () => {
		let t = document.documentElement.scrollHeight - window.innerHeight;
		if (t <= 0) return;
		let r = Math.min(100, Math.round(window.scrollY / t * 100));
		for (let t of [
			25,
			50,
			75,
			100
		]) r >= t && !n.has(t) && (n.add(t), e("engagement", "scroll_depth", `${t}%`, t));
	}, { passive: !0 }), document.addEventListener("click", (n) => {
		if (!(n.target instanceof Element)) return;
		let r = n.target.closest("a,button");
		if (!(!r || r.closest("[data-analytics-exclude]"))) {
			if (r instanceof HTMLAnchorElement) try {
				let n = new URL(r.href);
				if (n.protocol === "https:" && n.hostname === "apps.apple.com" && /\/id6824493452\/?$/.test(n.pathname)) {
					if (t === "baidu") {
						let t = r.getAttribute("data-download-placement") || (r.closest("header") ? "header" : r.closest("#download") ? "download" : r.closest(".hero") ? "hero" : "page");
						e("download", "app_store", l(location.hostname + location.pathname + " · " + t));
					}
					return;
				}
			} catch {}
			e(r instanceof HTMLAnchorElement ? "navigation" : "interaction", "click", l(r.getAttribute("aria-label") || r.textContent || "unlabelled"));
		}
	});
}
function h() {
	let e = n(location.hostname);
	if (!c()) return document.documentElement.dataset.analyticsProvider = "none", "none";
	if (o || e === "none") return e;
	if (document.readyState === "loading") return s || (s = !0, document.addEventListener("DOMContentLoaded", () => {
		window.setTimeout(() => {
			s && (s = !1, h());
		}, 0);
	}, { once: !0 })), e;
	let t = e === "ga4" ? f() : {};
	if (location.search) {
		window.dispatchEvent(new Event("bailu:before-analytics"));
		try {
			history.replaceState(history.state, "", location.pathname + location.hash);
		} catch {
			return document.documentElement.dataset.analyticsLoadState = "url-cleanup-failed", "none";
		}
		if (location.search) return "none";
	}
	document.documentElement.dataset.analyticsProvider = e;
	let r = null;
	if (e === "baidu") window._hmt = [], r = p((e, t, n, r) => window._hmt?.push([
		"_trackEvent",
		l(e),
		l(t),
		l(n || ""),
		r
	])), window.trackBaiduEvent = r, o = !0, u("bys-baidu-analytics", "https://hm.baidu.com/hm.js?5e5c9bf6e3de833aebc90740fd648c45");
	else if (e === "ga4") {
		let n = d();
		if (!n) return document.documentElement.dataset.analyticsProvider = "ga4-unconfigured", e;
		window[`ga-disable-${n}`] = !1, window.dataLayer = [], window.gtag = function(...e) {
			o && c() && window.dataLayer?.push(arguments);
		}, o = !0, window.gtag("js", /* @__PURE__ */ new Date());
		let i = {
			page_location: location.origin + location.pathname,
			...t,
			page_title: document.title
		};
		window.gtag("config", n, {
			...i,
			send_page_view: !1,
			allow_google_signals: !1,
			allow_ad_personalization_signals: !1
		}), window.gtag("event", "page_view", i), r = p((e, t, n, r) => window.gtag?.("event", l(t, 40).toLowerCase().replace(/[^a-z0-9_]/g, "_"), {
			event_category: l(e),
			event_label: l(n || ""),
			value: r
		})), u("bys-google-analytics", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(n)}`);
	}
	return r && (window.trackEvent = r, m(r, e)), e;
}
//#endregion
//#region ../../../../../Volumes/BailuHub/Projects/BYS/Source/bys-sites/src/main-analytics.ts
h();
//#endregion
