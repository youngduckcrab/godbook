---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[행렬로 적힌 표현을 끝까지 나누기]
$Q$의 꼭짓점이 $1, 2, 3$이고 화살표가 $a : 1 \to 2$, $b : 3 \to 2$라 하자. 체 $F$ 위의 표현 $V$를 $V_1 = V_2 = F^3$, $V_3 = F^2$과
$$
\begin{aligned}
V_a(x, y, z) &= (x + z,\ y + z,\ 0), \\
V_b(s, t) &= (s,\ s,\ t)
\end{aligned}
$$
로 정한다.

1. $V$를 직기약 표현인 부분표현의 내부 직합으로 써라.
2. $V$에서 $\mathsf{S}_1$, $\mathsf{S}_2$, $\mathsf{S}_3$의 직합 중복도를 구하라.
3. $V$의 직합인자는 동형인 것을 하나로 볼 때 모두 몇 개인가?
:::

:::solution
**1.** $V_a$의 핵은 $(1, 1, -1)$이 생성하고, $V_a$의 상은 $\{(x, y, 0)\}$, $V_b$의 상은 $\{(s, s, t)\}$이다. 두 상의 교집합은 $(1, 1, 0)$이 생성한다. 이것을 보고 다음 네 묶음을 잡는다. 적지 않은 꼭짓점에서는 $\{0\}$이다.

- $U^{(1)}$: $1$에서 $(1, 1, -1)$이 생성하는 직선
- $U^{(2)}$: $1$에서 $(1, 1, 0)$, $2$에서 $(1, 1, 0)$, $3$에서 $(1, 0)$이 생성하는 직선
- $U^{(3)}$: $1$에서 $(1, 0, 0)$, $2$에서 $(1, 0, 0)$이 생성하는 직선
- $U^{(4)}$: $2$에서 $(0, 0, 1)$, $3$에서 $(0, 1)$이 생성하는 직선

$V_a(1, 1, -1) = 0$, $V_a(1, 1, 0) = (1, 1, 0) = V_b(1, 0)$, $V_a(1, 0, 0) = (1, 0, 0)$, $V_b(0, 1) = (0, 0, 1)$이므로 넷은 모두 부분표현이다. 꼭짓점 $1$의 세 벡터 $(1, 1, -1)$, $(1, 1, 0)$, $(1, 0, 0)$, 꼭짓점 $2$의 세 벡터 $(1, 1, 0)$, $(1, 0, 0)$, $(0, 0, 1)$, 꼭짓점 $3$의 두 벡터 $(1, 0)$, $(0, 1)$은 각각 기저이므로 $V$는 $U^{(1)}, \dots, U^{(4)}$의 내부 직합이다.

$U^{(k)}$의 자기준동형은 꼭짓점마다 상수배이고, $U^{(k)}$가 $\{0\}$이 아닌 두 꼭짓점을 잇는 화살표에서는 선형사상이 동형사상이므로 그 양 끝의 상수가 같다. 따라서 $\operatorname{End}_Q(U^{(k)})$의 원소는 상수배뿐이고, [[indecomposable-module|직기약가군과 직기약 표현]]의 (6)에 의해 $U^{(k)}$는 직기약 표현이다.

**2.** $U^{(1)}, \dots, U^{(4)}$의 차원벡터는 $(1, 0, 0)$, $(1, 1, 1)$, $(1, 1, 0)$, $(0, 1, 1)$이다. $\mathsf{S}_i$의 차원벡터는 $e_i$이므로 $\mathsf{S}_1$과 동형인 것은 $U^{(1)}$뿐이고, $\mathsf{S}_2$나 $\mathsf{S}_3$과 동형인 것은 없다. [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (4)의 (ii)에 의해 $\operatorname{mult}_{\mathsf{S}_1}(V) = 1$, $\operatorname{mult}_{\mathsf{S}_2}(V) = \operatorname{mult}_{\mathsf{S}_3}(V) = 0$이다.

**3.** [[cancellation-for-direct-sums|직합의 소거]]의 (5)의 (iii)에 의해 직합인자는 모두 $U^{(k)}$ 가운데 몇 개를 골라 직합한 것과 동형이고, 거꾸로 고른 것들의 합은 직합인자이다. 네 $U^{(k)}$는 차원벡터가 서로 다르므로 어느 둘도 동형이 아니고, 고른 것이 다르면 직합 중복도가 달라 직합도 동형이 아니다. 답은 $2^4 = 16$개이다.
:::

:::exercise[원소가 두 개인 체 위의 3 × 3 행렬]
$F$의 원소가 $2$개라 하고 고리 퀴버의 $F$ 위의 표현을 생각하자.

1. 차원이 $1$, $2$, $3$인 직기약 표현은 동형인 것을 하나로 볼 때 각각 몇 개인가?
2. 차원이 $3$인 표현은 동형인 것을 하나로 볼 때 몇 개인가?
3. 그 가운데 화살표에서의 선형사상이 동형사상인 것은 몇 개인가?
:::

:::solution
**1.** [[indecomposable-modules-over-a-polynomial-ring|고리 퀴버의 직기약 표현]]의 (1)에 의해 차원이 $d$인 직기약 표현의 동형류는 $m\deg p = d$인 모닉 기약 다항식 $p$와 자연수 $m$의 쌍과 하나씩 짝지어진다. $F$ 위의 기약 다항식을 찾자. 차수가 $1$인 것은 $X$, $X + 1$이다. 차수가 $2$나 $3$인 다항식이 기약이 아니면 일차식의 배수이므로, 기약인 것은 정확히 $0$과 $1$을 근으로 갖지 않는 것이다. 곧 상수항이 $1$이고 계수의 합이 $1$이다. 차수가 $2$인 것은 $X^2 + X + 1$, 차수가 $3$인 것은 $X^3 + X + 1$, $X^3 + X^2 + 1$이다.

- 차원 $1$: $X$, $X + 1$로 $2$개
- 차원 $2$: $X^2$, $(X + 1)^2$, $X^2 + X + 1$로 $3$개
- 차원 $3$: $X^3$, $(X + 1)^3$, $X^3 + X + 1$, $X^3 + X^2 + 1$로 $4$개

**2.** 표현은 직기약 표현의 직합이고, [[cancellation-for-direct-sums|직합의 소거]]의 (5)의 (i)에 의해 직합 중복도로 정해진다. 차원 $3$을 나누는 방법에 따라 센다. $3$이면 $4$개, $2 + 1$이면 $3 \cdot 2 = 6$개, $1 + 1 + 1$이면 두 가지에서 순서 없이 되풀이를 허락하여 셋을 고르는 $4$개이다. 모두 $4 + 6 + 4 = 14$개이다.

**3.** 직합에서 선형사상이 동형사상인 것은 조각마다 동형사상일 때이다. $F[X]/p^mF[X]$에서 $X$를 곱하는 사상이 동형사상인 것은 고리 퀴버의 직기약 표현의 (2)에 의해 $p \nmid X$, 곧 $p \ne X$일 때이다. $p = X$인 것을 빼면 직기약 표현은 차원 $1$, $2$, $3$에서 $1$개, $2$개, $3$개 남는다. 같은 방법으로 세면 $3 + 2 \cdot 1 + 1 = 6$개이다.
:::

:::exercise[화살표가 셋이면 스칼라마다 하나씩]
$Q$의 꼭짓점이 $1$, $2$이고 화살표가 $a, b, c : 1 \to 2$라 하자. $\lambda \in F$에 대하여 $V_1 = V_2 = F^2$이고 $a$, $b$, $c$에서의 선형사상의 행렬이 차례로
$$
I_2, \quad E_{1,2}, \quad \lambda E_{2,1}
$$
인 표현을 $V^{\lambda}$로 쓰자. $E_{k,l}$은 $(k, l)$ 성분만 $1$이고 나머지가 $0$인 $2 \times 2$ 행렬이다.

1. $\lambda \ne 0$이면 $\operatorname{End}_Q(V^{\lambda})$의 원소는 상수배뿐임을 보여라.
2. $V^0$은 직기약 표현이지만 $\dim_F \operatorname{End}_Q(V^0) = 2$임을 보여라.
3. $V^{\lambda} \cong V^{\mu}$이면 $\lambda = \mu$임을 보여라.
:::

:::solution
$g_1$, $g_2$를 행렬로 적자. $(g_1, g_2)$가 $V^{\lambda}$에서 $V^{\mu}$로의 사상인 조건은 $a$에서 $g_1 = g_2$이고, 이 행렬을 $g$라 하면 $b$와 $c$에서
$$
\begin{aligned}
E_{1,2}\,g &= g\,E_{1,2}, \\
\mu E_{2,1}\,g &= \lambda\,g\,E_{2,1}
\end{aligned}
$$
이다. $g$의 $(k, l)$ 성분을 $g_{kl}$로 쓰면 첫 식의 왼쪽은 첫 행이 $(g_{21}, g_{22})$이고 둘째 행이 $0$이며, 오른쪽은 둘째 열이 $g$의 첫 열이고 첫 열이 $0$이다. 따라서 $g_{21} = 0$, $g_{22} = g_{11}$이고, $\alpha = g_{11}$, $\beta = g_{12}$라 하면 $g = \alpha I_2 + \beta E_{1,2}$이다. 거꾸로 이런 $g$는 첫 식을 만족한다. 이때 둘째 식은
$$
\begin{aligned}
&\mu\alpha E_{2,1} + \mu\beta E_{2,2} \\
&\quad = \lambda\alpha E_{2,1} + \lambda\beta E_{1,1}
\end{aligned}
$$
이다. 곧 $\mu\alpha = \lambda\alpha$, $\mu\beta = 0$, $\lambda\beta = 0$이다. ($\ast$)

**1.** $\mu = \lambda \ne 0$이면 ($\ast$)은 $\beta = 0$이라는 것이므로 $g = \alpha I_2$이다. [[indecomposable-module|직기약가군과 직기약 표현]]의 (6)에 의해 $V^{\lambda}$는 직기약 표현이기도 하다.

**2.** $\mu = \lambda = 0$이면 ($\ast$)은 언제나 성립한다. 자기준동형은 $g = \alpha I_2 + \beta E_{1,2}$로 정해지고 $\alpha$, $\beta$는 마음대로이므로 차원은 $2$이다. $E_{1,2}^2 = O$이므로 $g^2 = \alpha^2I_2 + 2\alpha\beta E_{1,2}$이다. $g^2 = g$이면 $\alpha^2 = \alpha$이고 $2\alpha\beta = \beta$이다. $\alpha = 0$이면 $\beta = 0$이고, $\alpha = 1$이면 $2\beta = \beta$이므로 역시 $\beta = 0$이다. 따라서 $g$는 $O$나 $I_2$이고, 직기약가군과 직기약 표현의 (2)의 (ii)에 의해 $V^0$은 직기약 표현이다.

**3.** $(g, g)$가 동형사상 $V^{\lambda} \to V^{\mu}$이면 $g = \alpha I_2 + \beta E_{1,2}$가 가역이므로 $\alpha \ne 0$이다. ($\ast$)의 $\mu\alpha = \lambda\alpha$에서 $\lambda = \mu$이다. 그러므로 $F$가 무한집합이면 차원벡터가 $(2, 2)$인 직기약 표현만으로도 동형류가 무한히 많다.
:::

:::exercise[두 번 더한 것과 세 번 더한 것이 같을 때]
$V$, $W$가 퀴버 $Q$의 체 $F$ 위의 유한차원 표현이고 $V^2 \cong W^3$이라 하자.

1. $V \cong U^3$이고 $W \cong U^2$인 유한차원 표현 $U$가 있음을 보여라.
2. 그런 $U$는 동형을 빼면 하나뿐임을 보여라.
3. $V^2 \cong W^4$이면 $V \cong U^4$이고 $W \cong U^2$인 $U$가 있는가?
:::

:::solution
**1.** $X$가 유한차원인 직기약 표현이면 [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (3)과 (4)에 의해 직합의 직합 중복도는 직합 중복도의 합이므로 $2\operatorname{mult}_X(V) = 3\operatorname{mult}_X(W)$이다. 홀수의 $3$배는 홀수이므로 $\operatorname{mult}_X(W)$는 짝수이다. $\operatorname{mult}_X(W) = 2u_X$라 하면 $\operatorname{mult}_X(V) = 3u_X$이다.

$W$를 직기약 표현의 직합으로 쓰고 그 가운데 어느 둘도 동형이 아니게 대표 $X_1, \dots, X_t$를 고르면 $W \cong \bigoplus_{k=1}^{t} X_k^{2u_k}$이다. 여기서 $u_k = u_{X_k}$이다. $U = \bigoplus_{k=1}^{t} X_k^{u_k}$로 두자. $X$가 어느 $X_k$와도 동형이 아니면 $u_X = 0$이므로, 모든 $X$에서 $\operatorname{mult}_X(U) = u_X$이다. 따라서 모든 $X$에서 $\operatorname{mult}_X(U^3) = \operatorname{mult}_X(V)$, $\operatorname{mult}_X(U^2) = \operatorname{mult}_X(W)$이고, [[cancellation-for-direct-sums|직합의 소거]]의 (5)의 (i)에 의해 $V \cong U^3$, $W \cong U^2$이다.

**2.** $U'$도 그런 표현이면 $U^2 \cong W \cong U'^2$이므로 직합의 소거의 (5)의 (ii)에 의해 $U \cong U'$이다.

**3.** 없을 수 있다. $W = \mathsf{S}_i$, $V = \mathsf{S}_i^2$이면 $V^2 \cong \mathsf{S}_i^4 = W^4$이다. $W \cong U^2$이면 $i$에서의 차원이 $1 = 2\dim_F U_i$가 되어야 하는데 그럴 수 없다. $2$와 $3$에서는 한쪽 중복도가 짝수라는 것이 나왔지만 $2$와 $4$에서는 나오지 않는다.
:::

:::exercise[다른 표현을 거쳐 돌아오는 사상]
$X$, $V$가 퀴버 $Q$의 체 $F$ 위의 유한차원 표현이고 $X$가 직기약 표현이라 하자. $d = \sum_{i \in Q_0} \dim_F X_i$로 둔다.

1. $\operatorname{mult}_X(V) \ge 1$인 것은 정확히 $g \circ f$가 동형사상인 $f \in \operatorname{Hom}_Q(X, V)$와 $g \in \operatorname{Hom}_Q(V, X)$가 있을 때임을 보여라.
2. $\operatorname{mult}_X(V) = 0$이면 모든 $f \in \operatorname{Hom}_Q(X, V)$와 $g \in \operatorname{Hom}_Q(V, X)$에서 $(g \circ f)^d = 0$이고 $1_X + g \circ f$는 동형사상임을 보여라.
3. $X$가 직기약 표현이라는 조건이 없으면, $X$와 동형인 직합인자가 $V$에 없어도 $g \circ f$가 멱영이 아닐 수 있음을 예로 보여라.
:::

:::solution
**1.** $\operatorname{mult}_X(V) \ge 1$이면 $V$를 직기약 표현인 부분표현의 내부 직합으로 쓸 때 $X$와 동형인 것이 있으므로 $V$에는 $X$와 동형인 직합인자가 있다. [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (6)의 (ii)에 의해 $g \circ f = 1_X$인 $f$, $g$가 있다.

거꾸로 $h = g \circ f$가 동형사상이면 $(h^{-1} \circ g) \circ f = 1_X$이다. 같은 (6)의 (ii)에 의해 $V \cong X \oplus Y$인 표현 $Y$가 있다. $Y$를 직기약 표현의 직합으로 쓰면($Y$가 영표현이면 항이 없다) $V$는 $X$를 한 항으로 갖는 직기약 표현의 직합과 동형이다. [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (4)의 (ii)에 의해 $\operatorname{mult}_X(V) \ge 1$이다.

**2.** (1)에 의해 $h = g \circ f$는 동형사상이 아니다. $X$가 직기약 표현이므로 [[fitting-lemma-for-modules|가군의 피팅 보조정리]]의 (4)의 (ii)에 의해 $h^d = 0$이다. 이때
$$
\begin{aligned}
&(1_X + h) \circ \sum_{k=0}^{d-1} (-1)^k h^k \\
&\quad = 1_X - (-1)^d h^d = 1_X
\end{aligned}
$$
이고 순서를 바꾸어도 같으므로 $1_X + h$는 동형사상이다.

**3.** $i \ne j$가 두 꼭짓점이고 $X = \mathsf{S}_i \oplus \mathsf{S}_j$, $V = \mathsf{S}_i$라 하자. 차원벡터를 보면 $X$는 $V$의 직합인자와 동형일 수 없다. $f : X \to V$를 첫째 성분으로의 사영, $g : V \to X$를 첫째 성분으로 넣는 사상이라 하자. $f \circ g = 1_V$이므로 $h = g \circ f$는 $h \circ h = h$를 만족하고, $h \circ g = g \ne 0$이므로 $h \ne 0$이다. 따라서 모든 $k \ge 1$에서 $h^k = h \ne 0$이다.
:::

:::exercise[자기준동형의 공간이 작은 표현]
$V$가 퀴버 $Q$의 체 $F$ 위의 유한차원 표현이고 $V \cong X_1^{m_1} \oplus \cdots \oplus X_t^{m_t}$라 하자. $X_1, \dots, X_t$는 어느 둘도 동형이 아닌 직기약 표현이고 $m_k \ge 1$이다.

1. $\dim_F \operatorname{End}_Q(V) \ge m_1^2 + \cdots + m_t^2$임을 보여라. 등호는 언제 성립하는가?
2. $\dim_F \operatorname{End}_Q(V) = 2$라 하자. $V$가 직기약 표현이 아니면 $V \cong X \oplus Y$이고, $X$, $Y$는 동형이 아닌 직기약 표현이며, $\operatorname{End}_Q(X)$와 $\operatorname{End}_Q(Y)$의 원소는 상수배뿐이고 $\operatorname{Hom}_Q(X, Y) = \operatorname{Hom}_Q(Y, X) = \{0\}$임을 보여라.
3. (2)에서 $V$가 직기약 표현인 경우와 아닌 경우의 예를 하나씩 들어라.
:::

:::solution
$h_{kl} = \dim_F \operatorname{Hom}_Q(X_k, X_l)$로 쓰자.

**1.** [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (4)에 의해
$$
\dim_F \operatorname{End}_Q(V) = \sum_{k=1}^{t} \sum_{l=1}^{t} m_k m_l\,h_{kl}
$$
이다. $X_k$는 영표현이 아니므로 $1_{X_k} \ne 0$이고 $h_{kk} \ge 1$이다. 나머지 항은 $0$ 이상이므로 부등식이 성립한다. $m_k \ge 1$이므로 등호가 성립하는 것은 정확히 모든 $k$에서 $\operatorname{End}_Q(X_k)$의 원소가 상수배뿐이고 $k \ne l$이면 $\operatorname{Hom}_Q(X_k, X_l) = \{0\}$일 때이다.

**2.** (1)에 의해 $m_1^2 + \cdots + m_t^2 \le 2$이다. $V$는 영표현이 아니므로 $t \ge 1$이고, 어떤 $m_k$도 $2$ 이상일 수 없다. 따라서 $t = 1$, $m_1 = 1$이거나 $t = 2$, $m_1 = m_2 = 1$이다. $V$가 직기약 표현이 아니므로 뒤의 경우이고, $h_{11} + h_{22} + h_{12} + h_{21} = 2$이다. $h_{11}, h_{22} \ge 1$이므로 $h_{11} = h_{22} = 1$, $h_{12} = h_{21} = 0$이다. $X = X_1$, $Y = X_2$로 두면 된다.

**3.** 직기약 표현이 아닌 예로, 화살표가 없고 꼭짓점이 $1$, $2$인 퀴버의 $V = \mathsf{S}_1 \oplus \mathsf{S}_2$가 있다. 자기준동형은 두 꼭짓점의 상수로 정해지므로 차원이 $2$이다.

직기약 표현인 예로, 고리 퀴버의 $(F^2, T_{J_2(0)})$이 있다. [[indecomposable-modules-over-a-polynomial-ring|고리 퀴버의 직기약 표현]]의 (4)의 (i)에 의해 직기약 표현이고, (ii)에 의해 자기준동형의 행렬은 $c_0I_2 + c_1J_2(0)$ 전체이므로 차원이 $2$이다.
:::
