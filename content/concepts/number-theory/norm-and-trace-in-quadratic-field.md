---
title: 이차 수체의 노름과 대각합
title_en: Norm and Trace in a Quadratic Field
aliases: [노름, 대각합, norm, trace, 이차 수체의 노름, 이차 수체의 대각합, "Nm_d", "Tr_d"]
kind: definition
field: number-theory
msc: ["11R11"]
level: undergrad
summary: 이차 수체의 원소 α 에 대하여 α 와 그 켤레 σ_d(α) 의 곱과 합은 ι(ℚ) 에 있고, 이것을 유리수로 되돌린 것을 노름 Nm_d(α) 와 대각합 Tr_d(α) 라 한다. α = x + y√d 이면 Nm_d(α) = x² − dy², Tr_d(α) = 2x 이다. 노름은 곱셈적이고 0 에서만 0 이며 역수를 켤레로 나타내고, 대각합은 덧셈적이며, α 는 X² − Tr_d(α)X + Nm_d(α) 의 근이다. d < 0 이면 노름은 |α|² 이고, d > 0 이면 정수론 3 의 N_d, d = −1 이면 가우스 정수의 노름 N 과 같다. 곱셈 행렬의 행렬식과 대각합으로도 얻어진다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, rational-numbers-field, complex-field, complex-conjugate, ring-homomorphism, field, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, splitting-fields-in-complex-numbers, matrix, determinant, trace, matrix-vector-product, quadratic-field-in-reals, gaussian-integers, norm-of-gaussian-integer, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, alg-NT/norm-trace.tex:3–242 (도입 :6, definition :60–66, Example [Norm of a+b√2] :74–82, remark :108–118, Theorem [Morally correct definition of norm and trace] :120–129 와 그 증명 :173–235, Example [Explicit computation of matrices for a+b√2] :141–169, 곱셈성과 덧셈성 :237–242); Unique factorization (finally!) 장, The factoring algorithm 절, alg-NT/dedekind.tex:398"
    checked: original
    note: "출처는 수체 K 의 원소 α 의 노름과 대각합을 α 의 갈루아 켤레들의 곱과 합에 보정 지수 k = (K 의 차수)/(α 의 차수) 를 써서 정의하고(60–66행), a + b√2 의 노름이 a² − 2b², 대각합이 2a 이며 b = 0 일 때도 이 식이 맞는다고 적는다(74–82행). 108–118행은 노름과 대각합을 K 를 ℂ 에 넣는 매장들의 값의 곱과 합으로도 적고, 120–129행은 곱셈 사상 μ_α 의 행렬식과 대각합이 노름과 대각합이라는 정리를 적고 173–235행에서 노름 쪽을 증명하며(대각합 쪽은 질문으로 남긴다), 237–242행은 그로부터 노름의 곱셈성과 대각합의 덧셈성을 얻는다. 이 항목의 (2), (3)의 곱셈성과 덧셈성과 같은 사실이다. 141–169행은 기저 1, √2 에서 a + b√2 의 곱셈 행렬을 구한다. 이 항목은 노름과 대각합을 α 와 σ_d(α) 의 곱과 합으로 정의했고, 이것은 출처 108–118행의 매장 꼴을 이차 수체에서 쓴 것이다(매장은 켤레의 항목의 (2)에 의해 둘뿐이다). (1)의 식은 출처 74–82행의 식을 d 에 대하여 쓴 것이다. (7)은 출처 120–169행의 행렬 꼴을 이차 수체에서 직접 계산한 것이다. 출처의 노름 기호는 Norm_{K/ℚ}, 대각합은 Tr_{K/ℚ} 이고, 이 사이트는 Nm_d, Tr_d 로 쓰며 값을 유리수로 둔다. 출처 41–58행은 2 + i 의 노름이 5 이고, 5 를 ℚ(i) 의 원소로 보면 노름이 25 여야 한다고 적는다. 반례 '노름은 유리수 자신이 아니다' 는 같은 현상을 다른 수로 보인 것이다. 출처 6행과 38–41행은 a + bi 의 노름이 a² + b² 이라고 적고, dedekind.tex:398 은 a + b√−d 의 노름이 a² + db² 이라고 적는다. 이 항목의 (5)의 노름의 식과 (6)의 (ii)가 같은 내용이다."
  - ref: stein-algebraic-number-theory
    loc: "2.4절 Norms and Traces, Definition 2.4.2, p.33; Proposition 2.4.3, p.34; 2.3.2절, Example 2.3.15, p.30"
    checked: original
    note: "Definition 2.4.2 는 L ⊇ K 인 수체에서 a 의 노름과 대각합을 a 를 곱하는 K-선형사상 ℓ_a 의 행렬식과 대각합으로 정의하고, 그 뒤 문단에서 노름의 곱셈성과 대각합의 덧셈성을 선형대수에서 안다고 적는다. Proposition 2.4.3 은 노름과 대각합이 K 를 고정하는 매장들의 값의 곱과 합이라는 것을 특성다항식으로 증명한다. Example 2.3.15 는 기저 1, √5 에서 a + b√5 의 행렬이 a, 5b / b, a 인 행렬이고 그 특성다항식이 x² − 2ax + a² − 5b² 라고 적는다. 이 항목의 (7)의 행렬은 그 행렬을 d 에 대하여 쓴 것이고, (2), (3)의 곱셈성과 덧셈성은 이 항목이 켤레의 곱셈성으로 증명했다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 둘(허이차라는 이름, 명제로 없다)과 거짓이던 반례 제목 하나를 고침"
updated: 2026-12-16
---

:::statement
복소수의 표기, $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이고, 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이다. $\iota(\mathbb{Q})$, 환 동형사상 $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$와 그 역함수 $\iota_{\mathbb{Q}}^{-1}$, $g \in \mathbb{Q}[X]$의 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1), (2)의 것이다. $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속은 [[quadratic-field|이차 수체]]의 것이고, 켤레 $\sigma_d$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 것이다. 체의 원소의 거듭제곱 $\alpha^n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 유리수의 거듭제곱 $q^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 행렬, 행렬식 $\det$, 대각합 $\operatorname{tr}$, 행렬과 벡터의 곱은 [[matrix|행렬]], [[determinant|행렬식]], [[trace|대각합]], [[matrix-vector-product|행렬과 벡터의 곱]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]).

**정의.** $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$라 하자. 아래 (1)에 의해 $\alpha\,\sigma_d(\alpha)$와 $\alpha + \sigma_d(\alpha)$는 $\iota(\mathbb{Q})$의 원소이다. 유리수
$$
\begin{aligned}
\operatorname{Nm}_d(\alpha) &= \iota_{\mathbb{Q}}^{-1}\bigl(\alpha\,\sigma_d(\alpha)\bigr), \\
\operatorname{Tr}_d(\alpha) &= \iota_{\mathbb{Q}}^{-1}\bigl(\alpha + \sigma_d(\alpha)\bigr)
\end{aligned}
$$
를 각각 $\alpha$의 **노름**(norm)과 **대각합**(trace)이라 한다. 곧 $\operatorname{Nm}_d(\alpha)$는 $\iota(q) = \alpha\,\sigma_d(\alpha)$인 하나뿐인 유리수 $q$이다. $\operatorname{Nm}_d$와 $\operatorname{Tr}_d$는 늘 아래첨자 $d$와 인수를 함께 쓴다. 정수론 3의 $N_d$, 가우스 정수의 $N$, 행렬의 대각합 $\operatorname{tr}$과는 다른 기호이고, (6), (7)이 그것들과의 관계이다.

다음이 성립한다. 아래에서 $\alpha, \beta \in \iota(\mathbb{Q})(\sqrt{d})$이고 $q$는 유리수이다.

1. (식) $\alpha\,\sigma_d(\alpha)$와 $\alpha + \sigma_d(\alpha)$는 $\sigma_d$로 고정되므로 $\iota(\mathbb{Q})$의 원소이다. $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)이면
   $$
   \begin{aligned}
   \operatorname{Nm}_d(\alpha) &= x^2 - dy^2, \\
   \operatorname{Tr}_d(\alpha) &= 2x
   \end{aligned}
   $$
   이다.
2. (노름)
   - (i) $\operatorname{Nm}_d(\alpha\beta) = \operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\beta)$이고 $\operatorname{Nm}_d(1) = 1$이다. $\operatorname{Nm}_d(\sigma_d(\alpha)) = \operatorname{Nm}_d(\alpha)$이고, $\operatorname{Nm}_d(\iota(q)) = q^2$, $\operatorname{Nm}_d(\iota(q)\alpha) = q^2\operatorname{Nm}_d(\alpha)$이다.
   - (ii) $\operatorname{Nm}_d(\alpha) = 0$인 것은 정확히 $\alpha = 0$일 때이다.
   - (iii) $\alpha \ne 0$이면 $\alpha^{-1} = \operatorname{Nm}_d(\alpha)^{-1}\sigma_d(\alpha)$이고 $\operatorname{Nm}_d(\alpha^{-1}) = \operatorname{Nm}_d(\alpha)^{-1}$이다.
   - (iv) $0$ 이상인 모든 정수 $n$에서 $\operatorname{Nm}_d(\alpha^n) = \operatorname{Nm}_d(\alpha)^n$이다.
3. (대각합) $\operatorname{Tr}_d(\alpha + \beta) = \operatorname{Tr}_d(\alpha) + \operatorname{Tr}_d(\beta)$, $\operatorname{Tr}_d(\iota(q)\alpha) = q\operatorname{Tr}_d(\alpha)$, $\operatorname{Tr}_d(\iota(q)) = 2q$, $\operatorname{Tr}_d(\sigma_d(\alpha)) = \operatorname{Tr}_d(\alpha)$, $\operatorname{Tr}_d(\sqrt{d}) = 0$이다. $\operatorname{Tr}_d(\alpha) = 0$인 것은 정확히 $\sigma_d(\alpha) = -\alpha$일 때이다.
4. (이차식) 모든 복소수 $z$에서
   $$
   \begin{aligned}
   &(z - \alpha)(z - \sigma_d(\alpha)) \\
   &\quad = z^2 - \operatorname{Tr}_d(\alpha)\, z + \operatorname{Nm}_d(\alpha)
   \end{aligned}
   $$
   이다. 따라서 $h = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha) \in \mathbb{Q}[X]$에 대하여 $\mathbb{C}[X]$에서 $h^{\iota} = (X - \alpha)(X - \sigma_d(\alpha))$이고, $h^{\iota}(\alpha) = h^{\iota}(\sigma_d(\alpha)) = 0$이다. 특히 $\alpha^2 = \operatorname{Tr}_d(\alpha)\,\alpha - \operatorname{Nm}_d(\alpha)$이다.
5. (허이차 수체) $d < 0$이면 $\iota(\operatorname{Nm}_d(\alpha)) = \alpha\overline{\alpha}$이고
   $$
   \begin{aligned}
   \operatorname{Nm}_d(\alpha) &= (\operatorname{Re}\alpha)^2 + (\operatorname{Im}\alpha)^2, \\
   \operatorname{Tr}_d(\alpha) &= 2\operatorname{Re}\alpha
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Nm}_d(\alpha) \ge 0$이고, $\alpha \ne 0$이면 $\operatorname{Nm}_d(\alpha) > 0$이다.
6. (앞 강의의 노름과의 일치)
   - (i) $d > 0$이면, [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 켤레 $\beta'$과 노름 $N_d$에 대하여 모든 $\beta \in \mathbb{Q}(\sqrt{d})$에서 $\operatorname{Nm}_d(\iota(\beta)) = N_d(\beta)$이고 $\operatorname{Tr}_d(\iota(\beta)) = \beta + \beta'$이다.
   - (ii) $d = -1$이면 모든 가우스 정수 $\alpha$가 $\iota(\mathbb{Q})(\sqrt{-1})$에 속하고, [[norm-of-gaussian-integer|가우스 정수의 노름]] $N$에 대하여 $\operatorname{Nm}_{-1}(\alpha) = N(\alpha)$이다.
7. (곱셈의 행렬) $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)에 대하여 실수 성분의 $2 \times 2$ 행렬
   $$
   A = \begin{pmatrix} x & dy \\ y & x \end{pmatrix}
   $$
   를 두면 $\det A = \operatorname{Nm}_d(\alpha)$이고 $\operatorname{tr} A = \operatorname{Tr}_d(\alpha)$이다. 또 유리수 $u$, $v$에 대하여 $\alpha(u + v\sqrt{d}) = s + t\sqrt{d}$이면 $A(u, v) = (s, t)$이다. 곧 $A$는 $\beta$의 좌표 $(u, v)$를 $\alpha\beta$의 좌표로 보낸다.
:::

:::english
Complex notation, $\iota$, and the convention for writing real numbers in place of complex numbers are as in the entry on the complex field, and $\overline{z}$ is the complex conjugate. $\iota(\mathbb{Q})$, the ring isomorphism $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$ with its inverse $\iota_{\mathbb{Q}}^{-1}$, and $g^{\iota}$ for $g \in \mathbb{Q}[X]$ are as in (1), (2) of the entry on splitting fields in the complex numbers. $\sqrt{d}$, the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, the convention for rational numbers, and the conjugation $\sigma_d$ are as in their entries. Powers $\alpha^n$ of field elements and $q^n$ of rational numbers, matrices, $\det$, the matrix trace $\operatorname{tr}$, and matrix–vector products are as in the respective entries.

**Setting.** $d$ is a squarefree integer other than $1$.

**Definition.** Let $\alpha \in \iota(\mathbb{Q})(\sqrt{d})$. By (1) below, $\alpha\,\sigma_d(\alpha)$ and $\alpha + \sigma_d(\alpha)$ lie in $\iota(\mathbb{Q})$. The rational numbers
$$
\begin{aligned}
\operatorname{Nm}_d(\alpha) &= \iota_{\mathbb{Q}}^{-1}\bigl(\alpha\,\sigma_d(\alpha)\bigr), \\
\operatorname{Tr}_d(\alpha) &= \iota_{\mathbb{Q}}^{-1}\bigl(\alpha + \sigma_d(\alpha)\bigr)
\end{aligned}
$$
are called the **norm** and the **trace** of $\alpha$. Thus $\operatorname{Nm}_d(\alpha)$ is the unique rational number $q$ with $\iota(q) = \alpha\,\sigma_d(\alpha)$. $\operatorname{Nm}_d$ and $\operatorname{Tr}_d$ are always written with the subscript $d$ and an argument. They are different symbols from $N_d$ of Number Theory 3, the Gaussian norm $N$, and the matrix trace $\operatorname{tr}$; (6) and (7) give the relations.

The following hold, where $\alpha, \beta \in \iota(\mathbb{Q})(\sqrt{d})$ and $q$ is a rational number.

1. (Formulas) $\alpha\,\sigma_d(\alpha)$ and $\alpha + \sigma_d(\alpha)$ are fixed by $\sigma_d$, hence lie in $\iota(\mathbb{Q})$. If $\alpha = x + y\sqrt{d}$ with $x, y \in \mathbb{Q}$, then
   $$
   \begin{aligned}
   \operatorname{Nm}_d(\alpha) &= x^2 - dy^2, \\
   \operatorname{Tr}_d(\alpha) &= 2x.
   \end{aligned}
   $$
2. (Norm)
   - (i) $\operatorname{Nm}_d(\alpha\beta) = \operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\beta)$ and $\operatorname{Nm}_d(1) = 1$. Also $\operatorname{Nm}_d(\sigma_d(\alpha)) = \operatorname{Nm}_d(\alpha)$, $\operatorname{Nm}_d(\iota(q)) = q^2$, and $\operatorname{Nm}_d(\iota(q)\alpha) = q^2\operatorname{Nm}_d(\alpha)$.
   - (ii) $\operatorname{Nm}_d(\alpha) = 0$ exactly when $\alpha = 0$.
   - (iii) If $\alpha \ne 0$, then $\alpha^{-1} = \operatorname{Nm}_d(\alpha)^{-1}\sigma_d(\alpha)$ and $\operatorname{Nm}_d(\alpha^{-1}) = \operatorname{Nm}_d(\alpha)^{-1}$.
   - (iv) $\operatorname{Nm}_d(\alpha^n) = \operatorname{Nm}_d(\alpha)^n$ for every integer $n \ge 0$.
3. (Trace) $\operatorname{Tr}_d(\alpha + \beta) = \operatorname{Tr}_d(\alpha) + \operatorname{Tr}_d(\beta)$, $\operatorname{Tr}_d(\iota(q)\alpha) = q\operatorname{Tr}_d(\alpha)$, $\operatorname{Tr}_d(\iota(q)) = 2q$, $\operatorname{Tr}_d(\sigma_d(\alpha)) = \operatorname{Tr}_d(\alpha)$, and $\operatorname{Tr}_d(\sqrt{d}) = 0$. Moreover $\operatorname{Tr}_d(\alpha) = 0$ exactly when $\sigma_d(\alpha) = -\alpha$.
4. (Quadratic polynomial) For every complex number $z$,
   $$
   \begin{aligned}
   &(z - \alpha)(z - \sigma_d(\alpha)) \\
   &\quad = z^2 - \operatorname{Tr}_d(\alpha)\, z + \operatorname{Nm}_d(\alpha).
   \end{aligned}
   $$
   Hence for $h = X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha) \in \mathbb{Q}[X]$ we have $h^{\iota} = (X - \alpha)(X - \sigma_d(\alpha))$ in $\mathbb{C}[X]$, and $h^{\iota}(\alpha) = h^{\iota}(\sigma_d(\alpha)) = 0$. In particular $\alpha^2 = \operatorname{Tr}_d(\alpha)\,\alpha - \operatorname{Nm}_d(\alpha)$.
5. (Imaginary quadratic fields) If $d < 0$, then $\iota(\operatorname{Nm}_d(\alpha)) = \alpha\overline{\alpha}$ and
   $$
   \begin{aligned}
   \operatorname{Nm}_d(\alpha) &= (\operatorname{Re}\alpha)^2 + (\operatorname{Im}\alpha)^2, \\
   \operatorname{Tr}_d(\alpha) &= 2\operatorname{Re}\alpha.
   \end{aligned}
   $$
   Hence $\operatorname{Nm}_d(\alpha) \ge 0$, and $\operatorname{Nm}_d(\alpha) > 0$ if $\alpha \ne 0$.
6. (Agreement with earlier norms)
   - (i) If $d > 0$, then, with the conjugate $\beta'$ and the norm $N_d$ of the entry on $\mathbb{Q}(\sqrt{d})$ inside the reals, $\operatorname{Nm}_d(\iota(\beta)) = N_d(\beta)$ and $\operatorname{Tr}_d(\iota(\beta)) = \beta + \beta'$ for all $\beta \in \mathbb{Q}(\sqrt{d})$.
   - (ii) If $d = -1$, then every Gaussian integer $\alpha$ lies in $\iota(\mathbb{Q})(\sqrt{-1})$, and $\operatorname{Nm}_{-1}(\alpha) = N(\alpha)$ for the norm $N$ of Gaussian integers.
7. (Multiplication matrix) For $\alpha = x + y\sqrt{d}$ with $x, y \in \mathbb{Q}$, let $A$ be the $2 \times 2$ matrix with real entries
   $$
   A = \begin{pmatrix} x & dy \\ y & x \end{pmatrix}.
   $$
   Then $\det A = \operatorname{Nm}_d(\alpha)$ and $\operatorname{tr} A = \operatorname{Tr}_d(\alpha)$. Moreover, for rational $u$, $v$, if $\alpha(u + v\sqrt{d}) = s + t\sqrt{d}$, then $A(u, v) = (s, t)$; that is, $A$ sends the coordinates $(u, v)$ of $\beta$ to the coordinates of $\alpha\beta$.
:::

## 직관

노름과 대각합은 $\alpha$와 그 짝 $\sigma_d(\alpha)$를 곱하고 더해서 유리수로 내려오는 방법입니다. 가게에서 두 물건을 함께 계산하면 낱개의 값에는 끝전이 있어도 합계는 끝전 없이 떨어질 수 있는 것처럼, $\alpha$와 $\sigma_d(\alpha)$의 곱과 합에서는 $\sqrt{d}$가 서로 지워집니다. 비유가 맞아떨어지는 곳은 (1)의 "$\sigma_d$로 고정되므로 $\iota(\mathbb{Q})$의 원소"입니다.

노름이 곱셈적인 것은 켤레가 곱을 지키기 때문이고, $\alpha^{-1} = \operatorname{Nm}_d(\alpha)^{-1}\sigma_d(\alpha)$는 학교에서 배운 "분모의 유리화"입니다. (4)는 $\alpha$와 $\sigma_d(\alpha)$가 유리수 계수 이차식 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$의 두 근이라는 근과 계수의 관계입니다.

$d < 0$이면 노름은 원점에서의 거리의 제곱이므로 늘 $0$ 이상이지만, $d > 0$이면 $x^2 - dy^2$은 음수일 수 있습니다. (7)은 노름과 대각합을 "$\alpha$를 곱하는 일"의 행렬식과 대각합으로 보는 다른 길입니다. Stein 은 노름과 대각합을 이 꼴로 정의하고, Napkin 은 켤레의 곱과 합으로 정의한 뒤 이 꼴과 같다는 것을 정리로 적습니다.

## 증명

:::idea
$\sigma_d$가 곱과 합을 지키는 자기동형이고 $\iota(\mathbb{Q})$가 정확히 그 고정점이라는 것에서 모든 것이 나온다. 등식은 $\iota$로 옮긴 뒤 $\iota$가 단사라는 것으로 유리수의 등식으로 되돌린다.
:::

:::hint
$\sigma_d(\alpha\,\sigma_d(\alpha)) = \sigma_d(\alpha)\,\alpha$이다.
:::

:::hint
$\iota(\operatorname{Nm}_d(\alpha\beta)) = \alpha\beta\,\sigma_d(\alpha)\sigma_d(\beta)$를 두 인수로 묶어 본다.
:::

:::proof
**쓰는 사실.** $E = \iota(\mathbb{Q})(\sqrt{d})$로 쓰자(이 증명 안에서만 쓰는 이름). [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1)에 의해 $\sigma_d$는 $E$의 자기동형이고 $\sigma_d \circ \sigma_d$는 항등함수이며, $\sigma_d(\gamma) = \gamma$인 것은 정확히 $\gamma \in \iota(\mathbb{Q})$일 때이고, $\sigma_d$는 $\iota(\mathbb{Q})$의 원소를 고정한다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota_{\mathbb{Q}}$는 환 동형사상이므로, 유리수 $a$, $b$에 대하여 $\iota(a) = \iota(b)$이면 $a = b$이고 $\iota(a + b) = \iota(a) + \iota(b)$, $\iota(ab) = \iota(a)\iota(b)$이다. 유리수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다. 정의에 의해 $\iota(\operatorname{Nm}_d(\alpha)) = \alpha\,\sigma_d(\alpha)$이고 $\iota(\operatorname{Tr}_d(\alpha)) = \alpha + \sigma_d(\alpha)$이다.

**(1)** $\sigma_d$가 곱과 합을 지키고 $\sigma_d(\sigma_d(\alpha)) = \alpha$이므로 $\sigma_d(\alpha\,\sigma_d(\alpha)) = \sigma_d(\alpha)\,\alpha = \alpha\,\sigma_d(\alpha)$이고 $\sigma_d(\alpha + \sigma_d(\alpha)) = \sigma_d(\alpha) + \alpha$이다. 따라서 둘 다 $\iota(\mathbb{Q})$의 원소이다. $\alpha = x + y\sqrt{d}$이면 $\sigma_d(\alpha) = x + (-y)\sqrt{d}$이고, [[quadratic-field|이차 수체]]의 (2)의 식으로
$$
\begin{aligned}
\alpha\,\sigma_d(\alpha) &= (x^2 + dy(-y)) \\
&\quad + (x(-y) + yx)\sqrt{d} \\
&= \iota(x^2 - dy^2), \\
\alpha + \sigma_d(\alpha) &= (x + x) + (y - y)\sqrt{d} \\
&= \iota(2x)
\end{aligned}
$$
이다. 따라서 $\operatorname{Nm}_d(\alpha) = x^2 - dy^2$이고 $\operatorname{Tr}_d(\alpha) = 2x$이다.

**(2)** (i) $\sigma_d$가 곱을 지키고 $\mathbb{C}$가 가환이므로
$$
\begin{aligned}
\iota(\operatorname{Nm}_d(\alpha\beta)) &= \alpha\beta\,\sigma_d(\alpha)\sigma_d(\beta) \\
&= \iota(\operatorname{Nm}_d(\alpha))\,\iota(\operatorname{Nm}_d(\beta)) \\
&= \iota(\operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\beta))
\end{aligned}
$$
이고, $\iota$가 단사이므로 $\operatorname{Nm}_d(\alpha\beta) = \operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\beta)$이다. $1\,\sigma_d(1) = 1 = \iota(1)$이므로 $\operatorname{Nm}_d(1) = 1$이다. $\sigma_d(\alpha)\,\sigma_d(\sigma_d(\alpha)) = \sigma_d(\alpha)\,\alpha$이므로 $\operatorname{Nm}_d(\sigma_d(\alpha)) = \operatorname{Nm}_d(\alpha)$이다. $\sigma_d(\iota(q)) = \iota(q)$이므로 $\iota(q)\,\sigma_d(\iota(q)) = \iota(q)\iota(q) = \iota(q^2)$이고 $\operatorname{Nm}_d(\iota(q)) = q^2$이다. 곱셈성에 의해 $\operatorname{Nm}_d(\iota(q)\alpha) = q^2\operatorname{Nm}_d(\alpha)$이다.

(ii) $\alpha = 0$이면 $\alpha\,\sigma_d(\alpha) = 0 = \iota(0)$이므로 $\operatorname{Nm}_d(\alpha) = 0$이다. $\alpha \ne 0$이면 켤레의 (1)의 (ii)에 의해 $\sigma_d(\alpha) \ne 0$이고, [[field|가역원과 체]]의 (3)에 의해 체 $\mathbb{C}$는 정역이므로 $\alpha\,\sigma_d(\alpha) \ne 0$이다. $\iota(0) = 0$이므로 $\operatorname{Nm}_d(\alpha) \ne 0$이다.

(iii) $\alpha \ne 0$이면 (ii)에 의해 $n = \operatorname{Nm}_d(\alpha) \ne 0$이고 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$, $\iota(n^{-1}) = \iota(n)^{-1}$이다. 따라서
$$
\begin{aligned}
\alpha \cdot \iota(n)^{-1}\sigma_d(\alpha) &= \iota(n)^{-1}\,\alpha\,\sigma_d(\alpha) \\
&= \iota(n)^{-1}\iota(n) = 1
\end{aligned}
$$
이고, 체에서 역원은 하나뿐이므로 $\alpha^{-1} = \iota(n^{-1})\sigma_d(\alpha)$이다. 이것이 읽는 약속에 따른 $\operatorname{Nm}_d(\alpha)^{-1}\sigma_d(\alpha)$이다. (i)에 의해 $\operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\alpha^{-1}) = \operatorname{Nm}_d(1) = 1$이므로 $\operatorname{Nm}_d(\alpha^{-1}) = \operatorname{Nm}_d(\alpha)^{-1}$이다.

(iv) $n$에 대한 귀납법으로 보인다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $\alpha^0 = 1$, $\alpha^{n+1} = \alpha^n\alpha$이고, [[power-of-a-real-number|실수의 거듭제곱]]에 의해 유리수 $m$에서 $m^0 = 1$, $m^{n+1} = m^n m$이다. $n = 0$이면 $\operatorname{Nm}_d(\alpha^0) = \operatorname{Nm}_d(1) = 1 = \operatorname{Nm}_d(\alpha)^0$이다. $n$에서 성립하면 (i)에 의해 $\operatorname{Nm}_d(\alpha^{n+1}) = \operatorname{Nm}_d(\alpha^n)\operatorname{Nm}_d(\alpha) = \operatorname{Nm}_d(\alpha)^n\operatorname{Nm}_d(\alpha) = \operatorname{Nm}_d(\alpha)^{n+1}$이다.

**(3)** $\sigma_d$가 합을 지키므로 $\iota(\operatorname{Tr}_d(\alpha + \beta)) = (\alpha + \sigma_d(\alpha)) + (\beta + \sigma_d(\beta)) = \iota(\operatorname{Tr}_d(\alpha) + \operatorname{Tr}_d(\beta))$이다. $\sigma_d(\iota(q)\alpha) = \iota(q)\sigma_d(\alpha)$이므로 $\iota(\operatorname{Tr}_d(\iota(q)\alpha)) = \iota(q)(\alpha + \sigma_d(\alpha)) = \iota(q\operatorname{Tr}_d(\alpha))$이다. $\alpha = 1$에 쓰면 (1)의 $\operatorname{Tr}_d(1) = 2$와 함께 $\operatorname{Tr}_d(\iota(q)) = 2q$이다. $\sigma_d(\alpha) + \sigma_d(\sigma_d(\alpha)) = \sigma_d(\alpha) + \alpha$이므로 $\operatorname{Tr}_d(\sigma_d(\alpha)) = \operatorname{Tr}_d(\alpha)$이다. (1)에 의해 $\operatorname{Tr}_d(\sqrt{d}) = 2 \cdot 0 = 0$이다. 마지막으로 $\operatorname{Tr}_d(\alpha) = 0$인 것은 $\iota$가 단사이고 $\iota(0) = 0$이므로 정확히 $\alpha + \sigma_d(\alpha) = 0$, 곧 $\sigma_d(\alpha) = -\alpha$일 때이다.

**(4)** 복소수 $z$에서 $\mathbb{C}$의 계산 법칙으로
$$
\begin{aligned}
&(z - \alpha)(z - \sigma_d(\alpha)) \\
&\quad = z^2 - (\alpha + \sigma_d(\alpha))z + \alpha\,\sigma_d(\alpha) \\
&\quad = z^2 - \iota(\operatorname{Tr}_d(\alpha))z + \iota(\operatorname{Nm}_d(\alpha))
\end{aligned}
$$
이다. 다항식에서도 [[polynomial-ring|다항식환]]의 계산 법칙으로 $\mathbb{C}[X]$에서 $(X - \alpha)(X - \sigma_d(\alpha)) = X^2 - (\alpha + \sigma_d(\alpha))X + \alpha\,\sigma_d(\alpha)$이고, ℂ 안의 분해체의 (2)의 (i)에 의해 $h^{\iota} = X^2 - \iota(\operatorname{Tr}_d(\alpha))X + \iota(\operatorname{Nm}_d(\alpha))$이므로 둘은 같다. [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $h^{\iota}(\alpha) = (\alpha - \alpha)(\alpha - \sigma_d(\alpha)) = 0$이고 $h^{\iota}(\sigma_d(\alpha)) = (\sigma_d(\alpha) - \alpha) \cdot 0 = 0$이다. $h^{\iota}(\alpha) = 0$을 옮기면 $\alpha^2 = \operatorname{Tr}_d(\alpha)\alpha - \operatorname{Nm}_d(\alpha)$이다.

**(5)** $d < 0$이면 켤레의 (4)의 (i)에 의해 $\sigma_d(\alpha) = \overline{\alpha}$이다. [[complex-conjugate|켤레복소수]]의 (5)에 의해 $\alpha\overline{\alpha} = \iota((\operatorname{Re}\alpha)^2 + (\operatorname{Im}\alpha)^2)$이고, 켤레복소수의 (3)에 의해 $\alpha + \overline{\alpha} = \iota(2\operatorname{Re}\alpha)$이다. $\iota$가 단사이므로 $\operatorname{Nm}_d(\alpha) = (\operatorname{Re}\alpha)^2 + (\operatorname{Im}\alpha)^2$이고 $\operatorname{Tr}_d(\alpha) = 2\operatorname{Re}\alpha$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)에 의해 두 제곱은 $0$ 이상이므로 [[real-order-axioms|실수의 순서 공리]]에 의해 그 합도 $0$ 이상이다. $\alpha \ne 0$이면 (2)의 (ii)에 의해 $\operatorname{Nm}_d(\alpha) \ne 0$이므로 $\operatorname{Nm}_d(\alpha) > 0$이다.

**(6)** (i) $d > 0$이고 $\beta \in \mathbb{Q}(\sqrt{d})$라 하자. 켤레의 (4)의 (ii)에 의해 $\sigma_d(\iota(\beta)) = \iota(\beta')$이므로 $\iota(\beta)\,\sigma_d(\iota(\beta)) = \iota(\beta\beta') = \iota(N_d(\beta))$이고, [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (3)의 (i)에 의해 $N_d(\beta)$는 유리수이다. 따라서 $\operatorname{Nm}_d(\iota(\beta)) = N_d(\beta)$이다. 같은 항목의 (2)의 (ii)에 의해 $\beta + \beta'$은 유리수 $2x$이고 $\iota(\beta) + \sigma_d(\iota(\beta)) = \iota(\beta + \beta')$이므로 $\operatorname{Tr}_d(\iota(\beta)) = \beta + \beta'$이다.

(ii) [[gaussian-integers|가우스 정수]]의 (3)에 의해 가우스 정수 $\alpha$는 정수 $a$, $b$로 $\alpha = a + bi$이고, [[norm-of-gaussian-integer|가우스 정수의 노름]]의 정의에 의해 $N(\alpha) = a^2 + b^2$이다. 정수는 유리수이고 이차 수체의 (5)에 의해 $i = \sqrt{-1}$이므로 $\alpha = a + b\sqrt{-1} \in \iota(\mathbb{Q})(\sqrt{-1})$이다. (1)에 의해 $\operatorname{Nm}_{-1}(\alpha) = a^2 - (-1)b^2 = a^2 + b^2 = N(\alpha)$이다.

**(7)** [[determinant|행렬식]]의 (4)에 의해 $\det A = x \cdot x - y \cdot dy = x^2 - dy^2$이고, [[trace|대각합]]의 정의에 의해 $\operatorname{tr} A = x + x = 2x$이다. (1)과 비교하면 둘째 문장까지 성립한다. 이차 수체의 (2)의 곱셈 식에 의해 $\alpha(u + v\sqrt{d}) = (xu + dyv) + (xv + yu)\sqrt{d}$이고 꼴이 하나뿐이므로 $s = xu + dyv$, $t = yu + xv$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)의 행 규칙에 의해 $A(u, v)$의 첫째 값은 $xu + dy \cdot v$, 둘째 값은 $yu + xv$이므로 $A(u, v) = (s, t)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 곱셈성]
$\alpha = 2 + \sqrt{-5}$, $\beta = 1 - \sqrt{-5}$이면 (1)에 의해
$$
\begin{aligned}
\operatorname{Nm}_{-5}(\alpha) &= 4 + 5 = 9, \\
\operatorname{Nm}_{-5}(\beta) &= 1 + 5 = 6
\end{aligned}
$$
입니다. 곱셈 식으로 $\alpha\beta = (2 + 5) + (-2 + 1)\sqrt{-5} = 7 - \sqrt{-5}$이고 $\operatorname{Nm}_{-5}(\alpha\beta) = 49 + 5 = 54 = 9 \cdot 6$입니다. 대각합은 $\operatorname{Tr}_{-5}(\alpha) = 4$, $\operatorname{Tr}_{-5}(\beta) = 2$, $\operatorname{Tr}_{-5}(\alpha\beta) = 14$입니다.
:::

:::example[d = 7 에서 노름과 역수]
$\alpha = 3 + \sqrt{7}$이면 $\operatorname{Nm}_7(\alpha) = 9 - 7 = 2$, $\operatorname{Tr}_7(\alpha) = 6$이고, (2)의 (iii)에 의해
$$
\alpha^{-1} = \frac{1}{2}(3 - \sqrt{7}) = \frac{3}{2} - \frac{1}{2}\sqrt{7}
$$
입니다. (4)에 의해 $\alpha^2 = 6\alpha - 2$이고, 곱셈 식으로 직접 셈한 $\alpha^2 = 16 + 6\sqrt{7}$과 $6\alpha - 2 = 16 + 6\sqrt{7}$이 같습니다.
:::

:::counterexample[노름은 유리수 자신이 아니다]
$q$가 유리수이면 $\operatorname{Nm}_d(\iota(q)) = q^2$이지 $q$가 아닙니다. 예컨대 $\operatorname{Nm}_{-1}(\iota(3)) = 9$입니다. 이차 수체 안에서 $\iota(3)$의 켤레는 자기 자신이므로 곱 $\iota(3)\sigma_{-1}(\iota(3))$에 $3$이 두 번 들어갑니다.
:::

:::counterexample[대각합은 곱을 지키지 않는다]
$\operatorname{Tr}_d(\sqrt{d}) = 0$이지만 $\operatorname{Tr}_d(\sqrt{d}\sqrt{d}) = \operatorname{Tr}_d(\iota(d)) = 2d \ne 0$입니다. 그래서 $\operatorname{Tr}_d(\alpha\beta) = \operatorname{Tr}_d(\alpha)\operatorname{Tr}_d(\beta)$는 일반적으로 성립하지 않습니다. 노름도 합을 지키지 않습니다. $\operatorname{Nm}_d(1 + 1) = 4$이지만 $\operatorname{Nm}_d(1) + \operatorname{Nm}_d(1) = 2$입니다.
:::

## 확인 질문

:::check[$\operatorname{Nm}_{-1}(3 + 4i)$와 $\operatorname{Tr}_{-1}(3 + 4i)$는?]
$3 + 4i = 3 + 4\sqrt{-1}$이므로 노름은 $9 + 16 = 25$, 대각합은 $6$입니다. (6)의 (ii)대로 가우스 정수의 노름 $N(3 + 4i) = 25$와 같습니다.
:::

:::check[$\operatorname{Nm}_d(\alpha) = 1$이면 $\alpha^{-1}$은?]
(2)의 (iii)에 의해 $\alpha^{-1} = \sigma_d(\alpha)$입니다. 예컨대 $\operatorname{Nm}_2(3 - 2\sqrt{2}) = 9 - 8 = 1$이므로 $(3 - 2\sqrt{2})^{-1} = 3 + 2\sqrt{2}$입니다.
:::
