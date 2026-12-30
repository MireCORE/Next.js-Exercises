"use client";

import { useActionState } from "react";
import {
  submitEmail,
  submitFullName,
  submitPassword,
  type FormState,
} from "../actions";

const initialState: FormState = {
  message: "",
  error: "",
};

function Feedback({ state }: { state: FormState }) {
  if (state.error) {
    return (
      <p className="feedback feedback-error" role="alert">
        {state.error}
      </p>
    );
  }

  if (state.message) {
    return (
      <p className="feedback feedback-success" role="status">
        {state.message}
      </p>
    );
  }

  return <p className="feedback feedback-empty" aria-live="polite" />;
}

export default function ExerciseForms() {
  const [emailState, emailAction, emailPending] = useActionState(
    submitEmail,
    initialState,
  );
  const [passwordState, passwordAction, passwordPending] = useActionState(
    submitPassword,
    initialState,
  );
  const [nameState, nameAction, namePending] = useActionState(
    submitFullName,
    initialState,
  );

  return (
    <section className="exercise-list" aria-label="Layliyada">
      <article className="exercise-card">
        <div className="card-heading">
          <span className="exercise-number">01</span>
          <div>
            <p className="card-kicker">EXERCISE 1</p>
            <h2>Basic Form</h2>
          </div>
        </div>
        <p className="card-description">
          Email-ka u dir Server Action, server-kana ku qor log. Markuu guuleysto,
          muuji fariinta mahadcelinta.
        </p>

        <form action={emailAction} className="form-stack">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          <button type="submit" disabled={emailPending}>
            {emailPending ? "Sending..." : "Submit email"}
          </button>
        </form>
        <Feedback state={emailState} />
      </article>

      <article className="exercise-card">
        <div className="card-heading">
          <span className="exercise-number">02</span>
          <div>
            <p className="card-kicker">EXERCISE 2</p>
            <h2>Required Field</h2>
          </div>
        </div>
        <p className="card-description">
          Samee password field. Server-ku waa inuu diido password ka kooban wax
          ka yar 6 xaraf.
        </p>

        <form action={passwordAction} className="form-stack">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Geli ugu yaraan 6 xaraf"
            autoComplete="new-password"
            required
          />
          <button type="submit" disabled={passwordPending}>
            {passwordPending ? "Checking..." : "Check password"}
          </button>
        </form>
        <Feedback state={passwordState} />
      </article>

      <article className="exercise-card">
        <div className="card-heading">
          <span className="exercise-number">03</span>
          <div>
            <p className="card-kicker">EXERCISE 3</p>
            <h2>Full Name Greeting</h2>
          </div>
        </div>
        <p className="card-description">
          Qaado first name iyo last name, kadibna soo muuji greeting-ka la codsaday.
        </p>

        <form action={nameAction} className="form-stack">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="Ahmed"
            autoComplete="given-name"
            required
          />
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Ali"
            autoComplete="family-name"
            required
          />
          <button type="submit" disabled={namePending}>
            {namePending ? "Creating greeting..." : "Create greeting"}
          </button>
        </form>
        <Feedback state={nameState} />
      </article>
    </section>
  );
}
