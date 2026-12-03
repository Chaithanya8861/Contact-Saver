import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactService, ContactModel } from '../services/contact';

@Component({
  selector: 'app-contacts',
  imports: [FormsModule],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts implements OnInit {
  private service = inject(ContactService);

  contacts = signal<ContactModel[]>([]);
  editId: number | null = null;
  contact: ContactModel = { name: '', email: '', phone: '' };

  ngOnInit() {
    this.loadContacts();
  }

  loadContacts() {
    this.service.getContacts().subscribe((data) => this.contacts.set(data));
  }

  saveContact() {
    if (this.editId === null) {
      this.service.addContact(this.contact).subscribe(() => {
        alert('Contact added successfully');
        this.resetForm();
        this.loadContacts();
      });
    } else {
      this.service.updateContact(this.editId, this.contact).subscribe(() => {
        alert('Contact updated successfully');
        this.resetForm();
        this.loadContacts();
      });
    }
  }

  editContact(c: ContactModel) {
    this.editId = c.id!;
    this.contact = { name: c.name, email: c.email, phone: c.phone };
  }

  deleteContact(id: number) {
    if (confirm('Are you sure you want to delete?')) {
      this.service.deleteContact(id).subscribe(() => {
        this.loadContacts();
      });
    }
  }

  resetForm() {
    this.editId = null;
    this.contact = { name: '', email: '', phone: '' };
  }
}