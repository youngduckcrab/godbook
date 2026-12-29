---
title: q-급수와 로저스–라마누잔 항등식
title_en: q-Series and the Rogers–Ramanujan identities
summary: 분모에 (1 − q)(1 − q²)⋯(1 − qᵏ)이 놓인 급수를 무한곱으로 더하는 공식들을 증명한다. 오일러의 두 q-급수, q-이항급수, 하이네의 변환 공식을 얻은 뒤, q-이항계수의 유한한 등식에서 극한을 취해 로저스–라마누잔 항등식과 그 분할의 정리를 증명한다.
concepts:
  - euler-q-exponential-identities
  - q-binomial-series
  - heine-transformation
  - cigler-lemma-on-q-binomial-sums
  - finite-rogers-ramanujan-identities
  - rogers-ramanujan-identities
  - rogers-ramanujan-partition-theorem
---

$9$를 이웃한 항의 차가 $2$ 이상이 되도록 나누는 방법은 $(9)$, $(8, 1)$, $(7, 2)$, $(6, 3)$, $(5, 3, 1)$의 다섯 가지입니다. $1, 4, 6, 9$만 항으로 써서 나누는 방법도 다섯 가지입니다. 항을 $5$로 나눈 나머지가 $1$이나 $4$인 것만 쓴 것입니다. $9$ 대신 어떤 수를 넣어도 두 개수는 같습니다. 이 단원은 이 사실을 로저스–라마누잔 항등식이라 불리는 두 급수의 등식에서 얻습니다.

앞의 세 항목은 분모에 $(q; q)_k$가 있는 급수, 곧 q-급수를 더하는 기본 공식입니다. [[euler-q-exponential-identities]]는 $\frac{1}{(zq; q)_{\infty}}$과 $(-zq; q)_{\infty}$를 $z$의 거듭제곱에 따라 펼칩니다. 3단원의 q-이항정리에서 인수의 개수를 늘여 얻습니다. 두 급수를 곱해 정리하면 [[q-binomial-series]]을 얻고, 이것을 두 번 쓰고 합의 순서를 바꾸면 [[heine-transformation]]이 됩니다. 하이네의 공식은 급수를 다른 급수로 바꾸는 등식이고, 매개변수가 알맞으면 합이 무한곱이 됩니다.

뒤의 네 항목은 로저스–라마누잔 항등식으로 가는 길이고, 앞의 세 항목에 기대지 않습니다. 분자가 $q^{k^2}$인 급수에는 위의 공식을 바로 쓸 수 없어서 유한한 다항식의 등식에서 출발합니다. [[cigler-lemma-on-q-binomial-sums]]은 q-이항계수 하나를 두 q-이항계수의 곱들의 교대합으로 늘리는 등식이고, 증명에는 q-파스칼 등식만 있으면 됩니다. 여기에 q-반데르몽드 등식을 쓰면 [[finite-rogers-ramanujan-identities]]을 얻습니다.

마지막 두 항목이 목적지입니다. 유한한 등식에서 극한을 취하면 4단원의 야코비 삼중곱이 교대합을 무한곱으로 바꾸어 주고, 이것이 [[rogers-ramanujan-identities]]입니다. 두 변의 계수를 분할의 개수로 읽으면 [[rogers-ramanujan-partition-theorem]]입니다. 이 증명은 두 개수가 같다는 것을 보일 뿐, 한쪽의 분할을 다른 쪽의 분할로 바꾸는 규칙은 주지 않습니다.

이 단원에서도 $q$는 부정원이고 등식은 모두 형식적 멱급수의 등식입니다. $z$나 $a$ 같은 글자에는 계수환의 원소뿐 아니라 $q$가 들어 있는 멱급수도 넣을 수 있습니다. 급수에 $z^k$ 대신 $z^k q^k$이 있는 것은 어떤 $z$를 넣어도 합산 가능하게 하려는 것입니다. 책에서 흔히 쓰는 $z$는 이 단원의 $zq$입니다.
