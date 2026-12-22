---
title: 같은 분포의 합과 시험함수
title_en: Sums of Identically Distributed Summands and Test Functions
aliases: [같은 분포의 항을 모두 공정한 부호로 바꾸기, 시험함수에 대한 중심극한 어림, smooth central limit estimate, replacing all summands by random signs]
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: "서로 독립이고 같은 분포를 가지며 기댓값이 0, 둘째 적률이 1 인 확률변수 n 개의 합을 √n 으로 나눈 W 와, 공정한 부호 n 개의 합을 √n 으로 나눈 것을 견준다. 시험함수의 기댓값의 차는 항을 하나씩 바꾸어 얻은 어림을 넘지 않는다. 셋째 적률 β 가 유한하면 차는 B₃β/(3√n) 이하이다."
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, sums-of-random-signs, smoothed-indicator-function, taylor-remainder-minimum-bound, independence-of-grouped-variables, swapping-one-summand, truncated-second-moment]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, 정리 1 의 증명 (p.3–4)"
    checked: original
    note: "출처는 S_{n,i} 와 Z_{n,i} 를 (X₁ + ⋯ + X_{i−1} + Y_{i+1} + ⋯ + Y_n)/√n, (X₁ + ⋯ + X_i + Y_{i+1} + ⋯ + Y_n)/√n 으로 두고 이웃한 두 Z 의 기댓값의 차를 더한다. 이 항목의 V_k 와 Z_k 가 그것이다. 출처의 Y_i 는 표준정규 확률변수여서 Z_{n,0} 이 처음부터 표준정규이고, 여기서는 Y_k 를 공정한 부호로 두어 Z₀ 이 T_n/√n 과 같은 분포를 갖는다. 출처는 충분히 큰 n 에서 차가 2ε 이하라고 적고, 이 항목의 (2)는 같은 계산을 n 마다의 부등식으로 적은 것이다."
  - ref: chatterjee-survey-stein-method
    loc: "5. Some open problems, 식 (5)와 그 앞 (p.19–20)"
    checked: original
    note: "여러 변수의 함수에서 자리를 하나씩 바꾸고 i 에 대하여 더해 차를 셋째 도함수의 크기의 합으로 누른다. 합을 √n 으로 나눈 함수가 그 특별한 경우라고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
서로 독립인 확률변수는 [[independent-random-variables|독립인 확률변수]]의 것이고, 같은 분포를 갖는다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 확률변수의 합은 [[linearity-of-expectation|기댓값의 선형성]]의 것이고, 공정한 부호와 $|X|^3$은 [[sums-of-random-signs|공정한 부호의 합]]의 것이다. 시험함수와 $|h''| \le B_2$, $|h'''| \le B_3$이라는 말은 [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 것이고, 최솟값으로 만든 확률변수는 [[swapping-one-summand|합의 한 항 바꾸기]]의 것이며, 사건 $\{|X| > c\}$는 [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 것이다.

$n$을 자연수라 하자. $(\Omega, m)$은 이산 확률공간이고 $X_1, \dots, X_n$은 그 위의 확률변수로서 서로 독립이고 모두 같은 분포를 가지며
$$
\mathbb{E}(X_1) = 0, \qquad \mathbb{E}(X_1^2) = 1
$$
이다. $(\Omega', m')$은 이산 확률공간이고 $\zeta_1, \dots, \zeta_n$은 그 위의 서로 독립인 공정한 부호이며, $\mathbb{E}'$은 그 위의 기댓값이다. 두 확률공간은 같아도 되고 달라도 된다.
$$
\begin{aligned}
W &= \frac{1}{\sqrt{n}}(X_1 + \cdots + X_n), \\
T_n &= \zeta_1 + \cdots + \zeta_n
\end{aligned}
$$
으로 둔다. $h$를 시험함수라 하고 $|h''| \le B_2$, $|h'''| \le B_3$이라 하자. 다음이 성립한다.

1. (모두 바꾸기)
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(W)) - \mathbb{E}'\Bigl(h\Bigl(\frac{T_n}{\sqrt{n}}\Bigr)\Bigr)\Bigr| \\
   &\le \mathbb{E}\Bigl(\min\Bigl\{\frac{B_3|X_1|^3}{6\sqrt{n}}, B_2X_1^2\Bigr\}\Bigr) \\
   &\quad + \frac{B_3}{6\sqrt{n}}
   \end{aligned}
   $$
   이다.
2. (자르는 자리를 정한 꼴) 모든 양의 실수 $\varepsilon$에서 (1)의 왼쪽은
   $$
   \begin{aligned}
   &\frac{B_3\,\varepsilon}{6} + B_2\,\mathbb{E}\bigl(X_1^2\,\chi_{\{|X_1| > \varepsilon\sqrt{n}\}}\bigr) \\
   &\quad + \frac{B_3}{6\sqrt{n}}
   \end{aligned}
   $$
   이하이다.
3. (셋째 적률이 유한할 때) $\beta = \mathbb{E}(|X_1|^3) < \infty$이면 $1 \le \beta$이고, (1)의 왼쪽은
   $$
   \frac{B_3(\beta + 1)}{6\sqrt{n}} \le \frac{B_3\,\beta}{3\sqrt{n}}
   $$
   이하이다.
:::

:::english
Mutual independence, identical distribution, sums of random variables, fair random signs, and $|X|^3$ are those of the corresponding entries. Test functions and the phrases $|h''| \le B_2$, $|h'''| \le B_3$ are those of the entry on the smoothed indicator function, the random variables formed with minima are those of the entry on swapping one summand, and the event $\{|X| > c\}$ is that of the entry on truncated second moments.

Let $n$ be a natural number. Let $(\Omega, m)$ be a discrete probability space and $X_1, \dots, X_n$ mutually independent, identically distributed random variables on it with
$$
\mathbb{E}(X_1) = 0, \qquad \mathbb{E}(X_1^2) = 1.
$$
Let $(\Omega', m')$ be a discrete probability space with mutually independent fair random signs $\zeta_1, \dots, \zeta_n$ on it, and let $\mathbb{E}'$ be its expectation. The two spaces may be equal or different. Put
$$
\begin{aligned}
W &= \frac{1}{\sqrt{n}}(X_1 + \cdots + X_n), \\
T_n &= \zeta_1 + \cdots + \zeta_n.
\end{aligned}
$$
Let $h$ be a test function with $|h''| \le B_2$ and $|h'''| \le B_3$. The following hold.

1. (Replacing all summands)
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(W)) - \mathbb{E}'\Bigl(h\Bigl(\frac{T_n}{\sqrt{n}}\Bigr)\Bigr)\Bigr| \\
   &\le \mathbb{E}\Bigl(\min\Bigl\{\frac{B_3|X_1|^3}{6\sqrt{n}}, B_2X_1^2\Bigr\}\Bigr) \\
   &\quad + \frac{B_3}{6\sqrt{n}}.
   \end{aligned}
   $$
2. (Form with a cut-off) For every positive real $\varepsilon$, the left side of (1) is at most
   $$
   \begin{aligned}
   &\frac{B_3\,\varepsilon}{6} + B_2\,\mathbb{E}\bigl(X_1^2\,\chi_{\{|X_1| > \varepsilon\sqrt{n}\}}\bigr) \\
   &\quad + \frac{B_3}{6\sqrt{n}}.
   \end{aligned}
   $$
3. (Finite third moment) If $\beta = \mathbb{E}(|X_1|^3) < \infty$, then $1 \le \beta$ and the left side of (1) is at most
   $$
   \frac{B_3(\beta + 1)}{6\sqrt{n}} \le \frac{B_3\,\beta}{3\sqrt{n}}.
   $$
:::

## 직관

합 $X_1 + \cdots + X_n$의 항을 뒤에서부터 하나씩 공정한 부호로 바꿉니다. 한 번 바꿀 때 달라지는 양은 [[swapping-one-summand|합의 한 항 바꾸기]]가 누릅니다. 각 항을 $\sqrt{n}$으로 나누었으므로 셋째 거듭제곱은 $1/(n\sqrt{n})$배가 되고, 이런 바꾸기를 $n$번 하면 전체는 $1/\sqrt{n}$의 상수배입니다. 한 번에 드는 오차의 크기가 $1/n$보다 빨리 작아지는 것이 핵심입니다. 이차항은 크기가 $1/n$ 정도여서 남았다면 다 더했을 때 작아지지 않을 수 있는데, $X_k$와 부호의 둘째 적률이 모두 $1$이라 지워집니다.

셋째 적률이 없으면 (2)를 씁니다. $|X_1| \le \varepsilon\sqrt{n}$인 곳에서는 셋째 거듭제곱의 어림이 $\varepsilon$만큼 작고, 그보다 큰 곳에서는 둘째 적률에서 큰 값이 차지하는 몫만 남습니다. $n$이 커지면 그 몫은 $0$으로 갑니다.

$X_k$들이 있는 확률공간에는 부호를 놓을 자리가 없을 수 있습니다. 그래서 분포를 그대로 둔 채 둘을 모두 담는 확률공간으로 먼저 옮깁니다. 기댓값은 분포만으로 정해지므로 옮겨도 달라지지 않습니다.

## 증명

:::idea
$X_1, \dots, X_n$의 사본과 공정한 부호 $n$개를 한 확률공간에 서로 독립이게 놓는다. 앞의 $k$개는 $X$이고 나머지는 부호인 합 $Z_k$를 두고, $Z_k$와 $Z_{k-1}$의 공통 부분 $V_k$에 한 항 바꾸기를 쓴 뒤 $k$에 대하여 더한다.
:::

:::hint
$Z_k$와 $Z_{k-1}$은 항 하나만 다릅니다. 그 항을 뺀 $V_k$는 $\widetilde{X}_k$와도 $Y_k$와도 독립입니다.
:::

:::hint
$\min\{\cdot, \cdot\}$ 안의 두 수에 $1/n$이 공통으로 들어 있습니다. $n$개를 더하면 이 $1/n$이 없어집니다.
:::

:::proof
[[swapping-one-summand|합의 한 항 바꾸기]]의 번호를 "바꾸기의 (3)"처럼 쓴다.

**한 확률공간으로 옮기기.** $\{1, -1\}$ 위의 균등 확률공간을 따르는 확률변수는 공정한 부호이다. [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 (5)를, 그 항목의 집합 $W$를 $\mathbb{R}$로, $l$을 $n$으로 두고 모두 $\{1, -1\}$ 위의 균등 확률공간인 $(T_j, \mu_j)$에 쓰면, 이산 확률공간 $(\widetilde{\Omega}, \widetilde{m})$과 그 위의 확률변수 $\widetilde{X}_1, \dots, \widetilde{X}_n, Y_1, \dots, Y_n$이 있어, 이 $2n$개는 서로 독립이고, $\widetilde{X}_k$는 $X_k$와 같은 분포를 가지며, $Y_k$는 공정한 부호이다. 그 위의 기댓값을 $\widetilde{\mathbb{E}}$로 쓴다. $0 \le k \le n$인 정수 $k$마다
$$
\begin{aligned}
Z_k &= \frac{1}{\sqrt{n}}\Bigl(\sum_{i=1}^{k} \widetilde{X}_i \\
&\qquad\quad + \sum_{i=k+1}^{n} Y_i\Bigr)
\end{aligned}
$$
로 두고, $1 \le k \le n$이면
$$
\begin{aligned}
V_k &= \frac{1}{\sqrt{n}}\Bigl(\sum_{i=1}^{k-1} \widetilde{X}_i \\
&\qquad\quad + \sum_{i=k+1}^{n} Y_i\Bigr)
\end{aligned}
$$
로 둔다. 빈 합은 $0$이고, $n = 1$이면 $V_1$은 값이 $0$인 상수 확률변수이다. $1 \le k \le n$에서
$$
\begin{aligned}
Z_k &= V_k + \frac{\widetilde{X}_k}{\sqrt{n}}, \\
Z_{k-1} &= V_k + \frac{Y_k}{\sqrt{n}}
\end{aligned}
$$
이다.

**양 끝.** 같은 (5)의 (iii)을 $g$에서의 값이 $\frac{1}{\sqrt{n}}\sum_{i=1}^{n} g(i)$인 함수에 쓰면 $Z_n$과 $W$는 같은 분포를 갖는다. 또 $Y_1, \dots, Y_n$은 서로 독립이고($2n$개의 열의 부분 열이다. [[independent-random-variables|독립인 확률변수]]의 (4)의 (i)) $\zeta_1, \dots, \zeta_n$도 그러하며 모두 $\{1, -1\}$ 위의 균등 확률공간을 따르므로, 독립인 확률변수의 (6)의 (ii)에 의해 두 결합 함수는 같은 곱 확률공간을 따른다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)와 (6)에 의해 $Z_0$과 $T_n/\sqrt{n}$은 같은 분포를 갖는다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해
$$
\begin{aligned}
\mathbb{E}(h(W)) &= \widetilde{\mathbb{E}}(h(Z_n)), \\
\mathbb{E}'\Bigl(h\Bigl(\frac{T_n}{\sqrt{n}}\Bigr)\Bigr) &= \widetilde{\mathbb{E}}(h(Z_0))
\end{aligned}
$$
이다.

**한 번 바꾸기.** $1 \le k \le n$이라 하자. 서로 독립인 $2n$개의 열에서 $\widetilde{X}_i$는 $i$번째, $Y_i$는 $n + i$번째이다. $V_k$는 $k$번째와 $n + k$번째 계수가 $0$인 일차결합이므로, 나누어 묶은 확률변수의 독립의 (1)의 (iii)에 의해 $\{1, \dots, 2n\} - \{k, n + k\}$의 좌표로 정해진다. $\widetilde{X}_k/\sqrt{n}$은 $\{k\}$의, $Y_k/\sqrt{n}$은 $\{n + k\}$의 좌표로 정해진다. 같은 항목의 (3)에 의해 $V_k$는 $\widetilde{X}_k/\sqrt{n}$과 독립이고, $Y_k/\sqrt{n}$과도 독립이다. $\widetilde{X}_k$는 $X_k$, 따라서 $X_1$과 같은 분포를 가지므로 분포로 구하는 기댓값의 (5)에 의해 기댓값이 $0$이고 둘째 적률이 $1$이며, $Y_k$는 $0$과 $1$이다. 그러므로 $\widetilde{X}_k/\sqrt{n}$과 $Y_k/\sqrt{n}$은 분산이 있고 기댓값이 $0$이며 둘째 적률이 모두 $1/n$이다. 바꾸기의 (3)을 $U = V_k$, $X = \widetilde{X}_k/\sqrt{n}$, $R = Y_k/\sqrt{n}$에 쓴다. 모든 실수 $y$에서
$$
\begin{aligned}
&\min\Bigl\{\frac{B_3}{6}\Bigl|\frac{y}{\sqrt{n}}\Bigr|^3, B_2\Bigl(\frac{y}{\sqrt{n}}\Bigr)^2\Bigr\} \\
&= \frac{1}{n}\min\Bigl\{\frac{B_3|y|^3}{6\sqrt{n}}, B_2y^2\Bigr\}
\end{aligned}
$$
이고, $|y| = 1$이면 이 값은 $\frac{B_3}{6n\sqrt{n}}$ 이하이다. $M = \mathbb{E}\bigl(\min\bigl\{\frac{B_3|X_1|^3}{6\sqrt{n}}, B_2X_1^2\bigr\}\bigr)$로 두면 분포로 구하는 기댓값의 (5)에 의해
$$
\begin{aligned}
&|\widetilde{\mathbb{E}}(h(Z_k)) - \widetilde{\mathbb{E}}(h(Z_{k-1}))| \\
&\quad \le \frac{M}{n} + \frac{B_3}{6n\sqrt{n}}
\end{aligned}
$$
이다. $P(|Y_k| = 1) = 1$이므로 $Y_k$에 관한 기댓값은 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (iii)으로 눌렀다.

**1의 증명.** [[telescoping-sum|망원 합]]의 (1)에 의해
$$
\begin{aligned}
&\widetilde{\mathbb{E}}(h(Z_n)) - \widetilde{\mathbb{E}}(h(Z_0)) \\
&= \sum_{k=1}^{n}\bigl(\widetilde{\mathbb{E}}(h(Z_k)) \\
&\qquad\qquad - \widetilde{\mathbb{E}}(h(Z_{k-1}))\bigr)
\end{aligned}
$$
이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (5), (3), (2)에 의해 이것의 절댓값은 $n\bigl(\frac{M}{n} + \frac{B_3}{6n\sqrt{n}}\bigr) = M + \frac{B_3}{6\sqrt{n}}$ 이하이다.

**2의 증명.** $y$를 실수라 하자. [[taylor-remainder-minimum-bound|두 가지로 누르는 테일러 나머지]]의 (4)를 $B_3$ 대신 $B_3/\sqrt{n}$, $c = \varepsilon\sqrt{n}$에 쓰면, $|y| \le \varepsilon\sqrt{n}$일 때 최소는 $\frac{B_3\varepsilon}{6}y^2$ 이하이고 $|y| > \varepsilon\sqrt{n}$일 때 $B_2y^2$ 이하이다. 따라서
$$
\begin{aligned}
&\min\Bigl\{\frac{B_3|X_1|^3}{6\sqrt{n}}, B_2X_1^2\Bigr\} \\
&\quad \le \frac{B_3\varepsilon}{6}X_1^2 + B_2X_1^2\chi_{\{|X_1| > \varepsilon\sqrt{n}\}}
\end{aligned}
$$
이다. 기댓값을 취하고 $\mathbb{E}(X_1^2) = 1$을 쓰면 $M$이 (2)의 앞 두 항 이하이다.

**3의 증명.** 바꾸기의 (4)를 $Y = X_1$에 쓰면 $\sigma = 1$이므로 $1 \le \beta$이다. 최소는 첫째 수 이하이므로 $M \le \frac{B_3\beta}{6\sqrt{n}}$이고, (1)에서 첫째 어림이 나온다. $\beta + 1 \le 2\beta$이므로 둘째 부등식이 성립한다.
:::

## 예시와 반례

:::example[두 값을 갖는 항의 합]
$X_k$가 확률 $1/5$로 $2$, 확률 $4/5$로 $-1/2$이면 기댓값은 $0$, 둘째 적률은 $1$, $\beta = 17/10$입니다. (3)에 의해 차는 $\frac{B_3}{6\sqrt{n}}\cdot\frac{27}{10} = \frac{9B_3}{20\sqrt{n}}$ 이하입니다. $h = h_{0,4}$로 두면 $B_3 = \frac{105}{128}$이고, $n = 1$이면 어림은 약 $0.369$, $n = 100$이면 약 $0.037$입니다.
:::

:::example[항이 하나뿐인 n = 1]
$n = 1$이면 $V_1 = 0$이고 바꾸는 일은 한 번입니다. (1)은 $X_1$과 공정한 부호 $\zeta_1$에 대하여
$$
\begin{aligned}
&|\mathbb{E}(h(X_1)) - \mathbb{E}'(h(\zeta_1))| \\
&\le \mathbb{E}\Bigl(\min\Bigl\{\tfrac{B_3|X_1|^3}{6}, B_2X_1^2\Bigr\}\Bigr) \\
&\quad + \frac{B_3}{6}
\end{aligned}
$$
이라고 말합니다. 두 확률변수의 첫째와 둘째 적률이 같으므로 $h$가 이차식에 가까울수록 기댓값도 가깝습니다. 이것은 극한과 상관없는 부등식입니다.
:::

:::counterexample[둘째 적률이 1 이 아닌 항]
모든 $X_k$가 값이 $0$인 상수이면 기댓값은 $0$이고 서로 독립이며 같은 분포를 갖지만 둘째 적률이 $0$입니다. 이때 $W = 0$이고 $\mathbb{E}(h(W)) = h(0)$입니다. $\mathbb{E}'(h(T_n/\sqrt{n}))$은 $n$이 커질 때 $\int h\varphi$로 수렴하므로, $h(0)$과 $\int h\varphi$가 다른 $h$에서는 차가 $0$으로 가지 않습니다. (1)의 오른쪽을 그대로 계산하면 $\frac{B_3}{6\sqrt{n}}$이어서 $0$으로 가므로, 그런 $h$와 충분히 큰 $n$에서는 (1)의 부등식이 깨집니다. 둘째 적률이 같다는 것이 이차항을 지우는 데 꼭 쓰입니다.
:::

## 확인 질문

:::check[X₁ 이 공정한 부호이면 (3)의 오른쪽은 얼마이고 왼쪽은 얼마인가?]
$\beta = 1$이므로 오른쪽은 $B_3/(3\sqrt{n})$입니다. 왼쪽은 $W$와 $T_n/\sqrt{n}$이 같은 분포를 가지므로 $0$입니다. 바꾸기 전과 후가 같은 분포인데도 어림이 $0$이 아닌 것은, 한 번 바꿀 때마다 두 나머지를 따로 눌러 더하기 때문입니다.
:::

:::check[(2)에서 ε 을 n 에 따라 줄이면 셋째 적률이 없을 때도 1/√n 의 상수배를 얻는가?]
얻는다는 보장이 없습니다. $\varepsilon = 1/\sqrt{n}$으로 두면 첫 항은 $\frac{B_3}{6\sqrt{n}}$이지만 둘째 항은 $B_2\mathbb{E}(X_1^2\chi_{\{|X_1| > 1\}})$이 되어 $n$이 커져도 줄지 않습니다. 둘째 항이 작아지려면 $\varepsilon\sqrt{n}$이 커져야 하고, 얼마나 빨리 작아지는지는 $X_1$의 분포에 달려 있습니다.
:::
