import ts from 'typescript-eslint';
export default [
  {ignores:['dist/**','node_modules/**']},
  ...ts.configs.recommended,
  {files:['src/**/*.ts','scripts/**/*.mjs'],rules:{'no-unused-vars':'off','@typescript-eslint/no-unused-vars':['error',{'argsIgnorePattern':'^_'}]}}
];
