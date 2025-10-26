// Manual mock for axios so Jest doesn't try to load the ESM build.
const axios = {
  get: jest.fn(),
  post: jest.fn(),
};

export default axios;
