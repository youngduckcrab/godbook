---
title: 르장드르 다항식의 라플라스 적분
title_en: Laplace's Integral for the Legendre Polynomials
aliases: [라플라스 적분 표현, Laplace integral representation, 르장드르 다항식의 적분 표현, 르장드르 다항식의 크기]
kind: theorem
field: special-functions
msc: ["33C45"]
level: undergrad
summary: "르장드르 다항식의 값은 복소수의 거듭제곱 (x + c cos φ)ⁿ 을 0 에서 π 까지 평균한 것이다. 여기서 c 는 제곱이 x² − 1 인 복소수이다. 구간 (−1, 1) 안에서는 이 식에서 르장드르 다항식의 절댓값이 n 의 제곱근의 역수의 상수배 이하라는 것이 나온다."
requires: [legendre-polynomials, legendre-equation-and-generating-function, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, exponential-function, laws-of-exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, convex-function, convexity-by-derivatives, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, improper-integral, improper-integral-of-nonnegative-function, gaussian-integral, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, derivative-of-complex-valued-function, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions]
proof: full
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.3절 Legendre Polynomials, Lemma 4.25 p.75–76, Theorem 4.26 p.76–77"
    checked: original
    note: "Theorem 4.26 은 p 차원의 르장드르 다항식을 (t + is√(1 − t²))ⁿ 의 가중 적분으로 쓴다. p = 3 으로 두고 s = cos φ 로 바꾸면 (1)의 (i)이다. 출처의 증명은 이 적분이 조화인 동차다항식을 구면에 제한한 것이고 한 축 둘레의 회전에 불변임을 보이는 것이다. 이 항목의 증명은 적분이 르장드르 다항식과 같은 점화식을 만족함을 부정적분 하나로 보이는 것으로, 출처의 것과 다르다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처의 절 번호와 빠진 조건을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
르장드르 다항식 $\operatorname{Leg}_n$은 [[legendre-polynomials|르장드르 다항식]]의 것이고, 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 복소수의 $0$제곱은 $1$이다. $n$은 $0$ 이상인 정수이고 $x$는 실수이다.

1. (라플라스 적분) $c$가 $c^2 = x^2 - 1$인 복소수이면
   $$
   \begin{aligned}
   &\operatorname{Leg}_n(x) \\
   &\quad = \frac{1}{\pi}\int_0^\pi (x + c\cos\varphi)^n\,d\varphi
   \end{aligned}
   $$
   이다. 특히 다음이 성립한다.
   - (i) $|x| \le 1$이면
     $$
     \begin{aligned}
     &\operatorname{Leg}_n(x) = \frac{1}{\pi}\int_0^\pi \bigl(x \\
     &\qquad + i\sqrt{1 - x^2}\cos\varphi\bigr)^n\,d\varphi
     \end{aligned}
     $$
     이다.
   - (ii) $|x| \ge 1$이면
     $$
     \begin{aligned}
     &\operatorname{Leg}_n(x) = \frac{1}{\pi}\int_0^\pi \bigl(x \\
     &\qquad + \sqrt{x^2 - 1}\cos\varphi\bigr)^n\,d\varphi
     \end{aligned}
     $$
     이고, 오른쪽은 실함수의 적분이다.
2. (구간 안에서의 크기) $|x| < 1$이고 $n \ge 1$이면
   $$
   |\operatorname{Leg}_n(x)| \le \sqrt{\frac{\pi}{2n(1 - x^2)}}
   $$
   이다.
:::

:::english
$\operatorname{Leg}_n$ is the Legendre polynomial, and integrals of complex-valued functions are as defined earlier. The $0$th power of a complex number is $1$. Here $n$ is a nonnegative integer and $x$ is a real number.

1. (**Laplace's integral**) If $c$ is a complex number with $c^2 = x^2 - 1$, then $\operatorname{Leg}_n(x) = \frac{1}{\pi}\int_0^\pi (x + c\cos\varphi)^n\,d\varphi$. In particular:
   - (i) if $|x| \le 1$, then $\operatorname{Leg}_n(x) = \frac{1}{\pi}\int_0^\pi (x + i\sqrt{1 - x^2}\cos\varphi)^n\,d\varphi$;
   - (ii) if $|x| \ge 1$, then $\operatorname{Leg}_n(x) = \frac{1}{\pi}\int_0^\pi (x + \sqrt{x^2 - 1}\cos\varphi)^n\,d\varphi$, and the right-hand side is the integral of a real function.
2. (Size inside the interval) If $|x| < 1$ and $n \ge 1$, then $|\operatorname{Leg}_n(x)| \le \sqrt{\pi/(2n(1 - x^2))}$.
:::

## 직관

$|x| < 1$일 때 $\varphi$가 $0$에서 $\pi$까지 움직이면 복소수 $x + i\sqrt{1 - x^2}\cos\varphi$는 세로 선분 위를 움직입니다. 선분의 두 끝은 단위원 위에 있고 가운데 점은 실수 $x$입니다. 라플라스 적분은 그 점들의 $n$제곱을 $\varphi$에 대하여 평균하면 $\operatorname{Leg}_n(x)$가 된다는 말입니다. 선분이 단위원판 안에 있으므로 평균의 절댓값이 $1$을 넘지 못합니다.

같은 그림에서 더 많은 것이 보입니다. 선분에서 두 끝점만 단위원 위에 있고 나머지 점은 절댓값이 $1$보다 작습니다. $n$이 크면 $n$제곱한 값은 끝점 가까이에서만 크게 남습니다. 남는 $\varphi$의 폭이 $\frac{1}{\sqrt{n}}$의 상수배쯤이어서 평균도 그만큼 작아집니다. (2)는 이 어림을 부등식으로 쓴 것입니다.

## 증명

:::idea
오른쪽의 적분을 $n$의 함수로 보고 [[legendre-polynomials|르장드르 다항식]]과 같은 점화식과 처음 두 값을 갖는다는 것을 보인다. 점화식은 $c\sin\varphi\,(x + c\cos\varphi)^n$을 미분하면 나온다. 이 함수는 양 끝에서 $0$이기 때문이다. (2)는 피적분함수의 절댓값을 지수함수로 누르고 가우스 적분과 비교한다.
:::

:::hint
$z = x + c\cos\varphi$로 두면 $c^2 (\sin\varphi)^2$을 $x$와 $z$만으로 쓸 수 있다. $c^2 = x^2 - 1$을 쓰라.
:::

:::hint
$c\sin\varphi\,z^n$의 도함수를 $z^{n+1}$, $z^n$, $z^{n-1}$의 일차결합으로 정리하고 $0$에서 $\pi$까지 적분하라.
:::

:::hint
(2)에서는 $|z|^2 = 1 - (1 - x^2)(\sin\varphi)^2$이다. $0 \le \varphi \le \pi/2$에서 $\sin\varphi \ge 2\varphi/\pi$이다.
:::

:::proof
**(1)** 실수 $\varphi$에서 $z(\varphi) = x + c\cos\varphi$로 두고, $0$ 이상인 정수 $n$에서
$$
I_n = \int_0^\pi z(\varphi)^n\,d\varphi
$$
라 하자. $z$는 연속미분가능하고 $z'(\varphi) = -c\sin\varphi$이다. 곱의 법칙([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5))과 귀납법으로, $n \ge 1$에서 $z^n$의 도함수는 $n z^{n-1}z'$이다. $n \ge 1$에 대하여
$$
G(\varphi) = c\sin\varphi\;z(\varphi)^n
$$
으로 두면 $c\cos\varphi = z - x$이므로
$$
\begin{aligned}
G'(\varphi) &= c\cos\varphi\;z^n \\
&\quad - n\,c^2(\sin\varphi)^2 z^{n-1} \\
&= (z - x)z^n \\
&\quad - n\,c^2(\sin\varphi)^2 z^{n-1}
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
c^2(\sin\varphi)^2 &= c^2 - (c\cos\varphi)^2 \\
&= x^2 - 1 - (z - x)^2 \\
&= -(z^2 - 2xz + 1)
\end{aligned}
$$
이므로
$$
\begin{aligned}
G'(\varphi) &= (n + 1)z^{n+1} \\
&\quad - (2n + 1)x\,z^n + n\,z^{n-1}
\end{aligned}
$$
이다. $\sin 0 = \sin\pi = 0$이므로 $G(0) = G(\pi) = 0$이다. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해 $G'$의 $0$에서 $\pi$까지의 적분은 $0$이고, 적분의 선형성으로
$$
\begin{aligned}
&(n + 1)I_{n+1} \\
&\quad = (2n + 1)x\,I_n - n\,I_{n-1} \qquad (n \ge 1)
\end{aligned}
$$
이다. 또 $I_0 = \pi$이고, $\int_0^\pi \cos\varphi\,d\varphi = \sin\pi - \sin 0 = 0$이므로 $I_1 = \pi x$이다. 그러므로 $\frac{1}{\pi}I_0 = 1 = \operatorname{Leg}_0(x)$, $\frac{1}{\pi}I_1 = x = \operatorname{Leg}_1(x)$이고, [[legendre-polynomials|르장드르 다항식]]의 (4)에 의해 $\frac{1}{\pi}I_n$과 $\operatorname{Leg}_n(x)$는 같은 점화식을 만족한다. 귀납법으로 모든 $n$에서 $\frac{1}{\pi}I_n = \operatorname{Leg}_n(x)$이다.

(i)에서는 $c = i\sqrt{1 - x^2}$으로 잡는다. $c^2 = -(1 - x^2) = x^2 - 1$이다. (ii)에서는 $c = \sqrt{x^2 - 1}$로 잡는다. 이때 $z$의 값은 실수이므로 적분은 실함수의 적분이다.

**(2)** $|x| < 1$, $n \ge 1$이고 $c = i\sqrt{1 - x^2}$이라 하자. $0 \le \varphi \le \pi$에서
$$
\begin{aligned}
|z(\varphi)|^2 &= x^2 + (1 - x^2)(\cos\varphi)^2 \\
&= 1 - (1 - x^2)(\sin\varphi)^2 \\
&\le \exp\bigl(-(1 - x^2)(\sin\varphi)^2\bigr)
\end{aligned}
$$
이다. 마지막 부등식은 모든 실수 $s$에서 $1 + s \le \exp(s)$인 것이다([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)). $a = \frac{n}{2}(1 - x^2)$으로 두면 $a > 0$이고, 양쪽의 제곱근을 $n$제곱하면
$$
|z(\varphi)|^n \le \exp\bigl(-a(\sin\varphi)^2\bigr)
$$
이다. (1)과 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)에 의해
$$
\begin{aligned}
&|\operatorname{Leg}_n(x)| \\
&\quad \le \frac{1}{\pi}\int_0^\pi \exp\bigl(-a(\sin\varphi)^2\bigr)\,d\varphi
\end{aligned}
$$
이다. $\sin(\pi - \varphi) = \sin\varphi$이므로 일차 치환([[change-of-variables|치환적분]]의 (3))에 의해 $\left[\frac{\pi}{2}, \pi\right]$ 위의 적분은 $\left[0, \frac{\pi}{2}\right]$ 위의 적분과 같고, 오른쪽은 $\left[0, \frac{\pi}{2}\right]$ 위의 적분의 $\frac{2}{\pi}$배이다.

$\left[0, \frac{\pi}{2}\right]$에서 $\sin$의 이계도함수 $-\sin$은 $0$ 이하이므로 $\sin$은 이 구간에서 오목하다([[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)). $0 \le \varphi \le \frac{\pi}{2}$일 때 $s = \frac{2\varphi}{\pi}$로 두면 $\varphi = (1 - s)\cdot 0 + s\cdot\frac{\pi}{2}$이므로
$$
\begin{aligned}
\sin\varphi &\ge (1 - s)\sin 0 + s\sin\frac{\pi}{2} \\
&= \frac{2\varphi}{\pi}
\end{aligned}
$$
이다. 따라서 $\lambda = \frac{4a}{\pi^2}$로 두면
$$
\begin{aligned}
|\operatorname{Leg}_n(x)| &\le \frac{2}{\pi}\int_0^{\pi/2}\exp(-\lambda\varphi^2)\,d\varphi \\
&\le \frac{2}{\pi}\int_0^\infty \exp(-\lambda\varphi^2)\,d\varphi \\
&= \frac{1}{\pi}\sqrt{\frac{\pi}{\lambda}}
\end{aligned}
$$
이다. 둘째 부등식은 피적분함수가 양수이기 때문이고([[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)), 마지막 등호는 [[gaussian-integral|가우스 적분]]의 (5)이다. $\frac{\pi}{\lambda} = \frac{\pi^3}{4a} = \frac{\pi^3}{2n(1 - x^2)}$이므로 마지막 값은 $\sqrt{\frac{\pi}{2n(1 - x^2)}}$이다.
:::

## 예시와 반례

:::example[2차에서 직접 계산하기]
$n = 2$이면 $(x + c\cos\varphi)^2 = x^2 + 2xc\cos\varphi + c^2(\cos\varphi)^2$입니다. $0$에서 $\pi$까지의 평균을 내면 $\cos\varphi$의 평균은 $0$, $(\cos\varphi)^2$의 평균은 $\frac{1}{2}$입니다. 따라서 평균은
$$
x^2 + \tfrac{1}{2}(x^2 - 1) = \tfrac{1}{2}(3x^2 - 1)
$$
이고 $\operatorname{Leg}_2(x)$와 같습니다. 결과에 $c$가 아니라 $c^2$만 나타나므로 $c$와 $-c$ 가운데 어느 것을 골라도 됩니다.
:::

:::example[가운데 점에서의 크기]
$x = 0$이면 (1)의 (i)은 $i^n(\cos\varphi)^n$의 평균입니다. (2)는 $|\operatorname{Leg}_n(0)| \le \sqrt{\frac{\pi}{2n}}$이라고 말합니다. $n = 4$이면 왼쪽은 $\frac{3}{8} = 0.375$이고 오른쪽은 약 $0.627$입니다.
:::

:::counterexample[구간 전체에서 한꺼번에 작아지지는 않는다]
(2)의 오른쪽은 $x$가 $1$이나 $-1$에 가까워지면 한없이 커집니다. 증명이 거칠어서만은 아닙니다. 모든 $n$에서 $\operatorname{Leg}_n(1) = 1$이므로, $n$이 커질 때 $0$으로 가면서 $[-1, 1]$의 모든 $x$에서 통하는 상계는 없습니다.
:::

## 확인 질문

:::check[왜 c 의 부호를 정하지 않아도 되는가?]
$\varphi$를 $\pi - \varphi$로 바꾸면 $\cos\varphi$의 부호가 바뀌고 적분 구간은 그대로입니다. 그래서 $c$로 계산한 적분과 $-c$로 계산한 적분이 같습니다. 증명에서도 $c$는 $c^2 = x^2 - 1$을 통해서만 결과에 들어갑니다.
:::

:::check[라플라스 적분만으로 크기가 1 이하임을 알 수 있는가?]
$|x| \le 1$이면 그렇습니다. $|x + i\sqrt{1 - x^2}\cos\varphi|^2 = 1 - (1 - x^2)(\sin\varphi)^2 \le 1$이므로 $n$제곱의 절댓값도 $1$ 이하이고, 그 평균의 절댓값도 $1$ 이하입니다. [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (3)과 같은 부등식을 다른 길로 얻은 것입니다.
:::
