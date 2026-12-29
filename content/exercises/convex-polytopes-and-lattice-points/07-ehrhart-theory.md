---
written_by: Claude
status: reviewed
sources:
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "Example 2.8, 8쪽 — 문제 '밑면이 정사각형인 각뿔'과 같은 발상(정육면체 위의 각뿔에서 늘린 각뿔의 격자점을 높이마다의 정육면체의 격자점으로 나누어 센다)"
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "Example 2.7, 7–8쪽 — 문제 '두 배까지 세어서는 모르는 부피'의 T_2 와 같은 다포체(e_1, …, e_d 와 −(e_1 + ⋯ + e_d) 의 볼록 껍질. h*-다항식이 1 + x + ⋯ + x^d 이다)"
added: 2026-12-29
---

:::exercise[평면에서 나오는 h*-벡터]
1. $k \ge 0$이 정수일 때 삼각형 $P_k = \operatorname{conv}\{(0, 0), (k + 1, 0), (0, 1)\}$의 h\*-벡터가 $(1, k, 0)$임을 보여라.
2. $k \ge 1$이면 h\*-벡터가 $(1, 0, k)$인 $2$차원 격자 다포체 $P \subseteq \mathbb{R}^2$는 없음을 보여라.
:::

:::solution
**1.** $P_k$는 꼭짓점이 $a = (0, 0)$, $b = (k + 1, 0)$, $c = (0, 1)$인 격자삼각형이고, 첫째 열이 $b - a$, 둘째 열이 $c - a$인 행렬의 행렬식은 $k + 1$이다. [[primitive-lattice-triangle|빈 격자삼각형]]의 (2)에 의해 $\operatorname{vol}(P_k) = \frac{k + 1}{2}$이다.

$P_k$의 점 $(x, y)$는 $0 \le y \le 1$이고 $0 \le x \le (k + 1)(1 - y)$를 만족한다(빈 격자삼각형의 (1)). $y = 0$인 격자점은 $x = 0, 1, \dots, k + 1$의 $k + 2$개이고 $y = 1$인 격자점은 $(0, 1)$ 하나이므로 $L_{P_k}(1) = k + 3$이다. [[h-star-vector|h*-벡터]]의 (1)에 의해
$$
h^*_1(P_k) = (k + 3) - 2 - 1 = k
$$
이다. [[ehrhart-theorem|에르하르트의 정리]]의 (2)에 의해 $h^*_0(P_k) = 1$이고, [[counting-and-volume|격자점의 개수와 부피]]의 (3)에 의해 h\*-벡터의 합은 $2! \operatorname{vol}(P_k) = k + 1$이다. 따라서 $h^*_2(P_k) = (k + 1) - 1 - k = 0$이다.

**2.** $h^*(P) = (1, 0, k)$라 하자. h\*-벡터의 (1)에 의해 $L_P(1) = h^*_1(P) + 3 = 3$이다. [[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]]의 (6)에 의해 $P$는 볼록 격자다각형이고, 꼭짓점은 셋 이상이며 모두 $P$의 격자점이다([[polytopes-in-the-plane|볼록다각형]]의 (1)의 (ii)). 따라서 $P$의 꼭짓점은 정확히 셋이고 $P$의 격자점은 이 세 꼭짓점뿐이다. 곧 $P$는 빈 격자삼각형이다. 빈 격자삼각형의 (3)에 의해 $\operatorname{vol}(P) = \frac{1}{2}$이고, 격자점의 개수와 부피의 (3)에 의해 $1 + 0 + k = 2 \cdot \frac{1}{2} = 1$이다. 그러므로 $k = 0$이다.

$3$차원에서는 사정이 다르다. [[ehrhart-examples|에르하르트 다항식의 예]]의 (4)에 의해 자연수 $r$마다 h\*-벡터가 $(1, 0, r - 1, 0)$인 사면체가 있다.
:::

:::exercise[밑면이 정사각형인 각뿔]
$\mathbb{R}^3$에서
$$
\begin{aligned}
P = \operatorname{conv}\{&(0,0,0), (2,0,0), \\
&(0,2,0), (2,2,0), \\
&(0,0,1)\}
\end{aligned}
$$
이라 하자.

1. $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &L_P(n) \\
   &= \frac{(n + 1)(2n + 1)(2n + 3)}{3}
   \end{aligned}
   $$
   임을 보여라.
2. $h^*(P)$와 $\operatorname{vol}(P)$를 구하라.
:::

:::solution
**1.** *부등식.* 처음 네 점의 볼록 껍질은 $0 \le x \le 2$, $0 \le y \le 2$인 $(x, y, 0)$ 전체의 집합 $Q$이다. 오른쪽 집합은 네 점을 품는 볼록집합이고, 거꾸로 $s = \frac{x}{2}$, $t = \frac{y}{2}$로 두면 $(x, y, 0)$은 네 점을 차례로 $(1 - s)(1 - t)$, $s(1 - t)$, $(1 - s)t$, $st$를 계수로 하여 더한 볼록 결합이다. [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (5)에 의해 $P$는 $(x, y, 0) \in Q$와 $0 \le \lambda \le 1$에 대한 $(1 - \lambda)(x, y, 0) + \lambda(0, 0, 1)$ 전체의 집합이다. 곧 $P$는 $0 \le z \le 1$이고 $x$, $y$가 모두 $0$ 이상 $2(1 - z)$ 이하인 $(x, y, z)$ 전체의 집합이다.

*세기.* $n$이 자연수이면 $nP$는 $0 \le z \le n$이고 $x$, $y$가 모두 $0$ 이상 $2(n - z)$ 이하인 점 전체의 집합이다. 정수 $z$를 정하면 $x$와 $y$는 각각 $2(n - z) + 1$개의 정수값을 가지므로, $j = n - z$로 두면
$$
L_P(n) = \sum_{j=0}^{n} (2j + 1)^2
$$
이다. $n = 0$이면 $L_P(0) = 1$이고 이 식의 오른쪽도 $1$이다.

*닫힌 꼴.* 문제의 오른쪽을 $f(n)$이라 하자. $f(0) = 1$이고, $n \ge 1$이면
$$
\begin{aligned}
&f(n) - f(n - 1) \\
&= \frac{2n + 1}{3}\bigl((n + 1)(2n + 3) \\
&\qquad\qquad\quad - n(2n - 1)\bigr) \\
&= \frac{2n + 1}{3}(6n + 3) = (2n + 1)^2
\end{aligned}
$$
이다. $L_P(n) - L_P(n - 1)$도 $(2n + 1)^2$이고 $L_P(0) = f(0)$이므로 귀납법으로 $L_P(n) = f(n)$이다.

**2.** 극점은 다섯 점 가운데 있으므로 $P$는 격자 다포체이다([[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]]의 (1)의 (i)). $P$는 $(0,0,0)$, $(2,0,0)$, $(0,2,0)$, $(0,0,1)$의 볼록 껍질을 품고, 이 네 점으로 만든 행렬의 행렬식은 $4 \ne 0$이므로 그 볼록 껍질의 차원은 $3$이다([[volume-of-a-simplex|단체의 부피]]의 (2)). 따라서 $\dim P = 3$이다([[direction-space-of-a-convex-set|볼록집합의 방향공간과 차원]]의 (2)의 (i)).

1에 의해 $L_P(0), L_P(1), L_P(2), L_P(3)$은 차례로 $1$, $10$, $35$, $84$이다. [[h-star-vector|h*-벡터]]의 (3)에 $d = 3$을 넣으면
$$
\begin{aligned}
h^*_0 &= 1, \\
h^*_1 &= 10 - 4 = 6, \\
h^*_2 &= 35 - 4 \cdot 10 + 6 = 1, \\
h^*_3 &= 84 - 4 \cdot 35 + 6 \cdot 10 - 4 = 0
\end{aligned}
$$
이므로 $h^*(P) = (1, 6, 1, 0)$이다. [[counting-and-volume|격자점의 개수와 부피]]의 (3)에 의해
$$
\operatorname{vol}(P) = \frac{1 + 6 + 1 + 0}{3!} = \frac{4}{3}
$$
이다. 밑넓이 $4$와 높이 $1$의 곱의 $\frac{1}{3}$이다.
:::

:::exercise[두 배까지 세어서는 모르는 부피]
1. $P \subseteq \mathbb{R}^3$이 $3$차원 격자 다포체이면
   $$
   \begin{aligned}
   &6\operatorname{vol}(P) \\
   &\quad = L_P(3) - 3L_P(2) \\
   &\qquad\quad + 3L_P(1) - 1
   \end{aligned}
   $$
   임을 보여라.
2. 두 사면체
   $$
   \begin{aligned}
   T_1 = \operatorname{conv}\{&0, (1, 2, 0), \\
   &(2, 1, 0), e_3\}, \\
   T_2 = \operatorname{conv}\{&(-1, -1, -1), \\
   &e_1, e_2, e_3\}
   \end{aligned}
   $$
   의 h\*-벡터를 구하라.
3. $3$차원 격자 다포체의 부피를 $L_P(1)$과 $L_P(2)$만으로 나타내는 공식은 없음을 보여라.
:::

:::solution
**1.** [[h-star-vector|h*-벡터]]의 (3)에 $d = 3$을 넣고 $L_P(0) = 1$을 쓰면
$$
\begin{aligned}
h^*_0 &= 1, \\
h^*_1 &= L_P(1) - 4, \\
h^*_2 &= L_P(2) - 4L_P(1) + 6, \\
h^*_3 &= L_P(3) - 4L_P(2) + 6L_P(1) - 4
\end{aligned}
$$
이다. 더하면 $L_P(3) - 3L_P(2) + 3L_P(1) - 1$이고, [[counting-and-volume|격자점의 개수와 부피]]의 (3)에 의해 이 합은 $3! \operatorname{vol}(P)$이다.

**2.** 두 경우 모두 첫 점에서 다른 세 점으로 가는 벡터를 열로 하는 행렬의 행렬식이 $0$이 아니다. $T_1$에서는 $-3$이고, $T_2$에서는 열이 $(2, 1, 1)$, $(1, 2, 1)$, $(1, 1, 2)$이고 행렬식이 $4$이다. 따라서 $T_1$과 $T_2$는 $3$차원 기하적 단체이고([[volume-of-a-simplex|단체의 부피]]의 (2)), 적은 네 점이 그 극점이다([[extreme-point|볼록집합의 극점]]의 (5)의 (iii)). h\*-벡터의 (5)를 써서, 모든 계수가 $0$ 이상이고 $1$보다 작은 $\sum_j \lambda_j (v_j, 1)$ 가운데 격자점인 것을 높이 $\sum_j \lambda_j$마다 센다. 극점은 적은 순서대로 $v_0, v_1, v_2, v_3$이라 한다.

*$T_1$.* 격자점이라는 조건은 $\lambda_1 + 2\lambda_2$, $2\lambda_1 + \lambda_2$, $\lambda_3$, $\lambda_0 + \lambda_1 + \lambda_2 + \lambda_3$이 모두 정수라는 것이다. $0 \le \lambda_3 < 1$이므로 $\lambda_3 = 0$이다. $3\lambda_1 = 2(2\lambda_1 + \lambda_2) - (\lambda_1 + 2\lambda_2)$는 정수이므로 $\lambda_1$은 $0$, $\frac13$, $\frac23$ 가운데 하나이고, $\lambda_2$는 $-2\lambda_1$과 정수만큼 다르므로 $\lambda_1$에 따라 차례로 $0$, $\frac13$, $\frac23$이다. $\lambda_0$은 $-(\lambda_1 + \lambda_2)$와 정수만큼 다르므로 차례로 $0$, $\frac13$, $\frac23$이다. 거꾸로 이 세 경우는 모두 조건을 만족하고, 높이는 차례로 $0$, $1$, $2$이다. 따라서 $h^*(T_1) = (1, 1, 1, 0)$이다.

*$T_2$.* 격자점이라는 조건은 $\lambda_1 - \lambda_0$, $\lambda_2 - \lambda_0$, $\lambda_3 - \lambda_0$과 $\lambda_0 + \lambda_1 + \lambda_2 + \lambda_3$이 모두 정수라는 것이다. 계수가 모두 $0$ 이상이고 $1$보다 작으므로 앞의 세 조건은 네 계수가 모두 같다는 것이다. 그 값을 $\lambda$라 하면 $4\lambda$가 정수이므로 $\lambda = 0, \frac14, \frac12, \frac34$이고, 네 경우 모두 조건을 만족하며 높이 $4\lambda$는 차례로 $0$, $1$, $2$, $3$이다. 따라서 $h^*(T_2) = (1, 1, 1, 1)$이다.

**3.** [[ehrhart-theorem|에르하르트의 정리]]의 (2)에 의해 $d = 3$이면
$$
\begin{aligned}
L_P(1) &= C(4, 3) + h^*_1 = 4 + h^*_1, \\
L_P(2) &= C(5, 3) + h^*_1 C(4, 3) + h^*_2 \\
&= 10 + 4h^*_1 + h^*_2
\end{aligned}
$$
이다. $T_1$과 $T_2$는 $h^*_1$과 $h^*_2$가 같으므로 둘 다 $L(1) = 5$, $L(2) = 15$이다. 그러나 격자점의 개수와 부피의 (3)에 의해 부피는 $\frac{3}{6} = \frac12$과 $\frac46 = \frac23$으로 다르다. 부피가 $L_P(1)$과 $L_P(2)$의 함수라면 두 부피가 같아야 하므로 그런 공식은 없다. $L(3)$은 1에 의해 차례로 $3 + 45 - 15 + 1 = 34$와 $4 + 45 - 15 + 1 = 35$이다.
:::

:::exercise[곱다포체의 에르하르트 다항식]
$P \subseteq \mathbb{R}^M$과 $Q \subseteq \mathbb{R}^N$이 격자 다포체일 때
$$
P \times Q = \{x \frown y : x \in P,\ y \in Q\}
$$
를 $\mathbb{R}^{M+N}$의 부분집합으로 본다. $x \frown y$는 이어 붙인 벡터이다.

1. $P \times Q$는 격자 다포체이고, $0$ 이상인 모든 정수 $n$에서 $L_{P \times Q}(n) = L_P(n)\,L_Q(n)$임을 보여라.
2. $\dim(P \times Q) = \dim P + \dim Q$임을 에르하르트 다항식으로 보여라. 또 $\dim P = M$이고 $\dim Q = N$이면 $\operatorname{vol}(P \times Q) = \operatorname{vol}(P)\operatorname{vol}(Q)$임을 보여라.
3. $\Delta_2 = \operatorname{conv}\{0, e_1, e_2\} \subseteq \mathbb{R}^2$일 때 $h^*(\Delta_2 \times \Delta_2)$를 구하라.
:::

:::solution
**1.** $S = \operatorname{ext} P$, $T = \operatorname{ext} Q$로 두고 $U = \{v \frown w : v \in S,\ w \in T\}$라 하자. $U$는 격자점으로 된 공집합이 아닌 유한집합이다. $\operatorname{conv} U = P \times Q$임을 보이자.

[[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (ii)에 의해 $(1 - t)(x \frown y) + t(x' \frown y')$은 $(1 - t)x + tx'$과 $(1 - t)y + ty'$을 이어 붙인 벡터이다. $P$와 $Q$가 볼록이므로 $P \times Q$도 볼록이고, $U$를 품으므로 $\operatorname{conv} U \subseteq P \times Q$이다. 거꾸로 $x \in P$, $y \in Q$이면 $x = \sum_{v \in S} s(v)\,v$, $y = \sum_{w \in T} t(w)\,w$인 볼록 계수 $s$, $t$가 있다([[polytope|다포체]]의 (1)의 (ii)). $s(v)t(w)$는 모두 $0$ 이상이고 그 합은 $1$이며, 같은 항목의 (4)의 (ii)에 의해
$$
\sum_{v \in S} \sum_{w \in T} s(v)t(w)\,(v \frown w) = x \frown y
$$
이다. 따라서 $x \frown y \in \operatorname{conv} U$이다. [[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]]의 (1)의 (i)에 의해 $P \times Q = \operatorname{conv} U$는 격자 다포체이다.

$n$이 자연수이면 $n(x \frown y) = (nx) \frown (ny)$이므로 $n(P \times Q) = nP \times nQ$이고, $x \frown y$가 격자점인 것은 정확히 $x$와 $y$가 모두 격자점일 때이다. 이어 붙이기는 전단사이므로(같은 항목의 (4)의 (i)), $n(P \times Q)$의 격자점은 $nP$의 격자점 하나와 $nQ$의 격자점 하나를 고르는 방법과 하나씩 짝지어진다. 앞의 것이 $L_P(n)$개이고 그 하나마다 뒤의 것이 $L_Q(n)$개이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $L_{P \times Q}(n) = L_P(n)\,L_Q(n)$이다. $n = 0$이면 양쪽이 모두 $1$이다.

**2.** 1에 의해 다항함수 $\operatorname{ehr}_P \operatorname{ehr}_Q$는 $0$ 이상인 모든 정수 $n$에서 $L_{P \times Q}(n)$과 같다. [[ehrhart-theorem|에르하르트의 정리]]의 (4)에 의해 이런 다항함수는 하나뿐이므로 $\operatorname{ehr}_{P \times Q} = \operatorname{ehr}_P \operatorname{ehr}_Q$이다. 같은 정리의 (4)에 의해 세 다항함수의 차수는 차례로 $\dim(P \times Q)$, $\dim P$, $\dim Q$이고, [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (5)에 의해 곱의 차수는 차수의 합이며 곱의 최고차계수는 최고차계수의 곱이다. 따라서 $\dim(P \times Q) = \dim P + \dim Q$이다.

$\dim P = M$, $\dim Q = N$이면 $\dim(P \times Q) = M + N$이다. [[counting-and-volume|격자점의 개수와 부피]]의 (3)에 의해 세 다항함수의 최고차계수는 모두 부피이므로 $\operatorname{vol}(P \times Q) = \operatorname{vol}(P)\operatorname{vol}(Q)$이다.

**3.** [[ehrhart-examples|에르하르트 다항식의 예]]의 (2)에 의해 $L_{\Delta_2}(n) = C(n + 2, 2)$이고 $\Delta_2$의 차원은 $2$이다. 1과 2에 의해 $\Delta_2 \times \Delta_2$는 $4$차원이고 $n = 0, 1, 2, 3, 4$에서 격자점의 수는 $1$, $3$, $6$, $10$, $15$의 제곱인 $1$, $9$, $36$, $100$, $225$이다. [[h-star-vector|h*-벡터]]의 (3)에 $d = 4$를 넣으면
$$
\begin{aligned}
h^*_0 &= 1, \\
h^*_1 &= 9 - 5 = 4, \\
h^*_2 &= 36 - 5 \cdot 9 + 10 = 1, \\
h^*_3 &= 100 - 5 \cdot 36 \\
&\qquad + 10 \cdot 9 - 10 = 0, \\
h^*_4 &= 225 - 5 \cdot 100 + 10 \cdot 36 \\
&\qquad - 10 \cdot 9 + 5 = 0
\end{aligned}
$$
이다. 곧 $h^*(\Delta_2 \times \Delta_2) = (1, 4, 1, 0, 0)$이다. 합 $6$은 $4!\operatorname{vol}(\Delta_2)^2 = 24 \cdot \frac14$과 맞는다.
:::

:::exercise[사차원의 리브 단체]
$r$은 자연수이고 $u = (1, 1, 1, r) \in \mathbb{R}^4$,
$$
S_r = \operatorname{conv}\{0, e_1, e_2, e_3, u\}
$$
라 하자.

1. $S_r$이 $4$차원 기하적 단체임을 보이고 부피를 구하라.
2. $f = \bigl\lfloor \frac{r}{2} \bigr\rfloor$로 두면
   $$
   h^*(S_r) = (1, 0, f, r - 1 - f, 0)
   $$
   임을 보여라.
3. $S_r$의 격자점은 $r$에 상관없이 꼭짓점 다섯 개뿐임을 보이고, $L_{S_r}(1)$과 $L_{S_r}(2)$가 같지만 부피가 다른 두 단체를 $S_r$ 가운데에서 찾아라.
:::

:::solution
**1.** 열이 차례로 $e_1$, $e_2$, $e_3$, $u$인 행렬은 대각선 아래의 성분이 모두 $0$이고 대각성분이 $1, 1, 1, r$이므로 행렬식이 $r$이다. $r \ne 0$이므로 [[volume-of-a-simplex|단체의 부피]]의 (2)에 의해 $S_r$은 $4$차원 기하적 단체이고, (1)에 의해 $\operatorname{vol}(S_r) = \frac{r}{4!} = \frac{r}{24}$이다.

**2.** [[extreme-point|볼록집합의 극점]]의 (5)의 (iii)에 의해 $S_r$의 극점은 적은 다섯 점이다. [[h-star-vector|h*-벡터]]의 (5)에 따라, $0$ 이상이고 $1$보다 작은 $\lambda_0, \dots, \lambda_4$로 만든 점
$$
\begin{aligned}
&\lambda_0(0, 1) + \lambda_1(e_1, 1) + \lambda_2(e_2, 1) \\
&\quad + \lambda_3(e_3, 1) + \lambda_4(u, 1)
\end{aligned}
$$
가운데 격자점인 것을 높이 $\lambda_0 + \cdots + \lambda_4$마다 센다. 격자점이라는 조건은 $\lambda_1 + \lambda_4$, $\lambda_2 + \lambda_4$, $\lambda_3 + \lambda_4$, $r\lambda_4$와 높이가 모두 정수라는 것이다.

$j = r\lambda_4$로 두면 $j$는 $0 \le j \le r - 1$인 정수이다. $j$를 정하면 나머지 계수는 $0$ 이상이고 $1$보다 작다는 조건 때문에 하나로 정해진다.

- $j = 0$이면 $\lambda_1 = \lambda_2 = \lambda_3 = \lambda_4 = 0$이고, 높이 $\lambda_0$이 정수이므로 $\lambda_0 = 0$이다. 높이는 $0$이다.
- $1 \le j \le r - 1$이면 $\lambda_1 = \lambda_2 = \lambda_3 = 1 - \frac{j}{r}$이다. 이 셋과 $\lambda_4 = \frac{j}{r}$의 합은 $3 - \frac{2j}{r}$이므로, 높이는 $3 - \frac{2j}{r}$ 이상인 가장 작은 정수이다. $0 < \frac{2j}{r} < 2$이므로 $2j \ge r$이면 높이는 $2$이고 $2j < r$이면 높이는 $3$이다.

$1 \le j \le r - 1$ 가운데 $2j \ge r$인 것의 수를 센다. $i = r - j$로 두면 조건은 $1 \le i \le r - 1$이고 $2i \le r$, 곧 $i \le \frac{r}{2}$이다. $r \ge 2$이면 $\frac{r}{2} \le r - 1$이므로 이런 $i$는 $1$부터 $f$까지 $f$개이고, $r = 1$이면 $j$가 없고 $f = 0$이다. 따라서 높이가 $2$인 점은 $f$개, 높이가 $3$인 점은 $(r - 1) - f$개이다. 높이가 $1$이나 $4$인 점은 없으므로 $h^*(S_r) = (1, 0, f, r - 1 - f, 0)$이다.

**3.** h\*-벡터의 (1)에 의해 $L_{S_r}(1) = h^*_1(S_r) + 4 + 1 = 5$이고, 꼭짓점이 이미 다섯 개이므로 격자점은 꼭짓점뿐이다. [[ehrhart-theorem|에르하르트의 정리]]의 (2)에 의해
$$
\begin{aligned}
L_{S_r}(2) &= C(6, 4) + 0 \cdot C(5, 4) \\
&\qquad + f \cdot C(4, 4) \\
&= 15 + f
\end{aligned}
$$
이다($i > 2$인 항에서는 $C(6 - i, 4) = 0$이다). $r = 2$와 $r = 3$에서 모두 $f = 1$이므로 $L_{S_2}(1) = L_{S_3}(1) = 5$이고 $L_{S_2}(2) = L_{S_3}(2) = 16$이다. 그러나 부피는 $\frac{2}{24}$와 $\frac{3}{24}$으로 다르다.
:::

:::exercise[끝점이 유리수인 선분의 주기]
$p$, $q$는 $\gcd(p, q) = 1$인 자연수이고 $P = \operatorname{conv}\bigl\{0, \frac{p}{q}\bigr\} \subseteq \mathbb{R}^1$이다. $\mathbb{R}^1$의 점은 그 좌표로 쓴다.

1. $0 \le r < q$인 정수 $r$에 대하여 $a_r = \bigl\lfloor \frac{pr}{q} \bigr\rfloor$로 두자. 유리 다포체의 에르하르트 준다항식의 (2)를 $c = q$에 쓸 때 나오는 수가 $h_r = a_r + 1$, $h_{r+q} = p - 1 - a_r$임을 보여라.
2. 자연수 $c$가 $L_P$의 주기인 것은 정확히 $q \mid c$일 때임을 보여라.
3. $p = 3$, $q = 2$일 때 $h_0, h_1, h_2, h_3$을 구하고 $L_P(5)$를 두 방법으로 구하라.
:::

:::solution
**1.** $n$이 $0$ 이상인 정수이면 $L_P(n)$은 $0$ 이상 $\frac{pn}{q}$ 이하인 정수의 개수이므로
$$
L_P(n) = \Bigl\lfloor \frac{pn}{q} \Bigr\rfloor + 1
$$
이다($n = 0$이면 양쪽이 $1$이다). $qP = \operatorname{conv}\{0, p\}$는 격자 다포체이고 $\dim P = 1$이므로 $c = q$로 잡을 수 있다. $n = qk + r$($0 \le r < q$, $k \ge 0$)이면 $\frac{pn}{q} = pk + \frac{pr}{q}$이고 $pk$는 정수이므로
$$
L_P(qk + r) = pk + a_r + 1
$$
이다. 한편 $C(k + 1, 1) = k + 1$, $C(k, 1) = k$이므로
$$
\begin{aligned}
&(a_r + 1)\,C(k + 1, 1) \\
&\qquad + (p - 1 - a_r)\,C(k, 1) \\
&\quad = pk + a_r + 1
\end{aligned}
$$
이다. 곧 $h_r = a_r + 1$, $h_{r+q} = p - 1 - a_r$은 [[ehrhart-quasi-polynomial|유리 다포체의 에르하르트 준다항식]]의 (2)의 등식을 만족한다. 그런 수는 한 벌뿐이므로 이것이 구하는 수이다.

**2.** *$q \mid c$이면 주기이다.* $c = qm$이라 하자. $0 \le r < c$이고 $k \ge 0$이면
$$
\begin{aligned}
L_P(ck + r) &= \Bigl\lfloor pmk + \frac{pr}{q} \Bigr\rfloor + 1 \\
&= pmk + \Bigl\lfloor \frac{pr}{q} \Bigr\rfloor + 1
\end{aligned}
$$
이고, 이것은 $r$을 정하면 $k$의 다항함수의 값이다. 따라서 $c$는 주기이다.

*주기이면 $q \mid c$이다.* $c$가 $L_P$의 주기라 하자. 주기의 정의에서 $r = 0$을 잡으면, $0$ 이상인 모든 정수 $k$에서 $L_P(ck) = f_0(k)$인 다항함수 $f_0$이 있다. $k = qj$이면
$$
f_0(qj) = \Bigl\lfloor \frac{pcqj}{q} \Bigr\rfloor + 1 = pcj + 1
$$
이다. 따라서 $f_0$과 $x$에서의 값이 $\frac{pc}{q}x + 1$인 다항함수는 $x = 0, q, 2q, \dots$에서 모두 값이 같다. 값이 같은 점이 두 다항함수의 차수보다 많으므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)의 (ii)에 의해 두 다항함수는 같다. $x = 1$을 넣으면 $f_0(1) = \frac{pc}{q} + 1$이고, 이것은 $L_P(c)$이므로 정수이다. 곧 $q \mid pc$이다. $\gcd(q, p) = 1$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]는 정리에 의해 $q \mid c$이다.

**3.** $a_0 = 0$, $a_1 = \bigl\lfloor \frac32 \bigr\rfloor = 1$이므로 1에 의해
$$
\begin{gathered}
h_0 = 1, \quad h_1 = 2, \\
h_2 = 3 - 1 - 0 = 2, \\
h_3 = 3 - 1 - 1 = 1
\end{gathered}
$$
이다. $5 = 2 \cdot 2 + 1$이므로 $L_P(5) = h_1\,C(3, 1) + h_3\,C(2, 1) = 6 + 2 = 8$이다. 직접 세면 $0$ 이상 $\frac{15}{2}$ 이하인 정수는 $0, 1, \dots, 7$의 $8$개이다.
:::
