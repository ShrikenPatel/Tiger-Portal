-- Enable RLS on quick_links if not already enabled
ALTER TABLE quick_links ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own quick links and shared links
CREATE POLICY "Users can view their own and shared quick links" 
ON quick_links FOR SELECT 
USING (
  auth.uid() = user_id OR 
  (is_shared = true)
);

-- Policy: Users can insert their own quick links
CREATE POLICY "Users can insert their own quick links" 
ON quick_links FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own quick links
CREATE POLICY "Users can update their own quick links" 
ON quick_links FOR UPDATE 
USING (auth.uid() = user_id);

-- Policy: Users can delete their own quick links
CREATE POLICY "Users can delete their own quick links" 
ON quick_links FOR DELETE 
USING (auth.uid() = user_id);

-- Create index for better performance on user_id and is_shared
CREATE INDEX IF NOT EXISTS quick_links_user_id_idx ON quick_links(user_id);
CREATE INDEX IF NOT EXISTS quick_links_is_shared_idx ON quick_links(is_shared);
CREATE INDEX IF NOT EXISTS quick_links_category_idx ON quick_links(category);

-- Add comments for documentation
COMMENT ON TABLE public.quick_links IS 'Stores quick links for users';
COMMENT ON COLUMN public.quick_links.user_id IS 'References auth.users.id';
COMMENT ON COLUMN public.quick_links.is_shared IS 'Whether the link is shared with all users';
COMMENT ON COLUMN public.quick_links.category IS 'Category for organizing links (e.g., Recruitment, Sales, Forms)';

-- Grant necessary permissions
GRANT ALL ON quick_links TO authenticated;
GRANT ALL ON quick_links TO service_role;
