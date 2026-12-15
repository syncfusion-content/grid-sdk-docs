<template>
<div class="control-section">
        <ejs-treegrid ref='treegrid' :dataSource="data" :allowPaging='true' childMapping='subtasks' height='250' :treeColumnIndex='1'
         :dataBound='dataBound' :collapsed='collapsed' :expanded='expanded' :enablePersistence='true'>
            <e-columns>
                <e-column field='taskID' headerText='Task ID' :isPrimaryKey='true' width=70 textAlign='Right'></e-column>
                <e-column field='taskName' headerText='Task Name' width=200></e-column>
                <e-column field='startDate' headerText='Start Date' width=90 format='yMd' textAlign='Right'></e-column>
                <e-column field='endDate' headerText='End Date' width=90 format='yMd' textAlign='Right'></e-column>
                <e-column field='duration' headerText='Duration' width=80 textAlign='Right'></e-column>
                <e-column field='progress' headerText='Progress' width=80></e-column>
                <e-column field='priority' headerText='Priority' width=90></e-column>
            </e-columns>
        </ejs-treegrid>
</div>
</template>
<script setup>

import { ref, provide } from "vue";
import { TreeGridComponent as EjsTreegrid, Page, ColumnDirective as EColumn, ColumnsDirective as EColumns } from "@syncfusion/ej2-vue-treegrid";
import { sampleData } from "./datasource.js";

const treegrid = ref(null);

const data = sampleData;

const collapsingData = ref([]);

const dataBound = () => {
    if (treegrid.value.ej2Instances.initialRender && window.localStorage != null) {
        const Collapsed_storagedata = JSON.parse(window.localStorage.getItem('collapsingData'));
        if (Collapsed_storagedata != null) {
            for (let i = 0; i < Collapsed_storagedata.length; i++) {
                treegrid.value.collapseByKey(Collapsed_storagedata[i]);
            }
        }
    }
};

const setstorage_data = (items) => {
    window.localStorage.setItem('collapsingData', JSON.stringify(items));
};

const collapsed = (args) => {
    collapsingData.value.push(args.data.taskID);
    setstorage_data(collapsingData.value);
};

const expanded = (args) => {
    const index = collapsingData.value.findIndex((x) => x == args.data.taskID);
    collapsingData.value.splice(index, 1);
    setstorage_data(collapsingData.value);
};

provide('treegrid', [Page]);

</script>
