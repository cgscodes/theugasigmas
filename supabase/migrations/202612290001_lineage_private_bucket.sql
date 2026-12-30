insert into storage.buckets (id, name, public)
values ('lineage-archive', 'lineage-archive', false)
on conflict (id) do update set public = false;

drop policy if exists "Dedicated lineage archive account can list and download" on storage.objects;
create policy "Dedicated lineage archive account can list and download"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'lineage-archive'
  and (auth.jwt() ->> 'email') = 'theugasigmas@gmail.com'
);
