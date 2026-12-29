---
title: 극값곡선의 장
title_en: Fields of Extremals
aliases: [장의 기울기 함수, 힐베르트의 독립 적분, field of extremals, slope function, Hilbert invariant integral]
kind: definition
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 평면의 열린집합에서 점마다 기울기를 하나씩 정하고 그것이 한 함수의 편도함수와 맞물릴 때 극값곡선의 장이라 정의한다. 범함수의 값이 끝점만으로 정해지는 부분과 초과함수의 적분으로 나뉨을 증명하고, 장의 곡선이 극값곡선이며 초과함수가 0 이상이면 최소가 됨을 보인다.
requires: [piecewise-c1-function, variational-functional, open-set-in-metric-space, continuously-differentiable, continuously-differentiable-map, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, chain-rule-along-a-curve, euler-lagrange-equation, weak-and-strong-minimum, weierstrass-excess-function, differentiable-dependence-on-initial-values, maximal-solution]
sources:
  - ref: botelho-central-fields
    loc: "§2 (pp.2–6), 식 (3) (pp.3–4), Theorem 2.1 (pp.5–6)"
    checked: original
    note: "장의 정의와 (2), (4)의 근거이다. 출처는 극값곡선의 족에서 기울기 함수를 얻고, 힐베르트 적분이 경로에 무관함을 보인 뒤 초과함수의 적분으로 범함수의 차를 나타낸다. 이 항목은 끝점의 값을 주는 함수 S 를 장의 정의에 넣고, 족에서 장을 얻는 일은 따로 다룬다. 출처의 §2 는 독립변수가 여럿이고 미지함수가 하나인 경우를 쓴다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Weierstrass 절 (p.20)"
    checked: original
    note: "역사와 맥락의 첫 문장의 근거이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$와 한쪽 값은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$, 변분 문제는 [[variational-functional|변분 문제와 범함수]]의 것이다. $\mathcal{E}_L$과 $\Omega_{x,y}$는 [[weierstrass-excess-function|바이어슈트라스 초과함수]]의 것이고, 전역 최소와 강한 극소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하고, $G$는 $\mathbb{R}^2$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이다.

**장.** $p : G \to \mathbb{R}$와 $S : G \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하고, 모든 $(x, y) \in G$에서 $(x, y, p(x, y)) \in \Omega$이며
$$
\begin{aligned}
\partial_1 S(x, y) &= L - p(x, y)\,L_p, \\
\partial_2 S(x, y) &= L_p
\end{aligned}
$$
일 때 순서쌍 $(p, S)$를 $G$ 위의 $L$의 **극값곡선의 장**(field of extremals), 줄여서 **장**이라 한다. 오른쪽의 $L$과 $L_p$는 $(x, y, p(x, y))$에서의 값이다. $p$를 이 장의 **기울기 함수**(slope function)라 한다.

**장의 곡선.** $a < b$이고 $y : [a, b] \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능]]하며, 모든 $x \in [a, b]$에서 $(x, y(x)) \in G$이고 $y'(x) = p(x, y(x))$일 때 $y$를 이 **장의 곡선**이라 한다.

다음이 성립한다. $(p, S)$는 $G$ 위의 $L$의 장이고 $a < b$이다.

1. (정칙성과 제한) $S$는 두 번 연속미분가능하다. $G'$이 $G$에 포함된 공집합이 아닌 열린집합이고 $C$가 실수이면 $(p|_{G'}, S|_{G'} + C)$는 $G'$ 위의 장이다.
2. (끝점의 값과 초과함수) $(x, y) \in G$이고 $q \in \Omega_{x,y}$이면
   $$
   \begin{aligned}
   &L(x, y, q) \\
   &\quad = \partial_1 S(x, y) + \partial_2 S(x, y)\,q \\
   &\qquad + \mathcal{E}_L(x, y, p(x, y), q)
   \end{aligned}
   $$
   이다. $\varphi \in \mathsf{PC}^1[a, b]$가 $\Omega$ 안에 있고 모든 $x \in [a, b]$에서 $(x, \varphi(x)) \in G$이면
   $$
   \begin{aligned}
   &\mathfrak{J}_L(\varphi) \\
   &\ = S(b, \varphi(b)) - S(a, \varphi(a)) \\
   &\quad + \int_a^b \mathcal{E}_L\bigl(x, \varphi, p(x, \varphi), \varphi'\bigr)\,dx
   \end{aligned}
   $$
   이다. 적분 안의 $\varphi$와 $\varphi'$은 $x$에서의 값이다.
3. (장의 곡선)
   - (i) 장의 곡선은 $L$의 [[euler-lagrange-equation|극값곡선]]이다. $y : [a, b] \to \mathbb{R}$가 장의 곡선이면 $\mathfrak{J}_L(y) = S(b, y(b)) - S(a, y(a))$이다.
   - (ii) $(x_0, y_0) \in G$이면 $\varepsilon > 0$과 장의 곡선 $y : [x_0 - \varepsilon, x_0 + \varepsilon] \to \mathbb{R}$가 있어 $y(x_0) = y_0$이다.
   - (iii) $y_1$, $y_2 : [a, b] \to \mathbb{R}$가 장의 곡선이고 어떤 $x_0 \in [a, b]$에서 $y_1(x_0) = y_2(x_0)$이면 $y_1 = y_2$이다.
4. (장 안의 최소) $y : [a, b] \to \mathbb{R}$가 장의 곡선이고, $x \in [a, b]$이며 $(x, u) \in G$인 모든 $x$, $u$와 모든 $q \in \Omega_{x,u}$에서
   $$
   \mathcal{E}_L(x, u, p(x, u), q) \ge 0
   $$
   이라 하자.
   - (i) $\varphi \in \mathsf{PC}^1[a, b]$가 $\Omega$ 안에 있고 $\varphi(a) = y(a)$, $\varphi(b) = y(b)$이며 모든 $x \in [a, b]$에서 $(x, \varphi(x)) \in G$이면 $\mathfrak{J}_L(y) \le \mathfrak{J}_L(\varphi)$이다.
   - (ii) $y$는 $L$, $a$, $b$, $y(a)$, $y(b)$의 변분 문제의 강한 극소이다.
   - (iii) 가정의 부등식이 $q \ne p(x, u)$일 때마다 $>$이면, (i)에서 $\varphi \ne y$일 때 $\mathfrak{J}_L(y) < \mathfrak{J}_L(\varphi)$이고 (ii)의 강한 극소는 엄격하다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and let $G\subseteq\mathbb{R}^2$ be nonempty and open. A pair $(p,S)$ of continuously differentiable functions on $G$ with $(x,y,p(x,y))\in\Omega$, $\partial_1S=L-pL_p$ and $\partial_2S=L_p$, where $L$ and $L_p$ are evaluated at $(x,y,p(x,y))$, is a **field of extremals** of $L$ on $G$; $p$ is its **slope function**. A continuously differentiable $y:[a,b]\to\mathbb{R}$ whose graph lies in $G$ and which satisfies $y'(x)=p(x,y(x))$ is a **curve of the field**. (1) $S$ is twice continuously differentiable; restricting to a nonempty open subset and adding a constant to $S$ gives again a field. (2) For $(x,y)\in G$ and $q\in\Omega_{x,y}$, $L(x,y,q)=\partial_1S+\partial_2S\,q+\mathcal{E}_L(x,y,p(x,y),q)$. Hence if $\varphi\in\mathsf{PC}^1[a,b]$ lies in $\Omega$ and has its graph in $G$, then $\mathfrak{J}_L(\varphi)=S(b,\varphi(b))-S(a,\varphi(a))+\int_a^b\mathcal{E}_L(x,\varphi,p(x,\varphi),\varphi')\,dx$. (3) Curves of the field are extremals with $\mathfrak{J}_L(y)=S(b,y(b))-S(a,y(a))$; through each point of $G$ there passes a curve of the field defined on some interval around it; two curves of the field on $[a,b]$ that agree at one point are equal. (4) Let $y$ be a curve of the field on $[a,b]$ and suppose $\mathcal{E}_L(x,u,p(x,u),q)\ge0$ for all $(x,u)\in G$ with $x\in[a,b]$ and all $q\in\Omega_{x,u}$. Then $\mathfrak{J}_L(y)\le\mathfrak{J}_L(\varphi)$ for every $\varphi\in\mathsf{PC}^1[a,b]$ in $\Omega$ with the same end values and graph in $G$, and $y$ is a strong minimum. If the inequality is strict for $q\ne p(x,u)$, both conclusions are strict.
:::

## 직관

극값곡선 하나가 최소인지 알려면 다른 함수들과 견주어야 합니다. 그 함수들의 그래프는 극값곡선 밖으로 나갑니다. 그래서 극값곡선 하나가 아니라, 그 둘레를 빈틈없이 덮고 서로 만나지 않는 극값곡선의 다발을 생각합니다. 그러면 둘레의 점마다 그 점을 지나는 다발의 곡선이 하나 있고, 그 기울기 $p(x, y)$가 정해집니다. 함수 $\varphi$가 이 영역을 지날 때 점마다 $\varphi$의 기울기와 $p$를 견줄 수 있습니다.

$S$는 그 비교를 적분으로 바꾸는 도구입니다. $\partial_1 S + \partial_2 S\,q$의 꼴은 적분하면 양 끝에서의 $S$의 값만 남습니다. 두 등식은 $q$의 함수로 본 $\partial_1 S + \partial_2 S\,q$가 바로 $q = p(x, y)$에서 $L(x, y, \cdot)$에 그은 접선이라는 뜻입니다. 접선과 $L$의 차가 초과함수이므로 (2)의 식이 나옵니다. 끝점이 같은 함수들에서는 $S$의 부분이 모두 같고, 차이는 초과함수의 적분에만 있습니다.

장이라는 말은 점마다 기울기가 하나씩 놓여 있다는 뜻입니다. 벡터장의 장과 쓰임이 비슷하고, 덧셈과 곱셈이 있는 대수의 체와는 관계가 없습니다. 영어로는 둘 다 field입니다.

## 성질의 증명

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "변분 (n)"은 [[variational-functional|변분 문제와 범함수]]의 번호이다. $(x, u) \in G$에서 $X(x, u) = (x, u, p(x, u))$로 쓴다. $p$가 연속미분가능하므로 $X : G \to \mathbb{R}^3$도 그렇다.

**(1).** $\partial_2 S = L_p \circ X$이고 $\partial_1 S = L \circ X - p\,(L_p \circ X)$이다. $L$과 $L_p$가 연속미분가능하므로 둘 다 연속미분가능하고, $S$는 두 번 연속미분가능하다. 뒤의 문장은 정의의 등식이 점마다의 등식이고 상수를 더해도 편도함수가 변하지 않기 때문이다.

**(2).** $p = p(x, y)$로 쓰면
$$
\begin{aligned}
&\partial_1 S(x, y) + \partial_2 S(x, y)\,q \\
&\quad = L(x, y, p) + (q - p)L_p(x, y, p)
\end{aligned}
$$
이고, $L(x, y, q)$에서 이것을 뺀 것이 $\mathcal{E}_L(x, y, p, q)$이다. $\varphi$가 (2)의 것이면 $\varphi$는 열린집합 $\{(x, u, q) \in \Omega : (x, u) \in G\}$ 안에 있고, 이 집합에서 $(x, u, q)$를 $\mathcal{E}_L(x, u, p(x, u), q)$로 보내는 함수는 연속이다. 따라서 변분 (1)에 의해 적분할 함수는 조각마다 연속이다. 앞의 등식에 $(x, \varphi(x))$와 $q = \varphi'(x)$를 넣어 적분하고, $\partial_1 S + \partial_2 S\,\varphi'$의 적분에 변분 (5)의 (i)을 쓴다.

**(3).** (i). $y$가 장의 곡선이면 모든 $x$에서 $(x, y(x), y'(x)) = X(x, y(x)) \in \Omega$이므로 $y$는 $\Omega$ 안에 있고, $L_p(x, y(x), y'(x)) = \partial_2 S(x, y(x))$이다. $\partial_2 S$는 연속미분가능하므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 이 함수는 $[a, b]$에서 미분가능하고 도함수는
$$
\begin{aligned}
&\partial_1\partial_2 S(x, y(x)) \\
&\quad + \partial_2\partial_2 S(x, y(x))\,p(x, y(x))
\end{aligned}
$$
이다. 한편 $G$에서 $\partial_1 S = L \circ X - p\,\partial_2 S$의 양변을 둘째 변수로 미분하면
$$
\begin{aligned}
&\partial_2\partial_1 S \\
&\ = L_y \circ X + (L_p \circ X)\,\partial_2 p \\
&\quad - \partial_2 p\,\partial_2 S - p\,\partial_2\partial_2 S \\
&\ = L_y \circ X - p\,\partial_2\partial_2 S
\end{aligned}
$$
이다. $L_p \circ X = \partial_2 S$이기 때문이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_1\partial_2 S = \partial_2\partial_1 S$이므로, 앞의 도함수는 $L_y(x, y(x), y'(x))$이다. [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (5)에 의해 $y$는 극값곡선이다. $\mathcal{E}_L(x, y, p, p) = 0$이므로 (2)에서 $\mathfrak{J}_L(y) = S(b, y(b)) - S(a, y(a))$이다.

(ii), (iii). 장의 곡선은 미분방정식 $y' = p(x, y)$의 해이다. $G$는 열린집합이고 $\partial_2 p$가 연속이므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (1)에 의해 $(x_0, y_0) \in G$를 지나는 [[maximal-solution|최대 해]]가 정확히 하나 있고 그 정의역은 최댓값도 최솟값도 갖지 않는 구간이다. $x_0$은 그 안쪽의 점이므로 (ii)의 $\varepsilon$이 있다. 해의 도함수는 연속함수 $p$와 해의 합성이므로 연속이다. (iii)은 최대 해의 (2)에서 나온다. $y_1$과 $y_2$는 같은 초깃값 문제의 최대 해의 $[a, b]$로의 제한이다.

**(4).** (i). $\varphi$와 $y$의 끝점의 값이 같으므로 (2)와 (3)의 (i)에 의해
$$
\begin{aligned}
&\mathfrak{J}_L(\varphi) - \mathfrak{J}_L(y) \\
&\ = \int_a^b \mathcal{E}_L\bigl(x, \varphi, p(x, \varphi), \varphi'\bigr)\,dx
\end{aligned}
$$
이고 피적분함수는 $0$ 이상이다.

(ii). $y$는 $\mathbb{R}^3$의 열린집합 $\{(x, u, q) : (x, u) \in G\}$ 안에 있다. 이 집합과 $y$에 변분 (2)의 (i)을 쓰면 $\rho > 0$이 있어, $x \in [a, b]$이고 $|u - y(x)| < \rho$이면 $(x, u) \in G$이다. 그러므로 모든 $x$에서 $|\varphi(x) - y(x)| < \rho$인 허용함수 $\varphi$에는 (i)을 쓸 수 있다.

(iii). (i)에서 등호가 성립한다고 하자. 조각 (4)에 의해 피적분함수의 모든 한쪽 값이 $0$이고, 변분 (1)에 의해 그 값은 $\mathcal{E}_L(c, \varphi(c), p(c, \varphi(c)), \varphi'(c\pm))$이다. 가정에 의해 $\varphi'(c\pm) = p(c, \varphi(c))$이다. 두 한쪽 값이 같으므로 조각 (5)에 의해 $\varphi$는 꺾인 점이 없고 연속미분가능하며 장의 곡선이다. $\varphi(a) = y(a)$이므로 (3)의 (iii)에 의해 $\varphi = y$이다.
:::

## 예시와 반례

:::example[평행한 직선]
$L = \tfrac{1}{2}p^2$이고 $\alpha$가 실수이면 $G = \mathbb{R}^2$에서 $p(x, y) = \alpha$, $S(x, y) = \alpha y - \tfrac{1}{2}\alpha^2x$는 장입니다. $\partial_1 S = -\tfrac{1}{2}\alpha^2 = \tfrac{1}{2}\alpha^2 - \alpha \cdot \alpha$이고 $\partial_2 S = \alpha$이기 때문입니다. 장의 곡선은 기울기가 $\alpha$인 직선의 도막입니다.
:::

:::example[지수함수의 다발]
$L = \tfrac{1}{2}(p^2 + y^2)$이면 $\mathbb{R}^2$에서 $p(x, y) = y$, $S(x, y) = \tfrac{1}{2}y^2$이 장입니다. $\partial_1 S = 0 = \tfrac{1}{2}(y^2 + y^2) - y \cdot y$이고 $\partial_2 S = y$입니다. 장의 곡선은 $Ce^x$입니다. 초과함수는 $\tfrac{1}{2}(q - p)^2$이므로 (4)에 의해, 끝점의 값이 $Ce^a$, $Ce^b$인 모든 함수 가운데 $Ce^x$가 $\mathfrak{J}_L$을 가장 작게 하고 그 값은 $\tfrac{1}{2}C^2(e^{2b} - e^{2a})$입니다.
:::

:::counterexample[기울기만 정한 것은 장이 아니다]
$L = \tfrac{1}{2}p^2$에서 $p(x, y) = y$라 하면 $y' = y$의 해는 직선이 아니므로 극값곡선이 아닙니다. (3)에 의해 이 $p$를 기울기 함수로 갖는 장은 없습니다. 식으로도 알 수 있습니다. $\partial_1 S = -\tfrac{1}{2}y^2$, $\partial_2 S = y$이면 $\partial_2\partial_1 S = -y$이고 $\partial_1\partial_2 S = 0$이어서 $y \ne 0$에서 다릅니다.
:::

:::counterexample[한 점에 모이는 직선들]
$L = \tfrac{1}{2}p^2$의 극값곡선 $y = \alpha x$들은 모두 $(0, 0)$을 지납니다. $(0, 0)$을 품는 $G$ 위의 장에서는 (3)의 (iii)에 의해 이 점을 지나는 장의 곡선이 한 방향으로만 나갑니다. 따라서 이 직선들이 모두 장의 곡선이 되는 장은 $(0, 0)$을 품는 열린집합에는 없습니다. $x > 0$인 점만 모은 열린집합에서는 점마다 직선이 하나씩 지나갑니다.
:::

## 역사와 맥락

출처로 삼은 역사 글은 극값곡선의 장과 초과함수를 바이어슈트라스의 충분조건의 두 도구로 듭니다. (2)의 식에서 $\partial_1 S + \partial_2 S\,\varphi'$의 적분, 곧 $L + (\varphi' - p)L_p$의 적분은 $\varphi$의 끝점만으로 정해집니다. 이것을 힐베르트의 독립 적분이라 부릅니다.

## 확인 질문

:::check[$\varphi$가 장의 곡선이 아니어도 (2)를 쓸 수 있는가?]
쓸 수 있습니다. 그래프가 $G$에 들고 $\varphi$가 $\Omega$ 안에 있기만 하면 됩니다. 꺾인 점이 있어도 됩니다. $\varphi$의 그래프가 $G$ 밖으로 나가면 $p(x, \varphi(x))$와 $S(x, \varphi(x))$를 말할 수 없습니다.
:::

:::check[(4)에서 $G$가 $x = a$와 $x = b$인 그래프의 끝점까지 품는다는 것은 어디에 쓰이는가?]
$S(a, y(a))$와 $S(b, y(b))$를 쓰는 데, 그리고 (ii)에서 폭이 일정한 띠를 $[a, b]$ 전체에서 얻는 데 쓰입니다. $G$가 한 끝점을 품지 않으면 그 점에 가까워질수록 띠가 얼마든지 좁아질 수 있습니다.
:::
