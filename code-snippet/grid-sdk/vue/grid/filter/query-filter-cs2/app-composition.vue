<template>
	<div class="col-lg-12 control-section">
		<div class="content-wrapper">
			<ejs-grid ref="grid" id="Grid" :dataSource="ticketData" height="350" :allowFiltering="true"
				:filterSettings="{ type: 'Excel' }" :allowAdvancedFiltering="true" :allowQueryFilter="true" :advancedFilterSettings="advancedFilterSettings">
				<e-columns>
					<e-column field="TicketID" headerText="Ticket ID" textAlign="Right" width="120" :isPrimaryKey="true"></e-column>
					<e-column field="Title" width="260"></e-column>
					<e-column field="Assignee" width="150"></e-column>
					<e-column field="Priority" width="130"></e-column>
					<e-column field="Status" width="130"></e-column>
					<e-column field="EstimatedHours" headerText="Estimated Hours" textAlign="Right" width="150"></e-column>
					<e-column field="DueDate" headerText="Due Date" format="yMd" textAlign="Right" width="140"></e-column>
				</e-columns>
			</ejs-grid>
		</div>
	</div>
</template>

<script setup>
import { provide, ref } from 'vue';
import { GridComponent as EjsGrid, ColumnDirective as EColumn, ColumnsDirective as EColumns, Toolbar, Filter, AdvancedFilter, QueryFilter } from '@syncfusion/ej2-vue-grids';
import { ticketData } from './datasource.js';

const grid = ref(null);
const initialRule = {
	condition: 'and',
	rules: [
		{ field: 'Priority', label: 'Priority', type: 'string', operator: 'equal', value: 'High' },
		{ field: 'Status', label: 'Status', type: 'string', operator: 'notequal', value: 'Done' }
	]
};
const advancedFilterSettings = { queryBuilderSettings: { rule: initialRule } };
provide('grid', [Toolbar, Filter, AdvancedFilter, QueryFilter]);
</script>
<style>
 @import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>
