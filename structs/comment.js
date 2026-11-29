import { nonempty, object, string, trimmed } from "superstruct";

// 댓글 생성 값 검사 (앞뒤 공백은 지우고 검사 → 공백만 있는 댓글은 400)
export const CreateComment = object({
  content: nonempty(trimmed(string())),
});
