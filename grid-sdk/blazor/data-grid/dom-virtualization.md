---
layout: post
title: DOM Virtualization in Blazor DataGrid | Syncfusion®
description: Learn how DOM virtualization in the Blazor DataGrid limits rendered rows, improves large-dataset scrolling, and supports paging and virtual scrolling.
platform: grid-sdk
control: DataGrid
documentation: ug
---

# DOM virtualization in Blazor Data Grid

DOM virtualization limits the number of data rows rendered in the browser DOM. The Blazor Data Grid creates and maintains rows only for the visible viewport and a configurable buffer. DOM virtualization improves rendering performance for local datasets containing large numbers of records while retaining scroll, paging, editing, grouping, selection, and keyboard behavior.

The `EnableDomVirtualization` property enables DOM virtualization. Set `EnableDomVirtualization` to `true` and provide a fixed or CSS-based `Height`.

```razor
@using Syncfusion.Blazor.Grids

<SfGrid DataSource="@Orders" Height="400" EnableDomVirtualization="true">
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120"></GridColumn>
        <GridColumn Field="@nameof(Order.CustomerName)" HeaderText="Customer Name" Width="180"></GridColumn>
        <GridColumn Field="@nameof(Order.OrderDate)" HeaderText="Order Date" Format="d" Width="130"></GridColumn>
        <GridColumn Field="@nameof(Order.Freight)" HeaderText="Freight" Format="C2" Width="120"></GridColumn>
        <GridColumn Field="@nameof(Order.Status)" HeaderText="Status" Width="140"></GridColumn>
    </GridColumns>
</SfGrid>

@code {
    public List<Order> Orders { get; set; }

    protected override void OnInitialized()
    {
        Orders = Order.GenerateData(100000);
    }

    public class Order
    {
        public int OrderID { get; set; }
        public string CustomerName { get; set; }
        public DateTime OrderDate { get; set; }
        public double Freight { get; set; }
        public string Status { get; set; }

        public static List<Order> GenerateData(int count)
        {
            var statusValues = new[] { "Completed", "Open", "In Progress", "Review", "Testing" };
            var random = new Random();
            var result = new List<Order>();

            for (int i = 1; i <= count; i++)
            {
                result.Add(new Order
                {
                    OrderID = i,
                    CustomerName = "Customer " + i,
                    OrderDate = DateTime.Today.AddDays(-random.Next(365)),
                    Freight = random.Next(10, 1000) / 10d,
                    Status = statusValues[random.Next(statusValues.Length)]
                });
            }

            return result;
        }
    }
}
```

## DOM virtualization properties

DOM virtualization exposes configuration through `GridDomVirtualizationSettings`. Add the settings component inside `SfGrid` and use `RowBuffer` or `MaxPoolSize` to tune the rendered row window.

| Property | Type | Default | Description |
|---|---|---|---|
| `EnableDomVirtualization` | `bool` | `false` | Enables row DOM virtualization for the [Blazor DataGrid](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html). |
| `RowBuffer` | `int?` | One viewport of rows, with a minimum of one row | Sets the number of additional rows rendered before and after the visible viewport. |
| `MaxPoolSize` | `int?` | `500` | Sets the maximum number of row elements maintained in the DOM. |

```razor
<SfGrid DataSource="@Orders"
        Height="400"
        RowHeight="36"
        EnableDomVirtualization="true">
    <GridDomVirtualizationSettings TValue="Order"
                                   RowBuffer="10"
                                   MaxPoolSize="500" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120"></GridColumn>
        <GridColumn Field="@nameof(Order.CustomerName)" HeaderText="Customer Name" Width="180"></GridColumn>
        <GridColumn Field="@nameof(Order.Status)" HeaderText="Status" Width="140"></GridColumn>
    </GridColumns>
</SfGrid>
```

`RowBuffer` controls the render-side overscan. [OverscanCount](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_OverscanCount) controls the data-fetch window used by virtual scrolling. The properties operate independently when both features are enabled.

## Height and row measurement

The `Height` property must be configured with a fixed pixel value in the Data Grid configuration. A defined height is required for DOM virtualization, as virtualization calculations use the viewport height to determine the number of rows rendered within the visible area.

```razor
<SfGrid DataSource="@Orders"
        Height="400"
        RowHeight="36"
        EnableDomVirtualization="true"
        AllowTextWrap="true">
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" Width="120"></GridColumn>
        <GridColumn Field="@nameof(Order.CustomerName)" HeaderText="Customer Name" Width="180"></GridColumn>
        <GridColumn Field="@nameof(Order.Status)" HeaderText="Status" Width="140"></GridColumn>
    </GridColumns>
</SfGrid>
```

## Row and DOM virtualization

DOM virtualization and row virtualization control different parts of the Data Grid:

* `EnableDomVirtualization` limits the number of row elements rendered in the DOM.
* `EnableVirtualization` loads and caches records from a local or remote data source as the viewport changes.

Both properties can be enabled together. [OverscanCount](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_OverscanCount) controls the data window, while `RowBuffer` controls the rendered DOM window.

```razor
<SfGrid DataSource="@Orders"
        Height="400"
        EnableDomVirtualization="true"
        EnableVirtualization="true"
        OverscanCount="5">
    <GridPageSettings PageSize="50"></GridPageSettings>
    <GridDomVirtualizationSettings TValue="Order"
                                   RowBuffer="10"
                                   MaxPoolSize="500" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120"></GridColumn>
        <GridColumn Field="@nameof(Order.CustomerName)" HeaderText="Customer Name" Width="180"></GridColumn>
        <GridColumn Field="@nameof(Order.Status)" HeaderText="Status" Width="140"></GridColumn>
    </GridColumns>
</SfGrid>
```

For remote data, refer to [virtual scrolling](virtual-scrolling) for data fetching and server-side configuration.

## Paging

Enable paging with `AllowPaging="true"` to apply DOM virtualization to the current page. The scroll track represents rows on the active page, and a short final page does not include extra blank scroll space.

```razor
<SfGrid DataSource="@Orders"
        Height="400"
        AllowPaging="true"
        EnableDomVirtualization="true">
    <GridPageSettings PageSize="50"></GridPageSettings>
    <GridDomVirtualizationSettings TValue="Order"
                                   RowBuffer="10"
                                   MaxPoolSize="300" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" HeaderText="Order ID" IsPrimaryKey="true" Width="120"></GridColumn>
        <GridColumn Field="@nameof(Order.CustomerName)" HeaderText="Customer Name" Width="180"></GridColumn>
        <GridColumn Field="@nameof(Order.Status)" HeaderText="Status" Width="140"></GridColumn>
    </GridColumns>
</SfGrid>
```

Page changes rebind the virtualized window to the new page without resetting the scroll position.

## Supported Data Grid features

DOM virtualization can be used with:

* Sorting, filtering, searching, and refresh
* Paging
* Row virtualization
* Grouping and lazy-load grouping
* Detail templates
* Editing and batch editing
* Row, cell, and checkbox selection
* Keyboard navigation

Detail template heights and expanded state participate in virtual scroll geometry. Group captions, group footers, lazy-loaded groups, and aggregate rows contribute to the scroll track. Expanded or selected state remains available when rows leave and re-enter the rendered window.

## RowBuffer tuning

The `RowBuffer` value determines extra rows rendered outside the visible area:

* Smaller values reduce DOM element count and memory usage.
* Larger values reduce visible gaps during fast scrolling.
* The default buffer is one viewport of rows.

The `MaxPoolSize` value limits the total row pool. `MaxPoolSize` must accommodate the visible viewport and the configured row buffer. Browser, viewport, and group-row heights can require a larger pool to prevent blank regions.

## Performance recommendations

* Set a moderate `RowBuffer`; excessive buffering increases DOM size.
* Use `MaxPoolSize="500"` or a lower value for memory-constrained devices.
* Use templates only where required because complex templates increase row measurement and rendering cost.
* Measure actual performance with expected data volume, network conditions, viewport size, and device capabilities.

## Limitations

* A measurable Data Grid height is required for viewport calculations.
* Dynamic row heights require browser measurement and can change the scroll thumb position after measurement.
* Column virtualization cannot currently be combined with DOM virtualization.
