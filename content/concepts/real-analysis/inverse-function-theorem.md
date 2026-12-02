---
title: 다변수 역함수 정리
title_en: Inverse Function Theorem (Several Variables)
aliases: [ℝⁿ 의 역함수 정리, 다변수 함수의 역함수 정리, 국소 역함수, inverse function theorem in several variables, local inverse]
kind: theorem
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "ℝⁿ 의 열린집합 위의 연속미분가능한 사상 f 의 전미분이 점 p 에서 가역이면, p 를 품는 열린집합 V 와 열린집합 W = f(V) 가 있어 f 가 V 위에서 단사이고, 그 역 g : W → V 는 연속미분가능하며 Dg(y) = Df(g(y))⁻¹ 이다. V 는 p 를 품는 어느 열린집합 안에도 잡을 수 있고, g 는 립시츠이다. 거꾸로 국소 역이 f(p) 에서 미분가능하면 Df(p) 는 가역이어야 한다."
requires: [function, image-and-preimage, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, adding-or-removing-an-element, function-composition, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, vector-space-basic-properties, linear-map, linear-map-examples, linear-maps-form-a-vector-space, composition-of-linear-maps, standard-basis, matrix-vector-product, matrix-of-a-linear-map, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, open-ball, open-ball-is-open, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, lipschitz-map, contraction-mapping, banach-fixed-point-theorem, euclidean-metric-on-rn, convergence-and-completeness-of-rn, convex-set, operator-norm, operator-norm-properties, invertible-linear-maps, total-derivative, chain-rule-for-total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, mean-value-inequality]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, Theorem 8.5.1 과 Figure 8.11–8.12, 그 증명 (pp.51–54); Corollary 8.5.2 의 증명, Example 8.5.3, Example 8.5.4, 그 뒤 문단 (p.54); 8.5.2소절 연습문제 8.5.3 (p.58); 8.3절 The derivative, 연습문제 8.3.7 (p.45)"
    checked: original
    note: "출처 Theorem 8.5.1(p.51)은 U ⊂ ℝⁿ 이 열려 있고 f : U → ℝⁿ 이 연속미분가능하며 f′(p) 가 가역이면(출처는 '(that is, J_f(p) ≠ 0)' 이라 덧붙인다) p ∈ V ⊂ U, f(V) = W 이고 f|_V 가 단사인 열린집합 V, W 가 있고, 역 g 는 연속미분가능하며 g′(y) = (f′(x))⁻¹ 라는 것으로 (1)과 같은 진술이다. 이 항목은 가정을 Df(p) 가역으로만 둔다. (2)는 출처 증명의 첫 문단(p.51: Proposition 8.2.6 에 의해 V 의 모든 x 에서 f′(x) 가 가역)을 진술에 올리고 역의 노름의 어림을 더한 것이다. (3)은 출처 증명이 V 를 p 를 중심으로 하는 열린 공으로 잡는 것과, Corollary 8.5.2 의 증명(p.54)이 'Without loss of generality, suppose U = V' 라 적는 것을 진술로 둔 것이다. (4)의 둘째 부등식은 출처 증명(p.53)의 ‖h‖ ≤ 2‖A⁻¹‖‖k‖ 와 같다. 증명의 길은 출처와 같다: A = Df(p) 로 두고 x + A⁻¹(y − f(x)) 가 축소 사상임을 보여 단사와 W 의 열림을 얻고, 미분의 몫을 어림한다. 다른 점은 다음과 같다. 출처의 증명은 'there is an open ball V centered at p such that …' 로 V 를 잡으며 V ⊂ U 가 되는 까닭을 적지 않고, 1/(2‖A⁻¹‖) 로 나누면서 ‖A⁻¹‖ > 0 을 적지 않는다. 이 항목은 반지름을 U 와 O 안의 공의 반지름과 비교해 작게 잡고, 0 < c 는 invertible-linear-maps 의 (2)로 얻는다. 출처는 축소의 어림을 연쇄법칙으로 φ′_y(x) = A⁻¹(A − f′(x)) 를 구한 뒤 'As V is a ball, it is convex. Hence' 로 얻고(p.52), 이 항목은 볼록집합 위의 평균값 부등식의 (4)를 T = A 로 써서 φ 를 미분하지 않고 얻는다. 출처는 g 의 미분가능을 'As k goes to 0, so does h' 라는 극한으로 마치고 g 의 연속을 'it is differentiable' 로 얻으며, 이 항목은 (4)의 립시츠 어림으로 ε–δ 꼴의 미분 조건을 직접 확인한다. (5)는 출처 p.54 의 문단('The function f(x) := x³ is an open mapping from ℝ to ℝ and is globally one-to-one with a continuous inverse, although the inverse is not differentiable at x = 0')이 가리키는 현상을 일반으로 진술한 것이다. 출처 연습문제 8.3.7 a)(p.45: 전단사 f : ℝⁿ → ℝⁿ 과 f⁻¹ 이 모든 점에서 미분가능하면 모든 점에서 f′(p) 가 가역임을 보이고 (f⁻¹)′(f(p)) 를 구하라. 힌트는 x = f⁻¹(f(x)) 를 보라)는 (5)와 같은 결론을 ℝⁿ 전체의 전단사에서 묻는다. 반례 '예시의 사상의 점 (1/2, 1/2)'은 출처 Example 8.5.3(p.54: f(x, y) = (x, xy) 는 도함수가 가역이 아닌 y 축 위에서 정리가 성립하지 않는다)과 같은 발상이다. 확인 질문 '예시의 사상에서 (1)의 $V$를 $\\mathbb{R}^2$ 전체로 잡을 수 있는가?'는 출처 Example 8.5.4(p.54: 도함수가 모든 점에서 가역이어도 f 는 '2 대 1' 일 수 있다)와 같은 발상이고, 출처 연습문제 8.5.3(p.58: (eˣ cos y, eˣ sin y) 는 모든 점에서 도함수가 가역이지만 단사가 아니다)도 같은 결론을 묻는다. 이 사이트 리만 적분 강의의 '역함수의 미분'의 (4)는 구간 위의 실함수에 대한 같은 꼴의 정리이고, 그 항목의 별명 '역함수 정리'는 그 1변수판을 가리킨다."
  - ref: trench-real-analysis
    loc: "6.3 The Inverse Function Theorem, Theorem 6.3.4, Corollary 6.3.5, trench_real_analysis.tex:29444–29484; Example 6.3.2, tex:28341–28369; Example 6.3.6, tex:28866–28913; Example 6.3.10, tex:29486–29536; Theorem 6.3.3 과 그 증명, tex:28915–29219; 6.2 Continuity and Differentiability of Transformations, Lemma 6.2.6, tex:27549–27562; 연습문제 6.3.10, 6.3.20, tex:29647–29660, 29806–29840"
    checked: original
    note: "출처 Theorem 6.3.4(tex:29450)는 열린 S 의 모든 점에서 JF(X) ≠ 0 을 가정하고 X₀ ∈ S 의 열린 근방 N 위에서 F 가 regular(단사, 연속미분가능, 야코비 행렬식이 0 이 아님)이며 F(N) 이 열려 있고 G = F_N⁻¹ 이 연속미분가능하고 G′(U) = [F′(X)]⁻¹ 라는 것이다. Corollary 6.3.5(tex:29474)는 한 점 X₀ 에서 JF(X₀) ≠ 0 만 가정하는 꼴로 (1)과 같고, 그 증명(tex:29481–29484)은 JF(X₀) 를 'J𝐅′(𝐗₀)' 로 적는다. 출처는 정리를 Lemma 6.2.6(tex:27549: 근방에서 |F(X) − F(Y)| ≥ (r − ε)|X − Y|, r = 1/‖F′(X₀)⁻¹‖)과 Theorem 6.3.3(tex:28915: regular 인 F 에 대해 F(S) 가 열려 있고 역이 연속미분가능)으로 증명한다. (4)의 첫째 부등식은 Lemma 6.2.6 에서 ε = r/2 로 둔 꼴이다. Theorem 6.3.3 의 증명은 F(S) 가 열려 있다는 것을 축소 사상 대신 닫힌 공 위에서 |U − F(X)|² 의 최솟값을 잡는 논법으로 보이고(tex:28935–29037), 역의 연속을 (6.3.25)의 |G(U) − G(U₀)| ≤ |U − U₀|/λ 로 얻는다. 이것은 (4)의 둘째 부등식과 같은 꼴이다. 같은 증명(tex:29074–29092)은 G 가 미분가능하다면 연쇄법칙에 의해 G′(U₀)F′(X₀) = I 여야 한다고 적으며, (5)의 증명은 같은 논법이다. 예시 '두 이차식 성분의 사상'은 출처 Example 6.3.10(tex:29486–29536: 다항식 성분의 사상 F 에서 역 G 를 구하지 않고 G′(U₀) = [F′(X₀)]⁻¹ 를 계산한다)과 같은 발상이고, 연습문제 6.3.20(tex:29806: 한 점 근처의 역의 가지를 가장 잘 어림하는 아핀 사상을 구하라. (b)는 (x²y + xy, 2xy + xy²) 와 X₀ = (1, 1))과 같은 종류의 물음이다. 확인 질문 '가역인 선형사상 $T$와 $b \\in \\mathbb{R}^n$에 대하여 $f(x) = Tx + b$이면 (1)의 $V$, $W$, $g$를 어떻게 잡을 수 있는가?'는 출처 연습문제 6.3.10(tex:29647: 선형 변환의 역과 그 도함수를 구하라)을 아핀 사상으로 물은 것과 같은 발상이고, 출처 Example 6.3.2(tex:28341: 선형 변환 (x − y, x + y) 가 단사이고 상이 ℝ² 임을 보이고 역을 식으로 구한다)와 Example 6.3.6(tex:28866: 그 변환의 야코비 행렬식이 2 이므로 ℝ² 위에서 regular 이다)과 같은 종류의 대상이다. 확인 질문 '예시의 사상에서 (1)의 $V$를 $\\mathbb{R}^2$ 전체로 잡을 수 있는가?'는 출처 Theorem 6.3.4 앞 문단(tex:29445–29448: Example 6.3.4, 6.3.5 는 S 위에서 JF(X) ≠ 0 이어도 F 가 S 위에서 역을 갖지 않을 수 있음을 보이고, 다음 정리는 국소적으로 역이 있음을 보인다)과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Lebl 8.5.1소절 원문 대조, 예의 행렬식 재계산). 자기 검토에서 A_y 가 가역이 아닐 때 거짓이던 직관 문장 1건과 설명 문장 5건, 메모 2건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(p, r)$는 [[open-ball]]의 것이다. 미분가능과 전미분 $Df(x)$는 [[total-derivative|전미분]]의 것이고, 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이고, 가역과 역 $T^{-1}$은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 함수의 제한 $f|_V$는 [[adding-or-removing-an-element|함수의 제한]]의 것이고, 상 $f(V)$는 [[image-and-preimage]]의 것이며, $K$-립시츠는 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합, $f : U \to \mathbb{R}^n$은 함수, $p$는 $U$의 점이다.

(1)–(4)에서는 $f$가 연속미분가능하고 $Df(p)$가 가역이라 하고, $c = \lVert Df(p)^{-1} \rVert_{\mathrm{op}}$로 둔다. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (2)에 의해 $0 < c$이다. 그러면 다음 (1), (2), (4)를 모두 만족하는 $\mathbb{R}^n$의 열린집합 $V$, $W$가 있다.

1. (국소 역함수) $p \in V \subseteq U$이고 $W = f(V)$이며, $f|_V$는 단사이다. 따라서 $x \in V$에서의 값이 $f(x)$인 함수 $V \to W$는 전단사이다. 그 역함수를 $g : W \to V$라 하면 모든 $x \in V$에서 $g(f(x)) = x$이고 모든 $y \in W$에서 $f(g(y)) = y$이다. $g$를 $W$에서 $\mathbb{R}^n$으로의 사상으로 보면 $g$는 연속미분가능하고, 모든 $y \in W$에서 $Df(g(y))$는 가역이며
   $$
   Dg(y) = \bigl(Df(g(y))\bigr)^{-1}
   $$
   이다. 특히 $f(p) \in W$이고 $g(f(p)) = p$이며 $Dg(f(p)) = Df(p)^{-1}$이다.
2. ($V$ 위의 전미분) $V$의 모든 점 $x$에서 $Df(x)$는 가역이고 $\lVert Df(x)^{-1} \rVert_{\mathrm{op}} \le 2c$이다.
3. ($V$의 자리) $O$가 $p$를 품는 $\mathbb{R}^n$의 열린집합이면, (1), (2), (4)를 모두 만족하는 $V$, $W$를 $V \subseteq O$가 되게 잡을 수 있다. 이때 $V$를 $p$를 중심으로 하는 열린 공으로 잡을 수 있다.
4. (립시츠 어림) $V$의 모든 점 $x$, $x'$에서 $\lVert x - x' \rVert \le 2c \lVert f(x) - f(x') \rVert$이다. 따라서 $W$의 모든 점 $y$, $y'$에서 $\lVert g(y) - g(y') \rVert \le 2c \lVert y - y' \rVert$이고, $g$는 $W$에서 $\mathbb{R}^n$으로의 $2c$-립시츠 사상이며 연속이다.
5. (가역이 필요하다) 이 번호에서는 $f$가 $p$에서 미분가능하다는 것만 가정한다. $\mathbb{R}^n$의 열린집합 $V$, $W$가 $p \in V \subseteq U$와 $W = f(V)$를 만족하고 $f|_V$가 단사이며, (1)처럼 정한 역함수 $g : W \to V$를 $W$에서 $\mathbb{R}^n$으로의 사상으로 보았을 때 $f(p)$에서 미분가능하다고 하자. 그러면 $Df(p)$는 가역이고 $Dg(f(p)) = Df(p)^{-1}$이다.
:::

:::english
Let $n$ be a natural number. Give $\mathbb{R}^n$ the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric, and give its subsets the subspace metric. Open sets and open balls $B(p, r)$ are as in the respective entries. Differentiability and the total derivative $Df(x)$ are as in the total derivative entry, and continuous differentiability is as in the entry on continuously differentiable maps. The operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ is that of the operator norm entry, and invertibility and the inverse $T^{-1}$ are as in the entry on invertible linear maps. The restriction $f|_V$, the image $f(V)$ and $K$-Lipschitz maps are as in the respective entries. Below, $U$ is an open subset of $\mathbb{R}^n$, $f : U \to \mathbb{R}^n$ is a function, and $p$ is a point of $U$.

In (1)–(4) assume that $f$ is continuously differentiable and $Df(p)$ is invertible, and put $c = \lVert Df(p)^{-1} \rVert_{\mathrm{op}}$. By (2) of the entry on invertible linear maps, $0 < c$. Then there are open subsets $V$, $W$ of $\mathbb{R}^n$ satisfying all of (1), (2) and (4) below.

1. (Local inverse) $p \in V \subseteq U$, $W = f(V)$, and $f|_V$ is injective. Hence the function $V \to W$ whose value at $x \in V$ is $f(x)$ is a bijection. If $g : W \to V$ denotes its inverse, then $g(f(x)) = x$ for all $x \in V$ and $f(g(y)) = y$ for all $y \in W$. Regarded as a map from $W$ to $\mathbb{R}^n$, $g$ is continuously differentiable, and for every $y \in W$ the map $Df(g(y))$ is invertible and
   $$
   Dg(y) = \bigl(Df(g(y))\bigr)^{-1}.
   $$
   In particular $f(p) \in W$, $g(f(p)) = p$ and $Dg(f(p)) = Df(p)^{-1}$.
2. (The total derivative on $V$) At every point $x$ of $V$ the map $Df(x)$ is invertible and $\lVert Df(x)^{-1} \rVert_{\mathrm{op}} \le 2c$.
3. (Where $V$ lies) If $O$ is an open subset of $\mathbb{R}^n$ containing $p$, then $V$, $W$ satisfying all of (1), (2) and (4) can be chosen with $V \subseteq O$. Moreover $V$ can be chosen to be an open ball centered at $p$.
4. (Lipschitz estimate) For all points $x$, $x'$ of $V$ we have $\lVert x - x' \rVert \le 2c \lVert f(x) - f(x') \rVert$. Hence $\lVert g(y) - g(y') \rVert \le 2c \lVert y - y' \rVert$ for all points $y$, $y'$ of $W$, and $g$ is a $2c$-Lipschitz map from $W$ to $\mathbb{R}^n$ and is continuous.
5. (Invertibility is necessary) In this item assume only that $f$ is differentiable at $p$. Suppose open subsets $V$, $W$ of $\mathbb{R}^n$ satisfy $p \in V \subseteq U$ and $W = f(V)$, that $f|_V$ is injective, and that the inverse $g : W \to V$ defined as in (1), regarded as a map from $W$ to $\mathbb{R}^n$, is differentiable at $f(p)$. Then $Df(p)$ is invertible and $Dg(f(p)) = Df(p)^{-1}$.
:::

## 직관

고무판을 늘이고 비틀어 다른 판 위에 올려놓는다고 생각해 봅시다. 한 점 둘레를 아주 크게 확대해 보면, 그 둘레에서 판이 움직인 모양은 선형사상 하나, 곧 전미분 $Df(p)$로 늘이고 돌린 것처럼 보입니다. $Df(p)$가 가역이라는 것은 그 늘임이 판을 접거나 한 방향으로 눌러 납작하게 만들지 않는다는 뜻입니다. 접히지 않은 판의 작은 조각은 원래 자리로 되돌릴 수 있습니다. 이것이 (1)입니다. 비유의 "작은 조각"이 $V$이고, 조각을 작게 잡는 것은 판 전체에서는 멀리 떨어진 두 곳이 같은 자리에 겹치거나, 판이 접히는 곳이 있을 수 있기 때문입니다(아래 반례와 확인 질문).

증명은 $f(x) = y$를 푸는 일을 고정점을 찾는 일로 바꿉니다. $A = Df(p)$로 두면 $x$가 $\psi(x) = x + A^{-1}(y - f(x))$의 고정점인 것은 정확히 $f(x) = y$일 때입니다. $Df(x) - A$의 연산자 노름이 $1/(2c)$ 이하인 볼록집합 위에서는 $\psi$가 두 점 사이의 거리를 절반 이하로 줄이고, 그래서 [[banach-fixed-point-theorem|바나흐 고정점 정리]]가 해를 줍니다. 같은 어림에서 $f$가 $V$ 위에서 단사라는 것과 (4)의 립시츠 어림이 나오고, (4)가 $g$의 미분가능성을 $f$의 미분가능성에서 옮겨 줍니다.

연속미분가능하다는 가정 가운데 $Df$의 연속은 두 곳에서 쓰입니다. $Df$가 $p$에서 연속이므로 $Df(x)$가 $A$에 가까운 공 $V$를 잡을 수 있고, $Df$가 $V$ 위에서 연속이므로 $Dg(y) = Df(g(y))^{-1}$이 연속입니다. (5)는 $Df(p)$의 가역성이 미분가능한 역의 필요조건이기도 하다는 것을 말합니다. $g$가 $f(p)$에서 미분가능하면 $f \circ g$가 $W$ 위의 항등함수이므로 연쇄법칙에 의해 $Df(p)$와 $Dg(f(p))$의 합성이 항등사상이어야 하기 때문입니다.

## 증명

:::idea
$A = Df(p)$로 두고 $Df(x)$가 $A$와 $1/(2c)$보다 가까운 열린 공 $V$를 잡는다. 평균값 부등식으로 $f(x) - f(x') - A(x - x')$을 어림하면 $V$ 위에서 $\lVert x - x' \rVert \le 2c\lVert f(x) - f(x') \rVert$이 나와 단사가 된다. $W = f(V)$가 열려 있다는 것은 $y_0 \in W$ 둘레의 $y$마다 $x + A^{-1}(y - f(x))$가 닫힌 공 위의 축소 사상이라는 것과 바나흐 고정점 정리로 보인다. $g$의 미분가능은 $g(y + k) - g(y) - Df(x)^{-1}k$를 $f$의 미분 조건의 오차로 바꿔 어림한다.
:::

:::hint
$x$, $x' \in V$이면 $x - x' = A^{-1}\bigl(f(x) - f(x')\bigr) - A^{-1}\bigl(f(x) - f(x') - A(x - x')\bigr)$입니다. 둘째 항의 크기는 $\frac{1}{2}\lVert x - x' \rVert$ 이하로 누를 수 있습니다.
:::

:::hint
$y + k \in W$이면 $h = g(y + k) - g(y)$에 대하여 $f(g(y) + h) - f(g(y)) = k$입니다. (4)는 $\lVert h \rVert \le 2c\lVert k \rVert$를 줍니다.
:::

:::proof
아래에서 "가역 (n)"은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 번호, "연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호, "노름의 성질 (n)"은 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호, "평균값 (n)"은 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 번호, "공 (n)"은 [[open-ball]]의 번호이다. (B$n$)은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 번호이다. 노름의 삼각부등식은 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 것이고, 노름이 $0$인 벡터는 영벡터뿐이며 $\lVert \alpha v \rVert = |\alpha|\lVert v \rVert$이다([[norm-in-inner-product-space|노름]]). 실수의 계산과 부등식은 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]로 한다.

$A = Df(p)$로 둔다. $A^{-1} \in L(\mathbb{R}^n, \mathbb{R}^n)$이고 $A \circ A^{-1}$과 $A^{-1} \circ A$는 항등함수 $i_{\mathbb{R}^n}$이며, 연산자 노름 (2)에 의해 모든 $u \in \mathbb{R}^n$에서 $\lVert A^{-1}u \rVert \le c\lVert u \rVert$이다. 먼저 $p$를 품는 열린집합 $O$를 하나 정하고 (3)의 꼴로 증명한다. (1), (2), (4)만 필요하면 $O = U$로 둔다.

**1단계: 공 $V$.** $f$가 연속미분가능하므로 $Df : U \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연산자 노름 거리(노름의 성질 (4))에 대해 $p$에서 연속이다. [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)를 $\varepsilon = (2c)^{-1}$에 쓰면, 양수 $\delta_1$이 있어 $\lVert x - p \rVert < \delta_1$인 모든 $x \in U$에서 $\lVert A - Df(x) \rVert_{\mathrm{op}} < (2c)^{-1}$이다. $U$와 $O$는 $p$를 품는 열린집합이므로 $B(p, r_0) \subseteq U$, $B(p, r_1) \subseteq O$인 양수 $r_0$, $r_1$이 있다. $\rho$를 세 양수 $\delta_1$, $r_0$, $r_1$ 가운데 가장 작은 것으로 두고 $V = B(p, \rho)$라 하자. 공 (2)에 의해 $V \subseteq U$, $V \subseteq O$이고, 공 (1)에 의해 $p \in V$이며, [[open-ball-is-open|열린 공은 열린집합이다]]의 (1)에 의해 $V$는 열린집합이고, [[convex-set|볼록집합]]의 (3)에 의해 $V$는 볼록이다. 또 $V$의 모든 점 $x$는 $\lVert x - p \rVert < \rho \le \delta_1$이므로
$$
\lVert A - Df(x) \rVert_{\mathrm{op}} < (2c)^{-1}
$$
이다. 이것을 (ㄱ)이라 부른다.

**2단계: (2).** $x \in V$이면 (ㄱ)에 의해 $\lVert A - Df(x) \rVert_{\mathrm{op}} \le 1/(2\lVert A^{-1} \rVert_{\mathrm{op}})$이므로, 가역 (3)의 끝 문장에 의해 $Df(x)$는 가역이고 $\lVert Df(x)^{-1} \rVert_{\mathrm{op}} \le 2c$이다.

**3단계: (4)의 첫 부등식.** 노름의 성질 (2)에 의해 $\lVert Df(x) - A \rVert_{\mathrm{op}} = \lVert A - Df(x) \rVert_{\mathrm{op}}$이므로, (ㄱ)에 의해 $V$의 모든 점 $x$에서 $\lVert Df(x) - A \rVert_{\mathrm{op}} \le (2c)^{-1}$이다. $f$는 $U$에서 미분가능하고 $V \subseteq U$는 볼록이므로, 평균값 (4)를 볼록 부분집합 $V$, $T = A$, $M = (2c)^{-1}$에 쓰면 $V$의 모든 점 $x$, $x'$에서
$$
\begin{aligned}
&\lVert f(x) - f(x') - A(x - x') \rVert \\
&\quad \le (2c)^{-1} \lVert x - x' \rVert
\end{aligned}
$$
이다. 이것을 (ㄴ)이라 부른다. $u = f(x) - f(x') - A(x - x')$으로 두면 $A^{-1}$의 선형성과 $A^{-1} \circ A = i_{\mathbb{R}^n}$에 의해 $x - x' = A^{-1}(A(x - x')) = A^{-1}(f(x) - f(x')) - A^{-1}u$이다. 삼각부등식과 (ㄴ)에 의해
$$
\begin{aligned}
&\lVert x - x' \rVert \\
&\le c \lVert f(x) - f(x') \rVert + c\lVert u \rVert \\
&\le c \lVert f(x) - f(x') \rVert \\
&\quad + \tfrac{1}{2}\lVert x - x' \rVert
\end{aligned}
$$
이고, 양변에서 $\frac{1}{2}\lVert x - x' \rVert$를 빼고 $2$를 곱하면 $\lVert x - x' \rVert \le 2c\lVert f(x) - f(x') \rVert$이다.

**4단계: 단사와 $g$.** $x, x' \in V$이고 $f(x) = f(x')$이면 3단계에 의해 $\lVert x - x' \rVert \le 0$이므로 $x - x' = 0_{\mathbb{R}^n}$, 곧 $x = x'$이다((B12)). 따라서 $f|_V$는 단사이다. $W = f(V)$로 두면 [[image-and-preimage|상과 역상]]의 (1)에 의해 $x \in V$에서의 값이 $f(x)$인 함수 $V \to W$는 전사이고, 단사이므로 전단사이다. [[bijective-iff-inverse-is-a-function|전단사일 조건]]과 [[inverse-function|역관계와 역함수]]에 의해 역함수 $g : W \to V$가 있고, 모든 $x \in V$에서 $g(f(x)) = x$, 모든 $y \in W$에서 $f(g(y)) = y$이다.

**5단계: $W$는 열린집합이다.** $y_0 \in W$라 하고 $x_0 = g(y_0) \in V$로 둔다. $V$는 열린집합이므로 $B(x_0, s) \subseteq V$인 양수 $s$가 있다. $r = s/2$로 두면 $0 < r < s$이므로 공 (2)에 의해 닫힌 공 $C = C(x_0, r)$는 $B(x_0, s) \subseteq V$에 포함된다. $y \in \mathbb{R}^n$이고 $\lVert y - y_0 \rVert < r(2c)^{-1}$이라 하자. $y \in W$를 보이면 $B(y_0, r(2c)^{-1}) \subseteq W$이므로 $W$가 열린집합이다.

$x \in C$에서의 값이 $\psi(x) = x + A^{-1}(y - f(x))$인 함수 $\psi : C \to \mathbb{R}^n$을 생각한다. $x_1, x_2 \in C$이고 $w = f(x_1) - f(x_2) - A(x_1 - x_2)$라 하면, $A^{-1}$의 선형성과 $x_1 - x_2 = A^{-1}(A(x_1 - x_2))$에 의해
$$
\begin{aligned}
&\psi(x_1) - \psi(x_2) \\
&\quad = (x_1 - x_2) \\
&\qquad - A^{-1}(f(x_1) - f(x_2)) \\
&\quad = (-1)A^{-1}w
\end{aligned}
$$
이므로, $C \subseteq V$와 (ㄴ)에 의해 $\lVert \psi(x_1) - \psi(x_2) \rVert \le c(2c)^{-1}\lVert x_1 - x_2 \rVert = \frac{1}{2}\lVert x_1 - x_2 \rVert$이다. 또 $f(x_0) = y_0$이므로 $\psi(x_0) - x_0 = A^{-1}(y - y_0)$이다. $x_1 \in C$이면 $\lVert x_1 - x_0 \rVert \le r$이므로 삼각부등식에 의해
$$
\begin{aligned}
&\lVert \psi(x_1) - x_0 \rVert \\
&\quad \le \lVert \psi(x_1) - \psi(x_0) \rVert \\
&\qquad + \lVert \psi(x_0) - x_0 \rVert \\
&\quad \le \tfrac{1}{2} r + c\lVert y - y_0 \rVert \\
&\quad < \tfrac{1}{2} r + \tfrac{1}{2} r = r
\end{aligned}
$$
이다. 따라서 $\psi$의 값은 모두 $C$에 들고, $\psi$를 $C$에서 $C$로의 함수로 보면 부분공간 거리에 대해 $\frac{1}{2}$-립시츠, 곧 [[contraction-mapping|축소 사상과 고정점]]의 뜻으로 축소 상수 $\frac{1}{2}$의 축소 사상이다. 공 (1)에 의해 $x_0 \in C$이므로 $C$는 공집합이 아니고, [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (5)에 의해 $C$는 완비이다. [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $\psi(x^*) = x^*$인 $x^* \in C$가 있다. 그러면 $x^* + A^{-1}(y - f(x^*)) = x^* + 0_{\mathbb{R}^n}$이므로 (B7)에 의해 $A^{-1}(y - f(x^*)) = 0_{\mathbb{R}^n}$이고, 양변에 $A$를 쓰면 $y - f(x^*) = A(0_{\mathbb{R}^n}) = 0_{\mathbb{R}^n}$, 곧 $y = f(x^*)$이다((B12)). $x^* \in C \subseteq V$이므로 $y \in W$이다.

**6단계: (4)의 나머지.** $y, y' \in W$이면 $g(y), g(y') \in V$이고 $f(g(y)) = y$, $f(g(y')) = y'$이므로 3단계에 의해 $\lVert g(y) - g(y') \rVert \le 2c\lVert y - y' \rVert$이다. $0 \le 2c$이므로 $g$는 $W$에서 $\mathbb{R}^n$으로의 $2c$-립시츠 사상이고, [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)에 의해 연속이다.

**7단계: $g$의 미분가능과 전미분.** $y \in W$라 하고 $x = g(y) \in V$, $S = Df(x)^{-1}$로 둔다. 2단계에 의해 $S$가 있고 $\lVert S \rVert_{\mathrm{op}} \le 2c$이다. $S$가 $y$에서 $g$의 미분 조건을 만족함을 보인다. 양수 $\varepsilon$이 주어졌다고 하고 $\varepsilon' = \varepsilon(4c^2)^{-1}$로 둔다. $f$는 $x$에서 미분가능하므로 양수 $\delta'$이 있어, $\lVert h \rVert < \delta'$이고 $x + h \in U$인 모든 $h$에서 $\lVert f(x + h) - f(x) - Df(x)h \rVert \le \varepsilon'\lVert h \rVert$이다. $\delta = \delta'(2c)^{-1}$로 둔다.

$k \in \mathbb{R}^n$이 $\lVert k \rVert < \delta$이고 $y + k \in W$라 하자. $h = g(y + k) - x$로 두면 $x + h = g(y + k) \in V \subseteq U$이고 $f(x + h) = y + k$, $f(x) = y$이다. (4)에 의해 $\lVert h \rVert = \lVert g(y + k) - g(y) \rVert \le 2c\lVert k \rVert < 2c\delta = \delta'$이므로 $\lVert f(x + h) - f(x) - Df(x)h \rVert \le \varepsilon'\lVert h \rVert$이다. $S \circ Df(x) = i_{\mathbb{R}^n}$이므로 $h = S(Df(x)h)$이고, $S$의 선형성에 의해
$$
\begin{aligned}
&g(y + k) - g(y) - Sk \\
&\quad = h - S\bigl(f(x + h) - f(x)\bigr) \\
&\quad = (-1)S\bigl(f(x + h) - f(x) \\
&\qquad - Df(x)h\bigr)
\end{aligned}
$$
이다. 연산자 노름 (2)에 의해
$$
\begin{aligned}
&\lVert g(y + k) - g(y) - Sk \rVert \\
&\quad \le 2c \cdot \varepsilon'\lVert h \rVert \\
&\quad \le 2c \cdot \varepsilon' \cdot 2c\lVert k \rVert = \varepsilon\lVert k \rVert
\end{aligned}
$$
이다. $W$는 열린집합이므로 $S$는 $y$에서 사상 $g : W \to \mathbb{R}^n$의 미분 조건을 만족하고, 전미분 (1)에 의해 $g$는 $y$에서 미분가능하며 $Dg(y) = S = Df(g(y))^{-1}$이다.

**8단계: $Dg$의 연속.** 6단계의 부등식은 $g$를 $W$에서 부분공간 거리를 준 $U$로의 함수로 보아도 같으므로, [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (5)와 (3)에 의해 그 함수 $W \to U$도 연속이다. $Df : U \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $y$에서의 값이 $Df(g(y))$인 함수 $F : W \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연속이다. $g(y) \in V$이므로 2단계에 의해 모든 $F(y)$가 가역이고, 가역 (6)에 의해 $y$에서의 값이 $F(y)^{-1}$인 함수는 연속이다. 7단계에 의해 이 함수가 $Dg$이다. 따라서 $g$는 $W$에서 미분가능하고 $Dg$가 연속이므로 연속미분가능하다.

**(1)–(4)의 정리.** 4단계와 5단계에 의해 $V$, $W$는 (1)의 앞부분을 만족하고, 7단계와 8단계가 (1)의 나머지이다. $p \in V$이므로 $f(p) \in W$이고 $g(f(p)) = p$이며, 7단계의 식에 $y = f(p)$를 넣으면 $Dg(f(p)) = Df(p)^{-1}$이다. 2단계가 (2), 3단계와 6단계가 (4)이고, $V = B(p, \rho) \subseteq O$이므로 (3)이 성립한다.

**(5).** $g$의 값은 $V \subseteq U$에 들고, $g$는 $f(p)$에서 미분가능하며, $f$는 $g(f(p)) = p$에서 미분가능하다. $W$와 $U$가 열린집합이므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $f \circ g : W \to \mathbb{R}^n$은 $f(p)$에서 미분가능하고 $D(f \circ g)(f(p)) = Df(p) \circ Dg(f(p))$이다. 한편 모든 $y \in W$에서 $(f \circ g)(y) = y = i_{\mathbb{R}^n}(y) + 0_{\mathbb{R}^n}$이므로 전미분 (3)에 의해 $D(f \circ g)(f(p)) = i_{\mathbb{R}^n}$이다. $T = Df(p)$, $R = Dg(f(p))$로 두면 $T \circ R = i_{\mathbb{R}^n}$이다.

$Rv = 0_{\mathbb{R}^n}$이면 $v = T(Rv) = T(0_{\mathbb{R}^n}) = 0_{\mathbb{R}^n}$이므로, 가역 (1)의 (다)에서 (가)로 $R$은 가역이다. 함수의 합성의 결합법칙([[function-composition|함수의 합성]])과 [[composition-of-linear-maps|선형사상의 합성]]의 (2)에 의해
$$
\begin{aligned}
T &= T \circ (R \circ R^{-1}) \\
&= (T \circ R) \circ R^{-1} = R^{-1}
\end{aligned}
$$
이다. $R^{-1}$은 가역이므로(가역 선형사상의 정의) $T$는 가역이고, $T \circ R = i_{\mathbb{R}^n}$의 양변의 왼쪽에 $T^{-1}$을 합성하면 $R = T^{-1}$, 곧 $Dg(f(p)) = Df(p)^{-1}$이다.
:::

## 예시와 반례

:::example[두 이차식 성분의 사상]
$f(x) = (x_1 + x_2^2,\ x_2 + x_1^2)$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}^2$를 생각합니다. [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)에 의해 두 성분 함수가 연속미분가능하고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $f$가 연속미분가능합니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 편도함수를 구하면 $\partial_1 f_1 = 1$, $\partial_2 f_1(x) = 2x_2$, $\partial_1 f_2(x) = 2x_1$, $\partial_2 f_2 = 1$이므로, [[jacobian-matrix|야코비 행렬]]의 (2)와 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $Df(x)h = (h_1 + 2x_2 h_2,\ 2x_1 h_1 + h_2)$입니다.

$Df(x)h = 0_{\mathbb{R}^2}$이면 $h_1 = -2x_2 h_2$이고 이것을 둘째 성분에 넣으면 $(1 - 4x_1 x_2)h_2 = 0$입니다. 따라서 $4x_1 x_2 \ne 1$이면 $h = 0_{\mathbb{R}^2}$이고, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $Df(x)$는 가역입니다.

$p = (1, 1)$에서는 $4x_1x_2 = 4 \ne 1$이므로 (1)이 쓰이고, $f(p) = (2, 2)$입니다. $g$의 식을 구하지 않고도 $Dg(2, 2) = Df(p)^{-1}$을 계산할 수 있습니다. $Su = \bigl(\tfrac{1}{3}(-u_1 + 2u_2),\ \tfrac{1}{3}(2u_1 - u_2)\bigr)$로 정한 선형사상 $S$에 대하여 $Df(p)(Su)$의 첫째 성분은 $\tfrac{1}{3}(-u_1 + 2u_2) + \tfrac{2}{3}(2u_1 - u_2) = u_1$, 둘째 성분은 $\tfrac{2}{3}(-u_1 + 2u_2) + \tfrac{1}{3}(2u_1 - u_2) = u_2$입니다. 곧 $Df(p) \circ S = i_{\mathbb{R}^2}$이고, 왼쪽에 $Df(p)^{-1}$을 합성하면 $S = Df(p)^{-1}$입니다. 따라서 $Dg(2, 2) = S$이고, [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $\partial_1 g(2, 2) = Se_1$, $\partial_2 g(2, 2) = Se_2$, 곧 $\partial_1 g(2, 2) = \bigl(-\tfrac{1}{3}, \tfrac{2}{3}\bigr)$, $\partial_2 g(2, 2) = \bigl(\tfrac{2}{3}, -\tfrac{1}{3}\bigr)$입니다.
:::

:::counterexample[예시의 사상의 점 (1/2, 1/2)]
예시 '두 이차식 성분의 사상'의 $f$와 $p = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$을 봅시다. $Df(p)h = (h_1 + h_2,\ h_1 + h_2)$이므로 $Df(p)(-1, 1) = 0_{\mathbb{R}^2}$이고, $Df(p)$는 가역이 아닙니다. $f$는 연속미분가능하므로 빠진 가정은 이것 하나입니다.

실수 $t$에 대하여 $a = \bigl(\tfrac{1}{2} + t, \tfrac{1}{2} - t\bigr)$, $b = \bigl(\tfrac{1}{2} - t, \tfrac{1}{2} + t\bigr)$로 두면 $f(a) = f(b) = \bigl(\tfrac{3}{4} + t^2, \tfrac{3}{4} + t^2\bigr)$입니다. 예를 들어 $f(a)$의 첫째 성분은 $\tfrac{1}{2} + t + \tfrac{1}{4} - t + t^2$입니다. $V$가 $p$를 품는 열린집합이면 $B(p, r) \subseteq V$인 $r > 0$이 있고, $t = r/2$로 두면 [[standard-inner-product|표준내적]]과 노름의 정의에 의해 $\lVert a - p \rVert^2 = \langle a - p, a - p \rangle = t^2 + t^2 = r^2/2 < r^2$이고 $b$도 같으므로, [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $a, b \in B(p, r) \subseteq V$입니다. 두 점의 첫째 성분의 차는 $2t = r \ne 0$이므로 $a \ne b$입니다. 따라서 $p$를 품는 어떤 열린집합 위에서도 $f$는 단사가 아니고, (1)의 결론을 만족하는 $V$는 없습니다.
:::

## 확인 질문

:::check[가역인 선형사상 $T$와 $b \in \mathbb{R}^n$에 대하여 $f(x) = Tx + b$이면 (1)의 $V$, $W$, $g$를 어떻게 잡을 수 있는가?]
[[total-derivative|전미분]]의 (3)에 의해 모든 점에서 $Df(x) = T$이고, [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)에 의해 $f$는 연속미분가능합니다. 이 경우에는 $V = W = \mathbb{R}^n$으로 잡을 수 있습니다. $Tx + b = Tx' + b$이면 $T(x - x') = 0_{\mathbb{R}^n}$이므로 $x = x'$이고, $y \in \mathbb{R}^n$이면 $f(T^{-1}(y - b)) = y$이기 때문입니다. 역은 $g(y) = T^{-1}y - T^{-1}b$이고, 다시 전미분 (3)에 의해 모든 $y$에서 $Dg(y) = T^{-1} = Df(g(y))^{-1}$이어서 (1)의 식과 맞습니다.
:::

:::check[예시의 사상에서 (1)의 $V$를 $\mathbb{R}^2$ 전체로 잡을 수 있는가?]
잡을 수 없습니다. $f(0, 0) = (0, 0)$이고 $f(-1, -1) = (-1 + 1, -1 + 1) = (0, 0)$이므로 $f$는 $\mathbb{R}^2$ 위에서 단사가 아닙니다. 두 점에서 $4x_1x_2$는 $0$과 $4$이므로 $Df$는 두 점에서 모두 가역이고, 정리는 각 점의 둘레에 $V$를 따로 줍니다. 또 (2)는 $V$의 모든 점에서 $Df$가 가역일 것을 요구하는데, $\mathbb{R}^2$에는 반례의 점 $\bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$처럼 $Df$가 가역이 아닌 점이 있습니다.
:::
