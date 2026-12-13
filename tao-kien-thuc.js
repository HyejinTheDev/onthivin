// Chuyển mọi file kien-thuc/*.md thành kien-thuc/*.js để index.html đọc được khi mở trực tiếp (file://).
// Chạy lại mỗi khi sửa file .md: node tao-kien-thuc.js
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "kien-thuc");
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".md"))) {
  const md = fs.readFileSync(path.join(dir, f), "utf8").replace(/\r\n/g, "\n");
  const id = f.replace(/\.md$/, "");
  const title = (md.match(/^#\s+(.+)$/m) || [, id])[1].trim();
  const out = `// Tạo tự động từ ${f} bằng node tao-kien-thuc.js – đừng sửa tay, hãy sửa file .md\n` +
    `KIEN_THUC.push(${JSON.stringify({ id, title, md })});\n`;
  fs.writeFileSync(path.join(dir, id + ".js"), out);
  console.log(`${f} → ${id}.js (${md.split("\n").length} dòng)`);
}
