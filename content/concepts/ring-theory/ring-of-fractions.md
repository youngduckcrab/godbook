---
title: 곱셈에 닫힌 집합과 분수환
title_en: Multiplicative Sets and Rings of Fractions
aliases: [분수환, 국소화, 곱셈에 닫힌 집합, ring of fractions, localization, multiplicative set, multiplicative subset]
kind: definition
field: ring-theory
msc: ["13B30"]
level: undergrad
summary: 가환환 R 에서 1 을 품고 곱셈에 닫힌 집합 S 의 원소를 분모로 허락하면 분수의 덧셈과 곱셈으로 새 가환환 S⁻¹R 이 생기고, R 의 원소 a 를 a/1 로 보내는 환 준동형이 S 의 모든 원소를 가역원으로 만든다.
requires: [ring, field, integral-domain, cartesian-product, injective-surjective-bijective, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, binary-operation, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, ring-homomorphism, field-of-fractions, maximal-and-prime-ideals, ring-examples, quotient-ring, first-isomorphism-theorem-for-rings]
sources:
  - ref: stacks-project-algebra
    loc: "절 Basic notions 의 목록(item-localization-zero, item-localize-nonzerodivisors), algebra.tex:204–213; 절 Localization, Definition 00CN, algebra.tex:1041–1047; 관계와 연산 algebra.tex:1049–1065; Definition 00CO, algebra.tex:1067–1070; 환 준동형 R → S⁻¹R algebra.tex:1072–1081; Lemma 00CQ, algebra.tex:1110–1118; Example 02C5, algebra.tex:1213–1240"
    checked: original
    note: "출처는 1 ∈ S 이고 s, s′ ∈ S 이면 ss′ ∈ S 인 부분집합 S 를 multiplicative subset 이라 하고, A × S 위에서 (x, s) ∼ (y, t) 를 (xt − ys)u = 0 인 u ∈ S 가 있는 것으로 정한다. 이 항목은 환을 R 로, 분수를 a/s 로 쓴다. 출처의 환에는 영환이 들어 있어 0 ∈ S 인 경우에도 S⁻¹A 를 만들며, Lemma 00CQ 는 S⁻¹A 가 영환인 것이 정확히 0 ∈ S 일 때라고 한다. 이 사이트의 단위원을 갖는 환은 1 ≠ 0 이므로 이 항목은 0 ∉ S 일 때만 분수환을 정의한다. 출처는 동치관계라는 것을 'It is easily checked that this is an equivalence relation', 환이 된다는 것을 'One can check that S⁻¹A becomes a ring under these operations' 라고만 적으며, (1)–(3)의 증명은 그 빠진 계산을 쓴다. (4)의 (i)에서 S 에 영인자가 없으면 단사라는 쪽은 환 준동형 R → S⁻¹R 을 정하는 문단에 있다. (7)의 두 보기와 기호 A_𝔭, A_f 는 Example 02C5 의 (1), (2)이고, 출처는 f 가 멱영인 것과 A_f 가 영환인 것이 같다고 덧붙인다. 같은 예의 (3)은 영인자가 아닌 원소 전체를 분모로 하는 분수환(total quotient ring)이고, (4)는 정역에서 그것이 분수체라는 것으로 이 항목의 (6)의 마지막 문장과 같은 내용이다. (3)의 공통 분모, (4)의 가역원 판정, (6)의 Frac D 와의 비교는 정의에서 바로 계산했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 국소화와 국소환의 진술을 끝의 경우와 인용한 번호로 다시 따지고 출처 메모를 원문과 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 [[ring|환]]의 뜻에서 단위원을 갖는 가환환이라 하자(따라서 $0 \ne 1$이다). 가역원, $R^{\times}$, 역원 $x^{-1}$은 [[field|가역원과 체]]의 것이고, 영인자와 정역은 [[integral-domain|영인자와 정역]]의 뜻이며, 거듭제곱 $f^n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 동치류와 몫집합은 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이다.

**곱셈에 닫힌 집합.** $R$의 부분집합 $S$가 **곱셈에 닫힌 집합**(multiplicative subset)인 것은 정확히 $1 \in S$이고, 모든 $s, t \in S$에서 $st \in S$일 때이다.

**분수.** $S$가 $0 \notin S$인 곱셈에 닫힌 집합이라 하자. [[cartesian-product|곱집합]] $R \times S$ 위의 관계 $\sim$를 다음과 같이 정한다: $(a, s) \sim (b, t)$인 것은 정확히 $u(at - bs) = 0$인 $u \in S$가 있을 때이다. $(a, s)$의 동치류를 $\frac{a}{s}$ 또는 $a/s$로 쓰고 **분수**(fraction)라 하며, 몫집합 $(R \times S)/{\sim}$를 $S^{-1}R$로 쓴다. $0 \in S$이면 $u = 0$이 있어 모든 쌍이 서로 관계가 있으므로, $S^{-1}R$은 $0 \notin S$일 때만 정의한다.

다음이 성립한다. 아래에서 $S$는 $0 \notin S$인 곱셈에 닫힌 집합이고 $a, b \in R$, $s, t \in S$이다.

1. (같음) $\sim$는 $R \times S$ 위의 [[equivalence-relation|동치관계]]이다. 따라서 $\frac{a}{s} = \frac{b}{t}$인 것은 정확히 $u(at - bs) = 0$인 $u \in S$가 있을 때이다.
   - (i) $v \in S$이면 $\frac{va}{vs} = \frac{a}{s}$이다.
   - (ii) $S$에 $R$의 영인자가 없으면, $\frac{a}{s} = \frac{b}{t}$인 것은 정확히 $at = bs$일 때이다.
2. (연산) $S^{-1}R$ 위의 [[binary-operation|이항연산]] $+$, $\cdot$으로서 모든 $a, b \in R$과 $s, t \in S$에서
   $$
   \frac{a}{s} + \frac{b}{t} = \frac{at + bs}{st}, \qquad \frac{a}{s} \cdot \frac{b}{t} = \frac{ab}{st}
   $$
   인 것이 정확히 하나씩 있다.
3. (분수환) $(S^{-1}R, +, \cdot)$는 단위원을 갖는 가환환이다. 이것을 $S$를 분모로 하는 $R$의 **분수환**(ring of fractions)이라 한다. $R$의 $S$에 관한 국소화(localization)라고도 부른다.
   - (i) $S^{-1}R$의 $0$은 $\frac{0}{1}$, 단위원은 $\frac{1}{1}$이고, $-\frac{a}{s} = \frac{-a}{s}$, $\frac{a}{s} + \frac{b}{s} = \frac{a + b}{s}$이다.
   - (ii) $\frac{a}{s} = 0$인 것은 정확히 $ua = 0$인 $u \in S$가 있을 때이다.
   - (iii) (공통 분모) $n \ge 0$이고 $z_1, \dots, z_n$이 $S^{-1}R$의 원소의 열이면, $1 \le k \le n$인 모든 $k$에서 $z_k = \frac{a_k}{s}$인 $s \in S$와 $R$의 원소의 열 $a_1, \dots, a_n$이 있다. 이때 $a = \sum_{k=1}^{n} a_k$로 두면 $\sum_{k=1}^{n} z_k = \frac{a}{s}$이다.
4. ($R$에서 오는 준동형) 모든 $a \in R$에서 $\lambda_S(a) = \frac{a}{1}$인 함수 $\lambda_S : R \to S^{-1}R$은 [[ring-homomorphism|환 준동형]]이고 $\lambda_S(1) = 1$이다.
   - (i) $\operatorname{Ker} \lambda_S = \{a \in R : ua = 0$인 $u \in S$가 있다$\}$이다. $\lambda_S$가 단사인 것은 정확히 $S$에 $R$의 영인자가 없을 때이다.
   - (ii) $\lambda_S(s)$는 $S^{-1}R$의 가역원이고 그 역원은 $\frac{1}{s}$이다. 따라서 $\frac{a}{s} = \lambda_S(a)\,\lambda_S(s)^{-1}$이다.
   - (iii) $\frac{a}{s}$가 $S^{-1}R$의 가역원인 것은 정확히 $ca \in S$인 $c \in R$이 있을 때이다.
5. (가역원만 분모일 때) $S \subseteq R^{\times}$이면 $\lambda_S : R \to S^{-1}R$은 환 동형사상이다. 특히 $S = \{1\}$이나 $S = R^{\times}$이면 그렇다.
6. (정역) $R = D$가 정역이고 $\operatorname{Frac} D$, $[(a, b)]$가 [[field-of-fractions|분수체]]의 것이라 하자. $S^{-1}D$는 정역이고, 모든 $a \in D$, $s \in S$에서 $\frac{a}{s}$를 $[(a, s)]$로 보내는 함수 $S^{-1}D \to \operatorname{Frac} D$가 정확히 하나 있다. 이 함수는 단사인 환 준동형이고 그 상은 $\{[(a, s)] : a \in D,\ s \in S\}$이다. $S = D - \{0\}$이면 이 함수는 환 동형사상이고 $S^{-1}D$는 체이다.
7. (두 보기)
   - (i) $P$가 $R$의 [[maximal-and-prime-ideals|소 아이디얼]]이면 $R - P$는 $0$을 원소로 갖지 않는 곱셈에 닫힌 집합이다. $S = R - P$일 때 $S^{-1}R$을 $R_P$로 쓴다. 분모는 $P$에 속하지 않는 원소이다.
   - (ii) $f \in R$이고 $0$ 이상인 모든 정수 $n$에서 $f^n \ne 0$이면 $\{f^n : n \ge 0\}$은 $0$을 원소로 갖지 않는 곱셈에 닫힌 집합이다. 이것을 $S$로 할 때 $S^{-1}R$을 $R_f$로 쓴다.
8. (작은 예) 환 $\mathbb{Z}_6$([[ring-examples|환의 예]]의 (3))에서 $S = \{[1], [2], [4]\}$는 $[0]$을 원소로 갖지 않는 곱셈에 닫힌 집합이고, $\frac{[3]}{[1]} = 0$이며, $S^{-1}\mathbb{Z}_6 \cong \mathbb{Z}_3$이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of rings (so $0 \ne 1$). Units, $R^{\times}$ and inverses $x^{-1}$ are as in units and fields, zero divisors and integral domains are as in integral domains, and powers $f^n$ are as in finite products in a commutative ring. Equivalence classes and quotient sets are as in operations on equivalence classes.

**Multiplicative subsets.** A subset $S$ of $R$ is a **multiplicative subset** exactly when $1 \in S$ and $st \in S$ for all $s, t \in S$.

**Fractions.** Let $S$ be a multiplicative subset with $0 \notin S$. Define a relation $\sim$ on $R \times S$ as follows: $(a, s) \sim (b, t)$ exactly when there is $u \in S$ with $u(at - bs) = 0$. The equivalence class of $(a, s)$ is written $\frac{a}{s}$ or $a/s$ and called a **fraction**, and the quotient set $(R \times S)/{\sim}$ is written $S^{-1}R$. If $0 \in S$, then all pairs are related because of $u = 0$; so $S^{-1}R$ is defined only when $0 \notin S$.

The following hold. Below, $S$ is a multiplicative subset with $0 \notin S$, $a, b \in R$ and $s, t \in S$.

1. (Equality) $\sim$ is an equivalence relation on $R \times S$. Hence $\frac{a}{s} = \frac{b}{t}$ exactly when there is $u \in S$ with $u(at - bs) = 0$.
   - (i) If $v \in S$, then $\frac{va}{vs} = \frac{a}{s}$.
   - (ii) If $S$ contains no zero divisor of $R$, then $\frac{a}{s} = \frac{b}{t}$ exactly when $at = bs$.
2. (Operations) There are unique binary operations $+$ and $\cdot$ on $S^{-1}R$ such that for all $a, b \in R$ and $s, t \in S$
   $$
   \frac{a}{s} + \frac{b}{t} = \frac{at + bs}{st}, \qquad \frac{a}{s} \cdot \frac{b}{t} = \frac{ab}{st}.
   $$
3. (Ring of fractions) $(S^{-1}R, +, \cdot)$ is a commutative ring with unity. It is called the **ring of fractions** of $R$ with denominators in $S$, or the localization of $R$ with respect to $S$.
   - (i) The $0$ of $S^{-1}R$ is $\frac{0}{1}$ and its unity is $\frac{1}{1}$; moreover $-\frac{a}{s} = \frac{-a}{s}$ and $\frac{a}{s} + \frac{b}{s} = \frac{a + b}{s}$.
   - (ii) $\frac{a}{s} = 0$ exactly when there is $u \in S$ with $ua = 0$.
   - (iii) (Common denominator) If $n \ge 0$ and $z_1, \dots, z_n$ is a sequence of elements of $S^{-1}R$, then there are $s \in S$ and a sequence $a_1, \dots, a_n$ of elements of $R$ with $z_k = \frac{a_k}{s}$ for all $k$ with $1 \le k \le n$. Then, with $a = \sum_{k=1}^{n} a_k$, we have $\sum_{k=1}^{n} z_k = \frac{a}{s}$.
4. (The homomorphism from $R$) The function $\lambda_S : R \to S^{-1}R$ with $\lambda_S(a) = \frac{a}{1}$ for all $a \in R$ is a ring homomorphism, and $\lambda_S(1) = 1$.
   - (i) $\operatorname{Ker} \lambda_S = \{a \in R :$ there is $u \in S$ with $ua = 0\}$. The function $\lambda_S$ is injective exactly when $S$ contains no zero divisor of $R$.
   - (ii) $\lambda_S(s)$ is a unit of $S^{-1}R$ with inverse $\frac{1}{s}$. Hence $\frac{a}{s} = \lambda_S(a)\,\lambda_S(s)^{-1}$.
   - (iii) $\frac{a}{s}$ is a unit of $S^{-1}R$ exactly when there is $c \in R$ with $ca \in S$.
5. (Only units as denominators) If $S \subseteq R^{\times}$, then $\lambda_S : R \to S^{-1}R$ is a ring isomorphism. In particular this holds for $S = \{1\}$ and for $S = R^{\times}$.
6. (Integral domains) Let $R = D$ be an integral domain and let $\operatorname{Frac} D$ and $[(a, b)]$ be as in the field of fractions. Then $S^{-1}D$ is an integral domain, and there is exactly one function $S^{-1}D \to \operatorname{Frac} D$ sending $\frac{a}{s}$ to $[(a, s)]$ for all $a \in D$ and $s \in S$. This function is an injective ring homomorphism with image $\{[(a, s)] : a \in D,\ s \in S\}$. If $S = D - \{0\}$, it is a ring isomorphism and $S^{-1}D$ is a field.
7. (Two instances)
   - (i) If $P$ is a prime ideal of $R$, then $R - P$ is a multiplicative subset not containing $0$. For $S = R - P$ we write $R_P$ for $S^{-1}R$. The denominators are the elements not in $P$.
   - (ii) If $f \in R$ and $f^n \ne 0$ for all integers $n \ge 0$, then $\{f^n : n \ge 0\}$ is a multiplicative subset not containing $0$. Taking this set as $S$, we write $R_f$ for $S^{-1}R$.
8. (A small example) In the ring $\mathbb{Z}_6$ ((3) of examples of rings) the set $S = \{[1], [2], [4]\}$ is a multiplicative subset not containing $[0]$, we have $\frac{[3]}{[1]} = 0$, and $S^{-1}\mathbb{Z}_6 \cong \mathbb{Z}_3$.
:::

## 직관

분수체를 만들 때는 $0$이 아닌 모든 원소를 분모로 썼습니다. 분모로 쓸 원소를 골라서 조금만 허락할 수도 있습니다. $\mathbb{Z}$에서 $10$의 거듭제곱만 분모로 허락하면 소수점 아래가 유한한 수들이 나오고, 홀수만 허락하면 분모가 홀수인 분수들이 나옵니다. 두 분수를 더하거나 곱할 때 분모가 곱해지므로, 허락한 분모의 모임은 곱셈에 닫혀 있어야 합니다. $1$을 넣는 것은 $a$를 $\frac{a}{1}$로 보기 위해서입니다.

정역에서는 두 분수가 같다는 것을 $at = bs$로 확인하면 됩니다. 영인자가 있으면 이것만으로는 부족합니다. $a \ne 0$인데 $ua = 0$인 $u \in S$가 있을 수 있고, 새 환에서는 $u$가 역원을 가지므로 그 역원을 곱하면 $a$가 $0$이 되어야 합니다. 관계의 정의에 있는 $u$가 이 일을 맡습니다. 양변의 차 $at - bs$가 $0$이 아니더라도, 허락한 분모 하나를 곱해 $0$이 되면 같은 분수로 봅니다. 그래서 (8)에서는 $\mathbb{Z}_6$의 $[3]$이 $[2][3] = [0]$ 때문에 $0$이 되고, 원소가 여섯인 환에서 원소가 셋인 환이 나옵니다.

(7)의 (i)은 이 강의에서 가장 자주 쓰는 경우입니다. $P$에 속하지 않는 원소를 모두 가역원으로 만들면 $P$에 속한 원소만 가역원이 아닌 채로 남습니다. (ii)는 반대로 $f$ 하나와 그 거듭제곱만 분모로 허락합니다. 첨자가 소 아이디얼이면 "그 바깥이 분모", 원소이면 "그 거듭제곱이 분모"입니다.

:::remark[(1)–(8)의 증명]
$R$의 곱셈은 결합법칙과 교환법칙을 만족하므로 곱의 순서와 괄호를 자유롭게 바꾼다.

**1.** $1 \cdot (as - as) = 0$이고 $1 \in S$이므로 $(a, s) \sim (a, s)$이다. $u(at - bs) = 0$이면 $u(bs - at) = 0$이므로 $\sim$는 대칭이다. $(a, s) \sim (b, t)$이고 $(b, t) \sim (c, w)$라 하자. $u(at - bs) = 0$, $v(bw - ct) = 0$인 $u, v \in S$를 잡으면
$$
\begin{aligned}
&uvt(aw - cs) \\
&\quad = vw \cdot u(at - bs) + us \cdot v(bw - ct) \\
&\quad = 0
\end{aligned}
$$
이다(가운데 식을 펼치면 $uvwbs$가 지워진다). $uvt \in S$이므로 $(a, s) \sim (c, w)$이다. 따라서 $\sim$는 동치관계이고, 둘째 문장은 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]이다.

(i) $(va)s - a(vs) = 0$이므로 $u = 1$로 충분하다.

(ii) $at = bs$이면 $u = 1$로 $\frac{a}{s} = \frac{b}{t}$이다. 거꾸로 $u(at - bs) = 0$, $u \in S$라 하자. $0 \notin S$이므로 $u \ne 0$이고 $u$는 영인자가 아니므로 $at - bs = 0$이다.

**2.** $R \times S$ 위의 두 이항연산 $(a, s) \ast (b, t) = (at + bs, st)$, $(a, s) \star (b, t) = (ab, st)$를 정한다. $st \in S$이므로 값이 $R \times S$에 속한다. 둘 다 교환법칙을 만족한다. $(a, s) \sim (a', s')$이고 $u(as' - a's) = 0$, $u \in S$라 하자. $(b, t) \in R \times S$이면
$$
\begin{aligned}
&(at + bs)(s't) - (a't + bs')(st) \\
&\quad = t^2(as' - a's), \\
&(ab)(s't) - (a'b)(st) = bt(as' - a's)
\end{aligned}
$$
이다. 양변에 $u$를 곱하면 $0$이므로 $(a, s) \ast (b, t) \sim (a', s') \ast (b, t)$이고 $(a, s) \star (b, t) \sim (a', s') \star (b, t)$이다. 교환법칙에 의해 다른 쪽도 성립하므로, [[operation-on-equivalence-classes|동치류 위의 연산]]의 (3)에 의해 $\ast$, $\star$는 $\sim$와 호환되고 같은 항목의 (2)가 진술의 두 연산을 정확히 하나씩 준다.

**3.** 쌍의 연산에서 $((a, s) \ast (b, t)) \ast (c, w) = (atw + bsw + cst,\ stw) = (a, s) \ast ((b, t) \ast (c, w))$이고 $\star$의 결합법칙은 분명하다. $(0, 1)$은 $\ast$의, $(1, 1)$은 $\star$의 항등원이다. 동치류 위의 연산의 (4)에 의해 $+$, $\cdot$은 결합법칙과 교환법칙을 만족하고 $\frac{0}{1}$과 $\frac{1}{1}$이 각각의 항등원이다.

$\frac{a}{s} + \frac{b}{s} = \frac{as + bs}{ss} = \frac{s(a + b)}{ss} = \frac{a + b}{s}$이다((1)의 (i)). 특히 $\frac{a}{s} + \frac{-a}{s} = \frac{0}{s}$이고 $\frac{0}{s} = \frac{s0}{s1} = \frac{0}{1}$이므로 $\frac{-a}{s}$는 $\frac{a}{s}$의 덧셈의 역원이다. 분배법칙은
$$
\begin{aligned}
&\frac{a}{s} \cdot \frac{b}{t} + \frac{a}{s} \cdot \frac{c}{w} \\
&\quad = \frac{absw + acst}{(st)(sw)} \\
&\quad = \frac{s \cdot a(bw + ct)}{s \cdot stw} = \frac{a(bw + ct)}{stw} \\
&\quad = \frac{a}{s}\Bigl(\frac{b}{t} + \frac{c}{w}\Bigr)
\end{aligned}
$$
와 교환법칙에서 나온다. $\frac{1}{1} = \frac{0}{1}$이면 (1)에 의해 $u = u(1 \cdot 1 - 0 \cdot 1) = 0$인 $u \in S$가 있어 $0 \notin S$에 어긋난다. 따라서 $S^{-1}R$은 단위원 $\frac{1}{1} \ne 0$을 갖는 가환환이고 (i)도 보였다.

(ii) $\frac{a}{s} = \frac{0}{1}$인 것은 (1)에 의해 정확히 $u(a1 - 0s) = ua = 0$인 $u \in S$가 있을 때이다.

(iii) $n$에 대한 귀납법이다. $n = 0$이면 $s = 1$로 둔다. $n$에서 $z_k = \frac{a_k}{s}$($k \le n$)이고 $z_{n+1} = \frac{b}{t}$이면 $z_k = \frac{ta_k}{st}$, $z_{n+1} = \frac{sb}{st}$이다((1)의 (i)). 합의 식은 $\frac{a_k}{s} = \frac{1}{s} \cdot \frac{a_k}{1}$과 [[finite-sums-in-a-ring|환의 유한 합]]의 (9), (7)에서 나온다. (7)은 아래 (4)의 앞부분이 보이는 준동형 $\lambda_S$에 쓴다.

**4.** $\frac{a}{1} + \frac{b}{1} = \frac{a + b}{1}$, $\frac{a}{1} \cdot \frac{b}{1} = \frac{ab}{1}$이므로 $\lambda_S$는 환 준동형이고 $\lambda_S(1) = \frac{1}{1}$이다.

(i) 핵은 (3)의 (ii)에서 바로 나온다. $S$에 영인자가 없고 $ua = 0$, $u \in S$이면 $u \ne 0$이고 $u$가 영인자가 아니므로 $a = 0$이다. 따라서 핵이 $\{0\}$이고 [[ring-homomorphism|환 준동형]]의 (2)에 의해 $\lambda_S$는 단사이다. 거꾸로 $u \in S$가 영인자이면 $ua = 0$인 $a \ne 0$이 있어 $a \in \operatorname{Ker} \lambda_S$이므로 $\lambda_S$는 단사가 아니다.

(ii) $\frac{s}{1} \cdot \frac{1}{s} = \frac{s}{s} = \frac{1}{1}$이다((1)의 (i)). 또 $\frac{a}{1} \cdot \frac{1}{s} = \frac{a}{s}$이다.

(iii) $\frac{a}{s} \cdot \frac{b}{t} = \frac{1}{1}$이면 $u(ab - st) = 0$인 $u \in S$가 있고 $(ub)a = ust \in S$이다. 거꾸로 $ca \in S$이면 $\frac{a}{s} \cdot \frac{sc}{ca} = \frac{s(ca)}{s(ca)} = \frac{1}{1}$이다.

**5.** 가역원은 영인자가 아니므로([[field|가역원과 체]]의 (3)) (4)의 (i)에 의해 $\lambda_S$는 단사이다. $a \in R$, $s \in S$이면 $\frac{as^{-1}}{1} = \frac{s(as^{-1})}{s} = \frac{a}{s}$이므로 전사이다.

**6.** $D$에는 영인자가 없으므로 (1)의 (ii)에 의해 $\frac{a}{s} = \frac{b}{t}$인 것은 정확히 $at = bs$일 때이다. $s, t \ne 0$이므로 이것은 $[(a, s)] = [(b, t)]$와 같다($at = sb$, 분수체의 (1)). 따라서 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 진술의 함수가 정확히 하나 있고 단사이다. 두 환의 합과 곱은 같은 식($at + sb = at + bs$)으로 정해지므로(분수체의 (3)) 이 함수는 환 준동형이고, 상은 진술의 집합이다. $\operatorname{Frac} D$는 체이므로 영인자가 없고([[field|가역원과 체]]의 (3)), 단사인 환 준동형은 $0$이 아닌 두 원소의 곱을 $0$이 아닌 두 원소의 곱으로 보내므로 $S^{-1}D$에도 영인자가 없다. 곧 $S^{-1}D$는 정역이다. $S = D - \{0\}$이면 상은 $\operatorname{Frac} D$ 전체이므로 함수는 [[injective-surjective-bijective|전단사]]이고, (4)의 (iii)에서 $a \ne 0$이면 $1a \in S$이므로 $\frac{a}{s}$는 가역원이다. $\frac{a}{s} \ne 0$이면 $a \ne 0$이므로 $S^{-1}D$는 체이다.

**7.** (i) $P$는 진아이디얼이므로 $1 \notin P$이고, 소 아이디얼이므로 $s \notin P$, $t \notin P$이면 $st \notin P$이다. $0 \in P$이므로 $0 \notin R - P$이다. (ii) $f^0 = 1$이고 $f^m f^n = f^{m+n}$이다(유한 곱과 거듭제곱의 (6)).

**8.** $[2][2] = [4]$, $[2][4] = [2]$, $[4][4] = [4]$이므로 $S$는 곱셈에 닫혀 있다. $[2][3] = [0]$이므로 (3)의 (ii)에 의해 $\frac{[3]}{[1]} = 0$이다. $[1]a$, $[2]a$, $[4]a$ 가운데 하나가 $[0]$인 $a \in \mathbb{Z}_6$는 $[0]$과 $[3]$뿐이므로 (4)의 (i)에 의해 $\operatorname{Ker} \lambda_S = \{[0], [3]\}$이다. $[2]([1] - [4]) = [0]$이므로 $\frac{[4]}{[1]} = \frac{[1]}{[1]}$이고, 따라서 $\frac{[2]}{[1]} \cdot \frac{[2]}{[1]} = 1$이다. 곧 $\lambda_S([2])^{-1} = \lambda_S([2])$, $\lambda_S([4])^{-1} = \lambda_S([1])$이므로 (4)의 (ii)에 의해 $\lambda_S$는 전사이다. 정수 $k$를 $\frac{[k]}{[1]}$로 보내는 함수 $\mathbb{Z} \to S^{-1}\mathbb{Z}_6$는 환 준동형의 합성이므로 환 준동형이고, 전사이며, 그 핵은 $[k] \in \{[0], [3]\}$인 $k$ 전체, 곧 $3\mathbb{Z}$이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]와 [[quotient-ring|몫환]]의 (6)에 의해 $S^{-1}\mathbb{Z}_6 \cong \mathbb{Z}/3\mathbb{Z} = \mathbb{Z}_3$이다.
:::

## 예시와 반례

:::example[10 의 거듭제곱만 분모로 허락한 정수의 분수]
$S = \{10^n : n \ge 0\}$이면 $S^{-1}\mathbb{Z}$는 (6)에 의해 $\operatorname{Frac} \mathbb{Z}$ 안의 $\{[(a, 10^n)] : a \in \mathbb{Z},\ n \ge 0\}$과 동형입니다. $\frac{1}{10} + \frac{3}{100} = \frac{100 + 30}{1000} = \frac{13}{100}$입니다.

$S$에 없는 $5$도 이 환에서는 가역원입니다. $2 \cdot 5 = 10 \in S$이므로 (4)의 (iii)이 적용되고, 역원은 $\frac{2}{10}$입니다. $3$의 배수는 $10$의 거듭제곱이 아니므로 $\frac{3}{1}$은 가역원이 아닙니다.
:::

:::example[분모가 1 과 3 인 ℤ₆ 의 분수환]
$\mathbb{Z}_6$에서 $S = \{[1], [3]\}$으로 두어 봅시다. $[3][3] = [9] = [3]$이므로 곱셈에 닫힌 집합이고 $[0]$이 없습니다. $[3]a = [0]$인 $a$는 $[0], [2], [4]$이므로 $\frac{[2]}{[1]} = \frac{[4]}{[1]} = 0$입니다. $[3]([1] - [3]) = [3][-2] = [0]$이므로 $\frac{[3]}{[1]} = 1$이고, 남는 원소는 $0$과 $1$뿐입니다. (8)에서는 $\mathbb{Z}_3$이 남았고 여기서는 원소가 둘인 환이 남습니다.
:::

:::counterexample[u 를 빼고 at = bs 로만 정한 관계]
$\mathbb{Z}_6$와 $S = \{[1], [2], [4]\}$에서 관계를 $at = bs$로만 정하면 추이성이 깨집니다. $[0][2] = [0] = [0][1]$이므로 $([0], [1])$과 $([0], [2])$는 관계가 있고, $[0][1] = [0] = [3][2]$이므로 $([0], [2])$와 $([3], [1])$도 관계가 있습니다. 그러나 $[0][1] = [0] \ne [3] = [3][1]$이므로 $([0], [1])$과 $([3], [1])$은 관계가 없습니다.
:::

:::counterexample[단사가 아닌 λ_S]
(8)의 $\lambda_S : \mathbb{Z}_6 \to S^{-1}\mathbb{Z}_6$는 $[3]$과 $[0]$을 같은 원소로 보냅니다. $S$에 영인자 $[2]$가 들어 있기 때문입니다. 이때 $\frac{a}{1}$을 $a$와 같은 것으로 보면 $[3] = [0]$이 되어 버리므로, $a$와 $\frac{a}{1}$을 구별해 씁니다.
:::

## 확인 질문

:::check[ℤ 에서 S 가 홀수 전체일 때 6/9 와 2/3 은 같은 분수인가? 6/9 는 가역원인가?]
$6 \cdot 3 = 18 = 2 \cdot 9$이므로 같은 분수입니다. $c \cdot 6$은 어떤 정수 $c$에서도 짝수라 $S$에 속하지 않으므로, (4)의 (iii)에 의해 가역원이 아닙니다.
:::

:::check[S 가 0 을 품는 곱셈에 닫힌 집합이면 정의의 관계는 어떻게 되는가?]
$u = 0 \in S$로 $0(at - bs) = 0$이므로 모든 쌍이 서로 관계가 있고 동치류는 하나뿐입니다. 연산을 그대로 정하면 $\frac{1}{1} = \frac{0}{1}$인 영환이 되어 단위원을 갖는 환이 아닙니다. 그래서 $0 \notin S$를 가정합니다.
:::
