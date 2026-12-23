---
title: 고쳐 쓰기로 얻는 램지 하한
title_en: Lower Bounds for Ramsey Numbers by Alteration
aliases: [고쳐 쓰기, 변경법, 꼭짓점을 지워 얻는 램지 하한, alteration method, deletion method, Ramsey lower bound by alteration]
kind: theorem
field: combinatorics
msc: ["05D10", "05D40", "05C55"]
level: undergrad
summary: "무작위 그래프에 피하고 싶은 집합이 평균 몇 개 있더라도, 그런 집합마다 꼭짓점을 하나씩 지우면 하나도 없는 그래프가 남는다. 이것으로 R(s, t) > n − C(n, s) p^C(s, 2) − C(n, t) (1 − p)^C(t, 2) 를 증명하고, 에르되시의 하한보다 나은 수를 얻는 예를 계산한다."
requires: [set-operations, image-and-preimage, number-of-elements-is-unique, image-of-finite-set, disjoint-union-count, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, sum-over-a-finite-set, binomial-coefficient, number-of-subsets-of-given-size, graph, subgraph, graph-homogeneous-set, ramsey-number, random-variable-and-its-distribution, expectation, linearity-of-expectation, expectation-by-indicators, random-graph, first-moment-principle, erdos-ramsey-lower-bound]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Applying the Local Lemma, source/s_kitchensink_applying-local-lemma.ptx:6–10; The Probabilistic Method, source/s_ramsey_girth.ptx:25, 42"
    checked: original
    note: "s_kitchensink_applying-local-lemma.ptx:9 는 R(3, n) 의 하한을 구할 때 삼각형이 조금 있는 것을 허락하고 삼각형마다 점을 하나씩 지우는 길을 말로 적고, 상수를 따지지 않은 어림으로 n^{6/5} 과 로그의 거듭제곱의 곱 꼴의 하한을 얻는다. 이 항목의 (1)은 두 종류의 집합을 함께 지우는 일반형이고, 점근 어림 대신 n, s, t, p 를 정해 쓰는 부등식으로 진술한다. 같은 방법을 짧은 사이클에 쓰는 것이 s_ramsey_girth.ptx:25 와 42 이다."
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: "2.1 Mathematical Background, PDF p. 2"
    checked: original
    note: "확률론적 방법에서 양의 확률을 얻는 기법을 늘어놓으며 'alterations' 를 'linearity of expectation' 과 'the second moment method' 사이에 적는다. 이름의 근거이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
램지 수 $\operatorname{R}(s, t)$는 [[ramsey-number|두 색의 램지 수]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이며 실수로도 본다. 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이고 $0^0 = 1$이다. $n$, $s$, $t$가 자연수이고 $p$가 $0 \le p \le 1$인 실수라 하자.
$$
\begin{aligned}
a = {}& C(n, s)\,p^{C(s, 2)} \\
&+ C(n, t)\,(1 - p)^{C(t, 2)}
\end{aligned}
$$
로 두면 $a \ge 0$이고 다음이 성립한다.

1. (고쳐 쓰기) $m$이 $a < m + 1$이고 $0$ 이상인 정수이면 $\operatorname{R}(s, t) > n - m$이다.
2. (실수로 쓴 꼴) $\operatorname{R}(s, t) > n - a$이다.
3. (대각의 경우) $\displaystyle \operatorname{R}(s, s) > n - \frac{2 \cdot C(n, s)}{2^{C(s, 2)}}$이다. 또 $0$ 이상인 정수 $m$이 $2 \cdot C(n, s) < (m + 1) \cdot 2^{C(s, 2)}$을 만족하면 $\operatorname{R}(s, s) > n - m$이다.

(1)에서 $m = 0$인 경우는 [[erdos-ramsey-lower-bound|램지 수의 하한]]의 (1)이고, (3)의 둘째 문장에서 $m = 0$인 경우는 그 항목의 (2)이다.
:::

:::english
The Ramsey number $\operatorname{R}(s, t)$ is as in the entry on two-color Ramsey numbers. The binomial coefficient $C(n, k)$ is as in its entry and is also regarded as a real number. Powers of real numbers are as in their entry, and $0^0 = 1$. Let $n$, $s$, $t$ be natural numbers and let $p$ be a real number with $0 \le p \le 1$. Put
$$
\begin{aligned}
a = {}& C(n, s)\,p^{C(s, 2)} \\
&+ C(n, t)\,(1 - p)^{C(t, 2)}.
\end{aligned}
$$
Then $a \ge 0$ and the following hold.

1. (Alteration) If $m$ is a nonnegative integer with $a < m + 1$, then $\operatorname{R}(s, t) > n - m$.
2. (Form with real numbers) $\operatorname{R}(s, t) > n - a$.
3. (The diagonal case) $\displaystyle \operatorname{R}(s, s) > n - \frac{2 \cdot C(n, s)}{2^{C(s, 2)}}$. Moreover, if a nonnegative integer $m$ satisfies $2 \cdot C(n, s) < (m + 1) \cdot 2^{C(s, 2)}$, then $\operatorname{R}(s, s) > n - m$.

The case $m = 0$ of (1) is (1) of the entry on the lower bound for Ramsey numbers, and the case $m = 0$ of the second sentence of (3) is (2) of that entry.
:::

## 직관

에르되시의 하한은 피하고 싶은 집합의 개수의 평균이 $1$보다 작을 때만 쓸 수 있습니다. 평균이 $1$보다 작으면 하나도 없는 그래프가 있다는 논법이기 때문입니다. 그래서 $n$을 조금만 키워도 평균이 $1$을 넘고 논법이 멈춥니다.

고쳐 쓰기는 거기서 한 걸음 더 갑니다. 평균이 $10$쯤 되어도 괜찮습니다. 피하고 싶은 집합이 $10$개 이하인 그래프가 있으니, 그 집합마다 꼭짓점을 하나씩 지웁니다. 많아야 $10$개를 잃지만, 남은 그래프에는 피하고 싶은 집합이 하나도 없습니다. 지우는 일이 새로운 나쁜 집합을 만들지 않는다는 것이 요점입니다. 남은 꼭짓점들 사이의 변은 그대로이므로, 남은 그래프의 나쁜 집합은 본래 그래프에도 있던 나쁜 집합입니다.

얻는 것은 $n - a$이고 $n$을 키우면 빼는 수 $a$도 대개 함께 커지므로, 차가 가장 커지는 $n$을 찾는 것이 계산의 일입니다. $n$을 너무 크게 잡으면 $a$가 $n$보다 커져서 정리가 아무것도 말해 주지 않습니다.

## 증명

:::idea
무작위 그래프에서 피하고 싶은 집합의 개수의 기댓값이 $a$이다. 그 개수가 $a$ 이하인 그래프를 하나 잡고, 피하고 싶은 집합마다 가장 작은 원소를 지운다. 남은 꼭짓점이 유도하는 부분그래프에는 피하고 싶은 집합이 없다.
:::

:::hint
원소가 $s$개인 서로 인접한 집합과 원소가 $t$개인 안정집합의 개수를 더한 것을 $X$라 하고 $\mathbb{E}(X)$를 구해 보세요.
:::

:::hint
$X(E) \le \mathbb{E}(X)$인 $E$가 있습니다. $X(E)$는 정수입니다.
:::

:::hint
나쁜 집합마다 꼭짓점을 하나씩 지운 뒤 남은 집합을 $W$라 하세요. $G_E[W]$에 나쁜 집합이 있다면 그것은 $G_E$의 나쁜 집합이기도 합니다.
:::

:::proof
$C(n, s)$와 $C(n, t)$는 $0$ 이상이고([[binomial-coefficient|이항계수]]의 (2)) $p$와 $1 - p$의 거듭제곱도 $0$ 이상이므로([[power-of-a-real-number]]의 (6)의 (i)) $a \ge 0$이다.

**(1)의 증명.** $n - m \le 0$이면 $\operatorname{R}(s, t)$가 자연수이므로 $\operatorname{R}(s, t) > n - m$이다. 이제 $m < n$이라 하자.

$V = \{1, \dots, n\}$으로 두고 변의 확률이 $p$인 [[random-graph|무작위 그래프]] $(\Omega, P)$를 생각한다. $E \in \Omega$에 대하여 원소가 $s$개인 $G_E$의 서로 인접한 꼭짓점의 집합 전체의 집합을 $\mathcal{A}_E$, 원소가 $t$개인 $G_E$의 안정집합 전체의 집합을 $\mathcal{B}_E$라 하고, $X(E) = |\mathcal{A}_E| + |\mathcal{B}_E|$로 두자. $X$의 값은 $0$ 이상인 정수이다.

$S \in \mathscr{P}_s(V)$가 $G_E$의 서로 인접한 꼭짓점의 집합일 확률은 $p^{C(s, 2)}$이고, $T \in \mathscr{P}_t(V)$가 $G_E$의 안정집합일 확률은 $(1 - p)^{C(t, 2)}$이다(무작위 그래프의 (3)). $|\mathscr{P}_s(V)| = C(n, s)$, $|\mathscr{P}_t(V)| = C(n, t)$이므로([[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)), $|\mathcal{A}_E|$와 $|\mathcal{B}_E|$에 각각 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)을 쓰고 [[linearity-of-expectation|기댓값의 선형성]]의 (2)로 더하면 $\mathbb{E}(X) = a$이다. $s > n$이면 $\mathscr{P}_s(V) = \emptyset$이고 $C(n, s) = 0$이므로 이 셈은 그때에도 맞고, $t > n$일 때도 같다.

[[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (1)의 (i)에 의해 $X(E) \le a < m + 1$인 $E \in \Omega$가 있다. $X(E)$와 $m$은 정수이므로 $X(E) \le m$이다. 이 $E$를 고정하고 $G = G_E$로 쓰자.

$\mathcal{A}_E$와 $\mathcal{B}_E$의 원소는 원소가 $s$개나 $t$개인 $V$의 부분집합이고 $s, t \ge 1$이므로 공집합이 아니다. $\mathcal{A}_E \cup \mathcal{B}_E$의 원소마다 그 가장 작은 원소를 모은 집합을 $D$라 하자. $D$는 $\mathcal{A}_E \cup \mathcal{B}_E$ 위의 함수의 상이므로 [[image-of-finite-set|유한집합의 상]]에 의해
$$
\begin{aligned}
|D| &\le |\mathcal{A}_E \cup \mathcal{B}_E| \\
&\le |\mathcal{A}_E| + |\mathcal{B}_E| = X(E) \le m
\end{aligned}
$$
이다. $W = V - D$로 두면 $|W| = n - |D| \ge n - m > 0$이므로 $W \ne \emptyset$이고, 유도 부분그래프 $H = G[W]$를 생각할 수 있다.

$\omega(H) \ge s$라고 하자. [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iii)에 의해 $H$에는 원소가 $s$개인 서로 인접한 꼭짓점의 집합 $S \subseteq W$가 있고, 그 항목의 (4)의 (ii)에 의해 $S$는 $G$의 서로 인접한 꼭짓점의 집합이기도 하다. 곧 $S \in \mathcal{A}_E$이므로 $S$의 가장 작은 원소는 $D$에 든다. 이것은 $S \subseteq W = V - D$와 어긋난다. 따라서 $\omega(H) < s$이다. 안정집합과 $\mathcal{B}_E$로 같은 논법을 쓰면 $\alpha(H) < t$이다.

$H$는 꼭짓점이 $|W|$개이고 $\omega(H) < s$, $\alpha(H) < t$인 그래프이므로 [[ramsey-number|두 색의 램지 수]]의 (2)의 (ii)에 의해 $|W| < \operatorname{R}(s, t)$이다. $n - m \le |W|$이므로 (1)이 성립한다.

**(2)의 증명.** [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $m \le a < m + 1$인 정수 $m$이 있고, $0$은 $a$ 이하인 정수이므로 $m \ge 0$이다. (1)에 의해 $\operatorname{R}(s, t) > n - m \ge n - a$이다.

**(3)의 증명.** $t = s$, $p = 1/2$로 두면
$$
\begin{aligned}
a &= 2 \cdot C(n, s) \cdot \Bigl(\frac{1}{2}\Bigr)^{C(s, 2)} \\
&= \frac{2 \cdot C(n, s)}{2^{C(s, 2)}}
\end{aligned}
$$
이다. 첫 문장은 (2)이다. 둘째 문장의 가정을 양수 $2^{C(s, 2)}$으로 나누면 $a < m + 1$이므로 (1)에서 나온다.
:::

## 예시와 반례

:::example[꼭짓점 열아홉 개에서 하나 지우기]
$s = 6$이면 $C(6, 2) = 15$이고 $2^{15} = 32768$입니다. $2 \cdot C(17, 6) = 24752$는 이보다 작고 $2 \cdot C(18, 6) = 37128$은 이보다 크므로, 에르되시의 하한의 (2)를 쓸 수 있는 가장 큰 $n$은 $17$이고 $\operatorname{R}(6, 6) > 17$을 얻습니다. 고쳐 쓰기에서는 $n = 19$, $m = 1$로 둘 수 있습니다. $2 \cdot C(19, 6) = 54264 < 2 \cdot 32768 = 65536$이기 때문입니다. 따라서 $\operatorname{R}(6, 6) > 19 - 1 = 18$입니다. 꼭짓점이 $19$개인 그래프 가운데 나쁜 집합이 하나 이하인 것이 있고, 거기서 꼭짓점을 하나 지운 것입니다.
:::

:::example[s 가 10 일 때]
$s = 10$이면 $C(10, 2) = 45$입니다. 에르되시의 하한의 (2)를 쓸 수 있는 가장 큰 $n$은 $100$입니다. $n = 126$으로 두면
$$
\frac{2 \cdot C(126, 10)}{2^{45}} = 10.9\ldots < 11
$$
이므로 $m = 10$으로 두어 $\operatorname{R}(10, 10) > 116$을 얻습니다. 평균 열한 개쯤 있는 나쁜 집합을 지우는 값을 치르고도 $16$만큼 나아졌습니다.
:::

:::counterexample[n 을 너무 크게 잡은 경우]
$s = 6$에서 $n = 30$으로 두면 $2 \cdot C(30, 6) = 1187550$이고 이것을 $32768$로 나눈 값은 $36$보다 큽니다. (3)의 첫 문장의 오른쪽은 음수가 되어 $\operatorname{R}(6, 6) > 0$보다도 약한 말만 남습니다. 정리는 이때에도 참이지만 쓸모가 없습니다. 꼭짓점 수보다 나쁜 집합이 많으면 집합마다 하나씩 지우다가 꼭짓점이 모두 없어질 수 있습니다.
:::

## 확인 질문

:::check[두 나쁜 집합의 가장 작은 원소가 같을 때]
$\{1, 2, 3\}$과 $\{1, 4, 5\}$가 둘 다 나쁜 집합이면 증명에서 지우는 꼭짓점은 몇 개인가요? 증명에 문제가 생기나요?

---

두 집합의 가장 작은 원소가 모두 $1$이므로 이 둘 때문에 지우는 꼭짓점은 $1$ 하나입니다. 문제가 생기지 않습니다. 필요한 것은 $|D| \le X(E)$와, 나쁜 집합마다 원소가 적어도 하나 지워진다는 것뿐입니다. 겹치면 오히려 덜 지웁니다.
:::

:::check[s 가 1 일 때]
$s = 1$이면 (2)는 무엇을 말하나요?

---

$C(n, 1) = n$이고 $C(1, 2) = 0$이므로 $p^{C(1, 2)} = 1$입니다. 따라서 $a \ge n$이고 (2)는 $\operatorname{R}(1, t)$가 $0$ 이하인 어떤 수보다 크다는 말이 됩니다. $\operatorname{R}(1, t) = 1$이므로 참입니다. 이때는 꼭짓점 하나하나가 나쁜 집합이어서 모두 지워야 합니다.
:::

:::check[지우는 대신 변을 바꾸기]
나쁜 집합마다 꼭짓점을 지우는 대신, 서로 인접한 집합 $S$에서 변 하나를 빼면 꼭짓점을 잃지 않을 것 같습니다. 무엇이 문제인가요?

---

변을 빼면 새로운 안정집합이 생길 수 있습니다. 남은 그래프의 나쁜 집합이 모두 본래 그래프의 나쁜 집합이라는 말이 더는 성립하지 않습니다. 꼭짓점을 지우고 유도 부분그래프를 보면 남은 꼭짓점 사이의 관계가 그대로여서 이런 일이 없습니다.
:::
