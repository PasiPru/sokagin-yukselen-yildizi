const assert = require("assert");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const app = fs.readFileSync(path.resolve(__dirname, "..", "app.js"), "utf8");
const storageFunctions = app.slice(
  app.indexOf("function migrateSavedCareer("),
  app.indexOf("function restoreState(")
);
const values = new Map();
let failNextRevisionWrite = false;
const localStorage = {
  getItem(key) {
    return values.has(key) ? values.get(key) : null;
  },
  setItem(key, value) {
    if (key === "sokagin-yukselen-yildizi-slots-revision" && failNextRevisionWrite) {
      failNextRevisionWrite = false;
      throw new Error("Injected revision write failure");
    }
    values.set(key, String(value));
  },
  removeItem(key) {
    values.delete(key);
  }
};
const context = {
  SAVE_SCHEMA_VERSION: 2,
  SAVE_SLOT_COUNT: 10,
  SAVE_KEY: "sokagin-yukselen-yildizi-save",
  SAVE_SLOTS_KEY: "sokagin-yukselen-yildizi-slots",
  SAVE_SLOTS_REVISION_KEY: "sokagin-yukselen-yildizi-slots-revision",
  SAVE_SLOT_KEY_PREFIX: "sokagin-yukselen-yildizi-slot-",
  CORRUPT_SAVE_BACKUP_KEY: "sokagin-yukselen-yildizi-corrupt-slots-backup",
  SAVE_MIGRATION_BACKUP_KEY: "sokagin-yukselen-yildizi-migration-backup",
  localStorage,
  window: { crypto: crypto.webcrypto },
  console: { error() {} },
  Date,
  Uint32Array
};
vm.runInNewContext(
  `${storageFunctions}
function restoreSaveStorageValue(key, value) {
  if (value === null) localStorage.removeItem(key);
  else localStorage.setItem(key, value);
}
this.storageApi = {
  readSaveSlots,
  writeSaveSlots,
  saveSlotKey,
  getCorruptSaveRaw: () => corruptSaveRaw
};`,
  context
);

function savedCareer(name) {
  return { player: { name }, stats: {}, week: 1, saveVersion: 2 };
}
function assertPass(name, assertion) {
  assertion();
  console.log(`PASS ${name}`);
}

const firstCareer = savedCareer("Deneme");
const legacySlots = [firstCareer, null, savedCareer("Yedek")];
const legacyRaw = JSON.stringify(legacySlots);
values.set(context.SAVE_SLOTS_KEY, legacyRaw);
assertPass("Eski toplu yuvalar ilk yazımda yuva anahtarlarına taşınıyor", () => {
  const slots = context.storageApi.readSaveSlots();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(slots.slice(0, 3))), legacySlots);
  context.storageApi.writeSaveSlots(slots);
  assert.strictEqual(values.get(context.storageApi.saveSlotKey(0)), JSON.stringify(firstCareer));
  assert.strictEqual(values.get(context.storageApi.saveSlotKey(2)), JSON.stringify(legacySlots[2]));
  assert.ok(values.get(context.SAVE_SLOTS_REVISION_KEY));
  assert.strictEqual(values.get(context.SAVE_MIGRATION_BACKUP_KEY), legacyRaw);
  assert.strictEqual(values.get(context.SAVE_SLOTS_KEY), legacyRaw);
});

assertPass("Tek yuva bozuksa sağlam yuvalar korunup bozuk veri yedekleniyor", () => {
  values.set(context.storageApi.saveSlotKey(1), "{broken");
  const slots = context.storageApi.readSaveSlots();
  assert.strictEqual(slots[0].player.name, "Deneme");
  assert.strictEqual(slots[1], null);
  assert.strictEqual(context.storageApi.getCorruptSaveRaw(), "{broken");
  context.storageApi.writeSaveSlots(slots);
  assert.strictEqual(values.get(context.SAVE_SLOT_KEY_PREFIX + "1"), undefined);
  assert.strictEqual(values.get(context.CORRUPT_SAVE_BACKUP_KEY), "{broken");
});

assertPass("Toplu kayıt yazımı başarısız olursa önceki yuvalar ve revizyon geri yükleniyor", () => {
  const previous = Array.from({ length: context.SAVE_SLOT_COUNT }, (_, index) =>
    values.get(context.storageApi.saveSlotKey(index)) ?? null
  );
  const revision = values.get(context.SAVE_SLOTS_REVISION_KEY);
  const next = Array(context.SAVE_SLOT_COUNT).fill(null);
  next[0] = savedCareer("Değiştirilmeyecek");
  failNextRevisionWrite = true;
  assert.throws(() => context.storageApi.writeSaveSlots(next), /Injected revision write failure/);
  assert.deepStrictEqual(
    Array.from({ length: context.SAVE_SLOT_COUNT }, (_, index) =>
      values.has(context.storageApi.saveSlotKey(index)) ? values.get(context.storageApi.saveSlotKey(index)) : null
    ),
    previous
  );
  assert.strictEqual(values.get(context.SAVE_SLOTS_REVISION_KEY), revision);
});
