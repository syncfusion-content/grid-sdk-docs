import Vue from "vue";
import { GridPlugin, Toolbar, AdvancedFilter, QueryFilter } from "@syncfusion/ej2-vue-grids";
import { data } from './datasource.js';

Vue.use(GridPlugin);

const initialRule = {
  condition: 'and',
  rules: [
    { field: 'Freight', label: 'Freight', type: 'number', operator: 'greaterthan', value: 50 },
    { field: 'ShipCountry', label: 'Ship Country', type: 'string', operator: 'equal', value: 'USA' }
  ]
};

new Vue({
  el: '#app',
  template: `
    <div id="app">
      <ejs-grid ref="grid" id="Grid" :dataSource="data" height="350" :allowFiltering="true"
        :allowAdvancedFiltering="true" :allowQueryFilter="true" :advancedFilterSettings="advancedFilterSettings">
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
      data: data,
      advancedFilterSettings: {
        queryBuilderSettings: {
          rule: initialRule
        }
      }
    };
  },
  provide: {
    grid: [Toolbar, AdvancedFilter, QueryFilter]
  }
});
