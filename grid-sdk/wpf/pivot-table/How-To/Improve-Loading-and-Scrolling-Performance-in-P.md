---
layout: post
title: How to Improve Performance in WPF Pivot Table | Syncfusion®
description: Improve loading and scrolling performance in Syncfusion® WPF Pivot Table control by enabling on-demand calculations and disabling auto-sizing.
platform: grid-sdk
control: Pivot Table
documentation: ug
appliesto: UI Component Suite, Grid SDK
---

# How to Improve Loading and Scrolling Performance in WPF Pivot Table

The performance of the Pivot Grid control can be improved by enabling the on-demand calculation on the value cells and by disabling the auto-sizing option. This refreshes the calculation only while loading or scrolling the Pivot Grid control. This can be achieved by using `EnableOnDemandCalculations` and `AutoSizeOption` properties of Pivot Grid control.

Please refer the below code snippet.

{% highlight C# %}

        public MainWindow()
        {
            InitializeComponent();
            pivotGrid.AutoSizeOption = GridAutoSizeOption.None;
            pivotGrid.PivotEngine.EnableOnDemandCalculations = true;
        }

{% endhighlight %}
