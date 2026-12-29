---
title: 볼록 라그랑지언과 최소
title_en: Convex Lagrangians and Minima
aliases: [볼록 라그랑지언, 볼록 범함수의 충분조건, 볼록이면 극값곡선이 최소, convex Lagrangian, sufficiency for convex Lagrangians]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 라그랑지언이 x 마다 (y, p)에 대해 볼록하면 오일러–라그랑주 방정식의 적분 꼴을 만족하는 허용함수는 전역 최소이고, 기울기에 대해 순볼록이면 최소는 하나뿐이다. 볼록이 아니어도 접평면 부등식만 있으면 쓸 수 있는 꼴로 적는다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, euler-lagrange-equation, convex-set, convex-function, convexity-by-hessian, convexity-by-derivatives, positive-definite-matrix, hessian-matrix, second-partial-derivatives, continuous-partials-imply-differentiable, symmetry-of-mixed-partial-derivatives]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "Theorem 4.3과 증명, 식 (19)–(21), Remark 4.4 (p.12)"
    checked: original
    note: "출처는 L 이 C² 이고 함수가 C¹ 인 경우에 (2)의 '(가)이면 (다)'를 접평면 부등식과 부분적분으로 증명하고, 부등호를 뒤집으면 오목한 경우가 된다고 적는다. 이 항목은 접평면 부등식만 쓰는 (1)을 따로 떼어 내고, 조각마다 연속미분가능한 함수와 C¹ 인 L 로 넓혔다. 볼록한지는 헤세 행렬로 판정할 수 있다고 하며(Remark 4.2, p.12) Example 6.2.1 (p.16)에서 그렇게 한다. (4)의 (ii)가 그런 판정이고, 출처의 예는 헤세 행렬이 양의 준정부호인 경우이다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§4, Theorem 4.4 (p.13), §5의 Example 5.2 (pp.14–15)"
    checked: original
    note: "출처는 피적분함수가 (t, ẋ)의 함수와 (t, x)의 함수의 합일 때, 앞의 것의 바이어슈트라스 함수가 음수가 아니고 뒤의 것의 x 에 대한 이계 도함수가 음수가 아니면 최소라고 적는다. (4)의 (i)과 같은 꼴의 라그랑지언이고, 이 항목은 두 함수가 볼록하다고 가정한다. Example 5.2 의 ẋ² − x² 은 반례 '$p$에 대해서만 볼록하면 모자란다'의 라그랑지언이다. 길이가 π/2 인 구간에서 출처는 cos t 가 최소임을 보이고, 이 항목은 길이가 4 인 구간에서 0 이 극소가 아님을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, 꺾인 점과 "유한 개의 점을 빼고"는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$, 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이며, 전역 최소, 약한 극소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $\delta\mathfrak{J}_L$은 [[first-variation|일차 변분]]의 것이고, 적분 꼴은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. 볼록집합은 [[convex-set|볼록집합]]의 것이고 볼록과 순볼록은 [[convex-function|볼록함수]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이다. $x \in [a, b]$에 대하여
$$
\begin{aligned}
\Omega_x = \{(u, q) &\in \mathbb{R}^2 : \\
&(x, u, q) \in \Omega\}
\end{aligned}
$$
로 쓴다.

**볼록 라그랑지언.** 모든 $x \in [a, b]$에서 $\Omega_x$가 볼록집합이고 $(u, q)$에서의 값이 $L(x, u, q)$인 함수 $\Omega_x \to \mathbb{R}$가 볼록일 때 $L$이 **$[a, b]$에서 $(y, p)$에 대해 볼록하다**고 한다.

**접평면 부등식.** $(x, u_0, q_0)$, $(x, u, q) \in \Omega$에 대하여 다음 부등식을 $(x, u_0, q_0)$에서 $(x, u, q)$로의 접평면 부등식이라 한다. $L_y$와 $L_p$는 $(x, u_0, q_0)$에서의 값이다.
$$
\begin{aligned}
&L(x, u_0, q_0) + L_y\,(u - u_0) \\
&\quad + L_p\,(q - q_0) \le L(x, u, q)
\end{aligned}
$$

다음이 성립한다.

1. (접평면 부등식을 적분하기) $y_0$, $y \in \mathsf{PC}^1[a, b]$가 $\Omega$ 안에 있고, 유한 개의 점을 뺀 $x$에서 $(x, y_0(x), y_0'(x))$에서 $(x, y(x), y'(x))$로의 접평면 부등식이 성립한다고 하자. 끝점의 값은 달라도 된다. 그러면
   $$
   \begin{aligned}
   &\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) \\
   &\quad \ge \delta\mathfrak{J}_L(y_0; y - y_0)
   \end{aligned}
   $$
   이다. 여기서 등호가 성립하는 것은 정확히 유한 개의 점을 뺀 $x$에서 접평면 부등식이 등식일 때이다. $L$이 $[a, b]$에서 $(y, p)$에 대해 볼록하면 접평면 부등식의 가정은 늘 성립한다.
2. (필요충분조건) $L$이 $[a, b]$에서 $(y, p)$에 대해 볼록하고 $y_0$이 변분 문제의 허용함수라 하자. 다음 셋은 서로 같다. (가) $y_0$은 적분 꼴을 만족한다. (나) $y_0$은 약한 극소이다. (다) $y_0$은 전역 최소이다.
3. (유일성) (2)의 가정에 더해, 모든 $x \in [a, b]$와 $q \ne q_0$인 모든 $(u_0, q_0)$, $(u, q) \in \Omega_x$에서 접평면 부등식이 $<$로 성립한다고 하자. 모든 $x \in [a, b]$에서 $(u, q)$의 함수 $L(x, u, q)$가 $\Omega_x$에서 순볼록이면 그렇다. 이때 $y_0$이 적분 꼴을 만족하면 $y_0$은 엄격한 전역 최소이고, 적분 꼴을 만족하는 허용함수는 $y_0$뿐이다.
4. (판정)
   - (i) $I$가 $[a, b]$를 포함하는 열린구간이고 $F$, $G : I \times \mathbb{R} \to \mathbb{R}$가 연속미분가능하며 $\Omega = I \times \mathbb{R} \times \mathbb{R}$, $L(x, u, q) = F(x, q) + G(x, u)$라 하자. 모든 $x \in [a, b]$에서 $q$의 함수 $F(x, q)$와 $u$의 함수 $G(x, u)$가 볼록이면 $L$은 $[a, b]$에서 $(y, p)$에 대해 볼록하다. 여기에 더해 모든 $x \in [a, b]$에서 $q$의 함수 $F(x, q)$가 순볼록이면 (3)의 가정이 성립한다.
   - (ii) $L$이 [[second-partial-derivatives|두 번 연속미분가능]]하고 모든 $x \in [a, b]$에서 $\Omega_x$가 볼록집합이라 하자. $x \in [a, b]$인 $\Omega$의 모든 점 $(x, u, q)$에서 $L_{pp} > 0$이고 $L_{yy}L_{pp} - L_{yp}^2 > 0$이면, 모든 $x \in [a, b]$에서 $(u, q)$의 함수 $L(x, u, q)$는 순볼록이다.
5. (최대) $-L$이 $[a, b]$에서 $(y, p)$에 대해 볼록하면, 적분 꼴을 만족하는 허용함수 $y_0$은 전역 최대이다. 곧 모든 허용함수 $y$에서 $\mathfrak{J}_L(y) \le \mathfrak{J}_L(y_0)$이다.
:::

:::english
For $x\in[a,b]$ let $\Omega_x=\{(u,q):(x,u,q)\in\Omega\}$, and call $L$ convex in $(y,p)$ on $[a,b]$ if every $\Omega_x$ is convex and $L(x,\cdot,\cdot)$ is convex on it. If the tangent plane inequality from $(x,y_0,y_0')$ to $(x,y,y')$ holds for all but finitely many $x$, then $\mathfrak{J}_L(y)-\mathfrak{J}_L(y_0)\ge\delta\mathfrak{J}_L(y_0;y-y_0)$ without any condition on end values, with equality iff the inequality is an equality for all but finitely many $x$. If $L$ is convex in $(y,p)$, then for an admissible $y_0$ the integral form of the Euler–Lagrange equation, being a weak minimum, and being a global minimum are equivalent. If moreover the tangent plane inequality is strict whenever $q\ne q_0$, in particular if $L(x,\cdot,\cdot)$ is strictly convex, such a $y_0$ is the strict and only minimum, and the only admissible function satisfying the integral form. Sums $F(x,q)+G(x,u)$ of convex functions are convex, and the strictness condition holds if $F$ is strictly convex in $q$. If $L$ is twice continuously differentiable with $L_{pp}>0$ and $L_{yy}L_{pp}-L_{yp}^2>0$, then $L(x,\cdot,\cdot)$ is strictly convex. If $-L$ is convex in $(y,p)$, the integral form gives a global maximum.
:::

## 직관

실수 하나의 함수 $f$가 볼록이면 $f'(x_0) = 0$인 점은 극소일 뿐 아니라 전체의 최소입니다. 그래프가 접선 위에 있는데 그 접선이 수평이기 때문입니다. 여기서도 똑같습니다. $x$마다 $L$의 그래프가 접평면 위에 있으면, 그 부등식을 $x$에 대해 적분한 것이 범함수의 접평면 부등식입니다. 일차항은 일차 변분이고, 적분 꼴을 만족하면 $0$입니다.

그래서 볼록인 문제에서는 방정식을 풀어 해를 하나 찾으면 일이 끝납니다. 이계 조건을 따지지 않아도 되고, 가까운 함수와만 견주지 않아도 됩니다.

유일성에는 $p$ 쪽만 순볼록이면 충분합니다. 두 최소의 기울기가 거의 모든 곳에서 같다는 것을 알면, 끝점의 값이 같으므로 함수도 같습니다.

## 증명

:::idea
접평면 부등식을 $x$마다 $(y_0, y_0')$에서 $(y, y')$으로 쓰고 적분한다. 등호는 $0$ 이상인 함수의 적분이 $0$인 경우로 따진다.
:::

:::hint
$y$와 $y_0$이 모두 허용함수이면 $y - y_0$은 어떤 집합에 드는가? 거기서 일차 변분은 얼마인가?
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이다. $x \in [a, b]$를 고정하면 $\Omega_x$는 $\mathbb{R}^2$의 열린집합이다. $(u, q)$에서의 값이 $L(x, u, q)$인 함수를 $L^x$라 하면 $L^x$의 두 편도함수는 $L_y(x, u, q)$와 $L_p(x, u, q)$이고 연속이므로, $L^x$는 미분가능하다([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]).

**(1).** 유한 개의 점을 뺀 $x$에서
$$
\begin{aligned}
D(x) = {} &L(x, y, y') - L(x, y_0, y_0') \\
&- L_y(x, y_0, y_0')(y - y_0) \\
&- L_p(x, y_0, y_0')(y' - y_0')
\end{aligned}
$$
로 둔다. $D$는 조각마다 연속이고, 가정에 의해 유한 개의 점을 빼고 $D \ge 0$이다. 적분의 선형성에서 $\int_a^b D = \mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) - \delta\mathfrak{J}_L(y_0; y - y_0)$이고, 조각 (3)의 (iii)에 의해 이것은 $0$ 이상이다. $D$는 $y$와 $y_0$의 꺾인 점이 아닌 모든 점에서 연속이다. 따라서 적분이 $0$이면 조각 (4)에 의해 유한 개의 점을 빼고 $D = 0$이고, 거꾸로 유한 개의 점을 빼고 $D = 0$이면 적분은 $0$이다.

$L$이 $[a, b]$에서 $(y, p)$에 대해 볼록하면, 모든 $x$에서 $L^x$는 열린 볼록집합 위의 미분가능한 볼록함수이다. [[convexity-by-hessian|볼록함수의 이계 판정]]의 (1)에 의해 $\Omega_x$의 모든 두 점에서 접평면 부등식이 성립한다.

**(2).** (다)이면 (나)인 것은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (1)이고, (나)이면 (가)인 것은 E–L (1)이다. (가)를 가정하자. $y$가 허용함수이면 $y - y_0 \in \mathsf{PC}^1_0[a, b]$이므로 E–L (2)에 의해 $\delta\mathfrak{J}_L(y_0; y - y_0) = 0$이고, (1)에 의해 $\mathfrak{J}_L(y) \ge \mathfrak{J}_L(y_0)$이다.

**(3).** 순볼록이면 볼록함수의 이계 판정의 (1)에 의해 $(u, q) \ne (u_0, q_0)$일 때마다 접평면 부등식이 $<$로 성립한다. $y$가 $\mathfrak{J}_L(y) = \mathfrak{J}_L(y_0)$인 허용함수라 하자. (2)의 증명에서 $\delta\mathfrak{J}_L(y_0; y - y_0) = 0$이므로 (1)의 부등식이 등식이고, 유한 개의 점을 빼고 접평면 부등식이 등식이다. 가정에 의해 그런 $x$에서 $y'(x) = y_0'(x)$이다. 조각 (6)에 의해 $y - y_0$은 상수함수이고 $a$에서 $0$이므로 $y = y_0$이다. 따라서 $y_0$은 엄격한 전역 최소이다. 적분 꼴을 만족하는 다른 허용함수가 있으면 (2)에 의해 그것도 전역 최소이고 값이 같으므로 $y_0$과 같다.

**(4).** (i). $L_x = \partial_1 F + \partial_1 G$, $L_y = \partial_2 G$, $L_p = \partial_2 F$는 연속이므로 $L$은 라그랑지언이다. $\Omega_x = \mathbb{R}^2$는 볼록집합이다. $(u, q)$에서의 값이 $F(x, q)$인 함수와 $G(x, u)$인 함수는 [[convex-function|볼록함수]]의 (2)의 (iii)에 의해 볼록이고 (i)에 의해 그 합도 볼록이다. $F(x, q)$가 $q$에 대해 순볼록이면, $q \ne q_0$일 때 [[convexity-by-derivatives|도함수와 볼록함수]]의 (3)과 (2)에 의해
$$
\begin{aligned}
&F(x, q_0) + \partial_2 F(x, q_0)(q - q_0) \\
&\quad < F(x, q), \\
&G(x, u_0) + \partial_2 G(x, u_0)(u - u_0) \\
&\quad \le G(x, u)
\end{aligned}
$$
이다. 더하면 접평면 부등식이 $<$로 성립한다.

(ii). $L^x$의 [[hessian-matrix|헤세 행렬]]은 성분이 $L_{yy}$, $L_{yp}$, $L_{yp}$, $L_{pp}$인 대칭행렬이다([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭성]]의 (2)). $L_{yy}L_{pp} > L_{yp}^2 \ge 0$이고 $L_{pp} > 0$이므로 $L_{yy} > 0$이고 대각합도 양수이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (10)의 (iii)에 의해 이 행렬은 양의 정부호이고, 볼록함수의 이계 판정의 (3)에 의해 $L^x$는 순볼록이다.

**(5).** $\mathfrak{J}_{-L} = -\mathfrak{J}_L$이고, $y_0$은 $-L$의 적분 꼴도 만족한다. $-L$에 (2)를 쓴다.
:::

## 예시와 반례

:::example[$L = p^2 + y^2$]
$\Omega = \mathbb{R}^3$, $F = q^2$, $G = u^2$으로 (4)의 (i)을 씁니다. $q^2$은 순볼록이므로 $y'' = y$를 만족하는 허용함수는 하나뿐인 최소입니다. $[0, 1]$에서 $A = 0$, $B = 1$이면
$$
y_0(x) = \frac{e^x - e^{-x}}{e - e^{-1}}
$$
입니다. $y_0'' = y_0$이고 끝점의 값이 맞으므로 더 따질 것이 없습니다.
:::

:::counterexample[$p$에 대해서만 볼록하면 모자란다]
$L = p^2 - y^2$은 $p$에 대해서는 순볼록이지만 $(y, p)$에 대해 볼록하지 않습니다. $[0, 4]$, $A = B = 0$이면 상수함수 $0$은 극값곡선입니다. 그런데 $\eta(x) = \sin\dfrac{\pi x}{4}$이면
$$
\begin{aligned}
\mathfrak{J}_L(s\eta) &= s^2\Bigl(\frac{\pi^2}{16} - 1\Bigr) \cdot 2
\end{aligned}
$$
이고, $\pi^2 < 16$이므로 $s \ne 0$이면 음수입니다. 상수함수 $0$은 약한 극소도 아닙니다.
:::

:::counterexample[순볼록이 아니면 최소가 여럿일 수 있다]
$L = p$는 $(y, p)$에 대해 볼록하고, 모든 허용함수에서 $\mathfrak{J}_L(y) = B - A$입니다. 모든 허용함수가 전역 최소입니다.
:::

:::counterexample[볼록이 아니어도 최소일 수 있다]
$L = (p^2 - 1)^2$은 볼록하지 않습니다. $p = -1$과 $p = 1$에서 $0$이고 그 중점 $p = 0$에서 $1$이기 때문입니다. 그래도 $[0, 1]$, $A = 0$, $B = 1$이면 $y = x$가 값 $0$으로 전역 최소입니다. 여기서는 $L \ge 0$이라는 것이 $p = 1$에서의 접평면 부등식이므로 (1)로 충분합니다. 볼록성은 충분조건입니다.
:::

## 확인 질문

:::check[(3)에서 $L$이 $y$에 대해서도 순볼록일 필요가 있는가?]
없습니다. 기울기가 같다는 것만 얻으면 됩니다. 끝점의 값이 같으므로 $y - y_0$은 상수함수이고 $a$에서 $0$입니다. $L = p^2$처럼 $y$에 무관한 라그랑지언도 (3)의 가정을 만족합니다.
:::

:::check[$L_{pp} > 0$이고 $L_{yy} > 0$이면 (4)의 (ii)를 쓸 수 있는가?]
그것만으로는 안 됩니다. $L = p^2 + 4yp + y^2$이면 $L_{pp} = L_{yy} = 2$이지만 $L_{yp} = 4$라 $L_{yy}L_{pp} - L_{yp}^2 = -12 < 0$입니다. $(u, q)$가 $(1, -1)$ 방향으로 움직이면 $L$은 $-2t^2$이 되어 볼록하지 않습니다.
:::
