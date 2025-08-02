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
  user_email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  is_shared BOOLEAN DEFAULT false
);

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

-- Create tiger_deals table
CREATE TABLE tiger_deals (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  value DECIMAL(12, 2),
  close_date DATE,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX idx_tiger_deals_user_id ON tiger_deals(user_id);
CREATE INDEX idx_tiger_deals_status ON tiger_deals(status);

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

-- Function to automatically set updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at on row update for all tables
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
COMMENT ON TABLE tiger_deals IS 'Stores information about deals in the Tiger Advisory system';
COMMENT ON COLUMN tiger_deals.name IS 'The name of the deal';
COMMENT ON COLUMN tiger_deals.description IS 'Detailed description of the deal';
COMMENT ON COLUMN tiger_deals.status IS 'Current status of the deal (active, won, lost, on_hold)';
COMMENT ON COLUMN tiger_deals.value IS 'Monetary value of the deal in USD';
COMMENT ON COLUMN tiger_deals.close_date IS 'Expected or actual close date of the deal';
COMMENT ON COLUMN tiger_deals.user_id IS 'ID of the user who owns this deal';
COMMENT ON COLUMN tiger_deals.created_at IS 'Timestamp when the deal was created';
COMMENT ON COLUMN tiger_deals.updated_at IS 'Timestamp when the deal was last updated';

CREATE POLICY "Users can manage their own quick links"
  ON quick_links
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view shared quick links"
  ON quick_links FOR SELECT
  USING (is_shared = true);

-- Tiger deals policies
CREATE POLICY "Users can manage their own tiger deals"
  ON tiger_deals
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Grant necessary permissions
GRANT ALL ON notes, todo, quick_links, tiger_deals TO authenticated;
GRANT ALL ON notes, todo, quick_links, tiger_deals TO service_role;

-- Add comments for better documentation
COMMENT ON TABLE notes IS 'Stores user notes with sharing capabilities';
COMMENT ON COLUMN notes.user_id IS 'References auth.users.id';
COMMENT ON TABLE todo IS 'Stores user todo items';
COMMENT ON COLUMN todo.user_id IS 'References auth.users.id';
COMMENT ON TABLE quick_links IS 'Stores quick links with sharing capabilities';
COMMENT ON COLUMN quick_links.user_id IS 'References auth.users.id';
COMMENT ON TABLE tiger_deals IS 'Stores tiger deals information';
COMMENT ON COLUMN tiger_deals.user_id IS 'References auth.users.id';

-- Grant necessary permissions
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;

-- Add comments for better documentation
COMMENT ON TABLE public.notes IS 'Stores user notes with sharing capabilities';
COMMENT ON COLUMN public.notes.user_id IS 'References auth.users.id';

COMMENT ON TABLE public.todos IS 'Stores user todo items';
COMMENT ON COLUMN public.todos.user_id IS 'References auth.users.id';

COMMENT ON TABLE public.quick_links IS 'Stores user quick links with sharing capabilities';
COMMENT ON COLUMN public.quick_links.user_id IS 'References auth.users.id';

COMMENT ON TABLE public.tiger_deals IS 'Stores tiger deals information';
COMMENT ON COLUMN public.tiger_deals.user_id IS 'References auth.users.id';

-- Create deals table
CREATE TABLE deals (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'active',
  value NUMERIC(12, 2),
  account_id TEXT,
  contact_id TEXT,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create deal_updates table
CREATE TABLE deal_updates (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  deal_id UUID REFERENCES deals(id) ON DELETE CASCADE NOT NULL,
  update TEXT NOT NULL,
  user_email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS deals_user_id_idx ON deals(user_id);
CREATE INDEX IF NOT EXISTS deal_updates_deal_id_idx ON deal_updates(deal_id);
CREATE INDEX IF NOT EXISTS deal_updates_created_at_idx ON deal_updates(created_at);

-- Deals policies
CREATE POLICY "Users can view their own deals"
  ON deals FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own deals"
  ON deals FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own deals"
  ON deals FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own deals"
  ON deals FOR DELETE
  USING (auth.uid() = user_id);

-- Deal updates policies
CREATE POLICY "Users can view updates for their deals"
  ON deal_updates FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM deals 
    WHERE deals.id = deal_updates.deal_id 
    AND deals.user_id = auth.uid()
  ));

CREATE POLICY "Users can insert updates for their deals"
  ON deal_updates FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM deals 
    WHERE deals.id = deal_updates.deal_id 
    AND deals.user_id = auth.uid()
  ));

-- Grant necessary permissions
GRANT ALL ON deals, deal_updates TO authenticated;
GRANT ALL ON deals, deal_updates TO service_role;

-- Add comments for documentation
COMMENT ON TABLE public.deals IS 'Stores deal information';
COMMENT ON COLUMN public.deals.user_id IS 'References auth.users.id';
COMMENT ON TABLE public.deal_updates IS 'Stores updates for deals';
COMMENT ON COLUMN public.deal_updates.deal_id IS 'References deals.id';
