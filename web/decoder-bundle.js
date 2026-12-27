var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/semver/internal/constants.js
var require_constants = __commonJS({
  "node_modules/semver/internal/constants.js"(exports, module) {
    "use strict";
    var SEMVER_SPEC_VERSION = "2.0.0";
    var MAX_LENGTH = 256;
    var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
    9007199254740991;
    var MAX_SAFE_COMPONENT_LENGTH = 16;
    var MAX_SAFE_BUILD_LENGTH = MAX_LENGTH - 6;
    var WHITESPACE_CHARACTERS = [
      "	",
      "\n",
      "\v",
      "\f",
      "\r",
      " ",
      "\xA0",
      "\u1680",
      "\u2000",
      "\u2001",
      "\u2002",
      "\u2003",
      "\u2004",
      "\u2005",
      "\u2006",
      "\u2007",
      "\u2008",
      "\u2009",
      "\u200A",
      "\u2028",
      "\u2029",
      "\u202F",
      "\u205F",
      "\u3000",
      "\uFEFF"
    ];
    var RELEASE_TYPES = [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ];
    module.exports = {
      MAX_LENGTH,
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_SAFE_INTEGER,
      WHITESPACE_CHARACTERS,
      RELEASE_TYPES,
      SEMVER_SPEC_VERSION,
      FLAG_INCLUDE_PRERELEASE: 1,
      FLAG_LOOSE: 2
    };
  }
});

// node_modules/semver/internal/debug.js
var require_debug = __commonJS({
  "node_modules/semver/internal/debug.js"(exports, module) {
    "use strict";
    var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
    };
    module.exports = debug;
  }
});

// node_modules/semver/internal/re.js
var require_re = __commonJS({
  "node_modules/semver/internal/re.js"(exports, module) {
    "use strict";
    var {
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_LENGTH
    } = require_constants();
    var debug = require_debug();
    exports = module.exports = {};
    var re = exports.re = [];
    var safeRe = exports.safeRe = [];
    var src = exports.src = [];
    var safeSrc = exports.safeSrc = [];
    var t = exports.t = {};
    var R = 0;
    var LETTERDASHNUMBER = "[a-zA-Z0-9-]";
    var safeRegexReplacements = [
      ["\\s", 1],
      ["\\d", MAX_LENGTH],
      [LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH]
    ];
    var makeSafeRegex = (value) => {
      for (const [token, max] of safeRegexReplacements) {
        value = value.split(`${token}*`).join(`${token}{0,${max}}`).split(`${token}+`).join(`${token}{1,${max}}`);
      }
      return value;
    };
    var createToken = (name, value, isGlobal) => {
      const safe = makeSafeRegex(value);
      const index = R++;
      debug(name, index, value);
      t[name] = index;
      src[index] = value;
      safeSrc[index] = safe;
      re[index] = new RegExp(value, isGlobal ? "g" : void 0);
      safeRe[index] = new RegExp(safe, isGlobal ? "g" : void 0);
    };
    createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
    createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
    createToken("MAINVERSION", `(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})`);
    createToken("MAINVERSIONLOOSE", `(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASEIDENTIFIER", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIER]})`);
    createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASE", `(?:-(${src[t.PRERELEASEIDENTIFIER]}(?:\\.${src[t.PRERELEASEIDENTIFIER]})*))`);
    createToken("PRERELEASELOOSE", `(?:-?(${src[t.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t.PRERELEASEIDENTIFIERLOOSE]})*))`);
    createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
    createToken("BUILD", `(?:\\+(${src[t.BUILDIDENTIFIER]}(?:\\.${src[t.BUILDIDENTIFIER]})*))`);
    createToken("FULLPLAIN", `v?${src[t.MAINVERSION]}${src[t.PRERELEASE]}?${src[t.BUILD]}?`);
    createToken("FULL", `^${src[t.FULLPLAIN]}$`);
    createToken("LOOSEPLAIN", `[v=\\s]*${src[t.MAINVERSIONLOOSE]}${src[t.PRERELEASELOOSE]}?${src[t.BUILD]}?`);
    createToken("LOOSE", `^${src[t.LOOSEPLAIN]}$`);
    createToken("GTLT", "((?:<|>)?=?)");
    createToken("XRANGEIDENTIFIERLOOSE", `${src[t.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    createToken("XRANGEIDENTIFIER", `${src[t.NUMERICIDENTIFIER]}|x|X|\\*`);
    createToken("XRANGEPLAIN", `[v=\\s]*(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:${src[t.PRERELEASE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:${src[t.PRERELEASELOOSE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAIN]}$`);
    createToken("XRANGELOOSE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COERCEPLAIN", `${"(^|[^\\d])(\\d{1,"}${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`);
    createToken("COERCE", `${src[t.COERCEPLAIN]}(?:$|[^\\d])`);
    createToken("COERCEFULL", src[t.COERCEPLAIN] + `(?:${src[t.PRERELEASE]})?(?:${src[t.BUILD]})?(?:$|[^\\d])`);
    createToken("COERCERTL", src[t.COERCE], true);
    createToken("COERCERTLFULL", src[t.COERCEFULL], true);
    createToken("LONETILDE", "(?:~>?)");
    createToken("TILDETRIM", `(\\s*)${src[t.LONETILDE]}\\s+`, true);
    exports.tildeTrimReplace = "$1~";
    createToken("TILDE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAIN]}$`);
    createToken("TILDELOOSE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("LONECARET", "(?:\\^)");
    createToken("CARETTRIM", `(\\s*)${src[t.LONECARET]}\\s+`, true);
    exports.caretTrimReplace = "$1^";
    createToken("CARET", `^${src[t.LONECARET]}${src[t.XRANGEPLAIN]}$`);
    createToken("CARETLOOSE", `^${src[t.LONECARET]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COMPARATORLOOSE", `^${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]})$|^$`);
    createToken("COMPARATOR", `^${src[t.GTLT]}\\s*(${src[t.FULLPLAIN]})$|^$`);
    createToken("COMPARATORTRIM", `(\\s*)${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]}|${src[t.XRANGEPLAIN]})`, true);
    exports.comparatorTrimReplace = "$1$2$3";
    createToken("HYPHENRANGE", `^\\s*(${src[t.XRANGEPLAIN]})\\s+-\\s+(${src[t.XRANGEPLAIN]})\\s*$`);
    createToken("HYPHENRANGELOOSE", `^\\s*(${src[t.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t.XRANGEPLAINLOOSE]})\\s*$`);
    createToken("STAR", "(<|>)?=?\\s*\\*");
    createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
  }
});

// node_modules/semver/internal/parse-options.js
var require_parse_options = __commonJS({
  "node_modules/semver/internal/parse-options.js"(exports, module) {
    "use strict";
    var looseOption = Object.freeze({ loose: true });
    var emptyOpts = Object.freeze({});
    var parseOptions = (options) => {
      if (!options) {
        return emptyOpts;
      }
      if (typeof options !== "object") {
        return looseOption;
      }
      return options;
    };
    module.exports = parseOptions;
  }
});

// node_modules/semver/internal/identifiers.js
var require_identifiers = __commonJS({
  "node_modules/semver/internal/identifiers.js"(exports, module) {
    "use strict";
    var numeric = /^[0-9]+$/;
    var compareIdentifiers = (a, b) => {
      if (typeof a === "number" && typeof b === "number") {
        return a === b ? 0 : a < b ? -1 : 1;
      }
      const anum = numeric.test(a);
      const bnum = numeric.test(b);
      if (anum && bnum) {
        a = +a;
        b = +b;
      }
      return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
    };
    var rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
    module.exports = {
      compareIdentifiers,
      rcompareIdentifiers
    };
  }
});

// node_modules/semver/classes/semver.js
var require_semver = __commonJS({
  "node_modules/semver/classes/semver.js"(exports, module) {
    "use strict";
    var debug = require_debug();
    var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
    var { safeRe: re, t } = require_re();
    var parseOptions = require_parse_options();
    var { compareIdentifiers } = require_identifiers();
    var isPrereleaseIdentifier = (prerelease, identifier) => {
      const identifiers = identifier.split(".");
      if (identifiers.length > prerelease.length) {
        return false;
      }
      for (let i = 0; i < identifiers.length; i++) {
        if (compareIdentifiers(prerelease[i], identifiers[i]) !== 0) {
          return false;
        }
      }
      return true;
    };
    var SemVer = class _SemVer {
      constructor(version, options) {
        options = parseOptions(options);
        if (version instanceof _SemVer) {
          if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) {
            return version;
          } else {
            version = version.version;
          }
        } else if (typeof version !== "string") {
          throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
        }
        if (version.length > MAX_LENGTH) {
          throw new TypeError(
            `version is longer than ${MAX_LENGTH} characters`
          );
        }
        debug("SemVer", version, options);
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        const m = version.trim().match(options.loose ? re[t.LOOSE] : re[t.FULL]);
        if (!m) {
          throw new TypeError(`Invalid Version: ${version}`);
        }
        this.raw = version;
        this.major = +m[1];
        this.minor = +m[2];
        this.patch = +m[3];
        if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
          throw new TypeError("Invalid major version");
        }
        if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
          throw new TypeError("Invalid minor version");
        }
        if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
          throw new TypeError("Invalid patch version");
        }
        if (!m[4]) {
          this.prerelease = [];
        } else {
          this.prerelease = m[4].split(".").map((id) => {
            if (/^[0-9]+$/.test(id)) {
              const num = +id;
              if (num >= 0 && num < MAX_SAFE_INTEGER) {
                return num;
              }
            }
            return id;
          });
        }
        this.build = m[5] ? m[5].split(".") : [];
        this.format();
      }
      format() {
        this.version = `${this.major}.${this.minor}.${this.patch}`;
        if (this.prerelease.length) {
          this.version += `-${this.prerelease.join(".")}`;
        }
        return this.version;
      }
      toString() {
        return this.version;
      }
      compare(other) {
        debug("SemVer.compare", this.version, this.options, other);
        if (!(other instanceof _SemVer)) {
          if (typeof other === "string" && other === this.version) {
            return 0;
          }
          other = new _SemVer(other, this.options);
        }
        if (other.version === this.version) {
          return 0;
        }
        return this.compareMain(other) || this.comparePre(other);
      }
      compareMain(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.major < other.major) {
          return -1;
        }
        if (this.major > other.major) {
          return 1;
        }
        if (this.minor < other.minor) {
          return -1;
        }
        if (this.minor > other.minor) {
          return 1;
        }
        if (this.patch < other.patch) {
          return -1;
        }
        if (this.patch > other.patch) {
          return 1;
        }
        return 0;
      }
      comparePre(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.prerelease.length && !other.prerelease.length) {
          return -1;
        } else if (!this.prerelease.length && other.prerelease.length) {
          return 1;
        } else if (!this.prerelease.length && !other.prerelease.length) {
          return 0;
        }
        let i = 0;
        do {
          const a = this.prerelease[i];
          const b = other.prerelease[i];
          debug("prerelease compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      compareBuild(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        let i = 0;
        do {
          const a = this.build[i];
          const b = other.build[i];
          debug("build compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      // preminor will bump the version up to the next minor release, and immediately
      // down to pre-release. premajor and prepatch work the same way.
      inc(release, identifier, identifierBase) {
        if (release.startsWith("pre")) {
          if (!identifier && identifierBase === false) {
            throw new Error("invalid increment argument: identifier is empty");
          }
          if (identifier) {
            const match = `-${identifier}`.match(this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE]);
            if (!match || match[1] !== identifier) {
              throw new Error(`invalid identifier: ${identifier}`);
            }
          }
        }
        switch (release) {
          case "premajor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor = 0;
            this.major++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "preminor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "prepatch":
            this.prerelease.length = 0;
            this.inc("patch", identifier, identifierBase);
            this.inc("pre", identifier, identifierBase);
            break;
          // If the input is a non-prerelease version, this acts the same as
          // prepatch.
          case "prerelease":
            if (this.prerelease.length === 0) {
              this.inc("patch", identifier, identifierBase);
            }
            this.inc("pre", identifier, identifierBase);
            break;
          case "release":
            if (this.prerelease.length === 0) {
              throw new Error(`version ${this.raw} is not a prerelease`);
            }
            this.prerelease.length = 0;
            break;
          case "major":
            if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
              this.major++;
            }
            this.minor = 0;
            this.patch = 0;
            this.prerelease = [];
            break;
          case "minor":
            if (this.patch !== 0 || this.prerelease.length === 0) {
              this.minor++;
            }
            this.patch = 0;
            this.prerelease = [];
            break;
          case "patch":
            if (this.prerelease.length === 0) {
              this.patch++;
            }
            this.prerelease = [];
            break;
          // This probably shouldn't be used publicly.
          // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
          case "pre": {
            const base = Number(identifierBase) ? 1 : 0;
            if (this.prerelease.length === 0) {
              this.prerelease = [base];
            } else {
              let i = this.prerelease.length;
              while (--i >= 0) {
                if (typeof this.prerelease[i] === "number") {
                  this.prerelease[i]++;
                  i = -2;
                }
              }
              if (i === -1) {
                if (identifier === this.prerelease.join(".") && identifierBase === false) {
                  throw new Error("invalid increment argument: identifier already exists");
                }
                this.prerelease.push(base);
              }
            }
            if (identifier) {
              let prerelease = [identifier, base];
              if (identifierBase === false) {
                prerelease = [identifier];
              }
              if (isPrereleaseIdentifier(this.prerelease, identifier)) {
                const prereleaseBase = this.prerelease[identifier.split(".").length];
                if (isNaN(prereleaseBase)) {
                  this.prerelease = prerelease;
                }
              } else {
                this.prerelease = prerelease;
              }
            }
            break;
          }
          default:
            throw new Error(`invalid increment argument: ${release}`);
        }
        this.raw = this.format();
        if (this.build.length) {
          this.raw += `+${this.build.join(".")}`;
        }
        return this;
      }
    };
    module.exports = SemVer;
  }
});

// node_modules/semver/functions/parse.js
var require_parse = __commonJS({
  "node_modules/semver/functions/parse.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var parse = (version, options, throwErrors = false) => {
      if (version instanceof SemVer) {
        return version;
      }
      try {
        return new SemVer(version, options);
      } catch (er) {
        if (!throwErrors) {
          return null;
        }
        throw er;
      }
    };
    module.exports = parse;
  }
});

// node_modules/semver/functions/valid.js
var require_valid = __commonJS({
  "node_modules/semver/functions/valid.js"(exports, module) {
    "use strict";
    var parse = require_parse();
    var valid = (version, options) => {
      const v = parse(version, options);
      return v ? v.version : null;
    };
    module.exports = valid;
  }
});

// node_modules/semver/functions/clean.js
var require_clean = __commonJS({
  "node_modules/semver/functions/clean.js"(exports, module) {
    "use strict";
    var parse = require_parse();
    var clean = (version, options) => {
      const s = parse(version.trim().replace(/^[=v]+/, ""), options);
      return s ? s.version : null;
    };
    module.exports = clean;
  }
});

// node_modules/semver/functions/inc.js
var require_inc = __commonJS({
  "node_modules/semver/functions/inc.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var inc = (version, release, options, identifier, identifierBase) => {
      if (typeof options === "string") {
        identifierBase = identifier;
        identifier = options;
        options = void 0;
      }
      try {
        return new SemVer(
          version instanceof SemVer ? version.version : version,
          options
        ).inc(release, identifier, identifierBase).version;
      } catch (er) {
        return null;
      }
    };
    module.exports = inc;
  }
});

// node_modules/semver/functions/diff.js
var require_diff = __commonJS({
  "node_modules/semver/functions/diff.js"(exports, module) {
    "use strict";
    var parse = require_parse();
    var diff = (version1, version2) => {
      const v1 = parse(version1, null, true);
      const v2 = parse(version2, null, true);
      const comparison = v1.compare(v2);
      if (comparison === 0) {
        return null;
      }
      const v1Higher = comparison > 0;
      const highVersion = v1Higher ? v1 : v2;
      const lowVersion = v1Higher ? v2 : v1;
      const highHasPre = !!highVersion.prerelease.length;
      const lowHasPre = !!lowVersion.prerelease.length;
      if (lowHasPre && !highHasPre) {
        if (!lowVersion.patch && !lowVersion.minor) {
          return "major";
        }
        if (lowVersion.compareMain(highVersion) === 0) {
          if (lowVersion.minor && !lowVersion.patch) {
            return "minor";
          }
          return "patch";
        }
      }
      const prefix = highHasPre ? "pre" : "";
      if (v1.major !== v2.major) {
        return prefix + "major";
      }
      if (v1.minor !== v2.minor) {
        return prefix + "minor";
      }
      if (v1.patch !== v2.patch) {
        return prefix + "patch";
      }
      return "prerelease";
    };
    module.exports = diff;
  }
});

// node_modules/semver/functions/major.js
var require_major = __commonJS({
  "node_modules/semver/functions/major.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var major = (a, loose) => new SemVer(a, loose).major;
    module.exports = major;
  }
});

// node_modules/semver/functions/minor.js
var require_minor = __commonJS({
  "node_modules/semver/functions/minor.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var minor = (a, loose) => new SemVer(a, loose).minor;
    module.exports = minor;
  }
});

// node_modules/semver/functions/patch.js
var require_patch = __commonJS({
  "node_modules/semver/functions/patch.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var patch = (a, loose) => new SemVer(a, loose).patch;
    module.exports = patch;
  }
});

// node_modules/semver/functions/prerelease.js
var require_prerelease = __commonJS({
  "node_modules/semver/functions/prerelease.js"(exports, module) {
    "use strict";
    var parse = require_parse();
    var prerelease = (version, options) => {
      const parsed = parse(version, options);
      return parsed && parsed.prerelease.length ? parsed.prerelease : null;
    };
    module.exports = prerelease;
  }
});

// node_modules/semver/functions/compare.js
var require_compare = __commonJS({
  "node_modules/semver/functions/compare.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
    module.exports = compare;
  }
});

// node_modules/semver/functions/rcompare.js
var require_rcompare = __commonJS({
  "node_modules/semver/functions/rcompare.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var rcompare = (a, b, loose) => compare(b, a, loose);
    module.exports = rcompare;
  }
});

// node_modules/semver/functions/compare-loose.js
var require_compare_loose = __commonJS({
  "node_modules/semver/functions/compare-loose.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var compareLoose = (a, b) => compare(a, b, true);
    module.exports = compareLoose;
  }
});

// node_modules/semver/functions/compare-build.js
var require_compare_build = __commonJS({
  "node_modules/semver/functions/compare-build.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var compareBuild = (a, b, loose) => {
      const versionA = new SemVer(a, loose);
      const versionB = new SemVer(b, loose);
      return versionA.compare(versionB) || versionA.compareBuild(versionB);
    };
    module.exports = compareBuild;
  }
});

// node_modules/semver/functions/sort.js
var require_sort = __commonJS({
  "node_modules/semver/functions/sort.js"(exports, module) {
    "use strict";
    var compareBuild = require_compare_build();
    var sort = (list, loose) => list.sort((a, b) => compareBuild(a, b, loose));
    module.exports = sort;
  }
});

// node_modules/semver/functions/rsort.js
var require_rsort = __commonJS({
  "node_modules/semver/functions/rsort.js"(exports, module) {
    "use strict";
    var compareBuild = require_compare_build();
    var rsort = (list, loose) => list.sort((a, b) => compareBuild(b, a, loose));
    module.exports = rsort;
  }
});

// node_modules/semver/functions/gt.js
var require_gt = __commonJS({
  "node_modules/semver/functions/gt.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var gt = (a, b, loose) => compare(a, b, loose) > 0;
    module.exports = gt;
  }
});

// node_modules/semver/functions/lt.js
var require_lt = __commonJS({
  "node_modules/semver/functions/lt.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var lt = (a, b, loose) => compare(a, b, loose) < 0;
    module.exports = lt;
  }
});

// node_modules/semver/functions/eq.js
var require_eq = __commonJS({
  "node_modules/semver/functions/eq.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var eq = (a, b, loose) => compare(a, b, loose) === 0;
    module.exports = eq;
  }
});

// node_modules/semver/functions/neq.js
var require_neq = __commonJS({
  "node_modules/semver/functions/neq.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var neq = (a, b, loose) => compare(a, b, loose) !== 0;
    module.exports = neq;
  }
});

// node_modules/semver/functions/gte.js
var require_gte = __commonJS({
  "node_modules/semver/functions/gte.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var gte = (a, b, loose) => compare(a, b, loose) >= 0;
    module.exports = gte;
  }
});

// node_modules/semver/functions/lte.js
var require_lte = __commonJS({
  "node_modules/semver/functions/lte.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var lte = (a, b, loose) => compare(a, b, loose) <= 0;
    module.exports = lte;
  }
});

// node_modules/semver/functions/cmp.js
var require_cmp = __commonJS({
  "node_modules/semver/functions/cmp.js"(exports, module) {
    "use strict";
    var eq = require_eq();
    var neq = require_neq();
    var gt = require_gt();
    var gte = require_gte();
    var lt = require_lt();
    var lte = require_lte();
    var cmp = (a, op, b, loose) => {
      switch (op) {
        case "===":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a === b;
        case "!==":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a !== b;
        case "":
        case "=":
        case "==":
          return eq(a, b, loose);
        case "!=":
          return neq(a, b, loose);
        case ">":
          return gt(a, b, loose);
        case ">=":
          return gte(a, b, loose);
        case "<":
          return lt(a, b, loose);
        case "<=":
          return lte(a, b, loose);
        default:
          throw new TypeError(`Invalid operator: ${op}`);
      }
    };
    module.exports = cmp;
  }
});

// node_modules/semver/functions/coerce.js
var require_coerce = __commonJS({
  "node_modules/semver/functions/coerce.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var parse = require_parse();
    var { safeRe: re, t } = require_re();
    var coerce = (version, options) => {
      if (version instanceof SemVer) {
        return version;
      }
      if (typeof version === "number") {
        version = String(version);
      }
      if (typeof version !== "string") {
        return null;
      }
      options = options || {};
      let match = null;
      if (!options.rtl) {
        match = version.match(options.includePrerelease ? re[t.COERCEFULL] : re[t.COERCE]);
      } else {
        const coerceRtlRegex = options.includePrerelease ? re[t.COERCERTLFULL] : re[t.COERCERTL];
        let next;
        while ((next = coerceRtlRegex.exec(version)) && (!match || match.index + match[0].length !== version.length)) {
          if (!match || next.index + next[0].length !== match.index + match[0].length) {
            match = next;
          }
          coerceRtlRegex.lastIndex = next.index + next[1].length + next[2].length;
        }
        coerceRtlRegex.lastIndex = -1;
      }
      if (match === null) {
        return null;
      }
      const major = match[2];
      const minor = match[3] || "0";
      const patch = match[4] || "0";
      const prerelease = options.includePrerelease && match[5] ? `-${match[5]}` : "";
      const build = options.includePrerelease && match[6] ? `+${match[6]}` : "";
      return parse(`${major}.${minor}.${patch}${prerelease}${build}`, options);
    };
    module.exports = coerce;
  }
});

// node_modules/semver/functions/truncate.js
var require_truncate = __commonJS({
  "node_modules/semver/functions/truncate.js"(exports, module) {
    "use strict";
    var parse = require_parse();
    var constants = require_constants();
    var SemVer = require_semver();
    var truncate = (version, truncation, options) => {
      if (!constants.RELEASE_TYPES.includes(truncation)) {
        return null;
      }
      const clonedVersion = cloneInputVersion(version, options);
      return clonedVersion && doTruncation(clonedVersion, truncation);
    };
    var cloneInputVersion = (version, options) => {
      const versionStringToParse = version instanceof SemVer ? version.version : version;
      return parse(versionStringToParse, options);
    };
    var doTruncation = (version, truncation) => {
      if (isPrerelease(truncation)) {
        return version.version;
      }
      version.prerelease = [];
      switch (truncation) {
        case "major":
          version.minor = 0;
          version.patch = 0;
          break;
        case "minor":
          version.patch = 0;
          break;
      }
      return version.format();
    };
    var isPrerelease = (type) => {
      return type.startsWith("pre");
    };
    module.exports = truncate;
  }
});

// node_modules/semver/internal/lrucache.js
var require_lrucache = __commonJS({
  "node_modules/semver/internal/lrucache.js"(exports, module) {
    "use strict";
    var LRUCache = class {
      constructor() {
        this.max = 1e3;
        this.map = /* @__PURE__ */ new Map();
      }
      get(key) {
        const value = this.map.get(key);
        if (value === void 0) {
          return void 0;
        } else {
          this.map.delete(key);
          this.map.set(key, value);
          return value;
        }
      }
      delete(key) {
        return this.map.delete(key);
      }
      set(key, value) {
        const deleted = this.delete(key);
        if (!deleted && value !== void 0) {
          if (this.map.size >= this.max) {
            const firstKey = this.map.keys().next().value;
            this.delete(firstKey);
          }
          this.map.set(key, value);
        }
        return this;
      }
    };
    module.exports = LRUCache;
  }
});

// node_modules/semver/internal/trim-comparator-whitespace.js
var require_trim_comparator_whitespace = __commonJS({
  "node_modules/semver/internal/trim-comparator-whitespace.js"(exports, module) {
    "use strict";
    var {
      MAX_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      WHITESPACE_CHARACTERS
    } = require_constants();
    var whitespace = new Uint8Array(65536);
    for (const char of WHITESPACE_CHARACTERS) {
      whitespace[char.charCodeAt(0)] = 1;
    }
    var isWhitespace = (char) => char !== void 0 && whitespace[char.charCodeAt(0)] === 1;
    var isVersionPrefix = (char) => char === "v" || char === "=" || isWhitespace(char);
    var isDigit = (char) => char !== void 0 && char >= "0" && char <= "9";
    var isLetter = (char) => char !== void 0 && (char >= "a" && char <= "z" || char >= "A" && char <= "Z");
    var isIdentifierCharacter = (char) => isDigit(char) || isLetter(char) || char === "-";
    var isVersionStart = (char) => isDigit(char) || char === "x" || char === "X" || char === "*";
    var findDigitsEndIndex = (range, start2, limit, digitRuns) => {
      if (!isDigit(range[start2])) {
        return start2;
      }
      if (start2 >= digitRuns.start && start2 < digitRuns.end) {
        return Math.min(start2 + limit, digitRuns.end);
      }
      if (start2 >= digitRuns.previousStart && start2 < digitRuns.previousEnd) {
        return Math.min(start2 + limit, digitRuns.previousEnd);
      }
      let end2 = start2 + 1;
      while (isDigit(range[end2])) {
        end2++;
      }
      digitRuns.previousStart = digitRuns.start;
      digitRuns.previousEnd = digitRuns.end;
      digitRuns.start = start2;
      digitRuns.end = end2;
      return Math.min(start2 + limit, end2);
    };
    var findVersionNumberEndIndex = (range, start2, loose, digitRuns) => {
      if (!loose && range[start2] === "0") {
        return start2 + 1;
      }
      return findDigitsEndIndex(range, start2, loose ? MAX_LENGTH : MAX_LENGTH + 1, digitRuns);
    };
    var findPrereleaseIdentifierEndIndex = (range, start2, loose, digitRuns) => {
      const digitsEnd = findDigitsEndIndex(range, start2, MAX_LENGTH, digitRuns);
      if (isLetter(range[digitsEnd]) || range[digitsEnd] === "-") {
        let end2 = digitsEnd + 1;
        const limit = end2 + MAX_SAFE_BUILD_LENGTH;
        while (end2 < limit && isIdentifierCharacter(range[end2])) {
          end2++;
        }
        return end2;
      }
      return findVersionNumberEndIndex(range, start2, loose, digitRuns);
    };
    var findPrereleaseEndIndex = (range, start2, loose, digitRuns) => {
      const hyphen = range[start2] === "-";
      if (!loose && !hyphen) {
        return start2;
      }
      const identifierStart = start2 + (hyphen ? 1 : 0);
      let end2 = findPrereleaseIdentifierEndIndex(range, identifierStart, loose, digitRuns);
      if (end2 === identifierStart) {
        if (!loose || !hyphen) {
          return start2;
        }
        end2 = findPrereleaseIdentifierEndIndex(range, start2, loose, digitRuns);
      }
      while (range[end2] === ".") {
        const next = findPrereleaseIdentifierEndIndex(range, end2 + 1, loose, digitRuns);
        if (next === end2 + 1) {
          break;
        }
        end2 = next;
      }
      return end2;
    };
    var findBuildIdentifierEndIndex = (range, start2) => {
      let end2 = start2;
      while (end2 - start2 < MAX_SAFE_BUILD_LENGTH && isIdentifierCharacter(range[end2])) {
        end2++;
      }
      return end2;
    };
    var findBuildEndIndex = (range, start2) => {
      if (range[start2] !== "+") {
        return start2;
      }
      let end2 = findBuildIdentifierEndIndex(range, start2 + 1);
      if (end2 === start2 + 1) {
        return start2;
      }
      while (range[end2] === ".") {
        const next = findBuildIdentifierEndIndex(range, end2 + 1);
        if (next === end2 + 1) {
          break;
        }
        end2 = next;
      }
      return end2;
    };
    var findLooseFullVersionEndIndex = (range, start2, digitRuns) => {
      let end2 = start2;
      for (let component = 0; component < 3; component++) {
        const next = findVersionNumberEndIndex(range, end2, true, digitRuns);
        if (next === end2) {
          return start2;
        }
        end2 = next;
        if (component < 2) {
          if (range[end2] !== ".") {
            return start2;
          }
          end2++;
        }
      }
      const prereleaseEnd = findPrereleaseEndIndex(range, end2, true, digitRuns);
      return findBuildEndIndex(range, prereleaseEnd);
    };
    var findPartialVersionComponentEndIndex = (range, start2, digitRuns) => {
      if (isDigit(range[start2])) {
        return findVersionNumberEndIndex(range, start2, false, digitRuns);
      }
      return isVersionStart(range[start2]) ? start2 + 1 : start2;
    };
    var findPartialVersionEndIndex = (range, start2, digitRuns) => {
      let end2 = findPartialVersionComponentEndIndex(range, start2, digitRuns);
      for (let component = 0; component < 2; component++) {
        if (range[end2] !== ".") {
          return end2;
        }
        const next = findPartialVersionComponentEndIndex(range, end2 + 1, digitRuns);
        if (next === end2 + 1) {
          return end2;
        }
        end2 = next;
      }
      const prereleaseEnd = findPrereleaseEndIndex(range, end2, false, digitRuns);
      return findBuildEndIndex(range, prereleaseEnd);
    };
    var findVersionEndIndex = (range, start2, digitRuns) => {
      const fullVersionEnd = findLooseFullVersionEndIndex(range, start2, digitRuns);
      return fullVersionEnd !== start2 ? fullVersionEnd : findPartialVersionEndIndex(range, start2, digitRuns);
    };
    var findRemovableWhitespaceIndex = (range, matchStart) => {
      let position = matchStart;
      if (isWhitespace(range[position])) {
        position++;
      }
      if (range[position] === "<" || range[position] === ">") {
        position++;
      }
      if (range[position] === "=") {
        position++;
      }
      return isWhitespace(range[position]) ? position : -1;
    };
    var trimComparatorWhitespace = (range) => {
      let result = "";
      let copyFrom = 0;
      let cursor = 0;
      const digitRuns = { start: -1, end: -1, previousStart: -1, previousEnd: -1 };
      while (cursor < range.length) {
        const matchStart = cursor;
        if (range[cursor] === "<" || range[cursor] === ">") {
          cursor++;
        } else if (!isVersionPrefix(range[cursor]) && !isVersionStart(range[cursor])) {
          cursor++;
          continue;
        }
        while (cursor < range.length && isVersionPrefix(range[cursor])) {
          cursor++;
        }
        if (!isVersionStart(range[cursor])) {
          continue;
        }
        const whitespacePosition = findRemovableWhitespaceIndex(range, matchStart);
        if (whitespacePosition !== -1) {
          result += range.slice(copyFrom, whitespacePosition);
          copyFrom = whitespacePosition + 1;
        }
        cursor = findVersionEndIndex(range, cursor, digitRuns);
      }
      return result + range.slice(copyFrom);
    };
    module.exports = trimComparatorWhitespace;
  }
});

// node_modules/semver/classes/range.js
var require_range = __commonJS({
  "node_modules/semver/classes/range.js"(exports, module) {
    "use strict";
    var SPACE_CHARACTERS = /\s+/g;
    var Range = class _Range {
      constructor(range, options) {
        options = parseOptions(options);
        if (range instanceof _Range) {
          if (range.loose === !!options.loose && range.includePrerelease === !!options.includePrerelease) {
            return range;
          } else {
            return new _Range(range.raw, options);
          }
        }
        if (range instanceof Comparator) {
          this.raw = range.value;
          this.set = [[range]];
          this.formatted = void 0;
          return this;
        }
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
        this.set = this.raw.split("||").map((r) => this.parseRange(r.trim())).filter((c) => c.length);
        if (!this.set.length) {
          throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        }
        if (this.set.length > 1) {
          const first = this.set[0];
          this.set = this.set.filter((c) => !isNullSet(c[0]));
          if (this.set.length === 0) {
            this.set = [first];
          } else if (this.set.length > 1) {
            for (const c of this.set) {
              if (c.length === 1 && isAny(c[0])) {
                this.set = [c];
                break;
              }
            }
          }
        }
        this.formatted = void 0;
      }
      get range() {
        if (this.formatted === void 0) {
          this.formatted = "";
          for (let i = 0; i < this.set.length; i++) {
            if (i > 0) {
              this.formatted += "||";
            }
            const comps = this.set[i];
            for (let k = 0; k < comps.length; k++) {
              if (k > 0) {
                this.formatted += " ";
              }
              this.formatted += comps[k].toString().trim();
            }
          }
        }
        return this.formatted;
      }
      format() {
        return this.range;
      }
      toString() {
        return this.range;
      }
      parseRange(range) {
        range = range.replace(BUILDSTRIPRE, "");
        const memoOpts = (this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE);
        const memoKey = memoOpts + ":" + range;
        const cached = cache.get(memoKey);
        if (cached) {
          return cached;
        }
        const loose = this.options.loose;
        const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
        range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
        debug("hyphen replace", range);
        range = trimComparatorWhitespace(range);
        debug("comparator trim", range);
        range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
        debug("tilde trim", range);
        range = range.replace(re[t.CARETTRIM], caretTrimReplace);
        debug("caret trim", range);
        let rangeList = range.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
        if (loose) {
          rangeList = rangeList.filter((comp) => {
            debug("loose invalid filter", comp, this.options);
            return !!comp.match(re[t.COMPARATORLOOSE]);
          });
        }
        debug("range list", rangeList);
        const rangeMap = /* @__PURE__ */ new Map();
        const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
        for (const comp of comparators) {
          if (isNullSet(comp)) {
            return [comp];
          }
          rangeMap.set(comp.value, comp);
        }
        if (rangeMap.size > 1 && rangeMap.has("")) {
          rangeMap.delete("");
        }
        const result = [...rangeMap.values()];
        cache.set(memoKey, result);
        return result;
      }
      intersects(range, options) {
        if (!(range instanceof _Range)) {
          throw new TypeError("a Range is required");
        }
        return this.set.some((thisComparators) => {
          return isSatisfiable(thisComparators, options) && range.set.some((rangeComparators) => {
            return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
              return rangeComparators.every((rangeComparator) => {
                return thisComparator.intersects(rangeComparator, options);
              });
            });
          });
        });
      }
      // if ANY of the sets match ALL of its comparators, then pass
      test(version) {
        if (!version) {
          return false;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        for (let i = 0; i < this.set.length; i++) {
          if (testSet(this.set[i], version, this.options)) {
            return true;
          }
        }
        return false;
      }
    };
    module.exports = Range;
    var LRU = require_lrucache();
    var cache = new LRU();
    var parseOptions = require_parse_options();
    var Comparator = require_comparator();
    var debug = require_debug();
    var SemVer = require_semver();
    var trimComparatorWhitespace = require_trim_comparator_whitespace();
    var {
      safeRe: re,
      src,
      t,
      tildeTrimReplace,
      caretTrimReplace
    } = require_re();
    var { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
    var BUILDSTRIPRE = new RegExp(src[t.BUILD], "g");
    var isNullSet = (c) => c.value === "<0.0.0-0";
    var isAny = (c) => c.value === "";
    var isSatisfiable = (comparators, options) => {
      let result = true;
      const remainingComparators = comparators.slice();
      let testComparator = remainingComparators.pop();
      while (result && remainingComparators.length) {
        result = remainingComparators.every((otherComparator) => {
          return testComparator.intersects(otherComparator, options);
        });
        testComparator = remainingComparators.pop();
      }
      return result;
    };
    var parseComparator = (comp, options) => {
      comp = comp.replace(re[t.BUILD], "");
      debug("comp", comp, options);
      comp = replaceCarets(comp, options);
      debug("caret", comp);
      comp = replaceTildes(comp, options);
      debug("tildes", comp);
      comp = replaceXRanges(comp, options);
      debug("xrange", comp);
      comp = replaceStars(comp, options);
      debug("stars", comp);
      return comp;
    };
    var isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
    var invalidXRangeOrder = (M, m, p) => isX(M) && !isX(m) || isX(m) && p && !isX(p);
    var replaceTildes = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceTilde(c, options)).join(" ");
    };
    var replaceTilde = (comp, options) => {
      const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("tilde", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
        } else if (pr) {
          debug("replaceTilde pr", pr);
          ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
        } else {
          ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
        }
        debug("tilde return", ret);
        return ret;
      });
    };
    var replaceCarets = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceCaret(c, options)).join(" ");
    };
    var replaceCaret = (comp, options) => {
      debug("caret", comp, options);
      const r = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("caret", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          if (M === "0") {
            ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
          } else {
            ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
          }
        } else if (pr) {
          debug("replaceCaret pr", pr);
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
          }
        } else {
          debug("no pr");
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
          }
        }
        debug("caret return", ret);
        return ret;
      });
    };
    var replaceXRanges = (comp, options) => {
      debug("replaceXRanges", comp, options);
      return comp.split(/\s+/).map((c) => replaceXRange(c, options)).join(" ");
    };
    var replaceXRange = (comp, options) => {
      comp = comp.trim();
      const r = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
      return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
        debug("xRange", comp, ret, gtlt, M, m, p, pr);
        if (invalidXRangeOrder(M, m, p)) {
          return comp;
        }
        const xM = isX(M);
        const xm = xM || isX(m);
        const xp = xm || isX(p);
        const anyX = xp;
        if (gtlt === "=" && anyX) {
          gtlt = "";
        }
        pr = options.includePrerelease ? "-0" : "";
        if (xM) {
          if (gtlt === ">" || gtlt === "<") {
            ret = "<0.0.0-0";
          } else {
            ret = "*";
          }
        } else if (gtlt && anyX) {
          if (xm) {
            m = 0;
          }
          p = 0;
          if (gtlt === ">") {
            gtlt = ">=";
            if (xm) {
              M = +M + 1;
              m = 0;
              p = 0;
            } else {
              m = +m + 1;
              p = 0;
            }
          } else if (gtlt === "<=") {
            gtlt = "<";
            if (xm) {
              M = +M + 1;
            } else {
              m = +m + 1;
            }
          }
          if (gtlt === "<") {
            pr = "-0";
          }
          ret = `${gtlt + M}.${m}.${p}${pr}`;
        } else if (xm) {
          ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
        } else if (xp) {
          ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
        }
        debug("xRange return", ret);
        return ret;
      });
    };
    var replaceStars = (comp, options) => {
      debug("replaceStars", comp, options);
      return comp.trim().replace(re[t.STAR], "");
    };
    var replaceGTE0 = (comp, options) => {
      debug("replaceGTE0", comp, options);
      return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], "");
    };
    var hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
      if (isX(fM)) {
        from = "";
      } else if (isX(fm)) {
        from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
      } else if (isX(fp)) {
        from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
      } else if (fpr) {
        from = `>=${from}`;
      } else {
        from = `>=${from}${incPr ? "-0" : ""}`;
      }
      if (isX(tM)) {
        to = "";
      } else if (isX(tm)) {
        to = `<${+tM + 1}.0.0-0`;
      } else if (isX(tp)) {
        to = `<${tM}.${+tm + 1}.0-0`;
      } else if (tpr) {
        to = `<=${tM}.${tm}.${tp}-${tpr}`;
      } else if (incPr) {
        to = `<${tM}.${tm}.${+tp + 1}-0`;
      } else {
        to = `<=${to}`;
      }
      return `${from} ${to}`.trim();
    };
    var testSet = (set, version, options) => {
      for (let i = 0; i < set.length; i++) {
        if (!set[i].test(version)) {
          return false;
        }
      }
      if (version.prerelease.length && !options.includePrerelease) {
        for (let i = 0; i < set.length; i++) {
          debug(set[i].semver);
          if (set[i].semver === Comparator.ANY) {
            continue;
          }
          if (set[i].semver.prerelease.length > 0) {
            const allowed = set[i].semver;
            if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
              return true;
            }
          }
        }
        return false;
      }
      return true;
    };
  }
});

// node_modules/semver/classes/comparator.js
var require_comparator = __commonJS({
  "node_modules/semver/classes/comparator.js"(exports, module) {
    "use strict";
    var ANY = Symbol("SemVer ANY");
    var Comparator = class _Comparator {
      static get ANY() {
        return ANY;
      }
      constructor(comp, options) {
        options = parseOptions(options);
        if (comp instanceof _Comparator) {
          if (comp.loose === !!options.loose) {
            return comp;
          } else {
            comp = comp.value;
          }
        }
        comp = comp.trim().split(/\s+/).join(" ");
        debug("comparator", comp, options);
        this.options = options;
        this.loose = !!options.loose;
        this.parse(comp);
        if (this.semver === ANY) {
          this.value = "";
        } else {
          this.value = this.operator + this.semver.version;
        }
        debug("comp", this);
      }
      parse(comp) {
        const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
        const m = comp.match(r);
        if (!m) {
          throw new TypeError(`Invalid comparator: ${comp}`);
        }
        this.operator = m[1] !== void 0 ? m[1] : "";
        if (this.operator === "=") {
          this.operator = "";
        }
        if (!m[2]) {
          this.semver = ANY;
        } else {
          this.semver = new SemVer(m[2], this.options.loose);
        }
      }
      toString() {
        return this.value;
      }
      test(version) {
        debug("Comparator.test", version, this.options.loose);
        if (this.semver === ANY || version === ANY) {
          return true;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        return cmp(version, this.operator, this.semver, this.options);
      }
      intersects(comp, options) {
        if (!(comp instanceof _Comparator)) {
          throw new TypeError("a Comparator is required");
        }
        if (this.operator === "") {
          if (this.value === "") {
            return true;
          }
          return new Range(comp.value, options).test(this.value);
        } else if (comp.operator === "") {
          if (comp.value === "") {
            return true;
          }
          return new Range(this.value, options).test(comp.semver);
        }
        options = parseOptions(options);
        if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0")) {
          return false;
        }
        if (!options.includePrerelease && (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))) {
          return false;
        }
        if (this.operator.startsWith(">") && comp.operator.startsWith(">")) {
          return true;
        }
        if (this.operator.startsWith("<") && comp.operator.startsWith("<")) {
          return true;
        }
        if (this.semver.version === comp.semver.version && this.operator.includes("=") && comp.operator.includes("=")) {
          return true;
        }
        if (cmp(this.semver, "<", comp.semver, options) && this.operator.startsWith(">") && comp.operator.startsWith("<")) {
          return true;
        }
        if (cmp(this.semver, ">", comp.semver, options) && this.operator.startsWith("<") && comp.operator.startsWith(">")) {
          return true;
        }
        return false;
      }
    };
    module.exports = Comparator;
    var parseOptions = require_parse_options();
    var { safeRe: re, t } = require_re();
    var cmp = require_cmp();
    var debug = require_debug();
    var SemVer = require_semver();
    var Range = require_range();
  }
});

// node_modules/semver/functions/satisfies.js
var require_satisfies = __commonJS({
  "node_modules/semver/functions/satisfies.js"(exports, module) {
    "use strict";
    var Range = require_range();
    var satisfies = (version, range, options) => {
      try {
        range = new Range(range, options);
      } catch (er) {
        return false;
      }
      return range.test(version);
    };
    module.exports = satisfies;
  }
});

// node_modules/semver/ranges/to-comparators.js
var require_to_comparators = __commonJS({
  "node_modules/semver/ranges/to-comparators.js"(exports, module) {
    "use strict";
    var Range = require_range();
    var toComparators = (range, options) => new Range(range, options).set.map((comp) => comp.map((c) => c.value).join(" ").trim().split(" "));
    module.exports = toComparators;
  }
});

// node_modules/semver/ranges/max-satisfying.js
var require_max_satisfying = __commonJS({
  "node_modules/semver/ranges/max-satisfying.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var Range = require_range();
    var maxSatisfying = (versions, range, options) => {
      let max = null;
      let maxSV = null;
      let rangeObj = null;
      try {
        rangeObj = new Range(range, options);
      } catch (er) {
        return null;
      }
      versions.forEach((v) => {
        if (rangeObj.test(v)) {
          if (!max || maxSV.compare(v) === -1) {
            max = v;
            maxSV = new SemVer(max, options);
          }
        }
      });
      return max;
    };
    module.exports = maxSatisfying;
  }
});

// node_modules/semver/ranges/min-satisfying.js
var require_min_satisfying = __commonJS({
  "node_modules/semver/ranges/min-satisfying.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var Range = require_range();
    var minSatisfying = (versions, range, options) => {
      let min = null;
      let minSV = null;
      let rangeObj = null;
      try {
        rangeObj = new Range(range, options);
      } catch (er) {
        return null;
      }
      versions.forEach((v) => {
        if (rangeObj.test(v)) {
          if (!min || minSV.compare(v) === 1) {
            min = v;
            minSV = new SemVer(min, options);
          }
        }
      });
      return min;
    };
    module.exports = minSatisfying;
  }
});

// node_modules/semver/ranges/min-version.js
var require_min_version = __commonJS({
  "node_modules/semver/ranges/min-version.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var Range = require_range();
    var gt = require_gt();
    var minVersion = (range, loose) => {
      range = new Range(range, loose);
      let minver = new SemVer("0.0.0");
      if (range.test(minver)) {
        return minver;
      }
      minver = new SemVer("0.0.0-0");
      if (range.test(minver)) {
        return minver;
      }
      minver = null;
      for (let i = 0; i < range.set.length; ++i) {
        const comparators = range.set[i];
        let setMin = null;
        comparators.forEach((comparator) => {
          const compver = new SemVer(comparator.semver.version);
          switch (comparator.operator) {
            case ">":
              if (compver.prerelease.length === 0) {
                compver.patch++;
              } else {
                compver.prerelease.push(0);
              }
              compver.raw = compver.format();
            /* fallthrough */
            case "":
            case ">=":
              if (!setMin || gt(compver, setMin)) {
                setMin = compver;
              }
              break;
            case "<":
            case "<=":
              break;
            /* istanbul ignore next */
            default:
              throw new Error(`Unexpected operation: ${comparator.operator}`);
          }
        });
        if (setMin && (!minver || gt(minver, setMin))) {
          minver = setMin;
        }
      }
      if (minver && range.test(minver)) {
        return minver;
      }
      return null;
    };
    module.exports = minVersion;
  }
});

// node_modules/semver/ranges/valid.js
var require_valid2 = __commonJS({
  "node_modules/semver/ranges/valid.js"(exports, module) {
    "use strict";
    var Range = require_range();
    var validRange = (range, options) => {
      try {
        return new Range(range, options).range || "*";
      } catch (er) {
        return null;
      }
    };
    module.exports = validRange;
  }
});

// node_modules/semver/ranges/outside.js
var require_outside = __commonJS({
  "node_modules/semver/ranges/outside.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var Comparator = require_comparator();
    var { ANY } = Comparator;
    var Range = require_range();
    var satisfies = require_satisfies();
    var gt = require_gt();
    var lt = require_lt();
    var lte = require_lte();
    var gte = require_gte();
    var outside = (version, range, hilo, options) => {
      version = new SemVer(version, options);
      range = new Range(range, options);
      let gtfn, ltefn, ltfn, comp, ecomp;
      switch (hilo) {
        case ">":
          gtfn = gt;
          ltefn = lte;
          ltfn = lt;
          comp = ">";
          ecomp = ">=";
          break;
        case "<":
          gtfn = lt;
          ltefn = gte;
          ltfn = gt;
          comp = "<";
          ecomp = "<=";
          break;
        default:
          throw new TypeError('Must provide a hilo val of "<" or ">"');
      }
      if (satisfies(version, range, options)) {
        return false;
      }
      for (let i = 0; i < range.set.length; ++i) {
        const comparators = range.set[i];
        let high = null;
        let low = null;
        comparators.forEach((comparator) => {
          if (comparator.semver === ANY) {
            comparator = new Comparator(">=0.0.0");
          }
          high = high || comparator;
          low = low || comparator;
          if (gtfn(comparator.semver, high.semver, options)) {
            high = comparator;
          } else if (ltfn(comparator.semver, low.semver, options)) {
            low = comparator;
          }
        });
        if (high.operator === comp || high.operator === ecomp) {
          return false;
        }
        if ((!low.operator || low.operator === comp) && ltefn(version, low.semver)) {
          return false;
        } else if (low.operator === ecomp && ltfn(version, low.semver)) {
          return false;
        }
      }
      return true;
    };
    module.exports = outside;
  }
});

// node_modules/semver/ranges/gtr.js
var require_gtr = __commonJS({
  "node_modules/semver/ranges/gtr.js"(exports, module) {
    "use strict";
    var outside = require_outside();
    var gtr = (version, range, options) => outside(version, range, ">", options);
    module.exports = gtr;
  }
});

// node_modules/semver/ranges/ltr.js
var require_ltr = __commonJS({
  "node_modules/semver/ranges/ltr.js"(exports, module) {
    "use strict";
    var outside = require_outside();
    var ltr = (version, range, options) => outside(version, range, "<", options);
    module.exports = ltr;
  }
});

// node_modules/semver/ranges/intersects.js
var require_intersects = __commonJS({
  "node_modules/semver/ranges/intersects.js"(exports, module) {
    "use strict";
    var Range = require_range();
    var intersects = (r1, r2, options) => {
      r1 = new Range(r1, options);
      r2 = new Range(r2, options);
      return r1.intersects(r2, options);
    };
    module.exports = intersects;
  }
});

// node_modules/semver/ranges/simplify.js
var require_simplify = __commonJS({
  "node_modules/semver/ranges/simplify.js"(exports, module) {
    "use strict";
    var satisfies = require_satisfies();
    var compare = require_compare();
    module.exports = (versions, range, options) => {
      const set = [];
      let first = null;
      let prev = null;
      const v = versions.sort((a, b) => compare(a, b, options));
      for (const version of v) {
        const included = satisfies(version, range, options);
        if (included) {
          prev = version;
          if (!first) {
            first = version;
          }
        } else {
          if (prev) {
            set.push([first, prev]);
          }
          prev = null;
          first = null;
        }
      }
      if (first) {
        set.push([first, null]);
      }
      const ranges = [];
      for (const [min, max] of set) {
        if (min === max) {
          ranges.push(min);
        } else if (!max && min === v[0]) {
          ranges.push("*");
        } else if (!max) {
          ranges.push(`>=${min}`);
        } else if (min === v[0]) {
          ranges.push(`<=${max}`);
        } else {
          ranges.push(`${min} - ${max}`);
        }
      }
      const simplified = ranges.join(" || ");
      const original = typeof range.raw === "string" ? range.raw : String(range);
      return simplified.length < original.length ? simplified : range;
    };
  }
});

// node_modules/semver/ranges/subset.js
var require_subset = __commonJS({
  "node_modules/semver/ranges/subset.js"(exports, module) {
    "use strict";
    var Range = require_range();
    var Comparator = require_comparator();
    var { ANY } = Comparator;
    var satisfies = require_satisfies();
    var compare = require_compare();
    var subset = (sub, dom, options = {}) => {
      if (sub === dom) {
        return true;
      }
      sub = new Range(sub, options);
      dom = new Range(dom, options);
      let sawNonNull = false;
      OUTER: for (const simpleSub of sub.set) {
        for (const simpleDom of dom.set) {
          const isSub = simpleSubset(simpleSub, simpleDom, options);
          sawNonNull = sawNonNull || isSub !== null;
          if (isSub) {
            continue OUTER;
          }
        }
        if (sawNonNull) {
          return false;
        }
      }
      return true;
    };
    var minimumVersionWithPreRelease = [new Comparator(">=0.0.0-0")];
    var minimumVersion = [new Comparator(">=0.0.0")];
    var simpleSubset = (sub, dom, options) => {
      if (sub === dom) {
        return true;
      }
      if (sub.length === 1 && sub[0].semver === ANY) {
        if (dom.length === 1 && dom[0].semver === ANY) {
          return true;
        } else if (options.includePrerelease) {
          sub = minimumVersionWithPreRelease;
        } else {
          sub = minimumVersion;
        }
      }
      if (dom.length === 1 && dom[0].semver === ANY) {
        if (options.includePrerelease) {
          return true;
        } else {
          dom = minimumVersion;
        }
      }
      const eqSet = /* @__PURE__ */ new Set();
      let gt, lt;
      for (const c of sub) {
        if (c.operator === ">" || c.operator === ">=") {
          gt = higherGT(gt, c, options);
        } else if (c.operator === "<" || c.operator === "<=") {
          lt = lowerLT(lt, c, options);
        } else {
          eqSet.add(c.semver);
        }
      }
      if (eqSet.size > 1) {
        return null;
      }
      let gtltComp;
      if (gt && lt) {
        gtltComp = compare(gt.semver, lt.semver, options);
        if (gtltComp > 0) {
          return null;
        } else if (gtltComp === 0 && (gt.operator !== ">=" || lt.operator !== "<=")) {
          return null;
        }
      }
      for (const eq of eqSet) {
        if (gt && !satisfies(eq, String(gt), options)) {
          return null;
        }
        if (lt && !satisfies(eq, String(lt), options)) {
          return null;
        }
        for (const c of dom) {
          if (!satisfies(eq, String(c), options)) {
            return false;
          }
        }
        return true;
      }
      let higher, lower;
      let hasDomLT, hasDomGT;
      let needDomLTPre = lt && !options.includePrerelease && lt.semver.prerelease.length ? lt.semver : false;
      let needDomGTPre = gt && !options.includePrerelease && gt.semver.prerelease.length ? gt.semver : false;
      if (needDomLTPre && needDomLTPre.prerelease.length === 1 && lt.operator === "<" && needDomLTPre.prerelease[0] === 0) {
        needDomLTPre = false;
      }
      for (const c of dom) {
        hasDomGT = hasDomGT || c.operator === ">" || c.operator === ">=";
        hasDomLT = hasDomLT || c.operator === "<" || c.operator === "<=";
        if (gt) {
          if (needDomGTPre) {
            if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomGTPre.major && c.semver.minor === needDomGTPre.minor && c.semver.patch === needDomGTPre.patch) {
              needDomGTPre = false;
            }
          }
          if (c.operator === ">" || c.operator === ">=") {
            higher = higherGT(gt, c, options);
            if (higher === c && higher !== gt) {
              return false;
            }
          } else if (gt.operator === ">=" && !c.test(gt.semver)) {
            return false;
          }
        }
        if (lt) {
          if (needDomLTPre) {
            if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomLTPre.major && c.semver.minor === needDomLTPre.minor && c.semver.patch === needDomLTPre.patch) {
              needDomLTPre = false;
            }
          }
          if (c.operator === "<" || c.operator === "<=") {
            lower = lowerLT(lt, c, options);
            if (lower === c && lower !== lt) {
              return false;
            }
          } else if (lt.operator === "<=" && !c.test(lt.semver)) {
            return false;
          }
        }
        if (!c.operator && (lt || gt) && gtltComp !== 0) {
          return false;
        }
      }
      if (gt && hasDomLT && !lt && gtltComp !== 0) {
        return false;
      }
      if (lt && hasDomGT && !gt && gtltComp !== 0) {
        return false;
      }
      if (needDomGTPre || needDomLTPre) {
        return false;
      }
      return true;
    };
    var higherGT = (a, b, options) => {
      if (!a) {
        return b;
      }
      const comp = compare(a.semver, b.semver, options);
      return comp > 0 ? a : comp < 0 ? b : b.operator === ">" && a.operator === ">=" ? b : a;
    };
    var lowerLT = (a, b, options) => {
      if (!a) {
        return b;
      }
      const comp = compare(a.semver, b.semver, options);
      return comp < 0 ? a : comp > 0 ? b : b.operator === "<" && a.operator === "<=" ? b : a;
    };
    module.exports = subset;
  }
});

// node_modules/semver/index.js
var require_semver2 = __commonJS({
  "node_modules/semver/index.js"(exports, module) {
    "use strict";
    var internalRe = require_re();
    var constants = require_constants();
    var SemVer = require_semver();
    var identifiers = require_identifiers();
    var parse = require_parse();
    var valid = require_valid();
    var clean = require_clean();
    var inc = require_inc();
    var diff = require_diff();
    var major = require_major();
    var minor = require_minor();
    var patch = require_patch();
    var prerelease = require_prerelease();
    var compare = require_compare();
    var rcompare = require_rcompare();
    var compareLoose = require_compare_loose();
    var compareBuild = require_compare_build();
    var sort = require_sort();
    var rsort = require_rsort();
    var gt = require_gt();
    var lt = require_lt();
    var eq = require_eq();
    var neq = require_neq();
    var gte = require_gte();
    var lte = require_lte();
    var cmp = require_cmp();
    var coerce = require_coerce();
    var truncate = require_truncate();
    var Comparator = require_comparator();
    var Range = require_range();
    var satisfies = require_satisfies();
    var toComparators = require_to_comparators();
    var maxSatisfying = require_max_satisfying();
    var minSatisfying = require_min_satisfying();
    var minVersion = require_min_version();
    var validRange = require_valid2();
    var outside = require_outside();
    var gtr = require_gtr();
    var ltr = require_ltr();
    var intersects = require_intersects();
    var simplifyRange = require_simplify();
    var subset = require_subset();
    module.exports = {
      parse,
      valid,
      clean,
      inc,
      diff,
      major,
      minor,
      patch,
      prerelease,
      compare,
      rcompare,
      compareLoose,
      compareBuild,
      sort,
      rsort,
      gt,
      lt,
      eq,
      neq,
      gte,
      lte,
      cmp,
      coerce,
      truncate,
      Comparator,
      Range,
      satisfies,
      toComparators,
      maxSatisfying,
      minSatisfying,
      minVersion,
      validRange,
      outside,
      gtr,
      ltr,
      intersects,
      simplifyRange,
      subset,
      SemVer,
      re: internalRe.re,
      src: internalRe.src,
      tokens: internalRe.t,
      SEMVER_SPEC_VERSION: constants.SEMVER_SPEC_VERSION,
      RELEASE_TYPES: constants.RELEASE_TYPES,
      compareIdentifiers: identifiers.compareIdentifiers,
      rcompareIdentifiers: identifiers.rcompareIdentifiers
    };
  }
});

// src/flightlog.js
var import_semver5 = __toESM(require_semver2(), 1);

// src/flightlog_parser.js
var import_semver4 = __toESM(require_semver2(), 1);

// src/flightlog_fields_presenter.js
var import_semver3 = __toESM(require_semver2(), 1);

// src/flightlog_fielddefs.js
var import_semver = __toESM(require_semver2(), 1);
function makeReadOnly(x) {
  if (Object.freeze) {
    return Object.freeze(x);
  }
  return x;
}
var FIRMWARE_TYPE_UNKNOWN = 0;
var FIRMWARE_TYPE_BASEFLIGHT = 1;
var FIRMWARE_TYPE_CLEANFLIGHT = 2;
var FIRMWARE_TYPE_BETAFLIGHT = 3;
var FIRMWARE_TYPE_INAV = 4;
var MAX_MOTOR_NUMBER = 8;
var DSHOT_MIN_VALUE = 48;
var DSHOT_MAX_VALUE = 2047;
var DSHOT_RANGE = DSHOT_MAX_VALUE - DSHOT_MIN_VALUE;
var FlightLogEvent = makeReadOnly({
  SYNC_BEEP: 0,
  AUTOTUNE_CYCLE_START: 10,
  AUTOTUNE_CYCLE_RESULT: 11,
  AUTOTUNE_TARGETS: 12,
  INFLIGHT_ADJUSTMENT: 13,
  LOGGING_RESUME: 14,
  DISARM: 15,
  GTUNE_CYCLE_RESULT: 20,
  FLIGHT_MODE: 30,
  TWITCH_TEST: 40,
  // Feature for latency testing
  CUSTOM: 250,
  // Virtual Event Code - Never part of Log File.
  CUSTOM_BLANK: 251,
  // Virtual Event Code - Never part of Log File. - No line shown
  LOG_END: 255
});
var AXIS = makeReadOnly({
  ROLL: 0,
  PITCH: 1,
  YAW: 2
});
var FLIGHT_LOG_FLIGHT_MODE_NAME = [];
var FLIGHT_LOG_FLIGHT_MODE_NAME_PRE_3_3 = makeReadOnly([
  "ARM",
  "ANGLE",
  "HORIZON",
  "BARO",
  "ANTIGRAVITY",
  "MAG",
  "HEADFREE",
  "HEADADJ",
  "CAMSTAB",
  "CAMTRIG",
  "GPSHOME",
  "GPSHOLD",
  "PASSTHRU",
  "BEEPER",
  "LEDMAX",
  "LEDLOW",
  "LLIGHTS",
  "CALIB",
  "GOV",
  "OSD",
  "TELEMETRY",
  "GTUNE",
  "SONAR",
  "SERVO1",
  "SERVO2",
  "SERVO3",
  "BLACKBOX",
  "FAILSAFE",
  "AIRMODE",
  "3DDISABLE",
  "FPVANGLEMIX",
  "BLACKBOXERASE",
  "CAMERA1",
  "CAMERA2",
  "CAMERA3",
  "FLIPOVERAFTERCRASH",
  "PREARM"
]);
var FLIGHT_LOG_FLIGHT_MODE_NAME_POST_3_3 = makeReadOnly([
  "ARM",
  "ANGLE",
  "HORIZON",
  "MAG",
  "BARO",
  "GPSHOME",
  "GPSHOLD",
  "HEADFREE",
  "PASSTHRU",
  "RANGEFINDER",
  "FAILSAFE",
  "GPSRESCUE",
  "ANTIGRAVITY",
  "HEADADJ",
  "CAMSTAB",
  "CAMTRIG",
  "BEEPER",
  "LEDMAX",
  "LEDLOW",
  "LLIGHTS",
  "CALIB",
  "GOV",
  "OSD",
  "TELEMETRY",
  "GTUNE",
  "SERVO1",
  "SERVO2",
  "SERVO3",
  "BLACKBOX",
  "AIRMODE",
  "3D",
  "FPVANGLEMIX",
  "BLACKBOXERASE",
  "CAMERA1",
  "CAMERA2",
  "CAMERA3",
  "FLIPOVERAFTERCRASH",
  "PREARM",
  "BEEPGPSCOUNT",
  "VTXPITMODE",
  "USER1",
  "USER2",
  "USER3",
  "USER4",
  "PIDAUDIO",
  "ACROTRAINER",
  "VTXCONTROLDISABLE",
  "LAUNCHCONTROL"
]);
var FLIGHT_LOG_FLIGHT_MODE_NAME_POST_4_5 = makeReadOnly([
  "ARM",
  "ANGLE",
  "HORIZON",
  "MAG",
  "ALTHOLD",
  "HEADFREE",
  "CHIRP",
  "PASSTHRU",
  "FAILSAFE",
  "POSHOLD",
  "GPSRESCUE",
  "ANTIGRAVITY",
  "HEADADJ",
  "CAMSTAB",
  "BEEPER",
  "LEDLOW",
  "CALIB",
  "OSD",
  "TELEMETRY",
  "SERVO1",
  "SERVO2",
  "SERVO3",
  "BLACKBOX",
  "AIRMODE",
  "3D",
  "FPVANGLEMIX",
  "BLACKBOXERASE",
  "CAMERA1",
  "CAMERA2",
  "CAMERA3",
  "FLIPOVERAFTERCRASH",
  "PREARM",
  "BEEPGPSCOUNT",
  "VTXPITMODE",
  "USER1",
  "USER2",
  "USER3",
  "USER4",
  "PIDAUDIO",
  "ACROTRAINER",
  "VTXCONTROLDISABLE",
  "LAUNCHCONTROL"
]);
var FLIGHT_LOG_FEATURES = makeReadOnly([
  "RX_PPM",
  "VBAT",
  "INFLIGHT_ACC_CAL",
  "RX_SERIAL",
  "MOTOR_STOP",
  "SERVO_TILT",
  "SOFTSERIAL",
  "GPS",
  "FAILSAFE",
  "SONAR",
  "TELEMETRY",
  "CURRENT_METER",
  "3D",
  "RX_PARALLEL_PWM",
  "RX_MSP",
  "RSSI_ADC",
  "LED_STRIP",
  "DISPLAY",
  "ONESHOT125",
  "BLACKBOX",
  "CHANNEL_FORWARDING",
  "TRANSPONDER",
  "AIRMODE",
  "SUPEREXPO_RATES"
]);
var OFF_ON = makeReadOnly(["OFF", "ON"]);
var FAST_PROTOCOL = makeReadOnly([
  "PWM",
  "ONESHOT125",
  "ONESHOT42",
  "MULTISHOT",
  "BRUSHED",
  "DSHOT150",
  "DSHOT300",
  "DSHOT600",
  "DSHOT1200",
  //deprecated
  "PROSHOT1000"
]);
var MOTOR_SYNC = makeReadOnly(["SYNCED", "UNSYNCED"]);
var SERIALRX_PROVIDER = makeReadOnly([
  "SPEK1024",
  "SPEK2048",
  "SBUS",
  "SUMD",
  "SUMH",
  "XB-B",
  "XB-B-RJ01",
  "IBUS",
  "JETIEXBUS",
  "CRSF",
  "SRXL",
  "CUSTOM",
  "FPORT",
  "SRXL2",
  "GHST"
]);
var ANTI_GRAVITY_MODE = makeReadOnly(["SMOOTH", "STEP"]);
var RC_SMOOTHING_TYPE = makeReadOnly(["INTERPOLATION", "FILTER"]);
var RC_SMOOTHING_MODE = makeReadOnly(["OFF", "ON"]);
var RC_SMOOTHING_DEBUG_AXIS = makeReadOnly([
  "ROLL",
  "PITCH",
  "YAW",
  "THROTTLE"
]);
var FILTER_TYPE = makeReadOnly(["PT1", "BIQUAD", "PT2", "PT3"]);
var DEBUG_MODE = [];
var DEBUG_MODE_COMPLETE = makeReadOnly([
  "NONE",
  "CYCLETIME",
  "BATTERY",
  "GYRO",
  // deprecated (GYRO_FILTERED)
  "ACCELEROMETER",
  "MIXER",
  // deprecated
  "AIRMODE",
  // deprecated
  "PIDLOOP",
  "NOTCH",
  // deprecated (GYRO_SCALED)
  "RC_INTERPOLATION",
  "VELOCITY",
  // deprecated
  "DTERM_FILTER",
  // deprecated
  "ANGLERATE",
  "ESC_SENSOR",
  "SCHEDULER",
  "STACK",
  "ESC_SENSOR_RPM",
  "ESC_SENSOR_TMP",
  "ALTITUDE",
  "FFT",
  "FFT_TIME",
  "FFT_FREQ",
  "RX_FRSKY_SPI",
  "GYRO_RAW",
  // deprecated
  "DUAL_GYRO",
  // deprecated
  "DUAL_GYRO_RAW",
  "DUAL_GYRO_COMBINED",
  // deprecated
  "DUAL_GYRO_DIFF",
  "MAX7456_SIGNAL",
  "MAX7456_SPICLOCK",
  "SBUS",
  "FPORT",
  "RANGEFINDER",
  "RANGEFINDER_QUALITY",
  "LIDAR_TF",
  "ADC_INTERNAL",
  "RUNAWAY_TAKEOFF",
  "SDIO",
  "CURRENT_SENSOR",
  "USB",
  "SMARTAUDIO",
  "RTH",
  "ITERM_RELAX",
  "ACRO_TRAINER",
  "RC_SMOOTHING",
  "RX_SIGNAL_LOSS",
  "RC_SMOOTHING_RATE",
  "ANTI_GRAVITY",
  "DYN_LPF",
  "RX_SPECTRUM_SPI",
  "DSHOT_RPM_TELEMETRY",
  "RPM_FILTER",
  "D_MAX",
  "AC_CORRECTION",
  "AC_ERROR",
  "DUAL_GYRO_SCALED",
  "DSHOT_RPM_ERRORS",
  "CRSF_LINK_STATISTICS_UPLINK",
  "CRSF_LINK_STATISTICS_PWR",
  "CRSF_LINK_STATISTICS_DOWN",
  "BARO",
  "GPS_RESCUE_THROTTLE_PID",
  "DYN_IDLE",
  "FF_LIMIT",
  // deprecated (FEEDFORWARD_LIMIT)
  "FF_INTERPOLATED",
  // deprecated (FEEDFORWARD)
  "BLACKBOX_OUTPUT",
  "GYRO_SAMPLE",
  "RX_TIMING",
  "D_LPF",
  "VTX_TRAMP",
  "GHST",
  "GHST_MSP",
  "SCHEDULER_DETERMINISM",
  "TIMING_ACCURACY",
  "RX_EXPRESSLRS_SPI",
  "RX_EXPRESSLRS_PHASELOCK",
  "RX_STATE_TIME",
  "GPS_RESCUE_VELOCITY",
  "GPS_RESCUE_HEADING",
  "GPS_RESCUE_TRACKING",
  "GPS_CONNECTION",
  "ATTITUDE",
  "VTX_MSP",
  "GPS_DOP",
  "FAILSAFE",
  "GYRO_CALIBRATION",
  "ANGLE_MODE",
  "ANGLE_TARGET",
  "CURRENT_ANGLE",
  "DSHOT_TELEMETRY_COUNTS",
  "RPM_LIMIT",
  "RC_STATS",
  "MAG_CALIB",
  "MAG_TASK_RATE",
  "EZLANDING"
]);
var SUPER_EXPO_YAW = makeReadOnly(["OFF", "ON", "ALWAYS"]);
var GYRO_LPF = makeReadOnly([
  "OFF",
  "188HZ",
  "98HZ",
  "42HZ",
  "20HZ",
  "10HZ",
  "5HZ",
  "EXPERIMENTAL"
]);
var GYRO_HARDWARE_LPF = makeReadOnly([
  "NORMAL",
  "EXPERIMENTAL",
  "1KHZ_SAMPLING"
]);
var GYRO_32KHZ_HARDWARE_LPF = makeReadOnly(["NORMAL", "EXPERIMENTAL"]);
var ACC_HARDWARE = [];
var ACC_HARDWARE_COMPLETE = makeReadOnly([
  "AUTO",
  "NONE",
  "ADXL345",
  "MPU6050",
  "MMA8452",
  "BMA280",
  "LSM303DLHC",
  "MPU6000",
  "MPU6500",
  "MPU9250",
  "ICM20601",
  "ICM20602",
  "ICM20608G",
  "ICM20649",
  "ICM20689",
  "ICM42605",
  "ICM42688P",
  "BMI160",
  "BMI270",
  "LSM6DSO",
  "LSM6DSV16X",
  "VIRTUAL"
]);
var BARO_HARDWARE = makeReadOnly([
  "AUTO",
  "NONE",
  "BMP085",
  "MS5611",
  "BMP280",
  "LPS",
  "QMP6988",
  "BMP388",
  "DPS310",
  "2SMPB_02B"
]);
var MAG_HARDWARE = [];
var MAG_HARDWARE_COMPLETE = makeReadOnly([
  "AUTO",
  "NONE",
  "HMC5883",
  "AK8975",
  "AK8963",
  "QMC5883",
  "LIS3MDL",
  "MAG_MPU925X_AK8963"
]);
var FLIGHT_LOG_FLIGHT_STATE_NAME = makeReadOnly([
  "GPS_FIX_HOME",
  "GPS_FIX",
  "CALIBRATE_MAG",
  "SMALL_ANGLE",
  "FIXED_WING"
]);
var FLIGHT_LOG_FAILSAFE_PHASE_NAME = makeReadOnly([
  "IDLE",
  "RX_LOSS_DETECTED",
  "LANDING",
  "LANDED"
]);
var FFT_CALC_STEPS = makeReadOnly([
  "ARM_CFFT_F32",
  "BITREVERSAL",
  "STAGE_RFFT_F32",
  "ARM_CMPLX_MAG_F32",
  "CALC_FREQUENCIES",
  "UPDATE_FILTERS",
  "HANNING"
]);
var ITERM_RELAX = makeReadOnly([
  "OFF",
  "RP",
  "RPY",
  "RP_INC",
  "RPY_INC"
]);
var ITERM_RELAX_TYPE = makeReadOnly(["GYRO", "SETPOINT"]);
var FLIGHT_LOG_DISARM_REASON = makeReadOnly([
  "ARMING_DISABLED",
  "FAILSAFE",
  "THROTTLE_TIMEOUT",
  "STICKS",
  "SWITCH",
  "CRASH_PROTECTION",
  "RUNAWAY_TAKEOFF",
  "GPS_RESCUE",
  "SERIAL_IO"
]);
var RATES_TYPE = makeReadOnly([
  "BETAFLIGHT",
  "RACEFLIGHT",
  "KISS",
  "ACTUAL",
  "QUICK"
]);
var GYRO_TO_USE = makeReadOnly(["FIRST", "SECOND", "BOTH"]);
var FF_AVERAGING = makeReadOnly([
  "OFF",
  "2_POINT",
  "3_POINT",
  "4_POINT"
]);
var SIMPLIFIED_PIDS_MODE = makeReadOnly([
  "OFF",
  "ON - RP",
  "ON - RPY"
]);
var THROTTLE_LIMIT_TYPE = makeReadOnly(["OFF", "SCALE", "CLIP"]);
function adjustFieldDefsList(firmwareType, firmwareVersion) {
  if (firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver.default.gte(firmwareVersion, "3.3.0")) {
    ACC_HARDWARE = ACC_HARDWARE_COMPLETE.slice(0);
    MAG_HARDWARE = MAG_HARDWARE_COMPLETE.slice(0);
    DEBUG_MODE = DEBUG_MODE_COMPLETE.slice(0);
    DEBUG_MODE.splice(DEBUG_MODE.indexOf("MIXER"), 1);
    DEBUG_MODE.splice(DEBUG_MODE.indexOf("AIRMODE"), 1);
    DEBUG_MODE.splice(DEBUG_MODE.indexOf("VELOCITY"), 1);
    DEBUG_MODE.splice(DEBUG_MODE.indexOf("DTERM_FILTER"), 1);
    if (import_semver.default.gte(firmwareVersion, "3.4.0")) {
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("GYRO"), 1, "GYRO_FILTERED");
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("NOTCH"), 1, "GYRO_SCALED");
    }
    if (import_semver.default.gte(firmwareVersion, "4.0.0")) {
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("GYRO_RAW"), 0, "RX_SFHSS_SPI");
    }
    if (import_semver.default.gte(firmwareVersion, "4.1.0")) {
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("DUAL_GYRO"), 1);
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("DUAL_GYRO_COMBINED"), 1);
    }
    if (import_semver.default.gte(firmwareVersion, "4.3.0")) {
      DEBUG_MODE.splice(
        DEBUG_MODE.indexOf("FF_INTERPOLATED"),
        1,
        "FEEDFORWARD"
      );
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("FF_LIMIT"), 1, "FEEDFORWARD_LIMIT");
    }
    if (import_semver.default.gte(firmwareVersion, "4.5.0")) {
      MAG_HARDWARE.splice(MAG_HARDWARE.indexOf("LIS3MDL"), 0, "LIS2MDL");
      MAG_HARDWARE.push("IST8310");
    }
    if (import_semver.default.lt(firmwareVersion, "2025.12.0")) {
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("D_MAX"), 1, "D_MIN");
    }
    if (import_semver.default.gte(firmwareVersion, "2025.12.0")) {
      ACC_HARDWARE.splice(ACC_HARDWARE.indexOf("ADXL345"), 1);
      ACC_HARDWARE.splice(ACC_HARDWARE.indexOf("MMA8452"), 1);
      ACC_HARDWARE.splice(ACC_HARDWARE.indexOf("BMA280"), 1);
      ACC_HARDWARE.splice(ACC_HARDWARE.indexOf("LSM303DLHC"), 1);
      ACC_HARDWARE.splice(
        ACC_HARDWARE.indexOf("LSM6DSV16X") + 1,
        0,
        "IIM42653"
      );
      DEBUG_MODE.splice(
        DEBUG_MODE.indexOf("GPS_RESCUE_THROTTLE_PID"),
        1,
        "AUTOPILOT_ALTITUDE"
      );
      DEBUG_MODE.splice(DEBUG_MODE.indexOf("GYRO_SCALED"), 1);
      DEBUG_MODE.splice(
        DEBUG_MODE.indexOf("RANGEFINDER_QUALITY") + 1,
        0,
        "OPTICALFLOW"
      );
      DEBUG_MODE.push(
        "TPA",
        "S_TERM",
        "SPA",
        "TASK",
        "GIMBAL",
        "WING_SETPOINT",
        "AUTOPILOT_POSITION",
        "CHIRP",
        "FLASH_TEST_PRBS",
        "MAVLINK_TELEMETRY"
      );
    }
    if (import_semver.default.gte(firmwareVersion, "2025.12.0")) {
      DEBUG_MODE.splice(
        DEBUG_MODE.indexOf("DUAL_GYRO_RAW"),
        1,
        "MULTI_GYRO_RAW"
      );
      DEBUG_MODE.splice(
        DEBUG_MODE.indexOf("DUAL_GYRO_DIFF"),
        1,
        "MULTI_GYRO_DIFF"
      );
      DEBUG_MODE.splice(
        DEBUG_MODE.indexOf("DUAL_GYRO_SCALED"),
        1,
        "MULTI_GYRO_SCALED"
      );
    }
    if (import_semver.default.gte(firmwareVersion, "2026.6.0")) {
      DEBUG_MODE.push("AUTOPILOT_PID");
    }
    ACC_HARDWARE = makeReadOnly(ACC_HARDWARE);
    MAG_HARDWARE = makeReadOnly(MAG_HARDWARE);
    DEBUG_MODE = makeReadOnly(DEBUG_MODE);
    if (import_semver.default.gte(firmwareVersion, "2025.12.0")) {
      FLIGHT_LOG_FLIGHT_MODE_NAME = FLIGHT_LOG_FLIGHT_MODE_NAME_POST_4_5.slice(0);
    } else {
      FLIGHT_LOG_FLIGHT_MODE_NAME = FLIGHT_LOG_FLIGHT_MODE_NAME_POST_3_3.slice(0);
      if (import_semver.default.lt(firmwareVersion, "3.4.0")) {
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("GPSRESCUE"),
          1
        );
      }
      if (import_semver.default.gte(firmwareVersion, "3.5.0")) {
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("RANGEFINDER"),
          1
        );
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("CAMTRIG"),
          1
        );
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("LEDMAX"),
          1
        );
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("LLIGHTS"),
          1
        );
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("GOV"),
          1
        );
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("GTUNE"),
          1
        );
      }
      if (import_semver.default.gte(firmwareVersion, "4.0.0")) {
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("BARO"),
          1
        );
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("GPSHOME"),
          1
        );
        FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
          FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("GPSHOLD"),
          1
        );
      }
    }
    if (import_semver.default.gte(firmwareVersion, "2026.6.0")) {
      FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
        FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("GPSRESCUE") + 1,
        0,
        "AUTOPILOT"
      );
    }
    FLIGHT_LOG_FLIGHT_MODE_NAME = makeReadOnly(FLIGHT_LOG_FLIGHT_MODE_NAME);
  } else {
    DEBUG_MODE = DEBUG_MODE_COMPLETE;
    FLIGHT_LOG_FLIGHT_MODE_NAME = FLIGHT_LOG_FLIGHT_MODE_NAME_PRE_3_3.slice(0);
    if (firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver.default.lte(firmwareVersion, "3.1.6")) {
      FLIGHT_LOG_FLIGHT_MODE_NAME.splice(
        FLIGHT_LOG_FLIGHT_MODE_NAME.indexOf("ANTIGRAVITY"),
        1
      );
    }
    FLIGHT_LOG_FLIGHT_MODE_NAME = makeReadOnly(FLIGHT_LOG_FLIGHT_MODE_NAME);
  }
}

// src/tools.js
var import_semver2 = __toESM(require_semver2(), 1);
function hexToFloat(string) {
  const arr = new Uint32Array(1);
  arr[0] = parseInt(string, 16);
  const floatArr = new Float32Array(arr.buffer);
  return floatArr[0];
}
function uint32ToFloat(value) {
  const arr = new Uint32Array(1);
  arr[0] = value;
  const floatArr = new Float32Array(arr.buffer);
  return floatArr[0];
}
function asciiArrayToString(arr) {
  return String.fromCodePoint(...arr);
}
function asciiStringToByteArray(s) {
  const bytes = [];
  for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
  return bytes;
}
function signExtend24Bit(u) {
  return u & 8388608 ? u | 4278190080 : u;
}
function signExtend16Bit(word) {
  return word & 32768 ? word | 4294901760 : word;
}
function signExtend14Bit(word) {
  return word & 8192 ? word | 4294950912 : word;
}
function signExtend8Bit(byte) {
  return byte & 128 ? byte | 4294967040 : byte;
}
function signExtend7Bit(byte) {
  return byte & 64 ? byte | 4294967168 : byte;
}
function signExtend6Bit(byte) {
  return byte & 32 ? byte | 4294967232 : byte;
}
function signExtend5Bit(byte) {
  return byte & 16 ? byte | 4294967264 : byte;
}
function signExtend4Bit(nibble) {
  return nibble & 8 ? nibble | 4294967280 : nibble;
}
function signExtend2Bit(byte) {
  return byte & 2 ? byte | 4294967292 : byte;
}
function stringHasComma(string) {
  return string.match(/.*,.*/) != null;
}
function parseCommaSeparatedString(string, length) {
  const parts = string.split(",");
  let result;
  let value;
  length = length || parts.length;
  if (length < 2) {
    value = parts.indexOf(".") ? parseFloat(parts) : parseInt(parts, 10);
    return isNaN(value) ? string : value;
  } else {
    result = new Array(length);
    for (let i = 0; i < length; i++) {
      if (i < parts.length) {
        value = parts[i].indexOf(".") ? parseFloat(parts[i]) : parseInt(parts[i], 10);
        result[i] = isNaN(value) ? parts[i] : value;
      } else {
        result[i] = null;
      }
    }
    return result;
  }
}
function binarySearchOrPrevious(list, item) {
  let min = 0, max = list.length, mid, result = 0;
  while (min < max) {
    mid = Math.floor((min + max) / 2);
    if (list[mid] === item) return mid;
    else if (list[mid] < item) {
      result = mid;
      min = mid + 1;
    } else max = mid;
  }
  return result;
}
function binarySearchOrNext(list, item) {
  let min = 0, max = list.length, mid, result = list.length - 1;
  while (min < max) {
    mid = Math.floor((min + max) / 2);
    if (list[mid] === item) return mid;
    else if (list[mid] > item) {
      max = mid;
      result = mid;
    } else min = mid + 1;
  }
  return result;
}
function leftPad(string, pad, minLength) {
  string = `${string}`;
  while (string.length < minLength) string = pad + string;
  return string;
}
function formatTime(msec, displayMsec) {
  let ms = Math.round(Math.abs(msec));
  let secs = Math.floor(ms / 1e3);
  ms %= 1e3;
  let mins = Math.floor(secs / 60);
  secs %= 60;
  const hours = Math.floor(mins / 60);
  mins %= 60;
  return `${(msec < 0 ? "-" : "") + (hours ? `${leftPad(hours, "0", 2)}:` : "") + leftPad(mins, "0", 2)}:${leftPad(secs, "0", 2)}${displayMsec ? `.${leftPad(ms, "0", 3)}` : ""}`;
}
function constrain(value, min, max) {
  return Math.max(min, Math.min(value, max));
}
function validate(value, defaultValue) {
  return value != null ? value : defaultValue;
}
function firmwareGreaterOrEqual(sysConfig, bf_version, cf_version) {
  if (cf_version === void 0) {
    return sysConfig.firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver2.default.gte(sysConfig.firmwareVersion, bf_version);
  } else {
    return sysConfig.firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver2.default.gte(sysConfig.firmwareVersion, bf_version) || sysConfig.firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver2.default.gte(sysConfig.firmwareVersion, cf_version);
  }
}

// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function makeMap(str) {
  const map2 = /* @__PURE__ */ Object.create(null);
  for (const key of str.split(",")) map2[key] = 1;
  return (val) => val in map2;
}
var EMPTY_OBJ = true ? Object.freeze({}) : {};
var EMPTY_ARR = true ? Object.freeze([]) : [];
var NOOP = () => {
};
var extend = Object.assign;
var remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1) {
    arr.splice(i, 1);
  }
};
var hasOwnProperty = Object.prototype.hasOwnProperty;
var hasOwn = (val, key) => hasOwnProperty.call(val, key);
var isArray = Array.isArray;
var isMap = (val) => toTypeString(val) === "[object Map]";
var isSet = (val) => toTypeString(val) === "[object Set]";
var isFunction = (val) => typeof val === "function";
var isString = (val) => typeof val === "string";
var isSymbol = (val) => typeof val === "symbol";
var isObject = (val) => val !== null && typeof val === "object";
var isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
var objectToString = Object.prototype.toString;
var toTypeString = (value) => objectToString.call(value);
var toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
var isPlainObject = (val) => toTypeString(val) === "[object Object]";
var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
var STRING_CACHE_MAX_SIZE = 1e4;
var cacheStringFunction = (fn) => {
  let cache = /* @__PURE__ */ Object.create(null);
  let size = 0;
  return ((str) => {
    const hit = cache[str];
    if (hit !== void 0) return hit;
    if (++size > STRING_CACHE_MAX_SIZE) {
      cache = /* @__PURE__ */ Object.create(null);
      size = 1;
    }
    return cache[str] = fn(str);
  });
};
var capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
var toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
  const s = str ? `on${capitalize(str)}` : ``;
  return s;
});
var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
var def = (obj, key, value, writable = false) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    writable,
    value
  });
};
var _globalThis;
var getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
var specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
var isBooleanAttr = /* @__PURE__ */ makeMap(
  specialBooleanAttrs + `,async,autofocus,autoplay,controls,default,defer,disabled,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected,webkitdirectory`
);

// node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
function warn(msg, ...args) {
  console.warn(`[Vue warn] ${msg}`, ...args);
}
var activeEffectScope;
var EffectScope = class {
  // TODO isolatedDeclarations "__v_skip"
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this._on = 0;
    this.effects = [];
    this.cleanups = [];
    this._isPaused = false;
    this._warnOnRun = true;
    this.__v_skip = true;
    if (!detached && activeEffectScope) {
      if (activeEffectScope.active) {
        this.parent = activeEffectScope;
        this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
          this
        ) - 1;
      } else {
        this._active = false;
        this._warnOnRun = false;
      }
    }
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let i, l;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].pause();
        }
      }
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].pause();
      }
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active) {
      if (this._isPaused) {
        this._isPaused = false;
        let i, l;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i = 0, l = scopes.length; i < l; i++) {
            scopes[i].resume();
          }
        }
        const effects = this.effects.slice();
        for (i = 0, l = effects.length; i < l; i++) {
          effects[i].resume();
        }
      }
    }
  }
  run(fn) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    } else if (this._warnOnRun) {
      warn(`cannot run an inactive effect scope.`);
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    if (++this._on === 1) {
      this.prevScope = activeEffectScope;
      activeEffectScope = this;
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (activeEffectScope === this) {
        activeEffectScope = this.prevScope;
      } else {
        let current = activeEffectScope;
        while (current) {
          if (current.prevScope === this) {
            current.prevScope = this.prevScope;
            break;
          }
          current = current.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(fromParent) {
    if (this._active) {
      this._active = false;
      let i, l;
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].stop();
      }
      this.effects.length = 0;
      for (i = 0, l = this.cleanups.length; i < l; i++) {
        this.cleanups[i]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].stop(true);
        }
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
    }
  }
};
function effectScope(detached) {
  return new EffectScope(detached);
}
function getCurrentScope() {
  return activeEffectScope;
}
function onScopeDispose(fn, failSilently = false) {
  if (activeEffectScope) {
    if (activeEffectScope.active) {
      activeEffectScope.cleanups.push(fn);
    } else {
      fn();
    }
  } else if (!failSilently) {
    warn(
      `onScopeDispose() is called when there is no active effect scope to be associated with.`
    );
  }
}
var activeSub;
var pausedQueueEffects = /* @__PURE__ */ new WeakSet();
var ReactiveEffect = class {
  constructor(fn) {
    this.fn = fn;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 1 | 4;
    this.next = void 0;
    this.cleanup = void 0;
    this.scheduler = void 0;
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.effects.push(this);
      } else {
        this.flags &= -2;
      }
    }
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    if (this.flags & 64) {
      this.flags &= -65;
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this);
        this.trigger();
      }
    }
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags & 2 && !(this.flags & 32)) {
      return;
    }
    if (!(this.flags & 8)) {
      batch(this);
    }
  }
  run() {
    if (!(this.flags & 1)) {
      return this.fn();
    }
    this.flags |= 2;
    cleanupEffect(this);
    prepareDeps(this);
    const prevEffect = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = this;
    shouldTrack = true;
    try {
      return this.fn();
    } finally {
      if (activeSub !== this) {
        warn(
          "Active effect was not restored correctly - this is likely a Vue internal bug."
        );
      }
      cleanupDeps(this);
      activeSub = prevEffect;
      shouldTrack = prevShouldTrack;
      this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link);
      }
      this.deps = this.depsTail = void 0;
      cleanupEffect(this);
      this.onStop && this.onStop();
      this.flags &= -2;
    }
  }
  trigger() {
    if (this.flags & 64) {
      pausedQueueEffects.add(this);
    } else if (this.scheduler) {
      this.scheduler();
    } else {
      this.runIfDirty();
    }
  }
  /**
   * @internal
   */
  runIfDirty() {
    if (isDirty(this)) {
      this.run();
    }
  }
  get dirty() {
    return isDirty(this);
  }
};
var batchDepth = 0;
var batchedSub;
var batchedComputed;
function batch(sub, isComputed2 = false) {
  sub.flags |= 8;
  if (isComputed2) {
    sub.next = batchedComputed;
    batchedComputed = sub;
    return;
  }
  sub.next = batchedSub;
  batchedSub = sub;
}
function startBatch() {
  batchDepth++;
}
function endBatch() {
  if (--batchDepth > 0) {
    return;
  }
  if (batchedComputed) {
    let e = batchedComputed;
    batchedComputed = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      e = next;
    }
  }
  let error;
  while (batchedSub) {
    let e = batchedSub;
    batchedSub = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      if (e.flags & 1) {
        try {
          ;
          e.trigger();
        } catch (err) {
          if (!error) error = err;
        }
      }
      e = next;
    }
  }
  if (error) throw error;
}
function prepareDeps(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    link.version = -1;
    link.prevActiveLink = link.dep.activeLink;
    link.dep.activeLink = link;
  }
}
function cleanupDeps(sub) {
  let head;
  let tail = sub.depsTail;
  let link = tail;
  while (link) {
    const prev = link.prevDep;
    if (link.version === -1) {
      if (link === tail) tail = prev;
      removeSub(link);
      removeDep(link);
    } else {
      head = link;
    }
    link.dep.activeLink = link.prevActiveLink;
    link.prevActiveLink = void 0;
    link = prev;
  }
  sub.deps = head;
  sub.depsTail = tail;
}
function isDirty(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
      return true;
    }
  }
  if (sub._dirty) {
    return true;
  }
  return false;
}
function refreshComputed(computed3) {
  if (computed3.flags & 4 && !(computed3.flags & 16)) {
    return;
  }
  computed3.flags &= -17;
  if (computed3.globalVersion === globalVersion) {
    return;
  }
  computed3.globalVersion = globalVersion;
  if (!computed3.isSSR && computed3.flags & 128 && (!computed3.deps && !computed3._dirty || !isDirty(computed3))) {
    return;
  }
  computed3.flags |= 2;
  const dep = computed3.dep;
  const prevSub = activeSub;
  const prevShouldTrack = shouldTrack;
  activeSub = computed3;
  shouldTrack = true;
  try {
    prepareDeps(computed3);
    const value = computed3.fn(computed3._value);
    if (dep.version === 0 || hasChanged(value, computed3._value)) {
      computed3.flags |= 128;
      computed3._value = value;
      dep.version++;
    }
  } catch (err) {
    dep.version++;
    throw err;
  } finally {
    activeSub = prevSub;
    shouldTrack = prevShouldTrack;
    cleanupDeps(computed3);
    computed3.flags &= -3;
  }
}
function removeSub(link, soft = false) {
  const { dep, prevSub, nextSub } = link;
  if (prevSub) {
    prevSub.nextSub = nextSub;
    link.prevSub = void 0;
  }
  if (nextSub) {
    nextSub.prevSub = prevSub;
    link.nextSub = void 0;
  }
  if (dep.subsHead === link) {
    dep.subsHead = nextSub;
  }
  if (dep.subs === link) {
    dep.subs = prevSub;
    if (!prevSub && dep.computed) {
      dep.computed.flags &= -5;
      for (let l = dep.computed.deps; l; l = l.nextDep) {
        removeSub(l, true);
      }
    }
  }
  if (!soft && !--dep.sc && dep.map) {
    dep.map.delete(dep.key);
  }
}
function removeDep(link) {
  const { prevDep, nextDep } = link;
  if (prevDep) {
    prevDep.nextDep = nextDep;
    link.prevDep = void 0;
  }
  if (nextDep) {
    nextDep.prevDep = prevDep;
    link.nextDep = void 0;
  }
}
var shouldTrack = true;
var trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e) {
  const { cleanup } = e;
  e.cleanup = void 0;
  if (cleanup) {
    const prevSub = activeSub;
    activeSub = void 0;
    try {
      cleanup();
    } finally {
      activeSub = prevSub;
    }
  }
}
var globalVersion = 0;
var Link = class {
  constructor(sub, dep) {
    this.sub = sub;
    this.dep = dep;
    this.version = dep.version;
    this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
};
var Dep = class {
  // TODO isolatedDeclarations "__v_skip"
  constructor(computed3) {
    this.computed = computed3;
    this.version = 0;
    this.activeLink = void 0;
    this.subs = void 0;
    this.map = void 0;
    this.key = void 0;
    this.sc = 0;
    this.__v_skip = true;
    if (true) {
      this.subsHead = void 0;
    }
  }
  track(debugInfo) {
    if (!activeSub || !shouldTrack || activeSub === this.computed) {
      return;
    }
    let link = this.activeLink;
    if (link === void 0 || link.sub !== activeSub) {
      link = this.activeLink = new Link(activeSub, this);
      if (!activeSub.deps) {
        activeSub.deps = activeSub.depsTail = link;
      } else {
        link.prevDep = activeSub.depsTail;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
      }
      addSub(link);
    } else if (link.version === -1) {
      link.version = this.version;
      if (link.nextDep) {
        const next = link.nextDep;
        next.prevDep = link.prevDep;
        if (link.prevDep) {
          link.prevDep.nextDep = next;
        }
        link.prevDep = activeSub.depsTail;
        link.nextDep = void 0;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
        if (activeSub.deps === link) {
          activeSub.deps = next;
        }
      }
    }
    if (activeSub.onTrack) {
      activeSub.onTrack(
        extend(
          {
            effect: activeSub
          },
          debugInfo
        )
      );
    }
    return link;
  }
  trigger(debugInfo) {
    this.version++;
    globalVersion++;
    this.notify(debugInfo);
  }
  notify(debugInfo) {
    startBatch();
    try {
      if (true) {
        for (let head = this.subsHead; head; head = head.nextSub) {
          if (head.sub.onTrigger && !(head.sub.flags & 8)) {
            head.sub.onTrigger(
              extend(
                {
                  effect: head.sub
                },
                debugInfo
              )
            );
          }
        }
      }
      for (let link = this.subs; link; link = link.prevSub) {
        if (link.sub.notify()) {
          ;
          link.sub.dep.notify();
        }
      }
    } finally {
      endBatch();
    }
  }
};
function addSub(link) {
  link.dep.sc++;
  if (link.sub.flags & 4) {
    const computed3 = link.dep.computed;
    if (computed3 && !link.dep.subs) {
      computed3.flags |= 4 | 16;
      for (let l = computed3.deps; l; l = l.nextDep) {
        addSub(l);
      }
    }
    const currentTail = link.dep.subs;
    if (currentTail !== link) {
      link.prevSub = currentTail;
      if (currentTail) currentTail.nextSub = link;
    }
    if (link.dep.subsHead === void 0) {
      link.dep.subsHead = link;
    }
    link.dep.subs = link;
  }
}
var targetMap = /* @__PURE__ */ new WeakMap();
var ITERATE_KEY = /* @__PURE__ */ Symbol(
  true ? "Object iterate" : ""
);
var MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  true ? "Map keys iterate" : ""
);
var ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  true ? "Array iterate" : ""
);
function track(target, type, key) {
  if (shouldTrack && activeSub) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = new Dep());
      dep.map = depsMap;
      dep.key = key;
    }
    if (true) {
      dep.track({
        target,
        type,
        key
      });
    } else {
      dep.track();
    }
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    globalVersion++;
    return;
  }
  const run = (dep) => {
    if (dep) {
      if (true) {
        dep.trigger({
          target,
          type,
          key,
          newValue,
          oldValue,
          oldTarget
        });
      } else {
        dep.trigger();
      }
    }
  };
  startBatch();
  if (type === "clear") {
    depsMap.forEach(run);
  } else {
    const targetIsArray = isArray(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key2) => {
        if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
          run(dep);
        }
      });
    } else {
      if (key !== void 0 || depsMap.has(void 0)) {
        run(depsMap.get(key));
      }
      if (isArrayIndex) {
        run(depsMap.get(ARRAY_ITERATE_KEY));
      }
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          } else if (isArrayIndex) {
            run(depsMap.get("length"));
          }
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          }
          break;
        case "set":
          if (isMap(target)) {
            run(depsMap.get(ITERATE_KEY));
          }
          break;
      }
    }
  }
  endBatch();
}
function getDepFromReactive(object, key) {
  const depMap = targetMap.get(object);
  return depMap && depMap.get(key);
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array) return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  if (/* @__PURE__ */ isShallow(array)) return raw;
  if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
  return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
var toReadonlyReactive = (item) => toReadonly(toReactive(item));
function getWrapper(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return /* @__PURE__ */ isReactive(target) ? toReadonlyReactive : toReadonly;
  }
  return toReactive;
}
var arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, getWrapper(this));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(
      ...args.map((x) => isArray(x) ? reactiveReadArray(x) : x)
    );
  },
  entries() {
    const wrap = getWrapper(this);
    return iterator(this, "entries", (value) => {
      value[1] = wrap(value[1]);
      return value;
    });
  },
  every(fn, thisArg) {
    return apply(this, "every", fn, thisArg, void 0, arguments);
  },
  filter(fn, thisArg) {
    return apply(
      this,
      "filter",
      fn,
      thisArg,
      (v) => v.map(getWrapper(this)),
      arguments
    );
  },
  find(fn, thisArg) {
    return apply(
      this,
      "find",
      fn,
      thisArg,
      // only the found item is wrapped, so read the flags only then
      (item) => getWrapper(this)(item),
      arguments
    );
  },
  findIndex(fn, thisArg) {
    return apply(this, "findIndex", fn, thisArg, void 0, arguments);
  },
  findLast(fn, thisArg) {
    return apply(
      this,
      "findLast",
      fn,
      thisArg,
      // only the found item is wrapped, so read the flags only then
      (item) => getWrapper(this)(item),
      arguments
    );
  },
  findLastIndex(fn, thisArg) {
    return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(fn, thisArg) {
    return apply(this, "forEach", fn, thisArg, void 0, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn, thisArg) {
    return apply(this, "map", fn, thisArg, void 0, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn, ...args) {
    return reduce(this, "reduce", fn, args);
  },
  reduceRight(fn, ...args) {
    return reduce(this, "reduceRight", fn, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(fn, thisArg) {
    return apply(this, "some", fn, thisArg, void 0, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", getWrapper(this));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const methodFn = arr[method];
  const iter = methodFn.call(arr);
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    if (iter[Symbol.toStringTag] === "Array Iterator") {
      const wrapped = Object.create(Object.getPrototypeOf(iter));
      wrapped.next = () => wrapResult(iter.next(), wrapValue);
      if (methodFn !== arrayProto[method]) {
        Object.defineProperties(wrapped, {
          return: {
            get() {
              const fn = iter.return;
              return typeof fn === "function" ? fn.bind(iter) : fn;
            }
          },
          throw: {
            get() {
              const fn = iter.throw;
              return typeof fn === "function" ? fn.bind(iter) : fn;
            }
          }
        });
      }
      return wrapped;
    }
    iter._next = iter.next;
    iter.next = () => wrapResult(iter._next(), wrapValue);
  }
  return iter;
}
function wrapResult(result, wrapValue) {
  if (!result.done) {
    result.value = wrapValue(result.value);
  }
  return result;
}
var arrayProto = Array.prototype;
function apply(self2, method, fn, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result2 = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result2) : result2;
  }
  let wrappedFn = fn;
  if (arr !== self2) {
    if (needsWrap) {
      const wrap = getWrapper(self2);
      wrappedFn = function(item, index) {
        return fn.call(this, wrap(item), index, self2);
      };
    } else if (fn.length > 2) {
      wrappedFn = function(item, index) {
        return fn.call(this, item, index, self2);
      };
    }
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      const wrap = getWrapper(self2);
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = wrap(acc);
        }
        return fn.call(this, acc, wrap(item), index, self2);
      };
    } else if (fn.length > 3) {
      wrappedFn = function(acc, item, index) {
        return fn.call(this, acc, item, index, self2);
      };
    }
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? getWrapper(self2)(result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  pauseTracking();
  startBatch();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  endBatch();
  resetTracking();
  return res;
}
var isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
var builtInSymbols = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
function hasOwnProperty2(key) {
  if (!isSymbol(key)) key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
var BaseReactiveHandler = class {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip") return target["__v_skip"];
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray(target);
    if (!isReadonly2) {
      let fn;
      if (targetIsArray && (fn = arrayInstrumentations[key])) {
        return fn;
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty2;
      }
    }
    const res = Reflect.get(
      target,
      key,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res;
    }
    if (/* @__PURE__ */ isRef(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res)) {
      return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    }
    return res;
  }
};
var MutableReactiveHandler = class extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
        if (isOldValueReadonly) {
          if (true) {
            warn(
              `Set operation on key "${String(key)}" failed: target is readonly.`,
              target[key]
            );
          }
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(
      target,
      key,
      value,
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (target === /* @__PURE__ */ toRaw(receiver) && result) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value, oldValue);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    const oldValue = target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0, oldValue);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
};
var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    if (true) {
      warn(
        `Set operation on key "${String(key)}" failed: target is readonly.`,
        target
      );
    }
    return true;
  }
  deleteProperty(target, key) {
    if (true) {
      warn(
        `Delete operation on key "${String(key)}" failed: target is readonly.`,
        target
      );
    }
    return true;
  }
};
var mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
var readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
var shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
var toShallow = (value) => value;
var getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return extend(
      // inheriting all iterator properties
      Object.create(innerIterator),
      {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        }
      }
    );
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    if (true) {
      const key = args[0] ? `on key "${args[0]}" ` : ``;
      warn(
        `${capitalize(type)} operation ${key}failed: target is readonly.`,
        /* @__PURE__ */ toRaw(this)
      );
    }
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations(readonly2, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "get", key);
        }
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      if (has.call(rawTarget, key)) {
        return wrap(target.get(key));
      } else if (has.call(rawTarget, rawKey)) {
        return wrap(target.get(rawKey));
      } else if (target !== rawTarget) {
        target.get(key);
      }
    },
    get size() {
      const target = this["__v_raw"];
      !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "has", key);
        }
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(
    instrumentations,
    readonly2 ? {
      add: createReadonlyMethod("add"),
      set: createReadonlyMethod("set"),
      delete: createReadonlyMethod("delete"),
      clear: createReadonlyMethod("clear")
    } : {
      add(value) {
        const target = /* @__PURE__ */ toRaw(this);
        const proto = getProto(target);
        const rawValue = /* @__PURE__ */ toRaw(value);
        const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
        const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
        if (!hadKey) {
          target.add(valueToAdd);
          trigger(target, "add", valueToAdd, valueToAdd);
        }
        return this;
      },
      set(key, value) {
        if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          value = /* @__PURE__ */ toRaw(value);
        }
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        } else if (true) {
          checkIdentityKeys(target, has, key);
        }
        const oldValue = get.call(target, key);
        target.set(key, value);
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value, oldValue);
        }
        return this;
      },
      delete(key) {
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        } else if (true) {
          checkIdentityKeys(target, has, key);
        }
        const oldValue = get ? get.call(target, key) : void 0;
        const result = target.delete(key);
        if (hadKey) {
          trigger(target, "delete", key, void 0, oldValue);
        }
        return result;
      },
      clear() {
        const target = /* @__PURE__ */ toRaw(this);
        const hadItems = target.size !== 0;
        const oldTarget = true ? isMap(target) ? new Map(target) : new Set(target) : void 0;
        const result = target.clear();
        if (hadItems) {
          trigger(
            target,
            "clear",
            void 0,
            void 0,
            oldTarget
          );
        }
        return result;
      }
    }
  );
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly2, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = createInstrumentations(isReadonly2, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return shallow;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
var mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
var readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
var shallowReadonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, true)
};
function checkIdentityKeys(target, has, key) {
  const rawKey = /* @__PURE__ */ toRaw(key);
  if (rawKey !== key && has.call(target, rawKey)) {
    const type = toRawType(target);
    warn(
      `Reactive ${type} contains both the raw and reactive versions of the same object${type === `Map` ? ` as keys` : ``}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
    );
  }
}
var reactiveMap = /* @__PURE__ */ new WeakMap();
var shallowReactiveMap = /* @__PURE__ */ new WeakMap();
var readonlyMap = /* @__PURE__ */ new WeakMap();
var shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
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
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReadonly(target) {
  return createReactiveObject(
    target,
    true,
    shallowReadonlyHandlers,
    shallowReadonlyCollectionHandlers,
    shallowReadonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    if (true) {
      warn(
        `value cannot be made ${isReadonly2 ? "readonly" : "reactive"}: ${String(
          target
        )}`
      );
    }
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  if (target["__v_skip"] || !Object.isExtensible(target)) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = targetTypeMap(toRawType(target));
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value)) {
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
  if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) {
    def(value, "__v_skip", true);
  }
  return value;
}
var toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
var toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r) {
  return r ? r["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function ref(value) {
  return createRef(value, false);
}
function createRef(rawValue, shallow) {
  if (/* @__PURE__ */ isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
var RefImpl = class {
  constructor(value, isShallow2) {
    this.dep = new Dep();
    this["__v_isRef"] = true;
    this["__v_isShallow"] = false;
    this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
    this._value = isShallow2 ? value : toReactive(value);
    this["__v_isShallow"] = isShallow2;
  }
  get value() {
    if (true) {
      this.dep.track({
        target: this,
        type: "get",
        key: "value"
      });
    } else {
      this.dep.track();
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue;
      this._value = useDirectValue ? newValue : toReactive(newValue);
      if (true) {
        this.dep.trigger({
          target: this,
          type: "set",
          key: "value",
          newValue,
          oldValue
        });
      } else {
        this.dep.trigger();
      }
    }
  }
};
function unref(ref2) {
  return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
}
var shallowUnwrapHandlers = {
  get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
// @__NO_SIDE_EFFECTS__
function toRefs(object) {
  if (!/* @__PURE__ */ isProxy(object)) {
    warn(`toRefs() expects a reactive object but received a plain one.`);
  }
  const ret = isArray(object) ? new Array(object.length) : {};
  for (const key in object) {
    ret[key] = propertyToRef(object, key);
  }
  return ret;
}
var ObjectRefImpl = class {
  constructor(_object, key, _defaultValue) {
    this._object = _object;
    this._defaultValue = _defaultValue;
    this["__v_isRef"] = true;
    this._value = void 0;
    this._key = isSymbol(key) ? key : String(key);
    this._raw = /* @__PURE__ */ toRaw(_object);
    let shallow = true;
    let obj = _object;
    if (!isArray(_object) || isSymbol(this._key) || !isIntegerKey(this._key)) {
      do {
        shallow = !/* @__PURE__ */ isProxy(obj) || /* @__PURE__ */ isShallow(obj);
      } while (shallow && (obj = obj["__v_raw"]));
    }
    this._shallow = shallow;
  }
  get value() {
    let val = this._object[this._key];
    if (this._shallow) {
      val = unref(val);
    }
    return this._value = val === void 0 ? this._defaultValue : val;
  }
  set value(newVal) {
    if (this._shallow && /* @__PURE__ */ isRef(this._raw[this._key])) {
      const nestedRef = this._object[this._key];
      if (/* @__PURE__ */ isRef(nestedRef)) {
        nestedRef.value = newVal;
        return;
      }
    }
    this._object[this._key] = newVal;
  }
  get dep() {
    return getDepFromReactive(this._raw, this._key);
  }
};
var GetterRefImpl = class {
  constructor(_getter) {
    this._getter = _getter;
    this["__v_isRef"] = true;
    this["__v_isReadonly"] = true;
    this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
};
// @__NO_SIDE_EFFECTS__
function toRef(source, key, defaultValue) {
  if (/* @__PURE__ */ isRef(source)) {
    return source;
  } else if (isFunction(source)) {
    return new GetterRefImpl(source);
  } else if (isObject(source) && arguments.length > 1) {
    return propertyToRef(source, key, defaultValue);
  } else {
    return /* @__PURE__ */ ref(source);
  }
}
function propertyToRef(source, key, defaultValue) {
  return new ObjectRefImpl(source, key, defaultValue);
}
var ComputedRefImpl = class {
  constructor(fn, setter, isSSR) {
    this.fn = fn;
    this.setter = setter;
    this._value = void 0;
    this.dep = new Dep(this);
    this.__v_isRef = true;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 16;
    this.globalVersion = globalVersion - 1;
    this.next = void 0;
    this.effect = this;
    this["__v_isReadonly"] = !setter;
    this.isSSR = isSSR;
  }
  /**
   * @internal
   */
  notify() {
    this.flags |= 16;
    if (!(this.flags & 8) && // avoid infinite self recursion
    activeSub !== this) {
      batch(this, true);
      return true;
    } else if (true) ;
  }
  get value() {
    const link = true ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track();
    refreshComputed(this);
    if (link) {
      link.version = this.dep.version;
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter) {
      this.setter(newValue);
    } else if (true) {
      warn("Write operation failed: computed value is readonly");
    }
  }
};
// @__NO_SIDE_EFFECTS__
function computed(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions)) {
    getter = getterOrOptions;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, isSSR);
  if (debugOptions && !isSSR) {
    cRef.onTrack = debugOptions.onTrack;
    cRef.onTrigger = debugOptions.onTrigger;
  }
  return cRef;
}
var INITIAL_WATCHER_VALUE = {};
var cleanupMap = /* @__PURE__ */ new WeakMap();
var activeWatcher = void 0;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    let cleanups = cleanupMap.get(owner);
    if (!cleanups) cleanupMap.set(owner, cleanups = []);
    cleanups.push(cleanupFn);
  } else if (!failSilently) {
    warn(
      `onWatcherCleanup() was called when there was no active watcher to associate with.`
    );
  }
}
function watch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, once, scheduler, augmentJob, call, onStop } = options;
  const warnInvalidSource = (s) => {
    (options.onWarn || warn)(
      `Invalid watch source: `,
      s,
      `A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.`
    );
  };
  const reactiveGetter = (source2) => {
    if (deep) return source2;
    if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
      return traverse(source2, 1);
    return traverse(source2);
  };
  let effect2;
  let getter;
  let cleanup;
  let boundCleanup;
  let forceTrigger = false;
  let isMultiSource = false;
  if (/* @__PURE__ */ isRef(source)) {
    getter = () => source.value;
    forceTrigger = /* @__PURE__ */ isShallow(source);
  } else if (/* @__PURE__ */ isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
    getter = () => source.map((s) => {
      if (/* @__PURE__ */ isRef(s)) {
        return s.value;
      } else if (/* @__PURE__ */ isReactive(s)) {
        return reactiveGetter(s);
      } else if (isFunction(s)) {
        return call ? call(s, 2) : s();
      } else {
        warnInvalidSource(s);
      }
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = call ? () => call(source, 2) : source;
    } else {
      getter = () => {
        if (cleanup) {
          pauseTracking();
          try {
            cleanup();
          } finally {
            resetTracking();
          }
        }
        const currentEffect = activeWatcher;
        activeWatcher = effect2;
        try {
          return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
        } finally {
          activeWatcher = currentEffect;
        }
      };
    }
  } else {
    getter = NOOP;
    warnInvalidSource(source);
  }
  if (cb && deep) {
    const baseGetter = getter;
    const depth = deep === true ? Infinity : deep;
    getter = () => traverse(baseGetter(), isMultiSource ? depth + 1 : depth);
  }
  const scope = getCurrentScope();
  const watchHandle = () => {
    effect2.stop();
    if (scope && scope.active) {
      remove(scope.effects, effect2);
    }
  };
  let onceCallbackInvoked = false;
  if (once && cb) {
    const _cb = cb;
    cb = (...args) => {
      onceCallbackInvoked = true;
      try {
        return _cb(...args);
      } finally {
        watchHandle();
      }
    };
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = (immediateFirstRun) => {
    if (onceCallbackInvoked || !(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
        const currentWatcher = activeWatcher;
        pauseTracking();
        try {
          if (cleanup) {
            cleanup();
          }
          activeWatcher = effect2;
          const args = [
            newValue,
            // pass undefined as the old value when it's changed for the first time
            oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
            boundCleanup
          ];
          oldValue = newValue;
          call ? call(cb, 3, args) : (
            // @ts-expect-error
            cb(...args)
          );
        } finally {
          activeWatcher = currentWatcher;
          resetTracking();
        }
      }
    } else {
      effect2.run();
    }
  };
  if (augmentJob) {
    augmentJob(job);
  }
  effect2 = new ReactiveEffect(getter);
  effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
  boundCleanup = (fn) => onWatcherCleanup(fn, false, effect2);
  cleanup = effect2.onStop = () => {
    const cleanups = cleanupMap.get(effect2);
    if (cleanups) {
      if (call) {
        call(cleanups, 4);
      } else {
        for (const cleanup2 of cleanups) cleanup2();
      }
      cleanupMap.delete(effect2);
    }
  };
  if (onStop) {
    effect2.onStop = () => {
      cleanup();
      onStop();
    };
  }
  if (true) {
    effect2.onTrack = options.onTrack;
    effect2.onTrigger = options.onTrigger;
  }
  if (cb) {
    if (immediate) {
      job(true);
    } else {
      oldValue = effect2.run();
    }
  } else if (scheduler) {
    scheduler(job.bind(null, true), true);
  } else {
    effect2.run();
  }
  watchHandle.pause = effect2.pause.bind(effect2);
  watchHandle.resume = effect2.resume.bind(effect2);
  watchHandle.stop = watchHandle;
  return watchHandle;
}
function traverse(value, depth = Infinity, seen) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen = seen || /* @__PURE__ */ new Map();
  if ((seen.get(value) || 0) >= depth) {
    return value;
  }
  seen.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen);
  } else if (isArray(value)) {
    if (/* @__PURE__ */ isReactive(value) && !/* @__PURE__ */ isReadonly(value) && !/* @__PURE__ */ isShallow(value)) {
      const raw = /* @__PURE__ */ toRaw(value);
      track(raw, "iterate", ARRAY_ITERATE_KEY);
      for (let i = 0; i < raw.length; i++) {
        const item = raw[i];
        traverse(/* @__PURE__ */ isRef(item) ? item : toReactive(item), depth, seen);
      }
    } else {
      for (let i = 0; i < value.length; i++) {
        traverse(value[i], depth, seen);
      }
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v) => {
      traverse(v, depth, seen);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen);
    }
    const raw = /* @__PURE__ */ toRaw(value);
    for (const key of Object.getOwnPropertySymbols(raw)) {
      if (Object.prototype.propertyIsEnumerable.call(raw, key)) {
        traverse(value[key], depth, seen);
      }
    }
  }
  return value;
}

// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var stack = [];
function pushWarningContext(vnode) {
  stack.push(vnode);
}
function popWarningContext() {
  stack.pop();
}
var isWarning = false;
function warn$1(msg, ...args) {
  if (isWarning) return;
  isWarning = true;
  pauseTracking();
  const instance = stack.length ? stack[stack.length - 1].component : null;
  const appWarnHandler = instance && instance.appContext.config.warnHandler;
  const trace = getComponentTrace();
  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        msg + args.map((a) => {
          var _a, _b;
          return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null ? _b : JSON.stringify(a);
        }).join(""),
        instance && instance.proxy,
        trace.map(
          ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
        ).join("\n"),
        trace
      ]
    );
  } else {
    const warnArgs = [`[Vue warn]: ${msg}`, ...args];
    if (trace.length && // avoid spamming console during tests
    true) {
      warnArgs.push(`
`, ...formatTrace(trace));
    }
    console.warn(...warnArgs);
  }
  resetTracking();
  isWarning = false;
}
function getComponentTrace() {
  let currentVNode = stack[stack.length - 1];
  if (!currentVNode) {
    return [];
  }
  const normalizedStack = [];
  while (currentVNode) {
    const last = normalizedStack[0];
    if (last && last.vnode === currentVNode) {
      last.recurseCount++;
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0
      });
    }
    const parentInstance = currentVNode.component && currentVNode.component.parent;
    currentVNode = parentInstance && parentInstance.vnode;
  }
  return normalizedStack;
}
function formatTrace(trace) {
  const logs = [];
  trace.forEach((entry, i) => {
    logs.push(...i === 0 ? [] : [`
`], ...formatTraceEntry(entry));
  });
  return logs;
}
function formatTraceEntry({ vnode, recurseCount }) {
  const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
  const isRoot = vnode.component ? vnode.component.parent == null : false;
  const open2 = ` at <${formatComponentName(
    vnode.component,
    vnode.type,
    isRoot
  )}`;
  const close = `>` + postfix;
  return vnode.props ? [open2, ...formatProps(vnode.props), close] : [open2 + close];
}
function formatProps(props) {
  const res = [];
  const keys = Object.keys(props);
  keys.slice(0, 3).forEach((key) => {
    res.push(...formatProp(key, props[key]));
  });
  if (keys.length > 3) {
    res.push(` ...`);
  }
  return res;
}
function formatProp(key, value, raw) {
  if (isString(value)) {
    value = JSON.stringify(value);
    return raw ? value : [`${key}=${value}`];
  } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
    return raw ? value : [`${key}=${value}`];
  } else if (isRef(value)) {
    value = formatProp(key, toRaw(value.value), true);
    return raw ? value : [`${key}=Ref<`, value, `>`];
  } else if (isFunction(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
  } else {
    value = toRaw(value);
    return raw ? value : [`${key}=`, value];
  }
}
var ErrorTypeStrings$1 = {
  ["sp"]: "serverPrefetch hook",
  ["bc"]: "beforeCreate hook",
  ["c"]: "created hook",
  ["bm"]: "beforeMount hook",
  ["m"]: "mounted hook",
  ["bu"]: "beforeUpdate hook",
  ["u"]: "updated",
  ["bum"]: "beforeUnmount hook",
  ["um"]: "unmounted hook",
  ["a"]: "activated hook",
  ["da"]: "deactivated hook",
  ["ec"]: "errorCaptured hook",
  ["rtc"]: "renderTracked hook",
  ["rtg"]: "renderTriggered hook",
  [0]: "setup function",
  [1]: "render function",
  [2]: "watcher getter",
  [3]: "watcher callback",
  [4]: "watcher cleanup function",
  [5]: "native event handler",
  [6]: "component event handler",
  [7]: "vnode hook",
  [8]: "directive hook",
  [9]: "transition hook",
  [10]: "app errorHandler",
  [11]: "app warnHandler",
  [12]: "ref function",
  [13]: "async component loader",
  [14]: "scheduler flush",
  [15]: "component update",
  [16]: "app unmount cleanup function"
};
function callWithErrorHandling(fn, instance, type, args) {
  try {
    return args ? fn(...args) : fn();
  } catch (err) {
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
  if (isFunction(fn)) {
    const res = callWithErrorHandling(fn, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err) => {
        handleError(err, instance, type, void 0, true);
      });
    }
    return res;
  }
  if (isArray(fn)) {
    const values = [];
    for (let i = 0; i < fn.length; i++) {
      values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
    }
    return values;
  } else if (true) {
    warn$1(
      `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof fn}`
    );
  }
}
function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
  const contextVNode = instance ? instance.vnode : null;
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = true ? ErrorTypeStrings$1[type] : `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks && !cur.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!isAsyncError || cur.scope.active)) {
        for (let i = 0; i < errorCapturedHooks.length; i++) {
          if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      pauseTracking();
      callWithErrorHandling(errorHandler, null, 10, [
        err,
        exposedInstance,
        errorInfo
      ]);
      resetTracking();
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
  if (true) {
    const info = ErrorTypeStrings$1[type];
    if (contextVNode) {
      pushWarningContext(contextVNode);
    }
    warn$1(`Unhandled error${info ? ` during execution of ${info}` : ``}`);
    if (contextVNode) {
      popWarningContext();
    }
    if (throwInDev) {
      throw err;
    } else {
      console.error(err);
    }
  } else if (throwInProd) {
    throw err;
  } else {
    console.error(err);
  }
}
var queue = [];
var flushIndex = -1;
var pendingPostFlushCbs = [];
var activePostFlushCbs = null;
var postFlushIndex = 0;
var resolvedPromise = /* @__PURE__ */ Promise.resolve();
var currentFlushPromise = null;
var RECURSION_LIMIT = 100;
function nextTick(fn) {
  const p = currentFlushPromise || resolvedPromise;
  return fn ? p.then(this ? fn.bind(this) : fn) : p;
}
function findInsertionIndex(id) {
  let start2 = flushIndex + 1;
  let end2 = queue.length;
  while (start2 < end2) {
    const middle = start2 + end2 >>> 1;
    const middleJob = queue[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
      start2 = middle + 1;
    } else {
      end2 = middle;
    }
  }
  return start2;
}
function queueJob(job) {
  if (!(job.flags & 1)) {
    const jobId = getId(job);
    const lastJob = queue[queue.length - 1];
    if (!lastJob || // fast path when the job id is larger than the tail
    !(job.flags & 2) && jobId >= getId(lastJob)) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex(jobId), 0, job);
    }
    job.flags |= 1;
    queueFlush();
  }
}
function queueFlush() {
  if (!currentFlushPromise) {
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray(cb)) {
    if (activePostFlushCbs && cb.id === -1) {
      activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
    } else if (!(cb.flags & 1)) {
      pendingPostFlushCbs.push(cb);
      cb.flags |= 1;
    }
  } else {
    for (let i = 0; i < cb.length; i++) {
      pendingPostFlushCbs.push(cb[i]);
    }
  }
  queueFlush();
}
function flushPostFlushCbs(seen, skip, minUid = 0) {
  if (pendingPostFlushCbs.length) {
    let cbs = pendingPostFlushCbs;
    let kept = 0;
    if (skip) {
      cbs = [];
      for (let i = 0; i < pendingPostFlushCbs.length; i++) {
        const cb = pendingPostFlushCbs[i];
        if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) {
          pendingPostFlushCbs[kept++] = cb;
        } else {
          cbs.push(cb);
        }
      }
    }
    const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
    pendingPostFlushCbs.length = kept;
    if (activePostFlushCbs) {
      for (let i = 0; i < deduped.length; i++) {
        activePostFlushCbs.push(deduped[i]);
      }
      return;
    }
    activePostFlushCbs = deduped;
    if (true) {
      seen = seen || /* @__PURE__ */ new Map();
    }
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      const cb = activePostFlushCbs[postFlushIndex];
      if (checkRecursiveUpdates(seen, cb)) {
        continue;
      }
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      if (!(cb.flags & 8)) cb();
      cb.flags &= -2;
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
var getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
  if (true) {
    seen = seen || /* @__PURE__ */ new Map();
  }
  const check = true ? (job) => checkRecursiveUpdates(seen, job) : NOOP;
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && !(job.flags & 8)) {
        if (check(job)) {
          continue;
        }
        if (job.flags & 4) {
          job.flags &= ~1;
        }
        callWithErrorHandling(
          job,
          job.i,
          job.i ? 15 : 14
        );
        if (!(job.flags & 4)) {
          job.flags &= ~1;
        }
      }
    }
  } finally {
    for (; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job) {
        job.flags &= -2;
      }
    }
    flushIndex = -1;
    queue.length = 0;
    flushPostFlushCbs(seen);
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs(seen);
    }
  }
}
function checkRecursiveUpdates(seen, fn) {
  const count = seen.get(fn) || 0;
  if (count > RECURSION_LIMIT) {
    const instance = fn.i;
    const componentName = instance && getComponentName(instance.type);
    handleError(
      `Maximum recursive updates exceeded${componentName ? ` in component <${componentName}>` : ``}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
      null,
      10
    );
    return true;
  }
  seen.set(fn, count + 1);
  return false;
}
var isHmrUpdating = false;
var hmrDirtyComponents = /* @__PURE__ */ new Map();
if (true) {
  getGlobalThis().__VUE_HMR_RUNTIME__ = {
    createRecord: tryWrap(createRecord),
    rerender: tryWrap(rerender),
    reload: tryWrap(reload)
  };
}
var map = /* @__PURE__ */ new Map();
function createRecord(id, initialDef) {
  if (map.has(id)) {
    return false;
  }
  map.set(id, {
    initialDef: normalizeClassComponent(initialDef),
    instances: /* @__PURE__ */ new Set()
  });
  return true;
}
function normalizeClassComponent(component) {
  return isClassComponent(component) ? component.__vccOpts : component;
}
function rerender(id, newRender) {
  const record = map.get(id);
  if (!record) {
    return;
  }
  record.initialDef.render = newRender;
  [...record.instances].forEach((instance) => {
    if (newRender) {
      instance.render = newRender;
      normalizeClassComponent(instance.type).render = newRender;
    }
    instance.renderCache = [];
    isHmrUpdating = true;
    if (!(instance.job.flags & 8)) {
      instance.update();
    }
    isHmrUpdating = false;
  });
}
function reload(id, newComp) {
  const record = map.get(id);
  if (!record) return;
  newComp = normalizeClassComponent(newComp);
  updateComponentDef(record.initialDef, newComp);
  const instances = [...record.instances];
  for (let i = 0; i < instances.length; i++) {
    const instance = instances[i];
    const oldComp = normalizeClassComponent(instance.type);
    let dirtyInstances = hmrDirtyComponents.get(oldComp);
    if (!dirtyInstances) {
      if (oldComp !== record.initialDef) {
        updateComponentDef(oldComp, newComp);
      }
      hmrDirtyComponents.set(oldComp, dirtyInstances = /* @__PURE__ */ new Set());
    }
    dirtyInstances.add(instance);
    instance.appContext.propsCache.delete(instance.type);
    instance.appContext.emitsCache.delete(instance.type);
    instance.appContext.optionsCache.delete(instance.type);
    if (instance.ceReload) {
      dirtyInstances.add(instance);
      instance.ceReload(newComp.styles);
      dirtyInstances.delete(instance);
    } else if (instance.parent) {
      const update = () => {
        if (!instance.scope.active) return;
        const pending = instance.asyncDep && !instance.asyncResolved ? instance : locateUnresolvedAsyncRoot(instance.parent);
        if (pending) {
          pending.asyncDep.catch(NOOP).then(() => {
            if (instance.scope.active && (pending.asyncResolved || !pending.scope.active)) {
              queueJob(update);
            }
          });
          return;
        }
        dirtyInstances = hmrDirtyComponents.get(oldComp);
        if (!dirtyInstances) {
          hmrDirtyComponents.set(oldComp, dirtyInstances = /* @__PURE__ */ new Set());
        }
        dirtyInstances.add(instance);
        isHmrUpdating = true;
        try {
          instance.parent.update();
        } finally {
          isHmrUpdating = false;
          dirtyInstances.delete(instance);
          queuePostFlushCb(() => hmrDirtyComponents.clear());
        }
      };
      queueJob(update);
    } else if (instance.appContext.reload) {
      instance.appContext.reload();
    } else if (typeof window !== "undefined") {
      window.location.reload();
    } else {
      console.warn(
        "[HMR] Root or manually mounted instance modified. Full reload required."
      );
    }
    if (instance.root.ce && instance !== instance.root) {
      instance.root.ce._removeChildStyle(oldComp);
    }
  }
  queuePostFlushCb(() => {
    hmrDirtyComponents.clear();
  });
}
function updateComponentDef(oldComp, newComp) {
  extend(oldComp, newComp);
  for (const key in oldComp) {
    if (key !== "__file" && !(key in newComp)) {
      delete oldComp[key];
    }
  }
}
function tryWrap(fn) {
  return (id, arg) => {
    try {
      return fn(id, arg);
    } catch (e) {
      console.error(e);
      console.warn(
        `[HMR] Something went wrong during Vue component hot-reload. Full reload required.`
      );
    }
  };
}
var currentRenderingInstance = null;
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else if (true) {
      warn$1(`injection "${String(key)}" not found.`);
    }
  } else if (true) {
    warn$1(`inject() can only be used inside setup() or functional components.`);
  }
}
function hasInjectionContext() {
  return !!(getCurrentInstance() || currentApp);
}
var ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
var useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    if (!ctx) {
      warn$1(
        `Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build.`
      );
    }
    return ctx;
  }
};
function watch2(source, cb, options) {
  if (!isFunction(cb)) {
    warn$1(
      `\`watch(fn, options?)\` signature has been moved to a separate API. Use \`watchEffect(fn, options?)\` instead. \`watch\` now only supports \`watch(source, cb, options?) signature.`
    );
  }
  return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush, once } = options;
  if (!cb) {
    if (immediate !== void 0) {
      warn$1(
        `watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
    if (deep !== void 0) {
      warn$1(
        `watch() "deep" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
    if (once !== void 0) {
      warn$1(
        `watch() "once" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
  }
  const baseWatchOptions = extend({}, options);
  if (true) baseWatchOptions.onWarn = warn$1;
  const runsImmediately = cb && immediate || !cb && flush !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {
      };
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  let instance = currentInstance;
  let watcherJob;
  if (instance && getCurrentScope() !== instance.scope) {
    if (instance.scope.active) {
      const ownerScope = instance.scope.run(() => new EffectScope());
      ownerScope.run(
        () => onScopeDispose(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              instance = null;
              if (watcherJob) watcherJob.i = null;
            })
          )
        )
      );
      baseWatchOptions.onStop = () => ownerScope.stop();
    } else {
      instance = null;
    }
  }
  baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
  let isPre = false;
  if (flush === "post") {
    baseWatchOptions.scheduler = (job) => {
      job.i = instance;
      queuePostRenderEffect(job, instance && instance.suspense);
    };
  } else if (flush !== "sync") {
    isPre = true;
    baseWatchOptions.scheduler = (job, isFirstRun) => {
      if (isFirstRun) {
        job();
      } else {
        queueJob(job);
      }
    };
  }
  baseWatchOptions.augmentJob = (job) => {
    watcherJob = job;
    if (cb) {
      job.flags |= 4;
    }
    if (isPre) {
      job.flags |= 2;
      if (instance) {
        job.id = instance.uid;
        job.i = instance;
      }
    }
  };
  const watchHandle = watch(source, cb, baseWatchOptions);
  if (isInSSRComponentSetup) {
    if (ssrCleanup) {
      ssrCleanup.push(watchHandle);
    } else if (runsImmediately) {
      watchHandle();
    }
  }
  return watchHandle;
}
function instanceWatch(source, value, options) {
  const publicThis = this.proxy;
  const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
  let cb;
  if (isFunction(value)) {
    cb = value;
  } else {
    cb = value.handler;
    options = value;
  }
  const reset = setCurrentInstance(this);
  const res = doWatch(getter, cb.bind(publicThis), options);
  reset();
  return res;
}
function createPathGetter(ctx, path) {
  const segments = path.split(".");
  return () => {
    let cur = ctx;
    for (let i = 0; i < segments.length && cur; i++) {
      cur = cur[segments[i]];
    }
    return cur;
  };
}
var requestIdleCallback = getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
var cancelIdleCallback = getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  } else if (true) {
    const apiName = toHandlerKey(ErrorTypeStrings$1[type].replace(/ hook$/, ""));
    warn$1(
      `${apiName} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
    );
  }
}
var createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp") {
    injectHook(lifecycle, (...args) => hook(...args), target);
  }
};
var onBeforeMount = createHook("bm");
var onMounted = createHook("m");
var onBeforeUpdate = createHook(
  "bu"
);
var onUpdated = createHook("u");
var onBeforeUnmount = createHook(
  "bum"
);
var onUnmounted = createHook("um");
var onServerPrefetch = createHook(
  "sp"
);
var onRenderTriggered = createHook("rtg");
var onRenderTracked = createHook("rtc");
var getPublicInstance = (i) => {
  if (!i) return null;
  if (isStatefulComponent(i)) return getComponentPublicInstance(i);
  return getPublicInstance(i.parent);
};
var resolveDevRootEl = (vnode) => {
  let found = false;
  while (true) {
    if (vnode.patchFlag > 0 && vnode.patchFlag & 2048) {
      const root = filterSingleRoot(vnode.children);
      if (!root) {
        return;
      }
      vnode = root;
      found = true;
      continue;
    }
    const component = vnode.component;
    if (component && component.subTree) {
      vnode = component.subTree;
      continue;
    }
    const suspense = vnode.suspense;
    if (suspense && suspense.activeBranch) {
      vnode = suspense.activeBranch;
      continue;
    }
    return found ? vnode.el : void 0;
  }
};
var getDevRootFragmentEl = (i) => {
  const el = i.subTree && resolveDevRootEl(i.subTree);
  return el === void 0 ? i.vnode.el : el;
};
var publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
    $: (i) => i,
    $el: (i) => true ? getDevRootFragmentEl(i) : i.vnode.el,
    $data: (i) => i.data,
    $props: (i) => true ? shallowReadonly(i.props) : i.props,
    $attrs: (i) => true ? shallowReadonly(i.attrs) : i.attrs,
    $slots: (i) => true ? shallowReadonly(i.slots) : i.slots,
    $refs: (i) => true ? shallowReadonly(i.refs) : i.refs,
    $parent: (i) => getPublicInstance(i.parent),
    $root: (i) => getPublicInstance(i.root),
    $host: (i) => i.ce,
    $emit: (i) => i.emit,
    $options: (i) => __VUE_OPTIONS_API__ ? resolveMergedOptions(i) : i.type,
    $forceUpdate: (i) => i.f || (i.f = () => {
      queueJob(i.update);
    }),
    $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
    $watch: (i) => __VUE_OPTIONS_API__ ? instanceWatch.bind(i) : NOOP
  })
);
var isReservedPrefix = (key) => key === "_" || key === "$";
var hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
var PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    if (key === "__v_skip") {
      return true;
    }
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    if (key === "__isVue") {
      return true;
    }
    if (key[0] !== "$") {
      const n = accessCache[key];
      if (n !== void 0) {
        switch (n) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (__VUE_OPTIONS_API__ && data !== EMPTY_OBJ && hasOwn(data, key)) {
        accessCache[key] = 2;
        return data[key];
      } else if (hasOwn(props, key)) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (!__VUE_OPTIONS_API__ || shouldCacheAccess) {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance.attrs, "get", "");
        markAttrsAccessed();
      } else if (key === "$slots") {
        track(instance, "get", key);
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else if (currentRenderingInstance && (!isString(key) || // #1091 avoid internal isRef/isVNode checks on component instance leading
    // to infinite warning loop
    key.indexOf("__v") !== 0)) {
      if (data !== EMPTY_OBJ && isReservedPrefix(key[0]) && hasOwn(data, key)) {
        warn$1(
          `Property ${JSON.stringify(
            key
          )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
        );
      } else if (instance === currentRenderingInstance) {
        warn$1(
          `Property ${JSON.stringify(key)} was accessed during render but is not defined on instance.`
        );
      }
    }
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (setupState.__isScriptSetup && hasOwn(setupState, key)) {
      warn$1(`Cannot mutate <script setup> binding "${key}" from Options API.`);
      return false;
    } else if (__VUE_OPTIONS_API__ && data !== EMPTY_OBJ && hasOwn(data, key)) {
      data[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      warn$1(`Attempting to mutate prop "${key}". Props are readonly.`);
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      warn$1(
        `Attempting to mutate public property "${key}". Properties starting with $ are reserved and readonly.`
      );
      return false;
    } else {
      if (key in instance.appContext.config.globalProperties) {
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          value
        });
      } else {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({
    _: { data, setupState, accessCache, ctx, appContext, props, type }
  }, key) {
    let cssModules;
    return !!(accessCache[key] || __VUE_OPTIONS_API__ && data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
if (true) {
  PublicInstanceProxyHandlers.ownKeys = (target) => {
    warn$1(
      `Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead.`
    );
    return Reflect.ownKeys(target);
  };
}
function normalizePropsOrEmits(props) {
  return isArray(props) ? props.reduce(
    (normalized, p) => (normalized[p] = null, normalized),
    {}
  ) : props;
}
var shouldCacheAccess = true;
function resolveMergedOptions(instance) {
  const base = instance.type;
  const { mixins, extends: extendsOptions } = base;
  const {
    mixins: globalMixins,
    optionsCache: cache,
    config: { optionMergeStrategies }
  } = instance.appContext;
  const cached = cache.get(base);
  let resolved;
  if (cached) {
    resolved = cached;
  } else if (!globalMixins.length && !mixins && !extendsOptions) {
    resolved = base;
  } else {
    resolved = {};
    if (globalMixins.length) {
      globalMixins.forEach(
        (m) => mergeOptions(resolved, m, optionMergeStrategies, true)
      );
    }
    mergeOptions(resolved, base, optionMergeStrategies);
  }
  if (isObject(base)) {
    cache.set(base, resolved);
  }
  return resolved;
}
function mergeOptions(to, from, strats, asMixin = false) {
  const { mixins, extends: extendsOptions } = from;
  if (extendsOptions) {
    mergeOptions(to, extendsOptions, strats, true);
  }
  if (mixins) {
    mixins.forEach(
      (m) => mergeOptions(to, m, strats, true)
    );
  }
  for (const key in from) {
    if (asMixin && key === "expose") {
      warn$1(
        `"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.`
      );
    } else {
      const strat = internalOptionMergeStrats[key] || strats && strats[key];
      to[key] = strat ? strat(to[key], from[key]) : from[key];
    }
  }
  return to;
}
var internalOptionMergeStrats = {
  data: mergeDataFn,
  props: mergeEmitsOrPropsOptions,
  emits: mergeEmitsOrPropsOptions,
  // objects
  methods: mergeObjectOptions,
  computed: mergeObjectOptions,
  // lifecycle
  beforeCreate: mergeAsArray,
  created: mergeAsArray,
  beforeMount: mergeAsArray,
  mounted: mergeAsArray,
  beforeUpdate: mergeAsArray,
  updated: mergeAsArray,
  beforeDestroy: mergeAsArray,
  beforeUnmount: mergeAsArray,
  destroyed: mergeAsArray,
  unmounted: mergeAsArray,
  activated: mergeAsArray,
  deactivated: mergeAsArray,
  errorCaptured: mergeAsArray,
  serverPrefetch: mergeAsArray,
  // assets
  components: mergeObjectOptions,
  directives: mergeObjectOptions,
  // watch
  watch: mergeWatchOptions,
  // provide / inject
  provide: mergeDataFn,
  inject: mergeInject
};
function mergeDataFn(to, from) {
  if (!from) {
    return to;
  }
  if (!to) {
    return from;
  }
  return function mergedDataFn() {
    return extend(
      isFunction(to) ? to.call(this, this) : to,
      isFunction(from) ? from.call(this, this) : from
    );
  };
}
function mergeInject(to, from) {
  return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
}
function normalizeInject(raw) {
  if (isArray(raw)) {
    const res = {};
    for (let i = 0; i < raw.length; i++) {
      res[raw[i]] = raw[i];
    }
    return res;
  }
  return raw;
}
function mergeAsArray(to, from) {
  return to ? [...new Set([].concat(to, from))] : from;
}
function mergeObjectOptions(to, from) {
  return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
}
function mergeEmitsOrPropsOptions(to, from) {
  if (to) {
    if (isArray(to) && isArray(from)) {
      return [.../* @__PURE__ */ new Set([...to, ...from])];
    }
    return extend(
      /* @__PURE__ */ Object.create(null),
      normalizePropsOrEmits(to),
      normalizePropsOrEmits(from != null ? from : {})
    );
  } else {
    return from;
  }
}
function mergeWatchOptions(to, from) {
  if (!to) return from;
  if (!from) return to;
  const merged = extend(/* @__PURE__ */ Object.create(null), to);
  for (const key in from) {
    merged[key] = mergeAsArray(to[key], from[key]);
  }
  return merged;
}
var currentApp = null;
var accessedAttrs = false;
function markAttrsAccessed() {
  accessedAttrs = true;
}
function filterSingleRoot(children, recurse = true) {
  let singleRoot;
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (isVNode(child)) {
      if (child.type !== Comment || child.children === "v-if") {
        if (singleRoot) {
          return;
        } else {
          singleRoot = child;
          if (recurse && singleRoot.patchFlag > 0 && singleRoot.patchFlag & 2048) {
            return filterSingleRoot(singleRoot.children);
          }
        }
      }
    } else {
      return;
    }
  }
  return singleRoot;
}
var queuePostRenderEffect = queueEffectWithSuspense;
function locateUnresolvedAsyncRoot(instance) {
  const subComponent = instance.subTree.component;
  if (subComponent) {
    if (subComponent.asyncDep && !subComponent.asyncResolved) {
      return subComponent;
    } else {
      return locateUnresolvedAsyncRoot(subComponent);
    }
  }
}
function queueEffectWithSuspense(fn, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray(fn)) {
      suspense.effects.push(...fn);
    } else {
      suspense.effects.push(fn);
    }
  } else {
    queuePostFlushCb(fn);
  }
}
var Comment = /* @__PURE__ */ Symbol.for("v-cmt");
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
var currentInstance = null;
var getCurrentInstance = () => currentInstance || currentRenderingInstance;
var internalSetCurrentInstance;
var setInSSRSetupState;
{
  const g = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g[key])) setters = g[key] = [];
    setters.push(setter);
    return (v) => {
      if (setters.length > 1) setters.forEach((set) => set(v));
      else setters[0](v);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v) => currentInstance = v
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v) => isInSSRComponentSetup = v
  );
}
var setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
var isInSSRComponentSetup = false;
function getComponentPublicInstance(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        } else if (key in publicPropertiesMap) {
          return publicPropertiesMap[key](instance);
        }
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  } else {
    return instance.proxy;
  }
}
var classifyRE = /(?:^|[-_])\w/g;
var classify = (str) => str.replace(classifyRE, (c) => c.toUpperCase()).replace(/[-_]/g, "");
function getComponentName(Component, includeInferred = true) {
  return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function formatComponentName(instance, Component, isRoot = false) {
  let name = getComponentName(Component);
  if (!name && Component.__file) {
    const match = Component.__file.match(/([^/\\]+)\.\w+$/);
    if (match) {
      name = match[1];
    }
  }
  if (!name && instance) {
    const inferFromRegistry = (registry) => {
      for (const key in registry) {
        if (registry[key] === Component) {
          return key;
        }
      }
    };
    name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
      instance.parent.type.components
    ) || inferFromRegistry(instance.appContext.components);
  }
  return name ? classify(name) : isRoot ? `App` : `Anonymous`;
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
var computed2 = (getterOrOptions, debugOptions) => {
  const c = computed(getterOrOptions, debugOptions, isInSSRComponentSetup);
  if (true) {
    const i = getCurrentInstance();
    if (i && i.appContext.config.warnRecursiveComputed) {
      c._warnRecursive = true;
    }
  }
  return c;
};
function initCustomFormatter() {
  if (typeof window === "undefined") {
    return;
  }
  const vueStyle = { style: "color:#3ba776" };
  const numberStyle = { style: "color:#1677ff" };
  const stringStyle = { style: "color:#f5222d" };
  const keywordStyle = { style: "color:#eb2f96" };
  const formatter = {
    __vue_custom_formatter: true,
    header(obj) {
      if (!isObject(obj)) {
        return null;
      }
      if (obj.__isVue) {
        return ["div", vueStyle, `VueInstance`];
      } else if (isRef(obj)) {
        pauseTracking();
        const value = obj.value;
        resetTracking();
        return [
          "div",
          {},
          ["span", vueStyle, genRefFlag(obj)],
          "<",
          formatValue(value),
          `>`
        ];
      } else if (isReactive(obj)) {
        return [
          "div",
          {},
          ["span", vueStyle, isShallow(obj) ? "ShallowReactive" : "Reactive"],
          "<",
          formatValue(obj),
          `>${isReadonly(obj) ? ` (readonly)` : ``}`
        ];
      } else if (isReadonly(obj)) {
        return [
          "div",
          {},
          ["span", vueStyle, isShallow(obj) ? "ShallowReadonly" : "Readonly"],
          "<",
          formatValue(obj),
          ">"
        ];
      }
      return null;
    },
    hasBody(obj) {
      return obj && obj.__isVue;
    },
    body(obj) {
      if (obj && obj.__isVue) {
        return [
          "div",
          {},
          ...formatInstance(obj.$)
        ];
      }
    }
  };
  function formatInstance(instance) {
    const blocks = [];
    if (instance.type.props && instance.props) {
      blocks.push(createInstanceBlock("props", toRaw(instance.props)));
    }
    if (instance.setupState !== EMPTY_OBJ) {
      blocks.push(createInstanceBlock("setup", instance.setupState));
    }
    if (instance.data !== EMPTY_OBJ) {
      blocks.push(createInstanceBlock("data", toRaw(instance.data)));
    }
    const computed3 = extractKeys(instance, "computed");
    if (computed3) {
      blocks.push(createInstanceBlock("computed", computed3));
    }
    const injected = extractKeys(instance, "inject");
    if (injected) {
      blocks.push(createInstanceBlock("injected", injected));
    }
    blocks.push([
      "div",
      {},
      [
        "span",
        {
          style: keywordStyle.style + ";opacity:0.66"
        },
        "$ (internal): "
      ],
      ["object", { object: instance }]
    ]);
    return blocks;
  }
  function createInstanceBlock(type, target) {
    target = extend({}, target);
    if (!Object.keys(target).length) {
      return ["span", {}];
    }
    return [
      "div",
      { style: "line-height:1.25em;margin-bottom:0.6em" },
      [
        "div",
        {
          style: "color:#476582"
        },
        type
      ],
      [
        "div",
        {
          style: "padding-left:1.25em"
        },
        ...Object.keys(target).map((key) => {
          return [
            "div",
            {},
            ["span", keywordStyle, key + ": "],
            formatValue(target[key], false)
          ];
        })
      ]
    ];
  }
  function formatValue(v, asRaw = true) {
    if (typeof v === "number") {
      return ["span", numberStyle, v];
    } else if (typeof v === "string") {
      return ["span", stringStyle, JSON.stringify(v)];
    } else if (typeof v === "boolean") {
      return ["span", keywordStyle, v];
    } else if (isObject(v)) {
      return ["object", { object: asRaw ? toRaw(v) : v }];
    } else {
      return ["span", stringStyle, String(v)];
    }
  }
  function extractKeys(instance, type) {
    const Comp = instance.type;
    if (isFunction(Comp)) {
      return;
    }
    const extracted = {};
    for (const key in instance.ctx) {
      if (isKeyOfType(Comp, key, type)) {
        extracted[key] = instance.ctx[key];
      }
    }
    return extracted;
  }
  function isKeyOfType(Comp, key, type) {
    const opts = Comp[type];
    if (isArray(opts) && opts.includes(key) || isObject(opts) && key in opts) {
      return true;
    }
    if (Comp.extends && isKeyOfType(Comp.extends, key, type)) {
      return true;
    }
    if (Comp.mixins && Comp.mixins.some((m) => isKeyOfType(m, key, type))) {
      return true;
    }
  }
  function genRefFlag(v) {
    if (isShallow(v)) {
      return `ShallowRef`;
    }
    if (v.effect) {
      return `ComputedRef`;
    }
    return `Ref`;
  }
  if (window.devtoolsFormatters) {
    window.devtoolsFormatters.push(formatter);
  } else {
    window.devtoolsFormatters = [formatter];
  }
}

// node_modules/vue/dist/vue.runtime.esm-bundler.js
function initDev() {
  {
    initCustomFormatter();
  }
}
if (true) {
  initDev();
}

// node_modules/pinia/dist/pinia.mjs
var IS_CLIENT = typeof window !== "undefined";
var activePinia;
var setActivePinia = (pinia) => activePinia = pinia;
var piniaSymbol = true ? Symbol("pinia") : (
  /* istanbul ignore next */
  Symbol()
);
function isPlainObject2(o) {
  return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
}
var MutationType;
(function(MutationType2) {
  MutationType2["direct"] = "direct";
  MutationType2["patchObject"] = "patch object";
  MutationType2["patchFunction"] = "patch function";
})(MutationType || (MutationType = {}));
var _global = /* @__PURE__ */ (() => typeof window === "object" && window.window === window ? window : typeof self === "object" && self.self === self ? self : typeof global === "object" && global.global === global ? global : typeof globalThis === "object" ? globalThis : { HTMLElement: null })();
function bom(blob, { autoBom = false } = {}) {
  if (autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) {
    return new Blob([String.fromCharCode(65279), blob], { type: blob.type });
  }
  return blob;
}
function download(url, name, opts) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", url);
  xhr.responseType = "blob";
  xhr.onload = function() {
    saveAs(xhr.response, name, opts);
  };
  xhr.onerror = function() {
    console.error("could not download file");
  };
  xhr.send();
}
function corsEnabled(url) {
  const xhr = new XMLHttpRequest();
  xhr.open("HEAD", url, false);
  try {
    xhr.send();
  } catch (e) {
  }
  return xhr.status >= 200 && xhr.status <= 299;
}
function click(node) {
  try {
    node.dispatchEvent(new MouseEvent("click"));
  } catch (e) {
    const evt = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window,
      detail: 0,
      screenX: 80,
      screenY: 20,
      clientX: 80,
      clientY: 20,
      ctrlKey: false,
      altKey: false,
      shiftKey: false,
      metaKey: false,
      button: 0,
      relatedTarget: null
    });
    node.dispatchEvent(evt);
  }
}
var _navigator = typeof navigator === "object" ? navigator : { userAgent: "" };
var isMacOSWebView = /* @__PURE__ */ (() => /Macintosh/.test(_navigator.userAgent) && /AppleWebKit/.test(_navigator.userAgent) && !/Safari/.test(_navigator.userAgent))();
var saveAs = !IS_CLIENT ? () => {
} : (
  // Use download attribute first if possible (#193 Lumia mobile) unless this is a macOS WebView or mini program
  typeof HTMLAnchorElement !== "undefined" && "download" in HTMLAnchorElement.prototype && !isMacOSWebView ? downloadSaveAs : (
    // Use msSaveOrOpenBlob as a second approach
    "msSaveOrOpenBlob" in _navigator ? msSaveAs : (
      // Fallback to using FileReader and a popup
      fileSaverSaveAs
    )
  )
);
function downloadSaveAs(blob, name = "download", opts) {
  const a = document.createElement("a");
  a.download = name;
  a.rel = "noopener";
  if (typeof blob === "string") {
    a.href = blob;
    if (a.origin !== location.origin) {
      if (corsEnabled(a.href)) {
        download(blob, name, opts);
      } else {
        a.target = "_blank";
        click(a);
      }
    } else {
      click(a);
    }
  } else {
    a.href = URL.createObjectURL(blob);
    setTimeout(function() {
      URL.revokeObjectURL(a.href);
    }, 4e4);
    setTimeout(function() {
      click(a);
    }, 0);
  }
}
function msSaveAs(blob, name = "download", opts) {
  if (typeof blob === "string") {
    if (corsEnabled(blob)) {
      download(blob, name, opts);
    } else {
      const a = document.createElement("a");
      a.href = blob;
      a.target = "_blank";
      setTimeout(function() {
        click(a);
      });
    }
  } else {
    navigator.msSaveOrOpenBlob(bom(blob, opts), name);
  }
}
function fileSaverSaveAs(blob, name, opts, popup) {
  popup = popup || open("", "_blank");
  if (popup) {
    popup.document.title = popup.document.body.innerText = "downloading...";
  }
  if (typeof blob === "string")
    return download(blob, name, opts);
  const force = blob.type === "application/octet-stream";
  const isSafari = /constructor/i.test(String(_global.HTMLElement)) || "safari" in _global;
  const isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent);
  if ((isChromeIOS || force && isSafari || isMacOSWebView) && typeof FileReader !== "undefined") {
    const reader = new FileReader();
    reader.onloadend = function() {
      let url = reader.result;
      if (typeof url !== "string") {
        popup = null;
        throw new Error("Wrong reader.result type");
      }
      url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
      if (popup) {
        popup.location.href = url;
      } else {
        location.assign(url);
      }
      popup = null;
    };
    reader.readAsDataURL(blob);
  } else {
    const url = URL.createObjectURL(blob);
    if (popup)
      popup.location.assign(url);
    else
      location.href = url;
    popup = null;
    setTimeout(function() {
      URL.revokeObjectURL(url);
    }, 4e4);
  }
}
var { assign: assign$1 } = Object;
function patchObject(newState, oldState) {
  for (const key in oldState) {
    const subPatch = oldState[key];
    if (!(key in newState)) {
      continue;
    }
    const targetValue = newState[key];
    if (isPlainObject2(targetValue) && isPlainObject2(subPatch) && !isRef(subPatch) && !isReactive(subPatch)) {
      newState[key] = patchObject(targetValue, subPatch);
    } else {
      newState[key] = subPatch;
    }
  }
  return newState;
}
var noop = () => {
};
function addSubscription(subscriptions, callback, detached, onCleanup = noop) {
  subscriptions.add(callback);
  const removeSubscription = () => {
    const isDel = subscriptions.delete(callback);
    isDel && onCleanup();
  };
  if (!detached && getCurrentScope()) {
    onScopeDispose(removeSubscription);
  }
  return removeSubscription;
}
function triggerSubscriptions(subscriptions, ...args) {
  subscriptions.forEach((callback) => {
    callback(...args);
  });
}
var fallbackRunWithContext = (fn) => fn();
var ACTION_MARKER = Symbol();
var ACTION_NAME = Symbol();
function mergeReactiveObjects(target, patchToApply) {
  if (target instanceof Map && patchToApply instanceof Map) {
    patchToApply.forEach((value, key) => target.set(key, value));
  } else if (target instanceof Set && patchToApply instanceof Set) {
    patchToApply.forEach(target.add, target);
  }
  for (const key in patchToApply) {
    if (!patchToApply.hasOwnProperty(key))
      continue;
    const subPatch = patchToApply[key];
    const targetValue = target[key];
    if (isPlainObject2(targetValue) && isPlainObject2(subPatch) && target.hasOwnProperty(key) && !isRef(subPatch) && !isReactive(subPatch)) {
      target[key] = mergeReactiveObjects(targetValue, subPatch);
    } else {
      target[key] = subPatch;
    }
  }
  return target;
}
var skipHydrateSymbol = true ? Symbol("pinia:skipHydration") : (
  /* istanbul ignore next */
  Symbol()
);
function shouldHydrate(obj) {
  return !isPlainObject2(obj) || !Object.prototype.hasOwnProperty.call(obj, skipHydrateSymbol);
}
var { assign } = Object;
function isComputed(o) {
  return !!(isRef(o) && o.effect);
}
function createOptionsStore(id, options, pinia, hot) {
  const { state, actions, getters } = options;
  const initialState = pinia.state.value[id];
  let store;
  function setup() {
    if (!initialState && !hot) {
      pinia.state.value[id] = state ? state() : {};
    }
    const localState = hot ? (
      // use ref() to unwrap refs inside state TODO: check if this is still necessary
      toRefs(ref(state ? state() : {}).value)
    ) : toRefs(pinia.state.value[id]);
    return assign(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
      if (name in localState) {
        console.warn(`[\u{1F34D}]: A getter cannot have the same name as another state property. Rename one of them. Found with "${name}" in store "${id}".`);
      }
      computedGetters[name] = markRaw(computed2(() => {
        setActivePinia(pinia);
        const store2 = pinia._s.get(id);
        return getters[name].call(store2, store2);
      }));
      return computedGetters;
    }, {}));
  }
  store = createSetupStore(id, setup, options, pinia, hot, true);
  return store;
}
function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
  let scope;
  const optionsForPlugin = assign({ actions: {} }, options);
  if (!pinia._e.active) {
    throw new Error("Pinia destroyed");
  }
  const $subscribeOptions = { deep: true };
  if (true) {
    $subscribeOptions.onTrigger = (event) => {
      if (isListening) {
        debuggerEvents = event;
      } else if (isListening == false && !store._hotUpdating) {
        if (Array.isArray(debuggerEvents)) {
          debuggerEvents.push(event);
        } else {
          console.error("\u{1F34D} debuggerEvents should be an array. This is most likely an internal Pinia bug.");
        }
      }
    };
  }
  let isListening;
  let isSyncListening;
  let subscriptions = /* @__PURE__ */ new Set();
  let actionSubscriptions = /* @__PURE__ */ new Set();
  let debuggerEvents;
  const initialState = pinia.state.value[$id];
  if (!isOptionsStore && !initialState && !hot) {
    pinia.state.value[$id] = {};
  }
  const hotState = ref({});
  let activeListener;
  function $patch(partialStateOrMutator) {
    let subscriptionMutation;
    isListening = isSyncListening = false;
    if (true) {
      debuggerEvents = [];
    }
    if (typeof partialStateOrMutator === "function") {
      partialStateOrMutator(pinia.state.value[$id]);
      subscriptionMutation = {
        type: MutationType.patchFunction,
        storeId: $id,
        events: debuggerEvents
      };
    } else {
      mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
      subscriptionMutation = {
        type: MutationType.patchObject,
        payload: partialStateOrMutator,
        storeId: $id,
        events: debuggerEvents
      };
    }
    const myListenerId = activeListener = Symbol();
    nextTick().then(() => {
      if (activeListener === myListenerId) {
        isListening = true;
      }
    });
    isSyncListening = true;
    triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
  }
  const $reset = isOptionsStore ? function $reset2() {
    const { state } = options;
    const newState = state ? state() : {};
    this.$patch(($state) => {
      assign($state, newState);
    });
  } : (
    /* istanbul ignore next */
    true ? () => {
      throw new Error(`\u{1F34D}: Store "${$id}" is built using the setup syntax and does not implement $reset().`);
    } : noop
  );
  function $dispose() {
    scope.stop();
    subscriptions.clear();
    actionSubscriptions.clear();
    pinia._s.delete($id);
  }
  const action = (fn, name = "") => {
    if (ACTION_MARKER in fn) {
      fn[ACTION_NAME] = name;
      return fn;
    }
    const wrappedAction = function() {
      setActivePinia(pinia);
      const args = Array.from(arguments);
      const afterCallbackSet = /* @__PURE__ */ new Set();
      const onErrorCallbackSet = /* @__PURE__ */ new Set();
      function after(callback) {
        afterCallbackSet.add(callback);
      }
      function onError(callback) {
        onErrorCallbackSet.add(callback);
      }
      triggerSubscriptions(actionSubscriptions, {
        args,
        name: wrappedAction[ACTION_NAME],
        store,
        after,
        onError
      });
      let ret;
      try {
        ret = fn.apply(this && this.$id === $id ? this : store, args);
      } catch (error) {
        triggerSubscriptions(onErrorCallbackSet, error);
        throw error;
      }
      if (ret instanceof Promise) {
        return ret.then((value) => {
          triggerSubscriptions(afterCallbackSet, value);
          return value;
        }).catch((error) => {
          triggerSubscriptions(onErrorCallbackSet, error);
          return Promise.reject(error);
        });
      }
      triggerSubscriptions(afterCallbackSet, ret);
      return ret;
    };
    wrappedAction[ACTION_MARKER] = true;
    wrappedAction[ACTION_NAME] = name;
    return wrappedAction;
  };
  const _hmrPayload = /* @__PURE__ */ markRaw({
    actions: {},
    getters: {},
    state: [],
    hotState
  });
  const partialStore = {
    _p: pinia,
    // _s: scope,
    $id,
    $onAction: addSubscription.bind(null, actionSubscriptions),
    $patch,
    $reset,
    $subscribe(callback, options2 = {}) {
      const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
      const stopWatcher = scope.run(() => watch2(() => pinia.state.value[$id], (state) => {
        if (options2.flush === "sync" ? isSyncListening : isListening) {
          callback({
            storeId: $id,
            type: MutationType.direct,
            events: debuggerEvents
          }, state);
        }
      }, assign({}, $subscribeOptions, options2)));
      return removeSubscription;
    },
    $dispose
  };
  const store = reactive(true ? assign(
    {
      _hmrPayload,
      _customProperties: markRaw(/* @__PURE__ */ new Set())
      // devtools custom properties
    },
    partialStore
    // must be added later
    // setupStore
  ) : partialStore);
  pinia._s.set($id, store);
  const runWithContext = pinia._a && pinia._a.runWithContext || fallbackRunWithContext;
  const setupStore = runWithContext(() => pinia._e.run(() => (scope = effectScope()).run(() => setup({ action }))));
  for (const key in setupStore) {
    const prop = setupStore[key];
    if (isRef(prop) && !isComputed(prop) || isReactive(prop)) {
      if (hot) {
        hotState.value[key] = toRef(setupStore, key);
      } else if (!isOptionsStore) {
        if (initialState && shouldHydrate(prop)) {
          if (isRef(prop)) {
            prop.value = initialState[key];
          } else {
            mergeReactiveObjects(prop, initialState[key]);
          }
        }
        pinia.state.value[$id][key] = prop;
      }
      if (true) {
        _hmrPayload.state.push(key);
      }
    } else if (typeof prop === "function") {
      const actionValue = hot ? prop : action(prop, key);
      setupStore[key] = actionValue;
      if (true) {
        _hmrPayload.actions[key] = prop;
      }
      optionsForPlugin.actions[key] = prop;
    } else if (true) {
      if (isComputed(prop)) {
        _hmrPayload.getters[key] = isOptionsStore ? (
          // @ts-expect-error
          options.getters[key]
        ) : prop;
        if (IS_CLIENT) {
          const getters = setupStore._getters || // @ts-expect-error: same
          (setupStore._getters = markRaw([]));
          getters.push(key);
        }
      }
    }
  }
  assign(store, setupStore);
  assign(toRaw(store), setupStore);
  Object.defineProperty(store, "$state", {
    get: () => hot ? hotState.value : pinia.state.value[$id],
    set: (state) => {
      if (hot) {
        throw new Error("cannot set hotState");
      }
      $patch(($state) => {
        assign($state, state);
      });
    }
  });
  if (true) {
    store._hotUpdate = markRaw((newStore) => {
      store._hotUpdating = true;
      newStore._hmrPayload.state.forEach((stateKey) => {
        if (stateKey in store.$state) {
          const newStateTarget = newStore.$state[stateKey];
          const oldStateSource = store.$state[stateKey];
          if (typeof newStateTarget === "object" && isPlainObject2(newStateTarget) && isPlainObject2(oldStateSource)) {
            patchObject(newStateTarget, oldStateSource);
          } else {
            newStore.$state[stateKey] = oldStateSource;
          }
        }
        store[stateKey] = toRef(newStore.$state, stateKey);
      });
      Object.keys(store.$state).forEach((stateKey) => {
        if (!(stateKey in newStore.$state)) {
          delete store[stateKey];
        }
      });
      isListening = false;
      isSyncListening = false;
      pinia.state.value[$id] = toRef(newStore._hmrPayload, "hotState");
      isSyncListening = true;
      nextTick().then(() => {
        isListening = true;
      });
      for (const actionName in newStore._hmrPayload.actions) {
        const actionFn = newStore[actionName];
        store[actionName] = //
        action(actionFn, actionName);
      }
      for (const getterName in newStore._hmrPayload.getters) {
        const getter = newStore._hmrPayload.getters[getterName];
        const getterValue = isOptionsStore ? (
          // special handling of options api
          computed2(() => {
            setActivePinia(pinia);
            return getter.call(store, store);
          })
        ) : getter;
        store[getterName] = //
        getterValue;
      }
      Object.keys(store._hmrPayload.getters).forEach((key) => {
        if (!(key in newStore._hmrPayload.getters)) {
          delete store[key];
        }
      });
      Object.keys(store._hmrPayload.actions).forEach((key) => {
        if (!(key in newStore._hmrPayload.actions)) {
          delete store[key];
        }
      });
      store._hmrPayload = newStore._hmrPayload;
      store._getters = newStore._getters;
      store._hotUpdating = false;
    });
  }
  if (IS_CLIENT) {
    const nonEnumerable = {
      writable: true,
      configurable: true,
      // avoid warning on devtools trying to display this property
      enumerable: false
    };
    ["_p", "_hmrPayload", "_getters", "_customProperties"].forEach((p) => {
      Object.defineProperty(store, p, assign({ value: store[p] }, nonEnumerable));
    });
  }
  pinia._p.forEach((extender) => {
    if (IS_CLIENT) {
      const extensions = scope.run(() => extender({
        store,
        app: pinia._a,
        pinia,
        options: optionsForPlugin
      }));
      Object.keys(extensions || {}).forEach((key) => store._customProperties.add(key));
      assign(store, extensions);
    } else {
      assign(store, scope.run(() => extender({
        store,
        app: pinia._a,
        pinia,
        options: optionsForPlugin
      })));
    }
  });
  if (store.$state && typeof store.$state === "object" && typeof store.$state.constructor === "function" && !store.$state.constructor.toString().includes("[native code]")) {
    console.warn(`[\u{1F34D}]: The "state" must be a plain object. It cannot be
	state: () => new MyClass()
Found in store "${store.$id}".`);
  }
  if (initialState && isOptionsStore && options.hydrate) {
    options.hydrate(store.$state, initialState);
  }
  isListening = true;
  isSyncListening = true;
  return store;
}
// @__NO_SIDE_EFFECTS__
function defineStore(id, setup, setupOptions) {
  let options;
  const isSetupStore = typeof setup === "function";
  options = isSetupStore ? setupOptions : setup;
  function useStore(pinia, hot) {
    const hasContext = hasInjectionContext();
    pinia = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    (false ? null : pinia) || (hasContext ? inject(piniaSymbol, null) : null);
    if (pinia)
      setActivePinia(pinia);
    if (!activePinia) {
      throw new Error(`[\u{1F34D}]: "getActivePinia()" was called but there was no active Pinia. Are you trying to use a store before calling "app.use(pinia)"?
See https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.
This will fail in production.`);
    }
    pinia = activePinia;
    if (!pinia._s.has(id)) {
      if (isSetupStore) {
        createSetupStore(id, setup, options, pinia);
      } else {
        createOptionsStore(id, options, pinia);
      }
      if (true) {
        useStore._pinia = pinia;
      }
    }
    const store = pinia._s.get(id);
    if (hot) {
      const hotId = "__hot:" + id;
      const newStore = isSetupStore ? createSetupStore(hotId, setup, options, pinia, true) : createOptionsStore(hotId, assign({}, options), pinia, true);
      hot._hotUpdate(newStore);
      delete pinia.state.value[hotId];
      pinia._s.delete(hotId);
    }
    if (IS_CLIENT) {
      const currentInstance2 = getCurrentInstance();
      if (currentInstance2 && currentInstance2.proxy && // avoid adding stores that are just built for hot module replacement
      !hot) {
        const vm = currentInstance2.proxy;
        const cache = "_pStores" in vm ? vm._pStores : vm._pStores = {};
        cache[id] = store;
      }
    }
    return store;
  }
  useStore.$id = id;
  return useStore;
}

// src/user_settings_data.js
var mixerList = [
  { name: "Tricopter", model: "tricopter", image: "tri", defaultMotorOrder: [0, 1, 2], defaultYawOffset: -Math.PI / 2 },
  { name: "Quad +", model: "quad_x", image: "quad_p", defaultMotorOrder: [1, 3, 2, 0], defaultYawOffset: 0 },
  { name: "Quad X", model: "quad_x", image: "quad_x", defaultMotorOrder: [1, 3, 2, 0], defaultYawOffset: Math.PI / 4 },
  { name: "Bicopter", model: "custom", image: "bicopter", defaultMotorOrder: [0, 1], defaultYawOffset: 0 },
  { name: "Gimbal", model: "custom", image: "custom", defaultMotorOrder: [0, 1, 2], defaultYawOffset: 0 },
  { name: "Y6", model: "y6", image: "y6", defaultMotorOrder: [4, 1, 3, 5, 2, 0], defaultYawOffset: 0 },
  { name: "Hex +", model: "hex_plus", image: "hex_p", defaultMotorOrder: [4, 1, 3, 5, 2, 0], defaultYawOffset: 0 },
  { name: "Flying Wing", model: "custom", image: "flying_wing", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "Y4", model: "y4", image: "y4", defaultMotorOrder: [1, 3, 2, 0], defaultYawOffset: Math.PI / 4 },
  { name: "Hex X", model: "hex_x", image: "hex_x", defaultMotorOrder: [4, 1, 3, 5, 2, 0], defaultYawOffset: Math.PI / 6 },
  { name: "Octo X8", model: "custom", image: "octo_x8", defaultMotorOrder: [5, 1, 4, 0, 7, 3, 6, 2], defaultYawOffset: Math.PI / 8 },
  { name: "Octo Flat +", model: "custom", image: "octo_flat_p", defaultMotorOrder: [5, 1, 4, 0, 7, 3, 6, 2], defaultYawOffset: 0 },
  { name: "Octo Flat X", model: "custom", image: "octo_flat_x", defaultMotorOrder: [5, 1, 4, 0, 7, 3, 6, 2], defaultYawOffset: Math.PI / 8 },
  { name: "Airplane", model: "custom", image: "airplane", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "Heli 120", model: "custom", image: "custom", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "Heli 90", model: "custom", image: "custom", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "V-tail Quad", model: "quad_vtail", image: "vtail_quad", defaultMotorOrder: [1, 3, 2, 0], defaultYawOffset: Math.PI / 4 },
  { name: "Hex H", model: "custom", image: "custom", defaultMotorOrder: [4, 1, 3, 5, 2, 0], defaultYawOffset: 0 },
  { name: "PPM to SERVO", model: "custom", image: "custom", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "Dualcopter", model: "custom", image: "custom", defaultMotorOrder: [0, 1], defaultYawOffset: 0 },
  { name: "Singlecopter", model: "custom", image: "custom", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "A-tail Quad", model: "quad_atail", image: "atail_quad", defaultMotorOrder: [1, 3, 2, 0], defaultYawOffset: Math.PI / 4 },
  { name: "Custom", model: "custom", image: "custom", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "Custom Airplane", model: "custom", image: "custom", defaultMotorOrder: [0], defaultYawOffset: 0 },
  { name: "Custom Tricopter", model: "custom", image: "custom", defaultMotorOrder: [0, 1, 2], defaultYawOffset: -Math.PI / 2 }
];
var defaultUserSettings = {
  mixerConfiguration: 3,
  customMix: null,
  stickMode: 2,
  stickUnits: false,
  stickTrails: false,
  stickInvertYaw: false,
  legendUnits: true,
  speedUnits: 1,
  altitudeUnits: 1,
  darkMode: 2,
  gapless: false,
  drawCraft: "3D",
  hasCraft: true,
  drawPidTable: true,
  drawSticks: true,
  drawTime: true,
  drawEvents: true,
  drawAnalyser: true,
  drawWatermark: false,
  drawLapTimer: false,
  drawGradient: false,
  drawVerticalBar: true,
  graphSmoothOverride: true,
  graphExpoOverride: true,
  graphGridOverride: true,
  analyserSampleRate: 2e3,
  analyserHanning: true,
  eraseBackground: true,
  spectrumType: 0,
  overdrawSpectrumType: 0,
  psdHeatmapMin: -40,
  psdHeatmapMax: 10,
  craft: { left: "15%", top: "48%", size: "40%" },
  sticks: { left: "75%", top: "20%", size: "30%" },
  analyser: { left: "2%", top: "60%", size: "35%" },
  analyser_legend: { left: "88%", top: "7%", width: "10%" },
  map: { left: "2%", top: "5%", size: "35%" },
  watermark: { left: "3%", top: "90%", size: "100%", transparency: "100%", logo: null },
  laptimer: { left: "5%", top: "50%", transparency: "40%" }
};

// src/pref_storage.js
function PrefStorage(keyPrefix) {
  const LOCALSTORAGE = 0;
  const CHROME_STORAGE_LOCAL = 1;
  const MEMORY = 2;
  let mode;
  const memoryStorage = {};
  this.get = function(name, onGet) {
    name = keyPrefix + name;
    switch (mode) {
      case LOCALSTORAGE: {
        let parsed = null;
        if (globalThis.localStorage) {
          try {
            parsed = JSON.parse(globalThis.localStorage[name]);
          } catch {
          }
        }
        onGet(parsed);
        break;
      }
      case CHROME_STORAGE_LOCAL:
        chrome.storage.local.get(name, function(data) {
          onGet(data[name]);
        });
        break;
      case MEMORY:
        onGet(memoryStorage[name] ?? null);
        break;
    }
  };
  this.set = function(name, value) {
    name = keyPrefix + name;
    switch (mode) {
      case LOCALSTORAGE:
        if (globalThis.localStorage) {
          try {
            globalThis.localStorage[name] = JSON.stringify(value);
          } catch (e) {
            console.warn("Failed to save to localStorage:", e.message);
          }
        }
        break;
      case CHROME_STORAGE_LOCAL: {
        const data = {};
        data[name] = value;
        chrome.storage.local.set(data);
        break;
      }
      case MEMORY:
        memoryStorage[name] = value;
        break;
    }
  };
  if (globalThis.chrome?.storage?.local) {
    mode = CHROME_STORAGE_LOCAL;
  } else if (globalThis.localStorage) {
    try {
      const testKey = "__pref_storage_test__";
      globalThis.localStorage.setItem(testKey, "test");
      globalThis.localStorage.removeItem(testKey);
      mode = LOCALSTORAGE;
    } catch (e) {
      console.warn(
        "localStorage is not available, falling back to in-memory storage:",
        e.message
      );
      mode = MEMORY;
    }
  } else {
    mode = MEMORY;
  }
  keyPrefix = keyPrefix || "";
}

// src/stores/settings.js
var prefs = new PrefStorage();
function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    const sv = source[key];
    if (sv && typeof sv === "object" && !Array.isArray(sv) && target[key] && typeof target[key] === "object") {
      Object.assign(target[key], sv);
    } else {
      target[key] = sv;
    }
  }
}
var useSettingsStore = defineStore("settings", () => {
  const userSettings = reactive(structuredClone(defaultUserSettings));
  function load() {
    prefs.get("userSettings", (item) => {
      if (item) {
        const merged = structuredClone(defaultUserSettings);
        deepMerge(merged, item);
        Object.assign(userSettings, merged);
      }
    });
  }
  function saveAll(newSettings) {
    Object.assign(userSettings, newSettings);
    prefs.set("userSettings", toRaw(userSettings));
  }
  function saveSetting(key, value) {
    userSettings[key] = value;
    prefs.set("userSettings", { ...toRaw(userSettings) });
  }
  load();
  return {
    userSettings,
    load,
    saveAll,
    saveSetting
  };
});

// src/flightlog_fields_presenter.js
function FlightLogFieldPresenter() {
}
var FRIENDLY_FIELD_NAMES = {
  "axisP[all]": "PID P",
  "axisP[0]": "PID P [roll]",
  "axisP[1]": "PID P [pitch]",
  "axisP[2]": "PID P [yaw]",
  "axisI[all]": "PID I",
  "axisI[0]": "PID I [roll]",
  "axisI[1]": "PID I [pitch]",
  "axisI[2]": "PID I [yaw]",
  "axisD[all]": "PID D",
  "axisD[0]": "PID D [roll]",
  "axisD[1]": "PID D [pitch]",
  "axisD[2]": "PID D [yaw]",
  "axisF[all]": "PID Feedforward",
  "axisF[0]": "PID Feedforward [roll]",
  "axisF[1]": "PID Feedforward [pitch]",
  "axisF[2]": "PID Feedforward [yaw]",
  "axisS[all]": "PID S",
  "axisS[0]": "PID S [roll]",
  "axisS[1]": "PID S [pitch]",
  "axisS[2]": "PID S [yaw]",
  //Virtual field
  "axisSum[all]": "PID Sum",
  "axisSum[0]": "PID Sum [roll]",
  "axisSum[1]": "PID Sum [pitch]",
  "axisSum[2]": "PID Sum [yaw]",
  //Virtual field
  "axisError[all]": "PID Error",
  "axisError[0]": "PID Error [roll]",
  "axisError[1]": "PID Error [pitch]",
  "axisError[2]": "PID Error [yaw]",
  //Virtual field
  "rcCommands[all]": "Setpoints",
  "rcCommands[0]": "Setpoint [roll]",
  "rcCommands[1]": "Setpoint [pitch]",
  "rcCommands[2]": "Setpoint [yaw]",
  "rcCommands[3]": "Setpoint [throttle]",
  "rcCommand[all]": "RC Commands",
  "rcCommand[0]": "RC Command [roll]",
  "rcCommand[1]": "RC Command [pitch]",
  "rcCommand[2]": "RC Command [yaw]",
  "rcCommand[3]": "RC Command [throttle]",
  "gyroADC[all]": "Gyros",
  "gyroADC[0]": "Gyro [roll]",
  "gyroADC[1]": "Gyro [pitch]",
  "gyroADC[2]": "Gyro [yaw]",
  "gyroUnfilt[all]": "Unfiltered Gyros",
  "gyroUnfilt[0]": "Unfiltered Gyro [roll]",
  "gyroUnfilt[1]": "Unfiltered Gyro [pitch]",
  "gyroUnfilt[2]": "Unfiltered Gyro [yaw]",
  //End-users prefer 1-based indexing
  "motor[all]": "Motors",
  "motor[0]": "Motor [1]",
  "motor[1]": "Motor [2]",
  "motor[2]": "Motor [3]",
  "motor[3]": "Motor [4]",
  "motor[4]": "Motor [5]",
  "motor[5]": "Motor [6]",
  "motor[6]": "Motor [7]",
  "motor[7]": "Motor [8]",
  "eRPM[all]": "RPM",
  "eRPM[0]": "RPM [1]",
  "eRPM[1]": "RPM [2]",
  "eRPM[2]": "RPM [3]",
  "eRPM[3]": "RPM [4]",
  "eRPM[4]": "RPM [5]",
  "eRPM[5]": "RPM [6]",
  "eRPM[6]": "RPM [7]",
  "eRPM[7]": "RPM [8]",
  "servo[all]": "Servos",
  "servo[5]": "Servo Tail",
  vbatLatest: "Battery volt.",
  amperageLatest: "Amperage",
  baroAlt: "Barometer",
  "heading[all]": "Heading",
  "heading[0]": "Heading [roll]",
  "heading[1]": "Heading [pitch]",
  "heading[2]": "Heading [yaw]",
  "accSmooth[all]": "Accel.",
  "accSmooth[0]": "Accel. [X]",
  "accSmooth[1]": "Accel. [Y]",
  "accSmooth[2]": "Accel. [Z]",
  "magADC[all]": "Compass",
  "magADC[0]": "Compass [X]",
  "magADC[1]": "Compass [Y]",
  "magADC[2]": "Compass [Z]",
  flightModeFlags: "Flight Mode Flags",
  stateFlags: "State Flags",
  failsafePhase: "Failsafe Phase",
  rxSignalReceived: "RX Signal Received",
  rxFlightChannelsValid: "RX Flight Ch. Valid",
  rssi: "RSSI",
  GPS_numSat: "GPS Sat Count",
  "GPS_coord[0]": "GPS Latitude",
  "GPS_coord[1]": "GPS Longitude",
  GPS_altitude: "GPS Altitude ASL",
  GPS_speed: "GPS Speed",
  GPS_ground_course: "GPS Heading",
  "GPS_velned[all]": "GPS NED velocities",
  "GPS_velned[0]": "North velocity",
  "GPS_velned[1]": "East velocity",
  "GPS_velned[2]": "Down velocity",
  "gpsCartesianCoords[all]": "GPS Coords",
  "gpsCartesianCoords[0]": "GPS Coords [X]",
  "gpsCartesianCoords[1]": "GPS Coords [Y]",
  "gpsCartesianCoords[2]": "GPS Coords [Z]",
  gpsDistance: "GPS Home distance",
  gpsHomeAzimuth: "GPS Home azimuth",
  gpsTrajectoryTiltAngle: "GPS Traject. tilt angle"
};
var DEBUG_FRIENDLY_FIELD_NAMES_INITIAL = {
  NONE: {
    "debug[all]": "Debug [all]",
    "debug[0]": "Debug [0]",
    "debug[1]": "Debug [1]",
    "debug[2]": "Debug [2]",
    "debug[3]": "Debug [3]",
    "debug[4]": "Debug [4]",
    "debug[5]": "Debug [5]",
    "debug[6]": "Debug [6]",
    "debug[7]": "Debug [7]"
  },
  CYCLETIME: {
    "debug[all]": "Debug Cycle Time",
    "debug[0]": "Cycle Time",
    "debug[1]": "CPU Load",
    "debug[2]": "Motor Update",
    "debug[3]": "Motor Deviation",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  BATTERY: {
    "debug[all]": "Debug Battery",
    "debug[0]": "Battery Volt ADC",
    "debug[1]": "Battery Volt",
    "debug[2]": "Not Used",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GYRO: {
    "debug[all]": "Debug Gyro",
    "debug[0]": "Gyro Raw [X]",
    "debug[1]": "Gyro Raw [Y]",
    "debug[2]": "Gyro Raw [Z]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GYRO_FILTERED: {
    "debug[all]": "Debug Gyro Filtered",
    "debug[0]": "Gyro Filtered [X]",
    "debug[1]": "Gyro Filtered [Y]",
    "debug[2]": "Gyro Filtered [Z]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ACCELEROMETER: {
    "debug[all]": "Debug Accel.",
    "debug[0]": "Accel. Raw [X]",
    "debug[1]": "Accel. Raw [Y]",
    "debug[2]": "Accel. Raw [Z]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  MIXER: {
    "debug[all]": "Debug Mixer",
    "debug[0]": "Roll-Pitch-Yaw Mix [0]",
    "debug[1]": "Roll-Pitch-Yaw Mix [1]",
    "debug[2]": "Roll-Pitch-Yaw Mix [2]",
    "debug[3]": "Roll-Pitch-Yaw Mix [3]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  PIDLOOP: {
    "debug[all]": "Debug PID",
    "debug[0]": "Wait Time",
    "debug[1]": "Sub Update Time",
    "debug[2]": "PID Update Time",
    "debug[3]": "Motor Update Time",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  NOTCH: {
    "debug[all]": "Debug Notch",
    "debug[0]": "Gyro Pre-Notch [roll]",
    "debug[1]": "Gyro Pre-Notch [pitch]",
    "debug[2]": "Gyro Pre-Notch [yaw]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GYRO_SCALED: {
    "debug[all]": "Debug Gyro Scaled",
    "debug[0]": "Gyro Scaled [roll]",
    "debug[1]": "Gyro Scaled [pitch]",
    "debug[2]": "Gyro Scaled [yaw]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RC_INTERPOLATION: {
    "debug[all]": "Debug RC Interpolation",
    "debug[0]": "Raw RC Command [roll]",
    "debug[1]": "Current RX Refresh Rate",
    "debug[2]": "Interpolation Step Count",
    "debug[3]": "RC Setpoint [roll]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DTERM_FILTER: {
    "debug[all]": "Debug Filter",
    "debug[0]": "DTerm Filter [roll]",
    "debug[1]": "DTerm Filter [pitch]",
    "debug[2]": "Not Used",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ANGLERATE: {
    "debug[all]": "Debug Angle Rate",
    "debug[0]": "Angle Rate[roll]",
    "debug[1]": "Angle Rate[pitch]",
    "debug[2]": "Angle Rate[yaw]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ESC_SENSOR: {
    "debug[all]": "ESC Sensor",
    "debug[0]": "Motor Index",
    "debug[1]": "Timeouts",
    "debug[2]": "CNC errors",
    "debug[3]": "Data age",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  SCHEDULER: {
    "debug[all]": "Scheduler",
    "debug[0]": "Not Used",
    "debug[1]": "Not Used",
    "debug[2]": "Schedule Time",
    "debug[3]": "Function Exec Time",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  STACK: {
    "debug[all]": "Stack",
    "debug[0]": "Stack High Mem",
    "debug[1]": "Stack Low Mem",
    "debug[2]": "Stack Current",
    "debug[3]": "Stack p",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ESC_SENSOR_RPM: {
    "debug[all]": "ESC Sensor RPM",
    "debug[0]": "Motor 1",
    "debug[1]": "Motor 2",
    "debug[2]": "Motor 3",
    "debug[3]": "Motor 4",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ESC_SENSOR_TMP: {
    "debug[all]": "ESC Sensor Temp",
    "debug[0]": "Motor 1",
    "debug[1]": "Motor 2",
    "debug[2]": "Motor 3",
    "debug[3]": "Motor 4",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ALTITUDE: {
    "debug[all]": "Altitude",
    "debug[0]": "GPS Trust * 100",
    "debug[1]": "Baro Altitude",
    "debug[2]": "GPS Altitude",
    "debug[3]": "Vario",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  FFT: {
    "debug[all]": "Debug FFT",
    "debug[0]": "Gyro Scaled [dbg-axis]",
    "debug[1]": "Gyro Pre-Dyn [dbg-axis]",
    "debug[2]": "Gyro Downsampled [roll]",
    "debug[3]": "FFT Center Index [roll]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  FFT_TIME: {
    "debug[all]": "Debug FFT TIME",
    "debug[0]": "Active calc step",
    "debug[1]": "Step duration",
    "debug[2]": "Additional steps",
    "debug[3]": "Not used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  FFT_FREQ: {
    "debug[all]": "Debug FFT FREQ",
    "debug[0]": "Center Freq [roll]",
    "debug[1]": "Center Freq [pitch]",
    "debug[2]": "Gyro Pre-Dyn [dbg-axis]",
    "debug[3]": "Gyro Scaled [dbg-axis]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RX_FRSKY_SPI: {
    "debug[all]": "FrSky SPI Rx",
    "debug[0]": "Looptime",
    "debug[1]": "Packet",
    "debug[2]": "Missing Packets",
    "debug[3]": "State",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RX_SFHSS_SPI: {
    "debug[all]": "SFHSS SPI Rx",
    "debug[0]": "State",
    "debug[1]": "Missing Frame",
    "debug[2]": "Offset Max",
    "debug[3]": "Offset Min",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GYRO_RAW: {
    "debug[all]": "Debug Gyro Raw",
    "debug[0]": "Gyro Raw [X]",
    "debug[1]": "Gyro Raw [Y]",
    "debug[2]": "Gyro Raw [Z]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DUAL_GYRO: {
    "debug[all]": "Debug Dual Gyro",
    "debug[0]": "Gyro 1 Filtered [roll]",
    "debug[1]": "Gyro 1 Filtered [pitch]",
    "debug[2]": "Gyro 2 Filtered [roll]",
    "debug[3]": "Gyro 2 Filtered [pitch]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DUAL_GYRO_RAW: {
    "debug[all]": "Debug Dual Gyro Raw",
    "debug[0]": "Gyro 1 Raw [roll]",
    "debug[1]": "Gyro 1 Raw [pitch]",
    "debug[2]": "Gyro 2 Raw [roll]",
    "debug[3]": "Gyro 2 Raw [pitch]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DUAL_GYRO_COMBINED: {
    "debug[all]": "Debug Dual Combined",
    "debug[0]": "Not Used",
    "debug[1]": "Gyro Filtered [roll]",
    "debug[2]": "Gyro Filtered [pitch]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DUAL_GYRO_DIFF: {
    "debug[all]": "Debug Dual Gyro Diff",
    "debug[0]": "Gyro Diff [roll]",
    "debug[1]": "Gyro Diff [pitch]",
    "debug[2]": "Gyro Diff [yaw]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  MAX7456_SIGNAL: {
    "debug[all]": "Max7456 Signal",
    "debug[0]": "Mode Reg",
    "debug[1]": "Sense",
    "debug[2]": "ReInit",
    "debug[3]": "Rows",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  MAX7456_SPICLOCK: {
    "debug[all]": "Max7456 SPI Clock",
    "debug[0]": "Overclock",
    "debug[1]": "DevType",
    "debug[2]": "Divisor",
    "debug[3]": "not used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  SBUS: {
    "debug[all]": "SBus Rx",
    "debug[0]": "Frame Flags",
    "debug[1]": "State Flags",
    "debug[2]": "Frame Time",
    "debug[3]": "not used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  FPORT: {
    "debug[all]": "FPort Rx",
    "debug[0]": "Frame Interval",
    "debug[1]": "Frame Errors",
    "debug[2]": "Last Error",
    "debug[3]": "Telemetry Interval",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RANGEFINDER: {
    "debug[all]": "Rangefinder",
    "debug[0]": "not used",
    "debug[1]": "Raw Altitude",
    "debug[2]": "Calc Altituded",
    "debug[3]": "SNR",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RANGEFINDER_QUALITY: {
    "debug[all]": "Rangefinder Quality",
    "debug[0]": "Raw Altitude",
    "debug[1]": "SNR Threshold Reached",
    "debug[2]": "Dyn Distance Threshold",
    "debug[3]": "Is Surface Altitude Valid",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  LIDAR_TF: {
    "debug[all]": "Lidar TF",
    "debug[0]": "Distance",
    "debug[1]": "Strength",
    "debug[2]": "TF Frame (4)",
    "debug[3]": "TF Frame (5)",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ADC_INTERNAL: {
    "debug[all]": "ADC Internal",
    "debug[0]": "Core Temp",
    "debug[1]": "VRef Internal Sample",
    "debug[2]": "Temp Sensor Sample",
    "debug[3]": "Vref mV",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RUNAWAY_TAKEOFF: {
    "debug[all]": "Runaway Takeoff",
    "debug[0]": "Enabled",
    "debug[1]": "Activating Delay",
    "debug[2]": "Deactivating Delay",
    "debug[3]": "Deactivating Time",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  CURRENT_SENSOR: {
    "debug[all]": "Current Sensor",
    "debug[0]": "milliVolts",
    "debug[1]": "centiAmps",
    "debug[2]": "Amps Latest",
    "debug[3]": "mAh Drawn",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  USB: {
    "debug[all]": "USB",
    "debug[0]": "Cable In",
    "debug[1]": "VCP Connected",
    "debug[2]": "not used",
    "debug[3]": "not used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  "SMART AUDIO": {
    "debug[all]": "Smart Audio VTx",
    "debug[0]": "Device + Version",
    "debug[1]": "Channel",
    "debug[2]": "Frequency",
    "debug[3]": "Power",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RTH: {
    "debug[all]": "RTH",
    "debug[0]": "Rescue Throttle",
    "debug[1]": "Rescue Angle",
    "debug[2]": "Altitude Adjustment",
    "debug[3]": "Rescue State",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ITERM_RELAX: {
    "debug[all]": "I-term Relax",
    "debug[0]": "Setpoint HPF [roll]",
    "debug[1]": "I Relax Factor [roll]",
    "debug[2]": "Relaxed I Error [roll]",
    "debug[3]": "Axis Error [roll]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ACRO_TRAINER: {
    "debug[all]": "Acro Trainer (a_t_axis)",
    "debug[0]": "Current Angle * 10 [deg]",
    "debug[1]": "Axis State",
    "debug[2]": "Correction amount",
    "debug[3]": "Projected Angle * 10 [deg]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RC_SMOOTHING: {
    "debug[all]": "Debug RC Smoothing",
    "debug[0]": "Raw RC Command",
    "debug[1]": "Raw RC Derivative",
    "debug[2]": "Smoothed RC Derivative",
    "debug[3]": "RX Refresh Rate",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RX_SIGNAL_LOSS: {
    "debug[all]": "Rx Signal Loss",
    "debug[0]": "Signal Received",
    "debug[1]": "Failsafe",
    "debug[2]": "Not used",
    "debug[3]": "Throttle",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RC_SMOOTHING_RATE: {
    "debug[all]": "Debug RC Smoothing Rate",
    "debug[0]": "Current RX Refresh Rate",
    "debug[1]": "Training Step Count",
    "debug[2]": "Average RX Refresh Rate",
    "debug[3]": "Sampling State",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  ANTI_GRAVITY: {
    "debug[all]": "I-term Relax",
    "debug[0]": "Base I gain * 1000",
    "debug[1]": "Final I gain * 1000",
    "debug[2]": "P gain [roll] * 1000",
    "debug[3]": "P gain [pitch] * 1000",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DYN_LPF: {
    "debug[all]": "Debug Dyn LPF",
    "debug[0]": "Gyro Scaled [dbg-axis]",
    "debug[1]": "Notch Center [roll]",
    "debug[2]": "Lowpass Cutoff",
    "debug[3]": "Gyro Pre-Dyn [dbg-axis]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DSHOT_RPM_TELEMETRY: {
    "debug[all]": "DShot Telemetry RPM",
    "debug[0]": "Motor 1 - DShot",
    "debug[1]": "Motor 2 - DShot",
    "debug[2]": "Motor 3 - DShot",
    "debug[3]": "Motor 4 - DShot",
    "debug[4]": "Motor 5 - DShot",
    "debug[5]": "Motor 6 - DShot",
    "debug[6]": "Motor 7 - DShot",
    "debug[7]": "Motor 8 - DShot"
  },
  RPM_FILTER: {
    "debug[all]": "RPM Filter",
    "debug[0]": "Motor 1 - rpmFilter",
    "debug[1]": "Motor 2 - rpmFilter",
    "debug[2]": "Motor 3 - rpmFilter",
    "debug[3]": "Motor 4 - rpmFilter",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  D_MAX: {
    "debug[all]": "D_MAX",
    "debug[0]": "Gyro Factor [roll]",
    "debug[1]": "Setpoint Factor [roll]",
    "debug[2]": "Actual D [roll]",
    "debug[3]": "Actual D [pitch]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  AC_CORRECTION: {
    "debug[all]": "AC Correction",
    "debug[0]": "AC Correction [roll]",
    "debug[1]": "AC Correction [pitch]",
    "debug[2]": "AC Correction [yaw]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  AC_ERROR: {
    "debug[all]": "AC Error",
    "debug[0]": "AC Error [roll]",
    "debug[1]": "AC Error [pitch]",
    "debug[2]": "AC Error [yaw]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DUAL_GYRO_SCALED: {
    "debug[all]": "Dual Gyro Scaled",
    "debug[0]": "Gyro 1 [roll]",
    "debug[1]": "Gyro 1 [pitch]",
    "debug[2]": "Gyro 2 [roll]",
    "debug[3]": "Gyro 2 [pitch]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DSHOT_RPM_ERRORS: {
    "debug[all]": "DSHOT RPM Error",
    "debug[0]": "DSHOT RPM Error [1]",
    "debug[1]": "DSHOT RPM Error [2]",
    "debug[2]": "DSHOT RPM Error [3]",
    "debug[3]": "DSHOT RPM Error [4]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  CRSF_LINK_STATISTICS_UPLINK: {
    "debug[all]": "CRSF Stats Uplink",
    "debug[0]": "Uplink RSSI 1",
    "debug[1]": "Uplink RSSI 2",
    "debug[2]": "Uplink Link Quality",
    "debug[3]": "RF Mode",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  CRSF_LINK_STATISTICS_PWR: {
    "debug[all]": "CRSF Stats Power",
    "debug[0]": "Antenna",
    "debug[1]": "SNR",
    "debug[2]": "TX Power",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  CRSF_LINK_STATISTICS_DOWN: {
    "debug[all]": "CRSF Stats Downlink",
    "debug[0]": "Downlink RSSI",
    "debug[1]": "Downlink Link Quality",
    "debug[2]": "Downlink SNR",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  BARO: {
    "debug[all]": "Debug Barometer",
    "debug[0]": "Baro State",
    "debug[1]": "Baro Temperature",
    "debug[2]": "Baro Pressure",
    "debug[3]": "Baro Pressure Sum",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GPS_RESCUE_THROTTLE_PID: {
    "debug[all]": "GPS Rescue Throttle PID",
    "debug[0]": "Throttle P",
    "debug[1]": "Throttle I",
    "debug[2]": "Throttle D",
    "debug[3]": "Z Velocity",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  DYN_IDLE: {
    "debug[all]": "Dyn Idle",
    "debug[0]": "Motor Range Min Inc",
    "debug[1]": "Target RPS Change Rate",
    "debug[2]": "Error",
    "debug[3]": "Min RPM",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  FF_LIMIT: {
    "debug[all]": "FF Limit",
    "debug[0]": "FF input [roll]",
    "debug[1]": "FF input [pitch]",
    "debug[2]": "FF limited [roll]",
    "debug[3]": "Not Used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  FF_INTERPOLATED: {
    "debug[all]": "FF Interpolated [roll]",
    "debug[0]": "Setpoint Delta Impl [roll]",
    "debug[1]": "Boost amount [roll]",
    "debug[2]": "Boost amount, clipped [roll]",
    "debug[3]": "Clip amount [roll]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  BLACKBOX_OUTPUT: {
    "debug[all]": "Blackbox Output",
    "debug[0]": "Blackbox Rate",
    "debug[1]": "Blackbox Max Rate",
    "debug[2]": "Dropouts",
    "debug[3]": "Tx Bytes Free",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GYRO_SAMPLE: {
    "debug[all]": "Gyro Sample",
    "debug[0]": "Before downsampling",
    "debug[1]": "After downsampling",
    "debug[2]": "After RPM",
    "debug[3]": "After all but Dyn Notch",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RX_TIMING: {
    "debug[all]": "Receiver Timing (us)",
    "debug[0]": "Frame Delta",
    "debug[1]": "Frame Age",
    "debug[2]": "not used",
    "debug[3]": "not used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  D_LPF: {
    "debug[all]": "D-Term [D_LPF]",
    "debug[0]": "Unfiltered D [roll]",
    "debug[1]": "Unfiltered D [pitch]",
    "debug[2]": "Filtered, with DMax [roll]",
    "debug[3]": "Filtered, with DMax [pitch]",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  VTX_TRAMP: {
    "debug[all]": "Tramp VTx",
    "debug[0]": "Status",
    "debug[1]": "Reply Code",
    "debug[2]": "Pit Mode",
    "debug[3]": "Retry Count",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GHST: {
    "debug[all]": "Ghost Rx",
    "debug[0]": "CRC Error Count",
    "debug[1]": "Unknown Frame Count",
    "debug[2]": "RSSI",
    "debug[3]": "Link Quality",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GHST_MSP: {
    "debug[all]": "Ghost MSP",
    "debug[0]": "MSP Frame Count",
    "debug[1]": "MSP Frame Counter",
    "debug[2]": "Not used",
    "debug[3]": "Not used",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  SCHEDULER_DETERMINISM: {
    "debug[all]": "Scheduler Determinism",
    "debug[0]": "Cycle Start time",
    "debug[1]": "ID of Late Task",
    "debug[2]": "Task Delay Time",
    "debug[3]": "Gyro Clock Skew",
    "debug[4]": "Minimum Gyro period in 100th of a us",
    "debug[5]": "Maximum Gyro period in 100th of a us",
    "debug[6]": "Span of Gyro period in 100th of a us",
    "debug[7]": "Gyro cycle deviation in 100th of a us"
  },
  TIMING_ACCURACY: {
    "debug[all]": "Timing Accuracy",
    "debug[0]": "CPU Busy",
    "debug[1]": "Late Tasks per second",
    "debug[2]": "Total delay in last second",
    "debug[3]": "Total Tasks per second",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RX_EXPRESSLRS_SPI: {
    "debug[all]": "ExpressLRS SPI Rx",
    "debug[0]": "Lost Connection Count",
    "debug[1]": "RSSI",
    "debug[2]": "SNR",
    "debug[3]": "Uplink LQ",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RX_EXPRESSLRS_PHASELOCK: {
    "debug[all]": "ExpressLRS SPI Phaselock",
    "debug[0]": "Phase offset",
    "debug[1]": "Filtered phase offset",
    "debug[2]": "Frequency Offset",
    "debug[3]": "Phase Shift",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  RX_STATE_TIME: {
    "debug[all]": "Rx State Time",
    "debug[0]": "Time 0",
    "debug[1]": "Time 1",
    "debug[2]": "Time 2",
    "debug[3]": "Time 3",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GPS_RESCUE_VELOCITY: {
    "debug[all]": "GPS Rescue Velocity",
    "debug[0]": "Velocity P",
    "debug[1]": "Velocity D",
    "debug[2]": "Velocity to Home",
    "debug[3]": "Target Velocity",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GPS_RESCUE_HEADING: {
    "debug[all]": "GPS Rescue Heading",
    "debug[0]": "Ground Speed",
    "debug[1]": "GPS Heading",
    "debug[2]": "IMU Attitude",
    "debug[3]": "Angle to home",
    "debug[4]": "magYaw",
    "debug[5]": "Roll MixAtt",
    "debug[6]": "Roll Added",
    "debug[7]": "Rescue Yaw Rate"
  },
  GPS_RESCUE_TRACKING: {
    "debug[all]": "GPS Rescue Tracking",
    "debug[0]": "Velocity to home",
    "debug[1]": "Target velocity",
    "debug[2]": "Altitude",
    "debug[3]": "Target altitude",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GPS_CONNECTION: {
    "debug[all]": "GPS Connection",
    "debug[0]": "Nav Model",
    "debug[1]": "GPS Nav interval",
    "debug[2]": "Task timer",
    "debug[3]": "Baud Rate / FC interval",
    "debug[4]": "State*100 +SubState",
    "debug[5]": "ExecuteTime",
    "debug[6]": "Ack State",
    "debug[7]": "Rx buffer size"
  },
  ATTITUDE: {
    "debug[all]": "Attitude",
    "debug[0]": "IMU Gain",
    "debug[1]": "EZ_EF",
    "debug[2]": "GroundSpeedError",
    "debug[3]": "VelocityFactor"
  },
  VTX_MSP: {
    "debug[all]": "VTX MSP",
    "debug[0]": "packetCounter",
    "debug[1]": "isCrsfPortConfig",
    "debug[2]": "isLowPowerDisarmed",
    "debug[3]": "mspTelemetryDescriptor",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  GPS_DOP: {
    "debug[all]": "GPS Dilution of Precision",
    "debug[0]": "Number of Satellites",
    "debug[1]": "pDOP (positional - 3D)",
    "debug[2]": "hDOP (horizontal - 2D)",
    "debug[3]": "vDOP (vertical - 1D)",
    "debug[4]": "Not Used",
    "debug[5]": "Not Used",
    "debug[6]": "Not Used",
    "debug[7]": "Not Used"
  },
  FAILSAFE: {
    "debug[all]": "Failsafe",
    "debug[0]": "Failsafe Phase switch",
    "debug[1]": "Failsafe State",
    "debug[2]": "Receiving data from Rx",
    "debug[3]": "Failsafe Phase"
  },
  GYRO_CALIBRATION: {
    "debug[all]": "Gyro Calibration",
    "debug[0]": "Gyro Calibration X",
    "debug[1]": "Gyro Calibration Y",
    "debug[2]": "Gyro Calibration Z",
    "debug[3]": "Calibration Cycles remaining"
  },
  ANGLE_MODE: {
    "debug[all]": "Angle Mode",
    "debug[0]": "Target Angle",
    "debug[1]": "Error P correction",
    "debug[2]": "Feedforward correction",
    "debug[3]": "Angle Achieved"
  },
  ANGLE_TARGET: {
    "debug[all]": "Angle Target",
    "debug[0]": "Angle Target",
    "debug[1]": "Sin Angle",
    "debug[2]": "Current PID Setpoint",
    "debug[3]": "Angle Current"
  },
  CURRENT_ANGLE: {
    "debug[all]": "Current Angle",
    "debug[0]": "Current Angle X",
    "debug[1]": "Current Angle Y",
    "debug[2]": "Current Angle Z"
  },
  DSHOT_TELEMETRY_COUNTS: {
    "debug[all]": "DShot Telemetry Counts",
    "debug[0]": "DShot Telemetry Debug[0] + 1",
    "debug[1]": "DShot Telemetry Debug[1] + 1",
    "debug[2]": "DShot Telemetry Debug[2] + 1",
    "debug[3]": "Preamble Skip"
  },
  RPM_LIMIT: {
    "debug[all]": "RPM Limit",
    "debug[0]": "Average RPM",
    "debug[1]": "Average RPM (unsmoothed)",
    "debug[2]": "RPM Limit throttle scale",
    "debug[3]": "Throttle",
    "debug[4]": "Error",
    "debug[5]": "Proportional",
    "debug[6]": "Integral",
    "debug[7]": "Derivative"
  },
  RC_STATS: {
    "debug[all]": "RC Stats",
    "debug[0]": "Average Throttle"
  },
  MAG_CALIB: {
    "debug[all]": "Mag Calibration",
    "debug[0]": "Mag X",
    "debug[1]": "Mag Y",
    "debug[2]": "Mag Z",
    "debug[3]": "Field Strength",
    "debug[4]": "Estimated Mag Bias X",
    "debug[5]": "Estimated Mag Bias Y",
    "debug[6]": "Estimated Mag Bias Z",
    "debug[7]": "Lambda"
  },
  MAG_TASK_RATE: {
    "debug[all]": "Mag Task Rate",
    "debug[0]": "Task Rate (Hz)",
    "debug[1]": "Actual Data Rate (Hz)",
    "debug[2]": "Data Interval (Us)",
    "debug[3]": "Execute Time (Us)",
    "debug[4]": "Bus Busy",
    "debug[5]": "Read State",
    "debug[6]": "Task Time (Us)"
  },
  EZLANDING: {
    "debug[all]": "EZ Landing",
    "debug[0]": "EZ Land Factor",
    "debug[1]": "Adjusted Throttle",
    "debug[2]": "Upper Limit",
    "debug[3]": "EZ Land Limit",
    "debug[4]": "Stick Limit",
    "debug[5]": "Speed Limit"
  },
  MAVLINK_TELEMETRY: {
    "debug[all]": "MAVLink telemetry",
    "debug[0]": "Should send telemetry",
    "debug[1]": "Actual free TX buffers space",
    "debug[2]": "Status counter",
    "debug[3]": "RC chan. counter",
    "debug[4]": "GPS pos. counter",
    "debug[5]": "Attitude (ex.1) counter",
    "debug[6]": "Heartbeat (ex.2) counter",
    "debug[7]": "Battery (ex.3) counter"
  }
};
var DEBUG_FRIENDLY_FIELD_NAMES = null;
FlightLogFieldPresenter.adjustDebugDefsList = function(firmwareType, firmwareVersion) {
  DEBUG_FRIENDLY_FIELD_NAMES = { ...DEBUG_FRIENDLY_FIELD_NAMES_INITIAL };
  if (firmwareType === FIRMWARE_TYPE_BETAFLIGHT) {
    if (import_semver3.default.gte(firmwareVersion, "4.1.0")) {
      DEBUG_FRIENDLY_FIELD_NAMES.FF_INTERPOLATED = {
        "debug[all]": "Feedforward [roll]",
        "debug[0]": "Setpoint Delta [roll]",
        "debug[1]": "Boost [roll]",
        "debug[2]": "Boost, clipped [roll]",
        "debug[3]": "Duplicate Counter [roll]",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.FF_LIMIT = {
        "debug[all]": "Feedforward Limit [roll]",
        "debug[0]": "FF limit input [roll]",
        "debug[1]": "FF limit input [pitch]",
        "debug[2]": "FF limited [roll]",
        "debug[3]": "Not Used",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
    }
    if (import_semver3.default.gte(firmwareVersion, "4.2.0")) {
      DEBUG_FRIENDLY_FIELD_NAMES.FF_INTERPOLATED = {
        "debug[all]": "Feedforward [roll]",
        "debug[0]": "Setpoint Delta [roll]",
        "debug[1]": "Acceleration [roll]",
        "debug[2]": "Acceleration, clipped [roll]",
        "debug[3]": "Duplicate Counter [roll]",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
    }
    if (import_semver3.default.gte(firmwareVersion, "4.3.0")) {
      DEBUG_FRIENDLY_FIELD_NAMES.FEEDFORWARD = {
        "debug[all]": "Feedforward [roll]",
        "debug[0]": "Setpoint, un-smoothed [roll]",
        "debug[1]": "Delta, smoothed [roll]",
        "debug[2]": "Boost, smoothed [roll]",
        "debug[3]": "rcCommand Delta [roll]",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.FEEDFORWARD_LIMIT = {
        "debug[all]": "Feedforward Limit [roll]",
        "debug[0]": "Feedforward input [roll]",
        "debug[1]": "Feedforward input [pitch]",
        "debug[2]": "Feedforward limited [roll]",
        "debug[3]": "Not Used",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.DYN_IDLE = {
        "debug[all]": "Dyn Idle",
        "debug[0]": "Dyn Idle P [roll]",
        "debug[1]": "Dyn Idle I [roll]",
        "debug[2]": "Dyn Idle D [roll]",
        "debug[3]": "Min RPM",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.FFT = {
        "debug[all]": "Debug FFT",
        "debug[0]": "Gyro Pre Dyn Notch [dbg-axis]",
        "debug[1]": "Gyro Post Dyn Notch [dbg-axis]",
        "debug[2]": "Gyro Downsampled [dbg-axis]",
        "debug[3]": "Not used",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.FFT_TIME = {
        "debug[all]": "Debug FFT TIME",
        "debug[0]": "Active calc step",
        "debug[1]": "Step duration",
        "debug[2]": "Not used",
        "debug[3]": "Not used",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.FFT_FREQ = {
        "debug[all]": "Debug FFT FREQ",
        "debug[0]": "Notch 1 Center Freq [dbg-axis]",
        "debug[1]": "Notch 2 Center Freq [dbg-axis]",
        "debug[2]": "Notch 3 Center Freq [dbg-axis]",
        "debug[3]": "Gyro Pre Dyn Notch [dbg-axis]",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.GPS_RESCUE_THROTTLE_PID = {
        "debug[all]": "GPS Rescue Throttle PID",
        "debug[0]": "Throttle P",
        "debug[1]": "Throttle D",
        "debug[2]": "Altitude",
        "debug[3]": "Target Altitude",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
    }
    if (import_semver3.default.gte(firmwareVersion, "4.4.0")) {
      DEBUG_FRIENDLY_FIELD_NAMES.BARO = {
        "debug[all]": "Debug Barometer",
        "debug[0]": "Baro State",
        "debug[1]": "Baro Pressure",
        "debug[2]": "Baro Temperature",
        "debug[3]": "Baro Altitude",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.RTH = {
        "debug[all]": "RTH Rescue codes",
        "debug[0]": "Pitch angle, deg",
        "debug[1]": "Rescue Phase",
        "debug[2]": "Failure code",
        "debug[3]": "Failure timers",
        "debug[4]": "Not Used",
        "debug[5]": "Not Used",
        "debug[6]": "Not Used",
        "debug[7]": "Not Used"
      };
    }
    if (import_semver3.default.gte(firmwareVersion, "4.5.0")) {
      DEBUG_FRIENDLY_FIELD_NAMES.ATTITUDE = {
        "debug[all]": "Attitude",
        "debug[0]": "Roll angle",
        "debug[1]": "Pitch angle",
        "debug[2]": "Ground speed factor",
        "debug[3]": "Heading error",
        "debug[4]": "Velocity to home",
        "debug[5]": "Ground speed error ratio",
        "debug[6]": "Pitch forward angle",
        "debug[7]": "dcmKp gain"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.GPS_RESCUE_THROTTLE_PID = {
        "debug[all]": "GPS Rescue throttle PID",
        "debug[0]": "Throttle P",
        "debug[1]": "Throttle D",
        "debug[2]": "Altitude",
        "debug[3]": "Target altitude",
        "debug[4]": "Throttle I",
        "debug[5]": "Tilt adjustment",
        "debug[6]": "Throttle D before lp smoothing",
        "debug[7]": "Throttle adjustment"
      };
    }
    if (import_semver3.default.gte(firmwareVersion, "2025.12.0")) {
      DEBUG_FRIENDLY_FIELD_NAMES.FFT_FREQ = {
        "debug[all]": "Debug FFT FREQ",
        "debug[0]": "Gyro Pre Dyn Notch [dbg-axis]",
        "debug[1]": "Notch 1 Center Freq [dbg-axis]",
        "debug[2]": "Notch 2 Center Freq [dbg-axis]",
        "debug[3]": "Notch 3 Center Freq [dbg-axis]",
        "debug[4]": "Notch 4 Center Freq [dbg-axis]",
        "debug[5]": "Notch 5 Center Freq [dbg-axis]",
        "debug[6]": "Notch 6 Center Freq [dbg-axis]",
        "debug[7]": "Notch 7 Center Freq [dbg-axis]"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.AUTOPILOT_ALTITUDE = {
        "debug[all]": "Autopilot Altitude",
        "debug[0]": "Autopilot Throttle",
        "debug[1]": "Tilt Multiplier",
        "debug[2]": "Zero Altitude cm",
        "debug[3]": "Altitude cm",
        "debug[4]": "Altitude P",
        "debug[5]": "Altitude I",
        "debug[6]": "Altitude D",
        "debug[7]": "Altitude F"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.TPA = {
        "debug[all]": "TPA",
        "debug[0]": "TPA Factor",
        "debug[1]": "TPA Attitude Roll (Wing)",
        "debug[2]": "TPA Attitude Pitch (Wing)",
        "debug[3]": "TPA Calculated Throttle (Wing)",
        "debug[4]": "TPA Speed (Wing)",
        "debug[5]": "TPA Argument (Wing)"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.S_TERM = {
        "debug[all]": "S Term",
        "debug[0]": "S Term [roll]",
        "debug[1]": "S Term [pitch]",
        "debug[2]": "S Term [yaw]"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.SPA = {
        "debug[all": "SPA",
        "debug[0]": "Setpoint PID Attenuation [roll]",
        "debug[1]": "Setpoint PID Attenuation [pitch]",
        "debug[2]": "Setpoint PID Attenuation [yaw]"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.TASK = {
        "debug[all]": "TASK",
        "debug[0]": "Value",
        "debug[1]": "Rate (Hz)",
        "debug[2]": "Max (us)",
        "debug[3]": "Average (us)",
        "debug[4]": "Estimated execution time (us)",
        "debug[5]": "Actual execution time (us)",
        "debug[6]": "Difference estimated vs actual",
        "debug[7]": "Late count"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.GIMBAL = {
        "debug[all]": "Gimbal",
        "debug[0]": "Headtracker Roll",
        "debug[1]": "Headtracker Pitch",
        "debug[2]": "Headtracker Yaw",
        "debug[3]": "Gimbal Roll",
        "debug[4]": "Gimbal Pitch",
        "debug[5]": "Gimbal Yaw"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.WING_SETPOINT = {
        "debug[all]": "Wing Setpoint",
        "debug[0]": "Current Setpoint [roll]",
        "debug[1]": "Adjusted Setpoint [roll]",
        "debug[2]": "Current Setpoint [pitch]",
        "debug[3]": "Adjusted Setpoint [pitch]",
        "debug[4]": "Current Setpoint [yaw]",
        "debug[5]": "Adjusted Setpoint [yaw]"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.OPTICALFLOW = {
        "debug[all]": "Optical Flow",
        "debug[0]": "Quality",
        "debug[1]": "Raw flow rates X",
        "debug[2]": "Raw flow rates Y",
        "debug[3]": "Processed flow rates X",
        "debug[4]": "Processed flow rates Y",
        "debug[5]": "Delta time"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.MULTI_GYRO_RAW = {
        "debug[all]": "Debug Multi Gyro Raw",
        "debug[0]": "Gyro 1 Raw [roll]",
        "debug[1]": "Gyro 1 Raw [pitch]",
        "debug[2]": "Gyro 2 Raw [roll]",
        "debug[3]": "Gyro 2 Raw [pitch]",
        "debug[4]": "Gyro 3 Raw [roll]",
        "debug[5]": "Gyro 3 Raw [pitch]",
        "debug[6]": "Gyro 4 Raw [roll]",
        "debug[7]": "Gyro 4 Raw [pitch]"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.MULTI_GYRO_DIFF = {
        "debug[all]": "Debug Multi Gyro Diff",
        "debug[0]": "Gyro 1 Diff [roll]",
        "debug[1]": "Gyro 1 Diff [pitch]",
        "debug[2]": "Gyro 2 Diff [roll]",
        "debug[3]": "Gyro 2 Diff [pitch]",
        "debug[4]": "Gyro 3 Diff [roll]",
        "debug[5]": "Gyro 3 Diff [pitch]",
        "debug[6]": "Gyro 4 Diff [roll]",
        "debug[7]": "Gyro 4 Diff [pitch]"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.MULTI_GYRO_SCALED = {
        "debug[all]": "Multi Gyro Scaled",
        "debug[0]": "Gyro 1 [roll]",
        "debug[1]": "Gyro 1 [pitch]",
        "debug[2]": "Gyro 2 [roll]",
        "debug[3]": "Gyro 2 [pitch]",
        "debug[4]": "Gyro 3 [roll]",
        "debug[5]": "Gyro 3 [pitch]",
        "debug[6]": "Gyro 4 [roll]",
        "debug[7]": "Gyro 4 [pitch]"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.AUTOPILOT_POSITION = {
        "debug[all]": "Autopilot Position",
        "debug[0]": "Distance",
        "debug[1]": "GPS Distance",
        "debug[2]": "PID Sum EF",
        "debug[3]": "Angle",
        "debug[4]": "pidP",
        "debug[5]": "pidI",
        "debug[6]": "pidD",
        "debug[7]": "pidA"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.FEEDFORWARD = {
        "debug[all]": "Feedforward [debug_axis]",
        "debug[0]": "Setpoint, un-smoothed",
        "debug[1]": "Delta, smoothed",
        "debug[2]": "Boost, smoothed",
        "debug[3]": "rcCommand Delta",
        "debug[4]": "Jitter Attenuator",
        "debug[5]": "Duplicate Flag",
        "debug[6]": "Yaw FF BaseAmt",
        "debug[7]": "Yaw FF HoldAmt"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.FEEDFORWARD_LIMIT = {
        "debug[all]": "Feedforward Limit",
        "debug[0]": "Jitter Attenuator",
        "debug[1]": "MaxRcRate [debugAxis]",
        "debug[2]": "Setpoint",
        "debug[3]": "Feedforward",
        "debug[4]": "Setpoint Speed",
        "debug[5]": "Setpoint Speed Smoothed",
        "debug[6]": "FF PT1K",
        "debug[7]": "Rx Rate"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.RX_TIMING = {
        "debug[all]": "Receiver Timing",
        "debug[0]": "Frame Interval",
        "debug[1]": "Frame TimeStamp",
        "debug[2]": "Is Rate Valid",
        "debug[3]": "Interval Constrained",
        "debug[4]": "Rx Rate",
        "debug[5]": "Smoothed Rx Rate",
        "debug[6]": "LQ Percent",
        "debug[7]": "Is Receiving Signal"
      };
      DEBUG_FRIENDLY_FIELD_NAMES.RC_SMOOTHING = {
        "debug[all]": "Debug RC Smoothing",
        "debug[0]": "Rx Rate Current",
        "debug[1]": "Rx Rate For Cutoffs",
        "debug[2]": "Cutoff Hz",
        "debug[3]": "Throttle Cutoff Hz",
        "debug[4]": "FF Smoothing PT1K",
        "debug[5]": "Smoothed Rx Rate",
        "debug[6]": "Outlier Count",
        "debug[7]": "Valid Count"
      };
    }
    if (import_semver3.default.gte(firmwareVersion, "2026.6.0")) {
      DEBUG_FRIENDLY_FIELD_NAMES.GYRO_SAMPLE = {
        ...DEBUG_FRIENDLY_FIELD_NAMES.GYRO_SAMPLE,
        "debug[4]": "Avg System Load %"
      };
    }
  }
};
FlightLogFieldPresenter.presentFlags = function(flags, flagNames) {
  let printedFlag = false, i = 0, result = "";
  while (flags > 0) {
    if ((flags & 1) !== 0) {
      if (printedFlag) {
        result += "|";
      } else {
        printedFlag = true;
      }
      result += flagNames[i];
    }
    flags >>= 1;
    i++;
  }
  if (printedFlag) {
    return result;
  } else {
    return "0";
  }
};
FlightLogFieldPresenter.presentChangeEvent = function presentChangeEvent(flags, lastFlags, flagNames) {
  let eventState = "";
  let found = false;
  const maxModeNumber = 32;
  let modesCount = flagNames.length;
  if (modesCount > maxModeNumber) {
    modesCount = maxModeNumber;
  }
  for (let i = 0; i < modesCount; i++) {
    if (1 << i & (flags ^ lastFlags)) {
      eventState += `${found ? "|" : ""}${flagNames[i]} ${1 << i & flags ? "ON" : "OFF"}`;
      found = true;
    }
  }
  if (!found) {
    eventState += " | ACRO";
  }
  return eventState;
};
FlightLogFieldPresenter.presentEnum = function presentEnum(value, enumNames) {
  if (enumNames[value] === void 0) {
    return value;
  }
  return enumNames[value];
};
FlightLogFieldPresenter.decodeCorrectAltitude = function(altitude, altitudeUnits) {
  switch (altitudeUnits) {
    case 1:
      return `${altitude.toFixed(2)} m`;
    case 2:
      return `${(altitude * 3.28).toFixed(2)} ft`;
  }
};
FlightLogFieldPresenter.decodeAltitudeLogToChart = function(altitude, altitudeUnits) {
  switch (altitudeUnits) {
    case 1:
      return altitude;
    case 2:
      return altitude * 3.28;
  }
};
FlightLogFieldPresenter.decodeFieldToFriendly = function(flightLog, fieldName, value, _currentFlightMode) {
  const { userSettings } = useSettingsStore();
  if (value === void 0) {
    return "";
  }
  const highResolutionScale = flightLog && flightLog.getSysConfig().blackbox_high_resolution > 0 ? 10 : 1;
  const highResolutionAddPrecision = flightLog && flightLog.getSysConfig().blackbox_high_resolution > 0 ? 1 : 0;
  switch (fieldName) {
    case "time":
      return formatTime(value / 1e3, true);
    case "gyroADC[0]":
    case "gyroADC[1]":
    case "gyroADC[2]":
    case "gyroUnfilt[0]":
    case "gyroUnfilt[1]":
    case "gyroUnfilt[2]":
      return `${flightLog.gyroRawToDegreesPerSecond(value / highResolutionScale).toFixed(highResolutionAddPrecision)} \xB0/s`;
    case "gyroADCs[0]":
    case "gyroADCs[1]":
    case "gyroADCs[2]":
      return `${value.toFixed(0)} \xB0/s`;
    case "axisError[0]":
    case "axisError[1]":
    case "axisError[2]":
      return `${(value / highResolutionScale).toFixed(
        highResolutionAddPrecision
      )} \xB0/s`;
    case "rcCommand[0]":
    case "rcCommand[1]":
    case "rcCommand[2]":
      return `${(value / highResolutionScale + 1500).toFixed(
        highResolutionAddPrecision
      )} us`;
    case "rcCommand[3]":
      return `${(value / highResolutionScale).toFixed(
        highResolutionAddPrecision
      )} us`;
    case "motor[0]":
    case "motor[1]":
    case "motor[2]":
    case "motor[3]":
    case "motor[4]":
    case "motor[5]":
    case "motor[6]":
    case "motor[7]":
      return `${flightLog.rcMotorRawToPctPhysical(value).toFixed(2)} %`;
    case "eRPM[0]":
    case "eRPM[1]":
    case "eRPM[2]":
    case "eRPM[3]":
    case "eRPM[4]":
    case "eRPM[5]":
    case "eRPM[6]":
    case "eRPM[7]": {
      const motor_poles = flightLog.getSysConfig()["motor_poles"];
      return `${(value * 200 / motor_poles).toFixed(0)} rpm / ${(value * 3.333 / motor_poles).toFixed(1)} hz`;
    }
    case "rcCommands[0]":
    case "rcCommands[1]":
    case "rcCommands[2]":
      return `${(value / highResolutionScale).toFixed(
        highResolutionAddPrecision
      )} \xB0/s`;
    case "rcCommands[3]":
      return `${value.toFixed(1)}%`;
    case "axisSum[0]":
    case "axisSum[1]":
    case "axisSum[2]":
    case "axisP[0]":
    case "axisP[1]":
    case "axisP[2]":
    case "axisI[0]":
    case "axisI[1]":
    case "axisI[2]":
    case "axisD[0]":
    case "axisD[1]":
    case "axisD[2]":
    case "axisF[0]":
    case "axisF[1]":
    case "axisF[2]":
    case "axisS[0]":
    case "axisS[1]":
    case "axisS[2]":
      return `${flightLog.getPIDPercentage(value).toFixed(1)} %`;
    case "accSmooth[0]":
    case "accSmooth[1]":
    case "accSmooth[2]":
      return `${flightLog.accRawToGs(value).toFixed(2 + highResolutionAddPrecision)} g`;
    case "vbatLatest":
      if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "4.0.0")) {
        return `${(value / 100).toFixed(2)}V, ${(value / 100 / flightLog.getNumCellsEstimate()).toFixed(
          2
        )} V/cell`;
      } else if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "3.1.0") || flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "2.0.0")) {
        return `${(value / 10).toFixed(2)}V, ${(value / 10 / flightLog.getNumCellsEstimate()).toFixed(
          2
        )} V/cell`;
      } else {
        return `${(flightLog.vbatADCToMillivolts(value) / 1e3).toFixed(2)}V, ${(flightLog.vbatADCToMillivolts(value) / 1e3 / flightLog.getNumCellsEstimate()).toFixed(2)} V/cell`;
      }
    case "amperageLatest":
      if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "3.1.7") || flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "2.0.0")) {
        return `${(value / 100).toFixed(2)}A, ${(value / 100 / flightLog.getNumMotors()).toFixed(2)} A/motor`;
      } else if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "3.1.0")) {
        return `${(value / 100).toFixed(2)}A, ${(value / 100 / flightLog.getNumMotors()).toFixed(2)} A/motor`;
      } else {
        return `${(flightLog.amperageADCToMillivolts(value) / 1e3).toFixed(2)}A, ${(flightLog.amperageADCToMillivolts(value) / 1e3 / flightLog.getNumMotors()).toFixed(2)} A/motor`;
      }
    case "heading[0]":
    case "heading[1]":
    case "heading[2]":
      return `${(value / Math.PI * 180).toFixed(1)}\xB0`;
    case "baroAlt":
      return FlightLogFieldPresenter.decodeCorrectAltitude(
        value / 100,
        userSettings.altitudeUnits
      );
    case "flightModeFlags":
      return FlightLogFieldPresenter.presentFlags(
        value,
        FLIGHT_LOG_FLIGHT_MODE_NAME
      );
    case "stateFlags":
      return FlightLogFieldPresenter.presentFlags(
        value,
        FLIGHT_LOG_FLIGHT_STATE_NAME
      );
    case "failsafePhase":
      return FlightLogFieldPresenter.presentEnum(
        value,
        FLIGHT_LOG_FAILSAFE_PHASE_NAME
      );
    case "features":
      return FlightLogFieldPresenter.presentEnum(value, FLIGHT_LOG_FEATURES);
    case "rssi":
      return `${(value / 1024 * 100).toFixed(2)} %`;
    //H Field G name:time,GPS_numSat,GPS_coord[0],GPS_coord[1],GPS_altitude,GPS_speed,GPS_ground_course
    case "GPS_numSat":
      return `${value}`;
    case "GPS_coord[0]":
    case "GPS_coord[1]":
      return `${(value / 1e7).toFixed(5)}`;
    case "GPS_altitude":
      return FlightLogFieldPresenter.decodeCorrectAltitude(
        value / 10,
        userSettings.altitudeUnits
      );
    case "GPS_speed":
      switch (userSettings.speedUnits) {
        case 1:
          return `${(value / 100).toFixed(2)} m/s`;
        case 2:
          return `${(value / 100 * 3.6).toFixed(2)} kph`;
        case 3:
          return `${(value / 100 * 2.2369).toFixed(2)} mph`;
        default:
          return `${(value / 100).toFixed(2)} m/s`;
      }
    case "GPS_ground_course":
      return `${(value / 10).toFixed(1)} \xB0`;
    case "GPS_velned[0]":
    case "GPS_velned[1]":
    case "GPS_velned[2]":
      return `${(value / 100).toFixed(1)} m/s`;
    case "gpsCartesianCoords[0]":
    case "gpsCartesianCoords[1]":
    case "gpsCartesianCoords[2]":
    case "gpsDistance":
      return `${value.toFixed(0)} m`;
    case "gpsHomeAzimuth":
    case "gpsTrajectoryTiltAngle":
      return `${value.toFixed(1)} \xB0`;
    case "magADC[0]":
    case "magADC[1]":
    case "magADC[2]":
      return `${(value / 10).toFixed(1)} \xB0`;
    case "debug[0]":
    case "debug[1]":
    case "debug[2]":
    case "debug[3]":
    case "debug[4]":
    case "debug[5]":
    case "debug[6]":
    case "debug[7]":
      return FlightLogFieldPresenter.decodeDebugFieldToFriendly(
        flightLog,
        fieldName,
        value
      );
    default:
      return value?.toFixed(0);
  }
};
FlightLogFieldPresenter.decodeDebugFieldToFriendly = function(flightLog, fieldName, value) {
  if (flightLog) {
    const debugModeName = DEBUG_MODE[flightLog.getSysConfig().debug_mode];
    switch (debugModeName) {
      case "NONE":
      case "AIRMODE":
      case "BARO":
        switch (fieldName) {
          case "debug[1]":
            return `${value.toFixed(0)} hPa`;
          case "debug[2]":
            return `${(value / 100).toFixed(2)} \xB0C`;
          case "debug[3]":
            return `${(value / 100).toFixed(2)} m`;
          default:
            return `${value.toFixed(0)}`;
        }
      case "VELOCITY":
      case "DFILTER":
        return "";
      case "CYCLETIME":
        switch (fieldName) {
          case "debug[1]":
            return `${value.toFixed(0)} %`;
          default:
            return `${value.toFixed(0)}\u03BCS`;
        }
      case "BATTERY":
        switch (fieldName) {
          case "debug[0]":
            return value.toFixed(0);
          default:
            return `${(value / 10).toFixed(1)} V`;
        }
      case "ACCELEROMETER":
        return `${flightLog.accRawToGs(value).toFixed(2)} g`;
      case "MIXER":
        return `${Math.round(flightLog.rcCommandRawToThrottle(value))} %`;
      case "PIDLOOP":
        return `${value.toFixed(0)} \u03BCS`;
      case "RC_INTERPOLATION":
        switch (fieldName) {
          case "debug[1]":
            return `${value.toFixed(0)} ms`;
          case "debug[3]":
            return `${value.toFixed(0)} \xB0/s`;
          default:
            return value.toFixed(0);
        }
      case "GYRO":
      case "GYRO_FILTERED":
      case "GYRO_SCALED":
      case "DUAL_GYRO":
      case "DUAL_GYRO_COMBINED":
      case "DUAL_GYRO_DIFF":
      case "DUAL_GYRO_RAW":
      case "MULTI_GYRO_DIFF":
      case "MULTI_GYRO_RAW":
      case "MULTI_GYRO_SCALED":
      case "NOTCH":
      case "GYRO_SAMPLE":
        if (fieldName === "debug[4]") {
          return `${value.toFixed(0)} %`;
        }
        return `${Math.round(flightLog.gyroRawToDegreesPerSecond(value))} \xB0/s`;
      case "ANGLERATE":
        return `${value.toFixed(0)} \xB0/s`;
      case "ESC_SENSOR":
        switch (fieldName) {
          case "debug[3]":
            return `${value.toFixed(0)} \u03BCS`;
          default:
            return value.toFixed(0);
        }
      case "SCHEDULER":
        return `${value.toFixed(0)} \u03BCS`;
      case "STACK":
        return value.toFixed(0);
      case "ESC_SENSOR_RPM":
        return `${value.toFixed(0)} rpm`;
      case "ESC_SENSOR_TMP":
        return `${value.toFixed(0)} \xB0C`;
      case "ALTITUDE":
        switch (fieldName) {
          case "debug[0]":
            return value.toFixed(0);
          case "debug[1]":
          // GPS Altitude cm
          case "debug[2]":
          // OSD Altitude cm
          case "debug[3]":
            return `${(value / 100).toFixed(2)} m`;
          default:
            return value.toFixed(0);
        }
      case "FFT":
        switch (fieldName) {
          case "debug[0]":
          // gyro pre dyn notch [for gyro debug axis]
          case "debug[1]":
          // gyro post dyn notch [for gyro debug axis]
          case "debug[2]":
            return `${Math.round(
              flightLog.gyroRawToDegreesPerSecond(value)
            )} \xB0/s`;
          // debug 3 = not used
          default:
            return value.toFixed(0);
        }
      case "FFT_TIME":
        switch (fieldName) {
          case "debug[0]":
            return FlightLogFieldPresenter.presentEnum(value, FFT_CALC_STEPS);
          case "debug[1]":
            return `${value.toFixed(0)} \u03BCs`;
          // debug 2 = not used
          // debug 3 = not used
          default:
            return value.toFixed(0);
        }
      case "FFT_FREQ":
        if (import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "2025.12.0")) {
          switch (fieldName) {
            case "debug[0]":
              return `${Math.round(flightLog.gyroRawToDegreesPerSecond(value))} \xB0/s`;
            default:
              return `${value.toFixed(0)} Hz`;
          }
        } else {
          switch (fieldName) {
            case "debug[3]":
              return `${Math.round(flightLog.gyroRawToDegreesPerSecond(value))} \xB0/s`;
            default:
              return `${value.toFixed(0)} Hz`;
          }
        }
      case "RTH":
        switch (fieldName) {
          // temporarily, perhaps
          //                        case 'debug[0]': // pitch angle +/-4000 means +/- 40 deg
          //                            return (value / 100).toFixed(1) + " °";
          default:
            return value.toFixed(0);
        }
      case "ITERM_RELAX":
        switch (fieldName) {
          case "debug[0]":
            return `${value.toFixed(0)} \xB0/s`;
          case "debug[1]":
            return `${value.toFixed(0)} %`;
          case "debug[3]":
            return `${(value / 10).toFixed(1)} \xB0`;
          default:
            return value.toFixed(0);
        }
      case "RC_SMOOTHING":
        switch (fieldName) {
          case "debug[0]":
          // current Rx Rate Hz
          case "debug[1]":
          // smoothed but stepped Rx Rate Hz
          case "debug[2]":
          // setpoint cutoff Hz
          case "debug[3]":
          // throttle cutoff Hz
          case "debug[5]":
            return `${value.toFixed(0)} Hz`;
          case "debug[4]":
            return `${(value / 1e3).toFixed(3)}`;
          // debug 6 is outlier count 0-3
          // debug 7 is valid count 0-3
          default:
            return value.toFixed(0);
        }
      case "RC_SMOOTHING_RATE":
        switch (fieldName) {
          case "debug[0]":
            return `${(value / 1e3).toFixed(2)} ms`;
          case "debug[2]":
            return `${value.toFixed(0)} Hz`;
          // case "debug[3]": // flag to update smoothing
          default:
            return value.toFixed(0);
        }
      case "DSHOT_RPM_TELEMETRY":
        return `${(value * 200 / flightLog.getSysConfig()["motor_poles"]).toFixed(0)} rpm / ${(value * 3.333 / flightLog.getSysConfig()["motor_poles"]).toFixed(0)} hz`;
      case "RPM_FILTER":
        return `${(value * 60).toFixed(0)}rpm / ${value.toFixed(0)} Hz`;
      case "D_MAX":
        switch (fieldName) {
          case "debug[0]":
          // roll gyro factor
          case "debug[1]":
            return `${value.toFixed(0)} %`;
          case "debug[2]":
          // roll actual D
          case "debug[3]":
            return (value / 10).toFixed(1);
          default:
            return value.toFixed(0);
        }
      case "DYN_LPF":
        switch (fieldName) {
          case "debug[0]":
          // gyro scaled [for selected axis]
          case "debug[3]":
            return `${Math.round(
              flightLog.gyroRawToDegreesPerSecond(value)
            )} \xB0/s`;
          default:
            return `${value.toFixed(0)} Hz`;
        }
      case "DYN_IDLE":
        switch (fieldName) {
          case "debug[3]":
            return `${value * 6} rpm / ${(value / 10).toFixed(0)} hz`;
          default:
            return value.toFixed(0);
        }
      case "AC_CORRECTION":
        return `${(value / 10).toFixed(1)} \xB0/s`;
      case "AC_ERROR":
        return `${(value / 10).toFixed(1)} \xB0`;
      case "RX_TIMING":
        switch (fieldName) {
          case "debug[0]":
          // Packet interval us/10
          case "debug[3]":
            return `${(value / 100).toFixed(2)} ms`;
          case "debug[1]":
            return `${(value / 10).toFixed(1)} ms`;
          case "debug[4]":
          // Rx Rate Hz
          case "debug[5]":
            return `${value.toFixed(0)} Hz`;
          case "debug[6]":
          // LQ Percent
          case "debug[2]":
          // isRateValid boolean
          case "debug[7]":
          // Is Receiving Signal boolean
          default:
            return value.toFixed(0);
        }
      case "GHST":
        switch (fieldName) {
          // debug 0 is CRC error count 0 to int16_t
          // debug 1 is unknown frame count 0 to int16_t
          // debug 2 is RSSI 0 to -128 -> 0 to 128
          case "debug[3]":
            return `${value.toFixed(0)} %`;
          default:
            return value.toFixed(0);
        }
      case "GHST_MSP":
        switch (fieldName) {
          // debug 0 is msp frame count
          // debug 1 is msp frame count
          // debug 2 and 3 not used
          default:
            return value.toFixed(0);
        }
      case "SCHEDULER_DETERMINISM":
        switch (fieldName) {
          case "debug[0]":
          // cycle time in us*10
          case "debug[2]":
          // task delay time in us*10
          case "debug[3]":
            return `${(value / 10).toFixed(1)} us`;
          // debug 1 is task ID of late task
          default:
            return value.toFixed(0);
        }
      case "TIMING_ACCURACY":
        switch (fieldName) {
          case "debug[0]":
            return `${value.toFixed(1)} %`;
          case "debug[2]":
            return `${(value / 10).toFixed(1)} us`;
          default:
            return value.toFixed(0);
        }
      case "RX_EXPRESSLRS_SPI":
        switch (fieldName) {
          case "debug[3]":
            return `${value.toFixed(1)} %`;
          // debug 0 = Lost connection count
          // debug 1 = RSSI
          // debug 2 = SNR
          default:
            return value.toFixed(0);
        }
      case "RX_EXPRESSLRS_PHASELOCK":
        switch (fieldName) {
          case "debug[2]":
            return `${value.toFixed(0)} ticks`;
          // debug 0 = Phase offset us
          // debug 1 = Filtered phase offset us
          // debug 3 = Pphase shift in us
          default:
            return `${value.toFixed(0)} us`;
        }
      case "GPS_RESCUE_THROTTLE_PID":
        switch (fieldName) {
          case "debug[0]":
          // Throttle P added uS
          case "debug[1]":
          // Throttle D added uS
          case "debug[4]":
          // Throttle I added uS
          case "debug[6]":
            return `${value.toFixed(0)} uS`;
          case "debug[2]":
          // current altitude in m
          case "debug[3]":
            return `${(value / 100).toFixed(1)} m`;
          default:
            return value.toFixed(0);
        }
      case "GPS_RESCUE_VELOCITY":
        switch (fieldName) {
          case "debug[0]":
          // Pitch P degrees * 100
          case "debug[1]":
            return `${(value / 100).toFixed(1)} \xB0`;
          case "debug[2]":
          // velocity to home cm/s
          case "debug[3]":
            return `${(value / 100).toFixed(1)} m/s`;
          default:
            return value.toFixed(0);
        }
      case "GPS_RESCUE_HEADING":
        switch (fieldName) {
          case "debug[0]":
            return `${(value / 100).toFixed(2)} m/s`;
          case "debug[1]":
          // GPS Ground course degrees * 10
          case "debug[2]":
          // Attitude in degrees * 10
          case "debug[3]":
          // Angle to home in degrees * 10
          case "debug[4]":
            return `${(value / 10).toFixed(1)} \xB0`;
          case "debug[6]":
            return `${(value / 100).toFixed(1)} \xB0`;
          case "debug[5]":
          // Roll Mix Att
          case "debug[7]":
          // Rescue Yaw Rate
          default:
            return value.toFixed(0);
        }
      case "GPS_RESCUE_TRACKING":
        switch (fieldName) {
          case "debug[0]":
          // velocity to home cm/s
          case "debug[1]":
            return `${(value / 100).toFixed(1)} m/s`;
          case "debug[2]":
          // altitude cm
          case "debug[3]":
            return `${(value / 100).toFixed(1)} m`;
          default:
            return value.toFixed(0);
        }
      case "GPS__CONNECTION":
        switch (fieldName) {
          case "debug[0]":
          // Flight model
          case "debug[1]":
          // GPS Nav packet interval
          case "debug[2]":
            return value.toFixed(0);
          case "debug[3]":
            return (value * 100).toFixed(0);
          case "debug[4]":
          // main state * 100 + subState
          case "debug[5]":
          // executeTimeUs
          case "debug[6]":
          // ack state
          case "debug[7]":
          // serial Rx buffer
          default:
            return value.toFixed(0);
        }
      case "ATTITUDE":
        switch (fieldName) {
          case "debug[0]":
          // Roll Angle
          case "debug[1]":
          // Pitch Angle
          case "debug[2]":
          // Ground speed factor
          case "debug[3]":
          // Heading error
          case "debug[4]":
          // Velocity to home
          case "debug[5]":
          // Ground speed error ratio
          case "debug[6]":
          // Pitch forward angle
          case "debug[7]":
          // dcmKp gain
          default:
            return value.toFixed(0);
        }
      case "VTX_MSP":
        switch (fieldName) {
          case "debug[0]":
          // packetCounter
          case "debug[1]":
          // isCrsfPortConfig
          case "debug[2]":
          // isLowPowerDisarmed
          case "debug[3]":
          // mspTelemetryDescriptor
          default:
            return value.toFixed(0);
        }
      case "GPS_DOP":
        switch (fieldName) {
          case "debug[0]":
            return value.toFixed(0);
          case "debug[1]":
          // pDOP (positional - 3D)
          case "debug[2]":
          // hDOP (horizontal - 2D)
          case "debug[3]":
          // vDOP (vertical - 1D)
          default:
            return (value / 100).toFixed(2);
        }
      case "FAILSAFE":
        return value.toFixed(0);
      case "GYRO_CALIBRATION":
        return value.toFixed(0);
      case "ANGLE_MODE":
        switch (fieldName) {
          case "debug[0]":
          // target angle
          case "debug[1]":
          // angle error
          case "debug[2]":
          // angle feedforward
          case "debug[3]":
            return `${(value / 10).toFixed(1)} \xB0`;
          default:
            return value.toFixed(0);
        }
      case "ANGLE_TARGET":
        return value.toFixed(0);
      case "CURRENT_ANGLE":
        return value.toFixed(0);
      case "DSHOT_TELEMETRY_COUNTS":
        return value.toFixed(0);
      case "EZLANDING":
        return `${(value / 100).toFixed(2)} %`;
      case "OPTICALFLOW":
        switch (fieldName) {
          case "debug[1]":
          case "debug[2]":
          case "debug[3]":
          case "debug[4]":
            return `${(value / 1e3).toFixed(1)}`;
          default:
            return value.toFixed(1);
        }
      case "AUTOPILOT_POSITION":
        switch (fieldName) {
          case "debug[2]":
          case "debug[3]":
          case "debug[4]":
          case "debug[5]":
          case "debug[6]":
          case "debug[7]":
            return `${(value / 10).toFixed(1)}`;
          default:
            return value.toFixed(1);
        }
      case "TPA":
        switch (fieldName) {
          case "debug[1]":
          case "debug[2]":
            return `${(value / 10).toFixed(1)} \xB0`;
          case "debug[4]":
            return `${(value / 10).toFixed(1)} m/s`;
          default:
            return value.toFixed(1);
        }
      case "FEEDFORWARD":
        switch (fieldName) {
          case "debug[0]":
            return `${value.toFixed(0)} \xB0/s`;
          case "debug[1]":
            return `${value.toFixed(0)} \xB0/s/s`;
          // case "debug[2]": feedforward boost
          case "debug[3]":
            return `${(value / 10).toFixed(1)}`;
          case "debug[4]":
            return `${value.toFixed(0)} %`;
          // case "debug[5]": boolean packet duplicate
          // case "debug[6]": yaw feedforward
          // case "debug[7]": yaw feedforward hold element
          default:
            return value.toFixed(0);
        }
      case "FEEDFORWARD_LIMIT":
        switch (fieldName) {
          case "debug[0]":
            return `${value.toFixed(0)} %`;
          // case "debug[1]": max setpoint rate for the axis
          // case "debug[2]": setpoint
          // case "debug[3]": feedforward
          // case "debug[4]": setpoint speed un-smoothed
          // case "debug[5]": setpoint speed smoothed
          case "debug[6]":
            return `${(value / 1e3).toFixed(3)}`;
          case "debug[7]":
            return `${value.toFixed(0)} Hz`;
          default:
            return value.toFixed(0);
        }
    }
    return value.toFixed(0);
  }
  return value.toFixed(0);
};
FlightLogFieldPresenter.fieldNameToFriendly = function(fieldName, debugMode) {
  if (debugMode) {
    if (fieldName.includes("debug")) {
      const debugModeName = DEBUG_MODE[debugMode];
      let debugFields;
      if (debugModeName) {
        debugFields = DEBUG_FRIENDLY_FIELD_NAMES[debugModeName];
      }
      if (!debugFields) {
        if (fieldName === "debug[all]") {
          return `Debug (${debugModeName || debugMode})`;
        }
        debugFields = DEBUG_FRIENDLY_FIELD_NAMES[DEBUG_MODE[0]];
      }
      return debugFields[fieldName] ?? fieldName;
    }
  }
  if (FRIENDLY_FIELD_NAMES[fieldName]) {
    return FRIENDLY_FIELD_NAMES[fieldName];
  }
  return fieldName;
};
FlightLogFieldPresenter.ConvertFieldValue = function(flightLog, fieldName, toFriendly, value) {
  const { userSettings } = useSettingsStore();
  if (value === void 0) {
    return 0;
  }
  const highResolutionScale = flightLog && flightLog.getSysConfig().blackbox_high_resolution > 0 ? 10 : 1;
  switch (fieldName) {
    case "time":
      return toFriendly ? value / 1e3 : value * 1e3;
    case "gyroADC[0]":
    case "gyroADC[1]":
    case "gyroADC[2]":
    case "gyroUnfilt[0]":
    case "gyroUnfilt[1]":
    case "gyroUnfilt[2]":
      return toFriendly ? flightLog.gyroRawToDegreesPerSecond(value / highResolutionScale) : value * highResolutionScale / flightLog.gyroRawToDegreesPerSecond(1);
    case "axisError[0]":
    case "axisError[1]":
    case "axisError[2]":
      return toFriendly ? value / highResolutionScale : value * highResolutionScale;
    case "rcCommand[0]":
    case "rcCommand[1]":
    case "rcCommand[2]":
      return toFriendly ? value / highResolutionScale + 1500 : (value - 1500) * highResolutionScale;
    case "rcCommand[3]":
      return toFriendly ? value / highResolutionScale : value * highResolutionScale;
    case "motor[0]":
    case "motor[1]":
    case "motor[2]":
    case "motor[3]":
    case "motor[4]":
    case "motor[5]":
    case "motor[6]":
    case "motor[7]":
      return toFriendly ? flightLog.rcMotorRawToPctPhysical(value) : flightLog.PctPhysicalTorcMotorRaw(value);
    case "eRPM[0]":
    case "eRPM[1]":
    case "eRPM[2]":
    case "eRPM[3]":
    case "eRPM[4]":
    case "eRPM[5]":
    case "eRPM[6]":
    case "eRPM[7]": {
      const motor_poles = flightLog.getSysConfig()["motor_poles"];
      return toFriendly ? value * 200 / motor_poles : value * motor_poles / 200;
    }
    case "axisSum[0]":
    case "axisSum[1]":
    case "axisSum[2]":
    case "axisP[0]":
    case "axisP[1]":
    case "axisP[2]":
    case "axisI[0]":
    case "axisI[1]":
    case "axisI[2]":
    case "axisD[0]":
    case "axisD[1]":
    case "axisD[2]":
    case "axisF[0]":
    case "axisF[1]":
    case "axisF[2]":
    case "axisS[0]":
    case "axisS[1]":
    case "axisS[2]":
      return toFriendly ? flightLog.getPIDPercentage(value) : value / flightLog.getPIDPercentage(1);
    case "accSmooth[0]":
    case "accSmooth[1]":
    case "accSmooth[2]":
      return toFriendly ? flightLog.accRawToGs(value) : value / flightLog.accRawToGs(1);
    case "vbatLatest":
      if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "4.0.0")) {
        return toFriendly ? value / 100 : value * 100;
      } else if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "3.1.0") || flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "2.0.0")) {
        return toFriendly ? value / 10 : value * 10;
      } else {
        return toFriendly ? value / 1e3 : value * 1e3;
      }
    case "amperageLatest":
      if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "3.1.7") || flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "2.0.0")) {
        return toFriendly ? value / 100 : value * 100;
      } else if (flightLog.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "3.1.0")) {
        return toFriendly ? value / 100 : value * 100;
      } else {
        return toFriendly ? value / 1e3 : value * 1e3;
      }
    case "heading[0]":
    case "heading[1]":
    case "heading[2]":
      return toFriendly ? value / Math.PI * 180 : value * Math.PI / 180;
    case "baroAlt":
      return toFriendly ? FlightLogFieldPresenter.decodeAltitudeLogToChart(
        value / 100,
        userSettings.altitudeUnits
      ) : value * 100 / FlightLogFieldPresenter.decodeAltitudeLogToChart(
        1,
        userSettings.altitudeUnits
      );
    case "flightModeFlags":
      return value;
    case "stateFlags":
      return value;
    case "failsafePhase":
      return value;
    case "features":
      return value;
    case "rssi":
      return toFriendly ? value / 1024 * 100 : value * 1024 / 100;
    //H Field G name:time,GPS_numSat,GPS_coord[0],GPS_coord[1],GPS_altitude,GPS_speed,GPS_ground_course
    case "GPS_numSat":
      return value;
    case "GPS_coord[0]":
    case "GPS_coord[1]":
      return toFriendly ? value / 1e7 : value * 1e7;
    case "GPS_altitude":
      return toFriendly ? FlightLogFieldPresenter.decodeAltitudeLogToChart(
        value / 10,
        userSettings.altitudeUnits
      ) : value * 10 / FlightLogFieldPresenter.decodeAltitudeLogToChart(
        1,
        userSettings.altitudeUnits
      );
    case "GPS_speed":
      switch (userSettings.speedUnits) {
        case 1:
          return toFriendly ? value / 100 : value * 100;
        // m/s
        case 2:
          return toFriendly ? value / 100 * 3.6 : 100 * value / 3.6;
        // kph
        case 3:
          return toFriendly ? value / 100 * 2.2369 : value * 100 / 2.2369;
        //mph
        default:
          return toFriendly ? value / 100 : value * 100;
      }
    case "GPS_ground_course":
      return toFriendly ? value / 10 : value * 10;
    case "GPS_velned[0]":
    case "GPS_velned[1]":
    case "GPS_velned[2]":
      return toFriendly ? value / 100 : value * 100;
    case "magADC[0]":
    case "magADC[1]":
    case "magADC[2]":
      return toFriendly ? value / 10 : value * 10;
    case "debug[0]":
    case "debug[1]":
    case "debug[2]":
    case "debug[3]":
    case "debug[4]":
    case "debug[5]":
    case "debug[6]":
    case "debug[7]":
      return FlightLogFieldPresenter.ConvertDebugFieldValue(
        flightLog,
        fieldName,
        toFriendly,
        value
      );
    default:
      return value;
  }
};
FlightLogFieldPresenter.ConvertDebugFieldValue = function(flightLog, fieldName, toFriendly, value) {
  if (flightLog) {
    const debugModeName = DEBUG_MODE[flightLog.getSysConfig().debug_mode];
    switch (debugModeName) {
      case "NONE":
      case "AIRMODE":
      case "BARO":
        switch (fieldName) {
          case "debug[1]":
            return value;
          // hPa
          case "debug[2]":
            return toFriendly ? value / 100 : value * 100;
          // °C`
          case "debug[3]":
            return toFriendly ? value / 100 : value * 100;
          //m`
          default:
            return value;
        }
      case "VELOCITY":
      case "DFILTER":
        return value;
      case "CYCLETIME":
        switch (fieldName) {
          case "debug[1]":
            return value;
          default:
            return value;
        }
      case "BATTERY":
        switch (fieldName) {
          case "debug[0]":
            return value;
          default:
            return toFriendly ? value / 10 : value * 10;
        }
      case "ACCELEROMETER":
        return toFriendly ? flightLog.accRawToGs(value) : value / flightLog.accRawToGs(1);
      case "MIXER":
        return toFriendly ? flightLog.rcCommandRawToThrottle(value) : flightLog.ThrottleTorcCommandRaw(value);
      case "PIDLOOP":
        return value;
      case "RC_INTERPOLATION":
        switch (fieldName) {
          case "debug[1]":
            return value;
          // ms
          case "debug[3]":
            return value;
          // °/s
          default:
            return value;
        }
      case "GYRO":
      case "GYRO_FILTERED":
      case "GYRO_SCALED":
      case "DUAL_GYRO":
      case "DUAL_GYRO_COMBINED":
      case "DUAL_GYRO_DIFF":
      case "DUAL_GYRO_RAW":
      case "MULTI_GYRO_DIFF":
      case "MULTI_GYRO_RAW":
      case "MULTI_GYRO_SCALED":
      case "NOTCH":
      case "GYRO_SAMPLE":
        if (fieldName === "debug[4]") {
          return value;
        }
        return toFriendly ? flightLog.gyroRawToDegreesPerSecond(value) : value / flightLog.gyroRawToDegreesPerSecond(1);
      // °/s;
      case "ANGLERATE":
        return value;
      // °/s;
      case "ESC_SENSOR":
        switch (fieldName) {
          case "debug[3]":
            return value;
          default:
            return value;
        }
      case "SCHEDULER":
        return value;
      case "STACK":
        return value;
      case "ESC_SENSOR_RPM":
        return value;
      // " rpm";
      case "ESC_SENSOR_TMP":
        return value;
      // " °C";
      case "ALTITUDE":
        switch (fieldName) {
          case "debug[0]":
            return value;
          case "debug[1]":
          // GPS Altitude cm
          case "debug[2]":
          // OSD Altitude cm
          case "debug[3]":
            return toFriendly ? value / 100 : value * 100;
          //  m
          default:
            return value;
        }
      case "FFT":
        switch (fieldName) {
          case "debug[0]":
          // gyro pre dyn notch [for gyro debug axis]
          case "debug[1]":
          // gyro post dyn notch [for gyro debug axis]
          case "debug[2]":
            return toFriendly ? flightLog.gyroRawToDegreesPerSecond(value) : value / flightLog.gyroRawToDegreesPerSecond(1);
          // °/s;
          // debug 3 = not used
          default:
            return value;
        }
      case "FFT_TIME":
        switch (fieldName) {
          case "debug[0]":
            return value;
          case "debug[1]":
            return value;
          // debug 2 = not used
          // debug 3 = not used
          default:
            return value;
        }
      case "FFT_FREQ":
        if (import_semver3.default.gte(flightLog.getSysConfig().firmwareVersion, "2025.12.0")) {
          switch (fieldName) {
            case "debug[0]":
              return toFriendly ? flightLog.gyroRawToDegreesPerSecond(value) : value / flightLog.gyroRawToDegreesPerSecond(1);
            // °/s;
            default:
              return value;
          }
        } else {
          switch (fieldName) {
            case "debug[3]":
              return toFriendly ? flightLog.gyroRawToDegreesPerSecond(value) : value / flightLog.gyroRawToDegreesPerSecond(1);
            // °/s;
            default:
              return value;
          }
        }
      case "RTH":
        switch (fieldName) {
          // temporarily, perhaps
          //                        case 'debug[0]': // pitch angle +/-4000 means +/- 40 deg
          //                            return (value / 100).toFixed(1) + " °";
          default:
            return value;
        }
      case "ITERM_RELAX":
        switch (fieldName) {
          case "debug[0]":
            return value;
          // °/s
          case "debug[1]":
            return value;
          // %
          case "debug[3]":
            return toFriendly ? value / 10 : value * 10;
          // °
          default:
            return value;
        }
      case "RC_SMOOTHING":
        switch (fieldName) {
          // case "debug[0]": // current Rx Rate Hz
          // case "debug[1]": // smoothed but stepped Rx Rate Hz
          // case "debug[2]": // setpoint cutoff Hz
          // case "debug[3]": // throttle cutoff Hz
          // case "debug[5]": // smoothed Rx Rate Hz, without steps
          case "debug[4]":
            return toFriendly ? value / 1e3 : value * 1e3;
          // debug 6 is outlier count 0-3
          // debug 7 is valid count 0-3
          default:
            return value;
        }
      case "RC_SMOOTHING_RATE":
        switch (fieldName) {
          case "debug[0]":
            return toFriendly ? value / 1e3 : value * 1e3;
          // ms
          case "debug[2]":
          // smoothed RxRate [Hz]
          case "debug[3]":
          // boolean indicating need to update smoothing
          default:
            return value;
        }
      case "DSHOT_RPM_TELEMETRY": {
        const pole = flightLog.getSysConfig()["motor_poles"];
        return toFriendly ? value * 200 / pole : value * pole / 200;
      }
      case "RPM_FILTER":
        return toFriendly ? value * 60 : value / 60;
      case "D_MAX":
        switch (fieldName) {
          case "debug[0]":
          // roll gyro factor
          case "debug[1]":
            return value;
          case "debug[2]":
          // roll actual D
          case "debug[3]":
            return toFriendly ? value / 10 : value * 10;
          default:
            return value;
        }
      case "DYN_LPF":
        switch (fieldName) {
          case "debug[0]":
          // gyro scaled [for selected axis]
          case "debug[3]":
            return toFriendly ? flightLog.gyroRawToDegreesPerSecond(value) : value / flightLog.gyroRawToDegreesPerSecond(1);
          // °/s
          default:
            return value;
        }
      case "DYN_IDLE":
        switch (fieldName) {
          case "debug[3]":
            return toFriendly ? value * 6 : value / 6;
          default:
            return value;
        }
      case "AC_CORRECTION":
        return toFriendly ? value / 10 : value * 10;
      // °/s
      case "AC_ERROR":
        return toFriendly ? value / 10 : value * 10;
      // °
      case "RX_TIMING":
        switch (fieldName) {
          case "debug[0]":
          // packet interval in hundredths of ms
          case "debug[3]":
            return toFriendly ? value / 100 : value * 100;
          //ms
          case "debug[1]":
            return toFriendly ? value / 10 : value * 10;
          //ms
          // debug 2 is isRateValid boolean
          // debug 4 is current Rx Rate, Hz
          // debug 5 is smoothed Rx Rate, Hz
          // debug 6 is link quality
          // debug 7 is isReceivingSignal boolean
          default:
            return value;
        }
      case "GHST":
        switch (fieldName) {
          // debug 0 is CRC error count 0 to int16_t
          // debug 1 is unknown frame count 0 to int16_t
          // debug 2 is RSSI 0 to -128 -> 0 to 128
          case "debug[3]":
            return value;
          default:
            return value;
        }
      case "GHST_MSP":
        switch (fieldName) {
          // debug 0 is msp frame count
          // debug 1 is msp frame count
          // debug 2 and 3 not used
          default:
            return value;
        }
      case "SCHEDULER_DETERMINISM":
        switch (fieldName) {
          case "debug[0]":
          // cycle time in us*10
          case "debug[2]":
          // task delay time in us*10
          case "debug[3]":
            return toFriendly ? value / 10 : value * 10;
          // us
          // debug 1 is task ID of late task
          default:
            return value;
        }
      case "TIMING_ACCURACY":
        switch (fieldName) {
          case "debug[0]":
            return value;
          // %
          case "debug[2]":
            return toFriendly ? value / 10 : value * 10;
          // us
          default:
            return value;
        }
      case "RX_EXPRESSLRS_SPI":
        switch (fieldName) {
          case "debug[3]":
            return value;
          // debug 0 = Lost connection count
          // debug 1 = RSSI
          // debug 2 = SNR
          default:
            return value;
        }
      case "RX_EXPRESSLRS_PHASELOCK":
        switch (fieldName) {
          case "debug[2]":
            return value;
          // ' ticks';
          // debug 0 = Phase offset us
          // debug 1 = Filtered phase offset us
          // debug 3 = Pphase shift in us
          default:
            return value;
        }
      case "GPS_RESCUE_THROTTLE_PID":
        switch (fieldName) {
          case "debug[0]":
          // Throttle P added uS
          case "debug[1]":
          // Throttle D added * uS
          case "debug[4]":
          // Throttle I added uS
          case "debug[6]":
            return value;
          // ' uS';
          case "debug[2]":
          // current altitude in m
          case "debug[3]":
            return toFriendly ? value / 100 : value * 100;
          //  m
          default:
            return value;
        }
      case "GPS_RESCUE_VELOCITY":
        switch (fieldName) {
          case "debug[0]":
          // Pitch P degrees * 100
          case "debug[1]":
            return toFriendly ? value / 100 : value * 100;
          // °
          case "debug[2]":
          // velocity to home cm/s
          case "debug[3]":
            return toFriendly ? value / 100 : value * 100;
          // m/s
          default:
            return value;
        }
      case "GPS_RESCUE_HEADING":
        switch (fieldName) {
          case "debug[0]":
            return toFriendly ? value / 100 : value * 100;
          // m/s
          case "debug[1]":
          // GPS Ground course degrees * 10
          case "debug[2]":
          // Attitude in degrees * 10
          case "debug[3]":
          // Angle to home in degrees * 10
          case "debug[4]":
            return toFriendly ? value / 10 : value * 10;
          //°
          case "debug[6]":
            return toFriendly ? value / 100 : value * 100;
          // °
          case "debug[5]":
          // Roll Mix Att
          case "debug[7]":
          // Rescue Yaw Rate
          default:
            return value;
        }
      case "GPS_RESCUE_TRACKING":
        switch (fieldName) {
          case "debug[0]":
          // velocity to home cm/s
          case "debug[1]":
            return toFriendly ? value / 100 : value * 100;
          // m/s
          case "debug[2]":
          // altitude cm
          case "debug[3]":
            return toFriendly ? value / 100 : value * 100;
          default:
            return value;
        }
      case "GPS__CONNECTION":
        switch (fieldName) {
          case "debug[0]":
          // Flight model
          case "debug[1]":
          // GPS Nav packet interval
          case "debug[2]":
            return value;
          case "debug[3]":
            return toFriendly ? value * 100 : value / 100;
          case "debug[4]":
          // main state * 100 + subState
          case "debug[5]":
          // executeTimeUs
          case "debug[6]":
          // ack state
          case "debug[7]":
          // serial Rx buffer
          default:
            return value;
        }
      case "ATTITUDE":
        switch (fieldName) {
          case "debug[0]":
          // Roll Angle
          case "debug[1]":
          // Pitch Angle
          case "debug[2]":
          // Ground speed factor
          case "debug[3]":
          // Heading error
          case "debug[4]":
          // Velocity to home
          case "debug[5]":
          // Ground speed error ratio
          case "debug[6]":
          // Pitch forward angle
          case "debug[7]":
          // dcmKp gain
          default:
            return value;
        }
      case "VTX_MSP":
        switch (fieldName) {
          case "debug[0]":
          // packetCounter
          case "debug[1]":
          // isCrsfPortConfig
          case "debug[2]":
          // isLowPowerDisarmed
          case "debug[3]":
          // mspTelemetryDescriptor
          default:
            return value;
        }
      case "GPS_DOP":
        switch (fieldName) {
          case "debug[0]":
            return value;
          case "debug[1]":
          // pDOP (positional - 3D)
          case "debug[2]":
          // hDOP (horizontal - 2D)
          case "debug[3]":
          // vDOP (vertical - 1D)
          default:
            return toFriendly ? value / 100 : value * 100;
        }
      case "FAILSAFE":
        return value;
      case "GYRO_CALIBRATION":
        return value;
      case "ANGLE_MODE":
        switch (fieldName) {
          case "debug[0]":
          // target angle
          case "debug[1]":
          // angle error
          case "debug[2]":
          // angle feedforward
          case "debug[3]":
            return toFriendly ? value / 10 : value * 10;
          // °
          default:
            return value;
        }
      case "ANGLE_TARGET":
        return value;
      case "CURRENT_ANGLE":
        return value;
      case "DSHOT_TELEMETRY_COUNTS":
        return value;
      case "OPTICALFLOW":
        switch (fieldName) {
          case "debug[1]":
          case "debug[2]":
          case "debug[3]":
          case "debug[4]":
            return toFriendly ? value / 1e3 : value * 1e3;
          default:
            return value;
        }
      case "AUTOPILOT_POSITION":
        switch (fieldName) {
          case "debug[2]":
          case "debug[3]":
          case "debug[4]":
          case "debug[5]":
          case "debug[6]":
          case "debug[7]":
            return toFriendly ? value / 10 : value * 10;
          default:
            return value;
        }
      case "TPA":
        switch (fieldName) {
          case "debug[1]":
          case "debug[2]":
          case "debug[4]":
            return toFriendly ? value / 10 : value * 10;
          default:
            return value;
        }
      case "FEEDFORWARD":
        switch (fieldName) {
          // case "debug[0]": // setpoint
          // case "debug[1]": // setpoint speed
          // case "debug[2]": //feedforward boost
          case "debug[3]":
            return toFriendly ? value / 10 : value * 10;
          // case "debug[4]": // jitter attenuator percent
          // case "debug[5]": // boolean indicating packet duplicate
          // case "debug[6]": // yaw feedforward
          // case "debug[7]": // yaw feedforward hold element
          default:
            return value;
        }
      case "FEEDFORWARD_LIMIT":
        switch (fieldName) {
          // case "debug[0]": // jitter attenuator percent
          // case "debug[1]": // max setpoint rate for the axis
          // case "debug[2]": // setpoint
          // case "debug[3]": // feedforward
          // case "debug[4]": // setpoint speed un-smoothed
          // case "debug[5]": // setpoint speed smoothed
          case "debug[6]":
            return toFriendly ? value / 1e3 : value * 1e3;
          // case "debug[7]": // smoothed RxRateHz
          default:
            return value;
        }
    }
  }
  return value;
};

// src/datastream.js
var EOF = -1;
var ArrayDataStream = function(data, start2, end2) {
  this.data = data;
  this.eof = false;
  this.start = start2 === void 0 ? 0 : start2;
  this.end = end2 === void 0 ? data.length : end2;
  this.pos = this.start;
};
ArrayDataStream.prototype.readChar = function() {
  if (this.pos < this.end) return String.fromCharCode(this.data[this.pos++]);
  this.eof = true;
  return EOF;
};
ArrayDataStream.prototype.readByte = function() {
  if (this.pos < this.end) return this.data[this.pos++];
  this.eof = true;
  return EOF;
};
ArrayDataStream.prototype.readU8 = ArrayDataStream.prototype.readByte;
ArrayDataStream.prototype.readS8 = function() {
  return signExtend8Bit(this.readByte());
};
ArrayDataStream.prototype.unreadChar = function(_c) {
  this.pos--;
};
ArrayDataStream.prototype.peekChar = function() {
  if (this.pos < this.end) return String.fromCharCode(this.data[this.pos]);
  this.eof = true;
  return EOF;
};
ArrayDataStream.prototype.readUnsignedVB = function() {
  let i, b, shift = 0, result = 0;
  for (i = 0; i < 5; i++) {
    b = this.readByte();
    if (b === EOF) return 0;
    result = result | (b & ~128) << shift;
    if (b < 128) {
      return result >>> 0;
    }
    shift += 7;
  }
  return 0;
};
ArrayDataStream.prototype.readSignedVB = function() {
  const unsigned = this.readUnsignedVB();
  return unsigned >>> 1 ^ -(unsigned & 1);
};
ArrayDataStream.prototype.readString = function(length) {
  const chars = new Array(length);
  let i;
  for (i = 0; i < length; i++) {
    chars[i] = this.readChar();
  }
  return chars.join("");
};
ArrayDataStream.prototype.readS16 = function() {
  const b1 = this.readByte(), b2 = this.readByte();
  return signExtend16Bit(b1 | b2 << 8);
};
ArrayDataStream.prototype.readU16 = function() {
  const b1 = this.readByte(), b2 = this.readByte();
  return b1 | b2 << 8;
};
ArrayDataStream.prototype.readU32 = function() {
  const b1 = this.readByte(), b2 = this.readByte(), b3 = this.readByte(), b4 = this.readByte();
  return b1 | b2 << 8 | b3 << 16 | b4 << 24;
};
ArrayDataStream.prototype.nextOffsetOf = function(needle) {
  let i, j;
  for (i = this.pos; i <= this.end - needle.length; i++) {
    if (this.data[i] === needle[0]) {
      for (j = 1; j < needle.length && this.data[i + j] === needle[j]; j++) ;
      if (j === needle.length) return i;
    }
  }
  return -1;
};
ArrayDataStream.prototype.EOF = EOF;

// src/decoders.js
ArrayDataStream.prototype.readTag2_3S32 = function(values) {
  let leadByte, byte1, byte2, byte3, byte4, i;
  leadByte = this.readByte();
  switch (leadByte >> 6) {
    case 0:
      values[0] = signExtend2Bit(leadByte >> 4 & 3);
      values[1] = signExtend2Bit(leadByte >> 2 & 3);
      values[2] = signExtend2Bit(leadByte & 3);
      break;
    case 1:
      values[0] = signExtend4Bit(leadByte & 15);
      leadByte = this.readByte();
      values[1] = signExtend4Bit(leadByte >> 4);
      values[2] = signExtend4Bit(leadByte & 15);
      break;
    case 2:
      values[0] = signExtend6Bit(leadByte & 63);
      leadByte = this.readByte();
      values[1] = signExtend6Bit(leadByte & 63);
      leadByte = this.readByte();
      values[2] = signExtend6Bit(leadByte & 63);
      break;
    case 3:
      for (i = 0; i < 3; i++) {
        switch (leadByte & 3) {
          case 0:
            byte1 = this.readByte();
            values[i] = signExtend8Bit(byte1);
            break;
          case 1:
            byte1 = this.readByte();
            byte2 = this.readByte();
            values[i] = signExtend16Bit(byte1 | byte2 << 8);
            break;
          case 2:
            byte1 = this.readByte();
            byte2 = this.readByte();
            byte3 = this.readByte();
            values[i] = signExtend24Bit(byte1 | byte2 << 8 | byte3 << 16);
            break;
          case 3:
            byte1 = this.readByte();
            byte2 = this.readByte();
            byte3 = this.readByte();
            byte4 = this.readByte();
            values[i] = byte1 | byte2 << 8 | byte3 << 16 | byte4 << 24;
            break;
        }
        leadByte >>= 2;
      }
      break;
  }
};
ArrayDataStream.prototype.readTag2_3SVariable = function(values) {
  let leadByte, leadByte2, leadByte3, byte1, byte2, byte3, byte4, i;
  leadByte = this.readByte();
  switch (leadByte >> 6) {
    case 0:
      values[0] = signExtend2Bit(leadByte >> 4 & 3);
      values[1] = signExtend2Bit(leadByte >> 2 & 3);
      values[2] = signExtend2Bit(leadByte & 3);
      break;
    case 1:
      values[0] = signExtend5Bit((leadByte & 62) >> 1);
      leadByte2 = this.readByte();
      values[1] = signExtend5Bit(
        (leadByte & 1) << 5 | (leadByte2 & 15) >> 4
      );
      values[2] = signExtend4Bit(leadByte2 & 15);
      break;
    case 2:
      leadByte2 = this.readByte();
      values[1] = signExtend8Bit(
        (leadByte & 63) << 2 | (leadByte2 & 192) >> 6
      );
      leadByte3 = this.readByte();
      values[1] = signExtend7Bit(
        (leadByte2 & 63) << 1 | (leadByte2 & 128) >> 7
      );
      values[2] = signExtend7Bit(leadByte3 & 127);
      break;
    case 3:
      for (i = 0; i < 3; i++) {
        switch (leadByte & 3) {
          case 0:
            byte1 = this.readByte();
            values[i] = signExtend8Bit(byte1);
            break;
          case 1:
            byte1 = this.readByte();
            byte2 = this.readByte();
            values[i] = signExtend16Bit(byte1 | byte2 << 8);
            break;
          case 2:
            byte1 = this.readByte();
            byte2 = this.readByte();
            byte3 = this.readByte();
            values[i] = signExtend24Bit(byte1 | byte2 << 8 | byte3 << 16);
            break;
          case 3:
            byte1 = this.readByte();
            byte2 = this.readByte();
            byte3 = this.readByte();
            byte4 = this.readByte();
            values[i] = byte1 | byte2 << 8 | byte3 << 16 | byte4 << 24;
            break;
        }
        leadByte >>= 2;
      }
      break;
  }
};
ArrayDataStream.prototype.readTag8_4S16_v1 = function(values) {
  const FIELD_ZERO = 0, FIELD_4BIT = 1, FIELD_8BIT = 2, FIELD_16BIT = 3;
  let selector, combinedChar, char1, char2, i;
  selector = this.readByte();
  for (i = 0; i < 4; i++) {
    switch (selector & 3) {
      case FIELD_ZERO:
        values[i] = 0;
        break;
      case FIELD_4BIT:
        combinedChar = this.readByte();
        values[i] = signExtend4Bit(combinedChar & 15);
        i++;
        selector >>= 2;
        values[i] = signExtend4Bit(combinedChar >> 4);
        break;
      case FIELD_8BIT:
        values[i] = signExtend8Bit(this.readByte());
        break;
      case FIELD_16BIT:
        char1 = this.readByte();
        char2 = this.readByte();
        values[i] = signExtend16Bit(char1 | char2 << 8);
        break;
    }
    selector >>= 2;
  }
};
ArrayDataStream.prototype.readTag8_4S16_v2 = function(values) {
  const FIELD_ZERO = 0, FIELD_4BIT = 1, FIELD_8BIT = 2, FIELD_16BIT = 3;
  let selector, i, char1, char2, buffer, nibbleIndex;
  selector = this.readByte();
  nibbleIndex = 0;
  for (i = 0; i < 4; i++) {
    switch (selector & 3) {
      case FIELD_ZERO:
        values[i] = 0;
        break;
      case FIELD_4BIT:
        if (nibbleIndex === 0) {
          buffer = this.readByte();
          values[i] = signExtend4Bit(buffer >> 4);
          nibbleIndex = 1;
        } else {
          values[i] = signExtend4Bit(buffer & 15);
          nibbleIndex = 0;
        }
        break;
      case FIELD_8BIT:
        if (nibbleIndex === 0) {
          values[i] = signExtend8Bit(this.readByte());
        } else {
          char1 = (buffer & 15) << 4;
          buffer = this.readByte();
          char1 |= buffer >> 4;
          values[i] = signExtend8Bit(char1);
        }
        break;
      case FIELD_16BIT:
        if (nibbleIndex === 0) {
          char1 = this.readByte();
          char2 = this.readByte();
          values[i] = signExtend16Bit(char1 << 8 | char2);
        } else {
          char1 = this.readByte();
          char2 = this.readByte();
          values[i] = signExtend16Bit(
            (buffer & 15) << 12 | char1 << 4 | char2 >> 4
          );
          buffer = char2;
        }
        break;
    }
    selector >>= 2;
  }
};
ArrayDataStream.prototype.readTag8_8SVB = function(values, valueCount) {
  let i, header;
  if (valueCount === 1) {
    values[0] = this.readSignedVB();
  } else {
    header = this.readByte();
    for (i = 0; i < 8; i++, header >>= 1)
      values[i] = header & 1 ? this.readSignedVB() : 0;
  }
};

// src/flightlog_parser.js
function FlightLogParser(logData) {
  const FLIGHT_LOG_MAX_FRAME_LENGTH = 256, MAXIMUM_TIME_JUMP_BETWEEN_FRAMES = 10 * 1e6, MAXIMUM_ITERATION_JUMP_BETWEEN_FRAMES = 500 * 10, FLIGHT_LOG_FIELD_PREDICTOR_0 = 0, FLIGHT_LOG_FIELD_PREDICTOR_PREVIOUS = 1, FLIGHT_LOG_FIELD_PREDICTOR_STRAIGHT_LINE = 2, FLIGHT_LOG_FIELD_PREDICTOR_AVERAGE_2 = 3, FLIGHT_LOG_FIELD_PREDICTOR_MINTHROTTLE = 4, FLIGHT_LOG_FIELD_PREDICTOR_MOTOR_0 = 5, FLIGHT_LOG_FIELD_PREDICTOR_INC = 6, FLIGHT_LOG_FIELD_PREDICTOR_HOME_COORD = 7, FLIGHT_LOG_FIELD_PREDICTOR_1500 = 8, FLIGHT_LOG_FIELD_PREDICTOR_VBATREF = 9, FLIGHT_LOG_FIELD_PREDICTOR_LAST_MAIN_FRAME_TIME = 10, FLIGHT_LOG_FIELD_PREDICTOR_MINMOTOR = 11, FLIGHT_LOG_FIELD_PREDICTOR_HOME_COORD_1 = 256, FLIGHT_LOG_FIELD_ENCODING_SIGNED_VB = 0, FLIGHT_LOG_FIELD_ENCODING_UNSIGNED_VB = 1, FLIGHT_LOG_FIELD_ENCODING_NEG_14BIT = 3, FLIGHT_LOG_FIELD_ENCODING_TAG8_8SVB = 6, FLIGHT_LOG_FIELD_ENCODING_TAG2_3S32 = 7, FLIGHT_LOG_FIELD_ENCODING_TAG8_4S16 = 8, FLIGHT_LOG_FIELD_ENCODING_NULL = 9, FLIGHT_LOG_FIELD_ENCODING_TAG2_3SVARIABLE = 10, EOF2 = ArrayDataStream.prototype.EOF, NEWLINE = "\n".charCodeAt(0), INFLIGHT_ADJUSTMENT_FUNCTIONS = [
    {
      name: "None"
    },
    {
      name: "RC Rate",
      scale: 0.01
    },
    {
      name: "RC Expo",
      scale: 0.01
    },
    {
      name: "Throttle Expo",
      scale: 0.01
    },
    {
      name: "Pitch & Roll Rate",
      scale: 0.01
    },
    {
      name: "Yaw rate",
      scale: 0.01
    },
    {
      name: "Pitch & Roll P",
      scale: 0.1,
      scalef: 1
    },
    {
      name: "Pitch & Roll I",
      scale: 1e-3,
      scalef: 0.1
    },
    {
      name: "Pitch & Roll D",
      scalef: 1e3
    },
    {
      name: "Yaw P",
      scale: 0.1,
      scalef: 1
    },
    {
      name: "Yaw I",
      scale: 1e-3,
      scalef: 0.1
    },
    {
      name: "Yaw D",
      scalef: 1e3
    },
    {
      name: "Rate Profile"
    },
    {
      name: "Pitch Rate",
      scale: 0.01
    },
    {
      name: "Roll Rate",
      scale: 0.01
    },
    {
      name: "Pitch P",
      scale: 0.1,
      scalef: 1
    },
    {
      name: "Pitch I",
      scale: 1e-3,
      scalef: 0.1
    },
    {
      name: "Pitch D",
      scalef: 1e3
    },
    {
      name: "Roll P",
      scale: 0.1,
      scalef: 1
    },
    {
      name: "Roll I",
      scale: 1e-3,
      scalef: 0.1
    },
    {
      name: "Roll D",
      scalef: 1e3
    }
  ];
  let dataVersion;
  const defaultSysConfig = {
    frameIntervalI: 32,
    frameIntervalPNum: 1,
    frameIntervalPDenom: 1,
    firmwareType: FIRMWARE_TYPE_UNKNOWN,
    rcRate: 90,
    vbatscale: 110,
    vbatref: 4095,
    vbatmincellvoltage: 33,
    vbatmaxcellvoltage: 43,
    vbatwarningcellvoltage: 35,
    gyroScale: 1e-4,
    // Not even close to the default, but it's hardware specific so we can't do much better
    acc_1G: 2048,
    // Ditto ^
    minthrottle: 1150,
    maxthrottle: 1850,
    currentMeterOffset: 0,
    currentMeterScale: 400,
    deviceUID: null
  };
  const defaultSysConfigExtension = {
    abs_control_gain: null,
    // Absolute control gain
    anti_gravity_gain: null,
    // Anti gravity gain
    anti_gravity_p_gain: null,
    // Anti gravity P gain
    anti_gravity_mode: null,
    // Anti gravity mode
    anti_gravity_threshold: null,
    // Anti gravity threshold for step mode
    anti_gravity_cutoff_hz: null,
    // Anti gravity Cutoff
    blackbox_high_resolution: null,
    // Blackbox high resolution mode
    thrMid: null,
    // Throttle Mid Position
    thrExpo: null,
    // Throttle Expo
    tpa_mode: null,
    // TPA Mode
    tpa_breakpoint: null,
    // TPA Breakpoint
    airmode_activate_throttle: null,
    // airmode activation level
    serialrx_provider: null,
    // name of the serial rx provider
    superExpoFactor: null,
    // Super Expo Factor
    rates: [null, null, null],
    // Rates [ROLL, PITCH, YAW]
    rate_limits: [1998, 1998, 1998],
    // Limits [ROLL, PITCH, YAW] with defaults for backward compatibility
    rc_rates: [null, null, null],
    // RC Rates [ROLL, PITCH, YAW]
    rc_expo: [null, null, null],
    // RC Expo [ROLL, PITCH, YAW]
    looptime: null,
    // Looptime
    gyro_sync_denom: null,
    // Gyro Sync Denom
    pid_process_denom: null,
    // PID Process Denom
    pidController: null,
    // Active PID Controller
    rollPID: [null, null, null],
    // Roll [P, I, D]
    pitchPID: [null, null, null],
    // Pitch[P, I, D]
    yawPID: [null, null, null],
    // Yaw  [P, I, D]
    altPID: [null, null, null],
    // Altitude Hold [P, I, D]
    posPID: [null, null, null],
    // Position Hold [P, I, D]
    posrPID: [null, null, null],
    // Position Rate [P, I, D]
    navrPID: [null, null, null],
    // Nav Rate      [P, I, D]
    levelPID: [null, null, null],
    // Level Mode    [P, I, D]
    magPID: null,
    // Magnetometer   P
    velPID: [null, null, null],
    // Velocity      [P, I, D]
    yaw_p_limit: null,
    // Yaw P Limit
    yaw_lpf_hz: null,
    // Yaw LowPass Filter Hz
    dterm_average_count: null,
    // DTerm Average Count
    rollPitchItermResetRate: null,
    // ITerm Reset rate for Roll and Pitch
    yawItermResetRate: null,
    // ITerm Reset Rate for Yaw
    dshot_bidir: null,
    // DShot bidir protocol enabled
    dterm_lpf_hz: null,
    // DTerm Lowpass Filter Hz
    dterm_lpf_dyn_hz: [null, null],
    // DTerm Lowpass Dynamic Filter Min and Max Hz
    dterm_lpf_dyn_expo: null,
    // DTerm Lowpass Dynamic Filter Expo
    dterm_lpf2_hz: null,
    // DTerm Lowpass Filter Hz 2
    dterm_differentiator: null,
    // DTerm Differentiator
    H_sensitivity: null,
    // Horizon Sensitivity
    iterm_reset_offset: null,
    // I-Term reset offset
    deadband: null,
    // Roll, Pitch Deadband
    yaw_deadband: null,
    // Yaw Deadband
    gyro_lpf: null,
    // Gyro lpf setting.
    gyro_32khz_hardware_lpf: null,
    // Gyro 32khz hardware lpf setting. (post BF3.4)
    gyro_lowpass_hz: null,
    // Gyro Soft Lowpass Filter Hz
    gyro_lowpass_dyn_hz: [null, null],
    // Gyro Soft Lowpass Dynamic Filter Min and Max Hz
    gyro_lowpass_dyn_expo: null,
    // Gyro Soft Lowpass Dynamic Filter Expo
    gyro_lowpass2_hz: null,
    // Gyro Soft Lowpass Filter Hz 2
    gyro_notch_hz: null,
    // Gyro Notch Frequency
    gyro_notch_cutoff: null,
    // Gyro Notch Cutoff
    gyro_rpm_notch_harmonics: null,
    // Number of Harmonics in the gyro rpm filter
    gyro_rpm_notch_q: null,
    // Value of Q in the gyro rpm filter
    gyro_rpm_notch_min: null,
    // Min Hz for the gyro rpm filter
    rpm_notch_lpf: null,
    // Cutoff for smoothing rpm filter data
    dterm_rpm_notch_harmonics: null,
    // Number of Harmonics in the dterm rpm filter
    dterm_rpm_notch_q: null,
    // Value of Q in the dterm rpm filter
    dterm_rpm_notch_min: null,
    // Min Hz for the dterm rpm filter
    dterm_notch_hz: null,
    // Dterm Notch Frequency
    dterm_notch_cutoff: null,
    // Dterm Notch Cutoff
    acc_lpf_hz: null,
    // Accelerometer Lowpass filter Hz
    acc_hardware: null,
    // Accelerometer Hardware type
    baro_hardware: null,
    // Barometer Hardware type
    mag_hardware: null,
    // Magnetometer Hardware type
    gyro_cal_on_first_arm: null,
    // Gyro Calibrate on first arm
    vbat_pid_compensation: null,
    // VBAT PID compensation
    rc_smoothing: null,
    // RC Control Smoothing
    rc_interpolation: null,
    // RC Control Interpolation type
    rc_interpolation_channels: null,
    // RC Control Interpotlation channels
    rc_interpolation_interval: null,
    // RC Control Interpolation Interval
    rc_smoothing_active_cutoffs: [null, null],
    // RC Smoothing active cutoffs
    rc_smoothing_cutoffs: [null, null],
    // RC Smoothing input and derivative cutoff
    rc_smoothing_filter_type: [null, null],
    // RC Smoothing input and derivative type
    rc_smoothing_rx_average: null,
    // RC Smoothing rx average read in ms
    rc_smoothing_debug_axis: null,
    // Axis recorded in the debug mode of rc_smoothing
    dterm_filter_type: null,
    // D term filtering type (PT1, BIQUAD, PT2, PT3)
    dterm_filter2_type: null,
    // D term 2 filtering type (PT1, BIQUAD, PT2, PT3)
    pidAtMinThrottle: null,
    // Stabilisation at zero throttle
    itermThrottleGain: null,
    // Betaflight PID
    ptermSetpointWeight: null,
    // Betaflight PID
    dtermSetpointWeight: null,
    // Betaflight PID
    yawRateAccelLimit: null,
    // Betaflight PID
    rateAccelLimit: null,
    // Betaflight PID
    gyro_soft_type: null,
    // Gyro soft filter type (PT1, BIQUAD, PT2, PT3)
    gyro_soft2_type: null,
    // Gyro soft filter 2 type (PT1, BIQUAD, PT2, PT3)
    debug_mode: null,
    // Selected Debug Mode
    features: null,
    // Activated features (e.g. MOTORSTOP etc)
    Craft_name: null,
    // Craft Name
    motorOutput: [null, null],
    // Minimum and maximum outputs to motor's
    digitalIdleOffset: null,
    // min throttle for d-shot (as a percentage)
    pidSumLimit: null,
    // PID sum limit
    pidSumLimitYaw: null,
    // PID sum limit yaw
    use_integrated_yaw: null,
    // Use integrated yaw
    d_max: [null, null, null],
    // D_MAX [ROLL, PITCH, YAW]
    d_max_gain: null,
    // D_MAX gain
    d_max_advance: null,
    // D_MAX advance
    iterm_relax: null,
    // ITerm Relax mode
    iterm_relax_type: null,
    // ITerm Relax type
    iterm_relax_cutoff: null,
    // ITerm Relax cutoff
    dyn_notch_range: null,
    // Dyn Notch Range (LOW, MED, HIGH or AUTO)
    dyn_notch_width_percent: null,
    // Dyn Notch width percent distance between the two notches
    dyn_notch_q: null,
    // Dyn Notch width of each dynamic filter
    dyn_notch_min_hz: null,
    // Dyn Notch min limit in Hz for the filter
    dyn_notch_max_hz: null,
    // Dyn Notch max limit in Hz for the filter
    rates_type: null,
    fields_disabled_mask: null,
    vbat_sag_compensation: null,
    gyro_to_use: null,
    gyro_enabled_bitmask: null,
    dynamic_idle_min_rpm: null,
    motor_poles: 1,
    ff_transition: null,
    ff_averaging: null,
    ff_smooth_factor: null,
    ff_jitter_factor: null,
    ff_boost: null,
    ff_max_rate_limit: null,
    rc_smoothing_mode: null,
    // ** 4.3** RC on or off (0 or 1)
    rc_smoothing_feedforward_hz: null,
    // RC Smoothing manual cutoff for feedforward
    rc_smoothing_setpoint_hz: null,
    // RC Smoothing manual cutoff for setpoint
    rc_smoothing_auto_factor_setpoint: null,
    // RC Smoothing auto factor for roll, pitch and yaw setpoint
    rc_smoothing_throttle_hz: null,
    // RC Smoothing manual cutoff for throttle
    rc_smoothing_auto_factor_throttle: null,
    // RC Smoothing cutoff for throttle
    rc_smoothing_active_cutoffs_ff_sp_thr: [null, null, null],
    // RC Smoothing active cutoffs feedforward, setpoint, throttle
    rc_smoothing_rx_smoothed: null,
    dyn_notch_count: null,
    // Number of dynamic notches 4.3
    rpm_filter_fade_range_hz: null,
    // Fade range for RPM notch filters in Hz
    dyn_idle_p_gain: null,
    dyn_idle_i_gain: null,
    dyn_idle_d_gain: null,
    dyn_idle_start_increase: null,
    dyn_idle_max_increase: null,
    simplified_pids_mode: null,
    // Simplified / slider PIDS
    simplified_pi_gain: null,
    simplified_i_gain: null,
    simplified_d_gain: null,
    simplified_d_max_gain: null,
    simplified_feedforward_gain: null,
    simplified_pitch_d_gain: null,
    simplified_pitch_pi_gain: null,
    simplified_master_multiplier: null,
    simplified_dterm_filter: null,
    simplified_dterm_filter_multiplier: null,
    simplified_gyro_filter: null,
    simplified_gyro_filter_multiplier: null,
    motor_output_limit: null,
    // motor output limit
    throttle_limit_type: null,
    // throttle limit
    throttle_limit_percent: null,
    throttle_boost: null,
    // throttle boost
    throttle_boost_cutoff: null,
    thrust_linear: null,
    tpa_low_rate: null,
    tpa_low_breakpoint: null,
    tpa_low_always: null,
    mixer_type: null,
    chirp_lag_freq_hz: null,
    chirp_lead_freq_hz: null,
    chirp_amplitude_roll: null,
    chirp_amplitude_pitch: null,
    chirp_amplitude_yaw: null,
    chirp_frequency_start_deci_hz: null,
    chirp_frequency_end_deci_hz: null,
    chirp_time_seconds: null,
    unknownHeaders: []
    // Unknown Extra Headers
  };
  const translationValues = {
    acc_limit_yaw: "yawRateAccelLimit",
    accel_limit: "rateAccelLimit",
    acc_limit: "rateAccelLimit",
    anti_gravity_thresh: "anti_gravity_threshold",
    currentSensor: "currentMeter",
    d_notch_cut: "dterm_notch_cutoff",
    d_setpoint_weight: "dtermSetpointWeight",
    dterm_lowpass_hz: "dterm_lpf_hz",
    dterm_lowpass_dyn_hz: "dterm_lpf_dyn_hz",
    dterm_lowpass2_hz: "dterm_lpf2_hz",
    dterm_lpf1_type: "dterm_filter_type",
    dterm_lpf1_static_hz: "dterm_lpf_hz",
    dterm_lpf1_dyn_hz: "dterm_lpf_dyn_hz",
    dterm_lpf1_dyn_expo: "dterm_lpf_dyn_expo",
    dterm_lpf2_type: "dterm_filter2_type",
    dterm_lpf2_static_hz: "dterm_lpf2_hz",
    dterm_setpoint_weight: "dtermSetpointWeight",
    digital_idle_value: "digitalIdleOffset",
    simplified_dmax_gain: "simplified_d_max_gain",
    d_max: "d_min",
    dshot_idle_value: "digitalIdleOffset",
    dyn_idle_min_rpm: "dynamic_idle_min_rpm",
    feedforward_transition: "ff_transition",
    feedforward_averaging: "ff_averaging",
    feedforward_smooth_factor: "ff_smooth_factor",
    feedforward_jitter_factor: "ff_jitter_factor",
    feedforward_boost: "ff_boost",
    feedforward_max_rate_limit: "ff_max_rate_limit",
    feedforward_weight: "dtermSetpointWeight",
    gyro_hardware_lpf: "gyro_lpf",
    gyro_lowpass: "gyro_lowpass_hz",
    gyro_lowpass_type: "gyro_soft_type",
    gyro_lowpass2_type: "gyro_soft2_type",
    gyro_lpf1_type: "gyro_soft_type",
    gyro_lpf1_static_hz: "gyro_lowpass_hz",
    gyro_lpf1_dyn_hz: "gyro_lowpass_dyn_hz",
    gyro_lpf1_dyn_expo: "gyro_lowpass_dyn_expo",
    gyro_lpf2_type: "gyro_soft2_type",
    gyro_lpf2_static_hz: "gyro_lowpass2_hz",
    "gyro.scale": "gyro_scale",
    iterm_windup: "itermWindupPointPercent",
    motor_pwm_protocol: "fast_pwm_protocol",
    pid_at_min_throttle: "pidAtMinThrottle",
    pidsum_limit: "pidSumLimit",
    pidsum_limit_yaw: "pidSumLimitYaw",
    rc_expo_yaw: "rcYawExpo",
    rc_interp: "rc_interpolation",
    rc_interp_int: "rc_interpolation_interval",
    rc_rate: "rc_rates",
    rc_rate_yaw: "rcYawRate",
    rc_smoothing: "rc_smoothing_mode",
    rc_smoothing_auto_factor: "rc_smoothing_auto_factor_setpoint",
    rc_smoothing_feedforward_cutoff: "rc_smoothing_feedforward_hz",
    rc_smoothing_setpoint_cutoff: "rc_smoothing_setpoint_hz",
    rc_smoothing_throttle_cutoff: "rc_smoothing_throttle_hz",
    rc_smoothing_type: "rc_smoothing_mode",
    rc_yaw_expo: "rcYawExpo",
    rcExpo: "rc_expo",
    rcRate: "rc_rates",
    rpm_filter_harmonics: "gyro_rpm_notch_harmonics",
    rpm_filter_q: "gyro_rpm_notch_q",
    rpm_filter_min_hz: "gyro_rpm_notch_min",
    rpm_filter_lpf_hz: "rpm_notch_lpf",
    setpoint_relax_ratio: "setpointRelaxRatio",
    setpoint_relaxation_ratio: "setpointRelaxRatio",
    thr_expo: "thrExpo",
    thr_mid: "thrMid",
    dynThrPID: "tpa_rate",
    use_unsynced_pwm: "unsynced_fast_pwm",
    vbat_scale: "vbatscale",
    vbat_pid_gain: "vbat_pid_compensation",
    yaw_accel_limit: "yawRateAccelLimit",
    yaw_lowpass_hz: "yaw_lpf_hz",
    thrust_linear: "thrust_linear",
    tpa_low_rate: "tpa_low_rate",
    tpa_low_breakpoint: "tpa_low_breakpoint",
    tpa_low_always: "tpa_low_always",
    mixer_type: "mixer_type",
    chirp_lag_freq_hz: "chirp_lag_freq_hz",
    chirp_lead_freq_hz: "chirp_lead_freq_hz",
    chirp_amplitude_roll: "chirp_amplitude_roll",
    chirp_amplitude_pitch: "chirp_amplitude_pitch",
    chirp_amplitude_yaw: "chirp_amplitude_yaw",
    chirp_frequency_start_deci_hz: "chirp_frequency_start_deci_hz",
    chirp_frequency_end_deci_hz: "chirp_frequency_end_deci_hz",
    chirp_time_seconds: "chirp_time_seconds",
    // MULTI_GYRO to DUAL_GYRO debug mode aliases
    multi_gyro: "dual_gyro",
    multi_gyro_raw: "dual_gyro_raw",
    multi_gyro_combined: "dual_gyro_combined",
    multi_gyro_diff: "dual_gyro_diff",
    multi_gyro_scaled: "dual_gyro_scaled"
  };
  let mainHistoryRing;
  const mainHistory = [null, null, null];
  let mainStreamIsValid = false;
  let gpsHomeHistory = new Array(2);
  let gpsHomeIsValid = false;
  let lastEvent, lastGPS, lastSlow;
  let lastSkippedFrames;
  let lastMainFrameIteration, lastMainFrameTime;
  this.frameDefs = {};
  const completeSysConfig = { ...defaultSysConfig, ...defaultSysConfigExtension };
  this.sysConfig = Object.create(completeSysConfig);
  this.onFrameReady = null;
  function mapFieldNamesToIndex(fieldNames) {
    const result = {};
    for (let i = 0; i < fieldNames.length; i++) {
      result[fieldNames[i]] = i;
    }
    return result;
  }
  function translateLegacyFieldNames(names) {
    for (let i = 0; i < names.length; i++) {
      let matches;
      if (matches = names[i].match(/^gyroData(.+)$/)) {
        names[i] = `gyroADC${matches[1]}`;
      }
    }
    return names;
  }
  function translateFieldName(fieldName) {
    const translation = translationValues[fieldName];
    if (translation !== void 0) {
      return translation;
    } else {
      return fieldName;
    }
  }
  const PARSE_INT_FIELDS = /* @__PURE__ */ new Set([
    "rcRate",
    "thrMid",
    "thrExpo",
    "tpa_rate",
    "tpa_mode",
    "tpa_breakpoint",
    "airmode_activate_throttle",
    "serialrx_provider",
    "looptime",
    "gyro_sync_denom",
    "pid_process_denom",
    "pidController",
    "yaw_p_limit",
    "dterm_average_count",
    "rollPitchItermResetRate",
    "yawItermResetRate",
    "rollPitchItermIgnoreRate",
    "yawItermIgnoreRate",
    "dterm_differentiator",
    "deltaMethod",
    "dynamic_dterm_threshold",
    "dynamic_pterm",
    "iterm_reset_offset",
    "deadband",
    "yaw_deadband",
    "gyro_lpf",
    "gyro_hardware_lpf",
    "gyro_32khz_hardware_lpf",
    "acc_lpf_hz",
    "acc_hardware",
    "baro_hardware",
    "mag_hardware",
    "gyro_cal_on_first_arm",
    "vbat_pid_compensation",
    "rc_smoothing",
    "rc_smoothing_type",
    "rc_smoothing_debug_axis",
    "rc_smoothing_rx_average",
    "rc_smoothing_rx_smoothed",
    "rc_smoothing_mode",
    "rc_smoothing_auto_factor_setpoint",
    "rc_smoothing_auto_factor_throttle",
    "rc_smoothing_feedforward_hz",
    "rc_smoothing_setpoint_hz",
    "rc_smoothing_throttle_hz",
    "superExpoYawMode",
    "features",
    "dynamic_pid",
    "rc_interpolation",
    "rc_interpolation_channels",
    "rc_interpolation_interval",
    "unsynced_fast_pwm",
    "fast_pwm_protocol",
    "motor_pwm_rate",
    "vbatscale",
    "vbatref",
    "acc_1G",
    "dterm_filter_type",
    "dterm_filter2_type",
    "pidAtMinThrottle",
    "pidSumLimit",
    "pidSumLimitYaw",
    "anti_gravity_threshold",
    "itermWindupPointPercent",
    "ptermSRateWeight",
    "setpointRelaxRatio",
    "ff_transition",
    "ff_averaging",
    "ff_smooth_factor",
    "ff_jitter_factor",
    "ff_boost",
    "ff_max_rate_limit",
    "dtermSetpointWeight",
    "gyro_soft_type",
    "gyro_soft2_type",
    "debug_mode",
    "anti_gravity_mode",
    "anti_gravity_gain",
    "anti_gravity_p_gain",
    "anti_gravity_cutoff_hz",
    "abs_control_gain",
    "use_integrated_yaw",
    "d_max_gain",
    "d_max_advance",
    "dshot_bidir",
    "gyro_rpm_notch_harmonics",
    "gyro_rpm_notch_q",
    "gyro_rpm_notch_min",
    "rpm_filter_fade_range_hz",
    "rpm_notch_lpf",
    "dterm_rpm_notch_harmonics",
    "dterm_rpm_notch_q",
    "dterm_rpm_notch_min",
    "iterm_relax",
    "iterm_relax_type",
    "iterm_relax_cutoff",
    "dyn_notch_range",
    "dyn_notch_width_percent",
    "dyn_notch_q",
    "dyn_notch_count",
    "dyn_notch_min_hz",
    "dyn_notch_max_hz",
    "rates_type",
    "vbat_sag_compensation",
    "fields_disabled_mask",
    "motor_pwm_protocol",
    "gyro_to_use",
    "gyro_enabled_bitmask",
    "dynamic_idle_min_rpm",
    "dyn_idle_p_gain",
    "dyn_idle_i_gain",
    "dyn_idle_d_gain",
    "dyn_idle_start_increase",
    "dyn_idle_max_increase",
    "simplified_pids_mode",
    "simplified_pi_gain",
    "simplified_i_gain",
    "simplified_d_gain",
    "simplified_dmax_gain",
    "simplified_d_max_gain",
    "simplified_feedforward_gain",
    "simplified_pitch_d_gain",
    "simplified_pitch_pi_gain",
    "simplified_master_multiplier",
    "simplified_dterm_filter",
    "simplified_dterm_filter_multiplier",
    "simplified_gyro_filter",
    "simplified_gyro_filter_multiplier",
    "motor_output_limit",
    "throttle_limit_type",
    "throttle_limit_percent",
    "throttle_boost",
    "throttle_boost_cutoff",
    "motor_poles",
    "blackbox_high_resolution",
    // Legacy firmware log headers
    "dterm_cut_hz",
    "acc_cut_hz"
  ]);
  const CSV_FIELDS = /* @__PURE__ */ new Set([
    "rates",
    "rate_limits",
    "rollPID",
    "pitchPID",
    "yawPID",
    "altPID",
    "posPID",
    "posrPID",
    "navrPID",
    "levelPID",
    "velPID",
    "motorOutput",
    "rc_smoothing_cutoffs",
    "rc_smoothing_active_cutoffs",
    "rc_smoothing_active_cutoffs_ff_sp_thr",
    "gyro_lowpass_dyn_hz",
    "gyro_lowpass_dyn_expo",
    "dterm_lpf_dyn_expo",
    "thrust_linear",
    "tpa_low_rate",
    "tpa_low_breakpoint",
    "tpa_low_always",
    "mixer_type",
    "chirp_lag_freq_hz",
    "chirp_lead_freq_hz",
    "chirp_amplitude_roll",
    "chirp_amplitude_pitch",
    "chirp_amplitude_yaw",
    "chirp_frequency_start_deci_hz",
    "chirp_frequency_end_deci_hz",
    "chirp_time_seconds",
    "dterm_lpf_dyn_hz"
  ]);
  const VERSION_CONDITIONAL_INT_FIELDS = /* @__PURE__ */ new Set([
    "yaw_lpf_hz",
    "gyro_lowpass_hz",
    "gyro_lowpass2_hz",
    "dterm_notch_hz",
    "dterm_notch_cutoff",
    "dterm_lpf_hz",
    "dterm_lpf2_hz"
  ]);
  const VERSION_CONDITIONAL_CSV_FIELDS = /* @__PURE__ */ new Set([
    "gyro_notch_hz",
    "gyro_notch_cutoff"
  ]);
  const STRING_FIELDS = /* @__PURE__ */ new Set([
    "Product",
    "Blackbox version",
    "Firmware date",
    "Board information",
    "Craft name",
    "Log start datetime"
  ]);
  const ACCEL_LIMIT_FIELDS = /* @__PURE__ */ new Set([
    "yawRateAccelLimit",
    "rateAccelLimit"
  ]);
  const DIVIDE_100_FIELDS = /* @__PURE__ */ new Set([
    "motor_idle",
    "digitalIdleOffset"
  ]);
  const isModernFilterFirmware = () => this.sysConfig.firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver4.default.gte(this.sysConfig.firmwareVersion, "3.0.1") || this.sysConfig.firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver4.default.gte(this.sysConfig.firmwareVersion, "2.0.0");
  const parseFirmwareRevision = (fieldValue) => {
    const fwMatches = /((?:Beta|Race|Clean|Base|Butter)flight)\s+(\d+)\.(\d+)(?:\.(\d+))?/i.exec(fieldValue);
    const FIRMWARE_NAME_MAP = {
      betaflight: FIRMWARE_TYPE_BETAFLIGHT,
      raceflight: FIRMWARE_TYPE_BETAFLIGHT,
      butterflight: FIRMWARE_TYPE_BETAFLIGHT,
      cleanflight: FIRMWARE_TYPE_CLEANFLIGHT,
      baseflight: FIRMWARE_TYPE_BASEFLIGHT
    };
    if (fwMatches != null) {
      this.sysConfig.firmwareType = FIRMWARE_NAME_MAP[fwMatches[1].toLowerCase()] ?? FIRMWARE_TYPE_BETAFLIGHT;
      this.sysConfig.firmware = `${Number.parseInt(fwMatches[2], 10)}.${Number.parseInt(fwMatches[3], 10)}`;
      this.sysConfig.firmwarePatch = fwMatches[4] ? Number.parseInt(fwMatches[4], 10) : "0";
      this.sysConfig.firmwareVersion = `${this.sysConfig.firmware}.${this.sysConfig.firmwarePatch}`;
      return;
    }
    const inavMatches = /(INAV).* (\d+)\.(\d+)(?:\.(\d+))?/i.exec(fieldValue);
    if (inavMatches != null) {
      this.sysConfig.firmwareType = FIRMWARE_TYPE_INAV;
      this.sysConfig.firmware = `${Number.parseInt(inavMatches[2], 10)}.${Number.parseInt(inavMatches[3], 10)}`;
      this.sysConfig.firmwarePatch = inavMatches[4] ? Number.parseInt(inavMatches[4], 10) : "0";
      this.sysConfig.firmwareVersion = `${this.sysConfig.firmware}.${this.sysConfig.firmwarePatch}`;
      return;
    }
    this.sysConfig.firmwareVersion = "0.0.0";
    this.sysConfig.firmware = 0;
    this.sysConfig.firmwarePatch = 0;
  };
  const parseFieldDefinition = (fieldName, fieldValue) => {
    const matches = fieldName.match(/^Field (.) (.+)$/);
    if (!matches) {
      return false;
    }
    const frameName = matches[1];
    const frameInfo = matches[2];
    if (!this.frameDefs[frameName]) {
      this.frameDefs[frameName] = {
        name: [],
        nameToIndex: {},
        count: 0,
        signed: [],
        predictor: [],
        encoding: []
      };
    }
    const frameDef = this.frameDefs[frameName];
    const frameInfoHandlers = {
      predictor: () => {
        frameDef.predictor = parseCommaSeparatedString(fieldValue);
      },
      encoding: () => {
        frameDef.encoding = parseCommaSeparatedString(fieldValue);
      },
      name: () => {
        frameDef.name = translateLegacyFieldNames(fieldValue.split(","));
        frameDef.count = frameDef.name.length;
        frameDef.nameToIndex = mapFieldNamesToIndex(frameDef.name);
        frameDef.signed.length = frameDef.count;
      },
      signed: () => {
        frameDef.signed = parseCommaSeparatedString(fieldValue);
      }
    };
    const handler = frameInfoHandlers[frameInfo];
    if (handler) {
      handler();
    } else {
      console.log(`Saw unsupported field header "${fieldName}"`);
    }
    return true;
  };
  const parseIntHandler = (fn, fv) => {
    this.sysConfig[fn] = Number.parseInt(fv, 10);
  };
  const csvHandler = (fn, fv) => {
    this.sysConfig[fn] = parseCommaSeparatedString(fv);
  };
  const versionCondIntHandler = (fn, fv) => {
    this.sysConfig[fn] = isModernFilterFirmware() ? Number.parseInt(fv, 10) : Number.parseInt(fv, 10) / 100;
  };
  const versionCondCsvHandler = (fn, fv) => {
    this.sysConfig[fn] = isModernFilterFirmware() ? parseCommaSeparatedString(fv) : Number.parseInt(fv, 10) / 100;
  };
  const accelLimitHandler = (fn, fv) => {
    const isBfModern = this.sysConfig.firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver4.default.gte(this.sysConfig.firmwareVersion, "3.1.0");
    const isCfModern = this.sysConfig.firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver4.default.gte(this.sysConfig.firmwareVersion, "2.0.0");
    this.sysConfig[fn] = isBfModern || isCfModern ? Number.parseInt(fv, 10) / 1e3 : Number.parseInt(fv, 10);
  };
  const divide100Handler = (fn, fv) => {
    this.sysConfig[fn] = Number.parseInt(fv, 10) / 100;
  };
  const stringHandler = (fn, fv) => {
    this.sysConfig[fn] = fv;
  };
  const rcExpoRateHandler = (fn, fv) => {
    if (stringHasComma(fv)) {
      this.sysConfig[fn] = parseCommaSeparatedString(fv);
    } else {
      this.sysConfig[fn][0] = Number.parseInt(fv, 10);
      this.sysConfig[fn][1] = Number.parseInt(fv, 10);
    }
  };
  const pidArrayPushHandler = (_fn, fv) => {
    const values = parseCommaSeparatedString(fv);
    this.sysConfig["rollPID"].push(values[0]);
    this.sysConfig["pitchPID"].push(values[1]);
    this.sysConfig["yawPID"].push(values[2]);
  };
  const currentMeterHandler = (_fn, fv) => {
    const params = parseCommaSeparatedString(fv);
    this.sysConfig.currentMeterOffset = params[0];
    this.sysConfig.currentMeterScale = params[1];
  };
  const gyroScaleHandler = (_fn, fv) => {
    this.sysConfig.gyroScale = hexToFloat(fv);
    if (this.sysConfig.firmwareType === FIRMWARE_TYPE_INAV || this.sysConfig.firmwareType === FIRMWARE_TYPE_CLEANFLIGHT || this.sysConfig.firmwareType === FIRMWARE_TYPE_BETAFLIGHT) {
      this.sysConfig.gyroScale *= Math.PI / 180 * 1e-6;
    }
  };
  const noopHandler = () => {
  };
  const HEADER_HANDLERS = {};
  for (const field of PARSE_INT_FIELDS) {
    HEADER_HANDLERS[field] = parseIntHandler;
  }
  for (const field of CSV_FIELDS) {
    HEADER_HANDLERS[field] = csvHandler;
  }
  for (const field of VERSION_CONDITIONAL_INT_FIELDS) {
    HEADER_HANDLERS[field] = versionCondIntHandler;
  }
  for (const field of VERSION_CONDITIONAL_CSV_FIELDS) {
    HEADER_HANDLERS[field] = versionCondCsvHandler;
  }
  for (const field of ACCEL_LIMIT_FIELDS) {
    HEADER_HANDLERS[field] = accelLimitHandler;
  }
  for (const field of DIVIDE_100_FIELDS) {
    HEADER_HANDLERS[field] = divide100Handler;
  }
  for (const field of STRING_FIELDS) {
    HEADER_HANDLERS[field] = stringHandler;
  }
  HEADER_HANDLERS["I interval"] = (_fn, fv) => {
    this.sysConfig.frameIntervalI = Number.parseInt(fv, 10);
    if (this.sysConfig.frameIntervalI < 1) {
      this.sysConfig.frameIntervalI = 1;
    }
  };
  HEADER_HANDLERS["P interval"] = (_fn, fv) => {
    const slashIdx = fv.indexOf("/");
    if (slashIdx === -1) {
      this.sysConfig.frameIntervalPNum = 1;
      this.sysConfig.frameIntervalPDenom = Number.parseInt(fv, 10);
    } else {
      this.sysConfig.frameIntervalPNum = Number.parseInt(fv.substring(0, slashIdx), 10);
      this.sysConfig.frameIntervalPDenom = Number.parseInt(fv.substring(slashIdx + 1), 10);
    }
  };
  HEADER_HANDLERS["P denom"] = noopHandler;
  HEADER_HANDLERS["P ratio"] = noopHandler;
  HEADER_HANDLERS["Data version"] = (_fn, fv) => {
    dataVersion = Number.parseInt(fv, 10);
  };
  HEADER_HANDLERS["Firmware type"] = (_fn, fv) => {
    this.sysConfig.firmwareType = fv === "Cleanflight" ? FIRMWARE_TYPE_CLEANFLIGHT : FIRMWARE_TYPE_BASEFLIGHT;
  };
  HEADER_HANDLERS["minthrottle"] = (fn, fv) => {
    this.sysConfig[fn] = Number.parseInt(fv, 10);
    this.sysConfig.motorOutput[0] = this.sysConfig[fn];
  };
  HEADER_HANDLERS["maxthrottle"] = (fn, fv) => {
    this.sysConfig[fn] = Number.parseInt(fv, 10);
    this.sysConfig.motorOutput[1] = this.sysConfig[fn];
  };
  HEADER_HANDLERS["rc_expo"] = rcExpoRateHandler;
  HEADER_HANDLERS["rc_rates"] = rcExpoRateHandler;
  HEADER_HANDLERS["rcYawExpo"] = (_fn, fv) => {
    this.sysConfig["rc_expo"][2] = Number.parseInt(fv, 10);
  };
  HEADER_HANDLERS["rcYawRate"] = (_fn, fv) => {
    this.sysConfig["rc_rates"][2] = Number.parseInt(fv, 10);
  };
  HEADER_HANDLERS["superExpoFactor"] = (_fn, fv) => {
    if (stringHasComma(fv)) {
      const expoParams = parseCommaSeparatedString(fv);
      this.sysConfig.superExpoFactor = expoParams[0];
      this.sysConfig.superExpoFactorYaw = expoParams[1];
    } else {
      this.sysConfig.superExpoFactor = Number.parseInt(fv, 10);
    }
  };
  HEADER_HANDLERS["magPID"] = (_fn, fv) => {
    this.sysConfig.magPID = parseCommaSeparatedString(fv, 3);
  };
  HEADER_HANDLERS["d_min"] = pidArrayPushHandler;
  HEADER_HANDLERS["d_max"] = pidArrayPushHandler;
  HEADER_HANDLERS["ff_weight"] = pidArrayPushHandler;
  HEADER_HANDLERS["vbatcellvoltage"] = (_fn, fv) => {
    const params = parseCommaSeparatedString(fv);
    this.sysConfig.vbatmincellvoltage = params[0];
    this.sysConfig.vbatwarningcellvoltage = params[1];
    this.sysConfig.vbatmaxcellvoltage = params[2];
  };
  HEADER_HANDLERS["currentMeter"] = currentMeterHandler;
  HEADER_HANDLERS["currentSensor"] = currentMeterHandler;
  HEADER_HANDLERS["gyro.scale"] = gyroScaleHandler;
  HEADER_HANDLERS["gyro_scale"] = gyroScaleHandler;
  HEADER_HANDLERS["Firmware revision"] = (fn, fv) => {
    parseFirmwareRevision(fv);
    this.sysConfig[fn] = fv;
  };
  HEADER_HANDLERS["DeviceUID"] = (_fn, fv) => {
    this.sysConfig.deviceUID = fv;
  };
  const parseHeaderLine = () => {
    const COLON = ":".codePointAt(0);
    let separatorPos = false;
    if (stream.peekChar() !== " ") {
      return;
    }
    stream.readChar();
    const lineStart = stream.pos;
    for (; stream.pos < lineStart + 1024 && stream.pos < stream.end; stream.pos++) {
      if (separatorPos === false && stream.data[stream.pos] === COLON) {
        separatorPos = stream.pos;
      }
      if (stream.data[stream.pos] === NEWLINE || stream.data[stream.pos] === 0) {
        break;
      }
    }
    if (stream.data[stream.pos] !== NEWLINE || separatorPos === false) {
      return;
    }
    const lineEnd = stream.pos;
    const fieldName = translateFieldName(
      asciiArrayToString(stream.data.subarray(lineStart, separatorPos))
    );
    const fieldValue = asciiArrayToString(
      stream.data.subarray(separatorPos + 1, lineEnd)
    );
    const handler = HEADER_HANDLERS[fieldName];
    if (handler) {
      handler(fieldName, fieldValue);
    } else if (!parseFieldDefinition(fieldName, fieldValue)) {
      console.log(`Ignoring unsupported header ${fieldName} ${fieldValue}`);
      this.sysConfig.unknownHeaders ??= [];
      this.sysConfig.unknownHeaders.push({
        name: fieldName,
        value: fieldValue
      });
    }
  };
  function invalidateMainStream() {
    mainStreamIsValid = false;
    mainHistory[0] = mainHistoryRing ? mainHistoryRing[0] : null;
    mainHistory[1] = null;
    mainHistory[2] = null;
  }
  const updateFieldStatistics = (frameType, frame) => {
    const fieldStats = this.stats.frame[frameType].field;
    for (let i = 0; i < frame.length; i++) {
      if (!fieldStats[i]) {
        fieldStats[i] = {
          max: frame[i],
          min: frame[i]
        };
      } else {
        fieldStats[i].max = Math.max(frame[i], fieldStats[i].max);
        fieldStats[i].min = Math.min(frame[i], fieldStats[i].min);
      }
    }
  };
  const completeIntraframe = (frameType, frameStart, frameEnd, raw) => {
    let acceptFrame = true;
    if (!raw && lastMainFrameIteration !== -1) {
      acceptFrame = mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION] >= lastMainFrameIteration && mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION] < lastMainFrameIteration + MAXIMUM_ITERATION_JUMP_BETWEEN_FRAMES && mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME] >= lastMainFrameTime && mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME] < lastMainFrameTime + MAXIMUM_TIME_JUMP_BETWEEN_FRAMES;
    }
    if (acceptFrame) {
      this.stats.intentionallyAbsentIterations += countIntentionallySkippedFramesTo(
        mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION]
      );
      lastMainFrameIteration = mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION];
      lastMainFrameTime = mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
      mainStreamIsValid = true;
      updateFieldStatistics(frameType, mainHistory[0]);
    } else {
      invalidateMainStream();
    }
    if (this.onFrameReady) {
      this.onFrameReady(
        mainStreamIsValid,
        mainHistory[0],
        frameType,
        frameStart,
        frameEnd - frameStart
      );
    }
    mainHistory[1] = mainHistory[0];
    mainHistory[2] = mainHistory[0];
    if (mainHistory[0] === mainHistoryRing[0])
      mainHistory[0] = mainHistoryRing[1];
    else if (mainHistory[0] === mainHistoryRing[1])
      mainHistory[0] = mainHistoryRing[2];
    else mainHistory[0] = mainHistoryRing[0];
    return mainStreamIsValid;
  };
  const shouldHaveFrame = (frameIndex) => {
    return (frameIndex % this.sysConfig.frameIntervalI + this.sysConfig.frameIntervalPNum - 1) % this.sysConfig.frameIntervalPDenom < this.sysConfig.frameIntervalPNum;
  };
  function parseFrame(frameDef, current, previous, previous2, skippedFrames, raw) {
    const predictor = frameDef.predictor, encoding = frameDef.encoding, values = new Array(8);
    let i, j, groupCount;
    i = 0;
    while (i < frameDef.count) {
      let value;
      if (predictor[i] === FLIGHT_LOG_FIELD_PREDICTOR_INC) {
        current[i] = skippedFrames + 1;
        if (previous) current[i] += previous[i];
        i++;
      } else {
        switch (encoding[i]) {
          case FLIGHT_LOG_FIELD_ENCODING_SIGNED_VB:
            value = stream.readSignedVB();
            break;
          case FLIGHT_LOG_FIELD_ENCODING_UNSIGNED_VB:
            value = stream.readUnsignedVB();
            break;
          case FLIGHT_LOG_FIELD_ENCODING_NEG_14BIT:
            value = -signExtend14Bit(stream.readUnsignedVB());
            break;
          case FLIGHT_LOG_FIELD_ENCODING_TAG8_4S16:
            if (dataVersion < 2) stream.readTag8_4S16_v1(values);
            else stream.readTag8_4S16_v2(values);
            for (j = 0; j < 4; j++, i++)
              current[i] = applyPrediction(
                i,
                raw ? FLIGHT_LOG_FIELD_PREDICTOR_0 : predictor[i],
                values[j],
                current,
                previous,
                previous2
              );
            continue;
          case FLIGHT_LOG_FIELD_ENCODING_TAG2_3S32:
            stream.readTag2_3S32(values);
            for (j = 0; j < 3; j++, i++)
              current[i] = applyPrediction(
                i,
                raw ? FLIGHT_LOG_FIELD_PREDICTOR_0 : predictor[i],
                values[j],
                current,
                previous,
                previous2
              );
            continue;
          case FLIGHT_LOG_FIELD_ENCODING_TAG2_3SVARIABLE:
            stream.readTag2_3SVariable(values);
            for (j = 0; j < 3; j++, i++)
              current[i] = applyPrediction(
                i,
                raw ? FLIGHT_LOG_FIELD_PREDICTOR_0 : predictor[i],
                values[j],
                current,
                previous,
                previous2
              );
            continue;
          case FLIGHT_LOG_FIELD_ENCODING_TAG8_8SVB:
            for (j = i + 1; j < i + 8 && j < frameDef.count; j++) {
              if (encoding[j] !== FLIGHT_LOG_FIELD_ENCODING_TAG8_8SVB) {
                break;
              }
            }
            groupCount = j - i;
            stream.readTag8_8SVB(values, groupCount);
            for (j = 0; j < groupCount; j++, i++)
              current[i] = applyPrediction(
                i,
                raw ? FLIGHT_LOG_FIELD_PREDICTOR_0 : predictor[i],
                values[j],
                current,
                previous,
                previous2
              );
            continue;
          case FLIGHT_LOG_FIELD_ENCODING_NULL:
            value = 0;
            break;
          default:
            if (encoding[i] === void 0)
              throw `Missing field encoding header for field #${i} '${frameDef.name[i]}'`;
            else throw `Unsupported field encoding ${encoding[i]}`;
        }
        current[i] = applyPrediction(
          i,
          raw ? FLIGHT_LOG_FIELD_PREDICTOR_0 : predictor[i],
          value,
          current,
          previous,
          previous2
        );
        i++;
      }
    }
  }
  const parseIntraframe = (raw) => {
    const current = mainHistory[0], previous = mainHistory[1];
    parseFrame(this.frameDefs.I, current, previous, null, 0, raw);
  };
  const completeGPSHomeFrame = (frameType, frameStart, frameEnd, _raw) => {
    updateFieldStatistics(frameType, gpsHomeHistory[0]);
    this.setGPSHomeHistory(gpsHomeHistory[0]);
    if (this.onFrameReady) {
      this.onFrameReady(
        true,
        gpsHomeHistory[0],
        frameType,
        frameStart,
        frameEnd - frameStart
      );
    }
    return true;
  };
  const completeGPSFrame = (frameType, frameStart, frameEnd, _raw) => {
    if (gpsHomeIsValid) {
      updateFieldStatistics(frameType, lastGPS);
    }
    if (this.onFrameReady) {
      this.onFrameReady(
        gpsHomeIsValid,
        lastGPS,
        frameType,
        frameStart,
        frameEnd - frameStart
      );
    }
    return gpsHomeIsValid;
  };
  const completeSlowFrame = (frameType, frameStart, frameEnd, _raw) => {
    updateFieldStatistics(frameType, lastSlow);
    if (this.onFrameReady) {
      this.onFrameReady(
        true,
        lastSlow,
        frameType,
        frameStart,
        frameEnd - frameStart
      );
    }
    return true;
  };
  const completeInterframe = (frameType, frameStart, frameEnd, raw) => {
    if (mainStreamIsValid && !raw && (mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME] > lastMainFrameTime + MAXIMUM_TIME_JUMP_BETWEEN_FRAMES || mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION] > lastMainFrameIteration + MAXIMUM_ITERATION_JUMP_BETWEEN_FRAMES)) {
      mainStreamIsValid = false;
    }
    if (mainStreamIsValid) {
      lastMainFrameIteration = mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION];
      lastMainFrameTime = mainHistory[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
      this.stats.intentionallyAbsentIterations += lastSkippedFrames;
      updateFieldStatistics(frameType, mainHistory[0]);
    }
    if (this.onFrameReady) {
      this.onFrameReady(
        mainStreamIsValid,
        mainHistory[0],
        frameType,
        frameStart,
        frameEnd - frameStart
      );
    }
    if (mainStreamIsValid) {
      mainHistory[2] = mainHistory[1];
      mainHistory[1] = mainHistory[0];
      if (mainHistory[0] === mainHistoryRing[0])
        mainHistory[0] = mainHistoryRing[1];
      else if (mainHistory[0] === mainHistoryRing[1])
        mainHistory[0] = mainHistoryRing[2];
      else mainHistory[0] = mainHistoryRing[0];
    }
    return mainStreamIsValid;
  };
  const applyPrediction = (fieldIndex, predictor, value, current, previous, previous2) => {
    switch (predictor) {
      case FLIGHT_LOG_FIELD_PREDICTOR_0:
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_MINTHROTTLE:
        value = Math.trunc(value) + this.sysConfig.minthrottle;
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_MINMOTOR:
        value = Math.trunc(value) + Math.trunc(this.sysConfig.motorOutput[0]);
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_1500:
        value += 1500;
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_MOTOR_0:
        if (this.frameDefs.I.nameToIndex["motor[0]"] === void 0) {
          throw "Attempted to base I-field prediction on motor0 before it was read";
        }
        value += current[this.frameDefs.I.nameToIndex["motor[0]"]];
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_VBATREF:
        value += this.sysConfig.vbatref;
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_PREVIOUS:
        if (!previous) break;
        value += previous[fieldIndex];
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_STRAIGHT_LINE:
        if (!previous) break;
        value += 2 * previous[fieldIndex] - previous2[fieldIndex];
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_AVERAGE_2:
        if (!previous) break;
        value += ~~((previous[fieldIndex] + previous2[fieldIndex]) / 2);
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_HOME_COORD:
        if (this.frameDefs.H?.nameToIndex["GPS_home[0]"] === void 0) {
          throw "Attempted to base prediction on GPS home position without GPS home frame definition";
        }
        value += gpsHomeHistory[1][this.frameDefs.H.nameToIndex["GPS_home[0]"]];
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_HOME_COORD_1:
        if (this.frameDefs.H?.nameToIndex["GPS_home[1]"] === void 0) {
          throw "Attempted to base prediction on GPS home position without GPS home frame definition";
        }
        value += gpsHomeHistory[1][this.frameDefs.H.nameToIndex["GPS_home[1]"]];
        break;
      case FLIGHT_LOG_FIELD_PREDICTOR_LAST_MAIN_FRAME_TIME:
        if (mainHistory[1])
          value += mainHistory[1][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
        break;
      default:
        throw `Unsupported field predictor ${predictor}`;
    }
    return value;
  };
  function countIntentionallySkippedFrames() {
    let count = 0, frameIndex;
    if (lastMainFrameIteration === -1) {
      return 0;
    } else {
      for (frameIndex = lastMainFrameIteration + 1; !shouldHaveFrame(frameIndex); frameIndex++) {
        count++;
      }
    }
    return count;
  }
  function countIntentionallySkippedFramesTo(targetIteration) {
    let count = 0, frameIndex;
    if (lastMainFrameIteration === -1) {
      return 0;
    } else {
      for (frameIndex = lastMainFrameIteration + 1; frameIndex < targetIteration; frameIndex++) {
        if (!shouldHaveFrame(frameIndex)) {
          count++;
        }
      }
    }
    return count;
  }
  const parseInterframe = (raw) => {
    const current = mainHistory[0], previous = mainHistory[1], previous2 = mainHistory[2];
    lastSkippedFrames = countIntentionallySkippedFrames();
    parseFrame(
      this.frameDefs.P,
      current,
      previous,
      previous2,
      lastSkippedFrames,
      raw
    );
  };
  const parseGPSFrame = (raw) => {
    if (this.frameDefs.G) {
      parseFrame(this.frameDefs.G, lastGPS, null, null, 0, raw);
    }
  };
  const parseGPSHomeFrame = (raw) => {
    if (this.frameDefs.H) {
      parseFrame(this.frameDefs.H, gpsHomeHistory[0], null, null, 0, raw);
    }
  };
  const parseSlowFrame = (raw) => {
    if (this.frameDefs.S) {
      parseFrame(this.frameDefs.S, lastSlow, null, null, 0, raw);
    }
  };
  const completeEventFrame = (frameType, frameStart, frameEnd, _raw) => {
    if (lastEvent) {
      switch (lastEvent.event) {
        case FlightLogEvent.LOGGING_RESUME:
          lastMainFrameIteration = lastEvent.data.logIteration;
          lastMainFrameTime = lastEvent.data.currentTime;
          break;
      }
      if (this.onFrameReady) {
        this.onFrameReady(
          true,
          lastEvent,
          frameType,
          frameStart,
          frameEnd - frameStart
        );
      }
      return true;
    }
    return false;
  };
  const TWITCH_TEST_NAMES = {
    1: "Response Time->",
    2: "Half Setpoint Time->",
    3: "Setpoint Time->",
    4: "Negative Setpoint->",
    5: "Initial Setpoint->"
  };
  function parseInflightAdjustment(data) {
    const tmp = stream.readU8();
    data.name = "Unknown";
    data.func = tmp & 127;
    data.value = tmp < 128 ? stream.readSignedVB() : uint32ToFloat(stream.readU32());
    const descr = INFLIGHT_ADJUSTMENT_FUNCTIONS[data.func];
    if (descr !== void 0) {
      data.name = descr.name;
      let scale = descr.scale ?? 1;
      if (tmp >= 128 && descr.scalef !== void 0) {
        scale = descr.scalef;
      }
      data.value = Math.round(data.value * scale * 1e4) / 1e4;
    }
  }
  function parseEventFrame(_raw) {
    const END_OF_LOG_MESSAGE = "End of log\0", eventType = stream.readByte();
    lastEvent = {
      event: eventType,
      data: {}
    };
    switch (eventType) {
      case FlightLogEvent.SYNC_BEEP:
        lastEvent.data.time = stream.readUnsignedVB();
        lastEvent.time = lastEvent.data.time;
        break;
      case FlightLogEvent.FLIGHT_MODE:
        lastEvent.data.newFlags = stream.readUnsignedVB();
        lastEvent.data.lastFlags = stream.readUnsignedVB();
        break;
      case FlightLogEvent.DISARM:
        lastEvent.data.reason = stream.readUnsignedVB();
        break;
      case FlightLogEvent.AUTOTUNE_CYCLE_START: {
        lastEvent.data.phase = stream.readByte();
        const cycleAndRising = stream.readByte();
        lastEvent.data.cycle = cycleAndRising & 127;
        lastEvent.data.rising = cycleAndRising >> 7 & 1;
        lastEvent.data.p = stream.readByte();
        lastEvent.data.i = stream.readByte();
        lastEvent.data.d = stream.readByte();
        break;
      }
      case FlightLogEvent.AUTOTUNE_CYCLE_RESULT:
        lastEvent.data.overshot = stream.readByte();
        lastEvent.data.p = stream.readByte();
        lastEvent.data.i = stream.readByte();
        lastEvent.data.d = stream.readByte();
        break;
      case FlightLogEvent.AUTOTUNE_TARGETS:
        lastEvent.data.currentAngle = stream.readS16() / 10;
        lastEvent.data.targetAngle = stream.readS8();
        lastEvent.data.targetAngleAtPeak = stream.readS8();
        lastEvent.data.firstPeakAngle = stream.readS16() / 10;
        lastEvent.data.secondPeakAngle = stream.readS16() / 10;
        break;
      case FlightLogEvent.GTUNE_CYCLE_RESULT:
        lastEvent.data.axis = stream.readU8();
        lastEvent.data.gyroAVG = stream.readSignedVB();
        lastEvent.data.newP = stream.readS16();
        break;
      case FlightLogEvent.INFLIGHT_ADJUSTMENT:
        parseInflightAdjustment(lastEvent.data);
        break;
      case FlightLogEvent.TWITCH_TEST: {
        const stage = stream.readU8();
        lastEvent.data.name = TWITCH_TEST_NAMES[stage];
        lastEvent.data.value = uint32ToFloat(stream.readU32());
        break;
      }
      case FlightLogEvent.LOGGING_RESUME:
        lastEvent.data.logIteration = stream.readUnsignedVB();
        lastEvent.data.currentTime = stream.readUnsignedVB();
        break;
      case FlightLogEvent.LOG_END: {
        const endMessage = stream.readString(END_OF_LOG_MESSAGE.length);
        if (endMessage === END_OF_LOG_MESSAGE) {
          stream.end = stream.pos;
        } else {
          lastEvent = null;
        }
        break;
      }
      default:
        lastEvent = null;
    }
  }
  function getFrameType(command) {
    return frameTypes[command];
  }
  this.resetDataState = function() {
    lastSkippedFrames = 0;
    lastMainFrameIteration = -1;
    lastMainFrameTime = -1;
    invalidateMainStream();
    gpsHomeIsValid = false;
    lastEvent = null;
  };
  this.resetAllState = function() {
    this.resetStats();
    const completeSysConfig2 = {
      ...defaultSysConfig,
      ...defaultSysConfigExtension
    };
    this.sysConfig = Object.create(completeSysConfig2);
    this.frameDefs = {};
    this.resetDataState();
  };
  const isFrameDefComplete = (frameDef) => {
    return frameDef && frameDef.count > 0 && frameDef.encoding.length === frameDef.count && frameDef.predictor.length === frameDef.count;
  };
  this.parseHeader = function(startOffset, endOffset) {
    this.resetAllState();
    stream.start = startOffset === void 0 ? stream.pos : startOffset;
    stream.pos = stream.start;
    stream.end = endOffset === void 0 ? stream.end : endOffset;
    stream.eof = false;
    mainloop: while (true) {
      const command = stream.readChar();
      switch (command) {
        case "H":
          parseHeaderLine();
          break;
        case EOF2:
          break mainloop;
        default:
          if (getFrameType(command)) {
            stream.unreadChar(command);
            break mainloop;
          }
          break;
      }
    }
    adjustFieldDefsList(
      this.sysConfig.firmwareType,
      this.sysConfig.firmwareVersion
    );
    FlightLogFieldPresenter.adjustDebugDefsList(
      this.sysConfig.firmwareType,
      this.sysConfig.firmwareVersion
    );
    if (!isFrameDefComplete(this.frameDefs.I)) {
      throw "Log is missing required definitions for I frames, header may be corrupt";
    }
    if (!this.frameDefs.P) {
      throw "Log is missing required definitions for P frames, header may be corrupt";
    }
    this.frameDefs.P.count = this.frameDefs.I.count;
    this.frameDefs.P.name = this.frameDefs.I.name;
    this.frameDefs.P.nameToIndex = this.frameDefs.I.nameToIndex;
    this.frameDefs.P.signed = this.frameDefs.I.signed;
    if (!isFrameDefComplete(this.frameDefs.P)) {
      throw "Log is missing required definitions for P frames, header may be corrupt";
    }
    mainHistoryRing = [
      new Array(this.frameDefs.I.count),
      new Array(this.frameDefs.I.count),
      new Array(this.frameDefs.I.count)
    ];
    if (this.frameDefs.H && this.frameDefs.G) {
      gpsHomeHistory = [
        new Array(this.frameDefs.H.count),
        new Array(this.frameDefs.H.count)
      ];
      lastGPS = new Array(this.frameDefs.G.count);
      for (let i = 1; i < this.frameDefs.G.count; i++) {
        if (this.frameDefs.G.predictor[i - 1] === FLIGHT_LOG_FIELD_PREDICTOR_HOME_COORD && this.frameDefs.G.predictor[i] === FLIGHT_LOG_FIELD_PREDICTOR_HOME_COORD) {
          this.frameDefs.G.predictor[i] = FLIGHT_LOG_FIELD_PREDICTOR_HOME_COORD_1;
        }
      }
    } else {
      gpsHomeHistory = [];
      lastGPS = [];
    }
    if (this.frameDefs.S) {
      lastSlow = new Array(this.frameDefs.S.count);
    } else {
      lastSlow = [];
    }
  };
  this.setGPSHomeHistory = function(newGPSHome) {
    if (newGPSHome.length === this.frameDefs.H.count) {
      for (let i = 0; i < newGPSHome.length; i++) {
        gpsHomeHistory[1][i] = newGPSHome[i];
      }
      gpsHomeIsValid = true;
    } else {
      gpsHomeIsValid = false;
    }
  };
  this.parseLogData = function(raw, startOffset, endOffset) {
    let looksLikeFrameCompleted, prematureEof = false, frameStart = 0, frameType, lastFrameType = null;
    invalidateMainStream();
    stream.start = startOffset === void 0 ? stream.pos : startOffset;
    stream.pos = stream.start;
    stream.end = endOffset === void 0 ? stream.end : endOffset;
    stream.eof = false;
    while (true) {
      const command = stream.readChar();
      if (lastFrameType) {
        const lastFrameSize = stream.pos - frameStart;
        looksLikeFrameCompleted = getFrameType(command) || !prematureEof && command === EOF2;
        if (!this.stats.frame[lastFrameType.marker]) {
          this.stats.frame[lastFrameType.marker] = {
            bytes: 0,
            sizeCount: new Int32Array(
              256
            ),
            validCount: 0,
            corruptCount: 0,
            desyncCount: 0,
            field: []
          };
        }
        const frameTypeStats = this.stats.frame[lastFrameType.marker];
        if (lastFrameSize <= FLIGHT_LOG_MAX_FRAME_LENGTH && looksLikeFrameCompleted) {
          let frameAccepted = true;
          if (lastFrameType.complete)
            frameAccepted = lastFrameType.complete(
              lastFrameType.marker,
              frameStart,
              stream.pos,
              raw
            );
          if (frameAccepted) {
            frameTypeStats.bytes += lastFrameSize;
            frameTypeStats.sizeCount[lastFrameSize]++;
            frameTypeStats.validCount++;
          } else {
            frameTypeStats.desyncCount++;
          }
        } else {
          mainStreamIsValid = false;
          frameTypeStats.corruptCount++;
          this.stats.totalCorruptFrames++;
          stream.pos = frameStart + 1;
          lastFrameType = null;
          prematureEof = false;
          stream.eof = false;
          continue;
        }
      }
      if (command === EOF2) {
        break;
      }
      frameStart = stream.pos - 1;
      frameType = getFrameType(command);
      if (frameType && (command === "E" || this.frameDefs[command])) {
        lastFrameType = frameType;
        frameType.parse(raw);
        if (stream.eof) {
          prematureEof = true;
        }
      } else {
        mainStreamIsValid = false;
        lastFrameType = null;
      }
    }
    this.stats.totalBytes += stream.end - stream.start;
    return true;
  };
  const frameTypes = {
    I: { marker: "I", parse: parseIntraframe, complete: completeIntraframe },
    P: { marker: "P", parse: parseInterframe, complete: completeInterframe },
    G: { marker: "G", parse: parseGPSFrame, complete: completeGPSFrame },
    H: {
      marker: "H",
      parse: parseGPSHomeFrame,
      complete: completeGPSHomeFrame
    },
    S: { marker: "S", parse: parseSlowFrame, complete: completeSlowFrame },
    E: { marker: "E", parse: parseEventFrame, complete: completeEventFrame }
  };
  const stream = new ArrayDataStream(logData);
}
FlightLogParser.prototype.resetStats = function() {
  this.stats = {
    totalBytes: 0,
    // Number of frames that failed to decode:
    totalCorruptFrames: 0,
    //If our sampling rate is less than 1, we won't log every loop iteration, and that is accounted for here:
    intentionallyAbsentIterations: 0,
    // Statistics for each frame type ("I", "P" etc)
    frame: {}
  };
};
FlightLogParser.prototype.FLIGHT_LOG_START_MARKER = asciiStringToByteArray(
  "H Product:Blackbox flight data recorder by Nicholas Sherlock\n"
);
FlightLogParser.prototype.FLIGHT_LOG_FIELD_UNSIGNED = 0;
FlightLogParser.prototype.FLIGHT_LOG_FIELD_SIGNED = 1;
FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION = 0;
FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME = 1;

// src/imu.js
function IMU(copyFrom) {
  const RAD = Math.PI / 180, ROLL = 0, PITCH = 1, YAW = 2, gyro_cmpf_factor = 600, magneticDeclination = 0, INV_GYR_CMPF_FACTOR = 1 / (gyro_cmpf_factor + 1);
  function normalizeVector(src, dest) {
    const length = Math.hypot(src.X, src.Y, src.Z);
    if (length !== 0) {
      dest.X = src.X / length;
      dest.Y = src.Y / length;
      dest.Z = src.Z / length;
    }
  }
  function rotateVector(v, delta) {
    const v_tmp = { X: v.X, Y: v.Y, Z: v.Z };
    const mat = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0]
    ];
    const cosx = Math.cos(delta[ROLL]);
    const sinx = Math.sin(delta[ROLL]);
    const cosy = Math.cos(delta[PITCH]);
    const siny = Math.sin(delta[PITCH]);
    const cosz = Math.cos(delta[YAW]);
    const sinz = Math.sin(delta[YAW]);
    const coszcosx = cosz * cosx;
    const sinzcosx = sinz * cosx;
    const coszsinx = sinx * cosz;
    const sinzsinx = sinx * sinz;
    mat[0][0] = cosz * cosy;
    mat[0][1] = -cosy * sinz;
    mat[0][2] = siny;
    mat[1][0] = sinzcosx + coszsinx * siny;
    mat[1][1] = coszcosx - sinzsinx * siny;
    mat[1][2] = -sinx * cosy;
    mat[2][0] = sinzsinx - coszcosx * siny;
    mat[2][1] = coszsinx + sinzcosx * siny;
    mat[2][2] = cosy * cosx;
    v.X = v_tmp.X * mat[0][0] + v_tmp.Y * mat[1][0] + v_tmp.Z * mat[2][0];
    v.Y = v_tmp.X * mat[0][1] + v_tmp.Y * mat[1][1] + v_tmp.Z * mat[2][1];
    v.Z = v_tmp.X * mat[0][2] + v_tmp.Y * mat[1][2] + v_tmp.Z * mat[2][2];
  }
  function calculateHeading(vec, roll, pitch) {
    const cosineRoll = Math.cos(roll);
    const sineRoll = Math.sin(roll);
    const cosinePitch = Math.cos(pitch);
    const sinePitch = Math.sin(pitch);
    const headingX = vec.X * cosinePitch + vec.Y * sineRoll * sinePitch + vec.Z * sinePitch * cosineRoll;
    const headingY = vec.Y * cosineRoll - vec.Z * sineRoll;
    let heading = Math.atan2(headingY, headingX) + magneticDeclination / 10 * RAD;
    heading += 2 * Math.PI;
    if (heading > 2 * Math.PI) {
      heading -= 2 * Math.PI;
    }
    return heading;
  }
  this.updateEstimatedAttitude = function(gyroADC, accSmooth, currentTime, acc_1G, gyroScale, _magADC) {
    let accMag = 0;
    let deltaTime;
    const deltaGyroAngle = [0, 0, 0];
    if (this.previousTime === false) {
      deltaTime = 1;
    } else {
      deltaTime = currentTime - this.previousTime;
    }
    const scale = deltaTime * gyroScale;
    this.previousTime = currentTime;
    for (let axis = 0; axis < 3; axis++) {
      deltaGyroAngle[axis] = gyroADC[axis] * scale;
      accMag += accSmooth[axis] * accSmooth[axis];
    }
    accMag = accMag * 100 / (acc_1G * acc_1G);
    rotateVector(this.estimateGyro, deltaGyroAngle);
    if (72 < accMag && accMag < 133) {
      this.estimateGyro.X = (this.estimateGyro.X * gyro_cmpf_factor + accSmooth[0]) * INV_GYR_CMPF_FACTOR;
      this.estimateGyro.Y = (this.estimateGyro.Y * gyro_cmpf_factor + accSmooth[1]) * INV_GYR_CMPF_FACTOR;
      this.estimateGyro.Z = (this.estimateGyro.Z * gyro_cmpf_factor + accSmooth[2]) * INV_GYR_CMPF_FACTOR;
    }
    const attitude = {
      roll: Math.atan2(this.estimateGyro.Y, this.estimateGyro.Z),
      pitch: Math.atan2(
        -this.estimateGyro.X,
        Math.sqrt(
          this.estimateGyro.Y * this.estimateGyro.Y + this.estimateGyro.Z * this.estimateGyro.Z
        )
      )
    };
    rotateVector(this.EstN, deltaGyroAngle);
    normalizeVector(this.EstN, this.EstN);
    attitude.heading = calculateHeading(
      this.EstN,
      attitude.roll,
      attitude.pitch
    );
    return attitude;
  };
  if (copyFrom) {
    this.copyStateFrom(copyFrom);
  } else {
    this.reset();
  }
}
IMU.prototype.reset = function() {
  this.estimateGyro = { X: 0, Y: 0, Z: 0 };
  this.EstN = { X: 1, Y: 0, Z: 0 };
  this.estimateMag = { X: 0, Y: 0, Z: 0 };
  this.previousTime = false;
};
IMU.prototype.copyStateFrom = function(that) {
  this.estimateGyro = {
    X: that.estimateGyro.X,
    Y: that.estimateGyro.Y,
    Z: that.estimateGyro.Z
  };
  this.estimateMag = {
    X: that.estimateMag.X,
    Y: that.estimateMag.Y,
    Z: that.estimateMag.Z
  };
  this.EstN = {
    X: that.EstN.X,
    Y: that.EstN.Y,
    Z: that.EstN.Z
  };
  this.previousTime = that.previousTime;
};

// src/flightlog_index.js
function FlightLogIndex(logData) {
  const that = this;
  let logBeginOffsets = false;
  let intraframeDirectories = false;
  function buildLogOffsetsIndex() {
    const stream = new ArrayDataStream(logData);
    let i;
    let logStart;
    logBeginOffsets = [];
    for (i = 0; ; i++) {
      logStart = stream.nextOffsetOf(
        FlightLogParser.prototype.FLIGHT_LOG_START_MARKER
      );
      if (logStart === -1) {
        logBeginOffsets.push(stream.end);
        break;
      }
      logBeginOffsets.push(logStart);
      stream.pos = logStart + FlightLogParser.prototype.FLIGHT_LOG_START_MARKER.length;
    }
  }
  function buildIntraframeDirectories() {
    const parser = new FlightLogParser(logData, that);
    intraframeDirectories = [];
    for (let i = 0; i < that.getLogCount(); i++) {
      const intraIndex = {
        times: [],
        offsets: [],
        avgThrottle: [],
        maxRC: [],
        maxMotorDiff: [],
        initialIMU: [],
        initialSlow: [],
        initialGPSHome: [],
        initialGPS: [],
        hasEvent: [],
        minTime: false,
        maxTime: false,
        unLoggedTime: 0
      };
      const imu = new IMU();
      let iframeCount = 0;
      const motorFields = [];
      const maxRCFields = [];
      let throttleTotal;
      let rcTotal;
      let maxMotor;
      let minMotor;
      let parsedHeader;
      let sawEndMarker = false;
      try {
        parser.parseHeader(logBeginOffsets[i], logBeginOffsets[i + 1]);
        parsedHeader = true;
      } catch (e) {
        console.log(`Error parsing header of log #${i + 1}: ${e}`);
        intraIndex.error = e;
        parsedHeader = false;
      }
      if (parsedHeader) {
        const sysConfig = parser.sysConfig;
        const mainFrameDef = parser.frameDefs.I;
        const gyroADC = [
          mainFrameDef.nameToIndex["gyroADC[0]"],
          mainFrameDef.nameToIndex["gyroADC[1]"],
          mainFrameDef.nameToIndex["gyroADC[2]"]
        ];
        const accSmooth = [
          mainFrameDef.nameToIndex["accSmooth[0]"],
          mainFrameDef.nameToIndex["accSmooth[1]"],
          mainFrameDef.nameToIndex["accSmooth[2]"]
        ];
        let magADC = [
          mainFrameDef.nameToIndex["magADC[0]"],
          mainFrameDef.nameToIndex["magADC[1]"],
          mainFrameDef.nameToIndex["magADC[2]"]
        ];
        let lastSlow = [];
        let lastGPSHome = [];
        let lastGPS = [];
        for (let j = 0; j < 8; j++) {
          if (mainFrameDef.nameToIndex[`motor[${j}]`] !== void 0) {
            motorFields.push(mainFrameDef.nameToIndex[`motor[${j}]`]);
          }
        }
        for (let j = 0; j < 3; j++) {
          if (mainFrameDef.nameToIndex[`rcCommand[${j}]`] !== void 0) {
            maxRCFields.push(mainFrameDef.nameToIndex[`rcCommand[${j}]`]);
          } else {
            console.log("RCField not found");
          }
        }
        if (magADC[0] === void 0) {
          magADC = false;
        }
        let frameTime;
        parser.onFrameReady = function(frameValid, frame, frameType, frameOffset, _frameSize) {
          if (!frameValid) {
            return;
          }
          switch (frameType) {
            case "P":
            case "I":
              frameTime = frame[FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
              if (intraIndex.minTime === false) {
                intraIndex.minTime = frameTime;
              }
              if (intraIndex.maxTime === false || frameTime > intraIndex.maxTime) {
                intraIndex.maxTime = frameTime;
              }
              if (frameType === "I") {
                if (iframeCount % 4 === 0) {
                  intraIndex.times.push(frameTime);
                  intraIndex.offsets.push(frameOffset);
                  if (motorFields.length) {
                    throttleTotal = 0;
                    maxMotor = 0;
                    minMotor = 2e3;
                    for (const mofo of motorFields) {
                      maxMotor = Math.max(frame[mofo], maxMotor);
                      minMotor = Math.min(frame[mofo], minMotor);
                      throttleTotal += frame[mofo];
                    }
                    intraIndex.maxMotorDiff.push(maxMotor - minMotor);
                    intraIndex.avgThrottle.push(
                      Math.round(throttleTotal / motorFields.length)
                    );
                  }
                  if (maxRCFields.length) {
                    rcTotal = 0;
                    for (const rcfo of maxRCFields) {
                      rcTotal += Math.max(rcTotal, Math.abs(frame[rcfo]));
                    }
                    intraIndex.maxRC.push(rcTotal);
                  }
                  intraIndex.initialIMU.push(new IMU(imu));
                  intraIndex.initialSlow.push(lastSlow);
                  intraIndex.initialGPSHome.push(lastGPSHome);
                  intraIndex.initialGPS.push(lastGPS);
                }
                iframeCount++;
              }
              imu.updateEstimatedAttitude(
                [frame[gyroADC[0]], frame[gyroADC[1]], frame[gyroADC[2]]],
                [frame[accSmooth[0]], frame[accSmooth[1]], frame[accSmooth[2]]],
                frame[FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME],
                sysConfig.acc_1G,
                sysConfig.gyroScale,
                magADC ? [frame[magADC[0]], frame[magADC[1]], frame[magADC[2]]] : false
              );
              break;
            case "G":
              lastGPS = frame.slice(0);
              lastGPS.shift();
              break;
            case "H":
              lastGPSHome = frame.slice(0);
              break;
            case "E":
              if (intraIndex.times.length > 0) {
                intraIndex.hasEvent[intraIndex.times.length - 1] = true;
              }
              if (frame.event === FlightLogEvent.LOG_END) {
                sawEndMarker = true;
              }
              if (frame.event === FlightLogEvent.LOGGING_RESUME) {
                if (frameTime) {
                  intraIndex.unLoggedTime += frame.data.currentTime - frameTime;
                }
              }
              break;
            case "S":
              lastSlow = frame.slice(0);
              break;
          }
        };
        try {
          parser.parseLogData(false);
        } catch (e) {
          intraIndex.error = e;
        }
        if (!parser.frameDefs.S) {
          delete intraIndex.initialSlow;
        }
        if (!parser.frameDefs.H) {
          delete intraIndex.initialGPSHome;
        }
        intraIndex.stats = parser.stats;
      }
      if (intraIndex.minTime === false) {
        if (sawEndMarker) {
          intraIndex.error = "Logging paused, no data";
        } else {
          intraIndex.error = "Log truncated, no data";
        }
      }
      intraframeDirectories.push(intraIndex);
    }
  }
  this.loadFromJSON = function(_json) {
  };
  this.saveToJSON = function() {
    const intraframeDirectories2 = this.getIntraframeDirectories();
    let i;
    let j;
    const resultIndexes = new Array(intraframeDirectories2.length);
    for (i = 0; i < intraframeDirectories2.length; i++) {
      let lastTime;
      let lastLastTime;
      let lastOffset;
      let lastLastOffset;
      const sourceIndex = intraframeDirectories2[i];
      const resultIndex = {
        times: new Array(sourceIndex.times.length),
        offsets: new Array(sourceIndex.offsets.length),
        minTime: sourceIndex.minTime,
        maxTime: sourceIndex.maxTime,
        avgThrottle: new Array(sourceIndex.avgThrottle.length),
        maxRC: new Array(sourceIndex.maxRC.length),
        maxMotorDiff: new Array(sourceIndex.maxMotorDiff.length)
      };
      if (sourceIndex.times.length > 0) {
        resultIndex.times[0] = sourceIndex.times[0];
        resultIndex.offsets[0] = sourceIndex.offsets[0];
        lastLastTime = lastTime = sourceIndex.times[0];
        lastLastOffset = lastOffset = sourceIndex.offsets[0];
        for (j = 1; j < sourceIndex.times.length; j++) {
          resultIndex.times[j] = sourceIndex.times[j] - 2 * lastTime + lastLastTime;
          resultIndex.offsets[j] = sourceIndex.offsets[j] - 2 * lastOffset + lastLastOffset;
          lastLastTime = lastTime;
          lastTime = sourceIndex.times[j];
          lastLastOffset = lastOffset;
          lastOffset = sourceIndex.offsets[j];
        }
      }
      if (sourceIndex.avgThrottle.length > 0) {
        for (let j2 = 0; j2 < sourceIndex.avgThrottle.length; j2++) {
          resultIndex.avgThrottle[j2] = sourceIndex.avgThrottle[j2] - 1e3;
          resultIndex.maxRC[j2] = sourceIndex.maxRC[j2] * 20 - 1e3;
          resultIndex.maxMotorDiff[j2] = sourceIndex.maxMotorDiff[j2] * 20 - 1e3;
        }
      }
      resultIndexes[i] = resultIndex;
    }
    return JSON.stringify(resultIndexes);
  };
  this.getLogBeginOffset = function(index) {
    if (!logBeginOffsets) buildLogOffsetsIndex();
    return logBeginOffsets[index];
  };
  this.getLogCount = function() {
    if (!logBeginOffsets) buildLogOffsetsIndex();
    return logBeginOffsets.length - 1;
  };
  this.getIntraframeDirectories = function() {
    if (!intraframeDirectories) buildIntraframeDirectories();
    return intraframeDirectories;
  };
  this.getIntraframeDirectory = function(logIndex) {
    return this.getIntraframeDirectories()[logIndex];
  };
}

// src/gps_transform.js
function GPS_transform(Lat0, Lon0, H0, Heading) {
  function deg2rad(deg) {
    return deg * Math.PI / 180;
  }
  Lat0 = deg2rad(Lat0);
  Lon0 = deg2rad(Lon0);
  const Semimajor = 6378137, Flat = 1 / 298.257223563, Ecc_2 = Flat * (2 - Flat), SinB = Math.sin(Lat0), CosB = Math.cos(Lat0), SinL = Math.sin(Lon0), CosL = Math.cos(Lon0), N = Semimajor / Math.sqrt(1 - Ecc_2 * SinB * SinB), a11 = -SinB * CosL, a12 = -SinB * SinL, a13 = CosB, a21 = -SinL, a22 = CosL, a23 = 0, a31 = CosL * CosB, a32 = CosB * SinL, a33 = SinB, X0 = (N + H0) * CosB * CosL, Y0 = (N + H0) * CosB * SinL, Z0 = (N + H0 - Ecc_2 * N) * SinB, c11 = Math.cos(deg2rad(Heading)), c12 = Math.sin(deg2rad(Heading)), c21 = -c12, c22 = c11;
  this.WGS_ECEF = function(Lat, Lon, H) {
    Lat = deg2rad(Lat);
    Lon = deg2rad(Lon);
    const SinB2 = Math.sin(Lat), CosB2 = Math.cos(Lat), SinL2 = Math.sin(Lon), CosL2 = Math.cos(Lon), N2 = Semimajor / Math.sqrt(1 - Ecc_2 * SinB2 * SinB2);
    return {
      x: (N2 + H) * CosB2 * CosL2,
      y: (N2 + H) * CosB2 * SinL2,
      z: (N2 + H - Ecc_2 * N2) * SinB2
    };
  };
  this.ECEF_BS = function(pos) {
    const PosX1 = a11 * (pos.x - X0) + a12 * (pos.y - Y0) + a13 * (pos.z - Z0);
    const PosZ1 = a21 * (pos.x - X0) + a22 * (pos.y - Y0) + a23 * (pos.z - Z0);
    return {
      x: c11 * PosX1 + c12 * PosZ1,
      y: a31 * (pos.x - X0) + a32 * (pos.y - Y0) + a33 * (pos.z - Z0),
      z: c21 * PosX1 + c22 * PosZ1
    };
  };
  this.WGS_BS = function(Lat, Lon, H) {
    return this.ECEF_BS(this.WGS_ECEF(Lat, Lon, H));
  };
}

// src/cache.js
function FIFOCache(initialCapacity) {
  let queue2 = [], items = {};
  function removeFromQueue(key) {
    for (let i = 0; i < queue2.length; i++) {
      if (queue2[i] === key) {
        for (let j = i; j < queue2.length - 1; j++) {
          queue2[j] = queue2[j + 1];
        }
        queue2.length--;
        break;
      }
    }
  }
  this.capacity = initialCapacity;
  this.recycle = function() {
    if (queue2.length > this.capacity) {
      const key = queue2.shift(), result = items[key];
      delete items[key];
      return result;
    }
    return null;
  };
  this.add = function(key, value) {
    if (items[key] !== void 0) removeFromQueue(key);
    queue2.push(key);
    items[key] = value;
    while (queue2.length > this.capacity + 1) {
      delete items[queue2.shift()];
    }
  };
  this.get = function(key) {
    const item = items[key];
    if (item) {
      removeFromQueue(key);
      queue2.push(key);
    }
    return item;
  };
  this.clear = function() {
    queue2 = [];
    items = {};
  };
}

// src/flightlog.js
function verifyChunkIndexes(_chunks) {
}
function FlightLog(logData) {
  const ADDITIONAL_COMPUTED_FIELD_COUNT = 21;
  let logIndex = 0;
  const logIndexes = new FlightLogIndex(logData);
  const parser = new FlightLogParser(logData);
  let iframeDirectory;
  let numCells = false, numMotors = false;
  let fieldNames = [], fieldNameToIndex = {};
  const chunkCache = new FIFOCache(2);
  let fieldSmoothing = {}, maxSmoothing = 0;
  const smoothedCache = new FIFOCache(2);
  let gpsTransform = null;
  this.parser = parser;
  this.getMainFieldCount = function() {
    return fieldNames.length;
  };
  this.getMainFieldNames = function() {
    return fieldNames;
  };
  this.getLogError = function(logIndex2) {
    const error = logIndexes.getIntraframeDirectory(logIndex2).error;
    if (error) return error;
    return false;
  };
  function getRawStats(logIndex2) {
    if (logIndex2 === void 0) {
      return iframeDirectory.stats;
    } else {
      return logIndexes.getIntraframeDirectory(logIndex2).stats;
    }
  }
  this.getStats = function(logIndex2) {
    const rawStats = getRawStats(logIndex2);
    if (rawStats.field === void 0) {
      rawStats.field = [];
      for (let i = 0; i < rawStats.frame.I.field.length; ++i) {
        rawStats.field[i] = {
          min: Math.min(
            rawStats.frame.I.field[i].min,
            rawStats.frame.P.field[i].min
          ),
          max: Math.max(
            rawStats.frame.I.field[i].max,
            rawStats.frame.P.field[i].max
          )
        };
      }
      if (rawStats.frame.S) {
        rawStats.field = rawStats.field.concat(rawStats.frame.S.field);
      }
    }
    return rawStats;
  };
  this.getMinTime = function(index) {
    index = index ?? logIndex;
    return logIndexes.getIntraframeDirectory(index).minTime;
  };
  this.getMaxTime = function(index) {
    index = index ?? logIndex;
    return logIndexes.getIntraframeDirectory(index).maxTime;
  };
  this.getActualLoggedTime = function(index) {
    index = index ?? logIndex;
    const directory = logIndexes.getIntraframeDirectory(index);
    return directory.maxTime - directory.minTime - directory.unLoggedTime;
  };
  this.getSysConfig = function() {
    return parser.sysConfig;
  };
  this.setSysConfig = function(newSysConfig) {
    Object.assign(parser.sysConfig, newSysConfig);
  };
  this.getLogIndex = function() {
    return logIndex;
  };
  this.getLogCount = function() {
    return logIndexes.getLogCount();
  };
  this.getActivitySummary = function() {
    const directory = logIndexes.getIntraframeDirectory(logIndex);
    return {
      times: directory.times,
      avgThrottle: directory.avgThrottle,
      maxMotorDiff: directory.maxMotorDiff,
      maxRC: directory.maxRC,
      hasEvent: directory.hasEvent
    };
  };
  this.getMainFieldIndexByName = function(name) {
    return fieldNameToIndex[name];
  };
  this.getMainFieldIndexes = function(_name) {
    return fieldNameToIndex;
  };
  this.getFrameAtTime = function(startTime) {
    const chunks = this.getChunksInTimeRange(startTime, startTime), chunk = chunks[0];
    if (chunk) {
      let i;
      for (i = 0; i < chunk.frames.length; i++) {
        if (chunk.frames[i][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME] > startTime)
          break;
      }
      return chunk.frames[i - 1];
    } else return false;
  };
  this.getSmoothedFrameAtTime = function(startTime) {
    const chunks = this.getSmoothedChunksInTimeRange(startTime, startTime), chunk = chunks[0];
    if (chunk) {
      let i;
      for (i = 0; i < chunk.frames.length; i++) {
        if (chunk.frames[i][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME] > startTime)
          break;
      }
      return chunk.frames[i - 1];
    } else return false;
  };
  this.getCurrentFrameAtTime = function(startTime) {
    const chunks = this.getSmoothedChunksInTimeRange(startTime, startTime), chunk = chunks[0];
    if (chunk) {
      let i;
      for (i = 0; i < chunk.frames.length; i++) {
        if (chunk.frames[i][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME] > startTime)
          break;
      }
      return {
        previous: i >= 2 ? chunk.frames[i - 2] : null,
        current: i >= 1 ? chunk.frames[i - 1] : null,
        next: i >= 0 ? chunk.frames[i] : null
      };
    } else return false;
  };
  const addComputedFieldNames = (disabled) => {
    const hasQuaternion = fieldNames.includes("imuQuaternion[0]");
    const hasGyroAndAcc = fieldNames.includes("gyroADC[0]") && fieldNames.includes("accSmooth[0]");
    if (hasQuaternion || hasGyroAndAcc) {
      fieldNames.push("heading[0]", "heading[1]", "heading[2]");
    }
    if (!disabled.PID) {
      fieldNames.push("axisSum[0]", "axisSum[1]", "axisSum[2]");
    }
    if (!disabled.SETPOINT) {
      fieldNames.push("rcCommands[0]", "rcCommands[1]", "rcCommands[2]", "rcCommands[3]");
    }
    if (!disabled.GYRO && !disabled.SETPOINT) {
      fieldNames.push("axisError[0]", "axisError[1]", "axisError[2]");
    }
    if (!disabled.GPS) {
      if (fieldNames.includes("GPS_coord[0]")) {
        fieldNames.push("gpsCartesianCoords[0]", "gpsCartesianCoords[1]", "gpsCartesianCoords[2]", "gpsDistance", "gpsHomeAzimuth");
      }
      if (fieldNames.includes("GPS_velned[0]")) {
        fieldNames.push("gpsTrajectoryTiltAngle");
      }
    }
  };
  const buildFieldNames = () => {
    fieldNames = parser.frameDefs.I.name.slice(0);
    if (parser.frameDefs.S) {
      fieldNames.push(...parser.frameDefs.S.name);
    }
    if (parser.frameDefs.G) {
      fieldNames.push(...parser.frameDefs.G.name.filter((n) => n !== "time"));
    }
    addComputedFieldNames(this.isFieldDisabled());
    fieldNameToIndex = {};
    for (let i = 0; i < fieldNames.length; i++) {
      fieldNameToIndex[fieldNames[i]] = i;
    }
  };
  const estimateNumMotors = () => {
    let count = 0;
    for (let j = 0; j < MAX_MOTOR_NUMBER; j++) {
      if (this.getMainFieldIndexByName(`motor[${j}]`) !== void 0) {
        count++;
      }
    }
    numMotors = count;
  };
  const estimateNumCells = () => {
    const sysConfig = this.getSysConfig();
    let i;
    let refVoltage;
    if (firmwareGreaterOrEqual(sysConfig, "3.1.0", "2.0.0")) {
      refVoltage = sysConfig.vbatref;
    } else {
      refVoltage = this.vbatADCToMillivolts(sysConfig.vbatref) / 100;
    }
    if (!fieldNameToIndex.vbatLatest) {
      numCells = false;
    } else {
      for (i = 1; i < 8; i++) {
        if (refVoltage < i * sysConfig.vbatmaxcellvoltage) break;
      }
      numCells = i;
    }
  };
  this.getNumCellsEstimate = function() {
    return numCells;
  };
  this.getNumMotors = function() {
    return numMotors;
  };
  function getChunksInIndexRange(startIndex, endIndex) {
    const resultChunks = [], eventNeedsTimestamp = [];
    if (startIndex < 0) startIndex = 0;
    if (endIndex > iframeDirectory.offsets.length - 1)
      endIndex = iframeDirectory.offsets.length - 1;
    if (endIndex < startIndex) return [];
    if (chunkCache.capacity < (endIndex - startIndex + 1) * 3 + 1) {
      chunkCache.capacity = (endIndex - startIndex + 1) * 3 + 1;
      smoothedCache.capacity = chunkCache.capacity;
    }
    for (let chunkIndex = startIndex; chunkIndex <= endIndex; chunkIndex++) {
      let chunkStartOffset, chunkEndOffset, chunk = chunkCache.get(chunkIndex);
      if (chunk) {
        const frame = chunk.frames[0];
        for (let i = 0; i < eventNeedsTimestamp.length; i++) {
          eventNeedsTimestamp[i].time = frame[FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
        }
        eventNeedsTimestamp.length = 0;
      } else {
        chunkStartOffset = iframeDirectory.offsets[chunkIndex];
        if (chunkIndex + 1 < iframeDirectory.offsets.length)
          chunkEndOffset = iframeDirectory.offsets[chunkIndex + 1];
        else chunkEndOffset = logIndexes.getLogBeginOffset(logIndex + 1);
        chunk = chunkCache.recycle();
        if (chunk) {
          chunk.index = chunkIndex;
          chunk.gapStartsHere = {};
          chunk.events = [];
          delete chunk.hasAdditionalFields;
          delete chunk.needsEventTimes;
        } else {
          chunk = {
            index: chunkIndex,
            frames: [],
            gapStartsHere: {},
            events: []
          };
        }
        chunk.initialIMU = iframeDirectory.initialIMU[chunkIndex];
        let mainFrameIndex = 0;
        const slowFrameLength = parser.frameDefs.S ? parser.frameDefs.S.count : 0;
        const lastSlow = parser.frameDefs.S ? iframeDirectory.initialSlow[chunkIndex].slice(0) : [];
        const lastGPSLength = parser.frameDefs.G ? parser.frameDefs.G.count - 1 : 0;
        const lastGPS = parser.frameDefs.G ? iframeDirectory.initialGPS[chunkIndex].slice(0) : [];
        parser.onFrameReady = function(frameValid, frame, frameType, _frameOffset, _frameSize) {
          let destFrame, destFrame_currentIndex;
          if (frameValid || frameType === "G" && frame) {
            switch (frameType) {
              case "P":
              case "I": {
                const numOutputFields = frame.length + slowFrameLength + lastGPSLength + ADDITIONAL_COMPUTED_FIELD_COUNT;
                if (chunk.frames[mainFrameIndex]) {
                  destFrame = chunk.frames[mainFrameIndex];
                  destFrame.length = numOutputFields;
                } else {
                  destFrame = new Array(numOutputFields);
                  chunk.frames.push(destFrame);
                }
                for (let i = 0; i < frame.length; i++) {
                  destFrame[i] = frame[i];
                }
                destFrame_currentIndex = frame.length;
                for (let slowFrameIndex = 0; slowFrameIndex < slowFrameLength; slowFrameIndex++) {
                  destFrame[slowFrameIndex + destFrame_currentIndex] = lastSlow[slowFrameIndex] === void 0 ? null : lastSlow[slowFrameIndex];
                }
                destFrame_currentIndex += slowFrameLength;
                for (let gpsFrameIndex = 0; gpsFrameIndex < lastGPSLength; gpsFrameIndex++) {
                  destFrame[gpsFrameIndex + destFrame_currentIndex] = lastGPS[gpsFrameIndex] === void 0 ? null : lastGPS[gpsFrameIndex];
                }
                for (const event of eventNeedsTimestamp) {
                  event.time = frame[FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
                }
                eventNeedsTimestamp.length = 0;
                mainFrameIndex++;
                break;
              }
              case "E":
                if (frame.event === FlightLogEvent.LOGGING_RESUME) {
                  chunk.gapStartsHere[mainFrameIndex - 1] = true;
                }
                if (!frame.time) {
                  eventNeedsTimestamp.push(frame);
                }
                chunk.events.push(frame);
                break;
              case "S":
                for (let i = 0; i < frame.length; i++) {
                  lastSlow[i] = frame[i];
                }
                break;
              case "H": {
                const homeAltitude = frame.length > 2 ? frame[2] / 10 : 0;
                gpsTransform = new GPS_transform(
                  frame[0] / 1e7,
                  frame[1] / 1e7,
                  homeAltitude,
                  0
                );
                break;
              }
              case "G":
                frame.shift();
                for (let i = 0; i < frame.length; i++) {
                  lastGPS[i] = frame[i];
                }
                break;
            }
          } else {
            chunk.gapStartsHere[mainFrameIndex - 1] = true;
          }
        };
        parser.resetDataState();
        gpsTransform = null;
        const initialGPSHome = iframeDirectory.initialGPSHome?.[chunkIndex];
        if (initialGPSHome) {
          parser.setGPSHomeHistory(initialGPSHome);
          const homeAltitude = initialGPSHome.length > 2 ? initialGPSHome[2] / 10 : 0;
          gpsTransform = new GPS_transform(
            initialGPSHome[0] / 1e7,
            initialGPSHome[1] / 1e7,
            homeAltitude,
            0
          );
        }
        parser.parseLogData(false, chunkStartOffset, chunkEndOffset);
        chunk.frames.length = mainFrameIndex;
        chunkCache.add(chunkIndex, chunk);
      }
      resultChunks.push(chunk);
    }
    if (eventNeedsTimestamp.length > 0) {
      resultChunks[resultChunks.length - 1].needsEventTimes = true;
    }
    injectComputedFields(resultChunks, resultChunks);
    return resultChunks;
  }
  this.getChunksInTimeRange = function(startTime, endTime) {
    const startIndex = binarySearchOrPrevious(iframeDirectory.times, startTime), endIndex = binarySearchOrPrevious(iframeDirectory.times, endTime);
    return getChunksInIndexRange(startIndex, endIndex);
  };
  this.setFieldSmoothing = function(newSmoothing) {
    smoothedCache.clear();
    fieldSmoothing = newSmoothing;
    maxSmoothing = 0;
    for (const value of Object.values(newSmoothing)) {
      if (value > maxSmoothing) {
        maxSmoothing = value;
      }
    }
  };
  const computeAttitude = (srcFrame, destFrame, fieldIndex, { imuQuaternion, gyroADC, accSmooth, magADC, chunkIMU, sysConfig }) => {
    if (imuQuaternion) {
      const scaleFromFixedInt16 = 32767;
      const q = {
        x: srcFrame[imuQuaternion[0]] / scaleFromFixedInt16,
        y: srcFrame[imuQuaternion[1]] / scaleFromFixedInt16,
        z: srcFrame[imuQuaternion[2]] / scaleFromFixedInt16,
        w: 1
      };
      let m = q.x ** 2 + q.y ** 2 + q.z ** 2;
      if (m < 1) {
        q.w = Math.sqrt(1 - m);
      } else {
        m = Math.sqrt(m);
        q.x /= m;
        q.y /= m;
        q.z /= m;
        q.w = 0;
      }
      const xx = q.x ** 2, xy = q.x * q.y, xz = q.x * q.z, wx = q.w * q.x, yy = q.y ** 2, yz = q.y * q.z, wy = q.w * q.y, zz = q.z ** 2, wz = q.w * q.z;
      const roll = Math.atan2(2 * (wx + yz), 1 - 2 * (xx + yy));
      const pitch = 0.5 * Math.PI - Math.acos(2 * (wy - xz));
      let heading = -Math.atan2(2 * (wz + xy), 1 - 2 * (yy + zz));
      if (heading < 0) {
        heading += 2 * Math.PI;
      }
      destFrame[fieldIndex++] = roll;
      destFrame[fieldIndex++] = pitch;
      destFrame[fieldIndex++] = heading;
    } else if (gyroADC && accSmooth) {
      const attitude = chunkIMU.updateEstimatedAttitude(
        [srcFrame[gyroADC[0]], srcFrame[gyroADC[1]], srcFrame[gyroADC[2]]],
        [
          srcFrame[accSmooth[0]],
          srcFrame[accSmooth[1]],
          srcFrame[accSmooth[2]]
        ],
        srcFrame[FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME],
        sysConfig.acc_1G,
        sysConfig.gyroScale,
        magADC
      );
      destFrame[fieldIndex++] = attitude.roll;
      destFrame[fieldIndex++] = attitude.pitch;
      destFrame[fieldIndex++] = attitude.heading;
    }
    return fieldIndex;
  };
  const readPidComponent = (srcFrame, components, index) => {
    if (components[index] === void 0) {
      return 0;
    }
    return srcFrame[components[index]];
  };
  const computePidSums = (srcFrame, destFrame, fieldIndex, axisPID, sysConfig) => {
    for (let axis = 0; axis < 3; axis++) {
      let pidSum = 0;
      for (let n = 0; n < 5; n++) {
        pidSum += readPidComponent(srcFrame, axisPID[axis], n);
      }
      const pidLimit = axis < AXIS.YAW ? sysConfig.pidSumLimit : sysConfig.pidSumLimitYaw;
      if (pidLimit != null && pidLimit > 0) {
        pidSum = constrain(pidSum, -pidLimit, pidLimit);
      }
      destFrame[fieldIndex++] = pidSum;
    }
    return fieldIndex;
  };
  const computeScaledRcCommands = (srcFrame, destFrame, fieldIndex, setpoint, rcCommand, currentFlightMode, sysConfig) => {
    if (sysConfig.firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver5.default.gte(sysConfig.firmwareVersion, "4.0.0")) {
      for (let axis = 0; axis <= AXIS.YAW; axis++) {
        destFrame[fieldIndex++] = srcFrame[setpoint[axis]];
      }
      destFrame[fieldIndex++] = srcFrame[setpoint[AXIS.YAW + 1]] / 10;
    } else {
      for (let axis = 0; axis <= AXIS.YAW; axis++) {
        destFrame[fieldIndex++] = rcCommand[axis] !== void 0 ? this.rcCommandRawToDegreesPerSecond(
          srcFrame[rcCommand[axis]],
          axis,
          currentFlightMode
        ) : 0;
      }
      destFrame[fieldIndex++] = rcCommand[AXIS.YAW + 1] !== void 0 ? this.rcCommandRawToThrottle(srcFrame[rcCommand[AXIS.YAW + 1]]) : 0;
    }
    return fieldIndex;
  };
  const computePidErrors = (srcFrame, destFrame, fieldIndex, fieldIndexRcCommands, gyroADC) => {
    for (let axis = 0; axis < 3; axis++) {
      const gyroADCdegrees = gyroADC[axis] !== void 0 ? this.gyroRawToDegreesPerSecond(srcFrame[gyroADC[axis]]) : 0;
      destFrame[fieldIndex++] = destFrame[fieldIndexRcCommands + axis] - gyroADCdegrees;
    }
    return fieldIndex;
  };
  const computeGpsFields = (srcFrame, destFrame, fieldIndex, gpsCoord, numSatIndex) => {
    const numSat = numSatIndex ? srcFrame[numSatIndex] : 0;
    if (numSat > 4) {
      const gpsCartesianCoords = gpsTransform.WGS_BS(
        srcFrame[gpsCoord[0]] / 1e7,
        srcFrame[gpsCoord[1]] / 1e7,
        srcFrame[gpsCoord[2]] / 10
      );
      destFrame[fieldIndex++] = gpsCartesianCoords.x;
      destFrame[fieldIndex++] = gpsCartesianCoords.y;
      destFrame[fieldIndex++] = gpsCartesianCoords.z;
      destFrame[fieldIndex++] = Math.sqrt(
        gpsCartesianCoords.x * gpsCartesianCoords.x + gpsCartesianCoords.z * gpsCartesianCoords.z
      );
      let homeAzimuth = Math.atan2(-gpsCartesianCoords.z, -gpsCartesianCoords.x) * 180 / Math.PI;
      if (homeAzimuth < 0) {
        homeAzimuth += 360;
      }
      destFrame[fieldIndex++] = homeAzimuth;
    } else {
      destFrame[fieldIndex++] = 0;
      destFrame[fieldIndex++] = 0;
      destFrame[fieldIndex++] = 0;
      destFrame[fieldIndex++] = 0;
      destFrame[fieldIndex++] = 0;
    }
    return fieldIndex;
  };
  const computeTrajectoryTilt = (srcFrame, destFrame, fieldIndex, gpsVelNED) => {
    const Vn = srcFrame[gpsVelNED[0]], Ve = srcFrame[gpsVelNED[1]], Vd = srcFrame[gpsVelNED[2]];
    const velocity = Math.hypot(Vn, Ve, Vd);
    const minVelo = 5;
    let trajectoryTiltAngle = 0;
    if (velocity > minVelo) {
      const angleSin = Math.max(-1, Math.min(1, Vd / velocity));
      trajectoryTiltAngle = -Math.asin(angleSin) * 180 / Math.PI;
    }
    destFrame[fieldIndex++] = trajectoryTiltAngle;
    return fieldIndex;
  };
  const resolveFieldIndices = () => {
    let gyroADC = [fieldNameToIndex["gyroADC[0]"], fieldNameToIndex["gyroADC[1]"], fieldNameToIndex["gyroADC[2]"]];
    let accSmooth = [fieldNameToIndex["accSmooth[0]"], fieldNameToIndex["accSmooth[1]"], fieldNameToIndex["accSmooth[2]"]];
    let magADC = [fieldNameToIndex["magADC[0]"], fieldNameToIndex["magADC[1]"], fieldNameToIndex["magADC[2]"]];
    let imuQuaternion = [fieldNameToIndex["imuQuaternion[0]"], fieldNameToIndex["imuQuaternion[1]"], fieldNameToIndex["imuQuaternion[2]"]];
    let rcCommand = [fieldNameToIndex["rcCommand[0]"], fieldNameToIndex["rcCommand[1]"], fieldNameToIndex["rcCommand[2]"], fieldNameToIndex["rcCommand[3]"]];
    let setpoint = [fieldNameToIndex["setpoint[0]"], fieldNameToIndex["setpoint[1]"], fieldNameToIndex["setpoint[2]"], fieldNameToIndex["setpoint[3]"]];
    let gpsCoord = [fieldNameToIndex["GPS_coord[0]"], fieldNameToIndex["GPS_coord[1]"], fieldNameToIndex["GPS_altitude"]];
    let gpsVelNED = [fieldNameToIndex["GPS_velned[0]"], fieldNameToIndex["GPS_velned[1]"], fieldNameToIndex["GPS_velned[2]"]];
    let axisPID = [
      [fieldNameToIndex["axisP[0]"], fieldNameToIndex["axisI[0]"], fieldNameToIndex["axisD[0]"], fieldNameToIndex["axisF[0]"], fieldNameToIndex["axisS[0]"]],
      [fieldNameToIndex["axisP[1]"], fieldNameToIndex["axisI[1]"], fieldNameToIndex["axisD[1]"], fieldNameToIndex["axisF[1]"], fieldNameToIndex["axisS[1]"]],
      [fieldNameToIndex["axisP[2]"], fieldNameToIndex["axisI[2]"], fieldNameToIndex["axisD[2]"], fieldNameToIndex["axisF[2]"], fieldNameToIndex["axisS[2]"]]
    ];
    if (!magADC[0]) {
      magADC = false;
    }
    if (!gyroADC[0]) {
      gyroADC = false;
    }
    if (!accSmooth[0]) {
      accSmooth = false;
    }
    if (!imuQuaternion[0]) {
      imuQuaternion = false;
    }
    if (!rcCommand[0]) {
      rcCommand = false;
    }
    if (!setpoint[0]) {
      setpoint = false;
    }
    if (!axisPID[0]) {
      axisPID = false;
    }
    if (!gpsCoord[0]) {
      gpsCoord = false;
    }
    if (!gpsVelNED[0]) {
      gpsVelNED = false;
    }
    return {
      gyroADC,
      accSmooth,
      magADC,
      imuQuaternion,
      rcCommand,
      setpoint,
      gpsCoord,
      gpsVelNED,
      axisPID,
      numSatIndex: fieldNameToIndex["GPS_numSat"],
      flightModeFlagsIndex: fieldNameToIndex["flightModeFlags"],
      sysConfig: this.getSysConfig(),
      disabledFields: this.isFieldDisabled()
    };
  };
  const computeFrameFields = (srcFrame, destFrame, chunkIMU, ctx) => {
    let fieldIndex = destFrame.length - ADDITIONAL_COMPUTED_FIELD_COUNT;
    fieldIndex = computeAttitude(srcFrame, destFrame, fieldIndex, {
      imuQuaternion: ctx.imuQuaternion,
      gyroADC: ctx.gyroADC,
      accSmooth: ctx.accSmooth,
      magADC: ctx.magADC,
      chunkIMU,
      sysConfig: ctx.sysConfig
    });
    if (!ctx.disabledFields.PID) {
      fieldIndex = computePidSums(srcFrame, destFrame, fieldIndex, ctx.axisPID, ctx.sysConfig);
    }
    const currentFlightMode = srcFrame[ctx.flightModeFlagsIndex];
    const fieldIndexRcCommands = fieldIndex;
    if (!ctx.disabledFields.SETPOINT) {
      fieldIndex = computeScaledRcCommands(srcFrame, destFrame, fieldIndex, ctx.setpoint, ctx.rcCommand, currentFlightMode, ctx.sysConfig);
    }
    if (!ctx.disabledFields.GYRO && !ctx.disabledFields.SETPOINT) {
      fieldIndex = computePidErrors(srcFrame, destFrame, fieldIndex, fieldIndexRcCommands, ctx.gyroADC);
    }
    if (gpsTransform && ctx.gpsCoord) {
      fieldIndex = computeGpsFields(srcFrame, destFrame, fieldIndex, ctx.gpsCoord, ctx.numSatIndex);
    }
    if (ctx.gpsVelNED) {
      fieldIndex = computeTrajectoryTilt(srcFrame, destFrame, fieldIndex, ctx.gpsVelNED);
    }
    destFrame.splice(fieldIndex);
  };
  const injectComputedFields = (sourceChunks, destChunks) => {
    if (destChunks.length === 0) {
      return;
    }
    const ctx = resolveFieldIndices();
    let sourceChunkIndex = 0;
    let destChunkIndex = 0;
    while (sourceChunks[sourceChunkIndex].index < destChunks[destChunkIndex].index) {
      sourceChunkIndex++;
    }
    for (; destChunkIndex < destChunks.length; sourceChunkIndex++, destChunkIndex++) {
      const destChunk = destChunks[destChunkIndex];
      const sourceChunk = sourceChunks[sourceChunkIndex];
      if (!destChunk.hasAdditionalFields) {
        destChunk.hasAdditionalFields = true;
        const chunkIMU = new IMU(sourceChunk.initialIMU);
        for (let i = 0; i < sourceChunk.frames.length; i++) {
          computeFrameFields(sourceChunk.frames[i], destChunk.frames[i], chunkIMU, ctx);
        }
      }
    }
  };
  function addMissingEventTimes(chunks, processLastChunk) {
    const endChunk = processLastChunk ? chunks.length : chunks.length - 1;
    for (let i = 0; i < endChunk; i++) {
      const chunk = chunks[i];
      if (chunk.needsEventTimes) {
        let nextTime;
        if (i + 1 < chunks.length) {
          const nextChunk = chunks[i + 1];
          nextTime = nextChunk.frames[0][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
        } else {
          nextTime = chunk.frames[chunk.frames.length - 1][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
        }
        for (let j = chunk.events.length - 1; j >= 0; j--) {
          if (chunk.events[j].time === void 0) {
            chunk.events[j].time = nextTime;
          } else {
            break;
          }
        }
        delete chunk.needsEventTimes;
      }
    }
  }
  this.getSmoothedChunksInTimeRange = function(startTime, endTime) {
    const timeFieldIndex = FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME;
    let leadingROChunks = 1, trailingROChunks = 1;
    let startIndex = binarySearchOrPrevious(
      iframeDirectory.times,
      startTime - maxSmoothing
    ) - leadingROChunks;
    let endIndex = binarySearchOrNext(iframeDirectory.times, endTime + maxSmoothing) + trailingROChunks;
    if (startIndex < 0) {
      leadingROChunks += startIndex;
      startIndex = 0;
    }
    if (endIndex > iframeDirectory.offsets.length - 1) {
      trailingROChunks -= endIndex - (iframeDirectory.offsets.length - 1);
      endIndex = iframeDirectory.offsets.length - 1;
    }
    const sourceChunks = getChunksInIndexRange(startIndex, endIndex);
    verifyChunkIndexes(sourceChunks);
    const resultChunks = new Array(
      sourceChunks.length - leadingROChunks - trailingROChunks
    );
    const chunkAlreadyDone = new Array(sourceChunks.length);
    let allDone = true;
    for (let i = leadingROChunks; i < sourceChunks.length - trailingROChunks; i++) {
      const sourceChunk = sourceChunks[i];
      let resultChunk = smoothedCache.get(sourceChunk.index);
      chunkAlreadyDone[i] = resultChunk ? true : false;
      if (!chunkAlreadyDone[i]) {
        allDone = false;
        resultChunk = smoothedCache.recycle();
        if (resultChunk) {
          resultChunk.index = sourceChunk.index;
          resultChunk.frames.length = sourceChunk.frames.length;
          resultChunk.gapStartsHere = sourceChunk.gapStartsHere;
          resultChunk.events = sourceChunk.events;
          for (let j = 0; j < resultChunk.frames.length; j++) {
            if (resultChunk.frames[j]) {
              resultChunk.frames[j].length = sourceChunk.frames[j].length;
              for (let k = 0; k < sourceChunk.frames[j].length; k++) {
                resultChunk.frames[j][k] = sourceChunk.frames[j][k];
              }
            } else {
              resultChunk.frames[j] = sourceChunk.frames[j].slice(0);
            }
          }
        } else {
          resultChunk = {
            index: sourceChunk.index,
            frames: new Array(sourceChunk.frames.length),
            gapStartsHere: sourceChunk.gapStartsHere,
            events: sourceChunk.events
          };
          for (let j = 0; j < resultChunk.frames.length; j++) {
            resultChunk.frames[j] = sourceChunk.frames[j].slice(0);
          }
        }
        smoothedCache.add(resultChunk.index, resultChunk);
      }
      resultChunks[i - leadingROChunks] = resultChunk;
    }
    if (!allDone) {
      for (const [fieldIndex, radius] of Object.entries(fieldSmoothing)) {
        let centerChunkIndex, centerFrameIndex;
        mainLoop: for (centerChunkIndex = leadingROChunks; centerChunkIndex < sourceChunks.length - trailingROChunks; centerChunkIndex++) {
          if (chunkAlreadyDone[centerChunkIndex]) continue;
          for (centerFrameIndex = 0; centerFrameIndex < sourceChunks[centerChunkIndex].frames.length; ) {
            let leftChunkIndex = centerChunkIndex, leftFrameIndex = centerFrameIndex, rightChunkIndex, rightFrameIndex, endChunkIndex = sourceChunks.length - 1 - trailingROChunks, endFrameIndex = sourceChunks[endChunkIndex].frames.length, partitionEnded = false, accumulator = 0, valuesInHistory = 0, centerTime = sourceChunks[centerChunkIndex].frames[centerFrameIndex][timeFieldIndex];
            while (leftFrameIndex > 0 || leftFrameIndex === 0 && leftChunkIndex > 0) {
              const oldleftChunkIndex = leftChunkIndex, oldleftFrameIndex = leftFrameIndex;
              if (leftFrameIndex === 0) {
                leftChunkIndex--;
                leftFrameIndex = sourceChunks[leftChunkIndex].frames.length - 1;
              } else {
                leftFrameIndex--;
              }
              if (sourceChunks[leftChunkIndex].gapStartsHere[leftFrameIndex] || sourceChunks[leftChunkIndex].frames[leftFrameIndex][timeFieldIndex] < centerTime - radius) {
                leftChunkIndex = oldleftChunkIndex;
                leftFrameIndex = oldleftFrameIndex;
                break;
              }
            }
            rightChunkIndex = leftChunkIndex;
            rightFrameIndex = leftFrameIndex;
            while (centerChunkIndex < endChunkIndex || centerChunkIndex === endChunkIndex && centerFrameIndex < endFrameIndex) {
              while (sourceChunks[leftChunkIndex].frames[leftFrameIndex][timeFieldIndex] < centerTime - radius) {
                accumulator -= sourceChunks[leftChunkIndex].frames[leftFrameIndex][fieldIndex];
                valuesInHistory--;
                leftFrameIndex++;
                if (leftFrameIndex === sourceChunks[leftChunkIndex].frames.length) {
                  leftFrameIndex = 0;
                  leftChunkIndex++;
                }
              }
              while (!partitionEnded && sourceChunks[rightChunkIndex].frames[rightFrameIndex][timeFieldIndex] <= centerTime + radius) {
                accumulator += sourceChunks[rightChunkIndex].frames[rightFrameIndex][fieldIndex];
                valuesInHistory++;
                if (sourceChunks[rightChunkIndex].gapStartsHere[rightFrameIndex]) {
                  partitionEnded = true;
                }
                rightFrameIndex++;
                if (rightFrameIndex === sourceChunks[rightChunkIndex].frames.length) {
                  rightFrameIndex = 0;
                  rightChunkIndex++;
                  if (rightChunkIndex === sourceChunks.length) {
                    partitionEnded = true;
                  }
                }
                if (partitionEnded) {
                  endChunkIndex = rightChunkIndex;
                  endFrameIndex = rightFrameIndex;
                }
              }
              resultChunks[centerChunkIndex - leadingROChunks].frames[centerFrameIndex][fieldIndex] = Math.round(accumulator / valuesInHistory);
              centerFrameIndex++;
              if (centerFrameIndex === sourceChunks[centerChunkIndex].frames.length) {
                centerFrameIndex = 0;
                centerChunkIndex++;
                if (chunkAlreadyDone[centerChunkIndex]) continue mainLoop;
                if (centerChunkIndex === sourceChunks.length - trailingROChunks)
                  break mainLoop;
              }
              centerTime = sourceChunks[centerChunkIndex].frames[centerFrameIndex][timeFieldIndex];
            }
          }
        }
      }
    }
    addMissingEventTimes(sourceChunks, trailingROChunks === 0);
    verifyChunkIndexes(sourceChunks);
    verifyChunkIndexes(resultChunks);
    return resultChunks;
  };
  this.openLog = function(index) {
    if (this.getLogError(index)) {
      return false;
    }
    logIndex = index;
    chunkCache.clear();
    smoothedCache.clear();
    iframeDirectory = logIndexes.getIntraframeDirectory(index);
    parser.parseHeader(
      logIndexes.getLogBeginOffset(index),
      logIndexes.getLogBeginOffset(index + 1)
    );
    buildFieldNames();
    estimateNumMotors();
    estimateNumCells();
    return true;
  };
  this.hasGpsData = function() {
    return this.getStats()?.frame?.G ? true : false;
  };
  this.getMinMaxForFieldDuringAllTime = function(field_name) {
    const stats = this.getStats();
    let min = Number.MAX_VALUE, max = -Number.MAX_VALUE;
    const fieldIndex = this.getMainFieldIndexByName(field_name), fieldStat = fieldIndex !== void 0 ? stats.field[fieldIndex] : false;
    if (fieldStat) {
      min = Math.min(min, fieldStat.min);
      max = Math.max(max, fieldStat.max);
    } else {
      const mm = this.getMinMaxForFieldDuringTimeInterval(
        field_name,
        this.getMinTime(),
        this.getMaxTime()
      );
      if (mm !== void 0) {
        min = Math.min(mm.min, min);
        max = Math.max(mm.max, max);
      }
    }
    return { min, max };
  };
  this.getMinMaxForFieldDuringTimeInterval = function(field_name, start_time, end_time) {
    const chunks = this.getSmoothedChunksInTimeRange(start_time, end_time);
    let startFrameIndex;
    let minValue = Number.MAX_VALUE, maxValue = -Number.MAX_VALUE;
    const fieldIndex = this.getMainFieldIndexByName(field_name);
    if (chunks.length === 0 || fieldIndex === void 0) {
      return void 0;
    }
    for (startFrameIndex = 0; startFrameIndex < chunks[0].frames.length; startFrameIndex++) {
      if (chunks[0].frames[startFrameIndex][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME] >= start_time) {
        break;
      }
    }
    if (startFrameIndex > 0) startFrameIndex--;
    let frameIndex = startFrameIndex;
    findingLoop: for (let chunkIndex = 0; chunkIndex < chunks.length; chunkIndex++) {
      const chunk = chunks[chunkIndex];
      for (; frameIndex < chunk.frames.length; frameIndex++) {
        const fieldValue = chunk.frames[frameIndex][fieldIndex];
        const frameTime = chunk.frames[frameIndex][FlightLogParser.prototype.FLIGHT_LOG_FIELD_INDEX_TIME];
        minValue = Math.min(minValue, fieldValue);
        maxValue = Math.max(maxValue, fieldValue);
        if (frameTime > end_time) break findingLoop;
      }
      frameIndex = 0;
    }
    return {
      min: minValue,
      max: maxValue
    };
  };
  this.getCurrentLogRowsCount = function() {
    const stats = this.getStats(this.getLogIndex());
    return stats.frame["I"].validCount + stats.frame["P"].validCount;
  };
}
FlightLog.prototype.accRawToGs = function(value) {
  return value / this.getSysConfig().acc_1G;
};
FlightLog.prototype.gyroRawToDegreesPerSecond = function(value) {
  return this.getSysConfig().gyroScale * 1e6 / (Math.PI / 180) * value;
};
FlightLog.prototype.rcCommandRawToDegreesPerSecond = function(value, axis, currentFlightMode) {
  const sysConfig = this.getSysConfig();
  if (firmwareGreaterOrEqual(sysConfig, "3.0.0", "2.0.0")) {
    const RC_RATE_INCREMENTAL = 14.54;
    const RC_EXPO_POWER = 3;
    const calculateSetpointRate = function(axis2, rc) {
      let rcCommandf = rc / 500;
      const rcCommandfAbs = Math.abs(rcCommandf);
      if (sysConfig["rc_expo"][axis2]) {
        const expof = sysConfig["rc_expo"][axis2] / 100;
        rcCommandf = rcCommandf * rcCommandfAbs ** RC_EXPO_POWER * expof + rcCommandf * (1 - expof);
      }
      let rcRate = sysConfig["rc_rates"][axis2] / 100;
      if (rcRate > 2) {
        rcRate += RC_RATE_INCREMENTAL * (rcRate - 2);
      }
      let angleRate = 200 * rcRate * rcCommandf;
      if (sysConfig.rates[axis2]) {
        const rcSuperfactor = 1 / constrain(
          1 - rcCommandfAbs * (sysConfig.rates[axis2] / 100),
          0.01,
          1
        );
        angleRate *= rcSuperfactor;
      }
      const limit = sysConfig["rate_limits"][axis2];
      if (sysConfig.pidController === 0 || limit == null) {
        return constrain(angleRate * 4.1, -8190, 8190) >> 2;
      } else {
        return constrain(angleRate, -1 * limit, limit);
      }
    };
    return calculateSetpointRate(axis, value);
  } else if (firmwareGreaterOrEqual(sysConfig, "2.8.0")) {
    const isSuperExpoActive = function() {
      const FEATURE_SUPEREXPO_RATES = 1 << 23;
      return sysConfig.features & FEATURE_SUPEREXPO_RATES;
    };
    const calculateRate = function(value2, axis2) {
      let angleRate;
      if (isSuperExpoActive()) {
        let rcFactor = axis2 === AXIS.YAW ? Math.abs(value2) / (500 * (validate(sysConfig.rc_rates[2], 100) / 100)) : Math.abs(value2) / (500 * (validate(sysConfig.rc_rates[0], 100) / 100));
        rcFactor = 1 / constrain(
          1 - rcFactor * (validate(sysConfig.rates[axis2], 100) / 100),
          0.01,
          1
        );
        angleRate = rcFactor * (27 * value2 / 16);
      } else {
        angleRate = (validate(sysConfig.rates[axis2], 100) + 27) * value2 / 16;
      }
      return constrain(angleRate, -8190, 8190);
    };
    return calculateRate(value, axis) >> 2;
  } else {
    const calculateExpoPlus = (value2, axis2) => {
      let propFactor;
      let superExpoFactor2;
      if (axis2 === AXIS.YAW && !this.getSysConfig().superExpoYawMode) {
        propFactor = 1;
      } else {
        superExpoFactor2 = axis2 === AXIS.YAW ? this.getSysConfig().superExpoFactorYaw : this.getSysConfig().superExpoFactor;
        propFactor = 1 - superExpoFactor2 / 100 * (Math.abs(value2) / 500);
      }
      return propFactor;
    };
    let superExpoFactor = 1 / calculateExpoPlus(value, axis);
    if (axis === AXIS.YAW) {
      if (sysConfig.superExpoYawMode === SUPER_EXPO_YAW.ON && currentFlightMode == null)
        superExpoFactor = 1;
      if (sysConfig.superExpoYawMode === SUPER_EXPO_YAW.ALWAYS || sysConfig.superExpoYawMode === SUPER_EXPO_YAW.ON && this.getFlightMode(currentFlightMode).SuperExpo) {
        return superExpoFactor * ((sysConfig.rates[AXIS.YAW] + 47) * value) >> 7;
      } else {
        return (sysConfig.rates[AXIS.YAW] + 47) * value >> 7;
      }
    } else {
      if (currentFlightMode == null) superExpoFactor = 1;
      return superExpoFactor * (((axis === AXIS.ROLL ? sysConfig.rates[AXIS.ROLL] : sysConfig.rates[AXIS.PITCH]) + 27) * value) >> 6;
    }
  }
};
FlightLog.prototype.rcCommandRawToThrottle = function(value) {
  return Math.min(
    Math.max(
      (value - this.getSysConfig().minthrottle) / (this.getSysConfig().maxthrottle - this.getSysConfig().minthrottle) * 100,
      0
    ),
    100
  );
};
FlightLog.prototype.ThrottleTorcCommandRaw = function(value) {
  return value / 100 * (this.getSysConfig().maxthrottle - this.getSysConfig().minthrottle) + this.getSysConfig().minthrottle;
};
FlightLog.prototype.rcMotorRawToPctPhysical = function(value) {
  let motorPct;
  if (this.isDigitalProtocol()) {
    motorPct = (value - DSHOT_MIN_VALUE) / DSHOT_RANGE * 100;
  } else {
    const MAX_ANALOG_VALUE = this.getSysConfig().maxthrottle;
    const MIN_ANALOG_VALUE = this.getSysConfig().minthrottle;
    const ANALOG_RANGE = MAX_ANALOG_VALUE - MIN_ANALOG_VALUE;
    motorPct = (value - MIN_ANALOG_VALUE) / ANALOG_RANGE * 100;
  }
  return Math.min(Math.max(motorPct, 0), 100);
};
FlightLog.prototype.PctPhysicalTorcMotorRaw = function(value) {
  let motorRaw;
  if (this.isDigitalProtocol()) {
    motorRaw = value / 100 * DSHOT_RANGE + DSHOT_MIN_VALUE;
  } else {
    const MAX_ANALOG_VALUE = this.getSysConfig().maxthrottle;
    const MIN_ANALOG_VALUE = this.getSysConfig().minthrottle;
    const ANALOG_RANGE = MAX_ANALOG_VALUE - MIN_ANALOG_VALUE;
    motorRaw = value / 100 * ANALOG_RANGE + MIN_ANALOG_VALUE;
  }
  return motorRaw;
};
FlightLog.prototype.isDigitalProtocol = function() {
  let digitalProtocol;
  switch (FAST_PROTOCOL[this.getSysConfig().fast_pwm_protocol]) {
    case "PWM":
    case "ONESHOT125":
    case "ONESHOT42":
    case "MULTISHOT":
    case "BRUSHED":
      digitalProtocol = false;
      break;
    case "DSHOT150":
    case "DSHOT300":
    case "DSHOT600":
    case "DSHOT1200":
    case "PROSHOT1000":
    default:
      digitalProtocol = true;
      break;
  }
  return digitalProtocol;
};
FlightLog.prototype.getPIDPercentage = function(value) {
  return value / 10;
};
FlightLog.prototype.getReferenceVoltageMillivolts = function() {
  if (this.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver5.default.gte(this.getSysConfig().firmwareVersion, "4.0.0")) {
    return this.getSysConfig().vbatref * 10;
  } else if (this.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && import_semver5.default.gte(this.getSysConfig().firmwareVersion, "3.1.0") || this.getSysConfig().firmwareType === FIRMWARE_TYPE_CLEANFLIGHT && import_semver5.default.gte(this.getSysConfig().firmwareVersion, "2.0.0")) {
    return this.getSysConfig().vbatref * 100;
  } else {
    return this.vbatADCToMillivolts(this.getSysConfig().vbatref);
  }
};
FlightLog.prototype.vbatADCToMillivolts = function(vbatADC) {
  const ADCVREF = 33;
  return vbatADC * ADCVREF * 10 * this.getSysConfig().vbatscale / 4095;
};
FlightLog.prototype.amperageADCToMillivolts = function(amperageADC) {
  const ADCVREF = 33;
  let millivolts = amperageADC * ADCVREF * 100 / 4095;
  millivolts -= this.getSysConfig().currentMeterOffset;
  return millivolts * 1e4 / this.getSysConfig().currentMeterScale;
};
FlightLog.prototype.getFlightMode = function(currentFlightMode) {
  return {
    Arm: (currentFlightMode & 1) !== 0,
    Angle: (currentFlightMode & 1 << 1) !== 0,
    Horizon: (currentFlightMode & 1 << 2) !== 0,
    Baro: (currentFlightMode & 1 << 3) !== 0,
    AntiGravity: (currentFlightMode & 1 << 4) !== 0,
    Headfree: (currentFlightMode & 1 << 5) !== 0,
    HeadAdj: (currentFlightMode & 1 << 6) !== 0,
    CamStab: (currentFlightMode & 1 << 7) !== 0,
    CamTrig: (currentFlightMode & 1 << 8) !== 0,
    GPSHome: (currentFlightMode & 1 << 9) !== 0,
    GPSHold: (currentFlightMode & 1 << 10) !== 0,
    Passthrough: (currentFlightMode & 1 << 11) !== 0,
    Beeper: (currentFlightMode & 1 << 12) !== 0,
    LEDMax: (currentFlightMode & 1 << 13) !== 0,
    LEDLow: (currentFlightMode & 1 << 14) !== 0,
    LLights: (currentFlightMode & 1 << 15) !== 0,
    Calib: (currentFlightMode & 1 << 16) !== 0,
    GOV: (currentFlightMode & 1 << 17) !== 0,
    OSD: (currentFlightMode & 1 << 18) !== 0,
    Telemetry: (currentFlightMode & 1 << 19) !== 0,
    GTune: (currentFlightMode & 1 << 20) !== 0,
    Sonar: (currentFlightMode & 1 << 21) !== 0,
    Servo1: (currentFlightMode & 1 << 22) !== 0,
    Servo2: (currentFlightMode & 1 << 23) !== 0,
    Servo3: (currentFlightMode & 1 << 24) !== 0,
    Blackbox: (currentFlightMode & 1 << 25) !== 0,
    Failsafe: (currentFlightMode & 1 << 26) !== 0,
    Airmode: (currentFlightMode & 1 << 27) !== 0,
    SuperExpo: (currentFlightMode & 1 << 28) !== 0,
    _3DDisableSwitch: (currentFlightMode & 1 << 29) !== 0,
    CheckboxItemCount: (currentFlightMode & 1 << 30) !== 0
  };
};
FlightLog.prototype.getFeatures = function(enabledFeatures) {
  return {
    RX_PPM: (enabledFeatures & 1) !== 0,
    VBAT: (enabledFeatures & 1 << 1) !== 0,
    INFLIGHT_ACC_CAL: (enabledFeatures & 1 << 2) !== 0,
    RX_SERIAL: (enabledFeatures & 1 << 3) !== 0,
    MOTOR_STOP: (enabledFeatures & 1 << 4) !== 0,
    SERVO_TILT: (enabledFeatures & 1 << 5) !== 0,
    SOFTSERIAL: (enabledFeatures & 1 << 6) !== 0,
    GPS: (enabledFeatures & 1 << 7) !== 0,
    FAILSAFE: (enabledFeatures & 1 << 8) !== 0,
    SONAR: (enabledFeatures & 1 << 9) !== 0,
    TELEMETRY: (enabledFeatures & 1 << 10) !== 0,
    CURRENT_METER: (enabledFeatures & 1 << 11) !== 0,
    _3D: (enabledFeatures & 1 << 12) !== 0,
    RX_PARALLEL_PWM: (enabledFeatures & 1 << 13) !== 0,
    RX_MSP: (enabledFeatures & 1 << 14) !== 0,
    RSSI_ADC: (enabledFeatures & 1 << 15) !== 0,
    LED_STRIP: (enabledFeatures & 1 << 16) !== 0,
    DISPLAY: (enabledFeatures & 1 << 17) !== 0,
    ONESHOT125: (enabledFeatures & 1 << 18) !== 0,
    BLACKBOX: (enabledFeatures & 1 << 19) !== 0,
    CHANNEL_FORWARDING: (enabledFeatures & 1 << 20) !== 0,
    TRANSPONDER: (enabledFeatures & 1 << 21) !== 0,
    AIRMODE: (enabledFeatures & 1 << 22) !== 0,
    SUPEREXPO_RATES: (enabledFeatures & 1 << 23) !== 0,
    ANTI_GRAVITY: (enabledFeatures & 1 << 24) !== 0
  };
};
FlightLog.prototype.isFieldDisabled = function() {
  const disabledFields = this.getSysConfig().fields_disabled_mask;
  const disabledFieldsFlags = {};
  if (this.getSysConfig().firmwareType === FIRMWARE_TYPE_BETAFLIGHT && firmwareGreaterOrEqual(this.getSysConfig(), "2025.12.0")) {
    disabledFieldsFlags.PID = (disabledFields & 1 << 0) !== 0;
    disabledFieldsFlags.RC_COMMANDS = (disabledFields & 1 << 1) !== 0;
    disabledFieldsFlags.SETPOINT = (disabledFields & 1 << 2) !== 0;
    disabledFieldsFlags.BATTERY = (disabledFields & 1 << 3) !== 0;
    disabledFieldsFlags.MAGNETOMETER = (disabledFields & 1 << 4) !== 0;
    disabledFieldsFlags.ALTITUDE = (disabledFields & 1 << 5) !== 0;
    disabledFieldsFlags.RSSI = (disabledFields & 1 << 6) !== 0;
    disabledFieldsFlags.GYRO = (disabledFields & 1 << 7) !== 0;
    disabledFieldsFlags.ATTITUDE = (disabledFields & 1 << 8) !== 0;
    disabledFieldsFlags.ACC = (disabledFields & 1 << 9) !== 0;
    disabledFieldsFlags.DEBUG = (disabledFields & 1 << 10) !== 0;
    disabledFieldsFlags.MOTORS = (disabledFields & 1 << 11) !== 0;
    disabledFieldsFlags.GPS = (disabledFields & 1 << 12) !== 0;
    disabledFieldsFlags.RPM = (disabledFields & 1 << 13) !== 0;
    disabledFieldsFlags.GYROUNFILT = (disabledFields & 1 << 14) !== 0;
    disabledFieldsFlags.SERVO = (disabledFields & 1 << 15) !== 0;
  } else {
    disabledFieldsFlags.PID = (disabledFields & 1 << 0) !== 0;
    disabledFieldsFlags.RC_COMMANDS = (disabledFields & 1 << 1) !== 0;
    disabledFieldsFlags.SETPOINT = (disabledFields & 1 << 2) !== 0;
    disabledFieldsFlags.BATTERY = (disabledFields & 1 << 3) !== 0;
    disabledFieldsFlags.MAGNETOMETER = (disabledFields & 1 << 4) !== 0;
    disabledFieldsFlags.ALTITUDE = (disabledFields & 1 << 5) !== 0;
    disabledFieldsFlags.RSSI = (disabledFields & 1 << 6) !== 0;
    disabledFieldsFlags.GYRO = (disabledFields & 1 << 7) !== 0;
    disabledFieldsFlags.ACC = (disabledFields & 1 << 8) !== 0;
    disabledFieldsFlags.DEBUG = (disabledFields & 1 << 9) !== 0;
    disabledFieldsFlags.MOTORS = (disabledFields & 1 << 10) !== 0;
    disabledFieldsFlags.GPS = (disabledFields & 1 << 11) !== 0;
    disabledFieldsFlags.RPM = (disabledFields & 1 << 12) !== 0;
    disabledFieldsFlags.GYROUNFILT = (disabledFields & 1 << 13) !== 0;
  }
  return disabledFieldsFlags;
};

// ../../decoder-entry.js
var log = null;
var start = 0;
var end = 0;
var indexes = [];
function loadBinary(bytes, flightNumber = 1) {
  log = new FlightLog(new Uint8Array(bytes));
  const count = log.getLogCount();
  if (flightNumber < 1 || flightNumber > count) throw new Error("Log contains " + count + " flights; selected " + flightNumber);
  if (!log.openLog(flightNumber - 1)) throw new Error("Unable to open flight " + flightNumber);
  indexes = [0, 1, 2, 3].map((i) => {
    const k = log.getMainFieldIndexByName("rcCommand[" + i + "]");
    if (k === void 0) throw new Error("Missing rcCommand[" + i + "] field");
    return k;
  });
  start = log.getMinTime();
  end = log.getMaxTime();
  if (!(end > start)) throw new Error("Invalid flight timestamps");
  return { count, duration: (end - start) / 1e6 };
}
function sampleBinary(seconds) {
  if (!log) return [0, 0, 0, 1e3];
  const micros = Math.max(start, Math.min(end, start + seconds * 1e6));
  const frame = log.getFrameAtTime(micros);
  return frame ? indexes.map((i) => Number(frame[i]) || 0) : [0, 0, 0, 1e3];
}
function getBinaryFields() {
  return log ? log.getMainFieldNames().slice() : [];
}
function sampleBinaryFields(seconds) {
  if (!log) return null;
  const micros = Math.max(start, Math.min(end, start + seconds * 1e6));
  return log.getFrameAtTime(micros);
}
function getBinaryEvents() {
  if (!log) return [];
  const result = [], chunks = log.getChunksInTimeRange(start, end);
  for (const chunk of chunks) {
    for (const frame of chunk.events || []) {
      if (!Number.isFinite(frame.time)) continue;
      const at = Math.max(0, (frame.time - start) / 1e6);
      if (frame.event === 30) result.push({ at, kind: "flight_mode", armed: (Number(frame.data?.newFlags || 0) & 1) !== 0, previousArmed: (Number(frame.data?.lastFlags || 0) & 1) !== 0 });
      else if (frame.event === 15) result.push({ at, kind: "disarm", armed: false, reason: frame.data?.reason ?? null });
    }
  }
  return result.sort((a, b) => a.at - b.at);
}
export {
  getBinaryEvents,
  getBinaryFields,
  loadBinary,
  sampleBinary,
  sampleBinaryFields
};
/*! Bundled license information:

@vue/shared/dist/shared.esm-bundler.js:
  (**
  * @vue/shared v3.5.48
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/reactivity/dist/reactivity.esm-bundler.js:
  (**
  * @vue/reactivity v3.5.48
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/runtime-core/dist/runtime-core.esm-bundler.js:
  (**
  * @vue/runtime-core v3.5.48
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

vue/dist/vue.runtime.esm-bundler.js:
  (**
  * vue v3.5.48
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

pinia/dist/pinia.mjs:
  (*!
   * pinia v3.0.4
   * (c) 2025 Eduardo San Martin Morote
   * @license MIT
   *)

pinia/dist/pinia.mjs:
  (*! #__NO_SIDE_EFFECTS__ *)
*/
