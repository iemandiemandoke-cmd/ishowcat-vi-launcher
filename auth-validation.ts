export type AuthMode = "login" | "register";
export type AuthField = "pseudo" | "password" | "confirm";

export type AuthValidationError = {
  field: AuthField;
  message: string;
};

export function validateAuthForm(
  mode: AuthMode,
  pseudo: string,
  password: string,
  confirm: string,
): AuthValidationError | null {
  if (!pseudo) {
    return { field: "pseudo", message: "Entre ton pseudo." };
  }
  if (mode === "register" && !/^[A-Za-z0-9_.-]{3,20}$/.test(pseudo)) {
    return {
      field: "pseudo",
      message: "Pseudo : 3 à 20 caractères (lettres, chiffres, _ . -).",
    };
  }
  if (!password) {
    return { field: "password", message: "Entre ton mot de passe." };
  }
  if (mode === "register" && password.length < 6) {
    return { field: "password", message: "Mot de passe : 6 caractères minimum." };
  }
  if (mode === "register" && password !== confirm) {
    return { field: "confirm", message: "Les deux mots de passe ne sont pas identiques." };
  }
  return null;
}
