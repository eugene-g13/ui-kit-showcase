# Form schemas (Zod)

- The schema is the only description of a form: the types come from it and are never written by hand, and `onSubmit` checks
  nothing the schema has already checked.

  ```ts
  const schema = z.object({
    number: z.string().trim().min(1, 'Required'),
    // Empty while the user types, always a date in `onSubmit`.
    date: z.date().nullable().pipe(z.date('Required')),
  });

  const defaultValues: z.input<typeof schema> = { number: '', date: null };

  const form = useAppForm({
    defaultValues,
    validators: { onDynamic: schema },
    validationLogic: revalidateLogic({ mode: 'submit', modeAfterSubmission: 'change' }),
    onSubmit: ({ value }) => {
      // TanStack Form 1 passes the values as they were entered: the schema turns them into the checked ones.
      const { number, date } = schema.parse(value);
      …
    },
  });
  ```
