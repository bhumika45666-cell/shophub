import Dexie from "dexie";

const db = new Dexie("ShopHubDB");

db.version(2).stores({
  users: "++id, username, email, role",
  shops: "++id, ownerId, name",
  items: "++id, shopId, category, price, stock, createdAt",
});

export default db;
