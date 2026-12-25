/*
 * One hand-drawn picture per assessment, shared by the dashboard (index.html) and the tools (tools/*.html).
 * HC_ART[id] = { c: main colour, s: soft ground, svg: inner drawing on a 120x120 board }.
 * hcArt(id) returns the ready <svg>. Pictures are decorative, so they are hidden from screen readers.
 */
(function () {
  'use strict';
  var A = window.HC_ART = {
    activity: { c: '#7A2FA0', s: '#EFE2F6', svg:
      '<path d="M8 96h104" stroke="#cfb2de" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M8 52h15M4 64h13M10 76h9" stroke="#b98fd0" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M29 45c8 5 17 4 23-4 3-4 8-4 11 0l17 19c4 5 10 7 17 8 9 2 13 7 13 15v3H28c-3 0-4-2-4-5 0-14 0-24 5-36z" fill="#8d4bb0"/>' +
      '<path d="M29 45c8 5 17 4 23-4l5-1c-3 16-14 25-32 25 1-8 2-14 4-20z" fill="#6b2a8c"/>' +
      '<path d="M88 66c-2 7-1 13 3 19h19v-2c0-8-4-13-13-15z" fill="#f3e6d2"/>' +
      '<path d="M62 52l9-6M69 60l9-6M76 67l9-5" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M30 78c18 2 34-2 47-12" fill="none" stroke="#d9a94a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M23 84h88c1 7-2 11-8 11H31c-6 0-8-4-8-11z" fill="#fffdf8"/><path d="M23 88h88" stroke="#dcc7e6" stroke-width="2"/>' },
    nutrition: { c: '#4F6B0E', s: '#E9F0D2', svg:
      '<ellipse cx="60" cy="101" rx="36" ry="4" fill="#cdd9a6"/>' +
      '<path d="M38 56c-10-10-9-24-3-32 9 5 14 17 11 32z" fill="#7d9c2c"/><path d="M36 30c3 9 5 17 6 27" stroke="#5c7716" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M50 58c-4-16 2-30 12-36 9 9 11 23 4 36z" fill="#93b33c"/><path d="M61 30v26" stroke="#6d8a1f" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="79" cy="48" r="14" fill="#d4573b"/><path d="M79 35c-2-3-5-4-8-3M79 35c1-3 4-5 7-4M79 35v-6" stroke="#5c7716" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M72 43c1-2 3-4 5-4" stroke="#f0a18d" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      '<circle cx="31" cy="55" r="9" fill="#e6a23c"/><circle cx="31" cy="55" r="5.5" fill="#f5c878"/>' +
      '<path d="M94 58l10-26" stroke="#c39a5b" stroke-width="4" stroke-linecap="round"/><ellipse cx="105" cy="28" rx="5" ry="7.5" transform="rotate(20 105 28)" fill="#c39a5b"/>' +
      '<path d="M16 58h88c0 23-15 40-44 40S16 81 16 58z" fill="#fffdf6"/><path d="M16 58h88c0 4-.4 7-1.400 10H17.400C16.400 65 16 62 16 58z" fill="#d9a94a"/><path d="M46 98h28v4H46z" fill="#e8e2cd"/>' },
    sleep: { c: '#3B4A9E', s: '#DFE4F7', svg:
      '<circle cx="60" cy="52" r="42" fill="#46549f"/>' +
      '<path d="M73 21a28 28 0 1 0 15 44 24 24 0 0 1-15-44z" fill="#f4d58a"/>' +
      '<path d="M82 34l1.800 4.200L88 40l-4.200 1.800L82 46l-1.800-4.200L76 40l4.200-1.800zM35 24l1.200 2.800L39 28l-2.800 1.200L35 32l-1.200-2.800L31 28l2.800-1.200z" fill="#fff"/><circle cx="92" cy="55" r="1.700" fill="#fff"/><circle cx="56" cy="17" r="1.500" fill="#fff"/>' +
      '<path d="M14 80c0-8 7-13 14-11 3-8 15-9 19-1 8-2 13 3 13 10z" fill="#b9c4ee"/>' +
      '<path d="M12 78h96a8 8 0 0 1 8 8v10H4V86a8 8 0 0 1 8-8z" fill="#fffdf8"/><path d="M4 90h112v9H4z" fill="#8493d6"/><rect x="72" y="65" width="35" height="18" rx="9" fill="#eef1fc"/><path d="M10 99v6M110 99v6" stroke="#5b69b4" stroke-width="5" stroke-linecap="round"/>' },
    lifestyle: { c: '#1E6332', s: '#E1EFE3', svg:
      '<path d="M22 88V46a38 38 0 0 1 76 0v42z" fill="#fff8e6"/><circle cx="76" cy="44" r="13" fill="#f0c35d"/>' +
      '<path d="M22 72c14-12 28-10 40-2s24 6 36-3v21H22z" fill="#a9cfaf"/><path d="M22 80c18-6 48-6 76 0v8H22z" fill="#7cb287"/>' +
      '<path d="M22 88V46a38 38 0 0 1 76 0v42M60 8v78" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M22 88V46a38 38 0 0 1 76 0v42" fill="none" stroke="#c9a566" stroke-width="2"/>' +
      '<path d="M12 88h96v7H12z" fill="#c9a566"/>' +
      '<path d="M38 70c-2-12-10-17-19-17 0 11 7 18 19 17zM39 64c0-13 7-20 17-21 2 12-5 21-17 21z" fill="#2f7d47"/><path d="M38 78c0-12 1-20 9-28" stroke="#1E6332" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M27 74h23l-3 15H30z" fill="#cf7a4c"/><path d="M25 71h27v5H25z" fill="#b8643a"/>' +
      '<path d="M68 75h20v7a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" fill="#fffdf8"/><path d="M88 77h3a4 4 0 0 1 0 8h-4" fill="none" stroke="#fffdf8" stroke-width="3"/><path d="M75 70c-2-3 2-4 0-8M82 70c-2-3 2-4 0-8" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/>' },
    mind: { c: '#0F766E', s: '#D9EEEB', svg:
      '<circle cx="60" cy="50" r="36" fill="#f7e6bd"/><circle cx="60" cy="50" r="26" fill="#f3d998"/>' +
      '<path d="M60 26c11 12 14 30 0 50-14-20-11-38 0-50z" fill="#f2a7a0"/>' +
      '<path d="M38 36c14 6 22 20 22 40-17-4-26-20-22-40zM82 36c-14 6-22 20-22 40 17-4 26-20 22-40z" fill="#e88a86"/>' +
      '<path d="M20 53c18-1 32 7 40 23-18 5-35-4-40-23zM100 53c-18-1-32 7-40 23 18 5 35-4 40-23z" fill="#d56f70"/>' +
      '<path d="M12 80c10-5 18-5 26 0s16 5 24 0 16-5 24 0 14 5 22 0v16c0 5-4 8-9 8H21c-5 0-9-3-9-8z" fill="#4fa9a1"/>' +
      '<path d="M22 91c6-3 11-3 16 0s10 3 15 0M67 96c6-3 11-3 16 0s9 3 14 0" stroke="#bfe3df" stroke-width="2.600" fill="none" stroke-linecap="round"/>' },
    diabetes: { c: '#2A6496', s: '#E0ECF7', svg:
      '<rect x="24" y="26" width="50" height="78" rx="17" fill="#3f79ab"/><rect x="24" y="26" width="50" height="72" rx="17" fill="#5b95c6"/>' +
      '<rect x="32" y="36" width="34" height="30" rx="7" fill="#eaf6ee"/><path d="M36 53h6l3-8 5 14 4-9 2 3h6" fill="none" stroke="#1E6332" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="49" cy="81" r="7" fill="#fffdf8"/><circle cx="35" cy="81" r="3" fill="#cfe2f2"/><circle cx="63" cy="81" r="3" fill="#cfe2f2"/>' +
      '<path d="M44 12h10v15H44z" fill="#fffdf8"/><path d="M44 12h10v6H44z" fill="#d9a94a"/>' +
      '<path d="M90 40s16 18 16 31a16 16 0 0 1-32 0c0-13 16-31 16-31z" fill="#c8443c"/><path d="M82 72c0 5 3 8 7 9" stroke="#f2a49d" stroke-width="3.400" fill="none" stroke-linecap="round"/>' },
    bp: { c: '#A8401F', s: '#FBE4DA', svg:
      '<path d="M52 92C28 76 12 61 12 41c0-13 9-22 21-22 8 0 15 4 19 11 4-7 11-11 19-11 12 0 21 9 21 22 0 20-16 35-40 51z" fill="#cf5638"/>' +
      '<path d="M24 41c0-6 4-10 9-11" stroke="#f4b3a1" stroke-width="4.500" fill="none" stroke-linecap="round"/>' +
      '<path d="M13 52h20l6-13 9 26 7-17 4 4h10" fill="none" stroke="#fff" stroke-width="3.800" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M84 98c0 9-9 9-16 7s-16-1-20 2" fill="none" stroke="#7b3a28" stroke-width="3.600" stroke-linecap="round"/>' +
      '<circle cx="85" cy="76" r="24" fill="#7b3a28"/><circle cx="85" cy="76" r="19" fill="#fffdf8"/>' +
      '<path d="M71 82a15 15 0 0 1 7-19" stroke="#5d9c6c" stroke-width="4" fill="none"/><path d="M80 62a15 15 0 0 1 13 1" stroke="#e0b04a" stroke-width="4" fill="none"/><path d="M95 65a15 15 0 0 1 4 17" stroke="#cf5638" stroke-width="4" fill="none"/>' +
      '<path d="M85 77l-6-10" stroke="#2B1511" stroke-width="3" stroke-linecap="round"/><circle cx="85" cy="77" r="3.400" fill="#2B1511"/>' },
    oral: { c: '#0B6E92', s: '#D8EDF6', svg:
      '<path d="M52 33c-12-10-34-5-34 15 0 12 5 18 7 29 2 12 4 23 11 23 8 0 7-24 16-24s8 24 16 24c7 0 9-11 11-23 2-11 7-17 7-29 0-20-22-25-34-15z" fill="#fffdf8"/>' +
      '<path d="M86 48c0 12-5 18-7 29-2 12-4 23-11 23-3 0-5-4-6-8 9-9 14-32 13-60 7 3 11 8 11 16z" fill="#dcecf3"/>' +
      '<path d="M27 48c0-6 4-10 9-11" stroke="#a9d5e6" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M36 62c5 6 15 6 20 0" stroke="#0B6E92" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="37" cy="53" r="2.400" fill="#0B6E92"/><circle cx="55" cy="53" r="2.400" fill="#0B6E92"/>' +
      '<g transform="rotate(18 94 60)"><rect x="90" y="16" width="9" height="90" rx="4.500" fill="#2f9bbd"/><rect x="90" y="70" width="9" height="36" rx="4.500" fill="#0B6E92"/><path d="M79 18h11v24H79z" fill="#f2c25b"/><path d="M79 24h11M79 30h11M79 36h11" stroke="#fff" stroke-width="2"/></g>' +
      '<path d="M22 14l1.800 4.200L28 20l-4.200 1.800L22 26l-1.800-4.200L16 20l4.200-1.800z" fill="#f2c25b"/>' },
    reproductive: { c: '#8E2447', s: '#F8E1E8', svg:
      '<path d="M60 104V62" stroke="#5b8a5f" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M60 92c-16 2-25-6-28-19 15-1 26 5 28 19zM60 86c14 1 23-6 26-17-14-1-24 4-26 17z" fill="#7dab80"/>' +
      '<path d="M60 72C36 72 28 54 31 28c10 2 17 8 20 15 1-11 4-19 9-26 5 7 8 15 9 26 3-7 10-13 20-15 3 26-5 44-29 44z" fill="#c4486f"/>' +
      '<path d="M60 72c-13-7-16-30 0-55 16 25 13 48 0 55z" fill="#e58aa5"/><path d="M60 72C42 71 32 58 31 28c14 10 25 24 29 44z" fill="#d3668a"/>' +
      '<path d="M18 36l1.600 3.800L23.400 41.400 19.600 43 18 46.800 16.400 43 12.600 41.400l3.800-1.600zM102 50l1.400 3.200 3.200 1.400-3.200 1.400-1.400 3.200-1.400-3.200-3.200-1.400 3.200-1.400z" fill="#d9a94a"/>' },
    ageing: { c: '#A35A00', s: '#FAE8CB', svg:
      '<path d="M12 104c0-20 9-31 25-31s25 11 25 31z" fill="#3f7a63"/><path d="M30 73h14l-7 12z" fill="#fffdf8"/>' +
      '<path d="M20 44c0-12 7-20 17-20s17 8 17 20v6H20z" fill="#e9e4da"/><circle cx="37" cy="51" r="16" fill="#f0c39c"/><path d="M21 46c2-10 8-14 16-14s14 4 16 14c-10-1-14-4-17-8-3 5-8 8-15 8z" fill="#e9e4da"/>' +
      '<circle cx="31" cy="53" r="4.600" fill="none" stroke="#6b5236" stroke-width="1.800"/><circle cx="43" cy="53" r="4.600" fill="none" stroke="#6b5236" stroke-width="1.800"/><path d="M35.600 53h2.800" stroke="#6b5236" stroke-width="1.800"/><path d="M32 61c3 2.600 7 2.600 10 0" stroke="#9c5a3c" stroke-width="2.200" fill="none" stroke-linecap="round"/>' +
      '<path d="M58 104c0-20 9-31 25-31s25 11 25 31z" fill="#cf7a4c"/><path d="M74 74c3 7 15 7 18 0" stroke="#f6dcae" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="83" cy="25" r="9" fill="#d5cfc4"/><circle cx="83" cy="47" r="19" fill="#d5cfc4"/><circle cx="83" cy="52" r="15" fill="#f3cba8"/><path d="M68 50c1-10 7-15 15-15s14 5 15 15c-9-1-15-4-18-9-2 5-6 8-12 9z" fill="#e4dfd5"/>' +
      '<circle cx="77.500" cy="54" r="1.800" fill="#5a3b28"/><circle cx="88.500" cy="54" r="1.800" fill="#5a3b28"/><path d="M78 60.500c3 2.600 7 2.600 10 0" stroke="#9c5a3c" stroke-width="2.200" fill="none" stroke-linecap="round"/>' }
  };
  window.hcArt = function (id, cls) {
    var a = A[id];
    return a ? '<svg class="' + (cls || 'art') + '" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + a.svg + '</svg>' : '';
  };
})();
