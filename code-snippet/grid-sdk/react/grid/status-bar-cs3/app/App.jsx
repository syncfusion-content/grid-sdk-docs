import { ColumnDirective, ColumnsDirective, Filter, GridComponent, Inject, Selection, Sort, StatusBar } from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
  const gridRef = React.useRef(null);
  const isInitial = React.useRef(true);
  const selectionSettings = { type: 'Multiple', mode: 'Row' };
  const filterSettings = { type: 'Excel' };
  const statusBarValueFormatter = (params) => params.value.toLocaleString() + ' K';
  const selectionValueFormatter = (params) => `{${params.value.toLocaleString()}}`;
  const statusBarSettings = {
    items: [
      {
        key: 'totalRows',
        type: 'TotalRowCount',
        position: 'Right',
        statusPanelParams: { valueFormatter: statusBarValueFormatter }
      },
      {
        key: 'selectedCount',
        type: 'SelectedRowCount',
        position: 'Center',
        statusPanelParams: { valueFormatter: selectionValueFormatter }
      }
    ]
  };
  const onDataBound = () => {
    if (gridRef.current && isInitial.current) {
      gridRef.current.selectRows([0, 2, 5]);
      isInitial.current = false;
    }
  };

  return (
    <div>
      <GridComponent
        ref={gridRef}
        dataSource={data}
        height={320}
        allowFiltering={true}
        filterSettings={filterSettings}
        allowSorting={true}
        clipMode='EllipsisWithTooltip'
        allowSelection={true}
        selectionSettings={selectionSettings}
        dataBound={onDataBound}
        enableStatusBar={true}
        statusBarSettings={statusBarSettings}
      >
        <ColumnsDirective>
          <ColumnDirective type='checkbox' width='50' />
          <ColumnDirective field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey={true} />
          <ColumnDirective field='CustomerName' headerText='Customer Name' width='160' />
          <ColumnDirective field='PropertyArea' headerText='Property Area' width='140' clipMode='EllipsisWithTooltip' />
          <ColumnDirective field='BookingDate' headerText='Booking Date' width='140' format='yMd' textAlign='Right' />
          <ColumnDirective field='Location' headerText='Location' width='110' />
          <ColumnDirective field='PaymentAmount' headerText='Payment Amount' width='140' format='C2' textAlign='Right' />
          <ColumnDirective field='PaymentStatus' headerText='Payment Status' width='140' />
        </ColumnsDirective>
        <Inject services={[Filter, Selection, Sort, StatusBar]} />
      </GridComponent>
    </div>
  );
}

export default App;
