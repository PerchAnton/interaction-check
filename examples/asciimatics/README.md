# Reporting a Text input sequence

If a Text field displays the expected value but fires an extra callback, the final
value alone is ambiguous. Include the starting value, keys, and callback count
after each key in the bug report. This example starts at `12` with the cursor at
the end and a digits-only validator. The counts begin after setup.

| Key | Value | Valid | Total change callbacks |
| --- | --- | --- | --- |
| Start | `12` | yes | 0 |
| x | `12x` | no | 1 |
| Backspace | `12` | yes | 2 |
| End | `12` | yes | 2 |
| Delete | `12` | yes | 2 |

Run this snippet with asciimatics installed. It sends native keyboard events to
the widget without starting a terminal. The output can go directly in a bug
report alongside the first row that differs.

```python
from asciimatics.event import KeyboardEvent
from asciimatics.screen import Screen
from asciimatics.widgets import Text

changes = []
field = Text(validator=str.isdecimal, on_change=lambda: changes.append(field.value))
field.value = "12"
changes.clear()
print(field.value, field.is_valid, len(changes))
for key in (ord("x"), Screen.KEY_BACK, Screen.KEY_END, Screen.KEY_DELETE):
    field.process_event(KeyboardEvent(key))
    print(field.value, field.is_valid, len(changes))
```

The upstream suite exercises [Text editing, including Delete at the end, and
validation in a Frame](https://github.com/peterbrittain/asciimatics/blob/50f241437cac1d44f177f7a9bc18c01fa22bfbc0/tests/test_widgets.py#L613-L690).
This is the [existing replay sequence](https://github.com/PerchAnton/interaction-check/blob/055dfc24a4eda7478719dcbbb1f0ac123176aec9/scenarios/asciimatics/03-validation-and-noop.json)
in a form a reporter can paste into Python. It exercises widget state and callback
delivery. Terminal rendering requires a separate reproduction.
