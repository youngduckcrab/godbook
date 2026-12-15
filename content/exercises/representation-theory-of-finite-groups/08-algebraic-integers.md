---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside's Theorem, Theorem 4.21 (p.52)과 그 증명 (p.53) — 문제 '켤레류의 크기와 차원이 서로소일 때'의 1과 같은 발상(a|C| + bn = 1 로 χ_V(g)/n 이 대수적 정수임을 얻는다). 출처는 이것으로 χ_V(g) = 0 이거나 g 가 스칼라로 작용한다는 것까지 나아가고, 이 문제는 대수적 정수라는 데서 멈추고 서로소 가정이 빠지면 거짓이 되는 예를 S₄ 에서 든다"
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside's pq Theorem, Lemma 16.2 의 증명 (p.74) — 문제 '켤레류의 크기와 차원이 서로소일 때'의 1과 같은 발상(r_j l + n_i m = 1 로 χ_i(g_j)/n_i 가 대수적 정수임을 얻는다)"
added: 2026-12-15
---

:::exercise[정수 행렬 (1 2; 3 4) 의 고윳값]
$$
M = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})
$$
라 하자.

1. $\det(XI_2 - M) \in \mathbb{Z}[X]$를 구하라.
2. 두 복소수 $z_{\pm} = \iota\bigl((5 \pm \sqrt{33})/2\bigr)$가 $\iota(M)$의 고윳값이고 대수적 정수임을 보여라.
:::

:::solution
1. [[algebraic-integer|대수적 정수]]에서 정한 대로 $XI_2 - M$의 $(1, 1)$, $(2, 2)$ 성분은 $X - 1$, $X - 4$이고 $(1, 2)$, $(2, 1)$ 성분은 상수 다항식 $-2$, $-3$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)을 $R = \mathbb{Z}[X]$에 쓰면
   $$
   \begin{aligned}
   &\det(XI_2 - M) \\
   &\quad = (X - 1)(X - 4) - (-3)(-2) \\
   &\quad = X^2 - 5X - 2
   \end{aligned}
   $$
   이다. 대수적 정수의 (1)의 (i)대로 차수가 $2$인 모닉 다항식이다.

2. $f = X^2 - 5X - 2$로 두자. [[square-root-exists|제곱근의 존재]]의 (1)의 실수 $\sqrt{33}$으로 $x_{\pm} = (5 \pm \sqrt{33})/2$라 하면, $\sqrt{33}\sqrt{33} = 33$이므로
   $$
   \begin{aligned}
   x_{\pm}^2 &= \frac{25 \pm 10\sqrt{33} + 33}{4} \\
   &= \frac{29 \pm 5\sqrt{33}}{2}, \\
   5x_{\pm} + 2 &= \frac{25 \pm 5\sqrt{33} + 4}{2} \\
   &= \frac{29 \pm 5\sqrt{33}}{2}
   \end{aligned}
   $$
   이고(복부호 같은 순서) $x_{\pm}^2 - 5x_{\pm} - 2 = 0$이다. [[evaluation-homomorphism|대입 준동형]]의 (6)에 의해 $f^{\iota}(z_{\pm}) = z_{\pm}^2 - \iota(5)z_{\pm} - \iota(2)$이고, [[complex-field|복소수체]]의 (2)에 의해 이것은 $\iota(x_{\pm}^2 - 5x_{\pm} - 2) = \iota(0) = 0$이다.

   $f$는 모닉이고 $\mathbb{Z}[X]$의 원소이므로 대수적 정수의 정의에 의해 $z_{+}$, $z_{-}$는 대수적 정수이다. 또 1에 의해 $f = \det(XI_2 - M)$이므로, 대수적 정수의 (1)의 (iii)에 의해 $f^{\iota}$의 근인 $z_{\pm}$는 $\iota(M)$의 고윳값이다.
:::

:::exercise[ω₇ + ω₇⁶ 이 만족하는 삼차식]
$\omega = \omega_7$이고 $x = \omega + \omega^6$이라 하자.

1. $x^3 + x^2 - 2x - 1 = 0$임을 보여라.
2. $x$는 대수적 정수이지만 유리수를 옮긴 수가 아님을, 곧 $x = \iota(q)$인 유리수 $q$가 없음을 보여라.
:::

:::solution
1. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega^7 = 1$이므로 $\omega^8 = \omega$, $\omega^{12} = \omega^5$, $\omega^{13} = \omega^6$, $\omega^{18} = \omega^4$이다. $\mathbb{C}$에서 전개하면
   $$
   \begin{aligned}
   x^2 &= \omega^2 + 2\omega^7 + \omega^{12} \\
   &= \omega^2 + \omega^5 + 2, \\
   x^3 &= \omega^3 + 3\omega^8 + 3\omega^{13} + \omega^{18} \\
   &= \omega^3 + \omega^4 + 3\omega + 3\omega^6
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   &x^3 + x^2 - 2x - 1 \\
   &\quad = 1 + \omega + \omega^2 + \omega^3 \\
   &\qquad + \omega^4 + \omega^5 + \omega^6
   \end{aligned}
   $$
   이고, 1 의 거듭제곱근의 (6)을 $n = 7$로 쓰면 이 합은 $\sum_{k=0}^{6} \omega^k = 0$이다.

2. $f = X^3 + X^2 - 2X - 1 \in \mathbb{Z}[X]$는 모닉이고, [[evaluation-homomorphism|대입 준동형]]의 (6)에 의해 $f^{\iota}(x) = x^3 + x^2 - 2x - 1$이다. 1에 의해 이것이 $0$이므로 [[algebraic-integer|대수적 정수]]의 정의에 의해 $x$는 대수적 정수이다.

   $x = \iota(q)$인 유리수 $q$가 있다고 하자. [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 $q$는 정수이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota(q^3 + q^2 - 2q - 1) = x^3 + x^2 - 2x - 1 = 0 = \iota(0)$이고 $\iota$는 단사이므로 정수 $q^3 + q^2 - 2q - 1$은 $0$이다. 그런데 $q^3 + q^2 = q \cdot q(q + 1)$에서 $q(q + 1)$은 연속한 두 정수의 곱이라 짝수이므로 $q^3 + q^2 - 2q$는 짝수이고, $q^3 + q^2 - 2q - 1$은 홀수이다. 홀수는 $0$이 아니므로 모순이다.
:::

:::exercise[D₄ 의 회전 류에서 곱셈 관계 확인하기]
$G = D_4$이고 $C = \{r, r^3\}$이라 하자.

1. $C$가 $D_4$의 켤레류임을 확인하고, $D_4$의 모든 켤레류 $E$에서 $\kappa(C, C, E)$를 구하라.
2. $D_4$의 기약 지표 다섯마다 $\lambda_C$와 $\lambda_{\{r^2\}}$를 구하고, [[central-character-is-integral|류합의 스칼라는 대수적 정수]]의 (3)의 등식 $\lambda_C\lambda_C = \sum_{E} \iota(\kappa(C, C, E))\,\lambda_E$가 성립함을 확인하라.
:::

:::solution
1. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (5)의 (ii)를 $n = 4$, $q = 2$로 쓰면 $D_4$의 켤레류는 $\{e\}$, $\{r^2\}$, $\{r, r^{-1}\}$, $\operatorname{cl}(s)$, $\operatorname{cl}(rs)$의 다섯이고 원소의 개수는 차례로 $1, 1, 2, 2, 2$이다. [[dihedral-group|이면체군]]의 (5)에 의해 $r^4 = e$이므로 $r^{-1} = r^3$이고, $C = \{r, r^{-1}\}$은 켤레류이다.

   $C \times C$의 네 쌍의 곱은 $r \cdot r = r^2$, $r \cdot r^3 = e$, $r^3 \cdot r = e$, $r^3 \cdot r^3 = r^6 = r^2$이다. 류합의 스칼라는 대수적 정수에서 $\kappa(C, C, E)$는 $E$의 한 원소 $h$에 대하여 곱이 $h$인 쌍의 개수이므로
   $$
   \begin{aligned}
   &\kappa(C, C, \{e\}) = 2, \\
   &\kappa(C, C, \{r^2\}) = 2, \\
   &\kappa(C, C, C) = 0, \\
   &\kappa(C, C, \operatorname{cl}(s)) = 0, \\
   &\kappa(C, C, \operatorname{cl}(rs)) = 0
   \end{aligned}
   $$
   이다. 마지막 셋은 $h = r$, $s$, $rs$로 셌다. 곱은 모두 회전 $e$ 또는 $r^2$이고 $r$이 아니며 반사도 아니다.

2. 류합의 스칼라는 대수적 정수에서 $\lambda_E = \iota(n)^{-1}\bigl(|E| \cdot \chi(a)\bigr)$이고($n$은 차원, $a \in E$), 같은 항목의 (2)의 (iii)에 의해 $\lambda_{\{e\}} = 1$이다. 1에 의해 (3)의 등식의 오른쪽에서 $\kappa$가 $0$이 아닌 항은 $E = \{e\}$, $\{r^2\}$의 둘이므로, 확인할 등식은
   $$
   \lambda_C^2 = 2 + 2\lambda_{\{r^2\}}
   $$
   이다. [[character-table-of-dihedral-groups|이면체군의 지표표]]의 (5)의 (ii)와 (6)의 $n = 2q$인 표를 $q = 2$, $k = 1$로 쓰면 $\operatorname{Irr}(D_4) = \{u_{D_4}, \varepsilon, \delta, \varepsilon\delta, \psi_1\}$이다. $\{r^2\}$와 $C$에서의 값은 $u_{D_4}$, $\varepsilon$이 $1, 1$, $\delta$, $\varepsilon\delta$가 $(-1)^2 = 1$과 $(-1)^1 = -1$, $\psi_1$이 $2(-1)^1 = -2$와 $\omega_4 + \omega_4^{-1}$이다. [[complex-orthonormal-examples|복소 정규직교의 예]]의 (2)에 의해 $\omega_4 = i$이므로 $\omega_4^{-1} = -i$이고 $\psi_1(r) = 0$이다.

   - $u_{D_4}$, $\varepsilon$: $n = 1$, $\lambda_{\{r^2\}} = 1$, $\lambda_C = 2 \cdot 1 = 2$이고 $\lambda_C^2 = 4 = 2 + 2 \cdot 1$이다.
   - $\delta$, $\varepsilon\delta$: $n = 1$, $\lambda_{\{r^2\}} = 1$, $\lambda_C = 2 \cdot (-1) = -2$이고 $\lambda_C^2 = 4 = 2 + 2 \cdot 1$이다.
   - $\psi_1$: $n = 2$, $\lambda_{\{r^2\}} = (1 \cdot (-2))/2 = -1$, $\lambda_C = (2 \cdot 0)/2 = 0$이고 $\lambda_C^2 = 0 = 2 + 2 \cdot (-1)$이다.

   다섯 지표 모두 등식이 성립한다. $\psi_1$에서는 $\lambda_{\{r^2\}} = -1$이 $1$차원 지표의 경우와 달리 오른쪽을 $0$으로 만든다.
:::

:::exercise[원소가 15개인 군은 아벨군이다]
$G$가 유한군이고 $|G| = 15$이면 $G$는 아벨군임을 기약 지표의 차원으로 보여라.
:::

:::solution
$\chi \in \operatorname{Irr}(G)$라 하자. [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\chi = \chi_V$인 기약 표현 $(V, \rho)$가 있고, [[character-of-a-representation|표현의 지표]]의 (1)과 [[regular-representation-decomposition|정칙 표현의 분해]]의 (1)에 의해 $\iota(\dim_{\mathbb{C}} V) = \chi(e) = \iota(d_\chi)$, 곧 $d_\chi = \dim_{\mathbb{C}} V$이다. [[dimension-divides-group-order|기약 표현의 차원은 군의 원소의 개수를 나눈다]]의 (2)에 의해 $d_\chi \mid 15$이므로 $d_\chi \in \{1, 3, 5, 15\}$이고, 정칙 표현의 분해의 (5)에 의해 $d_\chi^2 \le 15$이므로 $d_\chi \in \{1, 3\}$이다.

$A_1 = \{\chi \in \operatorname{Irr}(G) : d_\chi = 1\}$, $A_3 = \operatorname{Irr}(G) - A_1$로 두고 $a = |A_1|$, $b = |A_3|$이라 하자. 정칙 표현의 분해의 (2)의 $\sum_{\chi} d_\chi^2 = 15$를 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)로 $A_1$과 $A_3$으로 나누고 (4)의 (iv)를 쓰면
$$
a + 9b = 15
$$
이다. $b \ge 2$이면 $a + 9b \ge 18$이므로 $b \in \{0, 1\}$이고, $(a, b)$는 $(15, 0)$이거나 $(6, 1)$이다.

[[linear-characters|1차원 지표]]의 (3)에 의해 $A_1$은 $G$의 1차원 지표 전체의 집합이고, [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (3)에 의해 $a = [G : \langle \operatorname{Comm}(G) \rangle]$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $a \mid 15$인데 $6 \nmid 15$이므로 $(a, b) = (15, 0)$이다. 곧 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi = 1$이고, [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (1)의 (ii) ⇒ (i)에 의해 $G$는 아벨군이다.
:::

:::exercise[켤레류의 크기와 차원이 서로소일 때]
$G$가 유한군이고 $(V, \rho)$가 기약 표현이며 $n = \dim_{\mathbb{C}} V$라 하자. $C$가 $G$의 켤레류이고 $g \in C$이다.

1. $\gcd(|C|, n) = 1$이면 $\chi_V(g)/\iota(n)$이 대수적 정수임을 보여라.
2. 1의 가정 $\gcd(|C|, n) = 1$을 빼면 결론이 거짓이 될 수 있음을 $S_4$의 기약 지표 $\xi$와 $g = (1\ 2\ 3)$으로 보여라.
:::

:::solution
1. [[bezout-identity|베주 항등식]]에 의해 $a|C| + bn = 1$인 정수 $a$, $b$가 있다. [[central-character-is-integral|류합의 스칼라는 대수적 정수]]의 (2)의 (i)에 의해 $\iota(n)\lambda_C = \iota(|C|)\chi_V(g)$이다. [[algebraic-integer|대수적 정수]]에서 $\iota : \mathbb{Z} \to \mathbb{C}$는 $1$을 $1$로 보내는 환 준동형이므로
   $$
   \begin{aligned}
   \chi_V(g) &= \bigl(\iota(a)\iota(|C|) \\
   &\qquad + \iota(b)\iota(n)\bigr)\chi_V(g) \\
   &= \iota(a)\iota(n)\lambda_C \\
   &\qquad + \iota(b)\iota(n)\chi_V(g)
   \end{aligned}
   $$
   이다. $n \ge 1$이므로 $\iota(n) \ne 0$이고, 양쪽을 $\iota(n)$으로 나누면
   $$
   \frac{\chi_V(g)}{\iota(n)} = \iota(a)\lambda_C + \iota(b)\chi_V(g)
   $$
   이다. 류합의 스칼라는 대수적 정수의 (4)에 의해 $\lambda_C$는 대수적 정수이고, [[character-values-are-algebraic-integers|지표의 값은 대수적 정수]]의 (1)에 의해 $\chi_V(g)$도 대수적 정수이다. [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (3)에 의해 $\iota(a)\lambda_C$와 $\iota(b)\chi_V(g)$는 대수적 정수이고, 같은 항목의 (1)에 의해 그 합도 대수적 정수이다.

2. [[character-table-of-s4|S₄ 의 지표표]]의 (3)에 의해 $\xi \in \operatorname{Irr}(S_4)$이고 $d_\xi = 2$이다. 기약 지표 전체의 정의에 의해 $\chi_V = \xi$인 기약 표현 $(V, \rho)$가 있고, [[character-of-a-representation|표현의 지표]]의 (1)에 의해 $n = \dim_{\mathbb{C}} V = 2$이다. S₄ 의 지표표의 (1)에 의해 $(1\ 2\ 3)$은 원소가 $8$개인 켤레류 $C$에 들고, 같은 항목의 (3)의 표에서 $\xi((1\ 2\ 3)) = -1$이다. 이때 $\gcd(|C|, n) = \gcd(8, 2) = 2 \ne 1$이고
   $$
   \frac{\chi_V(g)}{\iota(n)} = \frac{\iota(-1)}{\iota(2)}
   $$
   이다. $2 \nmid -1$이므로 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (2)에 의해 이 수는 대수적 정수가 아니다. 한편 류합의 스칼라 $\lambda_C = \iota(8) \cdot \iota(-1)/\iota(2) = \iota(-4)$는 대수적 정수이다. $|C|$를 곱해야 분모의 $2$가 사라진다.
:::

:::exercise[원소가 12개인 군의 기약 지표의 차원은 군마다 다르다]
$|G| = 12$인 유한군 $G$에 대하여 $t_k = |\{\chi \in \operatorname{Irr}(G) : d_\chi = k\}|$로 쓰자.

1. $(t_1, t_2, t_3)$는 $(12, 0, 0)$, $(4, 2, 0)$, $(3, 0, 1)$ 가운데 하나이고, 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi \in \{1, 2, 3\}$임을 보여라.
2. 세 경우가 모두 실제로 일어남을 $\mathbb{Z}_{12}$, $D_6$, $A_4$로 보여라. 곧 군의 원소의 개수만으로는 기약 지표의 차원의 목록이 하나로 정해지지 않는다.
:::

:::solution
1. 문제 4의 첫 문단과 같이 [[dimension-divides-group-order|기약 표현의 차원은 군의 원소의 개수를 나눈다]]의 (2)에 의해 $d_\chi \mid 12$이고, [[regular-representation-decomposition|정칙 표현의 분해]]의 (5)에 의해 $d_\chi^2 \le 12$이다. $12$의 약수 $1, 2, 3, 4, 6, 12$ 가운데 제곱이 $12$ 이하인 것은 $1, 2, 3$이므로 $d_\chi \in \{1, 2, 3\}$이다.

   $\chi$에 $d_\chi$를 대응시키는 함수 $\operatorname{Irr}(G) \to \{1, 2, 3\}$으로 $\operatorname{Irr}(G)$를 나누면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (4)의 (iv)에 의해 정칙 표현의 분해의 (2)의 제곱합은
   $$
   t_1 + 4t_2 + 9t_3 = 12
   $$
   이다. [[linear-characters|1차원 지표]]의 (3)에 의해 $t_1$은 1차원 지표의 개수이고, $u_G$가 1차원 지표이므로 $t_1 \ge 1$이다.

   - $t_3 \ge 2$이면 왼쪽이 $18$ 이상이므로 $t_3 \in \{0, 1\}$이다.
   - $t_3 = 1$이면 $t_1 + 4t_2 = 3$이고 $t_1 \ge 1$이므로 $t_2 = 0$, $t_1 = 3$이다.
   - $t_3 = 0$이면 $t_1 + 4t_2 = 12$이고 $t_1 \ge 1$이므로 $t_2 \in \{0, 1, 2\}$, 곧 $(t_1, t_2)$는 $(12, 0)$, $(8, 1)$, $(4, 2)$ 가운데 하나이다.

   [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (3)과 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $t_1 = [G : \langle \operatorname{Comm}(G) \rangle]$은 $12$를 나눈다. $8 \nmid 12$이므로 $(8, 1, 0)$은 빠지고, 남는 것이 문제의 셋이다.

2. - $\mathbb{Z}_{12}$: [[number-groups|수의 군]]의 (4)에 의해 원소가 $12$개인 아벨군이다. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (1)에 의해 모든 기약 지표의 차원이 $1$이므로 $(t_1, t_2, t_3) = (12, 0, 0)$이다.
   - $D_6$: [[character-table-of-dihedral-groups|이면체군의 지표표]]의 (5)의 (ii)를 $n = 6$, $q = 3$으로 쓰면 $\operatorname{Irr}(D_6)$은 서로 다른 1차원 지표 넷과 $\psi_1$, $\psi_2$이고, 같은 항목의 (3)에 의해 $d_{\psi_1} = d_{\psi_2} = 2$이다. 정칙 표현의 분해의 (2)로 $|D_6| = 4 \cdot 1 + 2 \cdot 4 = 12$이고, $(t_1, t_2, t_3) = (4, 2, 0)$이다.
   - $A_4$: [[character-table-of-a4|A₄ 의 지표표]]의 (2)에 의해 $\operatorname{Irr}(A_4) = \{\lambda_0, \lambda_1, \lambda_2, \chi\}$이고 이 넷은 서로 다르며 $d_{\lambda_k} = 1$, $d_\chi = 3$이다. 정칙 표현의 분해의 (2)로 $|A_4| = 3 + 9 = 12$이고, $(t_1, t_2, t_3) = (3, 0, 1)$이다.

   세 군은 모두 원소가 $12$개이지만 차원의 목록이 서로 다르다.
:::
