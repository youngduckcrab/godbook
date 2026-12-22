---
title: 행렬 공간의 노름과 거리
title_en: The Norm and the Metric on Spaces of Matrices
aliases: [프로베니우스 노름, 행렬의 노름, 행렬 공간의 거리, Frobenius norm, metric on matrices]
kind: definition
field: linear-algebra
msc: ["15A60", "54E35"]
level: undergrad
summary: 실수나 복소수를 성분으로 갖는 행렬의 노름을 성분의 절댓값의 제곱의 합의 제곱근으로 정하고, 두 행렬의 거리를 차의 노름으로 정한다. 곱의 노름은 노름의 곱 이하이고, 행렬값 함수는 성분마다 연속일 때 연속이며, 덧셈, 곱, 전치, 행렬식, 역행렬은 연속이다. 성분을 늘어놓으면 유클리드 공간과 같은 거리가 되므로 닫혀 있고 유계인 행렬의 집합은 콤팩트이고, 실수 위의 부분공간은 모두 닫혀 있다.
requires: [matrix-over-a-ring, matrix-product-over-a-ring, conjugate-transpose, determinant-over-a-commutative-ring, trace-over-a-field, invertible-matrix-over-a-domain, absolute-value, modulus-of-complex-number, metric-space-examples, complex-plane-as-metric-space, finite-sums-in-a-ring, bound-for-matrix-times-vector, euclidean-metric-on-rn, metric-space, vector-space, inner-product-space, norm-in-inner-product-space, matrix-exponential, matrix-valued-functions, limit-of-matrix-sequence, product-topology, homeomorphism, compact-space, complete-metric-space, rearranging-finite-sums-in-a-ring, finite-sum-of-vectors, linearity-and-order-of-finite-sums, division-theorem, complex-field, triangle-inequality-for-norm, complex-triangle-inequality, inner-product-examples, continuity-in-metric-spaces, cauchy-schwarz-inequality, composition-of-continuous-maps, interior-and-closure, topological-space, continuity-criteria, continuous-function, continuity-agrees-with-analysis, convergence-in-metric-spaces, continuous-map, max-metric-and-product-topology, continuity-of-complex-operations, maps-into-a-product, determinant-over-a-field, open-set-in-metric-space, subspace-and-continuity, heine-borel-in-rn, compact-metric-closed-and-bounded, convergence-and-completeness-of-rn, closed-subset-of-complete-space, subspace, orthogonal-complement, continuity-of-maps-into-rn, closed-set]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 1절 Definition of a Matrix Lie Group, Definition 2.1 과 그 절의 topological structure 문단, p.9; 2.2 The special linear groups, p.10; 3장 1절 The Matrix Exponential, 노름의 정의와 식 (3.2), (3.3), p.27; Proposition 3.2, p.28; 2장 7절 Lie Groups, Theorem 2.15 뒤의 설명, p.21"
    checked: original
    note: "출처는 행렬열의 수렴을 성분마다의 수렴으로 정의하고(Definition 2.1), 행렬 공간의 위상은 n × n 복소 행렬의 공간을 성분이 n² 개인 복소수의 공간으로 보아 준다(p.9). 이 항목은 거리로 정의하고 (3)의 (iv)에서 같은 수렴임을 보인다. 출처 3장의 행렬의 노름(p.27)은 ‖Ax‖/‖x‖ 의 상한으로 정한 것이라 이 항목의 노름과 다른 수이다. (2)의 (i)과 (1)의 (ii)의 삼각부등식에 해당하는 부등식을 출처는 그 노름에 대해 (3.2), (3.3)으로 적는다. 출처 p.27 은 행렬열 A_m 이 A 로 수렴하는 것과 ‖A_m − A‖ 가 0 으로 가는 것이 같다고 적는다. 출처는 행렬식이 연속이라는 것을 p.10 에서 쓴다. p.21 은 GL(n; ℝ) 이 행렬 공간의 열린집합이고, 곱이 성분의 다항식이며, 크라메르 공식에 의해 A⁻¹ 이 A 의 성분의 매끄러운 함수라고 적는다. (4)의 (ii)–(iv)에 있는 것이고, 이 항목은 역행렬의 연속을 노름의 어림으로 보인다. Proposition 3.2(p.28)는 코시 수열인 행렬열이 수렴한다는 것이고, 이 항목의 (5)의 (iii)이 그것을 포함한다."
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups, 첫 문단의 노름의 식, p.3"
    checked: original
    note: "출처는 d × d 실행렬의 노름을 성분의 제곱의 합의 제곱근으로 정하고 행렬 사이의 거리를 이 노름으로 잰다. F = ℝ, m = n 일 때 이 항목의 정의와 같다. 같은 쪽에서 (2)의 (ii)의 부등식 ‖Aⁿ‖ ≤ ‖A‖ⁿ 을 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $m$, $n$, $r$은 자연수이다. $M_{m \times n}(F)$, 성분 $a_{j,k}$, 덧셈과 스칼라배, 영행렬 $O$, 단위행렬 $I_n$, 복소수로 옮긴 행렬 $\iota(A)$, 켤레 행렬 $\overline{A}$, 실수부 $\operatorname{Re} A$와 허수부 $\operatorname{Im} A$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 대각합 $\operatorname{tr}$은 [[trace-over-a-field|체 위의 대각합]], 가역행렬의 군 $GL_n(F)$와 역행렬은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다. $x \in F$의 $|x|$는 $F = \mathbb{R}$이면 [[absolute-value|실수의 절댓값]], $F = \mathbb{C}$이면 [[modulus-of-complex-number|복소수의 절댓값]]이고, 실수 $t$와 $A \in M_{m \times n}(\mathbb{C})$에 대하여 $tA$는 $\iota(t)A$이다. $F$에는 보통의 거리, 곧 $|x - y|$를 준다($\mathbb{R}$은 [[metric-space-examples]]의 (1), $\mathbb{C}$는 [[complex-plane-as-metric-space|복소평면의 거리]]). 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

**노름과 거리.** $A \in M_{m \times n}(F)$의 **노름**(norm)을
$$
\lVert A \rVert_F = \sqrt{\sum_{j=1}^{m} \sum_{k=1}^{n} |a_{j,k}|^2}
$$
로 정한다. 근호 안의 수는 $0$ 이상인 실수이다. $A, B \in M_{m \times n}(F)$의 **거리**를 $d(A, B) = \lVert A - B \rVert_F$로 정한다. 아래첨자 $F$는 프로베니우스(Frobenius)의 첫 글자이고 체 $F$를 가리키지 않는다. $F = \mathbb{R}$이면 $\lVert A \rVert_F$는 [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 프로베니우스 노름과 같다. 아래 (1)에 의해 $d$는 $M_{m \times n}(F)$ 위의 거리이고, 따로 밝히지 않으면 $M_{m \times n}(F)$에는 이 거리와 그 거리위상을, 그 부분집합에는 부분공간 위상을 준다.

**성분을 늘어놓기.** $N = mn$이라 하자. $A \in M_{m \times n}(\mathbb{R})$에 대하여 $\operatorname{vec} A$는 모든 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$에서 $(k - 1)m + j$에서의 값이 $a_{j,k}$인 $\mathbb{R}^{N}$의 원소이다. $A \in M_{m \times n}(\mathbb{C})$에 대하여 $\operatorname{vec} A$는 $(k - 1)m + j$에서의 값이 $\operatorname{Re} a_{j,k}$이고 $N + (k - 1)m + j$에서의 값이 $\operatorname{Im} a_{j,k}$인 $\mathbb{R}^{2N}$의 원소이다. $\mathbb{R}^N$과 $\mathbb{R}^{2N}$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다.

다음이 성립한다. 아래에서 $A, B \in M_{m \times n}(F)$, $C \in M_{n \times r}(F)$, $\alpha \in F$이다.

1. (노름의 성질)
   - (i) $0 \le \lVert A \rVert_F$이고, $\lVert A \rVert_F = 0$인 것은 정확히 $A = O$일 때이다.
   - (ii) $\lVert \alpha A \rVert_F = |\alpha| \lVert A \rVert_F$, $\lVert A + B \rVert_F \le \lVert A \rVert_F + \lVert B \rVert_F$, $\bigl|\lVert A \rVert_F - \lVert B \rVert_F\bigr| \le \lVert A - B \rVert_F$이다. 따라서 $(M_{m \times n}(F), d)$는 [[metric-space|거리공간]]이다.
   - (iii) $\lVert A^T \rVert_F = \lVert A \rVert_F$이고 $\lVert I_n \rVert_F = \sqrt{n}$이다. $F = \mathbb{C}$이면 $\lVert A^* \rVert_F = \lVert \overline{A} \rVert_F = \lVert A \rVert_F$이다. $A$가 실행렬이면 $\lVert \iota(A) \rVert_F = \lVert A \rVert_F$이다.
   - (iv) (실내적) $M_{m \times n}(F)$를 덧셈과 실수 $t$의 스칼라배 $tA$로 [[vector-space|벡터공간]]으로 보면, $(A, B)$에서의 값이 $F = \mathbb{R}$일 때 $\operatorname{tr}(B^T A)$, $F = \mathbb{C}$일 때 $\operatorname{Re} \operatorname{tr}(B^* A)$인 함수는 그 위의 [[inner-product-space|내적]]이고, 그 내적의 [[norm-in-inner-product-space|노름]]은 $\lVert A \rVert_F$이다.
2. (곱의 노름)
   - (i) $\lVert AC \rVert_F \le \lVert A \rVert_F \lVert C \rVert_F$이다.
   - (ii) $m = n$이고 $p$가 자연수이면 $\lVert A^p \rVert_F \le \lVert A \rVert_F^p$이다. 거듭제곱 $A^p$는 [[matrix-exponential|행렬 지수]] 항목의 것이다.
3. (성분과 연속)
   - (i) 모든 $j$, $k$에서 $|a_{j,k}| \le \lVert A \rVert_F \le \sum_{j=1}^{m} \sum_{k=1}^{n} |a_{j,k}|$이다.
   - (ii) $X$가 위상공간이고 $\Phi : X \to M_{m \times n}(F)$가 함수이며 $p \in X$라 하자. $j$, $k$마다 $x$에서의 값이 $\Phi(x)_{j,k}$인 함수 $\Phi_{j,k} : X \to F$를 $\Phi$의 $(j, k)$ 성분 함수라 한다. $\Phi$가 $p$에서 연속인 것은 정확히 모든 성분 함수가 $p$에서 연속일 때이다. 따라서 $\Phi$가 연속인 것은 정확히 모든 성분 함수가 연속일 때이다.
   - (iii) $X$가 구간이고 $F = \mathbb{R}$이면 $\Phi$가 $p$에서 연속이라는 말은 [[matrix-valued-functions|행렬값 함수]]의 뜻과 같다.
   - (iv) $(A_i)$가 $M_{m \times n}(F)$의 수열이면, $(A_i)$가 $A$로 수렴하는 것은 정확히 모든 $j$, $k$에서 $i$번째 항이 $(A_i)_{j,k}$인 $F$의 수열이 $a_{j,k}$로 수렴할 때이다. $F = \mathbb{R}$이면 이것은 [[limit-of-matrix-sequence|행렬열의 극한]]의 뜻의 수렴과 같다.
4. (연산의 연속)
   - (i) $X$가 위상공간이고 $\Phi, \Psi : X \to M_{m \times n}(F)$, $\Theta : X \to M_{n \times r}(F)$, $u : X \to F$가 연속이면, $x$에서의 값이 $\Phi(x) + \Psi(x)$, $u(x)\Phi(x)$, $\Phi(x)\Theta(x)$, $\Phi(x)^T$인 함수는 연속이다. $F = \mathbb{C}$이면 값이 $\overline{\Phi(x)}$, $\Phi(x)^*$, $\operatorname{Re} \Phi(x)$, $\operatorname{Im} \Phi(x)$인 함수도, $F = \mathbb{R}$이면 값이 $\iota(\Phi(x))$인 함수도 연속이다. $m = n$이면 값이 $\operatorname{tr} \Phi(x)$, $\det \Phi(x)$인 함수 $X \to F$는 연속이다.
   - (ii) $M_{m \times n}(F) \times M_{n \times r}(F)$에 [[product-topology|곱위상]]을 주면 $(A, C)$에서의 값이 $AC$인 함수는 연속이다.
   - (iii) $GL_n(F)$는 $M_{n \times n}(F)$에서 열린집합이다.
   - (iv) (역행렬의 어림) $A, B \in GL_n(F)$이고 $\lVert B - A \rVert_F \le \bigl(2 \lVert A^{-1} \rVert_F\bigr)^{-1}$이면 $\lVert B^{-1} \rVert_F \le 2 \lVert A^{-1} \rVert_F$이고
     $$
     \begin{aligned}
     &\lVert B^{-1} - A^{-1} \rVert_F \\
     &\quad \le 2 \lVert A^{-1} \rVert_F^2 \lVert B - A \rVert_F
     \end{aligned}
     $$
     이다. $A$에서의 값이 $A^{-1}$인 함수 $GL_n(F) \to GL_n(F)$는 연속이다.
5. (유클리드 공간으로 옮기기) $F = \mathbb{R}$이면 $N' = mn$, $F = \mathbb{C}$이면 $N' = 2mn$이라 하자.
   - (i) $\operatorname{vec} : M_{m \times n}(F) \to \mathbb{R}^{N'}$은 전단사이고, 모든 $A$, $B$와 실수 $t$에서 $\operatorname{vec}(A + B) = \operatorname{vec} A + \operatorname{vec} B$, $\operatorname{vec}(tA) = t \operatorname{vec} A$, $\lVert \operatorname{vec} A \rVert = \lVert A \rVert_F$이다. 따라서 $\operatorname{vec}$는 거리를 보존하고 [[homeomorphism|위상동형사상]]이다.
   - (ii) $K \subseteq M_{m \times n}(F)$가 [[compact-space|콤팩트 부분집합]]인 것은 정확히, $K$가 $M_{m \times n}(F)$에서 닫힌집합이고 모든 $A \in K$에서 $\lVert A \rVert_F \le L$인 실수 $L$이 있을 때이다.
   - (iii) $M_{m \times n}(F)$는 [[complete-metric-space|완비]]이다. 따라서 $M_{m \times n}(F)$의 닫힌집합은 모두 완비이고, 특히 $A \in M_{m \times n}(F)$이고 $0 < s$인 실수 $s$에 대하여 닫힌 공 $\{B \in M_{m \times n}(F) : \lVert B - A \rVert_F \le s\}$는 완비이다.
6. (부분공간은 닫혀 있다) $E \subseteq M_{m \times n}(F)$가 $O \in E$이고 모든 $A, B \in E$와 실수 $t$에서 $A + B \in E$, $tA \in E$이면 $E$는 $M_{m \times n}(F)$에서 닫힌집합이다. 이런 $E$를 $M_{m \times n}(F)$의 **$\mathbb{R}$ 위의 부분공간**이라 한다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $m$, $n$, $r$ be natural numbers. The set $M_{m \times n}(F)$, entries $a_{j,k}$, addition and scalar multiplication, the zero matrix $O$, the identity matrix $I_n$, the transferred matrix $\iota(A)$, the conjugate matrix $\overline{A}$, and the real and imaginary parts $\operatorname{Re} A$, $\operatorname{Im} A$ are those of matrices over a ring; products and transposes $A^T$, the conjugate transpose $A^*$, the determinant $\det$, the trace $\operatorname{tr}$, and the group $GL_n(F)$ of invertible matrices with its inverses are those of the corresponding entries. For $x \in F$, $|x|$ is the absolute value of a real number if $F = \mathbb{R}$ and the modulus of a complex number if $F = \mathbb{C}$; for a real number $t$ and $A \in M_{m \times n}(\mathbb{C})$, $tA$ means $\iota(t)A$. $F$ carries its usual metric $|x - y|$. The symbol $\sum$ is that of finite sums in a ring.

**Norm and metric.** The **norm** of $A \in M_{m \times n}(F)$ is
$$
\lVert A \rVert_F = \sqrt{\sum_{j=1}^{m} \sum_{k=1}^{n} |a_{j,k}|^2}.
$$
The number under the root is a nonnegative real number. The **distance** between $A, B \in M_{m \times n}(F)$ is $d(A, B) = \lVert A - B \rVert_F$. The subscript $F$ is the first letter of Frobenius and does not refer to the field $F$. If $F = \mathbb{R}$, then $\lVert A \rVert_F$ equals the Frobenius norm of the entry on bounds for a matrix times a vector. By (1) below $d$ is a metric on $M_{m \times n}(F)$, and unless stated otherwise $M_{m \times n}(F)$ carries this metric and its metric topology, and its subsets carry the subspace topology.

**Listing the entries.** Let $N = mn$. For $A \in M_{m \times n}(\mathbb{R})$, $\operatorname{vec} A$ is the element of $\mathbb{R}^{N}$ whose value at $(k - 1)m + j$ is $a_{j,k}$ for all $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$. For $A \in M_{m \times n}(\mathbb{C})$, $\operatorname{vec} A$ is the element of $\mathbb{R}^{2N}$ whose value at $(k - 1)m + j$ is $\operatorname{Re} a_{j,k}$ and whose value at $N + (k - 1)m + j$ is $\operatorname{Im} a_{j,k}$. $\mathbb{R}^N$ and $\mathbb{R}^{2N}$ carry the euclidean metric.

The following hold, where $A, B \in M_{m \times n}(F)$, $C \in M_{n \times r}(F)$ and $\alpha \in F$.

1. (Properties of the norm)
   - (i) $0 \le \lVert A \rVert_F$, and $\lVert A \rVert_F = 0$ exactly when $A = O$.
   - (ii) $\lVert \alpha A \rVert_F = |\alpha| \lVert A \rVert_F$, $\lVert A + B \rVert_F \le \lVert A \rVert_F + \lVert B \rVert_F$ and $\bigl|\lVert A \rVert_F - \lVert B \rVert_F\bigr| \le \lVert A - B \rVert_F$. Hence $(M_{m \times n}(F), d)$ is a metric space.
   - (iii) $\lVert A^T \rVert_F = \lVert A \rVert_F$ and $\lVert I_n \rVert_F = \sqrt{n}$. If $F = \mathbb{C}$, then $\lVert A^* \rVert_F = \lVert \overline{A} \rVert_F = \lVert A \rVert_F$. If $A$ is a real matrix, then $\lVert \iota(A) \rVert_F = \lVert A \rVert_F$.
   - (iv) (Real inner product) Regard $M_{m \times n}(F)$ as a vector space with its addition and the scalar multiplication $tA$ by real numbers $t$. The function whose value at $(A, B)$ is $\operatorname{tr}(B^T A)$ if $F = \mathbb{R}$ and $\operatorname{Re} \operatorname{tr}(B^* A)$ if $F = \mathbb{C}$ is an inner product on it, and the norm of this inner product is $\lVert A \rVert_F$.
2. (Norm of a product)
   - (i) $\lVert AC \rVert_F \le \lVert A \rVert_F \lVert C \rVert_F$.
   - (ii) If $m = n$ and $p$ is a natural number, then $\lVert A^p \rVert_F \le \lVert A \rVert_F^p$. The power $A^p$ is that of the matrix exponential entry.
3. (Entries and continuity)
   - (i) $|a_{j,k}| \le \lVert A \rVert_F \le \sum_{j=1}^{m} \sum_{k=1}^{n} |a_{j,k}|$ for all $j$, $k$.
   - (ii) Let $X$ be a topological space, $\Phi : X \to M_{m \times n}(F)$ a function and $p \in X$. For each $j$, $k$ the function $\Phi_{j,k} : X \to F$ whose value at $x$ is $\Phi(x)_{j,k}$ is called the $(j, k)$ entry function of $\Phi$. Then $\Phi$ is continuous at $p$ exactly when all entry functions are continuous at $p$. Hence $\Phi$ is continuous exactly when all entry functions are continuous.
   - (iii) If $X$ is an interval and $F = \mathbb{R}$, then "$\Phi$ is continuous at $p$" has the same meaning as for matrix-valued functions.
   - (iv) If $(A_i)$ is a sequence in $M_{m \times n}(F)$, then $(A_i)$ converges to $A$ exactly when, for all $j$, $k$, the sequence in $F$ with $i$-th term $(A_i)_{j,k}$ converges to $a_{j,k}$. If $F = \mathbb{R}$, this is the same as convergence in the sense of limits of matrix sequences.
4. (Continuity of the operations)
   - (i) If $X$ is a topological space and $\Phi, \Psi : X \to M_{m \times n}(F)$, $\Theta : X \to M_{n \times r}(F)$, $u : X \to F$ are continuous, then the functions with values $\Phi(x) + \Psi(x)$, $u(x)\Phi(x)$, $\Phi(x)\Theta(x)$, $\Phi(x)^T$ at $x$ are continuous. If $F = \mathbb{C}$, so are those with values $\overline{\Phi(x)}$, $\Phi(x)^*$, $\operatorname{Re} \Phi(x)$, $\operatorname{Im} \Phi(x)$; if $F = \mathbb{R}$, so is the one with value $\iota(\Phi(x))$. If $m = n$, the functions $X \to F$ with values $\operatorname{tr} \Phi(x)$ and $\det \Phi(x)$ are continuous.
   - (ii) If $M_{m \times n}(F) \times M_{n \times r}(F)$ carries the product topology, the function whose value at $(A, C)$ is $AC$ is continuous.
   - (iii) $GL_n(F)$ is an open set in $M_{n \times n}(F)$.
   - (iv) (Estimate for inverses) If $A, B \in GL_n(F)$ and $\lVert B - A \rVert_F \le \bigl(2 \lVert A^{-1} \rVert_F\bigr)^{-1}$, then $\lVert B^{-1} \rVert_F \le 2 \lVert A^{-1} \rVert_F$ and
     $$
     \begin{aligned}
     &\lVert B^{-1} - A^{-1} \rVert_F \\
     &\quad \le 2 \lVert A^{-1} \rVert_F^2 \lVert B - A \rVert_F.
     \end{aligned}
     $$
     The function $GL_n(F) \to GL_n(F)$ whose value at $A$ is $A^{-1}$ is continuous.
5. (Transfer to euclidean space) Let $N' = mn$ if $F = \mathbb{R}$ and $N' = 2mn$ if $F = \mathbb{C}$.
   - (i) $\operatorname{vec} : M_{m \times n}(F) \to \mathbb{R}^{N'}$ is a bijection, and $\operatorname{vec}(A + B) = \operatorname{vec} A + \operatorname{vec} B$, $\operatorname{vec}(tA) = t \operatorname{vec} A$, $\lVert \operatorname{vec} A \rVert = \lVert A \rVert_F$ for all $A$, $B$ and all real $t$. Hence $\operatorname{vec}$ preserves distances and is a homeomorphism.
   - (ii) $K \subseteq M_{m \times n}(F)$ is a compact subset exactly when $K$ is closed in $M_{m \times n}(F)$ and there is a real number $L$ with $\lVert A \rVert_F \le L$ for all $A \in K$.
   - (iii) $M_{m \times n}(F)$ is complete. Hence every closed subset of $M_{m \times n}(F)$ is complete; in particular, for $A \in M_{m \times n}(F)$ and a real number $s$ with $0 < s$, the closed ball $\{B \in M_{m \times n}(F) : \lVert B - A \rVert_F \le s\}$ is complete.
6. (Subspaces are closed) If $E \subseteq M_{m \times n}(F)$ satisfies $O \in E$ and $A + B \in E$, $tA \in E$ for all $A, B \in E$ and all real $t$, then $E$ is closed in $M_{m \times n}(F)$. Such an $E$ is called a **subspace of $M_{m \times n}(F)$ over $\mathbb{R}$**.
:::

## 직관

행렬은 수를 직사각형으로 늘어놓은 것입니다. 그 수들을 한 줄로 다시 늘어놓으면 유클리드 공간의 점이 되고, 그 점들 사이의 거리를 그대로 행렬 사이의 거리로 쓰자는 것이 이 정의입니다. (5)의 $\operatorname{vec}$가 "한 줄로 늘어놓기"이고, 거리를 바꾸지 않으므로 유클리드 공간에서 아는 것(하이네–보렐 정리, 완비성)이 행렬의 집합으로 옮겨 옵니다. 책꽂이의 책을 순서만 바꿔 꽂아도 책은 그대로인 것과 같습니다.

늘어놓기만 해서는 나오지 않는 것이 곱입니다. (2)의 $\lVert AC \rVert_F \le \lVert A \rVert_F \lVert C \rVert_F$는 곱을 할 때 크기가 얼마나 커질 수 있는지를 알려 주고, 이 강의의 어림은 대부분 이 부등식에서 출발합니다. 등호가 아니라 부등호라는 데 주의합니다. $C = A^{-1}$이면 왼쪽은 $\lVert I_n \rVert_F = \sqrt{n}$이므로 $\lVert A \rVert_F \lVert A^{-1} \rVert_F \ge \sqrt{n}$이 됩니다.

(4)의 (iv)는 역행렬도 행렬을 조금 바꾸면 조금만 바뀐다는 뜻입니다. 다만 얼마나 바뀌는지는 $\lVert A^{-1} \rVert_F$에 달려 있습니다. $1 \times 1$ 행렬에서 이것은 함수 $1/a$의 어림이고, $a$가 $0$에 가까울수록 값이 급하게 변합니다.

## 성질의 증명

:::proof
"합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "행렬의 ($n$)"은 [[matrix-over-a-ring|환 위의 행렬]], "곱의 ($n$)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], "가역의 ($n$)"은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 번호이다. 이중 합의 순서 바꾸기는 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (4)이다. 실수의 유한 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 (10)에 의해 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 것과 같고, $\mathbb{R}^{N}$의 노름은 [[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해 성분의 제곱의 합의 제곱근이다. $0$ 이상인 실수의 합이 $0$ 이상이고, 항마다 $\le$이면 합도 $\le$이라는 것, 합의 절댓값이 절댓값의 합 이하라는 것은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6), (3), (5)이다. $|x|^2$은 $F = \mathbb{C}$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $(\operatorname{Re} x)^2 + (\operatorname{Im} x)^2$이다.

**(가) 노름의 식.** $F = \mathbb{R}$이면 근호 안은 행마다 먼저 더한 성분의 제곱의 합이고, 이것은 [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 (1)에 의해 그 항목의 $\lVert A \rVert_F^2$과 같다. 따라서 두 노름은 같다.

**(나) (5)의 (i)의 증명.** $\{1, \dots, m\} \times \{1, \dots, n\}$의 원소 $(j, k)$를 $(k - 1)m + j$로 보내는 함수를 $h$라 하자. $1 \le (k-1)m + j \le (n - 1)m + m = mn$이므로 $h$의 값은 $\{1, \dots, N\}$에 든다. 거꾸로 $i \in \{1, \dots, N\}$이면 [[division-theorem|나눗셈 정리]]에 의해 $i - 1 = qm + s$, $0 \le s < m$인 정수 $q$, $s$가 정확히 하나씩 있고, $0 \le i - 1 < nm$이므로 $0 \le q \le n - 1$이다. 따라서 $h(j, k) = i$인 $(j, k)$는 $(s + 1, q + 1)$ 하나뿐이고 $h$는 전단사이다. 그러므로 위의 규칙은 $\operatorname{vec} A$의 모든 값을 빠짐없이, 한 번씩 정한다($F = \mathbb{C}$이면 $\{1, \dots, N\}$과 $\{N + 1, \dots, 2N\}$에서 한 번씩이다). 또 $\mathbb{R}^{N'}$의 원소 $v$마다 $\operatorname{vec} A = v$인 $A$는 값을 거꾸로 읽은 행렬 하나뿐이므로 $\operatorname{vec}$는 전단사이다. 성분마다 더하고 실수를 곱하므로 $\operatorname{vec}(A + B) = \operatorname{vec} A + \operatorname{vec} B$이고 $\operatorname{vec}(tA) = t\operatorname{vec} A$이다($F = \mathbb{C}$이면 $\operatorname{Re}(\iota(t)z) = t\operatorname{Re} z$, $\operatorname{Im}(\iota(t)z) = t\operatorname{Im} z$이다. [[complex-field]]의 (2)의 (ii)).

노름: 실수 $w_1, \dots, w_N$에 대하여
$$
\sum_{i=1}^{nm} w_i = \sum_{k=1}^{n} \sum_{j=1}^{m} w_{(k-1)m + j}
$$
이다. $n = 1$이면 두 쪽이 같은 합이고, $n$에서 성립하면 합의 (4), (5)에 의해 $\sum_{i=1}^{(n+1)m} w_i = \sum_{i=1}^{nm} w_i + \sum_{j=1}^{m} w_{nm + j}$이므로 $n + 1$에서도 성립한다. $F = \mathbb{R}$이면 $w_i$를 $\operatorname{vec} A$의 $i$에서의 값의 제곱으로 두고 이중 합의 순서를 바꾸면 $\lVert \operatorname{vec} A \rVert^2 = \sum_{j=1}^{m} \sum_{k=1}^{n} a_{j,k}^2 = \lVert A \rVert_F^2$이다. $F = \mathbb{C}$이면 $\{1, \dots, N\}$의 합과 $\{N + 1, \dots, 2N\}$의 합으로 쪼개어(합의 (4), (5)) 각각에 이것을 쓰면
$$
\begin{aligned}
&\lVert \operatorname{vec} A \rVert^2 \\
&= \sum_{j=1}^{m} \sum_{k=1}^{n} (\operatorname{Re} a_{j,k})^2 \\
&\quad + \sum_{j=1}^{m} \sum_{k=1}^{n} (\operatorname{Im} a_{j,k})^2 \\
&= \sum_{j=1}^{m} \sum_{k=1}^{n} |a_{j,k}|^2 = \lVert A \rVert_F^2
\end{aligned}
$$
이다. 두 수가 $0$ 이상이므로 $\lVert \operatorname{vec} A \rVert = \lVert A \rVert_F$이다. 마지막 문장은 (1)의 뒤에서 보인다.

**(1)의 증명.** (i) $0 \le \lVert A \rVert_F$는 제곱근의 정의이다. $\lVert A \rVert_F = \lVert \operatorname{vec} A \rVert = 0$인 것은 [[norm-in-inner-product-space|노름]]의 (1)에 의해 정확히 $\operatorname{vec} A$가 영벡터일 때이고, 이것은 모든 성분이 $0$이라는 것이다.

(ii) $|\alpha a_{j,k}|^2 = |\alpha|^2 |a_{j,k}|^2$이므로(복소수는 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)) $\lVert \alpha A \rVert_F^2 = |\alpha|^2 \lVert A \rVert_F^2$이고, $0$ 이상인 두 수의 제곱이 같으므로 첫 등식이 성립한다. (나)의 등식들과 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1), (4)에 의해
$$
\begin{aligned}
\lVert A + B \rVert_F &= \lVert \operatorname{vec} A + \operatorname{vec} B \rVert \\
&\le \lVert A \rVert_F + \lVert B \rVert_F
\end{aligned}
$$
이고, $\operatorname{vec}(A - B) = \operatorname{vec} A - \operatorname{vec} B$이므로 $\bigl|\lVert A \rVert_F - \lVert B \rVert_F\bigr| \le \lVert A - B \rVert_F$이다. 또 $d(A, B) = \lVert \operatorname{vec} A - \operatorname{vec} B \rVert$는 $\operatorname{vec} A$와 $\operatorname{vec} B$ 사이의 유클리드 거리이다. $\operatorname{vec}$가 단사이므로 $d(A, B) = 0$인 것은 정확히 $A = B$일 때이고, $\mathbb{R}^{N'}$이 거리공간이므로([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (1)) 대칭성과 삼각부등식도 옮겨 온다. 따라서 $d$는 거리이다.

(iii) $A^T$의 $(k, j)$ 성분은 $a_{j,k}$이므로 이중 합의 순서를 바꾸면 $\lVert A^T \rVert_F^2 = \lVert A \rVert_F^2$이다. $|\overline{z}| = |z|$이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (2)) $\lVert \overline{A} \rVert_F = \lVert A \rVert_F$이고, $A^* = (\overline{A})^T$이므로 $\lVert A^* \rVert_F = \lVert A \rVert_F$이다. 같은 항목의 (5)에 의해 $|\iota(x)| = |x|$이므로 $\lVert \iota(A) \rVert_F = \lVert A \rVert_F$이다. $I_n$의 행마다 제곱의 합은 $1$이므로(합의 (6)의 (v)) $\lVert I_n \rVert_F^2 = n$이다.

(iv) 행렬의 (2)의 (i)에 의해 $M_{m \times n}(F)$는 덧셈으로 아벨군이고, $s(tA) = (st)A$, $(s + t)A = sA + tA$, $t(A + B) = tA + tB$, $1A = A$이다($F = \mathbb{C}$이면 $\iota$가 합과 곱을 보존하고 $\iota(1) = 1$이므로 실수 스칼라에서도 성립한다). 따라서 벡터공간이다. 곱의 정의에 의해 $F = \mathbb{R}$이면 $\operatorname{tr}(B^T A) = \sum_{k=1}^{n} \sum_{j=1}^{m} b_{j,k} a_{j,k}$이고, $F = \mathbb{C}$이면 $\operatorname{tr}(B^* A) = \sum_{k=1}^{n} \sum_{j=1}^{m} \overline{b_{j,k}}\, a_{j,k}$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해 $\operatorname{Re}(\overline{b}\,a) = (\operatorname{Re} a)(\operatorname{Re} b) + (\operatorname{Im} a)(\operatorname{Im} b)$이고, $\operatorname{Re}$는 합을 합으로 보내므로(합의 (7)), (나)의 합의 식에 의해 두 경우 모두 이 함수의 값은 $\mathbb{R}^{N'}$의 표준내적 $\langle \operatorname{vec} A, \operatorname{vec} B \rangle$이다. $\operatorname{vec}$가 선형인 전단사이므로 [[inner-product-examples|내적의 예]]의 (3)의 (i)에 의해 이것은 내적이고, 그 노름은 $\lVert \operatorname{vec} A \rVert = \lVert A \rVert_F$이다.

**(5)의 (i)의 마지막 문장.** $d(A, B) = \lVert \operatorname{vec} A - \operatorname{vec} B \rVert$이므로 $\operatorname{vec}$는 거리를 보존하고, 그 역함수도 거리를 보존한다. [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에서 $\delta = \varepsilon$으로 잡으면 둘 다 연속이므로 $\operatorname{vec}$는 위상동형사상이다.

**(2)의 증명.** (i) $j \in \{1, \dots, m\}$, $k \in \{1, \dots, r\}$이라 하자. 절댓값의 성질과 합의 절댓값의 부등식($F = \mathbb{C}$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)를 항의 개수에 대해 되풀이한 것)에 의해
$$
\begin{aligned}
|(AC)_{j,k}| &= \Bigl|\sum_{l=1}^{n} a_{j,l} c_{l,k}\Bigr| \\
&\le \sum_{l=1}^{n} |a_{j,l}| |c_{l,k}|
\end{aligned}
$$
이다. $l$에서의 값이 $|a_{j,l}|$인 벡터와 $|c_{l,k}|$인 벡터에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 쓰면, $\rho_j = \sum_{l=1}^{n} |a_{j,l}|^2$, $\sigma_k = \sum_{l=1}^{n} |c_{l,k}|^2$에 대하여 $|(AC)_{j,k}|^2 \le \rho_j \sigma_k$이다. $j$와 $k$에 대해 더하고 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (6)과 (4)를 쓰면
$$
\begin{aligned}
&\lVert AC \rVert_F^2 \le \sum_{j=1}^{m} \sum_{k=1}^{r} \rho_j \sigma_k \\
&\quad = \Bigl(\sum_{j=1}^{m} \rho_j\Bigr) \Bigl(\sum_{k=1}^{r} \sigma_k\Bigr) \\
&\quad = \lVert A \rVert_F^2 \lVert C \rVert_F^2
\end{aligned}
$$
이다. $0$ 이상인 두 수의 제곱을 비교한 것이므로 (i)이 따른다.

(ii) $p = 1$이면 [[matrix-exponential|행렬 지수]]의 (1)의 (i)에 의해 $A^1 = A$이다. $p$에서 성립하면 $A^{p+1} = A^p A$와 (i)에 의해 $\lVert A^{p+1} \rVert_F \le \lVert A^p \rVert_F \lVert A \rVert_F \le \lVert A \rVert_F^{p+1}$이다.

**(3)의 증명.** (i) $|a_{j,k}|^2$은 $\lVert A \rVert_F^2$을 이루는 $0$ 이상인 항들 가운데 하나이므로 $|a_{j,k}|^2 \le \lVert A \rVert_F^2$이다. $s = \sum_{j=1}^{m} \sum_{k=1}^{n} |a_{j,k}|$라 하면 모든 $j$, $k$에서 $|a_{j,k}| \le s$이므로 $|a_{j,k}|^2 \le s|a_{j,k}|$이고, 더하면 $\lVert A \rVert_F^2 \le s \cdot s$이다.

(ii) $\Phi$가 $p$에서 연속이라 하자. $A$에서의 값이 $a_{j,k}$인 함수 $M_{m \times n}(F) \to F$는 (i)을 $A - B$에 쓰면 $|a_{j,k} - b_{j,k}| \le d(A, B)$이므로 연속이고, $\Phi_{j,k}$는 이것과 $\Phi$의 합성이므로 [[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (2)에 의해 $p$에서 연속이다. 거꾸로 모든 $\Phi_{j,k}$가 $p$에서 연속이라 하고, $V$가 $\Phi(p) \in V$인 열린집합이라 하자. $d(\Phi(p), B) < \varepsilon$인 모든 $B$가 $V$에 드는 실수 $\varepsilon > 0$이 있다. $\varepsilon' = \varepsilon / (mn)$으로 두고
$$
\begin{aligned}
W_{j,k} = \{&x \in X : \\
&|\Phi_{j,k}(x) - \Phi_{j,k}(p)| < \varepsilon'\}
\end{aligned}
$$
라 하자. $\Phi_{j,k}$가 $p$에서 연속이므로 $p \in U$이고 $U \subseteq W_{j,k}$인 열린집합 $U$가 있고, 따라서 $p$는 [[interior-and-closure|내부]] $\operatorname{Int} W_{j,k}$에 든다. 집합족 $\{\operatorname{Int} W_{j,k} : (j, k) \in \{1, \dots, m\} \times \{1, \dots, n\}\}$은 열린집합들의 유한한 집합족이므로 그 교집합 $U_0$은 열린집합이고([[topological-space]]의 (2)) $p \in U_0$이다. $x \in U_0$이면 모든 $j$, $k$에서 $|\Phi_{j,k}(x) - \Phi_{j,k}(p)| < \varepsilon'$이므로 (i)에 의해 $d(\Phi(p), \Phi(x)) < mn\,\varepsilon' = \varepsilon$이고 $\Phi(x) \in V$이다. 따라서 $\Phi$는 $p$에서 연속이다. 마지막 문장은 [[continuity-criteria|연속의 판정]]의 (2)이다.

(iii) [[matrix-valued-functions|행렬값 함수]]의 연속은 모든 성분 함수가 [[continuous-function|연속함수]]의 뜻으로 연속이라는 것이고, 구간에 보통 거리의 부분공간 위상을 줄 때 그 뜻은 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (2)에 의해 위상공간의 뜻과 같다. 이제 (ii)를 쓴다.

(iv) [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 (2)에 의해 $(A_i)$가 $A$로 수렴하는 것은 $\lVert A_i - A \rVert_F$가 $0$으로 수렴하는 것이다. 이때 (i)에 의해 $|(A_i)_{j,k} - a_{j,k}| \le \lVert A_i - A \rVert_F$도 $0$으로 수렴한다. 거꾸로 모든 $j$, $k$에서 성분의 수열이 수렴하면, 양수 $\varepsilon$에 대하여 $i \ge M_{j,k}$인 모든 $i$에서 $|(A_i)_{j,k} - a_{j,k}| < \varepsilon / (mn)$인 가장 작은 자연수를 $M_{j,k}$라 하고, 유한 개인 $M_{j,k}$ 모두보다 크거나 같은 자연수 $M = \sum_{j=1}^{m} \sum_{k=1}^{n} M_{j,k}$를 잡으면 $i \ge M$에서 (i)에 의해 $\lVert A_i - A \rVert_F < \varepsilon$이다. $F = \mathbb{R}$일 때 [[limit-of-matrix-sequence|행렬열의 극한]]의 수렴은 성분마다의 수렴으로 정의되고, 성분의 수렴은 [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 (3)에 의해 두 뜻이 같다.

**(4)의 증명.** (i) 먼저 다음을 쓴다. (다) $X$에서 $F$로의 상수함수는 연속이고, 연속인 함수 $X \to F$ 둘의 합과 곱은 연속이다. 따라서 연속인 함수 유한 개의 합도 항의 개수에 대한 귀납으로 연속이다. 상수함수는 [[continuous-map|위상공간 사이의 연속함수]]의 (2)이고, 합과 곱은 $F = \mathbb{R}$이면 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3), $F = \mathbb{C}$이면 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)이다.

$\Phi(x) + \Psi(x)$, $u(x)\Phi(x)$, $\Phi(x)\Theta(x)$의 $(j, k)$ 성분 함수는 $\Phi_{j,k} + \Psi_{j,k}$, $u\Phi_{j,k}$, $\sum_{l=1}^{n} \Phi_{j,l}\Theta_{l,k}$이므로 (ii)와 (다)에 의해 연속이고, 다시 (3)의 (ii)에 의해 세 함수가 연속이다. $\Phi(x)^T$의 성분 함수는 $\Phi$의 성분 함수의 자리를 바꾼 것이다. 켤레, $\operatorname{Re}$, $\operatorname{Im}$, $\iota$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)에 의해 연속이므로, 이것과 성분 함수의 합성을 성분으로 갖는 $\overline{\Phi(x)}$, $\operatorname{Re} \Phi(x)$, $\operatorname{Im} \Phi(x)$, $\iota(\Phi(x))$는 연속이고, $\Phi(x)^* = \overline{\Phi(x)}^T$도 연속이다. $\operatorname{tr} \Phi(x) = \sum_{k=1}^{n} \Phi_{k,k}(x)$는 (다)에 의해 연속이다.

행렬식은 $n$에 대한 귀납으로 보인다. $n = 1$이면 $\det \Phi(x) = \Phi_{1,1}(x)$이다. $n \ge 2$이고 $n - 1$에서 모든 연속인 함수 $X \to M_{(n-1) \times (n-1)}(F)$에 대해 성립한다고 하자. $j \in \{1, \dots, n\}$마다 $x$에서의 값이 소행렬 $\Phi(x)^{(j,1)}$인 함수의 성분 함수는 $\Phi$의 성분 함수 가운데 하나이므로 이 함수는 연속이고, 가정에 의해 $\det \Phi(x)^{(j,1)}$은 $x$에 연속이다. 첫째 열 전개([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (2))에 의해 $\det \Phi(x) = \sum_{j=1}^{n} (-1)^{j+1} \Phi_{j,1}(x) \det \Phi(x)^{(j,1)}$이므로 (다)에 의해 연속이다.

(ii) $X = M_{m \times n}(F) \times M_{n \times r}(F)$에서 두 사영은 연속이므로([[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)) (i)의 곱을 두 사영에 쓴다.

(iii) (i)을 $M_{n \times n}(F)$의 항등함수에 쓰면 $A$에서의 값이 $\det A$인 함수는 연속이다. [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)와 가역의 (7)에 의해 $GL_n(F)$는 이 함수에 의한 $F - \{0\}$의 역상이고, $\{0\}$은 $F$에서 닫혀 있으므로([[open-set-in-metric-space]]의 (5)) $GL_n(F)$는 열린집합이다.

(iv) $a = \lVert A^{-1} \rVert_F$라 하자. $AA^{-1} = I_n \ne O$이므로 $A^{-1} \ne O$이고 $0 < a$이다. 곱의 (4)에 의해
$$
\begin{aligned}
&B^{-1}(A - B)A^{-1} \\
&\quad = B^{-1}AA^{-1} - B^{-1}BA^{-1} \\
&\quad = B^{-1} - A^{-1}
\end{aligned}
$$
이다. (1)과 (2)에 의해 $\lVert B^{-1} \rVert_F \le a + \lVert B^{-1} \rVert_F \lVert B - A \rVert_F\, a \le a + \tfrac{1}{2}\lVert B^{-1} \rVert_F$이므로 $\lVert B^{-1} \rVert_F \le 2a$이고, 이것을 다시 넣으면 $\lVert B^{-1} - A^{-1} \rVert_F \le \lVert B^{-1} \rVert_F \lVert B - A \rVert_F\, a \le 2a^2 \lVert B - A \rVert_F$이다. 연속: $A \in GL_n(F)$와 $\varepsilon > 0$에 대하여 $\delta$를 $(2a)^{-1}$과 $\varepsilon(2a^2)^{-1}$ 가운데 작은 쪽으로 두면, $\lVert B - A \rVert_F < \delta$인 모든 $B \in GL_n(F)$에서 $\lVert B^{-1} - A^{-1} \rVert_F \le 2a^2 \lVert B - A \rVert_F < \varepsilon$이다.

**(5)의 (ii)의 증명.** $\operatorname{vec}$가 위상동형사상이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (5)에 의해 $K$와 $\operatorname{vec}(K)$는 위상동형이고, [[compact-space|열린 덮개와 콤팩트 공간]]의 (7)의 (ii)에 의해 $K$가 콤팩트 부분집합인 것은 정확히 $\operatorname{vec}(K)$가 $\mathbb{R}^{N'}$의 콤팩트 부분집합일 때이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 이것은 $\operatorname{vec}(K)$가 닫혀 있고 유계라는 것이다. [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $\operatorname{vec}(K)$가 닫힌집합인 것은 정확히 $K$가 닫힌집합일 때이다. $\lVert \operatorname{vec} A \rVert = \lVert A \rVert_F$이고, [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (1)의 (ii)에 의해 $\operatorname{vec}(K)$가 유계이면 $0$을 중심으로 하는 어떤 열린 공에 포함되므로, $\operatorname{vec}(K)$가 유계인 것은 정확히 모든 $A \in K$에서 $\lVert A \rVert_F \le L$인 실수 $L$이 있을 때이다($L$이 있으면 반지름을 $|L| + 1$로 잡는다).

**(5)의 (iii)의 증명.** $(A_i)$가 $M_{m \times n}(F)$의 코시 수열이면 $\operatorname{vec}$가 거리를 보존하므로 $(\operatorname{vec} A_i)$는 $\mathbb{R}^{N'}$의 코시 수열이고, [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (4)에 의해 어떤 $v$로 수렴한다. $\operatorname{vec} A = v$인 $A$에 대하여 $d(A_i, A) = \lVert \operatorname{vec} A_i - v \rVert$이므로 $(A_i)$는 $A$로 수렴한다. 나머지는 [[closed-subset-of-complete-space|완비 거리공간의 닫힌 부분집합]]의 (1)과 (3)의 (ii)이다.

**(6)의 증명.** $E' = \operatorname{vec}(E)$는 (나)에 의해 $\mathbb{R}^{N'}$의 [[subspace|부분공간]]이다. $\mathbb{R}^{N'}$은 유한차원이므로 [[orthogonal-complement|직교 여공간]]의 (4)와 (5)에 의해 $E'$은 유한차원이고 $E' = ((E')^\perp)^\perp$이다. 곧 $E'$은 $s \in (E')^\perp$마다 정한 집합 $H_s = \{x \in \mathbb{R}^{N'} : \langle x, s \rangle = 0\}$ 전체의 교집합이다. $x$에서의 값이 $\langle x, s \rangle$인 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속이고 $\{0\}$은 $\mathbb{R}$에서 닫혀 있으므로 $H_s$는 닫힌집합이며([[continuity-criteria|연속의 판정]]의 (1)), 닫힌집합들의 교집합 $E'$은 닫힌집합이다([[closed-set]]의 (2)). $\operatorname{vec}$가 연속이므로 $E = \operatorname{vec}^{-1}(E')$은 닫힌집합이다. $\blacksquare$
:::

## 예시와 반례

:::example[노름과 거리의 계산]
$A = \begin{pmatrix} 1 & 2i \\ -2 & 0 \end{pmatrix}$이면 $\lVert A \rVert_F^2 = 1 + 4 + 4 + 0 = 9$이므로 $\lVert A \rVert_F = 3$이고, $\operatorname{vec} A$는 열을 차례로 읽은 $(1, -2, 0, 0, 0, 0, 2, 0) \in \mathbb{R}^8$입니다. 앞의 네 값이 실수부 $1, -2, 0, 0$이고 뒤의 네 값이 허수부 $0, 0, 2, 0$입니다. $A$와 $I_2$의 거리는 $A - I_2 = \begin{pmatrix} 0 & 2i \\ -2 & -1 \end{pmatrix}$의 노름인 $\sqrt{0 + 4 + 4 + 1} = 3$입니다.
:::

:::counterexample[0제곱의 노름]
(2)의 (ii)에서 $p$는 자연수입니다. $p = 0$으로 두면 왼쪽은 $\lVert A^0 \rVert_F = \lVert I_n \rVert_F = \sqrt{n}$이고 오른쪽은 $\lVert A \rVert_F^0 = 1$이므로, $n = 2$일 때 부등식은 $\sqrt{2} \le 1$이 되어 거짓입니다.
:::

:::counterexample[곱의 노름이 노름의 곱보다 작은 두 행렬]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$이면 $AB = O$이므로 $\lVert AB \rVert_F = 0$이지만 $\lVert A \rVert_F \lVert B \rVert_F = 1$입니다. 복소수의 절댓값과 달리 곱의 노름은 노름의 곱과 같지 않을 수 있습니다.
:::

## 확인 질문

:::check[$M_{2 \times 2}(\mathbb{R})$에서 $\operatorname{tr} A = 0$인 행렬 전체의 집합은 닫힌집합인가, 콤팩트 부분집합인가?]
대각합은 합과 실수배를 보존하므로 이 집합은 $\mathbb{R}$ 위의 부분공간이고 (6)에 의해 닫힌집합입니다. 그러나 실수 $t$마다 $\begin{pmatrix} t & 0 \\ 0 & -t \end{pmatrix}$가 들어 있고 그 노름은 $\sqrt{2}\,|t|$이므로 유계가 아닙니다. (5)의 (ii)에 의해 콤팩트 부분집합이 아닙니다.
:::

:::check[$A \in M_{n \times n}(F)$가 $\lVert A \rVert_F < 1$이고 $A^2 = A$이면 $A$는 무엇인가?]
(2)의 (i)에 의해 $\lVert A \rVert_F = \lVert A^2 \rVert_F \le \lVert A \rVert_F^2$입니다. $\lVert A \rVert_F > 0$이라면 양쪽을 $\lVert A \rVert_F$로 나누어 $1 \le \lVert A \rVert_F$가 되므로 가정에 어긋납니다. 따라서 $\lVert A \rVert_F = 0$이고 (1)의 (i)에 의해 $A = O$입니다.
:::
