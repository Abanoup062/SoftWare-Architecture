# Software Architecture: Notes App

![Node](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-database-3ECF8E?logo=supabase&logoColor=white)

A small Node.js project that manages a notes table in Supabase: fetch all notes, add a note, update a note by ID, and delete a note by ID.

## Stack

- Node.js with Express and dotenv
- Supabase (`@supabase/supabase-js`) as the database

## Run

```bash
npm install
npm start
```

The script in `index.js` runs through the full CRUD flow and logs each result.

## Note

Keep your own Supabase URL and key in a `.env` file rather than in the source code.
