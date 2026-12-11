#!/usr/bin/env node
// Kiểm repo mới có đúng bộ thư mục và nội dung như repo AIPSO gốc không (so mã băm git của từng file).
//   node kiem-tra.mjs <thư mục repo>               : kiểm cả repo (TV01 chạy sau khi mọi người đẩy xong)
//   node kiem-tra.mjs <thư mục repo> TV02          : chỉ kiểm phần của một thành viên
//   node kiem-tra.mjs <thư mục repo> TV02 B04-1    : chỉ kiểm một phần (mỗi nhánh một phần), kèm tác giả và tiêu đề commit
// Chỉ đọc, không sửa gì. Cần file manifest.json nằm cùng thư mục với script này.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [repo = '.', tvArg, jobArg] = process.argv.slice(2);
const tv = tvArg?.toUpperCase(), job = jobArg?.toUpperCase();
const manifest = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'manifest.json'), 'utf8'));
const git = (...a) => execFileSync('git', ['-C', repo, '-c', 'core.quotepath=off', ...a], { encoding: 'utf8', maxBuffer: 64 << 20 });
let out;
try { out = git('ls-tree', '-r', 'HEAD'); }
catch { console.log('✖ Chưa có commit nào, hoặc đang không đứng trong thư mục repo. Kiểm lại bước 1 và bước 3.'); process.exit(1); }
const head = new Map(out.split('\n').filter(Boolean).map((l) => { const [meta, p] = l.split('\t'); return [p, meta.split(' ')[2]]; }));

const want = Object.entries(manifest).filter(([, v]) => (!tv || v.tv === tv) && (!job || v.job === job || v.task === job));
if (!want.length) { console.log('✖ Không có file nào ứng với mã này. Kiểm lại mã TV và mã phần.'); process.exit(1); }
const thieu = want.filter(([p]) => !head.has(p)).map(([p, v]) => `${p}  (${v.tv})`);
const khac = want.filter(([p, v]) => head.has(p) && head.get(p) !== v.sha).map(([p, v]) => `${p}  (${v.tv})`);
const thua = tv ? [] : [...head.keys()].filter((p) => !(p in manifest));

const loi = [];
if (job) {
  const [an, ae, subj] = git('log', '-1', '--format=%an%n%ae%n%s').split('\n');
  const code = want[0][1].task;
  console.log(`Commit: ${subj}\nTác giả: ${an} <${ae}>`);
  if (!ae || !ae.includes('@')) loi.push('Email trong git config trống hoặc sai. Làm lại Bước 0 phần khai email.');
  if (!subj.endsWith(`[${code}]`)) loi.push(`Commit mới nhất không phải của phần này (tiêu đề phải kết thúc bằng [${code}]).`);
}

const show = (title, list) => { if (list.length) console.log(`\n${title} (${list.length}):\n  ` + list.join('\n  ')); };
show('Chưa commit', thieu);
show('Nội dung khác bản gốc (thường do sửa file hoặc đổi xuống dòng)', khac);
show('File thừa, bản gốc không có', thua);
show('Lỗi khác', loi);
const ok = !thieu.length && !khac.length && !thua.length && !loi.length;
console.log(`\n${ok ? '✅ Khớp' : '✖ Chưa khớp'}: ${want.length - thieu.length - khac.length}/${want.length} file đúng${tv ? ` của ${tv}${job ? ` phần ${job}` : ''}` : ' của cả repo'}.`);
if (ok && job) console.log('Kiểm lại: tên và email ở dòng "Tác giả" phải là của bạn.');
process.exit(ok ? 0 : 1);
