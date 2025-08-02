import { supabase } from '../lib/supabaseClient';

export const getDeals = async (userId) => {
  const { data, error } = await supabase
    .from('tiger_deals')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

export const getDealById = async (id) => {
  const { data, error } = await supabase
    .from('tiger_deals')
    .select('id, deal_name, deal_update, account, contact, created_at, updated_at')
    .eq('id', id)
    .single();
    
  if (error) throw error;
  return data;
};

export const createDeal = async (deal) => {
  const { data, error } = await supabase
    .from('tiger_deals')
    .insert([{
      deal_name: deal.deal_name,
      deal_update: deal.deal_update,
      user_id: deal.user_id,
      account: deal.account,
      contact: deal.contact
    }])
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const updateDeal = async (id, updates) => {
  const { data, error } = await supabase
    .from('tiger_deals')
    .update({ 
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const deleteDeal = async (id) => {
  const { error } = await supabase
    .from('tiger_deals')
    .delete()
    .eq('id', id);
    
  if (error) throw error;
};
