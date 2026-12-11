<template>
	<div class="col-lg-12 control-section">
		<div class="content-wrapper">
			<ejs-grid ref="grid" id="Grid" :dataSource="data" height="350" :allowFiltering="true"
				:allowAdvancedFiltering="true" :allowQueryFilter="true" :advancedFilterSettings="advancedFilterSettings">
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

const initialRule = {
	condition: 'and',
	rules: [
		{ field: 'Freight', label: 'Freight', type: 'number', operator: 'greaterthan', value: 50 },
		{ field: 'ShipCountry', label: 'Ship Country', type: 'string', operator: 'equal', value: 'USA' }
	]
};

export default {
	components: {
		'ejs-grid': GridComponent,
		'e-column': ColumnDirective,
		'e-columns': ColumnsDirective
	},
	data: () => ({
		data: data,
		advancedFilterSettings: {
			queryBuilderSettings: {
				rule: initialRule
			}
		}
	}),
	provide: {
		grid: [Toolbar, AdvancedFilter, QueryFilter]
	}
};
</script>
<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
