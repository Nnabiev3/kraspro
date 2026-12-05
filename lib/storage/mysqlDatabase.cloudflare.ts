import "server-only";

export async function getMysqlDatabase() {
  throw new Error("MySQL storage requires the Node.js build.");
}
