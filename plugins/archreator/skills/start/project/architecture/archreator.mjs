#!/usr/bin/env node
/**
 * ArChreator 0.12.0: https://github.com/roanboc/archreator
 *
 * Made from tool/src there, so change it there. A project keeps this copy, and needs nothing else to check itself:
 *   node architecture/archreator.mjs
 *
 * MIT License
 *
 * Copyright (c) 2026 roanboc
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
 * It holds the library yaml (https://eemeli.org/yaml):
 *
 * Copyright Eemeli Aro <eemeli@gmail.com>
 *
 * Permission to use, copy, modify, and/or distribute this software for any purpose
 * with or without fee is hereby granted, provided that the above copyright notice
 * and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
 * REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
 * FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
 * INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
 * OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
 * TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
 * THIS SOFTWARE.
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(x, {
  get: (a2, b) => (typeof require < "u" ? require : a2)[b]
}) : x)(function(x) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
  mod
));

// node_modules/yaml/dist/nodes/identity.js
var require_identity = __commonJS({
  "node_modules/yaml/dist/nodes/identity.js"(exports) {
    "use strict";
    var ALIAS = /* @__PURE__ */ Symbol.for("yaml.alias"), DOC = /* @__PURE__ */ Symbol.for("yaml.document"), MAP = /* @__PURE__ */ Symbol.for("yaml.map"), PAIR = /* @__PURE__ */ Symbol.for("yaml.pair"), SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar"), SEQ = /* @__PURE__ */ Symbol.for("yaml.seq"), NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type"), isAlias = (node) => !!node && typeof node == "object" && node[NODE_TYPE] === ALIAS, isDocument = (node) => !!node && typeof node == "object" && node[NODE_TYPE] === DOC, isMap = (node) => !!node && typeof node == "object" && node[NODE_TYPE] === MAP, isPair = (node) => !!node && typeof node == "object" && node[NODE_TYPE] === PAIR, isScalar = (node) => !!node && typeof node == "object" && node[NODE_TYPE] === SCALAR, isSeq = (node) => !!node && typeof node == "object" && node[NODE_TYPE] === SEQ;
    function isCollection(node) {
      if (node && typeof node == "object")
        switch (node[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return !0;
        }
      return !1;
    }
    function isNode(node) {
      if (node && typeof node == "object")
        switch (node[NODE_TYPE]) {
          case ALIAS:
          case MAP:
          case SCALAR:
          case SEQ:
            return !0;
        }
      return !1;
    }
    var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;
    exports.ALIAS = ALIAS;
    exports.DOC = DOC;
    exports.MAP = MAP;
    exports.NODE_TYPE = NODE_TYPE;
    exports.PAIR = PAIR;
    exports.SCALAR = SCALAR;
    exports.SEQ = SEQ;
    exports.hasAnchor = hasAnchor;
    exports.isAlias = isAlias;
    exports.isCollection = isCollection;
    exports.isDocument = isDocument;
    exports.isMap = isMap;
    exports.isNode = isNode;
    exports.isPair = isPair;
    exports.isScalar = isScalar;
    exports.isSeq = isSeq;
  }
});

// node_modules/yaml/dist/visit.js
var require_visit = __commonJS({
  "node_modules/yaml/dist/visit.js"(exports) {
    "use strict";
    var identity = require_identity(), BREAK = /* @__PURE__ */ Symbol("break visit"), SKIP2 = /* @__PURE__ */ Symbol("skip children"), REMOVE = /* @__PURE__ */ Symbol("remove node");
    function visit2(node, visitor) {
      let visitor_ = initVisitor(visitor);
      identity.isDocument(node) ? visit_(null, node.contents, visitor_, Object.freeze([node])) === REMOVE && (node.contents = null) : visit_(null, node, visitor_, Object.freeze([]));
    }
    visit2.BREAK = BREAK;
    visit2.SKIP = SKIP2;
    visit2.REMOVE = REMOVE;
    function visit_(key, node, visitor, path) {
      let ctrl = callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl))
        return replaceNode(key, path, ctrl), visit_(key, ctrl, visitor, path);
      if (typeof ctrl != "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            let ci = visit_(i, node.items[i], visitor, path);
            if (typeof ci == "number")
              i = ci - 1;
            else {
              if (ci === BREAK)
                return BREAK;
              ci === REMOVE && (node.items.splice(i, 1), i -= 1);
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          let ck = visit_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          ck === REMOVE && (node.key = null);
          let cv = visit_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          cv === REMOVE && (node.value = null);
        }
      }
      return ctrl;
    }
    async function visitAsync(node, visitor) {
      let visitor_ = initVisitor(visitor);
      identity.isDocument(node) ? await visitAsync_(null, node.contents, visitor_, Object.freeze([node])) === REMOVE && (node.contents = null) : await visitAsync_(null, node, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP2;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key, node, visitor, path) {
      let ctrl = await callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl))
        return replaceNode(key, path, ctrl), visitAsync_(key, ctrl, visitor, path);
      if (typeof ctrl != "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            let ci = await visitAsync_(i, node.items[i], visitor, path);
            if (typeof ci == "number")
              i = ci - 1;
            else {
              if (ci === BREAK)
                return BREAK;
              ci === REMOVE && (node.items.splice(i, 1), i -= 1);
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          let ck = await visitAsync_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          ck === REMOVE && (node.key = null);
          let cv = await visitAsync_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          cv === REMOVE && (node.value = null);
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      return typeof visitor == "object" && (visitor.Collection || visitor.Node || visitor.Value) ? Object.assign({
        Alias: visitor.Node,
        Map: visitor.Node,
        Scalar: visitor.Node,
        Seq: visitor.Node
      }, visitor.Value && {
        Map: visitor.Value,
        Scalar: visitor.Value,
        Seq: visitor.Value
      }, visitor.Collection && {
        Map: visitor.Collection,
        Seq: visitor.Collection
      }, visitor) : visitor;
    }
    function callVisitor(key, node, visitor, path) {
      if (typeof visitor == "function")
        return visitor(key, node, path);
      if (identity.isMap(node))
        return visitor.Map?.(key, node, path);
      if (identity.isSeq(node))
        return visitor.Seq?.(key, node, path);
      if (identity.isPair(node))
        return visitor.Pair?.(key, node, path);
      if (identity.isScalar(node))
        return visitor.Scalar?.(key, node, path);
      if (identity.isAlias(node))
        return visitor.Alias?.(key, node, path);
    }
    function replaceNode(key, path, node) {
      let parent = path[path.length - 1];
      if (identity.isCollection(parent))
        parent.items[key] = node;
      else if (identity.isPair(parent))
        key === "key" ? parent.key = node : parent.value = node;
      else if (identity.isDocument(parent))
        parent.contents = node;
      else {
        let pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports.visit = visit2;
    exports.visitAsync = visitAsync;
  }
});

// node_modules/yaml/dist/doc/directives.js
var require_directives = __commonJS({
  "node_modules/yaml/dist/doc/directives.js"(exports) {
    "use strict";
    var identity = require_identity(), visit2 = require_visit(), escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    }, escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]), Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null, this.docEnd = !1, this.yaml = Object.assign({}, _Directives.defaultYaml, yaml), this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        let copy = new _Directives(this.yaml, this.tags);
        return copy.docStart = this.docStart, copy;
      }
      /**
       * During parsing, get a Directives instance for the current document and
       * update the stream state according to the current version's spec.
       */
      atDocument() {
        let res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = !0;
            break;
          case "1.2":
            this.atNextDocument = !1, this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            }, this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      /**
       * @param onError - May be called even if the action was successful
       * @returns `true` on success
       */
      add(line2, onError) {
        this.atNextDocument && (this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" }, this.tags = Object.assign({}, _Directives.defaultTags), this.atNextDocument = !1);
        let parts2 = line2.trim().split(/[ \t]+/), name = parts2.shift();
        switch (name) {
          case "%TAG": {
            if (parts2.length !== 2 && (onError(0, "%TAG directive should contain exactly two parts"), parts2.length < 2))
              return !1;
            let [handle, prefix] = parts2;
            return this.tags[handle] = prefix, !0;
          }
          case "%YAML": {
            if (this.yaml.explicit = !0, parts2.length !== 1)
              return onError(0, "%YAML directive should contain exactly one part"), !1;
            let [version] = parts2;
            if (version === "1.1" || version === "1.2")
              return this.yaml.version = version, !0;
            {
              let isValid = /^\d+\.\d+$/.test(version);
              return onError(6, `Unsupported YAML version ${version}`, isValid), !1;
            }
          }
          default:
            return onError(0, `Unknown directive ${name}`, !0), !1;
        }
      }
      /**
       * Resolves a tag, matching handles to those defined in %TAG directives.
       *
       * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
       *   `'!local'` tag, or `null` if unresolvable.
       */
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!")
          return onError(`Not a valid tag: ${source}`), null;
        if (source[1] === "<") {
          let verbatim = source.slice(2, -1);
          return verbatim === "!" || verbatim === "!!" ? (onError(`Verbatim tags aren't resolved, so ${source} is invalid.`), null) : (source[source.length - 1] !== ">" && onError("Verbatim tags must end with a >"), verbatim);
        }
        let [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        suffix || onError(`The ${source} tag has no suffix`);
        let prefix = this.tags[handle];
        if (prefix)
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            return onError(String(error)), null;
          }
        return handle === "!" ? source : (onError(`Could not resolve tag: ${source}`), null);
      }
      /**
       * Given a fully resolved tag, returns its printable string form,
       * taking into account current tag prefixes and defaults.
       */
      tagString(tag2) {
        for (let [handle, prefix] of Object.entries(this.tags))
          if (tag2.startsWith(prefix))
            return handle + escapeTagName(tag2.substring(prefix.length));
        return tag2[0] === "!" ? tag2 : `!<${tag2}>`;
      }
      toString(doc) {
        let lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [], tagEntries = Object.entries(this.tags), tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          let tags = {};
          visit2.visit(doc.contents, (_key, node) => {
            identity.isNode(node) && node.tag && (tags[node.tag] = !0);
          }), tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (let [handle, prefix] of tagEntries)
          handle === "!!" && prefix === "tag:yaml.org,2002:" || (!doc || tagNames.some((tn) => tn.startsWith(prefix))) && lines.push(`%TAG ${handle} ${prefix}`);
        return lines.join(`
`);
      }
    };
    Directives.defaultYaml = { explicit: !1, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports.Directives = Directives;
  }
});

// node_modules/yaml/dist/doc/anchors.js
var require_anchors = __commonJS({
  "node_modules/yaml/dist/doc/anchors.js"(exports) {
    "use strict";
    var identity = require_identity(), visit2 = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        let msg = `Anchor must not contain whitespace or control characters: ${JSON.stringify(anchor)}`;
        throw new Error(msg);
      }
      return !0;
    }
    function anchorNames(root) {
      let anchors = /* @__PURE__ */ new Set();
      return visit2.visit(root, {
        Value(_key, node) {
          node.anchor && anchors.add(node.anchor);
        }
      }), anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; ; ++i) {
        let name = `${prefix}${i}`;
        if (!exclude.has(name))
          return name;
      }
    }
    function createNodeAnchors(doc, prefix) {
      let aliasObjects = [], sourceObjects = /* @__PURE__ */ new Map(), prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source), prevAnchors ?? (prevAnchors = anchorNames(doc));
          let anchor = findNewAnchor(prefix, prevAnchors);
          return prevAnchors.add(anchor), anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
          for (let source of aliasObjects) {
            let ref2 = sourceObjects.get(source);
            if (typeof ref2 == "object" && ref2.anchor && (identity.isScalar(ref2.node) || identity.isCollection(ref2.node)))
              ref2.node.anchor = ref2.anchor;
            else {
              let error = new Error("Failed to resolve repeated object (this should not happen)");
              throw error.source = source, error;
            }
          }
        },
        sourceObjects
      };
    }
    exports.anchorIsValid = anchorIsValid;
    exports.anchorNames = anchorNames;
    exports.createNodeAnchors = createNodeAnchors;
    exports.findNewAnchor = findNewAnchor;
  }
});

// node_modules/yaml/dist/doc/applyReviver.js
var require_applyReviver = __commonJS({
  "node_modules/yaml/dist/doc/applyReviver.js"(exports) {
    "use strict";
    function applyReviver(reviver, obj, key, val) {
      if (val && typeof val == "object")
        if (Array.isArray(val))
          for (let i = 0, len = val.length; i < len; ++i) {
            let v0 = val[i], v1 = applyReviver(reviver, val, String(i), v0);
            v1 === void 0 ? delete val[i] : v1 !== v0 && (val[i] = v1);
          }
        else if (val instanceof Map)
          for (let k of Array.from(val.keys())) {
            let v0 = val.get(k), v1 = applyReviver(reviver, val, k, v0);
            v1 === void 0 ? val.delete(k) : v1 !== v0 && val.set(k, v1);
          }
        else if (val instanceof Set)
          for (let v0 of Array.from(val)) {
            let v1 = applyReviver(reviver, val, v0, v0);
            v1 === void 0 ? val.delete(v0) : v1 !== v0 && (val.delete(v0), val.add(v1));
          }
        else
          for (let [k, v0] of Object.entries(val)) {
            let v1 = applyReviver(reviver, val, k, v0);
            v1 === void 0 ? delete val[k] : v1 !== v0 && (val[k] = v1);
          }
      return reviver.call(obj, key, val);
    }
    exports.applyReviver = applyReviver;
  }
});

// node_modules/yaml/dist/nodes/toJS.js
var require_toJS = __commonJS({
  "node_modules/yaml/dist/nodes/toJS.js"(exports) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON == "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        let data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data), ctx.onCreate = (res2) => {
          data.res = res2, delete ctx.onCreate;
        };
        let res = value.toJSON(arg, ctx);
        return ctx.onCreate && ctx.onCreate(res), res;
      }
      return typeof value == "bigint" && !ctx?.keep ? Number(value) : value;
    }
    exports.toJS = toJS;
  }
});

// node_modules/yaml/dist/nodes/Node.js
var require_Node = __commonJS({
  "node_modules/yaml/dist/nodes/Node.js"(exports) {
    "use strict";
    var applyReviver = require_applyReviver(), identity = require_identity(), toJS = require_toJS(), NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      /** Create a copy of this node.  */
      clone() {
        let copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        return this.range && (copy.range = this.range.slice()), copy;
      }
      /** A plain JavaScript representation of this node. */
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        let ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc,
          keep: !0,
          mapAsMap: mapAsMap === !0,
          mapKeyWarned: !1,
          maxAliasCount: typeof maxAliasCount == "number" ? maxAliasCount : 100
        }, res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor == "function")
          for (let { count: count3, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count3);
        return typeof reviver == "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports.NodeBase = NodeBase;
  }
});

// node_modules/yaml/dist/nodes/Alias.js
var require_Alias = __commonJS({
  "node_modules/yaml/dist/nodes/Alias.js"(exports) {
    "use strict";
    var anchors = require_anchors(), visit2 = require_visit(), identity = require_identity(), Node = require_Node(), toJS = require_toJS(), Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS), this.source = source, Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      /**
       * Resolve the value of this alias within `doc`, finding the last
       * instance of the `source` anchor before this node.
       */
      resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
          throw new ReferenceError("Alias resolution is disabled");
        let nodes;
        ctx?.aliasResolveCache ? nodes = ctx.aliasResolveCache : (nodes = [], visit2.visit(doc, {
          Node: (_key, node) => {
            (identity.isAlias(node) || identity.hasAnchor(node)) && nodes.push(node);
          }
        }), ctx && (ctx.aliasResolveCache = nodes));
        let found;
        for (let node of nodes) {
          if (node === this)
            break;
          node.anchor === this.source && (found = node);
        }
        if (found && ctx) {
          let { anchors: anchors2, doc: doc2, maxAliasCount } = ctx, data = anchors2.get(found);
          if (data || (toJS.toJS(found, null, ctx), data = anchors2.get(found)), data?.res === void 0) {
            let msg = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(msg);
          }
          if (maxAliasCount >= 0 && (data.count += 1, data.aliasCount === 0 && (data.aliasCount = getAliasCount(doc2, found, anchors2)), data.count * data.aliasCount > maxAliasCount)) {
            let msg = "Excessive alias count indicates a resource exhaustion attack";
            throw new ReferenceError(msg);
          }
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        let source = this.resolve(ctx.doc, ctx);
        if (!source) {
          let msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg);
        }
        return ctx.anchors.get(source).res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        let src = `*${this.source}`;
        if (ctx) {
          if (anchors.anchorIsValid(this.source), ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            let msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node, anchors2) {
      if (identity.isAlias(node)) {
        let source = node.resolve(doc), anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node)) {
        let count3 = 0;
        for (let item of node.items) {
          let c = getAliasCount(doc, item, anchors2);
          c > count3 && (count3 = c);
        }
        return count3;
      } else if (identity.isPair(node)) {
        let kc = getAliasCount(doc, node.key, anchors2), vc = getAliasCount(doc, node.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports.Alias = Alias;
  }
});

// node_modules/yaml/dist/nodes/Scalar.js
var require_Scalar = __commonJS({
  "node_modules/yaml/dist/nodes/Scalar.js"(exports) {
    "use strict";
    var identity = require_identity(), Node = require_Node(), toJS = require_toJS(), isScalarValue = (value) => !value || typeof value != "function" && typeof value != "object", Scalar = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR), this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar.PLAIN = "PLAIN";
    Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports.Scalar = Scalar;
    exports.isScalarValue = isScalarValue;
  }
});

// node_modules/yaml/dist/doc/createNode.js
var require_createNode = __commonJS({
  "node_modules/yaml/dist/doc/createNode.js"(exports) {
    "use strict";
    var Alias = require_Alias(), identity = require_identity(), Scalar = require_Scalar(), defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        let match = tags.filter((t) => t.tag === tagName), tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value) && (value = value.contents), identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        let map = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        return map.items.push(value), map;
      }
      (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt < "u" && value instanceof BigInt) && (value = value.valueOf());
      let { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx, ref2;
      if (aliasDuplicateObjects && value && typeof value == "object") {
        if (ref2 = sourceObjects.get(value), ref2)
          return ref2.anchor ?? (ref2.anchor = onAnchor(value)), new Alias.Alias(ref2.anchor);
        ref2 = { anchor: null, node: null }, sourceObjects.set(value, ref2);
      }
      tagName?.startsWith("!!") && (tagName = defaultTagPrefix + tagName.slice(2));
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON == "function" && (value = value.toJSON()), !value || typeof value != "object") {
          let node2 = new Scalar.Scalar(value);
          return ref2 && (ref2.node = node2), node2;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      onTagObj && (onTagObj(tagObj), delete ctx.onTagObj);
      let node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from == "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar.Scalar(value);
      return tagName ? node.tag = tagName : tagObj.default || (node.tag = tagObj.tag), ref2 && (ref2.node = node), node;
    }
    exports.createNode = createNode;
  }
});

// node_modules/yaml/dist/nodes/Collection.js
var require_Collection = __commonJS({
  "node_modules/yaml/dist/nodes/Collection.js"(exports) {
    "use strict";
    var createNode = require_createNode(), identity = require_identity(), Node = require_Node();
    function collectionFromPath(schema, path, value) {
      let v = value;
      for (let i = path.length - 1; i >= 0; --i) {
        let k = path[i];
        if (typeof k == "number" && Number.isInteger(k) && k >= 0) {
          let a2 = [];
          a2[k] = v, v = a2;
        } else
          v = /* @__PURE__ */ new Map([[k, v]]);
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: !1,
        keepUndefined: !1,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: /* @__PURE__ */ new Map()
      });
    }
    var isEmptyPath = (path) => path == null || typeof path == "object" && !!path[Symbol.iterator]().next().done, Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type), Object.defineProperty(this, "schema", {
          value: schema,
          configurable: !0,
          enumerable: !1,
          writable: !0
        });
      }
      /**
       * Create a copy of this collection.
       *
       * @param schema - If defined, overwrites the original's schema
       */
      clone(schema) {
        let copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        return schema && (copy.schema = schema), copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it), this.range && (copy.range = this.range.slice()), copy;
      }
      /**
       * Adds a value to the collection. For `!!map` and `!!omap` the value must
       * be a Pair instance or a `{ key, value }` object, which may not have a key
       * that already exists in the map.
       */
      addIn(path, value) {
        if (isEmptyPath(path))
          this.add(value);
        else {
          let [key, ...rest] = path, node = this.get(key, !0);
          if (identity.isCollection(node))
            node.addIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
      /**
       * Removes a value from the collection.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        let [key, ...rest] = path;
        if (rest.length === 0)
          return this.delete(key);
        let node = this.get(key, !0);
        if (identity.isCollection(node))
          return node.deleteIn(rest);
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        let [key, ...rest] = path, node = this.get(key, !0);
        return rest.length === 0 ? !keepScalar && identity.isScalar(node) ? node.value : node : identity.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node) => {
          if (!identity.isPair(node))
            return !1;
          let n = node.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       */
      hasIn(path) {
        let [key, ...rest] = path;
        if (rest.length === 0)
          return this.has(key);
        let node = this.get(key, !0);
        return identity.isCollection(node) ? node.hasIn(rest) : !1;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        let [key, ...rest] = path;
        if (rest.length === 0)
          this.set(key, value);
        else {
          let node = this.get(key, !0);
          if (identity.isCollection(node))
            node.setIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
    };
    exports.Collection = Collection;
    exports.collectionFromPath = collectionFromPath;
    exports.isEmptyPath = isEmptyPath;
  }
});

// node_modules/yaml/dist/stringify/stringifyComment.js
var require_stringifyComment = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyComment.js"(exports) {
    "use strict";
    var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment, indent) {
      return /^\n+$/.test(comment) ? comment.substring(1) : indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
    }
    var lineComment = (str, indent, comment) => str.endsWith(`
`) ? indentComment(comment, indent) : comment.includes(`
`) ? `
` + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
    exports.indentComment = indentComment;
    exports.lineComment = lineComment;
    exports.stringifyComment = stringifyComment;
  }
});

// node_modules/yaml/dist/stringify/foldFlowLines.js
var require_foldFlowLines = __commonJS({
  "node_modules/yaml/dist/stringify/foldFlowLines.js"(exports) {
    "use strict";
    var FOLD_FLOW = "flow", FOLD_BLOCK = "block", FOLD_QUOTED = "quoted";
    function foldFlowLines(text2, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text2;
      lineWidth < minContentWidth && (minContentWidth = 0);
      let endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
      if (text2.length <= endStep)
        return text2;
      let folds = [], escapedFolds = {}, end = lineWidth - indent.length;
      typeof indentAtStart == "number" && (indentAtStart > lineWidth - Math.max(2, minContentWidth) ? folds.push(0) : end = lineWidth - indentAtStart);
      let split, prev, overflow = !1, i = -1, escStart = -1, escEnd = -1;
      mode === FOLD_BLOCK && (i = consumeMoreIndentedLines(text2, i, indent.length), i !== -1 && (end = i + endStep));
      for (let ch; ch = text2[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          switch (escStart = i, text2[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === `
`)
          mode === FOLD_BLOCK && (i = consumeMoreIndentedLines(text2, i, indent.length)), end = i + indent.length + endStep, split = void 0;
        else {
          if (ch === " " && prev && prev !== " " && prev !== `
` && prev !== "	") {
            let next = text2[i + 1];
            next && next !== " " && next !== `
` && next !== "	" && (split = i);
          }
          if (i >= end)
            if (split)
              folds.push(split), end = split + endStep, split = void 0;
            else if (mode === FOLD_QUOTED) {
              for (; prev === " " || prev === "	"; )
                prev = ch, ch = text2[i += 1], overflow = !0;
              let j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text2;
              folds.push(j), escapedFolds[j] = !0, end = j + endStep, split = void 0;
            } else
              overflow = !0;
        }
        prev = ch;
      }
      if (overflow && onOverflow && onOverflow(), folds.length === 0)
        return text2;
      onFold && onFold();
      let res = text2.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        let fold = folds[i2], end2 = folds[i2 + 1] || text2.length;
        fold === 0 ? res = `
${indent}${text2.slice(0, end2)}` : (mode === FOLD_QUOTED && escapedFolds[fold] && (res += `${text2[fold]}\\`), res += `
${indent}${text2.slice(fold + 1, end2)}`);
      }
      return res;
    }
    function consumeMoreIndentedLines(text2, i, indent) {
      let end = i, start = i + 1, ch = text2[start];
      for (; ch === " " || ch === "	"; )
        if (i < start + indent)
          ch = text2[++i];
        else {
          do
            ch = text2[++i];
          while (ch && ch !== `
`);
          end = i, start = i + 1, ch = text2[start];
        }
      return end;
    }
    exports.FOLD_BLOCK = FOLD_BLOCK;
    exports.FOLD_FLOW = FOLD_FLOW;
    exports.FOLD_QUOTED = FOLD_QUOTED;
    exports.foldFlowLines = foldFlowLines;
  }
});

// node_modules/yaml/dist/stringify/stringifyString.js
var require_stringifyString = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyString.js"(exports) {
    "use strict";
    var Scalar = require_Scalar(), foldFlowLines = require_foldFlowLines(), getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    }), containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
    function lineLengthOverLimit(str, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return !1;
      let limit = lineWidth - indentLength, strLen = str.length;
      if (strLen <= limit)
        return !1;
      for (let i = 0, start = 0; i < strLen; ++i)
        if (str[i] === `
`) {
          if (i - start > limit)
            return !0;
          if (start = i + 1, strLen - start <= limit)
            return !1;
        }
      return !0;
    }
    function doubleQuotedString(value, ctx) {
      let json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      let { implicitKey } = ctx, minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength, indent = ctx.indent || (containsDocumentMarker(value) ? "  " : ""), str = "", start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i])
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n" && (str += json.slice(start, i) + "\\ ", i += 1, start = i, ch = "\\"), ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str += json.slice(start, i);
                let code = json.substr(i + 2, 4);
                switch (code) {
                  case "0000":
                    str += "\\0";
                    break;
                  case "0007":
                    str += "\\a";
                    break;
                  case "000b":
                    str += "\\v";
                    break;
                  case "001b":
                    str += "\\e";
                    break;
                  case "0085":
                    str += "\\N";
                    break;
                  case "00a0":
                    str += "\\_";
                    break;
                  case "2028":
                    str += "\\L";
                    break;
                  case "2029":
                    str += "\\P";
                    break;
                  default:
                    code.substr(0, 2) === "00" ? str += "\\x" + code.substr(2) : str += json.substr(i, 6);
                }
                i += 5, start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength)
                i += 1;
              else {
                for (str += json.slice(start, i) + `

`; json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"'; )
                  str += `
`, i += 2;
                str += indent, json[i + 2] === " " && (str += "\\"), i += 1, start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      return str = start ? str + json.slice(start) : json, implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, !1));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === !1 || ctx.implicitKey && value.includes(`
`) || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      let indent = ctx.indent || (containsDocumentMarker(value) ? "  " : ""), res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, !1));
    }
    function quotedString(value, ctx) {
      let { singleQuote } = ctx.options, qs;
      if (singleQuote === !1)
        qs = doubleQuotedString;
      else {
        let hasDouble = value.includes('"'), hasSingle = value.includes("'");
        hasDouble && !hasSingle ? qs = singleQuotedString : hasSingle && !hasDouble ? qs = doubleQuotedString : qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
      let { blockQuote, commentString, lineWidth } = ctx.options;
      if (!blockQuote || /\n[\t ]+$/.test(value))
        return quotedString(value, ctx);
      let indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : ""), literal = blockQuote === "literal" ? !0 : blockQuote === "folded" || type === Scalar.Scalar.BLOCK_FOLDED ? !1 : type === Scalar.Scalar.BLOCK_LITERAL ? !0 : !lineLengthOverLimit(value, lineWidth, indent.length);
      if (!value)
        return literal ? `|
` : `>
`;
      let chomp, endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        let ch = value[endStart - 1];
        if (ch !== `
` && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart), endNlPos = end.indexOf(`
`);
      endNlPos === -1 ? chomp = "-" : value === end || endNlPos !== end.length - 1 ? (chomp = "+", onChompKeep && onChompKeep()) : chomp = "", end && (value = value.slice(0, -end.length), end[end.length - 1] === `
` && (end = end.slice(0, -1)), end = end.replace(blockEndNewlines, `$&${indent}`));
      let startWithSpace = !1, startEnd, startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        let ch = value[startEnd];
        if (ch === " ")
          startWithSpace = !0;
        else if (ch === `
`)
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      start && (value = value.substring(start.length), start = start.replace(/\n+/g, `$&${indent}`));
      let header = (startWithSpace ? indent ? "2" : "1" : "") + chomp;
      if (comment && (header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " ")), onComment && onComment()), !literal) {
        let foldedValue = value.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`), literalFallback = !1, foldOptions = getFoldOptions(ctx, !0);
        blockQuote !== "folded" && type !== Scalar.Scalar.BLOCK_FOLDED && (foldOptions.onOverflow = () => {
          literalFallback = !0;
        });
        let body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header}
${indent}${body}`;
      }
      return value = value.replace(/\n+/g, `$&${indent}`), `|${header}
${indent}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      let { type, value } = item, { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes(`
`) || inFlow && /[[\]{},]/.test(value))
        return quotedString(value, ctx);
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value))
        return implicitKey || inFlow || !value.includes(`
`) ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      if (!implicitKey && !inFlow && type !== Scalar.Scalar.PLAIN && value.includes(`
`))
        return blockString(item, ctx, onComment, onChompKeep);
      if (containsDocumentMarker(value)) {
        if (indent === "")
          return ctx.forceBlockIndent = !0, blockString(item, ctx, onComment, onChompKeep);
        if (implicitKey && indent === indentStep)
          return quotedString(value, ctx);
      }
      let str = value.replace(/\n+/g, `$&
${indent}`);
      if (actualString) {
        let test = (tag2) => tag2.default && tag2.tag !== "tag:yaml.org,2002:str" && tag2.test?.test(str), { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, !1));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      let { implicitKey, inFlow } = ctx, ss = typeof item.value == "string" ? item : Object.assign({}, item, { value: String(item.value) }), { type } = item;
      type !== Scalar.Scalar.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value) && (type = Scalar.Scalar.QUOTE_DOUBLE);
      let _stringify = (_type) => {
        switch (_type) {
          case Scalar.Scalar.BLOCK_FOLDED:
          case Scalar.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      }, res = _stringify(type);
      if (res === null) {
        let { defaultKeyType, defaultStringType } = ctx.options, t = implicitKey && defaultKeyType || defaultStringType;
        if (res = _stringify(t), res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports.stringifyString = stringifyString;
  }
});

// node_modules/yaml/dist/stringify/stringify.js
var require_stringify = __commonJS({
  "node_modules/yaml/dist/stringify/stringify.js"(exports) {
    "use strict";
    var anchors = require_anchors(), identity = require_identity(), stringifyComment = require_stringifyComment(), stringifyString = require_stringifyString();
    function createStringifyContext(doc, options) {
      let opt = Object.assign({
        blockQuote: !0,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: !1,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: !0,
        indentSeq: !0,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: !1,
        singleQuote: null,
        trailingComma: !1,
        trueStr: "true",
        verifyAliasOrder: !0
      }, doc.schema.toStringOptions, options), inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = !1;
          break;
        case "flow":
          inFlow = !0;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: /* @__PURE__ */ new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent == "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        let match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj, obj;
      if (identity.isScalar(item)) {
        obj = item.value;
        let match = tags.filter((t) => t.identify?.(obj));
        if (match.length > 1) {
          let testMatch = match.filter((t) => t.test);
          testMatch.length > 0 && (match = testMatch);
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else
        obj = item, tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
      if (!tagObj) {
        let name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
        throw new Error(`Tag not resolved for ${name} value`);
      }
      return tagObj;
    }
    function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      let props = [], anchor = (identity.isScalar(node) || identity.isCollection(node)) && node.anchor;
      anchor && anchors.anchorIsValid(anchor) && (anchors$1.add(anchor), props.push(`&${anchor}`));
      let tag2 = node.tag ?? (tagObj.default ? null : tagObj.tag);
      return tag2 && props.push(doc.directives.tagString(tag2)), props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item))
          throw new TypeError("Cannot stringify circular structure without alias nodes");
        ctx.resolvedAliases ? ctx.resolvedAliases.add(item) : ctx.resolvedAliases = /* @__PURE__ */ new Set([item]), item = item.resolve(ctx.doc);
      }
      let tagObj, node = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
      let props = stringifyProps(node, tagObj, ctx);
      props.length > 0 && (ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1);
      let str = typeof tagObj.stringify == "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity.isScalar(node) ? stringifyString.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
      return props ? identity.isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}` : str;
    }
    exports.createStringifyContext = createStringifyContext;
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/stringify/stringifyPair.js
var require_stringifyPair = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyPair.js"(exports) {
    "use strict";
    var identity = require_identity(), Scalar = require_Scalar(), stringify = require_stringify(), stringifyComment = require_stringifyComment();
    function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
      let { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx, keyComment = identity.isNode(key) && key.comment || null;
      if (simpleKeys) {
        if (keyComment)
          throw new Error("With simple keys, key nodes cannot have comments");
        if (identity.isCollection(key) || !identity.isNode(key) && typeof key == "object") {
          let msg = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg);
        }
      }
      let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity.isCollection(key) || (identity.isScalar(key) ? key.type === Scalar.Scalar.BLOCK_FOLDED || key.type === Scalar.Scalar.BLOCK_LITERAL : typeof key == "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: !1,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
      });
      let keyCommentDone = !1, chompKeep = !1, str = stringify.stringify(key, ctx, () => keyCommentDone = !0, () => chompKeep = !0);
      if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = !0;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null)
          return keyCommentDone && onComment && onComment(), str === "" ? "?" : explicitKey ? `? ${str}` : str;
      } else if (allNullValues && !simpleKeys || value == null && explicitKey)
        return str = `? ${str}`, keyComment && !keyCommentDone ? str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment)) : chompKeep && onChompKeep && onChompKeep(), str;
      keyCommentDone && (keyComment = null), explicitKey ? (keyComment && (str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment))), str = `? ${str}
${indent}:`) : (str = `${str}:`, keyComment && (str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment))));
      let vsb, vcb, valueComment;
      identity.isNode(value) ? (vsb = !!value.spaceBefore, vcb = value.commentBefore, valueComment = value.comment) : (vsb = !1, vcb = null, valueComment = null, value && typeof value == "object" && (value = doc.createNode(value))), ctx.implicitKey = !1, !explicitKey && !keyComment && identity.isScalar(value) && (ctx.indentAtStart = str.length + 1), chompKeep = !1, !indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor && (ctx.indent = ctx.indent.substring(2));
      let valueCommentDone = !1, valueStr = stringify.stringify(value, ctx, () => valueCommentDone = !0, () => chompKeep = !0), ws = " ";
      if (keyComment || vsb || vcb) {
        if (ws = vsb ? `
` : "", vcb) {
          let cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        valueStr === "" && !ctx.inFlow ? ws === `
` && valueComment && (ws = `

`) : ws += `
${ctx.indent}`;
      } else if (!explicitKey && identity.isCollection(value)) {
        let vs0 = valueStr[0], nl0 = valueStr.indexOf(`
`), hasNewline = nl0 !== -1, flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
          let hasPropsLine = !1;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!" && (sp0 = valueStr.indexOf(" ", sp0 + 1)), (sp0 === -1 || nl0 < sp0) && (hasPropsLine = !0);
          }
          hasPropsLine || (ws = `
${ctx.indent}`);
        }
      } else (valueStr === "" || valueStr[0] === `
`) && (ws = "");
      return str += ws + valueStr, ctx.inFlow ? valueCommentDone && onComment && onComment() : valueComment && !valueCommentDone ? str += stringifyComment.lineComment(str, ctx.indent, commentString(valueComment)) : chompKeep && onChompKeep && onChompKeep(), str;
    }
    exports.stringifyPair = stringifyPair;
  }
});

// node_modules/yaml/dist/log.js
var require_log = __commonJS({
  "node_modules/yaml/dist/log.js"(exports) {
    "use strict";
    var node_process = __require("process");
    function debug(logLevel, ...messages) {
      logLevel === "debug" && console.log(...messages);
    }
    function warn(logLevel, warning) {
      (logLevel === "debug" || logLevel === "warn") && (typeof node_process.emitWarning == "function" ? node_process.emitWarning(warning) : console.warn(warning));
    }
    exports.debug = debug;
    exports.warn = warn;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/merge.js
var require_merge = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports) {
    "use strict";
    var identity = require_identity(), Scalar = require_Scalar(), MERGE_KEY = "<<", merge = {
      identify: (value) => value === MERGE_KEY || typeof value == "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    }, isMergeKey = (ctx, key) => (merge.identify(key) || identity.isScalar(key) && (!key.type || key.type === Scalar.Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag2) => tag2.tag === merge.tag && tag2.default);
    function addMergeToJSMap(ctx, map, value) {
      let source = resolveAliasValue(ctx, value);
      if (identity.isSeq(source))
        for (let it of source.items)
          mergeValue(ctx, map, it);
      else if (Array.isArray(source))
        for (let it of source)
          mergeValue(ctx, map, it);
      else
        mergeValue(ctx, map, source);
    }
    function mergeValue(ctx, map, value) {
      let source = resolveAliasValue(ctx, value);
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      let srcMap = source.toJSON(null, ctx, Map);
      for (let [key, value2] of srcMap)
        map instanceof Map ? map.has(key) || map.set(key, value2) : map instanceof Set ? map.add(key) : Object.prototype.hasOwnProperty.call(map, key) || Object.defineProperty(map, key, {
          value: value2,
          writable: !0,
          enumerable: !0,
          configurable: !0
        });
      return map;
    }
    function resolveAliasValue(ctx, value) {
      return ctx && identity.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
    }
    exports.addMergeToJSMap = addMergeToJSMap;
    exports.isMergeKey = isMergeKey;
    exports.merge = merge;
  }
});

// node_modules/yaml/dist/nodes/addPairToJSMap.js
var require_addPairToJSMap = __commonJS({
  "node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports) {
    "use strict";
    var log = require_log(), merge = require_merge(), stringify = require_stringify(), identity = require_identity(), toJS = require_toJS();
    function addPairToJSMap(ctx, map, { key, value }) {
      if (identity.isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map, value);
      else if (merge.isMergeKey(ctx, key))
        merge.addMergeToJSMap(ctx, map, value);
      else {
        let jsKey = toJS.toJS(key, "", ctx);
        if (map instanceof Map)
          map.set(jsKey, toJS.toJS(value, jsKey, ctx));
        else if (map instanceof Set)
          map.add(jsKey);
        else {
          let stringKey = stringifyKey(key, jsKey, ctx), jsValue = toJS.toJS(value, stringKey, ctx);
          stringKey in map ? Object.defineProperty(map, stringKey, {
            value: jsValue,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }) : map[stringKey] = jsValue;
        }
      }
      return map;
    }
    function stringifyKey(key, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey != "object")
        return String(jsKey);
      if (identity.isNode(key) && ctx?.doc) {
        let strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = /* @__PURE__ */ new Set();
        for (let node of ctx.anchors.keys())
          strCtx.anchors.add(node.anchor);
        strCtx.inFlow = !0, strCtx.inStringifyKey = !0;
        let strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          jsonStr.length > 40 && (jsonStr = jsonStr.substring(0, 36) + '..."'), log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`), ctx.mapKeyWarned = !0;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports.addPairToJSMap = addPairToJSMap;
  }
});

// node_modules/yaml/dist/nodes/Pair.js
var require_Pair = __commonJS({
  "node_modules/yaml/dist/nodes/Pair.js"(exports) {
    "use strict";
    var createNode = require_createNode(), stringifyPair = require_stringifyPair(), addPairToJSMap = require_addPairToJSMap(), identity = require_identity();
    function createPair(key, value, ctx) {
      let k = createNode.createNode(key, void 0, ctx), v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR }), this.key = key, this.value = value;
      }
      clone(schema) {
        let { key, value } = this;
        return identity.isNode(key) && (key = key.clone(schema)), identity.isNode(value) && (value = value.clone(schema)), new _Pair(key, value);
      }
      toJSON(_, ctx) {
        let pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports.Pair = Pair;
    exports.createPair = createPair;
  }
});

// node_modules/yaml/dist/stringify/stringifyCollection.js
var require_stringifyCollection = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyCollection.js"(exports) {
    "use strict";
    var identity = require_identity(), stringify = require_stringify(), stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options) {
      return (ctx.inFlow ?? collection.flow ? stringifyFlowCollection : stringifyBlockCollection)(collection, ctx, options);
    }
    function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      let { indent, options: { commentString } } = ctx, itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null }), chompKeep = !1, lines = [];
      for (let i = 0; i < items.length; ++i) {
        let item = items[i], comment2 = null;
        if (identity.isNode(item))
          !chompKeep && item.spaceBefore && lines.push(""), addCommentBefore(ctx, lines, item.commentBefore, chompKeep), item.comment && (comment2 = item.comment);
        else if (identity.isPair(item)) {
          let ik = identity.isNode(item.key) ? item.key : null;
          ik && (!chompKeep && ik.spaceBefore && lines.push(""), addCommentBefore(ctx, lines, ik.commentBefore, chompKeep));
        }
        chompKeep = !1;
        let str2 = stringify.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = !0);
        comment2 && (str2 += stringifyComment.lineComment(str2, itemIndent, commentString(comment2))), chompKeep && comment2 && (chompKeep = !1), lines.push(blockItemPrefix + str2);
      }
      let str;
      if (lines.length === 0)
        str = flowChars.start + flowChars.end;
      else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          let line2 = lines[i];
          str += line2 ? `
${indent}${line2}` : `
`;
        }
      }
      return comment ? (str += `
` + stringifyComment.indentComment(commentString(comment), indent), onComment && onComment()) : chompKeep && onChompKeep && onChompKeep(), str;
    }
    function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
      let { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      let itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: !0,
        type: null
      }), reqNewline = !1, linesAtValue = 0, lines = [];
      for (let i = 0; i < items.length; ++i) {
        let item = items[i], comment = null;
        if (identity.isNode(item))
          item.spaceBefore && lines.push(""), addCommentBefore(ctx, lines, item.commentBefore, !1), item.comment && (comment = item.comment);
        else if (identity.isPair(item)) {
          let ik = identity.isNode(item.key) ? item.key : null;
          ik && (ik.spaceBefore && lines.push(""), addCommentBefore(ctx, lines, ik.commentBefore, !1), ik.comment && (reqNewline = !0));
          let iv = identity.isNode(item.value) ? item.value : null;
          iv ? (iv.comment && (comment = iv.comment), iv.commentBefore && (reqNewline = !0)) : item.value == null && ik?.comment && (comment = ik.comment);
        }
        comment && (reqNewline = !0);
        let str = stringify.stringify(item, itemCtx, () => comment = null);
        reqNewline || (reqNewline = lines.length > linesAtValue || str.includes(`
`)), i < items.length - 1 ? str += "," : ctx.options.trailingComma && (ctx.options.lineWidth > 0 && (reqNewline || (reqNewline = lines.reduce((sum, line2) => sum + line2.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth)), reqNewline && (str += ",")), comment && (str += stringifyComment.lineComment(str, itemIndent, commentString(comment))), lines.push(str), linesAtValue = lines.length;
      }
      let { start, end } = flowChars;
      if (lines.length === 0)
        return start + end;
      if (!reqNewline) {
        let len = lines.reduce((sum, line2) => sum + line2.length + 2, 2);
        reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
      }
      if (reqNewline) {
        let str = start;
        for (let line2 of lines)
          str += line2 ? `
${indentStep}${indent}${line2}` : `
`;
        return `${str}
${indent}${end}`;
      } else
        return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
    }
    function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
      if (comment && chompKeep && (comment = comment.replace(/^\n+/, "")), comment) {
        let ic = stringifyComment.indentComment(commentString(comment), indent);
        lines.push(ic.trimStart());
      }
    }
    exports.stringifyCollection = stringifyCollection;
  }
});

// node_modules/yaml/dist/nodes/YAMLMap.js
var require_YAMLMap = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLMap.js"(exports) {
    "use strict";
    var stringifyCollection = require_stringifyCollection(), addPairToJSMap = require_addPairToJSMap(), Collection = require_Collection(), identity = require_identity(), Pair = require_Pair(), Scalar = require_Scalar();
    function findPair(items, key) {
      let k = identity.isScalar(key) ? key.value : key;
      for (let it of items)
        if (identity.isPair(it) && (it.key === key || it.key === k || identity.isScalar(it.key) && it.key.value === k))
          return it;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema), this.items = [];
      }
      /**
       * A generic collection parsing method that can be extended
       * to other node classes that inherit from YAMLMap
       */
      static from(schema, obj, ctx) {
        let { keepUndefined, replacer } = ctx, map = new this(schema), add = (key, value) => {
          if (typeof replacer == "function")
            value = replacer.call(obj, key, value);
          else if (Array.isArray(replacer) && !replacer.includes(key))
            return;
          (value !== void 0 || keepUndefined) && map.items.push(Pair.createPair(key, value, ctx));
        };
        if (obj instanceof Map)
          for (let [key, value] of obj)
            add(key, value);
        else if (obj && typeof obj == "object")
          for (let key of Object.keys(obj))
            add(key, obj[key]);
        return typeof schema.sortMapEntries == "function" && map.items.sort(schema.sortMapEntries), map;
      }
      /**
       * Adds a value to the collection.
       *
       * @param overwrite - If not set `true`, using a key that is already in the
       *   collection will throw. Otherwise, overwrites the previous value.
       */
      add(pair, overwrite) {
        let _pair;
        identity.isPair(pair) ? _pair = pair : !pair || typeof pair != "object" || !("key" in pair) ? _pair = new Pair.Pair(pair, pair?.value) : _pair = new Pair.Pair(pair.key, pair.value);
        let prev = findPair(this.items, _pair.key), sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          identity.isScalar(prev.value) && Scalar.isScalarValue(_pair.value) ? prev.value.value = _pair.value : prev.value = _pair.value;
        } else if (sortEntries) {
          let i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          i === -1 ? this.items.push(_pair) : this.items.splice(i, 0, _pair);
        } else
          this.items.push(_pair);
      }
      delete(key) {
        let it = findPair(this.items, key);
        return it ? this.items.splice(this.items.indexOf(it), 1).length > 0 : !1;
      }
      get(key, keepScalar) {
        let node = findPair(this.items, key)?.value;
        return (!keepScalar && identity.isScalar(node) ? node.value : node) ?? void 0;
      }
      has(key) {
        return !!findPair(this.items, key);
      }
      set(key, value) {
        this.add(new Pair.Pair(key, value), !0);
      }
      /**
       * @param ctx - Conversion context, originally set in Document#toJS()
       * @param {Class} Type - If set, forces the returned collection type
       * @returns Instance of Type, Map, or Object
       */
      toJSON(_, ctx, Type) {
        let map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        ctx?.onCreate && ctx.onCreate(map);
        for (let item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map, item);
        return map;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (let item of this.items)
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        return !ctx.allNullValues && this.hasAllNullValues(!1) && (ctx = Object.assign({}, ctx, { allNullValues: !0 })), stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports.YAMLMap = YAMLMap;
    exports.findPair = findPair;
  }
});

// node_modules/yaml/dist/schema/common/map.js
var require_map = __commonJS({
  "node_modules/yaml/dist/schema/common/map.js"(exports) {
    "use strict";
    var identity = require_identity(), YAMLMap = require_YAMLMap(), map = {
      collection: "map",
      default: !0,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map2, onError) {
        return identity.isMap(map2) || onError("Expected a mapping for this tag"), map2;
      },
      createNode: (schema, obj, ctx) => YAMLMap.YAMLMap.from(schema, obj, ctx)
    };
    exports.map = map;
  }
});

// node_modules/yaml/dist/nodes/YAMLSeq.js
var require_YAMLSeq = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLSeq.js"(exports) {
    "use strict";
    var createNode = require_createNode(), stringifyCollection = require_stringifyCollection(), Collection = require_Collection(), identity = require_identity(), Scalar = require_Scalar(), toJS = require_toJS(), YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema), this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      /**
       * Removes a value from the collection.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       *
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        let idx = asItemIndex(key);
        return typeof idx != "number" ? !1 : this.items.splice(idx, 1).length > 0;
      }
      get(key, keepScalar) {
        let idx = asItemIndex(key);
        if (typeof idx != "number")
          return;
        let it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       */
      has(key) {
        let idx = asItemIndex(key);
        return typeof idx == "number" && idx < this.items.length;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       *
       * If `key` does not contain a representation of an integer, this will throw.
       * It may be wrapped in a `Scalar`.
       */
      set(key, value) {
        let idx = asItemIndex(key);
        if (typeof idx != "number")
          throw new Error(`Expected a valid index, not ${key}.`);
        let prev = this.items[idx];
        identity.isScalar(prev) && Scalar.isScalarValue(value) ? prev.value = value : this.items[idx] = value;
      }
      toJSON(_, ctx) {
        let seq = [];
        ctx?.onCreate && ctx.onCreate(seq);
        let i = 0;
        for (let item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx ? stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        }) : JSON.stringify(this);
      }
      static from(schema, obj, ctx) {
        let { replacer } = ctx, seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
          let i = 0;
          for (let it of obj) {
            if (typeof replacer == "function") {
              let key = obj instanceof Set ? it : String(i++);
              it = replacer.call(obj, key, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key) {
      let idx = identity.isScalar(key) ? key.value : key;
      return idx && typeof idx == "string" && (idx = Number(idx)), typeof idx == "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports.YAMLSeq = YAMLSeq;
  }
});

// node_modules/yaml/dist/schema/common/seq.js
var require_seq = __commonJS({
  "node_modules/yaml/dist/schema/common/seq.js"(exports) {
    "use strict";
    var identity = require_identity(), YAMLSeq = require_YAMLSeq(), seq = {
      collection: "seq",
      default: !0,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        return identity.isSeq(seq2) || onError("Expected a sequence for this tag"), seq2;
      },
      createNode: (schema, obj, ctx) => YAMLSeq.YAMLSeq.from(schema, obj, ctx)
    };
    exports.seq = seq;
  }
});

// node_modules/yaml/dist/schema/common/string.js
var require_string = __commonJS({
  "node_modules/yaml/dist/schema/common/string.js"(exports) {
    "use strict";
    var stringifyString = require_stringifyString(), string = {
      identify: (value) => typeof value == "string",
      default: !0,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify(item, ctx, onComment, onChompKeep) {
        return ctx = Object.assign({ actualString: !0 }, ctx), stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports.string = string;
  }
});

// node_modules/yaml/dist/schema/common/null.js
var require_null = __commonJS({
  "node_modules/yaml/dist/schema/common/null.js"(exports) {
    "use strict";
    var Scalar = require_Scalar(), nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar.Scalar(null),
      default: !0,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar.Scalar(null),
      stringify: ({ source }, ctx) => typeof source == "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports.nullTag = nullTag;
  }
});

// node_modules/yaml/dist/schema/core/bool.js
var require_bool = __commonJS({
  "node_modules/yaml/dist/schema/core/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar(), boolTag = {
      identify: (value) => typeof value == "boolean",
      default: !0,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str) => new Scalar.Scalar(str[0] === "t" || str[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          let sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports.boolTag = boolTag;
  }
});

// node_modules/yaml/dist/stringify/stringifyNumber.js
var require_stringifyNumber = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyNumber.js"(exports) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag: tag2, value }) {
      if (typeof value == "bigint")
        return String(value);
      let num = typeof value == "number" ? value : Number(value);
      if (!isFinite(num))
        return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
      let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
      if (!format && minFractionDigits && (!tag2 || tag2 === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
        let i = n.indexOf(".");
        i < 0 && (i = n.length, n += ".");
        let d = minFractionDigits - (n.length - i - 1);
        for (; d-- > 0; )
          n += "0";
      }
      return n;
    }
    exports.stringifyNumber = stringifyNumber;
  }
});

// node_modules/yaml/dist/schema/core/float.js
var require_float = __commonJS({
  "node_modules/yaml/dist/schema/core/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar(), stringifyNumber = require_stringifyNumber(), floatNaN = {
      identify: (value) => typeof value == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    }, floatExp = {
      identify: (value) => typeof value == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str),
      stringify(node) {
        let num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    }, float = {
      identify: (value) => typeof value == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str) {
        let node = new Scalar.Scalar(parseFloat(str)), dot = str.indexOf(".");
        return dot !== -1 && str[str.length - 1] === "0" && (node.minFractionDigits = str.length - dot - 1), node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/core/int.js
var require_int = __commonJS({
  "node_modules/yaml/dist/schema/core/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber(), intIdentify = (value) => typeof value == "bigint" || Number.isInteger(value), intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
    function intStringify(node, radix, prefix) {
      let { value } = node;
      return intIdentify(value) && value >= 0 ? prefix + value.toString(radix) : stringifyNumber.stringifyNumber(node);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
      stringify: (node) => intStringify(node, 8, "0o")
    }, int = {
      identify: intIdentify,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    }, intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/core/schema.js
var require_schema = __commonJS({
  "node_modules/yaml/dist/schema/core/schema.js"(exports) {
    "use strict";
    var map = require_map(), _null = require_null(), seq = require_seq(), string = require_string(), bool = require_bool(), float = require_float(), int = require_int(), schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.boolTag,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/json/schema.js
var require_schema2 = __commonJS({
  "node_modules/yaml/dist/schema/json/schema.js"(exports) {
    "use strict";
    var Scalar = require_Scalar(), map = require_map(), seq = require_seq();
    function intIdentify(value) {
      return typeof value == "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value), jsonScalars = [
      {
        identify: (value) => typeof value == "string",
        default: !0,
        tag: "tag:yaml.org,2002:str",
        resolve: (str) => str,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar.Scalar(null),
        default: !0,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value == "boolean",
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str) => str === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str) => parseFloat(str),
        stringify: stringifyJSON
      }
    ], jsonError = {
      default: !0,
      tag: "",
      test: /^/,
      resolve(str, onError) {
        return onError(`Unresolved plain scalar ${JSON.stringify(str)}`), str;
      }
    }, schema = [map.map, seq.seq].concat(jsonScalars, jsonError);
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/binary.js
var require_binary = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports) {
    "use strict";
    var node_buffer = __require("buffer"), Scalar = require_Scalar(), stringifyString = require_stringifyString(), binary = {
      identify: (value) => value instanceof Uint8Array,
      // Buffer inherits from Uint8Array
      default: !1,
      tag: "tag:yaml.org,2002:binary",
      /**
       * Returns a Buffer in node and an Uint8Array in browsers
       *
       * To use the resulting buffer as an image, you'll want to do something like:
       *
       *   const blob = new Blob([buffer], { type: 'image/jpeg' })
       *   document.querySelector('#photo').src = URL.createObjectURL(blob)
       */
      resolve(src, onError) {
        if (typeof node_buffer.Buffer == "function")
          return node_buffer.Buffer.from(src, "base64");
        if (typeof atob == "function") {
          let str = atob(src.replace(/[\n\r]/g, "")), buffer = new Uint8Array(str.length);
          for (let i = 0; i < str.length; ++i)
            buffer[i] = str.charCodeAt(i);
          return buffer;
        } else
          return onError("This environment does not support reading binary tags; either Buffer or atob is required"), src;
      },
      stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        let buf = value, str;
        if (typeof node_buffer.Buffer == "function")
          str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        else if (typeof btoa == "function") {
          let s = "";
          for (let i = 0; i < buf.length; ++i)
            s += String.fromCharCode(buf[i]);
          str = btoa(s);
        } else
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        if (type ?? (type = Scalar.Scalar.BLOCK_LITERAL), type !== Scalar.Scalar.QUOTE_DOUBLE) {
          let lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth), n = Math.ceil(str.length / lineWidth), lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth)
            lines[i] = str.substr(o, lineWidth);
          str = lines.join(type === Scalar.Scalar.BLOCK_LITERAL ? `
` : " ");
        }
        return stringifyString.stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
      }
    };
    exports.binary = binary;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/pairs.js
var require_pairs = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports) {
    "use strict";
    var identity = require_identity(), Pair = require_Pair(), Scalar = require_Scalar(), YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq))
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (!identity.isPair(item)) {
            if (identity.isMap(item)) {
              item.items.length > 1 && onError("Each pair must have its own sequence indicator");
              let pair = item.items[0] || new Pair.Pair(new Scalar.Scalar(null));
              if (item.commentBefore && (pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore), item.comment) {
                let cn = pair.value ?? pair.key;
                cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
              }
              item = pair;
            }
            seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
          }
        }
      else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      let { replacer } = ctx, pairs4 = new YAMLSeq.YAMLSeq(schema);
      pairs4.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          typeof replacer == "function" && (it = replacer.call(iterable, String(i++), it));
          let key, value;
          if (Array.isArray(it))
            if (it.length === 2)
              key = it[0], value = it[1];
            else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          else if (it && it instanceof Object) {
            let keys = Object.keys(it);
            if (keys.length === 1)
              key = keys[0], value = it[key];
            else
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
          } else
            key = it;
          pairs4.items.push(Pair.createPair(key, value, ctx));
        }
      return pairs4;
    }
    var pairs3 = {
      collection: "seq",
      default: !1,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports.createPairs = createPairs;
    exports.pairs = pairs3;
    exports.resolvePairs = resolvePairs;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/omap.js
var require_omap = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports) {
    "use strict";
    var identity = require_identity(), toJS = require_toJS(), YAMLMap = require_YAMLMap(), YAMLSeq = require_YAMLSeq(), pairs3 = require_pairs(), YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super(), this.add = YAMLMap.YAMLMap.prototype.add.bind(this), this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this), this.get = YAMLMap.YAMLMap.prototype.get.bind(this), this.has = YAMLMap.YAMLMap.prototype.has.bind(this), this.set = YAMLMap.YAMLMap.prototype.set.bind(this), this.tag = _YAMLOMap.tag;
      }
      /**
       * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
       * but TypeScript won't allow widening the signature of a child method.
       */
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        let map = /* @__PURE__ */ new Map();
        ctx?.onCreate && ctx.onCreate(map);
        for (let pair of this.items) {
          let key, value;
          if (identity.isPair(pair) ? (key = toJS.toJS(pair.key, "", ctx), value = toJS.toJS(pair.value, key, ctx)) : key = toJS.toJS(pair, "", ctx), map.has(key))
            throw new Error("Ordered maps must not include duplicate keys");
          map.set(key, value);
        }
        return map;
      }
      static from(schema, iterable, ctx) {
        let pairs$1 = pairs3.createPairs(schema, iterable, ctx), omap2 = new this();
        return omap2.items = pairs$1.items, omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: !1,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        let pairs$1 = pairs3.resolvePairs(seq, onError), seenKeys = [];
        for (let { key } of pairs$1.items)
          identity.isScalar(key) && (seenKeys.includes(key.value) ? onError(`Ordered maps must not include duplicate keys: ${key.value}`) : seenKeys.push(key.value));
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports.YAMLOMap = YAMLOMap;
    exports.omap = omap;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/bool.js
var require_bool2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      return source && (value ? trueTag : falseTag).test.test(source) ? source : value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === !0,
      default: !0,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar.Scalar(!0),
      stringify: boolStringify
    }, falseTag = {
      identify: (value) => value === !1,
      default: !0,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar.Scalar(!1),
      stringify: boolStringify
    };
    exports.falseTag = falseTag;
    exports.trueTag = trueTag;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/float.js
var require_float2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar(), stringifyNumber = require_stringifyNumber(), floatNaN = {
      identify: (value) => typeof value == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    }, floatExp = {
      identify: (value) => typeof value == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str.replace(/_/g, "")),
      stringify(node) {
        let num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    }, float = {
      identify: (value) => typeof value == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str) {
        let node = new Scalar.Scalar(parseFloat(str.replace(/_/g, ""))), dot = str.indexOf(".");
        if (dot !== -1) {
          let f = str.substring(dot + 1).replace(/_/g, "");
          f[f.length - 1] === "0" && (node.minFractionDigits = f.length);
        }
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/int.js
var require_int2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber(), intIdentify = (value) => typeof value == "bigint" || Number.isInteger(value);
    function intResolve(str, offset, radix, { intAsBigInt }) {
      let sign2 = str[0];
      if ((sign2 === "-" || sign2 === "+") && (offset += 1), str = str.substring(offset).replace(/_/g, ""), intAsBigInt) {
        switch (radix) {
          case 2:
            str = `0b${str}`;
            break;
          case 8:
            str = `0o${str}`;
            break;
          case 16:
            str = `0x${str}`;
            break;
        }
        let n2 = BigInt(str);
        return sign2 === "-" ? BigInt(-1) * n2 : n2;
      }
      let n = parseInt(str, radix);
      return sign2 === "-" ? -1 * n : n;
    }
    function intStringify(node, radix, prefix) {
      let { value } = node;
      if (intIdentify(value)) {
        let str = value.toString(radix);
        return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
      }
      return stringifyNumber.stringifyNumber(node);
    }
    var intBin = {
      identify: intIdentify,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
      stringify: (node) => intStringify(node, 2, "0b")
    }, intOct = {
      identify: intIdentify,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
      stringify: (node) => intStringify(node, 8, "0")
    }, int = {
      identify: intIdentify,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    }, intHex = {
      identify: intIdentify,
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intBin = intBin;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/set.js
var require_set = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports) {
    "use strict";
    var identity = require_identity(), Pair = require_Pair(), YAMLMap = require_YAMLMap(), YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema), this.tag = _YAMLSet.tag;
      }
      add(key) {
        let pair;
        identity.isPair(key) ? pair = key : key && typeof key == "object" && "key" in key && "value" in key && key.value === null ? pair = new Pair.Pair(key.key, null) : pair = new Pair.Pair(key, null), YAMLMap.findPair(this.items, pair.key) || this.items.push(pair);
      }
      /**
       * If `keepPair` is `true`, returns the Pair matching `key`.
       * Otherwise, returns the value of that Pair's key.
       */
      get(key, keepPair) {
        let pair = YAMLMap.findPair(this.items, key);
        return !keepPair && identity.isPair(pair) ? identity.isScalar(pair.key) ? pair.key.value : pair.key : pair;
      }
      set(key, value) {
        if (typeof value != "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        let prev = YAMLMap.findPair(this.items, key);
        prev && !value ? this.items.splice(this.items.indexOf(prev), 1) : !prev && value && this.items.push(new Pair.Pair(key));
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(!0))
          return super.toString(Object.assign({}, ctx, { allNullValues: !0 }), onComment, onChompKeep);
        throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        let { replacer } = ctx, set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable)
            typeof replacer == "function" && (value = replacer.call(iterable, value, value)), set2.items.push(Pair.createPair(value, null, ctx));
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: !1,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map, onError) {
        if (identity.isMap(map)) {
          if (map.hasAllNullValues(!0))
            return Object.assign(new YAMLSet(), map);
          onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map;
      }
    };
    exports.YAMLSet = YAMLSet;
    exports.set = set;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/timestamp.js
var require_timestamp = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str, asBigInt) {
      let sign2 = str[0], parts2 = sign2 === "-" || sign2 === "+" ? str.substring(1) : str, num = (n) => asBigInt ? BigInt(n) : Number(n), res = parts2.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
      return sign2 === "-" ? num(-1) * res : res;
    }
    function stringifySexagesimal(node) {
      let { value } = node, num = (n) => n;
      if (typeof value == "bigint")
        num = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node);
      let sign2 = "";
      value < 0 && (sign2 = "-", value *= num(-1));
      let _60 = num(60), parts2 = [value % _60];
      return value < 60 ? parts2.unshift(0) : (value = (value - parts2[0]) / _60, parts2.unshift(value % _60), value >= 60 && (value = (value - parts2[0]) / _60, parts2.unshift(value))), sign2 + parts2.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value == "bigint" || Number.isInteger(value),
      default: !0,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
      stringify: stringifySexagesimal
    }, floatTime = {
      identify: (value) => typeof value == "number",
      default: !0,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str) => parseSexagesimal(str, !1),
      stringify: stringifySexagesimal
    }, timestamp = {
      identify: (value) => value instanceof Date,
      default: !0,
      tag: "tag:yaml.org,2002:timestamp",
      // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
      // may be omitted altogether, resulting in a date format. In such a case, the time part is
      // assumed to be 00:00:00Z (start of day, UTC).
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str) {
        let match = str.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        let [, year, month, day, hour, minute, second] = match.map(Number), millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0, date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec), tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, !1);
          Math.abs(d) < 30 && (d *= 60), date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports.floatTime = floatTime;
    exports.intTime = intTime;
    exports.timestamp = timestamp;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/schema.js
var require_schema3 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports) {
    "use strict";
    var map = require_map(), _null = require_null(), seq = require_seq(), string = require_string(), binary = require_binary(), bool = require_bool2(), float = require_float2(), int = require_int2(), merge = require_merge(), omap = require_omap(), pairs3 = require_pairs(), set = require_set(), timestamp = require_timestamp(), schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int.intBin,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs3.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/tags.js
var require_tags = __commonJS({
  "node_modules/yaml/dist/schema/tags.js"(exports) {
    "use strict";
    var map = require_map(), _null = require_null(), seq = require_seq(), string = require_string(), bool = require_bool(), float = require_float(), int = require_int(), schema = require_schema(), schema$1 = require_schema2(), binary = require_binary(), merge = require_merge(), omap = require_omap(), pairs3 = require_pairs(), schema$2 = require_schema3(), set = require_set(), timestamp = require_timestamp(), schemas = /* @__PURE__ */ new Map([
      ["core", schema.schema],
      ["failsafe", [map.map, seq.seq, string.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]), tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int.int,
      intHex: int.intHex,
      intOct: int.intOct,
      intTime: timestamp.intTime,
      map: map.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs3.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    }, coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs3.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      let schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags)
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      let tags = schemaTags;
      if (!tags)
        if (Array.isArray(customTags))
          tags = [];
        else {
          let keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      if (Array.isArray(customTags))
        for (let tag2 of customTags)
          tags = tags.concat(tag2);
      else typeof customTags == "function" && (tags = customTags(tags.slice()));
      return addMergeTag && (tags = tags.concat(merge.merge)), tags.reduce((tags2, tag2) => {
        let tagObj = typeof tag2 == "string" ? tagsByName[tag2] : tag2;
        if (!tagObj) {
          let tagName = JSON.stringify(tag2), keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        return tags2.includes(tagObj) || tags2.push(tagObj), tags2;
      }, []);
    }
    exports.coreKnownTags = coreKnownTags;
    exports.getTags = getTags;
  }
});

// node_modules/yaml/dist/schema/Schema.js
var require_Schema = __commonJS({
  "node_modules/yaml/dist/schema/Schema.js"(exports) {
    "use strict";
    var identity = require_identity(), map = require_map(), seq = require_seq(), string = require_string(), tags = require_tags(), sortMapEntriesByKey = (a2, b) => a2.key < b.key ? -1 : a2.key > b.key ? 1 : 0, Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null, this.name = typeof schema == "string" && schema || "core", this.knownTags = resolveKnownTags ? tags.coreKnownTags : {}, this.tags = tags.getTags(customTags, this.name, merge), this.toStringOptions = toStringDefaults ?? null, Object.defineProperty(this, identity.MAP, { value: map.map }), Object.defineProperty(this, identity.SCALAR, { value: string.string }), Object.defineProperty(this, identity.SEQ, { value: seq.seq }), this.sortMapEntries = typeof sortMapEntries == "function" ? sortMapEntries : sortMapEntries === !0 ? sortMapEntriesByKey : null;
      }
      clone() {
        let copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        return copy.tags = this.tags.slice(), copy;
      }
    };
    exports.Schema = Schema;
  }
});

// node_modules/yaml/dist/stringify/stringifyDocument.js
var require_stringifyDocument = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyDocument.js"(exports) {
    "use strict";
    var identity = require_identity(), stringify = require_stringify(), stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options) {
      let lines = [], hasDirectives = options.directives === !0;
      if (options.directives !== !1 && doc.directives) {
        let dir = doc.directives.toString(doc);
        dir ? (lines.push(dir), hasDirectives = !0) : doc.directives.docStart && (hasDirectives = !0);
      }
      hasDirectives && lines.push("---");
      let ctx = stringify.createStringifyContext(doc, options), { commentString } = ctx.options;
      if (doc.commentBefore) {
        lines.length !== 1 && lines.unshift("");
        let cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = !1, contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives && lines.push(""), doc.contents.commentBefore) {
            let cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment, contentComment = doc.contents.comment;
        }
        let onChompKeep = contentComment ? void 0 : () => chompKeep = !0, body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        contentComment && (body += stringifyComment.lineComment(body, "", commentString(contentComment))), (body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---" ? lines[lines.length - 1] = `--- ${body}` : lines.push(body);
      } else
        lines.push(stringify.stringify(doc.contents, ctx));
      if (doc.directives?.docEnd)
        if (doc.comment) {
          let cs = commentString(doc.comment);
          cs.includes(`
`) ? (lines.push("..."), lines.push(stringifyComment.indentComment(cs, ""))) : lines.push(`... ${cs}`);
        } else
          lines.push("...");
      else {
        let dc = doc.comment;
        dc && chompKeep && (dc = dc.replace(/^\n+/, "")), dc && ((!chompKeep || contentComment) && lines[lines.length - 1] !== "" && lines.push(""), lines.push(stringifyComment.indentComment(commentString(dc), "")));
      }
      return lines.join(`
`) + `
`;
    }
    exports.stringifyDocument = stringifyDocument;
  }
});

// node_modules/yaml/dist/doc/Document.js
var require_Document = __commonJS({
  "node_modules/yaml/dist/doc/Document.js"(exports) {
    "use strict";
    var Alias = require_Alias(), Collection = require_Collection(), identity = require_identity(), Pair = require_Pair(), toJS = require_toJS(), Schema = require_Schema(), stringifyDocument = require_stringifyDocument(), anchors = require_anchors(), applyReviver = require_applyReviver(), createNode = require_createNode(), directives = require_directives(), Document = class _Document {
      constructor(value, replacer, options) {
        this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        typeof replacer == "function" || Array.isArray(replacer) ? _replacer = replacer : options === void 0 && replacer && (options = replacer, replacer = void 0);
        let opt = Object.assign({
          intAsBigInt: !1,
          keepSourceTokens: !1,
          logLevel: "warn",
          prettyErrors: !0,
          strict: !0,
          stringKeys: !1,
          uniqueKeys: !0,
          version: "1.2"
        }, options);
        this.options = opt;
        let { version } = opt;
        options?._directives ? (this.directives = options._directives.atDocument(), this.directives.yaml.explicit && (version = this.directives.yaml.version)) : this.directives = new directives.Directives({ version }), this.setSchema(version, options), this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
      }
      /**
       * Create a deep copy of this Document and its contents.
       *
       * Custom Node values that inherit from `Object` still refer to their original instances.
       */
      clone() {
        let copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        return copy.commentBefore = this.commentBefore, copy.comment = this.comment, copy.errors = this.errors.slice(), copy.warnings = this.warnings.slice(), copy.options = Object.assign({}, this.options), this.directives && (copy.directives = this.directives.clone()), copy.schema = this.schema.clone(), copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents, this.range && (copy.range = this.range.slice()), copy;
      }
      /** Adds a value to the document. */
      add(value) {
        assertCollection(this.contents) && this.contents.add(value);
      }
      /** Adds a value to the document. */
      addIn(path, value) {
        assertCollection(this.contents) && this.contents.addIn(path, value);
      }
      /**
       * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
       *
       * If `node` already has an anchor, `name` is ignored.
       * Otherwise, the `node.anchor` value will be set to `name`,
       * or if an anchor with that name is already present in the document,
       * `name` will be used as a prefix for a new unique anchor.
       * If `name` is undefined, the generated anchor will use 'a' as a prefix.
       */
      createAlias(node, name) {
        if (!node.anchor) {
          let prev = anchors.anchorNames(this);
          node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          !name || prev.has(name) ? anchors.findNewAnchor(name || "a", prev) : name;
        }
        return new Alias.Alias(node.anchor);
      }
      createNode(value, replacer, options) {
        let _replacer;
        if (typeof replacer == "function")
          value = replacer.call({ "": value }, "", value), _replacer = replacer;
        else if (Array.isArray(replacer)) {
          let keyToStr = (v) => typeof v == "number" || v instanceof String || v instanceof Number, asStr = replacer.filter(keyToStr).map(String);
          asStr.length > 0 && (replacer = replacer.concat(asStr)), _replacer = replacer;
        } else options === void 0 && replacer && (options = replacer, replacer = void 0);
        let { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag: tag2 } = options ?? {}, { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          anchorPrefix || "a"
        ), ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? !0,
          keepUndefined: keepUndefined ?? !1,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        }, node = createNode.createNode(value, tag2, ctx);
        return flow && identity.isCollection(node) && (node.flow = !0), setAnchors(), node;
      }
      /**
       * Convert a key and a value into a `Pair` using the current schema,
       * recursively wrapping all values as `Scalar` or `Collection` nodes.
       */
      createPair(key, value, options = {}) {
        let k = this.createNode(key, null, options), v = this.createNode(value, null, options);
        return new Pair.Pair(k, v);
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : !1;
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        return Collection.isEmptyPath(path) ? this.contents == null ? !1 : (this.contents = null, !0) : assertCollection(this.contents) ? this.contents.deleteIn(path) : !1;
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      get(key, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
      }
      /**
       * Returns item at `path`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        return Collection.isEmptyPath(path) ? !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents : identity.isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
      }
      /**
       * Checks if the document includes a value with the key `key`.
       */
      has(key) {
        return identity.isCollection(this.contents) ? this.contents.has(key) : !1;
      }
      /**
       * Checks if the document includes a value at `path`.
       */
      hasIn(path) {
        return Collection.isEmptyPath(path) ? this.contents !== void 0 : identity.isCollection(this.contents) ? this.contents.hasIn(path) : !1;
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      set(key, value) {
        this.contents == null ? this.contents = Collection.collectionFromPath(this.schema, [key], value) : assertCollection(this.contents) && this.contents.set(key, value);
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        Collection.isEmptyPath(path) ? this.contents = value : this.contents == null ? this.contents = Collection.collectionFromPath(this.schema, Array.from(path), value) : assertCollection(this.contents) && this.contents.setIn(path, value);
      }
      /**
       * Change the YAML version and schema used by the document.
       * A `null` version disables support for directives, explicit tags, anchors, and aliases.
       * It also requires the `schema` option to be given as a `Schema` instance value.
       *
       * Overrides all previously set schema options.
       */
      setSchema(version, options = {}) {
        typeof version == "number" && (version = String(version));
        let opt;
        switch (version) {
          case "1.1":
            this.directives ? this.directives.yaml.version = "1.1" : this.directives = new directives.Directives({ version: "1.1" }), opt = { resolveKnownTags: !1, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            this.directives ? this.directives.yaml.version = version : this.directives = new directives.Directives({ version }), opt = { resolveKnownTags: !0, schema: "core" };
            break;
          case null:
            this.directives && delete this.directives, opt = null;
            break;
          default: {
            let sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options.schema instanceof Object)
          this.schema = options.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options));
        else
          throw new Error("With a null YAML version, the { schema: Schema } option is required");
      }
      // json & jsonArg are only used from toJSON()
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        let ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === !0,
          mapKeyWarned: !1,
          maxAliasCount: typeof maxAliasCount == "number" ? maxAliasCount : 100
        }, res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor == "function")
          for (let { count: count3, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count3);
        return typeof reviver == "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      /**
       * A JSON representation of the document `contents`.
       *
       * @param jsonArg Used by `JSON.stringify` to indicate the array index or
       *   property name.
       */
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: !0, jsonArg, mapAsMap: !1, onAnchor });
      }
      /** A YAML representation of the document. */
      toString(options = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
          let s = JSON.stringify(options.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument.stringifyDocument(this, options);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return !0;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports.Document = Document;
  }
});

// node_modules/yaml/dist/errors.js
var require_errors = __commonJS({
  "node_modules/yaml/dist/errors.js"(exports) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name, pos, code, message) {
        super(), this.name = name, this.code = code, this.message = message, this.pos = pos;
      }
    }, YAMLParseError = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLParseError", pos, code, message);
      }
    }, YAMLWarning = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLWarning", pos, code, message);
      }
    }, prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      let { line: line2, col } = error.linePos[0];
      error.message += ` at line ${line2}, column ${col}`;
      let ci = col - 1, lineStr = src.substring(lc.lineStarts[line2 - 1], lc.lineStarts[line2]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        let trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "…" + lineStr.substring(trimStart), ci -= trimStart - 1;
      }
      if (lineStr.length > 80 && (lineStr = lineStr.substring(0, 79) + "…"), line2 > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line2 - 2], lc.lineStarts[line2 - 1]);
        prev.length > 80 && (prev = prev.substring(0, 79) + `…
`), lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count3 = 1, end = error.linePos[1];
        end?.line === line2 && end.col > col && (count3 = Math.max(1, Math.min(end.col - col, 80 - ci)));
        let pointer = " ".repeat(ci) + "^".repeat(count3);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports.YAMLError = YAMLError;
    exports.YAMLParseError = YAMLParseError;
    exports.YAMLWarning = YAMLWarning;
    exports.prettifyError = prettifyError;
  }
});

// node_modules/yaml/dist/compose/resolve-props.js
var require_resolve_props = __commonJS({
  "node_modules/yaml/dist/compose/resolve-props.js"(exports) {
    "use strict";
    function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = !1, atNewline = startOnNewline, hasSpace = startOnNewline, comment = "", commentSep = "", hasNewline = !1, reqSpace = !1, tab = null, anchor = null, tag2 = null, newlineAfterProp = null, comma = null, found = null, start = null;
      for (let token of tokens)
        switch (reqSpace && (token.type !== "space" && token.type !== "newline" && token.type !== "comma" && onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), reqSpace = !1), tab && (atNewline && token.type !== "comment" && token.type !== "newline" && onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), tab = null), token.type) {
          case "space":
            !flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	") && (tab = token), hasSpace = !0;
            break;
          case "comment": {
            hasSpace || onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            let cb = token.source.substring(1) || " ";
            comment ? comment += commentSep + cb : comment = cb, commentSep = "", atNewline = !1;
            break;
          }
          case "newline":
            atNewline ? comment ? comment += token.source : (!found || indicator !== "seq-item-ind") && (spaceBefore = !0) : commentSep += token.source, atNewline = !0, hasNewline = !0, (anchor || tag2) && (newlineAfterProp = token), hasSpace = !0;
            break;
          case "anchor":
            anchor && onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), token.source.endsWith(":") && onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0), anchor = token, start ?? (start = token.offset), atNewline = !1, hasSpace = !1, reqSpace = !0;
            break;
          case "tag": {
            tag2 && onError(token, "MULTIPLE_TAGS", "A node can have at most one tag"), tag2 = token, start ?? (start = token.offset), atNewline = !1, hasSpace = !1, reqSpace = !0;
            break;
          }
          case indicator:
            (anchor || tag2) && onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`), found && onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`), found = token, atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind", hasSpace = !1;
            break;
          case "comma":
            if (flow) {
              comma && onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`), comma = token, atNewline = !1, hasSpace = !1;
              break;
            }
          // else fallthrough
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`), atNewline = !1, hasSpace = !1;
        }
      let last = tokens[tokens.length - 1], end = last ? last.offset + last.source.length : offset;
      return reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "") && onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq") && onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag: tag2,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports.resolveProps = resolveProps;
  }
});

// node_modules/yaml/dist/compose/util-contains-newline.js
var require_util_contains_newline = __commonJS({
  "node_modules/yaml/dist/compose/util-contains-newline.js"(exports) {
    "use strict";
    function containsNewline(key) {
      if (!key)
        return null;
      switch (key.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key.source.includes(`
`))
            return !0;
          if (key.end) {
            for (let st of key.end)
              if (st.type === "newline")
                return !0;
          }
          return !1;
        case "flow-collection":
          for (let it of key.items) {
            for (let st of it.start)
              if (st.type === "newline")
                return !0;
            if (it.sep) {
              for (let st of it.sep)
                if (st.type === "newline")
                  return !0;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return !0;
          }
          return !1;
        default:
          return !0;
      }
    }
    exports.containsNewline = containsNewline;
  }
});

// node_modules/yaml/dist/compose/util-flow-indent-check.js
var require_util_flow_indent_check = __commonJS({
  "node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent, fc, onError) {
      if (fc?.type === "flow-collection") {
        let end = fc.end[0];
        end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc) && onError(end, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
      }
    }
    exports.flowIndentCheck = flowIndentCheck;
  }
});

// node_modules/yaml/dist/compose/util-map-includes.js
var require_util_map_includes = __commonJS({
  "node_modules/yaml/dist/compose/util-map-includes.js"(exports) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items, search) {
      let { uniqueKeys } = ctx.options;
      if (uniqueKeys === !1)
        return !1;
      let isEqual = typeof uniqueKeys == "function" ? uniqueKeys : (a2, b) => a2 === b || identity.isScalar(a2) && identity.isScalar(b) && a2.value === b.value;
      return items.some((pair) => isEqual(pair.key, search));
    }
    exports.mapIncludes = mapIncludes;
  }
});

// node_modules/yaml/dist/compose/resolve-block-map.js
var require_resolve_block_map = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-map.js"(exports) {
    "use strict";
    var Pair = require_Pair(), YAMLMap = require_YAMLMap(), resolveProps = require_resolve_props(), utilContainsNewline = require_util_contains_newline(), utilFlowIndentCheck = require_util_flow_indent_check(), utilMapIncludes = require_util_map_includes(), startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag2) {
      let NodeClass = tag2?.nodeClass ?? YAMLMap.YAMLMap, map = new NodeClass(ctx.schema);
      ctx.atRoot && (ctx.atRoot = !1);
      let offset = bm.offset, commentEnd = null;
      for (let collItem of bm.items) {
        let { start, key, sep, value } = collItem, keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: !0
        }), implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key && (key.type === "block-seq" ? onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in key && key.indent !== bm.indent && onError(offset, "BAD_INDENT", startColMsg)), !keyProps.anchor && !keyProps.tag && !sep) {
            commentEnd = keyProps.end, keyProps.comment && (map.comment ? map.comment += `
` + keyProps.comment : map.comment = keyProps.comment);
            continue;
          }
          (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key)) && onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
        } else keyProps.found?.indent !== bm.indent && onError(offset, "BAD_INDENT", startColMsg);
        ctx.atKey = !0;
        let keyStart = keyProps.end, keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        ctx.schema.compat && utilFlowIndentCheck.flowIndentCheck(bm.indent, key, onError), ctx.atKey = !1, utilMapIncludes.mapIncludes(ctx, map.items, keyNode) && onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        let valueProps = resolveProps.resolveProps(sep ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key || key.type === "block-scalar"
        });
        if (offset = valueProps.end, valueProps.found) {
          implicitKey && (value?.type === "block-map" && !valueProps.hasNewline && onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), ctx.options.strict && keyProps.start < valueProps.found.offset - 1024 && onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
          let valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
          ctx.schema.compat && utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError), offset = valueNode.range[2];
          let pair = new Pair.Pair(keyNode, valueNode);
          ctx.options.keepSourceTokens && (pair.srcToken = collItem), map.items.push(pair);
        } else {
          implicitKey && onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), valueProps.comment && (keyNode.comment ? keyNode.comment += `
` + valueProps.comment : keyNode.comment = valueProps.comment);
          let pair = new Pair.Pair(keyNode);
          ctx.options.keepSourceTokens && (pair.srcToken = collItem), map.items.push(pair);
        }
      }
      return commentEnd && commentEnd < offset && onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content"), map.range = [bm.offset, offset, commentEnd ?? offset], map;
    }
    exports.resolveBlockMap = resolveBlockMap;
  }
});

// node_modules/yaml/dist/compose/resolve-block-seq.js
var require_resolve_block_seq = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-seq.js"(exports) {
    "use strict";
    var YAMLSeq = require_YAMLSeq(), resolveProps = require_resolve_props(), utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag2) {
      let NodeClass = tag2?.nodeClass ?? YAMLSeq.YAMLSeq, seq = new NodeClass(ctx.schema);
      ctx.atRoot && (ctx.atRoot = !1), ctx.atKey && (ctx.atKey = !1);
      let offset = bs.offset, commentEnd = null;
      for (let { start, value } of bs.items) {
        let props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: !0
        });
        if (!props.found)
          if (props.anchor || props.tag || value)
            value?.type === "block-seq" ? onError(props.end, "BAD_INDENT", "All sequence items must start at the same column") : onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          else {
            commentEnd = props.end, props.comment && (seq.comment = props.comment);
            continue;
          }
        let node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        ctx.schema.compat && utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError), offset = node.range[2], seq.items.push(node);
      }
      return seq.range = [bs.offset, offset, commentEnd ?? offset], seq;
    }
    exports.resolveBlockSeq = resolveBlockSeq;
  }
});

// node_modules/yaml/dist/compose/resolve-end.js
var require_resolve_end = __commonJS({
  "node_modules/yaml/dist/compose/resolve-end.js"(exports) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment = "";
      if (end) {
        let hasSpace = !1, sep = "";
        for (let token of end) {
          let { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = !0;
              break;
            case "comment": {
              reqSpace && !hasSpace && onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              let cb = source.substring(1) || " ";
              comment ? comment += sep + cb : comment = cb, sep = "";
              break;
            }
            case "newline":
              comment && (sep += source), hasSpace = !0;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment, offset };
    }
    exports.resolveEnd = resolveEnd;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-collection.js
var require_resolve_flow_collection = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports) {
    "use strict";
    var identity = require_identity(), Pair = require_Pair(), YAMLMap = require_YAMLMap(), YAMLSeq = require_YAMLSeq(), resolveEnd = require_resolve_end(), resolveProps = require_resolve_props(), utilContainsNewline = require_util_contains_newline(), utilMapIncludes = require_util_map_includes(), blockMsg = "Block collections are not allowed within flow collections", isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag2) {
      let isMap = fc.start.source === "{", fcName = isMap ? "flow map" : "flow sequence", NodeClass = tag2?.nodeClass ?? (isMap ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq), coll = new NodeClass(ctx.schema);
      coll.flow = !0;
      let atRoot = ctx.atRoot;
      atRoot && (ctx.atRoot = !1), ctx.atKey && (ctx.atKey = !1);
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        let collItem = fc.items[i], { start, key, sep, value } = collItem, props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: !1
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep && !value) {
            i === 0 && props.comma ? onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`) : i < fc.items.length - 1 && onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`), props.comment && (coll.comment ? coll.comment += `
` + props.comment : coll.comment = props.comment), offset = props.end;
            continue;
          }
          !isMap && ctx.options.strict && utilContainsNewline.containsNewline(key) && onError(
            key,
            // checked by containsNewline()
            "MULTILINE_IMPLICIT_KEY",
            "Implicit keys of flow sequence pairs need to be on a single line"
          );
        }
        if (i === 0)
          props.comma && onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        else if (props.comma || onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`), props.comment) {
          let prevItemComment = "";
          loop: for (let st of start)
            switch (st.type) {
              case "comma":
              case "space":
                break;
              case "comment":
                prevItemComment = st.source.substring(1);
                break loop;
              default:
                break loop;
            }
          if (prevItemComment) {
            let prev = coll.items[coll.items.length - 1];
            identity.isPair(prev) && (prev = prev.value ?? prev.key), prev.comment ? prev.comment += `
` + prevItemComment : prev.comment = prevItemComment, props.comment = props.comment.substring(prevItemComment.length + 1);
          }
        }
        if (!isMap && !sep && !props.found) {
          let valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
          coll.items.push(valueNode), offset = valueNode.range[2], isBlock(value) && onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = !0;
          let keyStart = props.end, keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          isBlock(key) && onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg), ctx.atKey = !1;
          let valueProps = resolveProps.resolveProps(sep ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: !1
          });
          if (valueProps.found) {
            if (!isMap && !props.found && ctx.options.strict) {
              if (sep)
                for (let st of sep) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              props.start < valueProps.found.offset - 1024 && onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else value && ("source" in value && value.source?.[0] === ":" ? onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`) : onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`));
          let valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
          valueNode ? isBlock(value) && onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg) : valueProps.comment && (keyNode.comment ? keyNode.comment += `
` + valueProps.comment : keyNode.comment = valueProps.comment);
          let pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens && (pair.srcToken = collItem), isMap) {
            let map = coll;
            utilMapIncludes.mapIncludes(ctx, map.items, keyNode) && onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique"), map.items.push(pair);
          } else {
            let map = new YAMLMap.YAMLMap(ctx.schema);
            map.flow = !0, map.items.push(pair);
            let endRange = (valueNode ?? keyNode).range;
            map.range = [keyNode.range[0], endRange[1], endRange[2]], coll.items.push(map);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      let expectedEnd = isMap ? "}" : "]", [ce, ...ee] = fc.end, cePos = offset;
      if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        let name = fcName[0].toUpperCase() + fcName.substring(1), msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg), ce && ce.source.length !== 1 && ee.unshift(ce);
      }
      if (ee.length > 0) {
        let end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        end.comment && (coll.comment ? coll.comment += `
` + end.comment : coll.comment = end.comment), coll.range = [fc.offset, cePos, end.offset];
      } else
        coll.range = [fc.offset, cePos, cePos];
      return coll;
    }
    exports.resolveFlowCollection = resolveFlowCollection;
  }
});

// node_modules/yaml/dist/compose/compose-collection.js
var require_compose_collection = __commonJS({
  "node_modules/yaml/dist/compose/compose-collection.js"(exports) {
    "use strict";
    var identity = require_identity(), Scalar = require_Scalar(), YAMLMap = require_YAMLMap(), YAMLSeq = require_YAMLSeq(), resolveBlockMap = require_resolve_block_map(), resolveBlockSeq = require_resolve_block_seq(), resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag2) {
      let coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag2) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag2) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag2), Coll = coll.constructor;
      return tagName === "!" || tagName === Coll.tagName ? (coll.tag = Coll.tagName, coll) : (tagName && (coll.tag = tagName), coll);
    }
    function composeCollection(CN, ctx, token, props, onError) {
      let tagToken = props.tag, tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
      if (token.type === "block-seq") {
        let { anchor, newlineAfterProp: nl } = props, lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        lastProp && (!nl || nl.offset < lastProp.offset) && onError(lastProp, "MISSING_CHAR", "Missing newline after block sequence props");
      }
      let expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq")
        return resolveCollection(CN, ctx, token, onError, tagName);
      let tag2 = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag2) {
        let kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType)
          ctx.schema.tags.push(Object.assign({}, kt, { default: !1 })), tag2 = kt;
        else
          return kt ? onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, !0) : onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, !0), resolveCollection(CN, ctx, token, onError, tagName);
      }
      let coll = resolveCollection(CN, ctx, token, onError, tagName, tag2), res = tag2.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll, node = identity.isNode(res) ? res : new Scalar.Scalar(res);
      return node.range = coll.range, node.tag = tagName, tag2?.format && (node.format = tag2.format), node;
    }
    exports.composeCollection = composeCollection;
  }
});

// node_modules/yaml/dist/compose/resolve-block-scalar.js
var require_resolve_block_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      let start = scalar.offset, header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      let type = header.mode === ">" ? Scalar.Scalar.BLOCK_FOLDED : Scalar.Scalar.BLOCK_LITERAL, lines = scalar.source ? splitLines(scalar.source) : [], chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        let content = lines[i][1];
        if (content === "" || content === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        let value2 = header.chomp === "+" && lines.length > 0 ? `
`.repeat(Math.max(1, lines.length - 1)) : "", end2 = start + header.length;
        return scalar.source && (end2 += scalar.source.length), { value: value2, type, comment: header.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header.indent, offset = scalar.offset + header.length, contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        if (content === "" || content === "\r")
          header.indent === 0 && indent.length > trimIndent && (trimIndent = indent.length);
        else {
          indent.length < trimIndent && onError(offset + indent.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), header.indent === 0 && (trimIndent = indent.length), contentStart = i, trimIndent === 0 && !ctx.atRoot && onError(offset, "BAD_INDENT", "Block scalar values in collections must be indented");
          break;
        }
        offset += indent.length + content.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i)
        lines[i][0].length > trimIndent && (chompStart = i + 1);
      let value = "", sep = "", prevMoreIndented = !1;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + `
`;
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        let crlf = content[content.length - 1] === "\r";
        if (crlf && (content = content.slice(0, -1)), content && indent.length < trimIndent) {
          let message = `Block scalar lines must not be less indented than their ${header.indent ? "explicit indentation indicator" : "first line"}`;
          onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message), indent = "";
        }
        type === Scalar.Scalar.BLOCK_LITERAL ? (value += sep + indent.slice(trimIndent) + content, sep = `
`) : indent.length > trimIndent || content[0] === "	" ? (sep === " " ? sep = `
` : !prevMoreIndented && sep === `
` && (sep = `

`), value += sep + indent.slice(trimIndent) + content, sep = `
`, prevMoreIndented = !0) : content === "" ? sep === `
` ? value += `
` : sep = `
` : (value += sep + content, sep = " ", prevMoreIndented = !1);
      }
      switch (header.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += `
` + lines[i][0].slice(trimIndent);
          value[value.length - 1] !== `
` && (value += `
`);
          break;
        default:
          value += `
`;
      }
      let end = start + header.length + scalar.source.length;
      return { value, type, comment: header.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header")
        return onError(props[0], "IMPOSSIBLE", "Block scalar header not found"), null;
      let { source } = props[0], mode = source[0], indent = 0, chomp = "", error = -1;
      for (let i = 1; i < source.length; ++i) {
        let ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          let n = Number(ch);
          !indent && n ? indent = n : error === -1 && (error = offset + i);
        }
      }
      error !== -1 && onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = !1, comment = "", length = source.length;
      for (let i = 1; i < props.length; ++i) {
        let token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = !0;
          // fallthrough
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            strict && !hasSpace && onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), length += token.source.length, comment = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message), length += token.source.length;
            break;
          /* istanbul ignore next should not happen */
          default: {
            let message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            let ts = token.source;
            ts && typeof ts == "string" && (length += ts.length);
          }
        }
      }
      return { mode, indent, chomp, comment, length };
    }
    function splitLines(source) {
      let split = source.split(/\n( *)/), first = split[0], m = first.match(/^( *)/), lines = [m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first]];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports.resolveBlockScalar = resolveBlockScalar;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-scalar.js
var require_resolve_flow_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar(), resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      let { offset, type, source, end } = scalar, _type, value, _onError = (rel, code, msg) => onError(offset + rel, code, msg);
      switch (type) {
        case "scalar":
          _type = Scalar.Scalar.PLAIN, value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_SINGLE, value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_DOUBLE, value = doubleQuotedValue(source, _onError);
          break;
        /* istanbul ignore next should not happen */
        default:
          return onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`), {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      let valueEnd = offset + source.length, re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        /* istanbul ignore next should not happen */
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      return badChar && onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`), unfoldLines(source);
    }
    function singleQuotedValue(source, onError) {
      return (source[source.length - 1] !== "'" || source.length === 1) && onError(source.length, "MISSING_CHAR", "Missing closing 'quote"), unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function unfoldLines(source) {
      let line2 = /(.*?)\r?\n/sy, match = line2.exec(source);
      if (!match)
        return source;
      let trimEnd, trimBoth;
      try {
        trimEnd = new RegExp("(?<![ 	])[ 	]+$"), trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
      } catch {
        trimEnd = /[ \t]+$/, trimBoth = /^[ \t]+|[ \t]+$/g;
      }
      let res = match[1].replace(trimEnd, ""), sep = " ", pos = line2.lastIndex;
      for (; match = line2.exec(source); ) {
        let lm = match[1].replace(trimBoth, "");
        lm === "" ? sep === `
` ? res += sep : sep = `
` : (res += sep + lm, sep = " "), pos = line2.lastIndex;
      }
      let last = /[ \t]*(.*)/sy;
      return last.lastIndex = pos, match = last.exec(source), res + sep + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        let ch = source[i];
        if (!(ch === "\r" && source[i + 1] === `
`))
          if (ch === `
`) {
            let { fold, offset } = foldNewline(source, i);
            res += fold, i = offset;
          } else if (ch === "\\") {
            let next = source[++i], cc = escapeCodes[next];
            if (cc)
              res += cc;
            else if (next === `
`)
              for (next = source[i + 1]; next === " " || next === "	"; )
                next = source[++i + 1];
            else if (next === "\r" && source[i + 1] === `
`)
              for (next = source[++i + 1]; next === " " || next === "	"; )
                next = source[++i + 1];
            else if (next === "x" || next === "u" || next === "U") {
              let length = next === "x" ? 2 : next === "u" ? 4 : 8;
              res += parseCharCode(source, i + 1, length, onError), i += length;
            } else {
              let raw2 = source.substr(i - 1, 2);
              onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw2}`), res += raw2;
            }
          } else if (ch === " " || ch === "	") {
            let wsStart = i, next = source[i + 1];
            for (; next === " " || next === "	"; )
              next = source[++i + 1];
            next !== `
` && !(next === "\r" && source[i + 2] === `
`) && (res += i > wsStart ? source.slice(wsStart, i + 1) : ch);
          } else
            res += ch;
      }
      return (source[source.length - 1] !== '"' || source.length === 1) && onError(source.length, "MISSING_CHAR", 'Missing closing "quote'), res;
    }
    function foldNewline(source, offset) {
      let fold = "", ch = source[offset + 1];
      for (; (ch === " " || ch === "	" || ch === `
` || ch === "\r") && !(ch === "\r" && source[offset + 2] !== `
`); )
        ch === `
` && (fold += `
`), offset += 1, ch = source[offset + 1];
      return fold || (fold = " "), { fold, offset };
    }
    var escapeCodes = {
      0: "\0",
      // null character
      a: "\x07",
      // bell character
      b: "\b",
      // backspace
      e: "\x1B",
      // escape character
      f: "\f",
      // form feed
      n: `
`,
      // line feed
      r: "\r",
      // carriage return
      t: "	",
      // horizontal tab
      v: "\v",
      // vertical tab
      N: "",
      // Unicode next line
      _: " ",
      // Unicode non-breaking space
      L: "\u2028",
      // Unicode line separator
      P: "\u2029",
      // Unicode paragraph separator
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      let cc = source.substr(offset, length), code = cc.length === length && /^[0-9a-fA-F]+$/.test(cc) ? parseInt(cc, 16) : NaN;
      try {
        return String.fromCodePoint(code);
      } catch {
        let raw2 = source.substr(offset - 2, length + 2);
        return onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw2}`), raw2;
      }
    }
    exports.resolveFlowScalar = resolveFlowScalar;
  }
});

// node_modules/yaml/dist/compose/compose-scalar.js
var require_compose_scalar = __commonJS({
  "node_modules/yaml/dist/compose/compose-scalar.js"(exports) {
    "use strict";
    var identity = require_identity(), Scalar = require_Scalar(), resolveBlockScalar = require_resolve_block_scalar(), resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      let { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError), tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null, tag2;
      ctx.options.stringKeys && ctx.atKey ? tag2 = ctx.schema[identity.SCALAR] : tagName ? tag2 = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError) : token.type === "scalar" ? tag2 = findScalarTagByTest(ctx, value, token, onError) : tag2 = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        let res = tag2.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar.Scalar(res);
      } catch (error) {
        let msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), scalar = new Scalar.Scalar(value);
      }
      return scalar.range = range, scalar.source = value, type && (scalar.type = type), tagName && (scalar.tag = tagName), tag2.format && (scalar.format = tag2.format), comment && (scalar.comment = comment), scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      let matchWithTest = [];
      for (let tag2 of schema.tags)
        if (!tag2.collection && tag2.tag === tagName)
          if (tag2.default && tag2.test)
            matchWithTest.push(tag2);
          else
            return tag2;
      for (let tag2 of matchWithTest)
        if (tag2.test?.test(value))
          return tag2;
      let kt = schema.knownTags[tagName];
      return kt && !kt.collection ? (schema.tags.push(Object.assign({}, kt, { default: !1, test: void 0 })), kt) : (onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str"), schema[identity.SCALAR]);
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      let tag2 = schema.tags.find((tag3) => (tag3.default === !0 || atKey && tag3.default === "key") && tag3.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        let compat = schema.compat.find((tag3) => tag3.default && tag3.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag2.tag !== compat.tag) {
          let ts = directives.tagString(tag2.tag), cs = directives.tagString(compat.tag), msg = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg, !0);
        }
      }
      return tag2;
    }
    exports.composeScalar = composeScalar;
  }
});

// node_modules/yaml/dist/compose/util-empty-scalar-position.js
var require_util_empty_scalar_position = __commonJS({
  "node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          for (st = before[++i]; st?.type === "space"; )
            offset += st.source.length, st = before[++i];
          break;
        }
      }
      return offset;
    }
    exports.emptyScalarPosition = emptyScalarPosition;
  }
});

// node_modules/yaml/dist/compose/compose-node.js
var require_compose_node = __commonJS({
  "node_modules/yaml/dist/compose/compose-node.js"(exports) {
    "use strict";
    var Alias = require_Alias(), identity = require_identity(), composeCollection = require_compose_collection(), composeScalar = require_compose_scalar(), resolveEnd = require_resolve_end(), utilEmptyScalarPosition = require_util_empty_scalar_position(), CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      let atKey = ctx.atKey, { spaceBefore, comment, anchor, tag: tag2 } = props, node, isSrcToken = !0;
      switch (token.type) {
        case "alias":
          node = composeAlias(ctx, token, onError), (anchor || tag2) && onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node = composeScalar.composeScalar(ctx, token, tag2, onError), anchor && (node.anchor = anchor.source.substring(1));
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          try {
            node = composeCollection.composeCollection(CN, ctx, token, props, onError), anchor && (node.anchor = anchor.source.substring(1));
          } catch (error) {
            let message = error instanceof Error ? error.message : String(error);
            onError(token, "RESOURCE_EXHAUSTION", message);
          }
          break;
        default: {
          let message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message), isSrcToken = !1;
        }
      }
      return node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError)), anchor && node.anchor === "" && onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string"), atKey && ctx.options.stringKeys && (!identity.isScalar(node) || typeof node.value != "string" || node.tag && node.tag !== "tag:yaml.org,2002:str") && onError(tag2 ?? token, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), spaceBefore && (node.spaceBefore = !0), comment && (token.type === "scalar" && token.source === "" ? node.comment = comment : node.commentBefore = comment), ctx.options.keepSourceTokens && isSrcToken && (node.srcToken = token), node;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag: tag2, end }, onError) {
      let token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      }, node = composeScalar.composeScalar(ctx, token, tag2, onError);
      return anchor && (node.anchor = anchor.source.substring(1), node.anchor === "" && onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string")), spaceBefore && (node.spaceBefore = !0), comment && (node.comment = comment, node.range[2] = end), node;
    }
    function composeAlias({ options }, { offset, source, end }, onError) {
      let alias = new Alias.Alias(source.substring(1));
      alias.source === "" && onError(offset, "BAD_ALIAS", "Alias cannot be an empty string"), alias.source.endsWith(":") && onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0);
      let valueEnd = offset + source.length, re = resolveEnd.resolveEnd(end, valueEnd, options.strict, onError);
      return alias.range = [offset, valueEnd, re.offset], re.comment && (alias.comment = re.comment), alias;
    }
    exports.composeEmptyNode = composeEmptyNode;
    exports.composeNode = composeNode;
  }
});

// node_modules/yaml/dist/compose/compose-doc.js
var require_compose_doc = __commonJS({
  "node_modules/yaml/dist/compose/compose-doc.js"(exports) {
    "use strict";
    var Document = require_Document(), composeNode = require_compose_node(), resolveEnd = require_resolve_end(), resolveProps = require_resolve_props();
    function composeDoc(options, directives, { offset, start, value, end }, onError) {
      let opts = Object.assign({ _directives: directives }, options), doc = new Document.Document(void 0, opts), ctx = {
        atKey: !1,
        atRoot: !0,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      }, props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: !0
      });
      props.found && (doc.directives.docStart = !0, value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline && onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      let contentEnd = doc.contents.range[2], re = resolveEnd.resolveEnd(end, contentEnd, !1, onError);
      return re.comment && (doc.comment = re.comment), doc.range = [offset, contentEnd, re.offset], doc;
    }
    exports.composeDoc = composeDoc;
  }
});

// node_modules/yaml/dist/compose/composer.js
var require_composer = __commonJS({
  "node_modules/yaml/dist/compose/composer.js"(exports) {
    "use strict";
    var node_process = __require("process"), directives = require_directives(), Document = require_Document(), errors = require_errors(), identity = require_identity(), composeDoc = require_compose_doc(), resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src == "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      let { offset, source } = src;
      return [offset, offset + (typeof source == "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment = "", atComment = !1, afterEmptyLine = !1;
      for (let i = 0; i < prelude.length; ++i) {
        let source = prelude[i];
        switch (source[0]) {
          case "#":
            comment += (comment === "" ? "" : afterEmptyLine ? `

` : `
`) + (source.substring(1) || " "), atComment = !0, afterEmptyLine = !1;
            break;
          case "%":
            prelude[i + 1]?.[0] !== "#" && (i += 1), atComment = !1;
            break;
          default:
            atComment || (afterEmptyLine = !0), atComment = !1;
        }
      }
      return { comment, afterEmptyLine };
    }
    var Composer = class {
      constructor(options = {}) {
        this.doc = null, this.atDirectives = !1, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (source, code, message, warning) => {
          let pos = getErrorPos(source);
          warning ? this.warnings.push(new errors.YAMLWarning(pos, code, message)) : this.errors.push(new errors.YAMLParseError(pos, code, message));
        }, this.directives = new directives.Directives({ version: options.version || "1.2" }), this.options = options;
      }
      decorate(doc, afterDoc) {
        let { comment, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment) {
          let dc = doc.contents;
          if (afterDoc)
            doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
          else if (afterEmptyLine || doc.directives.docStart || !dc)
            doc.commentBefore = comment;
          else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            identity.isPair(it) && (it = it.key);
            let cb = it.commentBefore;
            it.commentBefore = cb ? `${comment}
${cb}` : comment;
          } else {
            let cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment}
${cb}` : comment;
          }
        }
        if (afterDoc) {
          for (let i = 0; i < this.errors.length; ++i)
            doc.errors.push(this.errors[i]);
          for (let i = 0; i < this.warnings.length; ++i)
            doc.warnings.push(this.warnings[i]);
        } else
          doc.errors = this.errors, doc.warnings = this.warnings;
        this.prelude = [], this.errors = [], this.warnings = [];
      }
      /**
       * Current stream status information.
       *
       * Mostly useful at the end of input for an empty stream.
       */
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      /**
       * Compose tokens into documents.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *compose(tokens, forceDoc = !1, endOffset = -1) {
        for (let token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      /** Advance the composer by one CST token. */
      *next(token) {
        switch (node_process.env.LOG_STREAM && console.dir(token, { depth: null }), token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              let pos = getErrorPos(token);
              pos[0] += offset, this.onError(pos, "BAD_DIRECTIVE", message, warning);
            }), this.prelude.push(token.source), this.atDirectives = !0;
            break;
          case "document": {
            let doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            this.atDirectives && !doc.directives.docStart && this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(doc, !1), this.doc && (yield this.doc), this.doc = doc, this.atDirectives = !1;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            let msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message, error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
            this.atDirectives || !this.doc ? this.errors.push(error) : this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              let msg = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
              break;
            }
            this.doc.directives.docEnd = !0;
            let end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            if (this.decorate(this.doc, !0), end.comment) {
              let dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      /**
       * Call at end of input to yield any remaining document.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *end(forceDoc = !1, endOffset = -1) {
        if (this.doc)
          this.decorate(this.doc, !0), yield this.doc, this.doc = null;
        else if (forceDoc) {
          let opts = Object.assign({ _directives: this.directives }, this.options), doc = new Document.Document(void 0, opts);
          this.atDirectives && this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line"), doc.range = [0, endOffset, endOffset], this.decorate(doc, !1), yield doc;
        }
      }
    };
    exports.Composer = Composer;
  }
});

// node_modules/yaml/dist/parse/cst-scalar.js
var require_cst_scalar = __commonJS({
  "node_modules/yaml/dist/parse/cst-scalar.js"(exports) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar(), resolveFlowScalar = require_resolve_flow_scalar(), errors = require_errors(), stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = !0, onError) {
      if (token) {
        let _onError = (pos, code, message) => {
          let offset = typeof pos == "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      let { implicitKey = !1, indent, inFlow = !1, offset = -1, type = "PLAIN" } = context, source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: !0, lineWidth: -1 }
      }), end = context.end ?? [
        { type: "newline", offset: -1, indent, source: `
` }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          let he = source.indexOf(`
`), head = source.substring(0, he), body = source.substring(he + 1) + `
`, props = [
            { type: "block-scalar-header", offset, indent, source: head }
          ];
          return addEndtoBlockProps(props, end) || props.push({ type: "newline", offset: -1, indent, source: `
` }), { type: "block-scalar", offset, indent, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent, source, end };
        default:
          return { type: "scalar", offset, indent, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = !1, implicitKey = !1, inFlow = !1, type } = context, indent = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent == "number" && (indent += 2), !type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            let header = token.props[0];
            if (header.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      let source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent === null,
        indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: !0, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      let he = source.indexOf(`
`), head = source.substring(0, he), body = source.substring(he + 1) + `
`;
      if (token.type === "block-scalar") {
        let header = token.props[0];
        if (header.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header.source = head, token.source = body;
      } else {
        let { offset } = token, indent = "indent" in token ? token.indent : -1, props = [
          { type: "block-scalar-header", offset, indent, source: head }
        ];
        addEndtoBlockProps(props, "end" in token ? token.end : void 0) || props.push({ type: "newline", offset: -1, indent, source: `
` });
        for (let key of Object.keys(token))
          key !== "type" && key !== "offset" && delete token[key];
        Object.assign(token, { type: "block-scalar", indent, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (let st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              return props.push(st), !0;
          }
      return !1;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type, token.source = source;
          break;
        case "block-scalar": {
          let end = token.props.slice(1), oa = source.length;
          token.props[0].type === "block-scalar-header" && (oa -= token.props[0].source.length);
          for (let tok of end)
            tok.offset += oa;
          delete token.props, Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          let nl = { type: "newline", offset: token.offset + source.length, indent: token.indent, source: `
` };
          delete token.items, Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          let indent = "indent" in token ? token.indent : -1, end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (let key of Object.keys(token))
            key !== "type" && key !== "offset" && delete token[key];
          Object.assign(token, { type, indent, source, end });
        }
      }
    }
    exports.createScalarToken = createScalarToken;
    exports.resolveAsScalar = resolveAsScalar;
    exports.setScalarValue = setScalarValue;
  }
});

// node_modules/yaml/dist/parse/cst-stringify.js
var require_cst_stringify = __commonJS({
  "node_modules/yaml/dist/parse/cst-stringify.js"(exports) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (let tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (let item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (let item of token.items)
            res += stringifyItem(item);
          for (let st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (let st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (let st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key, sep, value }) {
      let res = "";
      for (let st of start)
        res += st.source;
      if (key && (res += stringifyToken(key)), sep)
        for (let st of sep)
          res += st.source;
      return value && (res += stringifyToken(value)), res;
    }
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/parse/cst-visit.js
var require_cst_visit = __commonJS({
  "node_modules/yaml/dist/parse/cst-visit.js"(exports) {
    "use strict";
    var BREAK = /* @__PURE__ */ Symbol("break visit"), SKIP2 = /* @__PURE__ */ Symbol("skip children"), REMOVE = /* @__PURE__ */ Symbol("remove item");
    function visit2(cst, visitor) {
      "type" in cst && cst.type === "document" && (cst = { start: cst.start, value: cst.value }), _visit(Object.freeze([]), cst, visitor);
    }
    visit2.BREAK = BREAK;
    visit2.SKIP = SKIP2;
    visit2.REMOVE = REMOVE;
    visit2.itemAtPath = (cst, path) => {
      let item = cst;
      for (let [field2, index] of path) {
        let tok = item?.[field2];
        if (tok && "items" in tok)
          item = tok.items[index];
        else
          return;
      }
      return item;
    };
    visit2.parentCollection = (cst, path) => {
      let parent = visit2.itemAtPath(cst, path.slice(0, -1)), field2 = path[path.length - 1][0], coll = parent?.[field2];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path, item, visitor) {
      let ctrl = visitor(item, path);
      if (typeof ctrl == "symbol")
        return ctrl;
      for (let field2 of ["key", "value"]) {
        let token = item[field2];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            let ci = _visit(Object.freeze(path.concat([[field2, i]])), token.items[i], visitor);
            if (typeof ci == "number")
              i = ci - 1;
            else {
              if (ci === BREAK)
                return BREAK;
              ci === REMOVE && (token.items.splice(i, 1), i -= 1);
            }
          }
          typeof ctrl == "function" && field2 === "key" && (ctrl = ctrl(item, path));
        }
      }
      return typeof ctrl == "function" ? ctrl(item, path) : ctrl;
    }
    exports.visit = visit2;
  }
});

// node_modules/yaml/dist/parse/cst.js
var require_cst = __commonJS({
  "node_modules/yaml/dist/parse/cst.js"(exports) {
    "use strict";
    var cstScalar = require_cst_scalar(), cstStringify = require_cst_stringify(), cstVisit = require_cst_visit(), BOM = "\uFEFF", DOCUMENT = "", FLOW_END = "", SCALAR = "", isCollection = (token) => !!token && "items" in token, isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case `
`:
        case `\r
`:
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports.createScalarToken = cstScalar.createScalarToken;
    exports.resolveAsScalar = cstScalar.resolveAsScalar;
    exports.setScalarValue = cstScalar.setScalarValue;
    exports.stringify = cstStringify.stringify;
    exports.visit = cstVisit.visit;
    exports.BOM = BOM;
    exports.DOCUMENT = DOCUMENT;
    exports.FLOW_END = FLOW_END;
    exports.SCALAR = SCALAR;
    exports.isCollection = isCollection;
    exports.isScalar = isScalar;
    exports.prettyToken = prettyToken;
    exports.tokenType = tokenType;
  }
});

// node_modules/yaml/dist/parse/lexer.js
var require_lexer = __commonJS({
  "node_modules/yaml/dist/parse/lexer.js"(exports) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case `
`:
        case "\r":
        case "	":
          return !0;
        default:
          return !1;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef"), tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), flowIndicatorChars = new Set(",[]{}"), invalidAnchorChars = new Set(` ,[]{}
\r	`), isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch), Lexer = class {
      constructor() {
        this.atEnd = !1, this.blockScalarIndent = -1, this.blockScalarKeep = !1, this.buffer = "", this.flowKey = !1, this.flowLevel = 0, this.indentNext = 0, this.indentValue = 0, this.lineEndPos = null, this.next = null, this.pos = 0;
      }
      /**
       * Generate YAML tokens from the `source` string. If `incomplete`,
       * a part of the last line may be left as a buffer for the next call.
       *
       * @returns A generator of lexical tokens
       */
      *lex(source, incomplete = !1) {
        if (source) {
          if (typeof source != "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source, this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? "stream";
        for (; next && (incomplete || this.hasChars(1)); )
          next = yield* this.parseNext(next);
      }
      atLineEnd() {
        let i = this.pos, ch = this.buffer[i];
        for (; ch === " " || ch === "	"; )
          ch = this.buffer[++i];
        return !ch || ch === "#" || ch === `
` ? !0 : ch === "\r" ? this.buffer[i + 1] === `
` : !1;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent = 0;
          for (; ch === " "; )
            ch = this.buffer[++indent + offset];
          if (ch === "\r") {
            let next = this.buffer[indent + offset + 1];
            if (next === `
` || !next && !this.atEnd)
              return offset + indent + 1;
          }
          return ch === `
` || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
        }
        if (ch === "-" || ch === ".") {
          let dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        return (typeof end != "number" || end !== -1 && end < this.pos) && (end = this.buffer.indexOf(`
`, this.pos), this.lineEndPos = end), end === -1 ? this.atEnd ? this.buffer.substring(this.pos) : null : (this.buffer[end - 1] === "\r" && (end -= 1), this.buffer.substring(this.pos, end));
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        return this.buffer = this.buffer.substring(this.pos), this.pos = 0, this.lineEndPos = null, this.next = state, null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next) {
        switch (next) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line2 = this.getLine();
        if (line2 === null)
          return this.setNext("stream");
        if (line2[0] === cst.BOM && (yield* this.pushCount(1), line2 = line2.substring(1)), line2[0] === "%") {
          let dirEnd = line2.length, cs = line2.indexOf("#");
          for (; cs !== -1; ) {
            let ch = line2[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else
              cs = line2.indexOf("#", cs + 1);
          }
          for (; ; ) {
            let ch = line2[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          let n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(!0));
          return yield* this.pushCount(line2.length - n), this.pushNewline(), "stream";
        }
        if (this.atLineEnd()) {
          let sp = yield* this.pushSpaces(!0);
          return yield* this.pushCount(line2.length - sp), yield* this.pushNewline(), "stream";
        }
        return yield cst.DOCUMENT, yield* this.parseLineStart();
      }
      *parseLineStart() {
        let ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          let s = this.peek(3);
          if ((s === "---" || s === "...") && isEmpty(this.charAt(3)))
            return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, s === "---" ? "doc" : "stream";
        }
        return this.indentValue = yield* this.pushSpaces(!1), this.indentNext > this.indentValue && !isEmpty(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        let [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          let n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
          return this.indentNext = this.indentValue + 1, this.indentValue += n, "block-start";
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(!0);
        let line2 = this.getLine();
        if (line2 === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line2[n]) {
          case "#":
            yield* this.pushCount(line2.length - n);
          // fallthrough
          case void 0:
            return yield* this.pushNewline(), yield* this.parseLineStart();
          case "{":
          case "[":
            return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel = 1, "flow";
          case "}":
          case "]":
            return yield* this.pushCount(1), "doc";
          case "*":
            return yield* this.pushUntil(isNotAnchorChar), "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            return n += yield* this.parseBlockScalarHeader(), n += yield* this.pushSpaces(!0), yield* this.pushCount(line2.length - n), yield* this.pushNewline(), yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp, indent = -1;
        do
          nl = yield* this.pushNewline(), nl > 0 ? (sp = yield* this.pushSpaces(!1), this.indentValue = indent = sp) : sp = 0, sp += yield* this.pushSpaces(!0);
        while (nl + sp > 0);
        let line2 = this.getLine();
        if (line2 === null)
          return this.setNext("flow");
        if ((indent !== -1 && indent < this.indentNext && line2[0] !== "#" || indent === 0 && (line2.startsWith("---") || line2.startsWith("...")) && isEmpty(line2[3])) && !(indent === this.indentNext - 1 && this.flowLevel === 1 && (line2[0] === "]" || line2[0] === "}")))
          return this.flowLevel = 0, yield cst.FLOW_END, yield* this.parseLineStart();
        let n = 0;
        for (; line2[n] === ","; )
          n += yield* this.pushCount(1), n += yield* this.pushSpaces(!0), this.flowKey = !1;
        switch (n += yield* this.pushIndicators(), line2[n]) {
          case void 0:
            return "flow";
          case "#":
            return yield* this.pushCount(line2.length - n), "flow";
          case "{":
          case "[":
            return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel += 1, "flow";
          case "}":
          case "]":
            return yield* this.pushCount(1), this.flowKey = !0, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
          case "*":
            return yield* this.pushUntil(isNotAnchorChar), "flow";
          case '"':
          case "'":
            return this.flowKey = !0, yield* this.parseQuotedScalar();
          case ":": {
            let next = this.charAt(1);
            if (this.flowKey || isEmpty(next) || next === ",")
              return this.flowKey = !1, yield* this.pushCount(1), yield* this.pushSpaces(!0), "flow";
          }
          // fallthrough
          default:
            return this.flowKey = !1, yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        let quote = this.charAt(0), end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'")
          for (; end !== -1 && this.buffer[end + 1] === "'"; )
            end = this.buffer.indexOf("'", end + 2);
        else
          for (; end !== -1; ) {
            let n = 0;
            for (; this.buffer[end - 1 - n] === "\\"; )
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        let qb = this.buffer.substring(0, end), nl = qb.indexOf(`
`, this.pos);
        if (nl !== -1) {
          for (; nl !== -1; ) {
            let cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf(`
`, cs);
          }
          nl !== -1 && (end = nl - (qb[nl - 1] === "\r" ? 2 : 1));
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        return yield* this.pushToIndex(end + 1, !1), this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1, this.blockScalarKeep = !1;
        let i = this.pos;
        for (; ; ) {
          let ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = !0;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1, indent = 0, ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2)
          switch (ch) {
            case " ":
              indent += 1;
              break;
            case `
`:
              nl = i2, indent = 0;
              break;
            case "\r": {
              let next = this.buffer[i2 + 1];
              if (!next && !this.atEnd)
                return this.setNext("block-scalar");
              if (next === `
`)
                break;
            }
            // fallthrough
            default:
              break loop;
          }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent >= this.indentNext) {
          this.blockScalarIndent === -1 ? this.indentNext = indent : this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          do {
            let cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf(`
`, cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        for (ch = this.buffer[i]; ch === " "; )
          ch = this.buffer[++i];
        if (ch === "	") {
          for (; ch === "	" || ch === " " || ch === "\r" || ch === `
`; )
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep)
          do {
            let i2 = nl - 1, ch2 = this.buffer[i2];
            ch2 === "\r" && (ch2 = this.buffer[--i2]);
            let lastChar = i2;
            for (; ch2 === " "; )
              ch2 = this.buffer[--i2];
            if (ch2 === `
` && i2 >= this.pos && i2 + 1 + indent > lastChar)
              nl = i2;
            else
              break;
          } while (!0);
        return yield cst.SCALAR, yield* this.pushToIndex(nl + 1, !0), yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        let inFlow = this.flowLevel > 0, end = this.pos - 1, i = this.pos - 1, ch;
        for (; ch = this.buffer[++i]; )
          if (ch === ":") {
            let next = this.buffer[i + 1];
            if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next = this.buffer[i + 1];
            if (ch === "\r" && (next === `
` ? (i += 1, ch = `
`, next = this.buffer[i + 1]) : end = i), next === "#" || inFlow && flowIndicatorChars.has(next))
              break;
            if (ch === `
`) {
              let cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        return !ch && !this.atEnd ? this.setNext("plain-scalar") : (yield cst.SCALAR, yield* this.pushToIndex(end + 1, !0), inFlow ? "flow" : "doc");
      }
      *pushCount(n) {
        return n > 0 ? (yield this.buffer.substr(this.pos, n), this.pos += n, n) : 0;
      }
      *pushToIndex(i, allowEmpty) {
        let s = this.buffer.slice(this.pos, i);
        return s ? (yield s, this.pos += s.length, s.length) : (allowEmpty && (yield ""), 0);
      }
      *pushIndicators() {
        let n = 0;
        loop: for (; ; ) {
          switch (this.charAt(0)) {
            case "!":
              n += yield* this.pushTag(), n += yield* this.pushSpaces(!0);
              continue loop;
            case "&":
              n += yield* this.pushUntil(isNotAnchorChar), n += yield* this.pushSpaces(!0);
              continue loop;
            case "-":
            // this is an error
            case "?":
            // this is an error outside flow collections
            case ":": {
              let inFlow = this.flowLevel > 0, ch1 = this.charAt(1);
              if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
                inFlow ? this.flowKey && (this.flowKey = !1) : this.indentNext = this.indentValue + 1, n += yield* this.pushCount(1), n += yield* this.pushSpaces(!0);
                continue loop;
              }
            }
          }
          break loop;
        }
        return n;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2, ch = this.buffer[i];
          for (; !isEmpty(ch) && ch !== ">"; )
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, !1);
        } else {
          let i = this.pos + 1, ch = this.buffer[i];
          for (; ch; )
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2]))
              ch = this.buffer[i += 3];
            else
              break;
          return yield* this.pushToIndex(i, !1);
        }
      }
      *pushNewline() {
        let ch = this.buffer[this.pos];
        return ch === `
` ? yield* this.pushCount(1) : ch === "\r" && this.charAt(1) === `
` ? yield* this.pushCount(2) : 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1, ch;
        do
          ch = this.buffer[++i];
        while (ch === " " || allowTabs && ch === "	");
        let n = i - this.pos;
        return n > 0 && (yield this.buffer.substr(this.pos, n), this.pos = i), n;
      }
      *pushUntil(test) {
        let i = this.pos, ch = this.buffer[i];
        for (; !test(ch); )
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, !1);
      }
    };
    exports.Lexer = Lexer;
  }
});

// node_modules/yaml/dist/parse/line-counter.js
var require_line_counter = __commonJS({
  "node_modules/yaml/dist/parse/line-counter.js"(exports) {
    "use strict";
    var LineCounter = class {
      constructor() {
        this.lineStarts = [], this.addNewLine = (offset) => this.lineStarts.push(offset), this.linePos = (offset) => {
          let low = 0, high = this.lineStarts.length;
          for (; low < high; ) {
            let mid = low + high >> 1;
            this.lineStarts[mid] < offset ? low = mid + 1 : high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          let start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports.LineCounter = LineCounter;
  }
});

// node_modules/yaml/dist/parse/parser.js
var require_parser = __commonJS({
  "node_modules/yaml/dist/parse/parser.js"(exports) {
    "use strict";
    var node_process = __require("process"), cst = require_cst(), lexer = require_lexer();
    function includesToken(list, type) {
      for (let i = 0; i < list.length; ++i)
        if (list[i].type === type)
          return !0;
      return !1;
    }
    function findNonEmptyIndex(list) {
      for (let i = 0; i < list.length; ++i)
        switch (list[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return !0;
        default:
          return !1;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          let it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: for (; --i >= 0; )
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      for (; prev[++i]?.type === "space"; )
        ;
      return prev.splice(i, prev.length);
    }
    function arrayPushArray(target, source) {
      if (source.length < 1e5)
        Array.prototype.push.apply(target, source);
      else
        for (let i = 0; i < source.length; ++i)
          target.push(source[i]);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start")
        for (let it of fc.items)
          it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind") && (it.key && (it.value = it.key), delete it.key, isFlowToken(it.value) ? it.value.end ? arrayPushArray(it.value.end, it.sep) : it.value.end = it.sep : arrayPushArray(it.start, it.sep), delete it.sep);
    }
    var Parser = class {
      /**
       * @param onNewLine - If defined, called separately with the start position of
       *   each new line (in `parse()`, including the start of input).
       */
      constructor(onNewLine) {
        this.atNewLine = !0, this.atScalar = !1, this.indent = 0, this.offset = 0, this.onKeyLine = !1, this.stack = [], this.source = "", this.type = "", this.lexer = new lexer.Lexer(), this.onNewLine = onNewLine;
      }
      /**
       * Parse `source` as a YAML stream.
       * If `incomplete`, a part of the last line may be left as a buffer for the next call.
       *
       * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
       *
       * @returns A generator of tokens representing each directive, document, and other structure.
       */
      *parse(source, incomplete = !1) {
        this.onNewLine && this.offset === 0 && this.onNewLine(0);
        for (let lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        incomplete || (yield* this.end());
      }
      /**
       * Advance the parser by the `source` of one lexical token.
       */
      *next(source) {
        if (this.source = source, node_process.env.LOG_TOKENS && console.log("|", cst.prettyToken(source)), this.atScalar) {
          this.atScalar = !1, yield* this.step(), this.offset += source.length;
          return;
        }
        let type = cst.tokenType(source);
        if (type)
          if (type === "scalar")
            this.atNewLine = !1, this.atScalar = !0, this.type = "scalar";
          else {
            switch (this.type = type, yield* this.step(), type) {
              case "newline":
                this.atNewLine = !0, this.indent = 0, this.onNewLine && this.onNewLine(this.offset + source.length);
                break;
              case "space":
                this.atNewLine && source[0] === " " && (this.indent += source.length);
                break;
              case "explicit-key-ind":
              case "map-value-ind":
              case "seq-item-ind":
                this.atNewLine && (this.indent += source.length);
                break;
              case "doc-mode":
              case "flow-error-end":
                return;
              default:
                this.atNewLine = !1;
            }
            this.offset += source.length;
          }
        else {
          let message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source }), this.offset += source.length;
        }
      }
      /** Call at end of input to push out any remaining constructions */
      *end() {
        for (; this.stack.length > 0; )
          yield* this.pop();
      }
      get sourceToken() {
        return {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      *step() {
        let top = this.peek(1);
        if (this.type === "doc-end" && top?.type !== "doc-end") {
          for (; this.stack.length > 0; )
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        let token = error ?? this.stack.pop();
        if (!token)
          yield { type: "error", offset: this.offset, source: "", message: "Tried to pop an empty stack" };
        else if (this.stack.length === 0)
          yield token;
        else {
          let top = this.peek(1);
          switch (token.type === "block-scalar" ? token.indent = "indent" in top ? top.indent : 0 : token.type === "flow-collection" && top.type === "document" && (token.indent = 0), token.type === "flow-collection" && fixFlowSeqItems(token), top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              let it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] }), this.onKeyLine = !0;
                return;
              } else if (it.sep)
                it.value = token;
              else {
                Object.assign(it, { key: token, sep: [] }), this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              let it = top.items[top.items.length - 1];
              it.value ? top.items.push({ start: [], value: token }) : it.value = token;
              break;
            }
            case "flow-collection": {
              let it = top.items[top.items.length - 1];
              !it || it.value ? top.items.push({ start: [], key: token, sep: [] }) : it.sep ? it.value = token : Object.assign(it, { key: token, sep: [] });
              return;
            }
            /* istanbul ignore next should not happen */
            default:
              yield* this.pop(), yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            let last = token.items[token.items.length - 1];
            last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent)) && (top.type === "document" ? top.end = last.start : top.items.push({ start: last.start }), token.items.splice(-1, 1));
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            let doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            this.type === "doc-start" && doc.start.push(this.sourceToken), this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            findNonEmptyIndex(doc.start) !== -1 ? (yield* this.pop(), yield* this.step()) : doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        let bv = this.startBlockValue(doc);
        bv ? this.stack.push(bv) : yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML document`,
          source: this.source
        };
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          let prev = getPrevProps(this.peek(2)), start = getFirstKeyStartProps(prev), sep;
          scalar.end ? (sep = scalar.end, sep.push(this.sourceToken), delete scalar.end) : sep = [this.sourceToken];
          let map = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep }]
          };
          this.onKeyLine = !0, this.stack[this.stack.length - 1] = map;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            if (scalar.source = this.source, this.atNewLine = !0, this.indent = 0, this.onNewLine) {
              let nl = this.source.indexOf(`
`) + 1;
              for (; nl !== 0; )
                this.onNewLine(this.offset + nl), nl = this.source.indexOf(`
`, nl) + 1;
            }
            yield* this.pop();
            break;
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop(), yield* this.step();
        }
      }
      *blockMap(map) {
        let it = map.items[map.items.length - 1];
        switch (this.type) {
          case "newline":
            if (this.onKeyLine = !1, it.value) {
              let end = "end" in it.value ? it.value.end : void 0;
              (Array.isArray(end) ? end[end.length - 1] : void 0)?.type === "comment" ? end?.push(this.sourceToken) : map.items.push({ start: [this.sourceToken] });
            } else it.sep ? it.sep.push(this.sourceToken) : it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              map.items.push({ start: [this.sourceToken] });
            else if (it.sep)
              it.sep.push(this.sourceToken);
            else {
              if (this.atIndentedComment(it.start, map.indent)) {
                let end = map.items[map.items.length - 2]?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start), end.push(this.sourceToken), map.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map.indent) {
          let atMapIndent = !this.onKeyLine && this.indent === map.indent, atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind", start = [];
          if (atNextItem && it.sep && !it.value) {
            let nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              let st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  st.indent > map.indent && (nl.length = 0);
                  break;
                default:
                  nl.length = 0;
              }
            }
            nl.length >= 2 && (start = it.sep.splice(nl[1]));
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              atNextItem || it.value ? (start.push(this.sourceToken), map.items.push({ start }), this.onKeyLine = !0) : it.sep ? it.sep.push(this.sourceToken) : it.start.push(this.sourceToken);
              return;
            case "explicit-key-ind":
              !it.sep && !it.explicitKey ? (it.start.push(this.sourceToken), it.explicitKey = !0) : atNextItem || it.value ? (start.push(this.sourceToken), map.items.push({ start, explicitKey: !0 })) : this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [this.sourceToken], explicitKey: !0 }]
              }), this.onKeyLine = !0;
              return;
            case "map-value-ind":
              if (it.explicitKey)
                if (it.sep)
                  if (it.value)
                    map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                  else if (includesToken(it.sep, "map-value-ind"))
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start, key: null, sep: [this.sourceToken] }]
                    });
                  else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                    let start2 = getFirstKeyStartProps(it.start), key = it.key, sep = it.sep;
                    sep.push(this.sourceToken), delete it.key, delete it.sep, this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key, sep }]
                    });
                  } else start.length > 0 ? it.sep = it.sep.concat(start, this.sourceToken) : it.sep.push(this.sourceToken);
                else if (includesToken(it.start, "newline"))
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                else {
                  let start2 = getFirstKeyStartProps(it.start);
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                  });
                }
              else
                it.sep ? it.value || atNextItem ? map.items.push({ start, key: null, sep: [this.sourceToken] }) : includesToken(it.sep, "map-value-ind") ? this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [], key: null, sep: [this.sourceToken] }]
                }) : it.sep.push(this.sourceToken) : Object.assign(it, { key: null, sep: [this.sourceToken] });
              this.onKeyLine = !0;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              let fs = this.flowScalar(this.type);
              atNextItem || it.value ? (map.items.push({ start, key: fs, sep: [] }), this.onKeyLine = !0) : it.sep ? this.stack.push(fs) : (Object.assign(it, { key: fs, sep: [] }), this.onKeyLine = !0);
              return;
            }
            default: {
              let bv = this.startBlockValue(map);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else atMapIndent && map.items.push({ start });
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop(), yield* this.step();
      }
      *blockSequence(seq) {
        let it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              let end = "end" in it.value ? it.value.end : void 0;
              (Array.isArray(end) ? end[end.length - 1] : void 0)?.type === "comment" ? end?.push(this.sourceToken) : seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                let end = seq.items[seq.items.length - 2]?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start), end.push(this.sourceToken), seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            it.value || includesToken(it.start, "seq-item-ind") ? seq.items.push({ start: [this.sourceToken] }) : it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          let bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop(), yield* this.step();
      }
      *flowCollection(fc) {
        let it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do
            yield* this.pop(), top = this.peek(1);
          while (top?.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              !it || it.sep ? fc.items.push({ start: [this.sourceToken] }) : it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              !it || it.value ? fc.items.push({ start: [], key: null, sep: [this.sourceToken] }) : it.sep ? it.sep.push(this.sourceToken) : Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              !it || it.value ? fc.items.push({ start: [this.sourceToken] }) : it.sep ? it.sep.push(this.sourceToken) : it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              let fs = this.flowScalar(this.type);
              !it || it.value ? fc.items.push({ start: [], key: fs, sep: [] }) : it.sep ? this.stack.push(fs) : Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          let bv = this.startBlockValue(fc);
          bv ? this.stack.push(bv) : (yield* this.pop(), yield* this.step());
        } else {
          let parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep))
            yield* this.pop(), yield* this.step();
          else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            let prev = getPrevProps(parent), start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            let sep = fc.end.splice(1, fc.end.length);
            sep.push(this.sourceToken);
            let map = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep }]
            };
            this.onKeyLine = !0, this.stack[this.stack.length - 1] = map;
          } else
            yield* this.lineEnd(fc);
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf(`
`) + 1;
          for (; nl !== 0; )
            this.onNewLine(this.offset + nl), nl = this.source.indexOf(`
`, nl) + 1;
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = !0;
            let prev = getPrevProps(parent), start = getFirstKeyStartProps(prev);
            return start.push(this.sourceToken), {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: !0 }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = !0;
            let prev = getPrevProps(parent), start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent) {
        return this.type !== "comment" || this.indent <= indent ? !1 : start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        this.type !== "doc-mode" && (docEnd.end ? docEnd.end.push(this.sourceToken) : docEnd.end = [this.sourceToken], this.type === "newline" && (yield* this.pop()));
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop(), yield* this.step();
            break;
          case "newline":
            this.onKeyLine = !1;
          default:
            token.end ? token.end.push(this.sourceToken) : token.end = [this.sourceToken], this.type === "newline" && (yield* this.pop());
        }
      }
    };
    exports.Parser = Parser;
  }
});

// node_modules/yaml/dist/public-api.js
var require_public_api = __commonJS({
  "node_modules/yaml/dist/public-api.js"(exports) {
    "use strict";
    var composer = require_composer(), Document = require_Document(), errors = require_errors(), log = require_log(), identity = require_identity(), lineCounter = require_line_counter(), parser = require_parser();
    function parseOptions(options) {
      let prettyErrors = options.prettyErrors !== !1;
      return { lineCounter: options.lineCounter || prettyErrors && new lineCounter.LineCounter() || null, prettyErrors };
    }
    function parseAllDocuments(source, options = {}) {
      let { lineCounter: lineCounter2, prettyErrors } = parseOptions(options), parser$1 = new parser.Parser(lineCounter2?.addNewLine), composer$1 = new composer.Composer(options), docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (let doc of docs)
          doc.errors.forEach(errors.prettifyError(source, lineCounter2)), doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      return docs.length > 0 ? docs : Object.assign([], { empty: !0 }, composer$1.streamInfo());
    }
    function parseDocument2(source, options = {}) {
      let { lineCounter: lineCounter2, prettyErrors } = parseOptions(options), parser$1 = new parser.Parser(lineCounter2?.addNewLine), composer$1 = new composer.Composer(options), doc = null;
      for (let _doc of composer$1.compose(parser$1.parse(source), !0, source.length))
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      return prettyErrors && lineCounter2 && (doc.errors.forEach(errors.prettifyError(source, lineCounter2)), doc.warnings.forEach(errors.prettifyError(source, lineCounter2))), doc;
    }
    function parse(src, reviver, options) {
      let _reviver;
      typeof reviver == "function" ? _reviver = reviver : options === void 0 && reviver && typeof reviver == "object" && (options = reviver);
      let doc = parseDocument2(src, options);
      if (!doc)
        return null;
      if (doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning)), doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options));
    }
    function stringify(value, replacer, options) {
      let _replacer = null;
      if (typeof replacer == "function" || Array.isArray(replacer) ? _replacer = replacer : options === void 0 && replacer && (options = replacer), typeof options == "string" && (options = options.length), typeof options == "number") {
        let indent = Math.round(options);
        options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
      }
      if (value === void 0) {
        let { keepUndefined } = options ?? replacer ?? {};
        if (!keepUndefined)
          return;
      }
      return identity.isDocument(value) && !_replacer ? value.toString(options) : new Document.Document(value, _replacer, options).toString(options);
    }
    exports.parse = parse;
    exports.parseAllDocuments = parseAllDocuments;
    exports.parseDocument = parseDocument2;
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/index.js
var require_dist = __commonJS({
  "node_modules/yaml/dist/index.js"(exports) {
    "use strict";
    var composer = require_composer(), Document = require_Document(), Schema = require_Schema(), errors = require_errors(), Alias = require_Alias(), identity = require_identity(), Pair = require_Pair(), Scalar = require_Scalar(), YAMLMap = require_YAMLMap(), YAMLSeq = require_YAMLSeq(), cst = require_cst(), lexer = require_lexer(), lineCounter = require_line_counter(), parser = require_parser(), publicApi = require_public_api(), visit2 = require_visit();
    exports.Composer = composer.Composer;
    exports.Document = Document.Document;
    exports.Schema = Schema.Schema;
    exports.YAMLError = errors.YAMLError;
    exports.YAMLParseError = errors.YAMLParseError;
    exports.YAMLWarning = errors.YAMLWarning;
    exports.Alias = Alias.Alias;
    exports.isAlias = identity.isAlias;
    exports.isCollection = identity.isCollection;
    exports.isDocument = identity.isDocument;
    exports.isMap = identity.isMap;
    exports.isNode = identity.isNode;
    exports.isPair = identity.isPair;
    exports.isScalar = identity.isScalar;
    exports.isSeq = identity.isSeq;
    exports.Pair = Pair.Pair;
    exports.Scalar = Scalar.Scalar;
    exports.YAMLMap = YAMLMap.YAMLMap;
    exports.YAMLSeq = YAMLSeq.YAMLSeq;
    exports.CST = cst;
    exports.Lexer = lexer.Lexer;
    exports.LineCounter = lineCounter.LineCounter;
    exports.Parser = parser.Parser;
    exports.parse = publicApi.parse;
    exports.parseAllDocuments = publicApi.parseAllDocuments;
    exports.parseDocument = publicApi.parseDocument;
    exports.stringify = publicApi.stringify;
    exports.visit = visit2.visit;
    exports.visitAsync = visit2.visitAsync;
  }
});

// src/main.mjs
import { existsSync as existsSync3, mkdirSync, readFileSync as readFileSync3, writeFileSync } from "node:fs";
import { dirname as dirname2, join as join3, relative, resolve } from "node:path";

// src/model.mjs
var import_yaml = __toESM(require_dist(), 1);
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";

// src/wording.mjs
var lower = (x) => x[0].toLowerCase() + x.slice(1), a = (noun) => `${/^[aeiou]/.test(noun) ? "an" : "a"} ${noun}`, count = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;
function cut(says, most = 48) {
  if (says.length <= most) return says;
  let [first, ...words2] = says.split(" "), out = first;
  for (let word of words2) {
    if (out.length + 1 + word.length > most) break;
    out += ` ${word}`;
  }
  return `${out}…`;
}
var CAUGHT = [
  [/\b(?:this|these) (?:documents?|files?|folders?|tables?|sections?|diagrams?|models?|lists?|entr(?:y|ies)|yaml)\b/i, "it talks about the file. Say something about the subject instead"],
  [/\b(?:described|shown|listed|drawn|defined|mentioned|modelled|modeled) (?:above|below|here|elsewhere)\b/i, "it points to another place on the page. Name the thing instead"],
  [/\b(?:was|were|has been|have been) (?:renamed|renumbered|consolidated|merged into|split (?:from|into))\b/i, "it tells what was. The change's note says that, and `was` keeps the old name"],
  [/\b(?:TBD|TBC|TODO|FIXME|XXX)\b|\bto be (?:defined|determined|confirmed|decided|completed)\b|\blorem ipsum\b/i, "it keeps a place for something nobody knows yet. Say what is known, and the rest under `unsure`"],
  [/^<[^>]+>$|<(?:name|the|a|an|one|what|who|why|how|when|where)\b[^>]*>/i, "a blank of the template is still to be filled in"]
], caught = (says) => CAUGHT.find(([pattern]) => pattern.test(says))?.[1];
function tooLong(says, most = 34) {
  let long2 = says.split(/(?<=[.!?])\s+/).map((s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length).sort((x, y) => y - x)[0];
  return long2 > most ? long2 : void 0;
}

// src/words.mjs
var field = (is, says, more) => ({ is, says, ...more }), text = (says) => field("text", says), texts = (says) => field("texts", says), yes = (says) => field("yes", says), yesOr = (says) => field("yesOr", says), files = (says) => field("files", says), rows = (under, says) => field("rows", says, { under }), pairs = (says) => field("pairs", says), when = (says) => field("when", says), oneOf = (options, says) => field("oneOf", says, { options }), ref = (to, verbs, says) => field("ref", says, { to, verbs }), refs = (to, verbs, says) => field("refs", says, { to, verbs }), fact = (of, says) => field("fact", says, { of }), facts = (of, says) => field("facts", says, { of }), thing = (fields, says) => field("thing", says, { fields }), things = (fields, says) => field("things", says, { fields }), must = (x) => ({ ...x, must: !0 }), isRef = ({ is }) => is === "ref" || is === "refs", isFact = ({ is }) => is === "fact" || is === "facts", isText = ({ is }) => is === "text" || is === "texts", labelOf = ({ says }) => says.split(/[:;,.(]/)[0].trim(), NAMED = {
  id: must(text("The key that other things name it by: small words with hyphens between them, such as `book-a-repair`")),
  name: must(text("What people call it"))
}, SAID = { ...NAMED, says: must(text("What it is, in one sentence or two")) }, KNOWN = {
  was: texts("What it was called before: an old name or number, or the thing it replaces. Whoever holds an older record still finds it"),
  unsure: text("What nobody has confirmed about it yet. The page shows it, and the check asks no more of it"),
  source: text("Where this is known from: who said it and when, or a file of the project")
}, SHARED = {
  planned: when("Still to come, with what brings it"),
  until: when("There today, with what takes it away"),
  offered: yes("Open to the other domains. Left out, it serves only its own"),
  shared: yesOr("It stands in the larger model too, since others there depend on it: `yes`, or the name it has there"),
  ...KNOWN
}, COMMON = { ...NAMED, ...SHARED }, STAGES = ["Prototype", "Production"], HELD = ["stops", "does", "flags", "in_part", "counted", "people"], BANDS = ["direction", "delivery", "support", "improvement"], STEP = {
  ...NAMED,
  kind: oneOf(["task", "choice", "wait"], "The sort of step: something to do, to choose or to wait for. Left out, it is a task"),
  who: ref("people", ["is done by", "does"], "Who does it"),
  also: refs("people", ["may also be done by", "may also do"], "Others who may do it as well"),
  by: oneOf(["auto", "rule"], "How it happens without anybody: `auto` where it does so by itself, `rule` where a rule settles it"),
  rule: ref("rules", ["keeps the rule", "is kept in"], "The rule that settles it"),
  allowed: fact("permissions", "The right that the software asks for here. Whoever does the step needs to have it"),
  page: fact("pages", "The page where it is done"),
  tested_by: facts("tests", "The tests that go through it"),
  data: things({
    thing: must(ref("data", ["uses", "is used in"], "The data, by its id")),
    does: must(oneOf(["reads", "creates", "changes", "removes"], "What happens to it")),
    from: text("Its state before the step"),
    to: text("Its state once the step is done"),
    sets: texts("The attributes that are filled in")
  }, "The data it touches, and what happens to it"),
  note: text("Something to know before doing it"),
  ways: things({
    says: must(text("One answer")),
    to: text("Where this answer leads: the id of a step, or `end`. Left out, to the step that follows")
  }, "The answers that a choice may have, and where each leads"),
  to: text("Where it goes on: the id of a step, or `end`. Left out, with the step that follows"),
  planned: SHARED.planned,
  until: SHARED.until
}, ASKS = things({
  says: must(text("The request, as somebody would put it")),
  who: refs("people", ["is asked by", "asks for"], "Who would ask. Left out, anybody it is for"),
  how: must(text("What happens then")),
  page: fact("pages", "The page that answers it"),
  tested_by: facts("tests", "The tests that hold it"),
  planned: SHARED.planned
}, "What people ask of it: the request as they would put it, and what they get for it"), SUBJECT = {
  ...SAID,
  part_of: thing({
    name: must(text("What the larger one is called")),
    at: text("Where its model stands: a folder of this repository, or a copy of what `archreator json` gives"),
    serves: texts("What this is for there, beside the goals: its processes and abilities, by their ids or names")
  }, "The larger model this one belongs to. The goals here serve the goals there"),
  repository: thing({
    url: must(text("The address of the repository")),
    branch: must(text("The branch that the links lead to"))
  }, "Where its files are, so that a page can link to them"),
  need: thing({
    says: must(text("The need itself, as one sentence")),
    because: things({
      says: must(text("What presses: something that changed, outside or inside")),
      found: text("What was found when somebody looked at it")
    }, "Why it matters now"),
    today: texts("The way people manage now"),
    pains: things({
      says: must(text("What hurts")),
      answered_by: refs("*", ["is answered by", "answers what hurts"], "What answers it: a process, a service or an ability")
    }, "What hurts today"),
    after: things({
      says: must(text("What is different")),
      brought_by: refs("*", ["is brought by", "brings"], "What brings it")
    }, "What is different after"),
    signs: texts("What people will notice once it works")
  }, "Why it exists"),
  stage: thing({
    now: must(oneOf(STAGES, "Where it stands")),
    next: oneOf(STAGES, "Where it is going"),
    question: text("What a prototype has to answer")
  }, "Whether it is still being tried, or people rely on it"),
  owed: things({
    says: must(text("What was skipped")),
    due: must(text("What makes it due")),
    state: oneOf(["owed", "paid", "dropped", "carried"], "Owed when left out"),
    how: text("Where it was paid or carried, or why it was dropped")
  }, "What a prototype skipped. All of it is settled before people rely on it"),
  qualities: things({
    name: must(text("The quality, in a word or two")),
    says: must(text("The promise, and what keeps it"))
  }, "What it has to be good at"),
  principles: things({
    ...SAID,
    rules_out: text("What it says no to. A principle that rules nothing out decides nothing"),
    ...KNOWN
  }, "What every change has to respect"),
  risks: things({
    name: must(text("The risk, in a few words")),
    says: must(text("What may go wrong, or what nobody has settled"))
  }, "What is not safe yet"),
  leaves_out: texts("What is left out on purpose, so that nobody takes it for an oversight"),
  next: things({
    ...SAID,
    state: oneOf(["to come", "under way", "reached", "given up"], "How far along it is; to come when left out"),
    waits_for: text("What stands in its way"),
    goals: refs("goals", ["moves", "is moved by"], "The goals it brings nearer"),
    ...KNOWN
  }, "What comes next, in order: each a state to reach, never a date"),
  ...KNOWN
}, PARTS = {
  app: {
    one: !0,
    noun: "application",
    says: "The application itself: why it exists, how far along it is, and what was put off",
    asks: "What is this, and why does it exist?",
    proof: "The person it is built for says it",
    archimate: "Application component",
    fields: SUBJECT
  },
  organisation: {
    one: !0,
    noun: "organisation",
    says: "The organisation itself, and the need it answers",
    asks: "What is this, and why does it exist?",
    proof: "The person who leads it says it",
    archimate: "Business actor",
    fields: SUBJECT
  },
  goals: {
    noun: "goal",
    says: "What should become true, and what shows that it has",
    asks: "What has to become true?",
    proof: "A measure, or a sign that people can see",
    archimate: "Goal",
    fields: {
      ...SAID,
      state: oneOf(["proposed", "agreed", "partly reached", "reached"], "Where it stands"),
      serves: things({
        goal: must(text("A goal of the larger model, by its id or its name there")),
        why: must(text("What this adds to it"))
      }, "The goals above it that it serves, where this model is part of a larger one"),
      measures: refs("measures", ["is measured by", "measures"], "The measures that tell whether it is reached"),
      shown_by: text("How it is known: what people will see, where nothing is counted"),
      ...SHARED
    }
  },
  people: {
    noun: "person",
    says: "Everybody it is for and everybody who works on it, an AI member too, with what each of them needs",
    asks: "Who is it for, and who does the work?",
    proof: "A role in the software",
    archimate: "Business role",
    fields: {
      ...SAID,
      role: fact("roles", "Their role in the software"),
      filled_by: refs("people", ["is filled by", "also works as"], "Who does it today, where it is a role and not a person"),
      quote: text("What one of them would say about it today"),
      jobs: texts("What they are trying to do. Whoever has jobs here is a customer, so the check looks for what is meant for them"),
      pains: things({
        says: must(text("What hurts")),
        relief: text("What takes it away")
      }, "What hurts: the worst first, each with its relief"),
      gains: things({
        says: must(text("What they hope for")),
        by: text("What brings it")
      }, "What they hope for: the most wanted first, each with where it comes from"),
      ai: thing({
        alone: must(texts("What it decides by itself")),
        never: texts("What it never decides"),
        asks: must(ref("people", ["asks", "decides for"], "The person who decides the rest"))
      }, "It is an AI member of the team, and this is how far it may go"),
      ...SHARED
    }
  },
  products: {
    noun: "product",
    organisation: !0,
    says: "What it sells or gives away as a whole: for whom, how people come to it, what comes in and what it costs",
    asks: "What do we offer, and how does it pay?",
    proof: "The services inside it",
    archimate: "Product",
    fields: {
      ...SAID,
      for: must(refs("people", ["is for", "is offered"], "Whom it is for: the most important first")),
      services: refs("services", ["holds", "is part of"], "The services inside it"),
      worth: text("Why they would choose it"),
      channels: things({
        name: must(text("The way")),
        says: text("What happens there"),
        for: refs("people", ["brings", "comes through"], "Whom it brings; everybody the product is for when left out"),
        planned: SHARED.planned
      }, "How people come to it"),
      kept_by: text("How they are kept: on their own, through a community, or by one person who knows them"),
      income: things({
        says: must(text("What comes in")),
        from: refs("people", ["comes from", "gives"], "Who gives it"),
        money: yes("It is money")
      }, "What comes in for it, money or not"),
      costs: things({
        says: must(text("What it costs")),
        main: yes("It is the largest")
      }, "What it costs to offer"),
      takes: texts("What it takes that is hard to get: somebody's time, knowledge, a thing you own"),
      partners: refs("partners", ["depends on", "is needed for"], "Whom it depends on"),
      limit: text("What keeps it from growing"),
      terms: text("What both sides agree to"),
      goals: refs("goals", ["serves", "is served by"], "The goals it serves"),
      model: text("Where its own model stands, when it has one"),
      ...SHARED
    }
  },
  journey: {
    noun: "stage",
    organisation: !0,
    says: "How somebody gets from the first contact to the result, stage by stage, in order",
    asks: "How does the value reach them?",
    proof: "The processes and abilities behind each stage",
    archimate: "Value stream",
    fields: {
      ...SAID,
      abilities: refs("abilities", ["takes", "is used in"], "The abilities it takes"),
      processes: refs("processes", ["is done through", "happens in"], "The processes it is done through"),
      ...SHARED
    }
  },
  abilities: {
    noun: "ability",
    organisation: !0,
    says: "What it must be able to do, each a noun, not a task",
    asks: "What must we be good at?",
    proof: "The people, processes or software that give it",
    archimate: "Capability",
    fields: {
      ...SAID,
      part_of: ref("abilities", ["is part of", "is made of"], "The wider ability it is a piece of"),
      goals: refs("goals", ["serves", "takes the ability"], "The goals that need it"),
      by: refs("*", ["is given by", "gives the ability"], "What gives it: people, processes, parts of the software"),
      takes: texts("What it takes: people's time, knowledge, a thing you own"),
      lacks: text("What is missing for it to be good enough"),
      ...SHARED
    }
  },
  services: {
    noun: "service",
    says: "What people get from it",
    asks: "What do they get?",
    proof: "A process that delivers it",
    archimate: "Business service",
    fields: {
      ...SAID,
      for: must(refs("people", ["is for", "gets"], "Whom it is for: the most important first")),
      goals: must(refs("goals", ["serves", "is served by"], "The goals it serves")),
      asks: ASKS,
      offers: things({
        ...SAID,
        for: refs("people", ["is for", "gets"], "Who comes for this part. Left out, all whom the service is for"),
        asks: ASKS,
        planned: SHARED.planned,
        until: SHARED.until,
        ...KNOWN
      }, "Its parts, where people come for more than one thing"),
      ...SHARED
    }
  },
  processes: {
    noun: "process",
    says: "The work, step by step: who does what, with which data and under which rule",
    asks: "Who does what?",
    proof: "A permission, a page and a test for each step",
    archimate: "Business process",
    fields: {
      ...NAMED,
      says: must(text("The process in one sentence, with who does what")),
      services: refs("services", ["delivers", "is delivered by"], "The services it delivers"),
      offer: refs("offers", ["delivers", "is delivered by"], "The part that it delivers, where a service has several: the id of one of its `offers`"),
      part_of: ref("processes", ["is part of", "is made of"], "The wider process it is a piece of"),
      band: oneOf(BANDS, "What sort of work it is, in an organisation: it sets the direction, delivers, supports, or improves"),
      starts: must(text("What starts it")),
      needs: text("What has to be there before it can start"),
      gives: must(text("What is there once it is done")),
      hands: things({
        to: must(ref("processes", ["hands on to", "gets something from"], "The process that gets it")),
        what: must(text("The thing that is handed on"))
      }, "What it hands on to other processes"),
      owner: must(ref("people", ["is answered for by", "answers for"], "Who answers for it")),
      rules: refs("rules", ["keeps the rule", "is kept in"], "The rules that hold from its first step to its last"),
      measures: refs("measures", ["is measured by", "measures"], "The measures that tell how well it goes"),
      steps: things(STEP, "The steps, from the first to the last"),
      exceptions: things({
        name: must(text("What is different this time")),
        says: must(text("What people do about it")),
        tested_by: facts("tests", "The tests that go through it")
      }, "When it does not go as usual"),
      decisions: facts("decisions", "The decisions it rests on"),
      ...SHARED
    }
  },
  rules: {
    noun: "rule",
    says: "What must hold: a sentence for each, why it is there, and a case that shows it",
    asks: "What must always hold?",
    proof: "Its table, tried on the software",
    archimate: "Business rule",
    fields: {
      ...NAMED,
      name: must(text("The rule in one sentence, said so that somebody can follow it")),
      group: text("The moment it matters, such as before a booking is made. Rules with the same moment are shown together"),
      held: must(oneOf(HELD, "Who sees to it. The software: it `stops` what goes against the rule, `does` what the rule says, `flags` where somebody should look, or covers it `in_part`. A measure, where it is `counted`. Or `people`, and nothing else")),
      why: must(text("What goes wrong without it")),
      example: must(text("A case that shows it, with made-up names")),
      not_met: text("What follows where it is broken"),
      exception: text("Where it does not apply"),
      note: text("What nobody has settled about it yet"),
      counted_by: ref("measures", ["is counted by", "counts how often this holds"], "The measure that shows how often it is kept, where `held` says `counted`"),
      about: refs("data", ["is about", "keeps to the rule"], "The data it is about"),
      table: thing({
        asks: must(text("The question, as somebody would put it")),
        needs: must(texts("What the answer depends on, a heading for each")),
        gives: must(texts("What comes out, a heading for each")),
        rows: must(things({
          when: must(rows("needs", "The case: a value under each heading of `needs`, left empty where any will do")),
          then: must(rows("gives", "The answer: a value under each heading of `gives`"))
        }, "The cases. They are read from the top, and the first that fits gives the answer"))
      }, "Every case with its answer, where there is more than one. The sentence comes first, and the table proves it"),
      tested_by: facts("tests", "The tests that hold it"),
      decisions: facts("decisions", "The decisions it rests on"),
      ...SHARED
    }
  },
  data: {
    noun: "kind of data",
    says: "What has to be known, with its states and who keeps it",
    asks: "What has to be known?",
    proof: "The tables and the states in the software",
    archimate: "Business object",
    fields: {
      ...SAID,
      group: text("Its purpose, for data that only the software needs, such as signing in. Data with the same purpose is shown together"),
      part_of: ref("data", ["is part of", "is made of"], "The wider data it is a piece of"),
      owner: ref("people", ["is owned by", "owns"], "Who decides what is right in it"),
      class: text("How private it is, in the organisation's own words, such as Public"),
      handling: text("What stays hidden, and for whom"),
      kept_in: text("Where it is kept: on paper, in a spreadsheet, in another system. For what no table of this software keeps"),
      mastered_by: text("The system that owns it, where that is another one"),
      tables: facts("tables", "Its tables in the software"),
      states: pairs("The states it goes through, each as people say it and as the software does"),
      attributes: texts("What is written down about each one"),
      examples: { ...rows("attributes", "Examples that are made up, each with a value under every attribute"), many: !0 },
      nested: things({
        of: must(text("The attribute that holds it")),
        for: text("The kinds that have this piece; left out, every one has it"),
        name: must(text("What this piece of it is called")),
        key: fact("nested", "What the software calls it"),
        many: yes("There may be several"),
        fields: must(texts("What is written down in it")),
        example: texts("An example that is made up, with a value for each")
      }, "What an attribute holds, where it has pieces of its own, such as a document or JSON"),
      ties: things({
        says: must(text("The words between the two, read from this one, such as `is made for`")),
        to: must(ref("data", ["is tied to", "is tied to"], "The data at the other end")),
        ends: { ...oneOf(["1", "many"], "How many at each end: here first, then there"), many: 2 }
      }, "What joins it to other data"),
      ...SHARED
    }
  },
  measures: {
    noun: "measure",
    says: "The numbers that matter: how each is worked out, and what it should be",
    asks: "How do we know?",
    proof: "The number the software gives",
    archimate: "Measure",
    fields: {
      ...SAID,
      formula: must(text("How it is worked out")),
      target: text("The target that was agreed"),
      indicator: fact("indicators", "What the software calls it, where it counts it"),
      explains: refs("measures", ["explains", "is explained by"], "The measures it explains"),
      about: refs("data", ["counts", "is counted by"], "The data it counts"),
      ...SHARED
    }
  },
  partners: {
    noun: "partner",
    organisation: !0,
    says: "Whom it depends on outside, and on which terms",
    asks: "Whom do we depend on?",
    proof: "The terms both sides agreed to",
    archimate: "Business actor, with a contract",
    fields: {
      ...SAID,
      terms: text("What both sides agree to"),
      instead: text("What happens without them, or who could take their place"),
      ...SHARED
    }
  },
  connects: {
    noun: "connection",
    says: "The other systems, and what passes between them and this one",
    asks: "What does it work with?",
    proof: "The contract, or the address in the software",
    archimate: "Application interface",
    fields: {
      ...NAMED,
      with: must(text("The system at the other end")),
      does: must(oneOf(["reads", "sends", "both"], "The way data goes: `reads` brings it here, `sends` takes it there")),
      carries: refs("data", ["carries", "crosses"], "The data that crosses it"),
      through: must(text("How the two are joined, with the address")),
      contract: files("The file in which both sides agreed on what passes"),
      ...SHARED
    }
  },
  parts: {
    noun: "part",
    says: "What does the work: the software, piece by piece with its files, and whatever else takes part",
    asks: "What does it?",
    proof: "The files it names",
    archimate: "Application component",
    fields: {
      ...SAID,
      serves: refs("processes", ["serves", "is served by"], "The processes it serves"),
      keeps: refs("data", ["keeps", "is kept by"], "The data it keeps"),
      code: files("Its files and folders. What is only planned has none yet"),
      made_of: text("What it is, where it is no file of this project, such as a spreadsheet"),
      runs_on: text("Where it runs, where that matters to the people who use it"),
      model: text("Where its own model stands, when it has one"),
      open: files("The files that it opens to other domains"),
      pages: facts("pages", "Its pages"),
      api: facts("operations", "Its groups of operations"),
      commands: facts("commands", "Its commands"),
      jobs: facts("jobs", "Its jobs"),
      decisions: facts("decisions", "The decisions it rests on"),
      ...SHARED
    }
  },
  domains: {
    noun: "domain",
    says: "The areas of the business, each with somebody who says yes inside it",
    asks: "Who decides in which area?",
    proof: "The folder it stands in",
    archimate: "Grouping",
    fields: {
      ...NAMED,
      says: text("What the area is about"),
      owner: must(ref("people", ["is led by", "leads"], "Who decides what is right in it")),
      ...SHARED
    }
  },
  security: {
    one: !0,
    noun: "security",
    says: "What protects it, and what is still to do",
    asks: "What protects it?",
    proof: "The files that do it",
    archimate: "Requirement",
    fields: {
      note: text("Something to know about all of it"),
      checklist: must(things({
        group: must(text("The group, such as signing in")),
        measures: must(things({
          says: must(text("What protects")),
          how: must(text("How it does that, or what is still missing")),
          files: files("The files that do it"),
          state: oneOf(["in_place", "to_do"], "Whether it is in place. Left out, it is")
        }, "What protects there"))
      }, "The checklist, one group after another"))
    }
  }
}, SIZES = [
  { name: "To begin with", says: "A small application needs no more than these", parts: ["app", "goals", "people", "services", "processes", "rules", "data", "parts"] },
  { name: "As it grows", says: "Each when the model has something to say there", parts: ["measures", "connects", "security", "domains"] },
  { name: "For an organisation", says: "`organisation` stands in place of `app`, and these come with it", parts: ["organisation", "products", "journey", "abilities", "partners"] }
], FACTS = {
  ...Object.fromEntries("roles permissions pages tables nested tests indicators operations commands jobs decisions".split(" ").map((all) => [all, all.slice(0, -1)])),
  operations: "group of operations",
  nested: "piece of a document"
}, NOUN = {
  "*": "thing",
  offers: "part of a service",
  principles: "principle",
  next: "next step",
  ...Object.fromEntries(Object.entries(PARTS).map(([key, part]) => [key, part.noun]))
}, SORTS = ["text", "texts", "yes", "files", "oneOf", "fact", "facts", "thing", "things"];
function addWords({ facts: facts2, all, ...parts2 }, say) {
  let wrong = (there, { is, says, of, options }, inner) => {
    if (there && is !== there.is) return `this word is there already, and it holds ${there.is}`;
    if (!there && !SORTS.includes(is)) return `a word may hold ${SORTS.join(", ")}, and not ${is}`;
    if (!says) return "nothing says what this word means: `says`";
    if (is === "oneOf" && !options?.length) return "nothing says which words it may be: `options`";
    if (isFact({ is }) && !FACTS[of]) return `nothing says what of the software it names: \`of\`, one of ${Object.keys(FACTS).join(", ")}`;
    if (["thing", "things"].includes(is) && !inner && !there) return "nothing says what may stand in it: `fields`";
  }, add = (fields, words2, at) => {
    if (typeof words2 != "object" || Array.isArray(words2)) return say(at, "words belong here, each with what it says");
    for (let [key, given2] of Object.entries(words2 ?? {})) {
      let there = fields[key], { fields: inner, must: must2, ...more } = typeof given2 == "string" ? { says: given2 } : given2 ?? {}, word = { is: "text", ...there, ...more, ...[!0, "yes"].includes(must2) && { must: !0 } }, why = wrong(there, word, inner);
      if (why) {
        say(`${at} › ${key}`, why);
        continue;
      }
      word.options && (word.options = word.options.map(String)), inner && add(word.fields ??= {}, inner, `${at} › ${key}`), fields[key] = word;
    }
  };
  for (let [kind, one] of Object.entries(facts2 ?? {}))
    typeof one == "string" ? FACTS[kind] = one : say(`facts › ${kind}`, "say what one of them is called, such as `tools: tool`");
  if (all) {
    add(COMMON, all, "all");
    for (let { one, fields } of Object.values(PARTS)) for (let key of Object.keys(one ? {} : all)) COMMON[key] && (fields[key] = COMMON[key]);
  }
  for (let [part, words2] of Object.entries(parts2))
    PARTS[part] ? add(PARTS[part].fields, words2, part) : say(part, "a model has no such part, so it has no words to add to");
}

// src/model.mjs
var many = (x) => [x ?? []].flat(), isWords = (x) => typeof x == "string" && x.trim() !== "", oneLine = (x) => x.trim().split(/\s+/).join(" ");
function called(x, place) {
  let known = ["id", "name", "group", "thing", "goal"].find((word) => x?.[word]);
  return known ? x[known] : isWords(x?.says) ? `“${cut(x.says)}”` : `number ${place + 1}`;
}
function within(n, a2, b) {
  let same2 = 0;
  for (; same2 < a2.length && a2[same2] === b[same2]; ) same2++;
  let [x, y] = [a2.slice(same2), b.slice(same2)];
  return Math.abs(x.length - y.length) > n ? !1 : !x || !y ? !0 : n > 0 && [[x.slice(1), y], [x, y.slice(1)], [x.slice(1), y.slice(1)]].some(([p, q]) => within(n - 1, p, q));
}
function near(word, options) {
  let [said2, ...there] = [word, ...options].map(String), most = Math.min(3, Math.max(1, Math.floor(said2.length / 4)));
  for (let n = 0; n <= most; n++) {
    let hit = there.find((x) => within(n, said2.toLowerCase(), x.toLowerCase()));
    if (hit) return hit;
  }
}
function meant(word, options) {
  let hit = near(word, options);
  return hit ? `. Did you mean ${hit}?` : "";
}
var pieces = (path) => path.split("/").filter((x) => x && x !== "."), fits = (name, piece) => name === piece || (name[0] === "*" ? [...piece, ""].some((_, i) => fits(name.slice(1), piece.slice(i))) : !!name && name[0] === piece[0] && fits(name.slice(1), piece.slice(1)));
function holds(path, file) {
  let there = pieces(file);
  return pieces(path).every((name, i) => there[i] !== void 0 && fits(name, there[i]));
}
var inside = (folder) => existsSync(folder) && statSync(folder).isDirectory() ? readdirSync(folder) : [];
function stands(root, path) {
  return pieces(path).reduce((folders, name) => folders.flatMap((at) => (name.includes("*") ? inside(at).filter((x) => fits(name, x)) : [name]).map((x) => join(at, x)).filter(existsSync)), [root]).length > 0;
}
function onDisk(root) {
  let folder = join(root, "architecture");
  return existsSync(folder) ? readdirSync(folder, { recursive: !0 }).map((name) => `architecture/${name.replaceAll("\\", "/")}`).filter((at) => /\.(yaml|md)$/.test(at) && statSync(join(root, at)).isFile()).sort().map((at) => ({ at, text: readFileSync(join(root, at), "utf8") })) : [];
}
function reader(say) {
  let no = (at, why) => {
    say(at, why);
  }, shown = (x) => JSON.stringify(x), text2 = (x, at) => isWords(x) ? oneLine(x) : no(at, x && typeof x == "object" ? "one text belongs here. Where it has a colon in it, put it in quotes" : `a text belongs here, not ${shown(x)}. A number or a yes goes in quotes`), word = (x, at) => isWords(x) || typeof x == "number" ? String(x) : no(at, `a name belongs here, not ${shown(x)}`), option = (x, at, { options }) => options.includes(String(x)) ? String(x) : no(at, `it may say ${options.join(", ")}, and says ${typeof x == "object" ? shown(x) : x}`), row = (x, at) => Array.isArray(x) ? x.map((cell) => (cell ?? "") === "" ? "" : text2(cell, at) ?? "") : no(at, "a list belongs here, with a value under each heading"), each = (one, all, at, field2) => all.map((x, i) => one(x, all.length > 1 ? `${at}, ${i + 1}` : at, field2)).filter((x) => x !== void 0), several = (one) => (x, at, field2) => each(one, many(x), at, field2), sorts = {
    text: text2,
    ref: text2,
    fact: word,
    when: word,
    texts: several(text2),
    refs: several(text2),
    files: several(text2),
    facts: several(word),
    yes: (x, at) => x === !0 || x === "yes" || no(at, "it says yes, or is left out"),
    yesOr: (x, at) => x === !0 || x === "yes" || text2(x, at),
    oneOf: (x, at, field2) => field2.many ? many(x).length === field2.many ? several(option)(x, at, field2) : no(at, `it takes ${field2.many} words, each one of ${field2.options.join(", ")}`) : option(x, at, field2),
    pairs: (x, at) => Array.isArray(x) ? Object.fromEntries(several(text2)(x, at).map((ours) => [ours, null])) : !x || typeof x != "object" ? no(at, "words belong here: a list of them, or each with the software's word beside it") : Object.fromEntries(Object.entries(x).map(([ours, theirs]) => [ours, theirs === null ? null : String(theirs)])),
    rows: (x, at, field2) => field2.many ? Array.isArray(x) ? each(row, x, at) : no(at, "a list belongs here, and each of its rows is a list too") : row(x, at),
    thing: (x, at, field2) => thing2(x, at, field2.fields),
    things: (x, at, field2) => many(x).map((one, i) => thing2(one, `${at} › ${called(one, i)}`, field2.fields)).filter(Boolean)
  };
  function thing2(x, at, fields) {
    let words2 = Object.keys(fields);
    if (isWords(x)) {
      let needed = words2.filter((w) => fields[w].must);
      return no(at, `one text is not enough here. It takes ${(needed.length ? needed : words2).join(", ")}`);
    }
    if (!x || typeof x != "object" || Array.isArray(x)) return no(at, "there is nothing here that can be read");
    for (let w of Object.keys(x))
      words2.includes(w) || say(at, x[w] === null && w.includes(" ") ? `“${w}” was cut off by the comma before it. Put the whole text in quotes` : `there is no word '${w}' here${meant(w, words2)}`);
    let out = {};
    for (let w of words2) {
      let value = x[w] ?? void 0;
      value === void 0 && fields[w].must && say(at, `'${w}' is missing: ${lower(fields[w].says)}`);
      let read2 = value === void 0 ? void 0 : sorts[fields[w].is](value, `${at} › ${w}`, fields[w]);
      read2 !== void 0 && (out[w] = read2);
    }
    return out;
  }
  return thing2;
}
var SLIPS = {
  BLOCK_AS_IMPLICIT_KEY: "a text with a colon in it goes in quotes",
  BAD_SCALAR_START: "a text that begins with a sign goes in quotes",
  UNEXPECTED_TOKEN: "a text with quotes or a sign in it goes in quotes as a whole",
  MULTILINE_IMPLICIT_KEY: "a space is missing after a colon, or a text runs over two lines without quotes",
  MISSING_CHAR: "something is missing: the quote that ends a text, or the dash that begins one of a list",
  BAD_INDENT: "a bracket is never closed, or the next line begins too far to the left",
  TAB_AS_INDENT: "a line begins with a tab. Use spaces",
  DUPLICATE_KEY: "one thing uses the same word twice",
  MULTIPLE_DOCS: "a line of dashes begins a second document. Put it in a file of its own"
};
function partsIn({ at, text: text2 }, say) {
  let doc = (0, import_yaml.parseDocument)(text2, { uniqueKeys: !0 }), [slip] = doc.errors;
  if (slip)
    return void say(slip.linePos ? `${at}:${slip.linePos[0].line}` : at, `this cannot be read. ${SLIPS[slip.code] ? `Probably ${SLIPS[slip.code]}` : slip.message.split(`
`)[0]}`);
  (0, import_yaml.visit)(doc, {
    Scalar(_, { type, source }, around) {
      type === "PLAIN" && source.includes("?") && around.some((x) => x.flow) && say(at, `a question mark between brackets needs quotes around its text, or other readers of YAML stop there: ${cut(source)}`);
    }
  });
  let all = doc.toJS() ?? {};
  return typeof all == "object" && !Array.isArray(all) ? Object.entries(all) : (say(at, "a file begins with the name of a part, such as `goals:`"), []);
}
var OWN = "architecture/words.yaml";
function ownWords(files3) {
  let found = [], file = files3.find(({ at }) => at === OWN);
  return file && addWords(Object.fromEntries(partsIn(file, (where, why) => found.push({ where, why })) ?? []), (at, why) => found.push({ where: `${OWN} › ${at}`, why })), found;
}
function listIn(text2 = "") {
  let lines = [""];
  for (let line2 of text2.split(`
`)) {
    let point = /^(?:[-*]|\d+\.) (.*)/.exec(line2);
    point ? lines.push(point[1]) : lines[lines.length - 1] += ` ${line2}`;
  }
  let [before, ...points] = lines.map(oneLine);
  return { before, points };
}
function rowsIn(text2 = "") {
  return text2.split(`
`).map((x) => x.trim()).filter((x) => x.startsWith("|")).map((x) => x.replace(/\|$/, "").split("|").slice(1).map(oneLine)).slice(2).filter((cells) => cells.some(Boolean));
}
function documents(files3, folder) {
  let out = [];
  for (let { at, text: text2 } of files3) {
    let number = new RegExp(`^architecture/${folder}/0*(\\d+)_.+\\.md$`).exec(at)?.[1];
    if (!number) continue;
    let under = {}, heading2 = "";
    for (let line2 of text2.replace(/<!--[\s\S]*?-->/g, "").split(`
`))
      line2.startsWith("## ") ? heading2 = line2.slice(3).trim() : under[heading2] = `${under[heading2] ?? ""}${line2}
`;
    let top = (under[""] ?? "").split(`
`), title = top.find((x) => x.startsWith("# "))?.slice(2) ?? basename(at, ".md"), status = top.map((x) => /^\*\*Status:(.*?)\*\*/.exec(x)?.[1]).find(Boolean), [why] = top.filter((x) => !/^(# |\*\*Status:)/.test(x)).join(`
`).trim().split(/\n\s*\n/);
    out.push({ number, at, title: title.replace(/^\d+\s*[—–-]/, "").trim(), status: status?.trim().toLowerCase(), why: oneLine(why), under });
  }
  return out;
}
var notes = (files3) => documents(files3, "changes").map(({ number, under, ...told }) => {
  let { before: question, points: answers2 } = listIn(under["One question"]), confirmed2 = rowsIn(under.Confirmed).map(([who, when2, what]) => ({ who, when: when2, what }));
  return { number: Number(number), ...told, open: told.status !== "closed", decided: listIn(under["Decided for you"]).points, question: question || void 0, answers: answers2, confirmed: confirmed2 };
}).sort((a2, b) => a2.number - b.number);
function* named(model, subject) {
  for (let { part, thing: thing2 } of thingsOf(model)) yield { ...thing2, part };
  for (let part of ["principles", "next"]) for (let x of many(subject?.[part])) yield { ...x, part };
  for (let { id, domain, offers } of model.services) for (let x of many(offers)) yield { ...x, ...domain && { domain }, part: "offers", service: id };
}
function read(files3, found = []) {
  let say = (where, why) => found.push({ where, why }), readThing = reader(say), model = Object.fromEntries(Object.keys(PARTS).map((part) => [part, PARTS[part].one ? null : []])), ours = files3.filter(({ at }) => at.endsWith(".yaml") && at !== OWN).map((file) => ({ at: file.at, parts: partsIn(file, say) })), from = {};
  for (let { at, parts: parts2 = [] } of ours) {
    let [, folder, deeper] = at.split("/");
    for (let [part, value] of parts2) {
      if (!PARTS[part]) {
        say(at, `a model has no part '${part}'${meant(part, Object.keys(PARTS))}`);
        continue;
      }
      (from[part] ??= []).push(at);
      let { one, fields } = PARTS[part];
      if (one)
        model[part] && say(at, `'${part}' was said before, and a model has only one`), model[part] = readThing(value, part, fields) ?? null;
      else if (value && !Array.isArray(value)) say(at, `'${part}' holds several. Begin each one with a dash`);
      else {
        let things2 = many(value).map((x, i) => readThing(x, x?.id ?? `${part}, ${called(x, i)}`, fields)).filter(Boolean);
        model[part].push(...things2.map((x) => deeper ? { ...x, domain: folder } : x));
      }
    }
  }
  let subject = model.app ?? model.organisation;
  ours.length ? !subject && ours.every((x) => x.parts) ? say("architecture/", "nothing says what this is about. Begin with `app` or with `organisation`") : model.app && model.organisation && say("architecture/", "this is about an application or about an organisation. One model cannot be about both") : say("architecture/", "there is no model yet. It begins with a file such as architecture/model.yaml");
  let [only, second] = model.domains;
  if (only && !second) for (let { part, thing: thing2 } of thingsOf(model)) !PARTS[part].one && part !== "domains" && (thing2.domain ??= only.id);
  let items = /* @__PURE__ */ new Map();
  for (let x of named(model, subject))
    x.id && (x.id.split("-").every((w) => /^[a-z0-9]+$/.test(w)) || say(x.id, "an id has small letters and numbers, with hyphens between its words"), items.has(x.id) ? say(x.id, `${items.get(x.id).name} and ${x.name} have the same id`) : items.set(x.id, x));
  return { model, subject, items, changes: notes(files3), decisions: documents(files3, "decisions"), found, from, files: ours.map(({ at }) => at) };
}
function* thingsOf(model) {
  for (let part of Object.keys(PARTS)) for (let thing2 of many(model[part])) yield { part, thing: thing2, id: thing2.id ?? part };
}
function* saidIn(holder, fields, at) {
  for (let [key, value] of Object.entries(holder)) {
    let field2 = fields[key];
    if (field2?.is === "thing") yield* saidIn(value, field2.fields, `${at} › ${key}`);
    else if (field2?.is === "things") for (let [i, x] of value.entries()) yield* saidIn(x, field2.fields, `${at} › ${called(x, i)}`);
    else field2 && (yield { key, value, field: field2, holder, at: `${at} › ${key}` });
  }
}
function* allSaid(model) {
  for (let { part, thing: thing2, id } of thingsOf(model)) for (let x of saidIn(thing2, PARTS[part].fields, id)) yield { part, thing: thing2, id, ...x };
}
function widerThan(items, x) {
  let out = [];
  for (let up = items.get(x.part_of); up && up.id !== x.id && !out.includes(up); up = items.get(up.part_of)) out.unshift(up);
  return out;
}
var DONE = { reads: "is read in", creates: "is created in", changes: "is changed in", removes: "is removed in" };
function linksOf({ model, items }) {
  let links = /* @__PURE__ */ new Map();
  for (let { part, thing: thing2, id, key, value, field: field2, holder } of allSaid(model)) {
    if (!isRef(field2)) continue;
    let [there, back] = field2.verbs;
    key === "thing" && ([there, back] = [holder.does, DONE[holder.does]]), key === "to" && holder.says && ([there, back] = [holder.says, void 0]);
    let from = items.get(holder.id)?.part === "next" ? holder.id : id, says = PARTS[part].one && !holder.id ? holder.says : void 0, { what } = holder, whole = holder === thing2 || !!what;
    for (let to of many(value)) {
      let same2 = [from, to, there, says, what].join(" ");
      to === from || !items.has(to) || links.has(same2) && !whole || links.set(same2, { from, to, there, back, ...!whole && from === id && { inside: !0 }, ...says && { says }, ...what && { what } });
    }
  }
  return [...links.values()];
}

// src/check.mjs
var quoted = (xs, none = "anything") => xs.map((x) => `“${x === "" ? none : x}”`).join(", "), same = (xs, ys) => xs.length === ys.length && xs.every((x, i) => String(x) === String(ys[i])), toCome = ({ thing: thing2, holder }) => (thing2.planned ?? holder.planned) !== void 0, sentences = (model) => [...allSaid(model)].filter(({ field: field2, key }) => isText(field2) && !["id", "was", "source"].includes(key)).flatMap(({ value, at }) => many(value).map((says) => ({ says, at }))), stepsOf = (model) => model.processes.flatMap((process2) => many(process2.steps).map((step) => ({ process: process2, step, at: `${process2.id} › ${step.id}` })));
function partsOf(model) {
  let paths = model.parts.flatMap((part) => many(part.code).map((path) => ({ part, path }))).sort((x, y) => y.path.length - x.path.length);
  return (file) => paths.find(({ path }) => holds(path, file))?.part;
}
function* names({ model, items }) {
  for (let { field: field2, value, at } of allSaid(model))
    for (let id of isRef(field2) ? many(value) : []) {
      let sort = items.get(id)?.part;
      if (sort && ["*", sort].includes(field2.to)) continue;
      let could = [...items.values()].filter((x) => ["*", x.part].includes(field2.to)).map((x) => x.id);
      yield [at, sort ? `${id} is ${a(NOUN[sort])}, and ${a(NOUN[field2.to])} belongs here` : `no ${NOUN[field2.to]} has the id ${id}${meant(id, could)}`];
    }
}
function* offered({ model, items, name }) {
  for (let { part, thing: thing2, field: field2, value, at } of allSaid(model))
    if (!(!isRef(field2) || part === "domains"))
      for (let x of many(value).map((id) => items.get(id)))
        x?.domain && thing2.domain && x.domain !== thing2.domain && !x.offered && (yield [at, `${name(x.domain)} does not offer ${x.id} to other domains`]);
}
function* pieces2({ model, items }) {
  for (let { thing: thing2, id } of thingsOf(model))
    items.has(thing2.part_of) && (widerThan(items, thing2)[0] ?? thing2).part_of === id && (yield [`${id} › part_of`, "this leads round to itself"]);
}
function* taken({ model, facts: facts2, software: software2 }) {
  for (let said2 of allSaid(model)) {
    let { field: field2, value, at } = said2;
    if (!isFact(field2) || toCome(said2)) continue;
    let known = facts2[field2.of];
    for (let x of many(value)) {
      let could = known && field2.of === "pages" ? String(x).split("/").map((_, i, all) => all.slice(0, i + 1).join("/")) : [x];
      (known ? could.some((y) => Object.hasOwn(known, y)) : field2.of !== "decisions" && software2.has(x)) || (known ? yield [at, `the software has no ${FACTS[field2.of]} ${x}${meant(x, Object.keys(known))}`] : yield [at, field2.of === "decisions" ? `architecture/decisions/ has no decision ${x}` : `the ${FACTS[field2.of]} ${x} is in no file of the software any more`]);
    }
  }
}
function* files2({ model, root }) {
  let isPath = { model: (x) => !/^https?:/.test(x), source: (x) => /^[\w./-]+\.\w+$/.test(x) };
  for (let said2 of allSaid(model)) {
    let { key, field: field2, value, at } = said2, paths = field2.is === "files" ? toCome(said2) ? [] : value : isText(field2) ? many(value).filter((x) => isPath[key]?.(x)) : [];
    for (let path of paths) stands(root, path) || (yield [at, `the project has no ${path}`]);
  }
}
function* waiting({ model, subject, changes }) {
  let next = many(subject?.next).map((x) => x.id);
  for (let { key, field: field2, value, at } of allSaid(model)) {
    if (field2.is !== "when" || next.includes(value)) continue;
    let change = changes.find((x) => String(x.number) === value);
    change ? change.open || (yield [at, `change ${value} is closed, and this is still ${key === "planned" ? "to come" : "there"}`]) : yield [at, `no change has the number ${value}, and no next step has that id${meant(value, next)}`];
  }
}
function* wording({ model }) {
  for (let { says, at } of sentences(model)) caught(says) && (yield [at, `“${cut(says)}”: ${caught(says)}`]);
}
function* larger({ model, subject, above }) {
  let up = subject?.part_of, wanted = [
    ...model.goals.flatMap((goal) => many(goal.serves).map((x) => [`${goal.id} › serves`, x.goal, "no goal", ["goals"]])),
    ...many(up?.serves).map((x) => ["part_of › serves", x, "no process and no ability", ["processes", "abilities"]]),
    ...[...thingsOf(model)].filter(({ thing: thing2 }) => thing2.shared).map(({ thing: thing2, id }) => [`${id} › shared`, thing2.shared === !0 ? thing2.name : thing2.shared, "nothing called"])
  ];
  for (let [at, x, none, parts2] of wanted) {
    if (up || (yield [at, "nothing says which larger model this is about: `part_of`"]), !up || !above) continue;
    let there = [...above].filter(([, y]) => !parts2 || parts2.includes(y.part));
    there.some(([id, y]) => id === x || y.name === x) || (yield [at, `${up.name} has ${none} “${x}”${meant(x, there.flatMap(([id, y]) => [id, y.name]))}`]);
  }
}
function* processes({ model, items, name }) {
  for (let { id, unsure: unsure2, steps: steps2, services, part_of, band = "delivery", offer } of model.processes) {
    !unsure2 && !steps2 && !model.processes.some((x) => x.part_of === id) && (yield [id, "it has no steps"]), !unsure2 && !services && !part_of && band === "delivery" && (yield [id, "it delivers no service"]);
    for (let part of many(offer).map((x) => items.get(x)))
      part?.part === "offers" && !many(services).includes(part.service) && (yield [`${id} › offer`, `${part.name} belongs to ${name(part.service)}, and the process does not deliver that`]);
  }
}
function* steps({ model }) {
  for (let { process: process2, step, at } of stepsOf(model)) {
    let ids = process2.steps.map((x) => x.id), ways = many(step.ways);
    ids.filter((x) => x === step.id).length > 1 && (yield [at, "another step of this process has the same id"]);
    for (let { to } of [step, ...ways]) to && to !== "end" && !ids.includes(to) && (yield [at, `${to} is no step of this process${meant(to, ids)}`]);
    step.who && step.by && (yield [at, "it names who does it, and also says that nobody does. One of them has to go"]), !step.who && !step.by && (yield [at, "it does not say who does it. Name them under `who`, or write `by: auto` where it happens without anybody"]), step.by === "rule" && !step.rule && (yield [at, "a rule settles it. Name the rule under `rule`"]), step.kind === "choice" && ways.length < 2 && (yield [at, "a choice needs two answers at least, under `ways`"]), step.kind !== "choice" && ways.length && (yield [at, "it has several answers, so it is a choice: `kind: choice`"]);
  }
}
function* rights({ model, items, facts: facts2, name }) {
  for (let { step, at } of facts2.roles ? stepsOf(model) : [])
    if (!(!step.allowed || step.planned))
      for (let who of [...many(step.who), ...many(step.also)]) {
        let may = facts2.roles[items.get(who)?.role]?.may;
        may && !may.includes(step.allowed) && (yield [at, `the software does not let ${name(who)} do this: ${facts2.permissions?.[step.allowed] ?? step.allowed}`]);
      }
}
function* used({ model, items }) {
  for (let { step, at } of stepsOf(model))
    for (let { thing: thing2, from, to, sets } of many(step.data)) {
      if (!items.has(thing2)) continue;
      let { name, states: states2 = {}, attributes } = items.get(thing2);
      for (let x of [from, to]) x && !Object.hasOwn(states2, x) && (yield [at, `“${x}” is no state of ${name}${meant(x, Object.keys(states2))}`]);
      for (let x of many(sets)) many(attributes).includes(x) || (yield [at, `“${x}” is no attribute of ${name}${meant(x, many(attributes))}`]);
    }
}
var uneven = ({ needs, gives, rows: rows2 }) => many(rows2).flatMap((row, i) => [["needs", needs, row.when], ["gives", gives, row.then]].filter(([, heads, values]) => many(heads).length !== many(values).length).map(([word, heads, values]) => `row ${i + 1} has ${count(many(values).length, "value")} for the ${many(heads).length} under \`${word}\``)), ELSE = /* @__PURE__ */ Symbol("anything else");
function gapsOf(table) {
  let rows2 = table.rows.filter((r) => r.when.length === table.needs.length), values = table.needs.map((_, i) => [...new Set(rows2.map((r) => r.when[i]).filter(Boolean))]), other = { yes: "No", no: "Yes", true: "false", false: "true" }, anyway = rows2.every((r) => r.when.every((x) => !x)), sides = (v) => v.length > 0 && v.every((x) => other[x.toLowerCase()]);
  for (let v of values) v.length === 1 && sides(v) && !anyway && v.push(other[v[0].toLowerCase()]);
  for (let v of values) v.length ? sides(v) || v.push(ELSE) : v.push("");
  if (values.reduce((n, v) => n * v.length, 1) > 5e3) return { missing: [], never: [] };
  let cases2 = values.reduce((all, v) => all.flatMap((c) => v.map((x) => [...c, x])), [[]]), fits2 = (row, c) => row.when.every((x, i) => !x || x === c[i]), reached = /* @__PURE__ */ new Set(), missing = [];
  for (let c of cases2) {
    let at = rows2.findIndex((r) => fits2(r, c));
    at >= 0 ? reached.add(at) : c.includes(ELSE) || missing.push(c);
  }
  let never = rows2.flatMap((row, i) => reached.has(i) ? [] : [{ row: i + 1, first: rows2.findIndex((r, j) => j < i && fits2(r, row.when)) + 1 }]);
  return { missing, never };
}
function* cases({ model }) {
  for (let { id, table } of model.rules) {
    if (!table?.rows?.length) continue;
    let odd = uneven(table);
    for (let why of odd) yield [id, why];
    if (odd.length) continue;
    let { missing, never } = gapsOf(table);
    for (let c of missing.slice(0, 3)) yield [id, `nothing says what happens with ${c.map((x, i) => `${table.needs[i]}: ${x}`).join(", ")}`];
    missing.length > 3 && (yield [id, `and ${missing.length - 3} more cases without an answer`]);
    for (let { row, first } of never) yield [id, `row ${row} is never reached${first ? `: row ${first} answers first` : ""}`];
  }
}
function* answers({ model, facts: facts2 }) {
  for (let [id, told] of Object.entries(facts2.answers ?? {})) {
    let { table, planned } = model.rules.find((x) => x.id === id) ?? {};
    if (table || (yield [id, "the software was asked about this rule, and the model has no table for it"]), !(!table?.rows || planned || uneven(table).length))
      for (let row of table.rows) {
        let code = told.find((x) => same(x.when, row.when));
        code ? same(code.then, row.then) || (yield [id, `with ${quoted(row.when)} the model says ${quoted(row.then, "nothing")}, and the software answers ${quoted(code.then, "nothing")}`]) : yield [id, `the software was not asked what happens with ${quoted(row.when)}`];
      }
  }
}
function* counted({ model }) {
  for (let { id, held, counted_by } of model.rules) held === "counted" && !counted_by && (yield [id, "it says that it is counted, and not by which measure: `counted_by`"]);
}
function* examples({ model }) {
  for (let { id, examples: all, attributes } of model.data)
    for (let [i, x] of many(all).entries()) x.length !== many(attributes).length && (yield [id, `example ${i + 1} has ${count(x.length, "value")}, and there are ${count(many(attributes).length, "attribute")}`]);
}
var also = (key, title) => typeof title == "string" && title !== key ? ` (${title})` : "";
function* nested({ model, facts: facts2 }) {
  let pieces3 = model.data.flatMap((x) => many(x.nested).map((piece) => ({ x, piece, at: `${x.id} › ${piece.name}` })));
  for (let { x, piece, at } of pieces3)
    many(x.attributes).includes(piece.of) || (yield [at, `“${piece.of}” is no attribute of ${x.name}${meant(piece.of, many(x.attributes))}`]), piece.example && piece.example.length !== piece.fields.length && (yield [at, `its example has ${count(piece.example.length, "value")} for the ${piece.fields.length} under \`fields\``]);
  for (let [key, title] of Object.entries(facts2.nested ?? {})) pieces3.some(({ piece }) => piece.key === key) || (yield [key, `the software keeps this piece of a document${also(key, title)}, and no attribute names it`]);
}
function* tables({ model, facts: facts2 }) {
  let keeps = /* @__PURE__ */ new Map();
  for (let x of model.data)
    for (let table of x.planned ? [] : many(x.tables))
      keeps.has(table) ? yield [x.id, `the table ${table} is said to keep ${keeps.get(table).name} already`] : keeps.set(table, x);
  let named3 = new Set(model.data.flatMap((x) => many(x.tables)));
  for (let [table, title] of Object.entries(facts2.tables ?? {})) named3.has(table) || (yield [table, `the software keeps this table${also(table, title)}, and no kind of data names it`]);
}
function* states({ model, facts: facts2, software: software2 }) {
  for (let { id, planned, tables: kept2, states: all = {} } of model.data) {
    let ours = Object.values(all).filter(Boolean);
    if (!(planned || !ours.length)) {
      if (!facts2.states) for (let x of ours) software2.has(x) || (yield [`${id} › states`, `the state ${x} is in no file of the software any more`]);
      for (let theirs of many(kept2).map((table) => facts2.states?.[table]).filter(Boolean))
        same([...ours].sort(), [...theirs].sort()) || (yield [id, `in the model it goes through ${ours.join(", ")}, and in the software through ${theirs.join(", ")}`]);
    }
  }
}
function* kept({ model }) {
  for (let x of model.data) {
    if (x.unsure) continue;
    x.mastered_by && model.connects.length && !model.connects.some((c) => c.with === x.mastered_by && many(c.carries).includes(x.id)) && (yield [x.id, `no connection brings it from ${x.mastered_by}, which owns it`]), x.tables || x.kept_in || x.mastered_by || x.planned || model.data.some((y) => y.part_of === x.id) || model.parts.some((p) => many(p.keeps).includes(x.id)) || (yield [x.id, "it does not say where it is kept. Write `tables` or `kept_in`, or name it under what a part `keeps`"]);
  }
}
function* everybody({ model }) {
  let served = new Set([...model.services.flatMap((s) => [s, ...many(s.offers)]), ...model.products].flatMap((x) => many(x.for))), busy = /* @__PURE__ */ new Set([
    ...stepsOf(model).flatMap(({ step }) => [step.who, ...many(step.also)]),
    ...[...model.processes, ...model.domains, ...model.data].map((x) => x.owner),
    ...model.people.flatMap((x) => [x.ai?.asks, ...many(x.filled_by)]),
    ...model.abilities.flatMap((x) => many(x.by))
  ]);
  for (let { id, jobs, unsure: unsure2 } of model.people)
    unsure2 || served.has(id) || (jobs ? yield [id, "this is a customer, and nothing is meant for them"] : busy.has(id) || (yield [id, "nothing is meant for them, and they have nothing to do"]));
}
function* relief({ model }) {
  for (let { id, pains, gains, unsure: unsure2 } of model.people)
    if (!unsure2) {
      for (let x of many(pains)) x.relief || (yield [id, `nothing takes this away: “${cut(x.says)}”`]);
      for (let x of many(gains)) x.by || (yield [id, `nothing brings this: “${cut(x.says)}”`]);
    }
}
function* decided({ model, items, name }) {
  for (let { id, ai } of model.people) items.get(ai?.asks)?.ai && (yield [`${id} › ai`, `it asks ${name(ai.asks)}, who is an AI too. A person has to decide the rest`]);
}
function* delivered({ model }) {
  let services = new Set(model.processes.flatMap((x) => many(x.services))), offers = new Set(model.processes.flatMap((x) => many(x.offer)));
  for (let s of model.services)
    if (!s.unsure) {
      services.has(s.id) || (yield [s.id, "nothing delivers it: no process names it under `services`"]);
      for (let o of many(s.offers)) !offers.has(o.id) && !o.unsure && !o.planned && (yield [`${s.id} › ${o.id}`, "nothing delivers this part of it: no process names it under `offer`"]);
    }
}
function* asked({ model, items, name }) {
  for (let s of model.services)
    for (let x of [s, ...many(s.offers)]) {
      let at = x === s ? s.id : `${s.id} › ${x.id}`, served = many(x.for ?? s.for);
      for (let id of served) items.has(id) && !many(s.for).includes(id) && (yield [at, `it is meant for ${name(id)}, and the service is not`]);
      for (let { says, who } of many(x.asks)) for (let id of many(who)) items.has(id) && !served.includes(id) && (yield [at, `${name(id)} would ask “${cut(says)}”, and it is not meant for them`]);
    }
}
function* goals({ model, subject }) {
  let served = new Set([...model.services, ...model.products, ...model.abilities, ...many(subject?.next)].flatMap((x) => many(x.goals)));
  for (let { id, measures: measures2, shown_by, unsure: unsure2 } of model.goals)
    unsure2 || (!measures2 && !shown_by && (yield [id, "how will anybody know that it is reached? Write it under `shown_by`, or name a measure"]), served.has(id) || (yield [id, "nothing works towards it"]));
}
function* measures({ model }) {
  for (let { id, indicator, target, unsure: unsure2 } of model.measures) !indicator && !target && !unsure2 && (yield [id, "it has no target, and the software does not count it either"]);
}
function* products({ model }) {
  let asks = { channels: "how people come to it", income: "what comes in for it, money or not", costs: "what it costs" };
  for (let x of model.products) for (let [word, what] of Object.entries(asks)) !x[word] && !x.unsure && (yield [x.id, `nothing says ${what}: \`${word}\``]);
}
function* abilities({ model }) {
  for (let x of model.abilities)
    !x.by && !x.lacks && !x.planned && !x.unsure && !model.abilities.some((y) => y.part_of === x.id) && (yield [x.id, "nothing gives this ability. Write what does under `by`, or what is missing under `lacks`"]);
}
function* journey({ model }) {
  for (let x of model.journey) !x.abilities && !x.processes && !x.planned && !x.unsure && (yield [x.id, "nothing stands behind this stage: neither a process nor an ability"]);
}
function* parts({ model }) {
  let first = /* @__PURE__ */ new Map();
  for (let x of model.parts) {
    !x.code && !x.made_of && !x.model && !x.planned && !x.unsure && (yield [x.id, "it does not say what it is made of. Name its files under `code`, or describe it under `made_of`"]);
    for (let path of many(x.code))
      first.has(path) ? yield [x.id, `${path} belongs to ${first.get(path).name} already`] : first.set(path, x);
  }
}
function* borders({ model, software: software2, name }) {
  if (model.domains.length < 2) return;
  let partOf = partsOf(model);
  for (let [file, used2] of Object.entries(software2.imports)) {
    let mine = partOf(file);
    for (let x of used2) {
      let theirs = partOf(x);
      !mine?.domain || !theirs?.domain || theirs.domain === mine.domain || many(theirs.open).some((path) => holds(path, x)) || (yield [mine.id, `${file} uses ${x}, and ${name(theirs.domain)} does not open that to others`]);
    }
  }
}
var unpaid = (subject) => many(subject?.owed).filter(({ state = "owed" }) => state === "owed"), reliedOn = (subject) => subject?.stage?.now === "Production";
function* overdue({ subject }) {
  if (reliedOn(subject)) for (let { says } of unpaid(subject)) yield ["owed", `people rely on it now, and this was never settled: ${says}`];
}
var isConfirmed = (note) => note.confirmed.some(({ who, when: when2 }) => who && when2);
function* notes2({ changes }) {
  for (let [i, x] of changes.entries())
    changes.findIndex((y) => y.number === x.number) < i && (yield [x.at, `another note has the number ${x.number}`]), ["open", "closed"].includes(x.status) || (yield [x.at, "it does not say whether it is open or closed: `**Status: open**`"]), x.why || (yield [x.at, "nothing says why. Write it in a sentence under the status"]), !x.open && !isConfirmed(x) && (yield [x.at, "it is closed, and nobody confirmed it. The table needs who, and when"]);
}
function* confirmed({ changes, before }) {
  let moved = many(before?.moved).filter((x) => x.claims).map(({ is, was }) => (is ?? was).name);
  if (!moved.length) return;
  let what = `${moved.slice(0, 4).join(", ")}${moved.length > 4 ? ", …" : ""}`, closed = before.notes.filter((x) => !x.open).map((x) => x.number), now = changes.filter((x) => !closed.includes(x.number));
  now.length ? now.some(isConfirmed) || (yield [now.at(-1).at, `nobody has confirmed it yet, and it changes ${what}`]) : yield ["architecture/changes/", `no note says why ${moved.length === 1 ? "this" : "these"} changed since ${before.since}: ${what}`];
}
function* unsure({ model }) {
  for (let { key, value, holder, id } of allSaid(model)) key === "unsure" && (yield [holder.name ?? id, value]);
}
function* owed({ subject }) {
  if (!reliedOn(subject)) for (let { says, due } of unpaid(subject)) yield ["owed", `${says}. Due: ${lower(due)}`];
}
var RULE = 25;
function* long({ model }) {
  for (let { says, at } of sentences(model)) tooLong(says) && (yield [at, `a sentence of ${tooLong(says)} words. Two would be easier to read`]);
  for (let { id, name } of model.rules) {
    let words2 = name.split(/\s+/).length;
    words2 > RULE && (yield [id, `a rule of ${words2} words. Say it in one sentence, and the rest under \`why\` and \`example\``]);
  }
}
var WRONG = [
  names,
  offered,
  pieces2,
  taken,
  files2,
  waiting,
  wording,
  larger,
  processes,
  steps,
  rights,
  used,
  cases,
  answers,
  counted,
  examples,
  nested,
  tables,
  states,
  kept,
  everybody,
  relief,
  decided,
  delivered,
  asked,
  goals,
  measures,
  products,
  abilities,
  journey,
  parts,
  borders,
  overdue,
  notes2,
  confirmed
], OPEN = [unsure, long, owed];
function reach({ model, software: software2 }) {
  let exact = [...Object.keys(FACTS), "states", "answers"].filter((x) => software2.said[x]), looked = new Set([...allSaid(model)].filter((x) => isFact(x.field) && x.field.of !== "decisions" && !toCome(x)).map((x) => x.field.of));
  return model.data.some((x) => !x.planned && Object.values(x.states ?? {}).some(Boolean)) && looked.add("states"), { exact, looked: [...looked].filter((x) => !exact.includes(x)) };
}
function check(said2, { root, software: software2, above, before }) {
  let facts2 = { ...software2.said };
  said2.decisions.length && (facts2.decisions ??= Object.fromEntries(said2.decisions.map((x) => [x.number, x.title])));
  let known = { ...said2, root, software: software2, facts: facts2, above, before, name: (id) => said2.items.get(id)?.name ?? id }, once = (found) => [...new Map(found.map((x) => [`${x.where}: ${x.why}`, x])).values()], breaks = (rules) => rules.flatMap((rule) => [...rule(known)].map(([where, why]) => ({ where, why })));
  return { wrong: once([...said2.found, ...breaks(WRONG)]), open: once(breaks(OPEN)), checked: reach(known) };
}
function unsaid({ model }, software2) {
  let named3 = [...allSaid(model)].filter((x) => isFact(x.field)).flatMap((x) => many(x.value).map((name) => `${x.field.of} ${name}`)), partOf = partsOf(model), all = Object.keys(FACTS).filter((kind) => !["tables", "nested", "tests", "decisions"].includes(kind)).map((kind) => [kind, Object.keys(software2.said[kind] ?? {}).filter((name) => !named3.includes(`${kind} ${name}`))]);
  return model.parts.some((x) => x.code) && all.push(["files", software2.code.filter((file) => !partOf(file))]), Object.fromEntries(all.filter(([, names2]) => names2.length));
}

// src/code.mjs
import { execFileSync } from "node:child_process";
import { existsSync as existsSync2, readFileSync as readFileSync2, readdirSync as readdirSync2, statSync as statSync2 } from "node:fs";
import { dirname, join as join2, posix } from "node:path";
var CODE = /\.(m?[jt]sx?|cjs|cts|mts|py|rb|go|rs|java|kt|kts|scala|cs|fs|vb|php|swift|c|cc|cpp|h|hpp|dart|ex|exs|erl|clj|lua|r|pl|sh|ps1|sql|html?|css|scss|less|vue|svelte|astro|tf|prisma|graphql|proto)$/i, SKIP = /* @__PURE__ */ new Set(["node_modules", "dist", "build", "out", "target", "vendor", "coverage", "__pycache__", "venv"]);
function filesOf(root) {
  try {
    return execFileSync("git", ["-C", root, "ls-files", "-co", "--exclude-standard", "-z"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 268435456 }).split("\0").filter((f) => f && existsSync2(join2(root, f)));
  } catch {
    let walk = (at) => readdirSync2(join2(root, at), { withFileTypes: !0 }).flatMap((f) => f.name.startsWith(".") || SKIP.has(f.name) ? [] : f.isDirectory() ? walk(posix.join(at, f.name)) : [posix.join(at, f.name)]);
    return walk("");
  }
}
var codeOf = (files3) => files3.filter((f) => CODE.test(f) && !f.startsWith("architecture/") && !f.split("/").some((x) => SKIP.has(x))), IMPORTS = [
  { files: /\.(m?[jt]sx?|cjs|cts|mts|vue|svelte|astro)$/, find: /(?:\bfrom|\bimport|\brequire\s*\(|\bimport\s*\()\s*["'](\.{1,2}\/[^"'\n]+)["']/g, to: (named3, file) => [posix.normalize(posix.join(posix.dirname(file), named3))] },
  {
    files: /\.py$/,
    find: /^[ \t]*(?:from[ \t]+(\.*[\w.]*)[ \t]+import[ \t]+([\w*]+)|import[ \t]+([\w.]+))/gm,
    to(from, file, name, plain) {
      let said2 = plain ?? from, up = /^\.*/.exec(said2)[0].length, path = said2.slice(up).replaceAll(".", "/"), base = up ? posix.join(posix.dirname(file), ...Array(up - 1).fill("..")) : "";
      return (up ? [posix.join(base, path)] : [path, posix.join("src", path)]).flatMap((p) => name && name !== "*" ? [posix.join(p, name), p] : [p]);
    }
  }
], ENDS = ["", ".mjs", ".js", ".ts", ".tsx", ".jsx", ".cjs", ".mts", ".cts", ".vue", ".svelte", ".py", "/index.js", "/index.mjs", "/index.ts", "/index.tsx", "/__init__.py"];
function importsOf(root, code) {
  let known = new Set(code), out = {};
  for (let file of code) {
    let way = IMPORTS.find((w) => w.files.test(file));
    if (!way) continue;
    let text2 = readText(root, file), used2 = /* @__PURE__ */ new Set();
    for (let [, ...said2] of text2.matchAll(way.find)) {
      let places = way === IMPORTS[0] ? way.to(said2[0], file) : way.to(said2[0], file, said2[1], said2[2]);
      for (let place of places) {
        let hit = ENDS.map((e) => place + e).concat(place.replace(/\.(m?)js$/, ".$1ts"), place.replace(/\.js$/, ".tsx")).find((x) => known.has(x));
        if (hit && hit !== file) {
          used2.add(hit);
          break;
        }
      }
    }
    used2.size && (out[file] = [...used2]);
  }
  return out;
}
var readText = (root, file) => {
  try {
    return statSync2(join2(root, file)).size < 2e6 ? readFileSync2(join2(root, file), "utf8") : "";
  } catch {
    return "";
  }
};
function wordsOf(root, code) {
  let all;
  return (name) => {
    all ??= code.map((f) => readText(root, f)).join(`
`);
    let said2 = String(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?<![\\w-])${said2}(?![\\w-])`).test(all);
  };
}
function given(raw2) {
  if (!raw2 || typeof raw2 != "object" || Array.isArray(raw2)) throw new Error('the reader has to print one JSON object, such as {"tables": ["bookings"]}');
  let known = [...Object.keys(FACTS), "states", "answers", "imports", "code"];
  for (let key of Object.keys(raw2)) if (!known.includes(key)) throw new Error(`nothing reads '${key}' of what the reader printed. It may say ${known.join(", ")}`);
  let named3 = (x) => Array.isArray(x) ? Object.fromEntries(x.map((y) => [String(y?.id ?? y), y?.name ?? String(y?.id ?? y)])) : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, v])), out = {};
  for (let kind of Object.keys(FACTS)) raw2[kind] && (out[kind] = named3(raw2[kind]));
  let states2 = { ...raw2.states };
  for (let [table, value] of Object.entries(out.tables ?? {})) Array.isArray(value) && value.length && (states2[table] ??= value.map(String));
  Object.keys(states2).length && (out.states = states2);
  for (let [id, role] of Object.entries(out.roles ?? {})) out.roles[id] = { name: role?.name ?? (typeof role == "string" ? role : id), ...role?.may ? { may: many(role.may).map(String) } : {} };
  return raw2.answers && (out.answers = raw2.answers), raw2.imports && (out.imports = raw2.imports), raw2.code && (out.code = raw2.code), out;
}
function software(root, facts2) {
  let files3 = filesOf(root), code = facts2?.code ?? codeOf(files3), imports = facts2?.imports;
  return {
    said: facts2 ?? {},
    code,
    get imports() {
      return imports ??= importsOf(root, code);
    },
    has: wordsOf(root, code)
  };
}
function git(root, ...args) {
  try {
    return execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 28 });
  } catch {
    return;
  }
}
function leftAt(root, base) {
  let names2 = base ? [base] : [git(root, "symbolic-ref", "--short", "refs/remotes/origin/HEAD")?.trim(), "origin/main", "origin/master", "main", "master"].filter(Boolean);
  for (let name of names2) {
    let at = git(root, "merge-base", "HEAD", name)?.trim();
    if (at) return { name, at };
  }
}
function atCommit(root, commit) {
  let listed = git(root, "ls-tree", "-r", "--name-only", "-z", commit, "--", "architecture");
  if (listed !== void 0)
    return listed.split("\0").filter((f) => /\.(yaml|md)$/.test(f)).map((at) => ({ at, text: git(root, "show", `${commit}:./${at}`) ?? "" }));
}
function modelAt(root, named3) {
  let at = join2(root, named3);
  if (!existsSync2(at)) return;
  if (at.endsWith(".json")) return { json: JSON.parse(readFileSync2(at, "utf8")) };
  let folder = existsSync2(join2(at, "architecture")) ? at : dirname(at);
  return existsSync2(join2(folder, "architecture")) ? { root: folder } : void 0;
}

// src/compare.mjs
var ASIDE = /* @__PURE__ */ new Set(["planned", "until", "unsure", "source", "was"]), PROOF = /* @__PURE__ */ new Set(["fact", "facts", "files"]), WORDING = /* @__PURE__ */ new Set(["says", "note", "example", "quote", "found", "how", "why"]);
function bare(field2, value) {
  if (value !== void 0)
    return field2.is === "pairs" ? Object.keys(value) : field2.is === "thing" ? said(value, field2.fields) : field2.is === "things" ? value.map((x) => ({ ...said(x, field2.fields), ...x.until ? { until: !0 } : {} })) : value;
}
var said = (x, fields) => Object.fromEntries(Object.entries(fields).filter(([k, f]) => x[k] !== void 0 && !ASIDE.has(k) && !PROOF.has(f.is)).map(([k, f]) => [k, bare(f, x[k])])), WITHIN = { principles: "app", next: "app", steps: "processes", offers: "services" }, fieldsOf = (part) => (PARTS[WITHIN[part]]?.fields[part] ?? PARTS[part === "subject" ? "app" : part]).fields;
function words(was, is, fields) {
  let [a2, b] = [said(was, fields), said(is, fields)];
  return Object.keys(fields).filter((k) => k !== "id" && JSON.stringify(a2[k]) !== JSON.stringify(b[k])).map((key) => ({ key, was: was[key], is: is[key] }));
}
var became = (old, now) => many(now.was).some((x) => x === old.id || many(old.was).includes(x));
function pairs2(before, after, fields) {
  let was = new Map(many(before).map((x) => [x.id, x])), stays = many(after).filter((x) => !x.until || was.get(x.id)?.until), left = many(before).filter((x) => !stays.some((y) => y.id === x.id)), fresh = stays.filter((x) => !was.has(x.id));
  for (let old of left) {
    let to = fresh.filter((x) => became(old, x));
    to.length === 1 && left.filter((x) => became(x, to[0])).length === 1 && was.set(to[0].id, old);
  }
  let out = stays.map((is) => ({ was: was.get(is.id), is, state: was.has(is.id) ? words(was.get(is.id), is, fields).length ? "changed" : "same" : "new" }));
  return many(before).forEach((x, i) => !out.some((y) => y.was === x) && out.splice(Math.min(i, out.length), 0, { was: x, state: "gone" })), out;
}
function texts2(field2, value, items) {
  let name = (id) => items.get(id)?.name ?? String(id), one = (x, fields) => {
    let rest = Object.entries(fields).filter(([k, f]) => !["id", "name", "says"].includes(k) && x[k] !== void 0 && !ASIDE.has(k) && !PROOF.has(f.is)).map(([k, f]) => f.is === "yes" ? labelOf(f) : texts2(f, x[k], items).join(", ")), first = [x.name, x.says].filter(Boolean).join(": ") || rest.shift();
    return rest.length ? `${first} (${rest.join("; ")})` : first;
  };
  switch (field2.is) {
    case "ref":
    case "refs":
      return many(value).map(name);
    case "yes":
    case "yesOr":
      return [value === !0 ? "yes" : value];
    case "pairs":
      return Object.keys(value);
    case "thing":
      return Object.entries(field2.fields).filter(([k]) => value[k] !== void 0).map(([k, f]) => `${labelOf(f)}: ${texts2(f, value[k], items).join(", ")}`);
    case "things":
      return value.map((x) => one(x, field2.fields));
    case "rows":
      return field2.many ? value.map((x) => x.join(", ")) : value.filter(Boolean);
    default:
      return many(value).map(String);
  }
}
function turned(field2, was, is, before, after) {
  let stays = field2.is === "things" ? many(is).filter((x) => !x.until || many(was).some((y) => y.until && (y.id ?? y.says) === (x.id ?? x.says))) : is, [a2, b] = [was === void 0 ? [] : texts2(field2, was, before), stays === void 0 ? [] : texts2(field2, stays, after)];
  return [...a2.filter((x) => !b.includes(x)).map((says) => ({ says, state: "gone" })), ...b.map((says) => ({ says, state: a2.includes(says) ? "same" : "new" }))];
}
var otherwise = (was, is, fields, before, after, drawn = []) => words(was, is, fields).filter((w) => !["name", "says", ...drawn].includes(w.key)).flatMap(({ key, was: a2, is: b }) => {
  let field2 = fields[key];
  if (field2.is === "thing") return otherwise(a2 ?? {}, b ?? {}, field2.fields, before, after);
  let all = (from, to) => [{ label: labelOf(field2), texts: turned(field2, from, to, before, after).filter((x) => x.state !== "same" || ["ref", "refs"].includes(field2.is)) }];
  return field2.is !== "things" || !field2.fields.id ? all(a2, b) : pairs2(a2, b, field2.fields).filter((x) => x.state !== "same").flatMap((x) => {
    let inside2 = x.state === "changed" ? otherwise(x.was, x.is, field2.fields, before, after).map((y) => ({ ...y, label: `${x.is.name}, ${y.label[0].toLowerCase()}${y.label.slice(1)}` })) : [], [from, to] = [x.was, x.is].map((y) => y && [inside2.length || x.state === "changed" ? { id: y.id, name: y.name, says: y.says } : y]);
    return x.state === "changed" && x.was.name === x.is.name && x.was.says === x.is.says ? inside2 : [...all(from, to), ...inside2];
  });
}), ENOUGH = { services: ["for", "goals", "offers"], goals: ["shown_by"], people: ["jobs", "ai"], parts: ["made_of", "runs_on"], connects: ["with", "carries", "through"], measures: ["formula", "target"], products: ["for", "income", "costs"], partners: ["terms"], principles: ["rules_out"] }, enough = (x, before, after) => {
  let fields = Object.fromEntries(many(ENOUGH[x.part]).map((k) => [k, fieldsOf(x.part)[k]]));
  return otherwise({}, x.is, fields, before, after).map(({ label, texts: texts3 }) => ({ label, texts: texts3.map(({ says }) => ({ says, state: "same" })) }));
};
function compare(before, after, since) {
  let moved = [], claims = (part, x) => x.state !== "changed" || words(x.was, x.is, fieldsOf(part)).some((w) => !WORDING.has(w.key)), now = (x) => x.state === "gone" ? { now: [...after.items.values()].filter((y) => became(x.was, y)).map((y) => y.name) } : {}, add = (part, list) => list.filter((x) => x.state !== "same").forEach((x) => moved.push({ part, ...x, ...now(x), claims: claims(part, x) }));
  for (let [key, part] of Object.entries(PARTS)) part.one || add(key, pairs2(before.model[key], after.model[key], part.fields));
  let [a2, b] = [before.subject, after.subject];
  if (a2 && b) {
    let { principles, next, ...fields } = fieldsOf("subject"), differs = words(a2, b, fields);
    differs.length && moved.push({ part: "subject", was: a2, is: b, state: "changed", claims: differs.some((w) => !WORDING.has(w.key) && w.key !== "owed") }), add("principles", pairs2(a2.principles, b.principles, principles.fields)), add("next", pairs2(a2.next, b.next, next.fields));
  }
  let [c, d] = [before.model.security, after.model.security];
  return (!c != !d || c && words(c, d, PARTS.security.fields).length) && moved.push({ part: "security", was: c && { ...c, name: "Security" }, is: d && { ...d, name: "Security" }, state: c ? d ? "changed" : "gone" : "new", claims: !0 }), { since, moved, notes: before.changes };
}

// src/page.mjs
var Markup = class {
  constructor(text2) {
    this.text = text2;
  }
  toString() {
    return this.text;
  }
}, esc = (x) => String(x).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), put = (x) => x instanceof Markup ? x.text : Array.isArray(x) ? x.map(put).join("") : x == null || x === !1 ? "" : esc(x), html = (strings, ...values) => new Markup(strings.reduce((out, s, i) => out + put(values[i - 1]) + s)), raw = (text2) => new Markup(text2), WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"], count2 = (n, one, more = `${one}s`) => `${WORDS[n] ?? n} ${n === 1 ? one : more}`, capital = (x) => x[0].toUpperCase() + x.slice(1), between = (xs, what) => xs.flatMap((x, i) => i ? [what, x] : [x]), ICONS = {
  goal: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',
  person: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.7-4 3.3-6 7-6s6.3 2 7 6"/>',
  ai: '<rect x="5" y="8.5" width="14" height="10.5" rx="3"/><path d="M12 4.5v4M9.3 13v1.5M14.7 13v1.5"/>',
  product: '<path d="M12 3.5 19.5 8v8L12 20.5 4.5 16V8zM4.5 8l7.5 4.5L19.5 8M12 12.5v8"/>',
  stage: '<path d="M5 6l5 6-5 6M12.5 6l5 6-5 6"/>',
  ability: '<rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/><rect x="8.5" y="4" width="7" height="7" rx="1"/>',
  service: '<rect x="3" y="6.5" width="18" height="11" rx="5.5"/><path d="M9 12l2.2 2.2L15.2 10"/>',
  process: '<path d="M4 7h10l6 5-6 5H4l3-5z"/>',
  rule: '<path d="M12 4v16M8 20h8M5 8h14M5 8l-2.5 6h5zM19 8l-2.5 6h5z"/>',
  data: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M4 10h16M10 10v9"/>',
  measure: '<path d="M4 17a8 8 0 1 1 16 0M12 17l4-5"/>',
  partner: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
  connection: '<path d="M4 9h15l-3.5-3.5M20 15H5l3.5 3.5"/>',
  part: '<path d="M7 8V5.5A1.5 1.5 0 0 1 8.5 4h10A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 7 18.5V16M4 8h6v3H4zM4 13h6v3H4zM7 11v2"/>',
  domain: '<path d="M3.5 18.5v-12H10L12 9h8.5v9.5z"/>',
  principle: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  next: '<path d="M6 21V4M6 5h11l-2.5 3.5L17 12H6"/>',
  security: '<path d="M12 3.5 19 6v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
  question: '<path d="M4.5 5h15v11H11l-4 3.5V16H4.5z"/>',
  risk: '<path d="M12 4.5 20.5 19h-17zM12 10v4M12 16.7v.1"/>',
  file: '<path d="M7 3.5h7L18 7.5v13H7zM14 3.5v4h4"/>',
  change: '<path d="M5 19l1-4.2L15.4 5.4l3.2 3.2L9.2 18z"/>',
  time: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.3l3.3 2"/>',
  out: '<circle cx="12" cy="12" r="8.5"/><path d="M6.2 6.2l11.6 11.6"/>',
  back: '<path d="M19 12H5.5M11 6l-6 6 6 6"/>',
  yes: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
}, icons = () => `<svg hidden>${Object.entries(ICONS).map(([k, x]) => `<symbol id="I-${k}" viewBox="0 0 24 24">${x}</symbol>`).join("")}</svg>`, icon = (name) => raw(`<svg class="icon" aria-hidden="true"><use href="#I-${name}"/></svg>`), SIGN = {
  goals: ["goal", "why"],
  principles: ["principle", "why"],
  next: ["next", "why"],
  products: ["product", "good"],
  journey: ["stage", "good"],
  abilities: ["ability", "good"],
  measures: ["measure", "good"],
  people: ["person", "does"],
  services: ["service", "does"],
  offers: ["service", "does"],
  processes: ["process", "does"],
  rules: ["rule", "does"],
  partners: ["partner", "does"],
  domains: ["domain", "does"],
  data: ["data", "knows"],
  parts: ["part", "soft"],
  connects: ["connection", "soft"],
  security: ["security", "runs"],
  ai: ["ai", "does"],
  pains: ["risk", "why"],
  after: ["yes", "good"],
  because: ["time", "why"],
  today: ["process", "does"],
  signs: ["measure", "good"],
  qualities: ["ability", "why"],
  changes: ["change", "why"],
  owed: ["file", "why"],
  settled: ["yes", "why"],
  risks: ["risk", "why"],
  leaves_out: ["out", "why"],
  unsure: ["question", "why"],
  past: ["time", "why"],
  decisions: ["file", "why"]
}, colour = (what) => SIGN[what]?.[1] ?? "why", sign = (what) => html`<i class="sign ${colour(what)}">${icon(SIGN[what]?.[0] ?? "goal")}</i>`, heading = (title, what) => html`<h2 class="head">${what ? sign(what) : ""}<span>${title}</span></h2>`, moving = (x) => [
  x.planned && html` <b class="mark planned">not there yet</b>`,
  x.until && html` <b class="mark until">goes with ${/^\d+$/.test(x.until) ? `change ${x.until}` : "the next step"}</b>`
], marks = (x) => [
  ...moving(x),
  x.offered && html` <b class="mark">other domains may use it</b>`,
  x.unsure && html` <b class="mark unsure">not confirmed</b>`
], named2 = (x) => html`${x.name}${x.ai ? html` <b class="mark">AI</b>` : ""}`, too = (x) => x.shared ? "too" : "", chip = (x) => html`<a class="chip ${colour(x.part)} ${too(x)}" href="#${x.id}">${named2(x)}${moving(x)}</a>`, shape = (kind, inside2, more = "") => html`<span class="${kind} ${more}"><span>${inside2}</span></span>`, ruleTable = (table, more = () => {
}) => html`<div class="wide"><table><thead><tr>${[...table.needs, ...table.gives].map((x) => html`<th scope="col">${x}</th>`)}</tr></thead><tbody>${table.rows.map((row, i) => {
  let state = more(row, i);
  return html`<tr class="${state ?? ""}">${row.when.map((x) => html`<td>${x || "anything"}</td>`)}${row.then.map((x) => html`<td><b>${x}</b></td>`)}</tr>`;
})}</tbody></table></div>`, doer = (step, items) => step.who ? between([step.who, ...step.also ?? []].map((id) => named2(items.get(id) ?? { name: id })), " or ") : step.by === "rule" ? "By the rule" : "By itself", frame = ({ title, body, script = "", style = "", language = "en" }) => `<!doctype html>
<html lang="${esc(language)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${CSS}${style}</style>
</head>
<body>
${icons()}
${body}
${script ? `<script>${script}</script>
` : ""}</body>
</html>
`, DARK = `--ground:#100e16;--sheet:#191622;--band:#221e2d;--ink:#f2eefb;--ink-2:#c6bfd6;--ink-3:#978fab;--rule:#332c40;--you:#b79cf2;--you-bg:#2c2240;--on-you:#15121b;
--why:#b497f0;--why-bg:#33274a;--good:#dcb65c;--good-bg:#40351a;--does:#d6c84a;--does-bg:#3d3a10;--knows:#5cc0f2;--knows-bg:#12384a;--soft:#4fb3e6;--soft-bg:#0f3344;--runs:#93cf6a;--runs-bg:#22381a;
--new:#8fd07a;--new-bg:#1f3318;--changed:#f0c05a;--changed-bg:#3a2c0c;--gone:#ff9d94;--gone-bg:#3c1a18;color-scheme:dark`, CSS = `
:root{--ground:#faf9fd;--sheet:#fff;--band:#f1eef7;--ink:#16131d;--ink-2:#464052;--ink-3:#6b6480;--rule:#dcd7e6;--you:#6a45b5;--you-bg:#ece4fa;--on-you:#fff;
--why:#7e57c2;--why-bg:#e6d6f5;--good:#8d6a12;--good-bg:#f5deaa;--does:#7d6e00;--does-bg:#fffbb5;--knows:#0277bd;--knows-bg:#c2f0ff;--soft:#01669f;--soft-bg:#9adcf0;--runs:#47752a;--runs-bg:#c9e7b7;
--new:#2f7a1f;--new-bg:#e2f3da;--changed:#8f5b00;--changed-bg:#fdefc9;--gone:#b3261e;--gone-bg:#fbe1e1;color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){${DARK}}}
:root[data-theme=dark]{${DARK}}
*,*::before,*::after{box-sizing:border-box}svg[hidden]{display:none}
html{scroll-padding-top:72px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--ground);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;overflow-wrap:break-word}
main{max-width:1160px;margin:0 auto;padding:26px 18px 56px}
a{color:var(--you);text-underline-offset:3px}a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid var(--you);outline-offset:2px;border-radius:4px}
h1,h2,h3{font-family:"Avenir Next","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif;line-height:1.16;letter-spacing:-.015em;text-wrap:balance;margin:0}
h1{font-size:clamp(1.75rem,1.3rem + 1.9vw,2.5rem);font-weight:750}h2{font-size:1.16rem;font-weight:700;margin:34px 0 10px}h3{font-size:1rem;font-weight:700}
p{margin:0;color:var(--ink-2)}ul,ol{margin:0;padding:0;list-style:none}small,.small{font-size:.86rem;color:var(--ink-3)}
.lede{font-size:1.12rem;max-width:62ch;margin:8px 0 22px}.top{display:flex;gap:6px 24px;align-items:center;justify-content:space-between;flex-wrap:wrap}

.icon{width:1.15em;height:1.15em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
.sign{display:inline-grid;place-items:center;width:1.7em;height:1.7em;border-radius:.45em;flex:none;color:var(--c);background:var(--b);font-size:.86rem}
.why{--c:var(--why);--b:var(--why-bg)}.good{--c:var(--good);--b:var(--good-bg)}.does{--c:var(--does);--b:var(--does-bg)}.knows{--c:var(--knows);--b:var(--knows-bg)}.soft{--c:var(--soft);--b:var(--soft-bg)}.runs{--c:var(--runs);--b:var(--runs-bg)}
.title .sign{font-size:1.75rem}.chip{display:inline-block;padding:2px 11px;border:2px solid transparent;border-radius:15px;background:var(--b);color:var(--ink);text-decoration:none;line-height:1.3;max-width:100%;font-size:.94rem}
.too{box-shadow:0 0 0 2px var(--you)}:is(.chip,.box).too{border-color:var(--you);box-shadow:none}a.chip:hover{border-color:var(--c)}a.card:hover{border-color:var(--you)}:is(a.card,.bare):hover :is(h3,strong){text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}.chips{display:flex;flex-wrap:wrap;gap:7px}
.bare{display:block;color:inherit;text-decoration:none}
.mark{display:inline-block;font-size:.72rem;font-weight:650;line-height:1.3;padding:1px 8px;border-radius:99px;border:1px solid var(--ink-3);color:var(--ink-2);white-space:nowrap;vertical-align:.12em}.mark.planned,.mark.until{border-style:dashed}.mark.unsure{border:1px solid var(--changed);color:var(--changed);background:var(--changed-bg)}
.tag{display:inline-block;font-size:.72rem;font-weight:700;line-height:1.35;border-radius:99px;padding:1px 9px;color:var(--sheet);background:var(--changed);vertical-align:.14em}.tag.new{background:var(--new)}.tag.gone{background:var(--gone)}

.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:12px}.grid.three,.columns{display:flex;flex-wrap:wrap;gap:12px}.grid.three>*{flex:1 1 var(--least,290px)}.columns>*{flex:1 1 260px;min-width:0}
.card{display:block;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:13px 15px;color:var(--ink);text-decoration:none;min-width:0}.card>.head{margin-bottom:5px}.card .chips{margin-top:9px}
.head{display:flex;align-items:center;gap:10px}.head>:last-child{min-width:0}.card p+p,.card p+small{margin-top:5px;display:block}.card.planned,.box.planned{border-style:dashed}
.cut{display:block;--p:polygon(11px 0,calc(100% - 11px) 0,100% 11px,100% calc(100% - 11px),calc(100% - 11px) 100%,11px 100%,0 calc(100% - 11px),0 11px);clip-path:var(--p);background:var(--why);padding:1.5px;height:100%}.cut>span{display:block;height:100%;clip-path:var(--p);background:var(--sheet);padding:14px 17px}
.arrow{display:block;--p:polygon(0 0,calc(100% - 13px) 0,100% 50%,calc(100% - 13px) 100%,0 100%);clip-path:var(--p);background:var(--does);padding:1.5px;color:var(--ink)}.arrow>span{display:flex;align-items:center;clip-path:var(--p);background:var(--does-bg);padding:9px 24px 9px 14px;line-height:1.3;min-height:44px}.arrow small{display:block;color:var(--ink-2)}
:is(.arrow,.cut).too{background:var(--you);padding:2.5px;box-shadow:none}.arrow.planned{opacity:.75}.flowline{display:grid;gap:8px}
.box{display:block;background:var(--sheet);border:2px solid var(--does);border-radius:16px;padding:16px;color:var(--ink);margin-bottom:14px}.box>.head{margin-bottom:12px}.box .head h2{margin:0}.column{background:var(--band);border-radius:10px;padding:12px;min-width:0}.column>p{font-size:.92rem}.column>*+*{margin-top:4px}.column>*+:is(.flowline,.chips){margin-top:9px}
.band{background:var(--you);color:var(--on-you);border-radius:12px;padding:16px 18px;display:grid;gap:10px}.band small{color:inherit;opacity:.85;display:block}.band p,.band strong{color:inherit}.band a{color:inherit;font-weight:600}.band .goals{display:flex;flex-wrap:wrap;gap:5px 24px}
.verb{margin:0 0 0 18px;padding:9px 0 9px 14px;border-left:3px solid var(--you);color:var(--you);font-weight:650}
.wide{overflow-x:auto}table{border-collapse:collapse;background:var(--sheet);min-width:min(100%,420px)}th,td{text-align:left;vertical-align:top;padding:8px 16px 8px 12px;border:1px solid var(--rule)}th{font-size:.86rem;color:var(--ink-3);font-weight:650;background:var(--band)}td{color:var(--ink-2)}td b{color:var(--ink)}
.pairs{display:grid;gap:8px}.pairs>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 18px;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:11px 15px;align-items:center}.pairs>li>:first-child{color:var(--ink)}
.rules{display:grid;gap:8px}.rules a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;color:var(--ink);text-decoration:none;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:10px 14px}.rules a:hover{border-color:var(--you)}.rules .small{white-space:nowrap}
.steps{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:12px;counter-reset:step}.step{position:relative;display:flex;flex-direction:column;gap:5px;background:var(--sheet);border:1px solid var(--rule);border-top:3px solid var(--does);border-radius:8px;padding:11px 13px;line-height:1.35;min-width:0}.step .doer{color:var(--ink-2);font-size:.92rem}.step small a{color:inherit}.step.by{border-top-color:var(--rule)}.step.planned{border-style:dashed}
.facts{display:grid;gap:10px;margin:0}.facts>div{display:grid;grid-template-columns:190px minmax(0,1fr);gap:4px 18px}.facts dt{color:var(--ink-3);font-size:.92rem}.facts dd{margin:0}
.dark-line{border:0;border-top:1px solid var(--rule);margin:26px 0}
code{font:.88em ui-monospace,"SF Mono",Menlo,Consolas,monospace;background:var(--band);padding:.1em .4em;border-radius:4px;overflow-wrap:anywhere}
s{color:var(--ink-3)}
footer{max-width:1160px;margin:0 auto;padding:14px 18px 34px;border-top:1px solid var(--rule);font-size:.86rem;color:var(--ink-3)}
@media (max-width:720px){main{padding-top:18px}.pairs>li{grid-template-columns:minmax(0,1fr)}.facts>div{grid-template-columns:minmax(0,1fr)}.rules a{grid-template-columns:minmax(0,1fr);gap:3px}.rules .small{white-space:normal}.box{padding:12px}}
@media print{:root{--ground:#fff}main,footer{max-width:none;padding-left:0;padding-right:0}.card,.box,.step,.pairs>li,.rules a,tr{break-inside:avoid}}
`;

// src/page-change.mjs
var WIDE = [["processes", "How the work goes"], ["rules", "What must hold"]], REST = [
  ["products", "What we offer"],
  ["services", "What people get"],
  ["journey", "How the value reaches people"],
  ["subject", "Why"],
  ["goals", "What has to become true"],
  ["people", "Who it is for, and who does the work"],
  ["abilities", "What we must be good at"],
  ["partners", "Whom we depend on"],
  ["measures", "How we know"],
  ["principles", "What every change is held to"],
  ["data", "What has to be known"],
  ["parts", "What does it"],
  ["connects", "What it works with"],
  ["security", "What protects it"],
  ["domains", "The areas of the business"],
  ["next", "What comes next"]
], TAG = { new: "New", changed: "Changed", gone: "Gone" }, A_ROW = 6, abreast = (steps2) => {
  let out = [], gone = [], fresh = [], put2 = () => {
    for (let i = 0; i < Math.max(gone.length, fresh.length); i++) out.push({ was: gone[i]?.was, is: fresh[i]?.is, state: fresh[i] ? "new" : "gone" });
    [gone, fresh] = [[], []];
  };
  for (let s of steps2)
    s.state === "gone" ? gone.push(s) : s.state === "new" ? fresh.push(s) : (put2(), out.push(s));
  return put2(), out;
}, tag = (state) => TAG[state] ? html`<b class="tag ${state}">${TAG[state]}</b> ` : "", chunks = (xs, n) => xs.length > n ? [xs.slice(0, n), ...chunks(xs.slice(n), n)] : [xs];
function changePage({ before, after, what, note }) {
  let listed = (all) => all.map(({ label, texts: texts3 }) => html`<li><small>${label}</small>${texts3.map((x) => html`<span>${x.state === "gone" ? html`<s>${x.says}</s>` : x.state === "new" ? html`<ins>${x.says}</ins>` : x.says}</span>`)}</li>`), differs = (was, is, fields, drawn) => listed(otherwise(was, is, fields, before.items, after.items, drawn)), sentence2 = (was, is, state) => state === "changed" && was && was !== is ? html`<s>${was}</s> <ins>${is ?? ""}</ins>` : is ?? was ?? "", head = ({ was, is, state }) => html`<h3>${tag(state)}${state === "gone" ? html`<s>${was.name}</s>` : state === "changed" && was.name !== is.name ? sentence2(was.name, is.name, state) : named2(is)}</h3>`, now = (x) => x.now?.length ? html`<p class="now">Now in ${x.now.map((n, i) => html`${i ? ", " : ""}<b>${n}</b>`)}</p>` : "", card = (x, drawn) => {
    let more = x.state === "changed" ? differs(x.was, x.is, fieldsOf(x.part), drawn) : x.state === "new" ? listed(enough(x, before.items, after.items)) : [];
    return html`<li class="card ${x.state}">${head(x)}<p>${sentence2(x.was?.says, x.is?.says, x.state)}</p>${now(x)}${more.length ? html`<ul class="differs">${more}</ul>` : ""}</li>`;
  }, step = (s, state, items) => s ? html`<div class="step ${state} ${s.by ? "by" : ""}">${tag(state === "before gone" ? "" : state)}<strong>${state === "before gone" ? html`<s>${s.name}</s>` : s.name}</strong><span class="doer">${doer(s, items)}</span>${s.rule ? html`<small>${items.get(s.rule)?.name ?? s.rule}</small>` : ""}</div>` : html`<div class="step none"></div>`, draw2 = { processes: (x) => {
    let both = x.state === "changed", steps2 = x.now?.length ? [] : abreast(pairs2(both ? x.was.steps : [], (x.is ?? x.was).steps, fieldsOf("steps")).map((s) => both ? s : { ...s, state: "same" }));
    return html`<li class="process">${head(x)}<p>${sentence2(x.was?.says, x.is?.says, x.state)}</p>${now(x)}
      ${chunks(steps2, A_ROW).map((row) => html`<div class="flow ${both ? "both" : ""}" style="--n:${row.length}">${both ? raw('<div class="when">Today</div><div class="when">After</div>') : ""}${row.map((s) => html`${both ? step(s.was, s.state === "same" ? "same" : s.state === "changed" ? "before" : "before gone", before.items) : ""}${step(s.is ?? (both ? void 0 : s.was), both && s.state !== "same" ? s.state : "same", x.is ? after.items : before.items)}`)}</div>`)}
      ${both ? html`<ul class="differs">${differs(x.was, x.is, fieldsOf("processes"), ["steps"])}</ul>` : ""}</li>`;
  }, rules: (x) => {
    let r = x.is ?? x.was, old = many(x.was?.table?.rows).map((y) => JSON.stringify(y));
    return html`<li class="card ${x.state}">${head(x)}<p>${sentence2(x.was?.why, x.is?.why, x.state)}</p>${now(x)}${r.table ? ruleTable(r.table, (y) => x.state === "changed" && !old.includes(JSON.stringify(y)) ? "new" : void 0) : ""}${x.state === "changed" ? html`<ul class="differs">${differs(x.was, x.is, fieldsOf("rules"), ["table", "why"])}</ul>` : ""}</li>`;
  }, subject: (x) => html`<li class="card changed">${x.was.says === x.is.says ? "" : html`<p>${sentence2(x.was.says, x.is.says, "changed")}</p>`}<ul class="differs">${differs(x.was, x.is, fieldsOf("subject"), ["principles", "next"])}</ul></li>` }, section = ([part, title]) => {
    let list = what.moved.filter((x) => x.part === part), inOrder = [...list.filter((x) => x.state !== "gone"), ...list.filter((x) => x.state === "gone")];
    return list.length ? html`<section>${heading(title, part === "subject" ? "principles" : part)}<ul class="stack">${inOrder.map((x) => (draw2[part] ?? card)(x))}</ul></section>` : "";
  }, tally = ["new", "changed", "gone"].map((state) => [state, what.moved.filter((x) => x.state === state).length]).filter(([, n]) => n), body = html`<main><p class="small">${after.subject.name}${note ? `, change ${note.number}` : ""}</p><h1>${note?.title ?? "What changes"}</h1><p class="lede">${note?.why ?? ""}</p>
${tally.length ? html`<p class="tally">${tally.map(([state, n]) => html`<b class="tag ${state}">${n} ${state}</b> `)}</p>` : html`<p>Nothing the model says has changed.</p>`}
${WIDE.map(section)}
<div class="rest">${REST.map(section)}</div>
${note?.decided.length ? html`<section class="told"><h2>Decided for you</h2><ul class="dots">${note.decided.map((x) => html`<li>${x}</li>`)}</ul></section>` : ""}
${note?.question ? html`<section class="told ask"><h2>One question</h2><p>${note.question}</p><ol>${note.answers.map((x) => html`<li>${x}</li>`)}</ol><small>Answer in the conversation, in your own words where none of these fits.</small></section>` : html`<section class="told ask"><h2>Nothing is needed from you</h2><p>Say so in the conversation if something here is not true.</p></section>`}
</main>
<footer>Made from the model, and never drawn by hand. When something here is not true, the model changes first and this page is made again.</footer>`;
  return frame({ title: note?.title ?? "What changes", body, style: CSS2 });
}
var CSS2 = `
main>section{margin-top:30px}section>h2.head{margin-top:0;padding-bottom:7px;border-bottom:1px solid var(--rule)}.rest{columns:3 300px;column-gap:26px;margin-top:30px}.rest>section{break-inside:avoid;padding-bottom:26px}ins{text-decoration:none;font-weight:600;color:var(--ink)}.lede{margin-bottom:12px}
.stack{display:grid;gap:12px}.card.new{border-color:var(--new)}.card.changed{border-color:var(--changed)}.card.gone{border-color:var(--gone);border-style:dashed}.card table{margin-top:10px}tr.new td{background:var(--new-bg)}
.now{font-size:.93rem;color:var(--ink-2);margin-top:4px}.now b{color:var(--ink)}
.differs{display:grid;gap:6px;margin-top:8px;font-size:.93rem;color:var(--ink-2)}.differs small,.differs span{display:block}.card>.differs:first-child{margin-top:0}.process>.differs{grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px 22px}
.process+.process{margin-top:10px}.process>p{margin:4px 0 10px}.flow{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:9px;margin-top:9px}.flow.both{grid-template-columns:52px repeat(var(--n),minmax(0,1fr));grid-template-rows:auto auto;grid-auto-flow:column}.when{font-size:.82rem;font-weight:700;color:var(--ink-3);align-self:center}
.step .tag{align-self:flex-start}.step.before{border-style:dashed}.step.none{background:none;border:1px dashed var(--rule)}.step.new{background:var(--new-bg);border-color:var(--new)}.step.changed{background:var(--changed-bg);border-color:var(--changed)}.step.gone{background:var(--gone-bg);border-color:var(--gone)}
.told{background:var(--sheet);border:1px solid var(--rule);border-radius:12px;padding:16px 18px}.told h2{margin:0 0 7px}.dots{display:grid;gap:4px;padding-left:1.1em;list-style:disc;color:var(--ink-2)}.ask{border:2px solid var(--you)}.ask h2{color:var(--you)}.ask p{font-size:1.1rem;color:var(--ink)}.ask ol{list-style:decimal;padding-left:1.3em;margin:8px 0}
@media (max-width:760px){.flow{grid-template-columns:minmax(0,1fr)}.flow.both{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:none;grid-auto-flow:row}}
`;

// src/draw.mjs
var room = (word) => word ? word.length * 6.8 + 18 : 24, wrap = (text2, most) => {
  let out = [""];
  for (let word of text2.split(" "))
    out.at(-1) && `${out.at(-1)} ${word}`.length > most ? out.push(word) : out[out.length - 1] = `${out.at(-1)} ${word}`.trim();
  return out;
};
function forward(nodes, ties) {
  let seen = /* @__PURE__ */ new Map(), back = /* @__PURE__ */ new Set(), visit2 = (id) => {
    seen.set(id, "open");
    for (let t of ties)
      t.from === id && (seen.get(t.to) === "open" ? back.add(t) : seen.has(t.to) || visit2(t.to));
    seen.set(id, "done");
  }, into = (id) => ties.filter((t) => t.to === id).length;
  return [...nodes].sort((a2, b) => into(a2.id) - into(b.id)).forEach((n) => seen.has(n.id) || visit2(n.id)), ties.map((t) => back.has(t) ? { ...t, from: t.to, to: t.from, turned: !0 } : t);
}
function bend(track, y1, y2, x2) {
  let r = Math.min(7, Math.abs(y2 - y1) / 2), s = Math.sign(y2 - y1);
  return `H${track - r}Q${track} ${y1} ${track} ${y1 + s * r}V${y2 - s * r}Q${track} ${y2} ${track + r} ${y2}H${x2}`;
}
function draw(nodes, ties, pointed) {
  let known = new Set(nodes.map((n) => n.id)), all = forward(nodes, ties.filter((t) => t.from !== t.to && known.has(t.from) && known.has(t.to))), tied = nodes.filter((n) => all.some((t) => t.from === n.id || t.to === n.id)), rank = new Map(tied.map((n) => [n.id, 0]));
  for (let i = 0; i < tied.length; i++) for (let t of all) rank.get(t.to) <= rank.get(t.from) && rank.set(t.to, rank.get(t.from) + 1);
  for (let n of tied) all.some((t) => t.to === n.id) || rank.set(n.id, Math.min(...all.filter((t) => t.from === n.id).map((t) => rank.get(t.to))) - 1);
  let box = (n) => {
    let name = wrap(n.name, 21), says = n.says ? wrap(n.says, 26) : [], more = (n.more ?? []).flatMap((x) => {
      let [, deep, line2] = /^(\u2003*)(.*)$/.exec(x);
      return wrap(line2, 24 - 2 * deep.length).map((l, i) => `${deep}${i ? " " : ""}${l}`);
    }), head = 14 + name.length * 19, middle = head + (says.length ? 12 + says.length * 17 : 0);
    return { id: n.id, name, says, more, head, middle, high: middle + (more.length ? 12 + more.length * 17 : 0) };
  }, places = tied.map((n) => ({ ...box(n), rank: rank.get(n.id) })), hops = [];
  all.forEach((t, i) => {
    let from = t.from;
    for (let r = rank.get(t.from) + 1; r < rank.get(t.to); r++) {
      let id = `~${i}.${r}`;
      places.push({ id, rank: r, pass: !0, high: 16 }), hops.push({ line: i, from, to: id }), from = id;
    }
    hops.push({ line: i, from, to: t.to });
  });
  let columns2 = Array.from({ length: Math.max(0, ...places.map((p) => p.rank)) + 1 }, (_, r) => places.filter((p) => p.rank === r)), at = /* @__PURE__ */ new Map(), number = (c) => c.forEach((p, i) => at.set(p.id, i));
  columns2.forEach(number);
  for (let turn = 0; turn < 8; turn++) {
    let [here, there] = turn % 2 ? ["from", "to"] : ["to", "from"];
    for (let c of turn % 2 ? [...columns2].reverse() : columns2) {
      let wish = new Map(c.map((p) => {
        let near2 = hops.filter((h) => h[here] === p.id).map((h) => at.get(h[there]));
        return [p.id, near2.length ? near2.reduce((a2, b) => a2 + b) / near2.length : at.get(p.id)];
      }));
      c.sort((a2, b) => wish.get(a2.id) - wish.get(b.id)), number(c);
    }
  }
  let outs = (id) => hops.filter((h) => h.from === id).sort((a2, b) => at.get(a2.to) - at.get(b.to)), ins = (id) => hops.filter((h) => h.to === id).sort((a2, b) => at.get(a2.from) - at.get(b.from));
  for (let p of places) p.high = Math.max(p.high, p.pass ? 0 : 46 * Math.max(outs(p.id).length, ins(p.id).length));
  let high = (c) => c.reduce((n, p) => n + p.high + 28, -28);
  for (let n of nodes.filter((x) => !tied.includes(x))) {
    (!columns2[0].length || columns2.length < 3) && columns2[0].length && columns2.push([]);
    let [c] = [...columns2].sort((a2, b) => high(a2) - high(b));
    c.push({ ...box(n), rank: columns2.indexOf(c) });
  }
  let height = Math.max(0, ...columns2.map(high));
  for (let c of columns2) {
    let y = (height - high(c)) / 2;
    for (let p of c)
      p.y = y, y += p.high + 28;
  }
  let by = new Map(places.map((p) => [p.id, p])), port = (list, h, p) => p.y + p.high / 2 + (list.indexOf(h) - (list.length - 1) / 2) * 46;
  for (let h of hops) Object.assign(h, { rank: by.get(h.from).rank, y1: port(outs(h.from), h, by.get(h.from)), y2: port(ins(h.to), h, by.get(h.to)) });
  let spoken = all.map((t) => ({ start: t.turned ? [void 0, t.ends?.[1]] : [t.says, t.ends?.[0]], stop: t.turned ? [t.says, t.ends?.[0]] : [void 0, t.ends?.[1]] })), left = 0;
  columns2.forEach((c, r) => {
    for (let p of c) p.x = left;
    let here = hops.filter((h) => h.rank === r), turns = here.filter((h) => h.y1 !== h.y2), most = (end, at2) => Math.max(40, ...here.filter((h) => !by.get(h[at2]).pass).flatMap((h) => spoken[h.line][end].map(room))), [down, up] = [turns.filter((h) => h.y2 > h.y1).sort((a2, b) => b.y1 - a2.y1), turns.filter((h) => h.y2 < h.y1).sort((a2, b) => a2.y1 - b.y1)], first = left + 208 + most("start", "from");
    [...down, ...up].forEach((h, i) => h.track = first + i * 11), left = first + Math.max(0, turns.length - 1) * 11 + most("stop", "to");
  });
  let width = Math.max(0, ...columns2.map((c) => c[0]?.x ?? 0)) + (columns2[0].length ? 208 : 0), lines = all.map((t, i) => {
    let mine = hops.filter((h) => h.line === i), [first, last] = [mine[0], mine.at(-1)], from = by.get(first.from), back = pointed ? 13 * Math.abs((first.y1 - from.y) / (from.high / 2) - 1) : 0, starts = { x: from.x + 208 - back, y: first.y1 }, stops = { x: by.get(last.to).x, y: last.y2 }, path = mine.reduce((d, h) => `${d}${h.y1 === h.y2 ? "" : bend(h.track, h.y1, h.y2, by.get(h.to).x)}H${by.get(h.to).x}`, `M${starts.x} ${starts.y}`), words2 = [["start", { ...starts, left: !1 }], ["stop", { ...stops, left: !0 }]].flatMap(([end, at2]) => spoken[i][end].map((says, k) => says && { says, x: at2.x + (at2.left ? -8 : 8), y: at2.y + (k ? 15 : -6), left: at2.left })).filter(Boolean);
    return { path, turned: !!t.turned, words: words2 };
  });
  return { width, height, wide: 208, boxes: columns2.flat().filter((p) => !p.pass), lines };
}

// src/lanes.mjs
var ITSELF = { name: "By itself" }, leads = (steps2, i) => {
  let next = steps2[i + 1]?.id ?? "end", { ways, to } = steps2[i];
  return [...many(ways), ...to || !ways ? [{ to }] : []].map((w) => ({ says: w.says, to: w.to ?? next, on: (w.to ?? next) === next }));
};
function lanes(process2, items, inside2) {
  let steps2 = many(process2.steps), keys = [...new Set(steps2.map((s) => s.who ?? ""))], lane = (s) => s ? keys.indexOf(s.who ?? "") + 1 : 1, at = [lane(steps2[0]), ...steps2.map(lane), lane(steps2.at(-1))], place = (row, column, span = 1) => `--row:${row};--at:${column};--s:${span}`, line2 = (j, way) => {
    let [from, to] = [at[j], at[j + 1]];
    return html`<div class="line ${from === to ? "same" : from > to ? "back" : ""} ${way.says ? "says" : ""}" style="${place(3 + 2 * j, Math.min(from, to), Math.abs(from - to) + 1)}"><i></i>${way.says ? html`<b>${way.says}</b>` : ""}</div>`;
  }, box = (j, more, body) => html`<li class="${more}" style="${place(2 + 2 * j, at[j])}">${body}</li>`, after = steps2.map((s, i) => leads(steps2, i).find((w) => w.on)), led = (i) => i === 0 || after[i - 1] ? "led" : "";
  return html`<ol class="lanes" style="--n:${Math.max(1, keys.length)};--rows:${2 * steps2.length + 4}">${keys.map((k, i) => html`<li class="lane" style="${place(1, i + 1)}" aria-hidden="true">${k && items.get(k) ? html`<a class="plain" href="#${k}">${named2(items.get(k))}</a>` : ITSELF.name}</li>`)}
  ${box(0, "event", html`<small>It starts with</small>${process2.starts}`)}${steps2.map((s, i) => html`${i === 0 ? line2(0, {}) : after[i - 1] ? line2(i, after[i - 1]) : ""}${box(i + 1, `step ${led(i)} ${s.by ? "by" : ""} ${s.kind === "choice" || s.ways ? "choice" : ""} ${s.planned ? "planned" : ""}`, inside2(s, i))}`)}${steps2.length && after.at(-1) ? line2(steps2.length, after.at(-1)) : ""}${box(steps2.length + 1, `event end ${after.at(-1) ? "led" : ""}`, html`<small>It gives</small>${process2.gives}`)}</ol>`;
}
var LANES = `
.lanes{display:grid;gap:10px}.lane{display:none}.line{display:none}.lanes>.event{justify-self:start}
.event{border:2px solid var(--does);border-radius:26px;padding:9px 18px;background:var(--sheet);display:flex;flex-direction:column;justify-content:center;line-height:1.3;color:var(--ink)}.event.end{border-width:4px}
.lanes .step,.lanes .event{position:relative;z-index:1}
@media (min-width:721px){
.lanes{width:fit-content;max-width:100%;grid-template-columns:repeat(var(--n),minmax(0,300px));gap:0;background:var(--sheet);border:1px solid var(--rule);border-radius:12px;overflow:hidden;padding-bottom:16px}
.lanes>*{grid-column:var(--at)/span var(--s);grid-row:var(--row)}.lanes>.step,.lanes>.event{margin:0 13px;justify-self:stretch}
.lanes>.lane{display:block;grid-row:1/span var(--rows);border-left:1px solid var(--rule);margin-left:-1px;padding:11px 14px;font-weight:650;font-size:.92rem;background:linear-gradient(var(--band),var(--band)) 0 0/100% 46px no-repeat;color:var(--ink)}
.lanes>.event:not(.end){margin-top:62px}.lanes>:is(.step,.end):not(.led){margin-top:26px}.lanes .who{display:none}
.lanes>.line{display:block;position:relative;height:26px}.line.says{height:48px}.line i{position:absolute;inset:0 calc(50%/var(--s))}.line i::before,.line i::after{content:"";position:absolute;border:0 solid var(--ink-3)}
.line i::before{inset:0 0 50%;border-left-width:1.5px;border-bottom-width:1.5px}.line i::after{inset:50% 0 0 auto;border-left-width:1.5px}
.line.back i::before{border-left-width:0;border-right-width:1.5px}.line.back i::after{inset:50% auto 0 0}.line.same i::before{bottom:0;border-bottom-width:0}.line.same i::after{display:none}.line.says:not(.same) i::before{bottom:16px}.line.says i::after{top:32px}
.line b{position:absolute;top:7px;line-height:1.2;left:calc(50%/var(--s) + 11px);font-size:.84rem;color:var(--ink-2)}.line.back b{left:auto;right:calc(50%/var(--s) + 11px)}
.lanes .led::before{content:"";position:absolute;top:-9px;left:calc(50% - 5px);border:5px solid transparent;border-top:7px solid var(--ink-3);border-bottom:0}
.lanes .choice::after{content:"";position:absolute;bottom:-8px;left:calc(50% - 7px);width:13px;height:13px;transform:rotate(45deg);background:var(--does-bg);border:1.5px solid var(--does)}
}
`;

// src/page-whole.mjs
var VIEWS = {
  Page: "On one page",
  Why: "Why it exists",
  Offer: "What we offer",
  Work: "The work",
  Data: "The data",
  Built: "What does it",
  Next: "What comes next"
}, ABOUT = { Data: "data", Built: "parts" }, VIEW_OF = { goals: "Why", principles: "Why", products: "Offer", journey: "Offer", abilities: "Offer", partners: "Offer", services: "Work", processes: "Work", people: "Work", rules: "Work", measures: "Work", domains: "Work", data: "Data", parts: "Built", connects: "Built", security: "Built", next: "Next" }, HELD2 = { stops: "The software stops what breaks it", does: "The software does it by itself", flags: "The software flags what breaks it", in_part: "The software keeps a part of it", counted: "A measure counts how often it holds", people: "People keep it" }, BANDS2 = { direction: "Sets the direction", delivery: "Delivers", support: "Supports the rest", improvement: "Makes it better" }, GOES = { reads: "comes in", sends: "goes out", both: "goes both ways" }, STATE = { in_place: "in place", to_do: "to do" }, BACK = /^(reads|uses|takes|holds|depends on|comes from|keeps the rule|is done through)$| by$/, lower2 = (x) => /^([A-Z][a-z]|A )/.test(x) ? x[0].toLowerCase() + x.slice(1) : x, proves = (key, field2) => ["fact", "facts", "files"].includes(field2.is) || ["was", "source", "model"].includes(key), ASIDE2 = /* @__PURE__ */ new Set(["id", "name", "says", "planned", "until", "unsure", "offered", "shared"]);
function wholePage(said2, { wrong = [], larger: larger2, stamp: stamp2 } = {}) {
  let { model, subject, items, changes, decisions } = said2, links = linksOf(said2), it = (id) => items.get(id), as = (part) => (x) => ({ ...x, part }), chips = (ids, more = 0) => html`<div class="chips">${many(ids).map((id) => it(id) ? chip(it(id)) : id)}${more ? html`<span class="small">and ${more} more</span>` : ""}</div>`, first = (part, n) => chips(model[part].slice(0, n).map((x) => x.id), Math.max(0, model[part].length - n)), up = (subject.part_of?.name ?? "the larger model").replace(/^The /, "the "), record = (x) => [["was", "Was called"], ["source", "Known from"]].filter(([k]) => x[k]).map(([k, label]) => html`<p class="small proof">${label}: ${many(x[k]).join(", ")}</p>`), files3 = (names2) => names2.map((f) => subject.repository && !f.includes("*") ? html`<a href="${subject.repository.url}/blob/${subject.repository.branch}/${f}"><code>${f}</code></a> ` : html`<code>${f}</code> `), row = (label, value, proof) => html`<div${raw(proof ? ' class="proof"' : "")}><dt>${label}</dt><dd>${value}</dd></div>`, list = (xs) => xs.length > 1 ? html`<ul class="dots">${xs.map((x) => html`<li>${x}</li>`)}</ul>` : xs[0];
  function shown(field2, value) {
    switch (field2.is) {
      case "texts":
        return list(value);
      case "yes":
        return "Yes";
      case "oneOf":
        return between(many(value).map((x) => GOES[x] ?? STATE[x] ?? BANDS2[x] ?? x), " to ");
      case "ref":
      case "refs":
        return chips(value);
      case "facts":
        return field2.of === "decisions" ? value.map((n) => decisionLink(n)) : value.map((x) => html`<code>${x}</code> `);
      case "fact":
        return html`<code>${value}</code>`;
      case "files":
        return files3(value);
      case "pairs":
        return html`<span class="states">${between(Object.entries(value).map(([says, code]) => html`<span>${says}${code && code !== says ? html`<code class="proof">${code}</code>` : ""}</span>`), " ")}</span>`;
      case "thing":
        return html`<dl class="facts">${fields(value, field2.fields)}</dl>`;
      case "things":
        return html`<ul class="dots">${value.map((x) => html`<li>${x.says && x.name ? html`<strong>${x.name}</strong>. ${x.says}` : x.says ?? x.name ?? x.goal}${marks(x)}${flags(x, field2.fields)}${pieces3(x, field2.fields)}</li>`)}</ul>`;
      default:
        return value;
    }
  }
  let flags = (x, known2) => Object.entries(known2).filter(([key, f]) => f.is === "yes" && x[key]).map(([, f]) => html` <b class="mark">${labelOf(f).replace(/^It is /, "")}</b>`), pieces3 = (x, known2) => {
    let rest = fields(x, known2, ["goal", ...Object.keys(known2).filter((key) => known2[key].is === "yes")]);
    return rest.length ? html`<dl class="facts small">${rest}</dl>` : "";
  };
  function fields(thing3, known2, drawn = []) {
    let out = [];
    for (let [key, field2] of Object.entries(known2))
      thing3[key] === void 0 || ASIDE2.has(key) || drawn.includes(key) || ["ref", "refs"].includes(field2.is) && thing3.part || out.push([proves(key, field2), row(labelOf(field2), shown(field2, thing3[key]), proves(key, field2))]);
    return [...out.filter(([proof]) => !proof), ...out.filter(([proof]) => proof)].map(([, x]) => x);
  }
  let decisionLink = (n) => {
    let d = decisions.find((x) => x.number === String(n));
    return html`<div>${n}. ${d ? d.title : ""} ${d ? files3([d.at]) : ""}</div>`;
  }, answers2 = (id) => [...new Set(links.filter((l) => l.to === id && l.says).map((l) => l.back))].map((verb) => html`<div class="gap"><small>${capital(verb)}</small><ul class="dots">${links.filter((l) => l.to === id && l.says && l.back === verb).map((l) => html`<li>${l.says}</li>`)}</ul></div>`);
  function joined(x, drawn) {
    let [into, on] = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()], add = (side2, verb, id, what) => drawn.includes(verb) || side2.set(verb, (side2.get(verb) ?? /* @__PURE__ */ new Map()).set(id, [...side2.get(verb)?.get(id) ?? [], ...many(what)]));
    for (let l of links) {
      let back = BACK.test(l.there);
      l.from === x.id && !l.inside && add(back ? into : on, l.there, l.to, l.what), l.to === x.id && l.back && !l.says && add(back ? on : into, l.back, l.from, l.what);
    }
    let serves = x.part === "goals" && x.serves ? html`<div><small>Serves, in ${up}</small>${x.serves.map((s) => html`<div class="chips"><span class="chip above">${larger2?.get(s.goal)?.name ?? s.goal}</span></div><p class="small">${s.why}</p>`)}</div>` : "", all = (ids) => [...ids.values()].some((what) => what.length) ? [...ids].map(([id, what]) => html`${chips(id)}<p class="small">${what.join(", ")}</p>`) : chips([...ids.keys()]), side = (by, more = []) => by.size || more.some(Boolean) ? html`<div class="side">${[...by].map(([verb, ids]) => html`<div><small>${capital(verb)}</small>${all(ids)}</div>`)}${more}</div>` : "", [left, right] = [side(into), side(on, [...answers2(x.id), serves])];
    if (!left && !right) return "";
    let form = { processes: "arrow", goals: "cut" }[x.part], here = form ? shape(form, html`<strong>${x.name}</strong>`, too(x)) : html`<div class="card edge ${colour(x.part)} ${too(x)}"><strong>${x.name}</strong></div>`;
    return html`<h2>How it fits</h2><div class="fits">${left ? html`${left}<i></i>` : ""}<div class="here">${here}</div>${right ? html`<i></i>${right}` : ""}</div>`;
  }
  let lines = (x) => `${x.planned ? "planned" : ""} ${too(x)}`, card = (x, inside2) => html`<a class="card edge ${colour(x.part)} ${lines(x)}" href="#${x.id}"><h3>${named2(x)}${marks(x)}</h3>${inside2}</a>`, arrow = (p, says = !0) => html`<a class="bare" href="#${p.id}">${shape("arrow", html`<span><strong>${p.name}</strong>${marks(p)}${says ? html`<small>${p.says}</small>` : ""}</span>`, lines(p))}</a>`, goal = (g) => html`<a class="bare" href="#${g.id}">${shape("cut", html`<h3>${g.name}${marks(g)}</h3><p>${g.says}</p>`, too(g))}</a>`, line2 = (p) => html`<div class="flowline">${p}</div>`, section = (title, body2, what) => many(body2).length ? html`${heading(title, what)}${body2}` : "", grid = (xs) => xs.length ? html`<div class="grid">${xs}</div>` : [], delivers = (id) => model.processes.filter((p) => many(p.services).includes(id) && !p.part_of), requests = (asks) => many(asks).length ? html`<dl class="asks">${asks.map((a2) => html`<div><dt>“${a2.says}”${marks(a2)}</dt><dd>${a2.how}${a2.who ? html` <span class="small">${between(a2.who.map((w) => it(w)?.name ?? w), ", ")}</span>` : ""}<span class="proof">${a2.page ? html` <code>${a2.page}</code>` : ""}${many(a2.tested_by).map((t) => html` <code>${t}</code>`)}</span></dd></div>`)}</dl>` : "";
  function inService(s, depth) {
    let own = depth > 1, all = delivers(s.id), loose2 = all.filter((p) => !p.offer), parts2 = many(s.offers);
    return html`${parts2.length ? html`<div class="columns">${parts2.map((o) => html`<div class="column"${raw(own ? ` id="${o.id}"` : "")}><h3>${own ? o.name : html`<a class="plain" href="#${o.id}">${o.name}</a>`}${marks(o)}</h3>${depth ? html`<p>${o.says}</p>` : ""}${own ? record(o) : ""}${line2(all.filter((p) => many(p.offer).includes(o.id)).map((p) => arrow(p, depth > 0)))}${own ? html`${o.for ? html`<p class="small gap">For ${between(o.for.map((w) => it(w)?.name ?? w), ", ")}</p>` : ""}${requests(o.asks)}${answers2(o.id)}` : ""}</div>`)}</div>` : ""}
      ${loose2.length && parts2.length ? html`<p class="small gap">For all of it</p>` : ""}${loose2.length ? html`<div class="columns">${loose2.map((p) => arrow(p, depth > 0))}</div>` : ""}`;
  }
  let service = (s, depth, alone) => html`<div class="box ${lines(s)}"><div class="head title">${alone ? sign("services") : ""}<div><h2><a class="plain" href="#${s.id}">${s.name}</a>${marks(s)}</h2><p>${s.says}</p></div></div>${inService(s, depth)}</div>`;
  function byDomain(xs, of) {
    return model.domains.length < 2 ? of(xs) : [...model.domains, void 0].map((d) => [d, xs.filter((x) => x.domain === d?.id)]).filter(([, l]) => l.length).map(([d, l]) => html`${d ? heading(html`<a class="plain" href="#${d.id}">${d.name}</a>`, "domains") : ""}${of(l)}`);
  }
  let services = (xs, depth) => byDomain(xs, (l) => {
    let [whole, plain] = [l.filter((s) => s.offers), l.filter((s) => !s.offers)];
    return html`${whole.map((s) => service(s, depth, xs.length === 1))}${plain.length ? html`<div class="columns boxes">${plain.map((s) => service(s, depth, xs.length === 1))}</div>` : ""}`;
  }), offered2 = (p) => {
    let held = many(p.services).map(it).filter(Boolean);
    return html`<div class="box good-box ${lines(p)}" style="--n:${Math.max(1, held.length)}"><div class="head title"><div><h2><a class="plain" href="#${p.id}">${p.name}</a>${marks(p)}</h2><p>${p.says}</p></div></div>${held.length ? html`<div class="columns">${held.map((s) => html`<div class="column"><h3><a class="plain" href="#${s.id}">${s.name}</a>${marks(s)}</h3>${line2(delivers(s.id).map((q) => arrow(q, !1)))}</div>`)}</div>` : ""}</div>`;
  };
  function picture(xs) {
    let known2 = new Set(xs.map((x) => x.id)), ties = xs.flatMap((x) => many(x.ties).filter((t) => known2.has(t.to)).map((t) => ({ from: x.id, ...t })));
    return ties.length ? html`${drawing(xs.map((x) => ({ id: x.id, name: x.name, says: xs.length > 12 ? void 0 : x.says })), ties, "How the kinds of data relate; the same is said in words on each one's page")}<div class="instead">${grid(xs.map((x) => card(as("data")(x), html`<p>${x.says}</p>${sentences2(x)}`)))}</div>` : grid(xs.map((x) => card(as("data")(x), html`<p>${x.says}</p>`)));
  }
  function heldIn(x, attribute) {
    let all = many(x.nested).filter((y) => y.of === attribute);
    return [...new Set(all.map((y) => y.for))].map((kind) => [kind ?? `Every ${lower2(x.name)}`, all.filter((y) => y.for === kind)]);
  }
  let titled = (x, attribute) => heldIn(x, attribute).length ? `${attribute} { }` : attribute, several = (piece) => piece.many ? `${piece.name} [ ]` : piece.name, attributesOf = (x) => many(x.attributes).flatMap((y) => [titled(x, y), ...heldIn(x, y).map(([kind, pieces4]) => ` ${kind}: ${pieces4.map(several).join(", ")}`)]);
  function opened(x, attribute) {
    let kinds = heldIn(x, attribute), pieces4 = kinds.flatMap(([, all]) => all);
    return html`<h2>Inside ${lower2(attribute)}</h2><p class="small gap-below">One document { }${pieces4.some((y) => y.many) ? ", with lists [ ] in it" : ""}.${pieces4.some((y) => y.for) ? " What it holds depends on the kind." : ""}</p>
      <div class="columns">${kinds.map(([kind, all]) => html`<div class="column"><h3>${kind}</h3>${all.map((y) => html`<div class="piece"><strong>${several(y)}</strong>${y.key ? html` <code class="proof">${y.key}</code>` : ""}<dl class="facts">${y.fields.map((f, i) => row(f, y.example?.[i]))}</dl></div>`)}</div>`)}</div>`;
  }
  function around(x) {
    let ties = model.data.flatMap((y) => many(y.ties).filter((t) => y === x != (t.to === x.id)).map((t) => ({ from: y.id, ...t })));
    if (!ties.length) return "";
    let near2 = model.data.filter((y) => y !== x && ties.some((t) => t.from === y.id || t.to === y.id));
    return drawing([{ id: x.id, name: x.name, says: x.attributes ? void 0 : x.says, more: attributesOf(x) }, ...near2.map((y) => ({ id: y.id, name: y.name, says: y.says }))], ties, `${x.name}, and what it is tied to${x.attributes ? `. What is known about it: ${x.attributes.join(", ")}` : ""}`);
  }
  let drawings = 0;
  function drawing(nodes, ties, label, what = "data") {
    let [round, pointed] = [what === "states" ? 15 : 6, what === "processes"], d = draw(nodes, ties, pointed), head = `Head-${++drawings}`, whole = (b, kind) => pointed ? html`<path class="${kind}" d="M${b.x} ${b.y}h${d.wide - 13}l${13} ${b.high / 2}l${-13} ${b.high / 2}h${13 - d.wide}z"/>` : html`<rect class="${kind}" x="${b.x}" y="${b.y}" width="${d.wide}" height="${b.high}" rx="${round}"/>`, top = (b) => pointed || b.high === b.head ? whole(b, "heading") : html`<path class="heading" d="M${b.x} ${b.y + b.head}v${round - b.head}a${round} ${round} 0 0 1 ${round} ${-round}h${d.wide - 2 * round}a${round} ${round} 0 0 1 ${round} ${round}v${b.head - round}z"/>`, first2 = (b) => b.y + 21 + (pointed ? (b.high - b.head) / 2 : 0), thing3 = (b) => what === "states" ? void 0 : it(b.id);
    return html`<div class="drawing ${colour(pointed ? what : "data")}"><svg viewBox="-2 -2 ${d.width + 4} ${d.height + 4}" style="max-width:${Math.round(d.width * 1.12)}px" role="img" aria-label="${label}">
      <defs><marker id="${head}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1l8 4-8 4"/></marker></defs>
      ${d.lines.map((l) => html`<path class="tie" d="${l.path}" ${raw(`marker-${l.turned ? "start" : "end"}="url(#${head})"`)}/>`)}
      ${d.boxes.map((b) => html`<a${raw(thing3(b) ? ` href="#${b.id}"` : "")}>${whole(b, "sheet")}${top(b)}${b.name.map((t, i) => html`<text class="name" x="${b.x + 12}" y="${first2(b) + i * 19}">${t}</text>`)}${[[b.says, b.head], [b.more, b.middle]].map(([lines2, y]) => lines2.map((t, i) => html`<text class="more" x="${b.x + 12}" y="${b.y + y + 19 + i * 17}">${t}</text>`))}${b.says.length && b.more.length ? html`<path class="rule" d="M${b.x} ${b.y + b.middle}h${d.wide}"/>` : ""}${whole(b, `edge ${thing3(b) ? too(thing3(b)) : ""}`)}</a>`)}
      ${d.lines.flatMap((l) => l.words).map((w) => html`<text x="${w.x}" y="${w.y}"${raw(w.left ? ' text-anchor="end"' : "")}>${w.says}</text>`)}
    </svg></div>`;
  }
  function going(x) {
    let moves = model.processes.flatMap((p) => many(p.steps).flatMap((s) => many(s.data).filter((d) => d.thing === x.id && d.to).map((d) => ({ ...d, says: s.name }))));
    if (!moves.some((m) => m.from)) return "";
    let starts = (state) => moves.filter((m) => !m.from && m.to === state).map((m) => `Starts with: ${lower2(m.says)}`);
    return drawing(Object.keys(x.states).map((s) => ({ id: s, name: s, more: [...new Set(starts(s))] })), moves.filter((m) => m.from), `The states of ${lower2(x.name)}: ${Object.keys(x.states).join(", ")}`, "states");
  }
  function handing() {
    let ties = model.processes.flatMap((p) => many(p.hands).map((h) => ({ from: p.id, to: h.to, says: h.what }))), met = model.processes.filter((p) => ties.some((t) => t.from === p.id || t.to === p.id)), link = (id) => html`<a href="#${id}">${it(id)?.name ?? id}</a>`;
    return ties.length ? html`${drawing(met.map(({ id, name }) => ({ id, name })), ties, "What one process hands on to another; the same is said in words on each one's page", "processes")}<div class="instead"><ul class="dots">${ties.map((t) => html`<li>${link(t.from)} hands on to ${link(t.to)}: ${lower2(t.says)}</li>`)}</ul></div>` : [];
  }
  let sentences2 = (x, whole) => {
    let ties = [...many(x.ties).map((t) => [x, t]), ...whole ? model.data.filter((y) => y !== x).flatMap((y) => many(y.ties).filter((t) => t.to === x.id).map((t) => [y, t])) : []];
    return ties.length ? html`<p class="small">${between(ties.map(([y, t]) => html`${y.name} ${t.says} ${lower2(it(t.to)?.name ?? t.to)}${t.ends ? ` (${t.ends[0]} to ${t.ends[1]})` : ""}`), "; ")}.</p>` : "";
  }, RULES = [...new Set(model.rules.map((r) => r.group ?? ""))].map((g) => [g, model.rules.filter((r) => (r.group ?? "") === g)]), ruleLine = (r) => html`<li><a class="${too(r)}" href="#${r.id}"><span>${r.name}${marks(r)}</span><span class="small">${HELD2[r.held]}</span></a></li>`, open = [...items.values()].filter((x) => x.unsure), owed2 = many(subject.owed).filter((x) => ["owed", void 0].includes(x.state)), settled = many(subject.owed).filter((x) => !owed2.includes(x)), todo = many(model.security?.checklist).flatMap((g) => g.measures.filter((m) => m.state === "to_do")), waiting2 = changes.filter((c) => c.open), loose = model.processes.filter((p) => !p.services && !p.part_of), coming = subject.stage || owed2.length || many(subject.next).length || many(subject.risks).length || open.length || waiting2.length || subject.leaves_out, workAbove = many(subject.part_of?.serves).map((x) => larger2?.get(x)?.name ?? x), views = {
    Page() {
      let above = many(model.goals).flatMap((g) => many(g.serves).map((s) => larger2?.get(s.goal)?.name ?? s.goal)), cards = [
        ["Work", "people", "Who it is for, and who does the work", model.people.length && first("people", 7)],
        ["Data", "data", "What has to be known", model.data.length && html`<p class="small">${capital(count2(model.data.length, "kind of data", "kinds of data"))}</p>${first("data", 7)}`],
        ["Work", "rules", "What must always hold", model.rules.length && (RULES.length > 1 ? html`<p class="small">${capital(count2(model.rules.length, "rule"))}, by when they are met</p><ul class="dots">${RULES.slice(0, 6).map(([g, rs]) => html`<li>${g || "At any time"} <span class="small">(${rs.length})</span></li>`)}</ul>` : html`<ul class="dots">${model.rules.slice(0, 3).map((r) => html`<li>${r.name}</li>`)}</ul>${model.rules.length > 3 ? html`<p class="small">and ${model.rules.length - 3} more</p>` : ""}`)],
        ["Offer", "abilities", "What we must be good at", model.abilities.length && chips(model.abilities.filter((a2) => !a2.part_of).map((a2) => a2.id))],
        ["Work", "measures", "How we know", model.measures.length && first("measures", 5)],
        ["Built", "parts", "What does it", (model.parts.length || model.connects.length) && html`${first("parts", 7)}${model.connects.length ? html`<p class="small gap">It works with: ${between([...new Set(model.connects.map((c) => lower2(c.with)))].slice(0, 5), "; ")}</p>` : ""}${todo.length ? html`<p class="small gap">${capital(count2(todo.length, "security measure"))} still to do</p>` : ""}`],
        ["Next", "next", "What comes next", coming && html`${subject.stage ? html`<p>${subject.stage.now}${subject.stage.next ? html`, moving to ${lower2(subject.stage.next)}` : ""}</p>` : ""}<ul class="dots">${[...many(subject.next).filter((n) => !["reached", "given up"].includes(n.state)).slice(0, 4).map((n) => n.name), ...waiting2.map((c) => html`${c.title} <span class="small">(a change that is open)</span>`)].map((x) => html`<li>${x}</li>`)}</ul>${[[owed2.length, "still owed"], [many(subject.risks).length, "not safe yet"], [open.length, "not confirmed by anybody"]].filter(([n]) => n).map(([n, what]) => html`<p class="small">${capital(count2(n, "thing"))} ${what}</p>`)}`]
      ].filter(([, , , body2]) => body2);
      return html`<h1 id="${subject.id}">${subject.name}</h1><p class="lede">${subject.says}</p>${record(subject)}
        <div class="band">${subject.part_of ? html`<div><small>It is part of</small><strong>${subject.part_of.name}</strong><small class="proof">${subject.part_of.at}</small>${[["whose goals it serves", [...new Set(above)]], [above.length ? "and whose work it is for" : "whose work it is for", workAbove]].filter(([, xs]) => xs.length).map(([says, xs]) => html`<small>${says}</small><div class="goals">${xs.map((x) => html`<span>${x}</span>`)}</div>`)}</div>` : ""}
        ${subject.need ? html`<div><small>Why it exists</small><strong>${subject.need.says}</strong></div>` : ""}
        ${model.goals.length ? html`<div><small>Its goals</small><div class="goals">${model.goals.map((g) => html`<span><a href="#${g.id}">${g.name}</a>${marks(g)}</span>`)}</div></div>` : ""}</div>
        ${model.products.length ? html`<p class="verb">is served by ${count2(model.products.length, "product")}</p><div class="offers">${model.products.map(offered2)}</div>` : model.services.length ? html`<p class="verb">is answered by ${count2(model.services.length, "service")}${model.services.length === 1 && model.services[0].offers ? `, in ${count2(model.services[0].offers.length, "part")}` : ""}</p>` : ""}
        ${services(model.services.filter((s) => !model.products.some((p) => many(p.services).includes(s.id))), 0)}
        <div class="grid three" style="--least:${cards.length % 3 === 1 ? 225 : 290}px">${cards.map(([view, part, title, body2]) => html`<div class="card"><div class="head">${sign(part)}<h3><a class="plain" href="#${view}">${title}</a></h3></div>${body2}</div>`)}</div>`;
    },
    Why() {
      let n = subject.need ?? {}, pair = (says, ids, none) => html`<li><p>${says}</p>${many(ids).length ? chips(ids) : html`<span class="small">${none}</span>`}</li>`;
      return html`${n.says ? html`<p class="lede">${n.says}</p>` : ""}
        ${section("What hurts today, and what answers it", n.pains && html`<ul class="pairs">${n.pains.map((x) => pair(x.says, x.answered_by, "nothing yet"))}</ul>`, "pains")}
        ${section("What has to become true", model.goals.length ? html`<div class="grid">${model.goals.map(goal)}</div>` : [], "goals")}
        ${section("What is different after", n.after && html`<ul class="pairs">${n.after.map((x) => pair(x.says, x.brought_by, ""))}</ul>`, "after")}
        ${section("Why it matters now", n.because && html`<ul class="pairs">${n.because.map((x) => html`<li><p>${x.says}</p><p>${x.found ?? ""}</p></li>`)}</ul>`, "because")}
        ${section("How it is done today", n.today && html`<ul class="dots">${n.today.map((x) => html`<li>${x}</li>`)}</ul>`, "today")}
        ${section("How people will know that it works", n.signs && html`<ul class="dots">${n.signs.map((x) => html`<li>${x}</li>`)}</ul>`, "signs")}
        ${section("What every change is held to", subject.principles && html`<ul class="pairs">${subject.principles.map((p) => html`<li id="${p.id}"><div><h3>${p.name}${marks(p)}</h3><p>${p.says}</p>${record(p)}</div><p>${p.rules_out ? html`<span class="small">It says no to</span> ${lower2(p.rules_out)}` : ""}</p></li>`)}</ul>`, "principles")}
        ${section("What it has to be good at", subject.qualities && grid(subject.qualities.map((q) => html`<div class="card"><h3>${q.name}</h3><p>${q.says}</p></div>`)), "qualities")}`;
    },
    Offer: (model.products.length || model.journey.length || model.abilities.length || model.partners.length) && (() => {
      let tops = model.abilities.filter((a2) => !a2.part_of);
      return html`${section("Products", model.products.length ? html`<div class="grid three">${model.products.map(product)}</div>` : [], "products")}
        ${section("How the value reaches people", model.journey.length ? html`<ol class="stages" style="--n:${model.journey.length > 5 ? Math.ceil(model.journey.length / 2) : model.journey.length}">${model.journey.map((j) => html`<li><a class="bare" href="#${j.id}">${shape("arrow good", html`<span><strong>${j.name}</strong>${marks(j)}<small>${j.says}</small></span>`, lines(j))}</a></li>`)}</ol>` : [], "journey")}
        ${section("What we must be good at", tops.length ? html`<div class="columns">${tops.map((a2) => html`<div class="column ${too(a2)}"><h3><a class="plain" href="#${a2.id}">${a2.name}</a>${marks(a2)}</h3><p>${a2.says}</p>${chips(model.abilities.filter((b) => b.part_of === a2.id).map((b) => b.id))}${lacking(a2)}</div>`)}</div>` : [], "abilities")}
        ${section("Whom we depend on", grid(model.partners.map((p) => card(as("partners")(p), html`<p>${p.says}</p>`))), "partners")}`;
    }),
    Work() {
      let does = (id) => model.processes.filter((p) => p.owner === id || many(p.steps).some((s) => s.who === id || many(s.also).includes(id)));
      return html`${workAbove.length ? html`<div class="band"><div><small>In ${up}, this is for</small><div class="goals">${workAbove.map((x) => html`<strong>${x}</strong>`)}</div></div></div><p class="verb">gets done with</p>` : ""}${model.services.length > 1 ? section("What people get", services(model.services, 1), "services") : services(model.services, 1)}
        ${Object.entries(BANDS2).map(([band, title]) => section(title, grid(loose.filter((p) => (p.band ?? "delivery") === band).map((p) => arrow(p))), "processes"))}
        ${section("What one hands on to another", handing(), "processes")}
        ${section("Who it is for, and who does the work", grid(model.people.map((p) => card(as("people")(p), html`<p>${p.says}</p>${does(p.id).length ? html`<p class="small">Works in: ${between(does(p.id).map((x) => lower2(x.name)), ", ")}</p>` : ""}`))), "people")}
        ${section("What must always hold", RULES.map(([g, rs]) => html`${g ? html`<h3 class="gap">${g}</h3>` : ""}<ul class="rules">${rs.map(ruleLine)}</ul>`), "rules")}
        ${section("How we know", grid(model.measures.map((m) => card(as("measures")(m), html`<p>${m.says}</p>${m.target ? html`<p class="small">Target: ${lower2(m.target)}</p>` : ""}`))), "measures")}`;
    },
    Data: model.data.length && (() => {
      let main2 = model.data.filter((x) => !x.group), groups = [...new Set(model.data.map((x) => x.group).filter(Boolean))];
      return html`${byDomain(main2, picture)}${groups.map((g) => section(g, grid(model.data.filter((x) => x.group === g).map((x) => card(as("data")(x), html`<p>${x.says}</p>`)))))}`;
    }),
    Built: (model.parts.length || model.connects.length || model.security) && (() => html`
        ${byDomain(model.parts, (xs) => html`<div class="grid gap">${xs.map((p) => card(as("parts")(p), html`<p>${p.says}</p>${p.serves ? html`<p class="small">Serves: ${between(p.serves.map((x) => lower2(it(x)?.name ?? x)), ", ")}</p>` : ""}${p.runs_on ? html`<p class="small">Runs on ${p.runs_on}</p>` : ""}`))}</div>`)}
        ${section("What it works with", grid(model.connects.map((c) => card(as("connects")(c), html`<p>${c.with}: data ${GOES[c.does]}</p>`))), "connects")}
        ${model.security ? html`<div id="security">${heading("What protects it", "security")}</div>${model.security.note ? html`<p>${model.security.note}</p>` : ""}${model.security.checklist.map((g) => html`<h3 class="gap">${g.group} <span class="small">${g.measures.filter((m) => m.state !== "to_do").length} of ${g.measures.length}</span></h3><ul class="checks">${g.measures.map((m) => html`<li class="${m.state === "to_do" ? "todo" : ""}">${icon(m.state === "to_do" ? "risk" : "yes")}<div><strong>${m.says}</strong>${m.state === "to_do" ? html` <b class="mark unsure">to do</b>` : ""}<p>${m.how}</p>${m.files ? html`<p class="proof">${files3(m.files)}</p>` : ""}</div></li>`)}</ul>`)}` : ""}`),
    Next: (coming || changes.length || decisions.length) && (() => html`
        ${subject.stage ? html`<p class="lede">It is ${subject.stage.now === "Production" ? "in production: people rely on it" : `${/^[aeiou]/i.test(subject.stage.now) ? "an" : "a"} ${lower2(subject.stage.now)}`}${subject.stage.next ? html`, moving to ${lower2(subject.stage.next)}` : ""}.${subject.stage.question ? html` It has to answer: ${subject.stage.question}` : ""}</p>` : ""}
        ${section("The next steps, in order", subject.next && html`<ol class="pairs">${subject.next.map((n) => html`<li id="${n.id}"><div><h3>${n.name}${n.state ? html` <b class="mark">${n.state}</b>` : ""}${marks(n)}</h3><p>${n.says}</p>${record(n)}</div><div>${n.waits_for ? html`<p><span class="small">It waits for</span> ${lower2(n.waits_for)}</p>` : ""}${n.goals ? chips(n.goals) : ""}</div></li>`)}</ol>`, "next")}
        ${section("Changes that are open", waiting2.length ? html`<ul class="pairs">${waiting2.map((c) => html`<li><div><h3>${c.title}</h3><p>${c.why}</p></div><p>${c.question ? html`<span class="small">It waits for an answer</span> ${c.question}` : ""}</p></li>`)}</ul>` : [], "changes")}
        ${section("What is still owed before people rely on it", owed2.length ? html`<ul class="pairs">${owed2.map((x) => html`<li><p>${x.says}</p><p><span class="small">Due</span> ${lower2(x.due)}${x.how ? html`. ${x.how}` : ""}</p></li>`)}</ul>` : [], "owed")}
        ${section("What was owed, and is settled", settled.length ? html`<ul class="pairs">${settled.map((x) => html`<li><p>${x.says}</p><p><span class="small">${capital(x.state)}</span> ${x.how ?? ""}</p></li>`)}</ul>` : [], "settled")}
        ${section("What is not safe yet", subject.risks && html`<ul class="pairs">${subject.risks.map((r) => html`<li><h3>${r.name}</h3><p>${r.says}</p></li>`)}</ul>`, "risks")}
        ${section("What is left out on purpose", subject.leaves_out && html`<ul class="dots">${subject.leaves_out.map((x) => html`<li>${x}</li>`)}</ul>`, "leaves_out")}
        ${section("What nobody has confirmed", open.length ? html`<ul class="pairs">${open.map((x) => html`<li><div>${chip(x)}</div><p>${x.unsure}</p></li>`)}</ul>` : [], "unsure")}
        ${section("Every change, and who confirmed it", changes.some((c) => !c.open) ? html`<ul class="pairs">${changes.filter((c) => !c.open).reverse().map((c) => html`<li><div><h3>${c.title}</h3><p>${c.why}</p></div><p class="small">${between(c.confirmed.map((x) => `${x.who}, ${x.when}`), "; ")}<span class="proof"><br>${files3([c.at])}</span></p></li>`)}</ul>` : [], "past")}
        ${section("What was decided", decisions.length ? html`<ul class="pairs">${decisions.map((d) => html`<li><h3>${d.title}</h3><p>${d.why}<span class="proof"><br>${files3([d.at])}</span></p></li>`)}</ul>` : [], "decisions")}`)
  }, product = (p) => card(as("products")(p), html`<p>${p.says}</p><p class="small">For ${between(p.for.map((w) => lower2(it(w)?.name ?? w)), ", ")}</p>${p.limit ? html`<p class="small">Held back by: ${lower2(p.limit)}</p>` : ""}`), lacking = (a2) => [a2, ...model.abilities.filter((b) => b.part_of === a2.id)].filter((x) => x.lacks).map((x) => html`<p class="small gap">${x.name} lacks: ${lower2(x.lacks)}</p>`), bodies = {
    goals: () => [["serves"], ""],
    people: (x) => [["ai", "jobs", "pains", "gains", "quote"], html`${x.quote ? html`<blockquote>${x.quote}</blockquote>` : ""}
      ${section("What they have to get done", x.jobs && html`<ul class="dots">${x.jobs.map((y) => html`<li>${y}</li>`)}</ul>`)}
      ${x.ai ? html`<div class="grid three gap"><div class="card"><h3>It decides by itself</h3><ul class="dots">${x.ai.alone.map((y) => html`<li>${y}</li>`)}</ul></div>${x.ai.never ? html`<div class="card"><h3>It never decides</h3><ul class="dots">${x.ai.never.map((y) => html`<li>${y}</li>`)}</ul></div>` : ""}<div class="card"><h3>Who decides the rest</h3>${chips(x.ai.asks)}</div></div>` : ""}
      ${section("What hurts, and what takes it away", x.pains && html`<ul class="pairs">${x.pains.map((y) => html`<li><p>${y.says}</p><p>${y.relief ?? "nothing yet"}</p></li>`)}</ul>`)}
      ${section("What they hope for, and what brings it", x.gains && html`<ul class="pairs">${x.gains.map((y) => html`<li><p>${y.says}</p><p>${y.by ?? "nothing yet"}</p></li>`)}</ul>`)}`],
    services: (x) => [["offers", "asks"], html`${inService(x, 2)}${section("What people ask of it", x.asks && requests(x.asks))}`, ["is delivered by"]],
    processes(x) {
      let steps2 = many(x.steps), goes = (id) => {
        let i = steps2.findIndex((s) => s.id === id);
        return id === "end" ? "that is all" : i < 0 ? id : `step ${i + 1}, ${lower2(steps2[i].name)}`;
      }, inside2 = model.processes.filter((p) => p.part_of === x.id), step = (s, i) => html`<strong>${i + 1}. ${s.name}</strong>${marks(s)}${s.who ? html`<span class="doer ${s.also ? "" : "who"}"><span class="who">${named2(it(s.who) ?? { name: s.who })}</span>${many(s.also).map((id) => html` or ${named2(it(id) ?? { name: id })}`)}</span>` : html`<span class="doer who">By itself</span>`}
        ${many(s.data).map((d) => html`<small>${capital(d.does)} <a href="#${d.thing}">${lower2(it(d.thing)?.name ?? d.thing)}</a>${d.from && d.to ? html`: from ${lower2(d.from)} to ${lower2(d.to)}` : d.to ? html`: ${lower2(d.to)}` : d.from ? html`, which is ${lower2(d.from)}` : ""}${d.sets ? html` (${between(d.sets.map(lower2), ", ")})` : ""}</small>`)}
        ${s.kind === "wait" ? html`<small>It waits here</small>` : ""}${s.rule ? html`<small><a href="#${s.rule}">${it(s.rule)?.name ?? s.rule}</a></small>` : ""}${leads(steps2, i).filter((w) => !w.on).map((w) => html`<small>${w.says ?? "Then"}: ${goes(w.to)}</small>`)}${s.note ? html`<small>${s.note}</small>` : ""}
        <small class="proof">${s.allowed ? html`permission <code>${s.allowed}</code> ` : ""}${s.page ? html`page <code>${s.page}</code> ` : ""}${many(s.tested_by).map((t) => html`<code>${t}</code> `)}</small>`;
      return [["steps", "band", "exceptions", "starts", "gives", "hands"], html`${steps2.length || !inside2.length ? section("Step by step", lanes(x, items, step)) : html`<dl class="facts">${row("It starts with", x.starts)}${row("It gives", x.gives)}</dl>`}
        ${section("It is made of", inside2.map((p) => html`<div class="fits"><div class="side">${p.starts}</div><i></i><div class="here">${arrow(p)}</div><i></i><div class="side">${p.gives}</div></div>`))}
        ${section("What goes another way", x.exceptions && html`<ul class="pairs">${x.exceptions.map((e) => html`<li><p>${e.name}</p><p>${e.says}<span class="proof">${many(e.tested_by).map((t) => html` <code>${t}</code>`)}</span></p></li>`)}</ul>`)}`, ["is made of"]];
    },
    rules: (x) => [["held", "why", "example", "not_met", "exception", "table", "group"], html`<p class="kept">${HELD2[x.held]}</p>
      <dl class="facts">${row("Why", x.why)}${row("An example", x.example)}${x.not_met ? row("If it is not met", x.not_met) : ""}${x.exception ? row("Not when", x.exception) : ""}</dl>
      ${x.table ? html`<h2>Every case</h2><p class="gap-below">${x.table.asks}</p>${ruleTable(x.table)}` : ""}`],
    data(x) {
      let [drawn, moves] = [around(x), x.states && going(x)], states2 = x.states && shown(PARTS.data.fields.states, x.states);
      return [["ties", "examples", "attributes", "states", "nested"], html`${drawn}${x.attributes && !x.examples ? html`<div class="${drawn ? "instead" : ""}"><h2>What is known about it</h2><ul class="dots">${x.attributes.map((a2) => html`<li>${titled(x, a2)}</li>`)}</ul></div>` : ""}${sentences2(x, !0)}${[...new Set(many(x.nested).map((y) => y.of))].map((attribute) => opened(x, attribute))}${section("What it goes through", states2 && (moves ? html`${moves}<div class="instead">${states2}</div><p class="proof small">In the software: ${states2}</p>` : html`<p>${states2}</p>`))}${section("What one looks like", x.examples && html`<div class="wide"><table><thead><tr>${x.attributes.map((a2) => html`<th scope="col">${titled(x, a2)}</th>`)}</tr></thead><tbody>${x.examples.map((e) => html`<tr>${e.map((c) => html`<td>${c}</td>`)}</tr>`)}</tbody></table></div>`)}`];
    },
    abilities: (x) => [[], (() => {
      let inside2 = model.abilities.filter((a2) => a2.part_of === x.id);
      return section("It is made of", grid(inside2.map((a2) => card(as("abilities")(a2), html`<p>${a2.says}</p>`))));
    })(), ["is made of"]]
  }, NAMES = { goals: "Goal", people: "Business role", products: "Product", journey: "Value stream stage" }, thing2 = (part, x) => {
    let [drawn, body2, joins = []] = bodies[part]?.(x) ?? [[], ""], view = VIEW_OF[part], wider = widerThan(items, x), top = wider[0] ?? x, path = [...part === "processes" ? /* @__PURE__ */ new Set([...many(top.offer).map((o) => it(o)?.service), ...many(top.services)]) : [], ...wider.map((y) => y.id)].filter((id) => it(id)).map((id) => [id, it(id).name]), rest = fields({ ...x, part }, PARTS[part].fields, drawn);
    return html`<section id="${x.id}" data-view="${view}" class="one-of-${part}"><p class="way"><a href="#${view}">${icon("back")} ${VIEWS[view]}</a>${path.map(([id, name]) => html` <span>›</span> <a href="#${id}">${name}</a>`)}</p>
      <div class="head title">${sign(x.ai ? "ai" : part)}<div><h1>${x.name}</h1><p class="what">${x.ai ? "An AI member of the team" : NOUNS[part]}${x.shared ? `. In ${up} too${x.shared === !0 ? "" : `, as “${x.shared}”`}` : ""}${marks(x)}</p></div></div>${x.says ? html`<p class="lede">${x.says}</p>` : ""}${x.unsure ? html`<p class="unsure-note">Nobody has confirmed: ${lower2(x.unsure)}</p>` : ""}
      ${body2}${rest.length ? html`<dl class="facts gap">${rest}</dl>` : ""}${joined({ ...x, part }, joins)}
      <dl class="facts proof gap">${row("Its name in the file", html`<code>${x.id}</code>`)}${row("Architects call it", NAMES[part] ?? PARTS[part].archimate)}</dl></section>`;
  }, known = Object.entries({ ...VIEWS, Next: coming ? VIEWS.Next : "What changed" }).filter(([k]) => views[k]), body = html`<header class="bar"><nav aria-label="Questions">${known.map(([k, name]) => html`<a href="#${k}">${name}</a>`)}</nav><div class="aside">${[...thingsOf(model)].some(({ thing: x }) => x.shared) ? html`<span class="too">In ${up} too</span>` : ""}<label class="switch"><input type="checkbox"> Show the evidence</label></div></header>
<main>${wrong.length ? html`<div class="wrong"><strong>${capital(count2(wrong.length, "thing"))} here ${wrong.length === 1 ? "is" : "are"} not right yet</strong><ul class="dots">${wrong.slice(0, 12).map((w) => html`<li><code>${w.where}</code> ${w.why}</li>`)}</ul></div>` : ""}
${known.map(([k, name]) => html`<section id="${k}">${k === "Page" ? "" : html`<div class="head title">${ABOUT[k] ? sign(ABOUT[k]) : ""}<h1>${name}</h1></div>`}${views[k]()}</section>`)}
${Object.entries(PARTS).filter(([, p]) => !p.one).flatMap(([part]) => model[part].map((x) => thing2(part, x)))}
</main>
<footer>Made from the model${stamp2 ? `, ${stamp2}` : ""}, and never drawn by hand. When something here is not true, the model changes and this page is made again. To find one thing, search the page in your browser: it looks in what is not open too.</footer>`;
  return frame({ title: subject.name, body, script: SCRIPT, style: CSS3 + LANES });
}
var NOUNS = { goals: "A goal", people: "Somebody it serves, or who does the work", products: "Something we offer", journey: "A stage on the way to the result", abilities: "Something we must be able to do", services: "What people get", processes: "How the work goes", rules: "A rule", data: "Something that has to be known", measures: "How we know", partners: "Somebody we depend on", connects: "What it works with", parts: "What does the work", domains: "An area of the business" }, SCRIPT = `(() => {
  const root = document.documentElement, bar = document.querySelector(".bar"), box = bar.querySelector("input");
  const pages = [...document.querySelectorAll("main > section")], tabs = [...bar.querySelectorAll("a")];
  const shut = "onbeforematch" in root ? "until-found" : "";
  const open = () => {
    const [id, more] = decodeURIComponent(location.hash.slice(1)).split("/");
    const at = document.getElementById(id), page = at?.closest("main > section") ?? pages[0];
    for (const p of pages) p === page ? p.removeAttribute("hidden") : p.setAttribute("hidden", shut);
    for (const t of tabs) t.hash.slice(1) === (page.dataset.view ?? page.id) ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current");
    root.classList.toggle("evidence", (box.checked = more === "evidence"));
    at && at !== page ? at.scrollIntoView() : scrollTo(0, 0);
  };
  const go = (id, proof) => (location.hash = id + (proof ? "/evidence" : ""));
  root.classList.add("live");
  addEventListener("hashchange", open);
  box.addEventListener("change", () => go(location.hash.slice(1).split("/")[0] || pages[0].id, box.checked));
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && box.checked) e.preventDefault(), go(a.getAttribute("href").slice(1), true);
  });
  for (const p of pages) p.addEventListener("beforematch", () => go(p.id, box.checked));
  open();
})();`, CSS3 = `
.bar{position:sticky;top:0;z-index:2;display:flex;gap:4px 18px;align-items:center;justify-content:space-between;background:var(--sheet);border-bottom:1px solid var(--rule);padding:0 max(18px,calc(50vw - 562px))}
.bar nav{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;min-width:0}.bar nav a{padding:13px 12px 11px;border-bottom:3px solid transparent;color:var(--ink-2);text-decoration:none;white-space:nowrap;font-weight:600;font-size:.95rem}.bar nav a:hover{color:var(--ink)}.bar nav a[aria-current]{color:var(--you);border-color:var(--you)}
.aside{display:flex;gap:6px 18px;align-items:center;flex-wrap:wrap;font-size:.88rem;color:var(--ink-2)}.aside .too{border-radius:5px;padding:1px 9px}.switch{display:flex;gap:7px;align-items:center;white-space:nowrap;cursor:pointer}.switch input{accent-color:var(--you);width:16px;height:16px;margin:0}
.live:not(.evidence) .proof{display:none}main>section{margin-bottom:0}html:not(.live) main>section+section{border-top:1px solid var(--rule);margin-top:44px;padding-top:30px}
.plain{color:inherit;text-decoration:none}a.plain:hover{text-decoration:underline;text-underline-offset:3px}.gap{margin-top:14px}h3.gap{margin-bottom:7px}.gap-below{margin-bottom:10px}
.way{margin:0 0 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.95rem}.way a{display:inline-flex;gap:6px;align-items:center}.title{gap:14px;margin-bottom:4px}.what{color:var(--ink-3);margin-top:3px}
.dots{display:grid;gap:4px;color:var(--ink-2)}.dots>li{position:relative;padding-left:16px}.dots>li::before{content:"";position:absolute;left:3px;top:.62em;width:5px;height:5px;border-radius:50%;background:var(--ink-3)}
.boxes{margin-bottom:14px}.boxes .box{margin:0}.boxes .columns>*{flex-basis:100%}.offers{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:14px}.offers>.box{flex:var(--n) 1 calc(var(--n)*230px);margin:0;min-width:0}.good-box{border-color:var(--good)}.pairs p+.chips{margin-top:7px}.asks{margin:14px 0 0;display:grid;gap:9px}.asks dt{color:var(--ink);font-weight:600;font-size:.94rem}.asks dd{margin:0;color:var(--ink-2);font-size:.94rem}
.fits{display:flex;align-items:stretch;margin-top:4px}.fits .side{flex:1 1 0;display:grid;gap:11px;align-content:center;min-width:0;background:var(--band);border-radius:12px;padding:13px 15px;max-width:460px}.fits .side small{display:block;margin-bottom:5px}.fits .side .chips+p{margin:5px 0 0}.fits .side p+.chips{margin-top:9px}.fits .gap{margin-top:0}.fits+.fits{margin-top:8px}.fits .here{flex:0 1 250px;align-self:center;min-width:150px}.fits .here :is(.cut,.arrow){height:auto}
.fits>i{flex:0 0 40px;align-self:center;height:2px;margin:0 5px;background:var(--ink-3);position:relative}.fits>i::after{content:"";position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:8px solid var(--ink-3);border-right:0}.chip.above{background:var(--you);color:var(--on-you)}
.stages{display:flex;flex-wrap:wrap;gap:6px}.stages>li{flex:1 1 max(170px,100%/var(--n) - 6px)}.stages :is(a,.arrow){height:100%}.arrow.good{background:var(--good)}.arrow.good>span{background:var(--good-bg);height:100%;align-items:flex-start}.edge{border-top:3px solid var(--c)}
.one-of-rules .title h1{font-size:clamp(1.3rem,1.1rem + 1vw,1.7rem)}main>section>.title+*{margin-top:18px}
.states{display:inline-flex;flex-wrap:wrap;gap:6px}.states>span{border:1px solid var(--knows);border-radius:99px;padding:1px 11px;background:var(--knows-bg);color:var(--ink);font-size:.92rem}.states code{margin-left:6px}
.drawing{background:var(--sheet);border:1px solid var(--rule);border-radius:12px;padding:18px;margin-top:16px;overflow-x:auto}.drawing svg{display:block;width:100%;margin:0 auto}.drawing text{font-size:13px;fill:var(--ink-2);paint-order:stroke;stroke:var(--sheet);stroke-width:4px}.drawing .name{font-size:14.5px;font-weight:700;fill:var(--ink);stroke:none}.drawing .more{fill:var(--ink-2);stroke:none}.drawing .sheet{fill:var(--sheet)}.drawing .edge{fill:none;stroke:var(--c);stroke-width:1.5}.drawing .edge.too{stroke:var(--you);stroke-width:3}.drawing .rule{stroke:var(--rule)}.drawing .heading{fill:var(--b)}.drawing a:hover .name{text-decoration:underline}.drawing .tie,.drawing marker path{fill:none;stroke:var(--ink-3);stroke-width:1.4}.drawing+p,.instead+p{margin-top:9px}.instead{display:none;margin-top:16px}
.checks{display:grid;gap:8px}.checks li{display:flex;gap:11px;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:10px 14px}.checks .icon{color:var(--new);margin-top:.2em}.checks .todo{border-color:var(--changed)}.checks .todo .icon{color:var(--changed)}
blockquote{margin:0 0 16px;padding:4px 0 4px 16px;border-left:3px solid var(--you);font-size:1.12rem;color:var(--ink)}.kept{display:inline-flex;gap:7px;align-items:center;margin:0 0 16px;padding:4px 14px 4px 10px;border-radius:99px;background:var(--new-bg);color:var(--new);font-weight:650;font-size:.94rem}.unsure-note,.wrong{background:var(--changed-bg);border:1px solid var(--changed);border-radius:10px;padding:11px 15px;margin:0 0 20px;color:var(--ink)}.piece{border-left:2px solid var(--rule);padding-left:11px}.column>*+.piece{margin-top:11px}.piece .facts{gap:3px;margin-top:3px}.piece .facts>div{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 12px}.piece .facts>div>*{font-size:.9rem}.facts.small>div{grid-template-columns:auto minmax(0,1fr)}.facts.small{gap:2px;margin-top:2px}
@media (max-width:940px){html{scroll-padding-top:126px}.bar{flex-wrap:wrap;padding:0 10px}.aside{padding:0 4px 9px}.bar nav{flex:1 0 100%}}
@media (max-width:720px){.drawing{display:none}.instead{display:block}.fits{flex-direction:column}.fits+.fits{margin-top:24px}.fits .side{flex:none;max-width:none;width:100%}.fits .here{flex:none;width:100%}.fits>i{flex:0 0 18px;width:2px;height:18px;margin:5px 0}.fits>i::after{right:-4px;top:auto;bottom:-1px;border:5px solid transparent;border-top:8px solid var(--ink-3);border-bottom:0}}
@media print{.bar{display:none}main>section,main>section[hidden]{display:block!important;content-visibility:visible!important}main>section+section{border-top:1px solid var(--rule);margin-top:26px;padding-top:18px}}
`;

// src/tell.mjs
function holdsWhat(f) {
  let of = f.to === "*" ? "any" : `\`${f.to}\``;
  return {
    text: "text",
    texts: "texts",
    yes: "yes",
    yesOr: "yes, or a name",
    files: "paths",
    rows: f.many ? "lists of values" : "values",
    pairs: "words, each with the software's",
    when: "the number of a change, or the id of a next step",
    oneOf: many(f.options).join(" · "),
    ref: `${of} id`,
    refs: `${of} ids`,
    fact: "name in the software",
    facts: "names in the software",
    thing: "group",
    things: "list"
  }[f.is] + (f.is === "oneOf" && f.many ? `, ${f.many} of them` : "");
}
var shared = (fields) => Object.keys(COMMON).filter((k) => fields[k] === COMMON[k]).map((k) => k + (COMMON[k].must ? "*" : "")).join(", ");
function fieldLines(fields, known, out = [], before = "") {
  for (let [key, f] of Object.entries(fields))
    known[key] !== f && (out.push([`${before}${key}${f.must ? "*" : ""}`, `${holdsWhat(f)}${f.fields && shared(f.fields) ? ` with ${shared(f.fields)}` : ""}`, f.says]), f.fields && fieldLines(f.fields, known, out, `${before}  `));
  return out;
}
var columns = (lines) => {
  let wide = Math.max(...lines.map(([x]) => x.length));
  return lines.map(([word, what, says]) => `  ${word.padEnd(wide)}  ${what}. ${says}`);
};
function wordsOf2(names2) {
  return names2.length ? [...names2.map((name) => {
    let { one, says, asks, proof, archimate, fields } = PARTS[name], same2 = shared(fields);
    return [`${name}: ${one ? "" : "a list. "}${says}`, `  It answers: ${asks}  What proves it: ${lower(proof)}.  Architects call it: ${lower(archimate)}.`, "", ...columns(fieldLines(fields, COMMON)), ...same2 ? [`  And ${same2}`] : [], ""];
  }).flat(), "* has to be there. One value alone needs no list. The words after “And” mean the same everywhere: `words` explains them."].join(`
`) : [...SIZES.map((s) => [`${s.name}. ${s.says}`, ...s.parts.map((k) => `  ${k.padEnd(13)} ${PARTS[k].asks}  ${PARTS[k].says}`), ""]).flat(), "What most things may say", ...columns(fieldLines(COMMON, {})), "", "* has to be there. `words <part> …` says what one thing of those parts may say."].join(`
`);
}
function about(said2, wanted) {
  let { model, items } = said2, asked3 = wanted.toLowerCase(), id = items.has(wanted) ? wanted : [...items].find(([, x2]) => x2.name.toLowerCase() === asked3 || many(x2.was).some((w) => w.toLowerCase() === asked3))?.[0];
  if (!id) {
    let part = partsOf(model)(wanted);
    return part ? `${wanted} is a file of ${part.name} (${part.id}).

${about(said2, part.id)}` : void 0;
  }
  let x = items.get(id), name = (i) => items.get(i)?.name ?? i, lines = [`${x.name} (${id}), ${a(NOUN[x.part])}${x.planned ? ", planned" : ""}`];
  x.says && lines.push(`  ${x.says}`);
  let told = {
    steps: (steps2) => steps2.map((s, i) => `${i + 1}. ${s.name} — ${s.who ? [s.who, ...many(s.also)].map(name).join(" or ") : s.by === "rule" ? "by the rule" : "by itself"}`),
    table: ({ needs, rows: rows2 }) => rows2.map((r) => `${r.when.map((w, i) => `${needs[i]}: ${w || "anything"}`).join(", ")} → ${r.then.join(", ")}`)
  };
  for (let [key, field2] of Object.entries(fieldsOf(x.part)))
    x[key] === void 0 || isRef(field2) || ["id", "name", "says", "offers", "hands", "ties", "planned"].includes(key) || lines.push(...(told[key]?.(x[key]) ?? [`${labelOf(field2)}: ${texts2(field2, x[key], items).join(["texts", "thing", "things", "rows"].includes(field2.is) ? "; " : ", ")}`]).map((line2) => `  ${line2}`));
  let links = linksOf(said2), joined = /* @__PURE__ */ new Map(), add = (verb, other) => joined.set(verb, [...joined.get(verb) ?? [], other]), beside = ({ what }) => what ? ` (${what})` : "";
  for (let l of links)
    l.from === id && add(l.there, name(l.to) + beside(l)), l.to === id && add(l.back ?? `${l.there} (from the other side)`, l.says ? `“${l.says}”` : name(l.from) + beside(l));
  for (let o of many(x.offers)) add("offers", o.name);
  x.service && add("is part of", name(x.service));
  let near2 = new Set(links.flatMap((l) => l.says ? [] : l.from === id ? [l.to] : l.to === id ? [l.from] : [])), far = new Set(links.flatMap((l) => l.says ? [] : near2.has(l.from) && !near2.has(l.to) && l.to !== id ? [l.to] : near2.has(l.to) && !near2.has(l.from) && l.from !== id ? [l.from] : []));
  return joined.size && lines.push("", ...[...joined].map(([verb, others]) => `  ${verb}: ${[...new Set(others)].join(", ")}`)), far.size && lines.push("", `  One step further: ${[...far].map(name).join(", ")}`), lines.join(`
`);
}
var sentence = (x) => x.says ?? x.why ?? "";
function changeText({ moved }, note, before, after) {
  let name = (id) => after.get(id)?.name ?? id, out = [`### ${note?.title ?? "What changes"}`, ""];
  note?.why && out.push(note.why, "");
  let more = (x) => (x.state === "changed" ? otherwise(x.was, x.is, fieldsOf(x.part), before, after, ["steps", "table", "principles", "next"]) : x.state === "new" ? enough(x, before, after) : []).map(({ label, texts: texts3 }) => `
  - ${label}: ${texts3.map((t) => t.state === "gone" ? `~~${t.says}~~` : t.says).join("; ")}`).join(""), line2 = (x) => {
    let it = x.is ?? x.was, what = x.part === "subject" ? "" : ` _(${NOUN[x.part] ?? x.part}${it.ai ? ", an AI" : ""})_`;
    return x.state === "changed" && x.was.name !== it.name ? `- ~~${x.was.name}~~ **${it.name}**${what}. ${sentence(it)}` : x.state === "changed" && sentence(x.was) !== sentence(it) ? `- **${it.name}**${what}. ~~${sentence(x.was)}~~ ${sentence(it)}` : `- **${it.name}**${what}${sentence(it) ? `. ${sentence(it)}` : ""}${x.now?.length ? ` Now in ${x.now.map((n) => `**${n}**`).join(", ")}.` : ""}`;
  };
  for (let [title, state] of [["New", "new"], ["Changed", "changed"], ["Gone", "gone"]]) {
    let list = moved.filter((x) => x.state === state);
    list.length && out.push(`**${title}**`, "", ...list.map((x) => line2(x) + more(x)), "");
  }
  let who = (s, name2) => s.who ? [s.who, ...many(s.also)].map(name2).join(" or ") : s.by === "rule" ? "By the rule" : "By itself", step = ({ was, is, state }) => {
    let [a2, b] = [was && who(was, (id) => before.get(id)?.name ?? id), is && who(is, name)];
    return state === "gone" ? `| ~~${was.name}~~ | ~~${a2}~~ |` : state !== "changed" ? `| ${is.name}${state === "new" ? " **(new)**" : ""} | ${b} |` : `| ${was.name === is.name ? is.name : `~~${was.name}~~ ${is.name}`} **(changed)** | ${a2 === b ? b : `~~${a2}~~ ${b}`} |`;
  };
  for (let x of moved.filter((m) => m.part === "processes" && m.is)) {
    let steps2 = x.was ? pairs2(x.was.steps, x.is.steps, fieldsOf("steps")) : many(x.is.steps).map((is) => ({ is, state: "same" }));
    steps2.length && out.push(`**${x.is.name}, step by step**`, "", "| Step | Who |", "| ---- | --- |", ...steps2.map(step), "");
  }
  for (let { is } of moved.filter((m) => m.part === "rules" && m.is?.table)) {
    let { asks, needs, gives, rows: rows2 } = is.table;
    out.push(`**${asks}**`, "", `| ${[...needs, ...gives].join(" | ")} |`, `| ${[...needs, ...gives].map(() => "---").join(" | ")} |`, ...rows2.map((r) => `| ${[...r.when.map((w) => w || "anything"), ...r.then].join(" | ")} |`), "");
  }
  return note?.decided.length && out.push("**Decided for you**", "", ...note.decided.map((x) => `- ${x}`), ""), note?.question ? out.push(`**One question.** ${note.question}`, "", ...note.answers.map((x, i) => `${i + 1}. ${x}`), "") : out.push("Nothing is needed from you, unless something here is not true.", ""), `${out.join(`
`).trim()}
`;
}

// src/main.mjs
var VERSION = "0.12.0", HELP = `ArChreator ${VERSION}. Run it in the project's folder.

  check            holds architecture/ to itself and to the software, and says what does not fit
  show             writes the page of the whole model: .archreator/architecture.html
  show --change    writes the page of what this branch changes, before and after: .archreator/change.html
  about <id>       everything the model says about one thing, or about a file
  unsaid           what the software has that the model never names. For information: it stops nothing
  words [part …]   the words a model is written in, with those of architecture/words.yaml
  json             the whole model as JSON, for another tool

  --facts <file>   what the project's own reader says of the software; - reads it from the pipe
  --since <base>   check: hold what changed since that branch to a confirmed note
  --change [base]  show: what changed since that branch, commit or folder; the default branch when left out
  --text           show: as text, for a conversation that shows no page
  --out <file>     show: where to write it; - prints it
  --root <folder>  the project, where it is not this folder`, COMMANDS = ["check", "show", "about", "unsaid", "words", "json"], TAKES = /* @__PURE__ */ new Set(["--facts", "--since", "--out", "--root"]);
function asked2(argv) {
  let options = {}, words2 = [];
  for (let i = 0; i < argv.length; i++) {
    let a2 = argv[i];
    a2.startsWith("--") ? TAKES.has(a2) ? options[a2.slice(2)] = argv[++i] : a2 === "--change" ? options.change = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : !0 : options[a2.slice(2)] = !0 : words2.push(a2);
  }
  return { command: words2[0], words: words2.slice(1), options };
}
function earlier(root, base) {
  if (typeof base == "string" && existsSync3(join3(resolve(base), "architecture"))) return { said: read(onDisk(resolve(base))), since: base };
  let left = leftAt(root, typeof base == "string" ? base : void 0), files3 = left && atCommit(root, left.at);
  return files3 ? { said: read(files3), since: left.name } : void 0;
}
function largerOf(root, subject) {
  if (!subject?.part_of?.at) return {};
  let at = modelAt(root, subject.part_of.at);
  return at ? at.root ? { items: read(onDisk(at.root)).items } : { items: new Map(Object.entries(at.json.items ?? {})) } : { missing: subject.part_of.at };
}
function stamp(root) {
  let last = git(root, "log", "-1", "--format=%cs, commit %h", "--", "architecture")?.trim(), more = git(root, "status", "--porcelain", "--", "architecture")?.trim();
  return last ? `as of ${last}${more ? " and what is not committed yet" : ""}` : void 0;
}
var line = ({ where, why }) => `  ${where}: ${why}`;
function main(argv, { out = (x) => process.stdout.write(x), err = (x) => process.stderr.write(x) } = {}) {
  let { command, words: words2, options } = asked2(argv);
  if (options.version || command === "version") return out(`${VERSION}
`), 0;
  if (!command || options.help || command === "help") return out(`${HELP}
`), command || options.help ? 0 : 2;
  if (!COMMANDS.includes(command)) return err(`${HELP}
`), 2;
  let root = resolve(options.root ?? "."), files3 = onDisk(root), said2 = read(files3, ownWords(files3));
  if (command === "words") {
    let unknown = words2.find((x) => !Object.hasOwn(PARTS, x));
    return unknown ? (err(`A model has no part ${unknown}${meant(unknown, Object.keys(PARTS)) || `. It may have ${Object.keys(PARTS).join(", ")}`}
`), 2) : (out(`${wordsOf2(words2)}
`), 0);
  }
  let facts2;
  if (options.facts)
    try {
      facts2 = given(JSON.parse(readFileSync3(options.facts === "-" ? 0 : options.facts, "utf8")));
    } catch (e) {
      return err(`What the reader printed cannot be used: ${e.message}
`), 2;
    }
  let code = software(root, facts2), larger2 = largerOf(root, said2.subject);
  if (larger2.missing && said2.found.push({ where: "part_of › at", why: `there is no model at ${larger2.missing}` }), command === "about") {
    let told = words2[0] && about(said2, words2.join(" "));
    return told ? (out(`${told}
`), 0) : (err(words2[0] ? `Nothing in the model is called ${words2.join(" ")}, and no part of the software names it as a file
` : `about what? An id, a name or a file
`), 1);
  }
  if (command === "unsaid") {
    let all = Object.entries(unsaid(said2, code));
    for (let [kind, names2] of all) out(`${kind} (${names2.length}): ${names2.slice(0, 60).join(", ")}${names2.length > 60 ? ", …" : ""}
`);
    return all.length || out(`The software has nothing the model does not say, as far as anybody can tell from here.
`), 0;
  }
  if (command === "json") {
    let { model, subject, items, changes, decisions, from } = said2;
    return out(`${JSON.stringify({ archreator: VERSION, from, subject, model, items: Object.fromEntries(items), links: linksOf(said2), changes, decisions, software: code.said }, null, 1)}
`), 0;
  }
  if (command === "show") {
    if (!said2.subject) return err(`${said2.found.map(line).join(`
`)}
`), 1;
    let page;
    if (options.change) {
      let before2 = earlier(root, options.change);
      if (!before2) return err(`There is nothing to compare with: name a branch, a commit or a folder after --change
`), 1;
      let what = compare(before2.said, said2, before2.since), note = said2.changes.filter((c) => !before2.said.changes.some((n) => n.number === c.number && !n.open)).at(-1);
      page = options.text ? changeText(what, note, before2.said.items, said2.items) : changePage({ before: before2.said, after: said2, what, note });
    } else
      page = options.text ? [...said2.items.keys()].map((id) => about(said2, id)).join(`

`) : wholePage(said2, { wrong: check(said2, { root, software: code, above: larger2.items }).wrong, larger: larger2.items, stamp: stamp(root) });
    if (options.text && !options.out || options.out === "-") return out(page), 0;
    let at = resolve(options.out ?? join3(root, ".archreator", options.change ? "change.html" : "architecture.html"));
    return mkdirSync(dirname2(at), { recursive: !0 }), writeFileSync(at, page), out(`${relative(process.cwd(), at) || at}
`), 0;
  }
  let before;
  if (options.since) {
    let was = earlier(root, options.since);
    if (!was) return err(`There is nothing to compare with at ${options.since}
`), 2;
    before = compare(was.said, said2, was.since);
  }
  let { wrong, open, checked } = check(said2, { root, software: code, above: larger2.items, before });
  if (wrong.length && err(`${count(wrong.length, "thing")} to put right
${wrong.map(line).join(`
`)}
`), open.length && (wrong.length ? err : out)(`${wrong.length ? `
` : ""}${count(open.length, "thing")} not settled yet. It stops nothing
${open.map(line).join(`
`)}
`), wrong.length) return 1;
  let kinds = {};
  for (let x of said2.items.values()) kinds[x.part] = (kinds[x.part] ?? 0) + 1;
  if (out(`${open.length ? `
` : ""}${count(said2.items.size, "thing")} in ${count(said2.files.length, "file")}, and every name leads somewhere.
`), code.code.length) {
    let exact = checked.exact.length ? `The software's own reader gave ${checked.exact.join(", ")}.` : "", looked = checked.looked.length ? `Only looked for by name in ${count(code.code.length, "file")}: ${checked.looked.join(", ")}.` : "";
    out(`${[exact, looked].filter(Boolean).join(" ") || "Nothing in the model takes a name from the software yet."}
`);
  }
  for (let f of said2.files) {
    let long2 = files3.find((x) => x.at === f).text.split(`
`).length;
    long2 > 600 && out(`${f} has ${long2} lines. It reads better as several files${said2.files.length === 1 ? ": why, work, data, software" : ""}
`);
  }
  return 0;
}

// src/cli.mjs
process.exitCode = main(process.argv.slice(2));
