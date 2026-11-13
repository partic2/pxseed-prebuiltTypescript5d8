// Stub fs.js for TS bundle's createNodeSystem initialization only.
// Worker overrides ts.sys with vfs.system, so method bodies are best-effort.
define(["exports"], function (e) {
    function throwStub(op) {
        return function () { throw new Error("prebuiltTypescript5d8 fs stub called: " + op); };
    }
    e.existsSync = function () { return false; };
    e.readFileSync = function () { return ""; };
    e.writeFileSync = throwStub("writeFileSync");
    e.mkdirSync = throwStub("mkdirSync");
    e.rmdirSync = throwStub("rmdirSync");
    e.readdirSync = function () { return []; };
    e.unlinkSync = throwStub("unlinkSync");
    e.statSync = throwStub("statSync");
    e.lstatSync = throwStub("lstatSync");
    e.realpathSync = function (p) { return p; };
    e.renameSync = throwStub("renameSync");
    e.copyFileSync = throwStub("copyFileSync");
    e.readlinkSync = throwStub("readlinkSync");
    e.symlinkSync = throwStub("symlinkSync");
    e.accessSync = throwStub("accessSync");
    e.openSync = throwStub("openSync");
    e.closeSync = throwStub("closeSync");
    e.watchFile = throwStub("watchFile");
    e.unwatchFile = throwStub("unwatchFile");
    e.watch = throwStub("watch");
    e.createReadStream = throwStub("createReadStream");
    e.createWriteStream = throwStub("createWriteStream");
    e.createInterface = throwStub("createInterface");
    e.promises = {};
    e.constants = { F_OK: 0, R_OK: 4, W_OK: 2, X_OK: 1 };
    e.realpathSync.native = e.realpathSync;
});
