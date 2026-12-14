import { ColumnModel } from '@syncfusion/ej2-grids';

// Deterministic generator for a wide dataset with many rows and many columns
const totalColumns = 60;
const departments = ['Sales', 'Finance', 'Support', 'Logistics', 'Marketing', 'Engineering', 'Legal', 'Operations'];
const names = ['Alex Morgan', 'Priya Nair', 'Chen Wei', 'Sofia Rossi', 'Liam Walker', 'Aisha Khan', 'Noah Fischer', 'Mia Torres'];

// Columns 3 to 60 repeat the pattern: number, text, date
function getColumnKind(columnIndex: number): string {
    return ['number', 'text', 'date'][(columnIndex - 3) % 3];
}

export function generateWideData(rowCount: number): Object[] {
    const data: Object[] = [];
    const baseDate = new Date(2026, 0, 1);
    for (let i = 1; i <= rowCount; i++) {
        const row: { [key: string]: Object } = {
            ID: i,
            Name: `${names[(i - 1) % names.length]} ${i}`
        };
        for (let c = 3; c <= totalColumns; c++) {
            const kind = getColumnKind(c);
            if (kind === 'number') {
                row[`Field${c}`] = 100 + ((i * c * 17) % 9000);
            } else if (kind === 'text') {
                row[`Field${c}`] = departments[(i * c) % departments.length];
            } else {
                const date = new Date(baseDate);
                date.setDate(date.getDate() + ((i * c) % 365));
                row[`Field${c}`] = date;
            }
        }
        data.push(row);
    }
    return data;
}

// Column definitions are generated in a loop. Every column has an explicit pixel width.
export function generateColumns(): ColumnModel[] {
    const columns: ColumnModel[] = [
        { field: 'ID', headerText: 'ID', width: 90, textAlign: 'Right', isPrimaryKey: true },
        { field: 'Name', headerText: 'Name', width: 160 }
    ];
    for (let c = 3; c <= totalColumns; c++) {
        const kind = getColumnKind(c);
        const column: ColumnModel = { field: `Field${c}`, headerText: `Column ${c}`, width: 140 };
        if (kind === 'number') {
            column.textAlign = 'Right';
            column.format = 'N0';
        } else if (kind === 'date') {
            column.type = 'date';
            column.format = 'yMd';
            column.textAlign = 'Right';
        }
        columns.push(column);
    }
    return columns;
}
