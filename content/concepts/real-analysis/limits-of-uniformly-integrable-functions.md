---
title: 고르게 적분가능한 함수열의 극한
title_en: Limits of Uniformly Integrable Sequences of Functions
aliases: [한 분할로 고르게 적분가능한 함수열, 적분의 극한으로 정한 함수, uniform Riemann integrability, limit in the mean of Riemann integrable functions]
kind: lemma
field: real-analysis
msc: ["26B15", "26A42"]
level: grad
summary: 유계인 리만 적분가능한 함수들의 적분이 모든 작은 상자에서 수렴하고, 한 분할의 상합과 하합의 차가 충분히 뒤의 모든 함수에서 함께 작으면, 그 극한이 되는 리만 적분가능한 함수가 있고 차의 절댓값의 적분이 0 으로 간다. 극한 함수는 작은 정육면체에서의 평균의 극한으로 정한다.
requires: [closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, integral-over-subboxes, linearity-and-monotonicity-on-a-box, absolute-value-and-product-on-a-box, refinement-of-a-box-partition, limit-superior-and-inferior, interior-and-closure, rationals-are-countable]
proof: full
sources:
  - ref: venkatesh-front-tracking
    loc: "3.2 절, Theorem 3.3 의 증명 (p.15–16)"
    checked: original
    note: "출처는 근사해의 극한을 헬리의 정리와 대각선 논법으로 부분수열을 골라 얻는다. 이 보조정리는 그 걸음을 대신하려고 이 사이트에서 쓴 것이다. 부분수열을 고르지 않고 극한을 식으로 정한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $K \subseteq \mathbb{R}^n$은 비퇴화 [[closed-box-in-rn|닫힌 상자]]이다. 분할 $\mathbf{P}$와 그 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이고, $U(\mathbf{P}, \cdot)$, $L(\mathbf{P}, \cdot)$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]], 적분은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이며, $\limsup$과 $\liminf$는 [[limit-superior-and-inferior|상극한과 하극한]]의 것이다. $n = 1$이면 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]에 의해 $K$를 닫힌구간 $[a, b]$로, 적분을 $\int_a^b$로 읽는다. 상자 $S$의 내부를 $\operatorname{Int} S$로 쓴다([[interior-and-closure]]).

$M \ge 0$이 실수이고, 모든 자연수 $m$에서 $u_m : K \to [-M, M]$이 리만 적분가능하며 다음 두 조건을 만족한다고 하자.

- (가) $K$에 포함되는 모든 비퇴화 닫힌 상자 $S$에서 $m$번째 항이 $\int_S u_m$인 수열이 수렴한다.
- (나) 모든 $\varepsilon > 0$에 대하여 $K$의 분할 $\mathbf{P}$와 자연수 $m_0$이 있어, $m \ge m_0$이면 $U(\mathbf{P}, u_m) - L(\mathbf{P}, u_m) \le \varepsilon$이다.

$z \in K$와 자연수 $j$에 대하여
$$
\begin{aligned}
Q_j(z) &= \{y \in K : \text{모든 } i \text{에서} \\
&\qquad |y_i - z_i| \le 2^{-j}\}
\end{aligned}
$$
로 둔다. 이것은 $K$에 포함되는 비퇴화 닫힌 상자이다. (가)에 의해
$$
A_j(z) = \lim_{m \to \infty} \frac{1}{\operatorname{vol}(Q_j(z))}\int_{Q_j(z)} u_m
$$
이 정해지고 $|A_j(z)| \le M$이므로, $u(z) = \limsup_{j \to \infty} A_j(z)$로 함수 $u : K \to [-M, M]$을 정한다. 다음이 성립한다.

1. (극한 함수) $u$는 리만 적분가능하고 $m \to \infty$일 때 $\int_K |u_m - u| \to 0$이다.
2. (값의 범위) $S$가 $K$에 포함되는 비퇴화 닫힌 상자이고 $z \in \operatorname{Int} S$이면
   $$
   \begin{aligned}
   &\limsup_{m \to \infty}\,\inf_S u_m \le u(z) \\
   &\quad \le \liminf_{m \to \infty}\,\sup_S u_m
   \end{aligned}
   $$
   이다.
3. (다른 방법으로 정한 극한) $v : K \to \mathbb{R}$가 유계이고, (2)의 모든 $S$와 $z$에서 $u(z)$를 $v(z)$로 바꾼 부등식을 만족하면, $v$는 리만 적분가능하고 $\int_K |u_m - v| \to 0$이다.
:::

:::english
Let $n$ be a natural number and $K \subseteq \mathbb{R}^n$ a nondegenerate closed box. A partition $\mathbf{P}$ and its subboxes $R_\alpha$ are those of the item on partitions of a box, $U(\mathbf{P}, \cdot)$, $L(\mathbf{P}, \cdot)$ are those of the item on Darboux sums on a box, the integral is that of the item on the Riemann integral on a box, and $\limsup$ and $\liminf$ are those of the item on limits superior and inferior. If $n = 1$, then by the item on one- and two-dimensional integrals $K$ is read as a closed interval $[a, b]$ and the integral as $\int_a^b$. The interior of a box $S$ is written $\operatorname{Int} S$.

Let $M \ge 0$ be real, and for every natural number $m$ let $u_m : K \to [-M, M]$ be Riemann integrable. Assume the following two conditions.

- (a) For every nondegenerate closed box $S$ contained in $K$, the sequence with $m$th term $\int_S u_m$ converges.
- (b) For every $\varepsilon > 0$ there are a partition $\mathbf{P}$ of $K$ and a natural number $m_0$ such that $U(\mathbf{P}, u_m) - L(\mathbf{P}, u_m) \le \varepsilon$ for $m \ge m_0$.

For $z \in K$ and a natural number $j$ put
$$
\begin{aligned}
Q_j(z) &= \{y \in K : |y_i - z_i| \le 2^{-j} \\
&\qquad \text{for every } i\}.
\end{aligned}
$$
This is a nondegenerate closed box contained in $K$. By (a) the limit
$$
A_j(z) = \lim_{m \to \infty} \frac{1}{\operatorname{vol}(Q_j(z))}\int_{Q_j(z)} u_m
$$
exists, and $|A_j(z)| \le M$; so $u(z) = \limsup_{j \to \infty} A_j(z)$ defines a function $u : K \to [-M, M]$. The following hold.

1. (The limit function) $u$ is Riemann integrable and $\int_K |u_m - u| \to 0$ as $m \to \infty$.
2. (Range of values) If $S$ is a nondegenerate closed box contained in $K$ and $z \in \operatorname{Int} S$, then
   $$
   \begin{aligned}
   &\limsup_{m \to \infty}\,\inf_S u_m \le u(z) \\
   &\quad \le \liminf_{m \to \infty}\,\sup_S u_m.
   \end{aligned}
   $$
3. (Limits defined in another way) If $v : K \to \mathbb{R}$ is bounded and satisfies, for all $S$ and $z$ as in (2), the inequalities obtained by replacing $u(z)$ by $v(z)$, then $v$ is Riemann integrable and $\int_K |u_m - v| \to 0$.
:::

## 직관

적분의 뜻으로 서로 가까워지는 함수열은 점마다 수렴하지 않을 수 있습니다. 그래서 극한 함수의 값을 점에서 읽지 않고 점 둘레의 작은 정육면체에서의 평균으로 읽습니다. 평균은 적분이므로 (가)에 의해 수렴합니다.

평균으로 정한 함수가 다시 리만 적분가능할지는 따로 물어야 합니다. 이것을 보장하는 것이 (나)입니다. 한 분할에서 모든 $u_m$의 오르내림이 함께 작으므로, 작은 상자 안에서 극한이 오르내릴 수 있는 폭도 그만큼 작습니다.

(3)은 극한을 어떤 식으로 정했는지가 중요하지 않다고 말합니다. 작은 상자 안의 값이 $u_m$들의 값의 범위를 벗어나지 않으면 충분합니다. 두 변수 함수의 극한을 한 변수씩 정해 놓고도 두 변수의 적분에 쓸 수 있는 까닭입니다.

## 증명

:::idea
(2)를 먼저 보이고, (1)은 (3)의 특별한 경우로 얻는다. (3)에서는 작은 상자마다 $v$의 오르내림을 $u_m$의 오르내림으로 누른다. (2)의 부등식은 내부의 점에서만 말하므로, 경계의 값이 적분에 영향을 주지 않는다는 것을 먼저 적어 둔다.
:::

:::hint
작은 상자 $R_\alpha$의 내부에서 $v$의 값은 $\limsup_m \inf u_m$과 $\liminf_m \sup u_m$ 사이에 있다. 이 두 수의 차에 부피를 곱해 더한 것을 (나)로 눌러 보라.
:::

:::proof
**$Q_j(z)$.** $K$의 $i$번째 변이 $[a_i, b_i]$이면 $Q_j(z)$의 $i$번째 변은 $[\max(a_i, z_i - 2^{-j}), \min(b_i, z_i + 2^{-j})]$이고, $a_i \le z_i \le b_i$, $a_i < b_i$이므로 길이가 양수이다. [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 (2)에 의해 $u_m$은 $Q_j(z)$에서 적분가능하다.

**(2).** $z \in \operatorname{Int} S$이면 충분히 큰 모든 $j$에서 $Q_j(z) \subseteq S$이다. 그런 $j$와 모든 $m$에서 $Q_j(z)$에서의 $u_m$의 평균은 $\inf_S u_m$ 이상이고 $\sup_S u_m$ 이하이다. 평균은 $m \to \infty$일 때 $A_j(z)$로 수렴하므로
$$
\begin{aligned}
&\limsup_{m \to \infty}\,\inf_S u_m \le A_j(z) \\
&\quad \le \liminf_{m \to \infty}\,\sup_S u_m
\end{aligned}
$$
이다. 양 끝은 $j$에 따르지 않으므로 $j$에 대한 상극한도 그 사이에 있다.

**경계는 세지 않아도 된다.** $g : K \to \mathbb{R}$가 유계이고 $\mathbf{P}$가 $K$의 분할이며, 작은 상자 $R_\alpha$마다 실수 $c_\alpha$가 있어 $\operatorname{Int} R_\alpha$에서 $g \le c_\alpha$라 하자. 그러면
$$
\overline{\int_K} g \le \sum_\alpha c_\alpha\operatorname{vol}(R_\alpha)
$$
이다. 합은 다르부 합에서와 같이 모든 첨수 열 $\alpha$에 대한 것이다. $|g| \le B$, $|c_\alpha| \le B$인 $B$를 잡는다. 분할의 모든 변의 길이보다 $2\rho$가 작은 $\rho > 0$에 대하여, 각 축의 분할점 $t$마다 $t - \rho$와 $t + \rho$ 가운데 $K$의 변에 드는 것을 더한 [[refinement-of-a-box-partition|세분]]을 $\mathbf{P}_\rho$라 하자. 각 $R_\alpha$에서 변마다 양 끝을 $\rho$씩 줄인 상자 $R_\alpha^\rho$는 $\mathbf{P}_\rho$의 작은 상자이고 $\operatorname{Int} R_\alpha$에 포함된다. 나머지 작은 상자의 부피의 합은 $\operatorname{vol}(K) - \sum_\alpha \operatorname{vol}(R_\alpha^\rho)$이다. 따라서
$$
\begin{aligned}
&\overline{\int_K} g \le U(\mathbf{P}_\rho, g) \\
&\ \le \sum_\alpha c_\alpha\operatorname{vol}(R_\alpha^\rho) \\
&\quad + B\Bigl(\operatorname{vol}(K) - \sum_\alpha \operatorname{vol}(R_\alpha^\rho)\Bigr)
\end{aligned}
$$
이고, $\rho \to 0$이면 $\operatorname{vol}(R_\alpha^\rho) \to \operatorname{vol}(R_\alpha)$이므로 오른쪽은 $\sum_\alpha c_\alpha\operatorname{vol}(R_\alpha)$로 간다.

**(3).** $\varepsilon > 0$이라 하고 (나)의 $\mathbf{P}$와 $m_0$을 잡는다. 작은 상자마다
$$
\begin{aligned}
\lambda_\alpha &= \limsup_{m \to \infty}\,\inf_{R_\alpha} u_m, \\
\mu_\alpha &= \liminf_{m \to \infty}\,\sup_{R_\alpha} u_m
\end{aligned}
$$
으로 둔다. 작은 상자의 부피의 합은 $\operatorname{vol}(K)$이다. 먼저
$$
\begin{aligned}
&\lambda_\alpha \le \mu_\alpha, \\
&\sum_\alpha (\mu_\alpha - \lambda_\alpha)\operatorname{vol}(R_\alpha) \le \varepsilon
\end{aligned}
$$
임을 보인다. (2)의 $u$의 $\operatorname{Int} R_\alpha$에서의 값이 두 수의 사이에 있으므로 첫 식이 성립한다. $\eta > 0$이라 하자. 작은 상자는 유한 개이므로 상극한과 하극한의 정의에 의해 $m_1 \ge m_0$이 있어, 모든 $m \ge m_1$과 모든 $\alpha$에서 $\sup_{R_\alpha} u_m \ge \mu_\alpha - \eta$이고 $\inf_{R_\alpha} u_m \le \lambda_\alpha + \eta$이다. 그런 $m$ 하나에서
$$
\begin{aligned}
&\sum_\alpha (\mu_\alpha - \lambda_\alpha)\operatorname{vol}(R_\alpha) \\
&\ \le U(\mathbf{P}, u_m) - L(\mathbf{P}, u_m) \\
&\quad + 2\eta\operatorname{vol}(K) \\
&\ \le \varepsilon + 2\eta\operatorname{vol}(K)
\end{aligned}
$$
이고 $\eta$는 임의이다.

*적분가능.* 가정에 의해 $\operatorname{Int} R_\alpha$에서 $\lambda_\alpha \le v \le \mu_\alpha$이다. 위의 사실을 $v$와 $-v$에 쓰면 $v$의 상적분은 $\sum_\alpha \mu_\alpha\operatorname{vol}(R_\alpha)$ 이하이고 하적분은 $\sum_\alpha \lambda_\alpha\operatorname{vol}(R_\alpha)$ 이상이다. 둘의 차는 $\varepsilon$ 이하이고 $\varepsilon$은 임의이므로 $v$는 리만 적분가능하다.

*거리.* $R_\alpha$에서의 $u_m$의 평균을 $a_\alpha(m)$이라 하자. (가)에 의해 $a_\alpha(m)$은 어떤 $a_\alpha$로 수렴하고, (2)의 증명에서와 같이 $\lambda_\alpha \le a_\alpha \le \mu_\alpha$이다. 따라서 $\operatorname{Int} R_\alpha$에서 $|v - a_\alpha| \le \mu_\alpha - \lambda_\alpha$이다. 또 $R_\alpha$에서 $|u_m - a_\alpha(m)| \le \sup_{R_\alpha} u_m - \inf_{R_\alpha} u_m$이다. $u_m - v$는 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 적분가능하고 [[absolute-value-and-product-on-a-box|상자 위의 절댓값과 곱]]에 의해 $|u_m - v|$도 그렇다. 경계에 관한 사실을 $|u_m - v|$에 쓰면 $m \ge m_0$일 때
$$
\begin{aligned}
&\int_K |u_m - v| \\
&\ \le U(\mathbf{P}, u_m) - L(\mathbf{P}, u_m) \\
&\quad + \sum_\alpha |a_\alpha(m) - a_\alpha|\operatorname{vol}(R_\alpha) \\
&\quad + \sum_\alpha (\mu_\alpha - \lambda_\alpha)\operatorname{vol}(R_\alpha) \\
&\ \le 2\varepsilon + \sum_\alpha |a_\alpha(m) - a_\alpha|\operatorname{vol}(R_\alpha)
\end{aligned}
$$
이다. 마지막 합은 유한 개의 항의 합이고 $m \to \infty$일 때 $0$으로 간다. 따라서 충분히 큰 $m$에서 왼쪽은 $3\varepsilon$ 이하이다.

**(1).** $u$는 $[-M, M]$에 값을 갖고 (2)를 만족하므로 (3)을 $v = u$에 쓴다.
:::

## 예시와 반례

:::example[점마다 수렴하지 않는 계단들]
$K = [0, 1]$이고, 자연수 $m$을 $0 \le j < 2^i$인 정수 $i$, $j$로 $m = 2^i + j$라 적어 $u_m$을 $[j2^{-i}, (j + 1)2^{-i}]$에서 $1$, 나머지에서 $0$인 함수라 합시다. 어느 점 $x$에서도 $u_m(x)$는 $0$과 $1$을 한없이 되풀이하므로 수렴하지 않습니다. 그러나 $\int_0^1 u_m = 2^{-i} \to 0$이어서 (가)가 성립하고 모든 $A_j(z)$는 $0$입니다. (나)도 성립합니다. $2^{-p} \le \frac{\varepsilon}{3}$인 $p$를 잡고 $[0, 1]$을 $2^p$등분하면, $i \ge p$인 $u_m$은 많아야 세 칸에서만 $0$이 아니므로 상합과 하합의 차가 $3 \cdot 2^{-p}$ 이하입니다. 보조정리가 주는 극한은 영함수입니다.
:::

:::counterexample[(나)가 없으면 극한이 리만 적분가능하지 않을 수 있다]
$[0, 1]$의 유리수를 [[rationals-are-countable|유리수의 열거]]에서 나오는 차례로 늘어놓아 $r_1, r_2, \dots$라 하고, $K = [0, 1]$에서, $u_m$을 $i = 1, \dots, m$에 대한 열린구간 $(r_i - 4^{-i-1}, r_i + 4^{-i-1})$들의 합집합에서 $1$, 나머지에서 $0$인 함수라 합시다. $u_m$은 불연속점이 유한 개인 계단이고 $m$에 대하여 커집니다. $m < m'$이면 $\int_0^1 |u_{m'} - u_m| \le \sum_{i=m+1}^{m'} 2 \cdot 4^{-i-1} \to 0$이므로 (가)가 성립합니다. 적분은 모두 $\frac{1}{6}$ 이하입니다.

적분가능한 $v$가 있어 $\int_0^1 |u_m - v| \to 0$이라 해 봅시다. 어떤 비퇴화 닫힌구간 $S \subseteq [0, 1]$이든 그 안쪽에 유리수 $r_i$가 있고, $r_i$ 둘레의 작은 구간에서 $m \ge i$인 모든 $u_m$이 $1$입니다. 그 구간에서 $\int |1 - v| = 0$이므로 $\sup_S v \ge 1$입니다. 그러면 $v$의 상합은 늘 $1$ 이상이어서 $\int_0^1 v \ge 1$인데, $\int_0^1 v = \lim \int_0^1 u_m \le \frac{1}{6}$과 모순입니다. 리만 적분가능한 극한은 없고, 따라서 (나)가 깨집니다.
:::

## 확인 질문

:::check[$u_m$이 모두 같은 함수 $w$이면 (2)와 $u$는 무엇을 말하는가?]
(가)는 당연하고 (나)는 $w$가 적분가능하다는 것입니다. $u(z)$는 작은 정육면체에서의 $w$의 평균의 상극한이고, $w$가 연속인 점에서는 $w(z)$와 같습니다. (1)은 $\int_K |w - u| = 0$이라는 뜻입니다.
:::

:::check[(3)에서 $v$가 유계라는 가정은 왜 필요한가?]
(2)의 부등식은 $K$에 포함되는 상자의 내부에 있는 점에서만 말합니다. $K$의 경계의 점에서는 $v$의 값에 아무 제한이 없습니다. $n \ge 2$이면 경계의 점이 한없이 많아서, 거기서 값이 한없이 커지게 정하면 $v$는 유계가 아니고 리만 적분을 말할 수 없습니다.
:::
