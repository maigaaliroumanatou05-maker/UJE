-- 1. Create a new storage bucket named 'proofs'
insert into storage.buckets (id, name, public) 
values ('proofs', 'proofs', true)
on conflict (id) do nothing;

-- 2. Allow public access to read any proof
create policy "Public Access to Proofs"
  on storage.objects for select
  using ( bucket_id = 'proofs' );

-- 3. Allow authenticated users to upload their own proofs
create policy "Users can upload their own proofs"
  on storage.objects for insert
  with check (
    bucket_id = 'proofs' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- 4. Allow authenticated users to update their own proofs
create policy "Users can update their own proofs"
  on storage.objects for update
  using (
    bucket_id = 'proofs' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- 5. Allow authenticated users to delete their own proofs
create policy "Users can delete their own proofs"
  on storage.objects for delete
  using (
    bucket_id = 'proofs' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );
