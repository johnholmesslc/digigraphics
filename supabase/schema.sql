-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create the portfolio_items table
CREATE TABLE public.portfolio_items (
    id uuid DEFAULT public.uuid_generate_v4() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    title text NOT NULL,
    description text,
    category text CHECK (category IN ('printing', 'design', 'mailing', 'other')) NOT NULL,
    image_url text NOT NULL,
    image_alt_text text,
    print_specifications jsonb, 
    -- Example JSONB: {"paper_weight": "100lb Matte Cover", "dimensions": "11x17", "finish": "Aqueous Coating"}
    is_featured boolean DEFAULT false
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow public read access to portfolio items
-- Anyone can view the portfolio items (for the frontend to display them)
CREATE POLICY "Public profiles are viewable by everyone." 
ON public.portfolio_items FOR SELECT 
USING ( true );

-- Policy 2: Allow authenticated staff members to insert portfolio items
-- Assumes staff are signed in and have a role or JWT claim matching
CREATE POLICY "Authenticated staff can insert portfolio items"
ON public.portfolio_items FOR INSERT
TO authenticated
WITH CHECK ( true );

-- Policy 3: Allow authenticated staff members to update portfolio items
CREATE POLICY "Authenticated staff can update portfolio items"
ON public.portfolio_items FOR UPDATE
TO authenticated
USING ( true )
WITH CHECK ( true );

-- Policy 4: Allow authenticated staff members to delete portfolio items
CREATE POLICY "Authenticated staff can delete portfolio items"
ON public.portfolio_items FOR DELETE
TO authenticated
USING ( true );
