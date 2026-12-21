---
layout: post
title: Switch between Angular Grid views | Syncfusion
description: Learn how to switch the Syncfusion Angular Data Grid between a Pivot Table and a TreeGrid.
platform: grid-sdk
control: Grid views
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Switch between Grid views in Angular Data Grid

The Angular Data Grid can be switched between alternative views based on the structure and purpose of the displayed data. This page demonstrates switching from the Data Grid to a Pivot Table and switching from the Data Grid to a TreeGrid.

## Grid to Pivot Table

The Grid to Pivot Table sample displays order records in an Angular Grid and Pivot Table using the same local data source. An `ejs-switch` determines which view is visible.

The Grid enables paging, sorting, filtering, grouping, and a page size of 10 records. It groups records by **Category**. The Pivot Table uses **Category** and **Ship Country** for rows, **Order Status**, **Payment Status**, and **Priority** for columns, **Quantity** and **Total Amount** for values, and **Payment Method** as a filter. Turning on the switch hides the Grid and refreshes the Pivot Table.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/grid/GridtoPivot/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/grid-sdk/angular/grid/GridtoPivot/src/datasource.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/data-grid/GridtoPivot" %}

## Grid to TreeGrid

The Grid to TreeGrid sample displays project task records in either a flat Grid or a hierarchical TreeGrid. An `ejs-switch` determines which view is visible.

The `sampleData` collection contains parent tasks and child tasks in `subtasks`. The Grid uses a recursively flattened collection, while the TreeGrid binds the original hierarchy with `childMapping="subtasks"` and `treeColumnIndex="0"`. Both views use a height of 300 pixels and a page size of 10 records.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/grid-sdk/angular/grid/GridtoTreeGrid/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/grid-sdk/angular/grid/GridtoTreeGrid/src/datasource.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/grid-sdk/angular/data-grid/GridtoTreeGrid" %}
