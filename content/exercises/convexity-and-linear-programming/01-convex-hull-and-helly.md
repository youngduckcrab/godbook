---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-convexity
    loc: "Convex/Combination.lean:469–470 (convexHull_add) — 문제 '두 집합의 합의 볼록 껍질'의 2와 같은 진술(합의 볼록 껍질은 볼록 껍질의 합)"
added: 2026-12-22
---

:::exercise[다섯 점의 무게중심]
$\mathbb{R}^2$에서 $S = \{(0, 0), (2, 0), (3, 2), (1, 3), (0, 2)\}$라 하고, $x$를 다섯 점에 모두 계수 $\tfrac{1}{5}$을 준 볼록 결합이라 하자.

1. $x$를 구하라.
2. $x$를 $(0, 0)$, $(2, 0)$, $(1, 3)$만의 볼록 결합으로 나타내라.
3. $x$는 $S$의 어느 두 점의 볼록 결합도 아님을 보여라.
:::

:::solution
볼록 껍질과 볼록 계수는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다.

**1.** 성분마다 더하면 첫째 성분은 $\tfrac{1}{5}(0 + 2 + 3 + 1 + 0) = \tfrac{6}{5}$, 둘째 성분은 $\tfrac{1}{5}(0 + 0 + 2 + 3 + 2) = \tfrac{7}{5}$이다. 곧 $x = \bigl(\tfrac{6}{5}, \tfrac{7}{5}\bigr)$이다.

**2.** 계수를 차례로 $t_0$, $t_1$, $t_2$라 하면 조건은 $2t_1 + t_2 = \tfrac{6}{5}$, $3t_2 = \tfrac{7}{5}$, $t_0 + t_1 + t_2 = 1$이다. 둘째 식에서 $t_2 = \tfrac{7}{15}$, 첫째 식에서 $t_1 = \tfrac{1}{2}\bigl(\tfrac{18}{15} - \tfrac{7}{15}\bigr) = \tfrac{11}{30}$, 셋째 식에서 $t_0 = 1 - \tfrac{11}{30} - \tfrac{14}{30} = \tfrac{1}{6}$이다. 셋 다 $0$ 이상이므로
$$
\begin{aligned}
x &= \tfrac{1}{6}(0, 0) + \tfrac{11}{30}(2, 0) \\
&\quad + \tfrac{7}{15}(1, 3)
\end{aligned}
$$
은 볼록 결합이다. [[caratheodory-theorem-for-convex-hulls|볼록 껍질의 카라테오도리 정리]]의 (2)는 $n = 2$일 때 이렇게 세 점 이하로 쓸 수 있음을 보장한다.

**3.** $p, q \in S$이고 $0 \le t \le 1$이며 $x = (1 - t)p + tq$라 하자. $x \notin S$이므로 $p \ne q$이다($p = q$이면 $x = p$이다). $u_p = 5(p - x)$로 두면 $(1 - t)u_p + tu_q = 5\bigl((1 - t)p + tq - x\bigr) = (0, 0)$이고, 두 계수 $1 - t$, $t$ 가운데 적어도 하나는 $0$이 아니다. 두 벡터 $u = (u_1, u_2)$, $v = (v_1, v_2)$에 대하여 $D(u, v) = u_1v_2 - u_2v_1$로 두면, $(1 - t)u + tv = (0, 0)$일 때
$$
\begin{aligned}
&(1 - t)D(u, v) \\
&\quad = D\bigl((1 - t)u + tv,\ v\bigr) = 0, \\
&tD(u, v) \\
&\quad = D\bigl(u,\ (1 - t)u + tv\bigr) = 0
\end{aligned}
$$
이므로($D(v, v) = D(u, u) = 0$) $D(u, v) = 0$이다. 따라서 $D(u_p, u_q) = 0$이어야 한다. 그런데 $S$에 적은 차례로 다섯 벡터 $u_p$는
$$
\begin{aligned}
&(-6, -7),\ (4, -7),\ (9, 3), \\
&(-1, 8),\ (-6, 3)
\end{aligned}
$$
이고, 이 가운데 두 벡터의 $D$의 값은 차례로 다음과 같다.

- 첫째와 나머지: $70$, $45$, $-55$, $-60$
- 둘째와 그 뒤: $75$, $25$, $-30$
- 셋째와 그 뒤: $75$, $45$
- 넷째와 다섯째: $45$

$D(v, u) = -D(u, v)$이므로 $p \ne q$인 모든 $p, q \in S$에서 $D(u_p, u_q) \ne 0$이 되어 모순이다. 따라서 $x$는 $S$의 두 점의 볼록 결합이 아니다.
:::

:::exercise[볼록 껍질의 두 점 사이의 거리]
$n$은 자연수이고 $\mathbb{R}^n$에는 유클리드 거리를 준다.

1. $S \subseteq \mathbb{R}^n$이고 $r \ge 0$인 실수 $r$에 대하여 모든 $s, s' \in S$에서 $\lVert s - s' \rVert \le r$라 하자. 모든 $x, y \in \operatorname{conv} S$에서 $\lVert x - y \rVert \le r$임을 보여라.
2. $\mathbb{R}^2$에서 $A = \{(0, 0), (4, 0), (1, 3)\}$일 때, $x, y \in \operatorname{conv} A$에 대한 $\lVert x - y \rVert$의 최댓값을 구하라.
:::

:::solution
닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다.

**1.** 먼저 $r > 0$이라 하자. $y \in \operatorname{conv} S$를 하나 잡는다.

$s \in S$이면 가정에 의해 모든 $s' \in S$에서 $\lVert s - s' \rVert \le r$이므로 $S \subseteq C(s, r)$이다. [[convex-hull-of-compact-set|콤팩트 집합과 열린집합의 볼록 껍질]]의 (2)에 의해 $\operatorname{conv} S \subseteq C(s, r)$이므로 $\lVert s - y \rVert \le r$이다. 이것이 모든 $s \in S$에서 성립하므로 $S \subseteq C(y, r)$이다.

같은 (2)를 중심이 $y$인 공에 다시 쓰면 $\operatorname{conv} S \subseteq C(y, r)$이다. 곧 모든 $x \in \operatorname{conv} S$에서 $\lVert x - y \rVert \le r$이다.

$r = 0$이면 $S$의 두 점은 늘 같으므로 $S = \emptyset$이거나 $S$는 한 점 집합이다. [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (1)의 (ii)에 의해 두 경우 모두 $\operatorname{conv} S = S$이므로 결론이 성립한다.

**2.** 세 점 사이의 거리의 제곱은 $(0, 0)$과 $(4, 0)$ 사이가 $16$, $(0, 0)$과 $(1, 3)$ 사이가 $1 + 9 = 10$, $(4, 0)$과 $(1, 3)$ 사이가 $9 + 9 = 18$이다. 따라서 모든 $a, a' \in A$에서 $\lVert a - a' \rVert \le \sqrt{18}$이고, 1에 의해 모든 $x, y \in \operatorname{conv} A$에서 $\lVert x - y \rVert \le \sqrt{18}$이다. $x = (4, 0)$, $y = (1, 3)$은 $A \subseteq \operatorname{conv} A$의 원소이고(부분집합의 볼록 껍질의 (2)의 (i)) 등호가 된다. 최댓값은 $\sqrt{18}$이다.
:::

:::exercise[두 집합의 합의 볼록 껍질]
$V$는 벡터공간이고, $A, B \subseteq V$에 대하여 $A + B = \{a + b : a \in A,\ b \in B\}$로 쓴다. $S, S' \subseteq V$라 하자.

1. $A$와 $B$가 볼록이면 $A + B$도 볼록임을 정의로 보여라.
2. $\operatorname{conv}(S + S') = \operatorname{conv} S + \operatorname{conv} S'$임을 보여라.
3. $\mathbb{R}^2$에서 $\operatorname{conv}\{(0, 0), (2, 0), (1, 1), (3, 1)\}$이 $0 \le x_2 \le 1$이고 $0 \le x_1 - x_2 \le 2$인 $x$ 전체의 집합임을 보여라.
:::

:::solution
"볼록 껍질 (n)"은 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 번호이다.

**1.** $a, a' \in A$, $b, b' \in B$이고 $0 \le t \le 1$이면
$$
\begin{aligned}
&(1 - t)(a + b) + t(a' + b') \\
&\quad = \bigl((1 - t)a + ta'\bigr) \\
&\qquad + \bigl((1 - t)b + tb'\bigr)
\end{aligned}
$$
이다. $A$와 $B$가 볼록이므로 오른쪽의 두 괄호는 각각 $A$와 $B$의 원소이고, 합은 $A + B$의 원소이다.

**2. ($\subseteq$)** 볼록 껍질 (2)의 (i)에 의해 $S \subseteq \operatorname{conv} S$, $S' \subseteq \operatorname{conv} S'$이고 두 볼록 껍질은 볼록이다. 따라서 $S + S' \subseteq \operatorname{conv} S + \operatorname{conv} S'$이고, 1에 의해 오른쪽은 볼록이다. 볼록 껍질 (2)의 (ii)에 의해 $\operatorname{conv}(S + S') \subseteq \operatorname{conv} S + \operatorname{conv} S'$이다.

**($\supseteq$)** $P = \operatorname{conv}(S + S')$으로 두고, $v \in V$에 대하여 $S + v = \{s + v : s \in S\}$로 쓴다. $x \in \operatorname{conv} S$라 하자. $s' \in S'$이면 $S + s' \subseteq S + S'$이므로 볼록 껍질 (4)와 (2)의 (v)에 의해
$$
\begin{aligned}
x + s' &\in \operatorname{conv}(S + s') \subseteq P
\end{aligned}
$$
이다. 곧 $S' + x \subseteq P$이다. $P$는 볼록이므로 볼록 껍질 (2)의 (ii)에 의해 $\operatorname{conv}(S' + x) \subseteq P$이고, 볼록 껍질 (4)에 의해 모든 $y \in \operatorname{conv} S'$에서 $y + x \in \operatorname{conv}(S' + x)$이다. 따라서 $x + y \in P$이다.

$S$나 $S'$이 공집합이면 $\operatorname{conv} \emptyset = \emptyset$이어서(볼록 껍질 (1)의 (ii)) 양쪽이 모두 공집합이고, 위의 논법도 그대로 맞는다.

**3.** $S = \{(0, 0), (2, 0)\}$, $S' = \{(0, 0), (1, 1)\}$로 두면 $S + S'$은 주어진 네 점의 집합이다. 볼록 껍질 (1)의 (ii)에 의해 $\operatorname{conv} S$는 $0 \le s \le 1$인 $(2s, 0)$ 전체, $\operatorname{conv} S'$은 $0 \le t \le 1$인 $(t, t)$ 전체의 집합이다. 2에 의해 구하는 볼록 껍질은 $0 \le s \le 1$, $0 \le t \le 1$인 $(2s + t, t)$ 전체의 집합이다. $x = (2s + t, t)$인 것은 정확히 $t = x_2$이고 $s = \tfrac{1}{2}(x_1 - x_2)$일 때이므로, $x$가 이 집합에 드는 것은 정확히 $0 \le x_2 \le 1$이고 $0 \le x_1 - x_2 \le 2$일 때이다.
:::

:::exercise[ℝ³ 의 다섯 점의 라돈 분할]
$\mathbb{R}^3$에서 $o = 0_{\mathbb{R}^3}$, $e_1, e_2, e_3$은 표준기저, $q = (1, 1, 1)$이고 $X = \{o, e_1, e_2, e_3, q\}$라 하자.

1. $X = X_1 \cup X_2$, $X_1 \cap X_2 = \emptyset$이고 $\operatorname{conv} X_1 \cap \operatorname{conv} X_2 \ne \emptyset$인 $X_1$, $X_2$를 하나 찾고, 두 볼록 껍질의 공통점을 하나 구하라.
2. 그런 $X_1$, $X_2$는 차례를 바꾸는 것 말고는 1의 것뿐이고, 공통점도 1의 것뿐임을 보여라.
:::

:::solution
**1.** $X_1 = \{e_1, e_2, e_3\}$, $X_2 = \{o, q\}$로 둔다. 점 $z = \bigl(\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3}\bigr)$은
$$
\begin{aligned}
z &= \tfrac{1}{3}e_1 + \tfrac{1}{3}e_2 + \tfrac{1}{3}e_3 \\
&= \tfrac{2}{3}o + \tfrac{1}{3}q
\end{aligned}
$$
이므로 두 볼록 껍질에 모두 든다. $X$의 원소는 $5 = 3 + 2$개이므로 이런 분할이 있다는 것은 [[radon-theorem|라돈의 정리]]의 (2)에서도 나온다.

**2.** $X_1$, $X_2$가 1의 조건을 만족하고 $y$가 두 볼록 껍질의 공통점이라 하자. $\operatorname{conv} \emptyset = \emptyset$이므로 $X_1$과 $X_2$는 공집합이 아니고, [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (1)의 (i)에 의해 $X_1$ 위의 볼록 계수 $t$와 $X_2$ 위의 볼록 계수 $t'$이 있어 $y = \sum_{a \in X_1} t(a)\,a = \sum_{a \in X_2} t'(a)\,a$이다. $a \in X_1$에서 $c(a) = t(a)$, $a \in X_2$에서 $c(a) = -t'(a)$로 두면
$$
\begin{aligned}
&\sum_{a \in X} c(a) = 1 - 1 = 0, \\
&\sum_{a \in X} c(a)\,a = y - y = 0_{\mathbb{R}^3}
\end{aligned}
$$
이다. 둘째 식의 $k$번째 성분은 $c(e_k) + c(q) = 0$이므로 $c(e_1) = c(e_2) = c(e_3) = -c(q)$이고, 첫째 식에서 $c(o) = 3c(q) - c(q) = 2c(q)$이다.

$c(q) = 0$이면 $c$의 값이 모두 $0$이 되어 $\sum_{a \in X_1} t(a) = 1$과 어긋난다. 따라서 $c(q) \ne 0$이고, $c$의 값은 어느 것도 $0$이 아니며 $c(o)$, $c(q)$는 같은 부호, $c(e_1)$, $c(e_2)$, $c(e_3)$은 그 반대 부호이다. $X_1$에서 $c \ge 0$이고 $X_2$에서 $c \le 0$이므로, $X_1$은 $c$의 값이 양수인 점 전체, $X_2$는 음수인 점 전체이다. 곧 $X_1$, $X_2$는 차례를 바꾸는 것 말고는 $\{e_1, e_2, e_3\}$과 $\{o, q\}$이다.

이때 $e_1$, $e_2$, $e_3$에서의 볼록 계수는 모두 $|c(q)|$이고 합이 $1$이므로 $|c(q)| = \tfrac{1}{3}$이다. 따라서 $y = \tfrac{1}{3}(e_1 + e_2 + e_3) = z$이다.
:::

:::exercise[공간을 덮는 집합 가운데 몇 개로 덮기]
$n$, $m$은 자연수이고 $G_1, \dots, G_m \subseteq \mathbb{R}^n$이라 하자. 모든 $i$에서 여집합 $\mathbb{R}^n - G_i$가 볼록이고 $G_1 \cup \cdots \cup G_m = \mathbb{R}^n$이라 하자.

1. $G_1, \dots, G_m$ 가운데 $n + 1$개 이하를 골라 그 합집합이 $\mathbb{R}^n$이 되게 할 수 있음을 보여라.
2. $\mathbb{R}^2$에서
   $$
   \begin{aligned}
   G_1 &= \{x : x_1 \le 0\}, \\
   G_2 &= \{x : x_2 \le 0\}, \\
   G_3 &= \{x : x_1 + x_2 \ge 0\}
   \end{aligned}
   $$
   은 1의 가정을 만족하지만, 이 가운데 두 개의 합집합은 $\mathbb{R}^2$가 아님을 보여라.
:::

:::solution
**1.** $m \le n + 1$이면 모두 고르면 된다. $m \ge n + 2$라 하고 $I = \{1, \dots, m\}$, $K_i = \mathbb{R}^n - G_i$로 둔다. 결론이 거짓이라 하자. 그러면 $|J| = n + 1$인 모든 $J \subseteq I$에 대하여, $i \in J$인 $G_i$들의 합집합은 $\mathbb{R}^n$이 아니다. 곧 모든 $i \in J$에서 $x \notin G_i$, 다시 말해 $x \in K_i$인 $x \in \mathbb{R}^n$이 있다. $K_i$는 모두 볼록이고 $|I| \ge n + 1$이므로 [[helly-theorem|헬리의 정리]]의 (1)에 의해 모든 $i \in I$에서 $x \in K_i$인 $x \in \mathbb{R}^n$이 있다. 이 $x$는 어느 $G_i$에도 들지 않으므로 $G_1 \cup \cdots \cup G_m = \mathbb{R}^n$과 어긋난다.

**2. 여집합은 볼록이다.** 세 여집합은 차례로 $x_1 > 0$, $x_2 > 0$, $-x_1 - x_2 > 0$인 $x$ 전체의 집합이다. 셋 다 선형사상 $\mathbb{R}^2 \to \mathbb{R}$(값은 $x_1$, $x_2$, $-x_1 - x_2$)에 의한 $\{t \in \mathbb{R} : t > 0\}$의 역상이다. $\{t : t > 0\}$은 [[convex-set|볼록집합]]의 (4)에 의해 볼록이므로(그 조건 (b)가 성립한다), 같은 항목의 (2)의 (iii)에 의해 역상도 볼록이다.

**합집합은 $\mathbb{R}^2$이다.** $x \notin G_1$이고 $x \notin G_2$이면 $x_1 > 0$이고 $x_2 > 0$이므로 $x_1 + x_2 > 0$, 곧 $x \in G_3$이다.

**두 개로는 안 된다.** $(1, 1)$은 $G_1$에도 $G_2$에도 들지 않는다. $(1, -2)$는 첫째 성분이 양수이고 성분의 합이 $-1$이므로 $G_1$에도 $G_3$에도 들지 않는다. $(-2, 1)$은 둘째 성분이 양수이고 성분의 합이 $-1$이므로 $G_2$에도 $G_3$에도 들지 않는다. 따라서 $n = 2$일 때 1의 $n + 1$을 $n$으로 줄일 수 없다.
:::

:::exercise[볼록 대신 연결이라고 가정하면]
$\mathbb{R}^2$에서 $v_1 = (0, 0)$, $v_2 = (1, 0)$, $v_3 = (1, 1)$, $v_4 = (0, 1)$이라 하고, $L_{ij}$를 $v_i$와 $v_j$를 잇는 선분이라 하자.
$$
\begin{aligned}
K_1 &= L_{23} \cup L_{34}, & K_2 &= L_{34} \cup L_{41}, \\
K_3 &= L_{41} \cup L_{12}, & K_4 &= L_{12} \cup L_{23}
\end{aligned}
$$
으로 둔다.

1. $K_1, \dots, K_4$는 모두 $\mathbb{R}^2$의 콤팩트 연결 부분집합이고, 이 가운데 어느 세 개도 공통점을 가짐을 보여라.
2. 네 집합 모두의 공통점은 없음을 보여라. [[helly-theorem|헬리의 정리]]의 가정 가운데 무엇이 성립하지 않는가?
3. 네 집합 $\operatorname{conv} K_1, \dots, \operatorname{conv} K_4$ 모두의 공통점을 모두 구하라.
:::

:::solution
**1.** 선분 $L_{ij}$는 $\operatorname{conv}\{v_i, v_j\}$이므로([[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (1)의 (ii)) 볼록이고, [[geometric-simplex|기하적 단체]]의 (5)에 의해 콤팩트이며, [[convex-set|볼록집합]]의 (5)에 의해 연결이다. $K_i$는 이런 선분 두 개의 합집합이고 두 선분은 끝점 하나를 함께 갖는다. 그러므로 [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (2)에 의해 연결이다. 또 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 두 선분은 닫힌집합이고 유계이므로, 합집합도 닫힌집합([[closed-set]]의 (3))이고 유계이며, 다시 (3)에 의해 콤팩트이다.

각 $v_l$은 $v_l$을 끝점으로 하는 두 선분에 들고, $i \ne l$이면 $K_i$는 그 가운데 적어도 하나를 품는다. 실제로 $v_4$는 $L_{34}$와 $L_{41}$의 끝점이고 $K_1$, $K_2$, $K_3$은 이 가운데 하나를 품는다. $v_1$($L_{41}$, $L_{12}$)과 $K_2$, $K_3$, $K_4$, $v_2$($L_{12}$, $L_{23}$)와 $K_1$, $K_3$, $K_4$, $v_3$($L_{23}$, $L_{34}$)과 $K_1$, $K_2$, $K_4$도 같다. 따라서 $K_l$을 뺀 세 집합은 $v_l$을 공통점으로 갖는다.

**2.** $L_{23}$의 점은 $x_1 = 1$, $L_{34}$의 점은 $x_2 = 1$, $L_{41}$의 점은 $x_1 = 0$, $L_{12}$의 점은 $x_2 = 0$을 만족한다. $x$가 네 집합의 공통점이라 하자. $x \in K_1$이므로 $x_1 = 1$이거나 $x_2 = 1$이고, $x \in K_3$이므로 $x_1 = 0$이거나 $x_2 = 0$이다. 따라서 $x = (1, 0)$이거나 $x = (0, 1)$이다. $x \in K_2$이면 $x_2 = 1$이거나 $x_1 = 0$이어야 하므로 $x \ne (1, 0)$이고, $x \in K_4$이면 $x_2 = 0$이거나 $x_1 = 1$이어야 하므로 $x \ne (0, 1)$이다. 모순이므로 공통점은 없다.

$n = 2$이고 집합이 $4 \ge n + 1$개이며 어느 세 개도 만나므로, 헬리의 정리의 가정 가운데 성립하지 않는 것은 볼록이라는 가정이다. 네 집합은 어느 것도 볼록이 아니다. $v_2, v_4 \in K_1 \cap K_3$이고 $v_1, v_3 \in K_2 \cap K_4$인데, 두 경우 모두 두 점의 중점은 $\bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$이고, 이 점은 성분이 $0$도 $1$도 아니므로 어느 $K_i$에도 들지 않는다.

**3.** $m = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$은 네 볼록 껍질에 모두 든다. 바로 위에서 본 대로 각 $K_i$는 중점이 $m$인 두 점을 원소로 갖고, $\operatorname{conv} K_i$는 $K_i$를 품는 볼록집합이기 때문이다.

거꾸로 $x$가 네 볼록 껍질의 공통점이라 하자. $K_1$의 점은 $x_1 = 1$, $x_2 \ge 0$이거나 $x_2 = 1$, $x_1 \ge 0$이므로 $x_1 + x_2 \ge 1$을 만족한다. 같은 방식으로 $K_3$의 점은 $x_1 + x_2 \le 1$을, $K_2$의 점은 $x_1 \le x_2$를($x_2 = 1$이고 $x_1 \le 1$이거나, $x_1 = 0$이고 $x_2 \ge 0$이다), $K_4$의 점은 $x_2 \le x_1$을 만족한다. 이 네 부등식을 만족하는 점 전체의 집합은 각각 선형사상 $\mathbb{R}^2 \to \mathbb{R}$에 의한 볼록집합 $\{t : t \ge 1\}$, $\{t : t \le 1\}$, $\{t : t \le 0\}$의 역상이므로 볼록집합의 (2)의 (iii)과 (4)에 의해 볼록이다. 따라서 부분집합의 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} K_i$의 점도 각각 같은 부등식을 만족한다. 그러므로 $x_1 + x_2 = 1$이고 $x_1 = x_2$, 곧 $x = m$이다.

공통점은 $m$ 하나이다. 볼록 껍질로 바꾼 네 집합에는 헬리의 정리를 쓸 수 있으므로 공통점이 있다는 것은 계산하지 않아도 알 수 있다.
:::
