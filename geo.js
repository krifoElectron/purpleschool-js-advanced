function getCoords() {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation === undefined) {
      reject(new Error('It seems to be browser doesn\'t support geo API'))
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        resolve({ latitude, longitude })
      },
      reject
    );
  });
}

getCoords()
  .then(({ latitude, longitude }) => {
    console.log({ latitude, longitude });
  })
  .catch((error) => {
    console.log(error.message);
  });
