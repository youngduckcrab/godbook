---
title: 스털링 공식과 드무아브르–라플라스 정리
title_en: Stirling's Formula and the de Moivre–Laplace Theorem
summary: 월리스 적분과 월리스 곱, 계승의 크기를 재는 스털링 공식, 가우스 적분과 Γ(1/2), 표준정규 밀도함수와 표준정규 누적함수를 세우고, 그것으로 이항분포의 확률이 표준정규 밀도함수로 어림된다는 드무아브르–라플라스 국소 극한 정리와, 이항확률의 합이 표준정규 누적함수의 차로 수렴한다는 드무아브르–라플라스 정리를 증명하는 강의입니다.
level: undergrad
order: 22
track: 해석
requires: [language-of-math, number-theory-intro, linear-algebra, analysis-intro, riemann-integral, series-and-power-series, improper-integrals, analytic-number-theory-intro, complex-numbers, polynomials-fields-and-galois, discrete-probability]
status: in-progress
planned_units:
  - 가우스 적분과 Γ(1/2)
  - 표준정규 밀도함수와 표준정규 누적함수
  - 드무아브르–라플라스 국소 극한 정리
  - 드무아브르–라플라스 정리
  - 응용과 비교
---

공정한 동전을 $100$번 던지면 앞면이 정확히 $50$번 나올 확률은 얼마일까요? 이항계수로 정확한 값을 쓸 수는 있지만, 그 수가 대략 얼마인지, 던지는 횟수가 늘면 어떻게 줄어드는지는 이항계수의 식만 보아서는 알 수 없습니다. 이 강의는 이런 물음에 상수를 밝힌 부등식과 극한으로 답합니다. 앞면이 정확히 반 나올 확률은 대략 $1/\sqrt{n\pi}$이고($2n$번 던질 때), 더 일반적으로 이항분포의 확률들은 하나의 종 모양 곡선, 곧 표준정규 밀도함수로 어림됩니다. 이것이 드무아브르–라플라스 정리입니다. 복소수 강의의 [[de-moivre-formula|드무아브르 공식]]과는 다른 정리입니다.

길은 다음과 같습니다. 먼저 $\int_0^{\pi/2} (\sin t)^n\,dt$로 정하는 월리스 적분을 부분적분으로 계산해, 중심 이항계수 $C(2n, n)$을 $4^n/\sqrt{n\pi}$ 근처에 끼우고 월리스 곱을 얻습니다. 이어서 계승 $n!$이 $\sqrt{2\pi n}\,(n/e)^n$과 얼마나 가까운지를 재는 스털링 공식, $\exp(-x^2)$의 적분인 가우스 적분과 감마함수의 값 $\Gamma(1/2) = \sqrt{\pi}$, 표준정규 밀도함수 $\varphi(x)$와 표준정규 누적함수 $\Phi(x)$를 차례로 세웁니다. 끝으로 이 도구들로 이항분포 $b_{n,p}$의 확률이 $\varphi$로 어림된다는 국소 극한 정리와, 구간 안의 확률을 모두 더한 것이 $\Phi$의 차로 수렴한다는 드무아브르–라플라스 정리를 증명하고, 그 쓰임을 이산 확률 강의의 체비쇼프 부등식이나 포아송 분포와 견줍니다.

내용은 Raphaël Cerf 의 *Revisiting De Moivre–Laplace*(출처 항목 `cerf-revisiting-de-moivre-laplace`), Jakub Smolík 의 *An elementary proof of Stirling's formula*(출처 항목 `smolik-elementary-stirling`), Charles M. Grinstead 와 J. Laurie Snell 의 *Introduction to Probability*(출처 항목 `grinstead-snell-introduction-to-probability`)를 바탕으로 하고, 몇 곳에서 Bshouty 등의 *Elementary Proofs of Some Stirling Bounds*(출처 항목 `bshouty-stirling-bounds`)와 Jiří Lebl 의 *Basic Analysis*, William F. Trench 의 *Introduction to Real Analysis* 를 함께 봅니다. 출처가 증명을 생략하거나 스케치만 한 곳은 이 강의가 직접 증명하고, 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 두 수열이 점근적으로 같다는 기호 $\sim$와 큰 $O$ 기호를 쓰지 않고, 비의 극한이 $1$이라는 것과 상수를 밝힌 부등식으로 씁니다. 표준정규 밀도함수 $\varphi(x)$와 표준정규 누적함수 $\Phi(x)$는 늘 실수 인자와 함께 쓰고, 이 강의에서 글자 $\varphi$를 오일러 함수의 뜻으로 쓰지 않습니다. 월리스 적분은 늘 $W_n$처럼 아래첨자와 함께 씁니다. 이 강의는 일반적인 중심극한정리와 연속 확률변수(확률밀도함수를 갖는 확률변수)를 다루지 않습니다. 확률은 이산 확률 강의의 이산 확률공간 위에서만 말합니다.

"수학의 언어"의 1단원부터 9단원까지와 해석학 입문, 리만 적분, 급수와 멱급수, 이산 확률 전체를 배웠다고 가정합니다. 복소수 강의의 코사인과 사인, 원주율 $\pi$, 다항식환과 체 강의의 [[binomial-coefficient|이항계수]], 정수론 입문의 [[factorial|계승]], 선형대수 1단원의 [[real-number-arithmetic|실수의 계산 법칙]]도 씁니다.
