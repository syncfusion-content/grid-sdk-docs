<template>
<div id="app">
    <ejs-treegrid ref="treegrid" :dataSource="data" :treeColumnIndex='1' childMapping='subtasks' hierarchyCheckboxMode='hierarchy' height='250' @dataBound="dataBound">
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

const dataBound = () => {
  const instance = treegrid.value.ej2Instances;
  if (instance.initialRender) {
    const selectCheckBoxIndexes = [2, 3, 4, 5];
    instance.selectCheckboxes(selectCheckBoxIndexes);
  }
};

</script>
