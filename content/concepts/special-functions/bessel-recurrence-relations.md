---
title: 베셀 함수의 점화식과 반정수 차수
title_en: Recurrence Relations and Bessel Functions of Half-Integer Order
aliases: [베셀 함수의 점화식, 반정수 차수의 베셀 함수, "recurrence relations for Bessel functions", "Bessel functions of half-integer order", "spherical Bessel functions"]
kind: theorem
field: special-functions
msc: ["33C10"]
level: undergrad
summary: "x^ν J_ν 와 x^(−ν) J_ν 를 미분하면 차수가 하나 낮거나 높은 베셀 함수가 나온다는 것을 보이고, 이웃한 세 차수 사이의 점화식을 얻는다. 차수가 1/2 과 −1/2 이면 베셀 함수는 사인과 코사인을 √x 로 나눈 것이고, 반정수 차수에서는 모두 사인과 코사인으로 쓰인다."
requires: [bessel-function, complex-number, complex-derivative, identity-theorem, zero-derivative-on-a-region, real-power, square-root-exists, cosine-and-sine, power-series-of-cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, gamma-of-one-half, extended-gamma-function, complex-gamma-function, derivative, derivative-rules, chain-rule, recursion-theorem]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절, Problem 4.11 (p.127)"
    checked: original
    note: "(1)의 두 도함수와 (2)의 두 점화식을 증명하라는 연습문제이다. 출처의 (iii)은 J_{ν+1}(z) − J_{ν−1}(z) = 2J_ν′(z) 로 인쇄되어 있어 (2)의 넷째 식과 부호가 반대이다. 급수의 첫 항으로 보면 (2)의 부호가 맞다. 이 항목의 증명은 𝒞_ν 의 등식에서 출발한다."
  - ref: mathlib4-special-functions
    loc: "Complex.two_mul_self_mul_besselJ, Mathlib/Analysis/SpecialFunctions/Bessel.lean:120; mul_deriv_besselJ_eq_besselJ_add_one, Bessel.lean:139; mul_deriv_besselJ_eq_besselJ_sub_one, Bessel.lean:158; two_mul_deriv_besselJ, Bessel.lean:163; two_mul_deriv_besselJ_int, Bessel.lean:171"
    checked: original
    note: "(2)의 네 식에 해당하는 정리가 복소수 차수에서, (3)의 두 식에 해당하는 정리가 모든 복소수 변수에서 증명되어 있다. 출처는 (3)의 첫 식을 음의 실수와 0 을 뺀 평면에서 먼저 얻고 일치 정리로 모든 복소수에 넓힌다."
  - ref: langowski-nowak-bessel-zeros
    loc: "2.2소절, 식 (3)–(5)와 그 아래의 특별한 경우 (p.2)"
    checked: original
    note: "점화식과 (1)의 둘째 도함수, (4)의 차수 ±1/2 의 식을 증명 없이 적는다. 베셀 함수가 초등함수로 쓰이는 것은 정확히 차수가 반정수일 때라고도 적는다. (5)는 반정수 차수의 그 식이다."
  - ref: hill-bessel-zeros
    loc: "1절 Introduction, 식 (1) (p.2)"
    checked: original
    note: "(2)의 셋째 식과 넷째 식을 증명 없이 적는다. 넷째 식의 부호는 이 항목과 같다."
  - ref: lebl-diffyqs
    loc: "7.3.3소절 Bessel functions (p.349)"
    checked: original
    note: "쪽수는 6.12판 PDF 로 확인했다. J_0 의 도함수가 −J_1 이고, 일반으로 J_n 의 도함수를 이웃한 두 차수의 일차결합으로 쓸 수 있다고 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
양수에서 정한 베셀 함수 $\operatorname{J}_\nu$와 정수 $n$에 대한 정함수 $\operatorname{J}_n : \mathbb{C} \to \mathbb{C}$는 [[bessel-function|베셀 함수]]의 것이다. 복소수는 [[complex-number]], 실함수의 미분은 [[derivative]], 정함수의 도함수는 [[complex-derivative|복소 미분]], 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

실수 $t$에 대하여 다음 점화식으로 두 수열 $(P_n(t))_{n \ge 0}$, $(Q_n(t))_{n \ge 0}$을 정한다([[recursion-theorem|재귀 정리]]). $P_0(t) = 1$, $P_1(t) = t$, $Q_0(t) = 0$, $Q_1(t) = -1$이고, 모든 자연수 $n$에서
$$
\begin{aligned}
P_{n+1}(t) &= (2n + 1)\,t\,P_n(t) \\
&\quad - P_{n-1}(t), \\
Q_{n+1}(t) &= (2n + 1)\,t\,Q_n(t) \\
&\quad - Q_{n-1}(t)
\end{aligned}
$$
이다. 그러면 $P_n(t)$와 $Q_n(t)$는 정수 계수를 갖는 $t$의 다항식이다. 이 기호는 이 항목과 이 항목을 인용하는 곳에서 쓴다.

다음이 성립한다. 아래에서 $\nu$는 실수이고 $x$는 양수이다.

1. (**거듭제곱을 곱해 미분하기**)
   $$
   \begin{aligned}
   \bigl(x^{\nu}\operatorname{J}_\nu(x)\bigr)' &= x^{\nu}\operatorname{J}_{\nu-1}(x), \\
   \bigl(x^{-\nu}\operatorname{J}_\nu(x)\bigr)' &= -x^{-\nu}\operatorname{J}_{\nu+1}(x)
   \end{aligned}
   $$
   이다.
2. (**점화식**)
   $$
   \begin{aligned}
   \operatorname{J}_\nu'(x) &= \operatorname{J}_{\nu-1}(x) - \frac{\nu}{x}\operatorname{J}_\nu(x), \\
   \operatorname{J}_\nu'(x) &= \frac{\nu}{x}\operatorname{J}_\nu(x) - \operatorname{J}_{\nu+1}(x), \\
   \frac{2\nu}{x}\operatorname{J}_\nu(x) &= \operatorname{J}_{\nu-1}(x) + \operatorname{J}_{\nu+1}(x), \\
   2\operatorname{J}_\nu'(x) &= \operatorname{J}_{\nu-1}(x) - \operatorname{J}_{\nu+1}(x)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{J}_0'(x) = -\operatorname{J}_1(x)$이다.
3. (정수 차수) $n$이 정수이면 모든 복소수 $z$에서
   $$
   \begin{aligned}
   2\operatorname{J}_n'(z) &= \operatorname{J}_{n-1}(z) - \operatorname{J}_{n+1}(z), \\
   2n\operatorname{J}_n(z) &= z\bigl(\operatorname{J}_{n-1}(z) \\
   &\qquad + \operatorname{J}_{n+1}(z)\bigr)
   \end{aligned}
   $$
   이고, $\operatorname{J}_0'(z) = -\operatorname{J}_1(z)$이다.
4. (**차수 $\pm\frac{1}{2}$과 $\frac{3}{2}$**)
   $$
   \begin{aligned}
   \operatorname{J}_{1/2}(x) &= \sqrt{\frac{2}{\pi x}}\,\sin x, \\
   \operatorname{J}_{-1/2}(x) &= \sqrt{\frac{2}{\pi x}}\,\cos x, \\
   \operatorname{J}_{3/2}(x) &= \sqrt{\frac{2}{\pi x}} \\
   &\quad \cdot \Bigl(\frac{\sin x}{x} - \cos x\Bigr)
   \end{aligned}
   $$
   이다.
5. (**반정수 차수**) $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   \operatorname{J}_{n+1/2}(x) &= \sqrt{\frac{2}{\pi x}} \\
   &\quad \cdot \Bigl(P_n\bigl(\tfrac{1}{x}\bigr)\sin x \\
   &\qquad + Q_n\bigl(\tfrac{1}{x}\bigr)\cos x\Bigr), \\
   \operatorname{J}_{-n-1/2}(x) &= (-1)^n\sqrt{\frac{2}{\pi x}} \\
   &\quad \cdot \Bigl(P_n\bigl(\tfrac{1}{x}\bigr)\cos x \\
   &\qquad - Q_n\bigl(\tfrac{1}{x}\bigr)\sin x\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu$ on the positive numbers and the entire functions $\operatorname{J}_n : \mathbb{C} \to \mathbb{C}$ for integers $n$ are those of the entry on Bessel functions. Complex numbers, derivatives of real functions, derivatives of entire functions, real powers of positive numbers, square roots, cosine and sine, and $\pi$ are those of their entries.

For a real number $t$ two sequences $(P_n(t))_{n \ge 0}$ and $(Q_n(t))_{n \ge 0}$ are defined by recursion: $P_0(t) = 1$, $P_1(t) = t$, $Q_0(t) = 0$, $Q_1(t) = -1$, and for every natural number $n$
$$
\begin{aligned}
P_{n+1}(t) &= (2n + 1)\,t\,P_n(t) \\
&\quad - P_{n-1}(t), \\
Q_{n+1}(t) &= (2n + 1)\,t\,Q_n(t) \\
&\quad - Q_{n-1}(t) .
\end{aligned}
$$
Then $P_n(t)$ and $Q_n(t)$ are polynomials in $t$ with integer coefficients. This notation is used in this entry and where this entry is cited.

The following hold. Here $\nu$ is real and $x$ is positive.

1. (Differentiation after multiplying by a power)
   $$
   \begin{aligned}
   \bigl(x^{\nu}\operatorname{J}_\nu(x)\bigr)' &= x^{\nu}\operatorname{J}_{\nu-1}(x), \\
   \bigl(x^{-\nu}\operatorname{J}_\nu(x)\bigr)' &= -x^{-\nu}\operatorname{J}_{\nu+1}(x) .
   \end{aligned}
   $$
2. (Recurrence relations)
   $$
   \begin{aligned}
   \operatorname{J}_\nu'(x) &= \operatorname{J}_{\nu-1}(x) - \frac{\nu}{x}\operatorname{J}_\nu(x), \\
   \operatorname{J}_\nu'(x) &= \frac{\nu}{x}\operatorname{J}_\nu(x) - \operatorname{J}_{\nu+1}(x), \\
   \frac{2\nu}{x}\operatorname{J}_\nu(x) &= \operatorname{J}_{\nu-1}(x) + \operatorname{J}_{\nu+1}(x), \\
   2\operatorname{J}_\nu'(x) &= \operatorname{J}_{\nu-1}(x) - \operatorname{J}_{\nu+1}(x) .
   \end{aligned}
   $$
   In particular $\operatorname{J}_0'(x) = -\operatorname{J}_1(x)$.
3. (Integer order) If $n$ is an integer, then for every complex number $z$
   $$
   \begin{aligned}
   2\operatorname{J}_n'(z) &= \operatorname{J}_{n-1}(z) - \operatorname{J}_{n+1}(z), \\
   2n\operatorname{J}_n(z) &= z\bigl(\operatorname{J}_{n-1}(z) \\
   &\qquad + \operatorname{J}_{n+1}(z)\bigr) ,
   \end{aligned}
   $$
   and $\operatorname{J}_0'(z) = -\operatorname{J}_1(z)$.
4. (Orders $\pm\frac{1}{2}$ and $\frac{3}{2}$)
   $$
   \begin{aligned}
   \operatorname{J}_{1/2}(x) &= \sqrt{\frac{2}{\pi x}}\,\sin x, \\
   \operatorname{J}_{-1/2}(x) &= \sqrt{\frac{2}{\pi x}}\,\cos x, \\
   \operatorname{J}_{3/2}(x) &= \sqrt{\frac{2}{\pi x}} \\
   &\quad \cdot \Bigl(\frac{\sin x}{x} - \cos x\Bigr) .
   \end{aligned}
   $$
5. (Half-integer order) For every integer $n$ at least $0$
   $$
   \begin{aligned}
   \operatorname{J}_{n+1/2}(x) &= \sqrt{\frac{2}{\pi x}} \\
   &\quad \cdot \Bigl(P_n\bigl(\tfrac{1}{x}\bigr)\sin x \\
   &\qquad + Q_n\bigl(\tfrac{1}{x}\bigr)\cos x\Bigr), \\
   \operatorname{J}_{-n-1/2}(x) &= (-1)^n\sqrt{\frac{2}{\pi x}} \\
   &\quad \cdot \Bigl(P_n\bigl(\tfrac{1}{x}\bigr)\cos x \\
   &\qquad - Q_n\bigl(\tfrac{1}{x}\bigr)\sin x\Bigr) .
   \end{aligned}
   $$
:::

## 직관

(1)은 차수를 한 칸씩 옮기는 사다리입니다. $x^\nu$을 곱하고 미분하면 한 칸 내려가고, $x^{-\nu}$을 곱하고 미분하면 부호가 바뀌며 한 칸 올라갑니다. 코사인을 미분하면 $-\sin$이 되듯이 $\operatorname{J}_0$을 미분하면 $-\operatorname{J}_1$이 됩니다.

두 식에서 $\operatorname{J}_\nu'$을 구해 견주면 도함수가 사라지고 이웃한 세 차수의 관계만 남습니다. 그래서 $\operatorname{J}_0$과 $\operatorname{J}_1$의 값을 알면 $0$이 아닌 $x$에서 정수 차수의 값을 차례로 모두 구할 수 있습니다.

반정수 차수는 이 사다리가 사인과 코사인에서 출발하는 경우입니다. $\operatorname{J}_{1/2}$과 $\operatorname{J}_{-1/2}$이 초등함수이므로 거기서 몇 칸을 옮겨도 초등함수입니다. 세 차원의 파동을 구면좌표로 나눌 때 반지름 쪽에 나오는 것이 바로 이 반정수 차수의 함수입니다. 물리 책에서는 $\sqrt{\frac{\pi}{2x}}\operatorname{J}_{n+1/2}(x)$를 구면 베셀 함수라 부릅니다.

## 증명

:::idea
$x^{\pm\nu}\operatorname{J}_\nu$를 $\mathcal{C}_\nu$로 쓰면 앞의 거듭제곱이 $x^{2\nu}$이 되거나 사라진다. 미분하고 $\mathcal{C}_\nu$의 점화식을 쓴다. 나머지는 (1)을 풀어 쓰고 더하거나 뺀 것이다.
:::

:::hint
$x^{-\nu}\operatorname{J}_\nu(x) = 2^{-\nu}\,\mathcal{C}_\nu\bigl(-\frac{x^2}{4}\bigr)$을 미분해 보자.
:::

:::hint
(4)에서는 $\Gamma(k + \frac{3}{2})$을 계승으로 쓰면 사인의 급수가 보인다. $\operatorname{J}_{-1/2}$은 급수를 다시 계산하지 않고 (1)로 얻을 수 있다.
:::

:::proof
$w = -\frac{x^2}{4}$으로 쓴다. 정함수 $\mathcal{C}_\nu$와 그 성질은 [[bessel-function|베셀 함수]]의 (1)의 것이다. [[complex-derivative|복소 미분]]의 (6)과 [[chain-rule]]의 (2)에 의해 $x$에서의 값이 $\mathcal{C}_\nu(w)$인 실함수의 도함수는 $-\frac{x}{2}\,\mathcal{C}_{\nu+1}(w)$이다.

**1단계: (1).** $x^{-\nu}\operatorname{J}_\nu(x) = 2^{-\nu}\,\mathcal{C}_\nu(w)$이므로 그 도함수는
$$
\begin{aligned}
&-2^{-\nu}\,\frac{x}{2}\,\mathcal{C}_{\nu+1}(w) \\
&\quad = -x^{-\nu}\Bigl(\frac{x}{2}\Bigr)^{\nu+1}\mathcal{C}_{\nu+1}(w) \\
&\quad = -x^{-\nu}\operatorname{J}_{\nu+1}(x)
\end{aligned}
$$
이다. 또 $x^\nu\operatorname{J}_\nu(x) = 2^{-\nu}x^{2\nu}\,\mathcal{C}_\nu(w)$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)와 [[real-power]]의 (7)에 의해 그 도함수는
$$
\begin{aligned}
&2^{-\nu}\Bigl(2\nu x^{2\nu-1}\,\mathcal{C}_\nu(w) \\
&\qquad - \frac{x^{2\nu+1}}{2}\,\mathcal{C}_{\nu+1}(w)\Bigr) \\
&\quad = 2^{1-\nu}x^{2\nu-1}\bigl(\nu\,\mathcal{C}_\nu(w) \\
&\qquad + w\,\mathcal{C}_{\nu+1}(w)\bigr) \\
&\quad = x^\nu\Bigl(\frac{x}{2}\Bigr)^{\nu-1}\mathcal{C}_{\nu-1}(w)
\end{aligned}
$$
이다. 마지막 등호는 베셀 함수 항목의 (1)의 (ii)이고, 마지막 식은 $x^\nu\operatorname{J}_{\nu-1}(x)$이다.

**2단계: (2).** (1)의 왼쪽을 곱의 법칙으로 풀면
$$
\begin{aligned}
x^\nu\operatorname{J}_\nu' + \nu x^{\nu-1}\operatorname{J}_\nu &= x^\nu\operatorname{J}_{\nu-1}, \\
x^{-\nu}\operatorname{J}_\nu' - \nu x^{-\nu-1}\operatorname{J}_\nu &= -x^{-\nu}\operatorname{J}_{\nu+1}
\end{aligned}
$$
이다. 각각 $x^\nu$과 $x^{-\nu}$으로 나누면 앞의 두 식이다. 두 식을 빼면 셋째 식, 더하면 넷째 식이다. 둘째 식에서 $\nu = 0$으로 두면 $\operatorname{J}_0' = -\operatorname{J}_1$이다.

**3단계: (3).** 베셀 함수 항목의 (3)의 (i)에 의해 세 식의 양변은 모두 $z$의 정함수이고 양수에서의 값은 (2)의 것이다. 복소 미분의 (6)에 의해 양수에서 정함수의 도함수와 실함수의 도함수는 같다. 따라서 (2)에 의해 양변은 모든 양수에서 같다. $1$은 양수 전체의 집합의 집적점이고 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)에 의해 $\mathbb{C}$는 영역이므로, [[identity-theorem|일치 정리]]의 (2)에 의해 모든 복소수에서 같다.

**4단계: (4).** $0$ 이상인 정수 $k$에서 $\mathsf{G}(k + \frac{3}{2}) = \frac{1}{\Gamma(k + 3/2)}$이고([[extended-gamma-function|감마함수의 연장과 극]]의 (1)의 (ii), [[complex-gamma-function|복소 감마함수]]의 (2)), [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)를 $n = k + 1$에 쓰면
$$
\begin{aligned}
\frac{1}{k!}\,\mathsf{G}\Bigl(k + \frac{3}{2}\Bigr) &= \frac{4^{k+1}\,(k + 1)!}{k!\,(2k + 2)!\,\sqrt{\pi}} \\
&= \frac{2 \cdot 4^k}{(2k + 1)!\,\sqrt{\pi}}
\end{aligned}
$$
이다. 여기서 $(2k + 2)! = 2(k + 1)(2k + 1)!$을 썼다. 따라서 [[power-series-of-cosine-and-sine|코사인과 사인의 멱급수]]의 (1)과 (2)에 의해
$$
\begin{aligned}
\operatorname{J}_{1/2}(x) &= \Bigl(\frac{x}{2}\Bigr)^{1/2}\sum_{k=0}^{\infty} \frac{2\,(-1)^kx^{2k}}{(2k + 1)!\,\sqrt{\pi}} \\
&= \sqrt{\frac{x}{2}} \cdot \frac{2}{x\sqrt{\pi}}\,\sin x \\
&= \sqrt{\frac{2}{\pi x}}\,\sin x
\end{aligned}
$$
이다.

(1)의 첫 식을 $\nu = \frac{1}{2}$에 쓰면 $x^{1/2}\operatorname{J}_{1/2}(x) = \sqrt{\frac{2}{\pi}}\,\sin x$의 도함수가 $x^{1/2}\operatorname{J}_{-1/2}(x)$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 도함수는 $\sqrt{\frac{2}{\pi}}\,\cos x$이므로 둘째 식을 얻는다. (2)의 셋째 식을 $\nu = \frac{1}{2}$에 쓰면 $\operatorname{J}_{3/2}(x) = \frac{1}{x}\operatorname{J}_{1/2}(x) - \operatorname{J}_{-1/2}(x)$이고, 이것이 셋째 식이다.

**5단계: (5).** $t = \frac{1}{x}$로 쓰고
$$
\begin{aligned}
S_n &= P_n(t)\sin x + Q_n(t)\cos x, \\
T_n &= P_n(t)\cos x - Q_n(t)\sin x
\end{aligned}
$$
로 두자. $P_n$과 $Q_n$의 점화식에 의해 자연수 $n$에서 $S_{n+1} = (2n + 1)tS_n - S_{n-1}$이고 $T_n$도 같은 점화식을 만족한다. 보일 것은
$$
\begin{aligned}
\operatorname{J}_{n+1/2}(x) &= \sqrt{\frac{2}{\pi x}}\,S_n, \\
(-1)^n\operatorname{J}_{-n-1/2}(x) &= \sqrt{\frac{2}{\pi x}}\,T_n
\end{aligned}
$$
이다.

$S_0 = \sin x$, $S_1 = t\sin x - \cos x$이므로 첫 식은 $n = 0, 1$에서 (4)이다. (2)의 셋째 식을 $\nu = n + \frac{1}{2}$에 쓰면
$$
\begin{aligned}
\operatorname{J}_{n+3/2}(x) &= (2n + 1)\,t\operatorname{J}_{n+1/2}(x) \\
&\quad - \operatorname{J}_{n-1/2}(x)
\end{aligned}
$$
이므로 왼쪽도 $S_n$과 같은 점화식을 만족하고, 귀납법에 의해 첫 식이 성립한다.

$A_n = (-1)^n\operatorname{J}_{-n-1/2}(x)$라 하자. (2)의 셋째 식을 $\nu = -n - \frac{1}{2}$에 쓰면
$$
\begin{aligned}
\operatorname{J}_{-n-3/2}(x) &= -(2n + 1)\,t\operatorname{J}_{-n-1/2}(x) \\
&\quad - \operatorname{J}_{-n+1/2}(x)
\end{aligned}
$$
이다. 양변에 $(-1)^{n+1}$을 곱하면 자연수 $n$에서 $A_{n+1} = (2n + 1)tA_n - A_{n-1}$이고, $n = 0$이면 $A_1 = tA_0 + \operatorname{J}_{1/2}(x)$이다. (4)에 의해 $A_0 = \sqrt{\frac{2}{\pi x}}\,\cos x$와 $A_1 = \sqrt{\frac{2}{\pi x}}\,(t\cos x + \sin x)$는 $\sqrt{\frac{2}{\pi x}}\,T_0$, $\sqrt{\frac{2}{\pi x}}\,T_1$과 같다. 귀납법에 의해 둘째 식도 성립한다.
:::

## 예시와 반례

:::example[차수 $\frac{5}{2}$]
점화식으로 $P_2(t) = 3t \cdot t - 1 = 3t^2 - 1$이고 $Q_2(t) = 3t \cdot (-1) - 0 = -3t$입니다. 따라서
$$
\begin{aligned}
\operatorname{J}_{5/2}(x) &= \sqrt{\frac{2}{\pi x}}\Bigl(\Bigl(\frac{3}{x^2} - 1\Bigr)\sin x \\
&\qquad - \frac{3}{x}\cos x\Bigr)
\end{aligned}
$$
입니다. 괄호 안은 $x$가 $0$에 가까울 때 큰 수끼리 지워지는 꼴입니다. 급수의 첫 항으로 보면 $\operatorname{J}_{5/2}(x)$는 $x^{5/2}$의 상수배처럼 작아집니다.
:::

:::example[$\operatorname{J}_2$를 $\operatorname{J}_0$과 $\operatorname{J}_1$로 쓰기]
(2)의 셋째 식에서 $\nu = 1$로 두면
$$
\operatorname{J}_2(x) = \frac{2}{x}\operatorname{J}_1(x) - \operatorname{J}_0(x)
$$
입니다. $x = 1$이면 $2 \times 0.44005 - 0.76520 = 0.1149$이고, 급수의 처음 두 항 $\frac{1}{8} - \frac{1}{96} = 0.11458\ldots$과 소수 셋째 자리까지의 반올림값이 같습니다.
:::

:::example[적분으로 읽기]
(1)의 둘째 식에서 $\nu = 0$이면 $\operatorname{J}_0' = -\operatorname{J}_1$이고, 첫째 식에서 $\nu = 1$이면 $(x\operatorname{J}_1(x))' = x\operatorname{J}_0(x)$입니다. 뒤의 식은 $x\operatorname{J}_0(x)$의 부정적분 하나가 $x\operatorname{J}_1(x)$라는 뜻입니다. $0$에서 $x\operatorname{J}_1(x)$의 값이 $0$이므로, $r > 0$이면 $[0, r]$ 위의 $x\operatorname{J}_0(x)$의 적분은 $r\operatorname{J}_1(r)$입니다.
:::

:::counterexample[$z = 0$에서 나눈 점화식]
(3)의 둘째 식을 $z$로 나눈 꼴은 $z = 0$에서 뜻이 없습니다. $n = 1$이면 $2\operatorname{J}_1(z) = z(\operatorname{J}_0(z) + \operatorname{J}_2(z))$는 $z = 0$에서 $0 = 0$이라 $\operatorname{J}_0(0) = 1$에 대해 아무것도 알려 주지 않습니다. $0$에서의 정보는 첫째 식이 줍니다. $2\operatorname{J}_1'(0) = \operatorname{J}_0(0) - \operatorname{J}_2(0) = 1$이므로 $\operatorname{J}_1'(0) = \frac{1}{2}$입니다.
:::

## 확인 질문

:::check[$\operatorname{J}_0''$을 이웃한 차수로 쓰기]
$2\operatorname{J}_0'' = \operatorname{J}_2 - \operatorname{J}_0$임을 보이십시오.

**답.** $\operatorname{J}_0' = -\operatorname{J}_1$이므로 $2\operatorname{J}_0'' = -2\operatorname{J}_1'$입니다. (3)의 첫 식을 $n = 1$에 쓰면 $2\operatorname{J}_1' = \operatorname{J}_0 - \operatorname{J}_2$이므로 $2\operatorname{J}_0'' = \operatorname{J}_2 - \operatorname{J}_0$입니다.
:::

:::check[$\operatorname{J}_{3/2}$과 $\operatorname{J}_{-3/2}$의 양의 영점]
두 함수의 양의 영점을 탄젠트 없이 사인과 코사인의 식으로 적으십시오.

**답.** $\sqrt{\frac{2}{\pi x}} > 0$이므로 $\operatorname{J}_{3/2}(x) = 0$인 것은 정확히 $\sin x = x\cos x$일 때입니다. (5)에서 $n = 1$이면 $\operatorname{J}_{-3/2}(x) = -\sqrt{\frac{2}{\pi x}}\bigl(\frac{\cos x}{x} + \sin x\bigr)$이므로 $\operatorname{J}_{-3/2}(x) = 0$인 것은 정확히 $\cos x = -x\sin x$일 때입니다.
:::
