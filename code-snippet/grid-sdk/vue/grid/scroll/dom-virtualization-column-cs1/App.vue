<template>
  <div id="app" style="padding: 20px">
    <ejs-grid :dataSource='data'
              :height='450'
              :enableDomVirtualization='true'
              :domVirtualizationSettings='domVirtualizationSettings'
              :allowSorting='true'
              :allowFiltering='true'>
      <e-columns>
        <e-column field='OrderID' headerText='Order ID' width='120' textAlign='Right' :isPrimaryKey='true'></e-column>
        <e-column field='CustomerName' headerText='Customer' width='180'></e-column>
        <e-column field='Country' headerText='Country' width='150'></e-column>
        <e-column field='City' headerText='City' width='150'></e-column>
        <e-column field='ProductName' headerText='Product' width='180'></e-column>
        <e-column field='Category' headerText='Category' width='150'></e-column>
        <e-column field='Quantity' headerText='Quantity' width='120' textAlign='Right' type='number'></e-column>
        <e-column field='UnitPrice' headerText='Unit Price' width='130' textAlign='Right' format='C2' type='number'></e-column>
        <e-column field='Discount' headerText='Discount %' width='120' textAlign='Right' type='number'></e-column>
        <e-column field='Freight' headerText='Freight' width='120' textAlign='Right' format='C2' type='number'></e-column>
        <e-column field='ShipMode' headerText='Ship Mode' width='140'></e-column>
        <e-column field='OrderDate' headerText='Order Date' width='150' format='yMd' type='date'></e-column>
        <e-column field='ShipDate' headerText='Ship Date' width='150' format='yMd' type='date'></e-column>
        <e-column field='Status' headerText='Status' width='140'></e-column>
        <e-column field='SalesRep' headerText='Sales Rep' width='150'></e-column>
        <e-column field='Warehouse' headerText='Warehouse' width='150'></e-column>
      </e-columns>
    </ejs-grid>
  </div>
</template>

<script>
import { GridComponent, ColumnsDirective, ColumnDirective, DomVirtualization, Sort, Filter } from "@syncfusion/ej2-vue-grids";

const countries = ['United States', 'Canada', 'Germany', 'France', 'Japan', 'Brazil', 'India', 'Australia'];
const cities = ['Seattle', 'Toronto', 'Berlin', 'Paris', 'Tokyo', 'Sao Paulo', 'Mumbai', 'Sydney'];
const products = ['Laptop', 'Monitor', 'Keyboard', 'Mouse', 'Headset', 'Webcam', 'Docking Station', 'Tablet'];
const categories = ['Computers', 'Displays', 'Peripherals', 'Audio', 'Accessories'];
const shipModes = ['Air', 'Ground', 'Sea', 'Express'];
const statuses = ['Delivered', 'Processing', 'Shipped', 'Cancelled'];
const reps = ['Anna', 'Ben', 'Chen', 'Diego', 'Elena', 'Farid'];

function generateOrders(count) {
  const rows = [];
  for (let i = 1; i <= count; i++) {
    const k = i % 8;
    const orderDate = new Date(2024, i % 12, 1 + (i % 28));
    rows.push({
      OrderID: 10000 + i,
      CustomerName: `Customer ${1 + (i * 13) % 500}`,
      Country: countries[k],
      City: cities[k],
      ProductName: products[i % products.length],
      Category: categories[i % categories.length],
      Quantity: 1 + (i * 7) % 50,
      UnitPrice: 20 + (i * 37) % 980,
      Discount: (i % 5) * 5,
      Freight: 5 + (i * 3) % 60,
      ShipMode: shipModes[i % shipModes.length],
      OrderDate: orderDate,
      ShipDate: new Date(orderDate.getTime() + (1 + i % 9) * 86400000),
      Status: statuses[i % statuses.length],
      SalesRep: reps[i % reps.length],
      Warehouse: `WH-${1 + i % 6}`
    });
  }
  return rows;
}

export default {
  name: "App",
  components: {
    "ejs-grid": GridComponent,
    "e-columns": ColumnsDirective,
    "e-column": ColumnDirective
  },
  data() {
    return {
      data: generateOrders(5000),
      domVirtualizationSettings: {
        virtualDomType: 'Column',
        columnBuffer: 5
      }
    };
  },
  provide: {
    grid: [DomVirtualization, Sort, Filter]
  }
}
</script>

<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
