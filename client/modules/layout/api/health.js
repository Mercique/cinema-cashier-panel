import { HEALTH_ERROR, HEALTH_PATH, HEALTH_STATUS_OK } from "./health.constants.js";
import { request } from "../../../common/api/api.js";

export async function checkHealth() {
  const result = await request(HEALTH_PATH, { cache: "no-store" });

  if (result?.status !== HEALTH_STATUS_OK) {
    throw new Error(HEALTH_ERROR);
  }
}
