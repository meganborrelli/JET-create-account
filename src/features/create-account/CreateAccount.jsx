import './CreateAccount.scss';
import CreateAccountForm from './create-account-form/CreateAccountForm';

function CreateAccount() {
  return (
    <div className="create-account">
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
  );
}

export default CreateAccount;
