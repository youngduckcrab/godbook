---
title: 유계 열린집합의 디리클레 고윳값
title_en: Dirichlet Eigenvalues of a Bounded Open Set
aliases: [디리클레 고윳값, 라플라시안의 디리클레 고윳값, 약한 꼴의 고윳값 문제, 상자의 사인 기저, Dirichlet eigenvalues, eigenvalues of the Dirichlet Laplacian, weak eigenvalue problem]
kind: theorem
field: partial-differential-equations
msc: ["35P10", "35P15", "35J25"]
level: undergrad
summary: "경계의 모양에 관한 가정 없이, 공집합이 아닌 모든 유계 열린집합에서 경계가 0 인 고윳값 문제를 약한 꼴로 푼다. 고윳값은 크기순으로 늘어서고 무한히 커지며, 고유벡터는 𝐋² 의 정규직교 기저를 이룬다. 늘이기와 분리된 조각에 대한 규칙, 아래 어림, 상자와 원판의 목록, 고윳값을 뺀 방정식의 풀이를 보인다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, sobolev-space-h1-zero, poincare-friedrichs-inequality, eigenvalues-of-a-compactly-embedded-form, orthonormal-basis-of-a-hilbert-space, zeros-of-bessel-functions, rellich-theorem, fourier-bessel-expansion, separable-normed-space, change-of-variables-in-l2, product-and-change-of-variables-in-h1, iterated-integrals-on-open-sets, fourier-basis-of-square-integral-completion, sobolev-functions-on-an-interval, vanishing-boundary-values-criterion, laplacian-eigenvalues-on-a-disc, change-of-variables-on-open-sets, zero-extension-and-zero-on-a-ball, restriction-and-zero-extension-in-l2, laplacian-eigenvalues-on-a-square]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Dirichlet Laplacian (pp.33–35)"
    checked: original
    note: "출처는 유계 영역에서 𝐇¹₀ 의 내적에 이산 스펙트럼 정리를 쓰고 얻은 고윳값에서 1 을 뺀다. 이 항목은 기울기만의 형식에 쓰고, 𝐇¹₀ 의 닫힌 부분공간과 연결이 아닌 열린집합까지 함께 다룬다. 콤팩트한 포함과 고유함수의 매끄러움은 출처가 다른 책을 인용하는 사실이다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, Spectral features in 2 dim, i. Scaling (p.18), 직사각형의 고윳값 (pp.16–17), 원판의 고윳값 (p.17)"
    checked: original
    note: "늘이기의 식 λ_j(tΩ) = λ_j(Ω)/t² 과, 원판의 고윳값이 베셀 함수의 영점으로 적힌다는 것을 증명 없이 적는다. 이 항목의 (2)와 (6)이 그것이다. 직사각형의 고윳값은 변수분리로 적으며 (5)의 (iii)에 해당하고, 변의 길이가 π 인 정사각형의 예는 출처의 예와 같다."
  - ref: dionne-partial-differential-equations
    loc: "Existence and Uniqueness of Solutions 절, elliptic.tex:2592 의 정리"
    checked: original
    note: "경계가 C² 인 영역의 더 일반적인 타원형 작용소에서 고유벡터로 된 정규직교 기저가 있다는 것을 보인다. 이 항목은 라플라시안만 다루는 대신 경계에 관한 가정을 두지 않는다."
  - ref: dionne-partial-differential-equations
    loc: "Eigenvalue Problems for the Laplacian Operator 절의 직사각형 laplace.tex:5779–5895 와 원판 laplace.tex:5897–6062, 같은 제목의 (continued) 소절 elliptic.tex:3094–3165"
    checked: original
    note: "변수분리로 직사각형의 고윳값 (mπ/a)² + (nπ/b)² 과 원판의 고윳값(베셀 함수의 영점을 반지름으로 나눈 것의 제곱)을 찾고, 뒤의 소절에서 𝐇¹₀ 의 약한 꼴로 고윳값 문제를 다시 적어 서로 다른 고윳값의 고유함수가 직교한다는 것을 보인다. (5)의 (iii)과 (6)이 같은 고윳값이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. 연결이 아니어도 된다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle$는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)의 것이다. $W$는 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이고 $W \ne \{0\}$이다. $W = \mathbf{H}^1_0(\Omega)$이어도 된다.

**고윳값.** 실수 $\lambda$에 대하여
$$
\begin{aligned}
&E_\lambda(W) = \{e \in W : \text{모든 } v \in W\text{에서} \\
&\qquad \langle \mathsf{D}v, \mathsf{D}e \rangle = \lambda\langle v, e \rangle\}
\end{aligned}
$$
로 둔다. $E_\lambda(W) \ne \{0\}$인 $\lambda$를 **$W$의 고윳값**이라 하고, $E_\lambda(W)$의 $0$이 아닌 원소를 그 고유벡터라 한다. $W = \mathbf{H}^1_0(\Omega)$일 때 $E_\lambda(W)$를 $E_\lambda(\Omega)$로 쓰고, $\mathbf{H}^1_0(\Omega)$의 고윳값을 $\Omega$의 **디리클레 고윳값**(Dirichlet eigenvalue)이라 한다.

다음이 성립한다.

1. (고윳값의 목록) $\mathbf{H}^1$의 내적을 준 $W$, 포함사상 $W \to \mathbf{L}^2(\Omega)$, 형식 $\langle \mathsf{D}v, \mathsf{D}u \rangle$는 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 가정을 만족한다. 따라서 그 항목의 (1)–(6)이 성립한다. 특히 다음이 성립한다.
   - (i) $W$가 무한차원이면 $I = \mathbb{N}$, $\dim W = d$이면 $I = \{1, \dots, d\}$라 하자. $W$의 고윳값을 차원 $\dim E_\lambda(W)$만큼 되풀이하여 작은 것부터 늘어놓은 족 $(\lambda_k(W))_{k \in I}$가 $W$만으로 정해지고, 모두 양수이며, $I = \mathbb{N}$이면 무한히 커진다. $\lambda_k(W)$의 고유벡터 $e_k$를 $\langle e_k, e_l \rangle$이 $k = l$이면 $1$, $k \ne l$이면 $0$이게 잡을 수 있고, 그러면 모든 $v \in W$에서 $c_k = \langle v, e_k \rangle$로 쓸 때
     $$
     \begin{gathered}
     v = \sum_{k \in I}c_ke_k, \quad \lVert v \rVert^2 = \sum_{k \in I}c_k^2, \\
     \lVert \mathsf{D}v \rVert^2 = \sum_{k \in I}\lambda_k(W)\,c_k^2
     \end{gathered}
     $$
     이다. 첫째 합은 $\mathbf{H}^1$의 노름에 대한 순서 없는 합이다.
   - (ii) (나타나는 최솟값)
     $$
     \begin{aligned}
     &\lambda_1(W) = \min\Bigl\{\frac{\lVert \mathsf{D}v \rVert^2}{\lVert v \rVert^2} : \\
     &\qquad\qquad v \in W,\ v \ne 0\Bigr\}
     \end{aligned}
     $$
     이고, $0$이 아닌 $v \in W$에서 이 최솟값이 나오는 것은 정확히 $v \in E_{\lambda_1(W)}(W)$일 때이다.
   - (iii) $W = \mathbf{H}^1_0(\Omega)$이면 $I = \mathbb{N}$이다. $\lambda_k(\Omega) = \lambda_k(\mathbf{H}^1_0(\Omega))$로 쓴다. 이때 (i)의 $\{e_k : k \in \mathbb{N}\}$은 $\mathbf{L}^2(\Omega)$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이다.
2. (늘이기) $s > 0$이고 $b \in \mathbb{R}^n$이며 $P$가 직교행렬이고 $\Omega' = \{sPx + b : x \in \Omega\}$이면, 모든 $k$에서 $\lambda_k(\Omega') = s^{-2}\lambda_k(\Omega)$이다.
3. (아래 어림) 모든 $j$에서 실수 $\alpha_j$와 $\ell_j > 0$이 있어 $\Omega$의 모든 점 $x$에서 $\alpha_j < x_j < \alpha_j + \ell_j$이면
   $$
   \lambda_1(\Omega) \ge \pi^2\sum_{j=1}^{n}\frac{1}{\ell_j^2}
   $$
   이다.
4. (목록 알아보기) $A$가 집합이고 $(f_\alpha)_{\alpha \in A}$가 $\mathbf{H}^1_0(\Omega)$의 $0$이 아닌 원소의 족이며, $(\mu_\alpha)_{\alpha \in A}$가 실수의 족이고, $f_\alpha \in E_{\mu_\alpha}(\Omega)$이며, $\alpha \ne \beta$이면 $\langle f_\alpha, f_\beta \rangle = 0$이고, $\{f_\alpha : \alpha \in A\}$의 생성이 $\mathbf{L}^2(\Omega)$에서 조밀하다고 하자. 그러면 모든 실수 $\lambda$에서 $\mu_\alpha = \lambda$인 $\alpha$의 개수는 유한하고 $\dim E_\lambda(\Omega)$와 같으며, 그 $f_\alpha$들은 $E_\lambda(\Omega)$의 기저이다. 곧 $(\lambda_k(\Omega))$는 $(\mu_\alpha)$를 작은 것부터 늘어놓은 것이다.
5. (상자) $\ell_1, \dots, \ell_n$이 양수이고 $Q = \{x \in \mathbb{R}^n : \text{모든 } j\text{에서 } 0 < x_j < \ell_j\}$라 하자.
   - (i) 자연수의 열 $m = (m_1, \dots, m_n)$마다 $S_m(x) = \prod_{j=1}^{n}\sin(\pi m_jx_j/\ell_j)$로 둔다. $J_QS_m$ 전체는 둘씩 직교하고 $\lVert J_QS_m \rVert^2 = 2^{-n}\operatorname{vol}(Q)$이며, 그 생성은 $\mathbf{L}^2(Q)$에서 조밀하다.
   - (ii) $0$ 이상인 정수의 열 $m$마다 $C_m(x) = \prod_{j=1}^{n}\cos(\pi m_jx_j/\ell_j)$로 둔다. $J_QC_m$ 전체는 $0$이 아니고 둘씩 직교하며, 그 생성은 $\mathbf{L}^2(Q)$에서 조밀하다.
   - (iii) $(\lambda_k(Q))$는 자연수의 열 $m$ 전체에 대한 수
     $$
     \pi^2\sum_{j=1}^{n}\frac{m_j^2}{\ell_j^2}
     $$
     을 작은 것부터 늘어놓은 것이다. 특히 $\lambda_1(Q) = \pi^2\sum_{j=1}^{n}\ell_j^{-2}$이다.
6. (원판) $n = 2$이고 $p \in \mathbb{R}^2$, $R > 0$이라 하자. $j_{m,k}$를 [[zeros-of-bessel-functions|베셀 함수의 영점]]의 것이라 할 때, $(\lambda_i(B(p, R)))$는 $0$ 이상인 정수 $m$과 자연수 $k$에 대한 수 $j_{m,k}^2/R^2$을, $m = 0$이면 한 번, $m \ge 1$이면 두 번 적어 작은 것부터 늘어놓은 것이다. 특히 $\lambda_1(B(p, R)) = j_{0,1}^2/R^2$이다.
7. (고윳값을 뺀 방정식) $\mu$가 실수이고 $f \in \mathbf{L}^2(\Omega)$라 하자. $u \in \mathbf{H}^1_0(\Omega)$에 대한 조건
   $$
   \begin{aligned}
   &\langle \mathsf{D}v, \mathsf{D}u \rangle - \mu\langle v, u \rangle \\
   &\quad = \langle v, f \rangle \quad (v \in \mathbf{H}^1_0(\Omega))
   \end{aligned}
   $$
   을 생각한다. 이것은 방정식 $-\operatorname{lap}u - \mu u = f$를 약한 꼴로 적은 것이다.
   - (i) $\mu$가 $\Omega$의 디리클레 고윳값이 아니면 그런 $u$는 정확히 하나이다.
   - (ii) $\mu$가 고윳값이면 그런 $u$가 있는 것은 정확히 모든 $e \in E_\mu(\Omega)$에서 $\langle f, e \rangle = 0$일 때이고, 그때 두 해의 차는 $E_\mu(\Omega)$의 원소이다.
8. (떨어진 두 조각) $\Omega_1$, $\Omega_2$가 서로소이고 공집합이 아닌 유계 열린집합이며 $\Omega = \Omega_1 \cup \Omega_2$이면, 모든 실수 $\lambda$에서
   $$
   \begin{aligned}
   &\dim E_\lambda(\Omega) \\
   &\quad = \dim E_\lambda(\Omega_1) + \dim E_\lambda(\Omega_2)
   \end{aligned}
   $$
   이다. 곧 $(\lambda_k(\Omega))$는 두 목록을 합쳐 작은 것부터 늘어놓은 것이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$, not necessarily connected, and let $W \ne \{0\}$ be a closed subspace of $\mathbf{H}^1_0(\Omega)$; $W = \mathbf{H}^1_0(\Omega)$ is allowed.

**Eigenvalues.** For real $\lambda$ put
$$
\begin{aligned}
&E_\lambda(W) = \{e \in W : \langle \mathsf{D}v, \mathsf{D}e \rangle = \lambda\langle v, e \rangle \\
&\qquad \text{for every } v \in W\}.
\end{aligned}
$$
A number $\lambda$ with $E_\lambda(W) \ne \{0\}$ is an **eigenvalue of $W$**, and the nonzero elements of $E_\lambda(W)$ are its eigenvectors. For $W = \mathbf{H}^1_0(\Omega)$ write $E_\lambda(\Omega)$; the eigenvalues of $\mathbf{H}^1_0(\Omega)$ are the **Dirichlet eigenvalues** of $\Omega$.

1. (The list) $W$ with the inner product of $\mathbf{H}^1$, the inclusion $W \to \mathbf{L}^2(\Omega)$ and the form $\langle \mathsf{D}v, \mathsf{D}u \rangle$ satisfy the hypotheses of the theorem on eigenvalues of a compactly embedded form, so its (1)–(6) hold. In particular:
   - (i) Let $I = \mathbb{N}$ if $W$ is infinite-dimensional and $I = \{1, \dots, d\}$ if $\dim W = d$. The eigenvalues of $W$, each repeated $\dim E_\lambda(W)$ times and listed in increasing order, form a family $(\lambda_k(W))_{k \in I}$ determined by $W$; all are positive, and they tend to infinity if $I = \mathbb{N}$. Eigenvectors $e_k$ of $\lambda_k(W)$ can be chosen with $\langle e_k, e_l \rangle = 1$ for $k = l$ and $0$ for $k \ne l$, and then for every $v \in W$, with $c_k = \langle v, e_k \rangle$,
     $$
     \begin{gathered}
     v = \sum_{k \in I}c_ke_k, \quad \lVert v \rVert^2 = \sum_{k \in I}c_k^2, \\
     \lVert \mathsf{D}v \rVert^2 = \sum_{k \in I}\lambda_k(W)\,c_k^2.
     \end{gathered}
     $$
     The first sum is an unordered sum in the norm of $\mathbf{H}^1$.
   - (ii) (Attained minimum)
     $$
     \begin{aligned}
     &\lambda_1(W) = \min\Bigl\{\frac{\lVert \mathsf{D}v \rVert^2}{\lVert v \rVert^2} : \\
     &\qquad\qquad v \in W,\ v \ne 0\Bigr\},
     \end{aligned}
     $$
     and a nonzero $v \in W$ attains it exactly when $v \in E_{\lambda_1(W)}(W)$.
   - (iii) For $W = \mathbf{H}^1_0(\Omega)$ we have $I = \mathbb{N}$; write $\lambda_k(\Omega) = \lambda_k(\mathbf{H}^1_0(\Omega))$. Then $\{e_k : k \in \mathbb{N}\}$ in (i) is an orthonormal basis of $\mathbf{L}^2(\Omega)$.
2. (Scaling) If $s > 0$, $b \in \mathbb{R}^n$, $P$ is an orthogonal matrix and $\Omega' = \{sPx + b : x \in \Omega\}$, then $\lambda_k(\Omega') = s^{-2}\lambda_k(\Omega)$ for every $k$.
3. (Lower bound) If for every $j$ there are a real $\alpha_j$ and $\ell_j > 0$ with $\alpha_j < x_j < \alpha_j + \ell_j$ for all $x \in \Omega$, then
   $$
   \lambda_1(\Omega) \ge \pi^2\sum_{j=1}^{n}\frac{1}{\ell_j^2}.
   $$
4. (Recognising the list) Let $(f_\alpha)_{\alpha \in A}$ be a family of nonzero elements of $\mathbf{H}^1_0(\Omega)$ indexed by a set $A$ and $(\mu_\alpha)_{\alpha \in A}$ a family of real numbers with $f_\alpha \in E_{\mu_\alpha}(\Omega)$, $\langle f_\alpha, f_\beta \rangle = 0$ for $\alpha \ne \beta$, and the span of $\{f_\alpha : \alpha \in A\}$ dense in $\mathbf{L}^2(\Omega)$. Then for every real $\lambda$ the number of $\alpha$ with $\mu_\alpha = \lambda$ is finite and equals $\dim E_\lambda(\Omega)$, and these $f_\alpha$ form a basis of $E_\lambda(\Omega)$. Thus $(\lambda_k(\Omega))$ is $(\mu_\alpha)$ listed in increasing order.
5. (Boxes) Let $\ell_1, \dots, \ell_n > 0$ and $Q = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j \text{ for every } j\}$.
   - (i) For a sequence $m = (m_1, \dots, m_n)$ of natural numbers put $S_m(x) = \prod_{j=1}^{n}\sin(\pi m_jx_j/\ell_j)$. The elements $J_QS_m$ are pairwise orthogonal, $\lVert J_QS_m \rVert^2 = 2^{-n}\operatorname{vol}(Q)$, and their span is dense in $\mathbf{L}^2(Q)$.
   - (ii) For a sequence $m$ of nonnegative integers put $C_m(x) = \prod_{j=1}^{n}\cos(\pi m_jx_j/\ell_j)$. The elements $J_QC_m$ are nonzero and pairwise orthogonal, and their span is dense in $\mathbf{L}^2(Q)$.
   - (iii) $(\lambda_k(Q))$ consists of the numbers
     $$
     \pi^2\sum_{j=1}^{n}\frac{m_j^2}{\ell_j^2}
     $$
     for all sequences $m$ of natural numbers, listed in increasing order. In particular $\lambda_1(Q) = \pi^2\sum_{j=1}^{n}\ell_j^{-2}$.
6. (Discs) Let $n = 2$, $p \in \mathbb{R}^2$, $R > 0$, and let $j_{m,k}$ be the zeros of the Bessel functions. Then $(\lambda_i(B(p, R)))$ consists of the numbers $j_{m,k}^2/R^2$ for integers $m \ge 0$ and natural numbers $k$, written once for $m = 0$ and twice for $m \ge 1$, listed in increasing order. In particular $\lambda_1(B(p, R)) = j_{0,1}^2/R^2$.
7. (The equation with an eigenvalue subtracted) Let $\mu$ be real and $f \in \mathbf{L}^2(\Omega)$. Consider the condition on $u \in \mathbf{H}^1_0(\Omega)$
   $$
   \begin{aligned}
   &\langle \mathsf{D}v, \mathsf{D}u \rangle - \mu\langle v, u \rangle \\
   &\quad = \langle v, f \rangle \quad (v \in \mathbf{H}^1_0(\Omega)),
   \end{aligned}
   $$
   the weak form of $-\operatorname{lap}u - \mu u = f$.
   - (i) If $\mu$ is not a Dirichlet eigenvalue of $\Omega$, there is exactly one such $u$.
   - (ii) If $\mu$ is an eigenvalue, such a $u$ exists exactly when $\langle f, e \rangle = 0$ for every $e \in E_\mu(\Omega)$, and then two solutions differ by an element of $E_\mu(\Omega)$.
8. (Two separate pieces) If $\Omega_1$ and $\Omega_2$ are disjoint nonempty bounded open sets and $\Omega = \Omega_1 \cup \Omega_2$, then for every real $\lambda$
   $$
   \begin{aligned}
   &\dim E_\lambda(\Omega) \\
   &\quad = \dim E_\lambda(\Omega_1) + \dim E_\lambda(\Omega_2).
   \end{aligned}
   $$
   Thus $(\lambda_k(\Omega))$ is the two lists merged in increasing order.
:::

## 직관

북의 막은 테두리에 묶여 있고, 두드리면 정해진 높이의 소리만 냅니다. 그 높이를 정하는 수가 디리클레 고윳값입니다. 몫 $\lVert \mathsf{D}v \rVert^2/\lVert v \rVert^2$은 막의 모양 $v$가 얼마나 팽팽하게 휘었는지를 크기에 견주어 잰 것이고, 가장 낮은 소리는 이 몫이 가장 작은 모양에서 납니다.

정사각형과 원판에서는 고유함수를 식으로 적을 수 있어서 고윳값이 모두 눈에 보입니다. 다른 모양에서는 이런 식을 얻기 어렵습니다. 그래도 (1)은 고윳값이 있고, 차례로 늘어서며, 고유벡터로 모든 원소를 펼칠 수 있다고 말합니다. 까닭은 두 가지입니다. 경계가 $0$이므로 기울기가 크기를 누르고, 영역이 유계이므로 포함사상이 콤팩트합니다.

$W$를 따로 둔 것은 막에 조건을 더 걸 때를 위한 것입니다. 이를테면 영역 안의 공 위에서도 $0$이어야 한다고 하면, 그런 원소 전체는 닫힌 부분공간이고 (1)이 그대로 쓰입니다.

(4)는 짐작한 목록이 전부인지를 확인하는 방법입니다. 서로 직교하는 고유벡터를 모았는데 그것으로 $\mathbf{L}^2$의 모든 원소를 어림할 수 있으면 빠진 고윳값은 없습니다. 빠진 고윳값의 고유벡터는 모은 것 모두와 직교해야 하기 때문입니다.

## 증명

:::idea
(1)은 추상적인 정리의 가정을 하나씩 확인하는 일입니다. 콤팩트성은 [[rellich-theorem|렐리히 정리]], 강압적이라는 조건은 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]입니다. 상자와 원판의 목록은 (4)로 얻고, 그때 필요한 조밀성은 상자에서는 변수마다 푸리에 기저를, 원판에서는 각에 대한 푸리에 기저와 반지름에 대한 [[fourier-bessel-expansion|푸리에–베셀 전개]]를 써서 보입니다.
:::

:::hint
$(0, \ell)$의 함수를 $(-\ell, \ell)$까지 홀함수로 늘이면 사인만으로, 짝함수로 늘이면 코사인만으로 펼쳐집니다.
:::

:::hint
원판에서는 먼저 각에 대한 푸리에 계수를 유한 개만 남깁니다. 남는 오차는 각으로 미분한 함수의 크기를 $N$으로 나눈 것으로 눌립니다.
:::

:::proof
**1의 증명.** $W$는 가분 힐베르트 공간 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이므로 힐베르트 공간이고, [[separable-normed-space|가분 노름공간]]의 부분공간이므로 가분이다. 포함사상 $W \to \mathbf{L}^2(\Omega)$는 단사이고, [[rellich-theorem|렐리히 정리]]의 (3)에 의해 콤팩트 작용소이다. 형식 $\langle \mathsf{D}v, \mathsf{D}u \rangle$는 대칭이고 $|\langle \mathsf{D}v, \mathsf{D}u \rangle| \le \lVert v \rVert_{\mathbf{H}^1}\lVert u \rVert_{\mathbf{H}^1}$이며, 푸앵카레–프리드릭스 부등식의 (3)에 의해 양수 $c$가 있어 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\lVert \mathsf{D}v \rVert^2 \ge c\lVert v \rVert_{\mathbf{H}^1}^2$이다. 따라서 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 가정이 성립한다. (i)은 그 (1), (2), (3)이고 (ii)는 그 (5)의 (i)에서 $k = 1$인 경우이다. (iii) $\mathbf{H}^1_0(\Omega)$는 $\mathbf{L}^2(\Omega)$에서 조밀하고([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (2)) $\mathbf{L}^2(\Omega)$는 무한차원이므로([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (4)의 (ii)), $\mathbf{H}^1_0(\Omega)$는 무한차원이다. 유한차원 부분공간은 닫혀 있어 조밀할 수 없기 때문이다. 그 (3)에 의해 $\{e_k\}$는 $\mathbf{H}^1_0(\Omega)$의 $\mathbf{L}^2(\Omega)$에서의 폐포, 곧 $\mathbf{L}^2(\Omega)$의 정규직교 기저이다.

**2의 증명.** $T : \Omega \to \Omega'$, $T(x) = sPx + b$는 미분동형이고 그 야코비 행렬과 역의 야코비 행렬은 상수이다. $T^*$를 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 당김이라 하자. 공간 𝐇¹₀(Ω)의 (4)에 의해 $T^*$는 $\mathbf{H}^1_0(\Omega')$에서 $\mathbf{H}^1_0(\Omega)$로의 선형 전단사이다. $T$는 직교행렬의 사상과 늘이기의 합성이므로, [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (3)과 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega')$에서 $\lVert T^*v \rVert^2 = s^{-n}\lVert v \rVert^2$, $\lVert \mathsf{D}(T^*v) \rVert^2 = s^{2-n}\lVert \mathsf{D}v \rVert^2$이다. 내적은 노름의 제곱으로 적히므로
$$
\begin{gathered}
\langle T^*v, T^*w \rangle = s^{-n}\langle v, w \rangle, \\
\langle \mathsf{D}(T^*v), \mathsf{D}(T^*w) \rangle = s^{2-n}\langle \mathsf{D}v, \mathsf{D}w \rangle
\end{gathered}
$$
이다. 따라서 $e \in E_\lambda(\Omega')$인 것은 정확히 $T^*e \in E_{s^2\lambda}(\Omega)$일 때이고 $\dim E_\lambda(\Omega') = \dim E_{s^2\lambda}(\Omega)$이다. 두 목록은 고윳값과 이 차원으로 정해지므로 결론이 나온다.

**3의 증명.** 푸앵카레–프리드릭스 부등식의 (2)와 (1)의 (ii)에서 나온다.

**4의 증명.** $\lambda$가 실수이고 $A_\lambda = \{\alpha \in A : \mu_\alpha = \lambda\}$라 하자. $\alpha \in A_\lambda$인 $f_\alpha$들은 $E_\lambda(\Omega)$의 둘씩 직교하고 $0$이 아닌 원소이므로 일차독립이다. $E_\lambda(\Omega)$는 유한차원이므로($\lambda$가 고윳값이 아니면 $\{0\}$이다) $A_\lambda$는 유한집합이다. $e \in E_\lambda(\Omega)$라 하고, $e$에서 $f_\alpha$($\alpha \in A_\lambda$) 방향의 성분을 뺀 것을 $e'$이라 하자. $e' \in E_\lambda(\Omega)$이고 $\alpha \in A_\lambda$이면 $\langle e', f_\alpha \rangle = 0$이다. $\alpha \notin A_\lambda$이면
$$
\begin{aligned}
\lambda\langle f_\alpha, e' \rangle &= \langle \mathsf{D}f_\alpha, \mathsf{D}e' \rangle \\
&= \mu_\alpha\langle e', f_\alpha \rangle
\end{aligned}
$$
이고 $\mu_\alpha \ne \lambda$이므로 역시 $\langle e', f_\alpha \rangle = 0$이다. $e'$은 조밀한 부분공간과 직교하므로 $0$이다. 따라서 $f_\alpha$($\alpha \in A_\lambda$)들은 $E_\lambda(\Omega)$의 기저이다.

**5의 증명.** 직교와 크기는 한 변수의 적분
$$
\begin{gathered}
\int_0^{\ell}\sin\frac{\pi kt}{\ell}\sin\frac{\pi lt}{\ell}\,dt, \\
\int_0^{\ell}\cos\frac{\pi kt}{\ell}\cos\frac{\pi lt}{\ell}\,dt
\end{gathered}
$$
가 $k \ne l$이면 $0$이고 $k = l \ge 1$이면 $\ell/2$이며 $k = l = 0$일 때 뒤의 것이 $\ell$이라는 것과 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에서 나온다.

*한 변수의 어림.* $\ell > 0$, $0 \le c < d \le \ell$이고 $\chi$가 $(c, d)$의 지시함수를 $(0, \ell)$로 제한한 것이라 하자. 양수 $\varepsilon$마다 $\sin(\pi kt/\ell)$($k \ge 1$)의 유한 일차결합 $\sigma$가 있어 $\int_0^{\ell}(\chi - \sigma)^2 < \varepsilon^2$이고, $\cos(\pi kt/\ell)$($k \ge 0$)의 유한 일차결합에서도 같음을 보인다. $\chi$를 $(-\ell, \ell)$까지 홀함수로 늘인 것을 $\chi_o$라 하고 $\chi_o(0) = 0$으로 둔다. [[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 (6)을 $[a, b] = [-\ell, \ell]$에 쓰고 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (1)로 옮기면, $1$과 $\cos(\pi k(t + \ell)/\ell)$, $\sin(\pi k(t + \ell)/\ell)$($k \ge 1$)이 주는 원소를 노름으로 나눈 것이 $\mathbf{L}^2((-\ell, \ell))$의 정규직교 기저이다. 이 함수들은 $(-1)^k\cos(\pi kt/\ell)$, $(-1)^k\sin(\pi kt/\ell)$이다. $\chi_o$가 홀함수이므로 $1$과 코사인에 관한 계수는 $0$이고, 사인의 유한 일차결합 $\sigma$가 있어 $\int_{-\ell}^{\ell}(\chi_o - \sigma)^2 < \varepsilon^2$이다. $(0, \ell)$로 제한하면 된다. 코사인에서는 짝함수로 늘인다.

*여러 변수.* $M$을 $J_QS_m$ 전체의 생성의 $\mathbf{L}^2(Q)$에서의 폐포라 하자. $R \subseteq Q$가 구간 $(c_j, d_j)$로 정해지는 열린 상자이면 $\chi_R(x) = \prod_j\chi_j(x_j)$이다. $\chi_j$를 앞에서처럼 어림한 것을 $\sigma_j$라 하면
$$
\begin{aligned}
&\prod_j\chi_j(x_j) - \prod_j\sigma_j(x_j) \\
&\ = \sum_{j=1}^{n}\Bigl(\prod_{i<j}\sigma_i(x_i)\Bigr)(\chi_j - \sigma_j)(x_j) \\
&\qquad\quad \cdot \prod_{i>j}\chi_i(x_i)
\end{aligned}
$$
이고 각 항의 노름은 한 변수의 노름의 곱이므로, 어림의 오차를 줄이면 왼쪽이 주는 원소의 노름이 얼마든지 작아진다. $\prod_j\sigma_j(x_j)$는 $S_m$의 유한 일차결합이므로 $J_Q\chi_R \in M$이다. $\varphi \in C_c(Q)$는 고르게 연속이므로, $Q$를 작은 상자로 나누고 상자마다 상수로 바꾸면 $\varphi$는 이런 $\chi_R$의 유한 일차결합으로, 면 위의 점을 빼고 고르게 어림된다. 면은 $Q$에서 뺄 수 있는 집합이므로 $J_Q\varphi \in M$이다. $\varphi \in C_c(Q)$가 주는 원소 전체는 $\mathbf{L}^2(Q)$에서 조밀하므로 $M = \mathbf{L}^2(Q)$이다. $C_m$에서도 같다. 이로써 (i)과 (ii)를 보였다.

(iii) $S_m$은 $\mathbb{R}^n$에서 매끄럽고 $\partial Q$에서 $0$이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_QS_m \in \mathbf{H}^1_0(Q)$이고 $\mathsf{D}_jJ_QS_m = J_Q(\partial_jS_m)$이다. $\mu_m = \pi^2\sum_jm_j^2/\ell_j^2$로 두면 $-\operatorname{lap}S_m = \mu_mS_m$이다. $\varphi \in C_c^\infty(Q)$이면 부분적분으로
$$
\begin{aligned}
&\langle \mathsf{D}J_Q\varphi, \mathsf{D}J_QS_m \rangle \\
&\ = \sum_{j=1}^{n}\int_Q \partial_j\varphi\,\partial_jS_m \\
&\ = -\int_Q \varphi\operatorname{lap}S_m = \mu_m\langle J_Q\varphi, J_QS_m \rangle
\end{aligned}
$$
이고, 양 끝은 $J_Q\varphi$의 자리에 대하여 $\mathbf{H}^1$의 노름으로 연속이므로 $J_QS_m \in E_{\mu_m}(Q)$이다. (i)과 (4)에서 결론이 나온다. 가장 작은 것은 모든 $m_j = 1$일 때이다.

**6의 증명.** (2)에 의해 $p = 0$, $R = 1$일 때만 보이면 된다. $B = B(0, 1)$이라 하고 $\mathcal{F}$와 $\Phi^{\mathrm{c}}_{m,k}$, $\Phi^{\mathrm{s}}_{m,k}$는 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 것이라 하자. 그 (1)에 의해 이 함수들은 $\mathbb{R}^2$에서 매끄럽고 원 $\lVert x \rVert = 1$에서 $0$이며 $-\operatorname{lap}\Phi = j_{m,k}^2\Phi$이므로, (5)의 (iii)의 계산이 그대로 통하여 $J_B\Phi \in E_{j_{m,k}^2}(B)$이다. 그 (4)에 의해 이들은 둘씩 직교하고, 그 (3)의 (ii)에서 기저의 원소이므로 영함수가 아니다. (4)에 의해 $J_B\Phi$($\Phi \in \mathcal{F}$) 전체의 생성의 폐포 $M$이 $\mathbf{L}^2(B)$임을 보이면 된다.

*극좌표.* $V = \{(r, \theta) : 0 < r < 1,\ -\pi < \theta < \pi\}$에서 $g(r, \theta) = (r\cos\theta, r\sin\theta)$는 연속미분가능하고 단사이며 $\det Dg = r > 0$이고, $g(V)$는 $B$에서 $\{x : x_1 \le 0,\ x_2 = 0\}$을 뺀 것이다. 뺀 집합은 $B$에서 뺄 수 있는 집합이므로, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (8)의 (ii)와 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)에 의해, $h$가 $B - \{0\}$에서 유계이고 연속이면
$$
\begin{aligned}
&\int_{B - \{0\}}h^2 = \int_0^1 r \\
&\quad \cdot \Bigl(\int_{-\pi}^{\pi}h(r\cos\theta, r\sin\theta)^2\,d\theta\Bigr)dr
\end{aligned}
$$
이다.

*반지름과 각의 곱.* $m \ge 0$이 정수이고 $\gamma : [0, 1] \to \mathbb{R}$가 연속이라 하자. $(r\cos\theta, r\sin\theta)$에서의 값이 $\gamma(r)\cos(m\theta)$인 $B - \{0\}$의 함수를 $h$라 하면 $J_Bh \in M$이다. 푸리에–베셀 전개의 (2)를 $\nu = m$에 쓰면 $\operatorname{J}_m(j_{m,k}r)$의 유한 일차결합 $\gamma_N(r)$이 있어 $\int_0^1r(\gamma - \gamma_N)^2\,dr \to 0$이고, $\gamma_N(r)\cos(m\theta)$는 $\Phi^{\mathrm{c}}_{m,k}$의 유한 일차결합이며, 위의 식에 의해 $h$와의 차의 제곱의 적분은 $2\pi\int_0^1r(\gamma - \gamma_N)^2\,dr$ 이하이기 때문이다. $m \ge 1$이고 $\cos(m\theta)$를 $\sin(m\theta)$로 바꾼 것도 같다.

*조밀성.* $F \in C_c^\infty(B)$라 하고 $f(r, \theta) = F(r\cos\theta, r\sin\theta)$($0 \le r < 1$)로 두고 $f(1, \theta) = 0$으로 둔다. $f$는 $[0, 1] \times \mathbb{R}$에서 연속이고 $\partial_\theta f$도 그러하며, $|\partial_\theta f| \le G$인 수 $G$가 있다. $m \ge 0$에서
$$
\begin{aligned}
\gamma_m(r) &= \frac1\pi\int_{-\pi}^{\pi}f(r, \theta)\cos(m\theta)\,d\theta, \\
\delta_m(r) &= \frac1\pi\int_{-\pi}^{\pi}f(r, \theta)\sin(m\theta)\,d\theta
\end{aligned}
$$
는 $[0, 1]$에서 연속이다. $m \ge 1$이면 부분적분에 의해 $\partial_\theta f(r, \cdot)$의 같은 계수는 $m\delta_m(r)$과 $-m\gamma_m(r)$이다. $f(r, \cdot)$에서 $\frac12\gamma_0(r)$과 $1 \le m \le N$인 $\gamma_m(r)\cos(m\theta) + \delta_m(r)\sin(m\theta)$를 뺀 것을 $\rho_N(r, \cdot)$이라 하면, [[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 (5)와 파스발 항등식에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi}\rho_N(r, \theta)^2\,d\theta \\
&\ = \pi\sum_{m > N}(\gamma_m(r)^2 + \delta_m(r)^2) \\
&\ \le \frac{1}{N^2}\int_{-\pi}^{\pi}(\partial_\theta f(r, \theta))^2\,d\theta \le \frac{2\pi G^2}{N^2}
\end{aligned}
$$
이다. 따라서 $F$와, 반지름과 각의 곱 유한 개의 합의 차는 제곱의 적분이 $\pi G^2/N^2$ 이하이고, $J_BF \in M$이다. 이런 $J_BF$ 전체는 $\mathbf{L}^2(B)$에서 조밀하므로 $M = \mathbf{L}^2(B)$이다. 가장 작은 고윳값은 원판 위의 라플라시안의 고윳값의 (5)에 의해 $j_{0,1}^2$이다.

**7의 증명.** 콤팩트하게 들어가는 공간의 고윳값의 (6)의 (ii)와 (iii)이다.

**8의 증명.** $i = 1, 2$라 하자. $\varphi \in C_c^\infty(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이면, $K \cap \Omega_i$는 $K$에서 다른 조각의 열린집합을 뺀 것이므로 콤팩트이고 $\varphi|_{\Omega_i} \in C_c^\infty(\Omega_i)$이다. 제한은 $\mathbf{H}^1(\Omega)$에서 $\mathbf{H}^1(\Omega_i)$로 연속이므로 $v \in \mathbf{H}^1_0(\Omega)$이면 $v_i = \operatorname{res}_{\Omega_i}v \in \mathbf{H}^1_0(\Omega_i)$이다. 거꾸로 $v_i \in \mathbf{H}^1_0(\Omega_i)$이면 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $\operatorname{ext}_\Omega v_1 + \operatorname{ext}_\Omega v_2 \in \mathbf{H}^1_0(\Omega)$이다. 이 둘은 서로 역이고, [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)에 의해 $\langle v, w \rangle = \sum_i\langle v_i, w_i \rangle$, $\langle \mathsf{D}v, \mathsf{D}w \rangle = \sum_i\langle \mathsf{D}v_i, \mathsf{D}w_i \rangle$이다. 한 조각에서만 $0$이 아닌 $v$를 넣어 보면 $e \in E_\lambda(\Omega)$인 것은 정확히 $i = 1, 2$에서 $e_i \in E_\lambda(\Omega_i)$일 때이다. 따라서 $E_\lambda(\Omega)$의 차원은 두 차원의 합이다.
:::

## 예시와 반례

:::example[변의 길이가 π 인 정사각형]
$n = 2$이고 $\ell_1 = \ell_2 = \pi$이면 (5)의 (iii)의 수는 $m_1^2 + m_2^2$입니다. 목록은 $2, 5, 5, 8, 10, 10, 13, 13, \dots$으로 시작합니다. [[laplacian-eigenvalues-on-a-square|정사각형 위의 라플라시안의 고윳값]]에서 매끄러운 함수로 찾은 고윳값과 차원이 그대로 나오고, 약한 꼴로 넓혀도 새로운 고윳값이 생기지 않습니다.
:::

:::example[구간]
$n = 1$이고 $\Omega = (0, \ell)$이면 $\lambda_k(\Omega) = \pi^2k^2/\ell^2$이고 중복은 없습니다. $\Omega = (0, 1) \cup (2, 3)$이면 (8)에 의해 목록은 $\pi^2, \pi^2, 4\pi^2, 4\pi^2, 9\pi^2, \dots$입니다. 길이가 다른 두 줄 $(0, 1) \cup (2, 4)$이면 $\frac{\pi^2}{4}, \pi^2, \pi^2, \frac{9\pi^2}{4}, \dots$입니다.
:::

:::example[공명]
$\Omega = (0, \pi)$이고 $\mu = 1$이면 $E_1(\Omega)$는 $\sin t$가 주는 원소의 배수 전체입니다. $-u'' - u = f$는 $f = J_\Omega\sin(2t)$이면 풀립니다. $u = \frac13J_\Omega\sin(2t)$가 해이고, 여기에 $\sin t$의 배수를 더한 것도 해입니다. $f = J_\Omega\sin t$이면 $\langle f, f \rangle = \frac{\pi}{2} \ne 0$이므로 (7)의 (ii)에 의해 경계에서 $0$인 해가 없습니다.
:::

:::counterexample[유계가 아닌 영역]
$\Omega$가 유계라는 가정은 (1)에서 쓰입니다. $\mathbf{H}^1_0(\mathbb{R})$에서는 몫 $\lVert \mathsf{D}v \rVert^2/\lVert v \rVert^2$의 최솟값이 없습니다. 한 시험함수를 $s$배로 늘이면 몫이 $s^{-2}$배가 되어 하한은 $0$인데, $\mathsf{D}v = 0$인 $v \in \mathbf{H}^1_0(\mathbb{R})$는 $0$뿐이기 때문입니다.
:::

## 확인 질문

:::check[넓이가 같은 정사각형과 가늘고 긴 직사각형 가운데 첫째 고윳값이 작은 쪽은?]
정사각형입니다. 넓이가 $1$이고 변의 길이가 $\ell$, $1/\ell$이면 $\lambda_1 = \pi^2(\ell^{-2} + \ell^2)$이고, 이것은 $\ell = 1$에서 가장 작은 값 $2\pi^2$을 갖습니다.
:::

:::check[μ < 0 이면 (7)의 방정식은 언제 풀리는가?]
언제나 풀리고 해는 하나입니다. 디리클레 고윳값은 모두 양수이므로 $\mu < 0$은 고윳값이 아니고, (7)의 (i)이 쓰입니다. $\mu = 0$일 때도 같습니다.
:::
