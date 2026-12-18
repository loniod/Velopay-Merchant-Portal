# Repository Cleanup and Secret Protection

Well done, Please complete the following repository maintenance tasks:

- Remove files whose names end in `Zone.Identifier`.
- Add `.env` to `.gitignore` so local environment variables are not added to future commits.
- Push the updated code to the remote repository.

> **Security note:** If `.env` has already been pushed, adding it to `.gitignore` does not remove it from Git history. Take these steps:
>
> 1. Revoke or rotate every credential from `.env` with the service that issued it. Update your local `.env` with the replacements, and never commit or share the new values.
> 2. Add `.env` to `.gitignore` and stop tracking the file with `git rm --cached .env`. Commit and push that change so it is removed from the latest version of the repository.
> 3. If you also need to remove the old values from Git history, coordinate with collaborators, rewrite history with a tool such as `git-filter-repo`, and force-push the rewritten branches and tags. Collaborators will need to resync their clones.