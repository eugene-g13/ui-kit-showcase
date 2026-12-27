# Forms (TanStack Form)

Goes together with `forms.md`.

- Recommended, and the default for a new project: fields are bound to the form in three layers. Another way is fine when
  the project has a reason for it; say the reason.
  1. `formContext.ts` calls `createFormHookContexts()`, and `useAppForm.ts` registers every field component and the
     submit button once through `createFormHook`. Two files, so that field components do not import the file that
     imports them. `formContext.ts` exports all four values of `createFormHookContexts()`: one call creates them.
  2. A field component (`FormTextField`) takes its value, handlers and errors from `useFieldContext` and wraps the plain
     input in the shared `FormBase`: it shows the label and the error and gives the input its `id` and `aria-invalid`.
     The plain input knows nothing about forms.
  3. A form has one line per field: `<form.AppField name="email">{(field) => <field.TextField label="Email" />}</form.AppField>`,
     rather than `form.Field` wired by hand.
- Validation is silent until the first submit and then runs on every change: `validators: { onDynamic: schema }` with
  `validationLogic: revalidateLogic({ mode: 'submit', modeAfterSubmission: 'change' })`. The schema goes only to
  `onDynamic`: `revalidateLogic` controls only it, and an `onChange` validator would check from the first keystroke.
- The button submits the form: `onClick={() => form.handleSubmit()}`.
- `onSubmit` awaits the request: `await mutateAsync(...)`, not `mutate(...)`. `isSubmitting` stays `true` only while the
  promise of `onSubmit` is pending, so with `mutate` the form counts as submitted while the request still runs.
- Field errors from the server go through `setFieldMeta` into the `onSubmit` key of the field's `errorMap`: TanStack Form
  clears that key itself on the next change of the field. The request stays in `onSubmit`, not in an `onSubmitAsync`
  validator: a validator only checks.
- After a failed submit the focus moves to the first field with an error. TanStack Form does not do it, so the project
  does it once, in the place that binds the fields.
