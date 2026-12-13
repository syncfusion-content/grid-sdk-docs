import { Grid, Filter, Selection, Sort, Page, StatusBar } from '@syncfusion/ej2-grids';
import { groceryProducts } from './datasource.ts';

Grid.Inject(Filter, Selection, Sort, Page, StatusBar);

const grid = new Grid({
  dataSource: groceryProducts,
  height: 320,
  allowFiltering: true,
  filterSettings: { type: 'Excel' },
  allowSorting: true,
  allowPaging: true,
  allowSelection: true,
  selectionSettings: { mode: 'Cell', type: 'Multiple', cellSelectionMode: 'Box' },
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      {
        key: 'selectedAgg',
        type: 'SelectedCellAggregates',
        position: 'Center',
        statusPanelParams: { aggregateFunctions: ['Avg', 'Max', 'Max'] }
      },
      { key: 'totalRows', type: 'TotalRowCount', position: 'Right' }
    ]
  },
  columns: [
    { field: 'ProductID', headerText: 'Product ID', textAlign: 'Right', width: 120 },
    { field: 'ProductName', headerText: 'Product Name', width: 160 },
    { field: 'Category', headerText: 'Category', width: 140 },
    { field: 'PurchasePrice', headerText: 'Purchase Price', format: 'C2', textAlign: 'Right', width: 140 },
    { field: 'SellingPrice', headerText: 'Selling Price', format: 'C2', textAlign: 'Right', width: 140 },
    { field: 'AvailableStock', headerText: 'Available Stock', textAlign: 'Right', width: 150 }
  ]
});

grid.appendTo('#Grid');
