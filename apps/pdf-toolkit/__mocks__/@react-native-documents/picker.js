// Manual Jest mock (Jest auto-uses __mocks__/<pkg>.js for node_modules packages, no
// jest.mock() call needed). The real native module isn't linked in the Jest process.
module.exports = {
  pick: jest.fn(async () => []),
  types: { pdf: 'application/pdf', images: 'image/*' },
  errorCodes: { OPERATION_CANCELED: 'OPERATION_CANCELED' },
  isErrorWithCode: jest.fn(() => false),
};
