---
title: 양의 준정부호 행렬의 뿔
title_en: The Cone of Positive Semidefinite Matrices
aliases: [준정부호 뿔, 대칭행렬의 공간, 뢰브너 순서, 준정부호 뿔의 자기쌍대성, positive semidefinite cone, space of symmetric matrices, Loewner order, self-dual cone]
kind: definition
field: convex-geometry
msc: ["15B48", "52A20", "90C22"]
level: undergrad
summary: "n × n 대칭행렬 전체의 공간 Sym_n(ℝ) 에 대각합 내적 ⟨A, B⟩ = tr(AB) 를 주면, 정규직교 기저의 좌표가 이 공간을 차원 n(n + 1)/2 인 ℝᴺ 과 거리와 내적까지 똑같이 맞춘다. 그래서 콤팩트성, 볼록집합의 분리, 받침 초평면, 부피를 그대로 옮겨 쓴다. 양의 준정부호 행렬 전체는 닫힌 볼록 뿔이고 내부가 양의 정부호 행렬 전체이며, 자기 자신의 쌍대이다. 이 뿔이 대칭행렬 사이의 순서 A ⪰ B 를 정하고, 가장 큰 고윳값은 이 뿔의 대각합이 1 인 단면 위에서 ⟨A, X⟩ 의 최댓값이다."
requires: [set, subset, function, cartesian-product, set-operations, real-order-axioms, absolute-value, square-root-exists, power-of-a-real-number, finite-sum-of-reals, injective-surjective-bijective, inverse-function, matrix, transpose, matrix-product, matrix-product-properties, matrix-vector-product, matrix-of-a-linear-map, trace, trace-of-product, invertible-matrix, determinant, subspace, linear-map, linear-combination-and-span, basis, dimension, inner-product-space, inner-product-examples, standard-basis, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, bound-for-matrix-times-vector, self-adjoint-map, orthonormal-list, orthonormal-basis, orthogonal-map, orthogonal-matrix, eigenvalue-and-eigenvector, quadratic-form, positive-definite-matrix, positive-semidefinite-square-root, ordered-eigenvalues, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, interior-and-closure, closure-in-a-metric-space, continuous-map, lipschitz-map, compact-space, compact-metric-closed-and-bounded, euclidean-metric-on-rn, heine-borel-in-rn, rn-identifications-and-concatenation, convex-set, convex-function, finitely-generated-convex-cone, half-space, projection-onto-a-closed-convex-set, separation-of-a-point-and-a-closed-convex-set, separation-of-disjoint-convex-sets, strict-separation-theorem, supporting-hyperplane-theorem, jordan-measurable-set, volume-under-linear-map]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "Appendix A Background on symmetric matrices, Definition A.2, p.140; Lemma A.3, Definition A.4, p.141"
    checked: original
    note: "출처 Definition A.2 는 고윳값이 모두 0 이상인 대칭행렬을 양의 준정부호라 하고 그 전체를 S₊ᵈ 로, 고윳값이 모두 양수인 것 전체를 S₊₊ᵈ 로 쓴다. 이 항목은 이차형식의 부호로 정한 앞 강의의 정의를 쓰고, 두 정의가 같다는 것은 출처 Lemma A.3 뒤의 문장과 같다. 기호는 Sym_n⁺(ℝ) 로 쓴다. 순서 A ⪰ B 의 정의는 출처 Definition A.4(Loewner order)와 같다. 출처는 그 뒤에서 비교되지 않는 두 대각행렬을 들고, A ⪰ αI 가 모든 고윳값이 α 이상이라는 뜻이라고 적는다. (8)의 (iv)와 (9)의 (ii)가 그 내용이다. (2), (3), (7)의 증명은 출처의 것이 아니다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.1 절의 대각합 내적과 Sⁿ₊ 의 문단, pp.3–4; 2.2 Convex sets and cones 의 쌍대뿔의 문단, p.4; Property 6.9 의 둘째 문장, p.19; Property 6.12, p.20; Appendix C 의 Example C.4 의 첫 문장, p.53; Table B2, p.50; Table B3, p.51"
    checked: original
    note: "출처는 pp.3–4 에서 행렬의 내적을 tr(UᵀV) 로 정하고, 양의 준정부호 뿔 Sⁿ₊ 의 내부가 양의 정부호 행렬 전체라는 것과 U ⪰ V 의 뜻을 증명 없이 적는다. (4)의 내부가 그것이다. p.4 는 쌍대뿔 K* 를 정하고 S₊ 가 self-dual 이라고 증명 없이 적는다. (5)의 (iii)이 그것이고, 쌍대뿔의 기호는 두지 않고 부등식으로 적는다. Property 6.9 의 둘째 문장은 준정부호인 X 와 S 에서 ⟨X, S⟩ = 0 인 것이 SX = 0 인 것과 같다고 적는다. (5)의 (i)의 뒷부분이다. Property 6.12 는 가장 큰 고윳값이 tI − C ⪰ 0 인 t 의 최솟값이고 대각합이 1 인 X ⪰ 0 에서 ⟨C, X⟩ 의 최댓값이며 단위 고유벡터 v 의 vvᵀ 가 최대점이라고 적는다. (9)의 (i), (ii)가 그 내용이다. 출처는 준정부호 계획의 쌍대로 보고, 이 항목은 (8)의 (iii)의 부등식으로 바로 증명한다. Example C.4 의 첫 문장은 대각성분이 0 이면 그 행이 0 이라는 사실을 쓴다. (6)의 (i)의 뒷부분이다. Table B3 은 대각합이 1 인 준정부호 행렬 전체의 지지함수가 λ_max 라고, Table B2 는 λ_max 의 켤레가 그 집합의 지시함수라고 적는다. (9)의 (i)과 같은 내용이다. 이 항목의 증명은 출처의 것이 아니다."
  - ref: bubeck-convex-optimization
    loc: "1.5 Structured optimization p.240; 4.3 Standard setups for mirror descent, Spectrahedron setup 의 문단 p.302; 6.6 Convex relaxation and randomized rounding, Lemma 6.12 의 증명 p.345, Theorem 6.13 의 증명 p.347"
    checked: original
    note: "1.5 는 대칭행렬의 공간과 준정부호 행렬 전체의 기호, 내적 Tr(AᵀB) 를 정한다. 4.3 은 대각합이 1 인 준정부호 행렬 전체를 spectrahedron 이라 부른다. (6)의 (iii)의 집합 가운데 하나이다. Lemma 6.12 의 증명은 준정부호 행렬을 VVᵀ 로 쓰고, Theorem 6.13 의 증명은 그람 행렬이 준정부호라는 것을 쓴다. (7)의 (ii)의 두 방향이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. 행렬과 그 연산은 [[matrix]], 전치행렬 $A^T$는 [[transpose]], 대각합 $\operatorname{tr}$은 [[trace]]의 것이고, 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 이차형식 $q_A(x) = \langle Ax, x \rangle$는 [[quadratic-form|쌍선형 형식과 이차형식]], 양의 정부호와 양의 준정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다. 양의 준정부호 제곱근 $\sqrt{A}$는 [[positive-semidefinite-square-root|양의 준정부호 제곱근]], 가장 큰 고윳값 $\lambda^\downarrow_1(A)$와 가장 작은 고윳값 $\lambda^\downarrow_n(A)$는 [[ordered-eigenvalues|크기순 고윳값]]의 것이다. 볼록집합은 [[convex-set]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $O$는 $n \times n$ 영행렬, $I_n$은 단위행렬이다.

**대칭행렬의 공간.** $n \times n$ 대칭행렬 전체의 집합을 $\mathrm{Sym}_n(\mathbb{R})$로 쓴다. 가군이나 벡터공간의 대칭 거듭제곱에 쓰는 기호 $\operatorname{Sym}^k$와 다른 것이다. $A, B \in \mathrm{Sym}_n(\mathbb{R})$에 대하여
$$
\langle A, B \rangle = \operatorname{tr}(AB)
$$
로 쓰고, $\lVert A \rVert_F$는 [[bound-for-matrix-times-vector|프로베니우스 노름]]이다. 아래 (1)에 의해 $\langle \cdot, \cdot \rangle$은 $\mathrm{Sym}_n(\mathbb{R})$ 위의 내적이고 그 노름이 $\lVert A \rVert_F$이며, (2)에 의해 $\lVert A - B \rVert_F$는 $\mathrm{Sym}_n(\mathbb{R})$ 위의 거리이다. $\mathrm{Sym}_n(\mathbb{R})$에는 이 거리와 그 거리위상을 준다.

**준정부호 뿔과 순서.** 양의 준정부호인 $n \times n$ 대칭행렬 전체의 집합을 $\mathrm{Sym}_n^+(\mathbb{R})$로 쓰고 **양의 준정부호 뿔**(positive semidefinite cone)이라 한다. $A, B \in \mathrm{Sym}_n(\mathbb{R})$에 대하여 $A - B \in \mathrm{Sym}_n^+(\mathbb{R})$일 때 $A \succeq B$로 쓴다. 특히 $A \succeq O$는 $A$가 양의 준정부호라는 뜻이다. 이것은 성분마다 비교하는 순서가 아니다. $\preceq$와 $\succeq$는 일반의 부분순서와 단항식 순서에도 쓰는 기호이지만, 대칭행렬 사이에 쓴 $\succeq$는 늘 이 뜻이다.

$x \in \mathbb{R}^n$에 대하여 $(j, k)$ 성분이 $x_jx_k$인 $n \times n$ 행렬을 $P_x$로 쓴다. 다음이 성립한다. $N = \dfrac{n(n + 1)}{2}$이다.

1. (공간과 내적) $\mathrm{Sym}_n(\mathbb{R})$는 $n \times n$ 행렬의 벡터공간 $M_{n \times n}$의 [[subspace|부분공간]]이고 $\langle \cdot, \cdot \rangle$은 그 위의 내적이다.
   - (i) $A, B \in \mathrm{Sym}_n(\mathbb{R})$이면
     $$
     \begin{aligned}
     \langle A, B \rangle &= \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k} b_{j,k}, \\
     \lVert A \rVert_F^2 &= \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}^2
     \end{aligned}
     $$
     이다. 특히 $\langle A, I_n \rangle = \operatorname{tr} A$이다.
   - (ii) $(j, j)$ 성분만 $1$이고 나머지 성분이 $0$인 행렬 $n$개와, $j < k$마다 $(j, k)$ 성분과 $(k, j)$ 성분이 $1/\sqrt{2}$이고 나머지 성분이 $0$인 행렬을 한 줄로 늘어놓은 열은 $\mathrm{Sym}_n(\mathbb{R})$의 [[orthonormal-basis|정규직교 기저]]이고, 그 길이는 $N$이다. 따라서 $\dim \mathrm{Sym}_n(\mathbb{R}) = N$이다.
   - (iii) $x \in \mathbb{R}^n$이면 $P_x \succeq O$이고, $\lVert P_x \rVert_F = \operatorname{tr} P_x = \lVert x \rVert^2$이며, 모든 $A \in \mathrm{Sym}_n(\mathbb{R})$에서 $\langle A, P_x \rangle = q_A(x)$이고 $|q_A(x)| \le \lVert A \rVert_F \lVert x \rVert^2$이다.
2. ($\mathbb{R}^N$으로 옮기기) $E_1, \dots, E_N$이 $\mathrm{Sym}_n(\mathbb{R})$의 정규직교 기저이고, $\Phi : \mathrm{Sym}_n(\mathbb{R}) \to \mathbb{R}^N$이 $\Phi(X)$의 $k$에서의 값이 $\langle X, E_k \rangle$인 함수라 하자. $S \subseteq \mathrm{Sym}_n(\mathbb{R})$이다.
   - (i) (전단사) $\Phi$는 전단사인 [[linear-map|선형사상]]이고, 모든 $X$, $Y$에서 $\langle \Phi(X), \Phi(Y) \rangle = \langle X, Y \rangle$이며 $\lVert \Phi(X) - \Phi(Y) \rVert = \lVert X - Y \rVert_F$이다.
   - (ii) (성질을 옮긴다) $S$가 열린집합, 닫힌집합, 유계, 콤팩트, 볼록인 것은 각각 정확히 $\Phi(S)$가 그럴 때이다. $\Phi(\operatorname{Int} S) = \operatorname{Int} \Phi(S)$이고 $\Phi(\overline{S}) = \overline{\Phi(S)}$이다. $f : S \to \mathbb{R}$가 연속인 것은 정확히 $f \circ \Phi^{-1} : \Phi(S) \to \mathbb{R}$가 연속일 때이고, $S$가 볼록이면 $f$가 [[convex-function|볼록함수]]인 것은 정확히 $f \circ \Phi^{-1}$이 볼록함수일 때이다.
   - (iii) (콤팩트성) $S$가 콤팩트인 것은 정확히 $S$가 닫힌집합이고 유계일 때이다. $S$가 공집합이 아닌 콤팩트 집합이고 $f : S \to \mathbb{R}$가 연속이면 $f$는 $S$에서 최댓값과 최솟값을 갖는다.
   - (iv) (연속인 함수) $C \in \mathrm{Sym}_n(\mathbb{R})$이면 $X$에서의 값이 $\langle C, X \rangle$인 함수는 연속이다. 특히 각 성분, $\operatorname{tr}$, 그리고 $x \in \mathbb{R}^n$을 고정하고 $q_X(x)$를 값으로 하는 함수는 연속이다.
   - (v) (부피) $\Phi(S)$가 조르당 가측인지와 그때의 $\operatorname{vol}(\Phi(S))$는 정규직교 기저 $E_1, \dots, E_N$을 고르는 방법에 따르지 않는다. $\Phi(S)$가 조르당 가측일 때 $S$를 **조르당 가측**이라 하고 $\operatorname{vol}(S) = \operatorname{vol}(\Phi(S))$로 쓴다.
3. (가장 가까운 점과 분리) $\mathcal{K}$가 $\mathrm{Sym}_n(\mathbb{R})$의 공집합이 아닌 볼록집합이고 $P \in \mathrm{Sym}_n(\mathbb{R})$라 하자.
   - (i) $\mathcal{K}$가 닫힌집합이면, 모든 $X \in \mathcal{K}$에서 $\lVert P - Q \rVert_F \le \lVert P - X \rVert_F$인 $Q \in \mathcal{K}$가 정확히 하나 있다. $Q \in \mathcal{K}$가 그 점인 것은 정확히 모든 $X \in \mathcal{K}$에서 $\langle P - Q, X - Q \rangle \le 0$일 때이다.
   - (ii) $\mathcal{K}$가 닫힌집합이고 $P \notin \mathcal{K}$이면, $\lVert C \rVert_F = 1$인 $C \in \mathrm{Sym}_n(\mathbb{R})$와 실수 $\rho > 0$이 있어 모든 $X \in \mathcal{K}$에서 $\langle C, X \rangle \le \langle C, P \rangle - \rho$이다.
   - (iii) (받침 초평면) $P \notin \operatorname{Int} \mathcal{K}$이면, $C \ne O$인 $C \in \mathrm{Sym}_n(\mathbb{R})$가 있어 모든 $X \in \mathcal{K}$에서 $\langle C, X \rangle \le \langle C, P \rangle$이다.
   - (iv) $\mathcal{D}$도 $\mathrm{Sym}_n(\mathbb{R})$의 공집합이 아닌 볼록집합이고 $\mathcal{K} \cap \mathcal{D} = \emptyset$이면, $C \ne O$인 $C \in \mathrm{Sym}_n(\mathbb{R})$와 실수 $\beta$가 있어 모든 $X \in \mathcal{K}$와 $Y \in \mathcal{D}$에서 $\langle C, X \rangle \le \beta \le \langle C, Y \rangle$이다. $\mathcal{K}$와 $\mathcal{D}$가 닫힌집합이고 적어도 하나가 콤팩트이면 두 부등호를 모두 $<$로 바꿀 수 있다.
   - (v) (벡터를 붙인 꼴) $m$이 자연수이고 $\mathcal{G} \subseteq \mathrm{Sym}_n(\mathbb{R}) \times \mathbb{R}^m$이, 모든 $(X, s), (Y, t) \in \mathcal{G}$와 $0 \le \theta \le 1$인 모든 $\theta$에서 $((1 - \theta)X + \theta Y,\ (1 - \theta)s + \theta t) \in \mathcal{G}$를 만족한다고 하자. $(P, r) \in \mathrm{Sym}_n(\mathbb{R}) \times \mathbb{R}^m$이고 $(P, r) \notin \mathcal{G}$이면, $C \in \mathrm{Sym}_n(\mathbb{R})$와 $c \in \mathbb{R}^m$이 있어 $C \ne O$이거나 $c \ne 0_{\mathbb{R}^m}$이고, 모든 $(X, s) \in \mathcal{G}$에서 $\langle C, X \rangle + \langle c, s \rangle \le \langle C, P \rangle + \langle c, r \rangle$이다.
4. (닫힌 볼록 뿔) $O \in \mathrm{Sym}_n^+(\mathbb{R})$이고, $A, B \succeq O$이며 $c \ge 0$이면 $A + B \succeq O$이고 $cA \succeq O$이다. $\mathrm{Sym}_n^+(\mathbb{R})$는 볼록이고 닫힌집합이며, 그 내부는 양의 정부호인 대칭행렬 전체의 집합이다. $A \succeq O$이고 $-A \succeq O$이면 $A = O$이다.
5. (내적의 부호와 자기쌍대성)
   - (i) $A, B \succeq O$이면 $\langle A, B \rangle = \lVert \sqrt{A}\sqrt{B} \rVert_F^2 \ge 0$이다. $\langle A, B \rangle = 0$인 것은 정확히 $AB = O$일 때이다.
   - (ii) $A$가 양의 정부호이고 $B \succeq O$이며 $B \ne O$이면 $\langle A, B \rangle > 0$이다.
   - (iii) (자기쌍대) $A \in \mathrm{Sym}_n(\mathbb{R})$에 대하여, $A \succeq O$인 것은 정확히 모든 $B \in \mathrm{Sym}_n^+(\mathbb{R})$에서 $\langle A, B \rangle \ge 0$일 때이다.
6. (성분과 대각합) $A \succeq O$라 하자.
   - (i) 모든 $j$, $k$에서 $a_{j,j} \ge 0$이고 $a_{j,k}^2 \le a_{j,j}a_{k,k}$이다. 따라서 $a_{j,j} = 0$이면 $A$의 $j$번째 행과 $j$번째 열의 성분은 모두 $0$이다.
   - (ii) $\lVert A \rVert_F \le \operatorname{tr} A$이다. 특히 $\operatorname{tr} A = 0$이면 $A = O$이다.
   - (iii) (콤팩트인 단면) $t \ge 0$이면 $\{X \in \mathrm{Sym}_n^+(\mathbb{R}) : \operatorname{tr} X = t\}$는 $\dfrac{t}{n}I_n$을 원소로 갖는 콤팩트 볼록집합이다. 대각성분이 모두 $1$인 $X \in \mathrm{Sym}_n^+(\mathbb{R})$ 전체의 집합도 $I_n$을 원소로 갖는 콤팩트 볼록집합이다.
7. (합동과 그람 행렬)
   - (i) $m$이 자연수이고 $M$이 $n \times m$ 행렬이며 $A \succeq O$이면 $M^TAM \in \mathrm{Sym}_m^+(\mathbb{R})$이다. $m = n$이고 $M$이 [[invertible-matrix|가역]]이면, $A \in \mathrm{Sym}_n(\mathbb{R})$에 대하여 $A \succeq O$인 것은 정확히 $M^TAM \succeq O$일 때이다.
   - (ii) $A \in \mathrm{Sym}_n(\mathbb{R})$에 대하여, $A \succeq O$인 것은 정확히 모든 $j$, $k$에서 $a_{j,k} = \langle v_j, v_k \rangle$인 $\mathbb{R}^n$의 벡터의 열 $v_1, \dots, v_n$이 있을 때이다. $A \succeq O$이면 $\sqrt{A}$의 열들이 그런 열이다. 이때 $a_{j,j} = \lVert v_j \rVert^2$이다.
8. (순서) $A, B, C, D \in \mathrm{Sym}_n(\mathbb{R})$이고 $c \ge 0$이라 하자.
   - (i) $A \succeq A$이다. $A \succeq B$이고 $B \succeq C$이면 $A \succeq C$이다. $A \succeq B$이고 $B \succeq A$이면 $A = B$이다.
   - (ii) $A \succeq B$이고 $C \succeq D$이면 $A + C \succeq B + D$이고 $cA \succeq cB$이다. $M$이 $n \times m$ 행렬이면 $M^TAM \succeq M^TBM$이다.
   - (iii) $A \succeq B$이고 $C \succeq O$이면 $\langle A, C \rangle \ge \langle B, C \rangle$이다.
   - (iv) $n \ge 2$이면 $A \succeq B$도 $B \succeq A$도 아닌 $A$, $B$가 있다. $n = 1$이면 $A \succeq B$인 것은 정확히 $a_{1,1} \ge b_{1,1}$일 때이다.
9. (가장 큰 고윳값) $A \in \mathrm{Sym}_n(\mathbb{R})$라 하자.
   - (i) $\lambda^\downarrow_1(A)$는 $X \succeq O$이고 $\operatorname{tr} X = 1$인 $X$에서 $\langle A, X \rangle$가 갖는 값의 최댓값이다. $v$가 $\lambda^\downarrow_1(A)$에 속하는 단위 고유벡터이면 $X = P_v$에서 그 값을 갖는다.
   - (ii) 실수 $t$에 대하여, $tI_n \succeq A$인 것은 정확히 $\lambda^\downarrow_1(A) \le t$일 때이고, $A \succeq tI_n$인 것은 정확히 $t \le \lambda^\downarrow_n(A)$일 때이다.
   - (iii) $A$에서의 값이 $\lambda^\downarrow_1(A)$인 함수 $\mathrm{Sym}_n(\mathbb{R}) \to \mathbb{R}$는 볼록함수이고, 모든 $A, B \in \mathrm{Sym}_n(\mathbb{R})$에서 $|\lambda^\downarrow_1(A) - \lambda^\downarrow_1(B)| \le \lVert A - B \rVert_F$이다. 특히 이 함수는 연속이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product. Matrices and their operations, the transpose $A^T$, the trace $\operatorname{tr}$, symmetric matrices, the quadratic form $q_A(x) = \langle Ax, x \rangle$, and positive definite and positive semidefinite matrices are as in their own entries. The positive semidefinite square root $\sqrt{A}$, the largest eigenvalue $\lambda^\downarrow_1(A)$ and the smallest eigenvalue $\lambda^\downarrow_n(A)$ are as in the entries on square roots and on ordered eigenvalues. Convex sets, Jordan measurability and the volume $\operatorname{vol}$ are as in their entries. $O$ is the $n \times n$ zero matrix and $I_n$ is the identity matrix.

**The space of symmetric matrices.** The set of all $n \times n$ symmetric matrices is written $\mathrm{Sym}_n(\mathbb{R})$. It is not the symmetric power $\operatorname{Sym}^k$ of a module or a vector space. For $A, B \in \mathrm{Sym}_n(\mathbb{R})$ write
$$
\langle A, B \rangle = \operatorname{tr}(AB),
$$
and let $\lVert A \rVert_F$ be the Frobenius norm. By (1) below, $\langle \cdot, \cdot \rangle$ is an inner product on $\mathrm{Sym}_n(\mathbb{R})$ with norm $\lVert A \rVert_F$, and by (2), $\lVert A - B \rVert_F$ is a metric on $\mathrm{Sym}_n(\mathbb{R})$. The space $\mathrm{Sym}_n(\mathbb{R})$ carries this metric and its metric topology.

**The semidefinite cone and the order.** The set of all positive semidefinite $n \times n$ symmetric matrices is written $\mathrm{Sym}_n^+(\mathbb{R})$ and called the **positive semidefinite cone**. For $A, B \in \mathrm{Sym}_n(\mathbb{R})$ we write $A \succeq B$ when $A - B \in \mathrm{Sym}_n^+(\mathbb{R})$. In particular $A \succeq O$ means that $A$ is positive semidefinite. This is not the entrywise order. The symbols $\preceq$ and $\succeq$ are also used for general partial orders and for monomial orders, but $\succeq$ between symmetric matrices always has this meaning.

For $x \in \mathbb{R}^n$ let $P_x$ be the $n \times n$ matrix whose $(j, k)$ entry is $x_jx_k$. The following hold, with $N = \dfrac{n(n + 1)}{2}$.

1. (The space and the inner product) $\mathrm{Sym}_n(\mathbb{R})$ is a subspace of the vector space $M_{n \times n}$ of $n \times n$ matrices, and $\langle \cdot, \cdot \rangle$ is an inner product on it.
   - (i) If $A, B \in \mathrm{Sym}_n(\mathbb{R})$, then
     $$
     \begin{aligned}
     \langle A, B \rangle &= \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k} b_{j,k}, \\
     \lVert A \rVert_F^2 &= \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}^2.
     \end{aligned}
     $$
     In particular $\langle A, I_n \rangle = \operatorname{tr} A$.
   - (ii) List in one sequence the $n$ matrices whose $(j, j)$ entry is $1$ and whose other entries are $0$, together with, for each $j < k$, the matrix whose $(j, k)$ and $(k, j)$ entries are $1/\sqrt{2}$ and whose other entries are $0$. This sequence is an orthonormal basis of $\mathrm{Sym}_n(\mathbb{R})$ and has length $N$. Hence $\dim \mathrm{Sym}_n(\mathbb{R}) = N$.
   - (iii) If $x \in \mathbb{R}^n$, then $P_x \succeq O$, $\lVert P_x \rVert_F = \operatorname{tr} P_x = \lVert x \rVert^2$, and for every $A \in \mathrm{Sym}_n(\mathbb{R})$ we have $\langle A, P_x \rangle = q_A(x)$ and $|q_A(x)| \le \lVert A \rVert_F \lVert x \rVert^2$.
2. (Transfer to $\mathbb{R}^N$) Let $E_1, \dots, E_N$ be an orthonormal basis of $\mathrm{Sym}_n(\mathbb{R})$ and let $\Phi : \mathrm{Sym}_n(\mathbb{R}) \to \mathbb{R}^N$ be the function for which the value of $\Phi(X)$ at $k$ is $\langle X, E_k \rangle$. Let $S \subseteq \mathrm{Sym}_n(\mathbb{R})$.
   - (i) (Bijection) $\Phi$ is a bijective linear map, and for all $X$, $Y$ we have $\langle \Phi(X), \Phi(Y) \rangle = \langle X, Y \rangle$ and $\lVert \Phi(X) - \Phi(Y) \rVert = \lVert X - Y \rVert_F$.
   - (ii) (Properties carry over) $S$ is open, closed, bounded, compact, or convex if and only if $\Phi(S)$ is, respectively. We have $\Phi(\operatorname{Int} S) = \operatorname{Int} \Phi(S)$ and $\Phi(\overline{S}) = \overline{\Phi(S)}$. A function $f : S \to \mathbb{R}$ is continuous if and only if $f \circ \Phi^{-1} : \Phi(S) \to \mathbb{R}$ is continuous, and if $S$ is convex, then $f$ is a convex function if and only if $f \circ \Phi^{-1}$ is a convex function.
   - (iii) (Compactness) $S$ is compact if and only if $S$ is closed and bounded. If $S$ is a nonempty compact set and $f : S \to \mathbb{R}$ is continuous, then $f$ has a maximum and a minimum on $S$.
   - (iv) (Continuous functions) If $C \in \mathrm{Sym}_n(\mathbb{R})$, then the function with value $\langle C, X \rangle$ at $X$ is continuous. In particular each entry, $\operatorname{tr}$, and, for a fixed $x \in \mathbb{R}^n$, the function with value $q_X(x)$ are continuous.
   - (v) (Volume) Whether $\Phi(S)$ is Jordan measurable, and the value $\operatorname{vol}(\Phi(S))$ in that case, do not depend on the choice of the orthonormal basis $E_1, \dots, E_N$. When $\Phi(S)$ is Jordan measurable we call $S$ **Jordan measurable** and write $\operatorname{vol}(S) = \operatorname{vol}(\Phi(S))$.
3. (Nearest points and separation) Let $\mathcal{K}$ be a nonempty convex subset of $\mathrm{Sym}_n(\mathbb{R})$ and let $P \in \mathrm{Sym}_n(\mathbb{R})$.
   - (i) If $\mathcal{K}$ is closed, there is exactly one $Q \in \mathcal{K}$ with $\lVert P - Q \rVert_F \le \lVert P - X \rVert_F$ for all $X \in \mathcal{K}$. A point $Q \in \mathcal{K}$ is that point if and only if $\langle P - Q, X - Q \rangle \le 0$ for all $X \in \mathcal{K}$.
   - (ii) If $\mathcal{K}$ is closed and $P \notin \mathcal{K}$, there are $C \in \mathrm{Sym}_n(\mathbb{R})$ with $\lVert C \rVert_F = 1$ and a real number $\rho > 0$ such that $\langle C, X \rangle \le \langle C, P \rangle - \rho$ for all $X \in \mathcal{K}$.
   - (iii) (Supporting hyperplane) If $P \notin \operatorname{Int} \mathcal{K}$, there is $C \in \mathrm{Sym}_n(\mathbb{R})$ with $C \ne O$ such that $\langle C, X \rangle \le \langle C, P \rangle$ for all $X \in \mathcal{K}$.
   - (iv) If $\mathcal{D}$ is also a nonempty convex subset of $\mathrm{Sym}_n(\mathbb{R})$ and $\mathcal{K} \cap \mathcal{D} = \emptyset$, there are $C \in \mathrm{Sym}_n(\mathbb{R})$ with $C \ne O$ and a real number $\beta$ such that $\langle C, X \rangle \le \beta \le \langle C, Y \rangle$ for all $X \in \mathcal{K}$ and $Y \in \mathcal{D}$. If $\mathcal{K}$ and $\mathcal{D}$ are closed and at least one of them is compact, both inequalities can be replaced by $<$.
   - (v) (With a vector attached) Let $m$ be a natural number and let $\mathcal{G} \subseteq \mathrm{Sym}_n(\mathbb{R}) \times \mathbb{R}^m$ satisfy $((1 - \theta)X + \theta Y,\ (1 - \theta)s + \theta t) \in \mathcal{G}$ for all $(X, s), (Y, t) \in \mathcal{G}$ and all $\theta$ with $0 \le \theta \le 1$. If $(P, r) \in \mathrm{Sym}_n(\mathbb{R}) \times \mathbb{R}^m$ and $(P, r) \notin \mathcal{G}$, there are $C \in \mathrm{Sym}_n(\mathbb{R})$ and $c \in \mathbb{R}^m$ with $C \ne O$ or $c \ne 0_{\mathbb{R}^m}$ such that $\langle C, X \rangle + \langle c, s \rangle \le \langle C, P \rangle + \langle c, r \rangle$ for all $(X, s) \in \mathcal{G}$.
4. (A closed convex cone) $O \in \mathrm{Sym}_n^+(\mathbb{R})$, and if $A, B \succeq O$ and $c \ge 0$, then $A + B \succeq O$ and $cA \succeq O$. The set $\mathrm{Sym}_n^+(\mathbb{R})$ is convex and closed, and its interior is the set of all positive definite symmetric matrices. If $A \succeq O$ and $-A \succeq O$, then $A = O$.
5. (Sign of the inner product and self-duality)
   - (i) If $A, B \succeq O$, then $\langle A, B \rangle = \lVert \sqrt{A}\sqrt{B} \rVert_F^2 \ge 0$. We have $\langle A, B \rangle = 0$ if and only if $AB = O$.
   - (ii) If $A$ is positive definite, $B \succeq O$ and $B \ne O$, then $\langle A, B \rangle > 0$.
   - (iii) (Self-duality) For $A \in \mathrm{Sym}_n(\mathbb{R})$, we have $A \succeq O$ if and only if $\langle A, B \rangle \ge 0$ for all $B \in \mathrm{Sym}_n^+(\mathbb{R})$.
6. (Entries and trace) Let $A \succeq O$.
   - (i) For all $j$, $k$ we have $a_{j,j} \ge 0$ and $a_{j,k}^2 \le a_{j,j}a_{k,k}$. Hence if $a_{j,j} = 0$, all entries in the $j$-th row and the $j$-th column of $A$ are $0$.
   - (ii) $\lVert A \rVert_F \le \operatorname{tr} A$. In particular, if $\operatorname{tr} A = 0$, then $A = O$.
   - (iii) (Compact slices) If $t \ge 0$, then $\{X \in \mathrm{Sym}_n^+(\mathbb{R}) : \operatorname{tr} X = t\}$ is a compact convex set containing $\dfrac{t}{n}I_n$. The set of all $X \in \mathrm{Sym}_n^+(\mathbb{R})$ whose diagonal entries are all $1$ is also a compact convex set, and it contains $I_n$.
7. (Congruence and Gram matrices)
   - (i) If $m$ is a natural number, $M$ is an $n \times m$ matrix and $A \succeq O$, then $M^TAM \in \mathrm{Sym}_m^+(\mathbb{R})$. If $m = n$ and $M$ is invertible, then for $A \in \mathrm{Sym}_n(\mathbb{R})$ we have $A \succeq O$ if and only if $M^TAM \succeq O$.
   - (ii) For $A \in \mathrm{Sym}_n(\mathbb{R})$, we have $A \succeq O$ if and only if there is a sequence of vectors $v_1, \dots, v_n$ of $\mathbb{R}^n$ with $a_{j,k} = \langle v_j, v_k \rangle$ for all $j$, $k$. If $A \succeq O$, the columns of $\sqrt{A}$ are such a sequence. In that case $a_{j,j} = \lVert v_j \rVert^2$.
8. (The order) Let $A, B, C, D \in \mathrm{Sym}_n(\mathbb{R})$ and $c \ge 0$.
   - (i) $A \succeq A$. If $A \succeq B$ and $B \succeq C$, then $A \succeq C$. If $A \succeq B$ and $B \succeq A$, then $A = B$.
   - (ii) If $A \succeq B$ and $C \succeq D$, then $A + C \succeq B + D$ and $cA \succeq cB$. If $M$ is an $n \times m$ matrix, then $M^TAM \succeq M^TBM$.
   - (iii) If $A \succeq B$ and $C \succeq O$, then $\langle A, C \rangle \ge \langle B, C \rangle$.
   - (iv) If $n \ge 2$, there are $A$, $B$ with neither $A \succeq B$ nor $B \succeq A$. If $n = 1$, then $A \succeq B$ if and only if $a_{1,1} \ge b_{1,1}$.
9. (The largest eigenvalue) Let $A \in \mathrm{Sym}_n(\mathbb{R})$.
   - (i) $\lambda^\downarrow_1(A)$ is the maximum of the values $\langle A, X \rangle$ over all $X$ with $X \succeq O$ and $\operatorname{tr} X = 1$. If $v$ is a unit eigenvector for $\lambda^\downarrow_1(A)$, the value is attained at $X = P_v$.
   - (ii) For a real number $t$, we have $tI_n \succeq A$ if and only if $\lambda^\downarrow_1(A) \le t$, and $A \succeq tI_n$ if and only if $t \le \lambda^\downarrow_n(A)$.
   - (iii) The function $\mathrm{Sym}_n(\mathbb{R}) \to \mathbb{R}$ with value $\lambda^\downarrow_1(A)$ at $A$ is a convex function, and $|\lambda^\downarrow_1(A) - \lambda^\downarrow_1(B)| \le \lVert A - B \rVert_F$ for all $A, B \in \mathrm{Sym}_n(\mathbb{R})$. In particular this function is continuous.
:::

## 직관

대칭행렬은 대각선과 그 위쪽의 수 $\dfrac{n(n + 1)}{2}$개로 정해집니다. 그러니 대칭행렬 하나는 그만큼의 좌표를 가진 점으로 볼 수 있습니다. 다만 대각선 밖의 수는 두 번씩 나타나므로, 그 자리의 좌표에 $\sqrt{2}$를 곱해 두어야 점 사이의 거리와 행렬 사이의 거리가 맞습니다. (2)와 (3)은 이렇게 맞춘 뒤에는 $\mathbb{R}^N$에서 증명한 정리를 다시 증명할 필요가 없다고 말합니다. $\mathbb{R}^N$의 벡터 $a$가 하던 일을 대칭행렬 $C$가 맡고, $\langle a, x \rangle$ 대신 $\operatorname{tr}(CX)$를 씁니다.

조건 $A \succeq O$는 방향 $x$마다 하나씩 있는 부등식 $\langle A, P_x \rangle \ge 0$을 모두 모은 것입니다. 부등식 하나는 원점을 지나는 반공간 하나이고, 준정부호 뿔은 그 반공간들의 교집합입니다. 그래서 볼록이고 닫혀 있습니다. $n \ge 2$이면 방향이 무한히 많아 뿔의 옆면이 둥글게 휩니다. 부등식 유한 개로 정한 다면체와 달라지는 곳이 여기입니다.

실수 두 개의 곱은 둘이 모두 $0$ 이상일 때 $0$ 이상입니다. (5)는 준정부호 행렬 사이에서 내적이 같은 일을 한다고 말합니다. 게다가 준정부호 행렬 모두와 내적이 $0$ 이상인 대칭행렬은 준정부호 행렬뿐입니다. 뿔이 자기 자신의 쌍대라는 말은 이 뜻입니다.

순서 $\succeq$는 실수의 순서와 닮았지만, $n \ge 2$이면 비교되지 않는 두 행렬이 있습니다. 한 방향에서는 $A$의 이차형식이 크고 다른 방향에서는 $B$의 이차형식이 클 수 있기 때문입니다.

## 증명

:::idea
성분으로 쓴 내적의 식에서 정규직교 기저를 읽어 내고, 그 좌표로 $\mathbb{R}^N$과의 전단사 $\Phi$를 만든다. $\Phi$가 선형이고 내적과 거리를 보존하므로 위상, 볼록성, 분리 정리, 부피가 옮겨진다. 나머지는 $\langle A, P_x \rangle = q_A(x)$와 제곱근 $\sqrt{A}$를 쓴 계산이다.
:::

:::hint
(3)은 $\mathbb{R}^N$의 벡터 $a$마다 $a = \Phi(C)$인 $C$가 있고 $\langle a, \Phi(X) \rangle = \langle C, X \rangle$라는 것만 쓰면 됩니다.
:::

:::hint
(5)의 (i)에서는 $M = \sqrt{A}\sqrt{B}$로 두고 $\operatorname{tr}(M^TM)$을 계산해 봅니다.
:::

:::hint
(4)의 내부는 (1)의 (iii)의 어림 $|q_C(x)| \le \lVert C \rVert_F \lVert x \rVert^2$로 다룹니다. $A$를 조금 바꾸면 $q_A(x)$는 $\lVert x \rVert^2$의 작은 배수만큼만 바뀝니다.
:::

:::proof
**(1)의 증명.** 영행렬은 대칭이고, 자기수반사상과 대칭행렬의 (5)에 의해 대칭행렬의 합과 스칼라배는 대칭이므로 $\mathrm{Sym}_n(\mathbb{R})$는 $M_{n \times n}$의 부분공간이다. $A$가 대칭이면 $\operatorname{tr}(AB) = \operatorname{tr}(A^TB)$이므로 $\langle A, B \rangle$는 [[inner-product-examples|내적의 예]]의 (2)의 프로베니우스 내적을 부분공간에 제한한 것이다. [[inner-product-space|내적과 내적공간]]의 (4)에 의해 이것은 내적이고, 그 노름은 $\sqrt{\operatorname{tr}(A^TA)} = \lVert A \rVert_F$이다.

(i) 첫 식은 내적의 예의 (2)의 이중 합이고, $B = A$로 두면 둘째 식이다. $B = I_n$으로 두면 $AI_n = A$이므로 $\langle A, I_n \rangle = \operatorname{tr} A$이다.

(ii) $j$번째 대각성분만 $1$인 행렬을 $D_j$, $j < k$에서 $(j, k)$ 성분과 $(k, j)$ 성분만 $1/\sqrt{2}$인 행렬을 $F_{j,k}$라 하자. 모두 대칭이다. (i)에 의해 모든 $A \in \mathrm{Sym}_n(\mathbb{R})$에서 $\langle A, D_j \rangle = a_{j,j}$이고 $\langle A, F_{j,k} \rangle = \dfrac{1}{\sqrt{2}}(a_{j,k} + a_{k,j}) = \sqrt{2}\,a_{j,k}$이다. $A$에 이 행렬들을 넣으면 같은 행렬끼리의 내적은 $1$이고 서로 다른 행렬끼리의 내적은 $0$이므로, 이 행렬들은 [[orthonormal-list|정규직교 열]]을 이룬다. 또 대칭행렬 $A$는 성분을 비교하면
$$
A = \sum_{j=1}^{n} a_{j,j}D_j + \sum_{k=1}^{n} \sum_{j=1}^{k-1} \sqrt{2}\,a_{j,k}F_{j,k}
$$
이므로(항이 없는 합은 영행렬이다) 이 열은 $\mathrm{Sym}_n(\mathbb{R})$를 생성한다. 정규직교 기저의 (6)에 의해 이 열은 $\mathrm{Sym}_n(\mathbb{R})$의 정규직교 기저이다. $j < k$인 짝은 $\dfrac{n(n - 1)}{2}$개이므로 길이는 $n + \dfrac{n(n - 1)}{2} = N$이고, 이것이 차원이다.

(iii) $x_jx_k = x_kx_j$이므로 $P_x$는 대칭이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $P_xy$의 $j$에서의 값은 $x_j\langle x, y \rangle$이므로 $q_{P_x}(y) = \langle x, y \rangle^2 \ge 0$이고, 따라서 $P_x \succeq O$이다. (i)에 의해 $\lVert P_x \rVert_F^2 = \sum_{j=1}^{n} \sum_{k=1}^{n} x_j^2x_k^2 = \lVert x \rVert^4$이고 $\operatorname{tr} P_x = \sum_{j=1}^{n} x_j^2 = \lVert x \rVert^2$이다. 또
$$
\begin{aligned}
\langle A, P_x \rangle &= \sum_{j=1}^{n} \Bigl(\sum_{k=1}^{n} a_{j,k}x_k\Bigr)x_j \\
&= \langle Ax, x \rangle = q_A(x)
\end{aligned}
$$
이다. 내적 $\langle \cdot, \cdot \rangle$에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면 $|q_A(x)| \le \lVert A \rVert_F \lVert P_x \rVert_F = \lVert A \rVert_F \lVert x \rVert^2$이다.

**(2)의 증명.** (i) 정규직교 기저의 (2)에 의해 $\Phi(X)$는 $X$의 좌표벡터이다. 내적이 첫 자리에서 선형이므로 $\Phi$는 선형이고, 기저의 정의에 의해 좌표가 $t_1, \dots, t_N$인 원소가 정확히 하나씩 있으므로 $\Phi$는 전단사이다. 정규직교 기저의 (3)에 의해 $\langle \Phi(X), \Phi(Y) \rangle = \langle X, Y \rangle$이고, 따라서 $\lVert \Phi(X) - \Phi(Y) \rVert = \lVert \Phi(X - Y) \rVert = \lVert X - Y \rVert_F$이다. $\mathbb{R}^N$의 유클리드 거리가 거리의 조건을 만족하고 $\Phi$가 단사이므로, $\lVert X - Y \rVert_F$도 $\mathrm{Sym}_n(\mathbb{R})$ 위의 거리이다. 곧 $\Phi$는 [[rn-identifications-and-concatenation|거리를 보존하는 전단사]]이다. 아래에서 이 항목의 (1)을 "옮김 정리"라 부른다.

(ii) 열림과 닫힘은 옮김 정리의 (iii), 콤팩트는 (iv)이다. 옮김 정리의 (ii)에 의해 $S \subseteq B(P, r)$인 것은 정확히 $\Phi(S) \subseteq B(\Phi(P), r)$인 것이므로 유계도 옮겨진다. $U$가 $S$에 포함되는 열린집합인 것은 정확히 $\Phi(U)$가 $\Phi(S)$에 포함되는 열린집합인 것이고, $S$를 품는 닫힌집합도 같으므로, [[interior-and-closure|내부와 폐포]]도 옮겨진다. $\Phi$를 $S$에서 $\Phi(S)$로의 함수로 보아도 거리를 보존하는 전단사이므로 연속은 옮김 정리의 (vi)이다. $\Phi$와 $\Phi^{-1}$은 선형이므로 볼록집합의 (2)의 (iii)에 의해 볼록집합이 옮겨지고, 볼록함수의 (2)의 (iii)에 의해 볼록함수가 옮겨진다.

(iii) (ii)와 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에서 첫 문장이 나온다. 둘째 문장은 같은 정리의 (4)를 콤팩트 집합 $\Phi(S)$ 위의 연속함수 $f \circ \Phi^{-1}$에 쓴 것이다.

(iv) 코시–슈바르츠 부등식에 의해 $|\langle C, X \rangle - \langle C, Y \rangle| \le \lVert C \rVert_F \lVert X - Y \rVert_F$이므로 이 함수는 [[lipschitz-map|립시츠 사상]]이고 연속이다. (1)과 그 증명에 의해 $\operatorname{tr} X = \langle I_n, X \rangle$, $q_X(x) = \langle P_x, X \rangle$이고, 성분은 $x_{j,j} = \langle D_j, X \rangle$와 $x_{j,k} = \dfrac{1}{\sqrt{2}}\langle F_{j,k}, X \rangle$ ($j < k$)이므로 모두 이 꼴이다.

(v) $\Phi'$을 다른 정규직교 기저로 만든 전단사라 하자. $R = \Phi' \circ \Phi^{-1} : \mathbb{R}^N \to \mathbb{R}^N$은 (i)에 의해 선형이고 내적을 보존하므로 [[orthogonal-map|직교사상]]이다. [[orthogonal-matrix|직교행렬]]의 (2)의 (사)와 (5)에 의해 그 행렬 $[R]$는 직교행렬이고 $|\det [R]| = 1$이다. $\Phi'(S) = R(\Phi(S))$이므로, [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 $\Phi(S)$가 조르당 가측이면 $\Phi'(S)$도 조르당 가측이고 부피가 같다. $\Phi$와 $\Phi'$을 바꾸면 거꾸로도 성립한다.

**(3)의 증명.** (2)의 $\Phi$를 하나 잡는다. $\mathbb{R}^N$의 원소는 모두 $a = \Phi(C)$의 꼴이고 $\langle a, \Phi(X) \rangle = \langle C, X \rangle$, $\lVert a \rVert = \lVert C \rVert_F$이다. $\Phi(\mathcal{K})$는 $\mathbb{R}^N$의 공집합이 아닌 볼록집합이고, $\mathcal{K}$가 닫힌집합이면 닫힌집합이다. 그러므로 (i)은 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (1)과 (2), (ii)는 [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (2), (iii)은 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)를 $\Phi(\mathcal{K})$와 $\Phi(P)$에 쓴 것이다. (iii)에서는 $\Phi(P) \notin \operatorname{Int} \Phi(\mathcal{K})$라는 것을 (2)의 (ii)에서 얻는다. (iv)의 첫 문장은 [[separation-of-disjoint-convex-sets|서로소인 볼록집합의 분리]]의 (1)이다. 둘째 문장은 [[strict-separation-theorem|엄격한 분리]]의 (2)와 [[half-space|초평면과 반공간]]의 (4)의 (ii)이고, 엄격하게 분리하는 벡터는 영벡터가 아니므로 $C \ne O$이다.

(v) $(X, s)$에서의 값이 이어 붙인 벡터 $\Phi(X) \frown s$인 함수 $\Psi : \mathrm{Sym}_n(\mathbb{R}) \times \mathbb{R}^m \to \mathbb{R}^{N+m}$은 ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기의 (4)의 (i)과 위 (2)의 (i)에 의해 전단사이고, 그 (4)의 (ii)에 의해 합과 스칼라배를 자리마다 옮긴다. 따라서 $\Psi(\mathcal{G})$는 $\mathbb{R}^{N+m}$의 볼록집합이고 $\Psi(P, r) \notin \Psi(\mathcal{G})$이다. 특히 $\Psi(P, r)$은 $\Psi(\mathcal{G})$의 내부에 들지 않으므로, 받침 초평면 정리의 (2)에 의해 $a \ne 0_{\mathbb{R}^{N+m}}$이 있어 모든 $z \in \Psi(\mathcal{G})$에서 $\langle a, z \rangle \le \langle a, \Psi(P, r) \rangle$이다($\mathcal{G} = \emptyset$이면 아무 $a \ne 0_{\mathbb{R}^{N+m}}$이나 된다). $a = \Phi(C) \frown c$로 쓰면 $C \ne O$이거나 $c \ne 0_{\mathbb{R}^m}$이고, 그 (4)의 (iii)에 의해 $\langle a, \Psi(X, s) \rangle = \langle C, X \rangle + \langle c, s \rangle$이므로 결론을 얻는다.

**(4)의 증명.** $q_O(x) = 0$이므로 $O \succeq O$이다. $A, B \succeq O$이고 $c \ge 0$이면 쌍선형 형식과 이차형식의 (3)에 의해 $q_{A+B}(x) = q_A(x) + q_B(x) \ge 0$이고 $q_{cA}(x) = cq_A(x) \ge 0$이다. $0 \le t \le 1$이면 $(1 - t)A + tB$도 이 두 사실에 의해 양의 준정부호이므로 $\mathrm{Sym}_n^+(\mathbb{R})$는 볼록이다. $A \succeq O$이고 $-A \succeq O$이면 양의 정부호 행렬의 (2)의 (ii)와 (iv)에 의해 $A = O$이다.

닫힌집합임을 보인다. $A \in \mathrm{Sym}_n(\mathbb{R})$가 양의 준정부호가 아니면 $q_A(x) < 0$인 $x$가 있고, $x \ne 0_{\mathbb{R}^n}$이다. $r = -q_A(x)\lVert x \rVert^{-2} > 0$으로 두면, $\lVert B - A \rVert_F < r$인 $B$에서 (1)의 (iii)에 의해 $q_B(x) = q_A(x) + q_{B-A}(x) < q_A(x) + r\lVert x \rVert^2 = 0$이다. 곧 여집합이 열린집합이다.

내부를 구한다. $A$가 양의 정부호이면 $\mu = \lambda^\downarrow_n(A)$는 $A$의 고윳값이므로 양의 정부호 행렬의 (3)의 (i)에 의해 $\mu > 0$이고, 크기순 고윳값의 (3)에 의해 모든 $x$에서 $q_A(x) \ge \mu\lVert x \rVert^2$이다. $\lVert B - A \rVert_F < \mu$이면 $q_B(x) \ge \mu\lVert x \rVert^2 - \lVert B - A \rVert_F\lVert x \rVert^2 \ge 0$이므로 $B \succeq O$이다. [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 $A$는 내부의 점이다. 거꾸로 $A$가 내부의 점이면 $\lVert B - A \rVert_F < r$인 모든 $B$가 양의 준정부호인 $r > 0$이 있다. $s = \dfrac{r}{2\sqrt{n}}$로 두면 $\lVert sI_n \rVert_F = s\sqrt{n} < r$이므로 $A - sI_n \succeq O$이고, $x \ne 0_{\mathbb{R}^n}$이면 $q_A(x) = q_{A - sI_n}(x) + s\lVert x \rVert^2 > 0$이다. 곧 $A$는 양의 정부호이다.

**(5)의 증명.** (i) $M = \sqrt{A}\sqrt{B}$로 두면 $\sqrt{A}$와 $\sqrt{B}$가 대칭이므로 $M^T = \sqrt{B}\sqrt{A}$이고
$$
\begin{aligned}
\lVert M \rVert_F^2 &= \operatorname{tr}(\sqrt{B}\sqrt{A}\sqrt{A}\sqrt{B}) \\
&= \operatorname{tr}(\sqrt{B}\,A\sqrt{B}) \\
&= \operatorname{tr}(A\sqrt{B}\sqrt{B}) = \langle A, B \rangle
\end{aligned}
$$
이다. 셋째 등호는 [[trace-of-product|곱의 대각합]]의 (1)이다. 따라서 $\langle A, B \rangle \ge 0$이다. $\langle A, B \rangle = 0$이면 $\sqrt{A}\sqrt{B} = O$이고 $AB = \sqrt{A}(\sqrt{A}\sqrt{B})\sqrt{B} = O$이다. 거꾸로 $AB = O$이면 $\langle A, B \rangle = \operatorname{tr} O = 0$이다.

(ii) (i)에 의해 $\langle A, B \rangle \ge 0$이고, $\langle A, B \rangle = 0$이면 $AB = O$이다. 양의 정부호 행렬의 (6)의 (i)에 의해 $A$는 가역이므로 $B = A^{-1}(AB) = O$가 되어 가정에 어긋난다.

(iii) $A \succeq O$이면 (i)에 의해 조건이 성립한다. 거꾸로 조건이 성립하면 $x \in \mathbb{R}^n$마다 $B = P_x$로 두어 (1)의 (iii)에 의해 $q_A(x) = \langle A, P_x \rangle \ge 0$이다.

**(6)의 증명.** (i) $e_1, \dots, e_n$을 [[standard-basis|표준기저]]라 하자. 쌍선형 형식과 이차형식의 (1)에 의해 $\langle Ae_k, e_j \rangle = a_{j,k}$이므로 $a_{j,j} = q_A(e_j) \ge 0$이고, 양의 정부호 행렬의 (5)의 (i)에 의해 $a_{j,k}^2 \le a_{k,k}a_{j,j}$이다. $a_{j,j} = 0$이면 모든 $k$에서 $a_{j,k} = 0$이고 대칭성에 의해 $a_{k,j} = 0$이다.

(ii) (i)에 의해
$$
\begin{aligned}
\lVert A \rVert_F^2 &= \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}^2 \\
&\le \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,j}a_{k,k} = (\operatorname{tr} A)^2
\end{aligned}
$$
이고 $\operatorname{tr} A \ge 0$이므로 $\lVert A \rVert_F \le \operatorname{tr} A$이다.

(iii) 첫 집합을 $\mathcal{T}_t$라 하자. $\operatorname{tr}\bigl(\tfrac{t}{n}I_n\bigr) = t$이고 $\tfrac{t}{n}I_n \succeq O$이다. $\operatorname{tr}$이 선형이고 $\mathrm{Sym}_n^+(\mathbb{R})$가 볼록이므로 $\mathcal{T}_t$는 볼록이다. (2)의 (iv)에 의해 $\operatorname{tr}$이 연속이므로 $\operatorname{tr} X = t$인 $X$ 전체는 닫힌집합이고, (4)에 의해 $\mathcal{T}_t$는 닫힌집합이다. (ii)에 의해 $X \in \mathcal{T}_t$이면 $\lVert X \rVert_F \le t$이므로 유계이다. (2)의 (iii)에 의해 $\mathcal{T}_t$는 콤팩트이다. 대각성분이 모두 $1$인 $X \succeq O$ 전체는 $\mathcal{T}_n$에 포함되므로 유계이고, 대각성분이 연속이고 선형인 함수이므로 같은 까닭으로 볼록인 닫힌집합이다.

**(7)의 증명.** (i) 쌍선형 형식과 이차형식의 (5)에 의해 $M^TAM$은 대칭이고 $q_{M^TAM}(y) = q_A(My) \ge 0$이다. $M$이 가역이고 $M^TAM \succeq O$이면 $x \in \mathbb{R}^n$마다 $y = M^{-1}x$로 두어 $q_A(x) = q_{M^TAM}(y) \ge 0$이다.

(ii) $A \succeq O$이면 $V = \sqrt{A}$에 대하여 $V^TV = \sqrt{A}\sqrt{A} = A$이고, 표준내적의 (5)에 의해 $V$의 열 $v_1, \dots, v_n$이 $a_{j,k} = \langle v_j, v_k \rangle$를 만족한다. 거꾸로 그런 열이 있으면 $v_k$를 $k$번째 열로 하는 행렬 $V$에 대하여 $A = V^TV$이고, 양의 정부호 행렬의 (9)에 의해 $A \succeq O$이다. 어느 경우나 $j = k$로 두면 $a_{j,j} = \lVert v_j \rVert^2$이다.

**(8)의 증명.** (i) $A - A = O$, $A - C = (A - B) + (B - C)$이고 $B - A = -(A - B)$이므로 셋 다 (4)에서 나온다. (ii) $(A + C) - (B + D) = (A - B) + (C - D)$와 $cA - cB = c(A - B)$에는 (4)를, $M^TAM - M^TBM = M^T(A - B)M$에는 (7)의 (i)을 쓴다. (iii) $\langle A, C \rangle - \langle B, C \rangle = \langle A - B, C \rangle \ge 0$은 (5)의 (i)이다. (iv) $n \ge 2$이면 (1)의 증명의 $D_1$과 $D_2$를 $A$와 $B$로 둔다. $q_{A-B}(e_1) = 1$이고 $q_{A-B}(e_2) = -1$이므로 $A - B$도 $B - A$도 양의 준정부호가 아니다. $n = 1$이면 $q_{A-B}(x) = (a_{1,1} - b_{1,1})x_1^2$이다.

**(9)의 증명.** $\lambda = \lambda^\downarrow_1(A)$로 두자. (ii) 크기순 고윳값의 (3)에 의해 $\lVert x \rVert = 1$인 $x$에서 $q_A(x)$의 최댓값은 $\lambda$이고 최솟값은 $\lambda^\downarrow_n(A)$이다. $q_{tI_n - A}(x) = t\lVert x \rVert^2 - q_A(x)$이고 $q_{tI_n - A}(cx) = c^2q_{tI_n - A}(x)$이므로 부호는 단위벡터에서만 보면 된다. 따라서 $tI_n \succeq A$인 것은 정확히 모든 단위벡터 $x$에서 $q_A(x) \le t$인 것이고, 곧 $\lambda \le t$인 것이다. $A \succeq tI_n$인 것은 같은 방법으로 $t \le \lambda^\downarrow_n(A)$인 것이다.

(i) $X \succeq O$이고 $\operatorname{tr} X = 1$이면 $\lambda I_n \succeq A$이므로 (8)의 (iii)에 의해 $\langle A, X \rangle \le \langle \lambda I_n, X \rangle = \lambda\operatorname{tr} X = \lambda$이다. $v$가 $\lambda$에 속하는 단위 고유벡터이면 (1)의 (iii)에 의해 $P_v \succeq O$, $\operatorname{tr} P_v = 1$이고 $\langle A, P_v \rangle = \langle Av, v \rangle = \lambda$이다.

(iii) $A, B \in \mathrm{Sym}_n(\mathbb{R})$이고 $0 \le t \le 1$이라 하자. $X \succeq O$이고 $\operatorname{tr} X = 1$이면 (i)에 의해
$$
\begin{aligned}
&\langle (1 - t)A + tB, X \rangle \\
&\quad = (1 - t)\langle A, X \rangle + t\langle B, X \rangle \\
&\quad \le (1 - t)\lambda^\downarrow_1(A) + t\lambda^\downarrow_1(B)
\end{aligned}
$$
이고, 왼쪽이 최댓값인 $X$를 넣으면 볼록함수의 부등식이다. 또 $\langle A, X \rangle = \lambda^\downarrow_1(A)$인 그런 $X$를 잡으면 (6)의 (ii)에 의해 $\lVert X \rVert_F \le 1$이므로
$$
\begin{aligned}
&\lambda^\downarrow_1(A) - \lambda^\downarrow_1(B) \\
&\quad \le \langle A, X \rangle - \langle B, X \rangle \\
&\quad = \langle A - B, X \rangle \le \lVert A - B \rVert_F
\end{aligned}
$$
이다. $A$와 $B$를 바꾸어도 같으므로 둘째 부등식을 얻고, 립시츠 사상은 연속이다.
:::

## 예시와 반례

:::example[$n = 1$과 $n = 2$에서 본 뿔]
$n = 1$이면 $\mathrm{Sym}_1(\mathbb{R})$는 실수 하나로 정해지고 $\mathrm{Sym}_1^+(\mathbb{R})$는 $0$ 이상인 수 전체입니다.

$n = 2$이면 $\begin{pmatrix} a & b \\ b & c \end{pmatrix}$가 양의 준정부호인 것은 정확히 $a \ge 0$, $c \ge 0$, $b^2 \le ac$일 때입니다. 필요하다는 것은 (6)의 (i)입니다. 거꾸로 세 부등식이 성립한다고 합시다. $a = 0$이면 $b = 0$이고 이차형식은 $cx_2^2$입니다. $a > 0$이면 이차형식은 $\dfrac{1}{a}\bigl((ax_1 + bx_2)^2 + (ac - b^2)x_2^2\bigr) \ge 0$입니다.

$\mathbb{R}^3$의 좌표를 $u = \dfrac{a + c}{\sqrt{2}}$, $v = \dfrac{a - c}{\sqrt{2}}$, $w = \sqrt{2}\,b$로 잡읍시다. 이것은 세 행렬 $\dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, $\dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $\dfrac{1}{\sqrt{2}}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$로 이루어진 정규직교 기저의 좌표입니다. $ac - b^2 = \dfrac{1}{2}(u^2 - v^2 - w^2)$이므로 뿔은 $\sqrt{v^2 + w^2} \le u$가 됩니다. 축이 $I_2$ 방향인 둥근 아이스크림콘입니다. $u = \dfrac{1}{\sqrt{2}}$인 단면, 곧 대각합이 $1$인 단면은 반지름이 $\dfrac{1}{\sqrt{2}}$인 원판입니다.
:::

:::example[단면 위의 일차함수로 고윳값 읽기]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$이고 $X = \begin{pmatrix} a & b \\ b & c \end{pmatrix} \succeq O$, $a + c = 1$이면
$$
\langle A, X \rangle = 2a + 2c + 2b = 2 + 2b
$$
입니다. $b^2 \le ac \le \dfrac{1}{4}$이므로 $-\dfrac{1}{2} \le b \le \dfrac{1}{2}$이고, 최댓값은 $a = b = c = \dfrac{1}{2}$에서 $3$입니다. 이것이 $A$의 가장 큰 고윳값이고, 최대점은 단위 고유벡터 $v = \dfrac{1}{\sqrt{2}}(1, 1)$로 만든 $P_v$입니다. 최솟값은 $b = -\dfrac{1}{2}$에서 $1$이고, 이것은 가장 작은 고윳값입니다.
:::

:::counterexample[성분의 부호와 준정부호는 다르다]
$A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 성분이 모두 $0$ 이상이지만 $q_A(1, -1) = -2$이므로 $A \succeq O$가 아닙니다. (6)의 (i)로도 알 수 있습니다. 대각성분이 $0$인데 그 행에 $1$이 있습니다. 거꾸로 $\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$은 이차형식이 $(x_1 - x_2)^2$이므로 양의 준정부호이지만 성분 $-1$을 가집니다. $n \ge 2$에서 $\succeq$는 성분마다 비교하는 순서와 어느 쪽으로도 이어지지 않습니다.
:::

:::counterexample[순서가 제곱에서 깨지는 두 행렬]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이라 합시다. $A - B = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \succeq O$이고 $B \succeq O$이므로 $A \succeq B \succeq O$입니다. 그런데
$$
AA - BB = \begin{pmatrix} 4 & 3 \\ 3 & 2 \end{pmatrix}
$$
이고 $3^2 > 4 \cdot 2$이므로 (6)의 (i)에 의해 이 행렬은 양의 준정부호가 아닙니다. $0 \le b \le a$인 실수에서 $b^2 \le a^2$인 것과 다릅니다. $AB = \begin{pmatrix} 2 & 0 \\ 1 & 0 \end{pmatrix}$은 대칭행렬도 아닙니다. 그래서 (5)는 곱 $AB$가 아니라 그 대각합의 부호만 말합니다.
:::

## 확인 질문

:::check[$\mathrm{Sym}_n^+(\mathbb{R})$의 경계는 어떤 행렬로 이루어지는가?]
양의 준정부호이면서 $\det A = 0$인 행렬 전체입니다. (4)에 의해 뿔은 닫힌집합이고 내부는 양의 정부호 행렬 전체이므로, 경계는 양의 준정부호이지만 양의 정부호가 아닌 행렬 전체입니다. 양의 정부호 행렬의 (5)의 (iii)에 의해 양의 준정부호 행렬이 양의 정부호인 것은 정확히 행렬식이 $0$이 아닐 때입니다. $n = 1$이면 경계는 영행렬 하나입니다.
:::

:::check[$A \in \mathrm{Sym}_n(\mathbb{R})$일 때, $X \succeq O$이고 $\operatorname{tr} X = 1$인 $X$에서 $\langle A, X \rangle$의 최솟값은 무엇인가?]
가장 작은 고윳값 $\lambda^\downarrow_n(A)$입니다. (9)의 (ii)에 의해 $A \succeq \lambda^\downarrow_n(A)I_n$이므로 (8)의 (iii)에 의해 $\langle A, X \rangle \ge \lambda^\downarrow_n(A)$이고, $\lambda^\downarrow_n(A)$에 속하는 단위 고유벡터 $v$로 만든 $P_v$에서 등호가 성립합니다.
:::
