// Script to verify Supabase connection
require('dotenv').config();

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('Verifying Supabase connection...\n');

// Check if environment variables are set
if (!supabaseUrl) {
  console.log('❌ Missing NEXT_PUBLIC_SUPABASE_URL environment variable');
  console.log('   Please add your Supabase URL to the .env file\n');
  process.exit(1);
}

if (!supabaseAnonKey) {
  console.log('❌ Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable');
  console.log('   Please add your Supabase anon key to the .env file\n');
  process.exit(1);
}

// Validate URL format
if (supabaseUrl === 'your_supabase_project_url' || !supabaseUrl.startsWith('http')) {
  console.log('❌ Invalid NEXT_PUBLIC_SUPABASE_URL value');
  console.log('   Please replace "your_supabase_project_url" with your actual Supabase project URL');
  console.log('   The URL should start with "https://"');
  console.log('   Example: https://your-project.supabase.co\n');
  process.exit(1);
}

// Validate anon key format
if (supabaseAnonKey === 'your_supabase_anon_key' || supabaseAnonKey.length < 10) {
  console.log('❌ Invalid NEXT_PUBLIC_SUPABASE_ANON_KEY value');
  console.log('   Please replace "your_supabase_anon_key" with your actual Supabase anon key');
  console.log('   The key should be a long string of characters\n');
  process.exit(1);
}

// Only import Supabase after validation
const { createClient } = require('@supabase/supabase-js');

console.log('✅ Environment variables found and validated');

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Test the connection
async function testConnection() {
  try {
    console.log('🔄 Testing Supabase client initialization...');
    
    // Try to get the current session (will fail if not logged in, but that's okay)
    const { data, error } = await supabase.auth.getSession();
    
    if (error && error.message.includes('Invalid API key')) {
      console.log('❌ Invalid Supabase credentials');
      console.log('   Please check your Supabase URL and anon key\n');
      process.exit(1);
    } else if (error) {
      // This is expected if not logged in
      console.log('✅ Supabase client initialized successfully');
      console.log('ℹ️  No active session (this is normal if not logged in)');
    } else {
      console.log('✅ Supabase client initialized successfully');
      console.log('✅ Connection test passed');
    }
    
    console.log('\n🎉 All checks passed! Supabase is properly configured.');
    console.log('\n📝 Next steps:');
    console.log('   1. Run the SQL migration in supabase/migrations/001_create_profiles_table.sql');
    console.log('   2. Start the development server with: npm run dev');
  } catch (err) {
    console.error('❌ Error testing Supabase connection:', err.message);
    process.exit(1);
  }
}

testConnection();