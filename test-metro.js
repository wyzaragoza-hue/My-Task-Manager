try {
  const config = require('./metro.config.cjs');
  console.log("Config loaded successfully!");
} catch (e) {
  console.error("Crash during require:", e);
}
