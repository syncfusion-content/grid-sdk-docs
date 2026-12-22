---
layout: post
title: How to Load an Existing PivotEngine into WPF Pivot Table | Syncfusion®
description: Load an existing or external PivotEngine into Syncfusion® WPF Pivot Table control programmatically by enabling IsExternalEngine and assigning PivotEngine.
platform: grid-sdk
control: Pivot Table
documentation: ug
appliesto: UI Component Suite, Grid SDK
---

# How to Load an Existing PivotEngine into WPF Pivot Table

After defining the Pivot Grid control, set the property `IsExternalEngine` as true. Now create a new PivotEngine using `PivotEngine` class and assign it to your Pivot Grid control's PivotEngine.

Please refer the below code sample.

{% highlight C# %}

    public MainWindow()
        {
            InitializeComponent();
            PivotGridControl pivotGrid = new PivotGridControl();
            this.grid1.Children.Add(pivotGrid);
            ///Set IsExternalEngine to true to use the external PivotEngine.
            pivotGrid.IsExternalEngine = true;
            ///Create a new instance of the PivotEngine.
            PivotEngine pivotEngine = new PivotEngine();
            
            ///Assign the new engine to PivotGrid control.
            pivotGrid.PivotEngine = pivotEngine;
        }

{% endhighlight %}


