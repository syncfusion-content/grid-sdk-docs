import * as React from 'react';
import { useRef, useState } from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Sort, Filter, Group } from '@syncfusion/ej2-react-grids';
import { PivotViewComponent, Inject as PivotInject, FieldList, GroupingBar } from '@syncfusion/ej2-react-pivotview';
import { ChangeEventArgs, SwitchComponent } from '@syncfusion/ej2-react-buttons';

const virtualOrderData: any[] = Array.from({ length: 100 }, (_, index) => {
    const i = index + 1;
    const status = ['Ordered', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Canceled', 'Returned'][(i * 3) % 7];
    return { OrderID: `ORD-${1000 + i}`, CustomerName: ['Maria', 'Ana Trujillo', 'Antonio Moreno', 'Thomas Hardy', 'Christina Berglund'][i % 5], OrderDate: new Date(2025, 0, i % 90 + 1), ProductName: ['Chai', 'Chang', 'Aniseed Syrup', "Chef Anton's Cajun Seasoning", "Grandma's Boysenberry Spread"][i % 5], Category: ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals'][i % 5], Quantity: i % 10 + 1, TotalAmount: (i % 10 + 1) * (25 + i % 500), OrderStatus: status, PaymentStatus: status === 'Delivered' || status === 'Shipped' ? 'Paid' : 'Pending', Priority: ['Low', 'Medium', 'High', 'Critical'][i % 4], ShipCountry: ['USA', 'Canada', 'Mexico', 'UK', 'Germany', 'France'][i % 6], PaymentMethod: ['Card', 'Digital', 'Cash'][i % 3] };
});

function App() {
    const [showPivot, setShowPivot] = useState(false);
    const gridRef = useRef<GridComponent>(null);
    const pivotRef = useRef<PivotViewComponent>(null);
    const changeView = (args: ChangeEventArgs) => { setShowPivot(args.checked); if (args.checked) pivotRef.current?.refresh(); else gridRef.current?.refresh(); };
    return (<div><h2>Data Grid / Pivot Table Sample</h2><div><label>Show Pivot Table</label><SwitchComponent checked={showPivot} change={changeView} /></div>
        <div hidden={showPivot}><h3>Data Grid</h3><GridComponent ref={gridRef} dataSource={virtualOrderData} allowPaging={true} allowSorting={true} allowFiltering={true} allowGrouping={true} pageSettings={{ pageSize: 10 }} filterSettings={{ type: 'Menu' }} groupSettings={{ columns: ['Category'] }} height={350}><ColumnsDirective><ColumnDirective field="OrderID" headerText="Order ID" width={120} isPrimaryKey={true} /><ColumnDirective field="CustomerName" headerText="Customer Name" width={160} /><ColumnDirective field="OrderDate" headerText="Order Date" width={130} format="yMd" type="date" /><ColumnDirective field="ProductName" headerText="Product" width={170} /><ColumnDirective field="Category" headerText="Category" width={140} /><ColumnDirective field="Quantity" headerText="Quantity" width={100} textAlign="Right" /><ColumnDirective field="TotalAmount" headerText="Total Amount" width={130} format="C2" textAlign="Right" /><ColumnDirective field="OrderStatus" headerText="Status" width={120} /></ColumnsDirective><Inject services={[Page, Sort, Filter, Group]} /></GridComponent></div>
        <div hidden={!showPivot}><h3>Pivot Table</h3><PivotViewComponent ref={pivotRef} dataSourceSettings={{ dataSource: virtualOrderData, expandAll: false, rows: [{ name: 'Category' }, { name: 'ShipCountry' }], columns: [{ name: 'OrderStatus' }, { name: 'PaymentStatus' }, { name: 'Priority' }], values: [{ name: 'Quantity', caption: 'Units Sold' }, { name: 'TotalAmount', caption: 'Sales Amount' }], filters: [{ name: 'PaymentMethod' }], formatSettings: [{ name: 'TotalAmount', format: 'C2' }] }} showGroupingBar={true} showFieldList={true} width="100%" height={500}><PivotInject services={[GroupingBar, FieldList]} /></PivotViewComponent></div></div>);
}
export default App;
