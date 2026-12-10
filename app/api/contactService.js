import { supabase } from '../lib/supabase';

// POST: Save a contact form message
export const saveContactMessage = async ({
  name,
  email,
  phone = '',
  subject,
  message,
}) => {
  const payload = {
    name: name?.trim(),
    email: email?.trim(),
    phone: phone?.trim() || null,
    subject: subject?.trim(),
    message: message?.trim(),
  };

  // No .select() — anon only needs INSERT (more secure)
  const { error } = await supabase
    .from('ContactMessages')
    .insert([payload]);

  if (error) {
    console.error('ContactMessages API Error:', error.message);
    throw error;
  }

  return true;
};
