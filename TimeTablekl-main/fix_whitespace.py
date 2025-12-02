
import os

file_path = 'src/pages/Attendance.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace non-breaking space with regular space
new_content = content.replace('\u00A0', ' ')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Fixed whitespace in {file_path}")
