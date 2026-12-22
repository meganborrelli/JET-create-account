
import './CreateAccount.scss';
import CreateAccountForm from './CreateAccountForm';

function CreateAccount() {
  return (
    <>
      <p className="existing-customer">
        Already have an account? <a href="#sign-in">Sign In</a>
      </p>

      <CreateAccountForm />
    
      <p className="form-disclaimer">
        By creating an account you agree to our{' '}
        <a href="#terms-and-conditions">Terms and Conditions</a>
        {' '}and to our{' '}
        <a href="#points-collection-terms">Points Collection Terms and Conditions</a>.
        {' '}Please read our{' '}
        <a href="#privacy-statement">Privacy Statement</a>
        {' '}and{' '}
        <a href="#cookie-policy">Cookie Policy</a>.
      </p>
    </>
  );
}

export default CreateAccount;
