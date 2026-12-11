import Vue from "vue";
import { GridPlugin, Toolbar, AdvancedFilter, QueryFilter } from "@syncfusion/ej2-vue-grids";
import { data } from './datasource.js';

Vue.use(GridPlugin);

new Vue({
  el: '#app',
  template: `
    <div id="app">
      <ejs-grid ref="grid" id="Grid" :dataSource="data" height="350" :allowFiltering="true"
        :allowAdvancedFiltering="true" :allowQueryFilter="true">
        <e-columns>
          <e-column field="OrderID" headerText="Order ID" textAlign="Right" width="120" :isPrimaryKey="true"></e-column>
          <e-column field="CustomerID" headerText="Customer ID" width="140"></e-column>
          <e-column field="ShipCountry" headerText="Ship Country" width="150"></e-column>
          <e-column field="ShipCity" headerText="Ship City" width="150"></e-column>
          <e-column field="Freight" headerText="Freight" format="C2" textAlign="Right" width="120"></e-column>
          <e-column field="OrderDate" headerText="Order Date" format="yMd" textAlign="Right" width="140"></e-column>
        </e-columns>
      </ejs-grid>
    </div>
  `,
  data() {
    return {
      data: data
    };
  },
  provide: {
    grid: [Toolbar, AdvancedFilter, QueryFilter]
  }
});
