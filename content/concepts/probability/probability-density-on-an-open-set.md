---
title: 열린집합 위의 확률밀도와 사건
title_en: Probability Densities on Open Sets
aliases: [확률밀도, 확률밀도함수, 밀도, 밀도가 있는 확률모형, 균등밀도, 밀도에 관한 사건, probability density, probability density function, pdf, density on an open set, uniform density, event for a density]
kind: definition
field: probability
msc: ["60A05", "60E05"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위에서 상자마다 적분가능하고 값이 0 이상이며 적분이 1 인 함수를 밀도라 하고, 지시함수가 상자마다 적분가능한 부분집합을 사건이라 하여 그 위의 밀도의 적분을 확률로 정한다. 사건인지는 경계로 판정된다. 사건은 유한 번의 집합 연산에 닫혀 있지만 가산합집합에는 닫혀 있지 않고, 연속함수의 수준집합도 언제나 사건인 것은 아니다. 확률의 덧셈과 연속성, 같은 확률을 주는 밀도끼리 어디까지 같은지, 구간 위의 누적확률을 함께 적는다."
requires: [euclidean-metric-on-rn, closed-box-in-rn, integral-on-an-open-set, decreasing-limits-of-integrals, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, null-set-in-rn, null-sets-and-content-zero, set-of-content-zero, riemann-lebesgue-criterion-in-rn, consequences-of-the-lebesgue-criterion-in-rn, boundary, indicator-function, discrete-probability-space, change-of-variables-on-open-sets, compact-space, distance-to-a-set, rationals-are-countable, geometric-series, riemann-integral-on-a-box-in-low-dimensions, fundamental-theorem-of-calculus-second-form, intermediate-value-theorem]
sources:
  - ref: guney-theory-of-statistics
    loc: "1.2절의 Theorem 1.10 (p.4); 2.1절 Definitions, Definition 2.5 (p.9); 2.2절의 Theorem 2.9, Corollary 2.10 (p.10); 4.1절 Definitions, Definition 4.1 (p.25)"
    checked: original
    note: "출처 Definition 2.5 의 2번은 분포함수가 0 이상인 적분가능 함수의 적분으로 적히는 확률변수를 (절대)연속이라 하고 그 함수를 확률밀도함수라 부르며, 밀도가 연속인 점에서 분포함수의 미분계수가 밀도의 값과 같다고 적는다. Definition 4.1 은 모든 보렐집합의 확률이 적분으로 적히는 0 이상의 함수를 결합밀도라 한다. 이 항목은 측도와 보렐집합을 쓰지 않고, 표본공간을 열린집합으로 두고 리만 적분의 상한으로 확률을 정한다. 그래서 확률을 말할 수 있는 집합을 사건으로 따로 정하고, 진술 (1)–(8)과 (10)은 앞 항목들의 적분으로 직접 증명한다. (9)는 Definition 2.5 의 2번이 적는 두 식을 이 틀에서 증명한 것이다. Theorem 1.10(p.4)은 단조인 사건열의 확률의 극한이고, (6)은 극한 집합도 사건이라는 가정을 붙인 꼴이다. 둘째 확인 질문도 이것에 관한 것이다. Corollary 2.10(p.10)은 분포함수가 연속이면 한 점의 확률이 0 이라고 적으며, 반례 '확률이 0 이지만 공집합이 아닌 사건'과 같은 사실이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 닫힌 상자와 비퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. $\mathcal{K}(U)$, 상자마다 적분가능, $\int_U f$, $U$에서 뺄 수 있는 집합, 실수의 열린집합을 $\mathbb{R}^1$의 열린집합으로 읽는 약속은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, "$U$의 상자마다 영집합"은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이다. 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, 경계 $\partial A$는 $\mathbb{R}^n$에서의 [[boundary|경계]]이며, 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 공집합이 아닌 열린집합이다. 함수 $X : U \to \mathbb{R}$와 실수 $c$에 대하여 $\{X \le c\} = \{x \in U : X(x) \le c\}$로 쓰고, $\{X < c\}$, $\{X = c\}$ 따위도 같은 방법으로 쓴다.

**밀도.** 함수 $p : U \to \mathbb{R}$가 $U$에서 상자마다 적분가능하고 $0 \le p$이며 $\int_U p = 1$일 때 $p$를 $U$ 위의 **밀도**(probability density)라 한다. $p$는 연속이 아니어도 되고 유계가 아니어도 된다.

**사건과 확률.** $A \subseteq U$의 지시함수 $\chi_A : U \to \mathbb{R}$가 $U$에서 상자마다 적분가능할 때 $A$를 ($U$의) **사건**(event)이라 한다. 사건인지는 $U$만으로 정해지고 밀도에 따르지 않는다. $p$가 $U$ 위의 밀도이고 $A$가 사건이면
$$
P(A) = \int_U \chi_A\,p
$$
로 두고 $A$의 **확률**이라 한다. 밀도를 밝혀야 하면 $P_p(A)$로 쓴다. 사건이 아닌 집합에는 확률을 정하지 않는다. 이 사건과 확률은 [[discrete-probability-space|이산 확률공간]]의 것과 다른 개념이고, 이름만 같다.

다음이 성립한다. (5)–(8)에서 $p$는 $U$ 위의 밀도이다.

1. (불연속점으로 하는 판정) 함수 $f : U \to \mathbb{R}$가 상자마다 적분가능한 것은 정확히, $f$가 $U$에 포함되는 모든 비퇴화 닫힌 상자에서 유계이고 $f$가 불연속인 $U$의 점 전체의 집합이 $U$의 상자마다 영집합일 때이다.
2. (사건의 판정) $A \subseteq U$에 대하여 다음 셋은 서로 같다. (가) $A$는 사건이다. (나) $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $A \cap R$은 조르당 가측이다. (다) $\partial A \cap U$는 $U$의 상자마다 영집합이다.
3. (사건의 연산과 예)
   - (i) $\emptyset$과 $U$는 사건이다. $A$, $B$가 사건이면 $A \cup B$, $A \cap B$, $A - B$, $U - A$도 사건이다. 따라서 유한 개의 사건의 합집합과 교집합도 사건이다.
   - (ii) $S \subseteq \mathbb{R}^n$이 조르당 가측이면 $S \cap U$는 사건이다. 특히 $U$에 포함되는 닫힌 상자(퇴화여도 된다)와 $\mathcal{K}(U)$의 원소는 사건이고, $p$가 $U$ 위의 밀도이며 $K \in \mathcal{K}(U)$이면 $P(K) = \int_K p$이다.
   - (iii) $U$에서 뺄 수 있는 집합은 사건이다.
4. (연속함수의 수준집합)
   - (i) $X : U \to \mathbb{R}$가 연속이고 $c$가 실수이며 $\{X = c\}$가 $U$의 상자마다 영집합이면, $\{X = c\}$, $\{X \le c\}$, $\{X < c\}$, $\{X \ge c\}$, $\{X > c\}$는 모두 사건이다.
   - (ii) (초평면) $a \in \mathbb{R}^n$이 영벡터가 아니고 $c$가 실수이면 $\{x \in U : a_1x_1 + \cdots + a_nx_n = c\}$는 $U$에서 뺄 수 있는 집합이다. 따라서 $X(x) = a_1x_1 + \cdots + a_nx_n$은 모든 $c$에서 (i)의 가정을 만족한다.
5. (확률의 성질) $A$, $B$, $A_1, \dots, A_N$은 사건이다.
   - (i) $0 \le P(A) \le 1$, $P(\emptyset) = 0$, $P(U) = 1$, $P(U - A) = 1 - P(A)$이다. $A \subseteq B$이면 $P(A) \le P(B)$이다.
   - (ii) $P(A \cup B) + P(A \cap B) = P(A) + P(B)$이다. $P(A_1 \cup \dots \cup A_N) \le \sum_{i=1}^{N} P(A_i)$이고, $i \ne j$일 때마다 $P(A_i \cap A_j) = 0$이면 등호가 성립한다.
   - (iii) $A$가 $U$의 상자마다 영집합이면 $P(A) = 0$이다. 특히 $U$에서 뺄 수 있는 집합의 확률은 $0$이고, $U$의 유한 부분집합과 퇴화 닫힌 상자의 확률도 $0$이다.
6. (확률의 연속성) 자연수 $m$마다 사건 $A_m$이 정해져 있다고 하자.
   - (i) 모든 $m$에서 $A_m \subseteq A_{m+1}$이고 모든 $A_m$의 합집합 $A$가 사건이면 $P(A_m)$은 $P(A)$로 수렴한다.
   - (ii) 모든 $m$에서 $A_{m+1} \subseteq A_m$이고 모든 $A_m$의 교집합 $A$가 사건이면 $P(A_m)$은 $P(A)$로 수렴한다.
   - (iii) $i \ne j$일 때마다 $A_i \cap A_j = \emptyset$이고 모든 $A_m$의 합집합 $A$가 사건이면 $P(A) = \sum_{m=1}^{\infty} P(A_m)$이다.
7. (같은 확률을 주는 밀도)
   - (i) $p'$도 $U$ 위의 밀도라 하자. 다음 다섯은 서로 같다. (가) 모든 사건 $A$에서 $P_p(A) = P_{p'}(A)$이다. (나) $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $\int_R p = \int_R p'$이다. (다) $p - p'$이 연속인 모든 점 $x$에서 $p(x) = p'(x)$이다. (라) $p$와 $p'$이 모두 연속인 모든 점 $x$에서 $p(x) = p'(x)$이다. (마) $\{x \in U : p(x) \ne p'(x)\}$는 $U$의 상자마다 영집합이다.
   - (ii) $p' : U \to \mathbb{R}$가 상자마다 적분가능하고 $0 \le p'$이며 (마)를 만족하면, $p'$은 $U$ 위의 밀도이고 $p$와 같은 확률을 준다.
8. (뺄 수 있는 집합을 뺀 정의역) $N$이 $U$에서 뺄 수 있는 집합이라 하자.
   - (i) $U - N$은 공집합이 아니고 $p|_{U - N}$은 $U - N$ 위의 밀도이다. $A \subseteq U$가 $U$의 사건인 것은 정확히 $A - N$이 $U - N$의 사건일 때이고, 그때 $P_p(A) = P_{p|_{U - N}}(A - N)$이다.
   - (ii) $q$가 $U - N$ 위의 밀도이고, $q$를 $N$의 점에서 $0$으로 늘인 함수 $\bar{q} : U \to \mathbb{R}$가 $U$에 포함되는 모든 비퇴화 닫힌 상자에서 유계이면, $\bar{q}$는 $U$ 위의 밀도이다.
9. ($n = 1$: 구간 위의 누적확률) $J$가 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고 $p$가 $J$ 위의 밀도라 하자. $c \in J$에서 $F(c) = P(\{t \in J : t \le c\})$로 둔다.
   - (i) $a < b$인 $a, b \in J$에서 $F(b) - F(a) = \int_a^b p$이고, 이 값은 $J$의 점 가운데 $a$와 $b$ 사이에 있는 것 전체의 확률이다. 두 끝점을 넣어도 빼도 같다.
   - (ii) $F$는 단조증가인 연속함수이고 $0 \le F \le 1$이다. 모든 양수 $\varepsilon$에 대하여 $a \le b$인 $a, b \in J$가 있어, $c < a$인 모든 $c \in J$에서 $F(c) < \varepsilon$이고 $b \le c$인 모든 $c \in J$에서 $1 - \varepsilon < F(c)$이다.
   - (iii) $p$가 $c$에서 연속이면 $F$는 $c$에서 미분가능하고 $F'(c) = p(c)$이다. $p$가 연속이고 모든 값이 양수이면 $F$는 $J$에서 $(0, 1)$로의 순증가하는 전단사이다.
10. (사건이 아닌 집합) $U = (0, 1)$이라 하자.
    - (i) $(0, 1)$의 유리수 하나로 된 집합은 모두 사건이지만, 가산 개인 그 합집합 $(0, 1) \cap \mathbb{Q}$는 사건이 아니다.
    - (ii) 공집합이 아닌 $F \subseteq (0, 1)$이 있어, $(0, 1) - F$는 열린집합이고 모든 유리수 $r \in (0, 1)$을 원소로 가지며 $F$는 사건이 아니다. $x$에서의 값이 $x$와 $F$ 사이의 거리 $\operatorname{dist}(x, F)$([[distance-to-a-set]])인 함수 $X : (0, 1) \to \mathbb{R}$는 연속이고 $\{X \le 0\} = F$이다. 곧 연속함수의 $\{X \le c\}$가 사건이 아닐 수 있다.
:::

:::english
Throughout, $n$ is a natural number and $\mathbb{R}^n$ carries the Euclidean metric. $\mathcal{K}(U)$, integrability on every box, $\int_U f$, negligible relatively closed subsets of $U$ (here: removable sets), and the reading of open subsets of $\mathbb{R}$ as open subsets of $\mathbb{R}^1$ are those of the integral on an open set; "null on every box of $U$" means that the intersection with every nondegenerate closed box contained in $U$ is a null set. $\partial A$ is the boundary in $\mathbb{R}^n$ and $\chi_A$ the indicator function. $U$ is a nonempty open subset of $\mathbb{R}^n$. For $X : U \to \mathbb{R}$ and a real number $c$, $\{X \le c\} = \{x \in U : X(x) \le c\}$, and similarly for $\{X < c\}$, $\{X = c\}$ and so on.

**Density.** A function $p : U \to \mathbb{R}$ is a **density** on $U$ when it is integrable on every box, $0 \le p$ and $\int_U p = 1$. It need not be continuous or bounded.

**Events and probability.** A set $A \subseteq U$ is an **event** (of $U$) when $\chi_A : U \to \mathbb{R}$ is integrable on every box. This depends on $U$ only, not on a density. If $p$ is a density on $U$ and $A$ is an event, put
$$
P(A) = \int_U \chi_A\,p,
$$
the **probability** of $A$, written $P_p(A)$ when the density has to be named. No probability is assigned to a set that is not an event. These notions differ from those of a discrete probability space; only the names agree.

The following hold. In (5)–(8), $p$ is a density on $U$.

1. (Criterion by discontinuities) $f : U \to \mathbb{R}$ is integrable on every box exactly when $f$ is bounded on every nondegenerate closed box contained in $U$ and the set of points of $U$ at which $f$ is discontinuous is null on every box of $U$.
2. (Criterion for events) For $A \subseteq U$ the following are equivalent. (a) $A$ is an event. (b) $A \cap R$ is Jordan measurable for every nondegenerate closed box $R \subseteq U$. (c) $\partial A \cap U$ is null on every box of $U$.
3. (Operations and examples)
   - (i) $\emptyset$ and $U$ are events. If $A$ and $B$ are events, so are $A \cup B$, $A \cap B$, $A - B$ and $U - A$. Hence finite unions and intersections of events are events.
   - (ii) If $S \subseteq \mathbb{R}^n$ is Jordan measurable, $S \cap U$ is an event. In particular closed boxes contained in $U$ (degenerate ones included) and elements of $\mathcal{K}(U)$ are events, and $P(K) = \int_K p$ for a density $p$ on $U$ and $K \in \mathcal{K}(U)$.
   - (iii) Removable sets of $U$ are events.
4. (Level sets of continuous functions)
   - (i) If $X : U \to \mathbb{R}$ is continuous, $c$ is real and $\{X = c\}$ is null on every box of $U$, then $\{X = c\}$, $\{X \le c\}$, $\{X < c\}$, $\{X \ge c\}$ and $\{X > c\}$ are events.
   - (ii) (Hyperplanes) If $a \in \mathbb{R}^n$ is not the zero vector and $c$ is real, $\{x \in U : a_1x_1 + \cdots + a_nx_n = c\}$ is a removable set of $U$. Hence $X(x) = a_1x_1 + \cdots + a_nx_n$ satisfies the hypothesis of (i) for every $c$.
5. (Properties of probability) Let $A$, $B$, $A_1, \dots, A_N$ be events.
   - (i) $0 \le P(A) \le 1$, $P(\emptyset) = 0$, $P(U) = 1$, $P(U - A) = 1 - P(A)$. If $A \subseteq B$, then $P(A) \le P(B)$.
   - (ii) $P(A \cup B) + P(A \cap B) = P(A) + P(B)$. $P(A_1 \cup \dots \cup A_N) \le \sum_{i=1}^{N} P(A_i)$, with equality if $P(A_i \cap A_j) = 0$ whenever $i \ne j$.
   - (iii) If $A$ is null on every box of $U$, then $P(A) = 0$. In particular removable sets of $U$, finite subsets of $U$ and degenerate closed boxes have probability $0$.
6. (Continuity of probability) Let an event $A_m$ be given for every natural number $m$.
   - (i) If $A_m \subseteq A_{m+1}$ for all $m$ and the union $A$ of all $A_m$ is an event, then $P(A_m)$ converges to $P(A)$.
   - (ii) If $A_{m+1} \subseteq A_m$ for all $m$ and the intersection $A$ of all $A_m$ is an event, then $P(A_m)$ converges to $P(A)$.
   - (iii) If $A_i \cap A_j = \emptyset$ whenever $i \ne j$ and the union $A$ of all $A_m$ is an event, then $P(A) = \sum_{m=1}^{\infty} P(A_m)$.
7. (Densities giving the same probability)
   - (i) Let $p'$ also be a density on $U$. The following are equivalent. (a) $P_p(A) = P_{p'}(A)$ for every event $A$. (b) $\int_R p = \int_R p'$ for every nondegenerate closed box $R \subseteq U$. (c) $p(x) = p'(x)$ at every point $x$ where $p - p'$ is continuous. (d) $p(x) = p'(x)$ at every point $x$ where $p$ and $p'$ are both continuous. (e) $\{x \in U : p(x) \ne p'(x)\}$ is null on every box of $U$.
   - (ii) If $p' : U \to \mathbb{R}$ is integrable on every box, $0 \le p'$ and (e) holds, then $p'$ is a density on $U$ giving the same probability as $p$.
8. (Removing a removable set) Let $N$ be a removable set of $U$.
   - (i) $U - N$ is nonempty and $p|_{U - N}$ is a density on $U - N$. $A \subseteq U$ is an event of $U$ exactly when $A - N$ is an event of $U - N$, and then $P_p(A) = P_{p|_{U - N}}(A - N)$.
   - (ii) If $q$ is a density on $U - N$ and its extension $\bar{q} : U \to \mathbb{R}$ by $0$ on $N$ is bounded on every nondegenerate closed box contained in $U$, then $\bar{q}$ is a density on $U$.
9. ($n = 1$: cumulative probability on an interval) Let $J$ be a bounded or unbounded open interval of $\mathbb{R}$ and $p$ a density on $J$. For $c \in J$ put $F(c) = P(\{t \in J : t \le c\})$.
   - (i) If $a, b \in J$ and $a < b$, then $F(b) - F(a) = \int_a^b p$, and this is the probability of the set of all points of $J$ between $a$ and $b$, with or without either endpoint.
   - (ii) $F$ is increasing and continuous, and $0 \le F \le 1$. For every positive $\varepsilon$ there are $a, b \in J$ with $a \le b$ such that $F(c) < \varepsilon$ for all $c \in J$ with $c < a$ and $1 - \varepsilon < F(c)$ for all $c \in J$ with $b \le c$.
   - (iii) If $p$ is continuous at $c$, then $F$ is differentiable at $c$ and $F'(c) = p(c)$. If $p$ is continuous and all its values are positive, $F$ is a strictly increasing bijection from $J$ to $(0, 1)$.
10. (Sets that are not events) Let $U = (0, 1)$.
    - (i) Every set consisting of one rational number of $(0, 1)$ is an event, but the countable union $(0, 1) \cap \mathbb{Q}$ of these sets is not an event.
    - (ii) There is a nonempty $F \subseteq (0, 1)$ such that $(0, 1) - F$ is open and contains every rational number $r \in (0, 1)$, and $F$ is not an event. The function $X : (0, 1) \to \mathbb{R}$ whose value at $x$ is the distance $\operatorname{dist}(x, F)$ from $x$ to $F$ is continuous and $\{X \le 0\} = F$. Thus $\{X \le c\}$ need not be an event for a continuous function.
:::

## 직관

밀도는 $U$ 위에 총량 $1$의 모래를 뿌린 모습입니다. $p(x)$는 $x$ 자리에 쌓인 높이이고, 집합 $A$의 확률은 $A$ 위에 쌓인 모래의 양입니다. 높이는 확률이 아니어서 $1$보다 클 수 있고, 한 점 위의 모래의 양은 늘 $0$입니다. 이산 확률공간에서는 한 점의 확률을 모두 알면 확률이 정해지지만, 여기서는 한 점의 확률이 모두 $0$이므로 그런 방법이 통하지 않습니다. 그래서 점이 아니라 상자의 확률로 이야기를 시작합니다.

모래의 양을 재는 도구는 리만 적분입니다. 상자로 안팎에서 어림할 때 그 차이가 얼마든지 작아지는 집합만 잴 수 있고, 그것이 사건입니다. (2)에 의하면 이것은 경계가 부피를 차지하지 않는다는 뜻입니다. 상자, 공, 반공간처럼 경계가 얇은 집합은 사건이고, 유리수의 집합처럼 경계가 두꺼운 집합은 사건이 아닙니다.

측도론의 확률과 다른 점은 (10)에 있습니다. 거기서는 가산 개의 사건을 합쳐도 사건이지만, 여기서는 그렇지 않을 수 있습니다. 그래서 (6)에는 극한 집합도 사건이라는 가정이 붙습니다. 연속함수로 정한 집합 $\{X \le c\}$도 사건인지 확인해야 하고, (4)가 그 확인에 쓰입니다.

## 성질의 증명

:::proof
"열린 적분 ($n$)", "조르당 ($n$)", "연산 ($n$)", "집합적분 ($n$)", "영집합 ($n$)", "판정 ($n$)", "따름 ($n$)", "콤팩트 영집합 ($n$)", "지시 ($n$)"은 차례로 [[integral-on-an-open-set]], [[jordan-measurable-set]], [[jordan-measurable-set-operations]], [[integral-over-a-jordan-measurable-set]], [[null-set-in-rn]], [[riemann-lebesgue-criterion-in-rn]], [[consequences-of-the-lebesgue-criterion-in-rn]], [[null-sets-and-content-zero]], [[indicator-function]]의 번호이다. 비퇴화 닫힌 상자 $R$는 조르당 가측이므로(조르당 (4)) $\partial R$은 부피가 $0$이고(조르당 (5)) 영집합이다(콤팩트 영집합 (1)). $R$의 점 가운데 $\operatorname{Int} R$에 들지 않는 것은, 그 모든 근방이 $R$의 여집합과 만나므로 $\partial R$에 든다. 영집합의 부분집합과 유한 개의 영집합의 합집합은 영집합이다(영집합 (2), (5)). 따라서 $U$의 상자마다 영집합인 유한 개의 집합의 합집합도 그렇다.

**1의 증명.** $f$가 불연속인 $U$의 점 전체의 집합을 $D$라 하고 $R \subseteq U$를 비퇴화 닫힌 상자라 하자. $f|_R$가 불연속인 점의 집합을 $D_R$이라 하면, 제한은 연속을 보존하므로 $D_R \subseteq D \cap R$이다. $x \in D \cap \operatorname{Int} R$이면 $x$에 가까운 $U$의 점은 모두 $R$의 점이므로 $x \in D_R$이다. 그래서 $D \cap R \subseteq D_R \cup \partial R$이다. 따라서 $D \cap R$이 영집합인 것은 정확히 $D_R$이 영집합일 때이다. $f$가 $R$에서 리만 적분가능하면 유계이고, $f$가 $R$에서 유계이면 판정 (1)에 의해 리만 적분가능한 것은 정확히 $D_R$이 영집합일 때이다. 이것을 모든 $R$에 쓴다.

**2의 증명.** (가)와 (다): $\chi_A$는 유계이다. $x \in U$에서 $\chi_A$가 연속인 것은 정확히 $\chi_A$가 $x$의 어떤 근방에서 상수일 때, 곧 $x$의 어떤 근방이 $A$나 $\mathbb{R}^n - A$에 포함될 때이다($U$가 열려 있으므로 근방을 $U$ 안에서 잡아도 된다). [[boundary|경계]]의 (2)에 의해 이것은 $x \notin \partial A$와 같다. 곧 $\chi_A$가 불연속인 점의 집합은 $\partial A \cap U$이고, (1)에 의해 (가)와 (다)는 같다.

(가)와 (나): $R \subseteq U$가 비퇴화 닫힌 상자라 하자. $\mathbb{R}^n$ 위의 지시함수 $\chi_{A \cap R}$는 $R$에서 $\chi_A$와 같으므로, 조르당 가측의 정의와 조르당 (1)에 의해 $\chi_A$가 $R$에서 리만 적분가능한 것은 정확히 $A \cap R$이 조르당 가측일 때이다.

**3의 증명.** (i): $\chi_{\emptyset} = 0$과 $\chi_U = 1$은 연속이다. 지시 (3)에 의해 $\chi_{A \cap B} = \chi_A\chi_B$, $\chi_{A \cup B} = \max(\chi_A, \chi_B)$, $\chi_{A - B} = \chi_A(1 - \chi_B)$이고, 열린 적분 (2)의 (iv)에 의해 모두 상자마다 적분가능하다. 유한 개의 경우는 개수에 대한 귀납법이다.

(ii): $R \subseteq U$가 비퇴화 닫힌 상자이면 $(S \cap U) \cap R = S \cap R$이고, 조르당 (4)와 연산 (2)에 의해 조르당 가측이다. (2)를 쓴다. 닫힌 상자는 조르당 (4)에 의해, $\mathcal{K}(U)$의 원소는 정의에 의해 조르당 가측이다. $P(K) = \int_U \chi_K\,p = \int_K p$는 열린 적분 (5)의 (ii)이다.

(iii): $N$이 $U$에서 뺄 수 있는 집합이면 모든 비퇴화 닫힌 상자 $R \subseteq U$에서 $N \cap R$의 부피가 $0$이므로 조르당 (3)에 의해 조르당 가측이다. (2)를 쓴다.

**4의 증명.** (i): $A$를 다섯 집합 가운데 하나라 하자. $x \in U$이고 $X(x) \ne c$이면, $X$가 연속이고 $U$가 열려 있으므로 $x$의 어떤 근방의 모든 점 $y$에서 $X(y) - c$의 부호가 $X(x) - c$의 부호와 같다. 그 근방은 $A$에 포함되거나 $A$와 만나지 않으므로 $x \notin \partial A$이다. 따라서 $\partial A \cap U \subseteq \{X = c\}$이고, (2)의 (다)가 성립한다.

(ii): $a_j \ne 0$인 가장 작은 $j$를 잡자. $x$의 $j$번째 성분을 $a_1x_1 + \cdots + a_nx_n$으로 바꾼 점을 $x$에 짝짓는 사상 $\ell : \mathbb{R}^n \to \mathbb{R}^n$은 선형이고, $\ell(x)$의 성분으로 $x$의 모든 성분을 되찾을 수 있으므로($j$번째는 $a_j$로 나누어 얻는다) 전단사이다. 그 역사상 $g$는 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 그 항목의 가정을 만족한다. $\{y \in \mathbb{R}^n : y_j = c\}$는 $\mathbb{R}^n$에서 뺄 수 있는 집합이므로(열린 적분 (6)의 (i)), 같은 항목의 (8)의 (i)에 의해 그 $g$에 의한 상 $H = \{x \in \mathbb{R}^n : a_1x_1 + \cdots + a_nx_n = c\}$도 그렇다. 열린 적분 (6)의 (i)에 의해 $H \cap U$는 $U$에서 뺄 수 있는 집합이다. 부피가 $0$인 집합은 영집합이므로(콤팩트 영집합 (1)) $H \cap U$는 $U$의 상자마다 영집합이다. $X$는 연속이다.

**5의 증명.** (i): $0 \le \chi_A\,p \le p$이므로 열린 적분 (4)의 (i)에 의해 $0 \le P(A) \le 1$이다. $\chi_{\emptyset}\,p = 0$이고 $\chi_U\,p = p$이다. $\chi_{U - A}\,p = p - \chi_A\,p$이고 셋 다 절대적분가능하므로 열린 적분 (4)의 (ii)를 쓴다. $A \subseteq B$이면 $\chi_A\,p \le \chi_B\,p$이다.

(ii): 지시 (3)에 의해 $\chi_{A \cup B} + \chi_{A \cap B} = \chi_A + \chi_B$이다. $p$를 곱하고 열린 적분 (4)의 (i)을 쓴다. $N$개의 경우는 $N$에 대한 귀납법이다. $B = A_1 \cup \dots \cup A_{N-1}$로 두면 $P(B \cup A_N) = P(B) + P(A_N) - P(B \cap A_N)$이고, $B \cap A_N$은 $A_i \cap A_N$($i < N$)의 합집합이므로 등호의 가정 아래에서 $0 \le P(B \cap A_N) \le \sum_{i=1}^{N-1} P(A_i \cap A_N) = 0$이다.

(iii): $A$ 밖에서 $\chi_A\,p = 0$이므로 열린 적분 (6)의 (iv)에 의해 $P(A) = \int_U 0 = 0$이다. 뺄 수 있는 집합과 상자의 교집합은 부피가 $0$이므로 영집합이고(콤팩트 영집합 (1)), 유한집합은 영집합 (3)의 (ii)에 의해, 퇴화 닫힌 상자는 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)와 콤팩트 영집합 (1)에 의해 영집합이다.

**6의 증명.** (i): $f_m = \chi_{A_m}\,p$와 $f = \chi_A\,p$는 상자마다 적분가능하고 $0 \le f_m \le f_{m+1}$이며, 모든 점 $x$에서 $f_m(x)$는 $f(x)$로 수렴한다($x \in A$이면 어떤 $m$부터 값이 같고, 아니면 모두 $0$이다). [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (i)을 $E = \emptyset$으로 쓴다.

(ii): $U - A_m$은 (i)의 가정을 만족하고 그 합집합은 사건 $U - A$이다. (5)의 (i)에 의해 $1 - P(A_m)$이 $1 - P(A)$로 수렴한다.

(iii): $B_m = A_1 \cup \dots \cup A_m$에 (i)을 쓴다. (5)의 (ii)에 의해 $P(B_m) = \sum_{i=1}^{m} P(A_i)$이다.

**7의 증명.** (i): (가)이면 (나)이다. $R$는 사건이고 (3)의 (ii)에 의해 $P_p(R) = \int_R p$, $P_{p'}(R) = \int_R p'$이다. (나)이면 (다)이다. 열린 적분 (7)의 (ii)를 $p$, $p'$과 $p'$, $p$에 쓴다. (다)이면 (라)인 것은, 둘 다 연속인 점에서 $p - p'$이 연속이기 때문이다. (라)이면 (마)이다. $p(x) \ne p'(x)$이면 둘 가운데 하나는 $x$에서 불연속이고, (1)에 의해 두 불연속점의 집합은 $U$의 상자마다 영집합이다. (마)이면 (가)이다. $p(x) = p'(x)$인 점에서 $\chi_A(x)p(x) = \chi_A(x)p'(x)$이므로 열린 적분 (6)의 (iv)를 쓴다.

(ii): 열린 적분 (6)의 (iv)에 의해 $\int_U p' = \int_U p = 1$이다. (i)의 (마)와 (가)를 쓴다.

**8의 증명.** (i): 열린 적분 (6)의 (ii)에 의해 $p|_{U - N}$은 상자마다 적분가능하고 $\int_{U - N} p = 1$이다. 공집합 위의 적분은 $0$이므로 $U - N \ne \emptyset$이다. $\chi_A$를 $U - N$으로 제한한 것은 $U - N$ 위의 $A - N$의 지시함수이고 $\chi_A$는 유계이므로, 열린 적분 (6)의 (iii)에 의해 $\chi_A$가 $U$에서 상자마다 적분가능한 것은 정확히 이 제한이 $U - N$에서 그럴 때이다. 확률이 같은 것은 열린 적분 (6)의 (ii)를 $\chi_A\,p$에 쓴 것이다.

(ii): 열린 적분 (6)의 (iii)에 의해 $\bar{q}$는 $U$에서 상자마다 적분가능하고, 그 (ii)에 의해 $\int_U \bar{q} = \int_{U - N} q = 1$이다.

**9의 증명.** (i): 실수 $t$를 $te_1$로 읽는다. $\{t \in J : t \le c\}$는 (4)에 의해 사건이다. 한 점의 확률은 $0$이므로((5)의 (iii)) 끝점을 넣고 빼도 확률은 같다. $\{t \in J : t \le b\}$는 $\{t \in J : t \le a\}$와 $\{t \in J : a < t \le b\}$로 나뉘므로 $F(b) - F(a)$는 뒤 집합의 확률이고, 이것은 $P([a, b])$와 같다. (3)의 (ii)와 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 이 값은 $\int_a^b p$이다.

(ii)의 앞부분과 (iii)의 앞부분: $c \in J$라 하고 $a < c < b$인 $a, b \in J$를 잡자. $a \le t \le b$에서 $F(t) = F(a) + \int_a^t p$이므로 [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리]]의 (2)와 (3)에 의해 $F$는 $c$에서 연속이고, $p$가 $c$에서 연속이면 $F'(c) = p(c)$이다. 단조증가와 $0 \le F \le 1$은 (5)의 (i)이다.

(ii)의 뒷부분: $\varepsilon < 1$이라 해도 된다. 열린 적분 (3)의 (i)에 의해 정해진 소진열의 어떤 항 $K = E_m(J)$에서 $\int_K p > 1 - \varepsilon$이다. $K$는 공집합이 아니고 $J$에 포함되는 유한 개의 닫힌구간의 합집합이므로, 왼쪽 끝점 가운데 가장 작은 것을 $a$, 오른쪽 끝점 가운데 가장 큰 것을 $b$라 하면 $a, b \in J$이고 $K$의 모든 점은 $a$ 이상 $b$ 이하이다. $b \le c$이면 $K \subseteq \{t \in J : t \le c\}$이므로 $F(c) \ge P(K) > 1 - \varepsilon$이다. $c < a$이면 $\{t \in J : t \le c\} \subseteq J - K$이므로 $F(c) \le 1 - P(K) < \varepsilon$이다.

(iii)의 뒷부분: $a < b$이면 따름 (3)의 (ii)에 의해 $\int_a^b p > 0$이므로 $F$는 순증가하고, $J$에는 가장 큰 원소도 가장 작은 원소도 없으므로 $0 < F(c) < 1$이다. $0 < y < 1$이면 (ii)에 의해 $F(c) < y < F(c')$인 $c, c' \in J$가 있고, [[intermediate-value-theorem|사잇값 정리]]에 의해 $F(t) = y$인 $t \in J$가 있다.

**10의 증명.** (i): 한 점의 집합은 (3)의 (ii)에 의해 사건이다. $A = (0, 1) \cap \mathbb{Q}$라 하면 $(0, 1)$의 모든 점의 모든 근방에 $A$의 점과 $A$ 밖의 점이 있으므로 $\partial A \cap (0, 1) = (0, 1)$이고, 이것은 비퇴화 닫힌 상자를 포함하므로 (2)와 콤팩트 영집합 (3)에 의해 $A$는 사건이 아니다.

(ii): $(r_k)$를 [[rationals-are-countable|유리수의 가산성]]의 (5)의 유리수의 열거라 하고, $I_k$를 $r_k$가 가운데 점이고 길이가 $(1/2)^{k+1}$인 열린구간이라 하자. $G$를 모든 $I_k$의 합집합과 $(0, 1)$의 교집합, $F = (0, 1) - G$로 둔다. $G$는 열린집합이고 $(0, 1)$의 모든 유리수를 원소로 갖는다. $F$가 사건이라 하자. $C = [1/8, 7/8]$로 두면 (2)에 의해 $K = F \cap C$는 조르당 가측이다. $K$는 유리수를 원소로 갖지 않으므로 $\operatorname{Int} K = \emptyset$이고, 연산 (5)에 의해 $\operatorname{vol}(K) = 0$이다. 조르당 (3)과 콤팩트 영집합 (1)에 의해 $K$는 영집합이므로, 영집합 (1)의 (iii)에 의해 길이의 합이 $1/8$보다 작은 닫힌구간의 열 $(C_j)$가 있어 $K$는 $\operatorname{Int} C_j$들의 합집합에 포함된다. $C$는 콤팩트이고 $I_k$와 $\operatorname{Int} C_j$들로 덮이므로 그 가운데 유한 개로 덮인다([[compact-space]]의 (3)). 조르당 (6)과 연산 (4)에 의해 $C$의 길이는 그 유한 개의 길이의 합 이하인데, $I_k$의 길이의 합은 어느 유한 개를 잡아도 $1/2$보다 작으므로([[geometric-series|등비급수]]) $3/4 < 1/2 + 1/8$이 된다. 이것은 거짓이다. 따라서 $F$는 사건이 아니고, $\emptyset$은 사건이므로 $F \ne \emptyset$이다.

$F$는 거리공간 $(0, 1)$의 닫힌집합이므로 [[distance-to-a-set]]의 (3)과 (5)에 의해 $X$는 연속이고 $X(x) = 0$인 것은 정확히 $x \in F$일 때이다. $X \ge 0$이므로 $\{X \le 0\} = F$이다.
:::

## 예시와 반례

:::example[조르당 가측인 열린집합 위의 균등밀도]
$U$가 공집합이 아니고 조르당 가측인 열린집합이면 $U$는 비퇴화 닫힌 상자를 포함하므로 $\operatorname{vol}(U) > 0$입니다. 상수함수 $p = 1/\operatorname{vol}(U)$는 $U$ 위의 밀도입니다. 이것을 $U$ 위의 **균등밀도**(uniform density)라 합니다. 조르당 가측인 $A \subseteq U$의 확률은 $\operatorname{vol}(A)/\operatorname{vol}(U)$입니다. $U = (0, 1)$이면 $p = 1$이고, $0 < a < b < 1$일 때 $[a, b]$의 확률은 $b - a$입니다. $\mathbb{R}^n$ 전체에는 균등밀도가 없습니다. 값이 $0$ 이상인 상수함수의 적분은 $0$이거나 $\infty$이기 때문입니다.
:::

:::example[유계가 아닌 구간 위의 밀도]
$J = (1, \infty)$에서 $p(t) = 1/t^2$은 연속이고 양수이며, $1 < a < b$이면 $\int_a^b p = 1/a - 1/b$입니다. $a$를 $1$로, $b$를 한없이 크게 보내면 적분은 $1$이므로 $p$는 밀도입니다. $c > 1$에서 $F(c) = 1 - 1/c$이고, $\{t \in J : t > c\}$의 확률은 $1/c$입니다. $F'(c) = 1/c^2 = p(c)$이므로 (9)의 (iii)과 맞습니다.
:::

:::counterexample[모든 점에서 같지는 않은 두 밀도]
$U = (0, 1)$에서 $p$는 값이 $1$인 상수함수이고, $p'$은 $x = 1/2$에서만 값이 $5$이고 다른 점에서는 $1$이라 합시다. (7)의 (ii)에 의해 $p'$도 밀도이고 $p$와 같은 확률을 줍니다. $1/2$에서는 $p'$이 불연속이므로 (7)의 (라)에 어긋나지 않습니다. 밀도가 확률로 정해진다고 말할 수 있는 것은 연속점에서의 값뿐이고, 그래서 "$p$의 $x$에서의 값"에 기대는 정의를 할 때는 어느 밀도를 골랐는지를 밝혀야 합니다.
:::

:::counterexample[확률이 0 이지만 공집합이 아닌 사건]
$U = (0, 1) \times (0, 1)$에서 $p = 1$이라 하고 $A = \{(x, y) \in U : x = y\}$로 두면, (4)의 (ii)에서 $a = (1, -1)$, $c = 0$으로 두어 $A$는 $U$에서 뺄 수 있는 집합이고 $P(A) = 0$입니다. 이산 확률공간에서 확률이 $0$인 사건은 질량이 $0$인 점으로만 이루어지지만, 여기서는 $p$가 모든 점에서 양수인데도 공집합이 아닌 사건의 확률이 $0$입니다.
:::

## 확인 질문

:::check[밀도의 값이 $1$보다 클 수 있나요?]
있습니다. $U = (0, 1/2)$에서 값이 $2$인 상수함수의 적분은 $1$입니다. $1$ 이하여야 하는 것은 확률, 곧 적분입니다. $U = (0, 1)$에서 $p(t) = 1/(2\sqrt{t})$는 적분이 $1$이고 유계도 아닙니다.
:::

:::check[모든 자연수 $m$에서 $A_m$이 사건이고 $A_m \subseteq A_{m+1}$이면, 그 합집합 $A$의 확률을 $P(A_m)$의 극한으로 정해도 되나요?]
이 항목의 뜻으로는 안 됩니다. $A$가 사건이 아니면 $P(A)$는 정해지지 않습니다. $(0, 1)$의 유리수를 차례로 늘어놓은 처음 $m$개의 집합을 $A_m$이라 하면 $P(A_m) = 0$이고 극한도 $0$이지만, 합집합은 (10)의 (i)에 의해 사건이 아닙니다. 합집합이 사건인지를 먼저 확인하고 (6)을 씁니다.
:::
