# Script rules

## Shape (from the 8-sample analysis; structure only)
| time | beat | job |
|---|---|---|
| 0-3 s | strange action | One sentence: someone did an odd physical thing to an ordinary object. Picture = that action in close-up. Add 2-4 words of emphasis ("On purpose."). |
| 3-7 s | promise | Why it still matters to the viewer today ("that weird cut still tells every American driver when to stop"). |
| 7-17 s | "You see," setup | Year, place, the problem. Concrete numbers as digits. |
| ~17-20 s | RESET 1 | New year or place or a new character group. Then a short quoted or punchy line ("Forget the words."). |
| 20-42 s | mechanism | Step by step, one visual per clause. Include a skeptic or someone complaining ("The sign makers groan."). |
| ~42-45 s | RESET 2 | A second dimension of the answer (colour, material, number). |
| 45-58 s | resolution | The final rule, the date it changed, the law today. |
| 58-64 s | proof image | The satisfying consequence ("even buried in snow, you still know exactly what it says"). |
| last line | loop | Echo the first line, so the end flows into the start ("All because somebody cut the corners off a perfectly good sign."). |

## Writing
- **Length:** 190-215 words. With ElevenLabs Liam on eleven_v4 (or a similar brisk narrator) at 1.08x tempo and pauses tightened to 0.28 s, that comes to about 62-66 s.
- **Present tense for history** ("in 1923, highway officials try something wild"). It keeps the energy of the samples.
- **Sentences:** short, 4-14 words, with one idea per sentence, so the picture can change on every clause.
- **Wording:** concrete nouns and US terms ("intersection", "highway officials", "Detroit"). Avoid jargon; explain any acronym or leave it out (MUTCD goes in the description, not the narration).
- **Humour comes from characters' reactions** (bored, groaning, shocked), not from jokes about people.
- **Claims:** never claim more than the sources say. Hedge where sources disagree ("almost thirty years").
- **Endings:** no "subscribe", no "follow for more", no question at the end. The comment question goes in the description and the pinned comment.
- **Rhythm:** numbers that end a line ("eight sides.") land on a strong visual and a sound.

## ElevenLabs text (`script_tts.txt`)
- **Words:** exactly the same as `script.txt`. Check it: strip `[tags]`, normalise spaces, compare.
- **Tags:** 5-8 eleven_v4 audio tags in square brackets, at the start of a sentence: `[intrigued]`, `[curious]`, `[excited]`, `[amused]`, `[warmly]`, `[dramatic]`. No sound-effect tags.
- **Pauses:** use paragraph breaks (one sentence per line). No SSML.
- **Cost:** about 0.5 credits per character in this account (the pilot used 1,205 characters for 602 credits). Always estimate first.
