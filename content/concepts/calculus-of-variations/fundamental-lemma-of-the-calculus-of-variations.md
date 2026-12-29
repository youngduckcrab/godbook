---
title: 변분법의 기본 보조정리
title_en: Fundamental Lemma of the Calculus of Variations
aliases: [변분법의 기본정리, 라그랑주의 보조정리, 기본 보조정리, fundamental lemma of the calculus of variations, Lagrange lemma]
kind: lemma
field: calculus-of-variations
msc: ["49K05", "26A42"]
level: undergrad
summary: 끝점에서 0 인 매끄러운 함수를 무엇을 곱해 적분하든 0 이 되는 조각마다 연속인 함수는 연속인 모든 점에서 0 임을 증명한다. 짧은 구간 밖에서 0 인 봉우리 모양의 다항식을 곱해 보는 것이 증명의 핵심이다.
requires: [piecewise-c1-function, one-sided-limit, one-sided-derivative, continuous-function, derivative-rules, derivative-of-power, higher-derivative]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§2.2 Local extrema of functionals, Lemma 2.9 (Lagrange) (p.5)"
    checked: original
    note: "출처의 진술은 닫힌구간 위의 연속함수 f 와, 끝점에서 0 인 연속함수 μ 전체에 대한 것이고, 증명은 다른 문헌으로 미룬다. 이 항목은 f 를 조각마다 연속인 함수로 넓혔고, 곱하는 함수를 k 번 미분가능하고 k 계 도함수가 연속이며 주어진 구간 밖에서 0 이고 음수가 아닌 것으로 좁혔다. 가정을 확인할 함수가 줄어들므로 결론이 더 강하다. 출처의 진술은 등식 꼴이고, 이 항목의 (2)는 부등식 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
조각마다 연속인 함수와 그 한쪽 값 $f(e\pm)$, 적분은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, $k$번 미분가능과 $k$계 도함수는 [[higher-derivative|고계 도함수]]의 것이다. $a < b$이고 $k$는 $1$ 이상인 정수이다. $a \le c < d \le b$인 실수 $c$, $d$에 대하여, 다음을 만족하는 함수 $\eta : [a, b] \to \mathbb{R}$ 전체의 집합을 $\mathscr{B}_k(c, d)$라 하자.

- $\eta$는 $k$번 미분가능하고 $\eta^{(k)}$는 연속이다.
- 모든 $x \in [a, b]$에서 $\eta(x) \ge 0$이고, $c < x < d$가 아닌 모든 $x \in [a, b]$에서 $\eta(x) = 0$이다.

$\mathscr{B}_k(c, d)$의 함수는 모두 $\eta(a) = \eta(b) = 0$이다.

1. (봉우리 함수) $c \le x \le d$이면 $\beta(x) = (x - c)^{k+1}(d - x)^{k+1}$, 그 밖의 $x$에서 $\beta(x) = 0$인 함수 $\beta : [a, b] \to \mathbb{R}$는 $\mathscr{B}_k(c, d)$에 들고, $c < x < d$이면 $\beta(x) > 0$이다.
2. (부등식 꼴) $f$가 $[a, b]$ 위의 조각마다 연속인 함수이고 모든 $\eta \in \mathscr{B}_k(c, d)$에서 $\int_a^b f\eta \ge 0$이면, $c \le e < d$인 모든 $e$에서 $f(e+) \ge 0$이고 $c < e \le d$인 모든 $e$에서 $f(e-) \ge 0$이다.
3. (등식 꼴) $f$가 $[a, b]$ 위의 조각마다 연속인 함수이고 모든 $\eta \in \mathscr{B}_k(c, d)$에서 $\int_a^b f\eta = 0$이면, $c \le e < d$인 모든 $e$에서 $f(e+) = 0$이고 $c < e \le d$인 모든 $e$에서 $f(e-) = 0$이다. $c < e < d$이고 $f$가 $e$에서 연속이면 $f(e) = 0$이다.
4. (구간 전체) $f$가 $[a, b]$ 위의 조각마다 연속인 함수이고, $k$번 미분가능하며 $\eta^{(k)}$가 연속이고 $\eta(a) = \eta(b) = 0$인 모든 $\eta : [a, b] \to \mathbb{R}$에서 $\int_a^b f\eta = 0$이면, $f$는 연속인 모든 점에서 $0$이다. 특히 $f : [a, b] \to \mathbb{R}$가 연속함수이면 $f$는 상수함수 $0$이다.
:::

:::english
Let $f$ be piecewise continuous on $[a,b]$ and let $k\ge1$. If $\int_a^b f\eta=0$ for every $k$ times continuously differentiable $\eta$ with $\eta(a)=\eta(b)=0$, then $f$ vanishes at each of its points of continuity; if $f$ is continuous, then $f=0$. It suffices to assume this for the nonnegative $\eta$ that vanish outside a subinterval $(c,d)$, and then $f(e\pm)=0$ holds on that subinterval. If only $\int_a^b f\eta\ge0$ is assumed for these $\eta$, then $f(e\pm)\ge0$.
:::

## 직관

보이지 않는 함수 $f$를 손전등으로 비추어 본다고 생각합시다. $\eta$를 곱해 적분하는 것은 $\eta$가 $0$이 아닌 곳만 비추어 그 자리의 $f$를 모아 보는 것입니다. 연속함수 $f$가 어느 점에서 양수라면 그 가까이에서도 양수입니다. 그곳만 좁게 비추면 모은 값이 양수입니다. 그러니 어디를 비추어도 모은 값이 $0$이라면 $f$는 양수일 수도 음수일 수도 없습니다.

손전등이 매끄러워야 하는 것이 유일한 문제입니다. 구간의 끝에서 갑자기 꺼지는 함수는 연속도 아닙니다. (1)의 봉우리는 양 끝에서 $k + 1$번 겹쳐 $0$이 되므로 $k$번 미분해도 끊어지지 않습니다.

## 증명

:::idea
$f(e+) < 0$이라면 $e$의 바로 오른쪽 짧은 구간에서 $f$가 음수이다. 그 구간에서만 양수인 봉우리 함수를 곱해 적분하면 음수가 되어 가정에 어긋난다.
:::

:::hint
봉우리 함수를 미분하면 $(x - c)$와 $(d - x)$의 지수가 하나씩 줄어든 같은 꼴의 함수가 된다. 지수가 $2$ 이상인 동안에는 $c$와 $d$에서 미분계수가 $0$이다.
:::

:::proof
**(1).** 거듭제곱 함수의 실수배를 유한 개 더한 함수를 이 증명에서 다항함수라 한다. $1$ 이상인 정수 $n$과 다항함수 $r$에 대하여, $c \le x \le d$이면 $(x - c)^n(d - x)^n r(x)$이고 그 밖의 $x \in [a, b]$에서 $0$인 함수를 $\varphi_{n,r}$라 하자. $c$와 $d$에서 두 식의 값이 모두 $0$이므로 $\varphi_{n,r}$는 [[continuous-function|연속함수]]이다.

$n \ge 2$이면 $\varphi_{n,r}$는 미분가능한 함수이고 도함수는
$$
\begin{aligned}
s(x) &= n(d - x)r(x) - n(x - c)r(x) \\
&\quad + (x - c)(d - x)r'(x)
\end{aligned}
$$
로 둔 다항함수 $s$에 대한 $\varphi_{n-1,s}$이다. $c < x < d$이면 [[derivative-rules|미분의 규칙]]과 [[derivative-of-power|거듭제곱 함수의 미분]]으로 곱을 미분한 것이다. $x < c$이거나 $x > d$이면 $x$ 가까이에서 함수가 $0$이므로 미분계수가 $0$이다. $x = c$이면 오른쪽 미분계수는 다항함수 $(x - c)^n(d - x)^n r(x)$의 $c$에서의 미분계수와 같고, $n \ge 2$이므로 그 값은 $0$이다. $a < c$이면 왼쪽 미분계수도 $0$이다. [[one-sided-derivative|한쪽 미분계수]]의 (2), (3)에 의해 $c$에서의 미분계수는 $0$이고 $\varphi_{n-1,s}(c) = 0$이다. $d$에서도 같다.

$\beta = \varphi_{k+1,1}$이다. 위의 것을 $k$번 되풀이하면 [[higher-derivative|고계 도함수]]의 (2)에 의해 $\beta$는 $k$번 미분가능하고 $\beta^{(k)}$는 어떤 다항함수 $r$에 대한 $\varphi_{1,r}$이므로 연속이다. $c < x < d$이면 $x - c > 0$, $d - x > 0$이므로 $\beta(x) > 0$이다.

**(2).** $c \le e < d$이고 $f(e+) < 0$이라 하자. [[one-sided-limit|한쪽 극한]]의 (5)에 의해 $0 < \delta \le d - e$인 $\delta$가 있어, $e < x < e + \delta$인 $f$의 정의역의 모든 $x$에서 $f(x) < f(e+)/2$이다. (1)을 $c$, $d$ 대신 $e$, $e + \delta$에 써서 얻은 봉우리 함수를 $\beta$라 하면 $\beta \in \mathscr{B}_k(c, d)$이고
$$
\int_a^b f\beta \le \frac{f(e+)}{2}\int_e^{e + \delta} \beta
$$
이다([[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (3)). $\beta$는 $(e, e + \delta)$에서 양수이고 연속이므로 같은 항목의 (4)에 의해 $\int_e^{e+\delta} \beta > 0$이다. 그러면 $\int_a^b f\beta < 0$이 되어 가정에 어긋난다. $c < e \le d$이고 $f(e-) < 0$인 경우는 구간 $[e - \delta, e]$의 봉우리 함수로 같은 모순을 얻는다.

**(3).** (2)를 $f$와 $-f$에 쓰면 한쪽 값이 $0$ 이상이고 $0$ 이하이다. $f$가 $e$에서 연속이면 조각마다 연속미분가능한 함수의 (1)의 (ii)에 의해 $f(e)$는 한쪽 값과 같다.

**(4).** $\mathscr{B}_k(a, b)$의 함수는 모두 가정의 $\eta$이므로 (3)을 $c = a$, $d = b$에 쓰면 모든 한쪽 값이 $0$이다. $a$나 $b$에서 연속이면 그 값도 한쪽 값과 같다.
:::

## 예시와 반례

:::example[봉우리 함수의 모양]
$k = 1$, $[c, d] = [0, 1]$이면 $\beta(x) = x^2(1 - x)^2$입니다. $\beta'(x) = 2x(1 - x)(1 - 2x)$는 $0$과 $1$에서 $0$이므로 바깥의 $0$과 매끄럽게 이어집니다. 최댓값은 $\beta(1/2) = 1/16$입니다.
:::

:::counterexample[곱하는 함수가 적으면 결론이 거짓]
$[0, 1]$에서 $f(x) = 2x - 1$이라 하면 $\eta(x) = x(1 - x)$에서 $\int_0^1 f\eta = 0$입니다. $f$가 $x = 1/2$에 대해 부호를 바꾸는 대칭이고 $\eta$는 부호를 바꾸지 않는 대칭이기 때문입니다. $\eta$ 하나로는 $f = 0$을 알 수 없습니다. 짧은 구간마다 하나씩 넣어 볼 수 있어야 합니다.
:::

:::counterexample[연속이 아닌 점의 값은 알 수 없다]
$f$가 $1/2$에서 $1$이고 $[0, 1]$의 나머지 점에서 $0$이면 모든 $\eta$에서 $\int_0^1 f\eta = 0$이지만 $f(1/2) \ne 0$입니다. $f(1/2\pm) = 0$이므로 (3)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[(2)의 봉우리 함수로 $(x - c)(d - x)$를 쓰면 왜 안 되는가?]
$c$의 오른쪽 미분계수가 $d - c$이고 왼쪽은 $0$이어서 $c$에서 꺾입니다. 그래서 바깥을 $0$으로 두면 한 번도 미분가능하지 않습니다. 지수를 $k + 1$로 올린 것은 $k$번 미분가능하고 $k$계 도함수가 연속이게 하기 위해서입니다.
:::

:::check[연속함수 $f$가 끝점에서 $0$인 모든 연속미분가능한 $\eta$에 대해 $\int_a^b f\eta = 0$이면 $f(a)$는 얼마인가?]
$0$입니다. $\eta(a) = 0$이므로 $f(a)$의 값이 적분에 곧바로 나타나지는 않지만, (4)에 의해 $(a, b)$에서 $f = 0$이고 $f$가 $a$에서 연속이므로 $f(a) = 0$입니다.
:::
