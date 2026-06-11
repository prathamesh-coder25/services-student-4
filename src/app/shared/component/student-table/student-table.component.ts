import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istudent } from '../../model/student';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
studentsArr : Array<Istudent> = []
  constructor(
    private _studentService : StudentService,
    private _snackBar : SnackbarService,
    private _MatDialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.getStudents()
  }

  getStudents(){
     this._studentService.fetchStudents().subscribe({
      next : data => {
       this.studentsArr=data
      },
      error : err => {
        this._snackBar.openSnackBar(err)
      }
    })
  }

  onRemove(id:string){
    let config = new MatDialogConfig()
    config.width = '450px'
    config.disableClose = true;
    config.data = `Are you sure, you want to remove these student with id${id}`
    let matRef = this._MatDialog.open(GetConfirmComponent, config)
    matRef.afterClosed()
    .subscribe(res => {
      if(res){
        this._studentService.removeStd(id)
        .subscribe({
          next : res => {
            this._snackBar.openSnackBar(res.msg);
          },
          error : err => {
            this._snackBar.openSnackBar(err.msg)
          }
        })
      }
    })
  }

  onEdit(std:Istudent){
    this._studentService.emitEditStd(std)

  }

}
