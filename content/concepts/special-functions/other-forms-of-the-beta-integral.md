---
title: 베타 적분의 다른 꼴
title_en: Other Forms of the Beta Integral
aliases: [베타 함수의 삼각함수 꼴, 베타 함수의 무한구간 꼴, "trigonometric form of the beta integral", "Wallis integrals", "lemniscate integral"]
kind: theorem
field: special-functions
msc: ["33B15"]
level: undergrad
summary: "베타 적분을 치환해 사인과 코사인의 거듭제곱의 적분, 0 부터 무한대까지의 적분, −1 부터 1 까지의 적분으로 고쳐 쓴다. 따름으로 t^(x − 1)/(1 + t) 의 적분이 π/sin(πx) 라는 것, 사인의 거듭제곱의 적분의 감마함수 식, 1/√(1 − x⁴) 의 적분의 값을 얻는다."
requires: [complex-number, complex-field, right-half-plane, complex-power-of-a-positive-real, real-power, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, complex-beta-function, complex-gamma-function, gamma-limit-product, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, derivative-and-monotonicity, chain-rule, intermediate-value-theorem, euler-sine-product-and-reflection-formula, periodicity-of-trigonometric-functions, gamma-duplication-formula, gamma-of-one-half, factorial-from-zero, square-root-exists, improper-and-riemann-integral, improper-integral-on-open-interval, p-integrals, comparison-test-for-improper-integrals]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 1절 The gamma and beta functions, 정의 9.2, p.118; 정리 9.2, p.118–119; 따름정리 9.4, 식 (9.23), p.119; 9장 연습문제 2, p.138"
    checked: original
    note: "이 항목이 출발점으로 삼는 베타 적분의 정의와 감마함수로 쓴 식, 그리고 (2)의 값을 주는 반사 공식이 출처에 있다. 연습문제 2 의 도움말은 (1)의 무한구간 꼴과 (2)의 적분을 적는다. 출처는 (2)의 적분을 유수로 계산해 반사 공식을 얻고, 이 항목은 거꾸로 이미 증명한 반사 공식에서 (2)의 값을 얻는다."
  - ref: mathlib4-special-functions
    loc: "Complex.betaIntegral 의 정의, Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:58; betaIntegral_eq_Gamma_mul_div, Beta.lean:547"
    checked: original
    note: "(4)와 (5)에 쓰는 베타 함수의 정의와 감마함수로 쓴 식의 출처이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 둘, 표시말이 제목과 다른 링크 다섯, 빠진 근거와 연습문제와의 겹침 메모를 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]], 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 이상적분과 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. $\operatorname{Beta}$는 [[complex-beta-function|복소 변수의 베타 함수]], $\mathbb{H}_0$ 위의 $\Gamma$는 [[complex-gamma-function|복소 감마함수]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $0 < \theta < \frac{\pi}{2}$이면 $\sin\theta$와 $\cos\theta$는 양수이므로 그 복소 거듭제곱이 정해진다. 다음이 성립한다.

1. (**삼각함수 꼴과 무한구간 꼴**) $a$, $b \in \mathbb{H}_0$이면 다음 두 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\operatorname{Beta}(a, b) \\
   &\ = 2\int_0^{\pi/2} (\sin\theta)^{2a-1}(\cos\theta)^{2b-1}\,d\theta \\
   &\ = \int_0^\infty t^{a-1}(1 + t)^{-a-b}\,dt
   \end{aligned}
   $$
   이다. 앞의 것은 $(0, \frac{\pi}{2})$ 위의, 뒤의 것은 $(0, \infty)$ 위의 이상적분이다.
2. ($a + b = 1$인 경우) $x$가 $0 < x < 1$인 실수이면 $(0, \infty)$ 위의 다음 이상적분은 수렴하고
   $$
   \int_0^\infty \frac{t^{x-1}}{1 + t}\,dt = \frac{\pi}{\sin(\pi x)}
   $$
   이다.
3. (**$-1$부터 $1$까지의 꼴**) $\alpha$, $\beta$가 $-1$보다 큰 실수이면 $(-1, 1)$ 위의 다음 이상적분은 수렴하고
   $$
   \begin{aligned}
   &\int_{-1}^1 (1 - x)^\alpha(1 + x)^\beta\,dx \\
   &\quad = 2^{\alpha+\beta+1}\,\operatorname{Beta}(\alpha + 1, \beta + 1) \\
   &\quad = 2^{\alpha+\beta+1}\,\frac{\Gamma(\alpha + 1)\,\Gamma(\beta + 1)}{\Gamma(\alpha + \beta + 2)}
   \end{aligned}
   $$
   이다.
4. (**사인의 거듭제곱**) $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   \int_0^{\pi/2} (\sin\theta)^n\,d\theta &= \int_0^{\pi/2} (\cos\theta)^n\,d\theta \\
   &= \frac{\sqrt{\pi}}{2} \cdot \frac{\Gamma\bigl(\frac{n + 1}{2}\bigr)}{\Gamma\bigl(\frac{n}{2} + 1\bigr)}
   \end{aligned}
   $$
   이다. 왼쪽의 두 적분은 닫힌구간 $[0, \frac{\pi}{2}]$ 위의 적분이다.
5. ($1/\sqrt{1 - x^4}$의 적분) $[0, 1)$ 위의 다음 이상적분은 수렴하고
   $$
   \begin{aligned}
   \int_0^1 \frac{dx}{\sqrt{1 - x^4}} &= \frac{1}{4}\,\operatorname{Beta}\Bigl(\frac{1}{4}, \frac{1}{2}\Bigr) \\
   &= \frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, $\mathbb{H}_0$ that of the entry on right half-planes, complex powers of positive numbers those of the entry on complex powers of a positive real, and improper integrals and absolute convergence those of the entry on improper integrals of complex-valued functions. $\operatorname{Beta}$ is that of the entry on the beta function of complex variables, and $\Gamma$ on $\mathbb{H}_0$ that of the entry on the complex gamma function. Cosine and sine are those of the entry on them, $\pi$ is that of the entry on the number pi, and square roots are those of the entry on the existence of square roots. If $0 < \theta < \frac{\pi}{2}$, then $\sin\theta$ and $\cos\theta$ are positive, so their complex powers are defined. The following hold.

1. (Trigonometric form and form on an infinite interval) If $a$, $b \in \mathbb{H}_0$, the following two improper integrals converge absolutely and
   $$
   \begin{aligned}
   &\operatorname{Beta}(a, b) \\
   &\ = 2\int_0^{\pi/2} (\sin\theta)^{2a-1}(\cos\theta)^{2b-1}\,d\theta \\
   &\ = \int_0^\infty t^{a-1}(1 + t)^{-a-b}\,dt .
   \end{aligned}
   $$
   The former is an improper integral on $(0, \frac{\pi}{2})$, the latter on $(0, \infty)$.
2. (The case $a + b = 1$) If $x$ is a real number with $0 < x < 1$, the following improper integral on $(0, \infty)$ converges and
   $$
   \int_0^\infty \frac{t^{x-1}}{1 + t}\,dt = \frac{\pi}{\sin(\pi x)} .
   $$
3. (The form from $-1$ to $1$) If $\alpha$ and $\beta$ are real numbers greater than $-1$, the following improper integral on $(-1, 1)$ converges and
   $$
   \begin{aligned}
   &\int_{-1}^1 (1 - x)^\alpha(1 + x)^\beta\,dx \\
   &\quad = 2^{\alpha+\beta+1}\,\operatorname{Beta}(\alpha + 1, \beta + 1) \\
   &\quad = 2^{\alpha+\beta+1}\,\frac{\Gamma(\alpha + 1)\,\Gamma(\beta + 1)}{\Gamma(\alpha + \beta + 2)} .
   \end{aligned}
   $$
4. (Powers of the sine) For every integer $n$ at least $0$
   $$
   \begin{aligned}
   \int_0^{\pi/2} (\sin\theta)^n\,d\theta &= \int_0^{\pi/2} (\cos\theta)^n\,d\theta \\
   &= \frac{\sqrt{\pi}}{2} \cdot \frac{\Gamma\bigl(\frac{n + 1}{2}\bigr)}{\Gamma\bigl(\frac{n}{2} + 1\bigr)} .
   \end{aligned}
   $$
   The two integrals on the left are integrals on the closed interval $[0, \frac{\pi}{2}]$.
5. (The integral of $1/\sqrt{1 - x^4}$) The following improper integral on $[0, 1)$ converges and
   $$
   \begin{aligned}
   \int_0^1 \frac{dx}{\sqrt{1 - x^4}} &= \frac{1}{4}\,\operatorname{Beta}\Bigl(\frac{1}{4}, \frac{1}{2}\Bigr) \\
   &= \frac{\Gamma(1/4)^2}{4\sqrt{2\pi}} .
   \end{aligned}
   $$
:::

## 직관

베타 적분의 두 인수 $u$와 $1 - u$는 합이 $1$인 두 양수입니다. 합이 $1$인 두 양수를 나타내는 방법은 여럿 있습니다. 직각삼각형의 $(\sin\theta)^2$과 $(\cos\theta)^2$으로도, 비율 $\frac{t}{1 + t}$와 $\frac{1}{1 + t}$로도, 선분 위의 위치 $\frac{1 - x}{2}$와 $\frac{1 + x}{2}$로도 쓸 수 있습니다. 어느 것을 고르느냐에 따라 (1)의 두 꼴과 (3)이 나옵니다.

그래서 겉모습이 다른 적분이라도 $u$와 $1 - u$의 거듭제곱의 곱으로 고쳐 쓸 수만 있으면 값은 감마함수로 바로 읽힙니다. (5)의 적분은 $x^4$을 $u$로 놓으면 그렇게 됩니다. 이 적분은 렘니스케이트라는 8자 모양 곡선의 길이에 나오는 것으로, $x^4$ 자리에 $x^2$을 쓴 $\int_0^1 \frac{dx}{\sqrt{1 - x^2}} = \frac{\pi}{2}$의 이웃입니다.

## 증명

:::idea
$u = (\sin\theta)^2$, $u = \frac{t}{1 + t}$, $u = \frac{1 - x}{2}$, $u = x^4$으로 치환한다. (2)는 반사 공식, (4)는 $\Gamma(1/2) = \sqrt{\pi}$를 함께 쓴다.
:::

:::hint
$u = (\sin\theta)^2$이면 $1 - u = (\cos\theta)^2$이고 도함수는 $2\sin\theta\cos\theta$이다. 지수를 모아 보자.
:::

:::hint
(4)의 $(\sin\theta)^n$은 (1)에서 $a$와 $b$를 얼마로 둔 것인가?
:::

:::proof
$a$, $b \in \mathbb{H}_0$에 대하여 $f(u) = u^{a-1}(1 - u)^{b-1}$로 정한 함수를 $f : (0, 1) \to \mathbb{C}$라 하자. [[complex-beta-function|복소 변수의 베타 함수]]의 (1)에 의해 $f$는 연속이고 이상적분이 절대수렴한다. 아래의 치환은 모두 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1)이다. 이것을 $f$와 $|f|$에 쓰면, 치환한 함수의 이상적분도 절대수렴한다.

**1단계: (1)의 첫 등식.** $(0, \frac{\pi}{2})$에서 $\varphi(\theta) = (\sin\theta)^2$으로 두자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄법칙]]에 의해 $\varphi$는 연속미분가능하고 $\varphi'(\theta) = 2\sin\theta\cos\theta$이며, [[definition-of-pi|원주율]]의 (2)의 (ii)와 (3)의 (i)에 의해 이 값은 양수이다. 따라서 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\varphi$는 순증가이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $1 - \varphi(\theta) = (\cos\theta)^2 > 0$이므로 $\varphi$의 값은 $(0, 1)$에 들고, $\sin 0 = 0$, $\sin\frac{\pi}{2} = 1$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)을 $[0, \frac{\pi}{2}]$ 위의 $(\sin\theta)^2$에 쓰면 $(0, 1)$의 모든 수가 $\varphi$의 값이다.

[[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i)과 (iii)에 의해
$$
\begin{aligned}
&f(\varphi(\theta))\,\varphi'(\theta) \\
&\ = (\sin\theta)^{2a-2}(\cos\theta)^{2b-2} \\
&\qquad \cdot 2\sin\theta\cos\theta \\
&\ = 2(\sin\theta)^{2a-1}(\cos\theta)^{2b-1}
\end{aligned}
$$
이므로 첫 등식이 나온다.

**2단계: (1)의 둘째 등식.** $(0, \infty)$에서 $\psi(t) = \frac{t}{1 + t} = 1 - \frac{1}{1 + t}$로 두자. $\psi'(t) = (1 + t)^{-2} > 0$이고 $\psi$의 값은 $(0, 1)$에 들며, $u \in (0, 1)$은 $t = \frac{u}{1 - u}$에서의 값이다. $1 - \psi(t) = (1 + t)^{-1}$이므로 같은 항목의 (3)에 의해
$$
\begin{aligned}
&f(\psi(t))\,\psi'(t) \\
&\ = t^{a-1}(1 + t)^{1-a}(1 + t)^{1-b}(1 + t)^{-2} \\
&\ = t^{a-1}(1 + t)^{-a-b}
\end{aligned}
$$
이다.

**3단계: (2).** (1)에서 $a = x$, $b = 1 - x$로 두면 적분은 $\operatorname{Beta}(x, 1 - x)$이다. [[complex-beta-function|복소 변수의 베타 함수]]의 (4)와 $\mathsf{G}(1) = 1$([[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (6)의 (ii))에 의해 이것은 $\Gamma(x)\,\Gamma(1 - x)$이고, $x$는 정수가 아니므로 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (5)에 의해 $\pi/\sin(\pi x)$이다.

**4단계: (3).** $a = \alpha + 1$, $b = \beta + 1$은 양수이다. $h(x) = (1 - x)^\alpha(1 + x)^\beta$로 정한 함수를 $h : (-1, 1) \to \mathbb{C}$라 하자. $1 - 2u \in (-1, 1)$인 것은 정확히 $u \in (0, 1)$일 때이고
$$
\begin{aligned}
h(1 - 2u) &= (2u)^\alpha(2 - 2u)^\beta \\
&= 2^{\alpha+\beta} f(u)
\end{aligned}
$$
이다. 치환과 부분적분의 (2)를 $m = -2$, $k = 1$로 쓰면 $h$의 이상적분은 수렴하고 값은 $2 \cdot 2^{\alpha+\beta}\operatorname{Beta}(\alpha + 1, \beta + 1)$이다. 마지막 꼴은 베타 함수의 (4)이다.

**5단계: (4).** (1)에서 $a = \frac{n + 1}{2}$, $b = \frac{1}{2}$로 두면 $2a - 1 = n$, $2b - 1 = 0$이므로 $(0, \frac{\pi}{2})$ 위의 $(\sin\theta)^n$의 이상적분은
$$
\begin{aligned}
&\frac{1}{2}\,\operatorname{Beta}\Bigl(\frac{n + 1}{2}, \frac{1}{2}\Bigr) \\
&\quad = \frac{1}{2} \cdot \frac{\Gamma\bigl(\frac{n + 1}{2}\bigr)\,\Gamma\bigl(\frac{1}{2}\bigr)}{\Gamma\bigl(\frac{n}{2} + 1\bigr)}
\end{aligned}
$$
이고, [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)에 의해 $\Gamma(1/2) = \sqrt{\pi}$이다. $(\sin\theta)^n$은 $[0, \frac{\pi}{2}]$에서 연속이므로 [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)의 (iii)에 의해 이 값은 닫힌구간 위의 적분과 같다. 코사인의 적분은 $a = \frac{1}{2}$, $b = \frac{n + 1}{2}$로 둔 것이고, 베타 함수의 대칭에 의해 값이 같다.

**6단계: (5).** $a = \frac{1}{4}$, $b = \frac{1}{2}$로 두자. $(0, 1)$에서 $\chi(x) = x^4$은 연속미분가능하고 순증가하며 값 전체의 집합은 $(0, 1)$이다([[real-power]]의 (3)). $\chi'(x) = 4x^3$이고 $f(x^4) = x^{-3}(1 - x^4)^{-1/2}$이므로
$$
\begin{aligned}
\operatorname{Beta}\Bigl(\frac{1}{4}, \frac{1}{2}\Bigr) &= \int_0^1 f(x^4) \cdot 4x^3\,dx \\
&= 4\int_0^1 \frac{dx}{\sqrt{1 - x^4}}
\end{aligned}
$$
이다. 이것은 $(0, 1)$ 위의 이상적분이다. $1/\sqrt{1 - x^4}$은 $[0, 1)$에서 연속이므로 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)에 의해 $[\frac{1}{2}, 1)$ 위의 이상적분이 수렴하고, 여기에 $[0, \frac{1}{2}]$ 위의 적분을 더한 $[0, 1)$ 위의 이상적분도 수렴한다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (4)에 의해 두 값은 같다.

[[gamma-duplication-formula|감마함수의 배가 공식]]의 (2)를 $s = \frac{1}{4}$에 쓰면 $\Gamma(\frac{1}{4})\,\Gamma(\frac{3}{4}) = \sqrt{2}\,\sqrt{\pi}\,\Gamma(\frac{1}{2}) = \sqrt{2}\,\pi$이다. 따라서
$$
\begin{aligned}
\frac{1}{4}\,\operatorname{Beta}\Bigl(\frac{1}{4}, \frac{1}{2}\Bigr) &= \frac{\Gamma(1/4)\,\sqrt{\pi}}{4\,\Gamma(3/4)} \\
&= \frac{\Gamma(1/4)^2\,\sqrt{\pi}}{4\sqrt{2}\,\pi} \\
&= \frac{\Gamma(1/4)^2}{4\sqrt{2\pi}}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[(4)의 짝수와 홀수]
$k$를 $0$ 이상인 정수라 합시다. $n = 2k$이면 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)에 의해 $\Gamma(k + \frac{1}{2}) = \frac{(2k)!\,\sqrt{\pi}}{4^k\,k!}$이고 $\Gamma(k + 1) = k!$이므로
$$
\int_0^{\pi/2} (\sin\theta)^{2k}\,d\theta = \frac{\pi}{2} \cdot \frac{(2k)!}{4^k\,(k!)^2}
$$
입니다. $n = 2k + 1$이면 분자는 $\Gamma(k + 1) = k!$, 분모는 $\Gamma(k + \frac{3}{2}) = \frac{(2k + 2)!\,\sqrt{\pi}}{4^{k+1}\,(k + 1)!}$이므로
$$
\int_0^{\pi/2} (\sin\theta)^{2k+1}\,d\theta = \frac{4^k\,(k!)^2}{(2k + 1)!}
$$
입니다. $n = 0, 1, 2, 3$에서의 값은 차례로 $\frac{\pi}{2}$, $1$, $\frac{\pi}{4}$, $\frac{2}{3}$입니다. $n$이 짝수이면 $\pi$가 나오고 홀수이면 유리수입니다.
:::

:::example[$x = \frac{1}{2}$인 (2)]
(2)에서 $x = \frac{1}{2}$로 두면
$$
\int_0^\infty \frac{dt}{\sqrt{t}\,(1 + t)} = \frac{\pi}{\sin(\pi/2)} = \pi
$$
입니다. (1)의 삼각함수 꼴로 보면 $\operatorname{Beta}(\frac{1}{2}, \frac{1}{2}) = 2\int_0^{\pi/2} d\theta = \pi$이므로 같은 값이 눈에 보입니다.
:::

:::counterexample[$x = 1$에서의 (2)의 적분]
(2)에서 $x$를 $1$로 바꾸면 적분은 $\int_0^\infty \frac{dt}{1 + t}$입니다. $t \ge 1$이면 $\frac{1}{1 + t} \ge \frac{1}{2t}$이고 [[p-integrals|p-적분]]의 (1)에 의해 $\frac{1}{t}$의 $[1, \infty)$ 위의 이상적분은 $\infty$로 발산하므로, [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]에 의해 이 적분도 발산합니다. 오른쪽도 $\sin\pi = 0$이 분모가 되어 뜻이 없습니다. $x = 0$이면 $0$ 쪽에서 $\frac{1}{t(1 + t)}$가 발산합니다.
:::

## 확인 질문

:::check[$\int_{-1}^1 (1 - x^2)^n\,dx$의 값]
$n$이 $0$ 이상인 정수일 때 $\int_{-1}^1 (1 - x^2)^n\,dx$를 계승으로 나타내고, $n = 1$에서 직접 적분한 값과 비교하십시오.

**답.** $(1 - x^2)^n = (1 - x)^n(1 + x)^n$이므로 (3)에서 $\alpha = \beta = n$으로 두면
$$
\begin{aligned}
&\int_{-1}^1 (1 - x^2)^n\,dx \\
&\quad = \frac{2^{2n+1}\,(n!)^2}{(2n + 1)!}
\end{aligned}
$$
입니다. $n = 1$이면 $\frac{8}{6} = \frac{4}{3}$이고, 직접 적분해도 $2 - \frac{2}{3} = \frac{4}{3}$입니다.
:::

:::check[$\sqrt{t}/(1 + t)^2$의 적분]
$\int_0^\infty \frac{\sqrt{t}}{(1 + t)^2}\,dt$의 값을 구하십시오.

**답.** (1)의 무한구간 꼴에서 $a - 1 = \frac{1}{2}$, $a + b = 2$, 곧 $a = \frac{3}{2}$, $b = \frac{1}{2}$인 경우입니다. 값은
$$
\begin{aligned}
\operatorname{Beta}\Bigl(\frac{3}{2}, \frac{1}{2}\Bigr) &= \frac{\Gamma(3/2)\,\Gamma(1/2)}{\Gamma(2)} \\
&= \frac{\sqrt{\pi}}{2} \cdot \sqrt{\pi} = \frac{\pi}{2}
\end{aligned}
$$
입니다.
:::
