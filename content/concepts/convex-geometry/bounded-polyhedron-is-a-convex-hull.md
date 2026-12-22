---
title: 유계인 다면체와 유한집합의 볼록 껍질
title_en: Bounded Polyhedra and Convex Hulls of Finite Sets
aliases: [유계인 다면체, 볼록 다포체, 바일–민코프스키 정리의 유계인 경우, polytope, V-polytope, H-polytope, bounded polyhedra]
kind: theorem
field: convex-geometry
msc: ["52B11", "52B05"]
level: undergrad
summary: 유계인 다면체는 유한 개뿐인 자신의 극점 전체의 볼록 껍질이고, 거꾸로 유한집합의 볼록 껍질은 언제나 유계인 다면체이다. 따라서 부등식으로 적은 유계인 집합과 유한 개의 점으로 적은 집합은 같은 것이다. 공집합이 아닌 다면체 {x | Ax ≤ b} 가 유계인 것은 정확히 Az ≤ 0 의 해가 0 뿐일 때이다.
requires: [finite-set, maximum-of-finite-set, absolute-value, order-properties-of-reals, linear-map, finite-sum-of-vectors, matrix, rank-of-a-matrix, standard-basis, standard-inner-product, componentwise-order-on-rn, euclidean-metric-on-rn, compact-metric-closed-and-bounded, heine-borel-in-rn, convex-hull-of-a-set, convex-hull-of-compact-set, extreme-point, extreme-point-examples, krein-milman-theorem-in-rn, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, vector-space-over-a-field, polyhedron, fourier-motzkin-elimination, linear-program, weak-duality-theorem, four-cases-of-linear-programming, extreme-points-of-a-polyhedron]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "4.2 The Equivalence of H-Polytopes and V-Polytopes, Theorem 4.7, p.50, Proposition 4.10, p.51; 4.4 Fourier-Motzkin Elimination and Cones, pp.62–63; 4.1 Polyhedra, H-Polytopes and V-Polytopes, p.46"
    checked: original
    note: "Theorem 4.7 이 (3)의 첫 문장에 해당하는 정리이다. 출처는 그 증명에서 유계인 다면체가 유한집합의 볼록 껍질이라는 방향을 면이 유한 개라는 것과 크레인–밀만 정리로 보이고, 거꾸로의 방향을 쌍대(극성)로 보인다. 이 항목은 앞 방향에서 면 대신 다면체의 극점의 (4)를 쓰고, 뒤 방향은 볼록 계수 전체의 집합의 선형상으로 보고 푸리에–모츠킨 소거를 쓴다. 점과 방향으로 만든 집합을 계수까지 변수로 둔 다면체의 사영으로 보고 소거로 부등식을 얻는 길은 출처의 4.4절(pp.62–63)에도 있으며, 거기서는 소거에 관한 명제를 증명 없이 진술한다. 유계인 다면체의 아핀사상에 의한 상이 다시 그렇다는 것이 Proposition 4.10 이다. 예시 '점으로 적은 사각형을 부등식으로 적기'의 도형은 p.46 의 standard n-cross-polytope 의 n = 2 인 경우이다."
  - ref: nathanson-polytopes-farkas
    loc: "6. Structure of polyhedra, pp.11–12, Theorem 8, p.12"
    checked: original
    note: "출처는 유한집합의 볼록 껍질을 polytope 라 부르고(p.11), 다면체가 정확히 polytope 와 유한 개로 생성된 볼록 뿔의 합이라는 정리(Theorem 8)를 증명한다. 이 항목은 유계인 경우만 다룬다. 예시 '두 삼각형의 교집합'의 S 의 볼록 껍질은 p.11 에서 부등식으로도 적은 삼각형 T 이고, 반례 '극점의 볼록 껍질보다 큰 유계가 아닌 다면체'의 집합은 p.11 에서 다면체를 볼록 뿔과 polytope 의 합으로 적을 때 쓰는 볼록 뿔 C₁ 이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 주고, 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계]]의 것이다. [[polyhedron|다면체]], 볼록 껍질 $\operatorname{conv} S$([[convex-hull-of-a-set|부분집합의 볼록 껍질]]), 극점 전체의 집합 $\operatorname{ext} P$([[extreme-point|볼록집합의 극점]])는 각 항목의 것이고, 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다.

1. (유계인 다면체는 극점의 볼록 껍질이다) $P$가 $\mathbb{R}^n$의 유계인 다면체이면 $\operatorname{ext} P$는 유한집합이고 $P = \operatorname{conv}(\operatorname{ext} P)$이다. $P \ne \emptyset$이면 $\operatorname{ext} P \ne \emptyset$이다.
2. (유한집합의 볼록 껍질은 유계인 다면체이다) $S \subseteq \mathbb{R}^n$이 유한집합이면 $\operatorname{conv} S$는 유계인 다면체이다. $S = \emptyset$이어도 된다.
3. (두 가지로 적기) $P \subseteq \mathbb{R}^n$이 유계인 다면체인 것은 정확히 $P = \operatorname{conv} S$인 유한집합 $S \subseteq \mathbb{R}^n$이 있을 때이다. $P$가 유계인 다면체이고 $S \subseteq P$이면, $\operatorname{conv} S = P$인 것은 정확히 $\operatorname{ext} P \subseteq S$일 때이다.
4. (유계인지의 판정) $A$가 $m \times n$ [[matrix|행렬]]이고 $b \in \mathbb{R}^m$이며 $P = \{x \in \mathbb{R}^n : Ax \le b\} \ne \emptyset$이라 하자. $P$가 유계인 것은 정확히 $Az \le 0$인 $z \in \mathbb{R}^n$이 $0$뿐일 때이다. 따라서 $P$가 유계이면 $\operatorname{rank} A = n$이다.
5. (교집합) $S, S' \subseteq \mathbb{R}^n$이 유한집합이면 $\operatorname{conv} S \cap \operatorname{conv} S' = \operatorname{conv} S''$인 유한집합 $S'' \subseteq \mathbb{R}^n$이 있다.
:::

:::english
Let $m$, $n$ be natural numbers. Give $\mathbb{R}^n$ the Euclidean metric; boundedness is that of subsets of a metric space. Polyhedra, convex hulls $\operatorname{conv} S$ and the set $\operatorname{ext} P$ of all extreme points are those of their entries, and $\le$ between vectors is the componentwise order.

1. (A bounded polyhedron is the convex hull of its extreme points) If $P$ is a bounded polyhedron in $\mathbb{R}^n$, then $\operatorname{ext} P$ is a finite set and $P = \operatorname{conv}(\operatorname{ext} P)$. If $P \ne \emptyset$, then $\operatorname{ext} P \ne \emptyset$.
2. (The convex hull of a finite set is a bounded polyhedron) If $S \subseteq \mathbb{R}^n$ is a finite set, then $\operatorname{conv} S$ is a bounded polyhedron. The case $S = \emptyset$ is allowed.
3. (Two descriptions) A set $P \subseteq \mathbb{R}^n$ is a bounded polyhedron exactly when there is a finite set $S \subseteq \mathbb{R}^n$ with $P = \operatorname{conv} S$. If $P$ is a bounded polyhedron and $S \subseteq P$, then $\operatorname{conv} S = P$ exactly when $\operatorname{ext} P \subseteq S$.
4. (Criterion for boundedness) Let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $P = \{x \in \mathbb{R}^n : Ax \le b\} \ne \emptyset$. Then $P$ is bounded exactly when $0$ is the only $z \in \mathbb{R}^n$ with $Az \le 0$. Hence $\operatorname{rank} A = n$ if $P$ is bounded.
5. (Intersections) If $S, S' \subseteq \mathbb{R}^n$ are finite sets, there is a finite set $S'' \subseteq \mathbb{R}^n$ with $\operatorname{conv} S \cap \operatorname{conv} S' = \operatorname{conv} S''$.
:::

## 직관

삼각형을 남에게 설명하는 방법은 두 가지입니다. 세 꼭짓점을 불러 주어도 되고, 세 변이 이루는 부등식을 불러 주어도 됩니다. 이 정리는 어느 차원에서든 두 방법이 같은 도형들을 설명한다고 말합니다.

두 설명은 쓰임이 다릅니다. 부등식으로 적으면 어떤 점이 안에 있는지 바로 확인할 수 있고, 두 도형의 교집합은 부등식을 모으기만 하면 됩니다. 점으로 적으면 안에 있는 점을 얼마든지 만들어 낼 수 있습니다. (5)가 좋은 예입니다. 두 볼록 껍질의 교집합의 극점을 주어진 점들에서 바로 읽어 내기는 어렵지만, 부등식 쪽으로 건너갔다가 돌아오면 유한 개의 점으로 적힌다는 것이 곧 나옵니다.

(1)은 닫혀 있고 유계인 볼록집합이 극점의 볼록 껍질이라는 크레인–밀만 정리에, 다면체의 극점은 유한 개라는 것을 더한 것입니다. (2)는 볼록 계수들의 집합이 부등식으로 적힌다는 데서 출발합니다. 볼록 껍질은 그 집합의 그림자이고, 변수를 없애는 소거가 그림자도 부등식으로 적힌다는 것을 알려 줍니다.

(4)는 유계가 아닌 다면체에는 한없이 뻗은 반직선이 있다는 말입니다. 어느 점에서 출발해도 $Az \le 0$인 방향으로는 끝없이 갈 수 있습니다.

## 증명

:::idea
(1)은 크레인–밀만 정리와 극점이 유한 개라는 것에서, (2)는 볼록 계수 전체의 집합이 다면체이고 다면체의 선형상이 다면체라는 것에서 나온다. (4)는 모든 좌표의 최대화 문제가 위로 유계인지를 쌍대 문제로 판정한다.
:::

:::hint
$S$의 점들을 $a_1, \dots, a_k$로 늘어놓고, $t \in \mathbb{R}^k$를 $t_1a_1 + \cdots + t_ka_k$로 보내는 선형사상을 생각해 보자. $\operatorname{conv} S$는 어떤 집합의 상인가?
:::

:::hint
(4)에서 $Az \le 0$인 $z$가 $0$뿐이면, 어떤 $c$에 대해서도 $Az \le 0$이고 $\langle c, z \rangle > 0$인 $z$는 없다. $c = e_k$와 $c = -e_k$를 넣어 보자.
:::

:::proof
**(1)의 증명.** $P$는 다면체의 (5)에 의해 볼록이고 닫힌집합이며 유계이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. [[krein-milman-theorem-in-rn|크레인–밀만 정리]]의 (1)에 의해 $P = \operatorname{conv}(\operatorname{ext} P)$이고, $P \ne \emptyset$이면 $\operatorname{ext} P \ne \emptyset$이다. $\operatorname{ext} P$가 유한집합이라는 것은 [[extreme-points-of-a-polyhedron|다면체의 극점]]의 (4)이다.

**(2)의 증명.** $S = \emptyset$이면 $\operatorname{conv} S = \emptyset$은 다면체의 (3)에 의해 다면체이고 유계이다. $S \ne \emptyset$이라 하고 $k = |S|$, $h : \{1, \dots, k\} \to S$를 전단사라 하자. $\mathbf{1} \in \mathbb{R}^k$를 모든 값이 $1$인 원소라 하고
$$
D = \{t \in \mathbb{R}^k : \langle \mathbf{1}, t \rangle = 1,\ t \ge 0\}
$$
로 두면, $D$는 다면체의 (4)의 (ii)에 의해 $\mathbb{R}^k$의 다면체이다. 함수 $T : \mathbb{R}^k \to \mathbb{R}^n$을 $T(t) = t_1h(1) + \cdots + t_kh(k)$로 정하면, $T$는 $h(1), \dots, h(k)$를 열로 하는 행렬과 $t$의 곱이므로 [[linear-map|선형사상]]이다. $t \in D$에 $s(h(i)) = t_i$인 함수 $s : S \to \mathbb{R}$를 대응시키면 $s$는 $S$ 위의 볼록 계수이고($\sum_{a \in S} s(a) = t_1 + \cdots + t_k = \langle \mathbf{1}, t \rangle$), $S$ 위의 볼록 계수는 모두 이렇게 얻어진다. 이때 $\sum_{a \in S} s(a)\,a = T(t)$이다. 두 등식은 [[sum-over-a-finite-set|유한집합 위의 합]]과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군에서의 합]]의 정의, [[vector-space-over-a-field|체 위의 벡터공간]]의 (5)에서 나온다. 따라서 부분집합의 볼록 껍질의 (1)의 (i)에 의해 $\operatorname{conv} S = T(D)$이고, 이것은 [[fourier-motzkin-elimination|푸리에–모츠킨 소거]]의 (4)의 (ii)에 의해 다면체이다. $S$는 거리공간의 유계의 (1)의 (v)에 의해 유계이므로 $\operatorname{conv} S$는 [[convex-hull-of-compact-set|콤팩트 집합의 볼록 껍질]]의 (2)에 의해 유계이다.

**(3)의 증명.** 첫 문장은 (1)에서 $S = \operatorname{ext} P$로 두고 (2)를 쓰면 나온다. 둘째 문장은 $P$가 콤팩트 볼록집합이므로 크레인–밀만 정리의 (3)이다.

**(4)의 증명.** $x_0 \in P$를 하나 잡자.

$P$가 유계이고 $Az \le 0$이라 하자. 하이네–보렐 정리의 (2)에 의해 모든 $x \in P$와 모든 $k$에서 $|x_k| \le r$인 $r > 0$이 있다. $z_k \ne 0$인 $k$가 있다고 하자. $s = \frac{2r + 1}{|z_k|} > 0$이라 하면 다면체의 (6)에 의해 $x_0 + sz \in P$이지만, [[absolute-value|삼각부등식]]에 의해 그 $k$번째 값의 절댓값은 $s|z_k| - |(x_0)_k| \ge 2r + 1 - r > r$이므로 모순이다. 따라서 $z = 0$이다.

거꾸로 $Az \le 0$인 $z$가 $0$뿐이라 하자. $c \in \mathbb{R}^n$이면 $Az \le 0$, $\langle c, z \rangle > 0$인 $z$가 없으므로, [[four-cases-of-linear-programming|선형계획 문제와 쌍대 문제의 네 경우]]의 (2)의 (i)에 의해 $P$ 위에서 $\langle c, x \rangle$를 최대화하는 부등식 꼴의 문제의 쌍대 문제가 가능하고, [[weak-duality-theorem|약 쌍대성]]의 (3)에 의해 $\{\langle c, x \rangle : x \in P\}$는 위로 유계이다. $k \in \{1, \dots, n\}$마다 이것을 $c = e_k$와 $c = -e_k$에 쓰면 모든 $x \in P$에서 $x_k \le \beta_k$, $-x_k \le \gamma_k$인 실수 $\beta_k$, $\gamma_k$가 있다. 이 $2n$개의 수와 $1$ 가운데 [[maximum-of-finite-set|가장 큰 것]]을 $r$라 하면 모든 $x \in P$와 모든 $k$에서 $|x_k| \le r$이므로 하이네–보렐 정리의 (2)에 의해 $P$는 유계이다.

마지막으로 $P$가 유계이면, $Az = 0$일 때 $Az \le 0$이므로 $z = 0$이다. [[rank-of-a-matrix|행렬의 계수]]의 (2)에 의해 $\operatorname{rank} A = n$이다.

**(5)의 증명.** (2)와 다면체의 (4)의 (i)에 의해 $\operatorname{conv} S \cap \operatorname{conv} S'$은 다면체이고, 유계인 집합의 부분집합이므로 유계이다. (1)에 의해 이 교집합의 극점 전체의 집합을 $S''$으로 두면 된다.
:::

## 예시와 반례

:::example[점으로 적은 사각형을 부등식으로 적기]
$S = \{(1, 0), (0, 1), (-1, 0), (0, -1)\}$이면
$$
\begin{aligned}
\operatorname{conv} S = \{x \in \mathbb{R}^2 :\ & x_1 + x_2 \le 1, \\
& x_1 - x_2 \le 1, \\
& -x_1 + x_2 \le 1, \\
& -x_1 - x_2 \le 1\}
\end{aligned}
$$
입니다. $S$의 네 점이 네 부등식을 만족하므로 왼쪽이 오른쪽에 포함됩니다. 오른쪽 다면체에서는 네 행 가운데 일차독립인 두 행이 정하는 점이 $(1, 0)$, $(0, 1)$, $(0, -1)$, $(-1, 0)$입니다. 네 부등식을 합치면 $|x_1| + |x_2| \le 1$이므로 오른쪽은 유계이고, (1)에 의해 이 네 점의 볼록 껍질입니다.
:::

:::example[두 삼각형의 교집합]
$S = \{(0, 0), (2, 0), (0, 2)\}$, $S' = \{(1, 1), (-1, 1), (1, -1)\}$이라 합시다. $\operatorname{conv} S$는 $x \ge 0$, $x_1 + x_2 \le 2$이고 $\operatorname{conv} S'$은 $x_1 \le 1$, $x_2 \le 1$, $x_1 + x_2 \ge 0$입니다. 교집합은 $0 \le x_1 \le 1$, $0 \le x_2 \le 1$인 정사각형이고, 그 극점은 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$입니다. $(1, 0)$과 $(0, 1)$은 $S$에도 $S'$에도 없는 점입니다.
:::

:::counterexample[극점의 볼록 껍질보다 큰 유계가 아닌 다면체]
$P = \{x \in \mathbb{R}^2 : x \ge 0\}$의 극점은 $(0, 0)$ 하나이므로 $\operatorname{conv}(\operatorname{ext} P) = \{(0, 0)\} \ne P$입니다. (1)에서 유계라는 가정을 뺄 수 없습니다.
:::

:::counterexample[유계이고 닫힌 볼록집합이지만 다면체가 아닌 원판]
$\mathbb{R}^2$의 닫힌 원판 $\{x : x_1^2 + x_2^2 \le 1\}$의 극점 전체의 집합은 [[extreme-point-examples|극점의 예]]의 (2)에 의해 원둘레이고 무한집합입니다. (1)에 의해 유계인 다면체의 극점은 유한 개이므로 원판은 다면체가 아닙니다. 부등식을 아무리 많이 써도 유한 개로는 원판을 적을 수 없습니다.
:::

## 확인 질문

:::check[$P$가 공집합이면 (4)의 판정은 어떻게 됩니까?]
성립하지 않을 수 있어서 $P \ne \emptyset$을 가정했습니다. $n = 1$에서 $0 \cdot x_1 \le -1$이라는 부등식 하나를 놓으면 $P = \emptyset$은 유계이지만, $Az \le 0$은 모든 $z$에서 성립합니다.
:::

:::check[$\operatorname{rank} A = n$이고 $P \ne \emptyset$이면 $P$는 유계입니까?]
아닙니다. $\{x \in \mathbb{R}^2 : x \ge 0\}$은 $A = -I_2$이고 계수가 $2$이지만 유계가 아닙니다. $z = (1, 1)$이 $Az \le 0$을 만족합니다. 계수가 $n$이라는 것은 $Az = 0$의 해가 $0$뿐이라는 말이고, 유계라는 것은 $Az \le 0$의 해가 $0$뿐이라는 더 센 말입니다.
:::
