---
title: 두 제곱수의 합과 분할의 수의 크기
title_en: Sums of two squares and the growth of the partition numbers
summary: 야코비 삼중곱에서 수를 두 제곱수의 합으로 쓰는 방법의 수를 약수로 세는 야코비의 정리를 얻는다. 이어 형식적 무한곱에 복소수를 넣어도 되는 조건을 증명하고, 그것으로 모듈러 판별식과 세타 함수의 곱을 읽고, 분할의 개수의 로그를 √n 으로 나눈 수가 π√(2/3) 로 수렴한다는 것을 보인다.
concepts:
  - two-squares-lambert-identity
  - jacobi-two-square-theorem
  - values-of-formal-infinite-products
  - products-for-discriminant-and-theta
  - upper-bound-for-partition-numbers
  - growth-of-partition-generating-function
  - logarithmic-growth-of-partition-numbers
---

$25$를 두 정수의 제곱의 합으로 쓰는 방법은 순서와 부호를 가려서 세면 $12$가지입니다. $25$의 약수 $1$, $5$, $25$는 모두 $4$로 나눈 나머지가 $1$이고, $3$의 네 배가 $12$입니다. 이 단원의 앞부분은 이 일치가 모든 자연수에서 성립한다는 정리를 증명합니다.

[[two-squares-lambert-identity]]은 $1 + 2q + 2q^4 + 2q^9 + \cdots$의 제곱을 분수꼴의 급수로 쓰는 등식입니다. 4단원의 야코비 삼중곱을 쓰되, 제곱이 $0$인 원소를 더한 환에서 $z$에 $1$ 가까운 값을 넣습니다. 야코비의 세제곱 등식을 얻을 때와 같은 방법입니다. 이 등식의 계수를 읽은 것이 [[jacobi-two-square-theorem]]입니다. 두 제곱수의 합인지를 묻는 정리는 환론 2 강의에 있고, 여기서는 방법의 수를 셉니다.

여기까지는 수렴을 묻지 않았습니다. [[values-of-formal-infinite-products]]부터는 $q$ 자리에 수를 넣습니다. 절댓값을 모두 더한 것이 유한하면 형식적인 무한합과 무한곱의 등식이 그대로 수의 등식이 된다는 것이 이 항목의 내용입니다. 가정이 빠지면 합의 값과 값의 합이 다를 수 있어서, 넣을 때마다 이 조건을 확인합니다.

[[products-for-discriminant-and-theta]]은 그 첫 쓰임입니다. $q(q; q)_{\infty}^{24}$에 수를 넣으면 모듈러 판별식이 되고, 가우스의 제곱수 등식에 수를 넣으면 상반평면의 세타 함수의 곱이 됩니다. 라마누잔의 함수 $\boldsymbol{\tau}$의 값이 정수라는 것과 세타 함수가 $0$이 되지 않는다는 것을 곱에서 읽습니다. 이 항목에는 모듈러 형식 입문 강의의 함수들이 나옵니다. 뒤의 세 항목은 이 항목을 쓰지 않습니다.

뒤의 세 항목은 분할의 개수가 얼마나 빨리 커지는지를 다룹니다. 2단원에서는 분할의 개수를 아래에서는 $2$의 거듭제곱으로, 위에서는 피보나치 수로 어림했습니다. [[upper-bound-for-partition-numbers]]은 생성함수의 값을 위에서 어림해 상한의 지수를 $\sqrt{n}$의 크기로 낮춥니다. [[growth-of-partition-generating-function]]는 그 어림이 얼마나 정확한지를 재고, [[logarithmic-growth-of-partition-numbers]]는 이것을 분할의 개수로 되돌려 지수의 상수가 $\pi\sqrt{2/3}$임을 보입니다.

마지막 항목은 로그의 크기까지만 말합니다. 분할의 개수 자체에 가까운 식은 하디와 라마누잔이 찾았고, 그 식은 출처의 말로만 적습니다.
