---
title: 기하적 단체
title_en: Geometric Simplex
aliases: [볼록 껍질, 볼록 계수, 기하적 독립, 아핀 독립, 무게중심 좌표, convex hull, geometrically independent, affinely independent, barycentric coordinates, geometric simplex]
kind: definition
field: algebraic-topology
msc: ["55U10", "52A20"]
level: undergrad
summary: ℝⁿ 의 공집합이 아닌 유한집합 A 의 볼록 결합 전체를 볼록 껍질 conv A 로 정의하고, A 가 기하적으로 독립일 때 conv A 를 A 가 펼치는 기하적 단체라 한다. 볼록 껍질이 A 를 품는 가장 작은 볼록집합이라는 것, 무게중심 좌표가 하나로 정해진다는 것, 두 부분 단체의 교집합, 꼭짓점이 단체로 정해진다는 것을 보이고, 표준기저의 점들이 펼치는 단체를 좌표로 나타내 콤팩트임을 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, image-of-finite-set, mathematical-induction, family-of-sets, real-number-arithmetic, order-properties-of-reals, absolute-value, vector-space, vector-space-basic-properties, real-function-space, standard-basis, linear-map, standard-inner-product, free-module-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, convex-set, euclidean-metric-on-rn, continuity-of-maps-into-rn, open-and-closed-sets-of-reals, closed-set, continuity-criteria, compact-space, heine-borel-in-rn, continuous-image-of-compact]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.1, p.52–53; Definition 4.1.2, Definition 4.1.3 과 그 뒤 문단, p.53; Definition 4.1.6 뒤 문단, p.54; Example 4.1.2 뒤 문단, p.55"
    checked: original
    note: "출처의 Definition 4.1.1 은 ℝⁿ 의 부분집합이 볼록이라는 것을 정의하고 점 x₀, …, x_k 의 convex hull 을 그것들을 품는 가장 작은 볼록 부분집합이라 한다. Definition 4.1.2 는 점의 열 x₀, …, x_k 가 geometrically independent 라는 것을 '합이 0 인 실수 t_i 로 만든 Σ t_i x_i 가 0 이면 모든 t_i 가 0' 으로 정의하고, 이것이 어느 세 점도 한 직선 위에 있지 않고 어느 네 점도 한 평면 위에 있지 않다는 것과 같다고 적는다. Definition 4.1.3 은 독립인 점들의 convex hull 을 k-simplex 라 하고 그것이 t_i ≥ 0, Σ t_i = 1 인 Σ t_i x_i 전체의 집합이라고 식으로 적은 뒤, 꼭짓점, 차원 k, 일부 꼭짓점이 펼치는 단체(face), 무게중심 좌표 t_i 를 이름 짓는다. 출처는 '가장 작은 볼록집합'과 이 식이 같은 집합이라는 것을 증명하지 않고, 무게중심 좌표가 하나로 정해진다는 것도 따로 진술하지 않는다. 이 항목은 볼록 껍질을 식으로 정의하고 (1)의 (ii)에서 가장 작은 볼록집합임을 증명하며, (2)의 (i)에서 좌표의 유일성을 증명한다. 이 항목은 점의 열 대신 유한집합 A 를 쓰므로 같은 점이 두 번 나오는 경우가 없다. 출처는 Definition 4.1.6 뒤 문단(p.54)에서 단체가 ℝⁿ 의 닫힌 유계 집합이므로 하이네–보렐 정리로 콤팩트라고 적고, (4)의 (iii)과 (5)는 이것을 증명한다. 반례 '한 직선 위의 세 점'은 Definition 4.1.2 의 '어느 세 점도 한 직선 위에 있지 않다'의 가장 작은 경우이다. Example 4.1.2 뒤 문단(p.55)은 꼭짓점이 N + 1 개인 추상 복합체를 ℝ^N 의 원점과 N 개의 표준기저 벡터에 놓아 나타낸다. 예시 '원점과 두 표준기저 벡터의 삼각형'의 세 점은 N = 2 일 때의 그 점들이다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4 Convexity, Proposition 8.1.23 뒤 문단, p.17; Example 8.1.24, Proposition 8.1.25, p.18; Exercise 8.1.14, p.19"
    checked: original
    note: "출처는 벡터공간의 부분집합 S 의 convex hull co(S) 를 S 를 품는 볼록집합 전체의 교집합으로 정의하고, 그것이 S 를 품는 가장 작은 볼록집합이라고 적는다. 이 항목은 유한집합의 볼록 껍질만 다루고 볼록 결합 전체로 정의하므로, 출처의 정의와 같은 집합이라는 것이 (1)의 (ii)이다. 출처의 Example 8.1.24 는 ℝ 에서 {0, 1} 의 convex hull 이 [0, 1] 이라는 것을 보이는데, (1)의 (iii)은 두 점의 볼록 껍질이 두 점을 잇는 선분이라는 같은 내용을 ℝⁿ 에서 진술한다. 출처의 Exercise 8.1.14 는 ℝ² 의 세 점 (0, 0), (0, 1), (1, 1) 의 convex hull 을 계산하게 하고, 예시 '원점과 두 표준기저 벡터의 삼각형'은 같은 종류의 계산을 다른 세 점에서 한다. 출처의 Proposition 8.1.25 는 선형사상이 볼록집합을 볼록집합으로 보낸다는 것을 볼록 결합의 상이 상들의 볼록 결합이라는 계산으로 증명하고, (1)의 (iv)의 T(conv A) ⊆ conv T(A) 는 같은 성질을 유한집합의 볼록 껍질에서 진술한 것이다."
  - ref: robins-algebraic-topology
    loc: "Simplicial complexes 소절, arxiv_version.tex:340"
    checked: original
    note: "출처는 ℝ^m 의 기하적으로 독립인 k + 1 개 점 {x₀, …, x_k} 의 볼록 껍질을 oriented k-simplex 라 하고 k ≤ m 을 적는다. 볼록 껍질과 기하적 독립은 따로 정의하지 않는다. 0-단체는 점, 1-단체는 선분, 2-단체는 삼각형, 3-단체는 사면체라는 예를 든다(341행)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.1 의 증명 문단과 표준기저 실현 문단을 원문으로, 빈 복합체 경우를 확인"
updated: 2026-12-17
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 벡터공간이다. $x \in \mathbb{R}^n$의 $k$에서의 값을 $x_k$로 쓰고, $e_k$는 [[standard-basis|표준기저]]의 것이며, $0_{\mathbb{R}^n}$은 영벡터이다. 유한집합 $A$와 함수 $u : A \to \mathbb{R}^n$에 대한 $\sum_{a \in A} u(a)$는 덧셈군 $(\mathbb{R}^n, +)$에서의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이고, 실숫값 함수 $t : A \to \mathbb{R}$에 대한 $\sum_{a \in A} t(a)$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다(앞의 아벨군 값의 합을 덧셈군 $\mathbb{R}$에 쓴 것과 같다는 것이 그 항목의 (2)의 (ii)이다). 선분과 볼록집합은 [[convex-set]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 콤팩트 부분집합은 [[compact-space]]의 것이다.

**볼록 결합과 볼록 껍질.** $A \subseteq \mathbb{R}^n$이 공집합이 아닌 유한집합이라 하자. 모든 $a \in A$에서 $t(a) \ge 0$이고 $\sum_{a \in A} t(a) = 1$인 함수 $t : A \to \mathbb{R}$를 $A$ 위의 **볼록 계수**라 하고, $A$ 위의 볼록 계수 $t$로 $\sum_{a \in A} t(a)\,a$의 꼴로 쓰이는 점을 $A$의 **볼록 결합**(convex combination)이라 한다. $A$의 볼록 결합 전체의 집합을 $\operatorname{conv} A$로 쓰고 $A$의 **볼록 껍질**(convex hull)이라 한다. 두 점의 볼록 결합은 [[convex-set]]의 볼록 결합과 같은 것이다(아래 (1)의 (iii)).

**기하적 독립.** 공집합이 아닌 유한집합 $A \subseteq \mathbb{R}^n$이 **기하적으로 독립**(geometrically independent)인 것은 정확히, $\sum_{a \in A} c(a) = 0$이고 $\sum_{a \in A} c(a)\,a = 0_{\mathbb{R}^n}$인 함수 $c : A \to \mathbb{R}$가 모든 $a \in A$에서 $c(a) = 0$인 함수뿐일 때이다. **아핀 독립**(affinely independent)이라고도 한다.

**기하적 단체.** $A$가 기하적으로 독립이면 $\operatorname{conv} A$를 $A$가 펼치는 **기하적 단체**(geometric simplex)라 하고, $A$의 원소를 그 **꼭짓점**, $|A| - 1$을 그 **차원**이라 한다. 꼭짓점이 집합 $\operatorname{conv} A$로 정해진다는 것은 아래 (2)의 (iv)이다. $x \in \operatorname{conv} A$이면 $x = \sum_{a \in A} t(a)\,a$인 $A$ 위의 볼록 계수 $t$는 (2)의 (i)에 의해 하나뿐이고, 그 $a \in A$에서의 값 $t(a)$를 $x$의 $a$에서의 **무게중심 좌표**(barycentric coordinate)라 한다. 이 강의에서 그냥 "단체"라 하면 단체 복합체의 원소(정수의 유한집합)이고, 기하적 단체는 $\mathbb{R}^n$의 부분집합이다.

다음이 성립한다. 아래에서 $A$는 $\mathbb{R}^n$의 공집합이 아닌 유한집합이다.

1. (볼록 껍질)
   - (i) $A \subseteq \operatorname{conv} A$이고, $\operatorname{conv} A$는 볼록이다.
   - (ii) $C \subseteq \mathbb{R}^n$이 볼록이고 $A \subseteq C$이면 $\operatorname{conv} A \subseteq C$이다. 따라서 $\operatorname{conv} A$는 $A$를 품는 볼록집합 가운데 가장 작은 것이다. 또 $B \subseteq A$가 공집합이 아니면 $\operatorname{conv} B \subseteq \operatorname{conv} A$이다.
   - (iii) $x, y \in \mathbb{R}^n$이면 $\operatorname{conv}\{x, y\}$는 $x$와 $y$를 잇는 선분이다. 특히 $\operatorname{conv}\{x\} = \{x\}$이다.
   - (iv) $m$이 자연수이고 $T : \mathbb{R}^n \to \mathbb{R}^m$이 [[linear-map|선형사상]]이면 $T(\operatorname{conv} A) \subseteq \operatorname{conv} T(A)$이다. $T$가 $A$ 위에서 단사이면, 곧 $a, a' \in A$이고 $Ta = Ta'$이면 $a = a'$이면, $T(\operatorname{conv} A) = \operatorname{conv} T(A)$이고, $A$ 위의 볼록 계수 $t$에 대하여 $T\bigl(\sum_{a \in A} t(a)\,a\bigr) = \sum_{b \in T(A)} s(b)\,b$이다. 여기서 $s$는 모든 $a \in A$에서 $s(Ta) = t(a)$인 $T(A)$ 위의 볼록 계수이다.
2. (기하적 독립) $A$가 기하적으로 독립이라 하자.
   - (i) (좌표의 유일성) $c, c' : A \to \mathbb{R}$가 $\sum_{a \in A} c(a) = \sum_{a \in A} c'(a)$이고 $\sum_{a \in A} c(a)\,a = \sum_{a \in A} c'(a)\,a$이면 $c = c'$이다. 특히 $\operatorname{conv} A$의 점마다 그 점을 볼록 결합으로 나타내는 $A$ 위의 볼록 계수는 하나뿐이고, $a \in A$의 무게중심 좌표는 $a$에서 $1$, $A$의 다른 점에서 $0$이다.
   - (ii) (꼭짓점의 일부가 펼치는 단체) $B \subseteq A$가 공집합이 아니면 $B$는 기하적으로 독립이고, $\operatorname{conv} B$는 $\operatorname{conv} A$의 점 가운데 $A - B$의 모든 점에서 무게중심 좌표가 $0$인 점 전체의 집합이다. $x \in \operatorname{conv} B$이면 $b \in B$에서 $x$의 $\operatorname{conv} B$에서의 무게중심 좌표와 $\operatorname{conv} A$에서의 무게중심 좌표는 같다.
   - (iii) (교집합과 포함) $B$, $B'$이 $A$의 공집합이 아닌 부분집합이라 하자. $B \cap B' \ne \emptyset$이면 $\operatorname{conv} B \cap \operatorname{conv} B' = \operatorname{conv}(B \cap B')$이고, $B \cap B' = \emptyset$이면 $\operatorname{conv} B \cap \operatorname{conv} B' = \emptyset$이다. 또 $\operatorname{conv} B \subseteq \operatorname{conv} B'$인 것은 정확히 $B \subseteq B'$일 때이다.
   - (iv) (꼭짓점은 단체로 정해진다) $A' \subseteq \mathbb{R}^n$이 기하적으로 독립인 공집합이 아닌 유한집합이고 $\operatorname{conv} A = \operatorname{conv} A'$이면 $A = A'$이다.
3. (작은 경우) $x \in \mathbb{R}^n$이면 $\{x\}$는 기하적으로 독립이다. $x \ne y$인 $x, y \in \mathbb{R}^n$이면 $\{x, y\}$는 기하적으로 독립이다.
4. (표준기저의 점이 펼치는 단체) $S \subseteq \{1, \dots, n\}$이 공집합이 아니라 하고 $E_S = \{e_k : k \in S\}$로 두자.
   - (i) $k, l \in \{1, \dots, n\}$이고 $e_k = e_l$이면 $k = l$이다. $E_S$는 원소를 $|S|$개 갖고 기하적으로 독립이다.
   - (ii) $\operatorname{conv} E_S$는 모든 $k \in \{1, \dots, n\}$에서 $x_k \ge 0$이고, $S$에 들지 않는 모든 $k$에서 $x_k = 0$이며, $\sum_{k=1}^{n} x_k = 1$인 $x \in \mathbb{R}^n$ 전체의 집합이다. $x \in \operatorname{conv} E_S$의 $e_k$($k \in S$)에서의 무게중심 좌표는 $x_k$이다.
   - (iii) $\operatorname{conv} E_S$는 $\mathbb{R}^n$에서 닫혀 있고 유계이며, $\mathbb{R}^n$의 콤팩트 부분집합이다.
5. (콤팩트) $\operatorname{conv} A$는 $\mathbb{R}^n$의 콤팩트 부분집합이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ is the vector space of the entry on real function spaces. The value of $x \in \mathbb{R}^n$ at $k$ is written $x_k$, $e_k$ is as in the entry on the standard basis, and $0_{\mathbb{R}^n}$ is the zero vector. For a finite set $A$ and a function $u : A \to \mathbb{R}^n$, $\sum_{a \in A} u(a)$ is the sum over a finite set in the additive group $(\mathbb{R}^n, +)$, and for a real-valued function $t : A \to \mathbb{R}$, $\sum_{a \in A} t(a)$ is the sum over a finite set of real numbers (by (2)(ii) of the former entry it equals the sum in the additive group $\mathbb{R}$). Line segments and convex sets are as in the entry on convex sets. $\mathbb{R}^n$ carries the euclidean metric and its metric topology, and compact subsets are as in the entry on compact spaces.

**Convex combinations and convex hulls.** Let $A \subseteq \mathbb{R}^n$ be a nonempty finite set. A function $t : A \to \mathbb{R}$ with $t(a) \ge 0$ for all $a \in A$ and $\sum_{a \in A} t(a) = 1$ is called a set of **convex coefficients** on $A$, and a point of the form $\sum_{a \in A} t(a)\,a$ with convex coefficients $t$ on $A$ is called a **convex combination** of $A$. The set of all convex combinations of $A$ is written $\operatorname{conv} A$ and called the **convex hull** of $A$. Convex combinations of two points are the convex combinations of the entry on convex sets ((1)(iii) below).

**Geometric independence.** A nonempty finite set $A \subseteq \mathbb{R}^n$ is **geometrically independent** exactly when the only function $c : A \to \mathbb{R}$ with $\sum_{a \in A} c(a) = 0$ and $\sum_{a \in A} c(a)\,a = 0_{\mathbb{R}^n}$ is the one with $c(a) = 0$ for all $a \in A$. This is also called **affinely independent**.

**Geometric simplices.** If $A$ is geometrically independent, $\operatorname{conv} A$ is called the **geometric simplex** spanned by $A$; the elements of $A$ are its **vertices** and $|A| - 1$ is its **dimension**. That the vertices are determined by the set $\operatorname{conv} A$ is (2)(iv) below. For $x \in \operatorname{conv} A$, the convex coefficients $t$ on $A$ with $x = \sum_{a \in A} t(a)\,a$ are unique by (2)(i), and the value $t(a)$ at $a \in A$ is called the **barycentric coordinate** of $x$ at $a$. In this course a plain "simplex" is an element of a simplicial complex (a finite set of integers), while a geometric simplex is a subset of $\mathbb{R}^n$.

The following hold, where $A$ is a nonempty finite subset of $\mathbb{R}^n$.

1. (Convex hulls)
   - (i) $A \subseteq \operatorname{conv} A$, and $\operatorname{conv} A$ is convex.
   - (ii) If $C \subseteq \mathbb{R}^n$ is convex and $A \subseteq C$, then $\operatorname{conv} A \subseteq C$. Hence $\operatorname{conv} A$ is the smallest convex set containing $A$. Moreover, if $B \subseteq A$ is nonempty, then $\operatorname{conv} B \subseteq \operatorname{conv} A$.
   - (iii) If $x, y \in \mathbb{R}^n$, then $\operatorname{conv}\{x, y\}$ is the line segment joining $x$ and $y$. In particular $\operatorname{conv}\{x\} = \{x\}$.
   - (iv) If $m$ is a natural number and $T : \mathbb{R}^n \to \mathbb{R}^m$ is a linear map, then $T(\operatorname{conv} A) \subseteq \operatorname{conv} T(A)$. If $T$ is injective on $A$, that is, $a, a' \in A$ and $Ta = Ta'$ imply $a = a'$, then $T(\operatorname{conv} A) = \operatorname{conv} T(A)$, and for convex coefficients $t$ on $A$ we have $T\bigl(\sum_{a \in A} t(a)\,a\bigr) = \sum_{b \in T(A)} s(b)\,b$, where $s$ is the convex coefficients on $T(A)$ with $s(Ta) = t(a)$ for all $a \in A$.
2. (Geometric independence) Let $A$ be geometrically independent.
   - (i) (Uniqueness of coordinates) If $c, c' : A \to \mathbb{R}$ satisfy $\sum_{a \in A} c(a) = \sum_{a \in A} c'(a)$ and $\sum_{a \in A} c(a)\,a = \sum_{a \in A} c'(a)\,a$, then $c = c'$. In particular each point of $\operatorname{conv} A$ is a convex combination of $A$ for only one set of convex coefficients on $A$, and the barycentric coordinates of $a \in A$ are $1$ at $a$ and $0$ at the other points of $A$.
   - (ii) (Simplices spanned by some of the vertices) If $B \subseteq A$ is nonempty, then $B$ is geometrically independent, and $\operatorname{conv} B$ is the set of points of $\operatorname{conv} A$ whose barycentric coordinates vanish at every point of $A - B$. For $x \in \operatorname{conv} B$ and $b \in B$, the barycentric coordinate of $x$ at $b$ in $\operatorname{conv} B$ equals the one in $\operatorname{conv} A$.
   - (iii) (Intersections and inclusions) Let $B$, $B'$ be nonempty subsets of $A$. If $B \cap B' \ne \emptyset$, then $\operatorname{conv} B \cap \operatorname{conv} B' = \operatorname{conv}(B \cap B')$, and if $B \cap B' = \emptyset$, then $\operatorname{conv} B \cap \operatorname{conv} B' = \emptyset$. Moreover $\operatorname{conv} B \subseteq \operatorname{conv} B'$ exactly when $B \subseteq B'$.
   - (iv) (The vertices are determined by the simplex) If $A' \subseteq \mathbb{R}^n$ is a nonempty finite geometrically independent set and $\operatorname{conv} A = \operatorname{conv} A'$, then $A = A'$.
3. (Small cases) If $x \in \mathbb{R}^n$, then $\{x\}$ is geometrically independent. If $x, y \in \mathbb{R}^n$ and $x \ne y$, then $\{x, y\}$ is geometrically independent.
4. (Simplices spanned by standard basis points) Let $S \subseteq \{1, \dots, n\}$ be nonempty and put $E_S = \{e_k : k \in S\}$.
   - (i) If $k, l \in \{1, \dots, n\}$ and $e_k = e_l$, then $k = l$. $E_S$ has $|S|$ elements and is geometrically independent.
   - (ii) $\operatorname{conv} E_S$ is the set of all $x \in \mathbb{R}^n$ with $x_k \ge 0$ for all $k \in \{1, \dots, n\}$, $x_k = 0$ for all $k$ not in $S$, and $\sum_{k=1}^{n} x_k = 1$. The barycentric coordinate of $x \in \operatorname{conv} E_S$ at $e_k$ ($k \in S$) is $x_k$.
   - (iii) $\operatorname{conv} E_S$ is closed and bounded in $\mathbb{R}^n$, and is a compact subset of $\mathbb{R}^n$.
5. (Compactness) $\operatorname{conv} A$ is a compact subset of $\mathbb{R}^n$.
:::

## 직관

평면에 한 직선 위에 있지 않은 점 세 개를 찍고 그 세 점을 품는 가장 작은 볼록한 도형을 그리면 삼각형이 됩니다. 삼각형의 점은 세 꼭짓점에 $0$ 이상이고 합이 $1$인 무게를 얹었을 때의 무게중심으로 모두 나타나고, 거꾸로 그런 무게중심은 모두 삼각형 안에 있습니다. 볼록 껍질은 이 "무게중심 전체"를 정의로 삼은 것이고, (1)의 (ii)가 그것이 그림에서 보는 "가장 작은 볼록 도형"과 같다는 것을 보장합니다.

세 점이 한 직선 위에 있으면 볼록 껍질은 삼각형이 아니라 선분으로 납작해지고, 가운데 점은 자기 자신으로도, 양 끝의 중점으로도 나타나 무게를 하나로 정할 수 없습니다. 기하적 독립은 이런 납작해짐을 막는 조건입니다. 정의의 두 식 $\sum c(a) = 0$, $\sum c(a)\,a = 0_{\mathbb{R}^n}$은 "합이 같은 두 무게가 같은 무게중심을 주면 두 무게는 같다"를 차이로 적은 것이어서, 독립이면 점마다 무게, 곧 무게중심 좌표가 하나로 정해집니다((2)의 (i)). 조건 $\sum c(a) = 0$을 빼면 원점을 품는 집합은 결코 조건을 만족하지 않게 되어, 원점을 꼭짓점으로 갖는 삼각형을 단체로 볼 수 없습니다(확인 질문 '합이 0 이라는 조건을 빼면'). 기하적 독립에서는 원점이 꼭짓점이어도 됩니다.

좌표가 하나로 정해지면 꼭짓점의 일부가 펼치는 작은 단체는 "나머지 꼭짓점에서 좌표가 $0$인 점들"로 읽히고((2)의 (ii)), 두 작은 단체가 겹치는 곳은 공통 꼭짓점이 펼치는 단체뿐이고, 공통 꼭짓점이 없으면 만나지 않습니다((2)의 (iii)). 다음 항목이 단체 복합체를 $\mathbb{R}^n$ 안에 놓을 때, 조각들이 이렇게 공통 꼭짓점의 단체에서만 만나는 것이 핵심입니다. 그때 쓰는 꼭짓점은 표준기저 $e_k$이고, 그 단체는 좌표가 $0$ 이상이고 합이 $1$인 점들이어서 무게중심 좌표가 곧 보통의 좌표입니다((4)의 (ii)).

## 증명

:::idea
(1)은 볼록 계수의 계산이고, 가장 작다는 것은 꼭짓점 하나를 떼어 내는 귀납이다. (2)는 모두 "두 볼록 계수의 차는 정의의 $c$이다"라는 한 가지 관찰에서 나온다. (4)는 $e_k$의 $j$에서의 값을 읽는 계산이고, 콤팩트성은 좌표 함수의 역상으로 닫혀 있음을 보이고 하이네–보렐 정리를 쓴다. (5)는 표준기저의 단체를 선형사상으로 옮긴다.
:::

:::hint
(1)의 (ii)에서 $A$의 한 점 $a_0$의 볼록 계수 $t(a_0)$가 $1$보다 작으면 $\lambda = 1 - t(a_0) > 0$으로 나머지 계수를 나누어 $A - \{a_0\}$의 볼록 결합 $y$를 만들 수 있고, $x = (1 - \lambda)a_0 + \lambda y$입니다.
:::

:::hint
(2)의 (iv)에서 $a \in A$를 $A'$의 볼록 결합으로 쓰고 $A'$의 점을 다시 $A$의 볼록 결합으로 쓰면 $a$가 $A$의 볼록 결합으로 다시 나타납니다. $a$의 좌표는 $a$에서만 $0$이 아니므로, $0$ 이상인 항들의 합이 $0$이 되는 자리를 읽으면 됩니다.
:::

:::proof
이 증명에서 실숫값 함수의 합에 관한 번호는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, $\mathbb{R}^n$에서의 합에 관한 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]](아래에서 "군의 합")의 것이다. $\mathbb{R}$는 단위원을 갖는 가환환이고 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (8)의 (ii)에 의해 $\mathbb{R}^n = \mathbb{R}^{\{1, \dots, n\}}$은 그 항목의 $\mathbb{R}$-가군과 같은 연산을 가지므로, 그 항목의 (2)와 (9)를 쓸 수 있다. 곧 유한집합 $Y$와 함수 $u : Y \to \mathbb{R}^n$, $j \in \{1, \dots, n\}$에 대하여 (가) $\bigl(\sum_{y \in Y} u(y)\bigr)_j = \sum_{y \in Y} u(y)_j$이고, 실수 $r$, 함수 $c : Y \to \mathbb{R}$, $w \in \mathbb{R}^n$, $g : Y \to \mathbb{R}^n$에 대하여 (나) $r \sum_{y \in Y} g(y) = \sum_{y \in Y} r\,g(y)$, $\bigl(\sum_{y \in Y} c(y)\bigr) w = \sum_{y \in Y} c(y)\,w$이다.

**(1)의 증명.** (i) $b \in A$이면 $b$에서 $1$, $A$의 다른 점에서 $0$인 함수 $t$는 볼록 계수이고(실수의 합 (5)의 (iii)과 (1)의 (iii)으로 $\sum t = t(b) = 1$), 군의 합 (4)의 (iv)에 의해 $\sum_{a \in A} t(a)\,a = b$이다. 따라서 $b \in \operatorname{conv} A$이다. $x = \sum t(a)\,a$, $y = \sum s(a)\,a$가 $\operatorname{conv} A$의 점이고 $0 \le \lambda \le 1$이면 (나)와 군의 합 (4)의 (i)에 의해
$$
\begin{aligned}
&(1 - \lambda)x + \lambda y \\
&\quad = \sum_{a \in A} \bigl((1 - \lambda)t(a) + \lambda s(a)\bigr) a
\end{aligned}
$$
이다. 계수는 $0$ 이상이고 실수의 합 (4)의 (i)에 의해 그 합은 $(1 - \lambda) + \lambda = 1$이므로 이 점은 $\operatorname{conv} A$에 든다.

(ii) $|A|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "원소가 $m$개인 공집합이 아닌 유한집합 $A$와 $A$를 품는 모든 볼록집합 $C$에 대하여 $\operatorname{conv} A \subseteq C$"를 보인다. $m = 1$이면 $A = \{a_0\}$이고, 볼록 계수 $t$는 실수의 합 (1)의 (iii)에 의해 $t(a_0) = 1$이므로 군의 합 (1)의 (iii)에 의해 $\operatorname{conv} A = \{a_0\} \subseteq C$이다. $m \ge 1$에서 성립한다고 하고 $A$가 원소를 $m + 1$개 갖는다고 하자. $A$의 원소 $a_0$ 하나를 잡고 $B = A - \{a_0\}$로 두면 $B$는 원소를 $m$개 갖는 공집합이 아닌 집합이다. $x = \sum_{a \in A} t(a)\,a$라 하자. 군의 합 (7)의 (ii)와 (1)의 (iii), 실수의 합 (5)의 (ii)에 의해
$$
\begin{aligned}
x &= t(a_0)a_0 + \sum_{a \in B} t(a)\,a, \\
1 &= t(a_0) + \sum_{a \in B} t(a)
\end{aligned}
$$
이다. $t(a_0) = 1$이면 $\sum_{a \in B} t(a) = 0$이고, $b \in B$마다 실수의 합 (5)의 (iii)을 $E = \{b\}$에 쓰면 $0 \le t(b) \le 0$이므로 모든 계수가 $0$이고, 군의 합 (4)의 (iii)에 의해 $x = a_0 \in C$이다. $t(a_0) < 1$이면 $\lambda = 1 - t(a_0) = \sum_{a \in B} t(a) > 0$이고, $B$ 위의 함수 $s(a) = \lambda^{-1}t(a)$는 실수의 합 (4)의 (i)에 의해 볼록 계수이다. $y = \sum_{a \in B} s(a)\,a$는 $\operatorname{conv} B$에 들고, $B \subseteq A \subseteq C$이므로 귀납 가정에 의해 $y \in C$이다. (나)에 의해 $\lambda y = \sum_{a \in B} t(a)\,a$이므로 $x = (1 - \lambda)a_0 + \lambda y$이고, $0 < \lambda \le 1$이며 $a_0, y \in C$이므로 $C$가 볼록이라는 것에 의해 $x \in C$이다.

(i)에 의해 $\operatorname{conv} A$는 $A$를 품는 볼록집합이므로 그런 것 가운데 가장 작다. $B \subseteq A$가 공집합이 아니면 $\operatorname{conv} A$는 $B$를 품는 볼록집합이므로 $\operatorname{conv} B \subseteq \operatorname{conv} A$이다.

(iii) $x = y$이면 $\{x, y\} = \{x\}$이고 (ii)의 $m = 1$인 경우의 계산에서 $\operatorname{conv}\{x\} = \{x\}$이며, [[convex-set]]의 (1)에 의해 $x$와 $x$를 잇는 선분도 $\{x\}$이다. $x \ne y$이면 $\{x, y\}$ 위의 볼록 계수는 $0 \le \tau \le 1$인 실수 $\tau$로 $t(x) = 1 - \tau$, $t(y) = \tau$인 함수와 같은 것이고(실수의 합 (5)의 (i)과 (1)의 (iii)으로 합이 $t(x) + t(y)$), 군의 합 (7)의 (i)과 (1)의 (iii)에 의해 $\sum t(a)\,a = (1 - \tau)x + \tau y$이다. 따라서 $\operatorname{conv}\{x, y\}$는 선분이다.

(iv) $T$는 (T-합)에 의해 덧셈군 사이의 준동형이므로 군의 합 (5)의 (i)과 (T-배)에 의해 $T\bigl(\sum_{a \in A} t(a)\,a\bigr) = \sum_{a \in A} t(a)\,Ta$이다. [[image-of-finite-set|유한집합의 상]]의 1에 의해 $T(A)$는 공집합이 아닌 유한집합이다. $b \in T(A)$마다 $A_b = \{a \in A : Ta = b\}$, $s(b) = \sum_{a \in A_b} t(a)$로 두면 $s(b) \ge 0$이고, 실수의 합 (6)에 의해 $\sum_{b \in T(A)} s(b) = \sum_{a \in A} t(a) = 1$이다. 군의 합 (8)과 (나)에 의해
$$
\begin{aligned}
\sum_{a \in A} t(a)\,Ta &= \sum_{b \in T(A)} \sum_{a \in A_b} t(a)\,b \\
&= \sum_{b \in T(A)} s(b)\,b
\end{aligned}
$$
이므로 $T(\operatorname{conv} A) \subseteq \operatorname{conv} T(A)$이다. $T$가 $A$ 위에서 단사이면 $A_{Ta} = \{a\}$이므로 $s(Ta) = t(a)$이다. 거꾸로 $s$가 $T(A)$ 위의 볼록 계수이면 $t(a) = s(Ta)$로 정한 $t$는 $0$ 이상이고, $a$에 $Ta$를 대응시키는 함수 $A \to T(A)$는 [[image-of-finite-set|유한집합의 상]]의 2에 의해 전단사이므로 실수의 합 (3)에 의해 $\sum_{a \in A} t(a) = \sum_{b \in T(A)} s(b) = 1$이다. 방금의 계산으로 $T\bigl(\sum t(a)\,a\bigr) = \sum s(b)\,b$이므로 $\operatorname{conv} T(A) \subseteq T(\operatorname{conv} A)$이다.

**(2)의 증명.** (i) $d = c - c'$로 두면 실수의 합 (4)의 (i)과 군의 합 (4)의 (i), (나)에 의해 $\sum_{a \in A} d(a) = 0$이고 $\sum_{a \in A} d(a)\,a = 0_{\mathbb{R}^n}$이다. 기하적 독립에 의해 $d$의 값은 모두 $0$이므로 $c = c'$이다. 볼록 계수는 합이 모두 $1$이므로 둘째 문장이 따르고, $a$를 나타내는 볼록 계수는 (1)의 (i)의 증명에서 본 것이다.

(ii) $c : B \to \mathbb{R}$가 $\sum_{b \in B} c(b) = 0$, $\sum_{b \in B} c(b)\,b = 0_{\mathbb{R}^n}$이라 하자. $B$에서 $c$, $A - B$에서 $0$인 함수 $\hat{c} : A \to \mathbb{R}$는 실수의 합 (5)의 (iii)과 군의 합 (7)의 (iii)에 의해 같은 두 합을 가지므로, $A$의 독립에 의해 값이 모두 $0$이고 $c$도 그렇다. 따라서 $B$는 기하적으로 독립이다. $x = \sum_{b \in B} t(b)\,b \in \operatorname{conv} B$이면 같은 방법으로 $t$를 영으로 넓힌 $\hat{t}$는 $A$ 위의 볼록 계수이고 $x = \sum_{a \in A} \hat{t}(a)\,a$이므로, (i)에 의해 $x$의 $\operatorname{conv} A$에서의 무게중심 좌표는 $\hat{t}$이다. 곧 $x \in \operatorname{conv} A$이고, $A - B$에서 좌표가 $0$이며, $B$에서 두 좌표가 같다. 거꾸로 $x = \sum_{a \in A} t(a)\,a \in \operatorname{conv} A$이고 $A - B$에서 $t$가 $0$이면, 실수의 합 (5)의 (iii)과 군의 합 (7)의 (iii)에 의해 $t|_B$는 $B$ 위의 볼록 계수이고 $x = \sum_{b \in B} t(b)\,b \in \operatorname{conv} B$이다.

(iii) $x \in \operatorname{conv} B \cap \operatorname{conv} B'$이면, $x$의 $\operatorname{conv} A$에서의 무게중심 좌표 $t$는 (ii)에 의해 $A - B$와 $A - B'$에서 $0$이므로 $A - (B \cap B')$에서 $0$이다. $B \cap B' = \emptyset$이면 $t$의 값이 모두 $0$이 되어 실수의 합 (4)의 (iv)에 의해 $\sum t = 0 \ne 1$이므로 그런 $x$는 없다. $B \cap B' \ne \emptyset$이면 (ii)에 의해 $x \in \operatorname{conv}(B \cap B')$이다. 거꾸로 $\operatorname{conv}(B \cap B') \subseteq \operatorname{conv} B \cap \operatorname{conv} B'$은 (1)의 (ii)이다. 포함에 대하여, $B \subseteq B'$이면 (1)의 (ii)에 의해 $\operatorname{conv} B \subseteq \operatorname{conv} B'$이다. 거꾸로 $\operatorname{conv} B \subseteq \operatorname{conv} B'$이고 $b \in B$이면 $b \in \operatorname{conv} B'$이고, (i)에 의해 $b$의 좌표는 $b$에서 $1$이므로 (ii)에 의해 $b \notin A - B'$, 곧 $b \in B'$이다.

(iv) $a \in A$라 하자. $a \in \operatorname{conv} A'$이므로 $a = \sum_{b \in A'} s(b)\,b$인 $A'$ 위의 볼록 계수 $s$가 있다. $b \in A'$마다 $b \in \operatorname{conv} A$이므로 $b$의 $\operatorname{conv} A$에서의 무게중심 좌표를 $t_b$라 하면 $b = \sum_{a' \in A} t_b(a')\,a'$이다. 실수 $r(a') = \sum_{b \in A'} s(b)\,t_b(a')$로 $A$ 위의 함수 $r$을 정하면, (나)와 군의 합 (9), 실수의 합 (7)에 의해
$$
\begin{aligned}
a &= \sum_{b \in A'} \sum_{a' \in A} s(b)\,t_b(a')\,a' \\
&= \sum_{a' \in A} r(a')\,a'
\end{aligned}
$$
이고 $\sum_{a' \in A} r(a') = \sum_{b \in A'} s(b) = 1$이다. (i)에 의해 $r(a) = 1$이고 $a' \ne a$이면 $r(a') = 0$이다. $s(b)t_b(a') \ge 0$이므로 실수의 합 (5)의 (iii)에 의해, $a' \ne a$이면 모든 $b \in A'$에서 $s(b)\,t_b(a') = 0$이다. $\sum s = 1$이므로 $s(b) \ne 0$인 $b \in A'$이 있다(모두 $0$이면 합이 $0$이다). 그 $b$에서 $a' \ne a$인 모든 $a'$에 대해 $t_b(a') = 0$이므로 $t_b(a) = 1$이고, 군의 합 (4)의 (iv)에 의해 $b = t_b(a)\,a = a$이다. 따라서 $a \in A'$이다. 이로써 $A \subseteq A'$이고, $A$와 $A'$의 자리를 바꾸면 $A' \subseteq A$이다.

**(3)의 증명.** $c : \{x\} \to \mathbb{R}$의 합이 $0$이면 실수의 합 (1)의 (iii)에 의해 $c(x) = 0$이다. $x \ne y$이고 $c : \{x, y\} \to \mathbb{R}$의 두 합이 $0$이면, (1)의 (iii)의 증명과 같이 두 합은 $c(x) + c(y)$와 $c(x)x + c(y)y$이다. $c(y) = -c(x)$를 넣으면 [[vector-space-basic-properties]]의 (B9), (B11)에 의해 $c(x)(x - y) = 0_{\mathbb{R}^n}$이고, (B12)에 의해 $x - y \ne 0_{\mathbb{R}^n}$이므로 (B6)에 의해 $c(x) = 0$이며 $c(y) = -c(x) = 0$이다.

**(4)의 증명.** (i) $e_k = e_l$이면 $k$에서의 값을 비교해 $1 = e_l(k)$이므로 $l = k$이다. 따라서 $k$에 $e_k$를 대응시키는 함수 $S \to E_S$는 전단사이고, [[finite-set]]의 (F4)에 의해 $E_S$는 원소를 $|S|$개 갖는다. $c : E_S \to \mathbb{R}$가 $\sum_{e \in E_S} c(e)\,e = 0_{\mathbb{R}^n}$이라 하자. $j \in S$이면 (가)와 군의 합 (4)의 (iv)에 의해 이 합의 $j$에서의 값은 $\sum_{e \in E_S} c(e)\,e(j) = c(e_j)$이므로 $c(e_j) = 0$이다. 따라서 $E_S$는 기하적으로 독립이다(합이 $0$이라는 조건은 쓰지 않았다).

(ii) $x = \sum_{e \in E_S} t(e)\,e$가 $E_S$의 볼록 결합이라 하자. (가)와 군의 합 (4)의 (iii), (iv)에 의해 $j \in S$이면 $x_j = t(e_j) \ge 0$이고 $j \notin S$이면 $x_j = 0$이다. 실수의 합 (5)의 (iii)과 (3)에 의해
$$
\begin{aligned}
\sum_{k=1}^{n} x_k &= \sum_{k \in S} x_k = \sum_{k \in S} t(e_k) \\
&= \sum_{e \in E_S} t(e) = 1
\end{aligned}
$$
이다(왼쪽의 $\sum_{k=1}^{n} x_k$가 $\sum_{k \in \{1, \dots, n\}} x_k$와 같은 것은 실수의 합 (2)의 (i)). 둘째 등호는 $x_k = t(e_k)$이고, 셋째 등호는 전단사 $S \to E_S$로 옮긴 것이다. 거꾸로 $x$가 세 조건을 만족하면 $t(e_k) = x_k$($k \in S$)로 정한 $t$는 같은 계산으로 $E_S$ 위의 볼록 계수이고, [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (3)을 $X = \{1, \dots, n\}$에 쓰고 군의 합 (7)의 (iii), (3)을 쓰면
$$
\begin{aligned}
x &= \sum_{k=1}^{n} x_k\,e_k = \sum_{k \in S} x_k\,e_k \\
&= \sum_{e \in E_S} t(e)\,e
\end{aligned}
$$
이다. 따라서 $x \in \operatorname{conv} E_S$이고, (2)의 (i)에 의해 $e_k$에서의 무게중심 좌표는 $t(e_k) = x_k$이다.

(iii) $k \in \{1, \dots, n\}$마다 $k$번째 좌표 함수 $\pi_k : \mathbb{R}^n \to \mathbb{R}$, $\pi_k(x) = x_k$는 [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]의 (4)의 (i)에 의해 연속이다. 항등함수 $\mathbb{R}^n \to \mathbb{R}^n$은 그 성분 함수가 좌표 함수이므로 같은 항목의 (1)에 의해 연속이고, 모든 값이 $1$인 $u \in \mathbb{R}^n$에 대하여 $x$에서의 값이 $\langle x, u \rangle$인 함수 $\sigma : \mathbb{R}^n \to \mathbb{R}$는 같은 항목의 (3)에 의해 연속이다. [[standard-inner-product|표준내적]]의 정의와 실수의 합 (2)의 (ii)에 의해 $\sigma(x) = \sum_{k=1}^{n} x_k$이다. $P = \{y \in \mathbb{R} : 0 \le y\}$, $\{0\}$, $\{1\}$은 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (2)에 의해 닫힌집합이므로, [[closed-set]]의 (6)과 [[continuity-criteria|연속의 판정]]의 (1)에 의해 그 역상은 $\mathbb{R}^n$의 닫힌집합이다. (ii)에 의해 $\operatorname{conv} E_S$는 닫힌집합들의 [[family-of-sets|집합족]]
$$
\begin{aligned}
&\{\pi_k^{-1}(P) : 1 \le k \le n\} \\
&\cup \{\pi_k^{-1}(\{0\}) : k \notin S\} \\
&\cup \{\sigma^{-1}(\{1\})\}
\end{aligned}
$$
의 교집합이므로 [[closed-set]]의 (2)에 의해 닫혀 있다. $x \in \operatorname{conv} E_S$이면 실수의 합 (5)의 (iii)에 의해 $0 \le x_k \le \sum_{j=1}^{n} x_j = 1$이므로 모든 $k$에서 $|x_k| \le 1$이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 $\operatorname{conv} E_S$는 유계이다. 같은 항목의 (3)에 의해 $\operatorname{conv} E_S$는 콤팩트 부분집합이다.

**(5)의 증명.** $m = |A|$로 두고 전단사 $h : \{1, \dots, m\} \to A$를 하나 잡는다. $y \in \mathbb{R}^m$에서의 값이 $\sum_{k=1}^{m} y_k\,h(k)$인 함수 $T : \mathbb{R}^m \to \mathbb{R}^n$은 군의 합 (4)의 (i)과 (나)에 의해 선형사상이고, 군의 합 (4)의 (iv)에 의해 $\mathbb{R}^m$의 $e_k$를 $h(k)$로 보낸다. (4)의 (i)과 $h$가 단사라는 것에 의해 $T$는 $E = \{e_k : 1 \le k \le m\} \subseteq \mathbb{R}^m$ 위에서 단사이고 $T(E) = A$이므로, (1)의 (iv)에 의해 $T(\operatorname{conv} E) = \operatorname{conv} A$이다. $\operatorname{conv} E$는 (4)의 (iii)을 $\mathbb{R}^m$과 $S = \{1, \dots, m\}$에 쓰면 콤팩트이고, $T$는 [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]의 (4)의 (iii)에 의해 연속이므로, [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $\operatorname{conv} A$는 콤팩트 부분집합이다.
:::

## 예시와 반례

:::example[원점과 두 표준기저 벡터의 삼각형]
$\mathbb{R}^2$에서 $A = \{0_{\mathbb{R}^2}, e_1, e_2\}$를 봅시다. $c(0_{\mathbb{R}^2}) + c(e_1) + c(e_2) = 0$이고 $c(e_1)e_1 + c(e_2)e_2 = 0_{\mathbb{R}^2}$이면 두 좌표를 읽어 $c(e_1) = c(e_2) = 0$이고, 첫 식에서 $c(0_{\mathbb{R}^2}) = 0$입니다. 따라서 $A$는 기하적으로 독립이고 $\operatorname{conv} A$는 $2$차원 기하적 단체입니다. 볼록 계수 $t$로 만든 점은 $t(e_1)e_1 + t(e_2)e_2 = (t(e_1), t(e_2))$이므로, $\operatorname{conv} A$는 $x_1 \ge 0$, $x_2 \ge 0$, $x_1 + x_2 \le 1$인 점 $x$ 전체입니다. 그런 $x$의 무게중심 좌표는 $e_1$, $e_2$, $0_{\mathbb{R}^2}$에서 차례로 $x_1$, $x_2$, $1 - x_1 - x_2$입니다. 예컨대 $(1/4, 1/2)$의 좌표는 $1/4$, $1/2$, $1/4$입니다.

이처럼 기하적 독립에서는 원점이 꼭짓점이어도 됩니다(확인 질문 '합이 0 이라는 조건을 빼면').
:::

:::example[표준기저 세 점의 삼각형]
$\mathbb{R}^3$에서 $S = \{1, 2, 3\}$이면 (4)의 (ii)에 의해 $\operatorname{conv} E_S$는 좌표가 모두 $0$ 이상이고 합이 $1$인 점 전체이고, 무게중심 좌표는 보통의 좌표 그대로입니다. 점 $(1/2, 1/2, 0)$은 $e_3$에서의 좌표가 $0$이므로 (2)의 (ii)에 의해 변 $\operatorname{conv}\{e_1, e_2\}$ 위에 있고, 점 $(1/3, 1/3, 1/3)$은 세 좌표가 모두 양수여서 어느 변에도 없습니다. 두 변 $\operatorname{conv}\{e_1, e_2\}$와 $\operatorname{conv}\{e_2, e_3\}$의 교집합은 (2)의 (iii)에 의해 $\operatorname{conv}\{e_2\} = \{e_2\}$이고, $\operatorname{conv}\{e_1\}$과 $\operatorname{conv}\{e_3\}$은 만나지 않습니다.
:::

:::counterexample[한 직선 위의 세 점]
$\mathbb{R}^2$의 세 점 $p = (0, 0)$, $q = (1, 0)$, $r = (2, 0)$에 $c(p) = 1$, $c(q) = -2$, $c(r) = 1$을 주면 $c$의 합은 $0$이고 $p - 2q + r = 0_{\mathbb{R}^2}$입니다. 따라서 $\{p, q, r\}$은 기하적으로 독립이 아닙니다. 실제로 $q$는 자기 자신($q$에 계수 $1$)으로도, $p$와 $r$의 중점($p$와 $r$에 계수 $1/2$)으로도 나타나 볼록 계수가 하나로 정해지지 않습니다. 볼록 껍질도 삼각형이 아니라 선분입니다. $q$가 볼록집합 $\operatorname{conv}\{p, r\}$에 들므로 (1)의 (ii)에 의해 $\operatorname{conv}\{p, q, r\} \subseteq \operatorname{conv}\{p, r\}$이고, 거꾸로의 포함도 (1)의 (ii)이기 때문입니다. 이 경우에도 $\operatorname{conv}\{p, q\}$와 $\operatorname{conv}\{q, r\}$은 첫째 좌표가 각각 $0$ 이상 $1$ 이하, $1$ 이상 $2$ 이하인 $x$축 위의 점들이어서 교집합이 $\{q\}$이지만 $\operatorname{conv}\{q\} \subseteq \operatorname{conv}\{p, r\}$이면서 $\{q\} \not\subseteq \{p, r\}$이므로, 독립이 아니면 (2)의 (iii)의 포함 판정이 깨집니다.
:::

## 확인 질문

:::check[한 점과 두 점]
$x \in \mathbb{R}^n$일 때 $\{x\}$가 펼치는 기하적 단체와 그 차원은 무엇입니까? $x = 0_{\mathbb{R}^n}$이어도 독립입니까?

---

(3)에 의해 $\{x\}$는 기하적으로 독립이고, (1)의 (iii)에 의해 그 단체는 $\{x\}$이며 차원은 $1 - 1 = 0$입니다. 독립의 정의에서 $c(x) = 0$은 합이 $0$이라는 조건에서 이미 나오므로, $x = 0_{\mathbb{R}^n}$이어도 독립입니다.
:::

:::check[합이 0 이라는 조건을 빼면]
기하적 독립의 정의에서 $\sum_{a \in A} c(a) = 0$이라는 조건을 빼면, 첫 예시의 $\{0_{\mathbb{R}^2}, e_1, e_2\}$는 그 조건을 만족합니까?

---

만족하지 않습니다. 조건을 빼면 "$\sum c(a)\,a = 0_{\mathbb{R}^n}$이면 $c$의 값이 모두 $0$"이 되는데, $c(0_{\mathbb{R}^2}) = 1$, $c(e_1) = c(e_2) = 0$이 이 식을 만족하면서 $0$이 아닌 값을 갖습니다. 원점을 품는 집합은 그 조건을 결코 만족하지 않으므로, 원점을 꼭짓점으로 하는 삼각형을 단체로 보려면 합이 $0$이라는 조건이 필요합니다.
:::

:::check[변 위의 점]
$\mathbb{R}^3$의 점 $x = (0, 2/5, 3/5)$는 $\operatorname{conv}\{e_1, e_2, e_3\}$의 어느 변 위에 있습니까? 그 변에서의 무게중심 좌표는 무엇입니까?

---

좌표가 $0$ 이상이고 합이 $1$이므로 (4)의 (ii)에 의해 $x \in \operatorname{conv}\{e_1, e_2, e_3\}$이고, $e_1$에서의 좌표가 $0$이므로 (2)의 (ii)에 의해 $x \in \operatorname{conv}\{e_2, e_3\}$입니다. 같은 (ii)에 의해 그 변에서의 좌표도 $e_2$에서 $2/5$, $e_3$에서 $3/5$입니다.
:::
