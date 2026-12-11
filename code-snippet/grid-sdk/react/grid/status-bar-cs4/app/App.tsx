import {
  ColumnDirective,
  ColumnsDirective,
  Filter,
  FilterSettingsModel,
  GridComponent,
  Inject,
  Selection,
  SelectionSettingsModel,
  Sort,
  StatusBar
} from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { marketStockData } from './datasource';

function App() {
  const appendConsoleMessage = (message: string): void => {
    const consoleOutput = document.getElementById('console-output') as HTMLElement;
    const placeholder = consoleOutput.querySelector('.console-placeholder');
    if (placeholder) consoleOutput.removeChild(placeholder);
    const entry = document.createElement('p');
    entry.className = 'console-entry';
    entry.textContent = message;
    consoleOutput.appendChild(entry);
  };
  const clearConsole = (): void => {
    const consoleOutput = document.getElementById('console-output') as HTMLElement;
    consoleOutput.textContent = '';
    const placeholder = document.createElement('p');
    placeholder.className = 'console-placeholder';
    placeholder.textContent = 'Click the status bar button to view the selected row count.';
    consoleOutput.appendChild(placeholder);
  };
  const selectionSettings: SelectionSettingsModel = { mode: 'Row', type: 'Multiple' };
  const filterSettings: FilterSettingsModel = { type: 'Excel' };
  const statusBarSettings = {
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
            button.addEventListener('click', () => appendConsoleMessage('Selected row count: ' + context.selectedCount));
            panel.appendChild(label);
            panel.appendChild(button);
            return panel;
          }
        }
      }
    ]
  };

  return (
    <div>
      <GridComponent
        dataSource={marketStockData}
        height={320}
        allowFiltering={true}
        filterSettings={filterSettings}
        allowSorting={true}
        allowSelection={true}
        selectionSettings={selectionSettings}
        enableStatusBar={true}
        statusBarSettings={statusBarSettings}
      >
        <ColumnsDirective>
          <ColumnDirective type='checkbox' width='50' />
          <ColumnDirective field='StockId' headerText='Stock ID' width='100' isPrimaryKey={true} />
          <ColumnDirective field='Symbol' headerText='Symbol' width='100' />
          <ColumnDirective field='CompanyName' headerText='Company' width='180' clipMode='EllipsisWithTooltip' />
          <ColumnDirective field='Country' headerText='Country' width='120' />
          <ColumnDirective field='Price' headerText='Price' width='90' format='C2' textAlign='Right' />
          <ColumnDirective field='Volume' headerText='Volume' width='100' format='N0' textAlign='Right' />
        </ColumnsDirective>
        <Inject services={[Filter, Selection, Sort, StatusBar]} />
      </GridComponent>
      <section id="console-panel" aria-label="Console">
        <header className="console-header">
          <span>Console</span>
          <button id="clear-console" type="button" onClick={clearConsole}>Clear</button>
        </header>
        <div id="console-output" aria-live="polite">
          <p className="console-placeholder">Click the status bar button to view the selected row count.</p>
        </div>
      </section>
    </div>
  );
}

export default App;
