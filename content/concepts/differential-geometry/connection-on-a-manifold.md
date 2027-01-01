---
title: 접속
title_en: "Connections on a Manifold"
aliases: ["다양체 위의 접속", "선형 접속", "벡터장의 공변미분", "접속의 크리스토펠 기호", "connection", "linear connection", "affine connection", "covariant derivative of a vector field"]
kind: definition
field: differential-geometry
msc: ["53B05", "53C05"]
level: undergrad
summary: "벡터장을 벡터장 방향으로 미분하는 규칙을 접속이라 한다. 미분한 값이 한 점의 방향과 그 점 가까이의 벡터장만으로 정해지고, 국소 매개화마다 매끄러운 함수들로 적히며, 겹친 곳에서 맞는 접속들을 하나로 붙일 수 있다는 것을 증명한다."
requires: [smooth-manifold-in-rn, smooth-map-on-a-subset, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, tangent-vector-field-on-a-manifold, lie-bracket-on-a-manifold, finite-sum-of-reals, finite-sum-of-vectors, orthogonal-projection, riemannian-metric-examples]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Basic properties of connections 소절 (원고 3474–3499행, 3529–3541행, 3568–3600행)"
    checked: original
    note: "출처는 벡터 다발 위의 접속을 정의하고 접다발의 접속을 linear connection 이라 부른다. 벡터장이 다양체 전체에서 정해진 경우만 미분하므로 값이 한 점 가까이의 벡터장으로 정해진다는 것을 범프 함수로 증명한다(원고 3529–3541행). 이 항목은 접속을 모든 열린집합의 벡터장에 대한 규칙으로 정의하고 제한과 바꿀 수 있다는 (다)를 정의에 넣었으므로 범프 함수를 쓰지 않는다. 3568–3600행은 두 접속의 차가 함수배를 그대로 내보내므로 점마다의 선형사상으로 정해진다는 것을 보인다. (4)에 해당한다."
  - ref: bishop-riemannian-geometry
    loc: "3.1 Covariant Derivatives, p.10–11; 3.2 Pointwise in X Property, 3.3 Localization, p.11; 3.7 An Affine Space, p.12"
    checked: original
    note: "출처는 벡터장이 연속미분가능한 횟수까지 적은 공리로 접속을 정의하고, 두 접속의 차가 (1,2) 텐서장이라는 것과 f D + (1 − f)E 가 접속이라는 것을 적는다. (4)는 이 차를 점마다의 쌍선형 함수로 적은 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 성립하지 않던 반례의 논법과 두 뜻으로 쓰인 기호를 고치고 크리스토펠 기호와 평행 운반의 식을 기호 계산으로 맞추었다. 지휘자가 진술·증명과 예의 계산을 다시 따라갔다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 매끄러운 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 매끄러운 접벡터장과 $\psi$로 옮긴 벡터장 $X_\psi$는 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]], 도함수 $Xf$와 좌표 벡터장 $\partial_i^\psi$는 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 것이다. $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]과 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이다. $N$, $m$은 자연수이고 $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이다. $M$의 열린집합은 $M$에서 열린집합이라는 뜻이고, 그것은 다시 $m$차원 다양체이다. $W$가 $M$의 열린집합이면 $W$ 위의 매끄러운 접벡터장 전체의 집합을 $\mathfrak{X}(W)$로 쓴다.

**접속.** $M$의 모든 열린집합 $W$와 모든 $X, Y \in \mathfrak{X}(W)$에 $\nabla_XY \in \mathfrak{X}(W)$를 하나씩 주는 규칙 $\nabla$가 다음을 만족하면 $\nabla$를 $M$ 위의 **접속**(connection)이라 한다. $W$는 $M$의 열린집합, $X, X', Y, Y' \in \mathfrak{X}(W)$이고 $f, h : W \to \mathbb{R}$는 매끄럽다.

- (가) $\nabla_{fX + hX'}Y = f\,\nabla_XY + h\,\nabla_{X'}Y$이다.
- (나) $\nabla_X(Y + Y') = \nabla_XY + \nabla_XY'$이고 $\nabla_X(fY) = f\,\nabla_XY + (Xf)Y$이다.
- (다) $W' \subseteq W$가 $M$의 열린집합이면 $\nabla_{X|_{W'}}(Y|_{W'}) = (\nabla_XY)|_{W'}$이다.

$\nabla_XY$를 $X$를 따른 $Y$의 **공변미분**(covariant derivative)이라 한다. $W_0$가 $M$의 열린집합이면 $\nabla$를 $W_0$에 포함되는 열린집합에서만 쓴 것은 $W_0$ 위의 접속이다. 이것을 $\nabla$를 $W_0$로 **제한한 접속**이라 한다.

다음이 성립한다. (1), (2), (4)에서 $\nabla$는 $M$ 위의 접속이다.

1. (점에서의 값) $W$가 $M$의 열린집합, $p \in W$, $X, X', Y, Y' \in \mathfrak{X}(W)$라 하자. $X(p) = X'(p)$이고, $p$를 품는 $M$의 어떤 열린집합 $W' \subseteq W$에서 $Y = Y'$이면 $(\nabla_XY)(p) = (\nabla_{X'}Y')(p)$이다. 따라서 $v \in T_pM$과 $p$를 품는 열린집합 $W$와 $Y \in \mathfrak{X}(W)$에 대하여
   $$
   \nabla_vY = (\nabla_XY)(p) \in T_pM
   $$
   로 정할 수 있다. 여기서 $X \in \mathfrak{X}(W)$는 $X(p) = v$인 것이고, 그런 $X$는 있다. $\nabla_vY$는 $v$에 대하여 선형이고, $\nabla_v(Y + Y') = \nabla_vY + \nabla_vY'$이며, $f : W \to \mathbb{R}$가 매끄러우면 $\nabla_v(fY) = f(p)\nabla_vY + d_pf(v)Y(p)$이다.
2. (크리스토펠 기호) $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이면, $i, j \in \{1, \dots, m\}$마다
   $$
   \nabla_{\partial_i^\psi}\partial_j^\psi = \sum_{k=1}^{m} \bigl(\Gamma^{\psi,k}_{ij} \circ \psi^{-1}\bigr)\,\partial_k^\psi
   $$
   인 함수 $\Gamma^{\psi,1}_{ij}, \dots, \Gamma^{\psi,m}_{ij} : U \to \mathbb{R}$가 정확히 하나씩 있고 이들은 매끄럽다. 이 함수들을 $\psi$에 대한 $\nabla$의 **크리스토펠 기호**(Christoffel symbols)라 하고, 분명하면 $\Gamma^k_{ij}$로 쓴다. $O \subseteq \psi(U)$가 $M$의 열린집합이고 $X, Y \in \mathfrak{X}(O)$이며 $X_\psi$, $Y_\psi$의 성분을 $\xi_i$, $\eta_i$라 하면, $(\nabla_XY)_\psi$의 $k$번째 성분은 $\psi^{-1}(O)$에서
   $$
   \sum_{i=1}^{m} \xi_i\,\partial_i\eta_k + \sum_{i=1}^{m}\sum_{j=1}^{m} \Gamma^{\psi,k}_{ij}\,\xi_i\,\eta_j
   $$
   이다.
3. (접속 만들기)
   - (i) $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이고 $i, j, k \in \{1, \dots, m\}$마다 매끄러운 함수 $\Gamma^k_{ij} : U \to \mathbb{R}$가 주어졌다고 하자. 이들을 $\psi$에 대한 크리스토펠 기호로 갖는 $\psi(U)$ 위의 접속이 정확히 하나 있다.
   - (ii) (붙이기) $\mathscr{W}$가 $M$의 열린집합의 집합이고 그 합집합이 $M$이며, $W \in \mathscr{W}$마다 $W$ 위의 접속 $\nabla^W$가 주어졌다고 하자. 모든 $W, W' \in \mathscr{W}$에서 $\nabla^W$와 $\nabla^{W'}$을 $W \cap W'$으로 제한한 접속이 같으면, 모든 $W \in \mathscr{W}$에서 $W$로 제한한 것이 $\nabla^W$인 $M$ 위의 접속이 정확히 하나 있다.
4. (두 접속의 차) $\nabla'$도 $M$ 위의 접속이면 $p \in M$마다 쌍선형인 함수 $A_p : T_pM \times T_pM \to T_pM$이 정확히 하나 있어, $p$를 품는 모든 열린집합 $W$와 $Y \in \mathfrak{X}(W)$, $v \in T_pM$에서 $\nabla_vY - \nabla'_vY = A_p(v, Y(p))$이다.
5. (유클리드 공간의 열린집합) $M$이 $\mathbb{R}^N$의 열린집합이라 하자. 열린집합 $W \subseteq M$과 $X, Y \in \mathfrak{X}(W)$, $p \in W$에서
   $$
   (D_XY)(p) = DY(p)X(p)
   $$
   로 정한 $D$는 $M$ 위의 접속이다. 이것을 $M$의 **표준 접속**이라 한다. $u$에서의 값이 $u$인 국소 매개화 $M \to \mathbb{R}^N$에 대한 크리스토펠 기호는 모두 $0$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of positive dimension $m$. Open sets of $M$ are sets open in $M$; they are again $m$-dimensional manifolds. For $W$ open in $M$ let $\mathfrak{X}(W)$ be the set of smooth tangent vector fields on $W$.

**Connection.** A rule $\nabla$ assigning to every open set $W$ of $M$ and all $X, Y \in \mathfrak{X}(W)$ an element $\nabla_XY \in \mathfrak{X}(W)$ is a **connection** on $M$ if for all such $W$, all $X, X', Y, Y' \in \mathfrak{X}(W)$ and all smooth $f, h : W \to \mathbb{R}$:

- (a) $\nabla_{fX + hX'}Y = f\,\nabla_XY + h\,\nabla_{X'}Y$;
- (b) $\nabla_X(Y + Y') = \nabla_XY + \nabla_XY'$ and $\nabla_X(fY) = f\,\nabla_XY + (Xf)Y$;
- (c) if $W' \subseteq W$ is open in $M$, then $\nabla_{X|_{W'}}(Y|_{W'}) = (\nabla_XY)|_{W'}$.

$\nabla_XY$ is the **covariant derivative** of $Y$ along $X$. If $W_0$ is open in $M$, using $\nabla$ only on open subsets of $W_0$ gives a connection on $W_0$, the **restriction** of $\nabla$ to $W_0$.

In (1), (2), (4) below $\nabla$ is a connection on $M$.

1. (Value at a point) Let $p \in W$ and $X, X', Y, Y' \in \mathfrak{X}(W)$. If $X(p) = X'(p)$ and $Y = Y'$ on some open $W' \subseteq W$ containing $p$, then $(\nabla_XY)(p) = (\nabla_{X'}Y')(p)$. Hence for $v \in T_pM$ and $Y \in \mathfrak{X}(W)$ we may set $\nabla_vY = (\nabla_XY)(p) \in T_pM$, where $X \in \mathfrak{X}(W)$ has $X(p) = v$; such $X$ exists. $\nabla_vY$ is linear in $v$, $\nabla_v(Y + Y') = \nabla_vY + \nabla_vY'$, and $\nabla_v(fY) = f(p)\nabla_vY + d_pf(v)Y(p)$ for smooth $f : W \to \mathbb{R}$.
2. (Christoffel symbols) For a local parametrization $\psi : U \to \mathbb{R}^N$ of $M$ and $i, j \in \{1, \dots, m\}$ there are unique functions $\Gamma^{\psi,k}_{ij} : U \to \mathbb{R}$ with $\nabla_{\partial_i^\psi}\partial_j^\psi = \sum_k (\Gamma^{\psi,k}_{ij} \circ \psi^{-1})\,\partial_k^\psi$, and they are smooth. They are the **Christoffel symbols** of $\nabla$ for $\psi$. If $O \subseteq \psi(U)$ is open in $M$, $X, Y \in \mathfrak{X}(O)$ and $X_\psi$, $Y_\psi$ have components $\xi_i$, $\eta_i$, the $k$-th component of $(\nabla_XY)_\psi$ on $\psi^{-1}(O)$ is $\sum_i \xi_i\,\partial_i\eta_k + \sum_i\sum_j \Gamma^{\psi,k}_{ij}\,\xi_i\,\eta_j$.
3. (Making connections)
   - (i) Given a local parametrization $\psi : U \to \mathbb{R}^N$ and smooth functions $\Gamma^k_{ij} : U \to \mathbb{R}$ for all $i, j, k$, there is exactly one connection on $\psi(U)$ whose Christoffel symbols for $\psi$ are these.
   - (ii) (Gluing) Let $\mathscr{W}$ be a set of open sets of $M$ with union $M$, with a connection $\nabla^W$ on each $W \in \mathscr{W}$. If for all $W, W' \in \mathscr{W}$ the restrictions of $\nabla^W$ and $\nabla^{W'}$ to $W \cap W'$ agree, there is exactly one connection on $M$ whose restriction to each $W \in \mathscr{W}$ is $\nabla^W$.
4. (Difference of two connections) If $\nabla'$ is also a connection on $M$, then for each $p \in M$ there is exactly one bilinear $A_p : T_pM \times T_pM \to T_pM$ with $\nabla_vY - \nabla'_vY = A_p(v, Y(p))$ for every open $W$ containing $p$, $Y \in \mathfrak{X}(W)$ and $v \in T_pM$.
5. (Open sets of Euclidean space) If $M$ is open in $\mathbb{R}^N$, then $(D_XY)(p) = DY(p)X(p)$, for $W \subseteq M$ open, $X, Y \in \mathfrak{X}(W)$ and $p \in W$, defines a connection $D$ on $M$, the **standard connection** of $M$. Its Christoffel symbols for the local parametrization $M \to \mathbb{R}^N$ with value $u$ at $u$ are all $0$.
:::

## 직관

평면에서는 한 점의 화살표와 이웃한 점의 화살표를 나란히 옮겨 놓고 비교할 수 있습니다. 그래서 벡터장을 어느 방향으로 미분한다는 말에 망설일 것이 없습니다. 다양체에서는 점마다 접공간이 다르므로 이웃한 두 화살표가 서로 다른 공간에 삽니다. 둘을 빼려면 두 공간을 잇는 약속이 있어야 하고, 그 약속이 접속입니다.

정의는 약속을 직접 적는 대신 미분이라면 마땅히 지킬 규칙을 적습니다. 나아가는 방향 $X$는 그 점의 화살표만 중요하므로 함수를 곱하면 그대로 밖으로 나옵니다. 미분당하는 $Y$에 함수를 곱하면 곱의 미분법에 따라 항이 하나 더 생깁니다. 이 차이 때문에 $\nabla_XY$의 한 점에서의 값은 그 점의 $X$에는 벡터 하나로만 매이고, $Y$에는 둘레에서의 모습으로 매입니다.

좌표를 잡으면 접속은 수의 표가 됩니다. 크리스토펠 기호 $\Gamma^k_{ij}$는 $i$번째 좌표 방향으로 조금 움직일 때 $j$번째 좌표 화살표가 얼마나 변하는지를 $k$번째 성분으로 적은 것입니다. (3)에 의해 이 표는 아무 매끄러운 함수로나 채울 수 있습니다. 그러므로 접속은 다양체 하나에 대단히 많고, 그 가운데 어느 것을 쓸지는 다른 근거로 골라야 합니다.

## 증명

:::idea
벡터장을 좌표 벡터장의 일차결합으로 쓰고 정의의 규칙으로 풀면 좌표의 식이 나온다. 나머지는 이 식을 읽는 것이다.
:::

:::hint
(1)에서 $p$ 둘레의 국소 매개화로 $X$를 $\partial_i^\psi$들의 일차결합으로 쓰면, (가)에 의해 $(\nabla_XY)(p)$에는 $X(p)$의 성분만 남는다.
:::

:::proof
"괄호 (n)"은 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 번호이다. $\psi : U \to \mathbb{R}^N$이 국소 매개화이고 $O \subseteq \psi(U)$가 $M$의 열린집합이면 $\psi|_{\psi^{-1}(O)}$는 $O$의 국소 매개화이고, 괄호 (5)에 의해 $X \in \mathfrak{X}(O)$는 $X_\psi$의 성분 $\xi_i$로 $O$에서 $X = \sum_i(\xi_i \circ \psi^{-1})\partial_i^\psi$로 쓰인다. $\xi_i$는 매끄럽다([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (1)). $f$가 상수함수이면 $Xf = 0$이므로 (나)에서 실수배도 밖으로 나온다.

**(1).** [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)에 의해 $\psi(0) = p$이고 상이 $W'$에 포함되는 국소 매개화 $\psi$가 있다. $\psi(U)$에서 $Y = Y'$이므로 (다)에 의해 두 값은 $\psi(U)$로 제한해 계산해도 되고, (가)에 의해
$$
(\nabla_XY)(p) = \sum_{i=1}^{m} \xi_i(0)\bigl(\nabla_{\partial_i^\psi}Y\bigr)(p)
$$
이다. $X'$으로 계산해도 $\xi_i(0)$은 $X(p) = X'(p)$의 성분이므로 같다. $v \in T_pM$이면 $q$에서의 값이 $\operatorname{proj}_{T_qM}v$인 것은 $W$ 위의 매끄러운 접벡터장이고 $p$에서의 값이 $v$이다(다양체 위의 매끄러운 접벡터장의 (7), [[orthogonal-projection|직교사영]]의 (4)의 (iii)). 따라서 $\nabla_vY$가 정해진다. 선형이라는 것은 위의 식에서, 나머지 두 식은 (나)와 $(Xf)(p) = d_pf(v)$에서 나온다.

**(2).** $\nabla_{\partial_i^\psi}\partial_j^\psi \in \mathfrak{X}(\psi(U))$이므로 이것을 $\psi$로 옮긴 벡터장의 성분이 $\Gamma^{\psi,k}_{ij}$이다. 성분은 정확히 하나로 정해지고 매끄럽다. $X$, $Y$가 진술의 것이면 (다), (가), (나)와 괄호 (5)에 의해 $O$에서
$$
\begin{aligned}
&\nabla_XY = \sum_{i=1}^{m}\sum_{j=1}^{m} (\xi_i \circ \psi^{-1}) \\
&\quad \cdot \nabla_{\partial_i^\psi}\bigl((\eta_j \circ \psi^{-1})\partial_j^\psi\bigr) \\
&= \sum_{i=1}^{m}\sum_{j=1}^{m} \bigl((\xi_i\,\partial_i\eta_j) \circ \psi^{-1}\bigr)\partial_j^\psi \\
&\quad + \sum_{i=1}^{m}\sum_{j=1}^{m}\sum_{k=1}^{m} \\
&\qquad \bigl((\xi_i\eta_j\Gamma^{\psi,k}_{ij}) \circ \psi^{-1}\bigr)\partial_k^\psi
\end{aligned}
$$
이다. $k$번째 성분을 모으면 진술의 식이다.

**(3).** (i) (2)에 의해 그런 접속은 많아야 하나이다. 열린집합 $O \subseteq \psi(U)$와 $X, Y \in \mathfrak{X}(O)$에 대하여 (2)의 식을 $k$번째 성분으로 갖는 벡터장을 $\nabla_XY$로 정한다. 성분이 매끄러우므로 이것은 $\mathfrak{X}(O)$의 원소이다. 식은 $\xi$에 대하여 함수배까지 보존하므로 (가)가 성립하고, $\eta$에 대하여 더하기를 보존한다. $fY$의 성분은 $a\eta_k$ ($a = f \circ \psi$)이고
$$
\begin{aligned}
&\sum_{i=1}^{m} \xi_i\,\partial_i(a\eta_k) \\
&= a\sum_{i=1}^{m} \xi_i\,\partial_i\eta_k + \Bigl(\sum_{i=1}^{m} \xi_i\,\partial_ia\Bigr)\eta_k
\end{aligned}
$$
이며, 오른쪽 괄호는 $(Xf) \circ \psi$이다(괄호 (2)). 따라서 (나)가 성립한다. 식은 점마다 계산되므로 (다)도 성립한다. $X = \partial_i^\psi$, $Y = \partial_j^\psi$의 성분은 상수이므로 크리스토펠 기호는 주어진 함수이다.

(ii) $O$가 $M$의 열린집합이고 $X, Y \in \mathfrak{X}(O)$이며 $p \in O$라 하자. $p \in W \in \mathscr{W}$인 $W$에 대하여 $O \cap W$로 제한한 $X$, $Y$를 $\nabla^W$로 미분한 것의 $p$에서의 값은, 가정과 (다)에 의해 $W$를 고르는 데 따르지 않는다. 이것을 $(\nabla_XY)(p)$로 정한다. $O \cap W$에서 $\nabla_XY$는 $\nabla^W$로 미분한 것과 같으므로 매끄러운 접벡터장이다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (7)). (가)–(다)는 점마다의 등식이므로 $\nabla^W$의 것에서 나온다. $W$로 제한한 것이 $\nabla^W$인 접속의 값은 (다)에 의해 위와 같아야 하므로 하나뿐이다.

**(4).** $p \in M$을 품는 상을 갖는 국소 매개화 $\psi$를 잡고 $\psi(u) = p$라 하자. $v = D\psi(u)\xi$이고 $Y_\psi$의 성분이 $\eta_j$이면 (2)의 식을 두 접속에 쓰고 뺀 것의 $k$번째 성분은
$$
\sum_{i=1}^{m}\sum_{j=1}^{m} \bigl(\Gamma^{\psi,k}_{ij} - \Gamma'^{\psi,k}_{ij}\bigr)(u)\,\xi_i\,\eta_j(u)
$$
이다. 이것은 $v$와 $Y(p)$만으로 정해지고 두 벡터에 대하여 쌍선형이다. (1)의 증명에서처럼 $T_pM$의 모든 벡터는 어떤 $Y$의 $p$에서의 값이므로 $A_p$는 하나뿐이다.

**(5).** $T_pM = \mathbb{R}^N$이고, $u$에서의 값이 $u$인 사상 $\iota : M \to \mathbb{R}^N$은 국소 매개화이며 $X_\iota = X$이다. $DY(p)X(p)$의 $k$번째 성분은 $\sum_iX_i(p)\partial_iY_k(p)$이므로, $D$는 모든 크리스토펠 기호가 $0$일 때 (3)의 (i)이 주는 접속이다.
:::

## 예시와 반례

:::example[극좌표로 본 평면의 표준 접속]
$M = \mathbb{R}^2 - \{0\}$에 표준 접속을 주고, $\psi(s, \tau) = (s\cos\tau, s\sin\tau)$를 국소 매개화가 되는 열린집합 $U \subseteq \{(s, \tau) : s > 0\}$에서 생각합시다([[riemannian-metric-examples|리만 계량의 예]]의 (2)). $Y \circ \psi$를 좌표로 미분하면 $D_{\partial_i^\psi}Y$가 되므로 $D_{\partial_i^\psi}\partial_j^\psi$를 $\psi$로 옮겨 적으면 $\partial_i\partial_j\psi$입니다. 계산하면
$$
\begin{aligned}
\partial_1\partial_1\psi &= 0, \\
\partial_1\partial_2\psi &= (-\sin\tau, \cos\tau) = s^{-1}\partial_2\psi, \\
\partial_2\partial_2\psi &= (-s\cos\tau, -s\sin\tau) \\
&= -s\,\partial_1\psi
\end{aligned}
$$
입니다. 따라서 $\Gamma^2_{12} = \Gamma^2_{21} = 1/s$, $\Gamma^1_{22} = -s$이고 나머지는 $0$입니다. 같은 접속인데도 매개화를 바꾸니 크리스토펠 기호가 $0$이 아니게 되었습니다.
:::

:::example[직선 위의 접속]
$M = \mathbb{R}^1$에서는 매끄러운 함수 $\Gamma$ 하나가 접속을 정합니다. $X = \xi e_1$, $Y = \eta e_1$이면 $\nabla_XY = \xi(\eta' + \Gamma\eta)e_1$입니다. $\Gamma$의 값이 모두 $0$이면 표준 접속이고, $\Gamma$의 값이 모두 $1$이면 $\eta(t) = \exp(-t)$인 벡터장의 공변미분이 $0$입니다.
:::

:::counterexample[리 괄호는 접속이 아니다]
$X$, $Y$에 $[X, Y]$를 주는 규칙은 (나)와 (다)를 만족합니다. 그러나 다양체 위의 벡터장의 리 괄호의 (3)에 의해 $[fX, Y] = f[X, Y] - (Yf)X$이므로 (가)가 성립하지 않습니다. $\mathbb{R}^1$에서 $X = Y = e_1$이고 $f$의 값이 $te_1$에서 $t$이면 $[fX, Y] = -e_1$이지만 $f[X, Y] = 0$입니다. $0$에서 $fX$의 값은 $0$인데 $[fX, Y]$의 값은 $0$이 아닙니다.
:::

:::counterexample[공간에서 그대로 미분하면 접벡터가 아닐 수 있다]
단위구면 $\mathbb{S}^2 = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}$의 접벡터장 $Y(x) = (-x_2, x_1, 0)$을 $\mathbb{R}^3$ 값의 사상으로 보고 $Y$ 방향으로 미분하면 $d_xY(Y(x)) = (-x_1, -x_2, 0)$입니다. $x = e_1$에서 이것은 $-e_1$이고 접공간 $T_{e_1}\mathbb{S}^2$의 원소가 아닙니다. 그래서 $d_pY(X(p))$를 $(\nabla_XY)(p)$로 정하면 $\mathbb{S}^2$ 위의 접속이 되지 않습니다.
:::

## 확인 질문

:::check[$Y(p) = 0$이면 $\nabla_vY = 0$인가?]
아닐 수 있습니다. $\mathbb{R}^1$의 표준 접속에서 $Y(te_1) = te_1$이면 $Y(0) = 0$이지만 $\nabla_{e_1}Y = e_1$입니다. $v$ 쪽은 다릅니다. $v = 0$이면 $\nabla_vY$는 $v$에 대하여 선형이므로 $0$입니다.
:::

:::check[$\nabla$와 $\nabla'$이 접속이면 $\nabla_XY + \nabla'_XY$로 정한 규칙도 접속인가? 반으로 나누면 어떤가?]
$M \ne \emptyset$이면 합은 접속이 아닙니다. $Y$에 $f$를 곱할 때 $(Xf)Y$가 두 번 나오기 때문입니다. 합을 반으로 나눈 것은 접속입니다. (가)와 (다)는 그대로이고, (나)에서 남는 항은 $(Xf)Y$의 반을 두 번 더한 것입니다.
:::
