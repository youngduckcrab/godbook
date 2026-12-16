---
title: 아이디얼의 유일 인수분해
summary: 여러 아이디얼의 곱과 아이디얼의 거듭제곱을 재귀 정리로 정의하고, 이차 수체의 정수환에서 두 원소로 생성한 아이디얼과 그 켤레들로 생성한 아이디얼의 곱이 생성원의 노름과 대각합이 정하는 정수의 주 아이디얼이라는 내용 보조정리를 증명한다. 정수환보다 작은 환 ι(ℤ)[√−3] 에서는 아이디얼의 곱을 소거할 수 없음을 본다.
concepts:
  - product-of-finitely-many-ideals
  - content-lemma-for-quadratic-ideals
  - failure-in-z-sqrt-minus-3
---

이 단원은 1단원 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]부터 2단원 [[ring-of-integers-examples|이차 수체의 정수환의 예]]까지를 먼저 읽는다고 가정합니다. 환론 2 의 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]], [[product-of-ideals|아이디얼의 곱]], [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]과 추상대수의 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]도 인용합니다.

[[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]은 단위원을 갖는 가환환에서 아이디얼의 열 $I_1, \dots, I_n$의 곱을 왼쪽부터 하나씩 곱해 나가는 재귀로 정의합니다. 빈 곱은 환 전체이고, 아이디얼 $I$의 거듭제곱은 $I^0$이 환 전체, $I^{k+1} = I^k I$입니다. 곱 $I_1 \cdots I_n$은 각 $I_k$에서 하나씩 가져온 원소의 곱 $x_1 \cdots x_n$을 모두 품는 가장 작은 아이디얼이고, 이 성질로부터 곱이 순서에 상관없다는 것, 인수를 크게 하면 곱도 커진다는 것, 소 아이디얼이 곱을 품으면 인수 하나를 품는다는 것이 나옵니다. 주 아이디얼끼리의 곱은 생성원의 곱으로 생성한 주 아이디얼입니다.

[[content-lemma-for-quadratic-ideals|내용 보조정리]]는 이차 수체의 정수환 $\mathcal{O}_d$에서 아이디얼의 곱을 하나 구체적으로 계산합니다. $\alpha$, $\beta$로 생성한 아이디얼과 $\sigma_d(\alpha)$, $\sigma_d(\beta)$로 생성한 아이디얼의 곱은, 세 정수 $\operatorname{Nm}_d(\alpha)$, $\operatorname{Tr}_d(\alpha\sigma_d(\beta))$, $\operatorname{Nm}_d(\beta)$의 최대공약수 $g$로 생성한 주 아이디얼입니다. $\beta = 0$이면 이것은 $\alpha\sigma_d(\alpha)$가 노름을 옮긴 정수라는 것과 같습니다. 증명에서 $\alpha\sigma_d(\beta)$를 $g$로 나눈 원소가 다시 정수환에 든다는 것을 노름과 대각합에 의한 판정으로 보이는데, 이 단계가 정수환이 대수적 정수 전체라는 사실을 씁니다. 자연수 $a$와 둘째 좌표가 $1$인 원소 $\beta$의 쌍에서 $a$가 $\operatorname{Nm}_d(\beta)$를 나누면 $g$는 $a$ 자신입니다. 두 노름의 최대공약수만으로는 $g$가 정해지지 않습니다. $d = -2$에서 $1 + \sqrt{-2}$와 $1 - \sqrt{-2}$는 노름이 둘 다 $3$이지만 $g = 1$입니다.

[[failure-in-z-sqrt-minus-3|정수환보다 작은 환에서 깨지는 예]]는 정수환을 더 작은 환으로 바꾸면 무엇이 깨지는지 보여 줍니다. $\iota(\mathbb{Z})[\sqrt{-3}]$에서 $2$와 $1 + \sqrt{-3}$으로 생성한 아이디얼 $P$는 극대 아이디얼이고, $P$의 제곱은 $2$로 생성한 주 아이디얼과 $P$의 곱과 같지만 $P$는 그 주 아이디얼이 아닙니다. 그래서 이 환에서는 아이디얼의 곱을 소거할 수 없습니다. 내용 보조정리의 증명에 나오는 $\frac{1 - \sqrt{-3}}{2}$가 이 환에 없기 때문이고, $\mathcal{O}_{-3}$에서는 같은 두 원소가 $2$로 생성한 주 아이디얼을 생성합니다.
