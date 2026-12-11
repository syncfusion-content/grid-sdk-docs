<template>
	<div class="col-lg-12 control-section">
		<div class="content-wrapper">
			<div class="button-container" style="margin-bottom: 10px;">
				<button class="e-btn" @click="applyQuery">Apply query</button>
				<button class="e-btn" @click="getQuery">Get query</button>
				<button class="e-btn" @click="openDialog">Open Advanced Filter</button>
			</div>
			<div style="margin-bottom: 10px; font-weight: 500;">Active query: {{ queryResult }}</div>
			<ejs-grid ref="grid" id="Grid" :dataSource="data" height="350" :allowFiltering="true"
				:allowAdvancedFiltering="true" :allowQueryFilter="true">
				<e-columns>
					<e-column field="OrderID" headerText="Order ID" textAlign="Right" width="120" :isPrimaryKey="true"></e-column>
					<e-column field="CustomerID" headerText="Customer ID" width="140"></e-column>
					<e-column field="ShipCountry" headerText="Ship Country" width="150"></e-column>
					<e-column field="ShipCity" headerText="Ship City" width="150"></e-column>
					<e-column field="Freight" headerText="Freight" format="C2" textAlign="Right" width="120"></e-column>
					<e-column field="OrderDate" headerText="Order Date" format="yMd" textAlign="Right" width="140"></e-column>
				</e-columns>
			</ejs-grid>
		</div>
	</div>
</template>

<script>
import { GridComponent, ColumnDirective, ColumnsDirective, Toolbar, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-vue-grids';
import { data } from './datasource.js';

export default {
	components: {
		'ejs-grid': GridComponent,
		'e-column': ColumnDirective,
		'e-columns': ColumnsDirective
	},
	data: () => ({
		data: data,
		queryResult: ''
	}),
	methods: {
		applyQuery() {
			this.$refs.grid.ej2Instances.applyQueryFilter('[Freight] > 50 AND [ShipCountry] = "USA"');
		},
		getQuery() {
			this.queryResult = this.$refs.grid.ej2Instances.getQueryFilter() || 'No query applied';
		},
		openDialog() {
			this.$refs.grid.ej2Instances.openAdvancedFilterDialog();
		}
	},
	provide: {
		grid: [Toolbar, AdvancedFilter, QueryFilter]
	}
};
</script>
<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
