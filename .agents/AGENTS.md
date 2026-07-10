# Editing Files

- ALWAYS use `replace_file_content` or `multi_replace_file_content` to edit existing files, and `write_to_file` to create new ones.
- NEVER use shell commands (like python scripts, sed, echo, etc.) to modify files on disk behind the scenes.
- Using the designated file editing tools ensures that the IDE can present a diff UI to the user, allowing them to review, accept, or undo the changes seamlessly.
