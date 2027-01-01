"""Run locally with openpyxl. Pipe stdout directly to the private compressor."""
import json, sys
from openpyxl import load_workbook
from pathlib import Path
from collections import Counter

results, rules = [load_workbook(p, read_only=True, data_only=True) for p in sys.argv[1:]]
def rows(sheet):
    return list(sheet.values)[1:]

students = {str(i): [None, float(g), float(reg), float(got), float(wait), []]
            for i, _, g, reg, _, got, wait, *_ in rows(results['Summary'])}
assert len(students) == 196
details = rows(results['Course Detail'])
branches = []
for branch in ('CSE','ECE','AIDS','CSIT'):
    for row in rows(results[branch]):
        student = students[str(row[0])]
        assert student[0] in (None, branch)
        student[0] = branch
        branches.append(row)
assert Counter(branches) == Counter(details)
catalog = {}
for i, _, code, title, bucket, grade, _, credit, promotion, *_ in details:
    state = {'P':'Passed', 'F':'Failed', 'D':'Detained', None:'Awaiting'}.get(promotion, 'Review')
    key = (code.strip(), title.strip(), bucket, state, float(credit) if credit else 0)
    students[str(i)][-1].append(catalog.setdefault(key,len(catalog)))
assert all(s[0] and s[-1] for s in students.values())
groups = {}
for number, _, code, *_ in rows(rules['Courses']):
    if number:
        group = groups[number] = []
    if code not in ('NA','CERTIFICATIONS'):
        group.append(code.strip())
targets = []
for n, name, count, _, credits in rows(rules['TABLE']):
    group = n if n <= 13 else 13 if n <= 15 else n-2 if n <= 18 else n-1
    targets.append([name.strip(), {16:5,21:2,23:5}.get(n,count),credits,groups[group]])
targets.append(['PE - 3',1,None,groups[17]])
assert len(targets)==24
Path('public/rules.json').write_text(json.dumps(targets,indent=2))
print(json.dumps([list(catalog),students],separators=(',',':')))
