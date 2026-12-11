import Vue from "vue";
import { GridPlugin, Toolbar, AdvancedFilter, QueryFilter } from "@syncfusion/ej2-vue-grids";
import { ticketData } from './datasource.js';

Vue.use(GridPlugin);

new Vue({
  el: '#app',
  template: `
    <div id="app">
      <ejs-grid ref="grid" id="Grid" :dataSource="data" height="350" :allowFiltering="true"
        :allowAdvancedFiltering="true" :allowQueryFilter="true">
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
  `,
  data() {
    return {
      data: ticketData
    };
  },
  provide: {
    grid: [Toolbar, AdvancedFilter, QueryFilter]
  }
});
