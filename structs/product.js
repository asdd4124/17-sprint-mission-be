import {
  array,
  integer,
  min,
  object,
  optional,
  partial,
  size,
  string,
} from "superstruct";

// 상품 생성 값 검사 (프론트 유효성 검사 규칙과 동일)
export const CreateProduct = object({
  name: size(string(), 1, 10),
  description: size(string(), 10, 100),
  price: min(integer(), 0), // 0 이상의 정수 (프론트와 같은 기준)
  tags: optional(array(size(string(), 1, 5))),
});

// 상품 수정 값 검사 (보낸 필드만 같은 규칙으로)
export const PatchProduct = partial(CreateProduct);
