export const adminSections=Object.freeze([
 ['users','利用者・権限管理','旅行者・事業者・ホスト・管理者の権限と停止'],
 ['operators','事業者審査','施設・店舗・運営組織の申請と承認'],
 ['hosts','ホスト審査','本人確認・言語・技能・活動地域'],
 ['catalog','地域・観光マスター','国・地域・言語・観光・スポーツ情報'],
 ['moderation','掲載内容審査','情報源・確認日・公開状態'],
 ['audit','監査ログ','承認・権限変更・操作履歴'],
 ['system','システム管理','API稼働・障害・設定状況']
].map(([id,title,description])=>Object.freeze({id,title,description,enabled:false})));
export function adminPreview(){return '<h2>システム管理者画面（プレビュー）</h2><div class="note caution" role="status">未認証：実際の管理操作は利用できません。認証・管理者権限・監査基盤の実装後に有効化します。個人情報は表示しません。</div><div class="three">'+adminSections.map(s=>'<section class="panel"><h3>'+s.title+'</h3><p class="small">'+s.description+'</p><button class="btn" disabled>認証基盤待ち</button></section>').join('')+'</div>';}
