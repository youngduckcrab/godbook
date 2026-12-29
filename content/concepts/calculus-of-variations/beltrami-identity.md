---
title: 벨트라미 항등식
title_en: The Beltrami Identity
aliases: [벨트라미 항등식, 벨트라미 등식, 오일러–라그랑주 방정식의 첫 적분, Beltrami identity, first integral of the Euler-Lagrange equation]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 라그랑지언이 x 에 무관하면 두 번 미분가능한 극값곡선을 따라 L − y'L_p 가 상수이다. 거꾸로 이 값이 상수이면 y' 이 0이 아닌 점에서 오일러–라그랑주 방정식이 성립하지만, 상수함수에서는 역이 깨진다.
requires: [variational-functional, euler-lagrange-equation, regularity-of-extremals, derivative, derivative-rules, second-partial-derivatives, continuous-partials-imply-differentiable, chain-rule-along-a-curve, jacobian-matrix, partial-derivative, piecewise-c1-function]
proof: full
sources:
  - ref: hollwieser-altarawneh-catenary
    loc: "Appendix A, 식 (A1)–(A6) (p.11)"
    checked: original
    note: "출처는 오일러–라그랑주 방정식에 y' 을 곱해 (1)의 식과 L_x = 0 인 경우의 상수를 얻고, 회전면의 라그랑지언에 쓴다. 함수가 몇 번 미분가능한지는 적지 않는다. 출처는 방정식에서 항등식으로 가는 쪽만 다룬다. 반례 '항등식을 만족하지만 극값곡선이 아닌 상수함수'의 라그랑지언은 출처의 회전면의 것과 같다. 역사 절의 연도와 이름도 이 자리의 문장에서 가져왔다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Theorem 7의 둘째 식과 증명 (p.9)"
    checked: original
    note: "출처는 (1)을 적분한 꼴을 뒤부아레몽 방정식이라 부르고, L 과 함수가 C² 인 경우에 연쇄법칙으로 증명한다."
  - ref: chua-variational-principles
    loc: "First integrals 소절 (원고 695–730행)"
    checked: original
    note: "확인 질문의 L_y = 0 인 경우와 L_x = 0 인 경우의 첫 적분을 나란히 끌어내는 자리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다"는 [[variational-functional|변분 문제와 범함수]]의 것이고, 극값곡선과 오일러–라그랑주 방정식은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이다. $y : [a, b] \to \mathbb{R}$는 두 번 [[derivative|미분가능]]하고, 곧 $y$와 $y'$이 $[a, b]$에서 미분가능하고, $\Omega$ 안에 있다. $[a, b]$ 위의 함수 $h$를
$$
\begin{aligned}
h(x) = {} &L(x, y(x), y'(x)) \\
&- y'(x)\,L_p(x, y(x), y'(x))
\end{aligned}
$$
로 정한다. 다음이 성립한다. (1)–(3)의 식에서 $L_x$, $L_y$, $L_p$는 $(x, y(x), y'(x))$에서의 값이다.

1. (첫 적분) $y$가 극값곡선이면 $h$는 미분가능하고 $[a, b]$의 모든 점에서 $h' = L_x$이다.
2. (벨트라미 항등식) $y$가 극값곡선이고 $\Omega$의 모든 점에서 $L_x = 0$이면 $h$는 상수함수이다. 곧 실수 $C$가 있어 $[a, b]$의 모든 점에서 $L - y'L_p = C$이다. 이 등식을 **벨트라미 항등식**(Beltrami identity)이라 한다.
3. (역) $x$에서의 값이 $L_p(x, y(x), y'(x))$인 함수가 $[a, b]$에서 미분가능하다고 하자. $L$이 [[second-partial-derivatives|두 번 연속미분가능]]하면 이 가정은 성립한다.
   - (i) $h$는 미분가능하고 $[a, b]$의 모든 점에서
     $$
     \begin{aligned}
     h' - L_x = y'\Bigl(L_y - \frac{d}{dx}L_p\Bigr)
     \end{aligned}
     $$
     이다. 따라서 $[a, b]$의 모든 점에서 $h' = L_x$이면, $y'(x) \ne 0$인 모든 $x$에서 오일러–라그랑주 방정식 $\frac{d}{dx}L_p = L_y$가 성립한다.
   - (ii) $L$이 두 번 연속미분가능하고 $y''$이 연속이며, $y$가 $a \le c < d \le b$인 어떤 $[c, d]$에서도 상수함수가 아니라 하자. $[a, b]$의 모든 점에서 $h' = L_x$이면 $y$는 극값곡선이다.
4. (상수함수) $\Omega$의 모든 점에서 $L_x = 0$이고 $y$가 값이 $k$인 상수함수라 하자. 그러면 $h$는 $y$가 극값곡선이든 아니든 상수함수이다. $y$가 극값곡선인 것은 정확히 $L_y(a, k, 0) = 0$일 때이다.
:::

:::english
Let $y$ be twice differentiable on $[a,b]$ and lie in $\Omega$, and put $h=L(x,y,y')-y'L_p(x,y,y')$. If $y$ is an extremal, then $h'=L_x$; if moreover $L_x=0$ on $\Omega$, then $L-y'L_p$ is constant (the Beltrami identity). Conversely, suppose $L_p(x,y,y')$ is differentiable in $x$, which holds if $L$ is twice continuously differentiable. Then $h'-L_x=y'\bigl(L_y-\frac{d}{dx}L_p\bigr)$, so $h'=L_x$ implies the Euler–Lagrange equation wherever $y'\ne0$. If $L$ is twice continuously differentiable, $y''$ is continuous, $y$ is not constant on any subinterval and $h'=L_x$, then $y$ is an extremal. If $L_x=0$ on $\Omega$ and $y$ is the constant $k$, then $h$ is constant in any case, and $y$ is an extremal iff $L_y(a,k,0)=0$.
:::

## 직관

오일러–라그랑주 방정식은 보통 $y''$이 들어 있는 식입니다. $L$이 $x$에 무관하면 $y''$을 없애고 $y$와 $y'$만의 식으로 바꿀 수 있습니다. 그것이 벨트라미 항등식입니다. 미분의 차수가 하나 줄어 풀기 쉬워집니다.

$L(x, y, y')$을 $x$로 미분하면 $L_x + L_y y' + L_p y''$입니다. 방정식으로 $L_y$를 $(L_p)'$으로 바꾸면 뒤의 두 항이 곱 $y'L_p$의 미분이 됩니다. 그래서 $L - y'L_p$를 미분하면 $L_x$만 남습니다.

거꾸로 갈 때는 $y'$으로 나누어야 합니다. $y' = 0$인 점에서는 나눌 수 없습니다. 그런 점이 띄엄띄엄 있으면 옆의 점에서 연속으로 넘겨받을 수 있지만, 상수함수는 모든 점에서 그렇습니다. 그래서 항등식을 풀어 얻은 함수에 상수함수가 섞여 있으면 원래 방정식에 넣어 다시 확인해야 합니다.

## 증명

:::idea
$L(x, y, y')$을 연쇄법칙으로, $y'L_p$를 곱의 법칙으로 미분해 뺀다. $y''$이 든 항이 서로 지워진다.
:::

:::hint
$y'\bigl(L_y - (L_p)'\bigr)$이 $0$이면 둘 가운데 하나가 $0$이다. $y' \ne 0$인 점이 얼마나 많은가?
:::

:::proof
$y'$은 미분가능하므로 연속이고 $y$는 연속미분가능하다. $x$에서의 값이 $(x, y(x), y'(x))$인 곡선은 미분가능하고 그 미분계수는 $(1, y'(x), y''(x))$이다. $L$은 연속미분가능하므로 미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]) 그 벡터의 성분은 $L_x$, $L_y$, $L_p$이다([[jacobian-matrix|야코비 행렬]]의 (4)). $f(x) = L_p(x, y(x), y'(x))$로 두자. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해
$$
\begin{aligned}
&\frac{d}{dx}L(x, y(x), y'(x)) \\
&\quad = L_x + L_y\,y' + L_p\,y''
\end{aligned}
$$
이다. $f$가 미분가능하면 [[derivative-rules|미분의 계산 규칙]]의 (4)에 의해 $(y'f)' = y''L_p + y'f'$이고, 둘을 빼면
$$
\begin{aligned}
h' = L_x + y'\,(L_y - f')
\end{aligned}
$$
이다.

**(1).** [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (5)에 의해 $f$는 미분가능하고 $f' = L_y$이다. 위의 식에서 $h' = L_x$이다.

**(2).** (1)에 의해 $h' = 0$이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (6)에 의해 $h$는 상수함수이다.

**(3).** $L$이 두 번 연속미분가능하면 $L_p$는 연속미분가능하므로 앞의 연쇄법칙에 의해 $f$는 미분가능하다. (i)은 위의 식이다. $h' = L_x$이고 $y'(x) \ne 0$이면 $L_y - f' = 0$이다.

(ii). $f' = L_{px} + L_{py}\,y' + L_{pp}\,y''$과 $L_y$는 $x$의 연속함수이다. $E = L_y - f'$으로 두면 $E$는 연속이고 $y'(x) \ne 0$인 모든 $x$에서 $E(x) = 0$이다. $E(x_0) \ne 0$인 $x_0 \in [a, b]$가 있다고 하자. 연속이므로 $x_0$을 원소로 갖고 $a \le c < d \le b$인 $[c, d]$가 있어 그 모든 점에서 $E \ne 0$이고, 따라서 $y' = 0$이다. 그러면 $y$는 $[c, d]$에서 상수함수이므로 가정에 어긋난다. 그러므로 $E = 0$이고, 오일러–라그랑주 방정식의 (5)에 의해 $y$는 극값곡선이다.

**(4).** $h(x) = L(x, k, 0)$이다. 모든 $x \in [a, b]$에서 $(x, k, 0) \in \Omega$이고 [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $h'(x) = L_x(x, k, 0) = 0$이므로 $h$는 상수함수이다.

변분 문제와 범함수의 (2)에서 얻은 $y$의 여유 $\rho$를 쓰면, $x \in [a, b]$, $|u - k| \le \rho$, $|q| \le \rho$인 모든 $(x, u, q)$는 $\Omega$에 든다. $u$와 $q$를 고정하고 $x$로 미분하면 같은 까닭으로 $L(x, u, q) = L(a, u, q)$이다. 이것을 $u$와 $q$로 미분하면 $L_y(x, k, 0) = L_y(a, k, 0)$이고 $L_p(x, k, 0) = L_p(a, k, 0)$이다. 따라서 $f$는 상수함수이고 $f' = 0$이다. 오일러–라그랑주 방정식의 (5)에 의해 $y$가 극값곡선인 것은 정확히 $L_y(a, k, 0) = 0$일 때이다.
:::

## 예시와 반례

:::example[$L = p^2 - y^2$]
$h = (y')^2 - y^2 - 2(y')^2 = -\bigl((y')^2 + y^2\bigr)$입니다. 극값곡선은 $y'' = -y$의 해이고, 그 위에서 $(y')^2 + y^2$이 상수입니다. $y = \sin x$이면 이 값은 $\cos^2 x + \sin^2 x = 1$입니다.
:::

:::example[$x$가 들어 있는 경우]
$L = \tfrac{1}{2}p^2 + xy$이면 오일러–라그랑주 방정식은 $y'' = x$이고, $y = \tfrac{1}{6}x^3$이 극값곡선입니다. $h = xy - \tfrac{1}{2}(y')^2 = \tfrac{1}{6}x^4 - \tfrac{1}{8}x^4 = \tfrac{1}{24}x^4$은 상수가 아니고, $h' = \tfrac{1}{6}x^3 = y = L_x$입니다. (1)은 성립하고 (2)의 가정은 깨집니다.
:::

:::counterexample[항등식을 만족하지만 극값곡선이 아닌 상수함수]
$L = y\sqrt{1 + p^2}$을 $y > 0$에서 봅시다. $L_x = 0$이고 $h = \dfrac{y}{\sqrt{1 + (y')^2}}$입니다. 값이 $k > 0$인 상수함수에서 $h = k$는 상수입니다. 그러나 $L_y(x, k, 0) = 1 \ne 0$이므로 (4)에 의해 극값곡선이 아닙니다.
:::

:::counterexample[이어 붙인 함수]
$L = p^2 - y^2$, $[-1, 1]$에서 $x \le 0$이면 $y = \cos x$, $x \ge 0$이면 $y = 1$이라 합시다. 양쪽의 기울기가 $0$에서 모두 $0$이므로 $y$는 연속미분가능합니다. 모든 점에서 $(y')^2 + y^2 = 1$이므로 $h = -1$은 상수입니다. 그러나 $x > 0$에서 $\dfrac{d}{dx}(2y') = 0$이고 $L_y = -2$이므로 극값곡선이 아닙니다. 항등식을 $(y')^2 = 1 - y^2$으로 바꾸어 풀 때 이런 함수가 끼어듭니다. 이 $y$는 $0$에서 두 번 미분가능하지 않고, $[0, 1]$에서 상수함수라 (3)의 (ii)의 가정에도 맞지 않습니다.
:::

## 역사와 맥락

현수면의 넓이를 다룬 한 글은 이 항등식을 1868년에 에우제니오 벨트라미가 찾았다고 적습니다. 다른 글은 $x$가 들어 있는 경우까지 포함한 적분의 꼴을 뒤부아레몽 방정식이라 부릅니다.

## 확인 질문

:::check[$L$이 $y$에 무관하면 어떤 더 간단한 첫 적분이 있는가?]
$L_y = 0$이므로 오일러–라그랑주 방정식의 적분 꼴에서 $L_p(x, y(x), y'(x))$가 상수입니다. 벨트라미 항등식을 쓰지 않아도 되고, $L$이 $x$에 의존해도 되며, $y$가 두 번 미분가능하다고 가정하지 않아도 됩니다.
:::

:::check[(1)의 증명에서 $y$가 두 번 미분가능하다는 것을 어디에 썼는가?]
$L(x, y, y')$과 $y'L_p$를 저마다 미분할 때 썼습니다. 두 식에 나온 $L_p\,y''$은 뺄셈에서 지워지지만, 지우려면 먼저 $y''$이 있어야 합니다. 극값곡선이 언제 두 번 미분가능한지는 [[regularity-of-extremals|극값곡선의 정칙성]]이 답합니다.
:::
