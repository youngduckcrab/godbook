---
title: 노이만 고윳값
title_en: Neumann Eigenvalues
aliases: [노이만 라플라시안의 고윳값, 상자의 노이만 고윳값, Neumann eigenvalue, Neumann spectrum, free membrane]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "35P05", "35J25"]
level: undergrad
summary: "𝐇¹ 이 𝐋² 에 콤팩트하게 들어가는 유계 열린집합에서 노이만 고윳값의 목록을 정한다. 첫째는 늘 0 이고, 둘째가 양수인 것은 영역이 연결인 것과 같으며, 둘째 고윳값이 평균을 뺀 푸앵카레 부등식의 가장 좋은 상수를 준다. 번호마다 노이만 고윳값은 디리클레 고윳값보다 크지 않고, 상자에서는 코사인의 곱으로 모두 적을 수 있다."
requires: [open-set-in-metric-space, compact-operator, l2-space-of-an-open-set, sobolev-space-h1, neumann-problem-in-weak-form, orthonormal-basis-of-a-hilbert-space, connected-space, dirichlet-eigenvalues-of-a-bounded-open-set, eigenvalues-of-a-compactly-embedded-form, local-approximation-in-h1, min-max-and-domain-monotonicity, product-and-change-of-variables-in-h1, change-of-variables-in-l2, rellich-theorem, sobolev-functions-on-an-interval]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Neumann Laplacian (pp.35–36)"
    checked: original
    note: "립시츠 경계를 갖는 유계 영역에서 이산 스펙트럼 정리를 1 만큼 옮겨 써서 목록과 μ₁ = 0 을 얻는다. 여기서는 콤팩트하게 들어간다는 것을 가정으로 적고, 0 의 고유공간으로 연결성을 읽는 (2)를 더했다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 10, Theorem 10.1 (p.58)"
    checked: original
    note: "노이만, 로뱅, 디리클레 고윳값의 크기를 최소최대 원리로 견준다. (4)는 그 가운데 노이만과 디리클레의 비교이다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, 직사각형의 스펙트럼, (b) Neumann BC (p.17), Spectral features in 2 dim, ii (p.18)"
    checked: original
    note: "직사각형의 노이만 고유함수와 고윳값을 적는다. (6)은 그것을 n 차원 상자에서, 빠진 고윳값이 없다는 것까지 증명한다. 정사각형의 노이만 목록은 출처가 변의 길이를 π 로 두고 적은 목록 0, 1, 1, 2, 4, 4 와 같은 예이다. 예시 '길쭉한 직사각형'은 한 변을 0 으로 줄일 때 첫째 디리클레 고윳값은 한없이 커지고 0 이 아닌 가장 작은 노이만 고윳값은 그대로라는 출처의 설명 ii 와 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이고, 포함사상 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$가 [[compact-operator|콤팩트 작용소]]라 하자. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], 평균 $\overline{u}$와 $\langle \mathsf{D}v, \mathsf{D}u \rangle$는 [[neumann-problem-in-weak-form|약한 꼴의 노이만 문제]]의 것이다.

**노이만 고윳값.** 실수 $\mu$에 대하여
$$
\begin{aligned}
&N_\mu(\Omega) = \{e \in \mathbf{H}^1(\Omega) : \\
&\quad \text{모든 } v \in \mathbf{H}^1(\Omega)\text{에서} \\
&\quad \langle \mathsf{D}v, \mathsf{D}e \rangle = \mu\langle v, e \rangle\}
\end{aligned}
$$
로 둔다. $N_\mu(\Omega) \ne \{0\}$인 $\mu$를 $\Omega$의 **노이만 고윳값**(Neumann eigenvalue)이라 하고, $N_\mu(\Omega)$의 $0$이 아닌 원소를 그 고유벡터라 한다.

다음이 성립한다.

1. (목록) 모든 $N_\mu(\Omega)$는 유한차원이다. 노이만 고윳값을 차원 $\dim N_\mu(\Omega)$만큼 되풀이하여 작은 것부터 늘어놓은 수열 $(\mu_k(\Omega))_{k \in \mathbb{N}}$이 있고, 모두 $0$ 이상이며 무한히 커진다. $\mu_k(\Omega)$의 고유벡터 $e_k$를 잡아 $\{e_k : k \in \mathbb{N}\}$이 $\mathbf{L}^2(\Omega)$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이고 $k \ne l$이면 $e_k \ne e_l$이게 할 수 있다. 그러면 모든 $v \in \mathbf{H}^1(\Omega)$에서
   $$
   \lVert \mathsf{D}v \rVert^2 = \sum_{k=1}^{\infty}\mu_k(\Omega)\langle v, e_k \rangle^2
   $$
   이다.
2. ($0$과 연결성) $\mu_1(\Omega) = 0$이다. $\mu_2(\Omega) > 0$인 것은 정확히 $\Omega$가 [[connected-space|연결]]일 때이고, 그때 $N_0(\Omega)$는 상수함수가 주는 원소 전체이다.
3. (가장 좋은 상수) $\Omega$가 연결이면 모든 $u \in \mathbf{H}^1(\Omega)$에서
   $$
   \lVert u - \overline{u}\,J_\Omega1 \rVert^2 \le \frac{1}{\mu_2(\Omega)}\lVert \mathsf{D}u \rVert^2
   $$
   이고, 이 부등식이 모든 $u$에서 성립하게 하는 상수 가운데 $1/\mu_2(\Omega)$가 가장 작다.
4. (디리클레 고윳값과의 비교) $\lambda_k(\Omega)$가 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이면 모든 자연수 $k$에서 $\mu_k(\Omega) \le \lambda_k(\Omega)$이다.
5. (늘이기와 옮기기) $s > 0$이고 $b \in \mathbb{R}^n$이며 $P$가 직교행렬이고 $\Omega' = \{sPx + b : x \in \Omega\}$라 하자. 포함사상 $\mathbf{H}^1(\Omega') \to \mathbf{L}^2(\Omega')$도 콤팩트 작용소이고 모든 $k$에서 $\mu_k(\Omega') = s^{-2}\mu_k(\Omega)$이다.
6. (상자) $\ell_1, \dots, \ell_n$이 양수이고 $Q = \{x \in \mathbb{R}^n : \text{모든 } j\text{에서 } 0 < x_j < \ell_j\}$라 하자. $(\mu_k(Q))$는 $0$ 이상인 정수의 열 $m = (m_1, \dots, m_n)$ 전체에 대한 수
   $$
   \pi^2\sum_{j=1}^{n}\frac{m_j^2}{\ell_j^2}
   $$
   을 작은 것부터 늘어놓은 것이다. $m$에 해당하는 고유벡터는 함수 $C_m(x) = \prod_{j=1}^{n}\cos(\pi m_jx_j/\ell_j)$가 준다. 특히 $\ell$이 $\ell_1, \dots, \ell_n$ 가운데 가장 큰 수이면 $\mu_2(Q) = \pi^2/\ell^2$이다.
:::

:::english
Let $\Omega$ be a non-empty bounded open subset of $\mathbb{R}^n$ for which the inclusion $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$ is a compact operator. The mean $\overline{u}$ and $\langle \mathsf{D}v, \mathsf{D}u \rangle$ are those of the Neumann problem in weak form.

**Neumann eigenvalues.** For real $\mu$ put
$$
\begin{aligned}
&N_\mu(\Omega) = \{e \in \mathbf{H}^1(\Omega) : \langle \mathsf{D}v, \mathsf{D}e \rangle = \mu\langle v, e \rangle \\
&\qquad\qquad \text{for every } v \in \mathbf{H}^1(\Omega)\}.
\end{aligned}
$$
A real $\mu$ with $N_\mu(\Omega) \ne \{0\}$ is called a **Neumann eigenvalue** of $\Omega$, and the non-zero elements of $N_\mu(\Omega)$ are its eigenvectors.

1. (The list) Every $N_\mu(\Omega)$ is finite-dimensional. The Neumann eigenvalues, each repeated $\dim N_\mu(\Omega)$ times, can be listed in increasing order as a sequence $(\mu_k(\Omega))_{k \in \mathbb{N}}$; all are at least $0$ and they tend to infinity. Eigenvectors $e_k$ of $\mu_k(\Omega)$ can be chosen so that $\{e_k : k \in \mathbb{N}\}$ is an orthonormal basis of $\mathbf{L}^2(\Omega)$ and $e_k \ne e_l$ for $k \ne l$. Then for every $v \in \mathbf{H}^1(\Omega)$
   $$
   \lVert \mathsf{D}v \rVert^2 = \sum_{k=1}^{\infty}\mu_k(\Omega)\langle v, e_k \rangle^2.
   $$
2. (Zero and connectedness) $\mu_1(\Omega) = 0$. We have $\mu_2(\Omega) > 0$ exactly when $\Omega$ is connected, and then $N_0(\Omega)$ consists of the elements given by constant functions.
3. (Best constant) If $\Omega$ is connected, then for every $u \in \mathbf{H}^1(\Omega)$
   $$
   \lVert u - \overline{u}\,J_\Omega1 \rVert^2 \le \frac{1}{\mu_2(\Omega)}\lVert \mathsf{D}u \rVert^2,
   $$
   and $1/\mu_2(\Omega)$ is the least constant for which this holds for every $u$.
4. (Comparison with Dirichlet eigenvalues) If $\lambda_k(\Omega)$ are the Dirichlet eigenvalues, then $\mu_k(\Omega) \le \lambda_k(\Omega)$ for every natural number $k$.
5. (Scaling and rigid motions) Let $s > 0$, $b \in \mathbb{R}^n$, $P$ an orthogonal matrix and $\Omega' = \{sPx + b : x \in \Omega\}$. The inclusion $\mathbf{H}^1(\Omega') \to \mathbf{L}^2(\Omega')$ is again a compact operator, and $\mu_k(\Omega') = s^{-2}\mu_k(\Omega)$ for every $k$.
6. (Boxes) Let $\ell_1, \dots, \ell_n > 0$ and $Q = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j \text{ for every } j\}$. Then $(\mu_k(Q))$ is the list in increasing order of the numbers
   $$
   \pi^2\sum_{j=1}^{n}\frac{m_j^2}{\ell_j^2}
   $$
   over all sequences $m = (m_1, \dots, m_n)$ of integers $m_j \ge 0$. The eigenvector belonging to $m$ is given by $C_m(x) = \prod_{j=1}^{n}\cos(\pi m_jx_j/\ell_j)$. In particular, if $\ell$ is the largest of $\ell_1, \dots, \ell_n$, then $\mu_2(Q) = \pi^2/\ell^2$.
:::

## 직관

디리클레 고윳값은 가장자리를 붙들어 맨 북의 울림이고, 노이만 고윳값은 가장자리를 놓아 준 막의 울림입니다. 놓아 준 막은 통째로 위아래로 움직일 수 있습니다. 이때 막은 전혀 휘지 않으므로 에너지가 들지 않고, 그래서 첫째 고윳값이 $0$입니다. 막이 두 장이면 저마다 따로 움직일 수 있으므로 $0$이 두 번 나옵니다. $0$이 몇 번 나오는지가 막이 이어져 있는지를 알려 줍니다.

가장자리를 놓아 주면 할 수 있는 모양이 늘어납니다. 모양이 많아지면 같은 번호의 최솟값은 작아지거나 그대로입니다. (4)는 이것을 식으로 적은 것입니다.

상자에서는 사인 대신 코사인이 나옵니다. 코사인은 양 끝에서 기울기가 $0$이므로 벽에 부딪히지 않고 평평하게 닿습니다.

## 증명

:::idea
$\mathbf{H}^1$의 내적을 형식으로 삼으면 고윳값은 $1 + \mu$가 됩니다. [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 결과를 $1$만큼 내려 읽습니다. (6)에서는 코사인의 곱이 고유벡터이고 조밀한 생성을 갖는다는 것으로 빠진 것이 없음을 압니다.
:::

:::hint
다른 고윳값의 고유벡터는 서로 직교합니다. 조밀한 생성을 갖는 직교하는 고유벡터들 모두와 직교하는 고유벡터는 없습니다.
:::

:::proof
$V = \mathbf{H}^1(\Omega)$, $H = \mathbf{L}^2(\Omega)$, 포함사상 $\iota$, $a(v, u) = \langle v, u \rangle_{\mathbf{H}^1}$로 둔다. 약한 꼴의 노이만 문제의 증명에서처럼 이것은 콤팩트하게 들어가는 공간의 고윳값의 가정을 만족하고 $V$는 무한차원이다. $a(v, e) = \lambda\langle v, e \rangle$인 것과 $\langle \mathsf{D}v, \mathsf{D}e \rangle = (\lambda - 1)\langle v, e \rangle$인 것은 같으므로, $N_\mu(\Omega)$는 $(a, \iota)$의 $1 + \mu$의 고유공간이다.

**1의 증명.** 그 항목의 (1)–(3)에서 나온다. $(a, \iota)$의 고윳값 목록 $(\lambda_k)$에서 $\mu_k(\Omega) = \lambda_k - 1$이다. $v = e$로 두면 $\mu\lVert e \rVert^2 = \lVert \mathsf{D}e \rVert^2 \ge 0$이므로 $\mu \ge 0$이다. $\mathbf{H}^1(\Omega)$는 $\mathbf{L}^2(\Omega)$에서 조밀하므로 고유계는 $\mathbf{L}^2(\Omega)$의 정규직교 기저를 이룬다. 마지막 식은 $a(v, v)$의 식에서 $\lVert v \rVert^2$의 식을 뺀 것이다.

**2의 증명.** $e \in N_0(\Omega)$인 것은 정확히 $\mathsf{D}e = 0$일 때이고($v = e$로 둔다), $J_\Omega1$은 $N_0(\Omega)$의 $0$이 아닌 원소이므로 $\mu_1(\Omega) = 0$이다. $\Omega$가 연결이면 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (3)에 의해 $N_0(\Omega)$는 상수들이고 차원이 $1$이므로 $\mu_2(\Omega) > 0$이다. $\Omega$가 연결이 아니면 서로소이고 공집합이 아닌 열린집합 $V_1$, $V_2$의 합집합이고, $V_1$에서 $1$이고 $V_2$에서 $0$인 함수와 $V_2$에서 $1$이고 $V_1$에서 $0$인 함수가 주는 원소는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 (2)의 (ii)에 의해 $\mathbf{H}^1(\Omega)$에 들고 약한 기울기가 $0$이며 일차독립이다. 따라서 $\mu_2(\Omega) = 0$이다.

**3의 증명.** $w = u - \overline{u}\,J_\Omega1$이면 $\langle w, e_1 \rangle = 0$이고 $\mathsf{D}w = \mathsf{D}u$이므로 (1)에 의해 $\lVert \mathsf{D}u \rVert^2 = \sum_{k \ge 2}\mu_k(\Omega)\langle w, e_k \rangle^2 \ge \mu_2(\Omega)\lVert w \rVert^2$이다. $u = e_2$이면 $\overline{u} = 0$이고 등호가 성립하므로 상수를 더 줄일 수 없다.

**4의 증명.** $\mathbf{H}^1_0(\Omega)$와 포함사상, 형식 $\langle v, u \rangle_{\mathbf{H}^1}$의 고윳값 목록은 같은 까닭으로 $(1 + \lambda_k(\Omega))$이다. 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{H}^1(\Omega)$는 형식의 값과 $\mathbf{L}^2(\Omega)$의 노름을 그대로 지키므로 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (2)에 의해 $1 + \mu_k(\Omega) \le 1 + \lambda_k(\Omega)$이다.

**5의 증명.** $T(x) = sPx + b$라 하자. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (2)에 의해 $T^*$는 $\mathbf{H}^1(\Omega')$에서 $\mathbf{H}^1(\Omega)$로의 전단사이고 양쪽으로 유계이며, $\mathbf{L}^2$에서도 그렇다. 따라서 [[compact-operator|콤팩트 작용소]]의 (3)에 의해 $\Omega'$의 포함사상도 콤팩트이다. 그 (4)의 (i)과 (ii), [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (3)에 의해 모든 $v, e \in \mathbf{H}^1(\Omega')$에서 $\langle T^*v, T^*e \rangle = s^{-n}\langle v, e \rangle$이고 $\langle \mathsf{D}T^*v, \mathsf{D}T^*e \rangle = s^{2-n}\langle \mathsf{D}v, \mathsf{D}e \rangle$이다(노름의 식에 $v + e$와 $v - e$를 넣고 뺀다). 그러므로 $e \in N_\mu(\Omega')$인 것은 정확히 $T^*e \in N_{s^2\mu}(\Omega)$일 때이다.

**6의 증명.** $Q$의 포함사상은 [[rellich-theorem|렐리히 정리]]의 (2)의 (i)에 의해 콤팩트이다. $\mu_m = \pi^2\sum_jm_j^2/\ell_j^2$으로 쓰면 $C_m$은 $\mathbb{R}^n$에서 매끄럽고 $-\operatorname{lap}C_m = \mu_mC_m$이며, $\sin0 = \sin(\pi m_j) = 0$이므로 면 $x_j = 0$과 $x_j = \ell_j$에서 $\partial_jC_m = 0$이다. $n \ge 2$이면 약한 꼴의 노이만 문제의 (5)에 의해, $n = 1$이면 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (4)를 $v$와 $C_m'$이 주는 원소에 써서 $J_QC_m \in N_{\mu_m}(Q)$이다. 유계 열린집합의 디리클레 고윳값의 (5)의 (ii)에 의해 $J_QC_m$들은 $0$이 아니고 둘씩 직교하며 그 생성은 $\mathbf{L}^2(Q)$에서 조밀하다.

$e \in N_\mu(Q)$이면 $\mu\langle J_QC_m, e \rangle = \langle \mathsf{D}J_QC_m, \mathsf{D}e \rangle = \mu_m\langle J_QC_m, e \rangle$이므로, $\mu_m \ne \mu$이면 $\langle J_QC_m, e \rangle = 0$이다. $\mu_m = \mu$인 $J_QC_m$은 일차독립이므로 (1)에 의해 유한 개이다. $e$에서 그것들의 생성으로의 직교사영을 뺀 것은 $N_\mu(Q)$의 원소이면서 모든 $J_QC_m$과 직교하므로 $0$이다. 곧 $\mu_m = \mu$인 $J_QC_m$들은 $N_\mu(Q)$의 기저이다. 이것이 목록에 관한 주장이다. $m = (0, \dots, 0)$에서 $0$이 한 번 나오고, 다음으로 작은 값은 가장 긴 변의 방향에서만 $m_j = 1$인 $\pi^2/\ell^2$이다.
:::

## 예시와 반례

:::example[정사각형의 두 목록]
$Q = (0, 1) \times (0, 1)$에서 노이만 고윳값을 $\pi^2$으로 나눈 것은 $0, 1, 1, 2, 4, 4, \dots$이고 디리클레 고윳값을 $\pi^2$으로 나눈 것은 $2, 5, 5, 8, 10, 10, \dots$입니다. 번호마다 앞의 것이 작습니다.
:::

:::example[길쭉한 직사각형]
$Q = (0, 1) \times (0, \frac1{10})$이면 $\mu_2(Q) = \pi^2$이고 고유벡터는 $\cos(\pi x_1)$이 줍니다. 짧은 변을 더 줄여도 $\mu_2$는 변하지 않습니다. 반면 $\lambda_1(Q) = 101\pi^2$이고 짧은 변을 줄이면 한없이 커집니다. 놓아 준 막은 짧은 방향으로 휘지 않아도 되지만 붙들어 맨 막은 좁은 폭 안에서 올라갔다 내려와야 합니다.
:::

:::counterexample[조각이 무한히 많은 열린집합]
$D_k = (2^{-k}, 2^{-k+1}) \times (0, 1)$($k \in \mathbb{N}$)의 합집합을 $\Omega$라 합시다. $D_k$에서만 $1$이고 나머지에서 $0$인 함수가 주는 원소는 모두 $\mathbf{H}^1(\Omega)$에 들고 $\mathsf{D} = 0$입니다. 이들은 일차독립이므로 $N_0(\Omega)$가 무한차원입니다. 이 $\Omega$에서는 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$가 콤팩트 작용소가 아니어서 (1)을 쓸 수 없습니다. 디리클레 고윳값의 목록은 이 $\Omega$에도 있습니다.
:::

## 확인 질문

:::check[구간 (0, ℓ) 에서 노이만 고윳값과 디리클레 고윳값은 어떤 관계인가?]
노이만 고윳값은 $\pi^2(k-1)^2/\ell^2$, 디리클레 고윳값은 $\pi^2k^2/\ell^2$입니다($k \in \mathbb{N}$). 곧 $\mu_{k+1} = \lambda_k$이고, $0$을 빼면 두 목록이 같습니다.
:::

:::check[0 이 노이만 고윳값의 목록에 정확히 세 번 나오면 Ω 의 모양에 대하여 무엇을 알 수 있는가?]
$N_0(\Omega)$는 약한 기울기가 $0$인 원소 전체이고, 이런 원소는 연결된 조각마다 상수입니다. 조각마다 하나씩 따로 고를 수 있으므로 차원이 $3$이면 $\Omega$는 연결된 조각 세 개로 이루어집니다.
:::
