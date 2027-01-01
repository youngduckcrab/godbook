---
title: 다양체 위의 벡터장의 리 괄호
title_en: Lie Bracket of Vector Fields on a Manifold
aliases: [접벡터장의 리 괄호, 좌표 벡터장, Lie bracket on a manifold, coordinate vector fields]
kind: definition
field: differential-geometry
msc: ["53B05", "58A05"]
level: undergrad
summary: 다양체의 두 접벡터장을 서로의 방향으로 미분해 뺀 것이 다시 접벡터장임을 보이고, 이것을 리 괄호라 한다. 매개화로 옮기면 유클리드 공간의 리 괄호가 되고, 함수를 두 벡터장으로 차례로 미분할 때 생기는 차가 괄호를 따른 미분이다.
requires: [smooth-manifold-in-rn, smooth-map-on-a-subset, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, derivative-of-a-map-between-manifolds, tangent-vector-field-on-a-manifold, lie-bracket-of-vector-fields, symmetry-of-mixed-partial-derivatives, differentiation-rules-in-rn, finite-sum-of-reals, standard-basis, unit-sphere-in-rn]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "The tangent bundle 소절 (원고 943–1018행), Lie bracket 과 Lie algebra 의 정의"
    checked: original
    note: "출처의 다양체는 좌표 조각으로 정한 추상적인 다양체이고, 벡터장을 함수에 작용하는 미분으로 본 뒤 괄호를 XY − YX 에 대응하는 벡터장으로 정한다. 이 항목은 ℝᴺ 안의 다양체에서 점마다의 식을 정의로 삼고, 출처의 정의와 같은 것임을 (4)로 증명한다. 출처는 야코비 항등식의 증명을 연습문제로 남긴다. 이 항목은 매개화로 옮겨 ℝⁿ 의 벡터장의 야코비 항등식에서 얻는다. (6)의 가정은 출처가 F-related 라 부르는 관계이다(원고 930–941행)."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 직관의 지나친 일반 문장 셋과 출처 메모의 증명 유무를 고쳤다. 지휘자가 진술·증명과 반례를 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 미분 $d_pf$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이다. 매끄러운 접벡터장과, 접벡터장 $X$를 국소 매개화 $\psi$로 옮긴 벡터장 $X_\psi$는 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 것이다. 곧 $D\psi(u)X_\psi(u) = X(\psi(u))$이다. $\mathbb{R}^m$의 열린집합 위의 벡터장의 리 괄호와, 벡터장 $\xi$를 따른 함수의 도함수 $L_\xi$는 [[lie-bracket-of-vector-fields|벡터장의 리 괄호]]의 것이다. $\sum$은 [[finite-sum-of-reals|유한 개 실수의 합]]의 것이고 벡터의 합에도 쓴다.

$N$은 자연수, $m$은 $m \ge 1$인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이고, $W \subseteq M$은 $M$에서 열린집합이다. $W$는 그 자체로 $m$차원 다양체이고, $p \in W$이면 $T_pW = T_pM$이다. $X$, $Y$, $Z$는 $W$ 위의 매끄러운 접벡터장이고 $f, g : W \to \mathbb{R}$는 매끄럽다. $\psi : U \to \mathbb{R}^N$은 $\psi(U) \subseteq W$인 $M$의 $m$차원 국소 매개화이다.

**벡터장을 따른 미분.** $p \in W$에서
$$
(Xf)(p) = d_pf(X(p))
$$
로 정한 함수 $Xf : W \to \mathbb{R}$를 $X$를 따른 $f$의 **도함수**라 한다. $fX$는 $p$에서의 값이 $f(p)X(p)$인 접벡터장이고, $Xf$는 함수이다.

**리 괄호.** $X$와 $Y$를 $W$에서 $\mathbb{R}^N$으로 가는 사상으로 보고 $p \in W$에서
$$
\begin{aligned}
[X, Y](p) &= d_pY(X(p)) \\
&\quad - d_pX(Y(p))
\end{aligned}
$$
로 정한다. $[X, Y] : W \to \mathbb{R}^N$을 $X$와 $Y$의 **리 괄호**(Lie bracket)라 한다.

**좌표 벡터장.** $i \in \{1, \dots, m\}$과 $u \in U$에서
$$
\partial_i^\psi(\psi(u)) = D\psi(u)e_i
$$
로 정한 사상 $\partial_i^\psi : \psi(U) \to \mathbb{R}^N$을 $\psi$의 $i$번째 **좌표 벡터장**(coordinate vector field)이라 한다. $e_i$는 [[standard-basis|표준기저]]의 원소이다.

다음이 성립한다.

1. (괄호는 접벡터장이다) $[X, Y]$는 $W$ 위의 매끄러운 접벡터장이고, $U$에서
   $$
   [X, Y]_\psi = [X_\psi, Y_\psi]
   $$
   이다. 오른쪽은 $\mathbb{R}^m$의 열린집합 $U$ 위의 벡터장의 리 괄호이다.
2. (함수의 도함수) $Xf$는 매끄럽고 $U$에서 $(Xf) \circ \psi = L_{X_\psi}(f \circ \psi)$이다. $\alpha$가 실수이면
   $$
   \begin{aligned}
   X(f + g) &= Xf + Xg, \\
   X(\alpha f) &= \alpha\,Xf, \\
   X(fg) &= (Xf)g + f\,Xg, \\
   (X + Y)f &= Xf + Yf, \\
   (gX)f &= g\,Xf
   \end{aligned}
   $$
   이다.
3. (계산 규칙) $[X, Y]$는 $X$와 $Y$ 각각에 대하여 $\mathbb{R}$ 위에서 선형이고 $[Y, X] = -[X, Y]$이다. 또
   $$
   \begin{aligned}
   &[X, [Y, Z]] + [Y, [Z, X]] \\
   &\quad + [Z, [X, Y]] = 0
   \end{aligned}
   $$
   이고(야코비 항등식),
   $$
   \begin{aligned}
   [X, fY] &= f[X, Y] + (Xf)Y, \\
   [fX, Y] &= f[X, Y] - (Yf)X
   \end{aligned}
   $$
   이다.
4. (함수를 미분하는 차례) 모든 매끄러운 $f : W \to \mathbb{R}$에서
   $$
   X(Yf) - Y(Xf) = [X, Y]f
   $$
   이다. 거꾸로 모든 매끄러운 $f : W \to \mathbb{R}$에서 $X(Yf) - Y(Xf) = Zf$이면 $Z = [X, Y]$이다.
5. (좌표 벡터장) $\partial_i^\psi$는 $\psi(U)$ 위의 매끄러운 접벡터장이고, $f$를 $\psi(U)$로 제한해 미분하면 $U$에서 $(\partial_i^\psi f) \circ \psi = \partial_i(f \circ \psi)$이다. $i, j \in \{1, \dots, m\}$이면 $[\partial_i^\psi, \partial_j^\psi] = 0$이다. $X_\psi$의 $i$번째 성분을 $\xi_i$라 하면 $\psi(U)$에서
   $$
   X = \sum_{i=1}^{m} (\xi_i \circ \psi^{-1})\,\partial_i^\psi
   $$
   이고, $Y_\psi$의 $i$번째 성분을 $\eta_i$라 하면 $[X, Y]_\psi$의 $k$번째 성분은
   $$
   \sum_{i=1}^{m} \bigl(\xi_i\,\partial_i\eta_k - \eta_i\,\partial_i\xi_k\bigr)
   $$
   이다.
6. (사상으로 이어진 벡터장) $P \subseteq \mathbb{R}^{N'}$이 차원이 $1$ 이상인 다양체이고 $F : W \to P$가 매끄러우며, $X^*$, $Y^*$가 $P$ 위의 매끄러운 접벡터장이고 모든 $p \in W$에서
   $$
   \begin{aligned}
   d_pF(X(p)) &= X^*(F(p)), \\
   d_pF(Y(p)) &= Y^*(F(p))
   \end{aligned}
   $$
   라 하자. 그러면 모든 $p \in W$에서 $d_pF([X, Y](p)) = [X^*, Y^*](F(p))$이다. 특히 다음이 성립한다.
   - (i) (미분동형) $h : W \to P$가 매끄러운 미분동형이면 $h_*[X, Y] = [h_*X, h_*Y]$이다. $h_*X$는 $h$로 옮긴 접벡터장, 곧 $(h_*X)(h(p)) = d_ph(X(p))$인 것이다.
   - (ii) (제한) $L \subseteq W$가 차원이 $1$ 이상인 다양체이고 모든 $p \in L$에서 $X(p)$와 $Y(p)$가 $T_pL$에 들면, $X|_L$과 $Y|_L$은 $L$ 위의 매끄러운 접벡터장이고 $[X|_L, Y|_L] = [X, Y]|_L$이다. $L$이 $W$의 열린 부분집합이면 이 가정은 늘 성립한다.
7. (유클리드 공간의 열린집합) $m = N$이면 $W$는 $\mathbb{R}^N$의 열린집합이고, 여기서 정한 $[X, Y]$와 $Xf$는 벡터장의 리 괄호의 $[X, Y]$, $L_Xf$와 같다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of dimension $m \ge 1$, $W$ an open subset of $M$, $X$, $Y$, $Z$ smooth tangent vector fields on $W$, and $f, g : W \to \mathbb{R}$ smooth. Let $\psi : U \to \mathbb{R}^N$ be a local parametrization of $M$ with $\psi(U) \subseteq W$, and let $X_\psi$ be the field on $U$ with $D\psi(u)X_\psi(u) = X(\psi(u))$.

The **derivative** of $f$ along $X$ is $(Xf)(p) = d_pf(X(p))$. Regarding $X$, $Y$ as maps $W \to \mathbb{R}^N$, the **Lie bracket** of $X$ and $Y$ is
$$
\begin{aligned}
[X, Y](p) &= d_pY(X(p)) \\
&\quad - d_pX(Y(p)).
\end{aligned}
$$
The $i$-th **coordinate vector field** of $\psi$ is $\partial_i^\psi : \psi(U) \to \mathbb{R}^N$, $\partial_i^\psi(\psi(u)) = D\psi(u)e_i$.

1. $[X, Y]$ is a smooth tangent vector field on $W$, and $[X, Y]_\psi = [X_\psi, Y_\psi]$, the bracket of vector fields on the open set $U \subseteq \mathbb{R}^m$.
2. $Xf$ is smooth and $(Xf) \circ \psi = L_{X_\psi}(f \circ \psi)$. For real $\alpha$: $X(f + g) = Xf + Xg$, $X(\alpha f) = \alpha\,Xf$, $X(fg) = (Xf)g + f\,Xg$, $(X + Y)f = Xf + Yf$, $(gX)f = g\,Xf$.
3. The bracket is $\mathbb{R}$-linear in each argument, $[Y, X] = -[X, Y]$, and the Jacobi identity
   $$
   \begin{aligned}
   &[X, [Y, Z]] + [Y, [Z, X]] \\
   &\quad + [Z, [X, Y]] = 0
   \end{aligned}
   $$
   holds. Moreover $[X, fY] = f[X, Y] + (Xf)Y$ and $[fX, Y] = f[X, Y] - (Yf)X$.
4. $X(Yf) - Y(Xf) = [X, Y]f$ for every smooth $f : W \to \mathbb{R}$. Conversely, if $X(Yf) - Y(Xf) = Zf$ for every smooth $f : W \to \mathbb{R}$, then $Z = [X, Y]$.
5. $\partial_i^\psi$ is a smooth tangent vector field on $\psi(U)$, $(\partial_i^\psi f) \circ \psi = \partial_i(f \circ \psi)$ on $U$, and $[\partial_i^\psi, \partial_j^\psi] = 0$. If $\xi_i$, $\eta_i$ are the components of $X_\psi$, $Y_\psi$, then $X = \sum_{i=1}^{m} (\xi_i \circ \psi^{-1})\,\partial_i^\psi$ on $\psi(U)$, and the $k$-th component of $[X, Y]_\psi$ is $\sum_{i=1}^{m} (\xi_i\,\partial_i\eta_k - \eta_i\,\partial_i\xi_k)$.
6. Let $P$ be a manifold of dimension at least $1$, $F : W \to P$ smooth, and $X^*$, $Y^*$ smooth tangent vector fields on $P$ with $d_pF(X(p)) = X^*(F(p))$ and $d_pF(Y(p)) = Y^*(F(p))$ for all $p \in W$. Then $d_pF([X, Y](p)) = [X^*, Y^*](F(p))$ for all $p \in W$. In particular:
   - (i) if $h : W \to P$ is a smooth diffeomorphism, then $h_*[X, Y] = [h_*X, h_*Y]$;
   - (ii) if $L \subseteq W$ is a manifold of dimension at least $1$ and $X(p), Y(p) \in T_pL$ for all $p \in L$, then $X|_L$, $Y|_L$ are smooth tangent vector fields on $L$ and $[X|_L, Y|_L] = [X, Y]|_L$. The hypothesis always holds when $L$ is an open subset of $W$.
7. If $m = N$, then $W$ is open in $\mathbb{R}^N$, and $[X, Y]$ and $Xf$ agree with the Lie bracket and the derivative $L_Xf$ of vector fields on an open subset of Euclidean space.
:::

## 직관

둥근 지구 위에서 바람 $Y$를 재며 바람 $X$를 따라 움직인다고 해 봅시다. $Y$의 화살표는 자리마다 길이도 방향도 달라지므로 움직이는 동안 변합니다. 그 변하는 빠르기가 $d_pY(X(p))$입니다. 그런데 화살표가 늘 땅에 붙어 있더라도 이 빠르기는 땅에 붙어 있지 않을 수 있습니다. 땅 자체가 휘어 있어서, 화살표가 땅에 붙어 있으려면 걷는 동안 땅속 쪽으로 기울어야 하는 일이 생기기 때문입니다.

$d_pX(Y(p))$에도 같은 일이 일어납니다. $X$를 따라 걸으며 $Y$를 볼 때와 $Y$를 따라 걸으며 $X$를 볼 때, 땅이 휜 탓에 생기는 몫은 똑같습니다. 매개화로 옮기면 그 몫은 $\psi$를 두 번 미분한 항에 들어 있고, 두 번 미분하는 차례를 바꾸어도 값이 같습니다. 그래서 둘을 빼면 땅을 벗어나는 몫이 지워지고 접벡터가 남습니다. (1)이 말하는 것이 이것입니다.

(4)는 $\mathbb{R}^N$ 안에 놓인 모양을 쓰지 않고 괄호를 알아보는 방법입니다. 함수를 $Y$로 미분하고 $X$로 미분한 것과, 차례를 바꾸어 미분한 것의 차이가 괄호를 따른 미분입니다. 좌표 방향 둘로 미분할 때는 차례를 바꾸어도 값이 같으므로 좌표 벡터장끼리의 괄호는 $0$입니다.

기호 둘을 구별해야 합니다. $fX$는 화살표의 길이를 $f$배 한 벡터장이고, $Xf$는 함수를 $X$의 방향으로 미분한 함수입니다.

## 증명

:::idea
$X \circ \psi = D\psi \cdot X_\psi$와 $Y \circ \psi = D\psi \cdot Y_\psi$를 미분한다. $\psi$를 두 번 미분한 항은 $X$와 $Y$에 대하여 대칭이어서 뺄 때 없어진다. 나머지 주장은 (1)로 $\mathbb{R}^m$의 벡터장의 것을 옮기거나, 접벡터장이 함수를 미분하는 방식으로 정해진다는 것에서 얻는다.
:::

:::hint
$Y(\psi(u))$를 $\partial_j\psi(u)$들의 일차결합으로 적고, $X_\psi(u)$의 방향으로 미분한다.
:::

:::hint
(6)에서 $f : P \to \mathbb{R}$에 대하여 $X(f \circ F)$를 $X^*f$로 나타내 본다. $f$에는 좌표 함수를 넣는다.
:::

:::proof
"매개 (n)"은 국소 매개화, 그래프, 방정식, "미분 (n)"은 다양체 사이의 사상의 미분, "괄호 (n)"은 벡터장의 리 괄호의 번호이다. 실숫값 함수 $f$에는 $f$와 $\mathbb{R}^1$로 가는 사상 $fe_1$을 같은 것으로 보고 미분의 번호들을 쓴다. $W$는 ℝᴺ 안의 매끄러운 다양체의 (2)에 의해 $m$차원 다양체이고, 다양체의 접공간의 (5)에 의해 $T_pW = T_pM$이다. $W$의 모든 점의 근방에 상이 $W$에 포함되는 $M$의 국소 매개화가 있고(매개 (6)), 그것은 $W$의 국소 매개화이다.

$\xi = X_\psi$, $\eta = Y_\psi$라 하자. 둘은 $U$에서 $\mathbb{R}^m$으로 가는 매끄러운 사상이다(다양체 위의 매끄러운 접벡터장의 (1)).

**(1).** $u \in U$이고 $p = \psi(u)$라 하자. $X(p) = D\psi(u)\xi(u)$이므로 미분 (7)에 의해
$$
d_pY(X(p)) = D(Y \circ \psi)(u)\,\xi(u)
$$
이다. $Y \circ \psi = \sum_{j=1}^{m} \eta_j\,\partial_j\psi$이므로, [[differentiation-rules-in-rn|전미분의 규칙]]의 (4)로 $\xi(u)$ 방향으로 미분하면
$$
\begin{aligned}
&d_pY(X(p)) \\
&\quad = D\psi(u)\,D\eta(u)\,\xi(u) \\
&\qquad + \sum_{i=1}^{m}\sum_{j=1}^{m} \xi_i(u)\,\eta_j(u)\,\partial_i\partial_j\psi(u)
\end{aligned}
$$
이다. $X$와 $Y$의 자리를 바꾸면
$$
\begin{aligned}
&d_pX(Y(p)) \\
&\quad = D\psi(u)\,D\xi(u)\,\eta(u) \\
&\qquad + \sum_{i=1}^{m}\sum_{j=1}^{m} \eta_i(u)\,\xi_j(u)\,\partial_i\partial_j\psi(u)
\end{aligned}
$$
이다. $\psi$의 성분마다 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)를 쓰면 $\partial_i\partial_j\psi = \partial_j\partial_i\psi$이므로 두 이중합은 같다. 두 식을 빼면
$$
\begin{aligned}
&[X, Y](\psi(u)) \\
&\quad = D\psi(u)\bigl(D\eta(u)\xi(u) \\
&\qquad\qquad - D\xi(u)\eta(u)\bigr) \\
&\quad = D\psi(u)\,[\xi, \eta](u)
\end{aligned}
$$
이다. 따라서 $[X, Y](p) \in \operatorname{Ran} D\psi(u) = T_pM$이다. 오른쪽은 $u$의 매끄러운 사상이므로 $[X, Y] \circ \psi$는 매끄럽고, 매개 (5)에 의해 $[X, Y]$는 매끄럽다. $D\psi(u)$가 단사이므로 $[X, Y]_\psi = [\xi, \eta]$이다.

**(2).** $p = \psi(u)$이면 미분 (7)에 의해 $(Xf)(p) = d_pf(D\psi(u)\xi(u)) = D(f \circ \psi)(u)\xi(u)$이고, 이것은 $L_\xi(f \circ \psi)(u)$이다. 이 함수는 $u$의 매끄러운 함수이므로 매개 (5)에 의해 $Xf$는 매끄럽다. 처음 세 등식은 $f \circ \psi$와 $g \circ \psi$를 $\xi(u)$ 방향으로 미분한 것에 전미분의 규칙의 (6)과 (4)를 쓴 것이고, 나머지 둘은 $d_pf$가 선형이라는 것이다.

**(3).** $W$ 위의 두 접벡터장은, $\psi(U) \subseteq W$인 모든 국소 매개화 $\psi$로 옮긴 벡터장이 같으면 서로 같다. 옮기기의 정의에서 $(X + Y)_\psi = X_\psi + Y_\psi$이고 $(fX)_\psi = (f \circ \psi)X_\psi$이다. 그러므로 (1)과 (2)에 의해 선형, $[Y, X] = -[X, Y]$, 야코비 항등식, $[X, fY]$의 식은 모두 $U$ 위의 벡터장에 대한 괄호 (1)에서 나온다. 끝으로
$$
\begin{aligned}
[fX, Y] &= -[Y, fX] \\
&= -f[Y, X] - (Yf)X \\
&= f[X, Y] - (Yf)X
\end{aligned}
$$
이다.

**(4).** $a = f \circ \psi$라 하자. (2)를 두 번 쓰면 $(X(Yf)) \circ \psi = L_\xi(L_\eta a)$이고 $(Y(Xf)) \circ \psi = L_\eta(L_\xi a)$이다. 괄호 (2)에 의해 둘의 차는 $L_{[\xi, \eta]}a$이고, (1)과 (2)에 의해 이것은 $([X, Y]f) \circ \psi$이다. $W$는 이런 $\psi$의 상으로 덮이므로 등식이 성립한다.

거꾸로 모든 $f$에서 $X(Yf) - Y(Xf) = Zf$이면 모든 $f$에서 $Zf = [X, Y]f$이다. $j \in \{1, \dots, N\}$이고 $f$가 $x$를 $x_j$로 보내는 함수를 $W$로 제한한 것이면, $f$는 선형사상의 제한이므로 미분 (1)에 의해 $d_pf(v) = v_j$이다. 따라서 $Z$와 $[X, Y]$의 $j$번째 성분이 같다. $j$는 아무것이나 되므로 $Z = [X, Y]$이다.

**(5).** $\partial_i^\psi = \partial_i\psi \circ \psi^{-1}$이고 $\psi^{-1} : \psi(U) \to U$는 매끄러우므로(매개 (3)) $\partial_i^\psi$는 매끄럽다. 그 값 $D\psi(u)e_i$는 $T_{\psi(u)}M$에 든다. 정의에서 $(\partial_i^\psi)_\psi(u) = e_i$이므로 (2)에 의해 $(\partial_i^\psi f) \circ \psi = L_{e_i}(f \circ \psi) = \partial_i(f \circ \psi)$이다. 상수인 벡터장 $e_i$, $e_j$의 전미분은 $0$이므로 (1)에 의해 $[\partial_i^\psi, \partial_j^\psi]_\psi = [e_i, e_j] = 0$이고, 따라서 $[\partial_i^\psi, \partial_j^\psi] = 0$이다. $X(\psi(u)) = D\psi(u)\xi(u) = \sum_{i=1}^{m} \xi_i(u)D\psi(u)e_i$가 $X$의 식이다. $[\xi, \eta] = D\eta \cdot \xi - D\xi \cdot \eta$의 $k$번째 성분을 적으면 마지막 식이다.

**(6).** $f : P \to \mathbb{R}$가 매끄럽다고 하자. 연쇄법칙(미분 (3))에 의해 모든 $p \in W$에서
$$
\begin{aligned}
&\bigl(X(f \circ F)\bigr)(p) \\
&\quad = d_{F(p)}f\bigl(d_pF(X(p))\bigr) \\
&\quad = (X^*f)(F(p))
\end{aligned}
$$
이다. 곧 $X(f \circ F) = (X^*f) \circ F$이고 $Y$도 그렇다. $f$ 자리에 $Y^*f$를 넣으면
$$
\begin{aligned}
X\bigl(Y(f \circ F)\bigr) &= X\bigl((Y^*f) \circ F\bigr) \\
&= \bigl(X^*(Y^*f)\bigr) \circ F
\end{aligned}
$$
이다. $X$와 $Y$를 바꾼 것을 빼고 (4)를 양쪽에 쓰면 $[X, Y](f \circ F) = ([X^*, Y^*]f) \circ F$이다. 왼쪽의 $p$에서의 값은 $d_{F(p)}f(d_pF([X, Y](p)))$이다. $f$에 $P$로 제한한 좌표 함수 $N'$개를 차례로 넣으면 (4)의 증명에서처럼 $d_pF([X, Y](p))$와 $[X^*, Y^*](F(p))$의 성분이 모두 같다.

(i) $h_*X$와 $h_*Y$는 $P$ 위의 매끄러운 접벡터장이고(다양체 위의 매끄러운 접벡터장의 (6)) 가정은 그 정의이다. 결론 $d_ph([X, Y](p)) = [h_*X, h_*Y](h(p))$의 왼쪽은 $(h_*[X, Y])(h(p))$이다.

(ii) $X|_L$은 매끄러운 사상의 제한이므로 매끄럽고 가정에 의해 접벡터장이다. 포함사상 $F : L \to W$의 미분은 $T_pL$의 벡터를 그대로 두므로, 위에서 보인 것을 $W$, $P$ 자리에 $L$, $W$를, $X$, $X^*$ 자리에 $X|_L$, $X$를 넣어 쓰면 된다. $L$이 $W$의 열린 부분집합이면 $T_pL = T_pW$이므로 가정이 성립한다.

**(7).** $m = N$이면 ℝᴺ 안의 매끄러운 다양체의 (1)의 (i)과 (2)에 의해 $W$는 $\mathbb{R}^N$의 열린집합이다. 미분 (2)에 의해 $d_pX = DX(p)$, $d_pY = DY(p)$이고 $d_pf(v) = Df(p)v$이므로 두 정의의 식이 같다.
:::

## 예시와 반례

:::example[원기둥 위의 두 벡터장]
$M = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$에서 축을 도는 $X(x) = (-x_2, x_1, 0)$과 축 방향의 $Y(x) = (0, 0, x_1)$을 생각합시다. 둘 다 $M$에 접합니다. $d_xY(X(x))$는 $Y$의 식에서 $x_1$ 자리에 $X(x)$의 첫째 성분을 넣은 $(0, 0, -x_2)$이고, $Y(x)$의 첫째와 둘째 성분이 $0$이므로 $d_xX(Y(x)) = (0, 0, 0)$입니다. 따라서 $[X, Y](x) = (0, 0, -x_2)$입니다.

매개화 $\psi(\theta, z) = (\cos\theta, \sin\theta, z)$로 옮겨도 같은 답이 나옵니다. $\theta$가 길이 $2\pi$인 열린구간을 움직이게 하면 이것은 국소 매개화입니다. $X_\psi = (1, 0)$이고 $Y_\psi = (0, \cos\theta)$이므로 (5)의 식에서 $[X, Y]_\psi = (0, -\sin\theta)$이고, 이것을 다시 옮기면 $(0, 0, -\sin\theta) = (0, 0, -x_2)$입니다.
:::

:::example[두 항은 구면에 접하지 않아도 차는 접한다]
[[unit-sphere-in-rn|단위구면]] $\mathbb{S}^2 \subseteq \mathbb{R}^3$에서 $X(x) = (-x_2, x_1, 0)$과 $Y(x) = (0, -x_3, x_2)$는 $x$와 수직이므로 접벡터장입니다. 둘을 미분하면
$$
\begin{aligned}
d_xY(X(x)) &= (0, 0, x_1), \\
d_xX(Y(x)) &= (x_3, 0, 0)
\end{aligned}
$$
입니다. 이 둘과 $x$의 내적은 모두 $x_1x_3$이므로 $x_1x_3 \ne 0$인 점에서는 어느 것도 구면에 접하지 않습니다. 그러나 차 $[X, Y](x) = (-x_3, 0, x_1)$은 $x$와 수직이어서 모든 점에서 접합니다.
:::

:::counterexample[좌표 벡터장의 길이를 고르게 줄이면 괄호가 생긴다]
$r > 0$이고 $\theta$가 길이 $2\pi$인 열린구간을 움직일 때 극좌표 $\psi(r, \theta) = (r\cos\theta, r\sin\theta)$의 좌표 벡터장은 $\partial_r = (\cos\theta, \sin\theta)$와 $\partial_\theta = (-r\sin\theta, r\cos\theta)$이고, 둘의 괄호는 $0$입니다. $\partial_\theta$의 길이는 $r$이므로 길이를 $1$로 줄이면 $E = r^{-1}\partial_\theta$입니다. (3)에서
$$
\begin{aligned}
[\partial_r, E] &= r^{-1}[\partial_r, \partial_\theta] \\
&\quad + (\partial_r r^{-1})\,\partial_\theta \\
&= -r^{-2}\,\partial_\theta
\end{aligned}
$$
이고 이것은 $0$이 아닙니다. 그러므로 서로 수직이고 길이가 $1$인 벡터장 $\partial_r$, $E$는 어느 매개화의 좌표 벡터장 둘도 아닙니다.
:::

:::counterexample[한 점에서의 값만으로는 괄호를 알 수 없다]
단위원 $\mathbb{S}^1 \subseteq \mathbb{R}^2$에서 $X(x) = (-x_2, x_1)$, $Y = x_1X$라 하고 $p = (0, 1)$이라 합시다. $Y(p) = 0$이지만 $Xx_1 = -x_2$이므로 (3)에 의해 $[X, Y] = x_1[X, X] + (Xx_1)X = -x_2X$이고 $[X, Y](p) = -X(p) \ne 0$입니다. $Y$ 대신 모든 점에서 $0$인 벡터장을 두면 $p$에서의 값은 그대로이지만 괄호는 $0$입니다. 이 예는 차원이 $1$이어도 괄호가 $0$이 아닐 수 있다는 것도 보여 줍니다.
:::

## 확인 질문

:::check[매끄러운 접벡터장 $X$와 매끄러운 함수 $f$에서 $[X, fX]$는 무엇인가?]
$(Xf)X$이다. (3)에 의해 $[X, fX] = f[X, X] + (Xf)X$이고, $[X, X] = -[X, X]$이므로 $[X, X] = 0$이다.
:::

:::check[$X$와 $Y$가 구면 $\mathbb{S}^2$의 접벡터장일 때, $X$와 $Y$를 구면 둘레의 $\mathbb{R}^3$의 열린집합까지 서로 다른 방법으로 늘리면 그 괄호의 구면 위의 값도 달라지는가?]
달라지지 않는다. 늘린 벡터장 $\tilde{X}$, $\tilde{Y}$의 구면 위의 값은 구면에 접하므로 (6)의 (ii)를 $L = \mathbb{S}^2$에 쓸 수 있다. 구면 위에서 $[\tilde{X}, \tilde{Y}]$의 값은 $[X, Y]$이고, 이것은 늘리는 방법에 따르지 않는다.
:::
