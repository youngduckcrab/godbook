---
title: 도함수로 정의한 접공간
title_en: "Tangent Spaces via Derivations"
aliases: ["한 점에서의 도함수", "점 도함수", "추상 다양체의 접공간", "좌표 접벡터", "derivation at a point", "tangent space of an abstract manifold"]
kind: definition
field: differential-geometry
msc: ["58A05", "53A45"]
level: grad
summary: "매끄러운 함수에 수를 주는 선형사상 가운데 곱의 미분법을 따르는 것을 접벡터로 정의한다. 접벡터가 점 가까이에서의 함수의 값에만 달려 있다는 것, 차트의 편미분이 접공간의 기저라는 것, 차트마다 벡터를 주는 옛 정의와 같다는 것을 증명한다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, smooth-division-lemma, partial-derivative, jacobian-matrix, chain-rule-for-total-derivative, total-derivative, basis, dimension, linear-map, isomorphism, vector-space, finite-sum-of-vectors, finite-sum-of-reals]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Germs and derivations, 2-tangentbdl.tex:77–481"
    checked: original
    note: "출처는 점 근방의 함수의 싹 위의 도함수로 접벡터를 정의한다(166–181행). 이 항목은 M 전체에서 매끄러운 함수 위의 도함수를 쓰고, 둘이 같다는 것은 (2)가 말한다. 출처에서는 223–272행의 명제가 이에 해당한다. 상수에서 0 이라는 것은 187–201행, 차원은 317–323행, 편미분이 기저라는 것은 361–400행, 좌표 바꾸기는 402–420행이다. (5)는 465행부터의 연습문제에 있는 차트와 벡터의 쌍의 동치류를, 차트에 벡터를 주는 함수로 바꾸어 쓴 것이다. 예시 '유클리드 공간의 열린집합'은 130–162행의 예에 있고, 예시 '좌표 접벡터는 좌표 하나로 정해지지 않는다'는 440–454행의 연습문제와 같은 발상이다. 최댓값에 관한 확인 질문은 3-submanifolds.tex:449–457 의 연습문제와 같은 사실이다."
  - ref: chua-differential-geometry
    loc: "Smooth functions and derivatives, dg.tex:368–517; Bump functions and partitions of unity, dg.tex:553–638"
    checked: original
    note: "출처는 열린집합 U 위의 함수의 도함수로 정의하고 U 에 따르지 않는다는 것을 범프 함수로 보인다고 예고한다(375–387행). 그 보조정리는 629–638행이다. 기저의 증명(403–433행)은 테일러 정리의 이차항을 쓰고, 이 항목은 일차항을 한 번 나누는 보조정리를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
다양체와 차트는 [[abstract-smooth-manifold|매끄러운 다양체]]의 것이고, $C^\infty(M)$은 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 것이다. $M$은 $m$차원 다양체이고 $p \in M$이다.

**접공간.** 선형사상 $v : C^\infty(M) \to \mathbb{R}$가 모든 $f, g \in C^\infty(M)$에서
$$
v(fg) = f(p)\,v(g) + g(p)\,v(f)
$$
를 만족할 때 $v$를 **$p$에서의 도함수**(derivation at $p$)라 한다. 그 전체의 집합을 $T_pM$으로 쓰고 $M$의 $p$에서의 **접공간**(tangent space)이라 하며, 그 원소를 $p$에서의 **접벡터**라 한다. $T_pM$은 값마다 더하고 실수배하는 연산으로 실벡터공간이다.

**좌표 접벡터.** $m \ge 1$이고 $(U, x)$가 $p \in U$인 차트일 때, $x$의 $i$번째 성분 함수를 $x_i : U \to \mathbb{R}$로 쓰고 $f \in C^\infty(M)$에 대하여
$$
\begin{aligned}
&\frac{\partial}{\partial x_i}\Big|_p (f) \\
&\quad = \partial_i\bigl(f \circ x^{-1}\bigr)(x(p))
\end{aligned}
$$
로 둔다. 오른쪽은 $x(U)$ 위의 함수의 [[partial-derivative|편도함수]]이다.

다음이 성립한다.

1. (국소성) $v \in T_pM$이라 하자. $f$가 상수함수이면 $v(f) = 0$이다. $f, g \in C^\infty(M)$이 $p$를 품는 어떤 열린집합 위에서 같으면 $v(f) = v(g)$이다.
2. (열린 부분집합) $O \subseteq M$이 $p$를 품는 열린집합이면, $v \in T_pO$를 $f$에서의 값이 $v(f|_O)$인 접벡터로 보내는 사상 $T_pO \to T_pM$은 동형사상이다. 이것으로 두 공간을 같은 것으로 보고, $v \in T_pM$과 $g \in C^\infty(O)$에 대하여 $v(g)$라 쓴다. 이 값은 $p$ 가까이에서 $g$와 같은 아무 $f \in C^\infty(M)$에서의 $v(f)$이다.
3. (기저) $m \ge 1$이고 $(U, x)$가 $p \in U$인 차트이면 $\frac{\partial}{\partial x_1}\big|_p, \dots, \frac{\partial}{\partial x_m}\big|_p$는 $T_pM$의 [[basis|기저]]이고, 모든 $v \in T_pM$에서
   $$
   v = \sum_{i=1}^{m} v(x_i)\,\frac{\partial}{\partial x_i}\Big|_p
   $$
   이다. 따라서 $\dim T_pM = m$이고, $m = 0$일 때도 $T_pM = \{0\}$이므로 그렇다. 열 $(v(x_1), \dots, v(x_m)) \in \mathbb{R}^m$을 $x$에 관한 $v$의 **성분**이라 하고 $v^x$로 쓴다($m = 0$이면 $v^x = 0$).
4. (좌표 바꾸기) $(U, x)$와 $(V, y)$가 $p$를 품는 차트이고 $\varphi = y \circ x^{-1}$이면 $v^y = D\varphi(x(p))\,v^x$이다. 곧
   $$
   \begin{aligned}
   &\frac{\partial}{\partial x_j}\Big|_p \\
   &\quad = \sum_{i=1}^{m} \frac{\partial y_i}{\partial x_j}(p)\,\frac{\partial}{\partial y_i}\Big|_p
   \end{aligned}
   $$
   이고, 여기서 $\frac{\partial y_i}{\partial x_j}(p)$는 $\frac{\partial}{\partial x_j}\big|_p(y_i) = \partial_j\varphi_i(x(p))$이다.
5. (차트마다의 벡터) $p$를 품는 $M$의 모든 차트 $(U, x)$에 $a_x \in \mathbb{R}^m$을 주는 함수 $a$ 가운데, $p$를 품는 모든 차트 $x$, $y$에서 $a_y = D(y \circ x^{-1})(x(p))\,a_x$인 것 전체의 집합을 $\mathcal{V}_p$라 하자. $v$를, 차트 $x$에 $v^x$를 주는 함수로 보내는 $T_pM \to \mathcal{V}_p$는 전단사이다. 또 $p$를 품는 차트 $x$ 하나를 정하면, $v$를 $v^x$로 보내는 $T_pM \to \mathbb{R}^m$은 동형사상이다.
:::

:::english
Let $M$ be a smooth $m$-manifold and $p \in M$. A linear map $v : C^\infty(M) \to \mathbb{R}$ with $v(fg) = f(p)v(g) + g(p)v(f)$ is a **derivation at $p$**. The real vector space $T_pM$ of all of them is the **tangent space** at $p$. For a chart $(U, x)$ around $p$ put $\frac{\partial}{\partial x_i}|_p(f) = \partial_i(f \circ x^{-1})(x(p))$.

1. (Locality) A derivation at $p$ kills constants and gives equal values on functions that agree near $p$.
2. (Open subsets) For open $O \ni p$, restriction of functions induces an isomorphism $T_pO \to T_pM$; we identify the two, so $v(g)$ makes sense for $g \in C^\infty(O)$.
3. (Basis) The $\frac{\partial}{\partial x_i}|_p$ form a basis of $T_pM$ and $v = \sum_i v(x_i)\frac{\partial}{\partial x_i}|_p$. Hence $\dim T_pM = m$, also for $m = 0$. The vector $v^x = (v(x_1), \dots, v(x_m))$ consists of the **components** of $v$ with respect to $x$.
4. (Change of coordinates) If $\varphi = y \circ x^{-1}$ then $v^y = D\varphi(x(p))v^x$.
5. (Vectors attached to charts) Sending $v$ to the function $x \to v^x$ is a bijection from $T_pM$ onto the set of functions $a$ assigning to each chart around $p$ a vector in $\mathbb{R}^m$ with $a_y = D(y \circ x^{-1})(x(p))a_x$. For one fixed chart, $v \to v^x$ is an isomorphism $T_pM \to \mathbb{R}^m$.
:::

## 직관

$\mathbb{R}^N$ 안의 다양체에서 접벡터는 [[tangent-space-of-a-manifold|곡선의 속도]]였고, 속도는 $\mathbb{R}^N$의 벡터였습니다. 둘레의 공간이 없으면 속도가 살 곳이 없습니다. 대신 속도가 하는 일에 눈을 돌립니다. 방향 $v$가 정해지면 함수 $f$마다 그 방향으로 얼마나 빨리 변하는지가 정해집니다. 이 정의는 벡터를 그 일로 바꾸어 놓습니다. 접벡터란 함수를 받아 변화율을 내놓는 것이고, 변화율다운 것임을 보장하는 조건은 선형이라는 것과 곱의 미분법 둘뿐입니다.

이 조건이 벡터를 너무 많이 허락하지 않는다는 것이 (3)입니다. 함수에서 일차항을 떼어 내면 나머지는 $p$에서 $0$인 함수 둘의 곱이 되고, 곱의 미분법은 그런 곱에 $0$을 줍니다. 그래서 일차항의 계수 $m$개만 남습니다. 물리학에서 흔히 쓰는 정의, 곧 좌표를 바꿀 때 정해진 규칙으로 바뀌는 수의 묶음이라는 정의는 (5)입니다.

## 증명

:::idea
곱의 미분법에 $1 = 1 \cdot 1$과 범프 함수를 넣으면 (1)이 나온다. (3)은 공 위에서 $f = f(p) + \sum_i (x_i - x_i(p))g_i$로 쓰고 $v$를 적용한 것이다.
:::

:::hint
$f$가 $p$의 근방 $O$에서 $0$이면, $b(p) = 1$이고 받침이 $O$에 드는 범프 함수 $b$에 대하여 $bf$는 어떤 함수인가?
:::

:::proof
**(1).** $v(1) = v(1 \cdot 1) = 2v(1)$이므로 $v(1) = 0$이고, 선형이므로 상수 $c$에서 $v(c) = cv(1) = 0$이다. $f$와 $g$가 $p$를 품는 열린집합 $O$에서 같다고 하자. $h = f - g$는 $O$에서 $0$이다. [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (6)에 의해 $b(p) = 1$이고 $\operatorname{supp} b \subseteq O$인 $b \in C^\infty(M)$이 있다. $bh = 0$이므로
$$
\begin{aligned}
0 = v(bh) &= b(p)v(h) + h(p)v(b) \\
&= v(h)
\end{aligned}
$$
이다.

**(2).** 진술의 사상을 $r$이라 하자. $r(v)$가 도함수이고 $r$이 선형이라는 것은 제한이 합과 곱을 지킨다는 데서 나온다. $g \in C^\infty(O)$이면 같은 항목의 (7)의 (ii)에 의해 $p$의 근방에서 $g$와 같은 $\tilde g \in C^\infty(M)$이 있다. $r(v) = 0$이면 (1)을 $O$에 써서 $v(g) = v(\tilde g|_O) = 0$이므로 $r$은 단사이다. $w \in T_pM$이 주어지면 $v(g) = w(\tilde g)$로 둔다. (1)에 의해 이 값은 $\tilde g$의 선택에 따르지 않는다. $g$, $h$에 대한 $\tilde g$, $\tilde h$의 합과 곱은 $g + h$와 $gh$에 쓸 수 있는 함수이므로 $v \in T_pO$이고, $f \in C^\infty(M)$에서 $f|_O$에는 $f$를 쓸 수 있으므로 $r(v) = w$이다.

**(3).** $m = 0$이면 $\{p\}$는 열린집합이고 모든 함수는 $p$의 근방에서 상수이므로 (1)에 의해 $T_pM = \{0\}$이다. $m \ge 1$이라 하자. $\frac{\partial}{\partial x_i}\big|_p$가 도함수라는 것은 편도함수의 곱의 미분법이다. $a = x(p)$라 하고 $B = B(a, r) \subseteq x(U)$를 잡는다. $f \in C^\infty(M)$이면 [[smooth-division-lemma|매끄러운 함수의 나눗셈]]의 (2)에 의해 $B$에서 매끄러운 $g_i$가 있어
$$
\begin{aligned}
&(f \circ x^{-1})(u) \\
&\quad = f(p) + \sum_{i=1}^{m} (u_i - a_i)\,g_i(u)
\end{aligned}
$$
이고 $g_i(a) = \partial_i(f \circ x^{-1})(a) = \frac{\partial}{\partial x_i}\big|_p(f)$이다. 열린집합 $x^{-1}(B)$ 위의 함수의 등식 $f = f(p) + \sum_i (x_i - a_i)(g_i \circ x)$에 (2)의 뜻으로 $v$를 적용하면, $x_i - a_i$는 $p$에서 $0$이고 상수에서 $v$는 $0$이므로
$$
\begin{aligned}
v(f) &= \sum_{i=1}^{m} v(x_i)\,g_i(a) \\
&= \sum_{i=1}^{m} v(x_i)\,\frac{\partial}{\partial x_i}\Big|_p(f)
\end{aligned}
$$
이다. 그래서 좌표 접벡터들은 $T_pM$을 생성한다. $\frac{\partial}{\partial x_i}\big|_p(x_j)$는 $i = j$이면 $1$, 아니면 $0$이므로 이들은 일차독립이다.

**(4).** (3)을 $y$에 쓰면 $v^y$의 $i$번째 성분은 $v(y_i)$이고, (3)을 $x$에 쓰면
$$
v(y_i) = \sum_{j=1}^{m} v(x_j)\,\frac{\partial}{\partial x_j}\Big|_p(y_i)
$$
이다. $y_i \circ x^{-1} = \varphi_i$이므로 $\frac{\partial}{\partial x_j}\big|_p(y_i) = \partial_j\varphi_i(x(p))$이고, 이것은 $D\varphi(x(p))$의 [[jacobian-matrix|야코비 행렬]]의 $(i, j)$ 성분이다. $v$로 $\frac{\partial}{\partial x_j}\big|_p$를 쓴 것이 둘째 식이다. $m = 0$이면 모두 $0$이다.

**(5).** $v$의 상은 (4)에 의해 $\mathcal{V}_p$에 든다. (3)에 의해 $v$는 $v^x$로 정해지므로 단사이고, 차트 하나에서 $v \to v^x$는 기저에 관한 좌표를 주는 동형사상이다. $a \in \mathcal{V}_p$이면 차트 $x$ 하나를 골라 $v^x = a_x$인 $v$를 잡는다. 다른 차트 $y$에서 $v^y = D(y \circ x^{-1})(x(p))a_x = a_y$이므로 $v$의 상은 $a$이다.
:::

## 예시와 반례

:::example[유클리드 공간의 열린집합]
$O \subseteq \mathbb{R}^m$이 열린집합이고 $m \ge 1$이면 항등사상을 차트로 씁니다. $a \in \mathbb{R}^m$에 대응하는 접벡터는 $f$를 $Df(p)a$로 보내는 도함수, 곧 $a$ 방향의 방향 미분계수입니다. 이 대응으로 $T_pO$를 $\mathbb{R}^m$과 같은 것으로 봅니다. $\mathbb{R}$의 열린구간에서는 $f$를 $f'(t)$로 보내는 도함수 $\frac{d}{dt}\big|_t$가 $1$에 대응하고, $T_t\mathbb{R}$를 $\mathbb{R}$와 같은 것으로 봅니다.
:::

:::example[좌표 접벡터는 좌표 하나로 정해지지 않는다]
$\mathbb{R}^2$에서 $x = (x_1, x_2)$를 항등사상, $y(x) = (x_1, x_1 + x_2)$라 합시다. $y_1 = x_1$이지만
$$
\begin{aligned}
\frac{\partial}{\partial x_1}\Big|_p &= \frac{\partial}{\partial y_1}\Big|_p + \frac{\partial}{\partial y_2}\Big|_p
\end{aligned}
$$
이므로 첫째 좌표 접벡터는 서로 다릅니다. $\frac{\partial}{\partial y_1}$은 $y_2$를 그대로 두고 움직이는 방향이고, 그 방향은 나머지 좌표를 무엇으로 잡았는지에 달려 있습니다.
:::

:::counterexample[곱의 미분법이 없으면]
$C^\infty(\mathbb{R})$에서 $f$를 $f''(0)$으로 보내는 사상은 선형이지만 $0$에서의 도함수가 아닙니다. $f(t) = g(t) = t$이면 $(fg)''(0) = 2$인데 $f(0)g''(0) + g(0)f''(0) = 0$입니다. $f$를 $f(0)$으로 보내는 사상도 상수 $1$에서 $1$이므로 도함수가 아닙니다.
:::

## 확인 질문

:::check[$f \in C^\infty(M)$이 $p$에서 최댓값을 가지면 모든 $v \in T_pM$에서 $v(f)$는 얼마인가?]
$0$입니다. 차트로 읽은 $f \circ x^{-1}$이 $x(p)$에서 최댓값을 가지므로 편미분계수가 모두 $0$이고, (3)의 식에서 $v(f) = \sum_i v(x_i)\frac{\partial}{\partial x_i}\big|_p(f) = 0$입니다. $m = 0$이면 $v = 0$입니다.
:::

:::check[$f(p) = g(p) = 0$이면 $v(fg)$는 얼마인가? (3)의 증명에서 이 사실이 어디에 쓰이는가?]
$f(p)v(g) + g(p)v(f) = 0$입니다. $(x_i - a_i)(g_i \circ x)$에서 $g_i \circ x$를 $g_i(a)$와 나머지로 나누면 나머지와의 곱은 $p$에서 $0$인 두 함수의 곱이어서 $v$가 $0$을 줍니다. 그래서 $v(x_i)g_i(a)$만 남습니다.
:::
