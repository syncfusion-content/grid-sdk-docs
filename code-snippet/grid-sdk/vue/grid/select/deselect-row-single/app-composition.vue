<template>
  <div id="app">
    <div style="padding: 10px 0px 20px 0px">
      <label for="rowIndex">Enter the row index: </label>
      <input id="rowIndex" type="number" v-model.number="rowIndex" min="0" :max="data.length - 1">
      <ejs-button @click="deselectRow">Deselect Row</ejs-button>
    </div>
    <div style="padding: 20px 0px 0px 0px">
      <ejs-grid ref="grid" :dataSource="data" :selectionSettings="selectionOptions" :dataBound="dataBound" height="315">
        <e-columns>
          <e-column type="checkbox" width="50"></e-column>
          <e-column field='OrderID' headerText='Order ID' textAlign='Right'
          width=120></e-column>
          <e-column field='CustomerID' headerText='Customer ID' width=120>
          </e-column>
          <e-column field='ShipCountry' headerText='Ship Country' width=130>
          </e-column>
          <e-column field='Freight' headerText='Freight' format= 'C2' 
          width=100></e-column>
        </e-columns>
      </ejs-grid>
      </div>
  </div>
</template>
<script setup>
import { GridComponent as EjsGrid, ColumnsDirective as EColumns, ColumnDirective as EColumn } from "@syncfusion/ej2-vue-grids";
import { ButtonComponent as EjsButton } from "@syncfusion/ej2-vue-buttons";
import { data } from "./datasource.js";
import { ref } from 'vue';

const grid = ref(null);
const rowIndex = ref(0);
const initialSelectionSet = ref(false);
const selectionOptions = { mode: "Row", type: "Multiple", checkboxOnly: true };
const dataBound = () => {
  if (!initialSelectionSet.value) {
    initialSelectionSet.value = true;
    grid.value.ej2Instances.selectRows(data.map((_, index) => index));
  }
};

const deselectRow = () => {
  const index = Number(rowIndex.value);
  if (rowIndex.value !== "" && Number.isInteger(index) && index >= 0 && index < data.length) {
    grid.value.ej2Instances.selectionModule.deselectRow(index);
  }
};
</script>
