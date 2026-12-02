import {
    ColumnDirective,
    ColumnsDirective,
    GridComponent
} from '@syncfusion/ej2-react-grids';
import {
    Inject,
    Highlight
} from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

class App extends React.Component<{}, {}> {

    private grid: GridComponent | null = null;

    private flashRows = (): void => {
        if (!this.grid) {
            return;
        }

        const rows: number[] = this.grid.getSelectedRowIndexes();

        if (rows.length) {
            this.grid.flashCells({ rowNodes: rows });
        }
    };

    private flashColumn = (): void => {
        if (this.grid) {
            this.grid.flashCells({ columns: ['Exposure'] });
        }
    };

    private flashCells = (): void => {
        if (this.grid) {
            this.grid.flashCells({
                rowNodes: [0, 2],
                columns: ['Rating', 'Exposure']
            });
        }
    };

    public render() {
        return (
            <div>
                <div className="controls">
                    <button
                        className="e-btn"
                        onClick={this.flashRows}
                    >
                        Flash selected row
                    </button>

                    <button
                        className="e-btn"
                        onClick={this.flashColumn}
                    >
                        Flash Exposure column
                    </button>

                    <button
                        className="e-btn"
                        onClick={this.flashCells}
                    >
                        Flash cells
                    </button>
                </div>

                <GridComponent
                    id="Grid"
                    ref={(g) => (this.grid = g)}
                    dataSource={data}
                    height={300}
                    enableHighlightOnDataChange={true}
                >
                    <ColumnsDirective>
                        <ColumnDirective
                            field="Account"
                            headerText="Account"
                            width="110"
                            isPrimaryKey={true}
                        />
                        <ColumnDirective
                            field="Desk"
                            headerText="Desk"
                            width="150"
                        />
                        <ColumnDirective
                            field="Rating"
                            headerText="Rating"
                            width="100"
                        />
                        <ColumnDirective
                            field="Exposure"
                            headerText="Exposure"
                            width="140"
                            format="C0"
                            textAlign="Right"
                        />
                        <ColumnDirective
                            field="Risk"
                            headerText="Risk level"
                            width="110"
                        />
                    </ColumnsDirective>

                    <Inject services={[Highlight]} />
                </GridComponent>
            </div>
        );
    }
}

export default App;