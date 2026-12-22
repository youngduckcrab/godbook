---
title: "벡터장과 형식: 그래디언트, 컬, 발산"
title_en: "Vector Fields and Forms: Gradient, Curl, Divergence"
aliases: [그래디언트, 컬, 발산, 라플라시안, 일 형식, 유량 형식, gradient, curl, divergence, Laplacian]
kind: definition
field: real-analysis
msc: ["26B12", "58A10"]
level: undergrad
summary: 벡터장 F 에 일 형식 wk_F 와 유량 형식 fl_F 를 대응시키고, 그래디언트, 발산, 컬, 라플라시안을 편도함수로 정의한다. 함수의 외미분은 그래디언트의 일 형식이고, 일 형식의 외미분은 컬의 유량 형식이며, 유량 형식의 외미분은 발산이 계수인 형식이다. 컬과 발산의 등식은 외미분의 규칙에서 나온다.
requires: [standard-inner-product, real-function-space, sum-over-a-finite-set, open-set-in-metric-space, euclidean-metric-on-rn, partial-derivative, continuously-differentiable-map, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, vector-field-and-line-integral, potential-of-a-vector-field, curl-free-vector-field, mean-value-property-of-harmonic-functions, cross-product, alternating-form, wedge-product, wedge-product-properties, wedge-of-linear-forms, forms-on-r3-and-cross-product, differential-form, exterior-derivative, rules-for-the-exterior-derivative]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 2절 뒤의 Exercise 1, p.6; 4. Integration, 3절 Integration Over Manifolds, Exercise 5, p.31; 5. de Rham Cohomology, 3절의 Exercise 2, 3, p.37"
    checked: original
    note: "출처의 연습문제는 ℝ³ 의 벡터장 v 에 1-형식 ω¹_v 와 2-형식 ω²_v 를 대응시키고 함수, ω¹_v, ω²_v 의 외미분이 각각 그래디언트, 컬, 발산에 해당함을 보이라고 한다. (2), (4), (3)에서 n = 3 인 경우이다. 이 항목의 wk_F 와 fl_F 가 출처의 ω¹ 과 ω² 이다. 4장의 연습문제 5 는 ℝⁿ 의 벡터장을 부피 형식의 첫째 자리에 넣은 형식의 외미분을 계산하라는 것이고 (3)이다. 5장의 연습문제 2 와 3 은 ℝ³ 전체에서 컬이 0 인 벡터장이 그래디언트이고 발산이 0 인 벡터장이 컬임을 보이라는 것이고, 그 거꾸로 방향이 (6)의 (i)이다."
  - ref: guichard-calculus-online
    loc: "16.5 Divergence and Curl, 그래디언트, 발산, 컬의 식, Theorem 16.5.1, Theorem 16.5.2, Example 16.5.3 과 그 뒤의 설명, Exercises 16.5.5–16.5.9"
    checked: original
    note: "n = 3 인 그래디언트, 발산, 컬의 정의가 이 항목과 같다. Theorem 16.5.1 과 16.5.2 가 (6)의 (i)이고, 증명은 연습문제 16.5.7 과 16.5.8 이다. 출처는 평면의 벡터장 ⟨P, Q, 0⟩ 의 컬의 셋째 성분이 Q_x − P_y 임을 계산하고, 이것이 확인 질문 '평면의 벡터장을 공간의 벡터장으로 볼 때'의 계산이다. 연습문제 16.5.9 는 i번째 성분이 x_i 에 따르지 않는 벡터장의 발산이 0 임을 묻는다. 예시 '성분이 다항식인 벡터장'은 출처의 Sage 예와 같은 종류의 계산이다. Example 16.5.3 은 ⟨e^z, 1, xe^z⟩ 의 컬이 0 임을 계산하고 퍼텐셜을 구한다. (2)와 (6)의 (i)의 예이다. 연습문제 16.5.5 의 ⟨y, −x⟩ 는 예시 '한 축을 도는 흐름'에서 a = (0, 0, −1) 일 때의 처음 두 성분이고, 연습문제 16.5.6 의 ⟨x, y⟩ 는 (3)의 F(x) = x 에서 n = 2 인 경우이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Back to Earth: A comparison to what you learned in vector calculus 절, tex/diffgeo/stokes.tex:672–704, 743–809; 연습문제, tex/diffgeo/stokes.tex:868–877"
    checked: original
    note: "672–704행이 n = 3 일 때의 일 형식과 유량 형식이고, 745–787행이 그래디언트와 컬을 외미분과 잇는 계산이다. (2)와 (4)이다. 789–792행은 발산을 정의하고, 그것이 유량 형식의 외미분이라는 것은 868–877행의 연습문제로 둔다. 801–809행은 그래디언트의 컬이 0 이라는 것과 컬의 유량에 관한 사실이 d² = 0 에서 나온다고 적는다."
  - ref: lebl-basic-analysis-2
    loc: "8.3.3소절 Gradients, curves, and directional derivatives, p.40; 9.3.2소절 Vector fields, p.88"
    checked: original
    note: "미분가능한 함수의 그래디언트를 정의한다. 연속미분가능한 함수에서는 이 항목의 정의와 같다. 9.3.2소절은 벡터장 v 의 선적분을 v(γ(t)) · γ′(t) 의 적분으로 정의하고, 정의를 풀면 1-형식 v₁ dx₁ + ⋯ + v_n dx_n 의 적분이 된다고 적으며, v 가 f 의 그래디언트일 때 f 를 v 의 퍼텐셜이라 한다. (1)의 (i)의 첫 식과 (2)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주며, $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. 사상 $F : U \to \mathbb{R}^n$의 $i$번째 성분을 $F_i$로 쓴다. 벡터장은 연속인 사상이고([[vector-field-and-line-integral|벡터장의 선적분]]), 연속미분가능한 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이다. $a \in \mathbb{R}^n$의 일 형식 ${\operatorname{wk}_a}$와 유량 형식 ${\operatorname{fl}_a}$, 번호의 집합 $I_i = \{1, \dots, n\} - \{i\}$는 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 것이고, 형식과 그 연산은 [[differential-form|미분형식]], 외미분은 [[exterior-derivative|외미분]]의 것이다. 두 번 연속미분가능과 $\partial_i\partial_j g$는 [[second-partial-derivatives|이계 편도함수]]의 것이다. 함수나 사상의 합, 곱, 내적은 점마다 한다.

**벡터장의 두 형식.** $F : U \to \mathbb{R}^n$이 사상일 때, $x$에서의 값이 $F(x)$의 일 형식 ${\operatorname{wk}_{F(x)}}$인 $U$ 위의 $1$-형식을 ${\operatorname{wk}_F}$로, $x$에서의 값이 $F(x)$의 유량 형식 ${\operatorname{fl}_{F(x)}}$인 $U$ 위의 $(n - 1)$-형식을 ${\operatorname{fl}_F}$로 쓰고, 각각 $F$의 **일 형식**, **유량 형식**이라 한다.

**그래디언트, 발산, 컬, 라플라시안.** $g : U \to \mathbb{R}$가 연속미분가능하면
$$
\operatorname{grad} g = (\partial_1 g, \dots, \partial_n g)
$$
를 $g$의 **그래디언트**(gradient)라 한다. $F$가 $U$ 위의 연속미분가능한 벡터장이면
$$
\operatorname{div} F = \sum_{i=1}^{n} \partial_iF_i
$$
를 $F$의 **발산**(divergence)이라 한다. $n = 3$이고 $F$가 연속미분가능한 벡터장이면
$$
\begin{aligned}
\operatorname{curl} F = (&\partial_2F_3 - \partial_3F_2, \\
&\partial_3F_1 - \partial_1F_3, \\
&\partial_1F_2 - \partial_2F_1)
\end{aligned}
$$
를 $F$의 **컬**(curl)이라 한다. $g$가 두 번 연속미분가능하면 $\operatorname{lap} g = \operatorname{div}(\operatorname{grad} g)$를 $g$의 **라플라시안**(Laplacian)이라 한다. $\operatorname{grad} g$와 $\operatorname{curl} F$는 사상 $U \to \mathbb{R}^n$이고, $\operatorname{div} F$와 $\operatorname{lap} g$는 함수 $U \to \mathbb{R}$이다.

다음이 성립한다.

1. (형식의 계수) $F, G : U \to \mathbb{R}^n$이 사상이고 $h : U \to \mathbb{R}$가 함수라 하자.
   - (i)
     $$
     \begin{aligned}
     {\operatorname{wk}_F} &= \sum_{i=1}^{n} F_i\,dx_i, \\
     {\operatorname{fl}_F} &= \sum_{i=1}^{n} (-1)^{i-1}F_i\,dx_{I_i}
     \end{aligned}
     $$
     이다. $U$ 위의 모든 $1$-형식은 꼭 하나의 사상 $F$의 ${\operatorname{wk}_F}$이고, $U$ 위의 모든 $(n - 1)$-형식은 꼭 하나의 사상 $F$의 ${\operatorname{fl}_F}$이다.
   - (ii) $r$이 $0$ 이상인 정수일 때, $F$, ${\operatorname{wk}_F}$, ${\operatorname{fl}_F}$ 가운데 하나가 $r$번 연속미분가능하면 나머지 둘도 그렇다.
   - (iii) ${\operatorname{wk}_{hF + G}} = h\,{\operatorname{wk}_F} + {\operatorname{wk}_G}$이고 ${\operatorname{fl}_{hF + G}} = h\,{\operatorname{fl}_F} + {\operatorname{fl}_G}$이다. $W \subseteq U$가 열린집합이면 ${\operatorname{wk}_F}|_W = {\operatorname{wk}_{F|_W}}$, ${\operatorname{fl}_F}|_W = {\operatorname{fl}_{F|_W}}$이다.
   - (iv) $n = 1$이면 ${\operatorname{wk}_F} = F_1\,dx_1$이고 ${\operatorname{fl}_F}$는 함수 $F_1$이다. $n = 2$이면 ${\operatorname{fl}_F} = F_1\,dx_2 - F_2\,dx_1$이고, 이것은 $x$에서의 값이 $(-F_2(x), F_1(x))$인 사상의 일 형식이다. $n = 3$이면
     $$
     \begin{aligned}
     {\operatorname{fl}_F} &= F_1\,dx_2 \wedge dx_3 \\
     &\quad + F_2\,dx_3 \wedge dx_1 \\
     &\quad + F_3\,dx_1 \wedge dx_2
     \end{aligned}
     $$
     이다.
2. (그래디언트) $g : U \to \mathbb{R}$가 연속미분가능하면 $\operatorname{grad} g$는 $U$ 위의 벡터장이고
   $$
   dg = {\operatorname{wk}_{\operatorname{grad} g}}
   $$
   이다. $F$가 $U$ 위의 벡터장이면 $dg = {\operatorname{wk}_F}$, $\operatorname{grad} g = F$, "$g$는 $F$의 [[potential-of-a-vector-field|퍼텐셜]]이다"는 서로 같은 말이다.
3. (발산) $F$가 $U$ 위의 연속미분가능한 벡터장이면 $\operatorname{div} F$는 연속이고
   $$
   \begin{aligned}
   &d({\operatorname{fl}_F}) \\
   &\quad = (\operatorname{div} F)\,dx_1 \wedge \cdots \wedge dx_n
   \end{aligned}
   $$
   이다. 특히 모든 $x \in U$에서 $F(x) = x$이면 $\operatorname{div} F$는 값이 $n$인 상수함수이다.
4. (컬) $n = 3$이고 $F$가 $U$ 위의 연속미분가능한 벡터장이면 $\operatorname{curl} F$는 $U$ 위의 벡터장이고
   $$
   d({\operatorname{wk}_F}) = {\operatorname{fl}_{\operatorname{curl} F}}
   $$
   이다.
5. (회전이 없는 벡터장과의 관계) $F$가 $U$ 위의 연속미분가능한 벡터장이라 하자.
   - (i) $F$가 [[curl-free-vector-field|회전이 없는]] 것은 정확히 $d({\operatorname{wk}_F}) = 0$일 때이다.
   - (ii) $n = 2$이면 $d({\operatorname{wk}_F}) = (\partial_1F_2 - \partial_2F_1)\,dx_1 \wedge dx_2$이다.
   - (iii) $n = 3$이면 $F$가 회전이 없는 것은 정확히 $\operatorname{curl} F = 0$일 때이다.
6. (두 번 미분하면 $0$)
   - (i) $n = 3$이라 하자. $g : U \to \mathbb{R}$가 두 번 연속미분가능하면 $\operatorname{curl}(\operatorname{grad} g) = 0$이고, $F$가 두 번 연속미분가능한 벡터장이면 $\operatorname{div}(\operatorname{curl} F) = 0$이다.
   - (ii) 아무 $n$에서나 $g : U \to \mathbb{R}$가 두 번 연속미분가능하면 $\operatorname{grad} g$는 회전이 없다.
7. (선형성과 곱의 규칙) $g, h : U \to \mathbb{R}$가 연속미분가능한 함수, $F$, $G$가 $U$ 위의 연속미분가능한 벡터장, $c$가 실수라 하자. $\operatorname{grad}(cg + h) = c\operatorname{grad} g + \operatorname{grad} h$, $\operatorname{div}(cF + G) = c\operatorname{div} F + \operatorname{div} G$이고, $n = 3$이면 $\operatorname{curl}(cF + G) = c\operatorname{curl} F + \operatorname{curl} G$이다. 또 다음이 성립한다.
   - (i) $\operatorname{grad}(gh) = g\operatorname{grad} h + h\operatorname{grad} g$
   - (ii) $\operatorname{div}(gF) = g\operatorname{div} F + \langle \operatorname{grad} g, F \rangle$
   - (iii) $n = 3$이면
     $$
     \begin{aligned}
     \operatorname{curl}(gF) &= g\operatorname{curl} F \\
     &\quad + \operatorname{grad} g \times F
     \end{aligned}
     $$
     이다. $\times$는 점마다 한 [[cross-product|외적]]이다.
   - (iv) $n = 3$이면
     $$
     \begin{aligned}
     \operatorname{div}(F \times G) &= \langle \operatorname{curl} F, G \rangle \\
     &\quad - \langle F, \operatorname{curl} G \rangle
     \end{aligned}
     $$
     이다.
8. (라플라시안) $g : U \to \mathbb{R}$가 두 번 연속미분가능하고 $h : U \to \mathbb{R}$가 연속미분가능하다고 하자.
   - (i) $\operatorname{lap} g = \sum_{i=1}^{n} \partial_i\partial_ig$이고 이것은 연속이며
     $$
     \begin{aligned}
     &d({\operatorname{fl}_{\operatorname{grad} g}}) \\
     &\quad = (\operatorname{lap} g)\,dx_1 \wedge \cdots \wedge dx_n
     \end{aligned}
     $$
     이다.
   - (ii) $\operatorname{div}(h\operatorname{grad} g) = h\operatorname{lap} g + \langle \operatorname{grad} h, \operatorname{grad} g \rangle$이다.
   - (iii) $n = 2$이고 $u : U \to \mathbb{R}$가 함수이면, $u$가 $U$ 위의 [[mean-value-property-of-harmonic-functions|조화함수]]인 것은 정확히 $u$가 두 번 연속미분가능하고 $\operatorname{lap} u = 0$일 때이다.
:::

:::english
Let $n$ be a natural number and $U \subseteq \mathbb{R}^n$ open; $F_i$ denotes the $i$-th component of a map $F : U \to \mathbb{R}^n$ and $I_i = \{1, \dots, n\} - \{i\}$. For a map $F : U \to \mathbb{R}^n$, the **work form** ${\operatorname{wk}_F}$ is the $1$-form with value ${\operatorname{wk}_{F(x)}}$ at $x$, and the **flux form** ${\operatorname{fl}_F}$ is the $(n - 1)$-form with value ${\operatorname{fl}_{F(x)}}$ at $x$. For continuously differentiable $g : U \to \mathbb{R}$ the **gradient** is $\operatorname{grad} g = (\partial_1g, \dots, \partial_ng)$. For a continuously differentiable vector field $F$ the **divergence** is $\operatorname{div} F = \sum_{i=1}^{n} \partial_iF_i$, and for $n = 3$ the **curl** is $\operatorname{curl} F = (\partial_2F_3 - \partial_3F_2, \partial_3F_1 - \partial_1F_3, \partial_1F_2 - \partial_2F_1)$. For twice continuously differentiable $g$ the **Laplacian** is $\operatorname{lap} g = \operatorname{div}(\operatorname{grad} g)$. (1) Let $F, G : U \to \mathbb{R}^n$ be maps and $h : U \to \mathbb{R}$ a function. (i) ${\operatorname{wk}_F} = \sum_i F_i\,dx_i$ and ${\operatorname{fl}_F} = \sum_i (-1)^{i-1}F_i\,dx_{I_i}$; every $1$-form on $U$ is ${\operatorname{wk}_F}$ for exactly one $F$, and every $(n - 1)$-form is ${\operatorname{fl}_F}$ for exactly one $F$. (ii) If one of $F$, ${\operatorname{wk}_F}$, ${\operatorname{fl}_F}$ is $r$ times continuously differentiable ($r \ge 0$), so are the other two. (iii) ${\operatorname{wk}_{hF + G}} = h\,{\operatorname{wk}_F} + {\operatorname{wk}_G}$ and ${\operatorname{fl}_{hF + G}} = h\,{\operatorname{fl}_F} + {\operatorname{fl}_G}$; for open $W \subseteq U$, ${\operatorname{wk}_F}|_W = {\operatorname{wk}_{F|_W}}$ and ${\operatorname{fl}_F}|_W = {\operatorname{fl}_{F|_W}}$. (iv) For $n = 1$, ${\operatorname{wk}_F} = F_1\,dx_1$ and ${\operatorname{fl}_F}$ is the function $F_1$. For $n = 2$, ${\operatorname{fl}_F} = F_1\,dx_2 - F_2\,dx_1$, which is the work form of the map with value $(-F_2(x), F_1(x))$ at $x$. For $n = 3$, ${\operatorname{fl}_F} = F_1\,dx_2 \wedge dx_3 + F_2\,dx_3 \wedge dx_1 + F_3\,dx_1 \wedge dx_2$. (2) If $g$ is continuously differentiable, $\operatorname{grad} g$ is a vector field and $dg = {\operatorname{wk}_{\operatorname{grad} g}}$. For a vector field $F$ on $U$, the statements $dg = {\operatorname{wk}_F}$, $\operatorname{grad} g = F$ and "$g$ is a potential of $F$" are equivalent. (3) If $F$ is a continuously differentiable vector field, $\operatorname{div} F$ is continuous and $d({\operatorname{fl}_F}) = (\operatorname{div} F)\,dx_1 \wedge \cdots \wedge dx_n$. In particular $\operatorname{div} F$ is the constant $n$ if $F(x) = x$ for all $x \in U$. (4) If $n = 3$ and $F$ is a continuously differentiable vector field, $\operatorname{curl} F$ is a vector field and $d({\operatorname{wk}_F}) = {\operatorname{fl}_{\operatorname{curl} F}}$. (5) Let $F$ be a continuously differentiable vector field. (i) $F$ is curl-free exactly when $d({\operatorname{wk}_F}) = 0$. (ii) For $n = 2$, $d({\operatorname{wk}_F}) = (\partial_1F_2 - \partial_2F_1)\,dx_1 \wedge dx_2$. (iii) For $n = 3$, $F$ is curl-free exactly when $\operatorname{curl} F = 0$. (6) (i) Let $n = 3$. Then $\operatorname{curl}(\operatorname{grad} g) = 0$ for twice continuously differentiable $g$, and $\operatorname{div}(\operatorname{curl} F) = 0$ for twice continuously differentiable vector fields $F$. (ii) For any $n$, $\operatorname{grad} g$ is curl-free if $g$ is twice continuously differentiable. (7) Let $g, h$ be continuously differentiable functions, $F, G$ continuously differentiable vector fields and $c$ real. Then $\operatorname{grad}(cg + h) = c\operatorname{grad} g + \operatorname{grad} h$, $\operatorname{div}(cF + G) = c\operatorname{div} F + \operatorname{div} G$, and for $n = 3$, $\operatorname{curl}(cF + G) = c\operatorname{curl} F + \operatorname{curl} G$. Moreover (i) $\operatorname{grad}(gh) = g\operatorname{grad} h + h\operatorname{grad} g$; (ii) $\operatorname{div}(gF) = g\operatorname{div} F + \langle \operatorname{grad} g, F \rangle$; for $n = 3$, (iii) $\operatorname{curl}(gF) = g\operatorname{curl} F + \operatorname{grad} g \times F$ and (iv) $\operatorname{div}(F \times G) = \langle \operatorname{curl} F, G \rangle - \langle F, \operatorname{curl} G \rangle$, where $\times$ is the pointwise cross product. (8) Let $g$ be twice and $h$ once continuously differentiable. (i) $\operatorname{lap} g = \sum_i \partial_i\partial_ig$ is continuous and $d({\operatorname{fl}_{\operatorname{grad} g}}) = (\operatorname{lap} g)\,dx_1 \wedge \cdots \wedge dx_n$. (ii) $\operatorname{div}(h\operatorname{grad} g) = h\operatorname{lap} g + \langle \operatorname{grad} h, \operatorname{grad} g \rangle$. (iii) For $n = 2$, a function $u : U \to \mathbb{R}$ is harmonic exactly when it is twice continuously differentiable and $\operatorname{lap} u = 0$.
:::

## 직관

벡터장으로 할 수 있는 일은 두 가지입니다. 하나는 곡선을 따라 $\langle F, v \rangle$를 재는 것이고, 이것이 일 형식입니다. 다른 하나는 $F$가 한 조각의 면을 얼마나 지나가는지 재는 것이고, 이것이 유량 형식입니다. $\mathbb{R}^3$에서는 두 벡터 $v$, $w$가 만드는 평행사변형을 지나는 양이 $\langle F, v \times w \rangle$입니다.

$\mathbb{R}^3$에서는 함수, 벡터장, 벡터장, 함수가 차례로 $0$, $1$, $2$, $3$-형식이 되고, 세 미분은 모두 외미분 하나입니다.

| 형식의 차수 | 대응하는 것 | 외미분하면 |
|---|---|---|
| $0$ | 함수 $g$ | $\operatorname{grad} g$의 일 형식 |
| $1$ | $F$의 일 형식 | $\operatorname{curl} F$의 유량 형식 |
| $2$ | $F$의 유량 형식 | $\operatorname{div} F$가 계수인 $3$-형식 |

그래서 $\operatorname{curl}(\operatorname{grad} g) = 0$과 $\operatorname{div}(\operatorname{curl} F) = 0$은 "두 번 외미분하면 $0$"이라는 같은 사실의 두 모습입니다. (7)의 곱의 규칙 네 개도 외미분의 곱의 규칙 하나에서 나옵니다. (iv)의 뺄셈은 앞에 놓인 형식이 $1$-형식이라서 붙는 부호입니다.

발산과 그래디언트는 모든 $n$에서 정의하지만 컬은 $n = 3$에서만 정의합니다. 일 형식의 외미분은 $2$-형식인데, $2 = n - 1$일 때만 그것을 다시 유량 형식으로, 곧 벡터장으로 읽을 수 있기 때문입니다.

이름에 관해 주의할 것이 있습니다. "일 형식"의 일은 힘이 한 일이라는 뜻이고 숫자가 아닙니다. 자리가 하나인 형식은 늘 "$1$-형식"으로 씁니다. "컬"은 벡터장 $\operatorname{curl} F$의 이름이고, "회전이 없다"는 모든 $n$에서 정의된 조건입니다. $n = 3$에서 둘이 맞는다는 것이 (5)의 (iii)입니다. 라플라시안 $\operatorname{lap} g$는 그래프의 라플라스 행렬과 다른 것입니다.

## 증명

:::idea
점마다 보면 벡터와 교대형식의 대응이고, (2)–(4)는 외미분의 계수의 식이다. (6)과 (7)은 외미분의 규칙을 이 대응으로 옮긴 것이다. 유량 형식이나 일 형식이 같으면 벡터장이 같다는 것을 쓴다.
:::

:::hint
$gF$의 유량 형식은 $g\,{\operatorname{fl}_F}$이고, $F \times G$의 유량 형식은 ${\operatorname{wk}_F} \wedge {\operatorname{wk}_G}$이다.
:::

:::proof
이 증명에서 "외적 항목"은 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]이고, $\nu = dx_1 \wedge \cdots \wedge dx_n$으로 쓴다.

**(1)** (i) 두 식은 점마다 외적 항목의 (5)이다. 그 (5)에 의해 $a$를 ${\operatorname{wk}_a}$나 ${\operatorname{fl}_a}$로 보내는 함수는 $\mathbb{R}^n$에서 $\operatorname{Alt}^1(\mathbb{R}^n)$, $\operatorname{Alt}^{n-1}(\mathbb{R}^n)$으로 가는 동형사상이므로, 형식의 점마다의 값에 대응하는 벡터가 하나씩 있다. (ii) 계수함수는 $F_i$이거나 $(-1)^{i-1}F_i$이고, 사상이 $r$번 연속미분가능한 것은 성분이 그런 것이다. [[rules-for-k-times-continuously-differentiable-maps|계산 규칙]]의 (2)에 의해 부호는 상관없다. (iii) 앞의 두 등식은 (i)의 동형사상이 선형이라는 것이고, 제한은 값을 바꾸지 않는다. (iv) $n = 1$이면 외적 항목의 (4)와 (5), $n = 2$이면 $I_1 = \{2\}$, $I_2 = \{1\}$을 (i)에 넣은 것, $n = 3$이면 외적 항목의 (7)의 (i)이다.

**(2)** 퍼텐셜의 (4)에 의해 $\operatorname{grad} g$는 벡터장이고, 외미분의 정의에 의해 $dg = \sum_i (\partial_ig)\,dx_i$이므로 (1)의 (i)에 의해 $dg = {\operatorname{wk}_{\operatorname{grad} g}}$이다. $F$가 벡터장이면 (1)의 (i)의 유일성에 의해 $dg = {\operatorname{wk}_F}$는 $\operatorname{grad} g = F$와 같은 말이고, 이것은 모든 $j$에서 $\partial_jg = F_j$라는 것, 곧 퍼텐셜의 정의이다.

**(3)** 연속미분가능한 함수의 편도함수는 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 연속이므로 $\operatorname{div} F$는 연속이다. 외미분의 (5)를 $h_i = (-1)^{i-1}F_i$에 쓰면 $(-1)^{i-1}(-1)^{i-1} = 1$이므로 $d({\operatorname{fl}_F}) = (\sum_i \partial_iF_i)\,\nu$이다. $F(x) = x$이면 $\partial_iF_i = 1$이다.

**(4)** 외미분의 (2)의 (iii)에 의해 $d({\operatorname{wk}_F})$의 계수함수는 $i < j$일 때 $\partial_iF_j - \partial_jF_i$이다. $dx_1 \wedge dx_3 = -dx_3 \wedge dx_1$이므로
$$
\begin{aligned}
&d({\operatorname{wk}_F}) \\
&\quad = (\partial_2F_3 - \partial_3F_2)\,dx_2 \wedge dx_3 \\
&\qquad + (\partial_3F_1 - \partial_1F_3)\,dx_3 \wedge dx_1 \\
&\qquad + (\partial_1F_2 - \partial_2F_1)\,dx_1 \wedge dx_2
\end{aligned}
$$
이고, (1)의 (iv)에 의해 오른쪽은 ${\operatorname{fl}_{\operatorname{curl} F}}$이다. $\operatorname{curl} F$의 성분은 연속이다.

**(5)** (i)은 외미분의 (2)의 (iii)과 회전이 없다는 것의 정의이다. (ii)는 그 계수의 식에서 $i = 1$, $j = 2$인 경우이다. (iii) (4)와 (1)의 (i)의 유일성에 의해 $d({\operatorname{wk}_F}) = 0$은 $\operatorname{curl} F = 0$과 같은 말이다.

**(6)** [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (2)를 쓴다. $g$가 두 번 연속미분가능하면 $\operatorname{grad} g$는 연속미분가능하고 $d({\operatorname{wk}_{\operatorname{grad} g}}) = d(dg) = 0$이다. (5)의 (i)에서 (ii)가, (5)의 (iii)에서 (i)의 앞부분이 나온다. $F$가 두 번 연속미분가능하면 $\operatorname{curl} F$는 연속미분가능하고, (3)과 (4)에 의해
$$
\begin{aligned}
(\operatorname{div}(\operatorname{curl} F))\,\nu &= d({\operatorname{fl}_{\operatorname{curl} F}}) \\
&= d(d({\operatorname{wk}_F})) = 0
\end{aligned}
$$
이다. $\nu$의 계수가 $0$이므로 $\operatorname{div}(\operatorname{curl} F) = 0$이다.

**(7)** 선형성과 (i)은 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)를 성분마다 쓴 것이다. $gF$, $F \times G$의 성분은 연속미분가능한 함수의 곱과 합이므로 두 사상은 연속미분가능하다.

(ii) (1)의 (iii)과 외미분의 규칙의 (1)에 의해
$$
\begin{aligned}
&(\operatorname{div}(gF))\,\nu = d(g\,{\operatorname{fl}_F}) \\
&\quad = {\operatorname{wk}_{\operatorname{grad} g}} \wedge {\operatorname{fl}_F} + g\,d({\operatorname{fl}_F}) \\
&\quad = \bigl(\langle \operatorname{grad} g, F \rangle + g\operatorname{div} F\bigr)\,\nu
\end{aligned}
$$
이다. 마지막 등식은 외적 항목의 (6)과 (3)이다.

(iii) 마찬가지로
$$
\begin{aligned}
&{\operatorname{fl}_{\operatorname{curl}(gF)}} = d(g\,{\operatorname{wk}_F}) \\
&\quad = {\operatorname{wk}_{\operatorname{grad} g}} \wedge {\operatorname{wk}_F} + g\,d({\operatorname{wk}_F}) \\
&\quad = {\operatorname{fl}_{\operatorname{grad} g \times F}} + g\,{\operatorname{fl}_{\operatorname{curl} F}}
\end{aligned}
$$
이다. 마지막 등식은 외적 항목의 (7)의 (iii)과 (4)이다. (1)의 (iii)과 유일성에서 원하는 등식이 나온다.

(iv) 외적 항목의 (7)의 (iii)에 의해 ${\operatorname{fl}_{F \times G}} = {\operatorname{wk}_F} \wedge {\operatorname{wk}_G}$이다. ${\operatorname{wk}_F}$가 $1$-형식이므로 외미분의 규칙의 (1)에 의해
$$
\begin{aligned}
&(\operatorname{div}(F \times G))\,\nu \\
&\quad = {\operatorname{fl}_{\operatorname{curl} F}} \wedge {\operatorname{wk}_G} \\
&\qquad - {\operatorname{wk}_F} \wedge {\operatorname{fl}_{\operatorname{curl} G}}
\end{aligned}
$$
이다. [[wedge-product-properties|쐐기곱의 성질]]의 (2)에 의해 $2$-형식과 $1$-형식의 순서를 바꾸면 부호는 $(-1)^2 = 1$이므로, 외적 항목의 (6)에 의해 첫째 항은 $\langle G, \operatorname{curl} F \rangle\,\nu$이고 둘째 항은 $\langle F, \operatorname{curl} G \rangle\,\nu$를 뺀 것이다.

**(8)** (i) $\operatorname{grad} g$의 $i$번째 성분은 $\partial_ig$이므로 첫째 식은 정의이고, 나머지는 (3)을 $\operatorname{grad} g$에 쓴 것이다. (ii)는 (7)의 (ii)에서 함수가 $h$이고 벡터장이 $\operatorname{grad} g$인 경우이다. (iii)은 (i)의 식과 조화함수의 정의이다.
:::

## 예시와 반례

:::example[성분이 다항식인 벡터장]
$\mathbb{R}^3$에서 $F(x) = (x_2x_3,\ x_1^2,\ x_1x_2x_3)$이면
$$
\begin{aligned}
\operatorname{div} F &= x_1x_2, \\
\operatorname{curl} F &= (x_1x_3,\ x_2 - x_2x_3, \\
&\qquad 2x_1 - x_3)
\end{aligned}
$$
입니다. (6)의 (i)을 확인해 보면 $\operatorname{div}(\operatorname{curl} F) = x_3 + (1 - x_3) - 1 = 0$입니다.
:::

:::example[한 축을 도는 흐름]
$a \in \mathbb{R}^3$를 정하고 $F(x) = a \times x$라 합시다. $F = (a_2x_3 - a_3x_2,\ a_3x_1 - a_1x_3,\ a_1x_2 - a_2x_1)$이므로 $\operatorname{div} F = 0$이고 $\operatorname{curl} F = 2a$입니다. $a \ne 0$이면 컬은 도는 축의 방향을 가리킵니다.
:::

:::counterexample[발산과 컬이 모두 0 이지만 0 이 아닌 벡터장]
$\mathbb{R}^3$에서 $F(x) = (x_1, -x_2, 0)$이면 $\operatorname{div} F = 1 - 1 = 0$이고 $\operatorname{curl} F = 0$이지만 $F \ne 0$입니다. $F$는 $g(x) = \frac{1}{2}(x_1^2 - x_2^2)$의 그래디언트이고 $\operatorname{lap} g = 0$입니다.
:::

:::counterexample[컬의 곱의 규칙에서 둘째 항을 빼고 계산한 경우]
$F$가 값이 $e_1$인 상수 벡터장이고 $g(x) = x_2$이면 $g\operatorname{curl} F = 0$입니다. 그러나 $gF = (x_2, 0, 0)$의 컬은 $(0, 0, -1)$입니다. 이것은 둘째 항 $\operatorname{grad} g \times F = e_2 \times e_1 = -e_3$입니다.
:::

## 확인 질문

:::check[평면의 벡터장을 공간의 벡터장으로 볼 때]
$P, Q : \mathbb{R}^2 \to \mathbb{R}$가 연속미분가능하고 $F(x) = (P(x_1, x_2), Q(x_1, x_2), 0)$이 $\mathbb{R}^3$ 위의 벡터장이라 합시다. $\operatorname{curl} F$는 무엇입니까?

**답.** $F_3 = 0$이고 $P$, $Q$는 $x_3$에 따르지 않으므로 처음 두 성분은 $0$이고, $\operatorname{curl} F$의 $x$에서의 값은 $(0, 0, \partial_1Q(x_1, x_2) - \partial_2P(x_1, x_2))$입니다. 셋째 성분은 (5)의 (ii)의 계수와 같은 식입니다.
:::

:::check[직선 위의 발산과 라플라시안]
$n = 1$이면 $\operatorname{div} F$와 $\operatorname{lap} g$는 무엇입니까? $F$는 회전이 없습니까?

**답.** $\operatorname{div} F = \partial_1F_1$이고 $\operatorname{lap} g = \partial_1\partial_1g$입니다. ${\operatorname{wk}_F}$는 $\mathbb{R}^1$의 열린집합 위의 $1$-형식이므로 그 외미분은 $0$이고, (5)의 (i)에 의해 $F$는 회전이 없습니다.
:::
