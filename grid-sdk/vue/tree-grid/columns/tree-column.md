---
layout: post
title: Tree Column in Vue TreeGrid component | Syncfusion
description: Learn how to set the tree column of Vue TreeGrid, change its expand and collapse icons, control the initial expanded state of rows, and handle expand and collapse actions.
control: Tree column 
platform: grid-sdk
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Tree Column in Vue TreeGrid component

The Syncfusion® Vue TreeGrid shows parent-child records with expand and collapse icons. The [treeColumnIndex](https://ej2.syncfusion.com/vue/documentation/api/treegrid#treecolumnindex) property sets the column that shows these icons. Set it to the index of that column, starting from `0`.

```html
<ejs-treegrid :dataSource='data' :treeColumnIndex='2' childMapping='subtasks'>
    <!-- Other TreeGrid configurations -->
</ejs-treegrid>
```

## Change expand and collapse icon

You can replace the default expand and collapse icons with your own characters. Override the `::before` pseudo-element of the `e-treegridexpand` and `e-treegridcollapse` classes with CSS.

```css
.e-treegrid .e-treegridexpand::before {
  content: '\2795';
}

.e-treegrid .e-treegridcollapse::before {
  content: '\2796';
}
```

The following example applies these styles. The style block in each file is not scoped, so the rules reach the icons inside the TreeGrid.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/tree-column-cs1" %}

## Change indent space of tree column cell text

The [queryCellInfo](https://ej2.syncfusion.com/vue/documentation/api/treegrid#querycellinfo) event runs for each cell before it renders. Use it to add a CSS class to the cells in the tree column that hold child-free records. The class adds a text indent to those cells.

The handler checks `hasChildRecords` to skip parent rows. It also checks the column index against `treeColumnIndex`, so only the tree column changes.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/tree-column-cs2" %}

## Render parent rows in collapsed state

Set [enableCollapseAll](https://ej2.syncfusion.com/vue/documentation/api/treegrid#enablecollapseall) to `true` to render every parent row in the collapsed state. The TreeGrid collapses all parent rows during the initial rendering.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs3/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/tree-column-cs3" %}

## Retain expanded and collapsed state

Set [expandStateMapping](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expandstatemapping) to the name of a field in each record. The TreeGrid reads that field during the initial rendering. A value of `true` expands the parent row, and `false` collapses it.

The following data source sets an `isExpanded` field on each parent record.

```js
{
    taskID: 1,
    taskName: 'Planning',
    isExpanded: true,
    subtasks: [ ... ]
}
```

The example below sets `expandStateMapping='isExpanded'` on the TreeGrid.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs4/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs4/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/tree-column-cs4" %}

## Persist expanded and collapsed states on page refresh using localStorage

The TreeGrid does not keep row states after a page refresh. You can save the states yourself with the browser's localStorage. The example uses the following steps.

1. Save the primary key of a row to localStorage in the [collapsed](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapsed) event, using the [setItem](https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem) method. In the [expanded](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expanded) event, remove the key.
2. On page refresh, the [dataBound](https://ej2.syncfusion.com/vue/documentation/api/treegrid#databound) event runs. In that event, read the saved keys with the [getItem](https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem) method.
3. Collapse each saved row by calling the [collapseByKey](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapsebykey) method with its primary key.

The `taskID` column sets [isPrimaryKey](https://ej2.syncfusion.com/vue/documentation/api/treegrid/column#isprimarykey) to `true`, so the TreeGrid can find a row by its key. The example also sets [enablePersistence](https://ej2.syncfusion.com/vue/documentation/api/treegrid#enablepersistence) to `true`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs5/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs5/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/tree-column-cs5" %}

## Programmatically expand and collapse a row

Call these TreeGrid methods from your code. Use a `ref` on the TreeGrid to reach its methods, as in `this.$refs.treegrid`.

- [expandAll](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expandall): expands all rows.

```js
this.$refs.treegrid.expandAll();
```

- [collapseAll](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapseall): collapses all rows.

```js
this.$refs.treegrid.collapseAll();
```

- [expandAtLevel](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expandatlevel): expands the records at a hierarchy level. Level `0` is the top level.

```js
this.$refs.treegrid.expandAtLevel(0);
```

- [collapseAtLevel](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapseatlevel): collapses the records at a hierarchy level.

```js
this.$refs.treegrid.collapseAtLevel(0);
```

- [expandByKey](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expandbykey): expands the record with the given primary key.

```js
this.$refs.treegrid.expandByKey(1);
```

- [collapseByKey](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapsebykey): collapses the record with the given primary key.

```js
this.$refs.treegrid.collapseByKey(1);
```

- [expandRow](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expandrow): expands the child rows of a row element.

```js
this.$refs.treegrid.expandRow(tr);
```

- [collapseRow](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapserow): collapses the child rows of a row element.

```js
this.$refs.treegrid.collapseRow(tr);
```

## Expand and collapse action events

The TreeGrid raises four events when a user clicks an expand or collapse icon. Use them to run your own logic around these actions.

- [expanding](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expanding): runs before a row expands.
- [expanded](https://ej2.syncfusion.com/vue/documentation/api/treegrid#expanded): runs after a row expands.
- [collapsing](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapsing): runs before a row collapses.
- [collapsed](https://ej2.syncfusion.com/vue/documentation/api/treegrid#collapsed): runs after a row collapses.

The following example shows a message for each event.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs6/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/grid-sdk/vue/treegrid/tree-column-cs6/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/vue/treegrid/tree-column-cs6" %}
