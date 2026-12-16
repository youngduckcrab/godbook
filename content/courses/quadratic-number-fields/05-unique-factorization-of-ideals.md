---
title: 아이디얼의 유일 인수분해
summary: 여러 아이디얼의 곱과 거듭제곱을 정의하고, 내용 보조정리로 이차 수체의 정수환의 아이디얼과 그 켤레 아이디얼의 곱이 노름으로 생성한 주 아이디얼임을 보인다. 이것에서 아이디얼의 소거, '품으면 나눈다', 노름의 곱셈성이 나오고, 영이 아닌 소 아이디얼은 소수 하나 위에 있으며 노름이 p 나 p² 이다. 영이 아닌 아이디얼은 영이 아닌 소 아이디얼의 곱으로 순서를 빼고 하나뿐인 꼴로 쓰인다. 정수환보다 작은 환 ι(ℤ)[√−3] 에서는 소거가 깨진다.
concepts:
  - product-of-finitely-many-ideals
  - content-lemma-for-quadratic-ideals
  - product-with-conjugate-ideal
  - cancellation-and-divisibility-of-ideals
  - multiplicativity-of-ideal-norm
  - prime-ideals-of-quadratic-integer-ring
  - existence-of-prime-ideal-factorization
  - unique-prime-ideal-factorization
  - failure-in-z-sqrt-minus-3
---

이 단원은 1단원 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]부터 2단원 [[ring-of-integers-examples|이차 수체의 정수환의 예]]까지와 4단원 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]부터 [[ideal-norm-examples|아이디얼의 노름의 예]]까지를 먼저 읽는다고 가정합니다. 정수론 입문의 [[well-ordering-principle|정렬 원리]], 수학의 언어의 [[mathematical-induction|수학적 귀납법]]과 [[finite-set|유한집합]], 환론 2 의 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]], [[product-of-ideals|아이디얼의 곱]], [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]과 추상대수의 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]도 인용합니다.

[[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]은 단위원을 갖는 가환환에서 아이디얼의 열 $I_1, \dots, I_n$의 곱을 왼쪽부터 하나씩 곱해 나가는 재귀로 정의합니다. 빈 곱은 환 전체이고, 아이디얼 $I$의 거듭제곱은 $I^0$이 환 전체, $I^{k+1} = I^k I$입니다. 곱 $I_1 \cdots I_n$은 각 $I_k$에서 하나씩 가져온 원소의 곱 $x_1 \cdots x_n$을 모두 품는 가장 작은 아이디얼이고, 이 성질로부터 곱이 순서에 상관없다는 것, 인수를 크게 하면 곱도 커진다는 것, 소 아이디얼이 곱을 품으면 인수 하나를 품는다는 것이 나옵니다. 주 아이디얼끼리의 곱은 생성원의 곱으로 생성한 주 아이디얼입니다.

[[content-lemma-for-quadratic-ideals|내용 보조정리]]는 이차 수체의 정수환 $\mathcal{O}_d$에서 아이디얼의 곱을 하나 구체적으로 계산합니다. $\alpha$, $\beta$로 생성한 아이디얼과 $\sigma_d(\alpha)$, $\sigma_d(\beta)$로 생성한 아이디얼의 곱은, 세 정수 $\operatorname{Nm}_d(\alpha)$, $\operatorname{Tr}_d(\alpha\sigma_d(\beta))$, $\operatorname{Nm}_d(\beta)$의 최대공약수 $g$로 생성한 주 아이디얼입니다. $\beta = 0$이면 이것은 $\alpha\sigma_d(\alpha)$가 노름을 옮긴 정수라는 것과 같습니다. 증명에서 $\alpha\sigma_d(\beta)$를 $g$로 나눈 원소가 다시 정수환에 든다는 것을 노름과 대각합에 의한 판정으로 보이는데, 이 단계가 정수환이 대수적 정수 전체라는 사실을 씁니다. 자연수 $a$와 둘째 좌표가 $1$인 원소 $\beta$의 쌍에서 $a$가 $\operatorname{Nm}_d(\beta)$를 나누면 $g$는 $a$ 자신입니다. 두 노름의 최대공약수만으로는 $g$가 정해지지 않습니다. $d = -2$에서 $1 + \sqrt{-2}$와 $1 - \sqrt{-2}$는 노름이 둘 다 $3$이지만 $g = 1$입니다.

[[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]이 이 단원의 열쇠입니다. $\{0\}$이 아닌 아이디얼 $I$의 노름이 $n$이면 $I\,\sigma_d(I) = \iota(n)\mathcal{O}_d$입니다. 표준 기저 $(a, b, c)$에서 $I$를 $\iota(c)$와 둘째 좌표가 $1$인 원소를 갖는 아이디얼 $J$의 곱으로 나누면, $a = ca'$인 $a'$에 대해 $J$와 그 켤레의 곱은 내용 보조정리의 마지막 경우이고 그 값은 $\iota(a')\mathcal{O}_d$이므로, 전체는 $\iota(c^2a') = \iota(ac)$로 생성됩니다. 곱한 결과가 정수 하나로 생성한 주 아이디얼이라는 것이 아래의 소거와 나눔을 모두 받쳐 줍니다.

이것에서 정수의 나눗셈을 닮은 성질들이 나옵니다. [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]은 $I \ne \{0\}$이면 $IJ = IL$에서 $J = L$이라는 소거와, $J = IL$인 $L$이 있을 때 "$I$가 $J$를 나눈다"고 정의하면 $I$가 $J$를 나누는 것은 정확히 $J \subseteq I$일 때라는 것을 보입니다. 아이디얼에서는 큰 쪽이 나누는 쪽입니다. [[multiplicativity-of-ideal-norm|아이디얼 노름의 곱셈성]]은 $[\mathcal{O}_d : IJ] = [\mathcal{O}_d : I]\,[\mathcal{O}_d : J]$이고, 그래서 나누는 아이디얼의 노름은 나뉘는 아이디얼의 노름을 나눕니다. 곱은 교집합과 다를 수 있습니다. $d = -5$에서 노름이 $2$인 소 아이디얼 $P$에 대해 $P \cap P = P$의 노름은 $2$이지만 $P^2 = 2\mathcal{O}_{-5}$의 노름은 $4$입니다.

[[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]은 $\{0\}$이 아닌 소 아이디얼 $P$에 드는 정수가 정확히 한 소수 $p$의 배수들이라는 것을 보이고, 이 $p$를 $P$ 아래의 소수라 부릅니다. $P$의 노름은 $p$나 $p^2$이고, $p^2$인 것은 $P$가 $\iota(p)\mathcal{O}_d$ 자신일 때뿐이며, 노름이 $p$이면 $\iota(p)\mathcal{O}_d = P\,\sigma_d(P)$입니다.

[[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]는 $\{0\}$이 아닌 아이디얼이 $\{0\}$이 아닌 소 아이디얼의 열의 곱으로 쓰인다는 것을 노름에 대한 정렬 원리로 보입니다. $I$를 품는 진아이디얼 가운데 노름이 가장 작은 것은 극대 아이디얼이고, 그것으로 $I$를 나눈 몫은 노름이 더 작습니다. [[unique-prime-ideal-factorization|소 아이디얼 분해의 유일성]]은 두 분해가 길이가 같고 순서만 다르다는 것을, $\{0\}$이 아닌 소 아이디얼이 $\{0\}$이 아닌 소 아이디얼의 곱을 품으면 그 인수 하나와 같다는 것과 소거로 보입니다. 그래서 소 아이디얼 $P$가 $I$의 분해에 몇 번 나오는지는 분해에 상관없이 정해집니다. $d = -5$에서 원소 $6$의 두 곱 $2 \cdot 3$과 $(1 + \sqrt{-5})(1 - \sqrt{-5})$은 아이디얼로 쪼개면 같은 소 아이디얼 넷을 다르게 묶은 것입니다.

마지막으로 [[failure-in-z-sqrt-minus-3|정수환보다 작은 환에서 깨지는 예]]는 정수환을 더 작은 환으로 바꾸면 위의 소거가 깨진다는 것을 보여 줍니다. $\iota(\mathbb{Z})[\sqrt{-3}]$에서 $2$와 $1 + \sqrt{-3}$으로 생성한 아이디얼 $P$는 극대 아이디얼이고, $P$의 제곱은 $2$로 생성한 주 아이디얼과 $P$의 곱과 같지만 $P$는 그 주 아이디얼이 아닙니다. 그래서 이 환에서는 아이디얼의 곱을 소거할 수 없습니다. 내용 보조정리의 증명에 나오는 $\frac{1 - \sqrt{-3}}{2}$가 이 환에 없기 때문이고, $\mathcal{O}_{-3}$에서는 같은 두 원소가 $2$로 생성한 주 아이디얼을 생성합니다.
