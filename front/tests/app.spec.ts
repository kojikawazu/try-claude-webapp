import { test, expect } from '@playwright/test';

test.describe('ホームページ', () => {
  test('ホームページが正常に表示される', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('技術書レビュー');
    await expect(page.getByRole('link', { name: /TechBook Review/ })).toBeVisible();
  });

  test('書籍一覧が表示される', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'リーダブルコード' })).toBeVisible();
    await expect(page.getByRole('heading', { name: '達人プログラマー' })).toBeVisible();
  });

  test('書籍カードをクリックすると詳細ページに遷移する', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /リーダブルコード/ }).first().click();
    await expect(page).toHaveURL(/\/books\/\d+/);
    await expect(page.locator('h1')).toContainText('リーダブルコード');
  });
});

test.describe('書籍詳細ページ', () => {
  test('書籍詳細が正常に表示される', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /リーダブルコード/ }).first().click();
    await expect(page.getByText('著者:')).toBeVisible();
    await expect(page.getByText('Dustin Boswell')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'レビュー' })).toBeVisible();
  });

  test('一覧に戻るリンクが機能する', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /リーダブルコード/ }).first().click();
    await page.getByText('一覧に戻る').click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('認証フロー', () => {
  test('ログインページが表示される', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('h1')).toContainText('ログイン');
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test('サインアップページが表示される', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.locator('h1')).toContainText('アカウント作成');
    await expect(page.locator('input[type="text"]')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

  test('ログインページからサインアップページに遷移できる', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('link', { name: 'サインアップ' }).click();
    await expect(page).toHaveURL('/signup');
  });

  test('サインアップページからログインページに遷移できる', async ({ page }) => {
    await page.goto('/signup');
    await page.getByRole('main').getByRole('link', { name: 'ログイン' }).click();
    await expect(page).toHaveURL('/login');
  });

  test('新規ユーザー登録が成功する', async ({ page }) => {
    await page.goto('/signup');
    const timestamp = Date.now();
    await page.fill('input[type="text"]', `TestUser${timestamp}`);
    await page.fill('input[type="email"]', `test${timestamp}@example.com`);
    await page.fill('input[type="password"]', 'password123');
    await page.locator('input[type="password"]').nth(1).fill('password123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL('/');
    await expect(page.getByText(`TestUser${timestamp}`)).toBeVisible();
  });

  test('ログインが成功する', async ({ page }) => {
    // まずサインアップ
    await page.goto('/signup');
    const timestamp = Date.now();
    await page.fill('input[type="text"]', `LoginTest${timestamp}`);
    await page.fill('input[type="email"]', `login${timestamp}@example.com`);
    await page.fill('input[type="password"]', 'password123');
    await page.locator('input[type="password"]').nth(1).fill('password123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL('/');

    // ログアウト
    await page.getByText(`LoginTest${timestamp}`).click();
    await page.getByText('ログアウト').click();

    // ログイン
    await page.goto('/login');
    await page.fill('input[type="email"]', `login${timestamp}@example.com`);
    await page.fill('input[type="password"]', 'password123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL('/');
    await expect(page.getByText(`LoginTest${timestamp}`)).toBeVisible();
  });
});

test.describe('レビュー機能', () => {
  test.beforeEach(async ({ page }) => {
    // サインアップしてログイン状態にする
    await page.goto('/signup');
    const timestamp = Date.now();
    await page.fill('input[type="text"]', `Reviewer${timestamp}`);
    await page.fill('input[type="email"]', `reviewer${timestamp}@example.com`);
    await page.fill('input[type="password"]', 'password123');
    await page.locator('input[type="password"]').nth(1).fill('password123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL('/');
  });

  test('ログイン状態で書籍を登録ボタンが表示される', async ({ page }) => {
    await expect(page.getByRole('link', { name: /書籍を登録する/ })).toBeVisible();
  });

  test('書籍登録ページに遷移できる', async ({ page }) => {
    await page.getByRole('link', { name: /書籍を登録する/ }).click();
    await expect(page).toHaveURL('/books/new');
    await expect(page.locator('h1')).toContainText('書籍');
  });

  test('書籍を登録できる', async ({ page }) => {
    await page.getByRole('link', { name: /書籍を登録する/ }).click();
    await expect(page).toHaveURL('/books/new');
    const timestamp = Date.now();
    await page.getByLabel('タイトル').fill(`テスト書籍${timestamp}`);
    await page.getByLabel('著者').fill('テスト著者');
    await page.getByLabel('出版社').fill('テスト出版社');
    await page.getByLabel('概要').fill('これはテスト用の書籍説明です。');
    await page.locator('button[type="submit"]').click();
    // 登録後は書籍詳細ページに遷移
    await expect(page).toHaveURL(/\/books\//);
    await expect(page.locator('h1')).toContainText(`テスト書籍${timestamp}`);
    // ホームに戻って一覧に表示されることを確認
    await page.getByText('一覧に戻る').click();
    await expect(page.getByRole('heading', { name: `テスト書籍${timestamp}` })).toBeVisible();
  });

  test('レビューを書くボタンが表示される', async ({ page }) => {
    // 書籍詳細ページへ（自分がレビューしていない書籍）
    await page.goto('/');
    await page.getByRole('link', { name: /JavaScript: The Good Parts/ }).first().click();
    await expect(page.getByRole('button', { name: /レビューを書く/ })).toBeVisible();
  });

  test('レビューを投稿できる', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /JavaScript: The Good Parts/ }).first().click();
    await page.getByRole('button', { name: /レビューを書く/ }).click();

    // モーダルが開く
    await expect(page.getByRole('heading', { name: 'レビューを投稿' })).toBeVisible();

    // 星評価をクリック（フォーム内の4つ目の星）
    await page.locator('form [data-testid="star-4"]').click();

    // レビュー内容を入力
    await page.locator('form textarea').fill('これはE2Eテストで投稿されたレビューです。');

    // 投稿ボタンをクリック
    await page.getByRole('button', { name: '投稿する' }).click();

    // レビューが表示される
    await expect(page.getByText('これはE2Eテストで投稿されたレビューです。')).toBeVisible();
  });
});

test.describe('検索機能', () => {
  test('書籍を検索できる', async ({ page }) => {
    await page.goto('/');
    await page.fill('input[placeholder="書籍を検索..."]', 'JavaScript');
    await page.press('input[placeholder="書籍を検索..."]', 'Enter');
    await expect(page.getByRole('heading', { name: 'JavaScript: The Good Parts' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'リーダブルコード' })).not.toBeVisible();
  });

  test('検索結果がない場合のメッセージ', async ({ page }) => {
    await page.goto('/');
    await page.fill('input[placeholder="書籍を検索..."]', 'ありえない検索ワード12345');
    await page.press('input[placeholder="書籍を検索..."]', 'Enter');
    await expect(page.getByText('検索結果が見つかりませんでした')).toBeVisible();
  });
});
