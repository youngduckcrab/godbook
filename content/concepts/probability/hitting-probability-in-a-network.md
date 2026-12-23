---
title: 처음 벗어나는 점의 확률과 디리클레 문제
title_en: Exit Probabilities and the Dirichlet Problem on a Network
aliases: [회로망의 도달 확률, 처음 벗어난 점의 확률, 회로망의 디리클레 문제, hitting probability in a network, exit probability, discrete Dirichlet problem]
kind: theorem
field: probability
msc: ["60J45", "31C20", "60J10"]
level: undergrad
summary: 유한한 집합 D 에서 출발한 걷기가 N 걸음 안에 D 를 벗어나고 처음 벗어난 점이 정해진 집합에 들 확률의 극한이 D 에서 조화이고 밖에서 1 과 0 인 하나뿐인 함수라는 것, D 를 벗어날 확률의 극한이 1 이라는 것, 그리고 D 밖의 값을 정하면 D 에서 조화인 함수가 꼭 하나 있다는 것을 증명한다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, finite-networks-and-reversible-chains, harmonic-function-on-a-network, maximum-principle-on-a-network, function, set-operations, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, discrete-probability-space, random-variable-and-its-distribution, expectation, sequence, limit-of-sequence, limit-is-unique, monotone-convergence-theorem, tail-of-a-sequence, limit-of-sum-and-product, limits-preserve-inequalities, stochastic-matrix, accessible-states, first-hitting-path-space, first-step-equations, boundary-value-problem-for-absorbing-chains]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.3 The probability of winning: basic properties (p.4); 1.1.5 (p.7–8); 1.1.6 (p.10); 1.2.2 (p.13–14), Exercise 1.2.2 (p.14); 1.2.3 (p.14); 1.2.4, Exercise 1.2.5 (p.21); 1.2.6 (p.24–28); 1.3.2 (p.36); 2.3.2, Exercise 2.3.3 (p.95)"
    checked: original
    note: "출처 1.1.3(p.4)은 첫걸음의 결과로 나누어 p(x) = ½p(x − 1) + ½p(x + 1) 을 얻고, 1.1.5(p.7)는 유일성으로 p(x) = x/N 을 정하며, p.8 은 걷는 사람이 언젠가 0 이나 N 에 닿는다는 것을 최대 원리로 보인다. (3)의 증명은 이 길을 아무 연결 회로망의 유한 집합에서 따른 것이다. 1.2.6(p.24–28)은 흡수 연쇄의 B = NR 로 디리클레 문제의 해 f_D = B f_B 가 있다는 것을 보인다. (4)의 식은 그 식을 성분으로 적은 것이고, Exercise 1.2.2(p.14)의 한 경계점에서 1 이고 다른 경계점에서 0 인 해들을 모으는 것과 같다. 1.1.6(p.10)과 1.2.3(p.14)은 경계점에 처음 닿았을 때 그 점의 값을 받는 놀이의 평균 상금으로 디리클레 문제의 해를 말하고, 직관의 상금 이야기가 이것과 같은 발상이다. 이 항목은 행렬 대신 N 걸음 안의 확률의 극한으로 존재를 보인다. Exercise 1.2.5(p.21)는 값을 되풀이해 평균으로 바꾸면 해로 가는 것을 묻는데, (1)의 (ii)의 점화식이 처음 값을 안쪽에서 0 으로 두고 모든 점을 한꺼번에 바꾸는 경우이다. 1.3.2(p.36)는 연결 그래프의 두 점 a, b 에서 b 보다 a 에 먼저 닿을 확률이 a, b 밖에서 조화이고 a 에서 1, b 에서 0 이라고 적는데, (2)에서 V 가 유한하고 V − D 가 두 점인 경우이다. Exercise 2.3.3(p.95)은 오른쪽으로 갈 확률 p 가 1/2 보다 큰 한 줄 위의 걷기가 x 에서 출발해 0 에 닿을 확률이 (q/p)^x 임을 묻고, 반례 '무한한 D 에서 벗어날 확률이 1 보다 작은 반직선'은 p = 2/3 인 경우를 반직선에서 어림한 것이다."
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "3 A brief account of Markov chains and processes, Lemma 3.1 과 증명 (p.4)"
    checked: original
    note: "Lemma 3.1 은 유한한 상태공간에서 어느 상태에서든 집합 Δ 에 갈 수 있으면 Δ 에 처음 닿기까지의 평균 시간이 유계라는 것이고, 증명은 n 걸음 안에 닿지 않을 확률이 모든 상태에서 θ < 1 이하인 n 을 잡아 kn 걸음 안에 닿지 않을 확률이 θ^k 이하라는 것을 보인다. (3)의 결론이 여기서도 나오며, 이 항목은 최대 원리 쪽으로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $\operatorname{nb}(x)$, 연결 회로망, 바깥 이웃의 집합 $\partial D$는 [[weighted-network|회로망과 전도도]], 경로 공간 $\operatorname{Pa}_N(x)$, 확률 $\mathrm{P}^x_N$, 전이확률 $p(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]], "$D$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $0$부터 번호가 붙은 실수열 $(a_N)_{N \ge 0}$이 $a$로 수렴한다는 것은 $n$번째 항이 $a_{n-1}$인 [[sequence|수열]]이 $a$로 수렴한다는 것이고, 이때 $\lim_{N \to \infty} a_N = a$로 쓴다.

$(V, c)$가 연결 회로망이고 $D$가 $V$의 유한 부분집합이며 $D \ne V$라 하자. $D = \emptyset$이어도 되고 $V$가 무한집합이어도 된다. $E \subseteq V - D$이고 $x \in V$이며 $N$이 $0$ 이상인 정수라 하자. $\omega(t) \in E$이고 $0 \le j < t$인 모든 $j$에서 $\omega(j) \in D$인 $0 \le t \le N$이 있는 $\omega \in \operatorname{Pa}_N(x)$ 전체의 집합을 $H$라 하고
$$
h^D_{E,N}(x) = \mathrm{P}^x_N(H)
$$
로 쓴다. 곧 $x$에서 출발한 걷기가 $N$걸음 안에 $D$를 벗어나고 **처음 벗어난 점**이 $E$에 들 확률이다. $x \notin D$이면 시각 $0$에 이미 벗어난 것으로 본다. 다음이 성립한다.

1. ($N$걸음 안의 확률)
   - (i) $x \in E$이면 $h^D_{E,N}(x) = 1$이고, $x \in V - (D \cup E)$이면 $h^D_{E,N}(x) = 0$이다.
   - (ii) $x \in D$이면 $h^D_{E,0}(x) = 0$이고
     $$
     \begin{aligned}
     &h^D_{E,N+1}(x) \\
     &\ = \sum_{y \in \operatorname{nb}(x)} p(x, y)\, h^D_{E,N}(y)
     \end{aligned}
     $$
     이다.
   - (iii) $0 \le h^D_{E,N}(x) \le h^D_{E,N+1}(x) \le 1$이다. 따라서 극한
     $$
     h^D_E(x) = \lim_{N \to \infty} h^D_{E,N}(x)
     $$
     가 있고 $h^D_{E,N}(x) \le h^D_E(x) \le 1$이다. $h^D_E(x)$를 $x$에서 출발한 걷기가 **$D$를 처음 벗어난 점이 $E$에 들 확률**이라 한다.
   - (iv) $E' \subseteq V - D$이고 $E \cap E' = \emptyset$이면 $h^D_{E \cup E',N} = h^D_{E,N} + h^D_{E',N}$이고 $h^D_{E \cup E'} = h^D_E + h^D_{E'}$이다. $x \in D$이면
     $$
     h^D_E(x) = \sum_{b \in E \cap \partial D} h^D_{\{b\}}(x)
     $$
     이다.
   - (v) $1 - h^D_{V-D,N}(x)$는 $0 \le t \le N$인 모든 $t$에서 $\omega(t) \in D$일 확률 $\mathrm{P}^x_N(\{\omega : \omega(t) \in D\ (0 \le t \le N)\})$이다.
2. (조화함수) $h^D_E$는 $V$ 위의 함수로서 $D$에서 조화이고, $E$에서 값이 $1$, $V - (D \cup E)$에서 값이 $0$이다. 이 세 조건을 만족하는 함수 $V \to \mathbb{R}$는 $h^D_E$뿐이다.
3. (유한 집합은 벗어난다) 모든 $x \in V$에서 $h^D_{V-D}(x) = 1$이다. 곧 $N$걸음 안에 $D$를 벗어날 확률은 $N$이 커질 때 $1$로 수렴한다. $E \subseteq V - D$이면 $h^D_E + h^D_{V-(D \cup E)} = 1$이다.
4. (디리클레 문제) $g : V - D \to \mathbb{R}$가 함수이면, $D$에서 조화이고 $V - D$에서 $g$와 같은 함수 $f : V \to \mathbb{R}$가 꼭 하나 있다. $x \in D$에서
   $$
   f(x) = \sum_{b \in \partial D} g(b)\, h^D_{\{b\}}(x)
   $$
   이다. 따라서 $f$의 $D$에서의 값은 $\partial D$에서의 $g$의 값만으로 정해진다. 마찬가지로 $\partial D$ 위의 실숫값 함수마다, $D$에서 조화이고 $\partial D$에서 그 함수와 같은 $D \cup \partial D$ 위의 실숫값 함수가 꼭 하나 있고, $D$에서의 값은 같은 식이다.
5. (유한한 회로망과 첫 도달 경로 공간) $r$이 자연수이고 $V = \{1, \dots, r\}$, $D \ne \emptyset$이라 하자. $P$를 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (7)의 전이행렬이라 하고 $A = V - D$로 둔다. 그러면 $P$와 $A$는 [[boundary-value-problem-for-absorbing-chains|흡수 연쇄의 경계값 문제]]의 (1)–(3)의 가정을 만족한다. $\mathbb{E}_x^A$, $P_x^A$, $X_T$를 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이라 하면, (4)의 $f$는 모든 $x \in D$에서 $f(x) = \mathbb{E}_x^A(g(X_T))$이고, 특히 $h^D_E(x) = P_x^A(X_T \in E)$이다.
:::

:::english
Networks, $\operatorname{nb}(x)$, connected networks and the set $\partial D$ of outer neighbours are as in the entry on networks and conductances; the path space $\operatorname{Pa}_N(x)$, the probability $\mathrm{P}^x_N$ and the transition probability $p(x, y)$ are as in the entry on random walk on a network and its path spaces; "harmonic on $D$" is as in the entry on harmonic functions on a network. A sequence of real numbers $(a_N)_{N \ge 0}$ indexed from $0$ converges to $a$ when the sequence whose $n$th term is $a_{n-1}$ converges to $a$, and then we write $\lim_{N \to \infty} a_N = a$.

Let $(V, c)$ be a connected network and let $D$ be a finite subset of $V$ with $D \ne V$. Here $D = \emptyset$ is allowed, and $V$ may be infinite. Let $E \subseteq V - D$, $x \in V$, and let $N$ be a nonnegative integer. Let $H$ be the set of all $\omega \in \operatorname{Pa}_N(x)$ for which there is $0 \le t \le N$ with $\omega(t) \in E$ and $\omega(j) \in D$ for every $0 \le j < t$, and write
$$
h^D_{E,N}(x) = \mathrm{P}^x_N(H).
$$
This is the probability that the walk started at $x$ leaves $D$ within $N$ steps and that the **first point outside** $D$ lies in $E$. If $x \notin D$, the walk is regarded as having left already at time $0$. The following hold.

1. (Probabilities within $N$ steps)
   - (i) If $x \in E$, then $h^D_{E,N}(x) = 1$, and if $x \in V - (D \cup E)$, then $h^D_{E,N}(x) = 0$.
   - (ii) If $x \in D$, then $h^D_{E,0}(x) = 0$ and
     $$
     \begin{aligned}
     &h^D_{E,N+1}(x) \\
     &\ = \sum_{y \in \operatorname{nb}(x)} p(x, y)\, h^D_{E,N}(y).
     \end{aligned}
     $$
   - (iii) $0 \le h^D_{E,N}(x) \le h^D_{E,N+1}(x) \le 1$. Hence the limit
     $$
     h^D_E(x) = \lim_{N \to \infty} h^D_{E,N}(x)
     $$
     exists and $h^D_{E,N}(x) \le h^D_E(x) \le 1$. We call $h^D_E(x)$ the **probability that the first point outside $D$ lies in $E$** for the walk started at $x$.
   - (iv) If $E' \subseteq V - D$ and $E \cap E' = \emptyset$, then $h^D_{E \cup E',N} = h^D_{E,N} + h^D_{E',N}$ and $h^D_{E \cup E'} = h^D_E + h^D_{E'}$. If $x \in D$, then
     $$
     h^D_E(x) = \sum_{b \in E \cap \partial D} h^D_{\{b\}}(x).
     $$
   - (v) $1 - h^D_{V-D,N}(x)$ is the probability $\mathrm{P}^x_N(\{\omega : \omega(t) \in D\ (0 \le t \le N)\})$ that $\omega(t) \in D$ for all $0 \le t \le N$.
2. (Harmonic function) As a function on $V$, $h^D_E$ is harmonic on $D$, has the value $1$ on $E$ and the value $0$ on $V - (D \cup E)$. It is the only function $V \to \mathbb{R}$ satisfying these three conditions.
3. (Finite sets are left) $h^D_{V-D}(x) = 1$ for every $x \in V$. That is, the probability of leaving $D$ within $N$ steps converges to $1$ as $N$ grows. If $E \subseteq V - D$, then $h^D_E + h^D_{V-(D \cup E)} = 1$.
4. (Dirichlet problem) For every function $g : V - D \to \mathbb{R}$ there is exactly one function $f : V \to \mathbb{R}$ that is harmonic on $D$ and equal to $g$ on $V - D$. For $x \in D$
   $$
   f(x) = \sum_{b \in \partial D} g(b)\, h^D_{\{b\}}(x).
   $$
   Hence the values of $f$ on $D$ are determined by the values of $g$ on $\partial D$ alone. Likewise, for every real-valued function on $\partial D$ there is exactly one real-valued function on $D \cup \partial D$ that is harmonic on $D$ and equal to the given function on $\partial D$, and its values on $D$ are given by the same formula.
5. (Finite networks and first-hitting path spaces) Let $r$ be a natural number, $V = \{1, \dots, r\}$ and $D \ne \emptyset$. Let $P$ be the transition matrix in (7) of the entry on random walk on a network and its path spaces, and put $A = V - D$. Then $P$ and $A$ satisfy the assumptions of (1)–(3) of the entry on boundary value problems for absorbing chains. With $\mathbb{E}_x^A$, $P_x^A$ and $X_T$ as in the entry on first-hitting path spaces, the function $f$ of (4) satisfies $f(x) = \mathbb{E}_x^A(g(X_T))$ for every $x \in D$, and in particular $h^D_E(x) = P_x^A(X_T \in E)$.
:::

## 직관

$D$ 안에서 돌아다니다가 처음으로 $D$ 밖에 발을 디딘 곳을 봅니다. 그곳이 $E$에 들면 상금 $1$을 받는 놀이라고 하면, $h^D_E(x)$는 $x$에서 출발할 때 상금을 받을 확률입니다. 안쪽 점에서의 이 확률은 한 걸음 옮긴 뒤의 확률의 평균입니다. 그래서 조화함수가 됩니다. 상금이 점마다 다른 값 $g(b)$이면 상금의 평균이 (4)의 $f$입니다.

확률을 유한한 시각까지만 말하기로 했으므로 "언젠가 벗어난다"는 "$N$걸음 안에 벗어난다"의 확률이 $N$이 커질 때 갖는 극한으로 정했습니다. 극한이 있는 것은 $N$을 키울수록 확률이 줄지 않기 때문이고, 극한이 $1$인 것은 최대 원리에서 나옵니다. 벗어날 확률의 극한도, 늘 $1$인 상수함수도 $D$에서 조화이고 밖에서 $1$이므로 둘은 같습니다.

이 정리는 두 방향으로 쓸 수 있습니다. 확률을 구할 때는 조화인 함수 하나를 찾아 밖에서의 값을 맞추면 됩니다. 거꾸로 조화함수가 있는지 물을 때는 걷기를 시켜 보면 그 확률이 답을 만들어 줍니다.

## 증명

:::idea
첫걸음으로 나눈 점화식의 양변에서 $N$을 키우면, 이웃이 유한 개이므로 극한과 합을 바꿀 수 있고 극한이 조화라는 것이 나온다. 유일성은 최대 원리의 것이다. (3)과 (4)는 유일성에서 따른다.
:::

:::hint
(1)의 (ii)에서 $x \in D$이면 $\operatorname{pre}_x \eta$가 처음 벗어나는 점은 $\eta$가 처음 벗어나는 점과 같습니다. (4)에서는 $h^D_{\{b\}}$들의 일차결합이 $D$에서 조화이고 $\partial D$에서 $g$와 같다는 것을 봅니다.
:::

:::proof
걷기에 관한 사실은 회로망 위의 걷기와 경로 공간의 번호로 인용한다. $\omega \in \operatorname{Pa}_N(x)$의 값 가운데 $D$에 들지 않는 것이 있으면, $\omega(t) \notin D$인 가장 작은 $t$가 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 꼭 하나 있다. $H$의 조건은 그 $t$에서 $\omega(t) \in E$라는 것과 같다. 정의의 사건을 $x$, $N$, $E$를 밝혀 $H_{E,N}(x)$로 쓴다.

**(1)의 증명.** (i) $x \notin D$이면 가장 작은 $t$는 $0$이고 $\omega(0) = x$이다. 따라서 $x \in E$이면 $H_{E,N}(x) = \operatorname{Pa}_N(x)$이고, 아니면 $\emptyset$이다.

(ii) $x \in D$이고 $N = 0$이면 $\omega(0) = x \notin E$이므로 $H_{E,0}(x) = \emptyset$이다. $y \in \operatorname{nb}(x)$이고 $\eta \in \operatorname{Pa}_N(y)$이면 $\operatorname{pre}_x \eta$의 시각 $0$의 값은 $D$에 들고 시각 $t + 1$의 값은 $\eta(t)$이다. 그래서 $\operatorname{pre}_x \eta \in H_{E,N+1}(x)$인 것은 정확히 $\eta \in H_{E,N}(y)$일 때이다. 걷기의 (3)에 의해 등식이 성립한다.

(iii) $\omega \in \operatorname{Pa}_{N+1}(x)$이고 $\omega|_{\{0, \dots, N\}} \in H_{E,N}(x)$이면 $\omega \in H_{E,N+1}(x)$이다. 걷기의 (2)에 의해 $h^D_{E,N}(x) \le h^D_{E,N+1}(x)$이다. 확률이므로 $0$ 이상 $1$ 이하이다. [[monotone-convergence-theorem]]의 (1)에 의해 극한이 있고 모든 항은 극한 이하이며, 극한은 $1$ 이하이다([[limits-preserve-inequalities]]의 (3)).

(iv) $H_{E \cup E',N}(x)$는 서로소인 $H_{E,N}(x)$와 $H_{E',N}(x)$의 합집합이므로 첫 식이 성립하고, [[limit-of-sum-and-product]]의 (1)로 극한을 취한다. $x \in D$이고 $\omega$가 처음 벗어난 시각이 $t$이면 $t \ge 1$이고 $\omega(t - 1) \in D$, $\omega(t) \in \operatorname{nb}(\omega(t - 1))$이므로 $\omega(t) \in \partial D$이다. 따라서 $H_{E,N}(x)$는 유한집합 $E \cap \partial D$의 원소 $b$마다의 $H_{\{b\},N}(x)$로 조각난다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 $h^D_{E,N}(x)$는 $h^D_{\{b\},N}(x)$의 합이고, 유한 개의 수열의 합의 극한은 극한의 합이다($E \cap \partial D$의 원소의 개수에 대한 귀납법과 [[limit-of-sum-and-product]]의 (1)).

(v) $H_{V-D,N}(x)$의 여집합은 모든 $t$에서 $\omega(t) \in D$인 $\omega$의 집합이다.

**(2)의 증명.** (1)의 (i)에서 $D$ 밖의 값이 나온다. $x \in D$에서 (1)의 (ii)의 양변의 극한을 취한다. 왼쪽은 [[tail-of-a-sequence]]의 (2)에 의해 $h^D_E(x)$로 수렴한다. 오른쪽은 유한 개의 항의 합이므로 [[limit-of-sum-and-product]]의 (1), (5)에 의해 $\sum_{y \in \operatorname{nb}(x)} p(x, y)\, h^D_E(y)$로 수렴한다. 회로망 위의 조화함수의 (1)에 의해 $h^D_E$는 $x$에서 조화이다. $f$도 세 조건을 만족하면 $D$ 밖에서 $f = h^D_E$이다. $D = \emptyset$이면 끝이고, $D \ne \emptyset$이면 $D \cup \partial D$로의 제한에 [[maximum-principle-on-a-network|회로망의 최대 원리와 유일성]]의 (2)를 써서 $D$에서도 같다.

**(3)의 증명.** $h^D_{V-D}$와 상수함수 $1$은 모두 $D$에서 조화이고 $V - D$에서 값이 $1$이다. (2)를 $E = V - D$로 쓰면 둘은 같다. 마지막 식은 (1)의 (iv)이다.

**(4)의 증명.** $V$ 위의 함수 $F = \sum_{b \in \partial D} g(b)\, h^D_{\{b\}}$는 위의 (2)와 회로망 위의 조화함수의 (2)에 의해 $D$에서 조화이고($\partial D$의 원소의 개수에 대한 귀납법), $b' \in \partial D$에서 값이 $g(b')$이다. $D$에서 $F$, $V - D$에서 $g$와 같은 함수를 $f$라 하면 $f$와 $F$는 $D \cup \partial D$에서 같으므로 $f$도 $D$에서 조화이다. 하나뿐이라는 것은 (2)의 증명의 끝과 같다. $D \cup \partial D$ 위의 함수에 대해서는 $F$의 제한과 최대 원리의 (2)를 쓴다. $D = \emptyset$이면 $\partial D = \emptyset$이고 증명할 것이 없다.

**(5)의 증명.** $D \ne V$이므로 $A \ne \emptyset$이다. $(V, c)$가 연결 회로망이므로 [[finite-networks-and-reversible-chains|유한한 회로망과 가역 연쇄]]의 (1)에 의해 $D$의 모든 점에서 $A$의 점으로 갈 수 있다. $A$ 밖의 상태의 개수는 $|D| \ge 1$이다. 따라서 가정이 성립한다. $x \in D$에서 조화라는 것은 회로망 위의 조화함수의 (1)과 회로망과 전도도의 (1)의 (ii)에 의해
$$
\begin{aligned}
f(x) &= \sum_{x' \in D} p(x, x') f(x') \\
&\quad + \sum_{a \in A} p(x, a)\, g(a)
\end{aligned}
$$
라는 것과 같다. 곧 $f$의 $D$로의 제한은 $h = 0$인 $(g, h)$의 경계값 문제의 해이다. 경계값 문제의 (1)과 (2)에 의해 $f(x) = \mathbb{E}_x^A(g(X_T))$이다. $E$에서 $1$이고 $A - E$에서 $0$인 $g$를 쓰면 (2)에 의해 왼쪽은 $h^D_E(x)$이고, 오른쪽은 사건 $\{X_T \in E\}$의 지시확률변수의 기댓값이므로 [[expectation|기댓값]]의 (4)에 의해 $P_x^A(X_T \in E)$이다.
:::

## 예시와 반례

:::example[네 점 회로망에서 1 보다 먼저 2 에 닿을 확률]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $D = \{3, 4\}$, $E = \{2\}$라 합시다. $D$에서 조화이고 $1$에서 $0$, $2$에서 $1$인 함수를 풀면 $h^D_E(3) = \tfrac{4}{7}$, $h^D_E(4) = \tfrac{3}{7}$입니다. $N$걸음 안의 값은 $3$에서 차례로 $0$, $\tfrac{1}{5}$, $\tfrac{6}{25}$, $\tfrac{169}{500}$이고 이 값들은 $\tfrac{4}{7}$을 향해 커집니다.
:::

:::example[바깥 이웃마다 다른 상금]
같은 회로망과 $D$에서 $1$에 닿으면 $7$, $2$에 닿으면 $-14$를 받는다고 합시다. (4)에 의해 $3$에서 출발할 때의 평균은 $7 \cdot \tfrac{3}{7} - 14 \cdot \tfrac{4}{7} = -5$이고, $4$에서 출발할 때의 평균은 $7 \cdot \tfrac{4}{7} - 14 \cdot \tfrac{3}{7} = -2$입니다. $4$에서 확인하면 $\tfrac{1}{4} \cdot 7 + \tfrac{3}{4} \cdot (-5) = -2$로 맞습니다.
:::

:::counterexample[무한한 D 에서 벗어날 확률이 1 보다 작은 반직선]
$\gamma_k = 2^k$인 반직선 회로망([[examples-of-networks|회로망의 예]]의 (2))에서 $D = \{1, 2, 3, \dots\}$이면 $\partial D = \{0\}$입니다. $k \ge 1$에서 오른쪽으로 갈 확률이 $\tfrac{2}{3}$, 왼쪽으로 갈 확률이 $\tfrac{1}{3}$입니다. $v(k) = 2^{-k}$은 $\tfrac{2}{3} \cdot 2^{-k-1} + \tfrac{1}{3} \cdot 2^{-k+1} = 2^{-k}$이므로 $D$에서 조화이고 $v(0) = 1$입니다. $k$에서 출발해 $N$걸음 안에 $0$에 닿을 확률을 $a_N(k)$라 하면 $a_0 \le v$이고, 첫걸음으로 나눈 점화식과 귀납법으로 모든 $N$에서 $a_N \le v$입니다. 그래서 $1$에서 출발하면 $N$을 아무리 키워도 $D$를 벗어날 확률은 $\tfrac{1}{2}$을 넘지 못합니다.
:::

## 확인 질문

:::check[$x \in D$ 가 $D$ 밖에 이웃을 갖지 않으면 $h^D_{E,1}(x)$ 는 얼마인가?]
$0$입니다. (1)의 (ii)에 의해 $h^D_{E,1}(x) = \sum_{y \in \operatorname{nb}(x)} p(x, y)\, h^D_{E,0}(y)$이고, 이웃이 모두 $D$에 들면 항이 모두 $0$입니다. 한 걸음에 벗어날 수 없다는 뜻입니다. 그래도 (3)에 의해 $h^D_{V-D}(x) = 1$입니다.
:::

:::check[$g$ 의 $\partial D$ 밖에서의 값은 왜 안쪽에 영향을 주지 않는가?]
$D$에서 출발한 걷기가 처음으로 $D$ 밖에 디디는 점은 바로 앞 점의 이웃이므로 늘 $\partial D$에 듭니다. $V - D$의 다른 점은 처음 벗어난 점이 될 수 없습니다. 조화의 조건으로 보아도 $x \in D$에서의 식에는 $x$의 이웃의 값만 나오고, 그것들은 $D \cup \partial D$에 있습니다.
:::
