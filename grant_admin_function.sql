CREATE OR REPLACE FUNCTION grant_admin_role(user_email TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_user_id UUID;
BEGIN
  -- Find the user_id from the auth.users table based on email
  SELECT id INTO target_user_id FROM auth.users WHERE email = user_email;

  -- If user is not found, raise an exception
  IF target_user_id IS NULL THEN
    RAISE EXCEPTION 'User with email % not found', user_email;
  END IF;

  -- Insert the admin role for the user, ignoring if it already exists
  INSERT INTO public.user_roles (user_id, role)
  VALUES (target_user_id, 'admin')
  ON CONFLICT (user_id, role) DO NOTHING;
END;
$$;