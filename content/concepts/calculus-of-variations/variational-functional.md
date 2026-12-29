---
title: 변분 문제와 범함수
title_en: Variational Problem and Functional
aliases: [범함수, 변분 문제, 라그랑지언, 허용함수, 작용, 변분법의 범함수, functional, variational problem, Lagrangian, admissible function, action, null Lagrangian]
kind: definition
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 라그랑지언 L 로 정한 적분이 함수마다 수 하나를 주는 범함수임을 정의하고, 끝점의 값을 정한 변분 문제와 허용함수를 정한다. 함수를 조금 바꾸어도 적분이 정해진다는 것과 끝점의 값만으로 정해지는 적분을 다룬다.
requires: [piecewise-c1-function, real-function-space, euclidean-metric-on-rn, open-set-in-metric-space, continuously-differentiable-map, partial-derivative, compact-space, continuous-image-of-compact, continuity-of-maps-into-rn, composition-of-continuous-maps, continuity-agrees-with-analysis, distance-to-a-set, heine-borel-in-rn, compact-metric-closed-and-bounded, second-partial-derivatives, length-of-a-curve, one-sided-limit]
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§2.2 Local extrema of functionals, D_U 의 정의와 그 뒤 문단, Definition 2.3 (p.3)"
    checked: original
    note: "출처는 ℝ³ 의 열린집합 U 위의 C² 함수 L 을 Lagrangian 이라 하고, (x, y(x), y′(x)) 가 늘 U 에 드는 C¹ 함수 y 에 적분을 대응시키는 J 를 L 의 action 이라 한다. 이 항목은 L 이 연속미분가능하기만 하면 라그랑지언이라 하고, 조각마다 연속미분가능한 y 를 넣는다. 출처는 D_U 가 열려 있는 까닭으로 세 수의 집합이 콤팩트라 U 에 드는 열린 근방을 갖는다는 것을 든다. 이 항목의 (2)는 그 생각을 한쪽 값까지 넣어 콤팩트 집합 K 로 적은 것이다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1 Introduction and problem statement, 문제 (1.1), (1.2)와 admissible functions 의 정의 (pp.1–2)"
    checked: original
    note: "출처의 문제는 값이 ℝⁿ 의 원소인 함수에 대한 것이고, 피적분함수는 연속미분가능하며, 끝점의 조건을 만족하는 조각마다 매끄러운 함수를 admissible 이라 한다. 이 항목은 n = 1 이고 L 의 정의역이 ℝ³ 의 열린집합인 경우이다. 그래서 허용함수의 조건에 세 수가 정의역에 든다는 것을 더했다."
  - ref: chua-variational-principles
    loc: "Euler-Lagrange equation 절, Functional derivatives 소절, Functional 의 정의와 그 뒤 문단 (원고 571–591행)"
    checked: original
    note: "출처는 함수에 수를 대응시키는 것을 functional 이라 하고, 그 가운데 함수와 그 도함수, 변수로 정한 식의 적분을 주로 다룬다. 이 항목은 범함수라는 말의 뜻만 견주었다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Introduction의 첫 문제 (p.1), Mathematical Background 절 (pp.2–4)"
    checked: original
    note: "두 점을 잇는 가장 짧은 곡선, 가장 빨리 내려오는 길, 넓이가 가장 작은 회전면을 변분 문제의 세 보기로 든 자리이다. (6)의 그래프의 길이가 첫째 문제의 범함수이다. 출처는 끝값을 정한 적분을 가장 작게 하는 함수를 찾는 문제로 적고, 피적분함수가 두 번 미분가능하다고 둔다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, 꺾인 점, 한쪽 값 $y'(c\pm)$, 조각마다 연속인 함수의 적분은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. $\mathbb{R}^3$의 원소 $(x, y, p)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^3$과 $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린집합 위의 실숫값 함수가 연속미분가능하다는 것은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. $a$, $b$는 $a < b$인 실수이고, $\Omega$는 $\mathbb{R}^3$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이다.

**라그랑지언.** 연속미분가능한 함수 $L : \Omega \to \mathbb{R}$를 $\Omega$ 위의 **라그랑지언**(Lagrangian)이라 한다. $\Omega$의 원소를 $(x, y, p)$로 쓰고, 세 [[partial-derivative|편도함수]]를
$$
\begin{gathered}
L_x = \partial_1 L, \quad L_y = \partial_2 L, \\
L_p = \partial_3 L
\end{gathered}
$$
로 쓴다. $L$이 [[second-partial-derivatives|두 번 연속미분가능]]하면 $L_{pp} = \partial_3 L_p$, $L_{yp} = \partial_3 L_y$처럼 첨자를 이어 쓴다. 여기서 $y$와 $p$는 변수의 이름이다. $p$에는 함수의 기울기를 넣으므로 $p$를 **기울기 변수**라 한다.

**함수가 $\Omega$ 안에 있다.** $y \in \mathsf{PC}^1[a, b]$에 대하여, 정해지는 모든 한쪽 값에서의 세 수 $(c, y(c), y'(c\pm))$ 전체의 집합을 $K_y$로 쓴다. 곧
$$
\begin{aligned}
K_y = {} &\{(c, y(c), y'(c+)) : \\
&\quad a \le c < b\} \\
&\cup \{(c, y(c), y'(c-)) : \\
&\quad a < c \le b\}
\end{aligned}
$$
이다. $K_y \subseteq \Omega$일 때 $y$가 **$\Omega$ 안에 있다**고 한다.

**범함수.** 함수를 원소로 갖는 집합에서 $\mathbb{R}$로 가는 함수를 **범함수**(functional)라 한다. $L$이 $\Omega$ 위의 라그랑지언이고 $y \in \mathsf{PC}^1[a, b]$가 $\Omega$ 안에 있으면
$$
\mathfrak{J}_L(y) = \int_a^b L(x, y(x), y'(x))\,dx
$$
로 정한다. 아래 (1)에 의해 피적분함수는 조각마다 연속이다. 적분하는 구간은 $y$의 정의역이다. $\mathfrak{J}_L$은 $\Omega$ 안에 있는 $\mathsf{PC}^1[a, b]$의 함수 전체의 집합 위의 범함수이다.

**변분 문제.** $L$과 $a$, $b$, 실수 $A$, $B$가 주어졌을 때, $y(a) = A$, $y(b) = B$이고 $\Omega$ 안에 있는 $y \in \mathsf{PC}^1[a, b]$를 **허용함수**(admissible function)라 하고, 허용함수 가운데 $\mathfrak{J}_L(y)$를 가장 작게 하는 것을 찾는 문제를 $L$, $a$, $b$, $A$, $B$의 **변분 문제**(variational problem)라 한다. 허용함수가 있다는 것도, 가장 작게 하는 허용함수가 있다는 것도 이 말에 들어 있지 않다.

다음이 성립한다. $L$은 $\Omega$ 위의 라그랑지언이고 $y \in \mathsf{PC}^1[a, b]$는 $\Omega$ 안에 있다.

1. (피적분함수) $\Phi : \Omega \to \mathbb{R}$가 연속이면, 꺾인 점이 아닌 $x$에서의 값이 $\Phi(x, y(x), y'(x))$인 함수는 $[a, b]$ 위의 조각마다 연속인 함수이고 그 한쪽 값은 $\Phi(c, y(c), y'(c\pm))$이다. 특히 $\Phi$가 $L$, $L_x$, $L_y$, $L_p$일 때 그렇다.
2. (여유) $K_y$는 콤팩트이고, 실수 $\rho > 0$과 $\Omega$의 부분집합인 콤팩트 집합 $K$가 있어 다음이 성립한다.
   - (i) $c \in [a, b]$이고 $u$, $q$가 실수이며 $|u - y(c)| \le \rho$이고, $y'(c+)$나 $y'(c-)$ 가운데 정해지는 것 하나에 대하여 $q$와의 차의 절댓값이 $\rho$ 이하이면 $(c, u, q) \in K$이다.
   - (ii) $z \in \mathsf{PC}^1[a, b]$가 $[a, b]$의 모든 $x$에서 $|z(x) - y(x)| \le \rho$이고 유한 개의 점을 빼고 $|z'(x) - y'(x)| \le \rho$이면, $z$는 $\Omega$ 안에 있고 $K_z \subseteq K$이다.
3. (구간 나누기) $a \le c < d \le b$이면 $y|_{[c, d]}$는 $\Omega$ 안에 있다. $a < c < b$이면 $\mathfrak{J}_L(y) = \mathfrak{J}_L(y|_{[a, c]}) + \mathfrak{J}_L(y|_{[c, b]})$이다.
4. (라그랑지언에 대한 선형) $M$도 $\Omega$ 위의 라그랑지언이고 $\alpha$, $\beta$가 실수이면 $\alpha L + \beta M$도 그렇고, $\mathfrak{J}_{\alpha L + \beta M}(y) = \alpha\,\mathfrak{J}_L(y) + \beta\,\mathfrak{J}_M(y)$이다.
5. (끝점의 값만으로 정해지는 적분) $G$가 $\mathbb{R}^2$의 열린집합이고 $g : G \to \mathbb{R}$가 연속미분가능하다고 하자.
   - (i) $w \in \mathsf{PC}^1[a, b]$이고 모든 $x \in [a, b]$에서 $(x, w(x)) \in G$이면
     $$
     \begin{aligned}
     &\int_a^b \bigl(\partial_1 g(x, w(x)) \\
     &\qquad + \partial_2 g(x, w(x)) \\
     &\qquad\quad \cdot w'(x)\bigr)\,dx \\
     &\quad = g(b, w(b)) \\
     &\qquad - g(a, w(a))
     \end{aligned}
     $$
     이다.
   - (ii) $M$이 $\Omega$ 위의 라그랑지언이고 모든 $(x, u, q) \in \Omega$에서 $(x, u) \in G$이며 $M(x, u, q) = L(x, u, q) + \partial_1 g(x, u) + \partial_2 g(x, u)\,q$라 하자. 그러면 끝점의 값이 $A$, $B$인 모든 허용함수 $w$에서 $\mathfrak{J}_M(w) = \mathfrak{J}_L(w) + g(b, B) - g(a, A)$이다. 따라서 두 변분 문제에서 범함수의 값을 가장 작게 하는 허용함수는 같다.
6. (그래프의 길이) $\Omega = \mathbb{R}^3$이고 $L(x, u, q) = \sqrt{1 + q^2}$이면 $L$은 라그랑지언이고, 모든 $w \in \mathsf{PC}^1[a, b]$에서 $\mathfrak{J}_L(w)$는 $x$에서의 값이 $(x, w(x))$인 곡선의 [[length-of-a-curve|길이]]이다.
:::

:::english
A Lagrangian is a continuously differentiable function $L(x,y,p)$ on an open set $\Omega\subseteq\mathbb{R}^3$. A function $y\in\mathsf{PC}^1[a,b]$ lies in $\Omega$ if all triples $(c,y(c),y'(c\pm))$ belong to $\Omega$, and then $\mathfrak{J}_L(y)=\int_a^b L(x,y(x),y'(x))\,dx$ is defined. The variational problem with end values $A$, $B$ asks for an admissible function, that is, $y\in\mathsf{PC}^1[a,b]$ lying in $\Omega$ with $y(a)=A$ and $y(b)=B$, that makes $\mathfrak{J}_L(y)$ least. Every function close enough to $y$ together with its derivative again lies in $\Omega$. Adding $g_x+g_y\,p$ to $L$ changes $\mathfrak{J}_L$ only by the constant $g(b,B)-g(a,A)$.
:::

## 직관

함수 $f : \mathbb{R} \to \mathbb{R}$에는 수를 넣지만 범함수에는 함수를 통째로 넣습니다. 두 점을 잇는 길 하나를 넣으면 그 길이가 나오는 기계를 떠올리면 됩니다. $L(x, y, p)$는 길의 한 자리에서 드는 비용입니다. 지금 어디에 있는지가 $x$와 $y$이고, 얼마나 가파르게 움직이는지가 $p$입니다. 자리마다의 비용을 모두 더한 것이 $\mathfrak{J}_L(y)$입니다.

$L$의 변수 $y$, $p$와 함수 $y$, $y'$을 구별해야 합니다. $L_y$는 세 수를 넣는 함수 $L$을 둘째 변수로 편미분한 것이고, 그 뒤에 비로소 $y(x)$와 $y'(x)$를 넣습니다. $L_p$도 "$y'$으로 미분한다"는 뜻이 아니라 셋째 변수로 편미분한다는 뜻입니다.

$\Omega$를 두는 까닭은 $L$이 모든 세 수에서 정해지지 않을 때가 있기 때문입니다. 분모에 $\sqrt{y}$가 있는 비용이면 $y > 0$인 곳에서만 뜻이 있습니다. (2)는 $y$가 $\Omega$ 안에 있으면 $y$를 조금 흔든 함수도 그렇다는 것입니다. 이때 $y$의 값뿐 아니라 기울기도 조금만 흔들어야 합니다.

(5)는 더해도 문제가 달라지지 않는 항을 알려 줍니다. 등산할 때 오른 높이의 합계에서 내린 높이의 합계를 빼면 길과 상관없이 두 끝의 높이차가 되는 것과 같습니다.

## 성질의 증명

:::proof
$y$가 점이 $x_0, \dots, x_m$인 분할 $P$에 대해 조각마다 연속미분가능하다고 하고 $y_i = y|_{[x_{i-1}, x_i]}$로 쓴다. $[x_{i-1}, x_i]$의 점 $x$를 $(x, y_i(x), y_i'(x))$로 보내는 함수를 $\tau_i$라 하자. 성분이 연속이므로 [[continuity-of-maps-into-rn|ℝⁿ 값 함수의 연속]]의 (1)과 [[continuity-agrees-with-analysis|두 뜻의 연속]]의 (3)에 의해 $\tau_i$는 연속이다. [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (5)의 (ii)에 의해 $y_i'$의 값은 $y'$의 한쪽 값이고, 거꾸로 $y'$의 모든 한쪽 값은 어떤 $y_i'$의 값이다. 따라서 $K_y$는 $\tau_1, \dots, \tau_m$의 상의 합집합이다.

**(1).** $\Phi \circ \tau_i$는 [[composition-of-continuous-maps|연속 사상의 합성]]의 (1)에 의해 연속이고, $x_{i-1} < x < x_i$이면 $\Phi(x, y(x), y'(x))$와 같다. 따라서 주어진 함수는 $P$에 대해 조각마다 연속이고, 한쪽 값은 조각마다 연속미분가능한 함수의 (1)의 (i)에 의해 $\Phi \circ \tau_i$의 값이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1), (3)에 의해 $L$, $L_x$, $L_y$, $L_p$는 연속이다.

**(2).** 닫힌구간은 콤팩트이고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) 연속함수의 상이므로 $\tau_i$의 상은 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 콤팩트이다. 유한 개의 합집합인 $K_y$는 [[compact-space|콤팩트 공간]]의 (6)에 의해 콤팩트이고, 공집합이 아니다.

$\Omega = \mathbb{R}^3$이면 $r = 1$로 둔다. 아니면 $N = \mathbb{R}^3 - \Omega$는 공집합이 아닌 닫힌집합이고, [[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)에 의해 $\operatorname{dist}(\,\cdot\,, N)$은 연속이며 $K_y$에서 양수이다. 하이네–보렐 정리의 (4)에 의해 $K_y$에서 최솟값 $r > 0$을 갖는다. 이제
$$
\begin{gathered}
K = \{v \in \mathbb{R}^3 : \operatorname{dist}(v, K_y) \le r/2\}, \\
\rho = r/4
\end{gathered}
$$
로 둔다. $K$는 연속함수의 값이 $r/2$ 이하인 점의 집합이므로 닫힌집합이고, $K_y$가 [[compact-metric-closed-and-bounded|유계]]이므로 $K$도 유계이다. 하이네–보렐 정리의 (3)에 의해 $K$는 콤팩트이다. $v \in N$이면 모든 $k \in K_y$에서 $k$와 $v$ 사이의 거리가 $r$ 이상이므로 $\operatorname{dist}(v, K_y) \ge r > r/2$이다. 따라서 $K \subseteq \Omega$이다.

(i)의 가정에서 $(c, u, q)$와 $K_y$의 점 $(c, y(c), y'(c\pm))$ 사이의 거리는 $|u - y(c)| + |q - y'(c\pm)| \le 2\rho = r/2$ 이하이다. 점과 집합 사이의 거리의 (1)에 의해 $(c, u, q) \in K$이다.

(ii)에서는 가정의 부등식이 유한 개의 점을 빼고 성립하므로 [[one-sided-limit|한쪽 극한]]의 (5)에 의해 모든 한쪽 값에서 $|z'(c\pm) - y'(c\pm)| \le \rho$이다. 따라서 (i)에 의해 $K_z \subseteq K$이다.

**(3).** $y|_{[c, d]}$의 한쪽 값은 $y$의 한쪽 값이므로 $K_{y|_{[c, d]}} \subseteq K_y$이다. 둘째 문장은 조각마다 연속미분가능한 함수의 (3)의 (ii)이다.

**(4).** 연속미분가능한 함수의 상수배와 합은 편도함수로 판정하면(연속미분가능한 사상의 (1)) 연속미분가능하다. 등식은 조각마다 연속미분가능한 함수의 (3)의 (ii)이다.

**(5).** (i)에서 $x$에서의 값이 $g(x, w(x))$인 함수를 $W$라 하자. 조각마다 연속미분가능한 함수의 (8)의 (iv)에 의해 $W \in \mathsf{PC}^1[a, b]$이고 유한 개의 점을 빼고 $W'(x)$는 왼쪽의 피적분함수와 같다. 같은 항목의 (6)에 의해 적분은 $W(b) - W(a)$이다. (ii)의 $w$는 $\Omega$ 안에 있으므로 모든 $x$에서 $(x, w(x)) \in G$이고, (i)과 적분의 선형성에서 등식이 나온다. 두 범함수의 값의 차가 허용함수에 무관하므로 마지막 문장이 성립한다.

**(6).** $L$은 $q$만의 함수이고 $1 + q^2 > 0$이므로 $L_p(x, u, q) = q/\sqrt{1 + q^2}$, $L_x = L_y = 0$이며 모두 연속이다. 따라서 $L$은 라그랑지언이다. $w$의 분할의 작은 구간마다 곡선의 길이의 (8)에 의해 그래프의 길이는 $\int_{x_{i-1}}^{x_i} \sqrt{1 + w_i'(x)^2}\,dx$이고, 조각마다 연속미분가능한 곡선의 길이는 그 합이다(그 항목의 (7)). 조각마다 연속미분가능한 함수의 (3)의 (i)에 의해 합은 $\mathfrak{J}_L(w)$이다.
:::

## 예시와 반례

:::example[끝점의 값이 같은 두 함수]
$\Omega = \mathbb{R}^3$, $L(x, y, p) = p^2$이고 $[0, 1]$에서 끝점의 값이 $0$, $1$이라 합시다. $y(x) = x$이면 $\mathfrak{J}_L(y) = 1$입니다. $z(x) = x^2$이면 $\mathfrak{J}_L(z) = \int_0^1 4x^2\,dx = 4/3$입니다. [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (11)을 $1$과 $w'$에 쓰면 모든 허용함수 $w$에서 $1 = \bigl(\int_0^1 w'\bigr)^2 \le \mathfrak{J}_L(w)$이므로, $y$가 이 변분 문제의 답입니다.
:::

:::example[끝점의 값만으로 정해지는 범함수]
$L(x, y, p) = 2yp$이면 $g(x, y) = y^2$에 대한 (5)의 (i)의 피적분함수와 같습니다. 그래서 $\mathfrak{J}_L(w) = w(b)^2 - w(a)^2$이고, 끝점의 값을 정한 변분 문제에서는 모든 허용함수가 같은 값을 줍니다. 범함수의 값이 가장 작은 허용함수가 하나뿐이라는 보장은 없습니다.
:::

:::counterexample[기울기를 흔들면 벗어나는 함수]
$\Omega = \{(x, y, p) \in \mathbb{R}^3 : -1 < p < 1\}$이고 $L(x, y, p) = \sqrt{1 - p^2}$이라 합시다. 상수함수 $0$은 $\Omega$ 안에 있습니다. $[0, 1]$에서 기울기가 $2$와 $-2$로 번갈아 바뀌는 톱니 모양의 함수는 이를 잘게 하면 $0$에 얼마든지 가깝게 만들 수 있지만 $\Omega$ 안에 있지 않습니다. (2)의 (ii)에서 $z$만이 아니라 $z'$도 $y'$에 가깝기를 요구하는 까닭입니다.
:::

## 확인 질문

:::check[$L(x, y, p) = xy + p^2$일 때 $L_x$, $L_y$, $L_p$는 무엇이고, 여기에 $y(x) = x^2$을 넣으면 무엇이 되는가?]
$L_x = y$, $L_y = x$, $L_p = 2p$입니다. $y(x) = x^2$이면 $y'(x) = 2x$이므로 $L_x(x, y(x), y'(x)) = x^2$, $L_y(x, y(x), y'(x)) = x$, $L_p(x, y(x), y'(x)) = 4x$입니다. 편미분을 먼저 하고 함수를 나중에 넣습니다.
:::

:::check[$y$가 $\Omega$ 안에 있다는 정의에서 꺾인 점의 한쪽 값도 묻는 까닭은 무엇인가?]
꺾인 점이 아닌 점만 물으면 세 수가 모두 $\Omega$ 안의 한 콤팩트 집합에 든다는 것을 잃습니다. 예를 들어 $\Omega = \{(x, y, p) : p > 0\}$이고 $L = 1/p$일 때, 꺾인 점 $c$에서 $y'(c-) = 0$이고 다른 점의 기울기는 양수인 함수는 그 점을 빼면 세 수가 모두 $\Omega$에 들지만 $1/y'$이 유계가 아닙니다. 그러면 피적분함수가 조각마다 연속이 아닙니다.
:::
