import PurchaseNoticePopup from '@/components/purchase-notice-popup';
import BoardSummary from '@/components/board-summary';
import BuyingProcess from '@/components/buying-process';
import {pageMetadata} from '@/seo';
import Image from 'next/image';
import KeywordGallery from '@/components/keyword-gallery';
import Link from 'next/link';
import type {Metadata} from 'next';
export const metadata:Metadata=pageMetadata({
  title:'고장난 컴퓨터·폐 컴퓨터 매입',
  description:'전원 불량, 부팅 불량, 침수 등 고장난 컴퓨터와 폐 컴퓨터의 매입 가능 여부를 상담합니다. 부산 방문매입 중심으로 운영하며 타지역은 가능 여부를 별도 상담합니다.',
  alternates:{canonical:'/'},
});
import {busan,shipping,conditions} from '@/data';
import AppIcon from '@/components/app-icon';
import ContactPanel from '@/components/contact-panel';
import {brands} from '@/brands';

const conditionIcons={
  'no-power':'power','boot-failure':'screen','water-damage':'water',
  storage:'storage',graphics:'graphics','old-computer':'computer','scrap-computer':'computer'
} as const;

export default function Home(){return <main>
  <PurchaseNoticePopup/>
  <section className="hero-photo"><Image className="hero-background-image hero-background-desktop" src="/uploads/hero-computer.webp" alt="" fill priority sizes="100vw"/><Image className="hero-background-image hero-background-mobile" src="/uploads/hero-computer.webp" alt="" fill priority sizes="(max-width: 680px) 100vw, 1px"/><div className="hero shell"><div className="hero-copy"><div className="eyebrow"><span className="dot"/> 부산 중고·고장 컴퓨터 방문매입</div><h1>고장난 컴퓨터<br/><em>(폐 컴퓨터) 매입합니다.</em></h1><p className="hero-buyback-highlight"><span>창고에 있는 컴퓨터</span><strong>버리기 버거로운 <em>고장난 폐컴퓨터</em>를<br/>매입해드립니다.</strong></p><p>전원이 안 켜져도, 오래된 본체여도 문의하세요.<br/>CPU·메모리·그래픽카드와 상태에 맞춰 매입 가능 여부를 확인해 드립니다.</p><div className="hero-actions"><Link className="button primary" href="#contact">매입 상담하기 <span>↗</span></Link><Link className="button light" href="/guide/selling">매입 방법 보기</Link></div><div className="hero-contact"><a className="hero-contact-phone" href="tel:01066484886"><span className="hero-contact-icon"><AppIcon name="phone" size={22}/></span><span><small>전화번호</small><strong>010-6648-4886</strong></span></a><a className="hero-contact-kakao" href="https://open.kakao.com/o/ssjJI0Pi" target="_blank" rel="noopener noreferrer" aria-label="올바른 매입 카톡 상담 mx4885 (새 창)"><span className="hero-contact-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.4 2 10.6c0 2.7 1.8 5.1 4.6 6.4l-1.1 4 4.6-2.9c.6.1 1.2.1 1.9.1 5.5 0 10-3.4 10-7.6S17.5 3 12 3Z"/></svg></span><span><small>카톡 ID</small><strong>mx4885</strong></span></a></div><div className="hero-trust"><span>✓ 고장 제품 상담</span><span>✓ 지역별 방문 가능 범위</span><span>✓ 상태 확인 후 안내</span></div></div></div></section>
  <section className="shell routes" id="how"><div className="section-head"><div><span className="kicker">HOW TO SELL</span><h2>어디서든, 내게 맞는 방법으로</h2><p>부산에서 컴퓨터 본체의 상태와 수량을 확인하고 방문 일정을 상담합니다.</p></div></div><div className="route-grid"><div className="route-card busan-card busan-home-card"><div className="route-icon"><AppIcon name="location" size={30}/></div><div><span className="route-label">BUSAN · ON SITE</span><h3>부산 현장매입</h3><p>부산 16개 구·군에서 방문 가능 여부와 일정을 상담해요.</p><Link href="/busan" className="text-link">지역 살펴보기 <b>↗</b></Link></div><div className="busan-home-areas">{busan.slice(0,8).map(area=><Link href={`/busan/${area.slug}`} key={area.slug}>{area.name}<span aria-hidden="true">↗</span></Link>)}</div></div><div className="route-card shipping-card"><div className="route-icon"><AppIcon name="phone" size={30}/></div><div><span className="route-label">PHOTO CONSULTATION</span><h3>사진으로 먼저 상담하세요</h3><p>본체 사진·사양·수량과 위치를 알려주세요.<br/>방문 가능 여부와 일정을 안내해 드립니다.</p><a className="button selling-kakao" href="https://open.kakao.com/o/ssjJI0Pi">카톡으로 사진 보내기 ↗</a><p style={{marginTop:16}}>현재 부산 방문매입 중심으로 운영합니다.<br/>부산 외 지역은 방문 가능 여부를 별도로 문의해 주세요.</p></div></div></div></section>
  <BoardSummary/>
  <section className="soft-section" id="conditions"><div className="shell"><div className="section-head split"><div><span className="kicker">WHAT WE BUY</span><h2>이런 상태도 문의해 보세요</h2><p>고장 증상을 선택하면 확인할 내용을 자세히 볼 수 있어요.</p></div><span className="section-aside">최종 매입 가능 여부는 제품 확인 후 결정됩니다.</span></div><div className="condition-grid">{conditions.map(c=><Link href={`/condition/${c.slug}`} className="condition-card" key={c.slug}><span className="condition-icon"><AppIcon name={conditionIcons[c.slug as keyof typeof conditionIcons]}/></span><strong>{c.title}</strong><small>{c.text}</small><span className="arrow">↗</span></Link>)}</div></div></section>
  <section className="shell brand-section"><div className="section-head"><span className="kicker">BRAND GUIDE</span><h2>브랜드 PC와 조립 PC를 확인하세요</h2><p>브랜드 본체 모델과 조립 PC 부품 구성을 확인해 상담하세요.</p></div><div className="brand-grid">{brands.map(brand=><Link className="brand-card" href={`/brand/${brand.slug}`} key={brand.slug}><span className="brand-icon" aria-hidden="true">{brand.logoPath?<Image src={brand.logoPath} alt="" width={50} height={50}/>:brand.mark}</span><strong>{brand.name}</strong><small>매입 준비 방법 보기</small><b aria-hidden="true">↗</b></Link>)}</div></section>

  <section className="shell region-section"><div className="section-head split"><div><span className="kicker">FIND YOUR AREA</span><h2>내 지역 매입 방식 찾기</h2><p>지역을 선택하면 접수 방법과 준비할 정보를 확인할 수 있어요.</p></div><Link href="/regions" className="more-link">전국 지역 보기 ↗</Link></div><div className="region-preview"><div className="preview-heading"><span><AppIcon name="location" size={25}/></span><div><strong>부산 현장매입</strong><small>방문 가능 여부·일정은 상담 후 안내</small></div></div><div className="pill-grid">{busan.slice(0,8).map(a=><Link href={`/busan/${a.slug}`} key={a.slug}>{a.name}<span>↗</span></Link>)}</div><Link className="preview-all" href="/busan">부산 16개 구·군 모두 보기 →</Link></div><div className="ship-pills"><Link href="/regions">부산 외 지역 방문 가능 여부 안내 ↗</Link></div></section>
  <section className="process-section buying-process-home" id="process"><div className="shell"><div className="section-head split"><div><span className="kicker">HOW IT WORKS</span><h2>사진 상담부터 입금 안내까지</h2><p>컴퓨터 매입, 이 5단계로 준비하세요.</p></div><Link className="more-link" href="/guide/selling">매입방법 자세히 보기 ↗</Link></div><BuyingProcess/></div></section>
  <section className="shell guide-promo"><div><span className="kicker">BUYING GUIDE</span><h2>판매 전 궁금한 점을 확인하세요</h2><p>가격 판단 기준, 개인정보 정리, 방문 준비 방법을 정리했습니다.</p></div><Link className="button light" href="/guide">매입 가이드 보기 ↗</Link></section>
  <section className="shell shredding-notice"><span className="shredding-icon"><AppIcon name="shield" size={28}/></span><div><h2>매입 후 저장장치 파쇄 안내</h2><p>모든 컴퓨터는 매입 후 <strong>저장장치를 천공·파쇄</strong>하고, <strong>작업 사진을 전송해 드립니다.</strong></p></div></section>
  <ContactPanel/>
  <section className="shell final-banner"><div><span>OLBAREUN BUY</span><h2>보관 중인 컴퓨터,<br/>지금 상태부터 확인해 보세요.</h2><p>고장난 컴퓨터와 폐컴퓨터, 지역별 매입 안내를 확인하세요.</p></div><div className="banner-buttons"><Link href="/busan">부산 현장매입 ↗</Link><Link href="/regions">방문 가능 지역 안내 ↗</Link></div></section>
  <div className="shell home-keywords"><KeywordGallery pageKey="home" title="컴퓨터 매입 전 확인할 4가지" keywords={["고장난 컴퓨터 매입","폐 컴퓨터 상태 확인","부산 컴퓨터 현장매입","컴퓨터 방문매입 준비"]} hrefs={["/#conditions","/condition/scrap-computer","/busan","/regions"]} tags={["모델 확인","고장 상태","매입 상담"]}/></div>
 </main>}
