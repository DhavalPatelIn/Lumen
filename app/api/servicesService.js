import { supabase } from '../lib/supabase';
import { slugify } from '../lib/slugify';

// GET: Fetch all Services rows
export const getServices = async () => {
  const { data, error } = await supabase
    .from('Services')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Services API Error:', error.message);
    throw error;
  }

  return data ?? [];
};

// GET: Fetch a single Service row by id
export const getService = async (id) => {
  const { data, error } = await supabase
    .from('Services')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;

  return data;
};

// GET: Fetch a single Service row by title slug
export const getServiceBySlug = async (slug) => {
  const services = await getServices();
  return (
    services.find((service) => {
      const title = service.Title || service.title || '';
      return slugify(title) === slug;
    }) ?? null
  );
};
