---
layout: post
title: ASP.NET Core TreeGrid Checkbox Column | Syncfusion
description: Learn how to show checkboxes in the tree column of ASP.NET Core TreeGrid, choose hierarchy checkbox modes, select rows programmatically, read checked records, and customize checkbox rows.
platform: grid-sdk
control: Checkbox Column
documentation: ug
---


# Checkbox Column in ASP.NET Core TreeGrid

The ASP.NET Core TreeGrid supports checkbox selection in the tree column. Checkboxes render only in the tree column, which is the column set by the [`treeColumnIndex`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_TreeColumnIndex) property. To show a checkbox, set the [`showCheckbox`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGridColumn.html#Syncfusion_EJ2_TreeGrid_TreeGridColumn_ShowCheckbox) property of the [`e-treegrid-column`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGridColumns.html) tag helper to `true`.

The way a checkbox affects the records under it is set by the [`hierarchyCheckboxMode`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_HierarchyCheckboxMode) property. The default value is `Self`.

## Hierarchy checkbox modes

The `hierarchyCheckboxMode` property accepts one of three values:

Mode | Behavior
-----|-----
`Self` | Only the clicked row is selected. Its parent and child rows are not affected. This is the default.
`Hierarchy` | Selecting a row selects all of its descendants (children, grandchildren, and so on) and updates the state of its parent rows.
`FilteredHierarchy` | Works like `Hierarchy`, but the cascade applies only to the rows that match the current filter or search. Filtered-out descendants are not selected.

You can change the mode at run time. The following example adds a dropdown list that sets `hierarchyCheckboxMode` to `self`, `hierarchy`, or `filteredHierarchy`. The grid also enables filtering and a toolbar with Search and Delete. Use the filter or search, then select a parent row to see how `FilteredHierarchy` limits the cascade.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs8/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs8/checkbox-column-cs8.cs %}
{% endhighlight %}
{% endtabs %}

N> The `autoCheckHierarchy` property is not documented on this page. Its value is set from `hierarchyCheckboxMode` when the grid renders, so a value set directly is overwritten. To keep parent-to-child selection, set `hierarchyCheckboxMode` to `Hierarchy`. `FilteredHierarchy` also cascades, but only through the rows that match the current filter or search.

## Enable hierarchical selection

The following example enables hierarchical selection by setting `hierarchyCheckboxMode` to `Hierarchy` on the TreeGrid and the `showCheckbox` property of the **Task Name** column to `true`. Selecting a parent record's checkbox selects the checkboxes of all its child records.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs1/checkbox-column-cs1.cs %}
{% endhighlight %}
{% endtabs %}

N> The `showCheckbox` property takes effect only on the tree column, which is the column set by `treeColumnIndex`.

## Programmatically select checkboxes

The TreeGrid selects checkboxes in code with the [`selectCheckboxes`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#selectcheckboxes) method. This method accepts an array of row indexes and checks the checkbox of each row. Get the TreeGrid instance with `document.getElementById('TreeGrid').ej2_instances[0]`.

In `Hierarchy` mode, selecting a parent row also selects its child rows, so you do not need to pass the indexes of the child rows.

The following example selects checkboxes for the rows at indexes 2, 3, 4, and 5 when the button is clicked.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs2/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs2/checkbox-column-cs2.cs %}
{% endhighlight %}
{% endtabs %}

## Get checked record details

The TreeGrid provides two methods that return the state of the checked checkboxes:

* [`getCheckedRecords`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#getcheckedrecords): Returns an array of data objects for all checked records.
* [`getCheckedRowIndexes`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#getcheckedrowindexes): Returns an array of row indexes for all checked records.

The following example shows the output of both methods when the buttons are clicked.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs3/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs3/checkbox-column-cs3.cs %}
{% endhighlight %}
{% endtabs %}

## Render checkboxes in checked state at initial rendering

To render checkboxes in a checked state during the first render, call the [`selectCheckboxes`](https://ej2.syncfusion.com/aspnetcore/documentation/api/treegrid#selectcheckboxes) method inside the [`dataBound`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_DataBound) event. The `dataBound` event runs after the data renders. The `initialRender` property is `true` only during that first render, so the handler selects the checkboxes once.

The following example selects the checkboxes for the rows at indexes 2, 3, 4, and 5 on the initial render.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs4/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs4/checkbox-column-cs4.cs %}
{% endhighlight %}
{% endtabs %}

## Hide checkbox for parent rows

The [`rowDataBound`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_RowDataBound) event runs for each row after it binds. Its arguments include the row element, so you can change the row before it appears. Use this event to hide the checkbox of a row based on its data.

The following example hides the checkboxes of parent rows. A row is a parent when `hasChildRecords` is `true`. The example sets the `display` style of the `.e-checkbox-wrapper` element to `none`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs5/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs5/checkbox-column-cs5.cs %}
{% endhighlight %}
{% endtabs %}

## Hide checkbox for child rows

The following example hides the checkboxes of child rows. The condition is the reverse of the previous example: a row without child records is a child row.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs6/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs6/checkbox-column-cs6.cs %}
{% endhighlight %}
{% endtabs %}

## Change row background color on checkbox change

The [`checkboxChange`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.TreeGrid.TreeGrid.html#Syncfusion_EJ2_TreeGrid_TreeGrid_CheckboxChange) event runs when a checkbox state changes. Its arguments include `checked`, which is `true` when the checkbox is now checked.

The example finds the checked rows in the grid element and adds the `bgcolor` class to each row's `tr` element. It removes the class from rows that are cleared. The `bgcolor` style is defined in a `style` block in the same view.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs7/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Checkbox.cs" %}
{% include code-snippet/grid-sdk/asp-net-core/tree-grid/columns/checkbox-column-cs7/checkbox-column-cs7.cs %}
{% endhighlight %}
{% endtabs %}
