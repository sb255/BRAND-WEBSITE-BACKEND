
CREATE TABLE IF NOT EXISTS survey_submissions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(150) NOT NULL,

    city VARCHAR(100) NOT NULL,

    state VARCHAR(100) NOT NULL,

    phone VARCHAR(10) NOT NULL,

    email VARCHAR(255) NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Index for phone-number searches
CREATE INDEX IF NOT EXISTS
idx_survey_submissions_phone
ON survey_submissions(phone);

-- Index for email searches
CREATE INDEX IF NOT EXISTS
idx_survey_submissions_email
ON survey_submissions(email);
