# metadata.txt and thumbnail_prompt.txt

## metadata.txt
```
TITLE (NN characters)
<4-7 words, Title Case, curiosity gap, no answer, no hashtags; ≤ 60 characters>

DESCRIPTION
<line 1: the hook as a question or strange fact>
<2 sentences of the actual answer, in plain words; US-search phrases (e.g. "why are stop signs octagons")>
A cartoon explainer. The characters and scenes are dramatized; the dates and rules come from the sources below.
<a question for comments>

Sources:
- <label>: <URL>
- ...

#Shorts #<Topic> #History

HASHTAGS (3)
#Shorts #<Topic> #History

TAGS
<8 search phrases: the title phrase, "why ...", "... history", synonyms, "cartoon explainer">

PINNED COMMENT
<a fun extra fact + a vote on the next topic>

UPLOAD TIME (computed with a time-zone database: Node.js Intl / ICU)
<Day, Mon DD, YYYY, 12:00 PM US Eastern = Day, Mon DD, YYYY, HH:MM AM/PM in the creator's own time zone>
Backup slot: <6:00 PM ET = ... local>

AT UPLOAD
- Altered or synthetic content: answer honestly (AI voice, if one was used, e.g. ElevenLabs "Liam"; computer-made cartoon; no real person shown or imitated; a dramatized re-telling of real history).
- Audience: choose what is true for the channel.
- Nothing has been uploaded or scheduled. The creator uploads.
```
Compute the times with:
```
node -e "const f=(tz,d)=>new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'short',month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(d); const d=new Date('2026-12-26T17:00:00Z'); console.log(f('America/New_York',d),'=',f(Intl.DateTimeFormat().resolvedOptions().timeZone,d))"
```
US clocks change on Mar 14, 2027 (ET goes from UTC−5 to UTC−4). Let the library handle it.

## thumbnail_prompt.txt (Canva AI, 9:16)
- **Line 1:** "Canva AI image prompt (vertical 9:16, 1080 x 1920)".
- **Style:** "flat 2D paper-cutout cartoon style: big round heads, thick dark outlines, flat colours and soft shading, standing inside a simple low-poly 3D toy-model set. Original characters only. No logos, no brand names, no existing cartoon characters."
- **Scene:** the hook image (the strange action) in one paragraph.
- **Main character:** close to the camera, described by the cast sheet (skin, hat, clothes), with a clear expression looking at the viewer.
- **Inset (optional):** the payoff image, small.
- **Colours:** 3-4 named colours.
- **Text:** "Text in the top third, big, bold, white letters with a thick black outline: "<≤ 4 words, the question>"".
- **Last line:** keep text and faces in the upper and middle parts; leave the bottom 15% simple (the Shorts buttons cover it).
