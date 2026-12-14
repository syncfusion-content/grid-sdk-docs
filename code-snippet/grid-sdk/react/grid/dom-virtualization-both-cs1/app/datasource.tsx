export interface ColumnDefinition {
    field: string;
    headerText: string;
    width: number;
    type?: string;
    format?: string;
    textAlign?: 'Right';
}

const columnCount = 60;
const categories = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'];
const names = ['Anna', 'Ben', 'Chloe', 'David', 'Elena', 'Farid', 'Grace', 'Hugo', 'Iris', 'Jon'];

export const columnDefinitions: ColumnDefinition[] = [
    { field: 'ID', headerText: 'ID', width: 100, textAlign: 'Right' },
    { field: 'Name', headerText: 'Name', width: 140 }
];

for (let c = 1; c <= columnCount - 2; c++) {
    if (c % 3 === 1) {
        columnDefinitions.push({ field: 'Value' + c, headerText: 'Value ' + c, width: 120, format: 'N2', textAlign: 'Right' });
    } else if (c % 3 === 2) {
        columnDefinitions.push({ field: 'Category' + c, headerText: 'Category ' + c, width: 130 });
    } else {
        columnDefinitions.push({ field: 'Date' + c, headerText: 'Date ' + c, width: 130, type: 'date', format: 'yMd' });
    }
}

export const generateData = (count: number): Object[] => {
    const data: Object[] = [];
    for (let i = 0; i < count; i++) {
        const row: { [key: string]: Object } = { ID: 1000 + i, Name: names[i % names.length] + ' ' + (i + 1) };
        for (let c = 1; c <= columnCount - 2; c++) {
            if (c % 3 === 1) {
                row['Value' + c] = ((i * 37 + c * 11) % 10000) / 10;
            } else if (c % 3 === 2) {
                row['Category' + c] = categories[(i + c) % categories.length];
            } else {
                row['Date' + c] = new Date(2024, 0, 1 + ((i + c) % 365));
            }
        }
        data.push(row);
    }
    return data;
};

export const bothData = generateData(100000);
