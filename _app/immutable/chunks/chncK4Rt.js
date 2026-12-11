import"./DsnmJJEf.js";import{p as B,g as T,a as U,h as V,n as Y,b as u,c as E,A as Z,f as y,H as ee,d as a,r as t,s as p,F as P,C as ae,B as s,t as _,e as j,$ as te}from"./JWs-7FPz.js";import{s as re,r as se,i as I}from"./DlSztwT-.js";import{I as ne,e as W,i as z,b as C,s as o}from"./IL7N1Jt-.js";import{p as le}from"./lRUrsZV1.js";import{a as oe}from"./Cx_mF8_e.js";import{X as ie}from"./B_iH8KzI.js";function ce(v,l){B(l,!0);/**
 * @license @lucide/svelte v0.545.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2025.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The MIT License (MIT) (for portions derived from Feather)
 *
 * Copyright (c) 2013-2023 Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */let b=se(l,["$$slots","$$events","$$legacy"]);const n=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];ne(v,re({name:"menu"},()=>b,{get iconNode(){return n},children:(h,A)=>{var c=T(),f=U(c);V(f,()=>l.children??Y),u(h,c)},$$slots:{default:!0}})),E()}var de=y('<li><a class="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg aria-[current=page]:text-fg aria-[current=page]:bg-surface-2"> </a></li>'),fe=(v,l)=>P(l,!s(l)),me=y('<li><a class="flex min-h-12 items-center border-b border-line/60 text-base text-muted hover:text-fg aria-[current=page]:text-accent"> </a></li>'),pe=y('<nav id="mobile-nav" aria-label="Main" class="border-t border-line bg-bg md:hidden"><ul class="container-page flex flex-col py-2"><!> <li class="py-3"><a class="btn btn-secondary w-full">Download résumé (PDF)</a></li></ul></nav>'),ue=y('<header class="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70"><div class="container-page flex h-16 items-center justify-between gap-4"><a href="/" class="-ml-1 inline-flex min-h-11 items-center px-1 font-mono text-sm font-semibold tracking-tight text-fg hover:text-accent"> </a> <nav aria-label="Main" class="hidden md:block"><ul class="flex items-center gap-1"><!> <li class="ml-2"><a class="btn btn-secondary !min-h-9 !px-3 !py-1.5 text-sm">Résumé</a></li></ul></nav> <button type="button" class="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-fg hover:bg-surface-2 md:hidden" aria-controls="mobile-nav"><!></button></div> <!></header>');function we(v,l){B(l,!0);const b=[{href:"/",label:"Home"},{href:"/my-projects",label:"Projects"},{href:"/consulting",label:"Consulting"},{href:"/blog",label:"Writing"},{href:"/contact",label:"Contact"}];let n=ae(!1);oe(()=>{P(n,!1)});function h(e){const r=le.url.pathname;return e==="/"?r==="/":r===e||r.startsWith(e+"/")}function A(e){e.key==="Escape"&&P(n,!1)}var c=ue();ee("keydown",te,A);var f=a(c),w=a(f),K=a(w,!0);t(w);var k=p(w,2),D=a(k),F=a(D);W(F,17,()=>b,z,(e,r)=>{var d=de(),i=a(d),g=a(i,!0);t(i),t(d),_(M=>{o(i,"href",s(r).href),o(i,"aria-current",M),j(g,s(r).label)},[()=>h(s(r).href)?"page":void 0]),u(e,d)});var H=p(F,2),O=a(H);t(H),t(D),t(k);var m=p(k,2);m.__click=[fe,n];var R=a(m);{var X=e=>{ie(e,{class:"h-5 w-5"})},q=e=>{ce(e,{class:"h-5 w-5"})};I(R,e=>{s(n)?e(X):e(q,!1)})}t(m),t(f);var G=p(f,2);{var J=e=>{var r=pe(),d=a(r),i=a(d);W(i,17,()=>b,z,(L,$)=>{var N=me(),x=a(N),Q=a(x,!0);t(x),t(N),_(S=>{o(x,"href",s($).href),o(x,"aria-current",S),j(Q,s($).label)},[()=>h(s($).href)?"page":void 0]),u(L,N)});var g=p(i,2),M=a(g);t(g),t(d),t(r),_(()=>o(M,"href",C.resume)),u(e,r)};I(G,e=>{s(n)&&e(J)})}t(c),_(()=>{j(K,C.name),o(O,"href",C.resume),o(m,"aria-expanded",s(n)),o(m,"aria-label",s(n)?"Close menu":"Open menu")}),u(v,c),E()}Z(["click"]);export{we as N};
