
import { loadNotes, saveNotes } from "./storage.js";
import dayjs from "dayjs";

const command = process.argv[2];
const noteText = process.argv[3];

if (command === "add") {
  const notes = loadNotes();

  if (!noteText) {
    console.log("Please provide a note.");
  } else {
    const newNote = {
      text: noteText,
      date: dayjs().format("YYYY-MM-DD HH:mm"),
    };

    notes.push(newNote);
    saveNotes(notes);

    console.log("Note added successfully!");
  }
}

else if (command === "list") {
  const notes = loadNotes();

  if (notes.length === 0) {
    console.log("No notes found.");
  } else {
    notes.forEach((note, index) => {
      if (typeof note === "string") {
        // Support notes created before the Day.js update.
        console.log(`${index + 1}. ${note}`);
      } else {
        console.log(
          `${index + 1}. ${note.text} (Added: ${note.date})`
        );
      }
    });
  }
}

else if (command === "remove") {
  const notes = loadNotes();
  const noteNumber = Number(process.argv[3]);

  if (
    noteNumber < 1 ||
    noteNumber > notes.length ||
    !Number.isInteger(noteNumber)
  ) {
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
