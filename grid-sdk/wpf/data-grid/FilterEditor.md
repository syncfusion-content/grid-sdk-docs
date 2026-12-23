---
layout: post
title: Filter Editor in WPF Data Grid | Syncfusion®
description: Filter Editor in Data Grid allows users to create complex filter criteria, configure the Filter Editor Panel, and manage applied filters.
platform: grid-sdk
control: Data Grid
documentation: ug
appliesto: UI Component Suite, Grid SDK
---

# Filter Editor in WPF Data Grid

[WPF Data Grid](https://www.syncfusion.com/wpf-controls/datagrid) allows you to create complex filter criteria by combining multiple conditions with logical operators and nested groups through the Filter Editor. The applied filter criteria can be displayed in the Filter Editor Panel, which stays synchronized with the supported filtering operations performed in the Grid.

Before enabling the Filter Editor, ensure filtering is enabled by setting [SfDataGrid.AllowFiltering](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfGridBase.html#Syncfusion_UI_Xaml_Grid_SfGridBase_AllowFiltering) to `true`.

![Filter Editor](Filter-Editor-images/wpf-datagrid-filter-editor.png)

## Enable Filter Editor

You can enable the Filter Editor by setting the [SfDataGrid.EnableFilterEditor](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfDataGrid.html#Syncfusion_UI_Xaml_Grid_SfDataGrid_EnableFilterEditor) property to `true`. The default value is `false`.

When `EnableFilterEditor` is set to `true`, the Filter Editor action is displayed in the column filter popup. The Edit Filter icon is also displayed in the Filter Editor Panel.

{% tabs %}
{% highlight xaml %}
<syncfusion:SfDataGrid x:Name="dataGrid"
                       AllowFiltering="True"
                       AutoGenerateColumns="True"
                       EnableFilterEditor="True"
                       ItemsSource="{Binding Orders}" />
{% endhighlight %}
{% highlight c# %}
this.dataGrid.EnableFilterEditor = true;
{% endhighlight %}
{% endtabs %}

N> The `EnableFilterEditor` property controls the availability of the Filter Editor actions in the column filter popup and Filter Editor Panel. It does not control the visibility or position of the Filter Editor Panel.

## Open Filter Editor

You can open the Filter Editor in the following ways:

* From the column filter popup.
* From the Filter Editor Panel.

### Open from the column filter popup

You can open the Filter Editor by clicking the filter icon in the column header and selecting the **Filter Editor** action from the column filter popup.

![Filter Editor in Filter Popup](Filter-Editor-images/wpf-datagrid-filter-editor-popup.png)

### Open from the Filter Editor Panel

You can click the **Edit Filter** icon in the Filter Editor Panel to open the Filter Editor and modify the current filter criteria. After applying the updated filter criteria, the Grid records and the filter expression displayed in the Filter Editor Panel are refreshed.

![Filter Editor Panel](Filter-Editor-images/wpf-datagrid-filter-editor-panel-edit.png)

## Apply filter criteria

The Filter Editor allows you to create filter criteria by selecting a field, filter operator, and filter value. You can add multiple filter conditions and combine them using the `AND` or `OR` logical operator.

You can also organize the conditions into nested groups to create complex filter expressions.

![Complex filter expression](Filter-Editor-images/wpf-datagrid-complex-filter-expression.png)

The Filter Editor provides the following actions:

* **Apply** - Applies the current filter criteria to the Grid and keeps the Filter Editor open.
* **OK** - Applies the current filter criteria to the Grid and closes the Filter Editor.
* **Cancel** - Discards the pending changes and closes the Filter Editor.

After applying the filter criteria, the Grid displays the records that satisfy the filter expression. The applied filter expression is also displayed in the Filter Editor Panel when the panel position is set to `Top` or `Bottom`.


## Filter Editor Panel

The Filter Editor Panel displays the current filter criteria applied to the Grid and supports the following actions:

* Enable or suspend the applied filter.
* Expand or collapse the displayed expression.
* Open the Filter Editor to modify the filter criteria.
* Hide the panel without clearing the applied filter.

The panel is synchronized with the filtering changes performed through the supported Grid filtering options.

You can display the Filter Editor Panel by setting the [SfDataGrid.FilterPanelPosition](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfDataGrid.html#Syncfusion_UI_Xaml_Grid_SfDataGrid_FilterPanelPosition) property to `Top` or `Bottom`. The default value is `None`.

| Value     | Description                                                |
|-----------|------------------------------------------------------------|
| **Top**    | Displays the Filter Editor Panel above the records. |
| **Bottom** | Displays the Filter Editor Panel below the records. |
| **None**   | Hides the Filter Editor Panel.                             |

{% tabs %}
{% highlight xaml %}
<syncfusion:SfDataGrid x:Name="dataGrid"
                       AllowFiltering="True"
                       AutoGenerateColumns="True"
                       EnableFilterEditor="True"
                       FilterPanelPosition="Bottom"
                       ItemsSource="{Binding Orders}" />
{% endhighlight %}
{% highlight c# %}
this.dataGrid.FilterPanelPosition = FilterPanelPosition.Bottom;
{% endhighlight %}
{% endtabs %}

![Filter Editor Panel as Bottom](Filter-Editor-images/wpf-datagrid-filter-editor-panel-bottom.png)

![Filter Editor Panel as Top](Filter-Editor-images/wpf-datagrid-filter-editor-panel-top.png)

N> Setting `FilterPanelPosition` to `None` hides only the Filter Editor Panel. It does not clear or modify the filters applied to the Grid.

## Expand or collapse the filter expression

The Filter Editor Panel displays the filter expression in a compact single-line view by default.

When the complete expression cannot be displayed within the available width, the expand icon is displayed. You can click the expand icon to display the expression in multiple wrapped lines.

You can click the collapse icon to return the expression to the compact single-line view.

Expanding or collapsing the filter expression changes only its presentation and does not modify the applied filter.

![Filter Editor Panel expanded](Filter-Editor-images/wpf-datagrid-filter-editor-panel-expanded.png)

## Enable or suspend filtering

You can use the **Enable Filter** CheckBox in the Filter Editor Panel to enable or suspend the applied filter criteria.

When the CheckBox is checked, the retained filter criteria are applied to the Grid. When the CheckBox is unchecked, filtering is suspended without removing the retained filter criteria.

When filtering is suspended by unchecking the CheckBox, you can reapply the retained filter criteria by checking the CheckBox again.

The CheckBox always reflects the current filtering state of the Grid.

![Enable Filter](Filter-Editor-images/wpf-datagrid-enable-filter-panel.png)

## Close the Filter Editor Panel

You can click the Close icon in the Filter Editor Panel to hide the panel. Closing the panel changes only its visibility and does not clear or modify the filter criteria applied to the Grid.

When `FilterPanelPosition` is set to **Top** or **Bottom**, the panel becomes visible again after a filtering change.

When `FilterPanelPosition` is set to **None**, the panel remains hidden even after subsequent filtering changes.

Closing the Filter Editor Panel does not:

* Clear the filters applied to the Grid.
* Modify the retained filter criteria.
* Change the configured `FilterPanelPosition`.
* Disable filtering in the Grid.

## Filter synchronization

The Filter Editor and Filter Editor Panel are synchronized with the supported filtering operations in the Grid.

The filter criteria and panel state are updated when filtering is performed through:

* [Checkbox Filter UI](https://help.syncfusion.com/grid-sdk/wpf/data-grid/filtering#excel-like-ui-filtering).
* [Advanced Filter UI](https://help.syncfusion.com/grid-sdk/wpf/data-grid/filtering#advanced-filter-ui).
* [Filter Row](https://help.syncfusion.com/grid-sdk/wpf/data-grid/filterrow).
* [GridColumn Filter Predicates](https://help.syncfusion.com/grid-sdk/wpf/data-grid/filtering#column-filtering).
* [Filter Editor](https://help.syncfusion.com/grid-sdk/wpf/data-grid/filtereditor).

When the filtering state changes:

* The Grid displays the records that satisfy the updated filter.
* The Filter Editor Panel displays the updated filter expression.
* The Enable Filter CheckBox reflects the active filtering state.
* A manually closed panel becomes visible again when `FilterPanelPosition` is set to **Top** or **Bottom**.
* The panel remains hidden when `FilterPanelPosition` is set to **None**.

N> The `EnableFilterEditor` property does not control filter synchronization. It controls only the availability of the Filter Editor action in the column filter popup and the Edit Filter icon in the Filter Editor Panel.

## Extended operators

In addition to the basic comparison operators (`Equals`, `NotEquals`, `GreaterThan`, `LessThan`, `Contains`, `StartsWith`, `EndsWith` and their variants), the Filter Editor supports extended operators. The operators listed for a condition depend on the data type of the selected field.

### Operator categories

| Category | Operators | Operands |
|----------|-----------|----------|
| Range | `Between`, `NotBetween` | Two values (lower and upper bound, inclusive). |
| Set membership | `In`, `Not In` | One or more values. |
| Aggregate (dataset) | `Unique`, `Duplicate`, `TopN`, `BottomN`, `AboveAverage`, `BelowAverage` | `TopN` and `BottomN` take a count and a mode (items or percent). The others take no value. |
| Pattern | `Like`, `NotLike` | One pattern. Use `*` for zero or more characters and `?` for a single character. Escape them with `\*` and `\?`. |
| Null, empty and blank | `IsNull`, `IsNotNull`, `IsEmpty`, `IsNotEmpty`, `IsNullOrEmpty`, `IsNotNullOrEmpty`, `IsBlank`, `IsNotBlank` | None. |
| Boolean | `IsTrue`, `IsFalse` | None. |
| Date intervals | `BeyondThisYear`, `LaterThisYear`, `LaterThisMonth`, `NextWeek`, `LaterThisWeek`, `Tomorrow`, `Today`, `Yesterday`, `EarlierThisWeek`, `LastWeek`, `EarlierThisMonth`, `EarlierThisYear`, `PriorThisYear` | None. Evaluated relative to the current date. |
| Time intervals | `ThisHour`, `NextHour`, `LastHour`, `SameHour`, `SameTime` | None for `ThisHour`, `NextHour` and `LastHour`. One time value for `SameHour` and `SameTime`. |

The `AboveAverage`, `BelowAverage`, `Unique`, `Duplicate`, `TopN` and `BottomN` operators are evaluated against the whole source collection instead of a single value.

### Operators by field type

| Field type | Extended operators offered |
|------------|---------------------------|
| String | `Like`, `NotLike`, `In`, `Not In`, `IsBlank`, `IsNotBlank`, `IsEmpty`, `IsNotEmpty`, `Unique`, `Duplicate`, `IsNull`, `IsNotNull`. |
| Numeric (`byte`, `short`, `int`, `long`, `float`, `double`, `decimal` and their unsigned variants) | `Between`, `NotBetween`, `In`, `Not In`, `TopN`, `BottomN`, `AboveAverage`, `BelowAverage`, `Unique`, `Duplicate`. |
| Boolean | `IsTrue`, `IsFalse`, `Unique`, `Duplicate`. |
| `DateTime`, `DateTimeOffset`, `DateOnly` | `Between`, `NotBetween`, `In`, `Not In` and the date interval operators. |
| `TimeSpan`, `TimeOnly` | `In`, `Not In`, `ThisHour`, `NextHour`, `LastHour`, `SameHour`, `SameTime`. |
| Enum, `char`, `Guid` and other types | `In`, `Not In`, `Unique`, `Duplicate`, `IsNull`, `IsNotNull`. |

For date and time fields, the comparison operators are displayed as `Is`, `Is Not`, `After`, `After Or Equal`, `Before` and `Before Or Equal`.

![Filter Editor Extended Operators Support](Filter-Editor-images/wpf-datagrid-filter-editor-extended-operators.png)

N> For nullable value types and reference types, `IsNull` and `IsNotNull` are offered. They are not offered for non-nullable value types.

## Most recently used filters

The Filter Editor Panel can keep a list of the most recently used filters so you can reapply a previous filter without recreating it.

Enable the list by setting the [FilterEditorPanel.ShowRecentFilters](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FilterEditorPanel.html#Syncfusion_Data_FilterEditor_FilterEditorPanel_ShowRecentFilters) property to `true`. The default value is `false`. The [FilterEditorPanel.MaxRecentFilterCount](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FilterEditorPanel.html#Syncfusion_Data_FilterEditor_FilterEditorPanel_MaxRecentFilterCount) property sets the maximum number of entries. The default value is `10` and the value must be at least `1`.

You can access the panel through the read-only `SfDataGrid.FilterPanel` property, or set the properties through `FilterPanelStyle`.

{% tabs %}
{% highlight xaml %}
<Window.Resources>
    <Style x:Key="recentFilterPanelStyle" TargetType="filtereditor:FilterEditorPanel">
        <Setter Property="ShowRecentFilters" Value="True" />
        <Setter Property="MaxRecentFilterCount" Value="5" />
    </Style>
</Window.Resources>

<syncfusion:SfDataGrid x:Name="dataGrid"
                       AllowFiltering="True"
                       AutoGenerateColumns="True"
                       EnableFilterEditor="True"
                       FilterPanelPosition="Top"
                       FilterPanelStyle="{StaticResource recentFilterPanelStyle}"
                       ItemsSource="{Binding Orders}" />
{% endhighlight %}
{% highlight c# %}
this.dataGrid.Loaded += DataGrid_Loaded;

private void DataGrid_Loaded(object sender, RoutedEventArgs e)
{
    FilterEditorPanel panel = this.dataGrid.FilterPanel;
    if (panel != null)
    {
        panel.ShowRecentFilters = true;
        panel.MaxRecentFilterCount = 5;
    }
}
{% endhighlight %}
{% endtabs %}

![Filter Editor MRU Filters](Filter-Editor-images/wpf-datagrid-filter-editor-most-recently-used-filters.png)

The list behaves as follows:

* Each filter applied through the Filter Editor is recorded. Filter changes made in the panel are also recorded when `ShowRecentFilters` is `true`.
* Selecting an entry applies its filter criteria to the Grid and enables the filter.
* Applying a filter that already exists in the list moves it to the top instead of adding a duplicate.
* When the list exceeds `MaxRecentFilterCount`, the oldest entries are removed.
* You can remove a single entry, or clear the whole list, from the recent filters popup. Removing an entry does not change the active filter.

N> The `FilterPanel` property returns `null` until the DataGrid is loaded.

## Removing conditions and groups from the filter panel

Each condition and group in the filter expression of the Filter Editor Panel has a close button. Click it to remove that condition or group from the filter.

By default, the close button is hidden and appears only when you hover over the right edge of the corresponding condition or group.

* The filter applied to the Grid is updated immediately and the filter condition/group is removed.
* Removing a group removes the conditions it contains.
* The panel stays visible when the last condition is removed.
* The removal is performed by the [FilterExpressionControl.RemoveSegmentCommand](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FilterExpressionControl.html#Syncfusion_Data_FilterEditor_FilterExpressionControl_RemoveSegmentCommand) routed command.

You can handle the close button click through the RemoveSegmentCommand to intercept or customize the removal behavior.

{% highlight c# %}
this.dataGrid.Loaded += DataGrid_Loaded;

private void DataGrid_Loaded(object sender, RoutedEventArgs e)
{
    CommandManager.AddPreviewExecutedHandler(dataGrid.FilterPanel, OnFilterPanelPreviewExecuted);
}

private void OnFilterPanelPreviewExecuted(object sender, ExecutedRoutedEventArgs e)
{
    if (e.Command == FilterExpressionControl.RemoveSegmentCommand)
    {
        // Highlight the filter panel when a filter condition or group is removed.

        var brush = new SolidColorBrush(Colors.Orange);

        brush.BeginAnimation(
            SolidColorBrush.ColorProperty,
            new ColorAnimation
            {
                From = Colors.Orange,
                To = Colors.Transparent,
                Duration = TimeSpan.FromMilliseconds(300)
            });

        this.dataGrid.FilterPanel.Background = brush;
    }
}
{% endhighlight %}

![Filter Editor removable segment](Filter-Editor-images/wpf-datagrid-filter-panel-removable-segment.png)

## Filter field customization

You can customize the fields shown in the field selector of the Filter Editor by handling the [SfFilterEditor.QueryFilterFields](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.SfFilterEditor.html#Syncfusion_Data_FilterEditor_SfFilterEditor_QueryFilterFields) event. Access the editor through the `SfDataGrid.FilterEditor` property.

In the handler, [QueryFilterFieldsEventArgs.Fields](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.QueryFilterFieldsEventArgs.html#Syncfusion_Data_FilterEditor_QueryFilterFieldsEventArgs_Fields) provides the fields. You can:

* Change the [Caption](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FieldItem.html#Syncfusion_Data_FilterEditor_FieldItem_Caption) of a field.
* Remove a field from the selector.
* Create a group with `new FieldItem("caption")` and add existing fields to it. Groups can be nested up to 32 levels.
* Change the [ForeColor](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FieldItem.html#Syncfusion_Data_FilterEditor_FieldItem_ForeColor) of a group caption.
* Reorder items by using `FieldItemCollection.Move`.

You cannot create new fields or change field definitions. An item can belong to only one collection, so remove a field from its current collection before adding it to a group.

{% highlight c# %}
this.dataGrid.FilterEditor.QueryFilterFields += OnQueryFilterFields;

private void FilterEditor_QueryFilterFields(object sender, QueryFilterFieldsEventArgs e)
{
    e.Fields.Remove(e.Fields["OrderID"]);
    e.Fields.Remove(e.Fields["CustomerID"]);
    e.Fields.Remove(e.Fields["CustomerName"]);
    e.Fields.Remove(e.Fields["Country"]);
    e.Fields.Remove(e.Fields["ShipCity"]);

    var orderDetails = new FieldItem("Properties") { IsExpanded = true };
    orderDetails.Children.Add(e.Fields["OrderID"]);
    e.Fields.Add(orderDetails);
    orderDetails.Caption = "Order Detail";
    orderDetails.ForeColor = Colors.DarkOrange;

    var customerInformation = new FieldItem("Properties") { IsExpanded = true };
    customerInformation.Children.Add(e.Fields["CustomerID"]);
    customerInformation.Children.Add(e.Fields["CustomerName"]);
    e.Fields.Add(customerInformation);
    customerInformation.Caption = "Customer Information";
    customerInformation.ForeColor = Colors.DarkGreen;

    var shipmentDetails = new FieldItem("Properties") { IsExpanded = true };
    shipmentDetails.Children.Add(e.Fields["Country"]);
    shipmentDetails.Children.Add(e.Fields["ShipCity"]);
    e.Fields.Add(shipmentDetails);
    shipmentDetails.Caption = "Shipment Details";
    shipmentDetails.ForeColor = Colors.Blue;

}
{% endhighlight %}

![Filter Editor removable segment](Filter-Editor-images/wpf-datagrid-filter-editor-Field-Customization.png)

## Styling

You can customize the appearance of the Filter Editor and the Filter Editor Panel by using the following `SfDataGrid` properties.

| Property | Type | Default | Target type |
|----------|------|---------|-------------|
| `FilterEditorStyle` | `Style` | `null` | `SfFilterEditor` |
| `FilterPanelStyle` | `Style` | `null` | `FilterEditorPanel` |

### Customize the Filter Editor

You can set the [SfDataGrid.FilterEditorStyle](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfDataGrid.html#Syncfusion_UI_Xaml_Grid_SfDataGrid_FilterEditorStyle) property to customize the Filter Editor opened by the Grid. The style must target `SfFilterEditor`. The style is applied each time the Filter Editor is opened.

The `SfFilterEditor` control exposes the following brush properties.

| Property | Description |
|----------|-------------|
| [FieldForeground](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.SfFilterEditor.html#Syncfusion_Data_FilterEditor_SfFilterEditor_FieldForeground) | Foreground of the field selector. |
| [OperatorForeground](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.SfFilterEditor.html#Syncfusion_Data_FilterEditor_SfFilterEditor_OperatorForeground) | Foreground of the operator selector. |
| [ValueForeground](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.SfFilterEditor.html#Syncfusion_Data_FilterEditor_SfFilterEditor_ValueForeground) | Foreground of the value editor. |
| [NodeBorderBrush](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.SfFilterEditor.html#Syncfusion_Data_FilterEditor_SfFilterEditor_NodeBorderBrush) | Border brush of the condition and group nodes. |
| [ConnectorBrush](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.SfFilterEditor.html#Syncfusion_Data_FilterEditor_SfFilterEditor_ConnectorBrush) | Brush of the connector lines between nodes. |
| [ValidationBrush](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.SfFilterEditor.html#Syncfusion_Data_FilterEditor_SfFilterEditor_ValidationBrush) | Brush used to indicate an invalid value. |

The `Background`, `Foreground`, `BorderBrush` and `BorderThickness` properties are also set by the default style.

{% tabs %}
{% highlight xaml %}
<Window.Resources>
    <Style x:Key="customFilterEditorStyle" TargetType="filtereditor:SfFilterEditor">
        <Setter Property="Background" Value="AliceBlue" />
        <Setter Property="Foreground" Value="HotPink" />
        <Setter Property="FieldForeground" Value="RoyalBlue" />
        <Setter Property="OperatorForeground" Value="MediumOrchid" />
        <Setter Property="ValueForeground" Value="DarkSlateGray" />
        <Setter Property="ConnectorBrush" Value="CornflowerBlue" />
        <Setter Property="ValidationBrush" Value="Crimson" />
    </Style>
</Window.Resources>

<syncfusion:SfDataGrid x:Name="dataGrid"
                       AllowFiltering="True"
                       AutoGenerateColumns="True"
                       EnableFilterEditor="True"
                       FilterEditorStyle="{StaticResource customFilterEditorStyle}"
                       ItemsSource="{Binding Orders}" />
{% endhighlight %}
{% highlight c# %}
this.dataGrid.FilterEditorStyle = this.FindResource("customFilterEditorStyle") as Style;
{% endhighlight %}
{% endtabs %}

N> Add the `xmlns:filtereditor="clr-namespace:Syncfusion.Data.FilterEditor;assembly=Syncfusion.Data.WPF"` namespace to the window. The `Syncfusion.Data.WPF` assembly is required.

![Filter Editor Style](Filter-Editor-images\wpf-datagrid-filter-editor-style.png)

### Customize the Filter Editor Panel

You can set the [SfDataGrid.FilterPanelStyle](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfDataGrid.html#Syncfusion_UI_Xaml_Grid_SfDataGrid_FilterPanelStyle) property to customize the Filter Editor Panel without replacing the panel instance. The style is reapplied when the Grid template is reapplied. Setting the property to `null` restores the default style.

The `FilterEditorPanel` control exposes the following properties for the filter expression tokens.

| Property | Description |
|----------|-------------|
| [MemberBackground](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FilterEditorPanel.html#Syncfusion_Data_FilterEditor_FilterEditorPanel_MemberBackground) | Background of the field name tokens. |
| [MemberForeground](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FilterEditorPanel.html#Syncfusion_Data_FilterEditor_FilterEditorPanel_MemberForeground) | Foreground of the field name tokens. |
| [ValueBackground](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FilterEditorPanel.html#Syncfusion_Data_FilterEditor_FilterEditorPanel_ValueBackground) | Background of the value tokens. |
| [ValueForeground](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.FilterEditor.FilterEditorPanel.html#Syncfusion_Data_FilterEditor_FilterEditorPanel_ValueForeground) | Foreground of the value tokens. |

{% tabs %}
{% highlight xaml %}
<Window.Resources>
    <Style x:Key="customFilterPanelStyle" TargetType="filtereditor:FilterEditorPanel">
        <Setter Property="Background" Value="GhostWhite" />
        <Setter Property="Foreground" Value="DarkBlue" />
        <Setter Property="BorderBrush" Value="RoyalBlue" />
        <Setter Property="MemberBackground" Value="CornflowerBlue" />
        <Setter Property="MemberForeground" Value="White" />
        <Setter Property="ValueBackground" Value="LightSteelBlue" />
        <Setter Property="ValueForeground" Value="DarkSlateGray" />
    </Style>
</Window.Resources>

<syncfusion:SfDataGrid x:Name="dataGrid"
                       AllowFiltering="True"
                       AutoGenerateColumns="True"
                       EnableFilterEditor="True"
                       FilterPanelPosition="Bottom"
                       FilterPanelStyle="{StaticResource customFilterPanelStyle}"
                       ItemsSource="{Binding Orders}" />
{% endhighlight %}
{% highlight c# %}
this.dataGrid.FilterPanelStyle = this.FindResource("customFilterPanelStyle") as Style;
{% endhighlight %}
{% endtabs %}

![Filter Panel Style](Filter-Editor-images\wpf-datagrid-filter-panel-style.png)

### Customize the Filter Editor Panel at runtime

You can access the Filter Editor Panel hosted by the DataGrid through the read-only [SfDataGrid.FilterPanel](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfDataGrid.html#Syncfusion_UI_Xaml_Grid_SfDataGrid_FilterPanel) property and customize its appearance at runtime.

The Filter Editor Panel instance is created and managed by the DataGrid and cannot be replaced. However, you can modify its public appearance properties after the panel is created.

{% highlight c# %}

private void UpdateFilterPanelAppearance()
{
    FilterEditorPanel panel = this.dataGrid.FilterPanel;

    if (panel == null)
        return;

    panel.Background = Brushes.GhostWhite;
    panel.Foreground = Brushes.DarkBlue;
    panel.BorderBrush = Brushes.RoyalBlue;
    panel.BorderThickness = new Thickness(1);
    panel.MemberBackground = Brushes.CornflowerBlue;
    panel.MemberForeground = Brushes.White;
    panel.ValueBackground = Brushes.LightSteelBlue;
    panel.ValueForeground = Brushes.DarkSlateGray;
}

{% endhighlight %}

Use the `FilterPanelStyle` property to apply a reusable predefined style. Use the `FilterPanel` property to customize individual appearance properties directly at runtime.

N> The `FilterPanel` property returns `null` when the Filter Editor Panel is unavailable, such as when `FilterPanelPosition` is set to `None` or before the DataGrid template creates the panel.

## Theme Support

The Filter Editor and Filter Editor Panel support the built-in Syncfusion themes. Refer to the below links to apply themes for the SfDataGrid,
* [Apply a theme to the Grid by using SfSkinManager](https://help.syncfusion.com/wpf/themes/skin-manager).
* [Create a custom theme using ThemeStudio](https://help.syncfusion.com/wpf/themes/theme-studio#creating-custom-theme)

{% tabs %}
{% highlight xaml %}
<Window xmlns:syncfusion="http://schemas.syncfusion.com/wpf"
        xmlns:sfskin="clr-namespace:Syncfusion.SfSkinManager;assembly=Syncfusion.SfSkinManager.WPF"
        sfskin:SfSkinManager.Theme="{sfskin:SkinManager ThemeName=FluentDark}">
    <syncfusion:SfDataGrid x:Name="dataGrid"
                           AllowFiltering="True"
                           AutoGenerateColumns="True"
                           EnableFilterEditor="True"
                           FilterPanelPosition="Bottom"
                           ItemsSource="{Binding Orders}" />
</Window>
{% endhighlight %}
{% highlight c# %}
SfSkinManager.SetTheme(this, new Theme("FluentDark"));
{% endhighlight %}
{% endtabs %}

![Theme applied to Filter Panel](Filter-Editor-images\wpf-datagrid-filter-panel-theme.png)

N> The Filter Editor Panel uses the theme applied to the `SfDataGrid`. The Filter Editor window requires the current Grid theme to be applied separately because it is created as a separate window.


### Apply the theme to the Filter Editor window

The Filter Editor is hosted in a separate window. Hence, the theme applied to the `SfDataGrid` is not automatically applied to the Filter Editor window.

You can apply the current `SfDataGrid` theme to the Filter Editor window by handling the [SfDataGrid.FilterEditorWindowLoaded](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfDataGrid.html#Syncfusion_UI_Xaml_Grid_SfDataGrid_FilterEditorWindowLoaded) event and calling the `SfSkinManager.SetTheme` method.

The theme applied to the `SfDataGrid` can be retrieved by using the `SfSkinManager.GetTheme` method and applied to the Filter Editor window when it is loaded.

{% tabs %}
{% highlight c# %}

this.dataGrid.FilterEditorWindowLoaded += OnFilterEditorWindowLoaded ;

private void OnFilterEditorWindowLoaded(object sender, FilterEditorWindowEventArgs e)
{
    Theme currentTheme = SfSkinManager.GetTheme(this.dataGrid);
    if (currentTheme != null)
    {
        SfSkinManager.SetTheme(e.FilterEditorWindow, currentTheme);
    }
}

{% endhighlight %}
{% endtabs %}

![Theme applied to Filter Editor Window](Filter-Editor-images\wpf-datagrid-filter-editor-window-theme.png)

You can download the sample [here](https://github.com/SyncfusionExamples/Build-Complex-Filters-Visually-with-the-Filter-Editor-in-WPF-DataGrid).

## Limitations

The following limitations apply to the Filter Editor integration:

* Filter criteria can be created only for the fields available through the [SfDataGrid.Columns](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfDataGrid.html#Syncfusion_UI_Xaml_Grid_SfDataGrid_Columns).
* Columns for which filtering is disabled are not available for creating filter conditions.
* Filters applied using the [SfDataGrid.View.Filter](https://help.syncfusion.com/cr/wpf/Syncfusion.Data.CollectionViewAdv.html#Syncfusion_Data_CollectionViewAdv_Filter) delegate are not displayed as editable filter expressions in the Filter Editor.