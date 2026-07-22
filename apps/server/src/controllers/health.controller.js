export const getHealth = (req, res) => {
  console.log("✅ Health controller executed");

  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
};
