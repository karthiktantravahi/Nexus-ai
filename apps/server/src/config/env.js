const env = {
  get nodeEnv() {
    return process.env.NODE_ENV || "development";
  },

  get port() {
    return Number(process.env.PORT) || 5000;
  },

  get mongoUri() {
    return process.env.MONGODB_URI;
  },
};

export default env;
