import Vue from 'vue';
import { GridPlugin, Page } from '@syncfusion/ej2-vue-grids';
import { TreeGridPlugin, Page as TreePage } from '@syncfusion/ej2-vue-treegrid';
import { SwitchPlugin } from '@syncfusion/ej2-vue-buttons';
import { sampleData } from './datasource.js';

Vue.use(GridPlugin);
Vue.use(TreeGridPlugin);
Vue.use(SwitchPlugin);

function flattenTasks(tasks) {
    return tasks.flatMap((task) => [task, ...(task.subtasks ? flattenTasks(task.subtasks) : [])]);
}

new Vue({
    el: '#app',
    template: `
        <main class="sample-container">
            <h1>Project Tasks</h1>
            <div class="view-toggle">
                <span>Data Grid</span>
                <ejs-switch :change="changeView"></ejs-switch>
                <span>TreeGrid</span>
            </div>
            <div v-show="!showTree">
                <ejs-grid
                    ref="grid"
                    :dataSource="flatData"
                    height="300"
                    :allowPaging="true"
                    :pageSettings="pageSettings"
                >
                    <e-columns>
                        <e-column field="taskID" headerText="Task ID" width="100"></e-column>
                        <e-column field="taskName" headerText="Task Name" width="230"></e-column>
                        <e-column field="startDate" headerText="Start Date" type="date" format="yMd" width="130"></e-column>
                        <e-column field="endDate" headerText="End Date" type="date" format="yMd" width="130"></e-column>
                        <e-column field="duration" headerText="Duration" textAlign="Right" width="100"></e-column>
                        <e-column field="progress" headerText="Progress" width="110"></e-column>
                        <e-column field="priority" headerText="Priority" width="120"></e-column>
                        <e-column
                            field="approved"
                            headerText="Approved"
                            :displayAsCheckBox="true"
                            textAlign="Center"
                            width="110"
                        ></e-column>
                        <e-column field="designation" headerText="Designation" width="200"></e-column>
                    </e-columns>
                </ejs-grid>
            </div>
            <div v-show="showTree">
                <ejs-treegrid
                    ref="treeGrid"
                    :dataSource="sampleData"
                    childMapping="subtasks"
                    :treeColumnIndex="0"
                    height="300"
                    :allowPaging="true"
                    :pageSettings="pageSettings"
                >
                    <e-columns>
                        <e-column field="taskName" headerText="Task Name" width="230"></e-column>
                        <e-column field="taskID" headerText="Task ID" width="100"></e-column>
                        <e-column field="startDate" headerText="Start Date" type="date" format="yMd" width="130"></e-column>
                        <e-column field="endDate" headerText="End Date" type="date" format="yMd" width="130"></e-column>
                        <e-column field="duration" headerText="Duration" textAlign="Right" width="100"></e-column>
                        <e-column field="progress" headerText="Progress" width="110"></e-column>
                        <e-column field="priority" headerText="Priority" width="120"></e-column>
                        <e-column
                            field="approved"
                            headerText="Approved"
                            :displayAsCheckBox="true"
                            textAlign="Center"
                            width="110"
                        ></e-column>
                        <e-column field="designation" headerText="Designation" width="200"></e-column>
                    </e-columns>
                </ejs-treegrid>
            </div>
        </main>
    `,
    data() {
        return {
            showTree: false,
            sampleData,
            flatData: flattenTasks(sampleData),
            pageSettings: { pageSize: 10 }
        };
    },
    methods: {
        changeView(args) {
            this.showTree = args.checked;
            if (args.checked) {
                this.$refs.treeGrid.ej2Instances.refresh();
            } else {
                this.$refs.grid.ej2Instances.refresh();
            }
        }
    },
    provide: {
        grid: [Page],
        treegrid: [TreePage]
    }
});
