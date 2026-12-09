---
layout: post
title: Tool Panel in Blazor DataGrid | Syncfusion®
description: Learn how to configure the Tool Panel in the Blazor DataGrid to manage columns, filters, selected-row editing, and custom content.
platform: grid-sdk
control: DataGrid
documentation: ug
---

# Tool Panel in Blazor Data Grid

The Tool Panel is a sidebar that can be docked to the left or right side of the [Blazor Data Grid](https://www.syncfusion.com/blazor-components/blazor-datagrid). It provides built-in panels for managing column visibility, filtering data, and editing selected rows, along with support for custom application-defined content.

Each configured panel is displayed as a button in the sidebar. Select a button to open or switch to a panel. Selecting the active button closes the panel.

Key features of the Tool Panel:

* **Built-in panels**: The `Columns` panel shows or hides Data Grid columns, the `Filters` panel filters eligible columns, and the `Edit` panel enables editing of selected rows.
* **Custom panels**: Render application-specific content using `GridToolPanelTemplate`.
* **Flexible layout**: Configure the sidebar position, width, and display behavior (push or overlay).
* **Runtime control**: Open, close, refresh, or toggle the sidebar programmatically using Data Grid methods.

## Enable the tool panel

Set [EnableToolPanel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html) to `true` and configure the sidebar through `GridToolPanelSettings`. Panels can be defined by using nested `GridToolPanels` and `GridToolPanel` components or by populating the `ToolPanels` collection.

If no panels are configured, the built-in **Columns** panel is used by default.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" EnableToolPanel="true">
    <GridToolPanelSettings Position="ToolPanelPosition.Right" Type="ToolPanelDisplayType.Push"
                           Width="280px"
                           DefaultToolPanel="columns">
        <GridToolPanels>
            <GridToolPanel Id="columns" Type="ToolPanelType.Columns" />
            <GridToolPanel Id="filters" Type="ToolPanelType.Filters" />
        </GridToolPanels>
    </GridToolPanelSettings>

    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" IsPrimaryKey="true" HeaderText="Order ID" />
        <GridColumn Field="@nameof(Order.CustomerID)" HeaderText="Customer ID" />
        <GridColumn Field="@nameof(Order.ShipCity)" HeaderText="Ship City" />
    </GridColumns>
</SfGrid>
@code {
    public List<Order> Orders { get; set; }

    protected override void OnInitialized()
    {
        Orders = Order.GetAllRecords();
    }
}
{% endhighlight %}

{% highlight c# tabtitle="Order.cs" %}
public class Order
{
    public int OrderID { get; set; }
    public string CustomerID { get; set; }
    public string ShipCity { get; set; }

    public static List<Order> GetAllRecords()
    {
        return new List<Order>
        {
            new() { OrderID = 10248, CustomerID = "VINET", ShipCity = "Reims" },
            new() { OrderID = 10249, CustomerID = "TOMSP", ShipCity = "Münster" },
            new() { OrderID = 10250, CustomerID = "HANAR", ShipCity = "Rio de Janeiro" },
            new() { OrderID = 10251, CustomerID = "VICTE", ShipCity = "Lyon" },
            new() { OrderID = 10252, CustomerID = "SUPRD", ShipCity = "Charleroi" },
            new() { OrderID = 10253, CustomerID = "HANAR", ShipCity = "Rio de Janeiro" },
            new() { OrderID = 10254, CustomerID = "CHOPS", ShipCity = "Bern" },
            new() { OrderID = 10255, CustomerID = "RICSU", ShipCity = "Genève" },
            new() { OrderID = 10256, CustomerID = "WELLI", ShipCity = "Resende" },
            new() { OrderID = 10257, CustomerID = "HILAA", ShipCity = "San Cristóbal" }
        };
    }
}
{% endhighlight %}
{% endtabs %}

| Setting | Description |
|---------|-------------|
| `ToolPanels` | Defines the panels displayed in the sidebar and their order. If this collection contains items, it takes precedence over nested `GridToolPanels` markup. |
| `Position` | Specifies the sidebar position: `Left` or `Right`. The position is automatically mirrored in right-to-left layouts. Default: `Right`. |
| `Type` | Determines how the sidebar is displayed. `Push` reduces the Data Grid content area, while `Over` overlays the Data Grid. Default: `Push`. |
| `Width` | Specifies the sidebar width in pixels. Unsupported units fall back to the default value. Default: `280px`. |
| `DefaultToolPanel` | Specifies the panel ID to open during initial rendering. If not set, all panels remain closed. |
| `HiddenByDefault` | Hides the entire sidebar initially. Use `ToggleToolPanelAsync` to show or hide it at runtime. Default: `false`. |

Each `GridToolPanel` supports the following settings:

| Setting | Description |
|---------|-------------|
| `Id` | Unique panel identifier used by `DefaultToolPanel` and `OpenToolPanelAsync`. Built-in panels use `columns`, `filters`, and `edit` by default. Custom panels should define an ID. |
| `Type` | Specifies the panel type: `Columns`, `Filters`, `Edit`, or `Custom`. Default: `Custom`. |
| `HeaderText` | Text displayed on the sidebar button. When omitted, built-in panels use localized default labels. |
| `IconCss` | CSS class applied to the panel icon. Built-in panels use their default icons when not specified. |
| `Tooltip` | Tooltip displayed for the sidebar button. Defaults to the panel header text. |
| `Visible` | Indicates whether the panel button is visible. Default: `true`. |
| `Columns` | Defines the fields available in the built-in `Filters` or `Edit` panels. `null` includes all eligible fields, while an empty collection includes none. |
| `GridToolPanelTemplate` | Razor content rendered in a custom panel. |

## Columns and Filters panel

The built-in Columns panel allows users to show or hide Data Grid columns. The Filters panel provides filtering controls for eligible columns.
To use the Filters panel, enable filtering by setting `AllowFiltering="true"` and configure filtering through `GridFilterSettings`. Columns with `AllowFiltering="false"` are excluded from the Filters panel.

Add the built-in panels to `GridToolPanels` to enable these features.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" EnableToolPanel="true" AllowFiltering="true">
    <GridToolPanelSettings DefaultToolPanel="filters">
        <GridToolPanels>
            <GridToolPanel Id="columns" Type="ToolPanelType.Columns" />
            <GridToolPanel Id="filters" Type="ToolPanelType.Filters" />
        </GridToolPanels>
    </GridToolPanelSettings>
    <GridFilterSettings Type="FilterType.CheckBox" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" />
        <GridColumn Field="@nameof(Order.CustomerID)" AllowFiltering="false" />
        <GridColumn Field="@nameof(Order.ShipCity)" />
    </GridColumns>
</SfGrid>
@code {
    public List<Order> Orders { get; set; }

    protected override void OnInitialized()
    {
        Orders = Order.GetAllRecords();
    }
}
{% endhighlight %}
{% highlight c# tabtitle="Order.cs" %}
public class Order
{
    public int OrderID { get; set; }
    public string CustomerID { get; set; }
    public string ShipCity { get; set; }

    public static List<Order> GetAllRecords()
    {
        return new List<Order>
        {
            new() { OrderID = 10248, CustomerID = "VINET", ShipCity = "Reims" },
            new() { OrderID = 10249, CustomerID = "TOMSP", ShipCity = "Münster" },
            new() { OrderID = 10250, CustomerID = "HANAR", ShipCity = "Rio de Janeiro" },
            new() { OrderID = 10251, CustomerID = "VICTE", ShipCity = "Lyon" },
            new() { OrderID = 10252, CustomerID = "SUPRD", ShipCity = "Charleroi" },
            new() { OrderID = 10253, CustomerID = "HANAR", ShipCity = "Rio de Janeiro" },
            new() { OrderID = 10254, CustomerID = "CHOPS", ShipCity = "Bern" },
            new() { OrderID = 10255, CustomerID = "RICSU", ShipCity = "Genève" },
            new() { OrderID = 10256, CustomerID = "WELLI", ShipCity = "Resende" },
            new() { OrderID = 10257, CustomerID = "HILAA", ShipCity = "San Cristóbal" }
        };
    }
}
{% endhighlight %}
{% endtabs %}

## Edit panel

The built-in Edit panel displays editable fields for the currently selected row or rows. Enable row selection and editing in the Data Grid before using this panel. When editing multiple selected rows, define a primary-key column to identify each record uniquely.

The Edit panel automatically respects the Data Grid edit settings, column edit configurations, edit templates, and validation rules. If no row is selected, there are no values available for editing.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" EnableToolPanel="true" AllowSelection="true">
    <GridToolPanelSettings DefaultToolPanel="edit">
        <GridToolPanels>
            <GridToolPanel Id="edit" Type="ToolPanelType.Edit" />
        </GridToolPanels>
    </GridToolPanelSettings>
    <GridSelectionSettings Type="SelectionType.Single" Mode="SelectionMode.Row" />
    <GridEditSettings AllowEditing="true" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" IsPrimaryKey="true" />
        <GridColumn Field="@nameof(Order.CustomerID)" />
        <GridColumn Field="@nameof(Order.ShipCity)" />
    </GridColumns>
</SfGrid>
@code {
    public List<Order> Orders { get; set; }

    protected override void OnInitialized()
    {
        Orders = Order.GetAllRecords();
    }
}

{% endhighlight %}
{% highlight c# tabtitle="Order.cs" %}
public class Order
{
    public int OrderID { get; set; }
    public string CustomerID { get; set; }
    public string ShipCity { get; set; }

    public static List<Order> GetAllRecords()
    {
        return new List<Order>
        {
            new() { OrderID = 10248, CustomerID = "VINET", ShipCity = "Reims" },
            new() { OrderID = 10249, CustomerID = "TOMSP", ShipCity = "Münster" },
            new() { OrderID = 10250, CustomerID = "HANAR", ShipCity = "Rio de Janeiro" },
            new() { OrderID = 10251, CustomerID = "VICTE", ShipCity = "Lyon" },
            new() { OrderID = 10252, CustomerID = "SUPRD", ShipCity = "Charleroi" },
            new() { OrderID = 10253, CustomerID = "HANAR", ShipCity = "Rio de Janeiro" },
            new() { OrderID = 10254, CustomerID = "CHOPS", ShipCity = "Bern" },
            new() { OrderID = 10255, CustomerID = "RICSU", ShipCity = "Genève" },
            new() { OrderID = 10256, CustomerID = "WELLI", ShipCity = "Resende" },
            new() { OrderID = 10257, CustomerID = "HILAA", ShipCity = "San Cristóbal" }
        };
    }
}
{% endhighlight %}
{% endtabs %}

The Edit panel follows the Data Grid edit settings, column edit configurations, templates, and validation rules. If no row is selected, no selected-row values are available for editing.

## Custom panel

Create a custom panel by using `GridToolPanel` with `Type="ToolPanelType.Custom"` (the default value) and supply content through `GridToolPanelTemplate`.
Assign a unique `Id` if the panel needs to be opened programmatically. Custom panels support any application-defined content, such as summaries, analytics, settings, or custom actions.

```razor
<SfGrid TValue="OrderData" DataSource="@Orders" EnableToolPanel="true" AllowPaging="true" Height="400px">
    <GridToolPanelSettings DefaultToolPanel="summary">
        <GridToolPanels>
            <GridToolPanel Id="columns" Type="ToolPanelType.Columns" HeaderText="Columns" />
            <GridToolPanel Id="summary" Type="ToolPanelType.Custom" HeaderText="Order Summary" IconCss="e-icons e-info" Tooltip="View order summary">
                <GridToolPanelTemplate>
                    <div>
                        <h4>Order Summary</h4>
                        <p><b>Total Orders:</b> @Orders.Count</p>
                        <p><b>Total Freight:</b> @TotalFreight.ToString("C2")</p>
                        <p><b>Average Freight:</b> @AverageFreight.ToString("C2")</p>
                    </div>
                </GridToolPanelTemplate>
            </GridToolPanel>
        </GridToolPanels>
    </GridToolPanelSettings>
    <GridColumns>
        <GridColumn Field="@nameof(OrderData.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120" />
        <GridColumn Field="@nameof(OrderData.CustomerID)" HeaderText="Customer ID" Width="150" />
        <GridColumn Field="@nameof(OrderData.Freight)" HeaderText="Freight" Format="C2" Width="130" />
        <GridColumn Field="@nameof(OrderData.ShipCity)" HeaderText="Ship City" Width="150" />
    </GridColumns>
</SfGrid>
@code {
    private decimal TotalFreight => Orders.Sum(order => order.Freight);
    private decimal AverageFreight => Orders.Count == 0 ? 0 : TotalFreight / Orders.Count;

    private List<OrderData> Orders { get; } = new()
    {
        new() { OrderID = 10248, CustomerID = "VINET", Freight = 32.38m, ShipCity = "Reims" },
        new() { OrderID = 10249, CustomerID = "TOMSP", Freight = 11.61m, ShipCity = "Münster" },
        new() { OrderID = 10250, CustomerID = "HANAR", Freight = 65.83m, ShipCity = "Rio de Janeiro" },
        new() { OrderID = 10251, CustomerID = "VICTE", Freight = 41.34m, ShipCity = "Lyon" },
        new() { OrderID = 10252, CustomerID = "SUPRD", Freight = 51.30m, ShipCity = "Charleroi" }
    };

    public sealed class OrderData
    {
        public int OrderID { get; set; }
        public string CustomerID { get; set; } = string.Empty;
        public decimal Freight { get; set; }
        public string ShipCity { get; set; } = string.Empty;
    }
}
```

## Control the tool panel at runtime

Use the Grid reference to manage the Tool Panel programmatically.
You can:

* Open a specific panel using `OpenToolPanelAsync`.
* Close the active panel using `CloseToolPanelAsync`.
* Show or hide the sidebar using `ToggleToolPanelAsync`.
* Change the sidebar position using `SetToolPanelPositionAsync`.
* Retrieve the currently opened panel ID using `GetActiveToolPanelId`.
* Refresh an open panel using `RefreshToolPanelAsync`.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@using Syncfusion.Blazor.Grids
<button @onclick="OpenColumnsPanelAsync">Open Columns panel</button>
<SfGrid @ref="Grid" TValue="OrderData" DataSource="@Orders" EnableToolPanel="true" AllowPaging="true">
    <GridToolPanelSettings>
        <GridToolPanels>
            <GridToolPanel Id="columns" Type="ToolPanelType.Columns" HeaderText="Columns" />
            <GridToolPanel Id="filters" Type="ToolPanelType.Filters" HeaderText="Filters" />
        </GridToolPanels>
    </GridToolPanelSettings>
    <GridColumns>
        <GridColumn Field="@nameof(OrderData.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120" />
        <GridColumn Field="@nameof(OrderData.CustomerID)" HeaderText="Customer ID" Width="150" />
        <GridColumn Field="@nameof(OrderData.EmployeeID)" HeaderText="Employee ID" Width="130" />
        <GridColumn Field="@nameof(OrderData.ShipCity)" HeaderText="Ship City" Width="150" />
        <GridColumn Field="@nameof(OrderData.ShipCountry)" HeaderText="Ship Country" Width="150" />
    </GridColumns>
</SfGrid>

@code {
    private SfGrid<OrderData>? Grid { get; set; }
    private List<OrderData> Orders { get; } = CreateOrders();

    private async Task OpenColumnsPanelAsync()
    {
        if (Grid is not null)
        {
            await Grid.OpenToolPanelAsync("columns");
        }
    }
}
{% endhighlight %}
{% highlight c# tabtitle="OrderData.cs" %}
private static List<OrderData> CreateOrders()
{
    var orders = new List<OrderData>();
    for (int i = 1; i <= 10; i++)
    {
        orders.Add(new OrderData
        {
            OrderID = 10247 + i,
            CustomerID = $"Customer {i}",
            EmployeeID = (i % 5) + 1,
            ShipCity = $"City {i}",
            ShipCountry = i % 2 == 0 ? "USA" : "UK"
        });
    }

    return orders;
}

public sealed class OrderData
{
    public int OrderID { get; set; }
    public string CustomerID { get; set; } = string.Empty;
    public int EmployeeID { get; set; }
    public string ShipCity { get; set; } = string.Empty;
    public string ShipCountry { get; set; } = string.Empty;
}
{% endhighlight %}
{% endtabs %}

## Tool Panel events

The Tool Panel provides the following events:

* `ToolPanelOpening` and `ToolPanelClosing` are triggered before the corresponding action occurs. The operation can be canceled by setting `args.Cancel = true`.
* `ToolPanelOpened` and `ToolPanelClosed` are triggered after the panel state changes.
* `ToolPanelCreated` is triggered the first time a panel's content is rendered.
