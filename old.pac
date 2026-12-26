// old.pac의 두 번째 판: 응답은 하지만 연결은 거절하는 곳으로 보내서, 폰이 '바로 연결'로 넘어가지 않게 해요
function FindProxyForURL(url, host) {
  if (host === "bungeoppang-shop.vercel.app") return "PROXY bungeoppang-shop.pages.dev:80";
  return "DIRECT";
}
