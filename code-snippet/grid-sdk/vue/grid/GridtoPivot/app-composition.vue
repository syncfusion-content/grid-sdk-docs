<template>
  <div><h2>Data Grid / Pivot Table Sample</h2><div><label>Show Pivot Table</label><ejs-switch :change="changeView"></ejs-switch></div>
    <div v-show="!showPivot"><h3>Data Grid</h3><ejs-grid ref="grid" :dataSource="virtualOrderData" :allowPaging="true" :allowSorting="true" :allowFiltering="true" :allowGrouping="true" :pageSettings="pageSettings" :filterSettings="filterSettings" :groupSettings="groupSettings" height="350"><e-columns><e-column field="OrderID" headerText="Order ID" width="120" :isPrimaryKey="true"/><e-column field="CustomerName" headerText="Customer Name" width="160"/><e-column field="OrderDate" headerText="Order Date" width="130" format="yMd" type="date"/><e-column field="ProductName" headerText="Product" width="170"/><e-column field="Category" headerText="Category" width="140"/><e-column field="Quantity" headerText="Quantity" width="100" textAlign="Right"/><e-column field="TotalAmount" headerText="Total Amount" width="130" format="C2" textAlign="Right"/><e-column field="OrderStatus" headerText="Status" width="120"/></e-columns></ejs-grid></div>
    <div v-show="showPivot"><h3>Pivot Table</h3><ejs-pivotview ref="pivot" :dataSourceSettings="pivotData" :showGroupingBar="true" :showFieldList="true" width="100%" height="500"></ejs-pivotview></div>
  </div>
</template>
<script setup>
import { ref, provide } from 'vue';
import { GridComponent as EjsGrid, ColumnDirective as EColumn, ColumnsDirective as EColumns, Page, Sort, Filter, Group } from '@syncfusion/ej2-vue-grids';
import { PivotViewComponent as EjsPivotview, FieldList, GroupingBar } from '@syncfusion/ej2-vue-pivotview';
import { SwitchComponent as EjsSwitch } from '@syncfusion/ej2-vue-buttons';
const showPivot = ref(false); const grid = ref(null); const pivot = ref(null);
const virtualOrderData = Array.from({ length: 100 }, (_, index) => { const i=index+1; const status=['Ordered','Processing','Packed','Shipped','Delivered','Canceled','Returned'][(i*3)%7]; return {OrderID:`ORD-${1000+i}`,CustomerName:['Maria','Ana Trujillo','Antonio Moreno','Thomas Hardy','Christina Berglund'][i%5],OrderDate:new Date(2025,0,i%90+1),ProductName:['Chai','Chang','Aniseed Syrup',"Chef Anton's Cajun Seasoning","Grandma's Boysenberry Spread"][i%5],Category:['Beverages','Condiments','Confections','Dairy Products','Grains/Cereals'][i%5],Quantity:i%10+1,TotalAmount:(i%10+1)*(25+i%500),OrderStatus:status,PaymentStatus:status==='Delivered'||status==='Shipped'?'Paid':'Pending',Priority:['Low','Medium','High','Critical'][i%4],ShipCountry:['USA','Canada','Mexico','UK','Germany','France'][i%6],PaymentMethod:['Card','Digital','Cash'][i%3]}; });
const pivotData={dataSource:virtualOrderData,expandAll:false,rows:[{name:'Category'},{name:'ShipCountry'}],columns:[{name:'OrderStatus'},{name:'PaymentStatus'},{name:'Priority'}],values:[{name:'Quantity',caption:'Units Sold'},{name:'TotalAmount',caption:'Sales Amount'}],filters:[{name:'PaymentMethod'}],formatSettings:[{name:'TotalAmount',format:'C2'}]};
const pageSettings={pageSize:10}, filterSettings={type:'Menu'}, groupSettings={columns:['Category']};
provide('grid',[Page,Sort,Filter,Group]); provide('pivotview',[GroupingBar,FieldList]);
const changeView=(args)=>{showPivot.value=args.checked; if(args.checked) pivot.value?.ej2Instances.refresh(); else grid.value?.ej2Instances.refresh();};
</script>
