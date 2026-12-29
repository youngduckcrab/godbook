---
title: 오일러–라그랑주 방정식
title_en: The Euler–Lagrange Equation
aliases: [오일러-라그랑주 방정식, 오일러 라그랑주 방정식, 극값곡선, 정상함수, 오일러–라그랑주 방정식의 적분 꼴, Euler-Lagrange equation, extremal, integral form of the Euler-Lagrange equation]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 변분 문제의 약한 극소는 오일러–라그랑주 방정식의 적분 꼴을 만족한다. 꺾인 점이 없으면 미분방정식의 꼴이 되고, 그런 함수를 극값곡선이라 한다. 두 꼴이 각각 어느 가정에서 성립하는지 나누어 적는다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, du-bois-reymond-lemma, continuously-differentiable, derivative, differentiable-implies-continuous, second-partial-derivatives, continuous-partials-imply-differentiable, chain-rule-along-a-curve, jacobian-matrix]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "Theorem 2.11과 식 (2) (p.6), 앞의 문장 (p.5)"
    checked: original
    note: "출처는 L 이 C² 이고 함수가 C¹ 인 경우에 방정식 (2)를 부분적분과 두 보조정리로 얻는다고 한 문장으로 적는다. (5)의 미분방정식 꼴이 이것이다. 이 항목은 L 이 C¹ 이고 함수가 조각마다 연속미분가능한 경우의 적분 꼴을 먼저 보인다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Theorem 7, 식 (4)와 증명 (p.9)"
    checked: original
    note: "출처는 절대연속인 최소화 함수에 대해 방정식을 진술하고, L 과 함수가 C² 인 경우에만 증명한다고 밝힌다. 그 증명은 섭동의 에너지를 미분하고 부분적분하는 것이다. 반례 '적분 꼴을 만족하지만 극값곡선이 아닌 함수'는 출처의 Example 4 (pp.6–7)와 같은 문제이다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1 Introduction and problem statement, 식 (1.4) (p.3)"
    checked: original
    note: "조각마다 연속미분가능한 약한 극소의 필요조건으로 적분 꼴의 방정식을 적은 자리이다. 출처는 증명 없이 인용한다. (1)의 진술과 같고, 이 항목은 일차 변분과 뒤부아레몽 보조정리로 증명한다. 출처는 적분 꼴을 만족하는 조각마다 매끄러운 함수를 꺾인 점이 있어도 extremal 이라 하고(p.4), 이 항목은 꺾인 점이 없을 때만 극값곡선이라 한다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Mathematical Background 절 (pp.2–4)"
    checked: original
    note: "피적분함수가 두 번 미분가능한 경우에 견주는 함수의 가족을 미분하고 부분적분해 방정식을 얻고, 도함수를 펼친 식까지 적은 자리이다. (5)와 (6)의 꼴이 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, $\mathsf{PC}^1_0[a, b]$, 꺾인 점과 한쪽 값은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다", 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이다. 약한 극소와 극대는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이고, $\delta\mathfrak{J}_L(y; \eta)$는 [[first-variation|일차 변분]]의 것이다. $[a, b]$ 위의 함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이고, 끝점에서의 미분계수도 그 정의대로 정해진다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이며, $y \in \mathsf{PC}^1[a, b]$는 $\Omega$ 안에 있다.

**적분 꼴.** 실수 $c$가 있어 $y$의 꺾인 점이 아닌 모든 $x \in [a, b]$에서
$$
\begin{aligned}
&L_p(x, y(x), y'(x)) \\
&\quad = c + \int_a^x L_y(t, y(t), y'(t))\,dt
\end{aligned}
$$
일 때, $y$가 $L$의 **오일러–라그랑주 방정식의 적분 꼴**을 만족한다고 한다. $c$는 $x = a$를 넣은 $L_p(a, y(a), y'(a))$로 정해진다.

**극값곡선.** $y$가 $[a, b]$에서 연속미분가능하고, 곧 꺾인 점이 없고, 적분 꼴을 만족하면 $y$를 $L$의 **극값곡선**(extremal)이라 한다. 꺾인 점이 있는 함수는 적분 꼴을 만족해도 극값곡선이라 하지 않는다.

다음이 성립한다.

1. (필요조건) $y$가 변분 문제의 약한 극소이거나 약한 극대이면 $y$는 적분 꼴을 만족한다. 따라서 연속미분가능한 약한 극소는 극값곡선이다.
2. (일차 변분과의 관계) 다음 셋은 서로 같다.
   - (가) $y$가 적분 꼴을 만족한다.
   - (나) 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta\mathfrak{J}_L(y; \eta) = 0$이다.
   - (다) 연속미분가능하고 $\eta(a) = \eta(b) = 0$인 모든 $\eta : [a, b] \to \mathbb{R}$에서 $\delta\mathfrak{J}_L(y; \eta) = 0$이다.
3. (꺾인 점에서) $y$가 적분 꼴을 만족한다고 하고 $Z(x) = c + \int_a^x L_y(t, y(t), y'(t))\,dt$로 두자. 그러면 $Z \in \mathsf{PC}^1[a, b]$이고, 정해지는 모든 한쪽 값에서
   $$
   \begin{gathered}
   L_p(e, y(e), y'(e\pm)) = Z(e), \\
   Z'(e\pm) = L_y(e, y(e), y'(e\pm))
   \end{gathered}
   $$
   이다. 특히 $a < e < b$이면 $L_p(e, y(e), y'(e-)) = L_p(e, y(e), y'(e+))$이다.
4. (끝점의 항) $y$가 적분 꼴을 만족하면 모든 $\eta \in \mathsf{PC}^1[a, b]$에서
   $$
   \begin{aligned}
   &\delta\mathfrak{J}_L(y; \eta) \\
   &\quad = L_p(b, y(b), y'(b))\,\eta(b) \\
   &\qquad - L_p(a, y(a), y'(a))\,\eta(a)
   \end{aligned}
   $$
   이다.
5. (미분방정식의 꼴) $y$가 연속미분가능하다고 하자. $y$가 극값곡선인 것은 정확히, $x$에서의 값이 $L_p(x, y(x), y'(x))$인 함수가 $[a, b]$에서 [[derivative|미분가능]]하고 모든 $x \in [a, b]$에서
   $$
   \begin{aligned}
   &\frac{d}{dx}\,L_p(x, y(x), y'(x)) \\
   &\quad = L_y(x, y(x), y'(x))
   \end{aligned}
   $$
   일 때이다. 이 등식을 $L$의 **오일러–라그랑주 방정식**(Euler–Lagrange equation)이라 한다.
6. (전개한 꼴) $L$이 [[second-partial-derivatives|두 번 연속미분가능]]하고 $y$가 두 번 미분가능하다고 하자. 곧 $y$는 $[a, b]$에서 미분가능하고 $y'$도 그렇다. $y$가 극값곡선인 것은 정확히 $[a, b]$의 모든 점에서
   $$
   \begin{aligned}
   &L_{px} + L_{py}\,y' + L_{pp}\,y'' = L_y
   \end{aligned}
   $$
   일 때이다. 편도함수는 $(x, y(x), y'(x))$에서의 값이고 $L_{px} = \partial_1 L_p$, $L_{py} = \partial_2 L_p$이다.
7. (작은 구간) $a \le \alpha < \beta \le b$이고 $y$가 적분 꼴을 만족하면 $y|_{[\alpha, \beta]}$도 만족한다. $y$가 극값곡선이면 $y|_{[\alpha, \beta]}$도 극값곡선이다.
:::

:::english
Let $y\in\mathsf{PC}^1[a,b]$ lie in $\Omega$. We say $y$ satisfies the integral form of the Euler–Lagrange equation if, for some constant $c$, $L_p(x,y,y')=c+\int_a^xL_y(t,y,y')\,dt$ at every $x$ that is not a corner of $y$. A continuously differentiable $y$ satisfying it is called an extremal; functions with corners are not called extremals. Every weak minimum or maximum satisfies the integral form, and the integral form is equivalent to $\delta\mathfrak{J}_L(y;\eta)=0$ for all $\eta\in\mathsf{PC}^1_0[a,b]$, or only for all continuously differentiable such $\eta$. With $Z$ the right-hand side, $L_p(e,y(e),y'(e\pm))=Z(e)$ and $Z'(e\pm)=L_y(e,y(e),y'(e\pm))$, and $\delta\mathfrak{J}_L(y;\eta)=[L_p(x,y,y')\,\eta]_a^b$ for all $\eta\in\mathsf{PC}^1[a,b]$. A continuously differentiable $y$ is an extremal iff $L_p(x,y,y')$ is differentiable on $[a,b]$ with derivative $L_y(x,y,y')$. If $L$ is twice continuously differentiable and $y$ is twice differentiable, this reads $L_{px}+L_{py}y'+L_{pp}y''=L_y$. The integral form and the property of being an extremal pass to subintervals.
:::

## 직관

최소인 $y$에서는 어느 방향 $\eta$로 움직여도 일차 변분이 $0$입니다. 식 $\int (L_y\eta + L_p\eta')$에는 $\eta$와 $\eta'$이 섞여 있습니다. 부분적분으로 하나로 모으면, 방향이 아무래도 좋다는 조건이 점마다의 등식 하나로 바뀝니다. 그 등식이 오일러–라그랑주 방정식입니다. 함수를 찾는 문제가 미분방정식을 푸는 문제가 됩니다.

부분적분에는 두 길이 있습니다. $\eta'$을 $\eta$로 바꾸려면 $L_p(x, y, y')$을 미분해야 하는데, $y'$이 미분가능한지 아직 모르므로 그럴 수 없습니다. 그래서 거꾸로 $\eta$를 $\eta'$으로 바꿉니다. 이때는 $L_y$를 적분만 하면 됩니다. 이 길에서 적분 꼴이 나오고, $y$가 꺾여 있어도 통합니다.

적분 꼴의 오른쪽은 $x$에 대해 연속입니다. 그래서 $y'$이 뛰는 곳에서도 $L_p$의 값은 뛰지 않습니다. (3)이 그것입니다.

## 증명

:::idea
일차 변분이 $0$이라는 조건에 뒤부아레몽 보조정리를 $g = L_y$, $f = L_p$로 쓴다. 나머지는 그 결론을 미분하거나 부분적분한 것이다.
:::

:::hint
$f(x) = L_p(x, y(x), y'(x))$는 $y$의 꺾인 점이 아닌 점에서 연속인가?
:::

:::hint
(4)에서는 $L_p$를 $Z$로, $L_y$를 $Z'$으로 바꾸면 피적분함수가 무엇의 도함수가 되는가?
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "뒤부아레몽 (n)"은 [[du-bois-reymond-lemma|뒤부아레몽 보조정리]]의 번호이다. $y$의 꺾인 점이 아닌 $x$에서 $f(x) = L_p(x, y(x), y'(x))$, $g(x) = L_y(x, y(x), y'(x))$로 둔다. [[variational-functional|변분 문제와 범함수]]의 (1)에 의해 둘은 조각마다 연속이고 한쪽 값은 $L_p(e, y(e), y'(e\pm))$, $L_y(e, y(e), y'(e\pm))$이다. $x$가 꺾인 점이 아니면 조각 (5)의 (ii)에 의해 $y'(x)$는 정해지는 한쪽 값과 같으므로 $f(x) = f(x\pm)$이고 $g(x) = g(x\pm)$이다. 따라서 조각 (1)의 (ii)에 의해 $f$와 $g$는 정의역의 모든 점, 곧 꺾인 점이 아닌 모든 점에서 연속이다.

**(2).** $\delta\mathfrak{J}_L(y; \eta) = \int_a^b (g\eta + f\eta')$이다. $f$가 연속인 점은 $y$의 꺾인 점이 아닌 점 전체이므로, 뒤부아레몽 (2)에 의해 (가)와 (나)가 같고 (3)에 의해 (가)와 (다)가 같다.

**(1).** [[first-variation|일차 변분]]의 (5)의 (iii)에 의해 (나)가 성립한다. 따라서 (2)에 의해 적분 꼴을 만족한다.

**(3).** 조각 (7)에 의해 $Z \in \mathsf{PC}^1[a, b]$이고 $Z'(e\pm) = g(e\pm)$이다. 뒤부아레몽 (4)의 (i)에 의해 $f(e\pm) = Z(e)$이다.

**(4).** 유한 개의 점을 빼고 $f = Z$, $g = Z'$이므로 조각 (8)의 (ii)와 (6)에 의해
$$
\begin{aligned}
\delta\mathfrak{J}_L(y; \eta) &= \int_a^b (Z'\eta + Z\eta') \\
&= Z(b)\eta(b) - Z(a)\eta(a)
\end{aligned}
$$
이다. $a$와 $b$는 꺾인 점이 아니므로 $Z(a) = f(a)$, $Z(b) = f(b)$이다.

**(5).** $y$에 꺾인 점이 없으므로 $f$와 $g$는 $[a, b]$ 위의 연속함수이다. 적분 꼴을 만족하면 뒤부아레몽 (4)의 (ii)에 의해 $f$는 미분가능하고 $f' = g$이다. 거꾸로 $f$가 미분가능하고 $f' = g$이면 $f$는 연속미분가능하므로 조각 (6)에 의해 $f(x) = f(a) + \int_a^x g$이다.

**(6).** $y'$은 미분가능하므로 [[differentiable-implies-continuous|연속]]이고, 따라서 $y$는 연속미분가능하다. $x$에서의 값이 $(x, y(x), y'(x))$인 곡선은 미분가능하고 그 미분계수는 $(1, y'(x), y''(x))$이다. $L_p$의 편도함수는 연속이므로 $L_p$는 미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]) 그 벡터의 성분은 편도함수이다([[jacobian-matrix|야코비 행렬]]의 (4)). [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $f$는 미분가능하고 $f' = L_{px} + L_{py}\,y' + L_{pp}\,y''$이다. 이제 (5)를 쓴다.

**(7).** $x \in [\alpha, \beta]$가 $y$의 꺾인 점이 아니면 $f(x) = Z(\alpha) + \int_\alpha^x g$이다. $[\alpha, \beta]$에서 $y|_{[\alpha, \beta]}$의 꺾인 점은 모두 $y$의 꺾인 점이다. $y|_{[\alpha, \beta]}$의 꺾인 점은 아니지만 $y$의 꺾인 점인 것은 $\alpha$나 $\beta$뿐이고, 그 점에서는 (3)의 한쪽 값의 등식이 필요한 식을 준다. 둘째 문장은 연속미분가능한 함수의 제한이 연속미분가능하다는 데서 나온다.
:::

## 예시와 반례

:::example[$L = \tfrac{1}{2}p^2 - \tfrac{1}{2}y^2$]
$\Omega = \mathbb{R}^3$에서 $L_y = -y$, $L_p = p$입니다. (5)의 방정식은 $(y')' = -y$, 곧 $y'' = -y$입니다. 이 $L$에서는 $L_p(x, y, y') = y'$이므로 연속미분가능하다고만 가정한 극값곡선도 저절로 두 번 미분가능합니다. (6)의 식에 $L_{px} = L_{py} = 0$, $L_{pp} = 1$을 넣어도 같은 식이 나옵니다.
:::

:::counterexample[극값곡선이지만 극소가 아닌 함수]
$L = -p^2$, $[0, 1]$, $A = B = 0$인 변분 문제에서 상수함수 $0$은 극값곡선입니다. 그러나 $0$이 아닌 $\eta \in \mathsf{PC}^1_0[0, 1]$과 $s \ne 0$에서 $\mathfrak{J}_L(s\eta) = -s^2\int_0^1 (\eta')^2 < 0$이므로 약한 극소가 아닙니다. (1)은 필요조건이고, 이 예에서 $0$은 전역 최대입니다.
:::

:::counterexample[적분 꼴을 만족하지만 극값곡선이 아닌 함수]
$L = (p^2 - 1)^2$, $[0, 1]$이고 $y$가 $[0, \tfrac{1}{2}]$에서 $x$, $[\tfrac{1}{2}, 1]$에서 $1 - x$라 합시다. $L_y = 0$이고 $L_p = 4p(p^2 - 1)$은 $p = 1$과 $p = -1$에서 모두 $0$입니다. 따라서 $c = 0$으로 적분 꼴이 성립합니다. 그러나 $\tfrac{1}{2}$에서 꺾이므로 극값곡선이라 하지 않습니다. 이 $y$는 $\mathfrak{J}_L$의 값이 $0$이므로 $y(0) = y(1) = 0$인 문제의 전역 최소입니다. 그래서 (1)의 결론은 "극값곡선이다"가 아니라 "적분 꼴을 만족한다"입니다.
:::

:::counterexample[꺾인 점에서 막히는 함수]
$L = p^2$, $[-1, 1]$, $y(x) = |x|$이면 $L_y = 0$이고 $L_p = 2y'$은 $x < 0$에서 $-2$, $x > 0$에서 $2$입니다. 상수일 수 없으므로 적분 꼴을 만족하지 않습니다. 꺾인 점이 아닌 점에서는 $\dfrac{d}{dx}L_p = 0 = L_y$가 모두 성립합니다. 꺾인 점을 뺀 점마다 미분방정식을 확인하는 것만으로는 모자라고, $c$ 하나가 구간 전체에서 통해야 합니다.
:::

## 확인 질문

:::check[$L$이 $p$에 무관하면, 곧 $L_p = 0$이면 적분 꼴은 무엇을 말하는가?]
$0 = c + \int_a^x L_y(t, y(t), y'(t))\,dt$가 꺾인 점이 아닌 모든 $x$에서 성립한다는 뜻입니다. $x = a$에서 $c = 0$이고, 미분하면 꺾인 점이 아닌 모든 점에서 $L_y(x, y(x), y'(x)) = 0$입니다. 미분방정식이 아니라 $x$마다의 방정식이라, 끝점의 값을 마음대로 줄 수 없습니다.
:::

:::check[$y$가 연속미분가능하기만 할 때 (6)의 식을 써도 되는가?]
안 됩니다. $y''$이 있는지 모르기 때문입니다. (5)는 $L_p(x, y, y')$이라는 합성함수가 미분가능하다고만 말하고, $y'$이 미분가능하다고 말하지 않습니다.
:::
