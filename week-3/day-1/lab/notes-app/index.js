
import { loadNotes, saveNotes } from "./storage.js";

const command = process.argv[2];
const noteText = process.argv[3];

if (command === "add") {
  const notes = loadNotes();

  notes.push(noteText);

  saveNotes(notes);

  console.log("Note added successfully!");
}

else if (command === "list") {
  const notes = loadNotes();

  if (notes.length === 0) {
    console.log("No notes found.");
  } else {
    notes.forEach((note, index) => {
      console.log(`${index + 1}. ${note}`);
    });
  }
}


else if (command === "remove") {
  const notes = loadNotes();
  const noteNumber = Number(process.argv[3]);

  if (noteNumber < 1 || noteNumber > notes.length || !Number.isInteger(noteNumber)) {
    console.log("Invalid note number.");
  } else {
    notes.splice(noteNumber - 1, 1);
    saveNotes(notes);
    console.log("Note removed successfully!");
  }
}
else {
  console.log("Unknown command.");
  console.log("Available commands: add, list, remove.");
}