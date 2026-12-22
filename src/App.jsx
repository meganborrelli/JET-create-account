
import Header from './layout/Header/Header';
import Footer from './layout/Footer/Footer';
import CreateAccount from './features/create-account/CreateAccount';
import './App.scss';

function App() {
  return (
    <>
      <Header />

      <main className="app-main">
        <section className="app-create-account">

          <div className="app-create-account__mobile-image">
            <img
              src="/assets/images/image-narrow.png"
              alt=""
            />
          </div>

          <div className="app-create-account__content">
            <h1>Create Account</h1>
            <CreateAccount />
          </div>

          <div className="app-create-account__desktop-image">
            <img
              src="/assets/images/food.png"
              alt=""
            />
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
