<template>
	<div class="col-lg-12 control-section">
		<div class="content-wrapper">
			<ejs-grid ref="grid" id="Grid" :dataSource="data" height="350" :allowFiltering="true" :allowPaging="true"
				:pageSettings="pageSettings" :filterSettings="filterSettings">
				<e-columns>
					<e-column field="EmployeeID" headerText="Employee ID" textAlign="Right" width="130" :isPrimaryKey="true"></e-column>
					<e-column field="Name" headerText="Name" width="170"></e-column>
					<e-column field="Role" headerText="Role" width="190"></e-column>
					<e-column field="Skills" headerText="Skills" width="260"></e-column>
					<e-column field="Departments" headerText="Departments" width="220"></e-column>
				</e-columns>
			</ejs-grid>
		</div>
	</div>
</template>

<script>
import { GridComponent, ColumnDirective, ColumnsDirective, Filter, Page } from '@syncfusion/ej2-vue-grids';
import { employeeData } from './datasource.js';

export default {
	components: {
		'ejs-grid': GridComponent,
		'e-column': ColumnDirective,
		'e-columns': ColumnsDirective
	},
	data: () => ({
		data: employeeData,
		pageSettings: { pageSize: 8 },
		filterSettings: { type: 'Excel' }
	}),
	provide: {
		grid: [Filter, Page]
	}
};
</script>
<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
