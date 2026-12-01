<template>
  <div id="app">
    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
      <label for="searchMode">Search Mode</label>
      <ejs-dropdownlist
        id="searchMode"
        :dataSource="searchModes"
        :fields="ddlFields"
        value="Default"
        @change="searchModeChange"
        width="140px">
      </ejs-dropdownlist>
    </div>

    <ejs-grid
      ref="grid"
      id="grid"
      :dataSource="data"
      :toolbar="toolbarOptions"
      :searchSettings="searchSettings"
      height="262px">
      <e-columns>
        <e-column field="OrderID" headerText="Order ID" textAlign="Right" width="100"></e-column>
        <e-column field="CustomerID" headerText="Customer ID" width="120"></e-column>
        <e-column field="EmployeeID" headerText="Employee ID" textAlign="Right" width="80"></e-column>
        <e-column field="ShipCity" headerText="Ship City" width="100"></e-column>
        <e-column field="ShipCountry" headerText="Ship Country" width="100"></e-column>
        <e-column field="ShipName" headerText="Ship Name" width="120"></e-column>
      </e-columns>
    </ejs-grid>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue';
import {
  GridComponent as EjsGrid,
  ColumnDirective as EColumn,
  ColumnsDirective as EColumns,
  Toolbar,
  Search
} from '@syncfusion/ej2-vue-grids';
import { DropDownListComponent as EjsDropdownlist } from '@syncfusion/ej2-vue-dropdowns';
import { data } from './datasource.js';

const grid = ref(null);

const toolbarOptions = ['Search'];

const searchModes = [
  { text: 'Default', value: 'Default' },
  { text: 'Immediate', value: 'Immediate' }
];

const ddlFields = {
  text: 'text',
  value: 'value'
};

const searchSettings = ref({
  mode: 'Default'
});

const searchModeChange = (args) => {
  searchSettings.value = {
    mode: args.value,
    immediateModeDelay: args.value === 'Immediate' ? 1500 : 0
  };
};

provide('grid', [Search, Toolbar]);
</script>

<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css";
</style>