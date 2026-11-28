// MVP policy illustration only. Do not process or retain identity documents in the static app.
// Real user identification, parental consent and insurance eligibility require secure server-side verification.
export const SAFETY_POLICY_VERSION='2026-11-28-draft';
export const PARTICIPANT_RULES={
  traveler:{identityDocument:'passport',ageMinimum:0,minorConsentRequiredBelow:18,minorGuardianAccompaniment:true},
  host:{identityDocument:'government_photo_id',ageMinimum:18,minorHostAllowed:false}
};
export const MEETING_RULES=[
 '初回は日中の公共施設・駅前・店舗等、事前承認した集合場所に限定',
 '個人宅・車内・立入禁止区域・宿泊先の客室での交流は禁止',
 '集合前・開始時・終了時のチェックイン／チェックアウトと緊急連絡手順を用意',
 'マッチング前に双方の行動規範への同意・禁止行為・通報手段を明示',
 '運営による利用停止・通報対応・警察消防への緊急通報方針を定める'
];
export const INSURANCE_CHECKS=[
 '主催者／プラットフォームの施設賠償・業務賠償・受託者賠償の適用範囲を保険会社に確認',
 'ホスト・旅行者双方の対人対物賠償と傷害の補償範囲を確認',
 '任意チップ・無償交流・移動中・自転車活動・未成年同行・外国人旅行者が対象か確認',
 '保険の免責事項・上限・事故時連絡先を利用者に明示'
];
export const CANCELLATION_POLICY_DRAFT=[
 {when:'開始24時間前まで',travelerFeeRefund:'旅行者が支払ったマッチング手数料の全額を返金する案',tipRefund:'未払いのチップは請求しない'},
 {when:'開始24時間未満',travelerFeeRefund:'原則返金なしとする案。ただし法令・合理的事情・実損との関係は要審査',tipRefund:'未払いのチップは請求しない'},
 {when:'ホスト都合・安全理由の中止',travelerFeeRefund:'マッチング手数料は全額返金する案',tipRefund:'未払いのチップは請求しない'},
 {when:'ホスト不在／本人確認不一致',travelerFeeRefund:'マッチング成立なし／全額返金する案',tipRefund:'未払いのチップは請求しない'}
];
export function eligibility({role,age,guardianConsent=false,guardianAccompanies=false,identityVerified=false,hostApproved=false}={}){
 if(!Number.isInteger(age)||age<0||age>120)return {eligible:false,reasons:['年齢を確認してください']};
 if(!['traveler','host'].includes(role))return {eligible:false,reasons:['区分を選択してください']};
 const reasons=[];
 if(!identityVerified)reasons.push(role==='traveler'?'旅行者のパスポート確認が必要です':'ホストの公的な顔写真付き身分証による確認が必要です');
 if(role==='host'){
   if(age<18)reasons.push('MVPのホスト登録は18歳以上に限定します');
   if(!hostApproved)reasons.push('ホストの審査・安全研修が必要です');
 }else if(age<18){
   if(!guardianConsent)reasons.push('18歳未満は親権者等の同意が必要です');
   if(!guardianAccompanies)reasons.push('18歳未満の旅行者は保護者の同伴が必要です');
 }
 return {eligible:reasons.length===0,reasons};
}
export function demoSafetyChecklist(){
 return {version:SAFETY_POLICY_VERSION,identityVerified:false,guardianConsentVerified:false,insuranceConfirmed:false,meetingConfirmed:false,emergencyPlanConfirmed:false,status:'not_verified_demo'};
}
export const TAX_NOTE='チップを含む収入の申告・納税は原則ホスト本人が行います。継続的な副収入は雑所得（業務）となることが多いですが、実態により事業所得・給与所得等に変わります。必要経費を控除した所得と他の所得を踏まえ確定申告要否を判定し、住民税の申告も確認してください。';
