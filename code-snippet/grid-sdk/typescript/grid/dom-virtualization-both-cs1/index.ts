import { Grid, Selection, DomVirtualization } from '@syncfusion/ej2-grids';
import { generateWideData, generateColumns } from './datasource.ts';

Grid.Inject(Selection, DomVirtualization);

// Generate 100,000 rows and 60 columns
const wideData: Object[] = generateWideData(100000);

let grid: Grid = new Grid({
    dataSource: wideData,
    enableDomVirtualization: true,
    domVirtualizationSettings: {
        virtualDomType: 'Both',
        rowBuffer: 5,
        columnBuffer: 5
    },
    height: '500px',
    columns: generateColumns(),
    rowHeight: 36
});

grid.appendTo('#Grid');
