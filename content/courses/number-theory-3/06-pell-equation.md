---
title: 펠 방정식
summary: 제곱수가 아닌 자연수 d 에 대하여 환 ℤ[√d] 와 그 가역원을 노름으로 알아보고, 펠 방정식 x² − dy² = 1 과 음의 펠 방정식의 해를 ℤ[√d] 의 가역원으로 읽는다. √d 의 연분수의 주기 끝에서 자명하지 않은 해를 얻고, 가장 작은 양의 해인 기본해를 정의해 모든 해가 그 거듭제곱임을 보이며, 양의 해가 모두 수렴분수라는 것으로 기본해를 계산한다. 음의 펠 방정식은 가장 작은 주기가 홀수일 때만 풀린다.
concepts:
  - real-quadratic-integers
  - pell-equation
  - existence-of-pell-solutions
  - fundamental-solution-of-pell
  - structure-of-pell-solutions
  - pell-solutions-are-convergents
  - negative-pell-equation
  - pell-equation-examples
---

이 단원은 4단원의 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]와 거기서 정의한 켤레 $\alpha'$, 노름 $N_d(\alpha)$를 씁니다.

[[real-quadratic-integers|√d 를 붙인 정수환과 노름]]은 $\mathbb{Q}(\sqrt{d})$에서 두 칸 $x$, $y$를 정수로 제한한 $\mathbb{Z}[\sqrt{d}] = \{x + y\sqrt{d} : x, y \in \mathbb{Z}\}$를 다룹니다. 가우스 정수와 달리 $\mathbb{Z} \subseteq \mathbb{R}$이므로 이 환은 $\mathbb{R}$의 부분환으로 바로 정의됩니다. 노름이 정수이고 곱셈적이므로, 원소가 가역원인 것은 정확히 노름이 $1$이거나 $-1$일 때입니다. 또 가역원 $u = x + y\sqrt{d}$가 $1$보다 큰 것은 정확히 $x$와 $y$가 모두 양수일 때이고, $u \ne \pm 1$이면 $u$, $-u$, $u'$, $-u'$ 가운데 $1$보다 큰 것이 꼭 하나 있습니다. 가역원이 $1$보다 큰지를 두 정수의 부호로 알려 주는 사실입니다.

[[pell-equation|펠 방정식]]은 정수 $x$, $y$에 대한 $x^2 - dy^2 = 1$이고, 음의 펠 방정식은 $x^2 - dy^2 = -1$입니다. $x^2 - dy^2$이 바로 $N_d(x + y\sqrt{d})$이므로 두 방정식의 해는 $\mathbb{Z}[\sqrt{d}]$의 가역원과 하나씩 대응하고, 노름의 곱셈성에 의해 해에 해당하는 수를 곱하면 다시 해가 나옵니다(브라마굽타 항등식). 해의 부호를 바꾼 네 쌍 가운데 두 좌표가 모두 양수인 "양의 해"는, 자명한 해 $(\pm 1, 0)$을 빼면 꼭 하나입니다.

[[existence-of-pell-solutions|펠 방정식에 자명하지 않은 해가 있다]]는 5단원의 노름 등식 $p_{k-1}^2 - dq_{k-1}^2 = (-1)^kQ_k$를 주기 끝에서 읽습니다. 가장 작은 주기를 $L$이라 하면 $Q_{nL} = 1$이므로 $(p_{nL-1}, q_{nL-1})$은 $nL$이 짝수이면 펠 방정식의 양의 해, 홀수이면 음의 펠 방정식의 양의 해입니다. 특히 $(p_{2L-1}, q_{2L-1})$은 늘 펠 방정식의 양의 해이고, 분모가 커지므로 이렇게 얻는 해는 모두 다릅니다.

[[fundamental-solution-of-pell|펠 방정식의 기본해]]는 양의 해 가운데 $x$가 가장 작은 것입니다. 양의 해끼리는 $x$의 크기, $y$의 크기, $x + y\sqrt{d}$의 크기가 같은 순서로 놓이므로 셋 중 어느 것으로 정해도 같은 해가 나오고, $\varepsilon = x_1 + y_1\sqrt{d}$는 노름이 $1$이고 $1$보다 큰 가역원 가운데 가장 작습니다. [[structure-of-pell-solutions|펠 방정식의 모든 해]]는 노름이 $1$이고 $1$보다 큰 가역원 $u$를 $\varepsilon^n \le u < \varepsilon^{n+1}$로 끼운 뒤 $u(\varepsilon^n)^{-1}$을 보아, 양의 해가 정확히 $\varepsilon^n$($n$은 자연수)에 해당하는 것임을 보입니다. 자명한 해까지 넣으면, 모든 해는 $0$ 이상인 $n$에 대한 $\varepsilon^n = x_n + y_n\sqrt{d}$의 두 좌표 $x_n$, $y_n$의 부호를 바꾼 것입니다.

[[pell-solutions-are-convergents|펠 방정식의 양의 해는 수렴분수]]는 거꾸로 $x^2 - dy^2 = \pm 1$의 양의 해 $(x, y)$가 $|\sqrt{d} - x/y| < 1/(2y^2)$을 만족한다는 것에서, 3단원의 르장드르 판정으로 $(x, y)$가 어떤 수렴분수 $(p_n, q_n)$임을 얻습니다. 그러면 노름 등식에 의해 $L \mid n + 1$이어야 하므로, 양의 해는 주기 끝의 수렴분수뿐입니다. 따라서 기본해는 $L$이 짝수이면 $(p_{L-1}, q_{L-1})$, 홀수이면 $(p_{2L-1}, q_{2L-1})$입니다.

[[negative-pell-equation|음의 펠 방정식]]은 같은 결과를 $-1$ 쪽에서 읽습니다. 해가 있는 것은 정확히 $L$이 홀수일 때이고, 그때 가장 작은 양의 해 $\eta = p_{L-1} + q_{L-1}\sqrt{d}$의 제곱이 펠 방정식의 기본해이며, $\pm 1$의 양의 해는 $\eta$의 거듭제곱으로 번갈아 나옵니다. 합동으로는 "$4 \nmid d$이고 $d$의 홀수인 소인수가 모두 $4$로 나눈 나머지가 $1$"이라는 필요조건을 얻는데, 정수론 2 의 [[legendre-symbol-of-minus-one|−1 의 르장드르 기호]]를 씁니다. $d = 34$가 이 조건을 만족하면서도 해가 없는 예입니다. 마지막으로 [[pell-equation-examples|펠 방정식의 예]]에서 짝수 주기인 $d = 7$과 홀수 주기인 $d = 29$를 끝까지 풉니다.
