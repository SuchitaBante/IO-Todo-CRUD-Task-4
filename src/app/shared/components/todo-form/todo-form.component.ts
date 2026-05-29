import { Component, ElementRef, EventEmitter, OnChanges, Output, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { Input } from '@angular/core';
import { SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnChanges{
  
  ngOnChanges(changes: SimpleChanges): void {

    if(!!changes['editObjPatch'].currentValue){
      this.isInEditMode=true;
      this.title.nativeElement.value=this.editObjPatch.title;
      this.description.nativeElement.value=this.editObjPatch.description;
      this.isCompleted.nativeElement.value=this.editObjPatch.isCompleted;
    }
    

  }
  @Input() editObjPatch!:Itodo
  isInEditMode:boolean=false

  @ViewChild('title') title!: ElementRef;
  @ViewChild('description') description!: ElementRef;
  @ViewChild('isCompleted') isCompleted!: ElementRef;

  @Output()emitNewTodoObj: EventEmitter<Itodo>=new EventEmitter<Itodo>()
@Output() emitUpdatedObj:EventEmitter<Itodo>=new EventEmitter<Itodo>()

  onAddTodo(){
    let NEW_TODO: Itodo={
      id:Date.now(),
title:this.title.nativeElement.value,
description: this.description.nativeElement.value,
isCompleted:this.isCompleted.nativeElement.value==='true'


    }
    console.log(NEW_TODO);
    this.emitNewTodoObj.emit(NEW_TODO)
    
  }
onUpdateTodo(){
  let UPDATED_OBJ: Itodo={
    id:this.editObjPatch.id,
    title:this.title.nativeElement.value,
    description: this.description.nativeElement.value,
    isCompleted:this.isCompleted.nativeElement.value==='true'
  }
  console.log(UPDATED_OBJ);
  this.emitUpdatedObj.emit(UPDATED_OBJ);
  this.title.nativeElement.value='';
  this.description.nativeElement.value='';
  this.isCompleted.nativeElement.value='';
  this.isInEditMode=false
}
}
