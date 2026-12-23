import Header from './layout/Header/Header';
import Footer from './layout/Footer/Footer';
import CreateAccount from './features/create-account/CreateAccount';

function App() {
  return (
    <>
      <Header />
      <main className="app-main">
        <CreateAccount />
      </main>
      <Footer />
    </>
  );
}

export default App;