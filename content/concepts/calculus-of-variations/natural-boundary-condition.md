---
title: 자유 끝점의 조건
title_en: The Natural Boundary Condition
aliases: [자유 끝점의 조건, 자연 경계조건, 자유 끝점 문제, 끝점 비용, natural boundary condition, free endpoint problem]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 오른쪽 끝의 높이를 정하지 않은 문제에서는 약한 극소가 방정식에 더해 끝점의 조건 하나를 스스로 만족한다. 끝의 높이에 비용을 더한 문제까지 다루고, 볼록한 문제에서는 두 조건이 최소이기에 충분함을 증명한다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, euler-lagrange-equation, convex-lagrangian-sufficiency, continuously-differentiable, convex-function, convexity-by-derivatives, interior-extremum, chain-rule]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "Functional derivatives 소절에서 일차 변분을 부분적분하고 경계항을 말하는 자리 (원고 593–600행)"
    checked: original
    note: "출처는 끝점을 고정하거나 경계항이 0이 되는 경계조건을 고른다고 말한다. 이 항목은 거꾸로 끝점을 풀어 두면 경계항이 0이 되는 조건이 최소에서 저절로 나온다는 것을 증명한다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "Theorem 10의 식 (2.10) (p.33), Remark 21 (p.35)"
    checked: original
    note: "최적제어의 꼴로, 끝점이 자유로우면 수반벡터의 끝값이 끝점 비용의 기울기로 정해진다고 적은 자리이다. 부호의 약속이 다르다. 최단강하선에서 끝점의 높이를 자유롭게 두면 접선이 수평인 곳에서 끝난다는 Remark 26 (p.56)이 이런 조건의 예이다. 이 항목은 최대 원리를 쓰지 않고 일차 변분으로 (1)–(4)를 직접 증명한다."
  - ref: soga-tonelli-calculus-of-variations
    loc: "§1 Introduction의 식 (1.1) (p.2), §2.1 Problem with one fixed end point and one free end point (p.5)"
    checked: original
    note: "한 끝을 고정하고 다른 끝점의 값의 함수를 적분에 더해 가장 작게 하는 문제를 놓은 자리이다. 자유로운 쪽이 왼쪽 끝이고, 더하는 함수는 연속이라고만 가정한다. 이 항목의 자유 끝점 문제와 같은 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$와 꺾인 점은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, $L_p$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이다. $\delta\mathfrak{J}_L$은 [[first-variation|일차 변분]]의 것이고, 적분 꼴은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이며 $A$는 실수이고, $g : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능한]] 함수이다.

**자유 끝점 문제.** $\Omega$ 안에 있고 $y(a) = A$인 $y \in \mathsf{PC}^1[a, b]$ 전체의 집합을 $\mathscr{F}$라 하자. $y(b)$는 정하지 않는다. $y \in \mathscr{F}$에 대하여
$$
\mathfrak{G}(y) = \mathfrak{J}_L(y) + g(y(b))
$$
로 둔다. $\mathscr{F}$에서 $\mathfrak{G}$를 가장 작게 하는 함수를 찾는 문제를 **자유 끝점 문제**(free endpoint problem)라 하고 $g$를 **끝점 비용**이라 한다. $g$가 상수함수 $0$이어도 된다. $y_0 \in \mathscr{F}$가 이 문제의 전역 최소, 강한 극소, 약한 극소라는 것과 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 정의에서 $\mathscr{Y}$를 $\mathscr{F}$로, $\mathfrak{J}_L$을 $\mathfrak{G}$로 바꾼 것이다.

다음이 성립한다. $y_0 \in \mathscr{F}$이다.

1. (필요조건) $y_0$이 자유 끝점 문제의 약한 극소이면, $y_0$은 $L$의 오일러–라그랑주 방정식의 적분 꼴을 만족하고
   $$
   L_p(b, y_0(b), y_0'(b)) = -g'(y_0(b))
   $$
   이다. $g = 0$이면 이 등식은 $L_p(b, y_0(b), y_0'(b)) = 0$이고, 이것을 **자연 경계조건**(natural boundary condition)이라 한다.
2. (일차 변분으로 쓰기) (1)의 두 결론이 함께 성립하는 것은 정확히, $\eta(a) = 0$인 모든 $\eta \in \mathsf{PC}^1[a, b]$에서
   $$
   \delta\mathfrak{J}_L(y_0; \eta) + g'(y_0(b))\,\eta(b) = 0
   $$
   일 때이다.
3. (볼록하면 충분하다) $L$이 $[a, b]$에서 $(y, p)$에 대해 [[convex-lagrangian-sufficiency|볼록]]하고 $g$가 [[convex-function|볼록]]이라 하자. 다음 셋은 서로 같다. (가) $y_0$은 적분 꼴과 (1)의 등식을 만족한다. (나) $y_0$은 자유 끝점 문제의 약한 극소이다. (다) $y_0$은 자유 끝점 문제의 전역 최소이다. 여기에 더해 볼록 라그랑지언과 최소의 (3)의 가정, 곧 $q \ne q_0$일 때마다 접평면 부등식이 $<$로 성립한다는 것까지 만족하면, (가)를 만족하는 $y_0$은 엄격한 전역 최소이고 (가)를 만족하는 함수는 $\mathscr{F}$에 하나뿐이다.
4. (양쪽 끝이 자유로울 때) $h : \mathbb{R} \to \mathbb{R}$도 연속미분가능하다고 하고, $\Omega$ 안에 있는 $\mathsf{PC}^1[a, b]$의 함수 전체에서 $h(y(a)) + \mathfrak{J}_L(y) + g(y(b))$를 생각하자. $y_0$이 같은 뜻으로 이 양의 약한 극소이면, $y_0$은 적분 꼴을 만족하고 (1)의 등식과
   $$
   L_p(a, y_0(a), y_0'(a)) = h'(y_0(a))
   $$
   를 만족한다.
:::

:::english
Let $\mathscr{F}$ be the set of $y\in\mathsf{PC}^1[a,b]$ lying in $\Omega$ with $y(a)=A$, the value $y(b)$ being free, and let $\mathfrak{G}(y)=\mathfrak{J}_L(y)+g(y(b))$ with $g$ continuously differentiable (possibly $g=0$); global, strong and weak minima of this **free endpoint problem** are defined as before with $\mathfrak{G}$ in place of $\mathfrak{J}_L$. If $y_0$ is a weak minimum, then it satisfies the integral form of the Euler–Lagrange equation and $L_p(b,y_0(b),y_0'(b))=-g'(y_0(b))$. For $g=0$ this is the **natural boundary condition** $L_p=0$ at $b$. The two conditions together are equivalent to $\delta\mathfrak{J}_L(y_0;\eta)+g'(y_0(b))\eta(b)=0$ for all $\eta\in\mathsf{PC}^1[a,b]$ with $\eta(a)=0$. If $L$ is convex in $(y,p)$ on $[a,b]$ and $g$ is convex, then the two conditions, being a weak minimum, and being a global minimum are equivalent; if moreover the tangent plane inequality is strict whenever $q\ne q_0$, such a $y_0$ is the strict global minimum and the only element of $\mathscr{F}$ satisfying the conditions. If both ends are free and $h(y(a))+\mathfrak{J}_L(y)+g(y(b))$ is considered, a weak minimum also satisfies $L_p(a,y_0(a),y_0'(a))=h'(y_0(a))$.
:::

## 직관

오른쪽 끝에 고리를 달아 세로 막대를 따라 미끄러지게 한 줄을 생각합시다. 끝을 못으로 박으면 끝의 높이는 우리가 정한 값입니다. 고리를 풀어 두면 높이는 줄이 스스로 정합니다. 세로로 미는 힘이 남아 있으면 고리가 움직일 것이므로, 멈춘 자리에서는 그 힘이 $0$입니다. $L_p$가 그 힘의 구실을 합니다.

식으로는 일차 변분의 끝점 항이 이 일을 합니다. $y_0$이 적분 꼴을 만족하면 일차 변분은 $L_p(b)\,\eta(b) - L_p(a)\,\eta(a)$뿐입니다. 끝점을 고정한 문제에서는 $\eta(b) = 0$이라 이 항이 보이지 않았습니다. 이제 $\eta(b)$를 마음대로 잡을 수 있으므로 그 계수가 $0$이어야 합니다. 끝의 높이에 비용 $g$를 물리면 비용의 기울기와 $L_p$가 균형을 이룹니다.

고정 끝점 문제에서는 끝점의 조건이 둘 주어졌습니다. 자유 끝점 문제에서는 하나만 주어지지만, 모자란 하나를 최소라는 조건이 채웁니다.

## 증명

:::idea
끝점을 고정한 변분으로 방정식을 얻고, 끝점을 움직이는 변분 하나로 끝점의 조건을 얻는다. 볼록한 경우에는 $L$의 접평면 부등식과 $g$의 접선 부등식을 더하면 끝점의 항이 지워진다.
:::

:::hint
$\eta(a) = 0$이고 $\eta(b)$는 아무 값이나 될 때 $s$의 함수 $\mathfrak{G}(y_0 + s\eta)$를 미분하라.
:::

:::hint
$\eta(b) = 0$인 것만 먼저 쓰면 무엇이 나오는가? 그 다음에 $\eta(b) \ne 0$인 것 하나를 쓴다.
:::

:::proof
"E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이고, "볼록 (n)"은 [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 번호이다.

**(2).** $y_0$이 (1)의 두 결론을 만족한다고 하자. $\eta(a) = 0$이면 E–L (4)에 의해 $\delta\mathfrak{J}_L(y_0; \eta) = L_p(b, y_0(b), y_0'(b))\,\eta(b) = -g'(y_0(b))\,\eta(b)$이다. 거꾸로 $\eta(a) = 0$인 모든 $\eta$에서 등식이 성립한다고 하자. $\eta \in \mathsf{PC}^1_0[a, b]$이면 $\eta(b) = 0$이므로 $\delta\mathfrak{J}_L(y_0; \eta) = 0$이고, E–L (2)에 의해 $y_0$은 적분 꼴을 만족한다. 이제 $\eta(x) = x - a$를 넣으면 E–L (4)에 의해
$$
\begin{aligned}
&\bigl(L_p(b, y_0(b), y_0'(b)) \\
&\quad + g'(y_0(b))\bigr)(b - a) = 0
\end{aligned}
$$
이고 $b - a \ne 0$이므로 (1)의 등식이 나온다.

**(1).** $\eta \in \mathsf{PC}^1[a, b]$이고 $\eta(a) = 0$이라 하자. [[first-variation|일차 변분]]의 (3)에 의해 $s_0 > 0$이 있어 $|s| \le s_0$이면 $y_0 + s\eta$는 $\Omega$ 안에 있고, 따라서 $\mathscr{F}$에 든다. $\varphi(s) = \mathfrak{G}(y_0 + s\eta)$로 두면 같은 번호와 [[chain-rule|연쇄법칙]]의 (1)에 의해 $\varphi$는 $0$에서 미분가능하고
$$
\begin{aligned}
\varphi'(0) = {} &\delta\mathfrak{J}_L(y_0; \eta) \\
&+ g'(y_0(b))\,\eta(b)
\end{aligned}
$$
이다. $\eta$와 $\eta'$은 유계이므로 $|s|$가 작으면 $s\eta$와 $s\eta'$의 절댓값은 약한 극소의 $\delta$보다 작고 $\varphi(0) \le \varphi(s)$이다. [[interior-extremum|극값을 갖는 점에서 미분계수는 0]]이라는 정리((3))에 의해 $\varphi'(0) = 0$이다. (2)에 의해 두 결론이 성립한다.

**(3).** (다)이면 (나)인 것은 정의이고, (나)이면 (가)인 것은 (1)이다. (가)를 가정하고 $y \in \mathscr{F}$, $\eta = y - y_0$이라 하자. $\eta(a) = 0$이다. 볼록 (1)과 [[convexity-by-derivatives|도함수와 볼록함수]]의 (1)에 의해
$$
\begin{aligned}
\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) &\ge \delta\mathfrak{J}_L(y_0; \eta), \\
g(y(b)) - g(y_0(b)) &\ge g'(y_0(b))\,\eta(b)
\end{aligned}
$$
이다. 더하면 (2)에 의해 $\mathfrak{G}(y) - \mathfrak{G}(y_0) \ge 0$이다. 따라서 (다)이다.

볼록 (3)의 가정을 더하고 $\mathfrak{G}(y) = \mathfrak{G}(y_0)$이라 하자. 위의 두 부등식은 모두 등식이다. 볼록 (1)에 의해 유한 개의 점을 뺀 $x$에서 접평면 부등식이 등식이고, 가정에 의해 그런 $x$에서 $y'(x) = y_0'(x)$이다. [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (6)에 의해 $y - y_0$은 상수함수이고 $a$에서 $0$이므로 $y = y_0$이다. (가)를 만족하는 함수는 모두 전역 최소이고 값이 같으므로 하나뿐이다.

**(4).** $\eta \in \mathsf{PC}^1[a, b]$를 아무 끝값이나 갖게 잡는다. (1)에서처럼 $s$로 미분하면
$$
\begin{aligned}
&h'(y_0(a))\,\eta(a) + \delta\mathfrak{J}_L(y_0; \eta) \\
&\quad + g'(y_0(b))\,\eta(b) = 0
\end{aligned}
$$
이다. $\eta(a) = 0$인 $\eta$만 쓰면 (2)에 의해 적분 꼴과 (1)의 등식이 나온다. $\eta(x) = b - x$를 넣으면 E–L (4)에 의해 $\bigl(h'(y_0(a)) - L_p(a, y_0(a), y_0'(a))\bigr)(b - a) = 0$이다.
:::

## 예시와 반례

:::example[끝을 풀어 두면 값이 작아진다]
$\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}p^2 + y$, $[0, 1]$, $A = 0$이고 $g = 0$이라 합시다. 방정식은 $y'' = 1$이고 자연 경계조건은 $y'(1) = 0$입니다. $y_0 = \tfrac{1}{2}x^2 - x$가 둘을 만족하고, $L$은 볼록하며 $p$에 대해 순볼록이므로 (3)에 의해 하나뿐인 최소입니다. 값은
$$
\begin{aligned}
&\int_0^1 \Bigl(\tfrac{1}{2}(x - 1)^2 \\
&\qquad + \tfrac{1}{2}x^2 - x\Bigr)dx = -\tfrac{1}{6}
\end{aligned}
$$
입니다. 끝을 $y(1) = 0$으로 고정하면 최소는 $\tfrac{1}{2}(x^2 - x)$이고 값은 $-\tfrac{1}{24}$로 더 큽니다. 이 함수의 $y'(1)$은 $\tfrac{1}{2}$로 $0$이 아닙니다.
:::

:::example[끝점에 용수철을 단 경우]
$L = \tfrac{1}{2}p^2$, $[0, 1]$, $A = 0$이고 $k > 0$, $g(u) = \tfrac{1}{2}k(u - 1)^2$이라 합시다. 적분 꼴에서 $y_0 = mx$이고, 끝점의 조건은 $m = -k(m - 1)$입니다. 따라서 $m = \dfrac{k}{1 + k}$입니다. $k$가 크면 $m$은 $1$에 가깝습니다. 끝점을 $1$에 두라는 요구가 강해질수록 고정 끝점 문제에 가까워집니다.
:::

:::counterexample[끝점 비용이 볼록하지 않으면 충분하지 않다]
$L = \tfrac{1}{2}p^2$, $[0, 1]$, $A = 0$, $g(u) = -u^2$이라 합시다. 상수함수 $0$은 적분 꼴을 만족하고 $L_p = 0 = -g'(0)$이므로 (1)의 두 결론을 만족합니다. 그런데 $\mathfrak{G}(sx) = \tfrac{1}{2}s^2 - s^2 = -\tfrac{1}{2}s^2$이므로 $0$은 약한 극소가 아니고, $\mathfrak{G}$는 아래로 유계도 아닙니다.
:::

:::counterexample[자연 경계조건을 만족하는 함수가 없는 경우]
$L = p$, $g = 0$이면 $L_p = 1$이므로 자연 경계조건은 결코 성립하지 않습니다. 따라서 (1)에 의해 약한 극소가 없습니다. 실제로 $\mathfrak{G}(y) = y(b) - A$이고 $y(b)$는 얼마든지 작아질 수 있습니다. 끝점을 고정한 문제에서는 모든 허용함수가 최소였습니다.
:::

## 확인 질문

:::check[점 $(0, 0)$에서 세로선 $x = 1$까지 가는 가장 짧은 그래프는 무엇인가?]
$L = \sqrt{1 + p^2}$이고 $g = 0$입니다. 적분 꼴에서 $y_0$은 일차함수이고, 자연 경계조건 $\dfrac{y_0'(1)}{\sqrt{1 + y_0'(1)^2}} = 0$에서 $y_0'(1) = 0$입니다. 따라서 $y_0 = 0$, 곧 세로선에 수직인 선분입니다. $L$은 볼록하고 $p$에 대해 순볼록이므로 (3)에 의해 하나뿐인 최소입니다.
:::

:::check[(1)의 등식은 $y_0'(b) = 0$과 같은 뜻인가?]
일반적으로는 아닙니다. 조건은 $L_p$에 관한 것입니다. $L = \tfrac{1}{2}(p - 1)^2$이고 $g = 0$이면 $L_p = p - 1$이므로 조건은 $y_0'(b) = 1$입니다.
:::
