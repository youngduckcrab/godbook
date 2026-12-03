---
title: 파스발 정리
summary: 적분가능한 2π-주기함수가 L² 반노름으로 연속인 2π-주기함수에 얼마든지 가깝게 근사된다는 것을 다룬다. 다르부 합의 차가 작은 분할의 점에서의 값을 선분으로 이어 근사하는 함수를 만들고, 같은 상계와 실숫값이 유지된다는 것도 보인다.
concepts:
  - approximation-by-continuous-periodic-functions
---

이 단원은 3단원의 [[integral-inner-product|적분 내적]]과 [[cauchy-schwarz-for-integrals|적분의 코시–슈바르츠 부등식]], 리만 적분 강의의 [[integrability-criterion|적분가능성의 판정]]을 바탕으로 합니다.

[[approximation-by-continuous-periodic-functions|연속 주기함수로 평균제곱 근사]]는 적분가능한 $2\pi$-주기함수 $f$와 양수 $\varepsilon$마다 $\|f - g\|_2 < \varepsilon$인 연속인 $2\pi$-주기함수 $g$가 있다는 정리입니다. $f$에 점프가 있으면 연속함수가 모든 점에서 $f$에 가까울 수는 없지만, 점프 근처의 짧은 구간에서만 차이가 크면 적분으로 잰 거리는 작습니다.

$g$는 $[-\pi, \pi]$의 분할 하나의 점에서 $f$의 값을 잡고 이웃한 점 사이를 선분으로 이어 만듭니다. 분할은 $\operatorname{Re} f$와 $\operatorname{Im} f$의 다르부 합의 차가 함께 작은 것으로 고릅니다. 한 조각에서 선분의 높이는 그 조각에서 함수의 하한과 상한 사이에 있으므로, 차이의 제곱은 그 조각의 진동과 상계의 곱으로 눌리고, 조각들을 더하면 다르부 합의 차가 나옵니다. 선분의 높이는 늘 두 끝 높이의 사이에 있어서 $|f| \le B$이면 $|g| \le B$이고, $f$가 실숫값이면 $g$도 실숫값입니다.
