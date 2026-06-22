import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  searchText = '';

  employees = [
    {
      name: 'Rahul Sharma',
      department: 'IT',
      salary: 50000,
      active: true
    },
    {
      name: 'Priya Singh',
      department: 'HR',
      salary: 45000,
      active: true
    },
    {
      name: 'Amit Kumar',
      department: 'Finance',
      salary: 60000,
      active: false
    },
    {
      name: 'Neha Verma',
      department: 'IT',
      salary: 55000,
      active: true
    }
  ];

  get filteredEmployees() {
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(
        this.searchText.toLowerCase()
      )
    );
  }

  get totalEmployees() {
    return this.employees.length;
  }

  get activeEmployees() {
    return this.employees.filter(emp => emp.active).length;
  }

  get departments() {
    return new Set(
      this.employees.map(emp => emp.department)
    ).size;
  }
}