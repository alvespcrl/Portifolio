const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'contact.errors.name';
  if (!EMAIL_REGEX.test(email.trim())) errors.email = 'contact.errors.email';
  if (message.trim().length < 10) errors.message = 'contact.errors.message';
  return errors;
}

//é uma função pura (entra dado, sai resultado), fácil de testar. Ela devolve chaves do dicionário,
//  e não texto, então a validação não depende do idioma.