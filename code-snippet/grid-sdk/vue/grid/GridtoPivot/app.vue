<template>
    <div>
        <h2>Data Grid / Pivot Table Sample</h2>
        <div>
            <label>Show Pivot Table</label>
            <ejs-switch :change="changeView"></ejs-switch>
        </div>
        <div v-show="!showPivot">
            <h3>Data Grid</h3>
            <ejs-grid
                ref="grid"
                :dataSource="virtualOrderData"
                :allowPaging="true"
                :allowSorting="true"
                :allowFiltering="true"
                :allowGrouping="true"
                :pageSettings="pageSettings"
                :filterSettings="filterSettings"
                :groupSettings="groupSettings"
                height="350"
            >
                <e-columns>
                    <e-column
                        field="OrderID"
                        headerText="Order ID"
                        width="120"
                        :isPrimaryKey="true"
                    ></e-column>
                    <e-column
                        field="CustomerName"
                        headerText="Customer Name"
                        width="160"
                    ></e-column>
                    <e-column
                        field="OrderDate"
                        headerText="Order Date"
                        width="130"
                        format="yMd"
                        type="date"
                    ></e-column>
                    <e-column
                        field="ProductName"
                        headerText="Product"
                        width="170"
                    ></e-column>
                    <e-column
                        field="Category"
                        headerText="Category"
                        width="140"
                    ></e-column>
                    <e-column
                        field="Quantity"
                        headerText="Quantity"
                        width="100"
                        textAlign="Right"
                    ></e-column>
                    <e-column
                        field="TotalAmount"
                        headerText="Total Amount"
                        width="130"
                        format="C2"
                        textAlign="Right"
                    ></e-column>
                    <e-column
                        field="OrderStatus"
                        headerText="Status"
                        width="120"
                    ></e-column>
                </e-columns>
            </ejs-grid>
        </div>
        <div v-show="showPivot">
            <h3>Pivot Table</h3>
            <ejs-pivotview
                ref="pivot"
                :dataSourceSettings="pivotData"
                :showGroupingBar="true"
                :showFieldList="true"
                width="100%"
                height="500"
            ></ejs-pivotview>
        </div>
    </div>
</template>
<script>
import {
    ColumnDirective as EColumn,
    ColumnsDirective as EColumns,
    Filter,
    GridComponent as EjsGrid,
    Group,
    Page,
    Sort
} from '@syncfusion/ej2-vue-grids';
import { FieldList, GroupingBar, PivotViewComponent as EjsPivotview } from '@syncfusion/ej2-vue-pivotview';
import { SwitchComponent as EjsSwitch } from '@syncfusion/ej2-vue-buttons';
import { createVirtualOrderData, virtualOrderData } from './datasource';

export default {
    components: { EjsGrid, EColumn, EColumns, EjsPivotview, EjsSwitch },
    provide: {
        grid: [Page, Sort, Filter, Group],
        pivotview: [GroupingBar, FieldList]
    },
    data() {
        return {
            showPivot: false,
            virtualOrderData,
            pivotData: {
                dataSource: virtualOrderData,
                expandAll: false,
                rows: [{ name: 'Category' }, { name: 'ShipCountry' }],
                columns: [{ name: 'OrderStatus' }, { name: 'PaymentStatus' }, { name: 'Priority' }],
                values: [
                    { name: 'Quantity', caption: 'Units Sold' },
                    { name: 'TotalAmount', caption: 'Sales Amount' }
                ],
                filters: [{ name: 'PaymentMethod' }],
                formatSettings: [{ name: 'TotalAmount', format: 'C2' }]
            },
            pageSettings: { pageSize: 10 },
            filterSettings: { type: 'Menu' },
            groupSettings: { columns: ['Category'] }
        };
    },
    created() {
        createVirtualOrderData();
    },
    methods: {
        changeView(args) {
            this.showPivot = args.checked;
            if (args.checked) {
                this.$refs.pivot.ej2Instances.refresh();
            } else {
                this.$refs.grid.ej2Instances.refresh();
            }
        }
    }
};
</script>
