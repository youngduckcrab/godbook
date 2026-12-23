---
title: 프로베니우스 원소
title_en: Frobenius Element
aliases: [Frob, 소 아이디얼의 프로베니우스 원소, 프로베니우스 자기동형, Frobenius automorphism at a prime, Artin symbol]
kind: definition
field: number-theory
msc: ["11R32", "11S15"]
level: undergrad
summary: "분기하지 않는 소수 p 위의 소 아이디얼 P 마다, P 를 법으로 p 제곱과 똑같이 움직이는 갈루아 군의 원소가 정확히 하나 있다. 이 프로베니우스 원소의 위수가 잔류 차수이고, 그것이 항등원인 것은 p 가 완전히 갈라질 때이다."
requires: [galois-number-field, galois-group-permutes-primes, decomposition-group, decomposition-group-maps-onto-residue-galois-group, primes-above-a-rational-prime, ramified-primes-and-discriminant, splitting-fields-in-complex-numbers, automorphism-group-of-extension, galois-group-of-finite-field, frobenius-map, order-of-an-element, cyclic-subgroup, left-coset, conjugacy-class, prime-number, quadratic-field, conjugation-on-quadratic-field, splitting-of-primes, discriminant-of-quadratic-field, legendre-symbol, splitting-and-legendre-of-discriminant]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.4절 Frobenius Elements, Proposition 9.4.1 과 그 앞뒤의 본문 p.107; 20장 Exercises, 연습문제 39 의 (c), (d) p.207"
    checked: original
    note: "출처는 분기하지 않을 때 분해군과 잔류체의 갈루아 군의 동형으로 Frob_p 를 정하고, 그것이 (1)의 합동식을 모든 x 에서 만족하는 하나뿐인 원소라고 적는다. Proposition 9.4.1 과 그 증명이 (4)의 등식이고, 그 뒤의 문단이 (4)의 켤레류와 (5)의 앞부분이다. 출처는 아벨군일 때의 공통의 원소를 Artin symbol 이라 부른다. 연습문제 39 는 2 의 세제곱근과 1 의 세제곱근을 붙인 체의 갈루아 군이 S₃ 과 동형임을 보이고 p = 5, 7, 11, 13 의 프로베니우스 원소를 행렬로 구하라는 문제이다. 예시 '2의 세제곱근을 모두 붙인 체의 프로베니우스 원소'가 같은 체에서 5 와 7 을 다룬다."
  - ref: chen-napkin
    loc: "The Frobenius element 장, 첫머리 alg-NT/frobenius.tex:17–24, Frobenius elements 절과 Conjugacy classes 절, alg-NT/frobenius.tex:26–216; Bonus: A Bit on Artin Reciprocity 장, Frobenius element and Artin symbol 절 alg-NT/artin.tex:291–416"
    checked: original
    note: "30–37행의 정리가 정의와 (2)의 위수이고, 72–79행의 보조정리가 (2)와 (3)의 첫 문장이다. 92–142행은 존재를 분해군에서 잔류체로 가는 동형으로 증명한다. 161–176행이 (4)의 켤레류이다. 44–63행의 가우스 정수의 예는 예시 '가우스 정수에서 본 프로베니우스 원소'와 같은 체이고, 64–69행은 생성원에서만 합동식을 보면 된다는 것을 적는다. 189–216행의 예는 X³ − 2 의 근을 모두 붙인 체에서 5 위의 프로베니우스 원소 셋이 근 하나를 고정하고 둘을 맞바꾸는 원소라는 것이고, 예시 '2의 세제곱근을 모두 붙인 체의 프로베니우스 원소'의 p = 5 와 같다. 18행은 p 제곱이 체의 자기동형이 아니라고 적는다. artin.tex 의 절은 같은 내용을 상대 확대로 되풀이한다. 303–320행이 가우스 정수의 예이고, 384–394행이 (5)의 공통의 원소이며, 398–416행의 예는 √2 를 붙인 이차 수체에서 (7)의 (ii)를 얻는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
갈루아 수체와 갈루아 군은 [[galois-number-field|갈루아 수체]], $p$ 위의 소 아이디얼은 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]], 분해군 $\mathsf{D}_P$와 관성군은 [[decomposition-group|분해군과 관성군]], 잔류체 $k_P = \mathcal{O}_K/P$와 준동형 $\rho_P : \mathsf{D}_P \to \operatorname{Aut}(k_P)$는 [[decomposition-group-maps-onto-residue-galois-group|분해군에서 잔류체의 자기동형군으로 가는 준동형]]의 것이다. 분기 지수 $e_P$, 잔류 차수 $f_P$, "분기한다", "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]], $\operatorname{Fr}_p$는 [[frobenius-map|프로베니우스 사상]], 위수는 [[order-of-an-element|원소의 위수]], $\langle a \rangle$는 [[cyclic-subgroup|순환 부분군]], 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]]의 것이다.

$K$는 차수가 $n$인 갈루아 수체이고 $G$는 그 갈루아 군이며, $p$는 [[prime-number|소수]]이고 $P$는 $p$ 위의 $\mathcal{O}_K$의 소 아이디얼이다. $g$는 $p$ 위의 소 아이디얼의 개수이다.

1. ($p$제곱과 합동인 원소) $\sigma \in G$에 대하여, 모든 $x \in \mathcal{O}_K$에서 $\sigma(x) - x^p \in P$인 것은 정확히 $\sigma \in \mathsf{D}_P$이고 $\rho_P(\sigma) = \operatorname{Fr}_p$일 때이다. 이런 $\sigma \in G$는 정확히 $e_P$개이다.

**정의.** $p$가 $K$에서 분기하지 않으면 (1)의 $\sigma$는 정확히 하나이다. 이것을 $P$의 **프로베니우스 원소**(Frobenius element)라 하고 $\operatorname{Frob}_P$로 쓴다. 곧 $\operatorname{Frob}_P$는
$$
\begin{aligned}
&\operatorname{Frob}_P(x) - x^p \in P \\
&\qquad (x \in \mathcal{O}_K)
\end{aligned}
$$
인 하나뿐인 $G$의 원소이다. $\operatorname{Frob}_P$는 수체 $K$의 자기동형이고, $\operatorname{Fr}_p$는 유한체 $k_P$의 자기동형이다. 둘은 다른 대상이고 $\rho_P(\operatorname{Frob}_P) = \operatorname{Fr}_p$로 이어진다. $p$가 $K$에서 분기하면 $\operatorname{Frob}_P$를 정하지 않는다.

아래에서 $p$는 $K$에서 분기하지 않는다.

2. (위수) $\mathsf{D}_P = \langle \operatorname{Frob}_P \rangle$이고 $\operatorname{Frob}_P$의 위수는 $f_P$이며 $f_P\, g = n$이다. $0$ 이상인 모든 정수 $j$와 모든 $x \in \mathcal{O}_K$에서 $(\operatorname{Frob}_P)^j(x) - x^{p^j} \in P$이다.
3. (양 끝) $\operatorname{Frob}_P = i_K$인 것은 정확히 $p$가 $K$에서 완전히 갈라질 때이다. $\iota(p)\mathcal{O}_K$가 소 아이디얼인 것은 정확히 $G = \langle \operatorname{Frob}_P \rangle$일 때이다.
4. (소 아이디얼을 옮길 때) $\tau \in G$이면
   $$
   \operatorname{Frob}_{\tau(P)} = \tau \operatorname{Frob}_P \tau^{-1}
   $$
   이다. $\{\operatorname{Frob}_Q : Q \text{는 } p \text{ 위의 소 아이디얼}\}$은 $G$의 켤레류 $\operatorname{cl}(\operatorname{Frob}_P)$이다.
5. (아벨군일 때) $G$가 아벨군이면 $p$ 위의 모든 소 아이디얼 $Q$에서 $\operatorname{Frob}_Q = \operatorname{Frob}_P$이다. 이 공통의 원소를 $\operatorname{Frob}_p$로 쓴다. $\sigma \in G$에 대하여, $\sigma = \operatorname{Frob}_p$인 것은 정확히 모든 $x \in \mathcal{O}_K$에서 $\sigma(x) - x^p \in \iota(p)\mathcal{O}_K$일 때이다.
6. (근으로 알아보기) $h \in \mathbb{Z}[X]$가 차수가 $1$ 이상인 모닉 다항식이고 $R$이 $h^{\iota}$의 $\mathbb{C}$ 안의 근 전체의 집합이며 $K = \iota(\mathbb{Q})(R)$이고, 서로 다른 모든 $\alpha, \beta \in R$에서 $\alpha - \beta \notin P$라 하자. $\sigma \in G$에 대하여, $\sigma = \operatorname{Frob}_P$인 것은 정확히 모든 $\alpha \in R$에서 $\sigma(\alpha) - \alpha^p \in P$일 때이다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, $p$가 분기하지 않는다는 것은 $p \nmid \Delta_d$라는 것이다. $\Delta_d$는 [[discriminant-of-quadratic-field|이차 수체의 판별식]], $\sigma_d$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 것이다.
   - (i) $\operatorname{Frob}_p = i_K$인 것은 정확히 $p$가 $\mathcal{O}_d$에서 갈라질 때이고, $\operatorname{Frob}_p = \sigma_d$인 것은 정확히 $p$가 $\mathcal{O}_d$에서 관성일 때이다.
   - (ii) $p$가 홀수이면 $p \nmid d$이고, [[legendre-symbol|르장드르 기호]]로
     $$
     \operatorname{Frob}_p(\sqrt{d}) = \iota\!\left(\left(\tfrac{d}{p}\right)\right)\sqrt{d}
     $$
     이다.
:::

:::english
Galois number fields and Galois groups, prime ideals above $p$, the decomposition group $\mathsf{D}_P$, the inertia group, the residue field $k_P = \mathcal{O}_K/P$, the homomorphism $\rho_P : \mathsf{D}_P \to \operatorname{Aut}(k_P)$, the ramification index $e_P$, the residue degree $f_P$, ramification, complete splitting, $\operatorname{Fr}_p$, orders of elements, and conjugacy classes $\operatorname{cl}(a)$ are as in the corresponding entries.

$K$ is a Galois number field of degree $n$ with Galois group $G$, $p$ is a prime number, and $P$ is a prime ideal of $\mathcal{O}_K$ above $p$. The number of prime ideals above $p$ is $g$.

1. (Elements congruent to the $p$th power) For $\sigma \in G$, we have $\sigma(x) - x^p \in P$ for all $x \in \mathcal{O}_K$ exactly when $\sigma \in \mathsf{D}_P$ and $\rho_P(\sigma) = \operatorname{Fr}_p$. There are exactly $e_P$ such $\sigma \in G$.

**Definition.** If $p$ does not ramify in $K$, there is exactly one $\sigma$ as in (1). It is called the **Frobenius element** of $P$ and is written $\operatorname{Frob}_P$. Thus $\operatorname{Frob}_P$ is the unique element of $G$ with $\operatorname{Frob}_P(x) - x^p \in P$ for all $x \in \mathcal{O}_K$. $\operatorname{Frob}_P$ is an automorphism of the number field $K$, while $\operatorname{Fr}_p$ is an automorphism of the finite field $k_P$. They are different objects, related by $\rho_P(\operatorname{Frob}_P) = \operatorname{Fr}_p$. If $p$ ramifies in $K$, we do not define $\operatorname{Frob}_P$.

Below, $p$ does not ramify in $K$.

2. (Order) $\mathsf{D}_P = \langle \operatorname{Frob}_P \rangle$, the order of $\operatorname{Frob}_P$ is $f_P$, and $f_P\, g = n$. For every integer $j \ge 0$ and every $x \in \mathcal{O}_K$, $(\operatorname{Frob}_P)^j(x) - x^{p^j} \in P$.
3. (The two extremes) $\operatorname{Frob}_P = i_K$ exactly when $p$ splits completely in $K$. The ideal $\iota(p)\mathcal{O}_K$ is prime exactly when $G = \langle \operatorname{Frob}_P \rangle$.
4. (Moving the prime ideal) If $\tau \in G$, then $\operatorname{Frob}_{\tau(P)} = \tau \operatorname{Frob}_P \tau^{-1}$. The set $\{\operatorname{Frob}_Q : Q \text{ is a prime ideal above } p\}$ is the conjugacy class $\operatorname{cl}(\operatorname{Frob}_P)$ of $G$.
5. (The abelian case) If $G$ is abelian, then $\operatorname{Frob}_Q = \operatorname{Frob}_P$ for every prime ideal $Q$ above $p$. This common element is written $\operatorname{Frob}_p$. For $\sigma \in G$, we have $\sigma = \operatorname{Frob}_p$ exactly when $\sigma(x) - x^p \in \iota(p)\mathcal{O}_K$ for all $x \in \mathcal{O}_K$.
6. (Recognition on roots) Let $h \in \mathbb{Z}[X]$ be a monic polynomial of degree at least $1$, let $R$ be the set of all roots of $h^{\iota}$ in $\mathbb{C}$, and suppose that $K = \iota(\mathbb{Q})(R)$ and that $\alpha - \beta \notin P$ for all distinct $\alpha, \beta \in R$. For $\sigma \in G$, we have $\sigma = \operatorname{Frob}_P$ exactly when $\sigma(\alpha) - \alpha^p \in P$ for all $\alpha \in R$.
7. (Quadratic fields) Let $d$ be a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$. That $p$ does not ramify means $p \nmid \Delta_d$. Here $\Delta_d$ is the discriminant and $\sigma_d$ the conjugation of the quadratic field.
   - (i) $\operatorname{Frob}_p = i_K$ exactly when $p$ splits in $\mathcal{O}_d$, and $\operatorname{Frob}_p = \sigma_d$ exactly when $p$ is inert in $\mathcal{O}_d$.
   - (ii) If $p$ is odd, then $p \nmid d$ and, with the Legendre symbol, $\operatorname{Frob}_p(\sqrt{d}) = \iota\!\left(\left(\tfrac{d}{p}\right)\right)\sqrt{d}$.
:::

## 직관

유한체에서는 $p$제곱이 덧셈과 곱셈을 모두 지킵니다. 수체에서는 그렇지 않습니다. $(x + y)^p$과 $x^p + y^p$은 대개 다르고, 그 차가 $p$의 배수일 뿐입니다. 프로베니우스 원소는 "$P$를 법으로 보면 $p$제곱"인 진짜 자기동형입니다. 유한체에서만 살던 $p$제곱이 수체의 대칭 가운데 하나로 올라온 셈입니다.

앞 항목에서 잔류체의 자기동형이 모두 분해군에서 온다는 것을 보았습니다. $p$가 분기하지 않으면 관성군이 자명해서 올라오는 원소가 하나로 정해집니다. 분기하면 관성군의 원소만큼 후보가 여럿이어서 하나를 가리킬 수 없습니다.

이 원소 하나에 $p$의 분해가 들어 있습니다. 위수가 잔류 차수이고, 소 아이디얼의 개수는 $n$을 그 위수로 나눈 것입니다. 항등원이면 $p$는 완전히 갈라집니다. 이차 수체와 홀수인 $p$에서는 $\sqrt{d}$의 부호를 바꾸는지가 곧 르장드르 기호입니다. 그래서 소수의 분해를 묻는 문제가 군에서 원소 하나를 찾는 문제로 바뀝니다.

찾는 방법은 (6)이 줍니다. 모든 $x$를 볼 필요 없이 근에서만 $p$제곱과 견주면 됩니다.

## 증명

:::idea
(1)은 $\rho_P$의 정의를 풀어 쓴 것이고, 개수는 핵인 관성군의 위수입니다. 나머지는 합동식을 만족하는 원소가 하나뿐이라는 것을 되풀이해 씁니다. 어떤 원소가 프로베니우스 원소임을 보이려면 합동식만 확인하면 됩니다.
:::

:::hint
(4)에서는 $x \in \mathcal{O}_K$에 대하여 $y = \tau^{-1}(x)$로 두고 $\operatorname{Frob}_P(y) - y^p \in P$에 $\tau$를 쓰세요.
:::

:::proof
**(1)** 모든 $x \in \mathcal{O}_K$에서 $\sigma(x) - x^p \in P$라 하자. $x \in P$이면 $x^p \in P$이므로 $\sigma(x) \in P$이다. 곧 $\sigma(P) \subseteq P$이고 분해군과 관성군의 (1)에 의해 $\sigma \in \mathsf{D}_P$이다. 이때 $\rho_P(\sigma)(x + P) = \sigma(x) + P = x^p + P = \operatorname{Fr}_p(x + P)$이다. 거꾸로 $\sigma \in \mathsf{D}_P$이고 $\rho_P(\sigma) = \operatorname{Fr}_p$이면 모든 $x$에서 $\sigma(x) + P = x^p + P$이다.

앞 항목의 (3)에 의해 $\rho_P(\sigma_0) = \operatorname{Fr}_p$인 $\sigma_0 \in \mathsf{D}_P$가 있다. $\sigma \in \mathsf{D}_P$에 대하여 $\rho_P(\sigma) = \operatorname{Fr}_p$인 것은 $\sigma_0^{-1}\sigma \in \operatorname{Ker} \rho_P = \mathsf{I}_P$인 것과 같다. 따라서 이런 $\sigma$ 전체는 [[left-coset|잉여류]] $\sigma_0 \mathsf{I}_P$이고, 앞 항목의 (4)에 의해 원소가 $|\mathsf{I}_P| = e_P$개이다. $p$가 분기하지 않으면 $e_P = 1$이다.

아래에서 $p$는 분기하지 않고, 따라서 $e_P = 1$이다.

**(2)** 앞 항목의 (5)에 의해 $\rho_P : \mathsf{D}_P \to \operatorname{Aut}(k_P)$는 군의 동형사상이고 $\operatorname{Frob}_P$를 $\operatorname{Fr}_p$로 보낸다. 앞 항목의 (2)에 의해 $\operatorname{Fr}_p$는 $\operatorname{Aut}(k_P)$의 생성원이고 위수가 $f_P$이므로, $\operatorname{Frob}_P$는 $\mathsf{D}_P$의 생성원이고 위수가 $f_P$이다. $e_P f_P g = n$이므로 $f_P\, g = n$이다. $\rho_P((\operatorname{Frob}_P)^j) = (\operatorname{Fr}_p)^j$이고 [[galois-group-of-finite-field|유한체의 갈루아 군]]의 (2)에 의해 이것은 $\operatorname{Fr}_{p^j}$, 곧 $p^j$제곱이다.

**(3)** $\operatorname{Frob}_P = i_K$인 것은 위수 $f_P$가 $1$인 것과 같다. $e_P = 1$이므로 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]]의 (5)의 (i)에 의해 이것은 $p$가 완전히 갈라지는 것과 같다. 같은 (5)의 (iii)에 의해 $\iota(p)\mathcal{O}_K$가 소 아이디얼인 것은 $f_P = n$인 것과 같고, (2)와 $|G| = n$에 의해 이것은 $\langle \operatorname{Frob}_P \rangle = G$인 것과 같다.

**(4)** $x \in \mathcal{O}_K$이고 $y = \tau^{-1}(x)$라 하자. $\operatorname{Frob}_P(y) - y^p \in P$에 $\tau$를 쓰면
$$
\tau \operatorname{Frob}_P \tau^{-1}(x) - x^p \in \tau(P)
$$
이다. $\tau(P)$는 $p$ 위의 소 아이디얼이므로 유일성에 의해 $\tau \operatorname{Frob}_P \tau^{-1} = \operatorname{Frob}_{\tau(P)}$이다. $p$ 위의 소 아이디얼은 모두 어떤 $\tau \in G$에 대한 $\tau(P)$이고 $\tau(P)$는 모두 $p$ 위의 소 아이디얼이므로, 프로베니우스 원소 전체는 $\{\tau \operatorname{Frob}_P \tau^{-1} : \tau \in G\} = \operatorname{cl}(\operatorname{Frob}_P)$이다.

**(5)** $G$가 아벨군이면 (4)에서 $\tau \operatorname{Frob}_P \tau^{-1} = \operatorname{Frob}_P$이다. $\sigma = \operatorname{Frob}_p$이고 $x \in \mathcal{O}_K$이면 $\sigma(x) - x^p$은 $p$ 위의 모든 소 아이디얼에 속한다. $p$가 분기하지 않으므로 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (3)의 (i)에 의해 이런 원소는 $\iota(p)\mathcal{O}_K$에 속한다. 거꾸로 $\iota(p)\mathcal{O}_K \subseteq P$이므로 모든 $x$에서 $\sigma(x) - x^p \in \iota(p)\mathcal{O}_K$이면 $\sigma = \operatorname{Frob}_P$이다.

**(6)** 앞 항목의 (6)에 의해 $R \subseteq \mathcal{O}_K$이고 $p$는 분기하지 않는다. $\sigma = \operatorname{Frob}_P$이면 정의에 의해 조건이 성립한다. 거꾸로 모든 $\alpha \in R$에서 $\sigma(\alpha) - \alpha^p \in P$라 하자. $\operatorname{Frob}_P(\alpha) - \alpha^p \in P$이므로 $\sigma(\alpha) - \operatorname{Frob}_P(\alpha) \in P$이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (vi)에 의해 $\sigma(\alpha)$와 $\operatorname{Frob}_P(\alpha)$는 $R$에 속하므로 가정에 의해 둘은 같다. 같은 항목의 (3)의 (ii)에 의해 $\iota(\mathbb{Q})$와 $R$을 포함하는 $K$의 부분체는 $K$뿐이므로 [[automorphism-group-of-extension|확대의 자기동형군]]의 (4)의 (ii)에 의해 $\sigma = \operatorname{Frob}_P$이다.

**(7)** 분기에 관한 첫 문장은 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (7)이다. $G = \{i_K, \sigma_d\}$는 아벨군이다.

(i) $p$가 분기하지 않으므로 갈라지거나 관성이다. 갈라지는 것은 완전히 갈라지는 것이므로(수체의 정수환에서 소수의 분해의 (7)의 (i)) (3)에 의해 $\operatorname{Frob}_p = i_K$인 것과 같다. 남은 경우에 $\operatorname{Frob}_p = \sigma_d$이다.

(ii) $p$가 홀수이면 이차 수체의 정수환에서 소수의 분해의 (7)에 의해 $p \nmid d$이다. [[splitting-and-legendre-of-discriminant|르장드르 기호로 가르는 소수의 분해]]의 (2)와 (3)에 의해 $\left(\frac{d}{p}\right)$는 $p$가 갈라질 때 $1$, 관성일 때 $-1$이다. $i_K(\sqrt{d}) = \sqrt{d}$이고 $\sigma_d(\sqrt{d}) = -\sqrt{d}$이므로 (i)에서 결론을 얻는다.
:::

## 예시와 반례

:::example[가우스 정수에서 본 프로베니우스 원소]
$K = \iota(\mathbb{Q})(i)$라 합시다. $h = X^2 + 1$의 근은 $i$와 $-i$이고 그 차 $2i$는 홀수인 소수 $p$ 위의 소 아이디얼에 속하지 않습니다. (6)에 의해 $\operatorname{Frob}_p(i)$는 $i$와 $-i$ 가운데 $i^p$과 합동인 것, 곧 $i^p$ 자신입니다. $p$를 $4$로 나눈 나머지가 $1$이면 $\operatorname{Frob}_p$는 항등원이고, $3$이면 켤레를 취하는 자기동형입니다. 실제로 $\operatorname{Frob}_3(1 + i) = 1 - i$이고 $(1 + i)^3 = -2 + 2i$이며, 둘의 차 $3 - 3i$는 $\iota(3)\mathcal{O}_K$에 속합니다.
:::

:::example[근을 $\gamma^2 - 2$로 보내는 자기동형]
$g = X^3 + X^2 - 2X - 1$의 근 $\gamma$를 붙인 체 $K$는 차수가 $3$인 갈루아 수체이고 갈루아 군은 아벨군입니다. $\gamma^2 - 2$도 $g$의 근이므로 $\sigma(\gamma) = \gamma^2 - 2$인 자기동형 $\sigma$가 있습니다. 나머지 두 근은 $\sigma(\gamma)$, $\sigma^2(\gamma)$이므로 모든 근 $\alpha$에서 $\sigma(\alpha) = \alpha^2 - 2$이고, 따라서 $\sigma(\alpha) - \alpha^2 = -2$입니다. 근의 차의 제곱을 모두 곱하면 $49$이므로 $2$ 위의 소 아이디얼은 근의 차를 품지 않습니다. (6)에 의해 $\sigma = \operatorname{Frob}_2$입니다. 위수가 $3$이므로 $\iota(2)\mathcal{O}_K$는 소 아이디얼입니다.
:::

:::example[2의 세제곱근을 모두 붙인 체의 프로베니우스 원소]
$R$이 $X^3 - 2$의 근 전체이고 $L = \iota(\mathbb{Q})(R)$, $G$가 $L$의 갈루아 군이라 합시다. $G$의 원소는 세 근의 치환을 정하고, 치환이 같으면 자기동형도 같습니다. $L$은 갈루아 수체가 아닌 차수 $3$의 부분체를 가지므로 $|G|$는 $3$보다 큰 $3$의 배수이고, 세 근의 치환은 $6$개뿐입니다. 따라서 $|G| = 6$이고 세 근의 치환이 모두 나타납니다.

근의 차의 제곱을 모두 곱하면 $-108 = -2^2 \cdot 3^3$입니다. $p$가 $2$도 $3$도 아니고 $P$가 $p$ 위의 소 아이디얼이면 근의 차는 $P$에 속하지 않으므로 (6)을 쓸 수 있고, 세 근의 류는 $k_P$에서 서로 다릅니다. 근 $\alpha$가 $\operatorname{Frob}_P$로 고정되는 것은 $\alpha^p - \alpha \in P$인 것, 곧 $\alpha$의 류가 $k_P$의 소체에 드는 것입니다. 그래서 고정되는 근의 개수는 $X^3 - 2$를 법 $p$로 줄였을 때 $\mathbb{Z}_p$ 안의 근의 개수입니다.

- $p = 5$: 근은 $3$ 하나입니다. $\operatorname{Frob}_P$는 근 하나를 고정하고 나머지 둘을 맞바꿉니다. $f_P = 2$, $g = 3$이고, 근 둘을 맞바꾸는 원소 셋이 켤레류를 이루므로 $5$ 위의 세 소 아이디얼은 서로 다른 프로베니우스 원소를 갖습니다.
- $p = 7$: 근이 없습니다. $\operatorname{Frob}_P$는 세 근을 차례로 돌리고, $f_P = 3$, $g = 2$입니다.
- $p = 31$: 근은 $4$, $7$, $20$의 셋입니다. $\operatorname{Frob}_P = i_L$이고 $31$은 $L$에서 완전히 갈라집니다.
:::

:::counterexample[분기하는 소수에서 합동식을 만족하는 원소가 둘인 경우]
$K = \iota(\mathbb{Q})(i)$이고 $P$가 $2$ 위의 소 아이디얼이면 $e_P = 2$입니다. $x = a + bi$($a$, $b$는 정수)와 $x^2$의 차, $\overline{x}$와 $x^2$의 차가 모두 $P$에 속하므로 항등원과 켤레를 취하는 자기동형이 둘 다 (1)의 조건을 만족합니다. 그래서 $\operatorname{Frob}_P$를 정하지 않습니다.
:::

:::counterexample[$p$제곱은 정수환의 자기동형이 아니다]
$\operatorname{Frob}_P$를 "$x$를 $x^p$으로 보내는 함수"로 읽으면 안 됩니다. $\iota(\mathbb{Q})(i)$에서 $(1 + i)^3 = -2 + 2i$이지만 $1^3 + i^3 = 1 - i$이므로 세제곱은 덧셈을 지키지 않습니다. $p$제곱과 같은 것은 $P$를 법으로 보았을 때뿐입니다.
:::

## 확인 질문

:::check[$n = 1$이면 프로베니우스 원소는 무엇인가?]
$K = \iota(\mathbb{Q})$이면 $G = \{i_K\}$이고 분기하는 소수가 없으므로 모든 소수 $p$에서 $\operatorname{Frob}_p = i_K$입니다. (5)의 합동식은 모든 정수 $m$에서 $m^p - m$이 $p$의 배수라는 페르마의 작은 정리입니다.
:::

:::check[$\operatorname{Frob}_P = \operatorname{Frob}_Q$이면 $P = Q$인가?]
그렇지 않습니다. $G$가 아벨군이면 $p$ 위의 소 아이디얼은 모두 같은 프로베니우스 원소를 갖습니다. 예를 들어 $\iota(\mathbb{Q})(i)$에서 $5$ 위의 두 소 아이디얼의 프로베니우스 원소는 모두 항등원입니다. $X^3 - 2$의 근을 모두 붙인 체에서도 $31$ 위의 여섯 소 아이디얼은 모두 항등원을 갖습니다.
:::
