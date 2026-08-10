"use client";

import { useMemo, useState } from "react";

type ArchaicWord = {
  word: string;
  meaning: string;
};

const archaicWords: ArchaicWord[] = [
  { word: "Thee", meaning: "You (object form)" },
  { word: "Thou", meaning: "You (subject form)" },
  { word: "Ay", meaning: "Yes" },
  { word: "Ere", meaning: "Before or prior to" },
  { word: "Shonn'd", meaning: "Ignored" },
  { word: "Hath", meaning: "Has" },
  { word: "Dew", meaning: "Moisture on grass, plants, or objects" },
  { word: "Importuned", meaning: "Asked persistently" },
  { word: "Whence", meaning: "From where" },
  { word: "Wert", meaning: "Were / were you" },
  { word: "Exeunt", meaning: "They go out" },
  { word: "Good Morrow", meaning: "Good morning" },
  { word: "Alas", meaning: "Expression of sadness" },
  { word: "Chaos", meaning: "Complete disorder or confusion" },
  { word: "Dost thou not laugh", meaning: "Are you not laughing?" },
  { word: "Thine", meaning: "Yours" },
  { word: "Doth", meaning: "Does / do" },
  { word: "Vex'd", meaning: "Annoyed or troubled" },
  { word: "Tut", meaning: "Expression of annoyance or disapproval" },
  { word: "Bid", meaning: "Command, order, or request" },
  { word: "Aim'd", meaning: "Targeted or intended" },
  { word: "Chaste", meaning: "Pure in thought and action" },
  { word: "'Tis", meaning: "It is" },
  { word: "Canst", meaning: "Can" },
  { word: "O'er", meaning: "Over" },
  { word: "Woo", meaning: "To seek affection or love" },
  { word: "Thither", meaning: "To or toward that place" },
  { word: "'Twas", meaning: "It was" },
  { word: "Trow", meaning: "Think or suppose" },
  { word: "Wilt", meaning: "Will" },
  { word: "Dun", meaning: "Do" },
  { word: "Ambuscadoes", meaning: "Hidden attacks or ambushes" },
  { word: "By'r", meaning: "By your" },
  { word: "Doff", meaning: "To remove or put off" },
  { word: "Baptized", meaning: "Given a name" },
  { word: "Vow", meaning: "Promise" },
  { word: "Mar", meaning: "To spoil or damage" },
  { word: "Haste", meaning: "Hurry or speed" },
  { word: "Blazon", meaning: "To depict or proclaim" },
  { word: "Effeminate", meaning: "Weak or delicate" },
  { word: "Sereny", meaning: "Calm" },
  { word: "Henceforth", meaning: "From this time onward" },
  { word: "Hast", meaning: "Have" },
  { word: "Anon", meaning: "Soon" },
  { word: "Hither", meaning: "To this place" },
  { word: "Hark", meaning: "Listen" },
  { word: "Fain", meaning: "Gladly or willingly" },
  { word: "Even / Eventide", meaning: "Evening" },
  { word: "Oft", meaning: "Often" },
  { word: "E'er", meaning: "Ever" },
  { word: "Shalt", meaning: "Shall" },
  { word: "Guideth", meaning: "Guides" },
  { word: "Hie", meaning: "Hurry" },
  { word: "Yon", meaning: "Over there" },
  { word: "Knowest", meaning: "Know" },
  { word: "'Twixt / Betwixt", meaning: "Between" },
  { word: "Amidst", meaning: "In the middle of" },
  { word: "Meadows", meaning: "Grasslands" },
  { word: "Honing", meaning: "Sharpening" },
  { word: "Hues", meaning: "Colors or shades" },
  { word: "Solace", meaning: "Comfort" },
  { word: "Ardor", meaning: "Passion" },
  { word: "Verily", meaning: "Truly" },
  { word: "Soar", meaning: "Fly high" },
  { word: "Unwittingly", meaning: "Unconsciously or unknowingly" },
  { word: "Thy", meaning: "Your" },
];

export default function Page() {
  const [search, setSearch] = useState("");

  const filteredWords = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return archaicWords;
    }

    return archaicWords.filter((item) =>
      `${item.word} ${item.meaning}`.toLowerCase().includes(query),
    );
  }, [search]);

  return (
    <main className="archaic-words-page">
      <div className="archaic-words-search-wrapper">
        <input
          className="archaic-words-search-input"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search word or meaning..."
          aria-label="Search archaic words"
        />

        <span className="archaic-words-search-count">
          {filteredWords.length} {filteredWords.length === 1 ? "word" : "words"}
        </span>
      </div>

      <div className="archaic-words-table-wrapper">
        <table className="archaic-words-table">
          <thead className="archaic-words-table-head">
            <tr className="archaic-words-table-head-row">
              <th className="archaic-words-table-heading">SN</th>
              <th className="archaic-words-table-heading">Word</th>
              <th className="archaic-words-table-heading">Meaning</th>
            </tr>
          </thead>

          <tbody className="archaic-words-table-body">
            {filteredWords.map((item, index) => (
              <tr
                className="archaic-words-table-row"
                key={`${item.word}-${item.meaning}`}
              >
                <td className="archaic-words-table-cell">{index + 1}</td>

                <td className="archaic-words-table-cell">{item.word}</td>

                <td className="archaic-words-table-cell">{item.meaning}</td>
              </tr>
            ))}

            {filteredWords.length === 0 && (
              <tr className="archaic-words-empty-row">
                <td className="archaic-words-empty-cell" colSpan={3}>
                  No matching words found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <footer className="archaic-words-footer">
        Created as a reference for{" "}
        <em className="archaic-words-footer-title">
          Human&apos;s Mind – A Garden
        </em>
        .
      </footer>
    </main>
  );
}
