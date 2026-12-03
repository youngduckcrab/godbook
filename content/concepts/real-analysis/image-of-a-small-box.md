---
title: 작은 상자의 상의 부피
title_en: Volume of the Image of a Small Box
aliases: [작은 상자의 상, 상자의 상의 부피 어림, image of a small box]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "연속미분가능한 사상 g 와 가역인 선형사상 A 가 닫힌 상자 Q 위에서 ‖A⁻¹∘Dg(x) − i‖_op ≤ η 를 만족하면, g(Q) 는 Q 를 η√n s 만큼 넓힌 상자를, w 에서의 값이 Aw + g(c) − Ac 인 아핀 사상으로 보낸 집합에 들어간다. 따라서 Q 위에서 Dg 가 가역이면 vol(g(Q)) ≤ |det[A]| vol(Q^{+η√n s}) 이고, Q 가 정육면체이며 2√n η ≤ 1 이면 vol(g(Q)) ≤ |det[A]|(1 + 2^{n+1}√n η) vol(Q) 이다."
requires: [set, subset, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, mathematical-induction, power-of-a-real-number, square-root-exists, finite-product-of-reals, standard-basis, linear-map, linear-maps-form-a-vector-space, composition-of-linear-maps, matrix-of-a-linear-map, determinant, invertible-linear-maps, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, convex-set, operator-norm, operator-norm-properties, operator-norm-examples, total-derivative, differentiation-rules-in-rn, continuously-differentiable-map, mean-value-inequality, inverse-function-theorem-examples, closed-box-in-rn, subboxes-and-covering-boxes, jordan-measurable-set, image-of-jordan-measurable-set, volume-under-linear-map]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, Theorem 10.7.2 (p.134)의 증명 가운데 'Consider some R_j' 부터 'Translation does not change volume' 까지 (p.135–136); Proposition 10.7.1 (p.134); 8.5절 Inverse and implicit function theorems, Example 8.5.3 (p.54)"
    checked: original
    note: "Lebl 은 Theorem 10.7.2 의 증명 안에서 다음 주장(claim)을 보인다. x_j = 0, g(0) = 0, g′(0) = I 이고 R_j 위에서 ‖g′(x) − I‖ < ε 이면 g(R_j) 는 R_j 의 모든 변을 δε 만큼 늘린 직사각형 R̃_j 에 들고, 변의 길이 s_j 가 δ ≤ 2√n s_j 를 만족하므로 V(R̃_j) ≤ V(R_j)(1 + 4√n ε)^n 이다. 증명은 t 에서의 값이 g(ty) 인 함수에 미적분학의 기본정리를 써서 g(y) = ∫_0^1 g′(ty)y dt 로 적는다(벡터값 함수의 적분). 이어 A = g′(0) 이 단위행렬이 아니면 g = A ∘ g̃ 로 쓰고 ‖g̃′(x) − I‖ ≤ ‖A⁻¹‖ ‖g′(x) − A‖ 로 같은 주장을 g̃ 에 쓰며, Proposition 10.7.1 로 V(A(R̃_j)) = |det(A)| V(R̃_j) 를 얻고, 'Translation does not change volume' 으로 x_j 와 g(x_j) 가 0 이 아닌 경우로 옮긴다. 이 항목은 같은 생각을 다음처럼 쓴다. 기본정리 대신 볼록집합 위의 평균값 부등식을 h = A⁻¹ ∘ g 에 써서 벡터값 적분을 쓰지 않고, 0 으로 옮기는 대신 Q 의 아무 점 c 와 아핀 사상 θ 를 쓰며, 넓히는 폭을 η√n s 로 둔다. (4)는 Lebl 의 부등식 ‖g̃′(x) − I‖ ≤ ‖A⁻¹‖ ‖g′(x) − A‖ 와 같은 것이다. Lebl 은 이 어림을 쓰는 정리의 끝에서 (1 + 4√n ε)^n 으로 나눈 뒤 'Let ε go to zero' 라고 적는다(p.137). 이 항목은 극한 대신 (3)의 (ii)의 일차 어림 (1 + u)^n ≤ 1 + (2^n − 1)u 를 둔다. 1권 Exercise 1.2.13 (p.35)의 베르누이 부등식 (1 + x)^n ≥ 1 + nx 는 같은 꼴의 반대 방향 부등식이다. 확인 질문 'η = 0 으로 둘 수 있으면 (1) 과 (2) 는 무엇을 말하는가?' 의 마지막 등호는 직사각형에 대한 Proposition 10.7.1 (p.134)의 V(A(R)) = |det(A)| V(R) 과 같은 내용이다. 예시 'x₁x₂ 를 둘째 좌표로 하는 사상과 한 변이 t 인 정육면체' 의 사상은 8.5절 Example 8.5.3 (p.54)의 f(x, y) = (x, xy) 와 같다. 거기서는 이 사상이 y축 위에서 국소적으로 가역이 아님을 보이는 데 쓰이고, 이 항목은 y축에서 떨어진 정육면체 위의 부피 어림에 쓴다."
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Definition 7.3.9 와 Lemma 7.3.10 과 그 증명, trench_real_analysis.tex:35166–35257; Theorem 7.3.7, trench_real_analysis.tex:34815–34822"
    checked: original
    note: "Trench 의 Lemma 7.3.10 은 G 가 정육면체 C 위에서 regular 이고 A 가 가역행렬이면 V(G(C)) ≤ |det(A)| [max{‖A⁻¹G′(Y)‖_∞ : Y ∈ C}]^n V(C) 라고 진술한다. ‖·‖_∞ 는 Definition 7.3.9 의 행의 절댓값 합의 최댓값이다. 증명은 H = A⁻¹G 의 성분마다 평균값 정리를 C 의 가운데 점에서 쓰고 H(C) 를 변의 길이 s·max‖H′‖_∞ 인 정육면체에 넣은 뒤, 선형사상 A⁻¹ 이 부피를 |det(A)|⁻¹ 배 한다는 것(Theorem 7.3.7)으로 돌아온다. A⁻¹ 을 먼저 합성하는 것은 이 항목의 h = A⁻¹ ∘ g 와 같은 발상이다. 이 항목은 무한대 노름 대신 연산자 노름과 볼록집합 위의 평균값 부등식을 쓰고, 상을 A 로 보낸 넓힌 상자 θ(Q^{+r}) 에 직접 넣는다. Lemma 7.3.10 의 A 는 아무 가역행렬이고 G′ 의 값일 필요가 없으며, 확인 질문 '(1)–(3) 의 A 는 Dg(c) 이어야 하는가?' 의 답과 같은 점이다(Lemma 7.3.11 의 증명에서 A 를 G′ 의 값으로 둔다). 확인 질문 'η = 0 으로 둘 수 있으면 (1) 과 (2) 는 무엇을 말하는가?' 의 마지막 등호는 Theorem 7.3.7 의 V(L(S)) = |det(A)| V(S) 와 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(변수 바꾸기 부등식의 증명 단계 1–8 을 지휘자가 통독 — C₁ 과 (1 + u)ⁿ ≤ 1 + (2ⁿ − 1)u 의 연결, 덮개 어림, ε 의 귀류). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d(x, y) = \lVert x - y \rVert$를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 연속미분가능과 전미분 $Dg(x)$는 [[continuously-differentiable-map|연속미분가능한 사상]]과 [[total-derivative|전미분]]의 것이다. $L(\mathbb{R}^n, \mathbb{R}^n)$, 그 뺄셈과 합성은 [[linear-maps-form-a-vector-space|선형사상의 공간]]과 [[composition-of-linear-maps|선형사상의 합성]]의 것이고, 가역, 역 $A^{-1}$, 항등사상 $i_{\mathbb{R}^n}$은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이며, 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]]의 것이다. 선형사상 $A$의 행렬 $[A]$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이고 $\det$는 [[determinant|행렬식]]의 것이다. 닫힌 상자, 변의 길이, 상자의 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 넓힌 상자 $B^{+\eta}$는 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 것이며, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. 상 $g(Q)$, $\theta(B)$는 [[image-and-preimage]]의 것이다.

(1)–(3)에서 다음을 가정한다. $U$는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$은 연속미분가능하다. $Q \subseteq U$는 $a$와 $b$가 정하는 닫힌 상자이고(퇴화여도 된다), $s$는 $Q$의 모든 변의 길이 이상인 실수이다. $A \in L(\mathbb{R}^n, \mathbb{R}^n)$은 가역이고, $0$ 이상인 실수 $\eta$가 $Q$의 모든 점 $x$에서
$$
\lVert A^{-1} \circ Dg(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \eta
$$
를 만족한다. $r = \eta\sqrt{n}\,s$로 두고, $c$는 $Q$의 한 점이며, $\theta : \mathbb{R}^n \to \mathbb{R}^n$은 $w$에서의 값이 $Aw + \bigl(g(c) - Ac\bigr)$인 사상이다.

1. (상을 품는 집합) $Q$의 모든 점 $x$에서, $w = c + A^{-1}\bigl(g(x) - g(c)\bigr)$는 $\lVert w - x \rVert \le r$을 만족하고 넓힌 상자 $Q^{+r}$의 원소이며 $\theta(w) = g(x)$이다. 따라서 $g(Q) \subseteq \theta(Q^{+r})$이다.
2. (부피의 어림) $Q$의 모든 점 $x$에서 $Dg(x)$가 가역이면 $g(Q)$는 조르당 가측이고
   $$
   \operatorname{vol}(g(Q)) \le |\det [A]| \operatorname{vol}(Q^{+r})
   $$
   이다.
3. (정육면체) (2)의 가정에 더해 $Q$의 모든 변의 길이가 같은 실수 $t$이고 $s = t$라 하자.
   - (i) 다음이 성립한다.
     $$
     \begin{aligned}
     &\operatorname{vol}(g(Q)) \\
     &\quad \le |\det [A]| \bigl(1 + 2\sqrt{n}\,\eta\bigr)^n \\
     &\qquad \cdot \operatorname{vol}(Q)
     \end{aligned}
     $$
   - (ii) $0 \le u \le 1$인 모든 실수 $u$에서 $(1 + u)^n \le 1 + (2^n - 1)u$이다. 따라서 $2\sqrt{n}\,\eta \le 1$이면
     $$
     \begin{aligned}
     &\operatorname{vol}(g(Q)) \\
     &\le |\det [A]| \bigl(1 + 2^{n+1}\sqrt{n}\,\eta\bigr) \\
     &\quad \cdot \operatorname{vol}(Q)
     \end{aligned}
     $$
     이다.
4. ($\eta$를 거리로 잡기) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역이고 $T \in L(\mathbb{R}^n, \mathbb{R}^n)$이면
   $$
   \begin{aligned}
   &\lVert A^{-1} \circ T - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \\
   &\quad \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert T - A \rVert_{\mathrm{op}}
   \end{aligned}
   $$
   이다. 따라서 실수 $\varepsilon$이 $Q$의 모든 점 $x$에서 $\lVert Dg(x) - A \rVert_{\mathrm{op}} \le \varepsilon$을 만족하면, (1)–(3)의 $\eta$로 $\lVert A^{-1} \rVert_{\mathrm{op}}\,\varepsilon$을 쓸 수 있다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the euclidean metric $d(x, y) = \lVert x - y \rVert$, and open sets are as in the entry on open sets of metric spaces. Continuous differentiability and the total derivative $Dg(x)$, the space $L(\mathbb{R}^n, \mathbb{R}^n)$ with its subtraction and composition, invertibility, the inverse $A^{-1}$, the identity $i_{\mathbb{R}^n}$, the operator norm, the matrix $[A]$ and $\det$ are as in the corresponding entries. Closed boxes, side lengths, the enlarged box $B^{+\eta}$, Jordan measurability and $\operatorname{vol}$ are as in the corresponding entries.

In (1)–(3) assume the following. $U$ is an open subset of $\mathbb{R}^n$ and $g : U \to \mathbb{R}^n$ is continuously differentiable. $Q \subseteq U$ is the closed box determined by $a$ and $b$ (it may be degenerate), and $s$ is a real number at least every side length of $Q$. $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ is invertible, and a real number $\eta \ge 0$ satisfies $\lVert A^{-1} \circ Dg(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \eta$ at every point $x$ of $Q$. Put $r = \eta\sqrt{n}\,s$, let $c$ be a point of $Q$, and let $\theta : \mathbb{R}^n \to \mathbb{R}^n$ be the map whose value at $w$ is $Aw + \bigl(g(c) - Ac\bigr)$.

1. (A set containing the image) For every point $x$ of $Q$, the point $w = c + A^{-1}\bigl(g(x) - g(c)\bigr)$ satisfies $\lVert w - x \rVert \le r$, belongs to the enlarged box $Q^{+r}$, and $\theta(w) = g(x)$. Hence $g(Q) \subseteq \theta(Q^{+r})$.
2. (Volume estimate) If $Dg(x)$ is invertible at every point $x$ of $Q$, then $g(Q)$ is Jordan measurable and $\operatorname{vol}(g(Q)) \le |\det [A]| \operatorname{vol}(Q^{+r})$.
3. (Cubes) Assume in addition to (2) that all side lengths of $Q$ equal the same real number $t$ and $s = t$.
   - (i) $\operatorname{vol}(g(Q)) \le |\det [A]| \bigl(1 + 2\sqrt{n}\,\eta\bigr)^n \operatorname{vol}(Q)$.
   - (ii) For every real $u$ with $0 \le u \le 1$, $(1 + u)^n \le 1 + (2^n - 1)u$. Hence if $2\sqrt{n}\,\eta \le 1$, then $\operatorname{vol}(g(Q)) \le |\det [A]| \bigl(1 + 2^{n+1}\sqrt{n}\,\eta\bigr) \operatorname{vol}(Q)$.
4. (Choosing $\eta$ by a distance) If $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ is invertible and $T \in L(\mathbb{R}^n, \mathbb{R}^n)$, then $\lVert A^{-1} \circ T - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \lVert A^{-1} \rVert_{\mathrm{op}} \lVert T - A \rVert_{\mathrm{op}}$. Hence if a real number $\varepsilon$ satisfies $\lVert Dg(x) - A \rVert_{\mathrm{op}} \le \varepsilon$ at every point $x$ of $Q$, then $\lVert A^{-1} \rVert_{\mathrm{op}}\,\varepsilon$ can be used as the $\eta$ of (1)–(3).
:::

## 직관

작은 상자 위에서 연속미분가능한 사상은 한 아핀 사상과 거의 같습니다. $A$가 $Q$의 점들에서의 전미분 $Dg(x)$와 가깝다면, $A^{-1}$을 먼저 합성한 사상 $A^{-1} \circ g$는 $Q$ 위에서 평행이동과 거의 같고, 평균값 부등식에 의해 각 점을 많아야 $r = \eta\sqrt{n}\,s$만큼만 옮깁니다. 그래서 $A^{-1} \circ g$를 $c$를 기준으로 평행이동한 상은 $Q$를 모든 방향으로 $r$만큼 넓힌 상자 $Q^{+r}$에 들고, 이것을 다시 $A$로 보내면 $g(Q)$가 $\theta(Q^{+r})$에 듭니다.

부피는 그 다음 단계입니다. 선형사상과 평행이동은 부피를 정확히 $|\det [A]|$배 하므로, $g(Q)$의 부피는 $|\det [A]| \operatorname{vol}(Q^{+r})$ 이하입니다. $Q$가 한 변이 $t$인 정육면체이면 $Q^{+r}$의 한 변은 $t(1 + 2\sqrt{n}\,\eta)$이고, 그래서 배율은 $(1 + 2\sqrt{n}\,\eta)^n$입니다. 넓히는 폭 $r$이 변의 길이 $t$에 비례한다는 것이 중요합니다. 덕분에 배율이 상자의 크기에 따르지 않고 $\eta$에만 따르며, (4)에 의해 $A = Dg(c)$로 잡고 상자를 작게 하면 $\eta$를 얼마든지 작게 할 수 있습니다. 변수 바꾸기 부등식은 이 배율을 작은 상자마다 쓰고 더합니다.

## 증명

:::idea
$h = A^{-1} \circ g$의 전미분은 $A^{-1} \circ Dg(x)$이고 이것이 $Q$ 위에서 $i_{\mathbb{R}^n}$과 $\eta$ 이내로 가깝습니다. 볼록집합 위의 평균값 부등식을 $T = i_{\mathbb{R}^n}$으로 쓰면 $h(x) - h(c)$와 $x - c$의 차가 $\eta\lVert x - c \rVert \le r$ 이하입니다. 부피는 선형사상이 바꾸는 부피의 식과 넓힌 상자의 변의 길이로 계산합니다.
:::

:::hint
$w - x = \bigl(h(x) - h(c)\bigr) - (x - c)$입니다. 거리가 $r$ 이하인 두 점은 좌표마다 $r$ 이하로 떨어져 있습니다.
:::

:::hint
$(1 + u)^n \le 1 + (2^n - 1)u$는 $n$에 대한 귀납법으로 보입니다. $0 \le u \le 1$이면 $u^2 \le u$입니다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "넓힌 상자 ($n$)"은 [[subboxes-and-covering-boxes]], "조르당 ($n$)"은 [[jordan-measurable-set]], "곱 ($n$)"은 [[finite-product-of-reals]], "거듭제곱 ($n$)"은 [[power-of-a-real-number]], "연산자 노름 성질 ($n$)"은 [[operator-norm-properties]], "가역 ($n$)"은 [[invertible-linear-maps]]의 번호이다. $y \in \mathbb{R}^n$의 $k$에서의 값을 $y_k$로 쓴다.

**1의 증명.** $h = A^{-1} \circ g : U \to \mathbb{R}^n$으로 두자. $g$는 연속미분가능하므로 $U$의 모든 점에서 미분가능하고, [[differentiation-rules-in-rn|전미분의 규칙]]의 (3)에 의해 $h$는 $U$의 모든 점 $x$에서 미분가능하며 $Dh(x) = A^{-1} \circ Dg(x)$이다. 가정에 의해 $Q$의 모든 점 $x$에서 $\lVert Dh(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \eta$이다. 상자 (3)에 의해 $Q$는 볼록이고 $Q \subseteq U$이므로, [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)를 볼록집합 $Q$, $T = i_{\mathbb{R}^n}$, $M = \eta$로 쓰면, $Q$의 모든 점 $x$에서
$$
\begin{aligned}
&\lVert h(x) - h(c) - (x - c) \rVert \\
&\quad \le \eta \lVert x - c \rVert
\end{aligned}
$$
이다. 상자 (4)에 의해 $\lVert x - c \rVert \le \sqrt{n}\,s$이고 $0 \le \eta$이므로 오른쪽은 $\eta\sqrt{n}\,s = r$ 이하이다.

$x \in Q$를 고정하고 $w = c + A^{-1}\bigl(g(x) - g(c)\bigr)$라 하자. $A^{-1}$이 선형이므로 $A^{-1}\bigl(g(x) - g(c)\bigr) = h(x) - h(c)$이고, 따라서 $w - x = h(x) - h(c) - (x - c)$이다. 위의 부등식에 의해 $\lVert w - x \rVert \le r$이다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 모든 $k$에서 $|w_k - x_k| \le r$이고, $a_k \le x_k \le b_k$이므로 $a_k - r \le w_k \le b_k + r$이다([[absolute-value]]의 (7)). $0 \le r$이므로 넓힌 상자의 정의에 의해 $w \in Q^{+r}$이다. 또 가역 선형사상의 정의에 의해 $A \circ A^{-1} = i_{\mathbb{R}^n}$이므로
$$
\begin{aligned}
\theta(w) &= Ac + \bigl(g(x) - g(c)\bigr) \\
&\quad + g(c) - Ac = g(x)
\end{aligned}
$$
이다. 그래서 $g(x) \in \theta(Q^{+r})$이고, $x$는 $Q$의 아무 점이었으므로 $g(Q) \subseteq \theta(Q^{+r})$이다.

**2의 증명.** 상자 (3)에 의해 $Q$는 $\mathbb{R}^n$의 콤팩트 부분집합이고, 조르당 (4)에 의해 조르당 가측이다. $Q \subseteq U$이고 $Q$의 모든 점에서 $Dg(x)$가 가역이므로, [[image-of-jordan-measurable-set|전미분이 가역인 사상과 조르당 가측 집합]]의 (4)에 의해 $g(Q)$는 조르당 가측이다. $Q^{+r}$는 닫힌 상자이므로 조르당 (4)에 의해 조르당 가측이고, $\theta$는 $x$에서의 값이 $Ax + b$($b = g(c) - Ac$)인 사상이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $\theta(Q^{+r})$는 조르당 가측이며 $\operatorname{vol}(\theta(Q^{+r})) = |\det [A]| \operatorname{vol}(Q^{+r})$이다. (1)과 조르당 (6)에 의해 $\operatorname{vol}(g(Q)) \le \operatorname{vol}(\theta(Q^{+r}))$이다.

**3의 증명.** (i) 모든 $k$에서 $b_k - a_k = t$이다. 넓힌 상자 (4)의 (i)에 의해 $Q^{+r}$의 $k$번째 변의 길이는 $t + 2r$이고, $\operatorname{vol}(Q^{+r})$는 모든 항이 $t + 2r$인 길이 $n$인 열의 곱이므로 곱 (4)에 의해 $(t + 2r)^n$이다. 같은 이유로 $\operatorname{vol}(Q) = t^n$이다. $r = \eta\sqrt{n}\,t$이므로 $t + 2r = t\bigl(1 + 2\sqrt{n}\,\eta\bigr)$이고, 거듭제곱 (2)의 (iii)에 의해
$$
\begin{aligned}
\operatorname{vol}(Q^{+r}) &= t^n \bigl(1 + 2\sqrt{n}\,\eta\bigr)^n \\
&= \bigl(1 + 2\sqrt{n}\,\eta\bigr)^n \operatorname{vol}(Q)
\end{aligned}
$$
이다. 이것을 (2)의 부등식에 넣으면 (i)이다.

(ii) 먼저 $0 \le u \le 1$에서 $(1 + u)^m \le 1 + (2^m - 1)u$가 모든 자연수 $m$에서 성립함을 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $m = 1$이면 거듭제곱 (1)에 의해 양변이 모두 $1 + u$이다. $m$에서 성립한다고 하자. $0 \le 1 + u$이므로 거듭제곱 (1)과 귀납 가정에 의해
$$
\begin{aligned}
&(1 + u)^{m+1} \\
&\quad = (1 + u)^m (1 + u) \\
&\quad \le \bigl(1 + (2^m - 1)u\bigr)(1 + u) \\
&\quad = 1 + 2^m u + (2^m - 1)u^2
\end{aligned}
$$
이다. 거듭제곱 (6)의 (iv)에 의해 $1 \le 2^m$이므로 $0 \le 2^m - 1$이고, $0 \le u \le 1$이므로 $u^2 \le u$이다([[order-properties-of-reals]]). 그래서 마지막 식은 $1 + 2^m u + (2^m - 1)u = 1 + (2^{m+1} - 1)u$ 이하이다(거듭제곱 (1)의 $2^{m+1} = 2^m \cdot 2$).

이제 $2\sqrt{n}\,\eta \le 1$이라 하고 $u = 2\sqrt{n}\,\eta$로 두면 $0 \le u \le 1$이다. 위의 부등식과 $(2^n - 1)u \le 2^n u$에 의해 $(1 + u)^n \le 1 + 2^n \cdot 2\sqrt{n}\,\eta = 1 + 2^{n+1}\sqrt{n}\,\eta$이다. $0 \le |\det [A]| \operatorname{vol}(Q)$이므로(상자 (2)의 (ii)와 [[absolute-value]]의 (2)) 이것을 (i)에 넣으면 (ii)의 둘째 부등식이다.

**4의 증명.** 가역 선형사상의 정의에 의해 $A^{-1} \circ A = i_{\mathbb{R}^n}$이므로 $A^{-1} \circ T - i_{\mathbb{R}^n} = A^{-1} \circ T - A^{-1} \circ A$이다. 연산자 노름 성질 (3)의 (ii)를 $S = S' = A^{-1}$, $T$, $T' = A$로 쓰면
$$
\begin{aligned}
&\lVert A^{-1} \circ T - A^{-1} \circ A \rVert_{\mathrm{op}} \\
&\quad \le \lVert A^{-1} - A^{-1} \rVert_{\mathrm{op}} \lVert T \rVert_{\mathrm{op}} \\
&\qquad + \lVert A^{-1} \rVert_{\mathrm{op}} \lVert T - A \rVert_{\mathrm{op}}
\end{aligned}
$$
이다. $A^{-1} - A^{-1}$은 영사상이므로 [[operator-norm|선형사상의 연산자 노름]]의 (3)에 의해 첫째 항은 $0$이다. 둘째 문장: $Q$의 모든 점 $x$에서 $T = Dg(x)$로 쓰면 $\lVert A^{-1} \circ Dg(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \lVert A^{-1} \rVert_{\mathrm{op}}\,\varepsilon$이다. 이 수는 가역 (2)의 $0 < \lVert A^{-1} \rVert_{\mathrm{op}}$과 $0 \le \lVert Dg(x) - A \rVert_{\mathrm{op}} \le \varepsilon$([[operator-norm|선형사상의 연산자 노름]]의 (1))에 의해 $0$ 이상이므로 (1)–(3)의 가정을 만족하는 $\eta$이다.
:::

## 예시와 반례

:::example[x₁x₂ 를 둘째 좌표로 하는 사상과 한 변이 t 인 정육면체]
[[inverse-function-theorem-examples|역함수 정리의 예]]의 (2)의 사상 $g(x) = (x_1,\ x_1 x_2)$를 $U = \mathbb{R}^2$ 위에서 봅시다. $\mathbb{R}^2$는 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이고, 그 (2)의 (i)에 의해 $g$는 연속미분가능하며 $Dg(x)h = (h_1,\ x_2 h_1 + x_1 h_2)$입니다.

$t$가 양수이고 $Q$가 $(1, 0)$과 $(1 + t, t)$가 정하는 닫힌 상자라 합시다. $Q$의 두 변의 길이는 모두 $t$입니다. $Q$의 점은 $1 \le x_1$이므로 $x_1 \ne 0$이고, 그 (2)의 (i)에 의해 $Q$의 모든 점에서 $Dg(x)$는 가역입니다. $c = (1, 0)$으로 두면 $Dg(c)h = (h_1, h_2) = h$이므로 $A = Dg(c) = i_{\mathbb{R}^2}$로 잡을 수 있고, $A^{-1} = i_{\mathbb{R}^2}$, $[A]$는 단위행렬이라 $\det [A] = 1$입니다.

$x \in Q$에서 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (1)에 의해 $(Dg(x) - i_{\mathbb{R}^2})h = Dg(x)h - h = \bigl(0,\ x_2 h_1 + (x_1 - 1)h_2\bigr)$이고, 이것은 $\langle v, h \rangle e_2$와 같습니다. 여기서 $v = (x_2,\ x_1 - 1)$이고 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이며 $e_2$는 [[standard-basis|표준기저]]의 둘째 벡터입니다. [[operator-norm-examples|연산자 노름의 예]]의 (3)에 의해 $\lVert Dg(x) - i_{\mathbb{R}^2} \rVert_{\mathrm{op}} = \lVert e_2 \rVert \lVert v \rVert = \lVert v \rVert$입니다. $0 \le x_2 \le t$이고 $0 \le x_1 - 1 \le t$이므로 [[norm-in-inner-product-space|노름]]의 정의에 의해 $\lVert v \rVert^2 = \langle v, v \rangle = x_2^2 + (x_1 - 1)^2 \le 2t^2 = (\sqrt{2}\,t)^2$이고, [[power-of-a-real-number]]의 (6)의 (iii)에 의해 $\lVert v \rVert \le \sqrt{2}\,t$입니다. $\lVert e_2 \rVert = 1$도 노름의 정의에서 나옵니다. 그래서 $\eta = \sqrt{2}\,t$로 둘 수 있습니다.

$s = t$로 두면 $r = \eta\sqrt{2}\,t = 2t^2$이고, $g(c) = (1, 0) = c$이므로 $\theta(w) = w + (g(c) - c) = w$입니다. 따라서 (1)은 $g(Q) \subseteq Q^{+2t^2}$, 곧 $g(Q)$가 $Q$를 모든 방향으로 $2t^2$만큼 넓힌 상자에 든다고 말합니다. (3)의 (i)은
$$
\operatorname{vol}(g(Q)) \le (1 + 4t)^2\,t^2
$$
을 주고, $t \le 1/4$이면 $2\sqrt{2}\,\eta = 4t \le 1$이므로 (3)의 (ii)는 $\operatorname{vol}(g(Q)) \le (1 + 16t)\,t^2$을 줍니다. $t$를 작게 하면 $\operatorname{vol}(Q) = t^2$에 곱하는 배율이 $1$에 가까워집니다.

넓히는 일은 이 예에서 실제로 필요합니다. 꼭짓점 $(1 + t, t) \in Q$의 상은 $\bigl(1 + t,\ t + t^2\bigr)$이고, 둘째 좌표 $t + t^2$가 $t$보다 크므로 $g(Q)$는 $Q = \theta(Q)$에 포함되지 않습니다. 이 점의 둘째 좌표는 $t + 2t^2$ 이하여서 $Q^{+2t^2}$에는 듭니다.
:::

## 확인 질문

:::check[η = 0 으로 둘 수 있으면 (1) 과 (2) 는 무엇을 말하는가?]
$r = 0$이므로 (1)에 의해 $Q$의 모든 점 $x$에서 $\lVert w - x \rVert \le 0$, 곧 $w = x$이고([[norm-in-inner-product-space|노름]]), $g(x) = \theta(x)$입니다. 곧 $g$는 $Q$ 위에서 아핀 사상 $\theta$와 같고, $g(Q) = \theta(Q)$입니다. [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 (4)의 (i)에 의해 $Q^{+0} = Q$이므로 (2)는 $\operatorname{vol}(g(Q)) \le |\det [A]| \operatorname{vol}(Q)$이고, [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 실제로는 등호입니다.
:::

:::check[(1)–(3) 의 A 는 Dg(c) 이어야 하는가?]
아닙니다. 가정은 $A$가 가역이고 $Q$의 모든 점에서 $\lVert A^{-1} \circ Dg(x) - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \eta$라는 것뿐이고, 증명은 $A$와 $Dg(c)$의 관계를 쓰지 않습니다. 다만 (4)에 의해 $\eta$는 $\lVert A^{-1} \rVert_{\mathrm{op}}$과 $Q$ 위의 $\lVert Dg(x) - A \rVert_{\mathrm{op}}$의 상계의 곱으로 잡을 수 있고, $A = Dg(c)$로 두면 $Q$가 작을 때 이 상계가 작아집니다. 변수 바꾸기 부등식은 그렇게 씁니다.
:::
