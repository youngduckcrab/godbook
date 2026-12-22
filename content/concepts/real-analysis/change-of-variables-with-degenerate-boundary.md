---
title: 안쪽에서만 단사인 변수 바꾸기
title_en: Change of Variables with a Degenerate Boundary
aliases: [경계에서 겹치는 변수 바꾸기, 부피가 0 인 집합을 뺀 변수 바꾸기, change of variables injective on the interior, change of variables up to a set of content zero]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "연속미분가능한 사상 g 가 콤팩트 조르당 가측 집합 S 에서 부피가 0 인 부분을 뺀 열린집합 V 에서만 단사이고 V 에서만 Dg 가 가역이어도, g(S) 위의 연속함수 f 에 대하여 ∫_{g(S)} f = ∫_S f(g(x))|det[Dg(x)]| dx 가 성립한다. 특히 S 가 닫힌 상자이고 V 가 그 내부여도 된다."
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, real-valued-function, continuous-function, intermediate-value-theorem, derivative, mean-value-theorem, continuously-differentiable, derivative-and-monotonicity, inverse-of-strictly-monotone-function, riemann-integral, real-function-space, matrix-of-a-linear-map, determinant, invertible-linear-maps, metric-space-examples, metric-subspace-topology, open-set-in-metric-space, closed-set, interior-and-closure, boundary, boundary-closure-and-cluster-points, closure-in-a-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, continuity-agrees-with-analysis, compact-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, heine-borel-in-rn, rn-identifications-and-concatenation, total-derivative, derivative-in-one-variable-and-total-derivative, continuously-differentiable-map, continuously-differentiable-rules, k-times-differentiable-inverse-function-theorem, rules-for-k-times-continuously-differentiable-maps, closed-box-in-rn, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, set-of-content-zero, image-of-content-zero-under-c1-map, jordan-measurable-set, jordan-measurable-set-operations, inner-and-outer-approximation-by-boxes, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, image-of-jordan-measurable-set, volume-under-linear-map, change-of-variables-theorem, change-of-variables, region-between-two-graphs, inverse-function-theorem-examples]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Theorem 7.3.15 와 그 증명, trench_real_analysis.tex:35633–35746; 그 앞의 논의, trench_real_analysis.tex:35584–35632; Definition 6.3.2, trench_real_analysis.tex:28856–28864; Exercise 7.3.11, trench_real_analysis.tex:36271–36279; Example 7.3.7, trench_real_analysis.tex:36016–36129"
    checked: original
    note: "Theorem 7.3.15 는 G 가 콤팩트 조르당 가측 집합 S 를 품는 유계 열린집합 N 에서 연속미분가능하고 S 의 내부에서 regular(Definition 6.3.2: 단사이고 연속미분가능하며 JG 가 0 이 아니다)이며, G(S) 가 조르당 가측이고 N 에 포함된 모든 정육면체 C 에서 G(C) 가 조르당 가측이고, f 가 G(S) 위에서 연속이면 ∫_{G(S)} f(X) dX = ∫_S f(G(Y))|JG(Y)| dY 라고 진술한다. 이 항목의 (2)는 이 정리와 같은 종류이고, 상들이 조르당 가측이라는 두 가정을 두지 않으며 S 의 내부 대신 S − V 의 부피가 0 인 열린집합 V 를 쓴다. 증명의 길도 다르다. Trench 는 S 의 경계를 부피의 합이 작은 정육면체들로 덮고, 나머지에는 Theorem 7.3.8 을 쓰고, 덮은 부분의 상 위의 적분은 G′ 의 노름의 최댓값의 n제곱으로 어림한다. 두 적분을 나누는 단계는 Exercise 7.3.11 로 남긴다. 이 항목은 f 가 0 이상인 경우로 줄여 V 와 g(V) 를 각각 안쪽에서 상자들로 채운다. 정리 앞의 논의는 극좌표가 직사각형의 경계에서 단사가 아니라는 것을 이 정리가 필요한 까닭으로 든다. Example 7.3.7 은 성분이 x² − y², 2xy 인 사상이 고리 모양 영역에서 단사가 아니어서 영역을 사분면마다 나누어 이 정리를 쓴다. 예시 '반으로 접히는 변을 가진 직사각형' 과 반례 '안쪽에서 두 번 덮는 정사각형' 이 같은 사상을 상자 위에서 쓴다."
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, Theorem 10.7.2 (p.134)"
    checked: original
    note: "Theorem 10.7.2 는 g 가 열린집합 U 전체에서 단사이고 J_g 가 S 위에서 0 이 아닐 것을 가정한다. 이 항목은 이 정리의 연속함수판인 변수 바꾸기 정리를 V 안의 콤팩트 집합에 쓴다."
  - ref: teo-mathematical-analysis-2
    loc: "6.5절, Theorem 6.63 과 그 증명 (p.469–470); Example 6.60 (p.482–483); 6.6절, Theorem 6.65 (p.487)"
    checked: original
    note: "Teo 는 극좌표의 직사각형이 반지름이 0 인 변을 가질 때 반지름의 범위의 양 끝을 ε 만큼 올려 ε → 0⁺ 의 극한을 취하고, 각의 폭이 2π 이면 두 조각으로 나누어 변수 바꾸기 정리를 쓴다. 이 항목은 극한 대신 부피의 차가 ε 보다 작은 콤팩트 집합으로 같은 일을 한꺼번에 한다. Theorem 6.65 는 폐포가 정의역 O 에 드는 조르당 가측 집합 D 와 O 에서 단사인 사상에 대한 일반 정리이다. Example 6.60 은 성분이 x² − y², xy 인 사상을 단사인 반평면 y > 0 에서 쓰고, 예시 '반으로 접히는 변을 가진 직사각형' 의 사상과 둘째 성분의 배수만 다르다."
  - ref: liu-zhang-change-of-variables
    loc: "1. Introduction, Theorem 1.1 (p.1); 3. Domains with singly parametrized boundary, Theorem 3.1 (p.3); 4. General domains (p.5–6)"
    checked: original
    note: "Theorem 1.1 은 조각마다 연속미분가능한 경계를 갖는 유계 영역 Ω, D 와 그 사이의 연속미분가능한 미분동형 φ : Ω → D 에 대한 변수 바꾸기 공식이고, Theorem 3.1 은 Ω 의 경계가 매개 하나로 덮이고 φ 가 경계를 경계로 미분동형으로 옮길 때의 공식이다. 4절의 Theorem 1.1 의 증명은 f 를 0 이상인 두 함수의 차로 쓰고, Ω 안의 서로소인 공들 위의 적분으로 ∫_Ω 를 ε 까지 아래에서 어림해 한쪽 부등식을 얻은 뒤, 역사상으로 역할을 바꾼다. (2)의 증명의 두 부등식이 이 길과 같은 꼴이고, 공 대신 작은 상자들의 합집합을 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $\mathbb{R}$에는 보통 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열린집합은 [[open-set-in-metric-space]], 콤팩트 부분집합은 [[compact-space]], 내부 $\operatorname{Int}$와 폐포 $\overline{A}$는 [[interior-and-closure]], 경계 $\partial A$는 [[boundary|경계]]의 것이다. 연속미분가능과 전미분 $Dg(x)$는 [[continuously-differentiable-map|연속미분가능한 사상]]과 [[total-derivative|전미분]]의 것이고, 가역은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이며, $[Dg(x)]$와 $\det$는 [[matrix-of-a-linear-map|선형사상의 행렬]]과 [[determinant|행렬식]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, "$S$ 위에서 리만 적분가능"과 $\int_S$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 닫힌 상자와 비퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. 상과 "$V$에서 단사"(제한 $g|_V$가 단사라는 뜻)는 [[image-and-preimage|상과 역상]]과 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다.

(1)–(3)에서는 다음을 가정한다. $U$는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$은 연속미분가능하다. $S \subseteq U$는 $\mathbb{R}^n$의 콤팩트 부분집합이고 조르당 가측이다. $V \subseteq S$는 $\mathbb{R}^n$의 열린집합이고 $S - V$는 부피가 $0$이다. $g$는 $V$에서 단사이고, $V$의 모든 점 $x$에서 $Dg(x)$는 가역이다. $S - V$의 점에서는 $Dg(x)$가 가역이 아니어도 되고, $S - V$의 서로 다른 점들이 같은 점으로 가도 되며, $V = \emptyset$이어도 된다.

1. (상) $V$는 조르당 가측이고 $\operatorname{vol}(V) = \operatorname{vol}(S)$이다. $g(S)$는 콤팩트이고 $g(V)$는 열린집합이며 $g(S - V)$는 부피가 $0$이다. $\partial g(S) \subseteq g(S - V)$이고 $\partial g(V) \subseteq g(S - V)$이다. $g(S)$와 $g(V)$는 조르당 가측이고 $\operatorname{vol}(g(S)) = \operatorname{vol}(g(V))$이다.
2. (변수 바꾸기) $f : g(S) \to \mathbb{R}$가 연속이면, $f$는 $g(S)$ 위에서 리만 적분가능하고, $x$에서의 값이 $f(g(x))\,|\det [Dg(x)]|$인 함수 $S \to \mathbb{R}$는 연속이며 $S$ 위에서 리만 적분가능하고
   $$
   \begin{aligned}
   &\int_{g(S)} f \\
   &\quad = \int_S f(g(x))\,|\det [Dg(x)]|\,dx
   \end{aligned}
   $$
   이다.
3. (부피)
   $$
   \operatorname{vol}(g(S)) = \int_S |\det [Dg(x)]|\,dx
   $$
   이다.
4. (상자 꼴) $T \subseteq \mathbb{R}^n$이 비퇴화 닫힌 상자라 하자.
   - (i) $\operatorname{Int} T$는 공집합이 아닌 열린집합이고, $\partial T = T - \operatorname{Int} T$는 부피가 $0$이며, $T = \overline{\operatorname{Int} T}$이다.
   - (ii) $U$가 $T$를 포함하는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$이 연속미분가능하며, $g$가 $\operatorname{Int} T$에서 단사이고 $\operatorname{Int} T$의 모든 점 $x$에서 $Dg(x)$가 가역이라 하자. 그러면 $S = T$, $V = \operatorname{Int} T$는 (1)–(3)의 가정을 만족한다. 따라서 $g(\operatorname{Int} T)$는 열린집합이고, $g(\partial T)$는 부피가 $0$이며, $\partial g(T) \subseteq g(\partial T)$이고, $g(T)$는 콤팩트이고 조르당 가측이다. 모든 연속함수 $f : g(T) \to \mathbb{R}$에서
     $$
     \begin{aligned}
     &\int_{g(T)} f = \int_T f(g(x)) \\
     &\quad \cdot |\det [Dg(x)]|\,dx
     \end{aligned}
     $$
     이고, $\operatorname{vol}(g(T)) = \int_T |\det [Dg(x)]|\,dx$이다. 여기서 $\int_T$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]과 같다. 또 $g(T) = \overline{g(\operatorname{Int} T)}$이다.
5. ($n = 1$) $te_1$, 옮긴 집합 $U_I = \{te_1 : t \in I\}$는 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 것이고, 실함수의 연속미분가능과 $u'$은 [[continuously-differentiable|연속미분가능한 함수]]의 것이며, 순증가와 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. $I$가 구간이고 $\mathbb{R}$의 열린집합이며 $u : I \to \mathbb{R}$가 연속미분가능하고, $a < b$인 실수 $a$, $b$가 $[a, b] \subseteq I$를 만족하며, $a < t < b$인 모든 $t$에서 $u'(t) \ne 0$이라 하자. $u'(a)$와 $u'(b)$는 $0$이어도 된다. $R = \{te_1 : a \le t \le b\}$라 하고, $x \in U_I$에서의 값이 $u(x_1)e_1$인 사상을 $G : U_I \to \mathbb{R}^1$이라 하자.
   - (i) $u$는 $[a, b]$에서 순증가이거나 순감소이고, $U_I$, $G$, $R$는 (4)의 (ii)의 $U$, $g$, $T$의 가정을 만족한다.
   - (ii) $c$, $d$를 $u(a)$와 $u(b)$ 가운데 작은 것과 큰 것이라 하면 $c < d$이고 $G(R) = \{se_1 : c \le s \le d\}$이다. 모든 [[continuous-function|연속함수]] $\tilde{f} : [c, d] \to \mathbb{R}$에서
     $$
     \begin{aligned}
     &\int_c^d \tilde{f} \\
     &\quad = \int_a^b \tilde{f}(u(t))\,|u'(t)|\,dt
     \end{aligned}
     $$
     이고, 이것은 $s e_1$에서의 값이 $\tilde{f}(s)$인 $f : G(R) \to \mathbb{R}$에 대한 (4)의 (ii)의 등식이다.
:::

:::english
$n$ is a natural number, and all notions are those of the corresponding entries. In (1)–(3) we assume: $U \subseteq \mathbb{R}^n$ is open and $g : U \to \mathbb{R}^n$ is continuously differentiable; $S \subseteq U$ is a compact Jordan measurable subset of $\mathbb{R}^n$; $V \subseteq S$ is an open set of $\mathbb{R}^n$ and $S - V$ has content zero; $g$ is injective on $V$, and $Dg(x)$ is invertible at every point $x$ of $V$. At the points of $S - V$ the map $Dg(x)$ may fail to be invertible, distinct points of $S - V$ may have the same image, and $V = \emptyset$ is allowed.

1. (Images) $V$ is Jordan measurable and $\operatorname{vol}(V) = \operatorname{vol}(S)$. The set $g(S)$ is compact, $g(V)$ is open, and $g(S - V)$ has content zero. We have $\partial g(S) \subseteq g(S - V)$ and $\partial g(V) \subseteq g(S - V)$. The sets $g(S)$ and $g(V)$ are Jordan measurable and $\operatorname{vol}(g(S)) = \operatorname{vol}(g(V))$.
2. (Change of variables) If $f : g(S) \to \mathbb{R}$ is continuous, then $f$ is Riemann integrable on $g(S)$, the function $S \to \mathbb{R}$ with value $f(g(x))\,|\det [Dg(x)]|$ at $x$ is continuous and Riemann integrable on $S$, and $\int_{g(S)} f = \int_S f(g(x))\,|\det [Dg(x)]|\,dx$.
3. (Volume) $\operatorname{vol}(g(S)) = \int_S |\det [Dg(x)]|\,dx$.
4. (Boxes) Let $T \subseteq \mathbb{R}^n$ be a nondegenerate closed box.
   - (i) $\operatorname{Int} T$ is a nonempty open set, $\partial T = T - \operatorname{Int} T$ has content zero, and $T = \overline{\operatorname{Int} T}$.
   - (ii) Let $U$ be an open set of $\mathbb{R}^n$ containing $T$, let $g : U \to \mathbb{R}^n$ be continuously differentiable, injective on $\operatorname{Int} T$, and with $Dg(x)$ invertible at every point $x$ of $\operatorname{Int} T$. Then $S = T$ and $V = \operatorname{Int} T$ satisfy the assumptions of (1)–(3). Hence $g(\operatorname{Int} T)$ is open, $g(\partial T)$ has content zero, $\partial g(T) \subseteq g(\partial T)$, and $g(T)$ is compact and Jordan measurable. For every continuous $f : g(T) \to \mathbb{R}$ we have $\int_{g(T)} f = \int_T f(g(x))\,|\det [Dg(x)]|\,dx$, and $\operatorname{vol}(g(T)) = \int_T |\det [Dg(x)]|\,dx$, where $\int_T$ agrees with the Riemann integral over a box. Moreover $g(T) = \overline{g(\operatorname{Int} T)}$.
5. ($n = 1$) Let $I$ be an interval that is an open subset of $\mathbb{R}$, let $u : I \to \mathbb{R}$ be continuously differentiable, let $a < b$ with $[a, b] \subseteq I$, and suppose $u'(t) \ne 0$ whenever $a < t < b$; $u'(a)$ and $u'(b)$ may be $0$. Let $R = \{te_1 : a \le t \le b\}$ and let $G : U_I \to \mathbb{R}^1$ be given by $G(x) = u(x_1)e_1$.
   - (i) $u$ is strictly increasing or strictly decreasing on $[a, b]$, and $U_I$, $G$, $R$ satisfy the assumptions on $U$, $g$, $T$ in (4)(ii).
   - (ii) With $c$, $d$ the smaller and the larger of $u(a)$, $u(b)$, we have $c < d$ and $G(R) = \{se_1 : c \le s \le d\}$. For every continuous $\tilde{f} : [c, d] \to \mathbb{R}$ we have $\int_c^d \tilde{f} = \int_a^b \tilde{f}(u(t))\,|u'(t)|\,dt$, and this is the equality in (4)(ii) for the function $f : G(R) \to \mathbb{R}$ with $f(se_1) = \tilde{f}(s)$.
:::

## 직관

[[change-of-variables-theorem|변수 바꾸기 정리]]는 $g$가 열린집합 $U$ 전체에서 단사이고 $S$의 모든 점에서 $Dg(x)$가 가역일 때의 정리입니다. 그런데 직사각형으로 둥근 영역을 덮는 사상처럼 실제로 쓰고 싶은 사상은 가장자리에서 두 변을 맞붙이거나 한 변을 점 하나로 오그라뜨리는 일이 많습니다. 이 항목은 그런 일이 부피가 $0$인 부분에서만 일어나면 등식이 그대로 성립한다고 말합니다.

까닭은 두 가지입니다. 첫째, 연속미분가능한 사상은 부피가 $0$인 콤팩트 집합을 부피가 $0$인 집합으로 보냅니다. 그래서 문제가 되는 부분 $S - V$는 정의역 쪽에서도 상 쪽에서도 적분에 보태는 것이 없습니다. 둘째, 남은 열린집합 $V$에서는 앞의 정리를 쓸 수 있습니다. 다만 $V$는 콤팩트가 아니므로 $V$에 바로 쓰지 않고, $V$를 거의 다 채우는 작은 상자들의 합집합 $L$에 씁니다.

$L$ 하나로는 한쪽 부등식만 바로 나옵니다. $g(L)$이 $g(V)$를 얼마나 채우는지는 아직 모르기 때문입니다. 그래서 반대쪽은 상 쪽에서 시작합니다. $g(V)$를 거의 다 채우는 상자들의 합집합 $L'$을 잡고 역사상으로 $V$ 안으로 끌어옵니다. $f \ge 0$이면 두 부등식이 맞물려 등식이 됩니다.

$V$를 $S$의 내부로 정해 두지 않은 것은, 문제가 되는 점이 $S$의 안쪽에 있어도 그 점들의 부피가 $0$이면 $V$에서 빼면 되기 때문입니다. (5)는 $n = 1$에서 이 정리가 무엇을 말하는지 적은 것이고, 그 등식은 [[change-of-variables|치환적분]]에서도 얻을 수 있습니다.

## 증명

:::idea
$S - V$는 부피가 $0$인 콤팩트 집합이므로 그 상도 부피가 $0$이고, $g(S)$와 $g(V)$의 경계는 이 상 안에 듭니다. $f \ge 0$일 때 $V$ 안의 콤팩트 집합 $L$에 변수 바꾸기 정리를 쓰면 $\int_{g(S)} f$가 $\int_S f(g(x))\,|\det [Dg(x)]|\,dx$에서 작은 수를 뺀 것 이상이고, $g(V)$ 안의 콤팩트 집합 $L'$의 역상에 쓰면 반대쪽이 나옵니다.
:::

:::hint
$S - V = S \cap (\mathbb{R}^n - V)$는 닫혀 있고 유계이므로 콤팩트입니다. [[image-of-content-zero-under-c1-map|연속미분가능한 사상과 부피가 0 인 집합]]의 (1)을 쓸 수 있습니다. 또 $g(S) - g(V) \subseteq g(S - V)$입니다.
:::

:::hint
$V$가 조르당 가측이므로 [[inner-and-outer-approximation-by-boxes|상자들로 안팎에서 어림하기]]의 (3)에 의해, 부피가 $\operatorname{vol}(V) - \varepsilon$보다 크고 $V$에 포함되는 작은 상자들의 합집합이 있습니다. 유한 개의 닫힌 상자의 합집합은 콤팩트입니다.
:::

:::hint
$g$를 $V$로 제한하면 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)에 의해 역사상 $h : g(V) \to V$가 연속미분가능하고 전미분이 가역입니다. 그래서 $L' \subseteq g(V)$가 콤팩트이고 조르당 가측이면 $h(L')$도 그렇습니다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], "조르당 ($n$)"은 [[jordan-measurable-set|조르당 가측 집합과 부피]], "연산 ($n$)"은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]], "어림 ($n$)"은 [[inner-and-outer-approximation-by-boxes|상자들로 안팎에서 어림하기]], "상 ($n$)"은 [[image-of-jordan-measurable-set|전미분이 가역인 사상과 조르당 가측 집합]], "적분 ($n$)"은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], "성질 ($n$)"은 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]], "변수 바꾸기 ($n$)"은 [[change-of-variables-theorem|변수 바꾸기 정리]], "하이네–보렐 ($n$)"은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]], "내부 ($n$)"은 [[interior-and-closure]], "일치 ($n$)"은 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]], "낮은 차원 ($n$)"은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 번호이다. 부등식의 계산에는 [[real-order-axioms]]와 [[order-properties-of-reals]]을 쓴다.

**1의 증명.** $N = S - V$라 하자. $N$은 이 증명 안의 이름이다.

*($N$과 $V$.)* 하이네–보렐 (3)에 의해 $S$는 닫힌집합이고 유계이다. $N = S \cap (\mathbb{R}^n - V)$이고 [[closed-set|닫힌집합]]의 (5)와 (2)에 의해 $\mathbb{R}^n - V$와 $N$은 닫힌집합이며, $N \subseteq S$이므로 $N$은 유계이다. 하이네–보렐 (3)에 의해 $N$은 콤팩트이다. $V \subseteq S$이므로 $V$는 유계이고, 내부 (2)에 의해 $\overline{V} \subseteq S$이다. 내부 (3)에 의해 $\operatorname{Int} V = V$이므로 [[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (3)에 의해 $\partial V = \overline{V} - V \subseteq S - V = N$이다. $N$은 부피가 $0$이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (i)에 의해 $\partial V$도 부피가 $0$이고, 조르당 (5)에 의해 $V$는 조르당 가측이다. $V \subseteq S$이므로 $S - N = V$이고, 연산 (6)에 의해 $\operatorname{vol}(V) = \operatorname{vol}(S - N) = \operatorname{vol}(S)$이다.

*(상.)* 상 (1)에 의해 $g(S)$는 콤팩트이고, 따라서 닫힌집합이고 유계이다. $N \subseteq U$는 콤팩트이고 부피가 $0$이므로 [[image-of-content-zero-under-c1-map|연속미분가능한 사상과 부피가 0 인 집합]]의 (1)에 의해 $g(N)$은 부피가 $0$이다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (8)에 의해 $g|_V : V \to \mathbb{R}^n$은 연속미분가능하고 $V$의 모든 점 $x$에서 $D(g|_V)(x) = Dg(x)$는 가역이다. $g|_V$는 단사이므로 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)에 의해 $g(V)$는 열린집합이다.

*(경계.)* $S = V \cup N$이므로 $g(S) = g(V) \cup g(N)$이고, 따라서 $g(S) - g(V) \subseteq g(N)$이다. $g(V)$는 $g(S)$에 포함된 열린집합이므로 내부 (2)에 의해 $g(V) \subseteq \operatorname{Int} g(S)$이고, $g(S)$는 닫힌집합이므로 내부 (3)에 의해 $\overline{g(S)} = g(S)$이다. [[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (3)에 의해
$$
\begin{aligned}
\partial g(S) &= g(S) - \operatorname{Int} g(S) \\
&\subseteq g(S) - g(V) \subseteq g(N)
\end{aligned}
$$
이다. 또 $g(V) \subseteq g(S)$이고 $g(S)$가 닫힌집합이므로 $\overline{g(V)} \subseteq g(S)$이고, $g(V)$가 열린집합이므로 같은 (3)에 의해 $\partial g(V) = \overline{g(V)} - g(V) \subseteq g(S) - g(V) \subseteq g(N)$이다.

*(조르당 가측과 부피.)* $g(S)$와 $g(V)$는 유계이고, 두 경계는 부피가 $0$인 집합 $g(N)$의 부분집합이므로 부피가 $0$이다. 조르당 (5)에 의해 $g(S)$와 $g(V)$는 조르당 가측이다. $g(S) = g(V) \cup g(N)$이므로 연산 (6)에 의해 $\operatorname{vol}(g(S)) = \operatorname{vol}(g(V))$이다.

**2의 증명.** $f : g(S) \to \mathbb{R}$가 연속이라 하고, $x$에서의 값이 $f(g(x))\,|\det [Dg(x)]|$인 함수를 $\psi_f : S \to \mathbb{R}$로 쓴다. $\psi_f$와 (1)의 $N$은 이 증명 안의 이름이다.

*(가) 연속과 적분가능.* $g$는 연속이므로([[continuously-differentiable-map|연속미분가능한 사상]]의 (3)) $g|_S : S \to g(S)$는 연속이고([[subspace-and-continuity]]의 (2)와 (3)의 (i)), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $x$에서의 값이 $f(g(x))$인 함수 $S \to \mathbb{R}$는 연속이다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (9)를 $k = 0$으로 쓰면 $x$에서의 값이 $\det [Dg(x)]$인 함수 $U \to \mathbb{R}$는 연속이다. 이 부분에는 $Dg(x)$가 가역일 필요가 없다. $s$에서의 값이 $|s|$인 함수 $\mathbb{R} \to \mathbb{R}$는 [[triangle-inequality|삼각부등식]]의 (2)에 의해 $\bigl||s| - |t|\bigr| \le |s - t|$이므로 연속이다([[continuity-in-metric-spaces]]의 (1)에서 $\delta = \varepsilon$). 그래서 $x$에서의 값이 $|\det [Dg(x)]|$인 함수 $S \to \mathbb{R}$도 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 $\psi_f$는 연속이다. $S = \emptyset$이면 $\psi_f$와 $f$는 정의에 의해 유계이고, $S \ne \emptyset$이면 $S$와 $g(S)$는 공집합이 아닌 콤팩트 집합이므로 하이네–보렐 (4)를 $x$에서의 값이 $|\psi_f(x)|$, $|f(x)|$인 연속함수에 쓰면 $\psi_f$와 $f$는 유계이다. $S$와 $g(S)$는 조르당 가측이므로((1)) 적분 (5)에 의해 $\psi_f$는 $S$ 위에서, $f$는 $g(S)$ 위에서 리만 적분가능하다.

*(나) $V = \emptyset$인 경우.* 이때 $S = N$과 $g(S) = g(N)$은 부피가 $0$이므로 적분 (3)에 의해 두 적분은 모두 $0$이다. $S = \emptyset$인 경우는 여기에 든다. 아래에서는 $V \ne \emptyset$이라 하자.

*(다) $0$ 이상인 $f$.* $g(S)$의 모든 점 $y$에서 $0 \le f(y)$라 하자. [[absolute-value]]의 (2)에 의해 $S$의 모든 점에서 $0 \le \psi_f(x)$이다. 하이네–보렐 (4)에 의해 $f$의 최댓값 $M_1$과 $\psi_f$의 최댓값 $M_2$가 있고 둘 다 $0$ 이상이다. $\varepsilon$을 양수라 하자. 두 부등식
$$
\begin{gathered}
\int_S \psi_f \le \int_{g(S)} f + M_2\varepsilon, \\
\int_{g(S)} f \le \int_S \psi_f + M_1\varepsilon
\end{gathered}
$$
을 보인다.

*첫째 부등식.* 먼저 $V$를 안에서 채운다. $V$는 유계이므로 조르당 (1)의 (iii)에 의해 $V \subseteq Q$인 비퇴화 닫힌 상자 $Q$가 있다. $V$는 조르당 가측이므로 어림 (3)의 (ii)에 의해 $\operatorname{vol}(V) - \varepsilon < \sum_{\alpha \in \Lambda^-(\mathbf{P}, V)} \operatorname{vol}(Q_\alpha)$인 $Q$의 분할 $\mathbf{P}$가 있다. 여기서 $Q_\alpha$는 $\mathbf{P}$의 작은 상자이고 $\Lambda^-(\mathbf{P}, V)$는 $Q_\alpha \subseteq V$인 $\alpha$ 전체의 유한집합이다. $L$을 이 $\alpha$들에 대한 $Q_\alpha$의 합집합이라 하자. 어림 (2)의 (i)에 의해 $L \subseteq V$이고, 어림 (1)에 의해 $L$은 조르당 가측이며 $\operatorname{vol}(V) - \varepsilon < \operatorname{vol}(L)$이다. 상자 (3)에 의해 닫힌 상자는 콤팩트이므로 [[compact-space]]의 (6)에 의해 $L$은 콤팩트이다. $L = \emptyset$이어도 된다.

이제 변수 바꾸기 (1)과 (2)를 열린집합 $V$, 사상 $g|_V$, 집합 $L$에 쓴다. (1)의 증명에서 본 대로 $g|_V$는 연속미분가능하고 단사이며 $V$의 모든 점에서 전미분 $Dg(x)$가 가역이고, $L \subseteq V$는 콤팩트이고 조르당 가측이므로 그 정리의 가정이 모두 맞는다. 제한 $f|_{g(L)}$은 연속이므로([[subspace-and-continuity]]의 (2)) $g(L)$은 조르당 가측이고 $\int_{g(L)} f = \int_L \psi_f$이다. $g(L) \subseteq g(S)$이고 $f$는 $0$ 이상이므로 성질 (8)에 의해 $\int_{g(L)} f \le \int_{g(S)} f$이다. 한편 $L \subseteq V \subseteq S$이고 연산 (2)와 (3)에 의해 $S - L$은 조르당 가측이며
$$
\begin{aligned}
&\operatorname{vol}(S - L) = \operatorname{vol}(S) - \operatorname{vol}(L) \\
&\quad = \operatorname{vol}(V) - \operatorname{vol}(L) < \varepsilon
\end{aligned}
$$
이다. 적분 (6)에 의해 $\psi_f$는 $L$과 $S - L$ 위에서 리만 적분가능하고, 성질 (4)에 의해 $\int_S \psi_f = \int_L \psi_f + \int_{S - L} \psi_f$이다($L \cap (S - L) = \emptyset$). 성질 (2)에 의해 $\int_{S - L} \psi_f \le M_2 \operatorname{vol}(S - L) \le M_2\varepsilon$이므로
$$
\begin{aligned}
&\int_S \psi_f \le \int_L \psi_f + M_2\varepsilon \\
&\quad = \int_{g(L)} f + M_2\varepsilon \le \int_{g(S)} f + M_2\varepsilon
\end{aligned}
$$
이다.

*둘째 부등식.* 이번에는 $g(V)$를 안에서 채운다. (1)에 의해 $g(V)$는 유계이고 조르당 가측이므로, 위와 같은 방법으로 콤팩트이고 조르당 가측이며 $L' \subseteq g(V)$이고 $\operatorname{vol}(g(V)) - \varepsilon < \operatorname{vol}(L')$인 집합 $L'$을 얻는다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)를 $V$와 $g|_V$에 쓰면, 역함수 $h : g(V) \to V$를 열린집합 $g(V)$에서 $\mathbb{R}^n$으로의 사상으로 본 것은 연속미분가능하고 $g(V)$의 모든 점 $y$에서 $\det [Dh(y)] \ne 0$이다. [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)의 (iii)에 의해 가역이 아닌 선형사상의 행렬식은 $0$이므로 $Dh(y)$는 가역이다. $K = h(L')$이라 하자. 상 (1)과 (4)를 $h$와 $L'$에 쓰면 $K$는 콤팩트이고 조르당 가측이며, $K \subseteq V$이다. $h$가 $g|_V$의 역함수이므로 $g(K) = L'$이다.

첫째 부등식에서와 같이 변수 바꾸기 (1)을 $V$, $g|_V$, $K$에 쓰면 $\int_{L'} f = \int_K \psi_f$이고, $\psi_f$는 $0$ 이상이므로 성질 (8)에 의해 $\int_K \psi_f \le \int_S \psi_f$이다. $L' \subseteq g(V) \subseteq g(S)$이고 (1)에 의해 $\operatorname{vol}(g(S)) = \operatorname{vol}(g(V))$이므로, 연산 (3)에 의해 $\operatorname{vol}(g(S) - L') = \operatorname{vol}(g(V)) - \operatorname{vol}(L') < \varepsilon$이다. 성질 (4)와 (2)에 의해
$$
\begin{aligned}
&\int_{g(S)} f = \int_{L'} f + \int_{g(S) - L'} f \\
&\quad \le \int_{L'} f + M_1\varepsilon \le \int_S \psi_f + M_1\varepsilon
\end{aligned}
$$
이다.

*등식.* 두 부등식에 의해 $D = \bigl|\int_{g(S)} f - \int_S \psi_f\bigr|$는 모든 양수 $\varepsilon$에서 $D \le (M_1 + M_2)\varepsilon$을 만족한다. $M_1$, $M_2$는 $\varepsilon$에 따르지 않는다. $0 < D$이면 $\varepsilon = D\,(M_1 + M_2 + 1)^{-1}$에서 $D \le (M_1 + M_2)(M_1 + M_2 + 1)^{-1}D < D$가 되어 모순이다. 그래서 $D = 0$이고 $\int_{g(S)} f = \int_S \psi_f$이다.

*(라) 일반 연속함수.* $f : g(S) \to \mathbb{R}$가 연속이라 하자. (가)에서와 같이 $y$에서의 값이 $|f(y)|$인 함수 $|f|$는 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 $p = f + |f|$도 연속이다. [[absolute-value]]의 (6)과 (2)에 의해 $p$와 $|f|$는 $0$ 이상이다. (다)를 $p$와 $|f|$에 쓰면 $\int_{g(S)} p = \int_S \psi_p$이고 $\int_{g(S)} |f| = \int_S \psi_{|f|}$이다. $f = p - |f|$이고 $S$의 모든 점에서 $\psi_f(x) = \psi_p(x) - \psi_{|f|}(x)$이므로, 성질 (1)에 의해
$$
\begin{aligned}
\int_{g(S)} f &= \int_{g(S)} p - \int_{g(S)} |f| \\
&= \int_S \psi_p - \int_S \psi_{|f|} = \int_S \psi_f
\end{aligned}
$$
이다.

**3의 증명.** $f$를 값이 $1$인 상수함수 $g(S) \to \mathbb{R}$로 두면 $f$는 연속이고 $\psi_f(x) = |\det [Dg(x)]|$이다. 적분 (4)에 의해 $\int_{g(S)} f = \operatorname{vol}(g(S))$이므로 (2)가 (3)의 등식이다.

**4의 증명.** (i) $T$가 $a$와 $b$가 정하는 비퇴화 닫힌 상자라 하자. 모든 $k \in \{1, \dots, n\}$에서 $a_k < b_k$이다. 상자 (5)에 의해 $\operatorname{Int} T$는 모든 $k$에서 $a_k < x_k < b_k$인 $x$ 전체의 집합이고 열린집합이며 $m = \frac{1}{2}(a + b)$를 원소로 갖는다. 상자 (3)에 의해 $T$는 닫힌집합이므로 내부 (3)과 [[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (3)에 의해 $\partial T = T - \operatorname{Int} T$이고, 조르당 (4)와 (5)에 의해 $\partial T$는 부피가 $0$이다.

내부 (2)에 의해 $\overline{\operatorname{Int} T} \subseteq T$이다. 거꾸로 $x \in T$이고 $r$이 양수라 하자. $0 < s \le 1$인 실수 $s$에 대하여 $z = x + s(m - x)$의 $k$에서의 값은 $(1 - s)x_k + sm_k$이고, $a_k \le x_k \le b_k$, $a_k < m_k < b_k$, $0 \le 1 - s$, $0 < s$이므로 $a_k < z_k < b_k$이다. 그래서 $z \in \operatorname{Int} T$이다. $s$를 $1$과 $\frac{r}{2}(\lVert m - x \rVert + 1)^{-1}$ 가운데 작은 것으로 두면 $\lVert z - x \rVert = s\lVert m - x \rVert < r$이다. [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $x \in \overline{\operatorname{Int} T}$이다.

(ii) $T$는 상자 (3)에 의해 콤팩트이고 조르당 (4)에 의해 조르당 가측이다. (i)에 의해 $\operatorname{Int} T \subseteq T$는 열린집합이고 $T - \operatorname{Int} T = \partial T$는 부피가 $0$이다. 나머지 가정은 $g$에 대한 가정 그대로이므로 $S = T$, $V = \operatorname{Int} T$에 (1)–(3)을 쓸 수 있고, $S - V = \partial T$이므로 상에 관한 주장과 두 등식이 나온다. $T$가 비퇴화 닫힌 상자이므로 적분 (2)에 의해 $\int_T$는 상자 위의 적분과 같다.

마지막 등식을 보인다. $g(T)$는 닫힌집합이고 $g(\operatorname{Int} T) \subseteq g(T)$이므로 내부 (2)에 의해 $\overline{g(\operatorname{Int} T)} \subseteq g(T)$이다. 거꾸로 $x \in T$이고 $\eta$가 양수라 하자. $g$는 $x$에서 연속이므로 $\lVert z - x \rVert < \delta$인 모든 $z \in U$에서 $\lVert g(z) - g(x) \rVert < \eta$인 양수 $\delta$가 있고([[continuity-in-metric-spaces]]의 (1)), (i)과 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $\lVert z - x \rVert < \delta$인 $z \in \operatorname{Int} T$가 있다. 그래서 $g(x)$에서 거리가 $\eta$보다 작은 $g(\operatorname{Int} T)$의 점 $g(z)$가 있고, 같은 (1)에 의해 $g(x) \in \overline{g(\operatorname{Int} T)}$이다.

**5의 증명.** (i) *단조.* $u$가 연속미분가능하므로 $u$와 $u'$은 $I$ 위의 연속함수이다([[continuously-differentiable|연속미분가능한 함수]]의 (1)과 정의). 열린구간 $(a, b)$에 $u'(s) > 0$인 $s$와 $u'(t) < 0$인 $t$가 있다고 하자. $s \ne t$이고, $s$와 $t$를 끝으로 하는 닫힌구간은 $(a, b)$에 포함되므로([[interval]]의 (4)) [[intermediate-value-theorem|사잇값 정리]]의 (3)을 $u'$과 $y = 0$에 쓰면 $u'(r) = 0$인 $r \in (a, b)$가 있어 가정에 어긋난다. 그래서 $(a, b)$의 모든 $t$에서 $0 < u'(t)$이거나, $(a, b)$의 모든 $t$에서 $u'(t) < 0$이다. 앞의 경우를 보자. $a \le s < t \le b$이면 $u$를 $[s, t]$로 제한한 함수는 연속함수이고 미분가능하며 각 점의 미분계수는 $u'$의 값과 같으므로([[derivative]]의 (2)) [[mean-value-theorem|평균값 정리]]에 의해 $u(t) - u(s) = u'(r)(t - s)$인 $r \in (s, t)$가 있다. $r \in (a, b)$이므로 $u(s) < u(t)$이다. 곧 $u$는 $[a, b]$에서 순증가이다. 뒤의 경우에는 같은 식에서 $u(t) < u(s)$이므로 $u$는 $[a, b]$에서 순감소이다.

*가정의 확인.* 일치 (1)의 (i)에 의해 $U_I$는 $\mathbb{R}^1$의 열린집합이고, $[a, b] \subseteq I$이므로 $R \subseteq U_I$이다. 상자 (7)의 (i)과 $a < b$에 의해 $R$는 $ae_1$과 $be_1$이 정하는 비퇴화 닫힌 상자이고, 상자 (5)에 의해 $\operatorname{Int} R = \{te_1 : a < t < b\}$이다. $x \in U_I$에서의 값이 $u(x_1)$인 함수를 $\hat{u} : U_I \to \mathbb{R}$라 하면 $G = \hat{u}e_1$이고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (4)의 (ii)와 정의에 의해 $\hat{u}$와 $G$는 연속미분가능하다. $a < s < b$, $a < t < b$이고 $G(se_1) = G(te_1)$이면 $u(s) = u(t)$이고, $u$가 $[a, b]$에서 순단조이므로 $s = t$이다. 그래서 $G$는 $\operatorname{Int} R$에서 단사이다. $t \in I$이면 일치 (3)에 의해 $DG(te_1)e_1 = u'(t)e_1$이므로, $[DG(te_1)]$은 유일한 성분이 $u'(t)$인 $1 \times 1$ 행렬이고([[matrix-of-a-linear-map|선형사상의 행렬]]) [[determinant|행렬식]]의 (2)에 의해 $\det [DG(te_1)] = u'(t)$이다. $a < t < b$이면 이것은 $0$이 아니므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)의 (iii)에 의해 $DG(te_1)$은 가역이다. 따라서 (4)의 (ii)의 가정이 모두 맞는다.

(ii) $u$가 $[a, b]$에서 순증가인 경우를 보이고, 순감소이면 $u(a)$와 $u(b)$의 자리를 바꿔 같게 한다. $a < b$이므로 $c = u(a) < u(b) = d$이고, $t \in [a, b]$이면 $c \le u(t) \le d$이다. 거꾸로 $c \le s \le d$이면 [[intermediate-value-theorem|사잇값 정리]]의 (3)과 (2)에 의해 $u(t) = s$인 $t \in [a, b]$가 있다. $G(te_1) = u(t)e_1$이므로 $G(R) = \{se_1 : c \le s \le d\}$이다.

$\tilde{f} : [c, d] \to \mathbb{R}$가 연속함수라 하고, $x \in G(R)$에서의 값이 $\tilde{f}(x_1)$인 함수를 $f : G(R) \to \mathbb{R}$라 하자. [[continuity-agrees-with-analysis]]의 (3)에 의해 $\tilde{f}$는 거리공간의 뜻으로도 연속이고, $x$에서의 값이 $x_1$인 함수 $G(R) \to [c, d]$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 거리를 보존하므로 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $f$는 연속이다. (i)에 의해 (4)의 (ii)를 $f$에 쓸 수 있고, $\int_{G(R)} f = \int_R f(G(x))\,|\det [DG(x)]|\,dx$이다. $G(R)$와 $R$는 비퇴화 닫힌 상자이므로(상자 (7)의 (i)) 적분 (2)에 의해 두 적분은 상자 위의 적분이다. 낮은 차원 (1)의 (iv)에 의해 왼쪽은 $\int_c^d \tilde{f}$이다. $t \in [a, b]$이면 오른쪽 피적분함수의 $te_1$에서의 값은 $\tilde{f}(u(t))\,|u'(t)|$이므로, 같은 (iv)에 의해 오른쪽은 $\int_a^b \tilde{f}(u(t))\,|u'(t)|\,dt$이다.
:::

## 예시와 반례

:::example[반으로 접히는 변을 가진 직사각형]
$g(x) = (x_1^2 - x_2^2,\ 2x_1x_2)$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}^2$와 $(0, -1)$, $(1, 1)$이 정하는 닫힌 상자 $T$를 봅시다. $T$의 점은 $0 \le x_1 \le 1$, $-1 \le x_2 \le 1$인 점입니다. $g$의 성분은 좌표의 다항식이므로 $g$는 연속미분가능하고, $[Dg(x)]$의 두 행은 $(2x_1, -2x_2)$와 $(2x_2, 2x_1)$이어서 $\det [Dg(x)] = 4(x_1^2 + x_2^2)$입니다.

$T$의 왼쪽 변에서는 $g((0, y)) = (-y^2, 0) = g((0, -y))$이므로 변이 반으로 접히고, 변의 가운데 점 $(0, 0)$에서는 $Dg$가 가역이 아닙니다. 그래서 $T$에 [[change-of-variables-theorem|변수 바꾸기 정리]]를 바로 쓸 수 없습니다. $\operatorname{Int} T$에서는 $x_1 > 0$입니다. $\lVert g(x) \rVert = x_1^2 + x_2^2$이므로 $g(x)$에서 $x_1^2$이, 따라서 양수 $x_1$이 정해지고, $x_2$는 둘째 성분을 $2x_1$로 나눈 것입니다. 곧 $g$는 $\operatorname{Int} T$에서 단사이고, 거기서 $\det [Dg(x)] > 0$이므로 (4)의 (ii)를 쓸 수 있습니다. (4)의 (ii)의 부피는
$$
\begin{aligned}
&\int_0^1 \Bigl( \int_{-1}^{1} 4(s^2 + t^2)\,dt \Bigr)\,ds \\
&\quad = \int_0^1 \Bigl( 8s^2 + \frac{8}{3} \Bigr)\,ds = \frac{16}{3}
\end{aligned}
$$
입니다.

$g(T)$를 직접 구해 맞춰 봅시다. $y = g(x)$로 두면
$$
\begin{aligned}
&1 - \tfrac{1}{4}y_2^2 - y_1 \\
&\quad = (1 - x_1^2)(1 + x_2^2), \\
&y_1 + 1 - \tfrac{1}{4}y_2^2 \\
&\quad = (1 + x_1^2)(1 - x_2^2)
\end{aligned}
$$
이므로, $x_1^2 \le 1$이고 $x_2^2 \le 1$인 것은 정확히 $\tfrac{1}{4}y_2^2 - 1 \le y_1 \le 1 - \tfrac{1}{4}y_2^2$일 때입니다. 또 $\mathbb{R}^2$의 모든 점 $y$는 $x_1 \ge 0$인 어떤 $x$에서의 값 $g(x)$입니다. $\rho = \lVert y \rVert$일 때 $x_1 = \sqrt{(\rho + y_1)/2}$로 두고, $x_2$를 절댓값이 $\sqrt{(\rho - y_1)/2}$이고 부호가 $y_2$와 같은 수로 두면 됩니다. 그래서 $g(T)$는 두 포물선 사이의 영역
$$
\begin{aligned}
\{y \in \mathbb{R}^2 : {}&-2 \le y_2 \le 2, \\
&\tfrac{1}{4}y_2^2 - 1 \le y_1 \le 1 - \tfrac{1}{4}y_2^2\}
\end{aligned}
$$
이고, 두 좌표를 맞바꾸어 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (4)와 (5)를 쓰면 그 부피는 $\int_{-2}^{2} \bigl(2 - \tfrac{1}{2}t^2\bigr)\,dt = 8 - \tfrac{8}{3} = \tfrac{16}{3}$입니다. 접힌 변의 상은 이 영역 안의 선분 $\{(s, 0) : -1 \le s \le 0\}$이고, 부피가 $0$입니다.
:::

:::counterexample[안쪽에서 두 번 덮는 정사각형]
앞 예시의 $g$를 $S = \{x \in \mathbb{R}^2 : -1 \le x_1 \le 1,\ -1 \le x_2 \le 1\}$에서 봅시다. $V = \operatorname{Int} S - \{(0, 0)\}$은 열린집합이고, $S - V$는 $\partial S$에 점 하나를 더한 것이어서 부피가 $0$이며, $V$의 모든 점에서 $Dg(x)$가 가역입니다. 그러나 $g(-x) = g(x)$이므로 $g$는 $V$에서 단사가 아닙니다. $x$와 $-x$ 가운데 하나는 앞 예시의 $T$에 들므로 $g(S) = g(T)$이고 부피는 $\tfrac{16}{3}$인데,
$$
\int_S |\det [Dg(x)]|\,dx = \frac{32}{3}
$$
입니다. (3)의 등식이 깨집니다. $S$ 위의 적분은 원점이 아닌 $g(S)$의 점을 모두 두 번씩 센 셈입니다.
:::

:::counterexample[너무 작게 잡은 V]
$n = 1$이고 $te_1$에서의 값이 $t^2e_1$인 사상 $g : \mathbb{R}^1 \to \mathbb{R}^1$과 $S = \{te_1 : -1 \le t \le 1\}$, $V = \{te_1 : 0 < t < 1\}$을 봅시다. $V$는 열린집합이고 $g$는 $V$에서 단사이며 $\det [Dg(te_1)] = 2t$는 $V$에서 $0$이 아닙니다. 그러나 $S - V$는 상자 $\{te_1 : -1 \le t \le 0\}$을 포함하므로 부피가 $0$이 아닙니다. $g(S) = \{se_1 : 0 \le s \le 1\}$의 부피는 $1$이고 $\int_{-1}^{1} |2t|\,dt = 2$이므로 (3)의 등식이 성립하지 않습니다.
:::

## 확인 질문

:::check[u(t) = t³ 을 [−1, 1] 에서 볼 때 이 정리를 쓸 수 있는가?]
(5)는 쓸 수 없습니다. $u'(0) = 0$이고 $0$은 열린구간 $(-1, 1)$의 점이기 때문입니다. 그러나 (2)는 쓸 수 있습니다. $te_1$에서의 값이 $t^3e_1$인 사상과 $S = \{te_1 : -1 \le t \le 1\}$에 대하여 $V = \{te_1 : -1 < t < 1,\ t \ne 0\}$으로 두면, $V$는 열린집합이고 $S - V$는 점 세 개이므로 부피가 $0$이며, 사상은 $V$에서 단사이고 $V$의 점에서 $3t^2 \ne 0$입니다. 얻는 등식은 연속함수 $\tilde{f} : [-1, 1] \to \mathbb{R}$에 대한 $\int_{-1}^{1} \tilde{f} = \int_{-1}^{1} \tilde{f}(t^3)\,3t^2\,dt$입니다. $V$를 $S$의 내부로 정해 두지 않은 덕분입니다.
:::

:::check[한 변이 점 하나로 오그라드는 정사각형에서는 무엇이 나오는가?]
$g(x) = (x_1,\ x_1x_2)$이고 $T$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자이면, $T$의 왼쪽 변은 모두 $(0, 0)$으로 갑니다. [[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (2)에 의해 $x_1 \ne 0$인 점에서 $Dg(x)$는 가역이고 $g$는 그런 점들에서 단사이므로 (4)의 (ii)를 쓸 수 있습니다. $\det [Dg(x)] = x_1$이므로 $\operatorname{vol}(g(T)) = \int_0^1 s\,ds = \tfrac{1}{2}$입니다. $g(T)$는 꼭짓점이 $(0, 0)$, $(1, 0)$, $(1, 1)$인 삼각형이고 넓이가 맞습니다.
:::

:::check[증명의 둘째 부등식을 첫째 부등식처럼 V 를 채우는 L 로 얻을 수는 없는가?]
바로는 안 됩니다. $L$은 $V$를 부피 $\varepsilon$까지 채우지만, 그렇다고 $g(L)$이 $g(V)$를 얼마나 채우는지는 이 증명에서 아직 모릅니다. 부피의 배율을 아는 것이 바로 보이려는 등식이기 때문입니다. 그래서 상 쪽에서 $g(V)$를 채우는 $L'$을 먼저 잡고 $K = h(L')$로 끌어옵니다. $K$가 $V$를 얼마나 채우는지는 몰라도 되는데, $\int_K \psi_f \le \int_S \psi_f$만 쓰기 때문입니다. 이 부등식에 $f \ge 0$이 필요합니다.
:::
