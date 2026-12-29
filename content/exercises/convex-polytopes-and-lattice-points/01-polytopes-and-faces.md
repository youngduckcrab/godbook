---
written_by: Claude
status: reviewed
sources:
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 2, Example 2.7 (Products), p.30 — 문제 '두 다포체의 곱의 면'과 같은 내용(곱의 공집합이 아닌 면은 면의 곱이고, 면의 수는 식 (2.1)의 합이다)"
  - ref: ardila-algebraic-and-geometric-methods
    loc: "§5.2 Examples, 2 (Hypersimplex), p.85 — 문제 '네 좌표의 합이 2인 점들'의 다포체는 이 예의 Δ(2, 4) 와 같은 집합이다"
added: 2026-12-29
---

:::exercise[한 변을 밀어 넣기]
실수 $t \ge 0$에 대하여 $P_t \subseteq \mathbb{R}^2$를 다음 다섯 부등식의 해집합이라 하자.
$$
\begin{aligned}
&-x_1 \le 0, \quad -x_2 \le 0, \\
&x_1 - x_2 \le 2, \quad x_1 + 2x_2 \le 8, \\
&x_1 + x_2 \le t
\end{aligned}
$$

1. $P_t$는 다포체임을 보이고, $t$의 값에 따라 꼭짓점을 모두 구하라.
2. 다섯째 부등식을 등식으로 바꾸어 얻는 $P_t$의 면의 차원을 $t$의 값에 따라 구하라.
:::

:::solution
**1.** $P_t$는 다면체이고 $(0, 0) \in P_t$이다. $x \in P_t$이면 $x_1, x_2 \ge 0$이고 $x_1 + x_2 \le t$이므로 $0 \le x_1 \le t$, $0 \le x_2 \le t$이다. 따라서 $P_t$는 공집합이 아닌 유계인 다면체이고, [[polytope|다포체]]의 (1)의 (i)에 의해 다포체이다.

[[faces-by-active-inequalities|등호로 정하는 면]]의 (5)에 의해 꼭짓점은 극점이다. 다섯 행 $(-1, 0)$, $(0, -1)$, $(1, -1)$, $(1, 2)$, $(1, 1)$은 어느 둘도 일차독립이다. [[extreme-points-of-a-polyhedron|다면체의 극점]]의 (3)에 의해, 부등식 둘을 골라 등식으로 풀어 얻는 점 가운데 $P_t$에 드는 것이 극점의 전부이다. 부등식에 적은 차례로 $1$부터 $5$까지 번호를 붙이고, 점마다 나머지 부등식을 확인하면 다음과 같다.

| 고른 둘 | 점 | $P_t$에 들 조건 |
|---|---|---|
| $1, 2$ | $(0, 0)$ | 늘 든다 |
| $1, 3$ | $(0, -2)$ | 들지 않는다 |
| $1, 4$ | $(0, 4)$ | $t \ge 4$ |
| $1, 5$ | $(0, t)$ | $t \le 4$ |
| $2, 3$ | $(2, 0)$ | $t \ge 2$ |
| $2, 4$ | $(8, 0)$ | 들지 않는다 |
| $2, 5$ | $(t, 0)$ | $t \le 2$ |
| $3, 4$ | $(4, 2)$ | $t \ge 6$ |
| $3, 5$ | $\bigl(\tfrac{t + 2}{2}, \tfrac{t - 2}{2}\bigr)$ | $2 \le t \le 6$ |
| $4, 5$ | $(2t - 8, 8 - t)$ | $4 \le t \le 6$ |

끝에서 둘째 줄에서는 둘째 부등식이 $t \ge 2$를 주고, 넷째 부등식 $\tfrac{3t - 2}{2} \le 8$이 $t \le 6$을 준다. 마지막 줄에서는 첫째 부등식이 $t \ge 4$를, 둘째 부등식이 $t \le 8$을, 셋째 부등식 $3t - 16 \le 2$가 $t \le 6$을 준다. 같은 점이 두 줄에 나오는 경우를 정리하면 꼭짓점은 다음과 같다.

- $t = 0$이면 $(0, 0)$ 하나이다.
- $0 < t \le 2$이면 $(0, 0)$, $(t, 0)$, $(0, t)$의 셋이다.
- $2 < t \le 4$이면 $(0, 0)$, $(2, 0)$, $\bigl(\tfrac{t + 2}{2}, \tfrac{t - 2}{2}\bigr)$, $(0, t)$의 넷이다.
- $4 < t < 6$이면 $(0, 0)$, $(2, 0)$, $\bigl(\tfrac{t + 2}{2}, \tfrac{t - 2}{2}\bigr)$, $(2t - 8, 8 - t)$, $(0, 4)$의 다섯이다.
- $t \ge 6$이면 $(0, 0)$, $(2, 0)$, $(4, 2)$, $(0, 4)$의 넷이다.

**2.** 등호로 정하는 면의 (1)에 의해 이 면 $F$는 $P_t$의 면이고, [[face-of-a-polytope|다포체의 면]]의 (1)의 (ii)에 의해 $F$는 $x_1 + x_2 = t$인 꼭짓점들의 볼록 껍질이다. 1의 목록에서 그런 꼭짓점을 고른다.

- $t = 0$이면 $(0, 0)$ 하나이므로 $\dim F = 0$이다. 이때 $F = P_0$이다.
- $0 < t \le 2$이면 $(t, 0)$과 $(0, t)$, $2 < t \le 4$이면 $\bigl(\tfrac{t + 2}{2}, \tfrac{t - 2}{2}\bigr)$와 $(0, t)$, $4 < t < 6$이면 $\bigl(\tfrac{t + 2}{2}, \tfrac{t - 2}{2}\bigr)$와 $(2t - 8, 8 - t)$이다. 어느 경우나 서로 다른 두 점이므로 다포체의 (2)에 의해 $\dim F = 1$이다. 마지막 경우에 두 점이 다른 것은 $\tfrac{t + 2}{2} = 2t - 8$이면 $t = 6$이기 때문이다.
- $t = 6$이면 $(4, 2)$ 하나이므로 $\dim F = 0$이다.
- $t > 6$이면 그런 꼭짓점이 없으므로 $F = \emptyset$이고 $\dim F = -1$이다.

$t \ge 6$이면 꼭짓점이 $t$와 상관없으므로 다섯째 부등식은 없어도 되는 부등식이다. $t = 6$일 때는 없어도 되지만 등호인 점이 있고, $t > 6$일 때는 등호인 점도 없다.
:::

:::exercise[교집합의 면]
$n$은 자연수이고 $P, Q \subseteq \mathbb{R}^n$은 $P \cap Q \ne \emptyset$인 다포체이다. [[polytope|다포체]]의 (5)에 의해 $P \cap Q$는 다포체이다.

1. $F$가 $P$의 면이고 $G$가 $Q$의 면이면 $F \cap G$는 $P \cap Q$의 면임을 보여라.
2. $P \cap Q$의 모든 면은 $P$의 면 $F$와 $Q$의 면 $G$로 $F \cap G$의 꼴로 쓰임을 보여라.
3. $P = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 2,\ 0 \le x_2 \le 2\}$, $Q = \{x \in \mathbb{R}^2 : 1 \le x_1 \le 3,\ 1 \le x_2 \le 3\}$일 때, $P \cap Q$의 꼭짓점 가운데 $P$의 꼭짓점도 $Q$의 꼭짓점도 아닌 것을 모두 구하고, 그 가운데 하나를 2의 꼴로 써라.
:::

:::solution
**1.** $F \cap G = \emptyset$이면 $\emptyset$은 $P \cap Q$의 면이다. $F \cap G \ne \emptyset$이라 하자. [[face-of-a-polytope|다포체의 면]]의 정의와 (1)의 (i)에 의해 $a, a' \in \mathbb{R}^n$과 실수 $\beta$, $\beta'$이 있어, $P$ 위에서 $\langle a, x \rangle \le \beta$이고 $F$는 등호인 점 전체이며, $Q$ 위에서 $\langle a', x \rangle \le \beta'$이고 $G$는 등호인 점 전체이다.

$x \in P \cap Q$이면 $\langle a + a', x \rangle \le \beta + \beta'$이고, 등호가 성립하는 것은 정확히 두 부등식이 모두 등호일 때, 곧 $x \in F \cap G$일 때이다. $F \cap G \ne \emptyset$이므로 $\beta + \beta'$은 $P \cap Q$ 위의 최댓값이다. 따라서 $F \cap G = \operatorname{Fc}_{P \cap Q}(a + a')$이다.

**2.** 면 $\emptyset$은 $\emptyset \cap \emptyset$이다. $K$가 $P \cap Q$의 공집합이 아닌 면이라 하자. $P$를 $\langle r_j, x \rangle \le b_j$($1 \le j \le m$)로, $Q$를 $\langle r_j, x \rangle \le b_j$($m < j \le m + p$)로 적으면 $P \cap Q$는 $m + p$개의 부등식 전부의 해집합이다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (2)에 의해, $K$가 모든 $j \in J$에서 등호인 $P \cap Q$의 점 전체가 되는 $J \subseteq \{1, \dots, m + p\}$가 있다.

$F$를 $j \in J$, $j \le m$인 모든 $j$에서 등호인 $P$의 점 전체의 집합, $G$를 $j \in J$, $j > m$인 모든 $j$에서 등호인 $Q$의 점 전체의 집합이라 하자. 등호로 정하는 면의 (1)에 의해 $F$는 $P$의 면이고 $G$는 $Q$의 면이다. 정한 방법에 의해 $K = F \cap G$이다.

**3.** $P \cap Q$는 $1 \le x_1 \le 2$, $1 \le x_2 \le 2$인 점 전체이고 꼭짓점은 $(1, 1)$, $(2, 1)$, $(1, 2)$, $(2, 2)$이다. $P$의 꼭짓점은 두 좌표가 $0$이나 $2$인 점이고 $Q$의 꼭짓점은 두 좌표가 $1$이나 $3$인 점이다([[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (2)를 단사인 아핀 사상으로 옮긴 것이다. 다포체의 면의 (4)). 따라서 어느 쪽의 꼭짓점도 아닌 것은 $(2, 1)$과 $(1, 2)$이다.

$F = \{x \in P : x_1 = 2\}$와 $G = \{x \in Q : x_2 = 1\}$은 차례로 $P$와 $Q$의 모서리이고 $F \cap G = \{(2, 1)\}$이다. 두 모서리가 만나 새 꼭짓점이 생긴다.
:::

:::exercise[두 다포체의 곱의 면]
$m$, $n$은 자연수이고 $P \subseteq \mathbb{R}^m$, $Q \subseteq \mathbb{R}^n$은 다포체이다. $x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이고, $A \subseteq \mathbb{R}^m$, $B \subseteq \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&A \times B \\
&\quad = \{x \frown y : x \in A,\ y \in B\} \\
&\quad \subseteq \mathbb{R}^{m+n}
\end{aligned}
$$
으로 쓴다.

1. $P \times Q$는 다포체이고 $\dim(P \times Q) = \dim P + \dim Q$임을 보여라.
2. $P \times Q$의 공집합이 아닌 면은 정확히 $F \times G$의 꼴임을 보여라. 여기서 $F$, $G$는 차례로 $P$, $Q$의 공집합이 아닌 면이다.
3. $P$와 $Q$가 모두 삼각형일 때 $P \times Q$의 차원이 $0, 1, 2, 3$인 면의 수를 구하라.
:::

:::solution
**1.** $S = \operatorname{ext} P$, $U = \operatorname{ext} Q$라 하자. [[polytope|다포체]]의 (1)의 (ii)에 의해 두 집합은 공집합이 아닌 유한집합이고 $P = \operatorname{conv} S$, $Q = \operatorname{conv} U$이다. $P \times Q = \operatorname{conv}(S \times U)$임을 보인다.

$x = \sum_{s \in S} \lambda(s)s$, $y = \sum_{u \in U} \mu(u)u$이고 $\lambda$, $\mu$가 [[convex-hull-of-a-set|볼록 계수]]라 하자. 수 $\lambda(s)\mu(u)$는 $0$ 이상이고 모두 더하면 $1 \cdot 1 = 1$이며
$$
\begin{aligned}
&\sum_{s \in S} \sum_{u \in U} \lambda(s)\mu(u)\,(s \frown u) \\
&\quad = x \frown y
\end{aligned}
$$
이다. 앞 성분은 $\sum_u \mu(u) = 1$이므로 $x$이고 뒤 성분은 $\sum_s \lambda(s) = 1$이므로 $y$이기 때문이다. 따라서 $P \times Q \subseteq \operatorname{conv}(S \times U)$이다. $P$와 $Q$가 볼록이고 이어 붙이기는 합과 스칼라배를 지키므로 $P \times Q$는 $S \times U$를 품는 볼록집합이고, 거꾸로의 포함이 나온다. $S \times U$는 공집합이 아닌 유한집합이므로 $P \times Q$는 다포체이다.

방향공간을 구한다. $E = \{d \frown e : d \in \operatorname{Dir} P,\ e \in \operatorname{Dir} Q\}$로 두면 $E$는 $\mathbb{R}^{m+n}$의 부분공간이고 $P \times Q$의 두 점의 차는 $E$에 들므로 $\operatorname{Dir}(P \times Q) \subseteq E$이다. $x, x' \in P$이고 $y \in Q$이면 $(x - x') \frown 0$은 $P \times Q$의 두 점 $x \frown y$, $x' \frown y$의 차이므로, 모든 $d \in \operatorname{Dir} P$에서 $d \frown 0 \in \operatorname{Dir}(P \times Q)$이다. 같은 방법으로 모든 $e \in \operatorname{Dir} Q$에서 $0 \frown e \in \operatorname{Dir}(P \times Q)$이다. [[direction-space-of-a-convex-set|방향공간]]은 부분공간이므로 $E \subseteq \operatorname{Dir}(P \times Q)$이다. $\operatorname{Dir} P$의 기저의 벡터 뒤에 $0$을 붙인 것과 $\operatorname{Dir} Q$의 기저의 벡터 앞에 $0$을 붙인 것을 모으면 $E$의 기저이므로 $\dim E = \dim P + \dim Q$이다.

**2.** $\mathbb{R}^{m+n}$의 원소는 모두 $a \in \mathbb{R}^m$, $a' \in \mathbb{R}^n$으로 $a \frown a'$으로 쓰인다. $\langle a, x \rangle$의 $P$ 위의 최댓값을 $\beta$, $\langle a', y \rangle$의 $Q$ 위의 최댓값을 $\beta'$이라 하면 $x \in P$, $y \in Q$에서
$$
\begin{aligned}
\langle a \frown a', x \frown y \rangle &= \langle a, x \rangle + \langle a', y \rangle \\
&\le \beta + \beta'
\end{aligned}
$$
이고, 등호는 정확히 $\langle a, x \rangle = \beta$이고 $\langle a', y \rangle = \beta'$일 때 성립한다. 따라서
$$
\begin{aligned}
&\operatorname{Fc}_{P \times Q}(a \frown a') \\
&\quad = \operatorname{Fc}_P(a) \times \operatorname{Fc}_Q(a')
\end{aligned}
$$
이다. [[face-of-a-polytope|다포체의 면]]의 정의에 의해 공집합이 아닌 면은 $\operatorname{Fc}$의 꼴이므로, 왼쪽이 $P \times Q$의 공집합이 아닌 면 전부이고 오른쪽이 $F \times G$ 꼴의 집합 전부이다.

**3.** $F$, $G$가 공집합이 아니면 $F$와 $G$는 $F \times G$의 점의 앞 성분 전체와 뒤 성분 전체로 되찾아지므로, 서로 다른 짝 $(F, G)$는 서로 다른 면을 준다. $F$, $G$도 다포체이므로 1에 의해 $\dim(F \times G) = \dim F + \dim G$이다. 삼각형에는 차원이 $0, 1, 2$인 면이 $3, 3, 1$개 있으므로 차원별로 세면
$$
\begin{aligned}
\text{0차원:}\ & 3 \cdot 3 = 9, \\
\text{1차원:}\ & 3 \cdot 3 + 3 \cdot 3 = 18, \\
\text{2차원:}\ & 3 \cdot 1 + 3 \cdot 3 + 1 \cdot 3 = 15, \\
\text{3차원:}\ & 3 \cdot 1 + 1 \cdot 3 = 6
\end{aligned}
$$
이다. $P \times Q$는 $4$차원 다포체이다.
:::

:::exercise[네 좌표의 합이 2인 점들]
$P$를 모든 $i$에서 $0 \le x_i \le 1$이고 $x_1 + x_2 + x_3 + x_4 = 2$인 $x \in \mathbb{R}^4$ 전체의 집합이라 하자. $y \in \mathbb{R}^3$에 대하여
$$
T(y) = \frac{1}{2}\begin{pmatrix} 1 + y_1 + y_2 + y_3 \\ 1 + y_1 - y_2 - y_3 \\ 1 - y_1 + y_2 - y_3 \\ 1 - y_1 - y_2 + y_3 \end{pmatrix}
$$
로 정한다(네 성분을 세로로 적었다).

1. $T : \mathbb{R}^3 \to \mathbb{R}^4$는 단사인 아핀 사상이고, $3$차원 교차다포체 $O = \operatorname{conv}\{\pm e_1, \pm e_2, \pm e_3\}$에 대하여 $T(O) = P$임을 보여라.
2. $P$의 꼭짓점을 모두 적고, $P$의 모서리와 패싯의 수를 구하라. 패싯을 부등식으로 나타내라.
3. $P$의 점 $z = \bigl(1, \tfrac{1}{2}, \tfrac{1}{2}, 0\bigr)$을 품는 가장 작은 면을 구하고, $z$가 $\operatorname{relint} P$의 점인지 답하라.
:::

:::solution
**1.** $T$의 성분은 $y$의 일차함수에 상수 $\tfrac{1}{2}$을 더한 것이므로 $T$는 [[polytope|다포체]]의 아핀 사상이다. $x = T(y)$이면 네 성분의 합은 $2$이고, $x_1 + x_2 = 1 + y_1$, $x_1 + x_3 = 1 + y_2$, $x_1 + x_4 = 1 + y_3$이다. 그래서 $x$가 $y$를 정하고 $T$는 단사이다.

거꾸로 $x \in \mathbb{R}^4$의 성분의 합이 $2$이면 $y = (x_1 + x_2 - 1,\ x_1 + x_3 - 1,\ x_1 + x_4 - 1)$로 둔다. $T(y)$의 첫째 성분은
$$
\begin{aligned}
&\tfrac{1}{2}(1 + 3x_1 + x_2 + x_3 + x_4 - 3) \\
&\quad = \tfrac{1}{2}(2x_1 + 2 - 2) = x_1
\end{aligned}
$$
이고, 둘째 성분은 $\tfrac{1}{2}(2 + x_2 - x_1 - x_3 - x_4) = \tfrac{1}{2}(2 + x_2 - (2 - x_2)) = x_2$이다. 셋째와 넷째도 $x_2$의 자리에 $x_3$, $x_4$를 넣은 같은 계산으로 $x_3$, $x_4$이다. 곧 $T(\mathbb{R}^3)$은 성분의 합이 $2$인 점 전체이다.

따라서 $T(y) \in P$인 것은 정확히 $T(y)$의 네 성분이 모두 $0$ 이상 $1$ 이하일 때이고, 이것은 네 수
$$
\begin{aligned}
&y_1 + y_2 + y_3, \quad y_1 - y_2 - y_3, \\
&-y_1 + y_2 - y_3, \quad -y_1 - y_2 + y_3
\end{aligned}
$$
이 모두 $-1$ 이상 $1$ 이하라는 말이다. 네 식과 그 부호를 바꾼 네 식은 $\pm y_1 \pm y_2 \pm y_3$의 여덟 가지 부호를 한 번씩 준다. 그래서 이 조건은 여덟 수가 모두 $1$ 이하라는 것이고, 그 가운데 가장 큰 것이 $|y_1| + |y_2| + |y_3|$이므로 $|y_1| + |y_2| + |y_3| \le 1$과 같다. [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (3)에 의해 이것은 $y \in O$라는 말이다. $P$의 점은 모두 $T(y)$의 꼴이므로 $T(O) = P$이다.

**2.** [[face-of-a-polytope|다포체의 면]]의 (4)에 의해 $P$의 면은 $O$의 면을 $T$로 옮긴 것이고 차원이 같다. 단체, 정육면체, 교차다포체의 면의 (3)에 의해 꼭짓점은 $6$개, 모서리는 $2^2 \cdot C(3, 2) = 12$개, 패싯은 $2^3 \cdot C(3, 3) = 8$개이다. 꼭짓점은
$$
\begin{aligned}
T(e_1) &= (1, 1, 0, 0), \\
T(-e_1) &= (0, 0, 1, 1), \\
T(e_2) &= (1, 0, 1, 0), \\
T(-e_2) &= (0, 1, 0, 1), \\
T(e_3) &= (1, 0, 0, 1), \\
T(-e_3) &= (0, 1, 1, 0)
\end{aligned}
$$
이다. 곧 성분이 $0$ 둘과 $1$ 둘인 점 전부이다.

$i$를 고정하면 $\{x \in P : x_i = 1\}$과 $\{x \in P : x_i = 0\}$은 [[faces-by-active-inequalities|등호로 정하는 면]]의 (1)에 의해 $P$의 면이고, 저마다 꼭짓점을 셋 품는다. 앞의 것은 $x_i = 1$인 셋, 뒤의 것은 $x_i = 0$인 셋이다. 꼭짓점이 셋인 면은 다포체의 (2)에 의해 차원이 $2$ 이상이고, 진면이므로 차원이 정확히 $2$이다. 이렇게 얻은 여덟 면은 꼭짓점의 집합이 서로 다르므로 서로 다르고, 패싯이 $8$개이므로 이것이 전부이다.

**3.** $P$를 정하는 부등식 가운데 $z$에서 등호인 것은 합이 $2$라는 조건과 $x_1 \le 1$, $-x_4 \le 0$이다. 등호로 정하는 면의 (3)의 (ii)에 의해 $z$를 품는 가장 작은 면은 $x_1 = 1$이고 $x_4 = 0$인 $P$의 점 전체, 곧 $0 \le a \le 1$인 $(1, a, 1 - a, 0)$ 전체이다. 이것은 $(1, 0, 1, 0)$과 $(1, 1, 0, 0)$을 잇는 모서리이다. $z$가 진면에 들므로 $z \notin \operatorname{relint} P$이다.
:::

:::exercise[선분으로 알아보는 면]
$P \subseteq \mathbb{R}^n$이 다포체이고 $F \subseteq P$가 공집합이 아니라 하자. 다음 조건을 생각한다.

- (선분) $x, y \in P$이고 $0 < t < 1$이며 $(1 - t)x + ty \in F$이면 $x, y \in F$이다.

1. $F$가 $P$의 면이면 (선분)이 성립함을 보여라.
2. $F$가 볼록이고 (선분)이 성립하면 $F$는 $P$의 면임을 보여라.
3. 2에서 $F$가 볼록이라는 가정을 뺄 수 없음을 예를 들어 보여라.
:::

:::solution
**1.** $F = \operatorname{Fc}_P(a)$이고 $P$ 위에서 $\langle a, x \rangle$의 최댓값이 $\beta$라 하자. $z = (1 - t)x + ty \in F$이면 $\beta = (1 - t)\langle a, x \rangle + t\langle a, y \rangle$이다. $\langle a, x \rangle \le \beta$이고 $\langle a, y \rangle \le \beta$이며 $1 - t$와 $t$가 양수이므로, 둘 가운데 하나라도 $\beta$보다 작으면 오른쪽이 $\beta$보다 작다. 따라서 두 값이 모두 $\beta$이고 $x, y \in F$이다.

**2.** $P$를 $\langle r_j, x \rangle \le b_j$($1 \le j \le m$)로 적고, [[faces-by-active-inequalities|등호로 정하는 면]]의 $I(F)$를 $F$의 모든 점에서 등호인 $j$ 전체의 집합이라 하자. 먼저 $I(\{z\}) = I(F)$인 $z \in F$를 찾는다. $I(F) = \{1, \dots, m\}$이면 $F$의 아무 점이나 $z$로 잡으면 된다. 그렇지 않으면 $I(F)$에 들지 않는 $j$마다 $\langle r_j, x_j \rangle < b_j$인 $x_j \in F$가 있다. 이 점들의 평균을 $z$라 하자. $F$가 볼록이므로 [[convex-hull-of-a-set|볼록 껍질]]의 (3)의 (iii)에 의해 $z \in F$이다. $j \in I(F)$이면 $\langle r_j, z \rangle = b_j$이다. $j \notin I(F)$이면 $\langle r_j, z \rangle$는 $b_j$ 이하인 수들의 평균이고 그 가운데 하나가 $b_j$보다 작으므로 $\langle r_j, z \rangle < b_j$이다. 따라서 $I(\{z\}) = I(F)$이다.

$G$를 모든 $j \in I(F)$에서 등호인 $P$의 점 전체의 집합이라 하자. 등호로 정하는 면의 (3)의 (ii)에 의해 $G$는 $F$를 품는 면이고, $I(\{z\}) = I(F)$이므로 $z$를 품는 가장 작은 면이기도 하다. [[relative-interior-of-a-polytope|다포체의 상대 내부]]의 (4)에 의해 $z \in \operatorname{relint} G$이다.

$G \subseteq F$임을 보이자. $y \in G$라 하자. $G$는 다포체이므로 상대 내부의 (5)의 (ii)에 의해 $w = (1 + \varepsilon)z - \varepsilon y \in G$인 실수 $\varepsilon > 0$이 있다. 옮겨 적으면
$$
z = \frac{1}{1 + \varepsilon}\,w + \frac{\varepsilon}{1 + \varepsilon}\,y
$$
이고 $0 < \tfrac{\varepsilon}{1 + \varepsilon} < 1$이다. $w, y \in P$이고 $z \in F$이므로 (선분)에 의해 $y \in F$이다. 따라서 $F = G$이고 $F$는 면이다.

**3.** $P = [0, 1]^2$, $F = \{(0, 0), (1, 1)\}$로 두자. $F$의 두 점은 $P$의 극점이므로, $x, y \in P$이고 $0 < t < 1$이며 $(1 - t)x + ty \in F$이면 $x = y$이고 이 점은 $F$에 든다. 곧 (선분)이 성립한다. 그러나 [[face-of-a-polytope|다포체의 면]]의 (1)의 (ii)에 의해 공집합이 아닌 면은 다포체이므로 볼록이고, $F$는 두 점의 가운데 점 $\bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$을 품지 않으므로 볼록이 아니다. 따라서 $F$는 면이 아니다.
:::

:::exercise[원점에 대해 대칭인 다포체]
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 $\dim P = n$인 다포체이며, 모든 $x \in P$에서 $-x \in P$라 하자. $X \subseteq \mathbb{R}^n$에 대하여 $-X = \{-x : x \in X\}$로 쓴다.

1. $F$가 $P$의 진면이면 $-F$도 진면이고 $F \cap (-F) = \emptyset$임을 보여라.
2. $P$의 패싯의 수는 짝수이고 $2n$ 이상임을 보여라.
3. $P$의 꼭짓점의 수는 짝수이고 $2n$ 이상임을 보여라.
4. 2와 3에서 등호가 성립하는 다포체를 자연수 $n$마다 하나씩 들어라.
:::

:::solution
**1.** $-P = P$이고 $x$를 $-x$로 보내는 함수는 단사인 아핀 사상이므로, [[face-of-a-polytope|다포체의 면]]의 (4)에 의해 $-F$는 $P$의 면이고 $F$와 차원이 같다. 따라서 $-F$도 진면이다.

$F$는 $P$ 위의 최댓값이 $\beta$인 $\langle a, x \rangle$에 대하여 $\{x \in P : \langle a, x \rangle = \beta\}$이다. $x \in F \cap (-F)$가 있다고 하자. $x$와 $-x$가 모두 $F$에 들므로 $\beta = \langle a, x \rangle$이고 $\beta = -\langle a, x \rangle$이다. 그러면 $\beta = 0$이다. $y \in P$이면 $-y \in P$이므로 $\langle a, y \rangle \le 0$이고 $-\langle a, y \rangle \le 0$이다. 곧 $\langle a, y \rangle = 0 = \beta$이고 $F = P$가 되어 $F$가 진면이라는 데 어긋난다.

**2.** 패싯 $G$는 차원이 $n - 1 \ge 0$인 진면이다. 1에 의해 $-G$도 패싯이고 $G$와 서로소이다. $G \ne \emptyset$이므로 $-G \ne G$이다. $-(-G) = G$이므로 패싯은 $\{G, -G\}$ 꼴의 짝으로 나뉘고 그 수는 짝수이다. 짝이 $k$개라 하고 짝마다 하나씩 골라 $G_1, \dots, G_k$라 하자. 고르는 일은 유한 번이다.

[[facets-of-a-polytope|패싯]]의 (1)의 (i)에 의해 $i$마다 $P$ 위에서 $\langle a_i, x \rangle \le \beta_i$이고 $G_i$가 등호인 점 전체가 되는 $a_i \ne 0$과 $\beta_i$가 있다. $-P = P$이므로 $P$ 위에서 $\langle -a_i, x \rangle \le \beta_i$이고 등호인 점 전체는 $-G_i$이다. 곧 $-a_i$와 $\beta_i$는 패싯 $-G_i$의 부등식이다. (1)의 (ii)에 의해 $P$는 모든 $i$에서
$$
-\beta_i \le \langle a_i, x \rangle \le \beta_i
$$
인 $x$ 전체의 집합이다. $k < n$이라 하자. $a_1, \dots, a_k$가 생성하는 부분공간의 차원은 $n$보다 작으므로 [[orthogonal-complement|직교 여공간]]의 (4)에 의해 모든 $a_i$와 직교하는 $d \ne 0$이 있다. $P$의 점 $x$와 $-x$의 가운데 점이 $0$이므로 $0 \in P$이고, 모든 실수 $s$에서 $\langle a_i, sd \rangle = 0$이므로 $sd \in P$이다. 그러면 $P$가 유계가 아니게 되어 [[polytope|다포체]]의 (1)의 (i)에 어긋난다. 따라서 $k \ge n$이고 패싯은 $2k \ge 2n$개이다.

**3.** $n \ge 1$이므로 $v$가 꼭짓점이면 $\{v\}$는 진면이다. 1에 의해 $-v$도 꼭짓점이고 $-v \ne v$이다. 꼭짓점도 $\{v, -v\}$ 꼴의 짝으로 나뉘므로 그 수는 짝수이다. 짝이 $k$개라 하고 짝마다 하나씩 골라 $v_1, \dots, v_k$라 하자. 다포체의 (1)의 (ii)에 의해 $P$는 $v_1, -v_1, \dots, v_k, -v_k$의 볼록 껍질이므로 부분공간 $E = \operatorname{span}(v_1, \dots, v_k)$에 포함된다. $0 \in P$이므로 [[direction-space-of-a-convex-set|방향공간]]의 (1)을 $p = 0$으로 쓰면 $\operatorname{Dir} P \subseteq E$이다. $n = \dim P \le \dim E \le k$이므로 꼭짓점은 $2k \ge 2n$개이다.

**4.** [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]을 쓴다. 모든 $i$에서 $-1 \le x_i \le 1$인 $x \in \mathbb{R}^n$ 전체의 집합은 $[0, 1]^n$을 단사인 아핀 사상 $T(x) = 2x - (1, \dots, 1)$로 옮긴 것이고, 원점에 대해 대칭인 $n$차원 다포체이다. (2)에 의해 $[0, 1]^n$의 패싯이 $2 \cdot C(n, n - 1) = 2n$개이므로 이 다포체의 패싯도 $2n$개이고, 2의 등호가 성립한다. 교차다포체 $\operatorname{conv}\{\pm e_1, \dots, \pm e_n\}$은 원점에 대해 대칭인 $n$차원 다포체이고 (3)에 의해 꼭짓점이 $2n$개이므로 3의 등호가 성립한다.
:::

:::exercise[그림자의 면과 원래의 면]
$n$, $m$은 자연수, $P \subseteq \mathbb{R}^n$은 다포체이고 $T : \mathbb{R}^n \to \mathbb{R}^m$은 $T(x) = Lx + b$인 아핀 사상이다. $T$는 단사가 아니어도 된다. $Q = T(P)$로 두고, $Q$의 면 $G$에 대하여 $\widehat{G} = \{x \in P : T(x) \in G\}$로 쓴다.

1. $G$가 $Q$의 면이면 $\widehat{G}$는 $P$의 면이고 $T(\widehat{G}) = G$임을 보여라. $G$를 $\widehat{G}$로 보내는 함수는 $Q$의 면 전체의 집합에서 $P$의 면 전체의 집합으로의 단사임을 보여라.
2. $P = [0, 1]^3$이고 $T(x) = (x_1 - x_3,\ x_2 - x_3) \in \mathbb{R}^2$일 때, $\widehat{G}$의 꼴로 나오는 $P$의 면을 모두 구하라. $Q$는 어떤 다각형인가?
:::

:::solution
**1.** $\widehat{\emptyset} = \emptyset$이다. $G$가 공집합이 아니라 하고 $G = \operatorname{Fc}_Q(c)$라 하자. $x \in \mathbb{R}^n$이면 [[adjoint-map|수반사상]] $L^*$로
$$
\begin{aligned}
\langle c, T(x) \rangle &= \langle c, Lx \rangle + \langle c, b \rangle \\
&= \langle L^*c, x \rangle + \langle c, b \rangle
\end{aligned}
$$
이다. $Q$의 점은 모두 $T(y)$($y \in P$)의 꼴이므로, $x \in P$에 대하여 $T(x) \in \operatorname{Fc}_Q(c)$인 것은 정확히 모든 $y \in P$에서 $\langle L^*c, y \rangle \le \langle L^*c, x \rangle$일 때이다. 따라서 $\widehat{G} = \operatorname{Fc}_P(L^*c)$이고 이것은 $P$의 면이다.

$T(\widehat{G}) \subseteq G$는 정의에서 나온다. $G \subseteq Q = T(P)$이므로 $G$의 점은 어떤 $x \in P$의 $T(x)$이고, 이 $x$는 $\widehat{G}$에 든다. 따라서 $T(\widehat{G}) = G$이다. $\widehat{G} = \widehat{G'}$이면 $G = T(\widehat{G}) = T(\widehat{G'}) = G'$이므로 이 함수는 단사이다.

**2.** $c \in \mathbb{R}^2$이면
$$
\begin{aligned}
\langle c, T(x) \rangle &= c_1x_1 + c_2x_2 \\
&\quad - (c_1 + c_2)x_3
\end{aligned}
$$
이므로 $L^*c = (c_1, c_2, -c_1 - c_2)$이다. $c$가 $\mathbb{R}^2$를 돌면 $a = L^*c$는 세 성분의 합이 $0$인 벡터 전체를 돈다. 1에 의해 $\widehat{G}$의 꼴인 공집합이 아닌 면은 이런 $a$에 대한 $\operatorname{Fc}_P(a)$이다. $x \in [0, 1]^3$에서 $\sum_i a_ix_i$가 가장 큰 것은 정확히 $a_i > 0$이면 $x_i = 1$이고 $a_i < 0$이면 $x_i = 0$일 때이다. $a_i = 0$인 자리에는 조건이 없다.

$a = 0$이면 $\operatorname{Fc}_P(a) = P$이다. $a \ne 0$이면 합이 $0$이므로 양수인 성분과 음수인 성분이 모두 있고, $0$인 성분은 많아야 하나이다.

- $0$인 성분이 하나이면 나머지 둘의 부호가 다르다. $0$의 자리와 부호를 고르는 방법은 $3 \cdot 2 = 6$가지이고, 저마다 한 좌표만 자유롭고 나머지 두 좌표가 하나는 $0$, 하나는 $1$인 모서리를 준다.
- $0$인 성분이 없으면 부호가 모두 같지는 않다. 그런 부호는 $2^3 - 2 = 6$가지이고, 저마다 $(0, 0, 0)$과 $(1, 1, 1)$이 아닌 꼭짓점을 하나씩 준다. 양수가 하나이면 $(2, -1, -1)$처럼, 둘이면 $(1, 1, -2)$처럼 합이 $0$인 $a$를 잡을 수 있으므로 여섯 가지가 모두 나온다.

따라서 $\widehat{G}$의 꼴로 나오는 면은 $\emptyset$, $(0, 0, 0)$과 $(1, 1, 1)$을 뺀 꼭짓점 여섯, 그 두 꼭짓점을 모두 피하는 모서리 여섯, 그리고 $P$이다. 정육면체의 $2$차원 면 여섯과 나머지 모서리 여섯과 두 꼭짓점은 나오지 않는다.

$G = T(\widehat{G})$로 $Q$의 면을 되찾는다. 꼭짓점의 상은 한 점이다. 모서리는 방향이 $e_1$, $e_2$, $e_3$ 가운데 하나이고 $Le_1 = (1, 0)$, $Le_2 = (0, 1)$, $Le_3 = (-1, -1)$은 모두 $0$이 아니므로 상은 $1$차원이다. $Q$는 $(0, 0)$, $(1, 0)$, $(0, 1)$을 품으므로 $2$차원이다. 1의 단사에 의해 $Q$의 꼭짓점은 여섯, 모서리는 여섯이다. 곧 $Q$는 육각형이고 꼭짓점은 $(1, 0)$, $(1, 1)$, $(0, 1)$, $(-1, 0)$, $(-1, -1)$, $(0, -1)$이다. 정육면체의 두 꼭짓점 $(0, 0, 0)$과 $(1, 1, 1)$은 모두 $Q$의 안쪽 점 $(0, 0)$으로 간다.
:::
