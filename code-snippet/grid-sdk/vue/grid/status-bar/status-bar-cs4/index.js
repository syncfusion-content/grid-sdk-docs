import Vue from "vue";
import { GridPlugin, Filter, Selection, Sort, StatusBar } from "@syncfusion/ej2-vue-grids";
import { data } from "./datasource.js";

Vue.use(GridPlugin);

new Vue({
  el: "#app",
  template: `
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
        <button id="clear-console" type="button">Clear</button>
      </header>
      <div id="console-output" aria-live="polite">
        <p class="console-placeholder">Click the status bar button to view the selected row count.</p>
      </div>
    </section>
  </div>
  `,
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
      data,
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
  mounted() {
    document.getElementById("clear-console").addEventListener("click", () => {
      const consoleOutput = document.getElementById("console-output");
      consoleOutput.textContent = "";
      const placeholder = document.createElement("p");
      placeholder.className = "console-placeholder";
      placeholder.textContent = "Click the status bar button to view the selected row count.";
      consoleOutput.appendChild(placeholder);
    });
  }
});
