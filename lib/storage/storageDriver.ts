export function usesMysql() {
  return process.env.NEXT_PHASE !== "phase-production-build" && process.env.STORAGE_DRIVER?.trim() === "mysql";
}
