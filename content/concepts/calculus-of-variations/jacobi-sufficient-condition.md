---
title: 야코비 충분조건
title_en: The Jacobi Sufficient Condition
aliases: [약한 극소의 충분조건, 야코비의 충분조건, Jacobi sufficient condition, sufficient condition for a weak minimum]
kind: theorem
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 강한 르장드르 조건을 만족하는 극값곡선에서 왼쪽 끝점의 켤레점이 오른쪽 끝점까지 하나도 없으면 엄격한 약한 극소임을 증명한다. 둘째 변분이 도함수의 제곱의 적분의 일정한 배수 이상이라는 것이 핵심이고, 오른쪽 끝점만 켤레점인 경계의 경우도 따로 본다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, second-partial-derivatives, second-variation, legendre-condition, jacobi-equation, conjugate-point, extreme-value-theorem]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§3 Conjugate points, Theorem 3.6과 증명 (pp.10–11), Lemma 3.5 (p.10), §5 Sturmian Theory, Proposition 5.1 아래의 문단 (p.13), 노름의 정의 (p.3), 조건 (2c)가 있는 Theorem 2.6 (pp.4–5)"
    checked: original
    note: "(2)가 Theorem 3.6 이다. 출처는 P 를 P − σ 로 바꾼 방정식의 해가 σ 에 연속으로 의존한다는 정리로 둘째 변분이 도함수의 제곱의 적분의 σ 배 이상임을 얻는다. 이 항목은 그 정리 대신 야코비 방정식의 양수인 해 하나로 나누어 같은 꼴을 얻는다. 출처는 이어서 둘째 변분이 v 의 노름의 제곱의 상수배 이상이라고 적고 Theorem 2.6 을 쓴다. 출처는 p.3 에서 노름을 함수와 도함수의 최댓값의 합으로 정한다. 적어 둔 상수는 v² 과 (v′)² 의 적분으로 잰 노름에서 나오는 것이고, 최댓값으로 잰 노름에서는 양수인 상수로 이 부등식이 성립하지 않는다. 높이를 고정한 도함수의 봉우리를 좁히면 적분은 0 으로 가지만 최댓값은 그대로이기 때문이다. 반례 '최댓값으로 재면 없는 하계'가 이것이다. 이 항목은 적분으로 잰 어림만 쓴다. (4)는 p.13 의 문단이 말하는 것이다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Jacobi 절 (pp.16–17)"
    checked: original
    note: "역사와 맥락의 근거이다. 출처는 1836년의 이 조건을 증명 없이 진술한다."
  - ref: chua-variational-principles
    loc: "Jacobi condition for local minima 소절 (원고 1526–1588행)"
    checked: original
    note: "출처는 구간에서 0 이 되지 않는 야코비 방정식의 해가 있으면 끝점에서 0 인 0 아닌 방향에서 둘째 변분이 양수라는 것을 완전제곱으로 보이고, 짧은 구간에는 그런 해가 늘 있다고 적는다. (1)과 (4)에 해당한다. 출처는 둘째 변분이 양수라는 데서 바로 극소라고 결론짓고, 이 항목은 둘째 변분의 하계 (다)를 거친다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1_0[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$, 변분 문제는 [[variational-functional|변분 문제와 범함수]]의 것이며, 약한 극소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $\delta^2\mathfrak{J}_L$은 [[second-variation|둘째 변분]]의 것이고, $a$의 켤레점과 해 $u_a$는 [[conjugate-point|켤레점]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며, $y : [a, b] \to \mathbb{R}$는 $L$의 [[euler-lagrange-equation|극값곡선]]이고 [[legendre-condition|강한 르장드르 조건]]을 만족한다. 변분 문제는 $L$, $a$, $b$, $y(a)$, $y(b)$의 것이다.

1. (둘째 변분의 하계) 다음 셋은 서로 같다.
   - (가) $y$를 따른 $a$의 켤레점이 없다. $b$도 켤레점이 아니다.
   - (나) 상수함수 $0$이 아닌 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta^2\mathfrak{J}_L(y; \eta) > 0$이다.
   - (다) 실수 $\kappa > 0$이 있어 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서
     $$
     \delta^2\mathfrak{J}_L(y; \eta) \ge \kappa\int_a^b (\eta')^2
     $$
     이다.
2. (충분조건) $a$의 켤레점이 없으면 $y$는 엄격한 약한 극소이다. 더 자세히, (다)의 $\kappa$에 대하여 실수 $\delta > 0$이 있어, 모든 $x$에서 $|\eta(x)| \le \delta$이고 유한 개의 점을 빼고 $|\eta'(x)| \le \delta$인 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $y + \eta$는 허용함수이고
   $$
   \begin{aligned}
   &\mathfrak{J}_L(y + \eta) - \mathfrak{J}_L(y) \\
   &\quad \ge \frac{\kappa}{4}\int_a^b (\eta')^2
   \end{aligned}
   $$
   이다.
3. (오른쪽 끝점이 첫 켤레점인 경우) $b$가 $a$의 켤레점이고 $a < x < b$인 켤레점 $x$가 없으면, 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta^2\mathfrak{J}_L(y; \eta) \ge 0$이고, $\delta^2\mathfrak{J}_L(y; \eta) = 0$인 것은 정확히 $\eta$가 $u_a$의 상수배일 때이다. 이때 $y$가 약한 극소인지는 둘째 변분만으로 정해지지 않는다.
4. (짧은 구간) 실수 $h > 0$이 있어, $a \le c < d \le b$이고 $d - c \le h$인 모든 $c$, $d$에서 $y|_{[c, d]}$는 $L$, $c$, $d$, $y(c)$, $y(d)$의 변분 문제의 엄격한 약한 극소이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and let $y:[a,b]\to\mathbb{R}$ be an extremal of $L$ satisfying the strengthened Legendre condition. Consider the variational problem with boundary values $y(a)$, $y(b)$. (1) The following are equivalent: (a) $a$ has no conjugate point along $y$, not even $b$; (b) $\delta^2\mathfrak{J}_L(y;\eta)>0$ for every nonzero $\eta\in\mathsf{PC}^1_0[a,b]$; (c) there is $\kappa>0$ with $\delta^2\mathfrak{J}_L(y;\eta)\ge\kappa\int_a^b(\eta')^2$ for all $\eta\in\mathsf{PC}^1_0[a,b]$. (2) If $a$ has no conjugate point, then $y$ is a strict weak minimum. More precisely, for $\kappa$ as in (c) there is $\delta>0$ such that for every $\eta\in\mathsf{PC}^1_0[a,b]$ with $|\eta|\le\delta$ everywhere and $|\eta'|\le\delta$ off a finite set, $y+\eta$ is admissible and $\mathfrak{J}_L(y+\eta)-\mathfrak{J}_L(y)\ge\frac\kappa4\int_a^b(\eta')^2$. (3) If $b$ is a conjugate point of $a$ and there is none in $(a,b)$, then $\delta^2\mathfrak{J}_L(y;\eta)\ge0$ for all $\eta\in\mathsf{PC}^1_0[a,b]$, with equality exactly for the multiples of $u_a$. In this case the second variation alone does not decide whether $y$ is a weak minimum. (4) There is $h>0$ such that for all $a\le c<d\le b$ with $d-c\le h$, the restriction $y|_{[c,d]}$ is a strict weak minimum of the variational problem on $[c,d]$ with its own boundary values.
:::

## 직관

한 변수 함수에서는 미분계수가 $0$이고 이계 도함수가 양수이면 극소입니다. 범함수에서는 "모든 방향에서 둘째 변분이 양수"라는 것만으로는 바로 끝나지 않습니다. 방향이 무한히 많아서, 양수이면서도 점점 $0$에 가까워지는 방향들이 있을지 모르기 때문입니다. 그러면 테일러 정리의 오차를 이길 수 없습니다.

그래서 필요한 것이 (다)의 $\kappa$입니다. 모든 방향에서 통하는 하나의 상수입니다. 무엇으로 크기를 재는지도 중요합니다. $\eta$와 $\eta'$의 최댓값으로 재면 이런 상수는 없습니다. 기울기가 큰 곳을 아주 좁게 만들면 최댓값은 그대로인데 적분은 $0$으로 가기 때문입니다. $\int (\eta')^2$으로 재면 상수가 있고, 둘째 변분의 오차도 같은 자로 잴 수 있습니다.

켤레점이 없다는 가정은 구간 전체에서 양수인 야코비 방정식의 해 $u$를 얻는 데 쓰입니다. $\eta = uv$로 쓰면 둘째 변분은 $\int Pu^2(v')^2$이 되어, 음수가 될 수 있는 항이 모두 사라집니다. $b$가 켤레점이면 그런 $u$가 없습니다. (3)에서는 $b$에서 $0$이 되는 해로 버티지만, 바로 그 해의 방향에서 둘째 변분이 $0$입니다.

## 증명

:::idea
양수인 해 $u$로 나눈 $v = \eta/u$로 둘째 변분을 다시 쓰면 $\int Pu^2(v')^2$이다. 이것이 $\int (v')^2$의 상수배 이상이고, $\int (v')^2$은 다시 $\int (\eta')^2$의 상수배 이상이다. 그다음 테일러 정리의 오차를 이 하계와 견준다.
:::

:::hint
$\eta = uv$이면 $\eta' - (u'/u)\eta$는 무엇인가?
:::

:::hint
$\eta' = u'v + uv'$이고 $v(a) = 0$이다. $\int v^2$을 $\int (v')^2$으로 어림하라.
:::

:::hint
(3)에서는 $[a, b]$ 대신 $(a, b)$ 안의 닫힌구간에서 완전제곱의 식을 쓰고 양 끝으로 보낸다. 끝점의 항은 $\eta^2/u$의 크기이다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "변분 (n)"은 [[second-variation|둘째 변분]], "야코비 (n)"은 [[jacobi-equation|야코비 방정식]], "켤레점 (n)"은 [[conjugate-point|켤레점]]의 번호이다. $P$, $R$, $T$는 $y$에서의 둘째 변분의 계수이고 $[a, b]$ 위의 연속함수이며 $P > 0$이다. 조각 (11)에 의해, $v \in \mathsf{PC}^1[a, b]$이고 $v(a) = 0$이면 $\int_a^b v^2 \le \tfrac{1}{2}(b - a)^2\int_a^b (v')^2$이다. 이것을 (ㄱ)이라 부른다.

**(1).** (가)이면 (다). 켤레점 (3)에 의해 $[a, b]$에서 양수인 해 $u$가 있다. [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $[a, b]$에서 $Pu^2 \ge m$인 $m > 0$이 있고, $|u| \le N$, $|u'| \le N$인 $N > 0$이 있다. $\eta \in \mathsf{PC}^1_0[a, b]$라 하고 $v = \eta/u$로 두자. 조각 (8)의 (ii)에 의해 $v \in \mathsf{PC}^1_0[a, b]$이고, 꺾인 점이 아닌 점에서 $\eta' = u'v + uv'$이므로
$$
\eta' - \frac{u'}{u}\,\eta = uv'
$$
이다. $\eta(a) = \eta(b) = 0$이므로 야코비 (5)에 의해
$$
\begin{aligned}
\delta^2\mathfrak{J}_L(y; \eta) &= \int_a^b Pu^2(v')^2 \\
&\ge m\int_a^b (v')^2
\end{aligned}
$$
이다. 한편 $(\eta')^2 \le 2(u'v)^2 + 2(uv')^2 \le 2N^2\bigl(v^2 + (v')^2\bigr)$이므로 (ㄱ)에 의해
$$
\begin{aligned}
\int_a^b (\eta')^2 &\le 2N^2\int_a^b \bigl(v^2 + (v')^2\bigr) \\
&\le N^2\bigl((b - a)^2 + 2\bigr) \\
&\qquad \cdot \int_a^b (v')^2
\end{aligned}
$$
이다. 따라서 $\kappa = m\,N^{-2}\bigl((b - a)^2 + 2\bigr)^{-1}$로 두면 (다)가 성립한다. $m$, $N$은 $\eta$를 고르기 전에 정해졌다.

(다)이면 (나). $\delta^2\mathfrak{J}_L(y; \eta) \le 0$이면 $\int_a^b (\eta')^2 = 0$이므로 조각 (4)와 (6)에 의해 $\eta$는 상수함수이고, $\eta(a) = 0$이므로 $\eta = 0$이다.

(나)이면 (가). 켤레점 $c$가 있다고 하자. $c = b$여도 된다. $[a, c]$에서 $u_a$이고 $[a, b]$의 나머지 점에서 $0$인 함수를 $\hat{\eta}$라 하면, 변분 (6)과 야코비 (4)의 (i)에 의해 $\hat{\eta} \in \mathsf{PC}^1_0[a, b]$이고
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \hat{\eta}) \\
&\quad = Z_{u_a}(c)u_a(c) - Z_{u_a}(a)u_a(a) \\
&\quad = 0
\end{aligned}
$$
이다. ($c = b$이면 $\hat{\eta} = u_a$이다.) $\hat{\eta} \ne 0$이므로 (나)에 어긋난다.

**(2).** (1)에 의해 (다)의 $\kappa$가 있다. $y$는 극값곡선이므로 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (2)에 의해 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta\mathfrak{J}_L(y; \eta) = 0$이다. $\varepsilon = \kappa\bigl(4 + 2(b - a)^2\bigr)^{-1}$로 두고 변분 (3)의 $\delta$를 잡는다. $\eta$가 (2)의 가정을 만족하면 $y + \eta$는 $\Omega$ 안에 있고 끝점의 값이 $y$와 같으므로 허용함수이며
$$
\begin{aligned}
&\mathfrak{J}_L(y + \eta) - \mathfrak{J}_L(y) \\
&\quad \ge \frac{1}{2}\,\delta^2\mathfrak{J}_L(y; \eta) - \varepsilon\int_a^b \bigl(\eta^2 + (\eta')^2\bigr) \\
&\quad \ge \Bigl(\frac{\kappa}{2} - \varepsilon\,\frac{(b - a)^2 + 2}{2}\Bigr) \\
&\qquad\quad \cdot \int_a^b (\eta')^2 \\
&\quad = \frac{\kappa}{4}\int_a^b (\eta')^2
\end{aligned}
$$
이다. 둘째 부등식은 (다)와 (ㄱ)이다. $\eta \ne 0$이면 (다)이면 (나)의 증명에서 본 것처럼 $\int_a^b (\eta')^2 > 0$이다. 허용함수 $w$가 모든 $x$에서 $|w - y| < \delta$이고 두 함수의 꺾인 점이 아닌 점에서 $|w' - y'| < \delta$이면 $\eta = w - y$가 가정을 만족하므로, $y$는 엄격한 약한 극소이다.

**(3).** $u = u_a$로 쓴다. 켤레점 (2)에 의해 $(a, b)$에서 $u > 0$이고 $u(b) = 0$, $u'(b) < 0$이다. $\eta \in \mathsf{PC}^1_0[a, b]$라 하자. $a < \alpha < \beta < b$이면 $[\alpha, \beta]$에서 야코비 (5)를 쓸 수 있다.

끝점의 항 $Z_u\eta^2/u$를 본다. 조각 (5)의 (iv)에 의해 $|\eta(x)| \le M(x - a)$이고 $|\eta(x)| \le M(b - x)$인 $M$이 있고, $|Z_u| \le N$인 $N$이 있다. $u'(a) = 1$이므로 $x$가 $a$에 가까우면 $u(x) \ge \tfrac{1}{2}(x - a)$이고, $x$가 $b$에 가까우면 $u(x) \ge \tfrac{1}{2}|u'(b)|(b - x)$이다. 따라서
$$
\begin{aligned}
\Bigl|\frac{Z_u(x)}{u(x)}\,\eta(x)^2\Bigr| &\le 2NM^2(x - a), \\
\Bigl|\frac{Z_u(x)}{u(x)}\,\eta(x)^2\Bigr| &\le \frac{2NM^2}{|u'(b)|}(b - x)
\end{aligned}
$$
가 각각 $a$와 $b$ 가까이에서 성립하고, 끝점의 항은 $x$가 $a$나 $b$로 갈 때 $0$으로 간다.

$a < \alpha < \beta < b$를 고정하고 $a < \alpha' < \alpha$, $\beta < \beta' < b$라 하자. $[\alpha', \beta']$에서 야코비 (5)를 쓰고 제곱의 적분을 $[\alpha, \beta]$로 줄인 뒤 $\alpha'$을 $a$로, $\beta'$을 $b$로 보내면
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \eta) \\
&\quad \ge \int_\alpha^\beta P\Bigl(\eta' - \frac{u'}{u}\,\eta\Bigr)^2 \ge 0
\end{aligned}
$$
이다. 왼쪽 적분의 극한은 피적분함수가 유계라는 데서 나온다. $\delta^2\mathfrak{J}_L(y; \eta) = 0$이면 이런 모든 $\alpha$, $\beta$에서 가운데 적분이 $0$이므로, 조각 (4)에 의해 $[\alpha, \beta]$에서 유한 개의 점을 빼고 $\eta' = (u'/u)\eta$, 곧 $(\eta/u)' = 0$이다. 조각 (6)에 의해 $\eta/u$는 $[\alpha, \beta]$에서 상수함수이고, $(a, b)$의 두 점은 그런 구간 하나에 함께 들므로 $(a, b)$에서 상수 $C$이다. 끝점에서는 $\eta$와 $u$가 모두 $0$이므로 $\eta = Cu$이다. 거꾸로 야코비 (4)의 (i)에 의해 $\delta^2\mathfrak{J}_L(y; Cu) = C^2\bigl(Z_u(b)u(b) - Z_u(a)u(a)\bigr) = 0$이다.

셋째 문장을 보인다. $[0, \pi]$, $\Omega = \mathbb{R}^3$에서 $L = \tfrac{1}{2}(p^2 - y^2) + \sigma y^4$이고 $y = 0$이라 하자. $\sigma$가 어느 실수이든 $L_y(x, 0, 0) = L_p(x, 0, 0) = 0$이므로 $y = 0$은 극값곡선이고, $P = 1$, $R = 0$, $T = -1$이므로 둘째 변분은 $\sigma$에 무관하며 $u_0(x) = \sin x$이다. 따라서 $\pi$는 $0$의 첫 켤레점이다. $\sigma \ge 0$이면 모든 $\eta \in \mathsf{PC}^1_0[0, \pi]$에서 $\mathfrak{J}_L(\eta) \ge \tfrac{1}{2}\delta^2\mathfrak{J}_L(0; \eta) \ge 0 = \mathfrak{J}_L(0)$이므로 약한 극소이다. $\sigma < 0$이면 $s \ne 0$에서 $\mathfrak{J}_L(s\sin) = \sigma s^4\int_0^\pi (\sin x)^4\,dx < 0$이므로 약한 극소가 아니다.

**(4).** 최대·최소 정리에 의해 $[a, b]$에서 $P \ge m$, $|R| \le M$, $|T| \le M$인 $m > 0$과 $M > 0$이 있다. $h$를 $1$과 $m/(6M)$ 가운데 크지 않은 쪽으로 둔다. $\ell = d - c \le h$이고 $\eta \in \mathsf{PC}^1_0[c, d]$라 하자. (ㄱ)을 $[c, d]$에 쓰면 $\int_c^d \eta^2 \le \tfrac{1}{2}\ell^2\int_c^d (\eta')^2$이고, 조각 (11)의 코시–슈바르츠 부등식을 $|\eta|$와 $|\eta'|$에 쓰면 $\int_c^d |\eta\eta'| \le \ell\int_c^d (\eta')^2$이다. 그러므로
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y|_{[c, d]}; \eta) \\
&\quad \ge \bigl(m - 2M\ell - M\ell^2\bigr)\int_c^d (\eta')^2 \\
&\quad \ge \frac{m}{2}\int_c^d (\eta')^2
\end{aligned}
$$
이다. $\ell \le 1$이므로 $2M\ell + M\ell^2 \le 3M\ell \le m/2$이기 때문이다. $y|_{[c, d]}$는 오일러–라그랑주 방정식의 (7)에 의해 극값곡선이고 강한 르장드르 조건을 만족하므로, (1)의 (다)가 $[c, d]$에서 성립하고 (2)에 의해 엄격한 약한 극소이다.
:::

## 예시와 반례

:::example[볼록하지 않은 $L$에서의 약한 극소]
$[0, 3]$, $\Omega = \mathbb{R}^3$, $L = \tfrac{1}{2}p^2 + \cos y$이고 $y = 0$이라 합시다. $L_y = -\sin y$는 $0$에서 $0$이므로 $y = 0$은 극값곡선이고, $P = 1$, $R = 0$, $T = -1$입니다. $u_0(x) = \sin x$는 $0 < x \le 3$에서 양수이므로 켤레점이 없고, $y = 0$은 엄격한 약한 극소입니다. $L$은 $y$에 대해 볼록하지 않으므로 볼록 라그랑지언의 정리는 쓸 수 없습니다.
:::

:::counterexample[최댓값으로 재면 없는 하계]
$[0, 1]$에서 $L = \tfrac{1}{2}p^2$이면 둘째 변분은 $\int_0^1 (\eta')^2$입니다. $n \ge 2$에 대하여 $\eta_n$을 $[0, \tfrac{1}{n}]$에서 기울기 $1$, $[\tfrac{1}{n}, \tfrac{2}{n}]$에서 기울기 $-1$, 그 뒤에서 $0$인 함수라 하면 $\int_0^1 (\eta_n')^2 = \tfrac{2}{n}$입니다. $|\eta_n'|$의 최댓값은 늘 $1$이므로, 둘째 변분이 $|\eta'|$의 최댓값의 제곱의 상수배 이상일 수는 없습니다.
:::

:::counterexample[약한 극소이지만 강한 극소가 아닌 함수]
$[0, 1]$, $A = B = 0$, $L = p^2 + p^3$이고 $y = 0$이면 $P = 2$, $R = T = 0$이므로 켤레점이 없고 $y = 0$은 엄격한 약한 극소입니다. [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (5)에 의해 강한 극소는 아닙니다. (2)의 결론에서 "약한"을 "강한"으로 바꿀 수는 없습니다.
:::

## 역사와 맥락

르장드르의 둘째 변분에서 약 50년 뒤인 1836년에 야코비가 이 조건을 밝혔습니다. 출처로 삼은 역사 글은 그 논문이 짧고 이해하기 어려운 것으로 두드러진다고 적고 있습니다.

## 확인 질문

:::check[(2)의 증명에서 $y$가 극값곡선이라는 가정은 어디에 쓰이는가?]
일차 변분 $\delta\mathfrak{J}_L(y; \eta)$가 $0$이라는 데 쓰입니다. $0$이 아니면 $\eta$를 작게 할 때 일차의 항이 둘째 변분보다 훨씬 크고, $\eta$를 $-\eta$로 바꾸면 부호가 바뀌므로 극소일 수 없습니다. (1)의 증명은 극값곡선이라는 것을 쓰지 않습니다.
:::

:::check[$L = \tfrac{1}{2}p^2 + \tfrac{1}{2}y^2$이면 (다)의 $\kappa$로 무엇을 잡을 수 있는가?]
$\delta^2\mathfrak{J}_L(y; \eta) = \int_a^b (\eta^2 + (\eta')^2) \ge \int_a^b (\eta')^2$이므로 $\kappa = 1$이면 됩니다. 구간의 길이에 무관합니다.
:::
