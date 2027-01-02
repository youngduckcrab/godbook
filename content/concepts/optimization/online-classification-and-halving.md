---
title: 온라인 분류와 반씩 줄이기
title_en: Online Classification and the Halving Algorithm
aliases: [반감 알고리즘, 실수 한계 모형, halving algorithm, mistake bound model, online classification, majority vote learner]
kind: theorem
field: optimization
msc: ["68Q32", "68T05"]
level: undergrad
summary: 점을 하나씩 받아 라벨을 맞히고 곧바로 정답을 듣는 학습을 정의하고 틀린 횟수를 센다. 유한한 가설류의 어떤 가설이 정답을 모두 맞힌다면, 아직 틀리지 않은 가설들의 다수결을 따르는 규칙은 가설의 수의 밑이 이인 로그보다 많이 틀리지 않는다. 그런 가설이 없어도 된다면 어떤 규칙도 매번 틀리게 할 수 있다.
requires: [supervised-learning-problem, number-of-elements-is-unique, natural-logarithm, laws-of-logarithm, maximum-of-finite-set, mathematical-induction, recursion-theorem, number-of-functions]
proof: full
sources:
  - ref: filmus-randomized-littlestone-dimension
    loc: "3.1 Combinatorial Characterizations, Extending the Standard Optimal Algorithm p.11"
    checked: original
    note: "지금까지의 자료와 맞는 가설 전체의 집합 V 를 줄여 가는 틀을 따른다. 출처의 그 자리의 규칙은 V 의 원소의 개수가 아니라 리틀스톤 차원을 견준다."
  - ref: hazan-online-convex-optimization
    loc: "1.3 Learning from Expert Advice, Theorem 1.1 과 증명 p.9"
    checked: original
    note: "(4)의 증명에서 늘 예측의 반대를 정답으로 주는 방법이 Theorem 1.1 의 것이고, 두 전문가 가운데 나은 쪽이 T/2 번 이하로 틀린다는 것도 그 정리의 내용이다."
  - ref: liang-statistical-learning-theory
    loc: "5.2절 Warm-up, Example 24 (p.144), Example 25 와 Algorithm 1 (majority algorithm) (p.145)"
    checked: original
    note: "(1)은 Example 25 의 다수결 알고리즘과 그 한계이고, 틀릴 때마다 맞는 가설이 절반 이하가 된다는 증명도 같다. (4)는 Example 24 이다. 출처 p.145 도 가설이 무한히 많으면 이 한계를 쓸 수 없다고 적는다."
  - ref: slivkins-multi-armed-bandits
    loc: "5.2절 Initial results: binary prediction with experts advice, Theorem 5.6 (p.62), Theorem 5.8 (p.63), Exercise 5.1 (p.69)"
    checked: original
    note: "Theorem 5.6 이 (1)의 한계이다. Theorem 5.8 은 틀린 횟수의 하한을 크기로만 적고 증명을 Exercise 5.1 로 남긴다. 그 도움말은 전문가를 0 과 1 의 열 전체와 짝짓는 것으로, (2)의 가설류와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$X$는 공집합이 아닌 집합이고 $Z = X \times \{0, 1\}$이다. 가설과 가설류는 [[supervised-learning-problem|학습 문제와 위험]]에서 라벨의 집합을 $\{0, 1\}$로 둔 것이다. $0$ 이상인 정수 $k$에 대하여 $Z^k$는 $Z$의 원소의 길이 $k$인 열 전체의 집합이고, $Z^0$의 원소는 빈 열 하나이다. 양수 $t$에 대하여 $\log_2 t = \ln t / \ln 2$이다.

**온라인 학습기.** $0$ 이상인 모든 정수 $k$와 $r \in Z^k$, $x \in X$에 대하여 $\mathcal{L}(r, x) \in \{0, 1\}$을 정한 함수 $\mathcal{L}$을 $X$ 위의 **온라인 학습기**(online learner)라 한다. $T$가 $0$ 이상인 정수이고 $s = ((x_1, y_1), \dots, (x_T, y_T)) \in Z^T$일 때, $1 \le t \le T$인 $t$에서
$$
\hat{y}_t = \mathcal{L}\bigl(((x_1, y_1), \dots, (x_{t-1}, y_{t-1})),\, x_t\bigr)
$$
를 $\mathcal{L}$의 $t$번째 **예측**이라 한다. 예측은 앞의 자료점과 $x_t$만 보고 정해지고 $y_t$는 보지 않는다. $\hat{y}_t \ne y_t$인 $t$의 개수를 $\mathcal{L}$이 $s$에서 **틀린 횟수**라 하고 $\operatorname{mist}_{\mathcal{L}}(s)$로 쓴다. 가설 $h$에 대해서는 $h(x_t) \ne y_t$인 $t$의 개수를 $\operatorname{mist}_h(s)$로 쓴다.

**맞는 가설.** $\mathcal{H}$가 가설류이고 $r = ((x_1, y_1), \dots, (x_k, y_k)) \in Z^k$일 때
$$
\begin{aligned}
&\mathcal{H}[r] = \{h \in \mathcal{H} : \\
&\quad 1 \le i \le k \text{인 모든 } i \text{에서 } h(x_i) = y_i\}
\end{aligned}
$$
라 하자. $r$가 빈 열이면 $\mathcal{H}[r] = \mathcal{H}$이다. $\mathcal{H}[s] \ne \emptyset$이면 열 $s$가 $\mathcal{H}$로 **실현된다**(realizable)고 한다.

**반씩 줄이기.** $\mathcal{H}$가 유한한 가설류라 하자. $V = \mathcal{H}[r]$라 할 때, $h(x) = 1$인 $h \in V$의 개수가 $h(x) = 0$인 $h \in V$의 개수 이상이면 $\mathcal{L}(r, x) = 1$, 아니면 $\mathcal{L}(r, x) = 0$으로 정한 온라인 학습기를 $\mathcal{H}$의 **반씩 줄이기**(halving)라 한다.

다음이 성립한다. $\mathcal{H}$는 공집합이 아닌 가설류이다.

1. (반씩 줄이기의 한계) $\mathcal{H}$가 유한하고 $\mathcal{L}$이 $\mathcal{H}$의 반씩 줄이기라 하자. $\mathcal{H}$로 실현되는 모든 열 $s$에서
   $$
   2^{\operatorname{mist}_{\mathcal{L}}(s)}\,|\mathcal{H}[s]| \le |\mathcal{H}|
   $$
   이다. 따라서 $\operatorname{mist}_{\mathcal{L}}(s) \le \log_2 |\mathcal{H}|$이다.
2. (한계에 이르는 가설류) $X$가 원소를 $d$개 갖는 유한집합이고 $\mathcal{H} = \{0, 1\}^X$이면, 모든 온라인 학습기 $\mathcal{L}$에 대하여 $\mathcal{H}$로 실현되고 $\operatorname{mist}_{\mathcal{L}}(s) = d = \log_2 |\mathcal{H}|$인 $s \in Z^d$가 있다.
3. (맞는 가설 하나를 따르기) $\mathcal{H} = \{h_1, \dots, h_N\}$이 서로 다른 가설 $N$개의 집합이라 하자. $h_k \in \mathcal{H}[r]$인 가장 작은 $k$를 잡아 $\mathcal{L}(r, x) = h_k(x)$로, 그런 $k$가 없으면 $\mathcal{L}(r, x) = 0$으로 정한 온라인 학습기는 $\mathcal{H}$로 실현되는 모든 열에서 많아야 $N - 1$번 틀린다. 모든 자연수 $N$에 대하여 이 학습기가 꼭 $N - 1$번 틀리는 $X$, $h_1, \dots, h_N$과 실현되는 열이 있다.
4. (실현된다는 가정이 없으면) $\mathcal{L}$이 온라인 학습기이고 $x_1, \dots, x_T \in X$이면, $\operatorname{mist}_{\mathcal{L}}(s) = T$인 $s = ((x_1, y_1), \dots, (x_T, y_T))$가 정확히 하나 있다. 값이 늘 $0$인 가설을 $c_0$, 늘 $1$인 가설을 $c_1$이라 하면, 이 $s$에서 $\operatorname{mist}_{c_0}(s)$와 $\operatorname{mist}_{c_1}(s)$ 가운데 작은 것은 $T/2$ 이하이다.
:::

:::english
Let $X$ be a nonempty set and $Z = X \times \{0, 1\}$. Hypotheses and hypothesis classes are those of the entry on supervised learning problems with label set $\{0, 1\}$. For an integer $k \ge 0$, $Z^k$ is the set of sequences of length $k$ of elements of $Z$; the only element of $Z^0$ is the empty sequence. For $t > 0$ put $\log_2 t = \ln t / \ln 2$.

**Online learners.** A function $\mathcal{L}$ that assigns a value $\mathcal{L}(r, x) \in \{0, 1\}$ to every integer $k \ge 0$, $r \in Z^k$ and $x \in X$ is called an *online learner* on $X$. For an integer $T \ge 0$, $s = ((x_1, y_1), \dots, (x_T, y_T)) \in Z^T$ and $1 \le t \le T$, the value
$$
\hat{y}_t = \mathcal{L}\bigl(((x_1, y_1), \dots, (x_{t-1}, y_{t-1})),\, x_t\bigr)
$$
is the $t$-th *prediction* of $\mathcal{L}$. It depends only on the earlier data points and on $x_t$, not on $y_t$. The number of $t$ with $\hat{y}_t \ne y_t$ is the number of *mistakes* of $\mathcal{L}$ on $s$, written $\operatorname{mist}_{\mathcal{L}}(s)$. For a hypothesis $h$, $\operatorname{mist}_h(s)$ is the number of $t$ with $h(x_t) \ne y_t$.

**Consistent hypotheses.** For a hypothesis class $\mathcal{H}$ and $r = ((x_1, y_1), \dots, (x_k, y_k)) \in Z^k$ put
$$
\begin{aligned}
&\mathcal{H}[r] = \{h \in \mathcal{H} : \\
&\quad h(x_i) = y_i \text{ for every } i \text{ with } 1 \le i \le k\}.
\end{aligned}
$$
If $r$ is empty, then $\mathcal{H}[r] = \mathcal{H}$. The sequence $s$ is *realizable* by $\mathcal{H}$ if $\mathcal{H}[s] \ne \emptyset$.

**Halving.** Let $\mathcal{H}$ be a finite hypothesis class. With $V = \mathcal{H}[r]$, let $\mathcal{L}(r, x) = 1$ if the number of $h \in V$ with $h(x) = 1$ is at least the number of $h \in V$ with $h(x) = 0$, and $\mathcal{L}(r, x) = 0$ otherwise. This online learner is called *halving* for $\mathcal{H}$.

The following hold for a nonempty hypothesis class $\mathcal{H}$.

1. (The bound for halving) Let $\mathcal{H}$ be finite and let $\mathcal{L}$ be halving for $\mathcal{H}$. For every sequence $s$ realizable by $\mathcal{H}$,
   $$
   2^{\operatorname{mist}_{\mathcal{L}}(s)}\,|\mathcal{H}[s]| \le |\mathcal{H}|.
   $$
   Hence $\operatorname{mist}_{\mathcal{L}}(s) \le \log_2 |\mathcal{H}|$.
2. (A class attaining the bound) If $X$ is a finite set with $d$ elements and $\mathcal{H} = \{0, 1\}^X$, then for every online learner $\mathcal{L}$ there is an $s \in Z^d$ that is realizable by $\mathcal{H}$ with $\operatorname{mist}_{\mathcal{L}}(s) = d = \log_2 |\mathcal{H}|$.
3. (Following one consistent hypothesis) Let $\mathcal{H} = \{h_1, \dots, h_N\}$ consist of $N$ distinct hypotheses. The online learner with $\mathcal{L}(r, x) = h_k(x)$ for the least $k$ with $h_k \in \mathcal{H}[r]$, and $\mathcal{L}(r, x) = 0$ if there is no such $k$, makes at most $N - 1$ mistakes on every sequence realizable by $\mathcal{H}$. For every natural number $N$ there are $X$, $h_1, \dots, h_N$ and a realizable sequence on which this learner makes exactly $N - 1$ mistakes.
4. (Without realizability) If $\mathcal{L}$ is an online learner and $x_1, \dots, x_T \in X$, there is exactly one $s = ((x_1, y_1), \dots, (x_T, y_T))$ with $\operatorname{mist}_{\mathcal{L}}(s) = T$. If $c_0$ and $c_1$ are the hypotheses with constant values $0$ and $1$, then the smaller of $\operatorname{mist}_{c_0}(s)$ and $\operatorname{mist}_{c_1}(s)$ for this $s$ is at most $T/2$.
:::

## 직관

지금까지의 학습은 표본을 한꺼번에 받은 뒤 규칙을 하나 내놓는 것이었습니다. 온라인 학습은 시험과 공부가 섞여 있습니다. 문제를 하나 받고, 답을 적고, 바로 정답을 듣습니다. 그리고 다음 문제로 넘어갑니다. 여기에는 확률이 없습니다. 문제와 정답을 내는 쪽이 우리를 골탕 먹이려 해도 됩니다. 다만 정답이 모두 어떤 가설 하나와 맞아야 한다는 약속만 둡니다.

후보가 유한 개이면 다수결이 좋습니다. 틀리지 않은 후보들에게 물어 많은 쪽을 따릅니다. 만약 틀렸다면 적어도 절반의 후보가 함께 틀린 것이므로 후보가 절반 이하로 줄어듭니다. 백만 개의 후보도 스무 번 틀리기 전에 하나만 남습니다.

후보 하나를 정해 놓고 틀릴 때까지 믿는 방법은 훨씬 느릴 수 있습니다. 한 번 틀려도 그 후보 하나만 버리게 될 수 있기 때문입니다. 한 번의 실수에서 얼마나 많이 배우는지가 두 방법의 차이입니다.

## 증명

:::idea
맞는 가설의 수가 틀릴 때마다 절반 이하가 된다. 하한에서는 예측을 본 뒤에 그 반대를 정답으로 삼는다. 학습기는 정해진 함수이므로 이렇게 만든 정답의 열은 하나로 정해진다.
:::

:::hint
$V_t$를 $t$번째 정답까지 들은 뒤의 맞는 가설 전체의 집합이라 하고, 틀린 시각에 $|V_t|$와 $|V_{t-1}|$을 견주어 봅시다.
:::

:::hint
(4)에서 $y_t = 1 - \hat{y}_t$로 둡니다. $\hat{y}_t$는 $y_t$를 보지 않고 정해지므로 이 식은 순환하지 않습니다.
:::

:::proof
**(1).** $s$의 처음 $t$개로 된 열을 $s_t$라 하고 $V_t = \mathcal{H}[s_t]$라 하자. $V_0 = \mathcal{H}$이고 $V_t = \{h \in V_{t-1} : h(x_t) = y_t\} \subseteq V_{t-1}$이다. $\hat{y}_t \ne y_t$이면 반씩 줄이기의 정의에 의해 $h(x_t) = \hat{y}_t$인 $h \in V_{t-1}$의 수는 $h(x_t) = y_t$인 $h \in V_{t-1}$의 수 이상이고, 둘의 합이 $|V_{t-1}|$이므로 $|V_t| \le \tfrac{1}{2}|V_{t-1}|$이다. $\hat{y}_t = y_t$이면 $|V_t| \le |V_{t-1}|$이다. 귀납법으로 $2^{\operatorname{mist}_{\mathcal{L}}(s)}|V_T| \le |\mathcal{H}|$이다. $s$가 실현되면 $|V_T| \ge 1$이므로 $2^{\operatorname{mist}_{\mathcal{L}}(s)} \le |\mathcal{H}|$이고 로그를 취한다.

**(4).** $y_1, \dots, y_{t-1}$이 정해졌으면 $\hat{y}_t$가 정해진다. $T$번 모두 틀리는 것은 정확히 모든 $t$에서 $y_t = 1 - \hat{y}_t$인 것이므로, $y_1, \dots, y_T$는 차례로 하나씩 정해지고 그런 열은 정확히 하나이다. $\operatorname{mist}_{c_0}(s)$는 $y_t = 1$인 $t$의 수, $\operatorname{mist}_{c_1}(s)$는 $y_t = 0$인 $t$의 수이므로 둘의 합은 $T$이고, 작은 것은 $T/2$ 이하이다.

**(2).** $X = \{x_1, \dots, x_d\}$라 하고 (4)의 $s$를 잡으면 $\operatorname{mist}_{\mathcal{L}}(s) = d$이다. $x_1, \dots, x_d$가 서로 다르므로 $h(x_t) = y_t$로 정한 함수 $h : X \to \{0, 1\}$이 있고, $s$는 $\mathcal{H}$로 실현된다. [[number-of-functions|함수의 개수]]에 의해 $|\mathcal{H}| = 2^d$이다.

**(3).** $s$가 실현된다고 하고, $h_k \in V_t$인 가장 작은 $k$를 $k_t$라 하자. $V_t \ne \emptyset$이므로 $k_t$가 있고, $V_t \subseteq V_{t-1}$이므로 $k_{t-1} \le k_t$이다. $t$번째에서 틀리면 $h_{k_{t-1}}(x_t) \ne y_t$이므로 $h_{k_{t-1}} \notin V_t$이고 $k_{t-1} < k_t$이다. $1 \le k_0$이고 $k_T \le N$이므로 틀린 횟수는 $N - 1$ 이하이다.

등호를 보이자. $X = \{1, \dots, N\}$이라 하고, $1 \le k \le N - 1$이면 $h_k$를 $k$에서 $1$이고 나머지 점에서 $0$인 함수로, $h_N$을 값이 늘 $0$인 함수로 둔다. $T = N - 1$, $x_t = t$, $y_t = 0$이라 하면 $s$는 $h_N$으로 실현된다. $t$번째 점을 받기 전에 맞는 가설은 $h_t, \dots, h_N$이므로 예측은 $h_t(t) = 1$이고 틀린다. 따라서 $N - 1$번 모두 틀린다.
:::

## 예시와 반례

:::example[수 하나 맞히기]
$X = \{1, \dots, 1000\}$이고 $\mathcal{H}$가 $k = 1, \dots, 1001$마다 "$x \ge k$이면 $1$, 아니면 $0$"인 가설 $1001$개로 되어 있다고 합시다. $\log_2 1001 \approx 9.97$이므로 반씩 줄이기는 많아야 $9$번 틀립니다. 점이 몇 번 오든, 어떤 순서로 오든 그렇습니다.
:::

:::example[가설이 하나뿐이면]
$|\mathcal{H}| = 1$이면 $\log_2 1 = 0$이므로 실현되는 열에서 반씩 줄이기는 한 번도 틀리지 않습니다. 정답을 이미 알고 있는 것과 같습니다.
:::

:::example[(3)의 열에서 반씩 줄이기]
(3)의 증명에 나온 가설들과 열에서 반씩 줄이기는 어떻게 될까요? $N \ge 3$이면 첫 점에서 $1$이라고 하는 가설은 하나, $0$이라고 하는 가설은 $N - 1$개이므로 $0$이라고 예측해 맞힙니다. 수가 같아지는 것은 두 가설만 남은 마지막 점에서뿐이고, 그때 $1$이라고 예측해 한 번 틀립니다. $N - 1$번과 한 번의 차이입니다.
:::

:::counterexample[가설류가 무한하면]
$\mathcal{H}$가 무한하면 가설의 수를 견주는 다수결을 쓸 수 없고, (1)은 아무것도 말하지 않습니다. 그렇다고 늘 배울 수 없는 것은 아닙니다. $X$가 무한집합이고 $\mathcal{H}$가 한 점에서만 $1$인 가설 전체이면, $1$을 들은 적이 없는 동안 $0$이라고 예측하고 $1$을 들은 뒤에는 그 점에서만 $1$이라고 예측하는 규칙이 많아야 한 번 틀립니다.
:::

## 확인 질문

:::check[반씩 줄이기가 한 번 틀렸는데 맞는 가설의 수가 절반보다 훨씬 작아질 수 있습니까?]
그렇습니다. 다수가 $1$이라고 하고 정답이 $0$이면 남는 것은 $0$이라고 한 소수뿐입니다. 백 명 가운데 아흔아홉 명이 $1$이라고 했다면 한 명만 남습니다. (1)은 적어도 절반이 줄어든다는 것만 씁니다.
:::

:::check[(4)는 (1)과 모순되지 않습니까?]
모순되지 않습니다. (4)의 열은 어느 가설 하나로 실현된다는 약속을 지키지 않을 수 있습니다. 약속이 없으면 틀린 횟수 자체가 아니라, 가장 나은 가설이 틀린 횟수와의 차이를 물어야 합니다.
:::
