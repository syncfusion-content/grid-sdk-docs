---
layout: post
title: ASP.NET Core TreeGrid Tree Column | Syncfusion
description: Learn how to show expand and collapse icons in the tree column of ASP.NET Core TreeGrid, customize icons and indentation, and keep expanded and collapsed states.
platform: grid-sdk
control: Tree Column
documentation: ug
---


# Tree Column in ASP.NET Core TreeGrid

The ASP.NET Core TreeGrid shows parent-child records with expand and collapse icons in the tree column. Set the [`treeColumnIndex`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_TreeColumnIndex) property to the index of the column that shows these icons. The TreeGrid counts column indexes from `0`. Set the [`childMapping`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_ChildMapping) property to the name of the field that holds the child records.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
<ejs-treegrid id="TreeGrid" dataSource="ViewBag.datasource" treeColumnIndex="2" childMapping="Children">
    <e-treegrid-columns>
        <!-- Other TreeGrid column definitions -->
    </e-treegrid-columns>
</ejs-treegrid>
{% endhighlight %}
{% endtabs %}

## Change expand and collapse icon

The default expand and collapse icons come from CSS. To replace them, override the `::before` pseudo-element of the `.e-treegridexpand` and `.e-treegridcollapse` classes. The `content` property sets the character that the icon shows.

```css
.e-treegrid .e-treegridexpand::before {
  content: '\2795';
}

.e-treegrid .e-treegridcollapse::before {
  content: '\2796';
}
```

The following example replaces the icons with plus and minus characters. The CSS rules are in a `style` block in the same view.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Tree.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs1/tree-column-cs1.cs %}
{% endhighlight %}
{% endtabs %}

## Change indent space of tree column cell text

To change the indent of the text in leaf rows, add a CSS class to the tree column cells of those rows with the [`queryCellInfo`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_QueryCellInfo) event.

The following example runs the `queryCellInfo` event for each cell. When the row has no child records and the cell is in the tree column, the handler adds the `indents` class to the cell. The `indents` class sets `text-indent` to `20px` in a `style` block in the same view.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs2/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Tree.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs2/tree-column-cs2.cs %}
{% endhighlight %}
{% endtabs %}

## Render parent rows in collapsed state

Set the [`enableCollapseAll`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_EnableCollapseAll) property to `true` to collapse all parent rows during the initial render. Child rows stay hidden until the user expands their parent.

The following example renders all parent rows in a collapsed state.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs3/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Tree.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs3/tree-column-cs3.cs %}
{% endhighlight %}
{% endtabs %}

## Retain expanded and collapsed state

To keep the expanded or collapsed state of parent rows on the initial render, set the [`expandStateMapping`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_ExpandStateMapping) property. This property names a field in each data object. The TreeGrid reads the field value of each parent row. A value of `true` expands the row, and a value of `false` collapses it.

The following example uses the `IsExpanded` field. The data source sets `IsExpanded` to `true` or `false` for each parent row.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs4/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Tree.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs4/tree-column-cs4.cs %}
{% endhighlight %}
{% endtabs %}

## Persist expanded and collapsed states on page refresh using localStorage

The TreeGrid does not keep the expanded and collapsed state of rows after a page refresh by default. To keep these states, save the state in the browser's `localStorage` and restore it when the grid renders.

1. Save the primary key of each collapsed row in the [`collapsed`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_Collapsed) event. Use the [setItem](https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem) method of `localStorage` to store the keys. Remove the key of a row in the [`expanded`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_Expanded) event.
2. On page refresh, the [`dataBound`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_DataBound) event runs. In that event, read the saved keys with the [getItem](https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem) method of `localStorage`.
3. Collapse each saved row with the [`collapseByKey`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#collapsebykey) method. Pass the primary key value of the row to the method.

The primary key is the field that has the [`isPrimaryKey`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGridColumn.html#Syncfusion_EJ2_TreeGrid_TreeGridColumn_IsPrimaryKey) property set to `true`. The example sets `isPrimaryKey` on the **Task ID** column. The `initialRender` property of the TreeGrid is `true` only during the first render. The `dataBound` handler checks this property, so the saved rows collapse only on the first render.

The following example stores the collapsed keys under the `collapsingData` key in `localStorage`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs5/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Tree.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs5/tree-column-cs5.cs %}
{% endhighlight %}
{% endtabs %}

## Programmatically expand and collapse a row

Call the following methods on the TreeGrid instance to expand and collapse rows from code. Get the instance with `document.getElementById('TreeGrid').ej2_instances[0]`.

* [`expandAll`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#expandall): Expands all rows. Use `treegrid.expandAll()`.
* [`collapseAll`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#collapseall): Collapses all rows. Use `treegrid.collapseAll()`.
* [`expandAtLevel`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#expandatlevel): Expands the records at a hierarchy level. Pass the level as the parameter, for example `treegrid.expandAtLevel(0)`.
* [`collapseAtLevel`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#collapseatlevel): Collapses the records at a hierarchy level. For example, `treegrid.collapseAtLevel(0)`.
* [`expandByKey`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#expandbykey): Expands a record by its primary key value. For example, `treegrid.expandByKey(1)`.
* [`collapseByKey`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#collapsebykey): Collapses a record by its primary key value. For example, `treegrid.collapseByKey(1)`.
* [`expandRow`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#expandrow): Expands the child rows of a row. Pass the row element, for example `treegrid.expandRow(tr)`.
* [`collapseRow`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#collapserow): Collapses the child rows of a row. Pass the row element, for example `treegrid.collapseRow(tr)`.

## Expand and collapse action events

The TreeGrid raises an event before and after each expand or collapse action. Use these events to run code when the user clicks an expand or collapse icon.

* [`expanding`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_Expanding): Runs before a row expands.
* [`expanded`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_Expanded): Runs after a row expands.
* [`collapsing`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_Collapsing): Runs before a row collapses.
* [`collapsed`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_Collapsed): Runs after a row collapses.

The following example shows a message for each event. Each handler sets the message in a `p` element above the grid.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs6/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Tree.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/tree-column-cs6/tree-column-cs6.cs %}
{% endhighlight %}
{% endtabs %}
