---
title: 원소의 분해와 가역원
summary: 정수환 𝒪_d 의 가역원을 노름이 ±1 인 원소로 판정하고 허이차 수체의 가역원을 모두 구한다. 노름으로 나누어떨어짐과 기약원을 다루고, 노름의 절댓값에 대한 귀납으로 기약원 분해가 늘 있음을 보인 뒤, d = −5 에서 6 의 두 분해로 유일성이 깨지는 것을 본다. 아홉 개의 d 에서 반올림으로 노름 유클리드임을 증명하고 분해의 예를 든 다음, 실이차체의 기본 가역원 ε_d 가 있고 가역원이 모두 ±ε_dⁿ 임을 보인다.
concepts:
  - units-of-quadratic-integer-ring
  - norm-and-divisibility-in-quadratic-ring
  - existence-of-factorization-in-quadratic-ring
  - non-unique-factorization-z-sqrt-minus-5
  - norm-euclidean-quadratic-rings
  - ufd-quadratic-ring-examples
  - fundamental-unit-of-real-quadratic-field
---

이 단원은 2단원 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]부터 [[ring-of-integers-examples|이차 수체의 정수환의 예]]까지를 먼저 읽는다고 가정합니다. 환론 2 의 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]], [[factorization-into-irreducibles|기약원 분해]], [[unique-factorization-domain|유일 인수분해 정역]], [[uniqueness-when-irreducibles-are-prime|기약원이 소원이면 분해는 유일하다]], [[euclidean-domain|유클리드 정역]]과 [[gaussian-integers-are-euclidean|가우스 정수는 유클리드 정역]], 정수론 3 의 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]], [[fundamental-solution-of-pell|펠 방정식의 기본해]], [[negative-pell-equation|음의 펠 방정식]]도 인용합니다.

[[units-of-quadratic-integer-ring|정수환의 가역원]]은 $\mathcal{O}_d$의 가역원이 정확히 노름이 $1$이거나 $-1$인 원소라는 데서 시작합니다. 역원은 켤레에 노름을 곱한 것입니다. $d < 0$이면 노름이 두 제곱의 합이라 가역원이 몇 개 되지 않고, $d = -1$이면 넷, $d = -3$이면 여섯, 나머지 음의 $d$에서는 $\pm 1$ 둘뿐입니다. 이 강의는 가역원을 "단원"이라 부르지 않습니다.

[[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]은 나누어떨어짐을 노름의 나누어떨어짐으로 옮깁니다. $\alpha \mid \beta$이면 노름도 나누어떨어지고, 연관원끼리는 노름의 절댓값이 같으며, 가역원이 아닌 인수를 떼면 노름의 절댓값이 줄어듭니다. 그래서 노름의 절댓값이 소수인 원소는 기약원입니다. 거꾸로 노름이 같다고 연관원인 것은 아니고, $d = -1$의 $2 + i$와 $2 - i$가 그런 예입니다.

[[existence-of-factorization-in-quadratic-ring|기약원 분해의 존재]]는 노름의 절댓값에 대한 강한 귀납으로, $0$이 아니고 가역원이 아닌 모든 원소가 기약원 분해를 가진다는 것을 보입니다. 따라서 $\mathcal{O}_d$가 유일 인수분해 정역인지는 기약원이 모두 소원인지만 보면 됩니다.

[[non-unique-factorization-z-sqrt-minus-5|−5 의 정수환에서 6 의 두 분해]]는 그것이 실제로 깨지는 예입니다. $\mathcal{O}_{-5}$에는 노름이 $2$나 $3$인 원소가 없어서 $2$, $3$, $1 + \sqrt{-5}$, $1 - \sqrt{-5}$가 모두 기약원이고, $6$의 두 분해 $2 \cdot 3$과 $(1 + \sqrt{-5})(1 - \sqrt{-5})$는 노름이 $4 \cdot 9$와 $6 \cdot 6$으로 갈려 본질적으로 다릅니다. 이 넷은 어느 것도 소원이 아니고, $\mathcal{O}_{-5}$는 유일 인수분해 정역도, 주 아이디얼 정역도, 유클리드 정역도 아닙니다.

[[norm-euclidean-quadratic-rings|노름 유클리드인 이차 정수환]]은 반대쪽입니다. $d$가 $-11, -7, -3, -2, -1, 2, 3, 5, 13$ 가운데 하나이면 몫 $\alpha\beta^{-1}$의 좌표를 반올림한 원소로 나누어 나머지의 노름의 절댓값을 줄일 수 있습니다. $d \equiv 1 \pmod 4$이면 $1$, $\frac{1 + \sqrt{d}}{2}$에 관한 좌표를 반올림하므로 상한이 작아져 $d = -11$과 $d = 13$까지 닿습니다. 그래서 이 아홉 정수환은 유클리드 정역이고 유일 인수분해 정역입니다. [[ufd-quadratic-ring-examples|분해의 예]]는 그 가운데 넷에서 정수의 소수가 노름이 소수인 두 원소로 갈라지거나, 한 기약원의 제곱이 되거나, 기약원으로 남는 모습을 봅니다.

마지막으로 [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]은 $d > 1$의 가역원을 모두 구합니다. 원소는 모두 실수이므로 실수부로 크기를 비교하고, $1$보다 큰 가역원 $\frac{a + b\sqrt{d}}{2}$의 크기는 $a$의 크기와 같은 순서입니다. 그래서 $1$보다 큰 가역원 가운데 가장 작은 $\varepsilon_d$가 있고, 가역원은 모두 $\pm\varepsilon_d^n$($n \in \mathbb{Z}$)입니다. $d \equiv 2, 3 \pmod 4$이면 $\varepsilon_d$는 정수론 3 의 펠 방정식의 기본해(음의 펠 방정식에 해가 없을 때)나 음의 펠 방정식의 가장 작은 양의 해(해가 있을 때)와 같은 수입니다.
