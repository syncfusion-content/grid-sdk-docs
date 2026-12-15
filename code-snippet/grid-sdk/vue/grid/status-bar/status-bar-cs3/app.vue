<template>
  <div id="app">
    <ejs-grid ref="grid" :dataSource="data" :allowFiltering="true" :filterSettings="filterSettings"
      :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings"
      clipMode="EllipsisWithTooltip" :enableStatusBar="true" :statusBarSettings="statusBarSettings"
      @data-bound="onDataBound" height="320px">
      <e-columns>
        <e-column type="checkbox" width="50"></e-column>
        <e-column field="BookingID" headerText="Booking ID" width="120" textAlign="Left" :isPrimaryKey="true"></e-column>
        <e-column field="CustomerName" headerText="Customer Name" width="160"></e-column>
        <e-column field="PropertyArea" headerText="Property Area" width="140" clipMode="EllipsisWithTooltip"></e-column>
        <e-column field="BookingDate" headerText="Booking Date" width="140" format="yMd" textAlign="Right"></e-column>
        <e-column field="Location" headerText="Location" width="110"></e-column>
        <e-column field="PaymentAmount" headerText="Payment Amount" width="140" format="C2" textAlign="Right"></e-column>
        <e-column field="PaymentStatus" headerText="Payment Status" width="140"></e-column>
      </e-columns>
    </ejs-grid>
  </div>
</template>
<script>
import {
  GridComponent,
  ColumnsDirective,
  ColumnDirective,
  Filter,
  Selection,
  Sort,
  StatusBar
} from "@syncfusion/ej2-vue-grids";
import { data as bookingData } from "./datasource.js";

export default {
  name: "App",
  components: {
    "ejs-grid": GridComponent,
    "e-columns": ColumnsDirective,
    "e-column": ColumnDirective
  },
  data() {
    const statusBarValueFormatter = (params) => params.value.toLocaleString() + ' K';
    const selectionValueFormatter = (params) => `{${params.value.toLocaleString()}}`;
    return {
      data: bookingData,
      isInitial: true,
      filterSettings: { type: "Excel" },
      selectionSettings: { mode: "Row", type: "Multiple" },
      statusBarSettings: {
        items: [
          {
            key: "totalRows",
            type: "TotalRowCount",
            position: "Right",
            statusPanelParams: { valueFormatter: statusBarValueFormatter }
          },
          {
            key: "selectedCount",
            type: "SelectedRowCount",
            position: "Center",
            statusPanelParams: { valueFormatter: selectionValueFormatter }
          }
        ]
      }
    };
  },
  methods: {
    onDataBound() {
      if (this.isInitial) {
        this.$refs.grid.ej2Instances.selectRows([0, 2, 5]);
        this.isInitial = false;
      }
    }
  },
  provide: {
    grid: [Filter, Selection, Sort, StatusBar]
  }
};
</script>
