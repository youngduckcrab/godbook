---
title: 내려오는 방법
title_en: The Method of Descent
aliases: [차원을 내리는 방법, 아다마르의 내려오는 방법, method of descent, Hadamard's method of descent]
kind: method
field: partial-differential-equations
msc: ["35L05", "35C05", "35C15"]
level: grad
summary: 공간의 차원이 높은 파동방정식의 공식에 몇 개의 변수에 따르지 않는 자료를 넣어 낮은 차원의 공식을 얻는 절차를 적는다. 해도 그 변수에 따르지 않는다는 것을 유일성으로 보이고, 같은 생각으로 클라인–고르돈 방정식을 한 차원 높은 파동방정식으로 바꾼다.
requires: [kirchhoff-formula-for-the-wave-equation, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, spherical-mean-in-rn, dalembert-formula, rn-identifications-and-concatenation, rules-for-k-times-continuously-differentiable-maps, change-of-variables, fundamental-theorem-of-calculus-second-form, volume-of-the-n-ball, open-ball, interval, exponential-function]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Even Dimensional Space 절, wave_equ_Rn.tex:962–1050"
    checked: original
    note: "출처는 홀수 차원의 공식에서 짝수 차원의 공식을 얻는 데 이 방법을 쓴다. 절차는 그 증명의 순서이고, 구면 위의 적분을 낮은 차원의 공 위의 적분으로 고치는 계산(1008–1039행)이 (4)에 해당한다. (1)의 외력이 있는 꼴, (2)의 달랑베르 공식, (3)의 클라인–고르돈 방정식은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$과 $k$는 자연수이고 $c$는 양의 실수이며, $I$는 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]]이다. 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것, $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이고, $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 것, $x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이다. $\mathbb{R}^n$의 함수 $\varphi$에 대하여 $\varphi^{\uparrow}(x \frown y) = \varphi(x)$로 정한 $\mathbb{R}^{n+k}$의 함수 $\varphi^{\uparrow}$를 $\varphi$를 **올린 함수**라 하자.

**쓸 수 있는 때.** 공간이 $\mathbb{R}^n$이고, 공간이 $\mathbb{R}^{n+k}$인 같은 방정식의 초깃값 문제의 공식을 알고 있을 때이다.

**절차.**

- 1단계. 자료 $f$, $g$를 $\mathbb{R}^{n+k}$의 함수 $f^{\uparrow}$, $g^{\uparrow}$로 올린다. 공식이 요구하는 만큼 매끄러운지 확인한다.
- 2단계. 높은 차원의 공식으로 해 $U$를 적는다.
- 3단계. $U$는 (1)에 의해 올린 변수에 따르지 않는다. $u(x, t) = U(x \frown 0, t)$로 둔다.
- 4단계. 높은 차원의 구면 위의 평균을 (4)로 낮은 차원의 공 위의 적분으로 고쳐 쓴다.
- 5단계. 얻은 식을 간단한 자료로 확인한다.

**쓸 수 없는 때.** 거꾸로 낮은 차원의 공식에서 높은 차원의 공식을 얻을 수는 없다. 올린 자료는 영함수가 아니면 어떤 공 밖에서도 모두 $0$이 되지는 않으므로, 자료가 공 밖에서 $0$이라는 가정을 쓰는 높은 차원의 정리는 올린 자료에 그대로 쓸 수 없다.

다음이 성립한다.

1. (**해도 올린 함수이다**) $f, g : \mathbb{R}^n \to \mathbb{R}$와 $h : \mathbb{R}^n \times I^\circ \to \mathbb{R}$가 함수라 하자. $U$가 $\mathbb{R}^{n+k} \times I$에서 초깃값이 $f^{\uparrow}$, $g^{\uparrow}$이고 외력의 $(x \frown y, t)$에서의 값이 $h(x, t)$인 비동차 파동방정식의 해이면, 모든 $x$, $y$, $t$에서 $U(x \frown y, t) = U(x \frown 0, t)$이고, $u(x, t) = U(x \frown 0, t)$는 $\mathbb{R}^n \times I$에서 초깃값이 $f$, $g$이고 외력이 $h$인 해이다.
2. (**셋에서 하나로**) $f : \mathbb{R} \to \mathbb{R}$가 세 번, $g : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하면, $n = 1$, $k = 2$로 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]에서 내려온 해는 [[dalembert-formula|달랑베르 식]]
   $$
   \begin{aligned}
   u(x, t) &= \frac{f(x + ct) + f(x - ct)}{2} \\
   &\quad + \frac{1}{2c}\int_{x-ct}^{x+ct} g(s)\,ds
   \end{aligned}
   $$
   이다.
3. (**클라인–고르돈 방정식**) $m$은 실수, $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 열린집합, $v : \Omega \times I \to \mathbb{R}$는 함수이고, $\Omega' = \{x \frown y : x \in \Omega,\ y \in \mathbb{R}\}$라 하자. $v$가 $\partial_t\partial_tv = c^2\operatorname{lap} v + qv$($q$는 실수)의 해라는 것은 외력이 $qv$인 방정식의 해라는 뜻이다.
   - (i) $v$가 $\Omega \times I$에서
     $$
     \partial_t\partial_tv = c^2\operatorname{lap} v - m^2v
     $$
     의 해인 것은 정확히, $V(x \frown y, t) = \cos\bigl(\frac{m}{c}y\bigr)v(x, t)$가 $\Omega' \times I$에서 파동방정식의 해일 때이다. 이 방정식을 **클라인–고르돈 방정식**(Klein–Gordon equation)이라 한다.
   - (ii) $v$가 $\Omega \times I$에서 $\partial_t\partial_tv = c^2\operatorname{lap} v + m^2v$의 해인 것은 정확히, $V(x \frown y, t) = e^{my/c}\,v(x, t)$가 $\Omega' \times I$에서 파동방정식의 해일 때이다.
4. (**구면에서 공으로**) $\varphi : \mathbb{R}^n \to \mathbb{R}$가 연속이고 $k = 1$이며 $D$가 $\mathbb{R}^n$의 [[open-ball|열린 공]] $B(0, 1)$이면, 모든 $x \in \mathbb{R}^n$과 실수 $y$, $r$에서
   $$
   \begin{aligned}
   &\mathsf{m}\bigl(\varphi^{\uparrow}(x \frown y + r\omega)\bigr) \\
   &\ = \tfrac{2}{(n+1)\kappa_{n+1}}\int_D \tfrac{\varphi(x + rz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz
   \end{aligned}
   $$
   이다. 왼쪽은 $\omega \in \mathbb{S}^n$에 대한 평균이다. 적분 앞의 상수는 $n = 1$일 때 $\frac{1}{\pi}$, $n = 2$일 때 $\frac{1}{2\pi}$이다.
:::

:::english
Let $n$ and $k$ be natural numbers, $c$ a positive real number and $I$ an interval with at least two points containing $0$. Solutions and initial data are those of the entry on the wave equation in several dimensions, $\mathsf{m}$ is the mean over the unit sphere, $\kappa_n$ is the volume of the unit ball and $x \frown y$ the concatenated vector. For a function $\varphi$ on $\mathbb{R}^n$ let $\varphi^{\uparrow}(x \frown y) = \varphi(x)$ be the **lifted function** on $\mathbb{R}^{n+k}$.

**When it applies.** The space is $\mathbb{R}^n$ and a formula is known for the initial value problem of the same equation in $\mathbb{R}^{n+k}$.

**Procedure.**

- Step 1. Lift the data $f$, $g$ to functions $f^{\uparrow}$, $g^{\uparrow}$ on $\mathbb{R}^{n+k}$. Check that they are as smooth as the formula requires.
- Step 2. Write down the solution $U$ by the formula in the higher dimension.
- Step 3. By (1), $U$ does not depend on the added variables. Put $u(x, t) = U(x \frown 0, t)$.
- Step 4. Use (4) to rewrite means over the sphere of the higher dimension as integrals over the ball of the lower dimension.
- Step 5. Check the result on simple data.

**When it does not apply.** One cannot go the other way, from a formula in a lower dimension to one in a higher dimension. Unless it is zero, a lifted function does not vanish outside any ball, so theorems in the higher dimension which assume data vanishing outside a ball cannot be applied directly to lifted data.

1. (**The solution is lifted too**) Let $f, g : \mathbb{R}^n \to \mathbb{R}$ and $h : \mathbb{R}^n \times I^\circ \to \mathbb{R}$ be functions. If $U$ is a solution on $\mathbb{R}^{n+k} \times I$ of the inhomogeneous wave equation with initial data $f^{\uparrow}$, $g^{\uparrow}$ and with forcing term of value $h(x, t)$ at $(x \frown y, t)$, then $U(x \frown y, t) = U(x \frown 0, t)$ for all $x$, $y$, $t$, and $u(x, t) = U(x \frown 0, t)$ is a solution on $\mathbb{R}^n \times I$ with initial data $f$, $g$ and forcing term $h$.
2. (**From three to one**) If $f : \mathbb{R} \to \mathbb{R}$ is three times and $g : \mathbb{R} \to \mathbb{R}$ twice continuously differentiable, then the solution obtained by descent from Kirchhoff's formula with $n = 1$, $k = 2$ is d'Alembert's expression $u(x, t) = \frac{f(x + ct) + f(x - ct)}{2} + \frac{1}{2c}\int_{x-ct}^{x+ct} g(s)\,ds$.
3. (**Klein–Gordon equation**) Let $m$ be real, $\Omega$ a non-empty open set in $\mathbb{R}^n$, $v : \Omega \times I \to \mathbb{R}$ a function and $\Omega' = \{x \frown y : x \in \Omega,\ y \in \mathbb{R}\}$. A solution of $\partial_t\partial_tv = c^2\operatorname{lap} v + qv$ ($q$ real) means a solution of the equation with forcing term $qv$.
   - (i) $v$ is a solution of $\partial_t\partial_tv = c^2\operatorname{lap} v - m^2v$ on $\Omega \times I$ exactly when $V(x \frown y, t) = \cos\bigl(\frac{m}{c}y\bigr)v(x, t)$ is a solution of the wave equation on $\Omega' \times I$. This equation is the **Klein–Gordon equation**.
   - (ii) $v$ is a solution of $\partial_t\partial_tv = c^2\operatorname{lap} v + m^2v$ on $\Omega \times I$ exactly when $V(x \frown y, t) = e^{my/c}\,v(x, t)$ is a solution of the wave equation on $\Omega' \times I$.
4. (**From the sphere to the ball**) If $\varphi : \mathbb{R}^n \to \mathbb{R}$ is continuous, $k = 1$ and $D$ is the open ball $B(0, 1)$ in $\mathbb{R}^n$, then for all $x \in \mathbb{R}^n$ and real $y$, $r$, $\mathsf{m}(\varphi^{\uparrow}(x \frown y + r\omega)) = \frac{2}{(n+1)\kappa_{n+1}}\int_D \frac{\varphi(x + rz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz$, where the left side is the mean over $\omega \in \mathbb{S}^n$. The constant in front of the integral is $\frac{1}{\pi}$ for $n = 1$ and $\frac{1}{2\pi}$ for $n = 2$.
:::

## 직관

평면 위의 파동은 공간 속의 파동 가운데 위아래로는 변하지 않는 것과 같습니다. 연못의 한 점에 돌을 던지는 대신, 공간에 끝없이 긴 수직 막대를 세워 놓고 한꺼번에 두드린다고 생각하면 됩니다. 어느 높이에서 보아도 똑같으므로 파동도 높이에 따르지 않고, 그 단면이 평면 위의 파동입니다. 그래서 공간의 공식을 알면 평면의 공식은 새로 풀지 않아도 나옵니다.

이 그림은 낮은 차원의 파동이 왜 늦게까지 남는지도 알려 줍니다. 막대의 먼 곳에서 난 소리는 비스듬히 오느라 늦게 닿습니다. 막대에 끝이 없으니 늦게 오는 소리에도 끝이 없습니다.

(3)은 같은 생각의 변주입니다. 올린 변수에 전혀 따르지 않는 대신 정해진 모양 $\cos(my/c)$로 따르게 하면, 그 방향의 이계도함수가 $-\frac{m^2}{c^2}$배를 내놓으면서 방정식에 $-m^2v$가 생깁니다.

영어의 descent 는 내려온다는 뜻입니다. 기울기를 따라 함숫값을 줄여 가는 하강법과는 이름만 비슷합니다.

## 왜 올바른가

**(1) 3단계의 까닭.** $a \in \mathbb{R}^k$를 잡고 $U_a(x \frown y, t) = U(x \frown (y + a), t)$로 둡니다. [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (1)의 (ii)와 (v)에 의해 $U_a$도 해입니다. 외력도 초깃값도 $y$에 따르지 않으므로 $U_a$의 외력과 초깃값은 $U$의 것과 같습니다. [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)에 의해 $U_a = U$입니다. $y = 0$을 넣으면 $U(x \frown a, t) = U(x \frown 0, t)$이고 $a$는 아무 벡터입니다. 곧 $U(x \frown y, t) = u(x, t)$이므로 여러 차원의 파동방정식의 (2)에 의해 $u$는 $\mathbb{R}^n \times I^\circ$에서 해입니다. $u$와 그 일계 편도함수가 $\mathbb{R}^n \times I$까지 연속으로 이어지는 것은 $U$의 것을 $y = 0$으로 제한하면 나오고, $t = 0$으로 두면 초깃값도 맞습니다. 유일성을 쓸 때 해의 크기에 아무 조건이 없다는 것이 중요합니다. 올린 자료는 대개 멀리서 작아지지 않기 때문입니다.

**(4) 4단계의 까닭.** $\omega = z \frown s \in \mathbb{S}^n$이면 $\varphi^{\uparrow}(x \frown y + r\omega) = \varphi(x + rz)$이고, 이것은 $z$만의 연속함수입니다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (6)을 그 항목의 $n$에 $n + 1$을 넣어 쓰면 적은 식입니다. $\kappa_2 = \pi$, $\kappa_3 = \frac43\pi$이므로 상수는 $n = 1$에서 $\frac{2}{2\pi}$, $n = 2$에서 $\frac{2}{4\pi}$입니다.

**(2) 셋에서 하나로.** 올린 함수 $f^{\uparrow}$, $g^{\uparrow}$는 $f$, $g$만큼 매끄럽습니다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (5)). 연속함수 $\varphi : \mathbb{R} \to \mathbb{R}$와 $X = x \frown 0 \in \mathbb{R}^3$에 대하여 $\varphi^{\uparrow}(X + ct\omega) = \varphi(x + ct\omega_1)$이므로, 평균의 (7)을 $n = 3$, $c_3 = \frac12$로 쓰면 $t \ne 0$에서
$$
\begin{aligned}
&t\,\mathsf{m}\bigl(\varphi^{\uparrow}(X + ct\omega)\bigr) \\
&\ = \frac{t}{2}\int_{-1}^{1} \varphi(x + cts)\,ds \\
&\ = \frac{1}{2c}\int_{x-ct}^{x+ct} \varphi(s)\,ds
\end{aligned}
$$
입니다. 둘째 등호는 [[change-of-variables|치환]]이고, $t = 0$이면 양쪽이 $0$입니다. $\varphi = g$로 두면 $g$의 몫이 나옵니다. $\varphi = f$로 두고 $t$로 미분하면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\frac{1}{2c}\bigl(cf(x + ct) + cf(x - ct)\bigr)$입니다.

**(3) 클라인–고르돈 방정식.** $\psi(y)$가 $\cos(my/c)$이거나 $e^{my/c}$이면 $\psi'' = \mp\frac{m^2}{c^2}\psi$입니다(앞이 코사인입니다). $V = \psi(y)v(x, t)$로 두고 $\Omega' \times I^\circ$에서 계산하면
$$
\begin{aligned}
&\partial_t\partial_tV - c^2\operatorname{lap} V \\
&\ = \psi(y)\bigl(\partial_t\partial_tv - c^2\operatorname{lap} v \pm m^2v\bigr)
\end{aligned}
$$
입니다. $v$가 해이면 오른쪽이 $0$입니다. 거꾸로 $V$가 해이면 $y = 0$으로 제한한 $v$는 두 번 연속미분가능하고, $\psi(0) = 1$이므로 $y = 0$에서 괄호가 $0$입니다. 끝 시각까지 연속으로 이어진다는 조건도 $\psi$를 곱하거나 $y = 0$으로 제한하면 서로 옮겨집니다.

**거꾸로 갈 수 없는 까닭.** 높은 차원의 자료에는 올린 함수가 아닌 것이 있습니다. 낮은 차원의 공식은 그런 자료에 대해 아무 말도 하지 않습니다.

## 예시와 반례

:::example[평면의 다항식 자료]
$n = 2$이고 $f(x) = \lVert x \rVert^2$, $g(x) = x_1$이라 합시다.

- 1단계. $f^{\uparrow}(X) = X_1^2 + X_2^2$, $g^{\uparrow}(X) = X_1$입니다. 다항식이므로 매끄럽습니다.
- 2단계. $(X_i + ct\omega_i)^2$의 평균은 $X_i^2 + \frac13c^2t^2$이므로 키르히호프 공식에서
  $$
  \begin{aligned}
  U &= \partial_t\Bigl(t(X_1^2 + X_2^2) \\
  &\qquad + \tfrac23c^2t^3\Bigr) + tX_1 \\
  &= X_1^2 + X_2^2 + 2c^2t^2 + tX_1
  \end{aligned}
  $$
  입니다.
- 3단계. $X_3$이 나오지 않습니다. $u(x, t) = \lVert x \rVert^2 + 2c^2t^2 + tx_1$입니다.
- 4단계. 평균을 이미 계산했으므로 할 일이 없습니다.
- 5단계. $\partial_t\partial_tu = 4c^2$이고 $\mathbb{R}^2$에서 $\operatorname{lap} u = 4$입니다.

공간의 $\lVert X \rVert^2$을 자료로 쓰면 $3c^2t^2$이 나옵니다. 올릴 때 셋째 좌표의 제곱을 더하지 않도록 조심해야 합니다.
:::

:::example[클라인–고르돈 방정식의 가장 간단한 해]
$n = 2$, $m \ne 0$이고 $\partial_t\partial_tv = c^2\operatorname{lap} v - m^2v$의 해 가운데 초깃값이 $0$, $1$인 것을 찾습니다. (3)의 (i)에서 $V$의 초깃값은 $0$, $\cos(mX_3/c)$입니다. 키르히호프 공식에서
$$
\begin{aligned}
&V(X, t) = t\,\mathsf{m}\Bigl(\cos\frac{m(X_3 + ct\omega_3)}{c}\Bigr) \\
&\ = \frac{t}{2}\int_{-1}^{1} \cos\Bigl(\frac{mX_3}{c} + mts\Bigr)ds \\
&\ = \cos\Bigl(\frac{mX_3}{c}\Bigr)\frac{\sin(mt)}{m}
\end{aligned}
$$
입니다. 따라서 $v(x, t) = \frac{\sin(mt)}{m}$입니다. 공간에 따르지 않는 해이므로 $v'' = -m^2v$, $v(0) = 0$, $v'(0) = 1$을 푼 것과 같습니다.
:::

:::counterexample[올린 자료에 공 밖에서 0 이라는 정리를 쓸 때]
$\mathbb{R}$의 $g(x) = (1 - x^2)^3$($|x| \le 1$), 그 밖에서 $g = 0$과 $f = 0$을 $\mathbb{R}^3$으로 올려 봅시다. 공간에서 자료가 어떤 공 밖에서 $0$이고 $t$가 크면, 중심이 $x$이고 반지름이 $ct$인 구면은 그 공과 만나지 않으므로 키르히호프 공식의 값은 $0$입니다. 이것을 올린 자료에 쓰면 $x = 0$에서 $u(0, t)$가 언젠가 $0$이 되어야 합니다. 그러나 (2)에 의해 $ct \ge 1$이면
$$
\begin{aligned}
u(0, t) &= \frac{1}{2c}\int_{-1}^{1} (1 - s^2)^3\,ds \\
&= \frac{16}{35c}
\end{aligned}
$$
로 $0$이 아닙니다. $g^{\uparrow}$는 두께가 $2$인 끝없는 판 위에서 $0$이 아니고, 아무리 큰 구면도 이 판과 만납니다.
:::

## 확인 질문

:::check[3단계에서 유일성을 쓰지 않고 공식만 보고 $U$가 올린 변수에 따르지 않는다는 것을 알 수 있습니까?]
키르히호프 공식에서는 알 수 있습니다. $f^{\uparrow}(X + ct\omega)$에 $X$의 올린 좌표가 들어오지 않기 때문입니다. 유일성을 쓰는 (1)은 공식의 모양을 몰라도, 외력이 있어도 통합니다.
:::

:::check[(3)의 (i)에서 $m = 0$이면 무엇이 됩니까?]
$V(x \frown y, t) = v(x, t)$이므로 $v$가 파동방정식의 해인 것과 올린 함수가 해인 것이 같다는 말이 됩니다. 차원 올리기 그대로입니다.
:::
