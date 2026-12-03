-- Copy tweak: remove the name reference from the Front Porch description.
update public.spaces
set description = 'Introduce yourself, share a photo, or tell us how your week is going. Everybody starts here.'
where slug = 'front-porch';
