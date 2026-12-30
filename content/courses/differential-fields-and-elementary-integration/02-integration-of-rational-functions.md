---
title: 유리함수의 적분
summary: 유리함수를 부분분수로 나누고 분모의 거듭제곱을 줄여, 유리함수의 미분인 부분과 로그로 남는 부분으로 가른다. 로그의 계수가 유수임을 증명하고, 유수가 속하는 체와 로그에 들어가는 다항식을 분모의 근을 구하지 않고 찾는다. 실계수에서는 아크탄젠트를 정의해 원시함수를 모두 구한다.
concepts:
  - partial-fractions-over-a-field
  - order-at-an-irreducible-polynomial
  - hermite-reduction
  - rational-functions-with-elementary-form
  - rothstein-trager-theorem
  - integrals-of-real-rational-functions
  - rational-integration-examples
---

유리함수는 언제나 적분됩니다. 미적분에서는 부분분수로 나누고 조각마다 공식을 쓰면 끝나는 일로 배웁니다. 이 단원은 같은 계산을 미분체에서 다시 하면서, 답이 어떤 꼴이어야만 하는지를 증명합니다. 그러려면 먼저 분해가 하나뿐이라는 것이 필요합니다. [[partial-fractions-over-a-field|체 위의 부분분수 분해]]가 그것을 아무 체에서나 보입니다.

이 단원의 증명은 거의 모두 한 가지 계산에 기댑니다. 기약 다항식 $p$가 유리함수에 몇 번 들어 있는지를 세고, 미분이 그 수를 어떻게 바꾸는지 보는 것입니다. [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]에서, 표수가 $0$이고 $p$가 자기 미분을 나누지 않으면 유리함수의 극이 미분할 때 한 단계 깊어진다는 것과, 로그 미분의 분모에는 $p$가 많아야 한 번 나온다는 것을 얻습니다. 두 사실은 변수의 미분이 $1$이라고 가정하지 않으므로, 로그나 지수를 변수로 하는 유리함수에도 그대로 쓸 수 있습니다.

이제 적분은 두 부분으로 갈라집니다. [[hermite-reduction|에르미트 환원]]은 유리함수의 미분인 부분을 모두 덜어 냅니다. 남은 부분은 로그로만 적분되고, 그 계수는 [[rational-functions-with-elementary-form|유수]]입니다. 어떤 방법으로 쓰든 계수가 유수를 정하므로, 유수가 없는 체에서는 식도 없습니다. [[rothstein-trager-theorem|로트슈타인–트레거 정리]]는 유수들을 근으로 갖는 다항식을 종결식으로 계산해, 분모의 근을 구하지 않고 필요한 상수와 로그에 들어갈 다항식을 찾습니다.

마지막 두 항목은 실제의 함수로 돌아옵니다. [[integrals-of-real-rational-functions|실계수 유리함수의 원시함수]]에서는 허수의 유수가 나오는 자리에 아크탄젠트가 들어섭니다. [[rational-integration-examples|유리함수의 적분의 예]]는 유리수, 무리수, 허수의 유수가 나오는 경우를 하나씩 계산하고, 상수를 어디까지 허락하느냐에 따라 답이 있고 없음이 달라지는 것을 보여 줍니다.
