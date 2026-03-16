-- Add UNIQUE constraint on email to prevent duplicates
ALTER TABLE waitlist_applications
ADD CONSTRAINT unique_waitlist_email UNIQUE(email);