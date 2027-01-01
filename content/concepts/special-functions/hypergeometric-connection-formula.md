---
title: 초기하함수의 접속 공식
title_en: The Connection Formula for the Hypergeometric Function
aliases: [초기하함수의 연결 공식, z 에서 1−z 로의 접속 공식, "connection formula for the hypergeometric function", "hypergeometric connection coefficients"]
kind: theorem
field: special-functions
msc: ["33C05"]
level: undergrad
summary: "0 에서의 초기하급수를 1 에서의 두 해의 일차결합으로 쓰고 그 계수를 감마함수로 구한다. 실수 매개변수에서 x 가 1 로 갈 때의 값과 도함수의 크기를 비교해 증명한 뒤, 매개변수에 대한 정칙성과 일치 정리로 모든 복소 매개변수에 넓힌다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-power-of-a-positive-real, complex-exponential-function, definition-of-pi, principal-logarithm, complex-derivative, complex-derivative-rules, limits-of-exponential-logarithm-and-powers, one-sided-limit, compact-subsets-of-complex-plane, series-of-holomorphic-functions, right-half-plane, star-shaped-open-set, identity-theorem, rising-factorial, gamma-limit-product, extended-gamma-function, euler-sine-product-and-reflection-formula, hypergeometric-series, hypergeometric-series-on-the-unit-circle, gauss-summation-theorem, pfaff-and-euler-transformations, solutions-of-the-hypergeometric-equation, hypergeometric-series-examples]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 3절, 정리 9.12 (가우스의 합 공식), p.131–132; 따름정리 9.10 의 식 (9.45) (오일러 변환), p.129–130; 9장 연습문제 6 의 (a), p.139"
    checked: original
    note: "출처에서 온 것은 증명의 재료이다. 1 에서의 값은 정리 9.12, 도함수의 크기는 (9.45)와 정리 9.12, 연습문제 6 의 (a)는 x 를 고정할 때 합이 매개변수의 해석함수라는 것을 보이라고 한다. (1)은 세 매개변수가 한 변수의 정함수인 꼴로 직접 증명한다. (2), (3)의 접속 공식과 (4)의 극한은 출처에 나오지 않는다."
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, Problem 4.15 (Hypergeometric equation), p.128"
    checked: original
    note: "출처의 문제는 특이점을 모두 분류하고 0 에서의 두 해를 구하라고 한다. 이 항목은 0 에서의 해를 1 에서의 두 해로 잇는 계수를 구한다."
  - ref: koornwinder-orthogonal-polynomials
    loc: "4.1절 Jacobi polynomials, 야코비 다항식의 대칭 뒤의 식, p.7"
    checked: original
    note: "예시 '다항식을 $1$을 중심으로 다시 쓰기'의 식에서 c = α + 1, b = m + α + β + 1 로 둔 것이 출처의 식이다. 출처는 그것을 야코비 다항식의 대칭에서 얻고, 이 항목은 (3)에서 B = 0 인 경우로 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], $\exp$는 [[complex-exponential-function]], $\pi$는 [[definition-of-pi|원주율]], $\operatorname{Log}$는 [[principal-logarithm|주 로그]], 정칙함수와 정함수는 [[complex-derivative|복소 미분]]의 것이다. 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $P$와 $\Gamma$는 [[extended-gamma-function|감마함수의 연장과 극]], ${}_2F_1$과 ${}_2\mathbf{F}_1$은 [[hypergeometric-series|초기하급수]]의 것이다. 왼쪽에서의 극한은 [[one-sided-limit|한쪽 극한]]의 것이고, 복소수값 함수에서는 실수부와 허수부에서 따로 취한다.

$$
L = \{z \in \mathbb{C} : |z| < 1,\ |1 - z| < 1\}
$$
로 두자. $0 < x < 1$인 실수 $x$는 $L$에 속하고, $z \in L$이면 $\operatorname{Re}(1 - z) > 0$이므로 $\operatorname{Log}(1 - z)$가 정해진다. $a$, $b$, $c$를 복소수라 하고 $\delta = c - a - b$로 둔다. 다음이 성립한다.

1. (매개변수를 함께 움직이기) $\alpha$, $\beta$, $\gamma : \mathbb{C} \to \mathbb{C}$가 정함수이고 $|z| < 1$이면, $s$에서의 값이 ${}_2\mathbf{F}_1(\alpha(s), \beta(s); \gamma(s); z)$인 함수는 정함수이다.
2. (**접속 공식, 정규화한 꼴**) 모든 복소수 $a$, $b$, $c$와 $L$의 모든 $z$에서
   $$
   \begin{aligned}
   &\frac{\exp(\pi i\delta) - \exp(-\pi i\delta)}{2\pi i} \\
   &\qquad \cdot {}_2\mathbf{F}_1(a, b; c; z) \\
   &\ = \mathsf{G}(c - a)\,\mathsf{G}(c - b) \\
   &\qquad \cdot {}_2\mathbf{F}_1(a, b; 1 - \delta; 1 - z) \\
   &\quad - \mathsf{G}(a)\,\mathsf{G}(b)\exp\bigl(\delta\operatorname{Log}(1 - z)\bigr) \\
   &\qquad \cdot {}_2\mathbf{F}_1(c - a, c - b; \\
   &\qquad\qquad\quad 1 + \delta; 1 - z)
   \end{aligned}
   $$
   이다.
3. (**접속 공식**) $c \in P$이고 $\delta$가 정수가 아니면 $L$의 모든 $z$에서
   $$
   \begin{aligned}
   &{}_2F_1(a, b; c; z) \\
   &\ = A\;{}_2F_1(a, b; 1 - \delta; 1 - z) \\
   &\quad + B\exp\bigl(\delta\operatorname{Log}(1 - z)\bigr) \\
   &\qquad \cdot {}_2F_1(c - a, c - b; \\
   &\qquad\qquad\quad 1 + \delta; 1 - z), \\
   &A = \Gamma(c)\,\Gamma(\delta)\,\mathsf{G}(c - a)\,\mathsf{G}(c - b), \\
   &B = \Gamma(c)\,\Gamma(-\delta)\,\mathsf{G}(a)\,\mathsf{G}(b)
   \end{aligned}
   $$
   이다. $z$가 실수 $x$이면 $\exp\bigl(\delta\operatorname{Log}(1 - x)\bigr) = (1 - x)^{\delta}$이다.
4. ($1$에서 커지는 크기) $c \in P$이고 $\operatorname{Re}\delta < 0$이면 실수 $x$에 대하여
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} (1 - x)^{-\delta}\;{}_2F_1(a, b; c; x) \\
   &\quad = \Gamma(c)\,\Gamma(-\delta)\,\mathsf{G}(a)\,\mathsf{G}(b)
   \end{aligned}
   $$
   이다. $\delta$가 정수여도 된다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, absolute values those of the entry on the modulus, complex powers of positive numbers those of the entry on complex powers of a positive real, $\exp$ that of the entry on the complex exponential function, $\pi$ that of the entry on the number pi, $\operatorname{Log}$ that of the entry on the principal logarithm, and holomorphic and entire functions those of the entry on complex differentiation. The entire function $\mathsf{G}$ is that of the entry on the limit giving the reciprocal of the gamma function, $P$ and $\Gamma$ are those of the entry on the extension of the gamma function and its poles, and ${}_2F_1$ and ${}_2\mathbf{F}_1$ those of the entry on the hypergeometric series. Limits from the left are those of the entry on one-sided limits, taken separately in the real and imaginary parts for complex-valued functions.

Put
$$
L = \{z \in \mathbb{C} : |z| < 1,\ |1 - z| < 1\} .
$$
Real numbers $x$ with $0 < x < 1$ belong to $L$, and if $z \in L$, then $\operatorname{Re}(1 - z) > 0$, so $\operatorname{Log}(1 - z)$ is defined. Let $a$, $b$, $c$ be complex numbers and put $\delta = c - a - b$. The following hold.

1. (Moving the parameters together) If $\alpha$, $\beta$, $\gamma : \mathbb{C} \to \mathbb{C}$ are entire and $|z| < 1$, then the function with value ${}_2\mathbf{F}_1(\alpha(s), \beta(s); \gamma(s); z)$ at $s$ is entire.
2. (**Connection formula, regularized form**) For all complex numbers $a$, $b$, $c$ and every $z$ in $L$
   $$
   \begin{aligned}
   &\frac{\exp(\pi i\delta) - \exp(-\pi i\delta)}{2\pi i} \\
   &\qquad \cdot {}_2\mathbf{F}_1(a, b; c; z) \\
   &\ = \mathsf{G}(c - a)\,\mathsf{G}(c - b) \\
   &\qquad \cdot {}_2\mathbf{F}_1(a, b; 1 - \delta; 1 - z) \\
   &\quad - \mathsf{G}(a)\,\mathsf{G}(b)\exp\bigl(\delta\operatorname{Log}(1 - z)\bigr) \\
   &\qquad \cdot {}_2\mathbf{F}_1(c - a, c - b; \\
   &\qquad\qquad\quad 1 + \delta; 1 - z) .
   \end{aligned}
   $$
3. (**Connection formula**) If $c \in P$ and $\delta$ is not an integer, then for every $z$ in $L$
   $$
   \begin{aligned}
   &{}_2F_1(a, b; c; z) \\
   &\ = A\;{}_2F_1(a, b; 1 - \delta; 1 - z) \\
   &\quad + B\exp\bigl(\delta\operatorname{Log}(1 - z)\bigr) \\
   &\qquad \cdot {}_2F_1(c - a, c - b; \\
   &\qquad\qquad\quad 1 + \delta; 1 - z), \\
   &A = \Gamma(c)\,\Gamma(\delta)\,\mathsf{G}(c - a)\,\mathsf{G}(c - b), \\
   &B = \Gamma(c)\,\Gamma(-\delta)\,\mathsf{G}(a)\,\mathsf{G}(b) .
   \end{aligned}
   $$
   If $z$ is a real number $x$, then $\exp\bigl(\delta\operatorname{Log}(1 - x)\bigr) = (1 - x)^{\delta}$.
4. (The size of the growth at $1$) If $c \in P$ and $\operatorname{Re}\delta < 0$, then for real $x$
   $$
   \begin{aligned}
   &\lim_{x \to 1^-} (1 - x)^{-\delta}\;{}_2F_1(a, b; c; x) \\
   &\quad = \Gamma(c)\,\Gamma(-\delta)\,\mathsf{G}(a)\,\mathsf{G}(b) .
   \end{aligned}
   $$
   Here $\delta$ may be an integer.
:::

## 직관

미분방정식의 해를 $0$에서 급수로 구하면 $0$ 근처의 모습은 환히 보이지만, 그 해가 $1$에 가까워질 때 무엇이 되는지는 급수만 보아서는 알기 어렵습니다. $1$에서 구한 두 해는 $1$ 근처의 모습이 환히 보입니다. 접속 공식은 첫째 것을 둘째 것들로 옮겨 적는 환율표입니다.

환율 $A$, $B$는 두 번 재어서 얻습니다. $0 < \delta < 1$이면 $1$ 근처에서 첫 해는 $1$로, 둘째 해는 $(1 - x)^{\delta}$처럼 $0$으로 갑니다. 그래서 $x$를 $1$로 보낸 값이 $A$이고, 이것은 가우스의 합입니다. 둘째 해의 몫은 값에서는 보이지 않지만 미분하면 드러납니다. $(1 - x)^{\delta}$의 도함수는 $1$에서 한없이 커지기 때문입니다. 도함수도 초기하급수이므로 그 크기 역시 가우스의 합으로 나옵니다.

이렇게 좁은 범위의 실수 매개변수에서 얻은 식을 모든 복소수로 넓힙니다. 양변에서 감마함수의 분모를 모두 치워 매개변수의 정함수로 만들어 두면 일치 정리가 나머지를 해 줍니다. (2)를 나눗셈 없이 적은 까닭이 그것입니다. $\delta$가 정수이면 (2)의 왼쪽 계수가 $0$이 되어 접속 공식을 얻을 수 없습니다. 이때 $1$에서의 해에는 로그가 나타날 수 있습니다.

## 증명

:::idea
(1)은 이웃한 두 계수의 비를 매개변수에 대해 고르게 눌러 정칙함수항 급수의 정리를 쓴다. (2)는 $a$, $b$, $c$가 실수이고 $0 < \delta < 1$일 때 $1$에서의 두 해로 쓴 뒤 값과 도함수를 비교하고, $c$, $a$, $b$, $z$의 차례로 일치 정리를 쓴다.
:::

:::hint
$0 < \delta < 1$일 때 $(1 - x)^{1-\delta}\,{}_2F_1'(a, b; c; x)$의 $x \to 1^-$에서의 극한을 오일러 변환과 가우스의 합으로 구한다.
:::

:::hint
세 매개변수가 모두 $c$와 함께 움직이는 항이 있으므로, 매개변수 하나에 대한 정칙성만으로는 모자라고 (1)이 필요하다.
:::

:::proof
**1의 증명.** $z = 0$이면 합은 $\mathsf{G}(\gamma(s))$이므로 정함수이다. $0 < |z| < 1$이라 하고 $s_0$을 복소수라 하자. 닫힌 공 $C(s_0, 1)$은 콤팩트이므로([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)) 같은 항목의 (4)의 (ii)에 의해 그 위에서 $|\alpha|$, $|\beta|$, $|\gamma|$가 모두 $R$ 이하인 양의 실수 $R$이 있다. 급수의 $n$번째 계수를
$$
B_n(s) = \frac{\alpha(s)^{\overline{n}}\,\beta(s)^{\overline{n}}}{n!}\,\mathsf{G}(\gamma(s) + n)
$$
이라 하면 $B_n$은 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (5)에 의해 정함수이다. [[rising-factorial|올림 계승]]의 (1)과 $\mathsf{G}(w) = w\,\mathsf{G}(w + 1)$에 의해
$$
\begin{aligned}
&(n + 1)\bigl(\gamma(s) + n\bigr)B_{n+1}(s) \\
&\quad = \bigl(\alpha(s) + n\bigr)\bigl(\beta(s) + n\bigr)B_n(s)
\end{aligned}
$$
이다. $|z| < \theta < 1$인 실수 $\theta$를 잡자. $n$이 커지면 $\frac{(n + R)^2}{(n + 1)(n - R)}$은 $1$로 수렴하고 $1 < \theta/|z|$이므로, $R$보다 큰 자연수 $N$이 있어 $n \ge N$이면 이 값은 $\theta/|z|$ 이하이다. 따라서 $C(s_0, 1)$의 모든 $s$와 $n \ge N$에서
$$
|B_{n+1}(s)z^{n+1}| \le \theta\,|B_n(s)z^n|
$$
이다. $n \le N$마다 $C(s_0, 1)$에서 $|B_n(s)z^n|$의 최댓값을 $M_n$이라 하고 $n > N$이면 $M_n = M_N\,\theta^{n-N}$으로 두자. $C(s_0, 1)$의 모든 $s$에서 $|B_n(s)z^n| \le M_n$이고 $(M_n)$의 급수는 수렴한다. $s_0$은 임의이므로 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 조건이 만족되고, 그 (2)와 (4)에 의해 합은 정함수이다.

**2의 증명, 1단계: 실수이고 $0 < \delta < 1$인 경우.** $a$, $b$, $c$가 실수, $c \in P$, $0 < \delta < 1$이고 $0 < x < 1$이라 하자. $f(x) = {}_2F_1(a, b; c; x)$,
$$
\begin{aligned}
u_1(x) &= {}_2F_1(a, b; 1 - \delta; 1 - x), \\
g(w) &= {}_2F_1(c - a, c - b; 1 + \delta; w), \\
u_2(x) &= (1 - x)^{\delta}\,g(1 - x)
\end{aligned}
$$
라 하자. [[solutions-of-the-hypergeometric-equation|초기하 방정식의 두 특이점에서의 해]]의 (3)과 (4)에 의해 $f = A u_1 + B u_2$인 실수 $A$, $B$가 있다.

$x \to 1^-$일 때 $1 - x$는 $0$으로 가고, 초기하급수의 합은 $0$에서 연속이며 값이 $1$이므로 $u_1(x) \to 1$, $g(1 - x) \to 1$이다. $\delta > 0$이므로 $(1 - x)^{\delta} \to 0$이고([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)) $u_2(x) \to 0$이다. [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (2)와 [[gauss-summation-theorem|가우스의 합 공식]]의 (1)에 의해
$$
\begin{aligned}
A &= \lim_{x \to 1^-} f(x) \\
&= \Gamma(c)\,\Gamma(\delta)\,\mathsf{G}(c - a)\,\mathsf{G}(c - b)
\end{aligned}
$$
이다.

$B$를 구하려고 도함수에 $(1 - x)^{1-\delta}$을 곱한다. 초기하급수의 (3)에 의해 $f'(x) = \frac{ab}{c}\,{}_2F_1(a + 1, b + 1; c + 1; x)$이다. $(c + 1) - (a + 1) - (b + 1) = \delta - 1$이므로 [[pfaff-and-euler-transformations|파프 변환과 오일러 변환]]의 (1)에 의해
$$
\begin{aligned}
&(1 - x)^{1-\delta} f'(x) \\
&\quad = \frac{ab}{c}\;{}_2F_1(c - a, c - b; c + 1; x)
\end{aligned}
$$
이다. $(c + 1) - (c - a) - (c - b) = 1 - \delta > 0$이므로, 앞에서처럼 $x \to 1^-$일 때 오른쪽은
$$
\begin{aligned}
&\frac{ab}{c}\,\Gamma(c + 1)\,\Gamma(1 - \delta) \\
&\qquad \cdot \mathsf{G}(a + 1)\,\mathsf{G}(b + 1) \\
&\quad = \Gamma(c)\,\Gamma(1 - \delta)\,\mathsf{G}(a)\,\mathsf{G}(b)
\end{aligned}
$$
로 간다. $\Gamma(c + 1) = c\,\Gamma(c)$와 $\mathsf{G}(a) = a\,\mathsf{G}(a + 1)$을 썼다. 한편 $u_1'$은 $1$ 근처에서 유계이므로 $(1 - x)^{1-\delta}u_1'(x) \to 0$이고,
$$
\begin{aligned}
&(1 - x)^{1-\delta} u_2'(x) \\
&\quad = -\delta\,g(1 - x) \\
&\qquad - (1 - x)\,g'(1 - x)
\end{aligned}
$$
는 $-\delta$로 간다. 따라서 $-\delta B = \Gamma(c)\,\Gamma(1 - \delta)\,\mathsf{G}(a)\,\mathsf{G}(b)$이고, $-\delta \in P$이므로 $\Gamma(1 - \delta) = -\delta\,\Gamma(-\delta)$에서
$$
B = \Gamma(c)\,\Gamma(-\delta)\,\mathsf{G}(a)\,\mathsf{G}(b)
$$
이다.

복소수 $s$에 대하여 $\sigma(s) = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i}$로 쓰자. [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (2)에 의해 $\sigma(\delta) = \mathsf{G}(\delta)\,\mathsf{G}(1 - \delta)$이고, $\sigma(-\delta) = -\sigma(\delta)$이므로 $-\sigma(\delta) = \mathsf{G}(-\delta)\,\mathsf{G}(1 + \delta)$이다. $f = A u_1 + B u_2$에 $\mathsf{G}(c)\,\sigma(\delta)$를 곱하고
$$
\begin{aligned}
\sigma(\delta)\,\Gamma(\delta) &= \mathsf{G}(1 - \delta), \\
\sigma(\delta)\,\Gamma(-\delta) &= -\mathsf{G}(1 + \delta)
\end{aligned}
$$
와 초기하급수의 (2)를 쓰면 $z = x$에서의 (2)가 된다.

**2단계: 복소 매개변수.** $0 < x < 1$인 $x$를 고정하고 $z = x$에서 (2)의 왼쪽에서 오른쪽을 뺀 것을 $E(a, b, c)$라 하자. $a$, $b$, $c$ 가운데 둘을 고정하면 나머지 하나의 함수로서 $E$는 정함수이다. 매개변수와 $\delta$는 그 하나의 일차함수이거나 상수이므로 (1)을 쓸 수 있고, $(1 - x)^{\delta} = \exp\bigl(\delta\ln(1 - x)\bigr)$과 $\mathsf{G}$, $\exp$도 정함수이기 때문이다. [[identity-theorem|일치 정리]]의 (1)을 세 번 쓴다.

- $a$, $b$가 실수이면 1단계에 의해, 열린구간 $(a + b, a + b + 1)$에서 많아야 하나인 $0$ 이하의 정수를 뺀 모든 실수 $c$에서 $E(a, b, c) = 0$이다. 이 집합은 집적점을 가지므로 모든 복소수 $c$에서 $E(a, b, c) = 0$이다.
- $b$가 실수이고 $c$가 복소수이면, 방금 보인 것에 의해 모든 실수 $a$에서 $E(a, b, c) = 0$이므로 모든 복소수 $a$에서 그렇다.
- $a$, $c$가 복소수이면 모든 실수 $b$에서 $E(a, b, c) = 0$이므로 모든 복소수 $b$에서 그렇다.

**3단계: 복소수 $z$.** $L$은 두 열린 공 $B(0, 1)$과 $B(1, 1)$의 교집합이고 공집합이 아니다. 열린 공은 그 모든 점에 대해 별 모양이므로 [[right-half-plane|오른쪽 반평면]]의 (4)와 [[star-shaped-open-set|별 모양 열린집합]]의 (2)에 의해 $L$은 영역이다. 초기하급수의 (1)의 (iii)과 [[principal-logarithm|주 로그]]의 (2)에 의해 (2)의 양변은 $L$에서 $z$의 정칙함수이고, 2단계에 의해 $0 < z < 1$인 실수에서 같다. 일치 정리의 (2)에 의해 $L$ 전체에서 같다.

**3의 증명.** $\delta$가 정수가 아니면 사인의 곱과 반사 공식의 (3)에 의해 $\sigma(\delta) \ne 0$이고, $\delta$, $-\delta$, $1 - \delta$, $1 + \delta$는 모두 $P$에 속한다. (2)를 $\mathsf{G}(c)\,\sigma(\delta)$로 나누고, 1단계 끝의 두 등식과 초기하급수의 (2)를 쓰면 된다. 그 두 등식은 $\delta$와 $-\delta$가 $P$에 속하기만 하면 성립한다. 마지막 문장은 $\operatorname{Log}(1 - x) = \ln(1 - x)$에서 나온다.

**4의 증명.** 오일러 변환에 의해 $0 < x < 1$에서
$$
\begin{aligned}
&(1 - x)^{-\delta}\;{}_2F_1(a, b; c; x) \\
&\quad = {}_2F_1(c - a, c - b; c; x)
\end{aligned}
$$
이다. $c - (c - a) - (c - b) = -\delta$의 실수부가 양수이므로 수렴원 위의 초기하급수의 (2)와 가우스의 합 공식의 (1)에 의해 $x \to 1^-$일 때 오른쪽은 $\Gamma(c)\,\Gamma(-\delta)\,\mathsf{G}(a)\,\mathsf{G}(b)$로 간다.
:::

## 예시와 반례

:::example[각과 여각]
$a = b = 1$, $c = \frac{3}{2}$이면 $\delta = -\frac{1}{2}$이고
$$
\begin{aligned}
A &= \Gamma\Bigl(\frac{3}{2}\Bigr)\,\Gamma\Bigl(-\frac{1}{2}\Bigr)\,\mathsf{G}\Bigl(\frac{1}{2}\Bigr)^2 = -1, \\
B &= \Gamma\Bigl(\frac{3}{2}\Bigr)\,\Gamma\Bigl(\frac{1}{2}\Bigr) = \frac{\pi}{2}
\end{aligned}
$$
입니다. 아래에서는 ${}_2F_1$의 첨자를 빼고 $F$로 씁니다. $0 < \theta < \frac{\pi}{2}$이고 $x = (\sin\theta)^2$이면 [[hypergeometric-series-examples|초기하급수로 쓰는 함수들]]의 (3)과 오일러 변환에서 $F(1, 1; \frac{3}{2}; x) = \frac{\theta}{\sin\theta\cos\theta}$입니다. $1 - x = (\cos\theta)^2 = \bigl(\sin(\frac{\pi}{2} - \theta)\bigr)^2$이므로 (3)은
$$
\begin{aligned}
&\frac{\theta}{\sin\theta\cos\theta} \\
&\quad = -\frac{\frac{\pi}{2} - \theta}{\sin\theta\cos\theta} + \frac{\pi}{2} \cdot \frac{1}{\cos\theta} \cdot \frac{1}{\sin\theta}
\end{aligned}
$$
입니다. 곧 $\theta = \frac{\pi}{2} - \bigl(\frac{\pi}{2} - \theta\bigr)$입니다.
:::

:::example[다항식을 $1$을 중심으로 다시 쓰기]
$m$이 $0$ 이상인 정수이고 $a = -m$이면 $\mathsf{G}(a) = 0$이므로 $B = 0$입니다. $\delta = c - b + m$이 정수가 아니고 $c \in P$이면
$$
\begin{aligned}
&F(-m, b; c; z) \\
&\ = \frac{(c - b)^{\overline{m}}}{c^{\overline{m}}} \\
&\quad \cdot F(-m, b; 1 + b - c - m; 1 - z)
\end{aligned}
$$
입니다. $m = 1$이면 왼쪽은 $1 - \frac{b}{c}z$이고 오른쪽은 $\frac{c - b}{c}\Bigl(1 - \frac{b}{b - c}(1 - z)\Bigr) = \frac{c - b}{c} + \frac{b}{c}(1 - z)$로 같습니다.
:::

:::counterexample[$\delta$가 정수이면 (2)에서 $F$가 사라진다]
$a = b = \frac{1}{2}$, $c = 1$이면 $\delta = 0$입니다. (2)의 왼쪽은 $0$이고, 오른쪽은 $\mathsf{G}(\frac{1}{2})^2\,{}_2\mathbf{F}_1(\frac{1}{2}, \frac{1}{2}; 1; 1 - z)$에서 같은 것을 뺀 $0$입니다. 등식은 참이지만 $F(\frac{1}{2}, \frac{1}{2}; 1; z)$에 대해 아무것도 말하지 않습니다. 이 함수는 $x \to 1^-$에서 유계가 아닌데, $F(\frac{1}{2}, \frac{1}{2}; 1; 1 - x)$는 $1$로 가므로 그 상수배일 수도 없습니다.
:::

## 확인 질문

:::check[커지는 크기]
$x \to 1^-$일 때 $(1 - x)^{2}F(2, 3; 3; x)$와 $(1 - x)\,F(1, 2; 2; x)$의 극한을 (4)로 구하고, 이항급수로 계산한 것과 비교하십시오.

**답.** 첫째는 $\delta = -2$이므로 $\Gamma(3)\,\Gamma(2)\,\mathsf{G}(2)\,\mathsf{G}(3) = 1$이고, 둘째는 $\delta = -1$이므로 $\Gamma(2)\,\Gamma(1)\,\mathsf{G}(1)\,\mathsf{G}(2) = 1$입니다. 실제로 $F(2, 3; 3; x) = (1 - x)^{-2}$, $F(1, 2; 2; x) = (1 - x)^{-1}$입니다.
:::

:::check[$1$에서 유계인 경우]
$a$, $b$가 실수이고 $c \in P$는 실수이며 $\delta < 0$이라 하자. $F(a, b; c; x)$가 $1$ 근처에서 유계일 수 있습니까?

**답.** 있습니다. (4)의 극한이 $0$이 아니면 $(1 - x)^{\delta}$처럼 커지므로 유계가 아닙니다. 극한이 $0$인 것은 $\mathsf{G}(a)\,\mathsf{G}(b) = 0$, 곧 $a$나 $b$가 $0$ 이하의 정수일 때이고, 그때 $F$는 다항식이므로 유계입니다.
:::
