---
title: 대칭다항식의 기본정리
title_en: Fundamental Theorem of Symmetric Polynomials
aliases: [대칭식의 기본정리, 기본대칭다항식으로 나타내기, fundamental theorem on symmetric polynomials]
kind: theorem
field: ring-theory
msc: ["05E05", "13P10"]
level: undergrad
proof: full
summary: 단위원을 갖는 가환환 위의 모든 대칭다항식은 기본대칭다항식들을 어떤 다항식에 대입한 꼴로 정확히 한 가지로 쓰인다. 사전식 순서에 관한 선두항을 기본대칭다항식의 곱으로 지워 가는 방법으로 존재를, 그런 곱들의 선두 지수가 모두 다르다는 것으로 유일성을 증명한다.
requires: [function, injective-surjective-bijective, finite-set, ring, subring, ring-homomorphism, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, transfinite-induction, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, standard-monomial-orders, monomial-orders-are-well-orderings, leading-exponent, elementary-symmetric-polynomials]
sources:
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/MvPolynomial/Symmetric/FundamentalTheorem.lean:16–53 (파일 머리의 설명), 218–262 (leadingCoeff_esymmAlgHomMonomial, supDegree_esymmAlgHomMonomial, IsSymmetric.antitone_supDegree), 272–315 (esymmAlgHom_fin_injective, esymmAlgHom_fin_bijective)"
    checked: original
    note: "증명의 길이 이 파일의 것이다. 출처는 사전식 순서에 관한 대칭다항식의 가장 큰 지수가 약하게 감소하는 열이라는 것((1)), 기본대칭다항식의 곱의 가장 큰 지수가 지수들의 뒤에서부터의 부분합이라는 것((2)), 그 대응이 단사라는 것에서 유일성을, 가장 큰 항을 지우는 귀납에서 존재를 얻는다. 출처는 부정원의 개수와 기본대칭다항식의 개수가 다른 경우도 함께 다룬다. 이 항목은 둘이 같은 경우만 다루고, 형식 증명을 옮기지 않고 (3)의 증명을 다시 썼다."
  - ref: stacks-project-algebra
    loc: "Syntomic morphisms 절, Example 00SR, algebra.tex:36653–36657 (2026-12-22 에 받은 판의 줄. 출처 정보에 적은 판의 줄과 다를 수 있다)"
    checked: original
    note: "출처는 'the usual theory of elementary symmetric polynomials (details omitted)' 라고 적고 증명 없이 쓴다. 거기서 쓰는 것은 다항식환이 기본대칭다항식들이 생성하는 부분환 위에서 유한 자유 가군이라는 사실이고, 이 항목은 그것을 다루지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이고 $n$이 $0$ 이상인 정수이며 $P = R[X_1, \dots, X_n]$이라 하자. 대칭다항식과 $P$의 기본대칭다항식 $\mathfrak{e}_1, \dots, \mathfrak{e}_n$은 [[elementary-symmetric-polynomials|기본대칭다항식]]의 것이고, $P$의 원소의 열 $\mathfrak{e} = (\mathfrak{e}_1, \dots, \mathfrak{e}_n)$과 지수 벡터 $\gamma$에 대한 $\mathfrak{e}^\gamma = \mathfrak{e}_1^{\gamma_1} \cdots \mathfrak{e}_n^{\gamma_n}$, 대입 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$, 계수 사상 $f^\varphi$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 이 항목에서 [[leading-exponent|선두 지수와 선두계수]] $\operatorname{lead}$, $\operatorname{lc}$는 모두 [[standard-monomial-orders|사전식 순서]] $\preceq_{\mathrm{lex}}$에 관한 것이다.

지수 벡터 $\gamma \in \mathbb{Z}_{\ge 0}^n$에 대하여, $k$번째 성분이 $\gamma_k + \gamma_{k+1} + \cdots + \gamma_n$인 지수 벡터를 $\overline{\gamma}$로 쓴다. $\beta \in \mathbb{Z}_{\ge 0}^n$이 **약하게 감소한다**는 것은 $1 \le k < n$인 모든 정수 $k$에서 $\beta_k \ge \beta_{k+1}$이라는 뜻이다. 다음이 성립한다.

1. (대칭다항식의 선두 지수) $f \in P$가 영이 아닌 대칭다항식이면 $\operatorname{lead}(f)$는 약하게 감소한다.
2. (기본대칭다항식의 곱) 모든 $\gamma \in \mathbb{Z}_{\ge 0}^n$에서 $\operatorname{lead}(\mathfrak{e}^\gamma) = \overline{\gamma}$이고 $\operatorname{lc}(\mathfrak{e}^\gamma) = 1$이다. $\mathfrak{e}^\gamma$은 $\gamma_1 + 2\gamma_2 + \cdots + n\gamma_n$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이다. $\gamma$에 $\overline{\gamma}$를 대응시키는 함수는 $\mathbb{Z}_{\ge 0}^n$에서 약하게 감소하는 지수 벡터 전체의 집합으로 가는 전단사이다.
3. (기본정리) $f \in P$가 대칭다항식이면 $f = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$인 $h \in P$가 정확히 하나 있다.
4. (대칭다항식의 환) $h$에 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$을 대응시키는 함수는 $P$에서 대칭다항식 전체의 부분환으로 가는 환 동형사상이다. 특히 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n) = 0$이면 $h = 0$이다.
5. (계수) $f = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이라 하자.
   - (i) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이면, $S[X_1, \dots, X_n]$의 기본대칭다항식 $\mathfrak{e}_1, \dots, \mathfrak{e}_n$에 대하여 $f^\varphi = h^\varphi(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이다.
   - (ii) $R_0$이 $1 \in R_0$인 $R$의 [[subring|부분환]]이고 $f$의 계수가 모두 $R_0$에 속하면 $h$의 계수도 모두 $R_0$에 속한다.
6. ($h$에 나타나는 지수) $h \ne 0$이고 $f = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이라 하자.
   - (i) $f \ne 0$이고, $\operatorname{lead}(f)$는 $\gamma \in \operatorname{supp} h$에 대한 $\overline{\gamma}$들 가운데 $\preceq_{\mathrm{lex}}$에 관한 최대 원소이다. $\overline{\gamma} = \operatorname{lead}(f)$인 $\gamma$는 하나이고 그 $\gamma$에서 $\operatorname{coef}_\gamma(h) = \operatorname{lc}(f)$이다.
   - (ii) $f$가 $d$차 동차다항식이면 모든 $\gamma \in \operatorname{supp} h$에서 $\gamma_1 + 2\gamma_2 + \cdots + n\gamma_n = d$이다.
:::

:::english
Let $R$ be a commutative ring with identity $1$, let $n$ be an integer with $n \ge 0$, and let $P = R[X_1, \dots, X_n]$. Symmetric polynomials and the elementary symmetric polynomials $\mathfrak{e}_1, \dots, \mathfrak{e}_n$ of $P$ are those of the entry on elementary symmetric polynomials. For the sequence $\mathfrak{e} = (\mathfrak{e}_1, \dots, \mathfrak{e}_n)$ in $P$ and an exponent vector $\gamma$, the product $\mathfrak{e}^\gamma = \mathfrak{e}_1^{\gamma_1} \cdots \mathfrak{e}_n^{\gamma_n}$, the substitution $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$ and the coefficient map $f^\varphi$ are those of the entry on substitution in several variables. In this entry the leading exponent $\operatorname{lead}$ and the leading coefficient $\operatorname{lc}$ are always taken with respect to the lexicographic order $\preceq_{\mathrm{lex}}$.

For an exponent vector $\gamma \in \mathbb{Z}_{\ge 0}^n$ let $\overline{\gamma}$ be the exponent vector whose $k$th component is $\gamma_k + \gamma_{k+1} + \cdots + \gamma_n$. We say that $\beta \in \mathbb{Z}_{\ge 0}^n$ is **weakly decreasing** if $\beta_k \ge \beta_{k+1}$ for all integers $k$ with $1 \le k < n$. The following hold.

1. (Leading exponent of a symmetric polynomial) If $f \in P$ is a nonzero symmetric polynomial, then $\operatorname{lead}(f)$ is weakly decreasing.
2. (Products of elementary symmetric polynomials) For every $\gamma \in \mathbb{Z}_{\ge 0}^n$ we have $\operatorname{lead}(\mathfrak{e}^\gamma) = \overline{\gamma}$ and $\operatorname{lc}(\mathfrak{e}^\gamma) = 1$. The polynomial $\mathfrak{e}^\gamma$ is homogeneous of degree $\gamma_1 + 2\gamma_2 + \cdots + n\gamma_n$. The function sending $\gamma$ to $\overline{\gamma}$ is a bijection from $\mathbb{Z}_{\ge 0}^n$ onto the set of all weakly decreasing exponent vectors.
3. (Fundamental theorem) If $f \in P$ is symmetric, there is exactly one $h \in P$ with $f = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$.
4. (The ring of symmetric polynomials) The function sending $h$ to $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$ is a ring isomorphism from $P$ onto the subring of all symmetric polynomials. In particular, $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n) = 0$ implies $h = 0$.
5. (Coefficients) Let $f = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$.
   - (i) If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism sending $1$ to $1$, then $f^\varphi = h^\varphi(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$, where on the right $\mathfrak{e}_1, \dots, \mathfrak{e}_n$ are the elementary symmetric polynomials of $S[X_1, \dots, X_n]$.
   - (ii) If $R_0$ is a subring of $R$ with $1 \in R_0$ and all coefficients of $f$ lie in $R_0$, then all coefficients of $h$ lie in $R_0$.
6. (Exponents occurring in $h$) Let $h \ne 0$ and $f = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$.
   - (i) We have $f \ne 0$, and $\operatorname{lead}(f)$ is the greatest element, with respect to $\preceq_{\mathrm{lex}}$, among the $\overline{\gamma}$ with $\gamma \in \operatorname{supp} h$. There is one $\gamma$ with $\overline{\gamma} = \operatorname{lead}(f)$, and $\operatorname{coef}_\gamma(h) = \operatorname{lc}(f)$ for this $\gamma$.
   - (ii) If $f$ is homogeneous of degree $d$, then $\gamma_1 + 2\gamma_2 + \cdots + n\gamma_n = d$ for all $\gamma \in \operatorname{supp} h$.
:::

## 직관

$x^2 + y^2 = (x + y)^2 - 2xy$처럼, 두 수의 대칭인 식은 합과 곱만 알면 계산할 수 있습니다. 이 정리는 부정원이 몇 개이든 같은 일이 된다고 말합니다. 대칭다항식의 환은 $\mathfrak{e}_1, \dots, \mathfrak{e}_n$을 새 부정원처럼 쓰는 다항식환과 같습니다.

증명은 그대로 계산법입니다. 대칭다항식 $f$에서 사전식 순서로 가장 큰 항 $cX^\beta$를 봅니다. $f$가 대칭이므로 지수를 큰 것부터 늘어놓은 단항식이 $f$에 함께 나타나고, 따라서 가장 큰 항의 지수 $\beta$는 이미 큰 것부터 늘어서 있습니다. 이런 $\beta$를 선두 지수로 갖는 기본대칭다항식의 곱이 꼭 하나 있습니다. $\mathfrak{e}_k$를 한 번 곱할 때마다 처음 $k$개의 자리가 $1$씩 커지므로, 이웃한 자리의 차 $\beta_k - \beta_{k+1}$만큼 $\mathfrak{e}_k$를 곱하면 됩니다. 그 곱의 $c$배를 빼면 가장 큰 항이 사라지고, 남은 것도 대칭다항식이므로 되풀이합니다.

단항식 순서가 정렬 순서라는 것이 이 되풀이가 끝난다는 근거입니다. 유일성은 서로 다른 곱 $\mathfrak{e}^\gamma$의 선두 지수가 서로 달라서, 더해도 가장 큰 항이 지워지지 않는다는 데서 나옵니다.

## 증명

:::idea
존재는 사전식 순서에 관한 선두 지수에 대한 초한 귀납법으로, 유일성은 선두 지수가 서로 다른 다항식의 합은 영이 아니라는 사실로 보인다.
:::

:::hint
$\operatorname{lead}(f) = \beta$이고 $\beta_i < \beta_{i+1}$이라면, $i$와 $i + 1$을 맞바꾸었을 때 어떤 항이 $f$에 나타나야 하나요?
:::

:::proof
"기본대칭 (6)"은 [[elementary-symmetric-polynomials|기본대칭다항식]]의 (6), "대입 (8)"은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8), "선두 (2)"는 [[leading-exponent|선두 지수와 선두계수]]의 (2)를 뜻한다. $\preceq_{\mathrm{lex}}$는 [[standard-monomial-orders|사전식 순서와 차수 순서]]의 (1)에 의해 단항식 순서이므로 선두에 관한 진술을 쓸 수 있다.

**1의 증명.** $\beta = \operatorname{lead}(f)$라 하고 $\beta_i < \beta_{i+1}$인 $i$가 있다고 하자. $\sigma$를 $i$와 $i + 1$을 맞바꾸고 나머지를 그대로 두는 전단사라 하면 $\sigma^{-1} = \sigma$이다. $\delta = \beta \circ \sigma^{-1}$은 $i$번째 성분이 $\beta_{i+1}$, $i + 1$번째 성분이 $\beta_i$이고 나머지 성분은 $\beta$와 같다. 기본대칭 (2)의 (ii)에 의해 $\operatorname{coef}_\delta(f) = \operatorname{coef}_\beta(f) \ne 0$이므로 $\delta \in \operatorname{supp} f$이다. 그런데 $\beta$와 $\delta$가 처음으로 다른 자리는 $i$이고 $\beta_i < \beta_{i+1} = \delta_i$이므로 $\beta \prec_{\mathrm{lex}} \delta$이다. 이것은 $\beta$가 $\operatorname{supp} f$의 최대 원소라는 것과 어긋난다.

**2의 증명.** (가) 다항식 $g_1$, $g_2$의 선두계수가 모두 $1$이면, $1 \cdot 1 = 1 \ne 0$이므로 선두 (3)의 (ii)에 의해 $g_1g_2 \ne 0$이고 $\operatorname{lead}(g_1g_2) = \operatorname{lead}(g_1) + \operatorname{lead}(g_2)$, $\operatorname{lc}(g_1g_2) = 1$이다. 상수 다항식 $1$은 선두 지수가 $\mathbf{0}$이고 선두계수가 $1$이다(선두 (1)). 따라서 인수의 개수에 대한 귀납으로, 선두계수가 $1$인 다항식의 유한 열의 곱은(빈 곱도) 영이 아니고 선두계수가 $1$이며, 그 선두 지수는 인수들의 선두 지수의 합이다.

기본대칭 (6)에 의해 $\mathfrak{e}_k$($1 \le k \le n$)의 선두계수는 $1$이고, 선두 지수는 처음 $k$개의 성분이 $1$이고 나머지 성분이 $0$인 지수 벡터이다. $\mathfrak{e}^\gamma$은 $\mathfrak{e}_k$를 $\gamma_k$번씩 곱한 것이므로 (가)에 의해 $\operatorname{lc}(\mathfrak{e}^\gamma) = 1$이고, $\operatorname{lead}(\mathfrak{e}^\gamma)$의 $j$번째 성분은 $k \ge j$인 $k$에서 $\gamma_k$를 모두 더한 것이다. 이것은 $\overline{\gamma}_j$이다.

기본대칭 (1)에 의해 $\mathfrak{e}_k$는 $k$차 동차다항식이다. [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)에 의해 동차다항식의 곱은 차수를 더한 차수의 동차다항식이고 $1$은 $0$차 동차다항식이므로, $\mathfrak{e}^\gamma$은 $\gamma_1 + 2\gamma_2 + \cdots + n\gamma_n$차 동차다항식이다.

$1 \le k < n$이면 $\overline{\gamma}_k - \overline{\gamma}_{k+1} = \gamma_k \ge 0$이고, $n \ge 1$이면 $\overline{\gamma}_n = \gamma_n$이다. 첫째 식에 의해 $\overline{\gamma}$는 약하게 감소한다. 두 식에 의해 $\gamma$는 $\overline{\gamma}$에서 정해지므로 대응은 단사이다. $\beta$가 약하게 감소하는 지수 벡터라 하자. $1 \le k < n$에서 $\gamma_k = \beta_k - \beta_{k+1}$, $\gamma_n = \beta_n$으로 두면 $\gamma$는 지수 벡터이고, $\gamma_k + \cdots + \gamma_n = \beta_k$이므로 $\overline{\gamma} = \beta$이다. 따라서 대응은 전사이다. $n = 0$이면 두 집합은 모두 $\{\mathbf{0}\}$이다.

**3의 증명.** *존재.* 영다항식은 $h = 0$으로 쓰인다. [[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서이다]]의 (1)에 의해 $(\mathbb{Z}_{\ge 0}^n, \preceq_{\mathrm{lex}})$는 정렬집합이다. $\beta \in \mathbb{Z}_{\ge 0}^n$에 대한 문장 "$\operatorname{lead}(f) = \beta$인 영이 아닌 모든 대칭다항식 $f$는 어떤 $h \in P$에서 $f = h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이다"를 [[transfinite-induction|초한 귀납법]]의 (1)로 증명한다.

$\beta$를 정하고, $\beta' \prec_{\mathrm{lex}} \beta$인 모든 $\beta'$에서 문장이 참이라 하자. $f$가 영이 아닌 대칭다항식이고 $\operatorname{lead}(f) = \beta$라 하고 $c = \operatorname{lc}(f)$로 두자. (1)에 의해 $\beta$는 약하게 감소하고, (2)에 의해 $\overline{\gamma} = \beta$인 $\gamma$가 하나 있다. $g = f - c\,\mathfrak{e}^\gamma$이라 하자. (2)에 의해 $\operatorname{coef}_\beta(\mathfrak{e}^\gamma) = 1$이고, $\beta \prec_{\mathrm{lex}} \delta$이면 $\operatorname{coef}_\delta(\mathfrak{e}^\gamma) = 0$이다. 따라서 $\operatorname{coef}_\beta(g) = c - c = 0$이고, $\beta \prec_{\mathrm{lex}} \delta$이면 $\operatorname{coef}_\delta(g) = 0$이다. 그러므로 $g = 0$이거나 $\operatorname{lead}(g) \prec_{\mathrm{lex}} \beta$이다. 기본대칭 (3)에 의해 $\mathfrak{e}^\gamma$은 대칭다항식이고, 기본대칭 (2)의 (i)에 의해 $g$도 대칭다항식이다. 귀납 가정에 의해(또는 $g = 0$이면 $h_1 = 0$으로) $g = h_1(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$인 $h_1 \in P$가 있다. $h = h_1 + cX^\gamma$이라 하면 대입 (8)의 (i)에 의해 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n) = g + c\,\mathfrak{e}^\gamma = f$이다.

*유일성.* 먼저 다음을 보인다.

(나) $h \in P$이고 $h \ne 0$이면 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n) \ne 0$이고, 그 선두 지수와 선두계수는 $\overline{\gamma}$($\gamma \in \operatorname{supp} h$) 가운데 최대인 것과 그 $\gamma$에서의 $\operatorname{coef}_\gamma(h)$이다.

대입 (8)에 의해 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n) = \sum_{\gamma \in \operatorname{supp} h} \operatorname{coef}_\gamma(h)\,\mathfrak{e}^\gamma$이다. $\gamma \in \operatorname{supp} h$이고 $c_\gamma = \operatorname{coef}_\gamma(h)$라 하자. $c_\gamma \ne 0$이므로 상수 다항식 $c_\gamma$의 선두 지수는 $\mathbf{0}$, 선두계수는 $c_\gamma$이고, $c_\gamma \cdot 1 \ne 0$이므로 선두 (3)의 (ii)와 (2)에 의해 $c_\gamma \mathfrak{e}^\gamma \ne 0$, $\operatorname{lead}(c_\gamma \mathfrak{e}^\gamma) = \overline{\gamma}$, $\operatorname{lc}(c_\gamma \mathfrak{e}^\gamma) = c_\gamma$이다. (2)에 의해 $\gamma \ne \gamma'$이면 $\overline{\gamma} \ne \overline{\gamma'}$이다. $\operatorname{supp} h$는 공집합이 아닌 유한집합이므로 선두 (2)의 (ii)에 의해 (나)가 성립한다.

이제 $h, h_0 \in P$이고 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n) = h_0(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이라 하자. 대입 (8)의 (i)에 의해 $(h - h_0)(\mathfrak{e}_1, \dots, \mathfrak{e}_n) = 0$이고, (나)에 의해 $h - h_0 = 0$이다.

**4의 증명.** 이 함수는 대입 (8)의 (i)에 의해 환 준동형이고, 기본대칭 (3)에 의해 값은 대칭다항식이며, 기본대칭 (2)의 (i)에 의해 대칭다항식 전체는 부분환이다. (3)은 이 함수가 대칭다항식 전체로 가는 전단사라는 뜻이다. $0$을 보내면 $0$이므로 마지막 문장이 나온다.

**5의 증명.** (i) $P' = S[X_1, \dots, X_n]$이라 하고, $\varphi$의 계수 사상 $P \to P'$을 $\theta$, 상수 다항식을 대응시키는 함수를 $\kappa : R \to P$, $\kappa' : S \to P'$이라 하자. 대입 (3)에 의해 $\theta$는 $1$을 $1$로 보내는 환 준동형이고 $\theta \circ \kappa = \kappa' \circ \varphi$이다. $f = h^\kappa(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이므로 대입 (5)와 (3)에 의해
$$
\begin{aligned}
\theta(f) &= h^{\theta \circ \kappa}(\theta(\mathfrak{e}_1), \dots, \theta(\mathfrak{e}_n)) \\
&= (h^{\varphi})^{\kappa'}(\theta(\mathfrak{e}_1), \dots, \theta(\mathfrak{e}_n))
\end{aligned}
$$
이다. 기본대칭 (4)의 (iii)에 의해 $\theta(\mathfrak{e}_k)$는 $P'$의 $k$번째 기본대칭다항식이므로, 오른쪽은 $h^\varphi(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이다.

(ii) 대입 (7)에 의해 $f \in R_0[X_1, \dots, X_n]$이고, 기본대칭 (2)의 (ii)는 계수만의 조건이므로 $f$는 $R_0[X_1, \dots, X_n]$의 원소로도 대칭다항식이다. (3)을 $R_0$에 쓰면 $f = h_0(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$인 $h_0 \in R_0[X_1, \dots, X_n]$이 있다. 포함 함수 $R_0 \to R$에 (i)을 쓰면 이 등식은 $P$에서도 성립한다. (3)의 유일성에 의해 $h = h_0$이다.

**6의 증명.** (i) (나)와, $\gamma$에 $\overline{\gamma}$를 대응시키는 함수가 단사라는 (2)에서 나온다.

(ii) $\gamma$마다 $w(\gamma) = \gamma_1 + 2\gamma_2 + \cdots + n\gamma_n$으로 쓰자. $w(\gamma) \ne d$이면 $\gamma$에서의 계수가 $\operatorname{coef}_\gamma(h)$이고 $w(\gamma) = d$이면 $0$인 다항식을 $h_1$이라 하고 $h_0 = h - h_1$, $f_0 = h_0(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$, $f_1 = h_1(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$이라 하자. $f = f_0 + f_1$이다. (2)에 의해 $f_0$은 $d$차 동차다항식의 합이므로 $d$차 동차다항식이고, $f$도 그러하므로 $f_1 = f - f_0$도 그렇다. 한편 $f_1$은 차수가 $d$가 아닌 동차다항식 $\operatorname{coef}_\gamma(h_1)\,\mathfrak{e}^\gamma$의 합이므로, $|\delta| = d$인 모든 $\delta$에서 $\operatorname{coef}_\delta(f_1) = 0$이다. 그러므로 $f_1 = 0$이고 (4)에 의해 $h_1 = 0$이다. 이것은 모든 $\gamma \in \operatorname{supp} h$에서 $w(\gamma) = d$라는 뜻이다.
:::

:::remark[구하는 방법]
(3)의 존재 증명은 $h$를 구하는 절차이다. $f \ne 0$이면 $\beta = \operatorname{lead}(f)$, $c = \operatorname{lc}(f)$를 읽고
$$
c\,\mathfrak{e}_1^{\beta_1 - \beta_2} \mathfrak{e}_2^{\beta_2 - \beta_3} \cdots \mathfrak{e}_{n-1}^{\beta_{n-1} - \beta_n} \mathfrak{e}_n^{\beta_n}
$$
을 $f$에서 뺀다. 남은 것이 영다항식이 될 때까지 되풀이하면, 뺀 것을 모두 더한 식이 $h$에 $\mathfrak{e}_1, \dots, \mathfrak{e}_n$을 대입한 꼴이다. 한 번 뺄 때마다 선두 지수가 작아지므로, [[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서이다]]의 (3)에 의해 절차는 유한 번에 끝난다.
:::

## 예시와 반례

:::example[세제곱의 합]
$n = 3$이고 $f = X^3 + Y^3 + Z^3$이라 합시다. 선두 지수는 $(3, 0, 0)$이므로 $\mathfrak{e}_1^3$을 뺍니다.
$$
\begin{aligned}
f - \mathfrak{e}_1^3 = {}&-3(X^2Y + X^2Z + XY^2 \\
&\ + XZ^2 + Y^2Z + YZ^2) \\
&- 6XYZ
\end{aligned}
$$
남은 것의 선두 지수는 $(2, 1, 0)$, 선두계수는 $-3$이므로 $-3\,\mathfrak{e}_1\mathfrak{e}_2$를 뺍니다. $\mathfrak{e}_1\mathfrak{e}_2$는 괄호 안의 여섯 항의 합에 $3XYZ$를 더한 것이므로 $-6XYZ + 9XYZ = 3XYZ = 3\mathfrak{e}_3$이 남습니다. 따라서
$$
X^3 + Y^3 + Z^3 = \mathfrak{e}_1^3 - 3\mathfrak{e}_1\mathfrak{e}_2 + 3\mathfrak{e}_3
$$
이고 $h = X_1^3 - 3X_1X_2 + 3X_3$입니다. 세 지수 $(3,0,0)$, $(1,1,0)$, $(0,0,1)$에서 $\gamma_1 + 2\gamma_2 + 3\gamma_3$은 모두 $3$입니다((6)의 (ii)).
:::

:::example[두 부정원씩 더한 것의 곱]
$n = 3$일 때 $f = (X + Y)(Y + Z)(Z + X)$는 대칭다항식이고, 선두 지수는 $(2, 1, 0)$, 선두계수는 $1$입니다. $\mathfrak{e}_1\mathfrak{e}_2$를 뺍니다. $f$를 전개하면 $X^2Y$ 꼴의 여섯 항과 $2XYZ$이고 $\mathfrak{e}_1\mathfrak{e}_2$는 같은 여섯 항과 $3XYZ$이므로 $f = \mathfrak{e}_1\mathfrak{e}_2 - \mathfrak{e}_3$입니다.
:::

:::counterexample[거듭제곱의 합으로는 정수 계수로 쓸 수 없는 경우]
$\mathbb{Z}[X, Y]$에서 $p_1 = X + Y$, $p_2 = X^2 + Y^2$이라 하면 $2XY = p_1^2 - p_2$입니다. 그러나 $XY = h(p_1, p_2)$인 정수 계수 다항식 $h$는 없습니다. 있다고 하고 계수를 $\mathbb{Z}_2$로 옮기면 $\mathbb{Z}_2[X, Y]$에서 $p_2 = p_1^2$이므로 $XY$는 $X + Y$에 관한 한 변수 다항식의 값이 됩니다. $X$와 $Y$ 자리에 모두 $X$를 대입하면 $X + Y$는 $0$이 되어 그 값은 상수이고, $XY$는 $X^2$이 되어 어긋납니다. $p_1$, $p_2$의 선두계수도 $1$이지만, $p_1^i p_2^j$의 선두 지수는 $(i + 2j, 0)$뿐이라 $XY$의 선두 지수 $(1, 1)$을 만들지 못합니다. 기본대칭다항식의 곱은 (2)에 의해 약하게 감소하는 모든 지수를 선두 지수로 낼 수 있습니다.
:::

:::counterexample[대칭다항식을 더 넣으면 한 가지가 아닌 경우]
$n = 2$일 때 $\mathfrak{e}_1$, $\mathfrak{e}_2$에 $p_2 = X^2 + Y^2$을 더해 셋으로 쓰면, $p_2$는 셋째 것 그대로이기도 하고 $\mathfrak{e}_1^2 - 2\mathfrak{e}_2$이기도 합니다. $h_1 = X_3$과 $h_2 = X_1^2 - 2X_2$는 서로 다른 다항식이지만 $(\mathfrak{e}_1, \mathfrak{e}_2, p_2)$를 대입하면 같습니다. (3)의 유일성은 $\mathfrak{e}_1, \dots, \mathfrak{e}_n$만 쓸 때의 것입니다.
:::

## 확인 질문

:::check[$X^2Y^2 + X^2Z^2 + Y^2Z^2$을 기본대칭다항식으로 쓰면?]
선두 지수가 $(2, 2, 0)$이므로 $\overline{\gamma} = (2, 2, 0)$인 $\gamma = (0, 2, 0)$을 써서 $\mathfrak{e}_2^2$을 뺍니다. $\mathfrak{e}_2^2$은 주어진 식에 $2(XY \cdot XZ + XY \cdot YZ + XZ \cdot YZ) = 2XYZ(X + Y + Z)$를 더한 것이므로 답은 $\mathfrak{e}_2^2 - 2\mathfrak{e}_1\mathfrak{e}_3$입니다.
:::

:::check[부정원이 셋인 대칭다항식의 사전식 순서에 관한 선두 지수가 $(2, 0, 1)$일 수 있는가?]
없습니다. (1)에 의해 선두 지수는 약하게 감소하는데 둘째 성분 $0$이 셋째 성분 $1$보다 작습니다. $X^2Z$가 나타나는 대칭다항식에는 $Y$와 $Z$를 맞바꾼 $X^2Y$도 같은 계수로 나타나고, 그 지수 $(2, 1, 0)$이 더 큽니다.
:::
