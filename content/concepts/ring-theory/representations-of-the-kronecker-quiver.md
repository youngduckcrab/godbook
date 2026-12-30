---
title: 크로네커 퀴버의 표현
title_en: Representations of the Kronecker Quiver
aliases: [크로네커 퀴버의 직기약 표현, 선형사상의 쌍, 두 선형사상의 쌍의 표현, 크로네커 퀴버의 콕세터 변환, Kronecker module, representations of the Kronecker quiver, pairs of linear maps]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 크로네커 퀴버의 표현은 같은 두 공간 사이의 선형사상 두 개이다. 차원이 하나 차이 나는 두 계열과, 선형변환 하나가 정하는 계열의 직기약 표현을 만들고 서로 동형이 아님을 보인다. 콕세터 변환의 거듭제곱을 식으로 구해, 두 차원이 다르면 차원벡터를 반사할 때 언젠가 음수가 나온다는 것을 확인한다.
requires: [field, quiver, representation-of-a-quiver, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, indecomposable-module, indecomposable-modules-over-a-polynomial-ring, module-of-a-linear-map, basis-of-quotient-of-polynomial-ring, irreducible-polynomial, jordan-block-over-a-ring, tits-form-of-a-quiver, reflections-on-dimension-vectors, sinks-sources-and-admissible-orderings, coxeter-transformation-of-a-dynkin-quiver, reflection-functors-and-indecomposables]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "9.3절, p.31; Lemma 9.3.2, p.32; 7.3절, Proposition 7.3.3, p.24"
    checked: original
    note: "출처는 대수적으로 닫힌 체에서 표현 $P_r$, $I_r$, $R_{p,\\lambda}$를 적고, 콕세터 함자를 되풀이한 것과의 관계를 Theorem 5.3.1 로 돌린다. $P_r$, $I_r$은 이 항목의 $\\mathsf{L}_r$, $\\mathsf{L}_r^{*}$이다. $R_{p,\\lambda}$는 $\\lambda = (1 : \\lambda_1)$이면 이 항목의 $\\mathsf{R}(T_{J_p(\\lambda_1)})$이고, $\\lambda = (0 : 1)$이면 $\\mathsf{R}_{\\infty,p}$이다. 이 항목은 아무 체에서나 쓰도록 조르당 블록 대신 다항식 $X$를 곱하는 사상을 쓴다. (1)의 자기준동형은 행렬의 성분으로 직접 계산하고, (4)의 거듭제곱의 식은 귀납법으로 보인다. Proposition 7.3.3 은 preprojective 이거나 preinjective 인 직기약 표현의 자기준동형환이 $k$라는 것이고 $P_r$, $I_r$이 여기에 든다. Lemma 9.3.2 의 (1)은 $R_{p,\\lambda}$에서 $R_{q,\\lambda}$로의 사상의 공간의 기저가 $\\min(p, q)$개라는 것이고, 반례 '자기준동형이 상수배뿐이지는 않은 직기약 표현'의 $\\mathsf{R}_{\\infty,2}$는 $p = q = 2$인 경우이다. 예시 '차원벡터가 (1, 1)인 표현'의 직기약 표현은 $R_{1,\\lambda}$이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[quiver|크로네커 퀴버]]이다. 곧 꼭짓점은 $1$, $2$이고 화살표는 $a : 1 \to 2$와 $b : 1 \to 2$이다. 표현, 사상, 차원벡터, $\mathsf{S}_i$, $\mathbb{Z}^{Q_0}$은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, $x \in \mathbb{Z}^{Q_0}$을 $(x_1, x_2)$로 쓴다. $L(U, W)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. $k \ge 0$은 정수이고 $F^0$은 영공간 $\{0\}$이다.

**선형사상의 쌍.** $U$, $W$가 $F$ 위의 유한차원 벡터공간이고 $A, B \in L(U, W)$일 때, $V_1 = U$, $V_2 = W$, $V_a = A$, $V_b = B$인 $Q$의 표현 $V$를 $(U, W; A, B)$로 쓴다. $Q$의 유한차원 표현은 모두 이 꼴이다.

**차원이 하나 차이 나는 표현.** $\mathsf{L}_k = (F^k, F^{k+1}; A, B)$와 $\mathsf{L}_k^{*} = (F^{k+1}, F^k; A', B')$을 다음으로 정한다. $k = 0$이면 네 사상은 모두 영사상이다.
$$
\begin{aligned}
A(x_1, \dots, x_k) &= (x_1, \dots, x_k, 0), \\
B(x_1, \dots, x_k) &= (0, x_1, \dots, x_k), \\
A'(x_1, \dots, x_{k+1}) &= (x_1, \dots, x_k), \\
B'(x_1, \dots, x_{k+1}) &= (x_2, \dots, x_{k+1})
\end{aligned}
$$

**선형변환이 정하는 표현.** $W$가 유한차원 벡터공간이고 $T \in L(W, W)$일 때
$$
\begin{aligned}
\mathsf{R}(T) &= (W, W; i_W, T), \\
\mathsf{R}^{\infty}(T) &= (W, W; T, i_W)
\end{aligned}
$$
로 쓴다. $i_W$는 항등함수이다. [[irreducible-polynomial|모닉 기약 다항식]] $p \in F[X]$와 자연수 $m$에 대하여 $\mathsf{R}_{p,m} = \mathsf{R}(\mu_X)$로 둔다. 여기서 $\mu_X$는 유한차원 벡터공간 $F[X]/p^mF[X]$에서 $X$를 곱하는 사상이다([[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]). [[jordan-block-over-a-ring|조르당 블록]] $J_m(0)$에 대하여 $\mathsf{R}_{\infty,m} = \mathsf{R}^{\infty}(T_{J_m(0)})$으로 둔다.

다음이 성립한다. $W$, $W'$은 유한차원 벡터공간이고 $T \in L(W, W)$, $T' \in L(W', W')$이다.

1. (차원이 하나 차이 나는 표현)
   - (i) $\underline{\dim}\,\mathsf{L}_k = (k, k+1)$, $\underline{\dim}\,\mathsf{L}_k^{*} = (k+1, k)$이고 $\mathsf{L}_0 \cong \mathsf{S}_2$, $\mathsf{L}_0^{*} \cong \mathsf{S}_1$이다.
   - (ii) $V$가 $\mathsf{L}_k$이거나 $\mathsf{L}_k^{*}$이면 $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$이다. 따라서 $\mathsf{L}_k$와 $\mathsf{L}_k^{*}$는 직기약 표현이다.
2. (선형변환이 정하는 표현)
   - (i) $f$를 $f_1$로 보내는 함수는 $\operatorname{Hom}_Q(\mathsf{R}(T), \mathsf{R}(T'))$에서 $\{\varphi \in L(W, W') : \varphi \circ T = T' \circ \varphi\}$로의 동형사상이고, $\operatorname{Hom}_Q(\mathsf{R}^{\infty}(T), \mathsf{R}^{\infty}(T'))$에서도 그렇다.
   - (ii) $\mathsf{R}(T) \cong \mathsf{R}(T')$인 것, $\mathsf{R}^{\infty}(T) \cong \mathsf{R}^{\infty}(T')$인 것, $F[X]$-가군으로 $W_T \cong W'_{T'}$인 것은 서로 같다.
   - (iii) $\mathsf{R}(T)$가 직기약 표현인 것, $\mathsf{R}^{\infty}(T)$가 직기약 표현인 것, 고리 퀴버의 표현 $(W, T)$가 직기약 표현인 것은 서로 같다.
   - (iv) $V = (U, W; A, B)$라 하자. $A$가 동형사상이면 $V \cong \mathsf{R}(A^{-1} \circ B)$이고, $B$가 동형사상이면 $V \cong \mathsf{R}^{\infty}(B^{-1} \circ A)$이다. 거꾸로 $V$가 어떤 $\mathsf{R}(T)$와 동형이면 $A$가, 어떤 $\mathsf{R}^{\infty}(T)$와 동형이면 $B$가 동형사상이다. 특히 $T$가 동형사상이면 $\mathsf{R}(T) \cong \mathsf{R}^{\infty}(T^{-1})$이다.
3. (서로 동형이 아니다) $\mathsf{L}_k$($k \ge 0$), $\mathsf{L}_k^{*}$($k \ge 0$), $\mathsf{R}_{p,m}$($p$는 모닉 기약 다항식, $m \ge 1$), $\mathsf{R}_{\infty,m}$($m \ge 1$)은 모두 직기약 표현이고, 이 가운데 이름이 다른 어느 둘도 동형이 아니다. $\underline{\dim}\,\mathsf{R}_{p,m} = (m \deg p, m \deg p)$이고 $\underline{\dim}\,\mathsf{R}_{\infty,m} = (m, m)$이다.
4. (차원벡터의 반사) $x, y \in \mathbb{Z}^{Q_0}$이고 $e = x_2 - x_1$이라 하자. [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]], [[reflections-on-dimension-vectors|꼭짓점의 반사]] $s_1$, $s_2$는 $Q$의 것이다.
   - (i) $\langle x, y \rangle_Q = x_1y_1 + x_2y_2 - 2x_1y_2$, $q_Q(x) = e^2$이고 $s_1(x) = (2x_2 - x_1, x_2)$, $s_2(x) = (x_1, 2x_1 - x_2)$이다. $e = 0$이면 $s_1(x) = s_2(x) = x$이다.
   - (ii) $Q$의 [[sinks-sources-and-admissible-orderings|허용 순서]]는 $2, 1$ 하나뿐이다. 이 순서가 정하는 [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]은 $c = s_1 \circ s_2$이고, 모든 $k \ge 0$에서
     $$
     \begin{aligned}
     c^k(x) &= (x_1 - 2ke, \\
     &\qquad x_2 - 2ke)
     \end{aligned}
     $$
     이다.
   - (iii) 싱크의 열 $2, 1, 2, 1, \dots$을 따라 $x$를 반사한 것을 $x^{[t]}$라 하면, 모든 $k \ge 0$에서 $x^{[2k]} = (x_1 - 2ke, x_2 - 2ke)$이고 $x^{[2k+1]} = (x_1 - 2ke, x_1 - (2k+1)e)$이다. $e > 0$이면 $x^{[t]} \ge 0$이 아닌 $t$가 있다.
   - (iv) 소스의 열 $1, 2, 1, 2, \dots$를 따라 $x$를 반사한 것을 $x^{[t]}$라 하면, 모든 $k \ge 0$에서 $x^{[2k]} = (x_1 + 2ke, x_2 + 2ke)$이고 $x^{[2k+1]} = (x_2 + (2k+1)e, x_2 + 2ke)$이다. $e < 0$이면 $x^{[t]} \ge 0$이 아닌 $t$가 있다.
5. (단순표현까지의 거리) $V^{[t]}$는 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 것이다. (iii)의 싱크의 열을 $j_1, j_2, \dots$라 하면 $V = \mathsf{L}_k$에서 $V^{[k]} \cong \mathsf{S}_{j_{k+1}}$이고 $V^{[k+1]} = 0$이다. (iv)의 소스의 열을 $h_1, h_2, \dots$라 하면 $V = \mathsf{L}_k^{*}$에서 $V^{[k]} \cong \mathsf{S}_{h_{k+1}}$이고 $V^{[k+1]} = 0$이다.
:::

:::english
$F$ is a field and $Q$ is the Kronecker quiver: its vertices are $1$, $2$ and its arrows are $a : 1 \to 2$ and $b : 1 \to 2$. Representations, morphisms, dimension vectors, $\mathsf{S}_i$ and $\mathbb{Z}^{Q_0}$ are those of the item on representations of a quiver, and $x \in \mathbb{Z}^{Q_0}$ is written $(x_1, x_2)$. $L(U, W)$ and $T_A$ are those of the item on matrices and linear maps over a field, linear maps and isomorphisms are those of the item on linear maps over a field, and indecomposable representations are those of the item on indecomposable modules and representations. $k \ge 0$ is an integer and $F^0$ is the zero space $\{0\}$.

**Pairs of linear maps.** If $U$, $W$ are finite-dimensional vector spaces over $F$ and $A, B \in L(U, W)$, write $(U, W; A, B)$ for the representation $V$ of $Q$ with $V_1 = U$, $V_2 = W$, $V_a = A$, $V_b = B$. Every finite-dimensional representation of $Q$ has this form.

**Representations whose dimensions differ by one.** Define $\mathsf{L}_k = (F^k, F^{k+1}; A, B)$ and $\mathsf{L}_k^{*} = (F^{k+1}, F^k; A', B')$ as follows; for $k = 0$ all four maps are zero.
$$
\begin{aligned}
A(x_1, \dots, x_k) &= (x_1, \dots, x_k, 0), \\
B(x_1, \dots, x_k) &= (0, x_1, \dots, x_k), \\
A'(x_1, \dots, x_{k+1}) &= (x_1, \dots, x_k), \\
B'(x_1, \dots, x_{k+1}) &= (x_2, \dots, x_{k+1})
\end{aligned}
$$

**Representations given by a linear operator.** If $W$ is a finite-dimensional vector space and $T \in L(W, W)$, write
$$
\begin{aligned}
\mathsf{R}(T) &= (W, W; i_W, T), \\
\mathsf{R}^{\infty}(T) &= (W, W; T, i_W),
\end{aligned}
$$
where $i_W$ is the identity. For a monic irreducible polynomial $p \in F[X]$ and a natural number $m$ put $\mathsf{R}_{p,m} = \mathsf{R}(\mu_X)$, where $\mu_X$ is multiplication by $X$ on the finite-dimensional vector space $F[X]/p^mF[X]$. For the Jordan block $J_m(0)$ put $\mathsf{R}_{\infty,m} = \mathsf{R}^{\infty}(T_{J_m(0)})$.

The following hold. $W$, $W'$ are finite-dimensional vector spaces, $T \in L(W, W)$ and $T' \in L(W', W')$.

1. (Dimensions differing by one)
   - (i) $\underline{\dim}\,\mathsf{L}_k = (k, k+1)$, $\underline{\dim}\,\mathsf{L}_k^{*} = (k+1, k)$, $\mathsf{L}_0 \cong \mathsf{S}_2$ and $\mathsf{L}_0^{*} \cong \mathsf{S}_1$.
   - (ii) If $V$ is $\mathsf{L}_k$ or $\mathsf{L}_k^{*}$, then $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$. Hence $\mathsf{L}_k$ and $\mathsf{L}_k^{*}$ are indecomposable.
2. (Given by a linear operator)
   - (i) Sending $f$ to $f_1$ is an isomorphism from $\operatorname{Hom}_Q(\mathsf{R}(T), \mathsf{R}(T'))$ to $\{\varphi \in L(W, W') : \varphi \circ T = T' \circ \varphi\}$, and likewise from $\operatorname{Hom}_Q(\mathsf{R}^{\infty}(T), \mathsf{R}^{\infty}(T'))$.
   - (ii) The following are equivalent: $\mathsf{R}(T) \cong \mathsf{R}(T')$; $\mathsf{R}^{\infty}(T) \cong \mathsf{R}^{\infty}(T')$; $W_T \cong W'_{T'}$ as $F[X]$-modules.
   - (iii) The following are equivalent: $\mathsf{R}(T)$ is indecomposable; $\mathsf{R}^{\infty}(T)$ is indecomposable; the representation $(W, T)$ of the loop quiver is indecomposable.
   - (iv) Let $V = (U, W; A, B)$. If $A$ is an isomorphism, then $V \cong \mathsf{R}(A^{-1} \circ B)$; if $B$ is an isomorphism, then $V \cong \mathsf{R}^{\infty}(B^{-1} \circ A)$. Conversely, if $V$ is isomorphic to some $\mathsf{R}(T)$, then $A$ is an isomorphism, and if $V$ is isomorphic to some $\mathsf{R}^{\infty}(T)$, then $B$ is. In particular, if $T$ is an isomorphism, then $\mathsf{R}(T) \cong \mathsf{R}^{\infty}(T^{-1})$.
3. (Pairwise non-isomorphic) $\mathsf{L}_k$ ($k \ge 0$), $\mathsf{L}_k^{*}$ ($k \ge 0$), $\mathsf{R}_{p,m}$ ($p$ monic irreducible, $m \ge 1$) and $\mathsf{R}_{\infty,m}$ ($m \ge 1$) are all indecomposable, and no two of them with different names are isomorphic. Moreover $\underline{\dim}\,\mathsf{R}_{p,m} = (m \deg p, m \deg p)$ and $\underline{\dim}\,\mathsf{R}_{\infty,m} = (m, m)$.
4. (Reflections on dimension vectors) Let $x, y \in \mathbb{Z}^{Q_0}$ and $e = x_2 - x_1$. The Euler form, the Tits form and the reflections $s_1$, $s_2$ are those of $Q$.
   - (i) $\langle x, y \rangle_Q = x_1y_1 + x_2y_2 - 2x_1y_2$, $q_Q(x) = e^2$, $s_1(x) = (2x_2 - x_1, x_2)$ and $s_2(x) = (x_1, 2x_1 - x_2)$. If $e = 0$, then $s_1(x) = s_2(x) = x$.
   - (ii) $2, 1$ is the only admissible ordering of $Q$. The Coxeter transformation it determines is $c = s_1 \circ s_2$, and for every $k \ge 0$
     $$
     \begin{aligned}
     c^k(x) &= (x_1 - 2ke, \\
     &\qquad x_2 - 2ke).
     \end{aligned}
     $$
   - (iii) Let $x^{[t]}$ be the reflections of $x$ along the sink sequence $2, 1, 2, 1, \dots$. For every $k \ge 0$, $x^{[2k]} = (x_1 - 2ke, x_2 - 2ke)$ and $x^{[2k+1]} = (x_1 - 2ke, x_1 - (2k+1)e)$. If $e > 0$, then $x^{[t]} \ge 0$ fails for some $t$.
   - (iv) Let $x^{[t]}$ be the reflections of $x$ along the source sequence $1, 2, 1, 2, \dots$. For every $k \ge 0$, $x^{[2k]} = (x_1 + 2ke, x_2 + 2ke)$ and $x^{[2k+1]} = (x_2 + (2k+1)e, x_2 + 2ke)$. If $e < 0$, then $x^{[t]} \ge 0$ fails for some $t$.
5. (Distance to a simple representation) $V^{[t]}$ is that of (3) of the item on reflection functors and indecomposables. Let $j_1, j_2, \dots$ be the sink sequence of (iii). For $V = \mathsf{L}_k$ we have $V^{[k]} \cong \mathsf{S}_{j_{k+1}}$ and $V^{[k+1]} = 0$. Let $h_1, h_2, \dots$ be the source sequence of (iv). For $V = \mathsf{L}_k^{*}$ we have $V^{[k]} \cong \mathsf{S}_{h_{k+1}}$ and $V^{[k+1]} = 0$.
:::

## 직관

화살표가 하나인 $1 \to 2$의 표현은 선형사상 하나이고, 두 공간의 기저를 따로 고를 수 있으므로 계수만 남습니다. 화살표가 하나 더 있으면 사정이 달라집니다. 두 사상 $A$, $B$를 한 쌍의 기저로 동시에 간단하게 만들어야 하기 때문입니다.

한쪽 사상 $A$가 동형사상이면 $A$를 써서 두 공간을 같은 것으로 볼 수 있습니다. 그러면 남는 것은 한 공간에서 자기 자신으로 가는 사상 $A^{-1} \circ B$ 하나이고, 문제는 고리 퀴버, 곧 닮음의 문제가 됩니다. 이것이 $\mathsf{R}(T)$입니다. $A$가 동형사상이 아니어도 $B$가 동형사상이면 역할을 바꾸면 됩니다. $\mathsf{R}_{\infty,m}$은 그렇게 해야만 얻는 표현입니다.

$\mathsf{L}_k$는 두 공간의 차원이 달라 어느 쪽도 동형사상이 될 수 없는 경우입니다. 기저 벡터 $k$개를 한 칸씩 어긋나게 $k + 1$개의 자리로 보냅니다.
$$
\begin{aligned}
Ae_j &= e_j, \\
Be_j &= e_{j+1}
\end{aligned}
$$
그래서 $Be_1 = Ae_2$, $Be_2 = Ae_3$처럼 모든 기저 벡터가 사슬 하나로 이어지고, 한 벡터의 행선지를 정하면 나머지가 모두 따라 정해집니다. 자기준동형이 상수배뿐인 까닭입니다.

차원벡터에서는 $e = x_2 - x_1$이 모든 것을 정합니다. 한 바퀴를 돌 때마다 두 좌표가 똑같이 $2e$만큼 줄어듭니다. $e$가 양수이면 언젠가 음수가 되고, 음수이면 반대 방향으로 돌 때 그렇게 되며, $0$이면 아무리 돌아도 제자리입니다.

## 증명

:::idea
(1)의 (ii)는 $f_2 \circ A = A \circ f_1$과 $f_2 \circ B = B \circ f_1$에서 $f_2$를 소거하면, $f_1$의 행렬이 대각선을 따라 일정하고 대각선 밖에서는 $0$이라는 것이 된다. (2)는 항등함수인 화살표가 $f_1 = f_2$를 강요한다는 것뿐이다.
:::

:::hint
$\mathsf{L}_k$에서 $Ae_j = Be_{j-1}$이 성립하는 $j$는 무엇인가? 그 등식에 $f_2$를 써 보아라.
:::

:::hint
(4)에서 $s_2(x)$의 두 좌표의 차와 $s_1(x)$의 두 좌표의 차를 $e$로 나타내어 보아라.
:::

:::proof
**(1)의 증명.** (i) 차원벡터는 정의에서 읽는다. $\underline{\dim}\,\mathsf{L}_0 = (0, 1)$, $\underline{\dim}\,\mathsf{L}_0^{*} = (1, 0)$이고 $Q$에는 고리가 없으므로 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (6)의 (ii)에 의해 $\mathsf{L}_0 \cong \mathsf{S}_2$, $\mathsf{L}_0^{*} \cong \mathsf{S}_1$이다.

(ii) 먼저 $f \in \operatorname{End}_Q(\mathsf{L}_k)$라 하자. $k = 0$이면 $f_2$는 $1$차원 공간의 선형사상이므로 상수배이고, $f_1$은 영공간의 사상이므로 $f = c\,1_V$이다. $k \ge 1$이라 하고 $f_1$의 행렬의 $(i, j)$ 성분을 $p_{i,j}$($1 \le i, j \le k$)라 하자. $1 \le j \le k$에서 $Ae_j = e_j$, $Be_j = e_{j+1}$이므로
$$
\begin{aligned}
f_2e_j &= Af_1e_j = \sum_{i=1}^{k} p_{i,j}\,e_i, \\
f_2e_{j+1} &= Bf_1e_j = \sum_{i=1}^{k} p_{i,j}\,e_{i+1}
\end{aligned}
$$
이다. $2 \le j \le k$이면 $f_2e_j$를 두 식으로 쓸 수 있다. $e_1$, $e_{k+1}$, $e_i$($2 \le i \le k$)의 계수를 견주면
$$
\begin{aligned}
p_{1,j} &= 0, \qquad p_{k,j-1} = 0, \\
p_{i,j} &= p_{i-1,j-1}
\end{aligned}
$$
이다. $i < j$이면 셋째 식을 $i - 1$번 써서 $p_{i,j} = p_{1,j-i+1} = 0$이고, $i > j$이면 $k - i$번 써서 $p_{i,j} = p_{k,k-i+j} = 0$이다($k - i + j \le k - 1$). 대각성분은 모두 같으므로 그 값을 $c$라 하면 $f_1 = c\,i_{F^k}$이다. 그러면 $1 \le j \le k$에서 $f_2e_j = ce_j$이고 $f_2e_{k+1} = Bf_1e_k = ce_{k+1}$이므로 $f = c\,1_V$이다.

다음으로 $f \in \operatorname{End}_Q(\mathsf{L}_k^{*})$라 하자. $k = 0$이면 $f_1$이 $1$차원 공간의 선형사상이고 $f_2$가 영공간의 사상이므로 $f = c\,1_V$이다. $k \ge 1$이라 하고 $f_1$의 행렬의 성분을 $p_{i,j}$($1 \le i, j \le k + 1$), $f_2$의 행렬의 성분을 $r_{i,j}$($1 \le i, j \le k$)라 하자. $A'e_{k+1} = 0$, $B'e_1 = 0$이고 $1 \le j \le k$에서 $A'e_j = e_j$, $B'e_{j+1} = e_j$이다. $f_2 \circ A' = A' \circ f_1$의 양변을 $e_j$에 써서 $i$번째 좌표($1 \le i \le k$)를 견주면 $j \le k$에서 $r_{i,j} = p_{i,j}$이고 $p_{i,k+1} = 0$이다. $f_2 \circ B' = B' \circ f_1$에서는 $p_{i+1,1} = 0$이고 $2 \le j \le k + 1$에서 $r_{i,j-1} = p_{i+1,j}$이다. 따라서 $1 \le i, j \le k$에서 $p_{i+1,j+1} = p_{i,j}$이다. $i < j$이면 이 식을 $k + 1 - j$번 써서 $p_{i,j} = p_{i+k+1-j,\,k+1} = 0$이고, $i > j$이면 $j - 1$번 써서 $p_{i,j} = p_{i-j+1,\,1} = 0$이다. 대각성분은 모두 같으므로 그 값을 $c$라 하면 $f_1$과 $f_2$는 모두 $c$를 곱하는 사상이다.

두 표현은 영표현이 아니므로 [[indecomposable-module|직기약가군과 직기약 표현]]의 (6)에 의해 직기약 표현이다.

**(2)의 증명.** (i) $f_1, f_2 \in L(W, W')$이라 하자. $(f_1, f_2)$가 $\mathsf{R}(T)$에서 $\mathsf{R}(T')$으로의 사상인 것은 $a$에서 $f_1 = f_2$이고 $b$에서 $T' \circ f_1 = f_2 \circ T$인 것이다. 곧 $f_1 = f_2$이고 $T' \circ f_1 = f_1 \circ T$인 것이다. $\mathsf{R}^{\infty}$에서는 $b$에서 $f_1 = f_2$이고 $a$에서 $T' \circ f_1 = f_2 \circ T$이므로 같은 조건이다. 그러므로 $f$를 $f_1$로 보내는 함수는 두 경우 모두 선형인 전단사이고, 그 역함수는 $\varphi$를 $(\varphi, \varphi)$로 보낸다.

(ii) (i)에 의해 $(\varphi, \varphi)$가 동형사상인 것은 $\varphi$가 $\varphi \circ T = T' \circ \varphi$인 동형사상인 것이다. 이런 $\varphi$가 있는 것은 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (5)에 의해 $W_T \cong W'_{T'}$인 것과 같다.

(iii) $W = \{0\}$이면 셋 모두 영표현이다. $W \ne \{0\}$이라 하자. (i)을 $T' = T$에 쓰면 $f$를 $f_1$로 보내는 함수는 합성을 보존하므로, $\mathsf{R}(T)$나 $\mathsf{R}^{\infty}(T)$의 자기준동형 $f$가 $f \circ f = f$인 것은 $\varphi = f_1$이 $\varphi \circ \varphi = \varphi$인 것과 같다. 고리 퀴버의 표현 $(W, T)$의 자기준동형은 정확히 $\varphi \circ T = T \circ \varphi$인 $\varphi \in L(W, W)$이다. 그러므로 직기약가군과 직기약 표현의 (2)의 (ii)의 마지막 조건은 세 표현에서 모두, $\varphi \circ T = T \circ \varphi$이고 $\varphi \circ \varphi = \varphi$인 $\varphi$가 영사상과 $i_W$뿐이라는 것이다.

(iv) $A$가 동형사상이라 하자. $f_1 = i_U$, $f_2 = A^{-1}$로 두면 $i_U \circ f_1 = f_2 \circ A$이고 $(A^{-1} \circ B) \circ f_1 = f_2 \circ B$이므로 $f$는 $V$에서 $\mathsf{R}(A^{-1} \circ B)$로의 동형사상이다. $B$가 동형사상이면 $f_1 = i_U$, $f_2 = B^{-1}$로 두면 $(B^{-1} \circ A) \circ f_1 = f_2 \circ A$이고 $i_U \circ f_1 = f_2 \circ B$이므로 $f$는 $V$에서 $\mathsf{R}^{\infty}(B^{-1} \circ A)$로의 동형사상이다. 거꾸로 $g$가 $V$에서 $\mathsf{R}(T)$로의 동형사상이면 $a$에서 $g_1 = g_2 \circ A$이므로 $A = g_2^{-1} \circ g_1$은 동형사상이다. $\mathsf{R}^{\infty}(T)$로의 동형사상이면 $b$에서 $g_1 = g_2 \circ B$이므로 $B$가 동형사상이다. $T$가 동형사상이면 $\mathsf{R}(T) = (W, W; i_W, T)$에 둘째 것을 써서 $\mathsf{R}(T) \cong \mathsf{R}^{\infty}(T^{-1})$을 얻는다.

**(3)의 증명.** $\mathsf{L}_k$와 $\mathsf{L}_k^{*}$는 (1)에 의해 직기약 표현이다. [[indecomposable-modules-over-a-polynomial-ring|다항식환 위의 직기약가군]]의 (1)의 (i)에 의해, $W = F[X]/p^mF[X]$이고 $T = \mu_X$이면 $(W, T)$는 직기약 표현이고 $\dim_F W = m \deg p$이다. 여기서 $W_T$가 $F[X]$-가군 $F[X]/p^mF[X]$라는 것은 선형사상이 정하는 가군의 (3)의 (ii)이다. 같은 항목의 (4)의 (i)에 의해 $(F^m, T_{J_m(0)})$도 직기약 표현이다. 그러므로 (2)의 (iii)에 의해 $\mathsf{R}_{p,m}$과 $\mathsf{R}_{\infty,m}$은 직기약 표현이고 차원벡터는 적은 것과 같다.

동형인 표현은 차원벡터가 같다. $\mathsf{L}_k$에서는 $x_2 - x_1 = 1$, $\mathsf{L}_k^{*}$에서는 $x_2 - x_1 = -1$, 나머지에서는 $x_2 - x_1 = 0$이므로 이 세 종류는 섞이지 않는다. $\mathsf{L}_k$끼리, $\mathsf{L}_k^{*}$끼리, $\mathsf{R}_{\infty,m}$끼리는 첨자가 다르면 차원벡터가 다르다. $\mathsf{R}_{p,m} \cong \mathsf{R}_{p',m'}$이면 (2)의 (ii)에 의해 $F[X]/p^mF[X] \cong F[X]/p'^{m'}F[X]$이므로 다항식환 위의 직기약가군의 (1)의 (ii)에 의해 $p = p'$이고 $m = m'$이다. $J_m(0)$의 첫째 열은 $0$이므로 $T_{J_m(0)}$은 단사가 아니다. 그러므로 $\mathsf{R}_{\infty,m}$에서 화살표 $a$의 사상은 동형사상이 아니고, (2)의 (iv)에 의해 $\mathsf{R}_{\infty,m}$은 어떤 $\mathsf{R}(T)$와도, 특히 어떤 $\mathsf{R}_{p,m'}$과도 동형이 아니다.

**(4)의 증명.** (i) 두 화살표의 시작점은 $1$이고 끝점은 $2$이므로 오일러 형식의 식에서 빼는 항은 $x_1y_2$ 두 개이다. $y = x$이면 $x_1^2 + x_2^2 - 2x_1x_2 = e^2$이다. $1$과 $2$ 사이의 화살표는 두 개이므로 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (1)에 의해 $s_1(x)_1 = -x_1 + 2x_2$, $s_2(x)_2 = -x_2 + 2x_1$이고 나머지 좌표는 그대로이다. $x_1 = x_2$이면 둘 다 $x$이다.

(ii) [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (2)의 (i)에 의해 허용 순서는 화살표의 끝점 $2$가 시작점 $1$보다 앞에 오는 순서이고, 이것은 $2, 1$뿐이다. 따라서 $c = s_1 \circ s_2$이고
$$
\begin{aligned}
s_2(x) &= (x_1,\ 2x_1 - x_2) \\
&= (x_1,\ x_1 - e), \\
c(x) &= (2(x_1 - e) - x_1,\ x_1 - e) \\
&= (x_1 - 2e,\ x_2 - 2e)
\end{aligned}
$$
이다. 마지막에서 $x_1 - e = x_2 - 2e$를 썼다. $c(x)$의 두 좌표의 차는 다시 $e$이므로, $k$에 대한 귀납법으로 $c^k(x) = (x_1 - 2ke, x_2 - 2ke)$이다.

(iii) 허용 순서 $2, 1$을 되풀이한 열은 퀴버의 허용 순서의 (3)의 (i)에 의해 싱크의 열이고, $x^{[2k]} = c^k(x)$이다. $x^{[2k]}$의 두 좌표의 차는 $e$이고 첫 좌표는 $x_1 - 2ke$이므로 위의 $s_2$의 식에 의해 $x^{[2k+1]} = s_2(x^{[2k]}) = (x_1 - 2ke, x_1 - (2k+1)e)$이다. $e > 0$이면 $2ke > x_1$인 $k \ge 0$이 있고, 그때 $x^{[2k]}$의 첫 좌표는 음수이다.

(iv) 같은 항목의 (3)의 (ii)에 의해 $1, 2, 1, 2, \dots$는 소스의 열이다. $x_1 = x_2 - e$이므로
$$
\begin{aligned}
s_1(x) &= (2x_2 - x_1,\ x_2) \\
&= (x_2 + e,\ x_2), \\
s_2(s_1(x)) &= (x_2 + e,\ x_2 + 2e) \\
&= (x_1 + 2e,\ x_2 + 2e)
\end{aligned}
$$
이다. 두 좌표의 차가 다시 $e$이므로 $k$에 대한 귀납법으로 $x^{[2k]} = (x_1 + 2ke, x_2 + 2ke)$이고, 여기에 $s_1$을 쓰면 $x^{[2k+1]} = (x_2 + (2k+1)e, x_2 + 2ke)$이다. $e < 0$이면 $k$가 클 때 $x_1 + 2ke < 0$이다.

**(5)의 증명.** $V = \mathsf{L}_k$이고 $x = (k, k+1)$이라 하자. $e = 1$이므로 (4)의 (iii)에 의해 $t$가 짝수이면 $x^{[t]} = (k - t, k + 1 - t)$이고 홀수이면 $x^{[t]} = (k + 1 - t, k - t)$이다. 따라서 $0 \le t \le k$에서는 $x^{[t]} \ge 0$이고 $x^{[k+1]}$은 $-1$인 좌표를 갖는다. 곧 $x^{[t]} \ge 0$이 아닌 가장 작은 $t$는 $k + 1$이다. $V$는 직기약 표현이므로 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (ii)에 의해 $V^{[k]} \cong \mathsf{S}_{j_{k+1}}$이고 $V^{[k+1]} = 0$이다.

$V = \mathsf{L}_k^{*}$이고 $x = (k+1, k)$라 하자. $e = -1$이므로 (4)의 (iv)에 의해 $t$가 짝수이면 $x^{[t]} = (k + 1 - t, k - t)$이고 홀수이면 $x^{[t]} = (k - t, k + 1 - t)$이다. 이번에도 $x^{[t]} \ge 0$이 아닌 가장 작은 $t$는 $k + 1$이고, 같은 진술을 소스의 열에 쓰면 된다.
:::

## 예시와 반례

:::example[작은 첨자의 표현]
행렬로 적으면 다음과 같습니다. $V_a$, $V_b$의 순서입니다.

| 표현 | 차원벡터 | $V_a$ | $V_b$ |
|---|---|---|---|
| $\mathsf{L}_1$ | $(1, 2)$ | $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ | $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ |
| $\mathsf{L}_1^{*}$ | $(2, 1)$ | $\begin{pmatrix} 1 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & 1 \end{pmatrix}$ |
| $\mathsf{L}_2$ | $(2, 3)$ | $\begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}$ |
| $\mathsf{R}_{\infty,2}$ | $(2, 2)$ | $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ | $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ |

$\mathsf{L}_2$의 차원벡터를 싱크의 열 $2, 1, 2$로 반사하면 $(2, 3)$, $(2, 1)$, $(0, 1)$, $(0, -1)$입니다. 두 번 만에 $e_2$에 이르고 세 번째에 음수가 나옵니다.
:::

:::example[차원벡터가 (1, 1)인 표현]
$V_1 = V_2 = F$이면 두 사상은 상수 $\alpha$, $\beta$를 곱하는 것입니다. $\alpha \ne 0$이면 $\mathsf{R}(T)$이고 $T$는 $\beta/\alpha$를 곱하는 사상입니다. 이것은 $\mathsf{R}_{p,1}$에서 $p = X - \beta/\alpha$인 것과 동형입니다. $\alpha = 0$, $\beta \ne 0$이면 $\mathsf{R}_{\infty,1}$과 동형이고, 둘 다 $0$이면 $\mathsf{S}_1 \oplus \mathsf{S}_2$입니다. 그래서 직기약인 것은 비 $\beta/\alpha$마다 하나씩, 그리고 $\alpha = 0$인 것 하나입니다. $F$가 원소 $2$개인 체이면 세 개이고, $F$가 무한집합이면 끝없이 많습니다.
:::

:::counterexample[자기준동형이 상수배뿐이지는 않은 직기약 표현]
$\mathsf{R}_{\infty,2}$는 직기약 표현이지만 $\varphi = T_{J_2(0)}$에 대한 $(\varphi, \varphi)$가 상수배가 아닌 자기준동형입니다. $\mathbb{R}$ 위에서 $p = X^2 + 1$이면 $\mathsf{R}_{p,1}$의 자기준동형은 $X$를 곱하는 사상과 교환하는 사상들이고, 여기에도 $X$를 곱하는 사상 자신처럼 상수배가 아닌 것이 있습니다. (1)의 (ii)는 차원이 하나 차이 나는 표현에 대한 말입니다.
:::

## 확인 질문

:::check[두 화살표의 이름을 바꾸면 $\mathsf{L}_k$는 무엇이 될까요?]
$(F^k, F^{k+1}; B, A)$가 됩니다. 이것은 $\mathsf{L}_k$와 동형입니다. 두 공간에서 좌표의 순서를 모두 거꾸로 하는 사상을 $f_1$, $f_2$로 잡으면 $f_2 \circ A = B \circ f_1$이고 $f_2 \circ B = A \circ f_1$입니다. $\mathsf{R}_{\infty,m}$에서는 이름을 바꾸면 $\mathsf{R}(T_{J_m(0)})$이 되고, 이것은 처음의 표현과 동형이 아닙니다.
:::

:::check[$e = 0$인 직기약 표현은 반사를 되풀이하면 어떻게 될까요?]
사라지지 않습니다. (4)의 (i)에 의해 차원벡터가 움직이지 않으므로 음수가 나오지 않고, 반사 함자와 직기약 표현의 (3)의 (i)에 의해 모든 $t$에서 $V^{[t]} \ne 0$입니다. 단순표현까지 내려가는 방법으로는 이런 표현을 분류할 수 없습니다.
:::
