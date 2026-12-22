---
title: p진수체
title_en: The Field of p-adic Numbers
aliases: [p진수, ℚ_p, p-adic number, field of p-adic numbers]
kind: definition
field: number-theory
msc: ["11S99", "12J25"]
level: undergrad
summary: 맞물린 잉여류의 열의 환의 분수체를 p진수체라 한다. 0 이 아닌 p진수는 p 의 정수 제곱과 가역원의 곱으로 꼭 한 가지로 쓰이고, 그 지수로 p진 절댓값을 정한다. 이것은 비아르키메데스 절댓값이며, 절댓값이 1 이하인 p진수는 맞물린 열에서 온 것과 같다. 유리수체는 p진수체 안에 꼭 한 가지로 들어가고 두 곳의 p진 절댓값은 같다.
requires: [function, injective-surjective-bijective, prime-number, prime-power-divisors, congruence-modulo-n, real-power, field, ring, ring-homomorphism, integral-domain, finite-products-in-a-commutative-ring, characteristic-of-a-ring, field-of-fractions, rational-numbers-field, smallest-subfield-of-characteristic-zero, exponent-of-a-prime-in-a-rational-number, absolute-value-on-a-field, non-archimedean-absolute-value, p-adic-absolute-value, compatible-residue-sequences, units-and-powers-of-p-in-residue-sequences]
sources:
  - ref: caruso-p-adic-computations
    loc: "1.1.1절 Down-to-earth definition 의 마지막 부분 (p.4–5); 1.1.2절 Second definition: projective limits, Proposition 1.1 과 증명 (p.5–6); 1.1.3절 Valuation and norm (p.6–7)"
    checked: original
    note: "출처는 p진수를 소수점 아래 유한한 자리를 허락한 p진 전개로 먼저 정의하고, Proposition 1.1 의 (b)에서 그것이 p진 정수의 환의 분수체임을 보인다. 이 항목은 분수체를 정의로 삼는다. (b)의 증명에서 0 이 아닌 p진 정수를 p 의 거듭제곱과 가역원의 곱으로 쓰는 것이 (1)의 바탕이다. 1.1.3절은 지수를 0 이 아닌 자릿수의 가장 낮은 자리로 정하고 0 의 지수를 +∞ 로 두며, |x|_p 를 p 의 거듭제곱으로 정하고 곱의 등식과 강한 삼각부등식을 적는다. 이 항목은 0 의 지수를 두지 않는다. 절댓값이 1 이하인 것이 p진 정수이고 1 인 것이 그 가역원이라는 (4)의 내용은 1.1.3절의 마지막 문단(p.7)에 있다. p.6 은 강한 삼각부등식 (1’)에 |x| 와 |y| 가 다르면 등호가 성립한다는 것을 함께 적고, 거리의 값이 0 이거나 p 의 정수 제곱뿐이라고 적는다. 뒤의 것은 (3)의 (ii)와 겹친다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Constructing ℚ_p 소절의 정의 [Introducing ℚ_p], 명제 [ℚ_p looks like formal Laurent series], 주의 [Warning]과 [Warning on fraction field], tex/calculus/p-adic.tex:251–297; Analytic perspective 절, Definition 소절의 정의 [p-adic valuation and absolute value], 327–346; Ultrametric space 소절의 명제, 365–374"
    checked: original
    note: "출처의 ℚ_p 는 이 항목과 같이 맞물린 열의 환의 분수체이다. (1)의 (i)은 출처의 명제이고 증명은 앞의 명제에서 나온다고만 적혀 있다. 표수가 0 이라는 것은 주의 [Warning] 에 있다. 출처의 지수의 정의 가운데 둘째 것이 이 항목의 것과 같고, 출처는 0 의 지수를 +∞ 로 둔다. 강한 삼각부등식은 ℤ_p 의 두 원소에 대하여 증명 없이 적혀 있다. 같은 명제는 두 절댓값이 다르면 등호가 성립하지만 그때만 성립하는 것은 아니라고 적는다. 반례 '합의 절댓값'과 견줄 대목이다. 주의 [Warning on fraction field]는 분모로 필요한 것이 p 의 거듭제곱뿐이라고 적으며, (1)의 (i)과 같은 내용이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.1절 p-adic Numbers 의 첫 문단 (p.148); 14.2절 Completeness, Corollary 14.2.4 (p.148); 14.2.2절 The Field of p-adic Numbers (p.151)"
    checked: original
    note: "출처는 ℚ_p 를 p진 거리에 관한 ℚ 의 완비화로 정하고, 다른 길로 맞물린 원소들로 p진 정수의 환을 정하면 ℚ_p 가 그 분수체라고 적는다. 이 항목은 뒤의 길을 정의로 삼는다. Corollary 14.2.4 는 비아르키메데스 절댓값을 완비화로 넓혀도 값의 집합이 그대로라고 진술한다. ℚ 의 p진 절댓값에 쓰면 (3)의 (ii)와 같은 내용이다. p.151 은 10진 수의 환이 체가 아니라는 것을 역원이 없는 원소로 보이며, 반례 '10 으로는 체를 얻지 못한다'와 같은 대상이다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/PadicNumbers.lean:577 (CharZero), :851 (nonarchimedean), :861 (eq_padicNorm), :866 (norm_p), :877 (norm_p_zpow), :1066 (norm_eq_zpow_neg_valuation), :1253 (norm_le_pow_iff_norm_lt_pow_add_one), :1267 (norm_le_one_iff_val_nonneg)"
    checked: original
    note: "차례로 (5)의 (i), (2)의 (i), (5)의 (iii), (3)의 (i)과 (ii)에 해당하는 정리와 절댓값이 지수로 정해진다는 것, (3)의 (iii), (4)의 (i)에 해당하는 정리이다. 출처의 ℚ_p 는 유리수의 코시 수열의 동치류로 만든 것이고, 출처는 0 의 지수를 0 으로 둔다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. 맞물린 잉여류의 열의 환 $\mathsf{S}_p$와 성분 $z(n)$, 환 준동형 $\theta : \mathbb{Z} \to \mathsf{S}_p$는 [[compatible-residue-sequences|맞물린 잉여류의 열]]의 것이고, $\mathsf{S}_p$의 가역원 전체의 군은 $\mathsf{S}_p^{\times}$이다. $\mathsf{S}_p$는 [[units-and-powers-of-p-in-residue-sequences|맞물린 열의 가역원과 p 의 거듭제곱]]의 (4)에 의해 정역이다.

**p진수체.** $\mathsf{S}_p$의 [[field-of-fractions|분수체]]를
$$
\mathbb{Q}_p = \operatorname{Frac} \mathsf{S}_p
$$
로 쓰고 **$p$진수체**(field of $p$-adic numbers)라 한다. 그 원소를 **$p$진수**($p$-adic number)라 한다. 이 항목에서는 [[field-of-fractions|분수체]]의 (5)의 단사인 환 준동형 $\iota_{\mathsf{S}_p} : \mathsf{S}_p \to \mathbb{Q}_p$를 $\iota$로 줄여 쓴다. $\iota(1) = 1$이다.

$\mathbb{Q}_p$의 원소 $p \cdot 1 = \iota(\theta(p))$는 $0$이 아니다. 이 원소를 다시 $p$로 쓰고, 정수 $k$에 대하여 $p^k \in \mathbb{Q}_p$는 그 $k$제곱([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]])이다. 실수 $p^{-k}$는 [[real-power|양수의 실수 거듭제곱]]의 것이다.

다음이 성립한다. 아래에서 $x$, $y$는 $\mathbb{Q}_p$의 원소이고 $k$, $l$은 정수이다.

1. ($p$의 거듭제곱과 가역원)
   - (i) $x \ne 0$이면 $x = p^k\,\iota(u)$인 정수 $k$와 $u \in \mathsf{S}_p^{\times}$의 쌍 $(k, u)$가 정확히 하나 있다. 이 $k$를 **$p$진수 $x$에서 $p$의 지수**(exponent of $p$ in $x$)라 한다. $0$에서 $p$의 지수는 정의하지 않는다.
   - (ii) $x$, $y$가 $0$이 아니고 $p$의 지수가 $k$, $l$이면, $xy$와 $x^{-1}$에서 $p$의 지수는 $k + l$과 $-k$이다.

**p진 절댓값.** $x \ne 0$이고 $x$에서 $p$의 지수가 $k$이면 $|x|_p = p^{-k}$으로, 그리고 $|0|_p = 0$으로 정한다. 이 실수를 $p$진수 $x$의 **$p$진 절댓값**($p$-adic absolute value)이라 한다.

2. (절댓값)
   - (i) $|\cdot|_p$는 $\mathbb{Q}_p$ 위의 자명하지 않은 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]이다. 앞으로 $\mathbb{Q}_p$에는 이 절댓값이 정하는 거리 $|x - y|_p$와 그 거리위상을 준다.
   - (ii) $x \ne 0$이면 $x$에서 $p$의 지수가 $k$인 것은 정확히 $|x|_p = p^{-k}$일 때이다.
3. (값)
   - (i) $|p|_p = 1/p$이다.
   - (ii) 모든 정수 $k$에서 $|p^k|_p = p^{-k}$이고 $|p^k x|_p = p^{-k}|x|_p$이다. $0$이 아닌 $p$진수의 $p$진 절댓값 전체의 집합은 실수의 집합 $\{p^k : k \in \mathbb{Z}\}$이다.
   - (iii) $|x|_p < p^{-k}$인 것은 정확히 $|x|_p \le p^{-(k+1)}$일 때이다. 특히 $|x|_p < 1$인 것은 정확히 $|x|_p \le 1/p$일 때이다.
4. (맞물린 열의 자리)
   - (i) $\iota(\mathsf{S}_p) = \{x \in \mathbb{Q}_p : |x|_p \le 1\}$이고 $\iota(\mathsf{S}_p^{\times}) = \{x \in \mathbb{Q}_p : |x|_p = 1\}$이다.
   - (ii) $z, z' \in \mathsf{S}_p$이고 $n$이 자연수이면, $|\iota(z) - \iota(z')|_p \le p^{-n}$인 것은 정확히 $z(n) = z'(n)$일 때이다.
5. (유리수의 자리)
   - (i) $\operatorname{char} \mathbb{Q}_p = 0$이고, $j_p(1) = 1$인 환 준동형 $j_p : \mathbb{Q} \to \mathbb{Q}_p$가 정확히 하나 있다. $j_p$는 단사이다.
   - (ii) 정수 $a$에 대하여 $j_p(a) = a \cdot 1 = \iota(\theta(a))$이다. 정수 $k$에 대하여 $j_p(p^k) = p^k$이다.
   - (iii) $r$가 $0$이 아닌 유리수이면 $p$진수 $j_p(r)$에서 $p$의 지수는 유리수 $r$에서 $p$의 지수([[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]])와 같다. 모든 유리수 $r$에서 $|j_p(r)|_p = |r|_p$이다. 오른쪽은 유리수의 [[p-adic-absolute-value|p진 절댓값]]이다.

**읽는 약속.** 앞으로 $\mathbb{Q}_p$의 원소가 올 자리에 유리수 $r$를 쓰면 그것은 $j_p(r)$를 뜻한다. 예를 들어 유리수 $r$, $s$와 $p$진수 $x$에 대하여 $x + r$는 $x + j_p(r)$, $rx$는 $j_p(r)\,x$이고, "$x = r$"는 $x = j_p(r)$라는 뜻이며, "$x$는 유리수이다"는 $x \in j_p(\mathbb{Q})$라는 뜻이다. $j_p$가 단사인 환 준동형이고 (5)의 (iii)이 성립하므로, 유리수끼리의 합과 차와 곱과 몫, 같음, $|r|_p$는 $\mathbb{Q}$에서 읽으나 $\mathbb{Q}_p$에서 읽으나 뜻이 어긋나지 않는다. 정수 $a$에 대하여 $ax$는 정수배 $a \cdot x$와 같다. $\mathbb{Q}$가 $\mathbb{Q}_p$의 부분집합이라고 하지는 않는다.
:::

:::english
Let $p$ be a prime. The ring $\mathsf{S}_p$ of compatible sequences of residue classes, the components $z(n)$ and the ring homomorphism $\theta : \mathbb{Z} \to \mathsf{S}_p$ are as in the entry on compatible sequences, and $\mathsf{S}_p^{\times}$ is the group of units of $\mathsf{S}_p$. By (4) of the entry on units and powers of $p$ among compatible sequences, $\mathsf{S}_p$ is an integral domain.

**The field of p-adic numbers.** The field of fractions of $\mathsf{S}_p$ is written
$$
\mathbb{Q}_p = \operatorname{Frac} \mathsf{S}_p
$$
and called the **field of $p$-adic numbers**. Its elements are called **$p$-adic numbers**. In this entry we abbreviate the injective ring homomorphism $\iota_{\mathsf{S}_p} : \mathsf{S}_p \to \mathbb{Q}_p$ of (5) of the entry on fields of fractions to $\iota$. We have $\iota(1) = 1$.

The element $p \cdot 1 = \iota(\theta(p))$ of $\mathbb{Q}_p$ is not $0$. We write this element again as $p$, and for an integer $k$ the element $p^k \in \mathbb{Q}_p$ is its $k$th power. The real number $p^{-k}$ is that of the entry on real powers of positive numbers.

The following hold. Below, $x$, $y$ are elements of $\mathbb{Q}_p$ and $k$, $l$ are integers.

1. (Powers of $p$ and units)
   - (i) If $x \ne 0$, there is exactly one pair $(k, u)$ of an integer $k$ and $u \in \mathsf{S}_p^{\times}$ with $x = p^k\,\iota(u)$. This $k$ is called the **exponent of $p$ in the $p$-adic number $x$**. The exponent of $p$ in $0$ is not defined.
   - (ii) If $x$, $y$ are nonzero with exponents $k$, $l$ of $p$, then the exponents of $p$ in $xy$ and $x^{-1}$ are $k + l$ and $-k$.

**The p-adic absolute value.** If $x \ne 0$ and the exponent of $p$ in $x$ is $k$, put $|x|_p = p^{-k}$, and put $|0|_p = 0$. This real number is called the **$p$-adic absolute value** of the $p$-adic number $x$.

2. (Absolute value)
   - (i) $|\cdot|_p$ is a nontrivial non-archimedean absolute value on $\mathbb{Q}_p$. From now on $\mathbb{Q}_p$ carries the metric $|x - y|_p$ determined by this absolute value, and its metric topology.
   - (ii) If $x \ne 0$, the exponent of $p$ in $x$ is $k$ exactly when $|x|_p = p^{-k}$.
3. (Values)
   - (i) $|p|_p = 1/p$.
   - (ii) For every integer $k$ we have $|p^k|_p = p^{-k}$ and $|p^k x|_p = p^{-k}|x|_p$. The set of all $p$-adic absolute values of nonzero $p$-adic numbers is the set of real numbers $\{p^k : k \in \mathbb{Z}\}$.
   - (iii) $|x|_p < p^{-k}$ exactly when $|x|_p \le p^{-(k+1)}$. In particular, $|x|_p < 1$ exactly when $|x|_p \le 1/p$.
4. (The place of the compatible sequences)
   - (i) $\iota(\mathsf{S}_p) = \{x \in \mathbb{Q}_p : |x|_p \le 1\}$ and $\iota(\mathsf{S}_p^{\times}) = \{x \in \mathbb{Q}_p : |x|_p = 1\}$.
   - (ii) If $z, z' \in \mathsf{S}_p$ and $n$ is a natural number, then $|\iota(z) - \iota(z')|_p \le p^{-n}$ exactly when $z(n) = z'(n)$.
5. (The place of the rational numbers)
   - (i) $\operatorname{char} \mathbb{Q}_p = 0$, and there is exactly one ring homomorphism $j_p : \mathbb{Q} \to \mathbb{Q}_p$ with $j_p(1) = 1$. It is injective.
   - (ii) For an integer $a$ we have $j_p(a) = a \cdot 1 = \iota(\theta(a))$. For an integer $k$ we have $j_p(p^k) = p^k$.
   - (iii) If $r$ is a nonzero rational number, the exponent of $p$ in the $p$-adic number $j_p(r)$ equals the exponent of $p$ in the rational number $r$. For every rational $r$ we have $|j_p(r)|_p = |r|_p$, where the right-hand side is the $p$-adic absolute value of a rational number.

**Reading convention.** From now on, a rational number $r$ written where an element of $\mathbb{Q}_p$ is expected means $j_p(r)$. For example, for rationals $r$, $s$ and a $p$-adic number $x$, $x + r$ is $x + j_p(r)$ and $rx$ is $j_p(r)\,x$; "$x = r$" means $x = j_p(r)$, and "$x$ is rational" means $x \in j_p(\mathbb{Q})$. Since $j_p$ is an injective ring homomorphism and (5)(iii) holds, sums, differences, products and quotients of rationals, equality, and $|r|_p$ mean the same whether read in $\mathbb{Q}$ or in $\mathbb{Q}_p$. For an integer $a$, $ax$ equals the integer multiple $a \cdot x$. We do not say that $\mathbb{Q}$ is a subset of $\mathbb{Q}_p$.
:::

## 직관

맞물린 열의 환 $\mathsf{S}_p$에서는 $p$로 나누어떨어지지 않는 것으로는 이미 나눌 수 있습니다. 나눗셈을 막는 것은 $p$뿐입니다. 그래서 분수체를 만드는 일은 $p$로 나누는 것을 허락하는 일과 같습니다. (1)의 (i)이 이것을 말합니다. $p$진수는 모두 $p$의 거듭제곱에 가역원을 곱한 것이고, 분모로 필요한 것은 $p$의 거듭제곱뿐입니다.

$p$진 절댓값은 이 거듭제곱의 지수만 봅니다. $p$가 많이 곱해져 있을수록 작습니다. (4)의 (ii)는 이 크기가 앞 항목의 성분과 어떻게 이어지는지 알려 줍니다. 두 열이 $p^{-n}$ 이내로 가깝다는 것은 법 $p^n$에서 같다는 것입니다. 합동식을 푸는 일과 거리로 다가가는 일이 같은 일이 되는 곳이 여기입니다.

(5)는 유리수가 $\mathbb{Q}_p$ 안에서 어디에 있는지를 말합니다. 넣는 방법은 하나뿐이고, $p$진 크기는 그대로입니다. 그래서 유리수 $r$와 $p$진수 $j_p(r)$를 같은 글자로 써도 헷갈릴 일이 없습니다. 읽는 약속은 이것을 정한 것입니다.

$\mathbb{Q}_p$는 $p$로 나누는 것을 허락하지만 표수가 $p$인 체와는 다릅니다. $p$는 작을 뿐 $0$이 아닙니다.

## 성질의 증명

:::proof
**정의의 확인.** $\iota$와 $\theta$는 $1$을 $1$로 보내는 환 준동형이므로 정수 $a$에 대하여 $a \cdot 1 = \iota(\theta(a))$이다. 둘 다 단사이므로([[compatible-residue-sequences|맞물린 잉여류의 열]]의 (5)의 (i)) $a \ne 0$이면 $a \cdot 1 \ne 0$이다. 특히 $p \cdot 1 \ne 0$이다. $m \ge 0$이고 $z \in \mathsf{S}_p$이면 $p^m \cdot z = \theta(p^m)\,z = \theta(p)^m z$이므로
$$
\iota(p^m \cdot z) = p^m\,\iota(z)
$$
이다. 왼쪽의 $p^m$은 정수이고 오른쪽의 $p^m$은 $\mathbb{Q}_p$의 원소이다. 이 등식을 (가)라 부른다.

**(1)의 증명.** (i) $x \ne 0$이면 [[field-of-fractions|분수체]]의 (6)에 의해 $x = \iota(a)\,\iota(b)^{-1}$인 $a, b \in \mathsf{S}_p$, $b \ne 0$이 있고 $a \ne 0$이다. [[units-and-powers-of-p-in-residue-sequences|맞물린 열의 가역원과 p 의 거듭제곱]]의 (3)에 의해 $a = p^m \cdot v$, $b = p^q \cdot w$인 정수 $m, q \ge 0$과 $v, w \in \mathsf{S}_p^{\times}$이 있다. (가)에 의해
$$
\begin{aligned}
x &= p^m\,\iota(v)\,(p^q\,\iota(w))^{-1} \\
&= p^{m-q}\,\iota(vw^{-1})
\end{aligned}
$$
이다. 유일성을 보이자. $p^k\,\iota(u) = p^l\,\iota(u')$이고 $u, u' \in \mathsf{S}_p^{\times}$이라 하자. $k \ge l$이라 해도 된다. $p^{k-l}\,\iota(u) = \iota(u')$이므로 (가)와 $\iota$의 단사성에 의해 $p^{k-l} \cdot u = u' = p^0 \cdot u'$이다. 같은 (3)의 유일성에 의해 $k - l = 0$이고 $u = u'$이다.

(ii) $(p^k\,\iota(u))(p^l\,\iota(v)) = p^{k+l}\,\iota(uv)$이고 $(p^k\,\iota(u))^{-1} = p^{-k}\,\iota(u^{-1})$이다. $uv$와 $u^{-1}$은 가역원이다.

**(4)의 (i)의 증명.** 먼저 다음을 보인다. $x \ne 0$이고 $x$에서 $p$의 지수가 $k$일 때, $x \in \iota(\mathsf{S}_p)$인 것은 정확히 $k \ge 0$일 때이다. $x = p^k\,\iota(u)$이고 $k \ge 0$이면 (가)에 의해 $x = \iota(p^k \cdot u)$이다. 거꾸로 $x = \iota(z)$이면 $z \ne 0$이므로 $z = p^m \cdot v$($m \ge 0$, $v \in \mathsf{S}_p^{\times}$)이고, (가)에 의해 $x = p^m\,\iota(v)$이므로 (1)의 유일성에 의해 $k = m \ge 0$이다.

$p > 1$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 $p^{-k} \le 1$인 것은 정확히 $k \ge 0$일 때이다. $0 = \iota(0)$이고 $|0|_p = 0 \le 1$이므로 첫 등식이 성립한다. $|x|_p = 1$인 것은 정확히 $x \ne 0$이고 $k = 0$일 때이고, 이것은 $x = \iota(u)$인 $u \in \mathsf{S}_p^{\times}$가 있다는 것이다.

**(2)의 증명.** (i) [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (1)의 세 조건을 확인한다. $x \ne 0$이면 $|x|_p = p^{-k} > 0$이므로 첫째 조건이 성립한다. $x$나 $y$가 $0$이면 $|xy|_p = 0 = |x|_p\,|y|_p$이고, 둘 다 $0$이 아니면 (1)의 (ii)에 의해 $|xy|_p = p^{-(k+l)} = |x|_p\,|y|_p$이다. $|x|_p \le 1$이면 (4)의 (i)에 의해 $x = \iota(z)$이고 $1 + x = \iota(1 + z)$이므로 다시 (4)의 (i)에 의해 $|1 + x|_p \le 1$이다. $p$에서 $p$의 지수는 $1$이므로 $|p|_p = p^{-1} \ne 1$이고 $|\cdot|_p$는 자명하지 않다.

(ii) $k \ne l$이면 $p^{-k} \ne p^{-l}$이다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)).

**(3)의 증명.** $p^k = p^k\,\iota(1)$이므로 $p^k$에서 $p$의 지수는 $k$이다. 여기서 (i)과 (ii)의 첫 등식이 나오고, 둘째 등식은 (2)의 (i)에서 나온다. $x \ne 0$이면 $|x|_p$는 $p$의 정수 제곱이고 실수 $p^k$은 원소 $p^{-k} \in \mathbb{Q}_p$의 절댓값이므로 값의 집합은 $\{p^k : k \in \mathbb{Z}\}$이다. (iii) $x = 0$이면 두 부등식이 모두 성립한다. $x \ne 0$이고 $p$의 지수가 $m$이면, 두 부등식은 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 각각 $m > k$와 $m \ge k + 1$이고, $m$, $k$가 정수이므로 둘은 같은 말이다.

**(4)의 (ii)의 증명.** $w = z - z'$이라 하자. $w = 0$이면 두 조건이 모두 성립한다. $w \ne 0$이면 $w = p^k \cdot u$($k \ge 0$, $u \in \mathsf{S}_p^{\times}$)이고 (가)에 의해 $|\iota(z) - \iota(z')|_p = |\iota(w)|_p = p^{-k}$이다. 이것이 $p^{-n}$ 이하인 것은 정확히 $n \le k$일 때이고, [[units-and-powers-of-p-in-residue-sequences|맞물린 열의 가역원과 p 의 거듭제곱]]의 (3)에 의해 이것은 정확히 $w(n)$이 법 $p^n$의 $0$일 때, 곧 $z(n) = z'(n)$일 때이다.

**(5)의 증명.** (i) 자연수 $a$에서 $a \cdot 1 \ne 0$이므로 [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 표수는 $0$이다. [[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]의 (2)에 의해 $j_p$가 정확히 하나 있고 단사이다.

(ii) 같은 (2)에 의해 $j_p(a) = a \cdot 1$이고, 증명의 첫머리에 의해 이것은 $\iota(\theta(a))$이다. $j_p(p) = p \cdot 1$은 $\mathbb{Q}_p$의 원소 $p$이므로 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)와 (8)에 의해 모든 정수 $k$에서 $j_p(p^k) = p^k$이다.

(iii) $r \ne 0$이고 $r$에서 $p$의 지수가 $k$이면 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (2)의 (i)과 (ii)에 의해 $r = p^k \cdot (c/d)$이고 $p \nmid c$, $p \nmid d$인 정수 $c$, $d$가 있다. [[units-and-powers-of-p-in-residue-sequences|맞물린 열의 가역원과 p 의 거듭제곱]]의 (2)의 (ii)에 의해 $\theta(c)$와 $\theta(d)$는 가역원이므로
$$
\begin{aligned}
j_p(r) &= p^k\,\iota(\theta(c))\,\iota(\theta(d))^{-1} \\
&= p^k\,\iota(\theta(c)\,\theta(d)^{-1})
\end{aligned}
$$
이고 $j_p(r)$에서 $p$의 지수는 $k$이다. 따라서 $|j_p(r)|_p = p^{-k} = |r|_p$이다. $r = 0$이면 두 값이 모두 $0$이다.

**읽는 약속에 관하여.** $a$가 정수이면 $j_p(a)\,x = (a \cdot 1)\,x = a \cdot x$이다. $\blacksquare$
:::

## 예시와 반례

:::example[분모에 5 가 든 5진수]
$p = 5$이고 $x = \dfrac{7}{50}$이라 합시다. 읽는 약속에 의해 이것은 $\mathbb{Q}_5$의 원소 $j_5(7/50)$입니다. $\dfrac{7}{50} = 5^{-2} \cdot \dfrac{7}{2}$이고 $5$는 $7$도 $2$도 나누지 않으므로 $x$에서 $5$의 지수는 $-2$이고 $|x|_5 = 25$입니다. (4)의 (i)에 의해 $x$는 $\mathsf{S}_5$에서 온 원소가 아닙니다. $5^2 x = \dfrac{7}{2}$은 절댓값이 $1$이므로 $\mathsf{S}_5$의 가역원에서 온 원소입니다.
:::

:::example[두 수의 거리를 성분으로 읽기]
$\mathbb{Q}_3$에서 $\dfrac{1}{4}$과 $7$ 사이의 거리를 재 봅시다. $\dfrac{1}{4} - 7 = -\dfrac{27}{4}$이므로 거리는 $3^{-3} = \dfrac{1}{27}$입니다. (4)의 (ii)로 보면 $\dfrac{1}{4}$에 해당하는 열과 $7$이 주는 열은 셋째 성분까지 같습니다. 실제로 $4 \cdot 7 = 28 \equiv 1 \pmod{27}$이므로 법 $27$에서 $4$의 역원은 $7$입니다. 법 $81$에서는 $4 \cdot 61 = 244 \equiv 1$이므로 역원이 $61$이고, $61 \not\equiv 7 \pmod{81}$입니다.
:::

:::counterexample[10 으로는 체를 얻지 못한다]
$p$ 대신 $10$으로 맞물린 열의 환을 만들면 $0$이 아닌 두 원소의 곱이 $0$이 되는 일이 있습니다([[units-and-powers-of-p-in-residue-sequences|맞물린 열의 가역원과 p 의 거듭제곱]]의 반례). 어떤 체도 정역이므로 이 환은 어떤 체의 부분환도 될 수 없고, 분수체를 만들 수 없습니다.
:::

:::counterexample[합의 절댓값]
강한 삼각부등식의 등호가 늘 성립하지는 않습니다. $\mathbb{Q}_2$에서 $|1|_2 = |3|_2 = 1$이지만 $|1 + 3|_2 = |4|_2 = 1/4$입니다. 절댓값이 다른 두 $p$진수의 합에서는 등호가 성립합니다([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (i)).
:::

## 확인 질문

:::check[ℚ₃ 에서 절댓값이 5 인 원소가 있는가?]
없습니다. (3)의 (ii)에 의해 $0$이 아닌 원소의 절댓값은 $3$의 정수 제곱입니다. $3 < 5 < 9$이므로 $5$는 $3$의 정수 제곱이 아닙니다. $|x|_3 \le 5$라는 조건은 $|x|_3 \le 3$과 같은 말입니다.
:::

:::check[|x|_p = |y|_p 이고 둘 다 0 이 아니면 x 와 y 는 어떤 관계인가?]
$y = xw$이고 $|w|_p = 1$인 $p$진수 $w$가 있다는 관계입니다. $w = yx^{-1}$로 두면 $|w|_p = |y|_p\,|x|_p^{-1} = 1$입니다. (4)의 (i)에 의해 $w$는 $\mathsf{S}_p$의 가역원에서 온 원소입니다. 예를 들어 $\mathbb{Q}_5$에서 $10$과 $\dfrac{5}{3}$의 절댓값은 모두 $\dfrac{1}{5}$이고 $w = \dfrac{1}{6}$입니다.
:::
