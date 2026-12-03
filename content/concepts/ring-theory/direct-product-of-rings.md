---
title: 환의 직곱
title_en: Direct Product of Rings
aliases: [환의 곱, 두 환의 직곱, 여러 환의 직곱, 환의 열, direct product of rings, product ring]
kind: definition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 두 환 R₁, R₂의 곱집합 R₁ × R₂에 덧셈과 곱셈을 성분마다 두면 환이 되고, 이것을 환의 직곱이라 한다. 사영은 전사인 환 준동형이고, 두 환 준동형은 직곱으로 가는 하나의 환 준동형으로 짝지어진다. 단위원을 갖는 두 환의 직곱의 가역원은 성분이 모두 가역원인 것이고, 이 직곱은 (1, 0)(0, 1) = 0이므로 정역이 아니다. 유한 개의 환의 직곱도 같은 방법으로 정한다.
requires: [set, cartesian-product, function, finite-set, number-of-elements-is-unique, group, external-direct-product, finite-direct-product, ring, ring-examples, integers-modulo-n, ring-homomorphism, field, integral-domain, ideal, quotient-ring]
sources:
  - ref: judson-abstract-algebra
    loc: 9.2절 Example 9.20 p.119. 16.7절 연습문제 18 p.205, 연습문제 30 p.206, 연습문제 36, 37 p.207, 부록 B 의 힌트 16.7.37 p.330
    checked: original
    note: "출처 16.7절 연습문제 36(p.207)은 임의의 두 환 R, S 의 곱집합 R × S 에 (r, s) + (r′, s′) = (r + r′, s + s′), (r, s)(r′, s′) = (rr′, ss′) 를 두면 환이 된다는 것을 보이라고 한다. 이 항목의 정의와 (1)은 이것과 같은 내용이다. 출처는 이 환을 곱집합(Cartesian product)이라고만 부르고, 증명은 연습문제로 남긴다. 연습문제 37(p.207)은 x² = x 인 원소를 idempotent 라 부르고, 정역의 idempotent 는 0 과 1 뿐임을 보인 뒤 0, 1 이 아닌 idempotent 를 갖는 환을 찾으라고 한다. 힌트 16.7.37(p.330)은 M₂(ℝ) 에서 찾으라고 한다. 이 항목의 (7)의 (1, 0)(1, 0) = (1, 0) 은 그런 원소를 환의 직곱에서 든 것이다. 확인 질문 'ℤ_2 × ℤ_3에서 곱해서 자기 자신이 되는 원소는 몇 개인가?'는 연습문제 37 뒷부분과 같은 대상(0, 1 이 아닌 idempotent)을 센다. 반례 '첫째 성분으로 넣는 함수는 단위원을 단위원으로 보내지 않는다'의 상 R₁ × {0} 과 그 곱셈의 항등원 (1, 0) 은, 출처 16.7절 연습문제 30(p.206)이 단위원 1_S 를 갖는 부분환 S 에 대하여 1_R = 1_S 인지 증명하거나 반증하라고 묻는 것과 같은 대상(큰 환의 단위원과 다른 부분환의 단위원)이다. 연습문제 18 (c)(p.205)는 전사인 환 준동형이 단위원을 단위원으로 보낸다는 것을 묻는다. 출처 9.2절 Example 9.20(p.119)은 덧셈군 ℤ₂ × ℤ₃ 의 원소 여섯 개를 늘어놓는다. 확인 질문 'ℤ_2 × ℤ_3에서 곱해서 자기 자신이 되는 원소는 몇 개인가?'는 같은 집합을 환으로 본 것이다."
  - ref: stacks-project-algebra
    loc: "Basic notions 절(태그 00AR) 의 목록 항목, algebra.tex:69–72. Open and closed subsets of spectra 절(태그 04PN), Lemma 00ED 와 그 증명, algebra.tex:3821–3850"
    checked: original
    note: "Stacks 의 Basic notions 절의 목록(algebra.tex:69–72)은 idempotent 와, e = 1 이거나 e = 0 인 trivial idempotent 를 낱말로 든다. Lemma 00ED(algebra.tex:3821–3850)는 R = R_1 × R_2 의 스펙트럼에 관한 정리이고, 그 증명(algebra.tex:3842–3843)은 1 = e_1 + e_2, e_1 = (1, 0), e_2 = (0, 1) 로 쓰고 e_1 과 e_2 = 1 − e_1 이 idempotent 라고 적는다. 이 항목의 (7)의 (1, 0)(1, 0) = (1, 0) 은 이 가운데 e_1 에 대한 것과 같은 계산이다. 이 장의 환은 1 을 갖는 가환환이고 영환도 환으로 본다(Conventions 절, algebra.tex:36). 이 항목의 정의는 단위원과 가환을 요구하지 않는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ_mn 의 판정과 φ(15), 합동 계산을 다시 했다."
added: 2026-12-03
---

:::statement
$R_1$과 $R_2$가 [[ring|환]]이라 하자. $0$, $1$, $-a$, 곱 $ab$, 영환은 [[ring|환]]의 것이고, 곱집합 $R_1 \times R_2$와 순서쌍의 같음은 [[cartesian-product|순서쌍과 곱집합]]의 것이다. 환 준동형, 환 동형사상, 핵, $\cong$은 [[ring-homomorphism|환 준동형]]의 것이고, 가역원, 역원 $a^{-1}$, 가역원 전체의 군 $R^{\times}$는 [[field|체]]의 것이며, 영인자는 [[integral-domain|영인자와 정역]]의 것이다. 덧셈군 $(R_1, +)$와 $(R_2, +)$의 [[external-direct-product|두 군의 직곱]]은 덧셈 표기로 쓰는 아벨군 $R_1 \times R_2$이고, 그 덧셈은 $(a, b) + (c, d) = (a + c, b + d)$이다.

**환의 직곱.** $R_1 \times R_2$ 위의 곱셈을 모든 $a, c \in R_1$과 $b, d \in R_2$에서
$$
(a, b)(c, d) = (ac, bd)
$$
로 정한다. 곧 덧셈과 곱셈을 모두 성분마다 한다. 이 덧셈과 곱셈을 가진 $R_1 \times R_2$를 $R_1$과 $R_2$의 **환의 직곱**(direct product of rings)이라 하고 같은 기호 $R_1 \times R_2$로 쓴다. 그 덧셈군은 두 덧셈군의 직곱 그 자체이다. 다음이 성립한다.

1. (환) $R_1 \times R_2$는 환이다. 그 $0$은 $(0, 0)$이고 $-(a, b) = (-a, -b)$이다.
2. (가환과 단위원) $R_1 \times R_2$가 가환환인 것은 정확히 $R_1$과 $R_2$가 둘 다 가환환일 때이다. $R_1$과 $R_2$가 단위원을 갖는 환이면 $R_1 \times R_2$는 단위원 $(1, 1)$을 갖는 환이다.
3. (사영) $p_1(a, b) = a$, $p_2(a, b) = b$인 함수 $p_1 : R_1 \times R_2 \to R_1$과 $p_2 : R_1 \times R_2 \to R_2$는 전사인 환 준동형이고 $\operatorname{Ker} p_1 = \{0\} \times R_2$, $\operatorname{Ker} p_2 = R_1 \times \{0\}$이다.
4. (두 환 준동형의 짝) $S$가 환이고 $\alpha : S \to R_1$, $\beta : S \to R_2$가 환 준동형이면, 각 $x \in S$에서의 값이 $(\alpha(x), \beta(x))$인 함수 $\gamma : S \to R_1 \times R_2$는 환 준동형이고, $p_1 \circ \gamma = \alpha$, $p_2 \circ \gamma = \beta$이며 $\operatorname{Ker} \gamma = \operatorname{Ker} \alpha \cap \operatorname{Ker} \beta$이다. $S$, $R_1$, $R_2$가 단위원을 갖는 환이고 $\alpha(1) = 1$, $\beta(1) = 1$이면 $\gamma(1) = (1, 1)$이다.
5. (환 준동형의 곱) $R_1'$과 $R_2'$이 환이고 $\varphi : R_1 \to R_1'$, $\psi : R_2 \to R_2'$이 환 준동형이면, 각 $(a, b)$에서의 값이 $(\varphi(a), \psi(b))$인 함수 $R_1 \times R_2 \to R_1' \times R_2'$은 환 준동형이다. $\varphi$와 $\psi$가 환 동형사상이면 이 함수도 환 동형사상이다. 따라서 $R_1 \cong R_1'$이고 $R_2 \cong R_2'$이면 $R_1 \times R_2 \cong R_1' \times R_2'$이다.
6. (가역원) $R_1$과 $R_2$가 단위원을 갖는 환이라 하자. $(a, b)$가 $R_1 \times R_2$의 가역원인 것은 정확히 $a \in R_1^{\times}$이고 $b \in R_2^{\times}$일 때이고, 그때 $(a, b)^{-1} = (a^{-1}, b^{-1})$이다. 따라서 $(R_1 \times R_2)^{\times} = R_1^{\times} \times R_2^{\times}$이고, 군 $(R_1 \times R_2)^{\times}$는 두 군 $R_1^{\times}$와 $R_2^{\times}$의 직곱과 집합도 연산도 같은 군이다. $R_1^{\times}$와 $R_2^{\times}$가 [[finite-set|유한집합]]이면 $(R_1 \times R_2)^{\times}$도 유한집합이고 그 [[number-of-elements-is-unique|원소의 개수]]는 $|R_1^{\times}| \cdot |R_2^{\times}|$이다.
7. (영인자) $R_1$과 $R_2$가 단위원을 갖는 가환환이면 $(1, 0)(0, 1) = (0, 0)$이고 $(1, 0)$과 $(0, 1)$은 $(0, 0)$이 아니므로, $(1, 0)$은 $R_1 \times R_2$의 영인자이다. 따라서 $R_1 \times R_2$는 정역이 아니고 체도 아니다. 또 $(1, 0)(1, 0) = (1, 0)$이고 $(1, 0)$은 $(0, 0)$과도 단위원 $(1, 1)$과도 다르다.
8. (유한 개의 환) $n$이 $0$ 이상인 정수라 하자. 정의역이 $\{1, \dots, n\}$이고 각 $k$에서의 값 $R_k$가 환인 [[function|함수]]를 길이 $n$인 **환의 열**이라 하고 $R_1, \dots, R_n$으로 쓴다. 덧셈군의 열 $(R_1, +), \dots, (R_n, +)$의 [[finite-direct-product|여러 군의 직곱]] $\prod_{k=1}^{n} R_k$에 곱셈을 성분마다, 곧 모든 $k$에서 $(gh)(k) = g(k)h(k)$($R_k$의 곱)인 원소 $gh$로 정한 것을 환의 열 $R_1, \dots, R_n$의 **직곱**이라 하고 같은 기호 $\prod_{k=1}^{n} R_k$로 쓴다. $n \ge 3$이면 $R_1 \times \cdots \times R_n$으로도 쓴다.
   - (i) $\prod_{k=1}^{n} R_k$는 환이고, 그 $0$은 모든 $k$에서 값이 $0$인 원소이다. $n = 0$이면 이 환은 영환이다. 모든 $R_k$가 가환환이면 $\prod_{k=1}^{n} R_k$도 가환환이다. $n \ge 1$이고 모든 $R_k$가 단위원을 갖는 환이면 $\prod_{k=1}^{n} R_k$는 모든 $k$에서 값이 $R_k$의 단위원인 원소를 단위원으로 갖는 환이다.
   - (ii) ($n = 1$, $n = 2$) 여러 군의 직곱의 (2)의 두 동형사상, 곧 $g$를 $g(1)$로 보내는 $\prod_{k=1}^{1} R_k \to R_1$과 $g$를 $(g(1), g(2))$로 보내는 $\prod_{k=1}^{2} R_k \to R_1 \times R_2$는 환 동형사상이다.
   - (iii) (끝 인자 떼기) $R_1, \dots, R_{n+1}$이 길이 $n + 1$인 환의 열이면, 여러 군의 직곱의 (3)의 동형사상, 곧 $g$를 $(g', g(n+1))$로 보내는 함수 $\lambda : \prod_{k=1}^{n+1} R_k \to \bigl(\prod_{k=1}^{n} R_k\bigr) \times R_{n+1}$은 환 동형사상이다. 여기서 $g'$은 $g$를 $\{1, \dots, n\}$으로 제한한 것이다.
   - (iv) (환 준동형의 짝) $S$가 환이고, 정의역이 $\{1, \dots, n\}$이며 각 $k$에서의 값 $\alpha_k$가 환 준동형 $S \to R_k$인 함수가 주어져 있다고 하자. 각 $x \in S$에서의 값이, 모든 $k$에서 $k$번째 성분이 $\alpha_k(x)$인 원소인 함수 $\gamma : S \to \prod_{k=1}^{n} R_k$는 환 준동형이고, $\operatorname{Ker} \gamma = \{x \in S : 1 \le k \le n$인 모든 $k$에서 $\alpha_k(x) = 0\}$이다. 길이가 $n + 1$이면, 처음 $n$개의 $\alpha_1, \dots, \alpha_n$으로 같은 방법으로 만든 환 준동형을 $\gamma' : S \to \prod_{k=1}^{n} R_k$라 할 때 (iii)의 $\lambda$에 대하여 모든 $x \in S$에서 $\lambda(\gamma(x)) = (\gamma'(x), \alpha_{n+1}(x))$이다.
:::

:::english
Let $R_1$ and $R_2$ be rings. The notation $0$, $1$, $-a$, the product $ab$ and the zero ring are those of the entry on rings, and the Cartesian product $R_1 \times R_2$ and equality of ordered pairs are those of the entry on ordered pairs and Cartesian products. Ring homomorphisms, ring isomorphisms, kernels and $\cong$ are those of the entry on ring homomorphisms; units, the inverse $a^{-1}$ and the group of units $R^{\times}$ are those of the entry on fields; zero divisors are those of the entry on zero divisors and integral domains. The direct product of the additive groups $(R_1, +)$ and $(R_2, +)$ is the abelian group $R_1 \times R_2$ written additively, with addition $(a, b) + (c, d) = (a + c, b + d)$.

**Direct product of rings.** Define a multiplication on $R_1 \times R_2$ by
$$
(a, b)(c, d) = (ac, bd)
$$
for all $a, c \in R_1$ and $b, d \in R_2$. That is, both addition and multiplication are taken componentwise. The set $R_1 \times R_2$ with this addition and multiplication is called the **direct product of the rings** $R_1$ and $R_2$ and is denoted by the same symbol $R_1 \times R_2$. Its additive group is exactly the direct product of the two additive groups. The following hold.

1. (Ring) $R_1 \times R_2$ is a ring. Its $0$ is $(0, 0)$, and $-(a, b) = (-a, -b)$.
2. (Commutativity and unity) $R_1 \times R_2$ is a commutative ring exactly when $R_1$ and $R_2$ are both commutative rings. If $R_1$ and $R_2$ are rings with unity, then $R_1 \times R_2$ is a ring with unity $(1, 1)$.
3. (Projections) The functions $p_1 : R_1 \times R_2 \to R_1$ and $p_2 : R_1 \times R_2 \to R_2$ with $p_1(a, b) = a$ and $p_2(a, b) = b$ are surjective ring homomorphisms, and $\operatorname{Ker} p_1 = \{0\} \times R_2$, $\operatorname{Ker} p_2 = R_1 \times \{0\}$.
4. (Pairing two ring homomorphisms) If $S$ is a ring and $\alpha : S \to R_1$, $\beta : S \to R_2$ are ring homomorphisms, then the function $\gamma : S \to R_1 \times R_2$ whose value at each $x \in S$ is $(\alpha(x), \beta(x))$ is a ring homomorphism, $p_1 \circ \gamma = \alpha$, $p_2 \circ \gamma = \beta$, and $\operatorname{Ker} \gamma = \operatorname{Ker} \alpha \cap \operatorname{Ker} \beta$. If $S$, $R_1$, $R_2$ are rings with unity and $\alpha(1) = 1$, $\beta(1) = 1$, then $\gamma(1) = (1, 1)$.
5. (Product of ring homomorphisms) If $R_1'$ and $R_2'$ are rings and $\varphi : R_1 \to R_1'$, $\psi : R_2 \to R_2'$ are ring homomorphisms, then the function $R_1 \times R_2 \to R_1' \times R_2'$ whose value at each $(a, b)$ is $(\varphi(a), \psi(b))$ is a ring homomorphism. If $\varphi$ and $\psi$ are ring isomorphisms, so is this function. Hence if $R_1 \cong R_1'$ and $R_2 \cong R_2'$, then $R_1 \times R_2 \cong R_1' \times R_2'$.
6. (Units) Let $R_1$ and $R_2$ be rings with unity. $(a, b)$ is a unit of $R_1 \times R_2$ exactly when $a \in R_1^{\times}$ and $b \in R_2^{\times}$, and then $(a, b)^{-1} = (a^{-1}, b^{-1})$. Hence $(R_1 \times R_2)^{\times} = R_1^{\times} \times R_2^{\times}$, and the group $(R_1 \times R_2)^{\times}$ has the same set and the same operation as the direct product of the groups $R_1^{\times}$ and $R_2^{\times}$. If $R_1^{\times}$ and $R_2^{\times}$ are finite sets, then $(R_1 \times R_2)^{\times}$ is a finite set with $|R_1^{\times}| \cdot |R_2^{\times}|$ elements.
7. (Zero divisors) If $R_1$ and $R_2$ are commutative rings with unity, then $(1, 0)(0, 1) = (0, 0)$ while neither $(1, 0)$ nor $(0, 1)$ is $(0, 0)$, so $(1, 0)$ is a zero divisor of $R_1 \times R_2$. Hence $R_1 \times R_2$ is neither an integral domain nor a field. Moreover $(1, 0)(1, 0) = (1, 0)$, and $(1, 0)$ differs both from $(0, 0)$ and from the unity $(1, 1)$.
8. (Finitely many rings) Let $n$ be an integer with $n \ge 0$. A function with domain $\{1, \dots, n\}$ whose value $R_k$ at each $k$ is a ring is called a **sequence of rings** of length $n$ and is written $R_1, \dots, R_n$. The direct product $\prod_{k=1}^{n} R_k$ of the sequence of additive groups $(R_1, +), \dots, (R_n, +)$ in the sense of the entry on direct products of several groups, with the multiplication defined componentwise, that is, $gh$ is the element with $(gh)(k) = g(k)h(k)$ (the product in $R_k$) for all $k$, is called the **direct product** of the sequence of rings $R_1, \dots, R_n$ and is denoted by the same symbol $\prod_{k=1}^{n} R_k$. For $n \ge 3$ it is also written $R_1 \times \cdots \times R_n$.
   - (i) $\prod_{k=1}^{n} R_k$ is a ring whose $0$ is the element with value $0$ at every $k$. If $n = 0$, this ring is the zero ring. If every $R_k$ is a commutative ring, so is $\prod_{k=1}^{n} R_k$. If $n \ge 1$ and every $R_k$ is a ring with unity, then $\prod_{k=1}^{n} R_k$ is a ring with unity, namely the element whose value at each $k$ is the unity of $R_k$.
   - (ii) ($n = 1$, $n = 2$) The two isomorphisms of item (2) of the entry on direct products of several groups, namely $\prod_{k=1}^{1} R_k \to R_1$ sending $g$ to $g(1)$ and $\prod_{k=1}^{2} R_k \to R_1 \times R_2$ sending $g$ to $(g(1), g(2))$, are ring isomorphisms.
   - (iii) (Splitting off the last factor) If $R_1, \dots, R_{n+1}$ is a sequence of rings of length $n + 1$, then the isomorphism of item (3) of the entry on direct products of several groups, that is, the function $\lambda : \prod_{k=1}^{n+1} R_k \to \bigl(\prod_{k=1}^{n} R_k\bigr) \times R_{n+1}$ sending $g$ to $(g', g(n+1))$, is a ring isomorphism. Here $g'$ is the restriction of $g$ to $\{1, \dots, n\}$.
   - (iv) (Pairing ring homomorphisms) Let $S$ be a ring, and suppose we are given a function with domain $\{1, \dots, n\}$ whose value $\alpha_k$ at each $k$ is a ring homomorphism $S \to R_k$. The function $\gamma : S \to \prod_{k=1}^{n} R_k$ whose value at each $x \in S$ is the element whose $k$-th component is $\alpha_k(x)$ for every $k$ is a ring homomorphism, and $\operatorname{Ker} \gamma = \{x \in S : \alpha_k(x) = 0$ for every $k$ with $1 \le k \le n\}$. For length $n + 1$, if $\gamma' : S \to \prod_{k=1}^{n} R_k$ is the ring homomorphism made in the same way from the first $n$ maps $\alpha_1, \dots, \alpha_n$, then $\lambda(\gamma(x)) = (\gamma'(x), \alpha_{n+1}(x))$ for all $x \in S$, with $\lambda$ as in (iii).
:::

## 직관

두 환을 나란히 놓고 두 계산을 따로따로 하는 것이 환의 직곱입니다. $(a, b)$와 $(c, d)$를 더하거나 곱하면 첫째 자리끼리, 둘째 자리끼리 계산하고, 두 자리는 서로 섞이지 않습니다. 그래서 환의 성질 가운데 "모든 원소에 대해 등식이 성립한다"는 꼴의 것(결합법칙, 분배법칙, 교환법칙)은 두 자리에서 따로 성립하면 직곱에서도 성립합니다.

반대로 "곱이 $0$이면 한쪽이 $0$이다"는 꼴의 성질은 직곱에서 깨집니다((7)). $(1, 0)$은 첫째 자리에만, $(0, 1)$은 둘째 자리에만 무언가가 있어서, 둘을 곱하면 두 자리 모두 $0$이 됩니다. 두 환이 정역이나 체여도 그 직곱은 정역이 아닙니다.

(4)는 직곱으로 가는 환 준동형을 만드는 방법입니다. 두 자리로 가는 환 준동형을 하나씩 정하면 직곱으로 가는 환 준동형이 하나 생기고, 그 핵은 두 핵에 함께 든 원소입니다. 예컨대 아이디얼 $I$, $J$에 대한 두 [[quotient-ring|몫환]]으로 가는 표준 준동형을 짝지으면 $R \to R/I \times R/J$를 얻고, 그 핵은 $I \cap J$입니다.

:::remark[(1)–(7)의 증명]
(1) [[external-direct-product|두 군의 직곱]]의 (1)과 (7)에 의해 $(R_1 \times R_2, +)$는 아벨군이고 그 항등원은 $(0, 0)$, $(a, b)$의 역원은 $(-a, -b)$이다. $(a, b)$, $(c, d)$, $(e, f) \in R_1 \times R_2$라 하자. 곱셈의 정의와 $R_1$, $R_2$의 곱셈의 결합법칙에 의해
$$
\begin{aligned}
&((a, b)(c, d))(e, f) \\
&\quad = ((ac)e, (bd)f) \\
&\quad = (a(ce), b(df)) \\
&\quad = (a, b)((c, d)(e, f))
\end{aligned}
$$
이다. 같은 방법으로 $R_1$, $R_2$의 분배법칙에 의해 $(a, b)((c, d) + (e, f)) = (a(c + e), b(d + f)) = (ac + ae, bd + bf) = (a, b)(c, d) + (a, b)(e, f)$이고, 오른쪽 분배법칙도 같다. 따라서 $R_1 \times R_2$는 환이다.

(2) $R_1$과 $R_2$가 가환환이면 $(a, b)(c, d) = (ac, bd) = (ca, db) = (c, d)(a, b)$이다. 거꾸로 $R_1 \times R_2$가 가환환이고 $a, c \in R_1$이면 $(ac, 0) = (a, 0)(c, 0) = (c, 0)(a, 0) = (ca, 0)$이므로 [[cartesian-product|순서쌍의 같음]]에 의해 $ac = ca$이다. $R_2$도 같다. $R_1$과 $R_2$가 단위원을 갖는 환이면 $(1, 1)(a, b) = (a, b) = (a, b)(1, 1)$이므로 $(1, 1)$은 곱셈의 항등원이고, $R_1$에서 $1 \ne 0$이므로 $(1, 1) \ne (0, 0)$이다.

(3) $p_1((a, b) + (c, d)) = a + c = p_1(a, b) + p_1(c, d)$이고 $p_1((a, b)(c, d)) = ac = p_1(a, b)p_1(c, d)$이다. $a \in R_1$이면 $p_1(a, 0) = a$이므로 전사이다. $p_1(a, b) = 0$인 것은 정확히 $a = 0$일 때이므로 $\operatorname{Ker} p_1 = \{0\} \times R_2$이다. $p_2$도 같다.

(4) $x, y \in S$이면 $\alpha$와 $\beta$가 환 준동형이므로
$$
\begin{aligned}
\gamma(xy) &= (\alpha(x)\alpha(y), \beta(x)\beta(y)) \\
&= \gamma(x)\gamma(y)
\end{aligned}
$$
이고 합도 같다. $p_1(\gamma(x)) = \alpha(x)$, $p_2(\gamma(x)) = \beta(x)$이다. $\gamma(x) = (0, 0)$인 것은 정확히 $\alpha(x) = 0$이고 $\beta(x) = 0$일 때이므로 $\operatorname{Ker} \gamma = \operatorname{Ker} \alpha \cap \operatorname{Ker} \beta$이다. 마지막 문장은 $\gamma(1) = (\alpha(1), \beta(1))$에서 나온다.

(5) 이 함수를 $\mu$라 하자. $\mu((a, b)(c, d)) = (\varphi(ac), \psi(bd)) = (\varphi(a)\varphi(c), \psi(b)\psi(d)) = \mu(a, b)\mu(c, d)$이고 합도 같다. $\varphi$와 $\psi$가 환 동형사상이면 [[ring-homomorphism|환 준동형]]의 (1)에 의해 둘은 덧셈군의 동형사상이므로, 두 군의 직곱의 (6)에 의해 $\mu$는 덧셈군의 동형사상이고 특히 전단사이다. 따라서 $\mu$는 환 동형사상이다.

(6) (2)에 의해 $R_1 \times R_2$의 단위원은 $(1, 1)$이다. $(a, b)(c, d) = (1, 1)$이고 $(c, d)(a, b) = (1, 1)$인 것은 순서쌍의 같음에 의해 정확히 $ac = 1$, $ca = 1$, $bd = 1$, $db = 1$일 때이다. 따라서 $(a, b)$가 가역원인 것은 정확히 $a$와 $b$가 가역원일 때이고, 그때 [[field|체]]의 정의의 역원의 유일성에 의해 $(a, b)^{-1} = (a^{-1}, b^{-1})$이다. 그러므로 두 집합 $(R_1 \times R_2)^{\times}$와 $R_1^{\times} \times R_2^{\times}$는 같다. 군 $(R_1 \times R_2)^{\times}$의 연산은 $R_1 \times R_2$의 곱셈을 제한한 것이고, 그 값 $(ac, bd)$는 두 군 $R_1^{\times}$, $R_2^{\times}$([[field|체]]의 (1))의 직곱의 연산의 값과 같다. 원소의 개수는 [[external-direct-product|두 군의 직곱]]의 (3)이다.

(7) $(1, 0)(0, 1) = (1 \cdot 0, 0 \cdot 1) = (0, 0)$이다. $R_1$에서 $1 \ne 0$이므로 $(1, 0) \ne (0, 0)$이고, $R_2$에서 $1 \ne 0$이므로 $(0, 1) \ne (0, 0)$이다. (2)에 의해 $R_1 \times R_2$는 단위원을 갖는 가환환이므로 [[integral-domain|영인자와 정역]]의 정의에 의해 $(1, 0)$은 영인자이고 $R_1 \times R_2$는 정역이 아니다. 체는 정역이므로([[field|체]]의 (3)) 체도 아니다. $(1, 0)(1, 0) = (1, 0)$이고, $(1, 0) \ne (1, 1)$은 $R_2$에서 $0 \ne 1$이기 때문이다.
:::

:::remark[(8)의 증명]
(i) [[finite-direct-product|여러 군의 직곱]]의 (1)에 의해 $\prod_{k=1}^{n} R_k$는 덧셈에 대해 아벨군이고 그 항등원은 모든 $k$에서 값이 $0$인 원소이다. 곱 $gh$는 모든 $k$에서 $(gh)(k) = g(k)h(k) \in R_k$인 원소로 정해진다. 두 원소가 같은 것은 모든 $k$에서 성분이 같을 때이므로, 곱셈의 결합법칙과 분배법칙은 성분마다 $R_k$의 결합법칙과 분배법칙에서 나온다. 예컨대 모든 $k$에서 $((gh)l)(k) = (g(k)h(k))l(k) = g(k)(h(k)l(k)) = (g(hl))(k)$이다. 따라서 $\prod_{k=1}^{n} R_k$는 환이다. $n = 0$이면 여러 군의 직곱의 (1)에 의해 원소가 하나이므로 [[ring|환]]의 (1)에 의해 영환이다. 가환도 성분마다 나온다. $n \ge 1$이고 모든 $R_k$가 단위원을 가지면, 모든 $k$에서 $u(k) = 1_{R_k}$인 원소 $u$는 성분마다 곱셈의 항등원이고, $R_1$에서 $1 \ne 0$이므로 $u(1) \ne 0$, 곧 $u$는 $0$이 아니다.

(ii) 두 함수는 여러 군의 직곱의 (2)에 의해 덧셈군의 동형사상이므로 전단사이다. 곱도 지킨다. $(gh)(1) = g(1)h(1)$이고, $((gh)(1), (gh)(2)) = (g(1)h(1), g(2)h(2)) = (g(1), g(2))(h(1), h(2))$이기 때문이다.

(iii) $\lambda$는 여러 군의 직곱의 (3)에 의해 덧셈군의 동형사상이다. $gh$를 $\{1, \dots, n\}$으로 제한한 것은 $g'h'$이고 $(gh)(n+1) = g(n+1)h(n+1)$이므로, (1)의 곱셈의 정의에 의해 $\lambda(gh) = (g'h', g(n+1)h(n+1)) = \lambda(g)\lambda(h)$이다.

(iv) $\gamma(x)$는 모든 $k$에서 $\gamma(x)(k) = \alpha_k(x) \in R_k$이므로 $\prod_{k=1}^{n} R_k$의 원소이다. 모든 $k$에서 $\gamma(xy)(k) = \alpha_k(xy) = \alpha_k(x)\alpha_k(y) = (\gamma(x)\gamma(y))(k)$이므로 $\gamma(xy) = \gamma(x)\gamma(y)$이고, 합도 같다. $\gamma(x)$가 $0$인 것은 정확히 모든 $k$에서 $\alpha_k(x) = 0$일 때이다. 길이가 $n + 1$이면 $\gamma(x)$를 $\{1, \dots, n\}$으로 제한한 것은 모든 $k \le n$에서 값이 $\alpha_k(x)$이므로 $\gamma'(x)$이고, $\gamma(x)(n+1) = \alpha_{n+1}(x)$이다.
:::

## 예시와 반례

:::example[ℤ × ℤ의 가역원]
환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))는 단위원을 갖는 가환환이고 [[field|체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$입니다. (6)에 의해 $(\mathbb{Z} \times \mathbb{Z})^{\times} = \{1, -1\} \times \{1, -1\}$이고, 그 원소는 $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$의 네 개입니다. 예컨대 $(1, 2)$는 둘째 성분 $2$가 $\mathbb{Z}$의 가역원이 아니므로 가역원이 아닙니다. (7)에 의해 $(1, 0)(0, 1) = (0, 0)$이므로 $\mathbb{Z} \times \mathbb{Z}$는 정역이 아닙니다.
:::

:::counterexample[첫째 성분으로 넣는 함수는 단위원을 단위원으로 보내지 않는다]
$R_1$과 $R_2$가 단위원을 갖는 환일 때, 각 $a \in R_1$에서의 값이 $(a, 0)$인 함수 $\iota_1 : R_1 \to R_1 \times R_2$는 단사인 환 준동형입니다. $\iota_1(ab) = (ab, 0) = (a, 0)(b, 0)$이고 합도 같기 때문입니다. 그러나 $\iota_1(1) = (1, 0)$이고, $R_2$에서 $0 \ne 1$이므로 이것은 $R_1 \times R_2$의 단위원 $(1, 1)$이 아닙니다. 상 $R_1 \times \{0\}$에서는 $(1, 0)$이 곱셈의 항등원이지만, 이것은 큰 환 $R_1 \times R_2$의 곱셈의 항등원과 다른 원소입니다. [[ring-homomorphism|환 준동형]]의 정의는 단위원을 단위원으로 보낼 것을 요구하지 않으므로 $\iota_1$은 환 준동형이고, 단위원을 단위원으로 보내지는 않습니다.
:::

## 확인 질문

:::check[ℤ_2 × ℤ_3에서 곱해서 자기 자신이 되는 원소는 몇 개인가?]
네 개입니다. [[ring-examples|환의 예]]의 (3)에 의해 $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 단위원을 갖는 가환환입니다. $(a, b)(a, b) = (aa, bb)$이므로 $(a, b)(a, b) = (a, b)$인 것은 정확히 $aa = a$이고 $bb = b$일 때입니다. $\mathbb{Z}_2$에서는 $[0][0] = [0]$, $[1][1] = [1]$이고, $\mathbb{Z}_3$에서는 $[0][0] = [0]$, $[1][1] = [1]$, $[2][2] = [4] = [1] \ne [2]$입니다. 따라서 그런 원소는 $([0], [0])$, $([1], [1])$, $([1], [0])$, $([0], [1])$의 네 개이고, 뒤의 두 개는 $0$도 단위원도 아닙니다.
:::

:::check[R₁이 영환이면 R₁ × R₂는 어떤 환인가?]
$R_2$와 동형인 환입니다. $R_1 = \{0\}$이면 $R_1 \times R_2 = \{(0, b) : b \in R_2\}$이고, (3)의 사영 $p_2$는 전사인 환 준동형이며 $\operatorname{Ker} p_2 = R_1 \times \{0\} = \{(0, 0)\}$입니다. [[ring-homomorphism|환 준동형]]의 (2)에 의해 $p_2$는 단사이므로 환 동형사상이고, $R_1 \times R_2 \cong R_2$입니다. 이때 $R_2$가 단위원을 갖는 가환환이어도 (7)은 쓸 수 없습니다. 영환은 단위원을 갖는 환이 아니기 때문입니다.
:::
