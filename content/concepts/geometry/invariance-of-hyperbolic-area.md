---
title: 쌍곡 넓이의 가법성과 불변
title_en: Additivity and Invariance of Hyperbolic Area
aliases: [쌍곡 넓이의 불변성, 쌍곡 넓이의 가법성, 원판 모형의 쌍곡 넓이, invariance of hyperbolic area, additivity of hyperbolic area]
kind: theorem
field: geometry
msc: ["51M25", "51M10"]
level: undergrad
summary: "쌍곡 넓이를 갖는 두 집합의 합집합과 교집합도 쌍곡 넓이를 갖고, 겹치는 부분의 넓이가 0 인 조각들의 넓이는 더해진다. 일차분수변환과 허수축에 대한 대칭으로 옮겨도 쌍곡 넓이는 바뀌지 않는다. 경계의 넓이가 0 인지로 하는 판정과, 단위 원판으로 옮겨 구하는 식도 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, monotone-convergence-theorem, set-operations, mathematical-induction, continuous-image-of-compact, interior-and-closure, subspace-topology, linear-map, determinant, total-derivative, continuously-differentiable-map, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, change-of-variables-theorem, boundary, plane-and-complex-plane, holomorphic-functions-preserve-angles, special-linear-group, injective-holomorphic-function, area-of-a-holomorphic-image, upper-half-plane, half-plane-automorphisms, cayley-transform, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, isometries-of-the-half-plane, hyperbolic-area]
proof: full
sources:
  - ref: mathlib4-upper-half-plane
    loc: "SMulInvariantMeasure (GL (Fin 2) ℝ) ℍ volume 의 instance, Mathlib/Analysis/Complex/UpperHalfPlane/Measure.lean:82–108"
    checked: original
    note: "출처는 행렬식이 0 이 아닌 실행렬의 작용(행렬식이 음수이면 켤레를 붙인 것)이 1/(Im z)² 을 밀도로 하는 측도를 보존한다는 것을, 야코비 행렬식을 쓰는 변수 바꾸기로 증명한다. (4)와 같은 내용이고 증명의 핵심인 등식도 같다. 이 항목은 콤팩트 집합에서 리만 적분의 변수 바꾸기를 쓴 뒤 직사각형으로 자른 조각으로 옮긴다."
  - ref: martelli-geometric-topology
    loc: "2.4.1 Area and curvature, Proposition 2.4.1 의 증명, p.68; 3.2.3 Polygons, Proposition 3.2.9 의 증명, p.80"
    checked: original
    note: "2.4.1 의 증명은 원판 모형에서 (2/(1 − x² − y²))² 을 적분해 넓이를 구하고, 이것이 (6)의 식이다. 3.2.9 의 증명은 다각형을 삼각형으로 나누어 넓이를 더하고, 삼각형 하나의 넓이를 이상 꼭짓점이 있는 세 삼각형의 넓이의 합과 차로 적는다. 그런 셈에 쓰는 것이 (1)과 (2)이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.3 The Scalar Product, Exercise 3.11, p.14"
    checked: original
    note: "Exercise 3.11 의 1 은 측도 dµ = dxdy/y² 이 SL₂(ℝ) 의 작용에서 변하지 않음을 보이라는 문제이다. (4)에서 행렬식이 1 인 A 의 h_A 에 대한 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 넓이를 갖는다는 것과 $\operatorname{area}_{\mathfrak{H}}$, 재는 직사각형 $\operatorname{Box}_n$, "유클리드 넓이가 있다"는 말은 [[hyperbolic-area|쌍곡 넓이]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 성분이 실수이고 행렬식이 양수인 행렬이 주는 함수 $h_A$와 허수축에 대한 대칭 $\operatorname{ref}_0$은 [[hyperbolic-isometry|쌍곡 등거리사상]], $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], $p \in \mathfrak{H}$에 대한 $\operatorname{Cay}_p$는 [[cayley-transform|케일리 변환]]의 것이다. $\mathfrak{H}$의 부분집합의 내부 $\operatorname{Int} S$는 $\mathfrak{H}$에서 취해도 $\mathbb{C}$에서 취해도 같다. $\mathfrak{H}$에서 닫힌 집합 $S$에 대하여 $S - \operatorname{Int} S$를 $S$의 **$\mathfrak{H}$에서의 경계**라 부르고, 이것도 $\mathfrak{H}$에서 닫힌집합이다. 유한 합 $\sum$은 [[finite-sum-of-reals]]의 것이다.

다음이 성립한다. 아래에서 $S$, $T$는 $\mathfrak{H}$에서 닫힌 $\mathfrak{H}$의 부분집합이다.

1. (두 집합) $S$와 $T$가 쌍곡 넓이를 가지면 $S \cup T$와 $S \cap T$도 쌍곡 넓이를 갖고
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(S \cup T) + \operatorname{area}_{\mathfrak{H}}(S \cap T) \\
   &\quad = \operatorname{area}_{\mathfrak{H}}(S) + \operatorname{area}_{\mathfrak{H}}(T)
   \end{aligned}
   $$
   이다.
2. (**유한 개의 조각**) $N$이 자연수이고 $S_1, \dots, S_N$이 $\mathfrak{H}$에서 닫혀 있고 쌍곡 넓이를 가지면, 그 합집합도 쌍곡 넓이를 갖고
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(S_1 \cup \dots \cup S_N) \\
   &\quad \le \sum_{i=1}^{N} \operatorname{area}_{\mathfrak{H}}(S_i)
   \end{aligned}
   $$
   이다. $i \ne j$인 모든 $i$, $j$에서 $\operatorname{area}_{\mathfrak{H}}(S_i \cap S_j) = 0$이면 등호가 성립한다.
3. (부분집합과 경계)
   - (i) $S$가 쌍곡 넓이를 갖고 $T \subseteq S$이며 모든 자연수 $n$에서 $T \cap \operatorname{Box}_n$의 유클리드 넓이가 있으면, $T$는 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(T) \le \operatorname{area}_{\mathfrak{H}}(S)$이다.
   - (ii) 모든 자연수 $n$에서 $T \cap \operatorname{Box}_n$의 유클리드 넓이가 있는 것은 정확히 $T$의 $\mathfrak{H}$에서의 경계가 쌍곡 넓이를 갖고 그 값이 $0$일 때이다. 특히 $T$의 $\mathfrak{H}$에서의 경계가 유한 개의 쌍곡 직선의 합집합에 포함되면 그렇다.
4. (**옮겨도 같다**) $f : \mathfrak{H} \to \mathfrak{H}$가 $h_A$이거나 $\operatorname{ref}_0$이거나 $\operatorname{ref}_0 \circ h_A$라 하자($A$의 성분은 실수이고 $\det A > 0$). 그러면 $f(S)$는 $\mathfrak{H}$에서 닫힌집합이고, $f(S)$가 쌍곡 넓이를 갖는 것은 정확히 $S$가 쌍곡 넓이를 가질 때이며, 이때
   $$
   \operatorname{area}_{\mathfrak{H}}(f(S)) = \operatorname{area}_{\mathfrak{H}}(S)
   $$
   이다. 쌍곡 등거리사상은 모두 $h_A$이거나 $\operatorname{ref}_0 \circ h_A$이므로, 이 말은 모든 쌍곡 등거리사상 $f$에서 성립한다.
5. (넓이가 양수인 집합) $S$가 쌍곡 넓이를 갖는다고 하자. $\operatorname{area}_{\mathfrak{H}}(S) = 0$인 것은 정확히 $\operatorname{Int} S = \emptyset$일 때이다. 곧 $\operatorname{Int} S \ne \emptyset$이면 $0 < \operatorname{area}_{\mathfrak{H}}(S)$이다.
6. (**원판으로 옮겨 구하기**) $p \in \mathfrak{H}$이고 $K$가 $\mathfrak{H}$의 콤팩트 부분집합이며 유클리드 넓이가 있다고 하자. 그러면 $\operatorname{Cay}_p(K)$는 단위 원판 $\mathbb{D}$의 콤팩트 부분집합이고 유클리드 넓이가 있으며, $K' = \varpi^{-1}(\operatorname{Cay}_p(K))$로 두면
   $$
   \operatorname{area}_{\mathfrak{H}}(K) = \int_{K'} \frac{4}{(1 - \lVert x \rVert^2)^2}\,dx
   $$
   이다.
:::

:::english
Having a hyperbolic area, $\operatorname{area}_{\mathfrak{H}}$, the measuring rectangles $\operatorname{Box}_n$ and the phrase "has a Euclidean area" are those of the entry on hyperbolic area. The upper half-plane $\mathfrak{H}$, the functions $h_A$ given by real matrices with positive determinant, the reflection $\operatorname{ref}_0$ in the imaginary axis, $\varpi : \mathbb{R}^2 \to \mathbb{C}$, and $\operatorname{Cay}_p$ for $p \in \mathfrak{H}$ are those of their entries. The interior $\operatorname{Int} S$ of a subset of $\mathfrak{H}$ is the same whether taken in $\mathfrak{H}$ or in $\mathbb{C}$. For a set $S$ closed in $\mathfrak{H}$ we call $S - \operatorname{Int} S$ the **boundary of $S$ in $\mathfrak{H}$**; it is again closed in $\mathfrak{H}$. Finite sums $\sum$ are those of their entry.

The following hold. Below, $S$ and $T$ are subsets of $\mathfrak{H}$ closed in $\mathfrak{H}$.

1. (Two sets) If $S$ and $T$ have hyperbolic areas, so do $S \cup T$ and $S \cap T$, and
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(S \cup T) + \operatorname{area}_{\mathfrak{H}}(S \cap T) \\
   &\quad = \operatorname{area}_{\mathfrak{H}}(S) + \operatorname{area}_{\mathfrak{H}}(T).
   \end{aligned}
   $$
2. (**Finitely many pieces**) If $N$ is a natural number and $S_1, \dots, S_N$ are closed in $\mathfrak{H}$ and have hyperbolic areas, then their union has a hyperbolic area and
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(S_1 \cup \dots \cup S_N) \\
   &\quad \le \sum_{i=1}^{N} \operatorname{area}_{\mathfrak{H}}(S_i)
   \end{aligned}.
   $$
   Equality holds if $\operatorname{area}_{\mathfrak{H}}(S_i \cap S_j) = 0$ for all $i \ne j$.
3. (Subsets and boundaries)
   - (i) If $S$ has a hyperbolic area, $T \subseteq S$, and $T \cap \operatorname{Box}_n$ has a Euclidean area for every natural number $n$, then $T$ has a hyperbolic area and $\operatorname{area}_{\mathfrak{H}}(T) \le \operatorname{area}_{\mathfrak{H}}(S)$.
   - (ii) $T \cap \operatorname{Box}_n$ has a Euclidean area for every natural number $n$ if and only if the boundary of $T$ in $\mathfrak{H}$ has a hyperbolic area equal to $0$. This is the case in particular if the boundary of $T$ in $\mathfrak{H}$ is contained in a union of finitely many hyperbolic lines.
4. (**Invariance**) Let $f : \mathfrak{H} \to \mathfrak{H}$ be $h_A$, $\operatorname{ref}_0$, or $\operatorname{ref}_0 \circ h_A$ ($A$ real with $\det A > 0$). Then $f(S)$ is closed in $\mathfrak{H}$, $f(S)$ has a hyperbolic area if and only if $S$ has one, and then
   $$
   \operatorname{area}_{\mathfrak{H}}(f(S)) = \operatorname{area}_{\mathfrak{H}}(S).
   $$
   Every hyperbolic isometry is $h_A$ or $\operatorname{ref}_0 \circ h_A$, so this holds for every hyperbolic isometry $f$.
5. (Sets of positive area) Let $S$ have a hyperbolic area. $\operatorname{area}_{\mathfrak{H}}(S) = 0$ if and only if $\operatorname{Int} S = \emptyset$. That is, $0 < \operatorname{area}_{\mathfrak{H}}(S)$ if $\operatorname{Int} S \ne \emptyset$.
6. (**Computing in the disc**) Let $p \in \mathfrak{H}$ and let $K$ be a compact subset of $\mathfrak{H}$ with a Euclidean area. Then $\operatorname{Cay}_p(K)$ is a compact subset of the unit disc $\mathbb{D}$ with a Euclidean area, and with $K' = \varpi^{-1}(\operatorname{Cay}_p(K))$ we have
   $$
   \operatorname{area}_{\mathfrak{H}}(K) = \int_{K'} \frac{4}{(1 - \lVert x \rVert^2)^2}\,dx.
   $$
:::

## 직관

일차분수변환 $h_A$는 점 $z$ 가까이의 작은 도형을 $|h_A'(z)|$배로 늘립니다. 그러면 유클리드 넓이는 $|h_A'(z)|^2$배가 됩니다. 한편 이 배율은 높이가 바뀐 비율 $\operatorname{Im} h_A(z)/\operatorname{Im} z$와 정확히 같습니다. 쌍곡 넓이는 유클리드 넓이를 높이의 제곱으로 나눈 것이므로, 늘어난 만큼 다시 나누어져 그대로 남습니다. 곡선의 쌍곡 길이가 보존되던 까닭과 같고 제곱이 붙었을 뿐입니다.

증명에서 손이 가는 곳은 다른 데 있습니다. $f$는 재는 직사각형을 직사각형으로 보내지 않습니다. 그래도 직사각형을 되돌려 옮긴 것은 콤팩트 집합이어서 더 큰 직사각형 안에 들고, 넓이의 상한은 무엇으로 자르든 같습니다.

조각을 나누어 더할 때는 조각끼리 만나는 부분이 넓이에 보태는 것이 없으면 됩니다. 쌍곡 직선과 쌍곡 선분의 넓이가 $0$이므로, 직선으로 자른 조각들의 넓이는 그냥 더하면 됩니다.

## 증명

:::idea
재는 직사각형으로 자른 콤팩트 조각에서 증명하고 상한이나 극한으로 옮긴다. 콤팩트 조각에서 (1)은 조르당 가측 집합 위의 적분의 가법성이고, (4)와 (6)은 변수 바꾸기 정리에 미분계수의 절댓값과 허수부의 비가 같다는 등식을 넣은 것이다.
:::

:::hint
$f(S) \cap \operatorname{Box}_n = f\bigl(S \cap f^{-1}(\operatorname{Box}_n)\bigr)$이다. $f^{-1}(\operatorname{Box}_n)$은 어떤 집합인가?
:::

:::hint
(3)의 (ii)에서는 $T \cap \operatorname{Box}_n$의 경계점이 $T$의 내부에 들 때와 들지 않을 때를 나누어 보라.
:::

:::proof
"넓이 (2)"처럼 쓴 것은 [[hyperbolic-area|쌍곡 넓이]]의 번호이고, "적분의 성질 (4)"처럼 쓴 것은 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 번호이다. 콤팩트 집합 $K$의 유클리드 넓이가 있으면 넓이 (2)에 의해 $\operatorname{area}_{\mathfrak{H}}(K)$는 $\varpi^{-1}(K)$ 위의 $1/x_2^2$의 적분이다. $\mathfrak{H}$는 $\mathbb{C}$에서 열려 있으므로 내부에 관한 말은 [[subspace-topology|부분공간 위상]]의 (6)의 (ii)이고, $S - \operatorname{Int} S$는 닫힌집합에서 열린집합을 뺀 것이어서 닫혀 있다.

**1의 증명.** $S \cup T$와 $S \cap T$는 $\mathfrak{H}$에서 닫혀 있다. $S_n = S \cap \operatorname{Box}_n$, $T_n = T \cap \operatorname{Box}_n$으로 두면 $(S \cup T) \cap \operatorname{Box}_n = S_n \cup T_n$이고 $(S \cap T) \cap \operatorname{Box}_n = S_n \cap T_n$이다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 이들의 유클리드 넓이가 있고, 적분의 성질 (4)에 의해
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(S_n \cup T_n) + \operatorname{area}_{\mathfrak{H}}(S_n \cap T_n) \\
&\quad = \operatorname{area}_{\mathfrak{H}}(S_n) + \operatorname{area}_{\mathfrak{H}}(T_n)
\end{aligned}
$$
이다. 왼쪽의 두 항은 $0$ 이상이고 오른쪽은 $\operatorname{area}_{\mathfrak{H}}(S) + \operatorname{area}_{\mathfrak{H}}(T)$ 이하이므로, 왼쪽의 두 항은 모두 $n$에 무관한 수 이하이다. 따라서 $S \cup T$와 $S \cap T$는 쌍곡 넓이를 갖는다. 넓이 (1)에 의해 네 항은 각각 네 집합의 쌍곡 넓이로 수렴하므로 등식의 극한이 결론이다.

**2의 증명.** $N$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $N = 1$이면 분명하다. $N$에서 성립한다고 하고 $S_1, \dots, S_{N+1}$이 주어졌다고 하자. $T = S_1 \cup \dots \cup S_N$은 쌍곡 넓이를 갖고, (1)에 의해 $T \cup S_{N+1}$도 그러하며
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(T \cup S_{N+1}) \\
&\ = \operatorname{area}_{\mathfrak{H}}(T) + \operatorname{area}_{\mathfrak{H}}(S_{N+1}) \\
&\qquad - \operatorname{area}_{\mathfrak{H}}(T \cap S_{N+1})
\end{aligned}
$$
이다. 마지막 항에서 빼는 수는 $0$ 이상이므로 귀납 가정에서 부등식이 나온다. 둘씩의 교집합의 넓이가 모두 $0$이면 귀납 가정에 의해 $\operatorname{area}_{\mathfrak{H}}(T)$는 $N$개의 넓이의 합이다. 또 $T \cap S_{N+1}$은 $N$개의 집합 $S_i \cap S_{N+1}$의 합집합이므로, 귀납 가정의 부등식에 의해 그 넓이는 $0$이다. 그러므로 등호가 성립한다.

**3의 증명.** (i) $T \cap \operatorname{Box}_n \subseteq S \cap \operatorname{Box}_n$이므로 넓이 (1)의 단조성에 의해 $\operatorname{area}_{\mathfrak{H}}(T \cap \operatorname{Box}_n) \le \operatorname{area}_{\mathfrak{H}}(S)$이다. 쌍곡 넓이의 정의가 결론을 준다.

(ii) $E = T - \operatorname{Int} T$로 두자. 넓이 (4)에 의해 $E$가 쌍곡 넓이를 갖고 그 값이 $0$인 것은 정확히 모든 $n$에서 $\varpi^{-1}(E \cap \operatorname{Box}_n)$의 부피가 $0$일 때이다. $\varpi$는 위상동형사상이므로 경계와 내부를 $\mathbb{C}$에서 말해도 된다.

모든 $T \cap \operatorname{Box}_n$의 유클리드 넓이가 있다고 하자. $z \in E \cap \operatorname{Box}_n$이면 $z \in T \cap \operatorname{Box}_n$이고, $z$가 $T \cap \operatorname{Box}_n$의 내부에 들면 $T$의 내부에도 들어 어긋나므로 $z$는 $T \cap \operatorname{Box}_n$의 경계점이다. 조르당 가측 집합의 경계의 부피는 $0$이므로([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)) $\varpi^{-1}(E \cap \operatorname{Box}_n)$의 부피도 $0$이다.

거꾸로 모든 $\varpi^{-1}(E \cap \operatorname{Box}_n)$의 부피가 $0$이라 하자. $z$가 콤팩트 집합 $T \cap \operatorname{Box}_n$의 경계점이면 $z \in T \cap \operatorname{Box}_n$이다. $z \notin \operatorname{Int} T$이면 $z \in E \cap \operatorname{Box}_n$이다. $z \in \operatorname{Int} T$이면 $z$는 $\operatorname{Box}_n$의 내부에 들 수 없으므로(들면 $T \cap \operatorname{Box}_n$의 내부에 든다) $\operatorname{Box}_n$의 경계점이다. 곧 $\varpi^{-1}(T \cap \operatorname{Box}_n)$의 경계는 부피가 $0$인 두 집합의 합집합에 포함되고, 유계이므로 같은 (5)에 의해 조르당 가측이다.

끝으로 $E$가 유한 개의 쌍곡 직선의 합집합 $L$에 포함된다고 하자. 넓이 (4)와 위의 (2)에 의해 $L$의 쌍곡 넓이는 $0$이므로(직선이 하나도 없으면 $L = \emptyset$이다) 모든 $\varpi^{-1}(L \cap \operatorname{Box}_n)$의 부피는 $0$이고, 그 부분집합 $\varpi^{-1}(E \cap \operatorname{Box}_n)$의 부피도 $0$이다.

**4의 증명.** 먼저 $f$가 $h_A$이거나 $\operatorname{ref}_0$이라 하자. 쌍곡 등거리사상의 (6)에 의해 $f$는 전단사인 쌍곡 등거리사상이고 $f$와 $f^{-1}$은 연속이다. 따라서 $f(S)$는 $\mathfrak{H}$에서 닫혀 있다. $f^{-1}$도 같은 꼴이다: [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1)에 의해 $h_A = h_B$인 $B \in SL_2(\mathbb{R})$가 있고 (3)에 의해 $h_B^{-1} = h_{B^{-1}}$이며, $\operatorname{ref}_0$의 역함수는 자신이다(쌍곡 등거리사상의 (2)).

(콤팩트 집합) $K$가 $\mathfrak{H}$의 콤팩트 부분집합이고 유클리드 넓이가 있으면 $f(K)$도 그러하고 $\operatorname{area}_{\mathfrak{H}}(f(K)) = \operatorname{area}_{\mathfrak{H}}(K)$임을 보이자. $f$가 연속이므로 $f(K)$는 콤팩트이다. $U = \varpi^{-1}(\mathfrak{H})$는 $\mathbb{R}^2$의 열린집합이고 $F = \varpi^{-1} \circ f \circ \varpi : U \to \mathbb{R}^2$는 단사이다.

$f = h_A$이면 [[holomorphic-functions-preserve-angles|정칙함수와 각]]의 (6)에 의해 $F$는 연속미분가능하고, $z = \varpi(x)$일 때 $\det[DF(x)] = |h_A'(z)|^2$이다. 상반평면의 쌍정칙 자기동형의 (1)의 두 식에서
$$
|h_A'(z)| = \frac{\det A}{|cz + d|^2} = \frac{\operatorname{Im} h_A(z)}{\operatorname{Im} z}
$$
이고($c$, $d$는 $A$의 둘째 행의 성분) 이것은 $0$이 아니므로 $DF(x)$는 가역이다. $f = \operatorname{ref}_0$이면 $F(x) = (-x_1, x_2)$는 선형사상의 제한이므로 연속미분가능하고 $\det[DF(x)] = -1$이다. 이때 $\operatorname{Im} \operatorname{ref}_0(z) = \operatorname{Im} z$이다. 어느 경우에나 $y = F(x)$로 두면 $y_2 = \operatorname{Im} f(z)$이고
$$
\frac{1}{y_2^2}\,\bigl|\det[DF(x)]\bigr| = \frac{1}{(\operatorname{Im} z)^2} = \frac{1}{x_2^2}
$$
이다. $\varpi^{-1}(K)$는 $U$에 포함되는 콤팩트이고 조르당 가측인 집합이고 $F(\varpi^{-1}(K)) = \varpi^{-1}(f(K))$이므로, [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)에 의해 $f(K)$의 유클리드 넓이가 있고, (1)을 $y$에서의 값이 $1/y_2^2$인 함수에 쓰면
$$
\int_{\varpi^{-1}(f(K))} \frac{1}{y_2^2}\,dy = \int_{\varpi^{-1}(K)} \frac{1}{x_2^2}\,dx
$$
이다. 이것이 보일 것이다.

(일반의 경우) $S$가 쌍곡 넓이를 갖는다고 하고 $n$을 자연수라 하자. $P = f^{-1}(\operatorname{Box}_n)$은 콤팩트 집합의 경우를 $f^{-1}$에 쓰면 콤팩트이고 유클리드 넓이가 있다. 넓이 (3)의 (i)에 의해 $S \cap P$는 쌍곡 넓이를 갖고 그 값은 $\operatorname{area}_{\mathfrak{H}}(S)$ 이하이다. $f$가 전단사이므로 $f(S) \cap \operatorname{Box}_n = f(S \cap P)$이고, $S \cap P$는 콤팩트이며 넓이 (2)에 의해 유클리드 넓이가 있다. 콤팩트 집합의 경우에 의해 $f(S) \cap \operatorname{Box}_n$의 유클리드 넓이가 있고
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(f(S) \cap \operatorname{Box}_n) \\
&\quad = \operatorname{area}_{\mathfrak{H}}(S \cap P) \\
&\quad \le \operatorname{area}_{\mathfrak{H}}(S)
\end{aligned}
$$
이다. 그러므로 $f(S)$는 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(f(S)) \le \operatorname{area}_{\mathfrak{H}}(S)$이다. $f(S)$가 쌍곡 넓이를 가지면 같은 말을 $f^{-1}$과 $f(S)$에 써서 $S = f^{-1}(f(S))$가 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(S) \le \operatorname{area}_{\mathfrak{H}}(f(S))$이다. 두 결과를 합치면 진술이 나온다.

$f = \operatorname{ref}_0 \circ h_A$이면 $h_A$와 $\operatorname{ref}_0$에 차례로 쓴다.

끝으로 $f$가 아무 쌍곡 등거리사상이라 하자. [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (1)에 의해 $f$는 $h_A$이거나, $\det M = -1$인 $M$에 대한 $\overline{h}_M$이다. 뒤의 경우 그 항목의 $J$에서 $J^2$은 단위행렬이고 $\det(JM) = 1$이며, 그 항목의 (2)와 $\overline{h}_J = \operatorname{ref}_0$에 의해 $\operatorname{ref}_0 \circ h_{JM} = \overline{h}_{J(JM)} = \overline{h}_M = f$이다.

**5의 증명.** $\operatorname{Int} S = \emptyset$이면 $S$의 $\mathfrak{H}$에서의 경계가 $S$ 자신이고, $S$는 쌍곡 넓이를 가지므로 (3)의 (ii)에 의해 $\operatorname{area}_{\mathfrak{H}}(S) = 0$이다. $\operatorname{Int} S$의 점이 있으면 그 점을 중심으로 하고 $\varpi(B) \subseteq S$인 비퇴화 닫힌 상자 $B \subseteq \mathbb{R}^2$가 있다. $\varpi(B)$는 콤팩트이므로 어떤 $\operatorname{Box}_m$에 포함되고, $B$는 부피가 $0$이 아닌 $\varpi^{-1}(S \cap \operatorname{Box}_m)$의 부분집합이다. 넓이 (4)에 의해 $\operatorname{area}_{\mathfrak{H}}(S) \ne 0$이고, 넓이 (1)에 의해 이 값은 $0$ 이상이므로 양수이다.

**6의 증명.** 케일리 변환의 (1)에 의해 $C = \operatorname{Cay}_p : \mathfrak{H} \to \mathbb{D}$는 쌍정칙 함수이므로 단사이고 연속이며 $C(K)$는 $\mathbb{D}$의 콤팩트 부분집합이다. (4)의 증명에서처럼 $U = \varpi^{-1}(\mathfrak{H})$, $F = \varpi^{-1} \circ C \circ \varpi$로 두면 $F$는 단사이고 연속미분가능하며 $\det[DF(x)] = |C'(z)|^2$이다($z = \varpi(x)$). 케일리 변환의 (1)과 (2)에 의해
$$
\begin{aligned}
|C'(z)| &= \frac{2\operatorname{Im} p}{|z - \overline{p}|^2}, \\
1 - |C(z)|^2 &= \frac{4\operatorname{Im} p\operatorname{Im} z}{|z - \overline{p}|^2}
\end{aligned}
$$
이므로 $|C'(z)| \ne 0$이고
$$
\frac{4}{(1 - |C(z)|^2)^2}\,|C'(z)|^2 = \frac{1}{(\operatorname{Im} z)^2}
$$
이다. $\varpi$는 노름을 절댓값으로 옮기므로, $\mathbb{D}$로 옮겨지는 점 $x$에서의 값이 $4/(1 - \lVert x \rVert^2)^2$인 함수에 변수 바꾸기 정리의 (1)과 (2)를 쓰면 $C(K)$의 유클리드 넓이가 있고 진술의 식이 나온다.
:::

## 예시와 반례

:::example[두 배로 늘리기와 뒤집기]
$K = \{z : 0 \le \operatorname{Re} z \le 1,\ 1 \le \operatorname{Im} z \le 2\}$의 쌍곡 넓이는 $\tfrac{1}{2}$입니다. $z$를 $2z$로 옮기면 한 변이 $2$인 정사각형이 되고 넓이는 $2\bigl(\tfrac{1}{2} - \tfrac{1}{4}\bigr) = \tfrac{1}{2}$입니다. $-1/z$로 옮기면 네 변이 원호이거나 선분인 작은 도형이 됩니다. 가로변 $\operatorname{Im} z = 1$은 중심이 $\tfrac{i}{2}$이고 반지름이 $\tfrac{1}{2}$인 원의 일부로 가고, $1 + i$는 $\tfrac{-1 + i}{2}$로 갑니다. 이 도형의 넓이를 직접 적분하려면 번거롭지만 (4)에 의해 역시 $\tfrac{1}{2}$입니다.
:::

:::example[끝없이 뻗은 집합을 유계인 집합으로 옮기기]
$S = \{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2},\ 1 \le \operatorname{Im} z\}$의 쌍곡 넓이는 $1$입니다. $-1/z$로 옮긴 집합은
$$
\begin{aligned}
\{w \in \mathfrak{H} :\ &|w - \tfrac{i}{2}| \le \tfrac{1}{2}, \\
&|w - 1| \ge 1,\ |w + 1| \ge 1\}
\end{aligned}
$$
입니다. 이 집합은 $\mathbb{C}$에서 유계이고 $0$에서 실수축에 뾰족하게 닿습니다. (4)에 의해 이 집합의 쌍곡 넓이도 $1$입니다. 위로 끝없이 뻗는 것과 실수축의 한 점에 다가가는 것은 쌍곡 거리로 보면 같은 모습입니다.
:::

:::counterexample[위로 옮기면 넓이가 줄어드는 정사각형]
$z$에서의 값이 $z + i$인 함수는 정칙이고 단사이며 유클리드 넓이를 보존합니다. 그러나 앞의 정사각형 $K$를 $\{z : 0 \le \operatorname{Re} z \le 1,\ 2 \le \operatorname{Im} z \le 3\}$으로 옮기고, 이 집합의 쌍곡 넓이는 $\tfrac{1}{2} - \tfrac{1}{3} = \tfrac{1}{6}$입니다. 이 함수는 $\mathfrak{H}$를 $\mathfrak{H}$ 전체로 보내지 않으므로 (4)의 $f$가 아닙니다.
:::

:::counterexample[겹치는 부분의 넓이가 1 인 두 띠]
$S$가 $0 \le \operatorname{Re} z \le 2$, $1 \le \operatorname{Im} z$인 점의 집합이고 $T$가 $1 \le \operatorname{Re} z \le 3$, $1 \le \operatorname{Im} z$인 점의 집합이면 두 넓이는 모두 $2$이지만 합집합의 넓이는 $3$입니다. 겹치는 부분 $1 \le \operatorname{Re} z \le 2$의 넓이가 $1$이고, (1)의 등식 $3 + 1 = 2 + 2$가 성립합니다.
:::

## 확인 질문

:::check[(3)의 (i)에서 $T \cap \operatorname{Box}_n$의 유클리드 넓이가 있다는 가정을 빼도 되는가?]
안 됩니다. $S$가 쌍곡 넓이를 가져도 그 닫힌 부분집합 $T$의 경계가 두꺼울 수 있습니다. 유리수 둘레의 짧은 열린구간들을 $[0, 1]$에서 빼고 남은 닫힌집합 $E$로 만든 $\{x + yi : x \in E,\ 1 \le y \le 2\}$가 그런 집합입니다. (3)의 (ii)는 경계의 쌍곡 넓이가 $0$이면 이런 일이 없다고 말합니다.
:::

:::check[쌍곡 넓이가 $1$인 집합을 $h_A$로 옮겨 넓이가 $2$인 집합을 만들 수 있는가?]
없습니다. (4)에 의해 $h_A$로 옮긴 집합의 쌍곡 넓이는 언제나 $1$입니다. $z$를 $2z$로 옮기는 것도 $h_A$이므로 유클리드 넓이는 $4$배가 되어도 쌍곡 넓이는 그대로입니다.
:::
