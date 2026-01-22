import Greeting from './components/Greeting';
import Counter from './components/Counter';
import './index.css';

function App() {
  return (
    <div className="container">
      <h1 className="title">React + TypeScript</h1>

      {/* Rendering the Greeting Component */}
      <Greeting name="Developer" />

      {/* Rendering the Counter Component */}
      <Counter />

      <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.875rem', marginTop: '1rem' }}>
        Converted from JS to TS successfully
      </div>
    </div>
  );
}

export default App;
