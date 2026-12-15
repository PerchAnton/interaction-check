# State transitions with three JavaScript libraries

Use Python 3.10+, Node.js 24+ and npm. From this directory, run `npm ci`.
Each command starts a new protocol 1 adapter and runs a schema 1 scenario with
the checkout's interaction-check 1.0.0. The examples use the libraries directly
and need no browser.

## Redux Toolkit

```sh
python3 ../../interaction_check.py redux-toolkit.json -- node redux-toolkit.mjs
python3 ../../interaction_check.py redux-toolkit.json -- node redux-toolkit.mjs --keep-stale-entry
```

The first command passes. The second deliberately keeps the deleted entity
and exits with status 1 at step 2, reporting `state.entityKeys: expected [], got ['doc']`.
Expected objects match a subset of keys, so an empty expected object would
accept a leftover record. Comparing both arrays checks that both indexes are empty.

## React Hook Form

```sh
python3 ../../interaction_check.py react-hook-form.json -- node react-hook-form.mjs
```

Loading a title clears dirty and touched. After another edit, a reset without
arguments restores the loaded value. All five steps should pass.

## Zustand

```sh
python3 ../../interaction_check.py zustand.json -- node zustand.mjs
```

All six steps should pass. Each subscription has its own list of calls in
previous-to-current order. The first records A → B only. The second fires
immediately with C → C and then records C → D.
