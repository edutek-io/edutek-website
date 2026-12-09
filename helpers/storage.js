export const USER_TOKEN = {
  get: () => localStorage?.getItem('userToken'),
  set: (newValue) => {
    localStorage?.setItem('userToken', `Bearer ${newValue}`);
  },
  delete: () => localStorage?.removeItem('userToken'),
}

export const USER_VIEW_MODE = {
  get: () => localStorage?.getItem('userViewMode'),
  set: (newValue) => {
    localStorage?.setItem('userViewMode', newValue);
  },
  delete: () => localStorage?.removeItem('userViewMode'),
};