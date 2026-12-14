<template>
  <div id="app">
    <ejs-grid :dataSource='data' :enableDomVirtualization='true' :domVirtualizationSettings='domVirtualizationSettings' height='500px'>
      <e-columns>
        <e-column v-for="column in columns" :key="column.field" :field='column.field' :headerText='column.headerText' :width='column.width' :type='column.type' :format='column.format' :textAlign='column.textAlign'></e-column>
      </e-columns>
    </ejs-grid>
  </div>
</template>

<script setup>
import { provide } from "vue";
import { GridComponent as EjsGrid, ColumnDirective as EColumn, ColumnsDirective as EColumns, DomVirtualization } from "@syncfusion/ej2-vue-grids";
import { generateData, columnDefinitions } from "./datasource.js";

const data = generateData(100000);
const columns = columnDefinitions;
const domVirtualizationSettings = {
  virtualDomType: 'Both',
  rowBuffer: 5,
  columnBuffer: 5
};

provide('grid', [DomVirtualization]);
</script>

<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
