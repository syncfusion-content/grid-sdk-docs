<template>
  <div id="app">
    <ejs-grid :dataSource='data' :enableDomVirtualization='true' :domVirtualizationSettings='domVirtualizationSettings' height='500px'>
      <e-columns>
        <e-column v-for="column in columns" :key="column.field" :field='column.field' :headerText='column.headerText' :width='column.width' :type='column.type' :format='column.format' :textAlign='column.textAlign'></e-column>
      </e-columns>
    </ejs-grid>
  </div>
</template>

<script>
import { GridComponent, ColumnsDirective, ColumnDirective, DomVirtualization } from "@syncfusion/ej2-vue-grids";
import { generateData, columnDefinitions } from "./datasource.js";

export default {
  name: "App",
  components: {
    "ejs-grid": GridComponent,
    "e-columns": ColumnsDirective,
    "e-column": ColumnDirective
  },
  data() {
    return {
      data: generateData(100000),
      columns: columnDefinitions,
      domVirtualizationSettings: {
        virtualDomType: 'Both',
        rowBuffer: 5,
        columnBuffer: 5
      }
    };
  },
  provide: {
    grid: [DomVirtualization]
  }
}
</script>

<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";  
</style>
