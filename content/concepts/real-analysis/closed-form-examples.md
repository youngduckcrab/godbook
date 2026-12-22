---
title: 닫힌 형식과 완전 형식의 예
title_en: Examples of Closed and Exact Forms
aliases: [닫힌 형식의 예, 완전 형식의 예, 동차인 형식의 선분 적분, examples of closed and exact forms]
kind: proposition
field: real-analysis
msc: ["58A10", "26B12"]
level: undergrad
summary: 푸앵카레 보조정리의 적분을 손으로 계산하는 예와, 별 모양이 아닌 열린집합에서 닫힌 형식이 완전 형식인 경우와 아닌 경우를 모은다. 계수가 동차이면 적분은 벡터 x 를 끼워 넣고 상수로 나누는 것이 되고, 상수 형식은 어느 열린집합에서나 완전 형식이다. 원점을 뺀 평면의 지름 방향 형식은 완전 형식이고, 좌표축 하나를 뺀 공간에는 완전 형식이 아닌 닫힌 1-형식이 있다.
requires: [open-set-in-metric-space, euclidean-metric-on-rn, matrix, matrix-vector-product, antiderivative-and-integral-of-power, linearity-of-the-integral, partial-derivative, continuously-differentiable-map, rules-for-k-times-continuously-differentiable-maps, convex-set, star-shaped-open-set-in-rn, poincare-lemma-examples, cross-product, alternating-form, forms-on-r3-and-cross-product, differential-form, exterior-derivative, pullback-of-a-form, vector-fields-and-forms, differential-form-examples, closed-and-exact-forms, poincare-lemma-for-forms, vector-potential, angle-form-is-not-exact]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5. de Rham Cohomology, 1. Closed and exact forms, p.34; 3절의 Exercise 3, p.37; 1. Forms on Rn, 2절 뒤의 Exercise 1, p.6"
    checked: original
    note: "p.34 는 X = R 위의 1-형식이 모두 닫혀 있고 완전하며 적분으로 원시함수를 얻는다고 적는다. (6)은 이것을 원점을 뺀 직선의 두 조각에 쓴 것과 같다. 5장의 Exercise 3 은 발산이 0 인 벡터장을 컬로 쓰는 문제이고, (3)은 그 답을 일차인 벡터장에서 식으로 적은 것이다."
  - ref: chen-napkin
    loc: "Differential forms 장, Closed and exact forms 절, tex/diffgeo/forms.tex:724–754"
    checked: original
    note: "(4)와 (5)에서 쓰는 각 형식의 출처이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Theorem 9.3.6 과 Example 9.3.7, p.87–88; 9.3.3소절 Exercises, Exercise 9.3.5, p.89"
    checked: original
    note: "별 모양이라는 가정과, 그 가정이 없을 때 결론이 성립하지 않는 예이다. (4)–(6)은 같은 물음을 다른 정의역에서 본다. 확인 질문 '소용돌이 모양의 1-형식'에서 쓰는 잘린 평면 H 가 별 모양이라는 것은 Exercise 9.3.5 이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]], 형식과 상수 형식은 [[differential-form|미분형식]], 닫힌 형식과 완전 형식은 [[closed-and-exact-forms|닫힌 형식과 완전 형식]], $\operatorname{K}_p\omega$는 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 것이다. 끼워 넣기 $u \lrcorner \alpha$는 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]], 유량 형식 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $k \ge 1$이고 $\omega$가 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]] 위의 $k$-형식이면, $x$에서의 값이 $(x - p) \lrcorner \omega(x)$인 $(k - 1)$-형식을 $(x - p) \lrcorner \omega$로 쓴다.

1. (동차인 형식) $U$가 $0$에 대해 [[star-shaped-open-set-in-rn|별 모양]]인 $\mathbb{R}^n$의 열린집합이고, $k \ge 1$, $m \ge 0$인 정수에 대하여 $U$ 위의 연속인 $k$-형식 $\omega$가 모든 $x \in U$와 $t \in [0, 1]$에서 $\omega(tx) = t^m\,\omega(x)$라 하자($m = 0$이면 $t^0 = 1$이다). 그러면
   $$
   \operatorname{K}_0\omega = \frac{1}{m + k}\;x \lrcorner \omega
   $$
   이다. $\omega$가 닫힌 형식이면 $\omega = \frac{1}{m + k}\,d(x \lrcorner \omega)$이다.
2. (상수 형식) $k \ge 1$, $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$이고 $p \in \mathbb{R}^n$이면 $\mathbb{R}^n$ 위에서 $\operatorname{K}_p\alpha = \frac{1}{k}\,(x - p) \lrcorner \alpha$이고 $\alpha = d(\operatorname{K}_p\alpha)$이다. 따라서 상수 $k$-형식은 $\mathbb{R}^n$의 모든 열린집합 위에서 완전 형식이다. 특히
   $$
   \begin{aligned}
   &dx_1 \wedge \cdots \wedge dx_n \\
   &\quad = \tfrac{1}{n}\,d({\operatorname{fl}_x})
   \end{aligned}
   $$
   이다. ${\operatorname{fl}_x}$는 $x$에서의 값이 $x$인 벡터장의 유량 형식이다.
3. (일차인 벡터장) $C$가 $(i, j)$ 성분이 $c_{i,j}$인 $3 \times 3$ [[matrix|행렬]]이고 $\mathbb{R}^3$에서 $F(x) = Cx$라 하자. $\operatorname{div} F$는 값이 $c_{1,1} + c_{2,2} + c_{3,3}$인 상수함수이고, 이 수가 $0$이면
   $$
   A(x) = \tfrac{1}{3}\,(Cx) \times x
   $$
   로 정한 $A$는 $F$의 [[vector-potential|벡터 퍼텐셜]]이다.
4. (지름 방향의 $1$-형식) $U_0 = \mathbb{R}^2 - \{0\}$ 위의
   $$
   \rho = \frac{x_1\,dx_1 + x_2\,dx_2}{x_1^2 + x_2^2}
   $$
   는 완전 형식이고 닫힌 형식이다. $c_1$, $c_2$가 실수이고 $\vartheta$가 [[differential-form-examples|각 형식]]이면 $c_1\vartheta + c_2\,\rho$는 $U_0$ 위의 닫힌 형식이고, 이것이 $U_0$ 위의 완전 형식인 것은 정확히 $c_1 = 0$일 때이다.
5. (좌표축을 뺀 공간) $n \ge 2$이고
   $$
   \begin{aligned}
   V_n &= \{x \in \mathbb{R}^n : x_1^2 + x_2^2 \ne 0\}, \\
   \vartheta_n &= \frac{-x_2\,dx_1 + x_1\,dx_2}{x_1^2 + x_2^2}
   \end{aligned}
   $$
   라 하자. $V_n$은 $\mathbb{R}^n$의 열린집합이고 $\vartheta_n$은 $V_n$ 위의 닫힌 형식이지만 $V_n$ 위의 완전 형식이 아니다. $V_2 = U_0$이고 $\vartheta_2 = \vartheta$이다.
6. (원점을 뺀 직선) $L = \{x \in \mathbb{R}^1 : x_1 \ne 0\}$은 별 모양 열린집합이 아니지만, $L$ 위의 연속미분가능한 $1$-형식은 모두 닫힌 형식이고 완전 형식이다.
:::

:::english
For a $k$-form $\omega$ with $k \ge 1$, write $(x-p) \lrcorner \omega$ for the $(k-1)$-form with value $(x-p) \lrcorner \omega(x)$ at $x$. (1) If $U$ is star-shaped with respect to $0$ and $\omega$ is continuous with $\omega(tx) = t^m\omega(x)$ for all $x \in U$, $t \in [0,1]$, then $\operatorname{K}_0\omega = \frac{1}{m+k}\,x \lrcorner \omega$; if $\omega$ is closed, then $\omega = \frac{1}{m+k}\,d(x \lrcorner \omega)$. (2) A constant $k$-form $\alpha$ with $k \ge 1$ satisfies $\alpha = \frac{1}{k}\,d((x-p) \lrcorner \alpha)$, so it is exact on every open subset of $\mathbb{R}^n$; in particular $dx_1 \wedge \cdots \wedge dx_n = \frac{1}{n}\,d({\operatorname{fl}_x})$. (3) For $F(x) = Cx$ on $\mathbb{R}^3$, $\operatorname{div} F = c_{1,1} + c_{2,2} + c_{3,3}$, and if this is $0$ then $A(x) = \frac{1}{3}(Cx) \times x$ is a vector potential of $F$. (4) On $U_0 = \mathbb{R}^2 - \{0\}$ the radial form $\rho = (x_1^2+x_2^2)^{-1}(x_1\,dx_1 + x_2\,dx_2)$ is exact and closed, and $c_1\vartheta + c_2\rho$ is closed, and exact if and only if $c_1 = 0$. (5) For $n \ge 2$ let $V_n$ be the set of $x \in \mathbb{R}^n$ with $x_1^2 + x_2^2 \ne 0$. The form $\vartheta_n = (x_1^2+x_2^2)^{-1}(-x_2\,dx_1 + x_1\,dx_2)$ on $V_n$ is closed but not exact. (6) The set of $x \in \mathbb{R}^1$ with $x_1 \ne 0$ is not star-shaped, yet every continuously differentiable $1$-form on it is closed and exact.
:::

## 직관

푸앵카레 보조정리의 식은 적분이라 복잡해 보이지만, 계수가 동차다항식이면 적분은 $\int_0^1 t^{m+k-1}\,dt$ 하나뿐입니다. 그래서 (1)은 "$x$를 첫째 자리에 끼워 넣고 $m + k$로 나눈다"는 계산법이 됩니다. $m$은 계수의 차수이고 $k$는 형식의 자리 수입니다. 계수에 여러 차수가 섞여 있으면 차수마다 따로 계산해 더하면 됩니다. 다만 $\operatorname{K}_0\omega$를 외미분해 $\omega$가 되려면 $\omega$가 닫힌 형식이어야 합니다.

(4)–(6)은 정의역의 모양에 관한 예입니다. 별 모양은 닫힌 형식이 완전 형식이 되기에 충분한 조건이지 필요한 조건이 아닙니다. (4)의 $\rho$처럼 별 모양이 아닌 곳에서 완전 형식인 닫힌 형식도 있고, (6)처럼 정의역이 별 모양이 아닌데 모든 닫힌 $1$-형식이 완전 형식인 경우도 있습니다. 직선에서는 원점을 빼면 두 조각으로 끊어질 뿐이고, 원점을 돌아 처음 자리로 오는 길이 없습니다. 평면에서는 그런 길이 있습니다.

(5)는 평면의 예를 높은 차원으로 옮기는 방법을 보여 줍니다. $n = 3$이면 $\vartheta_3$은 $x_3$축을 도는 각을 재므로 원점에서만이 아니라 축 전체에서 정의되지 않습니다.

## 증명

:::idea
(1)–(3)은 $\operatorname{K}_p$의 정의에 넣은 계산이다. (4)는 지름 방향 벡터장의 퍼텐셜을, (5)는 평면을 공간에 넣는 사상과 공간에서 평면으로 가는 사영에 의한 당김을 쓴다. (6)은 두 반직선에서 따로 구한 함수를 합친다.
:::

:::hint
(5)에서 $j(y) = y_1e_1 + y_2e_2$와 $\pi(x) = (x_1, x_2)$를 합성하면 $\pi(j(y)) = y$이다.
:::

:::proof
"완전 ($n$)"과 "형식판 ($n$)"은 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]과 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 번호이다.

**(1)** $p = 0$이면 $x_t = tx$이므로 $\operatorname{K}_0\omega$의 정의의 피적분함수는 $t^{k-1}t^m\,\omega(x)(x, v_2, \dots, v_k)$이고, $t$에 따르는 것은 $t^{m+k-1}$뿐이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_0^1 t^{m+k-1}\,dt = (m + k)^{-1}$이다. 뒤 문장은 형식판 (3)과 외미분의 선형성([[exterior-derivative|외미분]]의 (3))이다.

**(2)** 피적분함수는 $t^{k-1}\alpha(x - p, v_2, \dots, v_k)$이고 $\int_0^1 t^{k-1}\,dt = \frac{1}{k}$이므로 첫 등식이 나온다. 상수 형식은 외미분의 (6)의 (ii)에 의해 닫힌 형식이고 $\mathbb{R}^n$은 $p$에 대해 별 모양이므로([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)) 형식판 (3)에 의해 $\alpha = d(\operatorname{K}_p\alpha)$이다. 열린집합 $W$ 위의 상수 형식 $\alpha$는 $\mathbb{R}^n$ 위의 상수 형식의 제한이므로 완전 (4)의 (ii)에 의해 $W$ 위의 완전 형식이다. $\alpha = dx_1 \wedge \cdots \wedge dx_n$, $p = 0$이면 유량 형식의 정의에 의해 $x \lrcorner \alpha = {\operatorname{fl}_x}$이다.

**(3)** $F_i(x) = c_{i,1}x_1 + c_{i,2}x_2 + c_{i,3}x_3$이므로([[matrix-vector-product|행렬과 벡터의 곱]]) $\partial_iF_i = c_{i,i}$이다. $F$는 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)). 합이 $0$이면 [[vector-potential|벡터 퍼텐셜]]의 (3)을 $p = 0$에 쓴다. $F(tx) = tF(x)$이므로 그 항목의 $M_i(x)$는 $\int_0^1 t^2\,dt \cdot F_i(x) = \frac{1}{3}F_i(x)$이고, $A(x) = M(x) \times x = \frac{1}{3}F(x) \times x$이다([[cross-product|외적]]의 (1)의 (i)).

**(4)** $\rho$는 [[poincare-lemma-examples|푸앵카레 보조정리의 예]]의 (3)의 지름 방향 벡터장 $R$의 일 형식이다. 그 항목의 (3)의 (i)과 (iii)에 의해 $R$는 회전이 없고 $U_0$에서 퍼텐셜을 가지므로, 완전 (5)의 (i), (ii)에 의해 $\rho$는 $U_0$ 위의 완전 형식이고 닫힌 형식이다. $\rho = dg$라 하자. $\vartheta$와 $\rho$가 닫힌 형식이므로([[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (1)) 완전 (2)의 (i)에 의해 $c_1\vartheta + c_2\,\rho$는 닫힌 형식이고, 이것은 $c_1\vartheta + d(c_2g)$이므로 같은 항목의 (5)에 의해 완전 형식인 것은 정확히 $c_1 = 0$일 때이다.

**(5)** $\pi : \mathbb{R}^n \to \mathbb{R}^2$를 $\pi(x) = (x_1, x_2)$, $j : \mathbb{R}^2 \to \mathbb{R}^n$을 $j(y) = y_1e_1 + y_2e_2$라 하자. 둘 다 선형사상이므로 모든 횟수로 연속미분가능하다. $x_1^2 + x_2^2$은 $x$의 연속함수이므로 $x \in V_n$이면 $x$를 중심으로 하는 어떤 열린 공에서 $0$이 아니고, 따라서 $V_n$은 열린집합이다. $\pi(V_n) \subseteq U_0$이고 $j(U_0) \subseteq V_n$이다. [[pullback-of-a-form|형식의 당김]]의 (3)의 (ii)에 의해 $(\pi|_{V_n})^*\vartheta = \vartheta_n$이므로 완전 (4)의 (i)에 의해 $\vartheta_n$은 닫힌 형식이다. $\vartheta_n$이 $V_n$ 위의 완전 형식이라 하면, 같은 (i)에 의해 $(j|_{U_0})^*\vartheta_n$은 $U_0$ 위의 완전 형식이다. 그런데 $y \in U_0$에서 $\pi(j(y)) = y$이므로 형식의 당김의 (4)의 (i), (ii)에 의해
$$
\begin{aligned}
(j|_{U_0})^*\vartheta_n &= (j|_{U_0})^*\bigl((\pi|_{V_n})^*\vartheta\bigr) \\
&= \vartheta
\end{aligned}
$$
이고, 이것은 [[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (1)에 어긋난다.

**(6)** $q \in L$이면 $-q \in L$이고 $\frac{1}{2}q + \frac{1}{2}(-q) = 0 \notin L$이므로 $L$은 $q$에 대해 별 모양이 아니다. $L_+ = \{x \in \mathbb{R}^1 : x_1 > 0\}$과 $L_- = \{x \in \mathbb{R}^1 : x_1 < 0\}$은 [[convex-set|볼록]]인 열린집합이고 $L = L_+ \cup L_-$이며 서로소이다. $\omega$가 $L$ 위의 연속미분가능한 $1$-형식이면 완전 (7)에 의해 닫힌 형식이고, 형식판 (3)에 의해 $dg_+ = \omega|_{L_+}$, $dg_- = \omega|_{L_-}$인 연속미분가능한 함수 $g_+$, $g_-$가 있다. $L_+$에서 $g_+$, $L_-$에서 $g_-$인 함수를 $g : L \to \mathbb{R}$라 하자. [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)에 의해 $\partial_1g$는 $L_+$와 $L_-$의 점에서 각각 $\partial_1g_+$와 $\partial_1g_-$이고, 이것은 $L$의 모든 점에서 $\omega$의 계수함수와 같다. 계수함수가 연속이므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $g$는 연속미분가능하고 $dg = \omega$이다.
:::

## 예시와 반례

:::example[자리를 돌려 놓는 벡터장]
$\mathbb{R}^3$에서 $F(x) = (x_2, x_3, x_1)$이면 (3)의 행렬의 대각성분은 모두 $0$이므로 $\operatorname{div} F = 0$이고
$$
\begin{aligned}
A(x) = \tfrac{1}{3}(&x_3^2 - x_1x_2,\ x_1^2 - x_2x_3, \\
&x_2^2 - x_1x_3)
\end{aligned}
$$
는 $F$의 벡터 퍼텐셜입니다. 컬의 첫째 성분은 $\frac{1}{3}(2x_2 + x_2) = x_2$입니다.
:::

:::example[계수가 이차인 2-형식]
$\mathbb{R}^2$에서 $\omega = x_1x_2\,dx_1 \wedge dx_2$는 $m = 2$, $k = 2$인 (1)의 형식이므로
$$
\begin{aligned}
&\operatorname{K}_0\omega \\
&\quad = \tfrac{1}{4}(x_1^2x_2\,dx_2 - x_1x_2^2\,dx_1)
\end{aligned}
$$
입니다. 외미분의 계수는 $\frac{1}{4}(2x_1x_2 + 2x_1x_2) = x_1x_2$입니다.
:::

:::counterexample[닫힌 형식이 아닌 동차 형식]
$\mathbb{R}^3$에서 $\omega = x_1\,dx_2 \wedge dx_3$은 $m = 1$, $k = 2$인 동차 형식이지만 $d\omega = dx_1 \wedge dx_2 \wedge dx_3 \ne 0$입니다. (1)에 의해 $\operatorname{K}_0\omega = \frac{1}{3}x_1(x_2\,dx_3 - x_3\,dx_2)$이고
$$
\begin{aligned}
&d(\operatorname{K}_0\omega) \\
&\ = \tfrac{1}{3}(x_2\,dx_1 \wedge dx_3 - x_3\,dx_1 \wedge dx_2 \\
&\qquad + 2x_1\,dx_2 \wedge dx_3)
\end{aligned}
$$
이므로 $\omega$와 다릅니다. 모자란 부분은 (2)로 구한 $\operatorname{K}_0(d\omega) = \frac{1}{3}{\operatorname{fl}_x}$이고, 더하면 $\omega$가 됩니다.
:::

:::counterexample[축 위의 한 점만 뺀 공간]
(5)에서 $n = 3$일 때 $V_3$ 대신 $\mathbb{R}^3 - \{0\}$을 쓸 수는 없습니다. 점 $(0, 0, 1)$은 $\mathbb{R}^3 - \{0\}$에 들지만 $x_1^2 + x_2^2 = 0$이어서 $\vartheta_3$의 식이 정의되지 않습니다.
:::

## 확인 질문

:::check[외미분하면 부피 형식이 되는 2-형식 둘]
$\mathbb{R}^3$에서 $d\eta = dx_1 \wedge dx_2 \wedge dx_3$인 $\eta$를 (2)로 하나 구하고, 계수가 하나뿐인 다른 $\eta$도 찾으세요.

**답.** (2)에 의해
$$
\begin{aligned}
\eta = \tfrac{1}{3}(&x_1\,dx_2 \wedge dx_3 \\
&+ x_2\,dx_3 \wedge dx_1 \\
&+ x_3\,dx_1 \wedge dx_2)
\end{aligned}
$$
입니다. $\eta' = x_1\,dx_2 \wedge dx_3$도 됩니다. 두 형식의 차는 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (3)에 의해 닫힌 형식입니다.
:::

:::check[소용돌이 모양의 1-형식]
$U_0$에서
$$
\begin{aligned}
\omega = \frac{1}{x_1^2 + x_2^2}\bigl(&(x_1 - 2x_2)\,dx_1 \\
&+ (2x_1 + x_2)\,dx_2\bigr)
\end{aligned}
$$
는 닫힌 형식입니까? $U_0$ 위의 완전 형식입니까? 잘린 평면 $H$로 제한하면 어떻습니까?

**답.** $\omega = 2\vartheta + \rho$이므로 (4)에 의해 닫힌 형식이고, $c_1 = 2 \ne 0$이므로 $U_0$ 위의 완전 형식이 아닙니다. $H$는 별 모양 열린집합이므로 $\omega|_H$는 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)에 의해 $H$ 위의 완전 형식입니다.
:::
