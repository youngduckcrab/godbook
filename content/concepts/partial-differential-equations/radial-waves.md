---
title: 3차원의 구면파
title_en: Spherical Waves in Three Dimensions
aliases: [구면파, 반지름만의 함수인 파동, 나가는 구면파, 들어오는 구면파, spherical waves, radial solutions of the wave equation, outgoing spherical wave]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35C05", "35B07"]
level: grad
summary: 세 차원에서 한 점까지의 거리와 시각만으로 정해지는 파동은 거리를 곱하면 줄의 파동이 된다는 것을 보인다. 이로부터 나가는 구면파와 들어오는 구면파의 식을 얻고, 원점까지 매끄러운 해를 처음 자료로 적는다. 두 차원에는 이런 꼴이 아닌 해가 있다.
requires: [wave-equation-in-several-dimensions, spherical-means-of-a-wave, finite-propagation-speed-of-waves, general-solution-of-the-wave-equation, dalembert-formula, even-and-odd-functions, rules-for-k-times-continuously-differentiable-maps, parameter-integral-on-an-open-set, mean-value-theorem, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, convex-set, interval, norm-in-inner-product-space, higher-derivative, real-power]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.14.6절 Spherical waves, 식 (2.148)–(2.150), pp.225–226"
    checked: original
    note: "출처는 v = ru 로 바꾼 식을 적는다. 전파 속도가 r 에 따르면 v 에 비례하는 항이 하나 더 남고, 속도가 상수이면 v 는 한 변수의 파동방정식을 만족한다. 또 r = 0 에서 v = 0 이 필요하다고 적는다. (1)은 그 가운데 속도가 상수인 경우를 필요충분조건으로 적은 것이다. 원점에서의 매끄러움, (2)–(6)의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Laplace Operator 절, wave_equ_Rn.tex:378–405"
    checked: original
    note: "반지름만의 함수의 라플라시안이 이계도함수에 (n−1)/r 곱하기 일계도함수를 더한 것이라는 명제와 증명이다. (1)과 (6)에서 쓰는 식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이다. (1)–(4)에서 공간의 차원은 $3$이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이다. 변수가 $(r, t)$인 함수의 편도함수는 $\partial_r$, $\partial_t$로 쓴다. 구간 위의 실함수가 $k$번 연속미분가능하다는 것은 $k$번 [[higher-derivative|미분가능]]하고 $k$계 도함수가 연속이라는 뜻이다.

1. (**거리를 곱하면 줄의 파동**) $0 \le a < b \le \infty$이고 $J$는 열린 [[interval|구간]]이며 $A = \{x \in \mathbb{R}^3 : a < \lVert x \rVert < b\}$라 하자. $v, \eta : (a, b) \times J \to \mathbb{R}$가 함수이고 $A \times J$에서 $u(x, t) = v(\lVert x \rVert, t)$, $h(x, t) = \eta(\lVert x \rVert, t)$라 하자.
   - (i) $u$가 $A \times J$에서 외력이 $h$인 방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u + h$의 해인 것은 정확히, $w(r, t) = r\,v(r, t)$가 $(a, b) \times J$에서 $\partial_t\partial_tw = c^2\,\partial_r\partial_rw + r\,\eta$의 해일 때이다.
   - (ii) $h = 0$일 때 $u$가 $A \times J$에서 해인 것은 정확히, 두 번 연속미분가능한 함수 $F : \{r + ct\} \to \mathbb{R}$와 $H : \{r - ct\} \to \mathbb{R}$가 있어($(r, t)$는 $(a, b) \times J$를 움직인다. 두 집합은 열린구간이다)
     $$
     \begin{aligned}
     &v(r, t) \\
     &\ = \frac{F(r + ct) + H(r - ct)}{r}
     \end{aligned}
     $$
     일 때이다. $H(r - ct)/r$ 꼴의 해를 **나가는 구면파**(outgoing spherical wave), $F(r + ct)/r$ 꼴의 해를 **들어오는 구면파**(incoming spherical wave)라 한다.
2. (**원점까지 매끄러운 해**) $\varphi : \mathbb{R} \to \mathbb{R}$는 세 번, $\gamma : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능한 [[even-and-odd-functions|홀함수]]라 하자. $x \ne 0$에서
   $$
   f(x) = \frac{\varphi(\lVert x \rVert)}{\lVert x \rVert},\ \ g(x) = \frac{\gamma(\lVert x \rVert)}{\lVert x \rVert}
   $$
   이고 $f(0) = \varphi'(0)$, $g(0) = \gamma'(0)$이라 하자. 초깃값이 $f$, $g$인 파동방정식의 해 $u : \mathbb{R}^3 \times \mathbb{R} \to \mathbb{R}$가 정확히 하나 있다. $r = \lVert x \rVert > 0$이면
   $$
   \begin{aligned}
   &u(x, t) = \frac{\varphi(r + ct) + \varphi(r - ct)}{2r} \\
   &\qquad + \frac{1}{2cr}\int_{r - ct}^{r + ct} \gamma(s)\,ds
   \end{aligned}
   $$
   이고
   $$
   u(0, t) = \varphi'(ct) + \frac{1}{c}\,\gamma(ct)
   $$
   이다. $\hat{f}, \hat{g} : \mathbb{R} \to \mathbb{R}$가 차례로 세 번, 두 번 연속미분가능한 짝함수이고 $f(x) = \hat{f}(\lVert x \rVert)$, $g(x) = \hat{g}(\lVert x \rVert)$이면 $\varphi(s) = s\hat{f}(s)$, $\gamma(s) = s\hat{g}(s)$로 이것을 쓸 수 있고
   $$
   \begin{aligned}
   u(0, t) &= \hat{f}(ct) + ct\,\hat{f}'(ct) \\
   &\quad + t\,\hat{g}(ct)
   \end{aligned}
   $$
   이다. 세 번 연속미분가능한 반지름만의 함수 $f$와 두 번 연속미분가능한 반지름만의 함수 $g$는 모두 이런 꼴이다.
3. (**원점의 조건**) $F, H : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 $u(x, t) = \bigl(F(\lVert x \rVert + ct) + H(\lVert x \rVert - ct)\bigr)/\lVert x \rVert$라 하자. $u$가 $\mathbb{R}^3 \times \mathbb{R}$에서 연속인 어떤 함수를 $(\mathbb{R}^3 - \{0\}) \times \mathbb{R}$로 제한한 것이면, 모든 실수 $s$에서 $H(-s) = -F(s)$이다. 특히 나가는 구면파 $H(\lVert x \rVert - ct)/\lVert x \rVert$는 $H = 0$일 때에만 $\mathbb{R}^3 \times \mathbb{R}$의 연속함수로 넓혀진다.
4. (**한 번 두드린 공기**) $s_+ = \max(s, 0)$으로 쓰자. $f = 0$이고 $g(x) = (1 - \lVert x \rVert^2)_+^3$이면, $r = \lVert x \rVert > 0$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \frac{1}{16cr}\Bigl(\bigl(1 - (r - ct)^2\bigr)_+^4 \\
   &\qquad\qquad - \bigl(1 - (r + ct)^2\bigr)_+^4\Bigr)
   \end{aligned}
   $$
   이고 $u(0, t) = t\,(1 - c^2t^2)_+^3$이다.
5. (**두 차원**) $n = 2$일 때 $u(x, t) = \lVert x \rVert^2 + 2c^2t^2$은 반지름만의 함수인 파동방정식의 해이다. 그러나 $(0, \infty) \times \mathbb{R}$에 포함된 공집합이 아닌 볼록 열린집합 $G$, 실수 $\alpha$, 두 번 연속미분가능한 함수 $F$, $H$를 어떻게 잡아도 $G$ 전체에서 $r^2 + 2c^2t^2 = r^{-\alpha}\bigl(F(r + ct) + H(r - ct)\bigr)$일 수는 없다.
6. (**반지름만의 함수의 매끄러움**) $n$은 자연수, $0 < R \le \infty$, $J$는 열린구간이고 $V : (-R, R) \times J \to \mathbb{R}$가 두 번 연속미분가능하며 $V(-r, t) = V(r, t)$라 하자. $\mathbb{R}^n$에서 $\lVert x \rVert < R$인 $x$와 $t \in J$에 대하여 $U(x, t) = V(\lVert x \rVert, t)$로 정한 $U$는 두 번 연속미분가능하다. $r = \lVert x \rVert > 0$이면
   $$
   \begin{aligned}
   \partial_iU &= \partial_rV\,\frac{x_i}{r}, \\
   \partial_i\partial_jU &= \partial_r\partial_rV\,\frac{x_ix_j}{r^2} \\
   &\quad + \frac{\partial_rV}{r}\Bigl(\delta_{ij} - \frac{x_ix_j}{r^2}\Bigr)
   \end{aligned}
   $$
   이고($\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$), $\partial_iU(0, t) = 0$, $\partial_i\partial_jU(0, t) = \delta_{ij}\,\partial_r\partial_rV(0, t)$이다.
:::

:::english
Let $c$ be a positive real number. In (1)–(4) the space dimension is $3$. Points $(x, t)$, $\partial_t$, $\operatorname{lap}$, solutions and initial data are those of the entry on the wave equation in several dimensions, and $\lVert \cdot \rVert$ is the Euclidean norm. Partial derivatives of functions of $(r, t)$ are written $\partial_r$, $\partial_t$. A real function on an interval is $k$ times continuously differentiable if it is $k$ times differentiable with continuous $k$-th derivative.

1. (**Multiplying by the distance**) Let $0 \le a < b \le \infty$, $J$ an open interval and $A = \{x \in \mathbb{R}^3 : a < \lVert x \rVert < b\}$. Let $v, \eta : (a, b) \times J \to \mathbb{R}$ be functions and put $u(x, t) = v(\lVert x \rVert, t)$, $h(x, t) = \eta(\lVert x \rVert, t)$ on $A \times J$.
   - (i) $u$ is a solution on $A \times J$ of $\partial_t\partial_tu = c^2\operatorname{lap} u + h$ exactly when $w(r, t) = r\,v(r, t)$ is a solution on $(a, b) \times J$ of $\partial_t\partial_tw = c^2\,\partial_r\partial_rw + r\,\eta$.
   - (ii) For $h = 0$, $u$ is a solution on $A \times J$ exactly when there are twice continuously differentiable functions $F$ on $\{r + ct\}$ and $H$ on $\{r - ct\}$ (where $(r, t)$ runs through $(a, b) \times J$; both sets are open intervals) with $v(r, t) = \bigl(F(r + ct) + H(r - ct)\bigr)/r$. Solutions of the form $H(r - ct)/r$ are **outgoing spherical waves**, those of the form $F(r + ct)/r$ **incoming spherical waves**.
2. (**Solutions smooth up to the origin**) Let $\varphi, \gamma : \mathbb{R} \to \mathbb{R}$ be odd, $\varphi$ three times and $\gamma$ twice continuously differentiable. Let $f(x) = \varphi(\lVert x \rVert)/\lVert x \rVert$, $g(x) = \gamma(\lVert x \rVert)/\lVert x \rVert$ for $x \ne 0$ and $f(0) = \varphi'(0)$, $g(0) = \gamma'(0)$. There is exactly one solution $u : \mathbb{R}^3 \times \mathbb{R} \to \mathbb{R}$ of the wave equation with initial data $f$, $g$. For $r = \lVert x \rVert > 0$, $u(x, t) = \frac{\varphi(r + ct) + \varphi(r - ct)}{2r} + \frac{1}{2cr}\int_{r - ct}^{r + ct} \gamma(s)\,ds$, and $u(0, t) = \varphi'(ct) + \frac{1}{c}\,\gamma(ct)$. If $\hat{f}, \hat{g} : \mathbb{R} \to \mathbb{R}$ are even, three times and twice continuously differentiable respectively, and $f(x) = \hat{f}(\lVert x \rVert)$, $g(x) = \hat{g}(\lVert x \rVert)$, then this applies with $\varphi(s) = s\hat{f}(s)$, $\gamma(s) = s\hat{g}(s)$, and $u(0, t) = \hat{f}(ct) + ct\,\hat{f}'(ct) + t\,\hat{g}(ct)$. Every three times continuously differentiable radial $f$ and every twice continuously differentiable radial $g$ are of this form.
3. (**The condition at the origin**) Let $F, H : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable and $u(x, t) = \bigl(F(\lVert x \rVert + ct) + H(\lVert x \rVert - ct)\bigr)/\lVert x \rVert$. If $u$ is the restriction to $(\mathbb{R}^3 - \{0\}) \times \mathbb{R}$ of a continuous function on $\mathbb{R}^3 \times \mathbb{R}$, then $H(-s) = -F(s)$ for all real $s$. In particular an outgoing spherical wave $H(\lVert x \rVert - ct)/\lVert x \rVert$ extends to a continuous function on $\mathbb{R}^3 \times \mathbb{R}$ only if $H = 0$.
4. (**Air struck once**) Write $s_+ = \max(s, 0)$. If $f = 0$ and $g(x) = (1 - \lVert x \rVert^2)_+^3$, then for $r = \lVert x \rVert > 0$, $u(x, t) = \frac{1}{16cr}\bigl((1 - (r - ct)^2)_+^4 - (1 - (r + ct)^2)_+^4\bigr)$, and $u(0, t) = t\,(1 - c^2t^2)_+^3$.
5. (**Two dimensions**) For $n = 2$ the function $u(x, t) = \lVert x \rVert^2 + 2c^2t^2$ is a radial solution of the wave equation. But for no non-empty convex open set $G \subseteq (0, \infty) \times \mathbb{R}$, no real $\alpha$ and no twice continuously differentiable $F$, $H$ does $r^2 + 2c^2t^2 = r^{-\alpha}\bigl(F(r + ct) + H(r - ct)\bigr)$ hold on all of $G$.
6. (**Smoothness of radial functions**) Let $n$ be a natural number, $0 < R \le \infty$, $J$ an open interval and $V : (-R, R) \times J \to \mathbb{R}$ twice continuously differentiable with $V(-r, t) = V(r, t)$. Then $U(x, t) = V(\lVert x \rVert, t)$, defined for $x \in \mathbb{R}^n$ with $\lVert x \rVert < R$ and $t \in J$, is twice continuously differentiable. For $r = \lVert x \rVert > 0$, $\partial_iU = \partial_rV\,\frac{x_i}{r}$ and $\partial_i\partial_jU = \partial_r\partial_rV\,\frac{x_ix_j}{r^2} + \frac{\partial_rV}{r}\bigl(\delta_{ij} - \frac{x_ix_j}{r^2}\bigr)$, where $\delta_{ij}$ is $1$ if $i = j$ and $0$ otherwise, while $\partial_iU(0, t) = 0$ and $\partial_i\partial_jU(0, t) = \delta_{ij}\,\partial_r\partial_rV(0, t)$.
:::

## 직관

풍선이 터지면 소리가 모든 방향으로 똑같이 퍼집니다. 어느 방향에서 듣든 거리만 같으면 같은 소리이므로, 이런 파동은 거리 $r$와 시각 $t$만의 함수입니다. 소리가 거리에 따라 작아지는 것은 같은 에너지가 점점 넓은 구면에 나뉘기 때문입니다. 구면의 넓이는 $r^2$에 비례하고 에너지는 진폭의 제곱에 비례하므로, 진폭은 $1/r$로 작아져야 앞뒤가 맞습니다. 그 몫을 도로 곱한 $rv$는 작아지지 않고 모양을 지키며 가는 줄의 파동입니다.

$H(r - ct)/r$의 모양은 $r - ct$가 일정한 곳, 곧 속력 $c$로 커지는 구면을 따라갑니다. 그래서 나가는 파동입니다. 들어오는 파동은 줄어드는 구면을 따라갑니다.

들어오는 파동이 중심에 닿으면 어떻게 될까요? $rv$라는 줄의 파동으로 보면 $r = 0$은 붙잡아 맨 끝입니다. 파동은 거기서 부호가 바뀌어 되돌아 나갑니다. (3)의 $H(-s) = -F(s)$가 이 말입니다. 들어온 것 없이 나가기만 하는 파동은 중심에서 누가 계속 소리를 낼 때에만 있을 수 있고, 중심까지 빈 공간인 곳의 해가 아닙니다.

중심의 값에는 $\hat{f}'$이 들어옵니다. 사방에서 온 것이 한 점에 겹치므로 중심은 다른 곳보다 거칠고 높게 떨릴 수 있습니다.

## 증명

:::idea
반지름만의 함수의 라플라시안은 $\partial_r\partial_rv + \frac{2}{r}\,\partial_rv$이고, 여기에 $r$를 곱하면 $\partial_r\partial_r(rv)$이다. 원점까지의 해는 홀함수인 자료의 달랑베르 식을 $r$로 나눈 것인데, 나눈 결과를 적분으로 적으면 원점에서도 매끄럽다는 것이 보인다.
:::

:::hint
홀함수 $w$에 대하여 $w(r)/r = \int_0^1 w'(\sigma r)\,d\sigma$이다.
:::

:::hint
원점에서 연속이고 원점 밖에서 미분가능하며 그 편도함수가 원점에서 극한을 갖는 함수에는 평균값 정리를 쓸 수 있다.
:::

:::proof
(6)을 먼저 증명한다.

**6의 증명.** $x \ne 0$인 곳에서 $\lVert x \rVert$는 몇 번이든 연속미분가능하므로([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)) $U$는 두 번 연속미분가능하고, $\partial_i\lVert x \rVert = x_i/r$와
$$
\partial_j\Bigl(\frac{x_i}{r}\Bigr) = \frac{1}{r}\Bigl(\delta_{ij} - \frac{x_ix_j}{r^2}\Bigr)
$$
에서 적은 두 식이 나온다. 또 $\partial_tU = \partial_tV$, $\partial_t\partial_tU = \partial_t\partial_tV$, $\partial_i\partial_tU = \partial_r\partial_tV\,\frac{x_i}{r}$이다.

$t_0 \in J$라 하고 $x \to 0$($x \ne 0$), $t \to t_0$으로 보내자. $V$와 $\partial_tV$는 $r$의 짝함수이므로 $\partial_rV(0, t_0) = 0$, $\partial_r\partial_tV(0, t_0) = 0$이다. $|x_i/r| \le 1$이므로 $\partial_iU \to 0$, $\partial_i\partial_tU \to 0$이다. 또 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\frac{\partial_rV(r, t)}{r} = \int_0^1 \partial_r\partial_rV(\sigma r, t)\,d\sigma
$$
이고, 이것은 $\partial_r\partial_rV$가 연속이므로 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (1)에 의해 $L = \partial_r\partial_rV(0, t_0)$으로 수렴한다. 따라서
$$
\begin{aligned}
&\partial_i\partial_jU - L\,\delta_{ij} \\
&\ = (\partial_r\partial_rV - L)\frac{x_ix_j}{r^2} \\
&\quad + \Bigl(\frac{\partial_rV}{r} - L\Bigr)\Bigl(\delta_{ij} - \frac{x_ix_j}{r^2}\Bigr)
\end{aligned}
$$
는 $0$으로 수렴한다.

$x = 0$인 점에서의 편도함수를 정하자. $W$가 $U$, $\partial_iU$, $\partial_tU$ 가운데 하나이고 $x = 0$에서의 값을 극한으로(곧 $U$는 $V(0, t)$, $\partial_iU$는 $0$, $\partial_tU$는 $\partial_tV(0, t)$로) 정한 것이라 하자. $W$는 연속이다. $s$의 함수 $W(se_i, t_0)$는 연속이고 $s \ne 0$에서 미분가능하며 그 도함수는 $s \to 0$일 때 위에서 구한 극한으로 수렴한다. [[mean-value-theorem|평균값 정리]]에 의해 $s = 0$에서의 차분몫은 $0$과 $s$ 사이의 한 점에서의 도함수의 값이므로, $s = 0$에서도 미분가능하고 미분계수는 그 극한이다. 시각에 대한 편도함수는 $x = 0$에서 $V(0, t)$와 $\partial_tV(0, t)$와 영함수를 $t$로 미분한 것이고, 그 값 $\partial_tV(0, t_0)$, $\partial_t\partial_tV(0, t_0)$, $0$은 위의 극한과 같다. 먼저 $U$에, 다음에 $\partial_iU$와 $\partial_tU$에 쓰면 $U$의 이계까지의 편도함수가 모든 점에서 있고 연속이다.

**1의 증명.** (i) $v(r, t) = u(re_1, t)$이므로 $u$가 두 번 연속미분가능하면 $v$와 $w$도 그렇고, 거꾸로 $w$가 그러면 $v = w/r$와 $u$도 그렇다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)–(6)). 이때 (6)의 식은 $x \ne 0$에서 연쇄법칙만으로 나온 것이므로 여기서도 성립하고, $i = j$로 두고 더하면
$$
\operatorname{lap} u = \partial_r\partial_rv + \frac{2}{r}\,\partial_rv
$$
이다. $\partial_r\partial_rw = r\,\partial_r\partial_rv + 2\,\partial_rv = r\operatorname{lap} u$이므로
$$
\begin{aligned}
&\partial_t\partial_tw - c^2\,\partial_r\partial_rw - r\eta \\
&\quad = r\,(\partial_t\partial_tu - c^2\operatorname{lap} u - h)
\end{aligned}
$$
이다. $r > 0$이므로 한쪽이 $0$인 것과 다른 쪽이 $0$인 것은 같다.

(ii) $(a, b) \times J$는 공집합이 아닌 [[convex-set|볼록]] 열린집합이므로 (i)과 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (2)를 $w$에 쓰면 된다.

**2의 증명.** $w$를 $\varphi$, $\gamma$의 [[dalembert-formula|달랑베르 식]]이라 하자. $\Gamma(s) = \int_0^s \gamma$는 세 번 연속미분가능하고([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4))
$$
\begin{aligned}
w(r, t) &= \tfrac12\bigl(\varphi + \tfrac1c\Gamma\bigr)(r + ct) \\
&\quad + \tfrac12\bigl(\varphi - \tfrac1c\Gamma\bigr)(r - ct)
\end{aligned}
$$
이므로 $w$는 $\mathbb{R}^2$에서 세 번 연속미분가능하다. $\varphi$와 $\gamma$가 홀함수이므로 달랑베르 공식의 (4)의 (i)($a = 0$)에 의해 $w(-r, t) = -w(r, t)$이고 $w(0, t) = 0$이다. 그러므로 $r \ne 0$이면
$$
\begin{aligned}
\frac{w(r, t)}{r} &= V(r, t), \\
V(r, t) &= \int_0^1 \partial_rw(\sigma r, t)\,d\sigma
\end{aligned}
$$
이다. $\partial_rw$는 두 번 연속미분가능하므로 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (1)과 (2)를 되풀이해 쓰면 $V$는 $\mathbb{R}^2$에서 두 번 연속미분가능하다. $V(0, t) = \partial_rw(0, t)$이고 $V$는 $r$의 짝함수이다. (6)에 의해 $u(x, t) = V(\lVert x \rVert, t)$는 $\mathbb{R}^3 \times \mathbb{R}$에서 두 번 연속미분가능하다.

$x \ne 0$인 곳에서는 (1)의 (i)에 의해 $u$가 파동방정식을 만족한다. 양쪽이 연속이므로 $x = 0$에서도 만족한다. 곧 $u$는 해이다. $r > 0$이면 $u(x, 0) = \varphi(r)/r = f(x)$이고 $\partial_tu(x, 0) = \partial_tw(r, 0)/r = \gamma(r)/r = g(x)$이다. $\varphi(0) = \gamma(0) = 0$이므로 $r \to 0$일 때 $\varphi(r)/r \to \varphi'(0)$, $\gamma(r)/r \to \gamma'(0)$이고, $u$와 $\partial_tu$가 연속이므로 $x = 0$에서도 초깃값이 맞는다. 해가 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다.

$r > 0$에서의 식은 $w/r$를 적은 것이다. $u(0, t) = \partial_rw(0, t)$는 달랑베르 공식의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\tfrac12\bigl(\varphi'(ct) + \varphi'(-ct)\bigr) \\
&\quad + \tfrac{1}{2c}\bigl(\gamma(ct) - \gamma(-ct)\bigr)
\end{aligned}
$$
이고, $\varphi'$은 짝함수이고 $\gamma$는 홀함수이므로 적은 식이 된다.

$\hat{f}$, $\hat{g}$가 적은 것과 같으면 $s\hat{f}(s)$와 $s\hat{g}(s)$는 홀함수이고 매끄러움의 조건을 만족하며, $\varphi'(s) = \hat{f}(s) + s\hat{f}'(s)$에서 $\varphi'(0) = \hat{f}(0) = f(0)$이다. $g$도 같다. $\varphi'(ct)$와 $\gamma(ct) = ct\,\hat{g}(ct)$를 넣으면 마지막 식이다. $f$가 세 번 연속미분가능하고 $\lVert x \rVert$만으로 정해지면 $\hat{f}(s) = f(se_1)$은 세 번 연속미분가능하고, $\lVert -se_1 \rVert = \lVert se_1 \rVert$이므로 짝함수이며 $f(x) = f(\lVert x \rVert e_1) = \hat{f}(\lVert x \rVert)$이다. $g$도 같다.

**3의 증명.** $u$가 연속함수 $\tilde{u}$의 제한이라 하자. $t$를 고정하고 $x = re_1$, $r \to 0^+$으로 보내면
$$
\begin{aligned}
&F(r + ct) + H(r - ct) \\
&\quad = r\,\tilde{u}(re_1, t) \to 0
\end{aligned}
$$
이다. 왼쪽은 $F(ct) + H(-ct)$로 수렴하므로 이 값은 $0$이다. $t$는 아무 실수이므로 모든 $s$에서 $H(-s) = -F(s)$이다. $F = 0$이면 $H = 0$이다.

**4의 증명.** $s$에서의 값이 $(1 - s^2)_+^3$인 함수는 두 번 연속미분가능한 짝함수이다. $s_+^3$의 도함수는 $3s_+^2$, 이계 도함수는 $6s_+$로 연속이기 때문이다. 따라서 (2)를 $\varphi = 0$, $\gamma(s) = s(1 - s^2)_+^3$으로 쓸 수 있다. $-\frac18(1 - s^2)_+^4$의 도함수가 $\gamma$이므로 $\int_{r-ct}^{r+ct} \gamma$는
$$
\begin{aligned}
&\tfrac18\bigl(1 - (r - ct)^2\bigr)_+^4 \\
&\quad - \tfrac18\bigl(1 - (r + ct)^2\bigr)_+^4
\end{aligned}
$$
이다. $2cr$로 나누면 첫째 식이고, $u(0, t) = \gamma(ct)/c$가 둘째 식이다.

**5의 증명.** $u$가 해라는 것은 [[spherical-means-of-a-wave|파동의 구면 평균]]의 (4)의 (iii)이다. 그런 $G$, $\alpha$, $F$, $H$가 있으면 $r^\alpha(r^2 + 2c^2t^2) = F(r + ct) + H(r - ct)$는 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (1)에 의해 $G$에서 줄의 파동방정식의 해이다. 이것은 (4)의 (iii)의 나머지 부분에 어긋난다.
:::

## 예시와 반례

:::example[터진 풍선의 소리]
$c = 1$이고 (4)의 $g$라 합시다. $r = 5$인 곳에 서 있으면 $r + t > 1$이므로 둘째 항은 $t \ge 0$에서 $0$이고
$$
u = \frac{1}{80}\bigl(1 - (5 - t)^2\bigr)_+^4
$$
입니다. $t \le 4$에는 아무것도 들리지 않고, $4 < t < 6$에 한 번 부풀었다 가라앉는 소리가 지나가고, $t \ge 6$에는 다시 조용합니다. 가장 큰 값은 $t = 5$일 때의 $\frac{1}{80}$입니다. $r = 10$에서는 $t = 10$일 때의 $\frac{1}{160}$입니다. 거리가 두 배이면 소리는 꼭 반이 되고, 지나가는 데 걸리는 시간은 같습니다.
:::

:::example[구면 정상파]
(2)에 $\varphi(s) = \sin s$, $\gamma = 0$을 넣으면 $\frac12(\sin(r + ct) + \sin(r - ct)) = \sin r\cos ct$이므로 $u = \frac{\sin r}{r}\cos ct$이고 $u(0, t) = \cos ct$입니다. 나가는 파동 $\frac{\sin(r - ct)}{2r}$와 들어오는 파동 $\frac{\sin(r + ct)}{2r}$는 저마다 원점에서 한없이 커지는 시각이 있지만, 합은 원점에서도 매끄럽습니다. $F(s) = H(s) = \frac12\sin s$이므로 (3)의 조건 $H(-s) = -F(s)$가 맞습니다.
:::

:::counterexample[원점을 뺀 곳의 해를 전체 공간의 해로 볼 때]
$c = 1$이고 $u(x, t) = \frac{1}{\lVert x \rVert}\cos(\lVert x \rVert - t)$라 합시다. (1)에 의해 $x \ne 0$인 모든 곳에서 파동방정식의 해입니다. 그러나 $t = 0$에서 $x \to 0$이면 값이 한없이 커지므로 $\mathbb{R}^3 \times \mathbb{R}$의 연속함수로 넓힐 수 없습니다. 이것은 원점에서 쉬지 않고 떨리는 작은 물체가 내는 소리의 식입니다.
:::

:::counterexample[홀함수가 아닌 것을 달랑베르 식에 넣을 때]
$f(x) = \lVert x \rVert$이면 $\varphi(s) = s \cdot s = s^2$으로 두고 싶지만, 이것은 홀함수가 아닙니다. 그대로 (2)의 식에 넣으면 $g = 0$일 때
$$
\frac{(r + ct)^2 + (r - ct)^2}{2r} = r + \frac{c^2t^2}{r}
$$
이 되어 $t \ne 0$이면 원점에서 한없이 커집니다. 홀함수로 고친 $\varphi(s) = s|s|$는 두 번 미분가능하지도 않습니다. 실제로 $f$는 원점에서 미분가능하지 않으므로 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (6)에 의해 $f$를 초깃값으로 갖는 해가 없습니다.
:::

## 확인 질문

:::check[$f(x) = e^{-\lVert x \rVert^2}$, $g = 0$일 때 원점의 값 $u(0, t)$는 무엇입니까? 음수가 되는 때가 있습니까?]
$\hat{f}(s) = e^{-s^2}$이므로 $u(0, t) = e^{-c^2t^2} + ct \cdot (-2ct)e^{-c^2t^2} = (1 - 2c^2t^2)e^{-c^2t^2}$입니다. $c|t| > \frac{1}{\sqrt2}$이면 음수입니다. 초깃값이 모두 양수여도 해는 음수가 될 수 있습니다.
:::

:::check[바깥쪽 $\lVert x \rVert > 1$에서만 방정식이 성립하면 나가는 구면파 $H(\lVert x \rVert - ct)/\lVert x \rVert$는 해입니까?]
$H$가 두 번 연속미분가능하면 해입니다. (1)을 $a = 1$, $b = \infty$로 쓰면 됩니다. (3)의 조건은 원점까지 이어질 것을 요구할 때에만 나옵니다.
:::
