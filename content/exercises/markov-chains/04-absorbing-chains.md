---
written_by: Claude
status: reviewed
sources: []
added: 2026-11-26
---

:::exercise[밖에 머물 확률이 등비로 줄어드는 연쇄]
$$
P = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 1/4 & 1/2 & 1/4 & 0 \\ 0 & 1/2 & 1/4 & 1/4 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$
이라 하자.

1. $P$가 흡수 연쇄임을 보이고 $A_P$, $Q$, $R$을 구하라.
2. 자연수 $n$에서 $Q^n = (3/4)^{n-1} Q$임을 증명하고, 일시 상태 $i$에서 $P_i^{A_P}(T > n) = (3/4)^n$임을 보여라.
3. $N$과 $\mathbb{E}_2^{A_P}(T)$, $\mathbb{E}_3^{A_P}(T)$를 구하고, 꼬리 확률의 합으로 다시 확인하라.
4. $N R$을 구하고, 자연수 $n$에서의 값이 $(P^n)_{i,j}$인 수열의 극한을 모든 $i$, $j$에서 구하라.
:::

:::solution
**(1)** $p_{1,1} = p_{4,4} = 1$이고 $p_{2,2} = \frac{1}{2}$, $p_{3,3} = \frac{1}{4}$이므로 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 정의에 의해 $A_P = \{1, 4\}$이다. $p_{2,1} > 0$, $p_{3,4} > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 (5)의 (ii)($n = 1$)에 의해 $2$와 $3$에서 $A_P$에 갈 수 있고, $1$, $4$는 같은 (5)의 (i)에 의해 갈 수 있다. 따라서 $P$는 흡수 연쇄이고 $t = 2$, $\tau(1) = 2$, $\tau(2) = 3$, $s = 2$, $\sigma(1) = 1$, $\sigma(2) = 4$이며
$$
\begin{gathered}
Q = \begin{pmatrix} 1/2 & 1/4 \\ 1/2 & 1/4 \end{pmatrix}, \\
R = \begin{pmatrix} 1/4 & 0 \\ 0 & 1/4 \end{pmatrix}
\end{gathered}
$$
이다.

**(2)** [[matrix-product|행렬의 곱]]의 (2)로 계산하면 $Q^2$의 두 행은 모두 $\bigl(\frac{1}{4} + \frac{1}{8},\ \frac{1}{8} + \frac{1}{16}\bigr) = \bigl(\frac{3}{8},\ \frac{3}{16}\bigr)$이어서 $Q^2 = \frac{3}{4} Q$이다. $Q^n = (3/4)^{n-1}Q$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)와 [[matrix-product-properties|행렬 곱의 성질]]의 (3)에 의해
$$
\begin{aligned}
Q^{n+1} &= Q^n Q = (3/4)^{n-1} Q^2 \\
&= (3/4)^{n-1} \cdot \tfrac{3}{4} Q = (3/4)^n Q
\end{aligned}
$$
이므로 귀납법으로 모든 자연수 $n$에서 성립한다. $Qc_2 = \begin{pmatrix} 3/4 \\ 3/4 \end{pmatrix}$이므로 $Q^n c_2$의 두 성분은 $(3/4)^{n-1} \cdot \frac{3}{4} = (3/4)^n$이고, $n = 0$에서도 $Q^0 c_2 = c_2$이다. [[absorption-is-certain|흡수는 확실하다]]의 (3)의 (ii)에 의해 $i \in \{2, 3\}$이면 $0$ 이상인 모든 $n$에서 $P_i^{A_P}(T > n) = (3/4)^n$이다.

**(3)** $I_2 - Q = \begin{pmatrix} 1/2 & -1/4 \\ -1/2 & 3/4 \end{pmatrix}$이고 $C = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$로 두면
$$
\begin{aligned}
(I_2 - Q)C &= \begin{pmatrix} \frac{3}{2} - \frac{1}{2} & \frac{1}{2} - \frac{1}{2} \\ -\frac{3}{2} + \frac{3}{2} & -\frac{1}{2} + \frac{3}{2} \end{pmatrix} \\
&= I_2
\end{aligned}
$$
이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $N = (I_2 - Q)^{-1} = C$이다. [[expected-time-to-absorption|흡수까지 걸리는 시간의 기댓값]]의 (2)에 의해 $\mathbb{E}_2^{A_P}(T) = 3 + 1 = 4$, $\mathbb{E}_3^{A_P}(T) = 2 + 2 = 4$이다. 같은 항목의 (4)에 의해 이 값은 $\sum_{n=0}^{\infty} (3/4)^n$이고, [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)의 (ii)에 의해 $\frac{1}{1 - 3/4} = 4$로 같다.

**(4)** 행렬의 곱을 계산하면
$$
N R = \begin{pmatrix} 3/4 & 1/4 \\ 1/2 & 1/2 \end{pmatrix}
$$
이다. [[absorption-probabilities|흡수 확률과 근본 행렬]]의 (5)의 (ii)에 의해 $(P^n)_{2,1} \to \frac{3}{4}$, $(P^n)_{2,4} \to \frac{1}{4}$, $(P^n)_{3,1} \to \frac{1}{2}$, $(P^n)_{3,4} \to \frac{1}{2}$이다. 흡수는 확실하다의 (4)에 의해 열 $j \in \{2, 3\}$의 성분은 모든 행에서 $0$으로 수렴한다. 흡수 상태와 흡수 연쇄의 (1)에 의해 첫 행과 넷째 행은 모든 $n$에서 각각 $(1, 0, 0, 0)$, $(0, 0, 0, 1)$이어서 그 값으로 수렴한다. 정리하면 극한은
$$
\begin{pmatrix} 1 & 0 & 0 & 0 \\ 3/4 & 0 & 0 & 1/4 \\ 1/2 & 0 & 0 & 1/2 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$
의 성분이다.
:::

:::exercise[머무는 동안의 비용과 끝에서 받는 값]
$P$가 $r \times r$ 전이행렬, $A \subseteq \{1, \dots, r\}$이고 $A$ 밖의 모든 상태에서 $A$에 갈 수 있으며 $t \ge 1$이라 하자. $g : A \to \mathbb{R}$, $h : \{1, \dots, r\} - A \to \mathbb{R}$에 대하여 $(g, h)$의 경계값 문제의 해를 $f$라 하자.

1. $A$ 밖의 모든 상태 $x$에서
   $$
   \begin{aligned}
   f(x) &= \mathbb{E}_x^A(g(X_T)) \\
   &\quad + \sum_{y \notin A} h(y)\, \mathbb{E}_x^A(V_y)
   \end{aligned}
   $$
   임을 증명하라. $V_y$는 $A$에 닿기 전 $y$의 방문 횟수이고, 합은 $A$ 밖의 상태 $y$ 전체에 대한 것이다.
2. 문제 1의 $P$에서 $A = A_P$, $g(1) = 0$, $g(4) = 12$, $h(2) = 1$, $h(3) = 2$로 두고 $f$를 구하라. 경계값 문제의 식에 넣어 확인하라.
:::

:::solution
**(1)** [[boundary-value-problem-for-absorbing-chains|흡수 연쇄의 경계값 문제]]의 (1)에 의해 해 $f$는 하나뿐이고 그 열은 $F = N_A(R_A G + H)$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (1), (2)에 의해 $F = N_A R_A G + N_A H$이다. 경계값 문제의 (2)에 의해 $x = \tau(\kappa)$이면 $(N_A R_A G)_\kappa = \mathbb{E}_x^A(g(X_T))$이다. [[matrix-product|행렬의 곱]]의 (2)와 [[expected-number-of-visits|방문 횟수의 기댓값과 근본 행렬]]의 (3)에 의해
$$
\begin{aligned}
(N_A H)_\kappa &= \sum_{l=1}^{t} (N_A)_{\kappa,l}\, h(\tau(l)) \\
&= \sum_{l=1}^{t} h(\tau(l))\, \mathbb{E}_x^A(V_{\tau(l)})
\end{aligned}
$$
이고, $\tau$는 $\{1, \dots, t\}$에서 $A$ 밖의 상태 전체로의 전단사이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)과 (2)의 (ii)에 의해 이것은 $\sum_{y \notin A} h(y)\, \mathbb{E}_x^A(V_y)$이다. 두 식을 더하면 등식을 얻는다. 곧 $f(x)$는 흡수될 때까지 일시 상태 $y$에 머물 때마다 $h(y)$를 받고 끝에 $g(X_T)$를 받는 양의 기댓값이다.

**(2)** 문제 1에서 $N = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$, $N R = \begin{pmatrix} 3/4 & 1/4 \\ 1/2 & 1/2 \end{pmatrix}$이고 $G = \begin{pmatrix} 0 \\ 12 \end{pmatrix}$, $H = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$이다.
$$
\begin{gathered}
N R G = \begin{pmatrix} 3 \\ 6 \end{pmatrix}, \\
N H = \begin{pmatrix} 3 + 2 \\ 2 + 4 \end{pmatrix} = \begin{pmatrix} 5 \\ 6 \end{pmatrix}
\end{gathered}
$$
이므로 $f(2) = 8$, $f(3) = 12$이다. 경계값 문제의 식에 넣으면
$$
\begin{aligned}
f(2) &= \tfrac{1}{2} \cdot 8 + \tfrac{1}{4} \cdot 12 \\
&\quad + \tfrac{1}{4} \cdot 0 + 1 = 8, \\
f(3) &= \tfrac{1}{2} \cdot 8 + \tfrac{1}{4} \cdot 12 \\
&\quad + \tfrac{1}{4} \cdot 12 + 2 = 12
\end{aligned}
$$
으로 맞는다. 상태 $2$에서 출발하면 끝에서 받는 값의 기댓값이 $3$, 머무는 동안 받는 값의 기댓값이 $5$이다.
:::

:::exercise[제자리에 머무는 확률로 본 방문 횟수의 하한]
$P$가 흡수 연쇄이고 $t \ge 1$이며 $i = \tau(\kappa)$가 일시 상태라 하자. 
$$
N_{\kappa,\kappa} \ge \frac{1}{1 - p_{i,i}}
$$
임을 증명하라. 곧 흡수되기 전 $i$의 방문 횟수의 기댓값은 $\frac{1}{1 - p_{i,i}}$ 이상이다.
:::

:::solution
$i$는 흡수 상태가 아니므로 $p_{i,i} \ne 1$이고, [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (iii)에 의해 $p_{i,i} \le 1$이므로 $p_{i,i} < 1$이다. 따라서 오른쪽이 정해지고 $1 - p_{i,i} > 0$이다.

[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 (3)에 의해 $A_P$에 대해 (H)가 성립하므로 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (5)에 의해 $N = I_t + QN$이다. [[matrix-product|행렬의 곱]]의 (2)에 의해
$$
N_{\kappa,\kappa} = 1 + \sum_{l=1}^{t} Q_{\kappa,l}\, N_{l,\kappa}
$$
이다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (2)의 (i)에 의해 $Q \ge O$이고 근본 행렬의 (3)에 의해 $N \ge O$이므로 합의 항은 모두 $0$ 이상이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii), (5)의 (iii), (1)의 (iii)에 의해 합은 $l = \kappa$인 항 $Q_{\kappa,\kappa} N_{\kappa,\kappa}$ 이상이고, $Q_{\kappa,\kappa} = p_{i,i}$이므로
$$
N_{\kappa,\kappa} \ge 1 + p_{i,i}\, N_{\kappa,\kappa}
$$
이다. $(1 - p_{i,i}) N_{\kappa,\kappa} \ge 1$의 양변을 양수 $1 - p_{i,i}$로 나누면 된다. [[expected-number-of-visits|방문 횟수의 기댓값과 근본 행렬]]의 (3)에 의해 $N_{\kappa,\kappa} = \mathbb{E}_i^{A_P}(V_i)$이다.

문제 1의 $P$에서는 $N_{1,1} = 3 \ge \frac{1}{1 - 1/2} = 2$, $N_{2,2} = 2 \ge \frac{1}{1 - 1/4} = \frac{4}{3}$이다. 문제 6의 상태 $2$에서는 등호가 성립한다.
:::

:::exercise[불리한 도박에서 이길 확률과 z/M]
[[gamblers-ruin|도박꾼의 파산]]의 연쇄에서 $1 \le z \le M - 1$이라 하자. $p < \frac{1}{2}$이면 $w_z < \frac{z}{M}$이고, $p > \frac{1}{2}$이면 $w_z > \frac{z}{M}$임을 증명하라.
:::

:::solution
$p \ne \frac{1}{2}$이므로 도박꾼의 파산의 (2)에 의해 $\rho > 0$, $\rho \ne 1$이고 $w_z = \frac{\rho^z - 1}{\rho^M - 1}$이다. 자연수 $k$마다 $S_k = \sum_{n=0}^{k-1} \rho^n$으로 두면 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)의 (i)에 의해 $S_k = \frac{1 - \rho^k}{1 - \rho} = \frac{\rho^k - 1}{\rho - 1}$이므로 $w_z = \frac{S_z}{S_M}$이다. 모든 항이 양수이므로 $S_k > 0$이다.

**평균의 단조성.** $a_k = S_k / k$로 둔다. 같은 항목의 (2)와 (5)에 의해
$$
\begin{aligned}
&k\, S_{k+1} - (k + 1) S_k \\
&\quad = k\rho^k - S_k = \sum_{n=0}^{k-1} (\rho^k - \rho^n)
\end{aligned}
$$
이다. $\rho > 1$이면 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iv)에 의해 $(\rho^n)$은 지수가 커질 때 엄밀히 커지므로 $0 \le n \le k - 1$에서 $\rho^k - \rho^n > 0$이고, 위 합은 양수이다. 따라서 $a_{k+1} > a_k$이다. $0 < \rho < 1$이면 같은 이유로 $\rho^k - \rho^n < 0$이고 $a_{k+1} < a_k$이다.

**결론.** $p < \frac{1}{2}$이면 $q > p$이므로 $\rho > 1$이고, $z < M$에서 $a_z < a_{z+1} < \cdots < a_M$이다. 그러면
$$
w_z = \frac{z\, a_z}{M\, a_M} < \frac{z}{M}
$$
이다. $p > \frac{1}{2}$이면 $0 < \rho < 1$이고 $a_z > a_M$이므로 $w_z > \frac{z}{M}$이다. 도박꾼의 파산의 (2)에 의해 $p = \frac{1}{2}$이면 $w_z = \frac{z}{M}$이므로, 한 판이 불리하면 처음 돈이 얼마든 공정한 경우보다 이길 확률이 엄밀히 작다.
:::

:::exercise[좌우가 대칭인 흡수 연쇄]
$r \ge 3$이고 $P$가 $r \times r$ 흡수 연쇄이며 $A_P = \{1, r\}$이라 하자. 모든 상태 $i$, $j$에서 $p_{r+1-i,\, r+1-j} = p_{i,j}$라 한다.

1. 모든 상태 $i$에서 $P_i^{A_P}(X_T = r) = P_{r+1-i}^{A_P}(X_T = 1)$임을 증명하라.
2. $r$이 홀수이면 가운데 상태 $m = \frac{r + 1}{2}$에서 $P_m^{A_P}(X_T = r) = \frac{1}{2}$임을 증명하라.
:::

:::solution
$A = A_P$로 두고, 상태 $i$에 $i' = r + 1 - i$를 대응시킨다. 이 대응은 $\{1, \dots, r\}$에서 자기 자신으로의 전단사이고 $(i')' = i$이다. $1' = r$, $r' = 1$이므로 $i \notin A$이면 $i' \notin A$이고, 이 대응은 $A$ 밖의 상태 전체에서 자기 자신으로의 전단사이다.

**(1)** $\varphi(i) = P_i^{A}(X_T = r)$, $\psi(i) = P_{i'}^{A}(X_T = 1)$로 둔다. [[first-step-equations|첫걸음 방정식]]의 (1)에 의해 모든 상태 $i$에서
$$
\varphi(i) = p_{i,r} + \sum_{y \notin A} p_{i,y}\, \varphi(y)
$$
이다. 같은 (1)을 상태 $i'$과 $a = 1$에 쓰고, $A$ 밖의 상태 $z$에 $z'$을 대응시키는 전단사로 합의 변수 $y$를 $z'$으로 바꾸면([[sum-over-a-finite-set|유한집합 위의 합]]의 (3))
$$
\begin{aligned}
\psi(i) &= p_{i',1} + \sum_{y \notin A} p_{i',y}\, P_y^A(X_T = 1) \\
&= p_{i',1} + \sum_{z \notin A} p_{i',z'}\, \psi(z)
\end{aligned}
$$
이다($P_{z'}^A(X_T = 1) = \psi(z)$). 대칭 가정에 의해 $p_{i',1} = p_{i',r'} = p_{i,r}$이고 $p_{i',z'} = p_{i,z}$이므로, $\psi$도 $\varphi$와 같은 식을 만족한다.

$g(1) = 0$, $g(r) = 1$로 두면 $\sum_{a \in A} p_{x,a}\, g(a) = p_{x,r}$이다(유한집합 위의 합의 (5)의 (i)과 (1)의 (iii)). 따라서 $\varphi$와 $\psi$를 $A$ 밖의 상태로 제한한 것은 둘 다 $(g, 0)$의 경계값 문제의 해이다. $r \ge 3$이므로 상태 $2$는 흡수 상태가 아니어서 $t \ge 1$이고, [[boundary-value-problem-for-absorbing-chains|흡수 연쇄의 경계값 문제]]의 (1)에 의해 해는 하나뿐이므로 $A$ 밖의 모든 상태에서 $\varphi = \psi$이다. $A$의 상태에서는, [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 (1)에 의해 $1$과 $r$의 행은 대각성분만 $1$이고 나머지가 $0$이어서 첫걸음 방정식의 (1)의 합이 $0$이므로 $\varphi(1) = p_{1,r} = 0 = p_{r,1} = \psi(1)$, $\varphi(r) = p_{r,r} = 1 = p_{1,1} = \psi(r)$이다.

**(2)** $r$이 홀수이면 $m$은 정수이고 $m' = m$이며 $2 \le m \le r - 1$이어서 $m$은 일시 상태이다. (1)에 의해 $P_m^A(X_T = r) = P_m^A(X_T = 1)$이다. $s = 2$, $\sigma(1) = 1$, $\sigma(2) = r$이므로 [[absorption-probabilities|흡수 확률과 근본 행렬]]의 (1), (2)에 의해 두 확률의 합은 $1$이다. 따라서 둘 다 $\frac{1}{2}$이다.
:::

:::exercise[한 걸음에 흡수될 수 없는데 더 빨리 흡수되는 상태]
$$
P = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 1/10 & 9/10 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}
$$
이 흡수 연쇄임을 보이고, $N$, $R$과 일시 상태마다의 $\mathbb{E}_i^{A_P}(T)$를 구하라. 이것으로 "$R$의 행이 영행인 일시 상태에서는 $R$의 행이 영행이 아닌 일시 상태보다 흡수까지 오래 걸린다"가 거짓임을 보여라.
:::

:::solution
$p_{1,1} = 1$이고 $p_{2,2} = \frac{9}{10}$, $p_{3,3} = p_{4,4} = 0$이므로 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 정의에 의해 $A_P = \{1\}$이다. $p_{2,1} > 0$, $p_{4,1} > 0$이고 $(P^2)_{3,1} \ge p_{3,4} p_{4,1} = 1 > 0$([[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (i))이므로 [[accessible-states|갈 수 있는 상태]]의 (5)의 (ii)에 의해 모든 상태에서 $A_P$에 갈 수 있고, $P$는 흡수 연쇄이다. $\tau(1) = 2$, $\tau(2) = 3$, $\tau(3) = 4$, $\sigma(1) = 1$이고
$$
\begin{gathered}
Q = \begin{pmatrix} 9/10 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}, \\
R = \begin{pmatrix} 1/10 \\ 0 \\ 1 \end{pmatrix}
\end{gathered}
$$
이다. $C = \begin{pmatrix} 10 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$로 두면 $I_3 - Q = \begin{pmatrix} 1/10 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$과 곱해 $(I_3 - Q)C = I_3$이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $N = C$이다. [[expected-time-to-absorption|흡수까지 걸리는 시간의 기댓값]]의 (2)에 의해
$$
\begin{aligned}
\mathbb{E}_2^{A_P}(T) &= 10, \\
\mathbb{E}_3^{A_P}(T) &= 1 + 1 = 2, \\
\mathbb{E}_4^{A_P}(T) &= 1
\end{aligned}
$$
이다.

$R$의 둘째 행(상태 $3$)은 영행이어서 상태 $3$에서는 한 걸음에 흡수될 수 없다. 그런데 $\mathbb{E}_3^{A_P}(T) = 2 < 10 = \mathbb{E}_2^{A_P}(T)$이고, 상태 $2$의 $R$의 행 $(1/10)$은 영행이 아니다. 따라서 주장은 거짓이다. 상태 $3$은 반드시 두 걸음에 흡수되지만, 상태 $2$는 한 걸음에 흡수될 확률이 작아 제자리에 오래 머문다. 여기서 $N_{1,1} = 10 = \frac{1}{1 - 9/10}$이어서 문제 3의 부등식은 등호이다.
:::
