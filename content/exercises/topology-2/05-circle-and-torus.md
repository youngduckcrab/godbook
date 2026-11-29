---
written_by: Claude
status: reviewed
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절, Example circle-from-interval (content/homeomorphisms.tex:225–228)"
  - ref: fuglede-basic-topology
    loc: "Exercises 절, Set #4, 연습문제 4.10 (content/exercises.tex:152)"
added: 2026-11-28
---

:::exercise[두 끝을 붙인 닫힌구간에서 열린집합인지 따지기]
[[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (2)의 관계 $\sim$(두 끝 $0$, $1$을 한 점으로 모으는 관계)과 그 표준 몫사상 $q : [0, 1] \to [0, 1]/{\sim}$를 생각한다. $[0, 1]$에는 보통 위상의 부분공간 위상을 준다. $U_1 = \{t \in [0, 1] : t < \tfrac{1}{4}\}$, $U_2 = \{t \in [0, 1] : t < \tfrac{1}{4} \text{ 이거나 } \tfrac{3}{4} < t\}$로 두고 $V_1 = q(U_1)$, $V_2 = q(U_2)$라 하자.

1. $q^{-1}(V_1) = U_1 \cup \{1\}$임을 보이고, $V_1$은 몫공간에서 열린집합도 닫힌집합도 아님을 보여라.
2. $V_2$는 몫공간에서 열린집합임을 보여라.
3. 그 항목의 (3)의 위상동형사상 $\bar e_0$에 대하여 $\bar e_0(V_2) = e\bigl((-\tfrac{1}{4}, \tfrac{1}{4})\bigr)$임을 보여라.
:::

:::solution
몫공간, 표준 몫사상, 포화된 집합은 [[quotient-topology|몫위상]]의 것이고, $e$, $e_0$, $\bar e_0$은 닫힌구간의 두 끝을 붙인 원 항목의 것이다. 부분공간 위상은 [[subspace-topology|부분공간 위상]]의 것이고, $\mathbb{R}$의 부분집합이 보통 위상에서 열린(닫힌) 것은 [[standard-topology-on-reals|실수의 보통 위상]]의 (5)와 [[closed-set|닫힌집합]]의 (6)에 의해 보통 거리에서 열린(닫힌) 것과 같다.

*역상을 구하는 방법.* $U \subseteq [0, 1]$이고 $x \in [0, 1]$이면, 몫위상 항목의 (5)의 (i)에 의해 $x \in q^{-1}(q(U))$인 것은 정확히 $x \sim u$인 $u \in U$가 있을 때이다. 닫힌구간의 두 끝을 붙인 원 항목의 (2)에 의해 $x \sim u$인 것은 정확히 $x = u$이거나 $x, u \in \{0, 1\}$일 때이다.

**1.** $x \in U_1$이면 $u = x$로 $x \in q^{-1}(V_1)$이다. $x = 1$이면 $1 \sim 0$이고 $0 \in U_1$이므로 $1 \in q^{-1}(V_1)$이다. $x \notin U_1$이고 $x \ne 1$이면 $\tfrac{1}{4} \le x < 1$이어서 $x \notin \{0, 1\}$이므로 $x \sim u$는 $x = u$를 뜻하는데 $u \in U_1$이면 $u < \tfrac{1}{4} \le x$이다. 따라서 $q^{-1}(V_1) = U_1 \cup \{1\}$이다.

*열려 있지 않다.* $U_1 \cup \{1\}$이 $[0, 1]$에서 열려 있다면 부분공간 위상의 정의에 의해 $U_1 \cup \{1\} = G \cap [0, 1]$인 $\mathbb{R}$의 열린집합 $G$가 있고, $1 \in G$이므로 [[open-set-in-metric-space|거리공간의 열린집합]]의 정의와 [[open-ball|열린 공]]의 (5)에 의해 $(1 - \rho, 1 + \rho) \subseteq G$인 $\rho > 0$이 있다. $c = \max\{1 - \rho/2, \tfrac{1}{2}\}$로 두면 [[absolute-value|절댓값]]의 (10)과 [[order-properties-of-reals|실수의 순서의 성질]]의 (8)에 의해 $1 - \rho < c < 1$이고 $\tfrac{1}{2} \le c$이므로 $c \in G \cap [0, 1]$인데, $\tfrac{1}{4} < c < 1$이어서 $c \notin U_1 \cup \{1\}$이다. 어긋나므로 $q^{-1}(V_1)$은 열려 있지 않고, 몫위상 항목의 정의에 의해 $V_1$은 몫공간에서 열린집합이 아니다.

*닫혀 있지 않다.* 몫위상 항목의 (3)에 의해 $V_1$이 닫혀 있는 것은 정확히 $U_1 \cup \{1\}$이 $[0, 1]$에서 닫혀 있을 때, 곧 $[0, 1] - (U_1 \cup \{1\}) = \{t \in [0, 1] : \tfrac{1}{4} \le t < 1\}$이 $[0, 1]$에서 열려 있을 때이다. 이 집합이 $G' \cap [0, 1]$이고 $G'$이 $\mathbb{R}$의 열린집합이라면, $\tfrac{1}{4} \in G'$이므로 $(\tfrac{1}{4} - \rho', \tfrac{1}{4} + \rho') \subseteq G'$인 $\rho' > 0$이 있다. $c' = \max\{\tfrac{1}{4} - \rho'/2, \tfrac{1}{8}\}$로 두면 위와 같은 방법으로 $\tfrac{1}{4} - \rho' < c' < \tfrac{1}{4}$이고 $0 < \tfrac{1}{8} \le c'$이므로 $c' \in G' \cap [0, 1]$인데 $c' < \tfrac{1}{4}$이어서 어긋난다. 따라서 $V_1$은 닫힌집합이 아니다.

**2.** 같은 방법으로 $q^{-1}(V_2)$를 구한다. $x \in U_2$이면 $x \in q^{-1}(V_2)$이다. $x \notin U_2$이면 $\tfrac{1}{4} \le x \le \tfrac{3}{4}$이어서 $x \notin \{0, 1\}$이고, $x \sim u$이면 $u = x \notin U_2$이다. 따라서 $q^{-1}(V_2) = U_2$이다. 그리고
$$
U_2 = \Bigl((-1, \tfrac{1}{4}) \cup (\tfrac{3}{4}, 2)\Bigr) \cap [0, 1]
$$
이고, [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 [[topological-space|위상공간]]의 (1)에 의해 괄호 안은 $\mathbb{R}$에서 열려 있으므로 $U_2$는 $[0, 1]$에서 열려 있다. 몫위상 항목의 정의에 의해 $V_2$는 몫공간에서 열린집합이다.

**3.** 닫힌구간의 두 끝을 붙인 원 항목의 (3)에 의해 $\bar e_0 \circ q = e_0$이므로 [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)에 의해 $\bar e_0(V_2) = \bar e_0(q(U_2)) = e_0(U_2)$이고, 역상과 집합의 연산 항목의 (1)의 (ii)에 의해
$$
\begin{aligned}
e_0(U_2) &= e\bigl(\{t : 0 \le t < \tfrac{1}{4}\}\bigr) \\
&\quad \cup e\bigl(\{t : \tfrac{3}{4} < t \le 1\}\bigr)
\end{aligned}
$$
이다. $\tfrac{3}{4} < t \le 1$인 것은 정확히 $-\tfrac{1}{4} < t - 1 \le 0$일 때이고, 닫힌구간의 두 끝을 붙인 원 항목의 (1)의 (ii)에 의해 $e(t) = e(t - 1)$이다. 따라서 둘째 집합은 $e\bigl(\{s : -\tfrac{1}{4} < s \le 0\}\bigr)$이고, 다시 역상과 집합의 연산 항목의 (1)의 (ii)에 의해
$$
\begin{aligned}
\bar e_0(V_2) &= e\bigl(\{s : -\tfrac{1}{4} < s < \tfrac{1}{4}\}\bigr) \\
&= e\bigl((-\tfrac{1}{4}, \tfrac{1}{4})\bigr)
\end{aligned}
$$
이다. 2와 $\bar e_0$이 위상동형사상이라는 것에서 이 원 위의 집합은 $\mathbb{T}$에서 열려 있다([[homeomorphism|위상동형사상]]의 (2)의 (i)).
:::

:::exercise[원을 감는 함수가 열린 사상이라는 것]
$e : \mathbb{R} \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수 $e(t) = \exp(2\pi i t)$이다.

1. $U$가 $\mathbb{R}$의 열린집합이면 $e^{-1}(e(U))$는 $\mathbb{R}$의 열린집합임을 보이고, $e$가 열린 사상임을 보여라.
2. [[real-line-mod-integers|몫공간 ℝ/ℤ 와 원 𝕋]]의 몫공간 $\mathbb{R}/\mathbb{Z}$로 가는 표준 몫사상 $p : \mathbb{R} \to \mathbb{R}/\mathbb{Z}$도 열린 사상임을 보여라.
:::

:::solution
열린 사상과 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이고, 몫사상은 [[quotient-map|몫사상]]의 것이다. $\mathbb{R}$과 $\mathbb{T}$의 위상은 닫힌구간의 두 끝을 붙인 원 항목의 것이다.

**1.** *역상.* $x \in \mathbb{R}$이라 하자. $x \in e^{-1}(e(U))$인 것은 정확히 $e(x) = e(u)$인 $u \in U$가 있을 때이고, 닫힌구간의 두 끝을 붙인 원 항목의 (1)의 (ii)에 의해 이것은 정확히 $x - u \in \mathbb{Z}$인 $u \in U$가 있을 때, 곧 $x - k \in U$인 정수 $k$가 있을 때이다($k = x - u$, 거꾸로 $u = x - k$).

정수 $k$마다 $\tau_k(x) = x - k$로 정한 $\tau_k : \mathbb{R} \to \mathbb{R}$는 [[homeomorphism-examples|위상동형의 예]]의 (1)을 $a = 1$, $b = -k$에 쓴 위상동형사상이므로 연속이고, $\tau_k^{-1}(U) = \{x \in \mathbb{R} : x - k \in U\}$는 열린집합이다. 위의 계산과 [[family-of-sets|집합족의 합집합과 교집합]]의 (9)에 의해
$$
e^{-1}(e(U)) = \bigcup \{\tau_k^{-1}(U) : k \in \mathbb{Z}\}
$$
이고(식으로 정한 집합족), [[topological-space|위상공간]]의 조건 (ii)에 의해 이것은 열린집합이다.

*열린 사상.* [[real-line-mod-integers|몫공간 ℝ/ℤ 와 원 𝕋]]의 (2)에 의해 $e$는 몫사상이다. 몫사상의 정의에 의해 $e(U) \subseteq \mathbb{T}$가 열려 있는 것은 정확히 $e^{-1}(e(U))$가 열려 있을 때이므로 $e(U)$는 $\mathbb{T}$에서 열려 있다. 따라서 $e$는 열린 사상이다.

**2.** 몫공간 ℝ/ℤ 와 원 𝕋 항목의 (1)에 의해 실수 $a$의 동치류는 $a + \mathbb{Z}$이므로 $p(a) = a + \mathbb{Z}$이고, 같은 항목의 (3)의 위상동형사상 $\bar e$는 $\bar e(a + \mathbb{Z}) = e(a)$를 만족한다. 곧 $\bar e \circ p = e$이다. $U$가 $\mathbb{R}$의 열린집합이면 [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)에 의해 $\bar e(p(U)) = e(U)$이고, 1에 의해 이것은 $\mathbb{T}$에서 열려 있다. $\bar e$가 위상동형사상이므로 위상동형사상 항목의 (2)의 (i)에 의해 $p(U)$는 $\mathbb{R}/\mathbb{Z}$에서 열려 있다.
:::

:::exercise[원에서 서로 다른 두 점을 뺀 집합]
$z$, $w$가 $\mathbb{T}$의 서로 다른 두 점이면 $\mathbb{T} - \{z, w\}$는 $\mathbb{T}$의 연결 부분집합이 아님을 보여라. 문제 2를 써도 된다.
:::

:::solution
연결 부분집합은 [[connected-space|연결공간]]의 것이고, $e$와 그 성질은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 열린구간 $(a, b)$는 [[interval]]의 것이다.

*두 실수.* 닫힌구간의 두 끝을 붙인 원 항목의 (1)의 (iv)에 의해 $e(a) = z$인 실수 $a$가 있다. 같은 항목의 (1)의 (iii)에 의해 $a \le b < a + 1$이고 $e(b) = w$인 실수 $b$가 정확히 하나 있다. $b = a$이면 $w = e(a) = z$가 되므로 $a < b < a + 1$이다. 같은 (1)의 (iii)에 의해 $e$는 $[a, a + 1)$ 위에서 단사이다. 아래에서 이것을 "단사"라 부른다.

*두 열린집합.* $A = e((a, b))$, $B = e((b, a + 1))$로 둔다. [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 [[standard-topology-on-reals|실수의 보통 위상]]의 (5)에 의해 두 열린구간은 $\mathbb{R}$의 열린집합이고, 문제 2의 1에 의해 $e$가 열린 사상이므로 $A$와 $B$는 $\mathbb{T}$의 열린집합이다.

*네 조건.* $S = \mathbb{T} - \{z, w\}$로 둔다. 연결공간 항목의 (2)의 네 조건을 확인한다.

- $A \cap B \cap S = \emptyset$. $y \in A \cap B$라면 $y = e(s) = e(t)$인 $s \in (a, b)$, $t \in (b, a + 1)$이 있다. 둘 다 $[a, a + 1)$에 들므로 단사에 의해 $s = t$인데 $s < b < t$이어서 어긋난다.
- $S \subseteq A \cup B$. $y \in S$이면 닫힌구간의 두 끝을 붙인 원 항목의 (1)의 (iii)에 의해 $a \le t < a + 1$이고 $e(t) = y$인 $t$가 있다. $y \ne z = e(a)$이므로 $t \ne a$이고, $y \ne w = e(b)$이므로 $t \ne b$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (iii)에 의해 $t < b$이거나 $b < t$이므로 $t \in (a, b)$이거나 $t \in (b, a + 1)$이고, $y \in A \cup B$이다.
- $A \cap S \ne \emptyset$. [[interval]]의 (3)에 의해 $m = (a + b)/2 \in (a, b)$이다. $m$, $a$, $b$는 모두 $[a, a + 1)$에 들고 $m \ne a$, $m \ne b$이므로 단사에 의해 $e(m) \ne z$, $e(m) \ne w$이다. 따라서 $e(m) \in A \cap S$이다.
- $B \cap S \ne \emptyset$. 같은 방법으로 $m' = (b + a + 1)/2 \in (b, a + 1)$이고 $e(m') \in B \cap S$이다.

연결공간 항목의 (2)에 의해 $S$는 $\mathbb{T}$의 연결 부분집합이 아니다.
:::

:::exercise[평면을 두 좌표의 정수 차로 묶은 몫공간]
$\mathbb{R} \times \mathbb{R}$ 위의 관계 $\approx$를, $(s, t) \approx (s', t')$인 것이 정확히 $s - s' \in \mathbb{Z}$이고 $t - t' \in \mathbb{Z}$일 때로 정한다. $\mathbb{R} \times \mathbb{R}$과 원환면 $\mathbb{T} \times \mathbb{T}$에는 곱위상을 준다.

1. $h(s, t) = (e(s), e(t))$로 정한 함수 $h : \mathbb{R} \times \mathbb{R} \to \mathbb{T} \times \mathbb{T}$가 몫사상임을 보여라. 문제 2를 써도 된다.
2. $\approx$가 동치관계이고 $(s, t)$의 동치류가 $(s + \mathbb{Z}) \times (t + \mathbb{Z})$임을 보이고, 몫공간 $(\mathbb{R} \times \mathbb{R})/{\approx}$가 원환면과 위상동형임을 보여라. 여기서 $s + \mathbb{Z} = \{s + k : k \in \mathbb{Z}\}$이다.
:::

:::solution
원환면은 [[torus|원환면]]의 것이고, $e$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 곱위상과 사영은 [[product-topology|두 공간의 곱위상]]의 것이고, 몫사상은 [[quotient-map|몫사상]]의 것이며, 섬유의 관계 $\sim_h$는 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 것이다.

**1.** 닫힌구간의 두 끝을 붙인 원 항목의 (1)의 (i)과 (iv)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속인 전사이고, 문제 2의 1에 의해 열린 사상이다. [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)를 $q_1 = q_2 = e$에 쓰면 $h$는 그 항목의 함수이고, 그 (5)의 (iv)에 의해 $h$는 열린 사상인 연속 전사이며 몫사상이다.

**2.** *섬유의 관계와 같다.* $(s, t), (s', t') \in \mathbb{R} \times \mathbb{R}$이라 하자. [[cartesian-product|곱집합]]의 순서쌍의 같음에 의해 $h(s, t) = h(s', t')$인 것은 정확히 $e(s) = e(s')$이고 $e(t) = e(t')$일 때이고, 닫힌구간의 두 끝을 붙인 원 항목의 (1)의 (ii)에 의해 이것은 정확히 $s - s' \in \mathbb{Z}$이고 $t - t' \in \mathbb{Z}$일 때, 곧 $(s, t) \approx (s', t')$일 때이다. 따라서 $\approx$는 $h$의 섬유의 관계 $\sim_h$와 같은 관계이고, 몫사상과 몫공간 항목의 (1)에 의해 동치관계이다.

*동치류.* $(s', t') \approx (s, t)$인 것은 정확히 $s' - s = k$이고 $t' - t = l$인 정수 $k$, $l$이 있을 때, 곧 $s' = s + k$, $t' = t + l$일 때이다([[real-number-arithmetic|실수의 계산 법칙]]으로 옮긴다). 따라서 $(s, t)$의 동치류는 $(s + \mathbb{Z}) \times (t + \mathbb{Z})$이다.

*위상동형.* $\approx$는 동치관계이고, 1에 의해 $h$는 연속인 전사이며, 모든 점에서 $(s, t) \approx (s', t')$인 것은 정확히 $h(s, t) = h(s', t')$일 때이다. $h$가 몫사상이므로 몫사상과 몫공간 항목의 (5)에 의해 모든 $(s, t)$에서 $\bar h([(s, t)]) = h(s, t)$인 함수 $\bar h : (\mathbb{R} \times \mathbb{R})/{\approx} \to \mathbb{T} \times \mathbb{T}$는 위상동형사상이고, $(\mathbb{R} \times \mathbb{R})/{\approx} \simeq \mathbb{T} \times \mathbb{T}$이다.

원환면 항목의 (3)에 의해 정사각형의 몫공간도 원환면과 위상동형이므로, [[homeomorphism|위상동형사상]]의 (3)의 (ii), (iii)에 의해 그것은 $(\mathbb{R} \times \mathbb{R})/{\approx}$와도 위상동형이다.
:::

:::exercise[닫힌구간에서 부호만 다른 두 점을 붙인 몫공간]
$[-1, 1]$과 그 부분집합에는 보통 위상의 부분공간 위상을 준다. $[-1, 1]$ 위의 관계 $\sim$을, $x \sim y$인 것이 정확히 $y = x$이거나 $y = -x$일 때로 정한다. 이것은 [[antipodal-quotient-of-the-circle|원의 대척점을 붙인 몫공간]]의 관계를 닫힌구간에 옮긴 것이다.

1. $f(x) = xx$로 정한 함수 $f : [-1, 1] \to [0, 1]$가 연속인 전사이고, $f(x) = f(y)$인 것이 정확히 $x \sim y$일 때임을 보여라.
2. 몫공간 $[-1, 1]/{\sim}$는 $[0, 1]$과 위상동형이고 $\mathbb{T}$와 위상동형이 아님을 보여라. 원에서는 대척점을 붙여도 다시 원이 되지만 닫힌구간에서 같은 방식으로 붙이면 원이 나오지 않는다.
:::

:::solution
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것이다. 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이고, 몫사상은 [[quotient-map|몫사상]]의 것이다.

**1.** *값.* $x \in [-1, 1]$이면 순서의 성질 (5)의 (iii)에 의해 $0 \le xx$이다. 절댓값 항목의 (7)에 의해 $|x| \le 1$이고, 같은 항목의 (2), (5)와 순서의 성질 (7)의 (ii)에 의해 $xx = |x|\,|x| \le 1 \cdot 1 = 1$이다. 따라서 $f$의 값은 $[0, 1]$에 든다.

*연속.* 포함함수 $[-1, 1] \to \mathbb{R}$는 [[subspace-and-continuity|부분공간과 연속]]의 (1)의 (i)에 의해 연속이므로 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3)에 의해 $x$를 $xx$로 보내는 함수 $[-1, 1] \to \mathbb{R}$는 연속이고, 부분공간과 연속 항목의 (3)의 (i)에 의해 $f : [-1, 1] \to [0, 1]$는 연속이다.

*전사.* $y \in [0, 1]$이면 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $0 \le s$이고 $ss = y$인 실수 $s = \sqrt{y}$가 있다. $ss = y \le 1 = 1 \cdot 1$이므로 순서의 성질 (7)의 (iii)에 의해 $s \le 1$이고, $-1 < 0 \le s$이므로 $s \in [-1, 1]$이며 $f(s) = y$이다.

*같은 값.* 계산 법칙으로 $(x - y)(x + y) = xx - yy$이다. $f(x) = f(y)$이면 이것이 $0$이므로 계산 법칙의 (K10)에 의해 $x - y = 0$이거나 $x + y = 0$이고, (K12)의 (v)와 (K8)에 의해 $y = x$이거나 $y = -x$이다. 거꾸로 $y = -x$이면 (K12)의 (iii)에 의해 $yy = (-x)(-x) = xx$이고, $y = x$이면 $f(y) = f(x)$이다.

**2.** 1에 의해 $\sim$은 $f$의 섬유의 관계 $\sim_f$([[quotient-map-and-quotient-space|몫사상과 몫공간]])와 같은 관계이므로 그 항목의 (1)에 의해 동치관계이다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[-1, 1]$은 콤팩트이고, [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)과 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (1)에 의해 $[0, 1]$은 하우스도르프 공간이다. 몫사상과 몫공간 항목의 (5)의 끝 문장에 의해 모든 $x$에서 $\bar f([x]) = f(x)$인 함수 $\bar f : [-1, 1]/{\sim} \to [0, 1]$는 위상동형사상이고 $[-1, 1]/{\sim} \simeq [0, 1]$이다.

$[-1, 1]/{\sim} \simeq \mathbb{T}$라면 위상동형사상 항목의 (3)의 (ii), (iii)에 의해 $\mathbb{T} \simeq [0, 1]$이 되는데, [[circle-is-not-homeomorphic-to-an-interval|원 𝕋 는 실수의 부분집합과 위상동형이 아니다]]의 (3)에 의해 그렇지 않다. 따라서 $[-1, 1]/{\sim}$는 $\mathbb{T}$와 위상동형이 아니다.
:::
