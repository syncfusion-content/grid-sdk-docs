---
layout: post
title: React Grid Inline Query Filter | Syncfusion
description: Learn how to filter records in the React Data Grid by typing query expressions in the Inline Query Filter row, and how to control it with public APIs.
platform: grid-sdk
control: Inline query filter
documentation: ug
domainurl: ##DomainURL##
---

# Inline Query Filter in React Data Grid

The Inline Query Filter adds a query row to the Syncfusion<sup style="font-size:70%">&reg;</sup> Grid. Users type a filter expression such as `[Priority] = "High" AND [Status] != "Done"` and apply it to filter records. Column names are written in square brackets, and conditions are joined with `AND` or `OR`.

The Inline Query Filter is a separate feature, but it applies its expressions through the [Advanced Filter](./advanced-filter) infrastructure. The query row and the Advanced Filter dialog always show the same filter. A query typed in the row appears as rules in the Advanced Filter dialog, and rules created in the dialog appear as a query in the row.

## Enable the Inline Query Filter

To enable the Inline Query Filter:

1. Set the `allowQueryFilter` property to `true`.
2. Set the `allowAdvancedFiltering` property to `true`.
3. Inject the `AdvancedFilter` and `QueryFilter` modules into the Grid with the `Inject` component.

Type a query in the query row and apply it. The Grid shows only the records that match the expression. Invalid expressions, such as an unknown column or an incomplete condition, show a validation message instead of filtering. The **Builder** button opens the Advanced Filter dialog.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs1/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/query-filter-cs1" %}

## Initial query and filter configuration

Predefined conditions can be applied when the Grid is initialized. Define the rule in `advancedFilterSettings.queryBuilderSettings.rule`. The Grid applies the rule on load, the Advanced Filter dialog shows it as rules, and the query row shows the same condition as a query expression.

The following example loads the Grid with the rule `[Priority] = "High" AND [Status] != "Done"`.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs2/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs2/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs2/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs2/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/query-filter-cs2" %}

## Methods

The Data Grid includes the following methods for configuring and managing inline query filters and accessing the Advanced Filter dialog.

1. `applyQueryFilter(query)` validates and applies the specified query. It returns `true` when the query is applied; pass an empty string to clear the filter.
2. `getQueryFilter()` returns the query text for the applied filter, or an empty string if no query is applied.
3. `openAdvancedFilterDialog()` opens the Advanced Filter dialog to edit the current filter as rules.

Access these APIs through a `ref` on the `GridComponent`.

```tsx
gridRef.current.applyQueryFilter('[Priority] = "High" AND [Status] != "Done"');
const query = gridRef.current.getQueryFilter();
gridRef.current.openAdvancedFilterDialog();
```

The following example demonstrates each method with a corresponding button.

{% tabs %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs3/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs3/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs3/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/grid/query-filter-cs3/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/grid/query-filter-cs3" %}

> The `applyQueryFilter` and `getQueryFilter` methods require the `QueryFilter` module. The `openAdvancedFilterDialog` method requires the `AdvancedFilter` module.
