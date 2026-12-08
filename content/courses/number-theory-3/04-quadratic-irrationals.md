---
title: 이차 무리수와 라그랑주의 연분수 정리
summary: 제곱수가 아닌 자연수의 제곱근이 무리수임을 유리근 정리로 보이고, 실수 안의 체 ℚ(√d) 에서 켤레와 노름을 정의한다. 이차 무리수와 그 표준꼴 (P + √D)/Q, 주기 연분수를 정의하고, 주기 연분수의 값이 이차 무리수라는 오일러의 정리를 증명한다.
concepts:
  - irrationality-of-square-root-of-nonsquare
  - quadratic-field-in-reals
  - quadratic-irrational
  - quadratic-irrational-normal-form
  - periodic-continued-fraction
  - periodic-implies-quadratic-irrational
---

이 단원은 다항식환과 체 강의의 유리근 정리와 $\mathbb{Q}(\sqrt{a})$의 예, 해석학 입문의 제곱근과 아르키메데스 성질을 씁니다.

[[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]는 $\sqrt{2}$가 무리수라는 사실을 넓힙니다. $\sqrt{d}$가 유리수이면 모닉 다항식 $X^2 - d$의 유리수 근이므로 유리근 정리에 의해 정수이고, 따라서 $d$는 어떤 정수의 제곱, 곧 제곱수입니다. 같은 논법으로 $X^2 - d$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $d$가 제곱수가 아닐 때입니다. 제곱수가 아닌 자연수 $d$는 연이은 두 제곱수 $m^2 < d < (m + 1)^2$ 사이에 있고, 그때 $m < \sqrt{d} < m + 1$이라는 것도 함께 진술합니다. $d$에 제곱인수가 없다는 가정은 두지 않습니다.

[[quadratic-field-in-reals|실수 속의 ℚ(√d)]]는 다항식환과 체 강의가 $F(\alpha)$로 정의한 체를 $F = \mathbb{Q}$, $\alpha = \sqrt{d}$에 쓴 것입니다. $\mathbb{Q} \subseteq \mathbb{R}$이므로 이 체는 $\mathbb{R}$ 안에 바로 있고, 원소는 유리수 $x$, $y$로 $x + y\sqrt{d}$ 꼴로 꼭 한 가지로 쓰입니다. 여기에 켤레 $\alpha' = x - y\sqrt{d}$와 노름 $N_d(\alpha) = \alpha\alpha' = x^2 - dy^2$을 더합니다. 켤레는 합, 곱, 역수를 지키고, 노름은 곱셈적이며 $0$에서만 $0$입니다. $N_d(\alpha)$는 가우스 정수의 노름 $N(\alpha)$와 다른 것이고 음수일 수도 있어서 기호를 나눕니다. 유리수가 아닌 $\alpha \in \mathbb{Q}(\sqrt{d})$는 정수 계수 이차식의 근이고, 유리수 계수 이차식이 $\alpha$를 근으로 가지면 그 실근은 정확히 $\alpha$와 $\alpha'$입니다. 그래서 무리수 $\alpha$의 켤레는 "같은 이차식의 다른 근"이고, $\alpha$를 품는 $\mathbb{Q}(\sqrt{d})$를 어느 $d$로 잡든 같습니다.

[[quadratic-irrational|이차 무리수]]는 정수 계수 이차식의 근인 무리수입니다. 근의 공식을 쓰면 이차 무리수는 정확히 어떤 $\mathbb{Q}(\sqrt{d})$에 들어 있는 유리수가 아닌 수이고, 그래서 위의 켤레를 이차 무리수에 그대로 씁니다. 이차 무리수 $\alpha$의 분수 일차식 $\dfrac{u\alpha + v}{w\alpha + z}$(계수는 유리수)는 $uz - vw \ne 0$이면 다시 이차 무리수이고, 그 켤레는 같은 식에 $\alpha'$을 넣은 것입니다. 연분수의 완전몫은 서로 이런 식으로 이어져 있으므로, 이 사실이 이 단원과 뒤 단원에서 여러 번 쓰입니다.

[[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]은 이차 무리수를 정수 $P$, $Q$, $D$로 $\dfrac{P + \sqrt{D}}{Q}$로 쓰되 $Q$가 $D - P^2$을 나누게 할 수 있다는 정리입니다. 이 꼴은 하나로 정해지지 않지만, 라그랑주의 정리를 증명할 때 완전몫을 이 꼴로 두고 $P$와 $Q$가 정수로 남는 것을 따라갑니다.

[[periodic-continued-fraction|주기 연분수]]는 어느 번호 $n_0$부터 $\ell$칸마다 같은 항이 되풀이되는 무한 단순 연분수이고, $n_0 = 0$으로 잡을 수 있으면 순순환이라 합니다. 되풀이되는 마디에 윗줄을 그어 $[2; \overline{1, 3}]$처럼 씁니다. 주기는 하나로 정해지지 않으므로 가장 작은 주기를 따로 두고, 모든 주기가 그 배수라는 것을 보입니다. 연분수가 $n_0$부터 주기 $\ell$을 갖는 것은 정확히 두 완전몫 $r_{n_0}$과 $r_{n_0 + \ell}$이 같을 때이며, 이것이 라그랑주의 정리에서 주기를 얻는 길입니다.

[[periodic-implies-quadratic-irrational|주기 연분수는 이차 무리수 (오일러)]]는 순순환 연분수 $y$가 $y = [b_0; b_1, \dots, b_{\ell - 1}, y]$를 만족한다는 데서 출발합니다. 수렴분수의 공식으로 이 등식을 펴면 정수 계수 이차식이 되고, 무한 단순 연분수의 값은 무리수이므로 $y$는 이차 무리수입니다. 주기가 늦게 시작하면 앞부분을 분수 일차식으로 붙이며, 그 행렬식이 $\pm 1$이어서 값은 다시 이차 무리수입니다.
