import { showToastError } from '../components/CustomToast/CustomToast';
import classnames from "classnames";

export const handleToastError = (
    error,
    translate,
    replace = undefined,
    showNormalMsg = false,
  ) => {
    console.log('error', error);
    if (typeof error?.response?.data?.errors?.[0]?.msg === 'string') {
      showToastError(error.response.data.errors[0].msg);
      if (
        error.response.data.errors[0].msg ===
          translate.message.permissionDenied &&
        typeof replace === 'function'
      ) {
        replace('/');
      }
    } else if (
      // showNormalMsg &&
      error?.response?.data &&
      typeof error.response.data === 'string' &&
      error?.response?.status !== 404
    ) {
      showToastError(error.response.data);
    } else {
      showToastError(translate.message.errorMessage);
    }
  };

  export function setLocalStorageWithExpiry(key, value, ttl) {
  const now = new Date();
  const item = {
    value: value,
    expiry: now.getTime() + ttl,
  };
  localStorage.setItem(key, JSON.stringify(item));
}

export function getLocalStorageWithExpiry(key) {
  const itemStr = localStorage.getItem(key);
  // if the item doesn't exist, return null
  console.log(itemStr);
  if (!itemStr) {
    return null;
  }
  const item = JSON.parse(itemStr);
  const now = new Date();
  // compare the expiry time of the item with the current time
  if (now.getTime() > item.expiry) {
    // If the item is expired, delete the item from storage
    // and return null
    localStorage.removeItem(key);
    return null;
  }
  return {
    ...item,
    expiry: now.getTime() > item.expiry ? 0 : item.expiry,
    cooldown: now.getTime() > item.expiry ? 0 : item.expiry - now.getTime(),
  };
}

export const parseHtml = (content, className) => {
  if (!content) return <div />;
  return (
      <div className={classnames("unreset", className)} dangerouslySetInnerHTML={{ __html: content }} />
  );
};

export const isJSONString = (str) => {
  try {
    JSON.parse(str);
  } catch (e) {
    return false;
  }
  return true;
}

