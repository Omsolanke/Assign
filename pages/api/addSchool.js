import { getConnection } from "../../lib/db";
import formidable from "formidable";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false, // disable Next.js default body parsing
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const form = formidable({ multiples: false, uploadDir: "./public/schoolImages", keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error("❌ Form parse error:", err);
      return res.status(500).json({ error: "Error parsing form data" });
    }

    try {
      const conn = await getConnection();

      // Uploaded file path
      const imageFile = files.image ? path.basename(files.image[0].filepath) : null;

      await conn.execute(
        "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          fields.name,
          fields.address,
          fields.city,
          fields.state,
          fields.contact,
          fields.email_id,
          imageFile,
        ]
      );

      res.status(200).json({ message: "School added successfully" });
    } catch (dbErr) {
      console.error("❌ DB Error:", dbErr);
      res.status(500).json({ error: "Failed to save school" });
    }
  });
}
