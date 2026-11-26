require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Supabase credentials (loaded from .env, see .env.example)
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_KEY. Copy .env.example to .env and fill it in.');
}
const supabase = createClient(supabaseUrl, supabaseKey);

// Fetch all notes
async function fetchNotes() {
  const { data, error } = await supabase
    .from('notes')
    .select('*');

  if (error) {
    console.error('Error fetching notes:', error.message);
    return;
  }
  console.log('Notes:', data);
}

// Add a new note
async function addNote(username, email, title, content) {
  const { data, error } = await supabase
    .from('notes')
    .insert([{ username, email, title, content }])
    .select(); // Ensure the added note is returned

  if (error) {
    console.error('Error adding note:', error.message);
    return;
  }
  console.log('Note added:', data);
}

// Update a note by ID
async function updateNote(id, newContent) {
  const { data, error } = await supabase
    .from('notes')
    .update({ content: newContent })
    .eq('id', id)
    .select(); // Ensure the updated note is returned

  if (error) {
    console.error('Error updating note:', error.message);
    return;
  }
  console.log('Note updated:', data);
}

// Delete a note by ID
async function deleteNote(id) {
  const { data, error } = await supabase
    .from('notes')
    .delete()
    .eq('id', id)
    .select(); // Ensure the deleted note is returned

  if (error) {
    console.error('Error deleting note:', error.message);
    return;
  }
  console.log('Note deleted:', data);
}

// Check table structure
async function checkTableStructure() {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .limit(1);

  if (error) {
    console.error('Error fetching table structure:', error.message);
    return;
  }
  console.log('Table structure:', data);
}

// Run all functions
(async () => {
  console.log('Fetching all notes...');
  await fetchNotes();

  console.log('Adding a new note...');
  await addNote('Abanoup', 'abanoup@example.com', 'Test Note', 'This is a test note.');

  console.log('Updating note with ID 2...');
  await updateNote(2, 'Updated content for note 2.');

  console.log('Deleting note with ID 2...');
  await deleteNote(2);

  console.log('Checking table structure...');
  await checkTableStructure();
})();
