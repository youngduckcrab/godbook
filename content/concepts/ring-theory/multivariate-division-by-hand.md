---
title: 여러 다항식으로 나누는 계산법
title_en: Carrying Out Multivariate Division
aliases: [다변수 나눗셈 알고리즘, multivariate division algorithm]
kind: method
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 여러 변수의 다항식을 영이 아닌 다항식의 유한 열로 나누는 몫과 나머지를 손으로 구하는 절차를 적는다. 선두항을 번호가 가장 작은 다항식으로 지우고, 지울 수 없으면 나머지로 옮긴다. 이 계산이 유한 번에 끝난다는 것을 보이고, 나누는 차례에 따라 나머지가 달라지는 예를 계산한다.
requires: [field, transfinite-induction, ideal-generated-by-finitely-many-elements, exponent-vectors, polynomial-ring-in-several-variables, monomial-order, monomial-orders-are-well-orderings, standard-monomial-orders, leading-exponent, multivariate-division]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, One-variable case, Example 2.12 (p.26); Multivariate polynomial division, Algorithm 2 (p.29)"
    checked: original
    note: "진술의 절차는 Algorithm 2 와 같다. 번호를 1 부터 훑어 처음으로 선두항을 나누는 다항식을 쓰고, 없으면 선두항을 나머지로 옮긴다. 출처는 이어서 두 결점을 적는다. 나머지가 열의 순서에 따라 달라지고, 아이디얼에 속하는 다항식의 나머지가 0 이 아닐 수 있다는 것이다. 예시 '차례를 바꾸면 나머지가 달라지는 나눗셈'이 두 결점을 함께 보인다. 뒤의 결점은 Example 2.12 의 한 변수 예에도 있다. x³ − x² + 3x − 3 과 x² − 3x + 2 가 생성하는 아이디얼의 원소 2x² + x − 3 을 나누면 나머지가 7x − 7 이다. 첫째 확인 질문이 같은 현상을 묻는다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.2 Polynomial Division and Polynomial Reduction, Algorithm 1 (p.9), Algorithm 2 (p.10)"
    checked: original
    note: "Algorithm 1 은 선두항을 지울 수 있는 동안 번호가 가장 작은 다항식으로 지우고 멈춘다. Algorithm 2 는 지울 수 없는 선두항을 나머지로 옮기고 Algorithm 1 을 다시 쓴다. 출처는 끝남을 무한 내림 열이 없다는 것으로 보인다. 이 항목은 초한 귀납으로 보인다. 반례 '선두항이 지워지지 않는다고 멈춘 계산'은 두 알고리즘의 차이를 보이는 예이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.2 The case of arbitrary ideals, Example 6.3.3 (pp.494–495), Example 6.3.4 (p.496)"
    checked: original
    note: "Example 6.3.3 은 xy − y 를 xy + 1, y + 1 로 두 가지로 줄여 나머지 0 과 −x + 1 을 얻는다. 예시 '차례를 바꾸면 나머지가 달라지는 나눗셈'이 같은 발상이고 다항식은 다르다. Example 6.3.4 의 x − y 는 xy + x 와 xy + y 가 생성하는 아이디얼에 속하면서 더 줄일 수 없는 다항식이다. 확인 질문 '나머지가 0이 아니면 f가 아이디얼 g₁P + ⋯ + g_sP에 속하지 않는다고 말할 수 있는가?'가 같은 현상을 묻는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 둔다. $\operatorname{lead}$와 $\operatorname{lc}$는 [[leading-exponent|선두 지수와 선두계수]]의 것이고, $\le$는 [[exponent-vectors|지수 벡터]]의 성분별 순서이다. $P$의 영이 아닌 원소의 열 $G = (g_1, \dots, g_s)$와 $f \in P$에 대하여, [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 몫 $q_1, \dots, q_s$와 나머지 $\operatorname{rem}_G(f)$는 다음 절차로 구한다.

1. 각 $g_i$의 선두 지수와 선두계수를 적는다. $h = f$, $q_1 = \cdots = q_s = 0$, $r = 0$에서 시작한다.
2. $h = 0$이면 멈춘다. 이때의 $q_1, \dots, q_s$가 몫이고 $r$이 나머지이다.
3. $h \ne 0$이면 $\delta = \operatorname{lead}(h)$를 구하고, $\operatorname{lead}(g_i) \le \delta$인 $i$가 있는지 본다.
   - (지우기) 있으면 그런 $i$ 가운데 가장 작은 것을 잡고 $t = \operatorname{lc}(h)\operatorname{lc}(g_i)^{-1}X^{\delta - \operatorname{lead}(g_i)}$로 둔다. $q_i$를 $q_i + t$로, $h$를 $h - t g_i$로 바꾼다.
   - (옮기기) 없으면 $r$을 $r + \operatorname{lc}(h)X^\delta$로, $h$를 $h - \operatorname{lc}(h)X^\delta$로 바꾼다.
4. 2로 돌아간다.

어떤 $f$에서 시작해도 이 절차는 유한 번 만에 멈춘다. 멈춘 뒤에는 $q_1 g_1 + \cdots + q_s g_s + r$을 전개해 $f$와 같은지 확인할 수 있다.
:::

:::english
Let $F$ be a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables, and fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$. Here $\operatorname{lead}$ and $\operatorname{lc}$ are the leading exponent and the leading coefficient, and $\le$ is the componentwise order on exponent vectors. Given a sequence $G = (g_1, \dots, g_s)$ of nonzero elements of $P$ and $f \in P$, the quotients $q_1, \dots, q_s$ and the remainder $\operatorname{rem}_G(f)$ of the division by several polynomials are found by the following procedure.

1. Write down the leading exponent and the leading coefficient of each $g_i$. Start with $h = f$, $q_1 = \cdots = q_s = 0$ and $r = 0$.
2. If $h = 0$, stop. The current $q_1, \dots, q_s$ are the quotients and $r$ is the remainder.
3. If $h \ne 0$, find $\delta = \operatorname{lead}(h)$ and check whether there is an $i$ with $\operatorname{lead}(g_i) \le \delta$.
   - (Cancel) If there is, take the smallest such $i$ and put $t = \operatorname{lc}(h)\operatorname{lc}(g_i)^{-1}X^{\delta - \operatorname{lead}(g_i)}$. Replace $q_i$ by $q_i + t$ and $h$ by $h - t g_i$.
   - (Move) If there is none, replace $r$ by $r + \operatorname{lc}(h)X^\delta$ and $h$ by $h - \operatorname{lc}(h)X^\delta$.
4. Go back to step 2.

For every starting $f$ this procedure stops after finitely many steps. After it stops, one can check the result by expanding $q_1 g_1 + \cdots + q_s g_s + r$ and comparing it with $f$.
:::

## 직관

한 변수의 다항식을 세로로 나눌 때와 같은 일을 합니다. 지금 남아 있는 다항식 $h$의 가장 높은 항만 보고, 지울 수 있으면 지우고 지울 수 없으면 나머지 칸으로 옮깁니다. 어느 쪽이든 가장 높은 항이 사라지고 더 낮은 항만 새로 생기므로 $h$는 점점 작아집니다.

규칙이 하나 더 있습니다. 지울 수 있는 $g_i$가 여럿이면 번호가 가장 작은 것을 씁니다. 이 규칙이 있어야 누가 계산해도 같은 몫과 나머지가 나옵니다.

## 왜 올바른가

3의 두 경우는 각각 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 (6)의 (i)과 (ii)입니다. $\operatorname{lead}(g_i) \le \delta$인 가장 작은 $i$를 잡는다는 것은 $\delta \in \Delta_i$인 $i$를 잡는다는 뜻이고, 그런 $i$가 없다는 것은 $\delta \in \Delta_0$이라는 뜻입니다. (6)에 의하면 $h$를 바꾸기 전과 뒤에, 지금까지 적은 $q_i$에 $h$의 $i$번째 몫을 더한 것은 변하지 않습니다. 지금까지 적은 $r$에 $\operatorname{rem}_G(h)$를 더한 것도 변하지 않습니다. 처음에는 이것이 $f$의 몫과 나머지입니다. 멈출 때는 $h = 0$이고 $0$의 몫과 나머지는 모두 $0$이므로, 적혀 있는 $q_1, \dots, q_s$와 $r$이 $f$의 몫과 나머지입니다.

유한 번 만에 멈춘다는 것은 $\operatorname{lead}(h)$에 대한 [[transfinite-induction|초한 귀납법]]의 (1)로 보입니다. [[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서]]이므로 쓸 수 있습니다. 선두 지수가 $\delta$보다 작은 다항식에서 시작한 계산이 모두 유한 번 만에 멈춘다고 합시다. $\operatorname{lead}(h) = \delta$이면 한 단계 뒤의 다항식은 $0$이거나 선두 지수가 $\delta$보다 작습니다. $0$이면 바로 멈추고, 아니면 가정에 의해 유한 번 뒤에 멈춥니다. 따라서 $h$에서 시작한 계산도 유한 번 만에 멈춥니다. $q_i$와 $r$에 적힌 것은 3에서 무엇을 할지에 영향을 주지 않으므로 $h$만 보면 됩니다.

## 예시와 반례

:::example[차례를 바꾸면 나머지가 달라지는 나눗셈]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|차수 사전식 순서]]를 주고 $f = X^2Y + X$, $g_1 = XY - 1$, $g_2 = X^2 + Y$라 합시다. 선두 지수는 차례로 $(2, 1)$, $(1, 1)$, $(2, 0)$입니다.

열 $(g_1, g_2)$로 나눕니다.

- $h = X^2Y + X$. 선두항 $X^2Y$는 $g_1$과 $g_2$ 둘 다로 지울 수 있으므로 $g_1$을 씁니다. $t = X$이고 $h - Xg_1 = 2X$입니다.
- $h = 2X$. $(1, 0)$은 어느 선두 지수의 위에도 있지 않으므로 $2X$를 나머지로 옮깁니다. $h = 0$이고 멈춥니다.

몫은 $X$, $0$이고 나머지는 $2X$입니다.

열 $(g_2, g_1)$로 나눕니다.

- $h = X^2Y + X$. 이번에는 $g_2$를 먼저 씁니다. $t = Y$이고 $h - Yg_2 = -Y^2 + X$입니다.
- $h = -Y^2 + X$. 선두 지수는 $(0, 2)$이고 지울 수 없으므로 $-Y^2$을 나머지로 옮깁니다.
- $h = X$. 지울 수 없으므로 $X$를 나머지로 옮깁니다. $h = 0$이고 멈춥니다.

몫은 $Y$($g_2$의 몫)와 $0$이고 나머지는 $X - Y^2$입니다. 두 나머지는 모두 $f$에서 [[ideal-generated-by-finitely-many-elements|아이디얼]] $g_1P + g_2P$의 원소를 뺀 것이므로, 그 차 $2X - (X - Y^2) = X + Y^2$도 이 아이디얼에 속합니다. 실제로 $X + Y^2 = Yg_2 - Xg_1$입니다. 그런데 $X + Y^2$은 어느 차례로 나누어도 나머지가 자기 자신입니다.
:::

:::example[세 번 지우고 세 번 옮기는 나눗셈]
같은 순서에서 $f = X^3Y^2 + XY^3 + Y$를 열 $(X^2Y - Y,\ XY^2 - X)$로 나눕니다. 선두 지수는 $(2, 1)$과 $(1, 2)$입니다.

1. $h = X^3Y^2 + XY^3 + Y$. 첫째로 지웁니다. $t = XY$이고 $h$는 $XY^3 + XY^2 + Y$가 됩니다.
2. $XY^3$은 둘째로만 지울 수 있습니다. $t = Y$이고 $h$는 $XY^2 + XY + Y$가 됩니다.
3. $XY^2$을 둘째로 지웁니다. $t = 1$이고 $h$는 $XY + X + Y$가 됩니다.
4. 남은 세 항 $XY$, $X$, $Y$는 지울 수 없으므로 차례로 나머지로 옮깁니다.

몫은 $XY$와 $Y + 1$이고 나머지는 $XY + X + Y$입니다. 검산하면
$$
\begin{aligned}
&XY(X^2Y - Y) \\
&\quad + (Y + 1)(XY^2 - X) \\
&\quad + XY + X + Y \\
&= X^3Y^2 + XY^3 + Y
\end{aligned}
$$
입니다.
:::

:::counterexample[선두항이 지워지지 않는다고 멈춘 계산]
앞의 첫 예의 순서와 열 $(XY - 1,\ X^2 + Y)$에서 $f = Y^3 + XY$를 나눈다고 합시다. 선두항 $Y^3$은 지울 수 없습니다. 여기서 멈추고 $Y^3 + XY$를 나머지라고 적으면 틀립니다. 아래에 있는 $XY$는 $g_1$로 지울 수 있습니다. $Y^3$을 나머지로 옮기고 계속하면 $h = XY$에서 $t = 1$, $h = 1$이 되고, $1$을 나머지로 옮겨 끝납니다. 나머지는 $Y^3 + 1$입니다.
:::

## 확인 질문

:::check[나머지가 $0$이 아니면 $f$가 아이디얼 $g_1P + \cdots + g_sP$에 속하지 않는다고 말할 수 있는가?]
말할 수 없습니다. 첫 예의 $X + Y^2 = Yg_2 - Xg_1$은 아이디얼 $g_1P + g_2P$에 속하지만 나머지는 자기 자신이고 $0$이 아닙니다. 거꾸로 나머지가 $0$이면 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 (5)의 (ii)에 의해 $f$는 이 아이디얼에 속합니다.
:::

:::check[차수 사전식 순서에서 $X^2 + XY$를 열 $(X, Y)$로 나눈 몫과 나머지는? 열 $(Y, X)$로 나누면?]
열 $(X, Y)$에서는 $X^2$과 $XY$를 모두 $X$로 지우므로 몫은 $X + Y$, $0$이고 나머지는 $0$입니다. 열 $(Y, X)$에서는 $X^2$을 $X$로, $XY$를 $Y$로 지웁니다. $Y$의 몫은 $X$, $X$의 몫은 $X$이고 나머지는 $0$입니다.
:::
