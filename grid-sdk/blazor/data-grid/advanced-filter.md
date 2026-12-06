---
layout: post
title: Advanced Filtering in Blazor DataGrid | Syncfusion®
description: Learn how to enable Advanced Filtering in the Blazor DataGrid, configure initial filter rules, handle filter events, and manage filters programmatically.
platform: grid-sdk
control: DataGrid
documentation: ug
---

# Advanced Filtering in Blazor Data Grid

The [Blazor Data Grid](https://www.syncfusion.com/blazor-components/blazor-datagrid) supports Advanced Filtering through a Query Builder dialog. Users can combine nested conditions with logical operators to create complex filter expressions.

**Enable advanced filtering**

Set the [AllowAdvancedFiltering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html#Syncfusion_Blazor_Grids_SfGrid_1_AllowAdvancedFiltering) property to **true** to enable the Advanced Filter dialog. Add the **Filter** item to the Data Grid toolbar to display the button that opens the dialog.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Ticket" DataSource="@Tickets" AllowAdvancedFiltering="true"
        Toolbar="@(new List<string> { "Filter" })">
    <GridColumns>
        <GridColumn Field="@nameof(Ticket.TicketId)" HeaderText="Ticket ID" IsPrimaryKey="true" />
        <GridColumn Field="@nameof(Ticket.Priority)" HeaderText="Priority" />
        <GridColumn Field="@nameof(Ticket.Status)" HeaderText="Status" />
    </GridColumns>
</SfGrid>

@code {
    private List<Ticket> Tickets = new()
    {
        new() { TicketId = 1001, Priority = "High", Status = "In Progress" },
        new() { TicketId = 1002, Priority = "Medium", Status = "Open" },
        new() { TicketId = 1003, Priority = "High", Status = "Done" }
    };

    public class Ticket
    {
        public int TicketId { get; set; }
        public string Priority { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
    }
}
{% endhighlight %}
{% endtabs %}

## Initial filter

Set the initial filter rule using the [GridAdvancedFilterSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridAdvancedFilterSettings.html) `InitialRule` property. The Data Grid applies this rule when the Data Grid first renders.

The following example initially displays high-priority tickets whose status is not **Done**.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Ticket" DataSource="@Tickets" AllowAdvancedFiltering="true"
        Toolbar="@(new List<string> { "Filter" })">
    <GridAdvancedFilterSettings InitialRule="@InitialRule" />
    <GridColumns>
        <GridColumn Field="@nameof(Ticket.TicketId)" HeaderText="Ticket ID" IsPrimaryKey="true" />
        <GridColumn Field="@nameof(Ticket.Priority)" HeaderText="Priority" />
        <GridColumn Field="@nameof(Ticket.Status)" HeaderText="Status" />
    </GridColumns>
</SfGrid>

@code {
    private List<Ticket> Tickets = new()
    {
        new() { TicketId = 1001, Priority = "High", Status = "In Progress" },
        new() { TicketId = 1002, Priority = "Medium", Status = "Open" },
        new() { TicketId = 1003, Priority = "High", Status = "Done" }
    };

    private AdvancedFilterRule InitialRule = new()
    {
        Condition = "and",
        Rules = new List<AdvancedFilterRule>
        {
            new()
            {
                Field = nameof(Ticket.Priority),
                Operator = "equal",
                Value = "High"
            },
            new()
            {
                Field = nameof(Ticket.Status),
                Operator = "notequal",
                Value = "Done"
            }
        }
    };

    public class Ticket
    {
        public int TicketId { get; set; }
        public string Priority { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
    }
}
{% endhighlight %}
{% endtabs %}

`InitialRule` accepts an [AdvancedFilterRule](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.AdvancedFilterRule.html). A rule can be a group rule with child `Rules` joined by `Condition` (`"and"` or `"or"`), or a leaf rule defined by `Field`, `Operator`, and `Value`. For a group rule, set `IsRuleNegated` to negate the group; for a leaf rule, negation is applied when the operator supports negation.

| Rule property | Description |
|---------------|-------------|
| `Condition` | Logical operator (`"and"` or `"or"`) used to combine a group's child rules. Defaults to `"and"` when omitted. |
| `Rules` | Child rules that make the rule a group rule. When `Rules` is set, the group's `Field`, `Operator`, and `Value` properties are ignored. |
| `IsRuleNegated` | Negates a group rule, or applies the inverse operation to a leaf rule when negation is supported. |
| `IsLocked` | Keeps the rule active but prevents the rule from being edited or removed in the Query Builder. |
| `Field` | Grid column field for a leaf rule. |
| `Label` | Optional display label that overrides the column header text in the filter UI. |
| `Type` | Optional Query Builder field type, such as `"String"`, `"Number"`, `"Date"`, or `"Boolean"`. |
| `Operator` | Comparison operator for a leaf rule, such as `"equal"`, `"contains"`, `"greaterthan"`, or `"between"`. Available operators depend on the field type. |
| `Value` | Comparison value. Unary operators such as `"isnull"` do not require a value; multi-value operators such as `"in"` and `"between"` use a collection. |

## Advanced filtering events

The Advanced Filter feature provides the following events through [GridEvents](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.GridEvents-1.html):

1. `AdvancedFilterOpen` is raised before the dialog opens. Set `args.Cancel` to `true` to prevent the dialog from opening. The arguments also expose the dialog and Query Builder instances.
2. `AdvancedFiltering` is raised before a rule is applied or cleared. Set `args.Cancel` to `true` to cancel the operation, and use `args.IsClear` to determine whether the user is clearing the active filter.
3. `AdvancedFiltered` is raised after a filter operation completes successfully. The `args.Filter` property contains the applied rule, or `null` when the filter has been cleared.

If an apply operation is canceled, the supplied rule remains the configured current rule but is not applied to the data view. If a clear operation is canceled, the active filter remains applied to the data view, while the configured current rule is cleared.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Ticket" DataSource="@Tickets" AllowAdvancedFiltering="true"
        Toolbar="@(new List<string> { "Filter" })">
    <GridEvents TValue="Ticket"
                AdvancedFilterOpen="OnAdvancedFilterOpen"
                AdvancedFiltering="OnAdvancedFiltering"
                AdvancedFiltered="OnAdvancedFiltered" />
    <GridColumns>
        <GridColumn Field="@nameof(Ticket.TicketId)" HeaderText="Ticket ID" IsPrimaryKey="true" />
        <GridColumn Field="@nameof(Ticket.Priority)" HeaderText="Priority" />
        <GridColumn Field="@nameof(Ticket.Status)" HeaderText="Status" />
    </GridColumns>
</SfGrid>

@code {
    private AdvancedFilterRule? AppliedRule;
    private List<Ticket> Tickets = new()
    {
        new() { TicketId = 1001, Priority = "High", Status = "In Progress" },
        new() { TicketId = 1002, Priority = "Medium", Status = "Open" },
        new() { TicketId = 1003, Priority = "High", Status = "Done" }
    };   

    public class Ticket
    {
        public int TicketId { get; set; }
        public string Priority { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
    }
    private void OnAdvancedFilterOpen(AdvancedFilterOpenEventArgs args)
    {
        // Set args.Cancel to true when the dialog should not open.
    }

    private void OnAdvancedFiltering(AdvancedFilteringEventArgs args)
    {
        if (args.IsClear)
        {
            // Set args.Cancel to true to cancel clearing the filter.
        }
    }

    private void OnAdvancedFiltered(AdvancedFilteredEventArgs args)
    {
        AppliedRule = args.Filter;
    }
}
{% endhighlight %}
{% endtabs %}

## Methods

Use the Data Grid reference to open the Advanced Filter dialog, apply a rule programmatically, or clear the active rule.

| Method or property | Description |
|--------------------|-------------|
| `OpenAdvancedFilterDialogAsync` | Opens the Advanced Filter dialog. |
| `ApplyAdvancedFilterAsync` | Applies the specified `AdvancedFilterRule`. |
| `ClearAdvancedFilterAsync` | Clears the active Advanced Filter rule and restores the unfiltered data view. |

The following example assumes the `Ticket` type and `Tickets` data source from the earlier example.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.Grids

<button @onclick="OpenFilter">Open Advanced Filter</button>
<button @onclick="ApplyRule">Apply filter</button>
<button @onclick="ClearFilter">Clear filter</button>
<SfGrid @ref="Grid" TValue="Ticket" DataSource="@Tickets" AllowAdvancedFiltering="true"
        Toolbar="@(new List<string> { "Filter" })">

    <GridColumns>
        <GridColumn Field="@nameof(Ticket.TicketId)" HeaderText="Ticket ID" IsPrimaryKey="true" />
        <GridColumn Field="@nameof(Ticket.Priority)" HeaderText="Priority" />
        <GridColumn Field="@nameof(Ticket.Status)" HeaderText="Status" />
    </GridColumns>
</SfGrid>

@code {
    private SfGrid<Ticket>? Grid;
    private AdvancedFilterRule? AppliedRule;
    private List<Ticket> Tickets = new()
    {
        new() { TicketId = 1001, Priority = "High", Status = "In Progress" },
        new() { TicketId = 1002, Priority = "Medium", Status = "Open" },
        new() { TicketId = 1003, Priority = "High", Status = "Done" }
    };   

    public class Ticket
    {
        public int TicketId { get; set; }
        public string Priority { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
    }
    private async Task OpenFilter()
    {
        if (Grid is not null)
        {
            await Grid.OpenAdvancedFilterDialogAsync();
        }
    }

    private async Task ApplyRule()
    {
        if (Grid is not null)
        {
            await Grid.ApplyAdvancedFilterAsync(new AdvancedFilterRule
            {
                Field = nameof(Ticket.Priority),
                Operator = "equal",
                Value = "High"
            });
        }
    }

    private async Task ClearFilter()
    {
        if (Grid is not null)
        {
            await Grid.ClearAdvancedFilterAsync();
        }
    }
}
{% endhighlight %}
{% endtabs %}
