---
title: 이차 수체
summary: 1 이 아닌 제곱 인수가 없는 정수 d 와 그 성질(4 로 나눈 나머지, 0 이 아닌 유리수의 dq² 꼴)을 정하고, 복소수 √d 와 이차 수체 ι(ℚ)(√d) 를 정의한다. 켤레 σ_d 가 ι(ℚ) 를 고정하는 하나뿐인 자기동형임을 보이고, 노름 Nm_d 와 대각합 Tr_d 의 곱셈성·가법성과 최소다항식 X² − Tr X + Nm 을 증명한 뒤, 서로 다른 d 가 서로 다른 체를 주며 차수가 2 인 ℂ 의 부분체가 모두 이차 수체임을 보이고 여섯 체에서 계산해 본다.
concepts:
  - squarefree-integer-for-quadratic-fields
  - quadratic-field
  - conjugation-on-quadratic-field
  - norm-and-trace-in-quadratic-field
  - minimal-polynomial-in-quadratic-field
  - quadratic-fields-are-distinct
  - quadratic-field-examples
---

이 단원은 수학의 언어와 정수론 입문의 소수와 최대공약수, 다항식환과 체의 [[simple-algebraic-extension|단순 대수적 확대]]와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 $\iota$, 복소수 강의의 [[complex-field|복소수체]]와 [[complex-conjugate|켤레복소수]]를 먼저 읽는다고 가정합니다. 정수론 3 4단원의 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]], 환론 2 6단원의 [[gaussian-integers|가우스 정수]], 체론 2 의 [[degree-two-extension|차수가 2인 확대]]도 인용합니다.

[[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]는 $0$이 아니고 $2$ 이상인 어떤 자연수의 제곱으로도 나누어떨어지지 않는 정수입니다. 해석적 정수론 입문의 [[squarefree-number|제곱 인수가 없는 수]]를 음의 정수까지 넓힌 것이고, 자연수에서는 둘이 같은 뜻입니다. 이런 $d$는 $4$로 나눈 나머지가 $1$, $2$, $3$ 가운데 하나이고, $0$이 아닌 모든 유리수는 제곱 인수가 없는 정수 $d$와 양의 유리수 $q$로 $dq^2$ 꼴로 정확히 한 가지로 쓰입니다. 이 마지막 사실이 뒤에서 "서로 다른 $d$는 서로 다른 체"의 근거가 됩니다.

[[quadratic-field|이차 수체]]는 $1$이 아닌 제곱 인수가 없는 정수 $d$에 대하여 $\mathbb{C}$ 안에서 $\iota(\mathbb{Q})$에 복소수 $\sqrt{d}$를 붙인 체 $\iota(\mathbb{Q})(\sqrt{d})$입니다. $d > 0$이면 $\sqrt{d}$는 실수 $\sqrt{d}$를 옮긴 것이고, $d < 0$이면 허수축 위의 $\iota(\sqrt{-d})\,i$로 정합니다. 원소는 $x + y\sqrt{d}$($x, y$는 유리수)로 정확히 한 가지로 쓰이고, $d > 0$이면 정수론 3 의 실수 속의 체를 옮긴 것입니다. $\sqrt{-2}\sqrt{-3} = -\sqrt{6}$이듯 $\sqrt{a}\sqrt{b} = \sqrt{ab}$는 두 수가 모두 음수일 때 성립하지 않을 수 있으므로, 근호끼리의 곱은 늘 정의로 돌아가 계산합니다.

[[conjugation-on-quadratic-field|이차 수체의 켤레]] $\sigma_d$는 $x + y\sqrt{d}$를 $x - y\sqrt{d}$로 보내는 함수입니다. $\sigma_d$는 체의 자기동형이고, 고정하는 원소는 정확히 $\iota(\mathbb{Q})$의 원소이며, $\iota(\mathbb{Q})$를 고정하는 자기동형은 항등함수와 $\sigma_d$뿐입니다. $d < 0$이면 $\sigma_d$는 켤레복소수와 같지만, $d > 0$이면 모든 원소가 실수라 켤레복소수는 항등함수이고 $\sigma_d$와 다릅니다.

[[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]은 $\operatorname{Nm}_d(\alpha) = \alpha\,\sigma_d(\alpha)$와 $\operatorname{Tr}_d(\alpha) = \alpha + \sigma_d(\alpha)$를 유리수로 읽은 것입니다. $x + y\sqrt{d}$에서 각각 $x^2 - dy^2$, $2x$이고, 노름은 곱을, 대각합은 합을 지킵니다. $\alpha$와 $\sigma_d(\alpha)$는 유리수 계수 이차식 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$의 두 근이고, $d = -1$에서는 가우스 정수의 노름, $d > 0$에서는 정수론 3 의 $N_d$와 같은 값입니다. 노름과 대각합은 곱셈 행렬의 행렬식과 대각합이기도 합니다.

[[minimal-polynomial-in-quadratic-field|이차 수체 원소의 최소다항식]]은 그 이차식이 언제 최소다항식인지를 정합니다. $y \ne 0$이면 최소다항식은 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$이고 $\alpha$ 하나가 체 전체를 생성하지만, $y = 0$이면 $\alpha$는 유리수라 최소다항식은 일차식입니다.

[[quadratic-fields-are-distinct|서로 다른 d 의 이차 수체]]는 이 매김에 빠짐도 겹침도 없다는 것입니다. $d \ne e$이면 두 체는 서로 다르고 교집합은 $\iota(\mathbb{Q})$이며, $\iota(\mathbb{Q})$ 위의 차수가 $2$인 $\mathbb{C}$의 부분체는 모두 정확히 하나의 $d$에 대한 이차 수체입니다. "제곱 인수가 없는"을 빼면 $2i$와 $i$가 같은 체를 주듯 겹침이 생깁니다. 마지막으로 [[quadratic-field-examples|이차 수체의 예]]에서 $d = -1, -3, 5, -2, 6, -7$의 여섯 체에서 원소 하나씩의 노름, 대각합, 최소다항식, 역원을 계산합니다. $\omega_3 = -\frac{1}{2} + \frac{1}{2}\sqrt{-3}$과 $\frac{1}{2} + \frac{1}{2}\sqrt{5}$처럼 $x$, $y$가 정수가 아닌데도 최소다항식의 계수가 정수인 원소가 있습니다.
