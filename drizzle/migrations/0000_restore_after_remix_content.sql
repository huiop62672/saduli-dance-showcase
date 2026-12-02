CREATE OR REPLACE FUNCTION public.grant_allowlisted_admin()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NEW.email_confirmed_at IS NOT NULL AND NEW.email IS NOT NULL
     AND EXISTS (SELECT 1 FROM public.admin_allowlist WHERE email = lower(NEW.email)) THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.grant_allowlisted_admin() FROM PUBLIC, anon, authenticated;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_confirmed_grant_admin') THEN
    CREATE TRIGGER on_auth_user_confirmed_grant_admin
    AFTER INSERT OR UPDATE OF email_confirmed_at ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.grant_allowlisted_admin();
  END IF;
END $$;

insert into public.admin_allowlist (email, note)
select 'nempogarut+admin@gmail.com', 'nempoadmin'
where not exists (select 1 from public.admin_allowlist where email = 'nempogarut+admin@gmail.com');

insert into public.profiles (id, username, display_name, created_at)
select u.id, 'nempoteam', 'Nempo Team', now() from auth.users u
where u.email = 'nempoteam@nempo.id'
and not exists (select 1 from public.profiles p where p.id = u.id);

insert into public.team_members (user_id, active, created_at)
select u.id, true, now() from auth.users u
where u.email = 'nempoteam@nempo.id'
and not exists (select 1 from public.team_members t where t.user_id = u.id);

insert into public.banners (builtin_key, title, subtitle, description, btn_text, link, accent, category, sort_order, active) values
('kala-muda-welcome', 'Ayo gabung komunitas anak muda', null, 'Kumpul, berkarya, dan tumbuh bareng Kala Muda — komunitas anak muda Garut.', null, null, null, null, 0, true),
('pasar-seni', 'Pasar Seni Garut', 'Coming Soon', 'Coming Soon 2027 · Garut, Jawa Barat', 'Lihat acaranya', '/pasar-seni-garut-2026', '#8C1D18', 'Coming Soon 2027', 1, true),
('lomba', 'Pasanggiri Jaipong', 'Lomba', 'Coming Soon 2027 · TK sampai SMP–SMA · Kuota 25 tiap kategori', 'Daftar lomba', '/lomba', '#B7791F', 'Road to Pasar Seni 2027', 2, true),
('layanan-event-organizer', 'Acara lebih tertata', 'Event Organizer', 'Dari konsep sampai pelaksanaan, kami bantu acara berjalan lebih rapi.', 'Rencanakan event', '/event-organizer', '#6366F1', 'Event Organizer', 3, true),
('layanan-wedding-organizer', 'Hari bahagia, dirancang rapi', 'Wedding Organizer', 'Rangkaian pernikahan terencana dengan tim yang menjaga setiap detail.', 'Rencanakan wedding', '/wedding-organizer', '#DB2777', 'Wedding Organizer', 4, true),
('layanan-sosmed-management', 'Brand tampil konsisten', 'Sosmed Management', 'Kelola strategi konten dan media sosial agar brand lebih konsisten.', 'Kelola sosmed', '/sosmed-management', '#E11D48', 'Sosmed Management', 5, true),
('layanan-wedding-invitation', 'Undangan terasa personal', 'Wedding Invitation', 'Bagikan cerita hari bahagia lewat undangan digital yang praktis.', 'Buat undangan', '/wedding-invitation', '#7C3AED', 'Wedding Invitation', 6, true),
('layanan-web-development', 'Website untuk bisnis Anda', 'Web Development', 'Website responsif untuk memperkuat layanan dan identitas bisnis.', 'Bangun website', '/web-development', '#0EA5E9', 'Web Development', 7, true),
('layanan-design-creative', 'Visual kreatif untuk brand', 'Design Creative', 'Materi visual yang selaras dengan karakter dan tujuan brand.', 'Lihat layanan kreatif', '/design-creative', '#D97706', 'Design Creative', 8, true),
('layanan-talent', 'Talenta lokal siap bersinar', 'Talent Management', 'Kembangkan potensi talenta lokal lewat manajemen dan kolaborasi.', 'Jelajahi talenta', '/talent', '#8B5CF6', 'Talent Management', 9, true),
('layanan-business-system', 'Operasional lebih terhubung', 'Business System', 'Rapikan proses bisnis dengan sistem digital yang saling terhubung.', 'Lihat sistem bisnis', '/business-system', '#0F766E', 'Business System', 10, true)
on conflict (builtin_key) where builtin_key is not null do nothing;

insert into public.partners (name, color, sort_order, active)
select v.name, v.color, v.ord, true from (values
 ('Good Story Cafe','#c8a24a',1),('Temu Tarung','#e63946',2),('Kopi Jaya','#c77c3c',3),('Domusa','#7b61ff',4),('Biang Coffee','#a0522d',5),('Nazumi Cafe','#2a9d8f',6),('GGS Beauty','#d6336c',7)
) v(name,color,ord) where not exists (select 1 from public.partners p where p.name = v.name);

insert into public.portfolio_events (slug, name, location, start_date, end_date, badge, category, builtin_poster, link, active)
select v.slug, v.name, v.location, v.start_date, v.end_date, v.badge, v.category, v.builtin_poster, v.link, true from (values
 ('secangkir-kopi-biang-2025','Secangkir Kopi dengan Alunan Musik Tradisi di Akhir Tahun','Biang','2025-12-31'::date,null::date,'Musik Tradisi','Musik','secangkir-kopi-biang-2025',null::text),
 ('university-coffee-night-2026','University Coffee Night','Domusa','2026-01-18'::date,null::date,'Coffee Night','Musik','university-coffee-night-2026',null::text),
 ('lalana-pagi-2026','Lalana Pagi','Kopi Jaya','2026-02-01'::date,null::date,'Acara Pagi','Budaya','lalana-pagi-2026',null::text),
 ('ngahiji-boboran-siam-2026','Ngahiji dina Kebagjaan Boboran Siam','Situ Bagendit','2026-03-23'::date,null::date,'Boboran Siam','Budaya','ngahiji-boboran-siam-2026',null::text),
 ('temu-tarung-2026','Temu Tarung','SOR','2026-06-20'::date,'2026-06-21'::date,'Olahraga','Olahraga','temu-tarung-2026','https://www.instagram.com/p/DZEkb52hIHF/'),
 ('night-out-maxi-2026','Night Out Maxi','Temu Space','2026-08-22'::date,null::date,'Night Out','Musik','night-out-maxi-2026',null::text),
 ('color-the-beat-2026','Color The Beat','Biang','2026-08-29'::date,null::date,'Musik','Musik','color-the-beat-2026',null::text),
 ('riuh-rona-2026','Riuh Rona','Maru','2026-09-05'::date,null::date,'Event','Musik','riuh-rona-2026',null::text),
 ('opening-ggs-2026','Grand Opening GGS Beauty','GGS Beauty','2026-10-18'::date,null::date,'Opening','Opening','opening-ggs-2026',null::text),
 ('musicomedy-night-2026','MusiComedy Night','Good Story Cafe','2026-11-04'::date,null::date,'Musik & Komedi','Musik','musicomedy-night-2026','https://www.instagram.com/p/DfMTZ0GM2Bj/'),
 ('bajidoran-dj-2026','Bajidoran & DJ','Good Story Cafe','2026-11-20'::date,null::date,'Jaipong × DJ','Musik','bajidoran-dj-2026','https://www.instagram.com/p/DfzcOY0B5Wq/'),
 ('bajidoran-dj-27-november-2026','Bajidoran DJ','Good Story Cafe','2026-11-27'::date,null::date,'Jaipong × DJ','Musik','bajidoran-dj-27-november-2026','https://www.instagram.com/p/DgNK4o4sRLW/')
) v(slug,name,location,start_date,end_date,badge,category,builtin_poster,link)
on conflict (slug) do nothing;

insert into public.events (slug, name, title, category, date, time_start, time_end, location, description, organizer, price, guest_stars, image, banner_image, active, featured, crew_active, allow_voucher, service_fee_percent, visitors)
select 'musicomedy-night', 'MusiComedy Night', 'MusiComedy Night', 'Musik', '2026-11-04', '15:00', '23:00', 'Good Story Cafe, Jl. Sudirman Copong No. 11, Garut', 'Malam musik dan komedi bareng NEMPO.ID × Kala Muda di Good Story Cafe.', 'NEMPO.ID × Kala Muda', 0, '[{"name":"Saduli Ragap","role":"Bintang Tamu"}]'::jsonb, '/images/events/musicomedy-night-poster.webp', '/images/events/musicomedy-night-poster.webp', true, true, false, false, 0, 0
where not exists (select 1 from public.events where slug = 'musicomedy-night');