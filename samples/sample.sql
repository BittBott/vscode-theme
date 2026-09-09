-- Autumn farm stand: sample coverage file
CREATE TABLE harvest (
    id        INTEGER PRIMARY KEY,
    crop      VARCHAR(40) NOT NULL,
    picked_on DATE DEFAULT CURRENT_DATE,
    mass_kg   NUMERIC(6, 2) CHECK (mass_kg > 0),
    organic   BOOLEAN DEFAULT TRUE
);

INSERT INTO harvest (crop, picked_on, mass_kg)
VALUES ('pumpkin', '2026-10-04', 6.20),
       ('gourd', '2026-10-11', 1.05);

/* CTE, window function, and aggregate soup */
WITH ranked AS (
    SELECT crop,
           mass_kg,
           RANK() OVER (PARTITION BY crop ORDER BY mass_kg DESC) AS heft_rank
    FROM harvest
    WHERE picked_on BETWEEN '2026-09-01' AND '2026-11-30'
)
SELECT r.crop,
       COUNT(*) AS baskets,
       ROUND(AVG(r.mass_kg), 2) AS avg_kg,
       CASE WHEN MAX(r.mass_kg) >= 5 THEN 'prize' ELSE 'table' END AS tier
FROM ranked AS r
GROUP BY r.crop
HAVING COUNT(*) > 1
ORDER BY avg_kg DESC
LIMIT 10;

UPDATE harvest
SET organic = FALSE
WHERE crop LIKE 'gourd%' OR mass_kg IS NULL;
