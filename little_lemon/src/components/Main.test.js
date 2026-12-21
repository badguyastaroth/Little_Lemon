import { initializeTimes, updateTimes } from './Main';

beforeEach(() => {
  window.fetchAPI = jest.fn(() => ['17:30', '20:00']);
});

afterEach(() => {
  delete window.fetchAPI;
});

test('initializeTimes returns the times for today', () => {
  expect(initializeTimes()).toEqual(['17:30', '20:00']);
  expect(window.fetchAPI.mock.calls[0][0].toDateString()).toBe(new Date().toDateString());
});

test('updateTimes returns the times for the selected date', () => {
  expect(updateTimes([], { date: '2027-01-05' })).toEqual(['17:30', '20:00']);
  expect(window.fetchAPI.mock.calls[0][0].getDate()).toBe(5);
});

test('updateTimes keeps the state when the date is empty', () => {
  const state = ['18:00'];
  expect(updateTimes(state, { date: '' })).toBe(state);
});
