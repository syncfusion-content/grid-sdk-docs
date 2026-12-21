---
layout: post
title: Switch between ASP.NET MVC Grid views | Syncfusion
description: Learn how to switch the Syncfusion ASP.NET MVC Data Grid between a Pivot Table and a TreeGrid.
platform: grid-sdk
control: Grid views
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Switch between Grid views in ASP.NET MVC Grid

The ASP.NET MVC Grid can be switched between alternative views based on the structure and purpose of the displayed data. This page demonstrates switching from the Data Grid to a Pivot Table and switching from the Data Grid to a TreeGrid.

## Grid to Pivot Table

The Grid to Pivot Table sample displays order records in a Grid and a Pivot Table using the same server data source. A Switch determines which view is visible. The Grid enables paging, sorting, filtering, grouping, and a page size of 10 records, and groups by **Category**.

The Pivot Table uses **Category** and **Ship Country** as rows, **Order Status**, **Payment Status**, and **Priority** as columns, **Quantity** and **Total Amount** as values, and **Payment Method** as a filter. It enables the grouping bar and field list and formats **Total Amount** using `C2`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-mvc/grid/how-to/grid-to-pivot/razor %}
{% endhighlight %}
{% highlight c# tabtitle="grid-to-pivot.cs" %}
{% include code-snippet/grid-sdk/asp-net-mvc/grid/how-to/grid-to-pivot/grid-to-pivot.cs %}
{% endhighlight %}
{% highlight c# tabtitle="datasource.cs" %}
{% include code-snippet/grid-sdk/asp-net-mvc/grid/how-to/grid-to-pivot/datasource.cs %}
{% endhighlight %}
{% endtabs %}

## Grid to TreeGrid

The Grid to TreeGrid sample displays project task records in either a flat Grid or a hierarchical TreeGrid. The Switch determines which view is visible. The Grid converts the hierarchical server data into a flat collection, while the TreeGrid binds the original hierarchy using `subtasks` as `childMapping`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/grid-sdk/asp-net-mvc/grid/how-to/grid-to-treegrid/razor %}
{% endhighlight %}
{% highlight c# tabtitle="grid-to-treegrid.cs" %}
{% include code-snippet/grid-sdk/asp-net-mvc/grid/how-to/grid-to-treegrid/grid-to-treegrid.cs %}
{% endhighlight %}
{% highlight c# tabtitle="datasource.cs" %}
{% include code-snippet/grid-sdk/asp-net-mvc/grid/how-to/grid-to-treegrid/datasource.cs %}
{% endhighlight %}
{% endtabs %}
