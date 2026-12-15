---
layout: post
title: Checkbox Column in Vue TreeGrid component | Syncfusion
description: Learn how to show checkboxes in the tree column of Vue TreeGrid, select them hierarchically, read checked records, and customize checkbox rows.
control: Checkbox column 
platform: grid-sdk
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Checkbox Column in Vue TreeGrid component

The Syncfusion® Vue TreeGrid component supports checkbox selection in the tree column. Checkboxes are rendered only in the tree column, which is the column at the [treeColumnIndex](https://ej2.syncfusion.com/vue/documentation/api/treegrid#treecolumnindex). To show a checkbox, set the [column.showCheckbox](https://ej2.syncfusion.com/vue/documentation/api/treegrid/column#showcheckbox) property to `true`.

The way a checkbox affects the records under it is controlled by the [hierarchyCheckboxMode](https://ej2.syncfusion.com/vue/documentation/api/treegrid#hierarchycheckboxmode) property. The default value is `self`.

> `autoCheckHierarchy` is no longer documented. Its value is set from `hierarchyCheckboxMode` at render time, so a value you set directly is overwritten. If you used `autoCheckHierarchy` set to true, set `hierarchyCheckboxMode` to 'hierarchy' to keep parent-to-child selection. `filteredHierarchy` also cascades, but only through the rows that match the current filter or search.

## Hierarchy checkbox modes

The `hierarchyCheckboxMode` property accepts one of three values:

Mode | Behavior
-----|-----
`self` | Only the clicked row changes. Its parent and child rows are not affected. This is the default.
`hierarchy` | Selecting a row selects all of its descendants (children, grandchildren, and so on) and updates the state of its parent rows.
`filteredHierarchy` | Behaves like `hierarchy`, but the cascade applies only to the rows that match the current filter or search. Descendants hidden by the filter are excluded.

You can change `hierarchyCheckboxMode` at run time. The following example adds a dropdown list that sets the mode to `self`, `hierarchy` or `filteredHierarchy`. The grid also enables filtering and a toolbar with Search and Delete, so you can see how `filteredHierarchy` applies to the filtered rows.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs8/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs8/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs8" %}

## Enable hierarchical selection

The following example sets `hierarchyCheckboxMode` to `'hierarchy'` and sets `showCheckbox` on the tree column. Selecting a parent checkbox selects the checkboxes of all its child records.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs1" %}

> The `column.showCheckbox` property takes effect only on the column that renders the tree cells, which is the column set by `treeColumnIndex`.

## Programmatically select checkboxes

The TreeGrid selects checkboxes in code with the [selectCheckboxes](https://ej2.syncfusion.com/vue/documentation/api/treegrid#selectcheckboxes) method. The method takes an array of row indexes and checks the checkbox of each row.

The sample sets `hierarchyCheckboxMode` to `'hierarchy'`, so passing a parent row index also selects its child checkboxes. You do not need to pass the child indexes.

The following example selects the checkboxes of the rows at indexes 2, 3, 4 and 5 when a button is clicked.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs2" %}

## Get checked record details

The TreeGrid provides two methods that return information about checked rows:

* [getCheckedRecords](https://ej2.syncfusion.com/vue/documentation/api/treegrid#getcheckedrecords): Returns an array of data objects for all checked records.
* [getCheckedRowIndexes](https://ej2.syncfusion.com/vue/documentation/api/treegrid#getcheckedrowindexes): Returns an array of row indexes for all checked records.

The following example shows the checked records and their row indexes when the buttons are clicked.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs3/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs3" %}

## Render checkbox in checked state at initial rendering

To check rows when the TreeGrid first renders, call [selectCheckboxes](https://ej2.syncfusion.com/vue/documentation/api/treegrid#selectcheckboxes) inside the [dataBound](https://ej2.syncfusion.com/vue/documentation/api/treegrid#databound) event. The [initialRender](https://ej2.syncfusion.com/vue/documentation/api/treegrid#initialrender) property of the TreeGrid is `true` only during the first render, so the check runs once.

The following example checks the rows at indexes 2, 3, 4 and 5 on the initial render.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs4/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs4/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs4" %}

## Hide checkbox for parent rows

Use the [rowDataBound](https://ej2.syncfusion.com/vue/documentation/api/treegrid#rowdatabound) event to change a row after the TreeGrid renders it. The event argument gives the row element and the record data. To hide a checkbox, set the `display` style of the `.e-checkbox-wrapper` element in that row.

The following example hides the checkboxes of parent rows. A parent row is a row whose `hasChildRecords` value is `true`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs5/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs5/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs5" %}

## Hide checkbox for child rows

The same approach hides the checkboxes of child rows. Change the condition in the `rowDataBound` handler so that it matches rows without child records.

The following example hides the checkboxes of child rows and keeps the checkboxes of parent rows.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs6/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs6/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs6" %}

## Change row background color on checkbox change event

The [checkboxChange](https://ej2.syncfusion.com/vue/documentation/api/treegrid#checkboxchange) event runs when a checkbox changes state. In the handler, the [getCheckedRowIndexes](https://ej2.syncfusion.com/vue/documentation/api/treegrid#getcheckedrowindexes) method returns the checked rows, and the [getRowByIndex](https://ej2.syncfusion.com/vue/documentation/api/treegrid#getrowbyindex) method returns each row element. The handler adds the `bgcolor` class to checked rows and removes it from unchecked rows.

The handler runs in a `setTimeout` so that the checkbox state is updated before the rows are read. The `bgcolor` style is defined in the style block of the sample.

The following example changes the background color of checked rows.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs7/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs7/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/checkbox-column-cs7" %}
