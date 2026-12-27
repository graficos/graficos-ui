# Changesets

Every user-facing change to a published package needs a changeset:

```bash
pnpm changeset
```

Packages are versioned independently. When a changeset bumps `@graficos/g-theme`, dependent component packages get a patch bump automatically (`updateInternalDependencies: "patch"`).
