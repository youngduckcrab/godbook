---
title: 변수 바꾸기 정리
title_en: The Change of Variables Theorem
aliases: [다중적분의 변수 바꾸기, 다중적분의 치환 적분, 야코비 행렬식과 적분, change of variables theorem, change of variables in multiple integrals]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "U 가 ℝⁿ 의 열린집합, g : U → ℝⁿ 이 연속미분가능하고 단사이며, S ⊆ U 가 콤팩트 조르당 가측 집합이고 S 의 모든 점에서 Dg(x) 가 가역이면, g(S) 위의 모든 연속함수 f 에 대하여 ∫_{g(S)} f = ∫_S f(g(x))|det[Dg(x)]| dx 이고 vol(g(S)) = ∫_S |det[Dg(x)]| dx 이다. n = 1 이면 이 등식은 리만 적분 강의의 치환적분과 같은 내용이다."
requires: [set, subset, function, function-composition, image-and-preimage, injective-surjective-bijective, inverse-function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, real-valued-function, continuous-function, intermediate-value-theorem, derivative, continuously-differentiable, derivative-and-monotonicity, inverse-of-strictly-monotone-function, riemann-integral, linearity-of-the-integral, oriented-integral, change-of-variables, real-function-space, standard-basis, linear-map, matrix-of-a-linear-map, determinant, invertible-linear-maps, metric-space-examples, metric-subspace-topology, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, continuity-agrees-with-analysis, continuity-of-maps-into-rn, euclidean-metric-on-rn, rn-identifications-and-concatenation, total-derivative, derivative-in-one-variable-and-total-derivative, continuously-differentiable-map, continuously-differentiable-rules, k-times-differentiable-inverse-function-theorem, closed-box-in-rn, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, image-of-jordan-measurable-set, volume-under-linear-map, change-of-variables-inequality]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, Theorem 10.7.2 와 그 증명 (p.134–137), Exercise 10.7.5, 10.7.6 (p.138)"
    checked: original
    note: "Lebl 의 Theorem 10.7.2 는 g 가 열린집합 U 에서 단사이고 연속미분가능하며, 콤팩트 조르당 가측 집합 S ⊆ U 위에서 J_g 가 0 이 아니고, f 가 g(S) 위에서 리만 적분가능하면 ∫_S f(g(x))|J_g(x)| dx = ∫_{g(S)} f(u) du 라고 진술한다. 이 항목의 (1)은 그 가정에서 f 를 연속함수로 좁힌 것이다. 증명(p.137)은 f = f₊ − f₋ 로 써서 f ≥ 0 인 경우로 줄이고, 부등식 ∫_S f(g(x))|J_g(x)| dx ≥ ∫_{g(S)} f 를 보인 뒤, 'Recall that g⁻¹ exists and g⁻¹(g(S)) = S' 라 하고 1 = J_g(g⁻¹(u)) J_{g⁻¹}(u) 를 써서 같은 부등식을 g⁻¹ 에 쓰면 반대 방향이 나온다고 적는다. 이 항목의 (1)의 증명이 같은 길이다. 다른 점은 셋이다. 부등식은 변수 바꾸기 부등식 항목의 (2)를 쓴다. g⁻¹ 이 연속미분가능하다는 것은 Lebl 이 따로 말하지 않는데, 이 항목은 Dg 가 가역인 점 전체인 열린집합 U′ 으로 g 를 제한하고 k번 연속미분가능한 역함수 정리의 (4)로 얻는다. f 를 나눌 때 f₊, f₋ 대신 f + |f| 와 |f| 를 쓴다. Exercise 10.7.5 와 10.7.6 은 f 가 콤팩트 받침을 갖는 경우와 S 가 열린집합인 경우의 판을 증명하라고 한다. 이 항목은 그 판들을 싣지 않는다."
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Theorem 7.3.8 의 진술과 그 뒤 문단, trench_real_analysis.tex:35143–35163; Lemma 7.3.14 와 그 증명, Theorem 7.3.8 의 증명의 끝, trench_real_analysis.tex:35505–35580; Theorem 7.3.15, trench_real_analysis.tex:35633–35645; Definition 6.3.2, trench_real_analysis.tex:28856–28864"
    checked: original
    note: "Trench 의 Theorem 7.3.8 은 G 가 콤팩트 조르당 가측 집합 S 에서 regular 이고 f 가 G(S) 위에서 연속이면 ∫_{G(S)} f(X) dX = ∫_S f(G(Y))|JG(Y)| dY 라고 진술한다. regular 는 Definition 6.3.2 의 뜻으로 S 를 품는 어떤 열린집합에서 단사이고 연속미분가능하며 JG 가 0 이 아닌 것이다. 이 항목의 (1)은 JG ≠ 0 을 S 의 점에서만 요구하고 단사는 U 전체에서 요구한다. Lemma 7.3.14 의 증명은 G₁ = G⁻¹, S₁ = G(S), f₁ = (|JG|) f ∘ G 로 두고 Lemma 7.3.13 의 부등식을 G₁ 에 써서 반대 방향을 얻으며, |JG(G⁻¹(X))||JG⁻¹(X)| = 1 을 쓴다. 이 항목의 (1)의 증명이 같은 길이다. Theorem 7.3.8 의 증명의 끝은 f 의 최솟값 m 이 음수이면 f − m 과 f = 1 의 경우로 일반 f 를 얻는다. 이 항목은 g(S) 가 공집합일 때도 쓸 수 있게 최솟값 대신 f + |f| 와 |f| 를 쓴다. 식 (7.3.47)의 'f(G(Y) − m)'(tex:35571)은 괄호가 어긋나 있고 f(G(Y)) − m 이어야 맞다. Theorem 7.3.15 는 G 가 S 의 내부에서만 regular 인 판이고, 이 항목은 그 판을 싣지 않는다."
  - ref: lebl-basic-analysis
    loc: "5.3절(5.3.3 소절 Change of variables), Theorem 5.3.5, Example 5.3.6 (p.204)"
    checked: original
    note: "Lebl 1권의 Theorem 5.3.5 는 g : [a, b] → ℝ 가 연속미분가능하고 f : [c, d] → ℝ 가 연속이며 g([a, b]) ⊂ [c, d] 이면 ∫_a^b f(g(x)) g′(x) dx = ∫_{g(a)}^{g(b)} f(u) du 라고 진술하며, 리만 적분 강의의 치환적분의 근거이다. 이 항목의 (3)은 u′ 이 0 이 되지 않는 경우에 두 등식이 같은 내용임을 보인다. 1권의 이 정리는 g 가 단조일 것을 요구하지 않는다. Example 5.3.6 은 g(x) = x² 으로 [0, √π] 위의 적분을 바꾼다. 확인 질문 'u(t) = t² 를 (−1, 2) 위에서, [a, b] = [−1/2, 1] 로 두면 (3) 을 쓸 수 있는가?' 는 같은 치환을 0 을 품는 구간에서 본다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(예의 넓이 3/2 와 상의 영역, n = 1 의 경우의 증명 길, 강의 requires 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $\mathbb{R}$에는 보통 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 것이다. 연속미분가능과 전미분 $Dg(x)$는 [[continuously-differentiable-map|연속미분가능한 사상]]과 [[total-derivative|전미분]]의 것이고, 가역은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이며, $[Dg(x)]$와 $\det$는 [[matrix-of-a-linear-map|선형사상의 행렬]]과 [[determinant|행렬식]]의 것이다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, "$S$ 위에서 리만 적분가능"과 $\int_S$, 적분 변수를 밝힌 $\int_S h(x)\,dx$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 상 $g(S)$와 단사는 [[image-and-preimage|상과 역상]]과 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다.

(1), (2)에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$은 연속미분가능하며 단사이고, $S \subseteq U$는 $\mathbb{R}^n$의 콤팩트 부분집합이고 조르당 가측이며, $S$의 모든 점 $x$에서 $Dg(x)$가 가역이다.

1. (변수 바꾸기 정리) $f : g(S) \to \mathbb{R}$가 연속이면, $f$는 $g(S)$ 위에서 리만 적분가능하고, $x$에서의 값이 $f(g(x))\,|\det [Dg(x)]|$인 함수 $S \to \mathbb{R}$는 $S$ 위에서 리만 적분가능하며
   $$
   \begin{aligned}
   &\int_{g(S)} f \\
   &\quad = \int_S f(g(x))\,|\det [Dg(x)]|\,dx
   \end{aligned}
   $$
   이다.
2. (부피) $g(S)$는 조르당 가측이고
   $$
   \operatorname{vol}(g(S)) = \int_S |\det [Dg(x)]|\,dx
   $$
   이다.
3. ($n = 1$과 치환적분) $n = 1$인 경우를 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)로 구간 위의 적분으로 옮긴다. $te_1$, 옮긴 집합 $U_I$와 옮긴 사상 $\hat{u}$는 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 것이고, 실함수의 연속미분가능과 도함수 $u'$은 [[continuously-differentiable|연속미분가능한 함수]]의 것이며, 순증가와 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, 방향 있는 적분은 [[oriented-integral]]의 것이다. $I$가 구간이고 $\mathbb{R}$의 열린집합이며, $u : I \to \mathbb{R}$가 연속미분가능하고 $I$의 모든 $t$에서 $u'(t) \ne 0$이라 하자. $a < b$인 실수 $a$, $b$가 $[a, b] \subseteq I$를 만족한다고 하고, $x \in U_I$에서의 값이 $u(x_1)e_1$인 사상을 $G : U_I \to \mathbb{R}^1$, $R = \{te_1 : t \in \mathbb{R},\ a \le t \le b\}$라 하자.
   - (i) $u$는 $I$에서 순증가이거나 순감소이다. $G$는 연속미분가능하고 단사이며, $R \subseteq U_I$는 콤팩트이고 조르당 가측이다. $[a, b]$의 모든 $t$에서 $\det [DG(te_1)] = u'(t)$이고 $DG(te_1)$은 가역이다. 따라서 $U_I$, $G$, $R$는 (1), (2)의 가정을 만족한다.
   - (ii) $c$, $d$를 $u(a)$와 $u(b)$ 가운데 작은 것과 큰 것이라 하면 $c < d$이고 $G(R) = \{se_1 : s \in \mathbb{R},\ c \le s \le d\}$이다. $f : G(R) \to \mathbb{R}$가 연속이고 $s \in [c, d]$에서의 값이 $f(se_1)$인 함수를 $\tilde{f} : [c, d] \to \mathbb{R}$라 하면, $\tilde{f}$는 연속이고 (1)의 등식은
     $$
     \begin{aligned}
     &\int_c^d \tilde{f} \\
     &\quad = \int_a^b \tilde{f}(u(t))\,|u'(t)|\,dt
     \end{aligned}
     $$
     와 같다. 곧 이 두 적분이 같다.
   - (iii) (ii)의 등식은 [[change-of-variables|치환적분]]의 (1)을 $[c, d]$, $\tilde{f}$와 $u$를 $[a, b]$로 제한한 함수에 쓴 등식 $\int_a^b \tilde{f}(u(t))\,u'(t)\,dt = \int_{u(a)}^{u(b)} \tilde{f}$와 같은 내용이다. $u$가 순증가이면 $c = u(a)$, $d = u(b)$, $|u'(t)| = u'(t)$이어서 두 등식은 글자 그대로 같고, $u$가 순감소이면 $c = u(b)$, $d = u(a)$, $|u'(t)| = -u'(t)$이어서 (ii)의 등식은 치환적분의 등식의 양변에 $-1$을 곱한 것이다.
:::

:::english
$n$ is a natural number; metrics, continuity, open sets, continuous differentiability, $Dg(x)$, invertibility, $[Dg(x)]$, $\det$, Jordan measurability, $\operatorname{vol}$ and integrals over Jordan measurable sets are as in the corresponding entries. In (1) and (2), $U \subseteq \mathbb{R}^n$ is open, $g : U \to \mathbb{R}^n$ is continuously differentiable and injective, $S \subseteq U$ is a compact Jordan measurable subset of $\mathbb{R}^n$, and $Dg(x)$ is invertible at every point $x$ of $S$.

1. (Change of variables theorem) If $f : g(S) \to \mathbb{R}$ is continuous, then $f$ is Riemann integrable on $g(S)$, the function $S \to \mathbb{R}$ with value $f(g(x))\,|\det [Dg(x)]|$ at $x$ is Riemann integrable on $S$, and $\int_{g(S)} f = \int_S f(g(x))\,|\det [Dg(x)]|\,dx$.
2. (Volume) $g(S)$ is Jordan measurable and $\operatorname{vol}(g(S)) = \int_S |\det [Dg(x)]|\,dx$.
3. ($n = 1$ and substitution) Let $I$ be an interval that is an open subset of $\mathbb{R}$, let $u : I \to \mathbb{R}$ be continuously differentiable with $u'(t) \ne 0$ for all $t \in I$, let $a < b$ with $[a, b] \subseteq I$, let $G : U_I \to \mathbb{R}^1$ be given by $G(x) = u(x_1)e_1$, and let $R = \{te_1 : a \le t \le b\}$.
   - (i) $u$ is strictly increasing or strictly decreasing on $I$; $G$ is continuously differentiable and injective, $R \subseteq U_I$ is compact and Jordan measurable, and $\det [DG(te_1)] = u'(t)$ with $DG(te_1)$ invertible for $t \in [a, b]$. So $U_I$, $G$, $R$ satisfy the hypotheses of (1) and (2).
   - (ii) With $c$, $d$ the smaller and the larger of $u(a)$, $u(b)$, we have $c < d$ and $G(R) = \{se_1 : c \le s \le d\}$. If $f : G(R) \to \mathbb{R}$ is continuous and $\tilde{f}(s) = f(se_1)$ on $[c, d]$, then $\tilde{f}$ is continuous and the equality in (1) is the equality $\int_c^d \tilde{f} = \int_a^b \tilde{f}(u(t))\,|u'(t)|\,dt$.
   - (iii) This equality says the same as the substitution rule $\int_a^b \tilde{f}(u(t))\,u'(t)\,dt = \int_{u(a)}^{u(b)} \tilde{f}$: if $u$ is strictly increasing the two are literally the same, and if $u$ is strictly decreasing the equality in (ii) is the substitution rule multiplied by $-1$.
:::

## 직관

[[change-of-variables-inequality|변수 바꾸기 부등식]]은 $\int_{g(S)} f \le \int_S f(g(x))\,|\det [Dg(x)]|\,dx$를 주었고, 등호가 아닐 수 있는 까닭은 상들이 겹칠 수 있다는 것이었습니다. $g$가 단사이면 $g$를 거꾸로 돌리는 사상 $h$가 있고, $h$도 연속미분가능하며 그 야코비 행렬식은 $g$의 것의 역수입니다. 같은 부등식을 $h$에 쓰면 $g(S)$ 위의 적분과 $S$ 위의 적분의 자리가 바뀐 부등식이 나오고, 두 부등식을 합치면 등식입니다. 부등식이 $0$ 이상인 함수에만 있었으므로, 일반 연속함수 $f$는 $0$ 이상인 두 연속함수 $f + |f|$와 $|f|$의 차로 씁니다.

$|\det [Dg(x)]|$는 $x$ 근처의 작은 상자의 부피가 $g$에 의해 몇 배가 되는지를 나타냅니다. 1변수 치환적분 $\int_a^b f(u(t))\,u'(t)\,dt = \int_{u(a)}^{u(b)} f$에서는 절댓값이 없는 대신 적분의 방향이 있습니다. (3)은 $u$가 감소하면 이 둘이 부호 하나만큼 다르게 적혔을 뿐 같은 말임을 보입니다. 다만 치환적분은 $u'$이 $0$이 되는 점이 있거나 $u$가 단조가 아니어도 성립하고, 이 항목의 (1)은 그런 경우를 다루지 않습니다.

## 증명

:::idea
$Dg$가 가역인 점 전체 $U'$은 열린집합이고, $g$를 $U'$으로 제한하면 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)에 의해 역사상 $h : g(U') \to U'$이 연속미분가능하고 $\det [Dh(y)] = \bigl(\det [Dg(h(y))]\bigr)^{-1}$입니다. 변수 바꾸기 부등식을 $g$에 쓰면 $\le$, $h$와 $g(S)$, 함수 $f(g(x))\,|\det [Dg(x)]|$에 쓰면 $\ge$입니다.
:::

:::hint
$h$에 부등식을 쓸 때 피적분함수는 $y \in g(S)$에서 $f(g(h(y)))\,|\det [Dg(h(y))]|\,|\det [Dh(y)]|$이고, $g(h(y)) = y$와 $|a|\,|a^{-1}| = 1$에 의해 이것은 $f(y)$입니다. 또 $h(g(S)) = S$입니다.
:::

:::proof
"부등식 ($n$)"은 [[change-of-variables-inequality]], "역함수 ($n$)"은 [[k-times-differentiable-inverse-function-theorem]], "상 ($n$)"은 [[image-of-jordan-measurable-set]], "적분 ($n$)"은 [[integral-over-a-jordan-measurable-set]], "성질 ($n$)"은 [[properties-of-integral-over-jordan-sets]], "낮은 차원 ($n$)"은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]], "일치 ($n$)"은 [[derivative-in-one-variable-and-total-derivative]]의 번호이다.

**1의 증명.** 부등식 (1)에 의해 $g(S)$는 콤팩트이고 조르당 가측이며, 연속함수 $f : g(S) \to \mathbb{R}$는 $g(S)$ 위에서 리만 적분가능하고, $x$에서의 값이 $f(g(x))\,|\det [Dg(x)]|$인 함수 $\psi_f : S \to \mathbb{R}$는 연속이며 $S$ 위에서 리만 적분가능하다. $\psi_f$는 이 증명 안의 이름이다.

*(가) 역사상.* $U' = \{x \in U : Dg(x) \text{가 가역이다}\}$라 하자. 상 (2)에 의해 $U'$은 열린집합이고, 제한 $g' = g|_{U'}$은 연속미분가능하며 모든 $x \in U'$에서 $Dg'(x) = Dg(x)$는 가역이다. $g$가 단사이므로 $g'$도 단사이다. 가정에 의해 $S \subseteq U'$이다. 역함수 (4)를 $U'$과 $g'$에 쓰면 $g(U') = g'(U')$은 열린집합이고, 역함수 $h : g(U') \to U'$을 $g(U')$에서 $\mathbb{R}^n$으로의 사상으로 보면 $h$는 연속미분가능하며, 모든 $y \in g(U')$에서 $\det [Dh(y)] = \bigl(\det [Dg(h(y))]\bigr)^{-1} \ne 0$이다. [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)의 (iii)에 의해 가역이 아닌 선형사상의 행렬식은 $0$이므로, 모든 $y \in g(U')$에서 $Dh(y)$는 가역이다. $h$가 $g'$의 역함수이므로([[inverse-function]]) $x \in U'$이면 $h(g(x)) = x$이고, $y \in g(U')$이면 $h(y) \in U'$이고 $g(h(y)) = y$이다. 특히 $S \subseteq U'$이므로 $h(g(S)) = S$이고, $g(S) \subseteq g(U')$이다.

*(나) $0$ 이상인 $f$.* $f$가 연속이고 $g(S)$의 모든 점에서 $0 \le f(y)$라 하자. 부등식 (2)에 의해
$$
\int_{g(S)} f \le \int_S \psi_f
$$
이다. 반대 방향을 보이려고 부등식을 열린집합 $g(U')$, 사상 $h$, 콤팩트 조르당 가측 집합 $g(S) \subseteq g(U')$에 쓴다. (가)에 의해 $g(S)$의 모든 점에서 $Dh(y)$는 가역이다. $h(g(S)) = S$ 위의 함수 $\psi_f$는 연속이고 $f \ge 0$과 [[absolute-value]]의 (2)에 의해 $0$ 이상이므로, 부등식 (2)에 의해
$$
\begin{aligned}
&\int_S \psi_f \\
&\quad \le \int_{g(S)} \psi_f(h(y))\,|\det [Dh(y)]|\,dy
\end{aligned}
$$
이다. $y \in g(S)$이면 $g(h(y)) = y$이므로 $\psi_f(h(y)) = f(y)\,|\det [Dg(h(y))]|$이다. $a = \det [Dg(h(y))]$로 두면 $a \ne 0$이고 (가)에 의해 $\det [Dh(y)] = a^{-1}$이며, [[absolute-value]]의 (9)에 의해 $|a^{-1}| = |a|^{-1}$이므로 $|a|\,|a^{-1}| = 1$이다. 그래서 오른쪽 피적분함수의 $y$에서의 값은 $f(y)$이고, 두 함수 $g(S) \to \mathbb{R}$가 같으므로 오른쪽 적분은 $\int_{g(S)} f$이다. 두 부등식을 [[real-order-axioms]]로 합치면 $\int_{g(S)} f = \int_S \psi_f$이다.

*(다) 일반 연속함수.* $f : g(S) \to \mathbb{R}$가 연속이라 하자. $y$에서의 값이 $|f(y)|$인 함수 $|f|$는 연속이다. $y_0 \in g(S)$와 양수 $\varepsilon$에 대하여 $d(y, y_0) < \delta$인 $g(S)$의 모든 $y$에서 $|f(y) - f(y_0)| < \varepsilon$인 양수 $\delta$가 있고([[continuity-in-metric-spaces]]의 (1)), [[triangle-inequality|삼각부등식]]의 (2)에 의해 그런 $y$에서 $\bigl||f(y)| - |f(y_0)|\bigr| < \varepsilon$이기 때문이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 $p = f + |f|$도 연속이다. [[absolute-value]]의 (6)에 의해 $-f(y) \le |f(y)|$이므로 $0 \le p(y)$이고, 그 항목의 (2)에 의해 $0 \le |f(y)|$이다. (나)를 $p$와 $|f|$에 쓰면
$$
\begin{gathered}
\int_{g(S)} p = \int_S \psi_p, \\
\int_{g(S)} |f| = \int_S \psi_{|f|}
\end{gathered}
$$
이다. $f = p - |f|$이고 $S$의 모든 점에서 $\psi_f(x) = \psi_p(x) - \psi_{|f|}(x)$이므로, 성질 (1)을 $g(S)$와 $S$에 쓰면
$$
\begin{aligned}
\int_{g(S)} f &= \int_{g(S)} p - \int_{g(S)} |f| \\
&= \int_S \psi_p - \int_S \psi_{|f|} = \int_S \psi_f
\end{aligned}
$$
이다.

**2의 증명.** $g(S)$는 (1)의 증명 첫머리에서 조르당 가측이다. $f$를 값이 $1$인 상수함수 $g(S) \to \mathbb{R}$로 두면 $f$는 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)), 적분 (4)에 의해 $\int_{g(S)} f = \operatorname{vol}(g(S))$이며, $\psi_f(x) = |\det [Dg(x)]|$이다. (1)이 (2)의 등식이다.

**3의 증명.** (i) *단조.* $u$가 연속미분가능하므로 $u'$은 $I$ 위의 연속함수이다. $u'(s) > 0$이고 $u'(t) < 0$인 $I$의 원소 $s$, $t$가 있다고 하자. $s \ne t$이고, $p$, $q$를 $s$와 $t$ 가운데 작은 것과 큰 것이라 하면 [[interval]]의 (4)에 의해 $[p, q] \subseteq I$이다. [[intermediate-value-theorem|사잇값 정리]]의 (3)을 $u'$과 $y = 0$에 쓰면 $u'(r) = 0$인 $r \in [p, q]$가 있어 가정에 어긋난다. 그래서 [[real-order-axioms]]에 의해 $I$의 모든 $t$에서 $0 < u'(t)$이거나, $I$의 모든 $t$에서 $u'(t) < 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 앞의 경우 $u$는 순증가이고 뒤의 경우 순감소이며, [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2)에 의해 $u$는 단사이다.

*$G$.* 일치 (1)의 (i)에 의해 $U_I$는 $\mathbb{R}^1$의 열린집합이다. $G$는 일치의 옮긴 사상 $\hat{u}$에 대하여 모든 점에서 값이 $\hat{u}(x)e_1$인 사상, 곧 [[total-derivative|전미분]]의 $\hat{u}e_1$이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (4)의 (ii)에 의해 $\hat{u}$는 연속미분가능하고, 그 항목의 정의에 의해 $G = \hat{u}e_1$이 연속미분가능하다. $x, y \in U_I$이고 $G(x) = G(y)$이면 $1$에서의 값을 비교해 $u(x_1) = u(y_1)$이고, $u$가 단사이므로 $x_1 = y_1$이며, 일치 (1)의 (i)에 의해 $x = x_1e_1 = y_1e_1 = y$이다. 그래서 $G$는 단사이다.

*$R$.* $t \in [a, b]$이면 $t \in I$이므로 일치 (1)의 (i)에 의해 $te_1 \in U_I$이고, $R \subseteq U_I$이다. 낮은 차원 (1)의 (i)에 의해 $R$는 비퇴화 닫힌 상자이고, [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 콤팩트이며, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이다.

*전미분.* $t \in [a, b]$이면 일치 (3)에 의해 모든 $h \in \mathbb{R}^1$에서 $DG(te_1)h = u'(t)h_1e_1$이고, 특히 $DG(te_1)e_1 = u'(t)e_1$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]에 의해 $[DG(te_1)]$은 유일한 성분이 $u'(t)$인 $1 \times 1$ 행렬이고, [[determinant|행렬식]]의 (2)에 의해 $\det [DG(te_1)] = u'(t) \ne 0$이다. [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)의 (iii)에 의해 가역이 아닌 선형사상의 행렬식은 $0$이므로 $DG(te_1)$은 가역이다. $R$의 모든 점은 $t \in [a, b]$인 $te_1$이므로 $R$의 모든 점에서 $DG$가 가역이다.

(ii) $u$가 순증가인 경우를 보이고, 순감소이면 $u(a)$와 $u(b)$의 자리를 바꿔 같게 한다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (1)에 의해 $u(a) < u(b)$이고, $t \in [a, b]$이면 $u(a) \le u(t) \le u(b)$이다. 거꾸로 $u(a) \le s \le u(b)$이면, $u$는 [[continuously-differentiable|연속미분가능한 함수]]의 (1)에 의해 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (3)과 (2)에 의해 $u(t) = s$인 $t \in [a, b]$가 있다. 그래서 $c = u(a)$, $d = u(b)$이고 $\{u(t) : t \in [a, b]\} = [c, d]$이다. $G(te_1) = u(t)e_1$이므로 $G(R) = \{se_1 : c \le s \le d\}$이고, 낮은 차원 (1)의 (i)에 의해 $G(R)$도 비퇴화 닫힌 상자이다.

$s \in [c, d]$에서의 값이 $se_1$인 함수 $[c, d] \to \mathbb{R}^1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 거리를 보존하므로 연속이고([[continuity-in-metric-spaces]]의 (1)에서 $\delta = \varepsilon$. $[c, d]$의 부분공간 거리의 거리위상은 [[metric-subspace-topology]]의 (1)에 의해 부분공간 위상이다), [[subspace-and-continuity]]의 (3)의 (i)에 의해 그 값이 모두 드는 $G(R)$로의 함수로 보아도 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\tilde{f}$는 거리공간의 뜻으로 연속이고, [[continuity-agrees-with-analysis]]의 (3)에 의해 [[continuous-function|연속함수]]의 뜻으로도 연속이다.

(1)에 의해 $f$는 $G(R)$ 위에서 리만 적분가능하다. $G(R)$는 비퇴화 닫힌 상자이므로 적분 (2)에 의해 이것은 상자 위의 리만 적분가능과 같고 두 적분이 같다. 낮은 차원 (1)의 (iv)를 상자 $G(R)$, $f$와 $\tilde{f}$에 쓰면 $\int_{G(R)} f = \int_c^d \tilde{f}$이다. 같은 방법으로, (1)의 $R$ 위의 함수 $\psi_f$는 $t \in [a, b]$에서 $\psi_f(te_1) = f(u(t)e_1)\,|u'(t)| = \tilde{f}(u(t))\,|u'(t)|$이므로, 낮은 차원 (1)의 (iv)를 상자 $R$, $\psi_f$와 $t$에서의 값이 $\tilde{f}(u(t))\,|u'(t)|$인 함수 $[a, b] \to \mathbb{R}$에 쓰면 $\int_R \psi_f = \int_a^b \tilde{f}(u(t))\,|u'(t)|\,dt$이다. 그래서 (1)의 등식 $\int_{G(R)} f = \int_R \psi_f$는 (ii)의 등식과 같다.

(iii) [[continuously-differentiable|연속미분가능한 함수]]의 (2)에 의해 $u|_{[a, b]}$는 연속미분가능하고 그 도함수는 $u'|_{[a, b]}$이며, (ii)에 의해 $[a, b]$의 모든 $t$에서 $u(t) \in [c, d]$이다. 그래서 [[change-of-variables|치환적분]]의 (1)을 $[c, d]$, 연속함수 $\tilde{f}$, $u|_{[a, b]}$에 쓸 수 있고, 그 등식은 $\int_a^b \tilde{f}(u(t))\,u'(t)\,dt = \int_{u(a)}^{u(b)} \tilde{f}$이다. $u$가 순증가이면 $u'(t) > 0$이어서 [[absolute-value]]의 정의에 의해 $|u'(t)| = u'(t)$이고 $u(a) = c$, $u(b) = d$이므로 두 등식은 같다. $u$가 순감소이면 $u'(t) < 0$이어서 $|u'(t)| = -u'(t)$이고, $u(a) = d$, $u(b) = c$이다. [[oriented-integral|방향 있는 적분]]의 정의에 의해 $\int_{u(a)}^{u(b)} \tilde{f} = \int_d^c \tilde{f} = -\int_c^d \tilde{f}$이고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_a^b \tilde{f}(u(t))\,(-u'(t))\,dt = -\int_a^b \tilde{f}(u(t))\,u'(t)\,dt$이다. 그래서 (ii)의 등식은 치환적분의 등식의 양변에 $-1$을 곱한 것이다.
:::

## 예시와 반례

:::counterexample[두 상자를 한 집합으로 보내는 사상에서 깨지는 등호]
[[change-of-variables-inequality|변수 바꾸기 부등식]]의 예시 '두 상자를 한 집합으로 보내는 사상'의 $g$와 $S$를 봅시다. $g$는 연속미분가능하고 $S$의 모든 점에서 $Dg(x)$가 가역이며, $S$는 콤팩트이고 조르당 가측이지만, $g(-x) = g(x)$이므로 $g$는 단사가 아닙니다. 그 예시에서 $\operatorname{vol}(g(S)) \le \int_S |\det [Dg(x)]|\,dx - 4$였으므로 이 $g$와 $S$에서 (2)의 등식은 성립하지 않고, 값이 $1$인 상수함수 $f$에서 (1)의 등식도 성립하지 않습니다. (1), (2)에서 단사라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1) 의 f 가 0 이상일 필요가 있는가?]
없습니다. 0 이상이라는 가정은 [[change-of-variables-inequality|변수 바꾸기 부등식]]의 (2)에 있었고, 증명의 (나)는 그 경우만 다룹니다. (다)에서 일반 연속함수 $f$를 $0$ 이상인 두 연속함수 $f + |f|$와 $|f|$의 차로 쓰고 적분의 선형성으로 합칩니다. 부등식 쪽에서 $0 \le f$가 필요했던 까닭은 상들의 겹침이었는데, $g$가 단사이면 등식이므로 빼기를 해도 됩니다.
:::

:::check[u(t) = t² 를 (−1, 2) 위에서, [a, b] = [−1/2, 1] 로 두면 (3) 을 쓸 수 있는가?]
쓸 수 없습니다. $u'(t) = 2t$는 $t = 0$에서 $0$이므로 (3)의 가정이 맞지 않고, $u(-1/2) = u(1/2) = 1/4$이므로 $u$는 $[a, b]$에서 단사도 아닙니다. 그래도 [[change-of-variables|치환적분]]의 (1)은 성립합니다. 연속함수 $\tilde{f}$에 대하여 $\int_{-1/2}^{1} \tilde{f}(t^2)\,2t\,dt = \int_{1/4}^{1} \tilde{f}$이고, 이 등식은 $t^2$이 $[-1/2, 0]$에서 $[0, 1/4]$를 한 번 내려가고 $[0, 1/2]$에서 다시 올라가며 방향 있는 적분끼리 지워지는 것까지 셉니다. 한편 $\int_{-1/2}^{1} \tilde{f}(t^2)\,|2t|\,dt$는 $\tilde{f} = 1$이면 $1/4 + 1 = 5/4$이고 $\int_0^1 1 = 1$과 다르므로, 절댓값을 붙인 꼴은 이 $u$에서 성립하지 않습니다.
:::
