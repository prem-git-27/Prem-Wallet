/*
  # Create Finance Application Schema

  ## Overview
  This migration sets up the complete database schema for a personal finance tracking application.

  ## New Tables
  
  ### `transactions`
  Core table for storing all financial transactions (both income and expenses)
  - `id` (uuid, primary key) - Unique identifier for each transaction
  - `user_id` (uuid, foreign key) - References auth.users, links transaction to owner
  - `title` (text) - Description of the transaction
  - `amount` (numeric) - Transaction amount (always positive, type determines if income/expense)
  - `category` (text) - Category for organizing transactions (e.g., "Salary", "Food", "Rent")
  - `type` (text) - Either "income" or "expense"
  - `date` (date) - Date when transaction occurred
  - `created_at` (timestamptz) - Timestamp when record was created
  
  ## Security
  
  ### Row Level Security (RLS)
  - RLS is enabled on the `transactions` table
  - Users can only view their own transactions
  - Users can only insert transactions for themselves
  - Users can only update their own transactions
  - Users can only delete their own transactions
  
  ### Policies
  Four separate policies are created for fine-grained access control:
  1. **SELECT policy**: Allows authenticated users to read only their own transactions
  2. **INSERT policy**: Allows authenticated users to create transactions linked to their account
  3. **UPDATE policy**: Allows authenticated users to modify only their own transactions
  4. **DELETE policy**: Allows authenticated users to remove only their own transactions

  ## Notes
  - All monetary amounts are stored as numeric type for precision
  - Transaction types are stored as text for flexibility (consider adding CHECK constraint in future)
  - Timestamps use timestamptz for timezone awareness
  - Foreign key constraint ensures referential integrity with auth.users
*/

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  amount numeric NOT NULL CHECK (amount > 0),
  category text NOT NULL,
  type text NOT NULL CHECK (type IN ('income', 'expense')),
  date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Policy for SELECT: Users can view their own transactions
CREATE POLICY "Users can view own transactions"
  ON transactions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy for INSERT: Users can create their own transactions
CREATE POLICY "Users can create own transactions"
  ON transactions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy for UPDATE: Users can update their own transactions
CREATE POLICY "Users can update own transactions"
  ON transactions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Policy for DELETE: Users can delete their own transactions
CREATE POLICY "Users can delete own transactions"
  ON transactions
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS transactions_user_id_idx ON transactions(user_id);
CREATE INDEX IF NOT EXISTS transactions_date_idx ON transactions(date DESC);
CREATE INDEX IF NOT EXISTS transactions_type_idx ON transactions(type);