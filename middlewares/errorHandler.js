import { StructError } from "superstruct";
import { Prisma } from "../generated/prisma/client.ts";
import BadRequestError from "../exceptions/BadRequestError.js";
import NotFoundError from "../exceptions/NotFoundError.js";

// Prisma 에러 중 404로 응답할 코드
// - P2025 : 수정·삭제할 대상이 없음 (확인 직후 다른 요청이 먼저 삭제한 경우)
// - P2003 : 참조할 상품·게시글이 없음 (댓글 등록 직전에 삭제된 경우)
const PRISMA_NOT_FOUND_CODES = ["P2025", "P2003"];

// 에러 종류 → 상태 코드 + JSON 응답 (인자 4개여야 에러 처리용으로 인식)
function errorHandler(error, req, res, next) {
  // 400: 잘못된 값 · 형식 검사 실패 · 깨진 JSON
  if (
    error instanceof BadRequestError ||
    error instanceof StructError ||
    error.type === "entity.parse.failed"
  ) {
    return res.status(400).json({ message: error.message });
  }

  // 404: 없는 상품 · 게시글 · 댓글 · 주소
  if (error instanceof NotFoundError) {
    return res.status(404).json({ message: error.message });
  }
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    PRISMA_NOT_FOUND_CODES.includes(error.code)
  ) {
    return res
      .status(404)
      .json({ message: "요청한 데이터를 찾을 수 없습니다." });
  }

  // 500: 그 밖의 서버 오류 (원인은 서버 로그로 확인)
  console.error(error);
  return res.status(500).json({ message: "서버 오류가 발생했습니다." });
}

export default errorHandler;
