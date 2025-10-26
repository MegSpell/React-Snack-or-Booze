import axios from 'axios';
import Api from '../Api';

jest.mock('axios');

describe('SnackOrBoozeApi', () => {
  afterEach(() => jest.clearAllMocks());

  test('getSnacks returns data', async () => {
    const mock = [{ id: 'chips', name: 'Chips' }];
    axios.get.mockResolvedValueOnce({ data: mock });
    const res = await Api.getSnacks();
    expect(axios.get).toHaveBeenCalledWith('http://localhost:5000/snacks');
    expect(res).toEqual(mock);
  });

  test('getDrinks returns data', async () => {
    const mock = [{ id: 'martini', name: 'Martini' }];
    axios.get.mockResolvedValueOnce({ data: mock });
    const res = await Api.getDrinks();
    expect(axios.get).toHaveBeenCalledWith('http://localhost:5000/drinks');
    expect(res).toEqual(mock);
  });

  test('addSnack posts and returns created item', async () => {
    const payload = { id: 'chips', name: 'Chips' };
    axios.post.mockResolvedValueOnce({ data: payload });
    const res = await Api.addSnack(payload);
    expect(axios.post).toHaveBeenCalledWith('http://localhost:5000/snacks', payload);
    expect(res).toEqual(payload);
  });

  test('addDrink posts and returns created item', async () => {
    const payload = { id: 'martini', name: 'Martini' };
    axios.post.mockResolvedValueOnce({ data: payload });
    const res = await Api.addDrink(payload);
    expect(axios.post).toHaveBeenCalledWith('http://localhost:5000/drinks', payload);
    expect(res).toEqual(payload);
  });
});
