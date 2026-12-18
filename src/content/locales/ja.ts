// Japanese interface strings, in formal です・ます style. Written for meaning
// rather than translated word for word from en.ts. TODO: a native speaker
// should review it before launch. tests/content.spec.ts keeps its keys in step.
import type { LocaleStrings } from '../types'

export default {
  meta: {
    title: 'ムハンマド・ナビル・リナルディ｜AIフルスタックエンジニア',
    description:
      'AIフルスタックエンジニア、ムハンマド・ナビル・リナルディのポートフォリオです。AIによる誤用を防ぐデータベースMCPサーバー、効果を測定したAIエージェントのツール向けセキュリティゲートウェイ、エージェント評価ハーネス、エージェントの要求を最初から最後まで追跡する仕組み、11週間無人で稼働したエージェントパイプラインを紹介しています。',
  },
  nav: {
    label: 'メインメニュー',
    skip: '本文へ移動',
    work: '制作実績',
    about: 'プロフィール',
    contact: 'お問い合わせ',
    language: '表示言語',
  },
  about: {
    heading: 'プロフィール',
    name: 'ムハンマド・ナビル・リナルディ',
    role: 'AIフルスタックエンジニア',
    lead: 'ナビルです。AIフルスタックエンジニアとして、AIエージェントと、それを安心して任せられるようにする仕組みを作っています。AIが触れてよい範囲の制限、品質の低下を見つけるテスト、そしてAIが何をしたかの記録です。',
    experience:
      'AIソフトウェアのスタートアップで、フルスタックAIエンジニア兼プロダクトマネージャーとして約1年、仕事としてAIシステムを開発しています。それ以前は、データ分析とフロントエンド開発に携わっていました。',
    facts: {
      location: { label: '拠点', text: 'インドネシア・ジャカルタ。リモートワークにも、移住にも対応できます。' },
      seeking: {
        label: '希望',
        text: 'AIエンジニアの仕事（正社員または業務委託）。1か月の予告期間を経て勤務を開始できます。',
      },
    },
  },
  featured: { label: '注目', draft: '下書き（非公開）' },
  stages: {
    start: 'まずはこちら',
    finished: 'その他の完成したプロジェクト',
    progress: '進行中・計画中',
  },
  categories: {
    portfolio: 'ポートフォリオ',
    opensource: 'オープンソースへの貢献',
    other: 'その他の制作物',
  },
  status: { live: '公開中', ci: 'CI', archived: 'アーカイブ', wip: '開発中', proposed: '提案中', review: 'レビュー中' },
  projectsPage: {
    heading: 'プロジェクト一覧',
    lead: 'いずれのプロジェクトも、ソースコードと、記載内容を裏付ける資料をご覧いただけます。',
  },
  project: {
    back: 'プロジェクト一覧',
    notFound: 'お探しのプロジェクトは見つかりませんでした。',
    stack: '使用技術',
    status: 'ステータス',
    screenshots: '画面のご案内',
    key: '用語の説明',
    links: '関連リンク',
    loadFailed: 'このページの本文を読み込めませんでした。ページを開いた後にサイトが更新された可能性があります。',
    reload: 'ページを再読み込み',
  },
  contact: {
    heading: 'お問い合わせ',
    text: 'いずれのプロジェクトについても、お気軽にお問い合わせください。詳細は各リポジトリに、裏付けとなる資料はケーススタディに掲載しています。',
    links: { github: 'GitHub', email: 'メール', linkedin: 'LinkedIn', cv: '履歴書（PDF）' },
  },
  notFound: {
    heading: 'ページが見つかりません',
    text: 'アドレスに誤りがあるか、ページが移動した可能性があります。',
    home: 'ホームに戻る',
  },
} satisfies LocaleStrings
