-- Create notes table
CREATE TABLE IF NOT EXISTS notes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    content TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    is_shared BOOLEAN DEFAULT false
);

-- Create RLS policies for notes
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view their own notes" ON notes;
DROP POLICY IF EXISTS "Users can insert their own notes" ON notes;
DROP POLICY IF EXISTS "Users can update their own notes" ON notes;
DROP POLICY IF EXISTS "Users can delete their own notes" ON notes;

-- Create new policies
CREATE POLICY "Users can view their own notes"
    ON notes FOR SELECT
    USING (auth.uid() = user_id OR is_shared = true);

CREATE POLICY "Users can insert their own notes"
    ON notes FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own notes"
    ON notes FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own notes"
    ON notes FOR DELETE
    USING (auth.uid() = user_id);

-- Create todos table
CREATE TABLE IF NOT EXISTS todos (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    content TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id),
    completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create RLS policies for todos
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view their own todos" ON todos;
DROP POLICY IF EXISTS "Users can insert their own todos" ON todos;
DROP POLICY IF EXISTS "Users can update their own todos" ON todos;
DROP POLICY IF EXISTS "Users can delete their own todos" ON todos;

-- Create new policies
CREATE POLICY "Users can view their own todos"
    ON todos FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own todos"
    ON todos FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own todos"
    ON todos FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own todos"
    ON todos FOR DELETE
    USING (auth.uid() = user_id);

-- Create quick_links table
CREATE TABLE IF NOT EXISTS quick_links (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    category TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id),
    is_shared BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create RLS policies for quick_links
ALTER TABLE quick_links ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view their own and shared quick links" ON quick_links;
DROP POLICY IF EXISTS "Users can insert their own quick links" ON quick_links;
DROP POLICY IF EXISTS "Users can update their own quick links" ON quick_links;
DROP POLICY IF EXISTS "Users can delete their own quick links" ON quick_links;

-- Create new policies
CREATE POLICY "Users can view their own and shared quick links"
    ON quick_links FOR SELECT
    USING (auth.uid() = user_id OR is_shared = true);

CREATE POLICY "Users can insert their own quick links"
    ON quick_links FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own quick links"
    ON quick_links FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own quick links"
    ON quick_links FOR DELETE
    USING (auth.uid() = user_id);

-- Create tiger_deals table
CREATE TABLE IF NOT EXISTS tiger_deals (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    deal_name TEXT NOT NULL,
    deal_update TEXT,
    user_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    account TEXT,
    contact TEXT
);

-- Create RLS policies for tiger_deals
ALTER TABLE tiger_deals ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view their own tiger_deals" ON tiger_deals;
DROP POLICY IF EXISTS "Users can insert their own tiger_deals" ON tiger_deals;
DROP POLICY IF EXISTS "Users can update their own tiger_deals" ON tiger_deals;
DROP POLICY IF EXISTS "Users can delete their own tiger_deals" ON tiger_deals;

-- Create new policies
CREATE POLICY "Users can view their own tiger_deals"
    ON tiger_deals FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tiger_deals"
    ON tiger_deals FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tiger_deals"
    ON tiger_deals FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tiger_deals"
    ON tiger_deals FOR DELETE
    USING (auth.uid() = user_id);
