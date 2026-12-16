<template>
<div class="control-section">
        <div style="margin-left:180px"><p style="color:red;">{{ message }}</p></div>
        <ejs-treegrid :dataSource="data" :allowPaging='true' childMapping='subtasks' height='250' :treeColumnIndex='1'
         :expanding='expanding' :collapsing='collapsing' :collapsed='collapsed' :expanded='expanded'>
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
      message: '',
    };
  },
  methods: {
    expanding(args) {
      this.message = 'Expanding event is triggered';
    },
    collapsing(args) {
      this.message = 'Collapsing event is triggered';
    },
    expanded(args) {
      this.message = 'Expanded event is triggered';
    },
    collapsed(args) {
      this.message = 'Collapsed event is triggered';
    }
  },
  provide: {
      treegrid: [Page]
  }
}
</script>
