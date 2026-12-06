---
layout: post
title: DOM Virtualization in Blazor DataGrid | Syncfusion®
description: Learn how DOM virtualization in the Blazor DataGrid reduces rendered row elements, configures row buffers, and supports large datasets.
platform: grid-sdk
control: DataGrid
documentation: ug
---

# DOM Virtualization in Blazor Data Grid

DOM virtualization in the [Blazor Data Grid](https://www.syncfusion.com/blazor-components/blazor-datagrid) improves rendering performance by limiting the number of row elements rendered in the Document Object Model (DOM). Instead of rendering all rows at once, the DataGrid renders only the rows required for the current viewport and reuses row elements during scrolling.

DOM virtualization optimizes row rendering. DOM virtualization does not reduce the amount of data stored in memory or load records on demand from a remote source. To virtualize data loading, use [virtual scrolling](https://blazor.syncfusion.com/documentation/datagrid/virtual-scrolling).

** Enable DOM virtualization **

Set [EnableDomVirtualization](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_EnableDomVirtualization) to `true` to enable DOM virtualization.
Customize the virtualization behavior using the `DomVirtualizationSettings` property and the `GridDomVirtualizationSettings` child component.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" Height="400px" RowHeight="36"
        EnableDomVirtualization="true">

    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" Width="120" />
        <GridColumn Field="@nameof(Order.CustomerID)" HeaderText="Customer ID" Width="150" />
        <GridColumn Field="@nameof(Order.EmployeeID)" HeaderText="Employee ID" Width="130" />
        <GridColumn Field="@nameof(Order.Freight)" HeaderText="Freight" Format="C2" Width="120" />
        <GridColumn Field="@nameof(Order.ShipCountry)" HeaderText="Ship Country" Width="150" />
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
    public int EmployeeID { get; set; }
    public double Freight { get; set; }
    public string ShipCountry { get; set; }

    public static List<Order> GetAllRecords()
    {
        return Enumerable.Range(1, 100000).Select(i => new Order
        {
            OrderID = i,
            CustomerID = $"Customer {i}",
            EmployeeID = (i % 10) + 1,
            Freight = (i % 100) + 10,
            ShipCountry = "USA"
        }).ToList();
    }
}
{% endhighlight %}
{% endtabs %}

## DOM virtualization settings

Use the `DomVirtualizationSettings` property with `GridDomVirtualizationSettings<TValue>` to configure how many rows are rendered outside the visible viewport and the maximum number of row elements maintained in the DOM.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `RowBuffer` | `int?` | `null` (effective value: `0`) | Specifies the number of additional rows rendered before and after the visible viewport. |
| `MaxRenderedRows` | `int?` | `500` | Specifies the maximum number of row elements maintained in the DOM. |

## Height configuration requirement

The DataGrid requires a measurable viewport to determine the rows to render.
Unlike implementations with a fixed-height requirement, the Blazor Data Grid supports both fixed and automatic sizing:
- Set [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_Height) to a fixed value to create a dedicated scrollable region.
- Use `Height="auto"` when the surrounding layout provides a measurable viewport.

### Row virtualization

DOM virtualization applies to rows and reduces the row elements rendered around the viewport. Use `EnableVirtualization` as well when the Data Grid should virtualize data rows during scrolling.

The following example enables DOM virtualization for a local data source and configures a five-row buffer on each side of the viewport.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" Height="400px" RowHeight="36"
        EnableDomVirtualization="true">
    <GridDomVirtualizationSettings TValue="Order"
                               RowBuffer="5"
                               MaxRenderedRows="500" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" Width="120" />
        <GridColumn Field="@nameof(Order.CustomerID)" HeaderText="Customer ID" Width="150" />
        <GridColumn Field="@nameof(Order.EmployeeID)" HeaderText="Employee ID" Width="130" />
        <GridColumn Field="@nameof(Order.Freight)" HeaderText="Freight" Format="C2" Width="120" />
        <GridColumn Field="@nameof(Order.ShipCountry)" HeaderText="Ship Country" Width="150" />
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
    public int EmployeeID { get; set; }
    public double Freight { get; set; }
    public string ShipCountry { get; set; }

    public static List<Order> GetAllRecords()
    {
        return Enumerable.Range(1, 100000).Select(i => new Order
        {
            OrderID = i,
            CustomerID = $"Customer {i}",
            EmployeeID = (i % 10) + 1,
            Freight = (i % 100) + 10,
            ShipCountry = "USA"
        }).ToList();
    }
}
{% endhighlight %}
{% endtabs %}

## Viewport buffer configuration

The [RowBuffer](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridDomVirtualizationSettings-1.html#Syncfusion_Blazor_Grids_GridDomVirtualizationSettings_1_RowBuffer) setting controls how many rows are kept beyond the visible viewport. The default value is `null`, and the renderer treats `null` as `0`. Increase the buffer when faster scrolling requires more nearby rows to be ready for rendering. A larger buffer also increases the number of DOM elements in use.

Set `MaxRenderedRows` high enough for the visible rows and the configured buffer. This setting limits the row elements kept in the DOM.

## Row height configuration impact on virtualization

Row height affects the Data Grid's calculated scroll range and the position of unmeasured rows.

### Static row height

When rows have a consistent height, set [RowHeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_RowHeight) to the consistent height. A consistent row height provides a predictable baseline for calculating row positions and the virtual scroll track.

### Dynamic row height with lazy height calculation

The Data Grid measures rendered rows and updates the rendered row positions in the virtual scroll range as measurements become available. Measurement is limited to rendered rows rather than performed upfront for the entire data source.

#### Automatic row height measurement

Rendered row heights are measured automatically, including when a column template or detail template changes a row's height. There is no `AutoRowHeight` setting to enable in the Blazor Data Grid. If row heights vary significantly, the scroll range can adjust as more rows are measured.

#### Custom row height callback

The Blazor Data Grid does not expose a DOM-virtualization-specific row-height callback. Set `RowHeight` for consistently sized rows, or use row and column templates; the rendered content determines the row height. The Data Grid measures the rendered rows.

## Limit maximum rendered rows

The [MaxRenderedRows](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridDomVirtualizationSettings-1.html#Syncfusion_Blazor_Grids_GridDomVirtualizationSettings_1_MaxRenderedRows) setting limits the row elements maintained in the DOM. The default value is `500`. Account for the number of visible rows and any additional rows configured with `RowBuffer` when choosing a value.

## Virtual scroll mode

DOM virtualization and virtual scrolling address different parts of rendering. DOM virtualization limits row elements in the browser. [EnableVirtualization](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_EnableVirtualization) virtualizes data rows during scrolling and can be used together with DOM virtualization.

### Configuration

Enable both settings when the Data Grid should virtualize data rows and also limit the rendered DOM row elements.


{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" Height="400px" EnableVirtualization="true"
        EnableDomVirtualization="true">
    <GridPageSettings PageSize="50" />
    <GridDomVirtualizationSettings TValue="Order"
                                   RowBuffer="5"
                                   MaxRenderedRows="500" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" Width="120" />
        <GridColumn Field="@nameof(Order.CustomerID)" HeaderText="Customer ID" Width="150" />
        <GridColumn Field="@nameof(Order.EmployeeID)" HeaderText="Employee ID" Width="130" />
        <GridColumn Field="@nameof(Order.Freight)" HeaderText="Freight" Format="C2" Width="120" />
        <GridColumn Field="@nameof(Order.ShipCountry)" HeaderText="Ship Country" Width="150" />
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
    public int EmployeeID { get; set; }
    public double Freight { get; set; }
    public string ShipCountry { get; set; }

    public static List<Order> GetAllRecords()
    {
        return Enumerable.Range(1, 100000).Select(i => new Order
        {
            OrderID = i,
            CustomerID = $"Customer {i}",
            EmployeeID = (i % 10) + 1,
            Freight = (i % 100) + 10,
            ShipCountry = "USA"
        }).ToList();
    }
}
{% endhighlight %}
{% endtabs %}

#### Request size configuration

When using virtual scrolling, [GridPageSettings.PageSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridPageSettings.html#Syncfusion_Blazor_Grids_GridPageSettings_PageSize) controls the number of records in a virtualized page. The `PageSize` setting is separate from `RowBuffer`, and `RowBuffer` controls extra DOM rows around the viewport.

### Server-side data loading

DOM virtualization does not make requests to a server. To load data remotely during scrolling, configure the grid with an appropriate remote data source or adaptor and enable virtual scrolling. The data source and adaptor determine how records are requested; see the [virtual scrolling documentation](https://blazor.syncfusion.com/documentation/datagrid/virtual-scrolling) for configuration details.

## Detail template support

DOM virtualization supports detail templates. The DataGrid automatically measures the rendered detail row height and includes the measured height in the virtual scroll calculations. No separate configuration is required.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" Height="400px" EnableVirtualization="true"
        EnableDomVirtualization="true">
    <GridPageSettings PageSize="50" />
    <GridDomVirtualizationSettings TValue="Order"
                                   RowBuffer="5"
                                   MaxRenderedRows="500" />
    <GridTemplates>
        <DetailTemplate>
            @{
                var order = context as Order;
                <div>Customer: @order?.CustomerID</div>
            }
        </DetailTemplate>
    </GridTemplates>
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" Width="120" />
        <GridColumn Field="@nameof(Order.CustomerID)" HeaderText="Customer ID" Width="150" />
        <GridColumn Field="@nameof(Order.EmployeeID)" HeaderText="Employee ID" Width="130" />
        <GridColumn Field="@nameof(Order.Freight)" HeaderText="Freight" Format="C2" Width="120" />
        <GridColumn Field="@nameof(Order.ShipCountry)" HeaderText="Ship Country" Width="150" />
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
    public int EmployeeID { get; set; }
    public double Freight { get; set; }
    public string ShipCountry { get; set; }

    public static List<Order> GetAllRecords()
    {
        return Enumerable.Range(1, 100000).Select(i => new Order
        {
            OrderID = i,
            CustomerID = $"Customer {i}",
            EmployeeID = (i % 10) + 1,
            Freight = (i % 100) + 10,
            ShipCountry = "USA"
        }).ToList();
    }
}
{% endhighlight %}
{% endtabs %}

## Browser support and massive row count handling

Browsers limit the maximum scrollable height of an element. The Blazor Data Grid measures the browser's available scroll height and maps logical row positions onto the Data Grid scroll track when the dataset would exceed the available height.

### Browser DOM height limits

The maximum scroll height varies by browser and environment. The Data Grid detects the usable scroll height at runtime; avoid relying on a fixed browser-specific row-count limit.

### Configuration for massive row count datasets

Enable DOM virtualization and configure `RowBuffer` and `MaxRenderedRows` for the viewport. For data sources too large to keep in memory, combine virtual scrolling with an appropriate remote data source or use paging. DOM virtualization alone only limits rendered elements.

### Constraints with massive datasets

- The data source still determines how many records are held in memory.
- When a browser's maximum scroll height is reached, the logical row range is mapped to the available physical scroll range.
- Variable row heights require measurement as rows are rendered; consistent row heights make scroll positions more predictable.

## Performance Recommendations

For optimal performance:

- Enable DOM virtualization when displaying large numbers of rows.
- Keep `RowBuffer` as small as possible while maintaining smooth scrolling.
- Increase `MaxRenderedRows` only when required by the viewport size and configured buffer.
- Set a consistent `RowHeight` whenever possible.
- Keep row and column templates lightweight.
- Use virtual scrolling or paging when reducing memory usage is also required.

## Troubleshooting

The following section describes common issues when using DOM virtualization.

### Blank rows or gaps appear while scrolling

**Symptoms**: Rows are temporarily missing or blank while scrolling.

**Check**: Confirm `EnableDomVirtualization` is enabled and verify a measurable viewport for the Data Grid. If the Data Grid uses `Height="auto"`, verify whether the surrounding layout allows an available height calculation.

### Data Grid freezes or becomes unresponsive

**Symptoms**: The Data Grid becomes slow or unresponsive during scrolling.

**Cause**: A large `RowBuffer` or `MaxRenderedRows` value retains more row elements than the viewport needs.

**Solution**: Reduce `RowBuffer` and keep `MaxRenderedRows` close to the visible row count plus the buffer.

### Scrolling does not retain enough rows around the viewport

**Symptoms**: The Data Grid does not keep enough nearby rows ready during fast scrolling.

**Solution**: Increase `RowBuffer` gradually, and ensure `MaxRenderedRows` can accommodate the visible rows and the configured buffer.

### Scrollbar position appears incorrect

**Symptoms**: The scroll range or row positions change while scrolling through rows with different heights.

**Cause**: The Data Grid adjusts estimates after measuring variable-height rows or detail templates.

**Solution**: Use a consistent `RowHeight` when possible. For variable-height content, keep template heights predictable and allow the Data Grid to measure rendered rows.

### Memory usage increases during extended scrolling

**Symptoms**: Browser memory grows while the Data Grid is scrolled for a long time.

**Cause**: A large row buffer or pool size keeps more row elements in the DOM.

**Solution**: Reduce `RowBuffer` and `MaxRenderedRows` while ensuring the rendered row limit still accommodates the viewport.

### The Data Grid renders more data than expected

**Symptoms**: DOM virtualization reduces rendered rows, but the full local dataset is still loaded.

**Cause**: DOM virtualization limits DOM elements; DOM virtualization does not limit the data held by the Data Grid.

**Solution**: Use virtual scrolling with a remote data source or paging when data needs to be retrieved in portions.
