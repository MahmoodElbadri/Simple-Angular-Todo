export interface ITodo {
  id: number;
  text: string;
  isDone: boolean;
  createdAt: Date;
  doneAt?: Date | null;
}
