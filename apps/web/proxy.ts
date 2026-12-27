import { NextResponse, type NextRequest } from "next/server";

/**
 * D.ference 페이지 예약 교체 시각.
 *
 * 얼리버드는 12/27(일)까지라 다음 날 0시(KST)부터 `/conference` 가 일반 티켓 버전을
 * 보여준다. 배포 시각이 아니라 요청 시각으로 판단하므로, 자정 전에 배포해 두면 0시에
 * 바뀌고 자정 이후에 배포하면 배포 즉시 바뀐다.
 *
 * 교체가 끝난 뒤 regular.html 을 index.html 로 덮어쓰면 이 파일은 지워도 된다.
 */
const REGULAR_TICKET_STARTS_AT = Date.parse("2026-12-28T00:00:00+09:00");

export function proxy(request: NextRequest) {
  if (Date.now() < REGULAR_TICKET_STARTS_AT) return NextResponse.next();
  return NextResponse.rewrite(new URL("/conference/regular.html", request.url));
}

export const config = {
  matcher: "/conference",
};
