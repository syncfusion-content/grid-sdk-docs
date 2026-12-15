---
layout: post
title: Checkbox Column in React TreeGrid component | Syncfusion
description: Learn how to show checkboxes in the tree column of React TreeGrid, choose hierarchy checkbox modes, select rows programmatically, read checked records, and customize checkbox rows.
control: Checkbox column
platform: grid-sdk
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Checkbox Column in React TreeGrid

The Syncfusion® React TreeGrid supports checkbox selection in the tree column. Checkboxes render only in the tree column, which is the column set by [treeColumnIndex](https://ej2.syncfusion.com/react/documentation/api/treegrid#treecolumnindex). To show a checkbox, set the [showCheckbox](https://ej2.syncfusion.com/react/documentation/api/treegrid/column#showcheckbox) property of that column to `true`.

The way a checkbox affects the records under it is set by the [hierarchyCheckboxMode](https://ej2.syncfusion.com/react/documentation/api/treegrid#hierarchycheckboxmode) property. The default value is `self`.

## Hierarchy checkbox modes

The `hierarchyCheckboxMode` property accepts one of three values:

Mode | Behavior
-----|-----
`self` | Only the clicked row is selected. Its parent and child rows are not affected. This is the default.
`hierarchy` | Selecting a row selects all of its descendants (children, grandchildren, and so on) and updates the state of its parent rows.
`filteredHierarchy` | Works like `hierarchy`, but the cascade applies only to the rows that match the current filter or search. Filtered-out descendants are not selected.

You can change the mode at run time. The following example adds a dropdown list that sets `hierarchyCheckboxMode` to `self`, `hierarchy`, or `filteredHierarchy`. The grid also enables filtering and a toolbar with Search and Delete. Use the filter or search, then select a parent row to see how `filteredHierarchy` limits the cascade.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs8/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs8/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs8" %}

> `autoCheckHierarchy` is no longer documented. Its value is set from `hierarchyCheckboxMode` at render time, so a value you set directly is overwritten. If you used `autoCheckHierarchy` set to true, set `hierarchyCheckboxMode` to 'hierarchy' to keep parent-to-child selection. `filteredHierarchy` also cascades, but only through the rows that match the current filter or search.

## Enable hierarchical selection

The following example enables hierarchical selection by setting `hierarchyCheckboxMode` to `'hierarchy'` on the TreeGrid and the `showCheckbox` property of the **Task Name** column to `true`. Selecting a parent record's checkbox selects the checkboxes of all its child records.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs1/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs1" %}

> The `showCheckbox` property takes effect only on the tree column, which is the column set by `treeColumnIndex`.

## Programmatically select checkboxes

The TreeGrid selects checkboxes in code with the [selectCheckboxes](https://ej2.syncfusion.com/react/documentation/api/treegrid#selectcheckboxes) method. This method accepts an array of row indexes and checks the checkbox of each row.

In `hierarchy` mode, selecting a parent row also selects its child rows, so you do not need to pass the indexes of the child rows.

The following example selects checkboxes for the rows at indexes 2, 3, 4, and 5 when the button is clicked.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs2/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs2/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs2" %}

## Get checked record details

The TreeGrid provides two methods that return the state of the checked checkboxes:

* [getCheckedRecords](https://ej2.syncfusion.com/react/documentation/api/treegrid#getcheckedrecords): Returns an array of data objects for all checked records.
* [getCheckedRowIndexes](https://ej2.syncfusion.com/react/documentation/api/treegrid#getcheckedrowindexes): Returns an array of row indexes for all checked records.

The following example shows the output of both methods when the buttons are clicked.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs3/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs3/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs3" %}

## Render checkboxes in checked state at initial rendering

To render checkboxes in a checked state during the first render, call the [selectCheckboxes](https://ej2.syncfusion.com/react/documentation/api/treegrid#selectcheckboxes) method inside the [dataBound](https://ej2.syncfusion.com/react/documentation/api/treegrid#databound) event. The `dataBound` event runs after the data renders. The [initialRender](https://ej2.syncfusion.com/react/documentation/api/treegrid#initialrender) property is `true` only during that first render, so the handler selects the checkboxes once.

The following example selects the checkboxes for the rows at indexes 2, 3, 4, and 5 on the initial render.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs4/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs4/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs4" %}

## Hide checkbox for parent rows

The [rowDataBound](https://ej2.syncfusion.com/react/documentation/api/treegrid#rowdatabound) event runs for each row after it binds. Its arguments include the row element, so you can change the row before it appears. Use this event to hide the checkbox of a row based on its data.

The following example hides the checkboxes of parent rows. A row is a parent when `hasChildRecords` is `true`. The example sets the `display` style of the `.e-checkbox-wrapper` element to `none`.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs5/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs5/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs5" %}

## Hide checkbox for child rows

The following example hides the checkboxes of child rows. The condition is the reverse of the previous example: a row without child records is a child row.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs6/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs6/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs6" %}

## Change row background color on checkbox change

The [checkboxChange](https://ej2.syncfusion.com/react/documentation/api/treegrid#checkboxchange) event runs when a checkbox state changes. Its arguments include `checked`, which is `true` when the checkbox is now checked.

The example finds the checked rows in the grid element and adds the `bgcolor` class to each row's `tr` element. It removes the class from rows that are cleared. The `bgcolor` style is defined in the `index.css` file of the sample.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs7/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/checkbox-column-cs7/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/checkbox-column-cs7" %}
