---
layout: post
title: Expand and Collapse Entire Groups in WPF Pivot Table | Syncfusion®
description: Expand or collapse all groups programmatically in Syncfusion® WPF Pivot Table control using ExpandAllGroup and CollapseAllGroup methods.
platform: grid-sdk
control: Pivot Table
documentation: ug
appliesto: UI Component Suite, Grid SDK
---

# How to Expand and Collapse Entire Groups in WPF Pivot Table
## Expanding entire group in Pivot Grid

After defining Pivot Grid control, invoke the method `ExpandAllGroup()` to expand entire group in the Pivot Grid control.

Please refer the below code sample.
 
{% highlight C# %}

        public MainWindow()
        {
            InitializeComponent();
            //To expand entire group in Pivot Grid
            pivotGrid.ExpandAllGroup();
        }
{% endhighlight %}

## Collapsing entire group in Pivot Grid

After defining Pivot Grid control, invoke the method `CollapseAllGroup()` to collapse entire group in the Pivot Grid control.

Please refer the below code sample.

{% highlight C# %}

        public MainWindow()
        {
            InitializeComponent();   
            //To collapse entire group in Pivot Grid
            pivotGrid.CollapseAllGroup();
        }

{% endhighlight %}
