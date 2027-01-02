---
title: 공짜 점심은 없다
title_en: The No-Free-Lunch Theorem
aliases: [공짜 점심 없음 정리, 노 프리 런치 정리, no free lunch theorem]
kind: theorem
field: statistics
msc: ["68Q32"]
level: undergrad
summary: "표본의 길이의 두 배가 되는 개수의 입력이 있으면, 어떤 학습 규칙에도 그 규칙을 실패하게 하는 자료분포가 있다. 정답이 있는데도 내놓은 가설의 위험의 평균이 사분의 일 이상이다. 따라서 입력이 무한히 많으면 모든 함수로 된 가설류는 배울 수 없다."
requires: [supervised-learning-problem, learning-rule-and-pac-learnability, uniform-distribution, choice-function, sum-over-a-finite-set, first-moment-principle, uniform-bound-for-finite-classes]
proof: full
sources:
  - ref: hazan-online-convex-optimization
    loc: "9.1.2절 No free lunch?, Theorem 9.1 (No Free Lunch Theorem), p. 149–150; 9.5절 Exercises, 1번, p. 162"
    checked: original
    note: "모든 정답에 대해 평균하여 1/4 을 얻는 길이 같다. 출처는 원소가 2m > 4 개인 X 전체 위의 균등분포를 쓰고 확률 1/10 이상으로 위험이 1/10 이상이라고 진술한다. 이 항목은 X 의 부분집합 위에서 하고 m = 1 도 넣으며, 수는 1/7 과 1/8 이다. 출처의 알고리즘은 가설 하나를 내놓고 여기서는 가설의 집합을 내놓는 규칙이다. 연습문제 1 은 표본의 길이와 ε 마다 유한한 X 를 잡아 위험의 평균을 1/2 − ε 이상으로 만드는 더 센 꼴이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.2절 The Relation between VC dimension and PAC Learning, Theorem 8, p. 85–86"
    checked: original
    note: "VC 차원이 무한하면 학습가능하지 않다는 정리이고 (2)에 해당한다. 부서지는 점 2m 개 위의 균등분포에서 라벨을 동전으로 정해 오차의 평균이 0.25 임을 보이고, 정확도 0.1 과 확률 0.9 의 학습이 이것과 어긋남을 보인다. 출처는 표본을 모두 맞히는 개념을 내놓는 알고리즘에서 계산하고, 이 항목은 모든 학습 규칙을 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포, 위험 $\operatorname{risk}_\mu$, 가설류, 실현가능, $P_{\mu^m}$, $\mathbb{E}_{\mu^m}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 학습 규칙 $\mathcal{A}$, $\operatorname{risk}_\mu(\mathcal{A}(s)) = \sup_{h \in \mathcal{A}(s)} \operatorname{risk}_\mu(h)$, PAC 학습은 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 것이며, 균등 분포는 [[uniform-distribution|균등 분포]]의 것이다. $X$는 공집합이 아닌 집합이고 라벨의 집합은 $\{0, 1\}$이다.

$C \subseteq X$가 공집합이 아닌 유한집합이고 $f : C \to \{0, 1\}$이 함수일 때, $\{(x, f(x)) : x \in C\}$ 위의 균등 분포를 $\mu_f$로 쓴다. 이것은 $X \times \{0, 1\}$ 위의 자료분포이고, $h : X \to \{0, 1\}$의 $C$로의 제한이 $f$이면 $\operatorname{risk}_{\mu_f}(h) = 0$이다.

1. (규칙을 실패하게 하는 자료분포) $m$이 자연수이고 $C \subseteq X$가 원소를 $2m$개 가지며 $\mathcal{A}$가 학습 규칙이라 하자. 그러면 함수 $f : C \to \{0, 1\}$이 있어
   $$
   \begin{gathered}
   \mathbb{E}_{\mu_f^m}\bigl(\operatorname{risk}_{\mu_f}(\mathcal{A}(s))\bigr) \ge \frac14, \\
   P_{\mu_f^m}\Bigl(\operatorname{risk}_{\mu_f}(\mathcal{A}(s)) \ge \frac18\Bigr) \ge \frac17
   \end{gathered}
   $$
   이다.
2. (배울 수 없는 가설류) $\mathcal{H} \subseteq \{0, 1\}^X$가 가설류이고, 모든 자연수 $m$에 대하여 원소가 $2m$개인 $C \subseteq X$가 있어 모든 함수 $C \to \{0, 1\}$이 $\mathcal{H}$의 어떤 가설의 $C$로의 제한이라 하자. 그러면 $\mathcal{H}$는 실현가능한 경우에 PAC 학습가능하지 않고, 따라서 불가지론적으로도 PAC 학습가능하지 않다.
3. (모든 함수) $X$가 무한집합이면 $\{0, 1\}^X$는 실현가능한 경우에도 PAC 학습가능하지 않다.
:::

:::english
Data distributions, the risk $\operatorname{risk}_\mu$, hypothesis classes, realizability, $P_{\mu^m}$ and $\mathbb{E}_{\mu^m}$ are as in the definition of the supervised learning problem; learning rules $\mathcal{A}$, $\operatorname{risk}_\mu(\mathcal{A}(s)) = \sup_{h \in \mathcal{A}(s)} \operatorname{risk}_\mu(h)$ and PAC learning are as in the definition of learning rules; uniform distributions are as defined earlier. $X$ is a nonempty set and the label set is $\{0, 1\}$.

For a nonempty finite set $C \subseteq X$ and a function $f : C \to \{0, 1\}$, let $\mu_f$ be the uniform distribution on $\{(x, f(x)) : x \in C\}$. It is a data distribution on $X \times \{0, 1\}$, and $\operatorname{risk}_{\mu_f}(h) = 0$ if the restriction of $h : X \to \{0, 1\}$ to $C$ is $f$.

1. (A distribution on which the rule fails) Let $m$ be a natural number, let $C \subseteq X$ have $2m$ elements, and let $\mathcal{A}$ be a learning rule. Then there is a function $f : C \to \{0, 1\}$ with
   $$
   \begin{gathered}
   \mathbb{E}_{\mu_f^m}\bigl(\operatorname{risk}_{\mu_f}(\mathcal{A}(s))\bigr) \ge \frac14, \\
   P_{\mu_f^m}\Bigl(\operatorname{risk}_{\mu_f}(\mathcal{A}(s)) \ge \frac18\Bigr) \ge \frac17 .
   \end{gathered}
   $$
2. (Classes that cannot be learned) Let $\mathcal{H} \subseteq \{0, 1\}^X$ be a hypothesis class such that for every natural number $m$ there is $C \subseteq X$ with $2m$ elements for which every function $C \to \{0, 1\}$ is the restriction to $C$ of some hypothesis in $\mathcal{H}$. Then $\mathcal{H}$ is not PAC learnable in the realizable case, and hence not agnostically PAC learnable.
3. (All functions) If $X$ is infinite, then $\{0, 1\}^X$ is not PAC learnable even in the realizable case.
:::

## 직관

학생이 낱말 이백 개의 뜻을 묻는 시험을 준비하면서 백 개만 보았다고 합시다. 보지 않은 백 개의 뜻이 본 것과 아무 관계가 없다면, 어떤 방법으로 공부했든 보지 않은 낱말에서는 찍는 것과 다를 바 없습니다. 둘 가운데 하나를 고르는 문제라면 평균해서 반은 틀립니다. 전체로는 평균해서 적어도 사분의 일을 틀립니다.

정리에서 $C$의 원소가 낱말이고 $f$가 정답입니다. 정답으로 모든 함수가 가능하면 표본은 나오지 않은 점에 대해 아무것도 알려 주지 않습니다. 정답 $f$와, 나오지 않은 점 하나에서만 $f$와 다른 정답은 똑같은 표본을 줍니다. 규칙은 두 경우에 같은 가설을 내놓으므로 둘 가운데 하나에서는 그 점을 틀립니다.

그러니 무엇이든 배우는 규칙은 없습니다. 배우려면 정답이 될 수 있는 함수를 미리 좁혀 두어야 합니다. (2)는 어느 만큼 좁혀야 하는지도 일러 줍니다. 얼마든지 큰 점의 집합을 골라 그 위의 모든 라벨 붙이기가 가설류에서 나오게 할 수 있다면 아직 덜 좁힌 것입니다.

정리는 규칙마다 나쁜 자료분포가 있다고 할 뿐이고, 모든 규칙이 똑같이 쓸모없다고 하지는 않습니다. 어떤 규칙에 나쁜 자료분포가 다른 규칙에는 좋을 수 있습니다.

## 증명

:::idea
정답 $f$를 하나 고르는 대신 모든 정답에서 위험을 평균한다. 표본에 나오지 않은 점에서는 그 점의 라벨만 뒤집은 정답과 짝지으면 틀리는 횟수의 평균이 정확히 반이다. 평균이 크면 평균 이상인 정답이 있다.
:::

:::hint
길이 $m$인 표본에 나오지 않는 $C$의 점은 적어도 몇 개인가?
:::

:::hint
$c$가 표본에 나오지 않은 점일 때, $f$와 $c$에서만 다른 $f'$은 같은 표본을 준다. 두 정답에서 $c$를 틀린 횟수를 더하면?
:::

:::hint
평균이 $\tfrac14$ 이상이고 값이 $1$을 넘지 않는 확률변수가 $\tfrac18$ 이상일 확률은 얼마나 작을 수 있는가?
:::

:::proof
진술의 첫머리에서 말한 것은 $h$의 제한이 $f$이면 $\mu_f$의 모든 자료점에서 $h(x) = y$라는 것에서 나온다.

**(1)** $K = C \times \{0, 1\}$이라 하자. $K^m$은 유한집합이므로 $\{\mathcal{A}(s) : s \in K^m\}$은 공집합이 아닌 집합으로 된 유한한 집합족이다. [[choice-function|선택함수]]의 (5)에 의해 $s \in K^m$마다 $h_s \in \mathcal{A}(s)$를 하나씩 정할 수 있다. 이때 $\operatorname{risk}_\mu(\mathcal{A}(s)) \ge \operatorname{risk}_\mu(h_s)$이다.

$\Phi$를 함수 $C \to \{0, 1\}$ 전체의 집합, $C^m$을 함수 $\{1, \dots, m\} \to C$ 전체의 집합이라 하자. 둘 다 유한집합이다. $f \in \Phi$와 $u = (u_1, \dots, u_m) \in C^m$에 대하여 $s(f, u) = ((u_1, f(u_1)), \dots, (u_m, f(u_m))) \in K^m$으로 둔다. $f$를 정하면 $u$를 $s(f, u)$로 보내는 것은 $C^m$에서 $\mu_f^m$의 표본공간으로의 전단사이고, 그 공간의 점은 모두 확률이 $(2m)^{-m} = 1/|C^m|$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}_{\mu_f^m}(\operatorname{risk}_{\mu_f}(h_s)) \\
&\quad = \frac{1}{|C^m|} \sum_{u \in C^m} \operatorname{risk}_{\mu_f}(h_{s(f, u)})
\end{aligned}
$$
이다. $c \in C$에 대하여 $e(f, u, c)$를 $h_{s(f, u)}(c) \ne f(c)$이면 $1$, 아니면 $0$이라 하면 $\operatorname{risk}_{\mu_f}(h_{s(f, u)}) = \tfrac{1}{2m} \sum_{c \in C} e(f, u, c)$이다.

위의 기댓값을 $f \in \Phi$에서 평균한 것을 $Q$라 하자. 유한 합의 순서를 바꾸면([[sum-over-a-finite-set|유한집합 위의 합]]의 (7))
$$
\begin{aligned}
Q &= \frac{1}{|C^m|} \sum_{u \in C^m} \frac{1}{2m} \sum_{c \in C} q(u, c), \\
q(u, c) &= \frac{1}{|\Phi|} \sum_{f \in \Phi} e(f, u, c)
\end{aligned}
$$
이다.

$u \in C^m$을 정하고 $c \in C$가 $u_1, \dots, u_m$ 가운데 어느 것도 아니라 하자. $f \in \Phi$에 대하여 $c$에서의 값만 바꾼 함수를 $\tau(f)$라 한다. 곧 $\tau(f)(c) = 1 - f(c)$이고 다른 점에서는 $f$와 같다. $\tau$는 두 번 하면 처음으로 돌아오므로 $\Phi$에서 자신으로의 전단사이다. $u$에 $c$가 나오지 않으므로 $s(\tau(f), u) = s(f, u)$이고, 두 표본에서 내놓은 가설도 같다. 그 가설의 $c$에서의 값은 $f(c)$와 $1 - f(c)$ 가운데 꼭 하나와 다르므로 $e(f, u, c) + e(\tau(f), u, c) = 1$이다. $f$에서 더하면 $2\sum_{f} e(f, u, c) = |\Phi|$이고 $q(u, c) = \tfrac12$이다.

$u_1, \dots, u_m$은 많아야 $m$개의 점이므로 그런 $c$는 $m$개 이상이다. 나머지 $c$에서는 $q(u, c) \ge 0$이다. 따라서 모든 $u$에서 $\tfrac{1}{2m} \sum_{c \in C} q(u, c) \ge \tfrac{1}{2m} \cdot \tfrac{m}{2} = \tfrac14$이고 $Q \ge \tfrac14$이다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (4)에 의해 $\mathbb{E}_{\mu_f^m}(\operatorname{risk}_{\mu_f}(h_s)) \ge Q \ge \tfrac14$인 $f \in \Phi$가 있다. 이 $f$에서 첫째 부등식이 성립한다.

$V(s) = \operatorname{risk}_{\mu_f}(\mathcal{A}(s))$라 하고 $p = P_{\mu_f^m}(V \ge \tfrac18)$이라 하자. $0 \le V \le 1$이므로 $V$는 사건 $\{V \ge \tfrac18\}$에서 $1$ 이하이고 그 밖에서 $\tfrac18$ 이하이다. 따라서
$$
\begin{aligned}
\frac14 &\le \mathbb{E}_{\mu_f^m}(V) \le p + \frac18(1 - p) \\
&= \frac18 + \frac78\,p
\end{aligned}
$$
이고 $p \ge \tfrac17$이다.

**(2)** 어떤 학습 규칙 $\mathcal{A}$가 실현가능한 경우에 $\mathcal{H}$를 PAC 학습한다고 하자. $\varepsilon = \tfrac{1}{10}$, $\delta = \tfrac18$에 대한 자연수 $N$을 잡고 $m = N$으로 둔다. 가정의 $C$에 (1)을 써서 $f$를 얻는다. $f$는 어떤 $h \in \mathcal{H}$의 제한이므로 $\operatorname{risk}_{\mu_f}(h) = 0$이고 $\mu_f$는 $\mathcal{H}$로 실현가능하다. 길이 $m \ge N$인 표본에서
$$
\begin{aligned}
&P_{\mu_f^m}\Bigl(\operatorname{risk}_{\mu_f}(\mathcal{A}(s)) > \frac{1}{10}\Bigr) \\
&\quad \ge P_{\mu_f^m}\Bigl(\operatorname{risk}_{\mu_f}(\mathcal{A}(s)) \ge \frac18\Bigr) \\
&\quad \ge \frac17 > \frac18
\end{aligned}
$$
이다. 상한이 $\tfrac{1}{10}$보다 크면 위험이 $\tfrac{1}{10}$보다 큰 $h \in \mathcal{A}(s)$가 있으므로 이것은 $N$을 잡은 조건에 어긋난다. 불가지론적으로 학습하는 규칙은 실현가능한 경우에도 학습하므로([[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 (1)) 뒷말도 성립한다.

**(3)** 무한집합 $X$가 모든 자연수 $k$에 대하여 원소가 $k$개인 부분집합을 갖는다는 것을 $k$에 관한 귀납법으로 얻는다. $X \ne \emptyset$이므로 $k = 1$에서 성립하고, 원소가 $k$개인 부분집합 $C$는 $X$ 전체가 아니므로 $X - C$의 원소 하나를 더하면 원소가 $k + 1$개인 부분집합이 된다. 모든 $m$에서 $k = 2m$으로 쓴다. 그런 $C$에서 함수 $C \to \{0, 1\}$은 모두 $C$ 밖에서 $0$으로 늘린 $X$ 위의 함수의 제한이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[입력이 둘이고 표본이 하나일 때]
$m = 1$, $C = X = \{1, 2\}$이고, 본 점에는 본 라벨을, 보지 않은 점에는 $0$을 붙이는 한 값 규칙을 생각합니다. $f$가 두 점에서 모두 $1$이면 어느 점이 나와도 다른 점을 틀리므로 위험은 늘 $\tfrac12$입니다. $f$가 모두 $0$이면 위험은 늘 $0$입니다. 나머지 두 정답에서는 표본에 따라 위험이 $0$이거나 $\tfrac12$이고 평균은 $\tfrac14$입니다. 네 정답에서 평균하면 정확히 $\tfrac14$이고, 이것은 증명의 $Q$의 한계에 이릅니다.
:::

:::example[표본을 늘려도 정답의 범위가 함께 커지면]
$X = \mathbb{N}$이고 길이가 백만인 표본을 쓰는 어떤 규칙이 있다고 합시다. (1)을 $m = 10^6$, $C = \{1, \dots, 2 \cdot 10^6\}$에 쓰면 그 규칙에 대해 위험의 평균이 $\tfrac14$ 이상인 정답이 있습니다. 그 정답 하나만 놓고 표본을 더 늘리면 위험은 줄어들 수 있습니다. 그러나 늘린 길이에 대해서는 또 다른 정답이 있습니다.
:::

:::counterexample[입력이 유한 개이면 모든 함수를 배울 수 있다]
$X$가 유한집합이면 (3)은 성립하지 않습니다. $\{0, 1\}^X$는 원소가 $2^{|X|}$개인 유한 가설류이므로 [[uniform-bound-for-finite-classes|유한 가설류의 균등한 어림]]에 의해 경험위험 최소화로 배울 수 있습니다. (1)과 어긋나지 않습니다. (1)은 표본의 길이가 $m$일 때 입력이 $2m$개 이상 있어야 쓸 수 있는데, 표본이 $|X|/2$보다 길면 그런 $C$가 없습니다.
:::

## 확인 질문

:::check[(1)의 $f$는 학습 규칙과 무관하게 잡을 수 있는가?]
없습니다. 정답 $f$를 먼저 정하면, 표본을 보지 않고 언제나 $C$에서 $f$와 같은 가설을 내놓는 규칙의 위험은 $0$입니다. 어려운 정답은 규칙을 본 뒤에 고릅니다.
:::

:::check[동전을 던져 가설을 고르는 방법을 쓰면 정리를 피할 수 있는가?]
표본마다 고를 수 있는 가설의 집합을 $\mathcal{A}(s)$로 보면 (1)이 그대로 성립합니다. 다만 (1)은 $\mathcal{A}(s)$에서 가장 나쁜 가설의 위험을 말합니다. 동전의 결과까지 평균한 위험을 말하려면, 나오지 않은 점을 틀릴 확률이 두 정답에서 더해 $1$이라는 같은 짝짓기를 씁니다.
:::
