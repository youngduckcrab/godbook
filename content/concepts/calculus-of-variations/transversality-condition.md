---
title: 횡단 조건
title_en: The Transversality Condition
aliases: [횡단 조건, 변분법의 횡단 조건, 움직이는 끝점, transversality condition, variable endpoint problem]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 끝점이 곡선 위를 움직여도 되는 문제에서 약한 극소가 끝점에서 만족하는 등식을 끌어낸다. 적분하는 구간의 끝까지 함께 움직일 때 범함수의 값이 변하는 비율을 셈하고, 길이에 무게를 준 문제에서는 그래프가 곡선과 직교함을 보인다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, euler-lagrange-equation, natural-boundary-condition, continuously-differentiable, continuously-differentiable-map, derivative, chain-rule, interior-extremum, oriented-integral]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "Theorem 10과 식 (2.8)–(2.10) (p.33), Remark 21 (p.35), 2.2.3절의 'More general transversality conditions' (p.38)"
    checked: original
    note: "최적제어의 최대 원리에 딸린 횡단 조건을 적은 자리이다. 끝 시각이 자유로울 때의 조건 (2.8)과 끝점이 집합 위를 움직일 때의 조건 (2.9), (2.10)이 따로 적혀 있다. 이 항목은 끝점이 그래프 위를 움직이는 한 변수의 문제만 다루고, 최대 원리를 쓰지 않고 구간의 끝을 옮기는 변분을 직접 미분해 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$와 꺾인 점은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, $L_p$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이며, 적분 꼴은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이며 $A$는 실수이다. $I$는 $b$를 품는 열린구간이고 $\psi : I \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능한]] 함수이다.

**끝점이 움직이는 문제.** $\beta \in I$, $\beta > a$이고 $y \in \mathsf{PC}^1[a, \beta]$가 $\Omega$ 안에 있으며 $y(a) = A$, $y(\beta) = \psi(\beta)$일 때 $(\beta, y)$를 **$\psi$ 위에서 끝나는 허용쌍**이라 한다. 그 값은 $\mathfrak{J}_L(y) = \int_a^\beta L(x, y(x), y'(x))\,dx$이다.

**접선으로 늘이기.** $y_0 \in \mathsf{PC}^1[a, b]$에 대하여
$$
\begin{aligned}
&w(x) = y_0(x) \quad (a \le x \le b), \\
&w(x) = y_0(b) + y_0'(b)(x - b) \\
&\qquad (x \ge b)
\end{aligned}
$$
로 정한 함수 $w$를 $y_0$을 오른쪽으로 접선을 따라 늘인 함수라 한다.

**약한 극소.** $(b, y_0)$이 허용쌍이고 $w$가 위와 같다고 하자. 실수 $\delta > 0$이 있어 다음을 만족하는 모든 허용쌍 $(\beta, y)$에서 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$일 때, $(b, y_0)$이 **$\psi$ 위에서 끝나는 문제의 약한 극소**라 한다: $|\beta - b| < \delta$이고, $[a, \beta]$의 모든 $x$에서 $|y(x) - w(x)| < \delta$이며, $[a, \beta]$에서 $y$의 꺾인 점도 $w$의 꺾인 점도 아닌 모든 $x$에서 $|y'(x) - w'(x)| < \delta$이다.

다음이 성립한다. $(b, y_0)$은 $\psi$ 위에서 끝나는 허용쌍이다.

1. (끝점을 옮길 때의 변화율) $y_0$이 적분 꼴을 만족한다고 하고 $w$가 위와 같다고 하자. $\beta > a$인 $\beta \in I$에 대하여
   $$
   \begin{aligned}
   &\tau(\beta) = \frac{\psi(\beta) - w(\beta)}{\beta - a}, \\
   &y_\beta(x) = w(x) + \tau(\beta)(x - a) \\
   &\qquad (a \le x \le \beta)
   \end{aligned}
   $$
   로 두면 $y_b = y_0$이다. $b$에 충분히 가까운 모든 $\beta$에서 $(\beta, y_\beta)$는 허용쌍이고, $\beta$에서의 값이 $\mathfrak{J}_L(y_\beta)$인 함수는 $b$에서 미분가능하며 그 미분계수는
   $$
   \begin{aligned}
   &L(b, y_0(b), y_0'(b)) \\
   &\ + \bigl(\psi'(b) - y_0'(b)\bigr) \\
   &\ \ \cdot L_p(b, y_0(b), y_0'(b))
   \end{aligned}
   $$
   이다.
2. (횡단 조건) $(b, y_0)$이 $\psi$ 위에서 끝나는 문제의 약한 극소이면, $y_0$은 적분 꼴을 만족하고 $x = b$에서
   $$
   L + (\psi' - y_0')\,L_p = 0
   $$
   이다. $L$과 $L_p$는 $(b, y_0(b), y_0'(b))$에서의 값이다. 이 등식을 **횡단 조건**(transversality condition)이라 한다.
3. (왼쪽 끝) 오른쪽 끝을 고정하고 왼쪽 끝이 $a$를 품는 열린구간 위의 연속미분가능한 함수 $\psi$의 그래프 위를 움직이는 문제에서, 허용쌍과 왼쪽으로 접선을 따라 늘인 함수와 약한 극소를 같은 방법으로 정한다. $(a, y_0)$이 그 문제의 약한 극소이면 $y_0$은 적분 꼴을 만족하고, $x = a$에서 $L + (\psi' - y_0')\,L_p = 0$이다.
4. (두 가지 특수한 경우) $(b, y_0)$이 $\psi$ 위에서 끝나는 문제의 약한 극소라 하자.
   - (i) $\psi$가 상수함수이면 $x = b$에서 $L - y_0' L_p = 0$이다.
   - (ii) $G$가 $\mathbb{R}^2$의 열린집합이고 $n : G \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하며 늘 $n > 0$이고, $\Omega = \{(x, u, q) \in \mathbb{R}^3 : (x, u) \in G\}$, $L(x, u, q) = n(x, u)\sqrt{1 + q^2}$이면
     $$
     1 + \psi'(b)\,y_0'(b) = 0
     $$
     이다. 곧 $y_0$의 그래프의 방향 $(1, y_0'(b))$와 $\psi$의 그래프의 방향 $(1, \psi'(b))$는 직교한다.
:::

:::english
Let $\psi$ be continuously differentiable on an open interval $I\ni b$. An admissible pair ending on $\psi$ is $(\beta,y)$ with $\beta\in I$, $\beta>a$, $y\in\mathsf{PC}^1[a,\beta]$ lying in $\Omega$, $y(a)=A$, $y(\beta)=\psi(\beta)$; its value is $\int_a^\beta L(x,y,y')dx$. Extend $y_0$ to the right of $b$ along its tangent to $w$. The pair $(b,y_0)$ is a **weak minimum of the problem ending on $\psi$** if, for some $\delta>0$, its value is at most that of every admissible pair with $|\beta-b|<\delta$ and $|y-w|<\delta$, $|y'-w'|<\delta$ on $[a,\beta]$ (the latter off corners). If $y_0$ satisfies the integral form of the Euler–Lagrange equation and $y_\beta=w+\tau(\beta)(x-a)$ with $\tau(\beta)=(\psi(\beta)-w(\beta))/(\beta-a)$, then the pairs $(\beta,y_\beta)$ are admissible for $\beta$ near $b$ and $\beta\mapsto\mathfrak{J}_L(y_\beta)$ has derivative $L+(\psi'-y_0')L_p$ at $b$. Hence a weak minimum satisfies the integral form and the **transversality condition** $L+(\psi'-y_0')L_p=0$ at $x=b$. The same equation holds at $x=a$ when the left end moves on the graph of $\psi$ and the right end is fixed. If $\psi$ is constant the condition reads $L-y_0'L_p=0$; if $L=n(x,u)\sqrt{1+q^2}$ with $n>0$, it reads $1+\psi'(b)y_0'(b)=0$, that is, the two graphs meet at a right angle.
:::

## 직관

강가까지 가장 짧은 길로 걸어가려면 강둑과 직각으로 만나는 길을 고릅니다. 비스듬히 만난다면 도착점을 강둑을 따라 조금 옮겨 길을 줄일 수 있기 때문입니다. 횡단 조건은 이 생각을 아무 라그랑지언에나 옮긴 것입니다.

도착점을 오른쪽으로 조금 옮기면 값이 두 가지로 바뀝니다. 적분하는 구간이 길어져 $L$만큼 늘고, 도착하는 높이가 달라집니다. 늘인 접선은 $y_0'(b)$의 비율로 오르는데 도착해야 할 높이는 $\psi'(b)$의 비율로 변하므로, 끝점의 높이를 $\psi' - y_0'$의 비율로 고쳐야 합니다. 높이를 고치는 값은 [[natural-boundary-condition|자유 끝점의 조건]]에서 본 대로 단위 높이마다 $L_p$입니다. 둘의 합이 (1)의 미분계수입니다.

끝점이 세로선 위를 움직이는 문제는 $\psi$의 그래프로 적을 수 없습니다. 그 경우가 자유 끝점의 조건이고 $L_p = 0$입니다. (1)의 식을 $\psi'$으로 나누고 $\psi'$을 끝없이 크게 하면 남는 것이 $L_p$라는 데서 두 조건이 이어집니다.

## 증명

:::idea
끝점을 옮기면서 끝의 높이를 맞추는 함수족 $y_\beta$를 식으로 적고, 값을 $[a, b]$ 위의 적분과 $b$에서 $\beta$까지의 짧은 적분으로 나누어 미분한다.
:::

:::hint
$[a, b]$ 위의 적분은 $\tau(\beta)$를 거쳐서만 $\beta$에 의존한다. 일차 변분의 (3)과 연쇄법칙을 쓴다.
:::

:::hint
짧은 구간의 적분을 $\beta - b$로 나눈 것은 피적분함수가 연속이면 무엇으로 가는가?
:::

:::proof
"범함수 (n)"은 [[variational-functional|변분 문제와 범함수]]의 번호이고 "조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다.

**(1).** $y_0(b) = \psi(b)$이므로 $\tau(b) = 0$이고 $y_b = y_0$이다. $w$의 $b$에서의 왼쪽과 오른쪽 미분계수는 모두 $y_0'(b)$이므로 $w$는 $b$에서 미분가능하고 $w'(b) = y_0'(b)$이며, $w'$은 $b$를 품는 어떤 열린구간에서 연속이다. 따라서 $\tau$는 $b$에서 미분가능하고, 분자가 $b$에서 $0$이므로
$$
\tau'(b) = \frac{\psi'(b) - y_0'(b)}{b - a}
$$
이다.

$\Omega$는 열린집합이고 $(x, w(x), w'(x))$는 $x$가 오른쪽에서 $b$로 갈 때 $\Omega$의 점 $(b, y_0(b), y_0'(b))$로 간다. 그러므로 $b_1 > b$가 있어 $b_1 \in I$이고 $w|_{[a, b_1]}$은 $\Omega$ 안에 있는 $\mathsf{PC}^1[a, b_1]$의 함수이다(조각 (9)의 (ii)). 이 함수에 대한 범함수 (2)의 여유 $\rho$를 잡고 $N = \max\{b_1 - a, 1\}$로 두자. $|t| \le \rho/N$이면 $x$에서의 값이 $w(x) + t(x - a)$인 함수 $w_t$는 $[a, b_1]$에서 $\Omega$ 안에 있고, 범함수 (3)에 의해 $[a, b_1]$의 닫힌 부분구간으로 제한해도 그렇다. $\tau$는 $b$에서 연속이고 $\tau(b) = 0$이므로, $b$에 가까운 모든 $\beta$에서 $\beta \in I$, $a < \beta \le b_1$이고 $|\tau(\beta)| \le \rho/N$이다. 그때 $y_\beta$는 $w_{\tau(\beta)}$의 $[a, \beta]$로의 제한이고, $y_\beta(a) = A$, $y_\beta(\beta) = w(\beta) + \tau(\beta)(\beta - a) = \psi(\beta)$이므로 $(\beta, y_\beta)$는 허용쌍이다.

$\eta(x) = x - a$로 두고 $\varphi(t) = \mathfrak{J}_L(y_0 + t\eta)$라 하자($y_0 + t\eta$는 $[a, b]$ 위의 함수이다). $E(t, x) = L(x, w_t(x), w_t'(x))$로 쓰면, [[oriented-integral|방향 있는 적분]]으로
$$
\begin{aligned}
\mathfrak{J}_L(y_\beta) = {} &\varphi(\tau(\beta)) \\
&+ \int_b^\beta E(\tau(\beta), x)\,dx
\end{aligned}
$$
이다. $\beta < b$이면 둘째 항은 $[\beta, b]$ 위의 적분을 뺀 것이다.

첫째 항. [[first-variation|일차 변분]]의 (3)에 의해 $\varphi$는 $0$에서 미분가능하고 $\varphi'(0) = \delta\mathfrak{J}_L(y_0; \eta)$이다. $y_0$이 적분 꼴을 만족하고 $\eta(a) = 0$, $\eta(b) = b - a$이므로 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (4)에 의해 $\varphi'(0) = L_p(b, y_0(b), y_0'(b))(b - a)$이다. [[chain-rule|연쇄법칙]]의 (1)에 의해 첫째 항은 $b$에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&\varphi'(0)\,\tau'(b) \\
&\quad = \bigl(\psi'(b) - y_0'(b)\bigr) \\
&\qquad \cdot L_p(b, y_0(b), y_0'(b))
\end{aligned}
$$
이다.

둘째 항. $\varepsilon > 0$이라 하자. $L$은 $(b, y_0(b), y_0'(b))$에서 연속이고, $w$와 $w'$은 $b$에서 연속이며, $\beta$가 $b$로 가면 $\tau(\beta)$는 $0$으로 간다. 따라서 $\beta$가 $b$에 충분히 가까우면 $b$와 $\beta$ 사이의 모든 $x$에서
$$
\begin{aligned}
&\bigl|E(\tau(\beta), x) \\
&\quad - L(b, y_0(b), y_0'(b))\bigr| \le \varepsilon
\end{aligned}
$$
이다. 적분하면 둘째 항과 $L(b, y_0(b), y_0'(b))(\beta - b)$의 차의 절댓값은 $\varepsilon|\beta - b|$ 이하이다. 둘째 항은 $\beta = b$에서 $0$이므로 $b$에서 미분가능하고 그 미분계수는 $L(b, y_0(b), y_0'(b))$이다. 둘을 더하면 (1)이다.

**(2).** $\beta = b$인 허용쌍만 보면 $y_0$은 $L$, $a$, $b$, $A$, $\psi(b)$의 변분 문제의 약한 극소이다. 오일러–라그랑주 방정식의 (1)에 의해 $y_0$은 적분 꼴을 만족한다. (1)의 $y_\beta$에서 $|y_\beta - w| \le |\tau(\beta)|N$이고 $|y_\beta' - w'| = |\tau(\beta)|$이므로, $\beta$가 $b$에 가까우면 $(\beta, y_\beta)$는 약한 극소의 정의의 조건을 만족하고 $\mathfrak{J}_L(y_b) \le \mathfrak{J}_L(y_\beta)$이다. [[interior-extremum|극값을 갖는 점에서 미분계수는 0]]이라는 정리((3))에 의해 (1)의 미분계수는 $0$이다.

**(3).** $\hat{\Omega} = \{(x, u, q) : (-x, u, -q) \in \Omega\}$ 위의 라그랑지언 $\hat{L}(x, u, q) = L(-x, u, -q)$와 $\hat{y}(x) = y(-x)$, $\hat{\psi}(x) = \psi(-x)$를 생각하자. $[\alpha, b]$ 위의 함수 $y$에 대해 $\hat{y}$는 $[-b, -\alpha]$ 위의 함수이고 $\hat{y}'(x) = -y'(-x)$이므로 $\hat{y}$의 피적분함수는 $f(x) = L(x, y(x), y'(x))$로 쓸 때 $x$에서의 값이 $f(-x)$인 함수이다. $W(x) = \int_\alpha^x f$로 두면 $x$에서의 값이 $-W(-x)$인 함수의 도함수가 유한 개의 점을 빼고 이것이므로, 조각 (6)과 (7)에 의해 $\mathfrak{J}_{\hat{L}}(\hat{y}) = W(b) - W(\alpha) = \mathfrak{J}_L(y)$이다. 접선을 따라 늘인 함수와 값의 차, 기울기의 차의 절댓값도 그대로 옮겨진다. 따라서 $(-a, \hat{y}_0)$은 $\hat{\psi}$ 위에서 끝나는 $\hat{L}$의 문제의 약한 극소이고, (2)에 의해 적분 꼴과 $x = -a$에서의 횡단 조건을 만족한다. $\hat{L}_p(x, u, q) = -L_p(-x, u, -q)$이므로 그 횡단 조건은 $x = a$에서
$$
\begin{aligned}
&L + (-\psi' + y_0')(-L_p) \\
&\quad = L + (\psi' - y_0')\,L_p = 0
\end{aligned}
$$
이다. $y_0$이 적분 꼴을 만족하는 것은 (2)에서처럼 왼쪽 끝을 $a$로 고정한 문제의 약한 극소라는 데서 나온다.

**(4).** (i)은 $\psi' = 0$을 넣은 것이다. (ii). $L_p = \dfrac{n\,q}{\sqrt{1 + q^2}}$이므로 $q = y_0'(b)$, $\nu = n(b, y_0(b))$로 쓰면 횡단 조건은
$$
\begin{aligned}
0 &= \nu\sqrt{1 + q^2} \\
&\quad + (\psi'(b) - q)\frac{\nu q}{\sqrt{1 + q^2}} \\
&= \frac{\nu\,(1 + \psi'(b)\,q)}{\sqrt{1 + q^2}}
\end{aligned}
$$
이다. $\nu > 0$이므로 $1 + \psi'(b)\,q = 0$이고, 이것이 $(1, q)$와 $(1, \psi'(b))$의 내적이다.
:::

## 예시와 반례

:::example[수평선 위에서 끝나는 문제]
$\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}p^2 + 2$, $a = 0$, $A = 0$이고 $\psi$가 값이 $1$인 상수함수라 합시다. 적분 꼴에서 $y_0 = mx$이고 $y_0(b) = 1$이므로 $m = 1/b$입니다. (4)의 (i)은 $L - y_0' L_p = 2 - \tfrac{1}{2}m^2 = 0$이므로 $m = 2$, $b = \tfrac{1}{2}$입니다. 직접 셈하면 $[0, \beta]$에서 $1$까지 오르는 일차함수의 값은 $\dfrac{1}{2\beta} + 2\beta$이고, 이것은 $\beta = \tfrac{1}{2}$에서 가장 작습니다. $\tfrac{1}{2}p^2$만 있으면 천천히 오를수록 싸지만, 상수항 $2$가 오래 걸리는 것에 값을 매깁니다.
:::

:::counterexample[직교하지만 극소가 아닌 선분]
$L = \sqrt{1 + p^2}$, $a = 0$, $A = 0$, $\psi(x) = 2 - x - 2(x - 1)^2$이라 합시다. $b = 1$에서 $\psi(1) = 1$, $\psi'(1) = -1$이고, 선분 $y_0 = x$는 $1 + \psi'(1)\,y_0'(1) = 0$을 만족합니다. 그런데 원점에서 $(1 + h, \psi(1 + h))$까지의 거리의 제곱은
$$
\begin{aligned}
&(1 + h)^2 + (1 - h - 2h^2)^2 \\
&\quad = 2 - 2h^2 + 4h^3 + 4h^4
\end{aligned}
$$
이므로 $h$가 $0$이 아니고 충분히 작으면 $2$보다 작습니다. 곡선이 원점 쪽으로 많이 굽어 있어 옆으로 조금 가면 더 가까워집니다. 횡단 조건은 필요조건입니다.
:::

:::counterexample[길이가 아니면 직교하지 않을 수 있다]
앞의 예시 '수평선 위에서 끝나는 문제'에서 $y_0' = 2$이고 $\psi' = 0$이므로 $1 + \psi' y_0' = 1 \ne 0$입니다. 최소인 그래프가 수평선과 직교하지 않습니다. 직교는 $L$이 $n\sqrt{1 + p^2}$ 꼴일 때의 결론이고, 일반적인 조건은 $L + (\psi' - y_0')L_p = 0$입니다.
:::

## 확인 질문

:::check[(4)의 (ii)에서 $\psi'(b) = 0$일 수 있는가?]
없습니다. $1 + 0 \cdot y_0'(b) = 1 \ne 0$이기 때문입니다. 수평선에 직각으로 닿으려면 그래프가 세로로 서야 하는데 $\mathsf{PC}^1$의 함수는 그럴 수 없습니다. 예를 들어 수평선 $\psi = 1$ 위에서 끝나는 길이의 문제에서, $\beta$를 $0$으로 보내면 $[0, \beta]$에서 $1$까지 오르는 선분의 길이 $\sqrt{\beta^2 + 1}$은 $1$에 얼마든지 가까워지지만 $1$이 되지는 않습니다.
:::

:::check[$\psi$의 그래프가 $y_0$의 그래프에 $b$에서 접하면 횡단 조건은 무엇이 되는가?]
$\psi'(b) = y_0'(b)$이므로 $L(b, y_0(b), y_0'(b)) = 0$입니다. 끝점을 그래프의 방향으로 옮기는 것은 구간을 늘이거나 줄이는 것뿐이고, 그때의 변화율이 $L$입니다. $L > 0$이면 이런 약한 극소는 없습니다.
:::
