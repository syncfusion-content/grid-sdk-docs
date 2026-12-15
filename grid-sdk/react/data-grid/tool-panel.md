---
layout: post
title: Tool Panel in React Grid | Syncfusion
description: Learn how to use the Tool Panel sidebar in the React Data Grid to manage columns, filters, record editing and custom content from one place.
control: Tool Panel
platform: grid-sdk
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Tool Panel in React Grid

The Tool Panel is a collapsible side bar at the left or right edge of the Grid. It brings column management, filtering, record editing and custom content into one workspace without separate dialogs or menus.

Each panel appears as a tab button on the side bar. Clicking a button opens or switches to that panel, and clicking the active button collapses the side bar.

Key features of the Tool Panel:

* **Built-in panels**: Includes `Columns` (show/hide, reorder, row grouping and aggregates), `Filters` (column-level filtering) and `Edit` (bulk or single-row editing of selected records).
* **Custom panels**: Render custom UI or summary content using a `Custom` panel with a `template`.
* **Flexible layout**: Position the side bar on the `Left` or `Right`, set its `width` and choose `Push` (resizes the Grid) or `Over` (overlays the Grid) display mode.

## Enable the tool panel

Set the `enableToolPanel` property to `true` and choose the panels to show in the `toolPanelSettings.toolPanels` property. The built-in panels are `Columns`, `Filters` and `Edit`. A `Custom` panel renders custom content through the `template` property.

> The tool panel requires the **SideBar** module in addition to the modules of the enabled panels. Inject the required modules into the Grid using the `Inject` component.

| Panel | Required modules |
|-------|------------------|
| `Columns` | `SideBar`, `ColumnChooser` (add `Reorder` for column reordering, `Group` and `Aggregate` for the row group and values drop areas) |
| `Filters` | `SideBar`, `Filter` |
| `Edit` | `SideBar`, `Edit`, `Selection` |
| `Custom` | `SideBar` |

Each item in `toolPanels` is either the panel type name (for example `'Columns'`) or an object. In the object form only `type` is required for the built-in panels; `id` and `headerText` are optional. A `Custom` panel needs the `template` property.

| Property | Description |
|----------|-------------|
| `toolPanels` | Panels shown in the side bar, in order. |
| `position` | Side bar position: `Left` or `Right`. |
| `type` | How the side bar opens. `Push` opens the side bar beside the Grid and shrinks the Grid content; `Over` opens it on top of the Grid content without resizing it. |
| `width` | Width of the side bar in pixels. |

## Columns and Filters panel

The Columns tool panel provides tools for customizing the Data Grid layout and organizing data. Column visibility, grouping, aggregation, and column reordering are available from a single side bar panel.

The Filters tool panel provides a single interface for managing Data Grid filters. It displays all filterable columns in one panel, making it possible to view, apply, and modify filters without opening individual column filter menus.

To use them, add `Columns` and `Filters` to `toolPanels`.

### Reorder columns

Column reordering places the most important columns first. Open the Columns panel and drag a column to a new position in the list. The Data Grid updates to match.

### Group and aggregate by drag and drop

Grouping and aggregates summarize records without writing queries. The Columns panel provides two drop areas:

* **Row Groups** - drop a column here to group the Data Grid by that column. Remove the column to ungroup.
* **Values** - drop a column here to show a summary such as Sum or Average for it.

The sample below shows the Columns and Filters panels together.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs1/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/tool-panel-cs1" %}

## Edit panel

The **Edit** panel changes records from the side bar. Select one or more rows in the Grid, change a value in the panel and the new value is applied to all selected rows. This is useful for updating many records at once.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs2/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs2/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs2/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs2/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/tool-panel-cs2" %}

## Custom panel

The **Custom** panel shows content defined by the application, such as a summary, notes or links. Add an object with `type` set to `Custom` and define the content in the `template` property. The `id` and `headerText` properties are optional.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs3/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs3/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs3/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/tool-panel-cs3/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/tool-panel-cs3" %}

