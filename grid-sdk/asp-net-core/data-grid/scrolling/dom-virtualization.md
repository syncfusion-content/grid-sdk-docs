---
layout: post
title: ASP.NET Core Grid DOM Virtualization | Syncfusion
description: Learn how DOM virtualization in ASP.NET Core Grid renders only the visible rows and columns to improve performance with large datasets.
platform: grid-sdk
control: Dom Virtualization
documentation: ug
---

# DOM Virtualization in ASP.NET Core Grid

DOM virtualization improves performance by rendering only the rows and columns that are visible in the viewport, plus a configurable buffer. The Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET Core Grid uses it to handle datasets with thousands to millions of rows and with many columns, while keeping scrolling smooth.

Rendering every cell creates performance and memory problems. A dataset with 100,000 rows and 50 columns would create 5 million DOM elements without virtualization. Browsers also limit the height of a DOM element (about 16 to 33 million pixels, depending on the browser), which limits how many rows can be displayed at once. DOM virtualization renders only the cells in the viewport and the buffer, so memory use stays constant regardless of dataset size.

To use DOM virtualization, inject the **DomVirtualization** module. The module manages the pool of DOM rows and columns and reuses them while you scroll.

Set the [enableDomVirtualization](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.Grid.html#Syncfusion_EJ2_Grids_Grid_EnableDomVirtualization) property to `true` to enable it. Use the [virtualDomType](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_VirtualDomType) property to choose whether rows, columns, or both are virtualized.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
<ejs-grid id="Grid" enableDomVirtualization="true" height="500" dataSource="@ViewBag.dataSource">
    <e-grid-columns>
        <e-grid-column field="ID" headerText="ID" width="100"></e-grid-column>
        <e-grid-column field="Name" headerText="Name" width="150"></e-grid-column>
    </e-grid-columns>
</ejs-grid>
{% endhighlight %}
{% endtabs %}

## Height requirement

Define a fixed height with the [height](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.Grid.html#Syncfusion_EJ2_Grids_Grid_Height) property. Virtualization uses the viewport height to calculate how many rows are visible.

## DOM virtualization settings

The `domVirtualizationSettings` property configures the virtualization behavior. All settings are optional.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **virtualDomType** | string | 'Row' | Sets the virtualization direction. `'Row'` renders only the visible rows. `'Column'` renders only the visible columns. `'Both'` applies virtualization to rows and columns. |
| **rowBuffer** | number | 5 | Number of extra rows to render above and below the viewport. |
| **columnBuffer** | number | 5 | Number of extra columns to render to the left and right of the viewport. |
| **scrollThrottle** | number | 0 | Scroll event throttle in milliseconds. |
| **maxPoolSize** | number | 500 | Maximum number of DOM rows rendered at once. |
| **autoRowHeight** | boolean | false | Measures row heights automatically. Use it for variable-height rows caused by templates or text wrap. |

### Row virtualization

With `virtualDomType: 'Row'` (the default), the Grid renders only the rows in the viewport plus the buffer rows. All columns stay in the DOM.

Use row virtualization for datasets with many rows (10,000 or more) and a modest number of columns (fewer than 30). Horizontal scrolling is simple because no column is removed from the DOM.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-row/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="dom-virtualization-row.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-row/dom-virtualization-row.cs %}
{% endhighlight %}
{% endtabs %}

### Column virtualization

With `virtualDomType: 'Column'`, the Grid renders only the columns in the viewport plus the buffer columns. All rows stay in the DOM.

Use column virtualization for grids with many columns (50 or more) and a manageable number of rows (fewer than 5,000). Because all rows are rendered, the number of rows is limited by [maxPoolSize](#limit-maximum-rendered-rows), which defaults to 500.

Column virtualization (`'Column'` and `'Both'`) has these requirements:

- Column virtualization does not support `auto` column `width` values. Columns without a `width` use the default width of 200 pixels.
- Do not combine `autoRowHeight` with column templates. This combination disables column virtualization.

The following example renders 42 columns of 100 rows with column virtualization.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-column/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="dom-virtualization-column.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-column/dom-virtualization-column.cs %}
{% endhighlight %}
{% endtabs %}

> Enabling [autoRowHeight](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_AutoRowHeight) together with column templates disables column virtualization.

### Row and column virtualization

With `virtualDomType: 'Both'`, the Grid applies virtualization to rows and columns at the same time. Only the cells inside the viewport and both buffers are in the DOM.

Use it for large datasets that have many rows and many columns. The following example uses 100,000 rows and 42 columns.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-both/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="dom-virtualization-both.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-both/dom-virtualization-both.cs %}
{% endhighlight %}
{% endtabs %}

## Viewport buffer configuration

The buffer sets how many extra rows and columns the Grid renders outside the viewport. The [rowBuffer](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_RowBuffer) property sets the rows above and below the viewport. The `columnBuffer` property sets the columns to the left and right of the viewport. Both default to `5`.

`columnBuffer` applies when `virtualDomType` is `'Column'` or `'Both'`. `rowBuffer` applies when it is `'Row'` or `'Both'`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-buffer/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="dom-virtualization-buffer.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/grid/scrolling/dom-virtualization-buffer/dom-virtualization-buffer.cs %}
{% endhighlight %}
{% endtabs %}

> Buffer tuning: Larger buffers (8-10) reduce blank gaps during fast scrolling but add DOM nodes and memory use. Smaller buffers (2-3) keep the DOM small but can show gaps when you scroll very fast. Start with the defaults and adjust for your scroll speed and device.

## Row height configuration

Set a fixed height for all rows with the [rowHeight](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.Grid.html#Syncfusion_EJ2_Grids_Grid_RowHeight) property. The Grid then calculates positions without measuring rows, which is the best choice for large datasets.

If rows have different heights because of templates or text wrap, enable [autoRowHeight](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_AutoRowHeight). The Grid then measures only the visible and buffer rows as they enter the viewport. As new rows are measured, the vertical scroll range changes, so the scroll thumb can jump and rows below can shift when you scroll up.

## Limit maximum rendered rows

The [maxPoolSize](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_MaxPoolSize) property caps the number of DOM rows rendered at one time. The default is `500`. The row buffer is also capped by this value. Keep the default for best performance, and avoid values above 1000 because they increase memory use.

## Scroll event throttling

The [scrollThrottle](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_ScrollThrottle) property sets the delay, in milliseconds, between scroll event updates. The default is `0`, which handles scrolling synchronously and suits local data on modern devices. Increase it to reduce CPU use during rapid scrolling.

## Browser support and large row counts

Each browser limits the height of a DOM element. This limits how many rows a standard scroll container can show.

| Browser | Max div height | Max rows at 100px height |
|---------|----------------|--------------------------|
| Chrome 120+ | ~32,000,000px | ~320,000 |
| Firefox 121+ | ~32,000,000px | ~320,000 |
| Safari 17+ | ~16,000,000px | ~160,000 |
| Edge 120+ | ~32,000,000px | ~320,000 |

When a dataset exceeds these limits, the Grid maps logical row positions to physical screen positions. This lets it display 100,000 or more rows within the browser limit. Use a small `rowBuffer` to keep the DOM light.

With very large row counts:

- Scrolling appears faster, because many rows are compressed into the available height.
- The scroll thumb shows the logical row position, not the physical position.
- Only viewport and buffer cells are rendered, so memory use stays constant.
- For datasets far beyond the browser limits, combine virtualization with paging or load data progressively from the server.

## Performance best practices

- **Enable DOM virtualization for large datasets**: Use it with 1,000 or more rows, or 50 or more columns.
- **Match the type to the data**: Use `'Row'` for many rows, `'Column'` for many columns, and `'Both'` for many of each.
- **Tune the buffers**: Use 8-10 for smooth scrolling with local data. Use 2-3 on memory-constrained devices.
- **Use fixed row height**: Set `rowHeight` to avoid measurement overhead.
- **Avoid automatic column widths**: Column virtualization does not support `auto` widths. Columns without a `width` use the default 200 pixels.
- **Keep templates light**: Avoid `autoRowHeight` with 100,000 or more rows. Use simple text or light inline elements in column templates.

## Troubleshooting

### Blank rows or gaps appear while scrolling vertically

**Cause**: The row buffer is too small for the scroll speed.

**Solution**: Increase [rowBuffer](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.GridDomVirtualizationSettings.html#Syncfusion_EJ2_Grids_GridDomVirtualizationSettings_RowBuffer) to 8-10.

### Blank columns appear while scrolling horizontally

**Cause**: The column buffer is too small for the scroll speed.

**Solution**: Increase `columnBuffer` to 8-10.

### The Grid is slow or uses too much memory

**Cause**: Too many DOM nodes are rendered because a buffer is too large.

**Solution**: For datasets above 100,000 rows, reduce `rowBuffer` to 2-3. For grids with many columns, reduce `columnBuffer` to 2-3.

### Column virtualization does not work

**Cause**: A column uses an automatic width, or `autoRowHeight` is enabled with column templates.

**Solution**: Set a pixel `width`, or leave the width unset to use the default 200 pixels. Disable `autoRowHeight` when you use column templates.

### The scrollbar position looks wrong

**Cause**: Row heights vary, and the Grid is correcting the scroll range as it measures rows.

**Solution**: Use a fixed [rowHeight](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.Grid.html#Syncfusion_EJ2_Grids_Grid_RowHeight).

### Rows are misaligned after sorting or filtering

**Cause**: The virtualization state is out of sync with the data.

**Solution**: Call the Grid [refresh](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Grids.Grid.html#Syncfusion_EJ2_Grids_Grid_Refresh) method after the data changes.
