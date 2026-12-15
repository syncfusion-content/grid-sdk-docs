<template>
  <div id="app">
    <ejs-grid ref="grid" :dataSource="data" :allowFiltering="true" :filterSettings="filterSettings"
      :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings"
      :dataBound="dataBound"
      :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="320px">
      <e-columns>
        <e-column type="checkbox" width="50"></e-column>
        <e-column field="BookingID" headerText="Booking ID" width="120" textAlign="Left" :isPrimaryKey="true"></e-column>
        <e-column field="GuestName" headerText="Name" width="130"></e-column>
        <e-column field="CheckInDate" headerText="Check In" width="130" format="yMd" textAlign="Right"></e-column>
        <e-column field="CheckOutDate" headerText="Check Out" width="140" format="yMd" textAlign="Right"></e-column>
        <e-column field="RoomType" headerText="Room Type" width="130"></e-column>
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
import { data as products } from "./datasource.js";

export default {
  name: "App",
  components: {
    "ejs-grid": GridComponent,
    "e-columns": ColumnsDirective,
    "e-column": ColumnDirective
  },
  data() {
    return {
      data: products,
      isInitial: true,
      filterSettings: {
        type: "Excel",
        columns: [{ field: "RoomType", operator: "equal", value: "Suite" }]
      },
      selectionSettings: { mode: "Row", type: "Multiple" },
      statusBarSettings: {
        items: [
          { key: "totalRows", type: "TotalRowCount", position: "Left" },
          { key: "filteredRows", type: "FilteredRowCount", position: "Center" },
          { key: "selectedCount", type: "SelectedRowCount", position: "Right" }
        ]
      }
    };
  },
  provide: {
    grid: [Filter, Selection, Sort, StatusBar]
  },
  methods: {
    dataBound() {
      if (this.isInitial && this.$refs.grid) {
        this.$refs.grid.ej2Instances.selectRows([0, 2, 5]);
        this.isInitial = false;
      }
    }
  }
};
</script>
