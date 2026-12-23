---
written_by: Claude
status: reviewed
sources:
  - ref: boden-virtual-knot-groups
    loc: "머리말, p. 2 — 문제 '생성원 하나로 모자라는 알렉산더 아이디얼'과 닿는 대목. 출처는 'almost classical' 매듭이면 첫째 기본 아이디얼이 주 아이디얼이라는 것을 소개한다. 이 문제는 주 아이디얼이 아닌 것으로 평면 다이어그램과 동치가 아님을 보인다."
added: 2026-12-23
---

:::exercise[행렬식이 같은 세 행렬의 여핵]
$R = \mathbb{Z}[t^{\pm 1}]$ 위의 세 행렬
$$
\begin{gathered}
A = \begin{pmatrix} t + 1 & 0 \\ 0 & t + 1 \end{pmatrix}, \\
B = \begin{pmatrix} t + 1 & 1 \\ 0 & t + 1 \end{pmatrix}, \\
C = \begin{pmatrix} t + 1 & 2 \\ 0 & t + 1 \end{pmatrix}
\end{gathered}
$$
을 생각하자.

1. 세 행렬의 $\mathfrak{d}_1$과 $\mathfrak{d}_2$를 구하여라.
2. 세 여핵 $\operatorname{Coker} A$, $\operatorname{Coker} B$, $\operatorname{Coker} C$ 가운데 어느 둘도 동형이 아님을 보여라.
3. $B$의 여핵이 $1 \times 1$ 행렬의 여핵과 동형임을 보여라. $C$의 여핵은 어떤 $f \in R$에 대해서도 $1 \times 1$ 행렬 $\begin{pmatrix} f \end{pmatrix}$의 여핵과 동형이 아님을 보여라.
:::

:::solution
**1.** 세 행렬의 행렬식은 모두 $(t + 1)^2$이므로 $\mathfrak{d}_2$는 모두 $(t + 1)^2R$이다. $\mathfrak{d}_1$은 성분들이 생성하는 아이디얼이므로
$$
\begin{aligned}
\mathfrak{d}_1(A) &= (t + 1)R, \\
\mathfrak{d}_1(B) &= R, \\
\mathfrak{d}_1(C) &= 2R + (t + 1)R
\end{aligned}
$$
이다.

**2.** 세 행렬은 모두 행이 $2$개이므로, 두 여핵이 동형이면 [[alexander-ideal-is-invariant|알렉산더 아이디얼은 불변량이다]]의 (1)의 (i)에서 $j = 1$로 두어 $\mathfrak{d}_1$이 같아야 한다. [[laurent-polynomial-ring|로랑 다항식환]]의 (10)에 의해 $\mathfrak{d}_1(C)$는 주 아이디얼이 아니고 $\mathfrak{d}_1(A)$와 $\mathfrak{d}_1(B)$는 주 아이디얼이므로 $C$는 나머지 둘과 다르다. $t + 1$은 $t^m$도 $-t^m$도 아니어서 로랑 다항식환의 (8)의 (ii)에 의해 가역원이 아니다. 따라서 $\mathfrak{d}_1(A) \ne R = \mathfrak{d}_1(B)$이다.

**3.** $B$의 첫째 행에 $-(t + 1)$을 곱해 둘째 행에 더하고, 둘째 열에 $-(t + 1)$을 곱해 첫째 열에 더하면
$$
B' = \begin{pmatrix} 0 & 1 \\ -(t + 1)^2 & 0 \end{pmatrix}
$$
이다. 두 일은 가역행렬을 왼쪽과 오른쪽에 곱하는 것이므로 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (4)에 의해 $\operatorname{Coker} B \cong \operatorname{Coker} B'$이다. $B'$의 두 열이 생성하는 부분가군은 $\{(x, (t+1)^2y) : x, y \in R\}$이므로, $(x, y)$의 류를 $y$의 류로 보내는 것이 $\operatorname{Coker} B'$에서 $\operatorname{Coker} \begin{pmatrix} (t + 1)^2 \end{pmatrix}$로의 동형사상이다.

$\operatorname{Coker} C \cong \operatorname{Coker} \begin{pmatrix} f \end{pmatrix}$라 하자. 알렉산더 아이디얼은 불변량이다의 (1)의 (i)에서 $j = 1$로 두면, 왼쪽은 $\mathfrak{d}_1(C)$이고 오른쪽은 $1 \times 1$ 행렬의 $\mathfrak{d}_0$, 곧 $R$이다. 그러면 $\mathfrak{d}_1(C) = R$이 주 아이디얼이 되어 모순이다. $\mathfrak{d}_2$만 보아서는 세 여핵을 가를 수 없다.
:::

:::exercise[세 고리를 이은 다이어그램의 알렉산더 아이디얼]
코드가 (O1+ U2+)(O2+ U1+ O3+ U4+)(O4+ U3+)인 다이어그램을 $H$라 하자. $H$는 평면이다.

1. $M$이 $\mathbb{Z}[t^{\pm 1}]$-가군일 때 $H$의 $\operatorname{Alex}_t(M)$-색칠이 세 원소로 정해짐을 보이고, 세 원소가 만족해야 할 조건을 구하여라.
2. $\operatorname{AM}(H)$의 제시인 $3 \times 2$ 행렬을 구하고, $\mathfrak{f}_1(H)$, $\mathfrak{f}_2(H)$, $\mathsf{Al}_H$를 구하여라.
3. $H$가 $\bigcirc\bigcirc\bigcirc$와 동치가 아니고, 모든 $n \ge 1$에서 $T_n$과도 동치가 아님을 $\mathsf{Al}$만으로 보여라. $T_n$은 [[alexander-polynomial-examples|알렉산더 다항식의 계산]]의 것이다.
4. $\mathsf{Al}_H$를 [[alexander-polynomial-properties|알렉산더 다항식의 성질]]의 (7)로 다시 구하여라.
:::

:::solution
**1.** 색은 위로 지날 때 바뀌지 않는다. 부호가 $1$인 교차점 $c$를 아래로 지날 때는 나가는 색이 들어오는 색의 $t$배와 $c_o$의 색의 $1 - t$배의 합이다. $1_o$, $2_o$, $4_o$에서 나가는 변의 색을 $x$, $y$, $z$라 하자.

첫째 성분은 $1_o$ 다음에 $2_u$를 지나 $1_o$로 돌아오므로 $2_u$에서 나가는 색도 $x$이고 조건은 $x = tx + (1 - t)y$이다. 둘째 성분에서 $1_u$에서 나가 $3_o$를 지나 $4_u$로 들어갈 때까지의 색을 $w$라 하면 $1_u$에서 $w = ty + (1 - t)x$, $4_u$에서 $y = tw + (1 - t)z$이다. 셋째 성분은 $3$을 아래로 한 번 지나 돌아오므로 $z = tz + (1 - t)w$이다. 첫 조건은 $(1 - t)(y - x) = 0$이고, 그러면
$$
w = y - (1 - t)(y - x) = y
$$
이다. 나머지 두 조건은 $w = y$를 넣으면 둘 다 $(1 - t)(z - y) = 0$이다. 따라서 색칠은 세 원소 $x, y, z \in M$으로 정해지고, 조건은
$$
\begin{aligned}
(1 - t)(y - x) &= 0, \\
(1 - t)(z - y) &= 0
\end{aligned}
$$
이다. 이 두 조건을 만족하는 세 원소마다 색칠이 꼭 하나 있다.

**2.** 두 조건을 열로 적은 행렬을
$$
G = \begin{pmatrix} t - 1 & 0 \\ 1 - t & t - 1 \\ 0 & 1 - t \end{pmatrix}
$$
라 하고 $N = \operatorname{Coker} G$로 두자. $e_1, e_2, e_3$의 류를 $x, y, z$로 삼으면 1의 조건을 만족하므로 $H$의 $\operatorname{Alex}_t(N)$-색칠 $v$가 정해진다. 아무 가군 $M$과 색칠 $\lambda$를 잡으면 $\lambda$의 세 원소도 1의 조건을 만족하므로, [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (2)에 의해 세 류를 그 세 원소로 보내는 준동형 $g : N \to M$이 꼭 하나 있다. 이것이 $g \circ v = \lambda$인 하나뿐인 준동형이다. [[alexander-matrix|알렉산더 행렬과 알렉산더 가군]]의 (2)에 의해 $\operatorname{AM}(H) \cong N$이고 $G$는 $\operatorname{AM}(H)$의 제시이다.

[[alexander-ideal-is-invariant|알렉산더 아이디얼은 불변량이다]]의 (5)에 의해 $\mathfrak{f}_1(H) = \mathfrak{d}_2(G)$이고 $\mathfrak{f}_2(H) = \mathfrak{d}_1(G)$이다. 행 둘을 골라 만든 $2$차 소행렬식은 $(t-1)^2$, $-(t-1)^2$, $(t-1)^2$이고, 성분은 $0$이거나 $t - 1$의 $1$배, $-1$배이다. 그러므로
$$
\begin{aligned}
\mathfrak{f}_1(H) &= (t - 1)^2\, \mathbb{Z}[t^{\pm 1}], \\
\mathfrak{f}_2(H) &= (t - 1)\, \mathbb{Z}[t^{\pm 1}]
\end{aligned}
$$
이다. $(t - 1)^2$은 최저차수가 $0$이고 최고차계수가 $1$이므로 $\mathsf{Al}_H = t^2 - 2t + 1$이다.

**3.** [[alexander-polynomial|평면 다이어그램의 알렉산더 다항식]]의 (5)에 의해 $\bigcirc\bigcirc\bigcirc$의 알렉산더 다항식은 $0$이고 $\mathsf{Al}_H \ne 0$이다. 알렉산더 다항식의 계산의 (1)에 의해 $\mathsf{Al}_{T_n}$의 폭은 $n - 1$이므로 $\mathsf{Al}_H$와 같을 수 있는 것은 $n = 3$일 때뿐인데, $\mathsf{Al}_{T_3} = t^2 - t + 1$이다. 평면 다이어그램의 알렉산더 다항식의 (4)에 의해 $H$는 이들과 동치가 아니다.

**4.** 둘째 성분을 $4_u$로 끝나게 읽으면 O2+ U1+ O3+ U4+이다. 이것은 호프 연환 (O1+ U2+)(O2+ U1+)의 둘째 성분을 $1_u$로 끝나게 읽은 O2+ U1+과, 호프 연환 (O3+ U4+)(O4+ U3+)의 첫째 성분을 $4_u$로 끝나게 읽은 O3+ U4+를 이은 것이다. 곧 $H$는 두 호프 연환의 자리 $(1_u, 4_u)$에서의 연결합이다. 두 다이어그램은 $T_2$와 동형이고 $\mathsf{Al}_{T_2} = t - 1$이므로 $\mathsf{Al}_H = (t - 1)^2$이다.
:::

:::exercise[알렉산더 다항식의 정수 근]
$D$가 평면 다이어그램이라 하자. $\mathsf{Al}_D \ne 0$이면 최저차수가 $0$이므로 $\mathsf{Al}_D$는 음이 아닌 차수의 항만 갖고, 정수 $c$마다 $t$에 $c$를 넣은 정수 $\mathsf{Al}_D(c)$가 정해진다.

1. $D$가 매듭 다이어그램이고 정수 $c$에서 $\mathsf{Al}_D(c) = 0$이면 $c = 2$임을 보여라.
2. $D$가 매듭 다이어그램이고 $\mathsf{Al}_D(2) = 0$이면 $D$의 행렬식 $\operatorname{dt}(D)$가 $3$의 배수임을 보여라.
3. $D$의 성분의 수가 $2$ 이상이고 $\mathsf{Al}_D \ne 0$이면 $\mathsf{Al}_D = (t - 1)g$인 로랑 다항식 $g$가 있음을 보여라.
4. 1의 결론이 성분이 둘인 평면 다이어그램에서는 성립하지 않는 예를 들어라.
:::

:::solution
**1.** [[laurent-polynomial-ring|로랑 다항식환]]의 (4)에 의해 $\mathsf{Al}_D = P(t)$인 $P \in \mathbb{Z}[X]$가 있다. 정수 $a$, $b$에서 $P(a) - P(b)$는 $a - b$의 배수이다. $a^i - b^i$가 $a - b$의 배수이기 때문이다. $P(c) = 0$이라 하자. [[alexander-polynomial-properties|알렉산더 다항식의 성질]]의 (1)에 의해 $P(1)$은 $1$이거나 $-1$이므로 $c - 1$은 $1$을 나누고, $c = 2$이거나 $c = 0$이다. 그런데 $P(0)$은 $\mathsf{Al}_D$의 상수항이고, $\mathsf{Al}_D$의 최저차수가 $0$이므로 $0$이 아니다. 따라서 $c = 2$이다.

**2.** $P(2) = 0$이므로 $P(-1) = P(-1) - P(2)$는 $-1 - 2 = -3$의 배수이다. 알렉산더 다항식의 성질의 (2)에 의해 $\operatorname{dt}(D) = |P(-1)|$이므로 $3$의 배수이다.

**3.** 알렉산더 다항식의 성질의 (1)에 의해 $P(1) = 0$이다. $P = \sum_{i=0}^{N} a_i X^i$라 하면 $\sum_{i=0}^{N} a_i = 0$이므로
$$
P(t) = \sum_{i=0}^{N} a_i(t^i - 1)
$$
이고, $i \ge 1$이면 $t^i - 1 = (t - 1)(1 + t + \cdots + t^{i-1})$, $i = 0$이면 $t^0 - 1 = 0$이다. 모든 항이 $t - 1$의 배수이므로 원하는 $g$가 있다.

**4.** 호프 연환 $T_2$는 평면이고 성분이 둘이다. [[alexander-polynomial-examples|알렉산더 다항식의 계산]]의 (1)에 의해 $\mathsf{Al}_{T_2} = t - 1$이고 $1$이 근이다.
:::

:::exercise[행렬식으로 정해지는 이차식]
$D$가 평면인 매듭 다이어그램이고, $\mathsf{Al}_D = at^2 + bt + a$인 정수 $a \ge 1$과 $b$가 있다고 하자. $d = \operatorname{dt}(D)$로 둔다.

1. $4a$는 $d + 1$, $d - 1$ 가운데 하나임을 보여라.
2. $\mathsf{Al}_D$가 $d$만으로 정해짐을 보이고, $d$를 $4$로 나눈 나머지가 $1$일 때와 $3$일 때의 식을 적어라.
3. $d = 1$일 수 없음을 보이고, $d = 3, 5, 7, 9$일 때 $\mathsf{Al}_D$를 구하여라.
:::

:::solution
**1.** [[alexander-polynomial-properties|알렉산더 다항식의 성질]]의 (1)에 의해 $2a + b = \eta$이고 $\eta$는 $1$이거나 $-1$이다. 같은 항목의 (2)에 의해 $2a - b = \theta d$이고 $\theta$는 $1$이거나 $-1$이다. 더하면 $4a = \eta + \theta d$이다. (3)에 의해 $d$는 홀수이므로 $d \ge 1$이고, $\theta = -1$이면 $4a \le 1 - d \le 0$이 되어 $a \ge 1$에 어긋난다. 따라서 $\theta = 1$이고 $4a$는 $d + 1$이거나 $d - 1$이다.

**2.** $d$가 홀수이므로 $d + 1$과 $d - 1$은 차가 $2$인 두 짝수이고 꼭 하나만 $4$의 배수이다. 그러므로 $a$와 $\eta$가 $d$로 정해지고 $b = \eta - 2a$도 정해진다.

- $d = 4a + 1$이면 $\eta = -1$이고 $\mathsf{Al}_D = at^2 - (2a + 1)t + a$이다. $d$를 $4$로 나눈 나머지가 $1$인 경우이다.
- $d = 4a - 1$이면 $\eta = 1$이고 $\mathsf{Al}_D = at^2 - (2a - 1)t + a$이다. 나머지가 $3$인 경우이다.

**3.** $d = 1$이면 나머지가 $1$이므로 $4a = 0$이 되어 $a \ge 1$에 어긋난다. $d = 3, 5, 7, 9$일 때는 차례로 $a = 1, 1, 2, 2$이고
$$
\begin{gathered}
t^2 - t + 1, \\
t^2 - 3t + 1, \\
2t^2 - 3t + 2, \\
2t^2 - 5t + 2
\end{gathered}
$$
이다. 앞의 둘은 [[alexander-polynomial-examples|알렉산더 다항식의 계산]]의 $T_3$과 $F$의 값이다.
:::

:::exercise[반대 방향으로 꼬인 두 가닥의 알렉산더 아이디얼]
정수 $m \ge 1$에 대하여 교차점이 $1, \dots, 2m$과 $a$, $b$인 매듭 다이어그램 $K_m$을 다음 코드로 정한다. 첫 줄은 $1$부터 $2m$까지 O와 U가 번갈아 나오고, 셋째 줄은 $2m$부터 $1$까지 거꾸로 지난다. $1, \dots, 2m$의 부호는 $-1$, $a$와 $b$의 부호는 $1$이다.

> O1− U2− O3− U4− ⋯ O(2m−1)− U(2m)−
> O$a$+ U$b$+
> O(2m)− U(2m−1)− ⋯ O4− U3− O2− U1−
> O$b$+ U$a$+

1. $M$이 $\mathbb{Z}[t^{\pm 1}]$-가군이고 $q_m = mt^2 - (2m + 1)t + m$이라 하자. $q_md = 0$인 쌍 $(x, d) \in M \times M$에 $\operatorname{Alex}_t(M)$-색칠 하나를 대응시켜, 그런 쌍 전체의 집합에서 $K_m$의 색칠 전체의 집합으로의 전단사를 만들어라.
2. $\mathfrak{f}_1(K_m) = q_m\, \mathbb{Z}[t^{\pm 1}]$이고 $\operatorname{dt}(K_m) = 4m + 1$임을 보여라. $m \ne l$이면 $K_m$과 $K_l$이 동치가 아님을 보여라.
3. $T_9$, $K_2$, $T_3$ 둘의 연결합은 행렬식이 모두 $9$임을 보이고, 어느 둘도 동치가 아님을 보여라. $T_n$은 [[alexander-polynomial-examples|알렉산더 다항식의 계산]]의 것이다.
:::

:::solution
**1.** $0 \le i \le 2m$에 대하여, 첫 줄에서 교차점 $i$를 지난 다음 $i + 1$을 지나기 전의 변의 색을 $u_i$, 셋째 줄에서 $i + 1$을 지난 다음 $i$를 지나기 전의 변의 색을 $v_i$라 하자. $u_0$은 $1_o$로 들어가는 변, $u_{2m}$은 $a_o$로 들어가는 변, $v_{2m}$은 $(2m)_o$로 들어가는 변, $v_0$은 $b_o$로 들어가는 변의 색이다. $d_i = v_i - u_i$, $x = u_0$, $d = d_0$으로 둔다.

*교차점 $i$가 홀수일 때.* 첫 줄이 위로 지나므로 $u_i = u_{i-1}$이다. 셋째 줄은 $v_i$로 들어가 $v_{i-1}$로 나오고 부호가 $-1$이므로 $v_i = tv_{i-1} + (1 - t)u_i$이다. 따라서 $d_i = td_{i-1}$이고 $v_i - v_{i-1} = d_i - d_{i-1}$이다.

*교차점 $i$가 짝수일 때.* 셋째 줄이 위로 지나므로 $v_i = v_{i-1}$이다. 첫 줄은 $u_{i-1}$로 들어가 $u_i$로 나오므로 $u_{i-1} = tu_i + (1 - t)v_i$이고, $v_i$에서 빼면 $d_{i-1} = td_i$이다. 따라서 $d_i = t^{-1}d_{i-1}$이고 $u_i - u_{i-1} = d_{i-1} - d_i$이다.

그러므로 $i$가 짝수이면 $d_i = d$, 홀수이면 $d_i = td$이다. $u_i$는 짝수 $i$에서만, $v_i$는 홀수 $i$에서만 바뀌고 바뀌는 양은 늘 $(t - 1)d$이다. $g = m(t - 1)d$로 두면
$$
\begin{aligned}
u_{2m} &= x + g, \\
v_0 &= x + d, \\
v_{2m} &= x + d + g
\end{aligned}
$$
이다. 거꾸로 $x$와 $d$를 아무렇게나 고르면 위의 식들이 $u_i$, $v_i$를 정하고 교차점 $1, \dots, 2m$의 조건이 모두 성립한다.

남은 조건은 $a$와 $b$에 있다. $a_o$의 색은 $u_{2m}$, $b_o$의 색은 $v_0$이다. $b_u$는 $u_{2m}$으로 들어가 $v_{2m}$으로 나오고 $a_u$는 $v_0$으로 들어가 $u_0$으로 나온다. 부호가 $1$이므로
$$
\begin{aligned}
v_{2m} &= tu_{2m} + (1 - t)v_0, \\
u_0 &= tv_0 + (1 - t)u_{2m}
\end{aligned}
$$
이다. 위의 값을 넣고 정리하면 두 식 모두 $td + (1 - t)g = 0$, 곧
$$
\bigl(t - m(t - 1)^2\bigr)d = 0
$$
이다. $m(t - 1)^2 - t = q_m$이므로 조건은 $q_md = 0$이다. 색칠이 $x$와 $d$를 정하므로 이 대응은 전단사이고, 모든 변의 색은 정해진 $\mu(p) \in \mathbb{Z}[t^{\pm 1}]$에 대하여 $x + \mu(p)d$ 꼴이다.

**2.** [[alexander-matrix|알렉산더 행렬과 알렉산더 가군]]의 (2)에 의해 $\begin{pmatrix} q_m \\ 0 \end{pmatrix}$은 $\operatorname{AM}(K_m)$의 제시이고, [[alexander-ideal-is-invariant|알렉산더 아이디얼은 불변량이다]]의 (5)에 의해 $\mathfrak{f}_1(K_m) = q_m\, \mathbb{Z}[t^{\pm 1}]$이다. [[alexander-polynomial-properties|알렉산더 다항식의 성질]]의 (2)에 의해 $\operatorname{dt}(K_m)\mathbb{Z}$는 $q_m(-1) = m + (2m + 1) + m = 4m + 1$이 생성하는 아이디얼이므로 $\operatorname{dt}(K_m) = 4m + 1$이다. $m \ne l$이면 행렬식이 다르므로 [[determinant-of-a-link-diagram|다이어그램의 행렬식]]의 (1)에 의해 동치가 아니다.

**3.** $\operatorname{dt}(K_2) = 9$이다. $\mathsf{Al}_{T_9} = t^8 - t^7 + \cdots - t + 1$에 $-1$을 대입하면 $9$이고, $T_3$ 둘의 연결합의 알렉산더 다항식은 $(t^2 - t + 1)^2$이므로 $-1$을 대입하면 $9$이다. 알렉산더 다항식의 성질의 (2)에 의해 세 행렬식이 모두 $9$이다.

알렉산더 아이디얼은 차례로 $\mathsf{Al}_{T_9}$, $2t^2 - 5t + 2$, $(t^2 - t + 1)^2$이 생성하는 주 아이디얼이다. $\mathbb{Z}[t^{\pm 1}]$은 정역이므로 같은 주 아이디얼의 두 생성원은 서로 가역원 배이고, 가역원 $t^n$, $-t^n$을 곱해도 폭은 그대로이다([[laurent-polynomial-ring|로랑 다항식환]]의 (7)의 (ii), (8)의 (ii)). 세 생성원의 폭은 $8$, $2$, $4$로 서로 다르므로 세 아이디얼은 서로 다르고, 알렉산더 아이디얼은 불변량이다의 (2)에 의해 어느 둘도 동치가 아니다.
:::

:::exercise[생성원 하나로 모자라는 알렉산더 아이디얼]
코드가 다음과 같은 매듭 다이어그램을 $E$라 하자. 오른손 세잎매듭의 코드에서 교차점 $3$의 부호만 바꾼 것이다.

> O1+ U2+ O3− U1+ O2+ U3−

1. $\mathbb{Z}[t^{\pm 1}]$-가군 $M$에 대하여 $E$의 $\operatorname{Alex}_t(M)$-색칠을 모두 구하여라.
2. $\mathfrak{f}_1(E) = 3\,\mathbb{Z}[t^{\pm 1}] + (t + 1)\,\mathbb{Z}[t^{\pm 1}]$임을 보여라.
3. $\mathfrak{f}_1(E)$가 주 아이디얼이 아님을 보이고, $E$가 어떤 평면 다이어그램과도 동치가 아님을 보여라.
4. $E$의 행렬식을 구하여라. $E$의 행렬식으로 $E$와 오른손 세잎매듭을 가를 수 있는가?
:::

:::solution
**1.** 색은 아래로 지날 때만 바뀐다. $3_u$에서 나가 $2_u$로 들어갈 때까지의 색을 $x$, $2_u$에서 나가 $1_u$로 들어갈 때까지의 색을 $x + p$, $1_u$에서 나가 $3_u$로 들어갈 때까지의 색을 $x + r$이라 하자. 위 통과 $1_o$, $3_o$, $2_o$의 색은 차례로 $x$, $x + p$, $x + r$이다. $2$와 $1$의 부호는 $1$이고 $3$의 부호는 $-1$이므로 조건은
$$
\begin{aligned}
x + p &= tx + (1 - t)(x + r), \\
x + r &= t(x + p) + (1 - t)x, \\
x + r &= tx + (1 - t)(x + p)
\end{aligned}
$$
이다. 셋째 식은 $3$을 아래로 지날 때 $x + r$로 들어가 $x$로 나오는 것이다. 정리하면 $p = (1 - t)r$, $r = tp$, $r = (1 - t)p$이다. 둘째 식의 $r = tp$를 나머지에 넣으면 조건은
$$
\begin{aligned}
(t^2 - t + 1)p &= 0, \\
(2t - 1)p &= 0
\end{aligned}
$$
이다. 색칠은 이 두 조건을 만족하는 $p$와 아무 $x$의 쌍 $(x, p)$와 하나씩 대응한다.

**2.** $R = \mathbb{Z}[t^{\pm 1}]$이라 하고
$$
G = \begin{pmatrix} 0 & 0 \\ t^2 - t + 1 & 2t - 1 \end{pmatrix}
$$
로 두자. $\operatorname{Coker} G$에서 $e_1$, $e_2$의 류를 $x$, $p$로 삼으면 1의 조건을 만족하므로 $E$의 색칠 $v$가 정해진다. 아무 가군 $M$의 색칠 $\lambda$가 쌍 $(x, p)$와 대응하면, [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (2)에 의해 두 류를 $x$, $p$로 보내는 준동형 $\operatorname{Coker} G \to M$이 꼭 하나 있고 이것이 $v$를 $\lambda$로 옮기는 하나뿐인 준동형이다. [[alexander-matrix|알렉산더 행렬과 알렉산더 가군]]의 (2)에 의해 $G$는 $\operatorname{AM}(E)$의 제시이고, [[alexander-ideal-is-invariant|알렉산더 아이디얼은 불변량이다]]의 (5)에 의해
$$
\begin{aligned}
\mathfrak{f}_1(E) &= \mathfrak{d}_1(G) \\
&= (t^2 - t + 1)R + (2t - 1)R
\end{aligned}
$$
이다. 이 아이디얼을 $I$라 하자.
$$
\begin{aligned}
3 &= 4(t^2 - t + 1) - (2t - 1)^2, \\
t + 1 &= 3t - (2t - 1)
\end{aligned}
$$
이므로 $3$과 $t + 1$은 $I$에 속한다. 거꾸로
$$
\begin{aligned}
2t - 1 &= 2(t + 1) - 3, \\
t^2 - t + 1 &= (t + 1)^2 - 3t
\end{aligned}
$$
이므로 $I = 3R + (t + 1)R$이다.

**3.** $I = gR$이라 하자. $3 \in gR$이므로 $g \ne 0$이고 [[laurent-polynomial-ring|로랑 다항식환]]의 (8)의 (i)에 의해 $\operatorname{width} g \le \operatorname{width} 3 = 0$이다. 곧 $g = ct^n$이고 정수 $c$는 $3$의 약수이다. $t + 1 \in gR$이므로 $c$는 $t + 1$의 계수 $1$도 나누고, $c$는 $1$이거나 $-1$이다. 그러면 $g$가 가역원이고 $1 \in I$이다. $1 = 3a + (t + 1)b$에 $t = -1$을 대입하면 $1 = 3a(-1)$이 되는데 $a(-1)$은 정수이므로 모순이다. 따라서 $I$는 주 아이디얼이 아니다.

$E$가 평면 다이어그램 $D$와 동치라 하면 알렉산더 아이디얼은 불변량이다의 (2)에 의해 $\mathfrak{f}_1(D) = I$이다. [[alexander-polynomial|평면 다이어그램의 알렉산더 다항식]]의 (2)에 의해 $\mathfrak{f}_1(D)$는 주 아이디얼이므로 모순이다.

**4.** [[alexander-polynomial-properties|알렉산더 다항식의 성질]]의 (2)의 첫 문장은 모든 다이어그램에서 성립한다. $I$의 원소에 $-1$을 대입한 값은 $3a(-1)$ 꼴이고 $3 \in I$이므로 그 전체는 $3\mathbb{Z}$이다. 따라서 $\operatorname{dt}(E) = 3$이다. 오른손 세잎매듭의 행렬식도 $3$이므로([[determinant-of-a-link-diagram|다이어그램의 행렬식]]의 (3)) 행렬식으로는 가를 수 없다. 그러나 오른손 세잎매듭은 평면이므로 3에 의해 $E$와 동치가 아니다. 알렉산더 아이디얼은 둘을 가른다.
:::
