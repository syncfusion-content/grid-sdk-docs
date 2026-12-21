import Vue from "vue";
import { GridPlugin, Page, Selection } from "@syncfusion/ej2-vue-grids";
import { data } from "./datasource.js";

Vue.use(GridPlugin);

new Vue({
    el: "#app",
    template: `
    <div id="app">
      <div style="padding: 20px 0px 0px 0px">
        <ejs-grid :dataSource="data" allowPaging="true" allowSelection="true"
          :isRowNonDeselectable="isRowNonDeselectable" :selectionSettings="selectionOptions" height="315">
          <e-columns>
            <e-column type="checkbox" width="50"></e-column>
            <e-column field="OrderID" headerText="Order ID" textAlign="Right"
              width="120" isPrimaryKey="true"></e-column>
            <e-column field="CustomerID" headerText="Customer ID" textAlign="Right" width="150"></e-column>
            <e-column field="ShipCountry" headerText="Ship Country" textAlign="Right" width="150"></e-column>
            <e-column field="Freight" headerText="Freight" textAlign="Right" width="100" format="C2"></e-column>
          </e-columns>
        </ejs-grid>
      </div>
    </div>`,
    data() {
        return {
            data: data,
            selectionOptions: {
                mode: "Row",
                type: "Multiple"
            },
            isRowNonDeselectable: function (data) {
                return data.ShipCountry === "France";
            }
        };
    },
    provide: {
        grid: [Page, Selection]
    }
});