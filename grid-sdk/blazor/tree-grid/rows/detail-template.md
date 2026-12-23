---
layout: post
title: Detail Template in Blazor Tree Grid Component | Syncfusion®
description: Learn how to configure detail templates, control detail-row visibility, and handle detail-template events in the Blazor Tree Grid.
platform: grid-sdk
control: Tree Grid
documentation: ug
---

# Detail Template in Blazor Tree Grid Component

The detail template displays additional information for a record in a separate detail row. The [DetailTemplate](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.TreeGrid.SfTreeGrid-1.html#Syncfusion_Blazor_TreeGrid_SfTreeGrid_1_DetailTemplate) accepts Razor content and provides the original data record as its context.

## Set default detail-row visibility

Use the `DetailTemplateVisibility` property to choose which records display a detail row by default. The default value is `DetailTemplateVisibility.All`.

| Value | Description |
|---|---|
| `Parent` | Displays detail rows for root-level records. |
| `Child` | Displays detail rows for non-root records at any hierarchy depth. |
| `All` | Displays a detail row for every record by default. |
| `None` | Does not display detail rows by default. |

Detail-row visibility is separate from the TreeGrid hierarchy's node expansion state. A collapsed ancestor hides its descendants and their detail rows until the ancestor is expanded. With `EnableCollapseAll` enabled and `DetailTemplateVisibility.All`, collapsed records that have children do not display a detail row by default, while leaf records can still display one.

Per-record calls to `ExpandDetailTemplateAsync` and `CollapseDetailTemplateAsync` override the visibility policy for the affected record. Changing `DetailTemplateVisibility` or replacing the data source clears these overrides. During printing, detail rows can be rendered independently of `DetailTemplateVisibility`.

## Define a detail template

The following example configures detail rows for all records and uses the original `Employee` record as the template context.

{% tabs %}

{% highlight razor %}

@using TreeGridComponent.Data
@using Syncfusion.Blazor.TreeGrid
@using System.Collections.Generic
@inject Microsoft.AspNetCore.Components.NavigationManager UriHelper

<SfTreeGrid TValue="Employee" Height="400" DataSource="@TreeData" IdMapping="EmployeeID" ParentIdMapping="ParentId" TreeColumnIndex="0" DetailTemplateVisibility="DetailTemplateVisibility.All">
    <TreeGridTemplates>
        <DetailTemplate Context="item">
            <div style="position: relative; display: inline-block; float: left; font-weight: bold; width: 10%;padding:5px 4px 2px 27px;;">
                <img src="@UriHelper.ToAbsoluteUri($"images/{item.Name}.png")" alt="@item.Name" />
            </div>
            <div style="padding-left: 10px; display: inline-block; width: 66%; text-wrap: normal;font-size:13px;font-family:'Segoe UI';">
                <div class="e-description" style="word-wrap: break-word;">
                    <b>@item.Name</b> lives at @item.Address, @item.Country. @item.Name holds a position of <b>@item.Designation</b> in our WA department, (Seattle USA).
                </div>
                <div class="e-description" style="word-wrap: break-word;margin-top:5px;">
                    <b style="margin-right:10px;">Contact:</b>@item.Contact
                </div>
            </div>
        </DetailTemplate>
    </TreeGridTemplates>
    <TreeGridColumns>
        <TreeGridColumn Field="Name" HeaderText="Name" Width="160"></TreeGridColumn>
        <TreeGridColumn Field="DOB" HeaderText="DOB" Width="10" Type="Syncfusion.Blazor.Grids.ColumnType.Date" Format="yMd"></TreeGridColumn>
        <TreeGridColumn Field="Designation" HeaderText="Designation" Width="120"></TreeGridColumn>
        <TreeGridColumn Field="EmpID" HeaderText="Employee ID" Width="80" TextAlign="Syncfusion.Blazor.Grids.TextAlign.Right"></TreeGridColumn>
        <TreeGridColumn Field="Country" HeaderText="Country" Width="100"></TreeGridColumn>
    </TreeGridColumns>
</SfTreeGrid>


@code{
    public IEnumerable<Employee> TreeData { get; set; }
    protected override void OnInitialized()
    {
        TreeData = Employee.GetTemplateData();
    }
}

{% endhighlight %}

{% highlight c# %}

namespace TreeGridComponent.Data {

public class Employee
    {
        public string Name { get; set; }
        public string FullName { get; set; }
        public DateTime? DOB { get; set; }
        public string Designation { get; set; }
        public string EmpID { get; set; }
        public int? EmployeeID { get; set; }
        public string Country { get; set; }
        public string Address { get; set; }
        public string Contact { get; set; }
        public int? ParentId { get; set; }
        public TreeData Treedata { get; set; }

        public static List<Employee> GetTemplateData()
        {
            List<Employee> DataCollection = new List<Employee>();

            DataCollection.Add(new Employee { Name = "Robert King",FullName = "RobertKing",Designation = "Chief Executive Officer",EmployeeID = 1,EmpID = "EMP001",Address = "507 - 20th Ave. E.Apt. 2A, Seattle",Contact = "(206) 555-9857",Country = "USA",DOB = new DateTime(1963, 2, 15),ParentId = null,Treedata = new TreeData() { ID = 21}});
            DataCollection.Add(new Employee { Name = "David william",FullName = "DavidWilliam",Designation = "Vice President",EmployeeID = 2,EmpID = "EMP004",Address = "722 Moss Bay Blvd., Kirkland",Contact = "(206) 555-3412",Country = "USA",DOB = new DateTime(1971, 5, 20),ParentId = 1,Treedata = new TreeData() { ID = 21 }});
            DataCollection.Add(new Employee { Name = "Nancy Davolio",FullName = "NancyDavolio",Designation = "Marketing Executive",EmployeeID = 3,EmpID = "EMP035",Address = "4110 Old Redmond Rd., Redmond",Contact = "(206) 555-8122",Country = "USA",DOB = new DateTime(1966, 3, 19),ParentId = 1,Treedata = new TreeData() { ID = 21 }});
            DataCollection.Add(new Employee { Name = "Andrew Fuller",FullName = "AndrewFuller",Designation = "Sales Representative",EmployeeID = 4,EmpID = "EMP045",Country = "UK",DOB = new DateTime(1980, 9, 20),ParentId = 1,Treedata = new TreeData() { ID = 21 }});
            return DataCollection;
        }
    }
}

{% endhighlight %}

{% endtabs %}

## Show or hide a detail row

To toggle a detail row in the UI, hover over the record to display the eye icon, then select it. The icon expands or collapses that record's detail row without changing the hierarchy node's expansion state.

To control detail rows in code, use `ExpandDetailTemplateAsync` and `CollapseDetailTemplateAsync`. A `DetailTemplate` must be configured. These methods affect the detail row only; they do not expand or collapse the record's hierarchy node.

If a record cannot be resolved or has no data row in the current TreeGrid view, the method has no effect. It does not navigate to another page or virtual window. No lifecycle event is raised when a method is called for a detail row already in the requested state.

```cshtml
@using System.Collections.Generic
@using System.Linq
@using Syncfusion.Blazor.TreeGrid
@using TreeGridComponent.Data

<SfTreeGrid @ref="TreeGrid" TValue="Employee" DataSource="@TreeData"
            IdMapping="EmployeeID" ParentIdMapping="ParentId"
            DetailTemplateVisibility="DetailTemplateVisibility.None">
    <TreeGridTemplates>
        <DetailTemplate Context="item">
            <div>@item.Name - @item.Designation</div>
        </DetailTemplate>
    </TreeGridTemplates>
    <TreeGridColumns>
        <TreeGridColumn Field="Name" HeaderText="Name" />
    </TreeGridColumns>
</SfTreeGrid>

<button @onclick="() => TreeGrid.ExpandDetailTemplateAsync(TreeData.First())">Show details</button>
<button @onclick="() => TreeGrid.CollapseDetailTemplateAsync(TreeData.First())">Hide details</button>

@code {
    private SfTreeGrid<Employee> TreeGrid;
    private List<Employee> TreeData = Employee.GetTemplateData();
}
```

The visibility policy establishes the default state, and per-record calls override it. For a custom toggle control, manage its expanded state in your application and update it from the lifecycle events. The TreeGrid does not provide a public `IsDetailTemplateExpanded` query or `ToggleDetailTemplateAsync` method.

## Detail template events

Lifecycle events are raised only when an expand or collapse request targets a state different from the detail row's current state. The before-events, `DetailTemplateExpanding` and `DetailTemplateCollapsing`, run before the update and can cancel it by setting `Cancel = true`. If an event is canceled, the detail row is not inserted or removed and the corresponding after-event is not raised. The after-events, `DetailTemplateExpanded` and `DetailTemplateCollapsed`, run after the update and cannot cancel it. Each event argument's `Data` property contains the original affected record.

```cshtml
@using Syncfusion.Blazor.TreeGrid
@using System.Collections.Generic
@using TreeGridComponent.Data

<SfTreeGrid @ref="TreeGrid" TValue="Employee" DataSource="@TreeData"
            IdMapping="EmployeeID" ParentIdMapping="ParentId">
    <TreeGridEvents TValue="Employee"
                    DetailTemplateExpanding="OnDetailTemplateExpanding"
                    DetailTemplateExpanded="OnDetailTemplateExpanded"
                    DetailTemplateCollapsing="OnDetailTemplateCollapsing"
                    DetailTemplateCollapsed="OnDetailTemplateCollapsed" />
    <TreeGridTemplates>
        <DetailTemplate Context="item">
            <div>@item.Name - @item.Designation</div>
        </DetailTemplate>
    </TreeGridTemplates>
    <TreeGridColumns>
        <TreeGridColumn Field="Name" HeaderText="Name" />
    </TreeGridColumns>
</SfTreeGrid>

@code {
    private SfTreeGrid<Employee> TreeGrid;
    private List<Employee> TreeData = Employee.GetTemplateData();

    private void OnDetailTemplateExpanding(DetailTemplateExpandingEventArgs<Employee> args)
    {
        // Replace this condition with the rule used by your application.
        if (args.Data.Designation == "Inactive")
        {
            args.Cancel = true;
        }
    }

    private void OnDetailTemplateExpanded(DetailTemplateExpandedEventArgs<Employee> args)
    {
        // The detail row for args.Data has been expanded.
    }

    private void OnDetailTemplateCollapsing(DetailTemplateCollapsingEventArgs<Employee> args)
    {
        // Set args.Cancel = true to prevent this detail row from collapsing.
    }

    private void OnDetailTemplateCollapsed(DetailTemplateCollapsedEventArgs<Employee> args)
    {
        // The detail row for args.Data has been collapsed.
    }
}
```

![Blazor Tree Grid with Detail Template](../images/blazor-treegrid-detail-template.webp)
