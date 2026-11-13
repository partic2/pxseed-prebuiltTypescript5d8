// Stub path.js — posix-style, minimal.
define(["exports"], function (e) {
    function norm(p) {
        if (!p) return ".";
        const isAbs = p.charAt(0) === "/";
        let out = p.replace(/\\/g, "/");
        // collapse ../ and .
        const parts = out.split("/");
        const stack = [];
        for (const seg of parts) {
            if (seg === "" || seg === ".") continue;
            if (seg === "..") { if (stack.length && stack[stack.length - 1] !== "..") stack.pop(); else if (!isAbs) stack.push(".."); }
            else stack.push(seg);
        }
        out = stack.join("/");
        if (isAbs) out = "/" + out;
        return out || (isAbs ? "/" : ".");
    }
    e.sep = "/";
    e.delimiter = ":";
    e.join = function () { return norm(Array.prototype.slice.call(arguments).join("/")); };
    e.resolve = function () {
        let out = Array.prototype.slice.call(arguments).join("/");
        if (!out.startsWith("/")) out = "/" + out;
        return norm(out);
    };
    e.dirname = function (p) {
        p = norm(p);
        const i = p.lastIndexOf("/");
        return i <= 0 ? (p.charAt(0) === "/" ? "/" : ".") : p.slice(0, i);
    };
    e.basename = function (p, ext) {
        p = norm(p);
        let base = p.slice(p.lastIndexOf("/") + 1);
        if (ext && base.endsWith(ext)) base = base.slice(0, base.length - ext.length);
        return base;
    };
    e.extname = function (p) {
        const b = e.basename(p);
        const i = b.lastIndexOf(".");
        return i > 0 ? b.slice(i) : "";
    };
    e.isAbsolute = function (p) { return p.charAt(0) === "/"; };
    e.relative = function (from, to) {
        from = norm(from); to = norm(to);
        if (from === to) return ".";
        const fs = from.split("/"), ts = to.split("/");
        let i = 0;
        while (i < fs.length && i < ts.length && fs[i] === ts[i]) i++;
        const parts = [];
        for (let j = i; j < fs.length; j++) if (fs[j]) parts.push("..");
        for (let j = i; j < ts.length; j++) if (ts[j]) parts.push(ts[j]);
        return parts.length ? parts.join("/") : ".";
    };
    e.normalize = norm;
    e.posix = e;
});
