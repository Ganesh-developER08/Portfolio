// Test script to check download functionality
console.log("Testing resume download...");

// Check if we can access the PDF file
fetch('/Ganesh_Kamble_Resume.pdf')
  .then(response => {
    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers.get('content-type'));
    
    if (response.ok) {
      console.log('✅ PDF file accessible');
      return response.blob();
    } else {
      console.log('❌ PDF file not accessible');
    }
  })
  .then(blob => {
    if (blob) {
      console.log('✅ PDF blob created, size:', blob.size);
      console.log('✅ Download should work properly');
    }
  })
  .catch(error => {
    console.log('❌ Error accessing PDF:', error);
  });

