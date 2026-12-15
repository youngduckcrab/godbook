---
title: 대수적 정수의 합과 곱
title_en: Sums and Products of Algebraic Integers
aliases: [대수적 정수의 환, ring of algebraic integers, algebraic integers form a ring, 대수적 정수는 환을 이룬다]
kind: theorem
field: number-theory
msc: ["11R04"]
level: undergrad
summary: 두 대수적 정수의 합, 차, 곱은 대수적 정수이다. 따라서 대수적 정수 전체의 집합은 1 을 포함하는 ℂ 의 부분환이고, 대수적 정수의 유한 합과 유한 곱, 거듭제곱, 정수를 옮긴 수와의 곱도 대수적 정수이다.
requires: [prime-number, well-ordering-principle, division-theorem, mathematical-induction, ring, ring-basic-properties, subring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, degree-of-a-polynomial, evaluation-homomorphism, complex-field, roots-of-unity, matrix-over-a-ring, matrix-product-over-a-ring, algebraic-integer]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.3 Algebraic numbers and algebraic integers, Proposition 4.12, p.50"
    checked: original
    note: "Proposition 4.12 는 (i) 대수적 정수 전체 A 가 환이고 (ii) 대수적 수 전체가 체, 곧 ℚ 의 대수적 폐포라고 진술한다. 이 항목은 (i)만 다루고 (ii)는 싣지 않는다. 출처는 Definition 4.10(정수 성분 행렬의 고윳값)을 쓰고, α 가 A 의, β 가 B 의 고윳값이면 α ± β 가 A ⊗ Id_m ± Id_n ⊗ B 의, αβ 가 A ⊗ B 의 고윳값이며 고유벡터가 둘 다 v ⊗ w 라는 것으로 증명한다. 이 사이트에는 행렬의 텐서곱이 없으므로, 이 항목은 텐서곱 v ⊗ w 의 성분에 해당하는 수 α^t β^s (0 ≤ t < m, 0 ≤ s < n) 를 한 줄로 늘어놓은 열 w 를 두고, 대수적 정수 항목의 (4)의 정수 계수 일차결합 판정으로 증명한다. 출처의 증명은 'Let α be an eigenvalue of A ∈ Mat_n(C)' 로 적어 행렬의 성분이 정수(또는 유리수)라는 가정을 적지 않는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.4 Frobenius divisibility, Theorem 4.16 의 증명, p.52"
    checked: original
    note: "출처는 Σ_i λ_i χ_V(g_{C_i}) 가 대수적 정수인 근거로 λ_i 와 χ_V(g_{C_i}) 가 대수적 정수라는 것과 '(iii) A is a ring (Proposition 4.12)' 를 든다. 유한 개의 곱과 합에 그 사실을 쓰는 단계가 이 항목의 (3)이다. 같은 증명의 (ii)의 χ_V(g_{C_i}) 는 1 의 거듭제곱근의 합이고, 예시 '1 의 거듭제곱근들의 합' 과 같은 꼴의 수이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "15장 Central Characters, Lemma 15.6 의 증명, p.71"
    checked: original
    note: "출처는 Lemma 15.6 의 증명에서 'As a sum of algebraic integers is again an algebraic integer' 라고 증명 없이 쓴다. 이 항목의 (1)과 (3)이 그 사실이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, Lemma 16.2 의 증명, p.73–74"
    checked: original
    note: "출처는 lλ_{ij} = α − mχ_i(g_j) 에서 α 가 대수적 정수라고 하고, 대수적 정수 σ(α) 들의 곱 N(α) 가 대수적 정수라고 적는다. 앞의 것은 (1)과 (3)의 정수배, 뒤의 것은 (3)의 유한 곱이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
대수적 정수, 함수 $\iota : \mathbb{Z} \to \mathbb{C}$, 정수 계수 일차결합은 [[algebraic-integer|대수적 정수]]의 것이고, 부분환은 [[subring|부분환]], 합의 기호 $\sum$는 [[finite-sums-in-a-ring|환의 유한 합]], 열의 곱과 거듭제곱 $a^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 체 $\mathbb{C}$는 [[complex-field|복소수체]]의 것이다.

1. (합, 곱, 부호) $\alpha$, $\beta$가 대수적 정수이면 $\alpha + \beta$, $\alpha\beta$, $-\alpha$, $\alpha - \beta$는 대수적 정수이다.
2. (부분환) 대수적 정수 전체의 집합은 $\mathbb{C}$의 부분환이고, $1$과 모든 정수 $m$의 $\iota(m)$을 포함한다.
3. (유한 합과 유한 곱) $s$가 $0$ 이상인 정수이고 $\alpha_1, \dots, \alpha_s$가 모두 대수적 정수인 복소수의 열이면 $\sum_{j=1}^{s} \alpha_j$와 $\alpha_1 \alpha_2 \cdots \alpha_s$는 대수적 정수이다($s = 0$이면 각각 빈 합 $0$과 빈 곱 $1$). 대수적 정수 $\alpha$와 $0$ 이상인 정수 $k$, 정수 $c$에 대하여 $\alpha^k$와 $\iota(c)\,\alpha$는 대수적 정수이다.
:::

:::english
Algebraic integers, the function $\iota : \mathbb{Z} \to \mathbb{C}$ and integer linear combinations are as in the entry on algebraic integers; subrings, finite sums, finite products and powers are as in the cited entries.

1. (Sums, products, signs) If $\alpha$ and $\beta$ are algebraic integers, then $\alpha + \beta$, $\alpha\beta$, $-\alpha$ and $\alpha - \beta$ are algebraic integers.
2. (Subring) The set of all algebraic integers is a subring of $\mathbb{C}$ containing $1$ and $\iota(m)$ for every integer $m$.
3. (Finite sums and products) If $s$ is a nonnegative integer and $\alpha_1, \dots, \alpha_s$ is a sequence of complex numbers that are all algebraic integers, then $\sum_{j=1}^{s} \alpha_j$ and $\alpha_1 \alpha_2 \cdots \alpha_s$ are algebraic integers (for $s = 0$ these are the empty sum $0$ and the empty product $1$). For an algebraic integer $\alpha$, a nonnegative integer $k$ and an integer $c$, the numbers $\alpha^k$ and $\iota(c)\,\alpha$ are algebraic integers.
:::

## 직관

$\alpha = \iota(\sqrt{2})$와 $\beta = i$는 각각 $X^2 - 2$, $X^2 + 1$의 근이지만, 합 $\alpha + \beta$가 어떤 모닉 정수 계수 다항식의 근인지는 바로 보이지 않습니다. 다항식을 찾는 대신 [[algebraic-integer|대수적 정수]]의 (4)의 판정을 씁니다. $\alpha$와 $\beta$를 곱해도 빠져나가지 않는 유한 개의 수를 찾으면 됩니다.

그런 수로 $\alpha^t\beta^s$($0 \le t < m$, $0 \le s < n$)를 모두 늘어놓습니다. $\alpha$를 곱하면 지수 $t$가 하나 올라가고, $t$가 $m$에 닿으면 $\alpha$의 모닉 다항식으로 $\alpha^m$을 낮은 거듭제곱의 정수배의 합으로 바꿀 수 있습니다. $\beta$도 같습니다. 그래서 $\alpha$, $\beta$를 곱한 것은 이 수들의 정수 계수 일차결합으로 남고, $\alpha + \beta$와 $\alpha\beta$를 곱한 것도 그렇습니다. 출처는 이것을 행렬의 텐서곱으로 말합니다. 늘어놓은 수 $\alpha^t\beta^s$는 두 열 $(1, \alpha, \dots, \alpha^{m-1})$과 $(1, \beta, \dots, \beta^{n-1})$의 항을 하나씩 골라 곱한 것 전부이고, 이 두 열은 대수적 정수의 (2)의 (ii)에서 동반행렬의 고유벡터였습니다.

## 증명

:::idea
$\alpha$가 차수 $m$, $\beta$가 차수 $n$인 모닉 다항식의 근이면, $mn$개의 수 $\alpha^t\beta^s$에 $\alpha$나 $\beta$를 곱한 것은 다시 이 수들의 정수 계수 일차결합입니다. 그러면 $\alpha + \beta$와 $\alpha\beta$를 곱한 것도 그렇습니다.
:::

:::hint
$\{1, \dots, mn\}$의 번호 $k$를 $k - 1 = tn + s$($0 \le s < n$)로 나누면 쌍 $(t, s)$가 하나씩 정해집니다. $k$번째 항을 $\alpha^t\beta^s$로 둡니다.
:::

:::hint
$t = m - 1$일 때 $\alpha \cdot \alpha^t\beta^s = \alpha^m\beta^s$에는 [[algebraic-integer|대수적 정수]]의 (2)의 (i)을 씁니다.
:::

:::proof
**(1)** $\alpha$, $\beta$가 대수적 정수이므로 $f^{\iota}(\alpha) = 0$, $g^{\iota}(\beta) = 0$인 모닉 $f, g \in \mathbb{Z}[X]$가 있다. $m = \deg f$, $n = \deg g$로 두고 $a_t = \operatorname{coef}_t(f)$, $b_s = \operatorname{coef}_s(g)$라 하자. [[algebraic-integer|대수적 정수]]의 (2)의 (i)에 의해 $m \ge 1$, $n \ge 1$이고
$$
\begin{aligned}
\alpha^m &= -\sum_{t=0}^{m-1} \iota(a_t)\,\alpha^t, \\
\beta^n &= -\sum_{s=0}^{n-1} \iota(b_s)\,\beta^s
\end{aligned}
$$
이다.

*번호 붙이기.* $N = mn$으로 두자. $N$은 자연수이다. $k \in \{1, \dots, N\}$이면 [[division-theorem|나눗셈 정리]]를 정수 $k - 1$과 양의 정수 $n$에 써서 $k - 1 = q n + r$, $0 \le r < n$인 정수의 쌍 $(q, r)$이 하나뿐임을 안다. 이 $q$, $r$을 $q_k$, $r_k$로 쓴다. 정수의 부등식 (Z3)([[prime-number|소수]])와 (Z7)([[well-ordering-principle|정렬 원리]])에 의해, $q_k \le -1$이면 $k - 1 = q_k n + r_k \le -n + r_k < 0$이 되어 $k \ge 1$에 어긋나고, $q_k \ge m$이면 $k - 1 \ge mn + r_k \ge N$이 되어 $k \le N$에 어긋난다. 따라서 $0 \le q_k \le m - 1$이다. 거꾸로 $0 \le t \le m - 1$, $0 \le s \le n - 1$인 정수 $t$, $s$에 대하여 $k_{t,s} = tn + s + 1$로 두면 $1 \le k_{t,s} \le (m - 1)n + (n - 1) + 1 = N$이고, 나눗셈 정리의 유일성에 의해 $q_{k_{t,s}} = t$, $r_{k_{t,s}} = s$이다.

$w \in \mathbb{C}^N$을 $k$번째 항이 $w_k = \alpha^{q_k}\beta^{r_k}$인 열로 두자. 그러면 위의 $t$, $s$에서 $w_{k_{t,s}} = \alpha^t\beta^s$이다. $k_{0,0} = 1$이므로 $w_1 = \alpha^0\beta^0 = 1 \ne 0$이고, 따라서 $w \ne 0$이다. 아래에서 "정수 계수 일차결합"은 $w_1, \dots, w_N$의 것이다.

*$\alpha$를 곱한 것.* $k \in \{1, \dots, N\}$이고 $t = q_k$, $s = r_k$라 하자. $t \le m - 2$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)과 $\mathbb{C}$의 곱셈의 결합·교환법칙에 의해 $\alpha\,w_k = \alpha^{t+1}\beta^s = w_{k_{t+1,s}}$이고, 대수적 정수의 (4)의 (i)에 의해 이것은 정수 계수 일차결합이다. $t = m - 1$이면 같은 이유와 위의 $\alpha^m$의 식, [[finite-sums-in-a-ring|환의 유한 합]]의 (9)(분배)와 (6)의 (ii)에 의해
$$
\begin{aligned}
\alpha\,w_k = \alpha^m\beta^s &= -\sum_{t'=0}^{m-1} \iota(a_{t'})\,\alpha^{t'}\beta^s \\
&= \sum_{t'=0}^{m-1} \iota(-a_{t'})\, w_{k_{t',s}}
\end{aligned}
$$
이다. 여기서 $-\iota(a_{t'}) = \iota(-a_{t'})$([[complex-field|복소수체]]의 (2)의 (i))를 썼다. 각 항 $\iota(-a_{t'})\,w_{k_{t',s}}$는 대수적 정수의 (4)의 (i)에 의해 정수 계수 일차결합이고, 같은 곳에 의해 그 합도 정수 계수 일차결합이다. 따라서 모든 $k$에서 $\alpha\,w_k$는 정수 계수 일차결합이다.

*$\beta$를 곱한 것.* $k$와 $t = q_k$, $s = r_k$를 같게 두자. $s \le n - 2$이면 $\beta\,w_k = \alpha^t\beta^{s+1} = w_{k_{t,s+1}}$이다. $s = n - 1$이면 위의 $\beta^n$의 식으로
$$
\begin{aligned}
\beta\,w_k = \alpha^t\beta^n &= -\sum_{s'=0}^{n-1} \iota(b_{s'})\,\alpha^t\beta^{s'} \\
&= \sum_{s'=0}^{n-1} \iota(-b_{s'})\, w_{k_{t,s'}}
\end{aligned}
$$
이다. 앞 단락과 같은 이유로 모든 $k$에서 $\beta\,w_k$는 정수 계수 일차결합이다.

*결론.* 대수적 정수의 (4)의 (i)의 마지막 문장을 $y = \alpha$와 $y = \beta$에 쓰면, 모든 정수 계수 일차결합 $x$에서 $\alpha x$와 $\beta x$도 정수 계수 일차결합이다. 이제 $k \in \{1, \dots, N\}$에 대하여

- $(\alpha + \beta)\,w_k = \alpha\,w_k + \beta\,w_k$는 두 정수 계수 일차결합의 합이다.
- $(\alpha\beta)\,w_k = \alpha\,(\beta\,w_k)$이고 $\beta\,w_k$가 정수 계수 일차결합이므로 이것도 그렇다.
- $(-\alpha)\,w_k = -(\alpha\,w_k)$([[ring-basic-properties|환의 기본 성질]]의 (2))이다.

이므로, 대수적 정수의 (4)의 (i)에 의해 셋 모두 정수 계수 일차결합이다. $w \ne 0$이므로 대수적 정수의 (4)의 (ii)에 의해 $\alpha + \beta$, $\alpha\beta$, $-\alpha$는 대수적 정수이다. $-\beta$도 대수적 정수이므로(같은 논법을 $\beta$에 쓴다) $\alpha - \beta = \alpha + (-\beta)$도 대수적 정수이다.

**(2)** 대수적 정수 전체의 집합을 $S$라 하자. 대수적 정수의 (5)의 (i)에 의해 $0 = \iota(0) \in S$, $1 = \iota(1) \in S$이고 모든 정수 $m$에서 $\iota(m) \in S$이다. 특히 $S \ne \emptyset$이다. (1)에 의해 $a, b \in S$이면 $a - b \in S$이고 $ab \in S$이다. 부분환의 (2)(판정법)에 의해 $S$는 $\mathbb{C}$의 부분환이다.

**(3)** 합은 $s$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $s = 0$이면 빈 합 $0$은 (2)에 의해 대수적 정수이다. 길이 $s$인 모든 열에서 성립한다고 하면, 길이 $s + 1$인 열에 대하여 환의 유한 합의 (2)에 의해 $\sum_{j=1}^{s+1} \alpha_j = \sum_{j=1}^{s} \alpha_j + \alpha_{s+1}$이고, 귀납 가정과 (1)에 의해 대수적 정수이다. 곱도 같다. 빈 곱 $1$은 대수적 정수이고, 가환환의 유한 곱의 (2)에 의해 $\alpha_1 \cdots \alpha_{s+1} = (\alpha_1 \cdots \alpha_s)\,\alpha_{s+1}$이므로 귀납 가정과 (1)에 의해 대수적 정수이다. $\alpha^k$는 모든 항이 $\alpha$인 길이 $k$인 열의 곱이므로 대수적 정수이다. $\iota(c)$는 대수적 정수의 (5)의 (i)에 의해 대수적 정수이므로 (1)에 의해 $\iota(c)\,\alpha$도 그렇다.
:::

## 예시와 반례

:::example[√2 와 i 의 합을 곱해도 닫혀 있는 네 수]
$\alpha = \iota(\sqrt{2})$는 $f = X^2 - 2$의, $\beta = i$는 $g = X^2 + 1$의 근입니다($m = n = 2$). 증명의 번호 붙이기에서 $k_{t,s} = 2t + s + 1$이므로
$$
w = (1,\ i,\ \iota(\sqrt{2}),\ \iota(\sqrt{2})\,i)
$$
입니다. $z = \alpha + \beta$를 곱하면
$$
\begin{aligned}
z\,w_1 &= \iota(\sqrt{2}) + i = w_3 + w_2, \\
z\,w_2 &= \iota(\sqrt{2})\,i - 1 = w_4 - w_1, \\
z\,w_3 &= 2 + \iota(\sqrt{2})\,i = 2w_1 + w_4, \\
z\,w_4 &= 2i - \iota(\sqrt{2}) = 2w_2 - w_3
\end{aligned}
$$
입니다. $\iota(\sqrt{2})\iota(\sqrt{2}) = \iota(2) = 2$와 [[complex-field|복소수체]]의 (5)의 $ii = -1$을 썼습니다. 이 계수를 행으로 모은 정수 행렬
$$
C = \begin{pmatrix} 0 & 1 & 1 & 0 \\ -1 & 0 & 0 & 1 \\ 2 & 0 & 0 & 1 \\ 0 & 2 & -1 & 0 \end{pmatrix}
$$
에 대하여 $\iota(C)w = zw$입니다. $z = \iota(\sqrt{2}) + i$이므로 직접 계산하면 $z^2 = 1 + 2\iota(\sqrt{2})\,i$, $z^4 = -7 + 4\iota(\sqrt{2})\,i$이므로 $z^4 - 2z^2 + 9 = 0$이고, $z$는 모닉 정수 계수 다항식 $X^4 - 2X^2 + 9$의 근입니다. $\det(XI_4 - C)$를 첫째 열 전개로 계산해도 이 다항식이 나옵니다.
:::

:::example[1 의 거듭제곱근들의 합]
$\omega_3$, $\omega_4 = i$, $\omega_5$는 [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 각각 $\mu_3$, $\mu_4$, $\mu_5$의 원소이므로 [[algebraic-integer|대수적 정수]]의 (5)의 (ii)에 의해 대수적 정수입니다. (1)과 (3)에 의해 $\omega_3 + \omega_4 + \omega_5$, $\omega_3\omega_5$, $\iota(7)\,\omega_5^3 - \omega_3$ 같은 수도 모두 대수적 정수입니다. 1 의 거듭제곱근 몇 개의 합으로 쓰이는 복소수는 이렇게 늘 대수적 정수입니다.
:::

## 확인 질문

:::check[길이가 0 인 열의 합과 곱은 대수적 정수인가?]
그렇습니다. 빈 합은 $0 = \iota(0)$, 빈 곱은 $1 = \iota(1)$이고, 둘 다 [[algebraic-integer|대수적 정수]]의 (5)의 (i)에 의해 대수적 정수입니다. (3)의 $s = 0$인 경우입니다.
:::

:::check[α³ = α + 1 인 복소수 α 에 대하여 α² − 4α 는 대수적 정수인가?]
그렇습니다. $\alpha$는 모닉 정수 계수 다항식 $X^3 - X - 1$의 근이므로 대수적 정수입니다. (3)에 의해 $\alpha^2$과 $\iota(4)\,\alpha$가 대수적 정수이고, (1)에 의해 그 차 $\alpha^2 - 4\alpha$도 대수적 정수입니다.
:::
