import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import { ITodo } from '../../models/todo';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {
  todos: ITodo[] = [];

  constructor() {
    this.todos = [
      {
        id: 1,
        text: "Learning Angular",
        isDone: false,
        createdAt: new Date()
      },
      {
        id: 2,
        text: "Learning Microservices",
        isDone: false,
        createdAt: new Date()
      },
      {
        id: 3,
        text: "Learning Kubernetes",
        isDone: false,
        createdAt: new Date()
      },
      {
        id: 4,
        text: "Learning Docker",
        isDone: false,
        createdAt: new Date()
      },
      {
        id: 5,
        text: "Learning TypeScript",
        isDone: false,
        createdAt: new Date()
      },
      {
        id: 6,
        text: "Learning Java Script",
        isDone: false,
        createdAt: new Date()
      },
      {
        id: 7,
        text: "Learning Node JS",
        isDone: false,
        createdAt: new Date()
      },
      {
        id: 8,
        text: "Learning React JS",
        isDone: false,
        createdAt: new Date()
      }
    ];
  }

  addTodo(todo: ITodo) {
    this.todos.push(todo);
  }

  getTodos(): ITodo[] {
    return this.todos;
  }

  toggleTodo(todoId: number) :boolean{
    let todoExist = this.todos.find((tmp=>tmp.id === todoId));
    if(todoExist){
      todoExist.isDone = !todoExist.isDone;
      if(todoExist.isDone){
        todoExist.doneAt = new Date()
      }
      return true;
    }
    return false;
  }
}
