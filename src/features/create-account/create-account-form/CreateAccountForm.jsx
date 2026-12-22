
import { useState } from 'react';
import './CreateAccountForm.scss';

function CreateAccountForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your name';
    }

    if (!email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Please enter a password';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (validateForm()) {
      console.log('Form submitted successfully');
    }
  };

  return (
    <form className="create-account-form" onSubmit={handleSubmit}>
      <div className="create-account-form__field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <span id="name-error" className="create-account-form__error">
            {errors.name}
          </span>
        )}
      </div>

      <div className="create-account-form__field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span id="email-error" className="create-account-form__error">
            {errors.email}
          </span>
        )}
      </div>

      <div className="create-account-form__field">
        <div className="create-account-form__password-label-row">
          <label htmlFor="password">Password</label>
          <span className="create-account-form__password-counter">
            {password.length}/24
          </span>
        </div>

        <div className="create-account-form__password-wrapper">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            maxLength={24}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? 'password-error' : undefined
            }
          />

          <button
            type="button"
            className="create-account-form__password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            <img src="/assets/icons/eye.svg" alt="Password show/hide" />
          </button>
        </div>

        {errors.password && (
          <span id="password-error" className="create-account-form__error">
            {errors.password}
          </span>
        )}
      </div>

      <button type="submit" className="create-account-form__button btn-primary">
        Create account
      </button>
    </form>
  );
}

export default CreateAccountForm;
