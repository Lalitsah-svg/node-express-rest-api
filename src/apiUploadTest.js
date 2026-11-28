const fs = require("fs");
const path = require("path");

async function testUpload() {
  try {
    const imagePath = path.join(
      __dirname,
      "..",
      "test-images",
      "test-image.jpg"
    );

    const imageBuffer = fs.readFileSync(imagePath);

    const formData = new FormData();

    formData.append("title", "API Image Upload Test");
    formData.append("content", "Testing image upload without Postman");
    formData.append("authorId", "1");

    formData.append(
      "image",
      new Blob([imageBuffer], {
        type: "image/jpeg"
      }),
      "test-image.jpg"
    );

    console.log("Sending request to API...");

    const response = await fetch(
      "http://localhost:3000/api/posts",
      {
        method: "POST",
        body: formData
      }
    );

    const result = await response.json();

    console.log("HTTP Status:", response.status);
    console.log("API Response:");
    console.log(JSON.stringify(result, null, 2));

  } catch (error) {
    console.error("TEST ERROR:", error.message);
  }
}

testUpload();