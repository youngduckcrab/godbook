---
title: 분기과정의 전체 자손 수
title_en: Total Progeny of a Branching Process
aliases: [전체 자손 수의 분포, 드와스 공식, 돌림 보조정리, 집안의 전체 인원, total progeny, Dwass formula, Otter–Dwass formula, cycle lemma]
kind: theorem
field: probability
msc: ["60J80", "05A15"]
level: undergrad
summary: "분기과정의 모든 세대의 크기를 더한 전체 인원이 n 일 확률은, 서로 독립으로 자손 분포를 따르는 수 n 개의 합이 n - 1 일 확률을 n 으로 나눈 것이다. 세대의 열을 자손 수의 열로 펴고, 그 열의 n 가지 돌림 가운데 꼭 하나만 집안을 이룬다는 것으로 증명한다. 전체 인원의 평균도 구한다."
requires: [galton-watson-process, mean-and-variance-of-a-generation, extinction-probability, expectation-on-a-path-space, events-with-determined-probability, tail-sum-formula-for-expectation, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, finite-sum-of-reals, geometric-series, maximum-of-finite-set, poisson-distribution, sums-of-binomial-poisson-geometric, number-of-subsets-of-given-size]
proof: full
sources:
  - ref: abraham-delmas-galton-watson-trees
    loc: "3.3.5절 (p.23–24), Lemma 3.22 (p.24)"
    checked: original
    note: "출처는 (3)의 공식을 'Dwass formula' 라는 이름으로 적고 증명은 M. Dwass 의 논문으로 돌린다. 이 항목은 자손 수의 열과 돌림으로 증명한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, Exercise 7 (p.393)"
    checked: original
    note: "전체 자손 수의 평균 N 이 N = 1 + mN 을 만족하고 m < 1 일 때에만 유한하며 그때 N = 1/(1 − m) 임을 보이라는 문제이다. (4)가 이것이고, 증명은 세대의 평균을 더하는 방법으로 했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자손 분포 $\rho$, 거듭 합성곱 $\rho^{*n}$, 갈톤–왓슨 분기과정 $(Z_n)$과 그 확률 $P_i$는 [[galton-watson-process|갈톤–왓슨 분기과정]]의 것이고, 자손 수의 평균 $m_\rho \in [0, \infty]$는 [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]]의 것이며, 멸종과 멸종 확률 $q$는 [[extinction-probability|멸종 확률]]의 것이다. 확률이 정해진다는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이고, $[0, \infty]$와 $0$ 이상인 항의 합은 [[extended-nonnegative-reals|0 이상인 확장된 실수]], [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다.

**전체 자손 수.** 경로마다
$$
W = \sum_{n \ge 0} Z_n \in [0, \infty]
$$
로 두고 분기과정의 **전체 자손 수**(total progeny)라 한다. 처음에 있던 사람도 센다.

다음이 성립한다. $n$은 (1)에서는 $0$ 이상인 정수, (3)에서는 자연수이고 $i$는 $0$ 이상인 정수이다.

1. (정해진다) 모든 처음 분포 $\nu$에서 사건 $\{W = n\}$, $\{W > n\}$, $\{W < \infty\}$의 확률이 정해진다.
2. (유한한 것과 멸종) 거의 확실히, $W < \infty$인 것은 정확히 멸종할 때이다. 따라서 $P_i(W < \infty) = q^i$이다.
3. (전체 자손 수의 분포) 자연수 $n$에 대하여
   $$
   P_1(W = n) = \frac{1}{n}\,\rho^{*n}(n - 1)
   $$
   이다. 따라서
   $$
   q = \sum_{n \ge 1} \frac{1}{n}\,\rho^{*n}(n - 1)
   $$
   이다.
4. (평균) $W$의 평균을 $M = \sum_{n \ge 0} P_1(W > n) \in [0, \infty]$로 정하면, $m_\rho < 1$일 때 $M = \dfrac{1}{1 - m_\rho}$이고 $m_\rho \ge 1$일 때 $M = \infty$이다.
5. (**돌림 보조정리**, cycle lemma) $n$이 자연수이고 $x_1, \dots, x_n$이 $0$ 이상인 정수이며 $x_1 + \dots + x_n = n - 1$이라 하자. $1 \le r \le n$ 가운데, 돌린 열 $(y_1, \dots, y_n) = (x_{r+1}, \dots, x_n, x_1, \dots, x_r)$이
   $$
   \begin{aligned}
   &1 \le k < n \text{인 모든 } k \text{에서} \\
   &\quad y_1 + \dots + y_k \ge k
   \end{aligned}
   $$
   를 만족하는 $r$이 정확히 하나 있다.
:::

:::english
The offspring distribution $\rho$, the convolution powers $\rho^{*n}$, the Galton–Watson branching process $(Z_n)$ and its probabilities $P_i$ are as in the entry on the Galton–Watson branching process; the mean number of offspring $m_\rho \in [0, \infty]$ is as in the entry on the mean and variance of a generation size; extinction and the extinction probability $q$ are as in the entry on the extinction probability. That a probability is determined is as in the entry on events with determined probability, and $[0, \infty]$ and sums of nonnegative terms are as in the entries on extended nonnegative reals and on sums of nonnegative terms over a set.

**Total progeny.** For each path put
$$
W = \sum_{n \ge 0} Z_n \in [0, \infty],
$$
called the **total progeny** of the branching process. The individuals present at the start are counted.

The following hold. Here $n$ is a nonnegative integer in (1) and a natural number in (3), and $i$ is a nonnegative integer.

1. (Determined) For every initial distribution $\nu$ the probabilities of the events $\{W = n\}$, $\{W > n\}$, $\{W < \infty\}$ are determined.
2. (Finiteness and extinction) Almost surely, $W < \infty$ exactly when the process becomes extinct. Hence $P_i(W < \infty) = q^i$.
3. (Distribution of the total progeny) For a natural number $n$,
   $$
   P_1(W = n) = \frac{1}{n}\,\rho^{*n}(n - 1).
   $$
   Hence
   $$
   q = \sum_{n \ge 1} \frac{1}{n}\,\rho^{*n}(n - 1).
   $$
4. (Mean) Define the mean of $W$ by $M = \sum_{n \ge 0} P_1(W > n) \in [0, \infty]$. Then $M = \dfrac{1}{1 - m_\rho}$ if $m_\rho < 1$, and $M = \infty$ if $m_\rho \ge 1$.
5. (**Cycle lemma**) Let $n$ be a natural number and let $x_1, \dots, x_n$ be nonnegative integers with $x_1 + \dots + x_n = n - 1$. Among $1 \le r \le n$ there is exactly one $r$ for which the rotated sequence $(y_1, \dots, y_n) = (x_{r+1}, \dots, x_n, x_1, \dots, x_r)$ satisfies
   $$
   \begin{aligned}
   &y_1 + \dots + y_k \ge k \\
   &\quad \text{for all } k \text{ with } 1 \le k < n.
   \end{aligned}
   $$
:::

## 직관

집안의 모든 사람을 세대 순서로, 같은 세대에서는 부모의 순서로 한 줄로 세우고 각자의 자손 수를 적습니다. $n$명인 집안이면 $n$개의 수가 나오고, 처음 사람을 뺀 모두가 누군가의 자손이므로 합은 $n - 1$입니다. 그러면 거꾸로, 합이 $n - 1$인 수의 열은 모두 어떤 집안을 적은 것일까요? 그렇지는 않습니다. 처음 $k$명의 자손을 다 적었는데 줄에 세울 다음 사람이 없으면 집안은 거기서 끝나 버립니다. 다음 사람이 있으려면 처음 $k$명의 자손의 합이 $k$ 이상이어야 합니다.

합이 $n - 1$인 열을 원둘레에 적고 어디서부터 읽을지 바꾸면 $n$가지로 읽을 수 있습니다. 돌림 보조정리는 그 가운데 꼭 한 가지만 집안을 적은 열이라고 말합니다. 독립인 수들의 곱으로 정한 확률은 돌려도 바뀌지 않으므로, 집안을 적은 열의 확률은 합이 $n - 1$인 열의 확률의 $\tfrac{1}{n}$입니다.

평균은 간단합니다. $n$세대의 평균이 $m_\rho^n$이므로 모두 더하면 등비급수 $1 + m_\rho + m_\rho^2 + \cdots$입니다.

## 증명

:::idea
전체가 $n$명인 세대의 열을 사람마다의 자손 수의 열로 편다. 이 열들은 합이 $n - 1$이고 처음 $k$개의 합이 $k$ 이상인 열이며, 돌림으로 그 확률을 센다.
:::

:::hint
$d_k = (x_1 + \dots + x_k) - k$로 두면 $d_n = -1$이다. $d_1, \dots, d_n$이 처음으로 가장 작아지는 자리를 보라.
:::

:::hint
자손 수의 열에서 세대를 되찾으려면, 세대의 끝자리 $T_0 = 1$에서 시작해 $T_{t+1} = 1 + x_1 + \dots + x_{T_t}$로 나아간다.
:::

:::proof
[[galton-watson-process|갈톤–왓슨 분기과정]]의 번호를 "분기과정의 (n)"으로, [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)"으로 인용한다. $S_N = Z_0 + \dots + Z_N$으로 쓴다. $S_N$은 유한 시각의 함수이고 $N$에 대하여 줄지 않으며, $W$는 $S_N$들의 상한이다.

**(1)** $W > n$인 것은 정확히 $S_N > n$인 $N$이 있을 때이다. $\{W > n\} = \bigcup_{N \ge 0} \{S_N > n\}$은 $N$에 대하여 증가하는, 유한한 시각으로 정해지는 집합들의 합집합이므로 사건의 (3)의 (ii)에 의해 확률이 정해진다. $\{W \le n\}$은 그 여집합이다. $\{W = 0\} = \{W \le 0\}$이고 $n \ge 1$이면 $\{W = n\} = \{W \le n\} - \{W \le n - 1\}$이므로 사건의 (2)의 (i)에 의해 확률이 정해진다. $\{W < \infty\} = \bigcup_{n \ge 0} \bigcap_{N \ge 0} \{S_N \le n\}$이므로 사건의 (3)의 (iii)에 의해 확률이 정해진다.

**(2)** $Z_n$은 $0$ 이상인 정수이므로 $W < \infty$이면 $Z_n \ne 0$인 $n$은 유한 개이고, 비어 있는 세대가 있다. 거꾸로 분기과정의 (5)에 의해 거의 확실히, $Z_n = 0$인 $n$이 있으면 그 뒤의 항이 모두 $0$이어서 $W < \infty$이다. 확률은 [[extinction-probability|멸종 확률]]의 (3)이다.

**(5)** $1 \le k \le n$에서 $d_k = (x_1 + \dots + x_k) - k$로 두면 $d_n = -1$이다. $1 \le r \le n$이라 하고 $1 \le k < n$이라 하자. $r + k \le n$이면 돌린 열에서 $y_1 + \dots + y_k - k = d_{r+k} - d_r$이다. $r + k > n$이면 $j = r + k - n$은 $1 \le j < r$이고
$$
\begin{aligned}
&y_1 + \dots + y_k - k \\
&\quad = (d_n - d_r) + d_j = d_j - d_r - 1
\end{aligned}
$$
이다. $k$가 $1$에서 $n - 1$까지 움직이면 앞의 경우의 $r + k$는 $r < j \le n$인 모든 $j$이고, 뒤의 경우의 $j$는 $1 \le j < r$인 모든 $j$이다. 따라서 돌린 열이 조건을 만족하는 것은 정확히 $r < j \le n$인 모든 $j$에서 $d_j \ge d_r$이고 $1 \le j < r$인 모든 $j$에서 $d_j > d_r$일 때, 곧 $d_r$이 $d_1, \dots, d_n$의 최솟값([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]])이고 $r$이 최솟값이 나오는 첫 번호일 때이다. 그런 $r$은 정확히 하나이다.

**(3)** $A_n$을 $x_1 + \dots + x_n = n - 1$이고 $1 \le k < n$인 모든 $k$에서 $x_1 + \dots + x_k \ge k$인 $0$ 이상인 정수의 열 $(x_1, \dots, x_n)$ 전체의 집합이라 하고, $w(x) = \rho(x_1) \cdots \rho(x_n)$으로 쓰자.

*집안을 적은 열.* 먼저 $P_1(W = n) = \sum_{x \in A_n} w(x)$임을 보인다. $\mathcal{Z}$를, $h \ge 0$이고 $z_0 = 1$, $z_1, \dots, z_h \ge 1$, $z_{h+1} = 0$, $z_0 + \dots + z_h = n$인 유한한 열 $z = (z_0, \dots, z_{h+1})$ 전체의 집합이라 하자. $h < n$이므로 $\mathcal{Z}$는 유한집합이다. $P_1$에 대하여 거의 확실히 $Z_0 = 1$이고, 분기과정의 (5)에 의해 거의 확실히, $W = n$인 것은 정확히 처음 비는 세대까지의 크기의 열이 $\mathcal{Z}$에 들 때이다. $z$가 다르면 이 사건들은 서로소이므로
$$
P_1(W = n) = \sum_{z \in \mathcal{Z}} \prod_{t=0}^{h} \rho^{*z_t}(z_{t+1})
$$
이다. 분기과정의 (1)의 (iii)에 의해 $\rho^{*z_t}(z_{t+1})$은 합이 $z_{t+1}$인 길이 $z_t$의 열에 걸친 곱의 합이다. 그러므로 오른쪽은 $z \in \mathcal{Z}$와, $0 \le t \le h$마다 길이가 $z_t$이고 합이 $z_{t+1}$인 열 $b_t$를 고른 것 전체에 걸친 합이다. $b_0, \dots, b_h$를 이어 붙이면 길이 $n$인 열 $x$가 되고 곱은 $w(x)$이다. 이 대응이 $A_n$으로의 전단사임을 보이면 된다.

$x$에 대하여 $s_k = x_1 + \dots + x_k$로 쓴다. $(z, b_0, \dots, b_h)$에서 $x$를 만들었다고 하고 $T_t = z_0 + \dots + z_t$로 두자. $T_0 = 1$, $T_h = n$이고 $s_{T_t} = z_1 + \dots + z_{t+1} = T_{t+1} - 1$이다($T_{h+1} = n$으로 둔다). 따라서 $s_n = n - 1$이다. $1 \le k < n$이면 $T_t \le k < T_{t+1}$인 $0 \le t < h$가 있고 $s_k \ge s_{T_t} = T_{t+1} - 1 \ge k$이다. 곧 $x \in A_n$이다. 또 $T_0 = 1$, $T_{t+1} = 1 + s_{T_t}$이므로 $T_t$들은 $x$만으로 정해지고, $z$와 $b_t$들도 그렇다. 대응은 단사이다.

거꾸로 $x \in A_n$이라 하자. $T_0 = 1$로 두고 $T_t < n$인 동안 $T_{t+1} = 1 + s_{T_t}$로 정하면, $s_{T_t} \ge T_t$이므로 $T_{t+1} > T_t$이고 $T_{t+1} \le 1 + s_n = n$이다. 그래서 어떤 $h$에서 $T_h = n$이 된다. $z_0 = 1$, $1 \le t \le h$에서 $z_t = T_t - T_{t-1} \ge 1$, $z_{h+1} = 0$으로 두고, $x$를 끝자리가 $T_0, \dots, T_h$인 토막 $b_0, \dots, b_h$로 자른다. $b_t$의 길이는 $z_t$이다. $b_0$의 합은 $s_1$이고, $h \ge 1$이면 $T_1 - 1 = z_1$, $h = 0$이면 $n = 1$이고 $s_1 = 0 = z_1$이다. $1 \le t < h$이면 $b_t$의 합은 $s_{T_t} - s_{T_{t-1}} = T_{t+1} - T_t = z_{t+1}$이고, $t = h \ge 1$이면 $s_n - s_{T_{h-1}} = (n - 1) - (n - 1) = 0 = z_{h+1}$이다. 대응은 전사이다.

*돌림으로 세기.* $B_n$을 $x_1 + \dots + x_n = n - 1$인 $0$ 이상인 정수의 열 전체의 유한집합이라 하고, $r$만큼 돌리는 함수를 $R_r : B_n \to B_n$이라 하자. $R_r$은 전단사이고 $w(R_r(x)) = w(x)$이다. (5)에 의해 $x \in B_n$마다 $R_r(x) \in A_n$인 $1 \le r \le n$이 정확히 하나이므로
$$
\begin{aligned}
\sum_{x \in B_n} w(x) &= \sum_{r=1}^{n} \sum_{\substack{x \in B_n \\ R_r(x) \in A_n}} w(R_r(x)) \\
&= n \sum_{y \in A_n} w(y)
\end{aligned}
$$
이다. 왼쪽은 분기과정의 (1)의 (iii)에 의해 $\rho^{*n}(n - 1)$이므로 첫 등식이 나온다. $P_1$에 대하여 거의 확실히 $W \ge Z_0 = 1$이고, $\{W < \infty\}$는 $\{W \le n\}$들이 증가하며 이루는 합집합이다. $\{W \le n\}$의 급수 표현의 족은 $\{S_N \le n\}$들의 교집합으로서 사건의 (4)의 (iv)에 의해 주어지므로, 사건의 (4)의 (i)과 (2)의 (iii)에 의해 $q = P_1(W < \infty) = \lim_{n \to \infty} P_1(W \le n) = \sum_{n \ge 1} P_1(W = n)$이다.

**(4)** $P_1(W > n) = \lim_{N \to \infty} P_1(S_N > n)$이고 이 수열은 줄지 않는다. [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (1)과 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (1)의 (i)에 의해, 그리고 세대의 크기의 평균과 분산의 (2)에 의해 $[0, \infty]$에서
$$
\begin{aligned}
&\sum_{n \ge 0} P_1(S_N > n) = \mathbb{E}_1(S_N) \\
&\quad = 1 + m_\rho + \dots + m_\rho^N
\end{aligned}
$$
이다. 이 수를 $M_N$이라 하자. $P_1(W > n) \ge P_1(S_N > n)$이므로 $M \ge M_N$이다. 거꾸로 자연수 $K$마다 $\sum_{n=0}^{K} P_1(W > n) = \lim_{N \to \infty} \sum_{n=0}^{K} P_1(S_N > n) \le \sup_N M_N$이므로 $M \le \sup_N M_N$이다. 따라서 $M = \sup_N M_N$이다. $m_\rho < 1$이면 이것은 $\tfrac{1}{1 - m_\rho}$이고([[geometric-series|등비급수]]의 (2)), $m_\rho \ge 1$이면 $M_N \ge N + 1$이므로 $\infty$이다.
:::

## 예시와 반례

:::example[전체가 세 명인 집안]
$\rho(0) = \tfrac{1}{3}$, $\rho(1) = \tfrac{1}{6}$, $\rho(2) = \tfrac{1}{2}$라 합시다. 전체가 세 명인 집안은 한 명씩 이어진 것과 첫 사람이 두 명을 남긴 것뿐이므로 확률은 $\rho(1)^2\rho(0) + \rho(2)\rho(0)^2 = \tfrac{1}{108} + \tfrac{1}{18} = \tfrac{7}{108}$입니다. 공식으로는 합이 $2$인 길이 $3$의 열 여섯 개를 더해 $\rho^{*3}(2) = 3\rho(0)^2\rho(2) + 3\rho(0)\rho(1)^2 = \tfrac{7}{36}$이고, $3$으로 나누면 같습니다.
:::

:::example[없거나 둘인 자손]
$\rho(0) = \rho(2) = \tfrac{1}{2}$이면 $\rho^{*n}(n - 1)$은 $n$명 가운데 $\tfrac{n-1}{2}$명이 둘을 남길 확률입니다. $n$이 짝수이면 $0$이고, $n = 2k + 1$이면
$$
\begin{aligned}
&P_1(W = 2k + 1) \\
&\quad = \frac{1}{2k + 1} \cdot \frac{C(2k + 1, k)}{2^{2k+1}}
\end{aligned}
$$
입니다($C(2k + 1, k)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]). $k = 0, 1, 2$에서 $\tfrac{1}{2}$, $\tfrac{1}{8}$, $\tfrac{1}{16}$입니다. $q = 1$이므로 모두 더하면 $1$이지만 $m_\rho = 1$이므로 평균은 $\infty$입니다.
:::

:::example[자손의 수가 포아송분포를 따를 때]
$\rho$가 [[poisson-distribution|포아송분포]] $\psi_\lambda$($\lambda > 0$)이면 $n$개의 합은 $\psi_{n\lambda}$를 따르므로([[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (2))
$$
\begin{aligned}
P_1(W = n) &= \frac{1}{n}\,e^{-n\lambda}\,\frac{(n\lambda)^{n-1}}{(n-1)!} \\
&= e^{-n\lambda}\,\frac{(n\lambda)^{n-1}}{n!}
\end{aligned}
$$
입니다. $\lambda < 1$이면 평균은 $\tfrac{1}{1 - \lambda}$입니다.
:::

:::counterexample[합만 맞으면 집안이 되는 것은 아니다]
$(0, 2, 0)$은 합이 $2$이지만 집안을 적은 열이 아닙니다. 첫 사람이 자손을 남기지 않으면 둘째 사람이 없기 때문입니다. 세 돌림 $(0, 2, 0)$, $(2, 0, 0)$, $(0, 0, 2)$ 가운데 처음 $k$개의 합이 $k$ 이상인 것은 $(2, 0, 0)$ 하나입니다.
:::

## 확인 질문

:::check[$\rho(0) = 0$이면 (3)의 공식은 무엇을 말하는가?]
모든 자손의 수가 $1$ 이상이므로 $n$개의 합이 $n - 1$일 수 없고 $P_1(W = n) = 0$입니다. 집안이 끊기지 않으므로 $W = \infty$일 확률이 $1$이고, $q = 0$과 맞습니다.
:::

:::check[$m_\rho > 1$일 때 $W$의 평균이 $\infty$인 까닭은 $m_\rho = 1$일 때와 같은가?]
다릅니다. $m_\rho > 1$이면 $P_1(W = \infty) = 1 - q > 0$이므로 $P_1(W > n)$이 $1 - q$ 이상이고 그 합이 $\infty$입니다. $m_\rho = 1$이고 $\rho(1) < 1$이면 $W$는 거의 확실히 유한하지만 $P_1(W > n)$이 천천히 줄어 합이 $\infty$입니다.
:::
