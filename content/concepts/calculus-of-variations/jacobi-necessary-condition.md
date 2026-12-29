---
title: 야코비 필요조건
title_en: The Jacobi Necessary Condition
aliases: [야코비의 필요조건, 켤레점을 지난 극값곡선, Jacobi necessary condition]
kind: theorem
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 강한 르장드르 조건을 만족하는 극값곡선에서 왼쪽 끝점의 켤레점이 구간의 안쪽에 있으면 약한 극소가 아님을 증명한다. 켤레점까지는 야코비 방정식의 해를 따르고 그 뒤로는 0 인 꺾인 함수를 조금 고쳐 둘째 변분을 음수로 만든다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, second-partial-derivatives, second-variation, legendre-condition, jacobi-equation, conjugate-point, jacobi-sufficient-condition]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§3 Conjugate points, Definition 3.3 아래의 문단 (p.9), Theorem 3.6 (p.10)"
    checked: original
    note: "출처는 켤레점이 없다는 것을 충분조건으로 증명한다. 필요조건의 증명은 이 항목에서 썼다."
  - ref: chua-variational-principles
    loc: "The second variation 절, Geodesics on unit sphere 예 (원고 1590–1649행)"
    checked: original
    note: "출처는 켤레점을 지난 적도의 호에 대해, 자신이 쓴 조건은 충분조건일 뿐이므로 극소가 아니라고 결론지을 수 없다고 적는다. 이 항목의 (2)가 그 경우를 정한다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1의 충분조건의 역사에 관한 문단 (p.5)"
    checked: original
    note: "출처는 야코비가 켤레점의 개념으로 약한 극값의 필요충분조건을 얻었다고 적고 진술과 증명은 싣지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1_0[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, 변분 문제는 [[variational-functional|변분 문제와 범함수]]의 것이며, 전역 최소와 강한 극소, 약한 극소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $\delta^2\mathfrak{J}_L$은 [[second-variation|둘째 변분]]의 것이고, "해"는 $y$를 따른 [[jacobi-equation|야코비 방정식]]의 $[a, b]$ 위의 해이며, $a$의 켤레점은 [[conjugate-point|켤레점]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며, $y : [a, b] \to \mathbb{R}$는 $L$의 [[euler-lagrange-equation|극값곡선]]이고 [[legendre-condition|강한 르장드르 조건]]을 만족한다. 변분 문제는 $L$, $a$, $b$, $y(a)$, $y(b)$의 것이다.

1. (음수인 둘째 변분) $a \le c < d \le b$이고 $c > a$이거나 $d < b$라 하자. 상수함수 $0$이 아니고 $u(c) = u(d) = 0$인 해 $u$가 있으면, $\delta^2\mathfrak{J}_L(y; \eta) < 0$인 $\eta \in \mathsf{PC}^1_0[a, b]$가 있다.
2. (필요조건) $a$의 켤레점 $d$가 $a < d < b$이면 $y$는 약한 극소가 아니다. 따라서 강한 극소도 전역 최소도 아니다. 곧 $y$가 약한 극소이면 $a$의 켤레점은 없거나 $b$ 하나뿐이다.
3. (충분조건과의 사이) $a$의 켤레점이 없으면 $y$는 엄격한 약한 극소이고, $a < d < b$인 켤레점 $d$가 있으면 약한 극소가 아니다. 두 경우에 들지 않는 것은 $b$만 켤레점인 경우이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and let $y:[a,b]\to\mathbb{R}$ be an extremal of $L$ satisfying the strengthened Legendre condition; consider the variational problem with boundary values $y(a)$, $y(b)$. (1) Let $a\le c<d\le b$ with $c>a$ or $d<b$. If the Jacobi equation along $y$ has a solution $u\ne0$ with $u(c)=u(d)=0$, then $\delta^2\mathfrak{J}_L(y;\eta)<0$ for some $\eta\in\mathsf{PC}^1_0[a,b]$. (2) If $a$ has a conjugate point $d$ with $a<d<b$, then $y$ is not a weak minimum, hence neither a strong nor a global minimum. In other words, if $y$ is a weak minimum, then $a$ has no conjugate point, or $b$ is the only one. (3) If $a$ has no conjugate point, $y$ is a strict weak minimum; if there is a conjugate point $d$ with $a<d<b$, it is not a weak minimum. The only case not covered is that $b$ is the only conjugate point.
:::

## 직관

지름길을 찾을 때 꺾인 길은 의심스럽습니다. 모퉁이를 조금 깎으면 더 짧아지기 때문입니다. 증명은 바로 이 생각입니다.

켤레점 $d$까지는 야코비 방정식의 해 $u$를 따라가고, $d$부터는 $0$으로 가는 방향을 생각합니다. 이 방향의 둘째 변분은 정확히 $0$입니다. 그런데 $d$에서 $u'(d) \ne 0$이므로 이 함수는 $d$에서 꺾입니다. 꺾인 곳을 조금 깎으면 둘째 변분이 $0$보다 작아집니다. $d$가 구간의 안쪽에 있어야 깎을 자리가 있습니다. $d = b$이면 끝점의 값이 $0$으로 묶여 있어 $d$를 움직일 수 없고, 이 방법은 통하지 않습니다.

## 증명

:::idea
$[c, d]$에서 $u$이고 밖에서 $0$인 함수를 $\hat{\eta}$라 하자. 그 둘째 변분은 $0$이다. $c$나 $d$ 가운데 안쪽에 있는 점에서 $0$이 아닌 $\theta$를 잡으면 $\hat{\eta} + s\theta$의 둘째 변분은 $s$에 대한 일차의 항에서 시작한다.
:::

:::hint
$\delta^2\mathfrak{J}_L(y; \hat{\eta} + s\theta)$를 $s$의 이차식으로 전개하라. 상수항은 무엇인가?
:::

:::hint
일차의 계수는 야코비 방정식의 성질로 계산하면 $Z_u(d)\theta(d) - Z_u(c)\theta(c)$이다.
:::

:::proof
"변분 (n)"은 [[second-variation|둘째 변분]]의 번호이고, "야코비 (n)"은 [[jacobi-equation|야코비 방정식]]의 번호이다.

**(1).** $[c, d]$에서 $u$이고 $[a, b]$의 나머지 점에서 $0$인 함수를 $\hat{\eta}$라 하자. 야코비 (1)의 (iii)에 의해 $u|_{[c, d]}$는 $[c, d]$ 위의 해이다. $u(c) = u(d) = 0$이므로 변분 (6)과 야코비 (4)의 (i)에 의해 $\hat{\eta} \in \mathsf{PC}^1_0[a, b]$이고
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \hat{\eta}) \\
&\quad = Z_u(d)u(d) - Z_u(c)u(c) = 0
\end{aligned}
$$
이며, 모든 $\theta \in \mathsf{PC}^1_0[a, b]$에서
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \hat{\eta}, \theta) \\
&\quad = Z_u(d)\theta(d) - Z_u(c)\theta(c)
\end{aligned}
$$
이다.

$d < b$이면 $e = d$로, $d = b$이면 $c > a$이므로 $e = c$로 둔다. 어느 경우든 $a < e < b$이다. $\{c, d\}$의 $e$가 아닌 점을 $e'$이라 하자. $e$에서 $1$이고 $a$, $b$, $e'$에서 $0$인 $\theta \in \mathsf{PC}^1_0[a, b]$를 잡는다. 예를 들어 $e$에서 $a$, $b$, $e'$까지의 거리 가운데 가장 작은 것을 $r > 0$이라 하면 $\theta(x)$를 $1 - |x - e|/r$와 $0$ 가운데 작지 않은 쪽으로 정한 삿갓 모양 함수가 그렇다. 그러면 $\delta^2\mathfrak{J}_L(y; \hat{\eta}, \theta)$는 $Z_u(e)$이거나 $-Z_u(e)$이다. $u(e) = 0$이므로 $Z_u(e) = P(e)u'(e)$이고, 야코비 (2)에 의해 $u'(e) \ne 0$이며 $P(e) > 0$이므로 이 값은 $0$이 아니다. 이것을 $q$라 하자.

변분 (1)에 의해 모든 실수 $s$에서
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \hat{\eta} + s\theta) \\
&\quad = 2sq + s^2\,\delta^2\mathfrak{J}_L(y; \theta) \\
&\quad = s\bigl(2q + s\,\delta^2\mathfrak{J}_L(y; \theta)\bigr)
\end{aligned}
$$
이다. $|s|$가 작으면 괄호 안은 $q$와 부호가 같으므로, $q$와 부호가 반대이고 절댓값이 작은 $s$에서 이 값은 음수이다. $\eta = \hat{\eta} + s\theta$가 구하는 함수이다.

**(2).** 켤레점의 정의에 의해 $u_a(a) = u_a(d) = 0$이고 $u_a \ne 0$이다. $d < b$이므로 (1)을 $c = a$로 쓰면 둘째 변분이 음수인 $\eta \in \mathsf{PC}^1_0[a, b]$가 있다. 변분 (4)에 의해 $y$는 약한 극소가 아니다. [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (1)에 의해 강한 극소도 전역 최소도 아니다.

**(3).** 앞의 말은 [[jacobi-sufficient-condition|야코비 충분조건]]의 (2)이고 뒤의 말은 (2)이다. 켤레점은 모두 $(a, b]$에 있으므로, 켤레점이 있으면서 $(a, b)$에는 없으면 켤레점은 $b$뿐이다.
:::

## 예시와 반례

:::example[$[0, 4]$에서 $L = \tfrac{1}{2}(p^2 - y^2)$]
$y = 0$을 따라 $u_0(x) = \sin x$이고 켤레점 $\pi$는 $4$보다 작으므로 $y = 0$은 약한 극소가 아닙니다. 증명의 함수를 만들어 봅시다. $\hat{\eta}$는 $[0, \pi]$에서 $\sin x$, $[\pi, 4]$에서 $0$이고, $\pi$에서 기울기가 $-1$에서 $0$으로 꺾입니다. $q = Z_u(\pi) = -1$이므로 작은 양수 $s$를 쓰면 됩니다. $\theta$를 $\pi$에서 $1$이고 밑변의 반이 $r = 4 - \pi$인 삿갓으로 잡으면 $\delta^2\mathfrak{J}_L(0; \theta) = \tfrac{2}{r} - \tfrac{2r}{3}$이고, $s = 0.5$에서 둘째 변분은 약 $-0.56$입니다.
:::

:::example[왼쪽 끝이 아닌 두 영점]
$[0, 4]$에서 $L = \tfrac{1}{2}(p^2 - y^2)$일 때 $\sin(x - \tfrac{1}{2})$는 $\tfrac{1}{2}$과 $\tfrac{1}{2} + \pi$에서 $0$이고, 이 두 점은 모두 구간의 안쪽에 있습니다. (1)은 이런 두 점에도 쓸 수 있습니다. $a$에서 출발하지 않는 해로도 극소가 아님을 알 수 있습니다.
:::

:::counterexample[$b$가 켤레점이면 통하지 않는 증명]
$[0, \pi]$에서 $L = \tfrac{1}{2}(p^2 - y^2)$이고 $y = 0$이면 $\pi$는 켤레점입니다. 야코비 충분조건의 (3)에 의해 모든 $\eta \in \mathsf{PC}^1_0[0, \pi]$에서 둘째 변분은 $0$ 이상입니다. 이차식인 $L$에서는 $\mathfrak{J}_L(\eta) = \tfrac{1}{2}\delta^2\mathfrak{J}_L(0; \eta)$이므로 $y = 0$은 전역 최소입니다. (2)에서 $d < b$를 $d \le b$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 $c = a$이고 $d = b$인 경우를 뺀 까닭은 무엇인가?]
$\theta \in \mathsf{PC}^1_0[a, b]$이면 $\theta(a) = \theta(b) = 0$이므로 일차의 계수 $Z_u(b)\theta(b) - Z_u(a)\theta(a)$가 늘 $0$입니다. 그래서 둘째 변분을 음수로 만들 수 없습니다.
:::

:::check[강한 르장드르 조건을 만족하는 극값곡선이 약한 극소인지 알려면 어떤 순서로 계산하는가?]
$P$, $R$, $T$를 구하고, $u_a(a) = 0$, $u_a'(a) = 1$인 해를 구해 $(a, b]$에서의 영점을 찾습니다. 영점이 없으면 엄격한 약한 극소이고, $b$보다 작은 영점이 있으면 약한 극소가 아닙니다. 영점이 $b$뿐이면 다른 방법이 필요합니다.
:::
