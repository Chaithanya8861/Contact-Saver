import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface ContactModel {
    id?: number;
    name: string;
    email: string;
    phone: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/api/contacts';

    getContacts() {
        return this.http.get<ContactModel[]>(this.apiUrl);
    }

    getContact(id: number) {
        return this.http.get<ContactModel>(`${this.apiUrl}/${id}`);
    }

    addContact(data: ContactModel) {
        return this.http.post<ContactModel>(this.apiUrl, data);
    }

    updateContact(id: number, data: ContactModel) {
        return this.http.put<ContactModel>(`${this.apiUrl}/${id}`, data);
    }

    deleteContact(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}