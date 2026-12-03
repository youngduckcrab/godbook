---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.4절 11.4.2소절 Trigonometric functions and π, Proposition 11.4.2 의 증명 (pp.164–167) — 문제 '주기가 $2\\pi$의 정수배뿐인 $\\cos(2x) + \\sin(3x)$'와 비슷한 물음(exp(ix) 의 주기가 2π 보다 작을 수 없다는 것)"
  - ref: lebl-diffyqs
    loc: "4.3절 4.3.5소절 Exercises, 연습문제 4.3.104 (p.217) — 문제 '한 주기의 적분이 $0$일 때만 주기적인 적분 함수'와 같은 물음(원시함수가 주기적인가)"
added: 2026-12-03
---

:::exercise[$(1 + \exp(ix))^3$의 계수와 제곱의 적분]
$x$에서의 값이 $(1 + \exp(ix))^3$인 함수를 $p : \mathbb{R} \to \mathbb{C}$라 하자.

1. $p$가 차수가 $3$ 이하인 삼각다항식임을 보이고, $p$를 나타내는 계수 $c_{-3}, \dots, c_3$을 구하라.
2. [[trigonometric-polynomial|삼각다항식]]의 (4)의 (i)의 $\alpha_n$, $\beta_n$($1 \le n \le 3$)을 구하고, $\operatorname{Re} p(x)$와 $\operatorname{Im} p(x)$를 코사인과 사인의 합으로 써라.
3. $\frac{1}{2\pi}\int_{-\pi}^{\pi} |p(x)|^2\,dx$를 구하고, 이것으로 $\int_{-\pi}^{\pi} (1 + \cos x)^3\,dx = 5\pi$임을 보여라.
:::

:::solution
$w = \exp(ix)$로 두자. 체 $\mathbb{C}$에서 $(1 + w)^2 = 1 + 2w + w^2$이고 $(1 + w)^3 = (1 + 2w + w^2)(1 + w) = 1 + 3w + 3w^2 + w^3$이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (9)의 (ii)에 의해 정수 $n$마다 $\exp(inx) = \exp(ix)^n$이므로
$$
\begin{aligned}
p(x) &= 1 + 3\exp(ix) \\
&\quad + 3\exp(2ix) + \exp(3ix)
\end{aligned}
$$
이다.

**1.** $c_0 = 1$, $c_1 = 3$, $c_2 = 3$, $c_3 = 1$, $c_{-1} = c_{-2} = c_{-3} = 0$으로 두자. 양쪽 유한 합의 (7)에 의해
$$
\begin{aligned}
&\sum_{n=-3}^{3} c_n \exp(inx) \\
&\quad = \sum_{n=0}^{3} c_n \exp(inx) \\
&\qquad + \sum_{n=1}^{3} c_{-n}\exp(-inx)
\end{aligned}
$$
이고, 둘째 합은 항이 모두 $0$이므로 $0$이다. 첫째 합은 $\exp(i \cdot 0 \cdot x) = 1$이므로 위의 $p(x)$이다. 따라서 $p$는 이 $c_{-3}, \dots, c_3$이 나타내는 차수가 $3$ 이하인 삼각다항식이다.

**2.** 삼각다항식의 (4)의 (i)에 의해 $\alpha_n = c_n + c_{-n} = c_n$, $\beta_n = i(c_n - c_{-n}) = i c_n$이다. 곧 $\alpha_1 = 3$, $\alpha_2 = 3$, $\alpha_3 = 1$, $\beta_1 = 3i$, $\beta_2 = 3i$, $\beta_3 = i$이고, 모든 실수 $x$에서
$$
\begin{aligned}
p(x) ={}& 1 + 3\cos x \\
&+ 3\cos(2x) + \cos(3x) \\
&+ i\bigl(3\sin x + 3\sin(2x) \\
&\qquad + \sin(3x)\bigr)
\end{aligned}
$$
이다. 괄호 안의 코사인과 사인의 값은 실수이므로 [[complex-field]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{Re} p(x) &= 1 + 3\cos x \\
&\quad + 3\cos(2x) + \cos(3x), \\
\operatorname{Im} p(x) &= 3\sin x \\
&\quad + 3\sin(2x) + \sin(3x)
\end{aligned}
$$
이다.

**3.** [[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]의 (3)에 의해
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\pi}^{\pi} |p(x)|^2\,dx \\
&\quad = \sum_{n=-3}^{3} |c_n|^2 \\
&\quad = 1 + 9 + 9 + 1 = 20
\end{aligned}
$$
이다.

한편 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $1 + \exp(ix) = (1 + \cos x) + i\sin x$이므로, [[modulus-of-complex-number|복소수의 절댓값]]의 (1)과 코사인과 사인의 (4)에 의해
$$
\begin{aligned}
&|1 + \exp(ix)|^2 \\
&\quad = (1 + \cos x)^2 + (\sin x)^2 \\
&\quad = 2 + 2\cos x
\end{aligned}
$$
이다. 절댓값의 (3)에 의해 $|p(x)| = |1 + \exp(ix)|^3$이므로 $|p(x)|^2 = (2 + 2\cos x)^3 = 8(1 + \cos x)^3$이다. 두 실함수는 $[-\pi, \pi]$의 모든 점에서 값이 같으므로 적분도 같고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
8\int_{-\pi}^{\pi} (1 + \cos x)^3\,dx = 2\pi \cdot 20 = 40\pi
$$
이다. 따라서 $\int_{-\pi}^{\pi} (1 + \cos x)^3\,dx = 5\pi$이다.
:::

:::exercise[주기가 $2\pi$의 정수배뿐인 $\cos(2x) + \sin(3x)$]
$u(x) = \cos(2x) + \sin(3x)$로 정한 실함수 $u : \mathbb{R} \to \mathbb{R}$를 생각하자. 양의 실수 $s$가 $u$의 주기인 것은 정확히 $s \in 2\pi\mathbb{Z}$일 때임을 보여라. (따라서 $x$에서의 값이 $\cos(2x)$인 함수의 주기인 $\pi$와 $\sin(3x)$인 함수의 주기인 $2\pi/3$은 $u$의 주기가 아니다.)
:::

:::solution
$2\pi\mathbb{Z}$와 그 원소는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다.

**$s \in 2\pi\mathbb{Z}$이면 주기이다.** $s = 2\pi k$($k$는 정수)이면 모든 실수 $x$에서 $2(x + s) = 2x + 2\pi(2k)$이고 $3(x + s) = 3x + 2\pi(3k)$이므로, 삼각함수의 주기성의 (2)에 의해 $\cos(2(x + s)) = \cos(2x)$, $\sin(3(x + s)) = \sin(3x)$이다. 따라서 $u(x + s) = u(x)$이다.

**주기이면 $s \in 2\pi\mathbb{Z}$이다.** $s$가 $u$의 주기라 하자. $p = \iota \circ u$로 두면 [[periodic-function|주기함수]]의 (1)에 의해 $s$는 $p$의 주기이기도 하다.

[[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)에 의해 $x$에서의 값이 $\cos(2x)$인 함수는 $c_{\pm 2} = 1/2$이고 나머지가 $0$인 계수가, $\sin(3x)$인 함수는 $c_3 = -i/2$, $c_{-3} = i/2$이고 나머지가 $0$인 계수가 나타내는 삼각다항식이다. 같은 항목의 (1)의 (ii)로 앞의 것의 차수를 $3$으로 올리고 (3)으로 더하면, $p$는
$$
\begin{gathered}
c_{\pm 2} = \tfrac{1}{2},\quad c_3 = -\tfrac{i}{2},\quad c_{-3} = \tfrac{i}{2}, \\
c_0 = c_{\pm 1} = 0
\end{gathered}
$$
이 나타내는 차수가 $3$ 이하인 삼각다항식이다.

$q(x) = p(x + s)$로 정한 함수 $q : \mathbb{R} \to \mathbb{C}$를 보자. $in(x + s) = inx + ins$이므로 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해 $\exp(in(x + s)) = \exp(ins)\exp(inx)$이고, 따라서
$$
q(x) = \sum_{n=-3}^{3} c_n\exp(ins)\exp(inx)
$$
이다. 곧 $q$는 $c_n\exp(ins)$가 나타내는 차수가 $3$ 이하인 삼각다항식이다. $s$가 $p$의 주기이므로 $q = p$이고, [[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]의 (4)의 (ii)에 의해 $-3 \le n \le 3$인 모든 $n$에서 $c_n\exp(ins) = c_n$이다. $n = 2$와 $n = 3$에서 $c_n \ne 0$이므로
$$
\exp(2is) = 1, \qquad \exp(3is) = 1
$$
이다. 덧셈 법칙에 의해 $\exp(3is) = \exp(is)\exp(2is)$이므로 $\exp(is) = \exp(3is) = 1$이고, 삼각함수의 주기성의 (3)에 의해 $s \in 2\pi\mathbb{Z}$이다.

괄호 안의 말: $\pi$와 $2\pi/3$은 $2\pi\mathbb{Z}$의 원소가 아니다. $\pi = 2\pi k$이면 $k = 1/2$이고 $2\pi/3 = 2\pi k$이면 $k = 1/3$인데 둘 다 정수가 아니기 때문이다. 따라서 위의 결과에 의해 둘 다 $u$의 주기가 아니다.
:::

:::exercise[한 주기의 적분이 $0$일 때만 주기적인 적분 함수]
$p$를 양의 실수, $a$를 실수라 하고, $u : \mathbb{R} \to \mathbb{R}$가 $p$-주기이고 $[a, a + p]$에서 적분가능하다고 하자. $I = \int_a^{a + p} u$로 두고, $U(a) = 0$이며 $x > a$이면 $U(x) = \int_a^x u$인 함수 $U : [a, \infty) \to \mathbb{R}$를 정하자.

1. $a \le x$인 모든 실수 $x$에서 $U(x + p) = U(x) + I$임을 보여라.
2. "$a \le x$인 모든 $x$에서 $U(x + p) = U(x)$"인 것은 정확히 $I = 0$일 때임을 보여라.
3. $a = -\pi$, $p = 2\pi$이고 $u(x) = (\sin x)^2$일 때와 $u(x) = \cos x$일 때 $I$를 구하고, 각각 2의 조건이 성립하는지 말하라.
:::

:::solution
**1.** [[integral-of-periodic-function|주기함수의 적분]]의 (5)와 (1)에 의해 $u$는 모든 닫힌구간에서 적분가능하다.

$x = a$이면 $U(a + p) = I = 0 + I = U(a) + I$이다.

$x > a$라 하자. $a < a + p < x + p$이므로 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)과 (5)에 의해
$$
U(x + p) = \int_a^{a + p} u + \int_{a + p}^{x + p} u
$$
이다. [[integral-of-translated-and-reflected-function|옮기고 뒤집은 함수의 적분]]의 (4)의 실함수판을 $[a, x]$와 $s = p$에 쓰면
$$
\int_{a + p}^{x + p} u(t - p)\,dt = \int_a^x u
$$
이고, [[periodic-function|주기함수]]의 (2)에 의해 모든 실수 $t$에서 $u(t - p) = u(t)$이므로 왼쪽은 $\int_{a + p}^{x + p} u$이다. 따라서 $U(x + p) = I + U(x)$이다.

**2.** 1에 의해 $U(x + p) - U(x) = I$가 $x$에 상관없이 성립한다. 따라서 모든 $x$에서 $U(x + p) = U(x)$이면 $I = 0$이고, $I = 0$이면 모든 $x$에서 $U(x + p) = U(x)$이다.

**3.** [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 모든 실수 $x$에서 $\cos(x + 2\pi) = \cos x$이고 $\sin(x + 2\pi) = \sin x$이므로 $(\sin(x + 2\pi))^2 = (\sin x)^2$이다. 따라서 두 함수는 $2\pi$-주기이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 연속이므로 $[-\pi, \pi]$에서 적분가능하다.

$u(x) = (\sin x)^2$이면 [[trigonometric-polynomial-examples|삼각다항식의 예]]의 (1)에 의해 $I = \pi \ne 0$이다. 따라서 2의 조건은 성립하지 않고, 1에 의해 $U$는 한 주기를 지날 때마다 $\pi$씩 커진다.

$u(x) = \cos x$이면 $\sin$이 $\cos$의 원시함수이므로(코사인과 사인의 도함수의 (1)) [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해 $I = \sin\pi - \sin(-\pi) = 0$이다(삼각함수의 주기성의 (1)과 [[cosine-and-sine|코사인과 사인]]의 (3)). 따라서 2의 조건이 성립한다.
:::

:::exercise[$0$번째 계수가 $0$인 삼각다항식의 적분 부등식]
$p$를 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이라 하자.

1. $\int_{-\pi}^{\pi} p(x)\,dx = 0$인 것은 정확히 $c_0 = 0$일 때임을 보여라.
2. $\int_{-\pi}^{\pi} p(x)\,dx = 0$이면
   $$
   \int_{-\pi}^{\pi} |p(x)|^2\,dx \le \int_{-\pi}^{\pi} |p'(x)|^2\,dx
   $$
   임을 보이고, 등호가 정확히 $2 \le |n| \le N$인 모든 $n$에서 $c_n = 0$일 때 성립함을 보여라.
3. 1의 가정 없이는 2의 부등식이 성립하지 않는 삼각다항식을 하나 들어라.
:::

:::solution
**1.** [[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]의 (2)를 $m = 0$에 쓰면 $\exp(0) = 1$이므로 $\int_{-\pi}^{\pi} p(x)\,dx = 2\pi c_0$이다. 따라서 적분이 $0$인 것은 정확히 $c_0 = 0$일 때이다.

**2.** [[trigonometric-polynomial|삼각다항식]]의 (5)에 의해 $p'$은 $inc_n$이 나타내는 차수가 $N$ 이하인 삼각다항식이다. 직교 관계의 (3)을 $p$와 $p'$에 쓰고, [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)와 $|i| = 1$에 의해 $|inc_n|^2 = n^2|c_n|^2$임을 쓰면
$$
\begin{aligned}
\frac{1}{2\pi}\int_{-\pi}^{\pi} |p(x)|^2\,dx &= \sum_{n=-N}^{N} |c_n|^2, \\
\frac{1}{2\pi}\int_{-\pi}^{\pi} |p'(x)|^2\,dx &= \sum_{n=-N}^{N} n^2|c_n|^2
\end{aligned}
$$
이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (3)(실수판)에 의해 두 값의 차는
$$
\Delta = \sum_{n=-N}^{N} (n^2 - 1)|c_n|^2
$$
이다. 항 $t_n = (n^2 - 1)|c_n|^2$을 보면, $n = 0$에서는 1에 의해 $c_0 = 0$이므로 $t_0 = 0$이고, $|n| = 1$에서는 $n^2 - 1 = 0$이므로 $t_n = 0$이며, $|n| \ge 2$에서는 $n^2 - 1 \ge 3 > 0$이므로 $t_n \ge 0$이고 $t_n = 0$인 것은 정확히 $c_n = 0$일 때이다. 양쪽 유한 합의 (4)의 (i)에 의해 $\Delta \ge 0$이고, $2\pi$를 곱하면 부등식이 나온다.

등호, 곧 $\Delta = 0$인 경우를 보자. $2 \le |n| \le N$인 모든 $n$에서 $c_n = 0$이면 모든 $t_n$이 $0$이므로 $\Delta = 0$이다. 거꾸로 어떤 $k$($2 \le |k| \le N$)에서 $c_k \ne 0$이면 $t_k > 0$이다. $n = k$에서 $t_k$이고 나머지에서 $0$인 항의 합은 [[trigonometric-polynomial|삼각다항식]]의 (1)의 (i)(과 양쪽 유한 합의 (2)의 $\iota$)에 의해 $t_k$이고, 모든 $n$에서 그 항이 $t_n$ 이하이므로 양쪽 유한 합의 (4)의 (i)에 의해 $\Delta \ge t_k > 0$이다.

**3.** 값이 $1$인 상수함수는 $c_0 = 1$이 나타내는 삼각다항식이고, 도함수가 영함수이므로 오른쪽은 $0$, 왼쪽은 $2\pi$이다. $2\pi \le 0$이 아니므로 부등식이 성립하지 않는다.
:::

:::exercise[유리수에서 $1$인 함수의 주기]
$x$가 유리수이면 $f(x) = 1$, 무리수이면 $f(x) = 0$으로 정한 함수 $f : \mathbb{R} \to \mathbb{C}$를 생각하자.

1. 모든 양의 유리수 $r$은 $f$의 주기임을 보여라.
2. 양의 무리수는 $f$의 주기가 아님을 보여라.
3. $f$는 주기함수이지만 $f$의 주기 가운데 가장 작은 것은 없음을 보여라.
:::

:::solution
유리수, 무리수, $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 주기는 [[periodic-function|주기함수]]의 것이다.

**1.** $r = c/d$($c$, $d$는 정수, $d \ne 0$)이고 $r > 0$이라 하자. $x$가 유리수이면 $x = a/b$($b \ne 0$)로 쓸 수 있고 $x + r = (ad + cb)/(bd)$이며 $bd \ne 0$이므로 $x + r$도 유리수이다. $x$가 무리수일 때 $x + r$이 유리수라면 같은 계산으로 $x = (x + r) + (-c)/d$도 유리수가 되어 모순이므로, $x + r$도 무리수이다. 따라서 모든 실수 $x$에서 $f(x + r) = f(x)$이고 $r$은 $f$의 주기이다.

**2.** $s$가 양의 무리수이면 $0 = 0/1$은 유리수이므로 $f(0) = 1$이고, $f(0 + s) = f(s) = 0$이다. $f(0 + s) \ne f(0)$이므로 $s$는 주기가 아니다.

**3.** 1에 의해 $1$은 $f$의 주기이므로 $f$는 주기함수이다. $p$가 $f$의 주기라 하자. 2에 의해 $p$는 무리수가 아니므로 양의 유리수이고, $p = c/d$이면 $p/2 = c/(2d)$도 양의 유리수이므로 1에 의해 $f$의 주기이다. $p/2 < p$이므로 $p$는 가장 작은 주기가 아니다. $p$는 아무 주기였으므로 가장 작은 주기는 없다.

이 $f$는 [[periodic-function|주기함수]]의 정의가 주기를 "가장 작은 것"으로 정하지 않는 까닭을 보여 주는 함수이다. 주기 전체의 집합은 1과 2에 의해 정확히 양의 유리수 전체이다.
:::
