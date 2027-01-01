---
title: 레비치비타 접속
title_en: "The Levi-Civita Connection"
aliases: ["리만 접속", "리만 기하의 기본 정리", "코쥘 공식", "비틀림이 없는 접속", "계량과 맞는 접속", "Levi-Civita connection", "Riemannian connection", "Koszul formula", "fundamental theorem of Riemannian geometry"]
kind: theorem
field: differential-geometry
msc: ["53B20", "53B05"]
level: undergrad
summary: "리만 다양체에는 비틀림이 없고 계량과 맞는 접속이 정확히 하나 있다. 이 접속을 계량만으로 나타내는 코쥘 공식과 크리스토펠 기호의 식을 증명하고, 계량의 상수배와 국소 등거리사상이 이 접속을 지킨다는 것, 공간 안의 곡면에서는 곡면론의 크리스토펠 기호가 나온다는 것을 보인다."
requires: [riemannian-metric, connection-on-a-manifold, lie-bracket-on-a-manifold, isometry-of-riemannian-manifolds, riemannian-metric-examples, christoffel-symbols, tangent-vector-field-on-a-manifold, derivative-of-a-map-between-manifolds, local-parametrization-of-a-manifold, christoffel-symbols-from-first-fundamental-form, cross-product]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Riemannian connections 소절 (원고 3775–3782행, 3822–3899행)"
    checked: original
    note: "출처는 계량과 맞는 접속과 비틀림을 정의하고, 존재와 유일성을 크리스토펠 기호의 식을 적은 뒤 확인하면 된다는 말로 증명한다. (1)은 확인해야 하는 두 조건을 좌표로 적은 것이고, 유일성은 코쥘 공식에서 얻는다. (1)의 (i)은 출처의 3851–3863행에, (6)의 (i)의 유도 계량의 경우는 3889–3899행의 예에 있다."
  - ref: bishop-riemannian-geometry
    loc: "4.4 The Levi-Civita Connection, Theorem 4.1, p.24; 코쥘 공식, p.25"
    checked: original
    note: "출처는 준리만 계량까지 다루고 틀의 다발 위의 접속 형식으로 증명한다. 코쥘 공식은 p.25에 증명 없이 있고 마지막 두 항을 괄호의 순서를 바꾸어 더하기로 적는다. (3)의 식과 값이 같다."
  - ref: chua-riemannian-geometry
    loc: "Basics of Riemannian manifolds 절 (원고 134–163행)"
    checked: original
    note: "계량과 맞고 비틀림이 없는 단 하나의 접속으로 레비치비타 접속을 정의하고, 비틀림이 없다는 조건을 크리스토펠 기호의 대칭으로 적는다. 있고 하나뿐이라는 것은 정의의 문장에 들어 있고 증명은 그 자리에 없다."
  - ref: martelli-geometric-topology
    loc: "1.2.7 Curvature, p.19"
    checked: original
    note: "크리스토펠 기호를 계량의 성분과 그 도함수로 나타내는 (4)의 식을 증명 없이 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 성립하지 않던 반례의 논법과 두 뜻으로 쓰인 기호를 고치고 크리스토펠 기호와 평행 운반의 식을 기호 계산으로 맞추었다. 지휘자가 진술·증명과 예의 계산을 다시 따라갔다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체, $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. 국소 매개화 $\psi$에 대한 성분 $g^\psi_{ij}$와 역행렬의 성분 $g_\psi^{ij}$, 벡터장의 내적 $g(X, Y)$도 그 항목의 것이고, 분명하면 $g_{ij}$, $g^{ij}$로 쓴다. 접속, $\mathfrak{X}(W)$, $\nabla_vY$, 제한한 접속, 크리스토펠 기호는 [[connection-on-a-manifold|접속]], 리 괄호 $[X, Y]$와 도함수 $Xf$, 좌표 벡터장 $\partial_i^\psi$는 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 것이다.

**비틀림이 없는 접속.** $M$ 위의 접속 $\nabla$에 대하여, $M$의 모든 열린집합 $W$와 $X, Y \in \mathfrak{X}(W)$에서
$$
\nabla_XY - \nabla_YX = [X, Y]
$$
이면 $\nabla$의 **비틀림이 없다**(torsion-free)고 한다.

**계량과 맞는 접속.** $M$의 모든 열린집합 $W$와 $X, Y, Z \in \mathfrak{X}(W)$에서
$$
\begin{aligned}
&X\bigl(g(Y, Z)\bigr) \\
&\quad = g(\nabla_XY, Z) + g(Y, \nabla_XZ)
\end{aligned}
$$
이면 $\nabla$가 **$g$와 맞는다**(compatible with $g$)고 한다.

다음이 성립한다.

1. (좌표로 판정) $\nabla$가 $M$ 위의 접속이고, $\mathscr{P}$가 $M$의 국소 매개화의 집합이며 $M$의 모든 점이 어떤 $\psi \in \mathscr{P}$의 상에 든다고 하자. $\Gamma^k_{ij}$는 $\psi$에 대한 크리스토펠 기호이다.
   - (i) $\nabla$의 비틀림이 없는 것은 정확히 모든 $\psi \in \mathscr{P}$와 모든 $i$, $j$, $k$에서 $\Gamma^k_{ij} = \Gamma^k_{ji}$일 때이다.
   - (ii) $\nabla$가 $g$와 맞는 것은 정확히 모든 $\psi \in \mathscr{P}$와 모든 $i$, $j$, $k$에서
     $$
     \partial_kg_{ij} = \sum_{l=1}^{m} \bigl(\Gamma^l_{ki}g_{lj} + \Gamma^l_{kj}g_{il}\bigr)
     $$
     일 때이다.
2. (있고 하나뿐이다) 비틀림이 없고 $g$와 맞는 $M$ 위의 접속이 정확히 하나 있다. 이것을 $(M, g)$의 **레비치비타 접속**(Levi-Civita connection)이라 한다. 아래에서 $\nabla$는 이것이다.
3. (코쥘 공식) $W$가 $M$의 열린집합이고 $X, Y, Z \in \mathfrak{X}(W)$이면
   $$
   \begin{aligned}
   &2g(\nabla_XY, Z) \\
   &= X\bigl(g(Y, Z)\bigr) \\
   &\quad + Y\bigl(g(X, Z)\bigr) \\
   &\quad - Z\bigl(g(X, Y)\bigr) \\
   &\quad + g([X, Y], Z) \\
   &\quad - g([X, Z], Y) \\
   &\quad - g([Y, Z], X)
   \end{aligned}
   $$
   이다.
4. (크리스토펠 기호) $\psi$가 $M$의 국소 매개화이면 모든 $i$, $j$, $k$에서
   $$
   \begin{aligned}
   \Gamma^{\psi,k}_{ij} &= \frac{1}{2}\sum_{l=1}^{m} g^{kl}\bigl(\partial_ig_{jl} \\
   &\qquad + \partial_jg_{il} - \partial_lg_{ij}\bigr)
   \end{aligned}
   $$
   이다. 특히 $\Gamma^{\psi,k}_{ij} = \Gamma^{\psi,k}_{ji}$이다.
5. (계량을 바꿀 때)
   - (i) $W_0$가 $M$의 열린집합이면 $W_0$로 제한한 계량의 레비치비타 접속은 $\nabla$를 $W_0$로 제한한 것이다.
   - (ii) $c > 0$이 실수이면 $cg$의 레비치비타 접속은 $\nabla$이다.
   - (iii) $(M', g')$도 차원이 $m$인 리만 다양체이고 $\nabla'$이 그 레비치비타 접속이며 $F : M \to M'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이라 하자. $\psi$가 $M$의 국소 매개화이고 $F \circ \psi$가 $M'$의 국소 매개화이면 두 매개화에 대한 계량의 성분이 같고 크리스토펠 기호도 같다. 모든 $p \in M$은 이런 $\psi$의 상에 든다. $W \subseteq M$, $W' \subseteq M'$이 열린집합이고 $F(W) \subseteq W'$이며 $X, Y \in \mathfrak{X}(W)$, $X', Y' \in \mathfrak{X}(W')$이 모든 $p \in W$에서 $d_pF(X(p)) = X'(F(p))$, $d_pF(Y(p)) = Y'(F(p))$를 만족하면, 모든 $p \in W$에서
     $$
     \begin{aligned}
     &d_pF\bigl((\nabla_XY)(p)\bigr) \\
     &\quad = (\nabla'_{X'}Y')(F(p))
     \end{aligned}
     $$
     이다.
6. (아는 경우)
   - (i) $M$이 $\mathbb{R}^N$의 열린집합이고 행렬 $\bigl(g_p(e_i, e_j)\bigr)$의 성분이 모두 $p$에 대하여 상수이면 $\nabla$는 $M$의 표준 접속이다. 특히 유도 계량의 레비치비타 접속은 표준 접속이다.
   - (ii) $N = 3$, $m = 2$이고 $g$가 [[riemannian-metric-examples|유도 계량]]이면, $\psi$에 대한 $\nabla$의 크리스토펠 기호는 정칙 매개 곡면 $\psi$의 [[christoffel-symbols|크리스토펠 기호]]와 같다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of positive dimension $m$ with a Riemannian metric $g$.

**Torsion-free connection.** A connection $\nabla$ on $M$ is **torsion-free** if $\nabla_XY - \nabla_YX = [X, Y]$ for every open set $W$ of $M$ and all $X, Y \in \mathfrak{X}(W)$.

**Connection compatible with the metric.** $\nabla$ is **compatible with $g$** if $X(g(Y, Z)) = g(\nabla_XY, Z) + g(Y, \nabla_XZ)$ for every open set $W$ of $M$ and all $X, Y, Z \in \mathfrak{X}(W)$.

1. (Test in coordinates) Let $\nabla$ be a connection on $M$ and $\mathscr{P}$ a set of local parametrizations of $M$ such that every point of $M$ lies in the image of some $\psi \in \mathscr{P}$. Let $\Gamma^k_{ij}$ be the Christoffel symbols for $\psi$.
   - (i) $\nabla$ is torsion-free if and only if $\Gamma^k_{ij} = \Gamma^k_{ji}$ for all $\psi \in \mathscr{P}$ and all $i$, $j$, $k$.
   - (ii) $\nabla$ is compatible with $g$ if and only if $\partial_kg_{ij} = \sum_l (\Gamma^l_{ki}g_{lj} + \Gamma^l_{kj}g_{il})$ for all $\psi \in \mathscr{P}$ and all $i$, $j$, $k$.
2. (Existence and uniqueness) There is exactly one connection on $M$ that is torsion-free and compatible with $g$, the **Levi-Civita connection** of $(M, g)$. Below it is denoted $\nabla$.
3. (Koszul formula) For $W$ open in $M$ and $X, Y, Z \in \mathfrak{X}(W)$, $2g(\nabla_XY, Z)$ equals $X(g(Y, Z)) + Y(g(X, Z)) - Z(g(X, Y))$ plus $g([X, Y], Z) - g([X, Z], Y) - g([Y, Z], X)$.
4. (Christoffel symbols) For a local parametrization $\psi$ of $M$ and all $i$, $j$, $k$, $\Gamma^{\psi,k}_{ij} = \frac{1}{2}\sum_l g^{kl}(\partial_ig_{jl} + \partial_jg_{il} - \partial_lg_{ij})$. In particular $\Gamma^{\psi,k}_{ij} = \Gamma^{\psi,k}_{ji}$.
5. (Changing the metric)
   - (i) If $W_0$ is open in $M$, the Levi-Civita connection of the metric restricted to $W_0$ is the restriction of $\nabla$ to $W_0$.
   - (ii) For real $c > 0$ the Levi-Civita connection of $cg$ is $\nabla$.
   - (iii) Let $(M', g')$ also be a Riemannian manifold of dimension $m$ with Levi-Civita connection $\nabla'$, and let $F : M \to M'$ be a local isometry. If $\psi$ is a local parametrization of $M$ and $F \circ \psi$ is a local parametrization of $M'$, the components of the metrics for the two parametrizations agree, and so do the Christoffel symbols. Every $p \in M$ lies in the image of such a $\psi$. If $W \subseteq M$, $W' \subseteq M'$ are open, $F(W) \subseteq W'$, and $X, Y \in \mathfrak{X}(W)$, $X', Y' \in \mathfrak{X}(W')$ satisfy $d_pF(X(p)) = X'(F(p))$ and $d_pF(Y(p)) = Y'(F(p))$ for all $p \in W$, then $d_pF((\nabla_XY)(p)) = (\nabla'_{X'}Y')(F(p))$ for all $p \in W$.
6. (Known cases)
   - (i) If $M$ is open in $\mathbb{R}^N$ and the entries of the matrix $(g_p(e_i, e_j))$ do not depend on $p$, then $\nabla$ is the standard connection of $M$. In particular this holds for the induced metric.
   - (ii) If $N = 3$, $m = 2$ and $g$ is the induced metric, the Christoffel symbols of $\nabla$ for $\psi$ are those of the regular parametrized surface $\psi$.
:::

## 직관

접속은 다양체 하나에 아주 많습니다. 계량이 있으면 그 가운데 하나를 골라낼 수 있습니다. 조건은 둘입니다.

첫째, 내적을 미분할 때 곱의 미분법이 통해야 합니다. 이것이 계량과 맞는다는 조건이고, 나란히 옮긴 화살표들의 길이와 각이 변하지 않는다는 뜻을 담고 있습니다. 둘째, 좌표 벡터장끼리는 미분하는 순서를 바꾸어도 같아야 합니다. 이것이 비틀림이 없다는 조건입니다. $i$번째 방향으로 움직이며 $j$번째 화살표를 볼 때와 $j$번째 방향으로 움직이며 $i$번째 화살표를 볼 때 변하는 모양이 같다는 것입니다.

코쥘 공식은 두 조건으로 세운 연립방정식을 푼 결과입니다. 맞음 조건을 $X$, $Y$, $Z$를 돌려 가며 세 번 쓰고 둘은 더하고 하나는 빼면, 비틀림 조건 덕분에 $\nabla_XY$만 남습니다. 오른쪽에는 계량과 리 괄호만 있으므로 답은 하나입니다. 곡면론에서 제1 기본 형식만으로 크리스토펠 기호를 계산한 것도 같은 계산이었습니다.

## 증명

:::idea
두 조건을 좌표로 적는다. 유일성은 맞음 조건 셋을 더하고 빼서 코쥘 공식을 얻는 것이고, 존재는 국소 매개화마다 공식이 주는 크리스토펠 기호로 접속을 만든 뒤 유일성을 써서 붙이는 것이다.
:::

:::hint
$X(g(Y, Z))$, $Y(g(X, Z))$, $Z(g(X, Y))$를 맞음 조건으로 전개하고 앞의 둘을 더한 것에서 셋째를 빼 보라.
:::

:::hint
국소 매개화 둘의 상이 겹친 곳에서 두 접속이 같은지를 계산으로 확인할 필요는 없다.
:::

:::proof
"접속 (n)"은 [[connection-on-a-manifold|접속]], "괄호 (n)"은 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]], "계량 (n)"은 [[riemannian-metric|리만 계량]]의 번호이다.

**(1).** $\psi : U \to \mathbb{R}^N$이 $\mathscr{P}$의 원소이고 $O \subseteq \psi(U)$가 열린집합이며 $X, Y, Z \in \mathfrak{X}(O)$라 하고, $X_\psi$, $Y_\psi$, $Z_\psi$의 성분을 $\xi_i$, $\eta_i$, $\zeta_i$라 하자.

(i) 접속 (2)와 괄호 (5)에 의해 $\nabla_XY - \nabla_YX - [X, Y]$를 $\psi$로 옮긴 것의 $k$번째 성분은
$$
\sum_{i=1}^{m}\sum_{j=1}^{m} \bigl(\Gamma^k_{ij} - \Gamma^k_{ji}\bigr)\xi_i\eta_j
$$
이다. 기호가 대칭이면 이것은 $0$이고, 두 접속의 식은 열린 부분집합마다 확인하면 되므로(접속의 (다), 괄호 (6)의 (ii)) 비틀림이 없다. 거꾸로 비틀림이 없으면 $X = \partial_i^\psi$, $Y = \partial_j^\psi$를 넣어 $\Gamma^k_{ij} = \Gamma^k_{ji}$를 얻는다.

(ii) $g(Y, Z) \circ \psi = \sum_{i,j} g_{ij}\eta_i\zeta_j$이므로 괄호 (2)에 의해
$$
\begin{aligned}
&X\bigl(g(Y, Z)\bigr) \circ \psi \\
&= \sum_{i,j,k} \xi_k\bigl((\partial_kg_{ij})\eta_i\zeta_j \\
&\quad + g_{ij}(\partial_k\eta_i)\zeta_j + g_{ij}\eta_i\,\partial_k\zeta_j\bigr)
\end{aligned}
$$
이다. 접속 (2)의 식으로 $g(\nabla_XY, Z)$와 $g(Y, \nabla_XZ)$를 적어 빼면
$$
\begin{aligned}
&\bigl(X(g(Y, Z)) - g(\nabla_XY, Z) \\
&\qquad - g(Y, \nabla_XZ)\bigr) \circ \psi \\
&= \sum_{i,j,k} \xi_k\eta_i\zeta_j\Bigl(\partial_kg_{ij} \\
&\qquad - \sum_{l=1}^{m} \bigl(\Gamma^l_{ki}g_{lj} + \Gamma^l_{kj}g_{il}\bigr)\Bigr)
\end{aligned}
$$
이다. $\sum_{i,j,k}$는 세 첨자가 각각 $1$부터 $m$까지 움직이는 삼중합이다. (i)처럼 이 식에서 두 방향이 나온다.

**(3)과 유일성.** $\nabla$가 비틀림이 없고 $g$와 맞는 접속이라 하자. 맞음 조건을 세 번 쓰고 비틀림 조건을 쓰면
$$
\begin{aligned}
&X(g(Y, Z)) + Y(g(X, Z)) \\
&\quad - Z(g(X, Y)) \\
&= g(\nabla_XY + \nabla_YX, Z) \\
&\quad + g(\nabla_XZ - \nabla_ZX, Y) \\
&\quad + g(\nabla_YZ - \nabla_ZY, X) \\
&= 2g(\nabla_XY, Z) - g([X, Y], Z) \\
&\quad + g([X, Z], Y) + g([Y, Z], X)
\end{aligned}
$$
이다. 옮겨 적으면 코쥘 공식이다. 따라서 $p \in W$에서 $g_p((\nabla_XY)(p), Z(p))$는 $g$로 정해진다. $w \in T_pM$이면 $q$에서의 값이 $\operatorname{proj}_{T_qM}w$인 $Z \in \mathfrak{X}(W)$는 $Z(p) = w$이므로([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)), 모든 $w$에서 $g_p((\nabla_XY)(p), w)$가 정해진다. 두 벡터의 이 값이 모든 $w$에서 같으면 차와 자신의 내적이 $0$이므로 두 벡터는 같다. 그러므로 그런 접속은 많아야 하나이다. 이 논법은 $M$의 열린집합마다 그것을 다양체로 보고 쓸 수 있다.

**존재.** $\psi : U \to \mathbb{R}^N$을 $M$의 국소 매개화라 하고 (4)의 식의 오른쪽을 $\Gamma^k_{ij}$라 하자. 계량 (2)의 (i)에 의해 이 함수들은 매끄러우므로, 접속 (3)의 (i)이 주는 $\psi(U)$ 위의 접속 $\nabla^\psi$가 있다. $g_{ij} = g_{ji}$이므로 $\Gamma^k_{ij} = \Gamma^k_{ji}$이다. $g^{kl}$은 역행렬의 성분이므로
$$
\begin{aligned}
\sum_{l=1}^{m} \Gamma^l_{ki}g_{lj} &= \frac{1}{2}\bigl(\partial_kg_{ij} + \partial_ig_{kj} \\
&\qquad - \partial_jg_{ki}\bigr), \\
\sum_{l=1}^{m} \Gamma^l_{kj}g_{il} &= \frac{1}{2}\bigl(\partial_kg_{ij} + \partial_jg_{ki} \\
&\qquad - \partial_ig_{kj}\bigr)
\end{aligned}
$$
이고, 둘의 합은 $\partial_kg_{ij}$이다. $\mathscr{P} = \{\psi\}$로 두고 (1)을 $\psi(U)$에 쓰면 $\nabla^\psi$는 비틀림이 없고 $g$와 맞는다.

$M$의 두 국소 매개화 $\psi$, $\psi'$의 상의 교집합을 $V$라 하자. $\nabla^\psi$와 $\nabla^{\psi'}$을 $V$로 제한한 것은 둘 다 비틀림이 없고 $g$와 맞으므로 유일성에 의해 같다. 특히 상이 같은 두 매개화는 같은 접속을 준다. 국소 매개화의 상 전체의 집합은 $M$을 덮으므로 접속 (3)의 (ii)에 의해 이들을 붙인 접속 $\nabla$가 있다. 두 조건은 점마다의 등식이므로 $\nabla$도 만족한다. 이로써 (2)가 증명되었고, $\nabla$의 $\psi(U)$로의 제한이 $\nabla^\psi$이므로 (4)도 증명되었다.

**(5).** (i) 제한한 접속도 두 조건을 만족하므로 유일성에서 나온다. (ii) 맞음 조건의 양쪽에 $c$를 곱하면 $\nabla$가 $cg$와 맞는다.

(iii) $\psi$와 $F \circ \psi$가 국소 매개화이면 $\partial_i(F \circ \psi)(u) = d_{\psi(u)}F(\partial_i\psi(u))$이므로([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (7)) 계량의 성분이 같고, (4)에 의해 크리스토펠 기호도 같다. $p \in M$이면 리만 등거리사상과 끌어온 계량의 (1)의 (ii)에 의해 $p$를 품는 열린집합 $M_0$가 있어 $F : M_0 \to F(M_0)$는 열린집합으로 가는 매끄러운 미분동형이다. 상이 $M_0$에 포함되고 $p$를 품는 국소 매개화 $\psi$를 잡으면 $F \circ \psi$는 $M'$의 국소 매개화이다([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3), (6)). $p \in W$이면 상이 $W$에도 포함되게 잡는다. $X_\psi$의 성분을 $\xi_i$라 하면 $X'(F(\psi(u))) = d_{\psi(u)}F(X(\psi(u))) = \sum_i\xi_i(u)\partial_i(F \circ \psi)(u)$이므로 $X'$을 $F \circ \psi$로 옮긴 벡터장의 성분도 $\xi_i$이고, $Y'$도 그렇다. 접속 (2)에 의해 $\nabla_XY$를 $\psi$로 옮긴 것과 $\nabla'_{X'}Y'$을 $F \circ \psi$로 옮긴 것의 성분이 같으므로 등식이 성립한다.

**(6).** (i) $u$에서의 값이 $u$인 국소 매개화에 대한 성분 $g_{ij}$가 상수이므로 (4)에 의해 크리스토펠 기호가 모두 $0$이고, 접속 (5)와 (3)의 (i)에 의해 $\nabla$는 표준 접속이다. 유도 계량에서는 $g_p(e_i, e_j) = \langle e_i, e_j \rangle$이다.

(ii) $E = g_{11}$, $F = g_{12}$, $G = g_{22}$는 제1 기본 형식의 계수이다(리만 계량의 예의 (1)의 (i)). $G_\psi$를 행렬로 하면 (4)는
$$
\begin{aligned}
&\sum_{k=1}^{2} g_{lk}\Gamma^k_{ij} \\
&\quad = \frac{1}{2}\bigl(\partial_ig_{jl} + \partial_jg_{il} - \partial_lg_{ij}\bigr)
\end{aligned}
$$
와 같다. 이것을 $(i, j) = (1, 1), (1, 2), (2, 2)$와 $l = 1, 2$에서 적으면 [[christoffel-symbols-from-first-fundamental-form|크리스토펠 기호를 제1 기본 형식으로 쓰기]]의 (2)의 세 연립방정식이고, $G_\psi$가 가역이므로 해는 하나뿐이다. $(2, 1)$에서는 두 쪽 모두 대칭이다.
:::

## 예시와 반례

:::example[한 차원에서의 식]
$m = 1$이면 크리스토펠 기호는 $\Gamma^1_{11} = g_{11}'/(2g_{11})$ 하나입니다. $M = \{te_1 : t > 0\}$에 $g_{te_1}(v, w) = t^{-2}v_1w_1$을 주면 $g_{11}(t) = t^{-2}$이므로 $\Gamma^1_{11} = -1/t$입니다. $Y(te_1) = te_1$이면 $\nabla_{e_1}Y$의 성분은 $1 + (-1/t)t = 0$입니다. $Y$는 이 계량으로 잰 길이가 $|Y(te_1)|_g = t^{-1}t = 1$인 벡터장이고, 공변미분이 $0$입니다.
:::

:::example[극좌표의 크리스토펠 기호]
$\mathbb{R}^2 - \{0\}$의 유도 계량을 극좌표 $\psi(s, \tau)$로 보면 $g_{11} = 1$, $g_{12} = 0$, $g_{22} = s^2$입니다. $0$이 아닌 편도함수는 $\partial_1g_{22} = 2s$뿐이므로 (4)에서 $\Gamma^1_{22} = -s$, $\Gamma^2_{12} = \Gamma^2_{21} = s^{-2} \cdot s = 1/s$이고 나머지는 $0$입니다. 표준 접속에서 $\psi$를 두 번 미분해 얻는 값과 같습니다.
:::

:::counterexample[계량과 맞지만 비틀림이 있는 접속]
$\mathbb{R}^3$의 유도 계량과 표준 접속 $D$에 대하여 $\nabla'_XY = D_XY + X \times Y$로 정합시다. $\times$는 [[cross-product|외적]]입니다. 더한 항은 $X$와 $Y$에 대하여 함수배까지 보존하므로 $\nabla'$은 접속입니다. $\langle X \times Y, Z \rangle + \langle Y, X \times Z \rangle = 0$이므로 유도 계량과 맞습니다. 그러나 $\nabla'_XY - \nabla'_YX - [X, Y] = 2X \times Y$이므로 비틀림이 있습니다.
:::

:::counterexample[비틀림은 없지만 계량과 맞지 않는 접속]
$\mathbb{R}^1$에 유도 계량을 주고 $\Gamma^1_{11}$의 값이 모두 $1$인 접속을 생각합시다. 아래첨자가 하나뿐이므로 비틀림이 없습니다. $X = Y = Z = e_1$이면 $X(g(Y, Z)) = 0$이지만 $g(\nabla_XY, Z) + g(Y, \nabla_XZ) = 2$입니다.
:::

## 확인 질문

:::check[$g$가 $\mathbb{R}^n$의 계량이고 어떤 매개화에서 크리스토펠 기호가 모두 $0$이면 그 매개화에서 $g_{ij}$는 어떤 함수인가?]
(1)의 (ii)에 의해 모든 $\partial_kg_{ij}$가 $0$입니다. 따라서 매개화의 정의역이 연결이면 $g_{ij}$는 상수함수입니다. 거꾸로 $g_{ij}$가 상수이면 (4)에 의해 크리스토펠 기호가 모두 $0$입니다.
:::

:::check[두 계량 $g$와 $h$의 레비치비타 접속이 같으면 $h$는 $g$의 상수배인가?]
아닐 수 있습니다. $\mathbb{R}^2$에서 행렬이 단위행렬인 계량과 대각성분이 $1$, $2$인 대각행렬인 계량은 (6)의 (i)에 의해 모두 표준 접속을 레비치비타 접속으로 갖습니다. 그러나 뒤의 계량은 앞의 계량의 상수배가 아닙니다.
:::
