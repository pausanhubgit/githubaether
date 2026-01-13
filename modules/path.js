import path from "path";
import url from "url";

const filepath = "me/my/y.mp3";

console.log(path.dirname(filepath));
console.log(path.extname(filepath));
console.log(path.parse(filepath));


const __filename = url.fileURLToPath(import.meta.url);
console.log(__filename)

const __dirname = path.dirname(__filename);
console.log(__dirname)

__dirname
__filename

