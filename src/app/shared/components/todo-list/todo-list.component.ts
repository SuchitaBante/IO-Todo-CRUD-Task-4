import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent {
  constructor(private _matDialog: MatDialog){}
@Input() getAlltodos!:Itodo[]

@Output() emitEditTodo:EventEmitter<Itodo>=new EventEmitter<Itodo>();
@Output() emitRemovedtodo: EventEmitter<number> = new EventEmitter<number>();

onEditTodo(edittodo:Itodo){
  this.emitEditTodo.emit(edittodo)

}
onRemoveTodo(id: number){
  //this.emitRemovedtodo.emit(id);

  let config = new MatDialogConfig();

    config.width = '400px';

    config.disableClose = true;

    config.data = `Are you sure you want to remove todo with id ${id} ?`;

    let _matRef = this._matDialog.open(
      GetConfirmationComponent,
      config
    );


    _matRef.afterClosed().subscribe(getConfirm => {

      if (getConfirm === true) {

        this.emitRemovedtodo.emit(id);

      }

    });

  }

}
 