import { Pool } from "pg";

const URL = process.env.URL

const DATABASE = new Pool({
  connectionString: URL,
});

export default DATABASE;
