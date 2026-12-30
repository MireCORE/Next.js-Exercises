import { ObjectId, type Document, type Filter } from "mongodb";
import type {
  CreateTodoInput,
  Todo,
  TodoFilters,
  UpdateTodoInput,
} from "../types/todo";
import { getTodoCollection } from "./db";

function toIsoString(value: unknown): string {
  const date = value instanceof Date ? value : new Date(String(value ?? ""));
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function toTodo(document: Document): Todo {
  return {
    _id: document._id.toString(),
    title: String(document.title ?? ""),
    completed: Boolean(document.completed),
    priority: document.priority,
    createdAt: toIsoString(document.createdAt),
    updatedAt: document.updatedAt ? toIsoString(document.updatedAt) : undefined,
  };
}

export async function fetchTodos(filters?: TodoFilters): Promise<Todo[]> {
  try {
    const collection = await getTodoCollection();
    const mongoFilter: Filter<Document> = {};

    // TODO: Apply the escaped title regex and completion filter.
    void filters;

    const documents = await collection
      .find(mongoFilter)
      .sort({ createdAt: -1 })
      .toArray();

    return documents.map(toTodo);
  } catch (error) {
    console.error("Error fetching todos:", error);
    return [];
  }
}

export async function fetchTodoById(id: string): Promise<Todo | null> {
  try {
    if (!ObjectId.isValid(id)) return null;

    const collection = await getTodoCollection();
    const document = await collection.findOne({ _id: new ObjectId(id) });

    return document ? toTodo(document) : null;
  } catch (error) {
    console.error("Error fetching todo by id:", error);
    return null;
  }
}

export async function createTodo(todo: CreateTodoInput): Promise<string | null> {
  try {
    const collection = await getTodoCollection();
    const now = new Date();
    const result = await collection.insertOne({
      ...todo,
      completed: false,
      createdAt: now,
      updatedAt: now,
    });

    return result.insertedId.toString();
  } catch (error) {
    console.error("Error creating todo:", error);
    return null;
  }
}

export async function updateTodo(
  id: string,
  todo: UpdateTodoInput,
): Promise<boolean> {
  try {
    if (!ObjectId.isValid(id)) return false;

    const collection = await getTodoCollection();
    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: todo },
    );

    return result.matchedCount > 0;
  } catch (error) {
    console.error("Error updating todo:", error);
    return false;
  }
}

export async function deleteTodo(id: string): Promise<boolean> {
  try {
    if (!ObjectId.isValid(id)) return false;

    const collection = await getTodoCollection();
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    return result.deletedCount > 0;
  } catch (error) {
    console.error("Error deleting todo:", error);
    return false;
  }
}
