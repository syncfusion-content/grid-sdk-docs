<template>
    <div>
        <h1>Project Tasks</h1>
        <div>
            <span>Data Grid</span>
            <ejs-switch :change="changeView" />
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
                    <e-column
                        field="taskID"
                        headerText="Task ID"
                        width="100"
                    />
                    <e-column
                        field="taskName"
                        headerText="Task Name"
                        width="230"
                    />
                    <e-column
                        field="startDate"
                        headerText="Start Date"
                        type="date"
                        format="yMd"
                        width="130"
                    />
                    <e-column
                        field="endDate"
                        headerText="End Date"
                        type="date"
                        format="yMd"
                        width="130"
                    />
                    <e-column
                        field="duration"
                        headerText="Duration"
                        textAlign="Right"
                        width="100"
                    />
                    <e-column
                        field="progress"
                        headerText="Progress"
                        width="110"
                    />
                    <e-column
                        field="priority"
                        headerText="Priority"
                        width="120"
                    />
                    <e-column
                        field="approved"
                        headerText="Approved"
                        :displayAsCheckBox="true"
                        textAlign="Center"
                        width="110"
                    />
                    <e-column
                        field="designation"
                        headerText="Designation"
                        width="200"
                    />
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
                    <e-column
                        field="taskName"
                        headerText="Task Name"
                        width="230"
                    />
                    <e-column
                        field="taskID"
                        headerText="Task ID"
                        width="100"
                    />
                    <e-column
                        field="startDate"
                        headerText="Start Date"
                        type="date"
                        format="yMd"
                        width="130"
                    />
                    <e-column
                        field="endDate"
                        headerText="End Date"
                        type="date"
                        format="yMd"
                        width="130"
                    />
                    <e-column
                        field="duration"
                        headerText="Duration"
                        textAlign="Right"
                        width="100"
                    />
                    <e-column
                        field="progress"
                        headerText="Progress"
                        width="110"
                    />
                    <e-column
                        field="priority"
                        headerText="Priority"
                        width="120"
                    />
                    <e-column
                        field="approved"
                        headerText="Approved"
                        :displayAsCheckBox="true"
                        textAlign="Center"
                        width="110"
                    />
                    <e-column
                        field="designation"
                        headerText="Designation"
                        width="200"
                    />
                </e-columns>
            </ejs-treegrid>
        </div>
    </div>
</template>

<script>
import {
    ColumnDirective as EColumn,
    ColumnsDirective as EColumns,
    GridComponent as EjsGrid,
    Page
} from '@syncfusion/ej2-vue-grids';
import {
    ColumnDirective as TColumn,
    ColumnsDirective as TColumns,
    Page as TreePage,
    TreeGridComponent as EjsTreegrid
} from '@syncfusion/ej2-vue-treegrid';
import { SwitchComponent as EjsSwitch } from '@syncfusion/ej2-vue-buttons';
import { sampleData } from './datasource';

export default {
    components: {
        EjsGrid,
        EColumn,
        EColumns,
        EjsTreegrid,
        TColumn,
        TColumns,
        EjsSwitch
    },
    provide: {
        grid: [Page],
        treegrid: [TreePage]
    },
    data() {
        const flattenTasks = (tasks) =>
            tasks.flatMap((task) => [task, ...(task.subtasks ? flattenTasks(task.subtasks) : [])]);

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
    }
};
</script>
