'use client';

import { useEffect, useRef } from 'react';
import styles from './purchase-notice-popup.module.css';

const DISMISS_KEY = 'olbareun:purchase-notice:20261228';
const items = [
  '폐컴퓨터 · 주변기기 · 기업 불용 전산장비',
  '휴대폰 · 파손폰',
  '노트북 · 태블릿 · 게임기 · 디지털카메라',
  '기타 소형 전자제품',
  '공구 · 배관 부속',
];

function koreaDate() {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export default function PurchaseNoticePopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const skipRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    try {
      if (localStorage.getItem(DISMISS_KEY) === koreaDate()) return;
    } catch {
      // Private browsing or blocked storage: the popup remains usable.
    }
    if (!dialog.open) {
      dialog.showModal();
      closeRef.current?.focus({ preventScroll: true });
    }
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  function dismiss() {
    if (skipRef.current?.checked) {
      try {
        localStorage.setItem(DISMISS_KEY, koreaDate());
      } catch {
        // The visitor can still dismiss the popup for this page view.
      }
    }
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="purchase-notice-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
    >
      <div className={styles.scrollArea}>
        <div className={styles.hero}>
          <div className={styles.brand}>
            <span className={styles.brandMark} aria-hidden="true">✓</span>
            올바른매입
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            aria-label="매입 안내 팝업 닫기"
            onClick={dismiss}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6 18 18M18 6 6 18" />
            </svg>
          </button>
          <p className={styles.kicker}>부산 방문매입 안내</p>
          <h2 id="purchase-notice-title" className={styles.title}>
            정상 작동하는 컴퓨터는
            <strong>매입하지 않습니다.</strong>
          </h2>
        </div>
        <section className={styles.content} aria-labelledby="purchase-notice-items">
          <h3 id="purchase-notice-items" className={styles.heading}>매입 상담 가능 품목</h3>
          <ul className={styles.items}>
            {items.map((item) => (
              <li key={item}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className={styles.details}>
            <div className={styles.detailRow}>
              <strong className={styles.excluded}>매입 제외</strong>
              <span>정상 작동 PC · 모니터 · 프린터</span>
            </div>
            <div className={styles.detailRow}>
              <strong className={styles.busan}>부산 한정</strong>
              <span>에어컨 무료 철거 상담</span>
            </div>
          </div>
        </section>
      </div>
      <div className={styles.actions}>
        <label className={styles.skip}>
          <input ref={skipRef} type="checkbox" />
          <span>오늘 하루 보지 않기</span>
        </label>
        <button type="button" className={styles.confirm} onClick={dismiss}>확인했습니다</button>
      </div>
    </dialog>
  );
}
