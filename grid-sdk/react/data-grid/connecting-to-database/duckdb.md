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

# DuckDB Integration in React Data Grid

The React Data Grid supports binding data from DuckDB running directly in the browser. DuckDB-Wasm loads a Parquet dataset, runs SQL queries for paging, sorting, filtering, searching, and editing, and returns only the requested records to the Grid. No backend API or database server is required. The Grid uses custom data binding: it raises the `dataStateChange` event for data operations and the `dataSourceChanged` event for edit operations, and the application answers each request with SQL executed in DuckDB.

**What is DuckDB?**

[DuckDB](https://duckdb.org/) is an in-process analytical SQL database. It runs inside the host application instead of as a separate server and is designed for analytical queries such as filtering, sorting, and aggregating large tables. DuckDB can read file formats such as CSV and Parquet directly from SQL.

**What is DuckDB-Wasm?**

[DuckDB-Wasm](https://duckdb.org/docs/api/wasm/overview) is DuckDB compiled to WebAssembly so that it runs in the browser. The engine runs in a Web Worker, which keeps SQL execution off the user interface thread. The application sends SQL text to the worker through the `AsyncDuckDB` class and receives the query results. DuckDB-Wasm reads CSV and Parquet files, and because Parquet is a columnar format, a query reads only the columns it needs. All processing happens on the user's device.

In this guide, the application registers a Parquet file with DuckDB-Wasm, creates an editable table from it, and converts every Grid request into a SQL query on that table. The Grid displays the rows and the total record count that the query returns.

**Key benefits of DuckDB-Wasm:**

- **Efficient analytical queries**: DuckDB is built for analytical SQL such as filtering, sorting, and aggregation.
- **Direct Parquet querying**: Parquet files can be queried without a separate conversion step.
- **SQL-based data operations**: Paging, sorting, filtering, searching, and editing are expressed as SQL.
- **On-demand record retrieval**: Each Grid request returns only the records for the current page.
- **No separate database server required**: The database runs in the browser, so nothing needs to be installed or hosted.

## Prerequisites

Ensure the following software and packages are installed before proceeding:

<!-- VERIFY: confirm all versions against the working sample's package.json. @duckdb/duckdb-wasm and the Node.js/Vite versions are not yet confirmed. -->

| Software/Package | Version | Purpose |
| ------------------ | -------- | --------- |
| Node.js | 18.x or later | React development runtime |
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
| 1 | Setting up DuckDB-Wasm, the retail sales Parquet file, and the editable table | [View](#setting-up-the-duckdb-environment) |
| 2 | Integrating the React Data Grid with DuckDB using custom data binding | [View](#integrating-syncfusion-react-grid) |
| 3 | Implementing data operations including paging, sorting, filtering, and searching | [View](#step-3-implement-paging) |
| 4 | Performing Add, Edit, and Delete operations on the DuckDB table | [View](#step-7-perform-crud-operations) |
| 5 | Running and testing the application | [View](#running-the-application) |
| 6 | Explore a complete working sample available on GitHub | [View](#complete-sample-repository) |

## Setting up the DuckDB environment

First, create the React application, start DuckDB-Wasm, and load the retail sales data into an editable table.

### Step 1: Create the React TypeScript project

Open a Visual Studio Code terminal or Command Prompt and run the following commands to create a React TypeScript application with Vite:

```bash
npm create vite@latest grid_duckdb -- --template react-ts
cd grid_duckdb
```

### Step 2: Install the required packages

Install the Syncfusion<sup style="font-size:70%">&reg;</sup> React Grid, the Material 3 theme, and DuckDB-Wasm:

```bash
npm install @syncfusion/ej2-react-grids --save
npm install @syncfusion/ej2-material3-theme --save
npm install @duckdb/duckdb-wasm --save
```

After installation, the necessary CSS files are available in the (**../node_modules/@syncfusion**) directory. Add the required CSS reference to the (**src/index.css**) file to ensure proper styling of the Grid component.

<!-- VERIFY: confirm the Material 3 CSS path against the sample's src/index.css. -->

```css
@import '../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css';
```

For this project, the "Material 3" theme is applied. Other themes can be selected, or the existing theme can be customized to meet specific project requirements. For detailed guidance on theming and customization, refer to the [Syncfusion<sup style="font-size:70%">&reg;</sup> React Components Appearance](https://ej2.syncfusion.com/react/documentation/appearance/theme-studio) documentation.

### Step 3: Initialize DuckDB-Wasm

DuckDB-Wasm must be started once and then shared by every query. The initialization selects a compatible bundle from the jsDelivr CDN, wraps the bundle's worker script in a `Blob` so the browser can start it as a Web Worker, and creates an `AsyncDuckDB` instance on that worker. The temporary Blob URL is released after initialization finishes, and the worker is stopped if initialization fails. The instance is stored as a promise, so later calls reuse the same database instead of starting a new worker.

**Instructions:**

1. Create a new **duckdb.ts** file in the **src** folder.
2. Add the following code inside this file:

```ts
import * as duckdb from '@duckdb/duckdb-wasm';

let databasePromise: Promise<duckdb.AsyncDuckDB> | undefined;

async function createDatabase(): Promise<duckdb.AsyncDuckDB> {

    // Step 1: Select a compatible DuckDB-Wasm CDN bundle.
    const bundle = await duckdb.selectBundle(
        duckdb.getJsDelivrBundles()
    );

    if (!bundle.mainWorker || !bundle.mainModule) {
        throw new Error(
            'DuckDB-Wasm did not provide a compatible worker bundle.'
        );
    }

    // Step 2: Create a temporary Blob URL for the worker.
    const workerUrl = URL.createObjectURL(
        new Blob(
            [`importScripts("${bundle.mainWorker}");`],
            { type: 'text/javascript' }
        )
    );

    // Step 3: Start the Web Worker.
    let worker: Worker;

    try {
        worker = new Worker(workerUrl);
    } catch (error) {
        URL.revokeObjectURL(workerUrl);
        throw error;
    }

    // Step 4: Create the DuckDB database instance.
    const database = new duckdb.AsyncDuckDB(
        new duckdb.VoidLogger(),
        worker
    );

    try {
        // Step 5: Initialize DuckDB-Wasm.
        await database.instantiate(
            bundle.mainModule,
            bundle.pthreadWorker
        );

        return database;

    } catch (error) {
        // Stop the worker if initialization fails.
        worker.terminate();
        throw error;

    } finally {
        // Release the temporary Blob URL.
        URL.revokeObjectURL(workerUrl);
    }
}

// Step 6: Reuse the initialized database.
export function getDatabase(): Promise<duckdb.AsyncDuckDB> {

    if (!databasePromise) {
        databasePromise = createDatabase().catch((error) => {
            databasePromise = undefined;
            throw error;
        });
    }

    return databasePromise;
}

// Step 7: Execute SQL queries.
export async function executeQuery(sql: string) {

    const database = await getDatabase();

    const connection = await database.connect();

    try {
        const result = await connection.query(sql);

        return result.toArray().map((row) => row.toJSON());

    } finally {
        await connection.close();
    }
}
```

The `executeQuery` function opens a connection, runs the SQL, converts the Arrow result into plain JavaScript objects, and closes the connection. The remaining steps use it to read data for the Grid.

### Step 4: Prepare the retail sales dataset

The sample uses a Retail Sales Analytics scenario. The dataset contains order lines from retail stores in several countries. All records are synthetic business data generated for this guide. They do not describe real customers or sales.

The dataset has the following fields:

| Field | Description |
|-------|-------------|
| TransactionID | Unique identifier of the transaction. It is the primary key. |
| OrderDate | Date of the order. |
| CustomerID | Identifier of the customer. |
| CustomerName | Name of the customer. |
| StoreID | Identifier of the store. |
| Country | Country of the store. |
| State | State or province of the store. |
| StoreLocation | City of the store. |
| ProductID | Identifier of the product. |
| ProductName | Name of the product. |
| Category | Product category. |
| Quantity | Number of units sold. |
| UnitPrice | Price of one unit. |
| TotalAmount | Quantity multiplied by unit price. |
| PaymentMethod | Method used to pay. |
| OrderStatus | Current status of the order. |

The following code generates 10,000 synthetic records in a DuckDB table named `retail_sales` and exports the table as **retail_sales.parquet**. It is a one-time preparation step: run it once, for example from a temporary script or a temporary button, and keep the downloaded file.

**Instructions:**

1. Create a new **retailData.ts** file in the **src** folder.
2. Add the following code inside this file:

```ts
import { getDatabase } from './duckdb';

export async function createRetailSalesDatabase() {
    const database = await getDatabase();
    const connection = await database.connect();

    try {
        await connection.query(`
            CREATE OR REPLACE TABLE retail_sales AS

            WITH products AS (
                SELECT *
                FROM (
                    VALUES
                        (501, 'Laptop', 'Electronics', 1200.00),
                        (502, 'Smartphone', 'Electronics', 850.00),
                        (503, 'Tablet', 'Electronics', 600.00),
                        (504, 'Monitor', 'Electronics', 350.00),
                        (505, 'Keyboard', 'Accessories', 75.00),
                        (506, 'Mouse', 'Accessories', 45.00),
                        (507, 'Headphones', 'Accessories', 150.00),
                        (508, 'Webcam', 'Accessories', 95.00),
                        (509, 'Printer', 'Electronics', 280.00),
                        (510, 'Smartwatch', 'Electronics', 320.00),
                        (511, 'Office Chair', 'Furniture', 450.00),
                        (512, 'Office Desk', 'Furniture', 650.00),
                        (513, 'Bookshelf', 'Furniture', 300.00),
                        (514, 'Desk Lamp', 'Furniture', 85.00),
                        (515, 'External SSD', 'Storage', 180.00),
                        (516, 'USB Drive', 'Storage', 35.00),
                        (517, 'Hard Drive', 'Storage', 140.00),
                        (518, 'Router', 'Networking', 220.00),
                        (519, 'WiFi Extender', 'Networking', 90.00),
                        (520, 'Network Switch', 'Networking', 260.00)
                ) AS p(
                    ProductID,
                    ProductName,
                    Category,
                    UnitPrice
                )
            ),

            stores AS (
                SELECT *
                FROM (
                    VALUES
                        (201, 'USA', 'California', 'Los Angeles'),
                        (202, 'USA', 'Texas', 'Houston'),
                        (203, 'USA', 'New York', 'New York City'),
                        (204, 'Canada', 'Ontario', 'Toronto'),
                        (205, 'Canada', 'Quebec', 'Montreal'),
                        (206, 'Canada', 'British Columbia', 'Vancouver'),
                        (207, 'UK', 'England', 'London'),
                        (208, 'UK', 'Scotland', 'Edinburgh'),
                        (209, 'UK', 'England', 'Manchester'),
                        (210, 'Australia', 'New South Wales', 'Sydney'),
                        (211, 'Australia', 'Victoria', 'Melbourne'),
                        (212, 'Australia', 'Queensland', 'Brisbane'),
                        (213, 'Germany', 'Bavaria', 'Munich'),
                        (214, 'Germany', 'Berlin', 'Berlin'),
                        (215, 'Germany', 'Hesse', 'Frankfurt'),
                        (216, 'France', 'Ile-de-France', 'Paris'),
                        (217, 'France', 'Auvergne-Rhone-Alpes', 'Lyon'),
                        (218, 'France', 'Provence-Alpes-Cote d Azur', 'Marseille')
                ) AS s(
                    StoreID,
                    Country,
                    State,
                    StoreLocation
                )
            ),

            customers AS (
                SELECT *
                FROM (
                    VALUES
                        (1, 'James Wilson'),
                        (2, 'Emma Thompson'),
                        (3, 'Oliver Brown'),
                        (4, 'Sophia Martinez'),
                        (5, 'Noah Johnson'),
                        (6, 'Isabella Garcia'),
                        (7, 'Liam Anderson'),
                        (8, 'Mia Robinson'),
                        (9, 'Ethan Clark'),
                        (10, 'Charlotte Lewis'),
                        (11, 'Lucas Walker'),
                        (12, 'Amelia Hall'),
                        (13, 'Benjamin Young'),
                        (14, 'Harper Allen'),
                        (15, 'Henry King'),
                        (16, 'Evelyn Wright'),
                        (17, 'Alexander Scott'),
                        (18, 'Abigail Green'),
                        (19, 'Daniel Adams'),
                        (20, 'Ella Baker'),
                        (21, 'Matthew Nelson'),
                        (22, 'Grace Carter'),
                        (23, 'Samuel Mitchell'),
                        (24, 'Chloe Perez'),
                        (25, 'David Roberts'),
                        (26, 'Lily Turner'),
                        (27, 'Joseph Phillips'),
                        (28, 'Zoe Campbell'),
                        (29, 'Andrew Parker'),
                        (30, 'Victoria Evans')
                ) AS c(
                    CustomerID,
                    CustomerName
                )
            ),

            orders AS (
                SELECT
                    i,

                    (1 + (i % 20)) AS ProductIndex,

                    (1 + ((i * 7) % 18)) AS StoreIndex,

                    (1 + ((i * 11) % 30)) AS CustomerIndex,

                    (1 + ((i * 13) % 10))::INTEGER AS Quantity,

                    (
                        DATE '2024-01-01' +
                        ((i * 17) % 1096)::INTEGER
                    ) AS OrderDate

                FROM generate_series(1, 10000) AS t(i)
            ),

            sales AS (
                SELECT
                    (10000 + o.i)::INTEGER AS TransactionID,

                    o.OrderDate,

                    c.CustomerID,
                    c.CustomerName,

                    s.StoreID,
                    s.Country,
                    s.State,
                    s.StoreLocation,

                    p.ProductID,
                    p.ProductName,
                    p.Category,

                    o.Quantity,

                    p.UnitPrice,

                    ROUND(
                        o.Quantity * p.UnitPrice,
                        2
                    ) AS TotalAmount,

                    CASE (o.i % 6)
                        WHEN 0 THEN 'Credit Card'
                        WHEN 1 THEN 'Debit Card'
                        WHEN 2 THEN 'PayPal'
                        WHEN 3 THEN 'Bank Transfer'
                        WHEN 4 THEN 'Cash'
                        ELSE 'Apple Pay'
                    END AS PaymentMethod,

                    CASE (o.i % 6)
                        WHEN 0 THEN 'Pending'
                        WHEN 1 THEN 'Processing'
                        WHEN 2 THEN 'Shipped'
                        WHEN 3 THEN 'Delivered'
                        WHEN 4 THEN 'Cancelled'
                        ELSE 'Returned'
                    END AS OrderStatus

                FROM orders o

                JOIN products p
                    ON p.ProductID = 500 + o.ProductIndex

                JOIN stores s
                    ON s.StoreID = 200 + o.StoreIndex

                JOIN customers c
                    ON c.CustomerID = o.CustomerIndex
            )

            SELECT *
            FROM sales
            ORDER BY TransactionID;
        `);

        console.log(
            'Retail sales table created successfully'
        );

    } finally {
        await connection.close();
    }
}

export async function exportRetailSalesParquet() {
    const database = await getDatabase();
    const connection = await database.connect();

    try {
        await connection.query(`
            COPY retail_sales
            TO 'retail_sales.parquet'
            (FORMAT PARQUET);
        `);

        const buffer = await database.copyFileToBuffer(
            'retail_sales.parquet'
        );

        const blob = new Blob(
            [new Uint8Array(buffer)],
            { type: 'application/octet-stream' }
        );

        const url = URL.createObjectURL(blob);

        try {
            const link = document.createElement('a');

            link.href = url;
            link.download = 'retail_sales.parquet';

            document.body.appendChild(link);
            link.click();
            link.remove();

        } finally {
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        console.log('Retail sales Parquet file downloaded');

    } finally {
        await connection.close();
    }
}
```

After the file is downloaded, copy **retail_sales.parquet** to the **public** folder of the project so that Vite serves it from the application root.

### Step 5: Register the Parquet file

DuckDB-Wasm runs in its own virtual file system and cannot read files from the device directly. To query the Parquet file, register its URL with the database under a file name. DuckDB then reads the file on demand over HTTP when a SQL statement refers to that name.

The following call registers the file served from the **public** folder:

```ts
await database.registerFileURL(
    'retail_sales.parquet',
    new URL('/retail_sales.parquet', document.baseURI).href,
    duckdb.DuckDBDataProtocol.HTTP,
    false
);
```

This call is part of the `initializeRetailSalesTable` function that is added in the next step.

### Step 6: Initialize the editable DuckDB table

A Parquet file is read-only, so the application copies its contents into a DuckDB table named `retail_sales` with a `CREATE TABLE ... AS SELECT` statement that reads the file with `read_parquet`. The Grid queries and edits this table. The table is created once, and the stored promise lets every later call wait for the same initialization.

Add the following code to the **src/duckdb.ts** file:

```ts
let retailTablePromise: Promise<void> | undefined;

export async function initializeRetailSalesTable(): Promise<void> {
    if (retailTablePromise) {
        return retailTablePromise;
    }

    retailTablePromise = (async () => {
        const database = await getDatabase();

        await database.registerFileURL(
            'retail_sales.parquet',
            new URL('/retail_sales.parquet', document.baseURI).href,
            duckdb.DuckDBDataProtocol.HTTP,
            false
        );

        const connection = await database.connect();

        try {
            await connection.query(`
                CREATE TABLE IF NOT EXISTS retail_sales AS
                SELECT *
                FROM read_parquet('retail_sales.parquet')
            `);

            console.log('Retail sales table initialized successfully');

        } finally {
            await connection.close();
        }
    })().catch((error) => {
        retailTablePromise = undefined;
        throw error;
    });

    return retailTablePromise;
}
```

The original Parquet file is never modified. Add, edit, and delete operations change only the `retail_sales` table, which DuckDB-Wasm holds in browser memory. The changes are lost when the page is reloaded, and the table is created again from the Parquet file.

## Integrating Syncfusion React Grid

The React Data Grid displays the records and raises events when the user pages, sorts, filters, searches, or edits. Follow these steps to render the Grid and connect it to DuckDB.

### Step 1: Configure the React Grid

The Grid is built with the `GridComponent`, and its columns are declared with `ColumnsDirective` and `ColumnDirective`. Each `ColumnDirective` sets the `field` name from the dataset, the header text, the display format, and the editor used while editing. The `TransactionID` column sets `isPrimaryKey` to `true`, because the edit operations use it to identify a record.

The `Inject` component registers the Grid services for the features in use: `Page` for paging, `Sort` for sorting, `Filter` for the filter bar, `Toolbar` for the toolbar, `Edit` for editing, and `Search` for searching.

Open the (**src/App.tsx**) file and add the Grid with the following code. The data and the event handlers are added in the next steps.

```ts
import {
    GridComponent,
    ColumnsDirective,
    ColumnDirective,
    Inject,
    Page,
    Sort,
    Filter,
    Toolbar,
    Edit,
    Search
} from '@syncfusion/ej2-react-grids';

function App() {
    return (
        <div style={{ padding: '20px' }}>
            <GridComponent
                allowPaging={true}
                allowSorting={true}
                allowFiltering={true}
                editSettings={{
                    allowAdding: true,
                    allowEditing: true,
                    allowDeleting: true,
                }}
                toolbar={[
                    'Add',
                    'Edit',
                    'Delete',
                    'Update',
                    'Cancel',
                    'Search'
                ]}
                pageSettings={{ pageSize: 20 }}
                height={450}
            >
                <ColumnsDirective>
                    <ColumnDirective
                        field="TransactionID"
                        headerText="Transaction ID"
                        width="140"
                        textAlign="Right"
                        isPrimaryKey={true}
                        validationRules={{ required: true, number: true, min: 1 }}
                    />

                    <ColumnDirective
                        field="CustomerName"
                        headerText="Customer Name"
                        width="150"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="OrderDate"
                        headerText="Order Date"
                        format="yyyy-MM-dd"
                        editType="datepickeredit"
                        type="date"
                        width="140"
                    />

                    <ColumnDirective
                        field="Country"
                        headerText="Country"
                        width="120"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="ProductName"
                        headerText="Product"
                        width="150"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="Category"
                        headerText="Category"
                        width="150"
                    />

                    <ColumnDirective
                        field="Quantity"
                        headerText="Quantity"
                        width="120"
                        textAlign="Right"
                        editType='numericedit'
                    />

                    <ColumnDirective
                        field="UnitPrice"
                        headerText="Unit Price"
                        width="130"
                        textAlign="Right"
                        format="C2"
                        editType='numericedit'
                    />

                    <ColumnDirective
                        field="TotalAmount"
                        headerText="Total Amount"
                        width="150"
                        textAlign="Right"
                        format="C2"
                        editType='numericedit'
                        validationRules={{ required: true, number: true, min: 0 }}
                    />

                    <ColumnDirective
                        field="PaymentMethod"
                        headerText="Payment Method"
                        width="150"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="OrderStatus"
                        headerText="Status"
                        width="130"
                    />
                </ColumnsDirective>

                <Inject services={[Page, Sort, Filter, Toolbar, Edit, Search]} />
            </GridComponent>
        </div>
    );
}

export default App;
```

### Step 2: Configure custom data binding

With custom data binding, the Grid does not process the data itself. The `dataSource` property receives an object with two fields: `result`, which holds the records for the current page, and `count`, which holds the total number of matching records. The pager uses `count` to calculate the number of pages.

When the user pages, sorts, filters, or searches, the Grid raises the [dataStateChange](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#datastatechange) event. The event argument describes the request: `skip` and `take` for paging, `sorted` for sorting, `where` for filtering, and `search` for searching. The handler passes these values to a function that runs SQL in DuckDB, and the returned `result` and `count` are stored in React state, which updates the Grid.

The request and response flow is as follows:

1. The user interacts with the Grid.
2. The Grid raises `dataStateChange` with the requested state.
3. The application builds a SQL query from the state and runs it in DuckDB.
4. A second query counts the records that match the filter and search conditions.
5. The application sets `{ result, count }` as the Grid `dataSource`.

The same function also runs once when the component mounts, so the first page is displayed without a user action.

Update the (**src/App.tsx**) file with the following code, and set `dataSource={gridData}` and `dataStateChange={handleDataStateChange}` on the `GridComponent`. The `getRetailSalesData` function and the related types are added to **src/duckdb.ts** in the next steps.

```ts
import { useEffect, useState } from 'react';
import type { DataStateChangeEventArgs } from '@syncfusion/ej2-react-grids';
import {
    getRetailSalesData,
    type GridFilter,
    type GridSearch,
    type GridSort
} from './duckdb';

type RetailGridData = {
    result: Record<string, unknown>[];
    count: number;
};

function App() {
    const [gridData, setGridData] = useState<RetailGridData>({
        result: [],
        count: 0
    });

    const loadData = async (
        skip = 0,
        take = 20,
        sorted: GridSort[] = [],
        filters: GridFilter[] = [],
        searches: GridSearch[] = []
    ) => {
        try {
            const data = await getRetailSalesData({
                skip,
                take,
                sorted,
                filters,
                searches
            });

            setGridData(data);

        } catch (err) {
            console.error('DuckDB query failed:', err);
        }
    };

    useEffect(() => {
        void loadData(0, 20);
    }, []);

    const handleDataStateChange = (
        state: DataStateChangeEventArgs
    ) => {
        const skip = state.skip ?? 0;
        const take = state.take ?? 20;
        const sorted = (state.sorted ?? []) as GridSort[];
        const filters = (state.where ?? []) as GridFilter[];
        const searches = (state.search ?? []) as GridSearch[];

        void loadData(skip, take, sorted, filters, searches);
    };

    // return ( <GridComponent ... /> ); is unchanged from Step 1.
}
```

### Step 3: Implement paging

Paging divides the dataset into pages so that the Grid never receives the full table. The `skip` value is the number of records before the current page, and the `take` value is the page size. They map to the SQL `OFFSET` and `LIMIT` clauses, so DuckDB returns only the requested page. The application normalizes both values and limits `take` to 100 records. A separate `COUNT(*)` query returns the total number of records, which the Grid needs to render the pager.

**Instructions:**

1. Set the [allowPaging](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#allowpaging) property to `true`, set the page size in `pageSettings`, and inject the `Page` service. These settings are already part of the Grid configuration from Step 1.
2. Add the `getRetailSalesData` function to the **src/duckdb.ts** file. It uses the `buildFilterCondition` and `buildSearchCondition` functions and the `orderBy` value that are added in the following steps.

```ts
export type RetailSalesQuery = {
    skip?: number;
    take?: number;
    sorted?: GridSort[];
    filters?: GridFilter[];
    searches?: GridSearch[];
};

export async function getRetailSalesData(
    query: RetailSalesQuery = {}
) {
    await initializeRetailSalesTable();

    const {
        skip = 0,
        take = 20,
        sorted = [],
        filters = [],
        searches = []
    } = query;

    const safeSkip = Number.isFinite(skip)
        ? Math.max(0, Math.floor(skip))
        : 0;

    const safeTake = Number.isFinite(take)
        ? Math.min(100, Math.max(1, Math.floor(take)))
        : 20;

    // Allow only known dataset columns in SQL.
    const allowedColumns = new Set([
        'TransactionID',
        'OrderDate',
        'CustomerID',
        'CustomerName',
        'StoreID',
        'StoreLocation',
        'Region',
        'Country',
        'State',
        'ProductID',
        'ProductName',
        'Category',
        'Quantity',
        'UnitPrice',
        'TotalAmount',
        'PaymentMethod',
        'OrderStatus'
    ]);

    const filterCondition = buildFilterCondition(filters, allowedColumns);
    const searchCondition = buildSearchCondition(searches, allowedColumns);
    const conditions = [filterCondition, searchCondition].filter(Boolean);
    const whereClause = conditions.length
        ? `WHERE ${conditions.map(condition => `(${condition})`).join(' AND ')}`
        : '';

    // The sorting code from Step 4 is added here and defines orderBy.

    const records = await executeQuery(`
    SELECT
        TransactionID,
        OrderDate,
        CustomerID,
        CustomerName,
        StoreID,
        Country,
        State,
        StoreLocation,
        ProductID,
        ProductName,
        Category,
        Quantity,
        CAST(UnitPrice AS DOUBLE) AS UnitPrice,
        CAST(TotalAmount AS DOUBLE) AS TotalAmount,
        PaymentMethod,
        OrderStatus
    FROM retail_sales
    ${whereClause}
    ${orderBy}
    LIMIT ${safeTake}
    OFFSET ${safeSkip}
`);

    const countResult = await executeQuery(`
        SELECT COUNT(*) AS TotalRecords
        FROM retail_sales
        ${whereClause}
    `);

    return {
        result: records,
        count: Number(countResult[0].TotalRecords)
    };
}
```

The `UnitPrice` and `TotalAmount` columns are stored as `DECIMAL` values. The query casts them to `DOUBLE` so that the Grid receives plain JavaScript numbers that it can format as currency.

### Step 4: Implement sorting

Sorting uses the `sorted` array of the `dataStateChange` argument. Each item contains the column `name` and a `direction` of `ascending` or `descending`, which the application converts to an `ORDER BY` item with `ASC` or `DESC`. Multi-column sorting adds one item for each sorted column. The array is reversed before the clause is built so that the column priority of the SQL matches the order in which the Grid lists the sort descriptors.

Column names are validated against the list of known dataset columns before they are written into SQL. The `ORDER BY` clause always ends with `TransactionID` unless the user already sorted by it. This tie-breaker gives rows with equal values a stable order, so records do not move between pages.

**Instructions:**

1. Set the [allowSorting](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#allowsorting) property to `true` and inject the `Sort` service. These settings are already part of the Grid configuration from Step 1.
2. Add the following code to the **src/duckdb.ts** file. It replaces the sorting comment in the `getRetailSalesData` function.

```ts
export type GridSort = {
    name?: string;
    direction?: string;
};
```

```ts
const requestedSorts = sorted
    .filter(
        (sort): sort is GridSort & { name: string } =>
            Boolean(sort.name)
    )
    .reverse();

const orderColumns = requestedSorts
    .map(sort => {
        if (!allowedColumns.has(sort.name)) {
            throw new Error(`Unsupported sort column: ${sort.name}`);
        }

        const direction = sort.direction?.toLowerCase();
        if (
            direction &&
            direction !== 'ascending' &&
            direction !== 'descending'
        ) {
            throw new Error(`Unsupported sort direction: ${sort.direction}`);
        }

        return {
            name: sort.name,
            sql: `"${sort.name}" ${direction === 'descending' ? 'DESC' : 'ASC'}`
        };
    });

if (!orderColumns.some(sort => sort.name === 'TransactionID')) {
    orderColumns.push({
        name: 'TransactionID',
        sql: '"TransactionID" ASC'
    });
}

const orderBy = `ORDER BY ${orderColumns.map(sort => sort.sql).join(', ')}`;
```

The `GridSort` type is declared at module level, and the second block belongs inside the function.

### Step 5: Implement filtering

Filtering uses the Filter Bar. When the user enters a filter value, the Grid sends the conditions in the `where` array of the `dataStateChange` argument. A predicate describes one column condition with a `field`, an `operator`, and a `value`. A complex predicate has `isComplex` set to `true` and a `predicates` array, which can contain further predicates joined by the `condition` value `and` or `or`.

The application walks this tree and builds one SQL `WHERE` expression. Nested groups are wrapped in parentheses, so the logic of the Grid is preserved. The operators `equal`, `notequal`, `greaterthan`, `greaterthanorequal`, `lessthan`, `lessthanorequal`, `contains`, `startswith`, and `endswith` are converted to SQL comparisons, and the text operators use `ILIKE` for case-insensitive matching. Column names are validated against the list of known columns, and string values are escaped by doubling single quotes. The `OrderDate` values are converted to the `yyyy-MM-dd` format by the `formatRetailDateForSql` helper, which the CRUD operations also use.

The same `WHERE` clause is used by the data query and the `COUNT(*)` query, so the pager shows the filtered record count. Because the `WHERE`, `ORDER BY`, `LIMIT`, and `OFFSET` clauses are combined in one statement, filtering works together with sorting and paging.

**Instructions:**

1. Set the [allowFiltering](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#allowfiltering) property to `true` and inject the `Filter` service. These settings are already part of the Grid configuration from Step 1.
2. Add the following code to the **src/duckdb.ts** file:

```ts
export type GridFilter = {
    field?: string;
    operator?: string;
    value?: unknown;
    predicate?: string;
    condition?: string;
    isComplex?: boolean;
    predicates?: GridFilter[];
};

function formatRetailDateForSql(value: RetailRecord['OrderDate']): string {
    if (typeof value === 'string') {
        const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

        if (dateOnlyMatch) {
            const [, year, month, day] = dateOnlyMatch;
            const date = new Date(
                Date.UTC(Number(year), Number(month) - 1, Number(day))
            );

            if (
                date.getUTCFullYear() !== Number(year) ||
                date.getUTCMonth() !== Number(month) - 1 ||
                date.getUTCDate() !== Number(day)
            ) {
                throw new Error(`Invalid OrderDate: ${value}`);
            }

            return value;
        }
    }

    const date = value instanceof Date
        ? value
        : typeof value === 'string' || typeof value === 'number'
            ? new Date(value)
            : null;

    if (!date || Number.isNaN(date.getTime())) {
        throw new Error(`Invalid OrderDate: ${String(value)}`);
    }

    const year = String(date.getFullYear()).padStart(4, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function toSqlValue(value: unknown, field?: string): string {
    if (value === null || value === undefined) {
        return 'NULL';
    }

    if (
        field === 'OrderDate' &&
        (value instanceof Date || typeof value === 'string' || typeof value === 'number')
    ) {
        return `'${formatRetailDateForSql(value)}'`;
    }

    if (typeof value === 'number') {
        if (!Number.isFinite(value)) {
            throw new Error('Invalid numeric filter value.');
        }

        return String(value);
    }

    if (typeof value === 'boolean') {
        return value ? 'TRUE' : 'FALSE';
    }

    if (value instanceof Date) {
        if (Number.isNaN(value.getTime())) {
            throw new Error('Invalid date filter value.');
        }

        return `'${value.toISOString().slice(0, 10)}'`;
    }

    return `'${String(value).replaceAll("'", "''")}'`;
}

function buildFilterCondition(
    filters: GridFilter[],
    allowedColumns: Set<string>
): string {
    if (!filters.length) {
        return '';
    }

    const buildCondition = (filter: GridFilter): string => {
        if (filter.isComplex && filter.predicates?.length) {
            const conditions = filter.predicates
                .map(buildCondition)
                .filter(Boolean);

            if (!conditions.length) {
                return '';
            }

            const operator =
                filter.condition?.toLowerCase() === 'or'
                    ? ' OR '
                    : ' AND ';

            return `(${conditions.join(operator)})`;
        }

        if (!filter.field || !filter.operator) {
            return '';
        }

        if (!allowedColumns.has(filter.field)) {
            throw new Error(
                `Unsupported filter column: ${filter.field}`
            );
        }

        const column = `"${filter.field}"`;
        const operator = filter.operator.toLowerCase();

        if (filter.value === null || filter.value === undefined) {
            if (operator === 'equal') {
                return `${column} IS NULL`;
            }

            if (operator === 'notequal') {
                return `${column} IS NOT NULL`;
            }

            throw new Error(
                `Unsupported null filter operator: ${filter.operator}`
            );
        }

        const value = toSqlValue(filter.value, filter.field);

        switch (operator) {
            case 'equal':
                return `${column} = ${value}`;

            case 'notequal':
                return `${column} <> ${value}`;

            case 'greaterthan':
                return `${column} > ${value}`;

            case 'greaterthanorequal':
                return `${column} >= ${value}`;

            case 'lessthan':
                return `${column} < ${value}`;

            case 'lessthanorequal':
                return `${column} <= ${value}`;

            case 'contains':
                return `${column} ILIKE '%' || ${value} || '%'`;

            case 'startswith':
                return `${column} ILIKE ${value} || '%'`;

            case 'endswith':
                return `${column} ILIKE '%' || ${value}`;

            default:
                throw new Error(
                    `Unsupported filter operator: ${filter.operator}`
                );
        }
    };

    let condition = '';

    for (const filter of filters) {
        const nextCondition = buildCondition(filter);
        if (!nextCondition) {
            continue;
        }

        if (!condition) {
            condition = nextCondition;
            continue;
        }

        const operator =
            filter.predicate?.toLowerCase() === 'or'
                ? ' OR '
                : ' AND ';

        condition = `(${condition}${operator}${nextCondition})`;
    }

    return condition;
}
```

### Step 6: Implement searching

Searching uses the search box of the Grid toolbar. When the user searches, the Grid sends a `search` array in the `dataStateChange` argument. Each item contains the searched `fields`, the `key` text, the `operator`, and the `ignoreCase` flag.

The application converts each searched column to text with `CAST(column AS VARCHAR)` and compares it to the search key with `ILIKE`, or with `LIKE` when `ignoreCase` is `false`. The matches for all searched columns are joined with `OR`. Because the comparison is made on the text form of each column, the `DECIMAL` columns are compared as text. Only columns from the list of known dataset columns are searched.

The search condition is added to the same `WHERE` clause as the filter condition. The data query and the `COUNT(*)` query both use it, so the pager shows the number of matches, and searching works together with filtering, sorting, and paging.

**Instructions:**

1. Include the `Search` item in the `toolbar` property and inject the `Search` and `Toolbar` services. These settings are already part of the Grid configuration from Step 1.
2. Add the following code to the **src/duckdb.ts** file:

```ts
export type GridSearch = {
    fields?: string[];
    key?: string;
    operator?: string;
    ignoreCase?: boolean;
};

function buildSearchCondition(
    searches: GridSearch[],
    allowedColumns: Set<string>
): string {
    if (!searches.length) {
        return '';
    }

    const searchConditions = searches
        .filter(search => String(search.key ?? '').trim() !== '')
        .map(search => {
            const fields = (search.fields ?? [])
                .filter(field => allowedColumns.has(field));

            if (!fields.length) {
                return '';
            }

            const value = toSqlValue(String(search.key).trim());
            const operator = search.operator?.toLowerCase() ?? 'contains';
            const comparison = search.ignoreCase === false ? 'LIKE' : 'ILIKE';

            const conditions = fields.map(field => {
                const column = `"${field}"`;
                const textValue = `CAST(${column} AS VARCHAR)`;

                switch (operator) {
                    case 'equal':
                        return `${textValue} ${comparison} ${value}`;
                    case 'startswith':
                        return `${textValue} ${comparison} ${value} || '%'`;
                    case 'endswith':
                        return `${textValue} ${comparison} '%' || ${value}`;
                    case 'contains':
                        return `${textValue} ${comparison} '%' || ${value} || '%'`;
                    default:
                        throw new Error(
                            `Unsupported search operator: ${search.operator}`
                        );
                }
            });

            return conditions.length
                ? `(${conditions.join(' OR ')})`
                : '';
        })
        .filter(Boolean);

    return searchConditions.join(' AND ');
}
```

### Step 7: Perform CRUD operations

The Grid uses the Normal editing mode, in which one row is edited at a time. The `editSettings` property enables adding, editing, and deleting, and the `Add`, `Edit`, `Delete`, `Update`, and `Cancel` toolbar items start and finish these actions. The `TransactionID` column is the primary key, so the Grid and the SQL statements identify a record by that value.

When the user saves or deletes a record, the Grid raises the [dataSourceChanged](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#datasourcechanged) event. The handler checks `requestType` and `action`, assigns a promise to `state.promise`, and calls `state.endEdit()` when the DuckDB statement succeeds or `state.cancelEdit()` when it fails. Each action maps to one SQL statement:

| Grid action | SQL statement |
|-------------|---------------|
| Add | `INSERT` |
| Edit | `UPDATE ... WHERE TransactionID = ?` |
| Delete | `DELETE ... WHERE TransactionID = ?` |

The statements are prepared and receive the record values as parameters. The date is passed through `formatRetailDateForSql`, which was added in the filtering step. For a new record, the handler calculates `TotalAmount` from `Quantity` and `UnitPrice`. After a successful edit, the Grid raises `dataStateChange`, and the data is read again from DuckDB with the current page, sort, filter, and search state.

<!-- VERIFY: confirm that the Grid refresh after endEdit works as described in the last sentence above. -->

**Instructions:**

1. Add the following code to the **src/duckdb.ts** file:

```ts
export type RetailRecord = {
    State: any;
    Country: any;
    CustomerName: any;
    CustomerID: any;
    TransactionID: number;
    OrderDate: string | number | Date;
    StoreID: number;
    StoreLocation: string;
    Region: string;
    ProductID: number;
    ProductName: string;
    Category: string;
    Quantity: number;
    UnitPrice: number;
    TotalAmount: number;
    PaymentMethod: string;
    OrderStatus: string;
};

export async function addRetailRecord(
    record: RetailRecord
): Promise<void> {
    await initializeRetailSalesTable();

    const database = await getDatabase();
    const connection = await database.connect();

    try {
        const statement = await connection.prepare(`
            INSERT INTO retail_sales (
                TransactionID,
                OrderDate,
                StoreID,
                StoreLocation,
                Region,
                ProductID,
                ProductName,
                Category,
                Quantity,
                UnitPrice,
                TotalAmount,
                PaymentMethod,
                OrderStatus
            )
            VALUES (
                ?, CAST(? AS DATE), ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?, ?
            )
        `);

        try {
            await statement.query(
                record.TransactionID,
                formatRetailDateForSql(record.OrderDate),
                record.StoreID,
                record.StoreLocation,
                record.Region,
                record.ProductID,
                record.ProductName,
                record.Category,
                record.Quantity,
                record.UnitPrice,
                record.TotalAmount,
                record.PaymentMethod,
                record.OrderStatus
            );
        } finally {
            await statement.close();
        }
    } finally {
        await connection.close();
    }
}

export async function updateRetailRecord(
    record: RetailRecord
): Promise<void> {
    await initializeRetailSalesTable();

    const database = await getDatabase();
    const connection = await database.connect();

    try {
        const statement = await connection.prepare(`
            UPDATE retail_sales
            SET
                OrderDate = CAST(? AS DATE),
                StoreID = ?,
                StoreLocation = ?,
                Region = ?,
                ProductID = ?,
                ProductName = ?,
                Category = ?,
                Quantity = ?,
                UnitPrice = ?,
                TotalAmount = ?,
                PaymentMethod = ?,
                OrderStatus = ?
            WHERE TransactionID = ?
        `);

        try {
            await statement.query(
                formatRetailDateForSql(record.OrderDate),
                record.StoreID,
                record.StoreLocation,
                record.Region,
                record.ProductID,
                record.ProductName,
                record.Category,
                record.Quantity,
                record.UnitPrice,
                record.TotalAmount,
                record.PaymentMethod,
                record.OrderStatus,
                record.TransactionID
            );
        } finally {
            await statement.close();
        }
    } finally {
        await connection.close();
    }
}

export async function deleteRetailRecord(
    transactionId: number
): Promise<void> {
    await initializeRetailSalesTable();

    const database = await getDatabase();
    const connection = await database.connect();

    try {
        const statement = await connection.prepare(`
            DELETE FROM retail_sales
            WHERE TransactionID = ?
        `);

        try {
            await statement.query(transactionId);
        } finally {
            await statement.close();
        }
    } finally {
        await connection.close();
    }
}
```

2. In the (**src/App.tsx**) file, import `addRetailRecord`, `deleteRetailRecord`, and `updateRetailRecord` from `./duckdb`, add the `handleDataSourceChanged` handler shown in the complete code of the next step, and set it as the `dataSourceChanged` property of the Grid.

The changes are stored only in the in-memory DuckDB table. They are not written to **retail_sales.parquet** and are lost when the page is reloaded.

### Step 8: Complete Grid implementation

The following code is the complete **src/App.tsx** file. The Grid receives its records through `dataSource`, requests new data through `dataStateChange`, and sends edits through `dataSourceChanged`. The `loadData` function builds every query from the same state, so paging, sorting, filtering, and searching work together.

```ts
import { useEffect, useState } from 'react';

import {
    GridComponent,
    ColumnsDirective,
    ColumnDirective,
    Inject,
    Page,
    Sort,
    Filter,
    Toolbar,
    Edit,
    Search
} from '@syncfusion/ej2-react-grids';

import type {
    DataStateChangeEventArgs
} from '@syncfusion/ej2-react-grids';

import {
    addRetailRecord,
    deleteRetailRecord,
    getRetailSalesData,
    updateRetailRecord,
    type GridFilter,
    type GridSearch,
    type GridSort
} from './duckdb';

type RetailGridData = {
    result: Record<string, unknown>[];
    count: number;
};

function App() {
    const [gridData, setGridData] = useState<RetailGridData>({
        result: [],
        count: 0
    });

    const loadData = async (
        skip = 0,
        take = 20,
        sorted: GridSort[] = [],
        filters: GridFilter[] = [],
        searches: GridSearch[] = []
    ) => {
        try {
            const data = await getRetailSalesData({
                skip,
                take,
                sorted,
                filters,
                searches
            });

            setGridData(data);

        } catch (err) {
            console.error('DuckDB query failed:', err);
        }
    };

    useEffect(() => {
        void loadData(0, 20);
    }, []);

    const handleDataStateChange = (
        state: DataStateChangeEventArgs
    ) => {
        const skip = state.skip ?? 0;
        const take = state.take ?? 20;
        const sorted = (state.sorted ?? []) as GridSort[];
        const filters = (state.where ?? []) as GridFilter[];
        const searches = (state.search ?? []) as GridSearch[];

        void loadData(skip, take, sorted, filters, searches);
    };

    const handleDataSourceChanged = (state: any) => {
        const action = state.action;
        const requestType = state.requestType;

        if (requestType === 'save' && action === 'add') {
            state.promise = (async () => {
                try {
                    const record = state.data;

                    const newRecord = {
                        ...record,
                        TotalAmount:
                            Number(record.Quantity) *
                            Number(record.UnitPrice)
                    };

                    await addRetailRecord(newRecord);

                    state.endEdit();

                } catch (error) {
                    console.error('DuckDB Add Failed:', error);
                    state.cancelEdit();
                }
            })();

            return;
        }

        if (requestType === 'delete') {
            state.promise = (async () => {
                try {
                    const record = Array.isArray(state.data)
                        ? state.data[0]
                        : state.data;

                    await deleteRetailRecord(
                        Number(record.TransactionID)
                    );

                    state.endEdit();

                } catch (error) {
                    console.error('DuckDB Delete Failed:', error);
                    state.cancelEdit();
                }
            })();

            return;
        }

        if (
            state.requestType === 'save' &&
            state.action === 'edit'
        ) {
            state.promise = (async () => {
                try {
                    await updateRetailRecord(state.data);

                    state.endEdit();

                } catch (error) {
                    console.error('DuckDB update failed:', error);
                    state.cancelEdit();
                }
            })();
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <GridComponent
                dataSource={gridData}
                allowPaging={true}
                allowSorting={true}
                allowFiltering={true}
                editSettings={{
                    allowAdding: true,
                    allowEditing: true,
                    allowDeleting: true,
                }}
                toolbar={[
                    'Add',
                    'Edit',
                    'Delete',
                    'Update',
                    'Cancel',
                    'Search'
                ]}
                pageSettings={{ pageSize: 20 }}
                dataStateChange={handleDataStateChange}
                dataSourceChanged={handleDataSourceChanged}
                height={450}
            >
                <ColumnsDirective>
                    <ColumnDirective
                        field="TransactionID"
                        headerText="Transaction ID"
                        width="140"
                        textAlign="Right"
                        isPrimaryKey={true}
                        validationRules={{ required: true, number: true, min: 1 }}
                    />

                    <ColumnDirective
                        field="CustomerName"
                        headerText="Customer Name"
                        width="150"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="OrderDate"
                        headerText="Order Date"
                        format="yyyy-MM-dd"
                        editType="datepickeredit"
                        type="date"
                        width="140"
                    />

                    <ColumnDirective
                        field="Country"
                        headerText="Country"
                        width="120"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="ProductName"
                        headerText="Product"
                        width="150"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="Category"
                        headerText="Category"
                        width="150"
                    />

                    <ColumnDirective
                        field="Quantity"
                        headerText="Quantity"
                        width="120"
                        textAlign="Right"
                        editType='numericedit'
                    />

                    <ColumnDirective
                        field="UnitPrice"
                        headerText="Unit Price"
                        width="130"
                        textAlign="Right"
                        format="C2"
                        editType='numericedit'
                    />

                    <ColumnDirective
                        field="TotalAmount"
                        headerText="Total Amount"
                        width="150"
                        textAlign="Right"
                        format="C2"
                        editType='numericedit'
                        validationRules={{ required: true, number: true, min: 0 }}
                    />

                    <ColumnDirective
                        field="PaymentMethod"
                        headerText="Payment Method"
                        width="150"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="OrderStatus"
                        headerText="Status"
                        width="130"
                    />
                </ColumnsDirective>

                <Inject services={[Page, Sort, Filter, Toolbar, Edit, Search]} />
            </GridComponent>
        </div>
    );
}

export default App;
```

## Running the application

**Step 1: Install the dependencies:**

Run the following command in the project folder:

```bash
npm install
```

**Step 2: Start the Vite application:**

```bash
npm run dev
```

**Step 3: Open the Grid in the browser:**

Open the local address that Vite prints in the terminal.

**Step 4: Verify the application:**

- **Data loading**: The Grid shows the retail sales records read from **retail_sales.parquet**, and the pager shows the total record count.
- **Paging**: Select another page and confirm that different records appear.
- **Sorting**: Click a column header to sort in ascending order, and click it again to sort in descending order. Hold the Ctrl key and click another header to sort by multiple columns.
- **Filtering**: Enter a value in a Filter Bar cell and confirm that the rows and the record count change.
- **Searching**: Enter text in the toolbar search box and confirm that matching rows are displayed.
- **Add**: Click `Add`, enter the values, and click `Update`.
- **Edit**: Select a row, click `Edit`, change a value, and click `Update`.
- **Delete**: Select a row and click `Delete`.

## Complete sample repository

<!-- INSERT VERIFIED SAMPLE REPOSITORY LINK HERE -->

The application now provides a complete retail sales workflow using the React Data Grid with browser-based DuckDB processing of Parquet data.

## See also

- [Data binding in React Grid](https://ej2.syncfusion.com/react/documentation/grid/data-binding/data-binding)
- [Editing in React Grid](https://ej2.syncfusion.com/react/documentation/grid/editing/edit)
- [Filtering in React Grid](https://ej2.syncfusion.com/react/documentation/grid/filtering/filtering)
- [Searching in React Grid](https://ej2.syncfusion.com/react/documentation/grid/searching)
- [DuckDB-Wasm](https://duckdb.org/docs/api/wasm/overview)
