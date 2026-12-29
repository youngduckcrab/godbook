---
title: 오각수 정리와 야코비 삼중곱
title_en: The pentagonal number theorem and the Jacobi triple product
summary: 무한곱 (1 − q)(1 − q²)(1 − q³)⋯ 을 펼치면 오각수 자리에만 항이 남는다는 오일러의 정리를 프랭클린의 대합으로 증명하고, 분할의 개수와 약수의 합의 점화식을 얻는다. 이어 q-이항계수에서 야코비 삼중곱을 유한한 꼴로 먼저 증명한 뒤 극한을 취하고, 가우스의 제곱수와 삼각수 등식, 야코비의 세제곱 등식을 이끌어 낸다.
concepts:
  - generalized-pentagonal-numbers
  - franklin-involution
  - euler-pentagonal-number-theorem
  - pentagonal-recurrences
  - finite-jacobi-triple-product
  - jacobi-triple-product
  - gauss-square-and-triangular-identities
  - jacobi-cube-identity
---

$(1 - q)(1 - q^2)(1 - q^3) \cdots$를 펼쳐 보면 $1 - q - q^2 + q^5 + q^7 - q^{12} - q^{15} + \cdots$가 나옵니다. 인수를 많이 곱했는데도 계수가 $1$, $-1$, $0$뿐이고, $0$이 아닌 자리는 점점 드물어집니다. 이 단원은 이렇게 무한곱이 드문드문한 무한합이 되는 등식들을 다룹니다.

앞의 네 항목은 이 첫 예를 다룹니다. [[generalized-pentagonal-numbers]]에서 지수로 나오는 수 $0, 1, 2, 5, 7, 12, 15, \dots$를 $j(3j-1)/2$로 정의하고 크기순과 판정을 정리합니다. [[franklin-involution]]은 항이 서로 다른 분할을 길이의 홀짝이 다른 것끼리 짝짓습니다. 짝이 없는 분할의 크기가 꼭 오각수입니다. 이것을 무한곱의 계수로 읽으면 [[euler-pentagonal-number-theorem]]입니다.

[[pentagonal-recurrences]]은 이 정리를 계산에 씁니다. $(q; q)_{\infty}$가 분할의 생성함수의 역원이라는 것에서 분할의 개수의 점화식이 나오고, 계수에 번호를 곱하는 연산을 쓰면 약수의 합에도 같은 모양의 점화식이 나옵니다.

뒤의 네 항목은 더 넓은 등식을 다룹니다. [[finite-jacobi-triple-product]]은 유한한 곱을 q-이항계수로 펼친 등식입니다. q-이항정리를 두 번 쓰고 반데르몽드 등식으로 묶어 얻습니다. 곱의 길이를 늘이면 q-이항계수가 모두 같은 멱급수로 가고, 그 결과가 [[jacobi-triple-product]]입니다. 유한한 꼴을 먼저 증명하는 데에는 까닭이 있습니다. 무한합이 된 뒤에는 $z$ 자리에 $q$의 거듭제곱을 넣을 수 없지만, 유한한 등식에는 넣을 수 있습니다. 그래서 필요한 것을 먼저 넣고 극한을 나중에 취합니다.

야코비 삼중곱에 특별한 값을 넣으면 여러 등식이 나옵니다. 밑이 $q^3$인 경우는 오각수 정리의 다른 증명입니다. [[gauss-square-and-triangular-identities]]은 제곱수와 삼각수가 지수로 나오는 경우입니다. [[jacobi-cube-identity]]은 $z$에 $1$을 넣으면 양쪽이 $0$이 되는 자리를 다룹니다. 제곱이 $0$인 원소 $\varepsilon$을 더한 환에서 $z = 1 + \varepsilon$을 넣고 $\varepsilon$의 계수를 읽으면 $(q; q)_{\infty}^3$의 전개를 얻습니다.

이 단원의 등식은 모두 가환환 위의 형식적 멱급수의 등식입니다. $z$가 들어가는 등식에서는 $z$가 계수환의 가역원이라는 조건을 확인해야 합니다. 환을 바꾸면 쓸 수 있는 $z$가 달라지고, 마지막 항목은 그 자유를 써서 알맞은 환을 만드는 예입니다.
