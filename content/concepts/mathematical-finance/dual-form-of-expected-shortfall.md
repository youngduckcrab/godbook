---
title: 기대부족액의 쌍대 표현
title_en: Dual Representation of Expected Shortfall
aliases: [기대부족액의 쌍대 표현, 기대부족액은 정합 위험측도이다, dual representation of expected shortfall, coherence of expected shortfall]
kind: theorem
field: mathematical-finance
msc: ["91G70"]
level: undergrad
summary: 수준 α 의 기대부족액은 각 상태의 확률이 원래 확률의 1/(1 − α) 배를 넘지 않는 확률벡터들에서의 기댓값의 최댓값이다. 따라서 정합 위험측도이고 수준이 커지면 줄지 않으며, 수준이 0 으로 가면 평균으로 가고 1 에 가까우면 일어날 수 있는 가장 큰 손실과 같다.
requires: [expected-shortfall, value-at-risk, coherent-risk-measure, representation-of-coherent-risk-measures, matrix-game, componentwise-order-on-rn, standard-inner-product, polyhedron, convex-set, discrete-probability-space, maximum-of-finite-set]
proof: full
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/ExpectedShortfall.lean, expectedShortfall_add_le 184행, expectedShortfall_isCoherentRiskMeasure 222행, integral_mul_le_expectedShortfall 301행, exists_density_integral_mul_eq_expectedShortfall 372행, isGreatest_integral_mul_expectedShortfall 523행, expectedShortfall_mono_level 535행, representingSet_expectedShortfall 550행"
    checked: original
    note: "0 이상이고 (1 − α)⁻¹ 이하인 밀도들에서의 기댓값의 최댓값이라는 것, 최댓값을 주는 밀도의 꼴, 수준에 대한 단조를 일반 확률공간에서 형식 증명으로 둔다. 유한 상태에서 표현하는 집합이 (1)의 𝒬_α 라는 것은 representingSet_expectedShortfall 이다. 출처는 준가법을 최솟값 꼴에서 바로 보이고, 이 항목은 (1)과 표현 정리에서 얻는다."
  - ref: acerbi-tasche-coherence-of-expected-shortfall
    loc: "Proposition 3.1, pp.5–6; (3.4)–(3.7), p.7; Proposition 3.4, pp.7–8"
    checked: original
    note: "Proposition 3.1 은 기대부족액이 정합 위험측도라는 것이고 준가법은 부록의 계산으로 보인다. (3.4)–(3.7)은 경계의 값에서 일부만 세는 가중치를 정하며, 그것을 나쁜 쪽의 확률로 나눈 것이 (2)의 비 q_k/m_k 이다. Proposition 3.4 는 수준에 대한 단조이고, 출처의 α 는 이 항목의 1 − α 이므로 방향이 반대로 적혀 있다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "RiskMeasures.pdf, 1.2 Expected Shortfall, Theorem 2 와 증명, pp.4–5; AssetAlloc-and-RiskManagement.pdf, 4 의 Exercise 11 과 그 앞의 선형계획 문제, p.14"
    checked: original
    note: "기대부족액이 정합 위험측도라는 정리이다. 출처의 준가법 증명은 순서통계량의 평균의 극한을 쓴다. 둘째 파일의 선형계획 문제는 무게가 같은 표본의 기대부족액을 성분이 1/K 이하인 확률벡터에서의 최댓값으로 적으며, (1)에서 상태의 확률이 모두 같은 경우에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $m \in \operatorname{Mix}_n$, $0 < \alpha < 1$이라 하자. 이산 확률공간 $(\{1, \dots, n\}, m)$의 확률 $P$와 $\operatorname{VaR}_\alpha(L)$은 [[value-at-risk|최대예상손실]]의 것이고, $\operatorname{ES}_\alpha(L)$은 [[expected-shortfall|기대부족액]]의 것이며, $\mathbb{E}(L) = \langle m, L \rangle$이다. 손실 $L \in \mathbb{R}^n$과 $\mathbb{E}_q(L) = \langle q, L \rangle$은 [[coherent-risk-measure|정합 위험측도]] 항목의 것이고, 벡터 사이의 $\le$는 [[componentwise-order-on-rn|성분별 순서]]이다.
$$
\begin{aligned}
&\mathcal{Q}_\alpha \\
&= \Bigl\{q \in \operatorname{Mix}_n : q \le \frac{1}{1 - \alpha}\,m\Bigr\}
\end{aligned}
$$
로 쓰자. $\mathcal{Q}_\alpha$는 $m$에도 달려 있다. 다음이 성립한다.

1. (쌍대 표현) $\mathcal{Q}_\alpha$는 공집합이 아닌 닫힌 볼록집합이고, 모든 $L \in \mathbb{R}^n$에서
   $$
   \operatorname{ES}_\alpha(L) = \max_{q \in \mathcal{Q}_\alpha} \mathbb{E}_q(L)
   $$
   이다.
2. (최댓값을 주는 확률벡터) $v = \operatorname{VaR}_\alpha(L)$이고
   $$
   \kappa = \frac{1 - \alpha - P(L > v)}{(1 - \alpha)\,P(L = v)}
   $$
   이면 $0 \le \kappa \le \frac{1}{1 - \alpha}$이다. $L_k > v$이면 $q_k = \frac{m_k}{1 - \alpha}$, $L_k = v$이면 $q_k = \kappa m_k$, $L_k < v$이면 $q_k = 0$으로 정한 벡터 $q$는 $\mathcal{Q}_\alpha$에 들고 $\mathbb{E}_q(L) = \operatorname{ES}_\alpha(L)$이다.
3. (정합 위험측도) $L$에서의 값이 $\operatorname{ES}_\alpha(L)$인 함수 $\mathbb{R}^n \to \mathbb{R}$는 정합 위험측도이고, [[representation-of-coherent-risk-measures|정합 위험측도의 표현 정리]]에서 이 함수에 대응하는 닫힌 볼록집합은 $\mathcal{Q}_\alpha$이다.
4. (수준에 따른 변화) $0 < \alpha \le \beta < 1$이면 $\operatorname{ES}_\alpha(L) \le \operatorname{ES}_\beta(L)$이다. 또 $a = \min\{L_k : m_k > 0\}$이면
   $$
   \begin{aligned}
   0 &\le \operatorname{ES}_\alpha(L) - \mathbb{E}(L) \\
   &\le \frac{\alpha}{1 - \alpha}\bigl(\mathbb{E}(L) - a\bigr)
   \end{aligned}
   $$
   이다.
5. (높은 수준) $1 - \alpha \le \min\{m_k : m_k > 0\}$이면 $\operatorname{ES}_\alpha(L) = \max\{L_k : m_k > 0\}$이다.
:::

:::english
Let $n$ be a natural number, $m \in \operatorname{Mix}_n$ and $0 < \alpha < 1$. The probability $P$ of the discrete probability space $(\{1, \dots, n\}, m)$ and $\operatorname{VaR}_\alpha(L)$ are those of the item on value at risk, $\operatorname{ES}_\alpha(L)$ is that of the item on expected shortfall, and $\mathbb{E}(L) = \langle m, L \rangle$. Losses $L \in \mathbb{R}^n$ and $\mathbb{E}_q(L) = \langle q, L \rangle$ are those of the item on coherent risk measures, and $\le$ between vectors is the componentwise order. Write
$$
\begin{aligned}
&\mathcal{Q}_\alpha \\
&= \Bigl\{q \in \operatorname{Mix}_n : q \le \frac{1}{1 - \alpha}\,m\Bigr\} .
\end{aligned}
$$
The set $\mathcal{Q}_\alpha$ depends on $m$ as well. The following hold.

1. (Dual representation) $\mathcal{Q}_\alpha$ is a nonempty closed convex set, and for every $L \in \mathbb{R}^n$
   $$
   \operatorname{ES}_\alpha(L) = \max_{q \in \mathcal{Q}_\alpha} \mathbb{E}_q(L) .
   $$
2. (A maximising probability vector) If $v = \operatorname{VaR}_\alpha(L)$ and
   $$
   \kappa = \frac{1 - \alpha - P(L > v)}{(1 - \alpha)\,P(L = v)} ,
   $$
   then $0 \le \kappa \le \frac{1}{1 - \alpha}$. The vector $q$ given by $q_k = \frac{m_k}{1 - \alpha}$ if $L_k > v$, $q_k = \kappa m_k$ if $L_k = v$, and $q_k = 0$ if $L_k < v$ belongs to $\mathcal{Q}_\alpha$ and satisfies $\mathbb{E}_q(L) = \operatorname{ES}_\alpha(L)$.
3. (Coherence) The function $\mathbb{R}^n \to \mathbb{R}$ whose value at $L$ is $\operatorname{ES}_\alpha(L)$ is a coherent risk measure, and the closed convex set corresponding to it in the representation theorem for coherent risk measures is $\mathcal{Q}_\alpha$.
4. (Dependence on the level) If $0 < \alpha \le \beta < 1$, then $\operatorname{ES}_\alpha(L) \le \operatorname{ES}_\beta(L)$. Moreover, if $a = \min\{L_k : m_k > 0\}$, then
   $$
   \begin{aligned}
   0 &\le \operatorname{ES}_\alpha(L) - \mathbb{E}(L) \\
   &\le \frac{\alpha}{1 - \alpha}\bigl(\mathbb{E}(L) - a\bigr) .
   \end{aligned}
   $$
5. (High levels) If $1 - \alpha \le \min\{m_k : m_k > 0\}$, then $\operatorname{ES}_\alpha(L) = \max\{L_k : m_k > 0\}$.
:::

## 직관

[[representation-of-coherent-risk-measures|표현 정리]]는 정합 위험측도가 확률벡터들의 집합으로 정해진다고 말합니다. 기대부족액에서는 그 집합이 한 줄로 적힙니다. 어느 상태의 확률도 원래의 $\frac{1}{1 - \alpha}$배보다 크게 잡을 수 없다는 조건입니다.

물 한 컵을 그릇 여러 개에 나누어 붓는 일로 생각할 수 있습니다. 물 한 컵이 확률 전체 $1$이고, 그릇 $k$의 크기가 $\frac{m_k}{1 - \alpha}$이며, 그릇마다 물 한 컵에 대한 값 $L_k$가 적혀 있습니다. 값의 평균을 가장 크게 하려면 $L_k$가 큰 그릇부터 가득 채우고, 물이 떨어질 때까지 내려가면 됩니다. 물이 떨어지는 그릇의 값이 $v = \operatorname{VaR}_\alpha(L)$이고, (2)의 $\kappa$는 값이 $v$인 그릇들을 얼마나 채우는지를 나타냅니다. 값이 $v$보다 작은 그릇은 빕니다.

수준 $\alpha$가 커지면 크기가 $0$이 아닌 그릇이 모두 커지므로 값이 큰 그릇에 더 몰아 담을 수 있습니다. 그래서 기대부족액이 줄지 않습니다. $\alpha$가 $0$에 가까우면 그릇의 크기의 합이 물의 양과 거의 같아서 원래의 확률대로 나누어 담게 되고, 값은 평균에 가까워집니다. $\alpha$가 $1$에 가까워 값이 가장 큰 그릇들이 물 전체를 담을 만큼 커지면 그 값만 남습니다.

확률이 $0$인 상태는 크기가 $0$인 그릇입니다. 그래서 (5)에서 그런 상태의 손실은 아무리 커도 세지 않습니다.

## 증명

:::idea
$q \in \mathcal{Q}_\alpha$이고 $c$가 실수이면 $\mathbb{E}_q(L) = c + \mathbb{E}_q(L - c\mathbf{1}_n)$을 $(L - c)^+$로 키우고 $q \le \frac{1}{1 - \alpha}m$을 쓰면 $h_L(c)$ 이하가 됩니다. $c = v$이고 $q$가 (2)의 벡터이면 모든 부등호가 등호가 됩니다.
:::

:::hint
$\mathbb{E}_q(L) \le h_L(c)$의 두 단계, 곧 $L_k - c \le \max\{L_k - c, 0\}$과 $q_k \le \frac{m_k}{1 - \alpha}$가 각각 언제 등호인지 상태마다 적어 보세요.
:::

:::proof
$b = (1 - \alpha)^{-1}$로 쓰고, 실수 $c$에 대하여 $(L - c)^+$와 $h_L(c) = c + b\,\mathbb{E}((L - c)^+)$는 기대부족액 항목의 것이라 하자.

**(2)의 증명.** [[value-at-risk|최대예상손실]]의 (1)에 의해 $P(L = v) > 0$이므로 $\kappa$가 정해지고, $P(L > v) \le 1 - \alpha < P(L \ge v)$이다. 왼쪽 부등식에서 $\kappa \ge 0$이다. 오른쪽 부등식에서 $1 - \alpha - P(L > v) < P(L = v)$이므로 $\kappa < b$이다. 따라서 $q \ge 0$이고 $q \le b m$이다. 또
$$
\begin{aligned}
\langle \mathbf{1}_n, q \rangle &= b P(L > v) + \kappa P(L = v) \\
&= b P(L > v) \\
&\quad + b\bigl(1 - \alpha - P(L > v)\bigr) \\
&= 1
\end{aligned}
$$
이므로 $q \in \mathcal{Q}_\alpha$이다.

모든 상태 $k$에서 $q_k(L_k - v) = b m_k \max\{L_k - v, 0\}$이다. $L_k > v$이면 $q_k = b m_k$이고, $L_k = v$이면 양쪽이 $0$이며, $L_k < v$이면 $q_k = 0$이고 오른쪽도 $0$이기 때문이다. 모두 더하면
$$
\begin{aligned}
\mathbb{E}_q(L) - v &= \langle q, L - v\mathbf{1}_n \rangle \\
&= b\,\mathbb{E}\bigl((L - v)^+\bigr)
\end{aligned}
$$
이므로 $\mathbb{E}_q(L) = h_L(v)$이고, [[expected-shortfall|기대부족액]]의 (1)에 의해 이 값은 $\operatorname{ES}_\alpha(L)$이다.

**(1)의 증명.** $m \in \operatorname{Mix}_n$이고 $m \ge 0$, $b > 1$이므로 $m \le b m$이다. 따라서 $m \in \mathcal{Q}_\alpha$이고 $\mathcal{Q}_\alpha$는 공집합이 아니다. $\mathcal{Q}_\alpha$는 조건 $q \ge 0$, $\langle \mathbf{1}_n, q \rangle = 1$, $q \le b m$으로 정해지므로 [[polyhedron|다면체]]의 (4)의 (i)과 (ii)에 의해 다면체이고, 다면체의 (5)에 의해 닫힌 볼록집합이다.

$q \in \mathcal{Q}_\alpha$이고 $c$가 실수라 하자. 모든 $k$에서 $L_k - c \le \max\{L_k - c, 0\}$이고 $q_k \ge 0$이며, $\max\{L_k - c, 0\} \ge 0$이고 $q_k \le b m_k$이므로
$$
\begin{aligned}
\mathbb{E}_q(L) &= c + \langle q, L - c\mathbf{1}_n \rangle \\
&\le c + \langle q, (L - c)^+ \rangle \\
&\le c + b\langle m, (L - c)^+ \rangle \\
&= h_L(c)
\end{aligned}
$$
이다. $c = v$로 두면 $\mathbb{E}_q(L) \le \operatorname{ES}_\alpha(L)$이다. (2)의 $q$에서 등호가 성립하므로 최댓값은 $\operatorname{ES}_\alpha(L)$이다.

**(3)의 증명.** (1)에 의해 $\mathcal{Q}_\alpha$는 $\operatorname{Mix}_n$에 포함되는 공집합이 아닌 닫힌 볼록집합이고 $\operatorname{ES}_\alpha(L)$은 그 위의 $\mathbb{E}_q(L)$의 최댓값이다. 정합 위험측도의 표현 정리의 (1)에 의해 정합 위험측도이고, (3)에 의해 대응하는 집합은 $\mathcal{Q}_\alpha$이다.

**(4)의 증명.** $\alpha \le \beta < 1$이면 $\frac{1}{1 - \alpha} \le \frac{1}{1 - \beta}$이고 $m \ge 0$이므로 $\mathcal{Q}_\alpha \subseteq \mathcal{Q}_{\beta}$이다. 더 큰 집합에서의 최댓값이 작지 않으므로 (1)에 의해 $\operatorname{ES}_\alpha(L) \le \operatorname{ES}_{\beta}(L)$이다.

둘째 식의 왼쪽은 기대부족액의 (2)이다. 오른쪽을 보이자. $q$를 (2)의 벡터라 하자. $m_k = 0$이면 $q_k = 0$이고, $m_k > 0$이면 $L_k - a \ge 0$이므로 모든 $k$에서 $q_k(L_k - a) \le b m_k(L_k - a)$이다. 더하면 $\operatorname{ES}_\alpha(L) - a \le b(\mathbb{E}(L) - a)$이다. 따라서
$$
\begin{aligned}
&\operatorname{ES}_\alpha(L) - \mathbb{E}(L) \\
&\quad \le (b - 1)\bigl(\mathbb{E}(L) - a\bigr)
\end{aligned}
$$
이고 $b - 1 = \frac{\alpha}{1 - \alpha}$이다.

**(5)의 증명.** $M = \max\{L_k : m_k > 0\}$이라 하고 $L_k = M$, $m_k > 0$인 상태 $k$를 잡자. $1 - \alpha \le m_k$이므로 $b m_k \ge 1$이고, 표준기저의 $e_k$는 $\mathcal{Q}_\alpha$에 든다. (1)에 의해 $\operatorname{ES}_\alpha(L) \ge \mathbb{E}_{e_k}(L) = M$이다. 기대부족액의 (2)에 의해 $\operatorname{ES}_\alpha(L) \le M$이다.
:::

## 예시와 반례

:::example[최댓값을 주는 확률벡터]
$m = \left(\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}\right)$, $L = (-1, 0, 2, 10)$, $\alpha = \frac{4}{5}$라 합시다. $\mathcal{Q}_\alpha$의 조건은 $q \le 5m = \left(\frac{5}{2}, \frac{5}{4}, \frac{5}{8}, \frac{5}{8}\right)$입니다. 손실이 가장 큰 상태 $4$를 $\frac{5}{8}$까지 채우고 나머지 $\frac{3}{8}$을 상태 $3$에 둔 $q = \left(0, 0, \frac{3}{8}, \frac{5}{8}\right)$이 (2)의 벡터입니다. $\mathbb{E}_q(L) = \frac{6}{8} + \frac{50}{8} = 7$이 $\operatorname{ES}_\alpha(L)$입니다.
:::

:::example[수준을 바꾸어 보기]
같은 $m$과 $L$에서 $\mathbb{E}(L) = 1$이고 $a = -1$입니다.

- $\alpha = \frac{1}{10}$이면 $\operatorname{VaR}_\alpha(L) = -1$이고, 기대부족액의 (3)에 의해 $\operatorname{ES}_\alpha(L) = \frac{10}{9}\left(\frac{3}{2} - \frac{2}{5}\right) = \frac{11}{9}$입니다. (4)의 위쪽 한계도 $1 + \frac{1}{9} \cdot 2 = \frac{11}{9}$로 같습니다.
- $\alpha = \frac{7}{8}$이면 $1 - \alpha = \frac{1}{8}$이 양수인 확률 가운데 가장 작은 것과 같으므로 (5)에 의해 $\operatorname{ES}_\alpha(L) = 10$입니다.
:::

:::counterexample[확률이 0인 상태의 손실은 세지 않는다]
$m = (1, 0)$이고 $L = (0, 100)$이면 모든 $\alpha$에서 $q \le \frac{1}{1 - \alpha}m$인 확률벡터는 $q = (1, 0)$뿐입니다. 그래서 $\operatorname{ES}_\alpha(L) = 0$이고 $\max L = 100$과 다릅니다. (5)의 오른쪽에서 $m_k > 0$인 상태만 보는 까닭입니다.
:::

## 확인 질문

:::check[상태 네 개의 확률이 모두 $\frac{1}{4}$이고 $\alpha = \frac{1}{2}$일 때 $\mathcal{Q}_\alpha$는 어떤 집합이고, $L = (5, 1, 3, 1)$의 기대부족액은 얼마인가요?]
모든 성분이 $0$ 이상 $\frac{1}{2}$ 이하이고 합이 $1$인 벡터 전체입니다. 가장 큰 두 성분에 $\frac{1}{2}$씩 두면 $\mathbb{E}_q(L) = \frac{5 + 3}{2} = 4$이고 이것이 기대부족액입니다.
:::

:::check[두 손실 $L$, $L'$에 대하여 $\operatorname{ES}_\alpha(L + L') = \operatorname{ES}_\alpha(L) + \operatorname{ES}_\alpha(L')$이 되는 경우를 하나 들어 보세요.]
$L' = L$이면 양의 동차에 의해 $\operatorname{ES}_\alpha(2L) = 2\operatorname{ES}_\alpha(L)$입니다. $L' = c\mathbf{1}_n$이어도 평행이동에 의해 등호가 성립합니다. 더 넓게는 같은 $q \in \mathcal{Q}_\alpha$가 $L$과 $L'$에서 모두 최댓값을 주면 등호가 성립합니다.
:::
