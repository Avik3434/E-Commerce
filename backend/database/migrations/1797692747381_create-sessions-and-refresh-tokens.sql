
-- Up Migration

CREATE TABLE sessions (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    user_agent TEXT,
    ip_address TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_used_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ,

    CHECK (expires_at > created_at)
);

CREATE INDEX sessions_user_id_idx
ON sessions (user_id);

CREATE INDEX sessions_expires_at_idx
ON sessions (expires_at);


CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY,
    session_id UUID NOT NULL
        REFERENCES sessions(id) ON DELETE CASCADE,

    token_hash TEXT NOT NULL UNIQUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,

    used_at TIMESTAMPTZ,
    revoked_at TIMESTAMPTZ,

    replaced_by UUID REFERENCES refresh_tokens(id) ON DELETE SET NULL,

    CHECK (expires_at > created_at),
    CHECK (used_at IS NULL OR used_at >= created_at),
    CHECK (revoked_at IS NULL OR revoked_at >= created_at)
);

CREATE INDEX refresh_tokens_session_id_idx
ON refresh_tokens (session_id);

CREATE INDEX refresh_tokens_expires_at_idx
ON refresh_tokens (expires_at);


-- Down Migration

DROP TABLE refresh_tokens;
DROP TABLE sessions;
