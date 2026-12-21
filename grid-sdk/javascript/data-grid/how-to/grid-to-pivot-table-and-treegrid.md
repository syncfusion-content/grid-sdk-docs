---
layout: post
title: Switch between JavaScript Grid views | Syncfusion
description: Learn how to switch the Syncfusion JavaScript Data Grid between a Pivot Table and a TreeGrid.
platform: grid-sdk
control: Grid views
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Switch between Grid views in JavaScript Data Grid

The JavaScript Data Grid can be switched between alternative views based on the structure and purpose of the displayed data. This page demonstrates switching from the Data Grid to a Pivot Table and switching from the Data Grid to a TreeGrid.

## Grid to Pivot Table

The Grid to Pivot Table sample displays order records in a Data Grid and a Pivot Table using the same local data source. A Switch control determines which view is visible.

The Data Grid is configured with paging, sorting, filtering, grouping, and a page size of 10 records. Its columns display order, customer, date, product, category, quantity, total amount, and status information. The grid also groups the records by the **Category** field.

The Pivot Table arranges the order data with **Category** and **Ship Country** as rows, **Order Status**, **Payment Status**, and **Priority** as columns, **Quantity** and **Total Amount** as values, and **Payment Method** as a filter. The Pivot Table enables the grouping bar and field list and formats the **Total Amount** value using `C2`. Turning on the Switch hides the Data Grid and refreshes the Pivot Table. Turning it off hides the Pivot Table and refreshes the Data Grid.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/grid/GridtoPivot/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/grid/GridtoPivot/index.html %}
{% endhighlight %}
{% highlight js tabtitle="datasource.js" %}
{% include code-snippet/grid-sdk/javascript/grid/GridtoPivot/datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/grid/GridtoPivot" %}

## Grid to TreeGrid

The Grid to TreeGrid sample displays project task records in either a flat Data Grid or a hierarchical TreeGrid. A Switch control determines which view is visible.

The `sampleData` collection contains parent tasks with child tasks in the `subtasks` field. The Data Grid converts this hierarchical collection into a flat collection using a recursive `flattenTasks` function. The TreeGrid binds the original hierarchical collection and uses `subtasks` through `childMapping`. Both views use a height of 300 pixels, paging with a page size of 10, and the task-related columns. Turning on the Switch hides the Data Grid and refreshes the TreeGrid.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/grid/GridtoTreeGrid/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/grid/GridtoTreeGrid/index.html %}
{% endhighlight %}
{% highlight js tabtitle="datasource.js" %}
{% include code-snippet/grid-sdk/javascript/grid/GridtoTreeGrid/datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/grid/GridtoTreeGrid" %}
