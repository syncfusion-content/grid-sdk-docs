---
layout: post
title: Tree Column in React TreeGrid component | Syncfusion
description: Learn how to show expand and collapse icons in the tree column of React TreeGrid, customize icons and indentation, and keep expanded and collapsed states.
control: Tree column
platform: grid-sdk
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

# Tree Column in React TreeGrid component

The Syncfusion® React TreeGrid shows parent-child records with expand and collapse icons in the tree column. Set the [treeColumnIndex](https://ej2.syncfusion.com/react/documentation/api/treegrid#treecolumnindex) property to the index of the column that shows these icons. The TreeGrid counts column indexes from `0`.

```jsx
<TreeGridComponent dataSource={data} treeColumnIndex={2} childMapping='subtasks'>
    {/* Other TreeGrid configurations */}
</TreeGridComponent>
```

## Change expand and collapse icon

The default expand and collapse icons come from CSS. To replace them, override the `::before` pseudo-element of the `.e-treegridexpand` and `.e-treegridcollapse` classes. The `content` property sets the character that the icon shows.

```css
.e-treegrid .e-treegridexpand::before {
  content: "\2795";
}

.e-treegrid .e-treegridcollapse::before {
  content: "\2796";
}
```

The following example replaces the icons with plus and minus characters. The CSS rules are in the `index.css` file.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs1/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs1/app/App.tsx %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs1/index.css %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/tree-column-cs1" %}

## Change indent space of tree column cell text

To change the indent of the text in leaf rows, add a CSS class to the tree column cells of those rows with the [queryCellInfo](https://ej2.syncfusion.com/react/documentation/api/treegrid#querycellinfo) event.

The following example runs the `queryCellInfo` event for each cell. When the row has no child records and the cell is in the tree column, the handler adds the `indents` class to the cell. The `indents` class sets `text-indent` to `20px` in the `index.css` file.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs2/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs2/app/App.tsx %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs2/index.css %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/tree-column-cs2" %}

## Render parent rows in collapsed state

Set the [enableCollapseAll](https://ej2.syncfusion.com/react/documentation/api/treegrid#enablecollapseall) property to `true` to collapse all parent rows during the initial render. Child rows stay hidden until the user expands their parent.

The following example renders all parent rows in a collapsed state.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs3/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs3/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/tree-column-cs3" %}

## Retain expanded and collapsed state

To keep the expanded or collapsed state of parent rows on the initial render, set the [expandStateMapping](https://ej2.syncfusion.com/react/documentation/api/treegrid#expandstatemapping) property. This property names a field in each data object. The TreeGrid reads the field value of each parent row. A value of `true` expands the row, and a value of `false` collapses it.

The following example uses the `isExpanded` field. The data source sets `isExpanded` to `true` or `false` for each parent row.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs4/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs4/app/App.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs4/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/tree-column-cs4" %}

## Persist expanded and collapsed states on page refresh using localStorage

The TreeGrid does not keep the expanded and collapsed state of rows after a page refresh by default. To keep these states, save the state in the browser's `localStorage` and restore it when the grid renders.

1. Save the primary key of each collapsed row in the [collapsed](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapsed) event. Use the [setItem](https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem) method of `localStorage` to store the keys. Remove the key of a row in the [expanded](https://ej2.syncfusion.com/react/documentation/api/treegrid#expanded) event.
2. On page refresh, the [dataBound](https://ej2.syncfusion.com/react/documentation/api/treegrid#databound) event runs. In that event, read the saved keys with the [getItem](https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem) method of `localStorage`.
3. Collapse each saved row with the [collapseByKey](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapsebykey) method. Pass the primary key value of the row to the method.

The primary key is the field that has the [isPrimaryKey](https://ej2.syncfusion.com/react/documentation/api/treegrid/column#isprimarykey) property set to `true`. The example sets `isPrimaryKey` on the **Task ID** column. The `initialRender` property of the TreeGrid is `true` only during the first render. The `dataBound` handler checks this property, so the saved rows collapse only on the first render.

The following example stores the collapsed keys under the `collapsingData` key in `localStorage`.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs5/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs5/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/tree-column-cs5" %}

## Programmatically expand and collapse a row

Call the following methods on the TreeGrid instance to expand and collapse rows from code. Get the instance with a `ref` on the `TreeGridComponent`.

* [expandAll](https://ej2.syncfusion.com/react/documentation/api/treegrid#expandall): Expands all rows. Use `treegrid.current.expandAll()`.
* [collapseAll](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapseall): Collapses all rows. Use `treegrid.current.collapseAll()`.
* [expandAtLevel](https://ej2.syncfusion.com/react/documentation/api/treegrid#expandatlevel): Expands the records at a hierarchy level. Pass the level as the parameter, for example `treegrid.current.expandAtLevel(0)`.
* [collapseAtLevel](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapseatlevel): Collapses the records at a hierarchy level. For example, `treegrid.current.collapseAtLevel(0)`.
* [expandByKey](https://ej2.syncfusion.com/react/documentation/api/treegrid#expandbykey): Expands a record by its primary key value. For example, `treegrid.current.expandByKey(1)`.
* [collapseByKey](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapsebykey): Collapses a record by its primary key value. For example, `treegrid.current.collapseByKey(1)`.
* [expandRow](https://ej2.syncfusion.com/react/documentation/api/treegrid#expandrow): Expands the child rows of a row. Pass the row element, for example `treegrid.current.expandRow(tr)`.
* [collapseRow](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapserow): Collapses the child rows of a row. Pass the row element, for example `treegrid.current.collapseRow(tr)`.

## Expand and collapse action events

The TreeGrid raises an event before and after each expand or collapse action. Use these events to run code when the user clicks an expand or collapse icon.

* [expanding](https://ej2.syncfusion.com/react/documentation/api/treegrid#expanding): Runs before a row expands.
* [expanded](https://ej2.syncfusion.com/react/documentation/api/treegrid#expanded): Runs after a row expands.
* [collapsing](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapsing): Runs before a row collapses.
* [collapsed](https://ej2.syncfusion.com/react/documentation/api/treegrid#collapsed): Runs after a row collapses.

The following example shows a message for each event. Each handler sets the message in a state value, and the page shows the message above the grid.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs6/app/App.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/grid-sdk/react/treegrid/tree-column-cs6/app/App.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/grid-sdk/react/treegrid/tree-column-cs6" %}
