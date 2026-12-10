import { supabase } from '../lib/supabase';

// GET: Fetch all active HeroSection rows
export const getHomepageSections = async () => {
  const { data, error } = await supabase
    .from('HeroSection')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('HeroSection API Error:', error.message);
    throw error;
  }

  return data ?? [];
};

// GET: Fetch a single HeroSection row
export const getHomepageSection = async (id) => {
  const { data, error } = await supabase
    .from('HeroSection')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;

  return data;
};
