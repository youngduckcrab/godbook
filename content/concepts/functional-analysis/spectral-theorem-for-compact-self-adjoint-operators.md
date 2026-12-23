---
title: 콤팩트 자기수반작용소의 스펙트럼 정리
title_en: Spectral Theorem for Compact Self-Adjoint Operators
aliases: [힐베르트–슈미트 정리, 콤팩트 자기수반작용소의 고유벡터 전개, 콤팩트 자기수반작용소의 대각화, spectral theorem for compact self-adjoint operators, Hilbert-Schmidt theorem]
kind: theorem
field: functional-analysis
msc: ["47B07", "47B15", "47A75", "47A10"]
level: undergrad
summary: 콤팩트 자기수반작용소는 서로 직교하는 유한차원 고유공간으로의 직교사영에 고윳값을 곱해 더한 것임을 증명한다. 고윳값은 크기순으로 늘어놓이고 무한히 많으면 0 으로 간다. 가분 힐베르트 공간에서 고유벡터로 된 정규직교 기저를 식으로 만들고, 방정식의 해를 고유공간으로 나누어 쓴다.
requires: [eigenvalue-of-a-compact-self-adjoint-operator, compact-operator, fredholm-alternative, self-adjoint-operator, normed-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, orthogonal-decomposition-of-a-hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, separable-hilbert-space-has-a-basis, separable-normed-space, eigenvalue-over-a-field, norms-on-finite-dimensional-spaces, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dimension-over-a-field, invariant-subspace-over-a-field, sum-over-a-finite-set-in-an-abelian-group, sum-of-nonnegative-terms-over-a-set, image-of-finite-set, countably-infinite-set, operators-on-sequence-spaces, finitely-supported-and-null-functions, spectral-theorem, complex-spectral-theorem]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.2.3 Self-adjoint compact operators, Theorem 4.6 과 증명 (pp.99–100), Corollary 4.3 과 증명 (p.100); 4.2.2 의 Theorem 4.5 (p.99); 7.9.2 Compact self-adjoint operators and their inverses, (iii) (p.231); 6.2.1 의 (6.2.6) (p.146)"
    checked: original
    note: "Theorem 4.6('Hilbert-Schmidt Theorem')은 무한차원 가분 힐베르트 공간에서 고유벡터로 된 정규직교 기저와 0 으로 가는 고윳값의 수열이 있고 0 이 아닌 고윳값의 고유공간이 유한차원이라는 진술이다. (1)의 유한차원과 (6)의 (iii), (iv)에 해당한다. 출처의 증명은 고윳값이 0 이 아닌 곳에 쌓이지 않는다는 것을 정칙함수를 쓰는 프레드홀름 정리에서 얻고, 고유공간마다 정규직교 기저를 하나씩 잡으며, 고윳값을 절댓값의 크기순으로 늘어놓는다. 이 항목의 (2)는 단위 공의 상이 작은 공 유한 개로 덮인다는 것으로 증명하고, (6)의 (iii)은 고유공간마다의 기저를 조밀한 수열에서 식으로 정한다. 빠진 고유벡터가 없다는 것을 직교 여공간으로 제한해 보이는 단계는 출처와 같다. Corollary 4.3 은 (4)의 첫 문장이고, 그 증명에 (4)의 벡터와 값의 두 전개가 있다. 출처의 진술은 가분을 가정하고, 이 항목의 (1)–(5)는 가정하지 않는다. 7.9.2 의 (iii)은 고윳값과 고유공간의 조건으로 콤팩트임을 판정하는 진술이고 (7)과 가깝다. (6.2.6)은 에르미트 행렬을 고윳값과 고유공간으로의 직교사영의 유한 합으로 쓴 식으로, (3)에서 F = Λ 인 경우와 겹친다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Spectrum.lean, orthogonalFamily_eigenspaces :103, eq_zero_of_forall_hasEigenvalue_eq_zero :430, orthogonalComplement_iSup_eigenspaces_eq_bot :440, finite_dimensional_eigenspace :460"
    checked: original
    note: ":103 은 고유공간이 서로 직교한다는 것이고, :460 은 0 이 아닌 스칼라의 고유공간이 유한차원이라는 것으로 (1)에 해당한다. :440 은 모든 고유공간의 생성의 직교 여공간이 영공간이라는 것으로 (4)의 첫 문장에 해당하고, 가분을 가정하지 않는다. 고유공간의 직교 여공간으로 제한하면 고윳값이 0 뿐이라는 증명의 길도 (4)와 같다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.2 Compact symmetric operators, Theorem 5.4 와 증명 (pp.149–150), Theorem 5.6 과 증명 (pp.151–152)"
    checked: original
    note: "Theorem 5.4 는 대칭 작용소의 고윳값이 실수이고 서로 다른 고윳값의 고유벡터가 직교한다는 정리로, 직교하는 것이 (1)에 든다. Theorem 5.6 은 콤팩트 대칭 작용소에 0 으로 수렴하는 고윳값의 수열과 정규직교인 고유벡터가 있고, 상의 벡터가 그 고유벡터로 전개되며, 상이 조밀하면 고유벡터가 정규직교 기저라는 정리이다. (4)의 Tx 의 전개, (5)의 (iii), (6)의 (v)와 겹친다. 출처는 완비를 가정하지 않은 내적공간에서 앞서 얻은 고유벡터들의 직교 여공간으로 작용소를 거듭 제한하며 고유벡터를 하나씩 얻는다. 이 항목은 고유공간 전체를 한꺼번에 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 자기수반은 [[self-adjoint-operator|자기수반작용소]], $\mathscr{L}(H)$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다. 고윳값, 고유벡터, 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 영사상 $o$와 항등함수 $i_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $\dim_{\mathbb{K}}$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $\operatorname{span}_{\mathbb{K}} S$, $S^\perp$, 직교사영 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]], 정규직교 집합과 순서 없는 합은 [[orthonormal-family|정규직교 집합과 순서 없는 합]], 정규직교 기저는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 것이다. 벡터와 작용소를 유한집합 위에서 더하는 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]], $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다.

$T \in \mathscr{L}(H)$는 콤팩트 작용소이고 자기수반이라 하자. 자기수반작용소의 고윳값은 모두 실수이므로 고윳값을 실수로 적는다. $T$의 $0$이 아닌 고윳값 전체의 집합을 $\Lambda \subseteq \mathbb{R}$라 하고, $\lambda \in \Lambda$마다
$$
\begin{gathered}
V_\lambda = \operatorname{Ker}(T - \lambda i_H), \\
P_\lambda = \operatorname{proj}_{V_\lambda}
\end{gathered}
$$
로 둔다. 양의 실수 $\varepsilon$에 대하여 $\Lambda_{\ge \varepsilon} = \{\lambda \in \Lambda : |\lambda| \ge \varepsilon\}$으로 쓴다. 다음이 성립한다. $H$가 가분이라는 가정은 적은 곳에서만 쓴다.

1. (고유공간) $\lambda \in \Lambda$이면 $V_\lambda$는 $\{0_H\}$이 아닌 유한차원 부분공간이고, $|\lambda| \le \lVert T \rVert_{\mathrm{op}}$이며, $V_\lambda$는 $\operatorname{Ker} T$와 직교하고, $TP_\lambda = P_\lambda T = \lambda P_\lambda$이다. $\lambda, \mu \in \Lambda$이고 $\lambda \ne \mu$이면 $V_\lambda$와 $V_\mu$는 직교하고 $P_\lambda P_\mu = o$이다.
2. (고윳값은 $0$에만 쌓인다) 양의 실수 $\varepsilon$마다 $\Lambda_{\ge \varepsilon}$은 유한집합이다. $\Lambda = \emptyset$인 것은 정확히 $T = o$일 때이다.
3. (작용소의 분해) $F$가 $\Lambda$의 유한 부분집합이고 $R_F = T - \sum_{\lambda \in F} \lambda P_\lambda$라 하자. $F = \Lambda$이면 $R_F = o$이다. $F \ne \Lambda$이면 $\{|\mu| : \mu \in \Lambda - F\}$에는 최댓값이 있고
   $$
   \lVert R_F \rVert_{\mathrm{op}} = \max\{|\mu| : \mu \in \Lambda - F\}
   $$
   이다. 따라서 양의 실수 $\varepsilon$에 대하여 $\Lambda_{\ge \varepsilon} \subseteq F$이면 $\lVert R_F \rVert_{\mathrm{op}} < \varepsilon$이고, 노름공간 $\mathscr{L}(H)$의 순서 없는 합으로
   $$
   T = \sum_{\lambda \in \Lambda} \lambda P_\lambda
   $$
   이다.
4. (공간의 분해) $\bigcup_{\lambda \in \Lambda} V_\lambda$의 생성의 폐포는 $(\operatorname{Ker} T)^\perp$이고, 이것은 $\operatorname{Ran} T$의 폐포와 같다. $x \in H$이고 $x_0 = \operatorname{proj}_{\operatorname{Ker} T} x$이면
   $$
   \begin{aligned}
   x &= x_0 + \sum_{\lambda \in \Lambda} P_\lambda x, \\
   Tx &= \sum_{\lambda \in \Lambda} \lambda P_\lambda x, \\
   \lVert x \rVert^2 &= \lVert x_0 \rVert^2 + \sum_{\lambda \in \Lambda} \lVert P_\lambda x \rVert^2, \\
   \lVert Tx \rVert^2 &= \sum_{\lambda \in \Lambda} \lambda^2\, \lVert P_\lambda x \rVert^2
   \end{aligned}
   $$
   이다. 앞의 두 합은 $H$의 순서 없는 합이다.
5. (크기순으로 늘어놓기) $\lambda, \mu \in \Lambda$에 대하여, $|\mu| > |\lambda|$이거나 $\mu = -\lambda > 0$일 때 $\mu$가 $\lambda$보다 앞선다고 하자. $\lambda \in \Lambda$마다 $\lambda$ 자신과 $\lambda$보다 앞서는 $\mu \in \Lambda$를 모은 집합은 유한집합이다. 그 원소의 개수를 $n(\lambda)$라 하자.
   - (i) $\Lambda$가 원소를 $r$개 갖는 유한집합이면 $n$은 $\Lambda$에서 $\{1, \dots, r\}$로 가는 전단사이고, $\Lambda$가 무한집합이면 $n$은 $\Lambda$에서 $\mathbb{N}$으로 가는 전단사이다. 따라서 $\Lambda$는 가산이다.
   - (ii) $n(\lambda) = k$인 $\lambda$를 $\lambda_k$로 쓰면 $|\lambda_1| \ge |\lambda_2| \ge \cdots$이고, $|\lambda_k| = |\lambda_{k+1}|$이면 $\lambda_{k+1} = -\lambda_k < 0$이다.
   - (iii) $\Lambda$가 무한집합이면 $(\lambda_k)$는 $0$으로 수렴하고, 모든 자연수 $N$에서
     $$
     \begin{aligned}
     &\Bigl\lVert T - \sum_{k=1}^{N} \lambda_k P_{\lambda_k} \Bigr\rVert_{\mathrm{op}} \\
     &\quad = |\lambda_{N+1}|
     \end{aligned}
     $$
     이다. 따라서 $\mathscr{L}(H)$에서 $T = \sum_{k=1}^{\infty} \lambda_k P_{\lambda_k}$이고, 모든 $x \in H$에서 $Tx = \sum_{k=1}^{\infty} \lambda_k P_{\lambda_k} x$이다.
6. (고유벡터로 된 정규직교 기저)
   - (i) $B \subseteq \bigcup_{\lambda \in \Lambda} V_\lambda$이고 모든 $\lambda \in \Lambda$에서 $B \cap V_\lambda$가 $V_\lambda$의 정규직교 기저라 하자. 그러면 $B$는 $(\operatorname{Ker} T)^\perp$의 정규직교 기저이다. $u \in B$가 속하는 고윳값을 $\lambda(u)$로 쓰면 모든 $x \in H$에서 $Tx = \sum_{u \in B} \lambda(u)\, \langle x, u \rangle\, u$이다. $B_0$이 $\operatorname{Ker} T$의 정규직교 기저이면 $B \cup B_0$은 $H$의 정규직교 기저이고 그 원소는 모두 $T$의 고유벡터이다. 특히 $\operatorname{Ker} T = \{0_H\}$이면 $B$는 $H$의 정규직교 기저이다.
   - (ii) 거꾸로 $C$가 $H$의 정규직교 기저이고 모든 원소가 $T$의 고유벡터이면, 모든 $\lambda \in \Lambda$에서 $C \cap V_\lambda$는 $V_\lambda$의 정규직교 기저이고 $C \cap \operatorname{Ker} T$는 $\operatorname{Ker} T$의 정규직교 기저이다.
   - (iii) $H$가 [[separable-normed-space|가분]]이면, 모든 원소가 $T$의 고유벡터인 $H$의 정규직교 기저가 있다.
   - (iv) $C$가 (ii)와 같고 $a : \mathbb{N} \to C$가 전단사이며 $Ta(n) = \mu_n a(n)$이라 하자. 그러면 $(\mu_n)$은 $0$으로 수렴하고, $\lambda \in \Lambda$마다 $\mu_n = \lambda$인 $n$은 정확히 $\dim_{\mathbb{K}} V_\lambda$개이며, 모든 $x \in H$에서
     $$
     \begin{gathered}
     x = \sum_{n=1}^{\infty} \langle x, a(n) \rangle\, a(n), \\
     Tx = \sum_{n=1}^{\infty} \mu_n\, \langle x, a(n) \rangle\, a(n)
     \end{gathered}
     $$
     이다. $H$가 가분이고 무한차원이면 그런 $C$와 $a$가 있다.
   - (v) $\operatorname{Ker} T = \{0_H\}$이고 $H$가 무한차원이면 $\Lambda$는 무한집합이다. 이에 더해 모든 $V_\lambda$가 $1$차원이고, 자연수 $k$마다 $u_k \in V_{\lambda_k}$가 $\lVert u_k \rVert = 1$인 수열 $(u_k)$가 주어졌다고 하자. 그러면 $\{u_k : k \in \mathbb{N}\}$은 $H$의 정규직교 기저이고, 모든 $x \in H$에서 $x = \sum_{k=1}^{\infty} \langle x, u_k \rangle\, u_k$이다.
7. (거꾸로 만들기) $E$를 $H$의 정규직교 집합, $c : E \to \mathbb{R}$를 [[finitely-supported-and-null-functions|0 으로 가는 함수]]라 하자. $T$와는 관계없는 말이다. 모든 $x \in H$에 $c(u)\, \langle x, u \rangle\, u$의 $E$ 위의 순서 없는 합이 있고, 그 합을 $Sx$라 하면 $S \in \mathscr{L}(H)$는 콤팩트 작용소이고 자기수반이다. $u \in E$이면 $Su = c(u)\,u$이고, $x \in E^\perp$이면 $Sx = 0_H$이다.
8. (방정식의 풀이) $\lambda \in \mathbb{K}$, $\lambda \ne 0$이고 $y \in H$라 하자.
   - (i) $\lambda \notin \Lambda$이면 $\lambda x - Tx = y$인 $x \in H$가 정확히 하나 있고, 그것은
     $$
     \begin{aligned}
     &x = \lambda^{-1} \Bigl( y \\
     &\quad + \sum_{\mu \in \Lambda} \frac{\mu}{\lambda - \mu}\, P_\mu y \Bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $\lambda \in \Lambda$이면, $\lambda x - Tx = y$인 $x \in H$가 있는 것은 정확히 $P_\lambda y = 0_H$일 때이다. 이때
     $$
     \begin{aligned}
     &x_1 = \lambda^{-1} \Bigl( y \\
     &\quad + \sum_{\mu \in \Lambda - \{\lambda\}} \frac{\mu}{\lambda - \mu}\, P_\mu y \Bigr)
     \end{aligned}
     $$
     로 두면 그런 $x$ 전체의 집합은 $\{x_1 + v : v \in V_\lambda\}$이다.
9. (유한차원에서의 관계) $H$가 유한차원이면 모든 자기수반작용소가 콤팩트 작용소이다. $H$의 벡터의 열 $b_1, \dots, b_n$이 고유벡터로 된, 선형대수의 뜻의 정규직교 기저인 것은 정확히 항이 모두 서로 다르고 $\{b_1, \dots, b_n\}$이 (6)의 (ii)의 $C$와 같은 집합일 때이다. 그래서 유한차원에서 (6)의 (iii)은 $\mathbb{K} = \mathbb{R}$이면 [[spectral-theorem|실스펙트럼 정리]]의 (1)의 첫 문장과 같은 말이고, $\mathbb{K} = \mathbb{C}$이면 [[complex-spectral-theorem|복소 스펙트럼 정리]]의 (1)의 첫 문장을 자기수반인 사상에 쓴 것과 같은 말이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$ is a Hilbert space over $\mathbb{K}$. Compact operators are as in the entry on compact operators, self-adjointness is as in the entry on self-adjoint operators, $\mathscr{L}(H)$ is as in the entry on the space of bounded operators, and $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm. Eigenvalues, eigenvectors and eigenspaces are as in the entry on eigenvalues over a field, $\operatorname{Ker}$ and $\operatorname{Ran}$ are as in the entry on linear maps over a field, the zero map $o$ and the identity function $i_H$ are as in the entry on matrices and linear maps over a field, and $\dim_{\mathbb{K}}$ is as in the entry on dimension over a field. $\operatorname{span}_{\mathbb{K}} S$, $S^\perp$ and the orthogonal projection $\operatorname{proj}_M$ are as in the entry on orthogonal decomposition of a Hilbert space, orthonormal sets and unordered sums are as in the entry on orthonormal sets and unordered sums, and orthonormal bases are as in the entry on orthonormal bases of a Hilbert space. Sums of vectors and of operators over a finite set are as in the entry on sums over a finite set in an abelian group, and sums of nonnegative terms are as in the entry on sums of nonnegative terms over a set.

Let $T \in \mathscr{L}(H)$ be a compact operator and self-adjoint. All eigenvalues of a self-adjoint operator are real, so we write eigenvalues as real numbers. Let $\Lambda \subseteq \mathbb{R}$ be the set of all nonzero eigenvalues of $T$, and for each $\lambda \in \Lambda$ put
$$
\begin{gathered}
V_\lambda = \operatorname{Ker}(T - \lambda i_H), \\
P_\lambda = \operatorname{proj}_{V_\lambda}.
\end{gathered}
$$
For a positive real number $\varepsilon$ we write $\Lambda_{\ge \varepsilon} = \{\lambda \in \Lambda : |\lambda| \ge \varepsilon\}$. The following hold. Separability of $H$ is assumed only where it is stated.

1. (Eigenspaces) If $\lambda \in \Lambda$, then $V_\lambda$ is a finite-dimensional subspace different from $\{0_H\}$, $|\lambda| \le \lVert T \rVert_{\mathrm{op}}$, $V_\lambda$ is orthogonal to $\operatorname{Ker} T$, and $TP_\lambda = P_\lambda T = \lambda P_\lambda$. If $\lambda, \mu \in \Lambda$ and $\lambda \ne \mu$, then $V_\lambda$ and $V_\mu$ are orthogonal and $P_\lambda P_\mu = o$.
2. (Eigenvalues accumulate only at $0$) For every positive real number $\varepsilon$ the set $\Lambda_{\ge \varepsilon}$ is finite. We have $\Lambda = \emptyset$ exactly when $T = o$.
3. (Decomposition of the operator) Let $F$ be a finite subset of $\Lambda$ and $R_F = T - \sum_{\lambda \in F} \lambda P_\lambda$. If $F = \Lambda$, then $R_F = o$. If $F \ne \Lambda$, then $\{|\mu| : \mu \in \Lambda - F\}$ has a maximum and
   $$
   \lVert R_F \rVert_{\mathrm{op}} = \max\{|\mu| : \mu \in \Lambda - F\}.
   $$
   Hence, for a positive real number $\varepsilon$, if $\Lambda_{\ge \varepsilon} \subseteq F$ then $\lVert R_F \rVert_{\mathrm{op}} < \varepsilon$, and as an unordered sum in the normed space $\mathscr{L}(H)$
   $$
   T = \sum_{\lambda \in \Lambda} \lambda P_\lambda.
   $$
4. (Decomposition of the space) The closure of the span of $\bigcup_{\lambda \in \Lambda} V_\lambda$ is $(\operatorname{Ker} T)^\perp$, and this equals the closure of $\operatorname{Ran} T$. If $x \in H$ and $x_0 = \operatorname{proj}_{\operatorname{Ker} T} x$, then
   $$
   \begin{aligned}
   x &= x_0 + \sum_{\lambda \in \Lambda} P_\lambda x, \\
   Tx &= \sum_{\lambda \in \Lambda} \lambda P_\lambda x, \\
   \lVert x \rVert^2 &= \lVert x_0 \rVert^2 + \sum_{\lambda \in \Lambda} \lVert P_\lambda x \rVert^2, \\
   \lVert Tx \rVert^2 &= \sum_{\lambda \in \Lambda} \lambda^2\, \lVert P_\lambda x \rVert^2.
   \end{aligned}
   $$
   The first two sums are unordered sums in $H$.
5. (Listing by size) For $\lambda, \mu \in \Lambda$ let us say that $\mu$ precedes $\lambda$ when $|\mu| > |\lambda|$ or $\mu = -\lambda > 0$. For each $\lambda \in \Lambda$, the set consisting of $\lambda$ itself and all $\mu \in \Lambda$ preceding $\lambda$ is finite. Let $n(\lambda)$ be its number of elements.
   - (i) If $\Lambda$ is a finite set with $r$ elements, then $n$ is a bijection from $\Lambda$ to $\{1, \dots, r\}$, and if $\Lambda$ is infinite, then $n$ is a bijection from $\Lambda$ to $\mathbb{N}$. Hence $\Lambda$ is countable.
   - (ii) Writing $\lambda_k$ for the $\lambda$ with $n(\lambda) = k$, we have $|\lambda_1| \ge |\lambda_2| \ge \cdots$, and if $|\lambda_k| = |\lambda_{k+1}|$ then $\lambda_{k+1} = -\lambda_k < 0$.
   - (iii) If $\Lambda$ is infinite, then $(\lambda_k)$ converges to $0$, and for every natural number $N$
     $$
     \begin{aligned}
     &\Bigl\lVert T - \sum_{k=1}^{N} \lambda_k P_{\lambda_k} \Bigr\rVert_{\mathrm{op}} \\
     &\quad = |\lambda_{N+1}|.
     \end{aligned}
     $$
     Hence $T = \sum_{k=1}^{\infty} \lambda_k P_{\lambda_k}$ in $\mathscr{L}(H)$, and $Tx = \sum_{k=1}^{\infty} \lambda_k P_{\lambda_k} x$ for every $x \in H$.
6. (Orthonormal bases of eigenvectors)
   - (i) Let $B \subseteq \bigcup_{\lambda \in \Lambda} V_\lambda$ and suppose that $B \cap V_\lambda$ is an orthonormal basis of $V_\lambda$ for every $\lambda \in \Lambda$. Then $B$ is an orthonormal basis of $(\operatorname{Ker} T)^\perp$. Writing $\lambda(u)$ for the eigenvalue to which $u \in B$ belongs, we have $Tx = \sum_{u \in B} \lambda(u)\, \langle x, u \rangle\, u$ for every $x \in H$. If $B_0$ is an orthonormal basis of $\operatorname{Ker} T$, then $B \cup B_0$ is an orthonormal basis of $H$, and all its elements are eigenvectors of $T$. In particular, if $\operatorname{Ker} T = \{0_H\}$, then $B$ is an orthonormal basis of $H$.
   - (ii) Conversely, if $C$ is an orthonormal basis of $H$ all of whose elements are eigenvectors of $T$, then $C \cap V_\lambda$ is an orthonormal basis of $V_\lambda$ for every $\lambda \in \Lambda$, and $C \cap \operatorname{Ker} T$ is an orthonormal basis of $\operatorname{Ker} T$.
   - (iii) If $H$ is separable, then there is an orthonormal basis of $H$ all of whose elements are eigenvectors of $T$.
   - (iv) Let $C$ be as in (ii), let $a : \mathbb{N} \to C$ be a bijection, and let $Ta(n) = \mu_n a(n)$. Then $(\mu_n)$ converges to $0$, for each $\lambda \in \Lambda$ there are exactly $\dim_{\mathbb{K}} V_\lambda$ numbers $n$ with $\mu_n = \lambda$, and for every $x \in H$
     $$
     \begin{gathered}
     x = \sum_{n=1}^{\infty} \langle x, a(n) \rangle\, a(n), \\
     Tx = \sum_{n=1}^{\infty} \mu_n\, \langle x, a(n) \rangle\, a(n).
     \end{gathered}
     $$
     If $H$ is separable and infinite-dimensional, then such $C$ and $a$ exist.
   - (v) If $\operatorname{Ker} T = \{0_H\}$ and $H$ is infinite-dimensional, then $\Lambda$ is infinite. Suppose moreover that every $V_\lambda$ is $1$-dimensional and that a sequence $(u_k)$ is given with $u_k \in V_{\lambda_k}$ and $\lVert u_k \rVert = 1$ for every natural number $k$. Then $\{u_k : k \in \mathbb{N}\}$ is an orthonormal basis of $H$, and $x = \sum_{k=1}^{\infty} \langle x, u_k \rangle\, u_k$ for every $x \in H$.
7. (Building in the other direction) Let $E$ be an orthonormal set in $H$ and $c : E \to \mathbb{R}$ a null function. This does not involve $T$. For every $x \in H$ there is an unordered sum over $E$ of $c(u)\, \langle x, u \rangle\, u$, and if $Sx$ denotes this sum, then $S \in \mathscr{L}(H)$ is a compact operator and self-adjoint. If $u \in E$ then $Su = c(u)\,u$, and if $x \in E^\perp$ then $Sx = 0_H$.
8. (Solving the equation) Let $\lambda \in \mathbb{K}$, $\lambda \ne 0$ and $y \in H$.
   - (i) If $\lambda \notin \Lambda$, then there is exactly one $x \in H$ with $\lambda x - Tx = y$, and it is
     $$
     \begin{aligned}
     &x = \lambda^{-1} \Bigl( y \\
     &\quad + \sum_{\mu \in \Lambda} \frac{\mu}{\lambda - \mu}\, P_\mu y \Bigr).
     \end{aligned}
     $$
   - (ii) If $\lambda \in \Lambda$, then there is $x \in H$ with $\lambda x - Tx = y$ exactly when $P_\lambda y = 0_H$. In that case, putting
     $$
     \begin{aligned}
     &x_1 = \lambda^{-1} \Bigl( y \\
     &\quad + \sum_{\mu \in \Lambda - \{\lambda\}} \frac{\mu}{\lambda - \mu}\, P_\mu y \Bigr),
     \end{aligned}
     $$
     the set of all such $x$ is $\{x_1 + v : v \in V_\lambda\}$.
9. (Relation in finite dimension) If $H$ is finite-dimensional, then every self-adjoint operator is a compact operator. A list $b_1, \dots, b_n$ of vectors of $H$ is an orthonormal basis of eigenvectors in the sense of linear algebra exactly when its terms are pairwise distinct and $\{b_1, \dots, b_n\}$ is a set like $C$ in (ii) of (6). So in finite dimension (iii) of (6) says the same as the first sentence of (1) of the real spectral theorem when $\mathbb{K} = \mathbb{R}$, and the same as the first sentence of (1) of the complex spectral theorem applied to a self-adjoint map when $\mathbb{K} = \mathbb{C}$.
:::

## 직관

대칭행렬은 서로 직교하는 방향마다 수 하나를 곱하는 일로 풀립니다. 콤팩트 자기수반작용소도 그렇습니다. 공간이 서로 직교하는 고유공간들과 핵으로 나뉘고, $T$는 고유공간마다 고윳값을 곱하며 핵에서는 모든 것을 $0_H$로 보냅니다.

무한차원이어서 새로 할 일은 두 가지입니다. 하나는 고윳값이 얼마나 많은가입니다. 서로 직교하는 단위벡터를 $\varepsilon$ 이상으로 늘이면 그 값들은 서로 멀리 떨어집니다. 콤팩트 작용소의 값은 작은 공 유한 개로 덮이므로 그런 방향은 유한 개뿐입니다. 그래서 $0$이 아닌 고윳값마다 고유공간이 유한차원이고, 고윳값이 무한히 많으면 $0$으로 갑니다.

다른 하나는 빠진 방향이 없는가입니다. 찾은 고유공간을 모두 떼어 낸 나머지에서도 $T$는 콤팩트이고 자기수반입니다. 그 나머지에서 $T$가 $0$이 아니면 [[eigenvalue-of-a-compact-self-adjoint-operator|콤팩트 자기수반작용소의 고윳값]]에 의해 고유벡터가 또 있어야 하는데, 이미 모두 떼어 냈으므로 그럴 수 없습니다.

(3)은 이 분해가 벡터마다 맞는 것보다 강하다고 말합니다. 큰 고윳값 몇 개만 남기고 나머지를 버리면, 버린 고윳값 가운데 절댓값이 가장 큰 것이 바로 오차입니다.

핵은 유한차원이 아닐 수 있고, 가분이 아닐 수도 있습니다. 그래서 고유벡터로 된 기저를 말하려면 핵의 기저가 따로 필요합니다. (1)–(5)는 사영만 쓰므로 기저를 말하지 않습니다.

## 증명

:::idea
(2)는 단위 공의 상을 덮는 유한 개의 작은 공에 고윳값을 하나씩 대응시킨다. (3)은 나머지 $R_F$의 $0$이 아닌 고윳값이 정확히 $\Lambda - F$라는 것을 보이고 노름을 고윳값으로 잰다. (4)는 고유공간들의 직교 여공간이 핵이라는 것이다. 나머지는 이 셋에서 나온다.
:::

:::hint
(2)에서 $\lambda \ne \mu$이고 $u \in V_\lambda$, $v \in V_\mu$가 단위벡터이면 $\lVert Tu - Tv \rVert^2 = \lambda^2 + \mu^2$이다.
:::

:::hint
(3)에서 $R_F x = \mu x$, $\mu \ne 0$이면 $\lambda \in F$마다 $P_\lambda R_F = o$이므로 $P_\lambda x = 0_H$이다. 이때 $Tx$는 무엇인가?
:::

:::hint
(8)에서는 해가 있다는 것을 먼저 알고, 양변에 $P_\mu$를 써서 $P_\mu x$를 구한다. 그다음 $\lambda x = y + Tx$에 넣는다.
:::

:::proof
$T - \lambda i_H$는 유계 작용소이므로 $V_\lambda$는 닫힌 부분공간이고([[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (5)) $P_\lambda$가 정해진다. $\operatorname{Ker} T$도 닫혀 있다.

**(1).** $\lambda$가 고윳값이므로 $V_\lambda \ne \{0_H\}$이고, $\lambda \ne 0$이므로 [[compact-operator|콤팩트 작용소]]의 (8)에 의해 $V_\lambda$는 유한차원이다. 단위벡터 $u \in V_\lambda$에서 $|\lambda| = \lVert Tu \rVert \le \lVert T \rVert_{\mathrm{op}}$이다. $\operatorname{Ker} T$의 원소 $x$는 $Tx = 0x$를 만족하므로 [[self-adjoint-operator|자기수반작용소]]의 (7)의 (ii)에 의해 $V_\lambda$는 $\operatorname{Ker} T$와, $\mu \ne \lambda$이면 $V_\mu$와 직교한다. $P_\lambda$의 상이 $V_\lambda$이므로 $TP_\lambda = \lambda P_\lambda$이다. $T$, $P_\lambda$가 자기수반이고(그 (8)) $\lambda$가 실수이므로 양변의 수반작용소를 취하면 $P_\lambda T = \lambda P_\lambda$이다. $\lambda \ne \mu$이면 $P_\mu$의 상 $V_\mu$는 $V_\lambda^\perp = \operatorname{Ker} P_\lambda$에 포함되므로 $P_\lambda P_\mu = o$이다.

**(2).** $\varepsilon > 0$이라 하자. 콤팩트 작용소의 (1)의 (c)에 의해, $\lVert x \rVert \le 1$인 모든 $x$에 대하여 $\lVert Tx - Tg \rVert < \frac{\varepsilon}{2}$인 $g \in G$가 있는 유한집합 $G \subseteq H$가 있다. $\lambda, \mu \in \Lambda_{\ge \varepsilon}$, $\lambda \ne \mu$이고 $u \in V_\lambda$, $v \in V_\mu$가 단위벡터이면 (1)에 의해
$$
\begin{aligned}
\lVert Tu - Tv \rVert^2 &= \lVert \lambda u - \mu v \rVert^2 \\
&= \lambda^2 + \mu^2 \ge 2\varepsilon^2
\end{aligned}
$$
이다. 따라서 $\lVert Tu - Tg \rVert < \frac{\varepsilon}{2}$이고 $\lVert Tv - Tg \rVert < \frac{\varepsilon}{2}$인 $g \in G$는 없다. 곧 $g \in G$마다, $\lVert Tu - Tg \rVert < \frac{\varepsilon}{2}$인 단위벡터 $u \in V_\lambda$가 있는 $\lambda \in \Lambda_{\ge \varepsilon}$은 많아야 하나이다. 그런 $\lambda$가 있는 $g$ 전체의 집합 $G_0 \subseteq G$에서 $g$를 그 $\lambda$로 보내는 함수 $G_0 \to \Lambda_{\ge \varepsilon}$은 $G$를 잡은 방법에 의해 전사이다. [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $\Lambda_{\ge \varepsilon}$은 유한집합이다.

$T = o$이면 $0$이 아닌 고윳값이 없으므로 $\Lambda = \emptyset$이다. $\Lambda = \emptyset$이면 콤팩트 자기수반작용소의 고윳값의 (1)에 의해 $T = o$이다.

**(3).** $R = R_F$라 하자. $P_\lambda$는 상이 유한차원이므로 콤팩트이고 자기수반이다. 따라서 콤팩트 작용소의 (3)과 자기수반작용소의 (3)에 의해 $R$는 콤팩트이고 자기수반이다. $R$의 $0$이 아닌 고윳값 전체의 집합이 $\Lambda - F$임을 보이자.

$\mu \ne 0$, $x \ne 0_H$이고 $Rx = \mu x$라 하자. $\lambda \in F$이면 (1)에 의해
$$
\begin{aligned}
P_\lambda R &= P_\lambda T - \sum_{\nu \in F} \nu P_\lambda P_\nu \\
&= \lambda P_\lambda - \lambda P_\lambda = o
\end{aligned}
$$
이므로 $\mu P_\lambda x = P_\lambda Rx = 0_H$이고 $P_\lambda x = 0_H$이다. 따라서 $Tx = Rx = \mu x$이고 $\mu \in \Lambda$이다. $x \in V_\mu$이므로 $P_\mu x = x \ne 0_H$이고, 그래서 $\mu \notin F$이다. 거꾸로 $\mu \in \Lambda - F$이고 $x \in V_\mu$이면 $\lambda \in F$마다 $P_\lambda x = 0_H$이므로 $Rx = Tx = \mu x$이다.

$F = \Lambda$이면 $R$에 $0$이 아닌 고윳값이 없으므로 $R = o$이다. $F \ne \Lambda$이면 $R \ne o$이고, 콤팩트 자기수반작용소의 고윳값의 (1)에 의해 $\lVert R \rVert_{\mathrm{op}}$이거나 $-\lVert R \rVert_{\mathrm{op}}$인 $\mu \in \Lambda - F$가 있다. $R$의 모든 고윳값의 절댓값은 $\lVert R \rVert_{\mathrm{op}}$ 이하이므로 이것이 최댓값이다.

$\Lambda_{\ge \varepsilon} \subseteq F$이면 $\mu \in \Lambda - F$마다 $|\mu| < \varepsilon$이므로 어느 경우에나 $\lVert R_F \rVert_{\mathrm{op}} < \varepsilon$이다. (2)에 의해 $F_0 = \Lambda_{\ge \varepsilon}$은 유한집합이므로 이것은 $T$가 $\lambda P_\lambda$의 순서 없는 합이라는 말이다.

**(4).** $D = \bigcup_{\lambda \in \Lambda} V_\lambda$, $N = D^\perp$라 하자. (1)에 의해 $\operatorname{Ker} T \subseteq N$이다. $T$는 각 $V_\lambda$의 벡터를 그 스칼라배로 보내므로 $\operatorname{span}_{\mathbb{K}} D$는 [[invariant-subspace-over-a-field|T-불변 부분공간]]이고, 자기수반작용소의 (7)의 (iii)에 의해 $N = (\operatorname{span}_{\mathbb{K}} D)^\perp$도 $T$-불변이다. $N$은 닫혀 있다. $N$에서 $T$가 $0_H$가 아닌 값을 가지면, 콤팩트 자기수반작용소의 고윳값의 (3)에 의해 $N$ 안에 $0$이 아닌 고윳값 $\lambda$에 속하는 고유벡터 $u$가 있다. 그러면 $u \in V_\lambda \subseteq D$이고 $u \in D^\perp$이므로 $\langle u, u \rangle = 0$이 되어 $u \ne 0_H$와 어긋난다. 따라서 $N \subseteq \operatorname{Ker} T$이고 $N = \operatorname{Ker} T$이다. $\operatorname{span}_{\mathbb{K}} D$의 폐포를 $M$이라 하면 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (4)에 의해 $M = N^\perp = (\operatorname{Ker} T)^\perp$이고, 자기수반작용소의 (7)의 (iv)에 의해 이것은 $\operatorname{Ran} T$의 폐포이다.

$F$가 $\Lambda$의 유한 부분집합이면 $Q_F = \sum_{\lambda \in F} P_\lambda$라 하자. (1)에 의해 $Q_F Q_F = Q_F$이고 $Q_F$는 자기수반이므로 모든 $x \in H$에서
$$
\begin{aligned}
\lVert Q_F x \rVert^2 &= \langle Q_F x, x \rangle \\
&= \sum_{\lambda \in F} \langle P_\lambda x, x \rangle \\
&= \sum_{\lambda \in F} \lVert P_\lambda x \rVert^2
\end{aligned}
$$
이다. 첫 등식과 코시–슈바르츠 부등식에서 $\lVert Q_F x \rVert \le \lVert x \rVert$이다.

$x \in H$, $x_0 = \operatorname{proj}_{\operatorname{Ker} T} x$, $y = x - x_0$이라 하자. $y = \operatorname{proj}_M x \in M$이고, $x_0 \in \operatorname{Ker} T$는 $V_\lambda$와 직교하므로 $P_\lambda x = P_\lambda y$이다. $\varepsilon > 0$에 대하여 $\lVert y - z \rVert < \frac{\varepsilon}{2}$인 $z \in \operatorname{span}_{\mathbb{K}} D$를 잡는다. $z$는 $D$의 벡터 유한 개의 일차결합이므로, $\Lambda$의 유한 부분집합 $F_0$이 있어 $z$는 $\bigcup_{\lambda \in F_0} V_\lambda$의 벡터의 일차결합이다. $F_0 \subseteq F$인 유한집합 $F \subseteq \Lambda$에서는 (1)에 의해 $Q_F z = z$이고
$$
\begin{aligned}
&\lVert y - Q_F y \rVert \\
&\quad \le \lVert y - z \rVert + \lVert Q_F(z - y) \rVert \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 따라서 $y = \sum_{\lambda \in \Lambda} P_\lambda y = \sum_{\lambda \in \Lambda} P_\lambda x$이다. 양변에 $T$를 쓰면 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (1)의 (ii)에 의해 $Tx = Ty = \sum_{\lambda \in \Lambda} \lambda P_\lambda x$이다.

유한집합 $F$마다 $\sum_{\lambda \in F} \lVert P_\lambda x \rVert^2 = \lVert Q_F y \rVert^2 \le \lVert y \rVert^2$이고, 방금 보인 것에 의해 $\lVert Q_F y \rVert$는 $\lVert y \rVert$에 얼마든지 가까워진다. 따라서 상한인 $\sum_{\lambda \in \Lambda} \lVert P_\lambda x \rVert^2$은 $\lVert y \rVert^2$이고, $\lVert x \rVert^2 = \lVert x_0 \rVert^2 + \lVert y \rVert^2$이다. 이 식을 $x$ 대신 $Tx$에 쓴다. $Tx \in M$이므로 $\operatorname{proj}_{\operatorname{Ker} T} Tx = 0_H$이고 $P_\lambda Tx = \lambda P_\lambda x$이다. 이것이 마지막 식이다.

**(5).** $\lambda$ 자신과 $\lambda$보다 앞서는 원소의 집합을 $A_\lambda$라 하자. $A_\lambda \subseteq \Lambda_{\ge |\lambda|}$이므로 (2)에 의해 유한집합이다. $\Lambda$의 서로 다른 두 원소는 절댓값이 다르거나 부호만 다르므로 정확히 하나가 다른 것보다 앞선다. 또 $\mu$가 $\lambda$보다 앞서고 $\lambda$가 $\nu$보다 앞서면 $\mu$는 $\nu$보다 앞선다. 절댓값이 모두 같은 경우는 없기 때문이다. 따라서 $\lambda$가 $\nu$보다 앞서면 $A_\lambda \subseteq A_\nu$이고 $\nu \notin A_\lambda$이므로 $n(\lambda) < n(\nu)$이다. 특히 $n$은 단사이다. $\mu \in A_\lambda$이면 $1 \le n(\mu) \le n(\lambda)$이고 $A_\lambda$의 원소는 $n(\lambda)$개이므로, $n$은 $A_\lambda$를 $\{1, \dots, n(\lambda)\}$ 전체로 보낸다. 곧 $k$가 $n$의 값이면 $k$ 이하의 자연수도 모두 $n$의 값이다. $\Lambda$가 원소를 $r$개 갖는 유한집합이면 값의 집합은 원소가 $r$개이므로 $\{1, \dots, r\}$이다. $\Lambda$가 무한집합이면 값의 집합은 무한집합이므로 $\mathbb{N}$이다. (i)이 증명되었다.

$\lambda_k$는 $\lambda_{k+1}$보다 앞서므로 $|\lambda_k| \ge |\lambda_{k+1}|$이고, 등호이면 $\lambda_k = -\lambda_{k+1} > 0$이다. (ii)이다. $\Lambda$가 무한집합이면 (2)에 의해 양의 실수 $\varepsilon$마다 $|\lambda_k| \ge \varepsilon$인 $k$는 유한 개이므로 $(\lambda_k)$는 $0$으로 수렴한다. $F = \{\lambda_1, \dots, \lambda_N\}$에 (3)을 쓰면 노름의 식을 얻고, 오른쪽이 $0$으로 가므로 $\mathscr{L}(H)$에서 급수로 수렴한다. $T$를 $Tx$로 보내는 사상은 유계 작용소이므로([[space-of-bounded-operators|유계 작용소의 공간]]의 (3)) $Tx$의 급수도 얻는다.

**(6).** (i) $u, v \in B$라 하자. 같은 $V_\lambda$에 들면 $B \cap V_\lambda$가 정규직교 집합이고, 다른 고유공간에 들면 (1)에 의해 직교한다. 따라서 $B$는 정규직교 집합이다. $V_\lambda$가 유한차원이므로 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (4)의 (ii)에 의해 $B \cap V_\lambda$는 유한집합이고, 그 (1)의 (d)에 의해 $V_\lambda$의 모든 벡터는 $B \cap V_\lambda$의 원소의 일차결합이다. 그래서 $\operatorname{span}_{\mathbb{K}} B = \operatorname{span}_{\mathbb{K}} D$이고 (4)에 의해 그 폐포는 $(\operatorname{Ker} T)^\perp$이다. 정규직교 집합과 순서 없는 합의 (5)에 의해 $x - x_0 = \sum_{u \in B} \langle x, u \rangle\, u$이고, 양변에 $T$를 쓰면 $Tx$의 식을 얻는다. 힐베르트 공간의 정규직교 기저의 (5)에 의해 $B \cup B_0$은 $H$의 정규직교 기저이다. $B_0$의 원소는 $0$에 속하는 고유벡터이다. $\operatorname{Ker} T = \{0_H\}$이면 $(\operatorname{Ker} T)^\perp = H$이다.

(ii) $C$의 원소는 $\Lambda \cup \{0\}$의 원소에 속하는 고유벡터이다. $\lambda \in \Lambda \cup \{0\}$이고 $W = \operatorname{Ker}(T - \lambda i_H)$, $x \in W$라 하자. $u \in C$이고 $u \notin W$이면 $u$는 $\lambda$가 아닌 고윳값에 속하므로 $\langle x, u \rangle = 0$이다. $x = \sum_{u \in C} \langle x, u \rangle\, u$에서 $0_H$인 항을 빼면([[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (1)의 (iii)) $x = \sum_{u \in C \cap W} \langle x, u \rangle\, u$이다. 이것이 모든 $x \in W$에서 성립하므로 $C \cap W$는 $W$의 정규직교 기저이다.

(iii) $s$를 $H$에서 조밀한 수열 하나라 하자. $\lambda \in \Lambda$마다 $n$번째 항이 $P_\lambda s(n)$인 수열이 정하는 정규직교 집합을 $B_\lambda$, $n$번째 항이 $\operatorname{proj}_{\operatorname{Ker} T} s(n)$인 수열이 정하는 정규직교 집합을 $B_0$이라 하자. [[separable-hilbert-space-has-a-basis|정규직교 기저의 존재]]의 (6)에 의해 이것들은 $V_\lambda$와 $\operatorname{Ker} T$의 정규직교 기저이다. $s$ 하나에서 모든 $B_\lambda$가 식으로 정해지므로 고유공간마다 기저를 고르지 않는다. $B = \bigcup_{\lambda \in \Lambda} B_\lambda$로 두면 $\lambda \ne \mu$일 때 $V_\lambda \cap V_\mu = \{0_H\}$이므로 $B \cap V_\lambda = B_\lambda$이고, (i)에 의해 $B \cup B_0$이 찾는 기저이다.

(iv) $\varepsilon > 0$이라 하자. $|\mu_n| \ge \varepsilon$이면 $a(n)$은 $\lambda \in \Lambda_{\ge \varepsilon}$인 어떤 $C \cap V_\lambda$의 원소이다. (ii)와 힐베르트 공간의 정규직교 기저의 (4)의 (ii)에 의해 $C \cap V_\lambda$는 원소를 $\dim_{\mathbb{K}} V_\lambda$개 갖는다. $\Lambda_{\ge \varepsilon}$이 유한집합이고 $a$가 단사이므로 $|\mu_n| \ge \varepsilon$인 $n$은 유한 개이다. 곧 $(\mu_n)$은 $0$으로 수렴한다. $\mu_n = \lambda$인 것은 정확히 $a(n) \in C \cap V_\lambda$일 때이므로 그런 $n$은 $\dim_{\mathbb{K}} V_\lambda$개이다. $x$의 식은 힐베르트 공간의 정규직교 기저의 (1)의 (d)와 정규직교 집합과 순서 없는 합의 (1)의 (iv)에서 나오고, $Tx$의 식은 거기에 $T$를 쓴 것이다. $H$가 가분이고 무한차원이면 (iii)의 기저는 정규직교 기저의 존재의 (4)에 의해 [[countably-infinite-set|가산 무한 집합]]이므로 $a$가 있다.

(v) $\Lambda$가 유한집합이면 유한 개의 유한차원 부분공간 $V_\lambda$의 생성은 유한차원이고, [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 닫혀 있다. (4)에 의해 그것은 $\{0_H\}^\perp = H$이므로 $H$가 유한차원이다. 따라서 $H$가 무한차원이면 $\Lambda$는 무한집합이다. $V_{\lambda_k}$가 $1$차원이면 $\{u_k\}$는 $V_{\lambda_k}$의 정규직교 기저이다. $B = \{u_k : k \in \mathbb{N}\}$은 (i)의 가정을 만족하므로 $H$의 정규직교 기저이고, $k$를 $u_k$로 보내는 함수 $\mathbb{N} \to B$는 전단사이다. 급수의 식은 (iv)에서처럼 나온다.

**(7).** $\mathsf{C}_E$와 $\mathsf{U}_E$를 정규직교 집합과 순서 없는 합의 (3), (4)의 사상이라 하고 $\mathsf{M}_c$를 $\ell^2(E)$의 [[operators-on-sequence-spaces|곱셈 작용소]]라 하자. $\mathsf{M}_c \mathsf{C}_E x \in \ell^2(E)$의 $u$에서의 값이 $c(u)\, \langle x, u \rangle$이므로 (4)의 (i)에 의해 순서 없는 합이 있고 $S = \mathsf{U}_E \mathsf{M}_c \mathsf{C}_E$이다. 콤팩트 작용소의 (9)에 의해 $\mathsf{M}_c$가 콤팩트이고, 그 (3)에 의해 $S$도 콤팩트이다. $x, y \in H$이면 정규직교 집합과 순서 없는 합의 (4)의 (ii)에 의해
$$
\begin{aligned}
\langle Sx, y \rangle &= \langle \mathsf{M}_c \mathsf{C}_E x, \mathsf{C}_E y \rangle \\
&= \langle \mathsf{C}_E x, \mathsf{M}_c \mathsf{C}_E y \rangle \\
&= \langle x, Sy \rangle
\end{aligned}
$$
이다. 둘째 등식은 $c$의 값이 실수이므로 수열공간의 곱셈 작용소와 밀기 작용소의 (5)이고, 셋째는 첫째 등식을 $y$, $x$에 쓰고 켤레를 취한 것이다. 따라서 $S$는 자기수반이다. $x \in E$이면 $\langle x, u \rangle$는 $u = x$에서만 $0$이 아니고, $x \in E^\perp$이면 모두 $0$이다.

**(8).** $K = T$로 [[fredholm-alternative|프레드홀름 양자택일]]을 쓴다. $\mu \in \Lambda$이고 $\lambda x - Tx = y$이면 양변에 $P_\mu$를 써서 (1)에 의해
$$
(\lambda - \mu) P_\mu x = P_\mu y
$$
를 얻는다.

(i) $\lambda$는 $0$이 아니고 고윳값이 아니므로 그 (2)에 의해 해 $x$가 정확히 하나 있다. 모든 $\mu \in \Lambda$에서 $P_\mu x = (\lambda - \mu)^{-1} P_\mu y$이다. (4)에 의해
$$
\begin{aligned}
\lambda x &= y + Tx \\
&= y + \sum_{\mu \in \Lambda} \mu P_\mu x \\
&= y + \sum_{\mu \in \Lambda} \frac{\mu}{\lambda - \mu} P_\mu y
\end{aligned}
$$
이다. 마지막 순서 없는 합이 있다는 것은 바로 앞의 합과 항이 같기 때문이다.

(ii) $\lambda$는 실수이고 $T^* = T$이므로 그 (5)에 의해 해가 있는 것은 정확히 $y \in V_\lambda^\perp$일 때, 곧 $P_\lambda y = 0_H$일 때이다. 이때 해 $x$를 하나 잡고 $x' = x - P_\lambda x$라 하면 $P_\lambda x \in V_\lambda$이므로 $x'$도 해이고 $P_\lambda x' = 0_H$이다. (i)의 계산을 $x'$에 하면 $\mu = \lambda$인 항이 $0_H$이므로 그 항을 빼고 $x' = x_1$을 얻는다. 따라서 $x_1$은 해이고, 그 (5)에 의해 해 전체의 집합은 $\{x_1 + v : v \in V_\lambda\}$이다.

**(9).** 첫 문장은 콤팩트 작용소의 (6)이고, 둘째 문장은 힐베르트 공간의 정규직교 기저의 (4)의 (i)이다. 자기수반의 뜻은 자기수반작용소의 (10)에 의해 선형대수의 것과 같다. 유한차원 공간은 가분이므로([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (i)) (6)의 (iii)이 말하는 집합이 있고, 그 집합은 유한집합이어서 열로 늘어놓인다. 이것이 마지막 문장이다.
:::

## 예시와 반례

:::example[두 고윳값으로 푸는 방정식]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (2x_2,\ 2x_1 + 3x_2)$라 합시다. $T(1, 2) = 4(1, 2)$이고 $T(2, -1) = -(2, -1)$이므로 $\Lambda = \{4, -1\}$이고 $T = 4P_4 - P_{-1}$입니다. $x - Tx = (5, 0)$을 풀어 봅시다. $y = (5, 0)$이면 $P_4 y = (1, 2)$, $P_{-1} y = (4, -2)$이고, (8)의 (i)에서 $\lambda = 1$이므로
$$
\begin{aligned}
x &= y + \tfrac{4}{1 - 4} P_4 y + \tfrac{-1}{1 + 1} P_{-1} y \\
&= \bigl(\tfrac{5}{3},\ -\tfrac{5}{3}\bigr)
\end{aligned}
$$
입니다. 실제로 $Tx = (-\frac{10}{3}, -\frac{5}{3})$이고 $x - Tx = (5, 0)$입니다.
:::

:::example[부호가 섞인 고윳값의 차례]
$\ell^2(\mathbb{N})$에서 $a = (\frac{1}{2}, 0, -1, 1, \frac{1}{2}, -\frac{1}{3}, 0, 0, \dots)$이고 $T = \mathsf{M}_a$라 합시다. $\Lambda = \{1, -1, \frac{1}{2}, -\frac{1}{3}\}$이고 (5)의 차례로 $\lambda_1 = 1$, $\lambda_2 = -1$, $\lambda_3 = \frac{1}{2}$, $\lambda_4 = -\frac{1}{3}$입니다. $V_{1/2}$는 $e_1$과 $e_5$의 생성이어서 $2$차원입니다. $1$과 $-1$만 남기면 나머지의 노름은 $\frac{1}{2}$입니다. $\operatorname{Ker} T$는 무한차원이고 $\{e_n : n \in \mathbb{N}\}$은 고유벡터로 된 정규직교 기저입니다.
:::

:::example[가분이 아닌 공간]
$\ell^2(\mathbb{R})$에서 $a : \mathbb{R} \to \mathbb{R}$를 자연수 $n$에서 $\frac{1}{n}$, 그 밖에서 $0$으로 정하면 $a$는 $0$으로 가는 함수이므로 $\mathsf{M}_a$는 콤팩트이고 자기수반입니다. $\Lambda = \{\frac{1}{n} : n \in \mathbb{N}\}$이고 고유공간은 $1$차원입니다. $\operatorname{Ker} \mathsf{M}_a$는 자연수에서 값이 $0$인 $x$ 전체입니다. 이 핵은 셀 수 없이 많은 $e_s$로 된 정규직교 집합을 포함하므로 가분이 아닙니다. 이 공간에서도 $\{e_s : s \in \mathbb{R}\}$이 고유벡터로 된 정규직교 기저입니다. (6)의 (iii)이 말하지 않는 경우이지만 기저를 직접 적을 수 있습니다.
:::

:::counterexample[고윳값이 하나도 없는 자기수반작용소]
$\ell^2(\mathbb{N})$에서 $T = \mathsf{S}_{+} + \mathsf{S}_{-}$라 합시다. $\mathsf{S}_{+}^* = \mathsf{S}_{-}$이므로 $T$는 자기수반입니다. $Tx = \lambda x$이면 $x(2) = \lambda x(1)$이고 $x(n + 2) = \lambda x(n + 1) - x(n)$입니다. 수
$$
\begin{aligned}
q_n &= x(n)^2 + x(n + 1)^2 \\
&\quad - \lambda\, x(n)\, x(n + 1)
\end{aligned}
$$
을 보면, 점화식에 의해 $q_{n+1} = q_n$입니다. $x \in \ell^2(\mathbb{N})$이면 $x(n)$이 $0$으로 가므로 $q_n = 0$이고, $q_1 = x(1)^2$이므로 $x(1) = 0$입니다. 그러면 점화식에서 $x = 0$입니다. 따라서 $T$에는 고윳값이 없습니다. $T \ne o$이므로 (2)에 의해 $T$는 콤팩트 작용소가 아닙니다.
:::

## 확인 질문

:::check[$\Lambda$가 유한집합인 것은 언제인가?]
정확히 $T$가 유한 계수 작용소일 때입니다. $\Lambda$가 유한집합이면 (3)에 의해 $T = \sum_{\lambda \in \Lambda} \lambda P_\lambda$이고 $P_\lambda$의 상이 모두 유한차원이므로 $\operatorname{Ran} T$도 유한차원입니다. 거꾸로 $V_\lambda \subseteq \operatorname{Ran} T$이고 서로 다른 고윳값의 고유벡터는 일차독립이므로, $\operatorname{Ran} T$가 유한차원이면 $\Lambda$의 원소는 많아야 그 차원만큼 있습니다.
:::

:::check[$0$이 아닌 고윳값의 고유벡터만으로 모든 $x$를 전개할 수 있는가?]
$\operatorname{Ker} T = \{0_H\}$일 때만 그렇습니다. (4)에 의해 그 고유벡터들의 생성의 폐포는 $(\operatorname{Ker} T)^\perp$이고, 이것이 $H$인 것은 정확히 $\operatorname{Ker} T = \{0_H\}$일 때입니다. $\operatorname{Ker} T$에 $0_H$가 아닌 $x$가 있으면 모든 $P_\lambda x$가 $0_H$입니다. 그래도 $Tx$의 전개는 늘 맞습니다.
:::

:::check[$H = \{0_H\}$이거나 $T = o$이면 이 정리는 무엇을 말하는가?]
$\Lambda = \emptyset$이고 합은 모두 빈 합입니다. $T = o$이고 $H \ne \{0_H\}$이면 $\operatorname{Ker} T = H$이고, $H$의 정규직교 기저는 무엇이든 $0$에 속하는 고유벡터로 되어 있습니다. $H = \{0_H\}$이면 정규직교 기저는 $\emptyset$입니다. (8)의 (i)은 두 경우 모두 $x = \lambda^{-1}y$를 줍니다.
:::
