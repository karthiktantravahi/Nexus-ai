import { successResponse } from "../responses/apiResponse.js";
import { getHealthStatus } from "../services/health.service.js";

export const getHealth = (req, res) => {
  return successResponse({
    res,
    message: "Server is healthy",
    data: getHealthStatus(),
  });
};
