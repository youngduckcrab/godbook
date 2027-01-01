---
title: 에어리 함수
title_en: Airy Function
aliases: [에어리 적분, "Airy function of the first kind", "Airy integral", "Ai"]
kind: definition
field: special-functions
msc: ["33C10", "34A30"]
level: undergrad
summary: "방정식 y″ = xy 의 해 가운데 x 가 커질 때 0 으로 작아지는 것이 에어리 함수이다. 모든 복소수에서 수렴하는 급수로 정의하고, 방정식과 0 에서의 값, t³/3 + xt 의 코사인의 이상적분으로 쓴 표시, 차수가 1/3 과 −1/3 인 베셀 함수로 쓴 식을 증명한다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, gamma-limit-product, bessel-function, real-power, square-root-exists, definition-of-pi, cosine-and-sine, complex-derivative, higher-derivative, linear-equation-of-order-n, solution-space-of-order-n-equation, wronskian, improper-integral-of-complex-valued-function, bessel-differential-equation, complex-derivative-rules, derivative-of-complex-exponential, primitive-and-path-integral, addition-law-of-complex-exponential, gamma-of-one-half, calculus-of-complex-valued-improper-integrals, partial-derivatives-of-improper-parameter-integrals, derivative-of-complex-valued-function, complex-valued-products-and-integration-by-parts, cauchy-criterion-for-improper-integrals, continuity-of-parameter-integral, p-integrals, oscillatory-integral-with-an-endpoint-singularity, trigonometric-values-and-pi-estimates, extended-gamma-function, euler-sine-product-and-reflection-formula, trigonometric-addition-formulas, intermediate-value-theorem]
sources:
  - ref: zakrzewski-zoladek-hypergeometric
    loc: "2.2절, Example 2.5, 식 (2.17)과 (2.18) (p.10); 4절, Theorem 6 의 증명 (p.31)"
    checked: original
    note: "방정식을 오일러 연산자 t·d/dt 로 고쳐 써서 급수로 쓴 두 해 u₁, u₂ 를 얻고, 에어리 함수의 코사인 적분과 그것을 u₁, u₂ 로 쓴 식은 증명 없이 적는다. p.31 은 0 에서 두 해와 그 도함수의 값이 1, 0 과 0, 1 이라는 것을 쓴다. 출처는 적분을 먼저 놓는다. 이 항목은 급수를 정의로 삼고 적분 표시를 (4)에서 증명한다. 출처의 계수 (1/2π)·3^(−1/6)·Γ(1/3), (1/2π)·3^(1/6)·Γ(2/3) 은 반사 공식에 의해 이 항목의 3^(−2/3)·𝖦(2/3), 3^(−1/3)·𝖦(1/3) 과 같다. 변수에 1 의 세제곱근을 곱한 함수도 해라는 것(첫째 확인 질문)과, 두 해를 다른 문헌에서는 베셀 함수로 나타낸다는 것도 적는다."
  - ref: temme-uniform-asymptotic
    loc: "4.2.1절 A few remarks on Airy-type expansions, 식 (4.28)과 그 뒤의 설명 (p.24); Figure 2 (p.22)"
    checked: original
    note: "에어리 함수를 복소평면의 경로를 따른 적분으로 정하고, 방정식을 만족한다는 것, 실수에서 실숫값인 정함수라는 것, 음수 쪽에서 떨리고 양수 쪽에서 지수함수처럼 작아진다는 것, 차수가 1/3 과 −1/3 인 베셀 함수의 특별한 경우라는 것을 적는다. 출처의 적분에서 변수 t 를 −iw 로 바꾸고 경로를 실수축과 나란한 직선으로 잡으면 이 항목의 (3)의 적분이 된다."
  - ref: lebl-diffyqs
    loc: "7.2절 Series solutions of linear second-order ODEs, Example 7.2.2 (pp.337–339)"
    checked: original
    note: "같은 방정식을 0 에서의 멱급수로 푼다. 계수의 점화식에서 셋씩 건너뛰는 두 급수를 얻는데, 예시 '급수의 처음 항' 의 두 괄호가 그 두 급수이고 적은 계수도 같다. 출처는 두 급수로 일반해를 쓰고, 이 항목은 그 가운데 계수를 하나로 정한 해를 에어리 함수라 부른다."
  - ref: trench-differential-equations-bvp
    loc: "7.2절 Series Solutions Near an Ordinary Point I, 식 (7.2.3), 이 판의 book/chapters/07/7.2.tex:23–28; Exercise 7.2.32, 7.2.33, 7.2.tex:786–822, 825–830"
    checked: original
    note: "방정식의 모든 점이 정상점이라고 적고, 연습문제에서 이 방정식을 특별한 경우로 갖는 방정식의 일반해를 x^(3m) 과 x^(3m+1) 의 급수로 적게 한다. 계수에 나오는 2·5·8·… 과 4·7·10·… 은 이 항목의 급수에서 𝖦 의 값들의 비이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$, $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수에서의 $\exp$는 [[complex-exponential-function]]의 것이다. 정함수 $\mathsf{G} = 1/\Gamma$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], 정함수 $\mathcal{C}_\nu$와 베셀 함수 $\operatorname{J}_\nu$는 [[bessel-function|베셀 함수]], 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]], $\pi$는 [[definition-of-pi|원주율]], 코사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 정함수와 그 도함수는 [[complex-derivative|복소 미분]], 이계도함수는 [[higher-derivative|고계 도함수]], $y'' - xy = 0$과 그 해는 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]], 해 공간은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]], 론스키안 $\operatorname{Wr}$는 [[wronskian|론스키안]], 이상적분과 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다.

**에어리 함수.** 복소수 $z$에 대하여
$$
\begin{aligned}
\operatorname{Ai}(z) &= 3^{-2/3}\,\mathcal{C}_{-1/3}\Bigl(\frac{z^3}{9}\Bigr) \\
&\quad - 3^{-4/3}\,z\,\mathcal{C}_{1/3}\Bigl(\frac{z^3}{9}\Bigr)
\end{aligned}
$$
로 정한 함수 $\operatorname{Ai} : \mathbb{C} \to \mathbb{C}$를 **에어리 함수**(Airy function)라 한다. $\mathcal{C}_\nu$의 급수를 넣으면
$$
\begin{aligned}
\operatorname{Ai}(z) &= 3^{-2/3}\sum_{k=0}^{\infty} \frac{\mathsf{G}(k + \frac23)}{9^k\,k!}\,z^{3k} \\
&\quad - 3^{-4/3}\sum_{k=0}^{\infty} \frac{\mathsf{G}(k + \frac43)}{9^k\,k!}\,z^{3k+1}
\end{aligned}
$$
이다.

다음이 성립한다. 아래에서 $x$는 실수이다.

1. (**방정식과 $0$에서의 값**) $\operatorname{Ai}$는 정함수이고 모든 복소수 $z$에서 $\operatorname{Ai}''(z) = z\operatorname{Ai}(z)$이다. $x$가 실수이면 $\operatorname{Ai}(x)$는 실수이다. 또
   $$
   \begin{aligned}
   \operatorname{Ai}(0) &= 3^{-2/3}\,\mathsf{G}\Bigl(\frac23\Bigr) > 0, \\
   \operatorname{Ai}'(0) &= -3^{-1/3}\,\mathsf{G}\Bigl(\frac13\Bigr) < 0
   \end{aligned}
   $$
   이다. $\mathbb{R}$ 위에서 $y'' - xy = 0$의 해이고 $y(0) = \operatorname{Ai}(0)$, $y'(0) = \operatorname{Ai}'(0)$인 함수는 $\operatorname{Ai}$를 $\mathbb{R}$로 제한한 것 하나뿐이다.
2. (해의 기저) $A_0(x) = \mathcal{C}_{-1/3}\bigl(\frac{x^3}{9}\bigr)$, $A_1(x) = x\,\mathcal{C}_{1/3}\bigl(\frac{x^3}{9}\bigr)$로 두면 $A_0$, $A_1$은 $\mathbb{R}$ 위의 $y'' - xy = 0$의 해 공간의 기저이고, 모든 $x$에서
   $$
   \operatorname{Wr}(A_0, A_1)(x) = \frac{3\sqrt3}{2\pi}
   $$
   이다.
3. (절대수렴하는 적분) $y$가 양수이면 모든 $x$에서
   $$
   \begin{aligned}
   &\operatorname{Ai}(x) = \frac{1}{\pi}\exp\Bigl(\frac{y^3}{3} - xy\Bigr) \\
   &\quad \cdot \int_0^\infty \exp(-yt^2) \\
   &\qquad \cdot \cos\Bigl(\frac{t^3}{3} + (x - y^2)t\Bigr)\,dt
   \end{aligned}
   $$
   이고 오른쪽의 이상적분은 절대수렴한다.
4. (**에어리 적분**) 모든 $x$에서 다음 이상적분은 수렴하지만 절대수렴하지 않고
   $$
   \operatorname{Ai}(x) = \frac{1}{\pi}\int_0^\infty \cos\Bigl(\frac{t^3}{3} + xt\Bigr)\,dt
   $$
   이다.
5. (**베셀 함수로 쓰기**) $x > 0$이고 $\zeta = \frac23 x^{3/2}$이면
   $$
   \begin{aligned}
   &\operatorname{Ai}(-x) \\
   &\quad = \frac{\sqrt{x}}{3}\bigl(\operatorname{J}_{1/3}(\zeta) \\
   &\qquad + \operatorname{J}_{-1/3}(\zeta)\bigr), \\
   &\operatorname{Ai}(x) \\
   &\quad = \frac{\sqrt{x}}{3}\bigl(u_{-1/3,-1}(\zeta) \\
   &\qquad - u_{1/3,-1}(\zeta)\bigr)
   \end{aligned}
   $$
   이다. 여기서 $u_{\nu,-1}(s) = \bigl(\frac{s}{2}\bigr)^\nu\mathcal{C}_\nu\bigl(\frac{s^2}{4}\bigr)$은 [[bessel-differential-equation|베셀 방정식]]의 것이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $i$, the convention of writing real numbers in place of complex ones, absolute values and the complex $\exp$ are those of their entries. The entire functions $\mathsf{G} = 1/\Gamma$ and $\mathcal{C}_\nu$, the Bessel functions $\operatorname{J}_\nu$, real powers of positive numbers, square roots, $\pi$ and cosine are those of their entries. Entire functions and their derivatives, second derivatives, the equation $y'' - xy = 0$ and its solutions, the solution space, the Wronskian $\operatorname{Wr}$, improper integrals and absolute convergence are those of their entries.

**Airy function.** The function $\operatorname{Ai} : \mathbb{C} \to \mathbb{C}$ defined for complex $z$ by
$$
\begin{aligned}
\operatorname{Ai}(z) &= 3^{-2/3}\,\mathcal{C}_{-1/3}\Bigl(\frac{z^3}{9}\Bigr) \\
&\quad - 3^{-4/3}\,z\,\mathcal{C}_{1/3}\Bigl(\frac{z^3}{9}\Bigr)
\end{aligned}
$$
is called the **Airy function**. Inserting the series of $\mathcal{C}_\nu$ gives
$$
\begin{aligned}
\operatorname{Ai}(z) &= 3^{-2/3}\sum_{k=0}^{\infty} \frac{\mathsf{G}(k + \frac23)}{9^k\,k!}\,z^{3k} \\
&\quad - 3^{-4/3}\sum_{k=0}^{\infty} \frac{\mathsf{G}(k + \frac43)}{9^k\,k!}\,z^{3k+1} .
\end{aligned}
$$

The following hold. Below, $x$ is a real number.

1. (**Equation and values at $0$**) $\operatorname{Ai}$ is entire and $\operatorname{Ai}''(z) = z\operatorname{Ai}(z)$ for every complex $z$. If $x$ is real, then $\operatorname{Ai}(x)$ is real. Moreover
   $$
   \begin{aligned}
   \operatorname{Ai}(0) &= 3^{-2/3}\,\mathsf{G}\Bigl(\frac23\Bigr) > 0, \\
   \operatorname{Ai}'(0) &= -3^{-1/3}\,\mathsf{G}\Bigl(\frac13\Bigr) < 0 .
   \end{aligned}
   $$
   The restriction of $\operatorname{Ai}$ to $\mathbb{R}$ is the only solution of $y'' - xy = 0$ on $\mathbb{R}$ with $y(0) = \operatorname{Ai}(0)$ and $y'(0) = \operatorname{Ai}'(0)$.
2. (Basis of solutions) Put $A_0(x) = \mathcal{C}_{-1/3}\bigl(\frac{x^3}{9}\bigr)$ and $A_1(x) = x\,\mathcal{C}_{1/3}\bigl(\frac{x^3}{9}\bigr)$. Then $A_0$, $A_1$ form a basis of the solution space of $y'' - xy = 0$ on $\mathbb{R}$, and for every $x$
   $$
   \operatorname{Wr}(A_0, A_1)(x) = \frac{3\sqrt3}{2\pi} .
   $$
3. (An absolutely convergent integral) If $y$ is positive, then for every $x$
   $$
   \begin{aligned}
   &\operatorname{Ai}(x) = \frac{1}{\pi}\exp\Bigl(\frac{y^3}{3} - xy\Bigr) \\
   &\quad \cdot \int_0^\infty \exp(-yt^2) \\
   &\qquad \cdot \cos\Bigl(\frac{t^3}{3} + (x - y^2)t\Bigr)\,dt ,
   \end{aligned}
   $$
   and the improper integral on the right converges absolutely.
4. (**Airy integral**) For every $x$ the following improper integral converges, but not absolutely, and
   $$
   \operatorname{Ai}(x) = \frac{1}{\pi}\int_0^\infty \cos\Bigl(\frac{t^3}{3} + xt\Bigr)\,dt .
   $$
5. (**In terms of Bessel functions**) If $x > 0$ and $\zeta = \frac23 x^{3/2}$, then
   $$
   \begin{aligned}
   &\operatorname{Ai}(-x) \\
   &\quad = \frac{\sqrt{x}}{3}\bigl(\operatorname{J}_{1/3}(\zeta) \\
   &\qquad + \operatorname{J}_{-1/3}(\zeta)\bigr), \\
   &\operatorname{Ai}(x) \\
   &\quad = \frac{\sqrt{x}}{3}\bigl(u_{-1/3,-1}(\zeta) \\
   &\qquad - u_{1/3,-1}(\zeta)\bigr) .
   \end{aligned}
   $$
   Here $u_{\nu,-1}(s) = \bigl(\frac{s}{2}\bigr)^\nu\mathcal{C}_\nu\bigl(\frac{s^2}{4}\bigr)$ is that of the entry on Bessel's equation.
:::

## 직관

방정식 $y'' = xy$를 **에어리 방정식**이라 부릅니다. $x$가 음수인 쪽에서는 $y'' = -|x|y$이므로 용수철처럼 떨리고, 양수인 쪽에서는 $y'' = xy$이므로 지수함수처럼 커지거나 작아집니다. 떨림과 지수함수를 하나로 잇는 가장 간단한 방정식이고, $x = 0$은 둘이 바뀌는 자리입니다. 영국의 천문학자 에어리가 무지개를 연구하면서 이 함수를 썼습니다.

이 방정식의 실수 구간 위의 해는 값이 $0$인 상수함수 말고는 초등함수가 아닙니다([[airy-equation-has-no-liouvillian-solutions|에어리 방정식은 리우빌 해를 갖지 않는다]]). 그래서 급수나 적분으로 새 함수를 정합니다. 해는 두 개의 상수로 정해지고, 거의 모든 해는 $x$가 커질 때 한없이 커집니다. $\operatorname{Ai}$의 두 계수는 커지는 부분이 꼭 지워지도록 고른 것이고, 이 선택이 맞다는 것은 적분 표시 (3)에서 드러납니다. 책에는 커지는 해 하나를 $\operatorname{Bi}$로 골라 함께 싣는 것이 많지만 여기서는 정의하지 않습니다.

(4)의 적분에서 위상 함수 $\frac{t^3}{3} + xt$는 $t$가 커질수록 빨리 돌기 때문에 서로 지워져 수렴합니다. 그러나 절대수렴하지 않으므로 적분 기호 안에서 미분하는 것이 허락되지 않습니다. (3)은 적분하는 길을 실수축에서 $y$만큼 위로 옮긴 것입니다. 거기서는 $\exp(-yt^2)$이 눌러 주어 무엇이든 마음 놓고 할 수 있고, 값은 길의 높이 $y$와 상관없습니다.

## 성질의 증명

:::idea
(1), (2), (5)는 $\mathcal{C}_\nu$의 점화식과 대입이다. (3)은 오른쪽이 $y$와 상관없고 같은 방정식을 만족한다는 것을 보인 뒤, $y$를 $0$으로 보내 $0$에서의 값을 구해 $\operatorname{Ai}$와 견준다. 그 과정에서 (4)도 나온다.
:::

:::hint
$H(w) = \exp\bigl(i(\frac{w^3}{3} + xw)\bigr)$에서 $w = t + iy$로 두자. $H(t + iy)$를 $y$로 미분한 것은 $t$로 미분한 것에 $i$를 곱한 것이다.
:::

:::hint
$y$를 $0$으로 보낼 때 $[R, \infty)$의 적분이 $y$와 상관없이 작다는 것을 부분적분으로 보이자.
:::

:::proof
**1의 증명.** $w = \frac{z^3}{9}$로 두고, 복소수 $z$에서 $A_0(z) = \mathcal{C}_{-1/3}(w)$, $A_1(z) = z\,\mathcal{C}_{1/3}(w)$로 쓴다. 베셀 함수의 (1)의 (i)에 의해 $\mathcal{C}_\nu$는 정함수이고 $\mathcal{C}_\nu' = \mathcal{C}_{\nu+1}$이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (2), (4), (5)에 의해 $A_0$, $A_1$은 정함수이고
$$
\begin{aligned}
A_0'(z) &= \frac{z^2}{3}\mathcal{C}_{2/3}(w), \\
A_0''(z) &= \frac{2z}{3}\mathcal{C}_{2/3}(w) + \frac{z^4}{9}\mathcal{C}_{5/3}(w) \\
&= z\Bigl(\frac23\mathcal{C}_{2/3}(w) + w\,\mathcal{C}_{5/3}(w)\Bigr), \\
A_1'(z) &= \mathcal{C}_{1/3}(w) + 3w\,\mathcal{C}_{4/3}(w), \\
A_1''(z) &= \frac{z^2}{3}\bigl(4\mathcal{C}_{4/3}(w) + 3w\,\mathcal{C}_{7/3}(w)\bigr) \\
&= z^2\Bigl(\frac43\mathcal{C}_{4/3}(w) + w\,\mathcal{C}_{7/3}(w)\Bigr)
\end{aligned}
$$
이다. 베셀 함수의 (1)의 (ii)에 의해 두 괄호는 각각 $\mathcal{C}_{-1/3}(w)$와 $\mathcal{C}_{1/3}(w)$이므로 $A_0'' = zA_0$이고 $A_1'' = zA_1$이다. $\operatorname{Ai} = 3^{-2/3}A_0 - 3^{-4/3}A_1$이므로 $\operatorname{Ai}$는 정함수이고 $\operatorname{Ai}'' = z\operatorname{Ai}$이다. 실수에서 $\mathcal{C}_\nu$의 값은 실수이므로 $A_0$, $A_1$, $\operatorname{Ai}$의 값도 실수이다.

$\mathcal{C}_\nu(0) = \mathsf{G}(\nu + 1)$이므로 $A_0(0) = \mathsf{G}\bigl(\frac23\bigr)$, $A_0'(0) = 0$, $A_1(0) = 0$, $A_1'(0) = \mathsf{G}\bigl(\frac43\bigr)$이다. 감마함수의 역수를 만드는 극한의 (4)의 (i)에 의해 $\mathsf{G}\bigl(\frac43\bigr) = 3\mathsf{G}\bigl(\frac13\bigr)$이므로 $0$에서의 두 값을 얻는다. 부호는 베셀 함수의 (1)의 (iv)에서 나온다($\mathsf{G}\bigl(\frac23\bigr)$은 $\nu = -\frac13$, $\mathsf{G}\bigl(\frac43\bigr)$은 $\nu = \frac13$). 복소 미분의 (6)에 의해 실수에서의 도함수는 복소 도함수와 같으므로 $A_0$, $A_1$, $\operatorname{Ai}$는 $\mathbb{R}$ 위에서 $y'' - xy = 0$의 해이다. 초깃값으로 정해지는 해가 하나뿐이라는 것은 n계 선형 방정식의 존재와 유일성의 (3)의 (i)이다.

**2의 증명.** 이 방정식에는 $y'$의 항이 없으므로 론스키안의 (3)의 (iii)에 의해 $\operatorname{Wr}(A_0, A_1)$은 상수이고, 그 값은 $0$에서의 값 $\mathsf{G}\bigl(\frac23\bigr)\mathsf{G}\bigl(\frac43\bigr) = 3\,\mathsf{G}\bigl(\frac13\bigr)\mathsf{G}\bigl(\frac23\bigr)$이다. 양수 $s$에서 $\mathsf{G}(s) = \frac{1}{\Gamma(s)}$이므로([[extended-gamma-function|감마함수의 연장과 극]]의 (1)) [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (5)에 의해
$$
\mathsf{G}\Bigl(\frac13\Bigr)\mathsf{G}\Bigl(\frac23\Bigr) = \frac{\sin(\pi/3)}{\pi} = \frac{\sqrt3}{2\pi}
$$
이다. 이 등식을 식 1이라 부른다. 론스키안은 $0$이 아니므로 그 항목의 (4)에 의해 $A_0$, $A_1$은 기저이다.

**3의 준비.** 실수 $x$에 대하여 $H_x(w) = \exp\bigl(i(\frac{w^3}{3} + xw)\bigr)$로 두면 $H_x$는 정함수이고 $H_x'(w) = i(w^2 + x)H_x(w)$이다([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)). $w = t + iy$($t$, $y$는 실수)이면
$$
\begin{aligned}
&i\Bigl(\frac{w^3}{3} + xw\Bigr) = -yt^2 + \frac{y^3}{3} - xy \\
&\quad + i\Bigl(\frac{t^3}{3} + (x - y^2)t\Bigr)
\end{aligned}
$$
이므로
$$
\begin{aligned}
|H_x(t + iy)| &= \exp\Bigl(-yt^2 \\
&\qquad + \frac{y^3}{3} - xy\Bigr)
\end{aligned}
$$
이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)). 이것을 식 2라 부른다. 또 $H_x(-t + iy) = \overline{H_x(t + iy)}$이다.

$a > 0$이고 $k$가 $0$ 이상인 정수이면 $|t|^k\exp(-at^2)$의 $\mathbb{R}$ 위의 이상적분은 수렴한다([[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (3)과 $t \ge 0$에서의 일차 치환, 짝함수라는 것). 이것을 식 3이라 부른다. 따라서 $y > 0$이면
$$
K_y(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} H_x(t + iy)\,dt
$$
는 절대수렴한다. 뒤집기([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (ii))와 켤레에 의해
$$
K_y(x) = \frac{1}{\pi}\operatorname{Re}\int_0^\infty H_x(t + iy)\,dt
$$
이고, 위에서 지수를 나누어 쓴 식을 넣으면 이것은 (3)의 오른쪽이다. 그러므로 모든 $x$와 $y > 0$에서 $K_y(x) = \operatorname{Ai}(x)$임을 보이면 된다.

**$y$와 상관없다.** $x$를 고정한다. [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $H_x(t + iy)$를 $t$로 미분하면 $H_x'(t + iy)$이고 $y$로 미분하면 $iH_x'(t + iy)$이다. $0 < a < b$이면 $a < y < b$인 모든 $y$와 모든 $t$에서
$$
\begin{aligned}
&|H_x'(t + iy)| \le (t^2 + b^2 + |x|) \\
&\quad \cdot \exp\Bigl(-at^2 + \frac{b^3}{3} + b|x|\Bigr)
\end{aligned}
$$
이고, 오른쪽의 이상적분은 식 3에 의해 수렴한다. 실수부와 허수부에 [[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (4)와 (1)을 쓰면, $y$에서의 값이 $K_y(x)$인 함수는 $(0, \infty)$에서 미분가능하고 그 도함수는 $\frac{i}{2\pi}\int_{-\infty}^\infty H_x'(t + iy)\,dt$이다. 식 2에 의해 $H_x(t + iy)$의 두 끝값은 $0$이므로 복소수값 이상적분의 치환과 부분적분의 (4)에 의해 이 적분은 $0$이다. 따라서 $K_y(x)$는 $y > 0$에 상관없고, 이제 $K(x)$로 쓴다.

**방정식.** $y = 1$로 고정하고 $w = t + i$로 쓰자. $H_x(w)$를 $x$로 미분하면 $iwH_x(w)$, 두 번 미분하면 $-w^2H_x(w)$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)). $A > 0$이고 $|x| < A$이면 두 식의 절댓값은 $(2 + t^2)\exp(-t^2 + 1 + A)$ 이하이므로($|w| \le 1 + |w|^2 = 2 + t^2$이다), 같은 항목을 두 번 써서 $K$는 $2$번 미분가능하고
$$
\begin{aligned}
K'(x) &= \frac{1}{2\pi}\int_{-\infty}^\infty iwH_x(w)\,dt, \\
K''(x) &= -\frac{1}{2\pi}\int_{-\infty}^\infty w^2H_x(w)\,dt
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&K''(x) - xK(x) \\
&\ = -\frac{1}{2\pi}\int_{-\infty}^\infty (w^2 + x)H_x(w)\,dt \\
&\ = \frac{i}{2\pi}\int_{-\infty}^\infty H_x'(w)\,dt = 0
\end{aligned}
$$
이다. $K'$의 식은 모든 $y > 0$에서 $w = t + iy$로 두어도 성립한다(같은 계산을 그 $y$에서 하면 된다).

**꼬리의 어림.** $x$는 실수, $0 \le y \le 1$이고 $M = \exp\bigl(\frac13 + |x|\bigr)$로 두면 식 2에 의해 모든 $t$에서 $|H_x(t + iy)| \le M$이다. $R \ge 1$이고 $R^2 \ge 2|x|$라 하자. $t \ge R$이면 $|w|^2 \ge t^2 \ge R^2$이므로 $|w^2 + x| \ge |w|^2 - |x| \ge \frac{|w|^2}{2}$이다. $H_x = \frac{H_x'}{i(w^2 + x)}$이므로 부분적분([[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5))에 의해 $R < X$이면
$$
\begin{aligned}
&\int_R^X H_x(t + iy)\,dt \\
&\ = \Bigl[\frac{H_x(t + iy)}{i(w^2 + x)}\Bigr]_{t=R}^{t=X} \\
&\quad + \int_R^X \frac{2w\,H_x(t + iy)}{i(w^2 + x)^2}\,dt
\end{aligned}
$$
이다. 첫 항의 절댓값은 $\frac{4M}{R^2}$ 이하이고, 둘째 항에서 적분하는 함수의 절댓값은 $\frac{8M}{|w|^3} \le \frac{8M}{t^3}$ 이하이므로 그 적분은 $\frac{4M}{R^2}$ 이하이다([[p-integrals]]의 (1)). 따라서
$$
\Bigl| \int_R^X H_x(t + iy)\,dt \Bigr| \le \frac{8M}{R^2}
$$
이다. 이것을 식 4라 부른다. 마찬가지로 $x = 0$일 때 $iwH_0 = \frac{H_0'}{w}$이므로 $R \ge 1$, $R < X$이면
$$
\begin{aligned}
&\Bigl| \int_R^X iw\,H_0(t + iy)\,dt \Bigr| \\
&\quad \le \frac{2M}{R} + \int_R^X \frac{M}{t^2}\,dt \le \frac{3M}{R}
\end{aligned}
$$
이다. 이것을 식 5라 부른다.

**$y$를 $0$으로 보내기.** $y = 0$일 때 $[0, \infty)$ 위의 $H_x(t)$의 이상적분은 식 4와 [[cauchy-criterion-for-improper-integrals|이상적분의 코시 판정법]]의 (1)에 의해(실수부와 허수부에 따로 쓴다) 수렴한다. $X$를 키우면 식 4는 모든 $0 \le y \le 1$에서 $\int_0^\infty H_x(t + iy)\,dt$와 $\int_0^R H_x(t + iy)\,dt$의 차가 $\frac{8M}{R^2}$ 이하라는 말이다. $\int_0^R H_x(t + iy)\,dt$는 $y \in [0, 1]$에 대해 연속이므로([[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (4)를 실수부와 허수부에 쓴다), $R$을 먼저 크게 잡고 $y$를 $0$에 가깝게 하면
$$
\begin{aligned}
K(x) &= \frac{1}{\pi}\operatorname{Re}\int_0^\infty H_x(t)\,dt \\
&= \frac{1}{\pi}\int_0^\infty \cos\Bigl(\frac{t^3}{3} + xt\Bigr)\,dt
\end{aligned}
$$
이다. $iwH_0$에서도 $w$를 $-\overline{w}$로 바꾸면 값이 켤레로 바뀌므로, 식 5를 써서 같은 방법으로
$$
K'(0) = \frac{1}{\pi}\operatorname{Re}\int_0^\infty it\exp\Bigl(\frac{it^3}{3}\Bigr)\,dt
$$
를 얻는다.

**$0$에서의 값과 (3).** $u = \frac{t^3}{3}$으로 치환하면(복소수값 이상적분의 치환과 부분적분의 (1)) $dt = 3^{-2/3}u^{-2/3}\,du$이고 $t\,dt = 3^{-1/3}u^{-1/3}\,du$이다. [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]의 (3)을 $\mu = \frac13$과 $\mu = \frac23$, $\sigma = 1$, $x = 1$로 쓰면
$$
\begin{aligned}
K(0) &= \frac{3^{-2/3}}{\pi}\,\Gamma\Bigl(\frac13\Bigr)\cos\frac{\pi}{6}, \\
K'(0) &= -\frac{3^{-1/3}}{\pi}\,\Gamma\Bigl(\frac23\Bigr)\sin\frac{\pi}{3}
\end{aligned}
$$
이다. 두 삼각함수의 값은 $\frac{\sqrt3}{2}$이고([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)), 식 1은 $\frac{\sqrt3}{2\pi}\Gamma\bigl(\frac13\bigr) = \mathsf{G}\bigl(\frac23\bigr)$이고 $\frac{\sqrt3}{2\pi}\Gamma\bigl(\frac23\bigr) = \mathsf{G}\bigl(\frac13\bigr)$이라는 말이다. 그러므로 (1)에 의해 $K(0) = \operatorname{Ai}(0)$이고 $K'(0) = \operatorname{Ai}'(0)$이다. $K$는 실숫값이고 $\mathbb{R}$ 위에서 $y'' - xy = 0$의 해이므로 (1)의 마지막 문장에 의해 모든 $x$에서 $K(x) = \operatorname{Ai}(x)$이다. 이것이 (3)이고, 위에서 얻은 $K(x)$의 식이 (4)의 등식이다.

**4의 나머지.** $\theta(t) = \frac{t^3}{3} + xt$로 두면 $|\cos\theta| \ge (\cos\theta)^2 = \frac12(1 + \cos 2\theta)$이다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)). $t = 2^{-1/3}s$로 두면 $2\theta(t) = \frac{s^3}{3} + 2^{2/3}xs$이므로, 위에서 보인 수렴에 의해 $\int_0^X \cos 2\theta(t)\,dt$는 $X$가 커질 때 수렴한다. 따라서 $\int_0^X |\cos\theta(t)|\,dt$는 $\frac{X}{2}$에 유계인 수를 더한 것 이상이어서 위로 유계가 아니다. 이상적분은 절대수렴하지 않는다.

**5의 증명.** $\frac{\zeta^2}{4} = \frac{x^3}{9}$이고 $\frac{\zeta}{2} = \frac{x^{3/2}}{3}$이므로
$$
\begin{aligned}
\operatorname{J}_{1/3}(\zeta) &= 3^{-1/3}x^{1/2}\,\mathcal{C}_{1/3}\Bigl(-\frac{x^3}{9}\Bigr), \\
\operatorname{J}_{-1/3}(\zeta) &= 3^{1/3}x^{-1/2}\,\mathcal{C}_{-1/3}\Bigl(-\frac{x^3}{9}\Bigr)
\end{aligned}
$$
이다. 두 식을 더해 $\frac{\sqrt{x}}{3}$를 곱하면
$$
\begin{aligned}
&3^{-2/3}\,\mathcal{C}_{-1/3}\Bigl(-\frac{x^3}{9}\Bigr) \\
&\quad + 3^{-4/3}\,x\,\mathcal{C}_{1/3}\Bigl(-\frac{x^3}{9}\Bigr) = \operatorname{Ai}(-x)
\end{aligned}
$$
이다. $u_{\pm1/3,-1}(\zeta)$는 위의 두 식에서 $-\frac{x^3}{9}$을 $\frac{x^3}{9}$으로 바꾼 것이므로, 빼서 $\frac{\sqrt{x}}{3}$를 곱하면 $\operatorname{Ai}(x)$이다.
:::

## 예시와 반례

:::example[급수의 처음 항]
$\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$로 계수를 옮기면

$$
\begin{aligned}
&\operatorname{Ai}(z) \\
&\ = \operatorname{Ai}(0)\Bigl(1 + \frac{z^3}{6} + \frac{z^6}{180} + \cdots\Bigr) \\
&\quad + \operatorname{Ai}'(0)\Bigl(z + \frac{z^4}{12} + \frac{z^7}{504} + \cdots\Bigr)
\end{aligned}
$$

입니다. $\operatorname{Ai}(0) = 0.35502\ldots$이고 $\operatorname{Ai}'(0) = -0.25881\ldots$입니다. $x = 1$에서 적은 항만 더하면 $0.35503 \cdot 1.17222 - 0.25882 \cdot 1.08532$, 곧 $0.1353$쯤이고, 실제 값은 $\operatorname{Ai}(1) = 0.13529\ldots$입니다.
:::

:::example[$t^3$의 코사인 적분]
(4)에서 $x = 0$으로 두면 $\int_0^\infty \cos\bigl(\frac{t^3}{3}\bigr)\,dt = \pi\operatorname{Ai}(0)$이고 그 값은 $1.1153\ldots$입니다. 일반적으로 $a > 0$이고 $b$가 실수이면 $t = (3a)^{-1/3}s$로 치환하여

$$
\begin{aligned}
&\int_0^\infty \cos(at^3 + bt)\,dt \\
&\quad = \frac{\pi}{(3a)^{1/3}}\operatorname{Ai}\Bigl(\frac{b}{(3a)^{1/3}}\Bigr)
\end{aligned}
$$

를 얻습니다.
:::

:::counterexample[(4)를 적분 기호 안에서 두 번 미분하기]
(4)의 식을 적분 기호 안에서 $x$로 두 번 미분하면 $-\frac{1}{\pi}\int_0^\infty t^2\cos\bigl(\frac{t^3}{3} + xt\bigr)\,dt$가 나오는데, 이 이상적분은 수렴하지 않습니다. $\theta(t) = \frac{t^3}{3} + xt$로 두면 $\theta'(t) = t^2 + x$이므로

$$
\begin{aligned}
&\int_0^X t^2\cos\theta(t)\,dt \\
&\quad = \sin\theta(X) - x\int_0^X \cos\theta(t)\,dt
\end{aligned}
$$

입니다. 오른쪽의 적분은 $X$가 커질 때 수렴하지만, $\theta(X)$는 연속이고 한없이 커지므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $\sin\theta(X)$는 얼마든지 큰 $X$에서 $1$도 되고 $-1$도 되어 수렴하지 않습니다. 그래서 방정식은 (4)가 아니라 (3)에서 얻었습니다.
:::

## 확인 질문

:::check[$\omega = \exp\bigl(\frac{2\pi i}{3}\bigr)$일 때 $z$에서의 값이 $\operatorname{Ai}(\omega z)$인 함수도 $y'' = zy$를 만족하는가?]
만족합니다. 두 번 미분하면 $\omega^2\operatorname{Ai}''(\omega z) = \omega^2 \cdot \omega z\operatorname{Ai}(\omega z)$이고 $\omega^3 = 1$이므로 $z\operatorname{Ai}(\omega z)$입니다. 급수로 보면 $z^{3k}$의 항은 그대로이고 $z^{3k+1}$의 항에 $\omega$가 곱해집니다.
:::

:::check[(3)에서 $x > 0$일 때 $y = \sqrt{x}$로 두면 무엇이 좋은가?]
코사인 안의 $(x - y^2)t$가 사라지고, 앞의 인수는 $\exp\bigl(\frac{y^3}{3} - xy\bigr) = \exp\bigl(-\frac23x^{3/2}\bigr)$이 됩니다. $\operatorname{Ai}(x)$가 얼마나 빨리 작아지는지가 적분 밖으로 나오고, 남은 적분의 절댓값은 $\int_0^\infty \exp(-\sqrt{x}\,t^2)\,dt$ 이하입니다.
:::
