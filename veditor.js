import { t as e } from "./rolldown-runtime-BMBA7GOT.js";
import { $ as t, A as n, At as r, B as i, Bt as a, Ct as o, D as s, Dt as c, E as l, Et as u, G as d, Gt as f, H as p, Ht as m, I as h, It as g, J as _, L as v, Lt as y, M as b, Mt as x, N as S, O as C, Ot as w, P as T, Pt as E, Q as D, R as ee, Rt as O, S as te, St as k, T as ne, Tt as re, U as A, Ut as ie, V as j, Vt as ae, W as M, Wt as oe, X as N, Y as P, Z as se, _ as ce, _t as le, a as ue, at as de, bt as fe, c as pe, d as me, dt as he, et as F, f as ge, ft as _e, g as ve, ht as ye, it as be, j as xe, jt as Se, k as Ce, kt as we, l as I, lt as Te, mt as Ee, nt as De, o as L, ot as Oe, p as R, pt as ke, q as Ae, rt as je, st as Me, tt as z, u as Ne, ut as B, vt as V, w as Pe, wt as Fe, x as H, y as Ie, yt as Le, z as Re, zt as ze } from "./dist-CerHWlbE.js";
import { i as Be, n as Ve, o as He, r as Ue, t as We } from "./dist-MIz4uex2.js";
import { n as Ge, r as Ke } from "./dist-D0DVmSi1.js";
// node_modules/@replit/codemirror-vim-core/vim.js
function qe(e) {
	var t = e.Pos;
	function n(e, t, n) {
		if (t.line === n.line && t.ch >= n.ch - 1) {
			var r = e.getLine(t.line).charCodeAt(t.ch);
			55296 <= r && r <= 55551 && (n.ch += 1);
		}
		return {
			start: t,
			end: n
		};
	}
	var r = [
		{
			keys: "<Left>",
			type: "keyToKey",
			toKeys: "h"
		},
		{
			keys: "<Right>",
			type: "keyToKey",
			toKeys: "l"
		},
		{
			keys: "<Up>",
			type: "keyToKey",
			toKeys: "k"
		},
		{
			keys: "<Down>",
			type: "keyToKey",
			toKeys: "j"
		},
		{
			keys: "g<Up>",
			type: "keyToKey",
			toKeys: "gk"
		},
		{
			keys: "g<Down>",
			type: "keyToKey",
			toKeys: "gj"
		},
		{
			keys: "<Space>",
			type: "keyToKey",
			toKeys: "l"
		},
		{
			keys: "<BS>",
			type: "keyToKey",
			toKeys: "h"
		},
		{
			keys: "<Del>",
			type: "keyToKey",
			toKeys: "x"
		},
		{
			keys: "<C-Space>",
			type: "keyToKey",
			toKeys: "W"
		},
		{
			keys: "<C-BS>",
			type: "keyToKey",
			toKeys: "B"
		},
		{
			keys: "<S-Space>",
			type: "keyToKey",
			toKeys: "w"
		},
		{
			keys: "<S-BS>",
			type: "keyToKey",
			toKeys: "b"
		},
		{
			keys: "<C-n>",
			type: "keyToKey",
			toKeys: "j"
		},
		{
			keys: "<C-p>",
			type: "keyToKey",
			toKeys: "k"
		},
		{
			keys: "<C-[>",
			type: "keyToKey",
			toKeys: "<Esc>"
		},
		{
			keys: "<C-c>",
			type: "keyToKey",
			toKeys: "<Esc>"
		},
		{
			keys: "<C-[>",
			type: "keyToKey",
			toKeys: "<Esc>",
			context: "insert"
		},
		{
			keys: "<C-c>",
			type: "keyToKey",
			toKeys: "<Esc>",
			context: "insert"
		},
		{
			keys: "<C-Esc>",
			type: "keyToKey",
			toKeys: "<Esc>"
		},
		{
			keys: "<C-Esc>",
			type: "keyToKey",
			toKeys: "<Esc>",
			context: "insert"
		},
		{
			keys: "s",
			type: "keyToKey",
			toKeys: "cl",
			context: "normal"
		},
		{
			keys: "s",
			type: "keyToKey",
			toKeys: "c",
			context: "visual"
		},
		{
			keys: "S",
			type: "keyToKey",
			toKeys: "cc",
			context: "normal"
		},
		{
			keys: "S",
			type: "keyToKey",
			toKeys: "VdO",
			context: "visual"
		},
		{
			keys: "<Home>",
			type: "keyToKey",
			toKeys: "0"
		},
		{
			keys: "<End>",
			type: "keyToKey",
			toKeys: "$"
		},
		{
			keys: "<PageUp>",
			type: "keyToKey",
			toKeys: "<C-b>"
		},
		{
			keys: "<PageDown>",
			type: "keyToKey",
			toKeys: "<C-f>"
		},
		{
			keys: "<CR>",
			type: "keyToKey",
			toKeys: "j^",
			context: "normal"
		},
		{
			keys: "<Ins>",
			type: "keyToKey",
			toKeys: "i",
			context: "normal"
		},
		{
			keys: "<Ins>",
			type: "action",
			action: "toggleOverwrite",
			context: "insert"
		},
		{
			keys: "H",
			type: "motion",
			motion: "moveToTopLine",
			motionArgs: {
				linewise: !0,
				toJumplist: !0
			}
		},
		{
			keys: "M",
			type: "motion",
			motion: "moveToMiddleLine",
			motionArgs: {
				linewise: !0,
				toJumplist: !0
			}
		},
		{
			keys: "L",
			type: "motion",
			motion: "moveToBottomLine",
			motionArgs: {
				linewise: !0,
				toJumplist: !0
			}
		},
		{
			keys: "h",
			type: "motion",
			motion: "moveByCharacters",
			motionArgs: { forward: !1 }
		},
		{
			keys: "l",
			type: "motion",
			motion: "moveByCharacters",
			motionArgs: { forward: !0 }
		},
		{
			keys: "j",
			type: "motion",
			motion: "moveByLines",
			motionArgs: {
				forward: !0,
				linewise: !0
			}
		},
		{
			keys: "k",
			type: "motion",
			motion: "moveByLines",
			motionArgs: {
				forward: !1,
				linewise: !0
			}
		},
		{
			keys: "gj",
			type: "motion",
			motion: "moveByDisplayLines",
			motionArgs: { forward: !0 }
		},
		{
			keys: "gk",
			type: "motion",
			motion: "moveByDisplayLines",
			motionArgs: { forward: !1 }
		},
		{
			keys: "w",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !0,
				wordEnd: !1
			}
		},
		{
			keys: "W",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !0,
				wordEnd: !1,
				bigWord: !0
			}
		},
		{
			keys: "e",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !0,
				wordEnd: !0,
				inclusive: !0
			}
		},
		{
			keys: "E",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !0,
				wordEnd: !0,
				bigWord: !0,
				inclusive: !0
			}
		},
		{
			keys: "b",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !1,
				wordEnd: !1
			}
		},
		{
			keys: "B",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !1,
				wordEnd: !1,
				bigWord: !0
			}
		},
		{
			keys: "ge",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !1,
				wordEnd: !0,
				inclusive: !0
			}
		},
		{
			keys: "gE",
			type: "motion",
			motion: "moveByWords",
			motionArgs: {
				forward: !1,
				wordEnd: !0,
				bigWord: !0,
				inclusive: !0
			}
		},
		{
			keys: "{",
			type: "motion",
			motion: "moveByParagraph",
			motionArgs: {
				forward: !1,
				toJumplist: !0
			}
		},
		{
			keys: "}",
			type: "motion",
			motion: "moveByParagraph",
			motionArgs: {
				forward: !0,
				toJumplist: !0
			}
		},
		{
			keys: "(",
			type: "motion",
			motion: "moveBySentence",
			motionArgs: { forward: !1 }
		},
		{
			keys: ")",
			type: "motion",
			motion: "moveBySentence",
			motionArgs: { forward: !0 }
		},
		{
			keys: "<C-f>",
			type: "motion",
			motion: "moveByPage",
			motionArgs: { forward: !0 }
		},
		{
			keys: "<C-b>",
			type: "motion",
			motion: "moveByPage",
			motionArgs: { forward: !1 }
		},
		{
			keys: "<C-d>",
			type: "motion",
			motion: "moveByScroll",
			motionArgs: {
				forward: !0,
				explicitRepeat: !0
			}
		},
		{
			keys: "<C-u>",
			type: "motion",
			motion: "moveByScroll",
			motionArgs: {
				forward: !1,
				explicitRepeat: !0
			}
		},
		{
			keys: "gg",
			type: "motion",
			motion: "moveToLineOrEdgeOfDocument",
			motionArgs: {
				forward: !1,
				explicitRepeat: !0,
				linewise: !0,
				toJumplist: !0
			}
		},
		{
			keys: "G",
			type: "motion",
			motion: "moveToLineOrEdgeOfDocument",
			motionArgs: {
				forward: !0,
				explicitRepeat: !0,
				linewise: !0,
				toJumplist: !0
			}
		},
		{
			keys: "g$",
			type: "motion",
			motion: "moveToEndOfDisplayLine"
		},
		{
			keys: "g^",
			type: "motion",
			motion: "moveToStartOfDisplayLine"
		},
		{
			keys: "g0",
			type: "motion",
			motion: "moveToStartOfDisplayLine"
		},
		{
			keys: "0",
			type: "motion",
			motion: "moveToStartOfLine"
		},
		{
			keys: "^",
			type: "motion",
			motion: "moveToFirstNonWhiteSpaceCharacter"
		},
		{
			keys: "+",
			type: "motion",
			motion: "moveByLines",
			motionArgs: {
				forward: !0,
				toFirstChar: !0
			}
		},
		{
			keys: "-",
			type: "motion",
			motion: "moveByLines",
			motionArgs: {
				forward: !1,
				toFirstChar: !0
			}
		},
		{
			keys: "_",
			type: "motion",
			motion: "moveByLines",
			motionArgs: {
				forward: !0,
				toFirstChar: !0,
				repeatOffset: -1
			}
		},
		{
			keys: "$",
			type: "motion",
			motion: "moveToEol",
			motionArgs: { inclusive: !0 }
		},
		{
			keys: "%",
			type: "motion",
			motion: "moveToMatchedSymbol",
			motionArgs: {
				inclusive: !0,
				toJumplist: !0
			}
		},
		{
			keys: "f<character>",
			type: "motion",
			motion: "moveToCharacter",
			motionArgs: {
				forward: !0,
				inclusive: !0
			}
		},
		{
			keys: "F<character>",
			type: "motion",
			motion: "moveToCharacter",
			motionArgs: { forward: !1 }
		},
		{
			keys: "t<character>",
			type: "motion",
			motion: "moveTillCharacter",
			motionArgs: {
				forward: !0,
				inclusive: !0
			}
		},
		{
			keys: "T<character>",
			type: "motion",
			motion: "moveTillCharacter",
			motionArgs: { forward: !1 }
		},
		{
			keys: ";",
			type: "motion",
			motion: "repeatLastCharacterSearch",
			motionArgs: { forward: !0 }
		},
		{
			keys: ",",
			type: "motion",
			motion: "repeatLastCharacterSearch",
			motionArgs: { forward: !1 }
		},
		{
			keys: "'<register>",
			type: "motion",
			motion: "goToMark",
			motionArgs: {
				toJumplist: !0,
				linewise: !0
			}
		},
		{
			keys: "`<register>",
			type: "motion",
			motion: "goToMark",
			motionArgs: { toJumplist: !0 }
		},
		{
			keys: "]`",
			type: "motion",
			motion: "jumpToMark",
			motionArgs: { forward: !0 }
		},
		{
			keys: "[`",
			type: "motion",
			motion: "jumpToMark",
			motionArgs: { forward: !1 }
		},
		{
			keys: "]'",
			type: "motion",
			motion: "jumpToMark",
			motionArgs: {
				forward: !0,
				linewise: !0
			}
		},
		{
			keys: "['",
			type: "motion",
			motion: "jumpToMark",
			motionArgs: {
				forward: !1,
				linewise: !0
			}
		},
		{
			keys: "]p",
			type: "action",
			action: "paste",
			isEdit: !0,
			actionArgs: {
				after: !0,
				isEdit: !0,
				matchIndent: !0
			}
		},
		{
			keys: "[p",
			type: "action",
			action: "paste",
			isEdit: !0,
			actionArgs: {
				after: !1,
				isEdit: !0,
				matchIndent: !0
			}
		},
		{
			keys: "]<character>",
			type: "motion",
			motion: "moveToSymbol",
			motionArgs: {
				forward: !0,
				toJumplist: !0
			}
		},
		{
			keys: "[<character>",
			type: "motion",
			motion: "moveToSymbol",
			motionArgs: {
				forward: !1,
				toJumplist: !0
			}
		},
		{
			keys: "|",
			type: "motion",
			motion: "moveToColumn"
		},
		{
			keys: "o",
			type: "motion",
			motion: "moveToOtherHighlightedEnd",
			context: "visual"
		},
		{
			keys: "O",
			type: "motion",
			motion: "moveToOtherHighlightedEnd",
			motionArgs: { sameLine: !0 },
			context: "visual"
		},
		{
			keys: "d",
			type: "operator",
			operator: "delete"
		},
		{
			keys: "y",
			type: "operator",
			operator: "yank"
		},
		{
			keys: "c",
			type: "operator",
			operator: "change"
		},
		{
			keys: "=",
			type: "operator",
			operator: "indentAuto"
		},
		{
			keys: ">",
			type: "operator",
			operator: "indent",
			operatorArgs: { indentRight: !0 }
		},
		{
			keys: "<",
			type: "operator",
			operator: "indent",
			operatorArgs: { indentRight: !1 }
		},
		{
			keys: "g~",
			type: "operator",
			operator: "changeCase"
		},
		{
			keys: "gu",
			type: "operator",
			operator: "changeCase",
			operatorArgs: { toLower: !0 },
			isEdit: !0
		},
		{
			keys: "gU",
			type: "operator",
			operator: "changeCase",
			operatorArgs: { toLower: !1 },
			isEdit: !0
		},
		{
			keys: "gc",
			type: "operator",
			operator: "toggleComment",
			isEdit: !0
		},
		{
			keys: "n",
			type: "motion",
			motion: "findNext",
			motionArgs: {
				forward: !0,
				toJumplist: !0
			}
		},
		{
			keys: "N",
			type: "motion",
			motion: "findNext",
			motionArgs: {
				forward: !1,
				toJumplist: !0
			}
		},
		{
			keys: "gn",
			type: "motion",
			motion: "findAndSelectNextInclusive",
			motionArgs: { forward: !0 }
		},
		{
			keys: "gN",
			type: "motion",
			motion: "findAndSelectNextInclusive",
			motionArgs: { forward: !1 }
		},
		{
			keys: "gq",
			type: "operator",
			operator: "hardWrap"
		},
		{
			keys: "gw",
			type: "operator",
			operator: "hardWrap",
			operatorArgs: { keepCursor: !0 }
		},
		{
			keys: "g?",
			type: "operator",
			operator: "rot13"
		},
		{
			keys: "x",
			type: "operatorMotion",
			operator: "delete",
			motion: "moveByCharacters",
			motionArgs: { forward: !0 },
			operatorMotionArgs: { visualLine: !1 }
		},
		{
			keys: "X",
			type: "operatorMotion",
			operator: "delete",
			motion: "moveByCharacters",
			motionArgs: { forward: !1 },
			operatorMotionArgs: { visualLine: !0 }
		},
		{
			keys: "D",
			type: "operatorMotion",
			operator: "delete",
			motion: "moveToEol",
			motionArgs: { inclusive: !0 },
			context: "normal"
		},
		{
			keys: "D",
			type: "operator",
			operator: "delete",
			operatorArgs: { linewise: !0 },
			context: "visual"
		},
		{
			keys: "Y",
			type: "operatorMotion",
			operator: "yank",
			motion: "expandToLine",
			motionArgs: { linewise: !0 },
			context: "normal"
		},
		{
			keys: "Y",
			type: "operator",
			operator: "yank",
			operatorArgs: { linewise: !0 },
			context: "visual"
		},
		{
			keys: "C",
			type: "operatorMotion",
			operator: "change",
			motion: "moveToEol",
			motionArgs: { inclusive: !0 },
			context: "normal"
		},
		{
			keys: "C",
			type: "operator",
			operator: "change",
			operatorArgs: { linewise: !0 },
			context: "visual"
		},
		{
			keys: "~",
			type: "operatorMotion",
			operator: "changeCase",
			motion: "moveByCharacters",
			motionArgs: { forward: !0 },
			operatorArgs: { shouldMoveCursor: !0 },
			context: "normal"
		},
		{
			keys: "~",
			type: "operator",
			operator: "changeCase",
			context: "visual"
		},
		{
			keys: "<C-u>",
			type: "operatorMotion",
			operator: "delete",
			motion: "moveToStartOfLine",
			context: "insert"
		},
		{
			keys: "<C-w>",
			type: "operatorMotion",
			operator: "delete",
			motion: "moveByWords",
			motionArgs: {
				forward: !1,
				wordEnd: !1
			},
			context: "insert"
		},
		{
			keys: "<C-w>",
			type: "idle",
			context: "normal"
		},
		{
			keys: "<C-i>",
			type: "action",
			action: "jumpListWalk",
			actionArgs: { forward: !0 }
		},
		{
			keys: "<C-o>",
			type: "action",
			action: "jumpListWalk",
			actionArgs: { forward: !1 }
		},
		{
			keys: "<C-e>",
			type: "action",
			action: "scroll",
			actionArgs: {
				forward: !0,
				linewise: !0
			}
		},
		{
			keys: "<C-y>",
			type: "action",
			action: "scroll",
			actionArgs: {
				forward: !1,
				linewise: !0
			}
		},
		{
			keys: "a",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "charAfter" },
			context: "normal"
		},
		{
			keys: "A",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "eol" },
			context: "normal"
		},
		{
			keys: "A",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "endOfSelectedArea" },
			context: "visual"
		},
		{
			keys: "i",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "inplace" },
			context: "normal"
		},
		{
			keys: "gi",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "lastEdit" },
			context: "normal"
		},
		{
			keys: "I",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "firstNonBlank" },
			context: "normal"
		},
		{
			keys: "gI",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "bol" },
			context: "normal"
		},
		{
			keys: "I",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { insertAt: "startOfSelectedArea" },
			context: "visual"
		},
		{
			keys: "o",
			type: "action",
			action: "newLineAndEnterInsertMode",
			isEdit: !0,
			interlaceInsertRepeat: !0,
			actionArgs: { after: !0 },
			context: "normal"
		},
		{
			keys: "O",
			type: "action",
			action: "newLineAndEnterInsertMode",
			isEdit: !0,
			interlaceInsertRepeat: !0,
			actionArgs: { after: !1 },
			context: "normal"
		},
		{
			keys: "v",
			type: "action",
			action: "toggleVisualMode"
		},
		{
			keys: "V",
			type: "action",
			action: "toggleVisualMode",
			actionArgs: { linewise: !0 }
		},
		{
			keys: "<C-v>",
			type: "action",
			action: "toggleVisualMode",
			actionArgs: { blockwise: !0 }
		},
		{
			keys: "<C-q>",
			type: "action",
			action: "toggleVisualMode",
			actionArgs: { blockwise: !0 }
		},
		{
			keys: "gv",
			type: "action",
			action: "reselectLastSelection"
		},
		{
			keys: "J",
			type: "action",
			action: "joinLines",
			isEdit: !0
		},
		{
			keys: "gJ",
			type: "action",
			action: "joinLines",
			actionArgs: { keepSpaces: !0 },
			isEdit: !0
		},
		{
			keys: "p",
			type: "action",
			action: "paste",
			isEdit: !0,
			actionArgs: {
				after: !0,
				isEdit: !0
			}
		},
		{
			keys: "P",
			type: "action",
			action: "paste",
			isEdit: !0,
			actionArgs: {
				after: !1,
				isEdit: !0
			}
		},
		{
			keys: "r<character>",
			type: "action",
			action: "replace",
			isEdit: !0
		},
		{
			keys: "@<register>",
			type: "action",
			action: "replayMacro"
		},
		{
			keys: "q<register>",
			type: "action",
			action: "enterMacroRecordMode"
		},
		{
			keys: "R",
			type: "action",
			action: "enterInsertMode",
			isEdit: !0,
			actionArgs: { replace: !0 },
			context: "normal"
		},
		{
			keys: "R",
			type: "operator",
			operator: "change",
			operatorArgs: {
				linewise: !0,
				fullLine: !0
			},
			context: "visual",
			exitVisualBlock: !0
		},
		{
			keys: "u",
			type: "action",
			action: "undo",
			context: "normal"
		},
		{
			keys: "u",
			type: "operator",
			operator: "changeCase",
			operatorArgs: { toLower: !0 },
			context: "visual",
			isEdit: !0
		},
		{
			keys: "U",
			type: "operator",
			operator: "changeCase",
			operatorArgs: { toLower: !1 },
			context: "visual",
			isEdit: !0
		},
		{
			keys: "<C-r>",
			type: "action",
			action: "redo"
		},
		{
			keys: "m<register>",
			type: "action",
			action: "setMark"
		},
		{
			keys: "\"<register>",
			type: "action",
			action: "setRegister"
		},
		{
			keys: "<C-r><register>",
			type: "action",
			action: "insertRegister",
			context: "insert",
			isEdit: !0
		},
		{
			keys: "<C-o>",
			type: "action",
			action: "oneNormalCommand",
			context: "insert"
		},
		{
			keys: "zz",
			type: "action",
			action: "scrollToCursor",
			actionArgs: { position: "center" }
		},
		{
			keys: "z.",
			type: "action",
			action: "scrollToCursor",
			actionArgs: { position: "center" },
			motion: "moveToFirstNonWhiteSpaceCharacter"
		},
		{
			keys: "zt",
			type: "action",
			action: "scrollToCursor",
			actionArgs: { position: "top" }
		},
		{
			keys: "z<CR>",
			type: "action",
			action: "scrollToCursor",
			actionArgs: { position: "top" },
			motion: "moveToFirstNonWhiteSpaceCharacter"
		},
		{
			keys: "zb",
			type: "action",
			action: "scrollToCursor",
			actionArgs: { position: "bottom" }
		},
		{
			keys: "z-",
			type: "action",
			action: "scrollToCursor",
			actionArgs: { position: "bottom" },
			motion: "moveToFirstNonWhiteSpaceCharacter"
		},
		{
			keys: ".",
			type: "action",
			action: "repeatLastEdit"
		},
		{
			keys: "<C-a>",
			type: "action",
			action: "incrementNumberToken",
			isEdit: !0,
			actionArgs: {
				increase: !0,
				backtrack: !1
			}
		},
		{
			keys: "<C-x>",
			type: "action",
			action: "incrementNumberToken",
			isEdit: !0,
			actionArgs: {
				increase: !1,
				backtrack: !1
			}
		},
		{
			keys: "<C-t>",
			type: "action",
			action: "indent",
			actionArgs: { indentRight: !0 },
			context: "insert"
		},
		{
			keys: "<C-d>",
			type: "action",
			action: "indent",
			actionArgs: { indentRight: !1 },
			context: "insert"
		},
		{
			keys: "a<register>",
			type: "motion",
			motion: "textObjectManipulation"
		},
		{
			keys: "i<register>",
			type: "motion",
			motion: "textObjectManipulation",
			motionArgs: { textObjectInner: !0 }
		},
		{
			keys: "/",
			type: "search",
			searchArgs: {
				forward: !0,
				querySrc: "prompt",
				toJumplist: !0
			}
		},
		{
			keys: "?",
			type: "search",
			searchArgs: {
				forward: !1,
				querySrc: "prompt",
				toJumplist: !0
			}
		},
		{
			keys: "*",
			type: "search",
			searchArgs: {
				forward: !0,
				querySrc: "wordUnderCursor",
				wholeWordOnly: !0,
				toJumplist: !0
			}
		},
		{
			keys: "#",
			type: "search",
			searchArgs: {
				forward: !1,
				querySrc: "wordUnderCursor",
				wholeWordOnly: !0,
				toJumplist: !0
			}
		},
		{
			keys: "g*",
			type: "search",
			searchArgs: {
				forward: !0,
				querySrc: "wordUnderCursor",
				toJumplist: !0
			}
		},
		{
			keys: "g#",
			type: "search",
			searchArgs: {
				forward: !1,
				querySrc: "wordUnderCursor",
				toJumplist: !0
			}
		},
		{
			keys: ":",
			type: "ex"
		}
	], i = Object.create(null), a = r.length, o = [
		{
			name: "colorscheme",
			shortName: "colo"
		},
		{ name: "map" },
		{
			name: "imap",
			shortName: "im"
		},
		{
			name: "nmap",
			shortName: "nm"
		},
		{
			name: "vmap",
			shortName: "vm"
		},
		{
			name: "omap",
			shortName: "om"
		},
		{
			name: "noremap",
			shortName: "no"
		},
		{
			name: "nnoremap",
			shortName: "nn"
		},
		{
			name: "vnoremap",
			shortName: "vn"
		},
		{
			name: "inoremap",
			shortName: "ino"
		},
		{
			name: "onoremap",
			shortName: "ono"
		},
		{ name: "unmap" },
		{
			name: "mapclear",
			shortName: "mapc"
		},
		{
			name: "nmapclear",
			shortName: "nmapc"
		},
		{
			name: "vmapclear",
			shortName: "vmapc"
		},
		{
			name: "imapclear",
			shortName: "imapc"
		},
		{
			name: "omapclear",
			shortName: "omapc"
		},
		{
			name: "write",
			shortName: "w"
		},
		{
			name: "undo",
			shortName: "u"
		},
		{
			name: "redo",
			shortName: "red"
		},
		{
			name: "set",
			shortName: "se"
		},
		{
			name: "setlocal",
			shortName: "setl"
		},
		{
			name: "setglobal",
			shortName: "setg"
		},
		{
			name: "sort",
			shortName: "sor"
		},
		{
			name: "substitute",
			shortName: "s",
			possiblyAsync: !0
		},
		{
			name: "startinsert",
			shortName: "start"
		},
		{
			name: "nohlsearch",
			shortName: "noh"
		},
		{
			name: "yank",
			shortName: "y"
		},
		{
			name: "put",
			shortName: "pu"
		},
		{
			name: "delmarks",
			shortName: "delm"
		},
		{
			name: "marks",
			excludeFromCommandHistory: !0
		},
		{
			name: "registers",
			shortName: "reg",
			excludeFromCommandHistory: !0
		},
		{
			name: "vglobal",
			shortName: "v"
		},
		{
			name: "delete",
			shortName: "d"
		},
		{
			name: "join",
			shortName: "j"
		},
		{
			name: "normal",
			shortName: "norm"
		},
		{
			name: "global",
			shortName: "g"
		}
	], s = me("");
	function c(t) {
		t.setOption("disableInput", !0), t.setOption("showCursorWhenSelecting", !1), e.signal(t, "vim-mode-change", { mode: "normal" }), t.on("cursorActivity", rn), re(t), e.on(t.getInputField(), "paste", u(t));
	}
	function l(t) {
		t.setOption("disableInput", !1), t.off("cursorActivity", rn), e.off(t.getInputField(), "paste", u(t)), t.state.vim = null, Ft && clearTimeout(Ft);
	}
	function u(e) {
		var t = e.state.vim;
		return t.onPasteFn ||= function() {
			t.insertMode || (e.setCursor(R(e.getCursor(), 0, 1)), Ee.enterInsertMode(e, {}, t));
		}, t.onPasteFn;
	}
	var d = /[\d]/, f = [e.isWordChar, function(t) {
		return t && !e.isWordChar(t) && !/\s/.test(t);
	}], p = [function(e) {
		return /\S/.test(e);
	}], m = ["<", ">"], h = [
		"-",
		"\"",
		".",
		":",
		"_",
		"/",
		"+"
	], g = /^\w$/, _ = /^[A-Z]$/;
	try {
		_ = /* @__PURE__ */ RegExp("^[\\p{Lu}]$", "u");
	} catch {}
	function v(e, t) {
		return t >= e.firstLine() && t <= e.lastLine();
	}
	function y(e) {
		return /^[a-z]$/.test(e);
	}
	function b(e) {
		return "()[]{}".indexOf(e) != -1;
	}
	function x(e) {
		return d.test(e);
	}
	function S(e) {
		return _.test(e);
	}
	function C(e) {
		return /^\s*$/.test(e);
	}
	function w(e) {
		return ".?!".indexOf(e) != -1;
	}
	function T(e, t) {
		for (var n = 0; n < t.length; n++) if (t[n] == e) return !0;
		return !1;
	}
	var E = {};
	function D(e, t, n, r, i) {
		if (t === void 0 && !i) throw Error("defaultValue is required unless callback is provided");
		if (n ||= "string", E[e] = {
			type: n,
			defaultValue: t,
			callback: i
		}, r) for (var a = 0; a < r.length; a++) E[r[a]] = E[e];
		t && ee(e, t);
	}
	function ee(e, t, n, r) {
		var i = E[e];
		r ||= {};
		var a = r.scope;
		if (!i) return /* @__PURE__ */ Error("Unknown option: " + e);
		if (i.type == "boolean") {
			if (t && t !== !0) return /* @__PURE__ */ Error("Invalid argument: " + e + "=" + t);
			t !== !1 && (t = !0);
		}
		i.callback ? (a !== "local" && i.callback(t, void 0), a !== "global" && n && i.callback(t, n)) : (a !== "local" && (i.value = i.type == "boolean" ? !!t : t), a !== "global" && n && (n.state.vim.options[e] = { value: t }));
	}
	function O(e, t, n) {
		var r = E[e];
		n ||= {};
		var i = n.scope;
		if (!r) return /* @__PURE__ */ Error("Unknown option: " + e);
		if (r.callback) {
			let e = t && r.callback(void 0, t);
			return i !== "global" && e !== void 0 ? e : i === "local" ? void 0 : r.callback();
		}
		return (i !== "global" && t && t.state.vim.options[e] || i !== "local" && r || {}).value;
	}
	D("filetype", void 0, "string", ["ft"], function(e, t) {
		if (t !== void 0) {
			if (e === void 0) {
				let e = t.getOption("mode");
				return e == "null" ? "" : e;
			}
			{
				let n = e == "" ? "null" : e;
				t.setOption("mode", n);
			}
		}
	}), D("textwidth", 80, "number", ["tw"], function(e, t) {
		if (t !== void 0) {
			if (e === void 0) return t.getOption("textwidth");
			var n = Math.round(e);
			n > 1 && t.setOption("textwidth", n);
		}
	});
	var te = function() {
		var e = 100, t = -1, n = 0, r = 0, i = Array(e);
		function a(a, o, s) {
			var c = i[t % e];
			function l(n) {
				var r = ++t % e, o = i[r];
				o && o.clear(), i[r] = a.setBookmark(n);
			}
			if (c) {
				var u = c.find();
				u && !Ne(u, o) && l(o);
			} else l(o);
			l(s), n = t, r = t - e + 1, r < 0 && (r = 0);
		}
		function o(a, o) {
			t += o, t > n ? t = n : t < r && (t = r);
			var s = i[(e + t) % e];
			if (s && !s.find()) {
				var c = o > 0 ? 1 : -1, l, u = a.getCursor();
				do
					if (t += c, s = i[(e + t) % e], s && (l = s.find()) && !Ne(u, l)) break;
				while (t < n && t > r);
			}
			return s;
		}
		function s(e, n) {
			var r = t, i = o(e, n);
			return t = r, i && i.find();
		}
		return {
			cachedCursor: void 0,
			add: a,
			find: s,
			move: o
		};
	}, k = function(e) {
		return e ? {
			changes: e.changes,
			expectCursorActivityForChange: e.expectCursorActivityForChange
		} : {
			changes: [],
			expectCursorActivityForChange: !1
		};
	};
	class ne {
		constructor() {
			this.latestRegister = void 0, this.isPlaying = !1, this.isRecording = !1, this.replaySearchQueries = [], this.onRecordingDone = void 0, this.lastInsertModeChanges = k();
		}
		exitMacroRecordMode() {
			var e = A.macroModeState;
			e.onRecordingDone && e.onRecordingDone(), e.onRecordingDone = void 0, e.isRecording = !1;
		}
		enterMacroRecordMode(e, t) {
			var n = A.registerController.getRegister(t);
			if (n) {
				if (n.clear(), this.latestRegister = t, e.openDialog) {
					var r = kt("span", { class: "cm-vim-message" }, "recording @" + t);
					this.onRecordingDone = e.openDialog(r, function() {}, { bottom: !0 });
				}
				this.isRecording = !0;
			}
		}
	}
	function re(e) {
		return e.state.vim || (e.state.vim = {
			inputState: new he(),
			lastEditInputState: void 0,
			lastEditActionCommand: void 0,
			lastHPos: -1,
			lastHSPos: -1,
			lastMotion: null,
			marks: {},
			insertMode: !1,
			insertModeReturn: !1,
			insertModeRepeat: void 0,
			visualMode: !1,
			visualLine: !1,
			visualBlock: !1,
			lastSelection: null,
			lastPastedText: void 0,
			sel: {
				anchor: new t(0, 0),
				head: new t(0, 0)
			},
			options: {},
			expectLiteralNext: !1,
			status: ""
		}), e.state.vim;
	}
	var A;
	function ie() {
		for (var e in A = {
			searchQuery: null,
			searchIsReversed: !1,
			lastSubstituteReplacePart: void 0,
			jumpList: te(),
			macroModeState: new ne(),
			lastCharacterSearch: {
				increment: 0,
				forward: !0,
				selectedCharacter: ""
			},
			registerController: new ye({}),
			searchHistoryController: new be(),
			exCommandHistoryController: new be()
		}, E) {
			var t = E[e];
			t.value = t.defaultValue;
		}
	}
	class j {
		constructor(e, t) {
			this.keyName = e, this.key = t.key, this.ctrlKey = t.ctrlKey, this.altKey = t.altKey, this.metaKey = t.metaKey, this.shiftKey = t.shiftKey;
		}
	}
	var ae, M = {
		enterVimMode: c,
		leaveVimMode: l,
		buildKeyMap: function() {},
		getRegisterController: function() {
			return A.registerController;
		},
		resetVimGlobalState_: ie,
		getVimGlobalState_: function() {
			return A;
		},
		maybeInitVimState_: re,
		suppressErrorLogging: !1,
		InsertModeKey: j,
		map: function(e, t, n) {
			W.map(e, t, n);
		},
		unmap: function(e, t) {
			return W.unmap(e, t);
		},
		noremap: function(e, t, n) {
			W.map(e, t, n, !0);
		},
		mapclear: function(e) {
			var t = r.length, n = a, i = r.slice(0, t - n);
			if (r = r.slice(t - n), e) for (var o = i.length - 1; o >= 0; o--) {
				var s = i[o];
				if (e !== s.context) {
					if (s.context) this._mapCommand(s);
					else {
						var c = [
							"normal",
							"insert",
							"visual"
						];
						for (var l in c) if (c[l] !== e) {
							var u = Object.assign({}, s);
							u.context = c[l], this._mapCommand(u);
						}
					}
				}
			}
		},
		langmap: pe,
		vimKeyFromEvent: fe,
		setOption: ee,
		getOption: O,
		defineOption: D,
		defineEx: function(e, t, n) {
			if (!t) t = e;
			else if (e.indexOf(t) !== 0) throw Error("(Vim.defineEx) \"" + t + "\" is not a prefix of \"" + e + "\", command not registered");
			Gt[e] = n, W.commandMap_[t] = {
				name: e,
				shortName: t,
				type: "api"
			};
		},
		handleKey: function(e, t, n) {
			var r = this.findKey(e, t, n);
			if (typeof r == "function") return r();
		},
		multiSelectHandleKey: dn,
		findKey: function(t, n, i) {
			var a = re(t), o = t;
			function s() {
				var e = A.macroModeState;
				if (e.isRecording) {
					if (n == "q") return e.exitMacroRecordMode(), F(o), !0;
					i != "mapping" && $t(e, n);
				}
			}
			function c() {
				if (n == "<Esc>") {
					if (a.visualMode) Je(o);
					else if (a.insertMode) qt(o);
					else return;
					return F(o), !0;
				}
			}
			function l() {
				if (c()) return !0;
				a.inputState.keyBuffer.push(n);
				var e = a.inputState.keyBuffer.join(""), t = n.length == 1, i = xe.matchCommand(e, r, a.inputState, "insert"), s = a.inputState.changeQueue;
				if (i.type == "none") return F(o), !1;
				if (i.type == "partial") {
					if (i.expectLiteralNext && (a.expectLiteralNext = !0), ae && window.clearTimeout(ae), ae = t && window.setTimeout(function() {
						a.insertMode && a.inputState.keyBuffer.length && F(o);
					}, O("insertModeEscKeysTimeout")), t) {
						var l = o.listSelections();
						s && s.removed.length == l.length || (s = a.inputState.changeQueue = new ge()), s.inserted += n;
						for (var u = 0; u < l.length; u++) {
							var d = V(l[u].anchor, l[u].head), f = Pe(l[u].anchor, l[u].head), p = o.getRange(d, o.state.overwrite ? R(f, 0, 1) : f);
							s.removed[u] = (s.removed[u] || "") + p;
						}
					}
					return !t;
				}
				if (i.type == "full" && (a.inputState.keyBuffer.length = 0), a.expectLiteralNext = !1, ae && window.clearTimeout(ae), i.command && s) {
					for (var l = o.listSelections(), u = 0; u < l.length; u++) {
						var m = l[u].head;
						o.replaceRange(s.removed[u] || "", R(m, 0, -s.inserted.length), m, "+input");
					}
					A.macroModeState.lastInsertModeChanges.changes.pop();
				}
				return i.command || F(o), i.command;
			}
			function u() {
				if (s() || c()) return !0;
				a.inputState.keyBuffer.push(n);
				var e = a.inputState.keyBuffer.join("");
				if (/^[1-9]\d*$/.test(e)) return !0;
				var t = /^(\d*)(.*)$/.exec(e);
				if (!t) return F(o), !1;
				var i = a.visualMode ? "visual" : "normal", l = t[2] || t[1];
				a.inputState.operatorShortcut && a.inputState.operatorShortcut.slice(-1) == l && (l = a.inputState.operatorShortcut);
				var u = xe.matchCommand(l, r, a.inputState, i);
				return u.type == "none" ? (F(o), !1) : u.type == "partial" ? (u.expectLiteralNext && (a.expectLiteralNext = !0), !0) : u.type == "clear" ? (F(o), !0) : (a.expectLiteralNext = !1, a.inputState.keyBuffer.length = 0, t = /^(\d*)(.*)$/.exec(e), t && t[1] && t[1] != "0" && a.inputState.pushRepeatDigit(t[1]), u.command);
			}
			var d = a.insertMode ? l() : u();
			if (d === !1) return !a.insertMode && (n.length === 1 || e.isMac && /<A-.>/.test(n)) ? function() {
				return !0;
			} : void 0;
			if (d === !0) return function() {
				return !0;
			};
			if (d) return function() {
				return o.operation(function() {
					o.curOp.isVimOp = !0;
					try {
						if (typeof d != "object") return;
						d.type == "keyToKey" ? ce(o, d.toKeys, d) : xe.processCommand(o, a, d);
					} catch (e) {
						throw o.state.vim = void 0, re(o), M.suppressErrorLogging || console.log(e), e;
					}
					return !0;
				});
			};
		},
		handleEx: function(e, t) {
			W.processCommand(e, t);
		},
		defineMotion: Ce,
		defineAction: De,
		defineOperator: Te,
		mapCommand: Zt,
		_mapCommand: Jt,
		defineRegister: ve,
		exitVisualMode: Je,
		exitInsertMode: qt
	}, oe = [], N = !1, P;
	function se(e) {
		if (!P) throw Error("No prompt to send key to");
		if (e[0] == "<") {
			var t = e.toLowerCase().slice(1, -1);
			if (t = t.split("-").pop() || "", t == "lt") e = "<";
			else if (t == "space") e = " ";
			else if (t == "cr") e = "\n";
			else if (de[t]) {
				var n = P.value || "", r = {
					key: de[t],
					target: {
						value: n,
						selectionEnd: n.length,
						selectionStart: n.length
					}
				};
				P.onKeyDown && P.onKeyDown(r, P.value, a), P && P.onKeyUp && P.onKeyUp(r, P.value, a);
				return;
			}
		}
		if (e == "\n") {
			var i = P;
			P = null, i.onClose && i.onClose(i.value);
		} else P.value = (P.value || "") + e;
		function a(e) {
			P && (typeof e == "string" ? P.value = e : P = null);
		}
	}
	function ce(e, t, n) {
		var r = N;
		if (n) {
			if (oe.indexOf(n) != -1) return;
			oe.push(n), N = n.noremap != 0;
		}
		try {
			for (var i = re(e), a = /<(?:[CSMA]-)*\w+>|./gi, o; o = a.exec(t);) {
				var s = o[0], c = i.insertMode;
				if (P) se(s);
				else if (!M.handleKey(e, s, "mapping") && c && i.insertMode) {
					if (s[0] == "<") {
						var l = s.toLowerCase().slice(1, -1);
						if (l = l.split("-").pop() || "", l == "lt") s = "<";
						else if (l == "space") s = " ";
						else if (l == "cr") s = "\n";
						else if (de.hasOwnProperty(l)) {
							s = de[l], cn(e, s);
							continue;
						} else s = s[0], a.lastIndex = o.index + 1;
					}
					e.replaceSelection(s);
				}
			}
		} finally {
			if (oe.pop(), N = oe.length ? r : !1, !oe.length && P) {
				var u = P;
				P = null, jt(e, u);
			}
		}
	}
	var le = {
		Return: "CR",
		Backspace: "BS",
		Delete: "Del",
		Escape: "Esc",
		Insert: "Ins",
		ArrowLeft: "Left",
		ArrowRight: "Right",
		ArrowUp: "Up",
		ArrowDown: "Down",
		Enter: "CR",
		" ": "Space"
	}, ue = {
		Shift: 1,
		Alt: 1,
		Command: 1,
		Control: 1,
		CapsLock: 1,
		AltGraph: 1,
		Dead: 1,
		Unidentified: 1
	}, de = {};
	"Left|Right|Up|Down|End|Home".split("|").concat(Object.keys(le)).forEach(function(e) {
		de[(le[e] || "").toLowerCase()] = de[e.toLowerCase()] = e;
	});
	function fe(t, n) {
		var r = t.key;
		if (!ue[r]) {
			r.length > 1 && r[0] == "n" && (r = r.replace("Numpad", "")), r = le[r] || r;
			var a = "";
			if (t.ctrlKey && (a += "C-"), t.altKey && (a += "A-"), t.metaKey && (a += "M-"), e.isMac && a == "A-" && r.length == 1 && (a = a.slice(2)), (a || r.length > 1) && t.shiftKey && (a += "S-"), n && !n.expectLiteralNext && r.length == 1) {
				if (s.keymap && r in s.keymap) s.remapCtrl == 0 && a || (r = s.keymap[r]);
				else if (r.charCodeAt(0) > 128 && !i[r]) {
					var o = t.code?.slice(-1) || "";
					t.shiftKey || (o = o.toLowerCase()), o && (r = o, !a && t.altKey && (a = "A-"));
				}
			}
			return a += r, a.length > 1 && (a = "<" + a + ">"), a;
		}
	}
	function pe(e, t) {
		s.string !== e && (s = me(e)), s.remapCtrl = t;
	}
	function me(e) {
		let t = {};
		if (!e) return {
			keymap: t,
			string: ""
		};
		function n(e) {
			return e.split(/\\?(.)/).filter(Boolean);
		}
		return e.split(/((?:[^\\,]|\\.)+),/).map((e) => {
			if (!e) return;
			let r = e.split(/((?:[^\\;]|\\.)+);/);
			if (r.length == 3) {
				let e = n(r[1]), i = n(r[2]);
				if (e.length !== i.length) return;
				for (let n = 0; n < e.length; ++n) t[e[n]] = i[n];
			} else if (r.length == 1) {
				let r = n(e);
				if (r.length % 2 != 0) return;
				for (let e = 0; e < r.length; e += 2) t[r[e]] = r[e + 1];
			}
		}), {
			keymap: t,
			string: e
		};
	}
	D("langmap", void 0, "string", ["lmap"], function(e, t) {
		if (e === void 0) return s.string;
		pe(e);
	});
	class he {
		constructor() {
			this.prefixRepeat = [], this.motionRepeat = [], this.operator = null, this.operatorArgs = null, this.motion = null, this.motionArgs = null, this.keyBuffer = [], this.registerName = void 0, this.changeQueue = null;
		}
		pushRepeatDigit(e) {
			this.operator ? this.motionRepeat = this.motionRepeat.concat(e) : this.prefixRepeat = this.prefixRepeat.concat(e);
		}
		getRepeat() {
			var e = 0;
			return (this.prefixRepeat.length > 0 || this.motionRepeat.length > 0) && (e = 1, this.prefixRepeat.length > 0 && (e *= parseInt(this.prefixRepeat.join(""), 10)), this.motionRepeat.length > 0 && (e *= parseInt(this.motionRepeat.join(""), 10))), e;
		}
	}
	function F(t, n) {
		t.state.vim.inputState = new he(), t.state.vim.expectLiteralNext = !1, e.signal(t, "vim-command-done", n);
	}
	function ge() {
		this.removed = [], this.inserted = "";
	}
	class _e {
		constructor(e, t, n) {
			this.clear(), this.keyBuffer = [e || ""], this.insertModeChanges = [], this.searchQueries = [], this.linewise = !!t, this.blockwise = !!n;
		}
		setText(e, t, n) {
			this.keyBuffer = [e || ""], this.linewise = !!t, this.blockwise = !!n;
		}
		pushText(e, t) {
			t && (this.linewise || this.keyBuffer.push("\n"), this.linewise = !0), this.keyBuffer.push(e);
		}
		pushInsertModeChanges(e) {
			this.insertModeChanges.push(k(e));
		}
		pushSearchQuery(e) {
			this.searchQueries.push(e);
		}
		clear() {
			this.keyBuffer = [], this.insertModeChanges = [], this.searchQueries = [], this.linewise = !1;
		}
		toString() {
			return this.keyBuffer.join("");
		}
	}
	function ve(e, t) {
		var n = A.registerController.registers;
		if (!e || e.length != 1) throw Error("Register name must be 1 character");
		if (n[e]) throw Error("Register already defined " + e);
		n[e] = t, h.push(e);
	}
	class ye {
		constructor(e) {
			this.registers = e, this.unnamedRegister = e["\""] = new _e(), e["."] = new _e(), e[":"] = new _e(), e["/"] = new _e(), e["+"] = new _e();
		}
		pushText(e, t, n, r, i) {
			if (e !== "_") {
				r && n.charAt(n.length - 1) !== "\n" && (n += "\n");
				var a = this.isValidRegister(e) ? this.getRegister(e) : null;
				if (!a || !e) {
					switch (t) {
						case "yank":
							this.registers[0] = new _e(n, r, i);
							break;
						case "delete":
						case "change": n.indexOf("\n") == -1 ? this.registers["-"] = new _e(n, r) : (this.shiftNumericRegisters_(), this.registers[1] = new _e(n, r));
					}
					this.unnamedRegister.setText(n, r, i);
				} else S(e) ? a.pushText(n, r) : a.setText(n, r, i), e === "+" && navigator.clipboard.writeText(n), this.unnamedRegister.setText(a.toString(), r);
			}
		}
		getRegister(e) {
			return this.isValidRegister(e) ? (e = e.toLowerCase(), this.registers[e] || (this.registers[e] = new _e()), this.registers[e]) : this.unnamedRegister;
		}
		isValidRegister(e) {
			return e && (T(e, h) || g.test(e));
		}
		shiftNumericRegisters_() {
			for (var e = 9; e >= 2; e--) this.registers[e] = this.getRegister("" + (e - 1));
		}
	}
	class be {
		constructor() {
			this.historyBuffer = [], this.iterator = 0, this.initialPrefix = null;
		}
		nextMatch(e, t) {
			var n = this.historyBuffer, r = t ? -1 : 1;
			this.initialPrefix === null && (this.initialPrefix = e);
			for (var i = this.iterator + r; t ? i >= 0 : i < n.length; i += r) for (var a = n[i], o = 0; o <= a.length; o++) if (this.initialPrefix == a.substring(0, o)) return this.iterator = i, a;
			if (i >= n.length) return this.iterator = n.length, this.initialPrefix;
			if (i < 0) return e;
		}
		pushInput(e) {
			var t = this.historyBuffer.indexOf(e);
			t > -1 && this.historyBuffer.splice(t, 1), e.length && this.historyBuffer.push(e);
		}
		reset() {
			this.initialPrefix = null, this.iterator = this.historyBuffer.length;
		}
	}
	var xe = {
		matchCommand: function(e, t, n, r) {
			var i = ke(e, t, r, n), a = i.full[0];
			if (!a) return i.partial.length ? {
				type: "partial",
				expectLiteralNext: i.partial.length == 1 && i.partial[0].keys.slice(-11) == "<character>"
			} : { type: "none" };
			if (a.keys.slice(-11) == "<character>" || a.keys.slice(-10) == "<register>") {
				var o = je(e);
				if (!o || o.length > 1) return { type: "clear" };
				n.selectedCharacter = o;
			}
			return {
				type: "full",
				command: a
			};
		},
		processCommand: function(e, t, n) {
			switch (t.inputState.repeatOverride = n.repeatOverride, n.type) {
				case "motion":
					this.processMotion(e, t, n);
					break;
				case "operator":
					this.processOperator(e, t, n);
					break;
				case "operatorMotion":
					this.processOperatorMotion(e, t, n);
					break;
				case "action":
					this.processAction(e, t, n);
					break;
				case "search":
					this.processSearch(e, t, n);
					break;
				case "ex":
				case "keyToEx": this.processEx(e, t, n);
			}
		},
		processMotion: function(e, t, n) {
			t.inputState.motion = n.motion, t.inputState.motionArgs = Oe(n.motionArgs), this.evalInput(e, t);
		},
		processOperator: function(e, t, n) {
			var r = t.inputState;
			if (r.operator) {
				if (r.operator == n.operator) {
					r.motion = "expandToLine", r.motionArgs = {
						linewise: !0,
						repeat: 1
					}, this.evalInput(e, t);
					return;
				}
				F(e);
			}
			r.operator = n.operator, r.operatorArgs = Oe(n.operatorArgs), n.keys.length > 1 && (r.operatorShortcut = n.keys), n.exitVisualBlock && (t.visualBlock = !1, Ge(e)), t.visualMode && this.evalInput(e, t);
		},
		processOperatorMotion: function(e, t, n) {
			var r = t.visualMode, i = Oe(n.operatorMotionArgs);
			i && r && i.visualLine && (t.visualLine = !0), this.processOperator(e, t, n), r || this.processMotion(e, t, n);
		},
		processAction: function(e, t, n) {
			var r = t.inputState, i = r.getRepeat(), a = !!i, o = Oe(n.actionArgs) || { repeat: 1 };
			r.selectedCharacter && (o.selectedCharacter = r.selectedCharacter), n.operator && this.processOperator(e, t, n), n.motion && this.processMotion(e, t, n), (n.motion || n.operator) && this.evalInput(e, t), o.repeat = i || 1, o.repeatIsExplicit = a, o.registerName = r.registerName, F(e), t.lastMotion = null, n.isEdit && this.recordLastEdit(t, r, n), Ee[n.action](e, o, t);
		},
		processSearch: function(t, n, r) {
			if (!t.getSearchCursor) return;
			var i = r.searchArgs.forward, a = r.searchArgs.wholeWordOnly;
			vt(t).setReversed(!i);
			var o = i ? "/" : "?", s = vt(t).getQuery(), c = t.getScrollInfo(), l = "";
			function u(e, i, a) {
				A.searchHistoryController.pushInput(e), A.searchHistoryController.reset();
				try {
					Nt(t, e, i, a);
				} catch {
					U(t, "Invalid regex: " + e), F(t);
					return;
				}
				xe.processMotion(t, n, {
					keys: "",
					type: "motion",
					motion: "findNext",
					motionArgs: {
						forward: !0,
						toJumplist: r.searchArgs.toJumplist
					}
				});
			}
			function d(e) {
				t.scrollTo(c.left, c.top), u(e, !0, !0);
				var n = A.macroModeState;
				n.isRecording && tn(n, e);
			}
			function f() {
				return O("pcre") ? "(JavaScript regexp: set pcre)" : "(Vim regexp: set nopcre)";
			}
			function p(e, t, n) {
				var r = fe(e), i, a;
				r == "<Up>" || r == "<Down>" ? (i = r == "<Up>", a = e.target ? e.target.selectionEnd : 0, t = A.searchHistoryController.nextMatch(t, i) || "", n(t), a && e.target && (e.target.selectionEnd = e.target.selectionStart = Math.min(a, e.target.value.length))) : r && r != "<Left>" && r != "<Right>" && A.searchHistoryController.reset(), l = t, m();
			}
			function m() {
				var e;
				try {
					e = Nt(t, l, !0, !0);
				} catch {}
				e ? t.scrollIntoView(Lt(t, !i, e), 30) : (zt(t), t.scrollTo(c.left, c.top));
			}
			function h(n, r, i) {
				var a = fe(n);
				a == "<Esc>" || a == "<C-c>" || a == "<C-[>" || a == "<BS>" && r == "" ? (A.searchHistoryController.pushInput(r), A.searchHistoryController.reset(), Nt(t, s?.source || ""), zt(t), t.scrollTo(c.left, c.top), e.e_stop(n), F(t), i(), t.focus()) : a == "<Up>" || a == "<Down>" ? e.e_stop(n) : a == "<C-u>" && (e.e_stop(n), i(""));
			}
			switch (r.searchArgs.querySrc) {
				case "prompt":
					var g = A.macroModeState;
					g.isPlaying ? u(g.replaySearchQueries.shift() || "", !0, !1) : jt(t, {
						onClose: d,
						prefix: o,
						desc: kt("span", {
							$cursor: "pointer",
							onmousedown: function(e) {
								e.preventDefault(), ee("pcre", !O("pcre")), this.textContent = f(), m();
							}
						}, f()),
						onKeyUp: p,
						onKeyDown: h
					});
					break;
				case "wordUnderCursor":
					var _ = Qe(t, { noSymbol: !0 }), v = !0;
					if (_ || (_ = Qe(t, { noSymbol: !1 }), v = !1), !_) {
						U(t, "No word under cursor"), F(t);
						return;
					}
					let e = t.getLine(_.start.line).substring(_.start.ch, _.end.ch);
					e = v && a ? "\\b" + e + "\\b" : Le(e), A.jumpList.cachedCursor = t.getCursor(), t.setCursor(_.start), u(e, !0, !1);
			}
		},
		processEx: function(t, n, r) {
			function i(e) {
				A.exCommandHistoryController.pushInput(e), A.exCommandHistoryController.reset(), W.processCommand(t, e), t.state.vim && F(t), zt(t);
			}
			function a(n, r, i) {
				var a = fe(n), o, s;
				(a == "<Esc>" || a == "<C-c>" || a == "<C-[>" || a == "<BS>" && r == "") && (A.exCommandHistoryController.pushInput(r), A.exCommandHistoryController.reset(), e.e_stop(n), F(t), zt(t), i(), t.focus()), a == "<Up>" || a == "<Down>" ? (e.e_stop(n), o = a == "<Up>", s = n.target ? n.target.selectionEnd : 0, r = A.exCommandHistoryController.nextMatch(r, o) || "", i(r), s && n.target && (n.target.selectionEnd = n.target.selectionStart = Math.min(s, n.target.value.length))) : a == "<C-u>" ? (e.e_stop(n), i("")) : a && a != "<Left>" && a != "<Right>" && A.exCommandHistoryController.reset();
			}
			function o(n, r) {
				var i = new e.StringStream(r), a = {};
				try {
					if (W.parseInput_(t, i, a), a.commandName != "s") {
						zt(t);
						return;
					}
					var o = W.matchCommand_(a.commandName);
					if (!o || (W.parseCommandArgs_(i, a, o), !a.argString)) return;
					var s = Ot(a.argString.slice(1), !0, !0);
					s && It(t, s);
				} catch {}
			}
			if (r.type == "keyToEx") W.processCommand(t, r.exArgs.input);
			else {
				var s = {
					onClose: i,
					onKeyDown: a,
					onKeyUp: o,
					prefix: ":"
				};
				if (n.visualMode) s.value = "'<,'>", s.selectValueOnOpen = !1;
				else {
					var c = n.inputState.getRepeat();
					c > 1 && (s.value = ".,.+" + (c - 1), s.selectValueOnOpen = !1);
				}
				jt(t, s);
			}
		},
		evalInput: function(e, r) {
			var i = r.inputState, a = i.motion, o = i.motionArgs || { repeat: 1 }, s = i.operator, c = i.operatorArgs || {}, l = i.registerName, u = r.sel, d = z(r.visualMode ? L(e, u.head) : e.getCursor("head")), f = z(r.visualMode ? L(e, u.anchor) : e.getCursor("anchor")), p = z(d), m = z(f), h, g, _;
			if (s && this.recordLastEdit(r, i), _ = i.repeatOverride === void 0 ? i.getRepeat() : i.repeatOverride, _ > 0 && o.explicitRepeat ? o.repeatIsExplicit = !0 : (o.noRepeat || !o.explicitRepeat && _ === 0) && (_ = 1, o.repeatIsExplicit = !1), i.selectedCharacter && (o.selectedCharacter = c.selectedCharacter = i.selectedCharacter), o.repeat = _, F(e), a) {
				var v = Se[a](e, d, o, r, i);
				if (r.lastMotion = Se[a], !v) return;
				if (o.toJumplist) {
					var y = A.jumpList, b = y.cachedCursor;
					b ? (et(e, b, v), delete y.cachedCursor) : et(e, d, v);
				}
				v instanceof Array ? (g = v[0], h = v[1]) : h = v, h ||= z(d), r.visualMode ? (r.visualBlock && h.ch === 1e400 || (h = L(e, h, p)), g &&= L(e, g), g ||= m, u.anchor = g, u.head = h, Ge(e), ut(e, r, "<", B(g, h) ? g : h), ut(e, r, ">", B(g, h) ? h : g)) : s || (h = L(e, h, p), e.setCursor(h.line, h.ch));
			}
			if (s) {
				if (c.lastSel) {
					g = m;
					var x = c.lastSel, S = Math.abs(x.head.line - x.anchor.line), C = Math.abs(x.head.ch - x.anchor.ch);
					h = x.visualLine ? new t(m.line + S, m.ch) : x.visualBlock ? new t(m.line + S, m.ch + C) : x.head.line == x.anchor.line ? new t(m.line, m.ch + C) : new t(m.line + S, m.ch), r.visualMode = !0, r.visualLine = x.visualLine, r.visualBlock = x.visualBlock, u = r.sel = {
						anchor: g,
						head: h
					}, Ge(e);
				} else r.visualMode && (c.lastSel = {
					anchor: z(u.anchor),
					head: z(u.head),
					visualBlock: r.visualBlock,
					visualLine: r.visualLine
				});
				var w, T, E, D, ee;
				if (r.visualMode) {
					w = V(u.head, u.anchor), T = Pe(u.head, u.anchor), E = r.visualLine || c.linewise, D = r.visualBlock ? "block" : E ? "line" : "char";
					var O = n(e, w, T);
					if (ee = Ke(e, {
						anchor: O.start,
						head: O.end
					}, D), E) {
						var te = ee.ranges;
						if (D == "block") for (var k = 0; k < te.length; k++) te[k].head.ch = H(e, te[k].head.line);
						else D == "line" && (te[0].head = new t(te[0].head.line + 1, 0));
					}
				} else {
					if (w = z(g || m), T = z(h || p), B(T, w)) {
						var ne = w;
						w = T, T = ne;
					}
					E = o.linewise || c.linewise, E ? Xe(e, w, T) : o.forward && Ye(e, w, T), D = "char";
					var re = !o.inclusive || E, O = n(e, w, T);
					ee = Ke(e, {
						anchor: O.start,
						head: O.end
					}, D, re);
				}
				e.setSelections(ee.ranges, ee.primary), r.lastMotion = null, c.repeat = _, c.registerName = l, c.linewise = E;
				var ie = I[s](e, c, ee.ranges, m, h);
				r.visualMode && Je(e, ie != null), ie && e.setCursor(ie);
			}
		},
		recordLastEdit: function(e, t, n) {
			var r = A.macroModeState;
			r.isPlaying || (e.lastEditInputState = t, e.lastEditActionCommand = n, r.lastInsertModeChanges.changes = [], r.lastInsertModeChanges.expectCursorActivityForChange = !1, r.lastInsertModeChanges.visualBlock = e.visualBlock ? e.sel.head.line - e.sel.anchor.line : 0);
		}
	}, Se = {
		moveToTopLine: function(e, n, r) {
			var i = Vt(e).top + r.repeat - 1;
			return new t(i, Ze(e.getLine(i)));
		},
		moveToMiddleLine: function(e) {
			var n = Vt(e), r = Math.floor((n.top + n.bottom) * .5);
			return new t(r, Ze(e.getLine(r)));
		},
		moveToBottomLine: function(e, n, r) {
			var i = Vt(e).bottom - r.repeat + 1;
			return new t(i, Ze(e.getLine(i)));
		},
		expandToLine: function(e, n, r) {
			return new t(n.line + r.repeat - 1, 1e400);
		},
		findNext: function(e, t, n) {
			var r = vt(e), i = r.getQuery();
			if (i) {
				var a = !n.forward;
				a = r.isReversed() ? !a : a, It(e, i);
				var o = Lt(e, a, i, n.repeat);
				return o || U(e, "No match found " + i + (O("pcre") ? " (set nopcre to use Vim regexps)" : "")), o;
			}
		},
		findAndSelectNextInclusive: function(n, r, i, a, o) {
			var s = vt(n), c = s.getQuery();
			if (c) {
				var l = !i.forward;
				l = s.isReversed() ? !l : l;
				var u = Rt(n, l, c, i.repeat, a);
				if (u) {
					if (o.operator) return u;
					var d = u[0], f = new t(u[1].line, u[1].ch - 1);
					if (a.visualMode) {
						(a.visualLine || a.visualBlock) && (a.visualLine = !1, a.visualBlock = !1, e.signal(n, "vim-mode-change", {
							mode: "visual",
							subMode: ""
						}));
						var p = a.sel.anchor;
						if (p) return s.isReversed() ? i.forward ? [p, d] : [p, f] : i.forward ? [p, f] : [p, d];
					} else a.visualMode = !0, a.visualLine = !1, a.visualBlock = !1, e.signal(n, "vim-mode-change", {
						mode: "visual",
						subMode: ""
					});
					return l ? [f, d] : [d, f];
				}
			}
		},
		goToMark: function(e, t, n, r) {
			var i = Ht(e, r, n.selectedCharacter || "");
			return i ? n.linewise ? {
				line: i.line,
				ch: Ze(e.getLine(i.line))
			} : i : null;
		},
		moveToOtherHighlightedEnd: function(e, n, r, i) {
			var a = i.sel;
			return i.visualBlock && r.sameLine ? [L(e, new t(a.anchor.line, a.head.ch)), L(e, new t(a.head.line, a.anchor.ch))] : [a.head, a.anchor];
		},
		jumpToMark: function(e, n, r, i) {
			for (var a = n, o = 0; o < r.repeat; o++) {
				var s = a;
				for (var c in i.marks) if (y(c)) {
					var l = i.marks[c].find();
					if (!(r.forward ? B(l, s) : B(s, l)) && !(r.linewise && l.line == s.line)) {
						var u = Ne(s, a), d = r.forward ? Fe(s, l, a) : Fe(a, l, s);
						(u || d) && (a = l);
					}
				}
			}
			return r.linewise && (a = new t(a.line, Ze(e.getLine(a.line)))), a;
		},
		moveByCharacters: function(e, n, r) {
			var i = n, a = r.repeat, o = r.forward ? i.ch + a : i.ch - a;
			return new t(i.line, o);
		},
		moveByLines: function(e, n, r, i) {
			var a = n, o = a.ch;
			switch (i.lastMotion) {
				case this.moveByLines:
				case this.moveByDisplayLines:
				case this.moveByScroll:
				case this.moveToColumn:
				case this.moveToEol:
					o = i.lastHPos;
					break;
				default: i.lastHPos = o;
			}
			var s = r.repeat + (r.repeatOffset || 0), c = r.forward ? a.line + s : a.line - s, l = e.firstLine(), u = e.lastLine(), d = e.findPosV(a, r.forward ? s : -s, "line", i.lastHSPos);
			return (r.forward ? d.line > c : d.line < c) && (c = d.line, o = d.ch), c < l && a.line == l ? this.moveToStartOfLine(e, n, r, i) : c > u && a.line == u ? st(e, n, r, i, !0) : (r.toFirstChar && (o = Ze(e.getLine(c)), i.lastHPos = o), i.lastHSPos = e.charCoords(new t(c, o), "div").left, new t(c, o));
		},
		moveByDisplayLines: function(e, t, n, r) {
			var i = t;
			switch (r.lastMotion) {
				case this.moveByDisplayLines:
				case this.moveByScroll:
				case this.moveByLines:
				case this.moveToColumn:
				case this.moveToEol: break;
				default: r.lastHSPos = e.charCoords(i, "div").left;
			}
			for (var a = Math.round(n.repeat), o = 0; o < a; o++) {
				var s = e.findPosV(i, n.forward ? 1 : -1, "line", r.lastHSPos);
				if (s.hitSide) break;
				i = s;
			}
			return i != t && (r.lastHPos = i.ch), i;
		},
		moveByPage: function(e, t, n) {
			var r = t, i = n.repeat;
			return e.findPosV(r, n.forward ? i : -i, "page");
		},
		moveByParagraph: function(e, t, n) {
			var r = n.forward ? 1 : -1;
			return ft(e, t, n.repeat, r).start;
		},
		moveBySentence: function(e, t, n) {
			var r = n.forward ? 1 : -1;
			return mt(e, t, n.repeat, r);
		},
		moveByScroll: function(e, t, n, r) {
			var i = e.getScrollInfo(), a = null, o = n.repeat;
			o ||= i.clientHeight / (2 * e.defaultTextHeight());
			var s = e.charCoords(t, "local");
			if (n.repeat = o, a = Se.moveByDisplayLines(e, t, n, r), !a) return null;
			var c = e.charCoords(a, "local");
			return e.scrollTo(null, i.top + c.top - s.top), a;
		},
		moveByWords: function(e, t, n) {
			return ot(e, t, n.repeat, !!n.forward, !!n.wordEnd, !!n.bigWord);
		},
		moveTillCharacter: function(e, t, n) {
			var r = ct(e, n.repeat, n.forward, n.selectedCharacter, t), i = n.forward ? -1 : 1;
			return tt(i, n), r ? (r.ch += i, r) : null;
		},
		moveToCharacter: function(e, t, n) {
			var r = n.repeat;
			return tt(0, n), ct(e, r, n.forward, n.selectedCharacter, t) || t;
		},
		moveToSymbol: function(e, t, n) {
			var r = n.repeat;
			return n.selectedCharacter && it(e, r, n.forward, n.selectedCharacter) || t;
		},
		moveToColumn: function(e, t, n, r) {
			var i = n.repeat;
			return r.lastHPos = i - 1, r.lastHSPos = e.charCoords(t, "div").left, lt(e, i);
		},
		moveToEol: function(e, t, n, r) {
			return st(e, t, n, r, !1);
		},
		moveToFirstNonWhiteSpaceCharacter: function(e, n) {
			var r = n;
			return new t(r.line, Ze(e.getLine(r.line)));
		},
		moveToMatchedSymbol: function(e, n) {
			for (var r = n, i = r.line, a = r.ch, o = e.getLine(i), s; a < o.length; a++) if (s = o.charAt(a), s && b(s)) {
				var c = e.getTokenTypeAt(new t(i, a + 1));
				if (c !== "string" && c !== "comment") break;
			}
			if (a < o.length) {
				var l = s === "<" || s === ">" ? /[(){}[\]<>]/ : /[(){}[\]]/;
				return e.findMatchingBracket(new t(i, a), { bracketRegex: l }).to;
			}
			return r;
		},
		moveToStartOfLine: function(e, n) {
			return new t(n.line, 0);
		},
		moveToLineOrEdgeOfDocument: function(e, n, r) {
			var i = r.forward ? e.lastLine() : e.firstLine();
			return r.repeatIsExplicit && (i = r.repeat - e.getOption("firstLineNumber")), new t(i, Ze(e.getLine(i)));
		},
		moveToStartOfDisplayLine: function(e) {
			return e.execCommand("goLineLeft"), e.getCursor();
		},
		moveToEndOfDisplayLine: function(e) {
			e.execCommand("goLineRight");
			var t = e.getCursor();
			return t.sticky == "before" && t.ch--, t;
		},
		textObjectManipulation: function(e, t, n, r) {
			var i = {
				"(": ")",
				")": "(",
				"{": "}",
				"}": "{",
				"[": "]",
				"]": "[",
				"<": ">",
				">": "<"
			}, a = {
				"'": !0,
				"\"": !0,
				"`": !0
			}, o = n.selectedCharacter || "";
			o == "b" ? o = "(" : o == "B" && (o = "{");
			var s = !n.textObjectInner, c, l;
			if (i[o]) {
				if (l = !0, c = ht(e, t, o, s), !c) {
					var u = e.getSearchCursor(RegExp("\\" + o, "g"), t);
					u.find() && (c = ht(e, u.from(), o, s));
				}
			} else if (a[o]) l = !0, c = gt(e, t, o, s);
			else if (o === "W" || o === "w") for (var d = n.repeat || 1; d-- > 0;) {
				var f = Qe(e, {
					inclusive: s,
					innerWord: !s,
					bigWord: o === "W",
					noSymbol: o === "W",
					multiline: !0
				}, c && c.end);
				f && (c ||= f, c.end = f.end);
			}
			else if (o === "p") {
				if (c = ft(e, t, n.repeat, 0, s), n.linewise = !0, r.visualMode) r.visualLine ||= !0;
				else {
					var p = r.inputState.operatorArgs;
					p && (p.linewise = !0), c.end.line--;
				}
			} else if (o === "t") c = $e(e, t, s);
			else if (o === "s") {
				var m = e.getLine(t.line);
				t.ch > 0 && w(m[t.ch]) && --t.ch;
				var h = pt(e, t, n.repeat, 1, s), g = pt(e, t, n.repeat, -1, s);
				C(e.getLine(g.line)[g.ch]) && C(e.getLine(h.line)[h.ch - 1]) && (g = {
					line: g.line,
					ch: g.ch + 1
				}), c = {
					start: g,
					end: h
				};
			}
			return c ? e.state.vim.visualMode ? We(e, c.start, c.end, l) : [c.start, c.end] : null;
		},
		repeatLastCharacterSearch: function(e, t, n) {
			var r = A.lastCharacterSearch, i = n.repeat, a = n.forward === r.forward, o = !!r.increment * (a ? -1 : 1);
			n.inclusive = !!a;
			var s = ct(e, i, a, r.selectedCharacter, R(t, 0, -o));
			return s ? (s.ch += o, s) : t;
		}
	};
	function Ce(e, t) {
		Se[e] = t;
	}
	function we(e, t) {
		for (var n = [], r = 0; r < t; r++) n.push(e);
		return n;
	}
	var I = {
		change: function(e, n, r) {
			var i, a, o = e.state.vim, s = r[0].anchor, c = r[0].head;
			if (!o.visualMode) {
				a = e.getRange(s, c);
				var l = o.lastEditInputState;
				if (l?.motion == "moveByWords" && !C(a)) {
					var u = /\s+$/.exec(a);
					u && l.motionArgs && l.motionArgs.forward && (c = R(c, 0, -u[0].length), a = a.slice(0, -u[0].length));
				}
				n.linewise && (s = new t(s.line, Ze(e.getLine(s.line))), c.line > s.line && (c = new t(c.line - 1, Number.MAX_VALUE))), e.replaceRange("", s, c), i = s;
			} else if (n.fullLine) c.ch = Number.MAX_VALUE, c.line--, e.setSelection(s, c), a = e.getSelection(), e.replaceSelection(""), i = s;
			else {
				a = e.getSelection();
				var d = we("", r.length);
				e.replaceSelections(d), i = V(r[0].head, r[0].anchor);
			}
			A.registerController.pushText(n.registerName, "change", a, n.linewise, r.length > 1), Ee.enterInsertMode(e, { head: i }, e.state.vim);
		},
		delete: function(e, n, r) {
			var i, a, o = e.state.vim;
			if (o.visualBlock) {
				a = e.getSelection();
				var s = we("", r.length);
				e.replaceSelections(s), i = V(r[0].head, r[0].anchor);
			} else {
				var c = r[0].anchor, l = r[0].head;
				n.linewise && l.line != e.firstLine() && c.line == e.lastLine() && c.line == l.line - 1 && (c.line == e.firstLine() ? c.ch = 0 : c = new t(c.line - 1, H(e, c.line - 1))), a = e.getRange(c, l), e.replaceRange("", c, l), i = c, n.linewise && (i = Se.moveToFirstNonWhiteSpaceCharacter(e, c));
			}
			return A.registerController.pushText(n.registerName, "delete", a, n.linewise, o.visualBlock), L(e, i);
		},
		indent: function(e, t, n) {
			var r = e.state.vim, i = r.visualMode && t.repeat || 1;
			if (r.visualBlock) {
				for (var a = e.getOption("tabSize"), o = e.getOption("indentWithTabs") ? "	" : " ".repeat(a), s, c = n.length - 1; c >= 0; c--) if (s = V(n[c].anchor, n[c].head), t.indentRight) e.replaceRange(o.repeat(i), s, s);
				else {
					for (var l = e.getLine(s.line), u = 0, d = 0; d < i; d++) {
						var f = l[s.ch + u];
						if (f == "	") u++;
						else if (f == " ") {
							u++;
							for (var p = 1; p < o.length && (f = l[s.ch + u], f === " "); p++) u++;
						} else break;
					}
					e.replaceRange("", s, R(s, 0, u));
				}
				return s;
			}
			if (e.indentMore) for (var d = 0; d < i; d++) t.indentRight ? e.indentMore() : e.indentLess();
			else {
				var m = n[0].anchor.line, h = r.visualBlock ? n[n.length - 1].anchor.line : n[0].head.line;
				t.linewise && h--;
				for (var c = m; c <= h; c++) for (var d = 0; d < i; d++) e.indentLine(c, t.indentRight);
			}
			return Se.moveToFirstNonWhiteSpaceCharacter(e, n[0].anchor);
		},
		indentAuto: function(e, t, n) {
			return e.execCommand("indentAuto"), Se.moveToFirstNonWhiteSpaceCharacter(e, n[0].anchor);
		},
		hardWrap: function(e, n, r, i) {
			if (e.hardWrap) {
				var a = r[0].anchor.line, o = r[0].head.line;
				n.linewise && o--;
				var s = e.hardWrap({
					from: a,
					to: o
				});
				return s > a && n.linewise && s--, n.keepCursor ? i : new t(s, 0);
			}
		},
		toggleComment: function(e, t, n, r, i) {
			return e.execCommand("toggleLineComment"), i;
		},
		changeCase: function(e, t, n, r, i) {
			for (var a = e.getSelections(), o = [], s = t.toLower, c = 0; c < a.length; c++) {
				var l = a[c], u = "";
				if (s === !0) u = l.toLowerCase();
				else if (s === !1) u = l.toUpperCase();
				else for (var d = 0; d < l.length; d++) {
					var f = l.charAt(d);
					u += S(f) ? f.toLowerCase() : f.toUpperCase();
				}
				o.push(u);
			}
			return e.replaceSelections(o), t.shouldMoveCursor ? i : !e.state.vim.visualMode && t.linewise && n[0].anchor.line + 1 == n[0].head.line ? Se.moveToFirstNonWhiteSpaceCharacter(e, r) : t.linewise ? r : V(n[0].anchor, n[0].head);
		},
		yank: function(e, t, n, r) {
			var i = e.state.vim, a = e.getSelection(), o = i.visualMode ? V(i.sel.anchor, i.sel.head, n[0].head, n[0].anchor) : r;
			return A.registerController.pushText(t.registerName, "yank", a, t.linewise, i.visualBlock), U(e, (Math.abs(e.getCursor("end").line - e.getCursor("start").line) || 1) + " lines yanked" + (t.registerName ? " into \"" + t.registerName : ""), !1, 1500), o;
		},
		rot13: function(e, t, n, r, i) {
			for (var a = e.getSelections(), o = [], s = 0; s < a.length; s++) {
				let e = a[s].split("").map((e) => {
					let t = e.charCodeAt(0);
					return t >= 65 && t <= 90 ? String.fromCharCode(65 + (t - 65 + 13) % 26) : t >= 97 && t <= 122 ? String.fromCharCode(97 + (t - 97 + 13) % 26) : e;
				}).join("");
				o.push(e);
			}
			return e.replaceSelections(o), t.shouldMoveCursor ? i : !e.state.vim.visualMode && t.linewise && n[0].anchor.line + 1 == n[0].head.line ? Se.moveToFirstNonWhiteSpaceCharacter(e, r) : t.linewise ? r : V(n[0].anchor, n[0].head);
		}
	};
	function Te(e, t) {
		I[e] = t;
	}
	var Ee = {
		jumpListWalk: function(e, t, n) {
			if (!n.visualMode) {
				var r = t.repeat || 1, i = t.forward, a = A.jumpList.move(e, i ? r : -r), o = a ? a.find() : void 0;
				o ||= e.getCursor(), e.setCursor(o);
			}
		},
		scroll: function(e, t, n) {
			if (!n.visualMode) {
				var r = t.repeat || 1, i = e.defaultTextHeight(), a = e.getScrollInfo().top, o = i * r, s = t.forward ? a + o : a - o, c = z(e.getCursor()), l = e.charCoords(c, "local");
				if (t.forward) s > l.top ? (c.line += (s - l.top) / i, c.line = Math.ceil(c.line), e.setCursor(c), l = e.charCoords(c, "local"), e.scrollTo(null, l.top)) : e.scrollTo(null, s);
				else {
					var u = s + e.getScrollInfo().clientHeight;
					u < l.bottom ? (c.line -= (l.bottom - u) / i, c.line = Math.floor(c.line), e.setCursor(c), l = e.charCoords(c, "local"), e.scrollTo(null, l.bottom - e.getScrollInfo().clientHeight)) : e.scrollTo(null, s);
				}
			}
		},
		scrollToCursor: function(e, n) {
			var r = e.getCursor().line, i = e.charCoords(new t(r, 0), "local"), a = e.getScrollInfo().clientHeight, o = i.top;
			switch (n.position) {
				case "center":
					o = i.bottom - a / 2;
					break;
				case "bottom":
					var s = new t(r, e.getLine(r).length - 1), c = e.charCoords(s, "local").bottom - o;
					o = o - a + c;
			}
			e.scrollTo(null, o);
		},
		replayMacro: function(e, t, n) {
			var r = t.selectedCharacter || "", i = t.repeat || 1, a = A.macroModeState;
			for (r == "@" ? r = a.latestRegister || "" : a.latestRegister = r; i--;) Qt(e, n, a, r);
		},
		enterMacroRecordMode: function(e, t) {
			var n = A.macroModeState, r = t.selectedCharacter;
			A.registerController.isValidRegister(r) && n.enterMacroRecordMode(e, r);
		},
		toggleOverwrite: function(t) {
			t.state.overwrite ? (t.toggleOverwrite(!1), t.setOption("keyMap", "vim-insert"), e.signal(t, "vim-mode-change", { mode: "insert" })) : (t.toggleOverwrite(!0), t.setOption("keyMap", "vim-replace"), e.signal(t, "vim-mode-change", { mode: "replace" }));
		},
		enterInsertMode: function(r, i, a) {
			if (!r.getOption("readOnly")) {
				a.insertMode = !0, a.insertModeRepeat = i && i.repeat || 1;
				var o = i ? i.insertAt : null, s = a.sel, c = i.head || r.getCursor("head"), l = r.listSelections().length;
				if (o == "eol") c = new t(c.line, H(r, c.line));
				else if (o == "bol") c = new t(c.line, 0);
				else if (o == "charAfter") {
					var u = n(r, c, R(c, 0, 1));
					c = u.end;
				} else if (o == "firstNonBlank") {
					var u = n(r, c, Se.moveToFirstNonWhiteSpaceCharacter(r, c));
					c = u.end;
				} else if (o == "startOfSelectedArea") {
					if (!a.visualMode) return;
					a.visualBlock ? (c = new t(Math.min(s.head.line, s.anchor.line), Math.min(s.head.ch, s.anchor.ch)), l = Math.abs(s.head.line - s.anchor.line) + 1) : c = s.head.line < s.anchor.line ? s.head : new t(s.anchor.line, 0);
				} else if (o == "endOfSelectedArea") {
					if (!a.visualMode) return;
					a.visualBlock ? (c = new t(Math.min(s.head.line, s.anchor.line), Math.max(s.head.ch, s.anchor.ch) + 1), l = Math.abs(s.head.line - s.anchor.line) + 1) : c = s.head.line >= s.anchor.line ? R(s.head, 0, 1) : new t(s.anchor.line, 0);
				} else if (o == "inplace") {
					if (a.visualMode) return;
				} else o == "lastEdit" && (c = Ut(r) || c);
				r.setOption("disableInput", !1), i && i.replace ? (r.toggleOverwrite(!0), r.setOption("keyMap", "vim-replace"), e.signal(r, "vim-mode-change", { mode: "replace" })) : (r.toggleOverwrite(!1), r.setOption("keyMap", "vim-insert"), e.signal(r, "vim-mode-change", { mode: "insert" })), A.macroModeState.isPlaying || (r.on("change", nn), a.insertEnd && a.insertEnd.clear(), a.insertEnd = r.setBookmark(c, { insertLeft: !0 }), e.on(r.getInputField(), "keydown", on)), a.visualMode && Je(r), Be(r, c, l);
			}
		},
		toggleVisualMode: function(r, i, a) {
			var o = i.repeat, s = r.getCursor(), c;
			if (a.visualMode) a.visualLine != !!i.linewise || a.visualBlock != !!i.blockwise ? (a.visualLine = !!i.linewise, a.visualBlock = !!i.blockwise, e.signal(r, "vim-mode-change", {
				mode: "visual",
				subMode: a.visualLine ? "linewise" : a.visualBlock ? "blockwise" : ""
			}), Ge(r)) : Je(r);
			else {
				a.visualMode = !0, a.visualLine = !!i.linewise, a.visualBlock = !!i.blockwise, c = L(r, new t(s.line, s.ch + o - 1));
				var l = n(r, s, c);
				a.sel = {
					anchor: l.start,
					head: l.end
				}, e.signal(r, "vim-mode-change", {
					mode: "visual",
					subMode: a.visualLine ? "linewise" : a.visualBlock ? "blockwise" : ""
				}), Ge(r), ut(r, a, "<", V(s, c)), ut(r, a, ">", Pe(s, c));
			}
		},
		reselectLastSelection: function(t, n, r) {
			var i = r.lastSelection;
			if (r.visualMode && Ue(t, r), i) {
				var a = i.anchorMark.find(), o = i.headMark.find();
				if (!a || !o) return;
				r.sel = {
					anchor: a,
					head: o
				}, r.visualMode = !0, r.visualLine = i.visualLine, r.visualBlock = i.visualBlock, Ge(t), ut(t, r, "<", V(a, o)), ut(t, r, ">", Pe(a, o)), e.signal(t, "vim-mode-change", {
					mode: "visual",
					subMode: r.visualLine ? "linewise" : r.visualBlock ? "blockwise" : ""
				});
			}
		},
		joinLines: function(e, n, r) {
			var i, a;
			if (r.visualMode) {
				if (i = e.getCursor("anchor"), a = e.getCursor("head"), B(a, i)) {
					var o = a;
					a = i, i = o;
				}
				a.ch = H(e, a.line) - 1;
			} else {
				var s = Math.max(n.repeat, 2);
				i = e.getCursor(), a = L(e, new t(i.line + s - 1, 1e400));
			}
			for (var c = 0, l = i.line; l < a.line; l++) {
				c = H(e, i.line);
				var u = "", d = 0;
				if (!n.keepSpaces) {
					var f = e.getLine(i.line + 1);
					d = f.search(/\S/), d == -1 ? d = f.length : u = " ";
				}
				e.replaceRange(u, new t(i.line, c), new t(i.line + 1, d));
			}
			var p = L(e, new t(i.line, c));
			r.visualMode && Je(e, !1), e.setCursor(p);
		},
		newLineAndEnterInsertMode: function(n, r, i) {
			i.insertMode = !0;
			var a = z(n.getCursor());
			a.line === n.firstLine() && !r.after ? (n.replaceRange("\n", new t(n.firstLine(), 0)), n.setCursor(n.firstLine(), 0)) : (a.line = r.after ? a.line : a.line - 1, a.ch = H(n, a.line), n.setCursor(a), (e.commands.newlineAndIndentContinueComment || e.commands.newlineAndIndent)(n)), this.enterInsertMode(n, { repeat: r.repeat }, i);
		},
		paste: function(e, t, n) {
			var r = A.registerController.getRegister(t.registerName);
			if (t.registerName === "+") navigator.clipboard.readText().then((i) => {
				this.continuePaste(e, t, n, i, r);
			});
			else {
				var i = r.toString();
				this.continuePaste(e, t, n, i, r);
			}
		},
		continuePaste: function(e, n, r, i, a) {
			var o = z(e.getCursor());
			if (i) {
				if (n.matchIndent) {
					var s = e.getOption("tabSize"), c = function(e) {
						var t = e.split("	").length - 1, n = e.split(" ").length - 1;
						return t * s + n * 1;
					}, l = c(e.getLine(e.getCursor().line).match(/^\s*/)[0]), u = i.replace(/\n$/, ""), d = i !== u, f = c(i.match(/^\s*/)[0]), i = u.replace(/^\s*/gm, function(t) {
						var n = l + (c(t) - f);
						if (n < 0) return "";
						if (e.getOption("indentWithTabs")) {
							var r = Math.floor(n / s);
							return Array(r + 1).join("	");
						}
						return Array(n + 1).join(" ");
					});
					i += d ? "\n" : "";
				}
				n.repeat > 1 && (i = Array(n.repeat + 1).join(i));
				var p = n.linewise == null ? a.linewise : n.linewise, m = a.blockwise, h = m ? i.split("\n") : void 0;
				if (h) {
					p && h.pop();
					for (var g = 0; g < h.length; g++) h[g] = h[g] == "" ? " " : h[g];
					o.ch += +!!n.after, o.ch = Math.min(H(e, o.line), o.ch);
				} else p ? r.visualMode ? i = r.visualLine ? i.slice(0, -1) : "\n" + i.slice(0, i.length - 1) + "\n" : n.after ? (i = "\n" + i.slice(0, i.length - 1), o.ch = H(e, o.line)) : o.ch = 0 : o.ch += +!!n.after;
				var _;
				if (r.visualMode) {
					r.lastPastedText = i;
					var v, y = He(e, r), b = y[0], x = y[1], S = e.getSelection(), C = e.listSelections(), w = Array(C.length).join("1").split("1");
					r.lastSelection && (v = r.lastSelection.headMark.find()), A.registerController.unnamedRegister.setText(S), m ? (e.replaceSelections(w), x = new t(b.line + i.length - 1, b.ch), e.setCursor(b), ze(e, x), e.replaceSelections(i), _ = b) : r.visualBlock ? (e.replaceSelections(w), e.setCursor(b), e.replaceRange(i, b, b), _ = b) : (e.replaceRange(i, b, x), _ = e.posFromIndex(e.indexFromPos(b) + i.length - 1)), v && (r.lastSelection.headMark = e.setBookmark(v)), p && (_.ch = 0);
				} else if (m && h) {
					e.setCursor(o);
					for (var g = 0; g < h.length; g++) {
						var T = o.line + g;
						T > e.lastLine() && e.replaceRange("\n", new t(T, 0)), H(e, T) < o.ch && Re(e, T, o.ch);
					}
					e.setCursor(o), ze(e, new t(o.line + h.length - 1, o.ch)), e.replaceSelections(h), _ = o;
				} else if (e.replaceRange(i, o), p) {
					var T = n.after ? o.line + 1 : o.line;
					_ = new t(T, Ze(e.getLine(T)));
				} else _ = z(o), /\n/.test(i) || (_.ch += i.length - +!!n.after);
				r.visualMode && Je(e, !1), e.setCursor(_);
			}
		},
		undo: function(t, n) {
			t.operation(function() {
				Me(t, e.commands.undo, n.repeat)(), t.setCursor(L(t, t.getCursor("start")));
			});
		},
		redo: function(t, n) {
			Me(t, e.commands.redo, n.repeat)();
		},
		setRegister: function(e, t, n) {
			n.inputState.registerName = t.selectedCharacter;
		},
		insertRegister: function(e, t, n) {
			var r = t.selectedCharacter, i = A.registerController.getRegister(r), a = i && i.toString();
			a && e.replaceSelection(a);
		},
		oneNormalCommand: function(t, n, r) {
			qt(t, !0), r.insertModeReturn = !0, e.on(t, "vim-command-done", function n() {
				r.visualMode || (r.insertModeReturn && (r.insertModeReturn = !1, r.insertMode || Ee.enterInsertMode(t, {}, r)), e.off(t, "vim-command-done", n));
			});
		},
		setMark: function(e, t, n) {
			var r = t.selectedCharacter;
			r && ut(e, n, r, e.getCursor());
		},
		replace: function(r, i, a) {
			var o = i.selectedCharacter || "", s = r.getCursor(), c, l, u = r.listSelections();
			if (a.visualMode) s = r.getCursor("start"), l = r.getCursor("end");
			else {
				var d = r.getLine(s.line);
				c = s.ch + i.repeat, c > d.length && (c = d.length), l = new t(s.line, c);
			}
			var f = n(r, s, l);
			if (s = f.start, l = f.end, o == "\n") a.visualMode || r.replaceRange("", s, l), (e.commands.newlineAndIndentContinueComment || e.commands.newlineAndIndent)(r);
			else {
				var p = r.getRange(s, l);
				if (p = p.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, o), p = p.replace(/[^\n]/g, o), a.visualBlock) {
					var m = Array(r.getOption("tabSize") + 1).join(" ");
					p = r.getSelection(), p = p.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, o);
					var h = p.replace(/\t/g, m).replace(/[^\n]/g, o).split("\n");
					r.replaceSelections(h);
				} else r.replaceRange(p, s, l);
				a.visualMode ? (s = B(u[0].anchor, u[0].head) ? u[0].anchor : u[0].head, r.setCursor(s), Je(r, !1)) : r.setCursor(R(l, 0, -1));
			}
		},
		incrementNumberToken: function(e, n) {
			for (var r = e.getCursor(), i = e.getLine(r.line), a = /(-?)(?:(0x)([\da-f]+)|(0b|0|)(\d+))/gi, o, s, c, l; (o = a.exec(i)) !== null && (s = o.index, c = s + o[0].length, !(r.ch < c)););
			if (!(!n.backtrack && c <= r.ch)) {
				if (o) {
					var u = o[2] || o[4], d = o[3] || o[5], f = n.increase ? 1 : -1, p = {
						"0b": 2,
						0: 8,
						"": 10,
						"0x": 16
					}[u.toLowerCase()];
					l = (parseInt(o[1] + d, p) + f * n.repeat).toString(p);
					var m = u ? Array(d.length - l.length + 1 + o[1].length).join("0") : "";
					l = l.charAt(0) === "-" ? "-" + u + m + l.substr(1) : u + m + l;
					var h = new t(r.line, s), g = new t(r.line, c);
					e.replaceRange(l, h, g);
				} else return;
				e.setCursor(new t(r.line, s + l.length - 1));
			}
		},
		repeatLastEdit: function(e, t, n) {
			var r = n.lastEditInputState;
			if (r) {
				var i = t.repeat;
				i && t.repeatIsExplicit ? r.repeatOverride = i : i = r.repeatOverride || i, sn(e, n, i, !1);
			}
		},
		indent: function(e, t) {
			e.indentLine(e.getCursor().line, t.indentRight);
		},
		exitInsertMode: function(e, t) {
			qt(e);
		}
	};
	function De(e, t) {
		Ee[e] = t;
	}
	function L(e, n, r) {
		var i = e.state.vim, a = i.insertMode || i.visualMode, o = Math.min(Math.max(e.firstLine(), n.line), e.lastLine()), s = e.getLine(o), c = s.length - 1 + Number(!!a), l = Math.min(Math.max(0, n.ch), c), u = s.charCodeAt(l);
		if (56320 <= u && u <= 57343) {
			var d = 1;
			r && r.line == o && r.ch > l && (d = -1), l += d, l > c && (l -= 2);
		}
		return new t(o, l);
	}
	function Oe(e) {
		var t = {};
		for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
		return t;
	}
	function R(e, n, r) {
		return typeof n == "object" && (r = n.ch, n = n.line), new t(e.line + n, e.ch + r);
	}
	function ke(e, t, n, r) {
		r.operator && (n = "operatorPending");
		for (var i, o = [], s = [], c = N ? t.length - a : 0; c < t.length; c++) {
			var l = t[c];
			n == "insert" && l.context != "insert" || l.context && l.context != n || r.operator && l.type == "action" || !(i = Ae(e, l.keys)) || (i == "partial" && o.push(l), i == "full" && s.push(l));
		}
		return {
			partial: o,
			full: s
		};
	}
	function Ae(e, t) {
		let n = t.slice(-11) == "<character>", r = t.slice(-10) == "<register>";
		if (n || r) {
			var i = t.length - (n ? 11 : 10), a = e.slice(0, i), o = t.slice(0, i);
			return a == o && e.length > i ? "full" : o.indexOf(a) == 0 && "partial";
		}
		return e == t ? "full" : t.indexOf(e) == 0 && "partial";
	}
	function je(e) {
		var t = /^.*(<[^>]+>)$/.exec(e), n = t ? t[1] : e.slice(-1);
		if (n.length > 1) switch (n) {
			case "<CR>":
			case "<S-CR>":
				n = "\n";
				break;
			case "<Space>":
			case "<S-Space>":
				n = " ";
				break;
			default: n = "";
		}
		return n;
	}
	function Me(e, t, n) {
		return function() {
			for (var r = 0; r < n; r++) t(e);
		};
	}
	function z(e) {
		return new t(e.line, e.ch);
	}
	function Ne(e, t) {
		return e.ch == t.ch && e.line == t.line;
	}
	function B(e, t) {
		return e.line < t.line || e.line == t.line && e.ch < t.ch;
	}
	function V(e, t) {
		return arguments.length > 2 && (t = V.apply(void 0, Array.prototype.slice.call(arguments, 1))), B(e, t) ? e : t;
	}
	function Pe(e, t) {
		return arguments.length > 2 && (t = Pe.apply(void 0, Array.prototype.slice.call(arguments, 1))), B(e, t) ? t : e;
	}
	function Fe(e, t, n) {
		var r = B(e, t), i = B(t, n);
		return r && i;
	}
	function H(e, t) {
		return e.getLine(t).length;
	}
	function Ie(e) {
		return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "");
	}
	function Le(e) {
		return e.replace(/([.?*+$\[\]\/\\(){}|\-])/g, "\\$1");
	}
	function Re(e, n, r) {
		var i = H(e, n), a = Array(r - i + 1).join(" ");
		e.setCursor(new t(n, i)), e.replaceRange(a, e.getCursor());
	}
	function ze(e, n) {
		var r = [], i = e.listSelections(), a = z(e.clipPos(n)), o = !Ne(n, a), s = Ve(i, e.getCursor("head")), c = Ne(i[s].head, i[s].anchor), l = i.length - 1, u = l - s > s ? l : 0, d = i[u].anchor, f = Math.min(d.line, a.line), p = Math.max(d.line, a.line), m = d.ch, h = a.ch, g = i[u].head.ch - m, _ = h - m;
		g > 0 && _ <= 0 ? (m++, o || h--) : g < 0 && _ >= 0 ? (m--, c || h++) : g < 0 && _ == -1 && (m--, h++);
		for (var v = f; v <= p; v++) {
			var y = {
				anchor: new t(v, m),
				head: new t(v, h)
			};
			r.push(y);
		}
		return e.setSelections(r), n.ch = h, d.ch = m, d;
	}
	function Be(e, t, n) {
		for (var r = [], i = 0; i < n; i++) {
			var a = R(t, i, 0);
			r.push({
				anchor: a,
				head: a
			});
		}
		e.setSelections(r, 0);
	}
	function Ve(e, t, n) {
		for (var r = 0; r < e.length; r++) {
			var i = n != "head" && Ne(e[r].anchor, t), a = n != "anchor" && Ne(e[r].head, t);
			if (i || a) return r;
		}
		return -1;
	}
	function He(e, t) {
		var n = e.listSelections(), r = n[0], i = n[n.length - 1];
		return [B(r.anchor, r.head) ? r.anchor : r.head, B(i.anchor, i.head) ? i.head : i.anchor];
	}
	function Ue(e, t) {
		var n = t.sel.anchor, r = t.sel.head;
		t.lastPastedText &&= (r = e.posFromIndex(e.indexFromPos(n) + t.lastPastedText.length), void 0), t.lastSelection = {
			anchorMark: e.setBookmark(n),
			headMark: e.setBookmark(r),
			anchor: z(n),
			head: z(r),
			visualMode: t.visualMode,
			visualLine: t.visualLine,
			visualBlock: t.visualBlock
		};
	}
	function We(e, n, r, i) {
		var a = e.state.vim.sel, o = i ? n : a.head, s = i ? n : a.anchor, c;
		return B(r, n) && (c = r, r = n, n = c), B(o, s) ? (o = V(n, o), s = Pe(s, r)) : (s = V(n, s), o = Pe(o, r), o = R(o, 0, -1), o.ch == -1 && o.line != e.firstLine() && (o = new t(o.line - 1, H(e, o.line - 1)))), [s, o];
	}
	function Ge(e, t, n) {
		var r = e.state.vim;
		t ||= r.sel, n ||= r.visualLine ? "line" : r.visualBlock ? "block" : "char";
		var i = Ke(e, t, n);
		e.setSelections(i.ranges, i.primary);
	}
	function Ke(e, n, r, i) {
		var a = z(n.head), o = z(n.anchor);
		if (r == "char") {
			var s = +(!i && !B(n.head, n.anchor)), c = +!!B(n.head, n.anchor);
			return a = R(n.head, 0, s), o = R(n.anchor, 0, c), {
				ranges: [{
					anchor: o,
					head: a
				}],
				primary: 0
			};
		}
		if (r == "line") {
			if (B(n.head, n.anchor)) a.ch = 0, o.ch = H(e, o.line);
			else {
				o.ch = 0;
				var l = e.lastLine();
				a.line > l && (a.line = l), a.ch = H(e, a.line);
			}
			return {
				ranges: [{
					anchor: o,
					head: a
				}],
				primary: 0
			};
		}
		if (r == "block") {
			var u = Math.min(o.line, a.line), d = o.ch, f = Math.max(o.line, a.line), p = a.ch;
			d < p ? p += 1 : d += 1;
			for (var m = f - u + 1, h = a.line == u ? 0 : m - 1, g = [], _ = 0; _ < m; _++) g.push({
				anchor: new t(u + _, d),
				head: new t(u + _, p)
			});
			return {
				ranges: g,
				primary: h
			};
		}
		throw "never happens";
	}
	function qe(e) {
		var t = e.getCursor("head");
		return e.getSelection().length == 1 && (t = V(t, e.getCursor("anchor"))), t;
	}
	function Je(t, n) {
		var r = t.state.vim;
		n !== !1 && t.setCursor(L(t, r.sel.head)), Ue(t, r), r.visualMode = !1, r.visualLine = !1, r.visualBlock = !1, r.insertMode || e.signal(t, "vim-mode-change", { mode: "normal" });
	}
	function Ye(e, t, n) {
		var r = e.getRange(t, n);
		if (/\n\s*$/.test(r)) {
			var i = r.split("\n");
			i.pop();
			for (var a = i.pop(); i.length > 0 && a && C(a); a = i.pop()) n.line--, n.ch = 0;
			a ? (n.line--, n.ch = H(e, n.line)) : n.ch = 0;
		}
	}
	function Xe(e, t, n) {
		t.ch = 0, n.ch = 0, n.line++;
	}
	function Ze(e) {
		if (!e) return 0;
		var t = e.search(/\S/);
		return t == -1 ? e.length : t;
	}
	function Qe(e, { inclusive: n, innerWord: r, bigWord: i, noSymbol: a, multiline: o }, s) {
		var c = s || qe(e), l = e.getLine(c.line), u = l, d = c.line, m = d, h = c.ch, g, _ = a ? f[0] : p[0];
		if (r && /\s/.test(l.charAt(h))) _ = function(e) {
			return /\s/.test(e);
		};
		else {
			for (; !_(l.charAt(h));) if (h++, h >= l.length) {
				if (!o) return null;
				h--, g = at(e, c, !0, i, !0);
				break;
			}
			i ? _ = p[0] : (_ = f[0], _(l.charAt(h)) || (_ = f[1]));
		}
		for (var v = h, y = h; _(l.charAt(y)) && y >= 0;) y--;
		if (y++, g) v = g.to, m = g.line, u = e.getLine(m), !u && v == 0 && v++;
		else for (; _(l.charAt(v)) && v < l.length;) v++;
		if (n) {
			var b = v, x = c.ch <= y && /\s/.test(l.charAt(c.ch));
			if (!x) for (; /\s/.test(u.charAt(v)) && v < u.length;) v++;
			if (b == v || x) {
				for (var S = y; /\s/.test(l.charAt(y - 1)) && y > 0;) y--;
				!y && !x && (y = S);
			}
		}
		return {
			start: new t(d, y),
			end: new t(m, v)
		};
	}
	function $e(t, n, r) {
		var i = n;
		if (!e.findMatchingTag || !e.findEnclosingTag) return {
			start: i,
			end: i
		};
		var a = e.findMatchingTag(t, n) || e.findEnclosingTag(t, n);
		return !a || !a.open || !a.close ? {
			start: i,
			end: i
		} : r ? {
			start: a.open.from,
			end: a.close.to
		} : {
			start: a.open.to,
			end: a.close.from
		};
	}
	function et(e, t, n) {
		Ne(t, n) || A.jumpList.add(e, t, n);
	}
	function tt(e, t) {
		A.lastCharacterSearch.increment = e, A.lastCharacterSearch.forward = t.forward, A.lastCharacterSearch.selectedCharacter = t.selectedCharacter;
	}
	var nt = {
		"(": "bracket",
		")": "bracket",
		"{": "bracket",
		"}": "bracket",
		"[": "section",
		"]": "section",
		"*": "comment",
		"/": "comment",
		m: "method",
		M: "method",
		"#": "preprocess"
	}, rt = {
		bracket: { isComplete: function(e) {
			if (e.nextCh === e.symb) {
				if (e.depth++, e.depth >= 1) return !0;
			} else e.nextCh === e.reverseSymb && e.depth--;
			return !1;
		} },
		section: {
			init: function(e) {
				e.curMoveThrough = !0, e.symb = (e.forward ? "]" : "[") === e.symb ? "{" : "}";
			},
			isComplete: function(e) {
				return e.index === 0 && e.nextCh === e.symb;
			}
		},
		comment: { isComplete: function(e) {
			var t = e.lastCh === "*" && e.nextCh === "/";
			return e.lastCh = e.nextCh, t;
		} },
		method: {
			init: function(e) {
				e.symb = e.symb === "m" ? "{" : "}", e.reverseSymb = e.symb === "{" ? "}" : "{";
			},
			isComplete: function(e) {
				return e.nextCh === e.symb;
			}
		},
		preprocess: {
			init: function(e) {
				e.index = 0;
			},
			isComplete: function(e) {
				if (e.nextCh === "#") {
					var t = e.lineText.match(/^#(\w+)/)?.[1];
					if (t === "endif") {
						if (e.forward && e.depth === 0) return !0;
						e.depth++;
					} else if (t === "if") {
						if (!e.forward && e.depth === 0) return !0;
						e.depth--;
					}
					if (t === "else" && e.depth === 0) return !0;
				}
				return !1;
			}
		}
	};
	function it(e, n, r, i) {
		var a = z(e.getCursor()), o = r ? 1 : -1, s = r ? e.lineCount() : -1, c = a.ch, l = a.line, u = e.getLine(l), d = {
			lineText: u,
			nextCh: u.charAt(c),
			lastCh: null,
			index: c,
			symb: i,
			reverseSymb: (r ? {
				")": "(",
				"}": "{"
			} : {
				"(": ")",
				"{": "}"
			})[i],
			forward: r,
			depth: 0,
			curMoveThrough: !1
		}, f = nt[i];
		if (!f) return a;
		var p = rt[f].init, m = rt[f].isComplete;
		for (p && p(d); l !== s && n;) {
			if (d.index += o, d.nextCh = d.lineText.charAt(d.index), !d.nextCh) {
				if (l += o, d.lineText = e.getLine(l) || "", o > 0) d.index = 0;
				else {
					var h = d.lineText.length;
					d.index = h > 0 ? h - 1 : 0;
				}
				d.nextCh = d.lineText.charAt(d.index);
			}
			m(d) && (a.line = l, a.ch = d.index, n--);
		}
		return d.nextCh || d.curMoveThrough ? new t(l, d.index) : a;
	}
	function at(e, t, n, r, i) {
		var a = t.line, o = t.ch, s = e.getLine(a), c = n ? 1 : -1, l = r ? p : f;
		if (i && s == "") {
			if (a += c, s = e.getLine(a), !v(e, a)) return null;
			o = n ? 0 : s.length;
		}
		for (;;) {
			if (i && s == "") return {
				from: 0,
				to: 0,
				line: a
			};
			for (var u = c > 0 ? s.length : -1, d = u, m = u; o != u;) {
				for (var h = !1, g = 0; g < l.length && !h; ++g) if (l[g](s.charAt(o))) {
					for (d = o; o != u && l[g](s.charAt(o));) o += c;
					if (m = o, h = d != m, d == t.ch && a == t.line && m == d + c) continue;
					return {
						from: Math.min(d, m + 1),
						to: Math.max(d, m),
						line: a
					};
				}
				h || (o += c);
			}
			if (a += c, !v(e, a)) return null;
			s = e.getLine(a), o = c > 0 ? 0 : s.length;
		}
	}
	function ot(e, n, r, i, a, o) {
		var s = z(n), c = [];
		(i && !a || !i && a) && r++;
		for (var l = !(i && a), u = 0; u < r; u++) {
			var d = at(e, n, i, o, l);
			if (!d) {
				var f = H(e, e.lastLine());
				c.push(i ? {
					line: e.lastLine(),
					from: f,
					to: f
				} : {
					line: 0,
					from: 0,
					to: 0
				});
				break;
			}
			c.push(d), n = new t(d.line, i ? d.to - 1 : d.from);
		}
		var p = c.length != r, m = c[0], h = c.pop();
		return i && !a ? (p || m.from == s.ch && m.line == s.line || (h = c.pop()), h && new t(h.line, h.from)) : i && a ? h && new t(h.line, h.to - 1) : !i && a ? (p || m.to == s.ch && m.line == s.line || (h = c.pop()), h && new t(h.line, h.to)) : h && new t(h.line, h.from);
	}
	function st(e, n, r, i, a) {
		var o = new t(n.line + r.repeat - 1, 1e400), s = e.clipPos(o);
		return s.ch--, a || (i.lastHPos = 1e400, i.lastHSPos = e.charCoords(s, "div").left), o;
	}
	function ct(e, n, r, i, a) {
		if (i) {
			for (var o = a || e.getCursor(), s = o.ch, c, l = 0; l < n; l++) {
				var u = e.getLine(o.line);
				if (c = dt(s, u, i, r, !0), c == -1) return;
				s = c;
			}
			if (c != null) return new t(e.getCursor().line, c);
		}
	}
	function lt(e, n) {
		return L(e, new t(e.getCursor().line, n - 1));
	}
	function ut(e, t, n, r) {
		(T(n, m) || g.test(n)) && (t.marks[n] && t.marks[n].clear(), t.marks[n] = e.setBookmark(r));
	}
	function dt(e, t, n, r, i) {
		var a;
		return r ? (a = t.indexOf(n, e + 1), a != -1 && !i && --a) : (a = t.lastIndexOf(n, e - 1), a != -1 && !i && (a += 1)), a;
	}
	function ft(e, n, r, i, a) {
		var o = n.line, s = e.firstLine(), c = e.lastLine(), l, u, d = o;
		function f(t) {
			return !e.getLine(t);
		}
		function p(e, t, n) {
			return n ? f(e) != f(e + t) : !f(e) && f(e + t);
		}
		if (i) {
			for (; s <= d && d <= c && r > 0;) p(d, i) && r--, d += i;
			return {
				start: new t(d, 0),
				end: n
			};
		}
		var m = e.state.vim;
		if (m.visualLine && p(o, 1, !0)) {
			var h = m.sel.anchor;
			p(h.line, -1, !0) && (a && h.line == o || (o += 1));
		}
		var g = f(o);
		for (d = o; d <= c && r; d++) p(d, 1, !0) && (a && f(d) == g || r--);
		for (u = new t(d, 0), d > c && !g ? g = !0 : a = !1, d = o; d > s && (a && f(d) != g && d != o || !p(d, -1, !0)); d--);
		return l = new t(d, 0), {
			start: l,
			end: u
		};
	}
	function pt(e, n, r, i, a) {
		function o(e) {
			e.line !== null && (e.pos + e.dir < 0 || e.pos + e.dir >= e.line.length ? e.line = null : e.pos += e.dir);
		}
		function s(e, t, n, r) {
			var i = {
				line: e.getLine(t),
				ln: t,
				pos: n,
				dir: r
			};
			if (i.line === "") return {
				ln: i.ln,
				pos: i.pos
			};
			var s = i.pos;
			for (o(i); i.line !== null;) {
				if (s = i.pos, w(i.line[i.pos])) {
					if (a) {
						for (o(i); i.line !== null && C(i.line[i.pos]);) s = i.pos, o(i);
						return {
							ln: i.ln,
							pos: s + 1
						};
					}
					return {
						ln: i.ln,
						pos: i.pos + 1
					};
				}
				o(i);
			}
			return {
				ln: i.ln,
				pos: s + 1
			};
		}
		function c(e, t, n, r) {
			var i = e.getLine(t), s = {
				line: i,
				ln: t,
				pos: n,
				dir: r
			};
			if (s.line === "") return {
				ln: s.ln,
				pos: s.pos
			};
			var c = s.pos;
			for (o(s); s.line !== null;) {
				if (!C(s.line[s.pos]) && !w(s.line[s.pos])) c = s.pos;
				else if (w(s.line[s.pos])) return a && C(s.line[s.pos + 1]) ? {
					ln: s.ln,
					pos: s.pos + 1
				} : {
					ln: s.ln,
					pos: c
				};
				o(s);
			}
			return s.line = i, a && C(s.line[s.pos]) ? {
				ln: s.ln,
				pos: s.pos
			} : {
				ln: s.ln,
				pos: c
			};
		}
		for (var l = {
			ln: n.line,
			pos: n.ch
		}; r > 0;) l = i < 0 ? c(e, l.ln, l.pos, i) : s(e, l.ln, l.pos, i), r--;
		return new t(l.ln, l.pos);
	}
	function mt(e, n, r, i) {
		function a(e, t) {
			if (t.line !== null) {
				if (t.pos + t.dir < 0 || t.pos + t.dir >= t.line.length) {
					if (t.ln += t.dir, !v(e, t.ln)) {
						t.line = null;
						return;
					}
					t.line = e.getLine(t.ln), t.pos = t.dir > 0 ? 0 : t.line.length - 1;
				} else t.pos += t.dir;
			}
		}
		function o(e, t, n, r) {
			var i = e.getLine(t), o = i === "", s = {
				line: i,
				ln: t,
				pos: n,
				dir: r
			}, c = {
				ln: s.ln,
				pos: s.pos
			}, l = s.line === "";
			for (a(e, s); s.line !== null;) {
				if (c.ln = s.ln, c.pos = s.pos, s.line === "" && !l || o && s.line !== "" && !C(s.line[s.pos])) return {
					ln: s.ln,
					pos: s.pos
				};
				w(s.line[s.pos]) && !o && (s.pos === s.line.length - 1 || C(s.line[s.pos + 1])) && (o = !0), a(e, s);
			}
			var i = e.getLine(c.ln);
			c.pos = 0;
			for (var u = i.length - 1; u >= 0; --u) if (!C(i[u])) {
				c.pos = u;
				break;
			}
			return c;
		}
		function s(e, t, n, r) {
			var i = e.getLine(t), o = {
				line: i,
				ln: t,
				pos: n,
				dir: r
			}, s = o.ln, c = null, l = o.line === "";
			for (a(e, o); o.line !== null;) {
				if (o.line === "" && !l) return c === null ? {
					ln: o.ln,
					pos: o.pos
				} : {
					ln: s,
					pos: c
				};
				if (w(o.line[o.pos]) && c !== null && (o.ln !== s || o.pos + 1 !== c)) return {
					ln: s,
					pos: c
				};
				o.line !== "" && !C(o.line[o.pos]) && (l = !1, s = o.ln, c = o.pos), a(e, o);
			}
			var i = e.getLine(s);
			c = 0;
			for (var u = 0; u < i.length; ++u) if (!C(i[u])) {
				c = u;
				break;
			}
			return {
				ln: s,
				pos: c
			};
		}
		for (var c = {
			ln: n.line,
			pos: n.ch
		}; r > 0;) c = i < 0 ? s(e, c.ln, c.pos, i) : o(e, c.ln, c.pos, i), r--;
		return new t(c.ln, c.pos);
	}
	function ht(e, n, r, i) {
		var a = n, o = {
			"(": /[()]/,
			")": /[()]/,
			"[": /[[\]]/,
			"]": /[[\]]/,
			"{": /[{}]/,
			"}": /[{}]/,
			"<": /[<>]/,
			">": /[<>]/
		}[r], s = {
			"(": "(",
			")": "(",
			"[": "[",
			"]": "[",
			"{": "{",
			"}": "{",
			"<": "<",
			">": "<"
		}[r], c = +(e.getLine(a.line).charAt(a.ch) === s), l = e.scanForBracket(new t(a.line, a.ch + c), -1, void 0, { bracketRegex: o }), u = e.scanForBracket(new t(a.line, a.ch + c), 1, void 0, { bracketRegex: o });
		if (!l || !u) return null;
		var d = l.pos, f = u.pos;
		if (d.line == f.line && d.ch > f.ch || d.line > f.line) {
			var p = d;
			d = f, f = p;
		}
		return i ? f.ch += 1 : d.ch += 1, {
			start: d,
			end: f
		};
	}
	function gt(e, n, r, i) {
		var a = z(n), o = e.getLine(a.line).split(""), s, c, l, u, d = o.indexOf(r);
		if (a.ch < d) a.ch = d;
		else if (d < a.ch && o[a.ch] == r) {
			var f = /string/.test(e.getTokenTypeAt(R(n, 0, 1))), p = /string/.test(e.getTokenTypeAt(n));
			(!f || p) && (c = a.ch, --a.ch);
		}
		if (o[a.ch] == r && !c) s = a.ch + 1;
		else for (l = a.ch; l > -1 && !s; l--) o[l] == r && (s = l + 1);
		if (s && !c) for (l = s, u = o.length; l < u && !c; l++) o[l] == r && (c = l);
		return !s || !c ? {
			start: a,
			end: a
		} : (i && (--s, ++c), {
			start: new t(a.line, s),
			end: new t(a.line, c)
		});
	}
	D("pcre", !0, "boolean");
	class _t {
		constructor() {
			this.highlightTimeout;
		}
		getQuery() {
			return A.query;
		}
		setQuery(e) {
			A.query = e;
		}
		getOverlay() {
			return this.searchOverlay;
		}
		setOverlay(e) {
			this.searchOverlay = e;
		}
		isReversed() {
			return A.isReversed;
		}
		setReversed(e) {
			A.isReversed = e;
		}
		getScrollbarAnnotate() {
			return this.annotate;
		}
		setScrollbarAnnotate(e) {
			this.annotate = e;
		}
	}
	function vt(e) {
		var t = e.state.vim;
		return t.searchState_ ||= new _t();
	}
	function yt(e) {
		return xt(e, "/");
	}
	function bt(e) {
		return St(e, "/");
	}
	function xt(e, t) {
		var n = St(e, t) || [];
		if (!n.length) return [];
		var r = [];
		if (n[0] === 0) {
			for (var i = 0; i < n.length; i++) typeof n[i] == "number" && r.push(e.substring(n[i] + 1, n[i + 1]));
			return r;
		}
	}
	function St(e, t) {
		t ||= "/";
		for (var n = !1, r = [], i = 0; i < e.length; i++) {
			var a = e.charAt(i);
			!n && a == t && r.push(i), n = !n && a == "\\";
		}
		return r;
	}
	function Ct(e) {
		var t = {
			V: "|(){+?*.[$^",
			M: "|(){+?*.[",
			m: "|(){+?",
			v: "<>"
		}, n = {
			">": "(?<=[\\w])(?=[^\\w]|$)",
			"<": "(?<=[^\\w]|^)(?=[\\w])"
		}, r = t.m, i = e.replace(/\\.|[\[|(){+*?.$^<>]/g, function(e) {
			if (e[0] === "\\") {
				var i = e[1];
				return i === "}" || r.indexOf(i) != -1 ? i : i in t ? (r = t[i], "") : i in n ? n[i] : e;
			}
			return r.indexOf(e) == -1 ? e : n[e] || "\\" + e;
		}), a = i.indexOf("\\zs");
		return a != -1 && (i = "(?<=" + i.slice(0, a) + ")" + i.slice(a + 3)), a = i.indexOf("\\ze"), a != -1 && (i = i.slice(0, a) + "(?=" + i.slice(a + 3) + ")"), i;
	}
	var wt = {
		"\\n": "\n",
		"\\r": "\r",
		"\\t": "	"
	};
	function Tt(e) {
		for (var t = !1, n = [], r = -1; r < e.length; r++) {
			var i = e.charAt(r) || "", a = e.charAt(r + 1) || "";
			wt[i + a] ? (n.push(wt[i + a]), r++) : t ? (n.push(i), t = !1) : i === "\\" ? (t = !0, x(a) || a === "$" ? n.push("$") : a !== "/" && a !== "\\" && n.push("\\")) : (i === "$" && n.push("$"), n.push(i), a === "/" && n.push("\\"));
		}
		return n.join("");
	}
	var Et = {
		"\\/": "/",
		"\\\\": "\\",
		"\\n": "\n",
		"\\r": "\r",
		"\\t": "	",
		"\\&": "&"
	};
	function Dt(t) {
		for (var n = new e.StringStream(t), r = []; !n.eol();) {
			for (; n.peek() && n.peek() != "\\";) r.push(n.next());
			var i = !1;
			for (var a in Et) if (n.match(a, !0)) {
				i = !0, r.push(Et[a]);
				break;
			}
			i || r.push(n.next());
		}
		return r.join("");
	}
	function Ot(e, t, n) {
		A.registerController.getRegister("/").setText(e);
		var r = bt(e), i, a;
		return r.length ? (i = e.substring(0, r[0]), a = e.substring(r[0]).indexOf("i") != -1) : i = e, i ? (O("pcre") || (i = Ct(i)), n && (t = /^[^A-Z]*$/.test(i)), new RegExp(i, t || a ? "im" : "m")) : null;
	}
	function kt(e) {
		typeof e == "string" && (e = document.createElement(e));
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			if (n) {
				if (typeof n != "object" && (n = document.createTextNode(n)), n.nodeType) e.appendChild(n);
				else for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (r[0] === "$" ? e.style[r.slice(1)] = n[r] : typeof n[r] == "function" ? e[r] = n[r] : e.setAttribute(r, n[r]));
			}
		}
		return e;
	}
	function U(e, t, n, r) {
		var i = kt("div", {
			$color: "red",
			$whiteSpace: "pre",
			class: "cm-vim-message"
		}, t);
		e.openNotification ? n ? (i = kt("div", {}, i, kt("div", {}, "Press ENTER or type command to continue")), e.state.closeVimNotification && e.state.closeVimNotification(), e.state.closeVimNotification = e.openNotification(i, {
			bottom: !0,
			duration: 0
		})) : e.openNotification(i, {
			bottom: !0,
			duration: r || 15e3
		}) : r || alert(i.innerText);
	}
	function At(e, t) {
		return kt("div", {
			$display: "flex",
			$flex: 1
		}, kt("span", {
			$fontFamily: "monospace",
			$whiteSpace: "pre",
			$flex: 1,
			$display: "flex"
		}, e, kt("input", {
			type: "text",
			autocorrect: "off",
			autocapitalize: "off",
			spellcheck: "false",
			$flex: 1
		})), t && kt("span", { $color: "#888" }, t));
	}
	function jt(e, t) {
		if (oe.length) t.value ||= "", P = t;
		else {
			var n = At(t.prefix, t.desc);
			if (e.openDialog) e.openDialog(n, t.onClose, {
				onKeyDown: t.onKeyDown,
				onKeyUp: t.onKeyUp,
				bottom: !0,
				selectValueOnOpen: !1,
				value: t.value
			});
			else {
				var r = "";
				typeof t.prefix != "string" && t.prefix && (r += t.prefix.textContent), t.desc && (r += " " + t.desc), t.onClose?.(prompt(r, ""));
			}
		}
	}
	function Mt(e, t) {
		return e instanceof RegExp && t instanceof RegExp && e.flags == t.flags && e.source == t.source;
	}
	function Nt(e, t, n, r) {
		if (t) {
			var i = vt(e), a = Ot(t, !!n, !!r);
			if (a) return It(e, a), Mt(a, i.getQuery()) || i.setQuery(a), a;
		}
	}
	function Pt(e) {
		if (e.source.charAt(0) == "^") var t = !0;
		return {
			token: function(n) {
				if (t && !n.sol()) n.skipToEnd();
				else {
					var r = n.match(e, !1);
					if (r) return r[0].length == 0 ? (n.next(), "searching") : !n.sol() && (n.backUp(1), !e.exec(n.next() + r[0])) ? (n.next(), null) : (n.match(e), "searching");
					for (; !n.eol() && (n.next(), !n.match(e, !1)););
				}
			},
			query: e
		};
	}
	var Ft = 0;
	function It(e, t) {
		clearTimeout(Ft);
		var n = vt(e);
		n.highlightTimeout = Ft, Ft = setTimeout(function() {
			if (e.state.vim) {
				var n = vt(e);
				n.highlightTimeout = void 0;
				var r = n.getOverlay();
				r && t == r.query || (r && e.removeOverlay(r), r = Pt(t), e.addOverlay(r), e.showMatchesOnScrollbar && (n.getScrollbarAnnotate() && n.getScrollbarAnnotate().clear(), n.setScrollbarAnnotate(e.showMatchesOnScrollbar(t))), n.setOverlay(r));
			}
		}, 50);
	}
	function Lt(e, n, r, i) {
		return e.operation(function() {
			i === void 0 && (i = 1);
			for (var a = e.getCursor(), o = e.getSearchCursor(r, a), s = 0; s < i; s++) {
				var c = o.find(n);
				if (s == 0 && c && Ne(o.from(), a)) {
					var l = n ? o.from() : o.to();
					c = o.find(n), c && !c[0] && Ne(o.from(), l) && e.getLine(l.line).length == l.ch && (c = o.find(n));
				}
				if (!c && (o = e.getSearchCursor(r, n ? new t(e.lastLine()) : new t(e.firstLine(), 0)), !o.find(n))) return;
			}
			return o.from();
		});
	}
	function Rt(e, n, r, i, a) {
		return e.operation(function() {
			i === void 0 && (i = 1);
			var o = e.getCursor(), s = e.getSearchCursor(r, o), c = s.find(!n);
			!a.visualMode && c && Ne(s.from(), o) && s.find(!n);
			for (var l = 0; l < i; l++) if (c = s.find(n), !c && (s = e.getSearchCursor(r, n ? new t(e.lastLine()) : new t(e.firstLine(), 0)), !s.find(n))) return;
			var u = s.from(), d = s.to();
			return u && d && [u, d];
		});
	}
	function zt(e) {
		var t = vt(e);
		t.highlightTimeout &&= (clearTimeout(t.highlightTimeout), void 0), e.removeOverlay(vt(e).getOverlay()), t.setOverlay(null), t.getScrollbarAnnotate() && (t.getScrollbarAnnotate().clear(), t.setScrollbarAnnotate(null));
	}
	function Bt(e, t, n) {
		return typeof e != "number" && (e = e.line), t instanceof Array ? T(e, t) : typeof n == "number" ? e >= t && e <= n : e == t;
	}
	function Vt(e) {
		var t = e.getScrollInfo(), n = 6, r = 10, i = e.coordsChar({
			left: 0,
			top: n + t.top
		}, "local"), a = t.clientHeight - r + t.top, o = e.coordsChar({
			left: 0,
			top: a
		}, "local");
		return {
			top: i.line,
			bottom: o.line
		};
	}
	function Ht(e, n, r) {
		if (r == "'" || r == "`") return A.jumpList.find(e, -1) || new t(0, 0);
		if (r == ".") return Ut(e);
		var i = n.marks[r];
		return i && i.find();
	}
	function Ut(e) {
		if (e.getLastEditEnd) return e.getLastEditEnd();
		for (var t = e.doc.history.done, n = t.length; n--;) if (t[n].changes) return z(t[n].changes[0].to);
	}
	class Wt {
		constructor() {
			this.commandMap_, this.buildCommandMap_();
		}
		processCommand(e, t, n) {
			var r = this;
			e.operation(function() {
				e.curOp && (e.curOp.isVimOp = !0), r._processCommand(e, t, n);
			});
		}
		_processCommand(t, n, r) {
			var i = t.state.vim, a = A.registerController.getRegister(":"), o = a.toString(), s = new e.StringStream(n);
			a.setText(n);
			var c = r || {};
			c.input = n;
			try {
				this.parseInput_(t, s, c);
			} catch (e) {
				U(t, e + "");
				return;
			}
			i.visualMode && Je(t);
			var l, u;
			if (!c.commandName) c.line !== void 0 && (u = "move");
			else if (l = this.matchCommand_(c.commandName)) {
				if (u = l.name, l.excludeFromCommandHistory && a.setText(o), this.parseCommandArgs_(s, c, l), l.type == "exToKey") {
					ce(t, l.toKeys || "", l);
					return;
				}
				if (l.type == "exToEx") {
					this.processCommand(t, l.toInput || "");
					return;
				}
			}
			if (!u) U(t, "Not an editor command \":" + n + "\"");
			else try {
				Gt[u](t, c), l && l.possiblyAsync || !c.callback || c.callback();
			} catch (e) {
				throw U(t, e + ""), e;
			}
		}
		parseInput_(e, t, n) {
			if (t.eatWhile(":"), t.eat("%")) n.line = e.firstLine(), n.lineEnd = e.lastLine();
			else if (t.eat("*")) {
				var r = e.state.vim.lastSelection, i = r?.anchorMark.find()?.line || 0, a = r?.headMark.find()?.line || 0;
				n.line = Math.max(i, a), n.lineEnd = Math.min(i, a);
			} else n.line = this.parseLineSpec_(e, t), n.line !== void 0 && t.eat(",") && (n.lineEnd = this.parseLineSpec_(e, t));
			n.line == null ? e.state.vim.visualMode ? (n.selectionLine = Ht(e, e.state.vim, "<")?.line, n.selectionLineEnd = Ht(e, e.state.vim, ">")?.line) : n.selectionLine = e.getCursor().line : (n.selectionLine = n.line, n.selectionLineEnd = n.lineEnd), t.eatSpace();
			var o = t.match(/^(\w+|!!|@@|[!#&*<=>@~])/);
			return n.commandName = o ? o[1] : (t.match(/.*/) || [""])[0], n;
		}
		parseLineSpec_(e, t) {
			var n = t.match(/^([\d]+)/);
			if (n) return this.parseLineSpecOffset_(e, t, parseInt(n[1], 10) - 1);
			switch (t.next()) {
				case ".": return this.parseLineSpecOffset_(e, t, e.getCursor().line);
				case "$": return this.parseLineSpecOffset_(e, t, e.lastLine());
				case "'":
					var r = t.next() || "", i = Ht(e, e.state.vim, r);
					if (!i) throw Error("Mark not set");
					return this.parseLineSpecOffset_(e, t, i.line);
				case "-":
				case "+":
				case "/":
				case "?": return t.backUp(1), this.parseLineSpecOffset_(e, t, e.getCursor().line);
				default:
					t.backUp(1);
					return;
			}
		}
		parseLineSpecOffset_(e, n, r) {
			for (;;) {
				var i = n.match(/^([\/\?]|\\[\?\/])|([+-]?)(\d*)/);
				if (!i || !i[0]) break;
				if (i[1]) {
					var a = "", o = !i[1].endsWith("?");
					if (i[1].length == 1) {
						var s = n.match(o ? /^([^\/\\]|\\\/)*/ : /^([^\/\?]|\\\?)*/);
						n.match(o ? /^\/?/ : /^\??/), a = s && s[0];
					}
					a ||= A.registerController.getRegister("/")?.toString() || "";
					var c = new RegExp(a), l = e.getSearchCursor(c, new t(r + +!!o, 0));
					o ? l.findNext() : l.findPrevious();
					var u = l.from();
					if (!u) throw Error("Pattern not found" + c);
					r = u.line;
				} else {
					var d = parseInt(i[2] + (i[3] || "1"), 10);
					r += d;
				}
			}
			return r;
		}
		parseCommandArgs_(e, t, n) {
			if (!e.eol()) {
				t.argString = e.match(/.*/)?.[0];
				var r = n.argDelimiter || /\s+/, i = Ie(t.argString || "").split(r);
				i.length && i[0] && (t.args = i);
			}
		}
		matchCommand_(e) {
			for (var t = e.length; t > 0; t--) {
				var n = e.substring(0, t);
				if (this.commandMap_[n]) {
					var r = this.commandMap_[n];
					if (r.name.indexOf(e) === 0) return r;
				}
			}
		}
		buildCommandMap_() {
			this.commandMap_ = {};
			for (var e = 0; e < o.length; e++) {
				var t = o[e], n = t.shortName || t.name;
				this.commandMap_[n] = t;
			}
		}
		map(e, t, n, r) {
			if (e != ":" && e.charAt(0) == ":") {
				if (n) throw Error("Mode not supported for ex mappings");
				var i = e.substring(1);
				t != ":" && t.charAt(0) == ":" ? this.commandMap_[i] = {
					name: i,
					type: "exToEx",
					toInput: t.substring(1),
					user: !0
				} : this.commandMap_[i] = {
					name: i,
					type: "exToKey",
					toKeys: t,
					user: !0
				};
			} else {
				var a = {
					keys: e,
					type: "keyToKey",
					toKeys: t,
					noremap: !!r
				};
				n && (a.context = n), Jt(a);
			}
		}
		unmap(e, t) {
			if (e != ":" && e.charAt(0) == ":") {
				if (t) throw Error("Mode not supported for ex mappings");
				var n = e.substring(1);
				if (this.commandMap_[n] && this.commandMap_[n].user) return delete this.commandMap_[n], !0;
			} else for (var i = e, a = 0; a < r.length; a++) if (i == r[a].keys && r[a].context === t) return r.splice(a, 1), Xt(i), !0;
		}
	}
	var Gt = {
		colorscheme: function(e, t) {
			!t.args || t.args.length < 1 ? U(e, e.getOption("theme")) : e.setOption("theme", t.args[0]);
		},
		map: function(e, t, n, r) {
			var i = t.args;
			!i || i.length < 2 ? e && U(e, "Invalid mapping: " + t.input) : W.map(i[0], i[1], n, r);
		},
		imap: function(e, t) {
			this.map(e, t, "insert");
		},
		nmap: function(e, t) {
			this.map(e, t, "normal");
		},
		vmap: function(e, t) {
			this.map(e, t, "visual");
		},
		omap: function(e, t) {
			this.map(e, t, "operatorPending");
		},
		noremap: function(e, t) {
			this.map(e, t, void 0, !0);
		},
		inoremap: function(e, t) {
			this.map(e, t, "insert", !0);
		},
		nnoremap: function(e, t) {
			this.map(e, t, "normal", !0);
		},
		vnoremap: function(e, t) {
			this.map(e, t, "visual", !0);
		},
		onoremap: function(e, t) {
			this.map(e, t, "operatorPending", !0);
		},
		unmap: function(e, t, n) {
			var r = t.args;
			(!r || r.length < 1 || !W.unmap(r[0], n)) && e && U(e, "No such mapping: " + t.input);
		},
		mapclear: function(e, t) {
			M.mapclear();
		},
		imapclear: function(e, t) {
			M.mapclear("insert");
		},
		nmapclear: function(e, t) {
			M.mapclear("normal");
		},
		vmapclear: function(e, t) {
			M.mapclear("visual");
		},
		omapclear: function(e, t) {
			M.mapclear("operatorPending");
		},
		move: function(e, t) {
			xe.processCommand(e, e.state.vim, {
				keys: "",
				type: "motion",
				motion: "moveToLineOrEdgeOfDocument",
				motionArgs: {
					forward: !1,
					explicitRepeat: !0,
					linewise: !0
				},
				repeatOverride: t.line + 1
			});
		},
		set: function(e, t) {
			var n = t.args, r = t.setCfg || {};
			if (!n || n.length < 1) e && U(e, "Invalid mapping: " + t.input);
			else {
				var i = n[0].split("="), a = i.shift() || "", o = i.length > 0 ? i.join("=") : void 0, s = !1, c = !1;
				if (a.charAt(a.length - 1) == "?") {
					if (o) throw Error("Trailing characters: " + t.argString);
					a = a.substring(0, a.length - 1), s = !0;
				} else a.charAt(a.length - 1) == "!" && (a = a.substring(0, a.length - 1), c = !0);
				o === void 0 && a.substring(0, 2) == "no" && (a = a.substring(2), o = !1);
				var l = E[a] && E[a].type == "boolean";
				if (l && (c ? o = !O(a, e, r) : o ??= !0), !l && o === void 0 || s) {
					var u = O(a, e, r);
					u instanceof Error ? U(e, u.message) : u === !0 || u === !1 ? U(e, " " + (u ? "" : "no") + a) : U(e, "  " + a + "=" + u);
				} else {
					var d = ee(a, o, e, r);
					d instanceof Error && U(e, d.message);
				}
			}
		},
		setlocal: function(e, t) {
			t.setCfg = { scope: "local" }, this.set(e, t);
		},
		setglobal: function(e, t) {
			t.setCfg = { scope: "global" }, this.set(e, t);
		},
		registers: function(e, t) {
			var n = t.args, r = A.registerController.registers, i = "----------Registers----------\n\n";
			if (n) for (var a = n.join(""), o = 0; o < a.length; o++) {
				var s = a.charAt(o);
				if (A.registerController.isValidRegister(s)) {
					var c = r[s] || new _e();
					i += "\"" + s + "    " + c.toString() + "\n";
				}
			}
			else for (var s in r) {
				var l = r[s].toString();
				l.length && (i += "\"" + s + "    " + l + "\n");
			}
			U(e, i, !0);
		},
		marks: function(e, t) {
			var n = t.args, r = e.state.vim.marks, i = "-----------Marks-----------\nmark	line	col\n\n";
			if (n) for (var a = n.join(""), o = 0; o < a.length; o++) {
				var s = a.charAt(o), c = r[s] && r[s].find();
				c && (i += s + "	" + c.line + "	" + c.ch + "\n");
			}
			else for (var s in r) {
				var c = r[s] && r[s].find();
				c && (i += s + "	" + c.line + "	" + c.ch + "\n");
			}
			U(e, i, !0);
		},
		sort: function(n, r) {
			var i, a, o, s, c, l;
			function u() {
				if (r.argString) {
					var t = new e.StringStream(r.argString);
					if (t.eat("!") && (i = !0), t.eol()) return;
					if (!t.eatSpace()) return "Invalid arguments";
					var n = t.match(/([dinuoxr]+)?\s*(\/.+\/)?\s*/);
					if (!n || !t.eol()) return "Invalid arguments";
					if (n[1]) {
						l = n[1].indexOf("r") != -1, a = n[1].indexOf("i") != -1, o = n[1].indexOf("u") != -1;
						var u = n[1].indexOf("d") != -1 || n[1].indexOf("n") != -1, d = n[1].indexOf("x") != -1, f = n[1].indexOf("o") != -1;
						if (Number(u) + Number(d) + Number(f) > 1) return "Invalid arguments";
						s = u && "decimal" || d && "hex" || f && "octal";
					}
					n[2] && (c = new RegExp(n[2].substr(1, n[2].length - 2), a ? "i" : ""));
				}
			}
			var d = u();
			if (d) {
				U(n, d + ": " + r.argString);
				return;
			}
			var f = r.line || n.firstLine(), p = r.lineEnd || r.line || n.lastLine();
			if (f == p) return;
			var m = new t(f, 0), h = new t(p, H(n, p)), g = n.getRange(m, h).split("\n"), _ = s == "decimal" ? /(-?)([\d]+)/ : s == "hex" ? /(-?)(?:0x)?([0-9a-f]+)/i : s == "octal" ? /([0-7]+)/ : null, v = s == "decimal" ? 10 : s == "hex" ? 16 : s == "octal" ? 8 : void 0, y = [], b = [];
			if (s || c) for (var x = 0; x < g.length; x++) {
				var S = c ? g[x].match(c) : null;
				S && S.index != null && !l && (S[0] = g[x].slice(S.index + S[0].length)), S && S[0] != "" ? y.push(S) : _ && _.exec(g[x]) ? y.push(g[x]) : b.push(g[x]);
			}
			else b = g;
			function C(e, t) {
				if (i) {
					var n = e;
					e = t, t = n;
				}
				a && (e = e.toLowerCase(), t = t.toLowerCase());
				var r = _ && _.exec(e), o = _ && _.exec(t);
				return !r || !o ? e < t ? -1 : 1 : parseInt((r[1] + r[2]).toLowerCase(), v) - parseInt((o[1] + o[2]).toLowerCase(), v);
			}
			function w(e, t) {
				if (i) {
					var n = e;
					e = t, t = n;
				}
				return a && (e[0] = e[0].toLowerCase(), t[0] = t[0].toLowerCase()), e[0] < t[0] ? -1 : 1;
			}
			if (y.sort(c ? w : C), c) for (var x = 0; x < y.length; x++) y[x] = y[x].input;
			else s || b.sort(C);
			if (g = i ? y.concat(b) : b.concat(y), o) {
				var T = g, E;
				g = [];
				for (var x = 0; x < T.length; x++) T[x] != E && g.push(T[x]), E = T[x];
			}
			n.replaceRange(g.join("\n"), m, h);
		},
		vglobal: function(e, t) {
			this.global(e, t);
		},
		normal: function(e, t) {
			var n = !1, r = t.argString;
			if (r && r[0] == "!" && (r = r.slice(1), n = !0), r = r.trimStart(), !r) U(e, "Argument is required.");
			else {
				var i = t.line;
				if (typeof i == "number") for (var a = isNaN(t.lineEnd) ? i : t.lineEnd, o = i; o <= a; o++) e.setCursor(o, 0), ce(e, t.argString.trimStart(), { noremap: n }), e.state.vim.insertMode && qt(e, !0);
				else ce(e, t.argString.trimStart(), { noremap: n }), e.state.vim.insertMode && qt(e, !0);
			}
		},
		global: function(e, t) {
			var n = t.argString;
			if (!n) U(e, "Regular Expression missing from global");
			else {
				var r = t.commandName[0] === "v";
				n[0] === "!" && t.commandName[0] === "g" && (r = !0, n = n.slice(1));
				var i = t.line === void 0 ? e.firstLine() : t.line, a = t.lineEnd || t.line || e.lastLine(), o = yt(n), s = n, c = "";
				if (o && o.length && (s = o[0], c = o.slice(1, o.length).join("/")), s) try {
					Nt(e, s, !0, !0);
				} catch {
					U(e, "Invalid regex: " + s);
					return;
				}
				for (var l = vt(e).getQuery(), u = [], d = i; d <= a; d++) {
					var f = e.getLine(d);
					l.test(f) !== r && u.push(c ? e.getLineHandle(d) : f);
				}
				if (!c) U(e, u.join("\n"));
				else {
					var p = 0, m = function() {
						if (p < u.length) {
							var t = u[p++], n = e.getLineNumber(t);
							if (n == null) {
								m();
								return;
							}
							var r = n + 1 + c;
							W.processCommand(e, r, { callback: m });
						} else e.releaseLineHandles && e.releaseLineHandles();
					};
					m();
				}
			}
		},
		substitute: function(e, n) {
			if (!e.getSearchCursor) throw Error("Search feature not available. Requires searchcursor.js or any other getSearchCursor implementation.");
			var r = n.argString, i = r ? xt(r, r[0]) : [], a = "", o = "", s, c, l, u = !1, d = !1;
			if (i && i.length) a = i[0], O("pcre") && a !== "" && (a = new RegExp(a).source), o = i[1], o !== void 0 && (o = O("pcre") ? Dt(o.replace(/([^\\])&/g, "$1$$&")) : Tt(o), A.lastSubstituteReplacePart = o), s = i[2] ? i[2].split(" ") : [];
			else if (r && r.length) {
				U(e, "Substitutions should be of the form :s/pattern/replace/");
				return;
			}
			if (s && (c = s[0], l = parseInt(s[1]), c && (c.indexOf("c") != -1 && (u = !0), c.indexOf("g") != -1 && (d = !0), a = O("pcre") ? a + "/" + c : a.replace(/\//g, "\\/") + "/" + c)), a) try {
				Nt(e, a, !0, !0);
			} catch {
				U(e, "Invalid regex: " + a);
				return;
			}
			if (o ||= A.lastSubstituteReplacePart, o === void 0) U(e, "No previous substitute regular expression");
			else {
				var f = vt(e).getQuery(), p = n.line === void 0 ? e.getCursor().line : n.line, m = n.lineEnd || p;
				p == e.firstLine() && m == e.lastLine() && (m = 1e400), l && (p = m, m = p + l - 1);
				var h = L(e, new t(p, 0)), g = e.getSearchCursor(f, h);
				Kt(e, u, d, p, m, g, f, o, n.callback);
			}
		},
		startinsert: function(e, t) {
			ce(e, t.argString == "!" ? "A" : "i", {});
		},
		redo: e.commands.redo,
		undo: e.commands.undo,
		write: function(t) {
			e.commands.save ? e.commands.save(t) : t.save && t.save();
		},
		nohlsearch: function(e) {
			zt(e);
		},
		yank: function(e, n) {
			var r = n.selectionLine, i = isNaN(n.selectionLineEnd) ? r : n.selectionLineEnd;
			if (i < r) {
				var a = i;
				i = r, r = a;
			}
			var o = e.getRange(new t(r, 0), new t(i + 1, 0)), s = n.args && n.args[0] ? n.args[0] : "0";
			A.registerController.pushText(s, "yank", o, !0, !1), U(e, i + 1 - r + " lines yanked" + (s ? " into \"" + s : ""), !1, 1500);
		},
		put: function(e, n, r) {
			var i = {
				after: !0,
				isEdit: !0,
				matchIndent: !!r,
				repeat: 1,
				lineWise: !0,
				registerName: ""
			}, a = n.args || [];
			a[0] == "!" && (i.after = !1, a.shift()), a[0] && (i.registerName = a[0]);
			var o = n.selectionLine;
			o != null && e.setCursor(new t(o, 0)), Ee.paste(e, i, e.state.vim);
		},
		iput: function(e, t) {
			this.put(e, t, !0);
		},
		delete: function(e, n) {
			var r = n.selectionLine, i = isNaN(n.selectionLineEnd) ? r : n.selectionLineEnd;
			I.delete(e, { linewise: !0 }, [{
				anchor: new t(r, 0),
				head: new t(i + 1, 0)
			}]);
		},
		join: function(e, n) {
			var r = n.selectionLine, i = isNaN(n.selectionLineEnd) ? r : n.selectionLineEnd;
			e.setCursor(new t(r, 0)), Ee.joinLines(e, { repeat: i - r }, e.state.vim);
		},
		delmarks: function(t, n) {
			if (!n.argString || !Ie(n.argString)) U(t, "Argument required");
			else for (var r = t.state.vim, i = new e.StringStream(Ie(n.argString)); !i.eol();) {
				i.eatSpace();
				var a = i.pos;
				if (!i.match(/[a-zA-Z]/, !1)) {
					U(t, "Invalid argument: " + n.argString.substring(a));
					return;
				}
				var o = i.next();
				if (i.match("-", !0)) {
					if (!i.match(/[a-zA-Z]/, !1)) {
						U(t, "Invalid argument: " + n.argString.substring(a));
						return;
					}
					var s = o, c = i.next();
					if (s && c && y(s) == y(c)) {
						var l = s.charCodeAt(0), u = c.charCodeAt(0);
						if (l >= u) {
							U(t, "Invalid argument: " + n.argString.substring(a));
							return;
						}
						for (var d = 0; d <= u - l; d++) {
							var f = String.fromCharCode(l + d);
							delete r.marks[f];
						}
					} else {
						U(t, "Invalid argument: " + s + "-");
						return;
					}
				} else o && delete r.marks[o];
			}
		}
	}, W = new Wt();
	M.defineEx("version", "ve", (e) => {
		U(e, "Codemirror-vim version: <DEV>");
	});
	function Kt(t, n, r, i, a, o, s, c, l) {
		t.state.vim.exMode = !0;
		var u = !1, d = 0, f, p, m;
		function h() {
			t.operation(function() {
				for (; !u;) g(), v();
				y();
			});
		}
		function g() {
			var e = "", n = o.match || o.pos && o.pos.match;
			e = n ? c.replace(/\$(\d{1,3}|[$&])/g, function(e, t) {
				if (t == "$") return "$";
				if (t == "&") return n[0];
				for (var r = t; parseInt(r) >= n.length && r.length > 0;) r = r.slice(0, r.length - 1);
				return r ? n[r] + t.slice(r.length, t.length) : e;
			}) : t.getRange(o.from(), o.to()).replace(s, c);
			var r = o.to().line;
			o.replace(e), p = o.to().line, a += p - r, m = p < r;
		}
		function _() {
			var e = f && z(o.to()), t = o.findNext();
			return t && !t[0] && e && Ne(o.from(), e) && (t = o.findNext()), t && d++, t;
		}
		function v() {
			for (; _() && Bt(o.from(), i, a);) if (r || o.from().line != p || m) {
				t.scrollIntoView(o.from(), 30), t.setSelection(o.from(), o.to()), f = o.from(), u = !1;
				return;
			}
			u = !0;
		}
		function y(e) {
			if (e && e(), t.focus(), f) {
				t.setCursor(f);
				var n = t.state.vim;
				n.exMode = !1, n.lastHPos = n.lastHSPos = f.ch;
			}
			l ? l() : u && U(t, (d ? "Found " + d + " matches" : "No matches found") + " for pattern: " + s + (O("pcre") ? " (set nopcre to use Vim regexps)" : ""));
		}
		function b(n, r, i) {
			switch (e.e_stop(n), fe(n)) {
				case "y":
					g(), v();
					break;
				case "n":
					v();
					break;
				case "a":
					var a = l;
					l = void 0, t.operation(h), l = a;
					break;
				case "l": g();
				case "q":
				case "<Esc>":
				case "<C-c>":
				case "<C-[>": y(i);
			}
			return u && y(i), !0;
		}
		v(), u ? U(t, "No matches for " + s + (O("pcre") ? " (set nopcre to use vim regexps)" : "")) : n ? jt(t, {
			prefix: kt("span", "replace with ", kt("strong", c), " (y/n/a/q/l)"),
			onKeyDown: b
		}) : (h(), l && l());
	}
	function qt(t, n) {
		var r = t.state.vim, i = A.macroModeState, a = A.registerController.getRegister("."), o = i.isPlaying, s = i.lastInsertModeChanges;
		o || (t.off("change", nn), r.insertEnd && r.insertEnd.clear(), r.insertEnd = void 0, e.off(t.getInputField(), "keydown", on)), !o && r.insertModeRepeat && r.insertModeRepeat > 1 && (sn(t, r, r.insertModeRepeat - 1, !0), r.lastEditInputState.repeatOverride = r.insertModeRepeat), delete r.insertModeRepeat, r.insertMode = !1, n || t.setCursor(t.getCursor().line, t.getCursor().ch - 1), t.setOption("keyMap", "vim"), t.setOption("disableInput", !0), t.toggleOverwrite(!1), a.setText(s.changes.join("")), e.signal(t, "vim-mode-change", { mode: "normal" }), i.isRecording && en(i);
	}
	function Jt(e) {
		r.unshift(e), e.keys && Yt(e.keys);
	}
	function Yt(e) {
		e.split(/(<(?:[CSMA]-)*\w+>|.)/i).forEach(function(e) {
			e && (i[e] || (i[e] = 0), i[e]++);
		});
	}
	function Xt(e) {
		e.split(/(<(?:[CSMA]-)*\w+>|.)/i).forEach(function(e) {
			i[e] && i[e]--;
		});
	}
	function Zt(e, t, n, r, i) {
		var a = {
			keys: e,
			type: t
		};
		for (var o in a[t] = n, a[t + "Args"] = r, i) a[o] = i[o];
		Jt(a);
	}
	D("insertModeEscKeysTimeout", 200, "number");
	function Qt(e, t, n, r) {
		var i = A.registerController.getRegister(r);
		if (r == ":") i.keyBuffer[0] && W.processCommand(e, i.keyBuffer[0]), n.isPlaying = !1;
		else {
			var a = i.keyBuffer, o = 0;
			n.isPlaying = !0, n.replaySearchQueries = i.searchQueries.slice(0);
			for (var s = 0; s < a.length; s++) for (var c = a[s], l, u, d = /<(?:[CSMA]-)*\w+>|./gi; l = d.exec(c);) if (u = l[0], M.handleKey(e, u, "macro"), t.insertMode) {
				var f = i.insertModeChanges[o++].changes;
				A.macroModeState.lastInsertModeChanges.changes = f, ln(e, f, 1), qt(e);
			}
			n.isPlaying = !1;
		}
	}
	function $t(e, t) {
		if (!e.isPlaying) {
			var n = e.latestRegister, r = A.registerController.getRegister(n);
			r && r.pushText(t);
		}
	}
	function en(e) {
		if (!e.isPlaying) {
			var t = e.latestRegister, n = A.registerController.getRegister(t);
			n && n.pushInsertModeChanges && n.pushInsertModeChanges(e.lastInsertModeChanges);
		}
	}
	function tn(e, t) {
		if (!e.isPlaying) {
			var n = e.latestRegister, r = A.registerController.getRegister(n);
			r && r.pushSearchQuery && r.pushSearchQuery(t);
		}
	}
	function nn(e, t) {
		var n = A.macroModeState, r = n.lastInsertModeChanges;
		if (!n.isPlaying) for (var i = e.state.vim; t;) {
			if (r.expectCursorActivityForChange = !0, r.ignoreCount > 1) r.ignoreCount--;
			else if (t.origin == "+input" || t.origin == "paste" || t.origin === void 0) {
				var a = e.listSelections().length;
				a > 1 && (r.ignoreCount = a);
				var o = t.text.join("\n");
				if (r.maybeReset &&= (r.changes = [], !1), o) {
					if (e.state.overwrite && !/\n/.test(o)) r.changes.push([o]);
					else {
						if (o.length > 1) {
							var s = i && i.insertEnd && i.insertEnd.find(), c = e.getCursor();
							if (s && s.line == c.line) {
								var l = s.ch - c.ch;
								l > 0 && l < o.length && (r.changes.push([o, l]), o = "");
							}
						}
						o && r.changes.push(o);
					}
				}
			}
			t = t.next;
		}
	}
	function rn(e) {
		var t = e.state.vim;
		if (t.insertMode) {
			var n = A.macroModeState;
			if (n.isPlaying) return;
			var r = n.lastInsertModeChanges;
			r.expectCursorActivityForChange ? r.expectCursorActivityForChange = !1 : (r.maybeReset = !0, t.insertEnd && t.insertEnd.clear(), t.insertEnd = e.setBookmark(e.getCursor(), { insertLeft: !0 }));
		} else e.curOp?.isVimOp || an(e, t);
	}
	function an(t, n) {
		var r = t.getCursor("anchor"), i = t.getCursor("head");
		if (n.visualMode && !t.somethingSelected() ? Je(t, !1) : !n.visualMode && !n.insertMode && t.somethingSelected() && (n.visualMode = !0, n.visualLine = !1, e.signal(t, "vim-mode-change", { mode: "visual" })), n.visualMode) {
			var a = B(i, r) ? 0 : -1, o = B(i, r) ? -1 : 0;
			i = R(i, 0, a), r = R(r, 0, o), n.sel = {
				anchor: r,
				head: i
			}, ut(t, n, "<", V(i, r)), ut(t, n, ">", Pe(i, r));
		} else n.insertMode || (n.lastHPos = t.getCursor().ch);
	}
	function on(t) {
		var n = A.macroModeState.lastInsertModeChanges, r = e.keyName ? e.keyName(t) : t.key;
		r && (r.indexOf("Delete") != -1 || r.indexOf("Backspace") != -1) && (n.maybeReset &&= (n.changes = [], !1), n.changes.push(new j(r, t)));
	}
	function sn(e, t, n, r) {
		var i = A.macroModeState;
		i.isPlaying = !0;
		var a = t.lastEditActionCommand, o = t.inputState;
		function s() {
			a ? xe.processAction(e, t, a) : xe.evalInput(e, t);
		}
		function c(n) {
			i.lastInsertModeChanges.changes.length > 0 && (n = t.lastEditActionCommand ? n : 1, ln(e, i.lastInsertModeChanges.changes, n));
		}
		if (t.inputState = t.lastEditInputState, a && a.interlaceInsertRepeat) for (var l = 0; l < n; l++) s(), c(1);
		else r || s(), c(n);
		t.inputState = o, t.insertMode && !r && qt(e), i.isPlaying = !1;
	}
	function cn(t, n) {
		e.lookupKey(n, "vim-insert", function(n) {
			return typeof n == "string" ? e.commands[n](t) : n(t), !0;
		});
	}
	function ln(e, t, n) {
		var r = e.getCursor("head"), i = A.macroModeState.lastInsertModeChanges.visualBlock;
		i && (Be(e, r, i + 1), n = e.listSelections().length, e.setCursor(r));
		for (var a = 0; a < n; a++) {
			i && e.setCursor(R(r, a, 0));
			for (var o = 0; o < t.length; o++) {
				var s = t[o];
				if (s instanceof j) cn(e, s.keyName);
				else if (typeof s == "string") e.replaceSelection(s);
				else {
					var c = e.getCursor(), l = R(c, 0, s[0].length - (s[1] || 0));
					e.replaceRange(s[0], c, s[1] ? c : l), e.setCursor(l);
				}
			}
		}
		i && e.setCursor(R(r, 0, 1));
	}
	function un(e) {
		var t = new e.constructor();
		return Object.keys(e).forEach(function(n) {
			if (n != "insertEnd") {
				var r = e[n];
				Array.isArray(r) ? r = r.slice() : r && typeof r == "object" && r.constructor != Object && (r = un(r)), t[n] = r;
			}
		}), e.sel && (t.sel = {
			head: e.sel.head && z(e.sel.head),
			anchor: e.sel.anchor && z(e.sel.anchor)
		}), t;
	}
	function dn(e, t, n) {
		var r = re(e), i = e, a = !1, r = M.maybeInitVimState_(i), o = r.visualBlock || r.wasInVisualBlock;
		if (i.state.closeVimNotification) {
			var s = i.state.closeVimNotification;
			if (i.state.closeVimNotification = null, s(), t == "<CR>") return F(i), !0;
		}
		var c = i.isInMultiSelectMode();
		if (r.wasInVisualBlock && !c ? r.wasInVisualBlock = !1 : c && r.visualBlock && (r.wasInVisualBlock = !0), t == "<Esc>" && !r.insertMode && !r.visualMode && c && r.status == "<Esc>") F(i);
		else if (o || !c || i.inVirtualSelectionMode) a = M.handleKey(i, t, n);
		else {
			var l = un(r), u = r.inputState.changeQueueList || [];
			i.operation(function() {
				i.curOp && (i.curOp.isVimOp = !0);
				var e = 0;
				i.forEachSelection(function() {
					i.state.vim.inputState.changeQueue = u[e];
					var r = i.getCursor("head"), o = i.getCursor("anchor"), s = B(r, o) ? 0 : -1, c = B(r, o) ? -1 : 0;
					r = R(r, 0, s), o = R(o, 0, c), i.state.vim.sel.head = r, i.state.vim.sel.anchor = o, a = M.handleKey(i, t, n), i.virtualSelection && (u[e] = i.state.vim.inputState.changeQueue, i.state.vim = un(l)), e++;
				}), i.curOp?.cursorActivity && !a && (i.curOp.cursorActivity = !1), i.state.vim = r, r.inputState.changeQueueList = u, r.inputState.changeQueue = null;
			}, !0);
		}
		return a && !r.visualMode && !r.insertMode && r.visualMode != i.somethingSelected() && an(i, r), a;
	}
	return ie(), M;
}
// node_modules/@codemirror/search/dist/index.js
var Je = typeof String.prototype.normalize == "function" ? (e) => e.normalize("NFKD") : (e) => e, Ye = class {
	constructor(e, t, n = 0, r = e.length, i, a) {
		this.test = a, this.value = {
			from: 0,
			to: 0,
			precise: !1
		}, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = e.iterRange(n, r), this.bufferStart = n, this.normalize = i ? (e) => i(Je(e)) : Je, this.query = this.normalize(t);
	}
	peek() {
		if (this.bufferPos == this.buffer.length) {
			if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
			this.bufferPos = 0, this.buffer = this.iter.value;
		}
		return a(this.buffer, this.bufferPos);
	}
	next() {
		for (; this.matches.length;) this.matches.pop();
		return this.nextOverlapping();
	}
	nextOverlapping() {
		for (;;) {
			let e = this.peek();
			if (e < 0) return this.done = !0, this;
			let t = f(e), n = this.bufferStart + this.bufferPos;
			this.bufferPos += ae(e);
			let r = this.normalize(t);
			if (r.length) for (let e = 0, i = n, a = !0;; e++) {
				let n = r.charCodeAt(e), o = this.match(n, i, a, this.bufferPos + this.bufferStart, e == r.length - 1);
				if (o) return this.value = o, this;
				if (e == r.length - 1) break;
				a && e < t.length && t.charCodeAt(e) == n ? i++ : a = !1;
			}
		}
	}
	match(e, t, n, r, i) {
		let a = null;
		for (let t = 0; t < this.matches.length;) {
			let n = this.matches[t], o = !1;
			this.query.charCodeAt(n.index) == e && (n.index == this.query.length - 1 ? a = {
				from: n.from,
				to: r,
				precise: i && n.precise
			} : (n.index++, o = !0)), o ? t++ : this.matches.splice(t, 1);
		}
		return this.query.charCodeAt(0) == e && (this.query.length == 1 ? a = {
			from: t,
			to: r,
			precise: n && i
		} : this.matches.push({
			from: t,
			index: 1,
			precise: n
		})), a && this.test && !this.test(a.from, a.to, this.buffer, this.bufferStart) && (a = null), a;
	}
};
typeof Symbol < "u" && (Ye.prototype[Symbol.iterator] = function() {
	return this;
});
var Xe = {
	from: -1,
	to: -1,
	match: /*@__PURE__*/ /.*/.exec(""),
	precise: !0
}, Ze = "gm" + (/x/.unicode == null ? "" : "u"), Qe = class {
	constructor(e, t, n, r = 0, i = e.length) {
		if (this.text = e, this.to = i, this.curLine = "", this.done = !1, this.value = Xe, /\\[sWDnr]|\n|\r|\[\^/.test(t)) return new tt(e, t, n, r, i);
		this.re = new RegExp(t, Ze + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.iter = e.iter();
		let a = e.lineAt(r);
		this.curLineStart = a.from, this.matchPos = rt(e, r), this.getLine(this.curLineStart);
	}
	getLine(e) {
		this.iter.next(e), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next());
	}
	nextLine() {
		this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0);
	}
	next() {
		for (let e = this.matchPos - this.curLineStart;;) {
			this.re.lastIndex = e;
			let t = this.matchPos <= this.to && this.re.exec(this.curLine);
			if (t) {
				let n = this.curLineStart + t.index, r = n + t[0].length;
				if (this.matchPos = rt(this.text, r + +(n == r)), n == this.curLineStart + this.curLine.length && this.nextLine(), (n < r || n > this.value.to) && (!this.test || this.test(n, r, t))) return this.value = {
					from: n,
					to: r,
					precise: !0,
					match: t
				}, this;
				e = this.matchPos - this.curLineStart;
			} else if (this.curLineStart + this.curLine.length < this.to) this.nextLine(), e = 0;
			else return this.done = !0, this;
		}
	}
}, $e = /*@__PURE__*/ new WeakMap(), et = class e {
	constructor(e, t) {
		this.from = e, this.text = t;
	}
	get to() {
		return this.from + this.text.length;
	}
	static get(t, n, r) {
		let i = $e.get(t);
		if (!i || i.from >= r || i.to <= n) {
			let i = new e(n, t.sliceString(n, r));
			return $e.set(t, i), i;
		}
		if (i.from == n && i.to == r) return i;
		let { text: a, from: o } = i;
		return o > n && (a = t.sliceString(n, o) + a, o = n), i.to < r && (a += t.sliceString(i.to, r)), $e.set(t, new e(o, a)), new e(n, a.slice(n - o, r - o));
	}
}, tt = class {
	constructor(e, t, n, r, i) {
		this.text = e, this.to = i, this.done = !1, this.value = Xe, this.matchPos = rt(e, r), this.re = new RegExp(t, Ze + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.flat = et.get(e, r, this.chunkEnd(r + 5e3));
	}
	chunkEnd(e) {
		return e >= this.to ? this.to : this.text.lineAt(e).to;
	}
	next() {
		for (;;) {
			let e = this.re.lastIndex = this.matchPos - this.flat.from, t = this.re.exec(this.flat.text);
			if (t && !t[0] && t.index == e && (this.re.lastIndex = e + 1, t = this.re.exec(this.flat.text)), t) {
				let e = this.flat.from + t.index, n = e + t[0].length;
				if (this.flat.to >= this.to || t.index + t[0].length <= this.flat.text.length - 10) {
					if (this.matchPos = rt(this.text, n + +(e == n)), this.test && !this.test(e, n, t)) continue;
					return this.value = {
						from: e,
						to: n,
						precise: !0,
						match: t
					}, this;
				}
			}
			if (this.flat.to == this.to) return this.done = !0, this;
			this.flat = et.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2));
		}
	}
};
typeof Symbol < "u" && (Qe.prototype[Symbol.iterator] = tt.prototype[Symbol.iterator] = function() {
	return this;
});
function nt(e) {
	try {
		return new RegExp(e, Ze), !0;
	} catch {
		return !1;
	}
}
function rt(e, t) {
	if (t >= e.length) return t;
	let n = e.lineAt(t), r;
	for (; t < n.to && (r = n.text.charCodeAt(t - n.from)) >= 56320 && r < 57344;) t++;
	return t;
}
var it = (e) => {
	let t = de(e, "cm-goto-line");
	if (t) {
		let e = t.dom.querySelector("input[type=text]");
		return e && e.select(), !0;
	}
	let { state: n } = e, r = String(n.doc.lineAt(e.state.selection.main.head).number), { close: i, result: a } = Le(e, {
		class: "cm-goto-line",
		label: n.phrase("Go to line"),
		input: {
			type: "text",
			name: "line",
			value: r
		},
		focus: !0,
		submitLabel: n.phrase("go")
	});
	return a.then((t) => {
		let r = t && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(t.elements.line.value);
		if (!r) {
			e.dispatch({ effects: i });
			return;
		}
		let a = n.doc.lineAt(n.selection.main.head), [, o, s, c, l] = r, u = c ? +c.slice(1) : 0, d = s ? +s : a.number;
		if (s && l) {
			let e = d / 100;
			o && (e = e * (o == "-" ? -1 : 1) + a.number / n.doc.lines), d = Math.round(n.doc.lines * e);
		} else s && o && (d = d * (o == "-" ? -1 : 1) + a.number);
		let f = n.doc.line(Math.max(1, Math.min(n.doc.lines, d))), p = w.cursor(f.from + Math.max(0, Math.min(u, f.length)));
		e.dispatch({
			effects: [i, D.scrollIntoView(p.from, { y: "center" })],
			selection: p
		});
	}), !0;
}, at = {
	highlightWordAroundCursor: !1,
	minSelectionLength: 1,
	maxMatches: 100,
	wholeWords: !1
}, ot = /*@__PURE__*/ r.define({ combine(e) {
	return m(e, at, {
		highlightWordAroundCursor: (e, t) => e || t,
		minSelectionLength: Math.min,
		maxMatches: Math.min
	});
} });
function st(e) {
	let t = [pt, ft];
	return e && t.push(ot.of(e)), t;
}
var ct = /*@__PURE__*/ N.mark({ class: "cm-selectionMatch" }), lt = /*@__PURE__*/ N.mark({ class: "cm-selectionMatch cm-selectionMatch-main" });
function ut(e, t, n, r) {
	return (n == 0 || e(t.sliceDoc(n - 1, n)) != u.Word) && (r == t.doc.length || e(t.sliceDoc(r, r + 1)) != u.Word);
}
function dt(e, t, n, r) {
	return e(t.sliceDoc(n, n + 1)) == u.Word && e(t.sliceDoc(r - 1, r)) == u.Word;
}
var ft = /*@__PURE__*/ t.fromClass(class {
	constructor(e) {
		this.decorations = this.getDeco(e);
	}
	update(e) {
		(e.selectionSet || e.docChanged || e.viewportChanged) && (this.decorations = this.getDeco(e.view));
	}
	getDeco(e) {
		let t = e.state.facet(ot), { state: n } = e, r = n.selection;
		if (r.ranges.length > 1) return N.none;
		let i = r.main, a, o = null;
		if (i.empty) {
			if (!t.highlightWordAroundCursor) return N.none;
			let e = n.wordAt(i.head);
			if (!e) return N.none;
			o = n.charCategorizer(i.head), a = n.sliceDoc(e.from, e.to);
		} else {
			let e = i.to - i.from;
			if (e < t.minSelectionLength || e > 200) return N.none;
			if (t.wholeWords) {
				if (a = n.sliceDoc(i.from, i.to), o = n.charCategorizer(i.head), !(ut(o, n, i.from, i.to) && dt(o, n, i.from, i.to))) return N.none;
			} else if (a = n.sliceDoc(i.from, i.to), !a) return N.none;
		}
		let s = [];
		for (let r of e.visibleRanges) {
			let e = new Ye(n.doc, a, r.from, r.to);
			for (; !e.next().done;) {
				let { from: r, to: a } = e.value;
				if ((!o || ut(o, n, r, a)) && (i.empty && r <= i.from && a >= i.to ? s.push(lt.range(r, a)) : (r >= i.to || a <= i.from) && s.push(ct.range(r, a)), s.length > t.maxMatches)) return N.none;
			}
		}
		return N.set(s);
	}
}, { decorations: (e) => e.decorations }), pt = /*@__PURE__*/ D.baseTheme({
	".cm-selectionMatch": { backgroundColor: "#99ff7780" },
	".cm-searchMatch .cm-selectionMatch": { backgroundColor: "transparent" }
}), mt = ({ state: e, dispatch: t }) => {
	let { selection: n } = e, r = w.create(n.ranges.map((t) => e.wordAt(t.head) || w.cursor(t.head)), n.mainIndex);
	return !r.eq(n) && (t(e.update({ selection: r })), !0);
};
function ht(e, t) {
	let { main: n, ranges: r } = e.selection, i = e.wordAt(n.head), a = i && i.from == n.from && i.to == n.to;
	for (let n = !1, i = new Ye(e.doc, t, r[r.length - 1].to);;) if (i.next(), i.done) {
		if (n) return null;
		i = new Ye(e.doc, t, 0, Math.max(0, r[r.length - 1].from - 1)), n = !0;
	} else {
		if (n && r.some((e) => e.from == i.value.from)) continue;
		if (a) {
			let t = e.wordAt(i.value.from);
			if (!t || t.from != i.value.from || t.to != i.value.to) continue;
		}
		return i.value;
	}
}
var gt = ({ state: e, dispatch: t }) => {
	let { ranges: n } = e.selection;
	if (n.some((e) => e.from === e.to)) return mt({
		state: e,
		dispatch: t
	});
	let r = e.sliceDoc(n[0].from, n[0].to);
	if (e.selection.ranges.some((t) => e.sliceDoc(t.from, t.to) != r)) return !1;
	let i = ht(e, r);
	return i ? (t(e.update({
		selection: e.selection.addRange(w.range(i.from, i.to), !1),
		effects: D.scrollIntoView(i.to)
	})), !0) : !1;
}, _t = /*@__PURE__*/ r.define({ combine(e) {
	return m(e, {
		top: !1,
		caseSensitive: !1,
		literal: !1,
		regexp: !1,
		wholeWord: !1,
		createPanel: (e) => new Yt(e),
		scrollToMatch: (e) => D.scrollIntoView(e)
	});
} }), vt = class {
	constructor(e) {
		this.search = e.search, this.caseSensitive = !!e.caseSensitive, this.literal = !!e.literal, this.regexp = !!e.regexp, this.replace = e.replace || "", this.valid = !!this.search && (!this.regexp || nt(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!e.wholeWord, this.test = e.test;
	}
	unquote(e) {
		return this.literal ? e : e.replace(/\\([nrt\\])/g, (e, t) => t == "n" ? "\n" : t == "r" ? "\r" : t == "t" ? "	" : "\\");
	}
	eq(e) {
		return this.search == e.search && this.replace == e.replace && this.caseSensitive == e.caseSensitive && this.regexp == e.regexp && this.wholeWord == e.wholeWord && this.test == e.test;
	}
	create() {
		return this.regexp ? new kt(this) : new Ct(this);
	}
	getCursor(e, t = 0, n) {
		let r = e.doc ? e : we.create({ doc: e });
		return n ??= r.doc.length, this.regexp ? Tt(this, r, t, n) : xt(this, r, t, n);
	}
}, yt = class {
	constructor(e) {
		this.spec = e;
	}
};
function bt(e, t, n) {
	return (r, i, a, o) => n && !n(r, i, a, o) ? !1 : e(r >= o && i <= o + a.length ? a.slice(r - o, i - o) : t.doc.sliceString(r, i), t, r, i);
}
function xt(e, t, n, r) {
	let i;
	return e.wholeWord && (i = St(t.doc, t.charCategorizer(t.selection.main.head))), e.test && (i = bt(e.test, t, i)), new Ye(t.doc, e.unquoted, n, r, e.caseSensitive ? void 0 : (e) => e.toLowerCase(), i);
}
function St(e, t) {
	return (n, r, i, a) => ((a >= n || a + i.length <= r) && (a = Math.max(0, n - 2), i = e.sliceString(a, Math.min(e.length, r + 2))), (t(Et(i, n - a)) != u.Word || t(Dt(i, n - a)) != u.Word) && (t(Dt(i, r - a)) != u.Word || t(Et(i, r - a)) != u.Word));
}
var Ct = class extends yt {
	constructor(e) {
		super(e);
	}
	nextMatch(e, t, n) {
		let r = xt(this.spec, e, n, e.doc.length).nextOverlapping();
		if (r.done) {
			let n = Math.min(e.doc.length, t + this.spec.unquoted.length);
			r = xt(this.spec, e, 0, n).nextOverlapping();
		}
		return r.done || r.value.from == t && r.value.to == n ? null : r.value;
	}
	prevMatchInRange(e, t, n) {
		for (let r = n;;) {
			let n = Math.max(t, r - 1e4 - this.spec.unquoted.length), i = xt(this.spec, e, n, r), a = null;
			for (; !i.nextOverlapping().done;) a = i.value;
			if (a) return a;
			if (n == t) return null;
			r -= 1e4;
		}
	}
	prevMatch(e, t, n) {
		let r = this.prevMatchInRange(e, 0, t);
		return r ||= this.prevMatchInRange(e, Math.max(0, n - this.spec.unquoted.length), e.doc.length), r && (r.from != t || r.to != n) ? r : null;
	}
	getReplacement(e) {
		return this.spec.unquote(this.spec.replace);
	}
	matchAll(e, t) {
		let n = xt(this.spec, e, 0, e.doc.length), r = [];
		for (; !n.next().done;) {
			if (r.length >= t) return null;
			r.push(n.value);
		}
		return r;
	}
	highlight(e, t, n, r) {
		let i = xt(this.spec, e, Math.max(0, t - this.spec.unquoted.length), Math.min(n + this.spec.unquoted.length, e.doc.length));
		for (; !i.next().done;) r(i.value.from, i.value.to);
	}
};
function wt(e, t, n) {
	return (r, i, a) => (!n || n(r, i, a)) && e(a[0], t, r, i);
}
function Tt(e, t, n, r) {
	let i;
	return e.wholeWord && (i = Ot(t.charCategorizer(t.selection.main.head))), e.test && (i = wt(e.test, t, i)), new Qe(t.doc, e.search, {
		ignoreCase: !e.caseSensitive,
		test: i
	}, n, r);
}
function Et(e, t) {
	return e.slice(oe(e, t, !1), t);
}
function Dt(e, t) {
	return e.slice(t, oe(e, t));
}
function Ot(e) {
	return (t, n, r) => !r[0].length || (e(Et(r.input, r.index)) != u.Word || e(Dt(r.input, r.index)) != u.Word) && (e(Dt(r.input, r.index + r[0].length)) != u.Word || e(Et(r.input, r.index + r[0].length)) != u.Word);
}
var kt = class extends yt {
	nextMatch(e, t, n) {
		let r = Tt(this.spec, e, n, e.doc.length).next();
		return r.done && (r = Tt(this.spec, e, 0, t).next()), r.done ? null : r.value;
	}
	prevMatchInRange(e, t, n) {
		for (let r = 1;; r++) {
			let i = Math.max(t, n - r * 1e4), a = Tt(this.spec, e, i, n), o = null;
			for (; !a.next().done;) o = a.value;
			if (o && (i == t || o.from > i + 10)) return o;
			if (i == t) return null;
		}
	}
	prevMatch(e, t, n) {
		return this.prevMatchInRange(e, 0, t) || this.prevMatchInRange(e, n, e.doc.length);
	}
	getReplacement(e) {
		return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, (t, n) => {
			if (n == "&") return e.match[0];
			if (n == "$") return "$";
			for (let t = n.length; t > 0; t--) {
				let r = +n.slice(0, t);
				if (r > 0 && r < e.match.length) return e.match[r] + n.slice(t);
			}
			return t;
		});
	}
	matchAll(e, t) {
		let n = Tt(this.spec, e, 0, e.doc.length), r = [];
		for (; !n.next().done;) {
			if (r.length >= t) return null;
			r.push(n.value);
		}
		return r;
	}
	highlight(e, t, n, r) {
		let i = Tt(this.spec, e, Math.max(0, t - 250), Math.min(n + 250, e.doc.length));
		for (; !i.next().done;) r(i.value.from, i.value.to);
	}
}, U = /*@__PURE__*/ g.define(), At = /*@__PURE__*/ g.define(), jt = /*@__PURE__*/ y.define({
	create(e) {
		return new Mt(Wt(e).create(), null);
	},
	update(e, t) {
		for (let n of t.effects) n.is(U) ? e = new Mt(n.value.create(), e.panel) : n.is(At) && (e = new Mt(e.query, n.value ? Ut : null));
		return e;
	},
	provide: (e) => fe.from(e, (e) => e.panel)
}), Mt = class {
	constructor(e, t) {
		this.query = e, this.panel = t;
	}
}, Nt = /*@__PURE__*/ N.mark({ class: "cm-searchMatch" }), Pt = /*@__PURE__*/ N.mark({ class: "cm-searchMatch cm-searchMatch-selected" }), Ft = /*@__PURE__*/ t.fromClass(class {
	constructor(e) {
		this.view = e, this.decorations = this.highlight(e.state.field(jt));
	}
	update(e) {
		let t = e.state.field(jt);
		(t != e.startState.field(jt) || e.docChanged || e.selectionSet || e.viewportChanged) && (this.decorations = this.highlight(t));
	}
	highlight({ query: e, panel: t }) {
		if (!t || !e.spec.valid) return N.none;
		let { view: n } = this, r = new E();
		for (let t = 0, i = n.visibleRanges, a = i.length; t < a; t++) {
			let { from: o, to: s } = i[t];
			for (; t < a - 1 && s > i[t + 1].from - 500;) s = i[++t].to;
			e.highlight(n.state, o, s, (e, t) => {
				let i = n.state.selection.ranges.some((n) => n.from == e && n.to == t);
				r.add(e, t, i ? Pt : Nt);
			});
		}
		return r.finish();
	}
}, { decorations: (e) => e.decorations });
function It(e) {
	return (t) => {
		let n = t.state.field(jt, !1);
		return n && n.query.spec.valid ? e(t, n) : Kt(t);
	};
}
var Lt = /*@__PURE__*/ It((e, { query: t }) => {
	let { to: n } = e.state.selection.main, r = t.nextMatch(e.state, n, n);
	if (!r) return !1;
	let i = w.single(r.from, r.to), a = e.state.facet(_t);
	return e.dispatch({
		selection: i,
		effects: [$t(e, r), a.scrollToMatch(i.main, e)],
		userEvent: "select.search"
	}), W(e), !0;
}), Rt = /*@__PURE__*/ It((e, { query: t }) => {
	let { state: n } = e, { from: r } = n.selection.main, i = t.prevMatch(n, r, r);
	if (!i) return !1;
	let a = w.single(i.from, i.to), o = e.state.facet(_t);
	return e.dispatch({
		selection: a,
		effects: [$t(e, i), o.scrollToMatch(a.main, e)],
		userEvent: "select.search"
	}), W(e), !0;
}), zt = /*@__PURE__*/ It((e, { query: t }) => {
	let n = t.matchAll(e.state, 1e3);
	return !n || !n.length ? !1 : (e.dispatch({
		selection: w.create(n.map((e) => w.range(e.from, e.to))),
		userEvent: "select.search.matches"
	}), !0);
}), Bt = ({ state: e, dispatch: t }) => {
	let n = e.selection;
	if (n.ranges.length > 1 || n.main.empty) return !1;
	let { from: r, to: i } = n.main, a = [], o = 0;
	for (let t = new Ye(e.doc, e.sliceDoc(r, i)); !t.next().done;) {
		if (a.length > 1e3) return !1;
		t.value.from == r && (o = a.length), a.push(w.range(t.value.from, t.value.to));
	}
	return t(e.update({
		selection: w.create(a, o),
		userEvent: "select.search.matches"
	})), !0;
}, Vt = /*@__PURE__*/ It((e, { query: t }) => {
	let { state: n } = e, { from: r, to: i } = n.selection.main;
	if (n.readOnly) return !1;
	let a = t.nextMatch(n, r, r);
	if (!a) return !1;
	let o = a, s = [], c, l, u = [];
	o.precise ? o.from == r && o.to == i && (l = n.toText(t.getReplacement(o)), s.push({
		from: o.from,
		to: o.to,
		insert: l
	}), o = t.nextMatch(n, o.from, o.to), u.push(D.announce.of(n.phrase("replaced match on line $", n.doc.lineAt(r).number) + "."))) : o = t.nextMatch(n, o.from, o.to);
	let d = e.state.changes(s);
	return o && (c = w.single(o.from, o.to).map(d), u.push($t(e, o)), u.push(n.facet(_t).scrollToMatch(c.main, e))), e.dispatch({
		changes: d,
		selection: c,
		effects: u,
		userEvent: "input.replace"
	}), !0;
}), Ht = /*@__PURE__*/ It((e, { query: t }) => {
	if (e.state.readOnly) return !1;
	let n = [];
	for (let r of t.matchAll(e.state, 1e9)) {
		let { from: e, to: i, precise: a } = r;
		a && n.push({
			from: e,
			to: i,
			insert: t.getReplacement(r)
		});
	}
	if (!n.length) return !1;
	let r = e.state.phrase("replaced $ matches", n.length) + ".";
	return e.dispatch({
		changes: n,
		effects: D.announce.of(r),
		userEvent: "input.replace.all"
	}), !0;
});
function Ut(e) {
	return e.state.facet(_t).createPanel(e);
}
function Wt(e, t) {
	let n = e.selection.main, r = n.empty || n.to > n.from + 100 ? "" : e.sliceDoc(n.from, n.to);
	if (t && !r) return t;
	let i = e.facet(_t);
	return new vt({
		search: t?.literal ?? i.literal ? r : r.replace(/\n/g, "\\n"),
		caseSensitive: t?.caseSensitive ?? i.caseSensitive,
		literal: t?.literal ?? i.literal,
		regexp: t?.regexp ?? i.regexp,
		wholeWord: t?.wholeWord ?? i.wholeWord
	});
}
function Gt(e) {
	let t = Me(e, Ut);
	return t && t.dom.querySelector("[main-field]");
}
function W(e) {
	let t = Gt(e);
	t && t == e.root.activeElement && t.select();
}
var Kt = (e) => {
	let t = e.state.field(jt, !1);
	if (t && t.panel) {
		let n = Gt(e);
		if (n && n != e.root.activeElement) {
			let r = Wt(e.state, t.query.spec);
			r.valid && e.dispatch({ effects: U.of(r) }), n.focus(), n.select();
		}
	} else e.dispatch({ effects: [At.of(!0), t ? U.of(Wt(e.state, t.query.spec)) : g.appendConfig.of(tn)] });
	return !0;
}, qt = (e) => {
	let t = e.state.field(jt, !1);
	if (!t || !t.panel) return !1;
	let n = Me(e, Ut);
	return n && n.dom.contains(e.root.activeElement) && e.focus(), e.dispatch({ effects: At.of(!1) }), !0;
}, Jt = [
	{
		key: "Mod-f",
		run: Kt,
		scope: "editor search-panel"
	},
	{
		key: "F3",
		run: Lt,
		shift: Rt,
		scope: "editor search-panel",
		preventDefault: !0
	},
	{
		key: "Mod-g",
		run: Lt,
		shift: Rt,
		scope: "editor search-panel",
		preventDefault: !0
	},
	{
		key: "Escape",
		run: qt,
		scope: "editor search-panel"
	},
	{
		key: "Mod-Shift-l",
		run: Bt
	},
	{
		key: "Mod-Alt-g",
		run: it
	},
	{
		key: "Mod-d",
		run: gt,
		preventDefault: !0
	}
], Yt = class {
	constructor(e) {
		this.view = e;
		let t = this.query = e.state.field(jt).query.spec;
		this.commit = this.commit.bind(this), this.searchField = k("input", {
			value: t.search,
			placeholder: Xt(e, "Find"),
			"aria-label": Xt(e, "Find"),
			class: "cm-textfield",
			name: "search",
			form: "",
			"main-field": "true",
			onchange: this.commit,
			onkeyup: this.commit
		}), this.replaceField = k("input", {
			value: t.replace,
			placeholder: Xt(e, "Replace"),
			"aria-label": Xt(e, "Replace"),
			class: "cm-textfield",
			name: "replace",
			form: "",
			onchange: this.commit,
			onkeyup: this.commit
		}), this.caseField = k("input", {
			type: "checkbox",
			name: "case",
			form: "",
			checked: t.caseSensitive,
			onchange: this.commit
		}), this.reField = k("input", {
			type: "checkbox",
			name: "re",
			form: "",
			checked: t.regexp,
			onchange: this.commit
		}), this.wordField = k("input", {
			type: "checkbox",
			name: "word",
			form: "",
			checked: t.wholeWord,
			onchange: this.commit
		});
		function n(e, t, n) {
			return k("button", {
				class: "cm-button",
				name: e,
				onclick: t,
				type: "button"
			}, n);
		}
		this.dom = k("div", {
			onkeydown: (e) => this.keydown(e),
			class: "cm-search"
		}, [
			this.searchField,
			n("next", () => Lt(e), [Xt(e, "next")]),
			n("prev", () => Rt(e), [Xt(e, "previous")]),
			n("select", () => zt(e), [Xt(e, "all")]),
			k("label", null, [this.caseField, Xt(e, "match case")]),
			k("label", null, [this.reField, Xt(e, "regexp")]),
			k("label", null, [this.wordField, Xt(e, "by word")]),
			...e.state.readOnly ? [] : [
				k("br"),
				this.replaceField,
				n("replace", () => Vt(e), [Xt(e, "replace")]),
				n("replaceAll", () => Ht(e), [Xt(e, "replace all")])
			],
			k("button", {
				name: "close",
				onclick: () => qt(e),
				"aria-label": Xt(e, "close"),
				type: "button"
			}, ["×"])
		]);
	}
	commit() {
		let e = new vt({
			search: this.searchField.value,
			caseSensitive: this.caseField.checked,
			regexp: this.reField.checked,
			wholeWord: this.wordField.checked,
			replace: this.replaceField.value
		});
		e.eq(this.query) || (this.query = e, this.view.dispatch({ effects: U.of(e) }));
	}
	keydown(e) {
		V(this.view, e, "search-panel") ? e.preventDefault() : e.keyCode == 13 && e.target == this.searchField ? (e.preventDefault(), (e.shiftKey ? Rt : Lt)(this.view)) : e.keyCode == 13 && e.target == this.replaceField && (e.preventDefault(), Vt(this.view));
	}
	update(e) {
		for (let t of e.transactions) for (let e of t.effects) e.is(U) && !e.value.eq(this.query) && this.setQuery(e.value);
	}
	setQuery(e) {
		this.query = e, this.searchField.value = e.search, this.replaceField.value = e.replace, this.caseField.checked = e.caseSensitive, this.reField.checked = e.regexp, this.wordField.checked = e.wholeWord;
	}
	mount() {
		this.searchField.select();
	}
	get pos() {
		return 80;
	}
	get top() {
		return this.view.state.facet(_t).top;
	}
};
function Xt(e, t) {
	return e.state.phrase(t);
}
var Zt = 30, Qt = /[\s\.,:;?!]/;
function $t(e, { from: t, to: n }) {
	let r = e.state.doc.lineAt(t), i = e.state.doc.lineAt(n).to, a = Math.max(r.from, t - Zt), o = Math.min(i, n + Zt), s = e.state.sliceDoc(a, o);
	if (a != r.from) {
		for (let e = 0; e < Zt; e++) if (!Qt.test(s[e + 1]) && Qt.test(s[e])) {
			s = s.slice(e);
			break;
		}
	}
	if (o != i) {
		for (let e = s.length - 1; e > s.length - Zt; e--) if (!Qt.test(s[e - 1]) && Qt.test(s[e])) {
			s = s.slice(0, e);
			break;
		}
	}
	return D.announce.of(`${e.state.phrase("current match")}. ${s} ${e.state.phrase("on line")} ${r.number}.`);
}
var en = /*@__PURE__*/ D.baseTheme({
	".cm-panel.cm-search": {
		padding: "2px 6px 4px",
		position: "relative",
		"& [name=close]": {
			position: "absolute",
			top: "0",
			right: "4px",
			backgroundColor: "inherit",
			border: "none",
			font: "inherit",
			padding: 0,
			margin: 0
		},
		"& input, & button, & label": { margin: ".2em .6em .2em 0" },
		"& input[type=checkbox]": { marginRight: ".2em" },
		"& label": {
			fontSize: "80%",
			whiteSpace: "pre"
		}
	},
	"&light .cm-searchMatch": { backgroundColor: "#ffff0054" },
	"&dark .cm-searchMatch": { backgroundColor: "#00ffff8a" },
	"&light .cm-searchMatch-selected": { backgroundColor: "#ff6a0054" },
	"&dark .cm-searchMatch-selected": { backgroundColor: "#ff00ff8a" }
}), tn = [
	jt,
	/*@__PURE__*/ x.low(Ft),
	en
], nn = (e) => {
	let { state: t } = e, n = t.doc.lineAt(t.selection.main.from), r = cn(e.state, n.from);
	return r.line ? an(e) : r.block ? sn(e) : !1;
};
function rn(e, t) {
	return ({ state: n, dispatch: r }) => {
		if (n.readOnly) return !1;
		let i = e(t, n);
		return i ? (r(n.update(i)), !0) : !1;
	};
}
var an = /*@__PURE__*/ rn(pn, 0), on = /*@__PURE__*/ rn(fn, 0), sn = /*@__PURE__*/ rn((e, t) => fn(e, t, dn(t)), 0);
function cn(e, t) {
	let n = e.languageDataAt("commentTokens", t, 1);
	return n.length ? n[0] : {};
}
var ln = 50;
function un(e, { open: t, close: n }, r, i) {
	let a = e.sliceDoc(r - ln, r), o = e.sliceDoc(i, i + ln), s = /\s*$/.exec(a)[0].length, c = /^\s*/.exec(o)[0].length, l = a.length - s;
	if (a.slice(l - t.length, l) == t && o.slice(c, c + n.length) == n) return {
		open: {
			pos: r - s,
			margin: s && 1
		},
		close: {
			pos: i + c,
			margin: c && 1
		}
	};
	let u, d;
	i - r <= 100 ? u = d = e.sliceDoc(r, i) : (u = e.sliceDoc(r, r + ln), d = e.sliceDoc(i - ln, i));
	let f = /^\s*/.exec(u)[0].length, p = /\s*$/.exec(d)[0].length, m = d.length - p - n.length;
	return u.slice(f, f + t.length) == t && d.slice(m, m + n.length) == n ? {
		open: {
			pos: r + f + t.length,
			margin: +!!/\s/.test(u.charAt(f + t.length))
		},
		close: {
			pos: i - p - n.length,
			margin: +!!/\s/.test(d.charAt(m - 1))
		}
	} : null;
}
function dn(e) {
	let t = [];
	for (let n of e.selection.ranges) {
		let r = e.doc.lineAt(n.from), i = n.to <= r.to ? r : e.doc.lineAt(n.to);
		i.from > r.from && i.from == n.to && (i = n.to == r.to + 1 ? r : e.doc.lineAt(n.to - 1));
		let a = t.length - 1;
		a >= 0 && t[a].to > r.from ? t[a].to = i.to : t.push({
			from: r.from + /^\s*/.exec(r.text)[0].length,
			to: i.to
		});
	}
	return t;
}
function fn(e, t, n = t.selection.ranges) {
	let r = n.map((e) => cn(t, e.from).block);
	if (!r.every((e) => e)) return null;
	let i = n.map((e, n) => un(t, r[n], e.from, e.to));
	if (e != 2 && !i.every((e) => e)) return { changes: t.changes(n.map((e, t) => i[t] ? [] : [{
		from: e.from,
		insert: r[t].open + " "
	}, {
		from: e.to,
		insert: " " + r[t].close
	}])) };
	if (e != 1 && i.some((e) => e)) {
		let e = [];
		for (let t = 0, n; t < i.length; t++) if (n = i[t]) {
			let i = r[t], { open: a, close: o } = n;
			e.push({
				from: a.pos - i.open.length,
				to: a.pos + a.margin
			}, {
				from: o.pos - o.margin,
				to: o.pos + i.close.length
			});
		}
		return { changes: e };
	}
	return null;
}
function pn(e, t, n = t.selection.ranges) {
	let r = [], i = -1;
	e: for (let { from: e, to: a } of n) {
		let n = r.length, o = 1e9, s;
		for (let n = e; n <= a;) {
			let c = t.doc.lineAt(n);
			if (s == null && (s = cn(t, c.from).line, !s)) continue e;
			if (c.from > i && (e == a || a > c.from)) {
				i = c.from;
				let e = /^\s*/.exec(c.text)[0].length, t = e == c.length, n = c.text.slice(e, e + s.length) == s ? e : -1;
				e < c.text.length && e < o && (o = e), r.push({
					line: c,
					comment: n,
					token: s,
					indent: e,
					empty: t,
					single: !1
				});
			}
			n = c.to + 1;
		}
		if (o < 1e9) for (let e = n; e < r.length; e++) r[e].indent < r[e].line.text.length && (r[e].indent = o);
		r.length == n + 1 && (r[n].single = !0);
	}
	if (e != 2 && r.some((e) => e.comment < 0 && (!e.empty || e.single))) {
		let e = [];
		for (let { line: t, token: n, indent: i, empty: a, single: o } of r) (o || !a) && e.push({
			from: t.from + i,
			insert: n + " "
		});
		let n = t.changes(e);
		return {
			changes: n,
			selection: t.selection.map(n, 1)
		};
	}
	if (e != 1 && r.some((e) => e.comment >= 0)) {
		let e = [];
		for (let { line: t, comment: n, token: i } of r) if (n >= 0) {
			let r = t.from + n, a = r + i.length;
			t.text[a - t.from] == " " && a++, e.push({
				from: r,
				to: a
			});
		}
		return { changes: e };
	}
	return null;
}
var mn = /*@__PURE__*/ o.define(), hn = /*@__PURE__*/ o.define(), gn = /*@__PURE__*/ r.define(), _n = /*@__PURE__*/ r.define({ combine(e) {
	return m(e, {
		minDepth: 100,
		newGroupDelay: 500,
		joinToEvent: (e, t) => t
	}, {
		minDepth: Math.max,
		newGroupDelay: Math.min,
		joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r)
	});
} }), vn = /*@__PURE__*/ y.define({
	create() {
		return Ln.empty;
	},
	update(e, t) {
		let n = t.state.facet(_n), r = t.annotation(mn);
		if (r) {
			let i = Tn.fromTransaction(t, r.selection), a = r.side, o = a == 0 ? e.undone : e.done;
			return o = i ? En(o, o.length, n.minDepth, i) : Mn(o, t.startState.selection), new Ln(a == 0 ? r.rest : o, a == 0 ? o : r.rest);
		}
		let i = t.annotation(hn);
		if ((i == "full" || i == "before") && (e = e.isolate()), t.annotation(ze.addToHistory) === !1) return t.changes.empty ? e : e.addMapping(t.changes.desc);
		let a = Tn.fromTransaction(t), o = t.annotation(ze.time), s = t.annotation(ze.userEvent);
		return a ? e = e.addChanges(a, o, s, n, t) : t.selection && (e = e.addSelection(t.startState.selection, o, s, n.newGroupDelay)), (i == "full" || i == "after") && (e = e.isolate()), e;
	},
	toJSON(e) {
		return {
			done: e.done.map((e) => e.toJSON()),
			undone: e.undone.map((e) => e.toJSON())
		};
	},
	fromJSON(e) {
		return new Ln(e.done.map(Tn.fromJSON), e.undone.map(Tn.fromJSON));
	}
});
function yn(e = {}) {
	return [
		vn,
		_n.of(e),
		D.domEventHandlers({ beforeinput(e, t) {
			let n = e.inputType == "historyUndo" ? xn : e.inputType == "historyRedo" ? Sn : null;
			return n ? (e.preventDefault(), n(t)) : !1;
		} })
	];
}
function bn(e, t) {
	return function({ state: n, dispatch: r }) {
		if (!t && n.readOnly) return !1;
		let i = n.field(vn, !1);
		if (!i) return !1;
		let a = i.pop(e, n, t);
		return a ? (r(a), !0) : !1;
	};
}
var xn = /*@__PURE__*/ bn(0, !1), Sn = /*@__PURE__*/ bn(1, !1), Cn = /*@__PURE__*/ bn(0, !0), wn = /*@__PURE__*/ bn(1, !0), Tn = class e {
	constructor(e, t, n, r, i) {
		this.changes = e, this.effects = t, this.mapped = n, this.startSelection = r, this.selectionsAfter = i;
	}
	setSelAfter(t) {
		return new e(this.changes, this.effects, this.mapped, this.startSelection, t);
	}
	toJSON() {
		return {
			changes: this.changes?.toJSON(),
			mapped: this.mapped?.toJSON(),
			startSelection: this.startSelection?.toJSON(),
			selectionsAfter: this.selectionsAfter.map((e) => e.toJSON())
		};
	}
	static fromJSON(t) {
		return new e(t.changes && re.fromJSON(t.changes), [], t.mapped && Fe.fromJSON(t.mapped), t.startSelection && w.fromJSON(t.startSelection), t.selectionsAfter.map(w.fromJSON));
	}
	static fromTransaction(t, n) {
		let r = An;
		for (let e of t.startState.facet(gn)) {
			let n = e(t);
			n.length && (r = r.concat(n));
		}
		return !r.length && t.changes.empty ? null : new e(t.changes.invert(t.startState.doc), r, void 0, n || t.startState.selection, An);
	}
	static selection(t) {
		return new e(void 0, An, void 0, void 0, t);
	}
};
function En(e, t, n, r) {
	let i = t + 1 > n + 20 ? t - n - 1 : 0, a = e.slice(i, t);
	return a.push(r), a;
}
function Dn(e, t) {
	let n = [], r = !1;
	return e.iterChangedRanges((e, t) => n.push(e, t)), t.iterChangedRanges((e, t, i, a) => {
		for (let e = 0; e < n.length;) {
			let t = n[e++], o = n[e++];
			a >= t && i <= o && (r = !0);
		}
	}), r;
}
function On(e, t) {
	return e.ranges.length == t.ranges.length && e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0;
}
function kn(e, t) {
	return e.length ? t.length ? e.concat(t) : e : t;
}
var An = [], jn = 200;
function Mn(e, t) {
	if (e.length) {
		let n = e[e.length - 1], r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - jn));
		return r.length && r[r.length - 1].eq(t) ? e : (r.push(t), En(e, e.length - 1, 1e9, n.setSelAfter(r)));
	}
	return [Tn.selection([t])];
}
function Nn(e) {
	let t = e[e.length - 1], n = e.slice();
	return n[e.length - 1] = t.setSelAfter(t.selectionsAfter.slice(0, t.selectionsAfter.length - 1)), n;
}
function Pn(e, t) {
	if (!e.length) return e;
	let n = e.length, r = An;
	for (; n;) {
		let i = Fn(e[n - 1], t, r);
		if (i.changes && !i.changes.empty || i.effects.length) {
			let t = e.slice(0, n);
			return t[n - 1] = i, t;
		}
		t = i.mapped, n--, r = i.selectionsAfter;
	}
	return r.length ? [Tn.selection(r)] : An;
}
function Fn(e, t, n) {
	let r = kn(e.selectionsAfter.length ? e.selectionsAfter.map((e) => e.map(t)) : An, n);
	if (!e.changes) return Tn.selection(r);
	let i = e.changes.map(t), a = t.mapDesc(e.changes, !0), o = e.mapped ? e.mapped.composeDesc(a) : a;
	return new Tn(i, g.mapEffects(e.effects, t), o, e.startSelection.map(a), r);
}
var In = /^(input\.type|delete)($|\.)/, Ln = class e {
	constructor(e, t, n = 0, r = void 0) {
		this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r;
	}
	isolate() {
		return this.prevTime ? new e(this.done, this.undone) : this;
	}
	addChanges(t, n, r, i, a) {
		let o = this.done, s = o[o.length - 1];
		return o = s && s.changes && !s.changes.empty && t.changes && (!r || In.test(r)) && (!s.selectionsAfter.length && n - this.prevTime < i.newGroupDelay && i.joinToEvent(a, Dn(s.changes, t.changes)) || r == "input.type.compose") ? En(o, o.length - 1, i.minDepth, new Tn(t.changes.compose(s.changes), kn(g.mapEffects(t.effects, s.changes), s.effects), s.mapped, s.startSelection, An)) : En(o, o.length, i.minDepth, t), new e(o, An, n, r);
	}
	addSelection(t, n, r, i) {
		let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : An;
		return a.length > 0 && n - this.prevTime < i && r == this.prevUserEvent && r && /^select($|\.)/.test(r) && On(a[a.length - 1], t) ? this : new e(Mn(this.done, t), this.undone, n, r);
	}
	addMapping(t) {
		return new e(Pn(this.done, t), Pn(this.undone, t), this.prevTime, this.prevUserEvent);
	}
	pop(e, t, n) {
		let r = e == 0 ? this.done : this.undone;
		if (r.length == 0) return null;
		let i = r[r.length - 1], a = i.selectionsAfter[0] || (i.startSelection ? i.startSelection.map(i.changes.invertedDesc, 1) : t.selection);
		if (n && i.selectionsAfter.length) return t.update({
			selection: i.selectionsAfter[i.selectionsAfter.length - 1],
			annotations: mn.of({
				side: e,
				rest: Nn(r),
				selection: a
			}),
			userEvent: e == 0 ? "select.undo" : "select.redo",
			scrollIntoView: !0
		});
		if (i.changes) {
			let n = r.length == 1 ? An : r.slice(0, r.length - 1);
			return i.mapped && (n = Pn(n, i.mapped)), t.update({
				changes: i.changes,
				selection: i.startSelection,
				effects: i.effects,
				annotations: mn.of({
					side: e,
					rest: n,
					selection: a
				}),
				filter: !1,
				userEvent: e == 0 ? "undo" : "redo",
				scrollIntoView: !0
			});
		}
		return null;
	}
};
Ln.empty = /*@__PURE__*/ new Ln(An, An);
var Rn = [
	{
		key: "Mod-z",
		run: xn,
		preventDefault: !0
	},
	{
		key: "Mod-y",
		mac: "Mod-Shift-z",
		run: Sn,
		preventDefault: !0
	},
	{
		linux: "Ctrl-Shift-z",
		run: Sn,
		preventDefault: !0
	},
	{
		key: "Mod-u",
		run: Cn,
		preventDefault: !0
	},
	{
		key: "Alt-u",
		mac: "Mod-Shift-u",
		run: wn,
		preventDefault: !0
	}
];
function zn(e, t) {
	return w.create(e.ranges.map(t), e.mainIndex);
}
function Bn(e, t) {
	return e.update({
		selection: t,
		scrollIntoView: !0,
		userEvent: "select"
	});
}
function Vn({ state: e, dispatch: t }, n) {
	let r = zn(e.selection, n);
	return !r.eq(e.selection, !0) && (t(Bn(e, r)), !0);
}
function Hn(e, t) {
	return w.cursor(t ? e.to : e.from);
}
function Un(e, t) {
	return Vn(e, (n) => n.empty ? e.moveByChar(n, t) : Hn(n, t));
}
function G(e) {
	return e.textDirectionAt(e.state.selection.main.head) == se.LTR;
}
var Wn = (e) => Un(e, !G(e)), Gn = (e) => Un(e, G(e)), Kn = (e) => Un(e, !1);
function qn(e, t) {
	return Vn(e, (n) => n.empty ? e.moveByGroup(n, t) : Hn(n, t));
}
var Jn = (e) => qn(e, !G(e)), Yn = (e) => qn(e, G(e));
typeof Intl < "u" && Intl.Segmenter;
function Xn(e, t, n) {
	if (t.type.prop(n)) return !0;
	let r = t.to - t.from;
	return r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to))) || t.firstChild;
}
function Zn(e, t, n) {
	let r = v(e).resolveInner(t.head), i = n ? A.closedBy : A.openedBy;
	for (let a = t.head;;) {
		let t = n ? r.childAfter(a) : r.childBefore(a);
		if (!t) break;
		Xn(e, t, i) ? r = t : a = n ? t.to : t.from;
	}
	let a = r.type.prop(i), o, s;
	return s = a && (o = n ? T(e, r.from, 1) : T(e, r.to, -1)) && o.matched ? n ? o.end.to : o.end.from : n ? r.to : r.from, w.cursor(s, n ? -1 : 1);
}
var Qn = (e) => Vn(e, (t) => Zn(e.state, t, !G(e))), $n = (e) => Vn(e, (t) => Zn(e.state, t, G(e)));
function er(e, t) {
	return Vn(e, (n) => {
		if (!n.empty) return Hn(n, t);
		let r = e.moveVertically(n, t);
		return r.head == n.head ? e.moveToLineBoundary(n, t) : r;
	});
}
var tr = (e) => er(e, !1), nr = (e) => er(e, !0);
function rr(e) {
	let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2, n = 0, r = 0, i;
	if (t) {
		for (let t of e.state.facet(D.scrollMargins)) {
			let i = t(e);
			i?.top && (n = Math.max(i?.top, n)), i?.bottom && (r = Math.max(i?.bottom, r));
		}
		i = e.scrollDOM.clientHeight - n - r;
	} else i = (e.dom.ownerDocument.defaultView || window).innerHeight;
	return {
		marginTop: n,
		marginBottom: r,
		selfScroll: t,
		height: Math.max(e.defaultLineHeight, i - 5)
	};
}
function ir(e, t) {
	let n = rr(e), { state: r } = e, i = zn(r.selection, (r) => r.empty ? e.moveVertically(r, t, n.height) : Hn(r, t));
	if (i.eq(r.selection)) return !1;
	let a;
	if (n.selfScroll) {
		let t = e.coordsAtPos(r.selection.main.head), o = e.scrollDOM.getBoundingClientRect(), s = o.top + n.marginTop, c = o.bottom - n.marginBottom;
		t && t.top > s && t.bottom < c && (a = D.scrollIntoView(i.main.head, {
			y: "start",
			yMargin: t.top - s
		}));
	}
	return e.dispatch(Bn(r, i), { effects: a }), !0;
}
var ar = (e) => ir(e, !1), or = (e) => ir(e, !0);
function sr(e, t, n) {
	let r = e.lineBlockAt(t.head), i = e.moveToLineBoundary(t, n);
	if (i.head == t.head && i.head != (n ? r.to : r.from) && (i = e.moveToLineBoundary(t, n, !1)), !n && i.head == r.from && r.length) {
		let n = /^\s*/.exec(e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)))[0].length;
		n && t.head != r.from + n && (i = w.cursor(r.from + n));
	}
	return i;
}
var cr = (e) => Vn(e, (t) => sr(e, t, !0)), lr = (e) => Vn(e, (t) => sr(e, t, !1)), ur = (e) => Vn(e, (t) => sr(e, t, !G(e))), dr = (e) => Vn(e, (t) => sr(e, t, G(e))), fr = (e) => Vn(e, (t) => e.moveToLineBoundary(t, !1, !1)), pr = (e) => Vn(e, (t) => e.moveToLineBoundary(t, !0, !1));
function mr(e, t, n) {
	let r = !1, i = zn(e.selection, (t) => {
		let i = T(e, t.head, -1) || T(e, t.head, 1) || t.head > 0 && T(e, t.head - 1, 1) || t.head < e.doc.length && T(e, t.head + 1, -1);
		if (!i || !i.end) return t;
		r = !0;
		let a = i.start.from == t.head ? i.end.to : i.end.from;
		return n ? w.range(t.anchor, a) : w.cursor(a);
	});
	return r ? (t(Bn(e, i)), !0) : !1;
}
var hr = ({ state: e, dispatch: t }) => mr(e, t, !1);
function gr(e, t, n) {
	let r = zn(e.state.selection, (e) => {
		e.undirectional && e.head >= e.anchor != t && (e = w.range(e.head, e.anchor));
		let r = n(e);
		return w.range(e.anchor, r.head, r.goalColumn, r.bidiLevel || void 0, r.assoc);
	});
	return !r.eq(e.state.selection) && (e.dispatch(Bn(e.state, r)), !0);
}
function _r(e, t) {
	return gr(e, t, (n) => e.moveByChar(n, t));
}
var vr = (e) => _r(e, !G(e)), yr = (e) => _r(e, G(e));
function br(e, t) {
	return gr(e, t, (n) => e.moveByGroup(n, t));
}
var xr = (e) => br(e, !G(e)), Sr = (e) => br(e, G(e)), Cr = (e) => {
	let t = !G(e);
	return gr(e, t, (n) => Zn(e.state, n, t));
}, wr = (e) => {
	let t = G(e);
	return gr(e, t, (n) => Zn(e.state, n, t));
};
function Tr(e, t) {
	return gr(e, t, (n) => e.moveVertically(n, t));
}
var Er = (e) => Tr(e, !1), Dr = (e) => Tr(e, !0);
function Or(e, t) {
	return gr(e, t, (n) => e.moveVertically(n, t, rr(e).height));
}
var kr = (e) => Or(e, !1), Ar = (e) => Or(e, !0), jr = (e) => gr(e, !0, (t) => sr(e, t, !0)), Mr = (e) => gr(e, !1, (t) => sr(e, t, !1)), Nr = (e) => {
	let t = !G(e);
	return gr(e, t, (n) => sr(e, n, t));
}, Pr = (e) => {
	let t = G(e);
	return gr(e, t, (n) => sr(e, n, t));
}, Fr = (e) => gr(e, !1, (t) => w.cursor(e.lineBlockAt(t.head).from)), Ir = (e) => gr(e, !0, (t) => w.cursor(e.lineBlockAt(t.head).to)), Lr = ({ state: e, dispatch: t }) => (t(Bn(e, { anchor: 0 })), !0), Rr = ({ state: e, dispatch: t }) => (t(Bn(e, { anchor: e.doc.length })), !0), zr = ({ state: e, dispatch: t }) => (t(Bn(e, {
	anchor: e.selection.main.anchor,
	head: 0
})), !0), Br = ({ state: e, dispatch: t }) => (t(Bn(e, {
	anchor: e.selection.main.anchor,
	head: e.doc.length
})), !0), Vr = ({ state: e, dispatch: t }) => (t(e.update({
	selection: {
		anchor: 0,
		head: e.doc.length
	},
	userEvent: "select"
})), !0), Hr = ({ state: e, dispatch: t }) => {
	let n = si(e).map(({ from: t, to: n }) => w.undirectionalRange(t, Math.min(n + 1, e.doc.length)));
	return t(e.update({
		selection: w.create(n),
		userEvent: "select"
	})), !0;
}, Ur = ({ state: e, dispatch: t }) => {
	let n = zn(e.selection, (t) => {
		let n = v(e), r = n.resolveStack(t.from, 1);
		if (t.empty) {
			let e = n.resolveStack(t.from, -1);
			e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e);
		}
		for (let e = r; e; e = e.next) {
			let { node: n } = e;
			if ((n.from < t.from && n.to >= t.to || n.to > t.to && n.from <= t.from) && e.next) return w.undirectionalRange(n.from, n.to);
		}
		return t;
	});
	return !n.eq(e.selection) && (t(Bn(e, n)), !0);
};
function Wr(e, t) {
	let { state: n } = e, r = n.selection, i = n.selection.ranges.slice();
	for (let r of n.selection.ranges) {
		let a = n.doc.lineAt(r.head);
		if (t ? a.to < e.state.doc.length : a.from > 0) for (let n = r;;) {
			let r = e.moveVertically(n, t);
			if (r.head < a.from || r.head > a.to) {
				i.some((e) => e.head == r.head) || i.push(r);
				break;
			}
			if (r.head == n.head) break;
			n = r;
		}
	}
	return i.length != r.ranges.length && (e.dispatch(Bn(n, w.create(i, i.length - 1))), !0);
}
var Gr = (e) => Wr(e, !1), Kr = (e) => Wr(e, !0), qr = ({ state: e, dispatch: t }) => {
	let n = e.selection, r = null;
	return n.ranges.length > 1 ? r = w.create([n.main]) : n.main.empty || (r = w.create([w.cursor(n.main.head)])), r ? (t(Bn(e, r)), !0) : !1;
};
function Jr(e, t) {
	if (e.state.readOnly) return !1;
	let n = "delete.selection", { state: r } = e, i = r.changeByRange((r) => {
		let { from: i, to: a } = r;
		if (i == a) {
			let o = t(r);
			o < i ? (n = "delete.backward", o = Yr(e, o, !1)) : o > i && (n = "delete.forward", o = Yr(e, o, !0)), i = Math.min(i, o), a = Math.max(a, o);
		} else i = Yr(e, i, !1), a = Yr(e, a, !0);
		return i == a ? { range: r } : {
			changes: {
				from: i,
				to: a
			},
			range: w.cursor(i, i < r.head ? -1 : 1)
		};
	});
	return !i.changes.empty && (e.dispatch(r.update(i, {
		scrollIntoView: !0,
		userEvent: n,
		effects: n == "delete.selection" ? D.announce.of(r.phrase("Selection deleted")) : void 0
	})), !0);
}
function Yr(e, t, n) {
	if (e instanceof D) for (let r of e.state.facet(D.atomicRanges).map((t) => t(e))) r.between(t, t, (e, r) => {
		e < t && r > t && (t = n ? r : e);
	});
	return t;
}
var Xr = (e, t, n) => Jr(e, (r) => {
	let i = r.from, { state: a } = e, o = a.doc.lineAt(i), c, l;
	if (n && !t && i > o.from && i < o.from + 200 && !/[^ \t]/.test(c = o.text.slice(0, i - o.from))) {
		if (c[c.length - 1] == "	") return i - 1;
		let e = ie(c, a.tabSize) % s(a) || s(a);
		for (let t = 0; t < e && c[c.length - 1 - t] == " "; t++) i--;
		l = i;
	} else l = oe(o.text, i - o.from, t, t) + o.from, l == i && o.number != (t ? a.doc.lines : 1) ? l += t ? 1 : -1 : !t && /[\ufe00-\ufe0f]/.test(o.text.slice(l - o.from, i - o.from)) && (l = oe(o.text, l - o.from, !1, !1) + o.from);
	return l;
}), Zr = (e) => Xr(e, !1, !0), Qr = (e) => Xr(e, !0, !1), $r = (e, t) => Jr(e, (n) => {
	let r = n.head, { state: i } = e, a = i.doc.lineAt(r), o = i.charCategorizer(r);
	for (let e = null;;) {
		if (r == (t ? a.to : a.from)) {
			r == n.head && a.number != (t ? i.doc.lines : 1) && (r += t ? 1 : -1);
			break;
		}
		let s = oe(a.text, r - a.from, t) + a.from, c = a.text.slice(Math.min(r, s) - a.from, Math.max(r, s) - a.from), l = o(c);
		if (e != null && l != e) break;
		(c != " " || r != n.head) && (e = l), r = s;
	}
	return r;
}), ei = (e) => $r(e, !1), ti = (e) => $r(e, !0), ni = (e) => Jr(e, (t) => {
	let n = e.lineBlockAt(t.head).to;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), ri = (e) => Jr(e, (t) => {
	let n = e.moveToLineBoundary(t, !1).head;
	return t.head > n ? n : Math.max(0, t.head - 1);
}), ii = (e) => Jr(e, (t) => {
	let n = e.moveToLineBoundary(t, !0).head;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), ai = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((e) => ({
		changes: {
			from: e.from,
			to: e.to,
			insert: O.of(["", ""])
		},
		range: w.cursor(e.from)
	}));
	return t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "input"
	})), !0;
}, oi = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((t) => {
		if (!t.empty || t.from == 0 || t.from == e.doc.length) return { range: t };
		let n = t.from, r = e.doc.lineAt(n), i = n == r.from ? n - 1 : oe(r.text, n - r.from, !1) + r.from, a = n == r.to ? n + 1 : oe(r.text, n - r.from, !0) + r.from;
		return {
			changes: {
				from: i,
				to: a,
				insert: e.doc.slice(n, a).append(e.doc.slice(i, n))
			},
			range: w.cursor(a)
		};
	});
	return !n.changes.empty && (t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "move.character"
	})), !0);
};
function si(e) {
	let t = [], n = -1;
	for (let r of e.selection.ranges) {
		let i = e.doc.lineAt(r.from), a = e.doc.lineAt(r.to);
		if (!r.empty && r.to == a.from && (a = e.doc.lineAt(r.to - 1)), n >= i.number) {
			let e = t[t.length - 1];
			e.to = a.to, e.ranges.push(r);
		} else t.push({
			from: i.from,
			to: a.to,
			ranges: [r]
		});
		n = a.number + 1;
	}
	return t;
}
function ci(e, t, n) {
	if (e.readOnly) return !1;
	let r = [], i = [];
	for (let t of si(e)) {
		if (n ? t.to == e.doc.length : t.from == 0) continue;
		let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1), o = a.length + 1;
		if (n) {
			r.push({
				from: t.to,
				to: a.to
			}, {
				from: t.from,
				insert: a.text + e.lineBreak
			});
			for (let n of t.ranges) i.push(w.range(Math.min(e.doc.length, n.anchor + o), Math.min(e.doc.length, n.head + o)));
		} else {
			r.push({
				from: a.from,
				to: t.from
			}, {
				from: t.to,
				insert: e.lineBreak + a.text
			});
			for (let e of t.ranges) i.push(w.range(e.anchor - o, e.head - o));
		}
	}
	return r.length ? (t(e.update({
		changes: r,
		scrollIntoView: !0,
		selection: w.create(i, e.selection.mainIndex),
		userEvent: "move.line"
	})), !0) : !1;
}
var li = ({ state: e, dispatch: t }) => ci(e, t, !1), ui = ({ state: e, dispatch: t }) => ci(e, t, !0);
function di(e, t, n) {
	if (e.readOnly) return !1;
	let r = [];
	for (let t of si(e)) n ? r.push({
		from: t.from,
		insert: e.doc.slice(t.from, t.to) + e.lineBreak
	}) : r.push({
		from: t.to,
		insert: e.lineBreak + e.doc.slice(t.from, t.to)
	});
	let i = e.changes(r);
	return t(e.update({
		changes: i,
		selection: e.selection.map(i, n ? 1 : -1),
		scrollIntoView: !0,
		userEvent: "input.copyline"
	})), !0;
}
var fi = ({ state: e, dispatch: t }) => di(e, t, !1), pi = ({ state: e, dispatch: t }) => di(e, t, !0), mi = (e) => {
	if (e.state.readOnly) return !1;
	let { state: t } = e, n = t.changes(si(t).map(({ from: e, to: n }) => (e > 0 ? e-- : n < t.doc.length && n++, {
		from: e,
		to: n
	}))), r = zn(t.selection, (t) => {
		let n;
		if (e.lineWrapping) {
			let r = e.lineBlockAt(t.head), i = e.coordsAtPos(t.head, t.assoc || 1);
			i && (n = r.bottom + e.documentTop - i.bottom + e.defaultLineHeight / 2);
		}
		return e.moveVertically(t, !0, n);
	}).map(n);
	return e.dispatch({
		changes: n,
		selection: r,
		scrollIntoView: !0,
		userEvent: "delete.line"
	}), !0;
};
function hi(e, t) {
	if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1))) return {
		from: t,
		to: t
	};
	let n = v(e).resolveInner(t), r = n.childBefore(t), i = n.childAfter(t), a;
	return r && i && r.to <= t && i.from >= t && (a = r.type.prop(A.closedBy)) && a.indexOf(i.name) > -1 && e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from && !/\S/.test(e.sliceDoc(r.to, i.from)) ? {
		from: r.to,
		to: i.from
	} : null;
}
var gi = /*@__PURE__*/ vi(!1), _i = /*@__PURE__*/ vi(!0);
function vi(e) {
	return ({ state: t, dispatch: n }) => {
		if (t.readOnly) return !1;
		let r = t.changeByRange((n) => {
			let { from: r, to: i } = n, a = t.doc.lineAt(r), o = !e && r == i && hi(t, r);
			e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to);
			let s = new L(t, {
				simulateBreak: r,
				simulateDoubleBreak: !!o
			}), c = C(s, r);
			for (c ??= ie(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize); i < a.to && /\s/.test(a.text[i - a.from]);) i++;
			o ? {from: r, to: i} = o : r > a.from && r < a.from + 100 && !/\S/.test(a.text.slice(0, r)) && (r = a.from);
			let l = ["", xe(t, c)];
			return o && l.push(xe(t, s.lineIndent(a.from, -1))), {
				changes: {
					from: r,
					to: i,
					insert: O.of(l)
				},
				range: w.cursor(r + 1 + l[1].length)
			};
		});
		return n(t.update(r, {
			scrollIntoView: !0,
			userEvent: "input"
		})), !0;
	};
}
function yi(e, t) {
	let n = -1;
	return e.changeByRange((r) => {
		let i = [];
		for (let a = r.from; a <= r.to;) {
			let o = e.doc.lineAt(a);
			o.number > n && (r.empty || r.to > o.from) && (t(o, i, r), n = o.number), a = o.to + 1;
		}
		let a = e.changes(i);
		return {
			changes: i,
			range: w.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1))
		};
	});
}
var bi = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = Object.create(null), r = new L(e, { overrideIndentation: (e) => n[e] ?? -1 }), i = yi(e, (t, i, a) => {
		let o = C(r, t.from);
		if (o == null) return;
		/\S/.test(t.text) || (o = 0);
		let s = /^\s*/.exec(t.text)[0], c = xe(e, o);
		(s != c || a.from < t.from + s.length) && (n[t.from] = o, i.push({
			from: t.from,
			to: t.from + s.length,
			insert: c
		}));
	});
	return i.changes.empty || t(e.update(i, { userEvent: "indent" })), !0;
}, xi = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(yi(e, (t, n) => {
	n.push({
		from: t.from,
		insert: e.facet(b)
	});
}), { userEvent: "input.indent" })), !0), Si = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(yi(e, (t, n) => {
	let r = /^\s*/.exec(t.text)[0];
	if (!r) return;
	let i = ie(r, e.tabSize), a = 0, o = xe(e, Math.max(0, i - s(e)));
	for (; a < r.length && a < o.length && r.charCodeAt(a) == o.charCodeAt(a);) a++;
	n.push({
		from: t.from + a,
		to: t.from + r.length,
		insert: o.slice(a)
	});
}), { userEvent: "delete.dedent" })), !0), Ci = (e) => (e.setTabFocusMode(), !0), wi = [
	{
		key: "Ctrl-b",
		run: Wn,
		shift: vr,
		preventDefault: !0
	},
	{
		key: "Ctrl-f",
		run: Gn,
		shift: yr
	},
	{
		key: "Ctrl-p",
		run: tr,
		shift: Er
	},
	{
		key: "Ctrl-n",
		run: nr,
		shift: Dr
	},
	{
		key: "Ctrl-a",
		run: fr,
		shift: Fr
	},
	{
		key: "Ctrl-e",
		run: pr,
		shift: Ir
	},
	{
		key: "Ctrl-d",
		run: Qr
	},
	{
		key: "Ctrl-h",
		run: Zr
	},
	{
		key: "Ctrl-k",
		run: ni
	},
	{
		key: "Ctrl-Alt-h",
		run: ei
	},
	{
		key: "Ctrl-o",
		run: ai
	},
	{
		key: "Ctrl-t",
		run: oi
	},
	{
		key: "Ctrl-v",
		run: or
	}
], Ti = /*@__PURE__*/ [
	{
		key: "ArrowLeft",
		run: Wn,
		shift: vr,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowLeft",
		mac: "Alt-ArrowLeft",
		run: Jn,
		shift: xr,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowLeft",
		run: ur,
		shift: Nr,
		preventDefault: !0
	},
	{
		key: "ArrowRight",
		run: Gn,
		shift: yr,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowRight",
		mac: "Alt-ArrowRight",
		run: Yn,
		shift: Sr,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowRight",
		run: dr,
		shift: Pr,
		preventDefault: !0
	},
	{
		key: "ArrowUp",
		run: tr,
		shift: Er,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowUp",
		run: Lr,
		shift: zr
	},
	{
		mac: "Ctrl-ArrowUp",
		run: ar,
		shift: kr
	},
	{
		key: "ArrowDown",
		run: nr,
		shift: Dr,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowDown",
		run: Rr,
		shift: Br
	},
	{
		mac: "Ctrl-ArrowDown",
		run: or,
		shift: Ar
	},
	{
		key: "PageUp",
		run: ar,
		shift: kr
	},
	{
		key: "PageDown",
		run: or,
		shift: Ar
	},
	{
		key: "Home",
		run: lr,
		shift: Mr,
		preventDefault: !0
	},
	{
		key: "Mod-Home",
		run: Lr,
		shift: zr
	},
	{
		key: "End",
		run: cr,
		shift: jr,
		preventDefault: !0
	},
	{
		key: "Mod-End",
		run: Rr,
		shift: Br
	},
	{
		key: "Enter",
		run: gi,
		shift: gi
	},
	{
		key: "Mod-a",
		run: Vr
	},
	{
		key: "Backspace",
		run: Zr,
		shift: Zr,
		preventDefault: !0
	},
	{
		key: "Delete",
		run: Qr,
		preventDefault: !0
	},
	{
		key: "Mod-Backspace",
		mac: "Alt-Backspace",
		run: ei,
		preventDefault: !0
	},
	{
		key: "Mod-Delete",
		mac: "Alt-Delete",
		run: ti,
		preventDefault: !0
	},
	{
		mac: "Mod-Backspace",
		run: ri,
		preventDefault: !0
	},
	{
		mac: "Mod-Delete",
		run: ii,
		preventDefault: !0
	}
].concat(/*@__PURE__*/ wi.map((e) => ({
	mac: e.key,
	run: e.run,
	shift: e.shift
}))), Ei = /*@__PURE__*/ [
	{
		key: "Alt-ArrowLeft",
		mac: "Ctrl-ArrowLeft",
		run: Qn,
		shift: Cr
	},
	{
		key: "Alt-ArrowRight",
		mac: "Ctrl-ArrowRight",
		run: $n,
		shift: wr
	},
	{
		key: "Alt-ArrowUp",
		run: li
	},
	{
		key: "Shift-Alt-ArrowUp",
		run: fi
	},
	{
		key: "Alt-ArrowDown",
		run: ui
	},
	{
		key: "Shift-Alt-ArrowDown",
		run: pi
	},
	{
		key: "Mod-Alt-ArrowUp",
		run: Gr
	},
	{
		key: "Mod-Alt-ArrowDown",
		run: Kr
	},
	{
		key: "Escape",
		run: qr
	},
	{
		key: "Mod-Enter",
		run: _i
	},
	{
		key: "Alt-l",
		mac: "Ctrl-l",
		run: Hr
	},
	{
		key: "Mod-i",
		run: Ur,
		preventDefault: !0
	},
	{
		key: "Mod-[",
		run: Si
	},
	{
		key: "Mod-]",
		run: xi
	},
	{
		key: "Mod-Alt-\\",
		run: bi
	},
	{
		key: "Shift-Mod-k",
		run: mi
	},
	{
		key: "Shift-Mod-\\",
		run: hr
	},
	{
		key: "Mod-/",
		run: nn
	},
	{
		key: "Alt-A",
		mac: "Ctrl-A",
		run: on
	},
	{
		key: "Ctrl-m",
		mac: "Shift-Alt-m",
		run: Ci
	}
].concat(Ti);
// node_modules/@replit/codemirror-vim/dist/index.js
function Di(e, t) {
	var n = t.ch, r = t.line + 1;
	r < 1 && (r = 1, n = 0), r > e.lines && (r = e.lines, n = Number.MAX_VALUE);
	var i = e.line(r);
	return Math.min(i.from + Math.max(0, n), i.to);
}
function Oi(e, t) {
	let n = e.lineAt(t);
	return {
		line: n.number - 1,
		ch: t - n.from
	};
}
var ki = class {
	constructor(e, t) {
		this.line = e, this.ch = t;
	}
};
function Ai(e, t, n) {
	if (e.addEventListener) e.addEventListener(t, n, !1);
	else {
		var r = e._handlers ||= {};
		r[t] = (r[t] || []).concat(n);
	}
}
function ji(e, t, n) {
	if (e.removeEventListener) e.removeEventListener(t, n, !1);
	else {
		var r = e._handlers, i = r && r[t];
		if (i) {
			var a = i.indexOf(n);
			a > -1 && (r[t] = i.slice(0, a).concat(i.slice(a + 1)));
		}
	}
}
function Mi(e, t, ...n) {
	var r = e._handlers?.[t];
	if (r) for (var i = 0; i < r.length; ++i) r[i](...n);
}
function Ni(e, ...t) {
	if (e) for (var n = 0; n < e.length; ++n) e[n](...t);
}
var Pi;
try {
	Pi = /*@__PURE__*/ RegExp("[\\w\\p{Alphabetic}\\p{Number}_]", "u");
} catch {
	Pi = /[\w]/;
}
function Fi(e, t) {
	var n = e.cm6;
	if (!n.state.readOnly) {
		var r = "input.type.compose";
		if (e.curOp && (e.curOp.lastChange || (r = "input.type.compose.start")), t.annotations) try {
			t.annotations.some(function(e) {
				e.value == "input" && (e.value = r);
			});
		} catch (e) {
			console.error(e);
		}
		else t.userEvent = r;
		return n.dispatch(t);
	}
}
function Ii(e, t) {
	e.curOp && (e.curOp.$changeStart = void 0), (t ? xn : Sn)(e.cm6);
	let n = e.curOp?.$changeStart;
	n != null && e.cm6.dispatch({ selection: { anchor: n } });
}
var Li = {
	Left: (e) => V(e.cm6, { key: "Left" }, "editor"),
	Right: (e) => V(e.cm6, { key: "Right" }, "editor"),
	Up: (e) => V(e.cm6, { key: "Up" }, "editor"),
	Down: (e) => V(e.cm6, { key: "Down" }, "editor"),
	Backspace: (e) => V(e.cm6, { key: "Backspace" }, "editor"),
	Delete: (e) => V(e.cm6, { key: "Delete" }, "editor")
}, K = class e {
	openDialog(e, t, n) {
		return Ui(this, e, t, n);
	}
	openNotification(e, t) {
		return Bi(this, e, t);
	}
	constructor(e) {
		this.state = {}, this.marks = Object.create(null), this.$mid = 0, this.options = {}, this._handlers = {}, this.$lastChangeEndOffset = 0, this.virtualSelection = null, this.cm6 = e, this.onChange = this.onChange.bind(this), this.onSelectionChange = this.onSelectionChange.bind(this);
	}
	on(e, t) {
		Ai(this, e, t);
	}
	off(e, t) {
		ji(this, e, t);
	}
	signal(e, t, n) {
		Mi(this, e, t, n);
	}
	indexFromPos(e) {
		return Di(this.cm6.state.doc, e);
	}
	posFromIndex(e) {
		return Oi(this.cm6.state.doc, e);
	}
	foldCode(e) {
		let t = this.cm6, n = t.state.selection.ranges, r = Di(this.cm6.state.doc, e), i = w.create([w.range(r, r)], 0).ranges;
		t.state.selection.ranges = i, H(t), t.state.selection.ranges = n;
	}
	firstLine() {
		return 0;
	}
	lastLine() {
		return this.cm6.state.doc.lines - 1;
	}
	lineCount() {
		return this.cm6.state.doc.lines;
	}
	setCursor(e, t) {
		typeof e == "object" && (t = e.ch, e = e.line);
		var n = Di(this.cm6.state.doc, {
			line: e,
			ch: t || 0
		});
		this.cm6.dispatch({ selection: { anchor: n } }, { scrollIntoView: !this.curOp }), this.curOp && !this.curOp.isVimOp && this.onBeforeEndOperation();
	}
	getCursor(e) {
		var t = this.cm6.state.selection.main, n = e == "head" || !e ? t.head : e == "anchor" ? t.anchor : e == "start" ? t.from : e == "end" ? t.to : null;
		if (n == null) throw Error("Invalid cursor type");
		return this.posFromIndex(n);
	}
	listSelections() {
		var e = this.cm6.state.doc;
		return this.cm6.state.selection.ranges.map((t) => ({
			anchor: Oi(e, t.anchor),
			head: Oi(e, t.head)
		}));
	}
	setSelections(e, t) {
		var n = this.cm6.state.doc, r = e.map((e) => {
			var t = Di(n, e.head), r = Di(n, e.anchor);
			return t == r ? w.cursor(t, 1) : w.range(r, t);
		});
		this.cm6.dispatch({ selection: w.create(r, t) });
	}
	setSelection(e, t, n) {
		this.setSelections([{
			anchor: e,
			head: t
		}], 0), n && n.origin == "*mouse" && this.onBeforeEndOperation();
	}
	getLine(e) {
		var t = this.cm6.state.doc;
		return e < 0 || e >= t.lines ? "" : this.cm6.state.doc.line(e + 1).text;
	}
	getLineHandle(e) {
		return this.$lineHandleChanges ||= [], {
			row: e,
			index: this.indexFromPos(new ki(e, 0))
		};
	}
	getLineNumber(e) {
		var t = this.$lineHandleChanges;
		if (!t) return null;
		for (var n = e.index, r = 0; r < t.length; r++) if (n = t[r].changes.mapPos(n, 1, Se.TrackAfter), n == null) return null;
		var i = this.posFromIndex(n);
		return i.ch == 0 ? i.line : null;
	}
	releaseLineHandles() {
		this.$lineHandleChanges = void 0;
	}
	getRange(e, t) {
		var n = this.cm6.state.doc;
		return this.cm6.state.sliceDoc(Di(n, e), Di(n, t));
	}
	replaceRange(e, t, n, r) {
		n ||= t;
		var i = this.cm6.state.doc, a = Di(i, t), o = Di(i, n);
		Fi(this, { changes: {
			from: a,
			to: o,
			insert: e
		} });
	}
	replaceSelection(e) {
		Fi(this, this.cm6.state.replaceSelection(e));
	}
	replaceSelections(e) {
		var t = this.cm6.state.selection.ranges.map((t, n) => ({
			from: t.from,
			to: t.to,
			insert: e[n] || ""
		}));
		Fi(this, { changes: t });
	}
	getSelection() {
		return this.getSelections().join("\n");
	}
	getSelections() {
		var e = this.cm6;
		return e.state.selection.ranges.map((t) => e.state.sliceDoc(t.from, t.to));
	}
	somethingSelected() {
		return this.cm6.state.selection.ranges.some((e) => !e.empty);
	}
	getInputField() {
		return this.cm6.contentDOM;
	}
	clipPos(e) {
		var t = this.cm6.state.doc, n = e.ch, r = e.line + 1;
		r < 1 && (r = 1, n = 0), r > t.lines && (r = t.lines, n = Number.MAX_VALUE);
		var i = t.line(r);
		return n = Math.min(Math.max(0, n), i.to - i.from), new ki(r - 1, n);
	}
	getValue() {
		return this.cm6.state.doc.toString();
	}
	setValue(e) {
		var t = this.cm6;
		return t.dispatch({
			changes: {
				from: 0,
				to: t.state.doc.length,
				insert: e
			},
			selection: w.range(0, 0)
		});
	}
	focus() {
		return this.cm6.focus();
	}
	blur() {
		return this.cm6.contentDOM.blur();
	}
	defaultTextHeight() {
		return this.cm6.defaultLineHeight;
	}
	findMatchingBracket(e, t) {
		var n = this.cm6.state, r = Di(n.doc, e), i = T(n, r + 1, -1);
		return i && i.end || (i = T(n, r, 1), i && i.end) ? { to: Oi(n.doc, i.end.from) } : { to: void 0 };
	}
	scanForBracket(e, t, n, r) {
		return Ki(this, e, t, n, r);
	}
	indentLine(e, t) {
		t ? this.indentMore() : this.indentLess();
	}
	indentMore() {
		xi(this.cm6);
	}
	indentLess() {
		Si(this.cm6);
	}
	execCommand(t) {
		if (e.commands.hasOwnProperty(t)) e.commands[t](this);
		else if (t == "goLineLeft") lr(this.cm6);
		else if (t == "goLineRight") {
			cr(this.cm6);
			let e = this.cm6.state, t = e.selection.main.head;
			t < e.doc.length && e.sliceDoc(t, t + 1) !== "\n" && Kn(this.cm6);
		} else console.log(t + " is not implemented");
	}
	setBookmark(e, t) {
		var n = t?.insertLeft ? 1 : -1, r = this.indexFromPos(e);
		return new Xi(this, r, n);
	}
	addOverlay({ query: e }) {
		let t = new vt({
			regexp: !0,
			search: e.source,
			caseSensitive: !/i/.test(e.flags)
		});
		if (t.valid) {
			t.forVim = !0, this.cm6Query = t;
			let e = U.of(t);
			return this.cm6.dispatch({ effects: e }), t;
		}
	}
	removeOverlay(e) {
		if (!this.cm6Query) return;
		this.cm6Query.forVim = !1;
		let t = U.of(this.cm6Query);
		this.cm6.dispatch({ effects: t });
	}
	getSearchCursor(e, t) {
		var n = this, r = null, i = null, a = !1;
		t.ch ??= Number.MAX_VALUE;
		var o = Di(n.cm6.state.doc, t), s = e.source.replace(/(\\.|{(?:\d+(?:,\d*)?|,\d+)})|[{}]/g, function(e, t) {
			return t || "\\" + e;
		});
		function c(t, n = 0, r = t.length) {
			return new Qe(t, s, { ignoreCase: e.ignoreCase }, n, r);
		}
		function l(e) {
			var t = n.cm6.state.doc;
			if (e > t.length) return null;
			let r = c(t, e).next();
			return r.done ? null : r.value;
		}
		var u = 1e4;
		function d(e, t) {
			var r = n.cm6.state.doc;
			for (let n = 1;; n++) {
				let i = Math.max(e, t - n * u), a = c(r, i, t), o = null;
				for (; !a.next().done;) o = a.value;
				if (o && (i == e || o.from > i + 10)) return o;
				if (i == e) return null;
			}
		}
		return {
			findNext: function() {
				return this.find(!1);
			},
			findPrevious: function() {
				return this.find(!0);
			},
			find: function(e) {
				var t = n.cm6.state.doc;
				return r = e ? d(0, r ? a ? r.to - 1 : r.from : o) : l(r ? a ? r.to + 1 : r.to : o), i = r && {
					from: Oi(t, r.from),
					to: Oi(t, r.to),
					match: r.match
				}, a = r ? r.from == r.to : !1, r && r.match;
			},
			from: function() {
				return i?.from;
			},
			to: function() {
				return i?.to;
			},
			replace: function(e) {
				r && (Fi(n, { changes: {
					from: r.from,
					to: r.to,
					insert: e
				} }), r.to = r.from + e.length, i && (i.to = Oi(n.cm6.state.doc, r.to)));
			},
			get match() {
				return i && i.match;
			}
		};
	}
	findPosV(e, t, n, r) {
		let { cm6: i } = this, a = i.state.doc, o = n == "page" ? i.dom.clientHeight : 0, s = Di(a, e), c = w.cursor(s, 1, void 0, r), l = Math.round(Math.abs(t));
		for (let e = 0; e < l; e++) n == "page" ? c = i.moveVertically(c, t > 0, o) : n == "line" && (c = i.moveVertically(c, t > 0));
		let u = Oi(a, c.head);
		return (t < 0 && c.head == 0 && r != 0 && e.line == 0 && e.ch != 0 || t > 0 && c.head == a.length && u.ch != r && e.line == u.line) && (u.hitSide = !0), u;
	}
	charCoords(e, t) {
		var n = this.cm6.contentDOM.getBoundingClientRect(), r = Di(this.cm6.state.doc, e), i = this.cm6.coordsAtPos(r), a = -n.top;
		return {
			left: (i?.left || 0) - n.left,
			top: (i?.top || 0) + a,
			bottom: (i?.bottom || 0) + a
		};
	}
	coordsChar(e, t) {
		var n = this.cm6.contentDOM.getBoundingClientRect(), r = this.cm6.posAtCoords({
			x: e.left + n.left,
			y: e.top + n.top
		}) || 0;
		return Oi(this.cm6.state.doc, r);
	}
	getScrollInfo() {
		var e = this.cm6.scrollDOM;
		return {
			left: e.scrollLeft,
			top: e.scrollTop,
			height: e.scrollHeight,
			width: e.scrollWidth,
			clientHeight: e.clientHeight,
			clientWidth: e.clientWidth
		};
	}
	scrollTo(e, t) {
		e != null && (this.cm6.scrollDOM.scrollLeft = e), t != null && (this.cm6.scrollDOM.scrollTop = t);
	}
	scrollIntoView(e, t) {
		if (e) {
			var n = this.indexFromPos(e);
			this.cm6.dispatch({ effects: D.scrollIntoView(n) });
		} else this.cm6.dispatch({
			scrollIntoView: !0,
			userEvent: "scroll"
		});
	}
	getWrapperElement() {
		return this.cm6.dom;
	}
	getMode() {
		return { name: this.getOption("mode") };
	}
	setSize(e, t) {
		this.cm6.dom.style.width = e + 4 + "px", this.cm6.dom.style.height = t + "px", this.refresh();
	}
	refresh() {
		this.cm6.measure();
	}
	destroy() {
		this.removeOverlay();
	}
	getLastEditEnd() {
		return this.posFromIndex(this.$lastChangeEndOffset);
	}
	onChange(e) {
		this.$lineHandleChanges && this.$lineHandleChanges.push(e);
		for (let t in this.marks) this.marks[t].update(e.changes);
		this.virtualSelection && (this.virtualSelection.ranges = this.virtualSelection.ranges.map((t) => t.map(e.changes)));
		var t = this.curOp = this.curOp || {};
		e.changes.iterChanges((e, n, r, i, a) => {
			(t.$changeStart == null || t.$changeStart > r) && (t.$changeStart = r), this.$lastChangeEndOffset = i;
			var o = { text: a.toJSON() };
			t.lastChange ? t.lastChange.next = t.lastChange = o : t.lastChange = t.change = o;
		}, !0), t.changeHandlers ||= this._handlers.change && this._handlers.change.slice();
	}
	onSelectionChange() {
		var e = this.curOp = this.curOp || {};
		e.cursorActivityHandlers ||= this._handlers.cursorActivity && this._handlers.cursorActivity.slice(), this.curOp.cursorActivity = !0;
	}
	operation(e, t) {
		this.curOp ||= { $d: 0 }, this.curOp.$d++;
		try {
			var n = e();
		} finally {
			this.curOp && (this.curOp.$d--, this.curOp.$d || this.onBeforeEndOperation());
		}
		return n;
	}
	onBeforeEndOperation() {
		var e = this.curOp, t = !1;
		e && (e.change && Ni(e.changeHandlers, this, e.change), e && e.cursorActivity && (Ni(e.cursorActivityHandlers, this, null), e.isVimOp && (t = !0)), this.curOp = null), t && this.scrollIntoView();
	}
	moveH(e, t) {
		if (t == "char") {
			var n = this.getCursor();
			this.setCursor(n.line, n.ch + e);
		}
	}
	setOption(e, t) {
		switch (e) {
			case "keyMap":
				this.state.keyMap = t;
				break;
			case "textwidth": this.state.textwidth = t;
		}
	}
	getOption(e) {
		switch (e) {
			case "firstLineNumber": return 1;
			case "tabSize": return this.cm6.state.tabSize || 4;
			case "readOnly": return this.cm6.state.readOnly;
			case "indentWithTabs": return this.cm6.state.facet(b) == "	";
			case "indentUnit": return this.cm6.state.facet(b).length || 2;
			case "textwidth": return this.state.textwidth;
			case "keyMap": return this.state.keyMap || "vim";
		}
	}
	toggleOverwrite(e) {
		this.state.overwrite = e;
	}
	getTokenTypeAt(e) {
		var t = this.indexFromPos(e), n = (Ie(this.cm6.state, t)?.resolve(t))?.type?.name || "";
		return /comment/i.test(n) ? "comment" : /string/i.test(n) ? "string" : "";
	}
	overWriteSelection(e) {
		var t = this.cm6.state.doc, n = this.cm6.state.selection, r = n.ranges.map((e) => {
			if (e.empty) {
				var n = e.to < t.length ? t.sliceString(e.from, e.to + 1) : "";
				if (n && !/\n/.test(n)) return w.range(e.from, e.to + 1);
			}
			return e;
		});
		this.cm6.dispatch({ selection: w.create(r, n.mainIndex) }), this.replaceSelection(e);
	}
	isInMultiSelectMode() {
		return this.cm6.state.selection.ranges.length > 1;
	}
	virtualSelectionMode() {
		return !!this.virtualSelection;
	}
	forEachSelection(e) {
		var t = this.cm6.state.selection;
		this.virtualSelection = w.create(t.ranges, t.mainIndex);
		for (var n = 0; n < this.virtualSelection.ranges.length; n++) {
			var r = this.virtualSelection.ranges[n];
			r && (this.cm6.dispatch({ selection: w.create([r]) }), e(), this.virtualSelection.ranges[n] = this.cm6.state.selection.ranges[0]);
		}
		this.cm6.dispatch({ selection: this.virtualSelection }), this.virtualSelection = null;
	}
	hardWrap(e) {
		return Zi(this, e);
	}
};
K.isMac = typeof navigator < "u" && /*@__PURE__*/ /Mac/.test(navigator.platform), K.Pos = ki, K.StringStream = ee, K.commands = {
	toggleLineComment: function(e) {
		an(e.cm6);
	},
	cursorCharLeft: function(e) {
		Wn(e.cm6);
	},
	redo: function(e) {
		Ii(e, !1);
	},
	undo: function(e) {
		Ii(e, !0);
	},
	newlineAndIndent: function(e) {
		gi({
			state: e.cm6.state,
			dispatch: (t) => Fi(e, t)
		});
	},
	indentAuto: function(e) {
		bi(e.cm6);
	},
	newlineAndIndentContinueComment: void 0,
	save: void 0
}, K.isWordChar = function(e) {
	return Pi.test(e);
}, K.keys = Li, K.addClass = function(e, t) {}, K.rmClass = function(e, t) {}, K.e_preventDefault = function(e) {
	e.preventDefault();
}, K.e_stop = function(e) {
	var t, n;
	(t = e?.stopPropagation) == null || t.call(e), (n = e?.preventDefault) == null || n.call(e);
}, K.lookupKey = function(e, t, n) {
	var r = K.keys[e];
	!r && /^Arrow/.test(e) && (r = K.keys[e.slice(5)]), r && n(r);
}, K.on = Ai, K.off = ji, K.signal = Mi, K.findMatchingTag = qi, K.findEnclosingTag = Ji, K.keyName = void 0;
function Ri(e, t, n) {
	var r = document.createElement("div");
	return r.appendChild(t), r;
}
function zi(e, t) {
	e.state.currentNotificationClose && e.state.currentNotificationClose(), e.state.currentNotificationClose = t;
}
function Bi(e, t, n) {
	zi(e, s);
	var r = Ri(e, t, n && n.bottom), i = !1, a, o = n && n.duration !== void 0 ? n.duration : 5e3;
	function s() {
		i || (i = !0, clearTimeout(a), r.remove(), Hi(e, r));
	}
	return r.onclick = function(e) {
		e.preventDefault(), s();
	}, Vi(e, r), o && (a = setTimeout(s, o)), s;
}
function Vi(e, t) {
	var n = e.state.dialog;
	e.state.dialog = t, t.style.flex = "1", t && n !== t && (n && n.contains(document.activeElement) && e.focus(), n && n.parentElement ? n.parentElement.replaceChild(t, n) : n && n.remove(), K.signal(e, "dialog"));
}
function Hi(e, t) {
	e.state.dialog == t && (e.state.dialog = null, K.signal(e, "dialog"));
}
function Ui(e, t, n, r) {
	r ||= {}, zi(e, void 0);
	var i = Ri(e, t, r.bottom), a = !1;
	Vi(e, i);
	function o(t) {
		if (typeof t == "string") s.value = t;
		else {
			if (a) return;
			a = !0, Hi(e, i), e.state.dialog || e.focus(), r.onClose && r.onClose(i);
		}
	}
	var s = i.getElementsByTagName("input")[0];
	return s && (r.value && (s.value = r.value, r.selectValueOnOpen !== !1 && s.select()), r.onInput && K.on(s, "input", function(e) {
		r.onInput(e, s.value, o);
	}), r.onKeyUp && K.on(s, "keyup", function(e) {
		r.onKeyUp(e, s.value, o);
	}), K.on(s, "keydown", function(e) {
		r && r.onKeyDown && r.onKeyDown(e, s.value, o) || (e.keyCode == 13 && n && n(s.value), (e.keyCode == 27 || r.closeOnEnter !== !1 && e.keyCode == 13) && (s.blur(), K.e_stop(e), o()));
	}), r.closeOnBlur !== !1 && K.on(s, "blur", function() {
		setTimeout(function() {
			document.activeElement !== s && o();
		});
	}), s.focus()), o;
}
var Wi = {
	"(": ")>",
	")": "(<",
	"[": "]>",
	"]": "[<",
	"{": "}>",
	"}": "{<",
	"<": ">>",
	">": "<<"
};
function Gi(e) {
	return e && e.bracketRegex || /[(){}[\]]/;
}
function Ki(e, t, n, r, i) {
	for (var a = i && i.maxScanLineLength || 1e4, o = i && i.maxScanLines || 1e3, s = [], c = Gi(i), l = n > 0 ? Math.min(t.line + o, e.lastLine() + 1) : Math.max(e.firstLine() - 1, t.line - o), u = t.line; u != l; u += n) {
		var d = e.getLine(u);
		if (d) {
			var f = n > 0 ? 0 : d.length - 1, p = n > 0 ? d.length : -1;
			if (!(d.length > a)) for (u == t.line && (f = t.ch - +(n < 0)); f != p; f += n) {
				var m = d.charAt(f);
				if (c.test(m)) {
					var h = Wi[m];
					if (h && h.charAt(1) == ">" == n > 0) s.push(m);
					else if (s.length) s.pop();
					else return {
						pos: new ki(u, f),
						ch: m
					};
				}
			}
		}
	}
	return u - n != (n > 0 ? e.lastLine() : e.firstLine()) && null;
}
function qi(e, t) {
	return null;
}
function Ji(e, t) {
	var n = e.cm6.state, r = e.indexFromPos(t);
	r < n.doc.length && n.sliceDoc(r, r + 1) == "<" && r++;
	for (var i = Ie(n, r)?.resolve(r) || null; i;) {
		if (i.firstChild?.type.name == "OpenTag" && i.lastChild?.type.name == "CloseTag") return {
			open: Yi(n.doc, i.firstChild),
			close: Yi(n.doc, i.lastChild)
		};
		i = i.parent;
	}
}
function Yi(e, t) {
	return {
		from: Oi(e, t.from),
		to: Oi(e, t.to)
	};
}
var Xi = class {
	constructor(e, t, n) {
		this.cm = e, this.id = e.$mid++, this.offset = t, this.assoc = n, e.marks[this.id] = this;
	}
	clear() {
		delete this.cm.marks[this.id];
	}
	find() {
		return this.offset == null ? null : this.cm.posFromIndex(this.offset);
	}
	update(e) {
		this.offset != null && (this.offset = e.mapPos(this.offset, this.assoc, Se.TrackDel));
	}
};
function Zi(e, t) {
	for (var n = t.column || e.getOption("textwidth") || 80, r = t.allowMerge != 0, i = Math.min(t.from, t.to), a = Math.max(t.from, t.to); i <= a;) {
		var o = e.getLine(i);
		if (o.length > n) {
			var s = p(o, n, 5);
			if (s) {
				var c = /^\s*/.exec(o)?.[0];
				e.replaceRange("\n" + c, new ki(i, s.start), new ki(i, s.end));
			}
			a++;
		} else if (r && /\S/.test(o) && i != a) {
			var l = e.getLine(i + 1);
			if (l && /\S/.test(l)) {
				var u = o.replace(/\s+$/, ""), d = l.replace(/^\s+/, ""), f = u + " " + d, s = p(f, n, 5);
				s && s.start > u.length || f.length < n ? (e.replaceRange(" ", new ki(i, u.length), new ki(i + 1, l.length - d.length)), i--, a--) : u.length < o.length && e.replaceRange("", new ki(i, u.length), new ki(i, o.length));
			}
		}
		i++;
	}
	return i;
	function p(e, t, n) {
		if (!(e.length < t)) {
			var r = e.slice(0, t), i = e.slice(t), a = /^(?:(\s+)|(\S+)(\s+))/.exec(i), o = /(?:(\s+)|(\s+)(\S+))$/.exec(r), s = 0, c = 0;
			if (o && !o[2] && (s = t - o[1].length, c = t), a && !a[2] && (s ||= t, c = t + a[1].length), s) return {
				start: s,
				end: c
			};
			if (o && o[2] && o.index > n) return {
				start: o.index,
				end: o.index + o[2].length
			};
			if (a && a[2]) return s = t + a[2].length, {
				start: s,
				end: s + a[3].length
			};
		}
	}
}
var Qi = Oe || /*@__PURE__*/ function() {
	let e = { cursorBlinkRate: 1200 };
	return function() {
		return e;
	};
}(), $i = class {
	constructor(e, t, n, r, i, a, o, s, c, l) {
		this.left = e, this.top = t, this.height = n, this.fontFamily = r, this.fontSize = i, this.fontWeight = a, this.color = o, this.className = s, this.letter = c, this.partial = l;
	}
	draw() {
		let e = document.createElement("div");
		return e.className = this.className, this.adjust(e), e;
	}
	adjust(e) {
		e.style.left = this.left + "px", e.style.top = this.top + "px", e.style.height = this.height + "px", e.style.lineHeight = this.height + "px", e.style.fontFamily = this.fontFamily, e.style.fontSize = this.fontSize, e.style.fontWeight = this.fontWeight, e.style.color = this.partial ? "transparent" : this.color, e.className = this.className, e.textContent = this.letter;
	}
	eq(e) {
		return this.left == e.left && this.top == e.top && this.height == e.height && this.fontFamily == e.fontFamily && this.fontSize == e.fontSize && this.fontWeight == e.fontWeight && this.color == e.color && this.className == e.className && this.letter == e.letter;
	}
}, ea = class {
	constructor(e, t) {
		this.view = e, this.rangePieces = [], this.cursors = [], this.cm = t, this.measureReq = {
			read: this.readPos.bind(this),
			write: this.drawSel.bind(this)
		}, this.cursorLayer = e.scrollDOM.appendChild(document.createElement("div")), this.cursorLayer.className = "cm-cursorLayer cm-vimCursorLayer", this.cursorLayer.setAttribute("aria-hidden", "true"), e.requestMeasure(this.measureReq), this.setBlinkRate();
	}
	setBlinkRate() {
		let e = Qi(this.cm.cm6.state).cursorBlinkRate;
		this.cursorLayer.style.animationDuration = e + "ms";
	}
	update(e) {
		(e.selectionSet || e.geometryChanged || e.viewportChanged) && (this.view.requestMeasure(this.measureReq), this.cursorLayer.style.animationName = this.cursorLayer.style.animationName == "cm-blink" ? "cm-blink2" : "cm-blink"), ta(e) && this.setBlinkRate();
	}
	scheduleRedraw() {
		this.view.requestMeasure(this.measureReq);
	}
	readPos() {
		let { state: e } = this.view, t = [];
		for (let n of e.selection.ranges) {
			let r = n == e.selection.main, i = ia(this.cm, this.view, n, r);
			i && t.push(i);
		}
		return { cursors: t };
	}
	drawSel({ cursors: e }) {
		if (e.length != this.cursors.length || e.some((e, t) => !e.eq(this.cursors[t]))) {
			let t = this.cursorLayer.children;
			if (t.length !== e.length) {
				this.cursorLayer.textContent = "";
				for (let t of e) this.cursorLayer.appendChild(t.draw());
			} else e.forEach((e, n) => e.adjust(t[n]));
			this.cursors = e;
		}
	}
	destroy() {
		this.cursorLayer.remove();
	}
};
function ta(e) {
	return Qi(e.startState) != Qi(e.state);
}
var na = /*@__PURE__*/ x.highest(/*@__PURE__*/ D.theme({
	".cm-vimMode .cm-line": {
		"& ::selection": { backgroundColor: "transparent !important" },
		"&::selection": { backgroundColor: "transparent !important" },
		caretColor: "transparent !important"
	},
	".cm-fat-cursor": {
		position: "absolute",
		background: "#ff9696",
		border: "none",
		whiteSpace: "pre"
	},
	"&:not(.cm-focused) .cm-fat-cursor": {
		background: "none",
		outline: "solid 1px #ff9696",
		color: "transparent !important"
	}
}));
function ra(e) {
	let t = e.scrollDOM.getBoundingClientRect();
	return {
		left: (e.textDirection == se.LTR ? t.left : t.right - e.scrollDOM.clientWidth) - e.scrollDOM.scrollLeft * e.scaleX,
		top: t.top - e.scrollDOM.scrollTop * e.scaleY
	};
}
function ia(e, t, n, r) {
	var i;
	let a = n.head, o = !1, s = 1, c = e.state.vim;
	if (c && (!c.insertMode || e.state.overwrite)) {
		if (o = !0, c.visualBlock && !r) return null;
		n.anchor < n.head && (a < t.state.doc.length && t.state.sliceDoc(a, a + 1)) != "\n" && a--, e.state.overwrite ? s = .2 : c.status && (s = .5);
	}
	if (o) {
		let e = a < t.state.doc.length && t.state.sliceDoc(a, a + 1);
		e && /[\uDC00-\uDFFF]/.test(e) && a > 1 && (a--, e = t.state.sliceDoc(a, a + 1));
		let n = t.coordsAtPos(a, 1);
		if (!n) return null;
		let o = ra(t), c = t.domAtPos(a), u = c ? c.node : t.contentDOM;
		for (u instanceof Text && c.offset >= u.data.length && u.parentElement?.nextSibling && (u = u.parentElement?.nextSibling, c = {
			node: u,
			offset: 0
		}); c && c.node instanceof HTMLElement;) u = c.node, c = {
			node: c.node.childNodes[c.offset],
			offset: 0
		};
		if (!(u instanceof HTMLElement)) {
			if (!u.parentNode) return null;
			u = u.parentNode;
		}
		let d = getComputedStyle(u), f = n.left, p = (i = t).coordsForChar?.call(i, a);
		if (p && (f = p.left), !e || e == "\n" || e == "\r") e = "\xA0";
		else if (e == "	") {
			e = "\xA0";
			var l = t.coordsAtPos(a + 1, -1);
			l && (f = l.left - (l.left - n.left) / parseInt(d.tabSize));
		} else /[\uD800-\uDBFF]/.test(e) && a < t.state.doc.length - 1 && (e += t.state.sliceDoc(a + 1, a + 2));
		let m = n.bottom - n.top;
		return new $i((f - o.left) / t.scaleX, (n.top - o.top + m * (1 - s)) / t.scaleY, m * s / t.scaleY, d.fontFamily, d.fontSize, d.fontWeight, d.color, r ? "cm-fat-cursor cm-cursor-primary" : "cm-fat-cursor cm-cursor-secondary", e, s != 1);
	}
	return null;
}
var aa = typeof navigator < "u" && /*@__PURE__*/ /linux/i.test(navigator.platform) && /*@__PURE__*/ / Gecko\/\d+/.exec(navigator.userAgent), q = /*@__PURE__*/ qe(K), oa = /*@__PURE__*/ D.baseTheme({
	".cm-vimMode .cm-cursorLayer:not(.cm-vimCursorLayer)": { display: "none" },
	".cm-vim-panel": {
		padding: "0px 10px",
		fontFamily: "monospace",
		minHeight: "1.3em",
		display: "flex"
	},
	".cm-vim-panel input": {
		border: "none",
		outline: "none",
		backgroundColor: "inherit"
	},
	"&light .cm-searchMatch": { backgroundColor: "#ffff0054" },
	"&dark .cm-searchMatch": { backgroundColor: "#00ffff8a" }
}), sa = /*@__PURE__*/ t.fromClass(class {
	constructor(e) {
		this.status = "", this.query = null, this.decorations = N.none, this.waitForCopy = !1, this.lastKeydown = "", this.useNextTextInput = !1, this.compositionText = "", this.view = e;
		let t = this.cm = new K(e);
		q.enterVimMode(this.cm), this.view.cm = this.cm, this.cm.state.vimPlugin = this, this.blockCursor = new ea(e, t), this.updateClass(), this.cm.on("vim-command-done", () => {
			t.state.vim && (t.state.vim.status = ""), this.blockCursor.scheduleRedraw(), this.updateStatus();
		}), this.cm.on("vim-mode-change", (e) => {
			t.state.vim && (t.state.vim.mode = e.mode, e.subMode && (t.state.vim.mode += e.subMode === "linewise" ? " line" : " block"), t.state.vim.status = "", this.blockCursor.scheduleRedraw(), this.updateClass(), this.updateStatus());
		}), this.cm.on("dialog", () => {
			this.cm.state.statusbar ? this.updateStatus() : e.dispatch({ effects: ua.of(!!this.cm.state.dialog) });
		}), this.dom = document.createElement("span"), this.spacer = document.createElement("span"), this.spacer.style.flex = "1", this.statusButton = document.createElement("span"), this.statusButton.onclick = (e) => {
			q.handleKey(this.cm, "<Esc>", "user"), this.cm.focus();
		}, this.statusButton.style.cssText = "cursor: pointer";
	}
	update(e) {
		if ((e.viewportChanged || e.docChanged) && this.query && this.highlight(this.query), e.docChanged && this.cm.onChange(e), e.selectionSet && this.cm.onSelectionChange(), e.viewportChanged, this.cm.curOp && !this.cm.curOp.isVimOp && this.cm.onBeforeEndOperation(), e.transactions) {
			for (let t of e.transactions) for (let e of t.effects) if (e.is(U)) {
				if (!e.value?.forVim) this.highlight(null);
				else {
					let t = e.value.create();
					this.highlight(t);
				}
			}
		}
		this.blockCursor.update(e);
	}
	updateClass() {
		let e = this.cm.state;
		!e.vim || e.vim.insertMode && !e.overwrite ? this.view.scrollDOM.classList.remove("cm-vimMode") : this.view.scrollDOM.classList.add("cm-vimMode");
	}
	updateStatus() {
		let e = this.cm.state.statusbar, t = this.cm.state.vim;
		if (!e || !t) return;
		let n = this.cm.state.dialog;
		if (n) n.parentElement != e && (e.textContent = "", e.appendChild(n));
		else {
			e.textContent = "";
			var r = (t.mode || "normal").toUpperCase();
			t.insertModeReturn && (r += "(C-O)"), this.statusButton.textContent = `--${r}--`, e.appendChild(this.statusButton), e.appendChild(this.spacer);
		}
		this.dom.textContent = t.status, e.appendChild(this.dom);
	}
	destroy() {
		q.leaveVimMode(this.cm), this.updateClass(), this.blockCursor.destroy(), delete this.view.cm;
	}
	highlight(e) {
		if (this.query = e, !e) return this.decorations = N.none;
		let { view: t } = this, n = new E();
		for (let r = 0, i = t.visibleRanges, a = i.length; r < a; r++) {
			let { from: o, to: s } = i[r];
			for (; r < a - 1 && s > i[r + 1].from - 500;) s = i[++r].to;
			e.highlight(t.state, o, s, (e, t) => {
				n.add(e, t, la);
			});
		}
		return this.decorations = n.finish();
	}
	handleKey(e, t) {
		let n = this.cm, r = n.state.vim;
		if (!r) return;
		let i = q.vimKeyFromEvent(e, r);
		if (K.signal(this.cm, "inputEvent", {
			type: "handleKey",
			key: i
		}), !i) return;
		if (i == "<Esc>" && !r.insertMode && !r.visualMode && this.query) {
			let e = r.searchState_;
			e && (n.removeOverlay(e.getOverlay()), e.setOverlay(null));
		}
		if (i === "<C-c>" && !K.isMac && n.somethingSelected()) return this.waitForCopy = !0, !0;
		r.status = (r.status || "") + i;
		let a = q.multiSelectHandleKey(n, i, "user");
		return r = q.maybeInitVimState_(n), !a && r.insertMode && n.state.overwrite && (e.key && e.key.length == 1 && !/\n/.test(e.key) ? (a = !0, n.overWriteSelection(e.key)) : e.key == "Backspace" && (a = !0, K.commands.cursorCharLeft(n))), a && (K.signal(this.cm, "vim-keypress", i), e.preventDefault(), e.stopPropagation(), this.blockCursor.scheduleRedraw()), this.updateStatus(), !!a;
	}
}, {
	eventHandlers: {
		copy: function(e, t) {
			this.waitForCopy && (this.waitForCopy = !1, Promise.resolve().then(() => {
				var e = this.cm, t = e.state.vim;
				t && (t.insertMode ? e.setSelection(e.getCursor(), e.getCursor()) : e.operation(() => {
					e.curOp && (e.curOp.isVimOp = !0), q.handleKey(e, "<Esc>", "user");
				}));
			}));
		},
		compositionstart: function(e, t) {
			this.useNextTextInput = !0, K.signal(this.cm, "inputEvent", e);
		},
		compositionupdate: function(e, t) {
			K.signal(this.cm, "inputEvent", e);
		},
		compositionend: function(e, t) {
			K.signal(this.cm, "inputEvent", e);
		},
		keypress: function(e, t) {
			K.signal(this.cm, "inputEvent", e), this.lastKeydown == "Dead" && this.handleKey(e, t);
		},
		keydown: function(e, t) {
			K.signal(this.cm, "inputEvent", e), this.lastKeydown = e.key, this.lastKeydown == "Unidentified" || this.lastKeydown == "Process" || this.lastKeydown == "Dead" ? this.useNextTextInput = !0 : (this.useNextTextInput = !1, this.handleKey(e, t));
		}
	},
	provide: () => [D.inputHandler.of((e, t, n, r) => {
		var i = ha(e);
		if (!i) return !1;
		var a = i.state?.vim, o = i.state.vimPlugin;
		if (a && !a.insertMode && !i.curOp?.isVimOp) {
			if (r === "\0\0") return !0;
			if (K.signal(i, "inputEvent", {
				type: "text",
				text: r,
				from: t,
				to: n
			}), r.length == 1 && o.useNextTextInput) {
				if (a.expectLiteralNext && e.composing) return o.compositionText = r, !1;
				if (o.compositionText) {
					var s = o.compositionText;
					o.compositionText = "";
					var c = e.state.selection.main.head;
					if (s === e.state.sliceDoc(c - s.length, c)) {
						var l = i.getCursor();
						i.replaceRange("", i.posFromIndex(c - s.length), l);
					}
				}
				return o.handleKey({
					key: r,
					preventDefault: () => {},
					stopPropagation: () => {}
				}), ca(e), !0;
			}
		}
		return !1;
	})],
	decorations: (e) => e.decorations
});
function ca(e) {
	var t = e.scrollDOM.parentElement;
	if (t) {
		if (aa) e.contentDOM.textContent = "\0\0", e.contentDOM.dispatchEvent(new CustomEvent("compositionend"));
		else {
			var n = e.scrollDOM.nextSibling, r = window.getSelection(), i = r && {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			};
			e.scrollDOM.remove(), t.insertBefore(e.scrollDOM, n);
			try {
				i && r && (r.setPosition(i.anchorNode, i.anchorOffset), i.focusNode && r.extend(i.focusNode, i.focusOffset));
			} catch (e) {
				console.error(e);
			}
			e.focus(), e.contentDOM.dispatchEvent(new CustomEvent("compositionend"));
		}
	}
}
var la = /*@__PURE__*/ N.mark({ class: "cm-searchMatch" }), ua = /*@__PURE__*/ g.define(), da = /*@__PURE__*/ y.define({
	create: () => !1,
	update(e, t) {
		for (let n of t.effects) n.is(ua) && (e = n.value);
		return e;
	},
	provide: (e) => fe.from(e, (e) => e ? fa : null)
});
function fa(e) {
	let t = document.createElement("div");
	t.className = "cm-vim-panel";
	let n = e.cm;
	return n.state.dialog && t.appendChild(n.state.dialog), {
		top: !1,
		dom: t
	};
}
function pa(e) {
	let t = document.createElement("div");
	t.className = "cm-vim-panel";
	let n = e.cm;
	return n.state.statusbar = t, n.state.vimPlugin.updateStatus(), { dom: t };
}
function ma(e = {}) {
	return [
		oa,
		sa,
		na,
		e.status ? fe.of(pa) : da
	];
}
function ha(e) {
	return e.cm || null;
}
// node_modules/@lezer/markdown/dist/index.js
var ga = class e {
	static create(t, n, r, i, a) {
		let o = i + (i << 8) + t + (n << 4) | 0;
		return new e(t, n, r, o, a, [], []);
	}
	constructor(e, t, n, r, i, a, o) {
		this.type = e, this.value = t, this.from = n, this.hash = r, this.end = i, this.children = a, this.positions = o, this.blank = !1, this.hashProp = [[A.contextHash, r]];
	}
	addChild(e, t) {
		e.prop(A.contextHash) != this.hash && (e = new _(e.type, e.children, e.positions, e.length, this.hashProp)), this.children.push(e), this.positions.push(t);
	}
	toTree(e, t = this.end) {
		let n = this.children.length - 1;
		return n >= 0 && (t = Math.max(t, this.positions[n] + this.children[n].length + this.from)), new _(e.types[this.type], this.children, this.positions, t - this.from).balance({ makeTree: (e, t, n) => new _(d.none, e, t, n, this.hashProp) });
	}
}, J;
(function(e) {
	e[e.Document = 1] = "Document", e[e.CodeBlock = 2] = "CodeBlock", e[e.FencedCode = 3] = "FencedCode", e[e.Blockquote = 4] = "Blockquote", e[e.HorizontalRule = 5] = "HorizontalRule", e[e.BulletList = 6] = "BulletList", e[e.OrderedList = 7] = "OrderedList", e[e.ListItem = 8] = "ListItem", e[e.ATXHeading1 = 9] = "ATXHeading1", e[e.ATXHeading2 = 10] = "ATXHeading2", e[e.ATXHeading3 = 11] = "ATXHeading3", e[e.ATXHeading4 = 12] = "ATXHeading4", e[e.ATXHeading5 = 13] = "ATXHeading5", e[e.ATXHeading6 = 14] = "ATXHeading6", e[e.SetextHeading1 = 15] = "SetextHeading1", e[e.SetextHeading2 = 16] = "SetextHeading2", e[e.HTMLBlock = 17] = "HTMLBlock", e[e.LinkReference = 18] = "LinkReference", e[e.Paragraph = 19] = "Paragraph", e[e.CommentBlock = 20] = "CommentBlock", e[e.ProcessingInstructionBlock = 21] = "ProcessingInstructionBlock", e[e.Escape = 22] = "Escape", e[e.Entity = 23] = "Entity", e[e.HardBreak = 24] = "HardBreak", e[e.Emphasis = 25] = "Emphasis", e[e.StrongEmphasis = 26] = "StrongEmphasis", e[e.Link = 27] = "Link", e[e.Image = 28] = "Image", e[e.InlineCode = 29] = "InlineCode", e[e.HTMLTag = 30] = "HTMLTag", e[e.Comment = 31] = "Comment", e[e.ProcessingInstruction = 32] = "ProcessingInstruction", e[e.Autolink = 33] = "Autolink", e[e.HeaderMark = 34] = "HeaderMark", e[e.QuoteMark = 35] = "QuoteMark", e[e.ListMark = 36] = "ListMark", e[e.LinkMark = 37] = "LinkMark", e[e.EmphasisMark = 38] = "EmphasisMark", e[e.CodeMark = 39] = "CodeMark", e[e.CodeText = 40] = "CodeText", e[e.CodeInfo = 41] = "CodeInfo", e[e.LinkTitle = 42] = "LinkTitle", e[e.LinkLabel = 43] = "LinkLabel", e[e.URL = 44] = "URL";
})(J ||= {});
var _a = class {
	constructor(e, t) {
		this.start = e, this.content = t, this.marks = [], this.parsers = [];
	}
}, va = class {
	constructor() {
		this.text = "", this.baseIndent = 0, this.basePos = 0, this.depth = 0, this.markers = [], this.pos = 0, this.indent = 0, this.next = -1;
	}
	forward() {
		this.basePos > this.pos && this.forwardInner();
	}
	forwardInner() {
		let e = this.skipSpace(this.basePos);
		this.indent = this.countIndent(e, this.pos, this.indent), this.pos = e, this.next = e == this.text.length ? -1 : this.text.charCodeAt(e);
	}
	skipSpace(e) {
		return Sa(this.text, e);
	}
	reset(e) {
		for (this.text = e, this.baseIndent = this.basePos = this.pos = this.indent = 0, this.forwardInner(), this.depth = 1; this.markers.length;) this.markers.pop();
	}
	moveBase(e) {
		this.basePos = e, this.baseIndent = this.countIndent(e, this.pos, this.indent);
	}
	moveBaseColumn(e) {
		this.baseIndent = e, this.basePos = this.findColumn(e);
	}
	addMarker(e) {
		this.markers.push(e);
	}
	countIndent(e, t = 0, n = 0) {
		for (let r = t; r < e; r++) n += this.text.charCodeAt(r) == 9 ? 4 - n % 4 : 1;
		return n;
	}
	findColumn(e) {
		let t = 0;
		for (let n = 0; t < this.text.length && n < e; t++) n += this.text.charCodeAt(t) == 9 ? 4 - n % 4 : 1;
		return t;
	}
	scrub() {
		if (!this.baseIndent) return this.text;
		let e = "";
		for (let t = 0; t < this.basePos; t++) e += " ";
		return e + this.text.slice(this.basePos);
	}
};
function ya(e, t, n) {
	if (n.pos == n.text.length || e != t.block && n.indent >= t.stack[n.depth + 1].value + n.baseIndent) return !0;
	if (n.indent >= n.baseIndent + 4) return !1;
	let r = (e.type == J.OrderedList ? ka : Oa)(n, t, !1);
	return r > 0 && (e.type != J.BulletList || Ea(n, t, !1) < 0) && n.text.charCodeAt(n.pos + r - 1) == e.value;
}
var ba = {
	[J.Blockquote](e, t, n) {
		return n.next == 62 && (n.markers.push(Y(J.QuoteMark, t.lineStart + n.pos, t.lineStart + n.pos + 1)), n.moveBase(n.pos + (xa(n.text.charCodeAt(n.pos + 1)) ? 2 : 1)), e.end = t.lineStart + n.text.length, !0);
	},
	[J.ListItem](e, t, n) {
		if (n.next < 0) {
			if (e.blank) return !1;
		} else {
			if (n.indent < n.baseIndent + e.value) return !1;
			e.blank = !1;
		}
		return n.moveBaseColumn(n.baseIndent + e.value), !0;
	},
	[J.OrderedList]: ya,
	[J.BulletList]: ya,
	[J.Document]() {
		return !0;
	}
};
function xa(e) {
	return e == 32 || e == 9 || e == 10 || e == 13;
}
function Sa(e, t = 0) {
	for (; t < e.length && xa(e.charCodeAt(t));) t++;
	return t;
}
function Ca(e, t, n) {
	for (; t > n && xa(e.charCodeAt(t - 1));) t--;
	return t;
}
function wa(e) {
	if (e.next != 96 && e.next != 126) return -1;
	let t = e.pos + 1;
	for (; t < e.text.length && e.text.charCodeAt(t) == e.next;) t++;
	if (t < e.pos + 3) return -1;
	if (e.next == 96) {
		for (let n = t; n < e.text.length; n++) if (e.text.charCodeAt(n) == 96) return -1;
	}
	return t;
}
function Ta(e) {
	return e.next == 62 ? e.text.charCodeAt(e.pos + 1) == 32 ? 2 : 1 : -1;
}
function Ea(e, t, n) {
	if (e.next != 42 && e.next != 45 && e.next != 95) return -1;
	let r = 1;
	for (let t = e.pos + 1; t < e.text.length; t++) {
		let n = e.text.charCodeAt(t);
		if (n == e.next) r++;
		else if (!xa(n)) return -1;
	}
	return n && e.next == 45 && ja(e) > -1 && e.depth == t.stack.length && t.parser.leafBlockParsers.indexOf(Ua.SetextHeading) > -1 || r < 3 ? -1 : 1;
}
function Da(e, t) {
	for (let n = e.stack.length - 1; n >= 0; n--) if (e.stack[n].type == t) return !0;
	return !1;
}
function Oa(e, t, n) {
	return (e.next == 45 || e.next == 43 || e.next == 42) && (e.pos == e.text.length - 1 || xa(e.text.charCodeAt(e.pos + 1))) && (!n || Da(t, J.BulletList) || e.skipSpace(e.pos + 2) < e.text.length) ? 1 : -1;
}
function ka(e, t, n) {
	let r = e.pos, i = e.next;
	for (; i >= 48 && i <= 57;) {
		if (r++, r == e.text.length) return -1;
		i = e.text.charCodeAt(r);
	}
	return r == e.pos || r > e.pos + 9 || i != 46 && i != 41 || r < e.text.length - 1 && !xa(e.text.charCodeAt(r + 1)) || n && !Da(t, J.OrderedList) && (e.skipSpace(r + 1) == e.text.length || r > e.pos + 1 || e.next != 49) ? -1 : r + 1 - e.pos;
}
function Aa(e) {
	if (e.next != 35) return -1;
	let t = e.pos + 1;
	for (; t < e.text.length && e.text.charCodeAt(t) == 35;) t++;
	if (t < e.text.length && !xa(e.text.charCodeAt(t))) return -1;
	let n = t - e.pos;
	return n > 6 ? -1 : n;
}
function ja(e) {
	if (e.next != 45 && e.next != 61 || e.indent >= e.baseIndent + 4) return -1;
	let t = e.pos + 1;
	for (; t < e.text.length && e.text.charCodeAt(t) == e.next;) t++;
	let n = t;
	for (; t < e.text.length && xa(e.text.charCodeAt(t));) t++;
	return t == e.text.length ? n : -1;
}
var Ma = /^[ \t]*$/, Na = /-->/, Pa = /\?>/, Fa = [
	[/^<(?:script|pre|style|textarea)(?:\s|>|$)/i, /<\/(?:script|pre|style|textarea)>/i],
	[/^\s*<!--/, Na],
	[/^\s*<\?/, Pa],
	[/^\s*<![A-Z]/, />/],
	[/^\s*<!\[CDATA\[/, /\]\]>/],
	[/^\s*<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|section|source|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:\s|\/?>|$)/i, Ma],
	[/^\s*(?:<\/[a-z][\w-]*\s*>|<[a-z][\w-]*(\s+[a-z:_][\w-.]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*>)\s*$/i, Ma]
];
function Ia(e, t, n) {
	if (e.next != 60) return -1;
	let r = e.text.slice(e.pos);
	for (let e = 0, t = Fa.length - +!!n; e < t; e++) if (Fa[e][0].test(r)) return e;
	return -1;
}
function La(e, t) {
	let n = e.countIndent(t, e.pos, e.indent), r = e.skipSpace(t), i = e.countIndent(r, t, n);
	return i >= n + 5 || r == e.text.length ? n + 1 : i;
}
function Ra(e, t, n) {
	let r = e.length - 1;
	r >= 0 && e[r].to == t && e[r].type == J.CodeText ? e[r].to = n : e.push(Y(J.CodeText, t, n));
}
var za = {
	LinkReference: void 0,
	IndentedCode(e, t) {
		let n = t.baseIndent + 4;
		if (t.indent < n) return !1;
		let r = t.findColumn(n), i = e.lineStart + r, a = e.lineStart + t.text.length, o = [], s = [];
		for (Ra(o, i, a); e.nextLine() && t.depth >= e.stack.length;) if (t.pos == t.text.length) {
			Ra(s, e.lineStart - 1, e.lineStart);
			for (let e of t.markers) s.push(e);
		} else if (t.indent < n) break;
		else {
			if (s.length) {
				for (let e of s) e.type == J.CodeText ? Ra(o, e.from, e.to) : o.push(e);
				s = [];
			}
			Ra(o, e.lineStart - 1, e.lineStart);
			for (let e of t.markers) o.push(e);
			a = e.lineStart + t.text.length;
			let n = e.lineStart + t.findColumn(t.baseIndent + 4);
			n < a && Ra(o, n, a);
		}
		return s.length && (s = s.filter((e) => e.type != J.CodeText), s.length && (t.markers = s.concat(t.markers))), e.addNode(e.buffer.writeElements(o, -i).finish(J.CodeBlock, a - i), i), !0;
	},
	FencedCode(e, t) {
		let n = wa(t);
		if (n < 0) return !1;
		let r = e.lineStart + t.pos, i = t.next, a = n - t.pos, o = t.skipSpace(n), s = Ca(t.text, t.text.length, o), c = [Y(J.CodeMark, r, r + a)];
		o < s && c.push(Y(J.CodeInfo, e.lineStart + o, e.lineStart + s));
		for (let n = !0, r = !0, o = !1; e.nextLine() && t.depth >= e.stack.length; n = !1) {
			let s = t.pos;
			if (t.indent - t.baseIndent < 4) for (; s < t.text.length && t.text.charCodeAt(s) == i;) s++;
			if (s - t.pos >= a && t.skipSpace(s) == t.text.length) {
				for (let e of t.markers) c.push(e);
				r && o && Ra(c, e.lineStart - 1, e.lineStart), c.push(Y(J.CodeMark, e.lineStart + t.pos, e.lineStart + s)), e.nextLine();
				break;
			}
			{
				o = !0, n || (Ra(c, e.lineStart - 1, e.lineStart), r = !1);
				for (let e of t.markers) c.push(e);
				let i = e.lineStart + t.basePos, a = e.lineStart + t.text.length;
				i < a && (Ra(c, i, a), r = !1);
			}
		}
		return e.addNode(e.buffer.writeElements(c, -r).finish(J.FencedCode, e.prevLineEnd() - r), r), !0;
	},
	Blockquote(e, t) {
		let n = Ta(t);
		return n < 0 ? !1 : (e.startContext(J.Blockquote, t.pos), e.addNode(J.QuoteMark, e.lineStart + t.pos, e.lineStart + t.pos + 1), t.moveBase(t.pos + n), null);
	},
	HorizontalRule(e, t) {
		if (Ea(t, e, !1) < 0) return !1;
		let n = e.lineStart + t.pos;
		return e.nextLine(), e.addNode(J.HorizontalRule, n), !0;
	},
	BulletList(e, t) {
		let n = Oa(t, e, !1);
		if (n < 0) return !1;
		e.block.type != J.BulletList && e.startContext(J.BulletList, t.basePos, t.next);
		let r = La(t, t.pos + 1);
		return e.startContext(J.ListItem, t.basePos, r - t.baseIndent), e.addNode(J.ListMark, e.lineStart + t.pos, e.lineStart + t.pos + n), t.moveBaseColumn(r), e.block.blank = t.basePos == t.text.length, null;
	},
	OrderedList(e, t) {
		let n = ka(t, e, !1);
		if (n < 0) return !1;
		e.block.type != J.OrderedList && e.startContext(J.OrderedList, t.basePos, t.text.charCodeAt(t.pos + n - 1));
		let r = La(t, t.pos + n);
		return e.startContext(J.ListItem, t.basePos, r - t.baseIndent), e.addNode(J.ListMark, e.lineStart + t.pos, e.lineStart + t.pos + n), t.moveBaseColumn(r), e.block.blank = t.basePos == t.text.length, null;
	},
	ATXHeading(e, t) {
		let n = Aa(t);
		if (n < 0) return !1;
		let r = t.pos, i = e.lineStart + r, a = Ca(t.text, t.text.length, r), o = a;
		for (; o > r && t.text.charCodeAt(o - 1) == t.next;) o--;
		o != a && o != r && xa(t.text.charCodeAt(o - 1)) || (o = t.text.length);
		let s = e.buffer.write(J.HeaderMark, 0, n).writeElements(e.parser.parseInline(t.text.slice(r + n + 1, o), i + n + 1), -i);
		o < t.text.length && s.write(J.HeaderMark, o - r, a - r);
		let c = s.finish(J.ATXHeading1 - 1 + n, t.text.length - r);
		return e.nextLine(), e.addNode(c, i), !0;
	},
	HTMLBlock(e, t) {
		let n = Ia(t, e, !1);
		if (n < 0) return !1;
		let r = e.lineStart + t.pos, i = Fa[n][1], a = [], o = i != Ma;
		for (; !i.test(t.text) && e.nextLine();) {
			if (t.depth < e.stack.length) {
				o = !1;
				break;
			}
			for (let e of t.markers) a.push(e);
		}
		o && e.nextLine();
		let s = i == Na ? J.CommentBlock : i == Pa ? J.ProcessingInstructionBlock : J.HTMLBlock, c = e.prevLineEnd();
		return e.addNode(e.buffer.writeElements(a, -r).finish(s, c - r), r), !0;
	},
	SetextHeading: void 0
}, Ba = class {
	constructor(e) {
		this.stage = 0, this.elts = [], this.pos = 0, this.start = e.start, this.advance(e.content);
	}
	nextLine(e, t, n) {
		if (this.stage == -1) return !1;
		let r = n.content + "\n" + t.scrub(), i = this.advance(r);
		return i > -1 && i < r.length && this.complete(e, n, i);
	}
	finish(e, t) {
		return (this.stage == 2 || this.stage == 3) && Sa(t.content, this.pos) == t.content.length && this.complete(e, t, t.content.length);
	}
	complete(e, t, n) {
		return e.addLeafElement(t, Y(J.LinkReference, this.start, this.start + n, this.elts)), !0;
	}
	nextStage(e) {
		return e ? (this.pos = e.to - this.start, this.elts.push(e), this.stage++, !0) : (e === !1 && (this.stage = -1), !1);
	}
	advance(e) {
		for (;;) if (this.stage == -1) return -1;
		else if (this.stage == 0) {
			if (!this.nextStage(ho(e, this.pos, this.start, !0))) return -1;
			if (e.charCodeAt(this.pos) != 58) return this.stage = -1;
			this.elts.push(Y(J.LinkMark, this.pos + this.start, this.pos + this.start + 1)), this.pos++;
		} else if (this.stage == 1) {
			if (!this.nextStage(po(e, Sa(e, this.pos), this.start))) return -1;
		} else if (this.stage == 2) {
			let t = Sa(e, this.pos), n = 0;
			if (t > this.pos) {
				let r = mo(e, t, this.start);
				if (r) {
					let t = Va(e, r.to - this.start);
					t > 0 && (this.nextStage(r), n = t);
				}
			}
			return n ||= Va(e, this.pos), n > 0 && n < e.length ? n : -1;
		} else return Va(e, this.pos);
	}
};
function Va(e, t) {
	for (; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n == 10) break;
		if (!xa(n)) return -1;
	}
	return t;
}
var Ha = class {
	nextLine(e, t, n) {
		let r = t.depth < e.stack.length ? -1 : ja(t), i = t.next;
		if (r < 0) return !1;
		let a = Y(J.HeaderMark, e.lineStart + t.pos, e.lineStart + r);
		for (let e of t.markers) n.marks.push(e);
		return e.nextLine(), e.addLeafElement(n, Y(i == 61 ? J.SetextHeading1 : J.SetextHeading2, n.start, e.prevLineEnd(), [...e.parser.parseInline(n.content, n.start), a])), !0;
	}
	finish() {
		return !1;
	}
}, Ua = {
	LinkReference(e, t) {
		return t.content.charCodeAt(0) == 91 ? new Ba(t) : null;
	},
	SetextHeading() {
		return new Ha();
	}
}, Wa = [
	(e, t) => Aa(t) >= 0,
	(e, t) => wa(t) >= 0,
	(e, t) => Ta(t) >= 0,
	(e, t) => Oa(t, e, !0) >= 0,
	(e, t) => ka(t, e, !0) >= 0,
	(e, t) => Ea(t, e, !0) >= 0,
	(e, t) => Ia(t, e, !0) >= 0
], Ga = {
	text: "",
	end: 0
}, Ka = class {
	constructor(e, t, n, r) {
		this.parser = e, this.input = t, this.ranges = r, this.line = new va(), this.atEnd = !1, this.reusePlaceholders = /* @__PURE__ */ new Map(), this.stoppedAt = null, this.rangeI = 0, this.to = r[r.length - 1].to, this.lineStart = this.absoluteLineStart = this.absoluteLineEnd = r[0].from, this.block = ga.create(J.Document, 0, this.lineStart, 0, 0), this.stack = [this.block], this.fragments = n.length ? new bo(n, t) : null, this.readLine();
	}
	get parsedPos() {
		return this.absoluteLineStart;
	}
	advance() {
		if (this.stoppedAt != null && this.absoluteLineStart > this.stoppedAt) return this.finish();
		let { line: e } = this;
		for (;;) {
			for (let t = 0;;) {
				let n = e.depth < this.stack.length ? this.stack[this.stack.length - 1] : null;
				for (; t < e.markers.length && (!n || e.markers[t].from < n.end);) {
					let n = e.markers[t++];
					this.addNode(n.type, n.from, n.to);
				}
				if (!n) break;
				this.finishContext();
			}
			if (e.pos < e.text.length) break;
			if (!this.nextLine()) return this.finish();
		}
		if (this.fragments && this.reuseFragment(e.basePos)) return null;
		e: for (;;) {
			for (let t of this.parser.blockParsers) if (t) {
				let n = t(this, e);
				if (n != 0) {
					if (n == 1) return null;
					e.forward();
					continue e;
				}
			}
			break;
		}
		if (e.pos == e.text.length) return this.nextLine() ? null : this.finish();
		let t = new _a(this.lineStart + e.pos, e.text.slice(e.pos));
		for (let e of this.parser.leafBlockParsers) if (e) {
			let n = e(this, t);
			n && t.parsers.push(n);
		}
		e: for (; this.nextLine() && e.pos != e.text.length;) {
			if (e.indent < e.baseIndent + 4) {
				for (let n of this.parser.endLeafBlock) if (n(this, e, t)) break e;
			}
			for (let n of t.parsers) if (n.nextLine(this, e, t)) return null;
			t.content += "\n" + e.scrub();
			for (let n of e.markers) t.marks.push(n);
		}
		return this.finishLeaf(t), null;
	}
	stopAt(e) {
		if (this.stoppedAt != null && this.stoppedAt < e) throw RangeError("Can't move stoppedAt forward");
		this.stoppedAt = e;
	}
	reuseFragment(e) {
		if (!this.fragments.moveTo(this.absoluteLineStart + e, this.absoluteLineStart) || !this.fragments.matches(this.block.hash)) return !1;
		let t = this.fragments.takeNodes(this);
		return t ? (this.absoluteLineStart += t, this.lineStart = So(this.absoluteLineStart, this.ranges), this.moveRangeI(), this.absoluteLineStart < this.to ? (this.lineStart++, this.absoluteLineStart++, this.readLine()) : (this.atEnd = !0, this.readLine()), !0) : !1;
	}
	get depth() {
		return this.stack.length;
	}
	parentType(e = this.depth - 1) {
		return this.parser.nodeSet.types[this.stack[e].type];
	}
	nextLine() {
		return this.lineStart += this.line.text.length, this.absoluteLineEnd >= this.to ? (this.absoluteLineStart = this.absoluteLineEnd, this.atEnd = !0, this.readLine(), !1) : (this.lineStart++, this.absoluteLineStart = this.absoluteLineEnd + 1, this.moveRangeI(), this.readLine(), !0);
	}
	peekLine() {
		return this.scanLine(this.absoluteLineEnd + 1).text;
	}
	moveRangeI() {
		for (; this.rangeI < this.ranges.length - 1 && this.absoluteLineStart >= this.ranges[this.rangeI].to;) this.rangeI++, this.absoluteLineStart = Math.max(this.absoluteLineStart, this.ranges[this.rangeI].from);
	}
	scanLine(e) {
		let t = Ga;
		if (t.end = e, e >= this.to) t.text = "";
		else if (t.text = this.lineChunkAt(e), t.end += t.text.length, this.ranges.length > 1) {
			let e = this.absoluteLineStart, n = this.rangeI;
			for (; this.ranges[n].to < t.end;) {
				n++;
				let r = this.ranges[n].from, i = this.lineChunkAt(r);
				t.end = r + i.length, t.text = t.text.slice(0, this.ranges[n - 1].to - e) + i, e = t.end - t.text.length;
			}
		}
		return t;
	}
	readLine() {
		let { line: e } = this, { text: t, end: n } = this.scanLine(this.absoluteLineStart);
		for (this.absoluteLineEnd = n, e.reset(t); e.depth < this.stack.length; e.depth++) {
			let t = this.stack[e.depth], n = this.parser.skipContextMarkup[t.type];
			if (!n) throw Error("Unhandled block context " + J[t.type]);
			let r = this.line.markers.length;
			if (!n(t, this, e)) {
				this.line.markers.length > r && (t.end = this.line.markers[this.line.markers.length - 1].to), e.forward();
				break;
			}
			e.forward();
		}
	}
	lineChunkAt(e) {
		let t = this.input.chunk(e), n;
		if (this.input.lineChunks) n = t == "\n" ? "" : t;
		else {
			let e = t.indexOf("\n");
			n = e < 0 ? t : t.slice(0, e);
		}
		return e + n.length > this.to ? n.slice(0, this.to - e) : n;
	}
	prevLineEnd() {
		return this.atEnd ? this.lineStart : this.lineStart - 1;
	}
	startContext(e, t, n = 0) {
		this.block = ga.create(e, n, this.lineStart + t, this.block.hash, this.lineStart + this.line.text.length), this.stack.push(this.block);
	}
	startComposite(e, t, n = 0) {
		this.startContext(this.parser.getNodeType(e), t, n);
	}
	addNode(e, t, n) {
		typeof e == "number" && (e = new _(this.parser.nodeSet.types[e], $a, $a, (n ?? this.prevLineEnd()) - t)), this.block.addChild(e, t - this.block.from);
	}
	addElement(e) {
		this.block.addChild(e.toTree(this.parser.nodeSet), e.from - this.block.from);
	}
	addLeafElement(e, t) {
		this.addNode(this.buffer.writeElements(_o(t.children, e.marks), -t.from).finish(t.type, t.to - t.from), t.from);
	}
	finishContext() {
		let e = this.stack.pop(), t = this.stack[this.stack.length - 1];
		t.addChild(e.toTree(this.parser.nodeSet), e.from - t.from), this.block = t;
	}
	finish() {
		for (; this.stack.length > 1;) this.finishContext();
		return this.addGaps(this.block.toTree(this.parser.nodeSet, this.lineStart));
	}
	addGaps(e) {
		return this.ranges.length > 1 ? qa(this.ranges, 0, e.topNode, this.ranges[0].from, this.reusePlaceholders) : e;
	}
	finishLeaf(e) {
		for (let t of e.parsers) if (t.finish(this, e)) return;
		let t = _o(this.parser.parseInline(e.content, e.start), e.marks);
		this.addNode(this.buffer.writeElements(t, -e.start).finish(J.Paragraph, e.content.length), e.start);
	}
	elt(e, t, n, r) {
		return typeof e == "string" ? Y(this.parser.getNodeType(e), t, n, r) : new no(e, t);
	}
	get buffer() {
		return new eo(this.parser.nodeSet);
	}
};
function qa(e, t, n, r, i) {
	let a = e[t].to, o = [], s = [], c = n.from + r;
	function l(n, i) {
		for (; i ? n >= a : n > a;) {
			let i = e[t + 1].from - a;
			r += i, n += i, t++, a = e[t].to;
		}
	}
	for (let u = n.firstChild; u; u = u.nextSibling) {
		l(u.from + r, !0);
		let n = u.from + r, d, f = i.get(u.tree);
		f ? d = f : u.to + r > a ? (d = qa(e, t, u, r, i), l(u.to + r, !1)) : d = u.toTree(), o.push(d), s.push(n - c);
	}
	return l(n.to + r, !1), new _(n.type, o, s, n.to + r - c, n.tree ? n.tree.propValues : void 0);
}
var Ja = class e extends Ae {
	constructor(e, t, n, r, i, a, o, s, c) {
		super(), this.nodeSet = e, this.blockParsers = t, this.leafBlockParsers = n, this.blockNames = r, this.endLeafBlock = i, this.skipContextMarkup = a, this.inlineParsers = o, this.inlineNames = s, this.wrappers = c, this.nodeTypes = Object.create(null);
		for (let t of e.types) this.nodeTypes[t.name] = t.id;
	}
	createParse(e, t, n) {
		let r = new Ka(this, e, t, n);
		for (let i of this.wrappers) r = i(r, e, t, n);
		return r;
	}
	configure(t) {
		let n = Xa(t);
		if (!n) return this;
		let { nodeSet: r, skipContextMarkup: a } = this, o = this.blockParsers.slice(), s = this.leafBlockParsers.slice(), c = this.blockNames.slice(), l = this.inlineParsers.slice(), u = this.inlineNames.slice(), f = this.endLeafBlock.slice(), p = this.wrappers;
		if (Ya(n.defineNodes)) {
			a = Object.assign({}, a);
			let e = r.types.slice(), t;
			for (let r of n.defineNodes) {
				let { name: n, block: i, composite: o, style: s } = typeof r == "string" ? { name: r } : r;
				if (e.some((e) => e.name == n)) continue;
				o && (a[e.length] = (e, t, n) => o(t, n, e.value));
				let c = e.length, l = o ? ["Block", "BlockContext"] : i ? c >= J.ATXHeading1 && c <= J.SetextHeading2 ? [
					"Block",
					"LeafBlock",
					"Heading"
				] : ["Block", "LeafBlock"] : void 0;
				e.push(d.define({
					id: c,
					name: n,
					props: l && [[A.group, l]]
				})), s && (t ||= {}, Array.isArray(s) || s instanceof Re ? t[n] = s : Object.assign(t, s));
			}
			r = new M(e), t && (r = r.extend(i(t)));
		}
		if (Ya(n.props) && (r = r.extend(...n.props)), Ya(n.remove)) for (let e of n.remove) {
			let t = this.blockNames.indexOf(e), n = this.inlineNames.indexOf(e);
			t > -1 && (o[t] = s[t] = void 0), n > -1 && (l[n] = void 0);
		}
		if (Ya(n.parseBlock)) for (let e of n.parseBlock) {
			let t = c.indexOf(e.name);
			if (t > -1) o[t] = e.parse, s[t] = e.leaf;
			else {
				let t = e.before ? Za(c, e.before) : e.after ? Za(c, e.after) + 1 : c.length - 1;
				o.splice(t, 0, e.parse), s.splice(t, 0, e.leaf), c.splice(t, 0, e.name);
			}
			e.endLeaf && f.push(e.endLeaf);
		}
		if (Ya(n.parseInline)) for (let e of n.parseInline) {
			let t = u.indexOf(e.name);
			if (t > -1) l[t] = e.parse;
			else {
				let t = e.before ? Za(u, e.before) : e.after ? Za(u, e.after) + 1 : u.length - 1;
				l.splice(t, 0, e.parse), u.splice(t, 0, e.name);
			}
		}
		return n.wrap && (p = p.concat(n.wrap)), new e(r, o, s, c, f, a, l, u, p);
	}
	getNodeType(e) {
		let t = this.nodeTypes[e];
		if (t == null) throw RangeError(`Unknown node type '${e}'`);
		return t;
	}
	parseInline(e, t) {
		let n = new go(this, e, t);
		e: for (let e = t; e < n.end;) {
			let t = n.char(e);
			for (let r of this.inlineParsers) if (r) {
				let i = r(n, t, e);
				if (i >= 0) {
					e = i;
					continue e;
				}
			}
			e++;
		}
		return n.resolveMarkers(0);
	}
};
function Ya(e) {
	return e != null && e.length > 0;
}
function Xa(e) {
	if (!Array.isArray(e)) return e;
	if (e.length == 0) return null;
	let t = Xa(e[0]);
	if (e.length == 1) return t;
	let n = Xa(e.slice(1));
	if (!n || !t) return t || n;
	let r = (e, t) => (e || $a).concat(t || $a), i = t.wrap, a = n.wrap;
	return {
		props: r(t.props, n.props),
		defineNodes: r(t.defineNodes, n.defineNodes),
		parseBlock: r(t.parseBlock, n.parseBlock),
		parseInline: r(t.parseInline, n.parseInline),
		remove: r(t.remove, n.remove),
		wrap: i ? a ? (e, t, n, r) => i(a(e, t, n, r), t, n, r) : i : a
	};
}
function Za(e, t) {
	let n = e.indexOf(t);
	if (n < 0) throw RangeError(`Position specified relative to unknown parser ${t}`);
	return n;
}
var Qa = [d.none];
for (let e = 1, t; t = J[e]; e++) Qa[e] = d.define({
	id: e,
	name: t,
	props: e >= J.Escape ? [] : [[A.group, e in ba ? ["Block", "BlockContext"] : ["Block", "LeafBlock"]]],
	top: t == "Document"
});
var $a = [], eo = class {
	constructor(e) {
		this.nodeSet = e, this.content = [], this.nodes = [];
	}
	write(e, t, n, r = 0) {
		return this.content.push(e, t, n, 4 + r * 4), this;
	}
	writeElements(e, t = 0) {
		for (let n of e) n.writeTo(this, t);
		return this;
	}
	finish(e, t) {
		return _.build({
			buffer: this.content,
			nodeSet: this.nodeSet,
			reused: this.nodes,
			topID: e,
			length: t
		});
	}
}, to = class {
	constructor(e, t, n, r = $a) {
		this.type = e, this.from = t, this.to = n, this.children = r;
	}
	writeTo(e, t) {
		let n = e.content.length;
		e.writeElements(this.children, t), e.content.push(this.type, this.from + t, this.to + t, e.content.length + 4 - n);
	}
	toTree(e) {
		return new eo(e).writeElements(this.children, -this.from).finish(this.type, this.to - this.from);
	}
}, no = class {
	constructor(e, t) {
		this.tree = e, this.from = t;
	}
	get to() {
		return this.from + this.tree.length;
	}
	get type() {
		return this.tree.type.id;
	}
	get children() {
		return $a;
	}
	writeTo(e, t) {
		e.nodes.push(this.tree), e.content.push(e.nodes.length - 1, this.from + t, this.to + t, -1);
	}
	toTree() {
		return this.tree;
	}
};
function Y(e, t, n, r) {
	return new to(e, t, n, r);
}
var ro = {
	resolve: "Emphasis",
	mark: "EmphasisMark"
}, io = {
	resolve: "Emphasis",
	mark: "EmphasisMark"
}, ao = {}, oo = {}, so = class {
	constructor(e, t, n, r, i = n - t) {
		this.type = e, this.from = t, this.to = n, this.side = r, this.size = i;
	}
}, co = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~", lo = /[!"#$%&'()*+,\-.\/:;<=>?@\[\\\]^_`{|}~\xA1\u2010-\u2027]/;
try {
	lo = /* @__PURE__ */ RegExp("[\\p{S}|\\p{P}]", "u");
} catch {}
var uo = {
	Escape(e, t, n) {
		if (t != 92 || n == e.end - 1) return -1;
		let r = e.char(n + 1);
		for (let t = 0; t < 32; t++) if (co.charCodeAt(t) == r) return e.append(Y(J.Escape, n, n + 2));
		return -1;
	},
	Entity(e, t, n) {
		if (t != 38) return -1;
		let r = /^(?:#\d+|#x[a-f\d]+|\w+);/i.exec(e.slice(n + 1, n + 31));
		return r ? e.append(Y(J.Entity, n, n + 1 + r[0].length)) : -1;
	},
	InlineCode(e, t, n) {
		if (t != 96 || n && e.char(n - 1) == 96) return -1;
		let r = n + 1;
		for (; r < e.end && e.char(r) == 96;) r++;
		let i = r - n, a = 0;
		for (; r < e.end; r++) if (e.char(r) == 96) {
			if (a++, a == i && e.char(r + 1) != 96) return e.append(Y(J.InlineCode, n, r + 1, [Y(J.CodeMark, n, n + i), Y(J.CodeMark, r + 1 - i, r + 1)]));
		} else a = 0;
		return -1;
	},
	HTMLTag(e, t, n) {
		if (t != 60 || n == e.end - 1) return -1;
		let r = e.slice(n + 1, e.end), i = /^(?:[a-z][-\w+.]+:[^\s>]+|[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*)>/i.exec(r);
		if (i) return e.append(Y(J.Autolink, n, n + 1 + i[0].length, [
			Y(J.LinkMark, n, n + 1),
			Y(J.URL, n + 1, n + i[0].length),
			Y(J.LinkMark, n + i[0].length, n + 1 + i[0].length)
		]));
		let a = /^!--(?:-?>|[^]*?-->)/.exec(r);
		if (a) return e.append(Y(J.Comment, n, n + 1 + a[0].length));
		let o = /^\?[^]*?\?>/.exec(r);
		if (o) return e.append(Y(J.ProcessingInstruction, n, n + 1 + o[0].length));
		let s = /^(?:![A-Z][^]*?>|!\[CDATA\[[^]*?\]\]>|\/[a-zA-Z][\w-]*\s*>|[a-zA-Z][\w-]*(\s+[a-zA-Z:_][\w-.:]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*\/?>)/.exec(r);
		return s ? e.append(Y(J.HTMLTag, n, n + 1 + s[0].length)) : -1;
	},
	Emphasis(e, t, n) {
		if (t != 95 && t != 42) return -1;
		let r = n + 1;
		for (; e.char(r) == t;) r++;
		let i = e.slice(n - 1, n), a = e.slice(r, r + 1), o = lo.test(i), s = lo.test(a), c = /\s|^$/.test(i), l = /\s|^$/.test(a), u = !l && (!s || c || o), d = !c && (!o || l || s), f = u && (t == 42 || !d || o), p = d && (t == 42 || !u || s);
		return e.append(new so(t == 95 ? ro : io, n, r, !!f | (p ? 2 : 0)));
	},
	HardBreak(e, t, n) {
		if (t == 92 && e.char(n + 1) == 10) return e.append(Y(J.HardBreak, n, n + 2));
		if (t == 32) {
			let t = n + 1;
			for (; e.char(t) == 32;) t++;
			if (e.char(t) == 10 && t >= n + 2) return e.append(Y(J.HardBreak, n, t + 1));
		}
		return -1;
	},
	Link(e, t, n) {
		return t == 91 ? e.append(new so(ao, n, n + 1, 1)) : -1;
	},
	Image(e, t, n) {
		return t == 33 && e.char(n + 1) == 91 ? e.append(new so(oo, n, n + 2, 1)) : -1;
	},
	LinkEnd(e, t, n) {
		if (t != 93) return -1;
		for (let t = e.parts.length - 1; t >= 0; t--) {
			let r = e.parts[t];
			if (r instanceof so && (r.type == ao || r.type == oo)) {
				if (!r.side || e.skipSpace(r.to) == n && !/[(\[]/.test(e.slice(n + 1, n + 2))) return e.parts[t] = null, -1;
				let i = e.takeContent(t), a = e.parts[t] = fo(e, i, r.type == ao ? J.Link : J.Image, r.from, n + 1);
				if (r.type == ao) for (let n = 0; n < t; n++) {
					let t = e.parts[n];
					t instanceof so && t.type == ao && (t.side = 0);
				}
				return a.to;
			}
		}
		return -1;
	}
};
function fo(e, t, n, r, i) {
	let { text: a } = e, o = e.char(i), s = i;
	if (t.unshift(Y(J.LinkMark, r, r + (n == J.Image ? 2 : 1))), t.push(Y(J.LinkMark, i - 1, i)), o == 40) {
		let n = e.skipSpace(i + 1), r = po(a, n - e.offset, e.offset), o;
		r && (n = e.skipSpace(r.to), n != r.to && (o = mo(a, n - e.offset, e.offset), o && (n = e.skipSpace(o.to)))), e.char(n) == 41 && (t.push(Y(J.LinkMark, i, i + 1)), s = n + 1, r && t.push(r), o && t.push(o), t.push(Y(J.LinkMark, n, s)));
	} else if (o == 91) {
		let n = ho(a, i - e.offset, e.offset, !1);
		n && (t.push(n), s = n.to);
	}
	return Y(n, r, s, t);
}
function po(e, t, n) {
	if (e.charCodeAt(t) == 60) {
		for (let r = t + 1, i = !1; r < e.length; r++) {
			let a = e.charCodeAt(r);
			if (a == 62 && !i) return Y(J.URL, t + n, r + 1 + n);
			if (a == 60 && !i || a == 10) return !1;
			i = !i && a == 92;
		}
		return null;
	}
	{
		let r = 0, i = t;
		for (let t = !1; i < e.length; i++) {
			let n = e.charCodeAt(i);
			if (xa(n)) break;
			if (t) t = !1;
			else if (n == 40) r++;
			else if (n == 41) {
				if (!r) break;
				r--;
			} else n == 92 && (t = !0);
		}
		return i > t ? Y(J.URL, t + n, i + n) : i == e.length && null;
	}
}
function mo(e, t, n) {
	let r = e.charCodeAt(t);
	if (r != 39 && r != 34 && r != 40) return !1;
	let i = r == 40 ? 41 : r;
	for (let r = t + 1, a = !1; r < e.length; r++) {
		let o = e.charCodeAt(r);
		if (a) a = !1;
		else if (o == i) return Y(J.LinkTitle, t + n, r + 1 + n);
		else o == 92 && (a = !0);
	}
	return null;
}
function ho(e, t, n, r) {
	for (let i = !1, a = t + 1, o = Math.min(e.length, a + 1e3); a < o; a++) {
		let o = e.charCodeAt(a);
		if (i) i = !1;
		else if (o == 93) return !r && Y(J.LinkLabel, t + n, a + 1 + n);
		else {
			if (r && !xa(o) && (r = !1), o == 91) return !1;
			o == 92 && (i = !0);
		}
	}
	return null;
}
var go = class {
	constructor(e, t, n) {
		this.parser = e, this.text = t, this.offset = n, this.parts = [];
	}
	char(e) {
		return e >= this.end ? -1 : this.text.charCodeAt(e - this.offset);
	}
	get end() {
		return this.offset + this.text.length;
	}
	slice(e, t) {
		return this.text.slice(e - this.offset, t - this.offset);
	}
	append(e) {
		return this.parts.push(e), e.to;
	}
	addDelimiter(e, t, n, r, i) {
		return this.append(new so(e, t, n, !!r | (i ? 2 : 0)));
	}
	get hasOpenLink() {
		for (let e = this.parts.length - 1; e >= 0; e--) {
			let t = this.parts[e];
			if (t instanceof so && (t.type == ao || t.type == oo)) return !0;
		}
		return !1;
	}
	addElement(e) {
		return this.append(e);
	}
	resolveMarkers(e) {
		for (let t = e; t < this.parts.length; t++) {
			let n = this.parts[t];
			if (!(n instanceof so && n.type.resolve && n.side & 2)) continue;
			let r = n.type == ro || n.type == io, i = n.to - n.from, a, o = t - 1;
			for (; o >= e; o--) {
				let e = this.parts[o];
				if (e instanceof so && e.side & 1 && e.type == n.type && !(r && (n.side & 1 || e.side & 2) && (e.size + n.size) % 3 == 0 && (e.size % 3 || n.size % 3))) {
					a = e;
					break;
				}
			}
			if (!a) continue;
			let s = n.type.resolve, c = [], l = a.from, u = n.to;
			if (r) {
				let e = Math.min(2, a.to - a.from, i);
				l = a.to - e, u = n.from + e, s = e == 1 ? "Emphasis" : "StrongEmphasis";
			}
			a.type.mark && c.push(this.elt(a.type.mark, l, a.to));
			for (let e = o + 1; e < t; e++) this.parts[e] instanceof to && c.push(this.parts[e]), this.parts[e] = null;
			n.type.mark && c.push(this.elt(n.type.mark, n.from, u));
			let d = this.elt(s, l, u, c);
			this.parts[o] = r && a.from != l ? new so(a.type, a.from, l, a.side, a.size) : null, (this.parts[t] = r && n.to != u ? new so(n.type, u, n.to, n.side, n.size) : null) ? this.parts.splice(t, 0, d) : this.parts[t] = d;
		}
		let t = [];
		for (let n = e; n < this.parts.length; n++) {
			let e = this.parts[n];
			e instanceof to && t.push(e);
		}
		return t;
	}
	findOpeningDelimiter(e) {
		for (let t = this.parts.length - 1; t >= 0; t--) {
			let n = this.parts[t];
			if (n instanceof so && n.type == e && n.side & 1) return t;
		}
		return null;
	}
	takeContent(e) {
		let t = this.resolveMarkers(e);
		return this.parts.length = e, t;
	}
	getDelimiterAt(e) {
		let t = this.parts[e];
		return t instanceof so ? t : null;
	}
	skipSpace(e) {
		return Sa(this.text, e - this.offset) + this.offset;
	}
	elt(e, t, n, r) {
		return typeof e == "string" ? Y(this.parser.getNodeType(e), t, n, r) : new no(e, t);
	}
};
go.linkStart = ao, go.imageStart = oo, go.emphasisAsterisk = io, go.emphasisUnderscore = ro;
function _o(e, t) {
	if (!t.length) return e;
	if (!e.length) return t;
	let n = e.slice(), r = 0;
	for (let e of t) {
		for (; r < n.length && n[r].to < e.to;) r++;
		if (r < n.length && n[r].from < e.from) {
			let t = n[r];
			t instanceof to && (n[r] = new to(t.type, t.from, t.to, _o(t.children, [e])));
		} else n.splice(r++, 0, e);
	}
	return n;
}
function vo(e, t, n) {
	for (let r = t, i = !1; r > e;) {
		let t = Math.max(e, r - 256), a = n.read(t, r);
		for (let e = a.length - 1; e >= 0; e--) {
			let n = a.charCodeAt(e);
			if (n == 10) {
				if (i) return t + e;
				i = !0;
			} else !xa(n) && n != 62 && (i = !1);
		}
		r = t;
	}
	return e;
}
var yo = [
	J.CodeBlock,
	J.ListItem,
	J.OrderedList,
	J.BulletList
], bo = class {
	constructor(e, t) {
		this.fragments = e, this.input = t, this.i = 0, this.fragment = null, this.fragmentEnd = -1, this.cursor = null, e.length && (this.fragment = e[this.i++]);
	}
	nextFragment() {
		this.fragment = this.i < this.fragments.length ? this.fragments[this.i++] : null, this.cursor = null, this.fragmentEnd = -1;
	}
	moveTo(e, t) {
		for (; this.fragment && this.fragment.to <= e;) this.nextFragment();
		if (!this.fragment || this.fragment.from > (e ? e - 1 : 0)) return !1;
		this.fragmentEnd < 0 && (this.fragmentEnd = this.fragment.openEnd ? vo(this.fragment.from, this.fragment.to, this.input) : this.fragment.to);
		let n = this.cursor;
		n || (n = this.cursor = this.fragment.tree.cursor(p.IncludeAnonymous | p.IgnoreMounts), n.firstChild());
		let r = e + this.fragment.offset;
		for (; n.to <= r;) if (!n.parent()) return !1;
		for (;;) {
			if (n.from >= r) return this.fragment.from <= t;
			if (!n.childAfter(r)) return !1;
		}
	}
	matches(e) {
		let t = this.cursor.tree;
		for (; t && t.type.isAnonymous && t.children[0] instanceof _;) t = t.children[0];
		return t && t.prop(A.contextHash) == e;
	}
	takeNodes(e) {
		let t = this.cursor, n = this.fragment.offset, r = this.fragmentEnd - +!!this.fragment.openEnd, i = e.absoluteLineStart, a = i, o = e.block.children.length, s = e.lineStart - e.block.from >> 2, c = a, l = o;
		e: for (;;) {
			if (t.to - n > Math.min(r, e.to) || t.type.isAnonymous && t.tree && (t.to - t.from > s || !xo(t.tree))) {
				if (t.type.isAnonymous && t.firstChild()) continue;
				break;
			}
			let i = So(t.from - n, e.ranges);
			if (t.to - n <= e.ranges[e.rangeI].to) e.addNode(t.tree, i);
			else {
				let n = new _(e.parser.nodeSet.types[J.Paragraph], [], [], 0, e.block.hashProp);
				e.reusePlaceholders.set(n, t.tree), e.addNode(n, i);
			}
			for ((t.type.isAnonymous || t.type.is("Block")) && (t.type.isAnonymous || yo.indexOf(t.type.id) < 0 ? (a = c = t.to - n, o = l = e.block.children.length) : (a = c, o = l, t.type.id == J.ListItem && (c = t.to - n, l = e.block.children.length)));;) {
				if (t.nextSibling()) continue e;
				if (!t.parent() || !t.type.isAnonymous) break e;
			}
		}
		for (; e.block.children.length > o;) e.block.children.pop(), e.block.positions.pop();
		return a - i;
	}
};
function xo(e) {
	for (; e.type.isAnonymous;) {
		let t = e.children[e.children.length - 1];
		if (t instanceof _) e = t;
		else return !1;
	}
	return e.type.is("Block") && yo.indexOf(e.type.id) < 0;
}
function So(e, t) {
	let n = e;
	for (let r = 1; r < t.length; r++) {
		let i = t[r - 1].to, a = t[r].from;
		i < e && (n -= a - i);
	}
	return n;
}
var Co = i({
	"Blockquote/...": j.quote,
	HorizontalRule: j.contentSeparator,
	"ATXHeading1/... SetextHeading1/...": j.heading1,
	"ATXHeading2/... SetextHeading2/...": j.heading2,
	"ATXHeading3/...": j.heading3,
	"ATXHeading4/...": j.heading4,
	"ATXHeading5/...": j.heading5,
	"ATXHeading6/...": j.heading6,
	"Comment CommentBlock": j.comment,
	Escape: j.escape,
	Entity: j.character,
	"Emphasis/...": j.emphasis,
	"StrongEmphasis/...": j.strong,
	"Link/... Image/...": j.link,
	"OrderedList/... BulletList/...": j.list,
	"BlockQuote/...": j.quote,
	"InlineCode CodeText": j.monospace,
	"URL Autolink": j.url,
	"HeaderMark HardBreak QuoteMark ListMark LinkMark EmphasisMark CodeMark": j.processingInstruction,
	"CodeInfo LinkLabel": j.labelName,
	LinkTitle: j.string,
	Paragraph: j.content
}), wo = new Ja(new M(Qa).extend(Co), Object.keys(za).map((e) => za[e]), Object.keys(za).map((e) => Ua[e]), Object.keys(za), Wa, ba, Object.keys(uo).map((e) => uo[e]), Object.keys(uo), []);
function To(e, t, n) {
	let r = [];
	for (let i = e.firstChild, a = t;; i = i.nextSibling) {
		let e = i ? i.from : n;
		if (e > a && r.push({
			from: a,
			to: e
		}), !i) break;
		a = i.to;
	}
	return r;
}
function Eo(e) {
	let { codeParser: t, htmlParser: n } = e;
	return { wrap: P((e, r) => {
		let i = e.type.id;
		if (t && (i == J.CodeBlock || i == J.FencedCode)) {
			let n = "";
			if (i == J.FencedCode) {
				let t = e.node.getChild(J.CodeInfo);
				t && (n = r.read(t.from, t.to));
			}
			let a = t(n);
			if (a) return {
				parser: a,
				overlay: (e) => e.type.id == J.CodeText,
				bracketed: i == J.FencedCode
			};
		} else if (n && (i == J.HTMLBlock || i == J.HTMLTag || i == J.CommentBlock)) return {
			parser: n,
			overlay: To(e.node, e.from, e.to)
		};
		return null;
	}) };
}
var Do = {
	resolve: "Strikethrough",
	mark: "StrikethroughMark"
}, Oo = {
	defineNodes: [{
		name: "Strikethrough",
		style: { "Strikethrough/...": j.strikethrough }
	}, {
		name: "StrikethroughMark",
		style: j.processingInstruction
	}],
	parseInline: [{
		name: "Strikethrough",
		parse(e, t, n) {
			if (t != 126 || e.char(n + 1) != 126 || e.char(n + 2) == 126) return -1;
			let r = e.slice(n - 1, n), i = e.slice(n + 2, n + 3), a = /\s|^$/.test(r), o = /\s|^$/.test(i), s = lo.test(r), c = lo.test(i);
			return e.addDelimiter(Do, n, n + 2, !o && (!c || a || s), !a && (!s || o || c));
		},
		after: "Emphasis"
	}]
};
function ko(e, t, n = 0, r, i = 0) {
	let a = 0, o = !0, s = -1, c = -1, l = !1, u = () => {
		r.push(e.elt("TableCell", i + s, i + c, e.parser.parseInline(t.slice(s, c), i + s)));
	};
	for (let d = n; d < t.length; d++) {
		let n = t.charCodeAt(d);
		n == 124 && !l ? ((!o || s > -1) && a++, o = !1, r && (s > -1 && u(), r.push(e.elt("TableDelimiter", d + i, d + i + 1))), s = c = -1) : (l || n != 32 && n != 9) && (s < 0 && (s = d), c = d + 1), l = !l && n == 92;
	}
	return s > -1 && (a++, r && u()), a;
}
function Ao(e, t) {
	for (let n = t; n < e.length; n++) {
		let t = e.charCodeAt(n);
		if (t == 124) return !0;
		t == 92 && n++;
	}
	return !1;
}
var jo = /^(?:\s*>)*(?:\s*\|)?(\s*:?-+:?\s*\|)+(\s*:?-+:?\s*)?$/, Mo = class {
	constructor() {
		this.rows = null;
	}
	nextLine(e, t, n) {
		if (this.rows == null) {
			this.rows = !1;
			let r;
			if ((t.next == 45 || t.next == 58 || t.next == 124) && jo.test(r = t.text.slice(t.pos))) {
				let i = [];
				ko(e, n.content, 0, i, n.start) == ko(e, r, 0) && (this.rows = [e.elt("TableHeader", n.start, n.start + n.content.length, i), e.elt("TableDelimiter", e.lineStart + t.pos, e.lineStart + t.text.length)]);
			}
		} else if (this.rows) {
			let n = [];
			ko(e, t.text, t.pos, n, e.lineStart), this.rows.push(e.elt("TableRow", e.lineStart + t.pos, e.lineStart + t.text.length, n));
		}
		return !1;
	}
	finish(e, t) {
		return this.rows ? (e.addLeafElement(t, e.elt("Table", t.start, t.start + t.content.length, this.rows)), !0) : !1;
	}
}, No = {
	defineNodes: [
		{
			name: "Table",
			block: !0
		},
		{
			name: "TableHeader",
			style: { "TableHeader/...": j.heading }
		},
		"TableRow",
		{
			name: "TableCell",
			style: j.content
		},
		{
			name: "TableDelimiter",
			style: j.processingInstruction
		}
	],
	parseBlock: [{
		name: "Table",
		leaf(e, t) {
			return Ao(t.content, 0) ? new Mo() : null;
		},
		endLeaf(e, t, n) {
			if (n.parsers.some((e) => e instanceof Mo) || !Ao(t.text, t.basePos)) return !1;
			let r = e.peekLine();
			return jo.test(r) && ko(e, t.text, t.basePos) == ko(e, r, t.basePos);
		},
		before: "SetextHeading"
	}]
}, Po = class {
	nextLine() {
		return !1;
	}
	finish(e, t) {
		return e.addLeafElement(t, e.elt("Task", t.start, t.start + t.content.length, [e.elt("TaskMarker", t.start, t.start + 3), ...e.parser.parseInline(t.content.slice(3), t.start + 3)])), !0;
	}
}, Fo = {
	defineNodes: [{
		name: "Task",
		block: !0,
		style: j.list
	}, {
		name: "TaskMarker",
		style: j.atom
	}],
	parseBlock: [{
		name: "TaskList",
		leaf(e, t) {
			return /^\[[ xX]\][ \t]/.test(t.content) && e.parentType().name == "ListItem" ? new Po() : null;
		},
		after: "SetextHeading"
	}]
}, Io = /(www\.)|(https?:\/\/)|([\w.+-]{1,100}@)|(mailto:|xmpp:)/gy, Lo = /[\w-]+(\.[\w-]+)+(:\d+)?(\/[^\s<]*)?/gy, Ro = /[\w-]+\.[\w-]+($|[/:])/, zo = /[\w.+-]+@[\w-]+(\.[\w.-]+)+/gy, Bo = /\/[a-zA-Z\d@.]+/gy;
function Vo(e, t, n, r) {
	let i = 0;
	for (let a = t; a < n; a++) e[a] == r && i++;
	return i;
}
function Ho(e, t) {
	Lo.lastIndex = t;
	let n = Lo.exec(e);
	if (!n || Ro.exec(n[0])[0].indexOf("_") > -1) return -1;
	let r = t + n[0].length;
	for (;;) {
		let n = e[r - 1], i;
		if (/[?!.,:*_~]/.test(n) || n == ")" && Vo(e, t, r, ")") > Vo(e, t, r, "(")) r--;
		else if (n == ";" && (i = /&(?:#\d+|#x[a-f\d]+|\w+);$/.exec(e.slice(t, r)))) r = t + i.index;
		else break;
	}
	return r;
}
function Uo(e, t) {
	zo.lastIndex = t;
	let n = zo.exec(e);
	if (!n) return -1;
	let r = n[0][n[0].length - 1];
	return r == "_" || r == "-" ? -1 : t + n[0].length - +(r == ".");
}
var Wo = [
	No,
	Fo,
	Oo,
	{ parseInline: [{
		name: "Autolink",
		parse(e, t, n) {
			let r = n - e.offset;
			if (r && /\w/.test(e.text[r - 1])) return -1;
			Io.lastIndex = r;
			let i = Io.exec(e.text), a = -1;
			return !i || (i[1] || i[2] ? (a = Ho(e.text, r + i[0].length), a > -1 && e.hasOpenLink && (a = r + /([^\[\]]|\[[^\]]*\])*/.exec(e.text.slice(r, a))[0].length)) : i[3] ? a = Uo(e.text, r) : (a = Uo(e.text, r + i[0].length), a > -1 && i[0] == "xmpp:" && (Bo.lastIndex = a, i = Bo.exec(e.text), i && (a = i.index + i[0].length))), a < 0) ? -1 : (e.addElement(e.elt("URL", n, a + e.offset)), a + e.offset);
		}
	}] }
];
function Go(e, t, n) {
	return (r, i, a) => {
		if (i != e || r.char(a + 1) == e) return -1;
		let o = [r.elt(n, a, a + 1)];
		for (let i = a + 1; i < r.end; i++) {
			let s = r.char(i);
			if (s == e) return r.addElement(r.elt(t, a, i + 1, o.concat(r.elt(n, i, i + 1))));
			if (s == 92 && o.push(r.elt("Escape", i, i++ + 2)), xa(s)) break;
		}
		return -1;
	};
}
var Ko = {
	defineNodes: [{
		name: "Superscript",
		style: j.special(j.content)
	}, {
		name: "SuperscriptMark",
		style: j.processingInstruction
	}],
	parseInline: [{
		name: "Superscript",
		parse: Go(94, "Superscript", "SuperscriptMark")
	}]
}, qo = {
	defineNodes: [{
		name: "Subscript",
		style: j.special(j.content)
	}, {
		name: "SubscriptMark",
		style: j.processingInstruction
	}],
	parseInline: [{
		name: "Subscript",
		parse: Go(126, "Subscript", "SubscriptMark")
	}]
}, Jo = {
	defineNodes: [{
		name: "Emoji",
		style: j.character
	}],
	parseInline: [{
		name: "Emoji",
		parse(e, t, n) {
			let r;
			return t != 58 || !(r = /^[a-zA-Z_0-9]+:/.exec(e.slice(n + 1, e.end))) ? -1 : e.addElement(e.elt("Emoji", n, n + 1 + r[0].length));
		}
	}]
}, Yo = /* @__PURE__ */ e({ markdown: () => vs }), Xo = /*@__PURE__*/ ce({ commentTokens: { block: {
	open: "<!--",
	close: "-->"
} } }), Zo = /*@__PURE__*/ new A(), Qo = /*@__PURE__*/ wo.configure({ props: [
	/*@__PURE__*/ ne.add((e) => !e.is("Block") || e.is("Document") || $o(e) != null || es(e) ? void 0 : (e, t) => ({
		from: t.doc.lineAt(e.from).to,
		to: e.to
	})),
	/*@__PURE__*/ Zo.add($o),
	/*@__PURE__*/ Ce.add({ Document: () => null }),
	/*@__PURE__*/ S.add({ Document: Xo })
] });
function $o(e) {
	let t = /^(?:ATX|Setext)Heading(\d)$/.exec(e.name);
	return t ? +t[1] : void 0;
}
function es(e) {
	return e.name == "OrderedList" || e.name == "BulletList";
}
function ts(e, t) {
	let n = e;
	for (;;) {
		let e = n.nextSibling, r;
		if (!e || (r = $o(e.type)) != null && r <= t) break;
		n = e;
	}
	return n.to;
}
var ns = /*@__PURE__*/ l.of((e, t, n) => {
	for (let r = v(e).resolveInner(n, -1); r && !(r.from < t); r = r.parent) {
		let e = r.type.prop(Zo);
		if (e == null) continue;
		let t = ts(r, e);
		if (t > n) return {
			from: n,
			to: t
		};
	}
	return null;
});
function rs(e) {
	return new pe(Xo, e, [], "markdown");
}
var is = /*@__PURE__*/ rs(Qo), as = /*@__PURE__*/ rs(/* @__PURE__ */ Qo.configure([
	Wo,
	qo,
	Ko,
	Jo,
	{ props: [/*@__PURE__*/ ne.add({ Table: (e, t) => ({
		from: t.doc.lineAt(e.from).to,
		to: e.to
	}) })] }
]));
function os(e, t) {
	return (n) => {
		if (n && e) {
			let t = null;
			if (n = /\S*/.exec(n)[0], t = typeof e == "function" ? e(n) : I.matchLanguageName(e, n, !0), t instanceof I) return t.support ? t.support.language.parser : me.getSkippingParser(t.load());
			if (t) return t.parser;
		}
		return t ? t.parser : null;
	};
}
var ss = class {
	constructor(e, t, n, r, i, a, o) {
		this.node = e, this.from = t, this.to = n, this.spaceBefore = r, this.spaceAfter = i, this.type = a, this.item = o;
	}
	blank(e, t = !0) {
		let n = this.spaceBefore + (this.node.name == "Blockquote" ? ">" : "");
		if (e != null) {
			for (; n.length < e;) n += " ";
			return n;
		}
		for (let e = this.to - this.from - n.length - this.spaceAfter.length; e > 0; e--) n += " ";
		return n + (t ? this.spaceAfter : "");
	}
	marker(e, t) {
		let n = this.node.name == "OrderedList" ? String(+ls(this.item, e)[2] + t) : "";
		return this.spaceBefore + n + this.type + this.spaceAfter;
	}
};
function cs(e, t) {
	let n = [], r = [];
	for (let t = e; t; t = t.parent) {
		if (t.name == "FencedCode") return r;
		(t.name == "ListItem" || t.name == "Blockquote") && n.push(t);
	}
	for (let e = n.length - 1; e >= 0; e--) {
		let i = n[e], a, o = t.lineAt(i.from), s = i.from - o.from;
		if (i.name == "Blockquote" && (a = /^ *>( ?)/.exec(o.text.slice(s)))) r.push(new ss(i, s, s + a[0].length, "", a[1], ">", null));
		else if (i.name == "ListItem" && i.parent.name == "OrderedList" && (a = /^( *)\d+([.)])( *)/.exec(o.text.slice(s)))) {
			let e = a[3], t = a[0].length;
			e.length >= 4 && (e = e.slice(0, e.length - 4), t -= 4), r.push(new ss(i.parent, s, s + t, a[1], e, a[2], i));
		} else if (i.name == "ListItem" && i.parent.name == "BulletList" && (a = /^( *)([-+*])( {1,4}\[[ xX]\])?( +)/.exec(o.text.slice(s)))) {
			let e = a[4], t = a[0].length;
			e.length > 4 && (e = e.slice(0, e.length - 4), t -= 4);
			let n = a[2];
			a[3] && (n += a[3].replace(/[xX]/, " ")), r.push(new ss(i.parent, s, s + t, a[1], e, n, i));
		}
	}
	return r;
}
function ls(e, t) {
	return /^(\s*)(\d+)(?=[.)])/.exec(t.sliceString(e.from, e.from + 10));
}
function us(e, t, n, r = 0) {
	for (let i = -1, a = e;;) {
		if (a.name == "ListItem") {
			let e = ls(a, t), o = +e[2];
			if (i >= 0) {
				if (o != i + 1) return;
				n.push({
					from: a.from + e[1].length,
					to: a.from + e[0].length,
					insert: String(i + 2 + r)
				});
			}
			i = o;
		}
		let e = a.nextSibling;
		if (!e) break;
		a = e;
	}
}
function ds(e, t) {
	let n = /^[ \t]*/.exec(e)[0].length;
	if (!n || t.facet(b) != "	") return e;
	let r = ie(e, 4, n), i = "";
	for (let e = r; e > 0;) e >= 4 ? (i += "	", e -= 4) : (i += " ", e--);
	return i + e.slice(n);
}
function fs(e) {
	return e.name == "QuoteMark" || e.name == "ListMark";
}
function ps(e, t) {
	if (e.name != "OrderedList" && e.name != "BulletList") return !1;
	let n = e.firstChild, r = e.getChild("ListItem", "ListItem");
	if (!r) return !1;
	let i = t.lineAt(n.to), a = t.lineAt(r.from), o = /^[\s>]*$/.test(i.text);
	return i.number + +!o < a.number;
}
function ms(e, t, n) {
	let r = "";
	for (let t = 0, i = e.length - 2; t <= i; t++) r += e[t].blank(t < i ? ie(n.text, 4, e[t + 1].from) - r.length : null, t < i);
	return ds(r, t);
}
function hs(e, t) {
	let n = e.resolveInner(t, -1), r = t;
	fs(n) && (r = n.from, n = n.parent);
	for (let e; e = n.childBefore(r);) if (fs(e)) r = e.from;
	else if (e.name == "OrderedList" || e.name == "BulletList") n = e.lastChild, r = n.to;
	else break;
	return n;
}
var gs = [{
	key: "Enter",
	run: /* @__PURE__ */ ((e = {}) => ({ state: t, dispatch: n }) => {
		let r = v(t), { doc: i } = t, a = null, o = t.changeByRange((n) => {
			if (!n.empty || !as.isActiveAt(t, n.from, -1) && !as.isActiveAt(t, n.from, 1)) return a = { range: n };
			let o = n.from, s = i.lineAt(o), c = cs(r.resolveInner(o, -1), i);
			for (; c.length && c[c.length - 1].from > o - s.from;) c.pop();
			if (!c.length) return a = { range: n };
			let l = c[c.length - 1];
			if (l.to - l.spaceAfter.length > o - s.from) return a = { range: n };
			let u = o >= l.to - l.spaceAfter.length && !/\S/.test(s.text.slice(l.to));
			if (l.item && u) {
				if (l.item.from < s.from && !/^[\s>]*$/.test(s.text.slice(0, l.to))) return a = { range: n };
				let r = l.node.firstChild, u = l.node.getChild("ListItem", "ListItem");
				if (r.to >= o || u && u.to < o || s.from > 0 && !/[^\s>]/.test(i.lineAt(s.from - 1).text) || e.nonTightLists === !1) {
					let e = c.length > 1 ? c[c.length - 2] : null, t, n = "";
					e && e.item ? (t = s.from + e.from, n = e.marker(i, 1)) : t = s.from + (e ? e.to : 0);
					let r = [{
						from: t,
						to: o,
						insert: n
					}];
					return l.node.name == "OrderedList" && us(l.item, i, r, -2), e && e.node.name == "OrderedList" && us(e.item, i, r), {
						range: w.cursor(t + n.length),
						changes: r
					};
				}
				{
					let e = ms(c, t, s);
					return {
						range: w.cursor(o + e.length + 1),
						changes: {
							from: s.from,
							insert: e + t.lineBreak
						}
					};
				}
			}
			if (l.node.name == "Blockquote" && u && s.from) {
				let e = i.lineAt(s.from - 1), r = />\s*$/.exec(e.text);
				if (r && r.index == l.from) {
					let i = t.changes([{
						from: e.from + r.index,
						to: e.to
					}, {
						from: s.from + l.from,
						to: s.to
					}]);
					return {
						range: n.map(i),
						changes: i
					};
				}
			}
			let d = [];
			l.node.name == "OrderedList" && us(l.item, i, d);
			let f = l.item && l.item.from < s.from, p = "";
			if (!f || /^[\s\d.)\-+*>]*/.exec(s.text)[0].length >= l.to) for (let e = 0, t = c.length - 1; e <= t; e++) p += e == t && !f ? c[e].marker(i, 1) : c[e].blank(e < t ? ie(s.text, 4, c[e + 1].from) - p.length : null);
			let m = o;
			for (; m > s.from && /\s/.test(s.text.charAt(m - s.from - 1));) m--;
			return p = ds(p, t), ps(l.node, t.doc) && (p = ms(c, t, s) + t.lineBreak + p), d.push({
				from: m,
				to: o,
				insert: t.lineBreak + p
			}), {
				range: w.cursor(m + p.length + 1),
				changes: d
			};
		});
		return !a && (n(t.update(o, {
			scrollIntoView: !0,
			userEvent: "input"
		})), !0);
	})()
}, {
	key: "Backspace",
	run: ({ state: e, dispatch: t }) => {
		let n = v(e), r = null, i = e.changeByRange((t) => {
			let i = t.from, { doc: a } = e;
			if (t.empty && as.isActiveAt(e, t.from)) {
				let t = a.lineAt(i), r = cs(hs(n, i), a);
				if (r.length) {
					let n = r[r.length - 1], a = n.to - n.spaceAfter.length + +!!n.spaceAfter;
					if (i - t.from > a && !/\S/.test(t.text.slice(a, i - t.from))) return {
						range: w.cursor(t.from + a),
						changes: {
							from: t.from + a,
							to: i
						}
					};
					if (i - t.from == a && (n.item && t.from <= n.item.from || /^[\s>]*$/.test(t.text.slice(0, n.to)))) {
						let r = t.from + n.from;
						if (n.item && n.node.from < n.item.from && /\S/.test(t.text.slice(n.from, n.to))) {
							let i = n.blank(ie(t.text, 4, n.to) - ie(t.text, 4, n.from));
							return r == t.from && (i = ds(i, e)), {
								range: w.cursor(r + i.length),
								changes: {
									from: r,
									to: t.from + n.to,
									insert: i
								}
							};
						}
						if (r < i) return {
							range: w.cursor(r),
							changes: {
								from: r,
								to: i
							}
						};
					}
				}
			}
			return r = { range: t };
		});
		return !r && (t(e.update(i, {
			scrollIntoView: !0,
			userEvent: "delete"
		})), !0);
	}
}], _s = /*@__PURE__*/ Ge({ matchClosingTags: !1 });
function vs(e = {}) {
	let { codeLanguages: t, defaultCodeLanguage: n, addKeymap: r = !0, base: { parser: i } = is, completeHTMLTags: a = !0, pasteURLAsLink: o = !0, htmlTagLanguage: s = _s } = e;
	if (!(i instanceof Ja)) throw RangeError("Base parser provided to `markdown` should be a Markdown parser");
	let c = e.extensions ? [e.extensions] : [], l = [s.support, ns], u;
	o && l.push(ws), n instanceof Ne ? (l.push(n.support), u = n.language) : n && (u = n);
	let d = t || u ? os(t, u) : void 0;
	c.push(Eo({
		codeParser: d,
		htmlParser: s.language.parser
	})), r && l.push(x.high(Ee.of(gs)));
	let f = rs(i.configure(c));
	return a && l.push(f.data.of({ autocomplete: ys })), new Ne(f, l);
}
function ys(e) {
	let { state: t, pos: n } = e, r = /<[:\-\.\w\u00b7-\uffff]*$/.exec(t.sliceDoc(n - 25, n));
	if (!r) return null;
	let i = v(t).resolveInner(n, -1);
	for (; i && !i.type.isTop;) {
		if (i.name == "CodeBlock" || i.name == "FencedCode" || i.name == "ProcessingInstructionBlock" || i.name == "CommentBlock" || i.name == "Link" || i.name == "Image") return null;
		i = i.parent;
	}
	return {
		from: n - r[0].length,
		to: n,
		options: xs(),
		validFor: /^<[:\-\.\w\u00b7-\uffff]*$/
	};
}
var bs = null;
function xs() {
	if (bs) return bs;
	let e = Ke(new We(we.create({ extensions: _s }), 0, !0));
	return bs = e ? e.options : [];
}
var Ss = /link|processing|image|url/i;
function Cs(e, t) {
	let { from: n, to: r } = e;
	if (r <= t.from || n >= t.to || n < t.from && r > t.to) return !1;
	let i = e.node, a = i.firstChild, o = i.lastChild;
	return a && o && a.from == n && o.to == r && /Mark/.test(a.name) && o.name == a.name && (n = a.to, r = o.from), (t.from < n || t.to > r) && (n < t.from || r > t.to);
}
var ws = /*@__PURE__*/ D.domEventHandlers({ paste: (e, t) => {
	let { main: n } = t.state.selection;
	if (n.empty) return !1;
	let r = e.clipboardData?.getData("text/plain");
	if (!r || !/^(https?:\/\/|mailto:|xmpp:|www\.)/.test(r) || (/^www\./.test(r) && (r = "https://" + r), !as.isActiveAt(t.state, n.from, 1))) return !1;
	let i = v(t.state), a = !1;
	return i.iterate({
		from: n.from,
		to: n.to,
		enter: (e) => {
			(Ss.test(e.name) || Cs(e, n)) && (a = !0);
		},
		leave: (e) => {
			(Ss.test(e.name) || Cs(e, n)) && (a = !0);
		}
	}), !a && (t.dispatch({
		changes: [{
			from: n.from,
			insert: "["
		}, {
			from: n.to,
			insert: `](${r})`
		}],
		userEvent: "input.paste",
		scrollIntoView: !0
	}), !0);
} });
// node_modules/@codemirror/language-data/dist/index.js
function X(e) {
	return new Ne(ge.define(e));
}
function Ts(e) {
	return import("./dist-KKpWa-V_.js").then((t) => t.sql({ dialect: t[e] }));
}
var Es = [
	/*@__PURE__*/ I.of({
		name: "C",
		extensions: [
			"c",
			"h",
			"ino"
		],
		load() {
			return import("./dist-DmWMCjSY.js").then((e) => e.cpp());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "C++",
		alias: ["cpp"],
		extensions: [
			"cpp",
			"c++",
			"cc",
			"cxx",
			"hpp",
			"h++",
			"hh",
			"hxx"
		],
		load() {
			return import("./dist-DmWMCjSY.js").then((e) => e.cpp());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "CQL",
		alias: ["cassandra"],
		extensions: ["cql"],
		load() {
			return Ts("Cassandra");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "CSS",
		extensions: ["css"],
		load() {
			return import("./dist-B-YxWP9k.js").then((e) => e.i).then((e) => e.css());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Go",
		extensions: ["go"],
		load() {
			return import("./dist-D6faN6fb.js").then((e) => e.go());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "HTML",
		alias: ["xhtml"],
		extensions: [
			"html",
			"htm",
			"handlebars",
			"hbs"
		],
		load() {
			return import("./dist-D0DVmSi1.js").then((e) => e.t).then((e) => e.html());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Java",
		extensions: ["java"],
		load() {
			return import("./dist-BpvAD2w_.js").then((e) => e.java());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "JavaScript",
		alias: [
			"ecmascript",
			"js",
			"node"
		],
		extensions: [
			"js",
			"mjs",
			"cjs"
		],
		load() {
			return import("./dist-8fNSTJh_.js").then((e) => e.t).then((e) => e.javascript());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Jinja",
		extensions: [
			"j2",
			"jinja",
			"jinja2"
		],
		load() {
			return import("./dist-DtVYGrT_.js").then((e) => e.jinja());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "JSON",
		alias: ["json5"],
		extensions: ["json", "map"],
		load() {
			return import("./dist-BYnHHlYP.js").then((e) => e.json());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "JSX",
		extensions: ["jsx"],
		load() {
			return import("./dist-8fNSTJh_.js").then((e) => e.t).then((e) => e.javascript({ jsx: !0 }));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "LESS",
		extensions: ["less"],
		load() {
			return import("./dist-Mw6p42QR.js").then((e) => e.less());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Liquid",
		extensions: ["liquid"],
		load() {
			return import("./dist-VYfX65we.js").then((e) => e.liquid());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "MariaDB SQL",
		load() {
			return Ts("MariaSQL");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Markdown",
		extensions: [
			"md",
			"markdown",
			"mkd"
		],
		load() {
			return Promise.resolve().then(() => Yo).then((e) => e.markdown());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "MS SQL",
		load() {
			return Ts("MSSQL");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "MySQL",
		load() {
			return Ts("MySQL");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "PHP",
		extensions: [
			"php",
			"php3",
			"php4",
			"php5",
			"php7",
			"phtml"
		],
		load() {
			return import("./dist-ClzaexhE.js").then((e) => e.php());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "PLSQL",
		extensions: ["pls"],
		load() {
			return Ts("PLSQL");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "PostgreSQL",
		load() {
			return Ts("PostgreSQL");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Python",
		extensions: [
			"BUILD",
			"bzl",
			"py",
			"pyw"
		],
		filename: /^(BUCK|BUILD)$/,
		load() {
			return import("./dist-xWBMbXyq.js").then((e) => e.python());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Rust",
		extensions: ["rs"],
		load() {
			return import("./dist--djUTNmc.js").then((e) => e.rust());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Sass",
		extensions: ["sass"],
		load() {
			return import("./dist-C4N5CXEi.js").then((e) => e.sass({ indented: !0 }));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "SCSS",
		extensions: ["scss"],
		load() {
			return import("./dist-C4N5CXEi.js").then((e) => e.sass());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "SQL",
		extensions: ["sql"],
		load() {
			return Ts("StandardSQL");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "SQLite",
		load() {
			return Ts("SQLite");
		}
	}),
	/*@__PURE__*/ I.of({
		name: "TSX",
		extensions: ["tsx"],
		load() {
			return import("./dist-8fNSTJh_.js").then((e) => e.t).then((e) => e.javascript({
				jsx: !0,
				typescript: !0
			}));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "TypeScript",
		alias: ["ts"],
		extensions: [
			"ts",
			"mts",
			"cts"
		],
		load() {
			return import("./dist-8fNSTJh_.js").then((e) => e.t).then((e) => e.javascript({ typescript: !0 }));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "WebAssembly",
		extensions: ["wat", "wast"],
		load() {
			return import("./dist-V5SVir7a.js").then((e) => e.wast());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "XML",
		alias: [
			"rss",
			"wsdl",
			"xsd"
		],
		extensions: [
			"xml",
			"xsl",
			"xsd",
			"svg"
		],
		load() {
			return import("./dist-B-f4Qf3w.js").then((e) => e.xml());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "YAML",
		alias: ["yml"],
		extensions: ["yaml", "yml"],
		load() {
			return import("./dist-CC-aE6Uv.js").then((e) => e.yaml());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "APL",
		extensions: ["dyalog", "apl"],
		load() {
			return import("./apl-DrCVcEYV.js").then((e) => X(e.apl));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "PGP",
		alias: ["asciiarmor"],
		extensions: [
			"asc",
			"pgp",
			"sig"
		],
		load() {
			return import("./asciiarmor--jYAF5RU.js").then((e) => X(e.asciiArmor));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "ASN.1",
		extensions: ["asn", "asn1"],
		load() {
			return import("./asn1-Dvutzl9u.js").then((e) => X(e.asn1({})));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Asterisk",
		filename: /^extensions\.conf$/i,
		load() {
			return import("./asterisk-ClH0bVsE.js").then((e) => X(e.asterisk));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Brainfuck",
		extensions: ["b", "bf"],
		load() {
			return import("./brainfuck-BK5fO_3I.js").then((e) => X(e.brainfuck));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Cobol",
		extensions: ["cob", "cpy"],
		load() {
			return import("./cobol-CvN-TCDF.js").then((e) => X(e.cobol));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "C#",
		alias: ["csharp", "cs"],
		extensions: ["cs"],
		load() {
			return import("./clike-fNimqkYu.js").then((e) => X(e.csharp));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Clojure",
		extensions: [
			"clj",
			"cljc",
			"cljx"
		],
		load() {
			return import("./clojure-BbH72UiX.js").then((e) => X(e.clojure));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "ClojureScript",
		extensions: ["cljs"],
		load() {
			return import("./clojure-BbH72UiX.js").then((e) => X(e.clojure));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Closure Stylesheets (GSS)",
		extensions: ["gss"],
		load() {
			return import("./css-5JBZw31G.js").then((e) => X(e.gss));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "CMake",
		extensions: ["cmake", "cmake.in"],
		filename: /^CMakeLists\.txt$/,
		load() {
			return import("./cmake-B9IdaSPr.js").then((e) => X(e.cmake));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "CoffeeScript",
		alias: ["coffee", "coffee-script"],
		extensions: ["coffee"],
		load() {
			return import("./coffeescript-B5BMW1Zv.js").then((e) => X(e.coffeeScript));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Common Lisp",
		alias: ["lisp"],
		extensions: [
			"cl",
			"lisp",
			"el"
		],
		load() {
			return import("./commonlisp-BG57Fq1h.js").then((e) => X(e.commonLisp));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Cypher",
		extensions: ["cyp", "cypher"],
		load() {
			return import("./cypher-BvHgbD1i.js").then((e) => X(e.cypher));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Cython",
		extensions: [
			"pyx",
			"pxd",
			"pxi"
		],
		load() {
			return import("./python-2XnHxfWN.js").then((e) => X(e.cython));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Crystal",
		extensions: ["cr"],
		load() {
			return import("./crystal-Cb3k3kOy.js").then((e) => X(e.crystal));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "D",
		extensions: ["d"],
		load() {
			return import("./d-HNdhtFqN.js").then((e) => X(e.d));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Dart",
		extensions: ["dart"],
		load() {
			return import("./clike-fNimqkYu.js").then((e) => X(e.dart));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "diff",
		extensions: ["diff", "patch"],
		load() {
			return import("./diff-CdDMco-M.js").then((e) => X(e.diff));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Dockerfile",
		filename: /^Dockerfile$/,
		load() {
			return import("./dockerfile-DOlfX7SU.js").then((e) => X(e.dockerFile));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "DTD",
		extensions: ["dtd"],
		load() {
			return import("./dtd-BDl-ddJs.js").then((e) => X(e.dtd));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Dylan",
		extensions: [
			"dylan",
			"dyl",
			"intr"
		],
		load() {
			return import("./dylan-B-QpLBv2.js").then((e) => X(e.dylan));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "EBNF",
		load() {
			return import("./ebnf-C3u_Wi46.js").then((e) => X(e.ebnf));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "ECL",
		extensions: ["ecl"],
		load() {
			return import("./ecl-xCJDwcz8.js").then((e) => X(e.ecl));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "edn",
		extensions: ["edn"],
		load() {
			return import("./clojure-BbH72UiX.js").then((e) => X(e.clojure));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Eiffel",
		extensions: ["e"],
		load() {
			return import("./eiffel-DNiFsAfu.js").then((e) => X(e.eiffel));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Elm",
		extensions: ["elm"],
		load() {
			return import("./elm-D1VqQsf9.js").then((e) => X(e.elm));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Erlang",
		extensions: ["erl"],
		load() {
			return import("./erlang-CJC6jGiP.js").then((e) => X(e.erlang));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Esper",
		load() {
			return import("./sql-DRWo43a4.js").then((e) => X(e.esper));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Factor",
		extensions: ["factor"],
		load() {
			return import("./factor-Wqtocc58.js").then((e) => X(e.factor));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "FCL",
		load() {
			return import("./fcl-CCV1T6gY.js").then((e) => X(e.fcl));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Forth",
		extensions: [
			"forth",
			"fth",
			"4th"
		],
		load() {
			return import("./forth-BRvH3dyG.js").then((e) => X(e.forth));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Fortran",
		extensions: [
			"f",
			"for",
			"f77",
			"f90",
			"f95"
		],
		load() {
			return import("./fortran-D268pj7u.js").then((e) => X(e.fortran));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "F#",
		alias: ["fsharp"],
		extensions: ["fs"],
		load() {
			return import("./mllike-D7lEBx72.js").then((e) => X(e.fSharp));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Gas",
		extensions: ["s"],
		load() {
			return import("./gas-B1M1NQfS.js").then((e) => X(e.gas));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Gherkin",
		extensions: ["feature"],
		load() {
			return import("./gherkin-BAweJ7XH.js").then((e) => X(e.gherkin));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Groovy",
		extensions: ["groovy", "gradle"],
		filename: /^Jenkinsfile$/,
		load() {
			return import("./groovy-2aPvjROB.js").then((e) => X(e.groovy));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Haskell",
		extensions: ["hs"],
		load() {
			return import("./haskell-XuxlNt8M.js").then((e) => X(e.haskell));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Haxe",
		extensions: ["hx"],
		load() {
			return import("./haxe-DMHmEp68.js").then((e) => X(e.haxe));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "HXML",
		extensions: ["hxml"],
		load() {
			return import("./haxe-DMHmEp68.js").then((e) => X(e.hxml));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "HTTP",
		load() {
			return import("./http-B6Y9b-wG.js").then((e) => X(e.http));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "IDL",
		extensions: ["pro"],
		load() {
			return import("./idl-BraflMhs.js").then((e) => X(e.idl));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "JSON-LD",
		alias: ["jsonld"],
		extensions: ["jsonld"],
		load() {
			return import("./javascript-IwXhm8BZ.js").then((e) => X(e.jsonld));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Julia",
		extensions: ["jl"],
		load() {
			return import("./julia-BC5Dbd8r.js").then((e) => X(e.julia));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Kotlin",
		extensions: ["kt", "kts"],
		load() {
			return import("./clike-fNimqkYu.js").then((e) => X(e.kotlin));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "LiveScript",
		alias: ["ls"],
		extensions: ["ls"],
		load() {
			return import("./livescript-FS8KLPt6.js").then((e) => X(e.liveScript));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Lua",
		extensions: ["lua"],
		load() {
			return import("./lua-D5l9Gm9r.js").then((e) => X(e.lua));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "mIRC",
		extensions: ["mrc"],
		load() {
			return import("./mirc-Bl1rLLp4.js").then((e) => X(e.mirc));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Mathematica",
		extensions: [
			"m",
			"nb",
			"wl",
			"wls"
		],
		load() {
			return import("./mathematica-DbANuUlc.js").then((e) => X(e.mathematica));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Modelica",
		extensions: ["mo"],
		load() {
			return import("./modelica-pr150qYT.js").then((e) => X(e.modelica));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "MUMPS",
		extensions: ["mps"],
		load() {
			return import("./mumps-tZJaKaWg.js").then((e) => X(e.mumps));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Mbox",
		extensions: ["mbox"],
		load() {
			return import("./mbox-BH4GVHEG.js").then((e) => X(e.mbox));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Nginx",
		filename: /nginx.*\.conf$/i,
		load() {
			return import("./nginx-Bq9J4Uzt.js").then((e) => X(e.nginx));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "NSIS",
		extensions: ["nsh", "nsi"],
		load() {
			return import("./nsis-BcusElwE.js").then((e) => X(e.nsis));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "NTriples",
		extensions: ["nt", "nq"],
		load() {
			return import("./ntriples-5UrNHuae.js").then((e) => X(e.ntriples));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Objective-C",
		alias: ["objective-c", "objc"],
		extensions: ["m"],
		load() {
			return import("./clike-fNimqkYu.js").then((e) => X(e.objectiveC));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Objective-C++",
		alias: ["objective-c++", "objc++"],
		extensions: ["mm"],
		load() {
			return import("./clike-fNimqkYu.js").then((e) => X(e.objectiveCpp));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "OCaml",
		extensions: [
			"ml",
			"mli",
			"mll",
			"mly"
		],
		load() {
			return import("./mllike-D7lEBx72.js").then((e) => X(e.oCaml));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Octave",
		extensions: ["m"],
		load() {
			return import("./octave-CrWLcWS4.js").then((e) => X(e.octave));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Oz",
		extensions: ["oz"],
		load() {
			return import("./oz-C-W6Jemb.js").then((e) => X(e.oz));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Pascal",
		extensions: ["p", "pas"],
		load() {
			return import("./pascal-C_b565KQ.js").then((e) => X(e.pascal));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Perl",
		extensions: ["pl", "pm"],
		load() {
			return import("./perl-DAM4Svce.js").then((e) => X(e.perl));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Pig",
		extensions: ["pig"],
		load() {
			return import("./pig-HbWGHCHP.js").then((e) => X(e.pig));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "PowerShell",
		extensions: [
			"ps1",
			"psd1",
			"psm1"
		],
		load() {
			return import("./powershell-YkZpx1PN.js").then((e) => X(e.powerShell));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Properties files",
		alias: ["ini", "properties"],
		extensions: [
			"properties",
			"ini",
			"in"
		],
		load() {
			return import("./properties-BwrP7evK.js").then((e) => X(e.properties));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "ProtoBuf",
		extensions: ["proto"],
		load() {
			return import("./protobuf-Cw2oDHIH.js").then((e) => X(e.protobuf));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Pug",
		alias: ["jade"],
		extensions: ["pug", "jade"],
		load() {
			return import("./pug-BP3e7FoF.js").then((e) => X(e.pug));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Puppet",
		extensions: ["pp"],
		load() {
			return import("./puppet-BBBHNsWN.js").then((e) => X(e.puppet));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Q",
		extensions: ["q"],
		load() {
			return import("./q-Clvxf3Tk.js").then((e) => X(e.q));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "R",
		alias: ["rscript"],
		extensions: ["r", "R"],
		load() {
			return import("./r-WTJ9moz-.js").then((e) => X(e.r));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "RPM Changes",
		load() {
			return import("./rpm-DNm0oy0r.js").then((e) => X(e.rpmChanges));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "RPM Spec",
		extensions: ["spec"],
		load() {
			return import("./rpm-DNm0oy0r.js").then((e) => X(e.rpmSpec));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Ruby",
		alias: [
			"jruby",
			"macruby",
			"rake",
			"rb",
			"rbx"
		],
		extensions: ["rb"],
		filename: /^(Gemfile|Rakefile)$/,
		load() {
			return import("./ruby-Cq1foBgj.js").then((e) => X(e.ruby));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "SAS",
		extensions: ["sas"],
		load() {
			return import("./sas-NDEvChuf.js").then((e) => X(e.sas));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Scala",
		extensions: ["scala"],
		load() {
			return import("./clike-fNimqkYu.js").then((e) => X(e.scala));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Scheme",
		extensions: ["scm", "ss"],
		load() {
			return import("./scheme-Cr85pbzL.js").then((e) => X(e.scheme));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Shell",
		alias: [
			"bash",
			"sh",
			"zsh"
		],
		extensions: [
			"sh",
			"ksh",
			"bash"
		],
		filename: /^PKGBUILD$/,
		load() {
			return import("./shell-CWbsAJ4w.js").then((e) => X(e.shell));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Sieve",
		extensions: ["siv", "sieve"],
		load() {
			return import("./sieve-Duo3cwjl.js").then((e) => X(e.sieve));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Smalltalk",
		extensions: ["st"],
		load() {
			return import("./smalltalk-DT_dxw-A.js").then((e) => X(e.smalltalk));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Solr",
		load() {
			return import("./solr-7h-tYAPt.js").then((e) => X(e.solr));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "SML",
		extensions: [
			"sml",
			"sig",
			"fun",
			"smackspec"
		],
		load() {
			return import("./mllike-D7lEBx72.js").then((e) => X(e.sml));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "SPARQL",
		alias: ["sparul"],
		extensions: ["rq", "sparql"],
		load() {
			return import("./sparql-DeqLau8x.js").then((e) => X(e.sparql));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Spreadsheet",
		alias: ["excel", "formula"],
		load() {
			return import("./spreadsheet-9sQGV9no.js").then((e) => X(e.spreadsheet));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Squirrel",
		extensions: ["nut"],
		load() {
			return import("./clike-fNimqkYu.js").then((e) => X(e.squirrel));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Stylus",
		extensions: ["styl"],
		load() {
			return import("./stylus-BFrqe8ef.js").then((e) => X(e.stylus));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Swift",
		extensions: ["swift"],
		load() {
			return import("./swift-_dHICtSl.js").then((e) => X(e.swift));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "sTeX",
		load() {
			return import("./stex-CJ-Zey-S.js").then((e) => X(e.stex));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "LaTeX",
		alias: ["tex"],
		extensions: [
			"text",
			"ltx",
			"tex"
		],
		load() {
			return import("./stex-CJ-Zey-S.js").then((e) => X(e.stex));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "SystemVerilog",
		extensions: [
			"v",
			"sv",
			"svh"
		],
		load() {
			return import("./verilog-BFfeM0qI.js").then((e) => X(e.verilog));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Tcl",
		extensions: ["tcl"],
		load() {
			return import("./tcl-P6wyXr--.js").then((e) => X(e.tcl));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Textile",
		extensions: ["textile"],
		load() {
			return import("./textile-B63gfzcM.js").then((e) => X(e.textile));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "TiddlyWiki",
		load() {
			return import("./tiddlywiki-BfTpZ5ii.js").then((e) => X(e.tiddlyWiki));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Tiki wiki",
		load() {
			return import("./tiki-CZMUbVQF.js").then((e) => X(e.tiki));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "TOML",
		extensions: ["toml"],
		load() {
			return import("./toml-F9Rs-Yh9.js").then((e) => X(e.toml));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Troff",
		extensions: [
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9"
		],
		load() {
			return import("./troff-gmRg-UCY.js").then((e) => X(e.troff));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "TTCN",
		extensions: [
			"ttcn",
			"ttcn3",
			"ttcnpp"
		],
		load() {
			return import("./ttcn-Dry-cf_J.js").then((e) => X(e.ttcn));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "TTCN_CFG",
		extensions: ["cfg"],
		load() {
			return import("./ttcn-cfg-Ba-zdMH9.js").then((e) => X(e.ttcnCfg));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Turtle",
		extensions: ["ttl"],
		load() {
			return import("./turtle-B0XdeevU.js").then((e) => X(e.turtle));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Web IDL",
		extensions: ["webidl"],
		load() {
			return import("./webidl-DTZO5TWU.js").then((e) => X(e.webIDL));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "VB.NET",
		extensions: ["vb"],
		load() {
			return import("./vb-DihJgDx_.js").then((e) => X(e.vb));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "VBScript",
		extensions: ["vbs"],
		load() {
			return import("./vbscript-CEh1njdj.js").then((e) => X(e.vbScript));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Velocity",
		extensions: ["vtl"],
		load() {
			return import("./velocity-D67WikPA.js").then((e) => X(e.velocity));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Verilog",
		extensions: ["v"],
		load() {
			return import("./verilog-BFfeM0qI.js").then((e) => X(e.verilog));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "VHDL",
		extensions: ["vhd", "vhdl"],
		load() {
			return import("./vhdl-DpqJ5C3s.js").then((e) => X(e.vhdl));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "XQuery",
		extensions: [
			"xy",
			"xquery",
			"xq",
			"xqm",
			"xqy"
		],
		load() {
			return import("./xquery-Dqgk2HWC.js").then((e) => X(e.xQuery));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Yacas",
		extensions: ["ys"],
		load() {
			return import("./yacas-DX_ejRyD.js").then((e) => X(e.yacas));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Z80",
		extensions: ["z80"],
		load() {
			return import("./z80-DAY16zMn.js").then((e) => X(e.z80));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "MscGen",
		extensions: [
			"mscgen",
			"mscin",
			"msc"
		],
		load() {
			return import("./mscgen-D4cBSRMf.js").then((e) => X(e.mscgen));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Xù",
		extensions: ["xu"],
		load() {
			return import("./mscgen-D4cBSRMf.js").then((e) => X(e.xu));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "MsGenny",
		extensions: ["msgenny"],
		load() {
			return import("./mscgen-D4cBSRMf.js").then((e) => X(e.msgenny));
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Vue",
		extensions: ["vue"],
		load() {
			return import("./dist-DAIEsnKA.js").then((e) => e.vue());
		}
	}),
	/*@__PURE__*/ I.of({
		name: "Angular Template",
		load() {
			return import("./dist-BXcCXRUm.js").then((e) => e.angular());
		}
	})
], Ds = class {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.diagnostic = n;
	}
}, Os = class e {
	constructor(e, t, n) {
		this.diagnostics = e, this.panel = t, this.selected = n;
	}
	static init(t, n, r) {
		let i = r.facet(Hs).markerFilter;
		i && (t = i(t, r));
		let a = t.slice().sort((e, t) => e.from - t.from || e.to - t.to), o = new E(), s = [], c = 0, l = r.doc.iter(), u = 0, d = r.doc.length;
		for (let e = 0;;) {
			let t = e == a.length ? null : a[e];
			if (!t && !s.length) break;
			let n, r;
			if (s.length) n = c, r = s.reduce((e, t) => Math.min(e, t.to), t && t.from > n ? t.from : 1e8);
			else {
				if (n = t.from, n > d) break;
				r = t.to, s.push(t), e++;
			}
			for (; e < a.length;) {
				let t = a[e];
				if (t.from == n && (t.to > t.from || t.to == n)) s.push(t), e++, r = Math.min(t.to, r);
				else {
					r = Math.min(t.from, r);
					break;
				}
			}
			r = Math.min(r, d);
			let i = !1;
			if (s.some((e) => e.from == n && (e.to == r || r == d)) && (i = n == r, !i && r - n < 10)) {
				let e = n - (u + l.value.length);
				e > 0 && (l.next(e), u = n);
				for (let e = n;;) {
					if (e >= r) {
						i = !0;
						break;
					}
					if (!l.lineBreak && u + l.value.length > e) break;
					e = u + l.value.length, u += l.value.length, l.next();
				}
			}
			let f = $s(s);
			if (i) o.add(n, n, N.widget({
				widget: new Ks(f),
				diagnostics: s.slice()
			}));
			else {
				let e = s.reduce((e, t) => t.markClass ? e + " " + t.markClass : e, "");
				o.add(n, r, N.mark({
					class: "cm-lintRange cm-lintRange-" + f + e,
					diagnostics: s.slice(),
					inclusiveEnd: s.some((e) => e.to > r)
				}));
			}
			if (c = r, c == d) break;
			for (let e = 0; e < s.length; e++) s[e].to <= c && s.splice(e--, 1);
		}
		let f = o.finish();
		return new e(f, n, ks(f));
	}
};
function ks(e, t = null, n = 0) {
	let r = null;
	return e.between(n, 1e9, (e, n, { spec: i }) => {
		if (!(t && i.diagnostics.indexOf(t) < 0)) {
			if (!r) r = new Ds(e, n, t || i.diagnostics[0]);
			else if (i.diagnostics.indexOf(r.diagnostic) < 0) return !1;
			else r = new Ds(r.from, n, r.diagnostic);
		}
	}), r;
}
function As(e, t) {
	let n = t.pos, r = t.end || n, i = e.state.facet(Hs).hideOn(e, n, r);
	if (i != null) return i;
	let a = e.startState.doc.lineAt(t.pos);
	return !!(e.effects.some((e) => e.is(Ms)) || e.changes.touchesRange(a.from, Math.max(a.to, r)));
}
function js(e, t) {
	return e.field(Fs, !1) ? t : t.concat(g.appendConfig.of(tc));
}
var Ms = /*@__PURE__*/ g.define(), Ns = /*@__PURE__*/ g.define(), Ps = /*@__PURE__*/ g.define(), Fs = /*@__PURE__*/ y.define({
	create() {
		return new Os(N.none, null, null);
	},
	update(e, t) {
		if (t.docChanged && e.diagnostics.size) {
			let n = e.diagnostics.map(t.changes), r = null, i = e.panel;
			if (e.selected) {
				let i = t.changes.mapPos(e.selected.from, 1);
				r = ks(n, e.selected.diagnostic, i) || ks(n, null, i);
			}
			!n.size && i && t.state.facet(Hs).autoPanel && (i = null), e = new Os(n, i, r);
		}
		for (let n of t.effects) if (n.is(Ms)) {
			let r = t.state.facet(Hs).autoPanel ? n.value.length ? Js.open : null : e.panel;
			e = Os.init(n.value, r, t.state);
		} else n.is(Ns) ? e = new Os(e.diagnostics, n.value ? Js.open : null, e.selected) : n.is(Ps) && (e = new Os(e.diagnostics, e.panel, n.value));
		return e;
	},
	provide: (e) => [fe.from(e, (e) => e.panel), D.decorations.from(e, (e) => e.diagnostics)]
}), Is = /*@__PURE__*/ N.mark({ class: "cm-lintRange cm-lintRange-active" });
function Ls(e, t, n) {
	let { diagnostics: r } = e.state.field(Fs), i, a = -1, o = -1;
	r.between(t - +(n < 0), t + +(n > 0), (e, r, { spec: s }) => {
		if (t >= e && t <= r && (e == r || (t > e || n > 0) && (t < r || n < 0))) return i = s.diagnostics, a = e, o = r, !1;
	});
	let s = e.state.facet(Hs).tooltipFilter;
	return i && s && (i = s(i, e.state)), i ? {
		pos: a,
		end: o,
		above: !0,
		create() {
			return { dom: Rs(e, i) };
		}
	} : null;
}
function Rs(e, t) {
	return k("ul", { class: "cm-tooltip-lint" }, t.map((t) => Gs(e, t, !1)));
}
var zs = (e) => {
	let t = e.state.field(Fs, !1);
	t && t.panel || e.dispatch({ effects: js(e.state, [Ns.of(!0)]) });
	let n = Me(e, Js.open);
	return n && n.dom.querySelector(".cm-panel-lint ul").focus(), !0;
}, Bs = (e) => {
	let t = e.state.field(Fs, !1);
	return !t || !t.panel ? !1 : (e.dispatch({ effects: Ns.of(!1) }), !0);
}, Vs = [{
	key: "Mod-Shift-m",
	run: zs,
	preventDefault: !0
}, {
	key: "F8",
	run: (e) => {
		let t = e.state.field(Fs, !1);
		if (!t) return !1;
		let n = e.state.selection.main, r = ks(t.diagnostics, null, n.to + 1);
		return !r && (r = ks(t.diagnostics, null, 0), !r || r.from == n.from && r.to == n.to) ? !1 : (e.dispatch({
			selection: {
				anchor: r.from,
				head: r.to
			},
			scrollIntoView: !0
		}), z(e, r.from, 1, {
			tooltip: ec,
			until: (e) => e.docChanged || e.newSelection.main.head < r.from || e.newSelection.main.head > r.to
		}), !0);
	}
}], Hs = /*@__PURE__*/ r.define({ combine(e) {
	return {
		sources: e.map((e) => e.source).filter((e) => e != null),
		...m(e.map((e) => e.config), {
			delay: 750,
			markerFilter: null,
			tooltipFilter: null,
			needsRefresh: null,
			hideOn: () => null
		}, {
			delay: Math.max,
			markerFilter: Us,
			tooltipFilter: Us,
			needsRefresh: (e, t) => e ? t ? (n) => e(n) || t(n) : e : t,
			hideOn: (e, t) => e ? t ? (n, r, i) => e(n, r, i) || t(n, r, i) : e : t,
			autoPanel: (e, t) => e || t
		})
	};
} });
function Us(e, t) {
	return e ? t ? (n, r) => t(e(n, r), r) : e : t;
}
function Ws(e) {
	let t = [];
	if (e) e: for (let { name: n } of e) {
		for (let e = 0; e < n.length; e++) {
			let r = n[e];
			if (/[a-zA-Z]/.test(r) && !t.some((e) => e.toLowerCase() == r.toLowerCase())) {
				t.push(r);
				continue e;
			}
		}
		t.push("");
	}
	return t;
}
function Gs(e, t, n) {
	let r = n ? Ws(t.actions) : [];
	return k("li", { class: "cm-diagnostic cm-diagnostic-" + t.severity }, k("span", { class: "cm-diagnosticText" }, t.renderMessage ? t.renderMessage(e) : t.message), t.actions?.map((n, i) => {
		let a = 0, o = (r) => {
			if (r.preventDefault(), a > Date.now() - 100) return;
			let i = ks(e.state.field(Fs).diagnostics, t);
			i && n.apply(e, i.from, i.to), a = Date.now();
		}, { name: s } = n, c = r[i] ? s.indexOf(r[i]) : -1, l = c < 0 ? s : [
			s.slice(0, c),
			k("u", s.slice(c, c + 1)),
			s.slice(c + 1)
		], u = n.markClass ? " " + n.markClass : "";
		return k("button", {
			type: "button",
			class: "cm-diagnosticAction" + u,
			onclick: o,
			onmousedown: o,
			"aria-label": ` Action: ${s}${c < 0 ? "" : ` (access key "${r[i]})"`}.`
		}, l);
	}), t.source && k("div", { class: "cm-diagnosticSource" }, t.source));
}
var Ks = class extends F {
	constructor(e) {
		super(), this.sev = e;
	}
	eq(e) {
		return e.sev == this.sev;
	}
	toDOM() {
		return k("span", { class: "cm-lintPoint cm-lintPoint-" + this.sev });
	}
}, qs = class {
	constructor(e, t) {
		this.diagnostic = t, this.id = "item_" + Math.floor(Math.random() * 0xffffffff).toString(16), this.dom = Gs(e, t, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option");
	}
}, Js = class e {
	constructor(e) {
		this.view = e, this.items = [];
		let t = (t) => {
			if (!(t.ctrlKey || t.altKey || t.metaKey)) {
				if (t.keyCode == 27) Bs(this.view), this.view.focus();
				else if (t.keyCode == 38 || t.keyCode == 33) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
				else if (t.keyCode == 40 || t.keyCode == 34) this.moveSelection((this.selectedIndex + 1) % this.items.length);
				else if (t.keyCode == 36) this.moveSelection(0);
				else if (t.keyCode == 35) this.moveSelection(this.items.length - 1);
				else if (t.keyCode == 13) this.view.focus();
				else if (t.keyCode >= 65 && t.keyCode <= 90 && this.selectedIndex >= 0) {
					let { diagnostic: n } = this.items[this.selectedIndex], r = Ws(n.actions);
					for (let i = 0; i < r.length; i++) if (r[i].toUpperCase().charCodeAt(0) == t.keyCode) {
						let t = ks(this.view.state.field(Fs).diagnostics, n);
						t && n.actions[i].apply(e, t.from, t.to);
					}
				} else return;
				t.preventDefault();
			}
		}, n = (e) => {
			for (let t = 0; t < this.items.length; t++) this.items[t].dom.contains(e.target) && this.moveSelection(t);
		};
		this.list = k("ul", {
			tabIndex: 0,
			role: "listbox",
			"aria-label": this.view.state.phrase("Diagnostics"),
			onkeydown: t,
			onclick: n
		}), this.dom = k("div", { class: "cm-panel-lint" }, this.list, k("button", {
			type: "button",
			name: "close",
			"aria-label": this.view.state.phrase("close"),
			onclick: () => Bs(this.view)
		}, "×")), this.update();
	}
	get selectedIndex() {
		let e = this.view.state.field(Fs).selected;
		if (!e) return -1;
		for (let t = 0; t < this.items.length; t++) if (this.items[t].diagnostic == e.diagnostic) return t;
		return -1;
	}
	update() {
		let { diagnostics: e, selected: t } = this.view.state.field(Fs), n = 0, r = !1, i = null, a = /* @__PURE__ */ new Set();
		for (e.between(0, this.view.state.doc.length, (e, o, { spec: s }) => {
			for (let e of s.diagnostics) {
				if (a.has(e)) continue;
				a.add(e);
				let o = -1, s;
				for (let t = n; t < this.items.length; t++) if (this.items[t].diagnostic == e) {
					o = t;
					break;
				}
				o < 0 ? (s = new qs(this.view, e), this.items.splice(n, 0, s), r = !0) : (s = this.items[o], o > n && (this.items.splice(n, o - n), r = !0)), t && s.diagnostic == t.diagnostic ? s.dom.hasAttribute("aria-selected") || (s.dom.setAttribute("aria-selected", "true"), i = s) : s.dom.hasAttribute("aria-selected") && s.dom.removeAttribute("aria-selected"), n++;
			}
		}); n < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0);) r = !0, this.items.pop();
		this.items.length == 0 && (this.items.push(new qs(this.view, {
			from: -1,
			to: -1,
			severity: "info",
			message: this.view.state.phrase("No diagnostics")
		})), r = !0), i ? (this.list.setAttribute("aria-activedescendant", i.id), this.view.requestMeasure({
			key: this,
			read: () => ({
				sel: i.dom.getBoundingClientRect(),
				panel: this.list.getBoundingClientRect()
			}),
			write: ({ sel: e, panel: t }) => {
				let n = t.height / this.list.offsetHeight;
				e.top < t.top ? this.list.scrollTop -= (t.top - e.top) / n : e.bottom > t.bottom && (this.list.scrollTop += (e.bottom - t.bottom) / n);
			}
		})) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), r && this.sync();
	}
	sync() {
		let e = this.list.firstChild;
		function t() {
			let t = e;
			e = t.nextSibling, t.remove();
		}
		for (let n of this.items) if (n.dom.parentNode == this.list) {
			for (; e != n.dom;) t();
			e = n.dom.nextSibling;
		} else this.list.insertBefore(n.dom, e);
		for (; e;) t();
	}
	moveSelection(e) {
		if (this.selectedIndex < 0) return;
		let t = ks(this.view.state.field(Fs).diagnostics, this.items[e].diagnostic);
		t && this.view.dispatch({
			selection: {
				anchor: t.from,
				head: t.to
			},
			scrollIntoView: !0,
			effects: Ps.of(t)
		});
	}
	static open(t) {
		return new e(t);
	}
};
function Ys(e, t = "viewBox=\"0 0 40 40\"") {
	return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${t}>${encodeURIComponent(e)}</svg>')`;
}
function Xs(e) {
	return Ys(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${e}" fill="none" stroke-width=".7"/>`, "width=\"6\" height=\"3\"");
}
var Zs = /*@__PURE__*/ D.baseTheme({
	".cm-diagnostic": {
		padding: "3px 6px 3px 8px",
		marginLeft: "-1px",
		display: "block",
		whiteSpace: "pre-wrap"
	},
	".cm-diagnostic-error": { borderLeft: "5px solid #d11" },
	".cm-diagnostic-warning": { borderLeft: "5px solid orange" },
	".cm-diagnostic-info": { borderLeft: "5px solid #999" },
	".cm-diagnostic-hint": { borderLeft: "5px solid #66d" },
	".cm-diagnosticAction": {
		font: "inherit",
		border: "none",
		padding: "2px 4px",
		backgroundColor: "#444",
		color: "white",
		borderRadius: "3px",
		marginLeft: "8px",
		cursor: "pointer"
	},
	".cm-diagnosticSource": {
		fontSize: "70%",
		opacity: .7
	},
	".cm-lintRange": {
		backgroundPosition: "left bottom",
		backgroundRepeat: "repeat-x",
		paddingBottom: "0.7px"
	},
	".cm-lintRange-error": { backgroundImage: /*@__PURE__*/ Xs("#f11") },
	".cm-lintRange-warning": { backgroundImage: /*@__PURE__*/ Xs("orange") },
	".cm-lintRange-info": { backgroundImage: /*@__PURE__*/ Xs("#999") },
	".cm-lintRange-hint": { backgroundImage: /*@__PURE__*/ Xs("#66d") },
	".cm-lintRange-active": { backgroundColor: "#ffdd9980" },
	".cm-tooltip-lint": {
		padding: 0,
		margin: 0
	},
	".cm-lintPoint": {
		position: "relative",
		"&:after": {
			content: "\"\"",
			position: "absolute",
			bottom: 0,
			left: "-2px",
			borderLeft: "3px solid transparent",
			borderRight: "3px solid transparent",
			borderBottom: "4px solid #d11"
		}
	},
	".cm-lintPoint-warning": { "&:after": { borderBottomColor: "orange" } },
	".cm-lintPoint-info": { "&:after": { borderBottomColor: "#999" } },
	".cm-lintPoint-hint": { "&:after": { borderBottomColor: "#66d" } },
	".cm-panel.cm-panel-lint": {
		position: "relative",
		"& ul": {
			maxHeight: "100px",
			overflowY: "auto",
			"& [aria-selected]": {
				backgroundColor: "#ddd",
				"& u": { textDecoration: "underline" }
			},
			"&:focus [aria-selected]": {
				background_fallback: "#bdf",
				backgroundColor: "Highlight",
				color_fallback: "white",
				color: "HighlightText"
			},
			"& u": { textDecoration: "none" },
			padding: 0,
			margin: 0
		},
		"& [name=close]": {
			position: "absolute",
			top: "0",
			right: "2px",
			background: "inherit",
			border: "none",
			font: "inherit",
			padding: 0,
			margin: 0
		}
	},
	"&dark .cm-lintRange-active": { backgroundColor: "#86714a80" },
	"&dark .cm-panel.cm-panel-lint ul": { "& [aria-selected]": { backgroundColor: "#2e343e" } }
});
function Qs(e) {
	return e == "error" ? 4 : e == "warning" ? 3 : e == "info" ? 2 : 1;
}
function $s(e) {
	let t = "hint", n = 1;
	for (let r of e) {
		let e = Qs(r.severity);
		e > n && (n = e, t = r.severity);
	}
	return t;
}
var ec = /*@__PURE__*/ ke(Ls, { hideOn: As }), tc = [
	Fs,
	/*@__PURE__*/ D.decorations.compute([Fs], (e) => {
		let { selected: t, panel: n } = e.field(Fs);
		return !t || !n || t.from == t.to ? N.none : N.set([Is.range(t.from, t.to)]);
	}),
	ec,
	Zs
], nc = [
	ye(),
	B(),
	he(),
	yn(),
	te(),
	je(),
	be(),
	we.allowMultipleSelections.of(!0),
	n(),
	h(ve, { fallback: !0 }),
	R(),
	Ue(),
	Ve(),
	le(),
	De(),
	Te(),
	st(),
	Ee.of([
		...Be,
		...Ei,
		...Jt,
		...Rn,
		...Pe,
		...He,
		...Vs
	])
], rc = "#e5c07b", ic = "#e06c75", ac = "#56b6c2", oc = "#ffffff", sc = "#abb2bf", cc = "#7d8799", lc = "#61afef", uc = "#98c379", dc = "#d19a66", fc = "#c678dd", pc = "#21252b", mc = "#2c313a", hc = "#282c34", gc = "#353a42", _c = "#3E4451", vc = "#528bff", yc = /*@__PURE__*/ D.theme({
	"&": {
		color: sc,
		backgroundColor: hc
	},
	".cm-content": { caretColor: vc },
	".cm-cursor, .cm-dropCursor": { borderLeftColor: vc },
	"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": { backgroundColor: _c },
	".cm-panels": {
		backgroundColor: pc,
		color: sc
	},
	".cm-panels.cm-panels-top": { borderBottom: "2px solid black" },
	".cm-panels.cm-panels-bottom": { borderTop: "2px solid black" },
	".cm-searchMatch": {
		backgroundColor: "#72a1ff59",
		outline: "1px solid #457dff"
	},
	".cm-searchMatch.cm-searchMatch-selected": { backgroundColor: "#6199ff2f" },
	".cm-activeLine": { backgroundColor: "#6699ff0b" },
	".cm-selectionMatch": { backgroundColor: "#aafe661a" },
	"&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": { backgroundColor: "#bad0f847" },
	".cm-gutters": {
		backgroundColor: hc,
		color: cc,
		border: "none"
	},
	".cm-activeLineGutter": { backgroundColor: mc },
	".cm-foldPlaceholder": {
		backgroundColor: "transparent",
		border: "none",
		color: "#ddd"
	},
	".cm-tooltip": {
		border: "none",
		backgroundColor: gc
	},
	".cm-tooltip .cm-tooltip-arrow:before": {
		borderTopColor: "transparent",
		borderBottomColor: "transparent"
	},
	".cm-tooltip .cm-tooltip-arrow:after": {
		borderTopColor: gc,
		borderBottomColor: gc
	},
	".cm-tooltip-autocomplete": { "& > ul > li[aria-selected]": {
		backgroundColor: mc,
		color: sc
	} }
}, { dark: !0 }), bc = /*@__PURE__*/ ue.define([
	{
		tag: j.keyword,
		color: fc
	},
	{
		tag: [
			j.name,
			j.deleted,
			j.character,
			j.propertyName,
			j.macroName
		],
		color: ic
	},
	{
		tag: [/*@__PURE__*/ j.function(j.variableName), j.labelName],
		color: lc
	},
	{
		tag: [
			j.color,
			/*@__PURE__*/ j.constant(j.name),
			/*@__PURE__*/ j.standard(j.name)
		],
		color: dc
	},
	{
		tag: [/*@__PURE__*/ j.definition(j.name), j.separator],
		color: sc
	},
	{
		tag: [
			j.typeName,
			j.className,
			j.number,
			j.changed,
			j.annotation,
			j.modifier,
			j.self,
			j.namespace
		],
		color: rc
	},
	{
		tag: [
			j.operator,
			j.operatorKeyword,
			j.url,
			j.escape,
			j.regexp,
			j.link,
			/*@__PURE__*/ j.special(j.string)
		],
		color: ac
	},
	{
		tag: [j.meta, j.comment],
		color: cc
	},
	{
		tag: j.strong,
		fontWeight: "bold"
	},
	{
		tag: j.emphasis,
		fontStyle: "italic"
	},
	{
		tag: j.strikethrough,
		textDecoration: "line-through"
	},
	{
		tag: j.link,
		color: cc,
		textDecoration: "underline"
	},
	{
		tag: j.heading,
		fontWeight: "bold",
		color: ic
	},
	{
		tag: [
			j.atom,
			j.bool,
			/*@__PURE__*/ j.special(j.variableName)
		],
		color: dc
	},
	{
		tag: [
			j.processingInstruction,
			j.string,
			j.inserted
		],
		color: uc
	},
	{
		tag: j.invalid,
		color: oc
	}
]), xc = [yc, /*@__PURE__*/ h(bc)];
// src/util.ts
function Sc(e) {
	let t = [
		0x428a2f98,
		0x71374491,
		0xb5c0fbcf,
		0xe9b5dba5,
		961987163,
		0x59f111f1,
		0x923f82a4,
		0xab1c5ed5,
		0xd807aa98,
		310598401,
		607225278,
		0x550c7dc3,
		0x72be5d74,
		0x80deb1fe,
		0x9bdc06a7,
		0xc19bf174,
		0xe49b69c1,
		0xefbe4786,
		0xfc19dc6,
		604807628,
		770255983,
		0x4a7484aa,
		0x5cb0a9dc,
		0x76f988da,
		0x983e5152,
		0xa831c66d,
		0xb00327c8,
		0xbf597fc7,
		0xc6e00bf3,
		0xd5a79147,
		0x6ca6351,
		338241895,
		666307205,
		773529912,
		0x4d2c6dfc,
		0x53380d13,
		0x650a7354,
		0x766a0abb,
		0x81c2c92e,
		0x92722c85,
		0xa2bfe8a1,
		0xa81a664b,
		0xc24b8b70,
		0xc76c51a3,
		0xd192e819,
		0xd6990624,
		0xf40e3585,
		275423344,
		430227734,
		506948616,
		659060556,
		883997877,
		958139571,
		0x4ed8aa4a,
		0x5b9cca4f,
		0x682e6ff3,
		0x748f82ee,
		0x78a5636f,
		0x84c87814,
		0x8cc70208,
		0x90befffa,
		0xa4506ceb,
		0xbef9a3f7,
		0xc67178f2
	], n = [];
	for (let t = 0; t < e.length; t++) {
		let r = e.charCodeAt(t);
		r < 128 ? n.push(r) : r < 2048 ? n.push(192 | r >> 6, 128 | r & 63) : n.push(224 | r >> 12, 128 | r >> 6 & 63, 128 | r & 63);
	}
	let r = n.length * 8;
	for (n.push(128); n.length % 64 != 56;) n.push(0);
	for (let e = 56; e >= 0; e -= 8) n.push(r / 2 ** e & 255);
	let i = 0x6a09e667, a = 0xbb67ae85, o = 0x3c6ef372, s = 0xa54ff53a, c = 0x510e527f, l = 0x9b05688c, u = 528734635, d = 0x5be0cd19;
	for (let e = 0; e < n.length; e += 64) {
		let r = Array(64);
		for (let t = 0; t < 16; t++) r[t] = n[e + t * 4] << 24 | n[e + t * 4 + 1] << 16 | n[e + t * 4 + 2] << 8 | n[e + t * 4 + 3];
		for (let e = 16; e < 64; e++) {
			let t = (r[e - 15] >>> 7 | r[e - 15] << 25) ^ (r[e - 15] >>> 18 | r[e - 15] << 14) ^ r[e - 15] >>> 3, n = (r[e - 2] >>> 17 | r[e - 2] << 15) ^ (r[e - 2] >>> 19 | r[e - 2] << 13) ^ r[e - 2] >>> 10;
			r[e] = r[e - 16] + t + r[e - 7] + n | 0;
		}
		let f = i, p = a, m = o, h = s, g = c, _ = l, v = u, y = d;
		for (let e = 0; e < 64; e++) {
			let n = (g >>> 6 | g << 26) ^ (g >>> 11 | g << 21) ^ (g >>> 25 | g << 7), i = g & _ ^ ~g & v | 0, a = y + n + i + t[e] + r[e] | 0, o = ((f >>> 2 | f << 30) ^ (f >>> 13 | f << 19) ^ (f >>> 22 | f << 10)) + (f & p ^ f & m ^ p & m | 0) | 0;
			y = v, v = _, _ = g, g = h + a | 0, h = m, m = p, p = f, f = a + o | 0;
		}
		i = i + f | 0, a = a + p | 0, o = o + m | 0, s = s + h | 0, c = c + g | 0, l = l + _ | 0, u = u + v | 0, d = d + y | 0;
	}
	return [
		i,
		a,
		o,
		s,
		c,
		l,
		u,
		d
	].map((e) => ("00000000" + (e >>> 0).toString(16)).slice(-8)).join("");
}
function Cc(e) {
	return Sc(e).slice(0, 8);
}
// src/prefs.ts
var wc = "veditor_vim_mode";
function Tc(e) {
	return localStorage.getItem(wc) === "true";
}
function Ec(e, t) {
	localStorage.setItem(wc, String(t));
}
function Dc(e) {
	return `${e}_line_wrap`;
}
function Oc(e) {
	return localStorage.getItem(Dc(e)) !== "false";
}
function kc(e, t) {
	localStorage.setItem(Dc(e), String(t));
}
var Ac = "veditor_autosave_ms";
function jc() {
	let e = localStorage.getItem(Ac);
	return e === null ? 5e3 : parseInt(e, 10) || 0;
}
function Mc(e) {
	return `${e}_list`;
}
function Nc(e) {
	return localStorage.getItem(Mc(e)) === "true";
}
function Pc(e, t) {
	localStorage.setItem(Mc(e), String(t));
}
// src/links.ts
var Fc = /\[[^\]\n]*\]\((https?:\/\/[^\s)]+)\)|https?:\/\/[^\s)\]>]+/g, Ic = /[.,;:!?'"]+$/;
function Lc(e) {
	let t = [];
	Fc.lastIndex = 0;
	let n;
	for (; (n = Fc.exec(e)) !== null;) if (n[1]) t.push({
		from: n.index,
		to: n.index + n[0].length,
		url: n[1]
	});
	else {
		let e = n[0].replace(Ic, "");
		t.push({
			from: n.index,
			to: n.index + e.length,
			url: e
		});
	}
	return t;
}
function Rc(e, t, n) {
	let r = Lc(e);
	for (let e of r) if (t >= e.from && t < e.to || !n && e.from >= t) return e.url;
	return n || r.length === 0 ? null : r[0].url;
}
// src/url-decorator.ts
var zc = N.mark({
	class: "veditor-url",
	title: "Ctrl+Click to open"
});
function Bc(e) {
	let t = [];
	for (let n = 1; n <= e.state.doc.lines; n++) {
		let r = e.state.doc.line(n);
		for (let e of Lc(r.text)) t.push(zc.range(r.from + e.from, r.from + e.to));
	}
	return console.log("[url-decorator] Found", t.length, "URLs"), N.set(t, !0);
}
var Vc = t.fromClass(class {
	decorations;
	constructor(e) {
		console.log("[url-decorator] Plugin instantiated"), this.decorations = Bc(e);
	}
	update(e) {
		e.docChanged && (this.decorations = Bc(e.view));
	}
}, { decorations: (e) => e.decorations }), Z = /* @__PURE__ */ new Map(), Hc = null;
function Uc() {
	return Hc;
}
function Wc(e) {
	return Z.get(e);
}
function Gc() {
	return Hc === null ? void 0 : Z.get(Hc);
}
function Kc() {
	return [...Z.entries()].map(([e, t]) => ({
		id: e,
		label: t.label,
		active: e === Hc
	}));
}
function qc(e, t, n, r, i, a) {
	let o = Z.get(e);
	if (o) return o.view !== n && o.view.destroy(), o.view = n, o.savedContent = r, o.label = t, o.callbacks = i, o.compartments = a, o.dirtyNotified = !1, o;
	let s = {
		id: e,
		label: t,
		view: n,
		savedContent: r,
		callbacks: i,
		compartments: a
	};
	return Z.set(e, s), s;
}
function Jc(e) {
	Hc = e;
}
function Yc(e) {
	let t = Z.get(e);
	if (t && t.view.destroy(), Z.delete(e), Hc === e) {
		let e = [...Z.keys()];
		Hc = e.length > 0 ? e[0] : null;
	}
}
function Xc(e) {
	let t = [...Z.keys()];
	return Hc === null || t.length < 2 ? null : t[(t.indexOf(Hc) + e + t.length) % t.length];
}
function Zc() {
	return Xc(1);
}
function Qc() {
	return Xc(-1);
}
function $c() {
	return Z.size;
}
function el(e) {
	let t = [...Z.keys()];
	return e < 1 || e > t.length ? null : t[e - 1];
}
function tl(e) {
	if (Hc === null) return;
	let t = Z.get(Hc);
	t && t.view.dom.parentNode === e && e.removeChild(t.view.dom);
}
function nl(e, t) {
	let n = Z.get(e);
	n && (t.appendChild(n.view.dom), n.view.requestMeasure(), n.view.focus());
}
function rl() {
	for (let e of Z.values()) e.view.destroy();
	Z = /* @__PURE__ */ new Map(), Hc = null;
}
// src/doc-picker.ts
function il(e, t) {
	return new Promise((n) => {
		let r = document.createElement("dialog");
		r.className = "veditor-doc-picker";
		let i = document.createElement("input");
		i.type = "text", i.className = "veditor-doc-picker-filter", i.placeholder = "Filter documents...";
		let a = document.createElement("ul");
		a.className = "veditor-doc-picker-list", r.appendChild(i), r.appendChild(a);
		let o = [...e], s = 0, c = [];
		function l(e, t) {
			let n = e.toLowerCase(), r = t.toLowerCase(), i = 0;
			for (let e = 0; e < n.length && i < r.length; e++) n[e] === r[i] && i++;
			return i === r.length;
		}
		function u(e) {
			return (e.bufferIndex == null ? "   " : `${e.bufferIndex}: `) + e.label;
		}
		function d() {
			a.innerHTML = "", c = [], o.forEach((e, t) => {
				let r = document.createElement("li");
				if (r.className = "veditor-doc-picker-item", t === s && r.classList.add("highlighted"), e.active && r.classList.add("active-buffer"), r.textContent = u(e), e.active) {
					let e = document.createElement("span");
					e.className = "veditor-doc-picker-badge", e.textContent = " %", r.appendChild(e);
				}
				r.addEventListener("click", () => {
					m(), n(e.id);
				}), a.appendChild(r), c.push(r);
			}), c[s]?.scrollIntoView({ block: "nearest" });
		}
		function f() {
			let t = i.value;
			o = t ? e.filter((e) => l(e.label, t)) : [...e], s = Math.min(s, Math.max(0, o.length - 1)), d();
		}
		function p(e) {
			let t = s;
			s = Math.max(0, Math.min(s + e, o.length - 1)), t !== s && (c[t]?.classList.remove("highlighted"), c[s]?.classList.add("highlighted"), c[s]?.scrollIntoView({ block: "nearest" }));
		}
		function m() {
			r.close(), r.remove();
		}
		i.addEventListener("input", () => {
			s = 0, f();
		}), i.addEventListener("keydown", (e) => {
			let t = i.value === "";
			e.key === "ArrowDown" || e.key === "j" && t ? (e.preventDefault(), p(1)) : e.key === "ArrowUp" || e.key === "k" && t ? (e.preventDefault(), p(-1)) : e.key === "Enter" ? (e.preventDefault(), o.length > 0 && (m(), n(o[s].id))) : e.key === "Escape" && (e.preventDefault(), m(), n(null));
		}), r.addEventListener("click", (e) => {
			e.target === r && (m(), n(null));
		}), t.appendChild(r), r.showModal(), i.focus(), f();
	});
}
// src/veditor.ts
var al = "0.48.0", ol = D.domEventHandlers({ click(e, t) {
	if (!e.ctrlKey) return !1;
	let n = t.posAtCoords({
		x: e.clientX,
		y: e.clientY
	});
	if (n == null) return !1;
	let r = t.state.doc.lineAt(n), i = n - r.from, a = Rc(r.text, i, !0);
	return a ? (window.open(a, Cc(a)), e.preventDefault(), !0) : !1;
} }), Q = null, $ = "veditor", sl = null, cl = null, ll = null, ul = null, dl = !1, fl;
function pl() {
	return Gc()?.view ?? null;
}
function ml() {
	return Gc()?.savedContent ?? "";
}
function hl() {
	return Gc()?.callbacks ?? null;
}
function gl() {
	return Gc()?.compartments ?? null;
}
async function _l() {
	let e = Gc();
	return e ? vl(e) : !1;
}
async function vl(e) {
	let t = e.view.state.doc.toString();
	return await e.callbacks.onSave() !== !1 && (e.savedContent = t, e.view.state.doc.toString() === t && (e.dirtyNotified = !1), yl(), !0);
}
function yl() {
	if (!Q) return;
	let e = Vl(ml());
	Q.classList.toggle("veditor-dirty", e);
}
async function bl(e) {
	if (!Q || Uc() === e) return;
	ul !== null && (clearTimeout(ul), ul = null);
	let t = Gc();
	if (t) {
		if (t.view.state.doc.toString() !== t.savedContent && !await vl(t)) return;
		tl(Q);
	}
	Jc(e), nl(e, Q), yl();
	let n = Gc();
	n?.callbacks.onBufferSwitch && n.callbacks.onBufferSwitch(e, n.label);
}
async function xl() {
	let e = hl();
	if (!Q || !e?.onListDocuments) return;
	let t = await e.onListDocuments(), n = Kc(), r = Uc(), i = new Set(n.map((e) => e.id)), a = await il([...n.map((e, t) => ({
		id: e.id,
		label: e.label,
		active: e.id === r,
		bufferIndex: t + 1
	})), ...t.filter((e) => !i.has(e.id)).map((e) => ({
		id: e.id,
		label: e.label,
		active: !1,
		bufferIndex: void 0
	}))], Q);
	if (a === null) {
		pl()?.focus();
		return;
	}
	if (i.has(a)) {
		await bl(a);
		return;
	}
	if (!e.onLoadDocument) return;
	let { content: o, label: s, callbacks: c } = await e.onLoadDocument(a), { view: l, compartments: u } = Pl(o, c);
	qc(a, s, l, o, c, u), await bl(a);
}
function Sl(e) {
	Q && (Q.classList.remove("veditor-vim-normal", "veditor-vim-insert"), e === "insert" || e === "replace" ? Q.classList.add("veditor-vim-insert") : Q.classList.add("veditor-vim-normal"));
}
function Cl(e) {
	let t = Gc();
	if (t?.vimModeListenerAttached) return;
	let n = ha(e);
	n && (n.on("vim-mode-change", (e) => {
		Sl(e.mode);
	}), t && (t.vimModeListenerAttached = !0));
}
function wl(e, t) {
	return Ee.of([
		{
			key: "Escape",
			run: () => {
				let t = hl();
				return t && Dl(!1, e, t), !0;
			}
		},
		{
			key: "Mod-Shift-s",
			run: () => ((async () => {
				if (!await _l()) return;
				let t = hl();
				t && Dl(!1, e, t);
			})(), !0)
		},
		{
			key: "Mod-Shift-w",
			run: () => {
				let e = pl(), n = gl();
				if (!e || !n) return !1;
				let r = !Oc(t);
				return kc(t, r), e.dispatch({ effects: n.wrap.reconfigure(r ? D.lineWrapping : []) }), !0;
			}
		}
	]);
}
function Tl(e) {
	sl && (sl.textContent = `${e ? "VIM" : "CUA"} · v${al}`, sl.title = e ? "Vim mode active — click to switch to standard editing" : "Standard editing — click to switch to Vim mode");
}
function El(e, t) {
	sl?.remove();
	let n = document.createElement("button");
	n.className = "veditor-mode-toggle", n.type = "button", n.addEventListener("click", () => ql()), e.appendChild(n), sl = n, Tl(t);
}
function Dl(e, t, n) {
	e ? n.onQuit() : Vl(ml()) || n.isAppDirty?.() ? (ul !== null && (clearTimeout(ul), ul = null), Ol(t, () => n.onQuit(), async () => {
		await _l() && n.onQuit();
	})) : n.onQuit();
}
function Ol(e, t, n) {
	e.querySelector(".veditor-confirm-bar")?.remove();
	let r = (e, t) => e.slice(0, t) + `<u>${e[t]}</u>` + e.slice(t + 1), i = document.createElement("div");
	i.className = "veditor-confirm-bar", i.innerHTML = `
    <span>Unsaved changes —</span>
    ${n ? `<button class="veditor-confirm-btn veditor-confirm-save">${r("Save & Quit", 0)}</button>` : ""}
    <button class="veditor-confirm-btn veditor-confirm-yes">${r("Discard", 0)}</button>
    <button class="veditor-confirm-btn veditor-confirm-no">${r("Cancel", 0)}</button>
  `, e.prepend(i), dl = !0;
	let a = () => {
		i.remove(), dl = !1, document.removeEventListener("keydown", o, !0);
	}, o = (e) => {
		e.key === "s" && n ? (e.stopPropagation(), e.preventDefault(), a(), n()) : e.key === "d" ? (e.stopPropagation(), e.preventDefault(), a(), t()) : (e.key === "c" || e.key === "Escape") && (e.stopPropagation(), e.preventDefault(), a());
	};
	document.addEventListener("keydown", o, !0), n && i.querySelector(".veditor-confirm-save").addEventListener("click", () => {
		a(), n();
	}), i.querySelector(".veditor-confirm-yes").addEventListener("click", () => {
		a(), t();
	}), i.querySelector(".veditor-confirm-no").addEventListener("click", () => {
		a();
	});
}
var kl = null;
function Al() {
	kl?.remove(), kl = null;
}
function jl(e, t, n) {
	Al();
	let r = document.createElement("div");
	r.className = "veditor-context-menu";
	let i = (e, t, n) => {
		let i = document.createElement("button");
		i.type = "button", i.className = `veditor-context-menu-item ${t}`, i.textContent = e, i.addEventListener("click", () => {
			Al(), n();
		}), r.appendChild(i);
	};
	i("Save & Close", "veditor-cm-save", async () => {
		await _l() && hl()?.onQuit();
	}), i("Save", "veditor-cm-save", () => {
		_l();
	}), i("Close", "veditor-cm-close", () => {
		let e = hl();
		e && Dl(!1, n, e);
	}), i("Cancel", "veditor-cm-cancel", () => {}), document.body.appendChild(r), kl = r;
	let a = Math.min(Math.max(e, 10), window.innerWidth - 180 - 10), o = Math.min(Math.max(t, 10), window.innerHeight - 178 - 10);
	r.style.left = `${a}px`, r.style.top = `${o}px`;
	let s = (e) => {
		r.contains(e.target) || (Al(), document.removeEventListener("pointerdown", s, !0), document.removeEventListener("keydown", c, !0));
	}, c = (e) => {
		e.key === "Escape" && (e.stopPropagation(), Al(), document.removeEventListener("pointerdown", s, !0), document.removeEventListener("keydown", c, !0));
	};
	setTimeout(() => {
		document.addEventListener("pointerdown", s, !0), document.addEventListener("keydown", c, !0);
	}, 0);
}
function Ml(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Nl(e) {
	document.querySelector("dialog.veditor-help")?.remove();
	let t = [
		{
			title: "Ex commands",
			entries: [
				[":w", "Save current buffer"],
				[":q", "Quit (checks unsaved changes)"],
				[":q!", "Force quit without saving"],
				[":wq", "Save and quit"],
				[":cua", "Switch to CUA (standard) editing mode"],
				[":wrap", "Toggle line wrapping"],
				[":list / :nol", "Toggle whitespace character display"],
				[":ls / :buffers", "Open buffer/document picker"],
				[":b N", "Switch to buffer N (1-based)"],
				[":bn", "Next buffer"],
				[":bp", "Previous buffer"],
				[":bd", "Delete current buffer"],
				[":help / :h", "Show this help"]
			]
		},
		{
			title: "Normal mode",
			entries: [
				["u", "Quit buffer (same as :q)"],
				["gx", "Open URL under cursor in new tab"],
				["jk", "Exit insert mode"],
				["Q{reg} / q", "Record a macro into {reg} / stop recording"]
			]
		},
		{
			title: "CUA mode (vim off)",
			entries: [
				["Ctrl+s", "Save"],
				["Ctrl+w", "Quit"],
				["Ctrl+Shift+s", "Save and quit"],
				["Ctrl+Shift+w", "Toggle line wrapping"],
				["Escape", "Quit"]
			]
		},
		{
			title: "Features",
			entries: [
				["Ctrl+click URL", "Open link in new/reused tab"],
				["Two-finger long-press", "Mobile context menu (Save, Close, …)"],
				["Auto-save", "Configurable delay via autoSaveMs option"]
			]
		},
		...e
	], n = "<div class=\"veditor-help-header\">veditor help <span class=\"veditor-help-hint\">j/k scroll · q, Esc, or Enter to close</span></div>";
	for (let e of t) {
		n += `<div class="veditor-help-section"><div class="veditor-help-title">${Ml(e.title)}</div>`;
		for (let [t, r] of e.entries) n += `<div class="veditor-help-row"><span class="veditor-help-key">${Ml(t)}</span><span class="veditor-help-desc">${Ml(r)}</span></div>`;
		n += "</div>";
	}
	let r = document.createElement("dialog");
	r.className = "veditor-help", r.innerHTML = n;
	let i = () => {
		r.close(), r.remove(), pl()?.focus();
	};
	r.addEventListener("cancel", (e) => {
		e.preventDefault(), i();
	}), r.addEventListener("keydown", (e) => {
		e.key === "q" || e.key === "Enter" ? (e.preventDefault(), i()) : e.key === "j" ? (e.preventDefault(), r.scrollBy(0, 40)) : e.key === "k" && (e.preventDefault(), r.scrollBy(0, -40));
	}), r.addEventListener("click", (e) => {
		e.target === r && i();
	}), document.body.appendChild(r), r.showModal();
}
function Pl(e, t) {
	let n = $, r = fl?.clickableLinks ?? !0, i = fl?.autoSaveMs ?? 0, a = Tc(n), o = Q, s = {
		vim: new c(),
		cua: new c(),
		wrap: new c(),
		list: new c()
	}, l = wl(o, n), u = [
		s.vim.of(a ? ma() : []),
		s.cua.of(a ? [] : l),
		nc,
		vs({ codeLanguages: Es }),
		xc,
		Vc,
		Ee.of([
			{
				key: "Tab",
				run: xi
			},
			{
				key: "Shift-Tab",
				run: Si
			},
			{
				key: "Mod-s",
				run: () => (_l(), !0)
			},
			{
				key: "Mod-w",
				run: () => {
					let e = hl();
					return e && Q && Dl(!1, Q, e), !0;
				}
			}
		]),
		s.wrap.of(Oc(n) ? D.lineWrapping : []),
		s.list.of(Nc(n) ? _e() : []),
		D.theme({
			"&": { height: "100%" },
			".cm-scroller": { overflow: "auto" },
			".cm-vim-panel": {
				background: "#45475a",
				color: "#cdd6f4",
				padding: "2px 6px",
				fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
				fontSize: "14px"
			},
			".cm-vim-panel input": {
				background: "transparent",
				border: "none",
				outline: "none",
				color: "#cdd6f4",
				fontFamily: "inherit",
				fontSize: "inherit"
			}
		})
	];
	u.push(D.updateListener.of((e) => {
		if (e.docChanged) {
			yl();
			let t = Gc(), n = t && t.view === e.view ? t : void 0, r = !n || e.state.doc.toString() !== n.savedContent;
			n && (n.callbacks.onChange?.(), r && !n.dirtyNotified ? (n.dirtyNotified = !0, n.callbacks.onDirty?.()) : r || (n.dirtyNotified = !1)), r && i > 0 && e.view.dom.parentNode && !dl && (ul !== null && clearTimeout(ul), ul = setTimeout(() => {
				_l();
			}, i));
		}
	})), r && u.push(ol), fl?.extensions && u.push(...fl.extensions);
	let d = we.create({
		doc: e,
		extensions: u
	}), f = new D({ state: d });
	return a && Cl(f), {
		view: f,
		compartments: s
	};
}
var Fl = !1;
function Il() {
	if (!Fl) {
		Fl = !0, q.defineEx("w", "w", () => {
			_l();
		}), q.defineEx("q", "q", (e, t) => {
			let n = hl();
			n && Q && Dl(t?.bang ?? !1, Q, n);
		}), q.defineEx("wq", "wq", async () => {
			if (!await _l()) return;
			let e = hl();
			e && Q && Dl(!1, Q, e);
		}), q.defineEx("cua", "cua", () => {
			Tc($) && setTimeout(() => ql(), 0);
		}), q.defineEx("wrap", "wrap", () => {
			let e = pl(), t = gl();
			if (!e || !t) return;
			let n = !Oc($);
			kc($, n), e.dispatch({ effects: t.wrap.reconfigure(n ? D.lineWrapping : []) });
		}), q.defineEx("list", "list", () => {
			let e = pl(), t = gl();
			if (!e || !t) return;
			let n = !Nc($);
			Pc($, n), e.dispatch({ effects: t.list.reconfigure(n ? _e() : []) });
		}), q.defineEx("nolist", "nol", () => {
			let e = pl(), t = gl();
			e && t && (Pc($, !1), e.dispatch({ effects: t.list.reconfigure([]) }));
		}), q.defineEx("ls", "ls", () => {
			xl();
		}), q.defineEx("buffers", "buffers", () => {
			xl();
		}), q.defineEx("b", "b", (e, t) => {
			let n = (t?.argString ?? "").trim();
			if (!n) return;
			let r = parseInt(n, 10);
			if (!isNaN(r)) {
				let e = el(r);
				e !== null && bl(e);
			}
		}), q.defineEx("bn", "bn", () => {
			let e = Zc();
			e && bl(e);
		}), q.defineEx("bp", "bp", () => {
			let e = Qc();
			e && bl(e);
		}), q.defineEx("bd", "bd", () => {
			let e = Uc();
			if (!e || $c() <= 1) return;
			let t = Zc() || Qc();
			t && bl(t).then(() => {
				Yc(e);
			});
		}), q.defineEx("help", "h", () => {
			Nl(fl?.helpSections ?? []);
		}), q.map("jk", "<Esc>", "insert"), q.setOption("insertModeEscKeysTimeout", 750), q.defineAction("veditor_quit", () => {
			let e = hl();
			e && Q && Dl(!1, Q, e);
		}), q.mapCommand("u", "action", "veditor_quit", {}, { context: "normal" }), q.defineAction("veditor_gx", () => {
			let e = pl();
			if (!e) return;
			let t = e.state.selection.main.head, n = e.state.doc.lineAt(t), r = t - n.from, i = Rc(n.text, r);
			i && window.open(i, Cc(i));
		}), q.mapCommand("gx", "action", "veditor_gx", {}, { context: "normal" }), q.defineAction("veditor_nop", () => {});
		for (let e of ["normal", "visual"]) q.mapCommand("Q<register>", "action", "enterMacroRecordMode", {}, { context: e }), q.mapCommand("q", "action", "veditor_nop", {}, { context: e });
	}
}
function Ll(e, t, n, r) {
	Wl(), Q = e, fl = r, e.classList.add("veditor-dirty-aware"), e.classList.remove("veditor-dirty");
	let i = r?.storagePrefix ?? "veditor";
	$ = i;
	let a = Tc(i);
	if (Il(), r?.exCommands) for (let [e, t] of Object.entries(r.exCommands)) q.defineEx(e, e, t);
	if (r?.normalMappings) for (let [e, t] of Object.entries(r.normalMappings)) {
		let n = `veditor_${e}`;
		q.defineAction(n, t), q.mapCommand(e, "action", n, {}, { context: "normal" });
	}
	let o = q.getRegisterController(), s = o.pushText.bind(o);
	o.pushText = (e, t, n, r, i) => {
		s(e, t, n, r, i), e !== "_" && navigator.clipboard.writeText(n).catch(() => {
			window.postMessage({
				type: "barouse:clipboard-write",
				text: n
			}, "*");
		});
	};
	let { view: c, compartments: l } = Pl(t, n);
	e.appendChild(c.dom), rl();
	let u = r?.initialBufferId ?? "__initial__";
	qc(u, r?.initialBufferLabel ?? "untitled", c, t, n, l), Jc(u), a && e.classList.add("veditor-vim-normal"), ll = new AbortController();
	let d = { signal: ll.signal };
	function f() {
		return new Promise((e) => {
			let t = setTimeout(() => {
				window.removeEventListener("message", n), e(null);
			}, 300);
			function n(r) {
				r.data?.type === "barouse:clipboard-read-result" && (clearTimeout(t), window.removeEventListener("message", n), e(r.data.text ?? null));
			}
			window.addEventListener("message", n), window.postMessage({ type: "barouse:clipboard-read" }, "*");
		});
	}
	e.addEventListener("keydown", (t) => {
		if (t.key !== "p" && t.key !== "P" || !Tc($) || !e.classList.contains("veditor-vim-normal")) return;
		let n = pl();
		if (!n || t.target?.tagName === "INPUT") return;
		t.preventDefault(), t.stopPropagation();
		let r = ha(n), i = t.key;
		navigator.clipboard.readText().then((e) => {
			e && o.unnamedRegister.setText(e);
		}).catch(() => f().then((e) => {
			e && o.unnamedRegister.setText(e);
		})).finally(() => {
			q.handleKey(r, i, "user");
		});
	}, {
		capture: !0,
		...d
	}), e.addEventListener("keydown", (e) => {
		Tc($) && (e.ctrlKey || e.metaKey) && e.key === "v" && e.stopPropagation();
	}, {
		capture: !0,
		...d
	}), c.contentDOM.addEventListener("paste", (e) => {
		if (!Tc($)) return;
		let t = e.clipboardData?.getData("text/plain");
		t && o.unnamedRegister.setText(t);
	}, d), cl = new AbortController(), window.addEventListener("beforeunload", (e) => {
		Vl(ml()) && (e.preventDefault(), e.returnValue = "");
	}, { signal: cl.signal }), El(e, a);
	let p = d, m = !1, h = 0, g = 0, _ = null;
	return e.addEventListener("touchstart", (e) => {
		e.touches.length === 2 ? (_ = [
			e.touches[0].clientX,
			e.touches[0].clientY,
			e.touches[1].clientX,
			e.touches[1].clientY
		], h = (e.touches[0].clientX + e.touches[1].clientX) / 2, g = (e.touches[0].clientY + e.touches[1].clientY) / 2, m = !0) : (m = !1, _ = null);
	}, p), e.addEventListener("touchmove", (e) => {
		if (!m || !_ || e.touches.length < 2) {
			m = !1;
			return;
		}
		let [t, n, r, i] = _;
		(Math.abs(e.touches[0].clientX - t) > 15 || Math.abs(e.touches[0].clientY - n) > 15 || Math.abs(e.touches[1].clientX - r) > 15 || Math.abs(e.touches[1].clientY - i) > 15) && (m = !1);
	}, p), e.addEventListener("touchend", (t) => {
		m && t.touches.length === 0 && (m = !1, jl(h, g, e));
	}, p), e.addEventListener("touchcancel", () => {
		m = !1, _ = null;
	}, p), c.focus(), c;
}
function Rl(e) {
	let t = pl();
	if (!t) return;
	let { from: n, to: r } = t.state.selection.main;
	t.dispatch({
		changes: {
			from: n,
			to: r,
			insert: e
		},
		selection: { anchor: n + e.length }
	});
}
function zl(e) {
	let t = pl();
	if (!t) return;
	let n = t.state.doc.lineAt(t.state.selection.main.head), r = n.text.trim() === "", i = r ? e : "\n" + e, a = r ? n.from : n.to;
	t.dispatch({
		changes: {
			from: a,
			to: a,
			insert: i
		},
		selection: { anchor: a + i.length }
	}), t.focus();
}
function Bl() {
	let e = pl();
	return e ? e.state.doc.toString() : "";
}
function Vl(e) {
	return Bl() !== e;
}
function Hl(e, t) {
	let n = t?.bufferId ? Wc(t.bufferId) : Gc();
	if (!n) return;
	let { view: r } = n, i = t?.markSaved ?? !0;
	i && (n.savedContent = e, n.dirtyNotified = !1), r.dispatch({
		changes: {
			from: 0,
			to: r.state.doc.length,
			insert: e
		},
		selection: { anchor: Math.min(r.state.selection.main.head, e.length) },
		annotations: ze.addToHistory.of(!i)
	}), yl();
}
function Ul() {
	pl()?.focus();
}
function Wl() {
	rl(), sl &&= (sl.remove(), null), Q &&= (Q.classList.remove("veditor-dirty", "veditor-dirty-aware", "veditor-vim-normal", "veditor-vim-insert"), null), cl &&= (cl.abort(), null), ll &&= (ll.abort(), null), ul !== null && (clearTimeout(ul), ul = null), Al(), fl = void 0;
}
function Gl() {
	let e = pl();
	e && Tc($) && e.contentDOM.dispatchEvent(new KeyboardEvent("keydown", {
		key: "Escape",
		code: "Escape",
		bubbles: !0
	}));
}
function Kl(e) {
	let t = pl();
	if (!t || !Tc($)) return;
	let n = ha(t);
	n && q.handleEx(n, e);
}
function ql() {
	let e = pl(), t = gl();
	if (!e || !t) return Tc($);
	let n = !Tc($);
	Ec($, n);
	let r = Q ? wl(Q, $) : [];
	return e.dispatch({ effects: [t.vim.reconfigure(n ? ma() : []), t.cua.reconfigure(n ? [] : r)] }), Tl(n), n ? (Q?.classList.add("veditor-vim-normal"), Q?.classList.remove("veditor-vim-insert"), Cl(e)) : Q?.classList.remove("veditor-vim-normal", "veditor-vim-insert"), e.focus(), n;
}
function Jl() {
	return Tc($);
}
async function Yl() {
	return _l();
}
function Xl(e) {
	let t = hl();
	t && Q && Dl(e ?? !1, Q, t);
}
// src/vim-input.ts
function Zl(e, t) {
	let n = document.createElement("div");
	n.className = "vim-input", e.appendChild(n);
	let r = t?.storagePrefix ?? "veditor", i = Tc(r), a = new c(), o = D.updateListener.of((e) => {
		e.docChanged && t?.onChange?.(e.state.doc.toString());
	}), s = we.transactionFilter.of((e) => e.newDoc.lines > 1 ? {
		...e,
		changes: void 0
	} : e);
	q.map("jk", "<Esc>", "insert"), q.setOption("insertModeEscKeysTimeout", 750);
	let l = [
		a.of(i ? ma() : []),
		xc,
		o,
		s,
		D.theme({
			"&": {
				height: "auto",
				maxHeight: "1.8em",
				overflow: "hidden"
			},
			".cm-scroller": {
				overflow: "hidden",
				lineHeight: "1.6"
			},
			".cm-content": { padding: "2px 4px" },
			".cm-gutters": { display: "none" },
			".cm-vim-panel": {
				background: "#45475a",
				color: "#cdd6f4",
				padding: "1px 4px",
				fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
				fontSize: "13px"
			},
			".cm-vim-panel input": {
				background: "transparent",
				border: "none",
				outline: "none",
				color: "#cdd6f4",
				fontFamily: "inherit",
				fontSize: "inherit"
			},
			".cm-activeLine": { backgroundColor: "transparent" },
			".cm-activeLineGutter": { backgroundColor: "transparent" },
			"&.cm-focused": { outline: "none" }
		})
	];
	t?.extensions && l.push(...t.extensions);
	let u = we.create({
		doc: t?.value ?? "",
		extensions: l
	}), d = new D({
		state: u,
		parent: n
	});
	return d.dom.addEventListener("keydown", (e) => {
		e.key === "Enter" && t?.onEnter ? (e.preventDefault(), e.stopImmediatePropagation(), t.onEnter()) : e.key === "Escape" && t?.onEscape && (e.preventDefault(), e.stopImmediatePropagation(), t.onEscape());
	}, { capture: !0 }), {
		getValue() {
			return d.state.doc.toString();
		},
		setValue(e) {
			d.dispatch({ changes: {
				from: 0,
				to: d.state.doc.length,
				insert: e
			} });
		},
		focus() {
			if (d.focus(), t?.initialInsert && Tc(r)) {
				let e = ha(d);
				e && q.handleKey(e, "i", "mapping");
			}
		},
		destroy() {
			d.destroy(), n.remove();
		},
		dom: n
	};
}
// src/logging.ts
var Ql = "_app_debug_logs";
function $l() {
	try {
		let e = localStorage.getItem(Ql);
		return e ? JSON.parse(e) : [];
	} catch {
		return [];
	}
}
function eu(e) {
	try {
		let t = e.slice(-1e3);
		localStorage.setItem(Ql, JSON.stringify(t));
	} catch {}
}
function tu(e, t) {
	let n = {
		timestamp: (/* @__PURE__ */ new Date()).toISOString(),
		level: e,
		message: t
	}, r = $l();
	r.push(n), eu(r), console[e === "warn" ? "warn" : e === "error" ? "error" : "log"](`[${e.toUpperCase()}] ${t}`);
}
function nu(e) {
	tu("error", e);
}
function ru(e) {
	tu("warn", e);
}
function iu(e) {
	tu("info", e);
}
function au(e) {
	tu("debug", e);
}
function ou() {
	let e = $l();
	return e.length === 0 ? "(no logs)" : e.map((e) => `[${new Date(e.timestamp).toLocaleTimeString()}] ${e.level.toUpperCase()}: ${e.message}`).join("\n");
}
function su() {
	try {
		localStorage.removeItem(Ql);
	} catch {}
}
function cu() {
	let e = document.createElement("div");
	e.id = "log-viewer-modal", e.style.cssText = "\n    position: fixed;\n    top: 0;\n    left: 0;\n    right: 0;\n    bottom: 0;\n    background: rgba(0, 0, 0, 0.7);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    z-index: 10000;\n  ";
	let t = document.createElement("div");
	t.style.cssText = "\n    background: #1e1e1e;\n    color: #e0e0e0;\n    border: 1px solid #444;\n    border-radius: 4px;\n    width: 80vw;\n    max-width: 800px;\n    height: 70vh;\n    display: flex;\n    flex-direction: column;\n    font-family: monospace;\n    font-size: 12px;\n  ";
	let n = document.createElement("div");
	n.style.cssText = "\n    padding: 10px;\n    border-bottom: 1px solid #444;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  ", n.innerHTML = "<div>Debug Logs</div>";
	let r = document.createElement("button");
	r.textContent = "×", r.style.cssText = "\n    background: none;\n    border: none;\n    color: #e0e0e0;\n    font-size: 20px;\n    cursor: pointer;\n    padding: 0;\n    width: 30px;\n    height: 30px;\n  ", r.addEventListener("click", () => e.remove()), n.appendChild(r);
	let i = document.createElement("textarea");
	i.readOnly = !0, i.value = ou(), i.style.cssText = "\n    flex: 1;\n    padding: 10px;\n    background: #1e1e1e;\n    color: #e0e0e0;\n    border: none;\n    font-family: monospace;\n    font-size: 12px;\n    resize: none;\n    overflow: auto;\n  ", i.scrollTop = i.scrollHeight;
	let a = document.createElement("div");
	a.style.cssText = "\n    padding: 10px;\n    border-top: 1px solid #444;\n    display: flex;\n    gap: 10px;\n    justify-content: flex-end;\n  ";
	let o = document.createElement("button");
	o.textContent = "Clear Logs", o.style.cssText = "\n    padding: 6px 12px;\n    background: #d32f2f;\n    color: white;\n    border: none;\n    border-radius: 4px;\n    cursor: pointer;\n    font-size: 12px;\n  ", o.addEventListener("click", () => {
		su(), i.value = "(no logs)";
	}), a.appendChild(o);
	let s = document.createElement("button");
	return s.textContent = "Refresh", s.style.cssText = "\n    padding: 6px 12px;\n    background: #1976d2;\n    color: white;\n    border: none;\n    border-radius: 4px;\n    cursor: pointer;\n    font-size: 12px;\n  ", s.addEventListener("click", () => {
		i.value = ou(), i.scrollTop = i.scrollHeight;
	}), a.appendChild(s), t.appendChild(n), t.appendChild(i), t.appendChild(a), e.appendChild(t), e.addEventListener("click", (t) => {
		t.target === e && e.remove();
	}), e;
}
// src/index.ts
var lu = "0.48.0";
export { lu as VERSION, su as clearLogs, Ll as createEditor, cu as createLogViewer, Zl as createVimInput, Wl as destroyEditor, Kl as executeExCommand, Gl as exitInsertMode, Ul as focusEditor, jc as getAutoSaveMs, Bl as getEditorContent, ou as getFormattedLogs, Cc as hashTarget, Rl as insertAtCursor, zl as insertLineBelowCursor, Vl as isEditorDirty, Jl as isVimMode, au as logDebug, nu as logError, iu as logInfo, ru as logWarn, Xl as requestQuit, Yl as requestSave, Hl as setEditorContent, ql as toggleVimMode };

//# sourceMappingURL=veditor.js.map