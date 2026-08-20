// Manual Jest mock (Jest auto-uses __mocks__/<pkg>.js for node_modules packages, no
// jest.mock() call needed). The real native module isn't linked in the Jest process.
module.exports = {
  __esModule: true,
  default: {
    createResizedImage: jest.fn(async (uri, width, height) => ({
      uri,
      path: uri.replace('file://', ''),
      name: 'resized.jpg',
      size: 0,
      width,
      height,
    })),
  },
};
