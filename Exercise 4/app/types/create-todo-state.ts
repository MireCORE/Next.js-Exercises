export type CreateTodoState = {
  status: "idle" | "error" | "success";
  message: string;
};

export const initialCreateTodoState: CreateTodoState = {
  status: "idle",
  message: "",
};
