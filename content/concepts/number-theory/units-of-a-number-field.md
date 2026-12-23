---
title: 수체의 정수환의 가역원
title_en: Units of the Ring of Integers of a Number Field
aliases: [units of a number field, unit group of a number field, "𝒪_K^×", 수체의 가역원군, 노름과 나누어떨어짐]
kind: theorem
field: number-theory
msc: ["11R27", "11R04"]
level: undergrad
summary: "수체의 정수환의 원소가 가역원인 것은 정확히 노름이 1 이거나 −1 일 때이다. 정수환에서 α 가 β 를 나누면 노름도 나누고, α 는 자기 노름을 나눈다. 노름의 절댓값이 소수인 원소는 기약원이고, 수체에 드는 1 의 거듭제곱근은 가역원이다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, field, polynomial-ring, divisibility-in-integral-domains, roots-of-unity, absolute-value, prime-number, quadratic-field, units-of-quadratic-integer-ring, algebraic-integer]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "8.1절 The Group of Units, Proposition 8.1.4 p.88, Remark 8.1.5 p.88; 20장 Exercises, 35 (b) p.206"
    checked: original
    note: "Proposition 8.1.4 는 정수환의 원소가 가역원인 것과 노름이 1 이거나 −1 인 것이 같다는 것으로 (1)과 같다. Remark 8.1.5 는 정수환에 속한다는 가정이 필요하다고 적고 x² − ½x + 1 의 근을 든다. 이 항목의 반례 '노름이 1 이지만 가역원이 아닌 원소'는 같은 점을 다른 수로 보인 것이다. 연습문제 35 (b)는 ℚ(ζ₅) 의 가역원군의 생성원을 찾으라고 한다. '원분체의 1 의 거듭제곱근이 아닌 가역원'과 같은 체를 다룬다."
  - ref: chen-napkin
    loc: "The ring of integers 장, 끝의 문제 절, Problem alg-NT/norm-trace.tex:468–475"
    checked: original
    note: "출처는 정수환의 원소가 가역원인 것이 노름이 1 이거나 −1 인 것과 같다는 것을 문제로 낸다. (1)과 같은 진술이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "8장 The Problem of Unique Factorization in a Number Ring, Proposition 38 p.44; 17장 Structure of the Group of Units in a Number Ring, Examples (1) Quadratic number fields p.101"
    checked: original
    note: "Proposition 38 은 정수환의 원소가 가역원인 것과 노름이 1 이거나 −1 인 것이 같다는 것으로 (1)과 같다. 출처는 α 의 켤레가 모두 대수적 정수라는 것으로 거꾸로 방향을 증명한다. p.101 은 이 판정으로 이차 수체의 가역원을 방정식 x² − my² = ±1, ±4 의 해로 바꾼다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Units/Basic.lean:59 (isUnit_iff_norm); Mathlib/NumberTheory/NumberField/Norm.lean:76 (dvd_norm), :100 (isUnit_norm)"
    checked: original
    note: "가역원인 것과 노름의 절댓값이 1 인 것이 같다는 것, 원소가 자기 노름을 나눈다는 것을 형식화한 파일이다. (1)과 (3)의 (i)에 해당한다. dvd_norm 은 갈루아 확대의 정수환에서 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]], 매장과 $\operatorname{Emb}(K)$, $i_K$는 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. 가역원과 $R^{\times}$는 [[field|가역원과 체]], 환에서의 나누어떨어짐 $\alpha \mid \beta$는 [[polynomial-ring|다항식환]]의 (6), 연관원과 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. $z^m = 1$인 복소수 $z$ 전체의 집합 $\mu_m$은 [[roots-of-unity|1 의 n제곱근]]의 것이고, 절댓값 $|m|$은 [[absolute-value|절댓값]]의 것이다.

**가역원군.** $K$가 차수가 $n$인 수체라 하자. 정수환 $\mathcal{O}_K$의 가역원 전체의 집합을 $\mathcal{O}_K^{\times}$로 쓴다. 이 강의는 이것을 "단원"이라 부르지 않는다. 나누어떨어짐, 연관원, 기약원은 모두 환 $\mathcal{O}_K$에서의 것이다.

다음이 성립한다. 아래에서 $\alpha, \beta \in \mathcal{O}_K$이다.

1. (노름으로 판정) $\alpha \in \mathcal{O}_K^{\times}$인 것은 정확히 $\operatorname{Nm}_K(\alpha) = 1$이거나 $\operatorname{Nm}_K(\alpha) = -1$일 때이다. 이때 $\mathcal{O}_K$에서의 $\alpha$의 역원은 $\mathbb{C}$에서의 역원 $\alpha^{-1}$과 같고
   $$
   \begin{aligned}
   &\alpha^{-1} = \iota(\operatorname{Nm}_K(\alpha)) \\
   &\quad \cdot \prod_{\sigma \in \operatorname{Emb}(K) - \{i_K\}} \sigma(\alpha)
   \end{aligned}
   $$
   이다.
2. (가역원군)
   - (i) $\mathcal{O}_K^{\times}$는 곱셈으로 아벨군이고 $1$과 $-1$을 포함한다. $m$이 자연수이고 $z \in K$가 $z^m = 1$을 만족하면, 곧 $z \in K \cap \mu_m$이면 $z \in \mathcal{O}_K^{\times}$이다.
   - (ii) $M$이 $\mathbb{C}$의 부분체이고 $M \subseteq K$이면 $\mathcal{O}_M^{\times} = \mathcal{O}_K^{\times} \cap M$이다. $\sigma \in \operatorname{Emb}(K)$이면 $\sigma(\mathcal{O}_K^{\times}) = \mathcal{O}_{\sigma(K)}^{\times}$이다.
3. (노름과 나누어떨어짐)
   - (i) $\alpha \mid \iota(\operatorname{Nm}_K(\alpha))$이다.
   - (ii) $\alpha \mid \beta$이면 정수 사이에서 $\operatorname{Nm}_K(\alpha) \mid \operatorname{Nm}_K(\beta)$이다. $\alpha$와 $\beta$가 연관원이면 $|\operatorname{Nm}_K(\alpha)| = |\operatorname{Nm}_K(\beta)|$이다.
   - (iii) $\alpha \ne 0$이면 $|\operatorname{Nm}_K(\alpha)|$는 자연수이고, 이것이 $1$인 것은 정확히 $\alpha \in \mathcal{O}_K^{\times}$일 때이다.
   - (iv) $\alpha \mid \beta$이고 $\beta \ne 0$이며 $|\operatorname{Nm}_K(\alpha)| = |\operatorname{Nm}_K(\beta)|$이면 $\alpha$와 $\beta$는 연관원이다.
   - (v) $\alpha \ne 0$이면, $\alpha \mid \beta$인 것은 정확히 $\mathbb{C}$에서의 몫 $\beta\alpha^{-1}$이 $\mathcal{O}_K$에 속할 때이다.
   - (vi) 정수 $m$, $k$에 대하여 $\mathcal{O}_K$에서 $\iota(m) \mid \iota(k)$인 것은 정확히 정수 사이에서 $m \mid k$일 때이다.
   - (vii) $|\operatorname{Nm}_K(\alpha)|$가 [[prime-number|소수]]이면 $\alpha$는 $\mathcal{O}_K$의 기약원이다.
4. (이차 수체와 유리수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면 $\mathcal{O}_K^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 $\mathcal{O}_d^{\times}$와 같은 집합이다. $K = \iota(\mathbb{Q})$이면 $\mathcal{O}_K^{\times} = \{1, -1\}$이다.
:::

:::english
Number fields, embeddings, the norm $\operatorname{Nm}_K$ and the ring of integers $\mathcal{O}_K$ are as in the preceding entries of this unit. Divisibility, associates and irreducible elements are taken in the ring $\mathcal{O}_K$.

**Group of units.** Let $K$ be a number field of degree $n$. The set of all units of the ring of integers $\mathcal{O}_K$ is written $\mathcal{O}_K^{\times}$.

Let $\alpha, \beta \in \mathcal{O}_K$.

1. (Criterion by the norm) $\alpha \in \mathcal{O}_K^{\times}$ exactly when $\operatorname{Nm}_K(\alpha) = 1$ or $\operatorname{Nm}_K(\alpha) = -1$. In that case the inverse of $\alpha$ in $\mathcal{O}_K$ equals its inverse $\alpha^{-1}$ in $\mathbb{C}$, and
   $$
   \begin{aligned}
   &\alpha^{-1} = \iota(\operatorname{Nm}_K(\alpha)) \\
   &\quad \cdot \prod_{\sigma \in \operatorname{Emb}(K) - \{i_K\}} \sigma(\alpha) .
   \end{aligned}
   $$
2. (Group of units)
   - (i) $\mathcal{O}_K^{\times}$ is an abelian group under multiplication and contains $1$ and $-1$. If $m$ is a natural number and $z \in K$ satisfies $z^m = 1$, then $z \in \mathcal{O}_K^{\times}$.
   - (ii) If $M$ is a subfield of $\mathbb{C}$ with $M \subseteq K$, then $\mathcal{O}_M^{\times} = \mathcal{O}_K^{\times} \cap M$. If $\sigma \in \operatorname{Emb}(K)$, then $\sigma(\mathcal{O}_K^{\times}) = \mathcal{O}_{\sigma(K)}^{\times}$.
3. (Norm and divisibility)
   - (i) $\alpha \mid \iota(\operatorname{Nm}_K(\alpha))$.
   - (ii) If $\alpha \mid \beta$, then $\operatorname{Nm}_K(\alpha) \mid \operatorname{Nm}_K(\beta)$ in the integers. If $\alpha$ and $\beta$ are associates, then $|\operatorname{Nm}_K(\alpha)| = |\operatorname{Nm}_K(\beta)|$.
   - (iii) If $\alpha \ne 0$, then $|\operatorname{Nm}_K(\alpha)|$ is a natural number, and it equals $1$ exactly when $\alpha \in \mathcal{O}_K^{\times}$.
   - (iv) If $\alpha \mid \beta$, $\beta \ne 0$ and $|\operatorname{Nm}_K(\alpha)| = |\operatorname{Nm}_K(\beta)|$, then $\alpha$ and $\beta$ are associates.
   - (v) If $\alpha \ne 0$, then $\alpha \mid \beta$ exactly when the quotient $\beta\alpha^{-1}$ in $\mathbb{C}$ belongs to $\mathcal{O}_K$.
   - (vi) For integers $m$ and $k$, $\iota(m) \mid \iota(k)$ in $\mathcal{O}_K$ exactly when $m \mid k$ in the integers.
   - (vii) If $|\operatorname{Nm}_K(\alpha)|$ is a prime number, then $\alpha$ is an irreducible element of $\mathcal{O}_K$.
4. (Quadratic fields and the rational field) If $d \ne 1$ is a squarefree integer and $K$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, then $\mathcal{O}_K^{\times}$ is the same set as $\mathcal{O}_d^{\times}$ of the entry on units of the ring of integers of a quadratic field. If $K = \iota(\mathbb{Q})$, then $\mathcal{O}_K^{\times} = \{1, -1\}$.
:::

## 직관

정수 가운데 역수도 정수인 것은 $1$과 $-1$뿐입니다. 수체의 정수환에서는 그런 수가 훨씬 많을 수 있습니다. 어떤 원소가 가역원인지를 알려면 역원이 정수환에 드는지 살펴야 하는데, (1)은 그 일을 정수 하나를 계산하는 일로 바꾸어 줍니다. 노름이 $1$이거나 $-1$인지만 보면 됩니다.

까닭은 간단합니다. 노름은 $\alpha$에 정수환의 어떤 원소를 곱한 것입니다. 노름이 $1$이나 $-1$이면 그 원소가 부호만 빼고 $\alpha$의 역원입니다. 거꾸로 역원이 있으면 두 노름의 곱이 $1$인데, 곱이 $1$인 두 정수는 $1$이거나 $-1$입니다.

나누어떨어짐도 노름으로 거를 수 있습니다. $\alpha$가 $\beta$를 나누면 정수 사이에서 노름이 노름을 나눕니다. 다만 거꾸로는 성립하지 않을 수 있으므로, 노름은 나누어떨어지지 않는다는 것을 보이는 데 주로 씁니다.

## 증명

:::idea
$\alpha\beta' = \iota(\operatorname{Nm}_K(\alpha))$인 $\beta' \in \mathcal{O}_K$가 있다는 수체의 정수환의 (8)의 (ii)가 핵심이다. 나머지는 노름이 곱셈적이라는 것과 노름이 정수라는 것에서 나온다.
:::

:::hint
(3)의 (iv)와 (vii)은 $\beta = \alpha\gamma$, $\alpha = \gamma\delta$로 쓰고 양변의 노름의 절댓값을 견준다.
:::

:::proof
$\mathcal{O}_K$의 원소의 노름은 수체의 정수환의 (8)의 (i)에 의해 정수이다.

**(1)** $\alpha\gamma = 1$인 $\gamma \in \mathcal{O}_K$가 있으면 수체의 노름과 대각합의 (2)의 (i)에 의해 $\operatorname{Nm}_K(\alpha)\operatorname{Nm}_K(\gamma) = 1$이다. $\operatorname{Nm}_K(\alpha)$는 $\mathbb{Z}$의 가역원이므로 가역원과 체의 (2)의 (i)에 의해 $1$이거나 $-1$이다. 거꾸로 $e = \operatorname{Nm}_K(\alpha)$가 $1$이거나 $-1$이라 하고 $\beta' = \prod_{\sigma \in \operatorname{Emb}(K) - \{i_K\}} \sigma(\alpha)$로 두자. 수체의 정수환의 (8)의 (ii)에 의해 $\beta' \in \mathcal{O}_K$이고 $\alpha\beta' = \iota(e)$이다. $e^2 = 1$이므로 $\alpha \cdot \iota(e)\beta' = 1$이고 $\iota(e)\beta' \in \mathcal{O}_K$이다. 역원은 $\mathbb{C}$에서 하나뿐이므로 $\alpha^{-1} = \iota(e)\beta'$이다.

**(2)** (i) 가역원과 체의 (1)에 의해 $\mathcal{O}_K^{\times}$는 군이고 곱셈이 교환법칙을 만족하므로 아벨군이다. $1 \cdot 1 = 1$이고 $(-1)(-1) = 1$이다. $m$이 자연수이고 $z \in K$가 $z^m = 1$을 만족하면 대수적 정수의 (5)의 (ii)([[algebraic-integer|대수적 정수]])에 의해 $z \in \mathcal{O}_K$이고, $z \cdot z^{m-1} = 1$이므로 가역원이다.

(ii) 수체의 정수환의 (5)에 의해 $\mathcal{O}_M = \mathcal{O}_K \cap M$이다. $\alpha \in \mathcal{O}_K^{\times} \cap M$이면 $\alpha \ne 0$이고 $\alpha^{-1} \in \mathcal{O}_K \cap M = \mathcal{O}_M$이므로 $\alpha \in \mathcal{O}_M^{\times}$이다. 거꾸로 $\mathcal{O}_M \subseteq \mathcal{O}_K$이므로 $\mathcal{O}_M^{\times} \subseteq \mathcal{O}_K^{\times} \cap M$이다. 수체의 매장의 (6)의 (i)과 수체의 정수환의 (6)에 의해 $\sigma$는 환 동형사상 $\mathcal{O}_K \to \mathcal{O}_{\sigma(K)}$를 주고 $\sigma(1) = 1$이므로 가역원 전체를 가역원 전체로 보낸다.

**(3)** (i) 수체의 정수환의 (8)의 (ii)이다.

(ii) $\beta = \alpha\gamma$($\gamma \in \mathcal{O}_K$)이면 $\operatorname{Nm}_K(\beta) = \operatorname{Nm}_K(\alpha)\operatorname{Nm}_K(\gamma)$이다. 연관원이면 $\gamma$를 가역원으로 잡을 수 있고 (1)에 의해 $|\operatorname{Nm}_K(\gamma)| = 1$이다.

(iii) 수체의 노름과 대각합의 (3)에 의해 $\operatorname{Nm}_K(\alpha)$는 $0$이 아닌 정수이므로 절댓값은 자연수이다. 나머지는 (1)이다.

(iv) $\beta = \alpha\gamma$로 쓰자. $\beta \ne 0$이므로 $\operatorname{Nm}_K(\beta) \ne 0$이고, $|\operatorname{Nm}_K(\beta)| = |\operatorname{Nm}_K(\alpha)|\,|\operatorname{Nm}_K(\gamma)|$에서 $|\operatorname{Nm}_K(\gamma)| = 1$이다. (1)에 의해 $\gamma$는 가역원이다.

(v) $\beta = \alpha\gamma$인 $\gamma \in \mathbb{C}$는 $\beta\alpha^{-1}$ 하나뿐이다.

(vi) $m \mid k$이면 $k = mc$에서 $\iota(k) = \iota(m)\iota(c)$이다. 거꾸로 $\iota(m) \mid \iota(k)$라 하자. $m = 0$이면 $\iota(k) = 0$이므로 $k = 0$이고 $m \mid k$이다. $m \ne 0$이면 (v)에 의해 $\iota(k/m) \in \mathcal{O}_K$이고, 수체의 정수환의 (2)에 의해 $k/m$은 정수이다.

(vii) $p = |\operatorname{Nm}_K(\alpha)|$라 하자. $p \ne 0$이므로 수체의 노름과 대각합의 (3)에 의해 $\alpha \ne 0$이고, $p \ne 1$이므로 (1)에 의해 $\alpha$는 가역원이 아니다. $\alpha = \gamma\delta$($\gamma, \delta \in \mathcal{O}_K$)이면 $p = |\operatorname{Nm}_K(\gamma)|\,|\operatorname{Nm}_K(\delta)|$이므로 두 인수 가운데 하나는 $1$이고, (1)에 의해 $\gamma$나 $\delta$가 가역원이다.

**(4)** 수체의 정수환의 (9)에 의해 이차 수체에서는 $\mathcal{O}_K = \mathcal{O}_d$이다. $K = \iota(\mathbb{Q})$이면 수체의 정수환의 (2)에 의해 $\mathcal{O}_K = \iota(\mathbb{Z})$이고, $n = 1$이므로 $\operatorname{Nm}_K(\iota(m)) = m$이다. (1)에 의해 가역원은 $1$과 $-1$이다.
:::

## 예시와 반례

:::example[다항식의 상수항으로 알아본 가역원]
$c$가 $c^3 = c + 1$인 복소수이고 $K = \iota(\mathbb{Q})(c)$라 합시다. $X^3 - X - 1$은 기약이고 $c$는 $K$의 원시원이므로, [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (5)에 의해 $-1 = (-1)^3 \operatorname{Nm}_K(c)$이고 $\operatorname{Nm}_K(c) = 1$입니다. (1)에 의해 $c$는 $\mathcal{O}_K$의 가역원입니다. 역원은 $c(c^2 - 1) = c^3 - c = 1$에서 $c^2 - 1$입니다.

같은 체에서 $\iota(2) - c$의 노름은 $5$이므로 (3)의 (vii)에 의해 기약원이고, (3)의 (i)에 의해 $\iota(5)$를 나눕니다.
:::

:::example[원분체의 1 의 거듭제곱근이 아닌 가역원]
$\omega = \omega_5$이고 $K = \iota(\mathbb{Q})(\omega)$라 합시다. $1 + \omega$는 $\mathcal{O}_K$에 속하고
$$
\begin{aligned}
&(1 + \omega)(\omega + \omega^3) \\
&\quad = \omega + \omega^2 + \omega^3 + \omega^4 = -1
\end{aligned}
$$
이므로 가역원이며 역원은 $-(\omega + \omega^3)$입니다. 마지막 등호는 $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$에서 나옵니다. $1 + \omega$의 절댓값의 제곱은 $(1 + \omega)(1 + \overline{\omega}) = 2 + 2\cos\frac{2\pi}{5}$이고 이것은 $2$보다 큽니다. $1$의 거듭제곱근은 절댓값이 $1$이므로 $1 + \omega$는 $1$의 거듭제곱근이 아닙니다.
:::

:::counterexample[노름이 1 이지만 가역원이 아닌 원소]
(1)에서 $\alpha \in \mathcal{O}_K$라는 가정을 빼면 안 됩니다. $K = \iota(\mathbb{Q})(i)$에서 $\alpha = \frac{3 + 4i}{5}$의 노름은 $\frac{9 + 16}{25} = 1$입니다. 그러나 대각합이 $\frac{6}{5}$으로 정수가 아니므로 $\alpha$는 $\mathcal{O}_K$에 속하지 않고, 따라서 $\mathcal{O}_K$의 가역원도 아닙니다.
:::

## 확인 질문

:::check[노름이 노름을 나누면 원소도 원소를 나눌까요?]
꼭 그렇지는 않습니다. $K = \iota(\mathbb{Q})(i)$에서 $\alpha = 2 + i$와 $\beta = 2 - i$의 노름은 둘 다 $5$입니다. 그러나 $\beta\alpha^{-1} = \frac{(2 - i)^2}{5} = \frac{3 - 4i}{5}$는 대각합이 $\frac{6}{5}$이라 $\mathcal{O}_K$에 속하지 않습니다. (3)의 (v)에 의해 $\alpha \nmid \beta$입니다.
:::

:::check[가역원이 무한히 많은 삼차 수체를 들 수 있을까요?]
있습니다. $X^3 - X - 1$은 $1$에서 $-1$, $2$에서 $5$이므로 $1$보다 큰 실근이 있습니다. 그 근을 옮긴 복소수를 $c$로 잡으면 $c$는 $\iota(\mathbb{Q})(c)$의 정수환의 가역원이고, (2)에 의해 $c, c^2, c^3, \dots$도 모두 가역원입니다. $c$는 $1$보다 큰 실수를 옮긴 수이므로 이 거듭제곱들은 서로 다릅니다.
:::
