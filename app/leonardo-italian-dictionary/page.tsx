"use client";

import { useMemo, useState } from "react";

type DictionaryEntry = {
  italian: string;
  english: string;
  note: string;
};

const dictionaryEntries: DictionaryEntry[] = [
  {
    italian: "arte",
    english: "art",
    note: "craft, artistic skill",
  },
  {
    italian: "intera",
    english: "complete",
    note: "whole, entire",
  },
  {
    italian: "vidi",
    english: "I saw",
    note: "past tense of vedere",
  },
  {
    italian: "già",
    english: "already",
    note: "previously",
  },
  {
    italian: "imago",
    english: "image",
    note: "Latinized form",
  },
  {
    italian: "veneranda",
    english: "worthy of reverence",
    note: "honorable, respected",
  },
  {
    italian: "mio",
    english: "my",
    note: "possessive",
  },
  {
    italian: "che",
    english: "which / that",
    note: "very common connector",
  },
  {
    italian: "non",
    english: "not",
    note: "negation",
  },
  {
    italian: "era",
    english: "was",
    note: "past tense of essere",
  },
  {
    italian: "tal",
    english: "such",
    note: "archaic form",
  },
  {
    italian: "se",
    english: "if",
    note: "conditional",
  },
  {
    italian: "col",
    english: "with the",
    note: "con + il",
  },
  {
    italian: "pennel",
    english: "brush",
    note: "painting brush",
  },
  {
    italian: "ritrahi",
    english: "portray",
    note: "draw or depict",
  },
  {
    italian: "qualcunque",
    english: "whoever",
    note: "anyone",
  },
  {
    italian: "sia",
    english: "may be",
    note: "subjunctive of essere",
  },
  {
    italian: "colore",
    english: "color",
    note: "paint, pigment",
  },
  {
    italian: "pinga",
    english: "paints",
    note: "archaic form",
  },
  {
    italian: "superi",
    english: "surpass",
    note: "exceed",
  },
  {
    italian: "vinci",
    english: "conquer",
    note: "overcome, exceed",
  },
  {
    italian: "perchè",
    english: "because",
    note: "reason clause",
  },
  {
    italian: "più",
    english: "more",
    note: "comparative",
  },
  {
    italian: "degna",
    english: "worthy",
    note: "deserving respect",
  },
  {
    italian: "maggior",
    english: "greater",
    note: "larger, higher",
  },
  {
    italian: "valore",
    english: "value",
    note: "worth, excellence",
  },
  {
    italian: "fa",
    english: "makes",
    note: "verb fare",
  },
  {
    italian: "quella",
    english: "that",
    note: "demonstrative",
  },
  {
    italian: "par",
    english: "appears",
    note: "archaic form of pare",
  },
  {
    italian: "s'infonda",
    english: "is infused",
    note: "poured into",
  },
  {
    italian: "quanto",
    english: "as much as",
    note: "quantity comparison",
  },
  {
    italian: "in sè",
    english: "within itself",
    note: "inside itself",
  },
  {
    italian: "cape",
    english: "contains",
    note: "archaic form",
  },
  {
    italian: "primo",
    english: "original / first",
    note: "primary",
  },
];

export default function LeonardoDictionaryPage() {
  const [search, setSearch] = useState("");

  const filteredEntries = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    if (!query) {
      return dictionaryEntries;
    }

    return dictionaryEntries.filter((entry) =>
      `${entry.italian} ${entry.english} ${entry.note}`
        .toLocaleLowerCase()
        .includes(query),
    );
  }, [search]);

  return (
    <main className="leonardo-page">
      <section className="leonardo-container">
        <header className="leonardo-header">
          <h1 className="leonardo-title">
            📓 Leonardo — A Dictionary of Sketches, Words, and Questions
          </h1>

          <p className="leonardo-subtitle">
            Words commonly appearing in Leonardo da Vinci biographies, notes,
            and Renaissance Italian texts.
          </p>
        </header>

        <div className="leonardo-search-wrapper">
          <input
            className="leonardo-search-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Italian or English..."
            aria-label="Search Leonardo dictionary"
          />

          <p className="leonardo-search-count">
            {filteredEntries.length}{" "}
            {filteredEntries.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        <div className="leonardo-table-wrapper">
          <table className="leonardo-table">
            <thead className="leonardo-table-head">
              <tr className="leonardo-table-header-row">
                <th className="leonardo-table-heading">Italian</th>
                <th className="leonardo-table-heading">English</th>
                <th className="leonardo-table-heading">Notes</th>
              </tr>
            </thead>

            <tbody className="leonardo-table-body">
              {filteredEntries.map((entry) => (
                <tr
                  className="leonardo-table-row"
                  key={`${entry.italian}-${entry.english}`}
                >
                  <td className="leonardo-table-cell leonardo-italian">
                    {entry.italian}
                  </td>

                  <td className="leonardo-table-cell leonardo-english">
                    {entry.english}
                  </td>

                  <td className="leonardo-table-cell leonardo-note">
                    {entry.note}
                  </td>
                </tr>
              ))}

              {filteredEntries.length === 0 && (
                <tr className="leonardo-empty-row">
                  <td className="leonardo-empty-cell" colSpan={3}>
                    No matching words found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
