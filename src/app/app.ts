import { Component, computed, inject, signal } from '@angular/core';
import { UserService } from './core/services/user.service';
import { TableColumn } from './shared/models/table.model';
import { User } from './core/models/user.model';
import { HttpClient } from '@angular/common/http';
import { GenericTable } from './shared/components/generic-table/generic-table';
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [GenericTable, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [HttpClient]
})
export class App {
  protected readonly title = signal('user_management');
  newTitle = 'New Title';

  private userService: UserService = inject(UserService);
  users$ = this.userService.getUsers();

  public users = toSignal(this.userService.getUsers(), { initialValue: [] });
  searchTerm = signal('');

  filteredUsers = computed(() => {
    const term = this.searchTerm().toLocaleLowerCase();
    const data = this.users();

    if(!term) return data;

    return data.filter(user => 
      user.firstName.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user?.company?.name.toLowerCase().includes(term)
    );

  });

  userColumns: TableColumn<User>[] = [
    { key: 'firstName', label: 'First Name', type: 'text' },
    { key: 'email', label: 'Email', type: 'text' },
    { key: 'company.name', label: 'Company', type: 'text' },
    { key: 'company.title', label: 'Designation', type: 'text' },
    { key: 'bank.cardType', label: 'Payment Method', type: 'text' }
  ]
  constructor() {
    setTimeout(() => {
      this.title.set('New Timeout text');
    }, 2000);
  }

  viewUser(user: User) {
    console.log('Viewing User:', user.firstName, user.lastName);
    alert(`Viewing details for ${user.firstName}. Role: ${user.role}`);
  }

  deleteUser(id: number) {
    console.log('Deleting User ID:', id);
    // In a real app, you'd call userService.delete(id) here
  }

  updateSearch(event: Event) {
    const searchValue = (event?.target as HTMLInputElement)?.value;
    this.searchTerm.set(searchValue);
  }

}
