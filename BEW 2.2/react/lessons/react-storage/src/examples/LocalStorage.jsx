const LocalStorageExample = () => {
  // Set item in local storage
  localStorage.setItem("username", "JohnDoe");

  //Try to get a non-existent item
  const nonExistentItem = localStorage.getItem("nonExistentKey");

  // Get item from local storage
  const username = localStorage.getItem("username"); // String
  const age = localStorage.getItem(`age`) // String

  return <p>Username: {username}</p>;
};

export default LocalStorageExample;
