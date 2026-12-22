---
title: 미분형식의 예
title_en: Examples of Differential Forms
aliases: [각 형식, 극좌표로 당긴 넓이 형식, 구면 좌표로 당긴 부피 형식, angle form, volume form in polar coordinates]
kind: proposition
field: real-analysis
msc: ["58A10"]
level: undergrad
summary: "극좌표와 구면 좌표로 넓이 형식과 부피 형식을 당기면 ρ 와 ρ² cos t₃ 이 계수로 나온다. 원점을 뺀 평면 위의 각 형식은 회오리 벡터장의 일 형식이고, 외미분이 0 이며, 극좌표로 당기면 각의 외미분이 된다. 벡터의 길이를 값으로 하는 1-형식은 없다."
requires: [real-number-arithmetic, standard-basis, linear-map, determinant, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, euclidean-metric-on-rn, partial-derivative, jacobian-matrix, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, cosine-and-sine, derivatives-of-cosine-and-sine, vortex-vector-field, alternating-form, wedge-product, wedge-product-properties, forms-on-r3-and-cross-product, differential-form, exterior-derivative, rules-for-the-exterior-derivative, pullback-of-a-form, vector-fields-and-forms]
proof: full
sources:
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Cells 절, tex/diffgeo/stokes.tex:232–251; 연습문제, tex/diffgeo/stokes.tex:889–897, 911–953; Differential forms 장, Pictures of differential forms 절, tex/diffgeo/forms.tex:95–105; Tangential remark: Arc length ds is not a 1-form 절, tex/diffgeo/forms.tex:619–704; Closed and exact forms 절, tex/diffgeo/forms.tex:724–746; 연습문제, tex/diffgeo/forms.tex:757–761"
    checked: original
    note: "232–251행이 (1)의 계산이다. 911–953행의 구면 좌표는 z축에서 잰 각 φ 를 둘째 자리에 쓰므로 계수가 ρ² sin φ 이고, (2)는 경도를 둘째, 위도를 셋째 자리에 쓴다. 724–746행은 각 형식을 정의하고 닫혔음을 직접 확인할 수 있다고 적으며, 757–761행의 연습문제가 그 확인이다. (3)의 (ii)이다. forms.tex 의 95–105행과 619–704행은 호의 길이 ds 가 1-형식이 아닌 까닭을 설명하고(687행은 ds_p(v) = ‖v‖ 로 적는다), 889–897행의 연습문제는 적분이 모든 곡선의 길이를 주는 1-형식이 없음을 보이라고 하며 그 힌트가 (4)의 식 α_p(v) = ‖v‖ 를 적는다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 2절 뒤의 Exercise 2, p.6; 3절 Pullbacks, Exercise 6, pp.7–8; 4. Integration, 2절 Integrals in 2 or More Dimensions, Exercise 1, p.29"
    checked: original
    note: "연습문제 2 는 (x dy − y dx)/(x² + y²) 의 외미분이 0 임을 보이라는 것이고 (3)의 (ii)이다. 연습문제 6 은 극좌표 사상으로 dx, dy, dx ∧ dy 를 당기는 계산이고 (1)이다. 출처의 극좌표 사상은 단사인 정의역 (0, ∞) × (0, 2π) 위의 것이다. 4장의 연습문제 1 은 극좌표의 작은 직사각형의 두 변에서 dx ∧ dy 의 값을 구하는 것이고, (1)의 계수 y₁ 이 뜻하는 것과 같은 계산이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.8, p.74; 9.3.1소절 Path independent integrals, Example 9.3.7, p.88; 8.5절의 Exercise 8.5.8, p.59"
    checked: original
    note: "(3)의 각 형식을 원점을 뺀 평면 위의 1-형식의 예로 든다. 이름은 붙이지 않는다. Example 9.3.7 은 그 두 계수의 편도함수가 같음을 계산하고, (3)의 (ii)의 dϑ = 0 이다. Exercise 8.5.8 은 (1)에서 p = 0 인 극좌표 사상이 연속미분가능하고 r ≠ 0 에서 미분이 가역임을 보이라고 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 형식은 [[differential-form|미분형식]], 외미분은 [[exterior-derivative|외미분]], 당김은 [[pullback-of-a-form|형식의 당김]]의 것이고, 정의역 쪽의 형식은 $dy_1, dy_2, \dots$로 쓴다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. "모든 횟수로 연속미분가능하다"는 $0$ 이상인 모든 정수 $r$에서 [[k-times-continuously-differentiable|r번 연속미분가능]]하다는 뜻이다.

다음이 성립한다.

1. (극좌표) $p \in \mathbb{R}^2$이고 $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$가
   $$
   \varphi(y) = p + (y_1\cos y_2,\ y_1\sin y_2)
   $$
   라 하자. $\varphi$는 모든 횟수로 연속미분가능하고
   $$
   \begin{aligned}
   \varphi^*(dx_1) &= \cos y_2\,dy_1 \\
   &\quad - y_1\sin y_2\,dy_2, \\
   \varphi^*(dx_2) &= \sin y_2\,dy_1 \\
   &\quad + y_1\cos y_2\,dy_2
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\varphi^*(dx_1 \wedge dx_2) \\
   &\quad = y_1\,dy_1 \wedge dy_2
   \end{aligned}
   $$
   이다.
2. (구면 좌표) $p \in \mathbb{R}^3$이고 $\psi : \mathbb{R}^3 \to \mathbb{R}^3$이
   $$
   \begin{aligned}
   \psi(y) = p + y_1(&\cos y_3\cos y_2, \\
   &\cos y_3\sin y_2, \\
   &\sin y_3)
   \end{aligned}
   $$
   라 하자. $\psi$는 모든 횟수로 연속미분가능하고
   $$
   \begin{aligned}
   &\psi^*(dx_1 \wedge dx_2 \wedge dx_3) \\
   &\quad = y_1^2\cos y_3\,dy_1 \wedge dy_2 \wedge dy_3
   \end{aligned}
   $$
   이다. 둘째 자리 $y_2$가 경도, 셋째 자리 $y_3$이 위도이다.
3. (**각 형식**) $U_0 = \mathbb{R}^2 - \{0\}$이라 하고, $U_0$ 위의 $1$-형식 $\vartheta$를
   $$
   \vartheta = \frac{-x_2\,dx_1 + x_1\,dx_2}{x_1^2 + x_2^2}
   $$
   로 정한다. 분수는 $x$에서의 값이 $(x_1^2 + x_2^2)^{-1}$인 함수를 곱한다는 뜻이다. $\vartheta$를 **각 형식**(angle form)이라 한다.
   - (i) $\vartheta$는 [[vortex-vector-field|회오리 벡터장]] $F$의 일 형식이다. 곧 $\vartheta = {\operatorname{wk}_F}$이다([[vector-fields-and-forms|벡터장과 형식]]).
   - (ii) $\vartheta$는 모든 횟수로 연속미분가능하고 $d\vartheta = 0$이다.
   - (iii) $x \in U_0$, $v \in \mathbb{R}^2$이면 $\vartheta(x)(v) = \lVert x \rVert^{-2}(x_1v_2 - x_2v_1)$이다. 특히 $\vartheta(x)(x) = 0$이고 $\vartheta(x)(-x_2, x_1) = 1$이다.
   - (iv) $W_0 = \{y \in \mathbb{R}^2 : y_1 \ne 0\}$이고 $\varphi$가 $p = 0$일 때의 (1)의 사상이면, $\varphi(W_0) \subseteq U_0$이고 $(\varphi|_{W_0})^*\vartheta = dy_2$이다.
4. (길이는 $1$-형식이 아니다) $n$이 자연수, $U$가 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]], $x \in U$이면, 모든 $v \in \mathbb{R}^n$에서 $\omega(x)(v) = \lVert v \rVert$인 $U$ 위의 $1$-형식 $\omega$는 없다.
5. (함수와 함수의 외미분의 곱이 아닌 $1$-형식) $U$가 $\mathbb{R}^n$의 열린집합이고 $\alpha$가 $U$ 위의 연속미분가능한 $1$-형식이라 하자. 연속미분가능한 $f : U \to \mathbb{R}$와 두 번 연속미분가능한 $g : U \to \mathbb{R}$가 있어 $\alpha = f\,dg$이면 $\alpha \wedge d\alpha = 0$이다. $\mathbb{R}^3$ 위의 $\alpha = dx_3 - x_2\,dx_1$은 $\alpha \wedge d\alpha = dx_1 \wedge dx_2 \wedge dx_3$이므로 공집합이 아닌 어느 열린집합 위에서도 그런 $f$, $g$로 $f\,dg$ 꼴로 쓸 수 없다.
:::

:::english
"Continuously differentiable to every order" means $r$ times continuously differentiable for every integer $r \ge 0$; $dy_1, dy_2, \dots$ are the basic forms on the domain. (1) (Polar coordinates) Let $p \in \mathbb{R}^2$ and $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$, $\varphi(y) = p + (y_1\cos y_2, y_1\sin y_2)$. Then $\varphi$ is continuously differentiable to every order, $\varphi^*(dx_1) = \cos y_2\,dy_1 - y_1\sin y_2\,dy_2$, $\varphi^*(dx_2) = \sin y_2\,dy_1 + y_1\cos y_2\,dy_2$ and $\varphi^*(dx_1 \wedge dx_2) = y_1\,dy_1 \wedge dy_2$. (2) (Spherical coordinates) Let $p \in \mathbb{R}^3$ and $\psi : \mathbb{R}^3 \to \mathbb{R}^3$, $\psi(y) = p + y_1(\cos y_3\cos y_2, \cos y_3\sin y_2, \sin y_3)$. Then $\psi$ is continuously differentiable to every order and $\psi^*(dx_1 \wedge dx_2 \wedge dx_3) = y_1^2\cos y_3\,dy_1 \wedge dy_2 \wedge dy_3$. Here $y_2$ is the longitude and $y_3$ the latitude. (3) (The **angle form**) On $U_0 = \mathbb{R}^2 - \{0\}$ let $\vartheta = (-x_2\,dx_1 + x_1\,dx_2)/(x_1^2 + x_2^2)$. (i) $\vartheta$ is the work form ${\operatorname{wk}_F}$ of the vortex vector field $F$. (ii) $\vartheta$ is continuously differentiable to every order and $d\vartheta = 0$. (iii) $\vartheta(x)(v) = \lVert x \rVert^{-2}(x_1v_2 - x_2v_1)$ for $x \in U_0$ and $v \in \mathbb{R}^2$; in particular $\vartheta(x)(x) = 0$ and $\vartheta(x)(-x_2, x_1) = 1$. (iv) If $W_0 = \{y \in \mathbb{R}^2 : y_1 \ne 0\}$ and $\varphi$ is the map in (1) with $p = 0$, then $\varphi(W_0) \subseteq U_0$ and $(\varphi|_{W_0})^*\vartheta = dy_2$. (4) (Length is not a $1$-form) If $n$ is a natural number, $U \subseteq \mathbb{R}^n$ is open and $x \in U$, there is no $1$-form $\omega$ on $U$ with $\omega(x)(v) = \lVert v \rVert$ for all $v \in \mathbb{R}^n$. (5) (A $1$-form that is not a function times the exterior derivative of a function) Let $U \subseteq \mathbb{R}^n$ be open and $\alpha$ a continuously differentiable $1$-form on $U$. If $\alpha = f\,dg$ with $f : U \to \mathbb{R}$ continuously differentiable and $g : U \to \mathbb{R}$ twice continuously differentiable, then $\alpha \wedge d\alpha = 0$. The form $\alpha = dx_3 - x_2\,dx_1$ on $\mathbb{R}^3$ satisfies $\alpha \wedge d\alpha = dx_1 \wedge dx_2 \wedge dx_3$, so on no nonempty open set can it be written as $f\,dg$ with such $f$ and $g$.
:::

## 직관

(1)의 계수 $y_1$과 (2)의 계수 $y_1^2\cos y_3$은 좌표의 작은 상자가 사상으로 옮겨지며 넓이와 부피가 몇 배가 되는지를 나타냅니다. 외워 둘 필요 없이 $dx_i$ 자리에 $d\varphi_i$를 넣고 펼치면 나옵니다. 좌표의 순서를 바꾸면 부호가 바뀝니다. 구면 좌표에서 위도를 경도보다 앞에 두면 계수에 $-$가 붙습니다.

각 형식은 원점에서 본 방향이 얼마나 돌았는지를 잽니다. 원점에서 멀어지는 방향의 벡터는 $0$으로 재고, 시계 반대 방향으로 직각을 이루는 벡터 $(-x_2, x_1)$은 $1$로 잽니다. (3)의 (iv)는 극좌표에서 이것이 바로 각 $y_2$의 외미분이라는 말입니다. 그렇다고 $U_0$ 위에 "각"이라는 함수가 있다는 뜻은 아닙니다. $y_2$는 극좌표 평면 위의 함수입니다.

곡선의 길이는 벡터의 길이를 적분한 것이지만, 길이는 $v$와 $-v$에서 같은 값이므로 선형일 수 없습니다. 그래서 (4)가 성립하고, 길이의 적분은 형식의 적분과 다른 종류입니다.

## 증명

:::idea
(1)과 (2)는 당김의 대입 계산과 행렬식이다. (3)은 회오리 벡터장의 성질을 옮기고 (iv)만 (1)로 계산한다. (4)는 $v$와 $-v$를, (5)는 같은 $1$-형식이 두 번 나오는 쐐기곱을 본다.
:::

:::hint
$(\cos t)^2 + (\sin t)^2 = 1$을 쓴다. (5)에서는 $d(f\,dg) = df \wedge dg$이다.
:::

:::proof
**(1)** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 코사인과 사인은 모든 횟수로 미분가능하고 도함수들이 연속이다. 좌표 함수와의 합성, 곱, 합은 [[rules-for-k-times-continuously-differentiable-maps|계산 규칙]]의 (6), (2), (1)에 의해 모든 횟수로 연속미분가능하므로 $\varphi$가 그렇다. $\cos' = -\sin$, $\sin' = \cos$이므로
$$
\begin{aligned}
d\varphi_1 &= \cos y_2\,dy_1 - y_1\sin y_2\,dy_2, \\
d\varphi_2 &= \sin y_2\,dy_1 + y_1\cos y_2\,dy_2
\end{aligned}
$$
이고, 형식의 당김의 (3)의 (i)에 의해 이것이 $\varphi^*(dx_1)$, $\varphi^*(dx_2)$이다. 형식의 당김의 (5)에 의해 $\varphi^*(dx_1 \wedge dx_2)$의 계수는
$$
\begin{aligned}
&\det[D\varphi(y)] \\
&\quad = y_1(\cos y_2)^2 + y_1(\sin y_2)^2 \\
&\quad = y_1
\end{aligned}
$$
이다([[cosine-and-sine|코사인과 사인]]의 (4)).

**(2)** 매끄러움은 (1)과 같다. 줄여서 $c_j = \cos y_j$, $s_j = \sin y_j$로 쓰면 야코비 행렬은
$$
\begin{pmatrix}
c_3c_2 & -y_1c_3s_2 & -y_1s_3c_2 \\
c_3s_2 & y_1c_3c_2 & -y_1s_3s_2 \\
s_3 & 0 & y_1c_3
\end{pmatrix}
$$
이다. [[determinant|행렬식]]의 (4)의 $3 \times 3$ 식에 넣으면 행렬식은
$$
\begin{aligned}
&y_1^2c_3^3(c_2^2 + s_2^2) + y_1^2s_3^2c_3(s_2^2 + c_2^2) \\
&\quad = y_1^2c_3(c_3^2 + s_3^2) = y_1^2c_3
\end{aligned}
$$
이다. 형식의 당김의 (5)를 쓴다.

**(3)** (i) 회오리 벡터장의 정의에 의해 $F_1(x) = -x_2(x_1^2 + x_2^2)^{-1}$, $F_2(x) = x_1(x_1^2 + x_2^2)^{-1}$이므로 벡터장과 형식의 (1)의 (i)이다. (ii) $x_1^2 + x_2^2$은 $U_0$에서 $0$이 아니므로 계산 규칙의 (1)–(3)에 의해 $\vartheta$의 계수함수는 모든 횟수로 연속미분가능하다. 회오리 벡터장의 (2)에 의해 $\partial_1F_2 = \partial_2F_1$이므로 벡터장과 형식의 (5)의 (ii)에 의해 $d\vartheta = 0$이다. (iii) $dx_i(v) = v_i$를 넣은 것이다. $v = x$이면 $x_1x_2 - x_2x_1 = 0$이고, $v = (-x_2, x_1)$이면 $x_1^2 + x_2^2$을 $\lVert x \rVert^2$으로 나눈 값이다.

(iv) $y \in W_0$이면 $\varphi_1(y)^2 + \varphi_2(y)^2 = y_1^2 \ne 0$이므로 $\varphi(y) \in U_0$이다. (1)에 의해
$$
\begin{aligned}
&-\varphi_2\,d\varphi_1 + \varphi_1\,d\varphi_2 \\
&\ = -y_1s_2(c_2\,dy_1 - y_1s_2\,dy_2) \\
&\qquad + y_1c_2(s_2\,dy_1 + y_1c_2\,dy_2) \\
&\ = y_1^2\,dy_2
\end{aligned}
$$
이고, 형식의 당김의 (3)의 (ii)에 의해 $(\varphi|_{W_0})^*\vartheta$는 이것을 $y_1^2$으로 나눈 $dy_2$이다.

**(4)** 그런 $\omega$가 있다고 하자. [[alternating-form|교대형식]]의 (6)에 의해 $\omega(x)$는 선형사상이므로 $\omega(x)(e_1) + \omega(x)(-e_1) = 0$이다. 그러나 $\lVert e_1 \rVert + \lVert -e_1 \rVert = 2$이다.

**(5)** $g$가 두 번 연속미분가능하므로 [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (4)에 의해 $d\alpha = df \wedge dg$이다. [[wedge-product-properties|쐐기곱의 성질]]의 (1)–(3)에 의해
$$
\begin{aligned}
\alpha \wedge d\alpha &= f\,dg \wedge df \wedge dg \\
&= -f\,df \wedge dg \wedge dg = 0
\end{aligned}
$$
이다. $\alpha = dx_3 - x_2\,dx_1$이면 $d\alpha = -dx_2 \wedge dx_1 = dx_1 \wedge dx_2$이고 $dx_1 \wedge dx_1 = 0$이므로
$$
\begin{aligned}
\alpha \wedge d\alpha &= dx_3 \wedge dx_1 \wedge dx_2 \\
&= dx_1 \wedge dx_2 \wedge dx_3
\end{aligned}
$$
이다. 이 형식의 값은 어느 점에서도 $0$이 아니다. 열린집합으로 제한해도 외미분과 쐐기곱은 같은 식이므로(외미분의 (3), 미분형식의 (4)) 공집합이 아닌 열린집합 위에서 $\alpha$는 그런 $f\,dg$ 꼴이 아니다.
:::

## 예시와 반례

:::example[평면의 1-형식 하나를 끝까지 계산하기]
$\mathbb{R}^2$에서 $\omega = x_1x_2\,dx_1 + x_1^2\,dx_2$라 합시다. $d\omega$의 계수는 $\partial_1(x_1^2) - \partial_2(x_1x_2) = 2x_1 - x_1 = x_1$이므로 $d\omega = x_1\,dx_1 \wedge dx_2$입니다. $p = 0$일 때의 (1)의 사상으로 당기면
$$
\begin{aligned}
\varphi^*(d\omega) &= y_1\cos y_2 \cdot y_1\,dy_1 \wedge dy_2 \\
&= y_1^2\cos y_2\,dy_1 \wedge dy_2
\end{aligned}
$$
입니다.
:::

:::example[자기 자신과의 쐐기곱이 0 이 아닌 형식]
$\mathbb{R}^4$에서 $\omega = dx_1 \wedge dx_2 + dx_3 \wedge dx_4$이면 $\omega \wedge \omega = 2\,dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4$입니다([[wedge-product-properties|쐐기곱의 성질]]의 (4)). 그 (3)에 의해 자리의 수가 홀수인 형식에서는 이런 일이 없습니다.
:::

:::counterexample[각 형식의 분자]
$\mathbb{R}^2$ 전체에서 정의된 $\lambda = -x_2\,dx_1 + x_1\,dx_2$는 $U_0$에서 각 형식에 $x_1^2 + x_2^2$을 곱한 것입니다. 각 형식의 외미분은 $0$이지만 $d\lambda = 2\,dx_1 \wedge dx_2 \ne 0$입니다. 외미분이 $0$인 형식에 함수를 곱하면 외미분이 $0$이라는 성질은 깨질 수 있습니다.
:::

## 확인 질문

:::check[각 형식을 극좌표로 당길 수 있는 곳]
(3)의 (iv)에서 $W_0$ 대신 $\mathbb{R}^2$ 전체를 쓸 수 없는 까닭은 무엇입니까? $y_1 < 0$인 점은 왜 괜찮습니까?

**답.** $y_1 = 0$이면 $\varphi(y) = 0$이고, 각 형식은 $0$에서 정의되지 않습니다. $y_1 < 0$이면 $\varphi(y) \ne 0$이고, 계산에서 $y_1$은 제곱으로만 나와 $y_1^2 > 0$으로 나누게 됩니다.
:::

:::check[위도를 앞에 둔 구면 좌표]
(2)에서 둘째 자리와 셋째 자리의 뜻을 바꾼 사상 $\tilde{\psi}(y_1, y_2, y_3) = \psi(y_1, y_3, y_2)$로 부피 형식 $dx_1 \wedge dx_2 \wedge dx_3$을 당기면 무엇이 됩니까?

**답.** 자리를 바꾸는 사상 $\tau(y) = (y_1, y_3, y_2)$에 대하여 $\tilde{\psi} = \psi \circ \tau$이므로, 형식의 당김의 (4)의 (i)에 의해 (2)의 답을 $\tau$로 당기면 됩니다. $\tau^*(dy_1 \wedge dy_2 \wedge dy_3) = dy_1 \wedge dy_3 \wedge dy_2$이므로 답은 $-y_1^2\cos y_2\,dy_1 \wedge dy_2 \wedge dy_3$입니다.
:::
