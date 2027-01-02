---
title: 구면 평균의 방법
title_en: The Method of Spherical Means
aliases: [구면 평균법, 파동방정식을 구면 평균으로 푸는 법, method of spherical means]
kind: method
field: partial-differential-equations
msc: ["35L05", "35C05", "35C15"]
level: grad
summary: 공간 전체의 3차원 파동방정식을 푸는 절차를 적는다. 한 점 둘레의 구면마다 자료를 평균하고 반지름을 곱해 줄의 방정식으로 바꾼 뒤 달랑베르 공식을 쓴다. 평균이 바로 계산되는 자료의 표와 함께, 언제 쓸 수 없는지도 적는다.
requires: [kirchhoff-formula-for-the-wave-equation, spherical-means-of-a-wave, radial-waves, wave-equation-in-several-dimensions, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, dalembert-formula, harmonic-function-in-rn, change-of-variables, standard-inner-product, norm-in-inner-product-space]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Higher Odd Dimensional Spaces 절, n = 3 의 직접 증명, wave_equ_Rn.tex:873–960; 평균에서 해를 얻는 방법에 대한 메모는 668–679"
    checked: original
    note: "절차의 1–4단계는 출처의 계산 순서이다. 출처는 이 계산을 일반 공식의 증명으로 적는다. 668–679행은 평균의 방정식을 먼저 풀고 r 를 0 으로 보내면 해를 얻는다고 적는데, 1단계와 4단계의 생각이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $c$는 양의 실수이다. $\mathbb{R}^3 \times \mathbb{R}$에서 $\partial_t\partial_tu = c^2\operatorname{lap} u$이고 초깃값이 $f$, $g$인 [[wave-equation-in-several-dimensions|해]] $u$를 찾는다. $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$는 그 [[norm-in-inner-product-space|노름]]이다.

**쓸 수 있는 때.** 공간이 $\mathbb{R}^3$ 전체이고 계수가 상수이며, $f$는 세 번, $g$는 두 번 연속미분가능하고, $f$와 $g$의 구면 평균을 계산할 수 있을 때이다.

**절차.**

- 1단계. 점 $x$를 고정하고, 실수 $r$의 함수로 $M_f(r) = \mathsf{m}(f(x + r\omega))$와 $M_g(r) = \mathsf{m}(g(x + r\omega))$를 구한다.
- 2단계. $r$를 곱해 $\varphi(r) = rM_f(r)$, $\gamma(r) = rM_g(r)$로 둔다. 둘 다 홀함수이다.
- 3단계. 줄의 방정식을 [[dalembert-formula|달랑베르 공식]]으로 푼다.
  $$
  \begin{aligned}
  N(r, t) &= \frac{\varphi(r + ct) + \varphi(r - ct)}{2} \\
  &\quad + \frac{1}{2c}\int_{r-ct}^{r+ct} \gamma(s)\,ds
  \end{aligned}
  $$
- 4단계. $u(x, t) = \partial_rN(0, t)$를 읽는다. 곧
  $$
  u(x, t) = \varphi'(ct) + \frac{1}{c}\,\gamma(ct)
  $$
  이다.
- 5단계. 얻은 식을 방정식과 초깃값에 넣어 확인한다.

**쓸 수 없는 때.** 공간이 $\mathbb{R}^3$의 일부이고 경계 조건이 있으면 경계에 닿는 구면의 평균이 정해지지 않는다. 전파 속도가 자리에 따라 변하면 $M$이 $r$와 $t$만의 방정식을 만족한다는 것을 쓸 수 없다. 공간이 두 차원이면 2단계에서 얻은 함수가 일반으로는 줄의 방정식을 만족하지 않는다.

다음이 성립한다.

1. (**평균의 표**) $r$는 실수이다.
   - (i) $a \in \mathbb{R}^3$, $b \in \mathbb{R}$이고 $\varphi(y) = \langle a, y \rangle + b$이면 $\mathsf{m}(\varphi(x + r\omega)) = \varphi(x)$이다. 더 일반으로 $\varphi$가 $\mathbb{R}^3$ 위의 [[harmonic-function-in-rn|조화함수]]이면 같은 식이 성립한다.
   - (ii) $\mathsf{m}\bigl((x_i + r\omega_i)^2\bigr) = x_i^2 + \frac13r^2$이고, $i \ne j$이면 $\mathsf{m}\bigl((x_i + r\omega_i)(x_j + r\omega_j)\bigr) = x_ix_j$이다. 따라서 $\mathsf{m}(\lVert x + r\omega \rVert^2) = \lVert x \rVert^2 + r^2$이다.
   - (iii) $0 \ne \xi \in \mathbb{R}^3$, $k = \lVert \xi \rVert$이고 $r \ne 0$이면
     $$
     \begin{aligned}
     &\mathsf{m}\bigl(\cos\langle \xi, x + r\omega \rangle\bigr) \\
     &\quad = \cos\langle \xi, x \rangle\,\frac{\sin(kr)}{kr}
     \end{aligned}
     $$
     이고, $\cos\langle \xi, \cdot \rangle$를 $\sin\langle \xi, \cdot \rangle$로 바꾸어도 같다.
   - (iv) $\hat{\varphi} : [0, \infty) \to \mathbb{R}$가 연속이고 $d = \lVert x \rVert > 0$, $r > 0$이면
     $$
     \begin{aligned}
     &\mathsf{m}\bigl(\hat{\varphi}(\lVert x + r\omega \rVert)\bigr) \\
     &\quad = \frac{1}{2dr}\int_{|d - r|}^{d + r} s\,\hat{\varphi}(s)\,ds
     \end{aligned}
     $$
     이다. $d = 0$이면 평균은 $\hat{\varphi}(r)$이다.
2. (**답**) 위의 조건에서 4단계의 식은 초깃값이 $f$, $g$인 하나뿐인 해이다.
3. (**고른 진동**) $f(x) = \alpha\cos\langle \xi, x \rangle$, $g(x) = \beta\cos\langle \xi, x \rangle$이고 $\alpha, \beta \in \mathbb{R}$, $k = \lVert \xi \rVert > 0$이면 해는
   $$
   \begin{aligned}
   &u(x, t) = \cos\langle \xi, x \rangle \\
   &\quad \cdot \Bigl(\alpha\cos(kct) + \beta\,\frac{\sin(kct)}{kc}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
The space dimension is $3$ and $c$ is a positive real number. We look for the solution $u$ on $\mathbb{R}^3 \times \mathbb{R}$ of $\partial_t\partial_tu = c^2\operatorname{lap} u$ with initial data $f$, $g$; $\mathsf{m}$ is the mean over the unit sphere.

**When it applies.** The space is all of $\mathbb{R}^3$, the coefficients are constant, $f$ is three times and $g$ twice continuously differentiable, and the spherical means of $f$ and $g$ can be computed.

**Procedure.**

- Step 1. Fix $x$ and compute $M_f(r) = \mathsf{m}(f(x + r\omega))$ and $M_g(r) = \mathsf{m}(g(x + r\omega))$ as functions of the real number $r$.
- Step 2. Multiply by $r$: $\varphi(r) = rM_f(r)$, $\gamma(r) = rM_g(r)$. Both are odd.
- Step 3. Solve the equation of the string by d'Alembert's formula: $N(r, t) = \frac{\varphi(r + ct) + \varphi(r - ct)}{2} + \frac{1}{2c}\int_{r-ct}^{r+ct} \gamma(s)\,ds$.
- Step 4. Read off $u(x, t) = \partial_rN(0, t)$, that is, $u(x, t) = \varphi'(ct) + \frac{1}{c}\,\gamma(ct)$.
- Step 5. Check the result in the equation and the initial conditions.

**When it does not apply.** If the space is a part of $\mathbb{R}^3$ with a boundary condition, means over spheres reaching the boundary are not defined. If the propagation speed varies with position, one cannot use that $M$ satisfies an equation in $r$ and $t$ only. In two space dimensions the function obtained in step 2 does not in general satisfy the equation of the string.

1. (**Table of means**) Let $r$ be real.
   - (i) If $\varphi(y) = \langle a, y \rangle + b$ with $a \in \mathbb{R}^3$, $b \in \mathbb{R}$, then $\mathsf{m}(\varphi(x + r\omega)) = \varphi(x)$. More generally this holds for every harmonic function $\varphi$ on $\mathbb{R}^3$.
   - (ii) $\mathsf{m}((x_i + r\omega_i)^2) = x_i^2 + \frac13r^2$, and $\mathsf{m}((x_i + r\omega_i)(x_j + r\omega_j)) = x_ix_j$ for $i \ne j$. Hence $\mathsf{m}(\lVert x + r\omega \rVert^2) = \lVert x \rVert^2 + r^2$.
   - (iii) If $0 \ne \xi \in \mathbb{R}^3$, $k = \lVert \xi \rVert$ and $r \ne 0$, then $\mathsf{m}(\cos\langle \xi, x + r\omega \rangle) = \cos\langle \xi, x \rangle\,\frac{\sin(kr)}{kr}$, and the same holds with $\sin\langle \xi, \cdot \rangle$ in place of $\cos\langle \xi, \cdot \rangle$.
   - (iv) If $\hat{\varphi} : [0, \infty) \to \mathbb{R}$ is continuous, $d = \lVert x \rVert > 0$ and $r > 0$, then $\mathsf{m}(\hat{\varphi}(\lVert x + r\omega \rVert)) = \frac{1}{2dr}\int_{|d - r|}^{d + r} s\,\hat{\varphi}(s)\,ds$. For $d = 0$ the mean is $\hat{\varphi}(r)$.
2. (**The answer**) Under the above conditions the formula of step 4 is the unique solution with initial data $f$, $g$.
3. (**Uniform oscillation**) If $f(x) = \alpha\cos\langle \xi, x \rangle$, $g(x) = \beta\cos\langle \xi, x \rangle$ with $\alpha, \beta \in \mathbb{R}$ and $k = \lVert \xi \rVert > 0$, the solution is $u(x, t) = \cos\langle \xi, x \rangle\bigl(\alpha\cos(kct) + \beta\,\frac{\sin(kct)}{kc}\bigr)$.
:::

## 직관

세 변수의 방정식을 한 번에 풀지 않고, 답을 알고 싶은 점 하나를 정한 뒤 그 점에서 본 세상만 생각합니다. 방향을 모두 평균하면 거리 $r$만 남고, $r$를 곱하면 이미 답을 아는 줄의 방정식이 됩니다. 줄의 방정식을 푼 다음에는 $r = 0$에서의 기울기 하나만 읽으면 됩니다.

절차 가운데 실제로 손이 가는 곳은 1단계뿐입니다. 2–4단계는 언제나 같은 계산이므로 4단계의 식을 바로 써도 됩니다. 그래서 이 방법이 잘 듣는지는 구면 평균이 쉽게 계산되는지에 달려 있습니다. 다항식은 $\omega_i$의 거듭제곱의 평균으로, 한 방향으로만 변하는 함수는 그 방향의 적분 하나로, 거리만의 함수는 거리의 적분 하나로 계산됩니다.

5단계는 형식이 아닙니다. 계수를 하나 틀리면 방정식이나 초깃값 가운데 하나가 어긋나므로, 몇 줄의 미분으로 계산 실수를 거의 다 잡을 수 있습니다.

## 왜 올바른가

**(1) 평균의 표.** (i)은 구면 평균의 값이 중심의 값이라는 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)의 (i)입니다. 일차식은 라플라시안이 $0$이므로 조화함수이고, $r < 0$일 때는 평균이 $r$의 짝함수라는 것을 씁니다.

(ii)는 곱을 펼쳐 얻습니다. $\mathsf{m}(\omega_i) = 0$, $i \ne j$이면 $\mathsf{m}(\omega_i\omega_j) = 0$, $\mathsf{m}(\omega_i^2) = \frac13$이기 때문입니다([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)).

(iii) $e = \xi/k$로 두면 $\langle \xi, x + r\omega \rangle = \langle \xi, x \rangle + kr\langle \omega, e \rangle$입니다. 평균의 (7)을 $n = 3$, $c_3 = \frac12$로 쓰면
$$
\begin{aligned}
&\mathsf{m}\bigl(\cos\langle \xi, x + r\omega \rangle\bigr) \\
&\ = \frac12\int_{-1}^{1} \cos\bigl(\langle \xi, x \rangle + krs\bigr)\,ds
\end{aligned}
$$
입니다. 코사인의 덧셈정리로 나누면 $\sin(krs)$가 든 항은 $s$의 홀함수이므로 적분이 $0$이고, $\frac12\int_{-1}^1 \cos(krs)\,ds = \frac{\sin(kr)}{kr}$입니다. 사인도 같습니다.

(iv) $e = x/d$로 두면 $\lVert x + r\omega \rVert^2 = d^2 + r^2 + 2dr\langle \omega, e \rangle$입니다. 평균의 (7)에 의해 평균은
$$
\frac12\int_{-1}^{1} \hat{\varphi}\bigl(\sqrt{d^2 + r^2 + 2drs}\bigr)\,ds
$$
입니다. $\sigma^2 = d^2 + r^2 + 2drs$로 [[change-of-variables|치환]]하면, 곧 $s = (\sigma^2 - d^2 - r^2)/(2dr)$를 넣으면 $ds = \frac{\sigma}{dr}\,d\sigma$이고 $\sigma$는 $|d - r|$에서 $d + r$까지 움직입니다. $d = 0$이면 $\lVert r\omega \rVert = r$이므로 바로 나옵니다.

**(2) 절차의 답.** 해가 있으면 [[spherical-means-of-a-wave|파동의 구면 평균]]의 (3)에 의해 $N$은 줄의 방정식의 해이고 $u(x, t) = \partial_rN(0, t)$입니다. 거꾸로 4단계의 식이 정말 해라는 것은 따로 확인해야 합니다. $\varphi'(ct) = M_f(ct) + ct\,M_f'(ct)$는 $t\,M_f(ct)$를 $t$로 미분한 것이고 $\frac1c\gamma(ct) = t\,M_g(ct)$이므로, 4단계의 식은 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (1)의 식입니다. 그 항목이 이것이 해이고 하나뿐이라는 것을 증명합니다.

**(3) 고른 진동.** (1)의 (iii)에서 $\varphi(r) = \frac{\alpha}{k}\cos\langle \xi, x \rangle\sin(kr)$이고 $\gamma(r) = \frac{\beta}{k}\cos\langle \xi, x \rangle\sin(kr)$입니다. 4단계의 식에 넣습니다.

**쓸 수 없는 때의 까닭.** 구면 평균은 구면이 모두 영역 안에 있을 때에만 정해집니다. 그래서 경계에서 $c|t|$보다 가까운 점의 값은 이 방법으로 나오지 않습니다. 전파 속도가 $\kappa(x)$이면 $\partial_t\partial_tu$의 평균은 $\kappa^2\operatorname{lap} u$의 평균이 되고, 이것은 $M$의 미분으로 적히지 않습니다. 두 차원에서 반지름의 거듭제곱을 곱해도 줄의 방정식이 되지 않는 예는 파동의 구면 평균의 (4)의 (iii)에 있습니다.

## 예시와 반례

:::example[다항식 자료]
$f(x) = x_1^2$, $g(x) = x_2$입니다.

- 1단계. $M_f(r) = x_1^2 + \frac13r^2$, $M_g(r) = x_2$입니다.
- 2단계. $\varphi(r) = x_1^2r + \frac13r^3$, $\gamma(r) = x_2r$입니다.
- 3단계. $(r + ct)^3 + (r - ct)^3 = 2r^3 + 6rc^2t^2$이고 $\int_{r-ct}^{r+ct} s\,ds = 2rct$이므로
  $$
  \begin{aligned}
  N(r, t) &= x_1^2r + \tfrac13r^3 + c^2t^2r \\
  &\quad + x_2\,rt
  \end{aligned}
  $$
  입니다.
- 4단계. $r$의 계수를 읽으면 $u(x, t) = x_1^2 + c^2t^2 + t\,x_2$입니다.
- 5단계. $\partial_t\partial_tu = 2c^2$, $\operatorname{lap} u = 2$이므로 방정식이 맞습니다. $u(x, 0) = x_1^2$, $\partial_tu(x, 0) = x_2$입니다.

같은 방법으로 $f(x) = \lVert x \rVert^2$, $g = 0$이면 $\varphi(r) = \lVert x \rVert^2r + r^3$이고 $u(x, t) = \lVert x \rVert^2 + 3c^2t^2$입니다.
:::

:::example[가우스 꼴의 처음 속도]
$f = 0$, $g(x) = e^{-\lVert x \rVert^2}$이고 $d = \lVert x \rVert > 0$, $t > 0$이라 합시다.

- 1단계. (1)의 (iv)에서 $-\frac12e^{-s^2}$의 도함수가 $se^{-s^2}$이므로 $r > 0$에서
  $$
  M_g(r) = \frac{e^{-(d - r)^2} - e^{-(d + r)^2}}{4dr}
  $$
  입니다.
- 2단계. $\gamma(r) = \frac{1}{4d}\bigl(e^{-(d - r)^2} - e^{-(d + r)^2}\bigr)$입니다.
- 3–4단계. $u(x, t) = \frac1c\gamma(ct)$이므로
  $$
  u(x, t) = \frac{e^{-(d - ct)^2} - e^{-(d + ct)^2}}{4cd}
  $$
  입니다. $x = 0$에서는 $M_g(r) = e^{-r^2}$이므로 $u(0, t) = te^{-c^2t^2}$입니다.
- 5단계. $d \cdot u$는 $d - ct$의 함수와 $d + ct$의 함수의 합이므로 [[radial-waves|3차원의 구면파]]의 (1)에 의해 $x \ne 0$에서 방정식이 맞습니다. $t = 0$에서 값은 $0$이고, 시각 미분은 $\frac{1}{4cd} \cdot 4cd\,e^{-d^2} = e^{-d^2}$입니다.

$d$가 크면 $u$는 $ct = d$ 둘레에서만 눈에 띄는 높이 약 $\frac{1}{4cd}$의 펄스입니다.
:::

:::counterexample[벽이 있는 공간]
반공간 $x_3 > 0$에서 $f = 0$, $g = 1$이고 벽 $x_3 = 0$에서 $u = 0$이어야 한다고 합시다. 벽을 잊고 절차를 쓰면 $M_g = 1$이고 $u = t$입니다. 방정식과 처음 조건은 맞지만 벽에서 $u = t \ne 0$입니다. 5단계에서 경계 조건까지 확인하지 않으면 이 잘못을 보지 못합니다.
:::

## 확인 질문

:::check[$f = 0$, $g(x) = x_1x_2$이면 해는 무엇입니까?]
$x_1x_2$는 조화함수이므로 (1)의 (i)에서 $M_g(r) = x_1x_2$이고 $u(x, t) = t\,x_1x_2$입니다.
:::

:::check[$f(x) = \cos x_1$, $g = 0$의 해는 무엇이고, 어떤 두 파동의 합입니까?]
(3)에서 $\xi = e_1$, $k = 1$이므로 $u = \cos x_1\cos ct$입니다. $\frac12\cos(x_1 - ct) + \frac12\cos(x_1 + ct)$이므로 서로 반대로 가는 두 평면파의 합입니다. 자료가 $x_1$만의 함수이므로 한 차원의 달랑베르 공식과 같은 답입니다.
:::
