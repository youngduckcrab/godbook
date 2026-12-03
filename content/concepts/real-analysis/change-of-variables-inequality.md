---
title: 변수 바꾸기 부등식
title_en: The Change of Variables Inequality
aliases: [변수 바꾸기의 한쪽 부등식, 치환 적분의 부등식, change of variables inequality]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "U 가 ℝⁿ 의 열린집합, g : U → ℝⁿ 이 연속미분가능, S ⊆ U 가 콤팩트 조르당 가측 집합이고 S 의 모든 점에서 Dg(x) 가 가역이라 하자. g(S) 위의 0 이상인 연속함수 f 에 대하여 ∫_{g(S)} f ≤ ∫_S f(g(x))|det[Dg(x)]| dx 이고, 특히 vol(g(S)) ≤ ∫_S |det[Dg(x)]| dx 이다. g 가 단사일 필요는 없다."
requires: [set, subset, set-operations, function, function-composition, image-and-preimage, injective-surjective-bijective, finite-set, subset-of-finite-set, proof-by-contradiction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, square-root-exists, sum-over-a-finite-set, standard-basis, linear-map, linear-maps-form-a-vector-space, matrix-of-a-linear-map, determinant, invertible-linear-maps, norm-in-inner-product-space, metric-space-examples, metric-subspace-topology, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, continuity-of-maps-into-rn, compact-space, compact-metric-space-sequences, uniformly-continuous-map, continuous-on-compact-is-uniformly-continuous, euclidean-metric-on-rn, heine-borel-in-rn, operator-norm, operator-norm-properties, total-derivative, continuously-differentiable-map, continuously-differentiable-rules, rules-for-k-times-continuously-differentiable-maps, inverse-function-theorem-examples, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, inner-and-outer-approximation-by-boxes, image-of-jordan-measurable-set, volume-under-linear-map, image-of-a-small-box]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Theorem 7.3.8 의 진술과 그 뒤 문단, trench_real_analysis.tex:35143–35163; Lemma 7.3.11, 7.3.12, 7.3.13 과 그 증명, trench_real_analysis.tex:35259–35502; Example 7.3.7, trench_real_analysis.tex:36016–36060; Theorem 7.3.7, trench_real_analysis.tex:34815–34822; Theorem 7.3.8 뒤의 극좌표 보기, trench_real_analysis.tex:35584–35630"
    checked: original
    note: "Trench 의 Lemma 7.3.13 은 G 가 콤팩트 조르당 가측 집합 S 에서 regular 이고 f 가 G(S) 위에서 연속이며 0 이상이면 Q(S) = ∫_{G(S)} f − ∫_S f(G(Y))|JG(Y)| dY ≤ 0 이라고 진술하고, 이 항목의 (2)와 같은 부등식이다. regular 는 Definition 6.3.2 의 뜻으로 S 를 품는 열린집합에서 단사이고 연속미분가능하며 JG ≠ 0 인 것이다. 증명은 M₁ = max|JG|, M₂ = max|f|, f ∘ G 의 고른 연속을 쓰고, Lemma 7.3.12 로 S 안의 내부가 서로소인 정육면체 C_1, …, C_r 를 골라 나머지 S_1 의 부피를 ε 보다 작게 하며, Lemma 7.3.11 의 V(G(C)) ≤ ∫_C |JG| 를 쓴다. Lemma 7.3.11 의 증명은 V(G(C)) = Σ V(G(C_j)) 를 쓰고 이 등식은 G 의 단사에 기댄다. 증명 안의 'f(A_j)'(tex:35396)는 f(X_j) 이어야 하고, 'f(G(Y_j))' 의 괄호(tex:35427)가 하나 어긋나며, Lemma 7.3.11 증명의 'A = G′(A_j)'(tex:35276)는 G′(Y_j) 이어야 한다. 이 항목은 다음이 다르다. 단사를 가정하지 않는다. 상자의 상을 더할 때 등식 대신 덮개 어림(조르당 가측 집합 위의 적분의 성질 (7))을 써서 부등식만 얻는다. 내부의 정육면체만 쓰는 대신 한 분할의 안쪽 상자와 바깥쪽 상자를 함께 쓰고, 바깥쪽에만 있는 상자의 부피의 합이 ε 보다 작다는 것으로 S_1 의 몫을 누른다. Dg 를 쓰는 점은 정육면체의 가운데 대신 아래 꼭짓점이다. Example 7.3.7 은 이 항목의 예시와 같은 사상 F(x, y) = (x² − y², 2xy) 를 쓰고, 이 사상이 단사가 아니어서 Theorem 7.3.15 를 쓰기 전에 고리를 네 사분면의 조각으로 나눈다고 적는다. 이 항목의 예시 '두 상자를 한 집합으로 보내는 사상' 은 같은 사상으로, 단사가 아니면 (3)의 부등식이 등호가 아닐 수 있음을 보인다. Theorem 7.3.8 뒤의 극좌표 보기(tex:35584–35630)도 G(r, 0) = G(r, 2π) 여서 G 가 S 에서 단사가 아님을 적는다. 확인 질문 'g 가 가역인 선형사상 A 에 상수 b 를 더한 사상이면 (3) 은 등호인가?' 의 등식 vol(g(S)) = |det [A]| vol(S) 는 Theorem 7.3.7(tex:34815–34822)의 V(L(S)) = |det(A)| V(S) 와 같은 내용이다."
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, Theorem 10.7.2 와 그 증명 (p.134–137), Exercise 10.7.2, 10.7.4 (p.137–138); Proposition 10.7.1 (p.134); 8.5절 Inverse and implicit function theorems, Example 8.5.4 (p.54)"
    checked: original
    note: "Lebl 의 Theorem 10.7.2 는 g 가 U 에서 단사이고 연속미분가능하며 S 위에서 J_g 가 0 이 아니고 f 가 g(S) 위에서 리만 적분가능하면 ∫_S f(g(x))|J_g(x)| dx = ∫_{g(S)} f(u) du 라고 진술한다. 증명의 앞부분(p.135–137)이 이 항목의 (2)의 부등식 ∫_{g(S)} f ≤ ∫_S f(g(x))|J_g(x)| dx 를 f ≥ 0 에 대해 보인다. 거기서 S 를 직사각형으로 줄이는 것은 Exercise 10.7.2 에, 작은 직사각형으로 나누는 것은 Exercise 10.7.4 에 기대고, 마지막 등식 Σ_j ∫_{g(R_j)} f = ∫_{g(S)} f 는 'the overlaps of the rectangles are their boundaries, which are of measure zero' 라는 문장으로 정당화하며 g 의 단사를 쓴다. 상수 M 과 δ 는 르베그 덮개 보조정리(1권 Lemma 7.4.10)로, |J_g| 의 최솟값을 갖는 점 x_j 는 작은 직사각형마다 고른다. 이 항목은 S 를 직사각형으로 줄이지 않고 S 를 품는 정육면체의 균등 분할의 안쪽·바깥쪽 상자를 쓰며, 르베그 덮개 보조정리 대신 콤팩트 거리공간 위의 고른 연속을, 최솟값을 갖는 점 대신 아래 꼭짓점과 f ∘ g 와 피적분함수의 고른 연속을 쓴다. 단사를 쓰지 않으므로 부등식만 얻는다. 예시 '두 상자를 한 집합으로 보내는 사상' 의 사상은 8.5절 Example 8.5.4 (p.54)의 f(x, y) = (x² − y², 2xy) 와 같고, Lebl 은 이 사상의 도함수가 어디서나 가역이지만 '2-to-1 globally' 이며 (x, y) 를 (−x, −y) 로 바꾸면 다른 해가 나온다고 적는다. 이 예시의 g(−x) = g(x) 가 그것이다. 확인 질문 'g 가 가역인 선형사상 A 에 상수 b 를 더한 사상이면 (3) 은 등호인가?' 의 등식은 직사각형에서는 Proposition 10.7.1 (p.134)이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(변수 바꾸기 부등식의 증명 단계 1–8 을 지휘자가 통독 — C₁ 과 (1 + u)ⁿ ≤ 1 + (2ⁿ − 1)u 의 연결, 덮개 어림, ε 의 귀류). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $\mathbb{R}$에는 보통 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 콤팩트 부분집합은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에서와 같이 [[compact-space]]의 것이다. 연속미분가능과 전미분 $Dg(x)$는 [[continuously-differentiable-map|연속미분가능한 사상]]과 [[total-derivative|전미분]]의 것이고, 가역은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이며, $[Dg(x)]$와 $\det$는 [[matrix-of-a-linear-map|선형사상의 행렬]]과 [[determinant|행렬식]]의 것이다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, "$S$ 위에서 리만 적분가능"과 $\int_S$, 적분 변수를 밝힌 $\int_S h(x)\,dx$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 상 $g(S)$는 [[image-and-preimage]]의 것이다.

$U$가 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$이 연속미분가능하며, $S \subseteq U$가 $\mathbb{R}^n$의 콤팩트 부분집합이고 조르당 가측이며, $S$의 모든 점 $x$에서 $Dg(x)$가 가역이라 하자. $g$는 단사가 아니어도 된다.

1. (두 적분이 있다) $g(S)$는 $\mathbb{R}^n$의 콤팩트 부분집합이고 조르당 가측이다. $f : g(S) \to \mathbb{R}$가 연속이면 $f$는 $g(S)$ 위에서 리만 적분가능하고, $x$에서의 값이 $f(g(x))\,|\det [Dg(x)]|$인 함수 $S \to \mathbb{R}$는 연속이며 $S$ 위에서 리만 적분가능하다. 특히 $x$에서의 값이 $|\det [Dg(x)]|$인 함수 $S \to \mathbb{R}$는 연속이고 $S$ 위에서 리만 적분가능하다.
2. (부등식) $f : g(S) \to \mathbb{R}$가 연속이고 $g(S)$의 모든 점 $y$에서 $0 \le f(y)$이면
   $$
   \begin{aligned}
   &\int_{g(S)} f \\
   &\quad \le \int_S f(g(x))\,|\det [Dg(x)]|\,dx
   \end{aligned}
   $$
   이다.
3. (부피) 다음이 성립한다.
   $$
   \operatorname{vol}(g(S)) \le \int_S |\det [Dg(x)]|\,dx
   $$
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the euclidean metric, its subsets the subspace metric, and $\mathbb{R}$ the standard metric; continuity, open sets, compact subsets, continuous differentiability, $Dg(x)$, invertibility, $[Dg(x)]$, $\det$, Jordan measurability, $\operatorname{vol}$, integrability on $S$, $\int_S$ and the image $g(S)$ are as in the corresponding entries.

Let $U$ be an open subset of $\mathbb{R}^n$, let $g : U \to \mathbb{R}^n$ be continuously differentiable, let $S \subseteq U$ be a compact Jordan measurable subset of $\mathbb{R}^n$, and suppose $Dg(x)$ is invertible at every point $x$ of $S$. The map $g$ need not be injective.

1. (Both integrals exist) $g(S)$ is a compact Jordan measurable subset of $\mathbb{R}^n$. If $f : g(S) \to \mathbb{R}$ is continuous, then $f$ is Riemann integrable on $g(S)$, and the function $S \to \mathbb{R}$ with value $f(g(x))\,|\det [Dg(x)]|$ at $x$ is continuous and Riemann integrable on $S$. In particular, the function $S \to \mathbb{R}$ with value $|\det [Dg(x)]|$ at $x$ is continuous and Riemann integrable on $S$.
2. (The inequality) If $f : g(S) \to \mathbb{R}$ is continuous and $0 \le f(y)$ for every point $y$ of $g(S)$, then $\int_{g(S)} f \le \int_S f(g(x))\,|\det [Dg(x)]|\,dx$.
3. (Volume) $\operatorname{vol}(g(S)) \le \int_S |\det [Dg(x)]|\,dx$.
:::

## 직관

$S$를 아주 작은 정육면체들로 잘게 나눴다고 합시다. 정육면체 하나 $R_\alpha$ 위에서 $g$는 $w$에서의 값이 $Dg(c_\alpha)w + (\text{상수})$인 아핀 사상과 거의 같으므로, [[image-of-a-small-box|작은 상자의 상의 부피]]에 의해 $g(R_\alpha)$의 부피는 $|\det [Dg(c_\alpha)]| \operatorname{vol}(R_\alpha)$에 $1$에 가까운 배율을 곱한 것 이하입니다. 또 $R_\alpha$가 작으면 $g(R_\alpha)$ 위에서 $f$는 거의 $f(g(c_\alpha))$입니다. 그래서 $g(S)$ 위의 적분은 많아야 $f(g(c_\alpha)) \operatorname{vol}(g(R_\alpha))$들의 합쯤이고, 이 합은 많아야 $f(g(c_\alpha))\,|\det [Dg(c_\alpha)]| \operatorname{vol}(R_\alpha)$들의 합쯤입니다. 뒤의 합은 $S$ 위의 피적분함수 $f(g(x))\,|\det [Dg(x)]|$의 다르부 합에 가깝습니다.

왼쪽이 "$\le$"인 데는 까닭이 있습니다. 조각들의 상 $g(R_\alpha)$는 $g(S)$를 덮지만 서로 겹칠 수 있습니다. 덮개 위에서 적분을 위로 어림하는 것은 늘 되지만, 겹침이 없다고 말하려면 $g$가 단사여야 합니다. 아래 예시 '두 상자를 한 집합으로 보내는 사상'에서 $g$는 두 상자를 같은 집합으로 보내고, 그래서 (3)의 오른쪽이 왼쪽보다 4 이상 큽니다. $f \ge 0$이라는 가정은 증명에서 덮개 어림의 상수 $\kappa_\alpha$와 다르부 하합의 항 $m_\alpha$가 $0$ 이상이라는 데 쓰입니다. 겹치는 곳에서 $f$를 여러 번 세면 $f \ge 0$일 때는 값이 커지기만 하지만, 음수이면 작아질 수 있습니다. 반례 '단사가 아닌 사상에서 값이 −1 인 함수'가 그 경우입니다.

## 증명

:::idea
$S$를 품는 정육면체를 충분히 잘게 균등 분할합니다. $S$와 만나는 작은 상자 $R_\alpha$마다 [[image-of-a-small-box|작은 상자의 상의 부피]]를 아래 꼭짓점 $c_\alpha$와 $A = Dg(c_\alpha)$로 쓰고, $g(R_\alpha)$들의 덮개 위에서 $\int_{g(S)} f$를 위로 어림합니다. $S$ 안에 통째로 드는 상자에서는 $f(g(c_\alpha))$와 피적분함수의 다르부 하합을, $S$의 경계에 걸친 상자에서는 그 부피의 합이 작다는 것을 씁니다. 그러면 모든 작은 $\varepsilon > 0$에서 $\int_{g(S)} f \le (1 + C_1\varepsilon)\bigl(\int_S \psi + C\varepsilon\bigr)$가 되고, $\varepsilon$을 작게 하면 됩니다.
:::

:::hint
상수(전미분의 역의 노름의 최댓값, 야코비 행렬식의 절댓값의 최댓값, $f$의 최댓값)는 $S$를 조금 넓힌 콤팩트 집합 $K_1 \subseteq \{x \in U : Dg(x) \text{가 가역}\}$ 위에서 잡습니다. 작은 상자들이 $S$ 밖으로 조금 나가기 때문입니다.
:::

:::hint
덮개 어림에 쓰는 상수는 $S$ 안의 상자에서는 $f(g(c_\alpha)) + \varepsilon$, 경계에 걸친 상자에서는 $f$의 최댓값입니다. 경계에 걸친 상자의 꼭짓점은 $S$ 밖에 있을 수 있어서 $f(g(c_\alpha))$가 정의되지 않을 수 있습니다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "분할 ($n$)"은 [[partition-of-a-box]], "다르부 ($n$)"은 [[darboux-sums-on-a-box]], "조르당 ($n$)"은 [[jordan-measurable-set]], "끼우기 ($n$)"은 [[inner-and-outer-approximation-by-boxes]], "적분 ($n$)"은 [[integral-over-a-jordan-measurable-set]], "성질 ($n$)"은 [[properties-of-integral-over-jordan-sets]], "합 ($n$)"은 [[sum-over-a-finite-set]], "상 ($n$)"은 [[image-of-jordan-measurable-set]], "작은 상자 ($n$)"은 [[image-of-a-small-box]], "하이네–보렐 ($n$)"은 [[heine-borel-in-rn]], "가역 ($n$)"은 [[invertible-linear-maps]], "노름 성질 ($n$)"은 [[operator-norm-properties]], "제한 ($n$)"은 [[subspace-and-continuity]], "ℝᵐ 값 ($n$)"은 [[continuity-of-maps-into-rn]]의 번호이다. 부분공간 거리의 거리위상은 [[metric-subspace-topology]]의 (1)에 의해 부분공간 위상이므로, 제한 ($n$)을 부분공간 거리를 준 집합에 쓴다. $f$가 주어지면 $x \in S$에서의 값이 $f(g(x))\,|\det [Dg(x)]|$인 함수 $S \to \mathbb{R}$를 이 증명에서 $\psi$로 쓴다.

**1의 증명.** 상 (1)에 의해 $g(S)$는 콤팩트 부분집합이고, 상 (4)에 의해 조르당 가측이다.

*(가) 야코비 행렬식.* [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (9)에 의해 $x$에서의 값이 $\det [Dg(x)]$인 함수 $\Delta : U \to \mathbb{R}$는 연속이다. $p \in U$와 양수 $\varepsilon$에 대하여 $d(x, p) < \delta$인 모든 $x \in U$에서 $|\Delta(x) - \Delta(p)| < \varepsilon$인 양수 $\delta$가 있고([[continuity-in-metric-spaces]]의 (1)), [[triangle-inequality|삼각부등식]]의 (2)에 의해 그런 $x$에서 $\bigl||\Delta(x)| - |\Delta(p)|\bigr| < \varepsilon$이다. 그래서 $x$에서의 값이 $|\det [Dg(x)]|$인 함수 $U \to \mathbb{R}$는 연속이고, 제한 (2)에 의해 그 $S$로의 제한도 연속이다.

*(나) $f \circ g$.* $g$는 [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 연속이고, 제한 (2)에 의해 $g|_S$도 연속이다. $g|_S$의 값은 모두 $g(S)$에 들므로 제한 (3)의 (i)에 의해 $g|_S$를 $S$에서 $g(S)$로의 함수로 본 것도 연속이다. $f : g(S) \to \mathbb{R}$가 연속이면 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $x$에서의 값이 $f(g(x))$인 함수 $S \to \mathbb{R}$는 연속이고, ℝᵐ 값 (2)를 거리공간 $S$에 쓰면 (가)와의 곱 $\psi$도 연속이다.

*(다) 적분가능성.* $g(S) = \emptyset$이면 $f$는 유계이다(모든 점에서 $|f(y)| \le 0$). $g(S) \ne \emptyset$이면 하이네–보렐 (4)에 의해 $f$가 최댓값과 최솟값을 갖는 점이 있으므로 $f$는 유계이다. 어느 쪽이든 적분 (5)에 의해 $f$는 $g(S)$ 위에서 리만 적분가능하다. 같은 논법으로 $\psi$는 $S$ 위에서 유계이고 적분 (5)에 의해 $S$ 위에서 리만 적분가능하다. 끝 문장은 값이 $1$인 상수함수 $g(S) \to \mathbb{R}$(ℝᵐ 값 (2)에 의해 연속)를 $f$로 둔 경우이다.

**2의 증명.** $J = \int_{g(S)} f$, $I = \int_S \psi$로 두자. $f \ge 0$이므로 $\psi \ge 0$이고([[absolute-value]]의 (2)), 성질 (2)에 의해 $0 \le I$이다.

$S = \emptyset$이면 $g(S) = \emptyset$이고, 조르당 (3)에 의해 $\emptyset$은 부피가 $0$이므로 적분 (3)에 의해 $J = 0 = I$이다. 이제 $S \ne \emptyset$이라 하자.

*단계 1: 상자 $R$와 콤팩트 집합 $K_1$.* 상 (2)에 의해 $U' = \{x \in U : Dg(x) \text{가 가역이다}\}$는 열린집합이고, 가정에 의해 $S \subseteq U'$이다. 끼우기 (4)의 (i)을 $K = S$와 열린집합 $U'$에 쓰면 그 항목의 $K_\rho$가 $U'$에 포함되는 양수 $\rho_0$이 있다. 이 $K_{\rho_0}$을 $K_1$이라 하면 $K_1$은 콤팩트이고 $S \subseteq K_1 \subseteq U'$이다. 조르당 (1)의 (ii)에 의해 $S$는 유계이고, 조르당 (1)의 (iii)에 의해 $S$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r_0$인 실수 $r_0 > 0$이 있으며, 모든 자리의 값이 $-(r_0 + 1)$인 점과 $r_0 + 1$인 점이 정하는 닫힌 상자 $R$는 비퇴화이고 $S \subseteq R$이다. 상자 (6)에 의해 $R$의 모든 변의 길이는 $2(r_0 + 1)$이다.

*단계 2: 상수.*
- (가) $g$가 연속미분가능하므로 $Dg : U \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연속이고, 제한 (2)에 의해 그 $U'$로의 제한도 연속이다. $U'$의 모든 점에서 $Dg(x)$가 가역이므로 가역 (6)에 의해 $x$에서의 값이 $Dg(x)^{-1}$인 함수 $U' \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연속이고, 노름 성질 (5)의 (ii)에 의해 $x$에서의 값이 $\lVert Dg(x)^{-1} \rVert_{\mathrm{op}}$인 함수 $U' \to \mathbb{R}$도 연속이다. 이것을 $K_1$로 제한하고(제한 (2)) 하이네–보렐 (4)를 쓰면, 이 함수가 $K_1$에서 최댓값 $\beta$를 갖는다. 가역 (2)에 의해 $0 < \beta$이고, 모든 $x \in K_1$에서 $\lVert Dg(x)^{-1} \rVert_{\mathrm{op}} \le \beta$이다.
- (나) 1의 증명 (가)의 함수 $|\Delta|$를 $K_1$로 제한하고 하이네–보렐 (4)를 쓰면 최댓값 $M_1$이 있다. $0 \le M_1$이고 모든 $x \in K_1$에서 $|\det [Dg(x)]| \le M_1$이다.
- (다) $g(S)$는 공집합이 아닌 콤팩트 부분집합이므로 하이네–보렐 (4)에 의해 $f$의 최댓값 $M_2$가 있다. $f \ge 0$이므로 $0 \le M_2$이다.

$C_1 = 2^{n+1}\sqrt{n}\,\beta$, $C = \operatorname{vol}(R)(1 + M_1) + M_1 M_2$, $\varepsilon_0 = (2\sqrt{n}\,\beta)^{-1}$으로 두자. 셋 다 $0$ 이상이고 $\varepsilon_0$은 양수이다. 단계 3–7에서 $0 < \varepsilon \le \varepsilon_0$인 실수 $\varepsilon$을 고정하고
$$
J \le (1 + C_1\varepsilon)(I + C\varepsilon) \qquad (\ast)
$$
를 보인다.

*단계 3: 고른 연속.* [[compact-metric-space-sequences|콤팩트 거리공간의 수열에 관한 정리]]의 (3)에 의해 부분공간 거리를 준 $K_1$과 $S$는 콤팩트 거리공간이다. $Dg$의 $K_1$로의 제한은 연속이므로(제한 (2)) [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 고르게 연속이고, $L(\mathbb{R}^n, \mathbb{R}^n)$의 거리는 노름 성질 (4)의 $d_{\mathrm{op}}$이다. 같은 정리에 의해 1의 증명 (나)의 두 연속함수, 곧 $x$에서의 값이 $f(g(x))$인 함수와 $\psi$도 $S$ 위에서 고르게 연속이다. [[uniformly-continuous-map|고르게 연속인 사상]]의 정의에 의해 양수 $\delta_1$, $\delta_2$, $\delta_3$이 있어
- $x, y \in K_1$이고 $\lVert x - y \rVert < \delta_1$이면 $\lVert Dg(x) - Dg(y) \rVert_{\mathrm{op}} < \varepsilon$,
- $x, y \in S$이고 $\lVert x - y \rVert < \delta_2$이면 $|f(g(x)) - f(g(y))| < \varepsilon$,
- $x, y \in S$이고 $\lVert x - y \rVert < \delta_3$이면 $|\psi(x) - \psi(y)| < \varepsilon$

이다. $\delta$를 세 수의 최솟값으로 두면 $\delta$는 양수이다.

*단계 4: 분할.* 끼우기 (4)의 (iii)을 $\rho = \rho_0$과 $R$에 쓰면 자연수 $N_1$이 있어 $N_1 \le m$인 모든 $m$에서 $R$의 $m$등분 균등 분할이 $\sqrt{n}\,\operatorname{mesh} \mathbf{P} \le \rho_0$을 만족한다. 분할 (7)에 의해 자연수 $N_2$가 있어 $N_2 \le m$인 모든 $m$에서 $m$등분 균등 분할의 모든 작은 상자의 모든 변의 길이가 $\delta/\sqrt{n}$보다 작다. 끼우기 (3)의 (ii)에 의해 자연수 $N_3$이 있어 $N_3 \le m$인 모든 $m$에서 $m$등분 균등 분할이 그 항목의 ($\ast$)를 이 $\varepsilon$으로 만족한다. $m = N_1 + N_2 + N_3$으로 두고 $\mathbf{P}$를 $R$의 $m$등분 균등 분할이라 하자. $\Lambda^- = \Lambda^-(\mathbf{P}, S)$, $\Lambda^+ = \Lambda^+(\mathbf{P}, S)$로 줄여 쓴다. 그러면 다음이 성립한다.
- (가) 분할 (7)에 의해 모든 작은 상자 $R_\alpha$의 모든 변의 길이는 $\tau = 2(r_0 + 1)/m$이고, $\tau < \delta/\sqrt{n}$이므로 $\sqrt{n}\,\tau < \delta$이다.
- (나) 끼우기 (4)의 (ii)에 의해 모든 $\alpha \in \Lambda^+$에서 $R_\alpha \subseteq K_1$이다.
- (다) 끼우기 (2)의 (i)에 의해 $\Lambda^- \subseteq \Lambda^+$이고 $S \subseteq \bigcup_{\alpha \in \Lambda^+} R_\alpha$이다. 끼우기 (3)의 ($\ast$)의 첫 부등식에 의해 $\sum_{\alpha \in \Lambda^+ - \Lambda^-} \operatorname{vol}(R_\alpha) < \varepsilon$이다.

$\alpha \in \Lambda(\mathbf{P})$마다 $k$에서의 값이 $t_{k,\alpha(k)-1}$인 점(아래 꼭짓점)을 $c_\alpha$라 하면 상자 (1)에 의해 $c_\alpha \in R_\alpha$이고, 상자 (4)와 (가)에 의해 $R_\alpha$의 모든 점 $x$에서 $\lVert x - c_\alpha \rVert \le \sqrt{n}\,\tau < \delta$이다. $\alpha \in \Lambda^-$이면 $R_\alpha \subseteq S$이므로 $c_\alpha \in S$이다.

*단계 5: 작은 상자의 상.* $\alpha \in \Lambda^+$라 하자. (나)에 의해 $R_\alpha \subseteq K_1 \subseteq U' \subseteq U$이므로 $R_\alpha$의 모든 점에서 $Dg(x)$는 가역이고, $A = Dg(c_\alpha)$는 가역이며 $\lVert A^{-1} \rVert_{\mathrm{op}} \le \beta$이다. $x \in R_\alpha$이면 $x, c_\alpha \in K_1$이고 $\lVert x - c_\alpha \rVert < \delta \le \delta_1$이므로 $\lVert Dg(x) - A \rVert_{\mathrm{op}} < \varepsilon$이고, 작은 상자 (4)에 의해
$$
\begin{aligned}
&\lVert A^{-1} \circ Dg(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \\
&\quad \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert Dg(x) - A \rVert_{\mathrm{op}} \le \beta\varepsilon
\end{aligned}
$$
이다. $\eta = \beta\varepsilon$으로 두면 $0 \le \eta$이고 $2\sqrt{n}\,\eta \le 2\sqrt{n}\,\beta\varepsilon_0 = 1$이다. $R_\alpha$는 모든 변의 길이가 $\tau$인 닫힌 상자이므로, 작은 상자 (2)와 (3)의 (ii)를 $Q = R_\alpha$, $s = t = \tau$, $c = c_\alpha$로 쓰면 $g(R_\alpha)$는 조르당 가측이고
$$
\begin{aligned}
&\operatorname{vol}(g(R_\alpha)) \\
&\quad \le (1 + C_1\varepsilon)\,d_\alpha \operatorname{vol}(R_\alpha)
\end{aligned}
$$
이다. 여기서 $d_\alpha = |\det [Dg(c_\alpha)]|$이고, $c_\alpha \in K_1$이므로 $0 \le d_\alpha \le M_1$이다.

*단계 6: 덮개 어림.* $\alpha \in \Lambda^+$마다, $\alpha \in \Lambda^-$이면 $\kappa_\alpha = f(g(c_\alpha)) + \varepsilon$, $\alpha \in \Lambda^+ - \Lambda^-$이면 $\kappa_\alpha = M_2$로 두자. 모두 $0$ 이상이다. $y \in g(S) \cap g(R_\alpha)$이면 $f(y) \le \kappa_\alpha$이다. 실제로 $y = g(x)$인 $x \in R_\alpha$가 있고, $\alpha \in \Lambda^-$이면 $x$와 $c_\alpha$가 모두 $S$에 들고 $\lVert x - c_\alpha \rVert < \delta \le \delta_2$이므로 $f(y) = f(g(x)) < f(g(c_\alpha)) + \varepsilon$이며, 그 밖의 경우에는 $y \in g(S)$이므로 $f(y) \le M_2$이다.

$S$의 한 점은 (다)에 의해 어떤 $R_\alpha$($\alpha \in \Lambda^+$)에 들므로 $\Lambda^+ \ne \emptyset$이다. 분할 (1)과 [[subset-of-finite-set]]에 의해 $\Lambda^+$는 유한집합이다. $N = |\Lambda^+|$로 두고 전단사 $h : \{1, \dots, N\} \to \Lambda^+$를 하나 잡자. $T_j = g(R_{h(j)})$로 두면 모든 $T_j$는 조르당 가측이고(단계 5), (다)에 의해 $g(S) \subseteq T_1 \cup \dots \cup T_N$이다. 성질 (7)을 $T = g(S)$, $c_j = \kappa_{h(j)}$에 쓰고 합의 정의(나열 $h$에 대한 합)를 쓰면
$$
\begin{aligned}
J &\le \sum_{j=1}^{N} \kappa_{h(j)} \operatorname{vol}(T_j) \\
&= \sum_{\alpha \in \Lambda^+} \kappa_\alpha \operatorname{vol}(g(R_\alpha))
\end{aligned}
$$
이다. $\kappa_\alpha \ge 0$이므로 단계 5와 합 (4)의 (i), (ii)에 의해
$$
J \le (1 + C_1\varepsilon) \sum_{\alpha \in \Lambda^+} \kappa_\alpha d_\alpha \operatorname{vol}(R_\alpha)
$$
이다.

*단계 7: 합의 어림.* 합 (5)의 (ii)로 $\Lambda^+$ 위의 합을 $\Lambda^-$ 위의 합과 $\Lambda^+ - \Lambda^-$ 위의 합으로 나눈다. 분할 (2)에 의해 모든 $\operatorname{vol}(R_\alpha)$는 양수이고, 합 (5)의 (iii)과 분할 (4)에 의해 $\sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha) \le \operatorname{vol}(R)$이다.
- (가) $\alpha \in \Lambda^-$이면 $c_\alpha \in S$이므로 $\kappa_\alpha d_\alpha = \psi(c_\alpha) + \varepsilon d_\alpha$이고, 합 (4)에 의해
  $$
  \begin{aligned}
  &\sum_{\alpha \in \Lambda^-} \kappa_\alpha d_\alpha \operatorname{vol}(R_\alpha) \\
  &\quad \le \sum_{\alpha \in \Lambda^-} \psi(c_\alpha) \operatorname{vol}(R_\alpha) \\
  &\qquad + \varepsilon M_1 \operatorname{vol}(R)
  \end{aligned}
  $$
  이다.
- (나) 단계 4 (다)에 의해
  $$
  \begin{aligned}
  &\sum_{\alpha \in \Lambda^+ - \Lambda^-} M_2 d_\alpha \operatorname{vol}(R_\alpha) \\
  &\quad \le M_1 M_2 \varepsilon
  \end{aligned}
  $$
  이다.
- (다) $\psi$를 $0$으로 늘인 함수의 $R$로의 제한을 $\tilde{\psi}$라 하자. 적분 (1)에 의해 $\tilde{\psi}$는 유계이고 $R$에서 리만 적분가능하며 $\int_R \tilde{\psi} = I$이다. $\alpha \in \Lambda(\mathbf{P})$마다 $m_\alpha = \inf \tilde{\psi}(R_\alpha)$로 두자. $\tilde{\psi} \ge 0$이므로 다르부 (1)의 (ii)에 의해 $0 \le m_\alpha$이다. $\alpha \in \Lambda^-$이면 $R_\alpha \subseteq S$이고, $R_\alpha$의 모든 점 $x$에서 $\lVert x - c_\alpha \rVert < \delta \le \delta_3$이므로 $\tilde{\psi}(x) = \psi(x) > \psi(c_\alpha) - \varepsilon$이다. 다르부 (1)의 (ii)에 의해 $\psi(c_\alpha) - \varepsilon \le m_\alpha$이다. 그래서 합 (4)와 (5)의 (iii), [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (2)에 의해
  $$
  \begin{aligned}
  &\sum_{\alpha \in \Lambda^-} \psi(c_\alpha) \operatorname{vol}(R_\alpha) \\
  &\quad \le \sum_{\alpha \in \Lambda^-} m_\alpha \operatorname{vol}(R_\alpha) \\
  &\qquad + \varepsilon \operatorname{vol}(R) \\
  &\quad \le L(\mathbf{P}, \tilde{\psi}) + \varepsilon \operatorname{vol}(R) \\
  &\quad \le I + \varepsilon \operatorname{vol}(R)
  \end{aligned}
  $$
  이다.

(가)–(다)를 모으면 $\sum_{\alpha \in \Lambda^+} \kappa_\alpha d_\alpha \operatorname{vol}(R_\alpha) \le I + \varepsilon\operatorname{vol}(R) + \varepsilon M_1 \operatorname{vol}(R) + \varepsilon M_1 M_2 = I + C\varepsilon$이고, 단계 6의 부등식과 $0 \le 1 + C_1\varepsilon$에 의해 ($\ast$)가 성립한다.

*단계 8: $\varepsilon$을 작게.* $D = C_1 I + C + C_1 C \varepsilon_0$으로 두면 $0 \le D$이다. $0 < \varepsilon \le \varepsilon_0$이면
$$
\begin{aligned}
&(1 + C_1\varepsilon)(I + C\varepsilon) \\
&\quad = I + \varepsilon(C_1 I + C + C_1 C \varepsilon) \\
&\quad \le I + D\varepsilon
\end{aligned}
$$
이므로 ($\ast$)에 의해 $J \le I + D\varepsilon$이다. $I < J$라고 가정하자. $\varepsilon = \min\{\varepsilon_0,\ (J - I)/(D + 1)\}$은 양수이고([[absolute-value]]의 (10)) $\varepsilon \le \varepsilon_0$이며, $D\varepsilon \le D(J - I)/(D + 1) < J - I$이다. 그러면 $J \le I + D\varepsilon < J$가 되어 모순이다([[proof-by-contradiction]]). 따라서 $J \le I$이다.

**3의 증명.** 값이 $1$인 상수함수 $g(S) \to \mathbb{R}$는 연속이고(ℝᵐ 값 (2)) $0$ 이상이다. 적분 (4)에 의해 그 $g(S)$ 위의 적분은 $\operatorname{vol}(g(S))$이고, 그때 $\psi(x) = |\det [Dg(x)]|$이므로 (2)가 (3)이다.
:::

## 예시와 반례

:::example[두 상자를 한 집합으로 보내는 사상]
[[inverse-function-theorem-examples|역함수 정리의 예]]의 (3)의 $U = \mathbb{R}^2 - \{0_{\mathbb{R}^2}\}$와 $g(x) = (x_1^2 - x_2^2,\ 2x_1 x_2)$를 봅시다. 그 (3)의 (i)에 의해 $U$는 열린집합, $g$는 연속미분가능하고, 모든 $x \in U$에서 $Dg(x)$는 가역이며 $Dg(x)h = (2x_1 h_1 - 2x_2 h_2,\ 2x_2 h_1 + 2x_1 h_2)$입니다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 $j$번째 열은 $Dg(x)e_j$이므로 $[Dg(x)]$의 첫째 열은 $(2x_1, 2x_2)$, 둘째 열은 $(-2x_2, 2x_1)$이고, [[determinant|행렬식]]의 $2 \times 2$ 공식으로
$$
\det [Dg(x)] = 4x_1^2 + 4x_2^2
$$
입니다.

$Q$를 $(1, 0)$과 $(2, 1)$이 정하는 닫힌 상자, $Q'$을 $(-2, -1)$과 $(-1, 0)$이 정하는 닫힌 상자라 하고 $S = Q \cup Q'$으로 둡시다. $Q'$은 $Q$의 점의 부호를 바꾼 점 전체, 곧 $\{-x : x \in Q\}$입니다. $Q$의 점은 $1 \le x_1$, $Q'$의 점은 $x_1 \le -1$이므로 $Q \cap Q' = \emptyset$이고 $S \subseteq U$입니다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)과 [[compact-space]]의 (6)에 의해 $S$는 콤팩트이고, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)와 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측입니다.

그 (3)의 (iii)에 의해 $g(-x) = g(x)$이므로 $g(Q') = g(Q)$이고 $g(S) = g(Q)$입니다. (3)을 $Q$에 쓰면
$$
\begin{aligned}
\operatorname{vol}(g(S)) &= \operatorname{vol}(g(Q)) \\
&\le \int_Q |\det [Dg(x)]|\,dx
\end{aligned}
$$
입니다. 한편 $Q'$의 점에서 $x_1^2 \ge 1$이므로 $|\det [Dg(x)]| \ge 4$이고, [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)에 의해 $\int_{Q'} |\det [Dg(x)]|\,dx \ge 4\operatorname{vol}(Q') = 4$입니다. (1)을 $Q$와 $Q'$에 쓰면 $|\det [Dg(x)]|$는 두 상자 위에서 리만 적분가능하고, $Q \cap Q' = \emptyset$은 부피가 $0$이므로 같은 항목의 (4)에 의해
$$
\begin{aligned}
&\int_S |\det [Dg(x)]|\,dx \\
&\quad = \int_Q |\det [Dg(x)]|\,dx \\
&\qquad + \int_{Q'} |\det [Dg(x)]|\,dx
\end{aligned}
$$
이고, 따라서 $\operatorname{vol}(g(S)) \le \int_S |\det [Dg(x)]|\,dx - 4$입니다. 이 $g$와 $S$에서 (3)의 부등식은 등호가 아니고, 두 쪽의 차가 $4$ 이상입니다. $g$가 $Q$와 $Q'$을 같은 집합으로 포개어 보내므로, 오른쪽은 $g(S)$의 부피를 두 번 세는 셈입니다.
:::

:::counterexample[단사가 아닌 사상에서 값이 −1 인 함수]
위의 예시의 $g$와 $S$에서 $f$를 값이 $-1$인 상수함수 $g(S) \to \mathbb{R}$로 둡시다. $f$는 연속이지만 $0$ 이상이 아닙니다. [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)와 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)에 의해
$$
\begin{aligned}
\int_{g(S)} f &= -\operatorname{vol}(g(S)) \\
&\ge -\int_S |\det [Dg(x)]|\,dx + 4 \\
&> \int_S f(g(x))\,|\det [Dg(x)]|\,dx
\end{aligned}
$$
입니다. 가운데 부등식은 위의 예시의 마지막 어림이고, 마지막 적분은 $-\int_S |\det [Dg(x)]|\,dx$입니다. 그래서 가정 "$0 \le f$"를 빼면 이 $f$에서 (2)의 부등식은 성립하지 않습니다.
:::

## 확인 질문

:::check[g 가 가역인 선형사상 A 에 상수 b 를 더한 사상이면 (3) 은 등호인가?]
등호입니다. $g(x) = Ax + b$이면 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)에 의해 모든 $x$에서 $Dg(x) = A$이고, $A$가 가역이므로 가정이 맞습니다. [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $\operatorname{vol}(g(S)) = |\det [A]| \operatorname{vol}(S)$이고, [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 오른쪽 $\int_S |\det [A]|\,dx$도 $|\det [A]| \operatorname{vol}(S)$입니다.
:::

:::check[S 의 모든 점에서 Dg(x) 가 가역이라는 가정은 증명의 어디에 쓰이는가?]
세 곳입니다. (1)에서 $g(S)$가 조르당 가측이라는 것([[image-of-jordan-measurable-set|전미분이 가역인 사상과 조르당 가측 집합]]의 (4))에, 단계 1에서 $S$를 열린집합 $U' = \{x : Dg(x) \text{가 가역}\}$에 넣어 $K_1 \subseteq U'$을 잡는 데, 단계 5에서 $A = Dg(c_\alpha)$가 가역이고 $g(R_\alpha)$가 조르당 가측이라는 데 씁니다. 단계 2 (가)의 상수 $\beta$도 $K_1$의 모든 점에서 $Dg(x)$가 가역이어야 정해집니다.
:::
