import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class EmployeeService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/employees'

    findAll() {
        return this.http.get(this.url)
    }

    findById(id: number) {
        return this.http.get(this.url + '/' + id)
    }

    create(employee: any) {
        return this.http.post(this.url, employee)
    }

    update(employee: any, id: number) {
        return this.http.put(this.url + '/' + id, employee)
    }
    delete(id: number) {
        return this.http.delete(this.url + '/' + id)
    }
}
