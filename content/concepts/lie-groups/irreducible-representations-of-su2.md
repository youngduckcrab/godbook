---
title: SU(2)의 기약 연속 표현
title_en: Irreducible Continuous Representations of SU(2)
aliases: [SU(2) 의 기약 표현의 분류, 동차다항식 위의 SU(2) 의 표현, irreducible representations of SU(2), homogeneous polynomials and SU(2), classification of irreducible representations of SU(2)]
kind: theorem
field: lie-groups
msc: ["22E45", "22E47"]
level: undergrad
summary: SU(2) 는 두 복소 변수의 m차 동차 다항함수의 공간에 변수를 바꾸어 작용한다. 이 m + 1 차원 연속 표현은 기약이고, SU(2) 의 모든 기약 연속 표현은 차원이 같은 이런 표현과 동형이다.
requires: [set, function, function-composition, group-homomorphism, complex-field, complex-conjugate, power-of-a-complex-number, growth-of-complex-polynomial, polynomial-function, continuity-of-complex-operations, derivative-of-complex-valued-function, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, finite-sums-in-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, function-space-on-a-finite-set, general-linear-group-of-a-vector-space, matrix-space-metric, matrix-exponential, complex-matrix-exponential-laws, special-unitary-group, quaternion, lie-algebra, lie-algebras-of-classical-groups, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, representation-of-a-lie-algebra, irreducible-representations-of-sl2, continuous-representation-and-lie-algebra]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "5장 Basic Representation Theory, 3절 Examples of Representations, 3.4 Some Representations of SU(2), (5.1)–(5.5), p.71–72, Proposition 5.7 과 증명, p.72–73; 4절 The Irreducible Representations of su(2), Theorem 5.9, p.76, 증명의 끝, p.79; 8절 Group Versus Lie Algebra Representations, p.88 의 셋째 문단, Proposition 5.31 의 증명, p.89–90"
    checked: original
    note: "공간 V_m 과 Π_m 은 (5.1), (5.2)이고, 역행렬을 쓰는 까닭도 p.71 에 있다. (4)의 H, X, Y 의 식은 p.72 의 H 에 관한 식과 (5.5)이다. 출처는 편미분의 연쇄법칙으로 (5.3)을 얻고, 이 항목은 변수를 고정하고 곱의 미분만 쓴다. 출처는 Π_m 이 연속이라는 것을 따로 적지 않는다. 기약의 증명은 다르다. 출처는 Proposition 5.7 에서 불변 부분공간의 원소에 π_m(X) 를 되풀이하고, 이 항목은 표준 모형과의 동형으로 보인다. p.79 는 u_k = (−1)^k (m!/(m − k)!) z₁^k z₂^{m−k} 를 기저로 잡아 같은 동형을 적는다. (6)의 (i)은 p.71 이, (ii)는 p.88 이 말한다. p.71 은 Π_m 이 모두 기약이라는 것도 함께 적는다((5)). 식 (5.3)이 𝔰𝔩(2; ℂ) 의 원소에서도 성립한다는 것을 p.72 는 복소 선형으로 넓히는 방법이 하나뿐이라는 것으로 보인다((4)의 증명의 뒷부분). p.89–90 은 E₁ = (i/2)H 의 고윳값 (i/2)(m − 2k) 로 exp(2πE₁) = −I 에서의 값을 구해, m 이 짝수이면 Π_m(−I) = I 임을 보인다. 이것은 (3)의 둘째 문장, 또 두 확인 질문의 계산과 겹친다."
  - ref: etingof-lie-groups
    loc: "11.4절 Representations of sl_2, 첫 문단, Theorem 11.16 (i), (iii), p.63, (iii)의 증명, p.64; 27.3절 Representations of GL_n(ℂ), p.139; 32.5절 Representations of complex, real and quaternionic type, Example 32.13, p.167"
    checked: original
    note: "두 변수의 n 차 다항식의 공간 V_n 위의 𝔰𝔩₂ 의 표현을 e = x∂_y, f = y∂_x, h = x∂_x − y∂_y 로 준다. 변수를 행렬로 바로 바꾼 것이라 이 항목의 식과 부호와 변수의 역할이 다르다. V_0 이 자명하고 V_1 이 행렬에 의한 표현이라는 문장은 (7)과 겹친다. V_2 는 딸림 표현이라고 적으며, 첫째 예시가 m = 2 인 경우이다. Theorem 11.16 의 (i), (iii)은 𝔰𝔩₂ 의 표현에 관한 것으로 (5), (6)에 대응하고, p.64 는 w_m 을 n(n − 1)…(n − m + 1)x^{n−m}y^m 으로 보내는 동형을 준다. Example 32.13 은 차원이 n + 1 인 기약 표현을 L_n = SⁿV (V = ℂ²) 로 적는다. 반례 'U(2)에는 1차원 기약 연속 표현이 여럿 있다' 의 행렬식은 p.139 가 GL_n 의 1차원 표현('determinant character')으로 든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
[[special-unitary-group|유니터리 군과 특수 유니터리 군]] $\operatorname{SU}(2)$의 원소는 $|\alpha|^2 + |\beta|^2 = 1$인 복소수 $\alpha$, $\beta$에 대한 $U = \begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix}$이다. 연속 표현, 기약, 동형 $\cong$, 자명한 연속 표현과 표준 연속 표현, $\Sigma_*$, $\Sigma_*^{\mathbb{C}}$는 [[continuous-representation-and-lie-algebra|연속 표현과 리 대수의 표현]]의 것이다. $H$, $X$, $Y$는 [[representation-of-a-lie-algebra|리 대수의 표현]]의 (6), $\mathcal{V}_m$은 [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (1)의 것이다. $m$은 $0$ 이상인 정수이다. 정수와 실수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

**동차 다항함수의 공간.** $\mathbb{C}^2$에서 $\mathbb{C}$로의 함수 전체는 점마다의 덧셈과 스칼라배로 $\mathbb{C}$ 위의 벡터공간이다([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (1)). $0 \le k \le m$인 정수 $k$마다 $z = (z_1, z_2) \in \mathbb{C}^2$에서의 값이
$$
p_k(z) = z_1^k z_2^{m-k}
$$
인 함수를 $p_k$라 하고($0$제곱은 $1$이다), $\mathcal{P}_m = \operatorname{span}_{\mathbb{C}}(p_0, \dots, p_m)$으로 둔다. $\mathcal{P}_m$의 원소를 두 복소 변수의 **$m$차 동차 다항함수**(homogeneous polynomial function)라 한다. 영함수도 여기에 든다. 원소는 식이 아니라 $\mathbb{C}^2$ 위의 함수이다. $p_k$는 $m$에도 따르지만 적지 않는다. 한 실변수의 다항함수 전체를 나타내는 [[polynomial-function|다항함수]]의 $\mathcal{P}_n$과는 다른 공간이다.

**작용.** $U \in \operatorname{SU}(2)$이고 $f \in \mathcal{P}_m$이면 $\Pi_m(U)f$를 $z$에서의 값이
$$
(\Pi_m(U)f)(z) = f(U^{-1}z)
$$
인 함수 $\mathbb{C}^2 \to \mathbb{C}$로 정한다. $\mathbb{C}^{m+1}$의 표준기저는 $u_k = e_{k+1}$($0 \le k \le m$)로 쓴다.

다음이 성립한다.

1. (기저와 변수의 치환)
   - (i) $p_0, \dots, p_m$은 $\mathcal{P}_m$의 기저이고 $\dim_{\mathbb{C}} \mathcal{P}_m = m + 1$이다.
   - (ii) $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in M_{2 \times 2}(\mathbb{C})$이면 $0 \le k \le m$에서 모든 $z$에 대하여
     $$
     p_k(Mz) = \sum_{j=0}^{m} r_{j,k}\,p_j(z)
     $$
     인 복소수 $r_{0,k}, \dots, r_{m,k}$가 정확히 하나씩 있다. 각 $r_{j,k}$는 $a$, $b$, $c$, $d$의 다항식, 곧 $0$, $1$과 $a$, $b$, $c$, $d$에서 덧셈과 곱셈을 유한 번 하여 얻는 식의 값이고, 그 식은 $m$, $j$, $k$에만 따르고 $M$에 따르지 않는다.
2. (연속 표현) $\Pi_m(U)$는 $\mathcal{P}_m$에서 $\mathcal{P}_m$으로의 가역 선형사상이고 $\Pi_m : \operatorname{SU}(2) \to GL(\mathcal{P}_m)$은 [[group-homomorphism|군 준동형]]이다. 위의 $U$에 대하여
   $$
   \begin{aligned}
   &(\Pi_m(U)p_k)(z) \\
   &\quad = (\overline{\alpha}z_1 - \beta z_2)^k \\
   &\qquad \cdot (\overline{\beta}z_1 + \alpha z_2)^{m-k}
   \end{aligned}
   $$
   이다. 기저 $p_0, \dots, p_m$에 관한 $\Pi_m(U)$의 행렬을 $\Sigma_m(U)$로 쓰면, 그 $(j + 1, k + 1)$ 성분은 $M = U^{-1}$일 때 (1)의 (ii)의 $r_{j,k}$이고, $\Sigma_m : \operatorname{SU}(2) \to GL_{m+1}(\mathbb{C})$는 $m + 1$차원 연속 표현이다.
3. (대각행렬과 $-\mathbf{1}$) $\zeta$가 $|\zeta| = 1$인 복소수이면 $0 \le k \le m$에서
   $$
   \Sigma_m(\operatorname{diag}(\zeta, \overline{\zeta}))u_k = \zeta^{m-2k}u_k
   $$
   이다. $\mathbf{1} = I_2$에 대하여 $\Sigma_m(-\mathbf{1}) = (-1)^m I_{m+1}$이다.
4. (리 대수의 표현) $a, b, c \in \mathbb{C}$이면 $0 \le k \le m$에서
   $$
   \begin{aligned}
   &(\Sigma_m)_*^{\mathbb{C}}\begin{pmatrix} a & b \\ c & -a \end{pmatrix}u_k \\
   &\quad = (m - 2k)a\,u_k - kb\,u_{k-1} \\
   &\qquad - (m - k)c\,u_{k+1}
   \end{aligned}
   $$
   이다. $k = 0$일 때의 $u_{-1}$과 $k = m$일 때의 $u_{m+1}$은 계수가 $0$이므로 그 항을 $0$으로 읽는다. 특히 $H$, $X$, $Y$에서의 값은 $u_k$를 차례로 $(m - 2k)u_k$, $-k\,u_{k-1}$, $-(m - k)u_{k+1}$로 보낸다.
5. (기약) $(\Sigma_m)_*^{\mathbb{C}} \cong \mathcal{V}_m$이고, $\Sigma_m$은 기약 연속 표현이다.
6. (분류)
   - (i) $\Sigma$가 $\operatorname{SU}(2)$의 기약 연속 표현이면 $\Sigma \cong \Sigma_m$인 정수 $m \ge 0$이 정확히 하나 있고, $\Sigma$의 차원이 $N$이면 $m = N - 1$이다. 따라서 $\operatorname{SU}(2)$의 두 기약 연속 표현이 동형인 것은 정확히 차원이 같을 때이다.
   - (ii) $(V, \rho)$가 리 대수 $\mathfrak{su}(2)$의 기약 표현이면 $\rho$는 $(\Sigma_m)_*$와 표현으로서 동형이다. 여기서 $m = \dim_{\mathbb{C}} V - 1$이다.
7. (작은 $m$) $\Sigma_0$은 $1$차원 자명한 연속 표현이다. $P = \operatorname{diag}(1, -1)$이면 모든 $U \in \operatorname{SU}(2)$에서 $P\,\Sigma_1(U) = UP$이다. 따라서 $\Sigma_1$은 표준 연속 표현과 동형이다.
:::

:::english
The elements of the special unitary group $\operatorname{SU}(2)$ are the matrices $U = \begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix}$ with complex numbers $\alpha$, $\beta$ satisfying $|\alpha|^2 + |\beta|^2 = 1$. Continuous representations, irreducibility, isomorphism $\cong$, trivial and standard continuous representations, $\Sigma_*$ and $\Sigma_*^{\mathbb{C}}$ are those of the entry on continuous representations and representations of the Lie algebra. $H$, $X$, $Y$ are the basis of $\mathfrak{sl}_2(\mathbb{C})$ of the entry on representations of a Lie algebra, and $\mathcal{V}_m$ is the standard model of the irreducible representation of $\mathfrak{sl}_2(\mathbb{C})$ of dimension $m + 1$. Here $m$ is an integer with $m \ge 0$. Integers and real numbers written in place of complex numbers are read through $\iota : \mathbb{R} \to \mathbb{C}$.

**The space of homogeneous polynomial functions.** The functions from $\mathbb{C}^2$ to $\mathbb{C}$ form a vector space over $\mathbb{C}$ with pointwise addition and scalar multiplication. For each integer $k$ with $0 \le k \le m$ let $p_k$ be the function with value
$$
p_k(z) = z_1^k z_2^{m-k}
$$
at $z = (z_1, z_2) \in \mathbb{C}^2$ (a $0$-th power is $1$), and put $\mathcal{P}_m = \operatorname{span}_{\mathbb{C}}(p_0, \dots, p_m)$. The elements of $\mathcal{P}_m$ are called **homogeneous polynomial functions** of degree $m$ in two complex variables; the zero function is included. They are functions on $\mathbb{C}^2$, not expressions. The function $p_k$ also depends on $m$, which is not shown. This space is different from the space $\mathcal{P}_n$ of polynomial functions of one real variable.

**The action.** For $U \in \operatorname{SU}(2)$ and $f \in \mathcal{P}_m$ let $\Pi_m(U)f$ be the function $\mathbb{C}^2 \to \mathbb{C}$ with value
$$
(\Pi_m(U)f)(z) = f(U^{-1}z)
$$
at $z$. Write the standard basis of $\mathbb{C}^{m+1}$ as $u_k = e_{k+1}$ ($0 \le k \le m$).

The following hold.

1. (The basis and substitution of variables)
   - (i) $p_0, \dots, p_m$ is a basis of $\mathcal{P}_m$, and $\dim_{\mathbb{C}} \mathcal{P}_m = m + 1$.
   - (ii) If $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in M_{2 \times 2}(\mathbb{C})$ and $0 \le k \le m$, there are uniquely determined complex numbers $r_{0,k}, \dots, r_{m,k}$ with
     $$
     p_k(Mz) = \sum_{j=0}^{m} r_{j,k}\,p_j(z)
     $$
     for all $z$. Each $r_{j,k}$ is a polynomial in $a$, $b$, $c$, $d$, that is, the value of an expression obtained from $0$, $1$, $a$, $b$, $c$, $d$ by finitely many additions and multiplications, and the expression depends only on $m$, $j$, $k$ and not on $M$.
2. (A continuous representation) $\Pi_m(U)$ is an invertible linear map from $\mathcal{P}_m$ to $\mathcal{P}_m$, and $\Pi_m : \operatorname{SU}(2) \to GL(\mathcal{P}_m)$ is a group homomorphism. For $U$ as above,
   $$
   \begin{aligned}
   &(\Pi_m(U)p_k)(z) \\
   &\quad = (\overline{\alpha}z_1 - \beta z_2)^k \\
   &\qquad \cdot (\overline{\beta}z_1 + \alpha z_2)^{m-k}.
   \end{aligned}
   $$
   Let $\Sigma_m(U)$ be the matrix of $\Pi_m(U)$ with respect to the basis $p_0, \dots, p_m$. Its $(j + 1, k + 1)$ entry is the number $r_{j,k}$ of (1)(ii) for $M = U^{-1}$, and $\Sigma_m : \operatorname{SU}(2) \to GL_{m+1}(\mathbb{C})$ is an $(m + 1)$-dimensional continuous representation.
3. (Diagonal matrices and $-\mathbf{1}$) If $\zeta$ is a complex number with $|\zeta| = 1$, then for $0 \le k \le m$
   $$
   \Sigma_m(\operatorname{diag}(\zeta, \overline{\zeta}))u_k = \zeta^{m-2k}u_k.
   $$
   For $\mathbf{1} = I_2$ we have $\Sigma_m(-\mathbf{1}) = (-1)^m I_{m+1}$.
4. (The representation of the Lie algebra) If $a, b, c \in \mathbb{C}$, then for $0 \le k \le m$
   $$
   \begin{aligned}
   &(\Sigma_m)_*^{\mathbb{C}}\begin{pmatrix} a & b \\ c & -a \end{pmatrix}u_k \\
   &\quad = (m - 2k)a\,u_k - kb\,u_{k-1} \\
   &\qquad - (m - k)c\,u_{k+1}.
   \end{aligned}
   $$
   The terms with $u_{-1}$ for $k = 0$ and $u_{m+1}$ for $k = m$ have coefficient $0$ and are read as $0$. In particular the values at $H$, $X$, $Y$ send $u_k$ to $(m - 2k)u_k$, $-k\,u_{k-1}$ and $-(m - k)u_{k+1}$ respectively.
5. (Irreducibility) $(\Sigma_m)_*^{\mathbb{C}} \cong \mathcal{V}_m$, and $\Sigma_m$ is an irreducible continuous representation.
6. (Classification)
   - (i) If $\Sigma$ is an irreducible continuous representation of $\operatorname{SU}(2)$, there is exactly one integer $m \ge 0$ with $\Sigma \cong \Sigma_m$, and if $\Sigma$ has dimension $N$, then $m = N - 1$. Hence two irreducible continuous representations of $\operatorname{SU}(2)$ are isomorphic exactly when they have the same dimension.
   - (ii) If $(V, \rho)$ is an irreducible representation of the Lie algebra $\mathfrak{su}(2)$, then $\rho$ is isomorphic as a representation to $(\Sigma_m)_*$, where $m = \dim_{\mathbb{C}} V - 1$.
7. (Small $m$) $\Sigma_0$ is the $1$-dimensional trivial continuous representation. If $P = \operatorname{diag}(1, -1)$, then $P\,\Sigma_1(U) = UP$ for all $U \in \operatorname{SU}(2)$. Hence $\Sigma_1$ is isomorphic to the standard continuous representation.
:::

## 직관

행렬이 공간의 점을 옮기면 그 공간 위의 함수도 따라 옮겨집니다. $f$의 무늬를 $U$로 옮긴 새 무늬가 $z$에서 갖는 값은, 옮기기 전에 $z$로 오게 될 점 $U^{-1}z$에서 $f$가 가졌던 값입니다. $U$가 아니라 $U^{-1}$을 넣어야 하는 까닭이 여기에 있고, 그래야 곱의 순서도 맞습니다. $U$는 $z_1$과 $z_2$를 섞기만 하므로 $m$차 동차 다항함수는 다시 $m$차 동차 다항함수가 됩니다.

대각행렬을 넣어 보면 구조가 보입니다. $\operatorname{diag}(\zeta, \overline{\zeta})$는 $p_k$를 $\zeta^{m-2k}$배 합니다. 지수 $m, m - 2, \dots, -m$은 앞에서 본 $\mathcal{V}_m$의 사다리의 고윳값과 같습니다. $X$는 $z_1$ 하나를 $z_2$로, $Y$는 $z_2$ 하나를 $z_1$로 바꾸면서 사다리를 오르내립니다. $p_k$에는 $z_1$이 $k$개, $z_2$가 $m - k$개 있어서 부호를 빼면 그 수가 계수로 붙습니다.

분류는 앞의 두 항목을 이은 것입니다. $\mathfrak{sl}_2(\mathbb{C})$의 기약 표현은 차원마다 하나뿐이고, 그 하나하나가 $\Sigma_m$에서 나옵니다. $\operatorname{SU}(2)$는 연결이므로 리 대수 쪽에서 동형이면 군에서도 동형입니다. 군의 표현이 정말로 있다는 것은 다항함수로 직접 만들어 보였으므로, 리 대수의 표현이 언제 군의 표현에서 오는지에 관한 일반 정리는 쓰지 않습니다.

## 증명

:::idea
$z$를 고정하면 모든 것이 복소수의 계산이 된다. 변수를 바꾼 함수의 계수는 일차식을 하나씩 곱하며 구하고, 리 대수의 표현은 $\exp(-tX_0)z$의 두 성분의 거듭제곱을 $t = 0$에서 미분해 얻는다. $p_0$은 $H$의 고윳값 $m$에 속하는 고유벡터이고 $X$로 사라지므로 표준 모형 $\mathcal{V}_m$이 나온다.
:::

:::hint
$p_0, \dots, p_m$이 일차독립인지 알려면 $z = (t, 1)$을 넣어 보라.
:::

:::hint
$f$가 $m$차 동차 다항함수이면 $(az_1 + bz_2)f(z)$의 계수는 $f$의 계수로 어떻게 적히는가?
:::

:::hint
(4)에서 $\gamma(t) = \exp(-tX_0)$($X_0 \in \mathfrak{su}(2)$)으로 두면 $\gamma(t)z$의 두 성분은 $t = 0$에서 $z_1$, $z_2$이다. 그 미분계수는 무엇인가?
:::

:::proof
[[continuous-representation-and-lie-algebra|연속 표현과 리 대수의 표현]]을 "연속 표현 항목", [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]을 "sl₂ 항목"으로 줄여 부른다.

**1의 증명.** (i) $\sum_{k=0}^{m} a_k p_k$가 영함수라 하자. 복소수 $t$마다 $z = (t, 1)$을 넣으면 $\sum_{k=0}^{m} a_k t^k = 0$이므로 모든 $a_k$가 $0$이다([[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의 (2)의 (i)). 따라서 $\mathcal{P}_m$을 생성하는 길이 $m + 1$인 열 $p_0, \dots, p_m$은 기저이다.

(ii) 계수가 많아야 하나씩인 것은 (i)이다. 있다는 것을 보이려고, $0$ 이상인 정수 $k$, $l$에 대하여 $z$에서의 값이 $(az_1 + bz_2)^k(cz_1 + dz_2)^l$인 함수가 $\mathcal{P}_{k+l}$에 속하고 그 계수가 $a$, $b$, $c$, $d$의 다항식임을 $k + l$에 대한 귀납으로 보인다. $k + l = 0$이면 값이 $1$인 상수함수, 곧 $\mathcal{P}_0$의 $p_0$이다. $q = k + l$에서 성립하여 그 함수가 $\sum_{j=0}^{q} r_j z_1^j z_2^{q-j}$이면, $r_{-1} = r_{q+1} = 0$으로 두고
$$
\begin{aligned}
&(az_1 + bz_2)\sum_{j=0}^{q} r_j z_1^j z_2^{q-j} \\
&= \sum_{j=0}^{q+1} (a r_{j-1} + b r_j) \\
&\qquad\quad \cdot z_1^j z_2^{q+1-j}
\end{aligned}
$$
이다. $cz_1 + dz_2$를 곱할 때는 $a$, $b$를 $c$, $d$로 바꾸면 된다. $k + l = q + 1$이면 $k \ge 1$이거나 $l \ge 1$이므로 둘 가운데 하나로 얻는다. $p_k(Mz) = (az_1 + bz_2)^k(cz_1 + dz_2)^{m-k}$이므로 $l = m - k$로 두면 된다.

**2의 증명.** 값마다 계산하므로 $\Pi_m(U)$는 합과 스칼라배를 지키고, (1)의 (ii)에 의해 각 $p_k$를, 따라서 $\mathcal{P}_m$의 모든 원소를 $\mathcal{P}_m$으로 보낸다. $U_1, U_2 \in \operatorname{SU}(2)$이면
$$
\begin{aligned}
&\bigl(\Pi_m(U_1)(\Pi_m(U_2)f)\bigr)(z) \\
&= (\Pi_m(U_2)f)(U_1^{-1}z) \\
&= f(U_2^{-1}U_1^{-1}z) \\
&= f\bigl((U_1U_2)^{-1}z\bigr) \\
&= (\Pi_m(U_1U_2)f)(z)
\end{aligned}
$$
이다. $\Pi_m(I_2)$는 항등함수이므로 $\Pi_m(U)$는 역함수 $\Pi_m(U^{-1})$을 갖고, $\Pi_m$은 $GL(\mathcal{P}_m)$으로의 준동형이다.
$$
U^{-1} = U^* = \begin{pmatrix} \overline{\alpha} & -\beta \\ \overline{\beta} & \alpha \end{pmatrix}
$$
이므로([[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (1)) $\Pi_m(U)p_k$의 식을 얻고, $\Sigma_m(U)$의 성분은 이 네 성분에 대한 $r_{j,k}$이다. $U$에서의 값이 $\alpha$, $\beta$, $\overline{\alpha}$, $\overline{\beta}$인 함수는 연속이고 연속함수의 합과 곱은 연속이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii), [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)) $\Sigma_m$의 모든 성분은 연속이다. 따라서 $\Sigma_m$은 연속이고, 연속 표현 항목의 (1)의 (i)에 의해 준동형이다.

**3의 증명.** $\operatorname{diag}(\zeta, \overline{\zeta})$는 $\alpha = \zeta$, $\beta = 0$인 $U$이다. (2)에 의해 $\Pi_m(U)p_k = \overline{\zeta}^{\,k}\zeta^{m-k}p_k$이고, $\overline{\zeta} = \zeta^{-1}$이므로 이것은 $\zeta^{m-2k}p_k$이다. $p_k$의 좌표벡터가 $u_k$이다. $\zeta = -1$이면 $(-1)^{m-2k} = (-1)^m$이다.

**4의 증명.** 먼저 $X_0 = \begin{pmatrix} a & b \\ c & -a \end{pmatrix} \in \mathfrak{su}(2)$라 하자. $\gamma(t) = \exp(-tX_0)$으로 두면 $\gamma(t) = \exp(tX_0)^{-1}$이고 $\gamma(0) = I_2$, $\gamma'(0) = -X_0$이다([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2), (6)). $z \in \mathbb{C}^2$를 고정하고 $\gamma(t)z$의 두 성분을 $\ell_1(t)$, $\ell_2(t)$라 하자. 이들은 실변수 $t$의 복소수값 함수이고
$$
\begin{aligned}
\ell_1(0) &= z_1, & \ell_1'(0) &= -(az_1 + bz_2), \\
\ell_2(0) &= z_2, & \ell_2'(0) &= -(cz_1 - az_2)
\end{aligned}
$$
이다. $t$에서의 값이 $(\Pi_m(\exp(tX_0))p_k)(z) = \ell_1(t)^k\ell_2(t)^{m-k}$인 함수의 $0$에서의 미분계수는, 곱의 법칙([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5))을 되풀이하면
$$
\begin{aligned}
&-k(az_1 + bz_2)z_1^{k-1}z_2^{m-k} \\
&\ - (m - k)(cz_1 - az_2) \\
&\qquad\quad \cdot z_1^k z_2^{m-k-1} \\
&= (m - 2k)a\,p_k(z) \\
&\quad - kb\,p_{k-1}(z) \\
&\quad - (m - k)c\,p_{k+1}(z)
\end{aligned}
$$
이다. 계수가 $0$인 항은 $0$으로 읽는다. 한편 같은 함수는 $\sum_{j=0}^{m} \Sigma_m(\exp(tX_0))_{j+1,k+1}\,p_j(z)$이고, $\Sigma_m(\exp(tX_0))$의 $0$에서의 미분계수는 $\operatorname{Lie}(\Sigma_m)X_0$이므로([[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]]의 (1)) $0$에서의 미분계수는 $\sum_{j=0}^{m} (\operatorname{Lie}(\Sigma_m)X_0)_{j+1,k+1}\,p_j(z)$이다. 두 식이 모든 $z$에서 같으므로 (1)의 (i)에 의해 $\operatorname{Lie}(\Sigma_m)X_0$의 $k + 1$번째 열은 $(m - 2k)a\,u_k - kb\,u_{k-1} - (m - k)c\,u_{k+1}$이다. 이것이 $(\Sigma_m)_*(X_0)u_k$이다.

이제 $a$, $b$, $c$가 임의의 복소수라 하자. 진술의 오른쪽을 $u_k$에서의 값으로 하는 선형사상을 $D(a, b, c)$라 하면 $D$는 $(a, b, c)$에 대하여 $\mathbb{C}$-선형이다. $\mathfrak{sl}_2(\mathbb{C})$의 원소를 $Y_0 + iZ_0$($Y_0, Z_0 \in \mathfrak{su}(2)$)으로 쓰면([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (6)) 연속 표현 항목의 (6)의 (i)에 의해 $(\Sigma_m)_*^{\mathbb{C}}$의 값은 $(\Sigma_m)_*(Y_0) + i(\Sigma_m)_*(Z_0)$이고, 이것은 $D$의 그 원소에서의 값이다. $H$, $X$, $Y$는 $(a, b, c)$가 차례로 $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$인 경우이다.

**5의 증명.** $(\Sigma_m)_*^{\mathbb{C}}$에서 $v = u_0$은 $0$이 아니고, (4)에 의해 $H$의 값은 $v$를 $mv$로, $X$의 값은 $v$를 $0$으로 보낸다. 표현의 차원이 $m + 1$이므로 sl₂ 항목의 (4)의 마지막 문장에 의해 $\mathcal{V}_m$과 동형이다. $\mathcal{V}_m$은 기약 표현이고(sl₂ 항목의 (2)) 기약은 동형으로 옮겨지므로([[representation-of-a-lie-algebra|리 대수의 표현]]의 (5)의 (iii)) $(\Sigma_m)_*^{\mathbb{C}}$는 기약 표현이다. 연속 표현 항목의 (7)에 의해 $\Sigma_m$은 기약이다.

**6의 증명.** (i) $\Sigma$가 $N$차원 기약 연속 표현이라 하자. 연속 표현 항목의 (7)에 의해 $\Sigma_*^{\mathbb{C}}$는 $N$차원 기약 표현이고, sl₂ 항목의 (5)에 의해 $m = N - 1$일 때 $\mathcal{V}_m$과 동형이다. (5)에 의해 이것은 $(\Sigma_m)_*^{\mathbb{C}}$와 동형이고, 다시 연속 표현 항목의 (7)에 의해 $\Sigma \cong \Sigma_m$이다. 동형이면 차원이 같으므로 $m$은 하나이다. 차원이 같은 두 기약 연속 표현은 같은 $\Sigma_m$과 동형이다.

(ii) 연속 표현 항목의 (6)의 (ii)에 의해 $\rho^{\mathbb{C}}$는 기약 표현이므로 $m = \dim_{\mathbb{C}} V - 1$일 때 $\rho^{\mathbb{C}} \cong \mathcal{V}_m \cong (\Sigma_m)_*^{\mathbb{C}}$이고, 같은 (6)의 (ii)에 의해 $\rho$는 $(\Sigma_m)_*$와 동형이다.

**7의 증명.** $m = 0$이면 $p_0$은 값이 $1$인 상수함수이고 $\Pi_0(U)p_0 = p_0$이다. $m = 1$이면 $p_0(z) = z_2$, $p_1(z) = z_1$이고 (2)에 의해 $\Pi_1(U)p_0 = \alpha p_0 + \overline{\beta}p_1$, $\Pi_1(U)p_1 = -\beta p_0 + \overline{\alpha}p_1$이다. 따라서
$$
\begin{aligned}
P\,\Sigma_1(U) &= P\begin{pmatrix} \alpha & -\beta \\ \overline{\beta} & \overline{\alpha} \end{pmatrix} \\
&= \begin{pmatrix} \alpha & -\beta \\ -\overline{\beta} & -\overline{\alpha} \end{pmatrix} \\
&= UP
\end{aligned}
$$
이다. $P$는 가역이므로 $\Sigma_1$은 $U$를 $U$로 보내는 표준 연속 표현과 동형이다.
:::

## 예시와 반례

:::example[$m = 2$인 행렬]
$p_0 = z_2^2$, $p_1 = z_1z_2$, $p_2 = z_1^2$에 (2)의 식을 펼쳐 계수를 읽으면
$$
\begin{aligned}
&\Sigma_2(U) \\
&= \begin{pmatrix} \alpha^2 & -\alpha\beta & \beta^2 \\ 2\alpha\overline{\beta} & |\alpha|^2 - |\beta|^2 & -2\overline{\alpha}\beta \\ \overline{\beta}^{\,2} & \overline{\alpha}\,\overline{\beta} & \overline{\alpha}^{\,2} \end{pmatrix}
\end{aligned}
$$
입니다. $\beta = 0$이면 $\operatorname{diag}(\alpha^2, 1, \overline{\alpha}^{\,2})$로 (3)과 맞습니다. 모든 성분이 $\alpha$, $\beta$, $\overline{\alpha}$, $\overline{\beta}$의 $2$차식이어서 $U$를 $-U$로 바꾸어도 행렬이 같습니다.
:::

:::example[두 변수를 맞바꾸는 원소]
[[quaternion|사원수]] $\mathbf{j}$는 $\alpha = 0$, $\beta = 1$인 $U$입니다. (2)에 의해 $(\Pi_m(\mathbf{j})p_k)(z) = (-z_2)^k z_1^{m-k}$이므로 $\Sigma_m(\mathbf{j})u_k = (-1)^k u_{m-k}$입니다. 두 번 하면 $u_k$는 $(-1)^k(-1)^{m-k}u_k = (-1)^m u_k$가 되고, 이것은 $\mathbf{j}^2 = -\mathbf{1}$과 (3)에 맞습니다.
:::

:::counterexample[차수가 1 이하인 다항함수를 모두 모은 3차원 공간]
$\mathbb{C}^2$ 위의 함수 $1$, $z_1$, $z_2$가 생성하는 $3$차원 공간에서도 $f$를 $z$에서의 값이 $f(U^{-1}z)$인 함수로 보내는 사상은 준동형을 주고, 이 세 함수의 기저에 관한 행렬은 $U$에 대하여 연속입니다. 그러나 상수함수 전체가 $1$차원 불변 부분공간이므로 기약이 아니고, 같은 $3$차원인 $\Sigma_2$와 동형이 아닙니다. (6)에서 기약이라는 가정이 필요하고, $\mathcal{P}_m$에서 차수를 하나로 맞춘 까닭도 여기에 있습니다.
:::

:::counterexample[U(2)에는 1차원 기약 연속 표현이 여럿 있다]
정수 $k$마다 $A$에서의 값이 $1 \times 1$ 행렬 $((\det A)^k)$인 함수 $\operatorname{U}(2) \to GL_1(\mathbb{C})$는 $1$차원 연속 표현이므로 기약입니다. $|\zeta| = 1$인 $\zeta$마다 $A = \operatorname{diag}(\zeta, 1)$의 행렬식은 $\zeta$이므로, $k = 0$과 $k = 1$일 때의 값은 $\zeta = -1$에서 다르고 두 표현은 동형이 아닙니다. 차원이 기약 연속 표현을 정한다는 (6)은 $\operatorname{SU}(2)$에 관한 것입니다.
:::

## 확인 질문

:::check[$\Sigma_m$이 단사인 것은 언제인가?]
$m$이 홀수일 때입니다. $m = 0$이면 모든 값이 $I_1$이므로 단사가 아닙니다. $m \ge 1$이고 $\Sigma_m(U) = I_{m+1}$이라 합시다. $\Pi_m(U)p_0 = p_0$, 곧 모든 $z$에서 $(\overline{\beta}z_1 + \alpha z_2)^m = z_2^m$입니다. $z = (1, 0)$을 넣으면 $\overline{\beta}^{\,m} = 0$이므로 $\beta = 0$이고 $U = \operatorname{diag}(\alpha, \overline{\alpha})$입니다. (3)에서 $k = 0, 1$을 쓰면 $\alpha^m = \alpha^{m-2} = 1$이므로 $\alpha^2 = 1$이고, $U$는 $\mathbf{1}$이거나 $-\mathbf{1}$입니다. (3)에 의해 $\Sigma_m(-\mathbf{1}) = I_{m+1}$인 것은 정확히 $m$이 짝수일 때입니다.
:::

:::check[$\Sigma$가 SU(2)의 4차원 기약 연속 표현이면 $\Sigma(\mathbf{i})$의 고윳값은 무엇인가?]
$i$와 $-i$이고, 고유공간은 둘 다 $2$차원입니다. (6)에 의해 $\Sigma \cong \Sigma_3$이므로 어떤 가역행렬 $P$에 대하여 $\Sigma(\mathbf{i}) = P\,\Sigma_3(\mathbf{i})P^{-1}$이고, $\mathbf{i} = \operatorname{diag}(i, \overline{i})$이므로 (3)에 의해 $\Sigma_3(\mathbf{i})$는 대각성분이 $i^3, i, i^{-1}, i^{-3}$, 곧 $-i, i, -i, i$인 대각행렬입니다.
:::
