---
title: 에이다부스트와 훈련 오차
title_en: AdaBoost and its Training Error
aliases: [에이다부스트, 부스팅 알고리즘, 에이다부스트의 훈련 오차, AdaBoost, boosting, training error of AdaBoost]
kind: theorem
field: computer-science
msc: ["68Q32", "68T05", "68W40"]
level: undergrad
summary: 에이다부스트는 앞의 분류기가 틀린 점의 무게를 키우며 약한 분류기를 차례로 모아 무게를 단 투표를 만든다. 회마다 가중 오차가 1/2 보다 γ 이상 작으면 표본에서 틀리는 점의 비율은 회수에 대하여 지수적으로 줄고, ln n/(2γ²) 회를 넘기면 표본의 점 n 개를 모두 맞춘다.
requires: [supervised-learning-problem, weak-learnability-and-margins, matrix-game, exponential-function, natural-logarithm, finite-product-of-reals, laws-of-logarithm, laws-of-exponential-function]
proof: full
sources:
  - ref: schapire-advances-in-boosting
    loc: "2 AdaBoost와 3 Underlying theory, 식 (1)–(5), pp. 446–447"
    checked: original
    note: "α 를 정하는 식 (1), 훈련 오차가 정규화 상수의 곱 이하라는 (2), 그 곱의 값과 지수함수로 쓴 상계 (5)가 이 항목의 (1), (3), (4)이다. 무게를 고치는 식과 정규화 상수는 p. 446 의 Figure 1 에 있다. 출처는 부등식의 까닭을 한 문장으로, 등식은 무게의 점화식을 풀면 된다고만 적는다. 여기서는 그 계산을 모두 적었다. 가중 오차가 0 인 경우는 출처의 이 절에 나오지 않는다."
  - ref: hazan-online-convex-optimization
    loc: "11.2.3 AdaBoost, Algorithm 35, p. 186"
    checked: original
    note: "회마다 할 일을 적은 알고리즘이다. 가중 오차가 0 이면 그 분류기를, 1 이면 부호를 바꾼 분류기를 내놓고 멈춘다. 이 항목의 (6)에서 그런 분류기가 없는 경우만 다루는 것이 이에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
표본은 [[supervised-learning-problem|학습 문제와 위험]], 가중 오차 $\operatorname{werr}_s(p, b)$는 [[weak-learnability-and-margins|약한 분류기와 마진]], $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이다. $\exp$는 [[exponential-function|지수함수]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 유한개의 수의 곱 $a_1 \cdots a_T$는 [[finite-product-of-reals|실수의 유한 곱]]의 것이고 $\prod_{t=1}^{T} a_t$로도 쓴다.

$X$가 공집합이 아닌 집합, $n$이 자연수이고 $s = ((x_1, y_1), \dots, (x_n, y_n))$은 라벨의 집합이 $\{1, -1\}$인 표본이라 하자.

**에이다부스트.** $T$가 자연수이고 $b_1, \dots, b_T$가 $X$에서 $\{1, -1\}$로의 함수라 하자. 첫 무게를 모든 $i$에서 $D_1(i) = \frac1n$로 두고, $t = 1, \dots, T$에 대하여 차례로
$$
\begin{aligned}
\varepsilon_t &= \operatorname{werr}_s(D_t, b_t), \\
\alpha_t &= \frac12\ln\frac{1 - \varepsilon_t}{\varepsilon_t}, \\
Z_t &= \sum_{i=1}^{n} D_t(i)\exp(-\alpha_ty_ib_t(x_i)), \\
D_{t+1}(i) &= \frac{D_t(i)\exp(-\alpha_ty_ib_t(x_i))}{Z_t}
\end{aligned}
$$
로 정한다. 모든 $t$에서 $0 < \varepsilon_t < \frac12$이면 $b_1, \dots, b_T$를 $s$에서의 **에이다부스트**(AdaBoost)의 $T$회 **실행**이라 한다. $b_t$는 $D_t$를 보고 골라도 되며, 고르는 방법은 정하지 않는다. 아래의 결론은 모든 실행에서 성립한다. 이때
$$
\gamma_t = \frac12 - \varepsilon_t, \qquad g = \sum_{t=1}^{T} \alpha_tb_t
$$
로 쓴다. $g(x) > 0$이면 $1$, $g(x) \le 0$이면 $-1$을 $x$에서의 값으로 하는 함수 $h_g : X \to \{1, -1\}$이 실행의 **투표 분류기**이다.

$b_1, \dots, b_T$가 에이다부스트의 실행이라 하자. 다음이 성립한다.

1. (한 회) 모든 $D_t(i)$는 양수이고 $D_t \in \operatorname{Mix}_n$이다. $\alpha_t > 0$이고
   $$
   \begin{aligned}
   Z_t &= 2\sqrt{\varepsilon_t(1 - \varepsilon_t)} \\
   &= \sqrt{1 - 4\gamma_t^2} < 1
   \end{aligned}
   $$
   이다. 모든 실수 $a$에서 $\sum_{i=1}^{n} D_t(i)\exp(-ay_ib_t(x_i)) \ge Z_t$이다.
2. (무게의 변화) $b_t(x_i) = y_i$이면 $D_{t+1}(i) = \dfrac{D_t(i)}{2(1 - \varepsilon_t)}$이고, $b_t(x_i) \ne y_i$이면 $D_{t+1}(i) = \dfrac{D_t(i)}{2\varepsilon_t}$이다. 따라서 $\operatorname{werr}_s(D_{t+1}, b_t) = \frac12$이다.
3. (무게를 푼 식) 모든 $i$에서
   $$
   \frac{\exp(-y_ig(x_i))}{n} = D_{T+1}(i)\prod_{t=1}^{T} Z_t
   $$
   이고, 따라서 $\frac1n\sum_{i=1}^{n} \exp(-y_ig(x_i)) = \prod_{t=1}^{T} Z_t$이다.
4. (훈련 오차)
   $$
   \begin{aligned}
   &\frac{|\{i : y_ig(x_i) \le 0\}|}{n} \\
   &\quad \le \prod_{t=1}^{T} \sqrt{1 - 4\gamma_t^2} \\
   &\quad \le \exp\Bigl(-2\sum_{t=1}^{T} \gamma_t^2\Bigr)
   \end{aligned}
   $$
   이다. $h_g(x_i) \ne y_i$이면 $y_ig(x_i) \le 0$이므로, 이것은 $h_g$가 틀리는 번호 $i$의 비율의 상계이기도 하다.
5. (모두 맞출 때까지의 회수) $\gamma > 0$이고 모든 $t$에서 $\gamma_t \ge \gamma$이며 $T > \dfrac{\ln n}{2\gamma^2}$이면, 모든 $i$에서 $y_ig(x_i) > 0$이고 $h_g(x_i) = y_i$이다.
6. (실행의 존재) $\mathcal{B}$가 $X$에서 $\{1, -1\}$로의 함수의 공집합이 아닌 집합이고 $\gamma > 0$이며, 모든 $p \in \operatorname{Mix}_n$에 대하여 $\operatorname{werr}_s(p, b) \le \frac12 - \gamma$인 $b \in \mathcal{B}$가 있다고 하자. $s$의 모든 점을 맞추는 $b \in \mathcal{B}$가 없으면, 모든 자연수 $T$에 대하여 $b_1, \dots, b_T \in \mathcal{B}$이고 모든 $t$에서 $\gamma_t \ge \gamma$인 $T$회 실행이 있다.
:::

:::english
Samples are as in the entry on the learning problem and risk. The weighted error $\operatorname{werr}_s(p, b)$ is as in the entry on weak classifiers and margins, $\operatorname{Mix}_n$ as in the entry on matrix games, and $\exp$, $\ln$ are the exponential function and the natural logarithm. The product $a_1 \cdots a_T$ of finitely many numbers is also written $\prod_{t=1}^{T} a_t$.

Let $X$ be a nonempty set, $n$ a natural number and $s = ((x_1, y_1), \dots, (x_n, y_n))$ a sample with labels in $\{1, -1\}$.

**AdaBoost.** Let $T$ be a natural number and $b_1, \dots, b_T$ functions from $X$ to $\{1, -1\}$. Put $D_1(i) = \frac1n$ for all $i$ and, successively for $t = 1, \dots, T$,
$$
\begin{aligned}
\varepsilon_t &= \operatorname{werr}_s(D_t, b_t), \\
\alpha_t &= \frac12\ln\frac{1 - \varepsilon_t}{\varepsilon_t}, \\
Z_t &= \sum_{i=1}^{n} D_t(i)\exp(-\alpha_ty_ib_t(x_i)), \\
D_{t+1}(i) &= \frac{D_t(i)\exp(-\alpha_ty_ib_t(x_i))}{Z_t}.
\end{aligned}
$$
If $0 < \varepsilon_t < \frac12$ for all $t$, then $b_1, \dots, b_T$ is called a **run** of $T$ rounds of **AdaBoost** on $s$. The function $b_t$ may be chosen after seeing $D_t$, and the way of choosing is left open; the conclusions below hold for all runs. Write
$$
\gamma_t = \frac12 - \varepsilon_t, \qquad g = \sum_{t=1}^{T} \alpha_tb_t.
$$
The function $h_g : X \to \{1, -1\}$ with value $1$ at $x$ if $g(x) > 0$ and $-1$ if $g(x) \le 0$ is the **voting classifier** of the run.

Let $b_1, \dots, b_T$ be a run of AdaBoost. The following hold.

1. (One round) All $D_t(i)$ are positive and $D_t \in \operatorname{Mix}_n$. Moreover $\alpha_t > 0$ and
   $$
   \begin{aligned}
   Z_t &= 2\sqrt{\varepsilon_t(1 - \varepsilon_t)} \\
   &= \sqrt{1 - 4\gamma_t^2} < 1.
   \end{aligned}
   $$
   For every real $a$, $\sum_{i=1}^{n} D_t(i)\exp(-ay_ib_t(x_i)) \ge Z_t$.
2. (Change of the weights) If $b_t(x_i) = y_i$ then $D_{t+1}(i) = \dfrac{D_t(i)}{2(1 - \varepsilon_t)}$, and if $b_t(x_i) \ne y_i$ then $D_{t+1}(i) = \dfrac{D_t(i)}{2\varepsilon_t}$. Hence $\operatorname{werr}_s(D_{t+1}, b_t) = \frac12$.
3. (Unravelled weights) For all $i$,
   $$
   \frac{\exp(-y_ig(x_i))}{n} = D_{T+1}(i)\prod_{t=1}^{T} Z_t,
   $$
   and hence $\frac1n\sum_{i=1}^{n} \exp(-y_ig(x_i)) = \prod_{t=1}^{T} Z_t$.
4. (Training error)
   $$
   \begin{aligned}
   &\frac{|\{i : y_ig(x_i) \le 0\}|}{n} \\
   &\quad \le \prod_{t=1}^{T} \sqrt{1 - 4\gamma_t^2} \\
   &\quad \le \exp\Bigl(-2\sum_{t=1}^{T} \gamma_t^2\Bigr).
   \end{aligned}
   $$
   Since $h_g(x_i) \ne y_i$ implies $y_ig(x_i) \le 0$, this also bounds the fraction of indices $i$ at which $h_g$ is wrong.
5. (Rounds until all points are correct) If $\gamma > 0$, $\gamma_t \ge \gamma$ for all $t$ and $T > \dfrac{\ln n}{2\gamma^2}$, then $y_ig(x_i) > 0$ and $h_g(x_i) = y_i$ for all $i$.
6. (Existence of runs) Let $\mathcal{B}$ be a nonempty set of functions from $X$ to $\{1, -1\}$ and $\gamma > 0$, and suppose that for every $p \in \operatorname{Mix}_n$ there is $b \in \mathcal{B}$ with $\operatorname{werr}_s(p, b) \le \frac12 - \gamma$. If no $b \in \mathcal{B}$ is correct on all points of $s$, then for every natural number $T$ there is a run of $T$ rounds with $b_1, \dots, b_T \in \mathcal{B}$ and $\gamma_t \ge \gamma$ for all $t$.
:::

## 직관

[[weak-learnability-and-margins|약한 분류기와 마진]]은 약한 분류기를 섞으면 표본을 모두 맞출 수 있다고 말하지만, 섞는 방법을 찾아 주지는 않습니다. 에이다부스트는 그 방법을 한 단계씩 만들어 갑니다. 회마다 점들에 무게를 주고, 그 무게에서 반보다 나은 분류기를 하나 받습니다. 그다음 틀린 점의 무게를 키우고 맞은 점의 무게를 줄입니다. (2)를 보면 새 무게에서 방금 쓴 분류기의 가중 오차는 꼭 $\frac12$입니다. 그래서 다음 회에는 방금 쓴 것과 다른 분류기를 받게 됩니다.

증명의 중심은 지수함수의 합입니다. 틀린 점에서 $\exp(-y_ig(x_i))$는 $1$ 이상입니다. 그러므로 이 값들의 평균은 틀린 비율보다 작지 않습니다. 한 회를 지날 때마다 이 평균에는 $Z_t$가 곱해지고, $Z_t$는 $1$보다 작습니다. $\alpha_t$는 $Z_t$가 가장 작아지도록 고른 값입니다.

$n$개의 점 가운데 틀린 비율은 $0$이거나 $\frac1n$ 이상입니다. 그래서 상계가 $\frac1n$ 아래로 내려가는 순간 틀린 점이 하나도 남지 않습니다.

## 증명

:::idea
$y_ib_t(x_i)$가 $1$ 또는 $-1$이므로 $Z_t$는 두 항의 합이 되고, $\alpha_t$에서 산술·기하평균 부등식의 등호가 성립한다. 무게의 점화식을 풀면 지수함수의 평균이 $Z_t$들의 곱이 된다.
:::

:::hint
맞은 점들의 무게의 합은 $1 - \varepsilon_t$, 틀린 점들의 무게의 합은 $\varepsilon_t$입니다. $\exp(\alpha_t)$를 $\varepsilon_t$로 나타내 보십시오.
:::

:::hint
$D_{T+1}(i)$를 $D_T(i)$, $D_{T-1}(i)$, …로 거슬러 올라가며 쓰면 지수들이 $g$로 모입니다.
:::

:::hint
$t \le 0$이면 $\exp(-t) \ge 1$입니다. (4)의 둘째 부등식에는 $1 + x \le \exp(x)$를 쓰십시오.
:::

:::proof
**(1)의 증명.** $D_1$의 값은 양수이고 합이 $1$이다. $D_t$의 값이 양수이고 합이 $1$이라 하자. $\exp$의 값은 양수이므로 $Z_t > 0$이고 $D_{t+1}$의 값도 양수이며, $Z_t$의 정의에 의해 합은 $1$이다. 따라서 모든 $t$에서 첫째 문장이 성립한다.

$\varepsilon_t < \frac12$이므로 $\frac{1 - \varepsilon_t}{\varepsilon_t} > 1$이고 $\alpha_t > 0$이다. 실수 $a$에 대하여 $r = \exp(a)$로 두면, 맞은 점들의 무게의 합이 $1 - \varepsilon_t$이고 틀린 점들의 무게의 합이 $\varepsilon_t$이므로
$$
\begin{aligned}
&\sum_{i=1}^{n} D_t(i)\exp(-ay_ib_t(x_i)) \\
&\quad = \frac{1 - \varepsilon_t}{r} + \varepsilon_tr \\
&\quad = \Bigl(\sqrt{\frac{1 - \varepsilon_t}{r}} - \sqrt{\varepsilon_tr}\Bigr)^2 \\
&\qquad + 2\sqrt{\varepsilon_t(1 - \varepsilon_t)}
\end{aligned}
$$
이다. 따라서 이 합은 $2\sqrt{\varepsilon_t(1 - \varepsilon_t)}$ 이상이다. [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 $\exp(\alpha_t) = \sqrt{(1 - \varepsilon_t)/\varepsilon_t}$이고, $r = \exp(\alpha_t)$이면 $\varepsilon_tr^2 = 1 - \varepsilon_t$이므로 괄호 안이 $0$이다. 곧 $Z_t = 2\sqrt{\varepsilon_t(1 - \varepsilon_t)}$이다. 이것이 첫째 등식과 마지막 문장이다. $4\varepsilon_t(1 - \varepsilon_t) = (1 - 2\gamma_t)(1 + 2\gamma_t) = 1 - 4\gamma_t^2$이고 $\gamma_t > 0$이므로 나머지도 나온다.

**(2)의 증명.** $b_t(x_i) = y_i$이면 $\exp(-\alpha_t) = \sqrt{\varepsilon_t/(1 - \varepsilon_t)}$이므로 (1)에 의해
$$
\begin{aligned}
\frac{D_{t+1}(i)}{D_t(i)} &= \sqrt{\frac{\varepsilon_t}{1 - \varepsilon_t}} \cdot \frac{1}{2\sqrt{\varepsilon_t(1 - \varepsilon_t)}} \\
&= \frac{1}{2(1 - \varepsilon_t)}
\end{aligned}
$$
이다. $b_t(x_i) \ne y_i$이면 같은 계산에서 $\varepsilon_t$와 $1 - \varepsilon_t$가 자리를 바꾸어 $\frac{1}{2\varepsilon_t}$을 얻는다. 틀린 점들에 걸쳐 더하면 $\operatorname{werr}_s(D_{t+1}, b_t) = \frac{\varepsilon_t}{2\varepsilon_t} = \frac12$이다.

**(3)의 증명.** $0 \le k \le T$인 정수 $k$에 대하여
$$
\begin{aligned}
&D_{k+1}(i)\prod_{t=1}^{k} Z_t \\
&\quad = \frac1n\exp\Bigl(-y_i\sum_{t=1}^{k} \alpha_tb_t(x_i)\Bigr)
\end{aligned}
$$
임을 귀납법으로 보인다. $k = 0$이면 두 쪽이 모두 $\frac1n$이다. $k - 1$에서 성립하면 $D_{k+1}(i)Z_k = D_k(i)\exp(-\alpha_ky_ib_k(x_i))$와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $k$에서도 성립한다. $k = T$인 경우가 첫째 식이다. $D_{T+1}$의 값의 합이 $1$이므로 $i$에 걸쳐 더하면 둘째 식을 얻는다.

**(4)의 증명.** $y_ig(x_i) \le 0$이면 $\exp(-y_ig(x_i)) \ge 1$이고, 다른 $i$에서도 이 값은 양수이다. 따라서 왼쪽은 $\frac1n\sum_{i=1}^{n} \exp(-y_ig(x_i))$ 이하이고, 이것은 (3)과 (1)에 의해 $\prod_{t=1}^{T} \sqrt{1 - 4\gamma_t^2}$이다. 지수함수의 덧셈 법칙의 (4)에 의해 $1 - 4\gamma_t^2 \le \exp(-4\gamma_t^2)$이므로 $\sqrt{1 - 4\gamma_t^2} \le \exp(-2\gamma_t^2)$이다. 양수인 이 부등식들을 곱하면 둘째 부등식이 나온다.

$h_g(x_i) \ne y_i$라 하자. $y_i = 1$이면 $h_g(x_i) = -1$이므로 $g(x_i) \le 0$이고, $y_i = -1$이면 $h_g(x_i) = 1$이므로 $g(x_i) > 0$이다. 어느 경우에나 $y_ig(x_i) \le 0$이다.

**(5)의 증명.** (4)의 오른쪽은 $\exp(-2T\gamma^2)$ 이하이고, $2T\gamma^2 > \ln n$이므로 이것은 $\frac1n$보다 작다. 따라서 $y_ig(x_i) \le 0$인 $i$의 개수는 $1$보다 작은 정수이므로 $0$이다. 그러면 (4)의 마지막 문장에 의해 모든 $i$에서 $h_g(x_i) = y_i$이다.

**(6)의 증명.** $T$에 관한 귀납법을 쓴다. $T \ge 1$이고, $T \ge 2$이면 조건을 만족하는 $T - 1$회 실행 $b_1, \dots, b_{T-1}$이 있다고 하자. 그것으로 정해지는 무게 $D_T$는($T = 1$이면 $D_1$은) 값이 모두 양수인 $\operatorname{Mix}_n$의 원소이다. 가정에 의해 $\operatorname{werr}_s(D_T, b_T) \le \frac12 - \gamma$인 $b_T \in \mathcal{B}$가 있다. $b_T$는 $s$의 점 가운데 하나 이상을 틀리고 $D_T$의 값은 모두 양수이므로 $\varepsilon_T > 0$이다. 또 $\varepsilon_T \le \frac12 - \gamma < \frac12$이다. 따라서 $b_1, \dots, b_T$는 조건을 만족하는 $T$회 실행이다.
:::

## 예시와 반례

:::example[세 회의 실행]
$n = 3$이고 라벨은 모두 $1$이며, $b_t$는 $x_t$에서만 $-1$이라 합시다. 무게는 다음과 같이 변합니다.

- $D_1 = (\frac13, \frac13, \frac13)$이고 $\varepsilon_1 = \frac13$, $\alpha_1 = \frac12\ln 2$입니다.
- $D_2 = (\frac12, \frac14, \frac14)$이고 $\varepsilon_2 = \frac14$, $\alpha_2 = \frac12\ln 3$입니다.
- $D_3 = (\frac13, \frac12, \frac16)$이고 $\varepsilon_3 = \frac16$, $\alpha_3 = \frac12\ln 5$입니다.

두 회까지의 합은 $x_2$에서 $\frac12\ln\frac23 < 0$이므로 한 점을 틀립니다. 세 회의 합 $g$는 $x_1, x_2, x_3$에서 $\frac12\ln\frac{15}{2}$, $\frac12\ln\frac{10}{3}$, $\frac12\ln\frac65$이고 모두 양수입니다.
:::

:::example[상계와 견주기]
위의 예에서 두 회 뒤의 틀린 비율은 $\frac13$이고 (4)의 첫째 상계는 $\sqrt{\frac89}\sqrt{\frac34} \approx 0.816$입니다. 세 회 뒤의 상계는 약 $0.609$이지만 실제로 틀린 점은 없습니다. 훈련 오차는 상계보다 먼저 $0$이 될 수 있습니다.
:::

:::counterexample[점점 나빠지는 분류기]
모든 $t$에서 $\varepsilon_t < \frac12$라는 것만으로는 (4)의 둘째 상계가 $0$에 가까워진다고 말할 수 없습니다. $\gamma_t = 2^{-t-1}$이면 $\sum_{t=1}^{T} \gamma_t^2$은 모든 $T$에서 $\frac14\sum_{t=1}^{\infty} 4^{-t} = \frac{1}{12}$보다 작으므로 이 상계는 늘 $\exp(-\frac16) \approx 0.846$보다 큽니다. 모든 회에 통하는 $\gamma > 0$이 있어야 (5)를 쓸 수 있습니다.
:::

## 확인 질문

:::check[모든 회에서 가중 오차가 0.4 이하이고 점이 1000 개이면 몇 회 만에 표본을 모두 맞춘다고 말할 수 있는가?]
$\gamma = 0.1$이므로 $T > \dfrac{\ln 1000}{0.02} \approx 345.4$이면 됩니다. 곧 $346$회입니다.
:::

:::check[방금 고른 분류기를 바로 다음 회에 다시 고를 수 있는가?]
고를 수 없습니다. (2)에 의해 $\operatorname{werr}_s(D_{t+1}, b_t) = \frac12$인데, 실행은 $\varepsilon_{t+1} < \frac12$를 요구합니다. 그다음 회부터는 다시 고를 수도 있습니다.
:::
