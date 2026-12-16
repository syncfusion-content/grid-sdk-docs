<template>
<div id="app">
    <ejs-treegrid ref="treegrid" :dataSource="data" :treeColumnIndex='1' childMapping='subtasks' hierarchyCheckboxMode='hierarchy' height='250' @checkboxChange="checkboxChange">
            <e-columns>
                <e-column field='taskID' headerText='Task ID' textAlign='Right' width=90></e-column>
                <e-column field='taskName' headerText='Task Name' textAlign='Left' width=180 showCheckbox='true'></e-column>
                <e-column field='startDate' headerText='Start Date' textAlign='Right' format='yMd' type='date' width=90></e-column>
                <e-column field='duration' headerText='Duration' textAlign='Right' width=80></e-column>
            </e-columns>
    </ejs-treegrid>
</div>
</template>
<script>

import { TreeGridComponent, ColumnDirective, ColumnsDirective } from "@syncfusion/ej2-vue-treegrid";
import { sampleData } from "./datasource.js";

export default {
name: "App",
components: {
"ejs-treegrid": TreeGridComponent,
"e-columns": ColumnsDirective,
"e-column": ColumnDirective,
},
data() {
  return {
    data: sampleData,
  };
},
methods: {
  checkboxChange() {
    setTimeout(() => {
      const treegrid = this.$refs.treegrid.ej2Instances;
      const checkedIndexes = treegrid.getCheckedRowIndexes();
      const rowCount = treegrid.getRows().length;
      for (let i = 0; i < rowCount; i++) {
        treegrid.getRowByIndex(i).classList.toggle('bgcolor', checkedIndexes.includes(i));
      }
    }, 0);
  }
}
}
</script>

<style>
.bgcolor td {
  background-color: rgb(207 183 183) !important;
  color: white !important;
}
</style>
