---
title: 되풀이로 찾는 근사 최적 전략
title_en: Approximate Optimal Strategies by Repeated Play
aliases: [온라인 학습으로 푸는 행렬 게임, 되풀이 게임, solving matrix games by multiplicative weights, repeated play, approximate minimax strategies]
kind: theorem
field: optimization
msc: ["91A05", "68Q32", "90C47"]
level: undergrad
summary: 행렬 게임을 여러 번 되풀이하면서 한쪽은 지수 가중 알고리즘으로, 다른 쪽은 상대의 전략을 보고 가장 좋은 순수 전략으로 둔다. 두 사람이 쓴 전략의 평균은 게임의 값에서 시행 횟수의 제곱근에 반비례하는 오차 안에 있는 전략이다. 필요한 횟수는 행의 수의 로그에 비례하고 열의 수와 무관하다.
requires: [hedge-algorithm, matrix-game, minimax-theorem-for-matrix-games, maximum-of-finite-set, sum-over-a-finite-set, natural-logarithm, square-root-exists, recursion-theorem]
proof: full
sources:
  - ref: orabona-online-learning
    loc: "15.2.1 Variations with Best Response and Alternation, Corollary 15.15 p.251, Algorithm 15.3 p.252, Example 15.14 pp.249–250, 15.4 Application: Boosting as a Two-Person Game pp.258–260"
    checked: original
    note: "작게 하려는 쪽이 상대의 전략을 보고 가장 좋은 답을 고르고 크게 하려는 쪽이 온라인 학습을 하는 Algorithm 15.3 을, 행렬 게임과 지수 가중 알고리즘으로 적은 것이다. 출처의 진술은 볼록 오목 함수와 일반의 온라인 학습기에 대한 것이고 한계를 후회로 적는다. 15.4 절의 행렬은 행이 작게 하려는 쪽이라 여기의 행과 열이 바뀌어 있다. 반례 '마지막 전략은 최적에서 멀다'는 평균은 안장점에 가까워지지만 각 회의 점은 수렴하지 않는 p.250 의 예와 같은 발상이다."
  - ref: hazan-online-convex-optimization
    loc: "8.3 Proof of von Neumann Theorem pp.140–142, 8.4 Approximating Linear Programs, Algorithm 28 과 Lemma 8.4 pp.142–143"
    checked: original
    note: "행렬 게임에서 한쪽은 지수 가중으로, 상대는 가장 좋은 답으로 되풀이하는 같은 방법이다. 출처는 작게 하려는 쪽이 학습하고 성분은 [−1, 1]에 든다. Lemma 8.4 의 오차는 2√(2 log n/T) 이다. 참고 '최소최대 정리를 다시 얻기'는 8.3 절의 증명과 같은 발상이다."
  - ref: slivkins-multi-armed-bandits
    loc: "9.1절 Basics: guaranteed minimax value, Theorem 9.3 (pp.111–113), 9.2절 The minimax theorem (pp.113–114)"
    checked: original
    note: "가장 좋은 답을 고르는 상대와 되풀이할 때 평균 전략이 게임의 값에 가까워진다는 것과, 그것으로 최소최대 정리를 얻는 것이 같다. 출처는 후회가 작은 아무 알고리즘에 대하여 기댓값으로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$, $n$, $T$는 자연수이고 $m \ge 2$이며, $A$는 모든 성분 $a_{i,k}$가 $[0, 1]$에 드는 $m \times n$ 행렬이다. 혼합 전략의 집합 $\operatorname{Mix}_m$, $\operatorname{Mix}_n$, 순수 전략 $e_k$와 이득 $\langle y, Ax \rangle$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고, 행 쪽은 이득을 크게, 열 쪽은 작게 하려 한다. $v$는 $A$의 게임의 값이다([[minimax-theorem-for-matrix-games|행렬 게임의 최소최대 정리]]).

**되풀이.** $\eta = \sqrt{8\ln m/T}$라 하자. $t = 1, \dots, T$에서 차례로 다음과 같이 정한다.

- $y_t \in \operatorname{Mix}_m$은 전문가가 $1, \dots, m$이고 시각 $r$의 손실이 $\ell_r(i) = 1 - (Ax_r)_i$인 $\eta$의 [[hedge-algorithm|지수 가중 알고리즘]]의 분포 $p_t$이다. $x_1, \dots, x_{t-1}$만 쓰므로 정해진다.
- $(A^Ty_t)_k$를 가장 작게 하는 $k$ 가운데 가장 작은 것을 $k_t$라 하고 $x_t = e_{k_t} \in \operatorname{Mix}_n$으로 둔다.

$\bar{x} = \tfrac{1}{T}\sum_{t=1}^{T} x_t$, $\bar{y} = \tfrac{1}{T}\sum_{t=1}^{T} y_t$, $g = \tfrac{1}{T}\sum_{t=1}^{T} \langle y_t, Ax_t \rangle$, $\varepsilon_T = \sqrt{\ln m/(2T)}$이라 하자. 다음이 성립한다.

1. (평균의 두 부등식) $\bar{x} \in \operatorname{Mix}_n$, $\bar{y} \in \operatorname{Mix}_m$이고
   $$
   \begin{aligned}
   \max_{1 \le i \le m} (A\bar{x})_i - \varepsilon_T &\le g \\
   &\le \min_{1 \le k \le n} (A^T\bar{y})_k
   \end{aligned}
   $$
   이다.
2. (값과의 차이)
   $$
   \begin{aligned}
   v \le \max_{1 \le i \le m} (A\bar{x})_i &\le v + \varepsilon_T, \\
   v - \varepsilon_T \le \min_{1 \le k \le n} (A^T\bar{y})_k &\le v, \\
   v - \varepsilon_T \le g &\le v
   \end{aligned}
   $$
   이다. 곧 열 쪽이 $\bar{x}$를 쓰면 상대가 무엇을 하든 이득은 $v + \varepsilon_T$ 이하이고, 행 쪽이 $\bar{y}$를 쓰면 이득은 $v - \varepsilon_T$ 이상이다.
3. (횟수) $\varepsilon > 0$이고 $T \ge \ln m/(2\varepsilon^2)$이면 $\varepsilon_T \le \varepsilon$이다.
4. (적은 열) $\bar{x}$에서 $0$이 아닌 성분은 많아야 $T$개이고, 모든 성분은 $1/T$의 정수배이다.
:::

:::english
Let $m$, $n$, $T$ be natural numbers with $m \ge 2$, and let $A$ be an $m \times n$ matrix whose entries $a_{i,k}$ all lie in $[0, 1]$. The sets of mixed strategies $\operatorname{Mix}_m$, $\operatorname{Mix}_n$, the pure strategies $e_k$ and the payoff $\langle y, Ax \rangle$ are those of the entry on matrix games; the row player wants a large payoff and the column player a small one. Let $v$ be the value of the game of $A$.

**Repeated play.** Put $\eta = \sqrt{8\ln m/T}$. For $t = 1, \dots, T$ define successively:

- $y_t \in \operatorname{Mix}_m$ is the distribution $p_t$ of the exponential weights algorithm with parameter $\eta$, with experts $1, \dots, m$ and loss $\ell_r(i) = 1 - (Ax_r)_i$ at time $r$. It is determined because it uses only $x_1, \dots, x_{t-1}$.
- $k_t$ is the least $k$ for which $(A^Ty_t)_k$ is smallest, and $x_t = e_{k_t} \in \operatorname{Mix}_n$.

Put $\bar{x} = \tfrac{1}{T}\sum_{t=1}^{T} x_t$, $\bar{y} = \tfrac{1}{T}\sum_{t=1}^{T} y_t$, $g = \tfrac{1}{T}\sum_{t=1}^{T} \langle y_t, Ax_t \rangle$ and $\varepsilon_T = \sqrt{\ln m/(2T)}$. The following hold.

1. (Two inequalities for the averages) $\bar{x} \in \operatorname{Mix}_n$, $\bar{y} \in \operatorname{Mix}_m$ and
   $$
   \begin{aligned}
   \max_{1 \le i \le m} (A\bar{x})_i - \varepsilon_T &\le g \\
   &\le \min_{1 \le k \le n} (A^T\bar{y})_k.
   \end{aligned}
   $$
2. (Distance from the value)
   $$
   \begin{aligned}
   v \le \max_{1 \le i \le m} (A\bar{x})_i &\le v + \varepsilon_T, \\
   v - \varepsilon_T \le \min_{1 \le k \le n} (A^T\bar{y})_k &\le v, \\
   v - \varepsilon_T \le g &\le v.
   \end{aligned}
   $$
   Thus if the column player uses $\bar{x}$, the payoff is at most $v + \varepsilon_T$ whatever the opponent does, and if the row player uses $\bar{y}$, the payoff is at least $v - \varepsilon_T$.
3. (Number of rounds) If $\varepsilon > 0$ and $T \ge \ln m/(2\varepsilon^2)$, then $\varepsilon_T \le \varepsilon$.
4. (Few columns) At most $T$ entries of $\bar{x}$ are nonzero, and every entry is an integer multiple of $1/T$.
:::

## 직관

가위바위보를 처음 하는 사람이 최적의 전략을 어떻게 알아낼까요? 방정식을 풀지 않고도, 많이 두어 보면 됩니다. 이기는 데 도움이 된 수의 무게를 조금씩 올리고 그렇지 못한 수의 무게를 내립니다. 이 정리는 그렇게 둔 기록의 평균이 거의 최적의 전략이라고 말합니다.

왜 그럴까요? 행 쪽은 후회가 작습니다. 곧 상대가 쓴 전략들의 평균 $\bar{x}$를 미리 알고 가장 좋은 행 하나만 골랐더라도, 실제로 얻은 평균 $g$보다 $\varepsilon_T$ 넘게 더 얻지 못합니다. 열 쪽은 매번 상대의 전략을 보고 가장 좋은 답을 했으므로, $g$는 행 쪽이 한결같이 $\bar{y}$를 썼을 때 보장받는 이득 이하입니다. 두 부등식이 $g$를 가운데에 두고 맞물려 두 사람의 평균 전략이 모두 최적에 가까워집니다.

한 판 한 판의 전략 $x_t$는 최적에서 멀 수 있습니다. 열 쪽은 언제나 순수 전략만 씁니다. 좋은 것은 평균입니다.

## 증명

:::idea
지수 가중 알고리즘의 후회의 한계를 손실 $1 - Ax_t$에 쓰면 $\max_i (A\bar{x})_i \le g + \varepsilon_T$이다. 가장 좋은 답을 골랐다는 것에서 $g \le \min_k (A^T\bar{y})_k$이다. 나머지는 게임의 값이 두 수 사이에 있다는 것이다.
:::

:::hint
$\langle y_t, \ell_t \rangle = 1 - \langle y_t, Ax_t \rangle$이고 $\min_i \sum_t \ell_t(i) = T - T\max_i (A\bar{x})_i$입니다.
:::

:::proof
**(1).** $\operatorname{Mix}_n$과 $\operatorname{Mix}_m$은 볼록집합이므로(행렬 게임과 혼합 전략의 (1)의 (ii)) $\bar{x}$와 $\bar{y}$는 혼합 전략이다. $x_t = e_{k_t}$이므로 $(Ax_t)_i = a_{i,k_t} \in [0, 1]$이고 $\ell_t(i) \in [0, 1]$이다. $y_t$의 성분의 합이 $1$이므로 $\langle y_t, \ell_t \rangle = 1 - \langle y_t, Ax_t \rangle$이고, 모든 $i$에서
$$
\begin{aligned}
\sum_{t=1}^{T} \ell_t(i) &= T - \sum_{t=1}^{T} (Ax_t)_i \\
&= T - T(A\bar{x})_i
\end{aligned}
$$
이다. $m \ge 2$이므로 지수 가중 알고리즘의 (2)에 의해
$$
\begin{aligned}
&T - Tg \\
&\quad \le T - T\max_i (A\bar{x})_i + \sqrt{\frac{T\ln m}{2}}
\end{aligned}
$$
이다. $T$로 나누고 정리하면 $\max_i (A\bar{x})_i - \varepsilon_T \le g$이다.

$x_t$의 정의와 행렬 게임과 혼합 전략의 (2)에 의해 $\langle y_t, Ax_t \rangle = (A^Ty_t)_{k_t} = \min_k (A^Ty_t)_k$이다. 따라서 모든 $k$에서
$$
\begin{aligned}
g &\le \frac{1}{T}\sum_{t=1}^{T} (A^Ty_t)_k \\
&= (A^T\bar{y})_k
\end{aligned}
$$
이다.

**(2).** 행렬 게임과 혼합 전략의 (3)에 의해 $x \in \operatorname{Mix}_n$이면 $\max_i (Ax)_i = \max_{y \in \operatorname{Mix}_m} \langle y, Ax \rangle$이고, $y \in \operatorname{Mix}_m$이면 $\min_k (A^Ty)_k = \min_{x \in \operatorname{Mix}_n} \langle y, Ax \rangle$이다. 그러므로 행렬 게임의 최소최대 정리의 (2)에 의해
$$
\begin{aligned}
\max_i (A\bar{x})_i &\ge v, \\
\min_k (A^T\bar{y})_k &\le v
\end{aligned}
$$
이다. 이것과 (1)을 이으면
$$
\begin{aligned}
v - \varepsilon_T &\le \max_i (A\bar{x})_i - \varepsilon_T \\
&\le g \le \min_k (A^T\bar{y})_k \\
&\le v
\end{aligned}
$$
이고, 세 줄의 부등식이 모두 나온다. 마지막 문장은 행렬 게임과 혼합 전략의 (3)이다.

**(3).** $T \ge \ln m/(2\varepsilon^2)$이면 $\ln m/(2T) \le \varepsilon^2$이다.

**(4).** $\bar{x}$의 $k$번째 성분은 $k_t = k$인 $t$의 개수를 $T$로 나눈 것이다. 이 개수들의 합이 $T$이므로 $0$이 아닌 것은 많아야 $T$개이다.
:::

## 예시와 반례

:::example[동전 맞히기]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$이면 행 쪽은 두 사람의 선택이 같을 때 $1$을 얻습니다. 게임의 값은 $\tfrac{1}{2}$입니다. 첫 판에 $y_1 = (\tfrac{1}{2}, \tfrac{1}{2})$이고 두 열의 값이 같으므로 $x_1 = e_1$입니다. 첫째 행의 손실이 $0$, 둘째 행의 손실이 $1$이므로 $y_2$는 첫째 행에 더 무게를 두고, 열 쪽은 $x_2 = e_2$로 피합니다. 이제 두 행의 누적 손실이 같아져 $y_3 = y_1$이고 같은 일이 되풀이됩니다. $T$가 짝수이면 $\bar{x} = (\tfrac{1}{2}, \tfrac{1}{2})$로 정확히 최적입니다.
:::

:::example[몇 판이면 되는가]
행이 $m = 100$개이고 오차 $\varepsilon = 0.05$를 원하면 $\ln 100/(2 \cdot 0.0025) \approx 921.03$이므로 $922$판이면 됩니다. 열이 백만 개여도 같은 수이고, $\bar{x}$는 그 가운데 많아야 $922$개의 열만 씁니다. 다만 판마다 가장 좋은 열을 찾는 일은 따로 해야 합니다.
:::

:::remark[최소최대 정리를 다시 얻기]
(1)의 증명은 최소최대 정리를 쓰지 않습니다. (1)에서 모든 $T$에 대하여 $\min_x \max_y \langle y, Ax \rangle \le \max_y \min_x \langle y, Ax \rangle + \varepsilon_T$이고, $T$를 키우면 $\varepsilon_T$가 $0$으로 가므로 왼쪽은 오른쪽의 첫 항 이하입니다. 거꾸로의 부등식은 쉬우므로, 성분이 $[0, 1]$에 드는 행렬에서 두 값이 같다는 것이 선형계획의 쌍대성 없이 다시 나옵니다.
:::

:::counterexample[마지막 전략은 최적에서 멀다]
동전 맞히기에서 $x_T$는 언제나 $e_1$이나 $e_2$입니다. 상대가 그것을 알면 이득 $1$을 얻으므로, 아무리 오래 두어도 마지막 전략 $x_T$의 오차는 $\tfrac{1}{2}$입니다. 평균을 취하지 않으면 정리가 성립하지 않습니다.
:::

## 확인 질문

:::check[성분이 $[a, b]$에 드는 행렬은 어떻게 다룹니까? 단, $a < b$입니다.]
$(a_{i,k} - a)/(b - a)$를 성분으로 하는 행렬에 정리를 쓰고 되돌립니다. 이득과 값이 모두 $b - a$배 하고 $a$를 더한 것으로 바뀌므로 오차는 $(b - a)\varepsilon_T$가 됩니다.
:::

:::check[$m = 1$을 뺀 까닭은 무엇입니까?]
$\ln 1 = 0$이라 $\eta = 0$이 되어 지수 가중 알고리즘의 가정 $\eta > 0$에 맞지 않습니다. 행이 하나뿐이면 열 쪽이 가장 작은 성분의 열을 고르면 그만이고 되풀이할 것이 없습니다.
:::
