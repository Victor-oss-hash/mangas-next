import { Pool } from "pg";
// const env = require("dotenv");
// env.config();

const URL = process.env.URL

const DATABASE = new Pool({
  connectionString: URL,
});

export default DATABASE;
