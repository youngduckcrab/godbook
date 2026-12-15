---
title: 표현의 예
title_en: Examples of Representations
aliases: [자명한 표현, 1차원 표현, 부호 표현, 순환군의 표현, 표현의 끌어올림, 표현의 제한, trivial representation, one-dimensional representation, sign representation, pullback of a representation, restriction of a representation]
kind: proposition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 모든 원소를 항등사상으로 보내는 자명한 표현, 1차원 표현과 G 에서 ℂ^× 로의 준동형의 대응, 대칭군의 부호 표현, 순환군 ℤ_n 의 1차원 표현이 정확히 n 개라는 것, 준동형을 앞에 합성해 얻는 표현(부분군으로의 제한과 몫군의 표현의 끌어올림)을 다룬다.
requires: [function, function-composition, group, number-groups, subgroup, group-homomorphism, power-in-a-group, laws-of-exponents, order-divides-group-order, order-of-an-element, symmetric-group, sign-of-a-permutation, cycle-permutation, normal-subgroup, quotient-group, canonical-homomorphism, integers-modulo-n, finite-set, group-action-examples, complex-field, power-of-a-complex-number, roots-of-unity, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, general-linear-group-of-a-vector-space, representation-of-a-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.3, 2.4 (p.11–12), Example 2.5, 2.6 (p.12), Exercise 2.19 (p.14); 2.1절 Commutator Subgroup and One Dimensional Representations, Exercise 2.24–2.26 (p.15); 5장, Exercise 5.7 (p.26); 7장 Constructing New Representations, 7.4절 Restriction of a Representation, 7.5절 Lift of a Representation (p.33)"
    checked: original
    note: "출처 Example 2.3(p.11)은 모든 g 에서 ρ(g) = 1 인 표현을 trivial representation 이라 하고, 그때 V 의 모든 부분공간이 불변이라고 쓴다. (1)이 앞부분과 같은 내용이다. Example 2.4 의 (1)(p.11)은 ℤ/mℤ 의 1차원 표현 ρ_r 을 1 을 e^{2πir/m} 로 보내는 것(1 ≤ r ≤ m − 1)으로 적는다. (4)는 이 사이트의 ω_n 의 거듭제곱으로 적은 같은 표현이고, 출처의 범위 1 ≤ r ≤ m − 1 에 r = 0(자명한 표현)을 넣어 k 를 0 부터 n − 1 까지 둔다. Example 2.5(p.12)는 ℝ² 위의 회전 행렬로 ℤ/mℤ 의 표현 ρ_r(0 ≤ r ≤ m − 1)을 들고 m 개의 서로 다른 표현을 얻는다고 쓴다. (4)의 (iv)는 ℂ¹ 위의 1차원 표현에 대해 같은 개수 n 을 진술한다. Example 2.6(p.12)은 준동형 φ : G → H 와 H 의 표현 ρ 에서 ρ ∘ φ 가 G 의 표현이라고 쓴다. (5)가 그 내용이고, (i)과 (ii)는 φ 를 포함 함수와 표준 준동형으로 둔 경우이다. 7.4절(p.33)은 부분군 H 로의 제한을 H ↪ G → GL(V) 의 합성 ρ|_H 로 적고, 7.5절(p.33)은 정규부분군 N 에 대해 G → G/N → GL(V) 로 G/N 의 표현을 G 의 표현으로 올리는 것을 'Lift of a Representation' 이라 적는다. (5)의 (i), (ii)가 그 둘이다. Exercise 2.19(p.14)는 1차원 표현이 G → k* 인 사상이라는 것, S_n 의 1차원 복소 표현이 정확히 둘이라는 것, ℤ/nℤ 의 1차원 복소 표현이 정확히 n 개라는 것을 보이게 한다. (2)가 첫째, (4)가 셋째 내용이다. 둘째는 이 항목이 진술하지 않는다. Exercise 2.24–2.26(p.15)은 1차원 복소 표현 전체 Ĝ 가 곱으로 아벨군임을 보이고 G = ℤ/nℤ, S_n, D_n 에 대해 Ĝ 를 직접 계산하게 하며, Exercise 5.7 의 (2)(p.26)는 ℤ/nℤ 에 대해 Ĝ = {χ_k : 0 ≤ k ≤ n − 1}, χ₁(r) = e^{2πir/n}, χ_k = χ₁^k 임을 보이게 한다. (4)의 (iii)이 이 마지막 것과 같은 내용이다. 출처는 부호 표현을 Example 12.6(p.57)과 Example 12.10(p.59)에서 S₃, S₄ 의 1차원 표현으로 이름만 들고, 13장 Character Table of S5(p.63)에서 각 호환을 −1 로 보내는 표현이라고 쓴다. (3)은 그것을 아무 유한집합 X 위의 S_X 에서 정의한 것이다. (2), (4)의 증명은 이 사이트가 썼다(출처는 둘을 연습문제와 예로만 든다). 예시 '세 원소의 순환군의 1차원 표현' 은 출처 Example 2.4 의 (1)에서 m = 3 으로 둔 것과 같은 표현들이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 1, 2, 3 (p.35–36)"
    checked: original
    note: "출처 3.3절의 1(p.35)은 ρ(m) = e^{2πim/n} 인 ρ : ℤ_n → ℂ^× 에 대해 ℤ_n 의 기약 표현 전체가 {ρ^k : k = 0, …, n − 1} 이라고 쓴다. (4)의 λ_k 는 이 ρ^k 와 같은 함수이고, (4)는 그것이 ℤ_n 에서 ℂ^× 로의 준동형 전체라는 것을 기약 표현이라는 말 없이 진술한다. 같은 절의 2(p.35)는 S₃ 의 1차원 표현으로 ρ(σ) = 1 인 자명한 표현 C₊ 와 ρ(σ) = (−1)^σ 인 부호 표현 C₋ 를 든다. (3)이 부호 표현을 아무 유한집합 X 위의 S_X 에서 정의한 것이다. 출처의 기호 C₊, C₋ 는 이 사이트에서 쓰지 않는다. 같은 절의 3(p.36)은 몫사상 q : Q₈ → Q₈/Z(Q₈) 와 몫군의 표현 ρ 에서 ρ ∘ q 가 Q₈ 의 표현이라고 쓴다. (5)의 (ii)가 그 꼴이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우 X = ∅, |G| = 1, 출처 검색). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현, 표현의 차원, 영표현은 [[representation-of-a-group|군의 표현]]의 것이고, 그 항목의 기호를 쓴다. 곱셈군 $\mathbb{C}^{\times}$와 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 (1), (2)의 것이고, 복소수의 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]], $\omega_n$과 $\mu_n$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. $L(V, V)$의 스칼라배 $\alpha T$와 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 부호 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다. $(\mathbb{Z}_n, +)$는 [[number-groups|수로 이루어진 군]]의 (4)의 군이다.

1. (자명한 표현) $V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이면, 모든 $g \in G$에서 $\rho(g) = i_V$인 $(V, \rho)$는 $G$의 표현이다. 이것을 $V$ 위의 **자명한 표현**(trivial representation)이라 한다. [[representation-of-a-group|군의 표현]]의 (2)의 작용은 [[group-action-examples|군의 작용의 예]]의 (1)의 자명한 작용이다. $V = \{0_V\}$이면 자명한 표현은 영표현이다.
2. ($1$차원 표현) $V$가 $\mathbb{C}$ 위의 벡터공간이고 $\dim_{\mathbb{C}} V = 1$이라 하자.
   - (i) 모든 $T \in L(V, V)$에 대하여 $T = \alpha\,i_V$인 $\alpha \in \mathbb{C}$가 정확히 하나 있다. $T \in GL(V)$인 것은 정확히 이 $\alpha$가 $0$이 아닐 때이다.
   - (ii) $(V, \rho)$가 $G$의 표현이면, 모든 $g \in G$에서 $\rho(g) = \lambda(g)\,i_V$인 $\lambda(g) \in \mathbb{C}^{\times}$가 정확히 하나 있고, $g$에서의 값이 $\lambda(g)$인 함수 $\lambda : G \to \mathbb{C}^{\times}$는 군 준동형이다. 모든 $g \in G$에서 $\lambda(g)^{|G|} = 1$이고, $m = \operatorname{ord}(g)$이면 $\lambda(g)^m = 1$이다. 곧 $\lambda(g) \in \mu_{|G|}$이다.
   - (iii) 거꾸로 $\lambda : G \to \mathbb{C}^{\times}$가 군 준동형이면, $g$에서의 값이 $\lambda(g)\,i_V$인 $\rho$에 대하여 $(V, \rho)$는 $G$의 $1$차원 표현이고, (ii)에서 이 표현이 정하는 함수는 $\lambda$이다.
3. (부호 표현) $X$가 [[finite-set|유한집합]]이면, $\sigma \in S_X$에서의 값이 $\iota(\operatorname{sgn} \sigma)$인 함수 $S_X \to \mathbb{C}^{\times}$는 군 준동형이다. 따라서 (2)의 (iii)에 의해 $\rho(\sigma) = \iota(\operatorname{sgn} \sigma)\,i_{\mathbb{C}^1}$인 $(\mathbb{C}^1, \rho)$는 $S_X$의 $1$차원 표현이다. 이것을 $S_X$의 **부호 표현**(sign representation)이라 한다. $X$에 서로 다른 두 원소가 있으면 $\rho(\sigma) = -i_{\mathbb{C}^1}$인 $\sigma \in S_X$가 있고, 따라서 부호 표현의 $\rho$는 $\mathbb{C}^1$ 위의 자명한 표현의 것과 다른 함수이다. $X$의 원소가 하나 이하이면 부호 표현은 $\mathbb{C}^1$ 위의 자명한 표현이다.
4. (순환군 $\mathbb{Z}_n$의 $1$차원 표현) $n$이 자연수이고 $k$가 정수라 하자.
   - (i) 함수 $\lambda_k : \mathbb{Z}_n \to \mathbb{C}^{\times}$로서 모든 정수 $j$에서 $\lambda_k([j]) = \omega_n^{jk}$인 것이 정확히 하나 있고, $\lambda_k$는 $(\mathbb{Z}_n, +)$에서 $\mathbb{C}^{\times}$로의 군 준동형이다.
   - (ii) 정수 $k'$에 대하여 $\lambda_k = \lambda_{k'}$인 것은 정확히 $n \mid k - k'$일 때이다.
   - (iii) $\lambda : \mathbb{Z}_n \to \mathbb{C}^{\times}$가 군 준동형이면 $\lambda = \lambda_k$인 정수 $k$가 $0 \le k \le n - 1$의 범위에 정확히 하나 있고, 그 $k$는 $\lambda([1]) = \omega_n^k$인 것이다.
   - (iv) 따라서 (2)에 의해, $\mathbb{C}^1$ 위의 $\mathbb{Z}_n$의 $1$차원 표현 $(\mathbb{C}^1, \rho)$의 $\rho$는 정확히 $\rho([j]) = \omega_n^{jk}\,i_{\mathbb{C}^1}$($0 \le k \le n - 1$)인 $n$개의 서로 다른 함수이다. $k = 0$인 것은 자명한 표현이다.
5. (준동형으로 끌어올리기) $H$가 유한군이고 $\varphi : G \to H$가 군 준동형이며 $(V, \rho)$가 $H$의 표현이면, $(V, \rho \circ \varphi)$는 $G$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V$이다. 특히
   - (i) (부분군으로의 제한) $(V, \rho)$가 $G$의 표현이고 $K$가 $G$의 [[subgroup|부분군]]이면, $\rho$를 $K$로 제한한 함수 $\rho|_K$에 대하여 $(V, \rho|_K)$는 $K$의 표현이다.
   - (ii) (몫군의 표현) $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 $\pi : G \to G/N$이 [[canonical-homomorphism|표준 준동형]]이며 $(V, \rho)$가 [[quotient-group|몫군]] $G/N$의 표현이면, $(V, \rho \circ \pi)$는 $G$의 표현이고 모든 $a \in N$에서 $(\rho \circ \pi)(a) = i_V$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, their dimension and the zero representation are those of the entry on representations of a group, and we use the notation of that entry. The multiplicative group $\mathbb{C}^{\times}$ and the function $\iota : \mathbb{R} \to \mathbb{C}$ are those of (1) and (2) of the entry on the complex field; powers of complex numbers are those of the entry on powers of a complex number, and $\omega_n$ and $\mu_n$ are those of the entry on roots of unity. The scalar multiple $\alpha T$ in $L(V, V)$ and the zero map $o$ are those of the entry on matrices and linear maps over a field, and the sign $\operatorname{sgn}$ is that of the entry on the sign of a permutation. $(\mathbb{Z}_n, +)$ is the group of (4) of the entry on groups of numbers.

1. (Trivial representation) If $V$ is a finite-dimensional vector space over $\mathbb{C}$, then $(V, \rho)$ with $\rho(g) = i_V$ for all $g \in G$ is a representation of $G$. It is called the **trivial representation** on $V$. The action of (2) of the entry on representations is the trivial action of (1) of the entry on examples of group actions. If $V = \{0_V\}$, the trivial representation is the zero representation.
2. (One-dimensional representations) Let $V$ be a vector space over $\mathbb{C}$ with $\dim_{\mathbb{C}} V = 1$.
   - (i) For every $T \in L(V, V)$ there is exactly one $\alpha \in \mathbb{C}$ with $T = \alpha\,i_V$. Moreover $T \in GL(V)$ exactly when this $\alpha$ is nonzero.
   - (ii) If $(V, \rho)$ is a representation of $G$, then for every $g \in G$ there is exactly one $\lambda(g) \in \mathbb{C}^{\times}$ with $\rho(g) = \lambda(g)\,i_V$, and the function $\lambda : G \to \mathbb{C}^{\times}$ with value $\lambda(g)$ at $g$ is a group homomorphism. For all $g \in G$, $\lambda(g)^{|G|} = 1$, and if $m = \operatorname{ord}(g)$, then $\lambda(g)^m = 1$; that is, $\lambda(g) \in \mu_{|G|}$.
   - (iii) Conversely, if $\lambda : G \to \mathbb{C}^{\times}$ is a group homomorphism, then for $\rho$ with value $\lambda(g)\,i_V$ at $g$, $(V, \rho)$ is a one-dimensional representation of $G$, and the function determined by this representation in (ii) is $\lambda$.
3. (Sign representation) If $X$ is a finite set, the function $S_X \to \mathbb{C}^{\times}$ with value $\iota(\operatorname{sgn} \sigma)$ at $\sigma \in S_X$ is a group homomorphism. Hence, by (2)(iii), $(\mathbb{C}^1, \rho)$ with $\rho(\sigma) = \iota(\operatorname{sgn} \sigma)\,i_{\mathbb{C}^1}$ is a one-dimensional representation of $S_X$, called the **sign representation** of $S_X$. If $X$ has two distinct elements, there is $\sigma \in S_X$ with $\rho(\sigma) = -i_{\mathbb{C}^1}$, so the $\rho$ of the sign representation is a different function from that of the trivial representation on $\mathbb{C}^1$. If $X$ has at most one element, the sign representation is the trivial representation on $\mathbb{C}^1$.
4. (One-dimensional representations of the cyclic group $\mathbb{Z}_n$) Let $n$ be a natural number and $k$ an integer.
   - (i) There is exactly one function $\lambda_k : \mathbb{Z}_n \to \mathbb{C}^{\times}$ with $\lambda_k([j]) = \omega_n^{jk}$ for all integers $j$, and $\lambda_k$ is a group homomorphism from $(\mathbb{Z}_n, +)$ to $\mathbb{C}^{\times}$.
   - (ii) For an integer $k'$, $\lambda_k = \lambda_{k'}$ exactly when $n \mid k - k'$.
   - (iii) If $\lambda : \mathbb{Z}_n \to \mathbb{C}^{\times}$ is a group homomorphism, there is exactly one integer $k$ with $0 \le k \le n - 1$ and $\lambda = \lambda_k$, namely the one with $\lambda([1]) = \omega_n^k$.
   - (iv) Hence, by (2), the $\rho$ of the one-dimensional representations $(\mathbb{C}^1, \rho)$ of $\mathbb{Z}_n$ on $\mathbb{C}^1$ are exactly the $n$ distinct functions $\rho([j]) = \omega_n^{jk}\,i_{\mathbb{C}^1}$ ($0 \le k \le n - 1$). The one with $k = 0$ is the trivial representation.
5. (Pulling back along a homomorphism) If $H$ is a finite group, $\varphi : G \to H$ is a group homomorphism and $(V, \rho)$ is a representation of $H$, then $(V, \rho \circ \varphi)$ is a representation of $G$, of dimension $\dim_{\mathbb{C}} V$. In particular:
   - (i) (Restriction to a subgroup) If $(V, \rho)$ is a representation of $G$ and $K$ is a subgroup of $G$, then for the restriction $\rho|_K$ of $\rho$ to $K$, $(V, \rho|_K)$ is a representation of $K$.
   - (ii) (Representations of a quotient group) If $N$ is a normal subgroup of $G$, $\pi : G \to G/N$ is the canonical homomorphism and $(V, \rho)$ is a representation of the quotient group $G/N$, then $(V, \rho \circ \pi)$ is a representation of $G$, and $(\rho \circ \pi)(a) = i_V$ for all $a \in N$.
:::

## 직관

표현의 가장 단순한 꼴은 군의 모든 원소가 아무 일도 하지 않는 자명한 표현입니다. 그다음은 공간이 $1$차원인 경우인데, $1$차원 공간의 선형사상은 수 하나를 곱하는 것뿐이므로 표현은 원소마다 $0$이 아닌 복소수 하나를 주는 준동형 $G \to \mathbb{C}^{\times}$와 같습니다. 이 수는 $|G|$제곱하면 $1$이 되므로 $1$의 거듭제곱근입니다.

비유하자면 $1$차원 표현은 원소마다 시계 바늘을 일정한 각도만큼 돌리는 규칙입니다. 원소를 곱하면 각도가 더해지고, 위수만큼 돌리면 바늘이 제자리로 와야 합니다. 비유가 맞는 곳은 $\lambda(gh) = \lambda(g)\lambda(h)$와 $\lambda(g)^m = 1$입니다. 순환군 $\mathbb{Z}_n$에서는 생성원 $[1]$을 어디로 보내는지가 모든 것을 정하고, 갈 수 있는 곳은 $n$개의 $1$의 $n$제곱근뿐입니다. 그래서 $1$차원 표현이 정확히 $n$개입니다.

부호 표현은 치환이 짝치환인지 홀치환인지를 부호 $\pm 1$로 기록합니다. (5)는 이미 있는 표현에서 새 표현을 만드는 일반적인 방법입니다. 다른 군으로 가는 준동형을 먼저 거치면 그 군의 표현이 이 군의 표현이 됩니다.

## 증명

:::idea
$1$차원 공간에서는 기저 벡터 하나의 상이 사상 전체를 정하므로 선형사상은 스칼라배입니다. 그러면 표현의 조건은 스칼라끼리의 준동형 조건이 됩니다. 순환군에서는 준동형이 생성원 $[1]$의 상으로 정해지고, 그 상은 $1$의 $n$제곱근이어야 합니다.
:::

:::hint
(2)의 (i): $V$의 기저 $v$를 하나 잡고 $Tv = \alpha v$로 쓴 뒤, $V$의 모든 원소가 $\beta v$ 꼴임을 씁니다. (ii)의 준동형 조건은 $(\alpha\,i_V) \circ (\beta\,i_V) = (\alpha\beta)\,i_V$와 (i)의 "정확히 하나"에서 나옵니다.
:::

:::hint
(4): $\lambda_k$를 동형사상 $\bar\gamma([j]) = \omega_n^j$와 $k$제곱 함수의 합성으로 만들면 함수가 잘 정해지는지 따로 따질 필요가 없습니다. (iii)은 $\lambda([1])^n = \lambda([n]) = \lambda([0]) = 1$에서 시작합니다.
:::

:::proof
**1의 증명.** 모든 값이 $i_V$인 함수 $G \to GL(V)$는 [[group-homomorphism|군 준동형]]의 (4)의 자명한 준동형이다. 이 표현에서 [[representation-of-a-group|군의 표현]]의 (2)의 작용의 값은 $i_V(v) = v$이므로 자명한 작용이다. $V = \{0_V\}$이면 군의 표현의 (5)에 의해 준동형 $G \to GL(V)$는 이것 하나뿐이고, 이것이 영표현이다.

**2의 증명.** (i) [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 길이 $1$인 $V$의 기저 $v$가 있다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)에 의해 $Tv = \alpha v$인 $\alpha \in \mathbb{C}$가 하나 있다. $x \in V$이면 같은 이유로 $x = \beta v$인 $\beta$가 있고, $T$가 선형이므로 $Tx = \beta\,Tv = \beta(\alpha v) = \alpha(\beta v) = \alpha x$이다. 그래서 모든 $x$에서 $Tx = (\alpha\,i_V)x$이고 $T = \alpha\,i_V$이다. $\alpha\,i_V = \alpha'\,i_V$이면 $v$에서의 값을 비교해 $\alpha v = \alpha' v$이고, 기저와 좌표의 (1)의 "하나뿐"에 의해 $\alpha = \alpha'$이다. $\alpha \ne 0$이면 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (ii)와 (iii)에 의해 $(\alpha^{-1} i_V) \circ (\alpha\,i_V) = (\alpha^{-1}\alpha)(i_V \circ i_V) = i_V$이고 같은 방법으로 $(\alpha\,i_V) \circ (\alpha^{-1} i_V) = i_V$이므로, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $T \in GL(V)$이다. $\alpha = 0$이면 $Tv = 0v = 0_V = T0_V$이고, 길이 $1$인 기저는 일차독립이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 $v \ne 0_V$이다. 그래서 $T$는 단사가 아니며, $T \notin GL(V)$이다.

(ii) $g \in G$이면 $\rho(g) \in GL(V)$이므로 (i)에 의해 $\rho(g) = \alpha\,i_V$인 $\alpha$가 정확히 하나 있고 $\alpha \ne 0$이다. 이것을 $\lambda(g)$로 둔다. [[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}^{\times} = \mathbb{C} - \{0\}$이므로 $\lambda(g) \in \mathbb{C}^{\times}$이다. $g, h \in G$이면 군의 표현의 (1)과 체 위의 행렬과 선형사상의 (2)의 (ii), (iii)에 의해
$$
\begin{aligned}
\lambda(gh)\,i_V &= \rho(g) \circ \rho(h) \\
&= (\lambda(g)\lambda(h))\,i_V
\end{aligned}
$$
이므로 (i)의 "정확히 하나"에 의해 $\lambda(gh) = \lambda(g)\lambda(h)$이다. 그래서 $\lambda$는 준동형이다. [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (2)에 의해 $g^{|G|} = e$이므로 군 준동형의 (1), (3)에 의해 $\lambda(g)^{|G|} = \lambda(g^{|G|}) = \lambda(e) = 1$이다. [[order-of-an-element|원소의 위수]]의 (6)과 그 정의에 의해 $g^m = e$이므로 같은 방법으로 $\lambda(g)^m = 1$이다. 여기서 거듭제곱은 군 $\mathbb{C}^{\times}$의 것이고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 복소수의 거듭제곱과 같다. 그래서 $\lambda(g) \in \mu_{|G|}$이다.

(iii) $\lambda(g) \ne 0$이므로 (i)에 의해 $\lambda(g)\,i_V \in GL(V)$이다. 위의 계산과 같이 $\rho(gh) = (\lambda(g)\lambda(h))\,i_V = \rho(g) \circ \rho(h)$이므로 $\rho$는 준동형이다. 체 위의 차원의 (4)에 의해 $V$는 유한차원이므로 $(V, \rho)$는 표현이고 차원은 $1$이다. (ii)의 $\lambda(g)$는 $\rho(g) = \alpha\,i_V$인 하나뿐인 $\alpha$이므로 처음의 $\lambda(g)$이다.

**3의 증명.** [[sign-of-a-permutation|치환의 부호]]의 (1)에 의해 $\operatorname{sgn}(\sigma\tau) = \operatorname{sgn} \sigma \cdot \operatorname{sgn} \tau$이다. 복소수체의 (2)와 그 (2)의 (i)에 의해 $\iota(xy) = \iota(x)\iota(y)$이고, $x \ne 0$이면 $\iota(x) \ne 0$이다. $\operatorname{sgn} \sigma \in \{1, -1\}$은 $0$이 아니므로 $\iota(\operatorname{sgn} \sigma) \in \mathbb{C}^{\times}$이고, $\iota(\operatorname{sgn}(\sigma\tau)) = \iota(\operatorname{sgn} \sigma)\,\iota(\operatorname{sgn} \tau)$이므로 문장의 함수는 준동형이다. 체 위의 차원의 (6)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^1 = 1$이므로 (2)의 (iii)을 쓸 수 있다. $X$에 서로 다른 두 원소 $x$, $y$가 있으면 [[cycle-permutation|순환치환]]의 호환 $\tau = (x\ y)$는 치환의 부호의 (4)에 의해 $\operatorname{sgn} \tau = -1$이므로 $\rho(\tau) = \iota(-1)\,i_{\mathbb{C}^1} = -i_{\mathbb{C}^1}$이다. 복소수체의 (2)의 (i)에 의해 $\iota(-1) = -1 \ne 1$이므로 (2)의 (i)의 "정확히 하나"에 의해 $-i_{\mathbb{C}^1} \ne i_{\mathbb{C}^1}$이고, $\rho(\tau)$는 자명한 표현의 값 $i_{\mathbb{C}^1}$과 다르다. $X$의 원소가 하나 이하이면 치환의 부호의 (5)에 의해 $\operatorname{sgn}$의 값은 $1$뿐이므로 $\rho(\sigma) = \iota(1)\,i_{\mathbb{C}^1} = i_{\mathbb{C}^1}$이다.

**4의 증명.** (i) [[roots-of-unity|1 의 거듭제곱근]]의 (3)에 의해 $\bar\gamma([j]) = \omega_n^j$인 동형사상 $\bar\gamma : (\mathbb{Z}_n, +) \to \mu_n$이 있고, 그 (2)에 의해 $\mu_n$은 $\mathbb{C}^{\times}$의 부분군이고, [[group-homomorphism|군 준동형]]의 (5)의 (i)에 의해 포함 함수 $\mu_n \to \mathbb{C}^{\times}$는 준동형이다. $\mathbb{C}^{\times}$는 아벨군이므로 [[laws-of-exponents|지수법칙]]의 (4)에 의해 $z$를 $z^k$로 보내는 함수 $\mathbb{C}^{\times} \to \mathbb{C}^{\times}$는 준동형이다. $\bar\gamma$, 포함 함수, 이 함수를 차례로 합성한 것을 $\lambda_k$로 두면 군 준동형의 (4)에 의해 준동형이고, 지수법칙의 (2)에 의해 $\lambda_k([j]) = (\omega_n^j)^k = \omega_n^{jk}$이다. [[integers-modulo-n|법 n의 정수]]의 정의에 의해 $\mathbb{Z}_n$의 모든 원소는 어떤 정수 $j$의 $[j]$이므로, 모든 $[j]$에서 값이 정해진 함수는 하나뿐이다.

(ii) $\lambda_k = \lambda_{k'}$이면 $[1]$에서의 값을 비교해 $\omega_n^k = \omega_n^{k'}$이다. 1 의 거듭제곱근의 (2)에 의해 $\operatorname{ord}(\omega_n) = n$이므로 [[order-of-an-element|원소의 위수]]의 (3)에 의해 $k \equiv k' \pmod n$, 곧 $n \mid k - k'$이다. 거꾸로 $n \mid k - k'$이면 모든 정수 $j$에서 $n \mid jk - jk'$이므로 같은 (3)에 의해 $\omega_n^{jk} = \omega_n^{jk'}$이고 $\lambda_k = \lambda_{k'}$이다.

(iii) [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $(\mathbb{Z}_n, +)$에서 $n \cdot [1] = [n] = [0]$이므로, 군 준동형의 (1), (3), (6)에 의해 $\lambda([1])^n = \lambda(n \cdot [1]) = \lambda([0]) = 1$이다. 그래서 $\lambda([1]) \in \mu_n$이고, 1 의 거듭제곱근의 (1), (2)에 의해 $\lambda([1]) = \omega_n^k$인 정수 $k$가 $0 \le k \le n - 1$에 있다. 모든 정수 $j$에서 $[j] = j \cdot [1]$이므로 같은 이유로 $\lambda([j]) = \lambda([1])^j = (\omega_n^k)^j = \omega_n^{jk} = \lambda_k([j])$이고, $\lambda = \lambda_k$이다. $0 \le k, k' \le n - 1$이고 $\lambda = \lambda_k = \lambda_{k'}$이면 (ii)에 의해 $n \mid k - k'$이고 $|k - k'| < n$이므로 $k = k'$이다.

(iv) (2)의 (ii), (iii)에 의해 $\mathbb{C}^1$ 위의 $1$차원 표현의 $\rho$는 준동형 $\lambda : \mathbb{Z}_n \to \mathbb{C}^{\times}$마다 $\rho([j]) = \lambda([j])\,i_{\mathbb{C}^1}$인 것이고, 서로 다른 $\lambda$는 (2)의 (i)의 "정확히 하나"에 의해 서로 다른 $\rho$를 준다. (iii)에 의해 그런 $\lambda$는 $0 \le k \le n - 1$인 $\lambda_k$이고, (ii)에 의해 이 $n$개는 서로 다르다. $\lambda_0([j]) = \omega_n^0 = 1$이므로 $k = 0$인 것은 자명한 표현이다.

**5의 증명.** 군 준동형의 (4)에 의해 $\rho \circ \varphi : G \to GL(V)$는 준동형이고, 공간은 같으므로 차원도 같다. (i) 군 준동형의 (5)의 (i)에 의해 포함 함수 $K \to G$는 준동형이고, $\rho|_K$는 $\rho$와 이 함수의 합성이다. 부분군은 제한한 연산으로 유한군이다. (ii) [[canonical-homomorphism|표준 준동형]]의 (1)에 의해 $\pi$는 준동형이고, [[quotient-group|몫군]]의 (5)에 의해 $G/N$은 유한군이다. $a \in N$이면 표준 준동형의 (2)에 의해 $\pi(a)$는 $G/N$의 항등원이므로 군의 표현의 (1)에 의해 $\rho(\pi(a)) = i_V$이다. $\blacksquare$
:::

## 예시와 반례

:::example[세 원소의 순환군의 1차원 표현]
$n = 3$이면 $\omega = \omega_3$에 대하여 (4)의 세 준동형은 다음과 같습니다.

| | $[0]$ | $[1]$ | $[2]$ |
|---|---|---|---|
| $\lambda_0$ | $1$ | $1$ | $1$ |
| $\lambda_1$ | $1$ | $\omega$ | $\omega^2$ |
| $\lambda_2$ | $1$ | $\omega^2$ | $\omega$ |

$\lambda_2([2]) = \omega^4 = \omega$인 것은 $\omega^3 = 1$이기 때문입니다. $\lambda_3$은 모든 값이 $\omega^{3j} = 1$이라 $\lambda_0$과 같고, $\lambda_{-1}$은 $\lambda_2$와 같습니다. 이는 (4)의 (ii)에서 $3 \mid 3 - 0$, $3 \mid -1 - 2$인 것과 맞습니다.
:::

:::example[부호 표현을 끌어올리기]
$S_3$의 호환 $t = (1\ 2)$는 $tt = i_X$($X = \{1, 2, 3\}$, $i_X$는 항등치환)이므로 $\varphi([0]) = i_X$, $\varphi([1]) = t$인 함수 $\varphi : \mathbb{Z}_2 \to S_3$은 준동형입니다. 네 경우의 곱을 모두 따지면 되고, 남는 것은 $\varphi([1] + [1]) = i_X = tt$입니다. (5)에 의해 $S_3$의 부호 표현을 $\varphi$로 끌어올리면 $\mathbb{Z}_2$의 표현이 되고, $\operatorname{sgn} t = -1$이므로 $[1]$은 $-i_{\mathbb{C}^1}$로 갑니다. $\omega_2 = -1$이므로 이것은 (4)의 $\lambda_1$이 주는 표현입니다. 같은 일을 $3$-순환치환 $c = (1\ 2\ 3)$으로 하면($c^3 = i_X$이므로 $[j]$에서의 값이 $c^j$인 함수 $\mathbb{Z}_3 \to S_3$이 잘 정해지고 준동형입니다) $\operatorname{sgn} c = 1$이라 $\mathbb{Z}_3$의 자명한 표현 $\lambda_0$이 나옵니다.
:::

:::counterexample[$\mathbb{Z}_4$ 위에서 $\omega_3$의 거듭제곱으로 정한 규칙은 함수가 아니다]
(4)의 식에서 밑을 $\omega_n$이 아닌 다른 $1$의 거듭제곱근으로 바꾸면 함수가 잘 정해지지 않을 수 있습니다. $\mathbb{Z}_4$에서 $[0] = [4]$이지만 $\omega_3^0 = 1$이고 $\omega_3^4 = \omega_3 \ne 1$이므로, "$[j]$를 $\omega_3^j$로 보낸다"는 규칙은 같은 원소에 두 값을 줍니다. (2)의 (ii)에 의해 $\mathbb{Z}_4$의 $1$차원 표현의 값은 $\mu_4$에 있어야 하는데 $\omega_3 \notin \mu_4$입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_6$의 $1$차원 표현 $(\mathbb{C}^1, \rho)$ 가운데 위수가 $2$인 원소를 $i_{\mathbb{C}^1}$로 보내는 것은 몇 개인가?]
세 개입니다. $\mathbb{Z}_6$에서 위수가 $2$인 원소는 $[3]$ 하나입니다. (4)의 (iv)에 의해 $\rho([3]) = \omega_6^{3k}\,i_{\mathbb{C}^1}$이고 $\omega_6^3 = -1$이므로 값은 $(-1)^k\,i_{\mathbb{C}^1}$입니다. $0 \le k \le 5$에서 $k$가 짝수인 $k = 0, 2, 4$의 세 개입니다.
:::

:::check[$X$의 원소가 셋 이상이면 $S_X$의 부호 표현의 $\rho$는 단사인가?]
아닙니다. 서로 다른 세 원소 $x$, $y$, $z$로 만든 순환치환 $(x\ y\ z)$는 [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해 부호가 $1$이므로 항등치환과 같은 $i_{\mathbb{C}^1}$로 갑니다. 원소가 둘이면 $S_X = \{i_X, t\}$이고 $\rho(t) = -i_{\mathbb{C}^1}$이라 단사입니다.
:::
