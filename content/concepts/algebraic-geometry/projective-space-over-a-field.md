---
title: 체 위의 사영공간
title_en: Projective Space over a Field
aliases: [n차원 사영공간, 사영공간, 표준 좌표조각, 사영 부분공간, projective space, standard affine charts, projective linear subspace]
kind: definition
field: algebraic-geometry
msc: ["14N05", "51A05"]
level: undergrad
summary: 체 k 의 원소 n + 1 개로 된 0 이 아닌 벡터를 0 이 아닌 상수배끼리 묶은 것이 n차원 사영공간의 점이다. 좌표 하나가 0 이 아닌 점 전체는 k 의 원소 n 개의 열 전체와 짝지어지고, 이런 조각 n + 1 개가 사영공간을 덮는다. 사영 부분공간이 만날 조건과 사영변환을 정하고, 체의 원소가 유한 개일 때 점의 개수를 센다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, equivalence-relation, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, mathematical-induction, finite-set, number-of-elements-is-unique, image-of-finite-set, disjoint-union-count, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-domain, number-of-elements-of-finite-vector-space, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, designs-of-projective-spaces]
sources:
  - ref: chen-napkin
    loc: "Projective varieties 장, The ambient space 절, tex/alg-geom/proj-var.tex:87–123"
    checked: original
    note: "출처는 ℂ 위에서 좌표를 x_0 부터 번호 매기고, 원점을 지나는 직선의 집합으로도 볼 수 있다고 적는다. U_i 를 'standard affine charts' 라 부르고, U_i 와 𝔸ⁿ 사이의 전단사를 주는 일은 연습문제로 둔다. 이 항목은 아무 체 위에서 좌표를 1 부터 번호 매기고, 그 전단사를 (3)에 적어 증명한다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절, Definition 3.7 과 그 뒤의 문단 (p.10), ℂPⁿ 을 나누는 문단 (p.12)"
    checked: original
    note: "출처는 ℂ 위에서 0 이 아닌 n + 1 개의 수의 열을 상수배로 묶어 정하고, U_i 의 점을 i째 좌표가 1 이 되게 꼭 한 가지로 맞출 수 있다고 적는다. (3)의 (i)이 그것이다. p.12 의 ℂPⁿ = ℂⁿ ⊔ ℂPⁿ⁻¹ 은 (3)의 (iii)에 해당한다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "§4.2, 사영공간의 정의 (p.28)"
    checked: original
    note: "출처는 아무 체 K 위에서 0 이 아닌 K 의 원소 n + 1 개의 열을 상수배로 묶어 n차원 사영공간을 정한다. 이 항목의 정의와 같고, 출처의 좌표의 번호는 0 부터이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $k^{\times} = k - \{0\}$이며 $n$이 $0$ 이상인 정수라 하자. $k^{n+1}$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 그 원소 $v$의 $i$째 좌표를 $v_i$로 쓴다. 부분공간, 일차독립, $\operatorname{span}_k$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것, $\dim_k$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $k^0$은 빈 열 하나로 이루어진 집합이다.

**사영공간.** $v, w \in k^{n+1} - \{0\}$에 대하여, $v = cw$인 $c \in k^{\times}$이 있을 때 $v \sim w$라 하자. 이것은 [[equivalence-relation|동치관계]]이다. 동치류 전체의 집합을 $k$ 위의 **$n$차원 사영공간**(projective $n$-space)이라 하고 $\mathbb{P}^n(k)$로 쓴다. 그 원소를 **점**이라 하고, $v = (v_1, \dots, v_{n+1})$의 동치류를 $[v]$ 또는 $[v_1 : \cdots : v_{n+1}]$로 쓰며, $v$를 이 점의 **대표**라 한다. $n$이 $1$이나 $2$이면 [[projective-plane-over-a-field|체 위의 사영평면]]의 $\mathbb{P}^1(k)$, $\mathbb{P}^2(k)$와 같은 집합이다.

다음이 성립한다. $v, w \in k^{n+1} - \{0\}$이다.

1. (같은 점의 조건)
   - (i) $[v] = [w]$인 것은 정확히 $v = cw$인 $c \in k^{\times}$이 있을 때이고, 그런 $c$는 하나뿐이다. 따라서 $i$째 좌표가 $0$인지는 대표를 어떻게 잡아도 같다.
   - (ii) $[v] = [w]$인 것은 정확히 모든 $i, j \in \{1, \dots, n+1\}$에서 $v_i w_j = v_j w_i$일 때이다.
   - (iii) $[v] \ne [w]$인 것은 정확히 $v, w$가 일차독립일 때이다.
2. ($1$차원 부분공간) $P$를 $P \cup \{0\}$으로 보내는 함수는 $\mathbb{P}^n(k)$에서 $k^{n+1}$의 $1$차원 부분공간 전체의 집합으로 가는 전단사이고, $[v]$를 $\operatorname{span}_k(v)$로 보낸다. $k$가 유한집합이고 $n \ge 2$이면, 이 전단사로 점을 옮긴 것이 [[designs-of-projective-spaces|사영공간의 설계]]에서 $V = k^{n+1}$로 둔 사영공간의 점이다.
3. (좌표조각) $1 \le i \le n + 1$일 때 $U_i = \{[v] \in \mathbb{P}^n(k) : v_i \ne 0\}$이라 하고, $a = (a_1, \dots, a_n) \in k^n$에 대하여
   $$
   \begin{aligned}
   &u_i(a) \\
   &= [a_1 : \cdots : a_{i-1} : 1 : \\
   &\qquad a_i : \cdots : a_n]
   \end{aligned}
   $$
   이라 하자. $i$째 자리에 $1$을 끼운 것이다.
   - (i) $u_i : k^n \to U_i$는 전단사이고, 그 역함수는 $[v]$를, $v_i^{-1}v$에서 $i$째 좌표를 뺀 열로 보낸다.
   - (ii) $U_1, \dots, U_{n+1}$의 합집합은 $\mathbb{P}^n(k)$이다.
   - (iii) $U_{n+1}$을 **표준 좌표조각**(standard affine chart)이라 한다. $n \ge 1$이면 $[w_1 : \cdots : w_n]$을 $[w_1 : \cdots : w_n : 0]$으로 보내는 함수는 $\mathbb{P}^{n-1}(k)$에서 $\mathbb{P}^n(k) - U_{n+1}$로 가는 전단사이다. $n = 0$이면 $\mathbb{P}^0(k) = U_1 = \{[1]\}$이다.
4. (사영 부분공간) $W$가 $k^{n+1}$의 부분공간일 때 $\mathbb{P}(W) = \{[v] : v \in W,\ v \ne 0\}$으로 쓴다. $r \ge 0$이고 $\dim_k W = r + 1$이면 $\mathbb{P}(W)$를 $\mathbb{P}^n(k)$의 **$r$차원 사영 부분공간**(projective linear subspace)이라 한다. $r = 1$이면 **직선**, $r = 2$이면 **평면**, $n \ge 1$이고 $r = n - 1$이면 **초평면**(hyperplane)이라 한다. $W$, $W'$이 $k^{n+1}$의 부분공간이라 하자.
   - (i) $[v] \in \mathbb{P}(W)$인 것은 정확히 $v \in W$일 때이다. $\mathbb{P}(W) \subseteq \mathbb{P}(W')$인 것은 정확히 $W \subseteq W'$일 때이고, 따라서 $W$와 그 차원은 집합 $\mathbb{P}(W)$로 정해진다. $\mathbb{P}(W) = \emptyset$인 것은 정확히 $W = \{0\}$일 때이다.
   - (ii) $b_1, \dots, b_{r+1}$이 $W$의 기저이면, $[c]$를 $[c_1b_1 + \cdots + c_{r+1}b_{r+1}]$로 보내는 함수 $\mathbb{P}^r(k) \to \mathbb{P}(W)$는 전단사이다.
   - (iii) $\mathbb{P}(W) \cap \mathbb{P}(W') = \mathbb{P}(W \cap W')$이고
     $$
     \begin{aligned}
     &\dim_k(W \cap W') \\
     &\ge \dim_k W + \dim_k W' \\
     &\quad - (n + 1)
     \end{aligned}
     $$
     이다. 특히 $r + s \ge n$이면 $r$차원 사영 부분공간과 $s$차원 사영 부분공간은 만난다.
   - (iv) $P \ne Q$가 $\mathbb{P}^n(k)$의 점이면 $P$와 $Q$를 모두 원소로 갖는 직선이 정확히 하나 있다. $P = [v]$, $Q = [w]$이면 $\mathbb{P}(\operatorname{span}_k(v, w))$이다.
   - (v) $n \ge 1$이라 하자. $u \in k^{n+1} - \{0\}$이면
     $$
     \begin{aligned}
     H_u = \{&[x] : u_1x_1 + \cdots \\
     &+ u_{n+1}x_{n+1} = 0\}
     \end{aligned}
     $$
     은 초평면이고, 모든 초평면은 이 꼴이다. $H_u = H_{u'}$인 것은 정확히 $[u] = [u']$일 때이다. $n = 2$이면 초평면은 직선과 같은 말이고, $H_u$는 [[lines-in-the-projective-plane|사영평면의 직선]]의 $\ell_u$이다.
5. (사영변환) $M$이 [[invertible-matrix-over-a-domain|가역행렬의 군]] $GL_{n+1}(k)$의 원소일 때 $M[v] = [Mv]$로 쓴다.
   - (i) $M[v]$는 대표와 무관하게 정해지고, $[v]$를 $M[v]$로 보내는 함수 $\mathbb{P}^n(k) \to \mathbb{P}^n(k)$는 전단사이다. 이것을 $M$이 정하는 **사영변환**(projective transformation)이라 한다. 단위행렬은 항등함수를 정하고 $M(NP) = (MN)P$이므로, $M^{-1}$은 역함수를 정한다. $n$이 $1$이나 $2$이면 이 함수는 [[projective-transformation|사영변환]]의 것과 같다.
   - (ii) $M$과 $M'$이 같은 사영변환을 정하는 것은 정확히 $M' = cM$인 $c \in k^{\times}$이 있을 때이다.
   - (iii) $W$가 부분공간이면 $M(W) = \{Mv : v \in W\}$는 차원이 $\dim_k W$인 부분공간이고, $M$이 정하는 사영변환에 의한 $\mathbb{P}(W)$의 상은 $\mathbb{P}(M(W))$이다. $\dim_k W = \dim_k W'$이면 $M(W) = W'$인 $M \in GL_{n+1}(k)$가 있다.
6. (점의 개수) $k$의 원소가 $q$개이면 $|\mathbb{P}^n(k)| = 1 + q + \cdots + q^n$이다. $\mathbb{P}^n(k)$의 $r$차원 사영 부분공간의 점은 $1 + q + \cdots + q^r$개이다.
:::

:::english
Let $k$ be a field, $k^{\times} = k - \{0\}$, and let $n \ge 0$ be an integer. The space $k^{n+1}$ is as in vector spaces over a field, and the $i$-th coordinate of $v$ is written $v_i$. Subspaces, linear independence and $\operatorname{span}_k$ are as in span and independence over a field, and $\dim_k$ is as in dimension over a field. $k^0$ is the set consisting of the empty sequence alone.

**Projective space.** For $v, w \in k^{n+1} - \{0\}$ let $v \sim w$ mean that $v = cw$ for some $c \in k^{\times}$. This is an equivalence relation. The set of all equivalence classes is called **projective $n$-space** over $k$ and is written $\mathbb{P}^n(k)$. Its elements are called **points**, the class of $v = (v_1, \dots, v_{n+1})$ is written $[v]$ or $[v_1 : \cdots : v_{n+1}]$, and $v$ is called a **representative** of this point. If $n$ is $1$ or $2$, these are the same sets as $\mathbb{P}^1(k)$ and $\mathbb{P}^2(k)$ of the projective plane over a field.

The following hold. Here $v, w \in k^{n+1} - \{0\}$.

1. (When two points are equal)
   - (i) $[v] = [w]$ exactly when $v = cw$ for some $c \in k^{\times}$, and such $c$ is unique. Hence whether the $i$-th coordinate is $0$ does not depend on the representative.
   - (ii) $[v] = [w]$ exactly when $v_i w_j = v_j w_i$ for all $i, j \in \{1, \dots, n+1\}$.
   - (iii) $[v] \ne [w]$ exactly when $v, w$ are linearly independent.
2. (One-dimensional subspaces) Sending $P$ to $P \cup \{0\}$ is a bijection from $\mathbb{P}^n(k)$ to the set of all one-dimensional subspaces of $k^{n+1}$, and it sends $[v]$ to $\operatorname{span}_k(v)$. If $k$ is finite and $n \ge 2$, this bijection carries points to the points of the projective space in designs of projective spaces with $V = k^{n+1}$.
3. (Charts) For $1 \le i \le n + 1$ let $U_i = \{[v] \in \mathbb{P}^n(k) : v_i \ne 0\}$, and for $a = (a_1, \dots, a_n) \in k^n$ let
   $$
   \begin{aligned}
   &u_i(a) \\
   &= [a_1 : \cdots : a_{i-1} : 1 : \\
   &\qquad a_i : \cdots : a_n].
   \end{aligned}
   $$
   Here $1$ is inserted in the $i$-th place.
   - (i) $u_i : k^n \to U_i$ is a bijection, and its inverse sends $[v]$ to the sequence obtained from $v_i^{-1}v$ by removing the $i$-th coordinate.
   - (ii) The union of $U_1, \dots, U_{n+1}$ is $\mathbb{P}^n(k)$.
   - (iii) $U_{n+1}$ is called the **standard affine chart**. If $n \ge 1$, sending $[w_1 : \cdots : w_n]$ to $[w_1 : \cdots : w_n : 0]$ is a bijection from $\mathbb{P}^{n-1}(k)$ to $\mathbb{P}^n(k) - U_{n+1}$. If $n = 0$, then $\mathbb{P}^0(k) = U_1 = \{[1]\}$.
4. (Projective linear subspaces) For a subspace $W$ of $k^{n+1}$ write $\mathbb{P}(W) = \{[v] : v \in W,\ v \ne 0\}$. If $r \ge 0$ and $\dim_k W = r + 1$, then $\mathbb{P}(W)$ is called an **$r$-dimensional projective linear subspace** of $\mathbb{P}^n(k)$. It is called a **line** if $r = 1$, a **plane** if $r = 2$, and a **hyperplane** if $n \ge 1$ and $r = n - 1$. Let $W$ and $W'$ be subspaces of $k^{n+1}$.
   - (i) $[v] \in \mathbb{P}(W)$ exactly when $v \in W$. $\mathbb{P}(W) \subseteq \mathbb{P}(W')$ exactly when $W \subseteq W'$, and hence $W$ and its dimension are determined by the set $\mathbb{P}(W)$. $\mathbb{P}(W) = \emptyset$ exactly when $W = \{0\}$.
   - (ii) If $b_1, \dots, b_{r+1}$ is a basis of $W$, then sending $[c]$ to $[c_1b_1 + \cdots + c_{r+1}b_{r+1}]$ is a bijection $\mathbb{P}^r(k) \to \mathbb{P}(W)$.
   - (iii) $\mathbb{P}(W) \cap \mathbb{P}(W') = \mathbb{P}(W \cap W')$ and
     $$
     \begin{aligned}
     &\dim_k(W \cap W') \\
     &\ge \dim_k W + \dim_k W' \\
     &\quad - (n + 1).
     \end{aligned}
     $$
     In particular, if $r + s \ge n$, then an $r$-dimensional and an $s$-dimensional projective linear subspace meet.
   - (iv) If $P \ne Q$ are points of $\mathbb{P}^n(k)$, there is exactly one line containing both $P$ and $Q$. If $P = [v]$ and $Q = [w]$, it is $\mathbb{P}(\operatorname{span}_k(v, w))$.
   - (v) Let $n \ge 1$. If $u \in k^{n+1} - \{0\}$, then
     $$
     \begin{aligned}
     H_u = \{&[x] : u_1x_1 + \cdots \\
     &+ u_{n+1}x_{n+1} = 0\}
     \end{aligned}
     $$
     is a hyperplane, and every hyperplane has this form. $H_u = H_{u'}$ exactly when $[u] = [u']$. If $n = 2$, hyperplane means the same as line, and $H_u$ is the $\ell_u$ of lines in the projective plane.
5. (Projective transformations) For an element $M$ of the group of invertible matrices $GL_{n+1}(k)$ write $M[v] = [Mv]$.
   - (i) $M[v]$ does not depend on the representative, and the map $\mathbb{P}^n(k) \to \mathbb{P}^n(k)$ sending $[v]$ to $M[v]$ is a bijection. It is called the **projective transformation** defined by $M$. The identity matrix defines the identity map and $M(NP) = (MN)P$, so $M^{-1}$ defines the inverse map. If $n$ is $1$ or $2$, this map is the same as in projective transformations.
   - (ii) $M$ and $M'$ define the same projective transformation exactly when $M' = cM$ for some $c \in k^{\times}$.
   - (iii) If $W$ is a subspace, then $M(W) = \{Mv : v \in W\}$ is a subspace of dimension $\dim_k W$, and the image of $\mathbb{P}(W)$ under the projective transformation defined by $M$ is $\mathbb{P}(M(W))$. If $\dim_k W = \dim_k W'$, there is $M \in GL_{n+1}(k)$ with $M(W) = W'$.
6. (Number of points) If $k$ has $q$ elements, then $|\mathbb{P}^n(k)| = 1 + q + \cdots + q^n$. An $r$-dimensional projective linear subspace of $\mathbb{P}^n(k)$ has $1 + q + \cdots + q^r$ points.
:::

## 직관

사영평면을 만들 때 $k^3$에서 원점을 지나는 직선 하나하나를 점으로 불렀습니다. 그 만드는 법에서 $3$이라는 수가 하는 일은 없습니다. $k^{n+1}$에서 원점을 지나는 직선을 점으로 부르면 $n$차원 사영공간이 됩니다. 좌표는 하나 더 많지만 비만 뜻이 있으므로 움직일 수 있는 방향은 $n$개입니다.

좌표 하나가 $0$이 아니면 그 좌표를 $1$로 맞출 수 있고, 남은 $n$개의 좌표가 점을 정합니다. 이것이 좌표조각입니다. 사영공간은 $k^n$의 사본 $n + 1$장으로 덮여 있고, 한 장에서 보이지 않는 점은 다른 장에서 보입니다. 어느 점이든 가까이에서 보고 싶으면 그 점이 보이는 장을 골라 보통의 좌표로 계산하면 됩니다.

사영 부분공간의 차원이 벡터공간의 차원보다 $1$ 작은 것도 같은 까닭입니다. 점은 $1$차원 부분공간이므로 $0$차원, 직선은 $2$차원 부분공간이므로 $1$차원입니다. 이렇게 세면 두 부분공간이 만나는지는 선형대수의 문제가 됩니다. $k^{n+1}$ 안에서 차원의 합이 $n + 1$을 넘는 두 부분공간은 $0$이 아닌 벡터를 함께 갖습니다. 평행하다는 예외가 없습니다.

:::remark[(1)–(6)의 증명]
**동치관계.** $v = 1v$이고, $v = cw$이면 $w = c^{-1}v$이며, $v = cw$, $w = dx$이면 $v = (cd)x$이고 $cd \ne 0$이다. $n$이 $1$이나 $2$일 때 체 위의 사영평면의 정의와 글자 그대로 같다.

**1.** (i) 앞부분은 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]이다. $w_i \ne 0$인 $i$가 있고 $c = v_i w_i^{-1}$이어야 하므로 $c$는 하나뿐이다. $c \ne 0$이므로 $cw_i = 0$인 것은 정확히 $w_i = 0$일 때이다.

(ii) $v = cw$이면 $v_i w_j = cw_i w_j = v_j w_i$이다. 거꾸로 등식이 모두 성립한다고 하고 $w_i \ne 0$인 $i$를 잡아 $c = v_i w_i^{-1}$이라 하면, 모든 $j$에서 $v_j = v_j w_i w_i^{-1} = v_i w_j w_i^{-1} = cw_j$이다. $v = cw \ne 0$이므로 $c \ne 0$이다.

(iii) $w \ne 0$이므로 체 위의 생성과 일차독립의 (3)의 (iii)과 (4)의 (i)에 의해, $w, v$가 일차독립인 것은 정확히 $v \notin \operatorname{span}_k(w)$일 때이다. 일차독립인지는 두 벡터의 순서와 무관하다. $v \in \operatorname{span}_k(w)$이면 $v = cw$이고 $v \ne 0$이므로 $c \ne 0$이다. 따라서 이것은 $[v] = [w]$와 같다.

**2.** $c \ne 0$이면 $cv \ne 0$이므로 $\operatorname{span}_k(v) - \{0\} = \{cv : c \in k^{\times}\} = [v]$이고, $[v] \cup \{0\} = \operatorname{span}_k(v)$는 벡터 하나 $v$를 [[basis-over-a-field|기저]]로 갖는 $1$차원 부분공간이다. $0$을 빼면 $P$를 되찾으므로 단사이다. $1$차원 부분공간은 $0$이 아닌 벡터 하나로 된 기저 $v$를 가지므로 $\operatorname{span}_k(v)$ 꼴이고, 전사이다. 뒤 문장은 [[designs-of-projective-spaces|그 항목]]의 점의 정의이다.

**3.** (i) $u_i(a)$의 대표는 $i$째 좌표가 $1$이므로 $u_i(a) \in U_i$이다. $u_i(a) = u_i(b)$이면 두 대표가 $c$배이고 $i$째 좌표에서 $c = 1$이므로 $a = b$이다. $v_i \ne 0$이면 $[v] = [v_i^{-1}v]$이고, $v_i^{-1}v$의 $i$째 좌표는 $1$이므로 여기서 $i$째 좌표를 뺀 열 $a$에서 $u_i(a) = [v]$이다. 전사이고, [[inverse-function|역함수]]가 말한 대로이다.

(ii) $v \ne 0$이면 $v_i \ne 0$인 $i$가 있다.

(iii) $n \ge 1$이라 하자. $w \in k^n - \{0\}$이면 $(w, 0) \ne 0$이고, $c \in k^{\times}$에 대하여 $w = cw'$인 것은 정확히 $(w, 0) = c(w', 0)$일 때이다. 그러므로 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 함수가 정해지고 (1)의 (i)에 의해 단사이다. $v_{n+1} = 0$인 $v \ne 0$은 모두 $(w, 0)$, $w \ne 0$ 꼴이므로 상은 $\mathbb{P}^n(k) - U_{n+1}$이다. $n = 0$이면 $c \in k^{\times}$에서 $[c] = [1]$이다.

**4.** (i) $[v] \in \mathbb{P}(W)$이면 $v = cw$인 $w \in W$와 $c$가 있으므로 $v \in W$이다. 거꾸로는 정의이다. $\mathbb{P}(W) \subseteq \mathbb{P}(W')$이면 $0$이 아닌 $v \in W$마다 $[v] \in \mathbb{P}(W')$이므로 $v \in W'$이다. 거꾸로는 분명하다. 두 포함을 함께 쓰면 $\mathbb{P}(W) = \mathbb{P}(W')$인 것은 정확히 $W = W'$일 때이다. $W \ne \{0\}$이면 $0$이 아닌 $v \in W$가 $\mathbb{P}(W)$의 점을 준다.

(ii) $T(c) = c_1b_1 + \cdots + c_{r+1}b_{r+1}$은 $k^{r+1}$에서 $W$로 가는 동형사상이다([[linear-maps-over-a-field|체 위의 선형사상]]의 (7)). $c \ne 0$이면 $T(c) \ne 0$이고, $T(c) = eT(c')$인 것은 정확히 $c = ec'$일 때이다. 따라서 함수가 정해지고 단사이며, $T$가 $W$로의 전사이므로 전사이다.

(iii) (i)에 의해 $[v]$가 왼쪽에 속하는 것은 정확히 $v \in W \cap W'$일 때이고, $W \cap W'$은 부분공간이다. $t = \dim_k(W \cap W')$, $a = \dim_k W$, $b = \dim_k W'$이라 하자. [[basis-extension-over-a-field|기저로 늘리기]]의 (5)와 (2)에 의해 $W \cap W'$의 기저 $e_1, \dots, e_t$를 $W$의 기저 $e_1, \dots, e_t, x_1, \dots, x_{a-t}$와 $W'$의 기저 $e_1, \dots, e_t, y_1, \dots, y_{b-t}$로 늘릴 수 있다. 이어 붙인 길이 $a + b - t$의 열
$$
\begin{aligned}
&e_1, \dots, e_t,\ x_1, \dots, x_{a-t}, \\
&y_1, \dots, y_{b-t}
\end{aligned}
$$
가 일차독립임을 보이자. $\sum \alpha_i e_i + \sum \beta_i x_i + \sum \gamma_i y_i = 0$이면 $z = \sum \gamma_i y_i = -\sum \alpha_i e_i - \sum \beta_i x_i$는 $W \cap W'$에 속하므로 $z = \sum \delta_i e_i$로 쓸 수 있다. $e_1, \dots, e_t, y_1, \dots, y_{b-t}$가 일차독립이므로 모든 $\gamma_i = 0$이고, 그러면 $\sum \alpha_i e_i + \sum \beta_i x_i = 0$에서 모든 $\alpha_i$와 $\beta_i$도 $0$이다. $\dim_k k^{n+1} = n + 1$이므로 체 위의 차원의 (5)의 (i)에 의해 $a + b - t \le n + 1$이다. $a = r + 1$, $b = s + 1$, $r + s \ge n$이면 $t \ge r + s + 2 - (n + 1) \ge 1$이므로 (i)에 의해 $\mathbb{P}(W \cap W') \ne \emptyset$이다.

(iv) (1)의 (iii)에 의해 $v, w$는 일차독립이므로 $L = \operatorname{span}_k(v, w)$는 $2$차원이고 $\mathbb{P}(L)$은 $P$와 $Q$를 원소로 갖는 직선이다. $\mathbb{P}(W)$도 그런 직선이면 (i)에 의해 $v, w \in W$이므로 $L \subseteq W$이고, 둘 다 $2$차원이므로 기저로 늘리기의 (5)에 의해 $L = W$이다.

(v) $\lambda_u(x) = u_1x_1 + \cdots + u_{n+1}x_{n+1}$이라 하면 $\lambda_u : k^{n+1} \to k$는 선형사상이고($1 \times (n+1)$ 행렬과의 곱이다), $u_i \ne 0$이면 표준기저의 $e_i$에서 값이 $u_i$이므로 상은 $\{0\}$이 아니고, $k$가 $1$차원이므로 상은 $k$ 전체이다. [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해 $\dim_k \operatorname{Ker} \lambda_u = n$이고 $H_u = \mathbb{P}(\operatorname{Ker} \lambda_u)$는 초평면이다. 거꾸로 $\dim_k W = n$이라 하자. $W$의 기저 $b_1, \dots, b_n$을 $k^{n+1}$의 기저 $b_1, \dots, b_{n+1}$로 늘리고, $x$를 그 기저에 관한 마지막 좌표로 보내는 함수를 $\lambda$라 하자. $\lambda$는 선형사상이고 $\operatorname{Ker} \lambda = W$이다. $u_i = \lambda(e_i)$라 하면 $\lambda = \lambda_u$이고, $\lambda(b_{n+1}) = 1$이므로 $u \ne 0$이다. 따라서 $\mathbb{P}(W) = H_u$이다.

$[u] = [u']$이면 $\lambda_u$가 $\lambda_{u'}$의 $0$이 아닌 상수배이므로 $H_u = H_{u'}$이다. $H_u = H_{u'}$이면 (i)에 의해 두 핵은 같은 부분공간 $W$이다. $x \notin W$인 $x$를 잡고 $c = \lambda_u(x)\lambda_{u'}(x)^{-1}$이라 하면 $c \ne 0$이고, $\lambda_u - c\lambda_{u'}$의 핵은 $W$를 포함하고 $x$를 원소로 가지므로 차원이 $n$보다 크다. 그래서 핵은 $k^{n+1}$이고, 표준기저에서의 값을 보면 $u = cu'$이다. $n = 2$이면 초평면과 직선은 모두 $2$차원 부분공간의 $\mathbb{P}(W)$이고, $H_u$를 정하는 식은 사영평면의 직선의 $\ell_u$를 정하는 식과 같다.

**5.** (i) $M$이 가역이므로 $v \ne 0$이면 $Mv \ne 0$이고, $M(cv) = c(Mv)$이므로([[matrix-product-over-a-ring|환 위의 행렬의 곱]]의 (2)) 동치류 위의 연산의 (1)에 의해 $M[v]$가 정해진다. $I_{n+1}v = v$이고 $M(Nv) = (MN)v$이므로(같은 항목의 (1)과 (3)) 뒤의 말이 성립하고, $M^{-1}$이 정하는 함수가 양쪽 역이므로 전단사이다.

(ii) $M' = cM$이면 $M'v = c(Mv)$이다. 거꾸로 같은 변환을 정한다고 하고 $N = M^{-1}M'$이라 하자. $N$은 항등함수를 정하므로 표준기저의 $e_i$마다 $Ne_i = c_ie_i$인 $c_i \in k^{\times}$이 있고, $s = e_1 + \cdots + e_{n+1}$에서 $Ns = cs$인 $c \in k^{\times}$이 있다. $Ns = \sum c_ie_i$이므로 모든 $c_i = c$이다. 열이 모두 같으므로 $N = cI_{n+1}$이고 $M' = MN = cM$이다.

(iii) $v$를 $Mv$로 보내는 함수는 $k^{n+1}$에서 자기 자신으로 가는 동형사상이므로 $W$의 기저를 일차독립인 열로 보내고 그 열은 $M(W)$를 생성한다(체 위의 선형사상의 (2)와 (3)). $[v]$, $v \in W - \{0\}$의 상은 $[Mv]$이므로 상은 $\mathbb{P}(M(W))$이다. $\dim_k W = \dim_k W' = m$이면 $W$와 $W'$의 기저를 각각 $k^{n+1}$의 기저 $b_1, \dots, b_{n+1}$과 $b_1', \dots, b_{n+1}'$으로 늘린다. $b_i$를 열로 하는 행렬 $B$와 $b_i'$을 열로 하는 행렬 $B'$은 $k^{n+1}$의 동형사상의 행렬이므로 가역이고([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)와 (5)), $M = B'B^{-1}$은 $b_i$를 $b_i'$으로 보낸다. 따라서 $M(W) = W'$이다.

**6.** $n$에 관한 [[mathematical-induction|귀납법]]을 쓴다. $n = 0$이면 점이 하나이다. $n \ge 1$이면 (3)에 의해 $\mathbb{P}^n(k)$는 $k^n$과 전단사가 있는 $U_{n+1}$과 $\mathbb{P}^{n-1}(k)$와 전단사가 있는 나머지의 서로소인 합집합이다. $|k^n| = q^n$이므로([[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)) [[image-of-finite-set|유한집합의 상]]의 2와 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $|\mathbb{P}^n(k)| = q^n + (1 + q + \cdots + q^{n-1})$이다. 사영 부분공간의 점의 개수는 (4)의 (ii)의 전단사로 $|\mathbb{P}^r(k)|$와 같다.
:::

## 예시와 반례

:::example[한 점을 네 좌표조각에서 보기]
$\mathbb{P}^3(\mathbb{Q})$의 점 $P = [2 : 0 : -1 : 4]$는 둘째 좌표가 $0$이므로 $U_1$, $U_3$, $U_4$에 들고 $U_2$에는 들지 않습니다. 표준 좌표조각 $U_4$에서는 $\tfrac{1}{4}$배를 해서 $(\tfrac{1}{2}, 0, -\tfrac{1}{4})$이고, $U_1$에서는 $\tfrac{1}{2}$배를 해서 $(0, -\tfrac{1}{2}, 2)$이며, $U_3$에서는 $-1$배를 해서 $(-2, 0, -4)$입니다. 같은 점의 세 가지 좌표입니다.
:::

:::example[공간의 두 직선]
$\mathbb{P}^3(k)$에서 직선 $\mathbb{P}(\operatorname{span}_k(e_1, e_2))$와 $\mathbb{P}(\operatorname{span}_k(e_3, e_4))$는 만나지 않습니다. 두 부분공간이 $\{0\}$에서만 만나기 때문입니다. (4)의 (iii)에서 $r = s = 1$, $n = 3$이면 $r + s = 2 < 3$이라 만난다는 결론이 나오지 않습니다. 평면과 직선은 $2 + 1 \ge 3$이므로 언제나 만나고, 서로 다른 두 평면은 $\dim_k(W \cap W') \ge 3 + 3 - 4 = 2$이므로 적어도 직선 하나를 함께 갖습니다. $W \ne W'$이면 교집합이 $3$차원일 수 없으므로 꼭 직선입니다.
:::

:::example[원소가 셋인 체 위의 공간]
$k = \mathbb{Z}_3$이면 $\mathbb{P}^3(k)$의 점은 $1 + 3 + 9 + 27 = 40$개입니다. $k^4 - \{0\}$의 원소 $80$개가 $v$와 $-v$의 짝으로 묶인 것과 맞습니다. 직선 하나에는 점이 $4$개, 평면 하나에는 $13$개 있습니다.
:::

:::example[평행한 두 평면이 만나는 곳]
$k^3$에서 $x_1 + x_2 + x_3 = 0$과 $x_1 + x_2 + x_3 = 1$은 만나지 않습니다. 표준 좌표조각 $U_4$로 옮겨 보면 두 평면은 초평면 $X_1 + X_2 + X_3 = 0$과 $X_1 + X_2 + X_3 - X_4 = 0$에서 $x_4 \ne 0$인 부분입니다. 두 초평면의 교집합은 $x_4 = 0$이고 $x_1 + x_2 + x_3 = 0$인 점 전체로, 직선 하나입니다. 만나는 곳이 모두 $U_4$ 밖에 있습니다.
:::

:::counterexample[좌표조각을 하나 빼기]
$U_1, \dots, U_{n+1}$ 가운데 하나만 빼도 사영공간이 덮이지 않습니다. $U_i$를 빼면 $[e_i]$가 남습니다. $e_i$는 $i$째 좌표만 $0$이 아니기 때문입니다.
:::

:::counterexample[좌표축 방향의 점만 보고 견주기]
$[e_1], \dots, [e_{n+1}]$에서 값이 같은 두 사영변환이라도 서로 다를 수 있습니다. $\mathbb{P}^1(\mathbb{R})$에서 대각성분이 $1, 2$인 대각행렬은 $[1 : 0]$과 $[0 : 1]$을 움직이지 않지만 $[1 : 1]$을 $[1 : 2]$로 보내므로 항등변환이 아닙니다. (5)의 (ii)의 증명에서 $e_1, \dots, e_{n+1}$과 함께 그 합까지 본 까닭입니다.
:::

## 확인 질문

:::check[$\mathbb{P}^4(k)$에서 두 평면은 언제나 만납니까? 교집합이 한 점일 수 있습니까?]
언제나 만납니다. $r = s = 2$, $n = 4$이면 $r + s \ge n$입니다. 한 점일 수 있습니다. $W = \operatorname{span}_k(e_1, e_2, e_3)$과 $W' = \operatorname{span}_k(e_3, e_4, e_5)$이면 $W \cap W' = \operatorname{span}_k(e_3)$이므로 교집합은 $[e_3]$ 하나입니다.
:::

:::check[$\mathbb{P}(W)$를 정할 때 $W$를 부분공간이 아닌 집합으로 잡으면 (4)의 (i)의 첫 문장이 그대로 성립합니까?]
그렇지 않습니다. $W = \{(1, 0)\} \subseteq \mathbb{R}^2$이면 $[2 : 0] = [1 : 0]$이 $\{[v] : v \in W\}$에 들지만 $(2, 0) \notin W$입니다. $W$가 상수배에 닫혀 있다는 것을 썼습니다.
:::
