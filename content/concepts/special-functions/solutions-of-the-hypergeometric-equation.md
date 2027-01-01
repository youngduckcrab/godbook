---
title: 초기하 방정식의 두 특이점에서의 해
title_en: Solutions of the Hypergeometric Equation at Its Two Singular Points
aliases: [초기하 방정식의 기본해, 초기하 방정식의 해의 기저, "fundamental solutions of the hypergeometric equation", "local solutions of the hypergeometric equation"]
kind: theorem
field: special-functions
msc: ["33C05", "34A30"]
level: undergrad
summary: "실수 매개변수의 초기하 방정식을 0 과 1 사이에서 푼다. 두 끝 0 과 1 에서 결정방정식의 근은 각각 0, 1 − c 와 0, c − a − b 이다. 두 근의 차가 정수가 아니면 각 점에서 초기하급수로 쓴 두 해가 기저를 이루고, 큰 근이 0 이면 그 점 근처에서 유계인 해는 초기하급수의 상수배뿐이다."
requires: [real-power, higher-derivative, derivative-rules, linear-equation-of-order-n, solution-space-of-order-n-equation, basis, equation-with-a-regular-singular-point, frobenius-series-solution, second-solution-at-a-regular-singular-point, geometric-series, extended-gamma-function, hypergeometric-series, hypergeometric-equation-at-zero, pfaff-and-euler-transformations, hypergeometric-series-examples]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, Problem 4.15 (Hypergeometric equation), p.128–129; Problem 4.18 (Riemann equation), p.129–130"
    checked: original
    note: "출처의 문제는 이 방정식의 특이점을 모두 분류하고, 프로베니우스 방법으로 초기하급수가 해임을 보이고, z^(1 − c) 를 곱한 둘째 해를 얻으라고 한 뒤, c 가 정수가 아니면 둘이 일차독립이라고 적는다. 풀이는 적혀 있지 않다. (1), (2)의 (i), (3)이 이것을 실수의 열린구간 (0, 1) 에서 쓴 것이다. 1 에서의 해와 (5)는 Problem 4.15 에 없고, 앞 항목들의 중심 옮기기와 유계인 해의 판정에서 얻는다. Problem 4.18 은 초기하 방정식을 특이점과 지수의 표로 적는데, 1 에서의 지수 0, c − a − b 가 (4)의 두 해의 지수이다."
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 연습문제 11, p.140"
    checked: original
    note: "연습문제는 초기하급수가 이 방정식을 만족한다는 것을 보이라고 한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
양수의 실수 거듭제곱은 [[real-power]], 이계 도함수는 [[higher-derivative]], 2계 동차 선형 방정식과 그 해는 [[linear-equation-of-order-n]], 해 공간과 기저는 [[solution-space-of-order-n-equation]]과 [[basis]]의 것이다. $J$의 계수열, $(p, q)$의 방정식과 결정방정식의 실근은 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]], 프로베니우스 급수해는 [[frobenius-series-solution|프로베니우스 급수해]]의 것이다. $0$ 이하의 정수를 뺀 집합 $P$는 [[extended-gamma-function|감마함수의 연장과 극]], ${}_2F_1$은 [[hypergeometric-series|초기하급수]]의 것이고, 매개변수와 변수가 실수이면 그 항목의 (7)에 의해 값이 실수이다.

$a$, $b$, $c$를 실수라 하고 $\delta = c - a - b$로 두자. 열린구간 $(0, 1)$ 위의 2계 동차 선형 방정식
$$
\begin{aligned}
&y'' + \frac{c - (a + b + 1)x}{x(1 - x)}\,y' \\
&\quad - \frac{ab}{x(1 - x)}\,y = 0
\end{aligned}
$$
을 $\mathcal{H}(a, b, c)$로 쓴다. $x(1 - x)$를 곱하면 매개변수가 $a$, $b$, $c$인 초기하 방정식을 실수에서 쓴 것이다. 다음이 성립한다.

1. ($0$에서의 꼴) $J = (0, 1)$에서 $p(x) = \frac{c - (a + b + 1)x}{1 - x}$, $q(x) = -\frac{ab\,x}{1 - x}$로 두면 두 함수는 $J$의 계수열의 합이고, $\mathcal{H}(a, b, c)$는 $J$ 위의 $(p, q)$의 방정식이다. 그 결정방정식의 실근은 $0$과 $1 - c$이다.
2. (두 변환) $v : (0, 1) \to \mathbb{R}$라 하자.
   - (i) $x$에서의 값이 $x^{1-c}\,v(x)$인 함수가 $\mathcal{H}(a, b, c)$의 해인 것은 정확히 $v$가 $\mathcal{H}(a - c + 1, b - c + 1, 2 - c)$의 해일 때이다.
   - (ii) $x$에서의 값이 $v(1 - x)$인 함수가 $\mathcal{H}(a, b, c)$의 해인 것은 정확히 $v$가 $\mathcal{H}(a, b, 1 - \delta)$의 해일 때이다.
3. (**$0$에서의 두 해**) $c \in P$이면 $x$에서의 값이
   $$
   {}_2F_1(a, b; c; x)
   $$
   인 함수는 해이고, $2 - c \in P$이면 $x$에서의 값이
   $$
   \begin{aligned}
   &x^{1-c}\;{}_2F_1(a - c + 1, \\
   &\qquad b - c + 1; 2 - c; x)
   \end{aligned}
   $$
   인 함수는 해이다. $c$가 정수가 아니면 이 둘은 $\mathcal{H}(a, b, c)$의 해 공간의 기저이다.
4. (**$1$에서의 두 해**) $1 - \delta \in P$이면 $x$에서의 값이
   $$
   {}_2F_1(a, b; 1 - \delta; 1 - x)
   $$
   인 함수는 해이고, $1 + \delta \in P$이면 $x$에서의 값이
   $$
   \begin{aligned}
   &(1 - x)^{\delta}\;{}_2F_1(c - a, \\
   &\qquad c - b; 1 + \delta; 1 - x)
   \end{aligned}
   $$
   인 함수는 해이다. $\delta$가 정수가 아니면 이 둘은 $\mathcal{H}(a, b, c)$의 해 공간의 기저이다.
5. (한 끝의 근처에서 유계인 해) $y$가 $\mathcal{H}(a, b, c)$의 해라 하자.
   - (i) $c \ge 1$이라 하자. $y$가 어떤 구간 $(0, \eta)$($0 < \eta < 1$)에서 유계인 것은 정확히 $y$가 ${}_2F_1(a, b; c; x)$의 상수배일 때이다.
   - (ii) $\delta \le 0$이라 하자. $y$가 어떤 구간 $(\eta, 1)$($0 < \eta < 1$)에서 유계인 것은 정확히 $y$가 ${}_2F_1(a, b; 1 - \delta; 1 - x)$의 상수배일 때이다.
:::

:::english
Real powers of positive numbers are those of the entry on real powers, second derivatives those of the entry on higher derivatives, homogeneous linear equations of second order and their solutions those of the entry on linear equations of order $n$, and solution spaces and bases those of the entries on the solution space and on bases. Coefficient sequences of $J$, the equation of $(p, q)$ and the real roots of the indicial equation are those of the entry on equations with a regular singular point, and Frobenius series solutions those of the entry on Frobenius series solutions. The set $P$, from which the integers at most $0$ are removed, is that of the entry on the extension of the gamma function and its poles, and ${}_2F_1$ that of the entry on the hypergeometric series; for real parameters and a real variable its values are real by (7) of that entry.

Let $a$, $b$, $c$ be real numbers and put $\delta = c - a - b$. We write $\mathcal{H}(a, b, c)$ for the homogeneous linear equation of second order on the open interval $(0, 1)$
$$
\begin{aligned}
&y'' + \frac{c - (a + b + 1)x}{x(1 - x)}\,y' \\
&\quad - \frac{ab}{x(1 - x)}\,y = 0 .
\end{aligned}
$$
Multiplied by $x(1 - x)$ it is the hypergeometric equation with parameters $a$, $b$, $c$ written on the reals. The following hold.

1. (The form at $0$) On $J = (0, 1)$ put $p(x) = \frac{c - (a + b + 1)x}{1 - x}$ and $q(x) = -\frac{ab\,x}{1 - x}$. These functions are sums of coefficient sequences of $J$, and $\mathcal{H}(a, b, c)$ is the equation of $(p, q)$ on $J$. The real roots of its indicial equation are $0$ and $1 - c$.
2. (Two transformations) Let $v : (0, 1) \to \mathbb{R}$.
   - (i) The function with value $x^{1-c}\,v(x)$ at $x$ is a solution of $\mathcal{H}(a, b, c)$ exactly when $v$ is a solution of $\mathcal{H}(a - c + 1, b - c + 1, 2 - c)$.
   - (ii) The function with value $v(1 - x)$ at $x$ is a solution of $\mathcal{H}(a, b, c)$ exactly when $v$ is a solution of $\mathcal{H}(a, b, 1 - \delta)$.
3. (**The two solutions at $0$**) If $c \in P$, the function with value
   $$
   {}_2F_1(a, b; c; x)
   $$
   at $x$ is a solution, and if $2 - c \in P$, the function with value
   $$
   \begin{aligned}
   &x^{1-c}\;{}_2F_1(a - c + 1, \\
   &\qquad b - c + 1; 2 - c; x)
   \end{aligned}
   $$
   at $x$ is a solution. If $c$ is not an integer, these two form a basis of the solution space of $\mathcal{H}(a, b, c)$.
4. (**The two solutions at $1$**) If $1 - \delta \in P$, the function with value
   $$
   {}_2F_1(a, b; 1 - \delta; 1 - x)
   $$
   at $x$ is a solution, and if $1 + \delta \in P$, the function with value
   $$
   \begin{aligned}
   &(1 - x)^{\delta}\;{}_2F_1(c - a, \\
   &\qquad c - b; 1 + \delta; 1 - x)
   \end{aligned}
   $$
   at $x$ is a solution. If $\delta$ is not an integer, these two form a basis of the solution space of $\mathcal{H}(a, b, c)$.
5. (Solutions bounded near one end) Let $y$ be a solution of $\mathcal{H}(a, b, c)$.
   - (i) Let $c \ge 1$. Then $y$ is bounded on some interval $(0, \eta)$ with $0 < \eta < 1$ exactly when $y$ is a constant multiple of ${}_2F_1(a, b; c; x)$.
   - (ii) Let $\delta \le 0$. Then $y$ is bounded on some interval $(\eta, 1)$ with $0 < \eta < 1$ exactly when $y$ is a constant multiple of ${}_2F_1(a, b; 1 - \delta; 1 - x)$.
:::

## 직관

초기하 방정식은 $y''$의 계수 $x(1 - x)$가 $0$이 되는 두 점 $0$과 $1$에서 보통의 방정식과 달라질 수 있습니다. 두 점 사이의 구간에서는 계수가 연속이므로 해 공간은 2차원입니다. 어느 끝에 서서 보느냐에 따라 알아보기 쉬운 기저가 다릅니다. $c$도 $c - a - b$도 정수가 아니라고 해 봅시다. $0$ 근처에서는 $1$과 $x^{1-c}$처럼 움직이는 두 해가, $1$ 근처에서는 $1$과 $(1 - x)^{c-a-b}$처럼 움직이는 두 해가 자연스럽습니다.

새로 계산할 것은 거의 없습니다. 이 방정식은 두 가지 변환에 대해 닫혀 있습니다. 해에서 $x^{1-c}$을 인수로 떼어 내도, 구간을 뒤집어 $x$를 $1 - x$로 바꾸어도 매개변수만 바뀐 초기하 방정식이 됩니다. 그러므로 해 하나, 곧 초기하급수를 알면 나머지 셋은 변환으로 얻습니다.

이때 네 해가 모두 같은 2차원 공간에 있으니 $0$에서의 해는 $1$에서의 두 해의 일차결합입니다. 그 계수를 구하는 것이 [[hypergeometric-connection-formula|초기하함수의 접속 공식]]입니다.

## 증명

:::idea
(1)은 등비급수이고, (2)는 대입해서 계수를 비교하는 계산이다. (3)은 초기하급수가 해라는 것에 (2)의 (i)을 쓰고, (4)는 (3)에 (2)의 (ii)를 쓴다. 기저라는 것과 (5)는 프로베니우스 급수해에 관한 앞의 정리에서 나온다.
:::

:::hint
$s = 1 - c$로 두고 $u(x) = x^s v(x)$를 넣으면 $x^{s-1}$이 곱해진 항의 계수는 $s(s - 1 + c) = 0$이다.
:::

:::proof
**1의 증명.** $|x| < 1$에서 $\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n$([[geometric-series]])이므로
$$
\begin{aligned}
p(x) &= c + \sum_{n=1}^{\infty} \bigl(c - (a + b + 1)\bigr)x^n, \\
q(x) &= \sum_{n=1}^{\infty} (-ab)\,x^n
\end{aligned}
$$
이다. 계수가 이러한 두 수열은 $J$의 계수열이고, $p(x)x^{-1}$과 $q(x)x^{-2}$은 $\mathcal{H}(a, b, c)$의 두 계수이다. $p_0 = c$, $q_0 = 0$이므로 결정다항식은 $\rho(\rho - 1) + c\rho = \rho\bigl(\rho - (1 - c)\bigr)$이다.

**2의 증명.** (i) $s = 1 - c$, $u(x) = x^s v(x)$라 하자. $x^s$과 그 역수 $x^{-s}$은 두 번 미분가능하므로 $u$가 두 번 미분가능한 것은 정확히 $v$가 그럴 때이다. [[real-power]]의 (7)의 (ii)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해
$$
\begin{aligned}
x^{-s}u' &= v' + \frac{s}{x}\,v, \\
x^{-s}u'' &= v'' + \frac{2s}{x}\,v' + \frac{s(s - 1)}{x^2}\,v
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&x^{-s}\Bigl(x(1 - x)u'' \\
&\quad + \bigl(c - (a + b + 1)x\bigr)u' - ab\,u\Bigr)
\end{aligned}
$$
에서 $v''$의 계수는 $x(1 - x)$이고, $v'$의 계수는
$$
\begin{aligned}
&2s(1 - x) + c - (a + b + 1)x \\
&\quad = (2 - c) - (a + b + 1 + 2s)x
\end{aligned}
$$
이며, $v$의 계수는
$$
\begin{aligned}
&\frac{s(s - 1 + c)}{x} - s(s - 1) \\
&\qquad - s(a + b + 1) - ab \\
&\quad = -(a + s)(b + s)
\end{aligned}
$$
이다. $s - 1 + c = 0$이기 때문이다. $a_1 = a + s$, $b_1 = b + s$로 두면 $a_1 + b_1 + 1 = a + b + 1 + 2s$이므로, 위의 식이 $(0, 1)$에서 $0$이라는 것은 $v$가 $\mathcal{H}(a_1, b_1, 2 - c)$의 해라는 것이다.

(ii) $\mathcal{H}(a, b, 1 - \delta)$에 (1)을 써서 얻은 두 함수를 $\tilde{p}$, $\tilde{q}$라 하자. $1 - \delta = a + b + 1 - c$이므로
$$
\begin{aligned}
\frac{\tilde{p}(1 - x)}{x - 1} &= -\frac{1}{x(1 - x)}\bigl(1 - \delta \\
&\qquad\quad - (a + b + 1)(1 - x)\bigr) \\
&= \frac{c - (a + b + 1)x}{x(1 - x)}, \\
\frac{\tilde{q}(1 - x)}{(x - 1)^2} &= -\frac{ab}{x(1 - x)}
\end{aligned}
$$
이다. 곧 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 (6)에서 그 중심을 $1$, 부호를 $-1$로 잡으면 $J_1 = (0, 1)$이고, 옮긴 방정식이 $\mathcal{H}(a, b, c)$이다. 그 (6)이 (ii)이다.

**3의 증명.** $c \in P$이면 [[hypergeometric-equation-at-zero|초기하 방정식의 0 에서의 해]]의 (4)에 의해 첫 함수는 해이다. $2 - c \in P$이면 $v(x) = {}_2F_1(a - c + 1, b - c + 1; 2 - c; x)$는 같은 까닭으로 $\mathcal{H}(a - c + 1, b - c + 1, 2 - c)$의 해이므로, (2)의 (i)에 의해 둘째 함수도 해이다.

$c$가 정수가 아니면 $c$, $2 - c \in P$이다. 두 함수는 각각 $x^0$과 $x^{1-c}$에, $J$의 계수열이고 $0$번째 항이 $1$인 수열의 급수를 곱한 것이다. 두 근의 차 $1 - c$가 정수가 아니므로 확정 특이점을 갖는 방정식의 (4)의 (ii)에 의해 어느 근에서도 [[frobenius-series-solution|프로베니우스 급수해]]의 (4)의 가정이 성립하고, 그 정리의 유일성에 의해 두 함수는 근 $0$과 $1 - c$의 프로베니우스 급수해이다. 같은 항목의 (5)에 의해 둘은 기저이다.

**4의 증명.** $c_1 = 1 - \delta$라 하자. (3)을 $\mathcal{H}(a, b, c_1)$에 쓴다. $1 - c_1 = \delta$, $2 - c_1 = 1 + \delta$이고
$$
\begin{aligned}
a - c_1 + 1 &= a + \delta = c - b, \\
b - c_1 + 1 &= b + \delta = c - a
\end{aligned}
$$
이다. 초기하급수는 앞의 두 매개변수를 바꾸어도 같으므로 (2)의 (ii)로 옮기면 두 해가 나온다. 확정 특이점을 갖는 방정식의 (6)에 의해 이 옮기기는 해 공간의 동형사상이므로 기저를 기저로 보낸다.

**5의 증명.** (i) $c \ge 1$이면 두 근은 $r = 0$과 $s = 1 - c \le 0$이고, $s < 0$이거나 $r = s = 0$이다. 확정 특이점을 갖는 방정식의 (4)의 (iii)에 의해 $0$에서 프로베니우스 급수해의 (4)의 가정이 성립하고, 그 유일성에 의해 ${}_2F_1(a, b; c; x)$는 근 $0$의 프로베니우스 급수해이다. [[second-solution-at-a-regular-singular-point|확정 특이점에서의 둘째 해]]의 (5)가 결론이다. (ii) $1 - \delta \ge 1$이므로 (i)을 $\mathcal{H}(a, b, 1 - \delta)$에 쓰고 (2)의 (ii)로 옮긴다.
:::

## 예시와 반례

:::example[$a = b = c = \frac{1}{2}$]
$\delta = -\frac{1}{2}$입니다. 예시와 확인 질문에서는 ${}_2F_1$의 첨자를 빼고 $F$로 씁니다. $0$에서의 두 해는
$$
\begin{aligned}
&F\Bigl(\frac{1}{2}, \frac{1}{2}; \frac{1}{2}; x\Bigr) = (1 - x)^{-1/2}, \\
&x^{1/2}\,F\Bigl(1, 1; \frac{3}{2}; x\Bigr)
\end{aligned}
$$
입니다. $0 < \theta < \frac{\pi}{2}$이고 $x = (\sin\theta)^2$이면 첫째는 $\frac{1}{\cos\theta}$입니다. [[pfaff-and-euler-transformations|파프 변환과 오일러 변환]]의 (1)에 의해 $F(1, 1; \frac{3}{2}; x) = (1 - x)^{-1/2}F(\frac{1}{2}, \frac{1}{2}; \frac{3}{2}; x)$이므로, [[hypergeometric-series-examples|초기하급수로 쓰는 함수들]]의 (3)에서 둘째는 $\frac{\theta}{\cos\theta}$입니다. 상수배가 아닌 두 해입니다.
:::

:::example[두 끝에서 본 한 해]
앞의 예시의 방정식에서 $1 + \delta = \frac{1}{2}$, $c - a = c - b = 0$이므로 $1$에서의 둘째 해는 $(1 - x)^{-1/2}F(0, 0; \frac{1}{2}; 1 - x) = (1 - x)^{-1/2}$입니다. $0$에서의 첫째 해와 같은 함수입니다. $0$ 근처에서는 유계이고 $1$ 근처에서는 유계가 아닙니다.
:::

:::counterexample[$c$가 정수이면 두 해가 기저가 아닐 수 있다]
$a = b = c = 1$이면 $2 - c = 1$, $1 - c = 0$이므로 (3)의 두 함수는 둘 다 $F(1, 1; 1; x) = \frac{1}{1 - x}$입니다. 이때 방정식은 $x(1 - x)y'' + (1 - 3x)y' - y = 0$이고, 왼쪽은 $x\,\bigl((1 - x)y\bigr)'$의 도함수입니다. 따라서 해는
$$
y = \frac{C + D\ln x}{1 - x}
$$
이고 둘째 해에 로그가 나타납니다. $\delta = -1$이므로 (5)의 (ii)에 의해 $1$ 근처에서 유계인 해는 $F(1, 1; 2; 1 - x) = -\frac{\ln x}{1 - x}$의 상수배뿐입니다.
:::

## 확인 질문

:::check[다항식과 제곱근]
$x(1 - x)y'' + \bigl(\frac{1}{2} - 2x\bigr)y' + 2y = 0$의 $(0, 1)$ 위의 해 공간의 기저를 초기하급수로 쓰고, 그 가운데 다항식인 것을 펼치십시오.

**답.** $c = \frac{1}{2}$, $a + b = 1$, $ab = -2$이므로 $a = -1$, $b = 2$로 잡습니다. (3)에 의해 기저는 $F(-1, 2; \frac{1}{2}; x) = 1 - 4x$와 $x^{1/2}F(-\frac{1}{2}, \frac{5}{2}; \frac{3}{2}; x)$입니다. $y = 1 - 4x$를 넣으면 $-4\bigl(\frac{1}{2} - 2x\bigr) + 2(1 - 4x) = 0$입니다.
:::

:::check[$0$ 근처에서 유계인 해가 하나뿐인가]
(5)의 (i)에서 가정 $c \ge 1$을 빼면 $c = \frac{1}{2}$일 때 무엇이 달라집니까?

**답.** 두 근이 $0$과 $\frac{1}{2}$이므로 (3)의 두 해가 모두 $0$ 근처에서 유계입니다. 기저가 유계이니 모든 해가 $0$ 근처에서 유계이고, 유계라는 조건은 해를 가려내지 못합니다.
:::
