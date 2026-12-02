---
title: 가우스 합
title_en: Gauss Sum
aliases: [이차 가우스 합, Gauss sum, quadratic Gauss sum]
kind: definition
field: number-theory
msc: ["11A15", "11T24"]
level: undergrad
summary: 홀수인 소수 p 와, 체의 곱셈군에서 위수가 p 인 원소 ζ 에 대하여 정수 a 의 가우스 합을 르장드르 기호를 정수배의 계수로 한 ζ 의 거듭제곱의 합으로 정의하고, 그 값이 a 를 법 p 로만 보며 a 의 르장드르 기호와 첫째 가우스 합의 정수배라는 것을 보인다.
requires: [prime-number, divisibility, well-ordering-principle, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, euler-phi-function, multiplication-permutes-reduced-residues, quadratic-residue, legendre-symbol, integers-modulo-n, number-groups, power-in-a-group, laws-of-exponents, group-homomorphism, ring, ring-basic-properties, field, finite-integral-domain-is-a-field, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring, order-of-an-element, field-with-element-of-prime-order]
sources:
  - ref: stein-elementary-number-theory
    loc: 4.4절 A Proof of Quadratic Reciprocity Using Gauss Sums, Definition 4.4.3 과 그 뒤 문단 (p.82), Sage Example 4.4.4 (p.82), Lemma 4.4.9, Lemma 4.4.10 (p.84). 4.1절 Statement of the Quadratic Reciprocity Law, Definition 4.1.1 뒤의 예 (p.70). 4.2절 Example 4.2.4 (pp.74–75). 4.6절 Exercise 4.4 (p.90). 2.5.2절 Example 2.5.9 (p.43)
    checked: original
    note: "출처 Definition 4.4.3(p.82)은 홀수인 소수 p 와 정수 a 에 대하여 g_a = Σ_{n=1}^{p−1} (n/p) ζ^(an), ζ = e^(2πi/p) 로 정하고(합은 n = 1 부터. PDF 89쪽 그림으로 확인), 바로 뒤 문단에서 g_a 가 p 와 ζ 의 선택에 따라 달라진다고 적는다. 이 항목은 기호를 g_a 대신 𝔤_a(\\mathfrak{g}_a)로 쓰고(이 강의의 원시근 g 와 구별하려고), 복소수 ζ 대신 위수가 p 인 체의 원소를 쓰며, 항 (n/p) ζ^(an) 을 정수 (n/p) 에 의한 정수배로 읽는다. 출처 Lemma 4.4.9(p.84)는 g_0 = 0 을 증명할 때 g_0 을 n = 0 부터의 합 Σ_{n=0}^{p−1} (n/p) 로 적고(식 (4.4.1)), Lemma 4.4.10 의 증명과 Proposition 4.4.5 의 증명(pp.84–85), 4.4.1절 첫머리의 g = g₁(p.85)도 합을 n = 0 부터 쓴다. 정의의 n = 1 부터의 합과 같다는 것은 (0/p) = 0 에서 나오며, 이 항목은 그것을 (5)로 진술했다. (3)은 Lemma 4.4.9 와 같은 진술이고, 출처는 르장드르 기호가 (ℤ/pℤ)* 에서 {±1} 로 가는 전사 준동형이라 값의 절반이 +1 이라는 것으로 증명한다. 이 항목은 르장드르 기호의 합이 0 이라는 것과 (1)의 (i)로 보였다. (4)는 Lemma 4.4.10 과 같은 진술이고, 출처는 'multiplication by a is an automorphism of Z/pZ' 라는 한 문장으로 첨자를 m = an 으로 바꾼다. 이 항목은 a 를 p 로 나눈 나머지 r 로 바꾼 뒤 nr 의 나머지로 다시 늘어놓는 전단사로 그 단계를 썼다. 예시 '법 11에서 p = 5의 가우스 합'은 출처 Sage Example 4.4.4(p.82)가 p = 5 에서 복소수의 g_2 를 계산한 것과 같은 p 의 같은 합(𝔤₂)을 다른 체에서 계산한 것이고, 거기서 쓰는 법 5 의 이차잉여 1, 4 와 이차비잉여 2, 3 은 출처 4.1절 Definition 4.1.1 뒤(p.70)에 든 예이며, 3⁵ ≡ 1 (mod 11) 은 출처 Example 4.2.4(pp.74–75)가 적은 값이다. 반례 '다섯제곱이 1이 아닌 원소로 만든 합'의 2⁵ ≡ −1 (mod 11) 도 Example 4.2.4 의 값이다. 확인 질문 '$p = 5$일 때 $\\mathfrak{g}_{-7}$과 $\\mathfrak{g}_{10}$을 $\\mathfrak{g}_1$로 나타내라.'가 쓰는 (3/5) = −1 도 4.1절(p.70)의 그 예에 있다. 예시 'ζ를 바꾼 가우스 합'은 정의 뒤 문단의 'could have chosen a different ζ and then g_a could be different'를 수로 보인 것이다. 확인 질문 '$p = 3$, $F = \\mathbb{Z}_{13}$, $\\zeta = [3]$일 때 $\\mathfrak{g}_1$과 $\\mathfrak{g}_2$를 구하라.'의 𝔤₁ = [7] 은 출처 연습문제 4.4(p.90)의 힌트의 2c + 1 을 c = [3] 에서 계산한 것과 같은 원소이다(위수가 3 인 c 에서 c² = −1 − c 이므로 𝔤₁ = c − c² = 2c + 1). 그 확인 질문의 ζ = [3] 은 출처 Example 2.5.9(p.43)가 법 13 에서 x³ − 1 의 근으로 고르는 a₂ = 3 과 같은 원소이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(이차 상호법칙 증명 통독: 프로베니우스 계산, 오일러 판정법을 법 q 에, 소거와 ±1 의 합동). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]라 하자. 정수 $n$에 대한 $\left(\frac{n}{p}\right)$은 [[legendre-symbol|르장드르 기호]]이고, 분수가 아니라 $-1$, $0$, $1$ 가운데 하나인 정수이다. $F$가 [[field|체]]이고 $\zeta \in F^{\times}$가 $\operatorname{ord}(\zeta) = p$인 원소라 하자. $F^{\times}$, 정수 지수의 거듭제곱 $\zeta^k$, $\operatorname{ord}(\zeta)$는 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 진술 첫머리의 것이다. $0$, $1$, 곱 $xy$, 정수 $c$에 의한 정수배 $c \cdot x$는 [[ring|환]]의 표기이다. $F$의 원소의 합 $\sum$는 덧셈군 $(F, +)$에서의, 정수의 합 $\sum$는 덧셈군 $(\mathbb{Z}, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

**가우스 합.** 정수 $a$에 대하여
$$
\mathfrak{g}_a = \sum_{n=1}^{p-1} \left(\frac{n}{p}\right) \cdot \zeta^{an}
$$
을 $\zeta$에 관한 $a$의 **가우스 합**(Gauss sum)이라 한다. 합의 $n$번째 항은 $\zeta^{an}$의 정수 $\left(\frac{n}{p}\right)$배이다. $\mathfrak{g}_a$는 $p$와 $F$와 $\zeta$에 따라 정해지며, 밝혀야 하면 "$\zeta$에 관한 $\mathfrak{g}_a$"라고 쓴다. 출처는 이 합을 $g_a$로 쓰고, 이 항목은 원시근 $g$와 구별하려고 $\mathfrak{g}_a$로 쓴다.

다음이 성립한다. 아래에서 $a$, $b$는 정수이다.

1. (정수배의 합과 곱) $r - 1 \le s$인 정수 $r$, $s$와 $r \le k \le s$인 정수 $k$마다 정해진 정수 $c_k$, 정수 $c$, $d$, 그리고 $x, y \in F$에 대하여 다음이 성립한다.
   - (i) $\sum_{k=r}^{s} (c_k \cdot x) = \Bigl(\sum_{k=r}^{s} c_k\Bigr) \cdot x$이다.
   - (ii) $(c \cdot x)(d \cdot y) = (cd) \cdot (xy)$이고 $c \cdot (d \cdot x) = (cd) \cdot x$이다.
2. (법 $p$로 합동인 수) $a \equiv b \pmod p$이면 $\mathfrak{g}_a = \mathfrak{g}_b$이다.
3. ($a = 0$) $\mathfrak{g}_0 = 0$이다.
4. ($\mathfrak{g}_1$로 나타내기) 모든 정수 $a$에 대하여 $\mathfrak{g}_a = \left(\frac{a}{p}\right) \cdot \mathfrak{g}_1$이다.
5. (시작 번호 $0$) 모든 정수 $a$에 대하여
   $$
   \sum_{n=0}^{p-1} \left(\frac{n}{p}\right) \cdot \zeta^{an} = \mathfrak{g}_a
   $$
   이다.
:::

:::english
Let $p$ be an odd prime. For an integer $n$, $\left(\frac{n}{p}\right)$ is the Legendre symbol; it is not a fraction but an integer among $-1$, $0$, $1$. Let $F$ be a field and $\zeta \in F^{\times}$ an element with $\operatorname{ord}(\zeta) = p$. The group $F^{\times}$, the power $\zeta^k$ with integer exponent, and $\operatorname{ord}(\zeta)$ are as at the beginning of the statement of the entry on a finite field with an element of prime order. $0$, $1$, the product $xy$, and the integer multiple $c \cdot x$ by an integer $c$ are the notation of the entry on rings. A sum $\sum$ of elements of $F$ is the finite sum of the entry on finite sums in a ring in the additive group $(F, +)$, and a sum of integers is the one in the additive group $(\mathbb{Z}, +)$.

**Gauss sum.** For an integer $a$,
$$
\mathfrak{g}_a = \sum_{n=1}^{p-1} \left(\frac{n}{p}\right) \cdot \zeta^{an}
$$
is called the **Gauss sum** of $a$ with respect to $\zeta$. The $n$th term of the sum is the integer multiple of $\zeta^{an}$ by the integer $\left(\frac{n}{p}\right)$. $\mathfrak{g}_a$ depends on $p$, $F$ and $\zeta$; when this must be made explicit we write "$\mathfrak{g}_a$ with respect to $\zeta$". The source writes this sum as $g_a$; this entry writes $\mathfrak{g}_a$ to distinguish it from a primitive root $g$.

The following hold, where $a$ and $b$ are integers.

1. (Sums and products of integer multiples) For integers $r$, $s$ with $r - 1 \le s$, integers $c_k$ given for each integer $k$ with $r \le k \le s$, integers $c$, $d$, and $x, y \in F$:
   - (i) $\sum_{k=r}^{s} (c_k \cdot x) = \Bigl(\sum_{k=r}^{s} c_k\Bigr) \cdot x$.
   - (ii) $(c \cdot x)(d \cdot y) = (cd) \cdot (xy)$ and $c \cdot (d \cdot x) = (cd) \cdot x$.
2. (Congruent integers) If $a \equiv b \pmod p$, then $\mathfrak{g}_a = \mathfrak{g}_b$.
3. ($a = 0$) $\mathfrak{g}_0 = 0$.
4. (In terms of $\mathfrak{g}_1$) For every integer $a$, $\mathfrak{g}_a = \left(\frac{a}{p}\right) \cdot \mathfrak{g}_1$.
5. (Starting index $0$) For every integer $a$,
   $$
   \sum_{n=0}^{p-1} \left(\frac{n}{p}\right) \cdot \zeta^{an} = \mathfrak{g}_a.
   $$
:::

## 직관

$\mathfrak{g}_1$은 $\zeta, \zeta^2, \dots, \zeta^{p-1}$을 더하되, 지수가 이차잉여인 항에는 $+$, 이차비잉여인 항에는 $-$ 부호를 붙인 것입니다. [[sum-of-powers-of-element-of-order-p|위수가 p인 원소의 거듭제곱의 합]]에 의해 부호 없이 더하면 $-1$이 될 뿐이지만, 부호를 붙이면 르장드르 기호의 정보가 합 속에 남습니다. 투표에 비유하면, 각 지수가 찬성($+1$)이나 반대($-1$)를 던지고 그 표마다 $\zeta$의 거듭제곱 하나가 무게로 붙은 셈입니다. 비유의 "표"가 정수 $\left(\frac{n}{p}\right)$, "무게"가 $\zeta^{an}$, 표와 무게를 곱하는 것이 정수배에 해당합니다.

(4)는 $a$를 바꾸어도 새로운 값이 생기지 않는다는 것입니다. $p \nmid a$이면 지수 $n$을 $an$으로 바꾸는 것이 법 $p$로 지수를 다시 늘어놓을 뿐이어서, 부호의 배치만 $\left(\frac{a}{p}\right)$배로 뒤집히거나 그대로 남습니다. $p \mid a$이면 (2)에 의해 $\mathfrak{g}_a = \mathfrak{g}_0$이고, $\mathfrak{g}_0$은 모든 항이 $\left(\frac{n}{p}\right) \cdot 1$이어서 이차잉여와 이차비잉여가 같은 개수라는 것으로 $0$이 됩니다. 이것이 (3)입니다. $\mathfrak{g}_a$는 체 $F$의 원소이고, 정수인 계수 $\left(\frac{n}{p}\right)$은 정수배로만 들어갑니다.

:::remark[(1)–(5)의 증명]
아래에서 "원소 항목의 (2)의 (ii)", "원소 항목의 (2)의 (iii)"은 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (ii), (iii)이고, "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "유한 합의 ($k$)"는 [[finite-sums-in-a-ring|환의 유한 합]]의 ($k$)이다. [[quadratic-residue|이차잉여]]의 (5)에 의해 $p \ge 3$이므로 $p - 1 \ge 2$이고, 정의의 합과 (5)의 합은 유한 합의 기호의 조건을 만족한다.

**(1)** (i) 함수 $\varphi : \mathbb{Z} \to F$를 $\varphi(c) = c \cdot x$로 정한다. [[laws-of-exponents|지수법칙]]의 (6)을 덧셈군 $(F, +)$에 쓰면 모든 정수 $c$, $d$에서 $\varphi(c + d) = (c + d) \cdot x = c \cdot x + d \cdot x = \varphi(c) + \varphi(d)$이다. [[number-groups|수로 이루어진 군]]의 (1)에 의해 $(\mathbb{Z}, +)$는 덧셈 표기로 쓰는 아벨군이므로, [[group-homomorphism|군 준동형]]의 (6)에 의해 $\varphi$는 $(\mathbb{Z}, +)$에서 $(F, +)$로의 준동형이다. 유한 합의 (7)에 의해 $\varphi\bigl(\sum_{k=r}^{s} c_k\bigr) = \sum_{k=r}^{s} \varphi(c_k)$이고, 이것이 (i)이다.

(ii) [[ring-basic-properties|환의 기본 성질]]의 (5)를 두 번 쓰면 $(c \cdot x)(d \cdot y) = c \cdot \bigl(x(d \cdot y)\bigr) = c \cdot \bigl(d \cdot (xy)\bigr)$이고, 지수법칙의 (6)의 $n \cdot (m \cdot a) = (nm) \cdot a$에 의해 이것은 $(cd) \cdot (xy)$이다. 둘째 등식은 지수법칙의 (6) 자체이다.

**(2)** $1 \le n \le p - 1$인 정수 $n$마다, 합동의 반사성([[congruence-is-an-equivalence-relation|합동은 동치관계]]의 (1))에 의해 $n \equiv n \pmod p$이므로 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $an \equiv bn \pmod p$이다. 원소 항목의 (2)의 (iii)에 의해 $\zeta^{an} = \zeta^{bn}$이므로 두 합의 $n$번째 항이 같고, 유한 합의 (3)에 의해 $\mathfrak{g}_a = \mathfrak{g}_b$이다.

**(3)** $0 \cdot n = 0$이므로 원소 항목의 (2)의 (iii)에 의해 모든 항은 $\left(\frac{n}{p}\right) \cdot 1$이다. (1)의 (i)과 기호의 (6)에 의해
$$
\mathfrak{g}_0 = \Bigl(\sum_{n=1}^{p-1} \left(\frac{n}{p}\right)\Bigr) \cdot 1 = 0 \cdot 1 = 0
$$
이다. 마지막 등식은 [[ring|환]]의 정수배의 정의의 $0 \cdot a = 0$이다.

**(4)** $p \mid a$이면 $p \mid a - 0$이므로 $a \equiv 0 \pmod p$이고, (2)와 (3)에 의해 $\mathfrak{g}_a = \mathfrak{g}_0 = 0$이다. 기호의 (1)에 의해 $\left(\frac{a}{p}\right) = 0$이고 $0 \cdot \mathfrak{g}_1 = 0$이므로 등식이 성립한다.

$p \nmid a$라 하자. $a$를 $p$로 나눈 나머지를 $r$이라 하면 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $a \equiv r \pmod p$이고 $0 \le r \le p - 1$이다. $r = 0$이면 $p \mid a$가 되므로 $r \ne 0$이고, [[well-ordering-principle|정렬 원리]]의 (Z5)와 [[prime-number|소수]]의 진술의 (Z1)에 의해 $1 \le r \le p - 1$이다. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $P_p = \{1, \dots, p - 1\}$이므로 $r \in P_p$, 곧 $\gcd(r, p) = 1$이다. $p \ge 2$이므로 [[multiplication-permutes-reduced-residues|법과 서로소인 수를 곱한 나머지의 재배열]]의 (1), (2)에 의해, $rn$을 $p$로 나눈 나머지 $\mu_r(n)$으로 정한 $\mu_r : \{1, \dots, p - 1\} \to \{1, \dots, p - 1\}$은 전단사이고 모든 $n$에서 $\mu_r(n) \equiv rn \pmod p$이다.

$1 \le n \le p - 1$인 $n$마다 $t_n = \left(\frac{n}{p}\right) \cdot \zeta^{n}$이라 하면 $1 \cdot n = n$이므로 $\mathfrak{g}_1 = \sum_{n=1}^{p-1} t_n$이다. [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (2)에 의해 $\sum_{n=1}^{p-1} t_{\mu_r(n)} = \mathfrak{g}_1$이다. 한편 각 $n$에서 기호의 (2)와 원소 항목의 (2)의 (iii)에 의해 $t_{\mu_r(n)} = \left(\frac{rn}{p}\right) \cdot \zeta^{rn}$이고, 기호의 (4)와 (1)의 (ii)에 의해
$$
\begin{aligned}
t_{\mu_r(n)} &= \Bigl(\left(\frac{r}{p}\right)\left(\frac{n}{p}\right)\Bigr) \cdot \zeta^{rn} \\
&= \left(\frac{r}{p}\right) \cdot \Bigl(\left(\frac{n}{p}\right) \cdot \zeta^{rn}\Bigr)
\end{aligned}
$$
이다. 유한 합의 (3)과 (6)의 (iii)에 의해 $\mathfrak{g}_1 = \left(\frac{r}{p}\right) \cdot \mathfrak{g}_r$이다.

$\varepsilon = \left(\frac{a}{p}\right)$라 하자. 기호의 (2)에 의해 $\varepsilon = \left(\frac{r}{p}\right)$이고, $p \nmid a$이므로 기호의 (1)에 의해 $\varepsilon$은 $1$이거나 $-1$이어서 $\varepsilon \varepsilon = 1$이다. (2)에 의해 $\mathfrak{g}_r = \mathfrak{g}_a$이다. 따라서 (1)의 (ii)와 정수배의 정의의 $1 \cdot x = x$에 의해
$$
\begin{aligned}
\varepsilon \cdot \mathfrak{g}_1 &= \varepsilon \cdot (\varepsilon \cdot \mathfrak{g}_a) \\
&= (\varepsilon\varepsilon) \cdot \mathfrak{g}_a = \mathfrak{g}_a
\end{aligned}
$$
이다.

**(5)** $0 \le p - 1$이므로 유한 합의 (2)의 둘째 문장에 의해 왼쪽 합은 $\left(\frac{0}{p}\right) \cdot \zeta^{0} + \mathfrak{g}_a$이다. $p \mid 0$이므로 기호의 (1)에 의해 $\left(\frac{0}{p}\right) = 0$이고, 정수배의 정의에 의해 $0 \cdot \zeta^0 = 0$이므로 왼쪽 합은 $0 + \mathfrak{g}_a = \mathfrak{g}_a$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 11에서 p = 5의 가우스 합]
($11$과 $5$가 소수라는 것은 [[quadratic-residue|이차잉여]]의 (8)로 $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $4^2 > 11$과 $5 = 2 \cdot 2 + 1$, $3^2 > 5$에서 나옵니다.) $F = \mathbb{Z}_{11}$은 [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 체이고, $\zeta = [3]$은 $[3]^5 = [243] = [1]$, $[3] \ne [1]$이므로 [[order-of-an-element|원소의 위수]]의 (1), (2)에 의해 위수가 $5$입니다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $\zeta, \zeta^2, \zeta^3, \zeta^4$는 $[3], [9], [5], [4]$입니다.

$p = 5 = 2 \cdot 2 + 1$이므로 이차잉여의 (6)의 (ii)에 의해 $\{1, 2, 3, 4\}$ 가운데 이차잉여는 $1^2 = 1$, $2^2 = 4$와 합동인 $1$, $4$이고, $2$와 $3$은 이차비잉여입니다. [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{1}{5}\right) = \left(\frac{4}{5}\right) = 1$, $\left(\frac{2}{5}\right) = \left(\frac{3}{5}\right) = -1$입니다. [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $(-1) \cdot x = 1 \cdot (-x) = -x$이고, [[integers-modulo-n|법 n의 정수]]의 (2), (4)로 계산하면
$$
\begin{aligned}
\mathfrak{g}_1 &= [3] - [9] - [5] + [4] \\
&= [-7] = [4]
\end{aligned}
$$
입니다. $\mathfrak{g}_2$의 항은 $\zeta^2, \zeta^4, \zeta^6, \zeta^8$이고 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (iii)에 의해 $\zeta^6 = \zeta$, $\zeta^8 = \zeta^3$이므로
$$
\begin{aligned}
\mathfrak{g}_2 &= [9] - [4] - [3] + [5] \\
&= [7]
\end{aligned}
$$
입니다. $\left(\frac{2}{5}\right) \cdot \mathfrak{g}_1 = -[4] = [7]$이므로 (4)와 맞습니다.
:::

:::example[ζ를 바꾼 가우스 합]
위 예시의 $\mathbb{Z}_{11}$에서 $\zeta' = \zeta^2 = [9]$도 위수가 $5$입니다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $\zeta'$의 $1$제곱부터 $5$제곱은 $[9], [81] = [4], [36] = [3], [27] = [5], [45] = [1]$이고, $[9] \ne [1]$이므로 [[order-of-an-element|원소의 위수]]의 (1), (2)에 의해 그렇습니다. [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (ii)에 의해 $\zeta'^{\,n} = \zeta^{2n}$이므로, $\zeta'$에 관한 $\mathfrak{g}_1$은 $\zeta$에 관한 $\mathfrak{g}_2$와 같은 합이고 그 값은 $[7]$입니다. $\zeta$에 관한 $\mathfrak{g}_1$은 $[4]$였으므로, 같은 $p$와 같은 체에서도 $\zeta$를 바꾸면 $\mathfrak{g}_1$이 달라집니다.
:::

:::counterexample[다섯제곱이 1이 아닌 원소로 만든 합]
정의의 $\zeta$ 자리에 위수가 $5$가 아닌 원소를 넣으면 (4)가 성립하지 않을 수 있습니다. $\mathbb{Z}_{11}$에서 $x = [2]$라 하면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $x^5 = [32] = [10] \ne [1]$이므로 $x$의 위수는 $5$가 아닙니다. 위 예시의 기호 값으로 $s_a = \sum_{n=1}^{4} \left(\frac{n}{5}\right) \cdot x^{an}$을 계산하면, $x, x^2, x^3, x^4$는 $[2], [4], [8], [5]$이고 $x^6 = [64] = [9]$, $x^8 = [256] = [3]$이므로
$$
\begin{aligned}
s_1 &= [2] - [4] - [8] + [5] = [6], \\
s_2 &= [4] - [5] - [9] + [3] = [4]
\end{aligned}
$$
입니다. 그런데 $\left(\frac{2}{5}\right) \cdot s_1 = -[6] = [5]$이므로 $s_2 \ne \left(\frac{2}{5}\right) \cdot s_1$입니다. (4)의 증명에서 $\zeta^{\mu_r(n)} = \zeta^{rn}$을 쓴 단계가 지수를 법 $5$로 줄일 수 없어 깨집니다.
:::

## 확인 질문

:::check[$p = 3$, $F = \mathbb{Z}_{13}$, $\zeta = [3]$일 때 $\mathfrak{g}_1$과 $\mathfrak{g}_2$를 구하라.]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수이고, $2^2 > 3$이므로 $3$도 소수입니다.) [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_{13}$은 체이고 $[3] \ne [0]$이므로 $[3] \in \mathbb{Z}_{13}^{\times}$입니다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $[3]^2 = [9]$, $[3]^3 = [27] = [1]$이고 $[3] \ne [1]$이므로 [[order-of-an-element|원소의 위수]]의 (1), (2)에 의해 $\zeta$의 위수는 $3$입니다. $3 = 2 \cdot 1 + 1$이므로 이차잉여의 (6)의 (ii)에 의해 $1$은 이차잉여, $2$는 이차비잉여이고, [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{1}{3}\right) = 1$, $\left(\frac{2}{3}\right) = -1$입니다. 따라서 $\mathfrak{g}_1 = \zeta - \zeta^2 = [3] - [9] = [-6] = [7]$입니다. [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (iii)에 의해 $\zeta^4 = \zeta$이므로 $\mathfrak{g}_2 = \zeta^2 - \zeta^4 = [9] - [3] = [6]$이고, 이것은 $\left(\frac{2}{3}\right) \cdot \mathfrak{g}_1 = -[7] = [6]$과 같습니다.
:::

:::check[$p = 5$일 때 $\mathfrak{g}_{-7}$과 $\mathfrak{g}_{10}$을 $\mathfrak{g}_1$로 나타내라.]
$-7 \equiv 3 \pmod 5$이므로 [[legendre-symbol|르장드르 기호]]의 (2)에 의해 $\left(\frac{-7}{5}\right) = \left(\frac{3}{5}\right)$입니다. $5 = 2 \cdot 2 + 1$이므로 [[quadratic-residue|이차잉여]]의 (6)의 (ii)에 의해 $3$이 이차잉여라면 $3 \equiv 1$이나 $3 \equiv 4 \pmod 5$여야 하는데 둘 다 아니고, $5 \nmid 3$이므로 $3$은 이차비잉여입니다. 기호의 (1)에 의해 $\left(\frac{3}{5}\right) = -1$이고, (4)에 의해 $\mathfrak{g}_{-7} = (-1) \cdot \mathfrak{g}_1 = -\mathfrak{g}_1$입니다. $5 \mid 10$이므로 기호의 (1)에 의해 $\left(\frac{10}{5}\right) = 0$이고, (4)에 의해 $\mathfrak{g}_{10} = 0 \cdot \mathfrak{g}_1 = 0$입니다.
:::
