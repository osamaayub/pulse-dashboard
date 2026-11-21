// Why search input must be escaped: in SQL LIKE, "_" matches any one character and "%" matches anything.
// Run: node --experimental-strip-types scripts/underscore-demo.mjs
import { PGlite } from "@electric-sql/pglite";
import { likePattern } from "../src/lib/search.ts";
const db = new PGlite();
await db.exec("CREATE TABLE customers (name text); INSERT INTO customers VALUES ('Ali Haddad'), ('Chloe Dubois'), ('Omar Kim');");
const search = "_";
const raw = await db.query("SELECT name FROM customers WHERE name ILIKE $1", [`%${search}%`]);
console.log(`Unescaped '%${search}%' ->`, raw.rows.length, "of 3 rows match");
const safe = await db.query("SELECT name FROM customers WHERE name ILIKE $1", [likePattern(search)]);
console.log(`likePattern('${search}') = '${likePattern(search)}' ->`, safe.rows.length, "of 3 rows match");
