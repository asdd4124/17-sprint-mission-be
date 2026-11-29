import express from "express";
import * as articleController from "../controllers/articleController.js";

const articleRouter = express.Router();

// 게시글 API 주소 → controller 연결 (/articles)
articleRouter
  .route("/")
  .get(articleController.getArticleList) // 1. 게시글 목록 조회
  .post(articleController.createArticle); // 3. 게시글 생성

articleRouter
  .route("/:articleId")
  .get(articleController.getArticle) // 2. 게시글 상세 조회
  .patch(articleController.updateArticle) // 4. 게시글 수정
  .delete(articleController.deleteArticle); // 5. 게시글 삭제

export default articleRouter;
