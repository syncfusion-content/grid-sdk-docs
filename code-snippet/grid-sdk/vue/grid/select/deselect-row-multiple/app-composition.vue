<template>
  <div id="app">
    <div style="padding: 10px 0px 20px 0px">
      <ejs-button @click="deselectRows([1, 3])">Deselect [1, 3]</ejs-button>
      <ejs-button @click="deselectRows([0, 2])">Deselect [0, 2]</ejs-button>
      <ejs-button @click="deselectRows([2, 4])">Deselect [2, 4]</ejs-button>
      <ejs-button @click="deselectRows([0, 5])">Deselect [0, 5]</ejs-button>
      <ejs-button @click="deselectRows([1, 6])">Deselect [1, 6]</ejs-button>
    </div>
    <div style="padding: 10px 0px 20px 0px">
      <ejs-button @click="deselectRows([0, 7, 8])">Deselect [0, 7, 8]</ejs-button>
      <ejs-button @click="deselectRows([1, 9, 10])">Deselect [1, 9, 10]</ejs-button>
      <ejs-button @click="deselectRows([4, 7, 12])">Deselect [4, 7, 12]</ejs-button>
      <ejs-button @click="deselectRows([2, 5, 6])">Deselect [2, 5, 6]</ejs-button>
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
const initialSelectionSet = ref(false);
const selectionOptions = { mode: "Row", type: "Multiple", checkboxOnly: true };
const dataBound = () => {
  if (!initialSelectionSet.value) {
    initialSelectionSet.value = true;
    grid.value.ej2Instances.selectRows(data.map((_, index) => index));
  }
};

const deselectRows = (rowIndexes) => {
  grid.value.ej2Instances.selectionModule.deselectRows(rowIndexes);
};
</script>
