import { Component } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { SnackBarService } from '../../service/snackBar';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent  {
  
  editObj!:Itodo
  constructor(private _snackBar: SnackBarService){}

 todoArr: Array<Itodo>=[
  {id: 1,
    title: "Learn Angular Basics",
    description: "Complete components, modules, and services",
    isCompleted: false
  },
  {
    id: 2,
    title: "Build Todo App",
    description: "Create CRUD operations using Angular",
    isCompleted: true
  },
  {
    id: 3,
    title: "Practice JavaScript",
    description: "Revise arrays, objects, and functions",
    isCompleted: false
  },
  {
    id: 4,
    title: "Read Spring Boot",
    description: "Understand REST APIs and controllers",
    isCompleted: false
  },
  {
    id: 5,
    title: "Daily Coding Practice",
    description: "Solve 2 DSA problems",
    isCompleted: true
  }
];

getNewtodo(newtodoObj:Itodo){
  this.todoArr.unshift(newtodoObj);
  this._snackBar.openSnackBar(`Todo Added Successfully...!`)
  
}
getEditedTodo(edittodoObj:Itodo){
  this.  editObj=edittodoObj
}
getUpdatedtodo(updatetodoObj:Itodo){
  let getIndex= this.todoArr.findIndex(t=>t.id===updatetodoObj.id);
  console.log(getIndex);
  this.todoArr[getIndex]=updatetodoObj;
  this._snackBar.openSnackBar(`Todo Updated Successfully...!`);
}
getRemovedTodo(id: number){
let getIndex= this.todoArr.findIndex(t=>t.id===id);
this.todoArr.splice(getIndex,1)
this._snackBar.openSnackBar(`Todo Deleted Successfully...!`)
  
}
}
 