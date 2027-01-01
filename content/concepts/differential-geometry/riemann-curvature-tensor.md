---
title: 리만 곡률
title_en: "The Riemann Curvature Tensor"
aliases: ["곡률 텐서", "리만 곡률 텐서", "공변미분의 순서 바꾸기", "Riemann curvature tensor", "curvature tensor", "curvature of the Levi-Civita connection"]
kind: theorem
field: differential-geometry
msc: ["53B20"]
level: undergrad
summary: "두 방향의 공변미분을 순서를 바꾸어 뺀 것으로 리만 곡률을 정의한다. 벡터장으로 정한 이 값이 점마다의 접벡터로만 정해진다는 것과 좌표의 식을 증명하고, 사상을 따른 공변미분의 순서를 바꿀 때에도 같은 곡률이 나온다는 것을 보인다."
requires: [smooth-manifold-in-rn, riemannian-metric, levi-civita-connection, connection-on-a-manifold, lie-bracket-on-a-manifold, smooth-map-on-a-subset, covariant-derivative-along-a-map, isometry-of-riemannian-manifolds, tangent-vector-field-on-a-manifold, symmetry-of-mixed-partial-derivatives, derivative-of-a-map-between-manifolds, connection-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Riemann curvature 절 (원고 187–229행)"
    checked: original
    note: "출처는 곡률을 2-형식으로 정의하고 R(X, Y) = ∇_[X,Y] − [∇_X, ∇_Y]라는 명제를 바로 계산하면 된다는 말과 함께 증명 없이 적는다. 이 항목의 R은 그것과 부호가 반대이다. 출처는 형식의 말로 점마다 정해짐을 얻고, 여기서는 세 자리에서 함수배가 빠져나온다는 것을 직접 계산한다."
  - ref: chua-differential-geometry
    loc: "Curvature 소절 (원고 3919–4047행)"
    checked: original
    note: "출처의 보조정리는 벡터 다발의 접속의 곡률을 이 항목과 같은 부호의 식으로 나타낸다. 평행한 벡터장이 있는지를 묻는 동기도 이 소절에 있다. 계량의 곡률을 레비치비타 접속의 곡률로 정의하는 것은 4041–4047행이다."
  - ref: bishop-riemannian-geometry
    loc: "3.11 Curvature, p.13"
    checked: original
    note: "출처는 R_XY = D_[X,Y] − D_X D_Y + D_Y D_X 로 정의하므로 이 항목의 R 과 부호가 반대이고, 부호를 반대로 정하는 저자도 있다고 적는다. 세 자리에서 함수배가 빠져나오므로 텐서장이라는 것은 계산 없이 적는다."
  - ref: martelli-geometric-topology
    loc: "1.2.7 Curvature, p.20"
    checked: original
    note: "출처는 크리스토펠 기호의 식으로 리만 텐서를 정의한다. 첨자의 순서를 맞추면 (2)의 식과 같고 부호도 같다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]], $\nabla$는 그 [[levi-civita-connection|레비치비타 접속]]이다. $\mathfrak{X}(W)$와 크리스토펠 기호 $\Gamma^k_{ij}$는 [[connection-on-a-manifold|접속]], 리 괄호 $[X, Y]$와 좌표 벡터장 $\partial_i^\psi$는 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 것이고, 분명하면 $\partial_i^\psi$를 $\partial_i$로 쓴다. 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 뜻이다.

**리만 곡률.** $W$가 $M$의 열린집합이고 $X, Y, Z \in \mathfrak{X}(W)$이면
$$
\begin{aligned}
R(X, Y)Z &= \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ \\
&\quad - \nabla_{[X, Y]}Z
\end{aligned}
$$
로 정한다. $R(X, Y)Z \in \mathfrak{X}(W)$이다. $R$를 $(M, g)$의 **리만 곡률**(Riemann curvature)이라 한다.

다음이 성립한다.

1. (점에서의 값) $p \in M$마다 세 자리 각각에 대하여 선형인 함수 $R_p : T_pM \times T_pM \times T_pM \to T_pM$이 정확히 하나 있어, $p$를 품는 $M$의 모든 열린집합 $W$와 모든 $X, Y, Z \in \mathfrak{X}(W)$에서
   $$
   \begin{aligned}
   &(R(X, Y)Z)(p) \\
   &\quad = R_p(X(p), Y(p), Z(p))
   \end{aligned}
   $$
   이다. $v, w, z \in T_pM$에 대하여 $R_p(v, w, z)$를 $R(v, w)z$로 쓴다. $R(w, v)z = -R(v, w)z$이고 $R(v, v)z = 0$이다.
2. (좌표의 식) $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이고 $\Gamma^k_{ij}$가 $\psi$에 대한 $\nabla$의 크리스토펠 기호이면
   $$
   \begin{aligned}
   &R(\partial_i, \partial_j)\partial_k \\
   &\quad = \sum_{l=1}^{m} (R^l_{ijk} \circ \psi^{-1})\,\partial_l
   \end{aligned}
   $$
   이다. 여기서 $R^l_{ijk} : U \to \mathbb{R}$는 매끄러운 함수
   $$
   \begin{aligned}
   &R^l_{ijk} = \partial_i\Gamma^l_{jk} - \partial_j\Gamma^l_{ik} \\
   &\quad + \sum_{s=1}^{m} \bigl(\Gamma^s_{jk}\Gamma^l_{is} - \Gamma^s_{ik}\Gamma^l_{js}\bigr)
   \end{aligned}
   $$
   이다.
3. (사상을 따라) $\ell$이 자연수, $Q \subseteq \mathbb{R}^\ell$이 열린집합, $f : Q \to M$이 매끄럽다고 하자. $\mathfrak{X}(f)$와 $\nabla_i$는 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 것이다.
   - (i) $V_1, V_2, V_3 \in \mathfrak{X}(f)$이면 $q$에서의 값이 $R(V_1(q), V_2(q))V_3(q)$인 사상 $R(V_1, V_2)V_3$은 $\mathfrak{X}(f)$에 든다. $Q$가 점이 둘 이상인 구간이어도 그렇다.
   - (ii) 모든 $V \in \mathfrak{X}(f)$와 $i, j \in \{1, \dots, \ell\}$에서
     $$
     \begin{aligned}
     &\nabla_i\nabla_jV - \nabla_j\nabla_iV \\
     &\quad = R(\partial_if, \partial_jf)V
     \end{aligned}
     $$
     이다. $\partial_if$가 $0$인 점이 있어도 된다.
4. (계량을 바꿀 때)
   - (i) $W_0$가 $M$의 열린집합이면 $W_0$로 제한한 계량의 리만 곡률은 $p \in W_0$에서 $R_p$이다.
   - (ii) $c > 0$이 실수이면 $cg$의 리만 곡률은 $g$의 것과 같다.
   - (iii) $(M', g')$이 차원이 $m$인 리만 다양체이고 $R'$이 그 리만 곡률이며 $F : M \to M'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이면, 모든 $p \in M$과 $v, w, z \in T_pM$에서
     $$
     \begin{aligned}
     &d_pF\bigl(R(v, w)z\bigr) \\
     &= R'(d_pF(v), \\
     &\qquad d_pF(w))\,d_pF(z)
     \end{aligned}
     $$
     이다.
5. ($0$이 되는 경우)
   - (i) $m = 1$이면 $R = 0$이다.
   - (ii) $\psi$가 $M$의 국소 매개화이고 $\psi$에 대한 $g$의 성분 $g_{ij}$가 모두 상수함수이면 $\psi$의 상의 모든 점에서 $R_p = 0$이다. 특히 $\mathbb{R}^n$의 열린집합에 유도 계량을 주면 $R = 0$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of positive dimension $m$ with a Riemannian metric $g$ and Levi-Civita connection $\nabla$.

**Riemann curvature.** For $W$ open in $M$ and $X, Y, Z \in \mathfrak{X}(W)$ put $R(X, Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X, Y]}Z \in \mathfrak{X}(W)$. We call $R$ the **Riemann curvature** of $(M, g)$.

1. (Values at points) For each $p \in M$ there is exactly one map $R_p : T_pM \times T_pM \times T_pM \to T_pM$, linear in each slot, such that $(R(X, Y)Z)(p) = R_p(X(p), Y(p), Z(p))$ for every open $W$ containing $p$ and all $X, Y, Z \in \mathfrak{X}(W)$. We write $R(v, w)z$ for $R_p(v, w, z)$. Moreover $R(w, v)z = -R(v, w)z$ and $R(v, v)z = 0$.
2. (In coordinates) If $\psi$ is a local parametrization of $M$ and $\Gamma^k_{ij}$ are the Christoffel symbols of $\nabla$ for $\psi$, then $R(\partial_i, \partial_j)\partial_k = \sum_l (R^l_{ijk} \circ \psi^{-1})\,\partial_l$, where $R^l_{ijk} = \partial_i\Gamma^l_{jk} - \partial_j\Gamma^l_{ik} + \sum_s (\Gamma^s_{jk}\Gamma^l_{is} - \Gamma^s_{ik}\Gamma^l_{js})$ is smooth.
3. (Along a map) Let $Q \subseteq \mathbb{R}^\ell$ be open and $f : Q \to M$ smooth.
   - (i) If $V_1, V_2, V_3 \in \mathfrak{X}(f)$, the map $q \to R(V_1(q), V_2(q))V_3(q)$ belongs to $\mathfrak{X}(f)$. This also holds when $Q$ is an interval with more than one point.
   - (ii) For all $V \in \mathfrak{X}(f)$ and all $i$, $j$, $\nabla_i\nabla_jV - \nabla_j\nabla_iV = R(\partial_if, \partial_jf)V$. The vectors $\partial_if$ may vanish at some points.
4. (Changing the metric)
   - (i) If $W_0$ is open in $M$, the curvature of the metric restricted to $W_0$ is $R_p$ at each $p \in W_0$.
   - (ii) For real $c > 0$ the metrics $cg$ and $g$ have the same curvature.
   - (iii) If $(M', g')$ is a Riemannian manifold of dimension $m$ with curvature $R'$ and $F : M \to M'$ is a local isometry, then $d_pF(R(v, w)z) = R'(d_pF(v), d_pF(w))\,d_pF(z)$ for all $p \in M$ and $v, w, z \in T_pM$.
5. (Vanishing)
   - (i) If $m = 1$, then $R = 0$.
   - (ii) If the components $g_{ij}$ of $g$ for a local parametrization $\psi$ are all constant, then $R_p = 0$ at every point of the image of $\psi$. In particular $R = 0$ for an open subset of $\mathbb{R}^n$ with the induced metric.
:::

## 직관

평면에서는 함수의 편도함수를 어떤 순서로 구해도 같습니다. 화살표를 미분할 때도 그렇습니다. 굽은 공간에서는 그렇지 않습니다. 화살표를 들고 동쪽으로 조금 갔다가 북쪽으로 조금 가는 것과, 북쪽으로 먼저 갔다가 동쪽으로 가는 것을 견주면 도착한 화살표의 방향이 조금 다를 수 있습니다. 그 차이를 두 걸음의 길이로 나누어 한 점에서 잰 것이 리만 곡률입니다. $R(v, w)z$는 $v$와 $w$가 이루는 작은 네모를 한 바퀴 돌 때 화살표 $z$가 어느 쪽으로 틀어지는지를 나타냅니다.

정의에는 $\nabla_{[X, Y]}Z$라는 항이 하나 더 있습니다. $X$를 따라갔다가 $Y$를 따라가는 길과 순서를 바꾼 길은 끝점부터 다를 수 있습니다. 그 틈을 메우는 항입니다. 이 항을 넣으면 벡터장을 이웃한 점에서 어떻게 늘려 놓았는지가 모두 지워지고, 그 점의 접벡터 세 개만 남습니다.

(3)은 좌표 벡터장이 없는 곳에서도 같은 일이 일어난다는 말입니다. $f$가 면을 접거나 한 점으로 눌러도 식은 그대로입니다. 그래서 곡선을 조금씩 움직이며 생기는 면에도 바로 쓸 수 있습니다.

## 증명

:::idea
세 자리 각각에서 함수를 곱하면 함수가 밖으로 빠져나온다는 것을 계산한다. 그러면 좌표 벡터장으로 전개했을 때 계수의 미분이 남지 않으므로 값이 그 점의 접벡터로만 정해진다. 사상을 따른 식은 좌표 벡터장을 $f$로 옮긴 틀로 $V$를 전개해 얻는다.
:::

:::hint
$\nabla_Y(fZ)$를 한 번 더 미분하면 $f$의 미분이 들어간 항이 네 개 나온다. 순서를 바꾼 것과 빼면 어느 것이 남는가?
:::

:::hint
(3)에서 $E_b = \partial_b^\psi \circ f$로 두고 $V = \sum_b \nu_bE_b$로 쓰라. $\nabla_jE_b$는 접속의 벡터장을 $f$로 옮긴 것들의 일차결합이다.
:::

:::proof
"괄호 (n)", "접속 (n)", "레비치비타 (n)", "공변미분 (n)"은 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]], [[connection-on-a-manifold|접속]], [[levi-civita-connection|레비치비타 접속]], [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 번호이고, (가), (나), (다)는 접속의 조건이다.

**(1).** $X, Y, Z \in \mathfrak{X}(W)$이고 $f : W \to \mathbb{R}$가 매끄럽다고 하자. 괄호 (3)과 (가), (나)에 의해 $R(X, Y)Z$는 세 자리 각각에 대하여 덧셈을 보존한다. 또 $[Y, X] = -[X, Y]$이므로 $R(Y, X)Z = -R(X, Y)Z$이다.

(첫째 자리) $[fX, Y] = f[X, Y] - (Yf)X$이므로
$$
\begin{aligned}
&R(fX, Y)Z \\
&= f\,\nabla_X\nabla_YZ - \nabla_Y(f\,\nabla_XZ) \\
&\quad - f\,\nabla_{[X, Y]}Z + (Yf)\nabla_XZ \\
&= f\,R(X, Y)Z
\end{aligned}
$$
이다. $\nabla_Y(f\,\nabla_XZ) = f\,\nabla_Y\nabla_XZ + (Yf)\nabla_XZ$이기 때문이다. 둘째 자리는 $R(X, fY)Z = -R(fY, X)Z$에서 따라 나온다.

(셋째 자리) (나)를 두 번 쓰면
$$
\begin{aligned}
&\nabla_X\nabla_Y(fZ) \\
&= \nabla_X\bigl(f\,\nabla_YZ + (Yf)Z\bigr) \\
&= f\,\nabla_X\nabla_YZ + (Xf)\nabla_YZ \\
&\quad + (Yf)\nabla_XZ + X(Yf)\,Z
\end{aligned}
$$
이다. 가운데 두 항의 합은 $X$와 $Y$를 바꾸어도 같으므로
$$
\begin{aligned}
&\nabla_X\nabla_Y(fZ) - \nabla_Y\nabla_X(fZ) \\
&= f\bigl(\nabla_X\nabla_YZ - \nabla_Y\nabla_XZ\bigr) \\
&\quad + \bigl(X(Yf) - Y(Xf)\bigr)Z
\end{aligned}
$$
이다. 괄호 (4)에 의해 마지막 항은 $([X, Y]f)Z$이고, $\nabla_{[X, Y]}(fZ) = f\,\nabla_{[X, Y]}Z + ([X, Y]f)Z$를 빼면 $R(X, Y)(fZ) = f\,R(X, Y)Z$이다.

(점마다) $p \in M$을 상에 품는 국소 매개화 $\psi$를 하나 잡는다. $v, w, z \in T_pM$을 기저 $\partial_1(p), \dots, \partial_m(p)$로 $v = \sum_i v_i\partial_i(p)$, $w = \sum_j w_j\partial_j(p)$, $z = \sum_k z_k\partial_k(p)$로 쓰고
$$
\begin{aligned}
&R_p(v, w, z) = \sum_{i=1}^{m}\sum_{j=1}^{m}\sum_{k=1}^{m} v_iw_jz_k \\
&\qquad \cdot (R(\partial_i, \partial_j)\partial_k)(p)
\end{aligned}
$$
로 정한다. 이것은 세 자리 각각에 대하여 선형이다. $W$가 $p$를 품는 열린집합이고 $X, Y, Z \in \mathfrak{X}(W)$라 하자. $W_1 = W \cap \psi(U)$에서 괄호 (5)에 의해 $X = \sum_i x_i\partial_i$, $Y = \sum_j y_j\partial_j$, $Z = \sum_k z_k\partial_k$인 매끄러운 함수 $x_i$, $y_j$, $z_k : W_1 \to \mathbb{R}$가 있다. (다)와 괄호 (6)의 (ii)에 의해 $R(X, Y)Z$를 $W_1$로 제한한 것은 제한한 벡터장으로 계산한 것과 같다. 세 자리에서 함수가 빠져나오므로 $W_1$에서 $R(X, Y)Z = \sum_{i,j,k} x_iy_jz_k\,R(\partial_i, \partial_j)\partial_k$이고, $p$에서의 값은 $R_p(X(p), Y(p), Z(p))$이다.

$v \in T_pM$은 모두 어떤 $X \in \mathfrak{X}(M)$의 $p$에서의 값이므로([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)에서 $a = v$) $R_p$는 하나뿐이다. $R(Y, X)Z = -R(X, Y)Z$에서 $R(w, v)z = -R(v, w)z$이고, $w = v$를 넣으면 $R(v, v)z = 0$이다.

**(2).** $\Gamma^k_{ij}$를 $\psi(U)$ 위의 함수로 볼 때도 같은 글자로 쓴다. 괄호 (5)에 의해 그 $\partial_i$에 따른 도함수는 편도함수이고 $[\partial_i, \partial_j] = 0$이다. 접속 (2)에서 $\nabla_{\partial_j}\partial_k = \sum_s \Gamma^s_{jk}\partial_s$이므로
$$
\begin{aligned}
&\nabla_{\partial_i}\nabla_{\partial_j}\partial_k \\
&= \sum_{l=1}^{m} (\partial_i\Gamma^l_{jk})\partial_l + \sum_{s=1}^{m} \Gamma^s_{jk}\nabla_{\partial_i}\partial_s \\
&= \sum_{l=1}^{m} \Bigl(\partial_i\Gamma^l_{jk} + \sum_{s=1}^{m} \Gamma^s_{jk}\Gamma^l_{is}\Bigr)\partial_l
\end{aligned}
$$
이다. $i$와 $j$를 바꾼 것을 빼면 된다. 크리스토펠 기호가 매끄러우므로 $R^l_{ijk}$도 매끄럽다.

**(3).** $q \in Q$라 하자. $f(q)$를 상에 품는 국소 매개화 $\psi$를 잡고, $q$를 품으며 $f(Q') \subseteq \psi(U)$인 $Q$의 조각 $Q'$을 잡는다. $c = \psi^{-1} \circ f|_{Q'}$의 성분을 $c_1, \dots, c_m$이라 하고 $E_b = \partial_b^\psi \circ f|_{Q'}$이라 하자. 공변미분 (2)에 의해 $f|_{Q'}$을 따른 벡터장은 모두 매끄러운 함수를 계수로 하는 $E_1, \dots, E_m$의 일차결합이고, $\partial_if = \sum_a (\partial_ic_a)E_a$이다.

(i) $V_1, V_2, V_3$의 계수를 $\alpha_i$, $\beta_j$, $\gamma_k$라 하면 (1), (2)에 의해 $Q'$에서
$$
\begin{aligned}
&R(V_1, V_2)V_3 \\
&= \sum_{i,j,k,l} \alpha_i\beta_j\gamma_k\,(R^l_{ijk} \circ c)\,E_l
\end{aligned}
$$
이므로 매끄럽다. 매끄러운 것은 점마다 가까이에서 확인하면 되고([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (7)), 값은 접공간에 든다.

(ii) $V|_{Q'} = \sum_b \nu_bE_b$라 하자. 공변미분 (1)의 (가)를 두 번 쓰면
$$
\begin{aligned}
&\nabla_i\nabla_jV \\
&= \sum_{b=1}^{m} \bigl((\partial_i\partial_j\nu_b)E_b + (\partial_j\nu_b)\nabla_iE_b \\
&\qquad + (\partial_i\nu_b)\nabla_jE_b + \nu_b\nabla_i\nabla_jE_b\bigr)
\end{aligned}
$$
이다. 이계 편도함수는 순서를 바꾸어도 같으므로([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)) 앞의 세 항의 합은 $i$와 $j$를 바꾸어도 같다. 따라서
$$
\begin{aligned}
&\nabla_i\nabla_jV - \nabla_j\nabla_iV \\
&= \sum_{b=1}^{m} \nu_b\bigl(\nabla_i\nabla_jE_b - \nabla_j\nabla_iE_b\bigr)
\end{aligned}
$$
이다.

공변미분 (1)의 (다)와 접속 (1)에 의해, $\psi(U)$ 위의 모든 벡터장 $Y$에서
$$
\begin{aligned}
&\nabla_i(Y \circ f) \\
&\quad = \sum_{a=1}^{m} (\partial_ic_a)\,(\nabla_{\partial_a}Y) \circ f
\end{aligned}
$$
이다. 이것을 $Y = \partial_b$와 $Y = \nabla_{\partial_a}\partial_b$에 쓰면
$$
\begin{aligned}
&\nabla_i\nabla_jE_b \\
&= \sum_{a=1}^{m} (\partial_i\partial_jc_a)\,(\nabla_{\partial_a}\partial_b) \circ f \\
&\quad + \sum_{a=1}^{m}\sum_{d=1}^{m} (\partial_jc_a)(\partial_ic_d) \\
&\qquad\quad \cdot (\nabla_{\partial_d}\nabla_{\partial_a}\partial_b) \circ f
\end{aligned}
$$
이다. 첫 합은 $i$와 $j$를 바꾸어도 같다. $i$와 $j$를 바꾼 둘째 합에서 $a$와 $d$의 이름을 서로 바꾸어 빼고 $[\partial_d, \partial_a] = 0$을 쓰면
$$
\begin{aligned}
&\nabla_i\nabla_jE_b - \nabla_j\nabla_iE_b \\
&= \sum_{a=1}^{m}\sum_{d=1}^{m} (\partial_ic_d)(\partial_jc_a) \\
&\qquad\quad \cdot (R(\partial_d, \partial_a)\partial_b) \circ f \\
&= R(\partial_if, \partial_jf)E_b
\end{aligned}
$$
이다. 마지막 등식은 (1)의 선형성이다. $\nu_b$를 곱해 더하면 된다.

**(4).** (i) 제한한 계량의 접속은 $\nabla$를 제한한 것이므로(레비치비타 (5)의 (i)) 정의에서 나온다. (ii) $cg$의 접속은 $\nabla$이고(레비치비타 (5)의 (ii)) $R$의 정의에는 접속과 리 괄호만 있다.

(iii) 레비치비타 (5)의 (iii)에 의해 $p$를 상에 품고 $F \circ \psi$도 $M'$의 국소 매개화인 $\psi$가 있으며, 두 매개화에 대한 크리스토펠 기호가 같다. (2)에 의해 두 $R^l_{ijk}$도 같다. $\psi(u) = p$이면 $d_pF(\partial_i^\psi(p)) = D(F \circ \psi)(u)e_i = \partial_i^{F \circ \psi}(F(p))$이다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (7)). 따라서 $v$, $w$, $z$가 $\partial_i(p)$, $\partial_j(p)$, $\partial_k(p)$일 때 등식이 성립하고, 양쪽이 세 자리에 대하여 선형이므로 모든 $v$, $w$, $z$에서 성립한다.

**(5).** (i) $T_pM$은 벡터 $b$ 하나로 생성되고 $R(\alpha b, \beta b)z = \alpha\beta R(b, b)z = 0$이다. (ii) 레비치비타 (4)에 의해 $\psi$에 대한 크리스토펠 기호가 모두 $0$이므로 (2)에서 $R^l_{ijk} = 0$이다. $\mathbb{R}^n$의 열린집합에서는 $u$에서의 값이 $u$인 국소 매개화에 대하여 유도 계량의 성분이 상수이다.
:::

## 예시와 반례

:::example[극좌표 꼴의 계량]
$g = dr^2 + f(r)^2d\theta^2$, 곧 $g_{11} = 1$, $g_{12} = 0$, $g_{22} = f(r)^2$이면 $0$이 아닐 수 있는 기호는 $\Gamma^1_{22} = -ff'$, $\Gamma^2_{12} = \Gamma^2_{21} = f'/f$입니다([[connection-examples|접속과 평행 운반의 예]]의 (2)). (2)에서
$$
\begin{aligned}
R^1_{122} &= \partial_1\Gamma^1_{22} - \Gamma^2_{12}\Gamma^1_{22} \\
&= -(ff')' + (f')^2 \\
&= -ff''
\end{aligned}
$$
입니다. $f(r) = r$이면 평면의 극좌표이고 이 값은 $0$입니다. 크리스토펠 기호는 $0$이 아니지만 곡률은 $0$입니다. $f(r) = \sin r$이면 $(\sin r)^2$입니다.
:::

:::example[평평한 공간과 곡선들의 모임]
$\mathbb{R}^n$에서는 $\nabla_i$가 보통의 편미분이므로 (3)은 $\partial_i\partial_jV = \partial_j\partial_iV$가 됩니다. 일반 다양체에서 $f(t, s)$가 곡선들의 모임이고 $V = \partial_tf$이면 (3)은 $\nabla_s\nabla_t\partial_tf$와 $\nabla_t\nabla_s\partial_tf$의 차이가 $R(\partial_sf, \partial_tf)\partial_tf$라는 식입니다.
:::

:::counterexample[괄호 항을 빼면 점마다 정해지지 않는다]
$\mathbb{R}^2$에 유도 계량을 주고 $X = e_1$, $Y(x) = x_1e_2$, $Z(x) = x_2e_1$이라 합시다. $\nabla$는 보통의 미분입니다. $\nabla_YZ = x_1e_1$이고 $\nabla_XZ = 0$이므로 $\nabla_X\nabla_YZ - \nabla_Y\nabla_XZ = e_1$입니다. 원점에서 $Y$와 $Z$는 모두 $0$인데 이 값은 $0$이 아닙니다. $[X, Y] = e_2$이고 $\nabla_{[X, Y]}Z = e_1$이므로 이것을 빼면 비로소 $0$이 됩니다.
:::

:::counterexample[접속의 식은 세 자리에서 선형이 아니다]
$\nabla_XZ$는 $Z$ 자리에서 함수를 그대로 내보내지 않습니다. 그래서 $Z$가 한 점에서 $0$이어도 그 점에서 $\nabla_XZ$는 $0$이 아닐 수 있습니다. 앞의 반례의 $Z$가 원점에서 그렇습니다. 두 번 미분해서 뺀 $R(X, Y)Z$에서는 $Z$가 한 점에서 $0$이면 그 점의 값도 $0$입니다.
:::

## 확인 질문

:::check[(3)에서 $f$가 상수 사상이면 식은 무엇을 말하는가?]
$\partial_if = 0$이므로 오른쪽은 $0$입니다. $V$는 한 접공간 $T_pM$에 값을 갖는 매끄러운 사상이고 $\nabla_iV$는 보통의 편도함수 $\partial_iV$이므로, 식은 편미분의 순서를 바꿀 수 있다는 말입니다.
:::

:::check[$cg$의 $R$이 $g$의 것과 같은데, 크기를 바꾸어도 굽은 정도가 같다는 뜻인가?]
아닙니다. $R(v, w)z$는 접벡터 셋을 접벡터로 보내는 규칙이고 이 규칙이 같다는 말입니다. 굽은 정도를 수로 나타내려면 계량으로 길이를 재어 나누어야 하고, 그때 $c$가 들어옵니다. 구면을 두 배로 키우면 $R$의 식은 그대로지만 단위 길이의 접벡터가 달라집니다.
:::
