const sharp = require("sharp");
const path = require("path");

const U = "C:/Users/brije/.gemini/antigravity/brain/6bbdbb66-4126-4375-bbbb-e895269e783d/.user_uploaded";
const O = path.join(process.cwd(), "public/templates");

Promise.all([
  sharp(path.join(U, "media_1795866214224_f6bef82c.jpg")).resize(1408, 1760, { fit: "fill" }).webp({ quality: 90 }).toFile(path.join(O, "poster-google-review.webp")),
  sharp(path.join(U, "media_1795866225735_1e374627.jpg")).resize(1408, 1760, { fit: "fill" }).webp({ quality: 90 }).toFile(path.join(O, "poster-maps.webp")),
  sharp(path.join(U, "media_1795866235722_bb83895d.jpg")).resize(1408, 1760, { fit: "fill" }).webp({ quality: 90 }).toFile(path.join(O, "poster-upi-pay.webp")),
]).then(() => console.log("Converted 3 missing posters"));
