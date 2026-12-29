---
title: 거리공간의 티체 확장 정리
title_en: Tietze Extension Theorem in Metric Spaces
aliases: [티체 확장 정리, 티에체 확장 정리, 티체의 정리, 하우스도르프의 확장 공식, Tietze extension theorem, Tietze's theorem]
kind: theorem
field: topology
msc: ["54C20", "54E35"]
level: undergrad
summary: 거리공간의 닫힌 부분집합 위에서 정해지고 m 이상 M 이하인 연속 실함수는 같은 두 수 사이에 값을 두는 공간 전체의 연속함수로 넓힐 수 있다. 값이 1 이상 2 이하이면 넓힌 함수를 하한과 거리의 식으로 바로 적을 수 있다. 유계인 복소수값 연속함수와, 콤팩트 부분집합 위의 모든 복소수값 연속함수도 공간 전체로 넓혀진다.
requires: [metric-space, closed-set, subspace-topology, complex-plane-as-metric-space, continuous-map, distance-to-a-set, compact-space, infimum-exists, lipschitz-map, subspace-and-continuity, continuity-criteria, continuity-of-complex-operations, modulus-of-complex-number, compact-metric-closed-and-bounded, extreme-value-theorem-for-compact-spaces, intermediate-value-theorem, continuous-logarithm]
proof: full
sources:
  - ref: planetmath-plane-topology
    loc: "Tietze extension theorem, 54D15-TietzeExtensionTheorem.tex:41–52; proof of Tietze extension theorem, 54C20-ProofOfTietzeExtensionTheorem.tex:27–73"
    checked: original
    note: "출처는 위상공간 X 가 정규인 것과, 닫힌집합 A 위의 [−1, 1] 값 연속함수가 X 전체의 [−1, 1] 값 연속함수로 넓혀지는 것이 같다고 진술한다. 정리 뒤의 Remark 는 값이 열린구간 (−1, 1) 에 드는 경우를 적는다. 출처의 증명은 우리손의 보조정리로 함수 g_0, g_1, g_2, … 를 차례로 만들어 고르게 수렴하는 급수로 더하는 것이고, 끝의 Remarks 에서 유계가 아닌 f 의 경우를 역탄젠트로 옮겨 다룬다. 이 항목은 X 를 거리공간으로 좁히고, (4)의 하한의 식으로 넓힌 함수를 한 번에 적는다. 함수열을 고르는 단계가 없다. 유계가 아닌 실함수는 이 항목에서 다루지 않는다."
  - ref: isabelle-hol-plane-topology
    loc: "Tietze, Tietze_closed_interval, Tietze_closed_interval_1, Continuous_Extension.thy:461–491; Tietze_unbounded, Continuous_Extension.thy:515–521"
    checked: original
    note: "출처 Tietze_closed_interval_1 은 둘째 가산인 거리공간의 부분집합 U 에서 닫힌 S 위의 연속 실함수로 값이 [a, b] 에 드는 것이 U 위의 [a, b] 값 연속함수로 넓혀진다는 진술이고, 이 항목의 (1)에 대응한다. 출처의 증명은 Dugundji 의 확장 정리에서 얻는 것이다. 이 항목은 둘째 가산을 가정하지 않는다. Tietze_unbounded 는 값이 유계라는 가정이 없는 꼴이다."
  - ref: lebl-guide-complex-analysis
    loc: "3.1절, Remark 3.1.10 (p.59)"
    checked: original
    note: "출처는 티체의 확장 정리를 아무 거리공간의 정리라고 소개하며, 증명 없이 ℂ 의 닫힌 부분집합 위의 연속함수가 ℂ 전체로 넓혀진다고 적는다. 이 항목은 유계인 함수로 좁혀 증명한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 2.5.9, p. 22"
    checked: original
    note: "출처는 공간 X 가 정규인 것과, 닫힌집합 A 위의 연속 실함수가 모두 X 위의 연속 실함수로 넓혀지는 것이 같다는 정리를 증명 없이 진술한다. 이 항목의 (1)은 X 가 거리공간이고 함수가 유계인 경우이며, 넓힌 함수의 값의 범위까지 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(X, d)$는 [[metric-space|거리공간]]이고 $A$는 $X$의 [[closed-set|닫힌집합]]이다. $X$에는 거리위상을, $A$에는 [[subspace-topology|부분공간 위상]]을, $\mathbb{R}$에는 보통 위상을, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, $\operatorname{dist}(x, A)$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. $F : X \to \mathbb{R}$나 $F : X \to \mathbb{C}$의 $A$로의 제한이 $f$이면 $F$를 $f$의 **확장**이라 한다.

1. (실함수) $m \le M$인 실수 $m$, $M$과 연속함수 $f : A \to \mathbb{R}$가 모든 $a \in A$에서 $m \le f(a) \le M$을 만족하면, 모든 $x \in X$에서 $m \le F(x) \le M$인 $f$의 확장 $F : X \to \mathbb{R}$로서 연속인 것이 있다.
2. (유계인 복소수값 함수) $f : A \to \mathbb{C}$가 연속이고 모든 $a \in A$에서 $|f(a)| \le R$인 실수 $R$가 있으면, $f$의 연속인 확장 $F : X \to \mathbb{C}$가 있다.
3. (콤팩트 집합) $K$가 $X$의 [[compact-space|콤팩트 부분집합]]이면 모든 연속함수 $f : K \to \mathbb{C}$는 연속인 확장 $F : X \to \mathbb{C}$를 갖는다.
4. (확장의 식) $A \ne \emptyset$이고 $f : A \to \mathbb{R}$가 연속이며 모든 $a \in A$에서 $1 \le f(a) \le 2$라 하자. $x \in A$에서 $F(x) = f(x)$이고 $x \in X - A$에서
   $$
   \begin{aligned}
   &F(x) \\
   &\ = \frac{\inf\{f(a)\,d(x, a) : a \in A\}}{\operatorname{dist}(x, A)}
   \end{aligned}
   $$
   인 함수 $F : X \to \mathbb{R}$는 연속이고, 모든 $x \in X$에서 $1 \le F(x) \le 2$이다.
:::

:::english
Let $(X, d)$ be a metric space and let $A$ be a closed set in $X$. Give $X$ the metric topology, $A$ the subspace topology, $\mathbb{R}$ the usual topology, and $\mathbb{C}$ the metric topology of the entry on the complex plane as a metric space. Continuity is that of maps between topological spaces, and $\operatorname{dist}(x, A)$ is as in the entry on the distance to a set. If the restriction to $A$ of $F : X \to \mathbb{R}$ or $F : X \to \mathbb{C}$ is $f$, we call $F$ an **extension** of $f$.

1. (Real functions) If $m \le M$ are real numbers and a continuous function $f : A \to \mathbb{R}$ satisfies $m \le f(a) \le M$ for all $a \in A$, then there is a continuous extension $F : X \to \mathbb{R}$ of $f$ with $m \le F(x) \le M$ for all $x \in X$.
2. (Bounded complex-valued functions) If $f : A \to \mathbb{C}$ is continuous and there is a real number $R$ with $|f(a)| \le R$ for all $a \in A$, then $f$ has a continuous extension $F : X \to \mathbb{C}$.
3. (Compact sets) If $K$ is a compact subset of $X$, then every continuous function $f : K \to \mathbb{C}$ has a continuous extension $F : X \to \mathbb{C}$.
4. (Formula for an extension) Let $A \ne \emptyset$, let $f : A \to \mathbb{R}$ be continuous, and let $1 \le f(a) \le 2$ for all $a \in A$. The function $F : X \to \mathbb{R}$ with $F(x) = f(x)$ for $x \in A$ and
   $$
   \begin{aligned}
   &F(x) \\
   &\ = \frac{\inf\{f(a)\,d(x, a) : a \in A\}}{\operatorname{dist}(x, A)}
   \end{aligned}
   $$
   for $x \in X - A$ is continuous, and $1 \le F(x) \le 2$ for all $x \in X$.
:::

## 직관

섬에만 기온계가 있고 바다 위의 기온을 어림해 적는다고 생각합시다. 배가 섬에 다가갈수록 가장 가까운 해안의 기온이 어림을 좌우해야 합니다. (4)의 식이 그렇게 합니다. $f(a)\,d(x, a)$는 섬의 점 $a$까지의 거리에 그곳의 기온을 곱한 것이고, 그 하한을 섬까지의 거리로 나누면 가까운 해안의 값에 가까운 수가 나옵니다. $x$가 섬의 점 $a_0$에 다가가면 멀리 있는 $a$에서는 $f(a)\,d(x, a)$가 커서 하한에 아무 몫도 하지 못하고, 가까운 $a$에서는 $f(a)$가 $f(a_0)$에 가깝기 때문에 $F(x)$가 $f(a_0)$에 가까워집니다. 멀리 있는 점이 하한에 끼어들지 못한다는 데에 $f$의 값이 $1$ 이상 $2$ 이하라는 것을 씁니다.

$A$가 닫힌집합이라는 가정은 분모가 $0$이 되지 않게 합니다.

## 증명

:::idea
(4)를 먼저 증명합니다. $A$ 밖에서는 분자와 분모가 모두 립시츠 함수이고 분모가 양수이므로 연속입니다. $A$의 점 $a_0$에서는, $x$가 $a_0$에 가까우면 분자와 분모의 두 하한이 $a_0$ 가까이의 점만으로 정해진다는 것을 보입니다. (1)은 일차함수로 값을 $1$과 $2$ 사이로 옮겨 얻고, (2)는 실수부와 허수부에 (1)을 쓰며, (3)은 콤팩트 집합 위의 연속함수가 유계라는 데서 나옵니다.
:::

:::hint
$x \notin A$이고 $r = d(x, a_0)$이라 합시다. $d(a, a_0) \ge 4r$인 $a \in A$에서 $f(a)\,d(x, a)$와 $f(a_0)\,d(x, a_0)$ 가운데 어느 쪽이 큽니까?
:::

:::proof
**(4).** $x \in X$에 대하여 $D(x) = \operatorname{dist}(x, A)$, $N(x) = \inf\{f(a)\,d(x, a) : a \in A\}$로 둔다. $A \ne \emptyset$이고 $f(a)\,d(x, a) \ge 0$이므로 이 하한은 있다([[infimum-exists|하한의 존재]]의 (4)). 거리의 성질 번호는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다.

**1단계: 범위.** 모든 $a \in A$에서 $f(a)\,d(x, a) \ge d(x, a) \ge D(x)$이므로 $D(x) \le N(x)$이다. $\varepsilon > 0$이면 (2)에 의해 $d(x, a) < D(x) + \varepsilon$인 $a \in A$가 있고 $N(x) \le f(a)\,d(x, a) \le 2D(x) + 2\varepsilon$이다. $\varepsilon$은 아무 양수이므로 $N(x) \le 2D(x)$이다. $x \notin A$이면 (5)에 의해 $D(x) > 0$이므로 $F(x) = N(x)/D(x)$가 정해지고 $1 \le F(x) \le 2$이다. $x \in A$이면 $1 \le f(x) \le 2$이다.

**2단계: $A$ 밖에서의 연속.** $x, y \in X$이고 $a \in A$이면
$$
\begin{aligned}
N(x) &\le f(a)\,d(x, a) \\
&\le f(a)\,d(y, a) + 2\,d(x, y)
\end{aligned}
$$
이다. $a$에 대한 하한을 취하면 $N(x) \le N(y) + 2\,d(x, y)$이고, $x$와 $y$를 바꾸면 $|N(x) - N(y)| \le 2\,d(x, y)$이다. 곧 $N$은 $2$-[[lipschitz-map|립시츠]]이고 연속이다. $D$는 (3)에 의해 연속이다. $X - A$에서 $D$의 값은 양수이므로 $F$를 $X - A$로 제한한 $N/D$는 연속이다. $X - A$는 열린집합이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (4)에 의해 $F$는 $X - A$의 모든 점에서 연속이다.

**3단계: $A$의 점에서의 연속.** $a_0 \in A$이고 $0 < \varepsilon \le 1$이라 하자. $f$가 연속이므로 실수 $\delta > 0$이 있어, $a \in A$이고 $d(a, a_0) < \delta$이면 $|f(a) - f(a_0)| \le \varepsilon$이다. $d(x, a_0) < \delta/4$인 $x \in X$에서 $|F(x) - f(a_0)| \le \varepsilon$임을 보인다. $x \in A$이면 $\delta$의 성질이다. $x \notin A$라 하고 $r = d(x, a_0)$으로 두면 $0 < r < \delta/4$이고 $D(x) \le r$이다.

아래 어림: $a \in A$라 하자. $d(a, a_0) < \delta$이면 $f(a) \ge f(a_0) - \varepsilon \ge 0$이므로 $f(a)\,d(x, a) \ge (f(a_0) - \varepsilon)D(x)$이다. $d(a, a_0) \ge \delta$이면 $d(x, a) \ge \delta - r > 3r$이고
$$
\begin{aligned}
f(a)\,d(x, a) &\ge 3r \ge 2r \\
&\ge f(a_0)D(x) \\
&\ge (f(a_0) - \varepsilon)D(x)
\end{aligned}
$$
이다. 따라서 $N(x) \ge (f(a_0) - \varepsilon)D(x)$이다.

위 어림: $0 < \eta \le r$이라 하자. (2)에 의해 $d(x, a) < D(x) + \eta$인 $a \in A$가 있다. $d(a, a_0) \le d(x, a) + r < 3r < \delta$이므로 $f(a) \le f(a_0) + \varepsilon$이고 $N(x) \le f(a)\,d(x, a) \le (f(a_0) + \varepsilon)(D(x) + \eta)$이다. $\eta$는 $r$ 이하인 아무 양수이므로 $N(x) \le (f(a_0) + \varepsilon)D(x)$이다.

두 어림을 $D(x) > 0$으로 나누면 $|F(x) - f(a_0)| \le \varepsilon$이다. 따라서 $F$는 $a_0$에서 연속이고, [[continuity-criteria|연속의 판정]]의 (2)에 의해 $F$는 연속이다.

**(1).** $A = \emptyset$이거나 $m = M$이면 모든 값이 $m$인 상수함수가 그런 확장이다. $A \ne \emptyset$이고 $m < M$이라 하자. $g(a) = 1 + (f(a) - m)/(M - m)$으로 정한 $g : A \to \mathbb{R}$는 연속이고 값이 $1$ 이상 $2$ 이하이다. (4)에 의해 $g$의 연속인 확장 $G : X \to \mathbb{R}$로서 $1 \le G \le 2$인 것이 있다. $F = m + (M - m)(G - 1)$로 두면 $F$는 연속이고 $m \le F \le M$이며, $a \in A$에서 $F(a) = m + (M - m)(g(a) - 1) = f(a)$이다.

**(2).** $A = \emptyset$이면 상수함수 $0$이면 된다. $A \ne \emptyset$이면 $0 \le R$이다. $\operatorname{Re} f$와 $\operatorname{Im} f$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)에 의해 연속이고, [[modulus-of-complex-number]]의 (6)에 의해 값이 $-R$ 이상 $R$ 이하이다. (1)로 얻은 두 확장을 $F_1$, $F_2$라 하면 $F = F_1 + iF_2$는 같은 (1)에 의해 연속이고 $f$의 확장이다.

**(3).** [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (3)에 의해 $K$는 닫힌집합이다. $K = \emptyset$이면 (2)이다. $K \ne \emptyset$이면 $|f| : K \to \mathbb{R}$는 연속이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소]]의 (2)에 의해 최댓값 $R$를 갖고, (2)를 $A = K$에 쓴다.
:::

## 예시와 반례

:::example[두 점 위의 함수를 실수 전체로]
$X = \mathbb{R}$, $A = \{0, 3\}$, $f(0) = 1$, $f(3) = 2$라 합시다. $0 < x < 3$이면 (4)의 분자는 $x$와 $2(3 - x)$ 가운데 작은 것이고 분모는 $x$와 $3 - x$ 가운데 작은 것입니다. $0 < x \le \tfrac{3}{2}$이면 $x \le 3 - x$이므로 $F(x) = 1$이고, $\tfrac{3}{2} \le x \le 2$이면 $x \le 2(3 - x)$이므로 $F(x) = x/(3 - x)$이며, $2 \le x < 3$이면 $F(x) = 2$입니다. $x = \tfrac{3}{2}$에서 $1$, $x = 2$에서 $2$로 값이 이어집니다.
:::

:::counterexample[닫혀 있지 않은 $A = \mathbb{R} - \{0\}$ 위의 부호]
$X = \mathbb{R}$이고 $A = \mathbb{R} - \{0\}$이며, $x < 0$에서 $f(x) = 1$, $x > 0$에서 $f(x) = 2$라 합시다. $f$는 $A$에서 연속이고 값이 $1$과 $2$ 사이에 있지만 $\mathbb{R}$ 전체로 연속으로 넓힐 수 없습니다. 넓힌 함수 $F$가 있다면 [[intermediate-value-theorem|사잇값 정리]]에 의해 $F(x) = \tfrac{3}{2}$인 $x \in (-1, 1)$이 있어야 하고, 같은 정리에 의해 $\tfrac{5}{4}$를 값으로 갖는 점도 있어야 하는데, 값이 $1$도 $2$도 아닐 수 있는 점은 $0$ 하나뿐입니다. $A$가 닫힌집합이 아니어서 $0 \notin A$인데도 $\operatorname{dist}(0, A) = 0$입니다.
:::

## 확인 질문

:::check[(4)의 식에서 $f$가 상수함수이면 $F$는 무엇인가?]
같은 상수함수입니다. 모든 $a$에서 $f(a) = c$이면 분자는 $c\,\operatorname{dist}(x, A)$이므로 $x \notin A$에서 $F(x) = c$입니다.
:::

:::check[$\mathbb{C}$의 콤팩트 집합 $K$ 위에서 $0$을 값으로 갖지 않는 연속함수를 넓히면 그 확장도 $0$을 값으로 갖지 않는가?]
그렇지 않을 수 있습니다. $K = \mathbb{T}$이고 $f(z) = z$이면 (3)에 의해 확장 $F : \mathbb{C} \to \mathbb{C}$가 있지만, 어느 연속인 확장도 $0$을 값으로 갖습니다. $0$을 값으로 갖지 않는 확장이 있다면 [[continuous-logarithm|연속 로그]]의 (6)에 의해 그것이 연속 로그를 갖고, 따라서 $f$도 $\mathbb{T}$ 위에서 연속 로그를 갖는데, 이것은 그 항목의 (7)의 (iii)과 어긋납니다.
:::
