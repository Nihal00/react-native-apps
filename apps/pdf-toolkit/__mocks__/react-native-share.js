module.exports = {
  __esModule: true,
  default: {
    open: jest.fn(async () => ({ success: true, message: '' })),
    shareSingle: jest.fn(async () => ({ success: true, message: '' })),
    isPackageInstalled: jest.fn(async () => ({ isInstalled: false, message: '' })),
    Social: {},
  },
};
