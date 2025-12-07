// Simple test to check if server is responding
import fetch from 'node-fetch';

async function testAPI() {
  try {
    console.log('Testing backend API...\n');
    
    // Test root endpoint
    const rootResponse = await fetch('http://localhost:5000/');
    const rootData = await rootResponse.json();
    console.log('✓ Root endpoint:', rootData);
    
    // Test team-member endpoint (should fail without auth)
    try {
      const teamResponse = await fetch('http://localhost:5000/team-member');
      console.log('Team member endpoint status:', teamResponse.status);
      const teamData = await teamResponse.json();
      console.log('Team member response:', teamData);
    } catch (err) {
      console.log('✗ Team member endpoint error:', err.message);
    }
    
    console.log('\nAPI test complete!');
  } catch (error) {
    console.error('Error testing API:', error.message);
  }
}

testAPI();
