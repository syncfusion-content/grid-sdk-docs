<template>
<div id="app">
    <div>
        <label style="padding: 30px 17px 0 0">Get the checked record details :</label>
        <button class="e-btn" @click="getCheckedRecord">Checked Records</button>
        <button class="e-btn" @click="getCheckedIndex">Checked Index</button>
    </div>
    <div style="margin-left:180px"><p style="color:red;" id="message" v-html="message"></p></div>
    <ejs-treegrid ref="treegrid" :dataSource="data" :treeColumnIndex='1' childMapping='subtasks' hierarchyCheckboxMode='hierarchy' height='250'>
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
    message: '',
  };
},
methods: {
  getCheckedRecord() {
    const checkedRecords = this.$refs.treegrid.ej2Instances.getCheckedRecords();
    this.message = checkedRecords.map((record) =>
      'TaskID: ' + record.taskID + ', Task Name: ' + record.taskName +
      ', Date: ' + record.startDate + ', Duration: ' + record.duration
    ).join('<br>');
  },
  getCheckedIndex() {
    const checkedIndex = this.$refs.treegrid.ej2Instances.getCheckedRowIndexes();
    this.message = 'Checked records Index: ' + checkedIndex;
  }
}
}
</script>
