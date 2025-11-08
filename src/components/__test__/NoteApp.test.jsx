import { render, fireEvent, screen } from "../../test-utils";
import NoteApp from "../NoteApp";
import { expect } from "vitest";

function addNote(notes) {
  const inputTitle = screen.getByPlaceholderText(/note title/i);
  const inputDescription = screen.getByPlaceholderText(/note description/i);
  const button = screen.getByRole("button", { name: /add new note/i });

  notes.forEach((n) => {
    fireEvent.change(inputTitle, { target: { value: n.title } });
    fireEvent.change(inputDescription, {
      target: { value: n.description },
    });
    fireEvent.click(button);
  });
}

test("Note App #1: should input be empty after submit", () => {
  render(<NoteApp sortBy="latest" />);

  addNote([
    {
      title: "note title 1",
      description: "note description 1",
    },
    {
      title: "note title 2",
      description: "note description 2",
    },
  ]);

  const inputTitle = screen.getByPlaceholderText(/note title/i);

  expect(inputTitle.value).toBe("");
});
test("Note App #2: should note have active class when initially rendered", () => {
  render(<NoteApp sortBy="latest" />);

  addNote([
    {
      title: "note title 1",
      description: "note description 1",
    },
  ]);

  const divElement = screen.getByTestId("note-item");

  expect(divElement).not.toHaveClass("completed");
});

test("Note App #3: should note item have active class after checked", () => {
  render(<NoteApp sortBy="latest" />);

  addNote([
    {
      title: "note title 1",
      description: "note description 1",
    },
  ]);

  const checkbox = screen.getByRole("checkbox");
  fireEvent.click(checkbox);

  const divElement = screen.getByTestId("note-item");

  expect(divElement).toHaveClass("completed");
});

test("Note App #4: should add multiple items", () => {
  render(<NoteApp sortBy="latest" />);

  addNote([
    {
      title: "note title 1",
      description: "note description 1",
    },
    {
      title: "note title 1",
      description: "note description 1",
    },
    {
      title: "note title 1",
      description: "note description 1",
    },
  ]);

  const divElements = screen.getAllByTestId("note-item");

  expect(divElements.length).toBe(3);
});
