---
title: R/I 와의 텐서곱
title_en: Tensor Product with R/I
aliases: [몫환과의 텐서곱, 순환 가군의 텐서곱, R ⊗ M, R/I ⊗ M, tensor product with a cyclic module, R/I tensor M, M/IM]
kind: proposition
field: ring-theory
msc: ["13C05", "15A69"]
level: undergrad
summary: "R ⊗ M 은 M 과, R/I ⊗ M 은 M/IM 과 동형이다. 두 아이디얼로 만든 R/I ⊗ R/J 는 R/(I + J) 와 동형이고, 정수에서는 법 m 과 법 n 의 정수의 텐서곱이 법 gcd(m, n) 의 정수가 된다. I ⊗ M 에서 IM 으로 가는 곱셈은 전사이지만 단사가 아닐 수 있다."
requires: [ideal, greatest-common-divisor, integers-modulo-n, module, module-homomorphism, kernel-and-image-of-module-homomorphism, sum-and-intersection-of-submodules, quotient-module, first-isomorphism-theorem-for-modules, monic-relation-of-an-endomorphism, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 연습문제 1, p.225; 4장 연습문제 5의 1, p.226"
    checked: original
    note: "출처는 A/a ⊗ A/b 가 A/(a + b) 와 동형인 것과, 자연스러운 선형사상 A/a ⊗ M → M/aM 이 동형사상인 것을 연습문제로 낸다. (4)와 (2)가 그 진술이다. 뒤의 문제는 스칼라의 환을 A/a 로 바꾸는 말로 이끌지만, 여기서는 R-가군으로만 말하고 역이 되는 준동형을 직접 적어 증명한다."
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Lemma 00CY, algebra.tex:1778–1802"
    checked: original
    note: "출처의 셋째 사상 (r, x) → rx 가 정하는 동형사상 R ⊗ M → M 이 (1)이다. 출처의 증명은 'Omitted.' 한 마디이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 8.1.5, p. 163; Theorem 8.1.8, p. 164; p. 165"
    checked: original
    note: "Theorem 8.1.5 와 Theorem 8.1.8 이 R = ℤ 인 경우의 (1)과, (2)의 아이디얼이 mℤ 인 경우이다. 뒤의 정리는 m 을 곱하는 사상의 완전열에 텐서곱을 취해 증명하고, 이 항목은 역이 되는 준동형을 직접 적는다. (5)의 결과는 p. 165 에 적혀 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M'$이 $R$-가군이며 $I$, $J$가 $R$의 [[ideal|아이디얼]]이라 하자. $I = R$이어도 된다. $R$-준동형과 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것이고, $R/I$와 $M/IM$은 [[quotient-module|몫가군]]이다. $R/I$는 이 항목에서 $R$-가군으로만 본다. $IM$은 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]]이고, 텐서곱 $\otimes_R$와 순수 텐서는 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱 $\varphi \otimes \psi$는 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다.

1. ($R$와의 텐서곱) 모든 $r \in R$, $x \in M$에서 $r \otimes x$를 $rx$로 보내는 $R$-준동형 $R \otimes_R M \to M$이 정확히 하나 있고, 그것은 동형사상이다. 역함수는 $x$를 $1 \otimes x$로 보낸다. 마찬가지로 $x \otimes r$를 $rx$로 보내는 $R$-준동형 $M \otimes_R R \to M$이 정확히 하나 있고 동형사상이다.
2. ($R/I$와의 텐서곱) 모든 $r \in R$, $x \in M$에서 $(r + I) \otimes x$를 $rx + IM$으로 보내는 $R$-준동형
   $$
   \rho_M : R/I \otimes_R M \to M/IM
   $$
   이 정확히 하나 있고, 그것은 동형사상이다. 역함수는 $x + IM$을 $(1 + I) \otimes x$로 보낸다. 따라서 $R/I \otimes_R M$의 모든 원소는 $x \in M$으로 $(1 + I) \otimes x$로 쓰이고, $(1 + I) \otimes x = 0$인 것은 정확히 $x \in IM$일 때이다. 특히 $a \in R$이면 $R/aR \otimes_R M \cong M/aM$이다. $I = R$이면 양쪽이 영가군이다.
3. (자연성) $\varphi : M \to M'$이 $R$-준동형이면, 모든 $x \in M$에서 $x + IM$을 $\varphi(x) + IM'$으로 보내는 $R$-준동형 $\bar{\varphi} : M/IM \to M'/IM'$이 정확히 하나 있고
   $$
   \rho_{M'} \circ (i_{R/I} \otimes \varphi) = \bar{\varphi} \circ \rho_M
   $$
   이다.
4. (두 몫) 모든 $r, s \in R$에서 $(r + I) \otimes (s + J)$를 $rs + (I + J)$로 보내는 $R$-준동형
   $$
   R/I \otimes_R R/J \to R/(I + J)
   $$
   이 정확히 하나 있고, 그것은 동형사상이다. 따라서 $R/I \otimes_R R/J$가 영가군인 것은 정확히 $I + J = R$일 때이다. 또 $R/I \otimes_R R/I \cong R/I$이다.
5. (정수의 경우) $m$, $n$이 자연수이고 $d = \gcd(m, n)$이라 하자. [[integers-modulo-n|법 n의 정수]]를 $\mathbb{Z}$-가군으로 보고 $\mathbb{Z}_m$의 원소 $[a]$를 $[a]_m$으로 쓰면, 모든 정수 $a$, $b$에서 $[a]_m \otimes [b]_n$을 $[ab]_d$로 보내는 동형사상
   $$
   \mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n \to \mathbb{Z}_d
   $$
   가 정확히 하나 있다. 따라서 $\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n$이 영가군인 것은 정확히 $m$과 $n$이 서로소일 때이다.
6. ($I \otimes_R M$에서 $IM$으로) 모든 $a \in I$, $x \in M$에서 $a \otimes x$를 $ax$로 보내는 $R$-준동형 $\mu : I \otimes_R M \to IM$이 정확히 하나 있고, 그것은 전사이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, $M$, $M'$ $R$-modules and $I$, $J$ ideals of $R$. $I = R$ is allowed. $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms, and $R/I$ and $M/IM$ are quotient modules. In this entry $R/I$ is regarded only as an $R$-module. $IM$ is the product of the ideal and the module, the tensor product $\otimes_R$ and pure tensors are those of the tensor product of modules, and the tensor product $\varphi \otimes \psi$ of homomorphisms is that of the tensor product of module homomorphisms.

1. (Tensor product with $R$) There is exactly one $R$-homomorphism $R \otimes_R M \to M$ sending $r \otimes x$ to $rx$ for all $r \in R$, $x \in M$, and it is an isomorphism. Its inverse sends $x$ to $1 \otimes x$. Likewise there is exactly one $R$-homomorphism $M \otimes_R R \to M$ sending $x \otimes r$ to $rx$, and it is an isomorphism.
2. (Tensor product with $R/I$) There is exactly one $R$-homomorphism
   $$
   \rho_M : R/I \otimes_R M \to M/IM
   $$
   sending $(r + I) \otimes x$ to $rx + IM$ for all $r \in R$, $x \in M$, and it is an isomorphism. Its inverse sends $x + IM$ to $(1 + I) \otimes x$. Hence every element of $R/I \otimes_R M$ can be written as $(1 + I) \otimes x$ with $x \in M$, and $(1 + I) \otimes x = 0$ exactly when $x \in IM$. In particular $R/aR \otimes_R M \cong M/aM$ for $a \in R$. If $I = R$, both sides are zero modules.
3. (Naturality) If $\varphi : M \to M'$ is an $R$-homomorphism, there is exactly one $R$-homomorphism $\bar{\varphi} : M/IM \to M'/IM'$ sending $x + IM$ to $\varphi(x) + IM'$ for all $x \in M$, and
   $$
   \rho_{M'} \circ (i_{R/I} \otimes \varphi) = \bar{\varphi} \circ \rho_M.
   $$
4. (Two quotients) There is exactly one $R$-homomorphism
   $$
   R/I \otimes_R R/J \to R/(I + J)
   $$
   sending $(r + I) \otimes (s + J)$ to $rs + (I + J)$ for all $r, s \in R$, and it is an isomorphism. Hence $R/I \otimes_R R/J$ is a zero module exactly when $I + J = R$. Also $R/I \otimes_R R/I \cong R/I$.
5. (The integers) Let $m$, $n$ be natural numbers and $d = \gcd(m, n)$. Regard the integers modulo $n$ as a $\mathbb{Z}$-module and write $[a]_m$ for the element $[a]$ of $\mathbb{Z}_m$. Then there is exactly one isomorphism
   $$
   \mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n \to \mathbb{Z}_d
   $$
   sending $[a]_m \otimes [b]_n$ to $[ab]_d$ for all integers $a$, $b$. Hence $\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n$ is a zero module exactly when $m$ and $n$ are relatively prime.
6. (From $I \otimes_R M$ to $IM$) There is exactly one $R$-homomorphism $\mu : I \otimes_R M \to IM$ sending $a \otimes x$ to $ax$ for all $a \in I$, $x \in M$, and it is surjective.
:::

## 직관

$R \otimes_R M$에서는 스칼라를 왼쪽 자리에서 오른쪽 자리로 모두 옮길 수 있습니다. $r \otimes x = 1 \otimes rx$이므로 왼쪽 자리는 늘 $1$로 만들 수 있고, 남는 정보는 $M$의 원소 하나입니다.

$R/I$로 바꾸어도 $(r + I) \otimes x = (1 + I) \otimes rx$로 옮기는 것은 같습니다. 달라지는 것은 $a \in I$일 때입니다. $(1 + I) \otimes ax$에서 $a$를 왼쪽으로 옮기면 $(a + I) \otimes x = 0$이 됩니다. 그래서 $M$에서 $ax$ 꼴의 원소가 모두 없어지고, 이것들이 생성하는 부분가군이 $IM$입니다. 그 밖에는 아무것도 없어지지 않는다는 것이 동형사상이라는 말의 내용입니다.

$\mathbb{Z}_m$과 $\mathbb{Z}_n$을 묶으면 $m$을 곱해도 $0$이고 $n$을 곱해도 $0$입니다. 두 수의 정수 계수 일차결합을 곱해도 $0$이므로 $\gcd(m, n)$을 곱하면 $0$입니다. 서로소이면 $1$을 곱해도 $0$이어서 남는 것이 없습니다.

## 증명

:::idea
양쪽으로 가는 준동형을 하나씩 만들고 합성이 항등함수임을 생성원에서 확인한다. 텐서곱에서 나가는 쪽은 쌍선형사상으로, 몫가군에서 나가는 쪽은 $0$이 되어야 할 원소를 확인하여 만든다.
:::

:::hint
(2)에서 $x$를 $(1 + I) \otimes x$로 보내는 준동형은 $a \in I$일 때 $ax$를 어디로 보내는가?
:::

:::hint
(4)에서는 $R$에서 $R/I \otimes_R R/J$로 가는 준동형으로 $1$을 $(1 + I) \otimes (1 + J)$로 보내는 것을 생각해 보라. 그 핵에 $I$와 $J$가 모두 들어 있는가?
:::

:::proof
**(2)** [[bilinear-map-of-modules|가군의 쌍선형사상]]의 (6)의 (iii)에 의해 $(r + I, x)$에서의 값이 $rx + IM$인 쌍선형사상 $R/I \times M \to M/IM$이 있다. 가군의 텐서곱의 (4)에 의해 진술의 $R$-준동형 $\rho_M$이 정확히 하나 있다.

$x$를 $(1 + I) \otimes x$로 보내는 함수 $\lambda : M \to R/I \otimes_R M$은 가군의 텐서곱의 (2)에 의해 $R$-준동형이다. $a \in I$, $x \in M$이면
$$
\begin{aligned}
\lambda(ax) &= (1 + I) \otimes (ax) \\
&= (a + I) \otimes x = 0
\end{aligned}
$$
이다. $\operatorname{Ker} \lambda$는 부분가군([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1))이므로 아이디얼과 가군의 곱의 (1)의 (i)에 의해 $IM \subseteq \operatorname{Ker} \lambda$이다. [[first-isomorphism-theorem-for-modules|제1 동형 정리]]의 (1)의 (i)에 의해 $x + IM$을 $(1 + I) \otimes x$로 보내는 $R$-준동형 $\bar{\lambda} : M/IM \to R/I \otimes_R M$이 있다.

$\rho_M(\bar{\lambda}(x + IM)) = 1x + IM = x + IM$이다. 또 순수 텐서에서
$$
\begin{aligned}
\bar{\lambda}\bigl(\rho_M((r + I) \otimes x)\bigr) &= (1 + I) \otimes (rx) \\
&= (r + I) \otimes x
\end{aligned}
$$
이므로 가군의 텐서곱의 (4)에 의해 $\bar{\lambda} \circ \rho_M$은 항등함수이다. 가군 준동형의 (4)의 (ii)에 의해 $\rho_M$은 동형사상이고 $\bar{\lambda}$가 그 역함수이다.

$\bar{\lambda}$가 전사이므로 모든 원소는 $(1 + I) \otimes x$의 꼴이고, $\bar{\lambda}$가 단사이므로 $(1 + I) \otimes x = 0$인 것은 정확히 $x + IM = IM$, 곧 $x \in IM$일 때이다. $I = aR$이면 $IM = aM$이다. 모든 $r \in R$, $x \in M$에서 $(ar)x = a(rx) \in aM$이고 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)에 의해 $aM$은 부분가군이므로 $IM \subseteq aM$이며, $ax \in IM$이므로 $aM \subseteq IM$이다. $I = R$이면 $R/R$은 영가군이고, $RM = M$이므로 $M/RM$도 영가군이다.

**(1)** (2)와 같은 방법으로 증명한다. 스칼라배는 쌍선형사상이므로(가군의 쌍선형사상의 (6)의 (i)) $r \otimes x$를 $rx$로 보내는 $R$-준동형 $\rho$가 정확히 하나 있다. $x$를 $1 \otimes x$로 보내는 함수 $\lambda : M \to R \otimes_R M$은 $R$-준동형이고, $\rho(\lambda(x)) = 1x = x$, $\lambda(\rho(r \otimes x)) = 1 \otimes (rx) = r \otimes x$이다. 뒤의 등식은 순수 텐서에서의 것이므로 $\lambda \circ \rho$는 항등함수이고, $\rho$는 동형사상이다. $M \otimes_R R$에서는 $(x, r)$에서의 값이 $rx$인 함수가 가군의 쌍선형사상의 (3)의 (ii)에 의해 쌍선형사상이고, $x \otimes r = (rx) \otimes 1$이므로 $x$를 $x \otimes 1$로 보내는 준동형으로 같은 계산을 한다.

**(3)** $a \in I$, $x \in M$이면 $\varphi(ax) = a\varphi(x) \in IM'$이다. $\varphi^{-1}(IM')$은 부분가군(핵과 상의 (2))이므로 $IM \subseteq \varphi^{-1}(IM')$, 곧 $\varphi(IM) \subseteq IM'$이다. 제1 동형 정리의 (4)의 (i)에 의해 $\bar{\varphi}$가 정확히 하나 있다. 순수 텐서 $(r + I) \otimes x$에서 두 합성의 값은
$$
\begin{aligned}
\rho_{M'}\bigl((r + I) \otimes \varphi(x)\bigr) &= r\varphi(x) + IM', \\
\bar{\varphi}(rx + IM) &= \varphi(rx) + IM'
\end{aligned}
$$
으로 같다. 가군의 텐서곱의 (4)에 의해 두 준동형은 같다.

**(4)** $r + I = r' + I$이고 $s + J = s' + J$이면
$$
\begin{aligned}
rs - r's' &= (r - r')s + r'(s - s') \\
&\in I + J
\end{aligned}
$$
이다. 따라서 $(r + I, s + J)$에서의 값이 $rs + (I + J)$인 함수 $R/I \times R/J \to R/(I + J)$가 있고, 네 등식은 $R$의 곱셈이 쌍선형사상이라는 데서 나온다. 가군의 텐서곱의 (4)에 의해 진술의 $R$-준동형 $\rho$가 정확히 하나 있다.

$u = (1 + I) \otimes (1 + J)$라 하자. $t$를 $tu$로 보내는 함수 $R \to R/I \otimes_R R/J$는 $R$-준동형이다. $a \in I$이면 $au = (a + I) \otimes (1 + J) = 0$이고, $b \in J$이면 $bu = (1 + I) \otimes (b + J) = 0$이다. 따라서 그 핵은 $I + J$를 포함하고, 제1 동형 정리의 (1)의 (i)에 의해 $t + (I + J)$를 $tu$로 보내는 $R$-준동형 $\lambda$가 있다. $\rho(\lambda(t + (I + J))) = t\,\rho(u) = t + (I + J)$이고
$$
\begin{aligned}
&\lambda\bigl(\rho((r + I) \otimes (s + J))\bigr) \\
&\quad = rs\,u = (r + I) \otimes (s + J)
\end{aligned}
$$
이므로 두 합성은 항등함수이다. 따라서 $\rho$는 동형사상이다. $R/(I + J)$가 영가군인 것은 정확히 $I + J = R$일 때이다. $J = I$이면 $I + I = I$이다.

**(5)** 몫가군의 (7)의 (ii)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}_m$은 $\mathbb{Z}/m\mathbb{Z}$이고, [[ideal|아이디얼]]의 (8)의 (iii)에 의해 $m\mathbb{Z} + n\mathbb{Z} = d\mathbb{Z}$이다. (4)에서 $I = m\mathbb{Z}$, $J = n\mathbb{Z}$로 두면 첫 문장을 얻는다. $\mathbb{Z}_d$는 원소가 $d$개이므로 영가군인 것은 정확히 $d = 1$일 때이고, 이것은 [[greatest-common-divisor|최대공약수]]의 뜻에서 $m$과 $n$이 서로소라는 것이다.

**(6)** 스칼라배 $R \times M \to M$과 포함 함수 $I \to R$를 합성한 함수 $I \times M \to M$은 가군의 쌍선형사상의 (3)의 (i)에 의해 쌍선형사상이고, 값은 모두 부분가군 $IM$에 속한다. 따라서 $IM$으로 가는 쌍선형사상으로 보아도 되고, 가군의 텐서곱의 (4)에 의해 $\mu$가 정확히 하나 있다. $\operatorname{Ran} \mu$는 모든 $ax$($a \in I$, $x \in M$)를 품는 $IM$의 부분가군이므로 아이디얼과 가군의 곱의 (1)의 (i)에 의해 $IM$ 전체이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z}_6$]
$\gcd(4, 6) = 2$이므로 (5)에 의해 $\mathbb{Z}_4 \otimes_{\mathbb{Z}} \mathbb{Z}_6 \cong \mathbb{Z}_2$입니다. $[a]_4 \otimes [b]_6$은 $[ab]_2$로 갑니다. 그래서 $[1]_4 \otimes [1]_6$은 $0$이 아니고, $[3]_4 \otimes [5]_6$은 $[15]_2 = [1]_2$로 가므로 $[1]_4 \otimes [1]_6$과 같은 원소입니다. $[2]_4 \otimes [1]_6$은 $0$입니다.
:::

:::example[$\mathbb{Z} \oplus \mathbb{Z}_{12}$를 소수마다 보기]
$M = \mathbb{Z} \oplus \mathbb{Z}_{12}$이면 $\mathbb{Z}_5 \otimes_{\mathbb{Z}} M \cong M/5M$입니다. $5\mathbb{Z}_{12} = \mathbb{Z}_{12}$이므로 $5M = 5\mathbb{Z} \oplus \mathbb{Z}_{12}$이고 $M/5M \cong \mathbb{Z}_5$입니다. $\mathbb{Z}_3$을 쓰면 $3M = 3\mathbb{Z} \oplus 3\mathbb{Z}_{12}$이고 $M/3M \cong \mathbb{Z}_3 \oplus \mathbb{Z}_3$입니다. 소수 $5$로 볼 때와 $3$으로 볼 때 $M$의 다른 부분이 보입니다.
:::

:::counterexample[$I \otimes_R M \to IM$이 단사가 아닌 경우]
$R = \mathbb{Z}_4$, $I = 2\mathbb{Z}_4 = \{[0], [2]\}$, $M = I$라 합시다. $[2][2] = [0]$이므로 $IM = \{[0]\}$이고 (6)의 $\mu$는 영 준동형입니다. 그런데 $I \otimes_R I$는 영가군이 아닙니다. $r + I$를 $[2]r$로 보내는 함수가 $R$-가군의 동형사상 $R/I \to I$이므로 $I \otimes_R I \cong R/I \otimes_R R/I$이고, (4)에 의해 이것은 $R/I$와 동형입니다. 따라서 $\mu$는 단사가 아닙니다. $[2] \otimes [2]$는 $0$이 아니지만 곱 $[2][2]$는 $0$입니다.
:::

## 확인 질문

:::check[$I \otimes_R I$에서 $[2] \otimes [2] = 4([1] \otimes [1])$로 계산하면 위의 반례에서 $[2] \otimes [2] = 0$이 되지 않는가?]
되지 않습니다. $[1]$은 $I$의 원소가 아니므로 $[1] \otimes [1]$은 $I \otimes_R I$에 없습니다. 이 계산은 $R \otimes_R R$에서만 할 수 있고, 그곳에서는 $[2] \otimes [2] = 0$이 맞습니다. 순수 텐서가 어느 가군의 텐서곱에 있는지를 밝혀야 하는 까닭입니다.
:::

:::check[$IM = M$이면 $R/I \otimes_R M$은 무엇인가?]
(2)에 의해 $M/IM = M/M$, 곧 영가군과 동형입니다. 예컨대 $n$이 자연수이면 $n\mathbb{Q} = \mathbb{Q}$이므로 $\mathbb{Z}_n \otimes_{\mathbb{Z}} \mathbb{Q}$는 영가군입니다.
:::
