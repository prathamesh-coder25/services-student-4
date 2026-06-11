import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from '../../model/student';
import { StudentService } from '../../services/student.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
isInEditMode : boolean = false;
@ViewChild('stdForm') stdForm !: NgForm
editStd ! : Istudent
constructor(
  private _studentService : StudentService,
  private _snackBar : SnackbarService
) { }

  ngOnInit(): void {
    this.patchStdInfo()
  }

  patchStdInfo(){
      this._studentService.editStdObs$.subscribe(std => {
      this.isInEditMode = true
      this.editStd = std;
      this.stdForm.form.patchValue(std)
    })
  }


  onStudentSubmit(){
    if(this.stdForm.valid){
      let stdObj : Istudent = {
        ...this.stdForm.value,
        stdId : Date.now().toString()
      }
      this._studentService.createStudent(stdObj)
      .subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg)
          },
          error: err => {
            this._snackBar.openSnackBar(err.msg)

          }
      })
    }
  }

  onUpdate(){
    if (this.stdForm.valid){
      let UPDATED_STD : Istudent = {...this.stdForm.value, stdId : this.editStd.stdId}
      this._studentService.updateStudent(UPDATED_STD)
      .subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg)
          this.stdForm.reset()
          this.isInEditMode = false
        },
        error : err => {
          this._snackBar.openSnackBar(err.error)
        }
      })
    }
   
  }
}
