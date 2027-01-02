---
title: 하이젠베르크 불확정성 부등식
title_en: The Heisenberg Uncertainty Inequality
aliases: [불확정성 원리, 하이젠베르크 부등식, Heisenberg uncertainty principle, Heisenberg inequality]
kind: theorem
field: harmonic-analysis
msc: ["42A38", "26D10"]
level: undergrad
summary: "급감소함수가 한 점 둘레에 몰려 있는 정도와 그 푸리에 변환이 한 점 둘레에 몰려 있는 정도를 함께 원하는 만큼 줄일 수 없다는 부등식이다. 등호는 진동을 곱하고 옮긴 가우스 함수의 상수배에서만 성립한다."
requires: [complex-number, complex-field, complex-conjugate, complex-exponential-function, addition-law-of-complex-exponential, modulus-of-complex-number, complex-triangle-inequality, derivative-of-complex-valued-function, properties-of-integral-of-complex-valued-function, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, function-of-moderate-decrease, rapidly-decreasing-function, fourier-transform, fourier-transform-symmetries, fourier-transform-and-derivatives, fourier-transform-of-rapidly-decreasing-functions, fourier-transform-of-gaussian, fourier-transform-examples, plancherel-formula]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "24장 Uncertainty principles, Theorem 24.4 (p.144), Example 24.5 와 식 (24.2) (p.145), Remark 24.6 의 1번, 2번 (pp.145–146)"
    checked: original
    note: "(1)은 출처 식 (24.2)에서 중심 α, β 를 실수로 둔 것이다. 출처는 변환의 지수에 2π 를 넣지 않으므로 상수가 ¼ 이고 변환 쪽 적분에 1/(2π) 가 붙는다. 눈금을 맞추면 이 항목의 1/(16π²) 이 된다. 출처는 위치 연산자와 운동량 연산자의 교환자에 대한 부등식(Theorem 24.4)에서 이것을 얻고, Remark 24.6 의 2번에서 부분적분과 코시–슈바르츠 부등식을 쓰는 더 직접적인 증명을 가리킨다. 이 항목은 2번처럼 부분적분을 쓰되, 코시–슈바르츠 부등식 대신 제곱의 적분이 0 이상이라는 것을 쓴다. (2)는 출처 Remark 24.6 의 1번이다. 출처는 증명을 적지 않는다. 예시 '폭이 다른 가우스 함수'는 1번의 함수에서 두 중심을 0 으로, γ 를 πs 로 둔 것이다. 출처는 p.145 에서 양자역학에서는 f 의 L² 노름을 1 로 맞춘다고 적는데, 확인 질문 'f 에 상수를 곱하면 부등식은 어떻게 달라지는가?'의 N = 1 이 같은 맞춤이다."
  - ref: limani-uncertainty-principle
    loc: "4.2절 The Heisenberg-Uncertainty principle, Theorem 4.2 (p.77)과 그 증명 (pp.77–78)"
    checked: original
    note: "출처도 급감소함수로 진술한다. 옮기기로 중심을 0 으로 맞춘 뒤 플랑셰렐 정리로 변환 쪽 적분을 도함수의 적분으로 바꾸고 교환자를 계산한다. 중심을 맞추는 것과 플랑셰렐 공식을 쓰는 것은 (1)의 증명과 같다. 직관의 첫 문장은 출처 p.77 에 있다. 출처의 부등식에는 정규화에서 나오는 1/(2π) 가 적혀 있지 않다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 급감소함수는 [[rapidly-decreasing-function|급감소함수]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]]의 것이다. $f : \mathbb{R} \to \mathbb{C}$가 급감소함수이고 $a$, $b$가 실수라 하자.
$$
\begin{aligned}
N &= \int_{-\infty}^{\infty} |f(x)|^2\,dx, \\
V &= \int_{-\infty}^{\infty} (x - a)^2\,|f(x)|^2\,dx, \\
W &= \int_{-\infty}^{\infty} (\xi - b)^2\,|\mathsf{F}f(\xi)|^2\,d\xi
\end{aligned}
$$
로 두면 세 이상적분은 수렴하고 다음이 성립한다.

1. (**불확정성 부등식**)
   $$
   V\,W \ge \frac{N^2}{16\pi^2}
   $$
   이다.
2. (등호) (1)에서 등호가 성립하는 것은 정확히 복소수 $C$와 양의 실수 $s$가 있어 모든 실수 $x$에서
   $$
   \begin{aligned}
   f(x) &= C\exp(2\pi i b x) \\
   &\qquad \cdot \exp\bigl(-\pi s(x - a)^2\bigr)
   \end{aligned}
   $$
   일 때이다. $C = 0$이면 $f$는 영함수이고 (1)의 양쪽은 모두 $0$이다.
:::

:::english
Complex numbers, $i$, the convention of writing a real number where a complex number is expected, the modulus and the complex exponential function $\exp$ are those of their entries. The improper integral $\int_{-\infty}^{\infty}$, rapidly decreasing functions, and the Fourier transform $\mathsf{F}f$ are those of the corresponding entries. Let $f : \mathbb{R} \to \mathbb{C}$ be a rapidly decreasing function and let $a$, $b$ be real numbers. Put
$$
\begin{aligned}
N &= \int_{-\infty}^{\infty} |f(x)|^2\,dx, \\
V &= \int_{-\infty}^{\infty} (x - a)^2\,|f(x)|^2\,dx, \\
W &= \int_{-\infty}^{\infty} (\xi - b)^2\,|\mathsf{F}f(\xi)|^2\,d\xi.
\end{aligned}
$$
These three improper integrals converge, and the following hold.

1. (**Uncertainty inequality**)
   $$
   V\,W \ge \frac{N^2}{16\pi^2}.
   $$
2. (Equality) Equality holds in (1) precisely when there are a complex number $C$ and a positive real number $s$ such that for every real $x$
   $$
   \begin{aligned}
   f(x) &= C\exp(2\pi i b x) \\
   &\qquad \cdot \exp\bigl(-\pi s(x - a)^2\bigr).
   \end{aligned}
   $$
   If $C = 0$ then $f$ is the zero function and both sides of (1) are $0$.
:::

## 직관

이 부등식은 물리학자 하이젠베르크의 이름으로 불리고, 양자역학의 초석 가운데 하나로 꼽힙니다. 여기서는 함수와 그 변환에 대한 수학의 부등식으로만 다룹니다. 입자의 위치와 운동량으로 읽는 꼴은 [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]에 있습니다.

$f$가 영함수가 아닐 때 $V/N$은 $|f(x)|^2$을 무게로 하여 $(x - a)^2$을 평균한 것입니다. $|f|^2$이 $a$ 둘레에 몰려 있을수록 작습니다. [[plancherel-formula|플랑셰렐 공식]]에 의해 $|\mathsf{F}f|^2$의 적분도 $N$이므로, $W/N$은 변환이 $b$ 둘레에 몰려 있는 정도를 같은 방법으로 잰 것입니다. (1)은 두 값의 곱이 $\frac{1}{16\pi^2}$보다 작을 수 없다는 뜻입니다. 하나를 줄이면 다른 하나의 아래 한계가 올라갑니다.

왜 그럴까요? 변환 쪽의 $\xi$를 곱하는 일은 함수 쪽에서는 미분입니다. $f$가 좁은 곳에 몰려 있으면서 $N$을 유지하려면 가파르게 오르내려야 하고, 도함수가 크면 변환은 멀리까지 퍼집니다. 증명은 $xf(x)$와 $f'(x)$를 한 식에 넣어 이 두 가지를 견줍니다.

$a$와 $b$는 아무 실수나 됩니다. 중심을 어디로 잡아도 부등식이 성립하므로, $V$와 $W$를 가장 작게 하는 중심에서도 성립합니다.

## 증명

:::idea
옮기고 진동을 곱해 $a = b = 0$으로 만든다. 모든 실수 $\lambda$에서 $|\lambda x h(x) + h'(x)|^2$의 적분은 $0$ 이상이다. 전개하면 $\lambda$의 이차식이고, 가운데 항은 부분적분으로 $-\lambda N$이 된다.
:::

:::hint
이차식에 $4V$를 곱해 완전제곱으로 고치면 부등식과 등호 조건을 한꺼번에 읽을 수 있습니다.
:::

:::proof
$(x - a)f(x)$와 $(\xi - b)\mathsf{F}f(\xi)$는 급감소함수의 상수배의 합이므로 급감소한다([[rapidly-decreasing-function|급감소함수]]의 (2), (3)의 (ii), [[fourier-transform-of-rapidly-decreasing-functions|급감소함수의 푸리에 변환]]의 (3)). 따라서 이들과 $f$의 절댓값의 제곱은 알맞게 감소하고([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)), 세 이상적분은 수렴한다.

**중심을 0 으로 옮기기.** $f_a(x) = f(x + a)$, $h(x) = \exp(-2\pi i b x)f_a(x)$로 두자. $h$는 급감소한다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $|h(x)| = |f(x + a)|$이므로 치환에 의해([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i))
$$
\begin{aligned}
\int_{-\infty}^{\infty} |h(x)|^2\,dx &= N, \\
\int_{-\infty}^{\infty} x^2|h(x)|^2\,dx &= V
\end{aligned}
$$
이다. [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (1), (2)에 의해
$$
\begin{aligned}
|\mathsf{F}h(\xi)| &= |\mathsf{F}(f_a)(\xi + b)| \\
&= |\mathsf{F}f(\xi + b)|
\end{aligned}
$$
이므로 $\int_{-\infty}^{\infty} \xi^2|\mathsf{F}h(\xi)|^2\,d\xi = W$이다.

**변환 쪽을 도함수로 바꾸기.** $h'$은 급감소하고 $\mathsf{F}(h')(\xi) = 2\pi i\xi\,\mathsf{F}h(\xi)$이다([[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (1)). [[plancherel-formula|플랑셰렐 공식]]의 (1)을 $h'$에 쓰면
$$
\begin{aligned}
&\int_{-\infty}^{\infty} |h'(x)|^2\,dx \\
&\quad = 4\pi^2\int_{-\infty}^{\infty} \xi^2|\mathsf{F}h(\xi)|^2\,d\xi \\
&\quad = 4\pi^2 W
\end{aligned}
$$
이다.

**부분적분.** $v = h\overline{h}$로 두면 $v(x) = |h(x)|^2$이고, 곱의 법칙과 $(\overline{h})' = \overline{h'}$에 의해 $v' = h'\overline{h} + h\overline{h'} = 2\operatorname{Re}(h\overline{h'})$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5), [[complex-conjugate]]의 (3)). $x\,v(x)$는 알맞게 감소하는 함수 $xh(x)$와 $\overline{h(x)}$의 곱이므로 알맞게 감소하고, 두 끝값은 $0$이다([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (4)). $v$의 이상적분은 $N$으로 수렴하므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (5)에 의해
$$
\begin{aligned}
&2\int_{-\infty}^{\infty} x\operatorname{Re}\bigl(h(x)\overline{h'(x)}\bigr)\,dx \\
&\quad = \int_{-\infty}^{\infty} x\,v'(x)\,dx = -N
\end{aligned}
$$
이다.

**이차식.** $\lambda$를 실수라 하고
$$
E(\lambda) = \int_{-\infty}^{\infty} |\lambda x h(x) + h'(x)|^2\,dx
$$
로 두자. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)로 제곱을 전개하고 위의 식들을 넣으면
$$
E(\lambda) = \lambda^2 V - \lambda N + 4\pi^2 W
$$
이다. 따라서
$$
\begin{aligned}
4V\,E(\lambda) &= (2\lambda V - N)^2 \\
&\qquad + \bigl(16\pi^2 V W - N^2\bigr)
\end{aligned}
$$
이다. 이 등식을 완전제곱 식이라 부르자. $E(\lambda) \ge 0$이다.

**(1).** $f$가 영함수이면 양쪽이 $0$이다. $f$가 영함수가 아니면 $h$도 영함수가 아니고, $V > 0$이다. 만일 $V = 0$이면 연속이고 $0$ 이상인 함수 $x^2|h(x)|^2$의 적분이 모든 닫힌구간에서 $0$이므로([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (ii)) 이 함수는 영함수이고([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (5)), $x \ne 0$에서 $h(x) = 0$이며 $h$는 연속이므로 $h(0) = 0$이 되기 때문이다. 완전제곱 식에 $\lambda = \frac{N}{2V}$를 넣으면 $16\pi^2 V W - N^2 = 4V\,E(\lambda) \ge 0$이다.

**(2).** $f$가 영함수이면 등호가 성립하고 $C = 0$인 꼴이다. $f$가 영함수가 아니라 하자.

등호가 성립한다고 하자. $\lambda = \frac{N}{2V}$로 두면 $N > 0$이므로([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (5)) $\lambda > 0$이고, 완전제곱 식에 의해 $E(\lambda) = 0$이다. $|\lambda x h(x) + h'(x)|^2$은 연속이므로 위와 같은 까닭으로 모든 $x$에서 $h'(x) = -\lambda x h(x)$이다. 그러면 $h(x)\exp(\lambda x^2/2)$의 도함수는
$$
\bigl(h'(x) + \lambda x h(x)\bigr)\exp(\lambda x^2/2) = 0
$$
이므로 이 함수는 상수함수이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)–(8)). 그 값을 $C_0$, $s = \frac{\lambda}{2\pi}$라 하면 $h(x) = C_0\exp(-\pi s x^2)$이다. $f(x) = \exp(2\pi i b(x - a))\,h(x - a)$이므로 $C = C_0\exp(-2\pi i a b)$로 두면 (2)의 꼴이다.

거꾸로 $f$가 (2)의 꼴이고 $C \ne 0$이라 하자. $h(x) = C\exp(2\pi i a b)\exp(-\pi s x^2)$이므로 $\lambda = 2\pi s$에서 $\lambda x h(x) + h'(x) = 0$이고 $E(\lambda) = 0$이다. 완전제곱 식의 왼쪽은 $0$이고, 오른쪽의 두 항은 (1)에 의해 모두 $0$ 이상이므로 둘 다 $0$이다. 따라서 $16\pi^2 V W = N^2$이다.
:::

## 예시와 반례

:::example[폭이 다른 가우스 함수]
$s > 0$이고 $f(x) = \exp(-\pi s x^2)$, $a = b = 0$이라 합시다. $x \cdot x\exp(-2\pi s x^2)$에 부분적분을 쓰면 $V = \frac{N}{4\pi s}$입니다. [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)에 의해 $\mathsf{F}f(\xi) = \frac{1}{\sqrt{s}}\exp(-\pi\xi^2/s)$이고, $|\mathsf{F}f|^2$의 적분도 $N$이므로 같은 계산으로 $W = \frac{sN}{4\pi}$입니다. 곱은
$$
V\,W = \frac{N^2}{16\pi^2}
$$
으로 $s$에 상관없이 등호가 성립합니다. $s$를 키우면 $V$는 줄고 $W$는 같은 비율로 커집니다.
:::

:::example[등호가 성립하지 않는 급감소함수]
$f(x) = x\exp(-\pi x^2)$, $a = b = 0$이라 합시다. 부분적분을 되풀이하면
$$
\begin{aligned}
N &= \int_{-\infty}^{\infty} x^2\exp(-2\pi x^2)\,dx \\
&= \frac{1}{4\sqrt{2}\,\pi}, \\
V &= \int_{-\infty}^{\infty} x^4\exp(-2\pi x^2)\,dx \\
&= \frac{3}{16\sqrt{2}\,\pi^2}
\end{aligned}
$$
이고, [[fourier-transform-examples|푸리에 변환의 예]]의 (3)에 의해 $|\mathsf{F}f(\xi)| = |f(\xi)|$이므로 $W = V$입니다. $V = \frac{3N}{4\pi}$이므로 $V\,W = 9 \cdot \frac{N^2}{16\pi^2}$으로, (1)의 오른쪽의 $9$배입니다.
:::

:::counterexample[한쪽만 보면 얼마든지 작아지는 예]
위의 '폭이 다른 가우스 함수'에서 $V/N = \frac{1}{4\pi s}$은 $s$를 키우면 얼마든지 $0$에 가까워지고, $W/N = \frac{s}{4\pi}$는 $s$를 줄이면 얼마든지 $0$에 가까워집니다. (1)이 막는 것은 둘이 함께 작아지는 것입니다. 두 값이 모두 $\frac{1}{4\pi}$보다 작을 수는 없습니다.
:::

:::counterexample[중심을 옮기면 등호가 깨지는 예]
$f(x) = \exp(-\pi x^2)$은 $a = b = 0$에서 등호를 주지만 $a = 1$, $b = 0$으로 두면 등호가 성립하지 않습니다. 이때 $xf(x)^2$은 홀함수이므로 $V = \int_{-\infty}^{\infty} (x^2 + 1)f(x)^2\,dx = \frac{N}{4\pi} + N$이고 $W = \frac{N}{4\pi}$입니다. 곱은 $\frac{N^2}{16\pi^2}$보다 $\frac{N^2}{4\pi}$만큼 큽니다.
:::

## 확인 질문

:::check[f 가 영함수가 아니면 V 나 W 가 0 일 수 있는가?]
그럴 수 없습니다. $N > 0$이므로 (1)의 오른쪽이 양수이고, $V\,W > 0$이면 $V$와 $W$는 모두 $0$이 아닙니다. $|f|^2$이 한 점에 완전히 몰려 있을 수는 없습니다.
:::

:::check[f 에 상수를 곱하면 부등식은 어떻게 달라지는가?]
달라지는 것이 없습니다. $f$를 $wf$로 바꾸면 $N$, $V$, $W$가 모두 $|w|^2$배가 되고, (1)의 양쪽은 모두 $|w|^4$배가 됩니다. 그래서 $N = 1$인 함수만 생각해도 되고, 그때 (1)은 $V\,W \ge \frac{1}{16\pi^2}$입니다.
:::
