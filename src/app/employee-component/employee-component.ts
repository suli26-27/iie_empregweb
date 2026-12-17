/*
* File: employee-component.ts
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/erosistvan/
* Licenc: MIT
*/

import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employee-component',
  styleUrl: './employee-component.css',
  templateUrl: './employee-component.html',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService)
  builder = inject(FormBuilder)

  employeeList = signal<any[]>([])
  isModalVisible = false
  isAddMode = true
  editingId = 0

  employeeForm = this.builder.group({
    name: [''],
    city: [''],
    salary: [''],
    positionId: ['']
  })

  ngOnInit() {
    this.getEmployees()
  }
  getEmployees() {
    this.employeeService.findAll().subscribe({
      next: (res:any) => {
        console.log(res.data)
        this.employeeList.set(res.data)
      },
      error: () => {}
    })
  }

  save() {
    if (this.isAddMode) {
      this.createEmployee()
    } else {
      this.udpateEmployee()
    }
    
  }
  createEmployee() {
    console.log('működik...')
    console.log(this.employeeForm.value)
    this.employeeService.create(this.employeeForm.value).subscribe({
      next: (res: any) => {
        console.log(res)
        if (res.success) {
          Swal.fire({
            title: 'A dolgozó felvétele sikerült',
            icon: 'success'
          })
        } else {
          Swal.fire({
            title: 'A dolgozó felvétele sikertelen',
            icon: 'error'
          })
        }
        this.hiddeModal()
        this.employeeForm.reset()
        this.getEmployees()
      },
      error: (err) => {
        console.error(err)
        Swal.fire({
          title: 'A dolgozó felvétele sikertelen',
          icon: 'error'
        })

      },
    })
  }

  showModal() {
    this.isModalVisible = true
  }
  hiddeModal() {
    this.isModalVisible = false
    this.isAddMode = true
    this.employeeForm.reset()
  }
  editEmployee(employee: any) {
    this.editingId = employee.id
    this.employeeForm.patchValue({
      name: employee.name,
      city: employee.city,
      salary: employee.salary,
      positionId: employee.positionId
    })

    this.isAddMode = false
    this.isModalVisible = true
  }
  udpateEmployee() {
    console.log('Módosítás...')
    this.employeeService.update(this.employeeForm.value, this.editingId).subscribe({
      next: (res) => {
        console.log(res)
        this.getEmployees()
        this.hiddeModal()
      },
      error: (err) => {},
    })
  }

  deleteEmployee(id: number) {
    Swal.fire({
      title: "Biztos vagy benne?",
      text: "Nem visszavonható",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Igen, törlés!",
      cancelButtonText: "Mégsem"
    }).then((result) => {
      if (result.isConfirmed) {
        this.employeeService.delete(id).subscribe({
          next: (res) => {
            console.log(res)
            Swal.fire({
              title: "Törölve!",
              text: "A dolgozó törölve",
              icon: "success"
            });             
            this.getEmployees()
          },
          error: (err) => { },
        })        
    
      }

    });    
  }
}
