---
title: 수체의 정수환에서 아이디얼의 소거와 나눔
title_en: Cancellation and Divisibility of Ideals in a Ring of Integers
aliases: [아이디얼의 소거, 품으면 나눈다, 아이디얼의 나눔, cancellation law for ideals, to contain is to divide, some power of an ideal is principal]
kind: theorem
field: number-theory
msc: ["11R04", "11R29"]
level: undergrad
summary: "수체의 정수환의 영이 아닌 아이디얼은 어떤 거듭제곱이 주 아이디얼이다. 그래서 어떤 아이디얼을 곱하면 주 아이디얼이 되고, 아이디얼의 곱에서 영이 아닌 아이디얼을 소거할 수 있으며, J 가 I 를 품는 것은 J 가 I 를 나눈다는 것과 같다. 류가 유한 개라는 것과 비둘기집 원리에서 나온다."
requires: [number-field, ring-of-integers-of-a-number-field, integral-basis, norm-of-an-ideal, ideal-classes-are-finite, ideal, product-of-ideals, product-of-finitely-many-ideals, quotient-ring, integral-domain, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, pigeonhole-principle, finite-set, number-of-elements-is-unique, equivalence-classes-equal-iff-related, quadratic-field, cancellation-and-divisibility-of-ideals, failure-in-z-sqrt-minus-3, ideal-norm-examples]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "9장 Ideals in a Number Ring, J⁻¹ 의 정의와 Lemma 52 p.53, Lemma 53 과 증명 p.54; 10장 Some Structure Theory for Ideals in a Number Ring, Proposition 57 pp.57–58, 'I divides J' 의 정의 p.58; 12장 Ideal-Class Group and the Class Number, Proposition 68 과 증명 p.66"
    checked: original
    note: "Proposition 68 은 (4)와 같은 결론이다. 출처는 α 를 I 의 영이 아닌 원소라 하고 (β)I 가 (α) 에 포함되는 β 전체를 J 로 둔다. IJ 가 (α) 가 아니면 소 아이디얼 P 의 역 P⁻¹ 의 원소로 정수환에 들지 않는 것(Lemma 52)이 J 를 J 안으로 보내게 되어 모순이라는 것이다. PP⁻¹ 이 정수환이라는 Lemma 53 은 유일 인수분해에 쓰이고, Proposition 57 은 유일 인수분해에서 (6)을 얻는다. 이 항목은 류가 유한 개라는 것에서 (3)과 (4)를 얻고, (5)와 (6)은 유일 인수분해보다 먼저 온다. Lemma 53 과 Proposition 68 의 증명에서 원소가 정수 행렬의 고윳값이라 대수적 정수라는 논법은 (2)의 증명에서 수체의 정수환의 (7)의 (i)을 쓰는 것과 같은 논법이다. p.58 은 (6)의 L 을 몫 J/I 라 부른다. '품는 아이디얼에서 몫 찾기'의 L 이 그것이다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Theorem 3.1.8 과 Definition 3.1.9 p.44, Theorem 3.1.8 의 증명 pp.45–46"
    checked: original
    note: "Theorem 3.1.8 은 분수 아이디얼 전체가 군을 이룬다는 것이고, 소거는 그 군의 성질로 나온다. Definition 3.1.9 는 I ⊇ J 를 I 가 J 를 나눈다는 말의 정의로 삼는다. 이 항목은 J = IL 인 L 이 있다는 것을 정의로 삼고 (6)에서 두 조건이 같음을 보인다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Unique factorization works 절, example [What went wrong if 𝒜 is not integrally closed?] alg-NT/dedekind.tex:304–316; Fractional ideals 절, Theorem [Fractional ideals form a group] :596–602"
    checked: original
    note: "304–316행의 예는 √−3 의 정수 계수 일차결합으로 된 환에서 2 와 1 + √−3 이 생성한 소 아이디얼 𝔭 가 𝔭² = (2)𝔭 를 만족하지만 𝔭 ≠ (2) 라는 것이다. '정수환보다 작은 부분환에서는 소거가 안 될 수 있다'와 같은 환, 같은 아이디얼이다. 출처는 분해가 하나가 아니라는 말로, 이 항목은 소거가 안 된다는 말로 적는다. 596–602행의 정리는 분수 아이디얼이 곱에 관하여 군을 이룬다는 것으로, 소거는 거기에서 나온다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/RingTheory/DedekindDomain/Ideal/Basic.lean:393–407, Ideal.dvd_iff_le"
    checked: original
    note: "데데킨트 정역의 아이디얼에서 나누는 것과 품는 것이 같다는 정리로, (6)에 해당한다. 출처는 분수 아이디얼의 역을 곱해 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체는 [[number-field|수체]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. 아이디얼과 주 아이디얼은 [[ideal|아이디얼]], 두 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]], 거듭제곱 $I^k$는 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이고, $\gamma I$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]], $\mathcal{I}_K$와 $\sim$는 [[ideal-classes-are-finite|정수환의 아이디얼의 류는 유한 개이다]]의 것이다.

$K$는 수체이고, 아이디얼은 모두 $\mathcal{O}_K$의 아이디얼이다.

**정의.** 아이디얼 $I$, $J$에 대하여 $I = JL$인 아이디얼 $L$이 있을 때 **아이디얼 $J$가 아이디얼 $I$를 나눈다**(divides)고 한다. 이 관계에는 기호를 두지 않는다.

다음이 성립한다. $I \in \mathcal{I}_K$, 곧 $I$는 $\{0\}$이 아닌 아이디얼이고, $J$와 $L$은 아이디얼이다.

1. (곱해도 그대로인 아이디얼) $IJ = I$이면 $J = \mathcal{O}_K$이다.
2. (원소 배와 비교) $\alpha \in \mathcal{O}_K$이고 $\alpha \ne 0$이며 $\alpha I = IJ$이면 $J = \alpha\mathcal{O}_K$이다.
3. (주 아이디얼인 거듭제곱) $I^k$가 주 아이디얼인 자연수 $k$가 있다.
4. (곱해서 주 아이디얼로) $II' = \gamma\mathcal{O}_K$인 $I' \in \mathcal{I}_K$와 $0$이 아닌 $\gamma \in \mathcal{O}_K$가 있다.
5. (소거) $IJ \subseteq IL$인 것은 정확히 $J \subseteq L$일 때이고, $IJ = IL$인 것은 정확히 $J = L$일 때이다.
6. (품으면 나눈다) $I$가 $J$를 나누는 것은 정확히 $J \subseteq I$일 때이다. 이때 $J = IL$인 아이디얼 $L$은 하나뿐이다. $J \ne \{0\}$이면 $L \ne \{0\}$이고, $L = \mathcal{O}_K$인 것은 정확히 $J = I$일 때이다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, 위의 "나눈다"는 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 것과 같다.
:::

:::english
Number fields, the ring of integers $\mathcal{O}_K$, ideals and their products and powers, $\gamma I$, the set $\mathcal{I}_K$ of nonzero ideals and the relation $\sim$ are as in the corresponding entries. $K$ is a number field and all ideals are ideals of $\mathcal{O}_K$.

**Definition.** An ideal $J$ **divides** an ideal $I$ if $I = JL$ for some ideal $L$.

Let $I \in \mathcal{I}_K$, that is, $I$ is a nonzero ideal, and let $J$ and $L$ be ideals.

1. (Multiplication that changes nothing) If $IJ = I$, then $J = \mathcal{O}_K$.
2. (Comparison with a multiple) If $\alpha \in \mathcal{O}_K$, $\alpha \ne 0$ and $\alpha I = IJ$, then $J = \alpha\mathcal{O}_K$.
3. (A principal power) There is a positive integer $k$ such that $I^k$ is principal.
4. (Making a product principal) There are $I' \in \mathcal{I}_K$ and a nonzero $\gamma \in \mathcal{O}_K$ with $II' = \gamma\mathcal{O}_K$.
5. (Cancellation) $IJ \subseteq IL$ exactly when $J \subseteq L$, and $IJ = IL$ exactly when $J = L$.
6. (To contain is to divide) $I$ divides $J$ exactly when $J \subseteq I$. In that case there is only one ideal $L$ with $J = IL$. If $J \ne \{0\}$, then $L \ne \{0\}$; and $L = \mathcal{O}_K$ exactly when $J = I$.
7. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$, then "divides" has the same meaning as for ideals of the quadratic ring of integers.
:::

## 직관

정수의 곱셈에서는 $0$이 아닌 수를 소거할 수 있고, $a$의 배수가 모두 $b$의 배수이면 $b$가 $a$를 나눕니다. 정수환의 원소로는 인수분해가 잘 되지 않을 수 있지만, 아이디얼의 곱셈에서는 이 두 가지가 다시 살아납니다. 이 항목이 그것을 보입니다.

$I$가 주 아이디얼 $\gamma\mathcal{O}_K$라면 소거는 쉽습니다. $\gamma$로 나누면 되니까요. 그러니 어떤 $I$에든 알맞은 $I'$을 곱해 주 아이디얼을 만들 수 있으면 충분합니다. $I'$을 어디서 찾을까요? 류가 유한 개라는 사실이 답을 줍니다. $I, I^2, I^3, \dots$ 가운데 두 개는 같은 류에 들어야 합니다. 두 거듭제곱이 수를 곱해 옮겨진다면, 그 사이의 거듭제곱 $I^k$는 주 아이디얼일 수밖에 없습니다. 그러면 $I' = I^{k-1}$이면 됩니다.

조심할 점이 있습니다. "두 거듭제곱이 옮겨지면 그 사이는 주 아이디얼"이라고 할 때 벌써 소거를 쓰고 싶어집니다. 아직 소거를 모르므로, 그 자리에서 쓰는 특별한 꼴 (1)과 (2)를 $\mathbb{Z}$-기저와 행렬식으로 먼저 보입니다.

## 증명

:::idea
차례는 (1), (2), (3), (4), (5), (6)입니다. (1)은 $I$의 $\mathbb{Z}$-기저를 $J$의 원소를 계수로 하는 일차결합으로 다시 쓰고, 행렬식이 $0$이라는 등식을 $J$로 나눈 몫환에서 읽습니다. (2)는 $\alpha$로 나눈 원소들이 정수환에 든다는 것을 보인 뒤 (1)로 돌립니다. (3)은 비둘기집 원리와 (2)입니다. 나머지는 주 아이디얼을 곱해 소거하는 계산입니다.
:::

:::hint
(1)에서 $\beta_1, \dots, \beta_n$이 $I$의 $\mathbb{Z}$-기저이면 $\beta_k = \sum_j c_{k,j}\beta_j$인 $c_{k,j} \in J$가 있습니다. 행렬 $I_n - (c_{k,j})$의 행렬식은 얼마일까요? 그 행렬식을 전개하면 $1$과 $J$의 원소의 합이 됩니다.
:::

:::hint
(3)에서 $i < j$이고 $\alpha I^i = \beta I^j$이면 $\alpha I^i = I^i \cdot (\beta I^{j-i})$입니다. (2)를 어느 아이디얼에 쓰면 될까요?
:::

:::proof
$\mathcal{O} = \mathcal{O}_K$로 쓰고 $K$의 차수를 $n$이라 하자. 정수환의 아이디얼과 노름의 (2)의 (iv)에 있는 $(\gamma\mathcal{O})I = \gamma I$, $(\gamma I)J = \gamma(IJ)$와 "$\gamma \ne 0$이면 $\gamma I \subseteq \gamma J$인 것은 정확히 $I \subseteq J$일 때"를 되풀이해 쓴다. $I$나 $J$가 $\{0\}$이면 $\mathcal{O}$가 정역이므로 $\gamma\{0\} = \{0\}$이고 $\gamma I = \{0\}$인 것은 $I = \{0\}$일 때뿐이어서, 이 등식과 동치는 이때도 성립한다.

**(1)** $IJ = I$라 하자. [[integral-basis|정수 기저의 존재]]의 (5)에 의해 $I$의 $\mathbb{Z}$-기저 $\beta_1, \dots, \beta_n$이 있고, 이것은 $K$의 기저이다. 집합
$$
H = \Bigl\{ \sum_{j=1}^{n} c_j \beta_j : c_1, \dots, c_n \in J \Bigr\}
$$
를 보자. $J$가 아이디얼이므로 $H$는 $\mathcal{O}$의 아이디얼이다. $x \in I$, $y \in J$이면 $x = \sum_j \iota(m_j)\beta_j$인 정수 $m_j$가 있고 $xy = \sum_j (\iota(m_j)y)\beta_j \in H$이다. 아이디얼의 곱의 (1)에 의해 $IJ \subseteq H$이다. 따라서 모든 $k$에서 $\beta_k \in I = IJ \subseteq H$이고,
$$
\beta_k = \sum_{j=1}^{n} c_{k,j}\,\beta_j
$$
인 $c_{k,j} \in J$가 있다. 이것을 $(k, j)$ 성분으로 하는 행렬을 $C$라 하고, $\beta_1, \dots, \beta_n$을 성분으로 하는 $K^n$의 원소를 $b$라 하면 $(I_n - C)b = 0$이다. $b \ne 0$이므로 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)의 (ㄱ)에 의해 $\det(I_n - C) = 0$이다. 이 값은 환 $\mathcal{O}$에서 계산한 행렬식과 같다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)를 포함 함수 $\mathcal{O} \to K$에 쓴다).

$J \ne \mathcal{O}$라고 하자. 그러면 [[quotient-ring|몫환]]의 (4), (5)에 의해 $\mathcal{O}/J$는 단위원 $1 + J$를 갖는 가환환이고 표준 준동형 $\pi : \mathcal{O} \to \mathcal{O}/J$는 $\pi(1) = 1 + J$이다. $C$의 성분은 모두 $J$에 들므로 $\pi$로 성분마다 옮긴 $I_n - C$는 $\mathcal{O}/J$ 위의 단위행렬이다. 가환환 위의 행렬식의 (4)와 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해
$$
\begin{aligned}
0 + J &= \pi(\det(I_n - C)) \\
&= \det \pi(I_n - C) = 1 + J
\end{aligned}
$$
이다. 곧 $1 \in J$이고 $J = \mathcal{O}$이므로 가정과 어긋난다. 따라서 $J = \mathcal{O}$이다.

**(2)** 먼저 $J \subseteq \alpha\mathcal{O}$를 보이자. $y \in J$이고 $z = \alpha^{-1}y \in K$라 하자. $x \in I$이면 $xy \in IJ = \alpha I$이므로 $zx = \alpha^{-1}(xy) \in I$이다. 특히 $I$의 $\mathbb{Z}$-기저 $\beta_1, \dots, \beta_n$에 대하여 $z\beta_k$는 모두 $\beta_1, \dots, \beta_n$의 정수 계수 일차결합이다. 수체의 정수환의 (7)의 (i)에 의해 $z \in \mathcal{O}$이고, $y = \alpha z \in \alpha\mathcal{O}$이다.

$J' = \{x \in \mathcal{O} : \alpha x \in J\}$는 아이디얼이고, $J \subseteq \alpha\mathcal{O}$이므로 $\alpha J' = J$이다. 따라서
$$
\alpha I = IJ = I(\alpha J') = \alpha(IJ')
$$
이고 $I = IJ'$이다. (1)에 의해 $J' = \mathcal{O}$이고 $J = \alpha\mathcal{O}$이다.

**(3)** 아이디얼의 유한 곱과 거듭제곱의 (10)에 의해 모든 자연수 $k$에서 $I^k \in \mathcal{I}_K$이다. 정수환의 아이디얼의 류는 유한 개이다의 (6)에 의해 류 전체의 집합은 유한집합이다. 그 원소의 개수를 $N$이라 하면 $k$에 $[I^k]$를 대응시키는 함수 $\{1, \dots, N + 1\} \to \mathcal{I}_K / {\sim}$는 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 단사가 아니다. 따라서 $i < j$이고 $[I^i] = [I^j]$인 자연수 $i$, $j$가 있고, [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $I^i \sim I^j$이다. $0$이 아닌 $\alpha, \beta \in \mathcal{O}$가 있어 $\alpha I^i = \beta I^j$이다. $k = j - i$로 두면 $I^j = I^i I^k$이므로
$$
\alpha I^i = \beta(I^i I^k) = I^i (\beta I^k)
$$
이다. (2)를 $I^i$와 아이디얼 $\beta I^k$에 쓰면 $\beta I^k = \alpha\mathcal{O}$이다. $\alpha \in \beta I^k$이므로 $\alpha = \beta\gamma$인 $\gamma \in I^k$가 있고, $\beta I^k = \beta(\gamma\mathcal{O})$에서 $I^k = \gamma\mathcal{O}$이다.

**(4)** (3)의 $k$로 $I' = I^{k-1}$이라 하자. 아이디얼의 유한 곱과 거듭제곱의 (8)의 (i)과 (10)에 의해 $II' = I^k$이고 $I' \in \mathcal{I}_K$이다. $k = 1$이면 $I' = \mathcal{O}$이다. $I^k = \gamma\mathcal{O}$이고 $I^k \ne \{0\}$이므로 $\gamma \ne 0$이다.

**(5)** $J \subseteq L$이면 $IJ \subseteq IL$이다(아이디얼의 곱의 (4)의 (v)). 거꾸로 $IJ \subseteq IL$이라 하고 (4)의 $I'$과 $\gamma$를 잡자. 양쪽에 $I'$을 곱하면
$$
\begin{aligned}
\gamma J &= (I'I)J = I'(IJ) \\
&\subseteq I'(IL) = \gamma L
\end{aligned}
$$
이고, $\gamma \ne 0$이므로 $J \subseteq L$이다. 등호에 대한 것은 두 포함을 합친 것이다.

**(6)** $J = IL$이면 아이디얼의 곱의 (1)에 의해 $J \subseteq I$이다. 거꾸로 $J \subseteq I$라 하고 (4)의 $I'$과 $\gamma$를 잡자. $I'J \subseteq I'I = \gamma\mathcal{O}$이다. $L = \{x \in \mathcal{O} : \gamma x \in I'J\}$는 아이디얼이고 $\gamma L = I'J$이다. 따라서
$$
\begin{aligned}
\gamma(IL) &= I(\gamma L) = I(I'J) \\
&= (II')J = \gamma J
\end{aligned}
$$
이고 $IL = J$이다. $L$이 하나뿐이라는 것은 (5)이다. $L = \{0\}$이면 $J = \{0\}$이다. $L = \mathcal{O}$이면 $J = I$이고, 거꾸로 $J = I$이면 $IL = I$이므로 (1)에 의해 $L = \mathcal{O}$이다.

**(7)** 수체의 정수환의 (9)에 의해 $\mathcal{O}_K = \mathcal{O}_d$이고, 두 정의의 문장이 같다.
:::

## 예시와 반례

:::example[√−5 를 붙인 체에서 제곱하면 주 아이디얼인 것]
$K = \iota(\mathbb{Q})(\sqrt{-5})$에서 $P = \iota(2)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$는 주 아이디얼이 아니지만 $P^2 = \iota(2)\mathcal{O}_K$입니다([[ideal-norm-examples|아이디얼 노름의 예]]의 (2), (4)). (3)의 $k$로 $2$를 잡을 수 있고, (4)의 $I'$은 $P$ 자신, $\gamma$는 $\iota(2)$입니다.
:::

:::example[품는 아이디얼에서 몫 찾기]
같은 체에서 $1 + \sqrt{-5} \in P$이므로 $(1 + \sqrt{-5})\mathcal{O}_K \subseteq P$이고, (6)에 의해 $(1 + \sqrt{-5})\mathcal{O}_K = PL$인 $L$이 하나 있습니다. 증명을 따라가 봅시다. $I' = P$, $\gamma = \iota(2)$이므로 $L$은 $2x \in (1 + \sqrt{-5})P$인 $x$ 전체입니다. $(1 + \sqrt{-5})P$는 $2 + 2\sqrt{-5}$와 $-4 + 2\sqrt{-5}$로 생성되므로 $L$은 $1 + \sqrt{-5}$와 $-2 + \sqrt{-5}$로 생성되고, 두 생성원의 차가 $3$이므로 $L = \iota(3)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$입니다.
:::

:::counterexample[정수환보다 작은 부분환에서는 소거가 안 될 수 있다]
$K = \iota(\mathbb{Q})(\sqrt{-3})$의 정수환보다 작은 환 $A = \{a + b\sqrt{-3} : a, b \in \mathbb{Z}\}$와 그 아이디얼 $I = \iota(2)A + (1 + \sqrt{-3})A$를 봅시다([[failure-in-z-sqrt-minus-3|√−3 을 붙인 부분환에서의 실패]]). $I$는 $a + b$가 짝수인 원소 전체이므로 $I \ne \iota(2)A$입니다. $(1 + \sqrt{-3})^2 = -2 + 2\sqrt{-3} = 2(1 + \sqrt{-3}) - 4$이므로 $I \cdot I = \iota(2)I$입니다. 곧 $I \cdot I = I \cdot \iota(2)A$인데 $I$를 소거할 수 없습니다. (2)의 증명에서 $z \in \mathcal{O}$라고 한 단계가 깨집니다. $z = \frac{1 + \sqrt{-3}}{2}$는 $zI \subseteq I$이지만 $A$의 원소가 아닙니다.
:::

## 확인 질문

:::check[(1)에서 I 가 영 아이디얼이 아니어야 하는 까닭은 무엇일까요?]
$I = \{0\}$이면 모든 $J$에서 $IJ = \{0\} = I$이므로 $J$에 대해 아무것도 알 수 없습니다. 증명에서는 $b \ne 0$이라는 단계에 쓰입니다. $\mathbb{Z}$-기저 $\beta_1, \dots, \beta_n$이 $K$의 기저라서 $0$이 아닌 것입니다.
:::

:::check[(3)의 증명에서 두 류가 같다는 것으로부터 곧바로 소거하지 않은 까닭은 무엇일까요?]
$\alpha I^i = \beta I^i I^k$에서 $I^i$를 지우고 싶지만, 소거 (5)는 (4)에서, (4)는 (3)에서 나옵니다. 여기서 소거를 쓰면 증명이 제자리를 돕니다. (2)는 한쪽이 원소 배인 특별한 경우이고, (5)를 쓰지 않고 증명되었습니다.
:::

:::check[J 와 L 이 I 를 품고 IJ = IL 이면 J 와 L 은 같을까요?]
$I \ne \{0\}$이면 그렇습니다. $J$나 $L$이 $I$를 품는지는 상관없이 (5)에 의해 $J = L$입니다.
:::
