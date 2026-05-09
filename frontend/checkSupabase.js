import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function check() {
  console.log('Checking Supabase connection...');
  console.log('URL:', supabaseUrl);
  
  const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
  if (bucketError) {
    console.error('Bucket Error:', bucketError);
  } else {
    console.log('Buckets:', buckets.map(b => b.name));
  }
  
  console.log('Attempting a test upload...');
  const testFile = new Blob(['test content'], { type: 'text/plain' });
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('movies')
    .upload('test.txt', testFile, { upsert: true });

  if (uploadError) {
    console.error('Upload Error Details:', JSON.stringify(uploadError, null, 2));
  } else {
    console.log('Upload successful:', uploadData);
  }
}

check();
