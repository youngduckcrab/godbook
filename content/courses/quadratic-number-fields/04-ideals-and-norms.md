---
title: 아이디얼의 표준 기저와 노름
summary: 이차 수체의 정수환의 영이 아닌 아이디얼이 ℤ-기저 두 개를 갖는 격자이고 세 정수 (a, b, c) 로 하나로 정해지는 표준 기저를 가짐을 보인다. 아이디얼의 노름을 몫환의 원소의 개수로 정의해 표준 기저의 ac 이자 기저 행렬의 행렬식임을 증명하고, 켤레 아이디얼, 두 원소로 생성되는 아이디얼과 그 곱, 주 아이디얼의 노름 |Nm α|, 몫환이 유한하다는 것과 영이 아닌 소 아이디얼이 극대라는 것을 다룬 뒤, ℤ[√−5] 에서 아이디얼의 노름과 곱을 계산한다.
concepts:
  - ideals-of-quadratic-integer-ring-are-lattices
  - norm-of-an-ideal-in-quadratic-ring
  - conjugate-ideal
  - ideal-generated-by-two-elements-in-quadratic-ring
  - ideal-norm-of-principal-ideal
  - finite-quotient-of-quadratic-ring
  - ideal-norm-examples
---

이 단원은 2단원 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]부터 [[ring-of-integers-examples|이차 수체의 정수환의 예]]까지와, 그 앞의 1단원을 먼저 읽는다고 가정합니다. 환론 2 의 [[product-of-ideals|아이디얼의 곱]]과 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]], 환의 동형 정리, 가군 강의의 [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위의 자유 가군의 부분가군]]과 [[presentations-of-abelian-groups|아벨군의 제시]], 추상대수의 [[lagrange-theorem|라그랑주 정리]], [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]과 [[finite-integral-domain-is-a-field|유한 정역은 체]]도 인용합니다. 3단원의 항목은 쓰지 않습니다.

[[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]는 아이디얼을 덧셈군으로 봅니다. 정수환 $\mathcal{O}_d$는 자유 계수 $2$인 자유 $\mathbb{Z}$-가군이므로 그 아이디얼도 길이 $2$ 이하인 $\mathbb{Z}$-기저를 갖고, $\{0\}$이 아닌 아이디얼 $I$에는 늘 두 원소의 기저가 있습니다. 그 가운데 첫 원소가 자연수 $a$이고 둘째 원소의 좌표가 $(b, c)$이며 $0 \le b < a$인 것이 정확히 하나 있고, 이것을 $I$의 표준 기저 $(a, b, c)$라 부릅니다. $a$는 $I$에 드는 가장 작은 자연수, $c$는 $I$의 원소의 둘째 좌표 가운데 가장 작은 양수이고, $c$는 $a$와 $b$를 나눕니다. 거꾸로 세 정수가 이런 조건과 $ac \mid \operatorname{Nm}_d(b + c\theta)$를 만족하면 그것을 표준 기저로 갖는 아이디얼이 있습니다($\theta$는 $\mathcal{E}_d$의 둘째 항). 그래서 아이디얼을 찾는 일이 정수 세 개를 찾는 일이 됩니다.

[[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]] $[\mathcal{O}_d : I]$는 몫환 $\mathcal{O}_d/I$의 원소의 개수입니다. 좌표가 $0 \le x < a$, $0 \le y < c$인 원소가 잉여류의 대표가 되므로 노름은 $ac$이고, 아무 $\mathbb{Z}$-기저의 좌표로 만든 행렬의 행렬식의 절댓값과도 같습니다. 노름이 $1$인 아이디얼은 $\mathcal{O}_d$뿐이고, $I \subseteq J$이면 $J$의 노름은 $I$의 노름의 약수이며, $\{0\}$이 아닌 아이디얼이 다른 아이디얼에 진포함되면 노름은 엄격히 큽니다. 노름이 주어진 수 이하인 아이디얼은 유한 개입니다. 원소의 노름 $\operatorname{Nm}_d$와 구별하려고 아이디얼의 노름에는 새 글자를 두지 않습니다.

[[conjugate-ideal|켤레 아이디얼]] $\sigma_d(I)$는 $I$의 원소마다 켤레를 씌운 집합입니다. $\sigma_d$는 정수환의 환 동형사상이므로 $\sigma_d(I)$도 아이디얼이고, 포함, 합, 곱, 소 아이디얼과 극대 아이디얼이라는 성질이 모두 옮겨집니다. 켤레는 $a$와 $c$를 바꾸지 않고 바꿀 수 있는 것은 $b$뿐이므로, 켤레 아이디얼의 노름은 원래 아이디얼의 노름과 같습니다. $d \equiv 1 \pmod 4$이면 $\theta$의 켤레가 $1 - \theta$여서 $b$를 바꾸는 식이 $d \equiv 2, 3$일 때와 다릅니다.

[[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]에서 이 강의의 약칭을 정합니다. $\alpha\mathcal{O}_d + \beta\mathcal{O}_d$를 아이디얼 $(\alpha, \beta)$로, $\alpha\mathcal{O}_d$를 아이디얼 $(\alpha)$로 쓰고, 순서쌍과 헷갈리지 않도록 늘 낱말 "아이디얼"을 붙입니다. $\mathbb{Z}$-기저의 두 원소는 아이디얼로도 그 아이디얼을 생성하므로, $\{0\}$이 아닌 모든 아이디얼은 표준 기저의 $a$와 $b + c\theta$로 생성되는 아이디얼 $(a, b + c\theta)$입니다. 두 아이디얼의 곱은 생성원끼리의 곱 네 개로 생성되고, $\{0\}$이 아닌 아이디얼에 자연수 $n$을 곱하면 표준 기저의 세 수가 모두 $n$배, 노름은 $n^2$배가 됩니다.

[[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]은 $[\mathcal{O}_d : \alpha\mathcal{O}_d] = |\operatorname{Nm}_d(\alpha)|$입니다. $\alpha$와 $\alpha\theta$가 주 아이디얼의 $\mathbb{Z}$-기저이고, 그 좌표 행렬이 2단원의 곱셈의 행렬 $A_\alpha$이며, 그 행렬식이 원소의 노름이기 때문입니다. 특히 자연수 $n$에 대하여 $[\mathcal{O}_d : \iota(n)\mathcal{O}_d] = n^2$이고, 서로 다른 자연수는 서로 다른 주 아이디얼을 생성합니다. 아이디얼에 드는 $0$이 아닌 원소의 노름은 그 아이디얼의 노름의 배수입니다.

[[finite-quotient-of-quadratic-ring|정수환을 아이디얼로 나눈 몫]]은 몫환 $\mathcal{O}_d/I$를 봅니다. $\{0\}$이 아닌 아이디얼로 나눈 몫은 원소가 노름만큼 있는 유한환이고, 유한 정역은 체이므로 영이 아닌 소 아이디얼은 극대 아이디얼입니다. 정수에서 오는 준동형의 핵은 $a\mathbb{Z}$이고, 표준 기저의 $c$가 $1$이면 몫은 $\mathbb{Z}_a$와 동형입니다. 노름이 소수 $p$이면 $c = 1$이어서 몫이 $\mathbb{Z}_p$이고 그 아이디얼은 극대입니다. 거꾸로는 되지 않아, $d = 5$에서 노름이 $4$인 $\iota(2)\mathcal{O}_5$도 극대 아이디얼입니다.

마지막으로 [[ideal-norm-examples|아이디얼 노름의 예]]에서 $\mathbb{Z}[\sqrt{-5}]$를 계산합니다. 노름이 $2$인 아이디얼은 아이디얼 $(2, 1 + \sqrt{-5})$ 하나뿐이고 노름이 $3$인 아이디얼은 아이디얼 $(3, 1 + \sqrt{-5})$와 그 켤레 둘뿐이며, 셋 다 극대이지만 노름이 $2$나 $3$인 원소가 없으므로 주 아이디얼이 아닙니다. 원소로는 두 가지로 쪼개지는 $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$에서, 네 주 아이디얼 $(2)$, $(3)$, $(1 \pm \sqrt{-5})$가 모두 이 세 아이디얼의 곱으로 쪼개집니다. 아이디얼이 소 아이디얼의 곱으로 하나뿐인 방식으로 분해된다는 것은 이 단원에서 증명하지 않습니다.
