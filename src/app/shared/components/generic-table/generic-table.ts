import { Component, computed, contentChild, input, TemplateRef } from '@angular/core';
import { TableColumn } from '../../models/table.model';
import { CurrencyPipe, DatePipe, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-generic-table',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, NgTemplateOutlet],
  templateUrl: './generic-table.html',
  styleUrl: './generic-table.scss',
})
export class GenericTable<T> {
  data = input.required<T[]>();
  columns = input.required<TableColumn<T>[]>();

  hasData = computed(() => this.data().length > 0);
  actionTemplate = contentChild<TemplateRef<any>>('actionTemplate');

  getCellValue(row: T, key: string | keyof T): any {
    const path = (key as string).split('.');
    return path.reduce((obj: any, part) => obj && obj[part], row);
  }

}
