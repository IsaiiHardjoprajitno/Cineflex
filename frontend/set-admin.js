import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import readline from 'readline';

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('Error: VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in your .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter the email of the user you want to make ADMIN: ', async (email) => {
  try {
    // 1. Find user by email
    const { data: { users }, error: findError } = await supabase.auth.admin.listUsers();
    
    if (findError) throw findError;
    
    const user = users.find(u => u.email === email);
    
    if (!user) {
      console.error(`User with email ${email} not found.`);
      rl.close();
      return;
    }

    console.log(`Found user: ${user.id} (${user.email})`);

    // 2. Update metadata
    const { data: updatedUser, error: updateError } = await supabase.auth.admin.updateUserById(
      user.id,
      { user_metadata: { ...user.user_metadata, role: 'admin' } }
    );

    if (updateError) throw updateError;

    console.log('Successfully updated user role to admin!');
    console.log('The user will need to re-login to see the changes.');

  } catch (err) {
    console.error('An error occurred:', err.message);
  } finally {
    rl.close();
  }
});
