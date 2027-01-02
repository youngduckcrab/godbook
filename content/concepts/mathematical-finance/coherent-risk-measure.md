---
title: 정합 위험측도
title_en: Coherent Risk Measure
aliases: [정합 위험측도, 위험측도, 수용 집합, coherent risk measure, acceptance set]
kind: definition
field: mathematical-finance
msc: ["91G70", "91B05"]
level: undergrad
summary: 상태마다의 손실을 적은 벡터에 실수를 하나씩 정하는 함수 가운데, 손실이 커지면 줄지 않고 상수를 더한 만큼 커지며 양수배와 함께 커지고 합의 값이 값의 합을 넘지 않는 것을 정합 위험측도라 한다. 값이 0 이하인 손실 전체의 집합이 함수를 정한다는 것과 기댓값과 최대 손실이 그 예라는 것을 보인다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, standard-basis, componentwise-order-on-rn, matrix-game, maximum-of-finite-set, absolute-value, upper-bound-and-supremum, convex-function, convex-set, open-set-in-metric-space, discrete-probability-space, expectation]
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "RiskMeasures.pdf, 1 Coherent Measures of Risk, Axiom 1–3, p.1; Axiom 4, Definition 1, Remark 1, Axiom 5, p.2"
    checked: original
    note: "Axiom 1–4 는 평행이동, 준가법, 양의 동차, 단조이고 Definition 1 은 넷을 모두 만족하는 것을 정합이라 한다. 손실이 양수이면 나쁜 쪽인 부호를 쓴다. Remark 1 은 준가법과 양의 동차를 볼록(Axiom 5)으로 바꾼 것을 볼록 위험측도라 한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/Coherent.lean, IsConvexRiskMeasure 81–84행, convexOn_of_const_mul_of_add_le 87–94행, IsCoherentRiskMeasure 102–108행, rho_zero 115–118행, convexOn_univ 143행; MathFinLib/Risk/AcceptanceSet.lean, acceptance_closed 67행, cone 78행, convex_acceptance 84행, nonpos_mem 90행, coherentRisk_of_isLUB_probabilityVectors 156행; MathFinLib/Risk/WorstCaseRisk.lean, worstCase_isCoherent 66행"
    checked: original
    note: "손실을 변수로 하여 같은 네 조건으로 정합 위험측도를 정의하고, 음이 아닌 상수배에 대한 동차를 쓴다. rho_zero 는 (1)의 (i)의 첫 식이고 이 항목과 같이 2배를 쓴다. AcceptanceSet.lean 은 유한 상태에서 수용 집합이 닫힌 볼록 뿔이고 0 이하인 손실을 모두 포함한다는 것, 곧 (3)의 (가), (나), (라)에 해당하는 것을 형식 증명으로 둔다. 닫힘은 유한 차원의 볼록함수의 연속에서 얻고, 이 항목은 (1)의 (iii)에서 얻는다. 156행의 정리는 확률벡터들의 기댓값의 상한이 정합 위험측도라는 것이며 (5)의 (i)과 (ii)를 포함한다. convexOn_of_const_mul_of_add_le 는 양의 동차와 준가법이 볼록을 준다는 것이고, worstCase_isCoherent 는 가장 큰 손실이 정합 위험측도라는 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수라 하자. 벡터 사이의 $\le$와 영벡터 $0$은 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이고, 모든 성분이 $1$인 벡터 $\mathbf{1}_n$과 집합 $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 유한집합의 최댓값과 최솟값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이고, 볼록은 [[convex-function|볼록함수]]의 것이다.

**상태와 손실.** 번호 $1, \dots, n$을 **상태**라 하고, $L \in \mathbb{R}^n$을 **손실**(loss)이라 한다. $L_k$는 상태 $k$에서 잃는 양이며, $L_k < 0$이면 $-L_k$만큼 얻는다는 뜻이다. $\max L$과 $\min L$은 집합 $\{L_1, \dots, L_n\}$의 최댓값과 최솟값이다. $q \in \operatorname{Mix}_n$이면 $q$는 $\{1, \dots, n\}$ 위의 [[discrete-probability-space|확률 질량 함수]]이고, 확률변수로 본 손실 $L$의 [[expectation|기댓값]]을
$$
\mathbb{E}_q(L) = \langle q, L \rangle = \sum_{k=1}^{n} q_k L_k
$$
로 쓴다.

**정합 위험측도.** 함수 $\varrho : \mathbb{R}^n \to \mathbb{R}$가 **정합 위험측도**(coherent risk measure)인 것은 정확히, 모든 손실 $L, L' \in \mathbb{R}^n$과 모든 실수 $c$, 모든 양의 실수 $\lambda$에서 다음 넷이 성립할 때이다.

- (단조) $L \le L'$이면 $\varrho(L) \le \varrho(L')$이다.
- (평행이동) $\varrho(L + c\mathbf{1}_n) = \varrho(L) + c$이다.
- (양의 동차) $\varrho(\lambda L) = \lambda\varrho(L)$이다.
- (준가법) $\varrho(L + L') \le \varrho(L) + \varrho(L')$이다.

상태의 확률은 이 정의에 들어 있지 않다.

**수용 집합.** 함수 $\varrho : \mathbb{R}^n \to \mathbb{R}$에 대하여 $\mathcal{A}_\varrho = \{L \in \mathbb{R}^n : \varrho(L) \le 0\}$을 $\varrho$의 **수용 집합**(acceptance set)이라 한다.

다음이 성립한다.

1. (값의 범위) $\varrho$가 단조와 평행이동과 양의 동차를 만족하면, 모든 $L, L' \in \mathbb{R}^n$과 실수 $c$에서 다음이 성립한다.
   - (i) $\varrho(0) = 0$이고 $\varrho(c\mathbf{1}_n) = c$이다.
   - (ii) $\min L \le \varrho(L) \le \max L$이다.
   - (iii) $|\varrho(L) - \varrho(L')| \le \max_{1 \le k \le n} |L_k - L'_k|$이다.
2. (준가법과 볼록) $\varrho$가 양의 동차를 만족하면, $\varrho$가 준가법을 만족하는 것은 정확히 $\varrho$가 볼록일 때이다. 특히 정합 위험측도는 볼록함수이다.
3. (수용 집합의 성질) $\varrho$가 정합 위험측도이면 $\mathcal{A} = \mathcal{A}_\varrho$는 다음 넷을 만족한다.
   - (가) $L \le 0$인 모든 $L \in \mathbb{R}^n$은 $\mathcal{A}$에 든다.
   - (나) $L, L' \in \mathcal{A}$이고 $\lambda > 0$이면 $L + L' \in \mathcal{A}$이고 $\lambda L \in \mathcal{A}$이다.
   - (다) $c > 0$이면 $c\mathbf{1}_n \notin \mathcal{A}$이다.
   - (라) $\mathcal{A}$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|닫힌집합]]이다.

   또 모든 $L \in \mathbb{R}^n$에서 $\varrho(L) = \min\{c \in \mathbb{R} : L - c\mathbf{1}_n \in \mathcal{A}\}$이다.
4. (수용 집합으로 정하기) $\mathcal{A} \subseteq \mathbb{R}^n$이 (3)의 (가)–(라)를 만족하면, 모든 $L \in \mathbb{R}^n$에서 집합 $\{c \in \mathbb{R} : L - c\mathbf{1}_n \in \mathcal{A}\}$는 최솟값을 갖는다. 그 최솟값을 $\varrho(L)$로 정하면 $\varrho$는 $\mathcal{A}_\varrho = \mathcal{A}$인 하나뿐인 정합 위험측도이다.
5. (예)
   - (i) $q \in \operatorname{Mix}_n$이면 $L$에서의 값이 $\mathbb{E}_q(L)$인 함수는 정합 위험측도이다.
   - (ii) $r$이 자연수이고 $\varrho_1, \dots, \varrho_r$이 정합 위험측도이면, $L$에서의 값이 $\max\{\varrho_1(L), \dots, \varrho_r(L)\}$인 함수도 정합 위험측도이다.
   - (iii) $L$에서의 값이 $\max L$인 함수는 정합 위험측도이고, 모든 정합 위험측도 $\varrho$와 모든 $L$에서 $\varrho(L) \le \max L$이다.
   - (iv) $n = 1$이면 정합 위험측도는 값이 $\varrho(L) = L_1$인 함수 하나뿐이다.
:::

:::english
Let $n$ be a natural number. The order $\le$ between vectors and the zero vector $0$ are those of the componentwise order on $\mathbb{R}^n$; the vector $\mathbf{1}_n$ with all components $1$ and the set $\operatorname{Mix}_n$ are those of the item on matrix games. $\langle \cdot, \cdot \rangle$ is the standard inner product and $\mathbb{R}^n$ carries the Euclidean metric. Maxima and minima of finite sets, and convexity, are as in their own items.

**States and losses.** The indices $1, \dots, n$ are called **states** and a vector $L \in \mathbb{R}^n$ a **loss**. $L_k$ is the amount lost in state $k$; if $L_k < 0$ the amount $-L_k$ is gained. $\max L$ and $\min L$ are the maximum and the minimum of $\{L_1, \dots, L_n\}$. If $q \in \operatorname{Mix}_n$, then $q$ is a probability mass function on $\{1, \dots, n\}$, and the expectation of $L$, regarded as a random variable, is written
$$
\mathbb{E}_q(L) = \langle q, L \rangle = \sum_{k=1}^{n} q_k L_k .
$$

**Coherent risk measure.** A function $\varrho : \mathbb{R}^n \to \mathbb{R}$ is a **coherent risk measure** if and only if the following four conditions hold for all losses $L, L' \in \mathbb{R}^n$, all real $c$ and all positive real $\lambda$.

- (Monotonicity) If $L \le L'$, then $\varrho(L) \le \varrho(L')$.
- (Translation) $\varrho(L + c\mathbf{1}_n) = \varrho(L) + c$.
- (Positive homogeneity) $\varrho(\lambda L) = \lambda\varrho(L)$.
- (Subadditivity) $\varrho(L + L') \le \varrho(L) + \varrho(L')$.

Probabilities of the states are not part of this definition.

**Acceptance set.** For a function $\varrho : \mathbb{R}^n \to \mathbb{R}$ the set $\mathcal{A}_\varrho = \{L \in \mathbb{R}^n : \varrho(L) \le 0\}$ is called the **acceptance set** of $\varrho$.

The following hold.

1. (Range of values) If $\varrho$ satisfies monotonicity, translation and positive homogeneity, then for all $L, L' \in \mathbb{R}^n$ and real $c$:
   - (i) $\varrho(0) = 0$ and $\varrho(c\mathbf{1}_n) = c$;
   - (ii) $\min L \le \varrho(L) \le \max L$;
   - (iii) $|\varrho(L) - \varrho(L')| \le \max_{1 \le k \le n} |L_k - L'_k|$.
2. (Subadditivity and convexity) If $\varrho$ satisfies positive homogeneity, then it is subadditive if and only if it is convex. In particular a coherent risk measure is a convex function.
3. (Properties of the acceptance set) If $\varrho$ is a coherent risk measure, then $\mathcal{A} = \mathcal{A}_\varrho$ has the following four properties.
   - (가) Every $L \in \mathbb{R}^n$ with $L \le 0$ belongs to $\mathcal{A}$.
   - (나) If $L, L' \in \mathcal{A}$ and $\lambda > 0$, then $L + L' \in \mathcal{A}$ and $\lambda L \in \mathcal{A}$.
   - (다) If $c > 0$, then $c\mathbf{1}_n \notin \mathcal{A}$.
   - (라) $\mathcal{A}$ is a closed set of $\mathbb{R}^n$.

   Moreover $\varrho(L) = \min\{c \in \mathbb{R} : L - c\mathbf{1}_n \in \mathcal{A}\}$ for every $L \in \mathbb{R}^n$.
4. (Recovering the measure from the set) If $\mathcal{A} \subseteq \mathbb{R}^n$ satisfies (가)–(라) of (3), then for every $L \in \mathbb{R}^n$ the set $\{c \in \mathbb{R} : L - c\mathbf{1}_n \in \mathcal{A}\}$ has a minimum. Defining $\varrho(L)$ to be this minimum gives the unique coherent risk measure $\varrho$ with $\mathcal{A}_\varrho = \mathcal{A}$.
5. (Examples)
   - (i) If $q \in \operatorname{Mix}_n$, the function whose value at $L$ is $\mathbb{E}_q(L)$ is a coherent risk measure.
   - (ii) If $r$ is a natural number and $\varrho_1, \dots, \varrho_r$ are coherent risk measures, then so is the function whose value at $L$ is $\max\{\varrho_1(L), \dots, \varrho_r(L)\}$.
   - (iii) The function whose value at $L$ is $\max L$ is a coherent risk measure, and $\varrho(L) \le \max L$ for every coherent risk measure $\varrho$ and every $L$.
   - (iv) If $n = 1$, the only coherent risk measure is the function with $\varrho(L) = L_1$.
:::

## 직관

상태마다 얼마를 잃는지 적은 벡터 $L$을 수 하나로 줄이는 방법은 여러 가지입니다. 여러 과목의 점수를 수 하나로 줄일 때 평균을 쓸 수도 있고 가장 낮은 점수를 쓸 수도 있는 것과 같습니다. 과목의 자리에 상태가, 점수의 자리에 손실이 있어서 평균과 가장 큰 손실이 각각 그 방법에 해당합니다. 이 항목은 특정한 방법을 고르지 않고, 그런 방법이 갖추면 좋겠다고 생각하는 성질 네 가지를 먼저 적고 그것을 모두 만족하는 함수에 이름을 붙입니다.

네 조건을 말로 읽으면 다음과 같습니다.

- **단조**는 모든 상태에서 손실이 커지거나 같으면 값이 줄지 않는다는 뜻입니다.
- **평행이동**은 모든 상태에서 똑같이 $c$를 더 잃으면 값도 정확히 $c$만큼 커진다는 뜻입니다. 그래서 $\varrho(L)$은 손실과 같은 단위로 재는 양이 됩니다. $L$에서 $\varrho(L)$만큼을 모든 상태에서 덜어 내면 값이 $0$이 됩니다.
- **양의 동차**는 손실을 두 배로 늘이면 값도 두 배가 된다는 뜻입니다.
- **준가법**은 두 손실을 합친 것의 값이 따로 잰 값의 합을 넘지 않는다는 뜻입니다.

수용 집합은 같은 내용을 집합으로 읽은 것입니다. 값이 $0$ 이하인 손실을 모두 모아 두면, $\varrho(L)$은 $L$에서 모든 상태에 똑같이 얼마를 덜어 내야 그 집합에 들어가는지를 나타내는 가장 작은 수입니다. (3)과 (4)는 함수를 정하는 것과 이런 집합을 정하는 것이 같은 일임을 말합니다.

**부호와 이름.** 여기서는 양수가 잃는 쪽입니다. 얻는 양 $X = -L$을 변수로 쓰는 책에서는 단조의 부등호와 평행이동의 부호가 바뀝니다. 또 통계학에서 추정량의 위험(risk)은 손실함수의 기댓값을 가리키는 다른 말입니다. 위험측도의 "측도"도 측도론의 측도가 아닙니다.

정의는 네 조건을 적을 뿐이며, 실제의 손실을 이 조건을 만족하는 함수로 재야 한다고 주장하지 않습니다.

## 성질의 증명

:::proof
**(1)의 증명.** (i) $L = 0$, $\lambda = 2$로 둔 양의 동차에 의해 $\varrho(0) = 2\varrho(0)$이므로 $\varrho(0) = 0$이다. $L = 0$으로 둔 평행이동에 의해 $\varrho(c\mathbf{1}_n) = \varrho(0) + c = c$이다.

(ii) $(\min L)\mathbf{1}_n \le L \le (\max L)\mathbf{1}_n$이므로 단조와 (i)에 의해 $\min L \le \varrho(L) \le \max L$이다.

(iii) $d = \max_k |L_k - L'_k|$로 두자. 모든 $k$에서 $L_k \le L'_k + d$이므로 $L \le L' + d\mathbf{1}_n$이고, 단조와 평행이동에 의해 $\varrho(L) \le \varrho(L') + d$이다. $L$과 $L'$을 바꾸어도 $d$는 같으므로 $\varrho(L') \le \varrho(L) + d$이다. 두 부등식에서 $|\varrho(L) - \varrho(L')| \le d$이다.

**(2)의 증명.** 먼저 준가법을 가정하고 $L, L' \in \mathbb{R}^n$, $0 < t < 1$이라 하자. 준가법과 양의 동차에 의해
$$
\begin{aligned}
&\varrho\bigl((1 - t)L + tL'\bigr) \\
&\quad \le \varrho\bigl((1 - t)L\bigr) + \varrho(tL') \\
&\quad = (1 - t)\varrho(L) + t\varrho(L')
\end{aligned}
$$
이다. 볼록함수의 (1)에 의해 $0 < t < 1$인 $t$만 보면 되므로 $\varrho$는 볼록이다.

거꾸로 $\varrho$가 볼록이라 하자. $t = \frac{1}{2}$로 둔 볼록의 부등식과 $\lambda = 2$로 둔 양의 동차에 의해
$$
\begin{aligned}
\varrho(L + L') &= 2\varrho\bigl(\tfrac{1}{2}L + \tfrac{1}{2}L'\bigr) \\
&\le 2\bigl(\tfrac{1}{2}\varrho(L) + \tfrac{1}{2}\varrho(L')\bigr) \\
&= \varrho(L) + \varrho(L')
\end{aligned}
$$
이다.

**(3)의 증명.** (가) $L \le 0$이면 단조와 (1)의 (i)에 의해 $\varrho(L) \le \varrho(0) = 0$이다.

(나) $\varrho(L) \le 0$, $\varrho(L') \le 0$이면 준가법에 의해 $\varrho(L + L') \le 0$이고, 양의 동차에 의해 $\varrho(\lambda L) = \lambda\varrho(L) \le 0$이다.

(다) $c > 0$이면 (1)의 (i)에 의해 $\varrho(c\mathbf{1}_n) = c > 0$이다.

(라) $L \notin \mathcal{A}$라 하고 $d = \varrho(L) > 0$으로 두자. $\lVert L' - L \rVert < d$이면 모든 $k$에서 $|L'_k - L_k| \le \lVert L' - L \rVert < d$이므로 (1)의 (iii)에 의해 $|\varrho(L') - \varrho(L)| < d$이고 $\varrho(L') > 0$이다. 곧 $L$을 중심으로 하고 반지름이 $d$인 열린 공은 $\mathcal{A}$와 만나지 않는다. [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)에 의해 $\mathcal{A}$는 닫힌집합이다.

평행이동에 의해 $\varrho(L - c\mathbf{1}_n) = \varrho(L) - c$이므로, $L - c\mathbf{1}_n \in \mathcal{A}$인 것은 정확히 $\varrho(L) \le c$일 때이다. 이런 $c$ 가운데 가장 작은 것은 $\varrho(L)$이다.

**(4)의 증명.** $L \in \mathbb{R}^n$에 대하여 $C_L = \{c \in \mathbb{R} : L - c\mathbf{1}_n \in \mathcal{A}\}$로 쓰자.

먼저 $c \in C_L$이고 $c < c'$이면 $c' \in C_L$이다. 실제로 $L - c'\mathbf{1}_n = (L - c\mathbf{1}_n) + (c - c')\mathbf{1}_n$이고, $(c - c')\mathbf{1}_n \le 0$은 (가)에 의해 $\mathcal{A}$에 들므로 (나)에 의해 합도 $\mathcal{A}$에 든다.

*$C_L$은 공집합이 아니고 아래로 유계이다.* $L - (\max L)\mathbf{1}_n \le 0$이므로 (가)에 의해 $\max L \in C_L$이다. 이제 $c < \min L$인 $c$가 $C_L$에 든다고 하고 $d = \min L - c > 0$으로 두자. $L - c\mathbf{1}_n \ge d\mathbf{1}_n$이므로 $d\mathbf{1}_n - (L - c\mathbf{1}_n) \le 0$이고, 이 벡터는 (가)에 의해 $\mathcal{A}$에 든다. 그러면 (나)에 의해
$$
\begin{aligned}
d\mathbf{1}_n &= (L - c\mathbf{1}_n) \\
&\quad + \bigl(d\mathbf{1}_n - (L - c\mathbf{1}_n)\bigr)
\end{aligned}
$$
도 $\mathcal{A}$에 들어 (다)에 어긋난다. 따라서 $\min L$은 $C_L$의 하계이다.

*최솟값이 있다.* $s = \inf C_L$이라 하고 $L - s\mathbf{1}_n \notin \mathcal{A}$라 가정하자. (라)와 거리공간의 열린집합과 닫힌집합의 (3)에 의해, $L - s\mathbf{1}_n$을 중심으로 하고 $\mathcal{A}$와 만나지 않는 반지름 $r > 0$인 열린 공이 있다. $\varepsilon > 0$을 $\varepsilon\lVert \mathbf{1}_n \rVert < r$이 되게 잡자. $s + \varepsilon$은 $C_L$의 하계가 아니므로 $c < s + \varepsilon$인 $c \in C_L$이 있고, 앞에서 보인 것에 의해 $s + \varepsilon \in C_L$이다. 그런데 $L - (s + \varepsilon)\mathbf{1}_n$과 $L - s\mathbf{1}_n$ 사이의 거리는 $\varepsilon\lVert \mathbf{1}_n \rVert < r$이므로 $L - (s + \varepsilon)\mathbf{1}_n \notin \mathcal{A}$이다. 이것은 모순이다. 따라서 $s \in C_L$이고 $s = \min C_L$이다.

$\varrho(L) = \min C_L$로 두자. 앞에서 보인 것에 의해 $C_L = \{c \in \mathbb{R} : \varrho(L) \le c\}$이다.

*정합 위험측도이다.* $L \le L'$이고 $c \in C_{L'}$이면 $L - c\mathbf{1}_n = (L' - c\mathbf{1}_n) + (L - L')$이고 $L - L' \le 0$이므로 (가)와 (나)에 의해 $c \in C_L$이다. 곧 $C_{L'} \subseteq C_L$이고 $\varrho(L) \le \varrho(L')$이다. 실수 $a$에 대하여 $(L + a\mathbf{1}_n) - (c + a)\mathbf{1}_n = L - c\mathbf{1}_n$이므로 $c + a \in C_{L + a\mathbf{1}_n}$인 것은 정확히 $c \in C_L$일 때이고, $\varrho(L + a\mathbf{1}_n) = \varrho(L) + a$이다. $\lambda > 0$이면 (나)를 $\lambda$와 $\lambda^{-1}$에 써서 $\lambda L - \lambda c\mathbf{1}_n \in \mathcal{A}$인 것이 정확히 $L - c\mathbf{1}_n \in \mathcal{A}$일 때임을 얻고, $\varrho(\lambda L) = \lambda\varrho(L)$이다. 끝으로 $c = \varrho(L)$, $c' = \varrho(L')$으로 두면 (나)에 의해 $(L + L') - (c + c')\mathbf{1}_n \in \mathcal{A}$이므로 $\varrho(L + L') \le c + c'$이다.

*수용 집합과 유일성.* $\varrho(L) \le 0$인 것은 $C_L$의 꼴에 의해 정확히 $0 \in C_L$, 곧 $L \in \mathcal{A}$일 때이다. 따라서 $\mathcal{A}_\varrho = \mathcal{A}$이다. $\varrho'$도 $\mathcal{A}_{\varrho'} = \mathcal{A}$인 정합 위험측도이면 (3)의 마지막 식에 의해 모든 $L$에서 $\varrho'(L) = \min C_L = \varrho(L)$이다.

**(5)의 증명.** (i) $q \ge 0$이므로 $L \le L'$이면 성분별 순서의 (4)에 의해 $\langle q, L \rangle \le \langle q, L' \rangle$이다. $\langle q, \mathbf{1}_n \rangle = 1$이므로 $\langle q, L + c\mathbf{1}_n \rangle = \langle q, L \rangle + c$이다. 양의 동차와 준가법은 내적의 선형성이며 준가법에서는 등호가 성립한다.

(ii) $\varrho(L) = \max_i \varrho_i(L)$로 두자. $L \le L'$이면 모든 $i$에서 $\varrho_i(L) \le \varrho_i(L') \le \varrho(L')$이므로 $\varrho(L) \le \varrho(L')$이다. 모든 $i$에서 $\varrho_i(L + c\mathbf{1}_n) = \varrho_i(L) + c$이고 $\varrho_i(\lambda L) = \lambda\varrho_i(L)$이므로, 최댓값에서도 $\varrho(L + c\mathbf{1}_n) = \varrho(L) + c$이고 $\lambda > 0$이므로 $\varrho(\lambda L) = \lambda\varrho(L)$이다. 모든 $i$에서 $\varrho_i(L + L') \le \varrho_i(L) + \varrho_i(L') \le \varrho(L) + \varrho(L')$이므로 준가법도 성립한다.

(iii) 표준기저의 원소 $e_k$는 행렬 게임과 혼합 전략의 (1)의 (i)에 의해 $\operatorname{Mix}_n$에 들고 $\mathbb{E}_{e_k}(L) = L_k$이다. 따라서 $\max L = \max_k \mathbb{E}_{e_k}(L)$이고, (i)과 (ii)에 의해 정합 위험측도이다. 뒤의 부등식은 (1)의 (ii)이다.

(iv) $n = 1$이면 $L = L_1\mathbf{1}_1$이므로 (1)의 (i)에 의해 $\varrho(L) = L_1$이다. 이 함수는 (iii)에 의해 정합 위험측도이다.
:::

## 예시와 반례

:::example[두 평균의 큰 쪽]
$n = 2$, $q = \left(\frac{1}{2}, \frac{1}{2}\right)$, $q' = \left(\frac{1}{4}, \frac{3}{4}\right)$이고 $\varrho(L) = \max\{\mathbb{E}_q(L), \mathbb{E}_{q'}(L)\}$이라 합시다. (5)의 (i)과 (ii)에 의해 $\varrho$는 정합 위험측도입니다.

$L = (4, 0)$이면 두 평균은 $2$와 $1$이므로 $\varrho(L) = 2$입니다. $L' = (0, 4)$이면 두 평균은 $2$와 $3$이므로 $\varrho(L') = 3$입니다. $L + L' = (4, 4)$의 값은 (1)의 (i)에 의해 $4$이고, 실제로 $4 \le 2 + 3$입니다. 한 상태의 손실을 다른 상태의 이득이 덜어 주지 않아도, 두 손실이 서로 다른 상태에서 생기면 합의 값이 값의 합보다 작아질 수 있습니다.
:::

:::counterexample[가장 작은 손실은 준가법이 아니다]
$n \ge 2$이고 $\varrho(L) = \min L$이라 합시다. 단조, 평행이동, 양의 동차는 성립합니다. 그러나 $L = e_1$, $L' = \mathbf{1}_n - e_1$이면 두 벡터가 모두 값이 $0$인 성분을 가지므로 $\min L = \min L' = 0$이고, $L + L' = \mathbf{1}_n$이므로 $\min(L + L') = 1$입니다. $1 > 0 + 0$이므로 준가법이 깨집니다. $n = 1$이면 $\min L = \max L = L_1$이어서 정합 위험측도입니다.
:::

:::counterexample[평균에 표준편차를 더한 것은 단조가 아니다]
상태 $1$, $2$의 확률이 $\frac{4}{5}$, $\frac{1}{5}$일 때, 손실의 평균에 표준편차(분산의 제곱근)를 더한 값을 생각합시다. $L = (0, -1)$은 어느 상태에서도 잃지 않고 상태 $2$에서는 $1$을 얻습니다. 평균은 $-\frac{1}{5}$이고 분산은 $\frac{4}{5} \cdot \frac{1}{5} = \frac{4}{25}$이므로 더한 값은 $-\frac{1}{5} + \frac{2}{5} = \frac{1}{5}$입니다.

$L \le 0$인데 $L$의 값 $\frac{1}{5}$은 영벡터의 값 $0$보다 큽니다. 표준편차는 얻는 쪽으로 벗어난 것도 똑같이 세기 때문입니다.
:::

## 확인 질문

:::check[$\varrho$가 정합 위험측도이면 모든 $L$에서 $\varrho(L) + \varrho(-L) \ge 0$임을 보이세요.]
준가법과 (1)의 (i)에 의해 $0 = \varrho(0) = \varrho(L + (-L)) \le \varrho(L) + \varrho(-L)$입니다. 등호는 성립하지 않을 수 있습니다. $n = 2$이고 $\varrho(L) = \max L$이면 $L = (1, 0)$에서 $\varrho(L) + \varrho(-L) = 1 + 0 = 1$입니다.
:::

:::check[$n = 2$일 때 $\mathcal{A} = \{L : L_1 \le 0,\ L_2 \le 0\}$을 수용 집합으로 갖는 정합 위험측도는 무엇인가요?]
$L - c\mathbf{1}_2 \in \mathcal{A}$인 것은 정확히 $L_1 \le c$이고 $L_2 \le c$일 때이므로, 이런 $c$ 가운데 가장 작은 것은 $\max L$입니다. (4)에 의해 답은 $\varrho(L) = \max L$ 하나뿐입니다.
:::
