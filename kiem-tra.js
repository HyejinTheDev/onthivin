// Kiểm tra mọi file đề trong de/ theo de/DINH-DANG.md và đối chiếu danh sách trong index.html.
// Chạy: node kiem-tra.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "de");
const files = fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort();
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
let errors = 0, total = 0;
const err = (f, m) => { errors++; console.log(`  ✗ ${f}: ${m}`); };

for (const f of files) {
  const DE_THI = [];
  try { vm.runInNewContext(fs.readFileSync(path.join(dir, f), "utf8"), { DE_THI }); }
  catch (e) { err(f, "lỗi cú pháp: " + e.message); continue; }
  if (DE_THI.length !== 1) { err(f, `cần đúng 1 lần DE_THI.push, có ${DE_THI.length}`); continue; }
  const d = DE_THI[0];
  if (d.id + ".js" !== f) err(f, `id "${d.id}" không trùng tên file`);
  for (const k of ["title", "date", "minutes", "sections", "questions"]) if (d[k] == null) err(f, `thiếu ${k}`);
  if (!html.includes(`de/${f}`)) err(f, "chưa có thẻ <script> trong index.html");
  (d.questions || []).forEach((q, i) => {
    const w = m => err(f, `câu ${i + 1}: ${m}`);
    if (!d.sections || !(q.s in d.sections)) w(`mã phần "${q.s}" không có trong sections`);
    if (typeof q.t !== "string" || !q.t.trim()) w("thiếu đề bài");
    if (!("c" in q)) w("thiếu khóa c (dùng null nếu không có code)");
    if (typeof q.e !== "string") w("thiếu khóa e (dùng \"\" nếu không có lời giải)");
    if (q.o === null) {
      if (typeof q.a !== "string" || !q.a.trim()) w("câu ngắn cần a là chuỗi");
      if (q.k && !Array.isArray(q.k)) w("k phải là mảng");
    } else if (Array.isArray(q.o)) {
      if (q.o.length < 2 || q.o.length > 6) w(`có ${q.o.length} lựa chọn`);
      const as = q.m ? q.a : [q.a];
      if (q.m && !Array.isArray(q.a)) w("m = true thì a phải là mảng");
      else if (!as.every(x => Number.isInteger(x) && x >= 0 && x < q.o.length)) w(`đáp án a = ${JSON.stringify(q.a)} không hợp lệ`);
    } else w("o phải là mảng hoặc null");
  });
  total += (d.questions || []).length;
  console.log(`${f}: ${(d.questions || []).length} câu`);
}
console.log(`\n${files.length} đề, ${total} câu, ${errors} lỗi`);
process.exit(errors ? 1 : 0);
