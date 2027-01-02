---
title: 프로베니우스 정리
title_en: "The Frobenius Theorem"
aliases: ["프로베니우스의 적분 가능성 정리", "완전적분 가능성", "Frobenius theorem", "Frobenius integrability theorem", "complete integrability"]
kind: theorem
field: differential-geometry
msc: ["58A30", "53C12", "35F05"]
level: grad
summary: "접분포가 대합적이면 모든 점의 둘레에서 접분포를 좌표축의 방향으로 만드는 차트가 있음을 증명한다. 그런 차트를 유리수로 된 자료로 번호 붙여 식으로 얻고, 연결인 적분다양체가 그 차트의 판 하나에 들어간다는 것을 보인다."
requires: [distribution-on-a-manifold, straightening-vector-fields, commuting-flows, flow-on-an-abstract-manifold, vector-field-as-derivation, submanifold-of-an-abstract-manifold, constant-rank-theorem, differential-and-curves, tangent-space-as-derivations, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, operations-on-countable-sets, rationals-are-countable, independent-list-extension, connected-space]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Frobenius Theorem, appendices.tex:58–88"
    checked: original
    note: "정리는 58–60행이다. 적분다양체가 있으면 대합적이라는 쪽은 62–68행에서 증명하고, 거꾸로는 줄거리만 적는다(69–75행). 좌표로 내린 사영과 관련된 국소 틀이 교환한다는 생각은 그것을 따르고, 괄호가 0 이라는 것은 좌표 함수에 직접 넣어 확인한다. 반례 '대합적이 아닌 평면장에서 한 바퀴 돌기'의 접분포는 77–82행의 연습문제의 것과 같고, 예시 '포물면의 평평한 차트'의 접분포는 83–88행의 연습문제의 것과 같다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "Theorem A.18, p. 115"
    checked: original
    note: "출처는 접분포에 접하는 엽층이 하나 있다는 꼴로 진술한다. 그 꼴은 최대 적분다양체 항목에서 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
접분포, 대합적, 적분다양체, 평평한 차트와 그 판, $z'$과 $z''$은 [[distribution-on-a-manifold|접분포와 적분다양체]]의 것이다. $M$은 $m$차원 다양체이고 $D$는 $M$ 위의 $k$차원 접분포이다.

다음이 성립한다.

1. (**프로베니우스 정리**) 다음 셋은 같다.
   - (i) $D$는 대합적이다.
   - (ii) $M$의 모든 점이 $D$의 어떤 평평한 차트의 정의역에 든다.
   - (iii) $M$의 모든 점이 $D$의 어떤 적분다양체에 든다.
2. (번호 붙은 평평한 차트) $D$가 대합적이면, $A \subseteq \mathbb{N}$과 $D$의 평평한 차트의 열 $(U_j, z_j)_{j \in A}$가 있어 $U_j$들의 합집합이 $M$이다. 각 $z_j(U_j)$는 어떤 양의 유리수 $\varepsilon_j$에 대한 $(-\varepsilon_j, \varepsilon_j)^m$이다.
3. (평평한 차트 안의 적분다양체) $(U, z)$가 $D$의 평평한 차트이고 $W$가 $D$의 공집합이 아닌 연결인 적분다양체이며 $W \subseteq U$이면, $W$는 $(U, z)$의 한 판의 열린 부분집합이고 $W$의 위상과 매끄러운 구조는 그 판에서 받은 것이다.
4. (두 평평한 차트의 판) $(U, z)$와 $(V, y)$가 $D$의 평평한 차트이고 $P$, $Q$가 각각의 판이면, $P \cap Q$는 $P$에서도 $Q$에서도 열린집합이다.
:::

:::english
Let $D$ be a $k$-dimensional distribution on a smooth $m$-manifold $M$.

1. (**Frobenius theorem**) The following are equivalent: $D$ is involutive; every point of $M$ lies in a flat chart for $D$; every point of $M$ lies in an integral manifold of $D$.
2. (A numbered family of flat charts) If $D$ is involutive, $M$ is covered by flat charts $(U_j, z_j)$ indexed by a set $A \subseteq \mathbb{N}$, with $z_j(U_j)$ an open cube centred at $0$ with rational half-side.
3. (Integral manifolds inside a flat chart) A nonempty connected integral manifold contained in the domain of a flat chart is an open subset of a single plaque, with the topology and smooth structure of that plaque.
4. (Plaques of two flat charts) If $P$ and $Q$ are plaques of two flat charts, then $P \cap Q$ is open in $P$ and in $Q$.
:::

## 직관

대합적인 접분포에는 좋은 틀이 많지만 처음 주어진 틀이 좋으라는 법은 없습니다. 좌표 몇 개를 골라 $D_p$가 그 좌표 평면 위로 똑바로 내려오게 한 뒤, 좌표 벡터를 $D$로 들어 올려 새 틀을 만듭니다. 이 틀의 괄호는 두 가지 조건을 받습니다. 대합적이므로 $D$에 접하고, 내려 보낸 좌표 벡터장들이 교환하므로 내려 보내면 $0$입니다. $D$ 안에서 내려 보내는 것은 단사이므로 괄호는 $0$입니다. 교환하는 벡터장은 한꺼번에 곧게 펼 수 있으므로 평평한 차트가 나옵니다.

평평한 차트에서 적분다양체는 높이 $z''$이 변하지 않는 판 위를 움직입니다. 연결이 아니면 높이가 다른 판 여럿에 걸칠 수 있습니다.

## 증명

:::idea
$D$에 접하면서 좌표 $x_i$, $i \in I$에 대한 미분이 좌표 벡터장과 같은 틀 $V_i$를 잡는다. $[V_i, V_j]$는 $D$에 접하고 $x_l$, $l \in I$를 $0$으로 보내므로 $0$이다.
:::

:::hint
평평한 차트를 점마다 하나씩 고르지 않고 번호를 붙이려면, 차트를 유리수 몇 개로 정해지는 식으로 써야 한다. 흐름을 출발시키는 점을 유리점으로 바꾸어도 처음의 점이 차트에 들게 할 수 있는가?
:::

:::proof
**(교환하는 틀).** $D$가 대합적이고 $(W, x)$가 $M$의 차트이며 $I \subseteq \{1, \dots, m\}$의 원소가 $k$개라 하자. $v \in D_q$를 $(v(x_i))_{i \in I}$로 보내는 사상이 동형사상인 $q \in W$ 전체의 집합을 $W_I$라 하자. 국소 틀 $X_1, \dots, X_k$에 대하여 $q \in W_I$인 것은 행렬 $((X_lx_i)(q))_{i \in I,\, l}$의 행렬식이 $0$이 아닌 것과 같으므로 $W_I$는 열린집합이다. $i \in I$이면 $D$에 접하고 모든 $l \in I$에서
$$
V_ix_l = \begin{cases} 1 & (l = i) \\ 0 & (l \ne i) \end{cases}
$$
인 $W_I$ 위의 벡터장 $V_i$가 하나 있다. 국소 틀로 쓴 계수가 위의 행렬의 역행렬의 성분이므로 $V_i$는 매끄럽다. $D$가 대합적이므로 $[V_i, V_j]$는 $D$에 접하고, $l \in I$에서
$$
\begin{aligned}
&[V_i, V_j]x_l \\
&\quad = V_i(V_jx_l) - V_j(V_ix_l) = 0
\end{aligned}
$$
이다. 괄호 안의 함수가 상수이기 때문이다. $W_I$의 정의에 의해 $[V_i, V_j] = 0$이다.

$q \in W$이면 $q \in W_I$인 $I$가 있다. $D_q$의 기저에 좌표 접벡터 $m - k$개를 더해 $T_qM$의 기저를 만들고([[independent-list-extension|일차독립인 열에 벡터 덧붙이기]]의 (1)을 되풀이해 쓴다) 쓰지 않은 번호를 $I$로 하면, $D_q$의 원소 $v$가 모든 $i \in I$에서 $v(x_i) = 0$일 때 $v$는 더한 좌표 접벡터의 일차결합이므로 $v = 0$이다.

**(차트의 식).** $I = \{i_1 < \dots < i_k\}$이고 나머지 번호가 $j_1 < \dots < j_{m-k}$라 하자. $V_{i_l}$의 $W_I$에서의 흐름을 $\theta^l$이라 하자. $a \in \mathbb{R}^m$에 대하여
$$
\begin{aligned}
&\psi_a(t, u) \\
&\quad = \theta^1_{t_1} \circ \cdots \circ \theta^k_{t_k}(s_a(u)), \\
&s_a(u) = x^{-1}\Bigl(a + \sum_{l=1}^{m-k} u_le_{j_l}\Bigr)
\end{aligned}
$$
로 둔다. $t \in \mathbb{R}^k$, $u \in \mathbb{R}^{m-k}$이고 오른쪽이 정의되는 $(t, u)$에서만 정한다. $p \in W_I$이고 $b = x(p)$라 하자. [[commuting-flows|교환하는 흐름]]의 (4)에 의해 $\psi_b$는 $(0, 0)$의 어떤 근방에서 정의되고 매끄러우며, $t_l$에 대한 속도는 모든 점에서 $V_{i_l}$이다($k = 0$이면 $\psi_b = s_b$이다). $(0, 0)$에서 $u_l$에 대한 속도는 $\frac{\partial}{\partial x_{j_l}}\big|_p$이고, $W_I$의 정의에 의해 이들과 $(V_i)_p$를 모은 것은 $T_pM$의 기저이다. 역함수 정리([[differential-and-curves|사상의 미분과 곡선의 속도]]의 (4))에 의해 $\varepsilon > 0$이 있어 $\psi_b$는 $(-\varepsilon, \varepsilon)^m$에서 $p$의 열린 근방 $U$ 위로 가는 미분동형이다. $y = (\psi_b|_{(-\varepsilon,\varepsilon)^m})^{-1}$로 두면 $U$에서 $\frac{\partial}{\partial y_l} = V_{i_l}$, $l \le k$이므로 $(U, y)$는 평평한 차트이다.

**(1).** 방금 (i)에서 (ii)를 얻었다. 접분포와 적분다양체의 (2)에 의해 (ii)이면 (iii)이고, 같은 항목의 (3)에 의해 (iii)이면 (i)이다.

**(2).** $M$의 가산 아틀라스 $(W_n, x_n)_{n \in B}$, $B \subseteq \mathbb{N}$을 잡는다. $n \in B$, 원소가 $k$개인 $I \subseteq \{1, \dots, m\}$, $a \in \mathbb{Q}^m$, 양의 유리수 $\varepsilon$의 순서쌍 $(n, I, a, \varepsilon)$ 가운데, 차트 $(W_n, x_n)$과 $I$로 만든 $\psi_a$가 $(-\varepsilon, \varepsilon)^m$에서 정의되고 $M$의 열린집합 위로 가는 미분동형이며 그 역이 $D$의 평평한 차트인 것 전체의 집합을 $J$라 하자. $J$는 가산이다([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]와 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1), (3), (4)). $J$의 원소마다 평평한 차트가 식으로 하나 정해지므로, 단사 $J \to \mathbb{N}$으로 번호를 붙이면 된다. 이 차트들이 $M$을 덮는다는 것만 보이면 된다.

$p \in M$이라 하고 $p \in W_n$인 $n$과 $p \in W_I$인 $I$를 잡아 위의 $b$, $\varepsilon$, $(U, y)$를 쓴다. $x = x_n$이라 하자. $V_{i_l}x_{i_r}$은 $l = r$이면 $1$, 아니면 $0$이므로 $U$에서
$$
y_r = x_{i_r} - b_{i_r} \quad (r \le k)
$$
이다. 양의 유리수 $\delta < \varepsilon/2$를, 모든 좌표의 차가 $2\delta$보다 작은 $b$의 근방이 $x(U)$에 포함되도록 잡는다. $a \in \mathbb{Q}^m$의 모든 좌표가 $b$의 좌표와 $\delta$보다 적게 다르다고 하자. $u \in (-\delta, \delta)^{m-k}$이면 $s_a(u) \in U$이고, 위의 식에 의해
$$
\begin{aligned}
&y(s_a(u)) = (\tau, \beta(u)), \\
&\tau = (a_{i_1} - b_{i_1}, \dots, a_{i_k} - b_{i_k})
\end{aligned}
$$
이다. $y \circ x^{-1}$은 미분동형이고 그 앞의 $k$개의 성분은 $x_{i_r} - b_{i_r}$이므로, $u$의 변수에 대한 미분이 단사이고 앞의 성분이 $0$이라는 것에서 $\beta$의 미분은 동형사상이다. $\beta$는 단사이기도 하므로 열린집합 위로 가는 미분동형이다. $t \in (-\delta, \delta)^k$이면 $\tau + t \in (-\varepsilon, \varepsilon)^k$이고, $U$에서 $V_{i_l} = \frac{\partial}{\partial y_l}$의 흐름은 $y_l$을 늘리는 것이므로([[straightening-vector-fields|벡터장 곧게 펴기]]의 (4))
$$
\psi_a(t, u) = \psi_b(\tau + t, \beta(u))
$$
이다. 따라서 $\psi_a$는 $(-\delta, \delta)^m$에서 열린집합 위로 가는 미분동형이고 그 역은 평평한 차트이다. 곧 $(n, I, a, \delta) \in J$이다.

$p$가 그 상에 들도록 $a$를 잡자. $a$가 $b$로 갈 때 $q_a = \psi_b(\tau, 0)$은 $p$로 가고 $x_{i_r}(q_a) = a_{i_r}$이다. 그래서 $a$가 $b$에 충분히 가까우면 모든 $l$에서 $|x_{j_l}(q_a) - a_{j_l}| < \delta$이고, $q_a = s_a(u)$인 $u \in (-\delta, \delta)^{m-k}$가 있다. 이때 $\beta(u) = 0$이므로 $\psi_a(-\tau, u) = \psi_b(0, 0) = p$이고 $-\tau \in (-\delta, \delta)^k$이다.

**(3).** 포함사상을 $\iota : W \to M$이라 하자. $q \in W$에서 $d_q\iota$의 상은 $D_q$이고 $D_q$의 원소는 $z''$의 모든 성분을 $0$으로 보내므로 $d_q(z'' \circ \iota) = 0$이다. $W$가 연결이므로 사상의 미분과 곡선의 속도의 (5)에 의해 $z'' \circ \iota$는 상수이고, $W$는 한 판 $P$에 포함된다. $P$는 부분다양체이므로 포함사상 $W \to P$는 매끄럽다([[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 (2)의 (i)). 그 미분은 $k$차원 공간 사이의 단사이므로 동형사상이고, $W \to P$는 단사인 국소 미분동형이다. 곧 열린집합 위로 가는 미분동형이다([[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (i)).

**(4).** $q \in P \cap Q$라 하자. $P \cap V$는 $P$의 열린집합이므로 적분다양체이고, $P$는 국소 경로연결이므로([[abstract-smooth-manifold|매끄러운 다양체]]의 (3)의 (iii)) $P \cap V$ 안에 $q$의 연결인 열린 근방 $W$가 있다. (3)에 의해 $W$는 $(V, y)$의 한 판에 포함되고, 그 판은 $q$를 품으므로 $Q$이다. 따라서 $W \subseteq P \cap Q$이다. $P$와 $Q$를 바꾸어도 같다.
:::

## 예시와 반례

:::example[두 편미분을 미리 정한 함수]
$P$, $Q$가 $\mathbb{R}^3$의 매끄러운 함수일 때
$$
\begin{aligned}
&\frac{\partial f}{\partial x} = P(x, y, f), \\
&\frac{\partial f}{\partial y} = Q(x, y, f)
\end{aligned}
$$
인 $f$를 찾는다고 합시다. $f$의 그래프가 $X_1 = \frac{\partial}{\partial x} + P\frac{\partial}{\partial z}$와 $X_2 = \frac{\partial}{\partial y} + Q\frac{\partial}{\partial z}$가 생성하는 접분포의 적분다양체라는 말입니다. $[X_1, X_2]$는
$$
\begin{aligned}
&\frac{\partial Q}{\partial x} + P\frac{\partial Q}{\partial z} \\
&\quad - \frac{\partial P}{\partial y} - Q\frac{\partial P}{\partial z}
\end{aligned}
$$
에 $\frac{\partial}{\partial z}$를 곱한 것이므로, 이 함수가 $0$인 것이 대합적일 조건입니다. 그러면 (1)에 의해 모든 $(x_0, y_0, z_0)$을 지나는 적분다양체가 있고, 그 접평면이 $\frac{\partial}{\partial z}$를 품지 않으므로 점의 둘레에서 $f(x_0, y_0) = z_0$인 해 $f$의 그래프입니다. $P = P(x, y)$, $Q = Q(x, y)$이면 조건은 $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$입니다.
:::

:::example[포물면의 평평한 차트]
$\mathbb{R}^3$에서 $\frac{\partial}{\partial x} + 2x\frac{\partial}{\partial z}$와 $\frac{\partial}{\partial y} + 2y\frac{\partial}{\partial z}$가 생성하는 접분포를 봅시다. $I = \{1, 2\}$로 만든 틀이 바로 이 둘이고, 원점에서 만든 식은 $\psi_0(t, u) = (t_1, t_2, u + t_1^2 + t_2^2)$입니다. 역은 $(x, y, z - x^2 - y^2)$이고, 그 판은 포물면의 조각입니다.
:::

:::counterexample[대합적이 아닌 평면장에서 한 바퀴 돌기]
$\mathbb{R}^3$에서 $V_1 = \frac{\partial}{\partial x} + y\frac{\partial}{\partial z}$와 $V_2 = \frac{\partial}{\partial y}$가 생성하는 접분포에 $I = \{1, 2\}$로 같은 일을 하면 틀은 $V_1$, $V_2$ 그대로이고 $[V_1, V_2] = -\frac{\partial}{\partial z}$입니다. 원점에서 $V_1$, $V_2$, $-V_1$, $-V_2$를 차례로 시간 $s$만큼 따라가면
$$
\begin{aligned}
(0, 0, 0) &\to (s, 0, 0) \to (s, s, 0) \\
&\to (0, s, -s^2) \to (0, 0, -s^2)
\end{aligned}
$$
입니다. 평면에서는 정사각형을 한 바퀴 돌아 제자리로 왔지만 높이는 $-s^2$이 되었습니다.
:::

:::counterexample[연결이 아닌 적분다양체]
$\mathbb{R}^2$에서 $\frac{\partial}{\partial x}$가 생성하는 접분포를 보고 평평한 차트로 $(-1, 1)^2$의 항등사상을 씁시다. 두 선분 $(-1, 1) \times \{0\}$과 $(-1, 1) \times \{\frac{1}{2}\}$의 합집합은 적분다양체이지만 한 판에 들지 않습니다. (3)에서 연결이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 평평한 차트를 점마다 하나씩 고르지 않은 까닭은 무엇인가?]
(1)은 점마다 평평한 차트가 있다는 것만 말하므로, 그것만으로는 어느 차트를 쓸지 정해지지 않습니다. (2)의 차트는 $(n, I, a, \varepsilon)$이라는 자료가 정하는 식이므로 고를 것이 없고, 자료가 가산 개이므로 번호가 붙습니다.
:::

:::check[$k = 1$일 때 (1)은 무엇을 말하는가?]
$1$차원 접분포는 늘 대합적이므로 점마다 평평한 차트가 있습니다. 국소 틀은 $0$이 되지 않는 벡터장 하나이고, 이것은 벡터장 곧게 펴기의 (1)에서 이미 얻은 것입니다.
:::
