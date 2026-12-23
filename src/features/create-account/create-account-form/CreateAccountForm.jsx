
import { useState } from 'react';
import FormField from '../../../components/FormField';
import './CreateAccountForm.scss';

function CreateAccountForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateField = (field, value) => {
    if (field === 'name') {
      return value.trim() ? '' : 'Please enter your name';
    }

    if (field === 'email') {
      if (!value.trim()) {
        return 'Please enter your email address';
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    if (field === 'password') {
      if (!value) {
        return 'Please enter a password';
      }

      if (value.length < 8) {
        return 'Password must be at least 8 characters';
      }
    }

    return '';
  };

  const handleFieldChange = (field, value, setValue) => {
    setValue(value);

    if (errors[field]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [field]: validateField(field, value),
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      password: validateField('password', password),
    };

    setErrors(newErrors);

    return Object.values(newErrors).every((error) => !error);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (validateForm()) {
      console.log('Form submitted successfully');
    }
  };

  return (
    <form className="create-account-form" onSubmit={handleSubmit}>
      <FormField
        id="name"
        label="Name"
        value={name}
        autoComplete="name"
        onChange={(event) =>
          handleFieldChange('name', event.target.value, setName)
        }
        error={errors.name}
      />

      <FormField
        id="email"
        label="Email"
        type="email"
        value={email}
        autoComplete="email"
        onChange={(event) =>
          handleFieldChange('email', event.target.value, setEmail)
        }
        error={errors.email}
      />

      <FormField
        id="password"
        label="Password"
        type={showPassword ? 'text' : 'password'}
        value={password}
        autoComplete="new-password"
        onChange={(event) =>
          handleFieldChange('password', event.target.value, setPassword)
        }
        error={errors.password}
        maxLength={24}
        inputAction={
          <button
            type="button"
            className="create-account-form__password-toggle"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            <img src="/assets/icons/eye.svg" alt="" />
          </button>
        }
      >
        <span className="create-account-form__password-counter">
          {password.length}/24
        </span>
      </FormField>

      <button type="submit" className="create-account-form__button btn-primary">
        Create account
      </button>
    </form>
  );
}

export default CreateAccountForm;
