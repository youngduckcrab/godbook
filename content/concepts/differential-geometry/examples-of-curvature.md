---
title: 원, 나선, 그래프와 타원의 곡률
title_en: Curvature of Circles, Helices, Graphs and Ellipses
aliases: [원의 곡률, 나선의 곡률, 그래프의 곡률, 포물선의 곡률, 타원의 곡률, curvature of a circle, curvature of a helix, curvature of a graph]
kind: proposition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "반지름 r 인 원 곡선의 곡률은 늘 1/r 이고, 나선 𝔥_{a,b} 의 곡률은 늘 a/(a² + b²) 이다. 2번 연속미분가능한 실함수 u 의 그래프 곡선 (x, u(x)) 의 곡률은 |u″(x)|/(1 + u′(x)²)^{3/2} 이고, 포물선 y = cx² 의 곡률은 꼭대기에서만 가장 큰 값 2|c| 를 갖는다. 타원 (a cos t, b sin t) 의 곡률은 ab/(a² sin² t + b² cos² t)^{3/2} 이고, 삼차 포물선 (t, t³) 의 곡률은 t = 0 에서만 0 이다."
requires: [interval, real-valued-function, real-number-arithmetic, absolute-value, power-of-a-real-number, real-power, square-root-exists, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, derivative-rules, derivative-of-power, real-function-space, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, continuity-of-maps-into-rn, circle-curve, rules-for-higher-derivatives-of-real-functions, triangle-inequality-for-norm, k-times-continuously-differentiable-curve, regular-curve, examples-of-regular-curves, curvature-of-a-curve, curvature-formula, rigid-motion-of-rn, curvature-under-reparametrization-and-rigid-motion]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, C Tangent indicatrix, Exercise 3.6, p.30, curve-curvature-new.tex:105–110; E Total curvature, Exercise 3.9, p.31, curve-curvature-new.tex:159–163; Semisolutions 3.6 와 3.9, p.188, sol-new.tex:419–420, 437–438; 6 Signed curvature, D Osculating circle, Proposition 6.8, p.60, plane-curves.tex:362–370; 1 Definitions, D Smooth curves, Exercise 1.7, p.13, curves.tex:220–222; 5 Torsion, B Torsion, Exercise 5.1, p.48, torsion-new.tex:76–81; Semisolutions 5.1, p.190, sol-new.tex:683–713"
    checked: original
    note: "출처 Exercise 3.6 은 smooth 실함수 f 의 그래프 y = f(x) 의 (x, f(x)) 에서의 곡률이 |f″(x)|/(1 + f′(x)²)^{3/2} 임을 보이라고 하고, 풀이 힌트(Semisolutions 3.6)는 Exercise 3.5(a) 를 매개화 t ↦ (t, f(t)) 에 쓰라고 한다. 이 항목의 (3)의 (i)이 같은 식이고, 증명은 곡률의 공식의 (4)의 평면 꼴로 한다. 출처 Exercise 3.9 는 helix γ_{a,b}(t) = (a·cos t, a·sin t, b·t) 의 곡률과 tangent indicatrix, [0, 2π] 위의 전곡률을 구하라고 하고, 풀이 힌트(Semisolutions 3.9)는 γ″_{a,b} ⊥ γ′_{a,b} 를 보이고 Exercise 3.5(a) 를 쓰라고 한다. 이 항목의 (2)가 그 곡률이고, 증명은 같은 수직 관계를 곡률의 공식의 (1)에 넣는다. 그 곡률의 값 κ ≡ a/(a² + b²) 은 Exercise 5.1(p.48, 같은 helix 의 곡률과 열률)의 해답 쪽(p.190)에 적혀 있다. 출처 Proposition 6.8(p.60)은 부호 곡률이 0 이 아닌 상수 k 인 평면의 단위 속력 곡선이 반지름 1/|k| 인 원을 돈다고 적는다. 이 항목의 (1)은 그 거꾸로의 계산이다. (3)의 (iii)의 삼차 포물선 y = x³ 은 출처 Exercise 1.7(p.13)이 다루는 곡선과 같다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 경계 경우(k = 2, b = 0)에서 거짓이던 설명 문장 8건과 근거 없던 미분가능성 문장 5곳을 고치고 requires 둘을 보완"
updated: 2026-12-16
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 원 곡선의 $\tilde{c}_{p,r}$은 [[circle-curve|원 곡선]]의 것이며, 나선 $\mathfrak{h}_{a,b}$는 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 (2)의 것이다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]]의 것이다. 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이고, $y^{3/2}$은 양수 $y$의 [[real-power|실수 거듭제곱]]이다.

1. (원) $p \in \mathbb{R}^2$이고 $r$가 양수이면 모든 실수 $t$에서 $\kappa_{\tilde{c}_{p,r}}(t) = 1/r$이다.
2. (나선) $a$가 양수이고 $b$가 실수이면 모든 실수 $t$에서
   $$
   \kappa_{\mathfrak{h}_{a,b}}(t) = \frac{a}{a^2 + b^2}
   $$
   이다. 특히 $b = 0$이면 곡률은 늘 $1/a$이다.
3. (그래프)
   - (i) $I$가 [[interval|구간]]이고 $u : I \to \mathbb{R}$가 $2$번 연속미분가능하면, $x$에서의 값이 $(x, u(x))$인 곡선 $\beta : I \to \mathbb{R}^2$는 $2$번 연속미분가능한 정칙 곡선이고, 모든 $x \in I$에서
     $$
     \kappa_\beta(x) = \frac{|u''(x)|}{\bigl(1 + u'(x)^2\bigr)^{3/2}}
     $$
     이다. 특히 $\kappa_\beta(x) = 0$인 것은 정확히 $u''(x) = 0$일 때이다.
   - (ii) (포물선) $c$가 $0$이 아닌 실수이고 모든 실수 $x$에서 $u(x) = cx^2$이면 $\kappa_\beta(x) = 2|c|\,(1 + 4c^2x^2)^{-3/2}$이다. 모든 $x$에서 $0 < \kappa_\beta(x) \le 2|c|$이고, $\kappa_\beta(x) = 2|c|$인 것은 정확히 $x = 0$일 때이다.
   - (iii) (삼차 포물선) 모든 실수 $x$에서 $u(x) = x^3$이면 $\kappa_\beta(x) = 6|x|\,(1 + 9x^4)^{-3/2}$이고, $\kappa_\beta(x) = 0$인 것은 정확히 $x = 0$일 때이다.
4. (타원) $a$, $b$가 양수이고 $\gamma(t) = (a\cos t, b\sin t)$로 정한 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$에 대하여, $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 모든 실수 $t$에서
   $$
   \kappa_\gamma(t) = \frac{ab}{\bigl(a^2\sin^2 t + b^2\cos^2 t\bigr)^{3/2}}
   $$
   이다. $\kappa_\gamma(0) = a/b^2$이고 $\kappa_\gamma(\pi/2) = b/a^2$이며, $a \ne b$이면 이 두 값은 다르다.
:::

:::english
1. (Circle) The circle curve $\tilde{c}_{p,r}$ has constant curvature $1/r$.
2. (Helix) The helix $\mathfrak{h}_{a,b}$ ($a > 0$) has constant curvature $a/(a^2 + b^2)$.
3. (Graphs) For a twice continuously differentiable $u$, the graph curve $(x, u(x))$ is regular with curvature $|u''|/(1 + u'^2)^{3/2}$. The parabola $y = cx^2$ ($c \ne 0$) has curvature $2|c|(1 + 4c^2x^2)^{-3/2}$, maximal exactly at the vertex; the cubic $y = x^3$ has curvature $6|x|(1 + 9x^4)^{-3/2}$, vanishing only at $0$.
4. (Ellipse) $(a\cos t, b\sin t)$ has curvature $ab/(a^2\sin^2 t + b^2\cos^2 t)^{3/2}$; it equals $a/b^2$ at $t = 0$ and $b/a^2$ at $t = \pi/2$.
:::

## 직관

원은 어디서나 같은 정도로 휘므로 곡률이 상수이고, 반지름이 클수록 덜 휘어 $1/r$입니다. 나선은 원을 따라 돌면서 위나 아래로 움직이는 곡선이어서, $b \ne 0$이면 같은 반지름 $a$의 원보다 덜 휩니다. 위아래로 움직이는 빠르기 $|b|$가 클수록 곡률 $a/(a^2 + b^2)$는 작아집니다.

그래프 곡선에서 곡률의 분자는 이계 도함수, 곧 기울기가 바뀌는 빠르기입니다. 분모는 기울기가 가파를 때 같은 $x$의 변화에 곡선이 더 긴 길을 지난다는 것을 보정합니다. 그래서 포물선은 기울기가 $0$인 꼭대기에서 가장 크게 휘고, 멀리 가면 거의 곧아집니다. $a > b$인 타원은 긴 축의 끝 $(a, 0)$에서 곡률이 $a/b^2$이고, 짧은 축의 끝 $(0, b)$에서의 곡률 $b/a^2$보다 큽니다.

## 증명

:::idea
모두 [[curvature-formula|곡률의 공식]]에 도함수를 넣어 계산한다. 평면 곡선은 (4)의 행렬식 꼴로, 나선은 $\langle \mathfrak{h}_{a,b}', \mathfrak{h}_{a,b}'' \rangle = 0$을 (1)에 넣는다.
:::

:::proof
"공식 (n)"은 [[curvature-formula|곡률의 공식]]의 번호이고, "곡선 예 (n)"은 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 번호이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos' = -\sin$, $\sin' = \cos$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\cos^2 t + \sin^2 t = 1$이다. 곡선의 도함수는 성분마다 계산한다.

**(1).** [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (ii)에 의해 $\tilde{c}_{p,r}$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 속력은 $r$이다. $\tilde{c}_{p,r}'(t) = (-r\sin t, r\cos t)$, $\tilde{c}_{p,r}''(t) = (-r\cos t, -r\sin t)$이므로 공식 (4)의 행렬식은 $(-r\sin t)(-r\sin t) - (r\cos t)(-r\cos t) = r^2$이고, $\kappa_{\tilde{c}_{p,r}}(t) = r^2/r^3 = 1/r$이다.

**(2).** $c = \sqrt{a^2 + b^2}$로 두자. 곡선 예 (2)의 (i)에 의해 $\mathfrak{h}_{a,b}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 속력은 늘 $c$, $\mathfrak{h}_{a,b}''(t) = (-a\cos t, -a\sin t, 0)$이며 $\langle \mathfrak{h}_{a,b}'(t), \mathfrak{h}_{a,b}''(t) \rangle = 0$이다. $\lVert \mathfrak{h}_{a,b}''(t) \rVert^2 = a^2\cos^2 t + a^2\sin^2 t = a^2$이므로 공식 (1)에 의해 $\kappa_{\mathfrak{h}_{a,b}}(t)^2 c^6 = c^2a^2$, 곧 $\kappa_{\mathfrak{h}_{a,b}}(t)^2 = a^2/c^4$이다. [[curvature-of-a-curve|곡선의 곡률]]의 (1)의 (i)에 의해 $0 \le \kappa_{\mathfrak{h}_{a,b}}(t)$이고 $0 < a/c^2$이므로 [[square-root-exists|제곱근의 존재]]의 유일성에 의해 $\kappa_{\mathfrak{h}_{a,b}}(t) = a/c^2 = a/(a^2 + b^2)$이다. $b = 0$이면 $a/a^2 = 1/a$이다.

**(3).** (i) [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (iii)에 의해 $\beta$는 $2$번 연속미분가능한 정칙 곡선이고 $\beta'(x) = (1, u'(x))$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)에 의해 $\beta'' = (\beta')'$이므로 $\beta''(x) = (0, u''(x))$이다. 공식 (4)의 행렬식은 $1 \cdot u''(x) - u'(x) \cdot 0 = u''(x)$이고, $\lVert \beta'(x) \rVert = \sqrt{1 + u'(x)^2}$이므로 $\lVert \beta'(x) \rVert^3 = (1 + u'(x)^2)^{3/2}$이다([[real-power|실수 거듭제곱]]의 지수법칙). 따라서 식이 성립한다. 분모가 양수이므로 $\kappa_\beta(x) = 0$인 것은 정확히 $|u''(x)| = 0$, 곧 $u''(x) = 0$일 때이다.

(ii) $u'(x) = 2cx$, $u''(x) = 2c$이므로([[derivative-of-power|거듭제곱의 도함수]]와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]) (i)에 의해 $\kappa_\beta(x) = 2|c|\,(1 + 4c^2x^2)^{-3/2}$이다. $y = 1 + 4c^2x^2$로 두면 $1 \le y$이고, $y = 1$인 것은 정확히 $x = 0$일 때이다($c \ne 0$). $1 \le y$이면 $1 \le \sqrt{y}$이므로 $1 \le y\sqrt{y} = y^{3/2}$이고, $1 < y$이면 $1 < y^{3/2}$이다. 따라서 $0 < y^{-3/2} \le 1$이고 등호는 정확히 $x = 0$일 때이다. $0 < 2|c|$를 곱하면 주장이다.

(iii) $u'(x) = 3x^2$, $u''(x) = 6x$이므로 (i)에 의해 $\kappa_\beta(x) = 6|x|\,(1 + 9x^4)^{-3/2}$이고, (i)의 마지막 문장에 의해 $\kappa_\beta(x) = 0$인 것은 정확히 $6x = 0$, 곧 $x = 0$일 때이다.

**(4).** 성분 $a\cos t$, $b\sin t$는 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 무한 번 미분가능하므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (iv)와 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고, $\gamma$도 그렇다. $\gamma'(t) = (-a\sin t, b\cos t)$, $\gamma''(t) = (-a\cos t, -b\sin t)$이다. $m$을 $a^2$과 $b^2$ 가운데 작은 쪽(둘이 같으면 그 값)이라 하면 $\lVert \gamma'(t) \rVert^2 = a^2\sin^2 t + b^2\cos^2 t \ge m(\sin^2 t + \cos^2 t) = m > 0$이므로 $\gamma$는 정칙 곡선이다. 공식 (4)의 행렬식은
$$
\begin{aligned}
&(-a\sin t)(-b\sin t) \\
&\quad - (b\cos t)(-a\cos t) \\
&= ab(\sin^2 t + \cos^2 t) = ab
\end{aligned}
$$
이므로 식이 성립한다. [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos 0 = 1$, $\sin 0 = 0$이므로 $\kappa_\gamma(0) = ab/b^3 = a/b^2$이고, [[definition-of-pi|원주율]]의 (1)과 (3)의 (ii)에 의해 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$이므로 $\kappa_\gamma(\pi/2) = ab/a^3 = b/a^2$이다. $a/b^2 = b/a^2$이면 $a^3 = b^3$이고, $a$, $b$가 양수이므로 $a = b$이다. $\blacksquare$
:::

## 예시와 반례

:::example[곡률이 같은 원과 나선]
$\gamma(t) = (2\cos t, 2\sin t, 0)$ ($t \in \mathbb{R}$)는 $\mathbb{R}^3$ 안의 반지름 $2$인 원을 도는 곡선이다. 성분마다 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)를 쓰면 모든 $k$에서 $k$번 연속미분가능하고, $\gamma'(t) = (-2\sin t, 2\cos t, 0)$, $\gamma''(t) = (-2\cos t, -2\sin t, 0)$이므로 $\lVert \gamma' \rVert^2 = \lVert \gamma'' \rVert^2 = 4$, $\langle \gamma', \gamma'' \rangle = 0$이다. 따라서 $\gamma$는 정칙 곡선이고, [[curvature-formula|곡률의 공식]]의 (1)에 의해 $\kappa_\gamma(t)^2 \cdot 4^3 = 16$, 곧 $\kappa_\gamma(t) = 1/2$이다. 나선 $\mathfrak{h}_{1,1}$도 (2)에 의해 곡률이 늘 $1/(1 + 1) = 1/2$이다.

그러나 어떤 강체 운동 $f$로도 $\gamma$의 상을 $\mathfrak{h}_{1,1}$의 상으로 옮길 수 없다. $\gamma$의 상의 점은 모두 $\lVert x \rVert = 2$를 만족하므로, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (3)에 의해 상의 두 점 $x$, $z$ 사이의 거리는 $\lVert x - z \rVert \le \lVert x - 0_{\mathbb{R}^3} \rVert + \lVert 0_{\mathbb{R}^3} - z \rVert = 4$ 이하이다([[norm-in-inner-product-space|노름]]의 (3)에 의해 $\lVert 0_{\mathbb{R}^3} - z \rVert = \lVert z \rVert$이다). [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $f$는 거리를 지키므로 $f$로 옮긴 상의 두 점 사이의 거리도 $4$ 이하이다. 한편 $\mathfrak{h}_{1,1}(0)$과 $\mathfrak{h}_{1,1}(5)$는 셋째 성분이 $0$과 $5$이므로, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)의 부등식 $|y_3 - z_3| \le \lVert y - z \rVert$에 의해 두 점 사이의 거리는 $5$ 이상이어서 $4$보다 크다. 곡률이 늘 같다는 것만으로는 두 곡선이 강체 운동으로 겹쳐진다고 할 수 없다.
:::

:::counterexample[곡률이 어디서나 양수인데 양수인 하한이 없는 포물선]
(3)의 (ii)에서 $c = 1$인 포물선 $\beta(x) = (x, x^2)$의 곡률 $2(1 + 4x^2)^{-3/2}$은 모든 $x$에서 양수이다. 그러나 양수 $m$이 주어지면 $x$를 충분히 크게 잡아 $1 + 4x^2 > (2/m)^{2/3}$이 되게 할 수 있고, 그런 $x$에서 곡률은 $m$보다 작다. 곡률이 어디서나 양수라는 것과 어떤 양수 이상이라는 것은 다른 조건이다.
:::

## 확인 질문

:::check[(3)의 (i)에서 $u$가 일차함수 $mx + q$이면 곡률은 무엇인가?]
$u'' = 0$이므로 곡률은 늘 $0$이다. 그래프 곡선 $(x, mx + q)$는 실제로 점 $(0, q)$를 지나고 방향이 $(1, m)$인 직선 위에 있다.
:::

:::check[나선에서 $b$를 $-b$로 바꾸면 곡률은 바뀌는가?]
바뀌지 않는다. (2)의 식에서 $b^2 = (-b)^2$이다. $x$에서의 값이 $(x_1, x_2, -x_3)$인 함수는 직교행렬 부분이 대각성분 $1, 1, -1$인 대각행렬인 강체 운동이고 $\mathfrak{h}_{a,-b}$는 $\mathfrak{h}_{a,b}$를 이것으로 옮긴 곡선이므로, [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서 곡률]]의 (2)로도 같은 결론이 나온다. 이 강체 운동은 직교행렬 부분의 행렬식이 $-1$이어서 고유 강체 운동이 아니다.
:::
