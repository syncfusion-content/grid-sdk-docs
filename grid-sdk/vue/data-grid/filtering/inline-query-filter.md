---
layout: post
title: Vue Grid Inline Query Filter | Syncfusion
description: Learn how to filter records in the Vue Data Grid by typing query expressions in the Inline Query Filter row, and how to control it with public APIs.
control: Inline query filter
platform: grid-sdk
documentation: ug
domainurl: ##DomainURL##
---

# Inline Query Filter in Vue Data Grid

The Inline Query Filter adds a query row to the Syncfusion<sup style="font-size:70%">&reg;</sup> Grid. Users type a filter expression such as `[Priority] = "High" AND [Status] != "Done"` and apply it to filter records. Column names are written in square brackets, and conditions are joined with `AND` or `OR`.

The Inline Query Filter is a separate feature, but it applies its expressions through the [Advanced Filter](./advanced-filter) infrastructure. The query row and the Advanced Filter dialog always show the same filter. A query typed in the row appears as rules in the Advanced Filter dialog, and rules created in the dialog appear as a query in the row.

## Enable the Inline Query Filter

To enable the Inline Query Filter:

1. Set the `allowQueryFilter` property to `true`.
2. Set the `allowAdvancedFiltering` property to `true`.
3. Inject the `AdvancedFilter` and `QueryFilter` modules into the Grid.

Type a query in the query row and apply it. The Grid shows only the records that match the expression. Invalid expressions, such as an unknown column or an incomplete condition, show a validation message instead of filtering. The **Builder** button opens the Advanced Filter dialog.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/grid/filter/query-filter-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/grid/filter/query-filter-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/grid/filter/query-filter-cs1" %}

## Initial query and filter configuration

Predefined conditions can be applied when the Grid is initialized. Define the rule in `advancedFilterSettings.queryBuilderSettings.rule`. The Grid applies the rule on load, the Advanced Filter dialog shows it as rules, and the query row shows the same condition as a query expression.

The following example loads the Grid with the rule `[Priority] = "High" AND [Status] != "Done"`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/grid/filter/query-filter-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/grid/filter/query-filter-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/grid/filter/query-filter-cs2" %}

## Methods

The following methods control the Inline Query Filter from code.

### applyQueryFilter

The `applyQueryFilter` method validates the given query and applies it to the Grid. It returns `true` when the query is applied. Passing an empty query clears the filter.

```js
grid.applyQueryFilter('[Priority] = "High" AND [Status] != "Done"');
```

### getQueryFilter

The `getQueryFilter` method returns the query text of the applied filter. It returns an empty string when no filter is applied.

```js
const query = grid.getQueryFilter();
```

### openAdvancedFilterDialog

The `openAdvancedFilterDialog` method opens the Advanced Filter dialog, where the current filter can be edited as rules.

```js
grid.openAdvancedFilterDialog();
```

The following example has a button for each method. It gets the Grid through a template ref.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/grid/filter/query-filter-cs3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/grid/filter/query-filter-cs3/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/grid/filter/query-filter-cs3" %}

> The `applyQueryFilter` and `getQueryFilter` methods require the `QueryFilter` module. The `openAdvancedFilterDialog` method requires the `AdvancedFilter` module.
