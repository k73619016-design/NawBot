-- Extensions and database-layer utilities (T014).
-- Establishes uuid generation and explicit Asia/Kabul timezone handling.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Canonical DB clock (hold expiry, transactional predicates).
-- Uses now() (transaction-scoped) rather than clock_timestamp() so hold
-- expiry comparisons remain consistent within a single booking transaction.
CREATE OR REPLACE FUNCTION public.database_now()
RETURNS timestamptz
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT now();
$$;

-- Asia/Kabul local wall-clock (no tz) derived from database_now, never session TZ.
CREATE OR REPLACE FUNCTION public.kabul_now()
RETURNS timestamp without time zone
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT (database_now() AT TIME ZONE 'Asia/Kabul');
$$;

-- Guard: session must not rely on non-UTC timezone.
CREATE OR REPLACE FUNCTION public.assert_utc_session_timezone()
RETURNS void
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF current_setting('TIMEZONE') IS DISTINCT FROM 'UTC' THEN
    RAISE EXCEPTION
      'NawBot requires UTC database session timezone; got %',
      current_setting('TIMEZONE');
  END IF;
END;
$$;

SELECT public.assert_utc_session_timezone();
