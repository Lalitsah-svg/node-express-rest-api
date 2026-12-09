
const supabase = require("../config/supabaseClient");
const sharp = require("sharp");
const crypto = require("crypto");

const uploadImage = async (file) => {
  if (!file) {
    return null;
  }

  // Validate actual image format
  const metadata = await sharp(file.buffer).metadata();

  const allowedFormats = ["jpeg", "png", "webp"];

  if (!allowedFormats.includes(metadata.format)) {
    throw new Error("Only JPG, PNG and WEBP images are allowed");
  }

  // Resize and convert image to optimized WebP
  const optimizedBuffer = await sharp(file.buffer)
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true
    })
    .webp({
      quality: 80,
      effort: 4
    })
    .toBuffer();

  const fileName = `${Date.now()}-${crypto.randomUUID()}.webp`;
  const filePath = `posts/${fileName}`;

  const { error } = await supabase.storage
    .from("post-images")
    .upload(filePath, optimizedBuffer, {
      contentType: "image/webp",
      upsert: false
    });

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  const { data } = supabase.storage
    .from("post-images")
    .getPublicUrl(filePath);

  return data.publicUrl;
};

module.exports = {
  uploadImage
};
