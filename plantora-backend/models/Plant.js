const { v4: uuidv4 } = require('uuid');
const supabase = require('../config/database');

class Plant {
  static async create(plantData, userId) {
    const { data, error } = await supabase
      .from('plants')
      .insert([
        {
          id: uuidv4(),
          user_id: userId,
          name: plantData.name,
          scientific_name: plantData.scientific_name || '',
          health_score: plantData.health_score || 0,
          status: plantData.status || 'healthy',
          last_watered: plantData.last_watered || new Date().toISOString()
        }
      ])
      .select()
      .single();

    if (error) throw new Error(`Failed to create plant: ${error.message}`);
    return data;
  }

  static async findAll(userId) {
    const { data, error } = await supabase
      .from('plants')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Failed to fetch plants: ${error.message}`);
    return data;
  }

  static async findById(id, userId) {
    const { data, error } = await supabase
      .from('plants')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error) throw new Error(`Plant not found: ${error.message}`);
    return data;
  }

  static async update(id, plantData, userId) {
    const { data, error } = await supabase
      .from('plants')
      .update(plantData)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw new Error(`Failed to update plant: ${error.message}`);
    return data;
  }

  static async delete(id, userId) {
    const { error } = await supabase
      .from('plants')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw new Error(`Failed to delete plant: ${error.message}`);
    return { message: 'Plant deleted successfully' };
  }
}

module.exports = Plant;
