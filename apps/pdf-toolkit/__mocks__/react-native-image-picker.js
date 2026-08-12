module.exports = {
  launchImageLibrary: jest.fn(async () => ({ didCancel: true, assets: [] })),
  launchCamera: jest.fn(async () => ({ didCancel: true, assets: [] })),
};
