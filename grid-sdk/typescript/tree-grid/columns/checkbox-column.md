---
layout: post
title: Checkbox Column in TypeScript TreeGrid component | Syncfusion
description: Learn how to show checkboxes in the tree column of the TypeScript TreeGrid, select them hierarchically, read checked records and customize their rows.
platform: grid-sdk
control: Checkbox column
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Checkbox Column in TypeScript TreeGrid

The TreeGrid supports checkbox selection in the tree column. Checkboxes are rendered only in the tree column, which is the column at the [`treeColumnIndex`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#treecolumnindex). To show a checkbox, set the [`showCheckbox`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid/column#showcheckbox) property of the column to true.

## Hierarchy checkbox modes

The [`hierarchyCheckboxMode`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#hierarchycheckboxmode) property controls how checking a row affects the records related to it. It accepts one of three values. The default is `self`.

Mode | Behavior
-----|-----
`self` | Only the clicked row changes. Its child and parent rows are not affected. This is the default.
`hierarchy` | Selecting a row selects all of its descendants (children, grandchildren, and so on) and updates the state of its parent rows.
`filteredHierarchy` | Behaves like `hierarchy`, but the cascade applies only to the rows that match the current filter or search. Descendants hidden by the filter are excluded.

You can change the mode at run time by setting the property again. The following example adds a dropdown list that sets `hierarchyCheckboxMode` to `self`, `hierarchy` or `filteredHierarchy`. The grid also enables filtering and a toolbar with Search and Delete, so you can see how `filteredHierarchy` applies to the filtered rows.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs8/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs8/index.html %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs8/datasource.ts %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs8/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs8" %}

> `autoCheckHierarchy` is no longer documented. Its value is set from `hierarchyCheckboxMode` at render time, so a value you set directly is overwritten. If you used `autoCheckHierarchy: true`, set `hierarchyCheckboxMode: 'hierarchy'` to keep parent-to-child selection. `filteredHierarchy` also cascades, but only through the rows that match the current filter or search.

## Enable hierarchical selection

The following table lists the members used for checkbox selection.

Member | Type | Description
-----|-----|-----
[`hierarchyCheckboxMode`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#hierarchycheckboxmode) | `string` | Sets how checking a row affects its related rows: `self`, `hierarchy` or `filteredHierarchy`. The default is `self`.
[`showCheckbox`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid/column#showcheckbox) | `boolean` | Renders a checkbox in the column. Applies to the tree column only.
[`selectCheckboxes`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#selectcheckboxes) | method | Checks the rows at the given row indexes.
[`getCheckedRecords`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#getcheckedrecords) | method | Returns the data objects of all checked records.
[`getCheckedRowIndexes`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#getcheckedrowindexes) | method | Returns the row indexes of all checked records.
[`checkboxChange`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#checkboxchange) | event | Triggers when a checkbox is checked or unchecked.

The following example enables hierarchical selection by setting `hierarchyCheckboxMode: 'hierarchy'` and the `showCheckbox` property of the `taskName` column. Selecting a parent checkbox selects the checkboxes of all its child records.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs1" %}

> The `showCheckbox` property of a column is used only when the column is the tree column, the column at the [`treeColumnIndex`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#treecolumnindex).

## Programmatically select checkboxes

Use the [`selectCheckboxes`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#selectcheckboxes) method to check the checkboxes of rows. The method accepts an array of row indexes.

In `hierarchy` mode, when you pass the index of a parent record, the checkboxes of all its child records are selected too. You do not need to pass the child indexes as well.

> Row indexes start at zero.

The following example selects checkboxes of the rows at indexes 2, 3, 4 and 5 when the **Select Checkboxes** button is clicked.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs2" %}

## Get checked record details

The TreeGrid provides two methods to read the checked rows:

* [`getCheckedRecords`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#getcheckedrecords) returns an array of the data objects of all checked records. Use it when you need the values of the records, for example to save them.
* [`getCheckedRowIndexes`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#getcheckedrowindexes) returns an array of the row indexes of all checked records. Use it when you need the position of the rows, for example to select or update the rows again later.

Call these methods after the user changes a checkbox, for example in the [`checkboxChange`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#checkboxchange) event, to read the current state.

The following example shows the details of the checked records and their row indexes when the matching button is clicked.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs3/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs3" %}

## Render checkboxes in checked state at initial rendering

Combine the [`selectCheckboxes`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#selectcheckboxes) method with the [`dataBound`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#databound) event to render checkboxes in the checked state when the grid loads.

The `dataBound` event runs after each data binding. Check the [`initialRender`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#initialrender) property so that the selection runs only during the first rendering.

The following example checks the rows at indexes 2, 3, 4 and 5 during the initial rendering.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs4/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs4" %}

## Hide checkbox for parent rows

Use the [`rowDataBound`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#rowdatabound) event to change the checkboxes of individual rows. The event args give the row element in `args.row` and the record in `args.data`. The event runs once for each row as it is rendered.

A parent row is a record that has child records, so the example checks `args.data.hasChildRecords` to find the parent rows.

The following example hides the checkboxes of parent rows.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs5/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs5" %}

## Hide checkbox for child rows

The same approach hides the checkboxes of child rows. A child row is a record without child records, so check `!args.data.hasChildRecords` to find the child rows.

The following example hides the checkboxes of child rows and keeps the checkboxes of parent rows.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs6/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs6" %}

## Change row background color on checkbox change

The [`checkboxChange`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#checkboxchange) event runs when a checkbox is checked or unchecked. Inside the event, the example gets the checked row indexes with `getCheckedRowIndexes`. It then uses [`getRowByIndex`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#getrowbyindex) to get each row element and adds or removes the `bgcolor` class. The `setTimeout` call makes the update run after the checkbox state changes.

The `bgcolor` class is defined in the `index.css` file.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs7/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs7/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs7/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/treegrid/checkbox-column-cs7" %}

