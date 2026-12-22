import { reverseGeocode } from "@/lib/api";

/** 브라우저에서 현재 위치를 읽는다. 못 읽으면 `GeolocationPositionError`처럼 `code`가 있는 값으로 거절된다. */
export function readPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      reject({ code: 2 });
      return;
    }
    // 정확도를 높이면(GPS) 실내나 노트북에서 "위치를 알 수 없음"으로 실패하는 일이 잦다. 주소 정도만 필요하니 기본 정확도로 먼저 읽는다.
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000,
    });
  });
}

/** 현재 위치와 그 주소. 위치 선택 창의 "현재 위치" 버튼과 홈의 출발지 자동 입력이 같이 쓴다. */
export async function readCurrentPlace(): Promise<{ name: string; address: string; lat: number; lng: number }> {
  const pos = await readPosition();
  const { latitude: lat, longitude: lng } = pos.coords;
  const address = (await reverseGeocode({ lat, lng })) ?? "";
  // 주소 검색과 같은 규칙: 건물·장소 이름이 있으면 그 이름("서울시청"), 없으면 주소. 주소도 못 읽을 때만 "현재 위치".
  // 역지오코딩 결과는 건물이 있으면 "도로명 주소 (건물명)" 꼴이다.
  const building = address.match(/\(([^()]+)\)\s*$/)?.[1];
  return { name: building || address || "현재 위치", address, lat, lng };
}
