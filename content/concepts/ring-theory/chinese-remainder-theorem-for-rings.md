---
title: 환의 중국인의 나머지 정리
title_en: Chinese Remainder Theorem for Rings
aliases: [중국인의 나머지 정리, 환의 CRT, Chinese remainder theorem for rings, CRT for commutative rings]
kind: theorem
field: ring-theory
msc: ["13A15"]
level: undergrad
summary: 단위원을 갖는 가환환 R의 두 아이디얼 I, J가 서로소이면 x − r ∈ I, x − s ∈ J인 x가 있고, a + b = 1인 a ∈ I, b ∈ J로 x = rb + sa라 두면 된다. x를 (x + I, x + J)로 보내는 환 준동형은 핵이 I ∩ J이고, 전사인 것은 정확히 I와 J가 서로소일 때이므로 R/(I ∩ J) ≅ R/I × R/J이다. 쌍마다 서로소인 유한 개의 아이디얼에서도 R/(I₁ ∩ ⋯ ∩ Iₙ)은 몫환들의 직곱과 동형이다.
requires: [set, set-operations, function, mathematical-induction, even-and-odd, finite-direct-product, ring, ring-basic-properties, ring-homomorphism, ideal, quotient-ring, first-isomorphism-theorem-for-rings, ideal-generated-by-finitely-many-elements, product-of-ideals, comaximal-ideals, direct-product-of-rings]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: 16.5절 Lemma 16.41 p.200, Example 16.42 p.201, Theorem 16.43 과 그 증명 p.201. 16.7절 연습문제 39 p.207
    checked: original
    note: "출처 16.7절 연습문제 39(p.207, 'The Chinese Remainder Theorem for Rings')는 환 R 의 아이디얼 I, J 가 I + J = R 을 만족할 때 (a) 모든 r, s 에 대하여 x ≡ r (mod I), x ≡ s (mod J) 의 해가 있고, (b) 두 해는 법 I ∩ J 로 합동이며, (c) 환 동형 R/(I ∩ J) ≅ R/I × R/J 가 있다는 것을 보이라고 한다. 이 항목의 (1), (2), (3)이 각각 이것과 같은 내용이다. 출처는 증명을 연습문제로 남기고, R 에 단위원이나 가환을 요구하지 않는다. 이 항목의 R 은 단위원을 갖는 가환환이다. 출처는 'x ≡ r (mod I)' 를 따로 정의하지 않는다. 이 항목은 이것을 x − r ∈ I, 곧 몫환에서 x + I = r + I 로 쓴다. Lemma 16.41(p.200)은 서로소인 양의 정수 m, n 에 대한 두 합동식의 해를 ms + nt = 1 인 s, t 로 만들고, Theorem 16.43(p.201)은 쌍마다 서로소인 k 개의 양의 정수에 대한 판을 합동식의 개수에 대한 귀납으로 증명하면서 처음 k 개의 해를 법 n1⋯nk 의 합동식 하나로 바꾸어 Lemma 16.41 로 줄인다. (1)의 x = rb + sa 는 Lemma 16.41 의 ms + nt = 1 로 해를 만드는 것과 같은 발상이고, (4)의 증명은 Theorem 16.43 의 귀납과 같은 길이다(처음 n 개의 교집합과 다음 아이디얼이 서로소라는 것은 comaximal-ideals 의 (4)의 (ii)). 예시 'ℤ에서 법 3과 법 7'은 출처 Example 16.42(p.201)가 4s + 5t = 1 인 s, t 로 x ≡ 3 (mod 4), x ≡ 4 (mod 5) 의 해 19 를 구하는 것과 같은 종류의 계산(서로소인 두 법)이다. 확인 질문 'x − r ∈ I이고 x − s ∈ J인 x를 하나 찾았을 때 그런 원소 전체는 무엇인가?'의 답은 정수에서 Lemma 16.41 의 둘째 문장(두 해는 법 mn 으로 합동이다)과 같은 내용이다."
  - ref: stacks-project-algebra
    loc: "Miscellany 절(태그 00DR), Lemma 00DT 와 그 증명, algebra.tex:2615–2665"
    checked: original
    note: "Stacks 의 Lemma 00DT(Chinese remainder, algebra.tex:2615–2665)의 (1)은 a ≠ b 일 때 I_a + I_b = R 인 아이디얼 I_1, …, I_r 에 대하여 I_1 ∩ ⋯ ∩ I_r = I_1I_2⋯I_r 이고 R/(I_1I_2⋯I_r) ≅ R/I_1 × ⋯ × R/I_r 이라고 한다. 이 항목의 (3)과 (4)는 그 동형을 교집합에 대한 몫으로 진술한 것이다. 여러 아이디얼의 곱을 이 항목은 다루지 않는다. Stacks 의 증명은 I_i 를 하나씩 뺀 곱들이 R 을 생성한다는 것을 r 에 대한 귀납으로 보이고, 그 곱들의 원소 a_i 로 1 = a_1 + ⋯ + a_r 을 만든 뒤, 표준 사상 R/(I_1⋯I_r) → R/I_1 × ⋯ × R/I_r 의 전사를 b_1, …, b_r 에 대한 원소 Σ a_i b_i 로 보인다(algebra.tex:2630–2660). 이 항목의 (4)의 전사는 이 대신 처음 n 개에 대한 전사와 (1)로 귀납한다. (1)의 x = rb + sa 는 그 증명의 Σ a_i b_i 에서 r = 2 인 경우와 같은 꼴이다. 이 장의 환은 1 을 갖는 가환환이고 영환도 환으로 본다(Conventions 절, algebra.tex:36)."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ_mn 의 판정과 φ(15), 합동 계산을 다시 했다."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이라 하자. 아이디얼과 $I \cap J$는 [[ideal|아이디얼]]의 것이고, 몫환 $R/I$, 그 원소 $x + I$, 표준 준동형은 [[quotient-ring|몫환]]의 것이다. 아이디얼의 열과 그 교집합 $I_1 \cap \cdots \cap I_n$은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 것이고, 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이며, 서로소와 쌍마다 서로소는 [[comaximal-ideals|서로소인 아이디얼]]의 것이다. 환의 직곱 $R_1 \times R_2$, 환의 열과 그 직곱 $\prod_{k=1}^{n} R_k$는 [[direct-product-of-rings|환의 직곱]]의 것이고, 환 준동형, 핵, 환 동형사상, $\cong$은 [[ring-homomorphism|환 준동형]]의 것이다. 아래에서 $I$와 $J$는 $R$의 아이디얼이다.

1. (해를 만드는 식) $I$와 $J$가 서로소이고 $a \in I$, $b \in J$, $a + b = 1$이라 하자. 그러면 모든 $r, s \in R$에 대하여 $x = rb + sa$는 $x - r \in I$이고 $x - s \in J$이다. 곧 $x + I = r + I$이고 $x + J = s + J$이다.
2. (해 전체) $r, s \in R$이고 $x \in R$이 $x - r \in I$, $x - s \in J$를 만족한다고 하자. $y \in R$이 $y - r \in I$, $y - s \in J$를 만족하는 것은 정확히 $y - x \in I \cap J$일 때이다.
3. (두 아이디얼) 각 $x \in R$에서의 값이 $(x + I, x + J)$인 함수 $\psi : R \to R/I \times R/J$는 환 준동형이고, $\psi(1) = (1 + I, 1 + J)$, $\operatorname{Ker} \psi = I \cap J$이다. $\psi$가 전사인 것은 정확히 $I$와 $J$가 서로소일 때이다. $I$와 $J$가 서로소이면 함수 $\eta : R/(I \cap J) \to R/I \times R/J$로서 모든 $x \in R$에서
   $$
   \eta(x + (I \cap J)) = (x + I, x + J)
   $$
   인 것이 정확히 하나 있고, $\eta$는 환 동형사상이다. 따라서 $R/(I \cap J) \cong R/I \times R/J$이다. 이때 $IJ = I \cap J$이므로 몫환 $R/IJ$는 $R/(I \cap J)$와 같은 환이다.
4. (유한 개의 아이디얼) $n \ge 1$이고 아이디얼의 열 $I_1, \dots, I_n$이 쌍마다 서로소라 하자. 몫환의 열 $R/I_1, \dots, R/I_n$에 대하여, 각 $x \in R$에서의 값이, 모든 $k$에서 $k$번째 성분이 $x + I_k$인 원소인 함수 $\psi_n : R \to \prod_{k=1}^{n} R/I_k$는 전사인 환 준동형이고 $\operatorname{Ker} \psi_n = I_1 \cap \cdots \cap I_n$이다. 따라서
   $$
   R/(I_1 \cap \cdots \cap I_n) \cong \prod_{k=1}^{n} R/I_k
   $$
   이다. 특히 $R$의 원소의 열 $r_1, \dots, r_n$마다, $1 \le k \le n$인 모든 $k$에서 $x - r_k \in I_k$인 $x \in R$이 있고, 그런 $x$ 하나에 대하여 $y \in R$이 모든 $k$에서 $y - r_k \in I_k$를 만족하는 것은 정확히 $y - x \in I_1 \cap \cdots \cap I_n$일 때이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. Ideals and $I \cap J$ are those of the entry on ideals, and the quotient ring $R/I$, its elements $x + I$ and the canonical homomorphism are those of the entry on quotient rings. Sequences of ideals and their intersection $I_1 \cap \cdots \cap I_n$ are those of item (4) of the entry on ideals generated by finitely many elements, the product $IJ$ of ideals is that of the entry on products of ideals, and coprime and pairwise coprime are those of the entry on coprime ideals. The direct product $R_1 \times R_2$ of rings, sequences of rings and their direct product $\prod_{k=1}^{n} R_k$ are those of the entry on direct products of rings, and ring homomorphisms, kernels, ring isomorphisms and $\cong$ are those of the entry on ring homomorphisms. Below, $I$ and $J$ are ideals of $R$.

1. (A formula for a solution) Let $I$ and $J$ be coprime, and let $a \in I$, $b \in J$ with $a + b = 1$. Then for all $r, s \in R$ the element $x = rb + sa$ satisfies $x - r \in I$ and $x - s \in J$, that is, $x + I = r + I$ and $x + J = s + J$.
2. (All solutions) Let $r, s \in R$, and let $x \in R$ satisfy $x - r \in I$ and $x - s \in J$. An element $y \in R$ satisfies $y - r \in I$ and $y - s \in J$ exactly when $y - x \in I \cap J$.
3. (Two ideals) The function $\psi : R \to R/I \times R/J$ whose value at each $x \in R$ is $(x + I, x + J)$ is a ring homomorphism, $\psi(1) = (1 + I, 1 + J)$, and $\operatorname{Ker} \psi = I \cap J$. $\psi$ is surjective exactly when $I$ and $J$ are coprime. If $I$ and $J$ are coprime, then there is exactly one function $\eta : R/(I \cap J) \to R/I \times R/J$ with
   $$
   \eta(x + (I \cap J)) = (x + I, x + J)
   $$
   for all $x \in R$, and $\eta$ is a ring isomorphism. Hence $R/(I \cap J) \cong R/I \times R/J$. In that case $IJ = I \cap J$, so the quotient ring $R/IJ$ is the same ring as $R/(I \cap J)$.
4. (Finitely many ideals) Let $n \ge 1$ and let the sequence of ideals $I_1, \dots, I_n$ be pairwise coprime. For the sequence of quotient rings $R/I_1, \dots, R/I_n$, the function $\psi_n : R \to \prod_{k=1}^{n} R/I_k$ whose value at each $x \in R$ is the element whose $k$-th component is $x + I_k$ for every $k$ is a surjective ring homomorphism, and $\operatorname{Ker} \psi_n = I_1 \cap \cdots \cap I_n$. Hence
   $$
   R/(I_1 \cap \cdots \cap I_n) \cong \prod_{k=1}^{n} R/I_k.
   $$
   In particular, for every sequence $r_1, \dots, r_n$ of elements of $R$ there is $x \in R$ with $x - r_k \in I_k$ for every $k$ with $1 \le k \le n$, and for such an $x$, an element $y \in R$ satisfies $y - r_k \in I_k$ for every $k$ exactly when $y - x \in I_1 \cap \cdots \cap I_n$.
:::

## 직관

정수에서 "$3$으로 나눈 나머지가 $2$이고 $7$로 나눈 나머지가 $3$인 수"를 찾는 문제를 아이디얼로 옮기면 "$x - 2 \in 3\mathbb{Z}$이고 $x - 3 \in 7\mathbb{Z}$인 $x$"를 찾는 문제가 됩니다. 이 항목은 이것을 아무 단위원을 갖는 가환환과 두 아이디얼로 넓힙니다.

열쇠는 $1$을 $a + b$로 쪼개는 것입니다($a \in I$, $b \in J$). $b = 1 - a$는 $I$로 보면 $1$과 같고 $J$로 보면 $0$과 같으며, $a$는 그 반대입니다. 그래서 $x = rb + sa$는 $I$로 보면 $r \cdot 1 + s \cdot 0 = r$과 같고, $J$로 보면 $r \cdot 0 + s \cdot 1 = s$와 같습니다((1)). $b$와 $a$는 두 자리 가운데 한 자리에만 $1$이 있는 원소의 역할을 합니다.

(3)은 이것을 환의 언어로 말한 것입니다. $x$를 두 몫환의 원소의 짝 $(x + I, x + J)$로 보내는 환 준동형은 언제나 핵이 $I \cap J$이고, 서로소라는 가정은 정확히 이것이 전사라는 것입니다. 그러면 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]가 동형을 줍니다. 서로소가 아니면 전사가 깨집니다(반례 '서로소가 아닌 2ℤ와 4ℤ').

## 증명

:::idea
(1)은 $b - 1 = -a$, $a - 1 = -b$를 써서 $x - r$과 $x - s$를 직접 계산한다. (3)은 두 표준 준동형을 짝지은 환 준동형에 (1)과 환의 제1 동형 정리를 쓴다. (4)는 $n$에 대한 귀납으로, 처음 $n$개의 교집합과 $I_{n+1}$이 서로소라는 것과 (1)로 전사를 하나씩 늘린다.
:::

:::hint
(3)에서 $\psi$가 전사이면 $(1 + I, 0 + J)$의 원상 $x$가 있다. $1 = (1 - x) + x$로 쓴다.
:::

:::hint
(4)의 귀납 단계에서 $(g, c) \in \bigl(\prod_{k=1}^{n} R/I_k\bigr) \times R/I_{n+1}$가 주어지면, 귀납 가정으로 $\psi_n(y) = g$인 $y$를, $c = z + I_{n+1}$인 $z$를 얻는다. $y$와 $z$에 (1)을 쓴다.
:::

:::proof
(1) $a + b = 1$이므로 $b - 1 = -a$이고 $a - 1 = -b$이다. 분배법칙과 [[ring-basic-properties|환의 기본 성질]]의 (2)에 의해
$$
\begin{aligned}
x - r &= r(b - 1) + sa \\
&= (s - r)a
\end{aligned}
$$
이고 $a \in I$이므로 흡수에 의해 $x - r \in I$이다. 같은 방법으로 $x - s = rb + s(a - 1) = (r - s)b \in J$이다. [[quotient-ring|몫환]]의 (3)에 의해 $x - r \in I$인 것은 정확히 $x + I = r + I$일 때이고, $J$도 같다.

(2) $y - r \in I$이고 $x - r \in I$이면 $y - x = (y - r) - (x - r) \in I$이다. 거꾸로 $y - x \in I$이고 $x - r \in I$이면 $y - r = (y - x) + (x - r) \in I$이다. 따라서 $y - r \in I$인 것은 정확히 $y - x \in I$일 때이다. $J$도 같으므로, 두 조건을 함께 만족하는 것은 정확히 $y - x \in I \cap J$일 때이다.

(3) [[quotient-ring|몫환]]의 (5)에 의해 $x$를 $x + I$로 보내는 $\pi_I : R \to R/I$와 $x$를 $x + J$로 보내는 $\pi_J : R \to R/J$는 환 준동형이고 $\operatorname{Ker} \pi_I = I$, $\operatorname{Ker} \pi_J = J$이다. $\psi$는 이 둘을 [[direct-product-of-rings|환의 직곱]]의 (4)로 짝지은 것이므로 환 준동형이고 $\operatorname{Ker} \psi = I \cap J$이다. $\psi(1) = (1 + I, 1 + J)$는 정의이다.

$I$와 $J$가 서로소라 하자. [[comaximal-ideals|서로소인 아이디얼]]의 (1)에 의해 $a + b = 1$인 $a \in I$, $b \in J$가 있다. $(P, Q) \in R/I \times R/J$이면 몫환의 원소이므로 $P = r + I$, $Q = s + J$인 $r, s \in R$이 있고, (1)의 $x$에 대하여 $\psi(x) = (x + I, x + J) = (P, Q)$이다. 따라서 $\psi$는 전사이다. 거꾸로 $\psi$가 전사이면 $\psi(x) = (1 + I, 0 + J)$인 $x \in R$이 있다. 몫환의 (3)에 의해 $x - 1 \in I$이고 $x \in J$이므로 $1 - x = -(x - 1) \in I$이고 $1 = (1 - x) + x \in I + J$이다. 서로소인 아이디얼의 (1)에 의해 $I$와 $J$는 서로소이다.

$I$와 $J$가 서로소이면 $\psi$는 전사이므로 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)과 (1)에 의해, 모든 $x$에서 $\eta(x + \operatorname{Ker} \psi) = \psi(x)$인 함수 $\eta$가 정확히 하나 있고 환 동형사상이다. $\operatorname{Ker} \psi = I \cap J$이므로 이것이 진술의 $\eta$이다. 서로소인 아이디얼의 (2)에 의해 $IJ = I \cap J$이므로 두 몫환은 같은 아이디얼에 대한 몫환이다.

(4) 먼저 $n \ge 1$인 모든 $n$과 모든 아이디얼의 열에 대하여 $\psi_n$이 환 준동형이고 그 핵이 $I_1 \cap \cdots \cap I_n$이라는 것을 보인다. 정의역이 $\{1, \dots, n\}$이고 $k$에서의 값이 표준 준동형 $\pi_k : R \to R/I_k$인 함수에 환의 직곱의 (8)의 (iv)를 쓰면 $\psi_n$이 그것으로 만든 환 준동형이다. 그 핵은 모든 $k$에서 $x + I_k = 0 + I_k$, 곧 몫환의 (3)에 의해 모든 $k$에서 $x \in I_k$인 $x$ 전체이고, 이것은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 (ii)의 $I_1 \cap \cdots \cap I_n$이다.

다음으로 $n \ge 1$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "쌍마다 서로소인 길이 $n$인 모든 아이디얼의 열에서 $\psi_n$은 전사이다"를 보인다. $n = 1$이라 하자. 환의 직곱의 (8)의 (ii)의 환 동형사상 $\mu : \prod_{k=1}^{1} R/I_k \to R/I_1$에 대하여 $\mu(\psi_1(x)) = x + I_1$이다. $g \in \prod_{k=1}^{1} R/I_k$이면 $\mu(g) = z + I_1$인 $z \in R$이 있고, $\mu(\psi_1(z)) = \mu(g)$이며 $\mu$가 단사이므로 $\psi_1(z) = g$이다.

$n$에서 성립한다고 하고, 길이 $n + 1$인 아이디얼의 열 $I_1, \dots, I_{n+1}$이 쌍마다 서로소라 하자. 처음 $n$개의 열도 쌍마다 서로소이므로 귀납 가정에 의해 $\psi_n$은 전사이다. $T = I_1 \cap \cdots \cap I_n$이라 하면 서로소인 아이디얼의 (4)의 (ii)에 의해 $T$와 $I_{n+1}$은 서로소이다. 환의 직곱의 (8)의 (iii)의 환 동형사상 $\lambda$에 대하여, 같은 항목의 (8)의 (iv)에 의해 모든 $x \in R$에서 $\lambda(\psi_{n+1}(x)) = (\psi_n(x), x + I_{n+1})$이다. $h \in \prod_{k=1}^{n+1} R/I_k$라 하고 $\lambda(h) = (g, c)$라 하자. 귀납 가정에 의해 $\psi_n(y) = g$인 $y \in R$이 있고, $c$는 몫환의 원소이므로 $c = z + I_{n+1}$인 $z \in R$이 있다. (1)을 서로소인 $T$와 $I_{n+1}$, $r = y$, $s = z$에 쓰면 $x - y \in T$이고 $x - z \in I_{n+1}$인 $x \in R$이 있다. $T = \operatorname{Ker} \psi_n$이므로 [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\psi_n(x) = \psi_n(y) = g$이고, 몫환의 (3)에 의해 $x + I_{n+1} = z + I_{n+1} = c$이다. 따라서 $\lambda(\psi_{n+1}(x)) = (g, c) = \lambda(h)$이고, $\lambda$가 단사이므로 $\psi_{n+1}(x) = h$이다. 곧 $\psi_{n+1}$은 전사이다.

$\psi_n$이 전사이므로 환의 제1 동형 정리의 (3)에 의해 $R/(I_1 \cap \cdots \cap I_n) \cong \prod_{k=1}^{n} R/I_k$이다. 끝으로 $r_1, \dots, r_n$이 $R$의 원소의 열이면, 모든 $k$에서 값이 $r_k + I_k$인 원소 $g \in \prod_{k=1}^{n} R/I_k$가 있고, $\psi_n$이 전사이므로 $\psi_n(x) = g$인 $x$가 있다. 몫환의 (3)에 의해 이것은 모든 $k$에서 $x - r_k \in I_k$라는 것이다. $y$에 대한 조건은 (2)와 같은 계산으로, 모든 $k$에서 $y - r_k \in I_k$인 것이 정확히 모든 $k$에서 $y - x \in I_k$일 때이고, 이것은 $y - x \in I_1 \cap \cdots \cap I_n$이라는 것이다.
:::

## 예시와 반례

:::example[ℤ에서 법 3과 법 7]
환 $\mathbb{Z}$에서 $I = 3\mathbb{Z}$, $J = 7\mathbb{Z}$라 하면 $3 \cdot (-2) + 7 \cdot 1 = 1$이므로 $a = -6 \in I$, $b = 7 \in J$로 $a + b = 1$입니다. $r = 2$, $s = 3$으로 (1)을 쓰면
$$
\begin{aligned}
x &= 2 \cdot 7 + 3 \cdot (-6) \\
&= -4
\end{aligned}
$$
이고, 실제로 $x - 2 = -6 \in 3\mathbb{Z}$, $x - 3 = -7 \in 7\mathbb{Z}$입니다. (2)와 [[comaximal-ideals|서로소인 아이디얼]]의 (5)에 의해 이런 정수 전체는 $-4 + 21\mathbb{Z}$이고, 그 가운데 $0$ 이상 $20$ 이하인 것은 $-4 + 21 = 17$입니다.
:::

:::counterexample[서로소가 아닌 2ℤ와 4ℤ]
환 $\mathbb{Z}$에서 $I = 2\mathbb{Z}$, $J = 4\mathbb{Z}$이면 $2\mathbb{Z} + 4\mathbb{Z} = 2\mathbb{Z}$는 $1$을 품지 않으므로 둘은 서로소가 아닙니다. (3)의 $\psi(x) = (x + 2\mathbb{Z}, x + 4\mathbb{Z})$의 핵은 $2\mathbb{Z} \cap 4\mathbb{Z} = 4\mathbb{Z}$이지만 $\psi$는 전사가 아닙니다. $\psi(x) = (1 + 2\mathbb{Z}, 0 + 4\mathbb{Z})$이려면 $x - 1 \in 2\mathbb{Z}$이고 $x \in 4\mathbb{Z}$여야 하는데, $x = 4k$이면 $x - 1 = 2(2k) - 1$이어서 $x - 1$은 홀수이고 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 짝수가 아닙니다. 그래서 "$x$는 홀수이고 $4$의 배수이다"라는 연립 조건에는 해가 없습니다.
:::

## 확인 질문

:::check[I = R이면 (3)의 동형은 무엇을 말하는가?]
$R$은 모든 아이디얼 $J$와 서로소이고([[comaximal-ideals|서로소인 아이디얼]]의 (1)) $R \cap J = J$이므로, (3)은 $R/J \cong R/R \times R/J$를 말합니다. [[quotient-ring|몫환]]의 (4)의 (iii)에 의해 $R/R$은 원소가 하나인 영환이므로, 이것은 영환과의 직곱이 다른 쪽 환과 동형이라는 것과 맞습니다. $\eta(x + J) = (R, x + J)$입니다.
:::

:::check[x − r ∈ I이고 x − s ∈ J인 x를 하나 찾았을 때 그런 원소 전체는 무엇인가?]
(2)에 의해 $y - x \in I \cap J$인 $y$ 전체, 곧 집합 $x + (I \cap J) = \{x + t : t \in I \cap J\}$입니다. $I$와 $J$가 서로소이면 [[comaximal-ideals|서로소인 아이디얼]]의 (2)에 의해 이것은 $x + IJ$와 같습니다. 정수에서는 이것이 "해는 법 $mn$으로 하나뿐이다"에 해당합니다.
:::
