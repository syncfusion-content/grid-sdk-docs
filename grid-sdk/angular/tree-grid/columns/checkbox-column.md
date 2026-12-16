---
layout: post
title: Checkbox Column in Angular TreeGrid component | Syncfusion
description: Learn how to enable and customize checkbox columns in Angular TreeGrid, including hierarchy checkbox modes, row selection and checkbox behavior.
platform: grid-sdk
control: Checkbox Columns  
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Checkbox Column in Angular TreeGrid

The Syncfusion<sup style="font-size:70%">&reg;</sup> Angular TreeGrid component supports checkbox selection in the tree column. Checkboxes are rendered only in the tree column, which is the column at the [treeColumnIndex](https://ej2.syncfusion.com/angular/documentation/api/treegrid#treecolumnindex). To show a checkbox, set the [column.showCheckbox](https://ej2.syncfusion.com/angular/documentation/api/treegrid/column#showcheckbox) property to true.

The way a checkbox affects the records under it is controlled by the [hierarchyCheckboxMode](https://ej2.syncfusion.com/angular/documentation/api/treegrid#hierarchycheckboxmode) property. The default value is `self`.

>* The `autoCheckHierarchy` property is hidden in the current API. Use `hierarchyCheckboxMode` instead. Setting `hierarchyCheckboxMode` to `hierarchy` gives the parent-to-child selection that `autoCheckHierarchy` used to provide.

## Hierarchy checkbox modes

The `hierarchyCheckboxMode` property accepts one of three values:

Mode | Behavior
-----|-----
`self` | Only the clicked row is selected. Its child and parent rows are not affected. This is the default.
`hierarchy` | Selecting a row selects all of its descendants (children, grandchildren, and so on) and updates the state of its parent rows.
`filteredHierarchy` | Behaves like `hierarchy`, but the cascade applies only to the records that match the current filter or search. Descendants hidden by the filter are excluded from the cascade.

The mode can be changed at run time. The following example adds a dropdown list that sets `hierarchyCheckboxMode` to `self`, `hierarchy` or `filteredHierarchy`. The grid also enables filtering and a toolbar with Search and Delete, so you can see how `filteredHierarchy` applies to the filtered rows.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs8/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs8/src/main.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs8/src/datasource.ts %}
{% endhighlight %}
{% highlight css tabtitle="app.style.css" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs8/src/app.style.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs8" %}

## Enable hierarchical selection

The following example enables hierarchical selection by setting `hierarchyCheckboxMode` to `hierarchy` and the `showCheckbox` property of the `taskName` column to true. Selecting a parent checkbox selects the checkboxes of all its child records.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs1" %}

>* The `column.showCheckbox` property is used only for the column at `treeColumnIndex`.

## Programmatically select checkboxes 

The TreeGrid allows programmatic checkbox selection using the [selectCheckboxes](https://ej2.syncfusion.com/angular/documentation/api/treegrid#selectcheckboxes) method. This method accepts an array of row indexes and checks the checkboxes of those rows.

In `hierarchy` mode, selecting a parent row also selects its child rows, so passing the indexes of the child rows is unnecessary.

The following example selects the checkboxes of the rows at indexes 2, 3, 4 and 5 when the button is clicked.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs2/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs2/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs2" %}

## Get checked record details

The TreeGrid provides methods to read the checked rows:

* [getCheckedRecords](https://ej2.syncfusion.com/angular/documentation/api/treegrid#getcheckedrecords): Returns an array of the data objects of all checked records.

* [getCheckedRowIndexes](https://ej2.syncfusion.com/angular/documentation/api/treegrid#getcheckedrowindexes): Returns an array of the row indexes of all checked records.

The following example shows the details of the checked records and their row indexes when the matching button is clicked.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs7/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs7/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs7" %}

## Render checkbox in checked state at initial rendering 

To render checkboxes in the checked state when the grid loads, call the [selectCheckboxes](https://ej2.syncfusion.com/angular/documentation/api/treegrid#selectcheckboxes) method in the [dataBound](https://ej2.syncfusion.com/angular/documentation/api/treegrid#databound) event. Check the [initialRender](https://ej2.syncfusion.com/angular/documentation/api/treegrid#initialrender) property so that the selection runs only during the first rendering.

The following example selects the rows at indexes 2, 3, 4 and 5 during the initial rendering.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs3/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs3/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs3" %}

## Hide checkbox for parent rows 

The [rowDataBound](https://ej2.syncfusion.com/angular/documentation/api/treegrid#rowdatabound) event runs for each row as it is rendered. The event args give the row element in `args.row` and the record in `args.data`. A parent row is a record that has child records, so the example checks `args.data.hasChildRecords`.

The following example hides the checkboxes of parent rows by setting the `display` style of the checkbox wrapper to `none`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs4/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs4/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs4" %}

## Hide checkbox for child rows 

The same approach hides the checkboxes of child rows. A child row is a record without child records, so the example checks `!args.data.hasChildRecords`.

The following example hides the checkboxes of child rows and keeps the checkboxes of parent rows.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs6/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs6/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs6" %}

## Change row background color on checkbox change event

The [checkboxChange](https://ej2.syncfusion.com/angular/documentation/api/treegrid#checkboxchange) event runs when a checkbox is checked or unchecked. The example handles it by adding the `bgcolor` CSS class to the rows whose checkboxes are checked, and removing the class from rows whose checkboxes are cleared. The rows are found through the checkbox state classes in the grid element. A `setTimeout` call makes the update run after the checkbox state has changed.

The `bgcolor` class is defined in the component styles of the example.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs5/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/grid-sdk/angular/treegrid/checkbox-column-cs5/src/main.ts %} 
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/tree-grid/checkbox-column-cs5" %}
