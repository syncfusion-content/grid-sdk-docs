import { Grid, Filter, Selection, Sort, StatusBar } from '@syncfusion/ej2-grids';
import { marketStockData } from './datasource.ts';

Grid.Inject(Filter, Selection, Sort, StatusBar);

const consoleOutput = document.getElementById('console-output') as HTMLElement;
const clearConsoleButton = document.getElementById('clear-console') as HTMLButtonElement;

function appendConsoleMessage(message: string): void {
  const placeholder = consoleOutput.querySelector('.console-placeholder');
  if (placeholder) {
    consoleOutput.removeChild(placeholder);
  }
  const entry = document.createElement('p');
  entry.className = 'console-entry';
  entry.textContent = message;
  consoleOutput.appendChild(entry);
}

clearConsoleButton.addEventListener('click', () => {
  consoleOutput.textContent = '';
  const placeholder = document.createElement('p');
  placeholder.className = 'console-placeholder';
  placeholder.textContent = 'Click the status bar button to view the selected row count.';
  consoleOutput.appendChild(placeholder);
});

const grid = new Grid({
  dataSource: marketStockData,
  height: 320,
  allowFiltering: true,
  filterSettings: { type: 'Excel' },
  allowSorting: true,
  allowSelection: true,
  selectionSettings: { mode: 'Row', type: 'Multiple' },
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      {
        key: 'custom',
        type: 'Custom',
        position: 'Right',
        statusPanelParams: {
          template: (context: { totalCount: number }): HTMLElement => {
            const panel = document.createElement('div');
            panel.textContent = 'Total Data Count: ' + context.totalCount;
            panel.style.color = '#2563eb';
            return panel;
          }
        }
      },
      {
        key: 'selectionCount',
        type: 'Custom',
        position: 'Right',
        statusPanelParams: {
          template: (context: { selectedCount: number }): HTMLElement => {
            const panel = document.createElement('div');
            panel.className = 'selection-status-panel';
            const label = document.createElement('span');
            label.className = 'selection-label';
            label.textContent = 'Selected Records:';
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'log-selected-button';
            button.textContent = 'Log selected rows';
            button.addEventListener('click', () => {
              appendConsoleMessage('Selected row count: ' + context.selectedCount);
            });
            panel.appendChild(label);
            panel.appendChild(button);
            return panel;
          }
        }
      }
    ]
  },
  columns: [
    { type: 'checkbox', width: 50 },
    { field: 'StockId', headerText: 'Stock ID', isPrimaryKey: true, width: 100 },
    { field: 'Symbol', headerText: 'Symbol', width: 100 },
    { field: 'CompanyName', headerText: 'Company', width: 180, clipMode: 'EllipsisWithTooltip' },
    { field: 'Country', headerText: 'Country', width: 120 },
    { field: 'Price', headerText: 'Price', format: 'C2', textAlign: 'Right', width: 90 },
    { field: 'Volume', headerText: 'Volume', format: 'N0', textAlign: 'Right', width: 100 }
  ]
});

grid.appendTo('#Grid');
