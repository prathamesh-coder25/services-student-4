import { Injectable } from '@angular/core';
import { IRes, Istudent } from '../model/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
stdArr : Array<Istudent> =[
 {
    fname: 'Tony',
    lname: 'Stark',
    email: 'tony.stark@avengers.com',
    contact: 9876501234,
    stdId: '401',
    isActive: true
  },
  {
    fname: 'Steve',
    lname: 'Rogers',
    email: 'steve.rogers@avengers.com',
    contact: 9876501235,
    stdId: '402',
    isActive: false
  },
  {
    fname: 'Bruce',
    lname: 'Banner',
    email: 'bruce.banner@avengers.com',
    contact: 9876501236,
    stdId: '403',
    isActive: true
  },
  {
    fname: 'Natasha',
    lname: 'Romanoff',
    email: 'natasha.romanoff@shield.com',
    contact: 9876501237,
    stdId: '404',
    isActive: true
  },
  {
    fname: 'Clint',
    lname: 'Barton',
    email: 'clint.barton@shield.com',
    contact: 9876501238,
    stdId: '405',
    isActive: false
  },
  {
    fname: 'Peter',
    lname: 'Parker',
    email: 'peter.parker@dailybugle.com',
    contact: 9876501239,
    stdId: '406',
    isActive: true
  },
  {
    fname: 'Wanda',
    lname: 'Maximoff',
    email: 'wanda.maximoff@avengers.com',
    contact: 9876501240,
    stdId: '407',
    isActive: false
  },
  {
    fname: 'Stephen',
    lname: 'Strange',
    email: 'stephen.strange@kamar-taj.com',
    contact: 9876501241,
    stdId: '408',
    isActive: true
  },
  {
    fname: 'Thor',
    lname: 'Odinson',
    email: 'thor.odinson@asgard.com',
    contact: 9876501242,
    stdId: '409',
    isActive: true
  },
  {
    fname: 'Loki',
    lname: 'Laufeyson',
    email: 'loki.laufeyson@asgard.com',
    contact: 9876501243,
    stdId: '410',
    isActive: false
  }
]

private editStdSub$ : Subject<Istudent> = new Subject()
editStdObs$ : Observable<Istudent> = this.editStdSub$.asObservable()
  constructor() { }


createStudent(student : Istudent) : Observable<IRes<Istudent>> {
  this.stdArr.push(student)
  return of({
    msg : `The Student with id ${student.stdId} added successfully !!!`,
    data : student

  })
}

  emitEditStd(std : Istudent){
    this.editStdSub$.next(std)
  }
  
  fetchStudents() : Observable<Istudent[]> {
    return of(this.stdArr)
  }
 
  updateStudent(updatedStd : Istudent){
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === updatedStd.stdId)
    this.stdArr[GET_INDEX] = updatedStd
    return of({
      msg : `The Student with id ${updatedStd.stdId} is updated successfully !!!`,
      data : updatedStd
    })

  }


  removeStd(id:string): Observable<IRes<Istudent>>{
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === id);
    let removeStd = this.stdArr.splice(GET_INDEX, 1)
    return of ({
      msg : `The student with id ${id} removed successfully !!!`,
      data: removeStd[0]
    })
  }

}

