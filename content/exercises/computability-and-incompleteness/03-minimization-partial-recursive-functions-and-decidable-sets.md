---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Properties of Reducibility 절, Proposition prop:reduce 와 그 뒤의 연습문제, content/computability/computability-theory/prop-reduce.tex:36–75 — 문제 '재귀 함수에 의한 원상'과 같은 발상(재귀 함수 f 로 x ∈ A 를 f(x) ∈ B 로 바꾸면 B 가 계산 가능 열거이거나 결정가능일 때 A 도 그렇다. 출처는 f 를 many-one 환원이라 부르고 부분함수의 정의역과 특성함수 χ_A = χ_B ∘ f 로 보인다)"
added: 2026-12-17
---

:::exercise[정의역이 2 이상인 최소화]
$3$자리 관계 "$y < x$"(곧 $\langle x, y, z \rangle$에서 $y < x$이면 참)에 대하여, $\mu z\, [y < x]$가 정의되는 $\langle x, y \rangle$에서 그 값을 갖는 $2$자리 부분함수를 $\delta$라 하고,
$$
g(x, y) = \bigl(x \mathbin{\dot{-}} (y + y)\bigr) + \delta(x, y)
$$
로 정한 $2$자리 부분함수 $g$를 생각한다. 곧 $g$는 $\operatorname{add}$와, $\langle x, y \rangle$에서 값이 $x \mathbin{\dot{-}} (y + y)$인 함수와, $\delta$의 합성이다.

1. $\delta$와 $g$가 부분 재귀 함수임을 보이고, $g$의 정의역과 값을 구하라.
2. $\operatorname{Mn}(g)$의 정의역이 $x \ge 2$인 $\langle x \rangle$ 전체이고, 거기서 값이 $\operatorname{quo}(2, x + 1)$임을 보여라. $\operatorname{Mn}(g)(5)$, $\operatorname{Mn}(g)(6)$을 구하라.
3. $g'(x, y) = x \mathbin{\dot{-}} (y + y)$인 $2$자리 함수 $g'$에 대해서는 $\operatorname{Mn}(g')$가 전역임을 보이고, $\operatorname{Mn}(g')(0)$, $\operatorname{Mn}(g')(1)$을 구하라.
:::

:::solution
**1.** [[primitive-recursive-relation|원시 재귀 관계]]의 (1)의 관계 "$<$"에 $\operatorname{Proj}^3_2$, $\operatorname{Proj}^3_1$을 대입하면 같은 항목의 (3)에 의해 $3$자리 관계 "$y < x$"는 원시 재귀 관계이다. [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6)에 의해 $\delta$는 부분 재귀 함수이다. [[unbounded-minimization|최소화]]의 (3)에 의해 $\mu z\, [y < x]$가 정의되는 것은 정확히 "$y < x$"인 $z$가 있을 때, 곧 $y < x$일 때이고, 그때 값은 가장 작은 $z$인 $0$이다. 따라서 $\delta$의 정의역은 $y < x$인 $\langle x, y \rangle$ 전체이고 값은 늘 $0$이다.

$\langle x, y \rangle$에서 값이 $x \mathbin{\dot{-}} (y + y)$인 함수는 원시 재귀 함수의 합성이므로 원시 재귀 함수이고, 부분 재귀 함수와 재귀 함수의 (4)에 의해 부분 재귀 함수이다. 같은 항목의 (1)에 의해 그것과 $\delta$, $\operatorname{add}$의 합성 $g$는 부분 재귀 함수이다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 합성의 정의에 의해 $g$는 안쪽 함수가 모두 정의되는 곳, 곧 $y < x$인 $\langle x, y \rangle$에서만 정의되고, 거기서 값은 $x \mathbin{\dot{-}} 2y$이다.

**2.** $x$의 영점 후보를 찾는다.

*$x = 0$.* $g$는 $\langle 0, 0 \rangle$에서 정의되지 않는다($0 < 0$이 아니다). $y = 0$은 첫째 조건에서, $y \ge 1$은 $y' = 0$에서 둘째 조건에서 영점 후보가 아니다.

*$x = 1$.* $g(1, 0) = 1 \ne 0$이므로 $0$은 영점 후보가 아니고, $g$는 $\langle 1, 1 \rangle$에서 정의되지 않으므로 $1$도 아니며, $y \ge 2$는 $y' = 1$에서 둘째 조건에 걸린다.

*$x \ge 2$.* $y_0 = \operatorname{quo}(2, x + 1)$로 두면 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)의 나머지 $r \in \{0, 1\}$로 $x + 1 = 2y_0 + r$이다. 그래서 $x \le 2y_0 \le x + 1$이다. 또 $y_0 < x$이다. $2y_0 \le x + 1 < 2x$($x \ge 2$)이기 때문이다. 따라서 $g(x, y_0) = x \mathbin{\dot{-}} 2y_0 = 0$이다. $y' < y_0$이면 $y' < x$이므로 $g$는 $\langle x, y' \rangle$에서 정의되고, $2y' \le 2y_0 - 2 \le x - 1$이므로 $g(x, y') = x - 2y' \ge 1$이다. 따라서 $y_0$이 영점 후보이고, 최소화의 (1)에 의해 그것뿐이다.

그래서 $\operatorname{Mn}(g)$의 정의역은 $x \ge 2$인 $\langle x \rangle$ 전체이고 값은 $\operatorname{quo}(2, x + 1)$이다. $\operatorname{Mn}(g)(5) = \operatorname{quo}(2, 6) = 3$, $\operatorname{Mn}(g)(6) = \operatorname{quo}(2, 7) = 3$이다.

**3.** $g'$은 전역이고 $y = x$에서 $g'(x, x) = x \mathbin{\dot{-}} 2x = 0$이므로, 최소화의 (2)에 의해 $\operatorname{Mn}(g')$는 모든 $x$에서 정의되고 값은 $x \mathbin{\dot{-}} 2y = 0$인 가장 작은 $y$이다. $\operatorname{Mn}(g')(0) = 0$, $\operatorname{Mn}(g')(1) = 1$이다. $x \ge 2$에서는 2와 같은 논법으로 값이 $\operatorname{quo}(2, x + 1)$이다. $g$와 $g'$은 $g$가 정의되는 곳에서 값이 같지만, $g$가 $\langle 0, 0 \rangle$, $\langle 1, 1 \rangle$에서 정의되지 않는 탓에 $\operatorname{Mn}(g)$는 $0$, $1$에서 정의되지 않는다.
:::

:::exercise[아커만 대각선을 넘는 가장 작은 수]
$1$자리 함수 $\varphi$를 $\varphi(n) = \mu y\, [n < \operatorname{ack}(y, y)]$로 정한다.

1. $\varphi$가 재귀 함수임을 보여라. 특히 모든 $n$에서 $\varphi(n)$이 정의되고 $\varphi(n) \le n$이다.
2. $\varphi(0)$, $\varphi(2)$, $\varphi(6)$, $\varphi(7)$, $\varphi(60)$, $\varphi(61)$을 구하라.
:::

:::solution
**1.** [[ackermann-function-is-recursive|아커만 함수는 재귀 함수이다]]의 (6)에 의해 $y$에서 값이 $\operatorname{ack}(y, y)$인 $1$자리 함수 $d$는 재귀 함수이다. [[primitive-recursive-relation|원시 재귀 관계]]의 (1)의 관계 "$<$"는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이고, 여기에 $2$자리 재귀 함수 $\operatorname{Proj}^2_1$과 $\operatorname{Comp}_2(d, \operatorname{Proj}^2_2)$를 대입하면 같은 항목의 (3)에 의해 $\langle n, y \rangle$의 관계 "$n < \operatorname{ack}(y, y)$"는 재귀 관계이다. [[ackermann-function|아커만 함수]]의 (3)에 의해 $n < \operatorname{ack}(n, n)$이므로 모든 $n$에 증인 $y = n$이 있다. 재귀 관계와 결정가능 집합의 (5)에 의해 $\varphi$는 재귀 함수이고, $\varphi(n)$은 $n < \operatorname{ack}(y, y)$인 가장 작은 $y$이므로 $\varphi(n) \le n$이다.

**2.** 아커만 함수의 (2)와 정의에 의해
$$
\begin{aligned}
\operatorname{ack}(0, 0) &= 1, \\
\operatorname{ack}(1, 1) &= 3, \\
\operatorname{ack}(2, 2) &= 7, \\
\operatorname{ack}(3, 3) &= 2^6 - 3 = 61
\end{aligned}
$$
이고, 아커만 함수의 (6)에 의해 $\operatorname{ack}(4, 4) > \operatorname{ack}(3, 4) = 2^7 - 3 = 125$이다. 따라서 $\varphi(0) = 0$($0 < 1$), $\varphi(2) = 1$($2 < 1$은 아니고 $2 < 3$), $\varphi(6) = 2$($6 < 7$, $6 \ge 3$), $\varphi(7) = 3$($7 \ge 7$, $7 < 61$), $\varphi(60) = 3$, $\varphi(61) = 4$($61 \ge 61$, $61 < 125$)이다.
:::

:::exercise[재귀 함수에 의한 원상]
$f$가 $1$자리 재귀 함수이고 $B \subseteq \mathbb{Z}_{\ge 0}$이며 $A = \{x \in \mathbb{Z}_{\ge 0} : f(x) \in B\}$라 하자.

1. $B$가 계산 가능 열거 집합이면 $A$도 계산 가능 열거 집합임을 보여라.
2. $B$가 결정가능 집합이면 $A$도 결정가능 집합임을 보이고, $\chi_A = \operatorname{Comp}_1(\chi_B, f)$임을 보여라.
:::

:::solution
**1.** [[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 $B = \{z : \exists y\, R(z, y)\}$인 $2$자리 재귀 관계 $R$이 있다. $\langle x, y \rangle$의 관계 $R'(x, y)$를 $R(f(x), y)$로 두면, $\operatorname{Comp}_2(f, \operatorname{Proj}^2_1)$과 $\operatorname{Proj}^2_2$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)에 의해 $2$자리 재귀 함수이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $R'$은 재귀 관계이다. 그리고
$x \in A$인 것은 정확히 $f(x) \in B$일 때, 곧 $\exists y\, R(f(x), y)$일 때이므로 $A = \{x : \exists y\, R'(x, y)\}$이다. 따라서 $A$는 계산 가능 열거 집합이다.

**2.** 재귀 관계와 결정가능 집합의 (7)에 의해 $\chi_B$는 $1$자리 관계 $\{\langle z \rangle : z \in B\}$의 특성함수이고, 그 관계는 재귀 관계이다. 같은 항목의 (3)에 $f$를 대입하면, $f(x) \in B$인 $\langle x \rangle$ 전체, 곧 $\{\langle x \rangle : x \in A\}$는 재귀 관계이고 그 특성함수는 $\operatorname{Comp}_1(\chi_B, f)$이다. (7)에 의해 이것이 $\chi_A$이고, $A$는 결정가능 집합이다. 값으로 확인하면 $x \in A$이면 $f(x) \in B$이므로 $\chi_B(f(x)) = 1$이고, 아니면 $0$이다.
:::

:::exercise[증인 둘을 짝 하나로]
1. $R$이 $3$자리 재귀 관계이면 $A = \{x : y, z \text{가 있어 } R(x, y, z)\}$가 계산 가능 열거 집합임을 보여라.
2. 두 제곱수의 합으로 쓰이는 수 전체의 집합 $S = \{x : y, z \text{가 있어 } x = y \cdot y + z \cdot z\}$가 계산 가능 열거 집합임을 1로 보이고, 나아가 결정가능 집합임을 보여라.
3. $25$, $29$는 $S$에 들고 $3$, $7$, $21$은 들지 않음을 보여라.
:::

:::solution
**1.** $\langle x, w \rangle$의 관계 $R'(x, w)$를 $R(x, \operatorname{left}(w), \operatorname{right}(w))$로 둔다. [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4)에 의해 $\operatorname{left}$, $\operatorname{right}$는 원시 재귀 함수이므로 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4), (5)에 의해 $\operatorname{Proj}^2_1$, $\operatorname{Comp}_2(\operatorname{left}, \operatorname{Proj}^2_2)$, $\operatorname{Comp}_2(\operatorname{right}, \operatorname{Proj}^2_2)$는 $2$자리 재귀 함수이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $R'$은 재귀 관계이다.

$R(x, y, z)$이면 $w = \operatorname{pair}(y, z)$에서 짝짓기의 (2)에 의해 $\operatorname{left}(w) = y$, $\operatorname{right}(w) = z$이므로 $R'(x, w)$이다. 거꾸로 $R'(x, w)$이면 $y = \operatorname{left}(w)$, $z = \operatorname{right}(w)$에서 $R(x, y, z)$이다. 따라서 $A = \{x : \exists w\, R'(x, w)\}$이고 [[computably-enumerable-set|계산 가능 열거 집합]]이다.

**2.** $3$자리 관계 "$x = y \cdot y + z \cdot z$"는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 원시 재귀 관계이므로 재귀 관계와 결정가능 집합의 (1)에 의해 재귀 관계이고, 1에 의해 $S$는 계산 가능 열거 집합이다.

$x = y \cdot y + z \cdot z$이면 $y \le y \cdot y \le x$이다($y \ge 1$이면 $y \le y \cdot y$이고, $y = 0$이면 분명하다). $z$도 같다. 따라서 $x \in S$인 것은 정확히 $\exists y \le x\, \exists z \le x\, (x = y \cdot y + z \cdot z)$일 때이다. 재귀 관계와 결정가능 집합의 (6)을 $z$에 대해 쓰면 $\langle x, y, b \rangle$의 관계 $\exists z \le b\, (x = y \cdot y + z \cdot z)$가 재귀 관계이고, 여기에 $b = x$를 대입한 뒤(같은 항목의 (3)) $y$에 대해 (6)을 함수 상한 $x$로 쓰면 $S$의 $1$자리 관계가 재귀 관계이다. 같은 항목의 (7)에 의해 $S$는 결정가능 집합이다.

**3.** $25 = 0 \cdot 0 + 5 \cdot 5 = 3 \cdot 3 + 4 \cdot 4$, $29 = 2 \cdot 2 + 5 \cdot 5$이다. $y \le x$, $z \le x$의 범위에서 보면 $y \cdot y$, $z \cdot z$로 쓸 수 있는 $21$ 이하의 제곱수는 $0, 1, 4, 9, 16$뿐이다. 둘의 합으로 $3$, $7$, $21$이 되는지 보면, $3 - 0, 3 - 1$은 $3, 2$로 제곱수가 아니고, $7 - 0, 7 - 1, 7 - 4$는 $7, 6, 3$으로 제곱수가 아니며, $21 - 0, 21 - 1, 21 - 4, 21 - 9, 21 - 16$은 $21, 20, 17, 12, 5$로 제곱수가 아니다. 따라서 $3, 7, 21 \notin S$이다.
:::

:::exercise[순증가하는 재귀 함수의 값 전체]
$f$가 $1$자리 재귀 함수이고 모든 $y$에서 $f(y) < f(y + 1)$이라 하자. $f$의 값 전체의 집합을 $D = \{f(y) : y \in \mathbb{Z}_{\ge 0}\}$라 하자.

1. 모든 $y$에서 $y \le f(y)$임을 보여라.
2. $D$가 결정가능 집합임을 보여라.
3. $f(y) = \operatorname{ack}(y, y)$일 때 $f$가 이 조건을 만족함을 보이고, $61 \in D$, $62 \notin D$임을 보여라.
:::

:::solution
**1.** [[mathematical-induction|수학적 귀납법]]으로 보인다. $0 \le f(0)$이다. $y \le f(y)$이면 $f(y) < f(y + 1)$이므로 $y + 1 \le f(y) + 1 \le f(y + 1)$이다.

**2.** 1에 의해 $x = f(y)$이면 $y \le x$이다. 따라서 $x \in D$인 것은 정확히 $\exists y \le x\, (f(y) = x)$일 때이다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $f$의 그래프, 곧 $f(y) = x$인 $\langle y, x \rangle$ 전체는 재귀 관계이고, 인자의 순서를 바꾼 $\langle x, y \rangle$의 관계 "$f(y) = x$"도 같은 항목의 (3)에 사영을 대입해 재귀 관계이다. 같은 항목의 (6)을 함수 상한 $b(x) = x$로 쓰면 $\exists y \le x\, (f(y) = x)$인 $\langle x \rangle$ 전체는 재귀 관계이고, (7)에 의해 $D$는 결정가능 집합이다.

**3.** [[ackermann-function-is-recursive|아커만 함수는 재귀 함수이다]]의 (6)에 의해 $f$는 재귀 함수이다. [[ackermann-function|아커만 함수]]의 (6)과 (4)에 의해
$$
\begin{aligned}
\operatorname{ack}(y, y) &< \operatorname{ack}(y + 1, y) \\
&< \operatorname{ack}(y + 1, y + 1)
\end{aligned}
$$
이다. $f(3) = \operatorname{ack}(3, 3) = 2^6 - 3 = 61$이므로 $61 \in D$이다. 또 아커만 함수의 (6)과 (2)에 의해 $f(4) = \operatorname{ack}(4, 4) > \operatorname{ack}(3, 4) = 125$이다. $f$가 순증가하므로 $y \le 3$이면 $f(y) \le 61$이고 $y \ge 4$이면 $f(y) \ge f(4) > 125$이다. 따라서 $f(y) = 62$인 $y$가 없고 $62 \notin D$이다.
:::

:::exercise[여집합보다 넓은 증인 관계]
[[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (2)는 $S$의 증인이 있는 수 전체가 정확히 $\mathbb{Z}_{\ge 0} - A$라고 가정한다. 이 가정을 "$S$의 증인이 있는 수 전체가 $\mathbb{Z}_{\ge 0} - A$를 포함한다"로 약하게 하면 결론이 깨질 수 있음을 보이자.

$A$를 짝수 전체, $R(x, y)$를 "$y + y = x$", $S(x, y)$를 "$y + y + 1 = x$이거나 $x = 4$"라 하고, $h(x) = \mu y\, [R(x, y) \text{ 이거나 } S(x, y)]$라 하자.

1. $S$의 증인이 있는 수 전체가 홀수 전체와 $4$의 합집합임을 보이고, $h$가 재귀 함수임을 보여라.
2. "$x \in A$인 것은 정확히 $R(x, h(x))$일 때"가 성립하지 않는 $x$를 모두 구하라.
:::

:::solution
**1.** $\{x : \exists y\, S(x, y)\}$를 구한다. $x$가 홀수이면 $x = 2y + 1$인 $y$가 $S$의 증인이다. $x = 4$이면 모든 $y$가 증인이다. $x$가 $4$가 아닌 짝수이면 $y + y + 1 = x$인 $y$가 없고 $x \ne 4$이므로 증인이 없다. 따라서 그 집합은 홀수 전체에 $4$를 더한 것이다.

$R$, $S$는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)에 의해 원시 재귀 관계이고, 그 합집합도 그렇다. 모든 $x$에 증인이 있다. 짝수 $x$에는 $y = x/2$가 $R$의 증인이고 홀수 $x$에는 $S$의 증인이 있다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (5)에 의해 $h$는 재귀 함수이다.

**2.** 답은 $x = 4$ 하나이다.

- $x$가 홀수이면 $R(x, y)$인 $y$가 없으므로 $R(x, h(x))$가 거짓이고 $x \notin A$이므로 맞다.
- $x$가 $4$가 아닌 짝수이면 $S(x, y)$인 $y$가 없으므로 $h(x)$는 $R(x, y)$인 가장 작은 $y$, 곧 $x/2$이고, $R(x, h(x))$가 참이며 $x \in A$이므로 맞다.
- $x = 4$이면 $S(4, 0)$이 참이므로 $h(4) = 0$이고, $R(4, 0)$은 $0 = 4$로 거짓이다. 그런데 $4 \in A$이다.

$4$는 $A$와 $S$의 증인이 있는 집합에 함께 드는 유일한 수이다. 그곳에서 최소화가 $S$의 증인을 먼저 찾아 $R$의 증인을 놓친다.
:::
