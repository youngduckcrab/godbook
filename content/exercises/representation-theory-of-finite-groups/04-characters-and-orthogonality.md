---
written_by: Claude
status: reviewed
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, Exercise 10.8 (p.47) — 문제 'S₄가 네 점에 작용할 때의 지표'의 3과 같은 발상(지표와 자기 자신의 내적이 1 이 아니라는 것으로 순열 표현이 기약 표현이 아님을 본다)"
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, Example 12.10 (p.59) — 문제 'S₄가 네 점에 작용할 때의 지표'의 3과 같은 대상(S₄ 의 순열 표현에서 값의 합이 0 인 부분과 그 지표)"
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 4번 The symmetric group S4 (p.36) — 문제 'S₄가 네 점에 작용할 때의 지표'의 3과 같은 대상(네 점 위의 함수 가운데 값의 합이 0 인 것의 공간)"
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, Exercise 11.25 와 그 Hint (p.53) — 문제 '지표의 값이 차원과 같은 원소'와 같은 발상(지표의 값을 1 의 거듭제곱근의 합으로 보고 값이 차원과 같을 때를 따진다. 출처는 기약 표현에 대해 ρ 의 핵을 묻는다)"
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, Exercise 11.23 의 Hint (p.53) — 문제 '켤레 작용의 지표와 켤레류의 개수'의 1과 같은 사실(켤레 작용으로 얻는 표현의 지표의 값은 중심화 부분군의 원소의 개수이다)"
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, Corollary 10.2 와 그 증명 (p.45) — 문제 '행렬 성분으로 보는 차원의 상한'과 같은 발상(직교하는 열은 일차독립이므로 그 길이가 dim ℂ^G = |G| 를 넘지 않는다. 출처는 기약 지표의 개수에 쓴다)"
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, Exercise 11.3 (1) (p.49) — 문제 '행렬 성분으로 보는 차원의 상한'의 2의 부등식이 등식이 되는 꼴(서로 동형이 아닌 기약 표현을 모두 모으면 차원의 제곱의 합이 |G| 이다)"
added: 2026-11-26
---

:::exercise[S₄가 네 점에 작용할 때의 지표]
$X = \{1, 2, 3, 4\}$이고 $G = S_4$가 [[group-action-examples|군의 작용의 예]]의 (2)의 자연스러운 작용 $\sigma \cdot x = \sigma(x)$로 $X$에 작용한다고 하자. 이 작용의 순열 표현 $(\mathbb{C}^X, \rho_X)$의 지표를 $\chi$로 쓴다.

1. $k = 0, 1, 2, 3, 4$마다 고정점이 정확히 $k$개인 $\sigma \in S_4$의 개수 $N_k$를 구하고, $\chi$의 값을 말하라.
2. $\langle \chi, \chi \rangle_G$와 $\langle \chi, u_G \rangle_G$를 구하라. 뒤의 값이 [[character-of-permutation-representation|순열 표현의 지표]]의 (4)와 맞음을 확인하라.
3. $W = (\mathbb{C}^X)_0$ 위의 부분표현의 지표를 $\chi_W$라 하자. $\chi_W = \chi - u_G$임을 보이고 $\langle \chi_W, \chi_W \rangle_G$와 $\langle \chi_W, u_G \rangle_G$를 구하라. 또 $(\mathbb{C}^X, \rho_X)$가 기약 표현이 아님을 2의 값으로 보여라.
:::

:::solution
1. $\sigma \in S_4$에 대하여 $X^\sigma = \{x \in X : \sigma(x) = x\}$이고([[stabilizer-and-fixed-points|안정자와 고정점]]), $M = X - X^\sigma$는 $\sigma$가 옮기는 점 전체이다. $\sigma$는 단사이고 $X^\sigma$의 점을 고정하므로, $a \in M$이면 $\sigma(a)$는 $X^\sigma$에 들 수 없다($\sigma(a) = b \in X^\sigma$이면 $\sigma(b) = b = \sigma(a)$이고 $a \ne b$이다). 곧 $\sigma(a) \in M$이고 $\sigma(a) \ne a$이다. $|M| = 4 - k$이다.

   - $k = 4$: $M = \emptyset$이고 $\sigma = i_X$이다. $N_4 = 1$이다.
   - $k = 3$: $M = \{a\}$이면 $\sigma(a) \in M$이므로 $\sigma(a) = a$가 되어 어긋난다. $N_3 = 0$이다.
   - $k = 2$: $M = \{a, b\}$이면 $\sigma(a) = b$, $\sigma(b) = a$로 $\sigma$가 하나로 정해지고, 이 $\sigma$는 정확히 두 점을 고정한다. 원소가 둘인 $X$의 부분집합은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$의 여섯이므로 $N_2 = 6$이다.
   - $k = 1$: $M = \{a, b, c\}$이고 $\sigma(a) = b$라 하자. $\sigma(b) \in \{a, c\}$인데 $\sigma(b) = a$이면 $\sigma(c) = c$가 되어 어긋나므로 $\sigma(b) = c$, $\sigma(c) = a$이다. $\sigma(a) = c$인 경우도 같으므로 $M$마다 $\sigma$는 두 개이고(순환치환 $(a\ b\ c)$와 $(a\ c\ b)$), 원소가 셋인 $M$은 네 개이므로 $N_1 = 8$이다.
   - $k = 0$: $S_4$는 고정점의 개수로 다섯 조각으로 나뉘고 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_4| = 24$이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)을 모든 값이 $1$인 함수에 쓰면 $N_0 = 24 - 1 - 0 - 6 - 8 = 9$이다.

   순열 표현의 지표의 (2)에 의해 $\chi(\sigma) = |X^\sigma|$이다. 곧 $\chi$는 $N_k$개의 원소에서 값 $k$를 갖는다.

2. $\chi$의 값은 모두 실수이므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\chi(\sigma)} = \chi(\sigma)$이다. 아벨군 값의 유한집합 위의 합의 (8)로 $S_4$를 고정점의 개수로 나누어 더하면
   $$
   \begin{aligned}
   \langle \chi, \chi \rangle_G
   &= \tfrac{1}{24}\,(1 \cdot 4^2 + 6 \cdot 2^2 \\
   &\qquad + 8 \cdot 1^2 + 9 \cdot 0^2) \\
   &= \tfrac{48}{24} = 2, \\
   \langle \chi, u_G \rangle_G
   &= \tfrac{1}{24}\,(1 \cdot 4 + 6 \cdot 2 \\
   &\qquad + 8 \cdot 1 + 9 \cdot 0) \\
   &= \tfrac{24}{24} = 1
   \end{aligned}
   $$
   이다([[class-function|류함수와 그 내적]]의 내적의 정의). 한편 $x, y \in X$이고 $x \ne y$이면 $x$와 $y$만 맞바꾸는 치환이 $x$를 $y$로 보내므로 작용은 추이적이다([[orbit-of-an-action|궤도]]의 (6)). 따라서 순열 표현의 지표의 (4)에 의해 $\sum_{\sigma \in S_4} |X^\sigma| = 24$이고, 이것은 위 둘째 식의 괄호 안의 값 $24$와 같다.

3. [[permutation-representation-splits|순열 표현의 분해]]의 (3)에 의해 $\mathbb{C}^X$는 $G$-불변 부분공간 $\operatorname{span}_{\mathbb{C}}(u_X)$와 $W$의 내부 직합이고, 같은 항목의 (1)에 의해 앞의 것 위의 부분표현은 $1$차원 자명한 표현이므로 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)에 의해 그 지표는 $u_G$이다. 표현의 지표의 (4)의 (i)에 의해 $\chi = u_G + \chi_W$, 곧 $\chi_W = \chi - u_G$이다. 따라서 $\chi_W$는 $N_k$개의 원소에서 실수 값 $k - 1$을 갖고, 2와 같이 나누어 더하면
   $$
   \begin{aligned}
   &\langle \chi_W, \chi_W \rangle_G \\
   &\quad = \tfrac{1}{24}\,(1 \cdot 3^2 + 6 \cdot 1^2 \\
   &\qquad\quad + 8 \cdot 0^2 + 9 \cdot (-1)^2) \\
   &\quad = \tfrac{24}{24} = 1, \\
   &\langle \chi_W, u_G \rangle_G \\
   &\quad = \tfrac{1}{24}\,(1 \cdot 3 + 6 \cdot 1 \\
   &\qquad\quad + 8 \cdot 0 + 9 \cdot (-1)) = 0
   \end{aligned}
   $$
   이다. 뒤의 것과 [[dimension-of-fixed-vectors|불변 벡터의 차원]]의 (1)에 의해 $W^G = \{0\}$이다. 끝으로 $(\mathbb{C}^X, \rho_X)$가 기약 표현이라면 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (1)에 의해 $\langle \chi, \chi \rangle_G = 1$이어야 하는데 2에서 이 값은 $2$이므로, $(\mathbb{C}^X, \rho_X)$는 기약 표현이 아니다.
:::

:::exercise[위수가 3인 원소에서 2차원 지표가 갖는 값]
$\omega = \omega_3$([[roots-of-unity|1 의 거듭제곱근]])이라 하자. $(V, \rho)$가 유한군 $G$의 $2$차원 표현이고 $g \in G$의 위수가 $3$이라 하자.

1. $\chi_V(g)$는 여섯 복소수 $2$, $2\omega$, $2\omega^2$, $-1$, $-\omega$, $-\omega^2$ 가운데 하나임을 보여라.
2. 이 여섯 가운데 실수인 복소수는 $2$와 $-1$뿐임을 보여라. 따라서 $g^{-1} \in \operatorname{cl}(g)$이면 $\chi_V(g)$는 $2$나 $-1$이다.
3. $G = \mathbb{Z}_3$, $g = [1]$에서 $\chi_V(g) = 2\omega$인 $2$차원 표현을 하나 들고, 2의 둘째 문장에서 가정 $g^{-1} \in \operatorname{cl}(g)$를 뺄 수 없음을 보여라.
:::

:::solution
1. [[character-of-inverse|역원에서의 지표]]의 (2)의 (i)에 의해 $\mu_3$의 원소 $\lambda_1$, $\lambda_2$로서 $\chi_V(g) = \lambda_1 + \lambda_2$인 것이 있다. 1 의 거듭제곱근의 (1), (2)에 의해 $\mu_3 = \{1, \omega, \omega^2\}$이다. 두 원소의 합은 $1 + 1 = 2$, $\omega + \omega = 2\omega$, $\omega^2 + \omega^2 = 2\omega^2$이거나 $1 + \omega$, $1 + \omega^2$, $\omega + \omega^2$ 가운데 하나이다. 1 의 거듭제곱근의 (6)에 의해 $1 + \omega + \omega^2 = 0$이므로
   $$
   \begin{aligned}
   1 + \omega &= -\omega^2, \\
   1 + \omega^2 &= -\omega, \\
   \omega + \omega^2 &= -1
   \end{aligned}
   $$
   이다.

2. 1 의 거듭제곱근의 (2)에 의해 $\omega \in \mathbb{T}$이므로 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{\omega} = \omega^{-1}$이고, $\omega^3 = 1$이므로 $\omega^{-1} = \omega^2$이다. 곧 $\omega^2 = \overline{\omega}$이다.

   *$\omega$는 실수가 아니다.* 실수라면 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\omega} = \omega$이므로 $\omega^2 = \omega$이고, $\omega \ne 0$이므로 $\omega = 1$이다. 그런데 1 의 거듭제곱근의 (1)에 의해 $\exp(2\pi i \cdot 0/3) \ne \exp(2\pi i \cdot 1/3)$, 곧 $1 \ne \omega$이므로 어긋난다.

   이제 $c$가 $0$이 아닌 실수이고 $cz$가 실수이면 $z = c^{-1}(cz)$도 실수이다(켤레복소수의 (2)와 (4)). 따라서 $2\omega$와 $-\omega$는 실수가 아니다. $2\omega^2 = 2\overline{\omega}$나 $-\omega^2 = -\overline{\omega}$가 실수이면 $\overline{\omega}$가 실수이고, 켤레복소수의 (1)의 $\overline{\overline{\omega}} = \omega$와 (4)에 의해 $\omega$가 실수가 되어 어긋난다. $2$와 $-1$은 실수이다. 따라서 여섯 가운데 실수인 것은 $2$와 $-1$뿐이다.

   $g^{-1} \in \operatorname{cl}(g)$이면 역원에서의 지표의 (4)의 (i)에 의해 $\chi_V(g)$는 실수이고, 1에 의해 $2$나 $-1$이다.

3. [[representation-examples|표현의 예]]의 (4)의 (i)의 준동형 $\lambda_1 : \mathbb{Z}_3 \to \mathbb{C}^{\times}$, $\lambda_1([j]) = \omega^j$와 같은 항목의 (2)의 (iii)으로 $1$차원 표현 $(\mathbb{C}^1, \rho_1)$, $\rho_1([j]) = \omega^j\, i_{\mathbb{C}^1}$을 얻는다. 그 직합 $(\mathbb{C}^1 \oplus \mathbb{C}^1, \rho_1 \oplus \rho_1)$은 $2$차원 표현이다([[direct-sum-of-representations|표현의 직합]]의 (1)). [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)와 (5)의 (iii)에 의해 그 지표의 $[1]$에서의 값은 $\omega + \omega = 2\omega$이다. $[1] \ne [0]$, $[1] + [1] = [2] \ne [0]$, $[1] + [1] + [1] = [0]$이므로 $[1]$의 위수는 $3$이다.

   $\mathbb{Z}_3$은 아벨군이므로 [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}([1]) = \{[1]\}$이고, $[1]$의 역원 $[2]$는 여기에 들지 않는다. 이 표현에서 값 $2\omega$는 2에 의해 실수가 아니어서 $2$도 $-1$도 아니다. 따라서 가정 $g^{-1} \in \operatorname{cl}(g)$가 없으면 결론이 성립하지 않을 수 있다.
:::

:::exercise[지표의 값이 차원과 같은 원소]
$(V, \rho)$가 유한군 $G$의 표현이고 $e$가 $G$의 항등원이다.

1. $g \in G$에 대하여 $\chi_V(g) = \chi_V(e)$인 것은 정확히 $\rho(g) = i_V$일 때임을 보여라.
2. $K = \{g \in G : \chi_V(g) = \chi_V(e)\}$는 $G$의 정규부분군임을 보여라.
3. 문제 1의 $S_4$의 순열 표현에서 $K$를 구하라.
:::

:::solution
1. $\rho(g) = i_V$이면 [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(e) = i_V = \rho(g)$이므로 $\chi_V(g) = \operatorname{tr} \rho(g) = \operatorname{tr} \rho(e) = \chi_V(e)$이다.

   거꾸로 $\chi_V(g) = \chi_V(e)$라 하고 $n = \dim_{\mathbb{C}} V$라 하자. $n = 0$이면 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (4)에 의해 $GL(V) = \{i_V\}$이므로 $\rho(g) = i_V$이다. $n \ge 1$이라 하자. $m = \operatorname{ord}(g)$라 하면 [[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (4)에 의해 $V$의 기저 $\mathcal{B} = b_1, \dots, b_n$과 $\mu_m$의 원소 $\lambda_1, \dots, \lambda_n$으로서 $[\rho(g)]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고 $\chi_V(g) = \sum_{k=1}^{n} \lambda_k$인 것이 있다. [[character-of-a-representation|표현의 지표]]의 (1)에 의해 $\chi_V(e) = \iota(n)$이다.

   [[complex-finite-sum|복소수의 유한 합]]의 (1)과 [[complex-field|복소수체]]의 (2)의 (ii)에 의해
   $$
   \begin{aligned}
   \sum_{k=1}^{n} \operatorname{Re} \lambda_k &= \operatorname{Re} \chi_V(g) \\
   &= \operatorname{Re} \iota(n) = n
   \end{aligned}
   $$
   이다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 각 $\lambda_k \in \mathbb{T}$, 곧 $|\lambda_k| = 1$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 $\operatorname{Re} \lambda_k \le |\operatorname{Re} \lambda_k| \le 1$이다. 어떤 $j$에서 $\operatorname{Re} \lambda_j < 1$이면 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (7)과 (2)에 의해 $\sum_{k=1}^{n} \operatorname{Re} \lambda_k < \sum_{k=1}^{n} 1 = n$이 되어 어긋난다. 따라서 모든 $k$에서 $\operatorname{Re} \lambda_k = 1$이고, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $(\operatorname{Im} \lambda_k)^2 = 1 - 1 = 0$, 곧 $\operatorname{Im} \lambda_k = 0$이다. [[complex-number|복소수]]의 (1)에 의해 $\lambda_k = 1$이다.

   그러므로 $[\rho(g)]_{\mathcal{B}} = \operatorname{diag}(1, \dots, 1) = I_n = [i_V]_{\mathcal{B}}$이고, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (4)와 (3)에 의해 $\rho(g) = i_V$이다.

2. $GL(V)$의 항등원은 $i_V$이므로(벡터공간의 일반선형군의 (1)), 1에 의해 $K$는 준동형 $\rho : G \to GL(V)$의 핵 $\operatorname{Ker} \rho$와 같은 집합이다. [[normal-subgroup|정규부분군]]의 (4)에 의해 $K$는 $G$의 정규부분군이다.

3. 문제 1에서 $\chi(\sigma) = |X^\sigma|$이고 $\chi(i_X) = 4$이다. $|X^\sigma| = 4$인 것은 정확히 $\sigma$가 네 점을 모두 고정할 때, 곧 $\sigma = i_X$일 때이므로 $K = \{i_X\}$이다. 이것은 [[permutation-representation|순열 표현과 정칙 표현]]의 (4)의 핵(모든 점을 고정하는 원소 전체)과 맞는다.
:::

:::exercise[지표가 될 수 없는 ℤ₂ 위의 함수]
$G = \mathbb{Z}_2 = \{[0], [1]\}$이라 하자. 함수 $f_1, f_2, f_3, f_4 \in \mathbb{C}^G$를 다음 값으로 정한다.

| | $[0]$에서 | $[1]$에서 |
|---|---|---|
| $f_1$ | $1$ | $3$ |
| $f_2$ | $2$ | $i$ |
| $f_3$ | $2$ | $1$ |
| $f_4$ | $3$ | $1$ |

1. $f_1$, $f_2$, $f_3$은 모두 $G$ 위의 류함수이지만, 어느 것도 $G$의 표현의 지표가 아님을 보여라.
2. $f_3$은 [[character-of-a-representation|표현의 지표]]의 (1)과 [[character-of-inverse|역원에서의 지표]]의 (2)의 (ii), (4)의 (ii)가 주는 조건을 모두 만족함을 확인하라.
3. $f_4 = \chi_V$인 $G$의 표현 $(V, \rho)$를 하나 들어라.
:::

:::solution
$G$는 아벨군이므로 [[class-function|류함수와 그 내적]]의 정의에 의해 $\mathbb{C}^G$의 모든 원소가 류함수이다. 항등원은 $[0]$이다.

1. 어떤 표현 $(V, \rho)$에서 $f = \chi_V$라 하고 $n = \dim_{\mathbb{C}} V$라 하자. 표현의 지표의 (1)에 의해 $f([0]) = \iota(n)$이다.

   - $f_1$: $\iota(n) = 1 = \iota(1)$이고 $\iota$는 단사이므로 $n = 1$이다. 역원에서의 지표의 (2)의 (ii)에 의해 $|f_1([1])| \le 1$이어야 하는데 $|3| = 3$이다.
   - $f_2$: $[1] + [1] = [0]$이므로 역원에서의 지표의 (4)의 (ii)에 의해 $f_2([1])$은 어떤 정수 $q$의 $\iota(q)$, 곧 실수인 복소수여야 하는데 $\operatorname{Im} i = 1 \ne 0$이다.
   - $f_3$: $n = 2$이다. [[dimension-of-fixed-vectors|불변 벡터의 차원]]의 (2)에 의해 $f_3([0]) + f_3([1]) = \iota(2 \cdot \dim_{\mathbb{C}} V^G)$인데 왼쪽은 $\iota(3)$이다. $\iota$가 단사이므로 $3 = 2 \dim_{\mathbb{C}} V^G$가 되어, 짝수인 정수가 $3$이 되므로 어긋난다.

   따라서 셋 다 어떤 표현의 지표도 아니다.

2. $f_3([0]) = 2 = \iota(2)$이고 $2$는 $0$ 이상인 정수이다. $f_3([1]) = \iota(1)$이고 $1$은 $|1| \le 2$인 정수이므로 (4)의 (ii)의 꼴이고 (2)의 (ii)의 부등식 $|f_3([1])| \le 2$도 성립한다. 곧 이 세 조건만으로는 $f_3$을 지표에서 뺄 수 없고, 1에서 쓴 불변 벡터의 차원이 필요하다.

3. [[representation-examples|표현의 예]]의 (4)의 (i)에서 $n = 2$, $k = 1$로 둔 준동형 $\lambda_1 : \mathbb{Z}_2 \to \mathbb{C}^{\times}$는 $\lambda_1([0]) = 1$, $\lambda_1([1]) = \omega_2 = -1$이다(이 $\omega_2$는 [[roots-of-unity|1 의 거듭제곱근]]의 (5)에 의해 $\mu_2 = \{1, -1\}$의 원소이고, 같은 항목의 (1)에 의해 $\exp(2\pi i \cdot 0/2) \ne \exp(2\pi i \cdot 1/2)$, 곧 $1 \ne \omega_2$이다). 이것은 표현의 예의 (2)의 (iii)으로 $1$차원 표현 $(\mathbb{C}^1, \rho_1)$을 준다. $(\mathbb{C}^2, \rho_0)$을 $\mathbb{C}^2$ 위의 자명한 표현(표현의 예의 (1))이라 하고 $(V, \rho) = (\mathbb{C}^2 \oplus \mathbb{C}^1, \rho_0 \oplus \rho_1)$으로 두자([[direct-sum-of-representations|표현의 직합]]). 표현의 지표의 (4)의 (ii), (5)의 (ii), (iii)에 의해
   $$
   \begin{aligned}
   \chi_V([0]) &= 2 + 1 = 3, \\
   \chi_V([1]) &= 2 + (-1) = 1
   \end{aligned}
   $$
   이므로 $\chi_V = f_4$이다.
:::

:::exercise[켤레 작용의 지표와 켤레류의 개수]
$G$가 유한군이고, $G$가 집합 $G$에 [[group-action-examples|군의 작용의 예]]의 (4)의 (i)의 켤레 작용 $g \cdot x = gxg^{-1}$로 작용한다고 하자. 이 작용의 순열 표현을 이 문제에서만 $(\mathbb{C}^G, \kappa)$로 쓰고 그 지표를 $\chi_\kappa$로 쓴다. 켤레류 전체의 집합은 $\mathcal{K}$이다.

1. 모든 $g \in G$에서 $\chi_\kappa(g) = |C_G(g)|$임을 보여라.
2. 이 표현의 불변 벡터의 공간 $(\mathbb{C}^G)^G$는 $G$ 위의 류함수 전체임을 보이고, $\langle \chi_\kappa, u_G \rangle_G = |\mathcal{K}|$임을 보여라.
3. $\sum_{g \in G} |C_G(g)| = |G| \cdot |\mathcal{K}|$임을 보여라.
4. $G = S_3$에서 여섯 원소의 $|C_G(g)|$를 구하고, 3으로 $|\mathcal{K}|$를 구하라.
:::

:::solution
1. [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi_\kappa(g) = |X^g|$이고, 여기서 $X = G$이며 $X^g = \{x \in G : gxg^{-1} = x\}$이다. $gxg^{-1} = x$인 것은 오른쪽에 $g$를 곱하면 정확히 $gx = xg$일 때이므로, [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 정의에 의해 $X^g = C_G(g)$이다. 따라서 $\chi_\kappa(g) = |C_G(g)|$이다.

2. [[permutation-representation-splits|순열 표현의 분해]]의 (4)의 (i), (ii)에 의해 $f \in (\mathbb{C}^G)^G$인 것은 정확히 모든 $g, x \in G$에서 $f(gxg^{-1}) = f(x)$일 때이고, 이것은 [[class-function|류함수와 그 내적]]의 정의에서 $f$가 류함수라는 조건과 같다. 류함수와 그 내적의 (2)에 의해 $\dim_{\mathbb{C}} (\mathbb{C}^G)^G = |\mathcal{K}|$이고, [[dimension-of-fixed-vectors|불변 벡터의 차원]]의 (1)에 의해 $\langle \chi_\kappa, u_G \rangle_G = |\mathcal{K}|$이다.

3. 순열 표현의 지표의 (4)와 1, 2에 의해
   $$
   \begin{aligned}
   \sum_{g \in G} |C_G(g)| &= \sum_{g \in G} |X^g| \\
   &= |G| \cdot \dim_{\mathbb{C}} (\mathbb{C}^G)^G \\
   &= |G| \cdot |\mathcal{K}|
   \end{aligned}
   $$
   이다.

4. $S_3$의 곱은 합성이고 오른쪽 치환을 먼저 한다. 중심화 부분군과 정규화 부분군의 (1)에 의해 $C_G(a)$는 $\langle a \rangle$를 포함하는 부분군이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 그 원소의 개수는 $6$을 나눈다. 항등원을 $e$로 쓴다.

   - $a = e$이면 $C_G(a) = S_3$이고 원소가 $6$개이다.
   - $a = (1\ 2)$이면 $(1\ 2)(1\ 3) = (1\ 3\ 2)$이고 $(1\ 3)(1\ 2) = (1\ 2\ 3)$이므로 $(1\ 3) \notin C_G(a)$이다. 따라서 $C_G(a) \ne S_3$이고, $\langle a \rangle$의 원소 $2$개를 포함하므로 원소의 개수는 $2$나 $3$이다. $3$이면 라그랑주 정리의 (1)을 군 $C_G(a)$에 써서 그 부분군 $\langle a \rangle$의 원소의 개수 $2$가 $3$을 나누어야 하므로 어긋난다. 따라서 $|C_G((1\ 2))| = 2$이다. $(1\ 3)$, $(2\ 3)$도 같은 방법으로 원소가 $2$개이다($(1\ 3)$은 위의 두 곱에서 $(1\ 2) \notin C_G((1\ 3))$이고, $(2\ 3)$은 $(1\ 2)(2\ 3) = (1\ 2\ 3)$, $(2\ 3)(1\ 2) = (1\ 3\ 2)$에서 $(1\ 2) \notin C_G((2\ 3))$이다).
   - $a = (1\ 2\ 3)$이면 $(1\ 2)(1\ 2\ 3) = (2\ 3)$이고 $(1\ 2\ 3)(1\ 2) = (1\ 3)$이므로 $(1\ 2) \notin C_G(a)$이다. $C_G(a)$는 $\langle a \rangle$의 원소 $3$개를 포함하고 $S_3$이 아니므로 원소가 $3$개이다. $a = (1\ 3\ 2)$도 같다.

   따라서 $\sum_{g \in S_3} |C_G(g)| = 6 + 3 \cdot 2 + 2 \cdot 3 = 18$이고, 3에 의해 $6 \cdot |\mathcal{K}| = 18$, 곧 $|\mathcal{K}| = 3$이다.
:::

:::exercise[행렬 성분으로 보는 차원의 상한]
$G$는 유한군이다.

1. $(V, \rho)$가 $G$의 기약 표현이고 $n = \dim_{\mathbb{C}} V$이면 $n^2 \le |G|$임을 보여라.
2. $k \ge 0$이고 $(V_1, \rho_1), \dots, (V_k, \rho_k)$가 $G$의 기약 표현의 열이며 $p \ne q$이면 $(V_p, \rho_p) \cong (V_q, \rho_q)$가 아니라 하자. $n_p = \dim_{\mathbb{C}} V_p$이면 $n_1^2 + \cdots + n_k^2 \le |G|$임을 보여라.
3. $|G| = 8$이고, 서로 동형이 아닌 $G$의 $1$차원 표현 네 개가 있다고 하자. 차원이 $2$ 이상인 $G$의 기약 표현은 차원이 $2$이고, 그런 기약 표현 둘은 서로 동형임을 보여라.
:::

:::solution
1은 2에서 $k = 1$로 둔 것이므로 2를 보인다. $k = 0$이면 왼쪽은 $0$이므로 $k \ge 1$이라 하자.

[[invariant-inner-product|불변 내적]]의 (2), (3)의 (ii)에 의해 각 $p$마다 $V_p$ 위의 $G$-불변 복소 내적과 그에 대한 정규직교 기저 $\mathcal{B}_p$가 있다($V_p$는 기약 표현이므로 $n_p \ge 1$). $\mathcal{B}_p$에 관한 행렬 성분을 $a^{(p)}_{j,l} \in \mathbb{C}^G$($1 \le j, l \le n_p$)로 쓰자([[orthogonality-of-matrix-coefficients|행렬 성분의 직교 관계]]). 이 함수들을 $p = 1, \dots, k$의 순서로, 각 $p$ 안에서는 $(j, l)$의 사전식 순서로 늘어놓은 길이 $N = n_1^2 + \cdots + n_k^2$인 $\mathbb{C}^G$의 열을 생각하고, $\mathbb{C}^G$에 [[class-function|류함수와 그 내적]]의 (4)의 복소 내적 $\langle \cdot, \cdot \rangle_G$를 준다.

- 같은 $p$의 두 항 $a^{(p)}_{j,l}$, $a^{(p)}_{j',l'}$은 행렬 성분의 직교 관계의 (3)의 (ii)에 의해, $(j, l) \ne (j', l')$이면 내적이 $0$이고 $(j, l) = (j', l')$이면 내적이 $\frac{1}{n_p} \ne 0$이다.
- $p \ne q$이면 $(V_p, \rho_p) \cong (V_q, \rho_q)$가 아니므로 행렬 성분의 직교 관계의 (3)의 (iii)에 의해 $\langle a^{(p)}_{j,l}, a^{(q)}_{j',l'} \rangle_G = 0$이다.

곧 이 열은 직교하는 열이고, 자기 자신과의 내적이 $0$이 아니므로 모든 항이 영벡터가 아니다([[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (2)). [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 (8)에 의해 이 열은 일차독립이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^G = |G|$이므로, [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해 $N \le |G|$이다.

3. $V_1, \dots, V_4$가 서로 동형이 아닌 $1$차원 표현이라 하자. [[irreducible-representation|기약 표현]]의 (1)에 의해 이들은 기약 표현이다. $(W, \rho')$이 기약 표현이고 $n = \dim_{\mathbb{C}} W \ge 2$라 하자. [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (iii)에 의해 동형인 표현은 차원이 같으므로 $W$는 어느 $V_p$와도 동형이 아니다. 2를 $V_1, \dots, V_4, W$에 쓰면 $4 + n^2 \le 8$, 곧 $n^2 \le 4$이므로 $n \le 2$이고, $n = 2$이다.

   $(W', \rho'')$도 차원이 $2$ 이상인 기약 표현인데 $(W, \rho') \cong (W', \rho'')$이 아니라 하자. 앞 문단에 의해 $\dim_{\mathbb{C}} W' = 2$이고 $W'$도 어느 $V_p$와도 동형이 아니므로, 2를 $V_1, \dots, V_4, W, W'$에 쓰면 $4 + 4 + 4 = 12 \le 8$이 되어 어긋난다. 따라서 둘은 서로 동형이다.
:::
