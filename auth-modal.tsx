import { useEffect, useRef, useState, type FormEvent } from "react";

import {
  validateAuthForm,
  type AuthField,
  type AuthMode,
} from "../lib/auth-validation";

const LOGO_URL = "https://servat-gta-vi-launcher-v2.xshe.workers.dev/media/gta-vi-logo.png";

type AuthModalProps = {
  open: boolean;
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onClose: () => void;
};

export function AuthModal({ open, mode, onModeChange, onClose }: AuthModalProps) {
  const [pseudo, setPseudo] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<AuthField | null>(null);
  const pseudoRef = useRef<HTMLInputElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      setPseudo("");
      setPassword("");
      setConfirm("");
      setError("");
      setInvalidField(null);
      setShowPassword(false);
      document.body.style.overflow = "";
      lastFocusRef.current?.focus();
      return;
    }

    lastFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => pseudoRef.current?.focus(), 50);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    setError("");
    setInvalidField(null);
  }, [mode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateAuthForm(mode, pseudo.trim(), password, confirm);
    if (validation) {
      setError(validation.message);
      setInvalidField(validation.field);
      return;
    }

    setInvalidField(null);
    setError(
      mode === "register"
        ? "Démo : aucun compte n’a été créé. La connexion n’est pas encore connectée."
        : "Démo : la connexion n’est pas encore connectée. Aucun compte n’a été ouvert.",
    );
  }

  return (
    <div className="modal" id="auth-modal" hidden={!open}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fermer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <img className="modal-logo" src={LOGO_URL} alt="" width="60" height="46" />
        <h2 id="auth-title">{mode === "register" ? "Créer un compte" : "Connexion"}</h2>
        <div className="auth-tabs" role="tablist" data-mode={mode}>
          <button
            type="button"
            role="tab"
            data-mode="login"
            aria-selected={mode === "login"}
            onClick={() => onModeChange("login")}
          >
            Connexion
          </button>
          <button
            type="button"
            role="tab"
            data-mode="register"
            aria-selected={mode === "register"}
            onClick={() => onModeChange("register")}
          >
            Créer un compte
          </button>
          <span className="auth-tab-ind" aria-hidden="true" />
        </div>
        <p className="demo-note">
          Démo : les comptes, les sauvegardes et le téléchargement ne sont pas encore connectés.
        </p>
        <form className="auth-form" id="auth-form" noValidate onSubmit={submit}>
          <label className="field">
            <span>Pseudo</span>
            <input
              ref={pseudoRef}
              name="pseudo"
              id="auth-pseudo"
              autoComplete="username"
              maxLength={20}
              required
              placeholder="Ton pseudo"
              value={pseudo}
              aria-invalid={invalidField === "pseudo"}
              onChange={(event) => setPseudo(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Mot de passe</span>
            <span className="pw">
              <input
                name="password"
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "register" ? "new-password" : "current-password"}
                minLength={6}
                maxLength={128}
                required
                placeholder="6 caractères minimum"
                value={password}
                aria-invalid={invalidField === "password"}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className="pw-toggle"
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((value) => !value)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </span>
          </label>
          <label className="field" id="confirm-field" hidden={mode !== "register"}>
            <span>Confirme le mot de passe</span>
            <input
              name="confirm"
              id="auth-confirm"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              maxLength={128}
              placeholder="Retape ton mot de passe"
              value={confirm}
              aria-invalid={invalidField === "confirm"}
              onChange={(event) => setConfirm(event.target.value)}
            />
          </label>
          <p className="hint" id="auth-hint" hidden={mode !== "register"}>
            Pseudo : 3 à 20 caractères (lettres, chiffres, _ . -).
          </p>
          <p className="form-error" id="auth-error" role="alert">
            {error}
          </p>
          <button type="submit" className="btn primary lg wide" id="auth-submit">
            {mode === "register" ? "Créer mon compte" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
