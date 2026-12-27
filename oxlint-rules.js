// @ts-check

// Template from dev-standards: our own rules for Oxlint. Copy it together with `project-template-oxlintrc.jsonc`, see the steps there.
// The rules use the plugin API of ESLint, so they also work in ESLint. In Oxlint this API is in alpha (December 2026): after an update
// of Oxlint check that they still report errors.

/** Function style. Every selector is a pattern of code that is not allowed. */
const functionStyle = [
  {
    selector: 'FunctionDeclaration[id.name=/^[A-Z]/]',
    message: 'A component is an arrow function constant: `const Foo = () => ...`.',
  },
  {
    selector: "VariableDeclarator[id.name=/^[A-Z]/][init.type='FunctionExpression']",
    message: 'A component is an arrow function constant: `const Foo = () => ...`.',
  },
  {
    selector:
      ':matches(Program, Program > ExportNamedDeclaration) > VariableDeclaration > VariableDeclarator[id.name=/^[a-z]/][init.type=/^(ArrowFunctionExpression|FunctionExpression)$/]',
    message: 'A module-level function is a declaration: `function foo() {}`.',
  },
  {
    // A generator has no arrow form.
    selector: ':function FunctionDeclaration[id.name=/^[a-z]/][generator=false]',
    message: 'A function inside another function is an arrow function: `const foo = () => ...`.',
  },
  {
    selector: ":function VariableDeclarator[id.name=/^[a-z]/][init.type='FunctionExpression'][init.generator=false]",
    message: 'A function inside another function is an arrow function: `const foo = () => ...`.',
  },
];

/** Props are an interface. A union needs `type`, so a `type` with a union in it is allowed. */
const propsStyle = [
  {
    selector: 'TSTypeAliasDeclaration[id.name=/Props$/] > TSTypeLiteral',
    message: 'Component props are an `interface`: `interface ButtonProps { ... }`.',
  },
  {
    selector: 'TSTypeAliasDeclaration[id.name=/Props$/] > TSIntersectionType:not(:has(> TSUnionType))',
    message: 'Extend props with `interface ... extends`: `&` stays silent when a field has another type in the base.',
  },
];

/** Only for projects on MUI. */
const muiStyle = [
  {
    selector: "JSXOpeningElement[name.name='Typography'] > JSXAttribute[name.name='color'] Literal[value=/[.]/]",
    message: 'MUI 9 silently ignores a dotted path in `color`: use `textDisabled`, not `text.disabled`.',
  },
  {
    selector: "JSXAttribute[name.name='sx']",
    message: 'Styles live in a `*.styled.ts` file, not in `sx`.',
  },
];

const forwardRefStyle = [
  {
    selector: "CallExpression:matches([callee.name='forwardRef'], [callee.property.name='forwardRef'])",
    message: 'React 19 passes `ref` as an ordinary prop: `forwardRef` is not needed.',
  },
];

const functionTypes = new Set(['ArrowFunctionExpression', 'FunctionExpression']);
const componentValueTypes = new Set(['CallExpression', 'TaggedTemplateExpression', 'Identifier', 'MemberExpression']);
const namedDeclarationTypes = new Set([
  'FunctionDeclaration',
  'TSDeclareFunction',
  'ClassDeclaration',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
  'TSEnumDeclaration',
]);

/**
 * Names of the functions, components, hooks and types in a declaration. Other constants are skipped: a file may export several.
 * A component or a hook can also be the result of a call (`memo(...)`, `create(...)`) or another name of a library component.
 *
 * @param {any} declaration
 * @returns {string[]}
 */
function getCheckedNames(declaration) {
  if (namedDeclarationTypes.has(declaration?.type)) {
    return declaration.id ? [declaration.id.name] : [];
  }

  if (declaration?.type !== 'VariableDeclaration') {
    return [];
  }

  return declaration.declarations
    .filter((/** @type {any} */ { id, init }) => {
      // `memo(...) as unknown as Foo` is checked by what stands before every `as`.
      let value = init;
      while (value?.type === 'TSAsExpression') {
        value = value.expression;
      }
      const type = value?.type;

      return (
        id.type === 'Identifier' &&
        (functionTypes.has(type) || (componentValueTypes.has(type) && /^([A-Z].*[a-z]|use[A-Z])/.test(id.name)))
      );
    })
    .map((/** @type {any} */ { id }) => id.name);
}

/**
 * One exported function, component or type per file, and the file is named after it.
 * `ButtonProps` may stay next to `Button`. Files with a suffix (`Button.styled.ts`, `Button.test.tsx`) and `index.ts` are free.
 */
const fileNamedAfterExport = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      fileName: 'The file is named after its export: rename `{{file}}` to `{{name}}`.',
      oneExport: 'One exported function, component or type per file: move `{{name}}` to its own file.',
      fileCase: 'A file name is camelCase or PascalCase: `{{file}}`.',
    },
  },
  create(/** @type {any} */ context) {
    return {
      Program(/** @type {any} */ program) {
        const [file, ...suffixes] = context.filename.split(/[/\\]/).at(-1)?.split('.').slice(0, -1) ?? [];

        if (!file || suffixes.includes('d')) {
          return;
        }

        if (!/^[A-Za-z][A-Za-z0-9]*$/.test(file)) {
          context.report({ node: program, messageId: 'fileCase', data: { file } });
        }

        if (file === 'index' || suffixes.length > 0) {
          return;
        }

        const localNames = new Set(program.body.flatMap(getCheckedNames));
        /** @type {Map<string, any>} */
        const exported = new Map();

        for (const node of /** @type {any[]} */ (program.body)) {
          if (node.type === 'ExportNamedDeclaration' && !node.source) {
            for (const name of getCheckedNames(node.declaration)) {
              exported.set(name, node);
            }

            for (const specifier of node.specifiers) {
              if (localNames.has(specifier.local.name)) {
                exported.set(specifier.exported.name, node);
              }
            }
          }

          if (node.type === 'ExportDefaultDeclaration') {
            const { declaration } = node;
            const names = declaration.type === 'Identifier' ? [declaration.name] : getCheckedNames(declaration);
            for (const name of names) {
              exported.set(name, node);
            }
          }
        }

        const isPropsOfExport = (/** @type {string} */ name) =>
          name.endsWith('Props') && exported.has(name.slice(0, -'Props'.length));
        const checked = [...exported].filter(([name]) => !isPropsOfExport(name));

        if (checked.length === 1 && checked[0][0] !== file) {
          const [[name, node]] = checked;
          context.report({ node, messageId: 'fileName', data: { file, name } });
        }

        if (checked.length > 1) {
          for (const [name, node] of checked) {
            if (name !== file) {
              context.report({ node, messageId: 'oneExport', data: { name } });
            }
          }
        }
      },
    };
  },
};

/**
 * TypeScript silently joins two interfaces of the same name in one file.
 * `no-redeclare` finds them too, but it also forbids the useful pair `const Size` and `type Size`.
 */
const noDuplicateInterface = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      duplicate: 'The interface `{{name}}` already exists in this file: TypeScript would silently join the two.',
    },
  },
  create(/** @type {any} */ context) {
    const names = new Set();

    return {
      ':matches(Program, Program > ExportNamedDeclaration) > TSInterfaceDeclaration': (/** @type {any} */ node) => {
        const { name } = node.id;

        if (names.has(name)) {
          context.report({ node, messageId: 'duplicate', data: { name } });
        }

        names.add(name);
      },
    };
  },
};

/**
 * A rule that reports every place in the code that matches one of the patterns.
 *
 * @param {{ selector: string, message: string }[]} patterns
 */
function forbid(patterns) {
  return {
    meta: { type: 'suggestion', schema: [] },
    create: (/** @type {any} */ context) =>
      Object.fromEntries(
        patterns.map(({ selector, message }) => [
          selector,
          (/** @type {any} */ node) => context.report({ node, message }),
        ]),
      ),
  };
}

export default {
  meta: { name: 'local' },
  rules: {
    'file-named-after-export': fileNamedAfterExport,
    'function-style': forbid(functionStyle),
    'mui-style': forbid(muiStyle),
    'no-duplicate-interface': noDuplicateInterface,
    'no-forward-ref': forbid(forwardRefStyle),
    'props-interface': forbid(propsStyle),
  },
};
