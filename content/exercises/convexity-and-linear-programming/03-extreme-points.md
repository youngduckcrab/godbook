---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-convexity
    loc: "Convex/KreinMilman.lean:108–125 (surjOn_extremePoints_image) — 문제 '선형사상의 상의 극점'의 1과 같은 진술(콤팩트 집합의 상의 극점은 극점의 상이다. 원본의 주석은 이 포함이 일반적으로 진부분집합이라고도 적는다)"
added: 2026-12-22
---

:::exercise[여섯 점의 볼록 껍질의 극점]
$\mathbb{R}^2$에서
$$
\begin{aligned}
S = \{&(0, 0),\ (4, 0),\ (3, 3), \\
&(0, 2),\ (2, 1),\ (1, 2)\}
\end{aligned}
$$
이고 $K = \operatorname{conv} S$라 하자.

1. $\operatorname{ext} K$를 구하라.
2. $K$에서 $3x_1 + x_2$의 최댓값과, 최댓값을 갖는 점을 모두 구하라.
:::

:::solution
"극점 (n)"은 [[extreme-point|볼록집합의 극점]]의 번호이다.

**1.** 극점 (5)의 (i)에 의해 $\operatorname{ext} K \subseteq S$이다.

$(0, 0)$, $(4, 0)$, $(3, 3)$, $(0, 2)$는 극점이다. 차례로 선형함수 $-x_1 - x_2$, $x_1$, $x_1 + x_2$, $-x_1 + x_2$를 쓴다. 이 함수들의 값은 $S$에 적은 차례로 다음과 같다.

- $-x_1 - x_2$: $0$, $-4$, $-6$, $-2$, $-3$, $-3$
- $x_1$: $0$, $4$, $3$, $0$, $2$, $1$
- $x_1 + x_2$: $0$, $4$, $6$, $2$, $3$, $3$
- $-x_1 + x_2$: $0$, $-4$, $0$, $2$, $-1$, $1$

함수마다 가장 큰 값은 해당하는 점 하나에서만 나오므로 극점 (5)의 (ii)에 의해 네 점은 모두 $K$의 극점이다.

$(2, 1)$과 $(1, 2)$는 극점이 아니다.
$$
\begin{aligned}
(2, 1) &= \tfrac{1}{2}(4, 0) + \tfrac{1}{2}(0, 2), \\
(1, 2) &= \tfrac{1}{6}(0, 0) + \tfrac{1}{3}(3, 3) \\
&\quad + \tfrac{1}{2}(0, 2)
\end{aligned}
$$
는 계수가 모두 양수인 볼록 결합이고 쓰인 점들이 왼쪽의 점과 다르므로, 극점 (3)에 의해 왼쪽의 점은 극점일 수 없다.

따라서 $\operatorname{ext} K = \{(0, 0), (4, 0), (3, 3), (0, 2)\}$이다.

**2.** $S$는 유한집합이므로 $K$는 [[geometric-simplex|기하적 단체]]의 (5)에 의해 콤팩트이다. [[maximum-at-an-extreme-point|극점에서의 최댓값]]의 (3)의 (i)에 의해 최댓값은 극점에서의 값 가운데 가장 큰 것이다. $c = (3, 1)$이면 네 극점에서의 $\langle c, x \rangle$의 값은 차례로 $0$, $12$, $12$, $2$이므로 최댓값은 $12$이다. 같은 항목의 (3)의 (ii)에 의해 최댓값을 갖는 점 전체의 집합은 $\operatorname{conv}\{(4, 0), (3, 3)\}$, 곧 $(4, 0)$과 $(3, 3)$을 잇는 선분이다.
:::

:::exercise[극점을 빼도 볼록이다]
$V$는 벡터공간이고 $K \subseteq V$는 볼록집합이다.

1. $E \subseteq \operatorname{ext} K$이면 $K - E$는 볼록임을 보여라.
2. $E \subseteq K$이고 $K - E$가 볼록이면 $E \subseteq \operatorname{ext} K$인가?
3. $n$이 자연수이고 $A$가 $\{x \in \mathbb{R}^n : \lVert x \rVert = 1\}$의 부분집합이면, $D = B(0_{\mathbb{R}^n}, 1) \cup A$는 볼록이고 $\operatorname{ext} D = A$임을 보여라.
:::

:::solution
**1.** $x, y \in K - E$이고 $0 \le t \le 1$이라 하고 $z = (1 - t)x + ty$로 두자. $t = 0$이면 $z = x$, $t = 1$이면 $z = y$이므로 $z \in K - E$이다. $0 < t < 1$이라 하자. $K$는 볼록이므로 $z \in K$이다. $z \in E$라면 $z$는 $K$의 극점이므로 [[extreme-point|볼록집합의 극점]]의 정의에 의해 $z = x = y$이고, $x \in E$가 되어 모순이다. 따라서 $z \in K - E$이다.

$E$가 한 점 집합이면 이것은 볼록집합의 극점의 (1)의 (a)에서 (d)로 가는 방향이다.

**2.** 아니다. $V = \mathbb{R}$, $K = [0, 1]$, $E = \{x : \tfrac{1}{2} < x \le 1\}$이면 $K - E = \bigl[0, \tfrac{1}{2}\bigr]$은 볼록이다. 그러나 볼록집합의 극점의 (6)에 의해 $\operatorname{ext} K = \{0, 1\}$이고 $\tfrac{3}{4} \in E$는 극점이 아니다.

**3.** $C = C(0_{\mathbb{R}^n}, 1)$로 두면 [[extreme-point-examples|극점의 예]]의 (2)에 의해 $\operatorname{ext} C$는 노름이 $1$인 점 전체의 집합이다. $E$를 노름이 $1$이고 $A$에 들지 않는 점 전체의 집합이라 하면 $E \subseteq \operatorname{ext} C$이고 $D = C - E$이므로 1에 의해 $D$는 볼록이다.

$x \in A$이고 $x = (1 - t)y + tz$, $y, z \in D$, $0 < t < 1$이라 하자. $y, z \in C$이고 $x \in \operatorname{ext} C$이므로 $y = z$이다. 따라서 $x \in \operatorname{ext} D$이다. 거꾸로 $x \in D - A$이면 $x \in B(0_{\mathbb{R}^n}, 1)$이다. 이 열린 공은 $D$에 포함되는 열린집합이므로 $x \in \operatorname{Int} D$이고([[interior-and-closure]]의 (2)), 볼록집합의 극점의 (7)에 의해 $x$는 $D$의 극점이 아니다. 그러므로 $\operatorname{ext} D = A$이다.
:::

:::exercise[교집합의 극점]
$V$는 벡터공간이고 $K, D \subseteq V$는 볼록집합이다.

1. $\operatorname{ext} K \cap D \subseteq \operatorname{ext}(K \cap D)$임을 보여라.
2. $\mathbb{R}^2$에서 $K = \{x : x_1 \le 0\}$, $D = \{x : x_2 \le 0\}$일 때 $\operatorname{ext} K$, $\operatorname{ext} D$, $\operatorname{ext}(K \cap D)$를 구하라.
:::

:::solution
**1.** $K \cap D$는 [[convex-set|볼록집합]]의 (2)의 (ii)에 의해 볼록이다. $x \in \operatorname{ext} K \cap D$라 하자. $\operatorname{ext} K \subseteq K$이므로 $x \in K \cap D$이다. $y, z \in K \cap D$이고 $0 < t < 1$이며 $x = (1 - t)y + tz$이면, $y, z \in K$이고 $x$는 $K$의 극점이므로 $y = z$이다. 따라서 $x \in \operatorname{ext}(K \cap D)$이다.

**2.** $K$와 $D$는 $\mathbb{R}^2$의 닫힌 반공간이므로 [[extreme-point-examples|극점의 예]]의 (4)의 (i)에 의해 $\operatorname{ext} K = \operatorname{ext} D = \emptyset$이다.

$K \cap D$는 두 성분이 모두 $0$ 이하인 점 전체의 집합이고, 모든 성분이 $0$ 이상인 점 전체의 집합을 $x$를 $-x$로 보내는 단사인 선형사상으로 옮긴 것이다. 극점의 예의 (4)의 (ii)에 의해 뒤의 집합의 극점은 $(0, 0)$ 하나이므로, [[extreme-point|볼록집합의 극점]]의 (8)에 의해 $\operatorname{ext}(K \cap D) = \{(0, 0)\}$이다.

곧 1의 포함은 등호가 아닐 수 있고, 극점이 없는 두 볼록집합의 교집합에 극점이 생길 수도 있다.
:::

:::exercise[합의 방향공간]
$n$은 자연수이고 $K, D \subseteq \mathbb{R}^n$은 공집합이 아닌 볼록집합이며 $K + D = \{x + y : x \in K,\ y \in D\}$이다.

1. $\operatorname{Dir}(K + D) = \operatorname{Dir} K + \operatorname{Dir} D$임을 보여라. 오른쪽은 두 부분공간의 합이다.
2. $\mathbb{R}^3$에서
   $$
   \begin{aligned}
   K &= \operatorname{conv}\{(0, 0, 0), (1, 1, 0)\}, \\
   D &= \operatorname{conv}\{(0, 0, 0), \\
   &\qquad\quad (0, 1, 1), (1, 0, -1)\}
   \end{aligned}
   $$
   일 때 $\dim K$, $\dim D$, $\dim(K + D)$를 구하고, $K + D$를 품는 초평면을 하나 구하라. $\operatorname{Int}(K + D)$는 공집합인가?
:::

:::solution
"방향공간 (n)"은 [[direction-space-of-a-convex-set|볼록집합의 방향공간과 차원]]의 번호이다. $K + D$는 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해 볼록이고 공집합이 아니다. $p \in K$와 $q \in D$를 하나씩 잡고 $E = \operatorname{Dir} K + \operatorname{Dir} D$로 두면, $E$는 [[subspace-intersection-and-sum|부분공간의 교집합과 합]]의 (2)에 의해 부분공간이다.

**1. ($\subseteq$)** $x \in K$, $y \in D$이면 방향공간 (1)에 의해
$$
\begin{aligned}
&(x + y) - (p + q) \\
&\quad = (x - p) + (y - q) \in E
\end{aligned}
$$
이다. $p + q \in K + D$이고 $E$는 부분공간이므로 방향공간 (1)에 의해 $\operatorname{Dir}(K + D) \subseteq E$이다.

**($\supseteq$)** $\{x + q : x \in K\} \subseteq K + D$이다. 방향공간 (2)의 (iv)와 (i)에 의해 $\operatorname{Dir} K = \operatorname{Dir}\{x + q : x \in K\} \subseteq \operatorname{Dir}(K + D)$이다. 같은 방식으로 $\{y + p : y \in D\}$를 쓰면 $\operatorname{Dir} D \subseteq \operatorname{Dir}(K + D)$이다. $\operatorname{Dir}(K + D)$는 부분공간이므로 부분공간의 교집합과 합의 (3)에 의해 $E \subseteq \operatorname{Dir}(K + D)$이다.

**2.** $u = (1, 1, 0)$, $v = (0, 1, 1)$, $w = (1, 0, -1)$로 두면 $u = v + w$이다. $\operatorname{Dir} K$는 $u$를 원소로 갖는다. 또 $K$의 점은 $su$($0 \le s \le 1$)의 꼴이므로 방향공간 (1)을 $p = 0_{\mathbb{R}^3}$에 쓰면 $\operatorname{Dir} K \subseteq \operatorname{span}(u)$이다. 따라서 $\operatorname{Dir} K = \operatorname{span}(u)$이다. 같은 방식으로 $\operatorname{Dir} D = \operatorname{span}(v, w)$이다. $u \ne 0_{\mathbb{R}^3}$이고, $\alpha v + \beta w = (\beta, \alpha, \alpha - \beta)$가 영벡터이면 $\alpha = \beta = 0$이므로 $v, w$는 일차독립이다. [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 $\dim K = 1$, $\dim D = 2$이다.

1에 의해 $\operatorname{Dir}(K + D) = \operatorname{span}(u) + \operatorname{span}(v, w)$이고, $u = v + w \in \operatorname{span}(v, w)$이므로 이것은 $\operatorname{span}(v, w)$이다. 따라서 $\dim(K + D) = 2$이고, $\dim K + \dim D = 3$보다 작다.

$a = (1, -1, 1)$로 두면 $\langle a, u \rangle = \langle a, v \rangle = \langle a, w \rangle = 0$이다. $K + D$의 점은 $u$, $v$, $w$의 일차결합이므로 $K + D \subseteq H(a, 0)$이다. 방향공간 (3)에 의해 $\operatorname{Int}(K + D) = \emptyset$이다.
:::

:::exercise[선형사상의 상의 극점]
$n$, $m$은 자연수이고 $T : \mathbb{R}^n \to \mathbb{R}^m$은 선형사상이며 $K \subseteq \mathbb{R}^n$은 볼록집합이다.

1. $K$가 콤팩트이면 $\operatorname{ext} T(K) \subseteq T(\operatorname{ext} K)$임을 보여라.
2. $K$가 콤팩트일 때 1의 포함이 등호가 아닌 예를 하나 들어라.
3. $K$가 닫힌 볼록집합이기만 하면 1이 성립하지 않을 수 있음을 보여라.
:::

:::solution
$T(K)$는 [[convex-set|볼록집합]]의 (2)의 (iii)에 의해 볼록이다.

**1.** $y \in \operatorname{ext} T(K)$라 하고 $F = \{x \in K : Tx = y\}$로 둔다. $y \in T(K)$이므로 $F \ne \emptyset$이다. $F$는 $K$와, 한 점 집합 $\{y\}$의 역상의 교집합이다. $\{y\}$는 볼록인 닫힌집합이고 $T$는 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (iii)) 그 역상은 볼록집합의 (2)의 (iii)에 의해 볼록이고 [[continuity-criteria|연속의 판정]]의 (1)에 의해 닫힌집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $K$는 닫힌집합이고 유계이므로 $F$도 그렇고, 같은 (3)에 의해 $F$는 콤팩트 볼록집합이다. [[krein-milman-theorem-in-rn|ℝⁿ 의 크레인–밀만 정리]]의 (1)에 의해 $F$의 극점 $x$가 있다.

$x$가 $K$의 극점임을 보이자. $u, v \in K$이고 $0 < t < 1$이며 $x = (1 - t)u + tv$라 하자. 그러면
$$
y = Tx = (1 - t)Tu + tTv
$$
이고 $Tu, Tv \in T(K)$이다. $y$는 $T(K)$의 극점이므로 $Tu = Tv = y$이다. 곧 $u, v \in F$이고, $x$는 $F$의 극점이므로 $u = v$이다. 따라서 $x \in \operatorname{ext} K$이고 $y = Tx \in T(\operatorname{ext} K)$이다.

**2.** $n = 2$, $m = 1$이고 $K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$, $T$는 $x$를 성분이 $x_1 + x_2$ 하나인 $\mathbb{R}^1$의 원소로 보내는 선형사상이라 하자. [[extreme-point-examples|극점의 예]]의 (1)에 의해 $(1, 0) \in \operatorname{ext} K$이고, $T(1, 0) = e_1$이다. 그런데 $0_{\mathbb{R}^1} = T(0, 0)$과 $2e_1 = T(1, 1)$은 $T(K)$의 서로 다른 원소이고 $e_1 = \tfrac{1}{2}0_{\mathbb{R}^1} + \tfrac{1}{2}(2e_1)$이므로 $e_1$은 $T(K)$의 극점이 아니다.

**3.** $n = 2$, $m = 1$이고 $K = \{x \in \mathbb{R}^2 : x_1 \ge 0\}$, $T$는 $x$를 $x_1e_1 \in \mathbb{R}^1$로 보내는 선형사상이라 하자. $K$는 닫힌 반공간이므로 닫힌 볼록집합이고, 극점의 예의 (4)의 (i)에 의해 $\operatorname{ext} K = \emptyset$이다. 한편 $T(K)$는 성분이 $0$ 이상인 $\mathbb{R}^1$의 원소 전체의 집합이고, 같은 (4)의 (ii)를 $n = 1$에 쓰면 $\operatorname{ext} T(K) = \{0_{\mathbb{R}^1}\}$이다. 따라서 $\operatorname{ext} T(K)$는 $T(\operatorname{ext} K) = \emptyset$의 부분집합이 아니다.
:::

:::exercise[유일한 최대점이 아닌 극점]
$\mathbb{R}^2$에서 $K = \{y + (s, 0) : \lVert y \rVert \le 1,\ 0 \le s \le 2\}$이고 $p = (0, 1)$이라 하자.

1. $K$는 볼록이고 $p$는 $K$의 극점임을 보여라.
2. $a \in \mathbb{R}^2$이면, $p$와 다른 모든 $x \in K$에서 $\langle a, x \rangle < \langle a, p \rangle$일 수는 없음을 보여라.
3. [[extreme-point|볼록집합의 극점]]의 (5)의 (ii)는 "선형함수의 값이 다른 모든 점에서보다 큰 점은 극점이다"는 꼴의 진술이다. 거꾸로 볼록집합의 극점마다 그런 선형함수가 있다고 할 수 있는가?
:::

:::solution
**1.** $K$는 닫힌 공 $C(0_{\mathbb{R}^2}, 1)$과 $(0, 0)$, $(2, 0)$을 잇는 선분의 합이다. 둘 다 볼록이므로 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해 $K$는 볼록이다. $s = 0$으로 두면 $p \in K$이다.

$x = y + (s, 0) \in K$이면 $|y_2| \le \lVert y \rVert \le 1$이므로 $x_2 = y_2 \le 1$이다. 또 $x_2 = 1$이면 $y_2 = 1$이고, $y_1^2 + 1 = \lVert y \rVert^2 \le 1$에서 $y_1 = 0$이므로 $x_1 = s \ge 0$이다.

$v \in \mathbb{R}^2$이고 $p + v \in K$, $p - v \in K$라 하자. 둘째 성분에서 $1 + v_2 \le 1$이고 $1 - v_2 \le 1$이므로 $v_2 = 0$이다. 따라서 $p + v = (v_1, 1)$과 $p - v = (-v_1, 1)$은 둘째 성분이 $1$인 $K$의 점이고, 위에서 본 대로 $v_1 \ge 0$이고 $-v_1 \ge 0$이다. 그러므로 $v = 0_{\mathbb{R}^2}$이고, 볼록집합의 극점의 (1)의 (c)에 의해 $p$는 극점이다.

**2.** $p$와 다른 모든 $x \in K$에서 $\langle a, x \rangle < \langle a, p \rangle$라 하자. $K$에는 $p$와 다른 점이 있으므로 $a \ne 0_{\mathbb{R}^2}$이다. $C(0_{\mathbb{R}^2}, 1) \subseteq K$이므로 모든 $x \in C(0_{\mathbb{R}^2}, 1)$에서 $\langle a, x \rangle \le \langle a, p \rangle$이고, $\lVert p \rVert = 1$이므로 [[separation-examples|분리 정리의 예]]의 (4)에 의해 $a = sp = (0, s)$인 실수 $s > 0$이 있다. 그런데 $q = p + (2, 0) = (2, 1)$은 $p$와 다른 $K$의 점이고 $\langle a, q \rangle = s = \langle a, p \rangle$이므로 모순이다.

**3.** 할 수 없다. $\mathbb{R}^2$에서 $\mathbb{R}$로 가는 선형사상 $f$는 $a = (f(e_1), f(e_2))$로 두면 모든 $x$에서 $f(x) = x_1f(e_1) + x_2f(e_2) = \langle a, x \rangle$이다. 따라서 2에 의해, 극점 $p$에서의 값이 $K$의 다른 모든 점에서의 값보다 큰 선형함수는 없다. $x_2$는 $p$에서 $K$ 위의 최댓값 $1$을 갖지만, $(0, 1)$과 $(2, 1)$을 잇는 선분의 모든 점에서도 같은 값을 갖는다.
:::
