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

class App extends React.Component<{}, {
    color: string;
    flash: number;
    fade: number;
}> {

    private grid: GridComponent | null = null;

    constructor(props: {}) {
        super(props);

        this.state = {
            color: '#ffb347',
            flash: 500,
            fade: 1000
        };
    }

    private applySettings = (): void => {
        if (this.grid) {
            this.grid.highlightSettings.color = this.state.color;
            this.grid.highlightSettings.flashDuration = this.state.flash;
            this.grid.highlightSettings.fadeDuration = this.state.fade;
        }
    };

    private updatePrices = (): void => {
        const symbols: string[] = ['AAPL', 'NVDA', 'TSLA'];

        symbols.forEach((symbol: string) => {
            if (this.grid) {
                this.grid.setCellValue(
                    symbol,
                    'Price',
                    +(100 + Math.random() * 150).toFixed(2)
                );
            }
        });
    };

    public render() {
        return (
            <div>
                <div className="controls">
                    <label>
                        Color
                        <input
                            type="color"
                            value={this.state.color}
                            onChange={(e) =>
                                this.setState({ color: e.target.value })
                            }
                        />
                    </label>

                    <label>
                        Flash duration (ms)
                        <input
                            type="number"
                            value={this.state.flash}
                            min={0}
                            step={100}
                            onChange={(e) =>
                                this.setState({ flash: Number(e.target.value) })
                            }
                        />
                    </label>

                    <label>
                        Fade duration (ms)
                        <input
                            type="number"
                            value={this.state.fade}
                            min={0}
                            step={100}
                            onChange={(e) =>
                                this.setState({ fade: Number(e.target.value) })
                            }
                        />
                    </label>

                    <button
                        className="e-btn"
                        onClick={this.applySettings}
                    >
                        Apply settings
                    </button>

                    <button
                        className="e-btn"
                        onClick={this.updatePrices}
                    >
                        Update prices
                    </button>
                </div>

                <GridComponent
                    id="Grid"
                    ref={(g) => (this.grid = g)}
                    dataSource={data}
                    height={300}
                    enableHighlightOnDataChange={true}
                    highlightSettings={{
                        color: '#ffb347',
                        flashDuration: 500,
                        fadeDuration: 1000
                    }}
                >
                    <ColumnsDirective>
                        <ColumnDirective
                            field="Symbol"
                            headerText="Symbol"
                            width="110"
                            isPrimaryKey={true}
                        />
                        <ColumnDirective
                            field="Company"
                            headerText="Company"
                            width="180"
                        />
                        <ColumnDirective
                            field="Price"
                            headerText="Price"
                            width="120"
                            format="C2"
                            textAlign="Right"
                        />
                        <ColumnDirective
                            field="Volume"
                            headerText="Volume"
                            width="140"
                            format="N0"
                            textAlign="Right"
                        />
                    </ColumnsDirective>

                    <Inject services={[Highlight]} />
                </GridComponent>
            </div>
        );
    }
}

export default App;