---
title: 고전적인 행렬군의 리 대수
title_en: Lie Algebras of the Classical Matrix Groups
aliases: [직교군의 리 대수, 회전군의 리 대수, 유니터리 군의 리 대수, 특수선형군의 리 대수, so(n), u(n), su(n), skew-symmetric matrices, skew-Hermitian matrices]
kind: theorem
field: lie-groups
msc: ["22E15", "17B45", "15B57"]
level: undergrad
summary: 특수선형군의 리 대수는 대각합이 0인 행렬 전체, 직교군과 회전군의 리 대수는 반대칭행렬 전체, 유니터리 군의 리 대수는 X* = −X 인 행렬 전체이다. 각 리 대수의 실벡터공간으로서의 차원도 구한다.
proof: full
requires: [lie-algebra-of-a-matrix-group, lie-algebra, special-linear-group, rotation-group, special-unitary-group, matrix-product-over-a-ring, conjugate-transpose, trace-over-a-field, skew-symmetric-linear-system, dimension, rotation-about-an-axis, quaternion, complex-matrix-exponential-laws, matrix-exponential, matrix-space-metric, isomorphism, isomorphic-iff-equal-dimension, subspace, dimension-of-subspace, rank-nullity-theorem]
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 5절 The Lie Algebra of a Matrix Lie Group, 5.2–5.5소절 (p.37–38); 9절 The Complexification of a Real Lie Algebra의 끝 (p.50); 10절 Exercises, Exercise 9 (p.51)"
    checked: original
    note: "(1)–(4)는 출처 5.2–5.5소절의 계산이다. 특수선형군에서 출처는 t tr X 가 모든 t 에서 2πi 의 정수배라는 것으로 tr X = 0 을 얻고, 이 항목은 같은 것을 1 × 1 행렬의 지수로 말한다. O(n) 과 SO(n) 의 리 대수가 같다는 것을 출처는 SO(n) 이 O(n) 의 단위행렬 성분이라는 것으로 보이고, 반대칭행렬의 대각성분과 대각합이 0 이라는 것도 적는다. 이 항목은 뒤의 것으로 같음을 보인다. (6)의 n × n 복소 행렬을 u(n) 의 두 원소로 나누는 식은 p.50 에 있다. Exercise 9 는 su(2) 의 기저를 준다. 5.5소절의 끝은 복소 행렬에서 전치만 쓴 so(n; ℂ) 가 su(n) 과 다르다고 적고, 반례 '복소 행렬에서 전치만 쓴 조건' 과 겹친다. 반례 '행렬식 조건을 한 시각에서만 보기' 는 5.3소절이 모든 t 를 쓰는 까닭을 보여 주는 경우이고, 확인 질문 'O(n)이 SO(n)보다 큰데 리 대수가 같은 까닭은 무엇인가?' 의 물음은 5.5소절에 답이 있다."
  - ref: gorodnik-lie-groups
    loc: "1.2절 Lie algebras, Definition 1.6 다음의 두 예 (p.6); O₂(ℝ) 의 계산 (p.11)"
    checked: original
    note: "출처는 SL_d(ℝ) 와 O_d(ℝ) 의 리 대수를 det exp(X) = exp(tr X) 등을 쓰면 얻을 수 있다고 적는다. p.11 은 O₂(ℝ) 의 리 대수를 수 하나로 적고, (7)의 (ii)에 해당한다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.4절 Closed subgroups, Exercise 1.54 (p.22–23)"
    checked: original
    note: "출처는 (1)의 일반선형군과 (2)–(4)의 군들의 리 대수를 나열하고 확인하라는 문제를 낸다."
  - ref: etingof-lie-groups
    loc: "6.1절 First examples of classical groups, 예 1–3 (p.36), Exercise 6.5 (p.37)"
    checked: original
    note: "출처는 SL_n, O_n, U(n) 의 방정식에 로그를 써서 (2), (3), (4)의 리 대수를 얻는다. Exercise 6.5 는 SL_n, O_n, SU_n 의 차원 n² − 1, n(n − 1)/2, n² − 1 을 계산하라는 문제이고, 복소 군의 차원은 ℂ 위에서 센다. (5)는 언제나 ℝ 위에서 센다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], $\mathfrak{sl}_n(F)$는 [[lie-algebra|리 대수]]의 (6)의 것, $SL_n(F)$는 [[special-linear-group|특수선형군]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]], $\operatorname{U}(n)$과 $\operatorname{SU}(n)$은 [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 것이다. 전치행렬 $X^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 켤레전치 $X^*$는 [[conjugate-transpose|켤레전치]], 대각합 $\operatorname{tr}$은 [[trace-over-a-field|체 위의 대각합]]의 것이다.

반대칭행렬은 [[skew-symmetric-linear-system|반대칭 계수의 선형계]]의 것, 곧 $X^T = -X$인 정사각 실행렬이다. 다음과 같이 쓴다.
$$
\begin{aligned}
\mathfrak{so}(n) &= \{X \in M_{n \times n}(\mathbb{R}) \\
&\qquad : X^T = -X\}, \\
\mathfrak{u}(n) &= \{X \in M_{n \times n}(\mathbb{C}) \\
&\qquad : X^* = -X\}, \\
\mathfrak{su}(n) &= \{X \in \mathfrak{u}(n) : \operatorname{tr} X = 0\}
\end{aligned}
$$

다음이 성립한다.

1. (일반선형군과 자명군) $\operatorname{Lie}(GL_n(F)) = M_{n \times n}(F)$이고 $\operatorname{Lie}(\{I_n\}) = \{O\}$이다.
2. (특수선형군) $\operatorname{Lie}(SL_n(F)) = \mathfrak{sl}_n(F)$이다.
3. (직교군과 회전군) $\operatorname{Lie}(\operatorname{O}(n)) = \operatorname{Lie}(\operatorname{SO}(n)) = \mathfrak{so}(n)$이다. 반대칭행렬의 대각성분은 모두 $0$이고 대각합도 $0$이다.
4. (유니터리 군) $\operatorname{Lie}(\operatorname{U}(n)) = \mathfrak{u}(n)$이고 $\operatorname{Lie}(\operatorname{SU}(n)) = \mathfrak{su}(n)$이다. $X \in \mathfrak{u}(n)$이면 대각성분과 $\operatorname{tr} X$의 실수부는 모두 $0$이다.
5. (차원) 위의 리 대수들은 [[dimension|유한차원]]인 실벡터공간이고 그 차원은 다음과 같다.
   $$
   \begin{aligned}
   &\dim M_{n \times n}(\mathbb{R}) = n^2, \\
   &\dim M_{n \times n}(\mathbb{C}) = 2n^2, \\
   &\dim \mathfrak{sl}_n(\mathbb{R}) = n^2 - 1, \\
   &\dim \mathfrak{sl}_n(\mathbb{C}) = 2n^2 - 2, \\
   &\dim \mathfrak{so}(n) = \tfrac{1}{2}n(n - 1), \\
   &\dim \mathfrak{u}(n) = n^2, \\
   &\dim \mathfrak{su}(n) = n^2 - 1
   \end{aligned}
   $$
   $\mathbb{C}$ 위의 행렬의 집합도 여기서는 $\mathbb{R}$ 위의 벡터공간으로 보고 차원을 센다.
6. (복소수배) $\mathfrak{u}(n)$은 $M_{n \times n}(\mathbb{C})$의 $\mathbb{C}$ 위의 부분공간이 아니고, $n \ge 2$이면 $\mathfrak{su}(n)$도 아니다. $X \in M_{n \times n}(\mathbb{C})$마다 $X = Y + iZ$인 $Y, Z \in \mathfrak{u}(n)$이 정확히 하나씩 있다. 이때 $X \in \mathfrak{sl}_n(\mathbb{C})$이면 $Y, Z \in \mathfrak{su}(n)$이다.
7. (작은 경우)
   - (i) $\mathfrak{sl}_1(F) = \mathfrak{so}(1) = \mathfrak{su}(1) = \{O\}$이고 $\mathfrak{u}(1) = \{(iy) : y \in \mathbb{R}\}$이다.
   - (ii) $\mathfrak{so}(2)$는 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$의 실수배 전체이다.
   - (iii) $\mathfrak{so}(3) = \{K_a : a \in \mathbb{R}^3\}$이다. $K_a$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 행렬이다.
   - (iv) $\mathfrak{su}(2) = \{\widehat{v} : v \in \mathbb{R}^3\}$이다. $\widehat{v}$는 [[quaternion|사원수]]의 순허수 사원수이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. The groups, the Lie algebra $\operatorname{Lie}(G)$ of a closed matrix group, $\mathfrak{sl}_n(F)$, the transpose, the conjugate transpose and the trace are those of the corresponding entries. A skew-symmetric matrix is a square real matrix with $X^T = -X$. Write
$$
\begin{aligned}
\mathfrak{so}(n) &= \{X \in M_{n \times n}(\mathbb{R}) : X^T = -X\}, \\
\mathfrak{u}(n) &= \{X \in M_{n \times n}(\mathbb{C}) : X^* = -X\}, \\
\mathfrak{su}(n) &= \{X \in \mathfrak{u}(n) : \operatorname{tr} X = 0\}.
\end{aligned}
$$

1. (General linear and trivial groups) $\operatorname{Lie}(GL_n(F)) = M_{n \times n}(F)$ and $\operatorname{Lie}(\{I_n\}) = \{O\}$.
2. (Special linear group) $\operatorname{Lie}(SL_n(F)) = \mathfrak{sl}_n(F)$.
3. (Orthogonal and rotation groups) $\operatorname{Lie}(\operatorname{O}(n)) = \operatorname{Lie}(\operatorname{SO}(n)) = \mathfrak{so}(n)$. The diagonal entries of a skew-symmetric matrix, and hence its trace, are $0$.
4. (Unitary groups) $\operatorname{Lie}(\operatorname{U}(n)) = \mathfrak{u}(n)$ and $\operatorname{Lie}(\operatorname{SU}(n)) = \mathfrak{su}(n)$. If $X \in \mathfrak{u}(n)$, the real parts of its diagonal entries and of $\operatorname{tr} X$ are $0$.
5. (Dimensions) These Lie algebras are finite-dimensional real vector spaces, and
   $$
   \begin{aligned}
   &\dim M_{n \times n}(\mathbb{R}) = n^2, \\
   &\dim M_{n \times n}(\mathbb{C}) = 2n^2, \\
   &\dim \mathfrak{sl}_n(\mathbb{R}) = n^2 - 1, \\
   &\dim \mathfrak{sl}_n(\mathbb{C}) = 2n^2 - 2, \\
   &\dim \mathfrak{so}(n) = \tfrac{1}{2}n(n - 1), \\
   &\dim \mathfrak{u}(n) = n^2, \\
   &\dim \mathfrak{su}(n) = n^2 - 1.
   \end{aligned}
   $$
   Sets of complex matrices are counted here as vector spaces over $\mathbb{R}$.
6. (Complex multiples) $\mathfrak{u}(n)$ is not a subspace of $M_{n \times n}(\mathbb{C})$ over $\mathbb{C}$, and neither is $\mathfrak{su}(n)$ if $n \ge 2$. For every $X \in M_{n \times n}(\mathbb{C})$ there are unique $Y, Z \in \mathfrak{u}(n)$ with $X = Y + iZ$. If $X \in \mathfrak{sl}_n(\mathbb{C})$ then $Y, Z \in \mathfrak{su}(n)$.
7. (Small cases)
   - (i) $\mathfrak{sl}_1(F) = \mathfrak{so}(1) = \mathfrak{su}(1) = \{O\}$ and $\mathfrak{u}(1) = \{(iy) : y \in \mathbb{R}\}$.
   - (ii) $\mathfrak{so}(2)$ is the set of real multiples of $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.
   - (iii) $\mathfrak{so}(3) = \{K_a : a \in \mathbb{R}^3\}$, with $K_a$ from the entry on rotations given by an axis and an angle.
   - (iv) $\mathfrak{su}(2) = \{\widehat{v} : v \in \mathbb{R}^3\}$, the set of pure imaginary quaternions.
:::

## 직관

바퀴를 굴리면 바퀴 위의 점은 중심에서 멀어지거나 가까워지지 않습니다. 점이 움직이는 순간의 방향은 중심에서 그 점으로 그은 바큇살과 늘 직각입니다. 회전군의 리 대수가 반대칭행렬인 까닭이 이것입니다. 실행렬 $X$가 정하는 속도는 점 $x$에서 $Xx$이고, 모든 $x$에서 $x$와 $Xx$가 직교한다는 것이 $X^T = -X$라는 말입니다.

나머지도 같은 방법으로 읽습니다. 군을 정하는 조건 하나를 $\exp(tX)$에 쓰고 $t = 0$에서의 변화율을 봅니다. 곱에 관한 조건 $\det A = 1$은 합에 관한 조건 $\operatorname{tr} X = 0$이 되고, 역행렬이 전치와 같다는 조건은 $-X$가 $X^T$와 같다는 조건이 됩니다. 성분의 곱이 섞인 조건이 일차식으로 바뀌므로 풀기가 쉬워집니다.

차원은 군의 원소를 정하는 데 드는 실수의 개수를 단위행렬 근처에서 센 것으로 읽을 수 있습니다. 3차원 회전은 축의 방향과 각으로 정해지고 $\dim \mathfrak{so}(3) = 3$입니다.

## 증명

:::idea
한 방향은 조건을 모든 $t$에서 쓰고, 두 행렬의 지수가 모든 $t$에서 같으면 두 행렬이 같다는 것을 쓴다. 다른 방향은 지수가 전치, 켤레전치, 행렬식과 어울린다는 것에서 바로 나온다. 차원은 핵과 상의 차원을 더하는 차원 정리로 센다.
:::

:::hint
$\exp(tX)$가 직교행렬이라는 것을 $\exp(tX)^T = \exp(tX)^{-1}$로 쓰라. 두 쪽은 각각 어떤 행렬의 지수인가?
:::

:::hint
$\mathfrak{so}(n + 1)$의 원소에서 마지막 열의 위 $n$개 성분을 읽는 선형사상을 생각하라. 핵은 어떤 리 대수와 같은 크기인가?
:::

:::proof
[[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (7)에 의해, $X, Y \in M_{n \times n}(F)$이고 모든 실수 $t$에서 $\exp(tX) = \exp(tY)$이면 $X = Y$이다. 이것을 (가)라 하자.

**(1)의 증명.** $\exp(tX)$는 늘 가역이므로 첫째 등식이 성립한다. 모든 $t$에서 $\exp(tX) = I_n = \exp(tO)$이면 (가)에 의해 $X = O$이다. $\exp(tO) = I_n$이므로 $O$는 속한다.

**(2)의 증명.** $X \in M_{n \times n}(F)$이면 $\det \exp(tX) = \exp(t\operatorname{tr} X)$이다(같은 항목의 (4)). $\operatorname{tr} X = 0$이면 이 값은 $1$이므로 $X \in \operatorname{Lie}(SL_n(F))$이다. 거꾸로 모든 실수 $t$에서 $\exp(t\operatorname{tr} X) = 1$이면, 성분이 $\operatorname{tr} X$인 $1 \times 1$ 행렬과 $1 \times 1$ 영행렬에 (가)를 써서 $\operatorname{tr} X = 0$을 얻는다($1 \times 1$ 행렬의 지수는 [[matrix-exponential|행렬 지수]]의 (6)).

**(3)의 증명.** $X \in \operatorname{Lie}(\operatorname{O}(n))$이면 모든 실수 $t$에서
$$
\begin{aligned}
\exp(tX^T) &= \exp(tX)^T \\
&= \exp(tX)^{-1} \\
&= \exp(t(-X))
\end{aligned}
$$
이다(복소 행렬 지수의 법칙의 (2), (3)). (가)에 의해 $X^T = -X$이다. $X \in \mathfrak{so}(n)$이라 하자. 모든 $j$에서 $x_{j,j} = -x_{j,j}$이므로 대각성분이 모두 $0$이고 $\operatorname{tr} X = 0$이다. 또 $\exp(tX)^T = \exp(tX^T) = \exp(-tX) = \exp(tX)^{-1}$이므로 $\exp(tX)$는 직교행렬이고, (2)의 계산에 의해 행렬식이 $1$이다. 따라서 $\mathfrak{so}(n) \subseteq \operatorname{Lie}(\operatorname{SO}(n))$이다. $\operatorname{SO}(n) \subseteq \operatorname{O}(n)$이므로 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 (5)의 (i)에 의해
$$
\begin{aligned}
\mathfrak{so}(n) &\subseteq \operatorname{Lie}(\operatorname{SO}(n)) \\
&\subseteq \operatorname{Lie}(\operatorname{O}(n)) \\
&\subseteq \mathfrak{so}(n)
\end{aligned}
$$
이고 셋은 같다.

**(4)의 증명.** $t$가 실수이면 $(tX)^* = tX^*$이고 $\exp(tX)^* = \exp(tX^*)$이다. 그래서 (3)의 첫 부분에서 전치를 켤레전치로 바꾼 것이 그대로 성립하여 $\operatorname{Lie}(\operatorname{U}(n)) = \mathfrak{u}(n)$이다. $\operatorname{SU}(n) = \operatorname{U}(n) \cap SL_n(\mathbb{C})$이므로 행렬군의 리 대수의 (5)의 (ii)와 (2)에 의해 $\operatorname{Lie}(\operatorname{SU}(n)) = \mathfrak{u}(n) \cap \mathfrak{sl}_n(\mathbb{C}) = \mathfrak{su}(n)$이다. $X \in \mathfrak{u}(n)$이면 $\overline{x_{j,j}} = -x_{j,j}$이므로 대각성분의 실수부는 $0$이고, 그 합인 $\operatorname{tr} X$의 실수부도 $0$이다.

**(5)의 증명.** [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (5)의 (i)의 함수 $\operatorname{vec}$는 실벡터공간의 [[isomorphism|동형사상]]이므로, [[isomorphic-iff-equal-dimension|유한차원 공간이 동형일 조건]]의 (1)에 의해 처음 두 등식이 성립한다. 나머지는 이 공간들의 [[subspace|부분공간]]이므로 유한차원이다([[dimension-of-subspace|부분공간의 차원]]의 (1)). 아래에서 선형사상은 실벡터공간 사이의 것이고, [[rank-nullity-theorem|차원 정리]]는 정의역의 차원이 핵의 차원과 상의 차원의 합이라는 것이다.

$\mathfrak{sl}_n(F)$는 선형사상 $\operatorname{tr} : M_{n \times n}(F) \to F$의 핵이다. $(1, 1)$ 성분이 $c$이고 나머지가 $0$인 행렬의 대각합이 $c$이므로 이 사상은 전사이다. $F$의 실벡터공간으로서의 차원은 $F = \mathbb{R}$이면 $1$, $F = \mathbb{C}$이면 $2$이므로($M_{1 \times 1}(F)$의 차원) 셋째와 넷째 등식이 성립한다.

$d_n = \dim \mathfrak{so}(n)$이라 하자. (3)에 의해 $\mathfrak{so}(1) = \{O\}$이므로 $d_1 = 0$이다. $X \in \mathfrak{so}(n + 1)$에 마지막 열의 위 $n$개 성분으로 된 $\mathbb{R}^n$의 원소를 주는 함수는 선형이다. $v \in \mathbb{R}^n$이면, 마지막 열이 위에서부터 $v$의 성분과 $0$이고, 마지막 행이 왼쪽부터 $-v$의 성분과 $0$이며, 나머지 성분이 $0$인 행렬이 $\mathfrak{so}(n + 1)$에 들므로 이 함수는 전사이다. 핵은 마지막 열과 마지막 행이 $0$인 $\mathfrak{so}(n + 1)$의 원소 전체이고, 왼쪽 위의 $n \times n$ 자리를 읽으면 $\mathfrak{so}(n)$과 동형이다. 따라서 $d_{n+1} = d_n + n$이고, 귀납법으로 $d_n = \frac{1}{2}n(n - 1)$이다. 실제로 $\frac{1}{2}n(n - 1) + n = \frac{1}{2}(n + 1)n$이다.

$\mathcal{S}_n = \{B \in M_{n \times n}(\mathbb{R}) : B^T = B\}$라 하자. $A$를 $A + A^T$로 보내는 선형사상 $M_{n \times n}(\mathbb{R}) \to M_{n \times n}(\mathbb{R})$의 핵은 $\mathfrak{so}(n)$이고 상은 $\mathcal{S}_n$이다. 상의 원소는 대칭이고, $B \in \mathcal{S}_n$은 $\frac{1}{2}B$의 상이기 때문이다. 따라서 $\dim \mathcal{S}_n = n^2 - d_n$이다. $X \in M_{n \times n}(\mathbb{C})$를 $\operatorname{Re} X$와 $\operatorname{Im} X$로 나누면, $X^* = -X$인 것은 정확히 $(\operatorname{Re} X)^T = -\operatorname{Re} X$이고 $(\operatorname{Im} X)^T = \operatorname{Im} X$일 때이다. 따라서 $X$를 $\operatorname{Im} X$로 보내는 선형사상 $\mathfrak{u}(n) \to \mathcal{S}_n$은 전사이고, 그 핵은 $A \in \mathfrak{so}(n)$에 대한 $\iota(A)$ 전체여서 $\mathfrak{so}(n)$과 동형이다. 차원 정리에 의해 $\dim \mathfrak{u}(n) = d_n + (n^2 - d_n) = n^2$이다.

$X$를 $\operatorname{tr} X$의 허수부로 보내는 선형사상 $\mathfrak{u}(n) \to \mathbb{R}$의 핵은 (4)에 의해 $\mathfrak{su}(n)$이다. $y$가 실수이면 $(1, 1)$ 성분이 $iy$이고 나머지가 $0$인 행렬이 $\mathfrak{u}(n)$에 들므로 이 사상은 전사이다. 따라서 $\dim \mathfrak{su}(n) = n^2 - 1$이다.

**(6)의 증명.** $iI_n \in \mathfrak{u}(n)$이지만 $i \cdot iI_n = -I_n$은 $(-I_n)^* = -I_n \ne I_n$이므로 $\mathfrak{u}(n)$에 들지 않는다. $n \ge 2$이면 대각성분이 차례로 $i, -i, 0, \dots, 0$인 대각행렬이 $\mathfrak{su}(n)$에 들고, 그 $i$배는 대각성분이 $-1, 1, 0, \dots, 0$이어서 들지 않는다.

$X \in M_{n \times n}(\mathbb{C})$에 대하여 $Y = \frac{1}{2}(X - X^*)$, $Z = -\frac{i}{2}(X + X^*)$로 두면 $Y^* = -Y$이고 $Z^* = \frac{i}{2}(X^* + X) = -Z$이며 $Y + iZ = X$이다. $Y + iZ = Y' + iZ'$이고 네 행렬이 모두 $\mathfrak{u}(n)$에 들면 $D = Y - Y' = i(Z' - Z)$는 $D^* = -D$를 만족한다. 또 $(i(Z' - Z))^* = -i(Z' - Z)^* = i(Z' - Z)$이므로 $D^* = D$이다. 따라서 $D = O$이고 $Y = Y'$, $Z = Z'$이다. $\operatorname{tr} X = 0$이면 $\operatorname{tr} X^* = \overline{\operatorname{tr} X} = 0$이므로 $\operatorname{tr} Y = \operatorname{tr} Z = 0$이다.

**(7)의 증명.** (i) $1 \times 1$ 행렬의 대각합은 그 성분이고, 전치행렬은 자기 자신이며, 켤레전치의 성분은 켤레복소수이다. (ii) 대각성분이 $0$이고 $x_{1,2} = -x_{2,1}$이라는 뜻이다. (iii) 축과 각으로 정한 회전의 (1)의 (ii)이다. (iv) $X \in \mathfrak{su}(2)$이면 대각성분은 실수 $v_1$에 대한 $iv_1$, $-iv_1$이고, $(1, 2)$ 성분을 $v_2 + iv_3$으로 쓰면 $(2, 1)$ 성분은 $-(v_2 - iv_3)$이다. 이것이 $\widehat{v}$이다. 거꾸로 $\widehat{v}$는 [[quaternion|사원수]]의 (1)과 (5)에 의해 대각합이 $0$이고 켤레전치가 $-\widehat{v}$이다.
:::

## 예시와 반례

:::example[3 × 3 반대칭행렬이 정하는 속도]
$a = (1, 2, 3)$이면 $K_a$는 모든 $x$에서 $K_ax = a \times x$인 행렬이고 $\mathfrak{so}(3)$의 원소입니다. $x = (1, 0, 0)$에서의 속도는 $a \times x = (0, 3, -2)$이고, $x$와의 내적은 $0$입니다. 축 위의 점 $a$에서는 속도가 $a \times a = 0$이어서 움직이지 않습니다.
:::

:::example[대각합이 0인 행렬의 지수]
$X = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$은 $\mathfrak{sl}_2(\mathbb{R})$의 원소이고, $\exp(tX)$는 대각성분이 $\exp(t)$, $\exp(-t)$인 대각행렬입니다. 한쪽으로 늘린 만큼 다른 쪽으로 줄이므로 넓이가 그대로입니다. $X$는 반대칭이 아니므로 $\mathfrak{so}(2)$에는 들지 않고, $t \ne 0$이면 $\exp(tX)$는 회전이 아닙니다.
:::

:::counterexample[행렬식 조건을 한 시각에서만 보기]
$X = (2\pi i)$는 $\det \exp(X) = \exp(2\pi i) = 1$을 만족하지만 $\operatorname{tr} X = 2\pi i \ne 0$입니다. $\exp(\tfrac{1}{2}X) = (-1)$이므로 $X$는 $\operatorname{Lie}(SL_1(\mathbb{C}))$에 들지 않습니다. (2)의 증명이 $t$ 하나가 아니라 모든 $t$를 쓴 까닭입니다. $F = \mathbb{R}$이면 실수의 지수함수가 단사이므로 $t = 1$에서만 보아도 $\operatorname{tr} X = 0$을 얻습니다.
:::

:::counterexample[복소 행렬에서 전치만 쓴 조건]
$X = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}$는 복소 행렬로서 $X^T = -X$이지만 $X^* = X$이므로 $\mathfrak{u}(2)$에 들지 않습니다. $\mathfrak{u}(n)$의 조건은 켤레전치로 쓴 것입니다. 실행렬 $A$에서는 $\iota(A)^* = \iota(A^T)$여서 두 조건이 같아집니다.
:::

## 확인 질문

:::check[$\operatorname{O}(n)$이 $\operatorname{SO}(n)$보다 큰데 리 대수가 같은 까닭은 무엇인가?]
리 대수는 단위행렬을 지나는 움직임만 봅니다. $\operatorname{O}(n)$의 원소 가운데 행렬식이 $-1$인 것은 단위행렬에서 연속으로 움직여 갈 수 없습니다. 행렬식이 $1$에서 $-1$로 건너뛰어야 하기 때문입니다. 증명에서는 $X^T = -X$이면 대각합이 저절로 $0$이 되어 $\det \exp(tX) = 1$이라는 것으로 나타납니다.
:::

:::check[$\dim \mathfrak{so}(4)$와 $\dim \mathfrak{su}(2)$는 얼마인가?]
$\dim \mathfrak{so}(4) = \frac{1}{2} \cdot 4 \cdot 3 = 6$이고 $\dim \mathfrak{su}(2) = 2^2 - 1 = 3$입니다. $\mathfrak{su}(2)$의 기저로 (7)의 (iv)의 $\mathbf{i}, \mathbf{j}, \mathbf{k}$를 잡을 수 있습니다.
:::
