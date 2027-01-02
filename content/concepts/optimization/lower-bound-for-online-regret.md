---
title: 온라인 후회의 하한
title_en: A Lower Bound for Online Regret
aliases: [후회의 아래 한계, regret lower bound, minimax regret lower bound, lower bound for prediction with expert advice]
kind: theorem
field: optimization
msc: ["68Q32", "60E15", "68W27"]
level: undergrad
summary: 늘 영이라고 하는 전문가와 늘 일이라고 하는 전문가 둘만 있어도, 어떤 온라인 학습기든 후회가 시행 횟수의 제곱근에 비례하는 수 이상인 정답의 열이 있음을 증명한다. 정답을 공정한 동전으로 정했을 때의 평균을 셈하는 방법이다. 구간 위의 일차함수로 된 온라인 볼록 최적화에서도 같은 크기의 하한이 나온다.
requires: [sums-of-random-signs, cauchy-schwarz-inequality-for-expectations, first-moment-principle, linearity-of-expectation, expectation, uniform-distribution, independent-random-variables, product-probability-space, hedge-algorithm, online-gradient-descent, maximum-of-finite-set, square-root-exists, absolute-value]
proof: full
sources:
  - ref: hazan-online-convex-optimization
    loc: "3.2 Lower Bounds, Theorem 3.2 와 증명의 윤곽 p.45; 3.6 Exercises, 3 p.52"
    checked: original
    note: "(3)이 Theorem 3.2 의 윤곽에 나온 구간 위의 일차함수이다. 출처는 후회의 평균이 DG√T 의 상수배 이상이라고만 적고 부호의 합의 절댓값의 평균의 어림을 연습문제로 남긴다. 여기서는 적률로 상수까지 셈한다. 연습문제 3 은 동전 던지기의 앞면과 뒷면의 수의 차이, 전문가가 둘인 경우, 일반의 경우를 차례로 물으며 (1)–(3)과 같은 길이다."
  - ref: orabona-online-learning
    loc: "5.1 Lower Bound for Bounded Online Linear Optimization, Theorem 5.1 과 증명, Remark 5.3 pp.50–51"
    checked: original
    note: "정해진 학습기에 대하여 무작위 손실의 평균으로 나쁜 열의 존재를 얻는 논법이 같다. 출처의 상수는 √2/4 이고 (3)의 상수 1/(2√3)보다 크다. 학습기가 예측을 확률로 뽑는 경우를 묻는 확인 질문은 Remark 5.3 과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 자연수이다. 공정한 부호와 서로 독립이라는 말은 [[sums-of-random-signs|공정한 부호의 합]]의 것이다.

**예측의 규칙.** $1 \le t \le T$인 $t$마다 $\{0, 1\}^{t-1}$에서 $[0, 1]$로의 함수 $q_t$를 정한 것을 길이 $T$인 **예측의 규칙**이라 하자. $y = (y_1, \dots, y_T) \in \{0, 1\}^T$에 대하여 $\hat{y}_t = q_t(y_1, \dots, y_{t-1})$이라 한다. $\{0, 1\}^0$의 원소는 빈 열 하나이므로 $\hat{y}_1$은 상수이다. 값이 늘 $0$인 전문가와 늘 $1$인 전문가의 손실의 합은 $\sum_t y_t$와 $\sum_t (1 - y_t)$이므로, $y$에서의 **후회**를
$$
\begin{aligned}
&\operatorname{reg}(y) = \sum_{t=1}^{T} |\hat{y}_t - y_t| \\
&\quad - \min\Bigl\{\sum_{t=1}^{T} y_t,\ T - \sum_{t=1}^{T} y_t\Bigr\}
\end{aligned}
$$
로 정한다.

다음이 성립한다.

1. (부호의 합의 크기) $\zeta_1, \dots, \zeta_T$가 이산 확률공간 위의 서로 독립인 공정한 부호이고 $Q = \zeta_1 + \cdots + \zeta_T$이면
   $$
   \sqrt{\frac{T}{3}} \le \mathbb{E}(|Q|) \le \sqrt{T}
   $$
   이다.
2. (두 전문가) 길이 $T$인 모든 예측의 규칙에서, $\{0, 1\}^T$의 원소 $2^T$개에 대한 $\operatorname{reg}(y)$의 평균은 $\tfrac{1}{2}\mathbb{E}(|Q|)$이다. 따라서
   $$
   \operatorname{reg}(y) \ge \frac{1}{2}\sqrt{\frac{T}{3}}
   $$
   인 $y \in \{0, 1\}^T$가 있다.
3. (구간 위의 일차함수) $D > 0$, $G > 0$이 실수이고 $K = [-\tfrac{D}{2}, \tfrac{D}{2}]$라 하자. $1 \le t \le T$마다 함수 $w_t : \{1, -1\}^{t-1} \to K$가 주어져 있으면, $\sigma = (\sigma_1, \dots, \sigma_T) \in \{1, -1\}^T$가 있어, $f_t(w) = G\sigma_tw$와 $\hat{w}_t = w_t(\sigma_1, \dots, \sigma_{t-1})$에 대하여
   $$
   \begin{aligned}
   &\sum_{t=1}^{T} f_t(\hat{w}_t) - \min_{u \in K} \sum_{t=1}^{T} f_t(u) \\
   &\quad \ge \frac{DG}{2}\sqrt{\frac{T}{3}}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $T$ be a natural number. Fair random signs and independence are those of the entry on sums of random signs.

**Prediction rules.** A *prediction rule* of length $T$ is a choice of a function $q_t$ from $\{0, 1\}^{t-1}$ to $[0, 1]$ for every $t$ with $1 \le t \le T$. For $y = (y_1, \dots, y_T) \in \{0, 1\}^T$ put $\hat{y}_t = q_t(y_1, \dots, y_{t-1})$. The only element of $\{0, 1\}^0$ is the empty sequence, so $\hat{y}_1$ is a constant. The experts that always say $0$ and always say $1$ have total losses $\sum_t y_t$ and $\sum_t (1 - y_t)$, so we define the *regret* at $y$ by
$$
\begin{aligned}
&\operatorname{reg}(y) = \sum_{t=1}^{T} |\hat{y}_t - y_t| \\
&\quad - \min\Bigl\{\sum_{t=1}^{T} y_t,\ T - \sum_{t=1}^{T} y_t\Bigr\}.
\end{aligned}
$$

The following hold.

1. (Size of the sum of signs) If $\zeta_1, \dots, \zeta_T$ are independent fair random signs on a discrete probability space and $Q = \zeta_1 + \cdots + \zeta_T$, then
   $$
   \sqrt{\frac{T}{3}} \le \mathbb{E}(|Q|) \le \sqrt{T}.
   $$
2. (Two experts) For every prediction rule of length $T$, the average of $\operatorname{reg}(y)$ over the $2^T$ elements of $\{0, 1\}^T$ is $\tfrac{1}{2}\mathbb{E}(|Q|)$. Hence there is a $y \in \{0, 1\}^T$ with
   $$
   \operatorname{reg}(y) \ge \frac{1}{2}\sqrt{\frac{T}{3}}.
   $$
3. (Linear functions on an interval) Let $D > 0$ and $G > 0$ be real and $K = [-\tfrac{D}{2}, \tfrac{D}{2}]$. If a function $w_t : \{1, -1\}^{t-1} \to K$ is given for every $t$ with $1 \le t \le T$, then there is a $\sigma = (\sigma_1, \dots, \sigma_T) \in \{1, -1\}^T$ such that, for $f_t(w) = G\sigma_tw$ and $\hat{w}_t = w_t(\sigma_1, \dots, \sigma_{t-1})$,
   $$
   \begin{aligned}
   &\sum_{t=1}^{T} f_t(\hat{w}_t) - \min_{u \in K} \sum_{t=1}^{T} f_t(u) \\
   &\quad \ge \frac{DG}{2}\sqrt{\frac{T}{3}}.
   \end{aligned}
   $$
:::

## 직관

내일의 정답을 공정한 동전으로 정한다고 합시다. 아무리 영리한 학습기도 동전을 미리 알 수는 없으므로 하루에 평균 $\tfrac{1}{2}$을 잃습니다. 그런데 한 철이 끝나고 돌아보면 앞면과 뒷면의 수가 꼭 같지는 않습니다. 더 자주 나온 쪽만 고집한 전문가는 $\tfrac{T}{2}$보다 적게 잃었습니다. 얼마나 적게? 치우침의 절반이고, 동전 $T$개의 치우침은 $\sqrt{T}$쯤입니다.

평균이 이만큼이면 그보다 작지 않은 경우가 적어도 하나는 있습니다. 그래서 어떤 학습기를 가져와도 그것을 괴롭히는 정답의 열이 있습니다. 그 열이 어떤 것인지 찾아낼 필요는 없습니다.

위쪽의 한계와 견주어 봅시다. 전문가가 둘이면 [[hedge-algorithm|지수 가중 알고리즘]]의 후회는 $\sqrt{T\ln 2/2} \approx 0.589\sqrt{T}$ 이하이고, 여기의 하한은 $\tfrac{1}{2\sqrt{3}}\sqrt{T} \approx 0.289\sqrt{T}$입니다. 상수는 두 배쯤 다르지만 $\sqrt{T}$라는 크기는 더 줄일 수 없습니다.

## 증명

:::idea
정답을 무작위로 고르면 예측이 무엇이든 손실의 평균은 한 번에 $\tfrac{1}{2}$이다. 나은 전문가의 손실은 $\tfrac{T}{2} - \tfrac{1}{2}|Q|$이므로 후회의 평균은 $\tfrac{1}{2}\mathbb{E}(|Q|)$이다. 이 수는 둘째 적률과 절대 셋째 적률 사이의 코시–슈바르츠 부등식으로 아래에서 누른다.
:::

:::hint
$Q^2 = |Q|^{1/2} \cdot |Q|^{3/2}$으로 쪼개고 기댓값의 코시–슈바르츠 부등식을 써 봅시다.
:::

:::hint
$\hat{y}_t$는 $y_t$를 모르고 정해집니다. $y_1, \dots, y_{t-1}$과 $y_{t+1}, \dots, y_T$를 고정하고 $y_t = 0$일 때와 $y_t = 1$일 때의 손실을 더하면 얼마입니까?
:::

:::proof
**(1).** 공정한 부호의 합의 (1)과 (2)에 의해 $\mathbb{E}(Q^2) = T$이고 $\mathbb{E}(|Q|^3) \le \sqrt{3}\,T\sqrt{T}$이다. $\omega$에서의 값이 $\sqrt{|Q(\omega)|}$와 $|Q(\omega)|\sqrt{|Q(\omega)|}$인 두 확률변수는 값이 유계이므로 분산이 있고, 제곱이 $|Q|$와 $|Q|^3$, 곱이 $Q^2$이다. [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (1)에 의해
$$
\begin{aligned}
T^2 = \mathbb{E}(Q^2)^2 &\le \mathbb{E}(|Q|)\,\mathbb{E}(|Q|^3) \\
&\le \mathbb{E}(|Q|) \cdot \sqrt{3}\,T\sqrt{T}
\end{aligned}
$$
이고, $\sqrt{3}\,T\sqrt{T}$로 나누면 왼쪽 부등식이다. 오른쪽 부등식은 같은 부등식을 $|Q|$와 상수 $1$에 쓴 $\mathbb{E}(|Q|)^2 \le \mathbb{E}(Q^2) = T$이다.

**(2).** $\Omega = \{0, 1\}^T$에 균등 분포를 주고 $\zeta_t(y) = 1 - 2y_t$라 하자. $y$를 $(\zeta_1(y), \dots, \zeta_T(y))$로 보내는 것은 $\Omega$에서 $\{1, -1\}^T$로의 전단사이므로, 공정한 부호의 합의 (5)에 의해 $\zeta_1, \dots, \zeta_T$는 서로 독립인 공정한 부호이다. 평균은 이 공간의 기댓값이다.

$t$를 고정하자. $t$번째 값만 바꾸는 전단사로 $\Omega$의 원소를 둘씩 짝지으면, 한 쌍에서 $\hat{y}_t$는 같은 수 $q \in [0, 1]$이고 손실의 합은 $|q - 0| + |q - 1| = 1$이다. 따라서 $|\hat{y}_t - y_t|$의 평균은 $\tfrac{1}{2}$이고 $\sum_t |\hat{y}_t - y_t|$의 평균은 $\tfrac{T}{2}$이다. 한편 $k = \sum_t y_t$라 하면 $Q(y) = T - 2k$이고
$$
\begin{aligned}
\min\{k,\ T - k\} &= \frac{T}{2} - \frac{|T - 2k|}{2} \\
&= \frac{T}{2} - \frac{|Q(y)|}{2}
\end{aligned}
$$
이다. 빼면 $\operatorname{reg}$의 평균은 $\tfrac{1}{2}\mathbb{E}(|Q|)$이다. [[first-moment-principle|일차 적률 방법]]의 (1)의 (i)에 의해 $\operatorname{reg}(y)$가 평균 이상인 $y$가 있고, (1)을 쓴다.

**(3).** $\{1, -1\}^T$에 균등 분포를 주고 $\zeta_t(\sigma) = \sigma_t$, $Q = \zeta_1 + \cdots + \zeta_T$라 하자. $t$번째 부호만 바꾸는 짝짓기에서 $\hat{w}_t$는 같으므로 $G\sigma_t\hat{w}_t$의 평균은 $0$이다. 또 $\sum_t f_t(u) = GQ(\sigma)u$이고 $u \in K$에서의 최솟값은 $-\tfrac{DG}{2}|Q(\sigma)|$이다. 따라서 왼쪽의 식의 평균은 $\tfrac{DG}{2}\mathbb{E}(|Q|)$이고, (2)처럼 평균 이상인 $\sigma$를 잡는다.
:::

## 예시와 반례

:::example[한 번과 두 번]
$T = 1$이면 $|Q| = 1$이므로 후회의 평균은 $\tfrac{1}{2}$입니다. 정답이 무엇이든 나은 전문가의 손실은 $0$이고, $\hat{y}_1 = \tfrac{1}{2}$이면 두 정답에서 모두 후회가 꼭 $\tfrac{1}{2}$입니다. $T = 2$이면 $|Q|$는 $2, 0, 0, 2$이므로 평균은 $1$이고 후회의 평균은 다시 $\tfrac{1}{2}$입니다. 하한 $\tfrac{1}{2}\sqrt{T/3}$은 각각 약 $0.289$와 $0.408$입니다.
:::

:::example[온라인 경사하강법은 크기가 알맞다]
구간 $[-\tfrac{D}{2}, \tfrac{D}{2}]$의 두 점 사이의 거리는 $D$ 이하이고 $f_t$의 부분기울기의 크기는 $G$입니다. [[online-gradient-descent|온라인 경사하강법]]의 (3)에 의해 후회는 $DG\sqrt{T}$ 이하이고, 여기의 하한은 약 $0.289DG\sqrt{T}$입니다. 볼록함수라는 것만 알아서는 $\sqrt{T}$보다 작은 크기의 한계를 얻을 수 없습니다.
:::

:::counterexample[모든 열에서 후회가 큰 것은 아니다]
(2)는 나쁜 열이 있다는 것이지 모든 열이 나쁘다는 것이 아닙니다. 늘 $1$이라고 예측하는 규칙은 $y = (1, \dots, 1)$에서 후회가 $0$입니다. $T = 2$이고 늘 $\hat{y}_1 = 0$, $\hat{y}_2 = y_1$이라고 예측하는 규칙은 $y = (0, 1)$에서 $1$을 잃고 후회가 $0$, $y = (1, 1)$에서 $1$을 잃고 후회가 $1$입니다.
:::

:::counterexample[강볼록 함수에는 통하지 않는다]
(3)의 함수는 일차함수라 강볼록이 아닙니다. 모든 $f_t$가 $\lambda$-강볼록이면 온라인 경사하강법의 (5)가 $\tfrac{G^2}{2\lambda}(1 + \ln T)$라는 한계를 주므로, $T$가 크면 (3)의 하한과 같은 크기의 하한은 성립할 수 없습니다.
:::

## 확인 질문

:::check[학습기가 예측을 확률로 뽑으면 하한을 피할 수 있습니까?]
두 전문가 문제에서는 피할 수 없습니다. 예측의 규칙의 값 $\hat{y}_t \in [0, 1]$을 $1$이라고 말할 확률로 읽으면 $|\hat{y}_t - y_t|$는 틀릴 확률입니다. (2)는 그런 규칙까지 모두 다룹니다.
:::

:::check[후회의 평균이 규칙에 달려 있지 않은 까닭은 무엇입니까?]
정답이 공정한 동전이면 어떤 예측도 한 번에 평균 $\tfrac{1}{2}$을 잃습니다. 나은 전문가의 손실은 규칙과 무관합니다. 그래서 차이의 평균은 모든 규칙에서 같습니다.
:::
