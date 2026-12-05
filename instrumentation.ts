export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NEXT_PHASE !== "phase-production-build"
      && process.env.STORAGE_DRIVER?.trim() === "mysql") {
    const { getMysqlDatabase } = await import("./lib/storage/mysqlDatabase");
    await getMysqlDatabase();
  }
}
