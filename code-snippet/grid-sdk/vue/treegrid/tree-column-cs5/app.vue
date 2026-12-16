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
<script>

import { TreeGridComponent, ColumnDirective, ColumnsDirective, Page } from "@syncfusion/ej2-vue-treegrid";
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
      collapsingData: [],
    };
  },
  methods: {
    dataBound(args) {
      if (this.$refs.treegrid.ej2Instances.initialRender && window.localStorage != null) {
        var Collapsed_storagedata = JSON.parse(window.localStorage.getItem('collapsingData'));
        if (Collapsed_storagedata != null) {
          for (var i = 0; i < Collapsed_storagedata.length; i++) {
            this.$refs.treegrid.collapseByKey(Collapsed_storagedata[i]);
          }
        }
      }
    },
    collapsed(args) {
      this.collapsingData.push(args.data.taskID);
      this.setstorage_data(this.collapsingData);
    },
    expanded(args) {
      var index = this.collapsingData.findIndex((x) => x == args.data.taskID);
      this.collapsingData.splice(index, 1);
      this.setstorage_data(this.collapsingData);
    },
    setstorage_data(items) {
      window.localStorage.setItem('collapsingData', JSON.stringify(items));
    }
  },
  provide: {
      treegrid: [Page]
  }
}
</script>
