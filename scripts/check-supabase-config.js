// Script to check Supabase configuration
require('dotenv').config();

console.log('🔍 Checking Supabase Configuration...\n');

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('Environment Variables:');
console.log('=====================');
console.log(`NEXT_PUBLIC_SUPABASE_URL: ${supabaseUrl || 'NOT SET'}`);
console.log(`NEXT_PUBLIC_SUPABASE_ANON_KEY: ${supabaseAnonKey ? `${supabaseAnonKey.substring(0, 10)}...` : 'NOT SET'}\n`);

// Check if variables are set
if (!supabaseUrl) {
  console.log('❌ ERROR: NEXT_PUBLIC_SUPABASE_URL is not set');
  console.log('   Please add your Supabase project URL to the .env file\n');
  process.exit(1);
}

if (!supabaseAnonKey) {
  console.log('❌ ERROR: NEXT_PUBLIC_SUPABASE_ANON_KEY is not set');
  console.log('   Please add your Supabase anon key to the .env file\n');
  process.exit(1);
}

// Validate URL format
if (supabaseUrl === 'your_supabase_project_url') {
  console.log('❌ ERROR: NEXT_PUBLIC_SUPABASE_URL is still set to the placeholder value');
  console.log('   Please replace "your_supabase_project_url" with your actual Supabase project URL\n');
  process.exit(1);
}

if (!supabaseUrl.startsWith('http')) {
  console.log('❌ ERROR: NEXT_PUBLIC_SUPABASE_URL is not a valid URL');
  console.log('   The URL should start with "https://"');
  console.log(`   Current value: ${supabaseUrl}\n`);
  process.exit(1);
}

// Validate anon key format
if (supabaseAnonKey === 'your_supabase_anon_key') {
  console.log('❌ ERROR: NEXT_PUBLIC_SUPABASE_ANON_KEY is still set to the placeholder value');
  console.log('   Please replace "your_supabase_anon_key" with your actual Supabase anon key\n');
  process.exit(1);
}

if (supabaseAnonKey.length < 10) {
  console.log('❌ ERROR: NEXT_PUBLIC_SUPABASE_ANON_KEY appears to be invalid');
  console.log('   The anon key should be a long string of characters\n');
  process.exit(1);
}

console.log('✅ Configuration looks good!');
console.log('   NEXT_PUBLIC_SUPABASE_URL appears to be valid');
console.log('   NEXT_PUBLIC_SUPABASE_ANON_KEY appears to be valid\n');

console.log('📝 Next steps:');
console.log('   1. Restart your development server to load the new environment variables');
console.log('   2. Run "npm run dev" to start the application');
console.log('   3. Test the authentication flows\n');

console.log('💡 Tips:');
console.log('   - If you continue to see errors, make sure to restart your development server');
console.log('   - Check that there are no extra spaces in your environment variables');
console.log('   - Ensure your Supabase project is properly configured\n');