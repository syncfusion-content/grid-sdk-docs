---
layout: post
title: WebMCP Integration in Blazor Pivot Table | Syncfusion
description: Learn how to integrate WebMCP with the Blazor Pivot Table to enable AI interaction, configure tools, and call Pivot Table APIs from the browser.
platform: grid-sdk
control: Pivot Table
documentation: ug
---

# WebMCP Integration in Blazor Pivot Table

## Integration

WebMCP can be integrated into a [Blazor Pivot Table](https://www.syncfusion.com/blazor-components/blazor-pivot-table) application with minimal configuration, enabling AI-driven interactions through the tools and functionality exposed by the Pivot Table.

### Prerequisites

Ensure the following before integrating WebMCP:

- The Syncfusion Pivot Table component is installed and configured as described in [Getting Started](https://help.syncfusion.com/grid-sdk/blazor/pivot-table/getting-started-webapp).
- A Chromium-based browser with either the WebMCP origin trial or the `chrome://flags/#enable-webmcp` flag enabled. Because the API is experimental, verify browser-version support.

## Getting Started

### Step 1: Configure the browser

Before using WebMCP in a local environment, enable the feature flag and install the browser extension:

1. **Enable the WebMCP flag**
   - Enable the WebMCP feature for testing in `chrome://flags/`.
   - Click **Relaunch** to restart Chrome.

2. **Install the WebMCP extension**
   - Search for **WebMCP - Model Context Tool Inspector** in the [Chrome Web Store](https://chromewebstore.google.com/detail/webmcp-model-context-tool/gbpdfapgefenggkahomfgkhfehlcenpd).
   - Click **Add to Chrome**.
   - Pin the extension icon to the toolbar.

3. **Configure a Gemini API key**
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey) to create or copy an API key.
   - Open the WebMCP extension and paste the API key.
   - The extension is now ready to use.

### Step 2: Import the required namespace

Add the following namespace to the Razor component:

{% tabs %}
{% highlight html tabtitle="Index.razor" %}

@using Syncfusion.Blazor.PivotView

{% endhighlight %}
{% endtabs %}

### Step 3: Enable WebMCP

Enable WebMCP by setting `EnableWebMcp` to `true`. Optionally, define a `Name` in `PivotViewWebMcpSettings` to keep tool names unique on the page.

{% tabs %}
{% highlight html tabtitle="Index.razor" %}

@using Syncfusion.Blazor.PivotView

<SfPivotView TValue="Order" Height="350" EnableWebMcp="true">
    <PivotViewWebMcpSettings Name="SalesPivot"/>
    <PivotViewDataSourceSettings DataSource="@Orders">
        <PivotViewColumns>
            <PivotViewColumn Name="Year"></PivotViewColumn>
        </PivotViewColumns>
        <PivotViewRows>
            <PivotViewRow Name="Country"></PivotViewRow>
            <PivotViewRow Name="Category"></PivotViewRow>
        </PivotViewRows>
        <PivotViewValues>
            <PivotViewValue Name="Sales" Caption="Sales"></PivotViewValue>
        </PivotViewValues>
    </PivotViewDataSourceSettings>
</SfPivotView>

@code {
    private List<Order> Orders { get; set; } = new()
    {
        new() { Country = "France", Category = "Bikes", Year = "2025", Sales = 1200 },
        new() { Country = "France", Category = "Parts", Year = "2025", Sales = 450 },
        new() { Country = "Germany", Category = "Bikes", Year = "2025", Sales = 980 },
        new() { Country = "Germany", Category = "Parts", Year = "2026", Sales = 620 }
    };

    public class Order
    {
        public string Country { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public string Year { get; set; } = string.Empty;
        public double Sales { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

### Step 4: Test the setup

**Test locally:**
- Run the application locally and open it in a Chromium-based browser.
- Launch the WebMCP extension and confirm that it connects to the application successfully.
- Verify that the registered tools are displayed with the chosen prefix.
- Try a sample prompt that matches the data scenario to validate tool execution and response behavior.

**Sample prompts:**

Here are some natural-language prompts you can try with the WebMCP extension:

| Prompt | Example |
|--------|---------|
| Change the layout | Move `Category` from rows to columns in the Pivot Table. |
| Filter members | Filter the Pivot Table to show only France and Germany. |
| Sort data | Sort the `Country` field in descending order. |
| Change the view | Show the report as a column chart. |

## Tool reference

The built-in tools update the report state or start an export. The **Condition** column lists the Pivot Table settings that a tool requires; **Always** indicates that no additional setting is required.

**Data source tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `setDataSource` | Write | Always | Replace the data source with a `dataSource` array. |

---

**Field layout tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `addFieldToAxis` | Write | Always | Add `fieldName` to the `rows`, `columns`, `values`, or `filters` axis. |
| `removeFieldFromAxis` | Write | Always | Remove `fieldName` from the specified axis. |
| `moveFieldBetweenAxes` | Write | Always | Move `fieldName` from `fromAxis` to `toAxis`. |

---

**Filtering tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `applyFiltering` | Write | Always | Add or update filters. Supported filter types are `Include`, `Exclude`, `Label`, `Date`, `Number`, and `Value`. |
| `clearAllFilters` | Write | Always | Clear all filters. |

---

**Sorting tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `applySorting` | Write | Requires `EnableSorting=true` | Sort a field in `Ascending`, `Descending`, or `None` order. |
| `applyValueSorting` | Write | Requires `EnableValueSorting=true` | Sort rows or columns by the values under a header. |
| `clearSorting` | Write | Requires `EnableSorting=true` | Clear all sorts. |

---

**Drill tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `drillDownField` | Write | Always | Expand a field or its members on the `rows` or `columns` axis. |
| `drillUpField` | Write | Always | Collapse a field or its members on the `rows` or `columns` axis. |
| `expandAllHeaders` | Write | Always | Expand all headers. |
| `collapseAllHeaders` | Write | Always | Collapse all headers. |

---

**Formatting tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `applyNumberFormat` | Write | Requires `AllowNumberFormatting=true` | Add or update the number format of a value field. |
| `clearNumberFormatting` | Write | Requires `AllowNumberFormatting=true` | Clear number formats. |
| `applyConditionalFormatting` | Write | Requires `AllowConditionalFormatting=true` | Add conditional formatting rules with conditions, values, and styles. |
| `clearConditionalFormatting` | Write | Requires `AllowConditionalFormatting=true` | Clear conditional formatting rules. |

---

**Calculated field tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `manageCalculatedField` | Write | Requires `AllowCalculatedField=true` | Create, update, or delete a calculated field. Create and update also require a `formula`. |

---

**Chart and view tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `setChartType` | Write | Requires the Pivot Chart | Set the chart series type. |
| `toggleViewMode` | Write | Requires the Pivot Chart | Switch the view to `Table`, `Chart`, or `Both`. |

---

**Export tools**

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| `exportToExcel` | Read | Requires `AllowExcelExport=true` | Export the Pivot Table to an Excel file. |
| `exportToPDF` | Read | Requires `AllowPdfExport=true` | Export the Pivot Table to a PDF file. |
| `exportToCSV` | Read | Requires `AllowExcelExport=true` | Export the Pivot Table to a CSV file. |

---

### Custom tool configuration

Configure WebMCP tools with custom descriptions and enable or disable specific tools.

{% tabs %}
{% highlight html tabtitle="Index.razor" %}

@using Syncfusion.Blazor.PivotView

<SfPivotView TValue="Order" Height="350" EnableWebMcp="true">
    <PivotViewWebMcpSettings Name="CustomPivot">
        <PivotViewWebMcpTools>
            <PivotViewWebMcpTool Command="PivotViewWebMcpToolCommand.ApplyFiltering" Description="Filter Pivot Table members by field." />
            <PivotViewWebMcpTool Command="PivotViewWebMcpToolCommand.ClearAllFilters" Description="Clear all Pivot Table filters." Enabled="false" />
            <PivotViewWebMcpTool Command="PivotViewWebMcpToolCommand.Custom" Name="getOrderSummary" Description="Returns a custom order summary" InputSchema="@customSchema" />
        </PivotViewWebMcpTools>
    </PivotViewWebMcpSettings>
    <PivotViewEvents TValue="Order" OnWebMcpExecute="HandleWebMcpToolExecution"></PivotViewEvents>
    <PivotViewDataSourceSettings DataSource="@Orders">
        <PivotViewColumns>
            <PivotViewColumn Name="Year"></PivotViewColumn>
        </PivotViewColumns>
        <PivotViewRows>
            <PivotViewRow Name="Country"></PivotViewRow>
        </PivotViewRows>
        <PivotViewValues>
            <PivotViewValue Name="Sales" Caption="Sales"></PivotViewValue>
        </PivotViewValues>
    </PivotViewDataSourceSettings>
</SfPivotView>

@code {
    private readonly object customSchema = new
    {
        type = "object",
        properties = new { period = new { type = "string", description = "Time period (e.g., 'last30days')" } }
    };

    private async Task HandleWebMcpToolExecution(WebMcpToolExecuteEventArgs args)
    {
        if (args.ToolName == "getOrderSummary")
        {
            args.Result = new
            {
                TotalOrders = 100,
                AverageSales = 25.50,
                TopCountry = "France"
            };
        }

        await Task.CompletedTask;
    }

    private List<Order> Orders { get; set; } = new()
    {
        new() { Country = "France", Category = "Bikes", Year = "2025", Sales = 1200 },
        new() { Country = "France", Category = "Parts", Year = "2025", Sales = 450 },
        new() { Country = "Germany", Category = "Bikes", Year = "2025", Sales = 980 },
        new() { Country = "Germany", Category = "Parts", Year = "2026", Sales = 620 }
    };

    public class Order
    {
        public string Country { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public string Year { get; set; } = string.Empty;
        public double Sales { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

## See also

- [Getting Started](https://help.syncfusion.com/grid-sdk/blazor/pivot-table/getting-started-webapp)
