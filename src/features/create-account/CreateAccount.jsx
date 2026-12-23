
import CreateAccountForm from './create-account-form/CreateAccountForm';
import './CreateAccount.scss';

function CreateAccount() {
  return (
    <section className="create-account">
      <div className="create-account__content">
        <h1>Create Account</h1>

        <div className="create-account__mobile-image">
          <img
            src="/assets/images/image-narrow.png"
            alt=""
          />
        </div>

        <p className="create-account__existing-customer">
          Already have an account? <a href="#sign-in">Sign In</a>
        </p>

        <CreateAccountForm />

        <p className="create-account__disclaimer">
          By creating an account you agree to our{' '}
          <a href="#terms-and-conditions">Terms and Conditions</a>
          {' '}and to our{' '}
          <a href="#points-collection-terms">
            Points Collection Terms and Conditions
          </a>.
          {' '}Please read our{' '}
          <a href="#privacy-statement">Privacy Statement</a>
          {' '}and{' '}
          <a href="#cookie-policy">Cookie Policy</a>.
        </p>
      </div>

      <div className="create-account__desktop-image">
        <img
          src="/assets/images/food.png"
          alt=""
        />
      </div>
    </section>
  );
}

export default CreateAccount;
