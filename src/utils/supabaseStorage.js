const supabase = require("../config/supabaseClient");

const uploadImage = async (file) => {
  if (!file) {
    return null;
  }

  const extension = file.originalname
    .split(".")
    .pop()
    .toLowerCase();

  const fileName = `${Date.now()}-${Math.round(
    Math.random() * 1e9
  )}.${extension}`;

  const filePath = `posts/${fileName}`;

  const { error } = await supabase.storage
    .from("post-images")
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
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