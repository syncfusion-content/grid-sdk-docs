---
layout: post
title: Foreign key column in Blazor TreeGrid Component | Syncfusion®
description: Learn how to display related data in the Blazor TreeGrid using a foreign key column, and how it works with editing, filtering, sorting, searching and exporting.
platform: grid-sdk
control: TreeGrid
documentation: ug
---

# Foreign key column in Blazor TreeGrid

A foreign key column shows readable text from a related data source instead of the raw key stored in the TreeGrid data. For example, a task record stores `DepartmentId`, and the column shows the department name.

Add a foreign key column with the `TreeGridForeignColumn` component. It supports these properties:

| Property | Description |
|----------|-------------|
| `ForeignDataSource` | The collection that holds the related records. The TreeGrid only reads it and never changes it. |
| `ForeignKeyField` | The field in the foreign data source that matches the column value. If you leave it empty, the column `Field` name is used. |
| `ForeignKeyValue` | The field in the foreign data source whose value is displayed in the cell. |
| `MissingValueText` | The text displayed when no record in the foreign data source matches the key. If you leave it empty, the raw key is displayed. |

## Binding local data

The following example binds 120 hierarchical task records (20 parent tasks with 5 child tasks each). The `DepartmentId`, `AssigneeId` and `PriorityId` columns store only numbers, and the TreeGrid shows the matching names. Paging is enabled with `PageSizeMode` set to `Root` and `PageSize` set to 2, so each page shows 2 parent tasks with their child tasks.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.TreeGrid
@using Syncfusion.Blazor.Grids

<SfTreeGrid DataSource="@Tasks" IdMapping="TaskId" ParentIdMapping="ParentId" TreeColumnIndex="1" AllowPaging="true" Height="350">
    <TreeGridPageSettings PageSize="2" PageSizeMode="PageSizeMode.Root"></TreeGridPageSettings>
    <TreeGridColumns>
        <TreeGridColumn Field="TaskId" HeaderText="Task ID" IsPrimaryKey="true" Width="90"></TreeGridColumn>
        <TreeGridColumn Field="TaskName" HeaderText="Task Name" Width="220"></TreeGridColumn>
        <TreeGridForeignColumn Field="DepartmentId" HeaderText="Department"
                               ForeignDataSource="@Departments"
                               ForeignKeyField="Id"
                               ForeignKeyValue="Name"
                               Width="140">
        </TreeGridForeignColumn>
        <TreeGridForeignColumn Field="AssigneeId" HeaderText="Assignee"
                               ForeignDataSource="@Employees"
                               ForeignKeyField="Id"
                               ForeignKeyValue="Name"
                               MissingValueText="Unassigned"
                               Width="140">
        </TreeGridForeignColumn>
        <TreeGridForeignColumn Field="PriorityId" HeaderText="Priority"
                               ForeignDataSource="@Priorities"
                               ForeignKeyField="Id"
                               ForeignKeyValue="Name"
                               Width="110">
        </TreeGridForeignColumn>
        <TreeGridColumn Field="StartDate" HeaderText="Start Date" Format="d" Type="ColumnType.Date" TextAlign="TextAlign.Right" Width="120"></TreeGridColumn>
        <TreeGridColumn Field="Progress" HeaderText="Progress (%)" TextAlign="TextAlign.Right" Width="120"></TreeGridColumn>
    </TreeGridColumns>
</SfTreeGrid>

@code {
    public List<TaskData> Tasks { get; set; }
    public List<LookupItem> Departments { get; set; }
    public List<LookupItem> Employees { get; set; }
    public List<LookupItem> Priorities { get; set; }

    protected override void OnInitialized()
    {
        Departments = new List<LookupItem>
        {
            new LookupItem { Id = 1, Name = "Engineering" },
            new LookupItem { Id = 2, Name = "Design" },
            new LookupItem { Id = 3, Name = "Marketing" }
        };
        Employees = new List<LookupItem>
        {
            new LookupItem { Id = 1, Name = "Nancy Davolio" },
            new LookupItem { Id = 2, Name = "Andrew Fuller" },
            new LookupItem { Id = 3, Name = "Janet Leverling" },
            new LookupItem { Id = 4, Name = "Margaret Peacock" }
        };
        Priorities = new List<LookupItem>
        {
            new LookupItem { Id = 1, Name = "High" },
            new LookupItem { Id = 2, Name = "Normal" },
            new LookupItem { Id = 3, Name = "Low" }
        };

        string[] projects =
        {
            "Website Redesign", "Mobile App Launch", "Cloud Migration", "Security Audit",
            "API Integration", "Customer Portal", "Payment Gateway", "Analytics Dashboard",
            "Inventory System", "Onboarding Flow", "Search Upgrade", "Notification Service",
            "Billing Automation", "Data Warehouse", "CRM Integration", "Performance Tuning",
            "Localization", "Reporting Engine", "User Permissions", "Disaster Recovery"
        };
        string[] phases = { "Requirements", "Design", "Implementation", "Testing", "Deployment" };

        Tasks = new List<TaskData>();
        int id = 1;
        for (int p = 0; p < projects.Length; p++)
        {
            int parentId = id++;
            Tasks.Add(new TaskData
            {
                TaskId = parentId,
                TaskName = projects[p],
                DepartmentId = p % 3 + 1,
                AssigneeId = (p + 1) % 5,
                PriorityId = p % 3 + 1,
                StartDate = new DateTime(2026, 1, 1).AddDays(p * 7),
                Progress = (p + 1) * 4
            });
            for (int c = 0; c < phases.Length; c++)
            {
                Tasks.Add(new TaskData
                {
                    TaskId = id++,
                    TaskName = phases[c],
                    ParentId = parentId,
                    DepartmentId = (p + c) % 3 + 1,
                    AssigneeId = (p + c + 1) % 5,
                    PriorityId = (p + c) % 3 + 1,
                    StartDate = new DateTime(2026, 1, 1).AddDays(p * 7 + c + 1),
                    Progress = (c + 1) * 20
                });
            }
        }
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public int? ParentId { get; set; }
        public int DepartmentId { get; set; }
        public int AssigneeId { get; set; }
        public int PriorityId { get; set; }
        public DateTime StartDate { get; set; }
        public int Progress { get; set; }
    }

    public class LookupItem
    {
        public int Id { get; set; }
        public string Name { get; set; }
    }
}
{% endhighlight %}
{% endtabs %}

In this example, `AssigneeId` 0 is not in `Employees`, so those cells show "Unassigned".

> If several foreign key columns use the same foreign data source and key field, changing a key in one column can also change the text shown in the others.

## Binding remote data

You can also use a foreign key column when the TreeGrid is bound to remote data through `SfDataManager` and a `DataAdaptor` (`CustomAdaptor`). The example below loads 30 task records from a custom adaptor and maps `DepartmentId` to `Departments`.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor
@using Syncfusion.Blazor.TreeGrid
@using Syncfusion.Blazor.Grids
@using Syncfusion.Blazor.Data

<SfTreeGrid TValue="TaskData" IdMapping="TaskId" ParentIdMapping="ParentId" HasChildMapping="isParent" TreeColumnIndex="1" Height="350">
    <SfDataManager AdaptorInstance="@typeof(TaskCustomAdaptor)" Adaptor="Adaptors.CustomAdaptor"></SfDataManager>
    <TreeGridColumns>
        <TreeGridColumn Field="TaskId" HeaderText="Task ID" IsPrimaryKey="true" Width="90"></TreeGridColumn>
        <TreeGridColumn Field="TaskName" HeaderText="Task Name" Width="220"></TreeGridColumn>
        <TreeGridForeignColumn Field="DepartmentId" HeaderText="Department"
                               ForeignDataSource="@Departments"
                               ForeignKeyField="Id"
                               ForeignKeyValue="Name"
                               Width="150">
        </TreeGridForeignColumn>
        <TreeGridColumn Field="Duration" HeaderText="Duration (Days)" TextAlign="TextAlign.Right" Width="130"></TreeGridColumn>
    </TreeGridColumns>
</SfTreeGrid>

@code {
    public List<DepartmentInfo> Departments { get; set; } = new List<DepartmentInfo>
    {
        new DepartmentInfo { Id = 1, Name = "Engineering" },
        new DepartmentInfo { Id = 2, Name = "Design" },
        new DepartmentInfo { Id = 3, Name = "Marketing" }
    };

    public class TaskCustomAdaptor : DataAdaptor
    {
        public override Task<object> ReadAsync(DataManagerRequest dm, string key = null)
        {
            List<TaskData> tasks = new List<TaskData>
            {
                new TaskData { TaskId = 1, TaskName = "Website Redesign", DepartmentId = 2, Duration = 12, isParent = true },
                new TaskData { TaskId = 2, TaskName = "Wireframes", ParentId = 1, DepartmentId = 2, Duration = 4 },
                new TaskData { TaskId = 3, TaskName = "Visual Design", ParentId = 1, DepartmentId = 2, Duration = 5 },
                new TaskData { TaskId = 4, TaskName = "Frontend Build", ParentId = 1, DepartmentId = 1, Duration = 6 },
                new TaskData { TaskId = 5, TaskName = "Launch Campaign", ParentId = 1, DepartmentId = 3, Duration = 3 },
                new TaskData { TaskId = 6, TaskName = "Mobile App Launch", DepartmentId = 1, Duration = 15, isParent = true },
                new TaskData { TaskId = 7, TaskName = "API Integration", ParentId = 6, DepartmentId = 1, Duration = 5 },
                new TaskData { TaskId = 8, TaskName = "UI Polish", ParentId = 6, DepartmentId = 2, Duration = 4 },
                new TaskData { TaskId = 9, TaskName = "Beta Testing", ParentId = 6, DepartmentId = 1, Duration = 4 },
                new TaskData { TaskId = 10, TaskName = "App Store Release", ParentId = 6, DepartmentId = 3, Duration = 2 },
                new TaskData { TaskId = 11, TaskName = "Cloud Migration", DepartmentId = 1, Duration = 20, isParent = true },
                new TaskData { TaskId = 12, TaskName = "Infrastructure Audit", ParentId = 11, DepartmentId = 1, Duration = 5 },
                new TaskData { TaskId = 13, TaskName = "Database Setup", ParentId = 11, DepartmentId = 1, Duration = 6 },
                new TaskData { TaskId = 14, TaskName = "Service Cutover", ParentId = 11, DepartmentId = 1, Duration = 5 },
                new TaskData { TaskId = 15, TaskName = "Monitoring Setup", ParentId = 11, DepartmentId = 1, Duration = 4 },
                new TaskData { TaskId = 16, TaskName = "Customer Portal", DepartmentId = 2, Duration = 18, isParent = true },
                new TaskData { TaskId = 17, TaskName = "User Research", ParentId = 16, DepartmentId = 3, Duration = 4 },
                new TaskData { TaskId = 18, TaskName = "Dashboard Layout", ParentId = 16, DepartmentId = 2, Duration = 5 },
                new TaskData { TaskId = 19, TaskName = "Authentication Flow", ParentId = 16, DepartmentId = 1, Duration = 5 },
                new TaskData { TaskId = 20, TaskName = "User Acceptance Testing", ParentId = 16, DepartmentId = 2, Duration = 4 },
                new TaskData { TaskId = 21, TaskName = "Payment Gateway", DepartmentId = 1, Duration = 16, isParent = true },
                new TaskData { TaskId = 22, TaskName = "Provider Selection", ParentId = 21, DepartmentId = 3, Duration = 3 },
                new TaskData { TaskId = 23, TaskName = "Checkout UI", ParentId = 21, DepartmentId = 2, Duration = 4 },
                new TaskData { TaskId = 24, TaskName = "Webhook Integration", ParentId = 21, DepartmentId = 1, Duration = 5 },
                new TaskData { TaskId = 25, TaskName = "Security Verification", ParentId = 21, DepartmentId = 1, Duration = 4 },
                new TaskData { TaskId = 26, TaskName = "Analytics Dashboard", DepartmentId = 3, Duration = 14, isParent = true },
                new TaskData { TaskId = 27, TaskName = "KPI Definition", ParentId = 26, DepartmentId = 3, Duration = 3 },
                new TaskData { TaskId = 28, TaskName = "Chart Components", ParentId = 26, DepartmentId = 2, Duration = 4 },
                new TaskData { TaskId = 29, TaskName = "Data Aggregation", ParentId = 26, DepartmentId = 1, Duration = 4 },
                new TaskData { TaskId = 30, TaskName = "Stakeholder Review", ParentId = 26, DepartmentId = 3, Duration = 3 }
            };

            return Task.FromResult<object>(dm.RequiresCounts
                ? new DataResult { Result = tasks, Count = tasks.Count }
                : tasks);
        }
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public int? ParentId { get; set; }
        public int DepartmentId { get; set; }
        public int Duration { get; set; }
        public bool? isParent { get; set; }
    }

    public class DepartmentInfo
    {
        public int Id { get; set; }
        public string Name { get; set; }
    }
}
{% endhighlight %}
{% endtabs %}

## Editing a foreign key column

When a foreign key column is edited, the cell editor is a drop-down list that shows the display text from the foreign data source. The TreeGrid saves the selected record's key value, not the text, to the data source.

* When you add or insert a new row, the foreign key cell is set to the first key of the foreign data source if the key is `0` or `null` and has no match. This lets you edit the row right away.
* In batch editing, each key change is stored with the other pending changes until you save.

## Filtering, sorting and searching

A foreign key column works with the display text, not the stored key:

* **Filtering**: Filter conditions compare against the display text. The filter menu suggests display text in the Menu and Excel filter types, and the TreeGrid converts the selected text back to the key when it applies the filter.
* **Sorting**: The TreeGrid sorts the column alphabetically by display text, ignoring case.
* **Searching**: Search text is matched against the display text, and search suggestions come from the display text.

## Exporting

Excel, CSV and PDF exports write the display text instead of the key. Keys with no match are exported as `MissingValueText`, or as the key if `MissingValueText` is not set.

## Updating the foreign data source at runtime

Use the following methods of the `SfTreeGrid` component to work with the lookup data. Each method takes the `Field` of the foreign key column.

| Method | Description |
|--------|-------------|
| `SetForeignDataSourceAsync(string field, IEnumerable? dataSource)` | Replaces the foreign data source of a column and refreshes its cells. |
| `RefreshForeignKeyDataAsync(string field)` | Reads the current foreign data source again and refreshes the cells. Use it after you change the collection in place. |
| `GetDisplayValueAsync(string field, object? key)` | Returns the display text for a key. |

If you assign an `ObservableCollection<T>` to `ForeignDataSource`, the TreeGrid notices added, removed and updated items. The lookup is rebuilt the next time a value is needed.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}
@using Syncfusion.Blazor.TreeGrid

<button @onclick="UpdateLookup">Update departments</button>
<button @onclick="ShowName">Show name of key 2</button>
<p>@Message</p>

<SfTreeGrid @ref="TreeGrid" DataSource="@Tasks" IdMapping="TaskId" ParentIdMapping="ParentId" TreeColumnIndex="1">
    <TreeGridEvents TValue="TaskData"
                    ForeignDataSourceChanging="OnChanging"
                    ForeignDataSourceChanged="OnChanged"></TreeGridEvents>
    <TreeGridColumns>
        <TreeGridColumn Field="TaskId" HeaderText="Task ID" IsPrimaryKey="true" Width="100"></TreeGridColumn>
        <TreeGridColumn Field="TaskName" HeaderText="Task Name" Width="200"></TreeGridColumn>
        <TreeGridForeignColumn Field="DepartmentId" HeaderText="Department"
                               ForeignDataSource="@Departments"
                               ForeignKeyField="Id"
                               ForeignKeyValue="DepartmentName"
                               Width="150">
        </TreeGridForeignColumn>
    </TreeGridColumns>
</SfTreeGrid>

@code {
    private SfTreeGrid<TaskData> TreeGrid;
    public string Message { get; set; }
    public List<TaskData> Tasks { get; set; }
    public List<DepartmentInfo> Departments { get; set; }

    protected override void OnInitialized()
    {
        Departments = new List<DepartmentInfo>
        {
            new DepartmentInfo { Id = 1, DepartmentName = "Engineering" },
            new DepartmentInfo { Id = 2, DepartmentName = "Design" }
        };
        Tasks = new List<TaskData>
        {
            new TaskData { TaskId = 1, TaskName = "Product launch", DepartmentId = 1 },
            new TaskData { TaskId = 2, TaskName = "Create mockups", ParentId = 1, DepartmentId = 2 }
        };
    }

    private async Task UpdateLookup()
    {
        await TreeGrid.SetForeignDataSourceAsync("DepartmentId", new List<DepartmentInfo>
        {
            new DepartmentInfo { Id = 1, DepartmentName = "R&D" },
            new DepartmentInfo { Id = 2, DepartmentName = "UX" }
        });
    }

    private async Task ShowName()
    {
        Message = await TreeGrid.GetDisplayValueAsync("DepartmentId", 2);
    }

    private void OnChanging(ForeignDataSourceChangingEventArgs args)
    {
        // Set args.Cancel = true to keep the current data source.
    }

    private void OnChanged(ForeignDataSourceChangedEventArgs args)
    {
        Message = $"{args.ColumnField}: {args.RecordCount} records, {args.AffectedCellCount} cells refreshed";
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public int? ParentId { get; set; }
        public int DepartmentId { get; set; }
    }

    public class DepartmentInfo
    {
        public int Id { get; set; }
        public string DepartmentName { get; set; }
    }
}
{% endhighlight %}
{% endtabs %}

### Events

| Event | Description |
|-------|-------------|
| `ForeignDataSourceChanging` | Occurs before `SetForeignDataSourceAsync` replaces the data source. Set `Cancel` to `true` to stop the change. |
| `ForeignDataSourceChanged` | Occurs after the lookup is rebuilt and the cells are refreshed. |

`ForeignDataSourceChangingEventArgs` has these properties:

* `ColumnField`: The field of the foreign key column.
* `NewDataSource`: The data source that is about to be applied.
* `PreviousDataSource`: The current data source.
* `Cancel`: Set to `true` to cancel the change.

`ForeignDataSourceChangedEventArgs` has these properties:

* `ColumnField`: The field of the foreign key column.
* `RecordCount`: The number of foreign records loaded.
* `AffectedCellCount`: The number of rendered cells that were refreshed.

## Things to know

* If two records in the foreign data source have the same key, the first one is used.
* Keys of different numeric types, such as `int`, `long` and nullable types, match each other.
* The key in `ForeignKeyField` should be unique in the foreign data source.

![Blazor TreeGrid with Foreign Key Columns](../images/blazor-treegrid-foreignkey-column.webp)
