---
title: 푸리에 급수
title_en: Fourier Series
summary: 2π-주기함수를 exp(inx) 의 합으로 나타내는 푸리에 급수를 다룬다. 주기함수와 삼각다항식, 푸리에 계수, 적분 내적과 베셀 부등식, 리만–르베그 보조정리, 디리클레 핵과 점별 수렴, 페예르 정리, 파스발 정리를 선택 공리 없이 리만 적분만으로 증명한다.
level: undergrad
order: 15
track: 해석
requires: [language-of-math, number-theory-intro, abstract-algebra, linear-algebra, linear-algebra-2, analysis-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-analysis]
status: in-progress
planned_units:
  - 푸리에 계수와 푸리에 급수
  - 적분 내적, 베셀 부등식, 리만–르베그 보조정리
  - 디리클레 핵과 점별 수렴
  - 체사로 평균과 페예르 정리
  - 파스발 정리
  - 짝함수와 홀함수, 계수의 감소, 바이어슈트라스 근사 정리
---

주기가 $2\pi$인 함수 $f$를 $\exp(inx)$들의 합으로, 곧 코사인과 사인의 합으로 나타내려는 것이 푸리에 급수입니다. 이 강의는 계수 $\frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\exp(-inx)\,dx$로 만든 급수가 언제 어떤 뜻으로 $f$로 돌아오는지를 리만 적분의 도구로 따집니다.

내용은 Jiří Lebl 의 *Basic Analysis II*(출처 항목 `lebl-basic-analysis-2`) 11.8절을 중심으로, 같은 저자의 *Basic Analysis I*(출처 항목 `lebl-basic-analysis`)과 *Notes on Diffy Qs*(출처 항목 `lebl-diffyqs`) 4장을 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

복소수는 복소수 강의의 약속대로 실수의 순서쌍이고, 실수 $x$를 복소수 자리에 쓸 때는 $\iota(x)$로 옮긴 것을 뜻합니다. 복소 지수는 늘 $\exp(inx)$로 쓰고 $e^{inx}$ 꼴의 기호를 두지 않습니다. 주기함수의 정의역은 $\mathbb{R}$ 전체이고 값은 복소수입니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다.

"수학의 언어", 정수론 입문, 해석학 입문, 위상수학 입문, 리만 적분, 거리공간과 완비성, 급수와 멱급수, 복소수를 배웠다고 가정합니다. 복소해석 강의에서는 실변수 복소수값 함수의 적분과 미분, 그 기본정리를 다루는 앞부분의 항목들을 빌립니다.
