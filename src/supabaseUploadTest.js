require("dotenv").config();

const fs = require("fs");
const supabase = require("./config/supabaseClient");

async function testUpload() {
  try {
    console.log("SUPABASE_URL:", process.env.SUPABASE_URL ? "Loaded" : "Missing");
    console.log(
      "SUPABASE_SECRET_KEY:",
      process.env.SUPABASE_SECRET_KEY ? "Loaded" : "Missing"
    );

    const filePath = "./test-images/test-image.jpg";

    if (!fs.existsSync(filePath)) {
      console.log("ERROR: test-image.jpg not found");
      return;
    }

    const buffer = fs.readFileSync(filePath);

    console.log("File size:", buffer.length, "bytes");

    const { data, error } = await supabase.storage
      .from("post-images")
      .upload(`posts/test-${Date.now()}.jpg`, buffer, {
        contentType: "image/jpeg",
        upsert: false
      });

    if (error) {
      console.error("SUPABASE UPLOAD ERROR:");
      console.error(error);
      return;
    }

    console.log("UPLOAD SUCCESS:");
    console.log(data);

    const { data: publicData } = supabase.storage
      .from("post-images")
      .getPublicUrl(data.path);

    console.log("PUBLIC URL:");
    console.log(publicData.publicUrl);
  } catch (error) {
    console.error("TEST ERROR:");
    console.error(error);
  }
}

testUpload();