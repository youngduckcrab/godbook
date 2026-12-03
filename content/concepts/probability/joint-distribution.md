---
title: 결합분포와 주변분포
title_en: Joint and Marginal Distributions
aliases: [결합분포, 주변분포, 결합 함수, joint distribution, marginal distribution]
kind: definition
field: probability
msc: ["60E05"]
level: undergrad
summary: 같은 이산 확률공간 위의 두 함수 X, Y 를 순서쌍으로 묶은 함수 (X, Y) 의 분포를 결합분포, X 와 Y 각각의 분포를 주변분포라 하고, 여러 함수는 값을 차례로 적은 함수로 묶는다. 주변분포를 결합분포의 합으로 얻는 법, 결합분포를 값의 집합의 곱집합 위로 늘인 확률 질량 함수, 결합분포가 X + Y 같은 함수의 분포를 정한다는 것을 보인다.
requires: [set, subset, set-operations, cartesian-product, absolute-value, function, function-composition, image-and-preimage, operations-on-countable-sets, real-number-arithmetic, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, uniform-distribution, mutually-independent-events, random-variable-and-its-distribution]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, 소절 Joint Distribution Functions and Independence of Random Variables 의 Example 4.10–4.12 (p.141–143), Definition 4.3 (p.142), Example 4.13 (p.143–144); 4.1절 연습문제 35 (p.155), 38, 39 (p.156); 1.2절 연습문제 14 (p.36)
    checked: original
    note: "출처의 Definition 4.3(p.142)은 X_i 의 결과의 집합이 R_i 일 때 결합 확률변수 X̄ = (X_1, …, X_n) 의 표본공간을 곱집합 R_1 × ⋯ × R_n 으로 두고, 그 결과마다의 확률을 주는 함수를 결합분포(joint distribution function)라 한다. 출처 Example 4.11(p.142)은 일어날 수 없는 결과에 확률 0 을 준다('We assign probability 0 to the other 16 outcomes'). 이 항목은 결합분포를 묶은 함수의 값의 집합 위의 분포로 정의하고, 출처처럼 곱집합 위로 0 을 주어 늘인 것을 (3)에 둔다. 여러 함수를 묶은 것은 출처의 순서 있는 n-튜플 대신 {1, …, n} 위의 함수로 쓴다. '주변분포'(marginal distributions)는 출처 Example 4.13(p.143)이 쓰는 이름이다. 예시 '여섯 개의 결과 위의 두 확률변수'는 출처 Example 4.13 이 결합분포를 표로 적고 주변분포를 구하는 것, 4.1절 연습문제 38(p.156)이 X + Y 의 분포를 묻는 것, 연습문제 39(p.156)가 Table 4.6 의 결합분포에서 사건의 확률과 Z = XY 의 분포를 묻는 것과 같은 발상이다. 반례 '주변분포가 같고 결합분포가 다른 예'는 4.1절 연습문제 35(p.155)가 되돌려 넣는 뽑기와 되돌려 넣지 않는 뽑기에서 두 번 뽑은 수의 분포와 독립을 묻는 것과 같은 종류의 비교이다(두 경우에 주변분포는 같고 결합분포는 다르다). 확인 질문 '$\\Omega = \\{1, 2, 3\\}$ 위의 균등 확률공간에서 $X(\\omega) = \\omega$, $Y(\\omega) = \\omega^2$이면 (3)의 $p$는 곱집합의 몇 점에서 $0$이 아닌가?'의 Y 는 출처 1.2절 연습문제 14(p.36)의 Z = X² 와 같은 꼴의 함수이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(Example 4.11 의 확률 0 대목 대조, 경계 경우 확률 0 인 값·상수 함수). 독립 검토 없음."
added: 2026-12-02
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X \in B\}$, 분포 $m_X$, 분포를 따른다, 같은 분포를 갖는다, 합성 $\varphi(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 곱집합은 [[cartesian-product|곱집합]]의 것이고, 사건의 열의 교집합 $\bigcap_{k=1}^{n} A_k$는 [[mutually-independent-events|여러 사건의 독립]]의 것이다. $\operatorname{Seq}(A_1, \dots, A_n)$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 것이고, 이 항목에서도 같은 뜻으로 쓴다. 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**두 함수의 결합분포.** $S$, $T$를 집합, $X : \Omega \to S$와 $Y : \Omega \to T$를 함수라 하자. $\omega$에서의 값이 $(X(\omega), Y(\omega))$인 함수 $\Omega \to S \times T$를 $(X, Y)$로 쓰고, 그 분포 $m_{(X, Y)}$를 $X$와 $Y$의 **결합분포**(joint distribution)라 한다. 이때 $X$의 분포 $m_X$와 $Y$의 분포 $m_Y$를 **주변분포**(marginal distribution)라 한다. $B \subseteq S$, $C \subseteq T$이면 $P(\{X \in B\} \cap \{Y \in C\})$를 $P(X \in B, Y \in C)$로 쓰고, $x \in S$, $y \in T$이면 $P(\{X = x\} \cap \{Y = y\})$를 $P(X = x, Y = y)$로 쓴다.

**여러 함수의 결합분포.** $n$을 자연수, $W$를 집합이라 하고, $1 \le i \le n$인 정수 $i$마다 함수 $X_i : \Omega \to W$가 정해져 있다고 하자. 모든 $i$에서 $A_i = W$인 $\operatorname{Seq}(A_1, \dots, A_n)$, 곧 $\{1, \dots, n\}$에서 $W$로의 함수 전체의 집합을 $\operatorname{Seq}(W, \dots, W)$로 쓴다. $\omega$에서의 값이 "$i$에서의 값이 $X_i(\omega)$인 함수 $\{1, \dots, n\} \to W$"인 함수 $\Omega \to \operatorname{Seq}(W, \dots, W)$를 $X_1, \dots, X_n$의 **결합 함수**라 하고 $\vec{X}$로 쓴다. 곧 $\vec{X}(\omega)(i) = X_i(\omega)$이다. 그 분포 $m_{\vec{X}}$를 $X_1, \dots, X_n$의 **결합분포**라 한다. $1 \le i \le n$마다 $B_i \subseteq W$이면 사건의 열 $\{X_1 \in B_1\}, \dots, \{X_n \in B_n\}$의 교집합 $\bigcap_{i=1}^{n} \{X_i \in B_i\}$의 확률을 $P(X_1 \in B_1, \dots, X_n \in B_n)$으로 쓰고, $x_1, \dots, x_n \in W$이면 $\bigcap_{i=1}^{n} \{X_i = x_i\}$의 확률을 $P(X_1 = x_1, \dots, X_n = x_n)$으로 쓴다.

다음이 성립한다. 아래에서 $S$, $T$, $X$, $Y$와 $n$, $W$, $X_1, \dots, X_n$, $\vec{X}$는 위와 같다.

1. (묶은 함수가 정하는 사건)
   - (i) $B \subseteq S$, $C \subseteq T$이면 $\{(X, Y) \in B \times C\} = \{X \in B\} \cap \{Y \in C\}$이다. 따라서 $(x, y) \in S \times T$이면 $P((X, Y) = (x, y)) = P(X = x, Y = y)$이다. 또 $(X, Y)(\Omega) \subseteq X(\Omega) \times Y(\Omega)$이다.
   - (ii) $1 \le i \le n$마다 $B_i \subseteq W$이면 $\{\vec{X} \in \operatorname{Seq}(B_1, \dots, B_n)\} = \bigcap_{i=1}^{n} \{X_i \in B_i\}$이다. 따라서 $g \in \operatorname{Seq}(W, \dots, W)$이면 $P(\vec{X} = g) = P(X_1 = g(1), \dots, X_n = g(n))$이다. 또 $\vec{X}(\Omega) \subseteq \operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$이다.
2. (주변분포)
   - (i) $B \subseteq S$이면
     $$
     \begin{aligned}
     &P(X \in B) \\
     &= \sum_{y \in Y(\Omega)} P(X \in B, Y = y)
     \end{aligned}
     $$
     이다. 특히 $x \in S$이면 $P(X = x) = \sum_{y \in Y(\Omega)} P(X = x, Y = y)$이고, 같은 까닭으로 $y \in T$이면 $P(Y = y) = \sum_{x \in X(\Omega)} P(X = x, Y = y)$이다.
   - (ii) $1 \le i \le n$이고 $B \subseteq W$이며 $G = \{h \in \vec{X}(\Omega) : h(i) \in B\}$이면
     $$
     P(X_i \in B) = \sum_{g \in G} m_{\vec{X}}(g)
     $$
     이다.
   - (iii) $(\Omega', m')$이 이산 확률공간이고 $X' : \Omega' \to S$, $Y' : \Omega' \to T$가 함수이며 $(X, Y)$와 $(X', Y')$이 같은 분포를 가지면, $X$와 $X'$이 같은 분포를 갖고 $Y$와 $Y'$이 같은 분포를 갖는다.
3. (곱집합 위로 늘인 결합분포) $(x, y) \in X(\Omega) \times Y(\Omega)$에서의 값이 $P(X = x, Y = y)$인 함수를 $p$라 하면 $(X(\Omega) \times Y(\Omega), p)$는 이산 확률공간이고 $(X, Y)$는 이것을 따른다. $(x, y) \notin (X, Y)(\Omega)$이면 $p(x, y) = 0$이다. 같은 방법으로 $g \in \operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$에서의 값이 $P(\vec{X} = g)$인 함수를 $q$라 하면 $(\operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega)), q)$는 이산 확률공간이고 $\vec{X}$는 이것을 따른다.
4. (결합분포가 정하는 분포) $U$가 집합이고 $\varphi : S \times T \to U$가 함수이면 $\varphi \circ (X, Y)$를 $\varphi(X, Y)$로 쓴다. $u \in U$이면
   $$
   \begin{aligned}
   &P(\varphi(X, Y) = u) \\
   &= \sum_{z \in (X, Y)(\Omega) \cap \varphi^{-1}(\{u\})} m_{(X, Y)}(z)
   \end{aligned}
   $$
   이다. (2)의 (iii)의 $(X', Y')$에 대하여 $(X, Y)$와 $(X', Y')$이 같은 분포를 가지면 $\varphi(X, Y)$와 $\varphi(X', Y')$도 같은 분포를 갖는다. 특히 $X$, $Y$가 확률변수이면 $\omega$에서의 값이 $X(\omega) + Y(\omega)$, $X(\omega)\,Y(\omega)$인 확률변수 $X + Y$, $XY$는 $\varphi(s, t) = s + t$, $\varphi(s, t) = st$인 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$에 대한 $\varphi(X, Y)$이므로, 그 분포는 결합분포로 위와 같이 정해진다. $\varphi : \operatorname{Seq}(W, \dots, W) \to U$에 대한 $\varphi(\vec{X}) = \varphi \circ \vec{X}$도 같다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and the events $\{X \in B\}$ determined by a function, the distribution $m_X$, having a given distribution, being identically distributed, and the composite $\varphi(X)$ are as in the entry on random variables and their distributions. Cartesian products are as in the entry of that name, and the intersection $\bigcap_{k=1}^{n} A_k$ of a sequence of events is as in the entry on mutual independence of events. $\operatorname{Seq}(A_1, \dots, A_n)$ is as in the entry on subsets, images, and products of countable sets and is used here in the same sense. Sums of nonnegative terms over a set are as in the entry of that name. Below, $(\Omega, m)$ is a discrete probability space and $P$ its probability.

**Joint distribution of two functions.** Let $S$, $T$ be sets and $X : \Omega \to S$, $Y : \Omega \to T$ functions. The function $\Omega \to S \times T$ whose value at $\omega$ is $(X(\omega), Y(\omega))$ is written $(X, Y)$, and its distribution $m_{(X, Y)}$ is called the **joint distribution** of $X$ and $Y$. The distribution $m_X$ of $X$ and the distribution $m_Y$ of $Y$ are then called the **marginal distributions**. For $B \subseteq S$, $C \subseteq T$, $P(\{X \in B\} \cap \{Y \in C\})$ is written $P(X \in B, Y \in C)$, and for $x \in S$, $y \in T$, $P(\{X = x\} \cap \{Y = y\})$ is written $P(X = x, Y = y)$.

**Joint distribution of several functions.** Let $n$ be a natural number and $W$ a set, and suppose that for each integer $i$ with $1 \le i \le n$ a function $X_i : \Omega \to W$ is given. The set $\operatorname{Seq}(A_1, \dots, A_n)$ with $A_i = W$ for all $i$, that is, the set of all functions $\{1, \dots, n\} \to W$, is written $\operatorname{Seq}(W, \dots, W)$. The function $\Omega \to \operatorname{Seq}(W, \dots, W)$ whose value at $\omega$ is "the function $\{1, \dots, n\} \to W$ whose value at $i$ is $X_i(\omega)$" is called the **joint function** of $X_1, \dots, X_n$ and written $\vec{X}$; that is, $\vec{X}(\omega)(i) = X_i(\omega)$. Its distribution $m_{\vec{X}}$ is called the **joint distribution** of $X_1, \dots, X_n$. If $B_i \subseteq W$ for $1 \le i \le n$, the probability of the intersection $\bigcap_{i=1}^{n} \{X_i \in B_i\}$ of the sequence of events $\{X_1 \in B_1\}, \dots, \{X_n \in B_n\}$ is written $P(X_1 \in B_1, \dots, X_n \in B_n)$, and for $x_1, \dots, x_n \in W$ the probability of $\bigcap_{i=1}^{n} \{X_i = x_i\}$ is written $P(X_1 = x_1, \dots, X_n = x_n)$.

The following hold. Below, $S$, $T$, $X$, $Y$ and $n$, $W$, $X_1, \dots, X_n$, $\vec{X}$ are as above.

1. (Events determined by the combined function)
   - (i) If $B \subseteq S$, $C \subseteq T$, then $\{(X, Y) \in B \times C\} = \{X \in B\} \cap \{Y \in C\}$. Hence for $(x, y) \in S \times T$, $P((X, Y) = (x, y)) = P(X = x, Y = y)$. Also $(X, Y)(\Omega) \subseteq X(\Omega) \times Y(\Omega)$.
   - (ii) If $B_i \subseteq W$ for $1 \le i \le n$, then $\{\vec{X} \in \operatorname{Seq}(B_1, \dots, B_n)\} = \bigcap_{i=1}^{n} \{X_i \in B_i\}$. Hence for $g \in \operatorname{Seq}(W, \dots, W)$, $P(\vec{X} = g) = P(X_1 = g(1), \dots, X_n = g(n))$. Also $\vec{X}(\Omega) \subseteq \operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$.
2. (Marginal distributions)
   - (i) If $B \subseteq S$, then
     $$
     \begin{aligned}
     &P(X \in B) \\
     &= \sum_{y \in Y(\Omega)} P(X \in B, Y = y)
     \end{aligned}
     $$
     In particular, for $x \in S$, $P(X = x) = \sum_{y \in Y(\Omega)} P(X = x, Y = y)$, and for the same reason, for $y \in T$, $P(Y = y) = \sum_{x \in X(\Omega)} P(X = x, Y = y)$.
   - (ii) If $1 \le i \le n$, $B \subseteq W$, and $G = \{h \in \vec{X}(\Omega) : h(i) \in B\}$, then
     $$
     P(X_i \in B) = \sum_{g \in G} m_{\vec{X}}(g).
     $$
   - (iii) If $(\Omega', m')$ is a discrete probability space, $X' : \Omega' \to S$ and $Y' : \Omega' \to T$ are functions, and $(X, Y)$ and $(X', Y')$ are identically distributed, then $X$ and $X'$ are identically distributed and $Y$ and $Y'$ are identically distributed.
3. (Joint distribution extended to the product set) If $p$ is the function whose value at $(x, y) \in X(\Omega) \times Y(\Omega)$ is $P(X = x, Y = y)$, then $(X(\Omega) \times Y(\Omega), p)$ is a discrete probability space and $(X, Y)$ has this distribution. If $(x, y) \notin (X, Y)(\Omega)$, then $p(x, y) = 0$. In the same way, if $q$ is the function whose value at $g \in \operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$ is $P(\vec{X} = g)$, then $(\operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega)), q)$ is a discrete probability space and $\vec{X}$ has this distribution.
4. (Distributions determined by the joint distribution) If $U$ is a set and $\varphi : S \times T \to U$ a function, $\varphi \circ (X, Y)$ is written $\varphi(X, Y)$. For $u \in U$,
   $$
   \begin{aligned}
   &P(\varphi(X, Y) = u) \\
   &= \sum_{z \in (X, Y)(\Omega) \cap \varphi^{-1}(\{u\})} m_{(X, Y)}(z).
   \end{aligned}
   $$
   For $(X', Y')$ as in (2)(iii), if $(X, Y)$ and $(X', Y')$ are identically distributed, so are $\varphi(X, Y)$ and $\varphi(X', Y')$. In particular, if $X$, $Y$ are random variables, the random variables $X + Y$ and $XY$ whose values at $\omega$ are $X(\omega) + Y(\omega)$ and $X(\omega)\,Y(\omega)$ are $\varphi(X, Y)$ for $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$ given by $\varphi(s, t) = s + t$ and $\varphi(s, t) = st$, so their distributions are determined by the joint distribution as above. The same holds for $\varphi(\vec{X}) = \varphi \circ \vec{X}$ with $\varphi : \operatorname{Seq}(W, \dots, W) \to U$.
:::

## 직관

한 실험에서 여러 양을 함께 잴 때가 많습니다. 학생 한 명을 뽑아 키와 몸무게를 함께 적으면, "키가 이만큼이고 몸무게가 저만큼인 학생의 비율"을 적은 표는 키의 표와 몸무게의 표를 따로 갖고 있는 것으로는 알 수 없는 것까지 알려 줄 수 있습니다. 두 값을 순서쌍으로 묶은 함수의 분포가 결합분포이고, 그 표의 행이나 열을 더하면 키만의 표와 몸무게만의 표가 나옵니다((2)의 (i)). 그래서 따로 본 분포를 주변분포라 부릅니다.

거꾸로 주변분포 둘만으로는 결합분포가 정해지지 않을 수 있습니다(아래 반례). $X + Y$처럼 두 값을 함께 쓰는 양의 분포는 결합분포가 정하므로((4)), 주변분포만 알아서는 그 분포를 구할 수 없을 수 있습니다. 함수 여러 개는 값을 차례로 적은 함수 $\vec{X}(\omega)$로 묶고, 그 분포가 함께 일어나는 값들의 확률을 모두 담습니다.

## 성질의 증명

:::proof
[[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (2)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (3)"처럼 쓴다.

**1의 증명.** (i) $\omega \in \Omega$에 대하여 $(X(\omega), Y(\omega)) \in B \times C$인 것은 [[cartesian-product|곱집합]]의 정의에 의해 정확히 $X(\omega) \in B$이고 $Y(\omega) \in C$일 때이다. $B = \{x\}$, $C = \{y\}$이면 $\{x\} \times \{y\} = \{(x, y)\}$이므로 둘째 문장이 나온다. $\omega \in \Omega$이면 $X(\omega) \in X(\Omega)$, $Y(\omega) \in Y(\Omega)$이므로 셋째 문장이 나온다.

(ii) $\omega \in \Omega$에 대하여 $\vec{X}(\omega) \in \operatorname{Seq}(B_1, \dots, B_n)$인 것은 $\operatorname{Seq}$의 정의에 의해 정확히 모든 $i$에서 $\vec{X}(\omega)(i) = X_i(\omega) \in B_i$일 때이고, [[mutually-independent-events|여러 사건의 독립]]의 진술에 의해 이것은 $\omega \in \bigcap_{i=1}^{n} \{X_i \in B_i\}$와 같다. $h \in \operatorname{Seq}(\{g(1)\}, \dots, \{g(n)\})$인 것은 정확히 모든 $i$에서 $h(i) = g(i)$일 때, 곧 [[function]]에 의해 $h = g$일 때이므로 $\operatorname{Seq}(\{g(1)\}, \dots, \{g(n)\}) = \{g\}$이고, $B_i = \{g(i)\}$로 두면 둘째 문장이 나온다. $\omega \in \Omega$이면 모든 $i$에서 $\vec{X}(\omega)(i) = X_i(\omega) \in X_i(\Omega)$이므로 셋째 문장이 나온다.

**2의 증명.** (i) $\omega \in \{X \in B\}$에 $Y(\omega) \in Y(\Omega)$를 대응시키는 함수 $\{X \in B\} \to Y(\Omega)$의 $y$ 위의 섬유는 $E_y = \{X \in B\} \cap \{Y = y\}$이다. 합의 (8)에 의해
$$
\begin{aligned}
P(X \in B) &= \sum_{\omega \in \{X \in B\}} m(\omega) \\
&= \sum_{y \in Y(\Omega)} \sum_{\omega \in E_y} m(\omega)
\end{aligned}
$$
이고, 안쪽 합은 $P(E_y) = P(X \in B, Y = y)$이다. $B = \{x\}$로 두면 둘째 문장이 나오고, $X$와 $Y$의 자리를 바꾸어 같은 논법을 쓰면 셋째 문장이 나온다.

(ii) $g$에 $g(i)$를 대응시키는 함수 $\operatorname{pr}_i : \operatorname{Seq}(W, \dots, W) \to W$에 대하여 모든 $\omega$에서 $\operatorname{pr}_i(\vec{X}(\omega)) = X_i(\omega)$이므로 $X_i = \operatorname{pr}_i(\vec{X})$이다. 분포의 (6)에 의해 $\{X_i \in B\} = \{\vec{X} \in \operatorname{pr}_i^{-1}(B)\}$이고, 분포의 (2)를 $\vec{X}$와 $\operatorname{pr}_i^{-1}(B)$에 쓰면 $\operatorname{pr}_i^{-1}(B) \cap \vec{X}(\Omega) = G$이므로 식이 나온다.

(iii) $\operatorname{pr}_S(s, t) = s$, $\operatorname{pr}_T(s, t) = t$인 함수 $\operatorname{pr}_S : S \times T \to S$, $\operatorname{pr}_T : S \times T \to T$에 대하여 $X = \operatorname{pr}_S((X, Y))$, $X' = \operatorname{pr}_S((X', Y'))$, $Y = \operatorname{pr}_T((X, Y))$, $Y' = \operatorname{pr}_T((X', Y'))$이므로 분포의 (6)의 마지막 문장에서 나온다.

**3의 증명.** $R = X(\Omega) \times Y(\Omega)$라 하자. 분포의 (1)과 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)에 의해 $R$은 가산이다. (1)의 (i)에 의해 $z \in R$에서 $p(z) = P((X, Y) = z)$이고, 이 값은 $0$ 이상이며 $(X, Y)(\Omega) \subseteq R$이다. $z \in R - (X, Y)(\Omega)$이면 분포의 (1)에 의해 $p(z) = 0$이므로, 합의 (3)의 등호 부분과 분포의 (2)에 의해
$$
\sum_{z \in R} p(z) = \sum_{z \in (X, Y)(\Omega)} m_{(X, Y)}(z) = 1
$$
이다. 그래서 $(R, p)$는 이산 확률공간이고, $z \in R$에서 $P((X, Y) = z) = p(z)$이므로 $(X, Y)$는 이것을 따른다. 여러 함수의 경우는 $R$ 대신 $\operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$를 쓰고, 가산성은 그 항목의 (4)의 (iii), 포함은 (1)의 (ii)에서 얻어 같은 논법을 쓴다.

**4의 증명.** 분포의 (6)을 함수 $(X, Y) : \Omega \to S \times T$와 $\varphi$에 쓴 것이다. 같은 분포에 관한 문장도 분포의 (6)의 마지막 문장이다. $X + Y$, $XY$는 모든 $\omega$에서 값이 $\varphi((X, Y)(\omega))$와 같으므로 [[function]]에 의해 그 합성과 같은 함수이다. $\vec{X}$에 대해서도 분포의 (6)을 그대로 쓴다.
:::

## 예시와 반례

:::example[여섯 개의 결과 위의 두 확률변수]
$\Omega = \{1, \dots, 6\}$ 위의 균등 확률공간에서 $X(\omega)$는 $\omega \le 3$이면 $0$, $\omega \ge 4$이면 $1$이고, $Y(\omega) = |\omega - 3|$이라 합시다. $\omega = 1, \dots, 6$에서 $(X, Y)$의 값은 차례로
$$
\begin{gathered}
(0, 2),\ (0, 1),\ (0, 0), \\
(1, 1),\ (1, 2),\ (1, 3)
\end{gathered}
$$
이고 모두 다르므로, [[uniform-distribution|균등 분포]]의 (2)에 의해 결합분포는 이 여섯 점에서 값이 $1/6$입니다. (2)의 (i)에 의해 $P(Y = 1) = P(X = 0, Y = 1) + P(X = 1, Y = 1) = 2/6$이고, 마찬가지로 $P(Y = 0) = P(Y = 3) = 1/6$, $P(Y = 2) = 2/6$, $P(X = 0) = P(X = 1) = 3/6$입니다. (4)에 의해 $X + Y$의 값은 차례로 $2, 1, 0, 2, 3, 4$이므로 $P(X + Y = 2) = 2/6$이고 $0, 1, 3, 4$에서는 $1/6$입니다. (3)의 곱집합 $\{0, 1\} \times \{0, 1, 2, 3\}$은 원소가 $8$개이고, 그 가운데 $(0, 3)$과 $(1, 0)$에서 $p$의 값은 $0$입니다.
:::

:::counterexample[주변분포가 같고 결합분포가 다른 예]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서 $U$를 $\{1, 2\}$의 지시확률변수, $V$를 $\{1, 3\}$의 지시확률변수라 합시다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (7)에 의해 $P(U = 1) = P(U = 0) = 1/2$이고 $P(V = 1) = P(V = 0) = 1/2$이므로 $U$와 $V$는 같은 분포를 갖습니다. 그래서 $(U, V)$와 $(U, U)$는 첫째 주변분포도 둘째 주변분포도 같습니다. 그러나 $(U, V)$의 값은 $\omega = 1, 2, 3, 4$에서 $(1, 1), (1, 0), (0, 1), (0, 0)$이어서 각각 확률이 $1/4$이고, $(U, U)$의 값은 $(1, 1)$과 $(0, 0)$뿐이어서 각각 확률이 $1/2$입니다. 합의 분포도 다릅니다. $U + V$는 $0, 1, 2$에서 확률이 $1/4, 1/2, 1/4$이고, $U + U$는 $0$과 $2$에서 확률이 $1/2$씩입니다.
:::

## 확인 질문

:::check[$\Omega = \{1, 2, 3\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y(\omega) = \omega^2$이면 (3)의 $p$는 곱집합의 몇 점에서 $0$이 아닌가?]
세 점입니다. $(X, Y)(\Omega) = \{(1, 1), (2, 4), (3, 9)\}$이고 이 세 점에서 $p$의 값은 $1/3$입니다. $X(\Omega) \times Y(\Omega) = \{1, 2, 3\} \times \{1, 4, 9\}$의 나머지 여섯 점은 $(X, Y)(\Omega)$ 밖에 있으므로 (3)에 의해 $p$의 값이 $0$입니다.
:::

:::check[반례의 $U$, $V$에서 $U(\omega) = V(\omega)$인 결과 전체의 확률과, $U(\omega) = U(\omega)$인 결과 전체의 확률은?]
$U(\omega) = V(\omega)$인 결과는 $1$과 $4$이므로 확률은 $1/2$이고, $U(\omega) = U(\omega)$는 모든 결과에서 성립하므로 확률은 $1$입니다. 두 사건은 각각 $\varphi(s, t)$가 $s = t$일 때 $1$, 아닐 때 $0$인 함수에 대한 $\{\varphi(U, V) = 1\}$, $\{\varphi(U, U) = 1\}$이고, (4)에 의해 이 확률은 결합분포가 정합니다. 주변분포가 같아도 이 확률이 다를 수 있습니다.
:::
