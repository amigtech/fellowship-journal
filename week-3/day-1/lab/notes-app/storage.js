
import fs from "node:fs";

export function loadNotes() {
  if (!fs.existsSync("notes.json")) {
    return [];
  }

  const text = fs.readFileSync("notes.json", "utf8");
  return JSON.parse(text);
}


export function saveNotes(notes) {
  fs.writeFileSync("notes.json", JSON.stringify(notes, null, 2));
}
