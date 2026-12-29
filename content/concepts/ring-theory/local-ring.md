---
title: 국소환과 소 아이디얼에서의 분수환
title_en: Local Rings and Localization at a Prime Ideal
aliases: [국소환, 잉여체, local ring, residue field, localization at a prime]
kind: definition
field: ring-theory
msc: ["13H99", "13B30"]
level: undergrad
summary: 가역원이 아닌 원소 전체가 아이디얼을 이루는 가환환을 국소환이라 한다. 그 아이디얼은 하나뿐인 극대 아이디얼이고, 소 아이디얼 P 바깥의 원소를 분모로 허락한 분수환 R_P 는 언제나 국소환이다.
requires: [ring, field, ideal, integral-domain, maximal-and-prime-ideals, quotient-ring, generated-submodule, product-of-finitely-many-ideals, radical-of-an-ideal, field-of-fractions, maximal-condition-on-submodules, monic-relation-of-an-endomorphism, nakayama-lemma, ring-of-fractions, ideals-of-a-ring-of-fractions, p-adic-integers, ideals-of-p-adic-integers]
sources:
  - ref: stacks-project-algebra
    loc: "절 Local rings, Definition 07BI, algebra.tex:3318–3334, R_𝔭 가 국소환이라는 것 algebra.tex:3336–3354, Lemma 00E9, algebra.tex:3373–3404"
    checked: original
    note: "출처의 정의는 'a ring with exactly one maximal ideal' 이고, 이 항목은 가역원이 아닌 원소 전체가 아이디얼인 것으로 정한다. 출처의 Lemma 00E9 는 국소환이라는 것, 극대 아이디얼 𝔪 이 있어 그 바깥의 원소가 모두 가역원이라는 것, 영환이 아니고 모든 x 에서 x 나 1 − x 가 가역원이라는 것 등이 서로 같다고 한다. 뒤의 둘이 (1)의 (라), (다)에 해당한다. 극대 아이디얼이 하나뿐이면 이 항목의 뜻에서 국소환이라는 방향은 가역원이 아닌 원소마다 그것을 품는 극대 아이디얼이 있어야 하므로, 이 항목은 극대 조건을 가정하여 (3)으로 증명한다. 이 항목의 뜻에서 국소환이면 출처의 뜻에서도 국소환이라는 방향은 (2)이고 가정이 더 없다. 잉여체라는 이름도 Definition 07BI 의 것이다. (4)의 앞부분은 출처가 R_𝔭 의 소 아이디얼을 보아 극대 아이디얼이 하나뿐이라고 하는 것을 가역원의 판정으로 바꾸어 보인 것이고, 잉여체를 R/𝔭 의 분수체와 같은 것으로 보는 문장도 같은 자리에 있다. (7)의 (i)은 그 바로 앞 문장 'A field is a local ring.' 이다. (5)는 나카야마 보조정리를 국소환에 옮긴 것이고, (6)은 정의에서 바로 증명했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 국소화와 국소환의 진술을 끝의 경우와 인용한 번호로 다시 따지고 출처 메모를 원문과 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이라 하자. 가역원과 $R^{\times}$는 [[field|가역원과 체]]의 것이고, 아이디얼과 진아이디얼은 [[ideal|아이디얼]]의 것, 극대 아이디얼과 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다.

**정의.** $R$의 가역원이 아닌 원소 전체의 집합 $R - R^{\times}$를 $\mathfrak{m}$이라 하자. $R$이 **국소환**(local ring)인 것은 정확히 $\mathfrak{m}$이 $R$의 아이디얼일 때이다. "$(R, \mathfrak{m})$이 국소환이다"는 $R$이 국소환이고 $\mathfrak{m} = R - R^{\times}$라는 뜻이다. 이때 몫환 $R/\mathfrak{m}$은 체이고((2)), 이것을 $R$의 **잉여체**(residue field)라 한다.

다음이 성립한다.

1. (판정) 다음은 서로 같다.
   - (가) $R$은 국소환이다.
   - (나) 가역원이 아닌 두 원소의 합은 언제나 가역원이 아니다.
   - (다) 모든 $a \in R$에서 $a$나 $1 - a$ 가운데 적어도 하나가 가역원이다.
   - (라) $R$의 진아이디얼 $I$가 있어 $I$에 속하지 않는 모든 원소가 가역원이다.

   (라)가 성립하면 $I = R - R^{\times}$이다.
2. (하나뿐인 극대 아이디얼) $(R, \mathfrak{m})$이 국소환이면 $\mathfrak{m}$은 $R$의 극대 아이디얼이고, $R$의 모든 진아이디얼은 $\mathfrak{m}$에 포함되며, $R$의 극대 아이디얼은 $\mathfrak{m}$뿐이다.
3. (극대 조건 아래의 역) $R$이 [[maximal-condition-on-submodules|극대 조건]]을 갖고 $R$의 극대 아이디얼이 정확히 하나이면 $R$은 국소환이다.
4. (소 아이디얼에서의 분수환) $P$가 $R$의 소 아이디얼이고 $R_P$가 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이라 하자. $(R_P, PR_P)$는 국소환이다. $a \in R$, $s \in R - P$에 대하여 $\frac{a}{s}$가 $R_P$의 가역원인 것은 정확히 $a \notin P$일 때이다. $R_P/PR_P$는 정역 $R/P$의 [[field-of-fractions|분수체]]와 동형이고, 그 동형사상은 $\frac{a}{s} + PR_P$를 $[(a + P, s + P)]$로 보낸다. $P$가 극대 아이디얼이면 $R/P \cong R_P/PR_P$이다.
5. ($1 - a$) $(R, \mathfrak{m})$이 국소환이면 모든 $a \in \mathfrak{m}$에서 $1 - a$는 가역원이다. 따라서 $I$가 $R$의 진아이디얼이고 $M$이 [[generated-submodule|유한생성]] $R$-가군이며 $N$이 $M$의 부분가군일 때, $M = N + IM$이면 $M = N$이고, 특히 $M = IM$이면 $M = \{0_M\}$이다($IM$은 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것이다).
6. (극대 아이디얼 위의 몫) $\mathfrak{n}$이 $R$의 극대 아이디얼이고 $I$가 $\operatorname{rad} I = \mathfrak{n}$인 $R$의 아이디얼이라 하자($\operatorname{rad}$는 [[radical-of-an-ideal|아이디얼의 근기]]의 것이다). $R/I$는 국소환이고 그 극대 아이디얼은 $\{a + I : a \in \mathfrak{n}\}$이다. $n \ge 1$이면 $I = \mathfrak{n}^n$이 이 가정을 만족한다.
7. (예) $F$는 체, $p$는 소수, $n$은 자연수이다.
   - (i) $F$는 국소환이고 그 극대 아이디얼은 $\{0\}$이다.
   - (ii) $\mathbb{Z}$의 소 아이디얼 $P = p\mathbb{Z}$에 대하여 $\mathbb{Z}_P$는 국소환이고 그 잉여체는 $\mathbb{Z}_p$와 동형이다.
   - (iii) $F[X]/X^nF[X]$와 $\mathbb{Z}_{p^n}$은 국소환이다.
   - (iv) [[p-adic-integers|p진 정수환]] $\widehat{\mathbb{Z}}_p$는 국소환이고 그 극대 아이디얼은 $p\widehat{\mathbb{Z}}_p$이다.
   - (v) $\mathbb{Z}$, $F[X]$, $\mathbb{Z}_6$은 국소환이 아니다.
:::

:::english
Let $R$ be a commutative ring with unity. Units and $R^{\times}$ are as in units and fields, ideals and proper ideals are as in ideals, and maximal and prime ideals are as in maximal and prime ideals.

**Definition.** Let $\mathfrak{m} = R - R^{\times}$ be the set of all elements of $R$ that are not units. The ring $R$ is a **local ring** exactly when $\mathfrak{m}$ is an ideal of $R$. "$(R, \mathfrak{m})$ is a local ring" means that $R$ is a local ring and $\mathfrak{m} = R - R^{\times}$. In this case the quotient ring $R/\mathfrak{m}$ is a field (by (2)), called the **residue field** of $R$.

The following hold.

1. (Criteria) The following are equivalent.
   - (a) $R$ is a local ring.
   - (b) The sum of two non-units is never a unit.
   - (c) For every $a \in R$, at least one of $a$ and $1 - a$ is a unit.
   - (d) There is a proper ideal $I$ of $R$ such that every element not in $I$ is a unit.

   If (d) holds, then $I = R - R^{\times}$.
2. (The only maximal ideal) If $(R, \mathfrak{m})$ is a local ring, then $\mathfrak{m}$ is a maximal ideal of $R$, every proper ideal of $R$ is contained in $\mathfrak{m}$, and $\mathfrak{m}$ is the only maximal ideal of $R$.
3. (Converse under the maximal condition) If $R$ has the maximal condition and exactly one maximal ideal, then $R$ is a local ring.
4. (Localization at a prime ideal) Let $P$ be a prime ideal of $R$ and let $R_P$ be as in rings of fractions. Then $(R_P, PR_P)$ is a local ring. For $a \in R$ and $s \in R - P$, $\frac{a}{s}$ is a unit of $R_P$ exactly when $a \notin P$. The ring $R_P/PR_P$ is isomorphic to the field of fractions of the integral domain $R/P$, by the isomorphism sending $\frac{a}{s} + PR_P$ to $[(a + P, s + P)]$. If $P$ is a maximal ideal, then $R/P \cong R_P/PR_P$.
5. ($1 - a$) If $(R, \mathfrak{m})$ is a local ring, then $1 - a$ is a unit for every $a \in \mathfrak{m}$. Hence, if $I$ is a proper ideal of $R$, $M$ is a finitely generated $R$-module and $N$ is a submodule of $M$, then $M = N + IM$ implies $M = N$; in particular $M = IM$ implies $M = \{0_M\}$ ($IM$ is as in the monic relation of an endomorphism).
6. (Quotients at a maximal ideal) Let $\mathfrak{n}$ be a maximal ideal of $R$ and let $I$ be an ideal of $R$ with $\operatorname{rad} I = \mathfrak{n}$. Then $R/I$ is a local ring with maximal ideal $\{a + I : a \in \mathfrak{n}\}$. If $n \ge 1$, then $I = \mathfrak{n}^n$ satisfies this assumption.
7. (Examples) Let $F$ be a field, $p$ a prime number and $n$ a natural number.
   - (i) $F$ is a local ring with maximal ideal $\{0\}$.
   - (ii) For the prime ideal $P = p\mathbb{Z}$ of $\mathbb{Z}$, the ring $\mathbb{Z}_P$ is a local ring whose residue field is isomorphic to $\mathbb{Z}_p$.
   - (iii) $F[X]/X^nF[X]$ and $\mathbb{Z}_{p^n}$ are local rings.
   - (iv) The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers is a local ring with maximal ideal $p\widehat{\mathbb{Z}}_p$.
   - (v) $\mathbb{Z}$, $F[X]$ and $\mathbb{Z}_6$ are not local rings.
:::

## 직관

체에서는 $0$만 빼고 모두 가역원입니다. 국소환은 그다음으로 단순한 환입니다. 가역원이 아닌 원소들이 한 아이디얼 $\mathfrak{m}$에 모여 있어, $\mathfrak{m}$ 바깥에서는 체처럼 나눗셈을 할 수 있습니다. $\mathfrak{m}$의 원소를 "작은 수"에 비유할 수 있습니다. 작은 수끼리 더하거나 아무 수를 곱해도 작고, $1$에서 작은 수를 빼면 여전히 $0$에서 멀어 역수가 있습니다. (5)의 앞 문장이 이것입니다. 비유와 달리 크기를 재는 함수가 주어진 것은 아니며, 작다는 것은 가역원이 아니라는 뜻일 뿐입니다.

국소라는 이름은 (4)에서 왔습니다. 소 아이디얼 $P$ 하나를 골라 그 바깥의 원소를 모두 가역원으로 만들면, $P$와 관계없는 정보는 사라지고 $P$ 가까이의 정보만 남습니다. 예를 들어 $\mathbb{Z}$에서 $P = 5\mathbb{Z}$이면 $12$와 $1$은 가역원 배만큼만 다르고, $5$로 몇 번 나누어떨어지는지만 의미를 갖습니다.

국소환에서는 [[nakayama-lemma|나카야마 보조정리]]의 가정이 저절로 성립합니다. 그래서 유한생성 가군에 관한 물음을 $\mathfrak{m}$으로 나눈 체 위의 벡터공간에서 풀고 되돌아올 수 있습니다.

:::remark[(1)–(7)의 증명]
**1.** $0$은 가역원이 아니므로($1 \ne 0$) $\mathfrak{m} = R - R^{\times}$는 공집합이 아니다. $a \in \mathfrak{m}$, $r \in R$이면 $ra \in \mathfrak{m}$이다. $ra$가 가역원이면 $a \cdot r(ra)^{-1} = 1$이라 $a$가 가역원이 되기 때문이다. 특히 $-a = (-1)a \in \mathfrak{m}$이다. 따라서 $\mathfrak{m}$이 아이디얼인 것은 정확히 덧셈에 닫혀 있을 때이고, (가)와 (나)는 같다.

(나) ⇒ (다): $a$와 $1 - a$가 둘 다 가역원이 아니면 그 합 $1$도 가역원이 아니어야 하는데 그렇지 않다. (다) ⇒ (나): $a, b \in \mathfrak{m}$이고 $u = a + b$가 가역원이라 하자. $u^{-1}a + u^{-1}b = 1$이므로 (다)에 의해 $u^{-1}a$나 $1 - u^{-1}a = u^{-1}b$가 가역원이다. 그런데 앞에서 보았듯이 둘 다 $\mathfrak{m}$에 속하므로 모순이다.

(가) ⇒ (라): $1 \notin \mathfrak{m}$이므로 $I = \mathfrak{m}$으로 둔다. (라) ⇒ (가): $I$는 진아이디얼이므로 가역원을 품지 않는다(가역원 $u \in I$이면 $1 = u^{-1}u \in I$이다). 따라서 $I = R - R^{\times}$이고 이것이 아이디얼이다. 마지막 문장도 보였다.

**2.** $1 \notin \mathfrak{m}$이므로 $\mathfrak{m}$은 진아이디얼이다. 진아이디얼은 가역원을 품지 않으므로 $\mathfrak{m}$에 포함된다. $\mathfrak{m} \subseteq J \ne R$이면 $J \subseteq \mathfrak{m}$이므로 $J = \mathfrak{m}$이고 $\mathfrak{m}$은 극대 아이디얼이다. $\mathfrak{n}$이 극대 아이디얼이면 $\mathfrak{n} \subseteq \mathfrak{m} \ne R$이므로 $\mathfrak{n} = \mathfrak{m}$이다. $R/\mathfrak{m}$이 체라는 것은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)이다.

**3.** 하나뿐인 극대 아이디얼을 $\mathfrak{n}$이라 하자. $a \in R$이 가역원이 아니면 $1 \notin aR$이므로 $aR$은 진아이디얼이고, [[maximal-condition-on-submodules|극대 조건]]의 (4)에 의해 $aR$을 포함하는 극대 아이디얼이 있다. 그것은 $\mathfrak{n}$이므로 $a \in \mathfrak{n}$이다. 곧 $\mathfrak{n}$에 속하지 않는 원소는 모두 가역원이고, (1)의 (라)에 의해 $R$은 국소환이다.

**4.** [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (3)의 (i)에 의해 $PR_P$는 진아이디얼이고, $\frac{a}{s} \in PR_P$인 것은 정확히 $a \in P$일 때이다. $a \notin P$이면 $a \in R - P$이므로 $\frac{a}{s} \cdot \frac{s}{a} = \frac{1}{1}$이다. 따라서 $PR_P$에 속하지 않는 원소는 모두 가역원이고, (1)의 (라)에 의해 $(R_P, PR_P)$는 국소환이며 가역원의 판정도 얻는다.

$S = R - P$라 하자. $R/P$는 정역이고 $\overline{S} = \{s + P : s \in S\} = (R/P) - \{0\}$이다. 분수환의 아이디얼의 (4)에 의해 $R_P/PR_P \cong \overline{S}^{-1}(R/P)$이고 $\frac{a}{s} + PR_P$는 $\frac{a + P}{s + P}$로 간다. [[ring-of-fractions|분수환]]의 (6)에 의해 이것은 $\operatorname{Frac}(R/P)$와 동형이고 $\frac{a + P}{s + P}$는 $[(a + P, s + P)]$로 간다. $P$가 극대이면 $R/P$는 체이므로 [[field-of-fractions|분수체]]의 (8)에 의해 $R/P \cong \operatorname{Frac}(R/P)$이다.

**5.** $a \in \mathfrak{m}$이고 $1 - a \in \mathfrak{m}$이면 그 합 $1$이 $\mathfrak{m}$에 속하게 되므로 $1 - a$는 가역원이다. $I$가 진아이디얼이면 (2)에 의해 $I \subseteq \mathfrak{m}$이므로 모든 $a \in I$에서 $1 - a$는 가역원이다. 나머지는 [[nakayama-lemma|나카야마 보조정리]]의 (3)과 (2)이다.

**6.** $I \subseteq \operatorname{rad} I = \mathfrak{n} \ne R$이므로 $\mathfrak{n}/I = \{a + I : a \in \mathfrak{n}\}$은 $R/I$의 진아이디얼이다. $a \notin \mathfrak{n}$이라 하자. $\mathfrak{n}$이 극대이므로 $aR + \mathfrak{n} = R$이고 $ab + c = 1$인 $b \in R$, $c \in \mathfrak{n}$이 있다. $c^k \in I$인 $k \ge 1$을 잡고 $e = \sum_{j=0}^{k-1} c^j$라 하면
$$
a \cdot be = (1 - c)e = 1 - c^k
$$
이므로 $(a + I)(be + I) = 1 + I$이고 $a + I$는 가역원이다. (1)의 (라)에 의해 $R/I$는 국소환이고 그 극대 아이디얼은 $\mathfrak{n}/I$이다. $n \ge 1$일 때, $c \in \mathfrak{n}$이면 $c^n \in \mathfrak{n}^n$이므로 $\mathfrak{n} \subseteq \operatorname{rad}(\mathfrak{n}^n)$이다. $c^k \in \mathfrak{n}^n \subseteq \mathfrak{n}$, $k \ge 1$이면 $\mathfrak{n}$이 소 아이디얼이므로 $c \in \mathfrak{n}$이다. 따라서 $\operatorname{rad}(\mathfrak{n}^n) = \mathfrak{n}$이다.

**7.** (i) $F - F^{\times} = \{0\}$은 아이디얼이다. (ii) (4)와 $\mathbb{Z}/p\mathbb{Z} = \mathbb{Z}_p$([[quotient-ring|몫환]]의 (6))이다. $p\mathbb{Z}$는 $\mathbb{Z}$의 극대 아이디얼이다. (iii) $X$에 $0$을 대입하는 준동형으로 $F[X]/XF[X] \cong F$이므로 $\mathfrak{n} = XF[X]$는 $F[X]$의 극대 아이디얼이고 $\mathfrak{n}^n = X^nF[X]$이다([[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (8)의 (iv)). $\mathbb{Z}$의 극대 아이디얼 $p\mathbb{Z}$에서도 $(p\mathbb{Z})^n = p^n\mathbb{Z}$이다. (6)을 쓴다. (iv) $x \in \widehat{\mathbb{Z}}_p$가 $0$이 아니면 [[ideals-of-p-adic-integers|p진 정수환의 아이디얼]]의 (1)에 의해 $x\widehat{\mathbb{Z}}_p = p^k\widehat{\mathbb{Z}}_p$인 $k \ge 0$이 있다. $x \notin p\widehat{\mathbb{Z}}_p$이면 $k = 0$이므로 $x\widehat{\mathbb{Z}}_p = \widehat{\mathbb{Z}}_p$이고 $x$는 가역원이다. 같은 항목의 (3)의 (ii)에 의해 $p\widehat{\mathbb{Z}}_p$는 진아이디얼이므로 (1)의 (라)를 쓴다. (v) $\mathbb{Z}$에서 $3 + (-2) = 1$이고 $3$과 $-2$는 가역원이 아니다. $F[X]$에서 $X + (1 - X) = 1$이고 $X$와 $1 - X$는 차수가 $1$이라 가역원이 아니다. $\mathbb{Z}_6$에서 $[3] + [4] = [1]$이고, $[2][3] = [0]$, $[3][4] = [0]$이므로 $[3]$과 $[4]$는 영인자라 가역원이 아니다. 모두 (1)의 (나)에 어긋난다.
:::

## 예시와 반례

:::example[분모가 5 의 배수가 아닌 분수의 환]
$P = 5\mathbb{Z}$일 때 $\mathbb{Z}_P$의 원소는 $s$가 $5$의 배수가 아닌 $\frac{a}{s}$입니다. (4)에 의해 $\frac{12}{7}$은 가역원이고 역원은 $\frac{7}{12}$입니다. $\frac{10}{7}$은 가역원이 아닙니다.

잉여체는 $\mathbb{Z}_5$와 동형이고, $\frac{12}{7}$은 $[12][7]^{-1} = [2][2]^{-1} = [1]$로 갑니다. 실제로 $\frac{12}{7} - \frac{1}{1} = \frac{5}{7}$의 분자는 $5$의 배수입니다.
:::

:::example[F[X]/X³F[X] 에서 역원 계산하기]
(7)의 (iii)의 환에서 $X$의 잉여류를 $x$로 쓰면 $x^3 = 0$입니다. $1 - x$의 역원은 (6)의 계산대로 $1 + x + x^2$입니다. $(1 - x)(1 + x + x^2) = 1 - x^3 = 1$이기 때문입니다. 상수항이 $0$이 아닌 원소는 모두 이렇게 역원을 가지고, $x$의 배수는 세제곱이 $0$이므로 가역원이 아닙니다.
:::

:::counterexample[두 소수를 남긴 분수환]
$S$가 $2$로도 $3$으로도 나누어떨어지지 않는 정수 전체이면 $S^{-1}\mathbb{Z}$는 국소환이 아닙니다. $\frac{3}{1}$과 $\frac{-2}{1}$는 가역원이 아니지만 그 합은 $1$입니다. 소 아이디얼 하나의 바깥을 분모로 삼은 것이 아니라, $2\mathbb{Z}$와 $3\mathbb{Z}$ 둘의 바깥을 분모로 삼았기 때문입니다.
:::

:::counterexample[체를 품지만 국소환이 아닌 환]
$F[X]$는 체 $F$를 품고, $0$이 아닌 상수는 모두 가역원입니다. 그러나 가역원이 아닌 $X$와 $1 - X$의 합이 $1$이므로 국소환이 아닙니다. (6)처럼 $X$의 거듭제곱으로 나누어 $X$의 어떤 거듭제곱을 $0$으로 만들면 국소환이 됩니다.
:::

## 확인 질문

:::check[ℤ₉ 와 ℤ₁₀ 가운데 국소환은 어느 것인가?]
$\mathbb{Z}_9$는 $9 = 3^2$이므로 (7)의 (iii)에 의해 국소환이고, 가역원이 아닌 원소는 $[0], [3], [6]$입니다. $\mathbb{Z}_{10}$은 국소환이 아닙니다. $[5] + [6] = [1]$인데 $[5]$와 $[6]$은 $[2][5] = [0]$, $[5][6] = [0]$이라 영인자이고 가역원이 아닙니다.
:::

:::check[국소환 (R, 𝔪) 에서 aa = a 인 원소는 무엇인가?]
$a(1 - a) = 0$입니다. (1)의 (다)에 의해 $a$나 $1 - a$가 가역원이므로, 앞이면 $1 - a = 0$이고 뒤이면 $a = 0$입니다. 따라서 $0$과 $1$뿐입니다.
:::
