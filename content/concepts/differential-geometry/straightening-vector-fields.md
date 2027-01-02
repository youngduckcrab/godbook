---
title: 벡터장 곧게 펴기
title_en: "Straightening Vector Fields"
aliases: ["벡터장의 국소 표준형", "교환하는 벡터장의 좌표", "flow box theorem", "canonical form theorem for vector fields", "rectification theorem"]
kind: theorem
field: differential-geometry
msc: ["58A05", "37C10"]
level: grad
summary: "한 점에서 0 이 아닌 벡터장은 그 둘레의 알맞은 차트에서 첫째 좌표 벡터장이 된다는 것을 증명한다. 벡터장 여럿을 한 차트에서 동시에 좌표 벡터장으로 만들 수 있는 것은 일차독립이고 서로의 리 괄호가 0 일 때임을 보인다."
requires: [commuting-flows, flow-on-an-abstract-manifold, vector-field-as-derivation, submanifold-of-an-abstract-manifold, differential-and-curves, tangent-space-as-derivations, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, independent-list-extension]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Normal forms, 4-vectorfields.tex:876–947"
    checked: original
    note: "벡터장 하나의 경우이다. 출처는 벡터장을 상수 벡터장과 이어 붙인 뒤 두 흐름의 합성의 극한으로 켤레를 만든다. 이 항목은 가로지르는 부분다양체의 점에서 흐름을 따라간 시각과 그 점의 좌표를 새 좌표로 쓴다. 934–947행의 예는 회전 벡터장을 그 방법으로 펴서 극좌표를 얻으며, 예시 '극좌표'와 같은 대상이다."
  - ref: chua-differential-geometry
    loc: "Curvature, dg.tex:4079–4120"
    checked: original
    note: "점마다 기저를 이루고 괄호가 모두 0 인 벡터장들이 어떤 차트의 좌표 벡터장이라는 명제이다. 흐름을 차례로 합성한 사상의 역을 좌표로 쓰는 것이 (3)의 증명과 같고, 이 항목은 벡터장의 개수가 차원보다 적은 경우도 함께 다룬다. 괄호가 0 이면 흐름이 교환한다는 것은 연습문제지를 가리키고 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
벡터장, 리 괄호, 좌표 벡터장 $\frac{\partial}{\partial x_i}$는 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이고, 흐름은 [[flow-on-an-abstract-manifold|벡터장의 흐름]], 부분다양체는 [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 것이다. $M$은 $m$차원 다양체이고 $p \in M$이며 $1 \le k \le m$이다.

다음이 성립한다.

1. (하나) $X \in \mathfrak{X}(M)$이고 $X_p \ne 0$이면, $x(p) = 0$이고 $U$에서 $X = \frac{\partial}{\partial x_1}$인 $p$ 둘레의 차트 $(U, x)$가 있다.
2. (여럿) $O$가 $p$의 열린 근방이고 $X_1, \dots, X_k \in \mathfrak{X}(O)$라 하자. 다음 둘은 같다.
   - (i) $(X_1)_p, \dots, (X_k)_p$가 일차독립이고, $p$의 어떤 근방에서 모든 $i$, $j$에 대해 $[X_i, X_j] = 0$이다.
   - (ii) $x(p) = 0$이고 $U$에서 $X_i = \frac{\partial}{\partial x_i}$, $i = 1, \dots, k$인 $p$ 둘레의 차트 $(U, x)$가 있다.
3. (가로지르는 부분다양체에 맞추기) (2)의 (i)이 성립하고, $S$가 $p$를 품는 $M$의 $m - k$차원 부분다양체이며 $(X_1)_p, \dots, (X_k)_p$가 생성하는 부분공간과 $T_pS$의 교집합이 $\{0\}$이라 하자. 그러면 (ii)의 차트를
   $$
   \begin{aligned}
   &S \cap U = \{q \in U : \\
   &\quad x_1(q) = \dots = x_k(q) = 0\}
   \end{aligned}
   $$
   이 되도록 잡을 수 있다.
4. (흐름의 꼴) (ii)의 차트에서 $X_i$의 흐름을 $\theta^i$라 하자. $q \in U$이고 $e_i$가 $\mathbb{R}^m$의 $i$번째 표준기저 벡터이며, $0$과 $t$ 사이의 모든 $r$에서 $x(q) + re_i \in x(U)$이면, $\theta^i_t(q)$는 정의되고 $x(\theta^i_t(q)) = x(q) + te_i$이다.
:::

:::english
Let $M$ be a smooth $m$-manifold, $p \in M$ and $1 \le k \le m$.

1. (One field) If $X_p \ne 0$, there is a chart $(U, x)$ around $p$ with $x(p) = 0$ and $X = \frac{\partial}{\partial x_1}$ on $U$.
2. (Several fields) For smooth fields $X_1, \dots, X_k$ near $p$, there is a chart around $p$ with $X_i = \frac{\partial}{\partial x_i}$ for $i \le k$ exactly when the $(X_i)_p$ are linearly independent and $[X_i, X_j] = 0$ near $p$.
3. (Adapting to a transversal) If moreover $S$ is an $(m-k)$-dimensional submanifold through $p$ with $T_pS$ meeting the span of the $(X_i)_p$ only in $0$, the chart can be chosen with $S \cap U = \{x_1 = \dots = x_k = 0\}$.
4. (Form of the flows) In such a chart the flow of $X_i$ is translation in the $i$-th coordinate, as long as the segment stays in $x(U)$.
:::

## 직관

벡터장이 $0$이 아닌 곳에서는 물이 한 방향으로 나란히 흐릅니다. 물길을 가로지르는 작은 단면 $S$를 놓고, 둘레의 점마다 단면의 어느 점에서 출발해 얼마 뒤에 닿는지를 적습니다. 출발점의 좌표와 걸린 시각을 새 좌표로 쓰면, 흐름을 따라가는 것은 시각 좌표만 늘리는 일이 됩니다. 그래서 $0$이 아닌 점의 둘레에서는 모든 벡터장이 같은 모양이고, 벡터장의 국소적인 차이는 모두 $0$인 점에 몰려 있습니다.

벡터장이 여럿이면 시각도 여럿입니다. 단면에서 출발해 $X_1$을 $t_1$만큼, $X_2$를 $t_2$만큼 따라간 점에 $(t_1, t_2)$를 적는데, 어느 $t_i$를 늘려도 $X_i$의 방향으로 가려면 순서를 바꾸어도 되어야 합니다. 좌표 벡터장끼리는 괄호가 $0$이므로 이 조건은 꼭 필요하기도 합니다.

## 증명

:::idea
$\psi(t, u) = \theta^1_{t_1} \circ \cdots \circ \theta^k_{t_k}(\sigma(u))$의 역함수가 구하는 차트이다. $\sigma$는 $S$의 차트의 역이다.
:::

:::hint
$\psi$의 $(0, 0)$에서의 미분은 무엇인가? $t_i$에 대한 속도는 모든 점에서 무엇인가?
:::

:::proof
**(3).** $M$을 $p$의 작은 열린 근방으로 바꾸어 $X_i$가 $M$에서 정의되고 모든 괄호가 $0$이라 해도 된다. 이때 $S$는 그 근방과의 교집합으로 바꾼다. [[commuting-flows|교환하는 흐름]]의 (4)의 $\Phi : Q \times O_1 \to M$을 $p$에 대해 잡는다. $S$의 차트의 역으로 $0$을 $p$로 보내는 $\sigma : W \to S$를 잡는다. $W$는 $\mathbb{R}^{m-k}$의 $0$을 품는 열린집합이고 $\sigma(W) \subseteq O_1$이라 해도 된다. $k = m$이면 $W = \{0\}$이다.
$\psi : Q \times W \to M$을
$$
\psi(t, u) = \Phi(t, \sigma(u))
$$
로 정하자. 교환하는 흐름의 (4)에 의해 $\psi$의 $t_i$에 대한 속도는 모든 점에서
$$
d\psi(e_i) = (X_i)_{\psi(t,u)}
$$
이다. $\psi(0, u) = \sigma(u)$이므로 $d_{(0,0)}\psi$는 뒤쪽 $m - k$개의 표준기저 벡터를 $T_pS$의 기저로 보낸다. 가정에 의해 $(X_1)_p, \dots, (X_k)_p$와 $T_pS$의 기저를 모은 $m$개의 벡터는 일차독립이므로 $d_{(0,0)}\psi$는 동형사상이다. 사상의 미분과 곡선의 속도의 (4)에 의해 $\psi$는 $(0, 0)$의 어떤 열린 근방 $G$에서 $p$의 열린 근방 $V$ 위로 가는 미분동형이다.

$\sigma(\{u \in W : (0, u) \in G\})$는 $S$에서 열려 있으므로 $V_1 \cap S$ 꼴이고, $V_1$은 $M$의 열린집합이다. $U = V \cap V_1$, $x = (\psi|_G)^{-1}|_U$라 하자. $x(p) = 0$이고, $d\psi(e_i) = X_i$이므로 $U$에서 $X_i = \frac{\partial}{\partial x_i}$이다. $q \in S \cap U$이면 $q = \sigma(u) = \psi(0, u)$이고 $(0, u) \in G$인 $u$가 있으므로 $x(q) = (0, u)$이다. 거꾸로 $q \in U$이고 $x(q) = (0, u)$이면 $q = \sigma(u) \in S$이다.

**(2).** (i)이라 하자. $p$를 $0$으로 보내는 차트 $(V, z)$를 잡는다. $(X_1)_p, \dots, (X_k)_p$에 좌표 접벡터 $\frac{\partial}{\partial z_j}\big|_p$, $j \in A$를 더해 $T_pM$의 기저가 되게 하는 원소가 $m - k$개인 $A \subseteq \{1, \dots, m\}$이 있다. 벡터가 $m$개보다 적으면 생성하는 부분공간에 들지 않는 좌표 접벡터가 있으므로, [[independent-list-extension|일차독립인 열에 벡터 덧붙이기]]의 (1)로 하나씩 덧붙이면 된다. $S = \{q \in V : j \notin A \text{이면 } z_j(q) = 0\}$은 $m - k$차원 부분다양체이고 $T_pS$의 기저는 $\frac{\partial}{\partial z_j}\big|_p$, $j \in A$이므로 (3)을 쓸 수 있다. (ii)이면 좌표 벡터장은 점마다 일차독립이고 도함수로 본 벡터장과 리 괄호의 (3)의 (ii)에 의해 괄호가 $0$이다.

**(1).** $[X, X] = 0$이므로 $k = 1$인 (2)이다.

**(4).** $0$과 $t$ 사이의 $r$에서 $x(q) + re_i \in x(U)$이면 $x(U)$가 열려 있으므로 이것은 $0$과 $t$를 품는 어떤 열린구간에서도 성립한다. 그 구간에서 $r \to x^{-1}(x(q) + re_i)$의 속도는 $\frac{\partial}{\partial x_i} = X_i$이므로 $X_i$의 적분곡선이다. 벡터장의 흐름의 (1)을 쓴다.
:::

## 예시와 반례

:::example[극좌표]
$\mathbb{R}^2$에서 $R = x_1\frac{\partial}{\partial x_2} - x_2\frac{\partial}{\partial x_1}$과 $E = x_1\frac{\partial}{\partial x_1} + x_2\frac{\partial}{\partial x_2}$는 원점이 아닌 모든 점에서 일차독립이고 $[E, R] = 0$입니다. 점 $(1, 0)$의 둘레에서 $(\log r, \varphi)$를 좌표로 쓰면 $E = \frac{\partial}{\partial(\log r)}$, $R = \frac{\partial}{\partial \varphi}$입니다. (3)의 증명에서 $k = m = 2$이고 $\psi(s, t) = (e^s\cos t, e^s\sin t)$인 경우입니다.
:::

:::counterexample[일차독립이지만 동시에 펼 수 없는 벡터장]
$\mathbb{R}^2$에서 $X_1 = \frac{\partial}{\partial x_1}$과 $X_2 = (1 + x_1^2)\frac{\partial}{\partial x_2}$는 모든 점에서 일차독립이지만 $[X_1, X_2] = 2x_1\frac{\partial}{\partial x_2}$입니다. 원점에서 괄호가 $0$이어도 원점의 모든 근방에 괄호가 $0$이 아닌 점이 있으므로, 원점 둘레의 어떤 차트에서도 둘을 함께 좌표 벡터장으로 만들 수 없습니다. 두 벡터장이 점마다 생성하는 부분공간은 $\frac{\partial}{\partial x_1}$, $\frac{\partial}{\partial x_2}$가 생성하는 것과 같습니다. 펼 수 없는 것은 벡터장이지 그 부분공간이 아닙니다.
:::

:::counterexample[벡터장이 $0$인 점]
$\mathbb{R}$에서 $X = t\frac{d}{dt}$와 $Y = 2t\frac{d}{dt}$는 둘 다 $0$에서 $0$입니다. $0$ 둘레의 어떤 차트에서도 $\frac{\partial}{\partial x_1}$이 되지 않고, $0$을 $0$으로 보내는 $0$의 근방의 미분동형으로 하나를 다른 것으로 옮길 수도 없습니다. $h_*X = Y$이면 $th'(t) = 2h(t)$이고, 이것을 $0$에서 미분하면 $h'(0) = 2h'(0)$이 되어 $h'(0) = 0$이기 때문입니다.
:::

## 확인 질문

:::check[$M$이 연결이고 $X \in \mathfrak{X}(M)$이 어디서도 $0$이 아니면, $M$ 전체를 정의역으로 하는 차트에서 $X = \frac{\partial}{\partial x_1}$로 만들 수 있는가?]
일반으로는 없습니다. 원 $\mathbb{S}^1$의 회전하는 벡터장은 $0$이 되지 않지만, $\mathbb{S}^1$은 콤팩트하므로 $\mathbb{R}^1$의 열린집합과 위상동형이 아닙니다. (1)은 점의 둘레에 대한 말입니다.
:::

:::check[(4)에서 선분이 $x(U)$ 안에 있다는 조건을 빼고 두 끝점이 $x(U)$에 있다는 것만 가정하면 어떻게 되는가?]
거짓일 수 있습니다. $M$이 $\mathbb{R}$에서 $0$을 뺀 것이고 $X = \frac{d}{dt}$, $x$가 포함사상이면 $-1$에서 $2$만큼 간 점은 $1$이어야 하지만 흐름은 $0$ 앞에서 끝납니다.
:::
