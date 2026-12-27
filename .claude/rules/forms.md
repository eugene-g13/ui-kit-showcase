# Forms

The rules that do not depend on the form library. The rules of the library are in `forms-tanstack.md` or `forms-rhf.md`.

- A form is submitted only from the `onClick` of its button. A `<form>` around the fields, if there is one, only calls
  `preventDefault()` in its `onSubmit`. This is a decision, not an oversight. The reasons against `<form onSubmit>`:
  - Enter in any input submits such a form, also after a click on a label or a checkbox. When the fields are optional, the
    validation does not stop it, and an unfinished form is saved by accident.
  - Components inside a form use Enter themselves (an autocomplete, a field for several emails). Each of them would have
    to stop the event. This is easy to forget, and nothing reminds of it until a user loses data.
  - A button without `type`, such as «Remove the row», submits the form it is in.
  - Saving a dialog that was opened from a form submits that form too: React passes the event on to the parent form, even
    though the dialog is elsewhere in the page.
  - When a click on «Next» turns the same button into «Save» with `type="submit"`, this very click submits the form.
- The submit handler is always named `onSubmit`.
- Enter submit is added on purpose. Raise it with the developer before building a new form: propose it for quick entry (one
  or two inputs, login, search, a scanner), not for a form with many fields or controls that use Enter themselves. Enter on
  a focused cancel button cancels.
