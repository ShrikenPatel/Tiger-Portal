-- Enable RLS on todo table
ALTER TABLE todo ENABLE ROW LEVEL SECURITY;

-- Allow users to view their own todos
CREATE POLICY "Users can view their own todos" 
ON todo FOR SELECT 
USING (auth.uid() = user_id);

-- Allow users to insert their own todos
CREATE POLICY "Users can insert their own todos"
ON todo FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own todos
CREATE POLICY "Users can update their own todos"
ON todo FOR UPDATE
USING (auth.uid() = user_id);

-- Allow users to delete their own todos
CREATE POLICY "Users can delete their own todos"
ON todo FOR DELETE
USING (auth.uid() = user_id);
