---
title: 최대예상손실
title_en: Value at Risk
aliases: [최대예상손실, VaR, 손실의 분위수, value at risk, lower quantile]
kind: definition
field: mathematical-finance
msc: ["91G70"]
level: undergrad
summary: 손실이 그 수 이하일 확률이 α 이상이 되는 가장 작은 실수를 수준 α 의 최대예상손실이라 한다. 늘 손실이 양의 확률로 갖는 값 가운데 하나이고 손실의 분포로만 정해지며 단조증가함수와 순서를 바꿀 수 있지만, 두 손실을 더하면 값의 합보다 커질 수 있다.
requires: [coherent-risk-measure, matrix-game, discrete-probability-space, random-variable-and-its-distribution, cumulative-distribution-function, upper-bound-and-supremum, maximum-of-finite-set, derivative-and-monotonicity, componentwise-order-on-rn, finite-set, standard-basis]
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "RiskMeasures.pdf, 1.1 Value-at-Risk, Definition 2, Example 2, pp.2–3; Remark 2, p.3"
    checked: original
    note: "Definition 2 는 손실의 누적분포함수가 α 이상이 되는 x 의 하한으로 정의한다. 유한 표본공간에서는 그 하한이 최솟값이다. Example 2 는 서로 독립인 채권 100 개로 준가법이 깨지는 것을 보이고, Remark 2 는 분포에만 달린 정합 위험측도에서는 그렇게 되지 않는다고 적는다. 이 항목의 (5)는 상태가 셋인 다른 확률공간을 쓴다."
  - ref: acerbi-tasche-coherence-of-expected-shortfall
    loc: "Definition 2.1, Definition 2.2, p.3; Example 5.4 와 Table 1, pp.13–14"
    checked: original
    note: "얻는 양 X 를 변수로 하고 α 를 나쁜 쪽의 확률로 쓴다. 출처의 수준 α 의 값은 손실 −X 의 수준 1 − α 의 아래쪽 분위수이므로, 이 항목의 α 와는 1 에서 뺀 관계이다. Definition 2.1 은 아래쪽 분위수와 위쪽 분위수를 나누어 정의한다. Example 5.4 는 확률이 p, p, 1 − 2p 인 세 상태에서 준가법이 깨지는 것을 보이며, 이 항목의 (5)는 p 를 수준에 따라 정한 같은 꼴의 확률공간이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/ValueAtRisk.lean, valueAtRisk_le_iff 97행, valueAtRisk_mono 114행, valueAtRisk_comp 122행, valueAtRisk_add_const 130행, valueAtRisk_const_mul 136행, valueAtRisk_mono_level 177행; MathFinLib/Risk/DiscreteVaR.lean, finiteVaR 108행, finiteVaR_eq_value_min 197행, finiteVaR_comp 214행"
    checked: original
    note: "일반 확률공간에서 (2), (3)의 (i), (ii), (iii), (4)에 해당하는 것을 형식 증명으로 둔다. valueAtRisk_comp 는 단조증가함수에 연속에 관한 가정을 두고, 이 항목은 유한 표본공간에서 그 가정 없이 보인다. DiscreteVaR.lean 은 유한한 상태의 경우를 따로 두며, 197행은 최대예상손실이 손실의 값 가운데 하나라는 것, 214행은 연속에 관한 가정이 없는 (3)의 (ii)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $m \in \operatorname{Mix}_n$이라 하자. $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이며, $(\{1, \dots, n\}, m)$은 [[discrete-probability-space|이산 확률공간]]이다. 그 확률을 $P$로 쓴다. 손실 $L \in \mathbb{R}^n$은 [[coherent-risk-measure|정합 위험측도]] 항목의 것이고, 상태 $k$에서의 값이 $L_k$인 [[random-variable-and-its-distribution|확률변수]]로 본다. $P(L \le x)$, $P(L < x)$, $P(L > x)$는 [[cumulative-distribution-function|누적분포함수]] 항목의 것이다. $m_k = 0$인 상태 $k$가 있어도 된다. $\alpha$는 $0 < \alpha < 1$인 실수이다.

**최대예상손실.** 손실 $L$의 수준 $\alpha$의 **최대예상손실**(value at risk, VaR)을
$$
\begin{aligned}
&\operatorname{VaR}_\alpha(L) \\
&= \min\{x \in \mathbb{R} : \alpha \le P(L \le x)\}
\end{aligned}
$$
로 정한다. 오른쪽의 최솟값은 아래 (1)에 의해 늘 있다. 이 값은 $L$만이 아니라 $m$에도 달려 있다. 수준 $\alpha$는 늘 아래첨자로 쓰며, 분산 $\operatorname{Var}$와는 다른 기호이다.

다음이 성립한다. 아래에서 $L, L' \in \mathbb{R}^n$이다.

1. (존재와 특징짓기) $\alpha \le P(L \le x)$인 실수 $x$ 가운데 가장 작은 것 $v$가 있다. $v$는 $P(L = v) > 0$인 $L$의 값이고,
   $$
   P(L < v) < \alpha \le P(L \le v)
   $$
   인 하나뿐인 실수이다. 특히 $P(L > v) \le 1 - \alpha < P(L \ge v)$이다.
2. (부등식으로 읽기) 실수 $x$에 대하여, $\operatorname{VaR}_\alpha(L) \le x$인 것은 정확히 $\alpha \le P(L \le x)$일 때이다.
3. (손실을 바꿀 때)
   - (i) $m_k > 0$인 모든 $k$에서 $L_k \le L'_k$이면 $\operatorname{VaR}_\alpha(L) \le \operatorname{VaR}_\alpha(L')$이다.
   - (ii) $\varphi : \mathbb{R} \to \mathbb{R}$가 [[derivative-and-monotonicity|단조증가]]이면, $k$번째 값이 $\varphi(L_k)$인 손실 $\varphi(L)$에 대하여 $\operatorname{VaR}_\alpha(\varphi(L)) = \varphi(\operatorname{VaR}_\alpha(L))$이다.
   - (iii) $\lambda > 0$이고 $c$가 실수이면 $\operatorname{VaR}_\alpha(\lambda L + c\mathbf{1}_n) = \lambda\operatorname{VaR}_\alpha(L) + c$이다.
   - (iv) $n'$이 자연수이고 $m' \in \operatorname{Mix}_{n'}$, $L'' \in \mathbb{R}^{n'}$이며 $L$과 $L''$이 [[random-variable-and-its-distribution|같은 분포]]를 가지면 두 손실의 수준 $\alpha$의 최대예상손실은 같다.
4. (수준을 바꿀 때) $0 < \alpha \le \beta < 1$이면 $\operatorname{VaR}_\alpha(L) \le \operatorname{VaR}_\beta(L)$이다. $M = \max\{L_k : m_k > 0\}$이면 $\operatorname{VaR}_\alpha(L) \le M$이고, $\operatorname{VaR}_\alpha(L) = M$인 것은 정확히 $1 - \alpha < P(L = M)$일 때이다.
5. (준가법이 아니다) $\varepsilon = \min\{1 - \alpha, \frac{1}{2}\}$이고 $n = 3$, $m = (\varepsilon, \varepsilon, 1 - 2\varepsilon)$이면
   $$
   \begin{aligned}
   \operatorname{VaR}_\alpha(e_1) &= \operatorname{VaR}_\alpha(e_2) = 0, \\
   \operatorname{VaR}_\alpha(e_1 + e_2) &= 1
   \end{aligned}
   $$
   이다. 따라서 이 $m$에서 $L$에서의 값이 $\operatorname{VaR}_\alpha(L)$인 함수 $\mathbb{R}^3 \to \mathbb{R}$는 정합 위험측도가 아니다.
:::

:::english
Let $n$ be a natural number and $m \in \operatorname{Mix}_n$, where $\operatorname{Mix}_n$ is that of the item on matrix games; then $(\{1, \dots, n\}, m)$ is a discrete probability space, whose probability is written $P$. A loss $L \in \mathbb{R}^n$ is as in the item on coherent risk measures and is regarded as the random variable with value $L_k$ in state $k$. $P(L \le x)$, $P(L < x)$, $P(L > x)$ are as in the item on cumulative distribution functions. States $k$ with $m_k = 0$ are allowed. $\alpha$ is a real number with $0 < \alpha < 1$.

**Value at risk.** The **value at risk** (VaR) of the loss $L$ at level $\alpha$ is
$$
\begin{aligned}
&\operatorname{VaR}_\alpha(L) \\
&= \min\{x \in \mathbb{R} : \alpha \le P(L \le x)\} .
\end{aligned}
$$
The minimum on the right always exists by (1) below. The value depends on $m$ as well as on $L$. The level $\alpha$ is always written as a subscript, and the symbol is different from the variance $\operatorname{Var}$.

The following hold. Here $L, L' \in \mathbb{R}^n$.

1. (Existence and characterisation) Among the real numbers $x$ with $\alpha \le P(L \le x)$ there is a smallest one, $v$. It is a value of $L$ with $P(L = v) > 0$, and it is the only real number with
   $$
   P(L < v) < \alpha \le P(L \le v) .
   $$
   In particular $P(L > v) \le 1 - \alpha < P(L \ge v)$.
2. (As an inequality) For real $x$, $\operatorname{VaR}_\alpha(L) \le x$ if and only if $\alpha \le P(L \le x)$.
3. (Changing the loss)
   - (i) If $L_k \le L'_k$ for every $k$ with $m_k > 0$, then $\operatorname{VaR}_\alpha(L) \le \operatorname{VaR}_\alpha(L')$.
   - (ii) If $\varphi : \mathbb{R} \to \mathbb{R}$ is increasing (not necessarily strictly), then $\operatorname{VaR}_\alpha(\varphi(L)) = \varphi(\operatorname{VaR}_\alpha(L))$ for the loss $\varphi(L)$ with $k$-th value $\varphi(L_k)$.
   - (iii) If $\lambda > 0$ and $c$ is real, then $\operatorname{VaR}_\alpha(\lambda L + c\mathbf{1}_n) = \lambda\operatorname{VaR}_\alpha(L) + c$.
   - (iv) If $n'$ is a natural number, $m' \in \operatorname{Mix}_{n'}$, $L'' \in \mathbb{R}^{n'}$, and $L$ and $L''$ are identically distributed, then the two losses have the same value at risk at level $\alpha$.
4. (Changing the level) If $0 < \alpha \le \beta < 1$, then $\operatorname{VaR}_\alpha(L) \le \operatorname{VaR}_\beta(L)$. If $M = \max\{L_k : m_k > 0\}$, then $\operatorname{VaR}_\alpha(L) \le M$, and $\operatorname{VaR}_\alpha(L) = M$ if and only if $1 - \alpha < P(L = M)$.
5. (Failure of subadditivity) If $\varepsilon = \min\{1 - \alpha, \frac{1}{2}\}$, $n = 3$ and $m = (\varepsilon, \varepsilon, 1 - 2\varepsilon)$, then
   $$
   \begin{aligned}
   \operatorname{VaR}_\alpha(e_1) &= \operatorname{VaR}_\alpha(e_2) = 0, \\
   \operatorname{VaR}_\alpha(e_1 + e_2) &= 1 .
   \end{aligned}
   $$
   Hence, for this $m$, the function $\mathbb{R}^3 \to \mathbb{R}$ whose value at $L$ is $\operatorname{VaR}_\alpha(L)$ is not a coherent risk measure.
:::

## 직관

학생 백 명을 키 순서로 세우고 앞에서 아흔다섯째 학생의 키를 읽는 일을 생각해 봅시다. 그 키 이하인 학생은 적어도 아흔다섯 명이고, 그 키보다 작은 학생은 아흔다섯 명보다 적습니다. 손실을 작은 것부터 늘어놓고 확률을 쌓아 가다가 쌓인 확률이 처음으로 $\alpha$ 이상이 되는 자리의 손실을 읽은 것이 $\operatorname{VaR}_\alpha(L)$입니다. 학생 한 명이 확률 $\frac{1}{100}$인 상태 하나에, $0.95$가 $\alpha$에 해당합니다.

(1)의 두 부등식 $P(L < v) < \alpha \le P(L \le v)$가 이 그림을 그대로 적은 것입니다. 손실이 $v$를 넘을 확률은 $1 - \alpha$ 이하입니다.

이 수가 말해 주지 않는 것도 (1)에서 보입니다. $v$를 넘는 손실이 얼마나 큰지는 들어 있지 않습니다. $v$를 넘는 손실을 더 큰 수로 바꾸어도 $\operatorname{VaR}_\alpha(L)$은 그대로입니다. (5)에서 합의 값이 값의 합보다 커지는 것도 이 때문입니다. 따로 보면 확률 $1 - \alpha$ 안에 숨어 있던 손실 두 개가, 더하면 합친 확률이 $1 - \alpha$를 넘어 드러납니다.

**이름과 부호.** "최대예상손실"은 손실의 최댓값이 아닙니다. $v$보다 큰 손실이 양의 확률로 일어날 수 있습니다. 책에 따라 $\alpha$ 대신 $1 - \alpha$를 수준이라 부르고, 얻는 양을 변수로 하여 부호를 바꾸기도 합니다. 여기서는 손실이 양수이고 $\alpha$가 쌓은 확률입니다. 정규분포의 상위 분위수는 오른쪽 꼬리의 확률을 아래첨자로 쓰므로 방향이 반대입니다.

## 성질의 증명

:::proof
**(1)의 증명.** $S = \{L_k : m_k > 0\}$으로 두자. $S$는 유한집합이다. $m_k = 0$인 상태의 집합은 이산 확률공간의 (2)에 의해 확률이 $0$이므로, 모든 실수 $x$에서 $P(L \le x)$는 $L_k \le x$이고 $m_k > 0$인 $k$의 $m_k$를 모두 더한 것이다. $x = \max S$이면 이 값은 $1$이다. 따라서 $\{s \in S : \alpha \le P(L \le s)\}$는 공집합이 아닌 유한집합이고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최솟값 $v$를 갖는다.

$v \in S$이므로 $P(L = v) > 0$이고 $\alpha \le P(L \le v)$이다. $P(L < v) < \alpha$임을 보이자. $v$보다 작은 $S$의 원소가 없으면 $P(L < v) = 0 < \alpha$이다. 있으면 그 가운데 가장 큰 것을 $s$라 할 때 $P(L < v) = P(L \le s)$이고, $v$의 최소성에 의해 이 값은 $\alpha$보다 작다.

실수 $x$가 $x < v$이면 $\{L \le x\} \subseteq \{L < v\}$이므로 $P(L \le x) < \alpha$이다. 따라서 $v$는 $\alpha \le P(L \le x)$인 실수 $x$ 가운데 가장 작은 것이다.

$w$도 $P(L < w) < \alpha \le P(L \le w)$인 실수라 하자. $v < w$이면 $\{L \le v\} \subseteq \{L < w\}$이므로 $\alpha \le P(L \le v) \le P(L < w) < \alpha$가 되어 모순이다. $w < v$이면 $\{L \le w\} \subseteq \{L < v\}$이므로 $\alpha \le P(L \le w) \le P(L < v) < \alpha$가 되어 모순이다. 따라서 $w = v$이다.

끝으로 $P(L > v) = 1 - P(L \le v) \le 1 - \alpha$이고 $P(L \ge v) = 1 - P(L < v) > 1 - \alpha$이다.

**(2)의 증명.** $v = \operatorname{VaR}_\alpha(L)$이라 하자. $v \le x$이면 $\alpha \le P(L \le v) \le P(L \le x)$이다. 거꾸로 $\alpha \le P(L \le x)$이면 $v$의 최소성에 의해 $v \le x$이다.

**(3)의 증명.** (i) $x = \operatorname{VaR}_\alpha(L')$이라 하자. $m_k > 0$이고 $L'_k \le x$이면 $L_k \le x$이므로 $\alpha \le P(L' \le x) \le P(L \le x)$이다. (2)에 의해 $\operatorname{VaR}_\alpha(L) \le x$이다.

(ii) $v = \operatorname{VaR}_\alpha(L)$이라 하자. $L_k \le v$이면 $\varphi(L_k) \le \varphi(v)$이므로 $\alpha \le P(L \le v) \le P(\varphi(L) \le \varphi(v))$이다. 또 $\varphi(L_k) < \varphi(v)$이면 $v \le L_k$일 수 없으므로 $L_k < v$이고, $P(\varphi(L) < \varphi(v)) \le P(L < v) < \alpha$이다. (1)의 유일성을 손실 $\varphi(L)$에 쓰면 $\operatorname{VaR}_\alpha(\varphi(L)) = \varphi(v)$이다.

(iii) $\varphi(t) = \lambda t + c$는 단조증가이므로 (ii)에서 나온다.

(iv) 같은 분포를 가지면 확률변수와 그 분포의 (5)의 (i)에 의해 모든 실수 $x$에서 두 손실이 $x$ 이하일 확률이 같으므로, 정의의 집합이 같다.

**(4)의 증명.** $x = \operatorname{VaR}_\beta(L)$이면 $\alpha \le \beta \le P(L \le x)$이므로 (2)에 의해 $\operatorname{VaR}_\alpha(L) \le x$이다. $P(L \le M) = 1$이므로 (2)에 의해 $\operatorname{VaR}_\alpha(L) \le M$이다. (1)의 유일성에 의해 $\operatorname{VaR}_\alpha(L) = M$인 것은 정확히 $P(L < M) < \alpha \le P(L \le M) = 1$일 때이다. 오른쪽 부등식은 늘 성립하고, $P(L < M) = 1 - P(L = M)$이므로 왼쪽 부등식은 $1 - \alpha < P(L = M)$과 같은 말이다.

**(5)의 증명.** $0 < \varepsilon \le \frac{1}{2}$이므로 $m$의 성분은 $0$ 이상이고 합은 $1$이다. $e_1$의 값은 $0$과 $1$뿐이고 $P(e_1 \le 0) = 1 - \varepsilon \ge 1 - (1 - \alpha) = \alpha$, $P(e_1 < 0) = 0 < \alpha$이므로 (1)에 의해 $\operatorname{VaR}_\alpha(e_1) = 0$이다. $e_2$의 값도 $0$과 $1$뿐이고 $P(e_2 \le 0) = 1 - \varepsilon \ge \alpha$, $P(e_2 < 0) = 0 < \alpha$이므로 (1)에 의해 $\operatorname{VaR}_\alpha(e_2) = 0$이다.

$e_1 + e_2$의 값도 $0$과 $1$뿐이고 $P(e_1 + e_2 < 1) = 1 - 2\varepsilon$이다. $\varepsilon = 1 - \alpha$이면 $2\varepsilon = 2(1 - \alpha) > 1 - \alpha$이고, $\varepsilon = \frac{1}{2}$이면 $2\varepsilon = 1 > 1 - \alpha$이다. 두 경우 모두 $P(e_1 + e_2 < 1) < \alpha$이고 $P(e_1 + e_2 \le 1) = 1 \ge \alpha$이므로 (1)에 의해 $\operatorname{VaR}_\alpha(e_1 + e_2) = 1$이다. $1 > 0 + 0$이므로 준가법이 성립하지 않는다.
:::

## 예시와 반례

:::example[상태가 넷인 손실]
$m = \left(\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}\right)$이고 $L = (-1, 0, 2, 10)$이라 합시다. $P(L \le x)$는 $x = -1, 0, 2, 10$에서 차례로 $\frac{1}{2}$, $\frac{3}{4}$, $\frac{7}{8}$, $1$입니다.

- $\alpha = \frac{3}{4}$이면 $\operatorname{VaR}_\alpha(L) = 0$입니다. $P(L < 0) = \frac{1}{2} < \frac{3}{4} \le P(L \le 0) = \frac{3}{4}$이기 때문입니다.
- $\alpha = \frac{4}{5}$이면 $\operatorname{VaR}_\alpha(L) = 2$입니다.
- $\alpha = \frac{9}{10}$이면 $\operatorname{VaR}_\alpha(L) = 10$입니다.
- $\alpha = \frac{1}{2}$이면 $\operatorname{VaR}_\alpha(L) = -1$입니다. 최대예상손실은 음수일 수 있습니다.
:::

:::counterexample[큰 손실이 보이지 않는 경우]
$m = \left(\frac{49}{50}, \frac{1}{50}\right)$이고 $b > 0$일 때 $L = (0, b)$라 합시다. $\alpha = \frac{19}{20}$이면 $P(L \le 0) = \frac{49}{50} \ge \frac{19}{20}$이고 $P(L < 0) = 0$이므로 $\operatorname{VaR}_\alpha(L) = 0$입니다. $b$가 $1$이든 $1000$이든 같은 값입니다. 수준을 $\frac{99}{100}$로 바꾸면 값은 $b$입니다.
:::

:::counterexample[단조증가가 아닌 함수와는 순서를 바꿀 수 없다]
$m = \left(\frac{1}{4}, \frac{3}{4}\right)$, $L = (0, 1)$, $\alpha = \frac{1}{5}$이라 합시다. $P(L \le 0) = \frac{1}{4} \ge \frac{1}{5}$이므로 $\operatorname{VaR}_\alpha(L) = 0$입니다. $\varphi(t) = -t$이면 $\varphi(L) = (0, -1)$이고 $P(\varphi(L) \le -1) = \frac{3}{4} \ge \frac{1}{5}$이므로 $\operatorname{VaR}_\alpha(\varphi(L)) = -1$입니다. 이 값은 $\varphi(\operatorname{VaR}_\alpha(L)) = 0$과 다릅니다. 얻는 양과 잃는 양을 바꾸는 $\varphi$는 순서를 뒤집으므로 (3)의 (ii)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[$m = \left(\frac{1}{5}, \dots, \frac{1}{5}\right) \in \operatorname{Mix}_5$이고 $L = (3, -2, 7, 0, 3)$일 때 $\operatorname{VaR}_{3/5}(L)$과 $\operatorname{VaR}_{4/5}(L)$을 구하세요.]
작은 것부터 늘어놓으면 $-2, 0, 3, 3, 7$입니다. $P(L < 3) = \frac{2}{5}$이고 $P(L \le 3) = \frac{4}{5}$이므로 $\frac{2}{5} < \alpha \le \frac{4}{5}$인 모든 수준에서 값은 $3$입니다. 따라서 둘 다 $3$입니다.
:::

:::check[모든 상태에서 손실이 $5$이면 $\operatorname{VaR}_\alpha(L)$은 얼마인가요? 수준에 따라 달라지나요?]
$P(L < 5) = 0 < \alpha \le 1 = P(L \le 5)$이므로 모든 $\alpha$에서 $5$입니다.
:::
