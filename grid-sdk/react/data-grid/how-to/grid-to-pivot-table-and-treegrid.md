---
layout: post
title: Switch between React Grid views | Syncfusion
description: Learn how to switch the Syncfusion React Data Grid between a Pivot Table and a TreeGrid.
platform: grid-sdk
control: Grid views
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Switch between Grid views in React Data Grid

The React Data Grid can be switched between alternative views based on the structure and purpose of the displayed data. This page demonstrates switching from the Data Grid to a Pivot Table and switching from the Data Grid to a TreeGrid.

## Grid to Pivot Table

The Grid to Pivot Table sample displays order records in a Grid and a Pivot Table using the same local data source. The `SwitchComponent` determines which view is visible.

The Grid enables paging, sorting, filtering, grouping, and a page size of 10 records. It groups the records by **Category**. The Pivot Table uses **Category** and **Ship Country** as rows, **Order Status**, **Payment Status**, and **Priority** as columns, **Quantity** and **Total Amount** as values, and **Payment Method** as a filter. It enables the grouping bar and field list and formats **Total Amount** using `C2`.

{% tabs %}
{% highlight jsx tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoPivot/app/App.jsx %}
{% endhighlight %}
{% highlight tsx tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoPivot/app/App.tsx %}
{% endhighlight %}
{% highlight jsx tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoPivot/app/datasource.jsx %}
{% endhighlight %}
{% highlight tsx tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoPivot/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/GridtoPivot" %}

## Grid to TreeGrid

The Grid to TreeGrid sample displays project task records in either a flat Grid or a hierarchical TreeGrid. The `SwitchComponent` determines which view is visible.

The `sampleData` collection contains parent tasks and child tasks in `subtasks`. The Grid uses a recursively flattened collection, while the TreeGrid binds the original hierarchy with `childMapping="subtasks"` and `treeColumnIndex={0}`. Both views use a height of 300 pixels and a page size of 10 records.

{% tabs %}
{% highlight jsx tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoTreeGrid/app/App.jsx %}
{% endhighlight %}
{% highlight tsx tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoTreeGrid/app/App.tsx %}
{% endhighlight %}
{% highlight jsx tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoTreeGrid/app/datasource.jsx %}
{% endhighlight %}
{% highlight tsx tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/GridtoTreeGrid/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/GridtoTreeGrid" %}
