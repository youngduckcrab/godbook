---
title: 이차 수체의 정수환
summary: 이차 수체의 원소 가운데 대수적 정수인 것들의 집합 𝒪_d 를 정수환으로 정의하고, 원소가 𝒪_d 에 드는 것이 노름과 대각합이 정수인 것과 같음을 보인다. d 를 4 로 나눈 나머지에 따라 𝒪_d 가 1, √d 또는 1, (1+√d)/2 를 기저로 갖는 자유 ℤ-가군임을 증명하고, 판별식 Δ_d, 곱셈 행렬, √d 가 생성하는 부분환과의 지표를 다룬 뒤 여덟 체에서 정수환과 판별식을 구한다.
concepts:
  - ring-of-integers-of-quadratic-field
  - integrality-by-norm-and-trace
  - integral-basis-of-quadratic-field
  - discriminant-of-quadratic-field
  - quadratic-integer-ring-as-lattice
  - subrings-z-sqrt-d-in-ring-of-integers
  - ring-of-integers-examples
---

이 단원은 1단원 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]부터 [[quadratic-field-examples|이차 수체의 예]]까지를 먼저 읽는다고 가정합니다. 유한군의 표현론 8단원의 [[algebraic-integer|대수적 정수]]와 대수적 정수가 환을 이룬다는 것, 가군 강의의 [[free-module|자유 가군]]과 [[rank-of-free-module-over-a-domain|정역 위의 자유 가군의 계수]], 복소 선형대수의 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 정수론 3 의 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]], 환론 2 의 [[gaussian-integers|가우스 정수]]도 인용합니다.

[[ring-of-integers-of-quadratic-field|이차 수체의 정수환]] $\mathcal{O}_d$는 $\iota(\mathbb{Q})(\sqrt{d})$의 원소 가운데 정수 계수 모닉 다항식의 근이 되는 것, 곧 대수적 정수인 것 전체입니다. 대수적 정수끼리의 합과 곱이 다시 대수적 정수이므로 $\mathcal{O}_d$는 $\mathbb{C}$의 부분환이고 정역입니다. 유리수 가운데 대수적 정수는 정수뿐이므로 $\mathcal{O}_d \cap \iota(\mathbb{Q}) = \iota(\mathbb{Z})$이고, $\mathcal{O}_d$는 켤레 $\sigma_d$로 자기 자신에 옮겨지며, 그 원소의 노름과 대각합은 정수입니다.

[[integrality-by-norm-and-trace|노름과 대각합에 의한 정수환의 판정]]은 이 마지막 사실의 역입니다. 원소 $\alpha$는 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$의 근이므로, 노름과 대각합이 둘 다 정수이기만 하면 $\alpha \in \mathcal{O}_d$입니다. 둘 가운데 하나만 정수인 것으로는 모자랍니다. $d = -2$에서 $1 + \frac{1}{2}\sqrt{-2}$는 대각합이 $2$이지만 노름이 $\frac{3}{2}$이고, $\frac{1}{3} + \frac{2}{3}\sqrt{-2}$는 노름이 $1$이지만 대각합이 $\frac{2}{3}$입니다.

[[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]은 이 판정을 좌표로 풉니다. $x + y\sqrt{d}$가 $\mathcal{O}_d$에 들려면 $2x$, $2y$가 정수여야 하고, $d \equiv 2, 3 \pmod 4$이면 $x$, $y$ 자체가 정수여야 하며, $d \equiv 1 \pmod 4$이면 $x$, $y$가 둘 다 정수이거나 둘 다 정수에 $\frac{1}{2}$을 더한 수일 수도 있습니다. 그래서 정수환은 $m + n\sqrt{d}$ 전체이거나 $m + n \cdot \frac{1 + \sqrt{d}}{2}$ 전체이고, 좌표 $m$, $n$은 하나로 정해집니다.

[[discriminant-of-quadratic-field|이차 수체의 판별식]] $\Delta_d$는 $d \equiv 1 \pmod 4$이면 $d$, 아니면 $4d$입니다. 둘째 기저 원소와 그 켤레의 차의 제곱이 $\Delta_d$를 옮긴 것이고, 판별식이 같으면 $d$도 같습니다. 기저를 $1$, $\sqrt{d}$로 잡아 같은 계산을 하면 $d \equiv 1$일 때에도 $4d$가 나오므로, 판별식은 정수환의 기저로 계산해야 합니다.

[[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]는 앞의 꼴을 가군의 말로 옮깁니다. 표준 정수 기저 $\mathcal{E}_d$는 $\mathcal{O}_d$의 $\mathbb{Z}$-기저이고, $\mathcal{O}_d$는 자유 계수가 $2$인 자유 $\mathbb{Z}$-가군입니다. 원소 $\alpha$를 곱하는 사상은 좌표에 정수 행렬 $A_\alpha$를 곱하는 것이고, $\det A_\alpha$와 $A_\alpha$의 대각성분의 합이 각각 노름과 대각합입니다. 원소가 정수 $n$의 배수인지는 두 좌표가 $n$으로 나누어떨어지는지로 판정되고, 이차 수체의 모든 원소는 적당한 자연수를 곱하면 $\mathcal{O}_d$에 듭니다.

[[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]은 $m + n\sqrt{d}$ 전체 $\iota(\mathbb{Z})[\sqrt{d}]$와 $\mathcal{O}_d$를 비교합니다. $d \equiv 2, 3 \pmod 4$이면 둘은 같고, $d \equiv 1 \pmod 4$이면 $\iota(\mathbb{Z})[\sqrt{d}]$는 덧셈군으로서 $\mathcal{O}_d$의 지표가 $2$인 부분군입니다. $d > 0$이면 정수론 3 의 실수의 부분환 $\mathbb{Z}[\sqrt{d}]$를 옮긴 것이고, $d = -1$이면 가우스 정수와 같습니다.

마지막으로 [[ring-of-integers-examples|이차 수체의 정수환의 예]]에서 $d = -1, -3, 5, -5, -7, 2, 3, 13$의 정수환과 판별식을 구합니다. $d = -3$에서는 $\frac{1 + \sqrt{-3}}{2}$가 정수환에 들지만 $d = 3$에서는 $\frac{1 + \sqrt{3}}{2}$가 들지 않듯, 부호를 바꾸면 $4$로 나눈 나머지와 함께 정수환의 꼴도 바뀔 수 있습니다.
