---
title: 지표군의 예
title_en: Examples of Character Groups
aliases: [순환군의 지표군, 클라인 네 원소 군의 지표군, 지표군의 표, examples of character groups, character group of a cyclic group]
kind: proposition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 원소가 n 개인 순환군 ℤ_n 의 지표군은 지표 λ_1 이 생성하는 원소 n 개인 순환군이고, 지표의 곱과 켤레는 첨자의 덧셈과 부호 바꾸기이다. 실수값 지표는 n 이 홀수이면 하나, 짝수이면 둘이다. ℤ_4 와 ℤ_6 의 지표군을 값의 표로 적고, ℤ_2 × ℤ_2 의 지표군은 네 지표가 모두 실수값이라 순환군이 아님을 본다.
requires: [group, power-in-a-group, group-homomorphism, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, number-groups, integers-modulo-n, external-direct-product, subset-of-finite-set, complex-field, complex-conjugate, power-of-a-complex-number, unit-circle-parametrization, roots-of-unity, complex-orthonormal-examples, even-and-odd, representation-examples, linear-characters, characters-of-finite-abelian-groups, dual-group-of-finite-abelian-group, orthogonality-of-characters-of-abelian-groups, real-valued-characters-of-abelian-groups]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "5장 Representation Theory of Finite Abelian Groups over C, Exercise 5.7 (p.26); 2장 Representation of a Group, 2.1절 Commutator Subgroup and One Dimensional Representations, Exercise 2.26 (p.15); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.5 (p.57); 19장 Fröbenius Reciprocity, Example 19.4 (p.88–89)"
    checked: original
    note: "출처 Exercise 5.7 (2)(p.26)는 ℤ/nℤ 의 지표 전체가 χ₁(r) = e^{2πir/n}, χ_k = χ₁^k 로 정한 {χ_k | 0 ≤ k ≤ n − 1} 이고 χ₁ 이 생성하는 위수 n 인 군이라는 것을 증명하게 한다. 이 항목의 (1)의 (i), (iii)이 같은 내용이다. Exercise 2.26(p.15)은 G = ℤ/nℤ, S_n, D_n 의 Ĝ 를 직접 계산하게 한다. 그 가운데 ℤ/nℤ 가 (1)과 같은 대상이다. Exercise 5.7 (1)(p.26)은 G = G₁ × G₂ 이면 Ĝ ≅ Ĝ₁ × Ĝ₂ 임을 증명하게 한다. (4)는 G₁ = G₂ = ℤ₂ 에서 Ĝ 의 네 원소를 직접 적은 것이다. Example 12.5(p.57)는 ℤ/nℤ 의 지표가 χ_r(s) = e^{2πirs/n} 인 n 개라고 적는다. (1)의 (i)과 같은 대상이다. Example 19.4(p.88–89)는 클라인 4원군 V₄ = {e, a, b, c} 의 네 지표 φ₁, …, φ₄ 의 값이 모두 ±1 인 표를 적는다. (4)와 반례 '원소의 개수가 같아도 지표군의 모양은 다를 수 있다'의 ℤ₂ × ℤ₂ 와 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 1번 (p.35)"
    checked: original
    note: "출처 3.3절 Examples 의 1번(p.35)은 ρ(m) = e^{2πim/n} 으로 ℤ_n∨ = {ρ^k : k = 0, …, n − 1} 이라 적는다. 이 항목의 (1)의 (i), (iii)과 같은 내용이다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.2절 Group characters, main.tex:247–249 (p.15)"
    checked: original
    note: "출처(main.tex:247, p.15)는 위수 n 인 원소 g 가 생성하는 순환군에서 지표가 g 의 상 ω(1 의 n제곱근)로 정해지고 χ_ω 를 ω 로 정한 지표라 하며, ω = e^{2πi/n} 일 때 g^i 를 χ_{ω^i} 로 보내는 사상이 동형이라 적는다. 이 항목의 (1)의 (iii)이 ℤ_n 에서의 같은 내용이다. 이어서(main.tex:249) G 를 순환군의 곱 G₁ × … × G_k 로 쓴 뒤 χ(g) = χ₁(g₁)χ₂(g₂)⋯χ_k(g_k) 로 G 의 지표를 만들고 모든 지표가 이렇게 생긴다고 적는다. 이 항목의 (4)의 θ_{a,b} 가 G₁ = G₂ = ℤ₂ 에서 같은 꼴로 만든 지표이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림 증명 통독, 예의 수치와 출처 인용 대조"
updated: 2026-12-17
---

:::statement
지표군 $\widehat{G}$, $u_G$와 그 성질의 번호는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], 실수값 지표는 [[real-valued-characters-of-abelian-groups|실수값 지표]]의 것이다. 군 $(\mathbb{Z}_n, +)$와 $[j]$는 [[number-groups|수로 이루어진 군]]의 (4)와 [[integers-modulo-n|법 n의 정수]], 그 위의 $\lambda_k$는 [[representation-examples|표현의 예]]의 (4), 곧 모든 정수 $j$에서 $\lambda_k([j]) = \omega_n^{jk}$인 1차원 지표이다. $\omega_n$은 [[roots-of-unity|1 의 거듭제곱근]], 순환군과 $\langle \lambda \rangle$는 [[cyclic-subgroup|순환 부분군]], 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], 직곱 $G \times H$와 사영 $p_1$, $p_2$는 [[external-direct-product|외부 직곱]]의 것이다. 아래의 각 군은 유한 아벨군이다.

다음이 성립한다.

1. ($\mathbb{Z}_n$) $n$이 자연수이고 $G = \mathbb{Z}_n$이라 하자.
   - (i) $\widehat{G} = \{\lambda_k : k \in \mathbb{Z},\ 0 \le k \le n - 1\}$이고, 이 $n$개는 서로 다르다.
   - (ii) 정수 $k$, $l$에 대하여 $\lambda_k\lambda_l = \lambda_{k+l}$이고 $\overline{\lambda_k} = \lambda_{-k}$이다. $\lambda_k = \lambda_l$인 것은 정확히 $n \mid k - l$일 때이다.
   - (iii) 군 $\widehat{G}$에서 모든 정수 $k$에 대하여 $\lambda_1^k = \lambda_k$이다. 따라서 $\widehat{G} = \langle \lambda_1 \rangle$이고 $\operatorname{ord}(\lambda_1) = n$이다. 곧 $\widehat{G}$는 $\lambda_1$이 생성하는 원소 $n$개인 순환군이다.
   - (iv) $0 \le k \le n - 1$이면 $\lambda_k$가 실수값 지표인 것은 정확히 $k = 0$이거나 $2k = n$일 때이다. 따라서 $n$이 홀수이면 실수값 지표는 $\lambda_0 = u_G$ 하나이고, $n = 2m$인 자연수 $m$이 있으면 실수값 지표는 $\lambda_0$과 $\lambda_m$ 둘이며 모든 정수 $j$에서 $\lambda_m([j]) = (-1)^j$이다.
2. ($\mathbb{Z}_4$) $\omega_4 = i$이고, $0 \le j, k \le 3$에서 $\lambda_k([j]) = i^{jk}$의 값은 다음 표와 같다.

   | | $[0]$ | $[1]$ | $[2]$ | $[3]$ |
   |---|---|---|---|---|
   | $\lambda_0$ | $1$ | $1$ | $1$ | $1$ |
   | $\lambda_1$ | $1$ | $i$ | $-1$ | $-i$ |
   | $\lambda_2$ | $1$ | $-1$ | $1$ | $-1$ |
   | $\lambda_3$ | $1$ | $-i$ | $-1$ | $i$ |

   실수값 지표는 $\lambda_0$과 $\lambda_2$이고, $\overline{\lambda_1} = \lambda_3$이다. $\lambda_3^2 = \lambda_2$, $\lambda_3^3 = \lambda_1$이고 $\widehat{\mathbb{Z}_4} = \langle \lambda_1 \rangle = \langle \lambda_3 \rangle$이다.
3. ($\mathbb{Z}_6$) 실수값 지표는 $\lambda_0$과 $\lambda_3$이고, 모든 정수 $j$에서 $\lambda_3([j]) = (-1)^j$이다. $\overline{\lambda_1} = \lambda_5$이고 $\overline{\lambda_2} = \lambda_4$이다. 곧 실수값이 아닌 네 지표는 서로 켤레인 두 쌍 $\{\lambda_1, \lambda_5\}$, $\{\lambda_2, \lambda_4\}$로 나뉜다.
4. ($\mathbb{Z}_2 \times \mathbb{Z}_2$) $G = \mathbb{Z}_2 \times \mathbb{Z}_2$라 하고, $\lambda_0$, $\lambda_1$을 $\mathbb{Z}_2$ 위의 것이라 하자. $a, b \in \{0, 1\}$마다 $\theta_{a,b} = (\lambda_a \circ p_1)(\lambda_b \circ p_2)$로 두면(점마다 곱) 다음이 성립한다.
   - (i) $\theta_{a,b} \in \widehat{G}$이고, 모든 정수 $j$, $k$에서 $\theta_{a,b}(([j], [k])) = (-1)^{aj}(-1)^{bk}$이다.
   - (ii) $\widehat{G} = \{\theta_{0,0}, \theta_{1,0}, \theta_{0,1}, \theta_{1,1}\}$이고, 이 넷은 서로 다르며 $\theta_{0,0} = u_G$이다.
   - (iii) 네 지표는 모두 실수값 지표이고, 모든 $\theta \in \widehat{G}$에서 $\theta^2 = u_G$이다. 따라서 $\widehat{G}$는 순환군이 아니다.
:::

:::english
The character group $\widehat{G}$, $u_G$, real-valued characters, $(\mathbb{Z}_n, +)$ and $[j]$, the characters $\lambda_k$ of $\mathbb{Z}_n$ with $\lambda_k([j]) = \omega_n^{jk}$, $\omega_n$, cyclic groups and $\langle \lambda \rangle$, the order $\operatorname{ord}$, and direct products with the projections $p_1$, $p_2$ are those of the corresponding entries. Each group below is a finite abelian group.

The following hold.

1. ($\mathbb{Z}_n$) Let $n$ be a natural number and $G = \mathbb{Z}_n$.
   - (i) $\widehat{G} = \{\lambda_k : k \in \mathbb{Z},\ 0 \le k \le n - 1\}$, and these $n$ characters are distinct.
   - (ii) For integers $k$, $l$: $\lambda_k\lambda_l = \lambda_{k+l}$ and $\overline{\lambda_k} = \lambda_{-k}$. Moreover $\lambda_k = \lambda_l$ exactly when $n \mid k - l$.
   - (iii) In the group $\widehat{G}$, $\lambda_1^k = \lambda_k$ for every integer $k$. Hence $\widehat{G} = \langle \lambda_1 \rangle$ and $\operatorname{ord}(\lambda_1) = n$; that is, $\widehat{G}$ is a cyclic group of $n$ elements generated by $\lambda_1$.
   - (iv) For $0 \le k \le n - 1$, $\lambda_k$ is real-valued exactly when $k = 0$ or $2k = n$. Hence if $n$ is odd, the only real-valued character is $\lambda_0 = u_G$; if $n = 2m$ for a natural number $m$, the real-valued characters are $\lambda_0$ and $\lambda_m$, and $\lambda_m([j]) = (-1)^j$ for every integer $j$.
2. ($\mathbb{Z}_4$) $\omega_4 = i$, and for $0 \le j, k \le 3$ the values $\lambda_k([j]) = i^{jk}$ are given by the table above. The real-valued characters are $\lambda_0$ and $\lambda_2$, and $\overline{\lambda_1} = \lambda_3$. Also $\lambda_3^2 = \lambda_2$, $\lambda_3^3 = \lambda_1$, and $\widehat{\mathbb{Z}_4} = \langle \lambda_1 \rangle = \langle \lambda_3 \rangle$.
3. ($\mathbb{Z}_6$) The real-valued characters are $\lambda_0$ and $\lambda_3$, with $\lambda_3([j]) = (-1)^j$ for every integer $j$. Moreover $\overline{\lambda_1} = \lambda_5$ and $\overline{\lambda_2} = \lambda_4$; the four characters that are not real-valued fall into the two conjugate pairs $\{\lambda_1, \lambda_5\}$ and $\{\lambda_2, \lambda_4\}$.
4. ($\mathbb{Z}_2 \times \mathbb{Z}_2$) Let $G = \mathbb{Z}_2 \times \mathbb{Z}_2$ and let $\lambda_0$, $\lambda_1$ be those of $\mathbb{Z}_2$. For $a, b \in \{0, 1\}$ put $\theta_{a,b} = (\lambda_a \circ p_1)(\lambda_b \circ p_2)$ (pointwise product). Then:
   - (i) $\theta_{a,b} \in \widehat{G}$ and $\theta_{a,b}(([j], [k])) = (-1)^{aj}(-1)^{bk}$ for all integers $j$, $k$.
   - (ii) $\widehat{G} = \{\theta_{0,0}, \theta_{1,0}, \theta_{0,1}, \theta_{1,1}\}$, these four are distinct, and $\theta_{0,0} = u_G$.
   - (iii) All four are real-valued and $\theta^2 = u_G$ for every $\theta \in \widehat{G}$. Hence $\widehat{G}$ is not cyclic.
:::

## 직관

순환군의 지표는 생성원 $[1]$에서의 값 하나로 정해지고, 그 값은 $1$ 의 $n$제곱근입니다. 지표를 곱하면 값이 곱해지고, $1$ 의 $n$제곱근 $\omega_n^k$끼리 곱하면 지수가 더해지므로, 지표의 곱은 첨자의 덧셈이 됩니다. 그래서 $\mathbb{Z}_n$의 지표군은 다시 $\mathbb{Z}_n$처럼 생겼고 $\lambda_1$이 생성합니다. 켤레는 단위원 위의 수에서 역수이므로 첨자의 부호를 바꿉니다.

실수값 지표는 켤레가 자기 자신인 것, 곧 $\lambda_{-k} = \lambda_k$인 것이고 이것은 $n \mid 2k$입니다. $0 \le k < n$에서 이것이 되는 것은 $k = 0$과, $n$이 짝수일 때 그 절반뿐입니다. 절반 $\lambda_{n/2}$는 생성원에서 $-1$을 주는 지표입니다.

$\mathbb{Z}_2 \times \mathbb{Z}_2$는 순환군이 아니고, 그 지표군도 순환군이 아닙니다. 모든 원소가 제곱하면 항등원이 되는 군에서는 지표의 값도 제곱하면 $1$이므로 지표가 모두 실수값입니다. 원소가 $4$개인데 모든 원소의 위수가 $2$ 이하이므로 생성원이 없습니다.

## 증명

:::idea
(1)은 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)과 표현의 예의 (4)에서 지표 전체와 같음의 조건을 가져오고, 곱·켤레·거듭제곱은 지수법칙으로 값마다 계산합니다. 실수값의 판정은 실수값 지표의 (1)의 (ii)를 $n \mid 2k$로 바꾼 것입니다. (2), (3)은 (1)에 $n = 4$, $n = 6$을 넣고, (4)는 네 지표를 만들어 서로 다름을 보인 뒤 원소의 개수로 전부임을 얻습니다.
:::

:::hint
- $\omega_n^k \in \mathbb{T}$이므로 그 켤레는 역수 $\omega_n^{-k}$입니다([[roots-of-unity|1 의 거듭제곱근]]의 (2), [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)).
- 지표군에서의 거듭제곱은 값의 거듭제곱입니다([[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (4)).
- 원소가 $4$개인 집합의 부분집합이 원소를 $4$개 가지면 전체와 같습니다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)).
:::

:::proof
**1의 증명.** $\omega = \omega_n$으로 쓴다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega \in \mu_n \subseteq \mathbb{T}$이고 $\omega \ne 0$이며, 모든 정수 $k$에서 $\omega^k \in \mu_n$이다. $G = \mathbb{Z}_n$은 아벨군이다([[number-groups|수로 이루어진 군]]의 (4)).

(i) [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\operatorname{Irr}(\mathbb{Z}_n) = \{\lambda_k : 0 \le k \le n - 1\}$이고 이 $n$개는 서로 다르다. [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (2)에 의해 $\widehat{G} = \operatorname{Irr}(G)$이다.

(ii) 모든 정수 $j$에서 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 $\lambda_k([j])\lambda_l([j]) = \omega^{jk}\omega^{jl} = \omega^{j(k+l)} = \lambda_{k+l}([j])$이고, 값마다 비교해 $\lambda_k\lambda_l = \lambda_{k+l}$이다. $\omega^{jk} \in \mathbb{T}$이므로 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{\omega^{jk}} = (\omega^{jk})^{-1} = \omega^{-jk} = \omega^{j(-k)}$이고, 따라서 $\overline{\lambda_k} = \lambda_{-k}$이다. 마지막 문장은 [[representation-examples|표현의 예]]의 (4)의 (ii)이다.

(iii) 지표군의 (4)에 의해 모든 정수 $j$에서 $\lambda_1^k([j]) = \lambda_1([j])^k = (\omega^{j})^k = \omega^{jk} = \lambda_k([j])$이므로 $\lambda_1^k = \lambda_k$이다. 따라서 [[cyclic-subgroup|순환 부분군]]의 정의에 의해 $\langle \lambda_1 \rangle = \{\lambda_1^k : k \in \mathbb{Z}\} = \{\lambda_k : k \in \mathbb{Z}\}$이고, 이것은 $\widehat{G}$의 부분집합이며 (i)의 $\widehat{G}$의 원소를 모두 포함하므로 $\widehat{G}$와 같다. $\widehat{G}$는 원소가 $n$개인 유한군이고 $\lambda_1$이 그 생성원이므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $\operatorname{ord}(\lambda_1) = n$이다.

(iv) [[real-valued-characters-of-abelian-groups|실수값 지표]]의 (1)에 의해 $\lambda_k$가 실수값 지표인 것은 정확히 $\overline{\lambda_k} = \lambda_k$일 때이고, (ii)에 의해 이것은 $\lambda_{-k} = \lambda_k$, 곧 $n \mid k - (-k) = 2k$일 때이다. $0 \le k \le n - 1$이면 $0 \le 2k \le 2n - 2 < 2n$이다. $n \mid 2k$이면 $2k = qn$인 정수 $q$가 있고, $0 \le qn < 2n$이며 $n > 0$이므로 $0 \le q < 2$, 곧 $q = 0$이거나 $q = 1$이다. 따라서 $2k = 0$, 곧 $k = 0$이거나 $2k = n$이다. 거꾸로 $k = 0$이나 $2k = n$이면 $n \mid 2k$이다.

$n$이 홀수이면 $2k$는 짝수라 $2k = n$일 수 없으므로([[even-and-odd|짝수와 홀수]]) 실수값 지표는 $\lambda_0$뿐이고, $\lambda_0([j]) = \omega^0 = 1$이므로 $\lambda_0 = u_G$이다. $n = 2m$이면 $2k = n$인 것은 $k = m$이고 $0 \le m \le n - 1$이므로 실수값 지표는 $\lambda_0$과 $\lambda_m$이다. $\omega^m \in \mu_2$이고(왜냐하면 $(\omega^m)^2 = \omega^n = 1$), $0 < m < n = \operatorname{ord}(\omega)$이므로(1 의 거듭제곱근의 (2)) [[order-of-an-element|원소의 위수]]의 정의에 의해 $\omega^m \ne 1$이다. 1 의 거듭제곱근의 (5)의 $\mu_2 = \{1, -1\}$에서 $\omega^m = -1$이고, $\lambda_m([j]) = (\omega^m)^j = (-1)^j$이다.

**2의 증명.** [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)에 의해 $\omega_4 = i$이므로 $\lambda_k([j]) = i^{jk}$이다. 표의 값은 $jk$를 $4$로 나눈 나머지에 따라 복소수의 거듭제곱의 (6)의 $i^0 = 1$, $i^1 = i$, $i^2 = -1$, $i^3 = -i$를 넣은 것이다. 예를 들어 $j = k = 3$이면 $jk = 9 = 4 \cdot 2 + 1$이므로 $i^9 = i$이다. (1)의 (iv)를 $n = 4 = 2 \cdot 2$에 써서 실수값 지표는 $\lambda_0$과 $\lambda_2$이다. (1)의 (ii)에 의해 $\overline{\lambda_1} = \lambda_{-1}$이고 $4 \mid -1 - 3$이므로 $\lambda_{-1} = \lambda_3$이다. (1)의 (iii)에 의해 $\lambda_3^2 = \lambda_6 = \lambda_2$, $\lambda_3^3 = \lambda_9 = \lambda_1$이다($4 \mid 6 - 2$, $4 \mid 9 - 1$). 따라서 $\langle \lambda_3 \rangle$는 $\lambda_3^0 = \lambda_0$, $\lambda_3$, $\lambda_2$, $\lambda_1$을 모두 포함하므로 $\widehat{\mathbb{Z}_4}$와 같다.

**3의 증명.** (1)의 (iv)를 $n = 6 = 2 \cdot 3$에 써서 실수값 지표는 $\lambda_0$과 $\lambda_3$이고 $\lambda_3([j]) = (-1)^j$이다. (1)의 (ii)에 의해 $\overline{\lambda_1} = \lambda_{-1} = \lambda_5$($6 \mid -1 - 5$)이고 $\overline{\lambda_2} = \lambda_{-2} = \lambda_4$($6 \mid -2 - 4$)이다. (1)의 (i)에 의해 $\lambda_0, \dots, \lambda_5$는 서로 다르므로 실수값이 아닌 지표는 $\lambda_1$, $\lambda_2$, $\lambda_4$, $\lambda_5$이고, 위의 두 쌍으로 나뉜다.

**4의 증명.** (i) [[external-direct-product|외부 직곱]]의 (7)에 의해 $G$는 아벨군이고, 그 (3)과 [[number-groups|수로 이루어진 군]]의 (4)에 의해 $|G| = 2 \cdot 2 = 4$이다. 그 (4)의 (i)에 의해 $p_1$, $p_2$는 준동형이고, $\lambda_a$는 $\mathbb{Z}_2$에서 $\mathbb{C}^{\times}$로의 준동형이므로 [[group-homomorphism|군 준동형]]의 (4)에 의해 $\lambda_a \circ p_1$과 $\lambda_b \circ p_2$는 $G$에서 $\mathbb{C}^{\times}$로의 준동형, 곧 $G$의 1차원 지표이다([[linear-characters|1차원 지표]]). 지표군의 (1)에 의해 그 곱 $\theta_{a,b}$는 $\widehat{G}$의 원소이다. (1)의 (iv)를 $n = 2 = 2 \cdot 1$에 써서 $\lambda_1([j]) = (-1)^j$이고, $\lambda_0([j]) = 1 = (-1)^{0 \cdot j}$이므로 $\lambda_a([j]) = (-1)^{aj}$이다. 따라서 $\theta_{a,b}(([j], [k])) = \lambda_a([j])\lambda_b([k]) = (-1)^{aj}(-1)^{bk}$이다.

(ii) $x = ([1], [0])$과 $y = ([0], [1])$에서 (i)에 의해 $\theta_{a,b}(x) = (-1)^a$, $\theta_{a,b}(y) = (-1)^b$이다. $(-1)^0 = 1 \ne -1 = (-1)^1$이므로 $(a, b) \ne (a', b')$이면 $\theta_{a,b}$와 $\theta_{a',b'}$는 $x$나 $y$에서 값이 달라 서로 다르다. 따라서 $T = \{\theta_{0,0}, \theta_{1,0}, \theta_{0,1}, \theta_{1,1}\}$는 원소가 $4$개인 $\widehat{G}$의 부분집합이다. 지표군의 (2)에 의해 $|\widehat{G}| = |G| = 4$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $T = \widehat{G}$이다. $\theta_{0,0}$은 모든 값이 $(-1)^0(-1)^0 = 1$이므로 $u_G$이다.

(iii) (i)에 의해 모든 값이 $1$이나 $-1$이므로 [[real-valued-characters-of-abelian-groups|실수값 지표]]의 (1)에 의해 네 지표는 실수값 지표이고 모든 $\theta \in \widehat{G}$에서 $\theta^2 = u_G$이다. 따라서 모든 $\theta$의 위수는 $1$이나 $2$이다([[order-of-an-element|원소의 위수]]의 정의). $\widehat{G}$가 순환군이고 $\theta$가 생성원이라면 순환 부분군의 크기의 (4)에 의해 $\operatorname{ord}(\theta) = |\widehat{G}| = 4$여야 하므로, 생성원이 없고 [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $\widehat{G}$는 순환군이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₄ 의 지표에서 직교 관계 확인]
(2)의 표에서 $\lambda_1$의 행을 더하면 $1 + i - 1 - i = 0$이고, $[2]$의 열을 더하면 $1 - 1 + 1 - 1 = 0$입니다. [[orthogonality-of-characters-of-abelian-groups|아벨군의 지표의 직교 관계]]의 (1), (2)가 말하는 대로 $\lambda_1 \ne u_G$이고 $[2] \ne [0]$이기 때문입니다. $\lambda_1$과 $\lambda_3$의 행으로 (4)의 합을 계산하면 $1 \cdot 1 + i \cdot \overline{-i} + (-1)\overline{(-1)} + (-i)\,\overline{i} = 1 + i \cdot i + 1 + (-i)(-i) = 1 - 1 + 1 - 1 = 0$입니다.
:::

:::counterexample[원소의 개수가 같아도 지표군의 모양은 다를 수 있다]
$\mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$는 둘 다 원소가 $4$개이고 지표군도 원소가 $4$개입니다. 그러나 (1)의 (iii)에 의해 $\widehat{\mathbb{Z}_4}$는 순환군이고, (4)의 (iii)에 의해 $\widehat{\mathbb{Z}_2 \times \mathbb{Z}_2}$는 순환군이 아닙니다. 실수값 지표의 개수도 둘과 넷으로 다릅니다. 지표군은 원소의 개수만으로 정해지지 않고, 군의 모양을 따라갑니다.
:::

## 확인 질문

:::check[(1)에서 $n = 1$이면 무엇이 되는가?]
$\widehat{\mathbb{Z}_1} = \{\lambda_0\}$이고 $\lambda_0 = u_G$입니다. $1$은 홀수이므로 (1)의 (iv)에 의해 실수값 지표는 $\lambda_0$ 하나이고, $\lambda_1 = \lambda_0$입니다($1 \mid 1 - 0$). [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (6)과 맞습니다.
:::

:::check[(1)의 (ii)에서 $\overline{\lambda_k}$를 $0 \le k' \le n - 1$인 $\lambda_{k'}$로 쓰면 $k'$은 무엇인가?]
$k = 0$이면 $k' = 0$이고, $1 \le k \le n - 1$이면 $k' = n - k$입니다. $n \mid -k - (n - k)$이므로 $\lambda_{-k} = \lambda_{n-k}$이고 $1 \le n - k \le n - 1$입니다.
:::
