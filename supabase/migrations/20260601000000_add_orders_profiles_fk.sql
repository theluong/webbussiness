-- Add direct FK from orders.user_id to profiles.id
-- This enables PostgREST resource embedding for admin API queries

-- First, ensure all existing orders.user_id have a matching profile
INSERT INTO public.profiles (id, email)
SELECT DISTINCT o.user_id, u.email
FROM public.orders o
JOIN auth.users u ON u.id = o.user_id
LEFT JOIN public.profiles p ON p.id = o.user_id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

-- Add the foreign key constraint
ALTER TABLE public.orders
DROP CONSTRAINT IF EXISTS orders_user_id_fkey CASCADE;

ALTER TABLE public.orders
ADD CONSTRAINT orders_user_id_fkey
FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

-- Also fix wishlists.user_id for consistency
INSERT INTO public.profiles (id, email)
SELECT DISTINCT w.user_id, u.email
FROM public.wishlists w
JOIN auth.users u ON u.id = w.user_id
LEFT JOIN public.profiles p ON p.id = w.user_id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.wishlists
DROP CONSTRAINT IF EXISTS wishlists_user_id_fkey CASCADE;

ALTER TABLE public.wishlists
ADD CONSTRAINT wishlists_user_id_fkey
FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;
