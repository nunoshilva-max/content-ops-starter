# MPGA editions

Every page of nuno-silva.com that lists MPGA editions (home, /writing and the CV page)
reads `mpga.json`. To add an edition, copy the first line, paste it above, and change
the fields. Keep the newest edition first.

| Field      | What to write                                                        |
|------------|----------------------------------------------------------------------|
| `date`     | Publication date, `YYYY-MM-DD`                                       |
| `title`    | Title exactly as on LinkedIn                                         |
| `subtitle` | One line shown under the title in the index                          |
| `teaser`   | 2–3 sentences shown when the edition is the latest (optional, `""`)  |
| `minutes`  | Reading time in minutes, e.g. `6` (optional, `null`)                 |
| `url`      | Link to the article on LinkedIn                                      |

Every line except the last ends with a comma.
