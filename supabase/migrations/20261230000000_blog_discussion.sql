begin;

create schema if not exists blog_private;
revoke all on schema blog_private from public, anon, authenticated;

create table if not exists blog_private.likes (
  post text not null,
  reader text not null,
  primary key (post, reader)
);

create table if not exists blog_private.comments (
  id bigint generated always as identity primary key,
  post text not null,
  reader text not null,
  name text not null check (length(name) between 1 and 40),
  message text not null check (length(message) between 1 and 1000),
  created timestamptz not null default clock_timestamp()
);

create index if not exists comments_by_post on blog_private.comments (post, id desc);
create index if not exists comments_by_reader on blog_private.comments (post, reader, created desc);
alter table blog_private.likes enable row level security;
alter table blog_private.comments enable row level security;
revoke all on blog_private.likes, blog_private.comments from public, anon, authenticated;

-- Only this function can access the tables on behalf of visitors.
-- Reader tokens are bearer credentials. Never return them in discussion data.
create or replace function public.blog_discussion(
  p_post text, p_reader text, p_action text,
  p_liked boolean default null, p_name text default null,
  p_message text default null, p_id bigint default null
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  if p_post is null or p_post !~ '^[a-z0-9-]{1,200}$'
     or p_reader is null or p_reader !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid post or reader' using errcode = '22023';
  end if;

  case p_action
    when 'read' then null;
    when 'like' then
      if p_liked is null then
        raise exception 'Missing like state' using errcode = '22023';
      elsif p_liked then
        insert into blog_private.likes (post, reader) values (p_post, p_reader)
          on conflict do nothing;
      else
        delete from blog_private.likes where post = p_post and reader = p_reader;
      end if;
    when 'comment' then
      if coalesce(length(p_name), 0) > 40 or p_message is null
          or p_message !~ '[^[:space:]]' or length(p_message) > 1000 then
        raise exception 'Invalid comment' using errcode = '22023';
      end if;
      perform pg_advisory_xact_lock(hashtext(p_post), hashtext(p_reader));
      if exists (
        select 1 from blog_private.comments where post = p_post and reader = p_reader
          and created > clock_timestamp() - interval '5 seconds'
      ) then
        raise exception 'Please wait before commenting again' using errcode = 'PT429';
      end if;
      insert into blog_private.comments (post, reader, name, message)
        values (p_post, p_reader, coalesce(nullif(btrim(p_name), ''), 'Anonymous'), btrim(p_message));
    when 'delete' then
      delete from blog_private.comments
        where post = p_post and reader = p_reader and id = p_id;
    else
      raise exception 'Invalid action' using errcode = '22023';
  end case;

  return jsonb_build_object(
    'likes', (select count(*) from blog_private.likes where post = p_post),
    'liked', exists(select 1 from blog_private.likes where post = p_post and reader = p_reader),
    'comments', coalesce((
      select jsonb_agg(to_jsonb(c) order by c.id desc) from (
        select id, name, message, floor(extract(epoch from created) * 1000)::bigint as created,
               (reader = p_reader)::int as mine
          from blog_private.comments where post = p_post order by id desc limit 100
      ) c
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.blog_discussion(text,text,text,boolean,text,text,bigint) from public;
grant execute on function public.blog_discussion(text,text,text,boolean,text,text,bigint) to anon, authenticated;
notify pgrst, 'reload schema';
commit;
