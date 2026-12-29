---
title: 켤레점
title_en: Conjugate Points
aliases: [공액점, 공액 값, 첫 켤레점, conjugate point, first conjugate point]
kind: definition
field: calculus-of-variations
msc: ["49K05", "34C10"]
level: undergrad
summary: 왼쪽 끝점에서 0 인 야코비 방정식의 해가 다시 0 이 되는 점을 켤레점이라 정의한다. 켤레점은 유한 개이고 왼쪽 끝점 가까이에는 없으며, 켤레점이 없는 것은 구간 전체에서 양수인 해가 있는 것과 같음을 보인다.
requires: [variational-functional, second-variation, legendre-condition, jacobi-equation, second-partial-derivatives, continuously-differentiable, extreme-value-theorem, intermediate-value-theorem, derivative-and-monotonicity, derivative-rules, maximum-of-finite-set]
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§3 Conjugate points, Definition 3.4 (p.9), §5 Sturmian Theory, Proposition 5.1 아래의 문단 (p.13), Theorem 5.4 (p.14), §6.1 (pp.14–15)"
    checked: original
    note: "출처는 두 점 사이에서 0 이 되지 않고 두 점에서 0 인 해가 있을 때 두 점이 서로 켤레라 한다. 곧 이 항목의 첫 켤레점만 가리킨다. 이 항목은 사이에 다른 영점이 있어도 켤레점이라 한다. 왼쪽 끝점 가까이에 켤레점이 없다는 것은 p.13 에 있다. (5)는 Theorem 5.4 와 견줄 수 있다. 출처는 u″ + ru = 0 꼴에서 r ≤ 0 이면 0 이 아닌 해의 영점이 많아야 하나라고 적는다. 예시 '조화진동자의 켤레점'은 §6.1 에서 감쇠가 없는 경우와 같은 대상이다. (3)의 증명은 이 항목에서 썼다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다"는 [[variational-functional|변분 문제와 범함수]]의 것이고, 계수 $P$, $R$, $T$는 [[second-variation|둘째 변분]]의 것이며, 강한 르장드르 조건은 [[legendre-condition|르장드르 조건]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며, $y : [a, b] \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하고 $\Omega$ 안에 있으며 강한 르장드르 조건을 만족한다. "해"는 $y$를 따른 [[jacobi-equation|야코비 방정식]]의 $[a, b]$ 위의 해이다.

**켤레점.** $u_a(a) = 0$, $u_a'(a) = 1$인 해를 $u_a$로 쓴다. $a < c \le b$이고 $u_a(c) = 0$인 실수 $c$를 $y$를 따른 $a$의 **켤레점**(conjugate point)이라 한다. 오른쪽 끝점 $b$도 켤레점일 수 있고, $a$ 자신은 켤레점이라 하지 않는다. 켤레점이 있으면 (2)에 의해 유한 개이므로 그 가운데 [[maximum-of-finite-set|가장 작은 것]]이 있고, 이것을 **첫 켤레점**이라 한다.

다음이 성립한다.

1. (다른 해로 말하기) $a < c \le b$인 $c$가 켤레점인 것은 정확히 $u(a) = u(c) = 0$이고 상수함수 $0$이 아닌 해 $u$가 있을 때이다. 이때 $u = u'(a)\,u_a$이다.
2. (유한 개) 켤레점은 유한 개이고, 실수 $h > 0$이 있어 $a < x < a + h$인 켤레점 $x$는 없다. 켤레점이 없으면 $a < x \le b$인 모든 $x$에서 $u_a(x) > 0$이다. 첫 켤레점이 $c$이면 $a < x < c$인 모든 $x$에서 $u_a(x) > 0$이고 $u_a'(c) < 0$이다.
3. (양수인 해) 켤레점이 없는 것은 정확히 $[a, b]$의 모든 점에서 양수인 해가 있을 때이다.
4. (구간 줄이기) $a < d \le b$이면 $y|_{[a, d]}$를 따른 $a$의 켤레점은 정확히 $y$를 따른 $a$의 켤레점 가운데 $d$ 이하인 것이다.
5. (켤레점이 없는 경우) $R$이 미분가능하고 $[a, b]$의 모든 점에서 $T - R' \ge 0$이면 켤레점이 없다. $R = 0$이고 $T \ge 0$일 때가 그렇다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$, and let $y:[a,b]\to\mathbb{R}$ be continuously differentiable, lie in $\Omega$ and satisfy the strengthened Legendre condition. "Solution" means a solution on $[a,b]$ of the Jacobi equation along $y$. Let $u_a$ be the solution with $u_a(a)=0$, $u_a'(a)=1$. A number $c$ with $a<c\le b$ and $u_a(c)=0$ is called a **conjugate point** of $a$ along $y$. The right endpoint $b$ may be a conjugate point; $a$ itself is not counted. The least conjugate point, which exists by (2) if there is any, is the **first conjugate point**. (1) A number $c$ with $a<c\le b$ is a conjugate point iff there is a solution $u\ne0$ with $u(a)=u(c)=0$, and then $u=u'(a)u_a$. (2) There are finitely many conjugate points, and none in $(a,a+h)$ for some $h>0$. If there is none, $u_a>0$ on $(a,b]$. If $c$ is the first one, $u_a>0$ on $(a,c)$ and $u_a'(c)<0$. (3) There is no conjugate point iff some solution is positive on all of $[a,b]$. (4) For $a<d\le b$, the conjugate points of $a$ along $y|_{[a,d]}$ are exactly those along $y$ that are at most $d$. (5) If $R$ is differentiable and $T-R'\ge0$ on $[a,b]$, there is no conjugate point; this is the case when $R=0$ and $T\ge0$.
:::

## 직관

공을 한 점에서 여러 방향으로 굴린다고 생각해 봅시다. 처음에는 길들이 벌어집니다. 그런데 땅이 휘어 있으면 벌어지던 길들이 다시 모여 한 점에서 만날 수 있습니다. 적도의 한 점에서 떠난 대원들은 반대쪽의 한 점에서 다시 만납니다. 야코비 방정식의 해 $u_a$는 한 점에서 떠난 이웃한 두 길 사이의 간격을 일차까지 적은 것이고, 켤레점은 그 간격이 다시 $0$이 되는 자리입니다.

길이 다시 모이는 자리를 지나면 더 나은 길로 갈아탈 수 있습니다. 그래서 켤레점은 극소인지 아닌지가 갈리는 자리가 됩니다. 그 전에는 해 $u_a$가 $0$이 되지 않으므로 둘째 변분을 완전제곱으로 고칠 수 있습니다.

$u_a$는 $a$에서 $0$이므로 완전제곱의 식에 바로 넣을 수 없습니다. (3)은 켤레점이 없으면 이 해를 조금 들어 올려 구간 전체에서 양수인 해로 바꿀 수 있다고 말합니다. $b$가 켤레점이면 이렇게 할 수 없습니다. 그래서 켤레점의 정의에 $b$를 넣어 두었습니다.

"켤레"라는 말은 켤레복소수, 군의 켤레에도 쓰지만 서로 다른 뜻입니다.

## 성질의 증명

:::proof
"야코비 (n)"은 [[jacobi-equation|야코비 방정식]]의 번호이다.

**(1).** $c$가 켤레점이면 $u = u_a$가 그런 해이다. 거꾸로 $u$가 $u(a) = u(c) = 0$이고 $0$이 아닌 해라 하자. $u'(a)\,u_a$는 야코비 (1)의 (ii)에 의해 해이고 $a$에서의 값과 미분계수가 $u$와 같으므로 야코비 (1)의 (i)에 의해 $u = u'(a)\,u_a$이다. $u \ne 0$이므로 $u'(a) \ne 0$이고 $u_a(c) = 0$이다.

**(2).** $u_a'(a) = 1$이므로 $u_a \ne 0$이고, 야코비 (2)에 의해 영점은 유한 개이다. 켤레점은 그 가운데 $a$보다 큰 것이다. 켤레점이 없으면 $h = b - a$로, 있으면 첫 켤레점을 $c$라 하고 $h = c - a$로 둔다. $u_a(x)/(x - a)$는 $x$가 $a$로 갈 때 $1$로 가므로 $a$의 바로 오른쪽에서 $u_a > 0$이다. $a$의 오른쪽에서 첫 켤레점 앞까지(켤레점이 없으면 $b$까지) $u_a$는 $0$이 되지 않는 연속함수이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 거기서 늘 양수이다. 첫 켤레점 $c$에서는 $x < c$일 때 $u_a(x)/(x - c) < 0$이므로 $u_a'(c) \le 0$이고, 야코비 (2)에 의해 $u_a'(c) \ne 0$이다.

**(3).** 켤레점이 없다고 하자. $w(a) = 1$, $w'(a) = 0$인 해를 $w$라 한다. $w$는 연속이므로 $a \le x \le a + h$에서 $w(x) > 0$인 $h$가 있고, $0 < h < b - a$로 잡는다. (2)에 의해 $u_a$는 $[a + h, b]$에서 양수이고, [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 거기서 $u_a \ge m$인 $m > 0$과 $[a, b]$에서 $|w| \le M$인 $M > 0$이 있다. $\varepsilon = m/(2M)$으로 두고 $u = u_a + \varepsilon w$라 하자. 야코비 (1)의 (ii)에 의해 $u$는 해이다. $[a, a + h]$에서는 $u_a \ge 0$이고 $\varepsilon w > 0$이므로 $u > 0$이고, $[a + h, b]$에서는 $u \ge m - \varepsilon M = m/2 > 0$이다.

거꾸로 $[a, b]$에서 양수인 해 $u$가 있다고 하자. 야코비 (6)에 의해 $P(u\,u_a' - u'u_a)$는 상수이고, $a$에서의 값은 $K = P(a)u(a) > 0$이다. 그러므로 [[derivative-rules|몫의 법칙]]에 의해
$$
\begin{aligned}
\Bigl(\frac{u_a}{u}\Bigr)' &= \frac{u\,u_a' - u'u_a}{u^2} \\
&= \frac{K}{Pu^2} > 0
\end{aligned}
$$
이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $u_a/u$는 순증가이고 $a$에서 $0$이므로, $a < x \le b$이면 $u_a(x) > 0$이다. 따라서 켤레점이 없다.

**(4).** $y|_{[a, d]}$는 이 항목의 가정을 만족한다. 야코비 (1)의 (iii)에 의해 $u_a|_{[a, d]}$는 $[a, d]$ 위의 해이고 $a$에서의 값과 미분계수가 $0$과 $1$이다.

**(5).** 켤레점이 있다고 하고 첫 켤레점을 $c$라 하자. (2)에 의해 $[a, c]$에서 $u_a \ge 0$이고, 야코비 (3)에 의해 $(Pu_a')' = (T - R')u_a \ge 0$이므로 $Pu_a'$은 $[a, c]$에서 단조증가이다. 따라서 거기서 $Pu_a' \ge P(a) > 0$이고 $u_a' > 0$이다. 그러면 $u_a$는 순증가이므로 $u_a(c) > u_a(a) = 0$이 되어 모순이다. $R = 0$이면 $R' = 0$이다.
:::

## 예시와 반례

:::example[조화진동자의 켤레점]
$L = \tfrac{1}{2}p^2 - \tfrac{1}{2}k^2y^2$ ($k > 0$)에서 야코비 방정식은 $u'' = -k^2u$이고 $u_a(x) = \tfrac{1}{k}\sin(k(x - a))$입니다. $a$의 켤레점은 $a + \pi/k$, $a + 2\pi/k$, $\dots$ 가운데 $b$ 이하인 것입니다. 이 $L$에서는 켤레점이 $y$에 무관합니다.
:::

:::example[켤레점이 없는 $L = \tfrac{1}{2}p^2 + \tfrac{1}{2}y^2$]
$R = 0$, $T = 1$이므로 (5)에 의해 켤레점이 없습니다. 실제로 $u'' = u$이고 $u_a(x) = \sinh(x - a)$는 $x > a$에서 양수입니다. 구간이 아무리 길어도 그렇습니다.
:::

:::counterexample[$b$만 켤레점일 때 양수인 해]
$[0, \pi]$에서 $u'' = -u$를 봅시다. $0$의 켤레점은 $\pi$ 하나입니다. 해는 모두 $u(x) = \alpha\cos x + \beta\sin x$이고 $u(0) = \alpha$, $u(\pi) = -\alpha$이므로, 두 끝점에서 모두 양수인 해는 없습니다. 켤레점의 정의에서 $b$를 빼면 (3)은 거짓이 됩니다.
:::

## 확인 질문

:::check[$a$의 켤레점이 $c$이면, $c$에서 출발해 왼쪽으로 가도 $a$에서 다시 $0$이 되는가?]
그렇습니다. (1)의 해 $u$는 $a$와 $c$에서 모두 $0$입니다. $c$에서 $0$인 해는 모두 $u$의 상수배이므로 $a$에서도 $0$입니다. 이런 뜻에서 관계는 두 점을 맞바꾸어도 같습니다.
:::

:::check[$[0, 4]$에서 $P = 1$, $R = 0$, $T = -1$이면 켤레점은 어디인가?]
$u_0(x) = \sin x$이므로 $0 < x \le 4$에서의 영점은 $\pi$ 하나입니다. $2\pi$는 $4$보다 크므로 들지 않습니다.
:::
