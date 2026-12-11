---
layout: post
title: Array filtering in Excel like filter in JavaScript Grid | Syncfusion
description: Learn how the Excel like filter lists and filters the individual values of array columns in the Syncfusion JavaScript Grid control.
platform: grid-sdk
control: Array filtering
documentation: ug
domainurl: ##DomainURL##
---

# Array filtering in JavaScript Grid control

Array filtering is part of the [Excel like filter](./excel-like-filter). It lets users filter records by the values inside a column whose cells hold arrays, such as a list of skills, tags, or departments.

## Overview

When a column holds arrays, the Excel filter dialog does not list each array as one item. It lists every distinct value found inside the arrays. For example, the cells `['JavaScript', 'TypeScript', 'CSS']` and `['SQL', 'CSS']` add the items `JavaScript`, `TypeScript`, `CSS`, and `SQL` to the dialog, and `CSS` appears once.

When one or more items are selected and applied, the Grid shows every record whose array contains at least one of the selected values. A record with several selected values is shown once.

## Enable array filtering

Array filtering needs no extra property. To use it:

1. Set the `allowFiltering` property to `true`.
2. Set `filterSettings.type` to `Excel`.
3. Bind a data source in which the column values are arrays.
4. Inject the `Filter` module into the Grid.

The following example has two array columns, **Skills** and **Departments**. Open the filter dialog of either column to see the individual values, select one or more of them, and click **OK**. For example, select `Docker` in **Skills** to see all employees who have that skill, or select `Operations` in **Departments** to see everyone who works in that department. Both columns can be filtered together.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/grid/array-filter-cs1/index.js %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/grid-sdk/javascript/grid/array-filter-cs1/es5-datasource.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/grid/array-filter-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/grid/array-filter-cs1" %}

## How it works

- Each distinct value inside the arrays is shown once in the filter dialog. Empty values are skipped.
- Selected values are applied as a `contains` condition joined with `or`, so a record is shown when its array contains any selected value.
- Columns that mix arrays and plain values are supported. A plain value appears as a single item in the dialog.
- Reopening the dialog shows only the values that were applied as selected.

> The Grid shows the array values in a cell as a comma-separated list. Only the filter dialog lists them individually.

## See also

* [Excel like filter](./excel-like-filter)
