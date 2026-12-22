import Header from './layout/Header/Header';
import Footer from './layout/Footer/Footer';
import CreateAccountForm from './components/CreateAccountForm/CreateAccountForm';
import './App.scss';

function App() {
  return (
    <>
      <Header />

      <main>
        <section className="create-account-section">

          <div className="mobile-food-image">
            <img
              src="/assets/images/image-narrow.png"
              alt=""
            />
          </div>

          <div id="center">
            <h1>Create Account</h1>
            <CreateAccountForm />
          </div>

          <div className="desktop-food-image">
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