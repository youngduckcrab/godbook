---
title: 지수 가중 알고리즘
title_en: The Exponential Weights Algorithm
aliases: [헤지 알고리즘, 가중 다수결, 전문가 조언 문제, Hedge algorithm, exponential weights, weighted majority, prediction with expert advice]
kind: theorem
field: optimization
msc: ["68Q32", "68W27", "91A20"]
level: undergrad
summary: 여러 전문가에게 확률을 나누어 걸고, 손실이 큰 전문가의 무게를 지수함수로 줄여 가는 규칙의 누적 손실을 가장 나은 전문가의 것과 비교한다. 손실이 어떻게 주어지든 그 차이는 시행 횟수와 전문가의 수의 로그의 곱의 제곱근에 비례하는 수 이하이다. 확률을 쓰지 않는 가중 다수결은 가장 나은 전문가의 두 배를 조금 넘게까지만 틀린다.
requires: [online-classification-and-halving, hoeffding-inequality, expectation, linearity-of-expectation, exponential-function, laws-of-exponential-function, natural-logarithm, laws-of-logarithm, derivative-and-monotonicity, derivative-rules, sum-over-a-finite-set, maximum-of-finite-set, telescoping-sum, square-root-exists, recursion-theorem]
proof: full
sources:
  - ref: hazan-online-convex-optimization
    loc: "1.3 Learning from Expert Advice, 1.3.1 The weighted majority algorithm, Lemma 1.3 과 증명 pp.10–11, 1.3.3 Hedge, Algorithm 1, Theorem 1.5 pp.12–14; 1.5 Exercises, 2 (a) p.16; 5 장의 첫머리 p.69"
    checked: original
    note: "규칙과, 무게의 합을 위아래로 누르는 증명의 틀이 같다. Theorem 1.5 는 음이 아닌 손실에 대하여 둘째 항이 손실의 제곱의 평균에 η 를 곱한 것인 한계이고, (1)은 손실이 [0, 1]에 들 때 회프딩 보조정리를 써서 ηT/8 로 적은 것이다. (3)은 Lemma 1.3 이다. 출처는 η 가 1/2 보다 작다고 하고 로그의 어림을 테일러 급수에서 얻으며, 여기서는 도함수의 부호에서 얻는다. 손실이 [0, B]에 드는 경우를 묻는 확인 질문은 연습문제 2 (a)와 같은 대상이다. 반례 '가장 나은 전문가만 따라가기'는 누적 손실의 최소점을 따르는 방법이 번갈아 바뀌는 손실에서 실패하는 p.69 의 예와 같은 발상이다. p.10 의 The doubling trick 은 미리 모르는 수를 어림하며 두 배씩 키우는 방법이다."
  - ref: slivkins-multi-armed-bandits
    loc: "5.2절 Algorithm 5.1, Theorem 5.9 (pp.63–64); 5.3절 Hedge Algorithm, Algorithm 5.2, Theorem 5.14 와 식 (5.12) (pp.64–67)"
    checked: original
    note: "(3)은 Theorem 5.9 와 같은 알고리즘에 대한 한계이고, 출처의 첫 항의 계수는 2/(1 − ε) 이다. Algorithm 5.2 는 무게에 1 − ε 을 손실만큼 거듭제곱한 것을 곱한다. 이것은 exp(−η) = 1 − ε 으로 둔 지수 가중 알고리즘이다. 식 (5.12)의 한계의 상수는 2 이고 (2)의 상수는 1/√2 이다."
  - ref: liang-statistical-learning-theory
    loc: "5.4절 Follow the leader (FTL), Example 29 (p.152)"
    checked: original
    note: "반례 '가장 나은 전문가만 따라가기'는 첫 손실만 절반이고 그 뒤 부호가 번갈아 바뀌는 일차함수에서 같은 방법이 실패하는 이 예와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$K$와 $T$는 자연수이고 $\eta > 0$은 실수이다. $\exp$는 [[exponential-function|지수함수]], $\ln$은 [[natural-logarithm|자연로그]]이다.

**손실과 무게.** $1 \le t \le T$인 $t$와 $1 \le i \le K$인 $i$마다 실수 $\ell_t(i) \in [0, 1]$이 주어져 있다고 하자. $i$를 **전문가**(expert), $\ell_t(i)$를 시각 $t$의 $i$의 **손실**이라 하고, $L_t(i) = \sum_{r=1}^{t} \ell_r(i)$, $L_0(i) = 0$이라 하자. 이때
$$
p_t(i) = \frac{\exp(-\eta L_{t-1}(i))}{\sum_{j=1}^{K} \exp(-\eta L_{t-1}(j))}
$$
로 정한 $p_1, \dots, p_T$를 $\eta$의 **지수 가중 알고리즘**(exponential weights algorithm)의 분포라 한다. $p_t(i) > 0$이고 $\sum_i p_t(i) = 1$이며, $p_t$는 시각 $t$보다 앞의 손실만으로 정해진다. $\langle p_t, \ell_t \rangle = \sum_{i=1}^{K} p_t(i)\ell_t(i)$로 쓴다.

다음이 성립한다.

1. (후회의 한계)
   $$
   \begin{aligned}
   \sum_{t=1}^{T} \langle p_t, \ell_t \rangle &\le \min_{1 \le i \le K} L_T(i) \\
   &\quad + \frac{\ln K}{\eta} + \frac{\eta T}{8}
   \end{aligned}
   $$
   이다.
2. (알맞은 $\eta$) $K \ge 2$이고 $\eta = \sqrt{8\ln K/T}$이면
   $$
   \begin{aligned}
   &\sum_{t=1}^{T} \langle p_t, \ell_t \rangle - \min_{1 \le i \le K} L_T(i) \\
   &\quad \le \sqrt{\frac{T\ln K}{2}}
   \end{aligned}
   $$
   이다. $K = 1$이면 모든 $\eta > 0$에서 왼쪽은 $0$이다.
3. (가중 다수결) $0 < \eta \le \tfrac{1}{2}$이라 하고, $1 \le t \le T$마다 전문가의 예측 $a_t(1), \dots, a_t(K) \in \{0, 1\}$과 정답 $y_t \in \{0, 1\}$이 주어져 있다고 하자. 시각 $t$보다 앞에서 $i$가 틀린 횟수, 곧 $r < t$이고 $a_r(i) \ne y_r$인 $r$의 개수를 $m_t(i)$라 하고 $w_t(i) = (1 - \eta)^{m_t(i)}$이라 하자. $a_t(i) = 1$인 $i$의 $w_t(i)$의 합이 $a_t(i) = 0$인 $i$의 $w_t(i)$의 합 이상이면 $\hat{y}_t = 1$, 아니면 $\hat{y}_t = 0$으로 예측한다. $\hat{y}_t \ne y_t$인 $t$의 개수를 $M$, $a_t(i) \ne y_t$인 $t$의 개수를 $M_i$라 하면 모든 $i$에서
   $$
   M \le 2(1 + \eta)M_i + \frac{2\ln K}{\eta}
   $$
   이다.
:::

:::english
Let $K$ and $T$ be natural numbers and $\eta > 0$ a real number.

**Losses and weights.** Suppose a real number $\ell_t(i) \in [0, 1]$ is given for every $t$ with $1 \le t \le T$ and every $i$ with $1 \le i \le K$. We call $i$ an *expert* and $\ell_t(i)$ the *loss* of $i$ at time $t$, and put $L_t(i) = \sum_{r=1}^{t} \ell_r(i)$, $L_0(i) = 0$. The
$$
p_t(i) = \frac{\exp(-\eta L_{t-1}(i))}{\sum_{j=1}^{K} \exp(-\eta L_{t-1}(j))}
$$
are the distributions of the *exponential weights algorithm* with parameter $\eta$. We have $p_t(i) > 0$ and $\sum_i p_t(i) = 1$, and $p_t$ depends only on the losses before time $t$. Write $\langle p_t, \ell_t \rangle = \sum_{i=1}^{K} p_t(i)\ell_t(i)$.

The following hold.

1. (Regret bound)
   $$
   \begin{aligned}
   \sum_{t=1}^{T} \langle p_t, \ell_t \rangle &\le \min_{1 \le i \le K} L_T(i) \\
   &\quad + \frac{\ln K}{\eta} + \frac{\eta T}{8}.
   \end{aligned}
   $$
2. (A suitable $\eta$) If $K \ge 2$ and $\eta = \sqrt{8\ln K/T}$, then
   $$
   \begin{aligned}
   &\sum_{t=1}^{T} \langle p_t, \ell_t \rangle - \min_{1 \le i \le K} L_T(i) \\
   &\quad \le \sqrt{\frac{T\ln K}{2}}.
   \end{aligned}
   $$
   If $K = 1$, the left side is $0$ for every $\eta > 0$.
3. (Weighted majority) Let $0 < \eta \le \tfrac{1}{2}$, and suppose that for $1 \le t \le T$ predictions $a_t(1), \dots, a_t(K) \in \{0, 1\}$ of the experts and a correct answer $y_t \in \{0, 1\}$ are given. Let $m_t(i)$ be the number of mistakes of $i$ before time $t$, that is, the number of $r < t$ with $a_r(i) \ne y_r$, and let $w_t(i) = (1 - \eta)^{m_t(i)}$. Predict $\hat{y}_t = 1$ if the sum of $w_t(i)$ over the $i$ with $a_t(i) = 1$ is at least the sum over the $i$ with $a_t(i) = 0$, and $\hat{y}_t = 0$ otherwise. If $M$ is the number of $t$ with $\hat{y}_t \ne y_t$ and $M_i$ is the number of $t$ with $a_t(i) \ne y_t$, then for every $i$
   $$
   M \le 2(1 + \eta)M_i + \frac{2\ln K}{\eta}.
   $$
:::

## 직관

날마다 비가 올지를 전문가 $K$명에게 묻습니다. 누가 믿을 만한지는 모릅니다. 늘 맞히는 사람이 있다는 보장도 없습니다. 그래도 한 철이 끝났을 때 "가장 잘 맞힌 사람만 처음부터 따랐더라면" 하는 후회를 작게 만들 수 있을까요?

반씩 줄이기는 한 번 틀린 전문가를 내쫓았습니다. 모두가 가끔 틀리는 세상에서는 곧 아무도 남지 않습니다. 그래서 내쫓는 대신 믿음을 조금 깎습니다. 손실이 $\ell$이면 무게에 $\exp(-\eta\ell)$을 곱합니다. 자주 틀리는 사람의 몫은 빠르게 사라지고, 어쩌다 틀린 사람의 몫은 다른 사람들이 더 틀리는 동안 다시 커집니다.

$\eta$는 얼마나 빨리 마음을 바꾸는지를 정합니다. 너무 작으면 좋은 전문가를 알아보는 데 오래 걸리고, 그 값이 $\ln K/\eta$입니다. 너무 크면 우연한 손실에 휘둘리고, 그 값이 $\eta T/8$입니다. 두 값을 같게 맞추면 후회는 $\sqrt{T}$쯤입니다. 하루 평균으로 나누면 $0$으로 갑니다. 전문가의 수는 로그로만 들어가므로 백만 명에게 물어도 비용은 크지 않습니다.

손실에는 아무 가정이 없습니다. $p_t$를 보고 난 뒤에 심술궂게 정한 손실이어도 부등식은 그대로입니다. 다만 (1)은 확률을 나누어 걸 수 있을 때의 것입니다. 한쪽을 딱 골라야 하면 (3)처럼 두 배쯤을 각오해야 합니다.

## 증명

:::idea
무게의 합 $W_t = \sum_i \exp(-\eta L_t(i))$를 본다. 가장 나은 전문가 한 사람의 무게 이상이고, 한 걸음마다 알고리즘의 손실만큼 줄어든다. 한 걸음에 줄어드는 비율은 확률변수 하나의 지수 적률이므로 회프딩 보조정리로 누른다.
:::

:::hint
$W_t/W_{t-1} = \sum_i p_t(i)\exp(-\eta\ell_t(i))$입니다. $\ell_t$를 분포 $p_t$의 확률변수로 보고 평균을 빼 봅시다.
:::

:::hint
(3)에서는 틀린 시각마다 무게의 합이 $1 - \tfrac{\eta}{2}$배 이하가 됩니다. 로그를 취한 뒤 $\ln(1 - \eta) \ge -\eta - \eta^2$을 씁니다.
:::

:::proof
**(1).** $0 \le t \le T$에서 $W_t = \sum_{i=1}^{K} \exp(-\eta L_t(i))$라 하면 $W_0 = K$이다. $1 \le t \le T$이면 $L_t(i) = L_{t-1}(i) + \ell_t(i)$이므로
$$
\frac{W_t}{W_{t-1}} = \sum_{i=1}^{K} p_t(i)\exp(-\eta\ell_t(i))
$$
이다. $\{1, \dots, K\}$에 확률 질량 함수 $p_t$를 준 이산 확률공간에서 $\beta = \langle p_t, \ell_t \rangle$라 하고 $i$에서의 값이 $\ell_t(i) - \beta$인 확률변수를 $Q$라 하자. $\mathbb{E}(Q) = 0$이고 $-\beta \le Q \le 1 - \beta$이며 이 구간의 길이는 $1$이다. [[hoeffding-inequality|회프딩 부등식]]의 (1)에 $s = -\eta$를 넣으면 $\mathbb{E}(\exp(-\eta Q)) \le \exp(\eta^2/8)$이고, 따라서
$$
\begin{aligned}
\frac{W_t}{W_{t-1}} &= \exp(-\eta\beta)\,\mathbb{E}(\exp(-\eta Q)) \\
&\le \exp\Bigl(-\eta\langle p_t, \ell_t \rangle + \frac{\eta^2}{8}\Bigr)
\end{aligned}
$$
이다. 로그를 취해 $t = 1, \dots, T$에서 더하면([[telescoping-sum|망원 합]])
$$
\begin{aligned}
&\ln W_T - \ln K \\
&\quad \le -\eta\sum_{t=1}^{T} \langle p_t, \ell_t \rangle + \frac{\eta^2T}{8}
\end{aligned}
$$
이다. 한편 모든 $i$에서 $W_T \ge \exp(-\eta L_T(i))$이므로 $\ln W_T \ge -\eta L_T(i)$이다. 둘을 합치고 $\eta$로 나누면 모든 $i$에서 (1)의 부등식이 성립한다.

**(2).** $K \ge 2$이면 $\ln K > 0$이므로 $\eta > 0$이고
$$
\begin{aligned}
\frac{\ln K}{\eta} &= \sqrt{\frac{T\ln K}{8}}, \\
\frac{\eta T}{8} &= \sqrt{\frac{T\ln K}{8}}
\end{aligned}
$$
이다. 둘의 합은 $2\sqrt{T\ln K/8} = \sqrt{T\ln K/2}$이다. $K = 1$이면 $p_t(1) = 1$이므로 왼쪽은 $L_T(1) - L_T(1) = 0$이다.

**(3).** $w_{T+1}(i) = (1 - \eta)^{M_i}$라 하고 $1 \le t \le T + 1$에서 $\Phi_t = \sum_{i=1}^{K} w_t(i)$라 하자. $\Phi_1 = K$이다. $w_{t+1}(i)$는 $i$가 시각 $t$에 틀리면 $(1 - \eta)w_t(i)$, 맞으면 $w_t(i)$이므로 $\Phi_{t+1} \le \Phi_t$이다. $\hat{y}_t \ne y_t$이면 시각 $t$에 틀린 전문가의 무게의 합을 $\Psi$라 할 때 예측의 규칙에 의해 $\Psi \ge \tfrac{1}{2}\Phi_t$이므로
$$
\begin{aligned}
\Phi_{t+1} &= \Phi_t - \eta\Psi \\
&\le \Bigl(1 - \frac{\eta}{2}\Bigr)\Phi_t
\end{aligned}
$$
이다. 따라서 모든 $i$에서
$$
\begin{aligned}
(1 - \eta)^{M_i} &\le \Phi_{T+1} \\
&\le K\Bigl(1 - \frac{\eta}{2}\Bigr)^M
\end{aligned}
$$
이고, 로그를 취하면 $M_i\ln(1 - \eta) \le \ln K + M\ln(1 - \tfrac{\eta}{2})$이다.

자연로그의 (6)에 의해 $\ln(1 - \tfrac{\eta}{2}) \le -\tfrac{\eta}{2}$이다. 또 $0 \le x < 1$에서 $g(x) = \ln(1 - x) + x + x^2$이라 하면 $g(0) = 0$이고
$$
\begin{aligned}
g'(x) &= -\frac{1}{1 - x} + 1 + 2x \\
&= \frac{x(1 - 2x)}{1 - x}
\end{aligned}
$$
이다. $0 \le x \le \tfrac{1}{2}$이면 $g'(x) \ge 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $g(\eta) \ge 0$, 곧 $\ln(1 - \eta) \ge -\eta - \eta^2$이다. 두 어림을 넣으면
$$
-M_i(\eta + \eta^2) \le \ln K - \frac{\eta}{2}M
$$
이고, $M$에 대하여 정리하면 (3)이다.
:::

## 예시와 반례

:::example[수를 넣어 보기]
전문가가 $K = 10$명이고 $T = 1000$일이라 합시다. (2)의 오른쪽은 $\sqrt{1000 \cdot \ln 10/2} \approx 33.9$입니다. 하루 평균으로는 가장 나은 전문가보다 $0.034$쯤만 더 잃습니다. 전문가를 백만 명으로 늘려도 오른쪽은 약 $83.1$입니다.
:::

:::example[한 번만 걸면]
$T = 1$이면 $p_1$은 모든 전문가에게 $1/K$씩 거는 분포입니다. $K = 2$이고 손실이 $0$과 $1$이면 (2)의 왼쪽은 $\tfrac{1}{2}$이고 오른쪽은 $\sqrt{\ln 2/2} \approx 0.589$입니다.
:::

:::counterexample[가장 나은 전문가만 따라가기]
지금까지 누적 손실이 가장 작은 전문가에게 모두 걸면 어떨까요? 전문가가 둘이고 누적 손실이 같으면 첫째를 고른다고 합시다. 손실을 첫날 $(\tfrac{1}{2}, 0)$, 둘째 날 $(0, 1)$, 셋째 날 $(1, 0)$, 그다음부터 $(0, 1)$과 $(1, 0)$을 번갈아 줍니다. 둘째 날부터 날마다 그날 손실이 $1$인 전문가를 따르게 되어 $T$일 동안 $T - \tfrac{1}{2}$을 잃습니다. 두 전문가의 누적 손실은 모두 $\tfrac{T}{2}$를 넘지 않습니다. 확률을 나누어 거는 까닭이 여기에 있습니다.
:::

:::example[두 배를 줄일 수 없다]
늘 $0$이라고 하는 전문가와 늘 $1$이라고 하는 전문가가 있다고 합시다. 확률을 쓰지 않는 어떤 예측 방법도 [[online-classification-and-halving|온라인 분류와 반씩 줄이기]]의 (4)에 의해 $T$번 모두 틀리게 할 수 있고, 그때 나은 전문가는 많아야 $T/2$번 틀립니다. (3)에서 $M_i$에 곱한 $2(1 + \eta)$를 $2$보다 작은 상수로 바꾸면, $T$가 클 때 거짓이 됩니다.
:::

## 확인 질문

:::check[손실이 $[0, 1]$이 아니라 $[0, B]$에 들면 어떻게 합니까?]
손실을 $B$로 나누어 알고리즘을 돌리고 결과에 $B$를 곱합니다. 후회의 한계는 $B\sqrt{T\ln K/2}$가 됩니다.
:::

:::check[$T$를 미리 모르면 (2)를 쓸 수 있습니까?]
그대로는 쓸 수 없습니다. $\eta$의 식에 $T$가 들어 있습니다. (1)은 $\eta$만 정하면 모든 $T$에서 성립하지만, $\eta$를 고정하면 $\eta T/8$이 $T$에 비례해 커집니다.
:::
