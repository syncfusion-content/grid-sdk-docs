<template>
<div id="app">
        <ejs-treegrid ref='treegrid' :dataSource="data" :treeColumnIndex='1' childMapping='subtasks' height='250' :queryCellInfo='querycellinfo'>
            <e-columns>
                <e-column field='taskID' headerText='Task ID' width=90></e-column>
                <e-column field='taskName' headerText='Task Name' width=180></e-column>
                <e-column field='startDate' headerText='Start Date' format='yMd' width=90></e-column>
                <e-column field='duration' headerText='Duration' width=80></e-column>
            </e-columns>
        </ejs-treegrid>
</div>
</template>
<script setup>

import { ref } from "vue";
import { TreeGridComponent as EjsTreegrid, ColumnDirective as EColumn, ColumnsDirective as EColumns } from "@syncfusion/ej2-vue-treegrid";
import { sampleData } from "./datasource.js";

const treegrid = ref(null);

const data = sampleData;

const querycellinfo = (args) => {
    if (!args.data.hasChildRecords && args.column.index == treegrid.value.ej2Instances.treeColumnIndex) {
        args.cell.classList.add('indents');
    }
};

</script>
<style>
.indents {
  text-indent: 20px !important;
}
</style>
