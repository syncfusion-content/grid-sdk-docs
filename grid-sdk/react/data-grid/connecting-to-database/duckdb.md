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

The React Data Grid supports integration with DuckDB-Wasm through custom data binding. DuckDB-Wasm executes SQL queries directly in the browser, allowing applications to process Parquet data without a separate database server.

This guide demonstrates how to integrate DuckDB-Wasm with the React Data Grid to perform paging, sorting, filtering, searching, and CRUD operations using a retail sales dataset.

**What is DuckDB?**

[DuckDB](https://duckdb.org/) is an in-process analytical SQL database designed to process analytical queries, including filtering, sorting, grouping, and aggregation. It supports querying structured data from formats such as CSV and Parquet.

**What is DuckDB-Wasm?**

[DuckDB-Wasm](https://duckdb.org/docs/api/wasm/overview) is the WebAssembly version of DuckDB that runs directly in the browser. It executes SQL queries through a Web Worker, allowing database operations to run without blocking the main user interface thread.

DuckDB-Wasm supports querying CSV and Parquet files without requiring a separate database server.

In this example, the application registers a Parquet file with DuckDB-Wasm and creates an editable DuckDB table from the dataset. The React Data Grid uses custom data binding to request records, execute SQL operations, and display the returned results.

**Key benefits of DuckDB-Wasm:**

- **Analytical query processing**: Supports SQL operations such as filtering, sorting, grouping, and aggregation.
- **Parquet integration**: Reads Parquet datasets directly through SQL queries.
- **Custom data operations**: Processes grid paging, sorting, filtering, and searching requests using SQL.
- **On-demand data retrieval**: Returns only the records required for the current grid page.
- **Browser-based execution**: Executes database operations without requiring a separate database server.

## Prerequisites

Ensure the following software and packages are installed before proceeding:

| Software/Package | Version | Purpose |
| ------------------ | -------- | --------- |
| Node.js | 18.x or later | React development runtime |
| React | 18.x or later | Create and run React apps |
| @syncfusion/ej2-react-grids | 33.1.45 or later | React Data Grid component |
| @syncfusion/ej2-material3-theme | 33.1.45 or later | Material 3 theme for the grid |
| @duckdb/duckdb-wasm | 1.33.1-dev57.0 | DuckDB engine for the browser |

## Key topics

| # | Topics | Link |
|---|---------|-------|
| 1 | Setting up DuckDB-Wasm, the retail sales Parquet file, and the editable table | [View](#setting-up-the-duckdb-environment) |
| 2 | Integrating the React Data Grid with DuckDB using custom data binding | [View](#integrating-syncfusion-react-grid) |
| 3 | Implementing data operations including paging, sorting, filtering, and searching | [View](#step-3-implement-paging-feature) |
| 4 | Performing Add, Edit, and Delete operations on the DuckDB table | [View](#step-7-perform-crud-operations) |
| 5 | Running and testing the application | [View](#running-the-application) |
| 6 | Accessing the complete sample implementation | [View](#complete-sample-repository) |

## Setting up the DuckDB environment

First, create the React application, start DuckDB-Wasm, and load the retail sales data into an editable table.

### Step 1: Create the React TypeScript project

Create a React application using the Vite TypeScript template by running the following commands in a terminal:

```bash
npm create vite@latest grid_duckdb -- --template react-ts
cd grid_duckdb
```

### Step 2: Install the required packages

Install the Syncfusion<sup style="font-size:70%">&reg;</sup> React Data Grid, Material 3 theme, and DuckDB-Wasm packages using the following command:

```bash
npm install @syncfusion/ej2-react-grids --save
npm install @syncfusion/ej2-material3-theme --save
npm install @duckdb/duckdb-wasm --save
```

After installation, the necessary CSS files are available in the (**../node_modules/@syncfusion**) directory. Add the required CSS reference to the (**src/index.css**) file to ensure proper styling of the Data Grid component.

```css
@import '../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css';
```

The Material 3 theme is used in this example. For additional theme customization options, refer to the [Syncfusion<sup style="font-size:70%">&reg;</sup> React Components Appearance](https://ej2.syncfusion.com/react/documentation/appearance/theme-studio) documentation.

### Step 3: Initialize DuckDB-Wasm

Initialize DuckDB-Wasm in a Web Worker to execute SQL queries without blocking the browser's main thread. The application selects a compatible DuckDB-Wasm bundle from the jsDelivr CDN and creates an `AsyncDuckDB` instance.

The database instance is initialized once and reused for subsequent queries.

**Instructions:**

1. Create a **duckdb.ts** file inside the **src** folder.
2. Add the following code to initialize DuckDB-Wasm and execute SQL queries.

```ts
import * as duckdb from '@duckdb/duckdb-wasm';

let databasePromise: Promise<duckdb.AsyncDuckDB> | undefined;

async function createDatabase(): Promise<duckdb.AsyncDuckDB> {

    // Select a compatible DuckDB-Wasm CDN bundle.
    const bundle = await duckdb.selectBundle(
        duckdb.getJsDelivrBundles()
    );

    if (!bundle.mainWorker || !bundle.mainModule) {
        throw new Error(
            'DuckDB-Wasm did not provide a compatible worker bundle.'
        );
    }

    // Create a temporary Blob URL for the worker.
    const workerUrl = URL.createObjectURL(
        new Blob(
            [`importScripts("${bundle.mainWorker}");`],
            { type: 'text/javascript' }
        )
    );

    // Start the Web Worker.
    let worker: Worker;

    try {
        worker = new Worker(workerUrl);
    } catch (error) {
        URL.revokeObjectURL(workerUrl);
        throw error;
    }

    // Create the DuckDB database instance.
    const database = new duckdb.AsyncDuckDB(
        new duckdb.VoidLogger(),
        worker
    );

    try {
        // Initialize DuckDB-Wasm.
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

// Reuse the initialized database.
export function getDatabase(): Promise<duckdb.AsyncDuckDB> {

    if (!databasePromise) {
        databasePromise = createDatabase().catch((error) => {
            databasePromise = undefined;
            throw error;
        });
    }

    return databasePromise;
}

// Execute SQL queries.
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

The `executeQuery` function opens a connection, runs the SQL, converts the Arrow result into plain JavaScript objects, and closes the connection. The remaining steps use it to read data for the grid.

### Step 4: Prepare the retail sales dataset

The sample uses a Retail Sales Analytics scenario. The dataset contains order lines from retail stores in several countries. All records are synthetic business data generated for this guide. They do not describe real customers or sales.

The dataset has the following fields:

| Field | Description |
|-------|-------------|
| TransactionID | Unique transaction identifier used as the grid's primary-key field. |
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

The following code generates 10,000 synthetic records in a DuckDB table named `retail_sales` and exports the table as **retail_sales.parquet**.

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

To generate and download the Parquet file, temporarily update the **src/App.tsx** file with the following code:

```tsx
import { useState } from 'react';
import {
    createRetailSalesDatabase,
    exportRetailSalesParquet
} from './retailData';

function App() {
    const [status, setStatus] = useState('');

    const generateData = async () => {
        try {
            setStatus('Generating retail sales data...');
            await createRetailSalesDatabase();
            await exportRetailSalesParquet();
            setStatus('Retail sales dataset generated successfully.');
        } catch (error) {
            console.error(error);
            setStatus('Failed to generate retail sales dataset.');
        }
    };

    return (
        <div style={{ padding: '30px' }}>
            <h2>Retail Sales Dataset Generator</h2>
            <button onClick={generateData}>
                Generate Retail Sales Dataset
            </button>
            <p>{status}</p>
        </div>
    );
}

export default App;
```

Run the application using `npm run dev` and click **Generate Retail Sales Dataset** to download the `retail_sales.parquet` file.

Move the downloaded file to the **public** folder. The temporary `App.tsx` implementation is replaced with the grid configuration in the following steps.

### Step 5: Register the Parquet file and initialize the DuckDB table

Register the `retail_sales.parquet` file with DuckDB-Wasm and create an editable `retail_sales` table using the `read_parquet` function. The Data Grid uses this table to retrieve and modify records without changing the original Parquet file.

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

export type RetailSalesQuery = {
    skip?: number;
    take?: number;
};

export async function getRetailSalesData(
    query: RetailSalesQuery = {}
) {
    await initializeRetailSalesTable();

    const {
        skip = 0,
        take = 20,
    } = query;

    const safeSkip = Number.isFinite(skip)
        ? Math.max(0, Math.floor(skip))
        : 0;

    const safeTake = Number.isFinite(take)
        ? Math.min(100, Math.max(1, Math.floor(take)))
        : 20;

    const records = await executeQuery(`
    SELECT *
    FROM retail_sales
    LIMIT ${safeTake}
    OFFSET ${safeSkip}
`);

    const countResult = await executeQuery(`
        SELECT COUNT(*) AS TotalRecords
        FROM retail_sales
    `);

    return {
        result: records,
        count: Number(countResult[0].TotalRecords)
    };
}
```

The `retail_sales` table is initialized once and reused for subsequent grid operations. Changes made through CRUD operations are stored in browser memory and are lost when the application reloads.

## Integrating Syncfusion React Data Grid

The React Data Grid uses custom data binding to display DuckDB-Wasm records and handle paging, sorting, filtering, searching, and CRUD operations.

### Step 1: Configure the React Data Grid

Replace the temporary dataset-generation code in **src/App.tsx** with the following React Data Grid configuration.

```ts
import { GridComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-grids';
import { useEffect, useState } from 'react';
import { getRetailSalesData } from './duckdb';

type RetailGridData = {
  result: Record<string, unknown>[];
  count: number;
};

function App() {

  const [gridData, setGridData] = useState<RetailGridData>({
    result: [],
    count: 0
  });
  const loadData = async () => {
    try {
      const data = await getRetailSalesData({});
      setGridData(data);
    } catch (err) {
      console.error('DuckDB query failed:', err);
    }
  };
  useEffect(() => {
      void loadData();
  }, []);
  return (
      <div>
          <GridComponent dataSource={gridData}  height={450}>
              <ColumnsDirective>
                  <ColumnDirective
                      field="TransactionID" headerText="Transaction ID" width="130"
                      type="number" textAlign="Right" isPrimaryKey={true}
                      validationRules={{ required: true, number: true, min: 1 }}
                  />
                  <ColumnDirective
                      field="CustomerName" headerText="Customer Name" width="140"
                      validationRules={{ required: true }}
                  />
                  {/* Add the remaining columns as needed. */}
              </ColumnsDirective>
          </GridComponent>
      </div>
  );
}

export default App;
```

### Step 2: Custom data binding

Custom data binding allows the React Data Grid to display records retrieved from DuckDB-Wasm. The [dataStateChange](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#datastatechange) event handles paging, sorting, filtering, and searching by passing the grid's current state to DuckDB.

DuckDB processes the request and returns the matching records and total count as `{ result, count }`.

### Step 3: Implement paging feature

Paging retrieves records from DuckDB-Wasm using SQL `LIMIT` and `OFFSET` clauses. The Data Grid passes the `skip` and `take` values through the `dataStateChange` event to retrieve the current page records and total record count.

**Instructions:**

1. Enable paging using the [allowPaging](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#allowpaging) property, configure `pageSettings`, and inject the `Page` service in **src/App.tsx**.
2. Add the `getRetailSalesData` function to **src/duckdb.ts** to retrieve paged records and the total count.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% raw %}

import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page } from '@syncfusion/ej2-react-grids';
import type { DataStateChangeEventArgs } from '@syncfusion/ej2-react-grids';
import { useEffect, useState } from 'react';
import { getRetailSalesData } from './duckdb';

type RetailGridData = {
  result: Record<string, unknown>[];
  count: number;
};

function App() {

  const [gridData, setGridData] = useState<RetailGridData>({
    result: [],
    count: 0
  });
  const loadData = async (skip: number, take: number) => {
    try {
      const data = await getRetailSalesData({ skip, take });
      setGridData(data);
    } catch (err) {
      console.error('DuckDB query failed:', err);
    }
  };
  useEffect(() => {
      void loadData(0,20);
  }, []);
  
const handleDataStateChange = (
    state: DataStateChangeEventArgs
) => {
    const skip = state.skip ?? 0;
    const take = state.take ?? 20;

    void loadData(skip, take);
};
  return (
      <div>
          <GridComponent dataSource={gridData} allowPaging={true} pageSettings={{ pageSize: 20 }} dataStateChange={handleDataStateChange} height={450}>
              <ColumnsDirective>
                  <ColumnDirective
                      field="TransactionID" headerText="Transaction ID" width="130"
                      type="number" textAlign="Right" isPrimaryKey={true}
                      validationRules={{ required: true, number: true, min: 1 }}
                  />
                  <ColumnDirective
                      field="CustomerName" headerText="Customer Name" width="140"
                      validationRules={{ required: true }}
                  />
                  {/* Add the remaining columns as needed. */}
              </ColumnsDirective>
              <Inject services={[Page]} />
          </GridComponent>
      </div>
  );
}

export default App;

{% endraw %}
{% endhighlight %}
{% highlight ts tabtitle="duckdb.ts" %}
{% raw %}

// Existing duckDB code
...
...
export type RetailSalesQuery = {
    skip?: number;
    take?: number;
};

export async function getRetailSalesData(
    query: RetailSalesQuery = {}
) {
    await initializeRetailSalesTable();

    const {
        skip = 0,
        take = 20,
    } = query;

    const safeSkip = Number.isFinite(skip)
        ? Math.max(0, Math.floor(skip))
        : 0;

    const safeTake = Number.isFinite(take)
        ? Math.min(100, Math.max(1, Math.floor(take)))
        : 20;

    const records = await executeQuery(`
    SELECT *
    FROM retail_sales
    LIMIT ${safeTake}
    OFFSET ${safeSkip}
`);

    const countResult = await executeQuery(`
        SELECT COUNT(*) AS TotalRecords
        FROM retail_sales
    `);

    return {
        result: records,
        count: Number(countResult[0].TotalRecords)
    };
}
{% endraw %}
{% endhighlight %}
{% endtabs %}

### Step 4: Implement sorting feature

Sorting uses the `sorted` values from the `dataStateChange` event to generate an SQL `ORDER BY` clause. DuckDB sorts the records based on the selected columns and directions, supporting both single and multi-column sorting.

**Instructions:**

1. Enable sorting using the [allowSorting](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#allowsorting) property and inject the `Sort` service in **src/App.tsx**.
2. Update the `getRetailSalesData` function in **src/duckdb.ts** to apply the sorting conditions to the SQL query.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% raw %}

import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Sort } from '@syncfusion/ej2-react-grids';
import type { DataStateChangeEventArgs } from '@syncfusion/ej2-react-grids';
import { useEffect, useState } from 'react';
import { getRetailSalesData, type GridSort } from './duckdb';

type RetailGridData = {
  result: Record<string, unknown>[];
  count: number;
};

function App() {

  const [gridData, setGridData] = useState<RetailGridData>({
    result: [],
    count: 0
  });
  const loadData = async (skip: number, take: number, sorted: GridSort[]) => {
    try {
      const data = await getRetailSalesData({ skip, take, sorted });
      setGridData(data);
    } catch (err) {
      console.error('DuckDB query failed:', err);
    }
  };
  useEffect(() => {
      void loadData(0, 20, [])
  }, []);
  
  const handleDataStateChange = (
    state: DataStateChangeEventArgs
) => {
    const skip = state.skip ?? 0;
    const take = state.take ?? 20;
    const sorted = (state.sorted ?? []) as GridSort[];

    void loadData(skip, take, sorted);
};
  return (
      <div>
          <GridComponent dataSource={gridData} allowPaging={true} pageSettings={{ pageSize: 20 }} allowSorting={true} dataStateChange={handleDataStateChange} height={450}>
              <ColumnsDirective>
                  <ColumnDirective
                      field="TransactionID" headerText="Transaction ID" width="130"
                      type="number" textAlign="Right" isPrimaryKey={true}
                      validationRules={{ required: true, number: true, min: 1 }}
                  />
                  <ColumnDirective
                      field="CustomerName" headerText="Customer Name" width="140"
                      validationRules={{ required: true }}
                  />
                  {/* Add the remaining columns as needed. */}
              </ColumnsDirective>
              <Inject services={[Page, Sort]} />
          </GridComponent>
      </div>
  );
}

export default App;

{% endraw %}
{% endhighlight %}
{% highlight ts tabtitle="duckdb.ts" %}
{% raw %}

// Existing duckDB code
...
...
export type RetailSalesQuery = {
    skip?: number;
    take?: number;
    sorted?: GridSort[];
};

export type GridSort = {
    name?: string;
    direction?: string;
};

export async function getRetailSalesData(
    query: RetailSalesQuery = {}
) {
    await initializeRetailSalesTable();

    const {
        skip = 0,
        take = 20,
        sorted = [],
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

            const column = sort.name === 'TransactionID'
                ? 'CAST("TransactionID" AS BIGINT)'
                : `"${sort.name}"`;

            return {
                name: sort.name,
                sql: `${column} ${direction === 'descending' ? 'DESC' : 'ASC'}`
            };
        });

    if (!orderColumns.some(sort => sort.name === 'TransactionID')) {
        orderColumns.push({
            name: 'TransactionID',
            sql: 'CAST("TransactionID" AS BIGINT) ASC'
        });
    }

    const orderBy = `ORDER BY ${orderColumns.map(sort => sort.sql).join(', ')}`;

    const records = await executeQuery(`
    SELECT *
    FROM retail_sales
    ${orderBy}
    LIMIT ${safeTake}
    OFFSET ${safeSkip}
`);

    const countResult = await executeQuery(`
        SELECT COUNT(*) AS TotalRecords
        FROM retail_sales
    `);

    return {
        result: records,
        count: Number(countResult[0].TotalRecords)
    };
}
{% endraw %}
{% endhighlight %}
{% endtabs %}

### Step 5: Implement filtering feature

Filtering uses the `where` conditions from the `dataStateChange` event to generate an SQL `WHERE` clause. DuckDB retrieves the matching records based on the applied column filters and updates the total record count.

**Instructions:**

1. Enable filtering using the [allowFiltering](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#allowfiltering) property and inject the `Filter` service in **src/App.tsx**.
2. Update the `getRetailSalesData` function in **src/duckdb.ts** to apply the filtering conditions to the SQL query.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% raw %}

import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Filter } from '@syncfusion/ej2-react-grids';
import type { DataStateChangeEventArgs } from '@syncfusion/ej2-react-grids';
import { useEffect, useState } from 'react';
import { getRetailSalesData, type GridFilter } from './duckdb';

type RetailGridData = {
  result: Record<string, unknown>[];
  count: number;
};

function App() {

  const [gridData, setGridData] = useState<RetailGridData>({
    result: [],
    count: 0
  });
  const loadData = async (skip: number, take: number, filters: GridFilter[]) => {
    try {
      const data = await getRetailSalesData({ skip, take, filters });
      setGridData(data);
    } catch (err) {
      console.error('DuckDB query failed:', err);
    }
  };
  useEffect(() => {
      void loadData(0, 20, [])
  }, []);
  
  const handleDataStateChange = (
    state: DataStateChangeEventArgs
) => {
    const skip = state.skip ?? 0;
    const take = state.take ?? 20;
    const filters = (state.where ?? []) as GridFilter[];

    void loadData(skip, take, filters);
};
  return (
      <div>
          <GridComponent dataSource={gridData} allowPaging={true} pageSettings={{ pageSize: 20 }} allowFiltering={true} dataStateChange={handleDataStateChange} height={450}>
              <ColumnsDirective>
                  <ColumnDirective
                      field="TransactionID" headerText="Transaction ID" width="130"
                      type="number" textAlign="Right" isPrimaryKey={true}
                      validationRules={{ required: true, number: true, min: 1 }}
                  />
                  <ColumnDirective
                      field="CustomerName" headerText="Customer Name" width="140"
                      validationRules={{ required: true }}
                  />
                  {/* Add the remaining columns as needed. */}
              </ColumnsDirective>
              <Inject services={[Page, Filter]} />
          </GridComponent>
      </div>
  );
}

export default App;

{% endraw %}
{% endhighlight %}
{% highlight ts tabtitle="duckdb.ts" %}
{% raw %}

// Existing duckDB code
...
...
export type RetailSalesQuery = {
    skip?: number;
    take?: number;
    filters?: GridFilter[];
};

export type GridFilter = {
    field?: string;
    operator?: string;
    value?: unknown;
    predicate?: string;
    condition?: string;
    isComplex?: boolean;
    predicates?: GridFilter[];
};

function toSqlValue(value: unknown, field?: string): string {
    if (value === null || value === undefined) {
        return 'NULL';
    }

    if (
        field === 'OrderDate' &&
        (value instanceof Date || typeof value === 'string' || typeof value === 'number')
    ) {
        if (typeof value === 'string') {
            const datePrefix = value.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
            if (datePrefix) {
                return `'${datePrefix}'`;
            }
        }

        const date = value instanceof Date ? value : new Date(value);
        if (Number.isNaN(date.getTime())) {
            throw new Error('Invalid date filter value.');
        }

        return `'${date.toISOString().slice(0, 10)}'`;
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

        const sqlValue = filter.field === 'OrderDate'
            ? `CAST(${value} AS DATE)`
            : value;
        const comparisonColumn = filter.field === 'OrderDate'
            ? `CAST(${column} AS VARCHAR)`
            : column;

        switch (operator) {
            case 'equal':
                return `${column} = ${sqlValue}`;

            case 'notequal':
                return `${column} <> ${sqlValue}`;

            case 'greaterthan':
                return `${column} > ${sqlValue}`;

            case 'greaterthanorequal':
                return `${column} >= ${sqlValue}`;

            case 'lessthan':
                return `${column} < ${sqlValue}`;

            case 'lessthanorequal':
                return `${column} <= ${sqlValue}`;

            case 'contains':
                return `${comparisonColumn} ILIKE '%' || ${value} || '%'`;

            case 'startswith':
                return `${comparisonColumn} ILIKE ${value} || '%'`;

            case 'endswith':
                return `${comparisonColumn} ILIKE '%' || ${value}`;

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

export async function getRetailSalesData(
    query: RetailSalesQuery = {}
) {
    await initializeRetailSalesTable();

    const {
        skip = 0,
        take = 20,
        filters = [],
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
    const whereClause = filterCondition ? `WHERE ${filterCondition}` : '';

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
{% endraw %}
{% endhighlight %}
{% endtabs %}

### Step 6: Implement searching feature

Searching uses the `search` values from the `dataStateChange` event to generate an SQL `WHERE` clause. DuckDB searches the configured columns and returns the matching records with the updated record count.

**Instructions:**

1. Enable searching by adding the `Search` item to the `toolbar` property and injecting the `Search` and `Toolbar` services in **src/App.tsx**.
2. Update the `getRetailSalesData` function in **src/duckdb.ts** to apply the search conditions to the SQL query.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% raw %}

import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Search, Toolbar } from '@syncfusion/ej2-react-grids';
import type { DataStateChangeEventArgs } from '@syncfusion/ej2-react-grids';
import { useEffect, useState } from 'react';
import { getRetailSalesData, type GridSearch } from './duckdb';

type RetailGridData = {
  result: Record<string, unknown>[];
  count: number;
};

function App() {

  const [gridData, setGridData] = useState<RetailGridData>({
    result: [],
    count: 0
  });
  const loadData = async (skip: number, take: number, searches: GridSearch[]) => {
    try {
      const data = await getRetailSalesData({ skip, take, searches });
      setGridData(data);
    } catch (err) {
      console.error('DuckDB query failed:', err);
    }
  };
  useEffect(() => {
      void loadData(0, 20, [])
  }, []);
  
  const handleDataStateChange = (
    state: DataStateChangeEventArgs
) => {
    const skip = state.skip ?? 0;
    const take = state.take ?? 20;
    const searches = (state.search ?? []) as GridSearch[];

    void loadData(skip, take, searches);
};
  return (
      <div>
          <GridComponent dataSource={gridData} allowPaging={true} pageSettings={{ pageSize: 20 }} toolbar={['Search']} dataStateChange={handleDataStateChange} height={450}>
              <ColumnsDirective>
                  <ColumnDirective
                      field="TransactionID" headerText="Transaction ID" width="130"
                      type="number" textAlign="Right" isPrimaryKey={true}
                      validationRules={{ required: true, number: true, min: 1 }}
                  />
                  <ColumnDirective
                      field="CustomerName" headerText="Customer Name" width="140"
                      validationRules={{ required: true }}
                  />
                  {/* Add the remaining columns as needed. */}
              </ColumnsDirective>
              <Inject services={[Page, Toolbar, Search]} />
          </GridComponent>
      </div>
  );
}

export default App;

{% endraw %}
{% endhighlight %}
{% highlight ts tabtitle="duckdb.ts" %}
{% raw %}

// Existing duckDB code
...
...
export type RetailSalesQuery = {
    skip?: number;
    take?: number;
    searches?: GridSearch[];
};

export type GridSearch = {
    fields?: string[];
    key?: string;
    operator?: string;
    ignoreCase?: boolean;
};

function toSqlValue(value: unknown, field?: string): string {
    if (value === null || value === undefined) {
        return 'NULL';
    }

    if (
        field === 'OrderDate' &&
        (value instanceof Date || typeof value === 'string' || typeof value === 'number')
    ) {
        if (typeof value === 'string') {
            const datePrefix = value.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
            if (datePrefix) {
                return `'${datePrefix}'`;
            }
        }

        const date = value instanceof Date ? value : new Date(value);
        if (Number.isNaN(date.getTime())) {
            throw new Error('Invalid date filter value.');
        }

        return `'${date.toISOString().slice(0, 10)}'`;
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

export async function getRetailSalesData(
    query: RetailSalesQuery = {}
) {
    await initializeRetailSalesTable();

    const {
        skip = 0,
        take = 20,
        searches = [],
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

    const searchCondition = buildSearchCondition(searches, allowedColumns);
    const whereClause = searchCondition ? `WHERE ${searchCondition}` : '';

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
{% endraw %}
{% endhighlight %}
{% endtabs %}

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

CRUD operations allow adding, editing, and deleting records in DuckDB-Wasm using SQL `INSERT`, `UPDATE`, and `DELETE` statements. The [dataSourceChanged](https://ej2.syncfusion.com/react/documentation/api/grid/index-default#datasourcechanged) event handles these operations and refreshes the grid after saving changes.

**Instructions:**

1. Enable CRUD operations using the `editSettings` property, add the `Add`, `Edit`, `Delete`, `Update`, and `Cancel` toolbar items, and inject the `Edit` and `Toolbar` services in **src/App.tsx**.
2. Add the `addRetailRecord`, `updateRetailRecord`, and `deleteRetailRecord` functions to **src/duckdb.ts** to perform the corresponding SQL operations.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% raw %}

import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Edit, Toolbar } from '@syncfusion/ej2-react-grids';
import type { DataStateChangeEventArgs, DataSourceChangedEventArgs } from '@syncfusion/ej2-react-grids';
import { useEffect, useState, useRef } from 'react';
import { getRetailSalesData, updateRetailRecord, type RetailRecord, deleteRetailRecord, addRetailRecord, type RetailBatchChanges, saveRetailBatchChanges } from './duckdb';

type RetailGridData = {
  result: Record<string, unknown>[];
  count: number;
};

function App() {

  const [gridData, setGridData] = useState<RetailGridData>({
    result: [],
    count: 0
  });
  const loadData = async (skip: number, take: number) => {
    try {
      const data = await getRetailSalesData({ skip, take });
      setGridData(data);
    } catch (err) {
      console.error('DuckDB query failed:', err);
    }
  };
  useEffect(() => {
      void loadData(0,20);
  }, []);
  
const handleDataStateChange = (
    state: DataStateChangeEventArgs
) => {
    const skip = state.skip ?? 0;
    const take = state.take ?? 20;

    void loadData(skip, take);
};

const pendingBatchSave = useRef<Promise<void> | null>(null);

const handleDataSourceChanged = (event: DataSourceChangedEventArgs) => {
        const state = event as DataSourceChangedEventArgs & {
            action?: string;
            changes?: RetailBatchChanges;
            promise?: Promise<unknown>;
            state?: DataStateChangeEventArgs;
            endEdit?: () => void;
            cancelEdit?: () => void;
        };

        if (state.requestType === 'batchsave') {
            if (state.changes) {
                const savePromise = saveRetailBatchChanges(state.changes);
                pendingBatchSave.current = savePromise;

                void savePromise
                    .then(() => state.endEdit?.())
                    .catch((error: unknown) => {
                        console.error('DuckDB batch save failed:', error);
                        state.cancelEdit?.();
                    })
                    .finally(() => {
                        if (pendingBatchSave.current === savePromise) {
                            pendingBatchSave.current = null;
                        }
                    });

                return;
            }

            if (!state.promise || !state.state) {
                console.error('Batch refresh did not provide a query state.');
                state.cancelEdit?.();
                return;
            }

            void (async () => {
                try {
                    await pendingBatchSave.current;

                    await loadData(
                        state.state?.skip ?? 0,
                        state.state?.take ?? 20
                    );

                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB batch refresh failed:', error);
                    state.cancelEdit?.();
                }
            })();
            return;
        }

        if (state.requestType === 'save' && state.action === 'add') {
            void (async () => {
                try {
                    const record = state.data as RetailRecord;

                    const newRecord = {
                        ...record,
                        TotalAmount:
                            Number(record.Quantity) *
                            Number(record.UnitPrice)
                    };

                    await addRetailRecord(newRecord);

                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB Add Failed:', error);
                    state.cancelEdit?.();
                }
            })();

            return;
        }

        if (state.requestType === 'delete') {
            void (async () => {
                try {
                    const records = Array.isArray(state.data)
                        ? state.data as RetailRecord[]
                        : [state.data as RetailRecord];

                    await Promise.all(records.map(record =>
                        deleteRetailRecord(Number(record.TransactionID))
                    ));

                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB Delete Failed:', error);
                    state.cancelEdit?.();
                }
            })();

            return;
        }

        if (state.requestType === 'save' && state.action === 'edit') {
            void (async () => {
                try {
                    await updateRetailRecord(state.data as RetailRecord);
                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB update failed:', error);
                    state.cancelEdit?.();
                }
            })();
        }
    };
  return (
      <div>
          <GridComponent dataSource={gridData} allowPaging={true} pageSettings={{ pageSize: 20 }} editSettings={{ allowAdding: true, allowEditing: true, allowDeleting: true }}
                toolbar={[ 'Add', 'Edit', 'Delete', 'Update', 'Cancel' ]} dataStateChange={handleDataStateChange} dataSourceChanged={handleDataSourceChanged} height={450}>
              <ColumnsDirective>
                  <ColumnDirective
                      field="TransactionID" headerText="Transaction ID" width="130"
                      type="number" textAlign="Right" isPrimaryKey={true}
                      validationRules={{ required: true, number: true, min: 1 }}
                  />
                  <ColumnDirective
                      field="CustomerName" headerText="Customer Name" width="140"
                      validationRules={{ required: true }}
                  />
                  {/* Add the remaining columns as needed. */}
              </ColumnsDirective>
              <Inject services={[Page, Edit, Toolbar]} />
          </GridComponent>
      </div>
  );
}

export default App;

{% endraw %}
{% endhighlight %}
{% highlight ts tabtitle="duckdb.ts" %}
{% raw %}

// Existing duckDB code
...
...
export type RetailSalesQuery = {
    skip?: number;
    take?: number;
};

export async function getRetailSalesData(
    query: RetailSalesQuery = {}
) {
    await initializeRetailSalesTable();

    const {
        skip = 0,
        take = 20,
    } = query;

    const safeSkip = Number.isFinite(skip)
        ? Math.max(0, Math.floor(skip))
        : 0;

    const safeTake = Number.isFinite(take)
        ? Math.min(100, Math.max(1, Math.floor(take)))
        : 20;

    const records = await executeQuery(`
    SELECT *
    FROM retail_sales
    LIMIT ${safeTake}
    OFFSET ${safeSkip}
`);

    const countResult = await executeQuery(`
        SELECT COUNT(*) AS TotalRecords
        FROM retail_sales
    `);

    return {
        result: records,
        count: Number(countResult[0].TotalRecords)
    };
}

export type RetailRecord = {
    State: any;
    Country: any;
    CustomerName: any;
    CustomerID: any;
    TransactionID: number;
    OrderDate: string | number | Date;
    StoreID: number;
    StoreLocation: string;
    ProductID: number;
    ProductName: string;
    Category: string;
    Quantity: number;
    UnitPrice: number;
    TotalAmount: number;
    PaymentMethod: string;
    OrderStatus: string;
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
                CustomerName,
                OrderDate,
                Country,
                ProductName,
                Category,
                Quantity,
                UnitPrice,
                TotalAmount,
                PaymentMethod,
                OrderStatus
            )
            VALUES (
                ?, ?, CAST(? AS DATE), ?, ?, ?, ?, ?, ?, ?, ?
            )
        `);

        try {
            const transactionId = Number(record.TransactionID);
            const quantity = Number(record.Quantity);
            const unitPrice = Number(record.UnitPrice);

            if (
                !Number.isFinite(transactionId) ||
                !Number.isFinite(quantity) ||
                !Number.isFinite(unitPrice)
            ) {
                throw new Error(
                    'Transaction ID, quantity, and unit price must be valid numbers.'
                );
            }

            await statement.query(
                transactionId,
                record.CustomerName,
                formatRetailDateForSql(record.OrderDate),
                record.Country,
                record.ProductName,
                record.Category,
                quantity,
                unitPrice,
                quantity * unitPrice,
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
                CustomerName = ?,
                Country = ?,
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
                record.CustomerName,
                record.Country,
                record.ProductName,
                record.Category,
                record.Quantity,
                record.UnitPrice,
                record.Quantity * record.UnitPrice,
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

export type RetailBatchChanges = {
    addedRecords: RetailRecord[];
    changedRecords: RetailRecord[];
    deletedRecords: RetailRecord[];
};

export async function saveRetailBatchChanges(
    changes: RetailBatchChanges
): Promise<void> {
    await initializeRetailSalesTable();

    const database = await getDatabase();
    const connection = await database.connect();

    let transactionStarted = false;

    try {
        await connection.query('BEGIN TRANSACTION');
        transactionStarted = true;

        for (const record of changes.deletedRecords) {
            const statement = await connection.prepare(`
                DELETE FROM retail_sales
                WHERE TransactionID = ?
            `);

            try {
                await statement.query(record.TransactionID);
            } finally {
                await statement.close();
            }
        }

        for (const record of changes.changedRecords) {
            const statement = await connection.prepare(`
                UPDATE retail_sales
                SET
                    OrderDate = CAST(? AS DATE),
                    CustomerID = ?,
                    CustomerName = ?,
                    StoreID = ?,
                    Country = ?,
                    State = ?,
                    StoreLocation = ?,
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
                    record.CustomerID,
                    record.CustomerName,
                    record.StoreID,
                    record.Country,
                    record.State,
                    record.StoreLocation,
                    record.ProductID,
                    record.ProductName,
                    record.Category,
                    record.Quantity,
                    record.UnitPrice,
                    record.Quantity * record.UnitPrice,
                    record.PaymentMethod,
                    record.OrderStatus,
                    record.TransactionID
                );
            } finally {
                await statement.close();
            }
        }

        for (const record of changes.addedRecords) {
            const statement = await connection.prepare(`
                INSERT INTO retail_sales (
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
                    UnitPrice,
                    TotalAmount,
                    PaymentMethod,
                    OrderStatus
                )
                VALUES (
                    ?, CAST(? AS DATE), ?, ?, ?, ?, ?, ?,
                    ?, ?, ?, ?, ?, ?, ?, ?
                )
            `);

            try {
                await statement.query(
                    record.TransactionID,
                    formatRetailDateForSql(record.OrderDate),
                    record.CustomerID ?? null,
                    record.CustomerName,
                    record.StoreID ?? null,
                    record.Country ?? null,
                    record.State ?? null,
                    record.StoreLocation ?? null,
                    record.ProductID ?? null,
                    record.ProductName,
                    record.Category,
                    record.Quantity,
                    record.UnitPrice,
                    record.Quantity * record.UnitPrice,
                    record.PaymentMethod,
                    record.OrderStatus
                );
            } finally {
                await statement.close();
            }
        }

        await connection.query('COMMIT');
        transactionStarted = false;

        console.log('DuckDB batch changes saved successfully');

    } catch (error) {
        if (transactionStarted) {
            try {
                await connection.query('ROLLBACK');
            } catch (rollbackError) {
                console.error('DuckDB rollback failed:', rollbackError);
            }
        }

        throw error;

    } finally {
        await connection.close();
    }
}

{% endraw %}
{% endhighlight %}
{% endtabs %}

To perform multiple CRUD operations together, set `editSettings.mode` to `Batch`. The `saveRetailBatchChanges` function processes added, edited, and deleted records within a single DuckDB transaction.

> Changes are stored in the in-memory DuckDB table, not in **retail_sales.parquet**, and are lost when the page reloads.

### Step 8: Complete Data Grid implementation

The following code combines paging, sorting, filtering, searching, and CRUD operations using DuckDB-Wasm. Update **src/App.tsx** and **src/duckdb.ts** with the complete implementation.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% raw %}

import { useEffect, useRef, useState } from 'react';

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
    Search,
} from '@syncfusion/ej2-react-grids';

import type {
    DataSourceChangedEventArgs,
    DataStateChangeEventArgs
} from '@syncfusion/ej2-react-grids';

import {
    addRetailRecord,
    deleteRetailRecord,
    getRetailSalesData,
    saveRetailBatchChanges,
    updateRetailRecord,
    type GridFilter,
    type GridSearch,
    type GridSort,
    type RetailBatchChanges,
    type RetailRecord
} from './duckdb';

type RetailGridData = {
    result: Record<string, unknown>[];
    count: number;
    revision: number;
};

function App() {
    const [gridData, setGridData] = useState<RetailGridData>({
        result: [],
        count: 0,
        revision: 0
    });
    const dataRevision = useRef(0);

    const loadData = async (
        skip = 0,
        take = 20,
        sorted: GridSort[] = [],
        filters: GridFilter[] = [],
        searches: GridSearch[] = []
    ) => {
        const data = await getRetailSalesData({
            skip,
            take,
            sorted,
            filters,
            searches
        });

        // Syncfusion compares this datasource deeply; bumping revision also settles
        // requests whose result is identical to the currently displayed page.
        setGridData({ ...data, revision: ++dataRevision.current });
    };

    const pendingBatchSave = useRef<Promise<void> | null>(null);

    useEffect(() => {
        void loadData(0, 20).catch((error: unknown) => {
            console.error('DuckDB query failed:', error);
        });
    }, []);

    const handleDataStateChange = (
        state: DataStateChangeEventArgs
    ) => {
        const skip = state.skip ?? 0;
        const take = state.take ?? 20;
        const sorted = (state.sorted ?? []) as GridSort[];
        const filters = (state.where ?? []) as GridFilter[];
        const searches = (state.search ?? []) as GridSearch[];
        void loadData(skip, take, sorted, filters, searches)
            .catch((error: unknown) => {
                console.error('DuckDB query failed:', error);
            });
    };

    const handleDataSourceChanged = (event: DataSourceChangedEventArgs) => {
        const state = event as DataSourceChangedEventArgs & {
            action?: string;
            changes?: RetailBatchChanges;
            promise?: Promise<unknown>;
            state?: DataStateChangeEventArgs;
            endEdit?: () => void;
            cancelEdit?: () => void;
        };

        if (state.requestType === 'batchsave') {
            if (state.changes) {
                const savePromise = saveRetailBatchChanges(state.changes);
                pendingBatchSave.current = savePromise;

                void savePromise
                    .then(() => state.endEdit?.())
                    .catch((error: unknown) => {
                        console.error('DuckDB batch save failed:', error);
                        state.cancelEdit?.();
                    })
                    .finally(() => {
                        if (pendingBatchSave.current === savePromise) {
                            pendingBatchSave.current = null;
                        }
                    });

                return;
            }

            if (!state.promise || !state.state) {
                console.error('Batch refresh did not provide a query state.');
                state.cancelEdit?.();
                return;
            }

            void (async () => {
                try {
                    await pendingBatchSave.current;

                    await loadData(
                        state.state?.skip ?? 0,
                        state.state?.take ?? 20,
                        (state.state?.sorted ?? []) as GridSort[],
                        (state.state?.where ?? []) as GridFilter[],
                        (state.state?.search ?? []) as GridSearch[]
                    );

                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB batch refresh failed:', error);
                    state.cancelEdit?.();
                }
            })();
            return;
        }

        if (state.requestType === 'save' && state.action === 'add') {
            void (async () => {
                try {
                    const record = state.data as RetailRecord;

                    const newRecord = {
                        ...record,
                        TotalAmount:
                            Number(record.Quantity) *
                            Number(record.UnitPrice)
                    };

                    await addRetailRecord(newRecord);

                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB Add Failed:', error);
                    state.cancelEdit?.();
                }
            })();

            return;
        }

        if (state.requestType === 'delete') {
            void (async () => {
                try {
                    const records = Array.isArray(state.data)
                        ? state.data as RetailRecord[]
                        : [state.data as RetailRecord];

                    await Promise.all(records.map(record =>
                        deleteRetailRecord(Number(record.TransactionID))
                    ));

                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB Delete Failed:', error);
                    state.cancelEdit?.();
                }
            })();

            return;
        }

        if (state.requestType === 'save' && state.action === 'edit') {
            void (async () => {
                try {
                    await updateRetailRecord(state.data as RetailRecord);
                    state.endEdit?.();

                } catch (error) {
                    console.error('DuckDB update failed:', error);
                    state.cancelEdit?.();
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
                        width="130"
                        type="number"
                        textAlign="Right"
                        isPrimaryKey={true}
                        validationRules={{ required: true, number: true, min: 1 }}
                    />

                    <ColumnDirective
                        field="CustomerName"
                        headerText="Customer Name"
                        width="140"
                        validationRules={{ required: true }}
                    />

                    <ColumnDirective
                        field="OrderDate"
                        headerText="Order Date"
                        format="yyyy-MM-dd"
                        editType="datepickeredit"
                        validationRules={{ required: true }}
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
                        width="140"  
                        validationRules={{ required: true }}                      
                    />

                    <ColumnDirective
                        field="Category"
                        headerText="Category"
                        width="140"                        
                    />

                    <ColumnDirective
                        field="Quantity"
                        headerText="Quantity"
                        width="90"
                        type="number"
                        textAlign="Right"
                        editType='numericedit'
                    />

                    <ColumnDirective
                        field="UnitPrice"
                        headerText="Unit Price"
                        width="120"
                        textAlign="Right"
                        format="C2"
                        editType='numericedit'
                    />

                    <ColumnDirective
                        field="TotalAmount"
                        headerText="Total Amount"
                        width="140"
                        textAlign="Right"
                        format="C2"
                        editType='numericedit'
                        validationRules={{ required: true, number: true, min: 0 }}
                    />

                    <ColumnDirective
                        field="PaymentMethod"
                        headerText="Payment Method"
                        width="140"   
                        validationRules={{ required: true }}                     
                    />

                    <ColumnDirective
                        field="OrderStatus"
                        headerText="Status"
                        width="120"
                    />
                </ColumnsDirective>

                <Inject services={[Page, Sort, Filter, Toolbar, Edit, Search]} />
            </GridComponent>
        </div>
    );
}

export default App;

{% endraw %}
{% endhighlight %}
{% highlight ts tabtitle="duckdb.ts" %}
{% raw %}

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

export type GridFilter = {
    field?: string;
    operator?: string;
    value?: unknown;
    predicate?: string;
    condition?: string;
    isComplex?: boolean;
    predicates?: GridFilter[];
};

export type GridSort = {
    name?: string;
    direction?: string;
};

export type RetailSalesQuery = {
    skip?: number;
    take?: number;
    sorted?: GridSort[];
    filters?: GridFilter[];
    searches?: GridSearch[];
};

function toSqlValue(value: unknown, field?: string): string {
    if (value === null || value === undefined) {
        return 'NULL';
    }

    if (
        field === 'OrderDate' &&
        (value instanceof Date || typeof value === 'string' || typeof value === 'number')
    ) {
        if (typeof value === 'string') {
            const datePrefix = value.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
            if (datePrefix) {
                return `'${datePrefix}'`;
            }
        }

        const date = value instanceof Date ? value : new Date(value);
        if (Number.isNaN(date.getTime())) {
            throw new Error('Invalid date filter value.');
        }

        return `'${date.toISOString().slice(0, 10)}'`;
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

        const sqlValue = filter.field === 'OrderDate'
            ? `CAST(${value} AS DATE)`
            : value;
        const comparisonColumn = filter.field === 'OrderDate'
            ? `CAST(${column} AS VARCHAR)`
            : column;

        switch (operator) {
            case 'equal':
                return `${column} = ${sqlValue}`;

            case 'notequal':
                return `${column} <> ${sqlValue}`;

            case 'greaterthan':
                return `${column} > ${sqlValue}`;

            case 'greaterthanorequal':
                return `${column} >= ${sqlValue}`;

            case 'lessthan':
                return `${column} < ${sqlValue}`;

            case 'lessthanorequal':
                return `${column} <= ${sqlValue}`;

            case 'contains':
                return `${comparisonColumn} ILIKE '%' || ${value} || '%'`;

            case 'startswith':
                return `${comparisonColumn} ILIKE ${value} || '%'`;

            case 'endswith':
                return `${comparisonColumn} ILIKE '%' || ${value}`;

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

            const column = sort.name === 'TransactionID'
                ? 'CAST("TransactionID" AS BIGINT)'
                : `"${sort.name}"`;

            return {
                name: sort.name,
                sql: `${column} ${direction === 'descending' ? 'DESC' : 'ASC'}`
            };
        });

    if (!orderColumns.some(sort => sort.name === 'TransactionID')) {
        orderColumns.push({
            name: 'TransactionID',
            sql: 'CAST("TransactionID" AS BIGINT) ASC'
        });
    }

    const orderBy = `ORDER BY ${orderColumns.map(sort => sort.sql).join(', ')}`;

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

// CRUD

export type RetailRecord = {
    State: any;
    Country: any;
    CustomerName: any;
    CustomerID: any;
    TransactionID: number;
    OrderDate: string | number | Date;
    StoreID: number;
    StoreLocation: string;
    ProductID: number;
    ProductName: string;
    Category: string;
    Quantity: number;
    UnitPrice: number;
    TotalAmount: number;
    PaymentMethod: string;
    OrderStatus: string;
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
                CustomerName,
                OrderDate,
                Country,
                ProductName,
                Category,
                Quantity,
                UnitPrice,
                TotalAmount,
                PaymentMethod,
                OrderStatus
            )
            VALUES (
                ?, ?, CAST(? AS DATE), ?, ?, ?, ?, ?, ?, ?, ?
            )
        `);

        try {
            const transactionId = Number(record.TransactionID);
            const quantity = Number(record.Quantity);
            const unitPrice = Number(record.UnitPrice);

            if (
                !Number.isFinite(transactionId) ||
                !Number.isFinite(quantity) ||
                !Number.isFinite(unitPrice)
            ) {
                throw new Error(
                    'Transaction ID, quantity, and unit price must be valid numbers.'
                );
            }

            await statement.query(
                transactionId,
                record.CustomerName,
                formatRetailDateForSql(record.OrderDate),
                record.Country,
                record.ProductName,
                record.Category,
                quantity,
                unitPrice,
                quantity * unitPrice,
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
                CustomerName = ?,
                Country = ?,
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
            const quantity = Number(record.Quantity);
            const unitPrice = Number(record.UnitPrice);

            if (!Number.isFinite(quantity) || !Number.isFinite(unitPrice)) {
                throw new Error('Quantity and unit price must be valid numbers.');
            }

            await statement.query(
                formatRetailDateForSql(record.OrderDate),
                record.CustomerName,
                record.Country,
                record.ProductName,
                record.Category,
                quantity,
                unitPrice,
                quantity * unitPrice,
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

export type RetailBatchChanges = {
    addedRecords: RetailRecord[];
    changedRecords: RetailRecord[];
    deletedRecords: RetailRecord[];
};



export async function saveRetailBatchChanges(
    changes: RetailBatchChanges
): Promise<void> {
    await initializeRetailSalesTable();

    const database = await getDatabase();
    const connection = await database.connect();

    let transactionStarted = false;

    try {
        await connection.query('BEGIN TRANSACTION');
        transactionStarted = true;

        // DELETE
        for (const record of changes.deletedRecords) {
            const statement = await connection.prepare(`
                DELETE FROM retail_sales
                WHERE TransactionID = ?
            `);

            try {
                await statement.query(record.TransactionID);
            } finally {
                await statement.close();
            }
        }

        // UPDATE
        for (const record of changes.changedRecords) {
            const statement = await connection.prepare(`
                UPDATE retail_sales
                SET
                    OrderDate = CAST(? AS DATE),
                    CustomerID = ?,
                    CustomerName = ?,
                    StoreID = ?,
                    Country = ?,
                    State = ?,
                    StoreLocation = ?,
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
                    record.CustomerID,
                    record.CustomerName,
                    record.StoreID,
                    record.Country,
                    record.State,
                    record.StoreLocation,
                    record.ProductID,
                    record.ProductName,
                    record.Category,
                    record.Quantity,
                    record.UnitPrice,
                    record.Quantity * record.UnitPrice,
                    record.PaymentMethod,
                    record.OrderStatus,
                    record.TransactionID
                );
            } finally {
                await statement.close();
            }
        }

        // INSERT
        for (const record of changes.addedRecords) {
            const statement = await connection.prepare(`
                INSERT INTO retail_sales (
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
                    UnitPrice,
                    TotalAmount,
                    PaymentMethod,
                    OrderStatus
                )
                VALUES (
                    ?, CAST(? AS DATE), ?, ?, ?, ?, ?, ?,
                    ?, ?, ?, ?, ?, ?, ?, ?
                )
            `);

            try {
                await statement.query(
                    record.TransactionID,
                    formatRetailDateForSql(record.OrderDate),
                    record.CustomerID ?? null,
                    record.CustomerName,
                    record.StoreID ?? null,
                    record.Country ?? null,
                    record.State ?? null,
                    record.StoreLocation ?? null,
                    record.ProductID ?? null,
                    record.ProductName,
                    record.Category,
                    record.Quantity,
                    record.UnitPrice,
                    record.Quantity * record.UnitPrice,
                    record.PaymentMethod,
                    record.OrderStatus
                );
            } finally {
                await statement.close();
            }
        }

        await connection.query('COMMIT');
        transactionStarted = false;

        console.log('DuckDB batch changes saved successfully');

    } catch (error) {
        if (transactionStarted) {
            try {
                await connection.query('ROLLBACK');
            } catch (rollbackError) {
                console.error('DuckDB rollback failed:', rollbackError);
            }
        }

        throw error;

    } finally {
        await connection.close();
    }
}
{% endraw %}
{% endhighlight %}
{% endtabs %}

## Running the application

Follow these steps to run and verify the DuckDB-Wasm integration.

**Step 1: Install the dependencies:**

Run the following command in the project directory:

```bash
npm install
```

**Step 2: Start the application:**

Run the following command to start the Vite development server:

```bash
npm run dev
```

**Step 3: Open the application:**

Open the local URL displayed in the terminal to view the React Data Grid.

**Step 4: Verify the grid operations**

- **Data loading**: Verify that the grid displays retail sales records from DuckDB.
- **Paging**: Navigate between pages to retrieve different records.
- **Sorting**: Click column headers to sort records in ascending or descending order.
- **Filtering**: Apply column filters to display matching records.
- **Searching**: Use the toolbar search box to find matching records.
- **CRUD operations**: Add, edit, and delete records using the grid toolbar.
- **Batch editing**: When Batch mode is enabled, modify multiple records and select **Update** to save the changes.

> Changes are stored in the in-memory DuckDB table and are lost when the application reloads. The original Parquet file remains unchanged.

## Complete sample repository

A complete, working sample implementation is available in the GitHub repository.

The application now provides a complete retail sales workflow using the React Data Grid with browser-based DuckDB processing of Parquet data.

## See also

- [Data binding](../data-binding/data-binding)
- [DuckDB-Wasm](https://duckdb.org/docs/api/wasm/overview)
