---
layout: post
title: DOM Virtualization in Blazor DataGrid | Syncfusion®
description: Learn how DOM virtualization in the Blazor DataGrid reduces rendered row elements, configures row buffers, and supports large datasets.
platform: grid-sdk
control: DataGrid
documentation: ug
---

# DOM Virtualization in Blazor Data Grid

DOM virtualization in the [Blazor Data Grid](https://www.syncfusion.com/blazor-components/blazor-datagrid) limits the number of row elements rendered in the browser. The Data Grid renders rows around the current viewport and reuses row elements while scrolling, reducing DOM work for large data sources.

DOM virtualization optimizes row rendering; it does not reduce the amount of data held by a local data source or load records from a server. Use [virtual scrolling](https://blazor.syncfusion.com/documentation/datagrid/virtual-scrolling) when you also need to virtualize the data records loaded as the user scrolls.

Set [EnableDomVirtualization](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_EnableDomVirtualization) to `true` to enable DOM virtualization. Use the `GridDomVirtualizationSettings` child component to configure the row buffer and maximum number of row elements.

## Height configuration requirement

The Data Grid needs a measurable viewport to determine which rows to render. Unlike implementations that require a fixed Data Grid height, the Blazor Data Grid defaults `Height` to `auto` and updates its viewport measurement as the layout changes. Set a fixed [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_Height) when the Data Grid needs a bounded scrolling area, or use `auto` when the surrounding layout provides a measurable viewport.

## DOM virtualization settings

The `GridDomVirtualizationSettings<TValue>` component configures the number of additional rows and the maximum number of DOM row elements. Both settings apply when `EnableDomVirtualization` is `true`.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| [EnableDomVirtualization](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_EnableDomVirtualization) | `bool` | `false` | Enables DOM virtualization for grid rows. |
| `DomVirtualizationSettings` | `GridDomVirtualizationSettings<TValue>` | `null` | Child component that configures DOM virtualization. |
| [RowBuffer](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridDomVirtualizationSettings-1.html#Syncfusion_Blazor_Grids_GridDomVirtualizationSettings_1_RowBuffer) | `int?` | `null` (effective value: `0`) | Number of additional rows maintained before and after the visible viewport. |
| [MaxPoolSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridDomVirtualizationSettings-1.html#Syncfusion_Blazor_Grids_GridDomVirtualizationSettings_1_MaxPoolSize) | `int?` | `500` | Maximum number of row elements maintained in the DOM. |

### Row virtualization

DOM virtualization applies to rows. It reduces the row elements rendered around the viewport; it does not enable column virtualization. Use `EnableVirtualization` as well when the grid should virtualize its data rows during scrolling.

The following example enables DOM virtualization for a local data source and configures a five-row buffer on each side of the viewport.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using System.Linq
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" Height="400px" RowHeight="36"
        EnableDomVirtualization="true">
    <GridDomVirtualizationSettings TValue="Order"
                                   RowBuffer="5"
                                   MaxPoolSize="500" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" Width="120" />
        <GridColumn Field="@nameof(Order.CustomerID)" HeaderText="Customer" Width="180" />
    </GridColumns>
</SfGrid>

@code {
    private List<Order> Orders { get; set; } = Enumerable.Range(1, 10000)
        .Select(index => new Order
        {
            OrderID = index,
            CustomerID = $"Customer {index}"
        })
        .ToList();

    public class Order
    {
        public int OrderID { get; set; }
        public string CustomerID { get; set; } = string.Empty;
    }
}
{% endhighlight %}
{% endtabs %}

## Viewport buffer configuration

The [RowBuffer](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridDomVirtualizationSettings-1.html#Syncfusion_Blazor_Grids_GridDomVirtualizationSettings_1_RowBuffer) setting controls how many rows are kept beyond the visible viewport. Its default value is `null`, which the renderer treats as `0`. Increase the buffer when faster scrolling needs more nearby rows ready to render; a larger buffer also increases the number of DOM elements in use.

Set `MaxPoolSize` high enough for the visible rows and the configured buffer. The pool size limits the row elements kept in the DOM.

## Row height configuration impact on virtualization

Row height affects the Data Grid calculated scroll range and the position of rows that have not yet been measured.

### Static row height

When rows have a consistent height, set [RowHeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_RowHeight) to that height. A consistent row height provides a predictable baseline for calculating row positions and the virtual scroll track.

### Dynamic row height with lazy height calculation

The Data Grid measures rendered rows and updates their positions in the virtual scroll range as measurements become available. Measurement is limited to rendered rows rather than performed upfront for the entire data source.

#### Automatic row height measurement

Rendered row heights are measured automatically, including when a column template or detail template changes a row's height. There is no `AutoRowHeight` setting to enable in the Blazor Data Grid. If row heights vary significantly, the scroll range can adjust as more rows are measured.

#### Custom row height callback

The Blazor Data Grid does not expose a DOM-virtualization-specific row-height callback. Set `RowHeight` for consistently sized rows, or use row and column templates whose rendered content determines the height; the Data Grid measures those rendered rows.

## Limit maximum rendered rows

The [MaxPoolSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridDomVirtualizationSettings-1.html#Syncfusion_Blazor_Grids_GridDomVirtualizationSettings_1_MaxPoolSize) setting limits the row elements maintained in the DOM. Its default is `500`. Account for the number of visible rows and any additional rows configured with `RowBuffer` when choosing a value.

## Scroll event throttling

`GridDomVirtualizationSettings<TValue>` does not expose a scroll-throttling setting. The `ScrollThrottle` option described for the JavaScript Data Grid is not a Blazor Data Grid parameter.

## Virtual scroll mode

DOM virtualization and virtual scrolling address different parts of rendering. DOM virtualization limits row elements in the browser. [EnableVirtualization](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_EnableVirtualization) virtualizes data rows as the user scrolls and can be used together with DOM virtualization.

### Configuration

Enable both settings when the Data Grid should virtualize data rows and also limit the rendered DOM row elements.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
<SfGrid TValue="Order" DataSource="@Orders" Height="400px"
        EnableVirtualization="true"
        EnableDomVirtualization="true">
    <GridPageSettings PageSize="50" />
    <GridDomVirtualizationSettings TValue="Order"
                                   RowBuffer="5"
                                   MaxPoolSize="500" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" />
        <GridColumn Field="@nameof(Order.CustomerID)" HeaderText="Customer" />
    </GridColumns>
</SfGrid>
{% endhighlight %}
{% endtabs %}

#### Request size configuration

When using virtual scrolling, [GridPageSettings.PageSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridPageSettings.html#Syncfusion_Blazor_Grids_GridPageSettings_PageSize) controls the number of records in a virtualized page. This setting is separate from `RowBuffer`, which controls extra DOM rows around the viewport.

### Server-side data loading

DOM virtualization does not make requests to a server. To load data remotely as the user scrolls, configure the grid with an appropriate remote data source or adaptor and enable virtual scrolling. The data source and adaptor determine how records are requested; see the [virtual scrolling documentation](https://blazor.syncfusion.com/documentation/datagrid/virtual-scrolling) for configuration details.

### Performance best practices

- Use DOM virtualization to reduce rendered row elements; use virtual scrolling or paging when the data source itself needs to be loaded in portions.
- Begin with the default `MaxPoolSize` and increase it only when the viewport and buffer require more row elements.
- Keep `RowBuffer` modest. Larger values can make scrolling feel more continuous but retain more DOM elements.
- Set a consistent `RowHeight` when row content has a uniform height.
- Keep templates lightweight, particularly when they render many rows.

## Detail template support

DOM virtualization supports detail templates. The Data Grid measures the rendered detail rows and includes their heights in the virtual scroll range, so no separate detail-template height setting is required.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
<GridTemplates>
    <DetailTemplate>
        @{
            var order = context as Order;
            <div>Customer: @order?.CustomerID</div>
        }
    </DetailTemplate>
</GridTemplates>
{% endhighlight %}
{% endtabs %}

## Browser support and massive row count handling

Browsers limit the maximum scrollable height of an element. The Blazor Data Grid measures the browser's available scroll height and maps the logical row positions to its scroll track when the data set would exceed that limit.

### Browser DOM height limits

The maximum scroll height varies by browser and environment. The Data Grid detects the usable scroll height at runtime; avoid relying on a fixed browser-specific row-count limit.

### Configuration for massive row count datasets

Enable DOM virtualization and configure `RowBuffer` and `MaxPoolSize` for the viewport. For data sources that are too large to keep in memory, combine virtual scrolling with an appropriate remote data source or use paging; DOM virtualization alone only limits rendered elements.

### Constraints with massive datasets

- The data source still determines how many records are held in memory.
- When a browser's maximum scroll height is reached, the logical row range is mapped to the available physical scroll range.
- Variable row heights require measurement as rows are rendered; consistent row heights make scroll positions more predictable.

## Performance best practices

- Enable DOM virtualization for Data Grids that render many rows.
- Use a small `RowBuffer` that fits the expected scroll speed and device constraints.
- Keep `MaxPoolSize` large enough for the viewport and buffer, but avoid raising it without a need.
- Prefer a consistent `RowHeight` for uniform rows and keep template content lightweight.
- Use virtual scrolling or paging when reducing data loading or memory use is also required.

## Troubleshooting

This section describes common issues when using DOM virtualization.

### Blank rows or gaps appear while scrolling

**Symptoms**: Rows are temporarily missing or blank while scrolling.

**Check**: Confirm `EnableDomVirtualization` is enabled and that the Data Grid has a measurable viewport. If the Data Grid uses `Height="auto"`, check that its surrounding layout allows the Data Grid to calculate an available height.

### Data Grid freezes or becomes unresponsive

**Symptoms**: The Data Grid becomes slow or unresponsive during scrolling.

**Cause**: A large `RowBuffer` or `MaxPoolSize` retains more row elements than the viewport needs.

**Solution**: Reduce `RowBuffer` and keep `MaxPoolSize` close to the visible row count plus the buffer.

### Scrolling does not retain enough rows around the viewport

**Symptoms**: The Data Grid does not keep enough nearby rows ready during fast scrolling.

**Solution**: Increase `RowBuffer` gradually, and ensure `MaxPoolSize` can accommodate the visible rows and the configured buffer.

### Scrollbar position appears incorrect

**Symptoms**: The scroll range or row positions change while scrolling through rows with different heights.

**Cause**: The Data Grid adjusts its estimates as it measures variable-height rows or detail templates.

**Solution**: Use a consistent `RowHeight` when possible. For variable-height content, keep template heights predictable and allow the Data Grid to measure rendered rows.

### Memory usage increases during extended scrolling

**Symptoms**: Browser memory grows while the Data Grid is scrolled for a long time.

**Cause**: A large row buffer or pool size keeps more row elements in the DOM.

**Solution**: Reduce `RowBuffer` and `MaxPoolSize` while ensuring the pool still accommodates the viewport.

### The Data Grid renders more data than expected

**Symptoms**: DOM virtualization reduces rendered rows, but the full local data set is still loaded.

**Cause**: DOM virtualization limits DOM elements; it does not limit the data held by the Data Grid.

**Solution**: Use virtual scrolling with a remote data source or paging when data needs to be retrieved in portions.
