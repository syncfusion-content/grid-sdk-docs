---
layout: post
title: React Grid DuckDB Integration | Syncfusion
description: Learn how to bind React Data Grid to DuckDB-Wasm in the browser, query Parquet data with SQL, and perform paging, sorting, filtering, searching, and CRUD operations.
control: grid
keywords: customdatabinding, datastatechange, duckdb, duckdb-wasm, parquet, remotedata
platform: grid-sdk
documentation: ug
domainurl: https://help.syncfusion.com/grid-sdk
---

<!-- DRAFT: not for publication. Do not add to grid-toc.html yet. Replace every INSERT placeholder with verified code before review sign-off. -->

# DuckDB Integration in React Data Grid

The React Data Grid can display data that DuckDB-Wasm queries inside the browser. The application loads a Parquet file into DuckDB, runs SQL for each Grid request, and returns only the requested records to the Grid. No separate database server or Web API is required. The Grid uses custom data binding: it raises the `dataStateChange` event for paging, sorting, filtering, and searching, and the application answers with a `result` and a `count`.

**What is DuckDB?**

[DuckDB](https://duckdb.org/) is an in-process analytical SQL database. It runs inside the host application instead of as a separate server, and it is designed for analytical queries such as filtering, sorting, grouping, and aggregating large tables. DuckDB can query files such as CSV and Parquet directly.

**What is DuckDB-Wasm?**

[DuckDB-Wasm](https://duckdb.org/docs/api/wasm/overview) is DuckDB compiled to WebAssembly so that it runs in the browser. The following points describe how it works:

- **WebAssembly execution**: The DuckDB engine is delivered as a WebAssembly module that the browser runs.
- **Web Worker initialization**: The engine runs in a Web Worker, so SQL execution does not block the user interface thread. The application sends queries to the worker through the `AsyncDuckDB` class and receives the results.
- **SQL query processing**: The application sends SQL text, and DuckDB parses, plans, and runs it against the registered data.
- **CSV and Parquet support**: DuckDB-Wasm reads CSV and Parquet files. Parquet is a columnar format, so a query reads only the columns it needs.
- **Browser-based analytical processing**: Queries run on the user's device, and the data stays in the browser.

**How the Grid and DuckDB work together**

1. The application starts DuckDB-Wasm in a Web Worker and registers `retail_sales.parquet`.
2. The application creates an editable DuckDB table from the Parquet file.
3. The React Grid raises `dataStateChange` with the current page, sort, filter, and search state.
4. The application converts that state into a SQL query and runs it in DuckDB.
5. The application passes the rows and the total record count back to the Grid as `{ result, count }`.
6. The Grid renders the rows and the pager.

**Key benefits of DuckDB-Wasm:**

- **Efficient analytical queries**: DuckDB is built for analytical SQL such as filtering, sorting, and aggregation.
- **Direct Parquet querying**: Queries read the Parquet file without a conversion step.
- **SQL-based data operations**: Paging, sorting, filtering, searching, and editing are expressed as SQL.
- **On-demand record retrieval**: The Grid requests one page at a time, and only that page is returned to it.
- **No separate database server required**: The database runs in the browser, so there is nothing to install or host.

## Prerequisites

Ensure the following software and packages are installed before proceeding:

<!-- VERIFY: confirm every version below against the working sample's package.json before review. -->

| Software/Package | Version | Purpose |
| ------------------ | -------- | --------- |
| Node.js | 18.x or later | JavaScript runtime for development |
| npm | 9.x or later | Package manager |
| React | 18.x or later | Create and run React apps |
| TypeScript | 5.x or later | Typed development |
| Vite | 5.x or later | Development server and build tool |
| @syncfusion/ej2-react-grids | 33.1.45 or later | React Grid component |
| @syncfusion/ej2-material3-theme | 33.1.45 or later | Material 3 theme for the Grid |
| @duckdb/duckdb-wasm | VERIFIED_VERSION or later | DuckDB engine for the browser |

## Key topics

| # | Topics | Link |
|---|---------|-------|
| 1 | Setting up DuckDB-Wasm, the retail sales dataset, and the editable table | [View](#setting-up-the-duckdb-environment) |
| 2 | Configuring the React Data Grid with custom data binding | [View](#integrating-syncfusion-react-grid) |
| 3 | Implementing paging, sorting, filtering, and searching with SQL | [View](#step-3-implement-paging) |
| 4 | Performing Add, Edit, and Delete operations against the DuckDB table | [View](#step-7-perform-crud-operations) |
| 5 | Running and testing the application | [View](#running-the-application) |
| 6 | Explore a complete working sample available on GitHub | [View](#complete-sample-repository) |

## Setting up the DuckDB environment

First, create the React application, initialize DuckDB-Wasm, and load the retail sales data into an editable table.

### Step 1: Create a React TypeScript project

Create a React application with the TypeScript template by using Vite:

```bash
npm create vite@latest duckdb-react-grid -- --template react-ts
cd duckdb-react-grid
```

### Step 2: Install the required packages

Install the Syncfusion React Grid, the Material 3 theme, and DuckDB-Wasm:

```bash
npm install @syncfusion/ej2-react-grids @syncfusion/ej2-material3-theme @duckdb/duckdb-wasm
```

### Step 3: Initialize DuckDB-Wasm

DuckDB-Wasm ships several bundles, each built for different browser features. Initialize it as follows:

1. **Select a compatible bundle**: Pick the bundle that matches the features of the current browser. This sample loads the bundles from a CDN.
2. **Create a Blob-based Web Worker**: Browsers block creating a worker directly from a cross-origin script URL. Wrap the worker script in a `Blob`, and create the worker from the Blob URL.
3. **Initialize `AsyncDuckDB`**: Create the `AsyncDuckDB` instance with the worker, and instantiate it with the selected bundle's WebAssembly module.
4. **Reuse the database instance**: Create the instance once and share it. Starting a new worker for every request is slow and discards the loaded data.
5. **Release the temporary Blob URL**: Call `URL.revokeObjectURL` after the worker has started to free the URL.

<!-- INSERT VERIFIED DUCKDB INITIALIZATION CODE HERE -->

### Step 4: Prepare the retail sales dataset

The sample uses a **Retail Sales Analytics** scenario. The dataset `retail_sales.parquet` holds order lines from retail stores. The records are synthetic business data created for this guide and do not describe real customers or sales.

The dataset has the following fields:

| Field | Description |
|-------|-------------|
| TransactionID | Unique identifier of the transaction. It is the primary key. |
| OrderDate | Date of the order. |
| StoreID | Identifier of the store. |
| StoreLocation | City or location of the store. |
| Region | Sales region of the store. |
| ProductID | Identifier of the product. |
| ProductName | Name of the product. |
| Category | Product category. |
| Quantity | Number of units sold. |
| UnitPrice | Price of one unit. |
| TotalAmount | Total value of the order line. |
| PaymentMethod | Method used to pay. |
| OrderStatus | Current status of the order. |

<!-- INSERT VERIFIED DATASET PREPARATION CODE HERE -->

### Step 5: Register the Parquet file

DuckDB-Wasm runs in a virtual file system and cannot read files from the device directly. To query the Parquet file, the application fetches it and registers it with the database under a name. SQL statements then read it by that name, for example with `read_parquet`.

<!-- INSERT VERIFIED PARQUET REGISTRATION CODE HERE -->

### Step 6: Initialize the editable DuckDB table

Create a DuckDB table from the registered Parquet file with a `CREATE TABLE ... AS SELECT` statement. The Grid then queries and edits this table instead of the file.

The original Parquet file remains unchanged. Add, edit, and delete operations change only the DuckDB table in the browser's memory. The table returns to the file's contents when the page reloads.

<!-- INSERT VERIFIED TABLE INITIALIZATION CODE HERE -->

## Integrating Syncfusion React Grid

Next, configure the Grid and connect it to DuckDB through custom data binding.

### Step 1: Configure the React Grid

Build the Grid from these parts:

- **`GridComponent`**: The Grid itself.
- **`ColumnsDirective` and `ColumnDirective`**: Define the columns. Add one `ColumnDirective` for each field in the dataset, and set `TransactionID` as the primary key column.
- **`Inject`**: Registers the Grid features. Inject the services for the features in use: `Page`, `Sort`, `Filter`, `Toolbar`, and `Edit`.

Import a Syncfusion theme, such as the Material 3 theme from `@syncfusion/ej2-material3-theme`, so the Grid is styled.

<!-- INSERT VERIFIED EJ2 GRID CONFIGURATION CODE HERE -->

### Step 2: Configure custom data binding

With custom data binding, the Grid does not process data itself. It reports what the user asked for, and the application supplies the matching records.

- **`dataSource`**: Holds the object `{ result, count }`. It starts empty and is updated after each query.
- **`dataStateChange`**: Raised when the user pages, sorts, filters, or searches. Its argument describes the requested state: `skip`, `take`, `sorted`, `where`, and `search`.
- **`result`**: The array of rows for the current page.
- **`count`**: The total number of records that match the current filter and search. The pager uses it to compute the page count.

The request-response workflow is:

1. The user interacts with the Grid.
2. The Grid raises `dataStateChange` with the new state.
3. The application builds a SQL query from the state and runs it in DuckDB.
4. The application runs a second query that counts the matching records.
5. The application assigns `{ result, count }` to the Grid's `dataSource`.

The application also runs the same query once when the component loads, so the first page appears without a user action.

<!-- INSERT VERIFIED CUSTOM DATA BINDING CODE HERE -->

### Step 3: Implement paging

Paging uses the `skip` and `take` values from the `dataStateChange` argument:

- `take` is the page size, and it maps to the SQL `LIMIT` clause.
- `skip` is the number of records before the current page, and it maps to the SQL `OFFSET` clause.

The query returns only the requested page. A separate `COUNT(*)` query, with the same filter and search conditions, returns the total record count. Pass both values to the Grid.

Enable paging with `allowPaging` and set the page size in `pageSettings`.

<!-- INSERT VERIFIED DUCKDB PAGING CODE HERE -->

### Step 4: Implement sorting

Sorting uses `state.sorted`, an array of sort descriptors. Each descriptor has a column `name` and a `direction` of `ascending` or `descending`.

- Convert each descriptor to an `ORDER BY` item with `ASC` or `DESC`.
- For multi-column sorting, add the items in the order of the array. Hold the Ctrl key and click additional column headers to add sort columns.
- Add `TransactionID` as the last `ORDER BY` item. Rows with equal values then keep a stable order, so a record does not appear on two pages or on none while the user pages.
- Map column names to a fixed list of known columns before placing them in SQL. Never insert request text directly into a query.

Enable sorting with `allowSorting`. Enable `allowMultiSorting` for multi-column sorting.

<!-- INSERT VERIFIED DUCKDB SORTING CODE HERE -->

### Step 5: Implement filtering

Filtering uses the Filter Bar. The Grid sends the conditions in `state.where`.

- `state.where` contains predicates. A predicate can hold nested predicates that are joined by `and` or `or`.
- Walk the predicate tree and build one SQL `WHERE` expression. Wrap nested groups in parentheses to keep the logic correct.
- Map each operator to its SQL form, such as `equal` to `=`, and `contains` to `LIKE`.
- Pass values as query parameters or escape them. Do not concatenate them into the SQL text.
- Use the same `WHERE` expression in the data query and in the `COUNT(*)` query, so the pager shows the filtered record count.
- Filtering works together with paging and sorting. The final query applies `WHERE`, then `ORDER BY`, then `LIMIT` and `OFFSET`.

Enable filtering with `allowFiltering` and set `filterSettings` to show the Filter Bar.

<!-- INSERT VERIFIED DUCKDB FILTERING CODE HERE -->

### Step 6: Implement searching

Searching uses the Grid toolbar's search box. The Grid sends the entered text in `state.search`.

- Build a SQL condition that matches the search text against the searchable text columns.
- Use the same condition in the data query and the `COUNT(*)` query, so the pager shows the number of matches.
- Combine the search condition with the filter condition, sorting, and paging.

<!-- VERIFY: list the confirmed searchable columns. Numeric and date column searching is not confirmed, so this guide does not claim it. -->

Add the `Search` item to the `toolbar` property.

<!-- INSERT VERIFIED DUCKDB SEARCHING CODE HERE -->

### Step 7: Perform CRUD operations

This step covers the **Normal** editing mode, where one row is edited at a time.

- **`editSettings`**: Set `allowAdding`, `allowEditing`, and `allowDeleting` to `true`, and set `mode` to `Normal`.
- **Toolbar**: Add the `Add`, `Edit`, `Delete`, `Update`, and `Cancel` items to the `toolbar` property.
- **Primary key**: Set `isPrimaryKey` on the `TransactionID` column. The Grid and the SQL statements use it to identify the record.
- **`dataSourceChanged`**: The Grid raises this event when the user saves an add, edit, or delete. The `action` property of the argument tells which operation to run.

Each action maps to a SQL statement on the DuckDB table:

| Grid action | SQL statement |
|-------------|---------------|
| Add | `INSERT` |
| Edit | `UPDATE ... WHERE TransactionID = ?` |
| Delete | `DELETE ... WHERE TransactionID = ?` |

After the statement finishes, run the current query again and update the Grid's `dataSource`. The Grid then shows the new data, the correct count, and the current page, sort, filter, and search. Call `args.endEdit()` to close the edit form.

<!-- INSERT VERIFIED DUCKDB CRUD CODE HERE -->

### Step 8: Complete Grid implementation

The complete `App.tsx` combines the following parts:

- The shared DuckDB instance and the editable table.
- The Grid configuration with the paging, sorting, filtering, searching, and editing options.
- One function that builds the SQL from the Grid state, used for the initial load, for `dataStateChange`, and for refreshing after CRUD.
- The `dataSourceChanged` handler for Add, Edit, and Delete.

<!-- INSERT COMPLETE VERIFIED APP.TSX CODE HERE -->

## Running the application

Follow these steps to run and test the application:

1. **Install dependencies**: Run `npm install` in the project folder.
2. **Start the application**: Run the following command to start the Vite development server.

    ```bash
    npm run dev
    ```

3. **Open the Grid**: Open the local address that Vite prints in the terminal.
4. **Verify the Parquet data**: Confirm that the Grid shows retail sales records and that the pager shows the total record count.
5. **Test paging**: Go to another page and confirm that different records appear.
6. **Test sorting**: Click a column header to sort ascending, and click it again to sort descending. Hold Ctrl and click a second header to sort by two columns.
7. **Test filtering**: Enter a value in a Filter Bar cell and confirm that the rows and the record count change.
8. **Test searching**: Enter text in the toolbar search box and confirm that matching rows appear.
9. **Test Add, Edit, and Delete**: Add a record, edit it, and delete it. Confirm that the Grid refreshes after each action.

## Complete sample repository

<!-- INSERT VERIFIED SAMPLE REPOSITORY LINK HERE -->

## See also

- [Data binding in React Grid](https://ej2.syncfusion.com/react/documentation/grid/data-binding/data-binding)
- [Editing in React Grid](https://ej2.syncfusion.com/react/documentation/grid/editing/edit)
- [Filtering in React Grid](https://ej2.syncfusion.com/react/documentation/grid/filtering/filtering)
- [Searching in React Grid](https://ej2.syncfusion.com/react/documentation/grid/searching/search-records)
- [DuckDB-Wasm](https://duckdb.org/docs/api/wasm/overview)
