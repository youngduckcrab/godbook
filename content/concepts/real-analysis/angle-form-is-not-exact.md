---
title: 각 형식은 완전 형식이 아니다
title_en: The Angle Form Is Not Exact
aliases: [각 형식은 완전 형식이 아니다, 각 형식의 비완전성, angle form is closed but not exact, winding form]
kind: theorem
field: real-analysis
msc: ["58A10", "26B12"]
level: undergrad
summary: 원점을 뺀 평면 위의 각 형식은 닫힌 형식이지만 완전 형식이 아니다. 원점을 도는 원이나 정사각형 둘레를 품는 열린집합으로 제한해도 그렇고, 가로축의 음이 아닌 쪽이나 양이 아닌 쪽을 뺀 평면이나 별 모양 열린집합으로 제한하면 완전 형식이 된다. 푸앵카레 보조정리의 별 모양 가정을 닫힌 형식이라는 가정만으로 대신할 수 없음을 보여 준다.
requires: [open-set-in-metric-space, euclidean-metric-on-rn, standard-inner-product, norm-in-inner-product-space, potential-of-a-vector-field, fundamental-theorem-for-line-integrals, circle-curve, star-shaped-open-set-in-rn, vortex-vector-field, vortex-field-on-slit-planes, vortex-field-on-circles, differential-form, exterior-derivative, vector-fields-and-forms, differential-form-examples, closed-and-exact-forms, poincare-lemma-for-forms]
proof: full
sources:
  - ref: chen-napkin
    loc: "Differential forms 장, Closed and exact forms 절, Example (The angle form), tex/diffgeo/forms.tex:724–746, 그 뒤의 설명, 748–754; Integrating differential forms 장, 연습문제, tex/diffgeo/stokes.tex:899–909"
    checked: original
    note: "각 형식을 정하고, 닫혀 있지만 원점을 한 바퀴 돌 수 있으므로 완전하지 않다고 설명한다. (1)이고, 직관의 첫 문단이 이 설명을 따른다. 출처의 이 자리는 설명이고 적분을 계산하지 않는다. stokes.tex 의 899–909행은 평면의 완전 1-형식을 동심원 둘을 따라 적분한 값이 같음을 보이라는 연습문제이다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 2절 뒤의 Exercise 2, p.6; 2. Stokes’ Theorem, 2절 뒤의 Exercise 7, Exercise 10, p.16"
    checked: original
    note: "1장의 Exercise 2 는 이 형식이 닫혀 있음을 보이라고 하고, 2장의 Exercise 7 은 완전하지 않음을 보이라고 한다. Exercise 10 은 원점을 도는 횟수가 k 인 사상으로 당겨 적분하면 2πk 라는 것이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Example 9.3.7, p.88; 9.2.2소절 Path integral of a one-form, Example 9.2.11, p.75; 9.3.3소절 Exercises, Exercise 9.3.5, 9.3.6, p.89, Exercise 9.3.10, p.90"
    checked: original
    note: "Example 9.3.7 은 푸앵카레 보조정리에서 U 에 대한 가정이 필요함을 이 1-형식으로 보인다. 단위원을 따라 적분하면 2π 인데(이 계산은 Example 9.2.11 에 있다), df = ω 인 f 가 있으면 0 이어야 한다는 것이다. (2)의 (i)의 증명이 같은 방법을 반지름이 r 인 원에 쓴다. Exercise 9.3.5 는 음의 x축과 원점을 뺀 평면이 별 모양임을 보이고 기준점이 될 수 있는 점을 모두 찾으라고 한다. 이 집합이 (3)의 H 이다. Exercise 9.3.6 은 두 열린집합의 교집합이 경로연결이면 외미분이 같은 두 함수를 하나로 붙일 수 있다는 것이고, (4)는 교집합 H ∩ H′ 이 두 조각이라 붙일 수 없는 경우이다. Exercise 9.3.10 은 닫힌 경로를 따른 이 형식의 적분이 2π 의 정수배이고 그 정수가 원점을 도는 횟수라는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $U_0 = \mathbb{R}^2 - \{0\}$이고, 각 형식
$$
\vartheta = \frac{-x_2\,dx_1 + x_1\,dx_2}{x_1^2 + x_2^2}
$$
는 [[differential-form-examples|미분형식의 예]]의 (3)의 것이다. 닫힌 형식과 완전 형식은 [[closed-and-exact-forms|닫힌 형식과 완전 형식]], 제한 $\omega|_V$는 [[differential-form|미분형식]], 외미분은 [[exterior-derivative|외미분]]의 것이다. 원 $\{x \in \mathbb{R}^2 : \lVert x \rVert = r\}$은 [[circle-curve|원 곡선]]의 중심이 $0$이고 반지름이 $r$인 원이다. 정사각형 둘레 $\Sigma_a$는 [[vortex-vector-field|회오리 벡터장]]의 것이고, 잘린 평면
$$
\begin{aligned}
H &= \mathbb{R}^2 - \{(a, 0) : a \le 0\}, \\
H' &= \mathbb{R}^2 - \{(a, 0) : a \ge 0\}
\end{aligned}
$$
과 별 모양 열린집합은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 것이다.

다음이 성립한다.

1. (닫혔지만 완전하지 않다) $\vartheta$는 $U_0$ 위의 닫힌 형식이지만 $U_0$ 위의 완전 형식이 아니다. 곧 모든 $x \in U_0$에서 $dg(x) = \vartheta(x)$인 연속미분가능한 함수 $g : U_0 \to \mathbb{R}$는 없다.
2. (더 작은 열린집합에서) $V \subseteq U_0$이 [[open-set-in-metric-space|열린집합]]이라 하자. 다음 가운데 하나가 성립하면 $\vartheta|_V$는 $V$ 위의 완전 형식이 아니다.
   - (i) 어떤 실수 $r > 0$에서 원 $\{x \in \mathbb{R}^2 : \lVert x \rVert = r\}$이 $V$의 부분집합이다.
   - (ii) 어떤 실수 $a > 0$에서 $\Sigma_a$의 상이 $V$의 부분집합이다.
3. (완전 형식이 되는 곳) $V \subseteq U_0$이 별 모양 열린집합이면 $\vartheta|_V$는 $V$ 위의 완전 형식이다. 특히 $\vartheta|_H$와 $\vartheta|_{H'}$이 그렇다.
4. (붙일 수 없다) $H \cup H' = U_0$이지만, 연속미분가능한 $h : H \to \mathbb{R}$와 $h' : H' \to \mathbb{R}$가 $dh = \vartheta|_H$, $dh' = \vartheta|_{H'}$을 만족하면, 모든 $z \in H \cap H'$에서 $h(z) = h'(z) + c$인 실수 $c$는 없다.
5. (각 형식의 배수) $g : U_0 \to \mathbb{R}$가 연속미분가능하고 $c$가 실수이면, $c\,\vartheta + dg$가 $U_0$ 위의 완전 형식인 것은 정확히 $c = 0$일 때이다.

따라서 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)에서 별 모양이라는 가정을 연결 부분집합이라는 가정으로 바꿀 수 없다. $U_0$은 연결 부분집합이다.
:::

:::english
Let $U_0 = \mathbb{R}^2 - \{0\}$ and let $\vartheta = (x_1^2 + x_2^2)^{-1}(-x_2\,dx_1 + x_1\,dx_2)$ be the angle form. (1) $\vartheta$ is closed but not exact on $U_0$. (2) If $V \subseteq U_0$ is open and contains a circle $\lVert x \rVert = r$ with $r > 0$, or the image of the square contour $\Sigma_a$ for some $a > 0$, then $\vartheta|_V$ is not exact on $V$. (3) If $V \subseteq U_0$ is a star-shaped open set, then $\vartheta|_V$ is exact on $V$; this applies to the slit planes $H$ and $H'$. (4) Although $H \cup H' = U_0$, functions $h$, $h'$ with $dh = \vartheta|_H$ and $dh' = \vartheta|_{H'}$ never differ by a single constant on $H \cap H'$. (5) For $c \in \mathbb{R}$ and continuously differentiable $g : U_0 \to \mathbb{R}$, $c\,\vartheta + dg$ is exact on $U_0$ if and only if $c = 0$. So in the Poincaré lemma for forms the star-shaped hypothesis cannot be replaced by connectedness: $U_0$ is connected.
:::

## 직관

각 형식은 원점에서 본 방향이 얼마나 도는지를 잽니다. $\vartheta = dg$인 함수 $g$가 있다면 $g$는 $U_0$의 점마다 "각"을 하나씩 정해 주는 연속함수였을 것입니다. 그런데 원점을 한 바퀴 돌면 각은 $2\pi$만큼 늘고 점은 처음 자리로 돌아옵니다. 한 점에서 두 값을 가질 수는 없으므로 그런 $g$는 없습니다. 증명에서 "한 바퀴 도는 동안 늘어난 양"을 재는 것은 [[vortex-vector-field|회오리 벡터장]]을 닫힌 곡선을 따라 적분한 값입니다.

잘린 평면에서는 사정이 다릅니다. 원점에서 나오는 반직선 하나를 치우면 원점을 한 바퀴 돌 수 없고, 각을 함수로 정할 수 있습니다. $H$와 $H'$에서 각을 따로 정하면 위쪽 반평면과 아래쪽 반평면에서 두 각의 차가 서로 달라, 상수 하나를 조정해서는 맞춰지지 않습니다.

닫힌 형식인지는 점마다 그 둘레만 보면 알 수 있지만, 완전 형식인지는 정의역 전체의 모양에 달려 있습니다. $U_0$은 한 덩어리로 이어져 있으므로 문제는 끊어져 있다는 것이 아니라 가운데에 빠진 점이 있다는 것입니다.

(2)의 두 조건은 충분한 조건입니다. $V$가 원점을 도는 원이나 정사각형을 품지 않는다고 해서 $\vartheta|_V$가 완전 형식이라고 말하는 것은 아닙니다.

## 증명

:::idea
[[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (5)로 "완전 형식"을 "퍼텐셜이 있다"로 옮기고, 회오리 벡터장에 대해 이미 증명된 것을 쓴다.
:::

:::hint
$\vartheta = {\operatorname{wk}_F}$이고 $F$는 회오리 벡터장이다. 퍼텐셜이 있으면 닫힌 곡선을 따른 선적분은 $0$이다.
:::

:::proof
$F$를 회오리 벡터장이라 하자. [[differential-form-examples|미분형식의 예]]의 (3)의 (i)에 의해 $\vartheta = {\operatorname{wk}_F}$이고, $V \subseteq U_0$이 열린집합이면 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (1)의 (iii)에 의해 $\vartheta|_V = {\operatorname{wk}_{F|_V}}$이다. "완전 (5)"는 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (5)이다. 완전 (5)의 (i)에 의해 다음 둘은 같다.

- $\vartheta|_V$는 $V$ 위의 완전 형식이다.
- $F|_V$는 [[potential-of-a-vector-field|퍼텐셜]]을 갖는다.

또 연속미분가능한 $h : V \to \mathbb{R}$가 $dh = \vartheta|_V$를 만족하는 것은 $h$가 $F|_V$의 퍼텐셜인 것과 같은 말이다.

**(1)** 미분형식의 예의 (3)의 (ii)에 의해 $\vartheta$는 연속미분가능하고 $d\vartheta = 0$이다. [[vortex-vector-field|회오리 벡터장]]의 (4)에 의해 $F$에는 $U_0$에서 퍼텐셜이 없으므로 $\vartheta$는 완전 형식이 아니다.

**(2)** (i) [[vortex-field-on-circles|원을 도는 회오리 벡터장]]의 (1)에 의해 원 곡선 $c_{0,r}$를 따른 선적분은 $\int_{c_{0,r}} F = 2\pi \ne 0$이다. $c_{0,r}$는 [[circle-curve|원 곡선]]의 것으로, 상이 그 원인 닫힌 연속미분가능한 곡선이고 가정에 의해 $V$ 안의 곡선이다. $F|_V$가 퍼텐셜을 가지면 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (4)에 의해 이 값은 $0$이어야 하므로 모순이다. (ii) 회오리 벡터장의 (4)의 둘째 문장이다.

**(3)** 닫힌 형식과 완전 형식의 (4)의 (ii)에 의해 $\vartheta|_V$는 닫힌 형식이고, [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)에 의해 완전 형식이다. [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (3)의 (iv)에 의해 $H$와 $H'$은 별 모양 열린집합이고, 그 (3)의 (i)에 의해 $0$을 원소로 갖지 않는다.

**(4)** 별 모양 열린집합 항목의 (5)의 (i)에 의해 $H \cup H' = U_0$이다. $h$와 $h'$은 $F|_H$와 $F|_{H'}$의 퍼텐셜이므로 [[vortex-field-on-slit-planes|회오리 벡터장과 잘린 평면]]의 (4)가 원하는 결론이다.

**(5)** $c = 0$이면 $c\,\vartheta + dg = dg$이다. 거꾸로 $c\,\vartheta + dg = du$인 연속미분가능한 $u$가 있고 $c \ne 0$이라 하면, [[exterior-derivative|외미분]]의 (3)에 의해 $\vartheta = d\bigl(c^{-1}(u - g)\bigr)$이어서 (1)에 어긋난다.

끝의 두 문장은 (1)과 별 모양 열린집합 항목의 (5)의 (ii)이다.
:::

## 예시와 반례

:::example[당기면 완전 형식이 되는 경우]
$W_0 = \{y \in \mathbb{R}^2 : y_1 \ne 0\}$에서 정한 극좌표 사상 $\varphi(y) = (y_1\cos y_2, y_1\sin y_2)$로 당기면 $(\varphi|_{W_0})^*\vartheta = dy_2$입니다([[differential-form-examples|미분형식의 예]]의 (3)의 (iv)). $\vartheta$는 $U_0$ 위의 완전 형식이 아니지만 당긴 것은 함수 $y_2$의 외미분이므로 완전 형식입니다. 당김은 완전 형식을 완전 형식으로 보내지만, 당긴 것이 완전 형식이라고 해서 처음 형식이 완전 형식인 것은 아닙니다.
:::

:::example[원점이 바깥에 있는 원판]
$B((3, 0), 1)$은 볼록이고 $0$을 원소로 갖지 않습니다. (3)에 의해 $\vartheta$를 이 공으로 제한한 것은 완전 형식입니다. 이 공 안에도 원이 많이 있지만, (2)의 (i)이 말하는 것은 원점이 중심인 원입니다.
:::

:::counterexample[별 모양이 아니지만 완전 형식이 되는 곳]
$V = H \cap H' = \{z \in \mathbb{R}^2 : z_2 \ne 0\}$은 연결 부분집합이 아니므로 별 모양 열린집합이 아닙니다. 그러나 $V \subseteq H$이고 $\vartheta|_H$가 완전 형식이므로 $\vartheta|_V$도 완전 형식입니다([[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (4)의 (ii)). (3)의 거꾸로는 성립하지 않습니다.
:::

:::counterexample[각 형식에 노름의 제곱을 곱한 형식]
$U_0$에서 $\lambda = (x_1^2 + x_2^2)\,\vartheta = -x_2\,dx_1 + x_1\,dx_2$는 $d\lambda = 2\,dx_1 \wedge dx_2 \ne 0$이므로 닫힌 형식이 아니고, 따라서 완전 형식도 아닙니다. $\vartheta$가 완전 형식이 아닌 것과는 까닭이 다릅니다. $\lambda$는 $U_0$의 공집합이 아닌 어느 열린집합으로 제한해도 완전 형식이 아니지만, $\vartheta$는 작은 공마다 완전 형식입니다.
:::

## 확인 질문

:::check[고리 모양의 열린집합]
$V = \{x \in \mathbb{R}^2 : 1 < \lVert x \rVert < 2\}$에서 $\vartheta|_V$는 완전 형식입니까?

**답.** 아닙니다. 원 $\{x : \lVert x \rVert = \frac{3}{2}\}$이 $V$의 부분집합이므로 (2)의 (i)을 씁니다.
:::

:::check[오른쪽 반평면에서 정한 각]
$x_1 > 0$인 반평면에서 $\vartheta$는 어떤 함수의 외미분입니까? $x_1 > 0$이라는 조건은 (3)의 가정과 어떻게 이어집니까?

**답.** 반평면 $\{x : x_1 > 0\}$은 볼록이므로 그 모든 점에 대해 별 모양이고, (3)에 의해 그런 함수가 있습니다. 기준점을 $(1, 0)$으로 두면 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (4)의 적분이 그 가운데 하나입니다. 점 $(1, s)$에서의 값은
$$
\begin{aligned}
&\int_0^1 \frac{s}{1 + (ts)^2}\,dt \\
&\quad = \int_0^s \frac{1}{1 + \tau^2}\,d\tau
\end{aligned}
$$
입니다. $0$에서 $s$까지의 이 적분이 원점에서 본 $(1, 0)$과 $(1, s)$ 사이의 각 노릇을 합니다.
:::
