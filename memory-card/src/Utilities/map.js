export default function mapData(apiResponse) {
  return apiResponse.data.map((gif) => ({
    id: gif.id,
    title: gif.title || "Untitled",
    image: gif.images.fixed_height.url,
  }));
}
