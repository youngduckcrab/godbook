---
title: 눈금마다의 덮개 수
title_en: Covering Numbers and Dyadic Cubes
aliases: [덮개 수, 이진 정육면체, 격자 정육면체, covering number, dyadic cube, grid cube]
kind: definition
field: measure-theory
msc: ["28A80", "54E35"]
level: undergrad
summary: "완전유계인 집합을 지름이 정해진 수 이하인 집합으로 덮을 때 필요한 가장 적은 개수를 덮개 수라 하고, 모눈으로 세는 데 쓸 격자 정육면체와 이진 정육면체의 성질을 증명한다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, number-of-functions, prime-number, well-ordering-principle, floor-function, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, upper-bound-and-supremum, infimum-exists, archimedean-property, bernoulli-inequality, power-of-a-real-number, real-power, real-function-space, standard-basis, square-root-exists, compact-space, closed-set, metric-space, metric-space-examples, open-ball, interior-and-closure, closure-in-a-metric-space, closure-of-union-and-intersection, compact-metric-closed-and-bounded, diameter, totally-bounded, euclidean-metric-on-rn, rn-identifications-and-concatenation, heine-borel-in-rn, closed-box-in-rn]
sources:
  - ref: lima-moreira-marstrand
    loc: "2.2절 Dyadic squares, Definition 2.3 과 그 뒤의 성질 (1)–(4) (p.3–4)"
    checked: original
    note: "출처는 평면에서 [0, 1)² 과 합동이고 꼭짓점이 정수점인 정사각형의 족 D_0 을 2^{-i} 배 하여 D_i 를 정하고(i 는 모든 정수), 성질 (1)–(4)를 적는다. 이 항목의 (4)의 (i)과 (6)은 그 (1)–(3)을 ℝⁿ 과 0 이상인 정수 수준으로 쓴 것이다. 출처의 (4)는 집합 U 를 변의 길이가 U 의 지름의 두 배 이하인 이진 정사각형 네 개로 덮는다는 것이고, 이 항목의 (4)의 (iii)은 지름이 δ 이하인 집합이 한 변이 δ 인 격자 정육면체를 많아야 2ⁿ 개 만난다는 꼴로 쓴다. 출처는 (1)–(3)이 바로 나온다고 적고 (4)만 증명한다. 이 항목의 증명은 이 사이트에서 썼다."
  - ref: david-weierstrass-box-dimension
    loc: "2절 Corollary 2.2 의 증명 첫머리 (p.7)"
    checked: original
    note: "출처는 그래프를 덮는, 변의 길이가 주어진 수 이하인 정사각형의 가장 적은 개수를 쓴다. 이 항목은 정사각형 대신 지름이 δ 이하인 아무 집합을 쓰고, 거리공간의 완전유계인 집합에서 정한다. 기호 cvn 은 이 사이트에서 정했다."
  - ref: semmes-hausdorff-measure
    loc: "2절 (2.5) (p.5), 6절 (6.1) (p.7), 10절 (10.1)과 그 아래 문단 (p.11), (10.10) (p.12)"
    checked: original
    note: "출처는 덮개의 개수가 아니라 지름의 거듭제곱의 합의 하한을 다룬다. 완전유계인 집합은 모든 δ 에서 지름이 δ 보다 작은 집합 유한 개로 덮인다는 것이 (1)의 (i)이고, 부분집합의 덮개, 두 덮개를 합친 합집합의 덮개, 폐포의 덮개에 관한 (2.5), (6.1), (10.10)의 생각이 차례로 (3)의 (i), (ii), (iii)에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간과 부분공간 거리는 [[metric-space]], [[metric-space-examples]]의 것이고, 유계는 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합에 관한 정리]]의 것이다. 공집합이 아니고 유계인 집합의 지름 $\operatorname{diam}$은 [[diameter]]의 것이고, 완전유계는 [[totally-bounded]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $x \in \mathbb{R}^n$의 $i$에서의 값은 $x_i$이다. $\mathbb{Z}^n$은 모든 $i$에서 $x_i$가 정수인 $x \in \mathbb{R}^n$ 전체의 집합이다. $2^{-k}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

**덮개 수.** $(X, d)$가 거리공간이고 $E \subseteq X$가 공집합이 아닌 완전유계 집합이며 $\delta > 0$이 실수라 하자. 자연수 $N$에 대하여 $E$를 **지름이 $\delta$ 이하인 집합 $N$개로 덮는다**는 것은 정확히, 공집합이 아니고 유계인 $X$의 부분집합의 길이 $N$인 열 $A_1, \dots, A_N$이 있어 모든 $j$에서 $\operatorname{diam} A_j \le \delta$이고 $E \subseteq A_1 \cup \dots \cup A_N$일 때이다. 같은 집합이 되풀이되어도 된다. 이런 $N$은 있고(아래 (1)), 그 가운데 가장 작은 것을 $E$의 눈금 $\delta$에서의 **덮개 수**(covering number)라 하고 $\operatorname{cvn}(E, \delta)$로 쓴다. $0$ 이상인 정수 $k$에 대하여
$$
\operatorname{cvn}_k(E) = \operatorname{cvn}(E, 2^{-k})
$$
로 쓴다.

**격자 정육면체와 이진 정육면체.** 실수 $\delta > 0$과 $m \in \mathbb{Z}^n$에 대하여
$$
\begin{aligned}
&Q_\delta(m) = \{x \in \mathbb{R}^n : \text{모든 } i \text{에서} \\
&\qquad m_i \delta \le x_i < (m_i + 1)\delta\}
\end{aligned}
$$
를 변의 길이가 $\delta$인 **격자 정육면체**(grid cube)라 하고, 그 전체의 집합을 $\mathcal{D}(\delta)$로 쓴다. $0$ 이상인 정수 $k$에 대하여 $\mathcal{D}_k = \mathcal{D}(2^{-k})$의 원소를 **수준 $k$의 이진 정육면체**(dyadic cube of level $k$)라 한다.

다음이 성립한다. (1)–(3)에서 $(X, d)$는 거리공간이고 $E \subseteq X$는 공집합이 아닌 완전유계 집합이며, $\delta$, $\delta'$은 양의 실수이고 $k$, $l$은 $0$ 이상인 정수이다.

1. (있음과 다시 고르기)
   - (i) $E$를 지름이 $\delta$ 이하인 집합 유한 개로 덮을 수 있다. 따라서 $\operatorname{cvn}(E, \delta)$는 자연수 하나로 정해진다.
   - (ii) 자연수 $N$에 대하여, $E$를 지름이 $\delta$ 이하인 집합 $N$개로 덮을 수 있는 것은 정확히 $\operatorname{cvn}(E, \delta) \le N$일 때이다.
   - (iii) $N = \operatorname{cvn}(E, \delta)$이면, 공집합이 아닌 $E$의 부분집합 $A_1, \dots, A_N$이 있어 모든 $j$에서 $\operatorname{diam} A_j \le \delta$이고 $E = A_1 \cup \dots \cup A_N$이다.
   - (iv) $(X', d')$이 거리공간이고 $E' \subseteq X'$이며, $h : E \to E'$이 전단사이고 $E$의 모든 점 $x$, $y$에서 $d'(h(x), h(y)) = d(x, y)$이면, $E'$은 완전유계이고 $\operatorname{cvn}(E', \delta) = \operatorname{cvn}(E, \delta)$이다.
   - (v) (떨어진 점) $S$가 $E$의 유한 부분집합이고 $S$의 서로 다른 두 점의 거리가 언제나 $\delta$보다 크면 $|S| \le \operatorname{cvn}(E, \delta)$이다.
2. (눈금) $\delta \le \delta'$이면 $\operatorname{cvn}(E, \delta') \le \operatorname{cvn}(E, \delta)$이다. 특히 $k \le l$이면 $\operatorname{cvn}_k(E) \le \operatorname{cvn}_l(E)$이다.
3. (집합)
   - (i) $T$가 $E$의 공집합이 아닌 부분집합이면 $T$는 완전유계이고 $\operatorname{cvn}(T, \delta) \le \operatorname{cvn}(E, \delta)$이다.
   - (ii) $F \subseteq X$도 공집합이 아닌 완전유계 집합이면 $E \cup F$는 완전유계이고 $\operatorname{cvn}(E \cup F, \delta) \le \operatorname{cvn}(E, \delta) + \operatorname{cvn}(F, \delta)$이다.
   - (iii) $\overline{E}$는 완전유계이고 $\operatorname{cvn}(\overline{E}, \delta) = \operatorname{cvn}(E, \delta)$이다.
4. (격자 정육면체와 집합) $\delta > 0$이 실수라 하자.
   - (i) $\mathbb{R}^n$의 모든 점은 $\mathcal{D}(\delta)$의 원소 정확히 하나에 든다. $x$가 드는 것은 모든 $i$에서 $m_i = \lfloor x_i / \delta \rfloor$인 $Q_\delta(m)$이다. $m, m' \in \mathbb{Z}^n$이 서로 다르면 $Q_\delta(m)$과 $Q_\delta(m')$은 서로소인, 공집합이 아닌 집합이다.
   - (ii) $\mathbb{R}^n$의 유계인 부분집합과 만나는 $\mathcal{D}(\delta)$의 원소는 유한 개이다.
   - (iii) $A \subseteq \mathbb{R}^n$이 공집합이 아니고 $A$의 모든 점 $x$, $y$와 모든 $i$에서 $|x_i - y_i| \le \delta$이면, $A$와 만나는 $\mathcal{D}(\delta)$의 원소는 많아야 $2^n$개이다. 특히 $A$가 공집합이 아니고 유계이며 $\operatorname{diam} A \le \delta$이면 그렇다.
5. (정육면체 하나) $\delta > 0$이 실수이고 $m \in \mathbb{Z}^n$이며 $Q = Q_\delta(m)$이라 하자.
   - (i) $Q$의 모든 점 $x$, $y$와 모든 $i$에서 $|x_i - y_i| < \delta$이다. $Q$는 유계이고 $\operatorname{diam} Q \le \sqrt{n}\,\delta \le 2^n \delta$이다.
   - (ii) $\overline{Q}$는 $\delta m$과 $\delta(m + (1, \dots, 1))$이 정하는 [[closed-box-in-rn|비퇴화 닫힌 상자]]이고 모든 변의 길이가 $\delta$이며 부피는 $\delta^n$이다.
6. (이진 정육면체의 포개짐) $k \le l$이 $0$ 이상인 정수라 하자.
   - (i) $\mathcal{D}_k \cap \mathcal{D}_l \ne \emptyset$이면 $k = l$이다. 곧 이진 정육면체의 수준은 집합만으로 정해진다.
   - (ii) $Q' \in \mathcal{D}_l$이면 $Q' \subseteq Q$인 $Q \in \mathcal{D}_k$가 정확히 하나 있고, $\mathcal{D}_k$의 다른 원소는 모두 $Q'$과 서로소이다. 따라서 $\mathcal{D}_k$의 원소와 $\mathcal{D}_l$의 원소는 서로소이거나 뒤의 것이 앞의 것에 포함된다.
   - (iii) $Q \in \mathcal{D}_k$이면 $Q$에 포함되는 $\mathcal{D}_l$의 원소는 정확히 $2^{n(l - k)}$개이고, $Q$는 그것들의 합집합이다.
7. (유계집합의 덮개 수) $E \subseteq \mathbb{R}^n$이 공집합이 아니고 유계이면 $E$는 완전유계이다. 또 $E$의 모든 점 $x$와 모든 $i$에서 $|x_i| \le 2^p$인 $0$ 이상인 정수 $p$가 있고, 그런 $p$마다 $0$ 이상인 모든 정수 $k$에서
   $$
   \operatorname{cvn}_k(E) \le 2^{n(k + n + p + 2)}
   $$
   이다.
:::

:::english
Metric spaces, subspace metrics, bounded and totally bounded sets, and the diameter $\operatorname{diam}$ of a nonempty bounded set are as in the corresponding entries. $n$ is a natural number, $\mathbb{R}^n$ carries the euclidean metric, and $x_i$ is the value of $x \in \mathbb{R}^n$ at $i$. $\mathbb{Z}^n$ is the set of all $x \in \mathbb{R}^n$ such that $x_i$ is an integer for every $i$. $2^{-k}$ is a real power of a positive number.

**Covering numbers.** Let $(X, d)$ be a metric space, let $E \subseteq X$ be a nonempty totally bounded set, and let $\delta > 0$ be real. For a natural number $N$, we say that $E$ is **covered by $N$ sets of diameter at most $\delta$** exactly when there is a list $A_1, \dots, A_N$ of nonempty bounded subsets of $X$ with $\operatorname{diam} A_j \le \delta$ for every $j$ and $E \subseteq A_1 \cup \dots \cup A_N$. Repetitions are allowed. Such an $N$ exists (see (1) below), and the least one is called the **covering number** of $E$ at scale $\delta$ and written $\operatorname{cvn}(E, \delta)$. For an integer $k \ge 0$ we write
$$
\operatorname{cvn}_k(E) = \operatorname{cvn}(E, 2^{-k}).
$$

**Grid cubes and dyadic cubes.** For a real $\delta > 0$ and $m \in \mathbb{Z}^n$, the set
$$
\begin{aligned}
&Q_\delta(m) = \{x \in \mathbb{R}^n : \text{for every } i, \\
&\qquad m_i \delta \le x_i < (m_i + 1)\delta\}
\end{aligned}
$$
is called a **grid cube** of side length $\delta$, and the set of all of them is written $\mathcal{D}(\delta)$. For an integer $k \ge 0$, the elements of $\mathcal{D}_k = \mathcal{D}(2^{-k})$ are called **dyadic cubes of level $k$**.

The following hold. In (1)–(3), $(X, d)$ is a metric space, $E \subseteq X$ is a nonempty totally bounded set, $\delta$, $\delta'$ are positive reals, and $k$, $l$ are integers $\ge 0$.

1. (Existence and re-choosing)
   - (i) $E$ can be covered by finitely many sets of diameter at most $\delta$. Hence $\operatorname{cvn}(E, \delta)$ is a well-defined natural number.
   - (ii) For a natural number $N$, $E$ can be covered by $N$ sets of diameter at most $\delta$ exactly when $\operatorname{cvn}(E, \delta) \le N$.
   - (iii) If $N = \operatorname{cvn}(E, \delta)$, there are nonempty subsets $A_1, \dots, A_N$ of $E$ with $\operatorname{diam} A_j \le \delta$ for every $j$ and $E = A_1 \cup \dots \cup A_N$.
   - (iv) If $(X', d')$ is a metric space, $E' \subseteq X'$, and $h : E \to E'$ is a bijection with $d'(h(x), h(y)) = d(x, y)$ for all points $x$, $y$ of $E$, then $E'$ is totally bounded and $\operatorname{cvn}(E', \delta) = \operatorname{cvn}(E, \delta)$.
   - (v) (Separated points) If $S$ is a finite subset of $E$ and any two distinct points of $S$ are at distance greater than $\delta$, then $|S| \le \operatorname{cvn}(E, \delta)$.
2. (Scales) If $\delta \le \delta'$, then $\operatorname{cvn}(E, \delta') \le \operatorname{cvn}(E, \delta)$. In particular, if $k \le l$, then $\operatorname{cvn}_k(E) \le \operatorname{cvn}_l(E)$.
3. (Sets)
   - (i) If $T$ is a nonempty subset of $E$, then $T$ is totally bounded and $\operatorname{cvn}(T, \delta) \le \operatorname{cvn}(E, \delta)$.
   - (ii) If $F \subseteq X$ is also a nonempty totally bounded set, then $E \cup F$ is totally bounded and $\operatorname{cvn}(E \cup F, \delta) \le \operatorname{cvn}(E, \delta) + \operatorname{cvn}(F, \delta)$.
   - (iii) $\overline{E}$ is totally bounded and $\operatorname{cvn}(\overline{E}, \delta) = \operatorname{cvn}(E, \delta)$.
4. (Grid cubes and sets) Let $\delta > 0$ be real.
   - (i) Every point of $\mathbb{R}^n$ lies in exactly one element of $\mathcal{D}(\delta)$; the one containing $x$ is $Q_\delta(m)$ with $m_i = \lfloor x_i / \delta \rfloor$ for every $i$. If $m, m' \in \mathbb{Z}^n$ are distinct, then $Q_\delta(m)$ and $Q_\delta(m')$ are disjoint nonempty sets.
   - (ii) A bounded subset of $\mathbb{R}^n$ meets only finitely many elements of $\mathcal{D}(\delta)$.
   - (iii) If $A \subseteq \mathbb{R}^n$ is nonempty and $|x_i - y_i| \le \delta$ for all points $x$, $y$ of $A$ and every $i$, then $A$ meets at most $2^n$ elements of $\mathcal{D}(\delta)$. In particular this holds if $A$ is nonempty and bounded with $\operatorname{diam} A \le \delta$.
5. (A single cube) Let $\delta > 0$ be real, $m \in \mathbb{Z}^n$ and $Q = Q_\delta(m)$.
   - (i) $|x_i - y_i| < \delta$ for all points $x$, $y$ of $Q$ and every $i$. $Q$ is bounded and $\operatorname{diam} Q \le \sqrt{n}\,\delta \le 2^n \delta$.
   - (ii) $\overline{Q}$ is the nondegenerate closed box determined by $\delta m$ and $\delta(m + (1, \dots, 1))$; all its side lengths are $\delta$ and its volume is $\delta^n$.
6. (Nesting of dyadic cubes) Let $k \le l$ be integers $\ge 0$.
   - (i) If $\mathcal{D}_k \cap \mathcal{D}_l \ne \emptyset$, then $k = l$. That is, the level of a dyadic cube is determined by the set alone.
   - (ii) If $Q' \in \mathcal{D}_l$, there is exactly one $Q \in \mathcal{D}_k$ with $Q' \subseteq Q$, and every other element of $\mathcal{D}_k$ is disjoint from $Q'$. Hence an element of $\mathcal{D}_k$ and an element of $\mathcal{D}_l$ are either disjoint or the latter is contained in the former.
   - (iii) If $Q \in \mathcal{D}_k$, then exactly $2^{n(l - k)}$ elements of $\mathcal{D}_l$ are contained in $Q$, and $Q$ is their union.
7. (Covering numbers of bounded sets) If $E \subseteq \mathbb{R}^n$ is nonempty and bounded, then $E$ is totally bounded. Moreover there is an integer $p \ge 0$ with $|x_i| \le 2^p$ for every point $x$ of $E$ and every $i$, and for each such $p$ and every integer $k \ge 0$
   $$
   \operatorname{cvn}_k(E) \le 2^{n(k + n + p + 2)}.
   $$
:::

## 직관

해안선을 지도 위에서 잰다고 합시다. 길이 대신 "반지름이 정해진 동전 몇 개로 해안선을 다 가릴 수 있는가"를 셉니다. 동전을 작게 할수록 더 많이 듭니다. 덮개 수는 이 개수입니다. 다만 동전처럼 모양을 정하지 않고 지름만 $\delta$ 이하로 제한합니다. 그래서 $\operatorname{cvn}(E, \delta)$는 $E$를 담은 공간이 아니라 $E$ 안의 거리만으로 정해집니다((1)의 (iii)과 (iv)).

덮개 수를 위에서 누르기는 쉽습니다. 덮개를 하나 보이면 됩니다. 아래에서 누르려면 모든 덮개를 상대해야 하는데, (1)의 (v)가 그 일을 합니다. 서로 $\delta$보다 멀리 떨어진 점들은 지름이 $\delta$ 이하인 집합 하나에 둘이 함께 들 수 없으므로, 점의 개수만큼 집합이 필요합니다.

손으로 셀 때는 모눈이 편합니다. 격자 정육면체는 왼쪽 면을 갖고 오른쪽 면을 갖지 않아서, 공간의 점마다 정확히 하나가 정해집니다. 한 변이 $\delta$인 모눈에서 지름이 $\delta$ 이하인 집합은 좌표축마다 이웃한 두 칸까지만 걸치므로 많아야 $2^n$칸을 만납니다((4)의 (iii)). 모눈으로 센 수와 덮개 수가 상수배까지 같은 까닭이 여기에 있습니다.

눈금을 $2^{-k}$으로 잡으면 다음 눈금의 모눈이 앞 눈금의 칸을 꼭 맞게 나눕니다. 수준 $k$의 칸 하나는 수준 $k + 1$의 칸 $2^n$개로 쪼개지고, 그래서 이진 정육면체들은 가지가 $2^n$개씩 뻗는 나무처럼 늘어섭니다((6)).

## 증명

:::idea
(1)의 있음은 완전유계의 정의에서 바로 나오고, 나머지 (1)–(3)은 덮개를 자르거나 합치거나 폐포로 바꾸는 일입니다. (4)–(6)은 좌표마다 바닥 함수를 써서 어느 칸인지를 정수로 적으면 정수의 계산이 됩니다.
:::

:::hint
지름이 $\delta$ 이하인 집합 $A$의 $i$번째 좌표들의 하한을 $a_i$라 하면 좌표는 모두 $a_i$와 $a_i + \delta$ 사이에 있습니다. 이 구간의 수 $t$에서 $\lfloor t / \delta \rfloor$가 가질 수 있는 값은 몇 개입니까?
:::

:::hint
수준 $l$의 칸의 번호 $m'_i$를 $2^{l - k}$으로 나눈 몫이 수준 $k$의 칸의 번호입니다.
:::

:::proof
"지름 (n)"은 [[diameter]], "완전유계 (n)"은 [[totally-bounded]], "바닥 (n)"은 [[floor-function|바닥 함수]]의 번호이다. $0$ 이상인 정수 $j$에서 $2^{-j} = (2^j)^{-1}$이고 지수의 합과 곱의 계산은 [[real-power|양수의 실수 거듭제곱]]의 (1), (2), (4)이다. $0$ 이상인 정수 $j$에서 $1 + j \le 2^j$이다. $j = 0$이면 등호이고, $j \ge 1$이면 [[bernoulli-inequality|베르누이 부등식]]에 $x = 1$을 넣은 것이다.

**1의 증명.** (i) $E$는 완전유계이므로 $E \subseteq \bigcup \{B(x, \delta/2) : x \in F\}$인 유한집합 $F \subseteq X$가 있다. $E \ne \emptyset$이므로 $F \ne \emptyset$이다. $F$의 원소를 $x_1, \dots, x_N$으로 늘어놓으면 $B(x_j, \delta/2)$는 지름 (5)에 의해 공집합이 아니고 유계이며 지름이 $\delta$ 이하이다. 따라서 $E$는 지름이 $\delta$ 이하인 집합 $N$개로 덮인다. 그런 자연수 가운데 가장 작은 것은 [[well-ordering-principle|정렬 원리]]의 2에 의해 있다.

(ii) $E$를 $N$개로 덮으면 $\operatorname{cvn}(E, \delta) \le N$이다. 거꾸로 $M = \operatorname{cvn}(E, \delta) \le N$이면 $M$개로 된 덮개 $A_1, \dots, A_M$의 뒤에 $A_M$을 $N - M$번 되풀이해 붙이면 된다.

(iii) $N$개로 된 덮개 $A_1, \dots, A_N$을 잡는다. $A_j \cap E = \emptyset$인 $j$가 있다고 하자. $E \ne \emptyset$이므로 $N \ge 2$이고, $A_j$를 지운 열이 $E$를 $N - 1$개로 덮어 $N$이 가장 작다는 것에 어긋난다. 따라서 모든 $A_j \cap E$는 공집합이 아니다. 지름 (4)에 의해 이 집합들은 유계이고 지름이 $\delta$ 이하이며, 그 합집합은 $E$이다. $A_j$ 대신 $A_j \cap E$를 쓰면 된다.

(iv) $E$에 부분공간 거리를 주면 완전유계 (3)에 의해 $E$는 완전유계 거리공간이다. $h$는 [[rn-identifications-and-concatenation|거리를 보존하는 전단사]]이므로 그 항목의 (1)의 (ii)에 의해 $E$의 열린 공을 같은 반지름의 $E'$의 열린 공으로 보낸다. 유한집합의 상은 [[image-of-finite-set|유한집합]]이므로 $E'$도 부분공간 거리로 완전유계이고, 다시 완전유계 (3)에 의해 $X'$에서 완전유계이다. (iii)의 $A_1, \dots, A_N$에 대하여 $h(A_j)$는 완전유계인 $E'$의 공집합이 아닌 부분집합이므로 완전유계 (1)과 (2)에 의해 유계이고, 그 두 점의 거리는 $A_j$의 두 점의 거리와 같아 $\delta$ 이하이다. 지름 (2)의 (iii)에 의해 $\operatorname{diam} h(A_j) \le \delta$이다. 이 집합들의 합집합은 $E'$이다. 따라서 $\operatorname{cvn}(E', \delta) \le \operatorname{cvn}(E, \delta)$이다. $h^{-1}$에 같은 논증을 쓰면 반대쪽 부등식을 얻는다.

(v) $N = \operatorname{cvn}(E, \delta)$이고 $A_1, \dots, A_N$이 $N$개로 된 덮개라 하자. $s \in S$에 $s \in A_j$인 가장 작은 $j$를 대응시키는 함수 $S \to \{1, \dots, N\}$은 단사이다. $s, s' \in S$가 같은 $j$로 가면 지름 (2)의 (ii)에 의해 $d(s, s') \le \delta$이므로 $s = s'$이기 때문이다. [[number-of-elements-is-unique|원소의 개수]]의 3에 의해 $|S| \le N$이다.

**2의 증명.** 지름이 $\delta$ 이하인 집합은 지름이 $\delta'$ 이하이므로 $\operatorname{cvn}(E, \delta)$개로 된 덮개가 눈금 $\delta'$에서도 덮개이다. $k \le l$이면 $2^{-l} \le 2^{-k}$이다.

**3의 증명.** (i) 완전유계 (2)에 의해 $T$는 완전유계이고, $E$의 덮개는 $T$의 덮개이다.

(ii) 모든 $\varepsilon > 0$에서 $E$와 $F$에서 잡은 공의 중심의 유한집합 둘을 합치면 [[disjoint-union-count]]의 (3)에 의해 유한집합이므로 $E \cup F$는 완전유계이다. $E$의 덮개와 $F$의 덮개를 이어 놓은 열은 $E \cup F$의 덮개이다.

(iii) 완전유계 (2)에 의해 $\overline{E}$는 완전유계이다. $E \subseteq \overline{E}$이므로 (i)에 의해 $\operatorname{cvn}(E, \delta) \le \operatorname{cvn}(\overline{E}, \delta)$이다. 거꾸로 $E \subseteq A_1 \cup \dots \cup A_N$이면 [[interior-and-closure]]의 (4)와 [[closure-of-union-and-intersection|합집합의 폐포]]의 (1)을 되풀이해 $\overline{E} \subseteq \overline{A_1} \cup \dots \cup \overline{A_N}$이고, 지름 (6)에 의해 $\operatorname{diam} \overline{A_j} = \operatorname{diam} A_j$이다.

**4의 증명.** (i) $x \in Q_\delta(m)$인 것은 정확히 모든 $i$에서 $m_i \le x_i/\delta < m_i + 1$일 때이고, 바닥 (1)에 의해 이것은 정확히 모든 $i$에서 $m_i = \lfloor x_i/\delta \rfloor$일 때이다. 따라서 $x$가 드는 격자 정육면체의 번호 $m$은 하나뿐이다. $\delta m \in Q_\delta(m)$이므로 격자 정육면체는 공집합이 아니고, $m \ne m'$이면 둘 다에 드는 점은 없다.

(ii) $A$가 유계이면 [[heine-borel-in-rn|하이네–보렐 정리]]의 (2)에 의해 $A$의 모든 점의 모든 성분의 절댓값이 $r$ 이하인 $r > 0$이 있다. $x \in A$이면 바닥 (2)에 의해 $\lfloor -r/\delta \rfloor \le \lfloor x_i/\delta \rfloor \le \lfloor r/\delta \rfloor$이다. 두 정수 사이의 정수는 유한 개이고, 그런 정수만을 성분으로 갖는 $m$은 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한 개이다([[subset-of-finite-set|유한집합의 부분집합]]은 유한집합이다). $A$와 만나는 $Q_\delta(m)$의 $m$은 (i)에 의해 이 가운데 하나이다.

(iii) $i$마다 $\{x_i : x \in A\}$는 공집합이 아니고, 가정에 의해 아래로 유계이다. 그 하한([[infimum-exists]]의 (4))을 $a_i$라 하고 $q_i = \lfloor a_i/\delta \rfloor$라 하자. $y \in A$이면 모든 $x \in A$에서 $y_i - \delta \le x_i$이므로 $y_i - \delta \le a_i \le y_i$이다. 따라서
$$
q_i \le \frac{a_i}{\delta} \le \frac{y_i}{\delta} \le \frac{a_i}{\delta} + 1 < q_i + 2
$$
이고, $\lfloor y_i/\delta \rfloor$는 $q_i$이거나 $q_i + 1$이다. 모든 $i$에서 $m_i \in \{q_i, q_i + 1\}$인 $m$은 [[number-of-functions|함수의 개수]]의 (4)에 의해 $2^n$개이고, (i)에 의해 $A$와 만나는 $Q_\delta(m)$의 $m$은 이 가운데 하나이다. $\operatorname{diam} A \le \delta$이면 지름 (2)의 (ii)와 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $|x_i - y_i| \le \lVert x - y \rVert \le \delta$이다.

**5의 증명.** (i) $x, y \in Q$이면 $x_i$와 $y_i$는 모두 $m_i\delta$ 이상 $(m_i + 1)\delta$ 미만이므로 $|x_i - y_i| < \delta$이다. $Q$는 $\delta m$과 $\delta(m + (1, \dots, 1))$이 정하는 닫힌 상자 $R$에 포함된다. [[closed-box-in-rn|닫힌 상자]]의 (3)에 의해 $R$는 콤팩트이므로 유계이고, 그 (4)에 의해 $R$의 두 점의 거리는 $\sqrt{n}\,\delta$ 이하이다. 따라서 $Q$는 유계이고 지름 (2)의 (iii)에 의해 $\operatorname{diam} Q \le \sqrt{n}\,\delta$이다. $n \le n^2$이므로 $\sqrt{n} \le n \le 2^n$이다.

(ii) 닫힌 상자의 (3)에 의해 $R$는 닫힌집합이므로 $\overline{Q} \subseteq R$이다([[interior-and-closure]]의 (2)). 거꾸로 $x \in R$이고 $r > 0$이라 하자. $s = \min\{1/2,\ r/(2\sqrt{n}\,\delta)\}$로 두고 $y = x - s(x - \delta m)$이라 하자. $0 \le x_i - \delta m_i \le \delta$이므로
$$
\begin{aligned}
0 &\le y_i - \delta m_i \\
&= (1 - s)(x_i - \delta m_i) \\
&\le (1 - s)\delta < \delta
\end{aligned}
$$
이고, $y \in Q$이다. $x, \delta m \in R$이므로 $\lVert x - y \rVert = s\lVert x - \delta m \rVert \le s\sqrt{n}\,\delta \le r/2 < r$이다. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $x \in \overline{Q}$이다. $R$는 모든 변의 길이가 $\delta > 0$이므로 비퇴화이다. $R$는 반지름 $\delta/2$인 닫힌 상자를 평행이동한 것이므로 닫힌 상자의 (6)과 (9)에 의해 부피는 $\delta^n$이다.

**6의 증명.** $M = 2^{l - k}$로 두면 $M$은 자연수이고 $2^{-k} = M 2^{-l}$이다.

(i) $Q \in \mathcal{D}_k \cap \mathcal{D}_l$이고 $k < l$이라 하자. $Q = Q_{2^{-k}}(m)$이면 $2^{-k}m$과 $2^{-k}m + \tfrac{1}{2} 2^{-k} e_1$은 $Q$의 점이고 첫째 성분의 차는 $2^{-k-1} \ge 2^{-l}$이다. 그런데 $Q \in \mathcal{D}_l$이므로 (5)의 (i)에 의해 이 차는 $2^{-l}$보다 작아야 한다. 모순이다.

(ii) $Q' = Q_{2^{-l}}(m')$이라 하고 모든 $i$에서 $q_i = \lfloor m'_i / M \rfloor$라 하자. 바닥 (4)에 의해 $m'_i = q_i M + r_i$이고 $r_i$는 $0 \le r_i \le M - 1$인 정수이다. $x \in Q'$이면
$$
\begin{aligned}
q_i 2^{-k} &= q_i M 2^{-l} \le m'_i 2^{-l} \le x_i \\
&< (m'_i + 1) 2^{-l} \\
&\le (q_i + 1) M 2^{-l} = (q_i + 1) 2^{-k}
\end{aligned}
$$
이므로 $x \in Q_{2^{-k}}(q)$이다. 곧 $Q' \subseteq Q_{2^{-k}}(q)$이다. (4)의 (i)에 의해 $\mathcal{D}_k$의 다른 원소는 $Q_{2^{-k}}(q)$와 서로소이므로 $Q'$과도 서로소이고, $Q' \ne \emptyset$이므로 $Q'$을 포함하지 않는다.

(iii) $Q = Q_{2^{-k}}(q)$라 하자. (ii)의 증명에 의해 $Q_{2^{-l}}(m') \subseteq Q$인 것은 정확히 모든 $i$에서 $\lfloor m'_i/M \rfloor = q_i$, 곧 $m'_i \in \{q_iM, q_iM + 1, \dots, q_iM + M - 1\}$일 때이다. 이 집합은 원소를 $M$개 가지므로 [[number-of-functions|함수의 개수]]의 (4)에 의해 그런 $m'$은 $M^n = 2^{n(l - k)}$개이고, (4)의 (i)에 의해 서로 다른 $m'$은 서로 다른 정육면체를 준다. $x \in Q$이면 $x$가 드는 $\mathcal{D}_l$의 원소는 $Q$와 만나므로 (ii)에 의해 $Q$에 포함된다. 따라서 $Q$는 이들의 합집합이다.

**7의 증명.** $E$가 유계이면 [[heine-borel-in-rn|하이네–보렐 정리]]의 (1)과 (2)에 의해 $E$는 콤팩트 집합에 포함되고, 완전유계 (4)와 (2)에 의해 완전유계이다. 같은 정리의 (2)에 의해 $E$의 모든 점의 모든 성분의 절댓값이 $r$ 이하인 $r > 0$이 있고, [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $r < p$인 자연수 $p$가 있으며 $p \le 2^p$이다.

이제 $p$가 진술의 조건을 만족한다고 하고 $l = k + n$으로 두자. $x \in E$이고 $x \in Q_{2^{-l}}(m)$이면 (4)의 (i)과 바닥 (2)에 의해 모든 $i$에서 $-2^{l + p} \le m_i \le 2^{l + p}$이다. 이런 정수는 $2 \cdot 2^{l + p} + 1 \le 2^{l + p + 2}$개이므로, $E$와 만나는 $\mathcal{D}_l$의 원소는 많아야 $2^{n(l + p + 2)}$개이다. (5)의 (i)에 의해 그 지름은 $2^n 2^{-l} = 2^{-k}$ 이하이고 그 합집합은 $E$를 포함한다. 따라서 (1)의 (ii)에 의해 $\operatorname{cvn}_k(E) \le 2^{n(k + n + p + 2)}$이다.
:::

## 예시와 반례

:::example[길이가 1인 선분의 덮개 수]
$E = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$이면 $0$ 이상인 모든 정수 $k$에서 $\operatorname{cvn}_k(E) = 2^k$입니다. $[0, 1]$을 $2^k$등분한 닫힌구간들이 덮개를 주므로 $\operatorname{cvn}_k(E) \le 2^k$입니다. $k = 0$이면 덮개 수는 자연수이므로 $1$입니다. $k \ge 1$이면 $0 \le j \le 2^k - 1$인 정수 $j$에 대하여 점 $\frac{j}{2^k - 1}e_1$을 봅니다. 점은 $2^k$개이고, 서로 다른 두 점의 거리는 $\frac{1}{2^k - 1} > 2^{-k}$ 이상입니다. (1)의 (v)에 의해 $\operatorname{cvn}_k(E) \ge 2^k$입니다.
:::

:::example[칸을 네 개 만나는 네 점]
$\mathbb{R}^2$에서 $A = \{(\pm\frac{1}{4}, \pm\frac{1}{4})\}$(부호의 네 조합)이라 합시다. 가장 먼 두 점의 거리는 $\frac{\sqrt{2}}{2}$이므로 $\operatorname{diam} A = \frac{\sqrt{2}}{2} < 1$입니다. 네 점은 $\mathcal{D}_0$의 서로 다른 네 원소에 하나씩 듭니다. 그래서 (4)의 (iii)의 $2^n$은 $n = 2$, $\delta = 1$에서 더 줄일 수 없습니다.
:::

:::counterexample[오른쪽 끝까지 닫은 칸의 겹침]
칸을 $\{te_1 : m \le t \le m + 1\}$($m$은 정수)로 바꾸면 $\mathbb{R}^1$의 점 $e_1$은 $m = 0$인 칸과 $m = 1$인 칸에 모두 듭니다. (4)의 (i)의 "정확히 하나"는 칸이 한쪽 끝만 가질 때의 성질입니다. 그 대신 격자 정육면체는 닫힌집합이 아니어서, 닫힌 상자의 부피를 쓰려면 (5)의 (ii)처럼 폐포를 씁니다.
:::

:::counterexample[겹치는 두 집합의 덮개 수]
$E = \{te_1 : 0 \le t \le 1\}$이고 $F = E$이면 $\operatorname{cvn}_1(E \cup F) = 2$이지만 $\operatorname{cvn}_1(E) + \operatorname{cvn}_1(F) = 4$입니다. (3)의 (ii)의 부등식은 등식이 아닐 수 있습니다.
:::

## 확인 질문

:::check[$E \subseteq \mathbb{R}^2$가 $(0, 0)$, $(1, 0)$, $(0, 1)$ 세 점의 집합이면 $\operatorname{cvn}_0(E)$와 $\operatorname{cvn}_1(E)$는?]
각각 $2$와 $3$입니다. $(1, 0)$과 $(0, 1)$의 거리는 $\sqrt{2} > 1$이므로 (1)의 (v)에 의해 $\operatorname{cvn}_0(E) \ge 2$이고, $\{(0, 0), (1, 0)\}$과 $\{(0, 1)\}$이 지름 $1$ 이하인 덮개입니다. 눈금이 $\frac{1}{2}$이면 세 점이 서로 $\frac{1}{2}$보다 멀므로 $3$개가 필요하고 한 점 집합 셋으로 충분합니다.
:::

:::check[$\mathbb{R}^3$의 수준 $2$의 이진 정육면체 하나에 포함되는 수준 $4$의 이진 정육면체는 몇 개인가?]
(6)의 (iii)에 의해 $2^{3 \cdot 2} = 64$개입니다. 좌표마다 $4$칸으로 나뉘므로 $4^3$개로 세어도 같습니다.
:::
