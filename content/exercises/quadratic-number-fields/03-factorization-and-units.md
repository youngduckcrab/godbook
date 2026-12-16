---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Example 3.1.13 (p.47)과 20장 Exercises, 연습문제 16 (p.203) — 문제 'd = −10 에서 10 의 두 분해'는 출처가 ℚ(√−6) 에서 6 = −√−6 · √−6 = 2 · 3 을 노름으로 보이는 것(노름이 2 인 원소가 없어 √−6 이 기약원이다)과 같은 발상이고, d 를 −10 으로 바꾸고 소원이 아님과 유일 인수분해 정역이 아님을 더했다"
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Finding fundamental units 절, alg-NT/pell.tex:132–145 — 문제 'd = 7 의 기본 가역원'의 답 8 + 3√7 은 출처의 기본 가역원 표의 d = 7 줄에 있고, 출처는 그 뒤에 d = 11 의 10 + 3√11 이 기본 가역원임을 작은 y 를 차례로 시험해 확인한다"
added: 2026-12-16
---

:::exercise[가역원인지 가리고 역원 구하기]
다음 각 원소가 그 정수환 $\mathcal{O}_d$의 원소인지 확인하고, 가역원인지 가린 뒤 가역원이면 역원을 구하라.

1. $d = 11$에서 $199 + 60\sqrt{11}$.
2. $d = 17$에서 $4 + \sqrt{17}$.
3. $d = 29$에서 $\frac{5 + \sqrt{29}}{2}$.
4. $d = -15$에서 $\frac{1 + \sqrt{-15}}{2}$.
5. $d = 6$에서 $5 + \sqrt{6}$.
:::

:::solution
원소인지는 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)로, 가역원인지는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (1)로 가린다. 노름은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)의 $x^2 - dy^2$이다.

1. 좌표가 정수이므로 정수환의 꼴의 (1)의 (iii)에 의해 $\mathcal{O}_{11}$에 든다. 노름은 $199^2 - 11 \cdot 60^2 = 39601 - 39600 = 1$이므로 가역원이고, 가역원의 (1)에 의해 역원은 $\iota(1)\,\sigma_{11}(199 + 60\sqrt{11}) = 199 - 60\sqrt{11}$이다.
2. 같은 까닭으로 $\mathcal{O}_{17}$에 든다. 노름은 $16 - 17 = -1$이므로 가역원이고, 역원은 $\iota(-1)(4 - \sqrt{17}) = -4 + \sqrt{17}$이다. 실제로 $(4 + \sqrt{17})(-4 + \sqrt{17}) = 17 - 16 = 1$이다.
3. $29 \equiv 1 \pmod 4$이고 $2x = 5$, $2y = 1$, $5 - 1 = 4$가 짝수이므로 정수환의 꼴의 (1)의 (ii)에 의해 $\mathcal{O}_{29}$에 든다. 노름은 $\frac{25 - 29}{4} = -1$이므로 가역원이고, 역원은 $\iota(-1)\,\frac{5 - \sqrt{29}}{2} = \frac{-5 + \sqrt{29}}{2}$이다.
4. $-15 = 4 \cdot (-4) + 1$이고 $2x = 2y = 1$이므로 $\mathcal{O}_{-15}$에 든다. 노름은 $\frac{1 + 15}{4} = 4$이어서 $\pm 1$이 아니므로 가역원이 아니다. 가역원의 (4)의 (iv)에 의해 $\mathcal{O}_{-15}^{\times} = \{1, -1\}$이라는 것으로도 알 수 있다.
5. $\mathcal{O}_6$에 들고, 노름이 $25 - 6 = 19$이므로 가역원이 아니다.
:::

:::exercise[허이차 수체에서 2 가 기약원이 아닌 경우]
$d$가 $1$이 아닌 음의 제곱 인수가 없는 정수라 하자.

1. $\iota(2)$가 $\mathcal{O}_d$의 기약원이 아닌 것은 정확히 $d$가 $-1$, $-2$, $-7$ 가운데 하나일 때임을 보여라.
2. 1의 세 경우 각각에서 $\iota(2)$를 가역원이 아닌 두 원소의 곱으로 써라.
:::

:::solution
**1.** [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (8)의 (ii)에 의해, $\iota(2)$가 기약원이 아닌 것은 정확히 노름이 $2$이거나 $-2$인 $\pi \in \mathcal{O}_d$가 있을 때이다. $d < 0$이므로 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (5)에 의해 노름은 $0$ 이상이고, 노름이 $2$인 원소가 있는지만 보면 된다.

$\pi = x + y\sqrt{d} \in \mathcal{O}_d$이면 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)의 (iii)에 의해 $a = 2x$, $b = 2y$는 정수이고, 노름과 대각합의 (1)에 의해 $\operatorname{Nm}_d(\pi) = \frac{a^2 - db^2}{4}$이다. 자연수 $e = -d$로 쓰면 노름이 $2$인 것은 정확히
$$
a^2 + e\,b^2 = 8
$$
일 때이다. $b = 0$이면 $a^2 = 8$인 정수 $a$가 없다. $|b| \ge 3$이면 $e b^2 \ge 9 > 8$이다. $|b| = 1$이면 $a^2 = 8 - e$이고 $a^2 \in \{0, 1, 4\}$이므로 $e \in \{8, 7, 4\}$이다. $|b| = 2$이면 $a^2 = 8 - 4e \ge 0$이므로 $e \in \{1, 2\}$이고 각각 $a = \pm 2$, $a = 0$이다. [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (2)에 의해 $e$는 제곱 인수가 없는 자연수이므로 $4$와 $8$은 빠지고, 남는 것은 $e = 7, 1, 2$, 곧 $d = -7, -1, -2$이다.

거꾸로 이 세 경우에는 노름이 $2$인 원소가 $\mathcal{O}_d$에 있다.

- $d = -1$: $1 + i$는 좌표가 정수이므로 $\mathcal{O}_{-1}$에 들고 노름은 $1 + 1 = 2$이다.
- $d = -2$: $\sqrt{-2}$는 $\mathcal{O}_{-2}$에 들고 노름은 $0 + 2 = 2$이다.
- $d = -7$: $-7 = 4 \cdot (-2) + 1$이고 $\frac{1 + \sqrt{-7}}{2}$은 $2x = 2y = 1$이어서 정수환의 꼴의 (1)의 (ii)에 의해 $\mathcal{O}_{-7}$에 들며, 노름은 $\frac{1 + 7}{4} = 2$이다.

따라서 1이 성립한다. 다른 모든 $d < 0$에서는 $\iota(2)$가 기약원이다.

**2.** 노름과 나누어떨어짐의 (8)의 (iii)에 의해 노름이 $2$인 $\pi$로 $\iota(2) = \pi\,\sigma_d(\pi)$이고 두 인수는 기약원이며, 기약원은 가역원이 아니다. 곧
$$
\begin{aligned}
\iota(2) &= (1 + i)(1 - i), \\
\iota(2) &= \sqrt{-2}\,(-\sqrt{-2}), \\
\iota(2) &= \tfrac{1 + \sqrt{-7}}{2} \cdot \tfrac{1 - \sqrt{-7}}{2}
\end{aligned}
$$
이다. 각각 $1 - (-1) = 2$, $-(-2) = 2$, $\frac{1 + 7}{4} = 2$로 확인된다.
:::

:::exercise[d = −10 에서 10 의 두 분해]
$d = -10$이라 하자. $-10$은 $1$이 아닌 제곱 인수가 없는 정수이고 $-10 \equiv 2 \pmod 4$이다.

1. $\mathcal{O}_{-10}$에 노름이 $2$인 원소도 $5$인 원소도 없음을 보여라.
2. $\iota(2)$, $\iota(5)$, $\sqrt{-10}$이 모두 $\mathcal{O}_{-10}$의 기약원임을 보여라.
3. $\iota(10) = \iota(2)\,\iota(5) = \sqrt{-10}\,(-\sqrt{-10})$이고 $\sqrt{-10}$은 $\iota(2)$와도 $\iota(5)$와도 연관원이 아님을 보여라.
4. $\sqrt{-10}$은 소원이 아니고, 따라서 $\mathcal{O}_{-10}$은 유일 인수분해 정역이 아님을 보여라.
:::

:::solution
[[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)의 (i)에 의해 $\mathcal{O}_{-10} = \{m + n\sqrt{-10} : m, n \in \mathbb{Z}\}$이고, [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_{-10}(m + n\sqrt{-10}) = m^2 + 10n^2$이다.

**1.** $n \ne 0$이면 $m^2 + 10n^2 \ge 10$이다. $n = 0$이면 노름은 $m^2$인데 $2$와 $5$는 정수의 제곱이 아니다. 따라서 노름이 $2$이거나 $5$인 원소는 없다. 노름은 $0$ 이상이므로 노름이 $-2$, $-5$인 원소도 없다.

**2.** 1과 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (8)의 (ii)에 의해 $\iota(2)$와 $\iota(5)$는 기약원이다. $\sqrt{-10}$은 노름이 $10$이므로 $0$이 아니고, 노름과 나누어떨어짐의 (3)에 의해 가역원이 아니다. $\sqrt{-10} = \gamma\delta$이고 $\gamma$, $\delta$가 모두 가역원이 아니라고 하자. 노름과 대각합의 (2)의 (i)에 의해 $\operatorname{Nm}_{-10}(\gamma)\operatorname{Nm}_{-10}(\delta) = 10$이고, 노름과 나누어떨어짐의 (3)에 의해 두 노름은 모두 $2$ 이상이다. $10$을 $2$ 이상인 두 자연수의 곱으로 쓰는 것은 $2 \cdot 5$와 $5 \cdot 2$뿐이므로 $\gamma$의 노름이 $2$이거나 $5$인데, 이것은 1과 어긋난다. 따라서 $\sqrt{-10}$은 기약원이다.

**3.** [[quadratic-field|이차 수체]]의 (1)의 (i)에 의해 $(\sqrt{-10})^2 = \iota(-10)$이므로 $\sqrt{-10}\,(-\sqrt{-10}) = \iota(10) = \iota(2)\,\iota(5)$이다. 노름과 나누어떨어짐의 (2)에 의해 연관원의 노름은 절댓값이 같은데, $\sqrt{-10}$, $\iota(2)$, $\iota(5)$의 노름은 $10$, $4$, $25$이다. 따라서 $\sqrt{-10}$은 $\iota(2)$와도 $\iota(5)$와도 연관원이 아니다.

**4.** 3에 의해 $\sqrt{-10} \mid \iota(2)\,\iota(5)$이다. $\sqrt{-10} \mid \iota(2)$라면 노름과 나누어떨어짐의 (1)에 의해 $10 \mid 4$이어야 하고, $\sqrt{-10} \mid \iota(5)$라면 $10 \mid 25$이어야 하는데 둘 다 거짓이다. 따라서 기약원 $\sqrt{-10}$은 소원이 아니다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 유일 인수분해 정역의 기약원은 모두 소원이므로, $\mathcal{O}_{-10}$은 유일 인수분해 정역이 아니다. [[existence-of-factorization-in-quadratic-ring|기약원 분해의 존재]]의 (2)로 보아도 같다.
:::

:::exercise[d = 7 의 기본 가역원]
$d = 7$이라 하자.

1. [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 (4)의 방법으로 $\varepsilon_7$을 구하고, 그 노름을 구하라. ($a^2 \mp 4$가 $7$의 배수가 되는 $a$만 시험하면 된다.)
2. $\varepsilon_7^2$과 $\varepsilon_7^{-1}$을 구하라.
3. $x^2 - 7y^2 = -1$인 정수 $x$, $y$가 없음을 1에서 이끌어라.
:::

:::solution
**1.** [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 (4)에 의해 $\varepsilon_7 = \frac{a_0 + b_0\sqrt{7}}{2}$이고, $a_0$은 $a^2 - 7b^2$이 $4$이거나 $-4$인 자연수 $b$가 있는 가장 작은 자연수 $a$이다. 그런 $a$, $b$에서 $7b^2 = a^2 - 4$이거나 $7b^2 = a^2 + 4$이므로 $a^2 - 4$나 $a^2 + 4$가 $7$의 배수여야 한다.

정수 $a$를 [[division-theorem|나눗셈 정리]]로 $a = 7q + r$($0 \le r \le 6$)로 쓰면 $a^2$은 $7$의 배수에 $r^2$을 더한 것이고, $r^2 = 0, 1, 4, 9, 16, 25, 36$을 $7$로 나눈 나머지는 $0, 1, 4, 2, 2, 4, 1$이다. 따라서 $a^2$을 $7$로 나눈 나머지는 $0, 1, 2, 4$ 가운데 하나이고, $a^2 - 4$가 $7$의 배수인 것은 정확히 $r$이 $2$이거나 $5$일 때이며, $a^2 + 4$가 $7$의 배수인 경우(나머지가 $3$이어야 한다)는 없다.

$a \le 16$에서 $r \in \{2, 5\}$인 자연수 $a$는 $2, 5, 9, 12, 16$이고, $\frac{a^2 - 4}{7}$은 차례로 $0, 3, 11, 20, 36$이다. 이 가운데 자연수의 제곱은 $36 = 6^2$뿐이다($0$은 자연수 $b$를 주지 않는다). 따라서 $a_0 = 16$, $b_0 = 6$이고
$$
\varepsilon_7 = \frac{16 + 6\sqrt{7}}{2} = 8 + 3\sqrt{7}
$$
이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_7(\varepsilon_7) = 64 - 63 = 1$이다.

**2.** [[quadratic-field|이차 수체]]의 (2)의 곱셈 식으로 $\varepsilon_7^2 = (64 + 7 \cdot 9) + 2 \cdot 8 \cdot 3\sqrt{7} = 127 + 48\sqrt{7}$이다. [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (1)에 의해 $\varepsilon_7^{-1} = \iota(1)\,\sigma_7(\varepsilon_7) = 8 - 3\sqrt{7}$이다.

**3.** 기본 가역원의 (5)에 의해 $\mathcal{O}_7$의 가역원은 $\varepsilon_7^n$이거나 $-\varepsilon_7^n$($n$은 정수)이다. $n \ge 0$이면 노름과 대각합의 (2)의 (iv)에 의해 $\operatorname{Nm}_7(\varepsilon_7^n) = 1^n = 1$이다. $n < 0$이면 $\varepsilon_7^n = (\varepsilon_7^{-1})^{-n}$이고 (2)의 (iii)에 의해 $\operatorname{Nm}_7(\varepsilon_7^{-1}) = 1$이므로 같은 까닭으로 노름은 $1$이다. $\operatorname{Nm}_7(-1) = 1$이므로 (2)의 (i)에 의해 $-\varepsilon_7^n$의 노름도 $1$이다. 곧 모든 가역원의 노름은 $1$이다. $x^2 - 7y^2 = -1$인 정수 $x$, $y$가 있다면, $7 \equiv 3 \pmod 4$이므로 가역원의 (3)의 (i)에 의해 $x + y\sqrt{7}$은 노름이 $-1$인 가역원이 되어 어긋난다. 따라서 그런 정수는 없다. 이것은 기본 가역원의 (6)의 (iii)이 노름 $1$에서 끌어내는 결론과 같다.
:::

:::exercise[d = −19 에서 5 를 쪼개기]
$d = -19$, $\theta = \frac{1 + \sqrt{-19}}{2}$라 하자.

1. $m^2 + 19n^2 = 5$인 정수 $m$, $n$이 없음을 보여라.
2. 그런데도 $\iota(5)$는 $\mathcal{O}_{-19}$의 기약원이 아님을 보이고, $\iota(5)$를 두 기약원의 곱으로 써라.
3. 1의 계산이 $\iota(5)$가 기약원인지 가리는 데 모자란 까닭을 설명하라.
:::

:::solution
**1.** $n \ne 0$이면 $m^2 + 19n^2 \ge 19$이고, $n = 0$이면 $m^2 = 5$인 정수 $m$이 없다.

**2.** $-19 = 4 \cdot (-5) + 1$이므로 $k = -5$이다. [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (3)에 의해 $\theta \in \mathcal{O}_{-19}$이고 $\operatorname{Nm}_{-19}(\theta) = -k = 5$이다. 따라서 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (8)의 (ii)에 의해 $\iota(5)$는 기약원이 아니고, (8)의 (iii)에 의해 $e = 5 \cdot 5^{-1} = 1$이며
$$
\begin{aligned}
\iota(5) &= \theta\,\sigma_{-19}(\theta) \\
&= \frac{1 + \sqrt{-19}}{2} \cdot \frac{1 - \sqrt{-19}}{2}
\end{aligned}
$$
이고 두 인수는 기약원이다. 실제로 오른쪽은 $\frac{1 + 19}{4} = 5$이다.

**3.** $m^2 + 19n^2$은 $m + n\sqrt{-19}$의 노름, 곧 $\iota(\mathbb{Z})[\sqrt{-19}]$의 원소의 노름뿐이다. $-19 \equiv 1 \pmod 4$이므로 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (3)의 (i)에 의해 $\theta \notin \iota(\mathbb{Z})[\sqrt{-19}]$이고 이 부분환은 $\mathcal{O}_{-19}$보다 작다. 노름과 나누어떨어짐의 (8)의 (ii)는 $\mathcal{O}_{-19}$의 모든 원소를 보아야 하는 판정이고, 좌표 $(m, n)$로 쓴 노름은 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 (ii)의 $m^2 + mn + 5n^2$이다. 여기서는 $(m, n) = (0, 1)$이 $5$를 준다.
:::
