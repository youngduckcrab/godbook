---
title: 스펙트럼 반지름과 행렬의 거듭제곱
title_en: Spectral Radius and Powers of a Matrix
aliases: [스펙트럼 반지름과 행렬의 거듭제곱, 겔판트 공식, 올덴버거 정리, Gelfand's formula, Oldenburger's theorem]
kind: theorem
field: linear-algebra
msc: ["15A60", "65F10"]
level: undergrad
summary: 행렬의 거듭제곱이 영행렬로 가는 것은 정확히 스펙트럼 반지름이 1보다 작을 때이고, 그때 어떤 노름이 유도하는 행렬 노름은 1보다 작다. 이것을 슈어 삼각화와 대각행렬로 좌표를 늘이고 줄이는 것만으로 증명하고, 거듭제곱의 노름의 k제곱근이 스펙트럼 반지름으로 수렴한다는 겔판트 공식을 이끌어 낸다. 스펙트럼 반지름이 1보다 크면 유계가 아닌 궤도가 있다.
requires: [order-properties-of-reals, real-number-arithmetic, maximum-of-finite-set, upper-bound-and-supremum, power-of-a-real-number, nth-root, limits-of-nth-roots, geometric-sequence-limit, limit-of-sequence, squeeze-lemma, matrix, complex-field, modulus-of-complex-number, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, eigenvalue-over-a-field, polynomial-of-linear-map-over-a-field, unitary-matrix, conjugate-transpose, complex-schur-triangularization, normed-space, norms-on-finite-dimensional-spaces, lp-space-on-a-set, induced-matrix-norm, spectral-radius, limit-of-matrix-sequence, neumann-series-of-a-matrix]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Norm and Convergence of Matrices, solve_equ_B.tex:212–381; Exercises, solve_equ_B.tex:2500–2507"
    checked: original
    note: "(3)의 하한의 식이 212–216 줄의 정리이고, (1)은 보조정리(226–266 줄)와 그 정리의 증명(268–332 줄)에 있다. 334–381 줄의 정리와 증명은 (2)의 (가), (나), (다)의 동치이고, (라)와 (마)는 그 정리의 진술에 따로 적혀 있지 않지만 증명 속에서 쓰인다. 보조정리의 증명은 QAQ⁻¹ = T 인 위삼각행렬 T 에서 DTD⁻¹ 을 만들고 그 (i, j) 성분을 ε^(i−j)t_ij 로 적는데, j > i 이고 t_ij 가 0 이 아니면 이 수의 절댓값은 ε 이 0 으로 갈 때 한없이 커진다. 켤레의 방향을 바꾸어 D⁻¹TD 로 하면 ε^(j−i)t_ij 가 되어 결론이 나온다. 이 항목은 그 방향으로 쓴다. 출처는 노름과 벡터를 ℝⁿ 에서 말하는데 삼각화에 쓰는 Q 와 고유벡터는 복소일 수 있다. 이 항목은 ℂⁿ 의 노름을 만든 뒤 ℝⁿ 으로 제한하고, 고유벡터를 실수부와 허수부로 나눈다. 연습문제 2500–2507 줄은 스펙트럼 반지름이 1 이상이면 반복이 해로 수렴하지 않는 출발점을 찾으라고 묻는다. (6)과 관계된다."
  - ref: vaes-numerical-analysis
    loc: "Oldenburger's theorem and Gelfand's formula, notes/mainmatter/matrices.typ:690–750"
    checked: original
    note: "첫 명제(693–710 줄)가 (2)의 (가)와 (나)의 동치이고 조르당 표준형으로 증명한다. 같은 명제의 둘째 항목은 거듭제곱의 노름이 한없이 커지는 것이 정확히 스펙트럼 반지름이 1 보다 클 때라고 적는데, 예시 '대각성분이 모두 1인 두 행렬'의 둘째 행렬은 스펙트럼 반지름이 1 이면서 노름이 한없이 커진다. 둘째 명제가 (4)이고 증명은 0 < ε < ρ(A) 인 ε 을 잡으므로 ρ(A) = 0 인 경우는 따로 보아야 한다. 이 항목은 아래 어림을 (3)에서 바로 얻는다."
  - ref: mathlib4-numerical-analysis
    loc: "pow_eNorm_pow_one_div_tendsto_nhds_spectralRadius, Mathlib/Analysis/Normed/Algebra/GelfandFormula.lean:139; pow_norm_pow_one_div_tendsto_nhds_spectralRadius, 같은 파일:164"
    checked: original
    note: "복소 바나흐 대수의 원소에 대한 (4)이다. 행렬에서는 (4)의 K = ℂ 인 경우가 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$는 $\mathbb{R}$이거나 $\mathbb{C}$이고([[normed-space|노름공간]]의 스칼라의 약속), $n$은 자연수, $A$는 $\mathbb{K}$ 위의 $n \times n$ 행렬이다. $\operatorname{spr}(A)$는 [[spectral-radius|스펙트럼 반지름]]의 것이므로 $\mathbb{K} = \mathbb{R}$일 때에도 $\iota(A)$의 고윳값을 모두 본 수이다. $\mathbb{K}^n$ 위의 노름 $N$이 유도하는 행렬 노름 $\lVert A \rVert_N$과 최대 행 합 $\lVert A \rVert_{\mathrm{row}}$는 [[induced-matrix-norm|유도 행렬 노름]]의 것이다. $k$는 정수이고 $A^0 = I_n$이며, 실수의 거듭제곱에서도 $0^0 = 1$이다.

1. (알맞은 노름) $\varepsilon > 0$이라 하자.
   - (i) $\lVert S^{-1}\iota(A)S \rVert_{\mathrm{row}} \le \operatorname{spr}(A) + \varepsilon$인 가역 행렬 $S \in M_{n \times n}(\mathbb{C})$가 있다. $\mathbb{K} = \mathbb{C}$이면 $\iota(A)$를 $A$로 읽는다.
   - (ii) $\lVert A \rVert_N \le \operatorname{spr}(A) + \varepsilon$인 $\mathbb{K}^n$ 위의 노름 $N$이 있다.
2. (거듭제곱이 $O$로 가는 조건) 다음 다섯은 서로 동치이다.
   - (가) $\operatorname{spr}(A) < 1$이다.
   - (나) 모든 $j, l \in \{1, \dots, n\}$에서 $k \to \infty$일 때 $|(A^k)_{j,l}|$이 $0$으로 수렴한다.
   - (다) 모든 $x \in \mathbb{K}^n$과 $j \in \{1, \dots, n\}$에서 $k \to \infty$일 때 $|(A^k x)_j|$가 $0$으로 수렴한다.
   - (라) 실수 $C > 0$과 $0 \le q < 1$인 실수 $q$가 있어, $0$ 이상인 모든 정수 $k$에서 $\lVert A^k \rVert_{\mathrm{row}} \le Cq^k$이다.
   - (마) $\lVert A \rVert_N < 1$인 $\mathbb{K}^n$ 위의 노름 $N$이 있다.

   (나)는 $\mathbb{K}^n$ 위의 어느 노름 $N$에 대해서든 $\lVert A^k \rVert_N$이 $0$으로 수렴한다는 것과 같은 말이고, (다)는 어느 노름 $N$에 대해서든 모든 $x$에서 $N(A^k x)$가 $0$으로 수렴한다는 것과 같은 말이다. $\mathbb{K} = \mathbb{R}$이면 (나)는 0부터 번호가 붙은 행렬열 $(A^k)_{k \ge 0}$이 [[limit-of-matrix-sequence|행렬열의 극한]]의 뜻으로 $O$로 수렴한다는 것이다.
3. (유도 노름의 하한) $\mathbb{K}^n$ 위의 모든 노름 $N$에서 $\operatorname{spr}(A) \le \lVert A \rVert_N$이다. 따라서 $\operatorname{spr}(A)$는 $\mathbb{K}^n$ 위의 노름 $N$이 유도하는 수 $\lVert A \rVert_N$ 전체의 집합의 하한이다.
4. (**겔판트 공식**, Gelfand's formula) $N$이 $\mathbb{K}^n$ 위의 노름이면 모든 자연수 $k$에서 $\operatorname{spr}(A) \le \sqrt[k]{\lVert A^k \rVert_N}$이고
   $$
   \lim_{k \to \infty} \sqrt[k]{\lVert A^k \rVert_N} = \operatorname{spr}(A)
   $$
   이다.
5. ($I_n - A$의 역행렬) $\operatorname{spr}(A) < 1$이면 $I_n - A$는 가역이다. 이때 $\mathbb{K} = \mathbb{R}$이면 [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 뜻으로
   $$
   (I_n - A)^{-1} = \sum_{k=0}^{\infty} A^k
   $$
   이다.
6. (유계가 아닌 궤도) $\operatorname{spr}(A) > 1$이면, $\mathbb{K}^n$ 위의 어느 노름 $N$에 대해서도 $k$번째 항이 $N(A^k x)$인 수열이 유계가 아닌 $x \in \mathbb{K}^n$이 있다. $x$는 $N$과 상관없이 잡을 수 있다.
:::

:::english
Let $\mathbb{K}$ be $\mathbb{R}$ or $\mathbb{C}$ (the convention on scalars in the entry on normed spaces), let $n$ be a natural number, and let $A$ be an $n \times n$ matrix over $\mathbb{K}$. The number $\operatorname{spr}(A)$ is the spectral radius, so that even for $\mathbb{K} = \mathbb{R}$ it takes all eigenvalues of $\iota(A)$ into account. The matrix norm $\lVert A \rVert_N$ induced by a norm $N$ on $\mathbb{K}^n$ and the maximum row sum $\lVert A \rVert_{\mathrm{row}}$ are as in the entry on induced matrix norms. The letter $k$ denotes an integer, $A^0 = I_n$, and $0^0 = 1$ for powers of real numbers as well.

1. (A suitable norm) Let $\varepsilon > 0$.
   - (i) There is an invertible matrix $S \in M_{n \times n}(\mathbb{C})$ with $\lVert S^{-1}\iota(A)S \rVert_{\mathrm{row}} \le \operatorname{spr}(A) + \varepsilon$. If $\mathbb{K} = \mathbb{C}$, read $\iota(A)$ as $A$.
   - (ii) There is a norm $N$ on $\mathbb{K}^n$ with $\lVert A \rVert_N \le \operatorname{spr}(A) + \varepsilon$.
2. (When the powers tend to $O$) The following five are equivalent.
   - (a) $\operatorname{spr}(A) < 1$.
   - (b) For all $j, l \in \{1, \dots, n\}$, $|(A^k)_{j,l}|$ converges to $0$ as $k \to \infty$.
   - (c) For all $x \in \mathbb{K}^n$ and $j \in \{1, \dots, n\}$, $|(A^k x)_j|$ converges to $0$ as $k \to \infty$.
   - (d) There are a real number $C > 0$ and a real number $q$ with $0 \le q < 1$ such that $\lVert A^k \rVert_{\mathrm{row}} \le Cq^k$ for every integer $k \ge 0$.
   - (e) There is a norm $N$ on $\mathbb{K}^n$ with $\lVert A \rVert_N < 1$.

   Condition (b) says the same as the convergence of $\lVert A^k \rVert_N$ to $0$ for any one norm $N$ on $\mathbb{K}^n$, and condition (c) says the same as the convergence of $N(A^k x)$ to $0$ for every $x$, for any one norm $N$. If $\mathbb{K} = \mathbb{R}$, condition (b) says that the sequence of matrices $(A^k)_{k \ge 0}$ indexed from zero converges to $O$ in the sense of the entry on limits of sequences of matrices.
3. (A lower bound for induced norms) For every norm $N$ on $\mathbb{K}^n$ we have $\operatorname{spr}(A) \le \lVert A \rVert_N$. Hence $\operatorname{spr}(A)$ is the infimum of the set of all numbers $\lVert A \rVert_N$ induced by norms $N$ on $\mathbb{K}^n$.
4. (**Gelfand's formula**) If $N$ is a norm on $\mathbb{K}^n$, then $\operatorname{spr}(A) \le \sqrt[k]{\lVert A^k \rVert_N}$ for every natural number $k$, and
   $$
   \lim_{k \to \infty} \sqrt[k]{\lVert A^k \rVert_N} = \operatorname{spr}(A).
   $$
5. (The inverse of $I_n - A$) If $\operatorname{spr}(A) < 1$, then $I_n - A$ is invertible. In this case, if $\mathbb{K} = \mathbb{R}$, then
   $$
   (I_n - A)^{-1} = \sum_{k=0}^{\infty} A^k
   $$
   in the sense of the entry on the Neumann series of a matrix whose powers tend to the zero matrix.
6. (An unbounded orbit) If $\operatorname{spr}(A) > 1$, there is an $x \in \mathbb{K}^n$ such that for every norm $N$ on $\mathbb{K}^n$ the sequence with $k$th term $N(A^k x)$ is unbounded. The vector $x$ can be chosen independently of $N$.
:::

## 직관

$1 \times 1$ 행렬 $\begin{pmatrix} a \end{pmatrix}$에서는 $|a| < 1$인지만 보면 $a^k$이 $0$으로 가는지 알 수 있습니다. 행렬에서는 어떤 수가 이 일을 할까요? 노름은 답이 되지 못합니다. $\lVert A \rVert_N < 1$이면 충분하지만, 노름이 $1$보다 커도 거듭제곱은 $0$으로 갈 수 있고, 노름을 바꾸면 수도 달라집니다. 스펙트럼 반지름은 노름을 고르지 않아도 정해지고, $1$보다 작은지가 필요충분조건이 됩니다.

어려운 방향은 고윳값이 모두 작을 때 노름도 작게 만드는 것입니다. 위삼각행렬에서 문제가 되는 것은 대각선 위의 큰 성분입니다. $k$번째 좌표의 단위를 $\delta^k$으로 바꾸면 대각성분은 그대로이고 $(j, k)$ 성분은 $\delta^{k-j}$배가 됩니다. $\delta$를 작게 잡으면 대각선 위의 성분을 원하는 만큼 줄일 수 있습니다. 좌표의 단위를 바꾸는 것은 노름을 바꾸는 것이므로, 스펙트럼 반지름에 얼마든지 가까운 유도 노름이 생깁니다.

겔판트 공식은 노름을 바꾸지 않고도 같은 수를 읽어 내는 방법입니다. 어떤 노름으로 재든 $\lVert A^k \rVert_N$은 상수배를 빼면 $\operatorname{spr}(A)^k$보다 조금 빠르거나 같은 정도로 자라고, $k$제곱근을 하면 상수가 $1$로 가서 사라집니다.

## 증명

:::idea
슈어 삼각화로 위삼각행렬로 옮기고 대각행렬 $\operatorname{diag}(\delta, \delta^2, \dots, \delta^n)$으로 한 번 더 좌표를 바꿔 (1)을 얻는다. (2)는 (가) → (마) → (라) → (나) → (다) → (가)의 순서로 보인다. 마지막 단계에서는 고유벡터를 쓰는데, 실행렬이면 고유벡터를 실수부와 허수부로 나눈다. (3)과 (4)는 $A$를 양수로 나눈 행렬에 (2)를 써서 얻는다.
:::

:::hint
$U$가 위삼각행렬이고 $D = \operatorname{diag}(\delta, \delta^2, \dots, \delta^n)$일 때 $D^{-1}UD$의 $(j, k)$ 성분을 적어 보세요.
:::

:::hint
$\lVert A \rVert_N < c < \operatorname{spr}(A)$라면 $c^{-1}A$의 노름과 스펙트럼 반지름은 각각 $1$보다 클까요, 작을까요?
:::

:::proof
$\mathbb{K} = \mathbb{C}$일 때에는 $\iota(A)$를 $A$로, $\iota(x)$를 $x$로 읽는다. $\mathbb{K} = \mathbb{R}$이면 $\iota(A^k) = \iota(A)^k$이고 $\iota(A^k x) = \iota(A)^k\iota(x)$이다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)). $s = \operatorname{spr}(A)$로 쓴다.

**(1).** (i) [[complex-schur-triangularization|슈어 삼각화]]의 (2), (3)에 의해 $\iota(A) = QUQ^*$인 유니터리 행렬 $Q$와 위삼각행렬 $U$가 있고 $U$의 대각성분은 모두 $\iota(A)$의 고윳값이다. 따라서 모든 $j$에서 $|u_{j,j}| \le s$이다. 또 $Q^* = Q^{-1}$이다([[unitary-matrix|유니터리 행렬]]의 (2)). $n = 1$이면 $c = 0$으로, $n \ge 2$이면 $c$를 $j < k$인 $|u_{j,k}|$ 가운데 가장 큰 수로 두고
$$
\delta = \min\Bigl\{1,\ \frac{\varepsilon}{nc + 1}\Bigr\}
$$
이라 하자. $0 < \delta \le 1$이다. $D = \operatorname{diag}(\delta, \delta^2, \dots, \delta^n)$은 대각성분이 $0$이 아닌 대각행렬이므로 가역이고 $D^{-1} = \operatorname{diag}(\delta^{-1}, \dots, \delta^{-n})$이다. $S = QD$로 두면 $S$는 가역이고
$$
\begin{aligned}
S^{-1}\iota(A)S &= D^{-1}Q^{-1}\iota(A)QD \\
&= D^{-1}UD
\end{aligned}
$$
이다. 이 행렬의 $(j, k)$ 성분은 $\delta^{-j}u_{j,k}\delta^k$이다. 그것은 $k < j$이면 $0$, $k = j$이면 $u_{j,j}$이고, $k > j$이면 $k - j \ge 1$이고 $\delta \le 1$이므로 절댓값이 $\delta^{k-j}|u_{j,k}| \le \delta c$ 이하이다. 한 행에서 $k > j$인 $k$는 $n - 1$개 이하이므로 모든 행의 절댓값의 합은
$$
\begin{aligned}
s + (n - 1)\delta c &\le s + \frac{nc}{nc + 1}\,\varepsilon \\
&\le s + \varepsilon
\end{aligned}
$$
이하이다.

(ii) (i)의 $S$를 잡고 $z \in \mathbb{C}^n$에 대하여 $N'(z) = \lVert S^{-1}z \rVert_{\ell^\infty}$라 하자. 유도 행렬 노름의 (5)를 가역 행렬 $S^{-1}$에 쓰면 $N'$은 $\mathbb{C}^n$ 위의 노름이고, 같은 항목의 (3)에 의해
$$
\begin{aligned}
\lVert \iota(A) \rVert_{N'} &= \lVert S^{-1}\iota(A)S \rVert_{\ell^\infty} \\
&= \lVert S^{-1}\iota(A)S \rVert_{\mathrm{row}} \\
&\le s + \varepsilon
\end{aligned}
$$
이다. $\mathbb{K} = \mathbb{C}$이면 $N = N'$으로 둔다. $\mathbb{K} = \mathbb{R}$이면 $N(x) = N'(\iota(x))$로 두면 같은 항목의 (8)에 의해 $N$은 $\mathbb{R}^n$ 위의 노름이고 $\lVert A \rVert_N \le \lVert \iota(A) \rVert_{N'} \le s + \varepsilon$이다.

**(2)의 덧붙인 말.** (나)와 $\lVert A^k \rVert_N$이 $0$으로 수렴한다는 것이 같은 말인 것은 유도 행렬 노름의 (6)의 (ii)이고($A_k = A^k$, 극한 $O$), 실행렬에서 (나)가 행렬열의 극한의 뜻과 같은 것은 그 정의이다. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (2)에 의해 $\mathbb{K}^n$ 위의 두 노름은 동치이므로 실수 $c_1, c_2 > 0$이 있어 모든 $y \in \mathbb{K}^n$에서
$$
\begin{aligned}
N(y) &\le c_1 \lVert y \rVert_{\ell^\infty}, \\
\lVert y \rVert_{\ell^\infty} &\le c_2 N(y)
\end{aligned}
$$
이다. $\lVert y \rVert_{\ell^\infty}$는 $|y_1|, \dots, |y_n|$의 최댓값이므로([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]), $N(A^k x)$가 $0$으로 수렴하는 것은 정확히 모든 $j$에서 $|(A^k x)_j|$가 $0$으로 수렴할 때이다.

**(2)의 (가)이면 (마).** (1)의 (ii)를 $\varepsilon = (1 - s)/2 > 0$에 쓰면 $\lVert A \rVert_N \le (1 + s)/2 < 1$이다.

**(마)이면 (라).** $q = \lVert A \rVert_N$으로 둔다. $0 \le q < 1$이다. 유도 행렬 노름의 (3)에 의해 $\lVert \cdot \rVert_{\mathrm{row}}$는 $\lVert \cdot \rVert_{\ell^\infty}$가 유도하는 노름이므로, 같은 항목의 (6)의 (i)에 의해 실수 $C > 0$이 있어 $\mathbb{K}$ 위의 모든 $n \times n$ 행렬 $B$에서 $\lVert B \rVert_{\mathrm{row}} \le C\lVert B \rVert_N$이다. 같은 항목의 (1)의 (iv)에 의해 $\lVert A^k \rVert_{\mathrm{row}} \le C\lVert A^k \rVert_N \le Cq^k$이다.

**(라)이면 (나), (나)이면 (다).** $|(A^k)_{j,l}| \le \lVert A^k \rVert_{\mathrm{row}} \le Cq^k$이고 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $q^k$은 $0$으로 수렴하므로 [[squeeze-lemma|조임 정리]]의 (1)에 의해 (나)가 성립한다. (나)가 성립하면 $|(A^k x)_j| \le \sum_{l=1}^{n} |(A^k)_{j,l}||x_l|$이고 오른쪽은 $0$으로 수렴하는 수열 $n$개의 합이므로 다시 조임 정리에 의해 (다)가 성립한다.

**(다)이면 (가).** $\lambda$가 $\iota(A)$의 고윳값이고 $z \in \mathbb{C}^n$이 그 고유벡터라 하자. $z_j \ne 0$인 $j$를 하나 잡는다. $\mathbb{K} = \mathbb{C}$이면 $x = z$, $y = 0$으로, $\mathbb{K} = \mathbb{R}$이면 $x = \operatorname{Re} z$, $y = \operatorname{Im} z$로 두면 $z = \iota(x) + i\,\iota(y)$이다([[matrix-over-a-ring|환 위의 행렬]]의 (8)의 (iii)). $\iota(A)^k z = \lambda^k z$이므로 $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
|\lambda|^k |z_j| &= |(\iota(A)^k z)_j| \\
&\le |(A^k x)_j| + |(A^k y)_j|
\end{aligned}
\quad (*)
$$
이다. (다)에 의해 오른쪽은 $0$으로 수렴하므로 $|\lambda|^k$도 $0$으로 수렴한다. 등비수열의 극한의 (2), (3)에 의해 $|\lambda| \ge 1$일 수 없으므로 $|\lambda| < 1$이다. 고윳값은 유한 개이므로 $s < 1$이다.

**(3).** $\lVert A \rVert_N < s$인 노름 $N$이 있다고 하자. $\lVert A \rVert_N < c < s$인 실수 $c$를 잡으면 $c > 0$이다. $B = c^{-1}A$로 두면 유도 행렬 노름의 (1)의 (iii)에 의해 $\lVert B \rVert_N = c^{-1}\lVert A \rVert_N < 1$이므로 (2)의 (마)에서 $\operatorname{spr}(B) < 1$이 나온다. 그런데 스펙트럼 반지름의 (1)의 (ii)에 의해 $\operatorname{spr}(B) = c^{-1}s > 1$이므로 모순이다. 따라서 $s$는 $\lVert A \rVert_N$ 전체의 집합의 하계이고, (1)의 (ii)에 의해 모든 $\varepsilon > 0$에 대하여 $s + \varepsilon$ 이하인 원소가 있으므로 하한이다.

**(4).** (3)을 $A^k$에 쓰고 스펙트럼 반지름의 (1)의 (iii)을 쓰면 $s^k = \operatorname{spr}(A^k) \le \lVert A^k \rVert_N$이다. $s \ge 0$이므로 [[nth-root|n제곱근]]의 (5)의 (ii)에 의해 $s \le \sqrt[k]{\lVert A^k \rVert_N}$이다.

$\varepsilon > 0$이라 하고 $r = s + \varepsilon$, $B = r^{-1}A$로 두자. $\operatorname{spr}(B) = s/r < 1$이므로 (2)의 (라)에 의해 실수 $C > 0$이 있어 모든 자연수 $k$에서 $\lVert B^k \rVert_{\mathrm{row}} \le C$이다($q^k \le 1$). 유도 행렬 노름의 (6)의 (i)에 의해 $K > 0$이 있어 $\lVert B^k \rVert_N \le K\lVert B^k \rVert_{\mathrm{row}} \le KC$이다. $A^k = r^k B^k$이므로 $\lVert A^k \rVert_N \le KC\,r^k$이고, $n$제곱근의 (2), (4), (5)의 (i)에 의해
$$
\sqrt[k]{\lVert A^k \rVert_N} \le r\sqrt[k]{KC}
$$
이다. [[limits-of-nth-roots|n제곱근의 극한]]의 (1)에 의해 $\sqrt[k]{KC}$는 $1$로 수렴하므로, 어떤 자연수 $k_0$이 있어 $k \ge k_0$이면 $\sqrt[k]{KC} \le 1 + \varepsilon/r$이다. 이런 $k$에서
$$
s \le \sqrt[k]{\lVert A^k \rVert_N} \le r + \varepsilon = s + 2\varepsilon
$$
이다. $\varepsilon$은 아무 양수이므로 극한은 $s$이다.

**(5).** $\operatorname{spr}(A) < 1$이면 $1$은 $\iota(A)$의 고윳값이 아니고, $\mathbb{K} = \mathbb{R}$이면 스펙트럼 반지름의 (4)의 (i)에 의해 $1$은 $A$의 고윳값도 아니다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 $A - I_n$은 가역이고 $I_n - A = -(A - I_n)$도 가역이다. $\mathbb{K} = \mathbb{R}$이면 (2)의 (나)에 의해 $(A^k)_{k \ge 0}$이 $O$로 수렴하므로 거듭제곱이 영행렬로 가는 행렬의 노이만 급수의 (2)에서 등식이 나온다.

**(6).** $\iota(A)$의 고윳값 $\lambda$를 $|\lambda| = s > 1$이게 잡고, $z$, $j$, $x$, $y$를 (다)이면 (가)의 증명에서처럼 잡으면 $(*)$가 성립한다. $|\lambda|^k|z_j|$는 유계가 아니므로(등비수열의 극한의 (3)) 두 수열 $|(A^k x)_j|$, $|(A^k y)_j|$ 가운데 적어도 하나는 유계가 아니다. 그쪽의 벡터를 $x'$이라 하면 $\lVert A^k x' \rVert_{\ell^\infty} \ge |(A^k x')_j|$도 유계가 아니고, $\lVert y \rVert_{\ell^\infty} \le c_2 N(y)$이므로 어느 노름 $N$에 대해서도 $N(A^k x')$은 유계가 아니다.
:::

## 예시와 반례

:::example[노름이 한동안 1보다 큰 행렬]
$A = \begin{pmatrix} 1/2 & 100 \\ 0 & 1/2 \end{pmatrix}$이면 $\operatorname{spr}(A) = 1/2$입니다. $E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$에 대하여 $A = \frac{1}{2}(I_2 + 200E)$이고 $E^2 = O$이므로
$$
\begin{aligned}
A^k &= \frac{1}{2^k}\begin{pmatrix} 1 & 200k \\ 0 & 1 \end{pmatrix}, \\
\lVert A^k \rVert_{\mathrm{row}} &= \frac{1 + 200k}{2^k}
\end{aligned}
$$
입니다. 이 수는 $k = 1$일 때 $100.5$, $k = 10$일 때 약 $1.95$이고 $k = 12$일 때 처음으로 $1$보다 작아져 약 $0.59$가 됩니다. 결국 $0$으로 가지만, 그 전에 벡터가 크게 늘어날 수 있습니다. 증명의 방법대로 $D = \operatorname{diag}(\delta, \delta^2)$을 $\delta = 1/400$으로 잡으면 $D^{-1}AD = \begin{pmatrix} 1/2 & 1/4 \\ 0 & 1/2 \end{pmatrix}$이고 그 최대 행 합은 $3/4$입니다.
:::

:::example[대각성분이 모두 1인 두 행렬]
$I_2$와 $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$은 스펙트럼 반지름이 둘 다 $1$입니다. $I_2$의 거듭제곱은 그대로이고, $B^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$에서는 $\lVert B^k \rVert_{\mathrm{row}} = k + 1$이 한없이 커집니다. 스펙트럼 반지름이 $1$이라는 것만으로는 거듭제곱이 유계인지 알 수 없습니다. 겔판트 공식은 두 경우에 모두 맞습니다. $\sqrt[k]{k + 1}$은 $1$로 수렴합니다.
:::

:::counterexample[하한이 최솟값이 아닌 행렬]
$E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $\operatorname{spr}(E) = 0$입니다. $\lVert E \rVert_N = 0$이면 $E = O$여야 하므로 어떤 노름 $N$에서도 $\lVert E \rVert_N > 0$이고, (3)의 하한 $0$은 이 행렬에서 어느 유도 노름의 값도 아닙니다. (1)에서 $\varepsilon$을 없앨 수 없는 까닭입니다.
:::

## 확인 질문

:::check[$A$가 멱영행렬이면 겔판트 공식은 무엇을 말하는가?]
$A^m = O$이면 $k \ge m$에서 $\sqrt[k]{\lVert A^k \rVert_N} = 0$이고 [[spectral-radius|스펙트럼 반지름]]의 (5)에 의해 $\operatorname{spr}(A) = 0$입니다. 두 쪽이 모두 $0$이고, 수열은 $k = m$부터 이미 극한과 같습니다.
:::

:::check[$J = \begin{pmatrix} 0 & -2 \\ 1/8 & 0 \end{pmatrix}$에서 $J^k$은 영행렬로 수렴하는가?]
수렴합니다. $J^2 = -\frac{1}{4}I_2$이므로 $\iota(J)$의 고윳값은 $\frac{i}{2}$와 $-\frac{i}{2}$이고 $\operatorname{spr}(J) = 1/2$입니다. $J$에는 실수인 고윳값이 없고 $\lVert J \rVert_{\mathrm{row}} = 2$이므로, 실고윳값이나 이 노름만 보아서는 알 수 없습니다.
:::
