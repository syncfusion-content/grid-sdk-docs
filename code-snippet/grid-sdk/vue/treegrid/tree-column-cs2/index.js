
import Vue from "vue";
import { TreeGridPlugin } from "@syncfusion/ej2-vue-treegrid";
import { sampleData } from "./datasource.js";

Vue.use(TreeGridPlugin);


new Vue({
	el: '#app',
	template: `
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
`,

 data() {
    return {
      data: sampleData,
    };
  },
  methods: {
    querycellinfo(args) {
      if (!args.data.hasChildRecords && args.column.index == this.$refs.treegrid.ej2Instances.treeColumnIndex) {
        args.cell.classList.add('indents');
      }
    }
  }

});
