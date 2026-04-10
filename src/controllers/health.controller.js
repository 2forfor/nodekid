const HTTP_STATUS = require("../constants/http-status");
const { getHealthStatus } = require("../services/health.service");

function getHealth(req, res) {
  return res.status(HTTP_STATUS.OK).json({
    success: true,
    message: "API is running",
    data: getHealthStatus(),
  });
}

module.exports = {
  getHealth,
};
