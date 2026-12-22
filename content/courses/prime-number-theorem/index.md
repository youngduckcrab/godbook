---
title: 소수 정리
title_en: The Prime Number Theorem
summary: x 이하인 소수의 개수와 x/ln x 의 비가 1 로 수렴한다는 소수 정리를 증명하는 강의입니다. 양수의 복소 거듭제곱과 디리클레 급수에서 시작해 리만 제타 함수를 실수부가 양수인 곳까지 넓히고, 실수부가 1 인 직선 위에 영점이 없음을 보인 뒤, 뉴먼의 해석적 정리로 체비쇼프 함수의 점근을 얻습니다.
level: undergrad
order: 30
track: 대수
requires: [language-of-math, analysis-intro, linear-algebra, number-theory-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-analysis, improper-integrals, combinatorics-and-graphs, number-theory-3, complex-analysis-2, analytic-number-theory-intro, representation-theory-of-finite-groups, dirichlet-theorem]
status: in-progress
planned_units:
  - 제타 함수의 연장
  - Re s = 1 위의 비소멸
  - 체비쇼프 함수의 점근
  - 소수 정리와 따름
---

$100$ 이하인 소수는 $25$개, $1000$ 이하인 소수는 $168$개, $10^6$ 이하인 소수는 $78498$개입니다. 소수는 뒤로 갈수록 드물어지는데, 얼마나 드물어지는지를 한 줄로 말하는 것이 소수 정리입니다. $x$ 이하인 소수의 개수를 $x/\ln x$로 나눈 비는 $x$가 커질 때 $1$로 수렴합니다. 해석적 정수론 입문 강의는 이 비가 두 양의 상수 사이에 있다는 것과, 극한이 있다면 $1$이라는 것까지 증명했습니다. 이 강의가 증명하는 것은 극한이 있다는 것입니다.

증명은 복소함수를 거칩니다. 자연수의 복소 거듭제곱 $n^{-s}$을 더한 리만 제타 함수 $\zeta(s)$는 소수에 관한 정보를 담고 있고, 그 로그 도함수는 폰 망골트 함수의 디리클레 급수입니다. 강의는 정칙함수의 급수와 양수의 복소 거듭제곱에서 시작해 디리클레 급수와 제타 함수를 정의하고, $(s - 1)\zeta(s)$를 실수부가 양수인 곳까지 정칙함수로 넓힙니다. 그다음 실수부가 $1$인 직선 위에서 제타 함수가 $0$이 되지 않음을 보입니다. 뉴먼의 해석적 정리는 이 사실을 실수 위의 이상적분의 수렴으로 바꾸고, 체비쇼프 함수가 단조증가라는 것이 그 수렴을 $\psi(x)/x$의 극한으로 바꿉니다. 마지막으로 이것을 소수의 개수와 $n$번째 소수의 말로 옮깁니다.

해석적 정수론 입문 강의의 폰 망골트 함수와 체비쇼프 함수, 복소수 강의의 복소 지수함수, 복소해석 강의의 코시 정리와 코시 부등식, 이상적분 강의의 이상적분을 배웠다고 가정합니다. 그 밖에 빌리는 것은 항목마다 선행 항목으로 적습니다.

내용은 Stephan Ramon Garcia 의 소수 정리 강의록(출처 항목 `garcia-prime-number-theorem-capstone`)을 바탕으로 하고, 정칙함수열에 관한 부분은 Jiří Lebl 의 *Guide to Cultivating Complex Analysis*(출처 항목 `lebl-guide-complex-analysis`)를 함께 씁니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. $n^{-s}$ 같은 복소 거듭제곱은 밑이 양의 실수일 때만 정의합니다. 여러 책이 $x$ 이하인 소수의 개수를 $\pi(x)$로 쓰지만, 여기서는 $\pi$를 원주율로만 쓰고 소수의 개수는 앞 강의대로 $|\operatorname{Pr}(x)|$로 씁니다.
