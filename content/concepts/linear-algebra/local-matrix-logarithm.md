---
title: 단위행렬 근처의 국소 로그
title_en: The Local Matrix Logarithm near the Identity
aliases: [국소 로그, 행렬의 국소 로그, 행렬 지수의 국소 역, 행렬 지수의 국소 위상동형, local matrix logarithm]
kind: theorem
field: linear-algebra
msc: ["15A16", "22E15"]
level: undergrad
summary: 단위행렬과의 거리가 1/6 이하인 행렬 A 에는 exp(X) = A 이고 노름이 1/3 이하인 X 가 정확히 하나 있다. 이 X 를 국소 로그라 한다. 행렬 지수는 원점의 한 근방에서 단위행렬과의 거리가 1/6 보다 작은 행렬 전체로 가는 위상동형사상이고, 국소 로그가 그 역함수이다.
requires: [matrix-over-a-ring, matrix-product-over-a-ring, conjugate-transpose, trace-over-a-field, invertible-matrix-over-a-domain, orthogonal-matrix, unitary-matrix, real-function-space, dimension, isomorphism, isomorphic-iff-equal-dimension, homeomorphism, natural-logarithm, exponential-function, matrix-exponential, matrix-space-metric, realification-of-complex-matrices, near-identity-map-lemma, complex-matrix-exponential-laws, exponential-estimates, definition-of-pi, periodicity-of-trigonometric-functions, cosine-and-sine]
proof: full
sources:
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups, Theorem 1.4 앞의 문단 (p.4)"
    checked: original
    note: "출처는 exp 의 O 에서의 미분이 항등사상이므로 역함수 정리에 의해 exp 가 O 의 한 근방과 I 의 한 근방 사이의 해석적인 전단사를 준다고 적는다. 이 항목은 미분과 역함수 정리 대신 두 값의 차의 어림과 '항등사상에 가까운 사상의 국소 역'을 써서 근방의 크기를 수로 밝히고, 결론은 위상동형까지만 진술한다."
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 3절 The Matrix Logarithm, Theorem 3.6 (p.32); 1절 The Matrix Exponential, Proposition 3.3 의 5 (p.28); 2절 Computing the Exponential of a Matrix, 2.1소절의 예 (p.30)"
    checked: original
    note: "출처는 로그를 급수로 정의하고, Theorem 3.6 에서 ‖A − I‖ < 1 이면 e^{log A} = A 이고 ‖X‖ < log 2 이면 ‖e^X − I‖ < 1 이며 log e^X = X 라고 진술한다(노름은 연산자 노름이다). 이 항목은 급수 없이 방정식 exp(X) = A 의 해로 로그를 정한다. 반례 '작지 않은 행렬에서는 되돌아오지 않는 예' 의 행렬은 2.1소절의 예 (0 −a; a 0) 에서 a = 2π 인 것이다."
  - ref: etingof-lie-groups
    loc: "6.1절 First examples of classical groups, 지수함수와 로그를 정하는 문단과 성질 (1)–(6), Proposition 6.3 (p.36–37)"
    checked: original
    note: "출처는 1 근처에서 급수로 정한 log 가 exp 의 역이고 켤레와 순서를 바꿀 수 있다는 것을 증명 없이 성질로 적고, 직교군과 유니터리 군의 방정식을 log 로 옮긴다. 이 항목의 (5)는 전치, 켤레전치, 역행렬에 대한 같은 등식을 근방을 밝혀 진술한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. 행렬과 $M_{n \times n}(F)$, 영행렬 $O$, 단위행렬 $I_n$, 켤레 행렬 $\overline{A}$, 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], $GL_n(F)$와 역행렬은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], 직교행렬은 [[orthogonal-matrix|직교행렬]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]]의 것이다. 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]], 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]], 함수 $\mathsf{R}_n$은 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다.

1. (국소 로그) $A \in M_{n \times n}(F)$이고 $\lVert A - I_n \rVert_F \le \frac{1}{6}$이면
   $$
   \exp(X) = A, \quad \lVert X \rVert_F \le \tfrac{1}{3}
   $$
   인 $X \in M_{n \times n}(F)$가 정확히 하나 있다. 이 $X$를 $A$의 **국소 로그**(local logarithm)라 하고 $\mathsf{L}_n(A)$로 쓴다. 특히 이런 $A$는 가역이다. $\lVert A - I_n \rVert_F > \frac{1}{6}$인 $A$에는 $\mathsf{L}_n(A)$를 정하지 않는다.
2. (어림) $\lVert A - I_n \rVert_F \le \frac{1}{6}$이고 $\lVert B - I_n \rVert_F \le \frac{1}{6}$이면
   $$
   \begin{aligned}
   &\lVert \mathsf{L}_n(A) \rVert_F \le 2\lVert A - I_n \rVert_F, \\
   &\lVert \mathsf{L}_n(A) - \mathsf{L}_n(B) \rVert_F \\
   &\quad \le 2\lVert A - B \rVert_F
   \end{aligned}
   $$
   이다. 특히 $\mathsf{L}_n$은 연속이고 $\mathsf{L}_n(I_n) = O$이다.
3. (국소 위상동형)
   - (i) $\lVert X \rVert_F \le \frac{1}{3}$이고 $\lVert Y \rVert_F \le \frac{1}{3}$이면
     $$
     \begin{aligned}
     &\tfrac{1}{2}\lVert X - Y \rVert_F \\
     &\quad \le \lVert \exp(X) - \exp(Y) \rVert_F \\
     &\quad \le \tfrac{3}{2}\lVert X - Y \rVert_F
     \end{aligned}
     $$
     이다. 특히 $\exp$는 노름이 $\frac{1}{3}$ 이하인 행렬 전체에서 단사이다.
   - (ii) $V$를 $\lVert X \rVert_F \le \frac{1}{3}$이고 $\lVert \exp(X) - I_n \rVert_F < \frac{1}{6}$인 $X$ 전체의 집합이라 하고, $W = \{A : \lVert A - I_n \rVert_F < \frac{1}{6}\}$이라 하자. $V$는 $M_{n \times n}(F)$의 열린집합이고, $\lVert X \rVert_F < \frac{1}{9}$인 $X$를 모두 품으며, $V$의 원소의 노름은 $\frac{1}{3}$보다 작다. $\exp$를 $V$로 제한한 함수는 $V$에서 $W$로의 위상동형사상이고, 그 역함수는 $\mathsf{L}_n$을 $W$로 제한한 것이다.
   - (iii) $0 < s \le \frac{1}{9}$이면 $\{\exp(X) : \lVert X \rVert_F < s\}$는 $M_{n \times n}(F)$의 열린집합이고, $\lVert A - I_n \rVert_F < \frac{s}{2}$인 $A$를 모두 품는다.
4. (되돌리기) $\lVert X \rVert_F \le \frac{1}{3}$이고 $\lVert \exp(X) - I_n \rVert_F \le \frac{1}{6}$이면 $\mathsf{L}_n(\exp(X)) = X$이다. $\lVert X \rVert_F \le \frac{1}{7}$이면 이 두 조건이 성립한다.
5. (켤레, 전치, 역행렬) $\lVert A - I_n \rVert_F \le \frac{1}{6}$이라 하자.
   - (i) $Q$가 $F = \mathbb{R}$이면 $n \times n$ 직교행렬, $F = \mathbb{C}$이면 $n \times n$ 유니터리 행렬일 때 $\lVert QAQ^{-1} - I_n \rVert_F = \lVert A - I_n \rVert_F$이고 $\mathsf{L}_n(QAQ^{-1}) = Q\,\mathsf{L}_n(A)\,Q^{-1}$이다.
   - (ii) $\mathsf{L}_n(A^T) = \mathsf{L}_n(A)^T$이다. $F = \mathbb{C}$이면 $\mathsf{L}_n(A^*) = \mathsf{L}_n(A)^*$이고 $\mathsf{L}_n(\overline{A}) = \overline{\mathsf{L}_n(A)}$이다.
   - (iii) $\lVert A^{-1} - I_n \rVert_F \le \frac{1}{6}$이기도 하면 $\mathsf{L}_n(A^{-1}) = -\mathsf{L}_n(A)$이다.
6. (실행렬과 복소 행렬) $A$가 실행렬이고 $\lVert A - I_n \rVert_F \le \frac{1}{6}$이면 $\mathsf{L}_n(\iota(A)) = \iota(\mathsf{L}_n(A))$이다. $A$가 복소 행렬이고 $\sqrt{2}\,\lVert A - I_n \rVert_F \le \frac{1}{6}$이면 $\mathsf{L}_{2n}(\mathsf{R}_n(A)) = \mathsf{R}_n(\mathsf{L}_n(A))$이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. Matrices and $M_{n \times n}(F)$, the zero matrix $O$, the identity matrix $I_n$, the conjugate matrix $\overline{A}$ and the matrix $\iota(A)$ carried to the complex numbers are those of the entry on matrices over a ring; the transpose $A^T$ is that of the entry on products and transposes, the conjugate transpose $A^*$ that of its entry, $GL_n(F)$ and inverses those of the entry on invertible matrices over an integral domain, orthogonal matrices those of their entry, and unitary matrices those of theirs. The norm $\lVert \cdot \rVert_F$ and the distance are those of the entry on the metric on spaces of matrices, the matrix exponential $\exp$ that of its entry, the function $\mathsf{R}_n$ that of the entry on carrying complex matrices to real ones, and homeomorphisms those of their entry.

1. (Local logarithm) If $A \in M_{n \times n}(F)$ and $\lVert A - I_n \rVert_F \le \frac{1}{6}$, then there is exactly one $X \in M_{n \times n}(F)$ with
   $$
   \exp(X) = A, \quad \lVert X \rVert_F \le \tfrac{1}{3}.
   $$
   This $X$ is called the **local logarithm** of $A$ and written $\mathsf{L}_n(A)$. In particular such an $A$ is invertible. For $A$ with $\lVert A - I_n \rVert_F > \frac{1}{6}$ we do not define $\mathsf{L}_n(A)$.
2. (Estimates) If $\lVert A - I_n \rVert_F \le \frac{1}{6}$ and $\lVert B - I_n \rVert_F \le \frac{1}{6}$, then
   $$
   \begin{aligned}
   &\lVert \mathsf{L}_n(A) \rVert_F \le 2\lVert A - I_n \rVert_F, \\
   &\lVert \mathsf{L}_n(A) - \mathsf{L}_n(B) \rVert_F \\
   &\quad \le 2\lVert A - B \rVert_F.
   \end{aligned}
   $$
   In particular $\mathsf{L}_n$ is continuous and $\mathsf{L}_n(I_n) = O$.
3. (Local homeomorphism)
   - (i) If $\lVert X \rVert_F \le \frac{1}{3}$ and $\lVert Y \rVert_F \le \frac{1}{3}$, then
     $$
     \begin{aligned}
     &\tfrac{1}{2}\lVert X - Y \rVert_F \\
     &\quad \le \lVert \exp(X) - \exp(Y) \rVert_F \\
     &\quad \le \tfrac{3}{2}\lVert X - Y \rVert_F.
     \end{aligned}
     $$
     In particular $\exp$ is injective on the set of all matrices of norm at most $\frac{1}{3}$.
   - (ii) Let $V$ be the set of all $X$ with $\lVert X \rVert_F \le \frac{1}{3}$ and $\lVert \exp(X) - I_n \rVert_F < \frac{1}{6}$, and let $W = \{A : \lVert A - I_n \rVert_F < \frac{1}{6}\}$. Then $V$ is an open subset of $M_{n \times n}(F)$, it contains every $X$ with $\lVert X \rVert_F < \frac{1}{9}$, and its elements have norm less than $\frac{1}{3}$. The restriction of $\exp$ to $V$ is a homeomorphism from $V$ to $W$, and its inverse is the restriction of $\mathsf{L}_n$ to $W$.
   - (iii) If $0 < s \le \frac{1}{9}$, then $\{\exp(X) : \lVert X \rVert_F < s\}$ is an open subset of $M_{n \times n}(F)$ and contains every $A$ with $\lVert A - I_n \rVert_F < \frac{s}{2}$.
4. (Going back) If $\lVert X \rVert_F \le \frac{1}{3}$ and $\lVert \exp(X) - I_n \rVert_F \le \frac{1}{6}$, then $\mathsf{L}_n(\exp(X)) = X$. If $\lVert X \rVert_F \le \frac{1}{7}$, then both conditions hold.
5. (Conjugation, transpose, inverse) Let $\lVert A - I_n \rVert_F \le \frac{1}{6}$.
   - (i) If $Q$ is an $n \times n$ orthogonal matrix (for $F = \mathbb{R}$) or an $n \times n$ unitary matrix (for $F = \mathbb{C}$), then $\lVert QAQ^{-1} - I_n \rVert_F = \lVert A - I_n \rVert_F$ and $\mathsf{L}_n(QAQ^{-1}) = Q\,\mathsf{L}_n(A)\,Q^{-1}$.
   - (ii) $\mathsf{L}_n(A^T) = \mathsf{L}_n(A)^T$. If $F = \mathbb{C}$, then $\mathsf{L}_n(A^*) = \mathsf{L}_n(A)^*$ and $\mathsf{L}_n(\overline{A}) = \overline{\mathsf{L}_n(A)}$.
   - (iii) If also $\lVert A^{-1} - I_n \rVert_F \le \frac{1}{6}$, then $\mathsf{L}_n(A^{-1}) = -\mathsf{L}_n(A)$.
6. (Real and complex matrices) If $A$ is a real matrix with $\lVert A - I_n \rVert_F \le \frac{1}{6}$, then $\mathsf{L}_n(\iota(A)) = \iota(\mathsf{L}_n(A))$. If $A$ is a complex matrix with $\sqrt{2}\,\lVert A - I_n \rVert_F \le \frac{1}{6}$, then $\mathsf{L}_{2n}(\mathsf{R}_n(A)) = \mathsf{R}_n(\mathsf{L}_n(A))$.
:::

## 직관

지구 전체를 한 장의 평면 지도로 옮길 수는 없지만, 동네 하나는 거의 정확하게 옮길 수 있습니다. 행렬 지수도 그렇습니다. 전체로 보면 서로 다른 행렬이 같은 값을 가지기도 하지만, 영행렬 근처만 보면 $\exp$는 벡터공간의 작은 조각을 단위행렬 근처의 가역행렬과 하나씩 짝짓습니다. 국소 로그 $\mathsf{L}_n$은 이 지도에서 거꾸로 위치를 읽는 함수입니다.

작은 $X$에서 $\exp(X) - I_n$은 $X$와 거의 같고, 앞의 [[exponential-estimates|행렬 지수의 어림]]은 그 차가 $X$를 움직인 거리의 절반보다 많이 움직이지 않는다고 말합니다. 그러면 [[near-identity-map-lemma|항등사상에 가까운 사상의 국소 역]]을 그대로 쓸 수 있습니다. $\frac{1}{3}$과 $\frac{1}{6}$은 그 절반이라는 비율이 보장되도록 고른 수이고, 가장 큰 범위는 아닙니다.

(5)와 (6)은 해가 하나뿐이라는 것에서 나옵니다. 예를 들어 $\mathsf{L}_n(A)^T$는 노름이 $\frac{1}{3}$ 이하이고 그 지수가 $A^T$이므로, 그런 행렬이 하나뿐이라면 바로 $\mathsf{L}_n(A^T)$입니다. 직교행렬이나 유니터리 행렬로 켤레를 취하는 경우만 말한 것은 그런 켤레가 노름을 바꾸지 않기 때문입니다.

## 증명

:::idea
$E = M_{n \times n}(F)$를 실내적공간으로 보고, $X$에서의 값이 $\exp(X) - I_n$인 사상에 항등사상에 가까운 사상의 국소 역을 $r = \frac{1}{3}$로 쓴다. 나머지는 해의 유일성에서 나온다.
:::

:::hint
$X$에서의 값이 $\exp(X) - I_n$인 사상과 항등사상의 차를 두 점에서 비교하면 $(\exp(X) - X) - (\exp(Y) - Y)$이다.
:::

:::hint
(5)와 (6)은 오른쪽 행렬의 노름이 $\frac{1}{3}$ 이하이고 지수가 원하는 행렬이라는 것만 확인하면 된다.
:::

:::proof
**(준비)** $E = M_{n \times n}(F)$는 덧셈과 실수배로 벡터공간이고, [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)의 (iv)에 의해 $E$ 위에 노름이 $\lVert \cdot \rVert_F$인 내적이 있다. 그 항목의 (5)의 (i)에 의해 $E$는 어떤 자연수 $N'$에 대한 $\mathbb{R}^{N'}$과 [[isomorphism|동형]]이므로 [[dimension|유한차원과 차원]]의 (4)와 [[isomorphic-iff-equal-dimension|유한차원 공간이 동형일 조건]]의 (1)에 의해 유한차원이다. $r = \frac{1}{3}$이라 하고, 노름이 $r$ 이하인 $X$에서의 값이 $G(X) = \exp(X) - I_n$인 함수 $G : C(0, r) \to E$를 보자. $G(O) = O$이고, 행렬 지수의 어림의 (5)에 의해
$$
\begin{aligned}
&\lVert (G(X) - X) - (G(Y) - Y) \rVert_F \\
&\quad \le \tfrac{1}{2}\lVert X - Y \rVert_F
\end{aligned}
$$
이다. 따라서 $G$에 항등사상에 가까운 사상의 국소 역(아래에서 "보조정리")을 쓸 수 있다.

**(1)** $\lVert A - I_n \rVert_F \le \frac{1}{6} = \frac{r}{2}$이므로 보조정리의 (3)에 의해 $G(X) = A - I_n$이고 노름이 $\frac{1}{3}$ 이하인 $X$가 정확히 하나 있다. $G(X) = A - I_n$은 $\exp(X) = A$와 같은 말이다. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)에 의해 $\exp(X)$는 가역이므로 $A$는 가역이다.

**(2)** 첫 부등식은 보조정리의 (3)의 마지막 말이다. 둘째는 $X = \mathsf{L}_n(A)$, $Y = \mathsf{L}_n(B)$로 두고 보조정리의 (2)의 왼쪽 부등식을 쓰면 $\frac{1}{2}\lVert X - Y \rVert_F \le \lVert G(X) - G(Y) \rVert_F = \lVert A - B \rVert_F$이다. 연속은 둘째 부등식에서, $\mathsf{L}_n(I_n) = O$는 첫 부등식에서 나온다.

**(3)** (i)은 보조정리의 (2)이다($G(X) - G(Y) = \exp(X) - \exp(Y)$). (ii) $V$는 보조정리의 (4)의 $V$이므로 $E$의 열린집합이고, $\frac{r}{3} = \frac{1}{9}$이므로 $\lVert X \rVert_F < \frac{1}{9}$인 $X$를 모두 품고, 그 원소의 노름은 $\frac{1}{3}$보다 작다. $G$를 $V$로 제한한 함수는 $\{C : \lVert C \rVert_F < \frac{1}{6}\}$로의 위상동형사상이다. $C$에서의 값이 $C + I_n$인 함수는 이 집합에서 $W$로의 위상동형사상이므로 그 합성인 $\exp$의 제한은 $V$에서 $W$로의 위상동형사상이다. $A \in W$에 대하여 $\exp(X) = A$인 $X \in V$는 노름이 $\frac{1}{3}$ 이하이므로 (1)의 유일성에 의해 $\mathsf{L}_n(A)$이다.

(iii) $\{X : \lVert X \rVert_F < s\}$는 $V$에 들어 있는 열린집합이고 $W$는 $M_{n \times n}(F)$의 열린집합이므로, (ii)에 의해 그 상은 $W$의 열린집합이고 $M_{n \times n}(F)$의 열린집합이다. $\lVert A - I_n \rVert_F < \frac{s}{2}$이면 $\frac{s}{2} < \frac{1}{6}$이므로 $\mathsf{L}_n(A)$가 있고, (2)에 의해 그 노름은 $s$보다 작으며 $A = \exp(\mathsf{L}_n(A))$이다.

**(4)** 첫 문장은 $X$가 (1)에서 $A = \exp(X)$일 때의 조건을 만족하는 하나뿐인 행렬이라는 말이다. $\lVert X \rVert_F \le \frac{1}{7}$이면 행렬 지수의 어림의 (3)과 (5)에 의해
$$
\begin{aligned}
\lVert \exp(X) - I_n \rVert_F &\le \tfrac{1}{7}\exp\bigl(\tfrac{1}{7}\bigr) \\
&\le \tfrac{1}{7}\cdot\tfrac{7}{6} = \tfrac{1}{6}
\end{aligned}
$$
이다.

**(5)** $X = \mathsf{L}_n(A)$라 하자. $\exp(X) = A$이고 $\lVert X \rVert_F \le \frac{1}{3}$이다.

(i) 먼저 모든 $C \in M_{n \times n}(F)$에서 $\lVert QC \rVert_F = \lVert C \rVert_F = \lVert CQ \rVert_F$임을 보인다. $F = \mathbb{C}$이면 $Q^*Q = I_n$이므로 [[conjugate-transpose|켤레전치]]의 (2)에 의해
$$
\operatorname{tr}\bigl((QC)^*(QC)\bigr) = \operatorname{tr}(C^*C)
$$
이고, 행렬 공간의 노름과 거리의 (1)의 (iv)에 의해 $\lVert QC \rVert_F = \lVert C \rVert_F$이다. $Q^* = Q^{-1}$이고 $QQ^* = I_n$이므로 $Q^*$에도 이것을 쓸 수 있고, $\lVert CQ \rVert_F = \lVert (CQ)^* \rVert_F = \lVert Q^*C^* \rVert_F = \lVert C^* \rVert_F = \lVert C \rVert_F$이다. $F = \mathbb{R}$이면 켤레전치를 전치로 바꾸어 같은 계산을 한다. $Q^{-1}$도 직교행렬(유니터리 행렬)이므로 $\lVert QCQ^{-1} \rVert_F = \lVert C \rVert_F$이다.

$C = A - I_n$으로 두면 첫 등식이고, $C = X$로 두면 $\lVert QXQ^{-1} \rVert_F \le \frac{1}{3}$이다. [[matrix-exponential|행렬 지수]]의 (7)에 의해 $\exp(QXQ^{-1}) = QAQ^{-1}$이므로 (1)의 유일성에 의해 $\mathsf{L}_n(QAQ^{-1}) = QXQ^{-1}$이다.

(ii) $\lVert A^T - I_n \rVert_F = \lVert A - I_n \rVert_F$이고 $\lVert X^T \rVert_F = \lVert X \rVert_F$이며, 복소 행렬 지수의 법칙의 (3)에 의해 $\exp(X^T) = A^T$이다. (1)의 유일성에 의해 첫 등식을 얻는다. 켤레전치와 켤레도 노름을 바꾸지 않고 같은 (3)을 쓸 수 있으므로 똑같이 얻는다.

(iii) $\lVert -X \rVert_F \le \frac{1}{3}$이고 복소 행렬 지수의 법칙의 (2)에 의해 $\exp(-X) = A^{-1}$이다. (1)의 유일성을 쓴다.

**(6)** $X = \mathsf{L}_n(A)$라 하자. $A$가 실행렬이면 $\iota$가 노름을 바꾸지 않고 행렬 지수의 (3)에 의해 $\exp(\iota(X)) = \iota(A)$이므로 첫 문장이 나온다. $A$가 복소 행렬이면 복소 행렬을 실행렬로 옮기기의 (1)과 (3)에 의해
$$
\begin{aligned}
\lVert \mathsf{R}_n(A) - I_{2n} \rVert_F &= \sqrt{2}\,\lVert A - I_n \rVert_F \\
&\le \tfrac{1}{6}
\end{aligned}
$$
이다. (2)에 의해 $\lVert \mathsf{R}_n(X) \rVert_F = \sqrt{2}\,\lVert X \rVert_F \le 2\sqrt{2}\,\lVert A - I_n \rVert_F \le \frac{1}{3}$이고, 그 항목의 (6)에 의해 $\exp(\mathsf{R}_n(X)) = \mathsf{R}_n(A)$이다. $\mathsf{L}_{2n}$에 대한 (1)의 유일성을 쓴다.
:::

## 예시와 반례

:::example[크기가 1인 행렬의 국소 로그]
$n = 1$, $F = \mathbb{R}$이고 $A = (a)$, $|a - 1| \le \frac{1}{6}$이라 합시다. [[natural-logarithm|자연로그]]의 (6)에 의해 $1 - a^{-1} \le \ln a \le a - 1$이므로 $-\frac{1}{5} \le \ln a \le \frac{1}{6}$이고, $\exp(\ln a) = a$입니다. 따라서 $\mathsf{L}_1((a)) = (\ln a)$입니다.
:::

:::counterexample[작지 않은 행렬에서는 되돌아오지 않는 예]
$X = \begin{pmatrix} 0 & -2\pi \\ 2\pi & 0 \end{pmatrix}$이면 $\exp(X) = I_2$입니다. [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 $\mathsf{R}_1$로 쓰면 $X = \mathsf{R}_1((2\pi i))$이고, 그 항목의 (6)과 $\exp(2\pi i) = 1$([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1))에 의해 $\exp(X) = \mathsf{R}_1((1)) = I_2$이기 때문입니다. 따라서 $\mathsf{L}_2(\exp(X)) = \mathsf{L}_2(I_2) = O \ne X$입니다. (4)에서 $\exp(X)$가 단위행렬에 가깝다는 조건만으로는 모자라고 $X$가 작다는 조건이 필요합니다.
:::

:::counterexample[직교행렬이 아닌 행렬로 켤레를 취한 예]
$A = \begin{pmatrix} 1 & \frac{1}{10} \\ 0 & 1 \end{pmatrix}$이면 $\lVert A - I_2 \rVert_F = \frac{1}{10}$이므로 $\mathsf{L}_2(A)$가 있습니다. $Q = \operatorname{diag}(10, 1)$이면 $QAQ^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이고 단위행렬과의 거리가 $1$이므로 $\mathsf{L}_2(QAQ^{-1})$은 정해지지 않습니다. (5)의 (i)에서 $Q$에 건 조건을 가역으로 바꾸면 안 됩니다.
:::

## 확인 질문

:::check[$A = \begin{pmatrix} 1 & \frac{1}{10} \\ 0 & 1 \end{pmatrix}$의 국소 로그는 무엇인가?]
$X = A - I_2$입니다. $X^2 = O$이므로 [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(X) = I_2 + X = A$이고, $\lVert X \rVert_F = \frac{1}{10} \le \frac{1}{3}$입니다.
:::

:::check[실행렬 $A$가 $\lVert A - I_n \rVert_F \le \frac{1}{6}$이면 $\det A$의 부호는 무엇인가?]
양수입니다. $X = \mathsf{L}_n(A)$로 두면 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (4)에 의해 $\det A = \det \exp(X) = \exp(\operatorname{tr} X) > 0$입니다.
:::
