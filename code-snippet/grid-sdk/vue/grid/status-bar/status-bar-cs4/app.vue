<template>
  <div id="app">
    <ejs-grid :dataSource="data" :allowFiltering="true" :filterSettings="filterSettings"
      :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings"
      :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="320px">
      <e-columns>
        <e-column type="checkbox" width="50"></e-column>
        <e-column field="StockId" headerText="Stock ID" width="100" :isPrimaryKey="true"></e-column>
        <e-column field="Symbol" headerText="Symbol" width="100"></e-column>
        <e-column field="CompanyName" headerText="Company" width="180" clipMode="EllipsisWithTooltip"></e-column>
        <e-column field="Country" headerText="Country" width="120"></e-column>
        <e-column field="Price" headerText="Price" width="90" format="C2" textAlign="Right"></e-column>
        <e-column field="Volume" headerText="Volume" width="100" format="N0" textAlign="Right"></e-column>
      </e-columns>
    </ejs-grid>
  <section id="console-panel" aria-label="Console">
    <header class="console-header">
      <span>Console</span>
      <button id="clear-console" type="button" @click="clearConsole">Clear</button>
    </header>
    <div id="console-output" aria-live="polite">
      <p class="console-placeholder">Click the status bar button to view the selected row count.</p>
    </div>
  </section>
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
    const appendConsoleMessage = (message) => {
      const consoleOutput = document.getElementById("console-output");
      const placeholder = consoleOutput.querySelector(".console-placeholder");
      if (placeholder) consoleOutput.removeChild(placeholder);
      const entry = document.createElement("p");
      entry.className = "console-entry";
      entry.textContent = message;
      consoleOutput.appendChild(entry);
    };
    return {
      data: products,
      filterSettings: { type: "Excel" },
      selectionSettings: { mode: "Row", type: "Multiple" },
      statusBarSettings: {
        items: [
          {
            key: "custom",
            type: "Custom",
            position: "Right",
            statusPanelParams: {
              template: (context) => {
                const panel = document.createElement("div");
                panel.textContent = "Total Data Count: " + context.totalCount;
                panel.style.color = "#2563eb";
                return panel;
              }
            }
          },
          {
            key: "selectionCount",
            type: "Custom",
            position: "Right",
            statusPanelParams: {
              template: (context) => {
                const panel = document.createElement("div");
                panel.className = "selection-status-panel";
                const label = document.createElement("span");
                label.className = "selection-label";
                label.textContent = "Selected Records:";
                const button = document.createElement("button");
                button.type = "button";
                button.className = "log-selected-button";
                button.textContent = "Log selected rows";
                button.addEventListener("click", () => appendConsoleMessage("Selected row count: " + context.selectedCount));
                panel.appendChild(label);
                panel.appendChild(button);
                return panel;
              }
            }
          }
        ]
      }
    };
  },
  provide: {
    grid: [Filter, Selection, Sort, StatusBar]
  },
  methods: {
    clearConsole() {
      const consoleOutput = document.getElementById("console-output");
      consoleOutput.textContent = "";
      const placeholder = document.createElement("p");
      placeholder.className = "console-placeholder";
      placeholder.textContent = "Click the status bar button to view the selected row count.";
      consoleOutput.appendChild(placeholder);
    }
  }
};
</script>
