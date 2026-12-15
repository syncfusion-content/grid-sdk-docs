---
layout: post
title: React Grid DOM Virtualization | Syncfusion
description: Learn how DOM virtualization in React Data Grid improves large dataset performance through viewport rendering, row virtualization, and efficient scrolling.
platform: grid-sdk
control: DOM virtualization 
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# DOM Virtualization in React Data Grid

DOM virtualization is a rendering technique that improves performance by displaying only the visible rows and columns in the viewport, plus a configurable buffer zone. The Syncfusion<sup style="font-size:70%">&reg;</sup> React Grid implements DOM virtualization to handle datasets ranging from thousands to millions of rows, and grids with many columns, while maintaining smooth grid interactions.

Rendering every row and column in the DOM creates performance and memory challenges. Consider a dataset with 100,000 rows and 50 columns: without virtualization, the grid would create 5 million DOM elements. Modern browsers impose limits on DOM div heights (approximately 17.5-33.5 million pixels depending on the browser), constraining the maximum number of rows displayable at once. DOM virtualization addresses these constraints by rendering only cells within the current viewport, plus configurable buffer rows. Memory and processing requirements remain constant regardless of dataset size since only viewport and buffer cells render at any given time.

To enable DOM virtualization in the React Grid, you need to inject the **DomVirtualization** module. This module is responsible for managing the DOM pooling behavior and optimizing the rendering of data to enhance performance.

DOM virtualization can be enabled by setting the [enableDomVirtualization](https://ej2.syncfusion.com/react/documentation/api/grid#enabledomvirtualization) property to `true`. Then use the `virtualDomType` setting to choose whether the Grid applies virtualization to rows, columns, or both. The default is `'Row'`.

```ts
import { GridComponent, ColumnsDirective, ColumnDirective, Inject } from '@syncfusion/ej2-react-grids';
import { DomVirtualization } from '@syncfusion/ej2-react-grids';

function App() {
  return (
    <GridComponent enableDomVirtualization={true} height={500}>
      <Inject services={[DomVirtualization]} />
      <ColumnsDirective>
        <ColumnDirective field='OrderID' headerText='Order ID' width='100' />
        <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' />
      </ColumnsDirective>
    </GridComponent>
  );
}
```

## Height configuration requirement

You must define a fixed height using the [height](https://ej2.syncfusion.com/react/documentation/api/grid#height) property in the Grid configuration. The height property is mandatory for DOM virtualization because:

- Virtualization calculations depend on a defined viewport height to determine how many rows are visible

## DOM virtualization settings

The `domVirtualizationSettings` property allows you to configure various aspects of Dom virtualization behavior. All settings are optional with sensible defaults.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| **virtualDomType** | string | 'Row' | Specifies the virtualization dimension. Use 'Row' to virtualize rows, 'Column' to virtualize columns, or 'Both' to virtualize rows and columns |
| **rowBuffer** | number | 5 | Number of extra rows to render above and below the viewport |
| **columnBuffer** | number | 5 | Number of extra columns to render to the left and right of the viewport |
| **scrollThrottle** | number | 0 | Scroll event debounce in milliseconds |
| **maxPoolSize** | number | 500 | Maximum number of DOM rows to render at once |
| **autoRowHeight** | boolean | false | Enable automatic row height measurement for variable-height rows with column templates and text wrap features |

The `virtualDomType` values work as follows:

- **Row** (default): Renders the viewport rows plus `rowBuffer`. All columns stay in the DOM.
- **Column**: Renders the viewport columns plus `columnBuffer`. All rows stay in the DOM.
- **Both**: Renders only the viewport rows and columns, plus both buffers.

### Row virtualization

Set `virtualDomType: 'Row'` (the default) for row virtualization. DOM row virtualization renders only rows visible in the viewport, plus configurable buffer rows above and below, while all columns remain in the DOM at all times. This approach improves vertical scrolling while keeping all column headers visible and accessible.

Row virtualization is ideal for datasets with many rows (10,000+) but manageable column counts (fewer than 30). It simplifies horizontal scrolling since no columns are hidden, and ensures all columns remain accessible.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-massive-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-massive-cs1/app/App.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-massive-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/dom-virtualization-massive-cs1" %}

### Column virtualization

Set `virtualDomType: 'Column'` to render only the columns visible in the viewport, plus [columnBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#columnbuffer) columns on each side. All rows stay in the DOM.

Use column virtualization for grids with many columns (50 or more) and a manageable number of rows (fewer than 5,000). The Grid renders at most `maxPoolSize` rows (500 by default), so a larger row count needs `'Both'`. Columns without a `width` use the default width of 200 pixels.

Column virtualization (`virtualDomType: 'Column'` or `'Both'`) has these requirements:

- Column virtualization does not support `auto` column `width` values. Columns without a `width` use the default width of 200 pixels.
- Do not combine `autoRowHeight: true` with column templates. This combination disables column virtualization.

The following example renders 42 columns and 100 rows with column virtualization:

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-column-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-column-cs1/app/App.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-column-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/dom-virtualization-column-cs1" %}

### Row and column virtualization

Set `virtualDomType: 'Both'` to virtualize rows and columns together. The Grid renders only the cells inside the viewport plus `rowBuffer` rows and `columnBuffer` columns around it.

Use this mode for large datasets that have many rows and many columns. Columns without a `width` use the default width of 200 pixels.

The following example renders 100,000 rows and 42 columns with row and column virtualization:

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-both-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-both-cs1/app/App.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-both-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/dom-virtualization-both-cs1" %}

## Viewport buffer configuration

Buffer configuration defines how many extra rows and columns the Grid renders beyond the visible viewport. The [rowBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#rowbuffer) property sets the extra rows above and below the viewport. The [columnBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#columnbuffer) property sets the extra columns to the left and right of the viewport. Both default to `5`, which balances scroll smoothness against DOM size. `columnBuffer` applies only when `virtualDomType` is `'Column'` or `'Both'`.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-buffer-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-buffer-cs1/app/App.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtualization-buffer-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/dom-virtualization-buffer-cs1" %}

> Buffer Tuning: Larger buffers (5-10) reduce visible gaps during fast scrolling but increase DOM nodes and memory. Smaller buffers (2-3) minimize DOM nodes but may show gaps during very fast scrolling. Start with default values and adjust based on scroll speed and device constraints.

> Column buffer tuning: Use the same approach for `columnBuffer`. Raise it to 8-10 if blank columns appear during fast horizontal scrolling. Lower it to 2-3 to reduce DOM nodes.

## Row height configuration impact on virtualization

Row height configuration affects how virtualization performs. Different row height approaches have different implications for virtualization and memory usage.

### Static row height

The [rowHeight](https://ej2.syncfusion.com/react/documentation/api/grid#rowheight) property allows you to set a fixed height for all rows in the Grid. This performs virtualization calculations instantly without measurement overhead, ideal for large datasets since all rows have equal height.

### Dynamic row height with lazy height calculation

DOM virtualization also supports variable row heights through automatic height measurement and custom height callbacks. The Grid measures row heights only for visible and buffer rows, not upfront for all rows, providing optimal performance with large datasets containing templates or custom height calculations.

#### Automatic row height measurement

Enable [autoRowHeight](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#autorowheight) to have the Grid automatically measure each visible row's height after rendering. This is useful when using column templates or text wrap features that result in varying row heights.

**Scenarios with lazy height calculation:**

- Auto height enabled (`autoRowHeight: true`): The grid renders content dynamically and measures heights as rows enter the viewport.
- Dynamic row height callbacks (`setRowHeight` callback): The grid calls the callback function to calculate heights incrementally for visible rows during scrolling.

**Lazy height behavior during scrolling:**

- Dynamic scroll range: As new rows are measured, the vertical scroll range adjusts. The scroll thumb may lag or jump if row heights vary significantly.
- Row position shifts: When scrolling up and revealing previously unmeasured rows, their calculated heights may cause rows below to shift down.
- Variable scroll speed: Scrolling speed appears variable if row heights differ substantially due to content variation or callback-determined heights.

These behaviors are inherent to lazy height calculation and occur because heights are measured incrementally as rows enter the DOM, not calculated upfront. This trade-off enables efficient handling of large datasets with complex templates or custom height logic.

#### Custom row height callback

Use the [setRowHeight](https://ej2.syncfusion.com/react/documentation/api/grid#setrowheight) callback to programmatically define row heights based on row data. This approach provides control over row sizing logic without DOM measurement overhead.

```ts
const setRowHeight = (row) => {
  // Return custom height in pixels based on row data
  return row.data['Priority'] === 'High' ? 80 : 40;
};

<GridComponent 
  enableDomVirtualization={true}
  setRowHeight={setRowHeight}
  height={500}
  dataSource={data}
>
  <Inject services={[DomVirtualization]} />
</GridComponent>
```

## Limit maximum rendered rows

The [maxPoolSize](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#maxpoolsize) property sets a hard cap on the maximum number of DOM rows rendered at any time, preventing performance issues from excessive DOM nodes. The default value is `500`.

When `maxPoolSize: 500` (default), the Grid automatically limits DOM rendering to 500 rows maximum. If `rowBuffer` is set, calculated buffer rows are capped at 500.

When you set a custom `maxPoolSize` value, more rows render to DOM. Use larger values for tall viewports on high-performance devices:

Configuration options:

- Keep default `maxPoolSize: 500` for optimal performance. Avoid values >1000 as they increase memory usage.

## Scroll event throttling

The [scrollThrottle](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#scrollthrottle) property controls the debounce delay for scroll events in milliseconds, reducing re-render frequency during fast scrolling. The default value is `0` (synchronous, no throttle).

When `scrollThrottle: 0` (default), DOM virtualization uses synchronous scroll handling for immediate responsiveness, ideal for local data on modern devices.

**Comparison:** Virtual scroll uses automatic throttle (200ms Chrome, 100ms others) for data fetching. DOM virtualization defaults to 0 for pre-loaded datasets.

When you set a custom `scrollThrottle` value, it reduces CPU usage during rapid scrolling:

Configuration options:

- Keep default `scrollThrottle: 0` for local data with DOM virtualization. For virtual scroll mode (`enableVirtualization: true`) with slower networks, set 300ms to handle data fetching delays.

## Virtual scroll mode

Virtual scroll mode seamlessly enables server-side data loading for handling massive datasets by calculating row positions mathematically and loading only visible data from the server. Set [enableVirtualization](https://ej2.syncfusion.com/react/documentation/api/grid#enablevirtualization) to `true` when working with datasets exceeding browser DOM height limits or implementing server-side pagination.

### Configuration

Virtual scroll mode calculates all row positions mathematically without rendering rows initially. Set [enableVirtualization](https://ej2.syncfusion.com/react/documentation/api/grid#enablevirtualization) to `true` to enable server-side data loading for massive datasets.

#### Request size configuration

Request size configuration controls the batch size of requests (rows fetched per scroll request) using [pageSettings.pageSize](https://ej2.syncfusion.com/react/documentation/api/grid/pageSettings#pagesize).

Configuration guidance:

- Faster networks: Increase to 100+ rows per request for better performance with low-latency connections.
- Slower networks: Decrease to 25-50 rows per request to reduce server load and timeouts.

> Request batching with virtual scroll mode determines row fetch counts per request. The `pageSettings.pageSize` property controls the batch size.

### Server-side data loading

Server-side virtualization powerfully handles extremely large datasets (millions of rows) by loading only visible data from the server. The grid detects scroll position, calculates required row range, sends a request.

Server-side virtualization manages only page size rows in memory at any time, scaling regardless of backend capacity and supporting live data streams and real-time updates. This approach is ideal for extremely large datasets exceeding browser DOM height limits.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtual-scroll-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/dom-virtual-scroll-cs1/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/dom-virtual-scroll-cs1" %}

### Performance best practices

This section describes recommended patterns for achieving robust server-side virtualization performance with virtual scroll mode.

- **Server request optimization**: Page size adjustment balances `pageSettings.pageSize` against network latency. Increase to 100+ for faster networks or larger datasets. Decrease to 25-50 for slower connections to reduce server load per request. Monitor network waterfall to identify bottlenecks.

- **Buffer tuning for server-side virtualization**: Buffer size tuning adjusts preload capacity from 8-10 for faster networks with low latency (preload more rows ahead) to 2-3 for slow networks or server-side constraints. Balance buffer size against network round-trip time. Test with actual network conditions before production deployment.

## Detail template support

DOM virtualization supports detail templates with proper height configuration. You must specify the [detailTemplateHeight](https://ej2.syncfusion.com/react/documentation/api/grid#detailtemplateheight) property in pixels to ensure correct virtual height calculations.

The `detailTemplateHeight` property is required when using detail templates with DOM virtualization because the grid needs to know the height of detail rows to calculate scroll positions and determine which rows to render in the viewport.

## Browser support and massive row count handling

Browser virtualization capabilities vary across modern browsers, each with specific DOM height limitations. These limitations determine the maximum number of rows the grid can virtualize within browser constraints.

### Browser DOM height limits

Each browser imposes a maximum height for DOM elements:

| Browser | Max Div Height | Max Rows @ 100px Height |
|---------|----------------|-------------------------|
| Chrome 120+ | ~32,000,000px | ~320,000 |
| Firefox 121+ | ~32,000,000px | ~320,000 |
| Safari 17+ | ~16,000,000px | ~160,000 |
| Edge 120+ | ~32,000,000px | ~320,000 |

When datasets exceed these browser limits, virtualization alone is insufficient. The grid applies row offset calculations to map logical row positions to physical screen positions, enabling display of 500,000+ rows while remaining within browser constraints.

### Configuration for massive row count datasets (100,000+)

Massive row count handling is a core DOM virtualization capability. The grid uses row offset calculations to map logical row positions to physical screen positions, enabling support for 100,000+ rows while remaining within browser DOM height constraints.

Configuration approach: Enable DOM row virtualization with minimal buffer size using the [rowBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#rowbuffer) property to reduce DOM node count while maintaining smooth scrolling performance.

### Constraints with massive datasets

Grids handling very large row counts have specific characteristics:

- **Scroll speed**: Apparent scroll speed increases due to row offset calculations. For example, 1,000,000 rows compress into available browser height, making scroll motion faster than standard visualization.
- **Scroll thumb position**: Scroll thumb represents logical row position, not physical screen position.
- **Row rendering**: Only viewport and buffer rows render to the DOM, memory usage remains constant regardless of dataset size.
- **Pagination alternative**: For datasets significantly exceeding browser limits, combine virtualization with pagination or implement progressive data loading from the server.

## Performance best practices

Performance optimization with DOM virtualization requires specific recommended patterns and approaches.

- **Enable DOM row virtualization for large datasets**: DOM row virtualization for large datasets (1,000+ rows) maintains responsive performance and prevents excessive DOM creation.

- **Adjust buffer size based on dataset characteristics**: Buffer size adjustment based on dataset characteristics: Larger buffers (8-10) reduce visible gaps during fast scrolling with local data. Smaller buffers (2-3) minimize DOM nodes for memory-constrained devices.

- **Choose the virtualization type that matches your data**: Use `'Row'` for many rows with few columns, `'Column'` for many columns with fewer than 5,000 rows, and `'Both'` for many rows and many columns.

- **Avoid automatic column widths**: Column virtualization does not support `auto` widths, and columns without a `width` use the default 200 pixels. Also avoid `autoRowHeight: true` with column templates, because it disables column virtualization.

- **Use fixed row height for large datasets**: Fixed row height (`rowHeight` property) for very large datasets avoids measurement overhead. This is the recommended approach for optimal performance with DOM virtualization.

- **Improve column templates**: Avoid `autoRowHeight` with 100,000+ rows when possible. Use simple text or lightweight inline elements in column templates without complex components to reduce render time.

## Troubleshooting

This section provides solutions to common issues encountered when using DOM virtualization.

### Blank rows or gaps appear while scrolling

**Symptoms**: White space or missing rows visible briefly during scrolling.

**Cause**: Buffer size configured too small for current scroll pattern.

**Solution**: Increase [rowBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#rowbuffer) property to 8-10 rows.

### Blank columns appear while scrolling horizontally

**Symptoms**: White space or missing columns visible briefly during horizontal scrolling.

**Cause**: Column buffer size configured too small for current scroll pattern.

**Solution**: Increase [columnBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#columnbuffer) property to 8-10 columns.

### Too many DOM nodes with column virtualization

**Symptoms**: Slow rendering or high memory use in a grid with many columns.

**Cause**: Column buffer size is too large.

**Solution**: Reduce [columnBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#columnbuffer) property to 2-3.

### Column virtualization does not take effect

**Symptoms**: All columns render in the DOM even though `virtualDomType` is `'Column'` or `'Both'`.

**Cause**: A column uses an automatic width, or `autoRowHeight: true` is used with column templates.

**Solution**: Set a pixel `width`, or leave the width unset to use the default 200 pixels, and remove `autoRowHeight` when column templates are used.

### Grid freezes or becomes unresponsive

**Symptoms**: Grid becomes unresponsive during scrolling or data interaction.

**Cause**: Too many DOM nodes being rendered due to buffer being too large.

**Solution**: For datasets exceeding 100,000 rows, reduce [rowBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#rowbuffer) property to 2-3.

### Scrollbar position appears incorrect

**Symptoms**: Scrollbar thumb position does not match expected row position or scrollbar jumps.

**Cause**: Row heights are inconsistent or dynamic height calculations conflict with virtualization.

**Solution**: Use consistent row heights with fixed [rowHeight](https://ej2.syncfusion.com/react/documentation/api/grid#rowheight) property or implement [setRowHeight](https://ej2.syncfusion.com/react/documentation/api/grid#setrowheight) callback that returns consistent values based on row data.

### Memory usage increases during extended scrolling

**Symptoms**: Browser memory increases over time during prolonged grid usage.

**Cause**: Buffer size too large.

**Solution**: Reduce [rowBuffer](https://ej2.syncfusion.com/react/documentation/api/grid/domVirtualizationSettings#rowbuffer) property to 2-3 for very large datasets.

### Data misalignment after sorting or filtering

**Symptoms**: After sort or filter operation, rows appear blank, misaligned, or in wrong position.

**Cause**: Virtualization state not synchronized with data changes.

**Solution**: Force grid re-render by calling the [refresh](https://ej2.syncfusion.com/react/documentation/api/grid#refresh) method when data changes.
