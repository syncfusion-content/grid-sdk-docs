---
layout: post
title: Tree Column in JavaScript TreeGrid component | Syncfusion
description: Learn how to show expand and collapse icons in the tree column of the JavaScript TreeGrid, customize them, and control expanded and collapsed rows.
platform: grid-sdk
control: Tree column
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Tree Column in JavaScript TreeGrid

The TreeGrid shows parent-child records. The tree column displays the expand and collapse icons in its cells, and indents the child records under their parent. Set the [`treeColumnIndex`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#treecolumnindex) property to the index of the column that shows these icons. The following code shows the icons in the column at index 2.

> The column at `treeColumnIndex` is the only column that shows the expand and collapse icons. Other columns display the field values of each row.

The following table lists the members that control the tree column and the expand and collapse state of rows.

Member | Type | Description
-----|-----|-----
[`treeColumnIndex`](../../api/treegrid#treecolumnindex) | `number` | The index of the column that shows the expand and collapse icons.
[`childMapping`](../../api/treegrid#childmapping) | `string` | The field that holds the child records of each record.
[`enableCollapseAll`](../../api/treegrid#enablecollapseall) | `boolean` | Renders all parent rows in the collapsed state during the initial rendering.
[`expandStateMapping`](../../api/treegrid#expandstatemapping) | `string` | The field of each record that sets its expanded or collapsed state at the initial rendering.

```js
var treeGridObj = new ej.treegrid.TreeGrid({
    dataSource: sampleData,
    childMapping: 'subtasks',
    treeColumnIndex: 2
});
```

## Change expand and collapse icon

The default expand and collapse icons can be replaced with custom CSS. Target the `.e-treegridexpand` and `.e-treegridcollapse` classes and set the `content` of their `::before` pseudo-element.

```css
.e-treegrid .e-treegridexpand::before {
  content: "\2795";
}

.e-treegrid .e-treegridcollapse::before {
  content: "\2796";
}
```

The following example replaces the icons with plus and minus symbols. The CSS rules are in the `index.css` file.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs1/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs1/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/treegrid/tree-column-cs1" %}

## Change indent space of tree column cell text

The indent space of the tree column cell text can be changed with the [`queryCellInfo`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#querycellinfo) event. In the event handler, add a CSS class to the cell of each row without child records and in the tree column. The CSS class sets the indent.

The following example adds the `indents` class to the tree column cells of the leaf rows. The `indents` class is in the `index.css` file.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs2/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs2/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/treegrid/tree-column-cs2" %}

## Render parent rows in collapsed state

Set the [`enableCollapseAll`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#enablecollapseall) property to true to render all parent rows in the collapsed state. The TreeGrid collapses every parent row during the initial rendering.

The following example renders all parent rows collapsed.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/treegrid/tree-column-cs3" %}

## Retain expanded and collapsed state

To keep the expanded or collapsed state of parent rows at the initial rendering, set the [`expandStateMapping`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expandstatemapping) property. This property names a field in each data record. The field holds a boolean value. When the value is `true`, the row renders expanded. When the value is `false`, the row renders collapsed.

The following example uses the `isExpanded` field in the data records. The `Planning` row and the `Plan timeline` row render expanded. The `Plan budget` row renders collapsed.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs4/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs4/index.html %}
{% endhighlight %}
{% highlight js tabtitle="es5-datasource.js" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs4/es5-datasource.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/treegrid/tree-column-cs4" %}

## Persist expanded and collapsed states on page refresh using localStorage

The expanded and collapsed state of rows can persist across page refreshes. Store the primary key of each collapsed row in `localStorage`, and collapse those rows again when the grid renders.

1. Set the [`isPrimaryKey`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid/column#isprimarykey) property of a column to true. The TreeGrid uses this column to identify each record.
2. In the [`collapsed`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapsed) event, add the primary key of the row to an array. Remove the key in the [`expanded`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expanded) event. Save the array with the [`setItem`](https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem) method of `localStorage`.
3. In the [`dataBound`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#databound) event, read the saved keys with the [`getItem`](https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem) method of `localStorage`. The `initialRender` property is true only at the first render, so check it before you collapse the saved rows. Collapse each saved row with the [`collapseByKey`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapsebykey) method and the primary key.

The following example saves the collapsed rows and restores them on refresh.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs5/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/treegrid/tree-column-cs5" %}

## Programmatically expand and collapse a row

The TreeGrid provides methods to expand and collapse rows from code. The methods below run on the TreeGrid instance, for example `treeGridObj`.

- [`expandAll`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expandall) expands all rows.

```js
treeGridObj.expandAll();
```

- [`collapseAll`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapseall) collapses all rows.

```js
treeGridObj.collapseAll();
```

- [`expandAtLevel`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expandatlevel) expands the records at a hierarchy level. The level `0` is the top level.

```js
treeGridObj.expandAtLevel(0);
```

- [`collapseAtLevel`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapseatlevel) collapses the records at a hierarchy level.

```js
treeGridObj.collapseAtLevel(0);
```

- [`expandByKey`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expandbykey) expands a record by its primary key value.

```js
treeGridObj.expandByKey(1);
```

- [`collapseByKey`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapsebykey) collapses a record by its primary key value.

```js
treeGridObj.collapseByKey(1);
```

- [`expandRow`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expandrow) expands the child rows of a row. Pass the row element as the parameter.

```js
treeGridObj.expandRow(tr);
```

- [`collapseRow`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapserow) collapses the child rows of a row. Pass the row element as the parameter.

```js
treeGridObj.collapseRow(tr);
```

## Expand and collapse action events

The TreeGrid triggers events before and after a row expands or collapses. Use these events to run custom logic when the user clicks an expand or collapse icon.

- [`expanding`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expanding) triggers before a row expands.
- [`expanded`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#expanded) triggers after a row expands.
- [`collapsing`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapsing) triggers before a row collapses.
- [`collapsed`](https://ej2.syncfusion.com/javascript/documentation/api/treegrid#collapsed) triggers after a row collapses.

The following example shows a message for each event.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs6/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/grid-sdk/javascript/treegrid/tree-column-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/javascript/treegrid/tree-column-cs6" %}
