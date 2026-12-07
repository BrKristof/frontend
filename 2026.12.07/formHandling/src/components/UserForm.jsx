import { useState } from "react";

function validateForm(values) {
  const errors = {};

  const trimmedUsername = values.username.trim();
  if (!trimmedUsername) {
    errors.username = "A felhasználónév megadása kötelező.";
  } else if (trimmedUsername.length < 3) {
    errors.username = "A felhasználónév legalább 3 karakter hosszú legyen.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Az e-mail-cím megadása kötelező.";
  } else if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
    errors.email = "Kérjük, érvényes e-mail-címet adj meg.";
  }

  if (!values.password) {
    errors.password = "A jelszó megadása kötelező.";
  } else if (values.password.length < 8) {
    errors.password = "A jelszónak legalább 8 karakterből kell állnia.";
  }

  return errors;
}

export function RegistrationForm() {
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setIsSubmitted(false);

    // Ha már volt hiba ezen a mezőn, gépelés közben töröljük vagy frissítjük
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        console.log(updated)
        delete updated[name];
        return updated;
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    console.log(errors)

    // Ha az errors objektum üres (nincs kulcsa), minden mező érvényes
    const isValid = Object.keys(validationErrors).length === 0;

    if (isValid) {
      setIsSubmitted(true);
      console.log("Érvényes űrlapadatok:", values);
      setValues({ username: "", email: "", password: "" });
    } else {
      setIsSubmitted(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="username">Felhasználónév</label>
        <input
          id="username"
          name="username"
          type="text"
          value={values.username}
          onChange={handleChange}
          aria-invalid={Boolean(errors.username)}
        />
        {errors.username && <p role="alert">{errors.username}</p>}
      </div>

      <div>
        <label htmlFor="email">E-mail-cím</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <p role="alert">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password">Jelszó</label>
        <input
          id="password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          aria-invalid={Boolean(errors.password)}
        />
        {errors.password && <p role="alert">{errors.password}</p>}
      </div>

      <button type="submit">Regisztráció</button>

      {isSubmitted && <p>Sikeres regisztráció!</p>}
    </form>
  );
}