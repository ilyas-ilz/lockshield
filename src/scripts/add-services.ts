/**
 * Adds service records introduced after the original seed, so they appear in
 * the admin, /services, sitemap.xml and llms.txt. Existing records are never
 * changed: once added, a service belongs to the admin.
 *
 * Run:  npm run add:services            (dry run)
 *       npm run add:services -- --apply (creates what is missing)
 */
import "dotenv/config";
import mongoose from "mongoose";
import { nanoid } from "nanoid";
import { connectDB } from "../lib/db";
import { Service } from "../models/Service";

const NEW_SERVICES = [
  {
    title: "Fire Alarm Installation",
    slug: "fire-alarm-installation",
    summary:
      "Fire alarm design, Civil Defence drawings, installation, testing and handover for shops, offices, restaurants, warehouses and towers.",
    // After the four services teased on the homepage, before refilling.
    order: 4.5,
  },
];

async function main() {
  const apply = process.argv.includes("--apply");
  await connectDB();
  console.log(`[add-services] connected to "${mongoose.connection.name}" (${apply ? "APPLY" : "dry run"})`);

  for (const service of NEW_SERVICES) {
    if (await Service.exists({ slug: service.slug })) {
      console.log(`[add-services] ${service.slug}: already exists, left alone`);
      continue;
    }
    if (apply) {
      await Service.create({
        ...service,
        status: "published",
        locale: "en",
        translationGroupId: nanoid(12),
        blocks: [],
      });
    }
    console.log(`[add-services] ${service.slug}: ${apply ? "created" : "would be created"}`);
  }
}

main()
  .catch((err) => {
    console.error("[add-services] failed:", err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
