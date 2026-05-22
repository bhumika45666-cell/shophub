import db from "./database.js";

export async function seedDatabase() {
  const shopCount = await db.shops.count();
  if (shopCount > 0) return;
}
