---
title: 이차 무리수와 라그랑주의 연분수 정리
summary: 제곱수가 아닌 자연수의 제곱근이 무리수임을 유리근 정리로 보이고, 실수 안의 체 ℚ(√d) 에서 켤레와 노름을 정의한다. 이차 무리수와 그 표준꼴 (P + √D)/Q, 주기 연분수를 정의하고, 주기 연분수의 값이 이차 무리수라는 오일러의 정리와 이차 무리수의 연분수 전개가 주기적이라는 라그랑주의 정리를 증명한다. 2 + √7, (1 + √7)/2, √7 의 전개를 점화식으로 계산한다.
concepts:
  - irrationality-of-square-root-of-nonsquare
  - quadratic-field-in-reals
  - quadratic-irrational
  - quadratic-irrational-normal-form
  - periodic-continued-fraction
  - periodic-implies-quadratic-irrational
  - lagrange-continued-fraction-theorem
  - quadratic-irrational-continued-fraction-examples
---

이 단원은 다항식환과 체 강의의 유리근 정리와 $\mathbb{Q}(\sqrt{a})$의 예, 해석학 입문의 제곱근과 아르키메데스 성질, 수학의 언어 강의의 비둘기집 원리를 씁니다.

[[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]는 $\sqrt{2}$가 무리수라는 사실을 넓힙니다. $\sqrt{d}$가 유리수이면 모닉 다항식 $X^2 - d$의 유리수 근이므로 유리근 정리에 의해 정수이고, 따라서 $d$는 어떤 정수의 제곱, 곧 제곱수입니다. 같은 논법으로 $X^2 - d$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $d$가 제곱수가 아닐 때입니다. 제곱수가 아닌 자연수 $d$는 연이은 두 제곱수 $m^2 < d < (m + 1)^2$ 사이에 있고, 그때 $m < \sqrt{d} < m + 1$이라는 것도 함께 진술합니다. $d$에 제곱인수가 없다는 가정은 두지 않습니다.

[[quadratic-field-in-reals|실수 속의 ℚ(√d)]]는 다항식환과 체 강의가 $F(\alpha)$로 정의한 체를 $F = \mathbb{Q}$, $\alpha = \sqrt{d}$에 쓴 것입니다. $\mathbb{Q} \subseteq \mathbb{R}$이므로 이 체는 $\mathbb{R}$ 안에 바로 있고, 원소는 유리수 $x$, $y$로 $x + y\sqrt{d}$ 꼴로 꼭 한 가지로 쓰입니다. 여기에 켤레 $\alpha' = x - y\sqrt{d}$와 노름 $N_d(\alpha) = \alpha\alpha' = x^2 - dy^2$을 더합니다. 켤레는 합, 곱, 역수를 지키고, 노름은 곱셈적이며 $0$에서만 $0$입니다. $N_d(\alpha)$는 가우스 정수의 노름 $N(\alpha)$와 다른 것이고 음수일 수도 있어서 기호를 나눕니다. 유리수가 아닌 $\alpha \in \mathbb{Q}(\sqrt{d})$는 정수 계수 이차식의 근이고, 유리수 계수 이차식이 $\alpha$를 근으로 가지면 그 실근은 정확히 $\alpha$와 $\alpha'$입니다. 그래서 무리수 $\alpha$의 켤레는 "같은 이차식의 다른 근"이고, $\alpha$를 품는 $\mathbb{Q}(\sqrt{d})$를 어느 $d$로 잡든 같습니다.

[[quadratic-irrational|이차 무리수]]는 정수 계수 이차식의 근인 무리수입니다. 근의 공식을 쓰면 이차 무리수는 정확히 어떤 $\mathbb{Q}(\sqrt{d})$에 들어 있는 유리수가 아닌 수이고, 그래서 위의 켤레를 이차 무리수에 그대로 씁니다. 이차 무리수 $\alpha$의 분수 일차식 $\dfrac{u\alpha + v}{w\alpha + z}$(계수는 유리수)는 $uz - vw \ne 0$이면 다시 이차 무리수이고, 그 켤레는 같은 식에 $\alpha'$을 넣은 것입니다. 연분수의 완전몫은 서로 이런 식으로 이어져 있으므로, 이 사실이 이 단원과 뒤 단원에서 여러 번 쓰입니다.

[[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]은 이차 무리수를 정수 $P$, $Q$, $D$로 $\dfrac{P + \sqrt{D}}{Q}$로 쓰되 $Q$가 $D - P^2$을 나누게 할 수 있다는 정리입니다. 이 꼴은 하나로 정해지지 않습니다. 라그랑주의 연분수 정리는 완전몫을 모두 이 꼴로 쓰고, 처음에 $Q$가 $D - P^2$을 나누게 해 두면 그 뒤의 $P$와 $Q$도 정수로 남는다는 것을 보입니다.

[[periodic-continued-fraction|주기 연분수]]는 어느 번호 $n_0$부터 $\ell$칸마다 같은 항이 되풀이되는 무한 단순 연분수이고, $n_0 = 0$으로 잡을 수 있으면 순순환이라 합니다. 되풀이되는 마디에 윗줄을 그어 $[2; \overline{1, 3}]$처럼 씁니다. 주기는 하나로 정해지지 않으므로 가장 작은 주기를 따로 두고, 모든 주기가 그 배수라는 것을 보입니다. 연분수가 $n_0$부터 주기 $\ell$을 갖는 것은 정확히 두 완전몫 $r_{n_0}$과 $r_{n_0 + \ell}$이 같을 때이며, 이것이 라그랑주의 정리에서 주기를 얻는 길입니다.

[[periodic-implies-quadratic-irrational|주기 연분수는 이차 무리수 (오일러)]]는 순순환 연분수 $y$가 $y = [b_0; b_1, \dots, b_{\ell - 1}, y]$를 만족한다는 데서 출발합니다. 수렴분수의 공식으로 이 등식을 펴면 정수 계수 이차식이 되고, 무한 단순 연분수의 값은 무리수이므로 $y$는 이차 무리수입니다. 주기가 늦게 시작하면 앞부분을 분수 일차식으로 붙이며, 그 행렬식이 $\pm 1$이어서 값은 다시 이차 무리수입니다.

[[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]는 오일러의 정리의 역입니다. 이차 무리수 $\alpha$를 표준꼴 $\dfrac{P_0 + \sqrt{D}}{Q_0}$로 쓰면 완전몫은 모두 $\dfrac{P_k + \sqrt{D}}{Q_k}$ 꼴이고, 정수 $P_k$, $Q_k$는 $P_{k+1} = a_k Q_k - P_k$, $Q_k Q_{k+1} = D - P_{k+1}^2$을 따릅니다. 수렴분수가 $\alpha$에 가까워지면 완전몫의 켤레가 음수가 되고, 그때부터 $0 < Q_k < 2\sqrt{D}$, $-\sqrt{D} < P_k < \sqrt{D}$입니다. 쌍 $(P_k, Q_k)$가 놓일 자리는 유한 개이므로 비둘기집 원리로 두 번호에서 쌍이 같고, 그러면 두 완전몫이 같아 전개가 되풀이됩니다. 무한히 많은 번호를 다루지 않고 정해진 개수의 번호만으로 되풀이를 찾는다는 점에 주의합니다. 오일러의 정리와 합치면, 무리수의 연분수 전개가 주기적인 것은 정확히 그 수가 이차 무리수일 때입니다.

[[quadratic-irrational-continued-fraction-examples|이차 무리수의 연분수의 예]]에서는 이 점화식으로 $2 + \sqrt{7} = [\overline{4; 1, 1, 1}]$, $\dfrac{1 + \sqrt{7}}{2} = [\overline{1; 1, 4, 1}]$, $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$을 계산합니다. 세 수의 쌍 $(P_k, Q_k)$는 같은 고리를 돌고, 앞의 두 수는 처음부터 되풀이하지만 $\sqrt{7}$은 첫 항이 되풀이에서 빠집니다. 순순환이 되는 이차 무리수를 켤레로 판정하는 것은 다음 단원에서 다룹니다.
