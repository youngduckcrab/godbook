---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, 문제 절, problem prob:unit_cubed alg-NT/pell.tex:244–250, problem :251–255"
    note: "문제 prob:unit_cubed 는 양의 제곱 인수가 없는 d 와 ℚ(√d) 의 기본 가역원 u 에 대하여 u ∈ ℤ[√d] 이거나 'uⁿ ∈ ℤ[√d] ⟺ 3 ∣ n' 임을 보이라고 한다. 문제 'ι(ℤ)[√d] 밖의 가역원의 거듭제곱'의 1은 같은 진술을 기본 가역원이 아닌 아무 가역원 u 에 대하여 묻는 것이다. 251–255행의 문제는 −1 이 법 34 의 이차잉여인데도 x² − 34y² = −1 에 정수해가 없음을 보이라고 한다. 문제 'd = 77 의 기본 가역원과 펠 방정식'의 3은 x² − 77y² = −1 에 해가 없음을 보이라는 같은 꼴의 물음이다."
  - ref: stein-algebraic-number-theory
    loc: "8.2.1절 Pell's Equation, Exercise 8.2.1, p.94"
    note: "Exercise 8.2.1 은 ℚ(√5) 의 정수환의 가역원군 U 에서 좌표가 정수인 가역원 전체 S 가 부분군임을 보이고, 세제곱 전체 U³ 에 대하여 S = U³ 임을 보이라고 한다. 문제 'ι(ℤ)[√d] 밖의 가역원의 거듭제곱'은 같은 부분군과 '세제곱이면 정수 좌표'라는 발상을 쓴다."
added: 2026-12-16
---

:::exercise[d = 77 의 기본 가역원과 펠 방정식]
$d = 77$이라 하자.

1. $\varepsilon_{77} = \frac{9 + \sqrt{77}}{2}$이고 $\operatorname{Nm}_{77}(\varepsilon_{77}) = 1$임을 보여라.
2. $\varepsilon_{77} \notin \iota(\mathbb{Z})[\sqrt{77}]$임을 보이고, $\varepsilon_{77}^2$과 $\varepsilon_{77}^3$을 구하라.
3. 음의 펠 방정식 $x^2 - 77y^2 = -1$에 해가 없음을 보이고, 펠 방정식 $x^2 - 77y^2 = 1$의 기본해를 구하라.
:::

:::solution
$77 = 4 \cdot 19 + 1$이므로 $77 \equiv 1 \pmod 4$이고, $77$은 $7 \cdot 11$로 $1$이 아닌 제곱 인수가 없는 $1$보다 큰 정수이다.

1. [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 (4)에 의해 $\varepsilon_{77} = \frac{a_0 + b_0\sqrt{77}}{2}$의 $a_0$은 $a^2 - 77b^2$이 $4$이거나 $-4$인 자연수 $b$가 있는 가장 작은 자연수 $a$이다. $a \le 8$이고 $b \ge 1$이면 $77b^2 - a^2 \ge 77 - 64 = 13$이므로 $a^2 - 77b^2 \le -13$이어서 $\pm 4$가 아니다. $a = 9$, $b = 1$이면 $81 - 77 = 4$이다. 따라서 $a_0 = 9$이고, $b_0$은 $81 - 77b_0^2 = \pm 4$인 하나뿐인 자연수 $1$이다. 곧 $\varepsilon_{77} = \frac{9 + \sqrt{77}}{2}$이고, [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)의 식으로
   $$
   \operatorname{Nm}_{77}(\varepsilon_{77}) = \frac{81 - 77}{4} = 1
   $$
   이다.

2. $9$와 $1$이 홀수이므로 [[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]의 (1)에 의해 $\varepsilon_{77} \notin \iota(\mathbb{Z})[\sqrt{77}]$이다. 같은 항목의 (3)의 식에 $a = 9$, $b = 1$, $e = 1$을 넣으면
   $$
   \begin{aligned}
   \varepsilon_{77}^2 &= \frac{(81 - 2) + 9\sqrt{77}}{2} \\
   &= \frac{79 + 9\sqrt{77}}{2}, \\
   \varepsilon_{77}^3 &= \frac{9 \cdot 78 + 1 \cdot 80\sqrt{77}}{2} \\
   &= \frac{702 + 80\sqrt{77}}{2} \\
   &= 351 + 40\sqrt{77}
   \end{aligned}
   $$
   이다($a^2 - 3e = 78$, $a^2 - e = 80$). $79$와 $9$는 홀수이므로 $\varepsilon_{77}^2 \notin \iota(\mathbb{Z})[\sqrt{77}]$이고, $\varepsilon_{77}^3 \in \iota(\mathbb{Z})[\sqrt{77}]$이다(그 항목의 (3)이 말하는 대로이다).

3. 반정수 좌표의 가역원과 펠 방정식의 (5)의 (iii)에 의해 음의 펠 방정식에 해가 있는 것은 정확히 $\operatorname{Nm}_{77}(\varepsilon_{77}) = -1$일 때인데, 1에서 노름은 $1$이므로 해가 없다.

   $\varepsilon_{77} \notin \iota(\mathbb{Z})[\sqrt{77}]$이므로 그 항목의 (4)의 (ii)의 $t$는 $3$이고, (4)의 (iv)의 자연수 $x_0$, $y_0$은 $\varepsilon_{77}^3 = \iota(351 + 40\sqrt{77})$에서 $(x_0, y_0) = (351, 40)$이다. (5)의 (i)에 의해 $(351, 40)$은 펠 방정식 $x^2 - 77y^2 = 1$의 기본해이다. 실제로 $351^2 - 77 \cdot 40^2 = 123201 - 123200 = 1$이다.
:::

:::exercise[ι(ℤ)[√d] 밖의 가역원의 거듭제곱]
$d$가 $1$보다 큰 제곱 인수가 없는 정수이고 $d \equiv 1 \pmod 4$라 하자.

1. $u \in \mathcal{O}_d^{\times}$이고 $u \notin \iota(\mathbb{Z})[\sqrt{d}]$이면, 정수 $n$에 대하여 $u^n \in \iota(\mathbb{Z})[\sqrt{d}]$인 것은 정확히 $3 \mid n$일 때임을 보여라.
2. 앞 문제의 $d = 77$에서 환 $\iota(\mathbb{Z})[\sqrt{77}]$의 가역원 전체가
   $$
   \{\pm(351 + 40\sqrt{77})^m : m \in \mathbb{Z}\}
   $$
   임을 보여라.
:::

:::solution
1. $H = \mathcal{O}_d^{\times} \cap \iota(\mathbb{Z})[\sqrt{d}]$라 하자. [[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]의 (4)의 (i)에 의해 $H$는 군 $\mathcal{O}_d^{\times}$의 부분군이다. 정수 지수 $u^n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)에 의해 군 $\mathcal{O}_d^{\times}$의 거듭제곱이다.

   반정수 좌표의 가역원과 펠 방정식의 (3)에 의해 $u^3 \in \iota(\mathbb{Z})[\sqrt{d}]$이고, $u^3$은 가역원이므로 $u^3 \in H$이다. 또 같은 (3)에 의해 $u^2 \notin \iota(\mathbb{Z})[\sqrt{d}]$이고, 가정에서 $u \notin \iota(\mathbb{Z})[\sqrt{d}]$이다. [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\langle u^3 \rangle \subseteq H$이다.

   정수 $n$을 [[division-theorem|나눗셈 정리]]로 $n = 3q + s$($q$는 정수, $s \in \{0, 1, 2\}$)로 쓴다. [[laws-of-exponents|지수 법칙]]의 (1), (2)에 의해
   $$
   u^n = u^{3q}\,u^s = (u^3)^q\,u^s
   $$
   이고 $(u^3)^q \in \langle u^3 \rangle \subseteq H$이다.

   - $3 \mid n$이면 $s = 0$이고 $u^n = (u^3)^q \in H \subseteq \iota(\mathbb{Z})[\sqrt{d}]$이다.
   - $3 \nmid n$이면 $s$는 $1$이거나 $2$이다. $u^n \in \iota(\mathbb{Z})[\sqrt{d}]$라고 하자. $u^n$은 가역원이므로 $u^n \in H$이고, $H$가 부분군이므로 $u^s = \bigl((u^3)^q\bigr)^{-1} u^n \in H$이다. 그러면 $u^s \in \iota(\mathbb{Z})[\sqrt{d}]$인데, $u^1$과 $u^2$은 둘 다 $\iota(\mathbb{Z})[\sqrt{d}]$에 들지 않으므로 모순이다. 따라서 $u^n \notin \iota(\mathbb{Z})[\sqrt{d}]$이다.

2. $\varepsilon = \varepsilon_{77}$로 둔다. 반정수 좌표의 가역원과 펠 방정식의 (4)의 (i)에 의해 환 $\iota(\mathbb{Z})[\sqrt{77}]$의 가역원 전체는 $H = \mathcal{O}_{77}^{\times} \cap \iota(\mathbb{Z})[\sqrt{77}]$이다. [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 (5)에 의해 $\mathcal{O}_{77}$의 가역원은 정수 $n$에 대하여 $\varepsilon^n$이거나 $-\varepsilon^n$이다.

   $-1$과 $1$은 $\iota(\mathbb{Z})[\sqrt{77}]$에 들고 이 환은 곱에 닫혀 있으므로, $-\varepsilon^n \in \iota(\mathbb{Z})[\sqrt{77}]$인 것은 정확히 $\varepsilon^n \in \iota(\mathbb{Z})[\sqrt{77}]$일 때이다. 앞 문제의 2에서 $\varepsilon \notin \iota(\mathbb{Z})[\sqrt{77}]$이므로 1에 의해 이것은 정확히 $3 \mid n$일 때이다. 따라서
   $$
   H = \{\pm\varepsilon^{3m} : m \in \mathbb{Z}\}
   $$
   이고, 지수 법칙의 (2)와 앞 문제의 $\varepsilon^3 = 351 + 40\sqrt{77}$에 의해 $\varepsilon^{3m} = (\varepsilon^3)^m = (351 + 40\sqrt{77})^m$이다.
:::

:::exercise[d = −15 의 류군]
$d = -15$이고 $\theta = \frac{1 + \sqrt{-15}}{2}$라 하자. $P_2$를 아이디얼 $(2, \theta)$라 하자.

1. $B_{-15} = 5$이고, $2$는 갈라지며 $3$과 $5$는 분기함을 보여라. $2$, $3$, $5$ 위의 $\{0\}$이 아닌 소 아이디얼을 모두 들고, 그 가운데 주 아이디얼인 것이 없음을 보여라.
2. 다음을 보여라. $P_3$, $P_5$는 1에서 찾은 $3$, $5$ 위의 소 아이디얼이다.
   $$
   \begin{aligned}
   \theta\,\mathcal{O}_{-15} &= P_2^2, \\
   (1 + \theta)\mathcal{O}_{-15} &= \sigma_{-15}(P_2)\,P_3, \\
   (2 + \theta)\mathcal{O}_{-15} &= P_2P_5.
   \end{aligned}
   $$
3. $\operatorname{Cl}_{-15} = \{[\mathcal{O}_{-15}], [P_2]\}$이고 $|\operatorname{Cl}_{-15}| = 2$임을 보여라.
:::

:::solution
$-15 = 4 \cdot (-4) + 1$이므로 $-15 \equiv 1 \pmod 4$, $k = -4$, $t_{-15} = 1$이고 $\eta_r = \theta - r$이다. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)에 의해 좌표가 $(m, n)$인 원소 $m + n\theta$의 노름은
$$
\begin{aligned}
m^2 + mn + 4n^2 &= \left(m + \frac{n}{2}\right)^2 \\
&\quad + \frac{15}{4}n^2
\end{aligned}
$$
이고, [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (1)에 의해 $\operatorname{Nm}_{-15}(\eta_r) = r^2 - r + 4$이다. 아래에서 $\sigma = \sigma_{-15}$로 줄여 쓴다.

1. [[class-group-bound|아이디얼 류의 비둘기집 어림]]에 의해 $B_{-15} = 1 + \sqrt{16} = 5$이다.

   - $-15 = 8 \cdot (-2) + 1$이므로 $-15 \equiv 1 \pmod 8$이고, 소수의 분해의 (6)에 의해 $2$는 갈라지며 $\iota(2)\mathcal{O}_{-15}$는 아이디얼 $(2, \eta_0) = P_2$와 아이디얼 $(2, \eta_1) = \sigma(P_2)$의 곱이다.
   - $r = 0, 1, 2$에서 $\operatorname{Nm}_{-15}(\eta_r)$은 $4, 4, 6$이므로 $2$가 법 $3$ 근이고, $1 - 2 = -1 \equiv 2 \pmod 3$이므로 (4)의 (ii)에 의해 $3$은 분기한다. $P_3$을 아이디얼 $(3, \eta_2)$라 하면 $\iota(3)\mathcal{O}_{-15} = P_3^2$이다.
   - $r = 0, \dots, 4$에서 $\operatorname{Nm}_{-15}(\eta_r)$은 $4, 4, 6, 10, 16$이므로 $3$이 법 $5$ 근이고, $1 - 3 = -2 \equiv 3 \pmod 5$이므로 $5$는 분기한다. $P_5$를 아이디얼 $(5, \eta_3)$이라 하면 $\iota(5)\mathcal{O}_{-15} = P_5^2$이다.

   [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]]의 (2)에 의해 $2$, $3$, $5$ 위의 $\{0\}$이 아닌 소 아이디얼은 $P_2$, $\sigma(P_2)$, $P_3$, $P_5$뿐이고, 소수의 분해의 (3)에 의해 노름은 차례로 $2$, $2$, $3$, $5$이며 표준 기저는
   $$
   \begin{aligned}
   P_2&: (2, 0, 1), & \sigma(P_2)&: (2, 1, 1), \\
   P_3&: (3, 1, 1), & P_5&: (5, 2, 1)
   \end{aligned}
   $$
   이다($b$는 $-r$을 $p$로 나눈 나머지).

   노름의 식에서 $n = 0$이면 노름은 제곱수 $m^2$이므로 $2$, $3$, $5$가 아니다. $|n| \ge 2$이면 노름은 $15$ 이상이다. $n = \pm 1$이면 노름은 $m^2 \pm m + 4$이고, $m(m \pm 1)$은 연속한 두 정수의 곱이라 짝수이며 $0$ 이상이므로 노름은 $4$ 이상의 짝수이다. 그래서 노름이 $2$, $3$, $5$인 원소가 없다. 네 아이디얼 가운데 하나가 주 아이디얼이라면, 그 아래의 소수 $p$는 관성이 아니므로 [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (1)의 (ii)가 성립하여 (i)이 성립해야 한다. 따라서 네 아이디얼은 모두 주 아이디얼이 아니다.

2. [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (3)의 (ii)에 의해, 표준 기저가 $(p, b, 1)$인 아이디얼에 좌표가 $(x, y)$인 원소가 드는 것은 정확히 $p \mid x - yb$일 때이다. 그래서 다음이 성립한다.

   - $\theta$(좌표 $(0, 1)$)는 $P_2$에 들고 $\sigma(P_2)$에 들지 않는다.
   - $1 + \theta$(좌표 $(1, 1)$)는 $\sigma(P_2)$와 $P_3$에 들고 $P_2$에 들지 않는다.
   - $2 + \theta$(좌표 $(2, 1)$)는 $P_2$와 $P_5$에 든다.

   예를 들어 $\theta \notin \sigma(P_2)$는 $0 - 1 = -1$이 홀수이기 때문이고, $1 + \theta \in P_3$은 $1 - 1 = 0$, $2 + \theta \in P_5$는 $2 - 2 = 0$이기 때문이다. 노름은 $\operatorname{Nm}_{-15}(\theta) = 4$, $\operatorname{Nm}_{-15}(1 + \theta) = 1 + 1 + 4 = 6$, $\operatorname{Nm}_{-15}(2 + \theta) = 4 + 2 + 4 = 10$이다.

   $\gamma$를 이 세 원소 가운데 하나라 하고 $J = \gamma\mathcal{O}_{-15}$의 소 아이디얼 분해 $Q_1, \dots, Q_s$를 잡는다([[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (1)). 그 (2)에 의해 각 $Q_j$는 $\gamma$를 품고, $Q_j$ 아래의 소수는 $[\mathcal{O}_{-15} : J] = \operatorname{Nm}_{-15}(\gamma)$를 나누며([[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)), 노름의 곱은 $\operatorname{Nm}_{-15}(\gamma)$이다.

   - $\gamma = \theta$: $Q_j$ 아래의 소수는 $2$이고, $Q_j$는 $\theta$를 품으므로 $P_2$이다. 노름의 곱 $2^s$가 $4$이므로 $s = 2$이고 $\theta\mathcal{O}_{-15} = P_2^2$이다.
   - $\gamma = 1 + \theta$: $Q_j$는 $2$나 $3$ 위의 소 아이디얼이고 $1 + \theta$를 품으므로 $\sigma(P_2)$나 $P_3$이다. 노름의 곱이 $6$이므로 둘이 한 번씩 나오고, [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (5)에 의해 $(1 + \theta)\mathcal{O}_{-15} = \sigma(P_2)\,P_3$이다.
   - $\gamma = 2 + \theta$: $Q_j$는 $2$나 $5$ 위의 소 아이디얼이고 $2 + \theta$를 품는다. $2 - 1 = 1$이 홀수이므로 $2 + \theta \notin \sigma(P_2)$이고, 따라서 $Q_j$는 $P_2$나 $P_5$이다. 노름의 곱이 $10$이므로 $(2 + \theta)\mathcal{O}_{-15} = P_2P_5$이다.

3. [[ideal-class-group|아이디얼 류군]]의 (2), (4)와 2에 의해
   $$
   \begin{aligned}
   [P_2]^2 &= [\mathcal{O}_{-15}], \\
   [\sigma(P_2)]\,[P_3] &= [\mathcal{O}_{-15}], \\
   [P_2]\,[P_5] &= [\mathcal{O}_{-15}]
   \end{aligned}
   $$
   이다. 류군의 (1)에 의해 $[\sigma(P_2)] = [P_2]^{-1}$이고, 첫 등식에서 $[P_2]^{-1} = [P_2]$이므로 $[\sigma(P_2)] = [P_2]$이다. 군에서 역원은 하나뿐이므로 $[P_3] = [\sigma(P_2)]^{-1} = [P_2]$, $[P_5] = [P_2]^{-1} = [P_2]$이다.

   [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]]의 (3)의 (iii)에 의해 노름이 $B_{-15} = 5$ 이하인 $\{0\}$이 아닌 소 아이디얼은 $2$, $3$, $5$ 위의 것, 곧 1의 네 아이디얼이고, 그 류는 모두 $[P_2]$이다. [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (2)에 의해 모든 류는 $0$ 이상인 정수 $r$에 대하여 $[P_2]^r$이고, $[P_2]^2 = [\mathcal{O}_{-15}]$이므로 [[order-of-an-element|원소의 위수]]의 (2), (3)에 의해 그것은 $[\mathcal{O}_{-15}]$이거나 $[P_2]$이다. 1과 류군의 (2)에 의해 $[P_2] \ne [\mathcal{O}_{-15}]$이므로 $\operatorname{Cl}_{-15} = \{[\mathcal{O}_{-15}], [P_2]\}$이고 $|\operatorname{Cl}_{-15}| = 2$이다.
:::

:::exercise[x² + 5y² 꼴의 소수와 4 로 나눈 나머지]
$p$가 홀수인 소수이고 $p \ne 5$이며 $\left(\frac{-5}{p}\right) = 1$이라 하자.

1. $x^2 + 5y^2 = p$인 정수 $x$, $y$가 있는 것은 정확히 $p \equiv 1 \pmod 4$일 때임을 보여라.
2. $61$과 $67$에서 $\left(\frac{-5}{p}\right) = 1$임을 보이고, 1에 따라 $x^2 + 5y^2 = 61$과 $x^2 + 5y^2 = 2 \cdot 67$의 정수해를 하나씩 찾아라.
3. 1에서 $\left(\frac{-5}{p}\right) = 1$이라는 가정을 뺄 수 없음을 $p = 13$으로 보여라.
:::

:::solution
1. 정수 $m$에 대하여 $m^2$을 $4$로 나눈 나머지는 $m$이 짝수이면 $0$, 홀수이면 $1$이다($(2j+1)^2 = 4(j^2 + j) + 1$). 홀수 $m$에 대하여 $m^2$을 $8$로 나눈 나머지는 $1$이다($j^2 + j = j(j+1)$이 짝수이므로).

   ($\Rightarrow$) $x^2 + 5y^2 = p$라 하자. $x^2 + 5y^2 = x^2 + y^2 + 4y^2$이고, $x^2 + y^2$을 $4$로 나눈 나머지는 $x$, $y$ 가운데 홀수인 것의 개수이다. $p$가 홀수이므로 $x^2 + y^2$도 홀수이고, 그래서 정확히 하나가 홀수이며 $p \equiv 1 \pmod 4$이다.

   ($\Leftarrow$) $p \equiv 1 \pmod 4$라 하자. [[representing-primes-by-norm-forms|노름 꼴로 나타나는 소수]]의 (3)의 (ii)에 의해 두 방정식 $x^2 + 5y^2 = p$와 $x^2 + 5y^2 = 2p$ 가운데 정확히 하나가 정수해를 가지므로, 뒤의 것에 해가 없음을 보이면 된다. $x^2 + 5y^2 = 2p$라 하자. $x^2 + 5y^2 = x^2 + y^2 + 4y^2$이 짝수이므로 $x$와 $y$는 둘 다 짝수이거나 둘 다 홀수이다. 둘 다 짝수이면 $4 \mid 2p$이므로 $2 \mid p$가 되어 $p$가 홀수라는 것과 어긋난다. 둘 다 홀수이면 $x^2$과 $y^2$을 $8$로 나눈 나머지가 $1$이므로 $2p = x^2 + 5y^2$을 $8$로 나눈 나머지는 $6$이다. 그러면 $2p = 8j + 6$인 정수 $j$가 있고 $p = 4j + 3$이 되어 $p \equiv 1 \pmod 4$와 어긋난다. 따라서 $x^2 + 5y^2 = 2p$에는 해가 없고, $x^2 + 5y^2 = p$에 해가 있다.

2. $61$과 $67$은 $5$가 아닌 홀수인 소수이다. $19^2 + 5 = 366 = 6 \cdot 61$이고 $14^2 + 5 = 201 = 3 \cdot 67$이므로 $19^2 \equiv -5 \pmod{61}$, $14^2 \equiv -5 \pmod{67}$이다. $-5$는 두 소수의 배수가 아니므로 $-5$는 법 $61$과 법 $67$의 [[quadratic-residue|이차잉여]]이고, [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{-5}{61}\right) = \left(\frac{-5}{67}\right) = 1$이다.

   $61 = 4 \cdot 15 + 1$이므로 1에 의해 $x^2 + 5y^2 = 61$에 해가 있다. $y = 1, 2, 3$에서 $61 - 5y^2$은 $56$, $41$, $16$이고 $16 = 4^2$이므로 $(x, y) = (4, 3)$이 해이다($16 + 45 = 61$).

   $67 = 4 \cdot 16 + 3$이므로 1에 의해 $x^2 + 5y^2 = 67$에는 해가 없고, 노름 꼴로 나타나는 소수의 (3)의 (ii)에 의해 $x^2 + 5y^2 = 134$에 해가 있다. 1의 풀이에서 그 해의 $x$, $y$는 둘 다 홀수이다. $y = 1, 3, 5$에서 $134 - 5y^2$은 $129$, $89$, $9$이고 $9 = 3^2$이므로 $(x, y) = (3, 5)$가 해이다($9 + 125 = 134$).

3. $13$은 $5$가 아닌 홀수인 소수이고 $13 = 4 \cdot 3 + 1$이다. $x = 1, \dots, 6$에서 $x^2$을 $13$으로 나눈 나머지는 $1, 4, 9, 3, 12, 10$이고, $(13 - x)^2$의 나머지는 $x^2$의 것과 같으므로 법 $13$의 $0$이 아닌 제곱 나머지는 이 여섯뿐이다. $13 \nmid -5$이고 $-5$를 $13$으로 나눈 나머지 $8$은 그 가운데 없으므로 $-5$는 법 $13$의 이차비잉여이고, 르장드르 기호의 (1)에 의해 $\left(\frac{-5}{13}\right) = -1$이다.

   그런데 $x^2 + 5y^2 = 13$에는 해가 없다. $|y| \ge 2$이면 왼쪽이 $20$ 이상이고, $y = \pm 1$이면 $x^2 = 8$, $y = 0$이면 $x^2 = 13$이어야 하는데 둘 다 제곱수가 아니다. 따라서 $p \equiv 1 \pmod 4$만으로는 $p$가 $x^2 + 5y^2$ 꼴이라는 결론이 나오지 않고, $\left(\frac{-5}{p}\right) = 1$이라는 가정이 필요하다. 이 가정은 ($\Leftarrow$)에서 노름 꼴로 나타나는 소수의 (3)의 (ii)를 쓰는 곳에 들어간다.
:::

:::exercise[d = −15 에서 갈라지는 두 소수 17 과 19]
문제 'd = −15 의 류군'의 $d = -15$, $\theta$, $P_2$를 그대로 쓴다.

1. $17$과 $19$가 $\mathcal{O}_{-15}$에서 갈라짐을 보여라.
2. 노름이 $19$인 원소는 있지만 노름이 $17$인 원소는 없음을 보여라. [[class-number-one-iff-pid-iff-ufd|류수가 1 일 조건]]의 (3)에서 $|\operatorname{Cl}_d| = 1$이라는 가정을 뺄 수 없음을 설명하라.
3. $P_{17}$을 아이디얼 $(17, \theta - 6)$이라 하자. $(6 - \theta)\mathcal{O}_{-15} = P_2P_{17}$임을 보이고, $[P_{17}] = [P_2]$임을 보여라.
:::

:::solution
문제 'd = −15 의 류군'의 풀이처럼 $\operatorname{Nm}_{-15}(\eta_r) = r^2 - r + 4$이고, 좌표가 $(m, n)$인 원소의 노름은 $m^2 + mn + 4n^2 = \left(m + \frac{n}{2}\right)^2 + \frac{15}{4}n^2$이며, $\sigma = \sigma_{-15}$로 쓴다.

1. $\operatorname{Nm}_{-15}(\eta_6) = 36 - 6 + 4 = 34 = 2 \cdot 17$이므로 $6$은 법 $17$ 근이고, $6 - (1 - 6) = 11$은 $17$의 배수가 아니다. $\operatorname{Nm}_{-15}(\eta_9) = 81 - 9 + 4 = 76 = 4 \cdot 19$이므로 $9$는 법 $19$ 근이고, $9 - (1 - 9) = 17$은 $19$의 배수가 아니다. [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (4)의 (i)에 의해 $17$과 $19$는 갈라진다.

2. $\operatorname{Nm}_{-15}(1 + 2\theta) = 1 + 2 + 16 = 19$이다.

   노름이 $17$인 원소 $m + n\theta$가 있다고 하자. $n = 0$이면 $m^2 = 17$인데 $17$은 제곱수가 아니다. $n = \pm 1$이면 $m^2 \pm m + 4 = 17$, 곧 $m(m \pm 1) = 13$인데, 연속한 두 정수의 곱은 짝수이므로 불가능하다. $n = \pm 2$이면 $\left(m \pm 1\right)^2 + 15 = 17$, 곧 $(m \pm 1)^2 = 2$인데 $2$는 제곱수가 아니다. $|n| \ge 3$이면 노름은 $\frac{15}{4} \cdot 9 > 33$ 이상이다. 따라서 노름이 $17$인 원소는 없다.

   $17$은 갈라지므로 관성이 아닌데 노름의 절댓값이 $17$인 원소가 없다. $|\operatorname{Cl}_{-15}| = 1$이었다면 류수가 1 일 조건의 (3)에 의해 그런 원소가 있어야 하므로, 이것은 그 (3)이 류수가 $2$인 $d = -15$에서는 성립하지 않음을 보여 준다. 같은 갈라지는 소수라도 $19$는 노름으로 나타나고 $17$은 나타나지 않는다.

3. 소수의 분해의 (3)에 의해 $P_{17} = (17, \eta_6)$의 표준 기저는 $(17, 11, 1)$이고($-6$을 $17$로 나눈 나머지가 $11$), (4)의 (i)에 의해 $\sigma(P_{17})$는 아이디얼 $(17, \eta_{-5})$이며 그 표준 기저는 $(17, 5, 1)$이다. [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]]의 (2)에 의해 $17$ 위의 소 아이디얼은 이 둘뿐이고, $2$ 위의 것은 $P_2$, $\sigma(P_2)$(표준 기저 $(2, 0, 1)$, $(2, 1, 1)$)뿐이다.

   $6 - \theta$의 좌표는 $(6, -1)$이고 노름은 $36 - 6 + 4 = 34$이다. [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (3)의 (ii)로 보면, $6 - (-1) \cdot 0 = 6$은 짝수, $6 - (-1) \cdot 1 = 7$은 홀수, $6 - (-1) \cdot 11 = 17$은 $17$의 배수, $6 - (-1) \cdot 5 = 11$은 $17$의 배수가 아니므로
   $6 - \theta$는 $P_2$와 $P_{17}$에 들고 $\sigma(P_2)$와 $\sigma(P_{17})$에 들지 않는다. $(6 - \theta)\mathcal{O}_{-15}$의 소 아이디얼 분해의 각 항은 $6 - \theta$를 품고 그 아래의 소수는 $34$를 나누며 노름의 곱은 $34$이다([[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (1), (2)와 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)). 그래서 각 항은 $P_2$나 $P_{17}$이고, 노름의 곱이 $34$이므로 둘이 한 번씩 나온다. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (5)에 의해 $(6 - \theta)\mathcal{O}_{-15} = P_2P_{17}$이다.

   [[ideal-class-group|아이디얼 류군]]의 (2), (4)에 의해 $[P_2]\,[P_{17}] = [\mathcal{O}_{-15}]$이므로 $[P_{17}] = [P_2]^{-1}$이고, 문제 'd = −15 의 류군'의 3에서 $[P_2]^2 = [\mathcal{O}_{-15}]$이므로 $[P_2]^{-1} = [P_2]$이다. 따라서 $[P_{17}] = [P_2]$이다. $P_{17}$이 주 아이디얼이 아니라는 것은 2와도 맞는다.
:::
