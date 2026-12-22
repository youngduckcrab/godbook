---
title: 입방체 위의 적분과 이미 아는 적분
title_en: Integrals over Cubes and Known Integrals
aliases: [1-입방체와 곡선, 선적분과 1-형식의 적분, 옮긴 1-입방체, 옮긴 사슬, line integral as integral of a 1-form]
kind: theorem
field: real-analysis
msc: ["58A10", "26B20"]
level: undergrad
summary: "곡선과 1-입방체가 일대일로 대응하고, 일 형식의 1-입방체 위의 적분이 벡터장의 선적분과 같다는 것을 증명한다. 포함 입방체 위의 적분은 상자 위의 리만 적분이고, 안쪽에서 단사인 n-입방체 위의 n-형식의 적분은 상 위의 적분에 방향의 부호를 붙인 것이다."
requires: [set, subset, set-operations, function, function-composition, image-and-preimage, injective-surjective-bijective, real-function-space, order-properties-of-reals, absolute-value, interval, metric-space-examples, open-set-in-metric-space, continuous-map, composition-of-continuous-maps, subspace-and-continuity, closed-set, interior-and-closure, compact-space, convex-set, intermediate-value-theorem, continuous-function, derivative, riemann-integral, finite-sum-of-reals, standard-basis, standard-inner-product, determinant, matrix-of-a-linear-map, invertible-linear-maps, determinant-and-invertibility, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, total-derivative, partial-derivative, continuously-differentiable-map, derivative-in-one-variable-and-total-derivative, curves-and-mean-value-inequality, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-of-a-curve, reparametrization-and-line-integrals, line-integral-of-a-function, closed-box-in-rn, riemann-integral-on-a-rectangle, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, riemann-integral-on-a-box-in-low-dimensions, jordan-measurable-set, integral-over-a-jordan-measurable-set, change-of-variables-theorem, change-of-variables-with-degenerate-boundary, forms-on-r3-and-cross-product, differential-form, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Definition 9.2.7, Definition 9.2.9 (p.74); 9.3.2소절 Vector fields, Definition 9.3.8 과 그 뒤 (p.88)"
    checked: original
    note: "Definition 9.2.9 는 1-형식의 경로 위의 적분을 ω_j(γ(t))γ_j′(t) 의 합의 적분으로 정하고, Definition 9.3.8 뒤의 등식은 벡터장의 적분이 그 성분을 계수로 하는 1-형식의 적분과 같다고 적는다. (2)의 등식과 같은 내용이다. 출처의 경로는 닫힌구간 위의 사상이고 도함수가 0 이 아닌 것이며, 이 항목은 ℝ¹ 의 상자에서 정의된 1-입방체와 닫힌구간 위의 곡선을 (1)로 잇는다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Motivation: line integrals 절, tex/diffgeo/stokes.tex:71–74; Cells 절, tex/diffgeo/stokes.tex:205–219, 282–294; Back to Earth: A comparison to what you learned in vector calculus 절, tex/diffgeo/stokes.tex:646–657, 673–690; 연습문제, tex/diffgeo/stokes.tex:889–897"
    checked: original
    note: "1-cell 이 곡선이라고 적는다(213행). (1)의 대응이다. 71–74행은 1-형식의 곡선 위의 적분을 점 c(t) 에서 c′(t) 에 형식을 쓴 값의 적분으로 정하고, 673–690행은 벡터장의 일의 적분이 대응하는 1-형식의 적분이라고 적는다. (2)와 같은 내용이다. 646–657행은 구간, 직사각형, 상자 위의 보통의 적분을 n-형식의 적분으로 읽으며, (4)에 해당한다. 282–294행의 정리는 방향을 뒤집는 매개변수 바꾸기에서 적분의 부호가 바뀐다고 진술하고, 반례 '상이 같고 적분의 부호가 다른 두 입방체'의 두 입방체가 그런 짝이다. 889–897행의 연습문제는 곡선의 길이를 주는 1-형식이 없음을 보이게 한다. 확인 질문 '함수의 선적분 ∫f ds 도 어떤 1-형식의 적분으로 나타낼 수 있는가?'의 물음과 같고, 답은 곡선을 뒤집어 얻는다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 4절 Integration, 식 (7) (p.8); 2. Stokes' Theorem, 2절 뒤의 Exercise 1 (p.16)"
    checked: original
    note: "ℝⁿ 위의 콤팩트 받침 n-형식의 적분을 계수함수의 보통의 리만 적분으로 정한다. (4)의 첫째 등식에 해당한다. 출처는 상자 대신 콤팩트 받침을 쓴다. 2장의 Exercise 1 은 ℝ³ 의 벡터장에 대응하는 1-형식의 적분이 선적분임을 보이게 하며, (2)의 n = 3 인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $k$-입방체와 그 상, 편도함수 $\partial_1 c$, 포함 입방체 $i_T$는 [[cube-in-rn|k-입방체]], 형식은 [[differential-form|미분형식]], $\int_c \omega$는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]]의 것이다. 곡선, 뒤집은 곡선 $\gamma^-$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], 곡선열은 [[chain-of-curves|곡선열]], 벡터장과 선적분 $\int_\gamma F$, $\int_\Gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 일 형식 ${\operatorname{wk}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $te_1$은 $1$에서의 값이 $t$인 $\mathbb{R}^1$의 원소이다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)).

곡선의 매개변수는 실수이고 $1$-입방체의 매개변수는 $\mathbb{R}^1$의 원소이므로, 둘은 같은 사상이 아니다. (1)이 둘 사이를 옮긴다.

1. (곡선과 $1$-입방체) $a < b$인 실수 $a$, $b$에 대하여 $T_{a,b} = \{te_1 : a \le t \le b\} \subseteq \mathbb{R}^1$이라 하자. $T_{a,b}$는 비퇴화 닫힌 상자이고, $\mathbb{R}^1$의 비퇴화 닫힌 상자는 모두 이 꼴이다.
   - (i) $\gamma : [a, b] \to \mathbb{R}^n$이 연속미분가능한 곡선이면, $te_1$에서의 값이 $\gamma(t)$인 사상 $\overline{\gamma} : T_{a,b} \to \mathbb{R}^n$은 $1$-입방체이고 모든 $t \in [a, b]$에서 $\partial_1 \overline{\gamma}(te_1) = \gamma'(t)$이다. $\overline{\gamma}$를 **$\gamma$를 옮긴 $1$-입방체**라 한다. $\overline{\gamma}$의 상은 $\gamma$의 상이다. 집합의 폐포와 같은 윗줄을 쓰지만, 윗줄 아래에 곡선이나 곡선열이 있으면 이 뜻이다.
   - (ii) $c : T_{a,b} \to \mathbb{R}^n$이 $1$-입방체이면 $c = \overline{\gamma}$인 $[a, b]$ 위의 연속미분가능한 곡선 $\gamma$가 정확히 하나 있고, 그것은 $t$에서의 값이 $c(te_1)$인 함수이다.
2. (선적분) $U$가 $\mathbb{R}^n$의 열린집합, $F$가 $U$ 위의 벡터장, $\gamma$가 $U$ 안의 연속미분가능한 곡선이면
   $$
   \int_{\overline{\gamma}} {\operatorname{wk}_F} = \int_\gamma F
   $$
   이다. $n = 2$이고 $P$, $Q : U \to \mathbb{R}$가 연속이면
   $$
   \begin{aligned}
   &\int_{\overline{\gamma}} P\,dx_1 + Q\,dx_2 \\
   &\quad = \int_\gamma P\,dx + Q\,dy
   \end{aligned}
   $$
   이다. 왼쪽은 형식 $P\,dx_1 + Q\,dx_2$의 적분이고 오른쪽은 선적분의 표기이다. $U$ 위의 모든 연속인 $1$-형식은 정확히 하나의 벡터장 $F$에 대하여 ${\operatorname{wk}_F}$이다.
3. (곡선열과 사슬) 곡선열 $\Gamma = (\gamma_1, \dots, \gamma_k)$에 대하여 $1$-입방체 사슬 $\overline{\Gamma} = \overline{\gamma_1} + \cdots + \overline{\gamma_k}$를 **$\Gamma$를 옮긴 사슬**이라 한다.
   - (i) $\Gamma$가 $U$ 안의 곡선열이고 $F$가 $U$ 위의 벡터장이면 $\int_{\overline{\Gamma}} {\operatorname{wk}_F} = \int_\Gamma F$이다.
   - (ii) $\gamma$가 연속미분가능한 곡선이면 $\overline{\gamma^-}$와 $-\overline{\gamma}$의 적분이 같다.
   - (iii) $\gamma \circ h$가 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 뜻으로 $\gamma$를 다시 매긴 곡선이고 $h$가 끝점을 지키면 $\overline{\gamma \circ h}$와 $\overline{\gamma}$의 적분이 같다. $h$가 끝점을 맞바꾸면 $\overline{\gamma \circ h}$와 $-\overline{\gamma}$의 적분이 같다.
4. (상자 위의 적분) $T \subseteq \mathbb{R}^n$이 비퇴화 닫힌 상자이고 $f$가 $T$를 포함하는 열린집합 위의 실숫값 연속함수이면
   $$
   \int_{i_T} f\,dx_1 \wedge \cdots \wedge dx_n = \int_T f
   $$
   이다. $n = 1$이고 $T = T_{a,b}$이면 이 수는 $\int_a^b f(te_1)\,dt$이다. $n = 2$이고 $a_1 < b_1$, $a_2 < b_2$이며 $T = \{x \in \mathbb{R}^2 : a_1 \le x_1 \le b_1,\ a_2 \le x_2 \le b_2\}$이면 이 수는 $[a_1, b_1] \times [a_2, b_2]$에서 $(s, t)$에서의 값이 $f((s, t))$인 함수의 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]이다. 안쪽 괄호의 $(s, t)$는 $\mathbb{R}^2$의 원소이다.
5. (매개된 집합 위의 적분) $T \subseteq \mathbb{R}^n$이 비퇴화 닫힌 상자, $c : T \to \mathbb{R}^n$이 $n$-입방체이고 $\operatorname{Int} T$의 모든 점 $t$에서 $\det\,[Dc(t)] \ne 0$이라 하자. 그러면 $\operatorname{Int} T$의 모든 점에서 $\varepsilon\det\,[Dc(t)] > 0$인 $\varepsilon \in \{1, -1\}$이 정확히 하나 있다. $f$가 $c(T)$를 포함하는 $\mathbb{R}^n$의 열린집합 위의 실숫값 연속함수라 하자.
   - (i)
     $$
     \begin{aligned}
     &\int_c f\,dx_1 \wedge \cdots \wedge dx_n \\
     &= \varepsilon \int_T f(c(t)) \\
     &\qquad \cdot |\det\,[Dc(t)]|\,dt
     \end{aligned}
     $$
     이다.
   - (ii) $c$가 $\operatorname{Int} T$에서 단사이면 $c(T)$는 [[jordan-measurable-set|조르당 가측]]이고
     $$
     \begin{aligned}
     &\int_c f\,dx_1 \wedge \cdots \wedge dx_n \\
     &\quad = \varepsilon \int_{c(T)} f
     \end{aligned}
     $$
     이다. 오른쪽은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]이다. $f = 1$이면 왼쪽은 $\varepsilon\operatorname{vol}(c(T))$이다.

   $g : U \to \mathbb{R}^n$이 열린집합 $U \supseteq T$에서 연속미분가능하고 단사이며 $T$의 모든 점 $t$에서 $Dg(t)$가 가역이면, $c = g|_T$는 (ii)의 가정을 만족하고 (i)의 오른쪽 적분은 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1)을 $S = T$에 쓴 등식의 오른쪽 적분이다.
:::

:::english
$n$ is a natural number; cubes, chains, forms, curves, chains of curves, vector fields, line integrals and the work form ${\operatorname{wk}_F}$ are those of the corresponding entries, and $te_1$ is the element of $\mathbb{R}^1$ with value $t$ at $1$. The parameter of a curve is a real number and that of a $1$-cube is an element of $\mathbb{R}^1$; (1) translates between them.

1. (Curves and $1$-cubes) For real $a < b$ let $T_{a,b} = \{te_1 : a \le t \le b\}$. This is a nondegenerate closed box, and every nondegenerate closed box of $\mathbb{R}^1$ is of this form. (i) If $\gamma : [a, b] \to \mathbb{R}^n$ is a continuously differentiable curve, the map $\overline{\gamma} : T_{a,b} \to \mathbb{R}^n$ with value $\gamma(t)$ at $te_1$ is a $1$-cube with $\partial_1\overline{\gamma}(te_1) = \gamma'(t)$ for all $t \in [a, b]$; it is called the **$1$-cube of $\gamma$**. Its image is that of $\gamma$. (ii) If $c : T_{a,b} \to \mathbb{R}^n$ is a $1$-cube, there is exactly one continuously differentiable curve $\gamma$ on $[a, b]$ with $c = \overline{\gamma}$, namely the function with value $c(te_1)$ at $t$.
2. (Line integrals) If $U \subseteq \mathbb{R}^n$ is open, $F$ is a vector field on $U$ and $\gamma$ is a continuously differentiable curve in $U$, then $\int_{\overline{\gamma}} {\operatorname{wk}_F} = \int_\gamma F$. If $n = 2$ and $P, Q : U \to \mathbb{R}$ are continuous, then $\int_{\overline{\gamma}} P\,dx_1 + Q\,dx_2 = \int_\gamma P\,dx + Q\,dy$, the integral of a form on the left and the notation for a line integral on the right. Every continuous $1$-form on $U$ is ${\operatorname{wk}_F}$ for exactly one vector field $F$.
3. (Chains of curves) For a chain of curves $\Gamma = (\gamma_1, \dots, \gamma_k)$ let $\overline{\Gamma} = \overline{\gamma_1} + \cdots + \overline{\gamma_k}$, the **chain of $1$-cubes of $\Gamma$**. (i) If $\Gamma$ is in $U$ and $F$ is a vector field on $U$, then $\int_{\overline{\Gamma}} {\operatorname{wk}_F} = \int_\Gamma F$. (ii) $\overline{\gamma^-}$ and $-\overline{\gamma}$ have the same integrals. (iii) If $\gamma \circ h$ is a reparametrized curve and $h$ preserves the endpoints, then $\overline{\gamma \circ h}$ and $\overline{\gamma}$ have the same integrals; if $h$ exchanges the endpoints, then $\overline{\gamma \circ h}$ and $-\overline{\gamma}$ do.
4. (Integrals over a box) If $T \subseteq \mathbb{R}^n$ is a nondegenerate closed box and $f$ is a real-valued continuous function on an open set containing $T$, then $\int_{i_T} f\,dx_1 \wedge \cdots \wedge dx_n = \int_T f$. For $n = 1$ and $T = T_{a,b}$ this number is $\int_a^b f(te_1)\,dt$. For $n = 2$ and $T = \{x : a_1 \le x_1 \le b_1,\ a_2 \le x_2 \le b_2\}$ with $a_1 < b_1$, $a_2 < b_2$ it is the integral over the rectangle $[a_1, b_1] \times [a_2, b_2]$ of the function with value $f((s, t))$ at $(s, t)$.
5. (Integrals over parametrized sets) Let $T \subseteq \mathbb{R}^n$ be a nondegenerate closed box and $c : T \to \mathbb{R}^n$ an $n$-cube with $\det\,[Dc(t)] \ne 0$ at all points of $\operatorname{Int} T$. Then there is exactly one $\varepsilon \in \{1, -1\}$ with $\varepsilon\det\,[Dc(t)] > 0$ on $\operatorname{Int} T$. Let $f$ be a real-valued continuous function on an open set containing $c(T)$. (i) $\int_c f\,dx_1 \wedge \cdots \wedge dx_n = \varepsilon \int_T f(c(t))\,|\det\,[Dc(t)]|\,dt$. (ii) If $c$ is injective on $\operatorname{Int} T$, then $c(T)$ is Jordan measurable and $\int_c f\,dx_1 \wedge \cdots \wedge dx_n = \varepsilon \int_{c(T)} f$; for $f = 1$ the left side is $\varepsilon\operatorname{vol}(c(T))$. If $g : U \to \mathbb{R}^n$ is continuously differentiable and injective on an open $U \supseteq T$ with $Dg(t)$ invertible for all $t \in T$, then $c = g|_T$ satisfies the hypotheses of (ii), and the integral on the right of (i) is the right-hand integral in part (1) of the change of variables theorem for $S = T$.
:::

## 직관

입방체 위의 적분을 새로 정했으니, 앞에서 배운 적분과 어긋나지 않는지 확인해야 합니다. 이 항목은 네 가지를 맞추어 봅니다.

곡선 $\gamma$의 매개변수는 수 $t$이고 $1$-입방체의 매개변수는 $\mathbb{R}^1$의 벡터 $te_1$입니다. 글자로는 다르지만 담고 있는 정보는 같습니다. 다만 $1$-입방체는 상자보다 큰 열린집합까지 매끄럽게 늘일 수 있어야 하는데, 곡선의 정의에는 그런 말이 없습니다. 곡선을 양 끝에서 접선 방향으로 곧게 이어 가면 늘어난 곡선도 연속미분가능하므로 이 차이가 메워집니다.

벡터장 $F$의 선적분은 $\langle F, \gamma' \rangle$을 적분한 것입니다. 일 형식 ${\operatorname{wk}_F}$는 벡터 $v$에 $\langle F, v \rangle$을 짝지으므로, 거기에 $\gamma'$을 넣어 적분한 것과 같은 수가 됩니다. 1-형식의 적분이라는 말은 선적분을 다른 말로 부른 것입니다.

$n$-입방체 위의 $n$-형식의 적분은 상 $c(T)$ 위의 보통의 적분과 거의 같습니다. 다른 점은 부호뿐입니다. 집합 $c(T)$는 자신이 어떤 순서의 좌표로 매개되었는지 기억하지 못하지만, 입방체 $c$는 기억합니다. 그 기억이 $\varepsilon$입니다. $c$가 안쪽에서 단사라는 가정은 (5)의 (ii)에서 같은 곳을 두 번 세지 않으려고 쓰고, (i)에서는 쓰지 않습니다.

## 증명

:::idea
(1)은 곡선을 양 끝에서 일차식으로 늘여 확장을 만든다. (2), (3)은 피적분함수를 견주고, (4)는 앞 항목의 결과를 구간과 직사각형으로 옮긴다. (5)의 부호는 사잇값 정리로 정하고, 나머지는 안쪽에서만 단사인 변수 바꾸기이다.
:::

:::hint
- (1)의 (i)에서 $t < a$이면 $\gamma(a) + (t - a)\gamma'(a)$로 늘인다. $a$에서 왼쪽과 오른쪽의 미분이 맞는가?
- (5)에서 $\det\,[Dc]$의 부호가 $\operatorname{Int} T$의 두 점에서 다르면, 두 점을 잇는 선분에서 무슨 일이 생기는가?
:::

:::proof
**1의 증명.** 첫 문장은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i)이다. 부피가 $b - a$이므로 비퇴화는 $a < b$와 같다.

(i) 곡선 $\tilde{\gamma} : \mathbb{R} \to \mathbb{R}^n$을
$$
\begin{aligned}
&\tilde{\gamma}(t) = \\
&\begin{cases}
\gamma(a) + (t - a)\gamma'(a) & (t < a) \\
\gamma(t) & (a \le t \le b) \\
\gamma(b) + (t - b)\gamma'(b) & (b < t)
\end{cases}
\end{aligned}
$$
로 정하고, $t$에서의 값이 $\max\{a, \min\{t, b\}\}$인 함수를 $\kappa : \mathbb{R} \to [a, b]$라 하자. 모든 $t$에서 $\tilde{\gamma}$가 미분가능하고 $\tilde{\gamma}'(t) = \gamma'(\kappa(t))$임을 보이자. $t < a$, $a < t < b$, $b < t$이면 $t$의 가까이에서 $\tilde{\gamma}$가 일차식이거나 $\gamma$이므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)와 (1)의 (다)에서 나온다. $t = a$라 하자. $\varepsilon > 0$이면 그 항목의 (1)의 (다)에 의해 양수 $\delta \le b - a$가 있어 $a \le s < a + \delta$에서 $\lVert \gamma(s) - \gamma(a) - (s - a)\gamma'(a) \rVert \le \varepsilon|s - a|$이고, $s < a$이면 $\tilde{\gamma}(s) - \tilde{\gamma}(a) - (s - a)\gamma'(a) = 0$이다. 그러므로 같은 (다)에 의해 $\tilde{\gamma}'(a) = \gamma'(a)$이다. $t = b$에서도 같다.

$|\kappa(s) - \kappa(t)| \le |s - t|$이므로 $\kappa$는 연속이고, [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (1)에 의해 $\gamma'$은 연속이다. 따라서 $\tilde{\gamma}' = \gamma' \circ \kappa$는 연속이고([[composition-of-continuous-maps|연속함수의 합성]]) $\tilde{\gamma}$는 연속미분가능하다(곡선의 미분과 평균값 부등식의 (5)). 구간 $\mathbb{R}$에서 [[continuously-differentiable-map|연속미분가능한 사상]]의 (4)의 (i)을 쓰면, $te_1$에서의 값이 $\tilde{\gamma}(t)$인 사상 $\hat{\gamma} : \mathbb{R}^1 \to \mathbb{R}^n$은 연속미분가능하다. $\hat{\gamma}$는 $T_{a,b}$에서 $\overline{\gamma}$와 같으므로 $\overline{\gamma}$는 $1$-입방체이고 $\hat{\gamma}$는 그 확장이다. [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (2)의 (ii)에 의해 $t \in [a, b]$에서 $\partial_1 \overline{\gamma}(te_1) = D\hat{\gamma}(te_1)e_1 = \tilde{\gamma}'(t) = \gamma'(t)$이다. 상은 정의에서 같다.

(ii) $c = \overline{\gamma}$이면 $\gamma(t) = c(te_1)$이어야 하므로 많아야 하나이다. $\gamma(t) = c(te_1)$로 정하고 $\hat{c} : O \to \mathbb{R}^n$을 $c$의 확장이라 하자. $t \in [a, b]$이면 $O$가 열린집합이고 $\lVert se_1 - te_1 \rVert = |s - t|$이므로 양수 $\delta$가 있어 $J = (t - \delta, t + \delta)$의 모든 $s$에서 $se_1 \in O$이다. $s$에서의 값이 $\hat{c}(se_1)$인 $J$ 위의 곡선은 1변수 미분과 전미분의 일치의 (2)의 (ii)에 의해 $t$에서 미분가능하고 그 미분계수는 $D\hat{c}(te_1)e_1 = \partial_1 c(te_1)$이다. $J \cap [a, b]$에서 이 곡선은 $\gamma$와 같으므로, 곡선의 미분과 평균값 부등식의 (1)의 (다)에 의해 $\gamma$는 $t$에서 미분가능하고 $\gamma'(t) = \partial_1 c(te_1)$이다. [[cube-in-rn|k-입방체]]의 (1)의 (i)에 의해 $\partial_1 c$는 연속이고 $t$에서의 값이 $te_1$인 함수도 연속이므로 $\gamma'$은 연속이다. 따라서 $\gamma$는 연속미분가능한 곡선이고 $c = \overline{\gamma}$이다.

**2의 증명.** $\gamma$의 정의역을 $[a, b]$라 하자. 일 형식의 정의와 (1)의 (i)에 의해, $te_1 \in T_{a,b}$에서 $\int_{\overline{\gamma}} {\operatorname{wk}_F}$의 피적분함수의 값은
$$
\begin{aligned}
&{\operatorname{wk}_F}(\overline{\gamma}(te_1))(\partial_1 \overline{\gamma}(te_1)) \\
&\quad = \langle F(\gamma(t)), \gamma'(t) \rangle
\end{aligned}
$$
이다. [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 이 함수의 $T_{a,b}$ 위의 적분은 $\int_a^b \langle F(\gamma(t)), \gamma'(t) \rangle\,dt = \int_\gamma F$이다. $n = 2$이고 $F = (P, Q)$이면 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (1)의 (i)에 의해 ${\operatorname{wk}_F} = P\,dx_1 + Q\,dx_2$이고, $\int_\gamma P\,dx + Q\,dy$는 정의에 의해 $\int_\gamma F$이다([[vector-field-and-line-integral|벡터장의 선적분]]의 (3)). 마지막 문장은 벡터장과 형식의 (1)의 (i)과, $r = 0$으로 둔 (ii)이다.

**3의 증명.** (i) 사슬 위의 적분과 곡선열을 따른 선적분은 모두 항마다의 적분의 합이므로 (2)에서 나온다.

(ii), (iii) $\omega$가 $\mathbb{R}^n$ 위의 연속인 $1$-형식이면 (2)에 의해 $\omega = {\operatorname{wk}_F}$인 벡터장 $F$가 있다. [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\overline{\gamma^-}} \omega = \int_{\gamma^-} F = -\int_\gamma F = \int_{-\overline{\gamma}} \omega$이다. (iii)도 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (2)의 (i)과 (ii)로 같게 한다.

**4의 증명.** 첫째 등식은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (iii)이다. $n = 1$, $n = 2$의 경우는 1차원·2차원 적분과 상자 위의 적분의 (1)의 (iv)와 (2)의 (iv)이다.

**5의 증명.** $u(t) = \det\,[Dc(t)]$로 쓰자. 입방체 위의 적분의 (7)의 (ii)에 의해 $u(t)$는 상수 형식 $dx_1 \wedge \cdots \wedge dx_n$의 $c$ 위의 적분의 피적분함수이므로, 그 항목의 (1)의 (i)에 의해 $u : T \to \mathbb{R}$는 연속이다.

$t$, $t' \in \operatorname{Int} T$라 하자. 닫힌 상자와 부피의 (5)에 의해 $0 \le s \le 1$이면 $(1 - s)t + st' \in \operatorname{Int} T$이고, $s$에서의 값이 $u((1 - s)t + st')$인 함수 $[0, 1] \to \mathbb{R}$는 연속이고 $0$이 되지 않는다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $u(t)$와 $u(t')$의 부호는 같다. [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (i)에 의해 $\operatorname{Int} T \ne \emptyset$이므로 $\varepsilon$이 정확히 하나 있다. 같은 (i)에 의해 $T$는 $\operatorname{Int} T$의 폐포이고, $\{t \in T : 0 \le \varepsilon u(t)\}$는 $T$에서 닫힌집합이고 $\operatorname{Int} T$를 포함하므로 $T$ 전체이다. 따라서 $T$의 모든 점에서 $u(t) = \varepsilon\,|u(t)|$이다.

(i) 입방체 위의 적분의 (7)의 (ii)에 이 식을 넣고 $\varepsilon$을 적분 밖으로 꺼낸다([[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)).

(ii) $\hat{c} : O \to \mathbb{R}^n$을 $c$의 확장이라 하자. $\operatorname{Int} T$의 점에서 $D\hat{c}(t) = Dc(t)$이고 행렬식이 $0$이 아니므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)과 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 가역이다. 안쪽에서만 단사인 변수 바꾸기의 (4)의 (ii)를 $\hat{c}$에 쓰면 $c(T)$는 조르당 가측이고 $\int_{c(T)} f = \int_T f(c(t))\,|u(t)|\,dt$, $\operatorname{vol}(c(T)) = \int_T |u(t)|\,dt$이다. (i)과 견주면 된다.

마지막 문장에서 $g|_T$는 확장 $g$를 갖는 $n$-입방체이고 $\operatorname{Int} T$에서 단사이며, 가역이면 행렬식이 $0$이 아니므로 가정이 성립한다. $T$는 콤팩트이고(닫힌 상자와 부피의 (3)) [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이므로 변수 바꾸기 정리의 (1)을 $S = T$에 쓸 수 있고, 그 오른쪽 피적분함수는 $f(g(t))\,|\det\,[Dg(t)]|$이다.
:::

## 예시와 반례

:::example[포물선 조각을 두 가지로 적분하기]
$\gamma : [0, 2] \to \mathbb{R}^2$를 $\gamma(t) = (t, t^2)$로 정하고 $F(x) = (x_2, 3x_1)$이라 합시다. 선적분은
$$
\begin{aligned}
\int_\gamma F &= \int_0^2 (t^2 \cdot 1 + 3t \cdot 2t)\,dt \\
&= \int_0^2 7t^2\,dt = \frac{56}{3}
\end{aligned}
$$
입니다. 옮긴 $1$-입방체 $\overline{\gamma}$의 정의역은 $\{te_1 : 0 \le t \le 2\}$이고 $\partial_1 \overline{\gamma}(te_1) = (1, 2t)$입니다. 형식 $x_2\,dx_1 + 3x_1\,dx_2$에 점 $(t, t^2)$과 벡터 $(1, 2t)$를 넣으면 같은 $7t^2$이 나옵니다.
:::

:::example[삼각형의 넓이 형식]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$에서 $c(t) = (t_1,\ t_1t_2)$라 합시다. $\det\,[Dc(t)] = t_1$은 $\operatorname{Int} T$에서 양수이고 $c$는 거기서 단사입니다. 변 $t_1 = 0$은 원점으로 오그라듭니다. 상은 꼭짓점이 $(0, 0)$, $(1, 0)$, $(1, 1)$인 삼각형이고, (5)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{vol}(c(T)) &= \int_c dx_1 \wedge dx_2 \\
&= \int_0^1 u\,du \cdot 1 = \frac{1}{2}
\end{aligned}
$$
입니다.
:::

:::counterexample[상이 같고 적분의 부호가 다른 두 입방체]
$T$는 앞 예의 정사각형이고 $c_1(t) = (t_1, t_2)$, $c_2(t) = (t_2, t_1)$이라 합시다. 둘의 상은 같은 정사각형이지만 $\det\,[Dc_1(t)] = 1$, $\det\,[Dc_2(t)] = -1$입니다. 그래서 $\int_{c_1} dx_1 \wedge dx_2 = 1$이고 $\int_{c_2} dx_1 \wedge dx_2 = -1$입니다. (5)에서 $\varepsilon$을 빼면 $c_2$에서 틀린 등식이 됩니다.
:::

## 확인 질문

:::check[함수의 선적분 ∫f ds 도 어떤 1-형식의 적분으로 나타낼 수 있는가?]
[[line-integral-of-a-function|함수의 선적분]] $\int_\gamma f\,ds$는 $\lVert \gamma'(t) \rVert$를 곱하므로 곡선을 뒤집어도 값이 그대로입니다. 반면 (3)의 (ii)에 의해 $1$-형식의 적분은 뒤집으면 부호가 바뀝니다. $f = 1$이고 $\gamma$가 상수 곡선이 아니면 $\int_\gamma f\,ds$는 곡선의 길이로 양수입니다. 하나의 $1$-형식 $\omega$가 모든 곡선의 길이를 준다면 $\gamma$와 $\gamma^-$에서 같은 양수가 나와야 하는데 두 적분은 부호가 반대이므로, 그런 $\omega$는 없습니다.
:::

:::check[(5)의 (i)에서 c 가 단사가 아니면 오른쪽 적분은 무엇을 재는가?]
같은 점을 여러 번 지나가면 지나간 횟수만큼 더합니다. $n = 1$, $T = \{te_1 : 0 \le t \le 1\}$에서는 $\det \ne 0$이면 늘 단사라 이런 일이 없지만, $n = 2$에서 $1 \le t_1 \le 2$, $0 \le t_2 \le 4\pi$이고 $c(t) = (t_1\cos t_2,\ t_1\sin t_2)$이면 행렬식은 $t_1 > 0$이고 $c$는 고리 모양의 집합을 두 번 덮습니다. (i)의 오른쪽은 $f = 1$일 때 $\frac{3}{2} \cdot 4\pi = 6\pi$로, 넓이 $3\pi$의 두 배입니다.
:::
