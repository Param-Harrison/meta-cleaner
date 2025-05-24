// This is a no-op script since we're not signing the app
// It's here to prevent the build from hanging
module.exports = async function notarizing() {
  console.log('Skipping notarization - app is not signed');
  return;
}; 