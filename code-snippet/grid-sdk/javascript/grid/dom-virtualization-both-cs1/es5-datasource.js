// Deterministic generator for a wide dataset with many rows and many columns
var totalColumns = 60;
var departments = ['Sales', 'Finance', 'Support', 'Logistics', 'Marketing', 'Engineering', 'Legal', 'Operations'];
var names = ['Alex Morgan', 'Priya Nair', 'Chen Wei', 'Sofia Rossi', 'Liam Walker', 'Aisha Khan', 'Noah Fischer', 'Mia Torres'];

// Columns 3 to 60 repeat the pattern: number, text, date
function getColumnKind(columnIndex) {
    return ['number', 'text', 'date'][(columnIndex - 3) % 3];
}

function generateWideData(rowCount) {
    var data = [];
    var baseDate = new Date(2026, 0, 1);
    for (var i = 1; i <= rowCount; i++) {
        var row = {
            ID: i,
            Name: names[(i - 1) % names.length] + ' ' + i
        };
        for (var c = 3; c <= totalColumns; c++) {
            var kind = getColumnKind(c);
            if (kind === 'number') {
                row['Field' + c] = 100 + ((i * c * 17) % 9000);
            } else if (kind === 'text') {
                row['Field' + c] = departments[(i * c) % departments.length];
            } else {
                var date = new Date(baseDate);
                date.setDate(date.getDate() + ((i * c) % 365));
                row['Field' + c] = date;
            }
        }
        data.push(row);
    }
    return data;
}

// Column definitions are generated in a loop. Every column has an explicit pixel width.
function generateColumns() {
    var columns = [
        { field: 'ID', headerText: 'ID', width: 90, textAlign: 'Right', isPrimaryKey: true },
        { field: 'Name', headerText: 'Name', width: 160 }
    ];
    for (var c = 3; c <= totalColumns; c++) {
        var kind = getColumnKind(c);
        var column = { field: 'Field' + c, headerText: 'Column ' + c, width: 140 };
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
