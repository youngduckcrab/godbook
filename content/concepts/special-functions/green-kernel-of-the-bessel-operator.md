---
title: 베셀 작용소의 그린 핵
title_en: Green Kernel of the Bessel Operator
aliases: [베셀 연산자의 그린 함수, "Green's function of the Bessel operator"]
kind: theorem
field: special-functions
msc: ["34B27", "33C10", "47G10"]
level: undergrad
summary: "ν ≥ 0 일 때 [0, 1] 에서 −f″ + ((ν² − 1/4)/x²)f = h, f(1) = 0 의 해 가운데 0 근처에서 √x 의 상수배로 눌리는 것이 정확히 하나이고, 연속인 적분핵으로 적힌다는 것을 증명한다. 이 핵의 적분 작용소는 콤팩트 자기수반이고 핵공간이 0 이며, 고윳값은 정확히 베셀 함수의 영점의 제곱의 역수이다."
requires: [natural-logarithm, real-power, square-root-exists, higher-derivative, continuous-function-on-a-rectangle, zeros-of-bessel-functions, orthogonality-of-bessel-functions, square-integral-completion, integral-operator-with-continuous-kernel, compact-operator, self-adjoint-operator, continuity-of-parameter-integral, fundamental-theorem-of-calculus-second-form, bessel-differential-equation, cauchy-schwarz-inequality, bessel-function, spectral-theorem-for-compact-self-adjoint-operators]
proof: full
sources:
  - ref: langowski-nowak-bessel-zeros
    loc: "2절, 식 (12)와 Proposition 2.2 (p.4)"
    checked: original
    note: "같은 미분 연산자를 적고, 영점으로 만든 함수가 그 고유함수라는 것을 직접 계산으로 확인할 수 있다고 적는다. (3)의 (ii)에서 이 함수들이 고유벡터인 부분이 이것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "Problem 5.31 (p.175)"
    checked: original
    note: "해에 제곱근을 곱해 1계 항을 없애는 변환이다. 이 변환을 하면 베셀 방정식이 (가)에서 h 를 f 의 상수배로 둔 식이 된다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
자연로그 $\ln$은 [[natural-logarithm]], 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]], $2$번 미분가능과 $f''$은 [[higher-derivative|고계 도함수]]의 것이다. $[0, 1] \times [0, 1]$ 위의 연속함수는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]], 영점 $j_{\nu,n}$은 [[zeros-of-bessel-functions|베셀 함수의 영점]], 함수 $e_{\nu,n}$은 [[orthogonality-of-bessel-functions|베셀 함수의 직교성]]의 (4)의 것이다. 힐베르트 공간 $\mathbf{L}^2([0, 1], \mathbb{R})$와 사상 $J$는 [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]], 적분핵이 주는 작용소 $\mathsf{Op}_k$는 [[integral-operator-with-continuous-kernel|연속인 핵이 주는 적분 작용소]]의 것이다. 여기서 $J$는 베셀 함수 $\operatorname{J}_\nu$와 관계가 없다.

$\nu \ge 0$인 실수 $\nu$를 고정하고 $a = \nu^2 - \frac{1}{4}$로 둔다.

**핵 $\mathsf{k}_\nu$.** $0 < x \le 1$에서 $p(x) = x^{\nu+1/2}$으로 두고,
$$
q(x) = \begin{cases} \dfrac{x^{1/2-\nu} - x^{1/2+\nu}}{2\nu} & (\nu > 0), \\[2ex] -\sqrt{x}\,\ln x & (\nu = 0) \end{cases}
$$
로 둔다. $x, t \in [0, 1]$에서 $x$와 $t$ 가운데 작은 것을 $x \wedge t$, 큰 것을 $x \vee t$로 쓴다. $x \wedge t > 0$이면
$$
\mathsf{k}_\nu(x, t) = p(x \wedge t)\,q(x \vee t)
$$
로, $x \wedge t = 0$이면 $\mathsf{k}_\nu(x, t) = 0$으로 정한 함수 $\mathsf{k}_\nu : [0, 1] \times [0, 1] \to \mathbb{R}$를 생각한다. $\nu > 0$이면 $C_\nu = \frac{1}{2\nu}$, $C_0 = 2$로 둔다.

1. (핵의 성질) $\mathsf{k}_\nu$는 연속이고, 모든 $x, t \in [0, 1]$에서 $\mathsf{k}_\nu(x, t) = \mathsf{k}_\nu(t, x)$이며
   $$
   0 \le \mathsf{k}_\nu(x, t) \le C_\nu\sqrt{x \wedge t}
   $$
   이다.
2. (**경계값 문제의 해**) $h : [0, 1] \to \mathbb{R}$가 연속이라 하자. 연속함수 $f : [0, 1] \to \mathbb{R}$에 대한 다음 조건을 생각한다.
   - (가) $f$는 $(0, 1]$에서 $2$번 미분가능하고, $0 < x \le 1$에서
     $$
     -f''(x) + \frac{a}{x^2}f(x) = h(x)
     $$
     이다.
   - (나) $f(1) = 0$이고, 실수 $M$이 있어 $0 \le x \le 1$에서 $|f(x)| \le M\sqrt{x}$이다.

   두 조건을 만족하는 $f$는 정확히 하나이고, 그것은
   $$
   f(x) = \int_0^1 \mathsf{k}_\nu(x, t)\,h(t)\,dt
   $$
   이다.
3. (**적분 작용소**) $T = \mathsf{Op}_{\mathsf{k}_\nu} : \mathbf{L}^2([0, 1], \mathbb{R}) \to \mathbf{L}^2([0, 1], \mathbb{R})$라 하자.
   - (i) $T$는 [[compact-operator|콤팩트 작용소]]이고 [[self-adjoint-operator|자기수반]]이며 $\operatorname{Ker} T = \{0\}$이다.
   - (ii) $T$의 고윳값 전체의 집합은 $\{j_{\nu,n}^{-2} : n \in \mathbb{N}\}$이다. 고윳값 $j_{\nu,n}^{-2}$의 고유공간은 $\{\alpha\,Je_{\nu,n} : \alpha \in \mathbb{R}\}$이다. 특히 모든 $x \in [0, 1]$에서
     $$
     \begin{aligned}
     &\int_0^1 \mathsf{k}_\nu(x, t)\,e_{\nu,n}(t)\,dt \\
     &\quad = j_{\nu,n}^{-2}\,e_{\nu,n}(x)
     \end{aligned}
     $$
     이다.
:::

:::english
The natural logarithm $\ln$, real powers of positive numbers, square roots, and twice differentiable functions with $f''$ are those of their entries, as are continuous functions on $[0, 1] \times [0, 1]$, the zeros $j_{\nu,n}$, and the functions $e_{\nu,n}$ of (4) of the entry on orthogonality of Bessel functions. The Hilbert space $\mathbf{L}^2([0, 1], \mathbb{R})$ with the map $J$, and the operator $\mathsf{Op}_k$ given by an integral kernel, are those of their entries. This $J$ has nothing to do with the Bessel function $\operatorname{J}_\nu$.

Fix a real $\nu \ge 0$ and put $a = \nu^2 - \frac{1}{4}$.

**The kernel $\mathsf{k}_\nu$.** For $0 < x \le 1$ put $p(x) = x^{\nu+1/2}$ and
$$
q(x) = \begin{cases} \dfrac{x^{1/2-\nu} - x^{1/2+\nu}}{2\nu} & (\nu > 0), \\[2ex] -\sqrt{x}\,\ln x & (\nu = 0) . \end{cases}
$$
For $x, t \in [0, 1]$ write $x \wedge t$ for the smaller and $x \vee t$ for the larger of $x$ and $t$. Consider the function $\mathsf{k}_\nu : [0, 1] \times [0, 1] \to \mathbb{R}$ given by
$$
\mathsf{k}_\nu(x, t) = p(x \wedge t)\,q(x \vee t)
$$
if $x \wedge t > 0$, and by $\mathsf{k}_\nu(x, t) = 0$ if $x \wedge t = 0$. Put $C_\nu = \frac{1}{2\nu}$ for $\nu > 0$ and $C_0 = 2$.

1. (Properties of the kernel) $\mathsf{k}_\nu$ is continuous, and for all $x, t \in [0, 1]$ we have $\mathsf{k}_\nu(x, t) = \mathsf{k}_\nu(t, x)$ and
   $$
   0 \le \mathsf{k}_\nu(x, t) \le C_\nu\sqrt{x \wedge t} .
   $$
2. (**Solution of the boundary value problem**) Let $h : [0, 1] \to \mathbb{R}$ be continuous. Consider the following conditions on a continuous function $f : [0, 1] \to \mathbb{R}$.
   - (a) $f$ is twice differentiable on $(0, 1]$, and for $0 < x \le 1$
     $$
     -f''(x) + \frac{a}{x^2}f(x) = h(x) .
     $$
   - (b) $f(1) = 0$, and there is a real $M$ with $|f(x)| \le M\sqrt{x}$ for $0 \le x \le 1$.

   Exactly one $f$ satisfies both conditions, and it is
   $$
   f(x) = \int_0^1 \mathsf{k}_\nu(x, t)\,h(t)\,dt .
   $$
3. (**The integral operator**) Let $T = \mathsf{Op}_{\mathsf{k}_\nu} : \mathbf{L}^2([0, 1], \mathbb{R}) \to \mathbf{L}^2([0, 1], \mathbb{R})$.
   - (i) $T$ is a compact operator, it is self-adjoint, and $\operatorname{Ker} T = \{0\}$.
   - (ii) The set of all eigenvalues of $T$ is $\{j_{\nu,n}^{-2} : n \in \mathbb{N}\}$. The eigenspace of $j_{\nu,n}^{-2}$ is $\{\alpha\,Je_{\nu,n} : \alpha \in \mathbb{R}\}$. In particular, for every $x \in [0, 1]$
     $$
     \begin{aligned}
     &\int_0^1 \mathsf{k}_\nu(x, t)\,e_{\nu,n}(t)\,dt \\
     &\quad = j_{\nu,n}^{-2}\,e_{\nu,n}(x) .
     \end{aligned}
     $$
:::

## 직관

$\sqrt{x}\operatorname{J}_\nu(\lambda x)$는 $-f'' + \frac{a}{x^2}f = \lambda^2f$를 만족합니다. 그러므로 왼쪽의 미분 연산자를 뒤집을 수 있으면, $f$는 뒤집은 연산자의 고유벡터이고 고윳값은 $\lambda^{-2}$입니다. 미분 연산자는 함수를 거칠게 만들지만 뒤집은 것은 적분이라 함수를 매끄럽게 만들고, 콤팩트 작용소의 스펙트럼 정리를 쓸 수 있습니다. 행렬 $A$의 고유벡터를 $A^{-1}$에서 찾는 것과 같습니다.

$\mathsf{k}_\nu(x, t)$는 점 $t$만 잡아당겼을 때 점 $x$가 움직이는 만큼이라고 읽을 수 있습니다. $x$의 함수로 보면 $t$의 왼쪽에서는 $0$ 쪽의 조건에 맞는 해 $p$의 상수배이고, 오른쪽에서는 $f(1) = 0$에 맞는 해 $q$의 상수배입니다. 두 조각은 $x = t$에서 이어지고 기울기만 $1$만큼 꺾입니다.

$\nu = \frac{1}{2}$이면 $a = 0$이고 $p(x) = x$, $q(x) = 1 - x$이므로 $\mathsf{k}_{1/2}(x, t) = (x \wedge t)(1 - x \vee t)$입니다. 양 끝을 붙잡은 줄의 잘 아는 핵입니다. $\nu$가 다른 값이면 방정식의 계수 $\frac{a}{x^2}$가 $0$에서 정해지지 않는데도 핵은 $[0, 1] \times [0, 1]$ 전체에서 연속입니다. 이 점이 정칙인 구간에서와 같은 이론을 쓸 수 있게 합니다.

(나)에서 $|f(x)| \le M\sqrt{x}$는 $y = \frac{f(x)}{\sqrt{x}}$가 유계라는 말입니다. 베셀 방정식에서 $0$ 근처의 유계인 해를 고르는 조건과 같습니다.

## 증명

:::idea
$p$와 $q$는 $h = 0$인 방정식의 두 해이고 론스키안이 상수 $-1$이다. 이것으로 (2)의 적분이 해라는 것을 계산으로 확인한다. 하나뿐이라는 것과 고윳값은 모두 "$0$ 근처에서 유계인 베셀 방정식의 해는 $u_{\nu,\mu}$의 상수배"라는 사실에서 나온다.
:::

:::hint
$f(x) = q(x)\int_0^x ph + p(x)\int_x^1 qh$로 쓰고 두 번 미분해 보자.
:::

:::hint
$\operatorname{Ker} T = \{0\}$을 보이려면 $T$의 상에 드는 함수를 많이 찾으면 된다. $x^2(1 - x)$에 다항식을 곱한 함수는 (2)의 조건을 만족한다.
:::

:::proof
**1단계: $p$와 $q$.** $0 < x \le 1$에서 $r$이 실수이면 $x^r$의 이계도함수는 $r(r - 1)x^{r-2}$이고([[real-power]]의 (7)의 (ii)), $r = \frac{1}{2} \pm \nu$이면 $r(r - 1) = a$이다. 또
$$
\begin{aligned}
(\sqrt{x}\,\ln x)' &= \frac{\ln x}{2\sqrt{x}} + \frac{1}{\sqrt{x}}, \\
(\sqrt{x}\,\ln x)'' &= -\frac{\ln x}{4x\sqrt{x}}
\end{aligned}
$$
이다. 따라서 $p'' = \frac{a}{x^2}p$이고 $q'' = \frac{a}{x^2}q$이다. $(pq' - p'q)' = pq'' - p''q = 0$이므로 $pq' - p'q$는 상수이다. $p(1) = 1$, $q(1) = 0$이고 $\nu > 0$이면 $q'(1) = \frac{(\frac{1}{2} - \nu) - (\frac{1}{2} + \nu)}{2\nu} = -1$, $\nu = 0$이면 $q'(1) = -1$이므로
$$
pq' - p'q = -1
$$
이다. $p > 0$이고, $0 < x \le 1$에서 $x^{1/2-\nu} \ge x^{1/2+\nu}$이고 $\ln x \le 0$이므로 $q \ge 0$이다.

**2단계: (1).** 대칭과 $\mathsf{k}_\nu \ge 0$은 분명하다. $0 < s \le y \le 1$이라 하자. $\nu > 0$이면
$$
\begin{aligned}
p(s)\,q(y) &\le \frac{s^{\nu+1/2}\,y^{1/2-\nu}}{2\nu} \\
&= \frac{\sqrt{sy}}{2\nu}\Bigl(\frac{s}{y}\Bigr)^\nu \le C_\nu\sqrt{s}
\end{aligned}
$$
이다. $\nu = 0$이면 [[natural-logarithm]]의 (6)에 의해 $-\ln y = 2\ln\bigl(y^{-1/2}\bigr) \le 2y^{-1/2}$이므로
$$
p(s)\,q(y) = -\sqrt{s}\,\sqrt{y}\,\ln y \le 2\sqrt{s}
$$
이다. 이로써 부등식이 나온다.

$x \wedge t$와 $x \vee t$는 $\frac{1}{2}(x + t \mp |x - t|)$이므로 $(x, t)$의 연속함수이다. $x \wedge t > 0$인 점의 둘레에서 $\mathsf{k}_\nu$는 연속함수의 합성과 곱이므로 연속이고, $x_0 \wedge t_0 = 0$인 점 $(x_0, t_0)$에서는 $0 \le \mathsf{k}_\nu(x, t) \le C_\nu\sqrt{x \wedge t}$이고 오른쪽이 $(x_0, t_0)$에서 $0$으로 수렴하므로 연속이다.

**3단계: (2)의 식이 해이다.** $f(x) = \int_0^1 \mathsf{k}_\nu(x, t)\,h(t)\,dt$로 두자. $[0, 1]$에서 $|h| \le B$인 $B$를 잡으면 $|f(x)| \le C_\nu B\sqrt{x}$이고, [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (4)에 의해 $f$는 연속이다. $q(1) = 0$이므로 $\mathsf{k}_\nu(1, t) = 0$이고 $f(1) = 0$이다. $ph$는 $0$에서의 값을 $0$으로 정하면 $[0, 1]$에서 연속이다. $0 < x \le 1$이면
$$
\begin{aligned}
f(x) &= q(x)\int_0^x p(t)\,h(t)\,dt \\
&\quad + p(x)\int_x^1 q(t)\,h(t)\,dt
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 두 적분은 미분가능하고 도함수는 $ph$와 $-qh$이므로 곱의 법칙에서 그 항들이 지워져
$$
\begin{aligned}
f'(x) &= q'(x)\int_0^x ph + p'(x)\int_x^1 qh, \\
f''(x) &= q''(x)\int_0^x ph + p''(x)\int_x^1 qh \\
&\quad + (pq' - p'q)(x)\,h(x) \\
&= \frac{a}{x^2}f(x) - h(x)
\end{aligned}
$$
이다.

**4단계: (2)의 유일성.** $f_1$, $f_2$가 두 조건을 만족하면 $g = f_1 - f_2$는 $(0, 1)$에서 $g'' - \frac{a}{x^2}g = 0$의 해이고, $g(1) = 0$이며 $\frac{|g(x)|}{\sqrt{x}}$는 유계이다. [[bessel-differential-equation|베셀 방정식]]의 (4)에 의해 $y(x) = \frac{g(x)}{\sqrt{x}}$는 $(0, 1)$에서 $(0, \nu)$의 베셀 방정식의 해이고 $0$ 근처에서 유계이므로, 그 항목의 (3)에 의해 어떤 실수 $c$에 대하여 $y = cu_{\nu,0}$이다. $g$가 $1$에서 연속이므로 $cu_{\nu,0}(1) = g(1) = 0$이고, 그 (3)에 의해 $u_{\nu,0}(1) > 0$이므로 $c = 0$이다. 따라서 $g = 0$이다.

**5단계: (3)의 (i).** (1)과 연속인 적분핵을 가진 적분 작용소의 (4)와 (5)의 (i)에 의해 $T$는 콤팩트이고 자기수반이다.

$T\xi = 0$이라 하자. $r$이 다항함수이고 $\varphi(x) = x^2(1 - x)\,r(x)$이면, $h = -\varphi'' + \frac{a}{x^2}\varphi$는 $(0, 1]$에서 다항식과 같으므로 $[0, 1]$의 연속함수로 넓혀지고, $\varphi(1) = 0$이며 $|\varphi(x)|$는 $\sqrt{x}$의 상수배 이하이다. (2)에 의해 $\varphi(x) = \int_0^1 \mathsf{k}_\nu(x, t)\,h(t)\,dt$이므로 적분 작용소의 (1)의 (ii)에 의해 $J\varphi = TJh$이고
$$
\begin{aligned}
\langle \xi, J\varphi \rangle &= \langle \xi, TJh \rangle \\
&= \langle T\xi, Jh \rangle = 0
\end{aligned}
$$
이다. 이제 $r$이 다항함수이고 $w(x) = x(1 - x)$라 하자. 자연수 $m$에 대하여 $1 - (1 - x)^m$은 $x$로 나누어떨어지는 다항식이므로
$$
\begin{aligned}
&\varphi_m(x) \\
&\ = x(1 - x)\,r(x)\,\bigl(1 - (1 - x)^m\bigr)
\end{aligned}
$$
은 위의 꼴이고 $\langle \xi, J\varphi_m \rangle = 0$이다. $[0, 1]$에서 $|wr| \le B$이면
$$
\begin{aligned}
&\lVert J(wr) - J\varphi_m \rVert^2 \\
&\quad \le B^2\int_0^1 (1 - x)^{2m}\,dx \\
&\quad = \frac{B^2}{2m + 1}
\end{aligned}
$$
이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 모든 $m$에서
$$
|\langle \xi, J(wr) \rangle| \le \frac{B\,\lVert \xi \rVert}{\sqrt{2m + 1}}
$$
이고, 따라서 $\langle \xi, J(wr) \rangle = 0$이다. 연속함수의 공간의 완비화의 (6)에 의해 $\xi = 0$이다.

**6단계: $e_{\nu,n}$은 고유함수이다.** $j = j_{\nu,n}$으로 쓰자. $e_{\nu,n}$은 베셀 방정식의 (4)에 의해 $(0, 1]$에서 $-e'' + \frac{a}{x^2}e = j^2e$를 만족한다. $e_{\nu,n}(1) = 0$이고, $\nu \ge 0$이므로 $\operatorname{J}_\nu(jx)$는 $(0, 1]$에서 유계여서([[bessel-function|베셀 함수]]의 (4)의 (ii)) (나)도 성립한다. (2)를 $h = j^2e_{\nu,n}$에 쓰면 (ii)의 마지막 등식이 나온다. 따라서 $TJe_{\nu,n} = j^{-2}Je_{\nu,n}$이고 $Je_{\nu,n} \ne 0$이다.

**7단계: 다른 고윳값은 없다.** $\kappa$가 $T$의 고윳값이고 $\xi \ne 0$이 그 고유벡터라 하자. (i)에 의해 $\kappa \ne 0$이다. 적분 작용소의 (6)의 (ii)에 의해 $\xi = Jf$이고 $\int_0^1 \mathsf{k}_\nu(x, t)\,f(t)\,dt = \kappa f(x)$인 연속함수 $f$가 있다. $\mu = \kappa^{-1}$로 쓰고 (2)를 $h = \mu f$에 쓰면, $f$는 $(0, 1]$에서
$$
f'' + \Bigl(\mu - \frac{a}{x^2}\Bigr)f = 0
$$
을 만족하고 (나)를 만족한다. 베셀 방정식의 (4)와 (3)에 의해 $(0, 1)$에서 $\frac{f(x)}{\sqrt{x}} = cu_{\nu,\mu}(x)$인 실수 $c$가 있다. $f \ne 0$이므로 $c \ne 0$이고, $f$가 $1$에서 연속이므로 $u_{\nu,\mu}(1) = 0$이다. 베셀 방정식의 (3)에 의해 $\mu > 0$이다. $\mu = s^2$, $s > 0$으로 쓰면 그 항목의 (1)에 의해 $\operatorname{J}_\nu(s) = s^\nu u_{\nu,\mu}(1) = 0$이다. 따라서 $s = j_{\nu,n}$인 $n$이 있고 $\kappa = j_{\nu,n}^{-2}$이며, $(0, 1)$에서 $f(x) = cs^{-\nu}\sqrt{x}\operatorname{J}_\nu(sx)$는 $e_{\nu,n}(x)$의 상수배이다. 연속이므로 $[0, 1]$에서도 그렇다. 이로써 고윳값의 집합과 고유공간이 모두 정해진다.
:::

## 예시와 반례

:::example[일정한 힘]
$\nu = \frac{3}{2}$이면 $a = 2$입니다. $h = 1$일 때 $-f'' + \frac{2}{x^2}f = 1$의 해를 $f(x) = \alpha x^2\ln x + \beta x^2$ 꼴로 찾으면, $x^2$은 $f'' = \frac{2}{x^2}f$의 해이고 $(x^2\ln x)'' = 2\ln x + 3$이므로 $\alpha = -\frac{1}{3}$입니다. $f(1) = 0$에서 $\beta = 0$입니다. $-\frac{1}{3}x^2\ln x$는 $0 < x \le 1$에서 $\sqrt{x}$의 상수배 이하이므로, (2)에 의해
$$
\int_0^1 \mathsf{k}_{3/2}(x, t)\,dt = -\frac{1}{3}x^2\ln x
$$
입니다. $0$에서의 값은 $0$입니다.
:::

:::example[거듭제곱의 상]
$h(x) = x^{\nu+1/2}$이면
$$
f(x) = \frac{x^{\nu+1/2} - x^{\nu+5/2}}{4(\nu + 1)}
$$
입니다. $r = \nu + \frac{5}{2}$일 때 $a - r(r - 1) = -4(\nu + 1)$이라 (가)가 성립하고, (나)는 분명합니다.
:::

:::counterexample[(나)의 크기 조건을 빼면]
$0 < \nu < \frac{1}{2}$이면 $q$는 $0^+$에서 $0$으로 수렴하므로 $q(0) = 0$으로 두어 $[0, 1]$의 연속함수로 만들 수 있고, $h = 0$인 (가)와 $q(1) = 0$을 만족합니다. 그런데 $q$는 영함수가 아니므로, 크기 조건 $|f(x)| \le M\sqrt{x}$를 빼고 $f(0) = f(1) = 0$만 요구하면 해가 하나로 정해지지 않습니다. $\frac{q(x)}{\sqrt{x}} = \frac{x^{-\nu} - x^\nu}{2\nu}$은 유계가 아닙니다.
:::

## 확인 질문

:::check[핵을 $\sqrt{x}$로 나눈 것]
$\nu = 0$일 때 $0 < x \le t \le 1$에서 $\frac{\mathsf{k}_0(x, t)}{\sqrt{x}\sqrt{t}}$는 무엇입니까? 원판의 그림으로 읽으면 어떤 함수입니까?

**답.** $-\ln t$입니다. $0 < t \le x \le 1$이면 $-\ln x$이므로, 둘을 모으면 $-\ln(x \vee t)$입니다. 중심이 원점이고 반지름이 $1$인 원에서 $0$이 되는, 반지름에만 달린 로그 함수를 반지름 $t$에서 상수로 자른 것입니다.
:::

:::check[$T$의 부호]
모든 $\xi \in \mathbf{L}^2([0, 1], \mathbb{R})$에서 $\langle T\xi, \xi \rangle \ge 0$입니까?

**답.** 그렇습니다. $T$는 콤팩트 자기수반이고 고윳값이 모두 양수이므로 [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]의 (4)에서 $\langle T\xi, \xi \rangle$는 양의 고윳값과 사영의 노름의 제곱을 곱한 것의 합입니다.
:::
