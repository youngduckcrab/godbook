---
title: 연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠
title_en: Continuously Differentiable Maps Are Locally Lipschitz in the State Variable
aliases: [연속미분가능하면 국소 립시츠, C¹ 이면 국소 립시츠, continuously differentiable implies locally Lipschitz, C1 implies locally Lipschitz]
kind: lemma
field: ordinary-differential-equations
msc: ["34A12", "26A16"]
level: undergrad
proof: full
summary: "ℝⁿ 의 열린집합 W 위의 연속미분가능한 사상 G : W → ℝⁿ 은 W 안의 닫힌 공 위에서 ‖DG‖_op 의 최댓값을 상수로 하는 립시츠 사상이다. 그래서 (t, x) 에서의 값이 G(x) 인 자율 꼴의 함수는 연속이고 상태 변수에 대하여 국소 립시츠이며, G 는 W 의 모든 콤팩트 부분집합 위에서 립시츠이다."
requires: [function-composition, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, square-root-exists, power-function-is-continuous, real-function-space, standard-basis, linear-map, norm-in-inner-product-space, euclidean-metric-on-rn, metric-space-examples, open-ball, open-set-in-metric-space, continuous-map, composition-of-continuous-maps, lipschitz-map, compact-space, continuous-image-of-compact, heine-borel-in-rn, operator-norm, operator-norm-properties, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, mean-value-inequality, system-of-first-order-equations, lipschitz-in-the-state-variable, equilibrium-and-stability]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "1.3절 First order autonomous equations, 예의 결론 문단 (p.11); 1.5절 Qualitative analysis of first-order equations, 식 (1.69)와 그 뒤 문단 (p.27); 2.2절 The basic existence and uniqueness result, Theorem 2.2 뒤 문단 (p.38), 연습문제 2.5 (pp.38–39), 연습문제 2.6 (p.39); 2.5절 Regular perturbation theory, 연습문제 2.17 (p.50)"
    checked: original
    note: "(3)은 출처가 (1.69) 뒤(p.27)에서 'it will hold if f has a continuous partial derivative with respect to x by the mean value theorem' 이라고 적고, 2.2절(p.38)에서 'f ∈ C¹(U, ℝⁿ) implies that f is locally Lipschitz continuous in the second argument, uniformly with respect to the first' 라고 다시 적은 사실을 자율 꼴 F(t, x) = G(x) 로 좁힌 것이다. 출처는 이것을 연습문제 2.5(pp.38–39)로 남긴다: 그 연습문제는 f ∈ C¹(ℝᵐ, ℝⁿ) 에 대해 |f(y) − f(x)| ≤ sup_{ε∈[0,1]} ‖∂f/∂x(x + ε(y − x))‖ |x − y| 를 보이고, 그로부터 U ⊆ ℝⁿ⁺¹ 위의 C¹ 함수가 국소 립시츠임을 끌어내라고 한다(힌트: m = n = 1 부터). 이 항목의 (1)은 그 부등식을 닫힌 공 위에서 쓴 꼴이고, 상수 M 은 출처의 선분 위 상한 대신 닫힌 공 전체 위의 최댓값이다. (3)의 증명은 사이트의 평균값 부등식과 상태 변수에 대한 립시츠 조건의 (5)의 (ii)로 쓴 것이다. 출처는 정의역을 ℝⁿ⁺¹ 의 열린집합으로 두고, 이 항목은 ℝ × ℝⁿ 에 최대 거리를 준 연립 1계 미분방정식과 그 해 항목의 약속을 따르며 D 가 열린집합이 아니어도 된다. 반례 '√|x₁| 꼴의 사상은 원점 근처에서 립시츠가 아니다'의 함수는 출처 연습문제 2.6 (ii)(p.39)의 f(x) = |x|^{1/2} 를 첫 성분에 둔 것이고, 출처는 1.3절(p.11)에서 √|x| 가 0 에서 미분가능하지 않은 것이 해의 유일성을 깨뜨리는 까닭이라고 적는다. 예시 'x₁′ = x₂, x₂′ = −x₁³ 의 닫힌 공 위의 상수'의 방정식은 출처 연습문제 2.17(p.50)의 ẍ + x + εx³ = 0 과 같은 꼴의 2계 방정식을 연립으로 쓴 것이다."
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.1소절 Bounding the derivative, Proposition 8.4.2 와 그 증명 (p.46), Example 8.4.3 (p.47); 8.4.3소절 Exercises, Exercise 8.4.10 (p.50)"
    checked: original
    note: "출처 Proposition 8.4.2(p.46)는 볼록 열린집합 U 위에서 ‖f′(p)‖ ≤ M 인 미분가능한 함수가 M-립시츠라는 것이고, (1)은 이것을 닫힌 공(볼록이지만 열린집합이 아니다)에서 쓰도록 사이트의 평균값 부등식 (4)를 거친다. 출처 Example 8.4.3(p.47)은 볼록이 아닌 열린집합 위에서는 도함수가 유계여도 립시츠가 아닐 수 있다는 예이다. (4)가 콤팩트 부분집합 위의 립시츠만 말하고 W 전체 위의 립시츠를 말하지 않는 것과 같은 방향의 주의이다. 출처 Exercise 8.4.10(p.50)은 열린집합 U 위에서 ‖f′(p)‖ ≤ M 이고 K ⊂ U 가 콤팩트이면 K 의 모든 p, q 에서 ‖f(p) − f(q)‖ ≤ M′‖p − q‖ 인 M′ 이 있음을 보이라고 하며 Proposition 8.4.2 와 비교하라고 한다. 이 항목의 (4)는 같은 결론을 연속미분가능한 G 에 대해 진술한 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$과 그 노름 $\lVert \cdot \rVert$, 유클리드 거리, $\mathbb{R} \times \mathbb{R}^n$의 최대 거리 $d$와 그 부분집합의 부분공간 거리는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 미분가능과 전미분 $DG(x)$는 [[total-derivative|전미분]]의 것이고, 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이며, 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이다. 상태 변수에 대한 립시츠와 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다. 아래에서 $W$는 $\mathbb{R}^n$의 열린집합이고 $G : W \to \mathbb{R}^n$은 연속미분가능한 사상이다.

1. (닫힌 공 위의 상수) $x_0 \in W$이고 $r$이 양수이며 $C(x_0, r) \subseteq W$라 하자. 그러면 실수의 집합 $\{\lVert DG(x) \rVert_{\mathrm{op}} : x \in C(x_0, r)\}$은 최댓값을 갖는다. 그 최댓값을 $M$이라 하면 $0 \le M$이고, $C(x_0, r)$의 모든 점 $x$, $y$에서
   $$
   \lVert G(x) - G(y) \rVert \le M \lVert x - y \rVert
   $$
   이다.
2. (닫힌 공을 잡기) $x_0 \in W$이면 $C(x_0, r) \subseteq W$인 양수 $r$이 있다. $B(x_0, s) \subseteq W$인 양수 $s$에 대하여 $r = s/2$가 그런 수이다.
3. (자율 꼴은 국소 립시츠) $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고 $D$의 모든 점 $(t, x)$에서 $x \in W$라 하자. $(t, x) \in D$에서의 값이 $G(x)$인 함수 $F : D \to \mathbb{R}^n$은 연속이고 상태 변수에 대하여 국소 립시츠이다. $D$가 열린집합이라는 것은 가정하지 않는다. 특히 $D = \mathbb{R} \times W$로 둘 수 있고, $\mathbb{R} \times W$는 $(\mathbb{R} \times \mathbb{R}^n, d)$의 열린집합이다.
4. (콤팩트 집합 위의 립시츠) $K$가 $W$의 콤팩트 부분집합이면 $0 \le L$인 실수 $L$이 있어, $K$의 모든 점 $x$, $y$에서 $\lVert G(x) - G(y) \rVert \le L \lVert x - y \rVert$이다. 또 $G$는 연속이다. 따라서 $G$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고, 그 항목의 $F_G$는 (3)에서 $D = \mathbb{R} \times W$로 둔 $F$이다.
:::

:::english
$n$ is a natural number, and $\mathbb{R}^n$ with its norm $\lVert \cdot \rVert$, the Euclidean metric, the max metric $d$ on $\mathbb{R} \times \mathbb{R}^n$, and the subspace metric on its subsets are those of the entry on systems of first-order differential equations. Open balls $B(p, r)$ and closed balls $C(p, r)$, open sets, and compact subsets are those of their entries. Continuity is that of the entry on continuous maps between topological spaces. Differentiability and the total derivative $DG(x)$ are those of the entry on the total derivative, continuous differentiability is that of the entry on continuously differentiable maps, and the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ is that of its entry. Lipschitz continuity and local Lipschitz continuity in the state variable are those of the entry on the Lipschitz condition in the state variable. Below, $W$ is an open set in $\mathbb{R}^n$ and $G : W \to \mathbb{R}^n$ is a continuously differentiable map.

1. (The constant on a closed ball) Let $x_0 \in W$, let $r$ be positive, and suppose $C(x_0, r) \subseteq W$. Then the set of real numbers $\{\lVert DG(x) \rVert_{\mathrm{op}} : x \in C(x_0, r)\}$ has a maximum. If $M$ denotes this maximum, then $0 \le M$, and for all points $x$, $y$ of $C(x_0, r)$,
   $$
   \lVert G(x) - G(y) \rVert \le M \lVert x - y \rVert.
   $$
2. (Choosing a closed ball) If $x_0 \in W$, then there is a positive $r$ with $C(x_0, r) \subseteq W$. For a positive $s$ with $B(x_0, s) \subseteq W$, the number $r = s/2$ is such a number.
3. (The autonomous form is locally Lipschitz) Let $D \subseteq \mathbb{R} \times \mathbb{R}^n$ and suppose $x \in W$ for every point $(t, x)$ of $D$. The function $F : D \to \mathbb{R}^n$ whose value at $(t, x) \in D$ is $G(x)$ is continuous and locally Lipschitz in the state variable. It is not assumed that $D$ is open. In particular one may take $D = \mathbb{R} \times W$, and $\mathbb{R} \times W$ is an open set of $(\mathbb{R} \times \mathbb{R}^n, d)$.
4. (Lipschitz on compact sets) If $K$ is a compact subset of $W$, then there is a real number $L$ with $0 \le L$ such that $\lVert G(x) - G(y) \rVert \le L \lVert x - y \rVert$ for all points $x$, $y$ of $K$. Moreover, $G$ is continuous. Hence $G$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability, and the $F_G$ of that entry is the $F$ of (3) with $D = \mathbb{R} \times W$.
:::

## 직관

상태 변수에 대한 립시츠 조건은 "두 상태가 가까우면 속도도 그만큼 가깝다"는 것을 상수 하나로 말합니다. 연속미분가능한 사상은 점마다 선형사상 $DG(x)$로 어림되고, 그 선형사상이 길이를 늘리는 비율의 최대가 $\lVert DG(x) \rVert_{\mathrm{op}}$입니다. 두 점을 잇는 선분 위에서 이 비율이 $M$을 넘지 않으면 두 값의 차이도 두 점 사이 거리의 $M$배를 넘지 않는다는 것이 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]이고, (1)은 그것을 닫힌 공에 쓴 것입니다.

$M$이 있으려면 $\lVert DG(x) \rVert_{\mathrm{op}}$가 공 위에서 유계여야 합니다. 여기서 두 가정이 쓰입니다. $DG$가 연속이어서 $\lVert DG(x) \rVert_{\mathrm{op}}$가 연속함수이고, 닫힌 공이 콤팩트이어서 그 연속함수가 최댓값을 갖습니다. 공은 볼록이어서 두 점을 잇는 선분이 공 안에 머물고, 그래서 선분 위의 모든 점에서 같은 $M$을 쓸 수 있습니다.

(3)의 함수 $F$는 시각 $t$를 보지 않으므로, 같은 시각의 두 점을 견주는 것은 $G$의 두 값을 견주는 것과 같습니다. 점마다 그 근처의 닫힌 공에서 (1)의 상수를 얻으면, [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (5)의 (ii)가 점마다의 상수를 콤팩트 집합 전체의 상수로 바꾸어 줍니다. 상수는 공마다 다를 수 있어서, 한 상수가 $W$ 전체에서 통한다는 것은 이 보조정리가 말하지 않습니다(반례).

## 증명

:::idea
닫힌 공 위에서 $x$에서의 값이 $\lVert DG(x) \rVert_{\mathrm{op}}$인 연속함수의 최댓값을 $M$으로 잡고 평균값 부등식을 쓴다. 자율 꼴의 국소 립시츠는 점마다의 공으로 판정하고, 콤팩트 집합 위의 립시츠는 그 집합을 시각 $0$에 올려 국소 립시츠에서 꺼낸다.
:::

:::hint
$DG : W \to L(\mathbb{R}^n, \mathbb{R}^n)$이 연속이면 실숫값 함수 $\lVert DG(\cdot) \rVert_{\mathrm{op}}$도 연속입니다. 닫힌 공은 하이네–보렐 정리로 콤팩트입니다.
:::

:::hint
$(t, x)$가 점 $(t_0, x_0)$의 최대 거리 공 $B((t_0, x_0), r)$에 들면 $\lVert x - x_0 \rVert < r$입니다. 그래서 같은 시각의 두 점의 상태는 둘 다 $C(x_0, r)$에 듭니다.
:::

:::hint
$x$를 $(0, x)$로 보내는 사상은 거리를 바꾸지 않습니다. 콤팩트 집합의 연속인 상은 콤팩트입니다.
:::

:::proof
"립시츠 (5)"처럼 쓴 것은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 번호이고, "공 (2)"는 [[open-ball]], "평균값 (4)"는 [[mean-value-inequality|볼록집합 위의 평균값 부등식]], "노름의 성질 (4)"는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]], "연산자 노름 (1)"은 [[operator-norm|선형사상의 연산자 노름]], "하이네–보렐 (3)"은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]], "립시츠 사상 (3)"은 [[lipschitz-map|거리공간 사이의 립시츠 사상]], "합성 (1)"은 [[composition-of-continuous-maps|연속함수의 합성]], "연속미분 (3)"은 [[continuously-differentiable-map|연속미분가능한 사상]]의 번호이다. $W$에는 $\mathbb{R}^n$의 부분공간 거리를 준다. $0 \le a$인 실수 $a$에서 $\max\{0, a\} = a$이고, 모든 실수 $a$, $b$에서 $b \le \max\{a, b\}$이다.

**(2)의 증명.** $W$가 열린집합이므로 [[open-set-in-metric-space]]의 정의에 의해 $B(x_0, s) \subseteq W$인 양수 $s$가 있다. $r = s/2$로 두면 $0 < r < s$이므로 공 (2)에 의해 $C(x_0, r) \subseteq B(x_0, s) \subseteq W$이다.

**(1)의 증명.** $Q = C(x_0, r)$로 두자. 하이네–보렐 (3)에 의해 $Q$는 $\mathbb{R}^n$의 콤팩트 부분집합이고, 공 (1)에 의해 $x_0 \in Q$이므로 $Q \ne \emptyset$이다. 연속미분가능의 정의에 의해 $G$는 $W$에서 미분가능하고 $DG : W \to L(\mathbb{R}^n, \mathbb{R}^n)$은 연속이다. 그러므로 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (ii)(거리공간 $X$를 $W$로 둔다)에 의해, $x$에서의 값이 $\lVert DG(x) \rVert_{\mathrm{op}}$인 함수 $h : W \to \mathbb{R}$는 연속이다. $x \in Q$에서의 값이 $x$인 사상 $j : Q \to W$는 $Q$와 $W$의 부분공간 거리가 둘 다 $\lVert x - y \rVert$이므로 $1$-립시츠이고, 립시츠 사상 (3)에 의해 연속이다. 합성 (1)에 의해 $h \circ j : Q \to \mathbb{R}$는 연속이다. 하이네–보렐 정리의 (4)에 의해 모든 $x \in Q$에서 $h(x) \le h(c)$인 점 $c \in Q$가 있다. $h(c)$는 집합 $\{\lVert DG(x) \rVert_{\mathrm{op}} : x \in Q\}$의 원소이고 그 상계이므로 이 집합의 최댓값이다([[upper-bound-and-supremum|상계와 상한]]). $M = h(c)$로 두면 연산자 노름 (1)에 의해 $0 \le M$이다.

$x \in Q$이면 노름의 성질 (4)에 의해 $\lVert DG(x) - o \rVert_{\mathrm{op}} = d_{\mathrm{op}}(DG(x), o) = \lVert DG(x) \rVert_{\mathrm{op}} \le M$이다. $Q \subseteq W$이고 $G$는 $Q$의 모든 점에서 미분가능하며 $C(x_0, r) \subseteq W$이므로, 평균값 (4)를 $A = C(x_0, r)$, $T = o$로 쓰면 $Q$의 모든 점 $x$, $y$에서 $\lVert G(x) - G(y) \rVert \le M \lVert x - y \rVert$이다.

**(3)의 증명.** $(t, x) \in D$에서의 값이 $x$인 사상 $\pi : D \to W$를 생각하자. $D$의 두 점 $(t, x)$, $(s, y)$에서 $\lVert \pi(t, x) - \pi(s, y) \rVert = \lVert x - y \rVert \le \max\{|t - s|, \lVert x - y \rVert\} = d((t, x), (s, y))$이므로 $\pi$는 $1$-립시츠이고, 립시츠 사상 (3)에 의해 연속이다. 연속미분 (3)에 의해 $G$는 연속이고 $F = G \circ \pi$이므로, 합성 (1)에 의해 $F$는 연속이다.

$p = (t_0, x_0) \in D$라 하자. 가정에 의해 $x_0 \in W$이므로 (2)에 의해 $C(x_0, r) \subseteq W$인 양수 $r$이 있고, (1)에 의해 $0 \le M$인 실수 $M$이 있어 $C(x_0, r)$의 모든 점 $x$, $y$에서 $\lVert G(x) - G(y) \rVert \le M \lVert x - y \rVert$이다. $(t, x)$, $(t, y)$가 $D \cap B(p, r)$의 같은 시각의 두 점이면, $\lVert x - x_0 \rVert \le d((t, x), p) < r$이므로 $x \in B(x_0, r)$이고 공 (1)에 의해 $x \in C(x_0, r)$이다. 같은 까닭으로 $y \in C(x_0, r)$이다. 그러므로
$$
\begin{aligned}
&\lVert F(t, x) - F(t, y) \rVert \\
&\quad = \lVert G(x) - G(y) \rVert \\
&\quad \le M \lVert x - y \rVert
\end{aligned}
$$
이다. 곧 $F$는 $D \cap B(p, r)$ 위에서 상태 변수에 대하여 $M$-립시츠이다. $F$는 연속이므로 립시츠 (5)의 (ii)에 의해 $F$는 상태 변수에 대하여 국소 립시츠이다.

$D = \mathbb{R} \times W$이면 그 모든 점 $(t, x)$에서 $x \in W$이므로 위의 논증을 쓸 수 있다. $(t, x) \in \mathbb{R} \times W$이면 $B(x, s) \subseteq W$인 양수 $s$가 있고, $d((t, x), (t', y)) < s$이면 $\lVert x - y \rVert \le d((t, x), (t', y)) < s$이므로 $y \in W$, 곧 $(t', y) \in \mathbb{R} \times W$이다. 따라서 $B((t, x), s) \subseteq \mathbb{R} \times W$이고, [[open-set-in-metric-space]]의 정의에 의해 $\mathbb{R} \times W$는 열린집합이다.

**(4)의 증명.** (3)의 $D = \mathbb{R} \times W$와 그 $F$를 쓴다. $x \in W$에서의 값이 $(0, x)$인 사상 $\iota_0 : W \to \mathbb{R} \times W$는 $d(\iota_0(x), \iota_0(y)) = \max\{0, \lVert x - y \rVert\} = \lVert x - y \rVert$이므로 $1$-립시츠이고, 립시츠 사상 (3)에 의해 연속이다. $K$가 $W$의 콤팩트 부분집합이면 [[continuous-image-of-compact|콤팩트 집합의 연속인 상]]의 (1)에 의해 $\iota_0(K) = \{(0, x) : x \in K\}$는 $\mathbb{R} \times W$의 콤팩트 부분집합이다. (3)에 의해 $F$는 상태 변수에 대하여 국소 립시츠이므로, $F$가 $\iota_0(K)$ 위에서 상태 변수에 대하여 $L$-립시츠인 실수 $L$이 있고 정의에 의해 $0 \le L$이다. $x$, $y \in K$이면 $(0, x)$, $(0, y)$는 $\iota_0(K)$의 같은 시각의 두 점이므로
$$
\begin{aligned}
&\lVert G(x) - G(y) \rVert \\
&\quad = \lVert F(0, x) - F(0, y) \rVert \\
&\quad \le L \lVert x - y \rVert
\end{aligned}
$$
이다. $G$의 연속은 연속미분 (3)이다. 이 둘이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정이고, 그 항목의 $F_G$는 $(t, x) \in \mathbb{R} \times W$에서의 값이 $G(x)$인 함수이므로 (3)의 $F$와 같다. $\blacksquare$
:::

## 예시와 반례

:::example[x₁′ = x₂, x₂′ = −x₁³ 의 닫힌 공 위의 상수]
$n = 2$, $W = \mathbb{R}^2$이고 $G(x) = (x_2, -x_1^3)$이라 하자. 편도함수는 $\partial_1 G(x) = (0, -3x_1^2)$, $\partial_2 G(x) = (1, 0)$이고 둘 다 연속이므로, [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $G$는 연속미분가능하다. [[jacobian-matrix|야코비 행렬]]의 (3)에 의해 $h \in \mathbb{R}^2$에서
$$
\begin{aligned}
DG(x)h &= h_1 \partial_1 G(x) + h_2 \partial_2 G(x) \\
&= (h_2,\ -3x_1^2 h_1)
\end{aligned}
$$
이다. $c = \max\{1, 3x_1^2\}$로 두면 $\lVert DG(x)h \rVert^2 = h_2^2 + 9x_1^4 h_1^2 \le c^2(h_1^2 + h_2^2)$이므로 $\lVert DG(x)h \rVert \le c\lVert h \rVert$이고, $h = e_2$이면 $\lVert DG(x)e_2 \rVert = 1$, $h = e_1$이면 $\lVert DG(x)e_1 \rVert = 3x_1^2$이다. [[operator-norm|선형사상의 연산자 노름]]의 (2)와 (5)의 (i)에 의해 $\lVert DG(x) \rVert_{\mathrm{op}} = \max\{1, 3x_1^2\}$이다.

$r > 0$이고 $x \in C(0_{\mathbb{R}^2}, r)$이면 $|x_1| \le \lVert x \rVert \le r$이므로 $\lVert DG(x) \rVert_{\mathrm{op}} \le \max\{1, 3r^2\}$이고, $x = re_1$에서 등호가 성립한다. 그래서 (1)의 $M$은 $\max\{1, 3r^2\}$이고, 닫힌 공 $C(0_{\mathbb{R}^2}, r)$ 위에서 $\lVert G(x) - G(y) \rVert \le \max\{1, 3r^2\} \lVert x - y \rVert$이다. $r = 2$이면 상수는 $12$이다. 공이 커질수록 상수가 커진다.
:::

:::counterexample[x₂′ = −x₁³ 의 사상은 ℝ² 전체에서 립시츠가 아니다]
위 예의 $G(x) = (x_2, -x_1^3)$을 다시 보자. 자연수 $k$에서 $\lVert G(ke_1) - G(0_{\mathbb{R}^2}) \rVert = \lVert (0, -k^3) \rVert = k^3$이고 $\lVert ke_1 - 0_{\mathbb{R}^2} \rVert = k$이다. 실수 $L$이 $\mathbb{R}^2$의 모든 두 점에서 $\lVert G(x) - G(y) \rVert \le L \lVert x - y \rVert$를 만족하면 모든 $k$에서 $k^3 \le Lk$, 곧 $k^2 \le L$이어야 하는데, $k$를 $L$보다 큰 자연수로 잡으면 $L < k \le k^2$이어서 어긋난다. 그래서 이 $G$는 콤팩트 집합마다 립시츠이지만((4)), $\mathbb{R}^2$ 전체에서는 립시츠가 아니다. (4)의 콤팩트 가정은 이 예에서 빠질 수 없다.
:::

:::counterexample[√|x₁| 꼴의 사상은 원점 근처에서 립시츠가 아니다]
$n = 2$, $W = \mathbb{R}^2$이고 $G(x) = (\sqrt{|x_1|}, 0)$이라 하자. [[square-root-exists|제곱근]]과 [[power-function-is-continuous|거듭제곱 함수의 연속]]의 (2)에 의해 $G$는 연속이다. $0 < u \le 1$이면 $\lVert G(ue_1) - G(0_{\mathbb{R}^2}) \rVert = \sqrt{u}$이고 $\lVert ue_1 \rVert = u$이다. 실수 $L$이 $C(0_{\mathbb{R}^2}, 1)$의 모든 두 점에서 $\lVert G(x) - G(y) \rVert \le L \lVert x - y \rVert$를 만족한다면 $\sqrt{u} \le Lu$, 곧 $1 \le L\sqrt{u}$가 모든 $0 < u \le 1$에서 성립해야 한다. $u = (L^2 + 1)^{-1}$로 두면 $0 < u \le 1$이고 $L^2u < 1$이므로 $L\sqrt{u} \le \sqrt{L^2u} < 1$이어서 어긋난다. 그래서 이 $G$는 원점을 중심으로 하는 반지름 $1$인 닫힌 공 위에서 립시츠가 아니고, (1)의 결론이 성립하지 않는다. (1)의 결론이 성립하지 않으므로, 이 보조정리에 의해 이 $G$는 연속미분가능하지 않다.
:::

## 확인 질문

:::check[$W = \mathbb{R}^2$이고 $G(x) = (2x_1, 0)$이면 (1)의 $M$은 얼마인가?]
$T(h) = (2h_1, 0)$인 선형사상 $T$에 대하여 $G = T$이므로, [[total-derivative|전미분]]의 (3)에 의해 모든 $x$에서 $DG(x) = T$이다. $\lVert Th \rVert = 2|h_1| \le 2\lVert h \rVert$이고 $\lVert Te_1 \rVert = 2$이므로 $\lVert T \rVert_{\mathrm{op}} = 2$이다. 그래서 어느 닫힌 공에서도 $M = 2$이다.
:::

:::check[(3)에서 $D = \{0\} \times W$처럼 열린집합이 아닌 $D$를 써도 되는가?]
됩니다. (3)은 $D$의 모든 점 $(t, x)$에서 $x \in W$라는 것만 가정합니다. 국소 립시츠 판정에 쓰는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (5)의 (ii)도 $D$가 열린집합이기를 요구하지 않습니다.
:::
