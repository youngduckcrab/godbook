---
title: 부호 다발로 바꾸기
title_en: Replacement by Bundles of Random Signs
aliases: [부호 다발, 분산이 다른 항을 공정한 부호의 합으로 바꾸기, bundles of random signs]
kind: lemma
field: probability
msc: ["60F05"]
level: undergrad
summary: "서로 독립이고 기댓값이 0 이며 분산의 합이 1 인 확률변수 n 개의 합과 표준정규 밀도로 잰 평균을 시험함수로 견준다. 항마다 분산에 비례하는 개수의 공정한 부호를 묶은 다발로 바꾸고 부호의 전체 개수를 키워, 차가 항마다의 테일러 나머지의 합과 표준편차의 세제곱의 합의 상수배로 눌림을 보인다. 셋째 적률의 합 β 가 유한하면 차는 (1 + √3)B₃β/6 이하이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, square-root-exists, archimedean-property, floor-function, limit-of-sequence, basic-limits, limit-of-sum-and-product, limits-preserve-inequalities, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, extended-nonnegative-reals, series-in-extended-nonnegative-reals, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, sums-of-random-signs, normal-mean-of-bounded-continuous-function, smoothed-indicator-function, convergence-in-distribution-by-test-functions, independence-of-grouped-variables, swapping-one-summand]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "3. The Lindeberg–Feller CLT, Theorem 3 의 증명 (p.4–6)"
    checked: original
    note: "항을 하나씩 바꾸고 S_{n,i} 를 공통 부분으로 두어 이웃한 두 Z_{n,i} 의 기댓값의 차를 더하는 뼈대는 같다. 출처는 X_{n,i} 를 분산이 같은 정규 확률변수 Y_{n,i} 로 바꾸므로 둘째 적률이 꼭 같고 Z_{n,0} 이 표준정규이다. 이산 확률공간 위에는 그런 Y_{n,i} 가 없으므로 여기서는 공정한 부호의 다발로 바꾸고, 다발의 둘째 적률과 σ_k² 의 차, 남는 부호, 부호의 개수 M 을 키우는 극한을 더 다룬다. (2)의 상수도 이 방법에서 나온 것이다."
  - ref: vershynin-berry-esseen
    loc: "Theorem 0.1 (p.1)"
    checked: original
    note: "(2)의 가정, 곧 서로 독립이고 기댓값이 0 이며 합의 분산이 1 이고 셋째 적률의 합이 유한하다는 것은 이 정리의 가정과 같다. 출처의 결론은 누적분포함수의 차에 관한 것이고 (2)는 시험함수의 기댓값의 차에 관한 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 확률변수의 합은 [[linearity-of-expectation|기댓값의 선형성]]의 것이며, 분산은 [[variance|분산]]의 것, $|X|^3$은 [[sums-of-random-signs|공정한 부호의 합]]의 것이다. 시험함수와 $|h''| \le B_2$, $|h'''| \le B_3$이라는 말은 [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 것이고, $\int h\varphi$는 [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 것이며, 확률변수 $\min\bigl\{\frac{B_3|X|^3}{6}, B_2X^2\bigr\}$은 [[swapping-one-summand|합의 한 항 바꾸기]]의 것이다.

$n$을 자연수, $(\Omega, m)$을 이산 확률공간이라 하고, $X_1, \dots, X_n$은 그 위의 서로 독립인 확률변수로서 모두 분산이 있고 기댓값이 $0$이라 하자. $1 \le k \le n$인 정수 $k$마다 $\sigma_k = \sqrt{\operatorname{Var}(X_k)}$로 두고
$$
\sum_{k=1}^{n} \sigma_k^2 = 1
$$
이라 하자. $\sigma_k = 0$인 $k$가 있어도 된다. $S = X_1 + \cdots + X_n$으로 두고, $h$를 시험함수, $|h''| \le B_2$, $|h'''| \le B_3$이라 하자. 다음이 성립한다.

1. (표준정규 밀도로 잰 평균과의 차)
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(S)) - \int h\varphi\Bigr| \\
   &\le \sum_{k=1}^{n} \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X_k|^3}{6}, B_2X_k^2\Bigr\}\Bigr) \\
   &\quad + \frac{\sqrt{3}\,B_3}{6} \sum_{k=1}^{n} \sigma_k^3
   \end{aligned}
   $$
   이다.
2. (셋째 적률의 합이 유한할 때) $\beta = \sum_{k=1}^{n} \mathbb{E}(|X_k|^3) < \infty$이면
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(S)) - \int h\varphi\Bigr| \\
   &\quad \le \frac{(1 + \sqrt{3})\,B_3\,\beta}{6}
   \end{aligned}
   $$
   이다.
:::

:::english
Mutual independence, sums of random variables, variance, and $|X|^3$ are those of the corresponding entries. Test functions and the phrases $|h''| \le B_2$, $|h'''| \le B_3$ are those of the entry on the smoothed indicator function, $\int h\varphi$ is the mean of $h$ against the standard normal density, and the random variable $\min\bigl\{\frac{B_3|X|^3}{6}, B_2X^2\bigr\}$ is that of the entry on swapping one summand.

Let $n$ be a natural number, $(\Omega, m)$ a discrete probability space, and $X_1, \dots, X_n$ mutually independent random variables on it, each with a variance and with expected value $0$. For each integer $k$ with $1 \le k \le n$ put $\sigma_k = \sqrt{\operatorname{Var}(X_k)}$, and assume
$$
\sum_{k=1}^{n} \sigma_k^2 = 1.
$$
Some $\sigma_k$ may be $0$. Put $S = X_1 + \cdots + X_n$ and let $h$ be a test function with $|h''| \le B_2$ and $|h'''| \le B_3$. The following hold.

1. (Distance from the mean against the standard normal density)
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(S)) - \int h\varphi\Bigr| \\
   &\le \sum_{k=1}^{n} \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X_k|^3}{6}, B_2X_k^2\Bigr\}\Bigr) \\
   &\quad + \frac{\sqrt{3}\,B_3}{6} \sum_{k=1}^{n} \sigma_k^3.
   \end{aligned}
   $$
2. (Finite sum of third moments) If $\beta = \sum_{k=1}^{n} \mathbb{E}(|X_k|^3) < \infty$, then
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(S)) - \int h\varphi\Bigr| \\
   &\quad \le \frac{(1 + \sqrt{3})\,B_3\,\beta}{6}.
   \end{aligned}
   $$
:::

## 직관

분산이 모두 같은 항은 공정한 부호 하나씩과 바꿀 수 있습니다. 항마다 분산이 다르면 부호 하나로는 맞출 수 없습니다. 그래서 아주 작은 부호를 많이 준비합니다. 크기가 $1/\sqrt{M}$인 부호 $M$개는 분산이 $1/M$인 동전 $M$닢과 같고, 분산이 $\sigma_k^2$인 항의 값은 동전 약 $M\sigma_k^2$닢입니다. 항 $X_k$를 그만큼의 부호를 묶은 다발로 바꿉니다.

동전을 쪼갤 수 없으므로 값이 꼭 맞지는 않습니다. 항마다 동전 한 닢보다 적게 모자라고, 모자란 것을 모은 나머지는 $n$닢보다 적습니다. $n$을 그대로 두고 $M$만 키우면 한 닢의 값 $1/M$이 $0$으로 가므로 이 오차는 사라집니다. 남는 것은 한 번 바꿀 때마다 드는 테일러 나머지뿐입니다.

바꾼 뒤의 합은 부호 $M$개를 모두 더해 $\sqrt{M}$으로 나눈 것입니다. $M$이 커지면 이 합에서 시험함수의 기댓값은 $\int h\varphi$로 갑니다. 그래서 $n$은 고정되어 있는데도 오른쪽 비교 대상이 표준정규 밀도로 잰 평균이 됩니다.

## 증명

:::idea
$n$을 고정하고 자연수 $M$을 잡는다. 공정한 부호 $M$개를 $X_1, \dots, X_n$과 함께 서로 독립이게 놓고, 처음부터 차례로 $\lfloor M\sigma_k^2 \rfloor$개씩 끊어 다발 $n$개를 만들고 남은 것을 마지막 다발로 한다. 항을 하나씩 다발로 바꾼 차를 더한 뒤 $M$을 키운다.
:::

:::hint
다발에 든 부호의 개수를 $m_k$라 하면 $\sigma_k^2 - \frac{m_k}{M}$은 $0$ 이상이고 $\frac1M$보다 작습니다. 둘째 적률이 조금 다른 두 확률변수를 바꾸는 부등식을 씁니다.
:::

:::hint
마지막에 남은 다발은 값이 $0$인 상수와 바꿉니다. 그 둘째 적률은 $n/M$보다 작습니다.
:::

:::hint
부등식의 왼쪽에서 $M$이 나오는 곳은 부호의 합뿐입니다. $n$과 $h$를 고정하고 $M$에 대한 극한을 취합니다.
:::

:::proof
[[swapping-one-summand|합의 한 항 바꾸기]]의 번호를 "바꾸기의 (2)"처럼, [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 번호를 "묶음의 (3)"처럼 쓴다. $a_k = \mathbb{E}\bigl(\min\bigl\{\frac{B_3|X_k|^3}{6}, B_2X_k^2\bigr\}\bigr)$으로 둔다. $X_k$의 분산이 있으므로 이것은 $0$ 이상인 실수이다. $B_2$, $B_3$도 $0$ 이상이다. 기댓값이 $0$이므로 [[variance|분산]]의 (2)에 의해 $\mathbb{E}(X_k^2) = \sigma_k^2$이다.

**1의 증명.**

**(가) 다발의 크기.** 자연수 $M$을 잡는다. $1 \le k \le n$이면 $m_k = \lfloor M\sigma_k^2 \rfloor$로 둔다. $M\sigma_k^2 \ge 0$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $m_k$는 $0$ 이상인 정수이고
$$
m_k \le M\sigma_k^2 < m_k + 1
$$
이다. $k$에 대하여 더하면 $\sum_{k=1}^{n} M\sigma_k^2 = M$이므로 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)과 (7)에 의해 $\sum_{k=1}^{n} m_k \le M < \sum_{k=1}^{n} m_k + n$이다. $m_{n+1} = M - \sum_{k=1}^{n} m_k$로 두면 $m_{n+1}$은 $0 \le m_{n+1} < n$인 정수이고 $\sum_{k=1}^{n+1} m_k = M$이다.

$0 \le k \le n + 1$에서 $c_k = \sum_{i=1}^{k} m_i$로 두고, $1 \le k \le n + 1$에서 $J_k = \{j \in \mathbb{Z} : c_{k-1} < j \le c_k\}$로 둔다. $c_0 = 0$, $c_{n+1} = M$이고, $J_k$는 $\{1, \dots, M\}$의 부분집합이며 원소가 $m_k$개이다. $m_k = 0$이면 $J_k = \emptyset$이다.

**(나) 한 확률공간으로 옮기기.** 묶음의 (5)를 그 항목의 집합 $W$를 $\mathbb{R}$로, $l$을 $M$으로, $(T_j, \mu_j)$를 모두 $\{1, -1\}$ 위의 균등 확률공간으로 두고 쓴다. 이산 확률공간 $(\widetilde{\Omega}, \widetilde{m})$과 그 위의 확률변수 $\widetilde{X}_1, \dots, \widetilde{X}_n, \zeta_1, \dots, \zeta_M$이 있어, 이 $n + M$개는 서로 독립이고, $\widetilde{X}_k$는 $X_k$와 같은 분포를 가지며, $\zeta_j$는 공정한 부호이다. 그 위의 기댓값을 $\widetilde{\mathbb{E}}$로 쓴다. $\widetilde{X}_{n+1}$은 값이 $0$인 상수 확률변수로 둔다. $1 \le k \le n + 1$에서
$$
R_k = \frac{1}{\sqrt{M}} \sum_{j=c_{k-1}+1}^{c_k} \zeta_j
$$
로 둔다. 이것이 $k$번째 **부호 다발**이다. $m_k = 0$이면 빈 합이므로 $R_k = 0$이다.

**(다) 다발의 적률.** $1 \le k \le n + 1$이라 하자. $m_k \ge 1$이면 $\zeta_{c_{k-1}+1}, \dots, \zeta_{c_k}$는 서로 독립인 공정한 부호 $m_k$개이므로([[independent-random-variables|독립인 확률변수]]의 (4)의 (i)) $\sqrt{M}\,R_k$는 [[sums-of-random-signs|공정한 부호의 합]]의 $T_{m_k}$이다. $m_k = 0$이면 $\sqrt{M}\,R_k = 0 = T_0$이다. 그 항목의 (1)과 (2)에 의해 어느 경우에나 $R_k$의 분산이 있고
$$
\begin{aligned}
\widetilde{\mathbb{E}}(R_k) &= 0, \qquad \widetilde{\mathbb{E}}(R_k^2) = \frac{m_k}{M}, \\
\widetilde{\mathbb{E}}(|R_k|^3) &\le \sqrt{3}\,\frac{m_k}{M}\sqrt{\frac{m_k}{M}}
\end{aligned}
$$
이다.

**(라) 하나씩 바꾼 합.** $0 \le k \le n + 1$에서
$$
Z_k = \sum_{i=1}^{k} \widetilde{X}_i + \sum_{i=k+1}^{n+1} R_i
$$
로, $1 \le k \le n + 1$에서
$$
V_k = \sum_{i=1}^{k-1} \widetilde{X}_i + \sum_{i=k+1}^{n+1} R_i
$$
로 둔다. 빈 합은 $0$이다. $1 \le k \le n + 1$이면
$$
Z_k = V_k + \widetilde{X}_k, \qquad Z_{k-1} = V_k + R_k
$$
이다. $\widetilde{X}_{n+1} = 0$이므로 $Z_{n+1} = \widetilde{X}_1 + \cdots + \widetilde{X}_n$이고, 유한 합의 쪼개기([[splitting-and-shifting-finite-sums]])에 의해 $Z_0 = R_1 + \cdots + R_{n+1} = \frac{1}{\sqrt{M}}\sum_{j=1}^{M} \zeta_j$이다.

**(마) 독립.** 서로 독립인 $n + M$개의 열에서 $\widetilde{X}_i$는 $i$번째이고 $\zeta_j$는 $n + j$번째이다. $1 \le k \le n + 1$에 대하여 $I_k = \{n + j : j \in J_k\}$로 두고, $k \le n$이면 $I'_k = \{k\}$, $k = n + 1$이면 $I'_k = \emptyset$으로 둔다. $R_k$는 $I_k$ 밖의 계수가 $0$인 일차결합이고 $\widetilde{X}_k$는 $I'_k$ 밖의 계수가 $0$인 일차결합이며, $V_k$는 $I_k \cup I'_k$ 안의 계수가 $0$인 일차결합이다. 묶음의 (1)의 (iii)에 의해 셋은 차례로 $I_k$, $I'_k$, $\{1, \dots, n + M\} - (I_k \cup I'_k)$의 좌표로 정해진다. 묶음의 (3)에 의해 $V_k$와 $\widetilde{X}_k$는 독립이고 $V_k$와 $R_k$도 독립이다. $I_k$나 $I'_k$가 공집합이어도 그렇다.

**(바) $n$개의 항을 바꾸는 값.** $1 \le k \le n$이라 하자. $\widetilde{X}_k$와 $X_k$는 같은 분포를 가지므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해 $\widetilde{\mathbb{E}}(\widetilde{X}_k) = 0$, $\widetilde{\mathbb{E}}(\widetilde{X}_k^2) = \sigma_k^2$이고 $\widetilde{\mathbb{E}}\bigl(\min\bigl\{\frac{B_3|\widetilde{X}_k|^3}{6}, B_2\widetilde{X}_k^2\bigr\}\bigr) = a_k$이다. (가)에 의해 $0 \le \sigma_k^2 - \frac{m_k}{M} < \frac{1}{M}$이다. 최소는 첫째 수 이하이고 $\frac{m_k}{M} \le \sigma_k^2$이므로 (다)에 의해
$$
\begin{aligned}
&\widetilde{\mathbb{E}}\Bigl(\min\Bigl\{\tfrac{B_3|R_k|^3}{6}, B_2R_k^2\Bigr\}\Bigr) \\
&\quad \le \frac{B_3}{6}\,\widetilde{\mathbb{E}}(|R_k|^3) \le \frac{\sqrt{3}\,B_3}{6}\,\sigma_k^3
\end{aligned}
$$
이다. 바꾸기의 (2)를 $U = V_k$, $X = \widetilde{X}_k$, $R = R_k$에 쓰면
$$
\begin{aligned}
&|\widetilde{\mathbb{E}}(h(Z_k)) - \widetilde{\mathbb{E}}(h(Z_{k-1}))| \\
&\quad \le \frac{B_2}{2M} + a_k + \frac{\sqrt{3}\,B_3}{6}\,\sigma_k^3
\end{aligned}
$$
이다. $\sigma_k = 0$이면 $m_k = 0$이고 $R_k = 0$이며 이 부등식은 그대로 성립한다.

**(사) 남은 다발.** $k = n + 1$이면 $\widetilde{X}_{n+1} = 0$이므로 그 첫째, 둘째 적률과 $\min\bigl\{\frac{B_3|\widetilde{X}_{n+1}|^3}{6}, B_2\widetilde{X}_{n+1}^2\bigr\}$의 기댓값은 $0$이다. 최소가 둘째 수 이하라는 것과 $m_{n+1} < n$, 바꾸기의 (2)에 의해
$$
\begin{aligned}
&|\widetilde{\mathbb{E}}(h(Z_{n+1})) - \widetilde{\mathbb{E}}(h(Z_n))| \\
&\quad \le \frac{B_2}{2}\cdot\frac{m_{n+1}}{M} + B_2\,\frac{m_{n+1}}{M} \\
&\quad \le \frac{3nB_2}{2M}
\end{aligned}
$$
이다.

**(아) 더하기.** (1)의 오른쪽을
$$
D = \sum_{k=1}^{n} a_k + \frac{\sqrt{3}\,B_3}{6}\sum_{k=1}^{n} \sigma_k^3
$$
으로 쓴다. $D$는 $M$과 상관없는 실수이다. [[telescoping-sum|망원 합]]의 (1)과 유한 합의 선형성과 부등식의 (5), (3)에 의해
$$
\begin{aligned}
&|\widetilde{\mathbb{E}}(h(Z_{n+1})) - \widetilde{\mathbb{E}}(h(Z_0))| \\
&\quad \le \sum_{k=1}^{n+1} |\widetilde{\mathbb{E}}(h(Z_k)) - \widetilde{\mathbb{E}}(h(Z_{k-1}))| \\
&\quad \le D + \frac{nB_2}{2M} + \frac{3nB_2}{2M} \\
&\quad = D + \frac{2nB_2}{M}
\end{aligned}
$$
이다.

**(자) 양 끝의 분포.** 묶음의 (5)의 (iii)에 의해 $Z_{n+1} = \widetilde{X}_1 + \cdots + \widetilde{X}_n$과 $S$는 같은 분포를 가지므로 $\widetilde{\mathbb{E}}(h(Z_{n+1})) = \mathbb{E}(h(S))$이다. $M$마다 $(\Omega'_M, m'_M)$을 $\{1, -1\}$ 위의 균등 확률공간 $M$개의 곱 확률공간, $T'_M$을 그 좌표 함수의 합, $\mathbb{E}'_M$을 그 위의 기댓값이라 하고 $q_M = \mathbb{E}'_M(h(T'_M/\sqrt{M}))$으로 두자. 좌표 함수들은 서로 독립인 공정한 부호이고(공정한 부호의 합의 (5)) $\zeta_1, \dots, \zeta_M$도 그러하므로, 독립인 확률변수의 (6)의 (ii)에 의해 두 열의 결합 함수는 같은 곱 확률공간을 따른다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)와 (6)에 의해 $Z_0$과 $T'_M/\sqrt{M}$은 같은 분포를 갖고, $\widetilde{\mathbb{E}}(h(Z_0)) = q_M$이다. (아)에 넣으면, $M$이 아무 자연수였으므로 모든 자연수 $M$에서
$$
|\mathbb{E}(h(S)) - q_M| \le D + \frac{2nB_2}{M}
$$
이다. 이 부등식에는 (나)에서 잡은 확률공간이 남아 있지 않다.

**(차) $M$을 키우기.** 공정한 부호의 합의 (3)에 의해 $T'_M/\sqrt{M}$은 $M$이 커질 때 $\Phi$로 분포수렴하고, [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (1)에 의해 수열 $(q_M)$은 $\int h\varphi$로 수렴한다. 삼각부등식에 의해 모든 자연수 $M$에서
$$
\begin{aligned}
&\Bigl|\mathbb{E}(h(S)) - \int h\varphi\Bigr| \\
&\quad \le D + \frac{2nB_2}{M} + \Bigl|q_M - \int h\varphi\Bigr|
\end{aligned}
$$
이다. 왼쪽은 $M$과 상관없고, $n$과 $B_2$를 고정했으므로 $M$이 커질 때 오른쪽은 $D$로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 왼쪽은 $D$ 이하이다.

**2의 증명.** $\beta < \infty$이므로 모든 $k$에서 $\mathbb{E}(|X_k|^3) < \infty$이다([[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (1)의 (iv)). 최소는 첫째 수 이하이므로 $a_k \le \frac{B_3}{6}\,\mathbb{E}(|X_k|^3)$이다. $\sigma_k = \sqrt{\mathbb{E}(X_k^2)}$이므로 바꾸기의 (4)에 의해 $\sigma_k^3 \le \mathbb{E}(|X_k|^3)$이다. $k$에 대하여 더하면 (1)의 오른쪽은 $\frac{B_3\beta}{6} + \frac{\sqrt{3}\,B_3\beta}{6}$ 이하이다.
:::

## 예시와 반례

:::example[분산이 1/2, 1/3, 1/6 인 세 항의 다발]
$n = 3$이고 $\sigma_1^2 = 1/2$, $\sigma_2^2 = 1/3$, $\sigma_3^2 = 1/6$이라 합시다. $M = 10$이면 다발의 크기는 $5$, $3$, $1$이고 하나가 남습니다. 둘째와 셋째 다발의 분산은 $3/10$과 $1/10$이어서 $1/3$, $1/6$보다 조금 작습니다. $M = 6$이면 크기가 $3$, $2$, $1$이고 남는 것이 없으며 분산이 꼭 맞습니다. $M = 1$이면 세 다발이 모두 비고 부호 하나가 마지막 다발에 남습니다. 증명은 어느 $M$에서나 쓰이고, 극한에서는 이런 어긋남이 사라집니다.
:::

:::example[크기가 같은 부호 n 개의 합]
$X_k$가 서로 독립인 공정한 부호를 $\sqrt{n}$으로 나눈 것이면 $\sigma_k^2 = 1/n$이고 $\beta = 1/\sqrt{n}$입니다. (2)에 의해
$$
\begin{aligned}
&\Bigl|\mathbb{E}(h(S)) - \int h\varphi\Bigr| \\
&\quad \le \frac{(1 + \sqrt{3})\,B_3}{6\sqrt{n}}
\end{aligned}
$$
입니다. [[sums-of-random-signs|공정한 부호의 합]]의 (3)은 극한만 말하는데, 이 부등식은 $n$마다의 어림을 줍니다. $n$을 고정한 채 더 잘게 나눈 부호 $M$개와 견주었기 때문입니다.
:::

:::counterexample[분산의 합이 1 이 아닌 항]
모든 $X_k$가 값이 $0$인 상수이면 $S = 0$이고 (1)의 오른쪽도 $0$입니다. $h = h_{0,1}$이면 $h(0) = 1$이지만 $\int h_{0,1}\varphi$는 약 $0.689$이어서 부등식이 깨집니다. $\sum\sigma_k^2 = 1$은 다발의 크기를 모두 더하면 $M$이 된다는 데 쓰였습니다.
:::

:::counterexample[서로 독립이 아닌 항]
공정한 부호 $\zeta$ 하나로 $1 \le k \le n$에서 $X_k = \zeta/\sqrt{n}$이라 두면 기댓값은 $0$이고 $\sum\sigma_k^2 = 1$, $\beta = 1/\sqrt{n}$입니다. $S = \sqrt{n}\,\zeta$이므로 $h = h_{0,1}$에서 $\mathbb{E}(h(S)) = 1/2$이고, $\int h_{0,1}\varphi$와의 차는 $n$과 상관없이 약 $0.189$입니다. (2)의 오른쪽은 $n$이 커지면 $0$으로 가므로 $n$이 충분히 크면 부등식이 깨집니다.
:::

## 확인 질문

:::check[n 과 M 을 함께 키우지 않고 n 을 고정한 까닭은 무엇인가?]
이 정리는 $n$ 하나에서의 부등식입니다. $M$에서 오는 오차는 $2nB_2/M$이므로 $n$을 고정하면 $M$만 키워 없앨 수 있습니다. 그 결과 오른쪽에 남는 $D$에는 $M$이 나오지 않고, 이 부등식을 $n$마다 따로 쓸 수 있습니다.
:::

:::check[분산이 0 인 항은 증명에서 어떻게 지나가는가?]
$\sigma_k = 0$이면 $m_k = \lfloor 0 \rfloor = 0$이고 다발은 비어 $R_k = 0$입니다. $\widetilde{X}_k$는 확률 $1$로 $0$이므로 바꾸어도 기댓값이 달라지지 않고, (1)의 오른쪽에서도 그 항의 두 몫이 $0$입니다.
:::
