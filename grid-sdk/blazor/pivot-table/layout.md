---
layout: post
title: Layout in Blazor Pivot Table | Syncfusion
description: Learn about Compact, Tabular, and Flat layouts in the Blazor Pivot Table and how to configure each view.
platform: grid-sdk
control: Pivot Table
documentation: ug
---

# Layout in Blazor Pivot Table

The Syncfusion<sup style="font-size:70%">&reg;</sup> Blazor Pivot Table supports three layouts for presenting data:

* **Default Compact**: Displays row fields in a stepped hierarchy within a single column.
* **Classic (Tabular)**: Displays row fields in separate columns with subtotals for each group.
* **Flat**: Displays relational source records in a flat grid rather than a summarized pivot view.

## Default Compact Layout

The Compact layout is the default presentation. Row fields appear in a single column as an expandable, collapsible hierarchy, preserving parent-child relationships while using less horizontal space. To set it explicitly, set the `Layout` property in `PivotViewGridSettings` to `PivotLayout.Compact`.

## Classic Layout

N> The classic layout applies only to relational data sources and operates in both client-side and server-side engines.

The classic layout, also known as the *tabular layout*, displays fields placed on the row axis side by side in separate columns. Grand totals appear at the end of all rows by default, while subtotals appear in a separate row beneath each group. Filtering, sorting, drag-and-drop, and expand/collapse operations remain available as in the Compact layout.

To enable the classic layout, set the `Layout` property in the [PivotViewGridSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.PivotView.PivotViewGridSettings.html) of the Pivot Table to **PivotLayout.Tabular**.

```cshtml

@using Syncfusion.Blazor.PivotView

<SfPivotView TValue="ProductDetails" @ref="pivot" Height="450" Width="100%" ShowFieldList=true>
    <PivotViewDataSourceSettings DataSource="@dataSource">
        <PivotViewColumns>
            <PivotViewColumn Name="Year"></PivotViewColumn>
            <PivotViewColumn Name="Quarter"></PivotViewColumn>
        </PivotViewColumns>
        <PivotViewRows>
            <PivotViewRow Name="Product_Categories"></PivotViewRow>
            <PivotViewRow Name="Products"></PivotViewRow>
            <PivotViewRow Name="Order_Source"></PivotViewRow>
        </PivotViewRows>
        <PivotViewValues>
            <PivotViewValue Name="Sold" Caption="Units Sold"></PivotViewValue>
            <PivotViewValue Name="Amount" Caption="Sold Amount"></PivotViewValue>
        </PivotViewValues>
        <PivotViewFormatSettings>
            <PivotViewFormatSetting Name="Amount" Format="C0"></PivotViewFormatSetting>
            <PivotViewFormatSetting Name="Sold" Format="N0"></PivotViewFormatSetting>
        </PivotViewFormatSettings>
        <PivotViewDrilledMembers>
            <PivotViewDrilledMember Name="Product_Categories" Items="@(new string[] { "Accessories", "Bikes" })"></PivotViewDrilledMember>
            <PivotViewDrilledMember Name="Products" Delimiter="##" Items="@(new string[] { "Accessories##Helmets" })"></PivotViewDrilledMember>
        </PivotViewDrilledMembers>
        <PivotViewFilterSettings>
            <PivotViewFilterSetting Name="Products" Type="FilterType.Exclude" Items="@(new string[] { "Cleaners", "Fenders" })"></PivotViewFilterSetting>
        </PivotViewFilterSettings>
    </PivotViewDataSourceSettings>
    <PivotViewGridSettings ColumnWidth="120" Layout=layout></PivotViewGridSettings>
</SfPivotView>

@code {
    public SfPivotView<ProductDetails>? pivot;
    public List<ProductDetails> dataSource { get; set; }
    public PivotLayout layout = PivotLayout.Tabular;

    protected override void OnInitialized()
    {
        this.dataSource = ProductDetails.GetProductData().ToList();
    }

    public class ProductDetails
    {
        public int In_Stock { get; set; }
        public int Sold { get; set; }
        public double Amount { get; set; }
        public string Country { get; set; } = string.Empty;
        public string Product_Categories { get; set; } = string.Empty;
        public string Products { get; set; } = string.Empty;
        public string Order_Source { get; set; } = string.Empty;
        public string Year { get; set; } = string.Empty;
        public string Quarter { get; set; } = string.Empty;
    }
}

```

![Classic Layout in Blazor Pivot Table](images/blazor-pivot-table-classic-layout.webp)

**Limitations**

*   Positioning row subtotals at the **Top** is not supported.
*   The following features are currently not supported in the Pivot Table:
    1.  Column resizing
    2.  Auto-fit
    3.  Column reordering when the grouping bar feature is enabled
    4.  Clip mode

## Flat Analytical Table View

The Flat layout displays relational source records in a grid instead of summarizing them in a pivot layout. Each configured row, column, and value field is displayed as a grid column, and each source record is displayed as a grid row. Unlike the Compact layout, it does not display a row hierarchy or expand/collapse icons. Unlike the Tabular layout, it does not display grouped row headers or subtotals. Grand totals can be shown or hidden through the flat settings.

N> The Flat layout is supported only for relational data sources. Use the Compact layout for summarized, cross-tab analysis.

The [`Layout`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.PivotView.PivotViewGridSettings.html#Syncfusion_Blazor_PivotView_PivotViewGridSettings_Layout) property in `PivotViewGridSettings` accepts `PivotLayout.Compact` (default), `PivotLayout.Tabular`, or `PivotLayout.Flat`. The `LayoutChanged` callback is raised when the layout changes.

To enable the Flat layout, set `Layout` in `PivotViewGridSettings` to `PivotLayout.Flat`. Configure optional grid features such as paging, sorting, filtering, column selection, and column order with the `PivotViewFlatSettings` child component or by assigning a `PivotViewFlatSettings` instance to the `FlatSettings` property. The example also enables the Layout toolbar item so users can switch layouts at runtime:

```cshtml
@using Syncfusion.Blazor.PivotView
@using Syncfusion.Blazor.Grids

<SfPivotView TValue="ProductDetails" Height="450" Width="100%" ShowToolbar="true" Toolbar="@toolbar">
    <PivotViewDataSourceSettings DataSource="@dataSource">
        <PivotViewColumns>
            <PivotViewColumn Name="Year"></PivotViewColumn>
            <PivotViewColumn Name="Quarter"></PivotViewColumn>
        </PivotViewColumns>
        <PivotViewRows>
            <PivotViewRow Name="Product_Categories"></PivotViewRow>
            <PivotViewRow Name="Products"></PivotViewRow>
        </PivotViewRows>
        <PivotViewValues>
            <PivotViewValue Name="Sold" Caption="Units Sold"></PivotViewValue>
            <PivotViewValue Name="Amount" Caption="Sold Amount"></PivotViewValue>
        </PivotViewValues>
    </PivotViewDataSourceSettings>
    <PivotViewGridSettings Layout="PivotLayout.Flat"></PivotViewGridSettings>
    <PivotViewFlatSettings
        AllowSorting="true"
        AllowMultiSorting="true"
        AllowFiltering="true"
        FilterType="FilterType.Excel"
        AllowPaging="true"
        PageSize="10"
        ShowColumnChooser="true"
        IncludeColumnChooserInToolbar="true"
        ColumnOrder="@columnOrder"
        ShowGrandTotals="true">
    </PivotViewFlatSettings>
</SfPivotView>

@code {
    private List<ToolbarItems> toolbar = new() { ToolbarItems.Layout };
    private List<string> columnOrder = new()
    {
        "Product_Categories", "Products", "Year", "Quarter", "Sold", "Amount"
    };
    public List<ProductDetails> dataSource { get; set; } = new();

    protected override void OnInitialized()
    {
        dataSource = ProductDetails.GetProductData().ToList();
    }

    public class ProductDetails
    {
        public int Sold { get; set; }
        public double Amount { get; set; }
        public string Product_Categories { get; set; } = string.Empty;
        public string Products { get; set; } = string.Empty;
        public string Year { get; set; } = string.Empty;
        public string Quarter { get; set; } = string.Empty;
    }
}
```

![Flat Layout in Blazor Pivot Table](images/blazor-pivot-table-flat-layout.png)

## See also

* [Row and column](https://help.syncfusion.com/grid-sdk/blazor/pivot-table/row-and-column)
* [Show/Hide Totals](https://help.syncfusion.com/grid-sdk/blazor/pivot-table/show-hide-totals)
* [Grouping bar](https://help.syncfusion.com/grid-sdk/blazor/pivot-table/grouping-bar)

