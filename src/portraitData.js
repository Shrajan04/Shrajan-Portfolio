let request;

// Both canvases use the same point cloud during the transition.
export function loadPortrait() {
  if (!request) {
    request = fetch("/portrait.bin")
      .then((response) => {
        if (!response.ok) throw new Error("Portrait unavailable");
        return response.arrayBuffer();
      })
      .catch((error) => {
        request = undefined;
        throw error;
      });
  }
  return request;
}
