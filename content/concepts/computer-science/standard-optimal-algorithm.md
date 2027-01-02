---
title: 표준 최적 알고리즘
title_en: The Standard Optimal Algorithm
aliases: [리틀스톤의 정리, 온라인 학습의 최적 실수 한계, SOA, Littlestone's theorem, optimal deterministic mistake bound]
kind: theorem
field: computer-science
msc: ["68Q32", "68T05"]
level: undergrad
summary: 두 답 가운데 남는 가설류의 리틀스톤 차원이 큰 쪽으로 예측하는 온라인 학습기를 정의한다. 이 학습기는 가설류로 실현되는 모든 열에서 리틀스톤 차원보다 많이 틀리지 않고, 어떤 학습기도 그보다 적게 틀린다고 보장할 수 없다. 리틀스톤 차원이 무한하면 틀린 횟수의 한계를 보장하는 학습기가 없다.
requires: [littlestone-dimension, online-classification-and-halving, supervised-learning-problem, maximum-of-finite-set, mathematical-induction]
proof: full
sources:
  - ref: filmus-randomized-littlestone-dimension
    loc: "3.1 Combinatorial Characterizations p.11, Theorem 4.1 p.16"
    checked: original
    note: "(3)이 Theorem 4.1 이다. 출처는 그 정리를 원래 논문에 미루고, 증명의 두 방향은 3.1 절에 말로 적혀 있다. 출처의 규칙은 차원이 작아지는 쪽의 반대를 예측한다는 것으로, 둘 다 작아질 때의 선택은 정하지 않는다. 여기서는 차원이 큰 쪽으로, 같으면 1 로 정한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$X$는 공집합이 아닌 집합이고 $\mathcal{H} \subseteq \{0, 1\}^X$는 공집합이 아닌 가설류이다. 온라인 학습기, 틀린 횟수 $\operatorname{mist}_{\mathcal{L}}(s)$, 맞는 가설 전체의 집합 $\mathcal{H}[r]$와 열이 실현된다는 말은 [[online-classification-and-halving|온라인 분류와 반씩 줄이기]]의 것이고, $\operatorname{Ldim}$과 $\mathcal{H}_{x \to y}$는 [[littlestone-dimension|리틀스톤 차원]]의 것이다.

**표준 최적 알고리즘.** 열 $r$와 $x \in X$에 대하여 $V = \mathcal{H}[r]$라 할 때, $\operatorname{Ldim} V_{x \to 1} \ge \operatorname{Ldim} V_{x \to 0}$이면 $\mathcal{L}(r, x) = 1$, 아니면 $\mathcal{L}(r, x) = 0$으로 정한 온라인 학습기를 $\mathcal{H}$의 **표준 최적 알고리즘**(standard optimal algorithm)이라 한다.

다음이 성립한다.

1. (상계) $\operatorname{Ldim} \mathcal{H} < \infty$이고 $\mathcal{L}$이 $\mathcal{H}$의 표준 최적 알고리즘이면, $\mathcal{H}$로 실현되는 모든 열 $s$에서 $\operatorname{mist}_{\mathcal{L}}(s) \le \operatorname{Ldim} \mathcal{H}$이다.
2. (하계) $D$가 $0$ 이상인 정수이고 $D \le \operatorname{Ldim} \mathcal{H}$이면, 모든 온라인 학습기 $\mathcal{L}$에 대하여 $\mathcal{H}$로 실현되는 길이 $D$인 열 $s$로서 $\operatorname{mist}_{\mathcal{L}}(s) = D$인 것이 있다.
3. (최적의 한계) $0$ 이상인 정수 $M$ 가운데, $\mathcal{H}$로 실현되는 모든 열에서 많아야 $M$번 틀리는 온라인 학습기가 있는 것을 생각하자. $\operatorname{Ldim} \mathcal{H} < \infty$이면 그런 $M$ 가운데 가장 작은 것은 $\operatorname{Ldim} \mathcal{H}$이다. $\operatorname{Ldim} \mathcal{H} = \infty$이면 그런 $M$은 없다.
:::

:::english
Let $X$ be a nonempty set and $\mathcal{H} \subseteq \{0, 1\}^X$ a nonempty hypothesis class. Online learners, the number of mistakes $\operatorname{mist}_{\mathcal{L}}(s)$, the set $\mathcal{H}[r]$ of consistent hypotheses and realizable sequences are those of the entry on online classification; $\operatorname{Ldim}$ and $\mathcal{H}_{x \to y}$ are those of the entry on Littlestone dimension.

**The standard optimal algorithm.** For a sequence $r$ and $x \in X$ put $V = \mathcal{H}[r]$, and let $\mathcal{L}(r, x) = 1$ if $\operatorname{Ldim} V_{x \to 1} \ge \operatorname{Ldim} V_{x \to 0}$ and $\mathcal{L}(r, x) = 0$ otherwise. This online learner is called the *standard optimal algorithm* for $\mathcal{H}$.

The following hold.

1. (Upper bound) If $\operatorname{Ldim} \mathcal{H} < \infty$ and $\mathcal{L}$ is the standard optimal algorithm for $\mathcal{H}$, then $\operatorname{mist}_{\mathcal{L}}(s) \le \operatorname{Ldim} \mathcal{H}$ for every sequence $s$ realizable by $\mathcal{H}$.
2. (Lower bound) If $D \ge 0$ is an integer with $D \le \operatorname{Ldim} \mathcal{H}$, then for every online learner $\mathcal{L}$ there is a sequence $s$ of length $D$ that is realizable by $\mathcal{H}$ with $\operatorname{mist}_{\mathcal{L}}(s) = D$.
3. (The optimal bound) Consider the integers $M \ge 0$ for which some online learner makes at most $M$ mistakes on every sequence realizable by $\mathcal{H}$. If $\operatorname{Ldim} \mathcal{H} < \infty$, the least such $M$ is $\operatorname{Ldim} \mathcal{H}$. If $\operatorname{Ldim} \mathcal{H} = \infty$, there is no such $M$.
:::

## 직관

반씩 줄이기는 후보의 수가 많은 쪽을 따랐습니다. 그런데 후보가 많다고 꼭 어려운 것은 아닙니다. 한 점에서만 $1$인 가설은 끝없이 많아도 한 번만 틀리면 정답을 알게 됩니다. 정말 재야 할 것은 "앞으로 몇 번 더 틀릴 수 있는가"이고, 리틀스톤 차원이 바로 그 수입니다.

그래서 예측할 때 이렇게 생각합니다. 정답이 $0$이면 남는 가설류와 정답이 $1$이면 남는 가설류 가운데 어느 쪽이 더 골치 아픈가? 골치 아픈 쪽으로 예측해 둡니다. 맞으면 틀린 횟수가 늘지 않습니다. 틀리면 덜 골치 아픈 쪽이 남습니다. 두 쪽의 차원이 함께 처음과 같을 수는 없으므로, 틀릴 때마다 차원이 적어도 $1$씩 줄어듭니다.

반대편에서는 부서지는 나무가 무기입니다. 나무를 따라 내려가며 늘 예측의 반대를 답하면 깊이만큼 틀리게 할 수 있습니다. 두 쪽의 수가 꼭 맞아떨어집니다.

## 증명

:::idea
틀릴 때마다 맞는 가설 전체의 집합의 리틀스톤 차원이 적어도 $1$ 줄어든다. 하계는 부서지는 나무를 따라 내려가며 예측의 반대를 정답으로 준다.
:::

:::hint
$t$번째에서 틀렸다면 남은 집합은 두 쪽 가운데 차원이 크지 않은 쪽입니다. 리틀스톤 차원의 (4)를 써 봅시다.
:::

:::proof
**(1).** $s$가 $\mathcal{H}$로 실현되는 길이 $T$인 열이라 하고, 처음 $t$개를 들은 뒤의 맞는 가설 전체의 집합을 $V_t$라 하자. $V_0 = \mathcal{H}$이고 $V_t = (V_{t-1})_{x_t \to y_t}$이다. $V_T \ne \emptyset$이고 $V_T \subseteq V_t \subseteq \mathcal{H}$이므로 리틀스톤 차원의 (2)에 의해 모든 $t$에서 $0 \le \operatorname{Ldim} V_t \le \operatorname{Ldim} \mathcal{H} < \infty$이고, $\operatorname{Ldim} V_t \le \operatorname{Ldim} V_{t-1}$이다.

$t$번째에서 틀렸다고 하자. 예측 $\hat{y}_t = 1 - y_t$는 차원이 작지 않은 쪽이므로, $\operatorname{Ldim} V_t$는 $(V_{t-1})_{x_t \to 0}$과 $(V_{t-1})_{x_t \to 1}$의 리틀스톤 차원 가운데 작은 것과 같다. 리틀스톤 차원의 (4)에 의해 그것은 $\operatorname{Ldim} V_{t-1}$보다 작고, 정수이므로 $\operatorname{Ldim} V_t \le \operatorname{Ldim} V_{t-1} - 1$이다. 따라서
$$
\begin{aligned}
0 &\le \operatorname{Ldim} V_T \\
&\le \operatorname{Ldim} \mathcal{H} - \operatorname{mist}_{\mathcal{L}}(s)
\end{aligned}
$$
이다.

**(2).** 리틀스톤 차원의 (1)에 의해 $\mathcal{H}$로 부서지는 깊이 $D$인 이진 나무 $(x_v)$가 있다. $t = 1, \dots, D$에 대하여 차례로
$$
\begin{aligned}
x_t &= x_{(y_1, \dots, y_{t-1})}, \\
y_t &= 1 - \hat{y}_t
\end{aligned}
$$
로 정한다. $\hat{y}_t$는 앞의 자료점과 $x_t$에 대한 $\mathcal{L}$의 예측이므로 $y_t$보다 먼저 정해진다. 이렇게 얻은 열 $s$에서 $\mathcal{L}$은 $D$번 모두 틀린다. 나무가 부서지므로 $y = (y_1, \dots, y_D)$에 대하여 모든 $t$에서 $h(x_t) = y_t$인 $h \in \mathcal{H}$가 있고, $s$는 $\mathcal{H}$로 실현된다.

**(3).** $\operatorname{Ldim} \mathcal{H} = d < \infty$이면 (1)에 의해 $M = d$가 되고, (2)에 $D = d$를 넣으면 $M < d$는 되지 않는다. $\operatorname{Ldim} \mathcal{H} = \infty$이면 어느 $M$과 어느 학습기에 대해서도 (2)에 $D = M + 1$을 넣어 $M + 1$번 틀리는 실현되는 열을 얻는다.
:::

## 예시와 반례

:::example[반씩 줄이기보다 나은 경우]
$X = \{1, \dots, 1000\}$이고 $\mathcal{H}$가 한 점에서만 $1$인 가설 $1000$개라 합시다. 어느 점에서도 $V_{x \to 1}$의 차원은 $0$ 이하입니다. 가설이 둘 이상 남아 있는 동안 표준 최적 알고리즘은 $V_{x \to 0}$의 차원이 $1$이면 $0$으로 예측하고, 통틀어 많아야 한 번 틀립니다. 반씩 줄이기의 정리가 주는 한계는 $\log_2 1000 \approx 9.97$이라 $9$번입니다. 실제로는 반씩 줄이기도 이 가설류에서 많아야 한 번 틀리지만, 가설의 수만 보아서는 그것을 알 수 없습니다.
:::

:::counterexample[유한한 횟수와 정해진 한계]
$X = \mathbb{N}$이고 $\theta_k$가 $x \ge k$이면 $1$, 아니면 $0$인 가설이며 $\mathcal{H} = \{\theta_k : k \in \mathbb{N}\}$이라 합시다. 리틀스톤 차원이 $\infty$이므로 틀린 횟수를 어떤 정해진 $M$으로 막는 학습기는 없습니다. 그러나 맞는 가설 가운데 번호가 가장 작은 것을 따르는 학습기는, 정답이 $\theta_m$이면 많아야 $m - 1$번 틀립니다. 틀릴 때마다 가장 작은 번호가 커지고 $m$을 넘지 않기 때문입니다. 정답마다 틀린 횟수가 유한해도, 모든 정답에 통하는 한계는 없을 수 있습니다.
:::

:::remark[계산의 어려움]
이 학습기는 식으로 정해진 함수이지만, 예측할 때마다 두 가설류의 리틀스톤 차원을 알아야 합니다. 정리는 틀린 횟수만 말하고, 그 차원을 얼마나 빨리 셈할 수 있는지는 말하지 않습니다.
:::

## 확인 질문

:::check[$|\mathcal{H}| = 1$이면 세 진술은 무엇을 말합니까?]
리틀스톤 차원이 $0$이므로 실현되는 열에서 한 번도 틀리지 않습니다. (2)는 길이 $0$인 열에서 $0$번 틀린다는 당연한 말이 됩니다.
:::

:::check[두 쪽의 차원이 같을 때 $0$으로 예측하기로 바꾸면 (1)이 깨집니까?]
깨지지 않습니다. 증명은 틀렸을 때 남는 쪽의 차원이 다른 쪽보다 크지 않다는 것만 씁니다. 두 차원이 같으면 둘 다 앞의 차원보다 작으므로 어느 쪽으로 예측해도 됩니다.
:::
