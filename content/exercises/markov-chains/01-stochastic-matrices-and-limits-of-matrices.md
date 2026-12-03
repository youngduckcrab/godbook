---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, 연습문제 26 (p.445)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, Theorem 11.8 의 증명 (p.435)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.2절 Absorbing Markov Chains, 연습문제 21 (p.426)"
added: 2026-11-26
---

:::exercise[한 번 떠나면 돌아오지 않는 상태]
$3 \times 3$ 행렬
$$
P = \begin{pmatrix} 1/2 & 1/2 & 0 \\ 0 & 1/3 & 2/3 \\ 0 & 1 & 0 \end{pmatrix}
$$
에 대하여 다음에 답하라.

1. $P$가 전이행렬임을 확인하고 $P^2$을 구하라.
2. $(P^2)_{1,3}$을 $\Omega_2(1, 3)$의 경로를 따른 곱의 합으로 다시 구하라.
3. $0$ 이상인 모든 정수 $n$에서 $(P^n)_{2,1} = (P^n)_{3,1} = 0$임을 증명하라. 상태 $2$에서 상태 $1$로 갈 수 있는가?
4. $0$ 이상인 모든 정수 $n$에서 $(P^n)_{1,1} = (1/2)^n$임을 증명하고, 자연수 $n$에서의 값이 $(P^n)_{1,1}$인 수열의 극한을 구하라.
:::

:::solution
**(1)** 성분이 모두 $0$ 이상이고 행의 합이 $\frac{1}{2} + \frac{1}{2} = 1$, $\frac{1}{3} + \frac{2}{3} = 1$, $1$이므로 [[stochastic-matrix|확률벡터와 전이행렬]]의 정의에 의해 $P$는 전이행렬이다. [[matrix-product|행렬의 곱]]의 (2)로 성분을 계산하면
$$
P^2 = \begin{pmatrix} 1/4 & 5/12 & 1/3 \\ 0 & 7/9 & 2/9 \\ 0 & 1/3 & 2/3 \end{pmatrix}
$$
이다. 예를 들어 $(1, 2)$ 성분은 $\frac{1}{2} \cdot \frac{1}{2} + \frac{1}{2} \cdot \frac{1}{3} + 0 \cdot 1 = \frac{5}{12}$이고, $(2, 2)$ 성분은 $0 + \frac{1}{3} \cdot \frac{1}{3} + \frac{2}{3} \cdot 1 = \frac{7}{9}$이다. 행의 합이 모두 $1$인 것은 확률벡터와 전이행렬의 (2)와 맞는다.

**(2)** $\Omega_2(1, 3)$의 원소는 시각 $1$의 상태 $k \in \{1, 2, 3\}$로 정해지는 경로 $1, k, 3$ 세 개이고, 따른 곱은 각각 $p_{1,1} p_{1,3} = 0$, $p_{1,2} p_{2,3} = \frac{1}{2} \cdot \frac{2}{3} = \frac{1}{3}$, $p_{1,3} p_{3,3} = 0$이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (3)에 의해 $(P^2)_{1,3} = 0 + \frac{1}{3} + 0 = \frac{1}{3}$이고, (1)의 값과 같다.

**(3)** $n$에 대한 귀납법으로 보인다. $n = 0$이면 $P^0 = I_3$이므로 두 성분은 $0$이다. $n$에서 성립한다고 하자. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $P^{n+1} = PP^n$이므로 $k \in \{2, 3\}$에서 행렬의 곱의 (2)에 의해
$$
\begin{aligned}
(P^{n+1})_{k,1} &= p_{k,1} (P^n)_{1,1} \\
&\quad + p_{k,2} (P^n)_{2,1} \\
&\quad + p_{k,3} (P^n)_{3,1}
\end{aligned}
$$
이다. $p_{2,1} = p_{3,1} = 0$이고 귀납 가정에 의해 $(P^n)_{2,1} = (P^n)_{3,1} = 0$이므로 세 항이 모두 $0$이다. 따라서 $0$ 이상인 모든 $n$에서 $(P^n)_{2,1} = 0$이고, [[accessible-states|갈 수 있는 상태]]의 정의에 의해 $2$에서 $1$로 갈 수 없다. 반면 $p_{1,2} > 0$이므로 $1$에서 $2$로는 갈 수 있다. 갈 수 있다는 관계는 대칭이 아니다.

**(4)** 귀납법으로 보인다. $n = 0$이면 $(P^0)_{1,1} = 1 = (1/2)^0$이다. $n$에서 성립하면 거듭제곱의 (5)의 (ii)에 의해 $P^{n+1} = P^n P$이고
$$
\begin{aligned}
(P^{n+1})_{1,1} &= (P^n)_{1,1}\, p_{1,1} \\
&\quad + (P^n)_{1,2}\, p_{2,1} \\
&\quad + (P^n)_{1,3}\, p_{3,1} \\
&= (1/2)^n \cdot \tfrac{1}{2} = (1/2)^{n+1}
\end{aligned}
$$
이다($p_{2,1} = p_{3,1} = 0$). $|1/2| < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 이 수열은 $0$으로 수렴한다.
:::

:::exercise[위삼각행렬의 거듭제곱과 노이만 급수]
$$
Q = \begin{pmatrix} 1/2 & 1/2 \\ 0 & 1/3 \end{pmatrix}
$$
이라 하자.

1. $0$ 이상인 모든 정수 $n$에서 $Q^n$의 성분이
   $$
   \begin{aligned}
   (Q^n)_{1,1} &= (1/2)^n, \\
   (Q^n)_{1,2} &= 3\bigl((1/2)^n - (1/3)^n\bigr), \\
   (Q^n)_{2,1} &= 0, \quad (Q^n)_{2,2} = (1/3)^n
   \end{aligned}
   $$
   임을 증명하라.
2. 0부터 번호가 붙은 행렬열 $(Q^n)_{n \ge 0}$이 영행렬로 수렴함을 보이고, $(I_2 - Q)^{-1}$을 구하라.
3. $(I_2 - Q)^{-1}$의 $(1, 2)$ 성분을 성분마다의 급수 $\sum_{n=0}^{\infty} (Q^n)_{1,2}$로 다시 구하라.
:::

:::solution
**(1)** 이 네 성분을 갖는 $2 \times 2$ 행렬을 $B_n$이라 하고 $n$에 대한 귀납법으로 $Q^n = B_n$을 보인다. $n = 0$이면 $B_0 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2 = Q^0$이다. $Q^n = B_n$이라 하고 $a = (1/2)^n$, $b = (1/3)^n$으로 두자. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $Q^{n+1} = Q^n Q = B_n Q$이고, [[matrix-product|행렬의 곱]]의 (2)에 의해 그 성분은
$$
\begin{aligned}
(B_nQ)_{1,1} &= a \cdot \tfrac{1}{2}, \\
(B_nQ)_{1,2} &= a \cdot \tfrac{1}{2} + 3(a - b) \cdot \tfrac{1}{3} \\
&= \tfrac{3}{2} a - b, \\
(B_nQ)_{2,1} &= 0, \quad (B_nQ)_{2,2} = b \cdot \tfrac{1}{3}
\end{aligned}
$$
이다. $3\bigl(\frac{a}{2} - \frac{b}{3}\bigr) = \frac{3}{2}a - b$이므로 이것은 $B_{n+1}$과 같다.

**(2)** $|1/2| < 1$, $|1/3| < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $((1/2)^n)$과 $((1/3)^n)$은 $0$으로 수렴하고, [[limit-of-sum-and-product|극한의 합과 곱]]의 (2)와 (5)에 의해 $3\bigl((1/2)^n - (1/3)^n\bigr)$도 $0$으로 수렴한다. 네 성분이 모두 $0$으로 수렴하므로 [[limit-of-matrix-sequence|행렬열의 극한]]의 정의에 의해 $(Q^n)_{n \ge 0}$은 $O$로 수렴한다. [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (1)에 의해 $I_2 - Q$는 가역이다.
$$
\begin{gathered}
I_2 - Q = \begin{pmatrix} 1/2 & -1/2 \\ 0 & 2/3 \end{pmatrix}, \\
C = \begin{pmatrix} 2 & 3/2 \\ 0 & 3/2 \end{pmatrix}
\end{gathered}
$$
으로 두면 $(I_2 - Q)C$의 $(1, 2)$ 성분은 $\frac{1}{2} \cdot \frac{3}{2} - \frac{1}{2} \cdot \frac{3}{2} = 0$이고 나머지 성분도 계산하면 $(I_2 - Q)C = I_2$이다. 마찬가지로 $C(I_2 - Q)$의 $(1, 2)$ 성분은 $2 \cdot \bigl(-\frac{1}{2}\bigr) + \frac{3}{2} \cdot \frac{2}{3} = 0$이고 $C(I_2 - Q) = I_2$이다. [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 $(I_2 - Q)^{-1} = C$이다.

**(3)** 노이만 급수의 (2)에 의해 $n$에서의 값이 $(Q^n)_{1,2} = 3(1/2)^n - 3(1/3)^n$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $C_{1,2}$이다. 직접 구하면, [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)의 (ii)에 의해 $\sum_{n=0}^{\infty} 3(1/2)^n = \frac{3}{1 - 1/2} = 6$, $\sum_{n=0}^{\infty} 3(1/3)^n = \frac{3}{1 - 1/3} = \frac{9}{2}$이고, 같은 항목의 (9)에 의해 차의 급수의 합은 $6 - \frac{9}{2} = \frac{3}{2}$이다. 이것은 $C_{1,2} = \frac{3}{2}$과 같다.
:::

:::exercise[대각성분이 양수인 전이행렬]
$P$가 $r \times r$ 전이행렬이고 모든 상태 $j$에서 $p_{j,j} > 0$이라 하자.

1. $i$에서 $j$로 갈 수 있으면, $0 \le m \le r - 1$인 정수 $m$이 있어 $m$ 이상인 모든 정수 $n$에서 $(P^n)_{i,j} > 0$임을 증명하라.
2. 모든 상태 $i$, $j$에서 $i$에서 $j$로 갈 수 있으면 $P^{r-1} > O$임을 증명하라.
:::

:::solution
**(1)** 먼저 $0$ 이상인 모든 정수 $k$와 상태 $j$에서 $(P^k)_{j,j} > 0$임을 보인다. 모든 시각의 값이 $j$인 $k$단계 경로를 $\omega$라 하면 $\omega \in \Omega_k(j, j)$이고, $1 \le t \le k$인 모든 $t$에서 $p_{\omega(t-1), \omega(t)} = p_{j,j} > 0$이다. $P \ge O$이므로 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (i)에 의해 $0 < \theta_P(\omega) \le (P^k)_{j,j}$이다.

$i$에서 $j$로 갈 수 있으므로 [[accessible-states|갈 수 있는 상태]]의 (3)의 (ii)에 의해 $0 \le m \le r - 1$이고 $(P^m)_{i,j} > 0$인 정수 $m$이 있다. $n \ge m$이면 $n - m \ge 0$이고, 경로의 합의 (4)의 (iii)에 의해
$$
(P^n)_{i,j} \ge (P^m)_{i,j}\, (P^{n-m})_{j,j} > 0
$$
이다.

**(2)** 상태 $i$, $j$마다 (1)의 $m$은 $r - 1$ 이하이므로 $n = r - 1 \ge m$에서 $(P^{r-1})_{i,j} > 0$이다. 모든 성분이 양수이므로 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서의 정의에 의해 $P^{r-1} > O$이다. $r = 1$이면 $P^0 = I_1 > O$이고, 확률벡터와 전이행렬의 (6)에 의해 $P = I_1$이어서 이 경우도 맞는다.

대각성분의 가정은 빠질 수 없다. $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$에서는 모든 상태 사이를 갈 수 있지만 $P^1 = P$의 대각성분이 $0$이다.
:::

:::exercise[전이행렬의 거듭제곱의 극한]
$P$가 $r \times r$ 전이행렬이고 행렬열 $(P^n)$이 $r \times r$ 행렬 $L$로 수렴한다고 하자. $L$이 전이행렬이고 $LP = PL = L$이며 $L^2 = L$임을 증명하라.
:::

:::solution
[[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 모든 자연수 $n$에서 $P^n$은 전이행렬이므로, [[limit-of-matrix-sequence|행렬열의 극한]]의 (5)의 (iii)에 의해 $L$은 전이행렬이다.

$n$번째 항이 $P^{n+1}$인 행렬열은 행렬열의 극한의 (2)의 (v)($K = 1$)에 의해 $L$로 수렴한다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $P^{n+1} = P^n P = P P^n$이고, 행렬열의 극한의 (2)의 (iii)에 의해 $n$번째 항이 $P^n P$, $P P^n$인 행렬열은 각각 $LP$, $PL$로 수렴한다. 이 행렬열들은 모두 $n$번째 항이 $P^{n+1}$인 같은 행렬열이므로, 행렬열의 극한의 (1)에 의해 $LP = L = PL$이다.

다음으로 $0$ 이상인 모든 정수 $k$에서 $LP^k = L$임을 귀납법으로 보인다. $k = 0$이면 $LI_r = L$이다([[matrix-product-properties|행렬 곱의 성질]]의 (4)). $LP^k = L$이면 거듭제곱의 (5)의 (ii)와 행렬 곱의 성질의 (1)에 의해 $LP^{k+1} = L(P^kP) = (LP^k)P = LP = L$이다. 따라서 $n$번째 항이 $LP^n$인 행렬열은 모든 항이 $L$인 상수열이고, 행렬열의 극한의 (2)의 (v)에 의해 $L$로 수렴한다. 한편 (2)의 (iii)에 의해 이 행렬열은 $LL = L^2$로 수렴하므로, (1)에 의해 $L^2 = L$이다.
:::

:::exercise[행의 합이 고르게 1 보다 작은 행렬]
$Q$가 $Q \ge O$인 $r \times r$ 행렬이고, $0 \le \theta < 1$인 실수 $\theta$가 있어 $Qc_r \le \theta c_r$라 하자. 곧 $Q$의 모든 행의 합이 $\theta$ 이하이다.

1. $0$ 이상인 모든 정수 $n$에서 $Q^n c_r \le \theta^n c_r$이고, 모든 $i$, $j$에서 $0 \le (Q^n)_{i,j} \le \theta^n$임을 증명하라.
2. $I_r - Q$가 가역이고 $(I_r - Q)^{-1} \ge O$임을 증명하라.
3. $x = (I_r - Q)^{-1} c_r$로 두면 $x \le \frac{1}{1 - \theta}\, c_r$임을 증명하라.
:::

:::solution
**(1)** $n$에 대한 귀납법으로 $Q^n c_r \le \theta^n c_r$을 보인다. $n = 0$이면 $Q^0 c_r = I_r c_r = c_r = \theta^0 c_r$이다([[matrix-product-properties|행렬 곱의 성질]]의 (4)). $Q^n c_r \le \theta^n c_r$이라 하자. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $Q^{n+1} = QQ^n$이고, $Q \ge O$이므로 [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)의 (i)과 행렬 곱의 성질의 (1), (3)에 의해
$$
\begin{aligned}
Q^{n+1} c_r &= Q(Q^n c_r) \le Q(\theta^n c_r) \\
&= \theta^n (Qc_r)
\end{aligned}
$$
이다. 가정 $Qc_r \le \theta c_r$과 $\theta^n \ge 0$에서 확률벡터와 전이행렬의 (4)의 (iii)에 의해 $\theta^n(Qc_r) \le \theta^{n+1} c_r$이고, 같은 (4)의 (iii)의 추이성에 의해 $Q^{n+1}c_r \le \theta^{n+1}c_r$이다.

$j \in \{1, \dots, r\}$이고 $e_j$를 $I_r$의 $j$번째 열인 $r \times 1$ 행렬이라 하면 $O \le e_j \le c_r$이다. 확률벡터와 전이행렬의 (4)의 (ii)에 의해 $Q^n \ge O$이므로 같은 (4)의 (i)에 의해 $Q^n e_j \le Q^n c_r$이고, (4)의 (ii)에 의해 $Q^n e_j \ge O$이다. [[matrix-product|행렬의 곱]]의 (2)에 의해 $(Q^n e_j)_i = (Q^n)_{i,j}$이므로
$$
0 \le (Q^n)_{i,j} \le (Q^n c_r)_i \le \theta^n
$$
이다.

**(2)** $0 \le \theta < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $(\theta^n)$은 $0$으로 수렴한다. (1)과 [[squeeze-lemma|조임 정리]]의 (1)에 의해 모든 $i$, $j$에서 $((Q^n)_{i,j})$는 $0$으로 수렴하므로, [[limit-of-matrix-sequence|행렬열의 극한]]의 정의에 의해 $(Q^n)_{n \ge 0}$은 $O$로 수렴한다. $Q \ge O$이므로 [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (1)과 (3)에 의해 $I_r - Q$는 가역이고 $(I_r - Q)^{-1} \ge I_r \ge O$이다.

**(3)** $(I_r - Q)x = c_r$이므로 행렬 곱의 성질의 (2), (3), (4)에 의해 $x - Qx = c_r$, 곧 $x = Qx + c_r$이다. (2)의 $(I_r - Q)^{-1} \ge O$와 $c_r \ge O$에서 확률벡터와 전이행렬의 (4)의 (ii)에 의해 $x \ge O$이다. $\mu = \max\{x_1, \dots, x_r\}$로 두면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $\mu$는 어떤 $x_k$와 같아서 $\mu \ge 0$이고, 같은 항목의 (5)에 의해 모든 $k$에서 $x_k \le \mu$, 곧 $x \le \mu c_r$이다. $Q \ge O$이므로 확률벡터와 전이행렬의 (4)의 (i), (iii)과 행렬 곱의 성질의 (3), 그리고 가정에 의해
$$
\begin{aligned}
Qx &\le Q(\mu c_r) = \mu (Qc_r) \\
&\le \mu \theta c_r
\end{aligned}
$$
이고, 따라서 $x = Qx + c_r \le (\mu\theta + 1)c_r$이다. $\mu$와 같은 성분 $x_k$에서 $\mu \le \mu\theta + 1$, 곧 $\mu(1 - \theta) \le 1$이고 $1 - \theta > 0$이므로 $\mu \le \frac{1}{1 - \theta}$이다. 따라서 $x \le \mu c_r \le \frac{1}{1 - \theta}c_r$이다.
:::

:::exercise[두 행렬의 거듭제곱과 문제 5 의 조건]
1. $Q_1 = \begin{pmatrix} 1 & 0 \\ 1/2 & 0 \end{pmatrix}$이라 하자. $Q_1 \ge O$이고 둘째 행의 합은 $1$보다 작다. 자연수 $n$에서 $Q_1^n = Q_1$임을 보이고, $(Q_1^n)_{n \ge 0}$이 $O$로 수렴하지 않으며 $I_2 - Q_1$이 가역이 아님을 보여라.
2. $Q_2 = \begin{pmatrix} 0 & 1 \\ 0 & 1/2 \end{pmatrix}$이라 하자. $0 \le \theta < 1$인 어떤 $\theta$로도 $Q_2 c_2 \le \theta c_2$가 성립하지 않음을 보여라. 그런데도 $(Q_2^n)_{n \ge 0}$이 $O$로 수렴함을 보이고 $(I_2 - Q_2)^{-1}$을 구하라.
:::

:::solution
**(1)** [[matrix-product|행렬의 곱]]의 (2)로 계산하면 $Q_1^2$의 첫 행은 $(1 \cdot 1 + 0 \cdot \frac{1}{2},\ 0)$, 둘째 행은 $(\frac{1}{2} \cdot 1 + 0 \cdot \frac{1}{2},\ 0)$이므로 $Q_1^2 = Q_1$이다. $Q_1^n = Q_1$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $Q_1^{n+1} = Q_1^n Q_1 = Q_1 Q_1 = Q_1$이므로, 귀납법으로 모든 자연수 $n$에서 $Q_1^n = Q_1$이다. 그러면 $(Q_1^n)_{n \ge 1}$은 모든 항이 $Q_1$인 상수열이어서 [[limit-of-matrix-sequence|행렬열의 극한]]의 (2)의 (v)에 의해 $Q_1$로 수렴하고, $Q_1 \ne O$이므로 같은 항목의 (1)에 의해 $O$로 수렴하지 않는다. 따라서 $(Q_1^n)_{n \ge 0}$도 $O$로 수렴하지 않는다.

$I_2 - Q_1 = \begin{pmatrix} 0 & 0 \\ -1/2 & 1 \end{pmatrix}$이다. 어떤 $2 \times 2$ 행렬 $C$가 $(I_2 - Q_1)C = I_2$를 만족한다면, 행렬의 곱의 (2)에 의해 왼쪽의 $(1, 1)$ 성분은 $0 \cdot c_{1,1} + 0 \cdot c_{2,1} = 0$이어서 $I_2$의 $(1, 1)$ 성분 $1$과 다르다. 따라서 $I_2 - Q_1$은 오른쪽 가역이 아니고, [[invertible-matrix|가역행렬과 역행렬]]의 정의에 의해 가역이 아니다. 어떤 행의 합이 $1$보다 작다는 것만으로는 [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 결론을 얻을 수 없다. 첫째 행의 합이 $1$이어서 문제 5의 가정이 성립하지 않는다.

**(2)** $(Q_2c_2)_1 = 0 + 1 = 1$이므로, $Q_2 c_2 \le \theta c_2$이면 $1 \le \theta$이어야 해서 $\theta < 1$과 어긋난다.

자연수 $n$에서 $Q_2^n = \begin{pmatrix} 0 & (1/2)^{n-1} \\ 0 & (1/2)^n \end{pmatrix}$임을 귀납법으로 보인다. $n = 1$이면 $Q_2$ 자신이다. $n$에서 성립하면 $Q_2^{n+1} = Q_2^n Q_2$의 첫 행은 $(0,\ 0 \cdot 1 + (1/2)^{n-1} \cdot \frac{1}{2}) = (0,\ (1/2)^n)$, 둘째 행은 $(0,\ (1/2)^n \cdot \frac{1}{2}) = (0,\ (1/2)^{n+1})$이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 모든 성분이 $0$으로 수렴하므로 $(Q_2^n)_{n \ge 1}$, 따라서 $(Q_2^n)_{n \ge 0}$은 $O$로 수렴한다. 노이만 급수의 (1)에 의해 $I_2 - Q_2 = \begin{pmatrix} 1 & -1 \\ 0 & 1/2 \end{pmatrix}$은 가역이다. $C = \begin{pmatrix} 1 & 2 \\ 0 & 2 \end{pmatrix}$로 두면
$$
\begin{aligned}
(I_2 - Q_2)C &= \begin{pmatrix} 1 & 2 - 2 \\ 0 & 1 \end{pmatrix} = I_2, \\
C(I_2 - Q_2) &= \begin{pmatrix} 1 & -1 + 1 \\ 0 & 1 \end{pmatrix} = I_2
\end{aligned}
$$
이므로 가역행렬과 역행렬의 (1)에 의해 $(I_2 - Q_2)^{-1} = C$이다. 문제 5의 조건은 $(Q^n)_{n \ge 0}$이 $O$로 수렴하기 위한 충분조건일 뿐 필요조건이 아니다.
:::
