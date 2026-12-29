CREATE TABLE snacks (
    id    INTEGER PRIMARY KEY
          CHECK (id > 0),
    name  TEXT NOT NULL
          CHECK (btrim(name, E' \t\n\r\x0B\f') <> ''),
    price INTEGER NOT NULL
          CHECK (price > 0)
);