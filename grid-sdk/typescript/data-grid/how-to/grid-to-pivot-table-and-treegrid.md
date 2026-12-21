---
layout: post
title: Switch between TypeScript Grid views | Syncfusion
description: Learn how to switch the Syncfusion TypeScript Data Grid between a Pivot Table and a TreeGrid.
platform: grid-sdk
control: Grid views
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Switch between Grid views in TypeScript Data Grid

The TypeScript Data Grid can be switched between alternative views based on the structure and purpose of the displayed data. This page demonstrates switching from the Data Grid to a Pivot Table and switching from the Data Grid to a TreeGrid.

## Grid to Pivot Table

The Grid to Pivot Table sample displays order records in a Data Grid and a Pivot Table using the same local data source. A Switch control determines which view is visible.

The Data Grid is configured with paging, sorting, filtering, grouping, and a page size of 10 records. Its columns display order, customer, date, product, category, quantity, total amount, and status information. The grid also groups the records by the **Category** field.

The Pivot Table arranges the order data using the following settings:

* **Rows:** Category and Ship Country.
* **Columns:** Order Status, Payment Status, and Priority.
* **Values:** Quantity and Total Amount.hg
* **Filters:** Payment Method.

The Pivot Table enables the grouping bar and field list and formats the **Total Amount** value using the `C2` format. When the Switch is turned on, the Data Grid container is hidden and the Pivot Table container is shown. The Pivot Table is refreshed before it is displayed. Turning off the Switch hides the Pivot Table and refreshes the Data Grid.

The following example demonstrates switching from the Data Grid to the Pivot Table.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/grid/GridtoPivot/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/grid/GridtoPivot/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/grid/GridtoPivot" %}

## Grid to TreeGrid

The Grid to TreeGrid sample displays project task records in either a flat Data Grid or a hierarchical TreeGrid. A Switch control determines which view is visible.

The **sampleData** collection contains parent tasks with child tasks in the `subtasks` field. The Data Grid converts this hierarchical collection into a flat collection using a recursive `flattenTasks` function. Each parent and child task is added to the flat data source, allowing all records to be displayed in tabular rows.

The TreeGrid binds the original hierarchical collection and uses the `subtasks` field through the `childMapping` property. The `treeColumnIndex` property specifies the first column as the TreeGrid column. This preserves the parent-child relationship and displays the task hierarchy.

Both views use a height of 300 pixels, paging with a page size of 10 records, and the task-related columns. The Switch control hides the Data Grid and shows the TreeGrid when checked. It refreshes the newly displayed component after the view changes.

The following example demonstrates switching from the Data Grid to the TreeGrid.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/grid-sdk/typescript/grid/GridtoTreeGrid/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/typescript/grid/GridtoTreeGrid/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/typescript/grid/GridtoTreeGrid" %}
