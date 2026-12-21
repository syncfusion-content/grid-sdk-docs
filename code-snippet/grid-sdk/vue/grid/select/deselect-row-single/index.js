import Vue from "vue";
import { GridPlugin } from "@syncfusion/ej2-vue-grids";
import { ButtonPlugin } from "@syncfusion/ej2-vue-buttons";
import { data } from "./datasource.js";

Vue.use(GridPlugin);
Vue.use(ButtonPlugin);

new Vue({
    el: "#root",
    template: `
    <div id="app">
      <div style="padding: 20px 0px 0px 0px">
        <label for="rowIndex">Enter the row index:</label>
        <input id="rowIndex" type="number" min="0" v-model.number="rowIndex" value="0" required>
        <ejs-button @click="deselectRow">Deselect Row</ejs-button>
      </div>
      <div style="padding: 20px 0px 0px 0px">
        <ejs-grid ref="grid" :dataSource="data" :selectionSettings="selectionOptions" :dataBound="dataBound">
          <e-columns>
            <e-column type="checkbox" width="50"></e-column>
            <e-column field="OrderID" headerText="Order ID" textAlign="Right" width="120" isPrimaryKey="true"></e-column>
            <e-column field="CustomerID" headerText="Customer ID" width="120"></e-column>
            <e-column field="ShipCountry" headerText="Ship Country" width="130"></e-column>
            <e-column field="Freight" headerText="Freight" width="120" format="C2"></e-column>
          </e-columns>
        </ejs-grid>
      </div>
    </div>`,
    data() {
        return {
            data: data,
            rowIndex: 0,
            initialSelectionSet: false,
            selectionOptions: { mode: "Row", type: "Multiple" }
        };
    },
    methods: {
        dataBound() {
            if (!this.initialSelectionSet) {
                this.initialSelectionSet = true;
                this.$refs.grid.ej2Instances.selectRows(this.data.map((_, index) => index));
            }
        },
        deselectRow() {
            const rowIndex = Number(this.rowIndex);
            if (this.rowIndex !== "" && Number.isInteger(rowIndex) && rowIndex >= 0 && rowIndex < this.data.length) {
                this.$refs.grid.ej2Instances.selectionModule.deselectRow(rowIndex);
            }
        }
    }
});
