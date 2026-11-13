// Stub os.js for TS bundle's createNodeSystem.
// Worker always overrides ts.sys with vfs.system, so only `platform()` matters.
define(["exports"], function (e) {
    e.platform = function () { return "browser"; };
    e.EOL = "\n";
    e.tmpdir = function () { return "/tmp"; };
    e.homedir = function () { return "/"; };
    e.hostname = function () { return "browser"; };
    e.userInfo = function () { return { username: "browser", gid: 0, uid: 0, shell: null, homedir: "/" }; };
    e.uptime = function () { return 0; };
    e.freemem = function () { return 0; };
    e.totalmem = function () { return 0; };
    e.cpus = function () { return []; };
    e.networkInterfaces = function () { return {}; };
    e.arch = function () { return "Unknown"; };
    e.type = function () { return "Browser"; };
    e.release = function () { return ""; };
    e.constants = {};
});
