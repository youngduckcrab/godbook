---
title: 이차 무리수와 라그랑주의 연분수 정리
summary: 제곱수가 아닌 자연수의 제곱근이 무리수임을 유리근 정리로 보이고, 실수 안의 체 ℚ(√d) 에서 켤레와 노름을 정의해 그 성질을 정리한다.
concepts:
  - irrationality-of-square-root-of-nonsquare
  - quadratic-field-in-reals
---

이 단원은 다항식환과 체 강의의 유리근 정리와 $\mathbb{Q}(\sqrt{a})$의 예, 해석학 입문의 제곱근과 아르키메데스 성질을 씁니다.

[[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]는 $\sqrt{2}$가 무리수라는 사실을 넓힙니다. $\sqrt{d}$가 유리수이면 모닉 다항식 $X^2 - d$의 유리수 근이므로 유리근 정리에 의해 정수이고, 따라서 $d$는 어떤 정수의 제곱, 곧 제곱수입니다. 같은 논법으로 $X^2 - d$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $d$가 제곱수가 아닐 때입니다. 제곱수가 아닌 자연수 $d$는 연이은 두 제곱수 $m^2 < d < (m + 1)^2$ 사이에 있고, 그때 $m < \sqrt{d} < m + 1$이라는 것도 함께 진술합니다. $d$에 제곱인수가 없다는 가정은 두지 않습니다.

[[quadratic-field-in-reals|실수 속의 ℚ(√d)]]는 다항식환과 체 강의가 $F(\alpha)$로 정의한 체를 $F = \mathbb{Q}$, $\alpha = \sqrt{d}$에 쓴 것입니다. $\mathbb{Q} \subseteq \mathbb{R}$이므로 이 체는 $\mathbb{R}$ 안에 바로 있고, 원소는 유리수 $x$, $y$로 $x + y\sqrt{d}$ 꼴로 꼭 한 가지로 쓰입니다. 여기에 켤레 $\alpha' = x - y\sqrt{d}$와 노름 $N_d(\alpha) = \alpha\alpha' = x^2 - dy^2$을 더합니다. 켤레는 합, 곱, 역수를 지키고, 노름은 곱셈적이며 $0$에서만 $0$입니다. $N_d(\alpha)$는 가우스 정수의 노름 $N(\alpha)$와 다른 것이고 음수일 수도 있어서 기호를 나눕니다. 유리수가 아닌 $\alpha \in \mathbb{Q}(\sqrt{d})$는 정수 계수 이차식의 근이고, 유리수 계수 이차식이 $\alpha$를 근으로 가지면 그 실근은 정확히 $\alpha$와 $\alpha'$입니다. 그래서 무리수 $\alpha$의 켤레는 "같은 이차식의 다른 근"이고, $\alpha$를 품는 $\mathbb{Q}(\sqrt{d})$를 어느 $d$로 잡든 같습니다.
