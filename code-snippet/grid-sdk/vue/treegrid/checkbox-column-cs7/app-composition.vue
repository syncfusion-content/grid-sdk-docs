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
<script setup>
import { ref } from "vue";
import { TreeGridComponent as EjsTreegrid, ColumnDirective as EColumn, ColumnsDirective as EColumns } from "@syncfusion/ej2-vue-treegrid";
import { sampleData } from "./datasource.js";

const data = sampleData;
const treegrid = ref(null);

const checkboxChange = () => {
  setTimeout(() => {
    const instance = treegrid.value.ej2Instances;
    const checkedIndexes = instance.getCheckedRowIndexes();
    const rowCount = instance.getRows().length;
    for (let i = 0; i < rowCount; i++) {
      instance.getRowByIndex(i).classList.toggle('bgcolor', checkedIndexes.includes(i));
    }
  }, 0);
};

</script>

<style>
.bgcolor td {
  background-color: rgb(207 183 183) !important;
  color: white !important;
}
</style>
