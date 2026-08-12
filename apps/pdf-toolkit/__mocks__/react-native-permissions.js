module.exports = {
  PERMISSIONS: {
    ANDROID: {
      READ_MEDIA_IMAGES: 'android.permission.READ_MEDIA_IMAGES',
      READ_EXTERNAL_STORAGE: 'android.permission.READ_EXTERNAL_STORAGE',
      CAMERA: 'android.permission.CAMERA',
    },
    IOS: {
      PHOTO_LIBRARY: 'ios.permission.PHOTO_LIBRARY',
      CAMERA: 'ios.permission.CAMERA',
    },
  },
  RESULTS: {
    UNAVAILABLE: 'unavailable',
    BLOCKED: 'blocked',
    DENIED: 'denied',
    GRANTED: 'granted',
    LIMITED: 'limited',
  },
  check: jest.fn(async () => 'granted'),
  request: jest.fn(async () => 'granted'),
};
