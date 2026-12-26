// 멈춘 옛 주소만 '연결 안 됨'으로 만들어 폰에 저장된 게임이 열리게 해요. 나머지는 모두 평소대로(DIRECT)
function FindProxyForURL(url, host) {
  if (host === "bungeoppang-shop.vercel.app") return "PROXY 127.0.0.1:9";
  return "DIRECT";
}
