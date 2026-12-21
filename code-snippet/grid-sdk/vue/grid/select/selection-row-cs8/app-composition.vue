<template>
  <div id="app">
    <div style="padding: 20px 0px 0px 0px">
    </div>
    <div style="padding: 20px 0px 0px 0px">
      <ejs-grid ref="grid" :dataSource='data' allowPaging=true allowSelection=true
      :isRowNonDeselectable='isRowNonDeselectable' :selectionSettings='selectionOptions' height='315'>
        <e-columns>
          <e-column type='checkbox' width=50></e-column>
          <e-column field='OrderID' headerText='Order ID' textAlign='Right'
          width=120 isPrimaryKey=true></e-column>
          <e-column field='CustomerID' headerText='Customer ID' textAlign='Right' width=150>
          </e-column>
          <e-column field='ShipCountry' headerText='Ship Country' textAlign='Right' width=150>
          </e-column>
          <e-column field='Freight' headerText='Freight' textAlign='Right' format='C2'
          width=100></e-column>
        </e-columns>
      </ejs-grid>
      </div>
  </div>
</template>
<script setup>
import { provide } from "vue";
import { GridComponent as EjsGrid, ColumnDirective as EColumn, ColumnsDirective as EColumns, Page, Selection } from "@syncfusion/ej2-vue-grids";
import { data } from "./datasource.js";
import { ref } from "vue";
const grid = ref(null);
const selectionOptions = {
  type: "Multiple",
  mode: "Row"
};
const isRowNonDeselectable = function (data) {
  if (data.ShipCountry === "France") {
    return true;
  }
  return false;
};
provide('grid', [Page, Selection]);
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
