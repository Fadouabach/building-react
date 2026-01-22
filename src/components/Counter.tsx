import { Component } from 'react';

interface CounterState {
    count: number;
}

class Counter extends Component<{}, CounterState> {
    state: CounterState = {
        count: 0
    };

    increment = (): void => {
        this.setState((prevState) => ({
            count: prevState.count + 1
        }));
    };

    render() {
        return (
            <div className="card counter">
                <p className="label">Current Counter Value</p>
                <div className="display">{this.state.count}</div>
                <button className="btn-primary" onClick={this.increment}>
                    Increment Count
                </button>
            </div>
        );
    }
}

export default Counter;
