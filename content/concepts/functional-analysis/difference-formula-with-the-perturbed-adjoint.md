---
title: 섭동된 수반 상태로 적은 차
title_en: A Difference Formula with the Perturbed Adjoint State
aliases: [섭동된 수반 상태, 섭동된 수반법, 암스튀츠의 방법, perturbed adjoint state, perturbed adjoint method, exact difference formula]
kind: theorem
field: functional-analysis
msc: ["47A07", "49K40"]
level: undergrad
summary: "두 약한 문제의 해에서 범함수의 값의 차를, 한쪽의 수반 상태를 써서 오차 없이 적는다. 처음 문제의 해와 바뀐 문제의 수반 상태를 함께 쓰면 나머지 항이 없고, 둘 다 처음 것으로 쓰면 나머지가 생긴다. 범함수가 이차이면 해의 차에 관한 항이 하나 더 붙는다."
requires: [hilbert-space, lax-milgram-theorem, space-of-bounded-operators, differentiable-family-of-weak-problems, adjoint-state, lp-space-on-a-set]
proof: full
sources:
  - ref: baumann-sturm-higher-order-topological-derivatives
    loc: "2.1 Abstract setting, 식 (2.1)–(2.2); 2.2 Amstutz' method, Proposition 2.1, 식 (2.3)–(2.5) (p.5), 식 (2.6)–(2.8) (p.6), Proposition 2.2 와 증명 (p.6); 2.4 Delfour's method 의 식 (2.42) (p.10)"
    checked: original
    note: "출처는 매개변수 ε 에 따라 바뀌는 문제에서 (aε − a₀)(u₀, pε) 와 (fε − f₀)(pε) 의 전개를 가정하고 범함수의 값의 전개를 결론으로 얻는다. 이 항목의 (1)은 그 계산을 두 문제 사이의 등식으로 적은 것이다. 출처의 수반 상태는 식 (2.5)의 오른쪽에 음의 부호가 있어 이 항목의 수반 상태와 부호가 반대이고, 그래서 식 (2.8)에서 두 항의 부호도 반대이다. 이차 범함수의 (4)에서 해의 차에 관한 항은 출처의 식 (2.6)의 나머지에 해당한다. 출처의 증명은 라그랑지언의 차로 적는다. 식 (2.42)는 섭동되지 않은 수반 상태 p₀ 을 넣어 차를 나누어 적은 것으로, 처음 수반 상태를 쓰는 (3)과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 실수 위의 [[hilbert-space|힐베르트 공간]]이다. 쌍선형 형식과 약한 문제의 해는 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]], 유계와 강압적은 [[lax-milgram-theorem|랙스–밀그램 정리]], 수반 상태는 [[adjoint-state|수반 상태]]의 것이고, $\mathscr{L}(H, \mathbb{R})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다.

$a_0$, $a_1$은 $H$ 위의 유계인 쌍선형 형식이고 $\ell_0, \ell_1 \in \mathscr{L}(H, \mathbb{R})$이다. $u_0, u_1 \in H$가 모든 $v \in H$에서
$$
\begin{aligned}
a_0(u_0, v) &= \ell_0(v), \\
a_1(u_1, v) &= \ell_1(v)
\end{aligned}
$$
를 만족한다고 하자. $a_0$과 $a_1$이 강압적이면 이런 $u_0$, $u_1$과 아래의 $q_0$, $q_1$은 모두 있고 하나씩이다. 아래의 등식에는 강압적이라는 가정이 필요 없고, 적힌 방정식을 만족하는 벡터이면 된다. $(a_1 - a_0)(v, w)$는 $a_1(v, w) - a_0(v, w)$를 뜻한다.

1. (섭동된 수반 상태) $J \in \mathscr{L}(H, \mathbb{R})$이고 $q_1 \in H$가 모든 $v \in H$에서 $a_1(v, q_1) = J(v)$를 만족하면
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_1) \\
   &\qquad - (a_1 - a_0)(u_0, q_1)
   \end{aligned}
   $$
   이다.
2. (섭동된 상태) $J \in \mathscr{L}(H, \mathbb{R})$이고 $q_0 \in H$가 모든 $v \in H$에서 $a_0(v, q_0) = J(v)$를 만족하면
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_0) \\
   &\qquad - (a_1 - a_0)(u_1, q_0)
   \end{aligned}
   $$
   이다.
3. (둘 다 섭동되지 않은 것으로 바꿀 때의 나머지) (2)의 $q_0$에 대하여
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_0) \\
   &\qquad - (a_1 - a_0)(u_0, q_0) \\
   &\qquad - (a_1 - a_0)(u_1 - u_0, q_0)
   \end{aligned}
   $$
   이다. 실수 $\delta \ge 0$이 모든 $v, w \in H$에서 $|(a_1 - a_0)(v, w)| \le \delta\, \lVert v \rVert\, \lVert w \rVert$를 만족하면 마지막 항의 절댓값은 $\delta\, \lVert u_1 - u_0 \rVert\, \lVert q_0 \rVert$ 이하이다.
4. (이차 범함수) $b$가 $H$ 위의 유계이고 대칭인 쌍선형 형식, 곧 모든 $v, w \in H$에서 $b(v, w) = b(w, v)$인 형식이고, $m \in \mathscr{L}(H, \mathbb{R})$, $d \in \mathbb{R}$이며
   $$
   J(v) = \tfrac{1}{2}\, b(v, v) + m(v) + d
   $$
   라 하자. $q_1 \in H$가 모든 $v \in H$에서
   $$
   a_1(v, q_1) = b(u_0, v) + m(v)
   $$
   를 만족하면
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_1) \\
   &\qquad - (a_1 - a_0)(u_0, q_1) \\
   &\qquad + \tfrac{1}{2}\, b(u_1 - u_0, u_1 - u_0)
   \end{aligned}
   $$
   이다.
5. (컴플라이언스) $\ell_0 = \ell_1 = \ell$이고 $a_1$이 대칭이면
   $$
   \begin{aligned}
   &\ell(u_1) - \ell(u_0) \\
   &\quad = -(a_1 - a_0)(u_0, u_1)
   \end{aligned}
   $$
   이다. $a_0$은 대칭이 아니어도 된다.
:::

:::english
Let $H$ be a Hilbert space over the reals. Bilinear forms and solutions of weak problems are as in the entry on weak problems with a parameter, boundedness and coercivity as in the Lax–Milgram theorem, adjoint states as in the entry on the adjoint state, and $\mathscr{L}(H, \mathbb{R})$ as in the entry on spaces of bounded operators.

Let $a_0$, $a_1$ be bounded bilinear forms on $H$ and $\ell_0, \ell_1 \in \mathscr{L}(H, \mathbb{R})$. Suppose that $u_0, u_1 \in H$ satisfy, for all $v \in H$,
$$
\begin{aligned}
a_0(u_0, v) &= \ell_0(v), \\
a_1(u_1, v) &= \ell_1(v).
\end{aligned}
$$
If $a_0$ and $a_1$ are coercive, then such $u_0$, $u_1$ and the vectors $q_0$, $q_1$ below all exist, one of each. The identities below do not need coercivity; any vectors satisfying the stated equations will do. We write $(a_1 - a_0)(v, w)$ for $a_1(v, w) - a_0(v, w)$.

1. (Perturbed adjoint state) If $J \in \mathscr{L}(H, \mathbb{R})$ and $q_1 \in H$ satisfies $a_1(v, q_1) = J(v)$ for all $v \in H$, then
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_1) \\
   &\qquad - (a_1 - a_0)(u_0, q_1).
   \end{aligned}
   $$
2. (Perturbed state) If $J \in \mathscr{L}(H, \mathbb{R})$ and $q_0 \in H$ satisfies $a_0(v, q_0) = J(v)$ for all $v \in H$, then
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_0) \\
   &\qquad - (a_1 - a_0)(u_1, q_0).
   \end{aligned}
   $$
3. (The remainder when both are replaced by unperturbed ones) For the $q_0$ of (2),
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_0) \\
   &\qquad - (a_1 - a_0)(u_0, q_0) \\
   &\qquad - (a_1 - a_0)(u_1 - u_0, q_0).
   \end{aligned}
   $$
   If a real number $\delta \ge 0$ satisfies $|(a_1 - a_0)(v, w)| \le \delta\, \lVert v \rVert\, \lVert w \rVert$ for all $v, w \in H$, then the absolute value of the last term is at most $\delta\, \lVert u_1 - u_0 \rVert\, \lVert q_0 \rVert$.
4. (Quadratic functionals) Let $b$ be a bounded symmetric bilinear form on $H$, that is, one with $b(v, w) = b(w, v)$ for all $v, w \in H$, let $m \in \mathscr{L}(H, \mathbb{R})$ and $d \in \mathbb{R}$, and put
   $$
   J(v) = \tfrac{1}{2}\, b(v, v) + m(v) + d.
   $$
   If $q_1 \in H$ satisfies, for all $v \in H$,
   $$
   a_1(v, q_1) = b(u_0, v) + m(v),
   $$
   then
   $$
   \begin{aligned}
   &J(u_1) - J(u_0) \\
   &\quad = (\ell_1 - \ell_0)(q_1) \\
   &\qquad - (a_1 - a_0)(u_0, q_1) \\
   &\qquad + \tfrac{1}{2}\, b(u_1 - u_0, u_1 - u_0).
   \end{aligned}
   $$
5. (Compliance) If $\ell_0 = \ell_1 = \ell$ and $a_1$ is symmetric, then
   $$
   \begin{aligned}
   &\ell(u_1) - \ell(u_0) \\
   &\quad = -(a_1 - a_0)(u_0, u_1).
   \end{aligned}
   $$
   The form $a_0$ need not be symmetric.
:::

## 직관

방정식의 계수를 바꾸면 해가 바뀌고, 해를 재는 수 $J(u)$도 바뀝니다. 그 차를 알려면 바뀐 해 $u_1$을 구해 $J$에 넣으면 됩니다. 이 정리는 같은 차를 다른 재료로 적습니다. (1)의 오른쪽에는 처음의 해 $u_0$과 바뀐 문제의 수반 상태 $q_1$만 있고 $u_1$은 없습니다.

두 가게의 가격표로 비유해 봅시다. 산 양과 가격이 함께 바뀌면 낸 돈의 차는 "가격의 변화 곱하기 처음의 양"과 "양의 변화 곱하기 나중의 가격"으로 정확히 나뉩니다. 둘 가운데 하나는 처음 것, 하나는 나중 것을 써야 남는 것이 없고, 둘 다 처음 것을 쓰면 변화끼리의 곱이 남습니다. 여기서도 $u$와 $q$ 가운데 하나만 바뀐 문제의 것이면 등식이 정확하고((1), (2)), 둘 다 처음 것이면 (3)의 마지막 항이 남습니다.

강압적인 $a_0$에서 출발해 형식과 범함수를 조금만 바꾸면 $\delta$와 $\lVert u_1 - u_0 \rVert$가 모두 작으므로 (3)의 마지막 항은 작은 것끼리의 곱이고, 미분을 구할 때는 사라집니다. 그러나 작은 영역에서만 계수가 크게 바뀌는 문제에서는 $\delta$가 작지 않습니다. 그때는 마지막 항을 버릴 수 없을 때가 있고, 아래의 첫째 반례가 그런 예입니다. 이 정리를 등식으로 적어 두는 까닭이 여기에 있습니다.

## 증명

:::idea
$J(u_1 - u_0)$을 수반 방정식으로 $a_1(u_1 - u_0, q_1)$로 바꾸고, $u_1$과 $u_0$의 방정식을 차례로 쓴다.
:::

:::hint
$a_1(u_1, q_1) = \ell_1(q_1)$이다. $a_1(u_0, q_1)$에는 $a_0(u_0, q_1) = \ell_0(q_1)$을 더하고 뺀다.
:::

:::hint
(4)에서는 먼저 $J(u_1) - J(u_0)$을 $u_1 - u_0$의 일차항과 이차항으로 나눈다.
:::

:::proof
$a_0$과 $a_1$이 강압적일 때 $u_0$, $u_1$이 하나씩 있다는 것은 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]]의 (1)이고, $q_0$, $q_1$이 하나씩 있다는 것은 [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)이다. (4)의 오른쪽에서 $v$를 $b(u_0, v) + m(v)$로 보내는 함수는 선형이고, $b$가 상수 $C_b$로 유계이면 그 절댓값이 $(C_b \lVert u_0 \rVert + \lVert m \rVert_{\mathrm{op}}) \lVert v \rVert$ 이하이므로 $\mathscr{L}(H, \mathbb{R})$의 원소이다.

**(1).** $J$는 선형이므로 $q_1$의 방정식에 $v = u_1 - u_0$을 넣고 $u_1$과 $u_0$의 방정식에 $v = q_1$을 넣으면
$$
\begin{aligned}
&J(u_1) - J(u_0) \\
&\quad = a_1(u_1 - u_0, q_1) \\
&\quad = a_1(u_1, q_1) - a_1(u_0, q_1) \\
&\quad = \ell_1(q_1) - a_0(u_0, q_1) \\
&\qquad - (a_1 - a_0)(u_0, q_1) \\
&\quad = \ell_1(q_1) - \ell_0(q_1) \\
&\qquad - (a_1 - a_0)(u_0, q_1)
\end{aligned}
$$
이다.

**(2).** 첨자 $0$과 $1$을 맞바꾸어 (1)을 쓰면 $J(u_0) - J(u_1) = (\ell_0 - \ell_1)(q_0) - (a_0 - a_1)(u_1, q_0)$이다. 양변에 $-1$을 곱한다.

**(3).** $(a_1 - a_0)(u_1, q_0)$은 $(a_1 - a_0)(u_0, q_0)$과 $(a_1 - a_0)(u_1 - u_0, q_0)$의 합이다. 이것을 (2)에 넣는다. 어림은 $v = u_1 - u_0$, $w = q_0$으로 둔 가정이다.

**(4).** $h = u_1 - u_0$이라 하자. $b$가 대칭이므로 $b(u_0 + h, u_0 + h) = b(u_0, u_0) + 2b(u_0, h) + b(h, h)$이고
$$
\begin{aligned}
&J(u_1) - J(u_0) \\
&\quad = b(u_0, h) + m(h) \\
&\qquad + \tfrac{1}{2}\, b(h, h)
\end{aligned}
$$
이다. $v$를 $b(u_0, v) + m(v)$로 보내는 범함수를 $\tilde{J}$라 하면 $b(u_0, h) + m(h) = \tilde{J}(u_1) - \tilde{J}(u_0)$이고, $q_1$은 모든 $v$에서 $a_1(v, q_1) = \tilde{J}(v)$를 만족한다. 이 차에 (1)을 쓴다.

**(5).** $a_1$이 대칭이므로 모든 $v$에서 $a_1(v, u_1) = a_1(u_1, v) = \ell(v)$이다. 곧 $J = \ell$일 때 $q_1 = u_1$이 (1)의 가정을 만족한다. $\ell_1 - \ell_0 = 0$이므로 (1)이 결론이다.
:::

## 예시와 반례

:::example[수 하나로 된 문제]
$H = \mathbb{R}$이고 $a_0(x, y) = xy$, $a_1(x, y) = 3xy$, $\ell_0(y) = \ell_1(y) = 6y$, $J(v) = v$라 합시다. $u_0 = 6$, $u_1 = 2$이므로 $J(u_1) - J(u_0) = -4$입니다. 수반 상태는 $q_0 = 1$, $q_1 = \frac{1}{3}$이고 $(a_1 - a_0)(x, y) = 2xy$입니다.

- (1)의 오른쪽은 $-2 \cdot 6 \cdot \frac{1}{3} = -4$입니다.
- (2)의 오른쪽은 $-2 \cdot 2 \cdot 1 = -4$입니다.
- (3)의 첫 두 항은 $0 - 2 \cdot 6 \cdot 1 = -12$이고 마지막 항은 $-2 \cdot (-4) \cdot 1 = 8$입니다.
- (5)에서 $\ell(u_1) - \ell(u_0) = 12 - 36 = -24$이고 $-2 \cdot 6 \cdot 2 = -24$입니다.
:::

:::example[이차 범함수]
앞의 예에서 $J(v) = \frac{1}{2}(v - 5)^2$으로 바꾸어 봅시다. $b(v, w) = vw$, $m(v) = -5v$, $d = \frac{25}{2}$입니다. $J(u_0) = \frac{1}{2}$, $J(u_1) = \frac{9}{2}$이므로 차는 $4$입니다. $q_1$의 방정식은 $3vq_1 = 6v - 5v$이므로 $q_1 = \frac{1}{3}$입니다. (4)의 오른쪽은 $-2 \cdot 6 \cdot \frac{1}{3} + \frac{1}{2} \cdot (-4)^2 = -4 + 8 = 4$입니다.
:::

:::counterexample[한 좌표의 계수만 바꾸었을 때의 일차 어림]
$H = \ell^2(\mathbb{N})$([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (6))이고 $k > 0$이 $1$이 아닌 실수라 합시다. $a_0(x, y) = \langle x, y \rangle$로 두고, 자연수 $n$마다 $a_n(x, y) = \langle x, y \rangle + (k - 1)\, x(n)\, y(n)$이라 합시다. $w \in H$를 $w(s) = \frac{1}{s}$로 정하고 $\ell(v) = J(v) = \langle v, w \rangle$라 합시다. (1)–(3)의 첨자 $1$의 자리에 $n$을 씁니다.

$u_0 = q_0 = w$이고, $u_n$은 $n$번째 좌표만 $w(n)/k$로 바뀐 벡터입니다. 따라서
$$
\begin{aligned}
&J(u_n) - J(u_0) \\
&\quad = \Bigl(\frac{1}{k} - 1\Bigr)\, \frac{1}{n^2}
\end{aligned}
$$
이고 $n$이 커지면 $0$으로 갑니다. 그런데 (3)의 마지막 항을 버린 값은 $-(k - 1)\, w(n)^2 = (1 - k)\, \frac{1}{n^2}$입니다. 둘의 비는 모든 $n$에서 $\frac{1}{k}$이므로, 차가 아무리 작아져도 버린 값은 바른 값과 같은 비로 어긋납니다. 이 예에서는 단위벡터 $e_n$에서 $(a_n - a_0)(e_n, e_n) = k - 1$이라 $\delta$가 $|k - 1|$보다 작을 수 없습니다.

(1)은 이때도 정확합니다. $q_n = u_n$이므로 $-(k - 1)\, w(n) \cdot \frac{w(n)}{k} = \frac{1 - k}{k}\, \frac{1}{n^2}$입니다.
:::

:::counterexample[대칭이 아닌 형식의 컴플라이언스]
(5)에서 $a_1$이 대칭이라는 가정을 빼면 등식이 깨질 수 있습니다. $H = \mathbb{R}^2$, $a_0(x, y) = x_1y_1 + x_2y_2$, $a_1(x, y) = a_0(x, y) + x_1y_2 - x_2y_1$, $\ell(y) = y_1$이라 합시다. $u_0 = (1, 0)$이고, $a_1(u_1, y) = y_1$은 $x_1 - x_2 = 1$, $x_1 + x_2 = 0$이므로 $u_1 = (\frac{1}{2}, -\frac{1}{2})$입니다. 왼쪽은 $\frac{1}{2} - 1 = -\frac{1}{2}$입니다. 오른쪽은 $-(1 \cdot (-\frac{1}{2}) - 0 \cdot \frac{1}{2}) = \frac{1}{2}$입니다.
:::

## 확인 질문

:::check[강압적인 $a_0$과 $t > -1$에 대하여 $a_1 = (1 + t)a_0$이고 $\ell_0 = \ell_1$이면 (1)의 오른쪽은 $J(u_0)$의 몇 배인가?]
$-\frac{t}{1 + t}$배입니다. $q_1 = \frac{1}{1 + t} q_0$이고 $(a_1 - a_0)(u_0, q_1) = \frac{t}{1 + t}\, a_0(u_0, q_0)$이며, $q_0$의 방정식에 의해 $a_0(u_0, q_0) = J(u_0)$입니다. 실제로 $u_1 = \frac{1}{1 + t} u_0$이므로 $J(u_1) - J(u_0) = \bigl(\frac{1}{1 + t} - 1\bigr) J(u_0)$입니다.
:::

:::check[강압적인 형식 $a_0$은 그대로 두고 범함수만 $\ell_0$에서 $\ell_1$로 바꾸면 (1), (2), (3)의 오른쪽은 서로 어떻게 다른가?]
다르지 않습니다. $a_1 = a_0$이면 $q_1 = q_0$이고 형식의 차가 들어간 항은 모두 $0$입니다. 세 등식은 모두 $J(u_1) - J(u_0) = (\ell_1 - \ell_0)(q_0)$입니다. 나머지가 생기는 것은 형식이 바뀔 때입니다.
:::
