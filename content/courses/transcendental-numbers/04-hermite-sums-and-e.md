---
title: 에르미트 합과 e
summary: 다항식을 한 점으로 옮긴 계수에 계승을 곱해 더한 에르미트 합을 정의하고, 이 합이 지수함수의 값의 비에 가깝다는 어림과 근의 중복도만큼 큰 계승으로 나누어떨어진다는 것을 보인다. 두 성질을 큰 소수에서 맞세워 0 이 아닌 유리수 r 에서 e^r 이 무리수라는 것과 e 가 초월수라는 것을 증명하고, e^r, cosh r, sinh r 의 초월성을 끌어낸다.
concepts:
  - hermite-sum
  - exponential-estimate-for-hermite-sums
  - divisibility-of-hermite-sums
  - primes-beating-exponentials
  - irrationality-of-rational-powers-of-e
  - transcendence-of-e
  - consequences-of-transcendence-of-e
---

이 단원은 [[complex-exponential-function|복소 지수함수]]와 그 급수, [[evaluation-homomorphism|대입 준동형]]의 $X$를 $X + \beta$로 옮기기, [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]을 배웠다고 가정합니다. [[transcendence-of-e|e 는 초월수이다]]부터는 둘째 단원의 [[algebraic-number|대수적 수와 초월수]]와 그 계산 규칙도 씁니다.

지수함수의 여러 값 사이에 정수를 계수로 갖는 관계가 있다고 해 봅시다. 그런 관계가 없다는 것을 보이는 한 가지 방법은, 관계에 알맞은 수를 곱해서 한쪽에는 $0$이 아닌 정수가, 다른 쪽에는 절댓값이 그보다 작은 수가 오게 만드는 것입니다. 이 단원은 그 곱할 수를 다항식 하나에서 얻는 방법을 다룹니다.

[[hermite-sum|에르미트 합]] $\mathsf{H}(f; \beta)$는 $f(X + \beta)$의 $k$차 계수에 $k!$을 곱해 더한 수입니다. $f$의 도함수를 모두 더한 다항식의 $\beta$에서의 값과 같으므로, 계산할 때는 두 꼴 가운데 편한 쪽을 씁니다. 부분체의 자기동형을 씌우면 계수와 점을 옮긴 에르미트 합이 됩니다.

이어지는 세 항목은 크기와 나누어떨어짐을 나눠 맡습니다. [[exponential-estimate-for-hermite-sums|에르미트 합과 지수함수의 어림]]은 $\exp(\beta)\,\mathsf{H}(f; 0)$과 $\mathsf{H}(f; \beta)$의 차가 $f$의 계수의 절댓값으로 어림된다는 것입니다. 어림한 수에는 계승이 나타나지 않습니다. [[divisibility-of-hermite-sums|에르미트 합의 나누어떨어짐]]은 $\beta$가 $f$의 근으로 $m$번 겹치면 $\mathsf{H}(f; \beta)$가 $m!$로 나누어떨어지고, 나눈 몫의 첫 항이 무엇인지 말합니다. 계수가 정수일 때와 대수적 정수일 때를 함께 진술합니다. [[primes-beating-exponentials|거듭제곱보다 큰 계승을 갖는 소수]]는 앞의 어림이 $C K^p$ 꼴일 때 $(p - 1)!$이 그보다 커지는 소수 $p$가 얼마든지 큰 곳에 있다는 것입니다.

도구를 처음 쓰는 곳은 [[irrationality-of-rational-powers-of-e|e 의 유리수 거듭제곱의 무리성]]입니다. 점은 $0$과 자연수 $a$ 둘뿐이고 다항식은 $X^{p-1}(X - a)^p$입니다. $e^a$이 분수라면 $0$이 아닌 정수의 절댓값이 $1$보다 작아집니다. $1$이 아닌 양의 유리수의 로그가 무리수라는 것도 여기서 나옵니다. 이 증명에서 지수가 $p - 1$과 $p$로 하나 다른 까닭을 확실히 이해하고 넘어가세요.

[[transcendence-of-e|e 는 초월수이다]]의 증명은 점을 $0, 1, \dots, n$으로 늘린 것입니다. 새로 필요한 생각은 거의 없습니다. 소수 $p$가 $n$보다 커야 한다는 조건이 더해지고, 그 까닭은 반례에서 작은 수로 확인합니다. 에르미트가 처음 증명한 정리입니다.

[[consequences-of-transcendence-of-e|e 의 초월성의 따름]]은 정리 하나에서 대수적인 계산만으로 얻는 것을 모읍니다. $0$이 아닌 유리수 $r$에서 $e^r$, $\cosh r$, $\sinh r$는 모두 초월수입니다. 둘째 단원에서 초월수 전체가 비가산이라는 것을 세어서 알았다면, 여기서는 이름을 아는 수가 초월수라는 것을 계산으로 압니다.
