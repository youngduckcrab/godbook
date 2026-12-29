---
title: 야코비 방정식
title_en: The Jacobi Equation
aliases: [야코비 보조방정식, 둘째 변분의 오일러–라그랑주 방정식, Jacobi equation, Jacobi accessory equation]
kind: definition
field: calculus-of-variations
msc: ["49K05", "34B24"]
level: undergrad
summary: 둘째 변분의 계수로 만든 이계 선형 미분방정식인 야코비 방정식을 정의한다. 계수가 연속이기만 해도 뜻이 있도록 일차 연립 방정식으로 적고, 해의 영점이 유한 개임과 둘째 변분을 완전제곱으로 바꾸는 항등식을 보인다.
requires: [piecewise-c1-function, variational-functional, second-variation, legendre-condition, second-partial-derivatives, continuously-differentiable, derivative, derivative-rules, differentiable-implies-continuous, linear-system-existence-and-uniqueness, system-of-first-order-equations, du-bois-reymond-lemma, closed-interval-is-compact, compact-space, linear-independence]
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§3 Conjugate points, 식 (9)–(12), Definition 3.3 (p.9), §5 Sturmian Theory, Proposition 5.1 (p.13)"
    checked: original
    note: "출처는 야코비 방정식을 −(Pf′)′ + Qf = 0 (Q = T − R′)으로 정하고, 완전제곱을 만드는 리카티 방정식에서 이 방정식을 얻는다. (3)의 둘째 꼴이 이것이다. 이 항목은 R 이 미분가능하지 않아도 뜻이 있도록 (Pu′ + Ru)′ = Ru′ + Tu 로 정한다. (2)의 영점은 Proposition 5.1 에 있고, 출처는 롤의 정리와 수열로 보이지만 여기서는 콤팩트성으로 보인다. (5)의 항등식은 식 (9)에 g = −Pf′/f 를 넣은 것과 같은 계산이다."
  - ref: chua-variational-principles
    loc: "Jacobi condition for local minima 소절 (원고 1526–1588행)"
    checked: original
    note: "출처는 적분이 0 인 전미분을 더해 완전제곱을 만들고, 거기에 나오는 일계 방정식을 치환해 부분적분한 꼴의 야코비 방정식을 얻는다. (3)의 둘째 꼴과 (5)의 완전제곱에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, $\mathsf{PC}^1_0[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다"는 [[variational-functional|변분 문제와 범함수]]의 것이다. $\delta^2\mathfrak{J}_L$과 계수 $P$, $R$, $T$는 [[second-variation|둘째 변분]]의 것이고, 강한 르장드르 조건은 [[legendre-condition|르장드르 조건]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하다. $y : [a, b] \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하고 $\Omega$ 안에 있으며 강한 르장드르 조건을 만족한다. 곧 $P$, $R$, $T$는 $[a, b]$ 위의 연속함수이고 늘 $P > 0$이다.

**야코비 방정식.** 연속미분가능한 함수 $u : [a, b] \to \mathbb{R}$에 대하여
$$
Z_u = Pu' + Ru
$$
로 쓴다. $Z_u$가 $[a, b]$에서 [[derivative|미분가능]]하고 모든 점에서
$$
Z_u' = Ru' + Tu
$$
일 때 $u$를 $y$를 따른 **야코비 방정식**(Jacobi equation) $(Pu' + Ru)' = Ru' + Tu$의 **해**라 한다. $a \le c < d \le b$이면 $[c, d]$ 위의 해는 $y|_{[c, d]}$를 따른 야코비 방정식의 해이다.

다음이 성립한다.

1. (일차 연립 방정식) $u$가 해인 것은 정확히, $x$에서의 값이 $(u(x), Z_u(x))$인 곡선이 [[linear-system-existence-and-uniqueness|선형 연립 방정식]]
   $$
   \begin{aligned}
   u' &= -\frac{R}{P}\,u + \frac{1}{P}\,z, \\
   z' &= \Bigl(T - \frac{R^2}{P}\Bigr)u + \frac{R}{P}\,z
   \end{aligned}
   $$
   의 해일 때이다. 이 연립 방정식의 해 $(u, z)$는 모두 $z = Z_u$이고 $u$는 야코비 방정식의 해이다. 따라서 다음이 성립한다.
   - (i) $c \in [a, b]$이고 $\alpha$, $\beta$가 실수이면 $u(c) = \alpha$, $u'(c) = \beta$인 해 $u : [a, b] \to \mathbb{R}$가 정확히 하나 있다.
   - (ii) $u$, $v$가 해이고 $\alpha$, $\beta$가 실수이면 $\alpha u + \beta v$도 해이고 $Z_{\alpha u + \beta v} = \alpha Z_u + \beta Z_v$이다.
   - (iii) $[c, d]$ 위의 해는 $[a, b]$ 위의 해 하나의 제한이고, 그런 $[a, b]$ 위의 해는 하나뿐이다. $[a, b]$ 위의 해를 $[c, d]$로 제한하면 $[c, d]$ 위의 해이다.
2. (영점) $u$가 상수함수 $0$이 아닌 해이면, $u(c) = 0$인 모든 $c \in [a, b]$에서 $u'(c) \ne 0$이고, 그런 $c$는 유한 개이다.
3. (이계 방정식의 꼴) $R$이 미분가능하고 $u : [a, b] \to \mathbb{R}$가 연속미분가능하면, $u$가 해인 것은 정확히 $Pu'$이 미분가능하고 모든 점에서
   $$
   (Pu')' = (T - R')\,u
   $$
   일 때이다.
4. (둘째 변분과의 관계)
   - (i) $a \le c < d \le b$이고 $u$가 $[c, d]$ 위의 해이면, 모든 $\theta \in \mathsf{PC}^1[c, d]$에서
     $$
     \begin{aligned}
     &\delta^2\mathfrak{J}_L(y|_{[c, d]}; u, \theta) \\
     &\quad = Z_u(d)\theta(d) - Z_u(c)\theta(c)
     \end{aligned}
     $$
     이다.
   - (ii) 연속미분가능한 $u : [a, b] \to \mathbb{R}$가 해인 것은 정확히 모든 $\theta \in \mathsf{PC}^1_0[a, b]$에서 $\delta^2\mathfrak{J}_L(y; u, \theta) = 0$일 때이다.
5. (완전제곱) $a \le c < d \le b$이고 $u$가 $[c, d]$ 위의 해이며 $[c, d]$에서 $u$가 $0$이 되지 않는다고 하자. 모든 $\eta \in \mathsf{PC}^1[c, d]$에서
   $$
   \begin{aligned}
   &\delta^2\mathfrak{J}_L(y|_{[c, d]}; \eta) \\
   &\quad = \int_c^d P\Bigl(\eta' - \frac{u'}{u}\,\eta\Bigr)^2 \\
   &\qquad + \frac{Z_u(d)}{u(d)}\,\eta(d)^2 \\
   &\qquad - \frac{Z_u(c)}{u(c)}\,\eta(c)^2
   \end{aligned}
   $$
   이다.
6. (두 해의 관계) $u$, $v$가 $[a, b]$ 위의 해이면 $P(uv' - u'v) = uZ_v - vZ_u$는 상수함수이다. 이 상수가 $0$인 것은 정확히 $u$와 $v$가 [[linear-independence|일차종속]]일 때, 곧 둘 다 $0$은 아닌 실수 $\alpha$, $\beta$가 있어 $\alpha u + \beta v = 0$일 때이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$, and let $y:[a,b]\to\mathbb{R}$ be continuously differentiable, lie in $\Omega$ and satisfy the strengthened Legendre condition, so that $P>0$, $R$, $T$ are continuous on $[a,b]$. For continuously differentiable $u$ put $Z_u=Pu'+Ru$. We call $u$ a **solution of the Jacobi equation** $(Pu'+Ru)'=Ru'+Tu$ along $y$ if $Z_u$ is differentiable and $Z_u'=Ru'+Tu$ on $[a,b]$; solutions on $[c,d]\subseteq[a,b]$ are those along $y|_{[c,d]}$. (1) $u$ is a solution iff $(u,Z_u)$ solves the linear system $u'=-\frac RPu+\frac1Pz$, $z'=(T-\frac{R^2}P)u+\frac RPz$, and every solution $(u,z)$ of the system has $z=Z_u$ with $u$ a solution of the Jacobi equation. Hence (i) $u(c)=\alpha$, $u'(c)=\beta$ determine exactly one solution on $[a,b]$; (ii) linear combinations of solutions are solutions, and $Z$ is linear in $u$; (iii) solutions on $[c,d]$ are exactly the restrictions of solutions on $[a,b]$, each of a unique one. (2) If $u\ne0$ is a solution, then $u'(c)\ne0$ at every zero $c$, and there are finitely many zeros. (3) If $R$ is differentiable, a continuously differentiable $u$ is a solution iff $Pu'$ is differentiable and $(Pu')'=(T-R')u$. (4) (i) If $u$ is a solution on $[c,d]$, then $\delta^2\mathfrak{J}_L(y|_{[c,d]};u,\theta)=[Z_u\theta]_c^d$ for all $\theta\in\mathsf{PC}^1[c,d]$. (ii) A continuously differentiable $u$ on $[a,b]$ is a solution iff $\delta^2\mathfrak{J}_L(y;u,\theta)=0$ for all $\theta\in\mathsf{PC}^1_0[a,b]$. (5) If $u$ is a solution on $[c,d]$ without zeros there, then $\delta^2\mathfrak{J}_L(y|_{[c,d]};\eta)=\int_c^dP(\eta'-\frac{u'}u\eta)^2+[\frac{Z_u}u\eta^2]_c^d$ for all $\eta\in\mathsf{PC}^1[c,d]$. (6) For solutions $u$, $v$ on $[a,b]$, $P(uv'-u'v)=uZ_v-vZ_u$ is constant, and it is zero iff $u$ and $v$ are linearly dependent.
:::

## 직관

둘째 변분은 $\eta$에 대한 또 하나의 범함수입니다. 피적분함수 $T\eta^2 + 2R\eta\eta' + P(\eta')^2$을 $\eta$로 미분하면 $2(T\eta + R\eta')$이고 $\eta'$으로 미분하면 $2(R\eta + P\eta')$입니다. 이 범함수에 오일러–라그랑주 방정식을 적으면 $(P\eta' + R\eta)' = R\eta' + T\eta$입니다. 이것이 야코비 방정식입니다. 원래 문제의 $L_p$가 하던 일을 여기서는 $Z_u$가 합니다.

$L$이 두 번만 연속미분가능하면 $R$은 연속이기만 합니다. 그러면 $R'$이 없을 수 있어 (3)의 익숙한 꼴을 적지 못합니다. 그래도 $Z_u$라는 덩어리는 미분할 수 있습니다. $u$와 $Z_u$를 한 쌍으로 묶으면 계수가 연속인 일차 연립 방정식이 되고, 그런 방정식의 해는 구간 전체에 있습니다.

(5)는 이 방정식을 푸는 까닭입니다. 이차식을 완전제곱으로 고치는 일과 같습니다. $x^2 + 2bx + c$의 부호를 $(x + b)^2$을 떼어 내어 판단하듯이, $0$이 되지 않는 해 $u$가 하나 있으면 둘째 변분은 제곱의 적분과 끝점의 항으로 갈라집니다. 끝점에서 $\eta = 0$이면 제곱의 적분만 남습니다.

## 성질의 증명

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "연립 (n)"은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 번호이다.

**(1).** $P > 0$이고 $P$, $R$, $T$가 연속이므로 연립 방정식의 계수는 연속이다. $u$가 해이면 $Z_u = Pu' + Ru$에서 $u' = (Z_u - Ru)/P$이고
$$
\begin{aligned}
Z_u' &= R\,\frac{Z_u - Ru}{P} + Tu \\
&= \Bigl(T - \frac{R^2}{P}\Bigr)u + \frac{R}{P}\,Z_u
\end{aligned}
$$
이므로 $(u, Z_u)$는 연립 방정식의 해이다. 거꾸로 $(u, z)$가 연립 방정식의 해라 하자. $u$와 $z$는 미분가능하므로 [[differentiable-implies-continuous|연속]]이고, 첫째 식의 오른쪽이 연속이므로 $u$는 연속미분가능하다. 첫째 식에서 $z = Pu' + Ru = Z_u$이고, 둘째 식의 오른쪽은 $R(z - Ru)/P + Tu = Ru' + Tu$이므로 $u$는 야코비 방정식의 해이다.

(i). $u(c) = \alpha$, $u'(c) = \beta$인 것은 $u(c) = \alpha$, $Z_u(c) = P(c)\beta + R(c)\alpha$인 것과 같다. $P(c) \ne 0$이기 때문이다. 연립 (2)의 (i)을 쓴다. (ii)는 연립 (3)이고 $Z$의 식은 정의에서 나온다. (iii)은 연립 (2)의 (ii)와, 해의 제한이 해라는 것([[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (3)의 (i))이다. $y|_{[c, d]}$에서의 계수는 $P$, $R$, $T$의 제한이다.

**(2).** $u(c) = u'(c) = 0$이면 (1)의 (i)에 의해 $u = 0$이다. 따라서 $0$이 아닌 해의 영점에서는 $u'(c) \ne 0$이다. 이때 $x \ne c$가 $c$에 가까우면 $u(x)/(x - c)$는 $u'(c)$에 가까우므로 $u(x) \ne 0$이다. $u(c) \ne 0$인 $c$ 가까이에서는 연속이므로 $u \ne 0$이다. 그러므로 $[a, b]$의 모든 점은, $u$의 영점이 많아야 하나 들어 있는 $\mathbb{R}$의 열린구간에 든다. 그런 열린구간 전체는 $[a, b]$를 덮는다. [[closed-interval-is-compact|닫힌구간은 콤팩트]]이므로 [[compact-space|콤팩트 공간]]의 (3)에 의해 그 가운데 유한 개로 $[a, b]$를 덮는다. 영점은 그 개수 이하이다.

**(3).** $R$과 $u$가 미분가능하므로 [[derivative-rules|곱의 법칙]]에 의해 $Ru$도 미분가능하고 $(Ru)' = R'u + Ru'$이다. 따라서 $Z_u$가 미분가능한 것은 $Pu'$이 미분가능한 것과 같고, 이때 $Z_u' = Ru' + Tu$는 $(Pu')' + R'u + Ru' = Ru' + Tu$와 같은 식이다.

**(4).** (i). $Z_u$는 미분가능하고 $Z_u' = Ru' + Tu$는 연속이므로 $Z_u$는 연속미분가능하다. 조각 (8)의 (ii)에 의해 $Z_u\theta \in \mathsf{PC}^1[c, d]$이고, $\theta$의 꺾인 점이 아닌 모든 점에서
$$
\begin{aligned}
(Z_u\theta)' &= (Ru' + Tu)\theta + (Pu' + Ru)\theta' \\
&= Tu\theta + R(u\theta' + u'\theta) \\
&\quad + Pu'\theta'
\end{aligned}
$$
이다. 조각 (6)으로 적분한다.

(ii). $\theta \in \mathsf{PC}^1_0[a, b]$이면 $\delta^2\mathfrak{J}_L(y; u, \theta) = \int_a^b (g\theta + f\theta')$이고 $g = Tu + Ru'$, $f = Z_u$는 $[a, b]$ 위의 연속함수이다. 이것이 모든 $\theta$에서 $0$이면 [[du-bois-reymond-lemma|뒤부아레몽 보조정리]]의 (2)와 (4)의 (ii)에 의해 $f$는 미분가능하고 $f' = g$이다. 거꾸로는 (i)이다.

**(5).** $r = u'/u$로 두면 $Z_u/u = Pr + R$이고, 이 함수는 연속미분가능하며
$$
\begin{aligned}
\Bigl(\frac{Z_u}{u}\Bigr)' &= \frac{Z_u'}{u} - \frac{Z_u u'}{u^2} \\
&= (Rr + T) - (Pr + R)r \\
&= T - Pr^2
\end{aligned}
$$
이다. 따라서 $\eta$의 꺾인 점이 아닌 모든 점에서
$$
\begin{aligned}
&P(\eta' - r\eta)^2 + \Bigl(\frac{Z_u}{u}\,\eta^2\Bigr)' \\
&\quad = P(\eta')^2 - 2Pr\eta\eta' + Pr^2\eta^2 \\
&\qquad + (T - Pr^2)\eta^2 \\
&\qquad + 2(Pr + R)\eta\eta' \\
&\quad = T\eta^2 + 2R\eta\eta' + P(\eta')^2
\end{aligned}
$$
이다. 조각 (8)의 (ii)와 (6)으로 적분한다.

**(6).** $uZ_v - vZ_u = u(Pv' + Rv) - v(Pu' + Ru) = P(uv' - u'v)$이다. 이것을 미분하면
$$
\begin{aligned}
&u'Z_v + uZ_v' - v'Z_u - vZ_u' \\
&\quad = u'(Pv' + Rv) + u(Rv' + Tv) \\
&\qquad - v'(Pu' + Ru) - v(Ru' + Tu) \\
&\quad = 0
\end{aligned}
$$
이므로 상수함수이다. $\alpha u + \beta v = 0$이고 $\alpha \ne 0$이면 $u = -(\beta/\alpha)v$이므로 $uv' - u'v = 0$이고, $\beta \ne 0$일 때도 같다. 거꾸로 상수가 $0$이라 하자. $a$에서 $u(a)v'(a) - u'(a)v(a) = 0$이므로, 둘 다 $0$은 아닌 $\alpha$, $\beta$가 있어 $\alpha u(a) + \beta v(a) = 0$이고 $\alpha u'(a) + \beta v'(a) = 0$이다. $v(a)$와 $v'(a)$ 가운데 $0$이 아닌 것이 있으면 $v(a) \ne 0$일 때 $\alpha = v(a)$, $\beta = -u(a)$로, $v(a) = 0$일 때 $\alpha = v'(a)$, $\beta = -u'(a)$로 잡고($v(a) = 0$이면 $u(a)v'(a) = 0$이므로 $u(a) = 0$이다), 둘 다 $0$이면 $\alpha = 0$, $\beta = 1$로 잡는다. (1)의 (i)과 (ii)에 의해 $\alpha u + \beta v = 0$이다.
:::

## 예시와 반례

:::example[$L = \tfrac{1}{2}p^2 - \tfrac{1}{2}k^2y^2$의 야코비 방정식]
$k > 0$이면 어느 $y$를 따라서도 $P = 1$, $R = 0$, $T = -k^2$이므로 $Z_u = u'$이고 야코비 방정식은 $u'' = -k^2u$입니다. $u(a) = 0$, $u'(a) = 1$인 해는 $\tfrac{1}{k}\sin(k(x - a))$입니다. $(u, z)$로 적으면 $u' = z$, $z' = -k^2u$입니다.
:::

:::example[$R$이 미분가능하지 않은 경우]
$[-1, 1]$에서 $L(x, y, p) = \tfrac{1}{2}p^2 + \tfrac{1}{6}|y + p|^3$이라 합시다. $\tfrac{1}{6}|s|^3$의 이계 도함수는 $|s|$이므로 $L$은 두 번 연속미분가능하고 $L_{yy} = L_{yp} = |y + p|$, $L_{pp} = 1 + |y + p|$입니다. $y(x) = 1 - x$를 따라 $y + y' = -x$이므로 $R(x) = T(x) = |x|$, $P(x) = 1 + |x|$입니다. $R$은 $0$에서 미분가능하지 않아 (3)의 꼴을 쓸 수 없습니다. 정의의 꼴로는 $\bigl((1 + |x|)u' + |x|u\bigr)' = |x|(u' + u)$이고, (1)에 의해 해가 $[-1, 1]$ 전체에 있습니다.
:::

:::counterexample[$P$가 $0$이 되는 점에서 끊기는 해]
$P > 0$이라는 가정이 없으면 (1)이 깨질 수 있습니다. $[0, 1]$에서 $P(x) = x^2$, $R = T = 0$이면 방정식은 $(x^2u')' = 0$입니다. $u(1) = 0$, $u'(1) = 1$로 정하면 $x^2u' = 1$이어야 하는데, $x = 0$에서 왼쪽은 $0$입니다. $(0, 1]$에서의 해 $u(x) = 1 - 1/x$는 $0$까지 이어지지 않습니다.
:::

## 확인 질문

:::check[$L = \sqrt{1 + p^2}$이고 $y$가 선분이면 야코비 방정식의 해는 무엇인가?]
$P$는 양의 상수이고 $R = T = 0$이므로 $u'' = 0$입니다. 해는 일차함수 전체입니다. $0$이 아닌 일차함수의 영점은 많아야 하나입니다.
:::

:::check[(5)에서 $\eta$가 $u$의 상수배이면 오른쪽은 어떻게 되는가?]
$\eta = Cu$이면 $\eta' - (u'/u)\eta = 0$이므로 적분은 $0$이고, 끝점의 항만 남아 $C^2\bigl(Z_u(d)u(d) - Z_u(c)u(c)\bigr)$입니다. (4)의 (i)에서 $\theta = u$로 둔 것의 $C^2$배와 같습니다.
:::
