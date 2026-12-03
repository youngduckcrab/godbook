---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.1절 Introduction, 연습문제 19 (p.415)"
added: 2026-11-26
---

:::exercise[세 시각 안에 상태 3 에 들르는 확률]
$$
P = \begin{pmatrix} 1/2 & 1/2 & 0 \\ 1/4 & 1/2 & 1/4 \\ 0 & 1/2 & 1/2 \end{pmatrix}
$$
이고 $u = (1, 0, 0)$이라 하자. $X_0, X_1, X_2, X_3$이 이산 확률공간 $(\Omega, m)$ 위의 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄이다.

1. $P^2$, $P^3$의 첫 행을 구하고, $X_2$와 $X_3$의 분포를 구하라.
2. $P_m(X_3 = 3)$을 $\Omega_3(1, 3)$의 경로를 따른 곱의 합으로 다시 구하라.
3. 시각 $0, 1, 2, 3$ 가운데 어느 때 상태 $3$에 있을 확률을 구하라.
:::

:::solution
**(1)** [[matrix-product|행렬의 곱]]의 (2)와 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)로 계산하면 $P^2$의 첫 행은
$$
\begin{aligned}
&\bigl(\tfrac{1}{4} + \tfrac{1}{8},\ \tfrac{1}{4} + \tfrac{1}{4},\ \tfrac{1}{8}\bigr) \\
&\quad = \bigl(\tfrac{3}{8},\ \tfrac{1}{2},\ \tfrac{1}{8}\bigr)
\end{aligned}
$$
이고, $P^3 = P^2 P$의 첫 행은
$$
\begin{aligned}
&\bigl(\tfrac{3}{16} + \tfrac{1}{8},\ \tfrac{3}{16} + \tfrac{1}{4} + \tfrac{1}{16},\ \tfrac{1}{8} + \tfrac{1}{16}\bigr) \\
&\quad = \bigl(\tfrac{5}{16},\ \tfrac{1}{2},\ \tfrac{3}{16}\bigr)
\end{aligned}
$$
이다. $u$는 $1$에 몰린 확률벡터이므로 $uP^n$은 $P^n$의 첫 행이고, [[n-step-transition-probabilities|n 단계 전이확률]]의 (1)에 의해 $X_2$는 상태 $1, 2, 3$에 각각 확률 $\frac{3}{8}, \frac{1}{2}, \frac{1}{8}$로, $X_3$은 $\frac{5}{16}, \frac{1}{2}, \frac{3}{16}$으로 있다.

**(2)** 시각 $0$에 $1$, 시각 $3$에 $3$인 경로 가운데 따른 곱이 $0$이 아닌 것은, $p_{1,3} = p_{3,1} = 0$이므로 한 걸음에 $1$과 $3$ 사이를 오갈 수 없어 $1, 1, 2, 3$과 $1, 2, 2, 3$과 $1, 2, 3, 3$뿐이다. 나머지 경로에는 $p_{1,3}$이나 $p_{3,1}$이 곱해져 있으므로 [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 따른 곱이 $0$이다. 세 경로의 따른 곱은 각각 $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{4}$, $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{4}$, $\frac{1}{2} \cdot \frac{1}{4} \cdot \frac{1}{2}$로 모두 $\frac{1}{16}$이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (3)에 의해 $(P^3)_{1,3} = \frac{3}{16}$이고, n 단계 전이확률의 (1)에 의해 이것이 $P_m(X_3 = 3)$이다. (1)의 값과 같다.

**(3)** $t = 0, 1, 2, 3$마다 $G_t = \{X_t = 3\}$으로 두고 $G = G_0 \cup G_1 \cup G_2 \cup G_3$, $H = G_2 \cup G_3$이라 하자. n 단계 전이확률의 (1)에 의해 $P_m(G_0) = u_3 = 0$이고 $P_m(G_1) = (uP)_3 = p_{1,3} = 0$이다. $G - H \subseteq G_0 \cup G_1$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)과 (7)의 (i)에 의해 $0 \le P_m(G - H) \le 0$이고, (1)에 의해 $P_m(G) = P_m(H) + P_m(G - H) = P_m(H)$이다. 확률의 기본 성질의 (4)에 의해
$$
\begin{aligned}
&P_m(H) \\
&\ = P_m(X_2 = 3) + P_m(X_3 = 3) \\
&\qquad - P_m(X_2 = 3, X_3 = 3)
\end{aligned}
$$
이다. n 단계 전이확률의 (4)($a = 2$, $b = 3$)에 의해 $P_m(X_2 = 3, X_3 = 3) = (uP^2)_3\, p_{3,3} = \frac{1}{8} \cdot \frac{1}{2} = \frac{1}{16}$이므로, 답은 $\frac{1}{8} + \frac{3}{16} - \frac{1}{16} = \frac{1}{4}$이다.
:::

:::exercise[한 상태에 계속 머무는 확률]
$X_0, \dots, X_N$이 이산 확률공간 $(\Omega, m)$ 위의 처음 분포 $u$, 전이행렬 $P$($r \times r$)의 마르코프 연쇄이고, $a$, $n$이 $0$ 이상인 정수이며 $a + n \le N$이라 하자. 상태 $i$에 대하여
$$
\begin{aligned}
&P_m(X_a = i, X_{a+1} = i, \dots, X_{a+n} = i) \\
&\quad = (uP^a)_i\, p_{i,i}^{\,n}
\end{aligned}
$$
임을 증명하라. 또 $P_m(X_a = i) > 0$이면 $X_a = i$라는 조건 아래 시각 $a + n$까지 $i$에 머물 확률이 $p_{i,i}^{\,n}$임을 보여라.
:::

:::solution
$E = \{\alpha \in \Omega_a : \alpha(a) = i\}$로 두고, $n$단계 경로 가운데 모든 시각의 값이 $i$인 것을 $\kappa$라 하여 $F = \{\beta \in \Omega_{N-a} : \beta|_{\{0, \dots, n\}} = \kappa\}$로 둔다($n \le N - a$이므로 정해진다). [[markov-property|마르코프 성질]]의 $A_E$, $B_F$에 대하여 $\xi \in A_E$인 것은 $X_a(\xi) = i$일 때이고, $\xi \in B_F$인 것은 $0 \le s \le n$인 모든 $s$에서 $X_{a+s}(\xi) = i$일 때이다. 따라서 구하는 사건은 $A_E \cap B_F$이다.

$E$의 모든 원소는 시각 $a$에 $i$에 있으므로 마르코프 성질의 (1)의 (ii)에 의해 $P_m(A_E \cap B_F) = P_m(A_E)\, P_{i,N-a}(F)$이다. 마르코프 성질의 (1)의 (i)과 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 (5)에 의해 $P_m(A_E) = P_{u,a}(E) = (uP^a)_i$이다. 경로 공간의 (3)의 (i)과 (1)의 (iii)에 의해
$$
P_{i,N-a}(F) = m_{i,n}(\kappa) = \theta_P(\kappa)
$$
이고, $\theta_P(\kappa)$는 모든 항이 $p_{i,i}$인 길이 $n$인 열의 곱이므로 [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 $p_{i,i}^{\,n}$이다. 이것으로 등식이 증명되었다.

$P_m(X_a = i) > 0$이면 $A_E = \{X_a = i\}$이고 $A_E \cap B_F \subseteq A_E$이므로, [[conditional-probability|조건부 확률]]의 정의에 의해 조건부 확률은 $\frac{(uP^a)_i\, p_{i,i}^{\,n}}{P_m(X_a = i)}$이다. [[n-step-transition-probabilities|n 단계 전이확률]]의 (1)에 의해 분모는 $(uP^a)_i$이므로 이 값은 $p_{i,i}^{\,n}$이다. 이것은 마르코프 성질의 (2)의 (i)로도 바로 얻는다.
:::

:::exercise[짝수 시각만 본 연쇄]
$X_0, \dots, X_N$이 이산 확률공간 $(\Omega, m)$ 위의 처음 분포 $u$, 전이행렬 $P$($r \times r$)의 마르코프 연쇄이고, $M$이 $2M \le N$인 $0$ 이상인 정수라 하자. $0 \le k \le M$인 정수 $k$마다 $Z_k = X_{2k}$로 두면 $Z_0, \dots, Z_M$은 처음 분포 $u$, 전이행렬 $P^2$의 마르코프 연쇄임을 증명하라.
:::

:::solution
[[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 $P^2$은 전이행렬이다. $0 \le K \le M$인 정수 $K$에 대한 귀납법으로, 모든 $\kappa \in \Omega_K$에서 다음 등식(이것을 등식 (*)라 부른다)이 성립함을 보인다.
$$
\begin{aligned}
&P_m(Z_0 = \kappa(0), \dots, Z_K = \kappa(K)) \\
&\quad = u_{\kappa(0)}\, \theta_{P^2}(\kappa)
\end{aligned}
$$
$K = M$인 경우가 [[markov-chain|마르코프 연쇄]]의 정의(전이행렬 $P^2$)이다.

$K = 0$이면 왼쪽은 $P_m(X_0 = \kappa(0))$이고, 마르코프 연쇄의 (1)의 (ii)에 의해 $u_{\kappa(0)}$이다. 오른쪽의 $\theta_{P^2}(\kappa)$는 빈 곱 $1$이다.

$K < M$이고 $K$에서 (*)가 성립한다고 하자. $\kappa \in \Omega_{K+1}$이라 하고 $\kappa' = \kappa|_{\{0, \dots, K\}}$, $a = 2K$, $i = \kappa(K)$, $j = \kappa(K+1)$로 둔다. $a + 2 = 2(K + 1) \le 2M \le N$이다.
$$
\begin{aligned}
E &= \{\alpha \in \Omega_a : \alpha(2h) = \kappa(h) \\
&\qquad (0 \le h \le K)\}, \\
F &= \{\beta \in \Omega_{N-a} : \beta(2) = j\}
\end{aligned}
$$
으로 두면, [[markov-property|마르코프 성질]]의 기호로 $A_E = \{Z_0 = \kappa(0), \dots, Z_K = \kappa(K)\}$이고 $B_F = \{X_{a+2} = j\}$이다. $E$의 원소는 모두 $\alpha(a) = \kappa(K) = i$이므로 마르코프 성질의 (1)의 (ii)에 의해
$$
P_m(A_E \cap B_F) = P_m(A_E)\, P_{i,N-a}(F)
$$
이다. [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 (3)의 (ii)($k = 2$)와 (5)에 의해 $P_{i,N-a}(F) = P_{i,2}(\{\omega \in \Omega_2 : \omega(2) = j\}) = (P^2)_{i,j}$이다. 귀납 가정에 의해 $P_m(A_E) = u_{\kappa(0)}\, \theta_{P^2}(\kappa')$이고, [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (2)에 의해 $\theta_{P^2}(\kappa) = \theta_{P^2}(\kappa')\, (P^2)_{i,j}$이다. $A_E \cap B_F$는 (*)의 왼쪽의 사건($K + 1$)이므로
$$
\begin{aligned}
&P_m(Z_0 = \kappa(0), \dots, Z_{K+1} = j) \\
&\quad = u_{\kappa(0)}\, \theta_{P^2}(\kappa') \, (P^2)_{i,j} \\
&\quad = u_{\kappa(0)}\, \theta_{P^2}(\kappa)
\end{aligned}
$$
이다.
:::

:::exercise[두 상태를 하나로 합친 연쇄]
$P$가 $3 \times 3$ 전이행렬이고 $p_{2,1} = p_{3,1}$이라 하자. $f : \{1, 2, 3\} \to \{1, 2\}$를 $f(1) = 1$, $f(2) = f(3) = 2$로 정한다. $X_0, \dots, X_N$이 이산 확률공간 $(\Omega, m)$ 위의 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄이고 $Z_t = f(X_t)$($0 \le t \le N$)라 하자.
$$
\begin{gathered}
u' = (u_1,\ u_2 + u_3), \\
P' = \begin{pmatrix} p_{1,1} & p_{1,2} + p_{1,3} \\ p_{2,1} & 1 - p_{2,1} \end{pmatrix}
\end{gathered}
$$
으로 두면 $Z_0, \dots, Z_N$이 처음 분포 $u'$, 전이행렬 $P'$의 마르코프 연쇄임을 증명하라.
:::

:::solution
$u' \ge O$, $u'_1 + u'_2 = 1$이고 $P' \ge O$이며 $P'$의 행의 합은 $p_{1,1} + p_{1,2} + p_{1,3} = 1$과 $p_{2,1} + (1 - p_{2,1}) = 1$이므로, $u'$은 확률벡터, $P'$은 전이행렬이다([[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (iii)에 의해 $p_{2,1} \le 1$).

**한 걸음의 식.** 모든 상태 $x \in \{1, 2, 3\}$와 $b \in \{1, 2\}$에서
$$
\sum_{y \in \{1, 2, 3\},\ f(y) = b} p_{x,y} = p'_{f(x), b}
$$
이다. $x = 1$이면 두 변은 $b = 1$일 때 $p_{1,1}$, $b = 2$일 때 $p_{1,2} + p_{1,3}$이다. $x \in \{2, 3\}$이면 가정에 의해 $p_{x,1} = p_{2,1}$이고, $b = 1$일 때 두 변은 $p_{2,1}$, $b = 2$일 때 왼쪽은 $p_{x,2} + p_{x,3} = 1 - p_{x,1} = 1 - p_{2,1}$이다.

**경로의 질량.** $\{1, 2\}$에 값을 갖는 $n$단계 경로 $\kappa$마다 $B_\kappa = \{\omega \in \Omega_n : f(\omega(t)) = \kappa(t)\ (0 \le t \le n)\}$로 두고($\Omega_n$은 상태 $\{1, 2, 3\}$의 것), $n$에 대한 귀납법으로 다음 등식(이것을 등식 (*)라 부른다)을 보인다.
$$
\sum_{\omega \in B_\kappa} m_{u,n}(\omega) = u'_{\kappa(0)}\, \theta_{P'}(\kappa)
$$
$n = 0$이면 $B_\kappa$는 시각 $0$의 값 $x$가 $f(x) = \kappa(0)$인 경로들이고, [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 (1)의 (iii)에 의해 왼쪽은 $\kappa(0) = 1$이면 $u_1$, $\kappa(0) = 2$이면 $u_2 + u_3$이어서 $u'_{\kappa(0)}$이다.

$n$에서 (*)가 성립하고 $\kappa$가 $\{1, 2\}$에 값을 갖는 $(n + 1)$단계 경로라 하자. $\kappa' = \kappa|_{\{0, \dots, n\}}$, $b = \kappa(n+1)$, $Y = \{y : f(y) = b\}$로 둔다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (1)의 (iii)에 의해 $\eta$에 순서쌍 $(\eta|_{\{0, \dots, n\}}, \eta(n+1))$을 대응시키는 전단사는 $B_\kappa$를 $B_{\kappa'} \times Y$ 위로 옮기고, 같은 항목의 (2)에 의해 $m_{u,n+1}(\eta) = m_{u,n}(\eta|_{\{0, \dots, n\}})\, p_{\eta(n), \eta(n+1)}$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (3), (7), (4)의 (i)과 한 걸음의 식에 의해
$$
\begin{aligned}
&\sum_{\eta \in B_\kappa} m_{u,n+1}(\eta) \\
&\ = \sum_{\omega \in B_{\kappa'}} m_{u,n}(\omega) \sum_{y \in Y} p_{\omega(n), y} \\
&\ = \sum_{\omega \in B_{\kappa'}} m_{u,n}(\omega)\, p'_{\kappa(n), b}
\end{aligned}
$$
이다($\omega \in B_{\kappa'}$이면 $f(\omega(n)) = \kappa(n)$). 유한집합 위의 합의 (4)의 (i)과 귀납 가정, 그리고 경로의 합의 (2)를 $P'$에 쓰면 이것은 $u'_{\kappa(0)}\, \theta_{P'}(\kappa')\, p'_{\kappa(n), b} = u'_{\kappa(0)}\, \theta_{P'}(\kappa)$이다.

**결론.** $\{1, 2\}$에 값을 갖는 $N$단계 경로 $\kappa$마다 $\{Z_0 = \kappa(0), \dots, Z_N = \kappa(N)\} = \{\hat{X} \in B_\kappa\}$이므로, [[markov-chain|마르코프 연쇄]]의 (1)의 (i)과 경로 공간의 (1)의 (ii), (*)에 의해
$$
\begin{aligned}
&P_m(Z_0 = \kappa(0), \dots, Z_N = \kappa(N)) \\
&\quad = P_{u,N}(B_\kappa) = u'_{\kappa(0)}\, \theta_{P'}(\kappa)
\end{aligned}
$$
이다. 이것이 마르코프 연쇄의 정의이다.
:::

:::exercise[합친 상태가 마르코프 연쇄가 되지 않는 예]
$$
P = \begin{pmatrix} 1/2 & 1/4 & 1/4 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}
$$
이고 $u = (0, \tfrac{1}{2}, \tfrac{1}{2})$이며, $X_0, X_1, X_2$가 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄라 하자. 문제 4의 $f$로 $Z_t = f(X_t)$를 정하면 $Z_0, Z_1, Z_2$는 어떤 처음 분포와 전이행렬로도 마르코프 연쇄가 아님을 보여라.
:::

:::solution
이 $P$에서는 $p_{2,1} = 0 \ne 1 = p_{3,1}$이어서 문제 4의 가정이 성립하지 않는다.

[[n-step-transition-probabilities|n 단계 전이확률]]의 (1)에 의해 $P_m(X_0 = 1) = u_1 = 0$이므로 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P_m(Z_0 = 2) = 1$이다. $\{Z_0 = 2, Z_1 = 1\}$은 서로소인 두 사건 $\{X_0 = 2, X_1 = 1\}$과 $\{X_0 = 3, X_1 = 1\}$의 합집합이므로, 확률의 기본 성질의 (3)과 n 단계 전이확률의 (4)($a = 0$, $b = 1$)에 의해
$$
\begin{aligned}
&P_m(Z_0 = 2, Z_1 = 1) \\
&\ = u_2\, p_{2,1} + u_3\, p_{3,1} = \tfrac{1}{2}
\end{aligned}
$$
이다. 확률의 기본 성질의 (4)의 첫 식에 의해 $P_m(Z_0 = 2, Z_1 = 2) = 1 - \frac{1}{2} = \frac{1}{2}$이다. 마찬가지로 $\{Z_0 = 2, Z_1 = 2, Z_2 = 1\}$은 $x, y \in \{2, 3\}$마다의 서로소인 사건 $\{X_0 = x, X_1 = y, X_2 = 1\}$ 네 개의 합집합이므로, 확률의 기본 성질의 (3)과 [[markov-chain|마르코프 연쇄]]의 (1)의 (ii)($k = 2$)에 의해
$$
\begin{aligned}
&P_m(Z_0 = 2, Z_1 = 2, Z_2 = 1) \\
&\ = \sum_{x, y \in \{2, 3\}} u_x\, p_{x,y}\, p_{y,1} = 0
\end{aligned}
$$
이다. $y = 2$이면 $p_{2,1} = 0$이고, $y = 3$이면 $p_{2,3} = p_{3,3} = 0$이어서 네 항이 모두 $0$이다.

$Z_0, Z_1, Z_2$가 처음 분포 $v$, 전이행렬 $P'$($2 \times 2$)의 마르코프 연쇄라고 하자. 마르코프 연쇄의 (2)의 (ii)를 $k = 0$, 경로 $(2)$에 쓰면 $p'_{2,1} = P_m(Z_1 = 1 \mid Z_0 = 2) = \frac{1/2}{1} = \frac{1}{2}$이고, $k = 1$, 경로 $(2, 2)$에 쓰면
$$
\begin{aligned}
p'_{2,1} &= P_m(Z_2 = 1 \mid Z_0 = 2, Z_1 = 2) \\
&= \frac{0}{1/2} = 0
\end{aligned}
$$
이다. 두 값이 다르므로 모순이다. $Z$의 값이 $2$라는 것만으로는 원래 상태가 $2$인지 $3$인지가 정해지지 않고, 그 전의 $Z$ 값이 그것을 알려 준다.
:::

:::exercise[모든 시각의 연쇄를 직접 만들기]
$P = \begin{pmatrix} 1/2 & 1/2 \\ 0 & 1 \end{pmatrix}$, $u = (1, 0)$이라 하자. 자연수 $k$에서 $m(k) = (1/2)^k$로 둔 $(\mathbb{N}, m)$ 위에서
$$
X(t, k) = \begin{cases} 1 & (t < k), \\ 2 & (t \ge k) \end{cases}
$$
로 함수 $X : \mathbb{Z}_{\ge 0} \times \mathbb{N} \to \{1, 2\}$를 정한다. $X$가 처음 분포 $u$, 전이행렬 $P$의 모든 시각의 마르코프 연쇄임을 증명하라.
:::

:::solution
[[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $m(k) = (1 - \frac{1}{2})(\frac{1}{2})^{k-1}$이므로 [[discrete-probability-space-examples|이산 확률공간의 예]]의 (2)($r = \frac{1}{2}$)에 의해 $(\mathbb{N}, m)$은 이산 확률공간이다. $N$을 $0$ 이상인 정수라 하고 $\omega \in \Omega_N$마다 $P_m(\hat{X} = \omega) = m_{u,N}(\omega)$임을 보이면 된다([[markov-chain|마르코프 연쇄]]의 정의).

$1 \le k \le N$인 $k$마다, 시각 $t < k$에서 $1$, $t \ge k$에서 $2$인 $N$단계 경로를 $\omega_k$라 하고, 모든 시각에서 $1$인 경로를 $\omega_\infty$라 하자. 모든 자연수 $\xi$에서 $X(0, \xi) = 1$이다. $\xi \le N$이면 $\hat{X}(\xi) = \omega_\xi$이고, $\xi \ge N + 1$이면 모든 $t \le N$에서 $t < \xi$이므로 $\hat{X}(\xi) = \omega_\infty$이다. 따라서
$$
\begin{aligned}
\{\hat{X} = \omega_k\} &= \{k\} \quad (1 \le k \le N), \\
\{\hat{X} = \omega_\infty\} &= \{\xi \in \mathbb{N} : N + 1 \le \xi\}
\end{aligned}
$$
이고, 나머지 $\omega$에서는 $\{\hat{X} = \omega\} = \emptyset$이다. 이산 확률공간의 예의 (2)의 (i)($k = N + 1$)에 의해 $P_m(\hat{X} = \omega_\infty) = (1/2)^N$이고, $P_m(\hat{X} = \omega_k) = (1/2)^k$이다.

이제 $m_{u,N}(\omega) = u_{\omega(0)}\, \theta_P(\omega)$를 구한다. $\theta_P(\omega_\infty)$는 모든 항이 $\frac{1}{2}$인 길이 $N$인 열의 곱이므로 [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 $(1/2)^N$이고, $u_1 = 1$이므로 $m_{u,N}(\omega_\infty) = (1/2)^N$이다. $\theta_P(\omega_k)$는 $p_{1,1} = \frac{1}{2}$이 $k - 1$개, $p_{1,2} = \frac{1}{2}$이 하나, $p_{2,2} = 1$이 $N - k$개 이어진 열의 곱이므로, 실수의 유한 곱의 (2)와 (4)에 의해 $(1/2)^{k-1} \cdot \frac{1}{2} \cdot 1 = (1/2)^k$이고 $m_{u,N}(\omega_k) = (1/2)^k$이다.

나머지 $\omega$에서는 $m_{u,N}(\omega) = 0$임을 보인다. $\omega(0) = 2$이면 $u_2 = 0$이다. $\omega(0) = 1$이면 $\omega \ne \omega_\infty$이므로 $\omega(t) = 2$인 시각이 있고, 그 가운데 가장 작은 것을 $k$라 하면 $1 \le k \le N$이다. $\omega \ne \omega_k$이므로 $t > k$이고 $\omega(t) = 1$인 시각이 있고, 그 가운데 가장 작은 것을 $t_0$이라 하면 $\omega(t_0 - 1) = 2$이다($t_0 - 1 = k$이거나, $t_0 - 1 > k$이고 $t_0$의 최소성에 의해 $\omega(t_0 - 1) \ne 1$). 그러면 $\theta_P(\omega)$의 한 항이 $p_{2,1} = 0$이므로 실수의 유한 곱의 (5)에 의해 $\theta_P(\omega) = 0$이다. 가장 작은 시각은 원소가 유한 개인 $\{0, \dots, N\}$의 공집합이 아닌 부분집합의 최솟값으로([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)) 잡았다.

따라서 모든 $\omega \in \Omega_N$에서 $P_m(\hat{X} = \omega) = m_{u,N}(\omega)$이다. 모든 $N$에서 성립하므로 $X$는 모든 시각의 마르코프 연쇄이다. 이 $P$는 두 행이 달라서 [[no-chain-for-all-times|모든 시각의 연쇄를 실을 이산 공간이 없는 예]]의 (2)의 가정을 만족하지 않는다.
:::
