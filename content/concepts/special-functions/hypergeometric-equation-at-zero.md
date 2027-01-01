---
title: 초기하 방정식의 0 에서의 해
title_en: The Solution of the Hypergeometric Equation at Zero
aliases: [초기하 미분방정식, 가우스 초기하 방정식, "hypergeometric differential equation", "Gauss hypergeometric equation"]
kind: theorem
field: special-functions
msc: ["33C05", "34A30", "34M03"]
level: undergrad
summary: "0 을 중심으로 하는 원판에서 정칙인 함수가 초기하 방정식 z(1 − z)f″ + (c − (a + b + 1)z)f′ − abf = 0 을 만족하는 것은 정확히 초기하급수의 상수배일 때이다. 다항식이 되는 경우에는 복소평면 전체에서, 정규화한 급수는 c 가 0 이하의 정수여도 방정식을 만족한다."
requires: [complex-number, complex-field, complex-plane-as-metric-space, complex-derivative, complex-derivative-rules, higher-complex-derivatives, holomorphic-functions-have-power-series, taylor-coefficients-of-complex-power-series, complex-series, rising-factorial, gamma-limit-product, extended-gamma-function, hypergeometric-series, identity-theorem, zero-derivative-on-a-region]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 연습문제 11, p.140; 8장 Remark 8.8, p.99"
    checked: original
    note: "연습문제는 |x| < 1 에서 초기하급수가 이 방정식을 만족한다는 것을 보이라고 한다. (1)의 한 방향이다. Remark 8.8 은 이 방정식을 매개변수 α, β, γ 로 적고 초기하함수가 그 해라고 소개한다."
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, Problem 4.15 (Hypergeometric equation), p.128"
    checked: original
    note: "출처의 문제는 이 방정식의 특이점을 모두 분류하고, 프로베니우스 방법으로 초기하급수가 한 해임을 보이며, z^(1 − c) 를 곱한 둘째 해를 얻으라고 한다. 이 항목은 0 에서 정칙인 해만 다룬다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 열린 공 $B(0, r)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 이계 도함수 $f''$은 [[higher-complex-derivatives|고계 복소 도함수]]의 것이다. $0$ 이하의 정수를 뺀 복소평면 $P$는 [[extended-gamma-function|감마함수의 연장과 극]], ${}_2F_1$과 ${}_2\mathbf{F}_1$은 [[hypergeometric-series|초기하급수]]의 것이다.

$a$, $b$, $c$를 복소수라 하자. 열린집합 $G$에서 정칙인 함수 $f$가 $G$의 모든 $z$에서
$$
\begin{aligned}
&z(1 - z)\,f''(z) \\
&\quad + \bigl(c - (a + b + 1)z\bigr)f'(z) \\
&\quad - ab\,f(z) = 0
\end{aligned}
$$
을 만족하면, $f$가 $G$에서 매개변수가 $a$, $b$, $c$인 **초기하 방정식**(hypergeometric equation)을 만족한다고 한다. 다음이 성립한다.

1. (**$0$에서 정칙인 해**) $c \in P$이고 $r$이 양의 실수이며 $f$가 $B(0, r)$에서 정칙이라 하자. $f$가 $B(0, r)$에서 초기하 방정식을 만족하는 것은 정확히 $|z| < r$이고 $|z| < 1$인 모든 $z$에서
   $$
   f(z) = f(0)\;{}_2F_1(a, b; c; z)
   $$
   일 때이다.
2. (다항식인 해) $c \in P$이고 $a$와 $b$ 가운데 하나가 $0$ 이하의 정수라 하자. 복소 다항함수 ${}_2F_1(a, b; c; z)$는 $\mathbb{C}$에서 초기하 방정식을 만족한다. $B(0, r)$에서 정칙인 $f$가 그곳에서 초기하 방정식을 만족하면, $B(0, r)$의 모든 $z$에서 $f(z) = f(0)\,{}_2F_1(a, b; c; z)$이다.
3. (정규화한 급수) $c$가 어떤 복소수이든 $z$의 함수 ${}_2\mathbf{F}_1(a, b; c; z)$는 $B(0, 1)$에서 초기하 방정식을 만족한다.
4. (실수에서의 꼴) $a$, $b$, $c$가 실수이고 $c \in P$이면, 실함수 $u(x) = {}_2F_1(a, b; c; x)$는 $(-1, 1)$에서 두 번 미분가능하고 그곳의 모든 $x$에서
   $$
   \begin{aligned}
   &x(1 - x)\,u''(x) \\
   &\quad + \bigl(c - (a + b + 1)x\bigr)u'(x) \\
   &\quad - ab\,u(x) = 0
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the open ball $B(0, r)$ that of the entry on the metric of the complex plane, holomorphic functions and derivatives those of the entry on complex differentiation, and the second derivative $f''$ that of the entry on higher complex derivatives. The complex plane $P$ without the integers at most $0$ is that of the entry on the extension of the gamma function and its poles, and ${}_2F_1$ and ${}_2\mathbf{F}_1$ are those of the entry on the hypergeometric series.

Let $a$, $b$, $c$ be complex numbers. If a function $f$ holomorphic on an open set $G$ satisfies
$$
\begin{aligned}
&z(1 - z)\,f''(z) \\
&\quad + \bigl(c - (a + b + 1)z\bigr)f'(z) \\
&\quad - ab\,f(z) = 0
\end{aligned}
$$
for every $z$ in $G$, we say that $f$ satisfies on $G$ the **hypergeometric equation** with parameters $a$, $b$, $c$. The following hold.

1. (Solutions holomorphic at $0$) Let $c \in P$, let $r$ be a positive real number, and let $f$ be holomorphic on $B(0, r)$. Then $f$ satisfies the hypergeometric equation on $B(0, r)$ exactly when
   $$
   f(z) = f(0)\;{}_2F_1(a, b; c; z)
   $$
   for every $z$ with $|z| < r$ and $|z| < 1$.
2. (Polynomial solutions) Let $c \in P$ and let one of $a$ and $b$ be an integer at most $0$. The complex polynomial function ${}_2F_1(a, b; c; z)$ satisfies the hypergeometric equation on $\mathbb{C}$. If $f$ is holomorphic on $B(0, r)$ and satisfies the hypergeometric equation there, then $f(z) = f(0)\,{}_2F_1(a, b; c; z)$ for every $z$ in $B(0, r)$.
3. (The regularized series) For every complex number $c$, the function ${}_2\mathbf{F}_1(a, b; c; z)$ of $z$ satisfies the hypergeometric equation on $B(0, 1)$.
4. (The form on the reals) If $a$, $b$, $c$ are real and $c \in P$, the real function $u(x) = {}_2F_1(a, b; c; x)$ is twice differentiable on $(-1, 1)$, and for every $x$ there
   $$
   \begin{aligned}
   &x(1 - x)\,u''(x) \\
   &\quad + \bigl(c - (a + b + 1)x\bigr)u'(x) \\
   &\quad - ab\,u(x) = 0 .
   \end{aligned}
   $$
:::

## 직관

멱급수 $f(z) = \sum f_n z^n$을 방정식에 넣으면 $z^n$의 계수마다 등식이 하나씩 나옵니다. 계수가 이차 이하의 다항식이고 그 모양이 맞추어져 있어서, 각 등식에는 이웃한 두 계수 $f_n$과 $f_{n+1}$만 나타납니다. 그 등식은
$$
(n + 1)(c + n)\,f_{n+1} = (a + n)(b + n)\,f_n
$$
이고, 이것은 초기하급수의 이웃한 두 계수의 비입니다. 곧 초기하 방정식은 초기하급수의 점화식을 미분방정식의 말로 옮긴 것입니다.

$c + n$이 $0$이 되지 않으면 $f_0$을 정하는 순간 나머지 계수가 모두 정해집니다. 그래서 $0$에서 정칙인 해는 상수배를 빼면 하나뿐입니다. 이계 미분방정식의 해에는 보통 마음대로 고를 수 있는 상수가 둘 있습니다. 여기서는 $z = 0$에서 $f''$의 계수 $z(1 - z)$가 $0$이 되어 방정식이 $c\,f'(0) = ab\,f(0)$으로 줄어듭니다. $c \in P$이면 $f'(0)$을 마음대로 고를 수 없고, $0$에서 정칙인 해는 $f(0)$만으로 정해집니다.

이 정리는 등식을 증명하는 도구로도 쓰입니다. $c \in P$일 때 $0$의 둘레에서 정칙인 두 함수가 같은 초기하 방정식을 만족하고 $0$에서 값이 같으면, 겉모습이 아무리 달라도 둘은 같은 함수입니다.

## 증명

:::idea
멱급수를 넣어 $z^n$의 계수를 비교한다. 방정식은 이웃한 두 계수의 점화식과 같은 말이고, 그 점화식은 초기하급수의 것이다.
:::

:::hint
$f(z) = \sum_{n=0}^{\infty} f_n z^n$일 때 $z f''(z)$, $z^2 f''(z)$, $f'(z)$, $z f'(z)$의 $z^n$의 계수를 각각 $f_n$과 $f_{n+1}$로 적는다.
:::

:::proof
**1단계: 점화식.** $\rho$가 양의 실수이고 $f(z) = \sum_{n=0}^{\infty} f_n z^n$이 $B(0, \rho)$의 모든 점에서 수렴한다고 하자. [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (3)에 의해 그곳에서
$$
\begin{aligned}
f'(z) &= \sum_{n=0}^{\infty} (n + 1)\,f_{n+1}\,z^n, \\
f''(z) &= \sum_{n=0}^{\infty} (n + 2)(n + 1)\,f_{n+2}\,z^n
\end{aligned}
$$
이다. $z$나 $z^2$을 곱하면 계수가 한 칸이나 두 칸 밀리므로 [[complex-series|복소 급수]]의 (4)와 (5)에 의해 초기하 방정식의 왼쪽도 $B(0, \rho)$에서 수렴하는 복소 멱급수의 합이고, 그 $n$번째 계수는
$$
\begin{aligned}
&(n + 1)n\,f_{n+1} - n(n - 1)\,f_n \\
&\quad + c\,(n + 1)\,f_{n+1} \\
&\quad - (a + b + 1)\,n\,f_n - ab\,f_n \\
&= (n + 1)(c + n)\,f_{n+1} \\
&\quad - (a + n)(b + n)\,f_n
\end{aligned}
$$
이다. $n(n - 1) + (a + b + 1)n + ab = (a + n)(b + n)$을 썼고, $n = 0$과 $n = 1$에서 밀려서 없는 계수는 식의 값도 $0$이다. 계수의 유일성(같은 항목의 (5)의 (ii))에 의해, $f$가 $B(0, \rho)$에서 초기하 방정식을 만족하는 것은 정확히 $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
&(n + 1)(c + n)\,f_{n+1} \\
&\quad = (a + n)(b + n)\,f_n
\end{aligned}
$$
일 때이다. 이것을 점화식 (가)라 하자.

**2단계: 3의 증명.** $B_n = \frac{a^{\overline{n}}\,b^{\overline{n}}}{n!}\,\mathsf{G}(c + n)$으로 두면 [[rising-factorial|올림 계승]]의 (1)과 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&(n + 1)(c + n)\,B_{n+1} \\
&\ = \frac{a^{\overline{n+1}}\,b^{\overline{n+1}}}{n!} \\
&\qquad \cdot (c + n)\,\mathsf{G}(c + n + 1) \\
&\ = (a + n)(b + n)\,B_n
\end{aligned}
$$
이다. 곧 $(B_n)$은 (가)를 만족한다. [[hypergeometric-series|초기하급수]]의 (1)의 (iii)에 의해 1단계를 $\rho = 1$로 쓸 수 있다.

**3단계: 1의 증명.** $c \in P$라 하자. 초기하급수의 (2)와 2단계에 의해 $F(z) = {}_2F_1(a, b; c; z)$는 $B(0, 1)$에서 초기하 방정식을 만족하고, 그 계수 $A_n$은 (가)를 만족하며 $A_0 = 1$이다.

$f$가 $B(0, r)$에서 초기하 방정식을 만족한다고 하자. [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (2)에 의해 $f$는 $B(0, r)$에서 수렴하는 멱급수의 합이고, 1단계에 의해 그 계수 $f_n$은 (가)를 만족한다. $c + n \ne 0$이므로 (가)는 $f_n$에서 $f_{n+1}$을 정한다. $(f(0)\,A_n)$도 (가)를 만족하고 $0$번째 항이 $f(0) = f_0$이므로, $n$에 대한 귀납법에 의해 모든 $n$에서 $f_n = f(0)\,A_n$이다. 따라서 $|z| < r$이고 $|z| < 1$이면 $f(z) = f(0)\,F(z)$이다.

거꾸로 이 등식이 성립한다고 하자. $s$를 $r$과 $1$ 가운데 크지 않은 수라 하면 $f$는 $B(0, s)$에서 초기하 방정식을 만족한다. 방정식의 왼쪽은 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (4)와 [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (3)에 의해 $B(0, r)$에서 정칙이고 $B(0, s)$에서 $0$이다. $B(0, r)$은 영역이므로([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)) [[identity-theorem|일치 정리]]의 (3)에 의해 $B(0, r)$ 전체에서 $0$이다.

**4단계: 2의 증명.** 이 경우 초기하급수의 (1)의 (i)에 의해 급수는 모든 $z$에서 수렴하므로, 1단계를 모든 양수 $\rho$에서 쓸 수 있다. 계수 $A_n$은 (가)를 만족하므로 $F$는 $\mathbb{C}$에서 초기하 방정식을 만족한다. $f$가 $B(0, r)$에서 방정식을 만족하면 3단계에서 본 대로 $f_n = f(0)\,A_n$이고, 이제 두 급수는 $B(0, r)$의 모든 점에서 수렴하므로 그곳에서 $f = f(0)\,F$이다.

**5단계: 4의 증명.** 초기하급수의 (7)에 의해 $u$와 그 도함수는 $F$와 $F'$을 실수에서 본 것이다. $F'$은 실수에서 실수의 값을 가지므로 [[complex-derivative|복소 미분]]의 (6)을 $F'$에 쓰면 $u'$은 미분가능하고 $u''(x) = F''(x)$이다. (1)의 방정식을 $z = x$에서 쓰면 된다.
:::

## 예시와 반례

:::example[$\frac{1}{1 - z}$이 만족하는 방정식]
예시와 확인 질문에서는 ${}_2F_1$의 첨자를 빼고 $F$로 씁니다. $f(z) = \frac{1}{1 - z}$은 $F(1, b; b; z)$이므로 모든 $b \in P$에서 매개변수가 $1$, $b$, $b$인 초기하 방정식을 만족해야 합니다. 직접 확인하면 $f' = \frac{1}{(1 - z)^2}$, $f'' = \frac{2}{(1 - z)^3}$이고
$$
\begin{aligned}
&\frac{2z}{(1 - z)^2} + \frac{b - (b + 2)z}{(1 - z)^2} \\
&\quad - \frac{b(1 - z)}{(1 - z)^2} = 0
\end{aligned}
$$
입니다. 한 함수가 서로 다른 초기하 방정식을 만족할 수 있습니다.
:::

:::example[$0$이 아닌 상수해]
$a = 0$이면 방정식에서 $f$의 항이 없어지므로 상수함수가 해입니다. (1)도 같은 말을 합니다. $F(0, b; c; z) = 1$입니다.
:::

:::counterexample[$c$가 $0$ 이하의 정수이면 $f(0)$이 해를 정하지 못할 수 있다]
$a = b = 1$, $c = 0$이면 방정식은 $z(1 - z)f'' - 3z f' - f = 0$입니다. $z = 0$을 넣으면 $f(0) = 0$이므로 $0$에서 정칙인 해는 모두 $0$에서 값이 $0$입니다. 그러나 해가 $0$뿐인 것은 아닙니다. (3)에 의해
$$
{}_2\mathbf{F}_1(1, 1; 0; z) = \frac{z}{(1 - z)^2}
$$
이 해입니다. 점화식의 $n = 0$인 줄이 $0 \cdot f_1 = f_0$이 되어 $f_0$은 $0$이어야 하고 $f_1$은 자유로워집니다. (1)의 가정 $c \in P$는 모든 줄에서 $c + n \ne 0$이게 하는 데 쓰였습니다.
:::

## 확인 질문

:::check[다항식 해를 찾기]
$z(1 - z)f'' + (1 - 2z)f' + 6f = 0$의 해 가운데 $f(0) = 1$인 복소 다항함수를 구하십시오.

**답.** $a + b + 1 = 2$이고 $ab = -6$이므로 $a = -2$, $b = 3$, $c = 1$입니다. (2)에 의해 그런 다항함수는 $F(-2, 3; 1; z)$ 하나이고
$$
\begin{aligned}
&F(-2, 3; 1; z) \\
&\quad = 1 + \frac{(-2) \cdot 3}{1}\,z + \frac{2 \cdot 12}{2 \cdot 2}\,z^2 \\
&\quad = 1 - 6z + 6z^2
\end{aligned}
$$
입니다.
:::

:::check[같은 방정식으로 등식 보이기]
$z$에서의 값이 $\exp\bigl(-a\operatorname{Log}(1 - z)\bigr)$인 함수 $g$가 $(1 - z)g' = ag$를 만족한다는 것만 써서, $g$가 매개변수가 $a$, $b$, $b$인 초기하 방정식을 만족함을 보이십시오.

**답.** $(1 - z)g' = ag$를 미분하면 $(1 - z)g'' = (a + 1)g'$입니다. 따라서 왼쪽은
$$
\begin{aligned}
&z(a + 1)g' + \bigl(b - (a + b + 1)z\bigr)g' - abg \\
&\quad = b(1 - z)g' - abg = 0
\end{aligned}
$$
입니다. $b \in P$이면 (1)에 의해 $g = F(a, b; b; z)$이고, 이것은 [[hypergeometric-series|초기하급수]]의 (6)과 같습니다.
:::
