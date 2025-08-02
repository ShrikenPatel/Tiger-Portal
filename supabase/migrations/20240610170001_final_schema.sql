-- Enable Row Level Security for all tables
ALTER TABLE IF EXISTS notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS todo ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS quick_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS tiger_deals ENABLE ROW LEVEL SECURITY;

-- Drop existing tables if they exist (in reverse order of dependencies)
DROP TABLE IF EXISTS tiger_deals CASCADE;
DROP TABLE IF EXISTS quick_links CASCADE;
DROP TABLE IF EXISTS todo CASCADE;
DROP TABLE IF EXISTS notes CASCADE;

-- Create notes table
CREATE TABLE notes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  content TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  is_shared BOOLEAN DEFAULT false
);

-- Create todo table
CREATE TABLE todo (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  content TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Create quick_links table
CREATE TABLE quick_links (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  is_shared BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create tiger_deals table
CREATE TABLE tiger_deals (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  deal_name TEXT NOT NULL,
  deal_update TEXT,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  account TEXT,
  contact TEXT
);

-- Create indexes for better query performance
CREATE INDEX idx_notes_user_id ON notes(user_id);
CREATE INDEX idx_todo_user_id ON todo(user_id);
CREATE INDEX idx_quick_links_user_id ON quick_links(user_id);
CREATE INDEX idx_tiger_deals_user_id ON tiger_deals(user_id);

-- Function to automatically set updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to update updated_at on row update for all tables
CREATE TRIGGER update_notes_updated_at
BEFORE UPDATE ON notes
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_todo_updated_at
BEFORE UPDATE ON todo
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quick_links_updated_at
BEFORE UPDATE ON quick_links
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tiger_deals_updated_at
BEFORE UPDATE ON tiger_deals
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- RLS Policies for notes
CREATE POLICY "Users can view their own and shared notes"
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

-- RLS Policies for todo
CREATE POLICY "Users can view their own todos"
  ON todo FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own todos"
  ON todo FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own todos"
  ON todo FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own todos"
  ON todo FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for quick_links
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

-- RLS Policies for tiger_deals
CREATE POLICY "Users can view their own deals"
  ON tiger_deals FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own deals"
  ON tiger_deals FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own deals"
  ON tiger_deals FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own deals"
  ON tiger_deals FOR DELETE
  USING (auth.uid() = user_id);

-- Comments for documentation
COMMENT ON TABLE notes IS 'Stores user notes';
COMMENT ON TABLE todo IS 'Stores todo items';
COMMENT ON TABLE quick_links IS 'Stores quick links';
COMMENT ON TABLE tiger_deals IS 'Stores deal information';

-- Column comments for tiger_deals
COMMENT ON COLUMN tiger_deals.deal_name IS 'Name of the deal';
COMMENT ON COLUMN tiger_deals.deal_update IS 'Latest update for the deal';
COMMENT ON COLUMN tiger_deals.account IS 'Associated account for the deal';
COMMENT ON COLUMN tiger_deals.contact IS 'Contact person for the deal';
