
## 2024-05-14 - [String replacement safety]
**Learning:** Using `sed` inline to fix HTML entity encoding errors (like replacing `'` with `&apos;`) is extremely fragile and prone to text corruption due to bash escaping rules.
**Action:** When fixing JSX text content rules (`react/no-unescaped-entities`), strictly use `replace_with_git_merge_diff` and extract exact lines with `sed -n` beforehand to guarantee strings aren't mangled.
