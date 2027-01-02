---
title: 실사영공간과 그라스만 다양체
title_en: "Real Projective Spaces and Grassmannians"
aliases: ["실그라스만 다양체", "그라스만 다양체의 차트", "실사영공간의 차트", "동차좌표의 차트", "real Grassmannian", "real projective space as a manifold"]
kind: theorem
field: low-dimensional-topology
msc: ["14M15", "57R05"]
level: grad
summary: "ℝⁿ 의 k차원 부분공간 전체의 집합이 k(n−k)차원 콤팩트 다양체임을 증명한다. 부분공간을 직교사영의 행렬로 보내는 사상으로 위상을 알아보고, k = 1 인 경우로 실사영공간을 얻으며, 직교 여공간을 취하는 것이 미분동형임을 보인다."
requires: [manifold-from-charts, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, smooth-map-on-a-subset, rules-for-k-times-continuously-differentiable-maps, grassmannian-and-pluecker-embedding, matrix-space-metric, rank-of-a-matrix, row-rank-equals-column-rank, determinant-and-invertibility, trace-of-product, orthogonal-projection, orthogonal-projection-is-self-adjoint, orthogonal-complement, properties-of-orthogonal-projection, homeomorphism, continuous-image-of-compact, compact-space, orbit-space-examples, covering-from-a-group-action, projections-of-rank-one, unit-sphere-in-rn, metric-space-is-hausdorff, universal-property-of-quotient-maps]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "3.3, p. 73–75; 6장의 (2), p. 127"
    checked: original
    note: "출처는 부분공간을 직교사영의 행렬로 보내는 전단사로 그라스만 다양체를 대칭행렬의 공간 안에 놓고, 직교군 O(n)의 작용으로 한 점에서만 차트를 만들어 다양체임을 보인다. p. 74 에는 부분공간을 선형사상의 그래프로 보는 차트도 있다. 이 항목은 그래프의 차트로 추상 다양체를 먼저 만들고, 직교사영의 행렬은 하우스도르프와 콤팩트를 확인하는 데에 쓴다. 그래프에 사영의 행렬을 주는 사상을 출처는 매끄럽다고만 적고, 이 항목은 식 B(BᵀB)⁻¹Bᵀ 에서 읽는다. p. 127 은 실사영공간을 원점을 뺀 공간의 몫으로 다시 만들어 (4)의 (i)의 차트를 주고, 구면의 대척점을 붙인 공간과 같다고 적는다."
  - ref: seri-analysis-on-manifolds
    loc: "Quotient manifolds, 1-manifolds.tex:487–554"
    checked: original
    note: "실사영공간을 원점을 뺀 공간의 몫으로 정의하고 비율의 차트를 준다. 구면의 대척점을 붙인 공간과 위상동형이라는 것은 505–508행의, 콤팩트라는 것은 551–554행의 연습문제이다. 출처는 좌표의 번호를 0 부터 매긴다."
  - ref: chua-differential-geometry
    loc: "Manifolds, dg.tex:263–265"
    checked: original
    note: "실사영공간을 직선들의 집합으로 정의하고 한 좌표를 1 로 맞추는 차트를 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $0 \le k \le n$인 정수 $k$에 대하여 $\mathbb{R}^n$의 $k$차원 부분공간 전체의 집합을 $\operatorname{Gr}(k, n)$으로 쓴다. $k \ge 1$이면 [[grassmannian-and-pluecker-embedding|그라스만 다양체와 플뤼커 좌표]]에서 체를 $\mathbb{R}$로 둔 집합과 같다. $k = 0$이거나 $k = n$이면 $\operatorname{Gr}(k, n)$은 한 점 집합이고, $0$차원 다양체로 본다.

이제 $1 \le k \le n - 1$이라 하자. 행렬의 공간에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 위상을 준다. $W \in \operatorname{Gr}(k, n)$의 **기저 행렬**은 열들이 $W$의 기저인 $n \times k$ 행렬이다. $n \times l$ 행렬 $B$와 $I \subseteq \{1, \dots, n\}$에 대하여, 번호가 $I$에 드는 행만 차례로 남긴 행렬을 $B_I$로 쓴다. $n \times n$ 행렬 $Q$에서 번호가 $I$인 행과 번호가 $I'$인 열만 남긴 행렬은 $Q_{I,I'}$으로 쓴다. 아래에서 $I$는 원소가 $k$개인 $\{1, \dots, n\}$의 부분집합이고 $I^c$는 그 여집합이다.

**그래프의 차트.** 어떤(따라서 모든) 기저 행렬 $B$에서 $B_I$가 가역인 $W \in \operatorname{Gr}(k, n)$ 전체의 집합을 $U_I$라 하고, $W \in U_I$에서
$$
x_I(W) = \operatorname{vec}\bigl(B_{I^c}(B_I)^{-1}\bigr) \in \mathbb{R}^{k(n-k)}
$$
으로 둔다. 이 값은 기저 행렬 $B$의 선택에 따르지 않는다.

**직교사영의 행렬.** $\mathbb{R}^n$에서 $W$로의 [[orthogonal-projection|직교사영]]의 행렬을 $P_W$로 쓰고
$$
\begin{aligned}
&\mathcal{G}_{k,n} = \{Q \in M_{n \times n}(\mathbb{R}) : Q^T = Q, \\
&\quad Q^2 = Q,\ \operatorname{tr} Q = k\}
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (다양체) $x_I$는 모두 $\mathbb{R}^{k(n-k)}$ 위로 가는 전단사이고, $\operatorname{Gr}(k, n)$에는 모든 $(U_I, x_I)$를 차트로 갖는 $k(n-k)$차원 매끄러운 구조가 꼭 하나 있다. 이 다양체는 콤팩트하다.
2. (사영 행렬로 본 위상) $W$를 $P_W$로 보내는 사상은 $\operatorname{Gr}(k, n)$에서 $\mathcal{G}_{k,n}$으로 가는 위상동형사상이고, $W$를 $\operatorname{vec} P_W$로 보내는 $\operatorname{Gr}(k, n) \to \mathbb{R}^{n^2}$은 매끄럽다.
3. (차트를 행렬에서 읽기) $\mathcal{D}_I = \{Q \in M_{n \times n}(\mathbb{R}) : \det Q_{I,I} \ne 0\}$은 열린집합이고, $Q$를
   $$
   R_I(Q) = \operatorname{vec}\bigl(Q_{I^c,I}(Q_{I,I})^{-1}\bigr)
   $$
   로 보내는 $R_I : \mathcal{D}_I \to \mathbb{R}^{k(n-k)}$는 매끄럽다. $W \in U_I$인 것은 정확히 $P_W \in \mathcal{D}_I$일 때이고, 이때 $R_I(P_W) = x_I(W)$이다.
4. (실사영공간) $v \in \mathbb{R}^{n+1} - \{0\}$이 생성하는 직선을 $[v] \in \operatorname{Gr}(1, n+1)$로 쓰고 $v$를 그 **동차좌표**라 한다. $[v] = [w]$인 것은 정확히 $0$이 아닌 실수 $t$에 대하여 $w = tv$일 때이다.
   - (i) $U_i = \{[v] : v_i \ne 0\}$ 위에서 $i$번째를 뺀 비율 $(v_j/v_i)_{j \ne i}$를 주는 사상 $n+1$개는 $n$차원 다양체 $\operatorname{Gr}(1, n+1)$의 아틀라스이고, $v$를 $[v]$로 보내는 사상 $\mathbb{R}^{n+1} - \{0\} \to \operatorname{Gr}(1, n+1)$은 매끄럽다.
   - (ii) [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (3)의 $\mathbb{R}\mathrm{P}^n$에서 $\operatorname{Gr}(1, n+1)$로 가고 $\{z, -z\}$를 $[z]$로 보내는 사상은 위상동형사상이다. 이것으로 $\mathbb{R}\mathrm{P}^n$을 $n$차원 다양체로 보고, $\operatorname{Gr}(1, n+1)$도 $\mathbb{R}\mathrm{P}^n$으로 쓴다.
   - (iii) $z \in \mathbb{S}^n$이면 $P_{[z]} = zz^T$이고, $[z]$를 $\operatorname{vec} P_{[z]}$로 보내는 사상은 $\mathbb{R}\mathrm{P}^n$에서 [[projections-of-rank-one|계수 1 인 사영의 다양체]] $\mathcal{P}^n$으로 가는 위상동형사상이다.
5. (직교 여공간) $W$를 $W^\perp$로 보내는 사상은 $\operatorname{Gr}(k, n)$에서 $\operatorname{Gr}(n-k, n)$으로 가는 미분동형이다. $W \in U_I$이고 $x_I(W) = \operatorname{vec} A$이면 $W^\perp \in U_{I^c}$이고 $x_{I^c}(W^\perp) = \operatorname{vec}(-A^T)$이다.
:::

:::english
For $0 \le k \le n$ let $\operatorname{Gr}(k, n)$ be the set of $k$-dimensional subspaces of $\mathbb{R}^n$; for $k \in \{0, n\}$ it is a point. Let $1 \le k \le n - 1$. A **basis matrix** of $W$ is an $n \times k$ matrix whose columns form a basis of $W$. For $I \subseteq \{1, \dots, n\}$ with $k$ elements, let $U_I$ be the set of $W$ with $B_I$ invertible and $x_I(W) = \operatorname{vec}(B_{I^c}B_I^{-1})$; this does not depend on $B$. Let $P_W$ be the matrix of the orthogonal projection onto $W$ and $\mathcal{G}_{k,n} = \{Q : Q^T = Q = Q^2,\ \operatorname{tr} Q = k\}$.

1. (Manifold) Each $x_I$ is a bijection onto $\mathbb{R}^{k(n-k)}$, and $\operatorname{Gr}(k, n)$ has exactly one smooth structure for which all $(U_I, x_I)$ are charts. It is a compact manifold of dimension $k(n-k)$.
2. (Topology via projections) $W \to P_W$ is a homeomorphism onto $\mathcal{G}_{k,n}$, and $W \to \operatorname{vec} P_W$ is smooth.
3. (Reading charts from matrices) On the open set $\mathcal{D}_I = \{\det Q_{I,I} \ne 0\}$ the map $R_I(Q) = \operatorname{vec}(Q_{I^c,I}Q_{I,I}^{-1})$ is smooth; $W \in U_I$ exactly when $P_W \in \mathcal{D}_I$, and then $R_I(P_W) = x_I(W)$.
4. (Real projective space) Write $[v]$ for the line spanned by $v \in \mathbb{R}^{n+1} - \{0\}$; $v$ is a vector of **homogeneous coordinates**. (i) The maps $[v] \to (v_j/v_i)_{j \ne i}$ on $\{v_i \ne 0\}$ form an atlas of the $n$-manifold $\operatorname{Gr}(1, n+1)$, and $v \to [v]$ is smooth. (ii) $\{z, -z\} \to [z]$ is a homeomorphism from the orbit space $\mathbb{R}\mathrm{P}^n$ of the antipodal action; we use it to regard $\mathbb{R}\mathrm{P}^n$ as a manifold. (iii) $P_{[z]} = zz^T$ for $z \in \mathbb{S}^n$, and $[z] \to \operatorname{vec} P_{[z]}$ is a homeomorphism onto $\mathcal{P}^n$.
5. (Orthogonal complement) $W \to W^\perp$ is a diffeomorphism $\operatorname{Gr}(k, n) \to \operatorname{Gr}(n-k, n)$. If $x_I(W) = \operatorname{vec} A$, then $x_{I^c}(W^\perp) = \operatorname{vec}(-A^T)$.
:::

## 직관

평면의 원점을 지나는 직선은 기울기 하나로 정해집니다. 수직인 직선만 빠집니다. $k$차원 부분공간도 마찬가지로, 좌표 가운데 $k$개를 골라 나머지 $n - k$개를 그 선형함수로 나타내면 $(n-k) \times k$ 행렬 하나로 정해집니다. 이것이 $x_I$이고, 기울기를 재는 방향을 $I$로 고른 것입니다. 부분공간을 $I$ 쪽 좌표공간 위의 그래프로 볼 수 없으면 다른 $I$를 씁니다. 그래서 차원이 $k(n-k)$입니다.

좌표를 바꾸는 식은 행렬의 곱과 역이므로 매끄럽습니다. 남는 일은 하우스도르프와 콤팩트를 확인하는 것인데, 부분공간은 행렬이 아니라서 거리를 바로 잴 수 없습니다. 직교사영의 행렬은 부분공간마다 하나뿐인 행렬이므로 이 일을 맡습니다. 직교사영의 행렬은 노름이 모두 $\sqrt{k}$이고, 등식으로 정해진 닫힌집합을 이룹니다.

## 증명

:::idea
기저 행렬을 $B_I = I_k$가 되도록 고치면 $W$와 행렬 $A = B_{I^c}$가 하나씩 짝지어진다. $P_W = B(B^TB)^{-1}B^T$를 이 $B$로 쓰면 $A$에 대한 유리식이고, 거꾸로 $P_W$의 두 조각의 비가 $A$이다.
:::

:::hint
$S = (B^TB)^{-1}$로 두고 $B_I = I_k$일 때 $P_W$의 $(I, I)$ 조각과 $(I^c, I)$ 조각을 계산하라.
:::

:::proof
**준비.** $B$가 $W$의 기저 행렬이면 다른 기저 행렬은 $C \in GL_k(\mathbb{R})$에 대한 $BC$이고, $(BC)_I = B_IC$이므로 $B_I$의 가역성과 $B_{I^c}(B_I)^{-1}$은 $B$에 따르지 않는다. $(n-k) \times k$ 행렬 $A$에 대하여 $B_I = I_k$, $B_{I^c} = A$인 $n \times k$ 행렬을 $B^I(A)$로 쓴다. 그 열은 일차독립이므로 [[rank-of-a-matrix|열공간]]은 $U_I$의 원소이고, $\operatorname{vec} A$는 그 $x_I$의 값이다. $W \in U_I$의 기저 행렬 $B$에 대하여 $B(B_I)^{-1}$은 $W$의 기저 행렬이고 $B^I(B_{I^c}(B_I)^{-1})$이다. 따라서 $x_I : U_I \to \mathbb{R}^{k(n-k)}$는 전단사이고 역은 $\operatorname{vec} A$를 $B^I(A)$의 열공간으로 보낸다.

$B$가 $W$의 기저 행렬이면 $B^TB$는 가역이다. $B^TBu = 0$이면 $\lVert Bu \rVert^2 = u^TB^TBu = 0$이고 열이 일차독립이므로 $u = 0$이기 때문이다. $Q = B(B^TB)^{-1}B^T$라 하자. $z \in \mathbb{R}^n$이면 $Qz \in W$이고 $B^T(z - Qz) = 0$이므로 $z - Qz$는 $W$와 직교한다. 곧
$$
P_W = B(B^TB)^{-1}B^T
$$
이다. [[trace-of-product|곱의 대각합]]의 (1)에 의해 $\operatorname{tr} P_W = \operatorname{tr}\bigl((B^TB)^{-1}B^TB\bigr) = k$이므로 [[orthogonal-projection-is-self-adjoint|자기수반 멱등사상과 직교사영]]의 (4)에 의해 $P_W \in \mathcal{G}_{k,n}$이고 $W = \operatorname{Col} P_W$이다. 거꾸로 $Q \in \mathcal{G}_{k,n}$이면 같은 인용에 의해 $Q$는 $E = \operatorname{Col} Q$로의 직교사영의 행렬이고, 차원이 $d$인 부분공간으로의 직교사영의 행렬은 대각합이 $d$이므로($d = 0$, $n$일 때는 영행렬과 $I_n$이다. [[properties-of-orthogonal-projection|직교사영의 성질과 행렬]]의 (4)) $\dim E = k$이다. 그러므로 $P : W \to P_W$는 $\operatorname{Gr}(k, n)$에서 $\mathcal{G}_{k,n}$으로 가는 전단사이다.

**(1)의 차트.** [[manifold-from-charts|차트로 다양체 만들기]]의 가정을 확인한다. $I$는 유한 개이고 $x_I$의 상은 $\mathbb{R}^{k(n-k)}$ 전체이다. $W$의 기저 행렬의 계수는 $k$이므로 [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)에 의해 일차독립인 행이 $k$개 있고, 그 번호의 집합 $I$에서 $B_I$는 가역이다. 따라서 $U_I$들은 $\operatorname{Gr}(k, n)$을 덮는다. $J$도 원소가 $k$개인 부분집합이면
$$
\begin{aligned}
&x_I(U_I \cap U_J) \\
&\quad = \{\operatorname{vec} A : \det B^I(A)_J \ne 0\}
\end{aligned}
$$
이고, 이것은 다항식이 $0$이 아닌 곳이므로 열린집합이다. 그 위에서
$$
\begin{aligned}
&(x_J \circ x_I^{-1})(\operatorname{vec} A) \\
&\quad = \operatorname{vec}\bigl(B^I(A)_{J^c}\,(B^I(A)_J)^{-1}\bigr)
\end{aligned}
$$
의 성분은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (7), (8)에 의해 매끄럽다.

하우스도르프라는 것은 그 명제의 (3)의 (ii)로 확인한다. $P$는 [[metric-space-is-hausdorff|거리공간]] $\mathcal{G}_{k,n}$으로 가는 단사이고,
$$
\begin{aligned}
&P\bigl(x_I^{-1}(\operatorname{vec} A)\bigr) \\
&\quad = B^I(A)\bigl(B^I(A)^TB^I(A)\bigr)^{-1} \\
&\qquad \cdot B^I(A)^T
\end{aligned}
$$
의 성분은 같은 까닭으로 매끄러우므로 $P \circ x_I^{-1}$은 연속이다. 그래서 (1)의 구조가 꼭 하나 있다. 위의 식은 $\operatorname{vec} \circ P$가 매끄럽다는 (2)의 마지막 주장도 증명한다.

**(3).** $\mathcal{D}_I$는 연속함수 $\det Q_{I,I}$가 $0$이 아닌 곳이므로 열린집합이고, $R_I$는 위의 규칙에 의해 매끄럽다. $B$를 $W$의 기저 행렬, $S = (B^TB)^{-1}$이라 하면 $(P_W)_{I,I} = B_ISB_I^T$이므로 $\det (P_W)_{I,I} = (\det B_I)^2\det S$이고, 이것이 $0$이 아닌 것은 정확히 $W \in U_I$일 때이다. 이때 $B = B^I(A)$로 잡으면 $(P_W)_{I,I} = S$, $(P_W)_{I^c,I} = AS$이므로 $R_I(P_W) = \operatorname{vec} A = x_I(W)$이다.

**(2)와 콤팩트.** $P$는 연속인 전단사이다. 역함수가 연속인지 보자. $\mathcal{G}_{k,n}$은 열린 부분집합 $\mathcal{G}_{k,n} \cap \mathcal{D}_I$들로 덮이고, 그 위에서 (3)에 의해 $P^{-1} = x_I^{-1} \circ R_I$이므로 연속이다. 따라서 $P$는 위상동형사상이다. $\mathcal{G}_{k,n}$은 연속인 식들의 등식으로 정해졌으므로 닫혀 있고, $Q \in \mathcal{G}_{k,n}$이면 $\lVert Q \rVert_F^2 = \operatorname{tr}(Q^TQ) = \operatorname{tr} Q = k$이므로 유계이다. 행렬 공간의 노름과 거리의 (5)의 (ii)에 의해 $\mathcal{G}_{k,n}$은 콤팩트하고, $\operatorname{Gr}(k, n)$도 콤팩트하다.

**(4).** $v$는 $[v]$의 기저 행렬이므로 $I = \{i\}$일 때 $U_I = U_i$이고 $x_I([v]) = (v_j/v_i)_{j \ne i}$이다. 그래서 (i)의 앞부분은 (1)이고, $v_i \ne 0$인 열린집합에서 $v$를 $[v]$로 보내는 사상을 차트로 읽은 것은 매끄러운 $v_j/v_i$들이므로 뒷부분이 성립한다. (ii) 이 사상을 $\mathbb{S}^n$으로 제한한 $z \to [z]$는 연속이고 전사이며 $[z] = [z']$인 것은 정확히 $z' = \pm z$일 때이다. 따라서 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]에 의해 $\{z, -z\}$를 $[z]$로 보내는 연속인 전단사 $\mathbb{R}\mathrm{P}^n \to \operatorname{Gr}(1, n+1)$을 얻는다. $\mathbb{R}\mathrm{P}^n$은 콤팩트하고 $\operatorname{Gr}(1, n+1)$은 하우스도르프 공간이므로 이것은 위상동형사상이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)). (iii) $z^Tz = 1$이므로 $P_{[z]} = z(z^Tz)^{-1}z^T = zz^T$이다. $\mathcal{P}^n = \operatorname{vec}(\mathcal{G}_{1,n+1})$이므로 (2)에서 나온다.

**(5).** $W = \operatorname{Col} B$, $B = B^I(A)$라 하자. $z \in W^\perp$인 것은 정확히 $B^Tz = 0$, 곧 $z$의 $I$ 쪽 성분이 $I^c$ 쪽 성분에 $-A^T$를 곱한 것일 때이다. 따라서 번호가 $I^c$인 행들이 $I_{n-k}$이고 번호가 $I$인 행들이 $-A^T$인 행렬이 $W^\perp$의 기저 행렬이다. 그러므로 $W^\perp \in U_{I^c}$이고 $x_{I^c}(W^\perp) = \operatorname{vec}(-A^T)$이다. 이것은 $\operatorname{vec} A$의 선형함수이므로 사상은 매끄럽다. [[orthogonal-complement|직교 여공간]]의 (5)에 의해 $(W^\perp)^\perp = W$이므로 $\operatorname{Gr}(n-k, n)$에서 $\operatorname{Gr}(k, n)$으로 가는 같은 꼴의 사상이 역함수이고, 이것도 매끄럽다.
:::

## 예시와 반례

:::example[ℝ⁴ 의 평면의 좌표 바꾸기]
$k = 2$, $n = 4$이면 차원은 $4$입니다. $I = \{1, 2\}$, $J = \{1, 3\}$이고 $x_I(W) = \operatorname{vec} A$, $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $B^I(A)$의 행은 $(1, 0)$, $(0, 1)$, $(a, b)$, $(c, d)$입니다. 첫째와 셋째 행으로 만든 행렬의 행렬식은 $b$이므로 $W \in U_J$인 것은 정확히 $b \ne 0$일 때이고, 그때 $x_J(W)$는 다음 행렬의 $\operatorname{vec}$입니다.
$$
\begin{pmatrix} -a/b & 1/b \\ c - ad/b & d/b \end{pmatrix}
$$
:::

:::example[실사영직선은 원]
$(\cos t, \sin t)$가 생성하는 직선을 $(\cos 2t, \sin 2t)$로 보내는 사상은 $\mathbb{R}\mathrm{P}^1$에서 $\mathbb{S}^1$로 가는 미분동형입니다. 동차좌표로는 $[v]$를
$$
\lVert v \rVert^{-2}\bigl(v_1^2 - v_2^2,\ 2v_1v_2\bigr)
$$
로 보내므로 매끄럽습니다. 역함수는 $u \in \mathbb{S}^1$을 $u_1 \ne -1$이면 $[1 + u_1 : u_2]$로, $u_1 \ne 1$이면 $[u_2 : 1 - u_1]$로 보냅니다. 여기서 $[a : b]$는 $(a, b)$가 생성하는 직선입니다. $(1 + u_1)(1 - u_1) = u_2^2$이므로 겹치는 곳에서 두 식은 같은 직선을 줍니다.
:::

:::counterexample[기저 벡터 사이의 거리로 잰 직선]
부분공간 사이의 거리를 기저 행렬 사이의 거리로 정하려 하면 뜻이 정해지지 않습니다. $\mathbb{R}^2$에서 $(1, 0)$과 $(-1, 0)$은 같은 직선의 기저이지만 두 벡터의 거리는 $2$입니다. 기저의 길이를 $1$로 맞추어도 부호가 남습니다. 직교사영의 행렬은 둘 모두에서 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$입니다.
:::

## 확인 질문

:::check[$\operatorname{Gr}(1, 3)$과 $\operatorname{Gr}(2, 3)$은 어떤 관계인가?]
(5)에 의해 미분동형이고, 둘 다 $2$차원 다양체 $\mathbb{R}\mathrm{P}^2$와 미분동형입니다. 평면을 그 법선 방향의 직선으로 보내는 것이 이 미분동형입니다.
:::

:::check[$U_I$의 여집합은 어떤 부분공간들로 이루어지는가? $k = 1$, $n = 2$에서는 몇 개인가?]
$W \notin U_I$인 것은 $I$ 쪽 좌표로의 사영이 $W$에서 단사가 아닐 때, 곧 $I$ 쪽 좌표가 모두 $0$이고 영벡터가 아닌 벡터가 $W$에 있을 때입니다. $k = 1$, $n = 2$, $I = \{1\}$이면 첫째 좌표가 $0$인 직선 하나뿐입니다.
:::
