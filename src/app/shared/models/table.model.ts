export interface TableColumn<T> {
    key: keyof T | string;
    label: string;
    type?: 'text' | 'number' | 'date' | 'currency';
}