---
title: 전미분이 가역인 사상과 조르당 가측 집합
title_en: Images of Jordan Measurable Sets under Maps with Invertible Derivative
aliases: [조르당 가측 집합의 상, 경계의 상, 아핀 사상과 조르당 가측 집합, image of a Jordan measurable set]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위의 연속미분가능한 사상 g 가 U 에 포함된 콤팩트 집합 S 의 모든 점에서 가역인 전미분을 가지면, g(S) 의 경계는 S 의 경계의 상에 포함되고, S 가 조르당 가측이면 g(S) 도 조르당 가측이다. 단사는 필요 없고, 단사이면 경계가 경계로 간다. 가역인 선형사상에 상수를 더한 사상은 콤팩트가 아닌 집합에서도 경계를 경계로, 조르당 가측 집합을 조르당 가측 집합으로 보낸다."
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, real-number-arithmetic, square-root-exists, real-order-axioms, order-properties-of-reals, absolute-value, linear-maps-form-a-vector-space, linear-map-examples, open-set-in-metric-space, neighborhood, subspace-topology, subspace-and-continuity, continuity-in-metric-spaces, homeomorphism, compact-space, continuous-image-of-compact, compact-metric-closed-and-bounded, interior-and-closure, boundary, boundary-closure-and-cluster-points, euclidean-metric-on-rn, heine-borel-in-rn, operator-norm-properties, invertible-linear-maps, total-derivative, continuously-differentiable-map, continuously-differentiable-rules, open-mapping-corollary, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, image-of-content-zero-under-c1-map, inverse-function-theorem-examples]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "6.3 The Inverse Function Theorem, Definition 6.3.2, trench_real_analysis.tex:28856–28864, 그 절의 Exercise 23, trench_real_analysis.tex:29861–29871; 7.3 Change of Variables in Multiple Integrals, Theorem 7.3.5 와 그 증명, trench_real_analysis.tex:34628–34644, 그 뒤 문단, trench_real_analysis.tex:34646–34654"
    checked: original
    note: "Trench 의 Definition 6.3.2 는 F 가 열린집합 S 에서 단사이고 연속미분가능하며 S 의 모든 점에서 JF(X) ≠ 0 일 때 regular 라 하고, 아무 집합에서는 그것을 품는 열린집합에서 regular 일 때 regular 라 한다. Theorem 7.3.5 는 G 가 콤팩트 조르당 가측 집합 S 에서 regular 이면 G(S) 가 콤팩트이고 조르당 가측이라는 진술이다. 증명은 G(S) 의 콤팩트성을 Exercise 6.2.23 으로 두고, Lemma 7.3.4 로 G(∂S) 가 zero content 임을, 6.3절의 Exercise 23(regular 인 F 와 콤팩트 T 에서 F(∂T) = ∂F(T), 힌트는 Exercise 6.2.23 과 Theorem 6.3.3 으로 한쪽 포함을 보이고 F⁻¹ 로 반대쪽을 보이라는 것)로 경계가 같음을 쓴다. 이 항목의 (4)는 같은 결론을 단사 가정 없이 S 의 점에서만 전미분이 가역이라는 가정으로 진술하고, 증명은 (3)의 (i)의 한쪽 포함 ∂g(S) ⊆ g(∂S) 만 쓴다. (3)의 (ii)가 단사일 때의 같음이고 Exercise 23 의 결론과 같다. 같은 절의 Theorem 7.3.5 뒤 문단(trench_real_analysis.tex:34648–34652)은 콤팩트 조르당 가측 S 와 비특이 선형변환 L 에서 L(S) 가 조르당 가측임을 Theorem 7.3.5 로 얻는다. 이 항목의 (5)의 (iii)은 S 가 콤팩트가 아니어도 된다."
  - ref: lebl-basic-analysis-2
    loc: "10.5.3 소절, Proposition 10.5.9 와 그 증명 (p.126–127); 8.5절, Example 8.5.4 (p.54)"
    checked: original
    note: "Lebl 의 Proposition 10.5.9 는 열린집합 U 와 콤팩트 조르당 가측 집합 S ⊂ U, 단사이고 연속미분가능하며 S 위에서 야코비 행렬식이 0 이 아닌 g : U → ℝⁿ 에 대하여 g(S) 가 유계이고 조르당 가측이라는 진술이다. 증명은 ∂g(S) ⊂ g(∂S) 를 보이고 Proposition 10.3.10 으로 g(∂S) 가 measure zero 임을 쓴다. 포함은 y ∈ ∂g(S) 의 원상 x ∈ S 에서 역함수 정리로 얻은 근방 V 와 열린집합 W, g(S) 밖에서 y 로 가는 점열과 그 국소 역의 상인 점열로 보인다. 증명의 'the restriction f|_V is a one-to-one and onto function from V to W'(줄 6395, p.127)의 f|_V 는 g|_V 이어야 맞다. 이 항목의 (3)의 (i)은 같은 포함을 점열 없이, 내부의 상이 열린집합이라는 열린 사상 따름정리로 보인다. 확인 질문 '단사가 아닌 사상에도 (4)를 쓸 수 있는가?'의 사상 (x² − y², 2xy) 는 Example 8.5.4 (p.54)의 사상이고, 출처는 그 도함수가 가역이지만 사상이 2 대 1 이라고 적는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(경계의 상 (3)(i) 증명을 단사 없이 따라가 봄, Lebl 줄 6395 오식과 줄 5754 의 최대 반지름 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 열린집합은 [[open-set-in-metric-space]]의 것이며, 내부 $\operatorname{Int}$와 폐포는 [[interior-and-closure]]의 것이고, 경계 $\partial S$는 [[boundary|경계]]의 것이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 유계는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에서와 같이 거리공간의 유계이다. 연속미분가능과 전미분 $Dg(x)$는 [[continuously-differentiable-map|연속미분가능한 사상]]과 [[total-derivative|전미분]]의 것이고, $L(\mathbb{R}^n, \mathbb{R}^n)$과 가역은 [[linear-maps-form-a-vector-space|선형사상의 공간]]과 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 상 $g(S)$와 단사는 [[image-and-preimage|상과 역상]]과 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. (1)–(4)에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$은 연속미분가능하다.

1. (콤팩트 집합의 상) $S \subseteq U$가 $\mathbb{R}^n$의 콤팩트 부분집합이면 $g(S)$는 $\mathbb{R}^n$의 콤팩트 부분집합이고, 따라서 닫힌집합이고 유계이다.
2. (전미분이 가역인 점의 집합) $U' = \{x \in U : Dg(x) \text{가 가역이다}\}$는 $\mathbb{R}^n$의 열린집합이다. $g$를 $U'$로 제한한 사상 $g|_{U'}$는 연속미분가능하고, 모든 $x \in U'$에서 $D(g|_{U'})(x) = Dg(x)$는 가역이다.
3. (경계의 상) $S \subseteq U$가 $\mathbb{R}^n$의 콤팩트 부분집합이고 $S$의 모든 점 $x$에서 $Dg(x)$가 가역이라 하자.
   - (i) $\partial S \subseteq S$이고 $\partial g(S) \subseteq g(\partial S)$이다. 여기에 $g$의 단사는 필요 없다.
   - (ii) $g$가 단사이면 $\partial g(S) = g(\partial S)$이다.
4. (조르당 가측 집합의 상) $S \subseteq U$가 $\mathbb{R}^n$의 콤팩트 부분집합이고 조르당 가측이며, $S$의 모든 점 $x$에서 $Dg(x)$가 가역이면 $g(S)$는 조르당 가측이다. 여기에도 $g$의 단사는 필요 없다.
5. (아핀 사상) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역이고 $b \in \mathbb{R}^n$이며, $x$에서의 값이 $Ax + b$인 사상을 $\theta : \mathbb{R}^n \to \mathbb{R}^n$이라 하자. $S \subseteq \mathbb{R}^n$은 콤팩트가 아니어도 된다.
   - (i) 모든 $S \subseteq \mathbb{R}^n$에서 $\partial \theta(S) = \theta(\partial S)$이다.
   - (ii) $S$가 유계이면 $\theta(S)$는 유계이다.
   - (iii) $S$가 조르당 가측이면 $\theta(S)$는 조르당 가측이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the euclidean metric and its metric topology; open sets, interior $\operatorname{Int}$, closure, boundary $\partial S$, compact subsets and boundedness are as in the corresponding entries. Continuous differentiability, the total derivative $Dg(x)$, $L(\mathbb{R}^n, \mathbb{R}^n)$ and invertibility are as in the corresponding entries; sets of content zero, Jordan measurability, images and injectivity are as in the corresponding entries. In (1)–(4), $U$ is an open subset of $\mathbb{R}^n$ and $g : U \to \mathbb{R}^n$ is continuously differentiable.

1. (Images of compact sets) If $S \subseteq U$ is a compact subset of $\mathbb{R}^n$, then $g(S)$ is a compact subset of $\mathbb{R}^n$, hence closed and bounded.
2. (The set where the derivative is invertible) $U' = \{x \in U : Dg(x) \text{ is invertible}\}$ is an open subset of $\mathbb{R}^n$. The restriction $g|_{U'}$ of $g$ to $U'$ is continuously differentiable, and $D(g|_{U'})(x) = Dg(x)$ is invertible for every $x \in U'$.
3. (Images of boundaries) Let $S \subseteq U$ be a compact subset of $\mathbb{R}^n$ such that $Dg(x)$ is invertible at every point $x$ of $S$.
   - (i) $\partial S \subseteq S$ and $\partial g(S) \subseteq g(\partial S)$. Injectivity of $g$ is not needed here.
   - (ii) If $g$ is injective, then $\partial g(S) = g(\partial S)$.
4. (Images of Jordan measurable sets) If $S \subseteq U$ is a compact, Jordan measurable subset of $\mathbb{R}^n$ and $Dg(x)$ is invertible at every point $x$ of $S$, then $g(S)$ is Jordan measurable. Injectivity of $g$ is not needed here either.
5. (Affine maps) Let $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ be invertible, let $b \in \mathbb{R}^n$, and let $\theta : \mathbb{R}^n \to \mathbb{R}^n$ be the map whose value at $x$ is $Ax + b$. Here $S \subseteq \mathbb{R}^n$ need not be compact.
   - (i) $\partial \theta(S) = \theta(\partial S)$ for every $S \subseteq \mathbb{R}^n$.
   - (ii) If $S$ is bounded, then $\theta(S)$ is bounded.
   - (iii) If $S$ is Jordan measurable, then $\theta(S)$ is Jordan measurable.
:::

## 직관

조르당 가측인 것은 유계이고 경계가 부피 $0$인 것입니다. 그래서 $g(S)$가 조르당 가측임을 보이려면 $g(S)$의 경계가 부피 $0$임을 보이면 됩니다. [[image-of-content-zero-under-c1-map|연속미분가능한 사상과 부피가 0 인 집합]]에 의해 $g(\partial S)$는 부피가 $0$이므로, 남는 일은 $g(S)$의 경계가 $g(\partial S)$ 안에 있다는 것, 곧 경계가 아닌 곳에서 새 경계가 생기지 않는다는 것입니다.

전미분이 가역인 곳에서는 사상이 둘레를 열린 채로 보냅니다(열린 사상 따름정리). $S$의 안쪽 점 $x$는 $S$ 안의 열린집합에 싸여 있고, 그 열린집합의 상은 $g(S)$ 안의 열린집합이므로 $g(x)$는 $g(S)$의 안쪽 점입니다. 그래서 $g(S)$의 경계 점은 경계 점의 상일 수밖에 없습니다. 이 논법은 단사를 쓰지 않습니다. 겹쳐 보내도 안쪽 점은 안쪽 점으로 갑니다. 다만 단사가 아니면 $S$의 경계 점이 다른 점과 같은 곳으로 가서 $g(S)$의 안쪽에 묻힐 수도 있으므로, 거꾸로의 포함은 (3)의 (ii)에서 단사를 더 가정해 증명합니다.

전미분이 가역이 아닌 점이 있으면 사상이 $S$를 접을 수 있고, 접힌 자리는 $S$의 안쪽 점인데도 $g(S)$의 경계가 됩니다. 아래 반례 '접는 사상과 경계'가 그 경우입니다.

가역인 선형사상에 상수를 더한 사상은 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 위상동형사상이므로 콤팩트가 아닌 집합에서도 경계를 정확히 경계로 보냅니다.

## 증명

:::idea
(4)는 조르당 가측의 경계 판정으로 (3)의 (i)과 [[image-of-content-zero-under-c1-map|연속미분가능한 사상과 부피가 0 인 집합]]의 (1)에서 나옵니다. (3)의 (i)은 열린 사상 따름정리를 $\operatorname{Int} S$에 쓰는 것이고, 전미분이 $U$ 전체에서 가역이 아닐 때는 (2)의 $U'$로 줄여서 씁니다. (5)는 $\theta$가 위상동형사상이라는 데서 나옵니다.
:::

:::hint
$g(S)$는 닫혀 있으므로 그 경계 점 $y$는 $g(S)$에 들고, $y = g(x)$인 $x \in S$가 있습니다. $x$가 $\operatorname{Int} S$에 들면 $g(\operatorname{Int} S)$는 $y$를 품고 $g(S)$에 포함된 열린집합입니다.
:::

:::proof
"경계 ($n$)"은 [[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]], "부피 0 ($n$)"은 [[set-of-content-zero]], "조르당 ($n$)"은 [[jordan-measurable-set]], "하이네–보렐 ($n$)"은 [[heine-borel-in-rn]], "규칙 ($n$)"은 [[continuously-differentiable-rules]], "앞 항목 ($n$)"은 [[image-of-content-zero-under-c1-map]]의 번호이다. 근방은 [[neighborhood]]의 것이고 열린집합이다.

**1의 증명.** $g$는 [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 연속이다. $U$에 $\mathbb{R}^n$의 부분공간 위상을 주면 [[compact-space]]의 (4)에 의해 $S$는 $U$의 콤팩트 부분집합이고, [[continuous-image-of-compact]]의 (1)에 의해 $g(S)$는 $\mathbb{R}^n$의 콤팩트 부분집합이다. 하이네–보렐 (3)에 의해 $g(S)$는 닫힌집합이고 유계이다.

**2의 증명.** $x \in U'$라 하자. $Dg(x)$는 가역이고, [[invertible-linear-maps]]의 (5)에 의해 가역 선형사상 전체의 집합은 $d_{\mathrm{op}}$에 대한 열린집합이므로, $\lVert B - Dg(x) \rVert_{\mathrm{op}} < r$인 모든 $B \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역인 실수 $r > 0$이 있다([[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)). $Dg : U \to L(\mathbb{R}^n, \mathbb{R}^n)$는 연속이므로 [[continuity-in-metric-spaces]]의 (1)의 (c)에 의해, $z \in U$이고 $\lVert z - x \rVert < \delta_1$이면 $\lVert Dg(z) - Dg(x) \rVert_{\mathrm{op}} < r$인 실수 $\delta_1 > 0$이 있다. $U$가 열린집합이므로 $B(x, \delta_2) \subseteq U$인 실수 $\delta_2 > 0$이 있다. $\delta$를 $\delta_1$, $\delta_2$ 중 작은 쪽으로 두면, $\lVert z - x \rVert < \delta$인 모든 $z$에서 $z \in U$이고 $Dg(z)$가 가역이므로 $z \in U'$이다. 그래서 $U'$는 열린집합이다. 규칙 (8)에 의해 $g|_{U'}$는 연속미분가능하고 모든 $x \in U'$에서 $D(g|_{U'})(x) = Dg(x)$이며, 이것은 $U'$의 정의에 의해 가역이다.

**3의 증명.** $U'$를 (2)의 것이라 하면, 가정에 의해 $S \subseteq U'$이다.

(i) 하이네–보렐 (3)에 의해 $S$는 닫힌집합이므로 경계 (6)에 의해 $\partial S \subseteq S$이다. $y \in \partial g(S)$라 하자. (1)에 의해 $g(S)$는 닫힌집합이므로 경계 (6)에 의해 $y \in g(S)$이고, $y = g(x)$인 $x \in S$가 있다. $x \notin \partial S$라고 가정하자. [[interior-and-closure]]의 (1)과 경계 (5)에 의해 $x \in S \subseteq \overline{S} = \operatorname{Int} S \cup \partial S$이므로 $x \in \operatorname{Int} S$이다. $\operatorname{Int} S$는 열린집합이고 $\operatorname{Int} S \subseteq S \subseteq U'$이다. (2)에 의해 $g|_{U'}$는 [[open-mapping-corollary|전미분이 모든 점에서 가역인 사상은 열린 사상]]의 가정을 만족하므로, 그 (1)에 의해 $g(\operatorname{Int} S)$는 열린집합이다. $y = g(x) \in g(\operatorname{Int} S) \subseteq g(S)$이므로 [[interior-and-closure]]의 (2)에 의해 $y \in \operatorname{Int} g(S)$이다. 그런데 경계 (5)에 의해 $\operatorname{Int} g(S) \cap \partial g(S) = \emptyset$이므로 이것은 $y \in \partial g(S)$와 어긋난다. 그래서 $x \in \partial S$이고 $y \in g(\partial S)$이다. 이 논증은 $g$의 단사를 쓰지 않는다.

(ii) (i)에 의해 $g(\partial S) \subseteq \partial g(S)$만 보이면 된다. $x \in \partial S$라 하고 $y = g(x)$라 하자. (i)에 의해 $x \in S$이므로 $y \in g(S)$이고, [[interior-and-closure]]의 (1)과 경계 (5)에 의해 $g(S) \subseteq \operatorname{Int} g(S) \cup \partial g(S)$이다. $y \notin \partial g(S)$라고 가정하면 $y \in \operatorname{Int} g(S)$이고, [[neighborhood]]의 (4)의 (b)에 의해 $B(y, \varepsilon) \subseteq g(S)$인 실수 $\varepsilon > 0$이 있다. $g$가 $x$에서 연속이고 $U$가 열린집합이므로, [[continuity-in-metric-spaces]]의 (1)의 (c)에 의해 $B(x, \delta) \subseteq U$이고 $g(B(x, \delta)) \subseteq B(y, \varepsilon)$인 실수 $\delta > 0$이 있다(앞의 (2)의 증명에서와 같이 두 $\delta$ 중 작은 쪽을 잡는다). $z \in B(x, \delta)$이면 $g(z) \in g(S)$이므로 $g(z) = g(w)$인 $w \in S$가 있고, $g$가 단사이므로 $z = w \in S$이다. 그래서 $B(x, \delta) \subseteq S$이고, [[neighborhood]]의 (4)의 (a)와 [[interior-and-closure]]의 (2)에 의해 $x \in \operatorname{Int} S$이다. 이것은 경계 (5)의 $\operatorname{Int} S \cap \partial S = \emptyset$과 $x \in \partial S$에 어긋난다. 그래서 $y \in \partial g(S)$이다.

**4의 증명.** 조르당 (5)에 의해 $\partial S$는 부피가 $0$이다. 경계 (4)에 의해 $\partial S$는 닫힌집합이고, (3)의 (i)에 의해 $\partial S \subseteq S$이며 $S$가 유계이므로([[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (3)) 같은 항목의 (1)의 (i)에 의해 $\partial S$는 유계이다. 하이네–보렐 (3)에 의해 $\partial S$는 콤팩트이고, $\partial S \subseteq S \subseteq U$이다. 앞 항목 (1)에 의해 $g(\partial S)$는 부피가 $0$이고, (3)의 (i)에 의해 $\partial g(S) \subseteq g(\partial S)$이므로 부피 0 (1)의 (i)에 의해 $\partial g(S)$는 부피가 $0$이다. (1)에 의해 $g(S)$는 유계이므로, 조르당 (5)에 의해 $g(S)$는 조르당 가측이다.

**5의 증명.** $x$에서의 값이 $A^{-1}x - A^{-1}b$인 사상을 $\omega : \mathbb{R}^n \to \mathbb{R}^n$이라 하자. 규칙 (1)에 의해 $\theta$와 $\omega$는 연속미분가능하고([[open-set-in-metric-space]]의 (1)에 의해 $\mathbb{R}^n$은 열린집합이다), [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 연속이다. 선형성에 의해 $\omega(\theta(x)) = A^{-1}(Ax + b) - A^{-1}b = x$이고 $\theta(\omega(y)) = (y - b) + b = y$이므로, [[homeomorphism|위상동형사상]]의 (5)에 의해 $\theta$는 위상동형사상이고 $\omega$는 그 역함수이다. 같은 항목의 (3)의 (ii)에 의해 $\omega$도 위상동형사상이다.

(i) 먼저 모든 $T \subseteq \mathbb{R}^n$에서 $\partial \theta(T) \subseteq \theta(\partial T)$임을 보인다. $y \in \partial \theta(T)$라 하고 $x = \omega(y)$, 곧 $y = \theta(x)$라 하자. $x \notin \partial T$라고 가정하면 [[boundary|경계]]의 (2)에 의해 $W \subseteq T$이거나 $W \subseteq \mathbb{R}^n - T$인 $x$의 근방 $W$가 있다. [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $\theta(W)$는 열린집합이고 $y$를 품으므로 $y$의 근방이다. $W \subseteq T$이면 $\theta(W) \subseteq \theta(T)$이다. $W \subseteq \mathbb{R}^n - T$이면, $\theta$가 단사이므로 $\theta(W)$의 점은 $\theta(T)$에 들지 않아 $\theta(W) \subseteq \mathbb{R}^n - \theta(T)$이다. 어느 쪽이든 [[boundary|경계]]의 (2)에 의해 $y \notin \partial \theta(T)$이고, 이것은 가정에 어긋난다. 그래서 $x \in \partial T$이고 $y \in \theta(\partial T)$이다.

같은 논증을 위상동형사상 $\omega$와 집합 $\theta(S)$에 쓰면 $\partial \omega(\theta(S)) \subseteq \omega(\partial \theta(S))$이고, $\omega(\theta(S)) = S$이므로 $\partial S \subseteq \omega(\partial \theta(S))$이다. 양쪽을 $\theta$로 보내면 $\theta \circ \omega$가 항등함수이므로 $\theta(\partial S) \subseteq \partial \theta(S)$이다. 앞 문단의 포함을 $T = S$로 쓴 것과 함께 $\partial \theta(S) = \theta(\partial S)$이다.

(ii) $S$가 유계이면 조르당 (1)의 (iii)에 의해 $S$를 포함하는 닫힌 상자 $R$가 있다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 $R$는 콤팩트이므로, [[continuous-image-of-compact]]의 (1)에 의해 $\theta(R)$는 콤팩트이고 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (3)에 의해 유계이다. $\theta(S) \subseteq \theta(R)$이므로 같은 항목의 (1)의 (i)에 의해 $\theta(S)$는 유계이다.

(iii) 조르당 (5)에 의해 $S$는 유계이고 $\partial S$는 부피가 $0$이다. 앞 항목 (3)에 의해 $\theta(\partial S)$는 부피가 $0$이고, (i)에 의해 $\partial \theta(S) = \theta(\partial S)$이다. (ii)에 의해 $\theta(S)$는 유계이므로, 조르당 (5)에 의해 $\theta(S)$는 조르당 가측이다.
:::

## 예시와 반례

:::counterexample[접는 사상과 경계]
$x$에서의 값이 $(x_1^2,\ x_2)$인 사상 $g : \mathbb{R}^2 \to \mathbb{R}^2$와, $(-1, 0)$과 $(1, 1)$이 정하는 닫힌 상자 $S$를 봅시다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (4)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $g$는 연속미분가능하고, $S$는 콤팩트이고 조르당 가측입니다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3), [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)).

- $g(S)$는 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자입니다. $-1 \le x_1 \le 1$이면 $0 \le x_1^2 \le 1$이고, 거꾸로 $0 \le u_1 \le 1$, $0 \le u_2 \le 1$이면 $u = g(\sqrt{u_1}, u_2)$입니다.
- $y = (0, 1/2)$는 $\partial g(S)$에 듭니다. $y \in g(S)$이고, $y$의 근방은 어떤 $B(y, r)$를 품는데([[neighborhood]]의 (4)의 (b)) $(-r/2, 1/2) \in B(y, r)$의 첫째 좌표는 음수라서 $g(S)$에 들지 않기 때문입니다.
- $g(x) = y$이면 $x_1^2 = 0$이므로 $y$의 원상은 $(0, 1/2)$ 하나이고, 이 점은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 $\operatorname{Int} S$에 들므로 $\partial S$에 들지 않습니다. 그래서 $\partial g(S) \not\subseteq g(\partial S)$입니다.

(3)의 가정 가운데 깨진 것은 "$S$의 모든 점에서 $Dg(x)$가 가역"입니다. $p = (0, c)$에서 $h$를 $(0, h_2)$로 보내는 선형사상 $T$를 잡으면 $g(p + h) - g(p) - Th = (h_1^2, 0)$이고 $h_1^2 \le \lVert h \rVert^2$이므로, $\delta = \varepsilon$으로 미분 조건이 성립해 $Dg(p) = T$입니다([[total-derivative|전미분]]). $T(1, 0) = (0, 0)$이므로 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $T$는 가역이 아닙니다. 사상이 $x_1 = 0$인 선을 따라 $S$를 반으로 접어, 접힌 자리가 $g(S)$의 가장자리가 되었습니다. 이 예에서도 $g(S)$는 상자라서 조르당 가측입니다. (4)는 충분조건입니다.
:::

:::example[밀기 사상과 콤팩트가 아닌 집합]
$x$에서의 값이 $(x_1 + x_2,\ x_2)$인 함수 $A : \mathbb{R}^2 \to \mathbb{R}^2$를 봅시다. 실수 $\alpha$와 $x$, $z$에서 $A(\alpha x + z) = \alpha Ax + Az$이므로 $A$는 선형사상이고, $Ax = 0$이면 $x_2 = 0$, $x_1 = 0$이므로 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 가역입니다.

$(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자를 $B$라 하고 $S = \operatorname{Int} B$로 둡시다. $B$는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이므로 $S$는 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측이지만, [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 $S = \{x : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이고 $(1, 1/2) \notin S$인데 모든 실수 $r > 0$에서 $0 < t < 1$이고 $t < r$인 $t$를 잡으면 $(1 - t, 1/2) \in B((1, 1/2), r) \cap S$이므로, [[open-set-in-metric-space]]의 (3)에 의해 $S$는 닫힌집합이 아니고 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트가 아닙니다. 그래서 (4)는 쓸 수 없지만 (5)의 (iii)에 의해 평행사변형의 안쪽
$$
\begin{aligned}
A(S) = \{y \in \mathbb{R}^2 :{}& 0 < y_2 < 1, \\
& y_2 < y_1 < y_2 + 1\}
\end{aligned}
$$
은 조르당 가측입니다. 이 식은 $y = Ax$와 $x = (y_1 - y_2,\ y_2)$가 서로 바꿔 쓸 수 있다는 데서 나옵니다.
:::

## 확인 질문

:::check[단사가 아닌 사상에도 (4)를 쓸 수 있는가?]
$U = \mathbb{R}^2 - \{0_{\mathbb{R}^2}\}$와 $f(x) = (x_1^2 - x_2^2,\ 2x_1 x_2)$로 정한 $f : U \to \mathbb{R}^2$를 생각합시다. $(1, -1)$과 $(2, 1)$이 정하는 상자 $B_1$과 $(-2, -1)$과 $(-1, 1)$이 정하는 상자 $B_2$의 합집합을 $S$라 하면, $f(S)$는 조르당 가측인가요?

조르당 가측입니다. [[inverse-function-theorem-examples|역함수 정리의 예]]의 (3)에 의해 $f$는 연속미분가능하고 $U$의 모든 점에서 $Df(x)$가 가역입니다. $S$의 점은 $|x_1| \ge 1$이므로 $S \subseteq U$이고, 두 상자는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 콤팩트이고 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이므로, $S$는 [[compact-space]]의 (6)에 의해 콤팩트이고 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측입니다. 그래서 (4)가 적용됩니다. $(1, 0)$과 $(-1, 0)$이 모두 $S$에 들고 같은 점 $(1, 0)$으로 가므로 $f$는 $S$ 위에서도 단사가 아니지만, (4)는 단사를 요구하지 않습니다.
:::
