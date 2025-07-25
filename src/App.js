import logo from './logo.svg';
import './App.css';
import TopBar from './component/topbar';
import HeadingNgang from './component/heading';
import Footer from './component/footer';

function App() {
      return (
            <div className="App">
                  <TopBar />
                  <HeadingNgang />
                  <header className="App-header">
                        <img src={logo} className="App-logo" alt="logo" />
                        <p>
                              Edit <code>src/App.js</code> and save to reload.
                        </p>
                        <a
                              className="App-link"
                              href="https://reactjs.org"
                              target="_blank"
                              rel="noopener noreferrer"
                        >
                              Learn React
                        </a>
                  </header>
                  <Footer />
            </div>
      );
}

export default App;
