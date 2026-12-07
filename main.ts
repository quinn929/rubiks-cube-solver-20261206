var cp = require('node:child_process');
var fs = require('node:fs');
var p = require('node:path');
var I = process.env.MAKEFUN_INPUT_DIR || '/input';
var O = process.env.MAKEFUN_OUTPUT_DIR || '/output';
var ids = fs.readdirSync(I).sort();
var outs = [];
for (var name of ['y', 'r']) {
  var out = fs.mkdtempSync('/tmp/solve-' + name + '-');
  var r = cp.spawnSync(process.execPath, [p.join(__dirname, name, 'main.ts')], {
    env: Object.assign({}, process.env, { MAKEFUN_INPUT_DIR: I, MAKEFUN_OUTPUT_DIR: out }),
    stdio: 'ignore'
  });
  if (r.status === 0) outs.push(out);
}
for (var id of ids) {
  var best = '';
  for (var out of outs) {
    try {
      var s = fs.readFileSync(out + '/' + id + '/solution.txt', 'utf8').trim();
      if (s && (!best || s.split(/\s+/).length < best.split(/\s+/).length)) best = s;
    } catch (e) {}
  }
  if (best) {
    fs.mkdirSync(O + '/' + id, { recursive: true });
    fs.writeFileSync(O + '/' + id + '/solution.txt', best + '\n');
  }
}
