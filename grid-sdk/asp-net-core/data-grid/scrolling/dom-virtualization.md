---
layout: post
title: ASP.NET Core Grid DOM Virtualization | Syncfusion
description: Learn how DOM virtualization in the ASP.NET Core Data Grid improves large dataset performance through row, column, and combined virtualization.
platform: grid-sdk
control: DOM virtualization
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# DOM Virtualization in ASP.NET Core Data Grid

DOM virtualization is a rendering technique that improves performance by displaying only the visible portion of data in the viewport, plus a configurable buffer zone. The Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET Core Data Grid implements DOM virtualization to handle large datasets while keeping grid interactions smooth.

Rendering every row and column in the DOM creates performance and memory challenges. Consider a dataset with 100,000 rows and 50 columns: without virtualization, the Grid would create 5 million DOM cells. DOM virtualization renders only the cells in the current viewport, plus the buffer rows and columns. Memory and processing needs stay roughly constant, whatever the size of the dataset.

To enable DOM virtualization, set the [enableDomVirtualization](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.Grid.html#Syncfusion_EJ2_Grids_Grid_EnableDomVirtualization) property to `true`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
<ejs-grid id="Grid" dataSource="@ViewBag.data" enableDomVirtualization="true" height="500">
    <e-grid-columns>
        <e-grid-column field="OrderID" headerText="Order ID" width="120"></e-grid-column>
        <e-grid-column field="CustomerName" headerText="Customer" width="180"></e-grid-column>
    </e-grid-columns>
</ejs-grid>
{% endhighlight %}
{% endtabs %}

## Height configuration requirement

You must define a fixed height using the [height](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.Grid.html#Syncfusion_EJ2_Grids_Grid_Height) property. Virtualization calculates the visible rows from the viewport height, so the height must be fixed.

## DOM virtualization settings

The `domVirtualizationSettings` property configures the virtualization behavior. All settings are optional and have default values.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **virtualDomType** | string | 'Row' | Specifies the virtualization dimension. Use `'Row'` for rows only, `'Column'` for columns only, or `'Both'` for rows and columns |
| **rowBuffer** | number | 5 | Number of extra rows to render above and below the viewport |
| **columnBuffer** | number | — | Number of extra columns to render to the left and right of the viewport. Used when `virtualDomType` is `'Column'` or `'Both'` |
| **scrollThrottle** | number | 0 | Scroll event debounce in milliseconds |
| **maxPoolSize** | number | 500 | Maximum number of DOM rows to render at once |
| **autoRowHeight** | boolean | false | Enable automatic row height measurement for variable-height rows with column templates and text wrap features |

### Row virtualization

Row virtualization renders only the rows inside the viewport, plus the buffer rows above and below. All columns stay in the DOM. Use it for datasets with many rows and a manageable number of columns (fewer than 30). Row virtualization is the default, so `virtualDomType: 'Row'` needs no change.

### Column virtualization

Column virtualization renders only the columns inside the viewport, plus extra columns on each side. All rows stay in the DOM. Use it for grids with many columns, for example 50 or more, and a few thousand rows or fewer. Set `virtualDomType` to `'Column'` to turn it on.

The `columnBuffer` property sets how many extra columns the Grid renders to the left and right of the viewport. A larger buffer reduces blank areas during fast horizontal scrolling, but it adds DOM cells. Give every column an explicit pixel `width`, because the Grid uses the widths to find the columns inside the viewport.

> Enabling `autoRowHeight` with column templates disables column virtualization. Keep `autoRowHeight` set to `false` in this mode.

The following sample sets `virtualDomType` to `'Column'` and `columnBuffer` to `5`. The grid has 16 columns and 5,000 rows. Scroll horizontally to see the columns render as they enter the viewport.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/dom-virtual/domvirtualization-column/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="domvirtualization-column.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/dom-virtual/domvirtualization-column/domvirtualization-column.cs %}
{% endhighlight %}
{% endtabs %}

### Row and column virtualization

Set `virtualDomType` to `'Both'` to virtualize rows and columns together. The Grid renders only the cells inside the viewport, plus the rows set by `rowBuffer` and the columns set by `columnBuffer`. Use this mode for large datasets with many rows and many columns.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
<ejs-grid id="Grid" dataSource="@ViewBag.data" enableDomVirtualization="true" height="500">
    <e-grid-domVirtualizationSettings virtualDomType="Both" rowBuffer="5" columnBuffer="5"></e-grid-domVirtualizationSettings>
</ejs-grid>
{% endhighlight %}
{% endtabs %}

## Viewport buffer configuration

Buffer configuration defines how many extra rows the Grid renders beyond the visible viewport. The [rowBuffer](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_RowBuffer) property controls this behavior. The default buffer value is `rowBuffer: 5`, which balances scroll smoothness against DOM size.

> Buffer Tuning: Larger buffers (5-10) reduce visible gaps during fast scrolling but increase DOM nodes and memory. Smaller buffers (2-3) minimize DOM nodes but may show gaps during very fast scrolling. Start with default values and adjust based on scroll speed and device constraints.

## Troubleshooting

### Blank rows or gaps appear while scrolling

**Cause**: The buffer is too small for the current scroll pattern.

**Solution**: Increase `rowBuffer` for row virtualization, or `columnBuffer` for column virtualization, to 8-10.

### Grid freezes or becomes unresponsive

**Cause**: Too many DOM cells are rendered because the buffer is too large.

**Solution**: For very large datasets, reduce `rowBuffer` and `columnBuffer` to 2-3.
