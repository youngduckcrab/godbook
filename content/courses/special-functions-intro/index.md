---
title: 특수함수 입문
title_en: Introduction to Special Functions
summary: 감마함수에서 출발해 베타 함수, 초기하급수, 고전 직교다항식, 구면조화함수, 베셀 함수, 에어리 함수를 정의하고 그 사이의 등식을 증명한다. 미분방정식의 급수해, 적분 표시, 직교 전개라는 세 도구로 이 함수들을 다루고, 변수가 커질 때의 모양을 적분의 점근 전개로 구한다.
level: undergrad
order: 98
track: 해석
requires: [analysis-intro, analytic-number-theory-intro, combinatorics-and-graphs, complex-analysis, complex-numbers, convexity-and-linear-programming, differential-forms-and-stokes, fourier-series, fourier-transform-and-zeta, hilbert-spaces-intro, improper-integrals, language-of-math, linear-algebra, linear-algebra-2, linear-algebra-3, mathematical-statistics-intro, metric-spaces-and-completeness, multivariable-analysis, multivariable-analysis-2, numerical-analysis-intro, ordinary-differential-equations, partial-differential-equations, prime-number-theorem, riemann-integral, series-and-power-series, stirling-and-de-moivre-laplace, topology-intro]
status: in-progress
planned_units:
  - 점근 전개
---

다항식, 지수함수, 로그, 삼각함수만으로는 적을 수 없는 답이 있습니다. 원판 모양 북의 떨림, 구면 위의 파동, 타원의 둘레가 그렇습니다. 그런데 이런 답은 아무렇게나 생긴 새 함수가 아니라 몇 안 되는 함수로 거듭 돌아옵니다. 이름이 붙고 성질이 잘 알려진 이 함수들을 특수함수라 부릅니다. 이 강의는 그 가운데 가장 자주 만나는 것들을 정의하고, 표에서 찾아 쓰는 공식들이 왜 성립하는지를 증명합니다.

바탕은 감마함수입니다. 첫 단원은 올림 계승, 베타 함수, 디감마 함수를 다루고, 둘째 단원은 이웃한 두 항의 비가 번호의 유리식인 급수, 곧 초기하급수로 갑니다. 많은 특수함수가 이 급수의 특별한 경우입니다. 셋째 단원은 같은 함수들을 미분방정식 쪽에서 봅니다. 계수가 한 점에서 커지는 방정식의 해를 급수로 구하고, 초기하 방정식의 $0$ 근처의 해와 $1$ 근처의 해를 잇습니다.

이어지는 두 단원은 직교하는 함수들입니다. 야코비, 라게르, 에르미트 다항식은 구간과 가중치를 달리한 직교다항식이고, 저마다 미분방정식과 생성함수를 가집니다. 르장드르 다항식은 구면 위의 조화다항식, 곧 구면조화함수와 짝을 이룹니다. 어떤 함수를 이런 직교하는 함수들의 합으로 전개할 수 있는지도 증명합니다.

뒤의 세 단원은 베셀 함수와 점근 전개입니다. 베셀 함수를 급수로 정의해 점화식과 적분 표시를 얻고, 영점이 어떻게 놓이는지를 보인 뒤, 영점으로 만든 직교 전개로 원판 위의 라플라스 작용소의 고윳값을 구합니다. 마지막 단원은 변수가 클 때 적분이 어떻게 움직이는지를 재는 방법을 모아 베셀 함수와 에어리 함수에 씁니다.

적분은 모두 리만 적분과 이상적분이고, 르베그 적분은 쓰지 않습니다. 합과 적분, 극한과 적분의 순서를 바꿀 때마다 이상적분 강의의 정리에서 그 조건을 확인합니다. 이 사이트는 코사인과 사인을 실수에서만 정의하므로 복소수에서는 지수함수로 쓴 식을 씁니다. 기호는 책의 것과 다른 것이 몇 있습니다. 올림 계승은 $(a)_n$ 대신 $a^{\overline{n}}$으로, 디감마 함수는 $\psi$ 대신 $\digamma$로 쓰고, 정함수 $1/\Gamma$는 $\mathsf{G}$입니다. 앞의 두 기호는 그 항목에 까닭을 적습니다.

복소해석(정칙함수, 일치 정리, 유수)과 푸리에 변환과 제타함수 강의의 복소 감마함수, 이상적분을 배웠다고 가정합니다. 내용은 Petronilho 의 강의록(출처 항목 `petronilho-orthogonal-polynomials`), Koornwinder 의 직교다항식 해설(`koornwinder-orthogonal-polynomials`), Frye–Efthimiou 의 구면조화함수 책(`frye-efthimiou-spherical-harmonics`), Teschl 의 상미분방정식 책(`teschl-ode-dynamical-systems`), 그리고 형식화된 증명의 모음 Mathlib 의 특수함수 부분(`mathlib4-special-functions`)을 중심으로 합니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 타원함수와 세타 함수, 합류 초기하함수와 휘태커 함수, 차수가 정수인 둘째 종류의 베셀 함수의 자세한 이론, 마이어 G 함수, 르장드르 함수의 둘째 종류, q-초기하급수, 초기하함수를 두 원판 $|z| < 1$, $|1 - z| < 1$의 교집합 밖으로 잇는 접속 공식과 스토크스 현상, 차수와 변수가 함께 커지는 고른 점근 전개입니다.
