---
title: 푸아송 방정식의 고유함수 전개
title_en: Eigenfunction Expansion for the Poisson Equation
aliases: [고유함수 전개, 디리클레 고유함수로 푸는 푸아송 방정식, 공명과 고윳값, eigenfunction expansion, resonance]
kind: method
field: partial-differential-equations
msc: ["35J05", "35P10", "35C10"]
level: grad
summary: "유계 영역에서 오른쪽이 0 이 아닌 방정식 −lap u − μu = f 를 디리클레 고유함수로 전개해 푸는 절차이다. 자료의 계수를 고윳값과 μ 의 차로 나누면 해의 계수가 된다. μ 가 고윳값이면 풀리는 조건이 생기고, 고윳값에 가까우면 해가 커진다. 급수가 안쪽에서 도함수까지 고르게 수렴하는 조건과, 삼차원 이하에서 경계까지 고르게 수렴한다는 것을 보인다."
requires: [dirichlet-eigenvalues-of-a-bounded-open-set, eigenvalues-of-a-compactly-embedded-form, smoothness-of-eigenfunctions, min-max-and-domain-monotonicity, classical-and-weak-solutions, weak-solution-of-the-dirichlet-problem, laplacian-eigenvalues-on-a-disc, zeros-of-bessel-functions, green-function-of-a-bounded-domain, representation-by-green-functions, boundary-continuity-by-barriers, classical-solvability-of-the-poisson-problem, polar-coordinates-in-rn, extension-from-a-dense-subspace, space-of-bounded-functions-is-banach, termwise-partial-differentiation-of-series, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, sobolev-space-h1-zero, orthonormal-basis-of-a-hilbert-space, harmonic-function-in-rn, diameter, interior-and-closure, boundary]
sources:
  - ref: dionne-partial-differential-equations
    loc: "직사각형, 원판, 공의 고유값 문제 laplace.tex:5745–6337, 고유벡터의 정규직교 기저 elliptic.tex:2592–2617, 라플라시안의 고윳값과 푸아송 방정식의 급수해 elliptic.tex:3094–3224"
    checked: original
    note: "출처는 상자와 원판의 고유함수를 변수분리로 구하고, 고유함수가 정규직교 기저를 이룬다는 것을 콤팩트 작용소로 보인다. elliptic.tex:3173–3186 의 예는 −Δu = f 의 해의 계수를 f 의 계수를 고윳값으로 나누어 얻으며, 이것이 (2)에서 μ = 0 인 경우이다. 바로 뒤의 예(elliptic.tex:3188–3224)는 그린 함수를 고유함수로 전개한다. 이 항목은 μ 가 있는 방정식과 공명 (4)를 함께 다루고, 안쪽에서 도함수까지 수렴한다는 (5)와 경계까지 고르게 수렴한다는 (6)을 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], 고윳값의 목록 $(\lambda_k)$와 고유공간 $E_\lambda(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 것이다. $(e_k)_{k \in \mathbb{N}}$은 그 (1)의 정규직교인 고유벡터이고, $f \in \mathbf{L}^2(\Omega)$에 대하여 $f_k = \langle f, e_k\rangle$이다. $\mu$는 실수이다. 방정식
$$
\begin{aligned}
-\operatorname{lap}u - \mu u &= f, \\
\text{경계에서 } u &= 0 \qquad (\mathrm{P})
\end{aligned}
$$
의 해는 그 항목의 (7)의 뜻으로, 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\langle\mathsf{D}v, \mathsf{D}u\rangle - \mu\langle v, u\rangle = \langle v, f\rangle$인 $u \in \mathbf{H}^1_0(\Omega)$이다. 이 항목의 부호는 $-\operatorname{lap}$이다.

**고유함수 전개**는 자료를 고유함수로 전개하고 계수를 나누어 (P)를 푸는 다음 절차이다.

- **쓸 수 있는 때.** 영역이 유계이고 경계 조건이 영역 전체의 경계에서 $0$이며 $f \in \mathbf{L}^2(\Omega)$일 때. 수를 얻으려면 고유함수를 알아야 하므로 상자, 원판처럼 변수가 나뉘는 영역이어야 한다.
- **첫째 단계.** 경계값 $g$가 $0$이 아니면 $g$를 안으로 늘인 함수 $G$를 빼고, $u - G$의 방정식으로 바꾼다.
- **둘째 단계.** 고유함수 $e_k$와 고윳값 $\lambda_k$를 적는다. 상자에서는 사인의 곱, 원판에서는 베셀 함수와 삼각함수의 곱이다((3)).
- **셋째 단계.** 계수 $f_k = \langle f, e_k\rangle$를 적분으로 구한다.
- **넷째 단계.** $\mu$가 고윳값인지 본다. 고윳값이면 $\lambda_k = \mu$인 모든 $k$에서 $f_k = 0$인지 확인한다. 하나라도 $0$이 아니면 해가 없다.
- **다섯째 단계.** $u = \sum f_k(\lambda_k - \mu)^{-1}e_k$를 적는다. 합은 $\lambda_k \ne \mu$인 $k$에서 한다. $\mu$가 고윳값이면 $E_\mu(\Omega)$의 원소를 마음대로 더한다.
- **여섯째 단계.** 수렴의 뜻을 확인한다. 언제나 $\mathbf{H}^1$에서 수렴하고((2)), 점에서의 값이나 도함수를 쓰려면 (5)나 (6)의 가정을 본다.
- **안 되는 때.** 영역이 유계가 아닐 때((1)의 목록이 없을 수 있다), 고유함수를 모르는 영역에서 수를 구할 때, 경계값을 빼지 않고 그대로 전개할 때(부분합이 경계에서 늘 $0$이므로 경계값을 맞추지 못한다).

다음이 성립한다.

1. (**있는지와 하나인지**) $\mu$가 고윳값이 아니면 (P)의 해는 정확히 하나이다. $\mu$가 고윳값이면 해가 있는 것은 정확히 $\lambda_k = \mu$인 모든 $k$에서 $f_k = 0$일 때이고, 그때 두 해의 차는 $E_\mu(\Omega)$의 원소이다.
2. (**급수**) (P)에 해가 있으면
   $$
   u_0 = \sum_{k : \lambda_k \ne \mu}\frac{f_k}{\lambda_k - \mu}\,e_k
   $$
   는 $\mathbf{H}^1$의 노름에 대한 순서 없는 합으로 정해지고 (P)의 해이다. 유한집합 $F \subseteq \{k : \lambda_k \ne \mu\}$에서의 부분합은 $f$를 $\sum_{k \in F}f_ke_k$로 바꾼 (P)의 해이다.
3. (**상자와 원판**) $f = J_\Omega f_0$이고 $f_0 \in \mathcal{R}^2(\Omega)$라 하자.
   - (i) $\Omega = Q = \prod_{j=1}^{n}(0, \ell_j)$이면, $m \in \mathbb{N}^n$마다 $S_m(x) = \prod_j\sin(\pi m_jx_j/\ell_j)$로 둘 때 $2^{n/2}\operatorname{vol}(Q)^{-1/2}J_QS_m$ 전체를 $(e_k)$로 잡을 수 있다. $\mu$가 고윳값이 아니면 (P)의 해는
     $$
     \begin{aligned}
     &\sum_{m \in \mathbb{N}^n}\frac{2^n}{\operatorname{vol}(Q)}\int_Qf_0S_m \\
     &\quad \cdot \frac{1}{\pi^2\sum_jm_j^2/\ell_j^2 - \mu}\,J_QS_m
     \end{aligned}
     $$
     이다.
   - (ii) $\Omega = B(0, R) \subseteq \mathbb{R}^2$이면, $\Phi$가 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 $\Phi^{\mathrm{c}}_{m,k}$($m \ge 0$)와 $\Phi^{\mathrm{s}}_{m,k}$($m \ge 1$)를 한 번씩 움직일 때 함수 $\Phi(x/R)$가 주는 원소를 노름으로 나눈 것 전체를 $(e_k)$로 잡을 수 있다. 그 고윳값은 $j_{m,k}^2/R^2$이다.
4. (**공명**) $\mu$가 고윳값이 아니면 (P)의 해 $u$는 모든 $k$에서
   $$
   \frac{|f_k|}{|\lambda_k - \mu|} \le \lVert u \rVert \le \frac{\lVert f \rVert}{\min_l|\lambda_l - \mu|}
   $$
   를 만족한다. $f_k \ne 0$이면 $f$를 고정하고 $\mu$를 $\lambda_k$로 보낼 때 $\lVert u \rVert \to \infty$이다.
5. (**안쪽에서 도함수까지**) $e_k = J_\Omega E_k$인 매끄러운 $E_k : \Omega \to \mathbb{R}$를 [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (2)의 것이라 하자. $f = J_\Omega\varphi$, $\varphi \in C_c^\infty(\Omega)$이고 (P)에 해가 있으면
   $$
   U = \sum_{k : \lambda_k \ne \mu}\frac{f_k}{\lambda_k - \mu}\,E_k
   $$
   와 이 급수를 항마다 몇 번이든 편미분한 것은 $\Omega$에 포함되는 모든 콤팩트 집합에서 고르게 절대수렴한다. $U$는 매끄럽고 $u_0 = J_\Omega U$이며 $\Omega$의 모든 점에서 $-\operatorname{lap}U - \mu U = \varphi$이다.
6. (**경계까지 고르게**) $n \le 3$이고 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]이 성립한다고 하자. $d = \operatorname{diam}\Omega$이고 $\Gamma > 0$은 $n = 1, 2, 3$일 때 차례로
   $$
   \Gamma^2 = \frac{d^3}{48}, \quad \frac{d^2}{8\pi}, \quad \frac{d}{4\pi}
   $$
   인 수이다.
   - (i) $\mu = 0$이면 (P)의 해는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$인 함수 $v$ 하나로 주어지고, $|v| \le \Gamma\lVert f \rVert$이다. (5)의 $E_k$도 $\partial\Omega$에서 $0$으로 두면 $\overline{\Omega}$에서 연속이고 $|E_k| \le \Gamma\lambda_k$이다.
   - (ii) $\mu = 0$일 때 $\sum_{k=1}^{\infty}\lambda_k^{-1}f_kE_k$는 $\overline{\Omega}$에서 $v$로 고르게 절대수렴하고, 모든 $K$에서
     $$
     \begin{aligned}
     &\Bigl|v - \sum_{k=1}^{K}\frac{f_k}{\lambda_k}E_k\Bigr| \\
     &\quad \le \Gamma\Bigl(\sum_{k > K}f_k^2\Bigr)^{1/2}
     \end{aligned}
     $$
     이다.
   - (iii) $\mu$가 임의이고 (P)에 해가 있으면 $u_0$은 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$인 함수로 주어지고, 급수 $\sum_{\lambda_k \ne \mu}f_k(\lambda_k - \mu)^{-1}E_k$는 그 함수로 $\overline{\Omega}$에서 고르게 절대수렴한다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$. The spaces $\mathbf{L}^2(\Omega)$ and $\mathbf{H}^1_0(\Omega)$, the map $J_\Omega$, the list $(\lambda_k)$ of Dirichlet eigenvalues and the eigenspaces $E_\lambda(\Omega)$ are those of the corresponding entries. Let $(e_k)_{k \in \mathbb{N}}$ be orthonormal eigenvectors, and for $f \in \mathbf{L}^2(\Omega)$ put $f_k = \langle f, e_k\rangle$. Let $\mu$ be real. A solution of (P), $-\operatorname{lap}u - \mu u = f$ with $u = 0$ on the boundary, is an element $u \in \mathbf{H}^1_0(\Omega)$ with $\langle\mathsf{D}v, \mathsf{D}u\rangle - \mu\langle v, u\rangle = \langle v, f\rangle$ for all $v \in \mathbf{H}^1_0(\Omega)$. The sign convention here is $-\operatorname{lap}$.

**Eigenfunction expansion** is the following procedure, which solves (P) by expanding the data in eigenfunctions and dividing the coefficients.

- **When it applies.** The domain is bounded, the boundary condition is zero on the whole boundary, and $f \in \mathbf{L}^2(\Omega)$. To obtain numbers the eigenfunctions must be known, so the domain should be one where the variables separate, such as a box or a disc.
- **First step.** If the boundary values $g$ are not zero, extend $g$ to a function $G$ inside, and pass to the equation for $u - G$.
- **Second step.** Write down the eigenfunctions $e_k$ and eigenvalues $\lambda_k$: products of sines on a box, products of Bessel and trigonometric functions on a disc, see (3).
- **Third step.** Compute the coefficients $f_k = \langle f, e_k\rangle$ as integrals.
- **Fourth step.** Check whether $\mu$ is an eigenvalue. If it is, check that $f_k = 0$ for all $k$ with $\lambda_k = \mu$; if one of these is not zero there is no solution.
- **Fifth step.** Write $u = \sum f_k(\lambda_k - \mu)^{-1}e_k$, summing over $\lambda_k \ne \mu$. If $\mu$ is an eigenvalue, any element of $E_\mu(\Omega)$ may be added.
- **Sixth step.** Check the sense of convergence. The series always converges in $\mathbf{H}^1$, see (2); for values at points or derivatives look at the assumptions of (5) or (6).
- **When it fails.** The domain is unbounded (the list in (1) may not exist); numbers are wanted on a domain whose eigenfunctions are unknown; nonzero boundary values are expanded directly without subtracting them (the partial sums are always zero on the boundary).

The following hold.

1. (**Existence and uniqueness**) If $\mu$ is not an eigenvalue, (P) has exactly one solution. If $\mu$ is an eigenvalue, (P) has a solution if and only if $f_k = 0$ for all $k$ with $\lambda_k = \mu$, and then two solutions differ by an element of $E_\mu(\Omega)$.
2. (**The series**) If (P) has a solution, then $u_0 = \sum_{k : \lambda_k \ne \mu}\frac{f_k}{\lambda_k - \mu}e_k$ exists as an unordered sum in the norm of $\mathbf{H}^1$ and is a solution of (P). The partial sum over a finite set $F \subseteq \{k : \lambda_k \ne \mu\}$ is a solution of (P) with $f$ replaced by $\sum_{k \in F}f_ke_k$.
3. (**Boxes and discs**) Let $f = J_\Omega f_0$ with $f_0 \in \mathcal{R}^2(\Omega)$.
   - (i) If $\Omega = Q = \prod_{j=1}^{n}(0, \ell_j)$ and $S_m(x) = \prod_j\sin(\pi m_jx_j/\ell_j)$ for $m \in \mathbb{N}^n$, then the elements $2^{n/2}\operatorname{vol}(Q)^{-1/2}J_QS_m$ can be taken as $(e_k)$. If $\mu$ is not an eigenvalue, the solution of (P) is $\sum_{m \in \mathbb{N}^n}\frac{2^n\int_Qf_0S_m}{\operatorname{vol}(Q)(\pi^2\sum_jm_j^2/\ell_j^2 - \mu)}J_QS_m$.
   - (ii) If $\Omega = B(0, R) \subseteq \mathbb{R}^2$, let $\Phi$ run once through the functions $\Phi^{\mathrm{c}}_{m,k}$ ($m \ge 0$) and $\Phi^{\mathrm{s}}_{m,k}$ ($m \ge 1$) of the entry on the Laplacian on a disc. The elements given by $\Phi(x/R)$, divided by their norms, can be taken as $(e_k)$, with eigenvalues $j_{m,k}^2/R^2$.
4. (**Resonance**) If $\mu$ is not an eigenvalue, the solution $u$ of (P) satisfies $\frac{|f_k|}{|\lambda_k - \mu|} \le \lVert u \rVert \le \frac{\lVert f \rVert}{\min_l|\lambda_l - \mu|}$ for every $k$. If $f_k \ne 0$ and $f$ is fixed, then $\lVert u \rVert \to \infty$ as $\mu \to \lambda_k$.
5. (**Derivatives in the interior**) Let $E_k : \Omega \to \mathbb{R}$ be the smooth functions with $e_k = J_\Omega E_k$. If $f = J_\Omega\varphi$ with $\varphi \in C_c^\infty(\Omega)$ and (P) has a solution, then $U = \sum_{k : \lambda_k \ne \mu}\frac{f_k}{\lambda_k - \mu}E_k$ and all series obtained by differentiating it term by term converge absolutely and uniformly on every compact subset of $\Omega$. The function $U$ is smooth, $u_0 = J_\Omega U$, and $-\operatorname{lap}U - \mu U = \varphi$ at every point of $\Omega$.
6. (**Uniform convergence up to the boundary**) Let $n \le 3$ and let the exterior ball condition hold at every point of $\partial\Omega$. Put $d = \operatorname{diam}\Omega$ and let $\Gamma > 0$ be given by $\Gamma^2 = \frac{d^3}{48}$, $\frac{d^2}{8\pi}$, $\frac{d}{4\pi}$ for $n = 1, 2, 3$.
   - (i) For $\mu = 0$ the solution of (P) is given by exactly one function $v$ that is continuous on $\overline{\Omega}$ and zero on $\partial\Omega$, and $|v| \le \Gamma\lVert f \rVert$. The functions $E_k$ of (5), set equal to $0$ on $\partial\Omega$, are continuous on $\overline{\Omega}$ and $|E_k| \le \Gamma\lambda_k$.
   - (ii) For $\mu = 0$ the series $\sum_{k=1}^{\infty}\lambda_k^{-1}f_kE_k$ converges to $v$ absolutely and uniformly on $\overline{\Omega}$, and $|v - \sum_{k=1}^{K}\frac{f_k}{\lambda_k}E_k| \le \Gamma(\sum_{k > K}f_k^2)^{1/2}$ for every $K$.
   - (iii) For any $\mu$ such that (P) has a solution, $u_0$ is given by a function that is continuous on $\overline{\Omega}$ and zero on $\partial\Omega$, and the series $\sum_{\lambda_k \ne \mu}f_k(\lambda_k - \mu)^{-1}E_k$ converges to it absolutely and uniformly on $\overline{\Omega}$.
:::

## 직관

대칭행렬 $A$의 연립방정식 $(A - \mu)u = f$를 생각해 봅시다. $A$의 고유벡터를 기저로 잡으면 방정식은 좌표마다 $(\lambda_k - \mu)u_k = f_k$로 풀어지고, 나누기만 하면 됩니다. 어떤 $\lambda_k$가 $\mu$와 같으면 그 좌표의 방정식은 $0 \cdot u_k = f_k$가 되어, $f_k \ne 0$이면 해가 없고 $f_k = 0$이면 $u_k$는 아무 수나 됩니다.

유계 영역의 $-\operatorname{lap}$은 경계값 $0$인 함수들 위에서 이런 대칭행렬처럼 행동합니다. 고유벡터가 무한히 많을 뿐입니다. 그래서 새로 물을 것은 무한합의 수렴입니다. 다행히 $\lambda_k \to \infty$이므로 나누는 일은 계수를 작게 만들고, 해의 급수는 자료의 급수보다 늘 잘 수렴합니다.

[[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]의 급수는 $\mathbf{L}^2$의 원소의 급수입니다. 온도를 한 점에서 알고 싶다면 그 점에서 수렴하는지 물어야 합니다. 삼차원까지는 그린 함수 $\mathfrak{G}(x, \cdot)$이 제곱적분가능해서, 점 $x$에서의 값이 $f$의 $\mathbf{L}^2$ 크기로 눌립니다. 이 사실 하나가 경계까지의 고른 수렴을 줍니다.

상자에서 오른쪽이 $f$인 문제를 푸는 방법은 둘입니다. 모든 변수로 전개하면 겹급수가 나오고 경계 조건이 저절로 맞습니다. 한 변수를 남기고 상미분방정식을 풀면 홑급수가 나오고 수렴이 훨씬 빠릅니다. 앞의 것이 이 절차이고, 손으로 계산할 때는 뒤의 것이 나은 일이 많습니다.

## 왜 올바른가

**(1)과 (2).** (1)은 유계 열린집합의 디리클레 고윳값의 (7)이고, $E_\mu(\Omega)$가 $\lambda_k = \mu$인 $e_k$들의 생성이라는 것을 썼습니다. (2)의 앞 문장은 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (6)의 (ii)와 (iii)입니다. 뒤 문장은 같은 번호를 $\sum_{k \in F}f_ke_k$에 쓴 것입니다.

**(3)의 (i).** $S_m$은 매끄럽고 $\partial Q$에서 $0$이며 $-\operatorname{lap}S_m = \lambda S_m$, $\lambda = \pi^2\sum_jm_j^2/\ell_j^2$입니다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_QS_m$은 $-\operatorname{lap}u = J_Q(\lambda S_m)$의 약한 해이고, [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)에 의해 모든 $v \in \mathbf{H}^1_0(Q)$에서 $\langle\mathsf{D}v, \mathsf{D}J_QS_m\rangle = \lambda\langle v, J_QS_m\rangle$입니다. 곧 $E_\lambda(Q)$의 원소입니다. 디리클레 고윳값의 (5)의 (i)에 의해 이들은 직교하고 노름의 제곱이 $2^{-n}\operatorname{vol}(Q)$이며 생성이 조밀하므로, 그 (4)에 의해 고윳값마다 고유공간의 기저를 이룹니다. 계수의 곱 $2^{n/2}\operatorname{vol}(Q)^{-1/2}$의 제곱이 식의 $2^n/\operatorname{vol}(Q)$입니다.

**(3)의 (ii).** 같은 까닭으로 $\Phi(x/R)$가 주는 원소는 고윳값이 $j_{m,k}^2/R^2$인 고유공간의 $0$이 아닌 원소이고, 원판 위의 라플라시안의 고윳값의 (4)에 의해 서로 직교합니다. 디리클레 고윳값의 (6)에 의해 고윳값이 $\lambda$인 이런 함수의 개수는 $\dim E_\lambda(B(0, R))$와 같습니다. 그래서 고윳값마다 이들은 고유공간의 직교기저입니다.

**(4).** 모든 $k$에서 $\langle u, e_k\rangle = f_k/(\lambda_k - \mu)$이고 $\{e_k\}$는 $\mathbf{L}^2(\Omega)$의 정규직교 기저이므로 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)에 의해 $\lVert u \rVert^2 = \sum_kf_k^2/(\lambda_k - \mu)^2$입니다. 한 항만 남기면 왼쪽, 분모를 가장 작은 것으로 바꾸면 오른쪽입니다. $\lambda_k \to \infty$이므로 최솟값이 있습니다.

**(5) 계수.** $\varphi \in C_c^\infty(\Omega)$이면 고유함수의 매끄러움의 (2)와 (1)에 의해 $\langle e_k, J_\Omega(\operatorname{lap}\varphi + \lambda_k\varphi)\rangle = 0$이므로 $f_k = -\lambda_k^{-1}\langle e_k, J_\Omega\operatorname{lap}\varphi\rangle$입니다. $\operatorname{lap}\varphi$도 $C_c^\infty(\Omega)$의 원소이므로 되풀이하면 모든 자연수 $N$에서
$$
|f_k| \le \lambda_k^{-N}\,\lVert J_\Omega\operatorname{lap}^N\varphi\rVert \qquad (\mathrm{A})
$$
입니다.

**(5) 고유함수의 크기.** 콤팩트 집합 $K \subseteq \Omega$에 대하여 모든 $x \in K$에서 $B(x, d_0) \subseteq \Omega$인 $d_0 > 0$을 잡습니다. $\lambda = \lambda_k \ge 1$이고 $x \in K$일 때 $V(y) = E_k(x + \lambda^{-1/2}y)$는 $B(0, d_0)$에서 매끄럽고 $-\operatorname{lap}V = V$이며([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)), $\int V^2 \le \lambda^{n/2}\int E_k^2 = \lambda^{n/2}$입니다. 고유함수의 매끄러움의 (3)을 $B(0, d_0)$와 $\Lambda = 1$에 쓰면, 편미분의 번호 열 $\alpha$(길이 $|\alpha|$)마다 $k$와 $x$에 상관없는 $C$가 있어 $|\partial_\alpha V(0)| \le C\lambda^{n/4}$이고, 따라서
$$
\sup_K|\partial_\alpha E_k| \le C\lambda_k^{n/4 + |\alpha|/2}
$$
입니다. $\lambda_k < 1$인 $k$는 유한 개입니다.

**(5) 수렴.** [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (5)에 의해 $c > 0$이 있어 $\lambda_k \ge ck^{2/n}$입니다. (A)에서 $N$을 크게 잡으면 $|f_k||\lambda_k - \mu|^{-1}\sup_K|\partial_\alpha E_k|$는 큰 $k$에서 $k^{-2}$의 상수배 이하입니다. [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (5)에 의해 $U$는 매끄럽고 항마다 미분해도 됩니다. $\Omega$에 포함되는 조르당 가측인 콤팩트 집합에서는 부분합이 $U$로 고르게 수렴하고 부분합의 제곱의 적분은 $\lVert u_0 \rVert^2$ 이하이므로 $U$의 제곱의 적분도 그렇고, $U \in \mathcal{R}^2(\Omega)$입니다. $\psi \in C_c(\Omega)$이면 $\int_\Omega U\psi$는 부분합의 적분의 극한 $\langle u_0, J_\Omega\psi\rangle$이므로 $J_\Omega U = u_0$입니다.

같은 논법으로 $\sum_kf_kE_k$도 콤팩트 집합에서 고르게 수렴하고 그 합은 $f = J_\Omega\varphi$를 줍니다. 두 연속함수가 같은 원소를 주므로([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)) 합은 $\varphi$입니다. 해가 있으므로 $\lambda_k = \mu$인 항은 $0$이고, 항마다 미분하면 $-\operatorname{lap}U - \mu U = \sum_{\lambda_k \ne \mu}f_kE_k = \varphi$입니다.

**(6) 그린 함수의 크기.** [[green-function-of-a-bounded-domain|그린 함수]] $\mathfrak{G} = \mathfrak{G}_\Omega$에 대하여 모든 $x \in \Omega$에서
$$
\int_{\Omega - \{x\}}\mathfrak{G}(x, y)^2\,dy \le \Gamma^2 \qquad (\mathrm{B})
$$
임을 봅시다. 그린 함수의 대칭([[representation-by-green-functions|그린 함수로 적은 해]]의 (2))으로 두 변수의 구실은 바꾸어도 됩니다. $n = 2$이면 그린 함수의 (2)의 (iii)과 [[polar-coordinates-in-rn|극좌표 적분]]에 의해 왼쪽은
$$
\begin{aligned}
&\frac{1}{4\pi^2}\cdot 2\pi\int_0^dr\ln^2\frac{d}{r}\,dr \\
&\quad = \frac{d^2}{2\pi}\int_0^1s\ln^2s\,ds = \frac{d^2}{8\pi}
\end{aligned}
$$
이하입니다. $n = 3$이면 $|\mathfrak{G}| \le \frac{1}{4\pi r}$이므로 $4\pi\int_0^d\frac{r^2}{16\pi^2r^2}\,dr = \frac{d}{4\pi}$ 이하입니다. $n = 1$이면 $x$를 포함하는 성분이 $(a, a + L)$, $L \le d$이고 $t = x - a$일 때 그 (5)의 (ii)의 식을 적분하면 $\frac{t^2(L - t)^2}{3L} \le \frac{L^3}{48}$입니다.

**(6)의 (i).** $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$인 함수 전체의 공간 $C_0$은 고른 노름으로 바나흐 공간입니다([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (4)의 닫힌 부분공간). $\varphi \in C_c^\infty(\Omega)$에 대하여 $-\operatorname{lap}v = \varphi$이고 경계에서 $0$인 고전적 해를 $T(J_\Omega\varphi) \in C_0$이라 하면, 그린 함수로 적은 해의 (1)에 의해 $v(x) = -\int_\Omega\mathfrak{G}(x, y)\varphi(y)\,dy$이고 (B)에 의해 $|v| \le \Gamma\lVert J_\Omega\varphi\rVert$입니다. $C_c^\infty(\Omega)$가 주는 원소 전체는 $\mathbf{H}^1_0(\Omega)$에서, $\mathbf{H}^1_0(\Omega)$는 $\mathbf{L}^2(\Omega)$에서 조밀하므로(공간 𝐇¹₀(Ω)의 정의와 (2)) [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $T$는 $\mathbf{L}^2(\Omega)$에서 $C_0$으로의 선형사상으로 늘어나고 $|Tf| \le \Gamma\lVert f \rVert$입니다.

$f$를 $\mu = 0$인 (P)의 해로 보내는 사상을 $S$라 합시다. 디리클레 문제의 약한 해의 (4)에 의해 $S$는 $\mathbf{L}^2(\Omega)$에서 연속이고, $\varphi \in C_c^\infty(\Omega)$가 주는 $f$에서는 고전적 해와 약한 해의 (1)에 의해 $Sf = J_\Omega(Tf)$입니다. $\Omega$가 유계이므로 고른 노름이 작으면 $\mathbf{L}^2$의 노름도 작고, 양변이 연속이므로 모든 $f$에서 $Sf = J_\Omega(Tf)$입니다. 이것이 $v = Tf$이고, 연속함수는 그것이 주는 원소로 정해지므로 하나뿐입니다. 또 $e_k = S(\lambda_ke_k)$이므로 $\lambda_kTe_k$는 $\Omega$에서 $E_k$와 같은 연속함수이고, $|E_k| = \lambda_k|Te_k| \le \Gamma\lambda_k$입니다.

**(6)의 (ii).** $F \subseteq \mathbb{N}$이 유한집합이고 $\varepsilon_k \in \{1, -1\}$이면 $T\bigl(\sum_{k \in F}\varepsilon_kf_ke_k\bigr) = \sum_{k \in F}\varepsilon_k\lambda_k^{-1}f_kE_k$입니다. 점 $x$에서 $\varepsilon_k$를 항이 모두 $0$ 이상이 되게 고르면
$$
\sum_{k \in F}\frac{|f_kE_k(x)|}{\lambda_k} \le \Gamma\Bigl(\sum_{k \in F}f_k^2\Bigr)^{1/2} \qquad (\mathrm{C})
$$
이고, 오른쪽은 $x$에 상관없습니다. $\sum f_k^2 < \infty$이므로 급수는 $\overline{\Omega}$에서 고르게 절대수렴합니다. $T$가 연속이므로 합은 $Tf = v$이고, 나머지는 $T\bigl(\sum_{k > K}f_ke_k\bigr)$이므로 그 크기는 적은 것과 같습니다.

**(6)의 (iii).** $u_0$은 $-\operatorname{lap}u = f + \mu u_0$을 만족하므로 (i)과 (ii)를 $f + \mu u_0$에 씁니다. $\lambda_k \ne \mu$이면 그 계수는 $f_k + \frac{\mu f_k}{\lambda_k - \mu} = \frac{\lambda_kf_k}{\lambda_k - \mu}$이고, $\lambda_k = \mu$이면 $0$입니다. $\lambda_k$로 나누면 적은 급수입니다.

## 예시와 반례

:::example[처음부터 끝까지 푼 예]
단위 정사각형 $Q = (0, 1)^2$에서 $-\operatorname{lap}u = 1$, 경계에서 $0$을 풉니다. 테두리를 고정하고 고르게 누른 막의 모양입니다.

첫째, 경계값이 $0$이므로 뺄 것이 없습니다. 둘째, 고유함수는 $S_{m,k} = \sin(m\pi x)\sin(k\pi y)$, 고윳값은 $\pi^2(m^2 + k^2)$입니다. 셋째, $\int_QS_{m,k}$는 $m$과 $k$가 모두 홀수이면 $\frac{4}{\pi^2mk}$이고 아니면 $0$입니다. 넷째, $\mu = 0$은 고윳값이 아닙니다. 다섯째, (3)의 식에 $n = 2$, $\operatorname{vol}(Q) = 1$을 넣으면
$$
\begin{aligned}
&u(x, y) \\
&= \sum_{m, k\text{ 홀수}}\frac{16\sin(m\pi x)\sin(k\pi y)}{\pi^4mk(m^2 + k^2)}
\end{aligned}
$$
입니다. 여섯째, $n = 2$이고 정사각형은 볼록해서 바깥 공 조건을 만족하므로([[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)) (6)에 의해 경계까지 고르게 수렴합니다.

중심에서 $m, k \le 1$까지의 값은 $0.08213$, $3$까지는 $0.07219$, $5$까지는 $0.07421$이고 극한은 약 $0.073671$입니다.
:::

:::example[고윳값에 걸린 진동수]
$\Omega = (0, 1)$에서 $-u'' - \pi^2u = f$를 봅시다. $\pi^2$은 첫 고윳값이고 고유함수는 $\sin(\pi x)$입니다.

$f = 1$이면 $\int_0^1\sin(\pi x)\,dx = \frac{2}{\pi} \ne 0$이므로 해가 없습니다. $f = \sin(2\pi x)$이면 첫 계수가 $0$이고, 둘째 계수를 $4\pi^2 - \pi^2$으로 나누어
$$
u = \frac{\sin(2\pi x)}{3\pi^2} + C\sin(\pi x)
$$
가 해 전체입니다. $f = 1$이고 $\mu$가 $\pi^2$보다 조금 작으면 해는 있지만 그 첫 항 $\frac{4}{\pi(\pi^2 - \mu)}\sin(\pi x)$가 아주 큽니다. 고유 진동수에 가깝게 흔들면 크게 흔들리는 공명이 이것입니다.
:::

:::example[경계값을 먼저 빼기]
$(0, 1)$에서 $-u'' = 0$, $u(0) = u(1) = 1$의 해는 $u = 1$입니다. 경계값을 빼지 않고 $1$을 사인으로 전개하면
$$
\sum_{m\text{ 홀수}}\frac{4}{m\pi}\sin(m\pi x)
$$
이고, $0 < x < 1$에서는 $1$로 수렴하지만 $x = 0$에서는 늘 $0$입니다. 이 급수를 항마다 두 번 미분한 것은 $0 < x < 1$에서 $0$으로 수렴하지 않고, 아예 수렴하지 않습니다. $G = 1$을 먼저 빼면 남는 문제의 해는 $0$이고 급수가 필요 없습니다.
:::

:::counterexample[유계가 아닌 영역]
$\mathbb{R}$에서 $-u'' = \lambda u$인 $u$는 지수함수, 일차식, 사인과 코사인의 일차결합이고, $0$이 아니면서 $\int_{\mathbb{R}}u^2 < \infty$인 것은 없습니다. 전개할 고유함수가 하나도 없습니다. 이런 영역에서는 합 대신 적분으로 전개하는 푸리에 변환이나 기본해를 씁니다.
:::

:::remark[사차원부터는]
(6)의 논법은 $\mathfrak{G}(x, \cdot)$이 제곱적분가능하다는 데서 나옵니다. 기본해의 크기는 $\lVert x - y \rVert^{2-n}$의 상수배이고, 그 제곱 $\lVert x - y \rVert^{4-2n}$은 $n \ge 4$이면 극의 둘레에서 적분할 수 없습니다. 그래서 $n \ge 4$에서는 $f \in \mathbf{L}^2(\Omega)$만으로 이 증명이 되지 않고, $f$에 더 많은 것을 가정해야 합니다. (2)와 (5)는 차원에 상관없습니다.
:::

## 확인 질문

:::check[단위 정사각형에서 $-\operatorname{lap}u - \mu u = \sin(\pi x)\sin(2\pi y)$는 어떤 $\mu$에서 풀리지 않습니까? 풀릴 때의 해는 무엇입니까?]
자료는 고윳값이 $5\pi^2$인 고유함수 자신입니다. $\mu \ne 5\pi^2$이면 $\frac{\sin(\pi x)\sin(2\pi y)}{5\pi^2 - \mu}$가 해이고, $\mu = 5\pi^2$이면 해가 없습니다. $\mu = 2\pi^2$처럼 다른 고윳값이면 그 고유함수와 자료가 직교하므로 해가 있고, $\sin(\pi x)\sin(\pi y)$의 상수배를 더할 수 있어 하나가 아닙니다.
:::

:::check[(4)의 오른쪽 부등식에서 등호가 성립하는 자료가 있습니까?]
있습니다. $|\lambda_k - \mu|$가 가장 작은 $k$에서 $f = e_k$로 두면 $u = e_k/(\lambda_k - \mu)$이므로 등호입니다. 그래서 이 상수는 줄일 수 없습니다.
:::
