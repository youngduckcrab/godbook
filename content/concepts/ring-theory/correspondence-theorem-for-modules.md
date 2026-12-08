---
title: 가군의 대응 정리
title_en: Correspondence Theorem for Modules
aliases: [가군의 대응 정리, 몫가군의 부분가군, 가군의 격자 동형 정리, correspondence theorem for modules, lattice isomorphism theorem for modules, submodules of a quotient module]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: N 을 포함하는 M 의 부분가군과 몫가군 M/N 의 부분가군은 P 를 π_N(P) = P/N 으로, T 를 π_N⁻¹(T) 로 보내어 하나씩 짝지어지고, 이 짝짓기는 포함 관계와 합과 교집합을 지킨다. N 과 몫이 유한생성이면 부분가군도 유한생성이고, R/I 의 R-부분가군은 I 를 포함하는 R 의 아이디얼에 대응하고 몫환 R/I 의 아이디얼과 같다.
requires: [set, subset, power-set, function, function-composition, injective-surjective-bijective, inverse-function, image-and-preimage, divisibility, ideal, quotient-ring, correspondence-theorem-for-rings, module, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Quotient Modules 소절: 'Module Isomorphism Theorems'(thm-module-isomorphism-thms)의 'Lattice Isomorphism Theorem for Modules'(lit-module), source/main.ptx:14261–14272, 그 증명의 Lattice Isomorphism Theorem 부분 14335–14348; 'Simple Modules'(exe-simple-modules), 14354–14373. Ideals and Quotient Rings 장, Quotient Rings, the Ring Isomorphism Theorems 절의 The Ring Isomorphism Theorems 소절: 'Lattice Isomorphism Theorem for Rings'(thm-ring-lit), 12035–12055. Ideals 절의 Generated Ideals 소절: 'Generated Ideals and ℤ'(exe-generated-ideals-and-z), 11829–11849. Generators, Cyclic Groups 장, Cyclic Groups 절의 Subgroups of Cyclic Groups 소절: 'Subgroups of Cyclic Groups'(thm-cyclic-divisors-and-subgroups), 4523–4565"
    checked: original
    note: "출처는 N 을 포함하는 부분가군 K 를 K/N 으로 보내는 함수 Ψ 가 M/N 의 부분가군 전체로의 전단사이고 역함수가 T 를 π⁻¹(T) 로 보내는 함수이며, Ψ 와 그 역함수가 합과 교집합을 보존한다고 진술한다(14263–14269). 출처의 증명은 군의 경우(이 강의 밖의 '817')의 부분군 사이의 전단사를 받아, 두 함수가 부분가군을 부분가군으로 보낸다는 것만 확인한다(14338–14346). 합과 교집합을 보존한다는 부분에는 출처의 증명이 없다(14335–14348). 이 항목의 (2)는 그 부분을 증명한다. 출처의 기호 Ψ 는 이 항목의 Φ 이고, 이 항목의 Ψ 는 출처의 Ψ⁻¹ 이다. 출처의 증명은 'by part (3)' 으로 제3 동형 정리를 가리킨다(14340). 출처는 이 정리를 'Lattice Isomorphism Theorem' 이라 부른다. 확인 질문 '$M/N$의 부분가군이 $\\{N\\}$과 $M/N$뿐이면 $N \\subseteq P \\subseteq M$인 부분가군 $P$는 무엇인가?'는, 출처의 'Simple Modules'(exe-simple-modules, 14354–14373)의 풀이가 환의 격자 동형 정리로 R/I 의 아이디얼이 0 과 R/I 뿐임을 읽는 것(14370)과 같은 발상이다. 그 풀이가 쓰는 환의 정리 'Lattice Isomorphism Theorem for Rings'(thm-ring-lit, 12035–12055)는 I 를 포함하는 부분환을 S/I 로 보내는 Ψ 와 역함수 Φ(S) = π⁻¹(S) 를 진술하고, 아이디얼끼리도 대응한다고 적는다. (1)의 환판이다. 예 '$\\mathbb{Z}/12\\mathbb{Z}$의 부분가군' 이 12 의 약수 여섯으로 ℤ/12ℤ 의 부분가군 여섯을 세는 것은, 출처 'Subgroups of Cyclic Groups'(thm-cyclic-divisors-and-subgroups, 4523–4565)가 위수 n 인 순환군의 부분군을 n 의 약수와 하나씩 짝짓는 것과 같은 결론이고, 그 예의 4ℤ + 6ℤ = 2ℤ 는 출처 'Generated Ideals and ℤ'(11842–11844)가 ⟨2, 4⟩ = 2ℤ 와 2 = gcd(2, 4) 를 적는 것과 같은 발상이다."
proof: full
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이며, $N$이 $M$의 부분가군이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻이고, 부분가군의 합과 교집합은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이다. 몫가군 $M/N$, 잉여류 $x + N$, 표준 준동형 $\pi_N : M \to M/N$은 [[quotient-module|몫가군]]의 것이고, 부분집합의 상 $\pi_N(X)$와 역상 $\pi_N^{-1}(Y)$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다.

$N$을 포함하는 $M$의 부분가군 전체의 집합, 곧 [[power-set|멱집합]] $\mathscr{P}(M)$의 원소 $P$로서 $M$의 부분가군이고 $N \subseteq P$인 것 전체를 $\mathcal{A}_N$이라 하고, $M/N$의 부분가군 전체로 이루어진 $\mathscr{P}(M/N)$의 부분집합을 $\mathcal{B}_N$이라 하자.

1. (대응) 모든 $P \in \mathcal{A}_N$에서 $\Phi(P) = \pi_N(P)$인 함수 $\Phi : \mathcal{A}_N \to \mathcal{B}_N$과, 모든 $T \in \mathcal{B}_N$에서 $\Psi(T) = \pi_N^{-1}(T)$인 함수 $\Psi : \mathcal{B}_N \to \mathcal{A}_N$이 있다. $\Psi \circ \Phi$는 $\mathcal{A}_N$의 항등함수이고 $\Phi \circ \Psi$는 $\mathcal{B}_N$의 항등함수이다. 따라서 $\Phi$와 $\Psi$는 전단사이고 서로의 역함수이다. 곧 $P \in \mathcal{A}_N$이면 $\pi_N^{-1}(\pi_N(P)) = P$이고, $T \in \mathcal{B}_N$이면 $\pi_N(\pi_N^{-1}(T)) = T$이다. 또 $P, P' \in \mathcal{A}_N$에 대하여 $P \subseteq P'$인 것은 정확히 $\pi_N(P) \subseteq \pi_N(P')$일 때이다. $P \in \mathcal{A}_N$이면 $\Phi(P) = \pi_N(P)$는 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (5)의 (i)에 의해 $R$-가군 $P/N$과 같다.
2. (합과 교집합) $P, P' \in \mathcal{A}_N$이면 $P + P'$과 $P \cap P'$은 $\mathcal{A}_N$에 속하고
   $$
   \begin{aligned}
   \Phi(P + P') &= \Phi(P) + \Phi(P'), \\
   \Phi(P \cap P') &= \Phi(P) \cap \Phi(P')
   \end{aligned}
   $$
   이다. $T, T' \in \mathcal{B}_N$이면 $\Psi(T + T') = \Psi(T) + \Psi(T')$이고 $\Psi(T \cap T') = \Psi(T) \cap \Psi(T')$이다.
3. (원소로 쓴 꼴) $P \in \mathcal{A}_N$이고 $x \in M$이면, $x + N \in \pi_N(P)$인 것은 정확히 $x \in P$일 때이다.
4. (유한생성) $P \in \mathcal{A}_N$이라 하자. $P$가 유한생성이면 $\pi_N(P)$도 유한생성이다. 거꾸로 $N$과 $\pi_N(P)$가 유한생성이면 $P$도 유한생성이다.
5. (같은 상을 갖는 부분가군) $N$을 포함한다는 가정이 없으면 $\Phi$의 규칙은 단사가 아니다. $M$의 부분가군 $P$, $P'$에 대하여 $\pi_N(P) = \pi_N(P')$인 것은 정확히 $P + N = P' + N$일 때이다.
6. ($R/I$의 부분가군) $I$가 $R$의 [[ideal|아이디얼]]이고 $R$를 가군의 (3)의 (i)로 $R$-가군으로 보자. [[submodule|부분가군]]의 (6)에 의해 $R$의 부분가군은 정확히 $R$의 아이디얼이므로, (1)은 $I$를 포함하는 $R$의 아이디얼 $J$와 $R$-가군 $R/I$의 부분가군 $\pi_I(J) = \{a + I : a \in J\}$을 하나씩 짝짓는다. 또 $R/I$의 부분집합이 $R$-가군 $R/I$의 부분가군인 것은 정확히 그것이 [[quotient-ring|몫환]] $R/I$의 아이디얼일 때이고, 이 짝짓기는 [[correspondence-theorem-for-rings|환의 대응 정리]]의 (3)의 짝짓기와 같다.
:::

:::english
Let $R$ be a commutative ring with identity, $M$ an $R$-module in the sense of the entry on modules, and $N$ a submodule of $M$. Submodules are those of the entry on submodules; sums and intersections of submodules are those of the entry on sums and intersections of submodules. The quotient module $M/N$, cosets $x + N$ and the canonical homomorphism $\pi_N : M \to M/N$ are those of the entry on quotient modules, and images $\pi_N(X)$ and preimages $\pi_N^{-1}(Y)$ are those of the entry on kernels and images of module homomorphisms. Finite generation is that of the entry on generated submodules.

Let $\mathcal{A}_N$ be the set of submodules of $M$ containing $N$, i.e. the elements $P$ of the power set $\mathscr{P}(M)$ that are submodules of $M$ with $N \subseteq P$, and let $\mathcal{B}_N$ be the subset of $\mathscr{P}(M/N)$ consisting of all submodules of $M/N$.

1. (Correspondence) There are a function $\Phi : \mathcal{A}_N \to \mathcal{B}_N$ with $\Phi(P) = \pi_N(P)$ for all $P \in \mathcal{A}_N$ and a function $\Psi : \mathcal{B}_N \to \mathcal{A}_N$ with $\Psi(T) = \pi_N^{-1}(T)$ for all $T \in \mathcal{B}_N$. $\Psi \circ \Phi$ is the identity of $\mathcal{A}_N$ and $\Phi \circ \Psi$ is the identity of $\mathcal{B}_N$, so $\Phi$ and $\Psi$ are bijections inverse to each other; that is, $\pi_N^{-1}(\pi_N(P)) = P$ for $P \in \mathcal{A}_N$ and $\pi_N(\pi_N^{-1}(T)) = T$ for $T \in \mathcal{B}_N$. For $P, P' \in \mathcal{A}_N$, $P \subseteq P'$ exactly when $\pi_N(P) \subseteq \pi_N(P')$. For $P \in \mathcal{A}_N$, $\Phi(P) = \pi_N(P)$ is the $R$-module $P/N$ by (5)(i) of the entry on the first isomorphism theorem for modules.
2. (Sums and intersections) If $P, P' \in \mathcal{A}_N$, then $P + P'$ and $P \cap P'$ belong to $\mathcal{A}_N$, and $\Phi(P + P') = \Phi(P) + \Phi(P')$, $\Phi(P \cap P') = \Phi(P) \cap \Phi(P')$. If $T, T' \in \mathcal{B}_N$, then $\Psi(T + T') = \Psi(T) + \Psi(T')$ and $\Psi(T \cap T') = \Psi(T) \cap \Psi(T')$.
3. (In terms of elements) If $P \in \mathcal{A}_N$ and $x \in M$, then $x + N \in \pi_N(P)$ exactly when $x \in P$.
4. (Finite generation) Let $P \in \mathcal{A}_N$. If $P$ is finitely generated, so is $\pi_N(P)$. Conversely, if $N$ and $\pi_N(P)$ are finitely generated, so is $P$.
5. (Submodules with the same image) Without the assumption of containing $N$, the rule of $\Phi$ is not injective: for submodules $P$, $P'$ of $M$, $\pi_N(P) = \pi_N(P')$ exactly when $P + N = P' + N$.
6. (Submodules of $R/I$) Let $I$ be an ideal of $R$ and regard $R$ as an $R$-module by (3)(i) of the entry on modules. By (6) of the entry on submodules, the submodules of $R$ are exactly its ideals, so (1) matches the ideals $J$ of $R$ containing $I$ one-to-one with the submodules $\pi_I(J) = \{a + I : a \in J\}$ of the $R$-module $R/I$. Moreover, a subset of $R/I$ is a submodule of the $R$-module $R/I$ exactly when it is an ideal of the quotient ring $R/I$, and this matching is the same as that of (3) of the entry on the correspondence theorem for rings.
:::

## 직관

몫가군 $M/N$은 $N$을 한 점으로 눌러 놓은 $M$입니다. 그러니 $M/N$ 안의 부분가군은 $M$ 안에서 $N$을 통째로 품은 부분가군을 눌러 놓은 것과 하나씩 짝지어집니다. $N$을 품지 않은 부분가군 $P$는 누르면 $P + N$을 누른 것과 구별되지 않습니다((5)). 그래서 짝짓기는 $N$을 품은 부분가군만으로 합니다. 거꾸로 $M/N$의 부분가군 $T$를 원상 $\pi_N^{-1}(T)$로 펼치면 언제나 $N$을 품는데, $N$의 원소가 모두 $T$의 영원 $N$으로 가기 때문입니다.

짝짓기가 포함 관계를 지키므로 "사이에 낀 부분가군"도 대응합니다. 예컨대 $N \subseteq P \subseteq M$인 $P$가 $N$과 $M$뿐인 것은 정확히 $M/N$의 부분가군이 영부분가군과 $M/N$ 자신뿐일 때입니다.

## 증명

:::idea
$\pi_N$은 전사인 준동형이고 핵이 $N$이다. 부분가군의 상과 역상은 부분가군이므로 두 함수가 뜻을 갖고, "$x + N = p + N$이면 $x - p \in N \subseteq P$"가 $\pi_N^{-1}(\pi_N(P)) = P$를, 전사가 $\pi_N(\pi_N^{-1}(T)) = T$를 준다. 합과 교집합은 이 두 등식으로 한쪽 방향에서 다른 쪽으로 옮긴다.
:::

:::hint
(2)의 $\Phi(P) \cap \Phi(P') \subseteq \Phi(P \cap P')$: $y \in \pi_N(P) \cap \pi_N(P')$이면 $y = \pi_N(p)$인 $p \in P$가 있다. $p$가 $P'$에 있다는 것은 (1)의 $\pi_N^{-1}(\pi_N(P')) = P'$에서 나온다.
:::

:::hint
(4)의 뒤 방향은 [[quotient-module|몫가군]]의 (4)의 (ii)를 $R$-가군 $P$와 그 부분가군 $N$에 쓴다.
:::

:::proof
[[quotient-module|몫가군]]의 (3)에 의해 $\pi_N$은 전사인 $R$-준동형이고 $\operatorname{Ker} \pi_N = N$이다.

**1의 증명.** $P \in \mathcal{A}_N$이면 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (2)에 의해 $\pi_N(P)$는 $M/N$의 부분가군이므로 $\Phi$는 $\mathcal{A}_N$에서 $\mathcal{B}_N$으로의 함수이다. $T \in \mathcal{B}_N$이면 같은 번호에 의해 $\pi_N^{-1}(T)$는 $\operatorname{Ker} \pi_N = N$을 포함하는 $M$의 부분가군이므로 $\Psi$는 $\mathcal{B}_N$에서 $\mathcal{A}_N$으로의 함수이다.

$P \in \mathcal{A}_N$이라 하자. $P \subseteq \pi_N^{-1}(\pi_N(P))$는 역상의 정의 그대로이다. 거꾸로 $x \in \pi_N^{-1}(\pi_N(P))$이면 $x + N = p + N$인 $p \in P$가 있고, 몫가군의 (2)에 의해 $x - p \in N \subseteq P$이다. $P$는 부분가군이므로 $x = (x - p) + p \in P$이다. 따라서 $\Psi(\Phi(P)) = P$이다.

$T \in \mathcal{B}_N$이라 하자. $\pi_N(\pi_N^{-1}(T)) \subseteq T$는 상과 역상의 정의 그대로이다. 거꾸로 $z \in T$이면 $\pi_N$이 전사이므로 $z = \pi_N(x)$인 $x \in M$이 있고, $x \in \pi_N^{-1}(T)$이므로 $z \in \pi_N(\pi_N^{-1}(T))$이다. 따라서 $\Phi(\Psi(T)) = T$이다. 두 합성이 항등함수이므로 [[inverse-function|역함수]]의 뜻에서 $\Phi$와 $\Psi$는 전단사이고 서로의 역함수이다.

$P \subseteq P'$이면 $\pi_N(P) \subseteq \pi_N(P')$이다. 거꾸로 $\pi_N(P) \subseteq \pi_N(P')$이면 역상을 잡아 $P = \pi_N^{-1}(\pi_N(P)) \subseteq \pi_N^{-1}(\pi_N(P')) = P'$이다. 마지막 문장은 가군의 제1 동형 정리의 (5)의 (i) 그대로이다.

**3의 증명.** $x + N = \pi_N(x)$이므로 $x + N \in \pi_N(P)$인 것은 정확히 $x \in \pi_N^{-1}(\pi_N(P))$일 때이고, (1)에 의해 이것은 $P$이다.

**2의 증명.** [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (i), (ii)에 의해 $P + P'$과 $P \cap P'$은 부분가군이고, $N \subseteq P \subseteq P + P'$이며 $N \subseteq P \cap P'$이다. 따라서 둘 다 $\mathcal{A}_N$에 속한다. 핵과 상의 (5)에 의해 $\pi_N(P + P') = \pi_N(P) + \pi_N(P')$이고 $\pi_N(P \cap P') \subseteq \pi_N(P) \cap \pi_N(P')$이다. 거꾸로 $y \in \pi_N(P) \cap \pi_N(P')$이면 $y = \pi_N(p)$인 $p \in P$가 있다. $\pi_N(p) = y \in \pi_N(P')$이므로 (3)을 $P'$에 쓰면 $p \in P'$이다. 따라서 $p \in P \cap P'$이고 $y \in \pi_N(P \cap P')$이다.

$\Psi$의 교집합은 핵과 상의 (5)의 마지막 문장 그대로이다. 합에 대하여, $T, T' \in \mathcal{B}_N$이면 $\Psi(T) + \Psi(T') \in \mathcal{A}_N$이고, 위에서 본 $\Phi$의 합과 (1)에 의해
$$
\begin{aligned}
&\Phi\bigl(\Psi(T) + \Psi(T')\bigr) \\
&\quad = \Phi(\Psi(T)) + \Phi(\Psi(T')) \\
&\quad = T + T'
\end{aligned}
$$
이다. 양쪽에 $\Psi$를 쓰면 (1)에 의해 $\Psi(T) + \Psi(T') = \Psi(T + T')$이다.

**4의 증명.** $P$가 유한생성이면 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (4)의 (iii)에 의해 $R$-가군 $P$가 유한생성 가군이고, 제한 $\pi_N|_P : P \to M/N$은 [[module-homomorphism|가군 준동형]]의 (5)의 (i)에 의해 $R$-준동형이며 그 상은 $\pi_N(P)$이다(핵과 상의 (7)). 핵과 상의 (4)에 의해 $\pi_N(P)$는 유한생성 가군이고, 다시 생성한 부분가군의 (4)의 (iii)에 의해 $M/N$의 유한생성 부분가군이다.

거꾸로 $N$과 $\pi_N(P)$가 유한생성이라 하자. 가군의 제1 동형 정리의 (5)의 (i)에 의해 $R$-가군 $P/N$은 $\pi_N(P)$와 같은 집합과 같은 연산을 가지므로, 생성한 부분가군의 (4)의 (iii)에 의해 $P/N$은 유한생성 가군이다. 또 $N$은 $R$-가군 $P$의 부분가군이고([[submodule|부분가군]]의 (5)) 같은 번호에 의해 그 안에서도 유한생성이다. 몫가군의 (4)의 (ii)를 $R$-가군 $P$와 그 부분가군 $N$에 쓰면 $P$는 유한생성 가군이고, 생성한 부분가군의 (4)의 (iii)에 의해 $M$의 유한생성 부분가군이다.

**5의 증명.** 가군의 제1 동형 정리의 (5)의 (ii)에 의해 $\pi_N(P) = \pi_N(P + N)$, $\pi_N(P') = \pi_N(P' + N)$이고 $P + N$, $P' + N$은 $\mathcal{A}_N$에 속한다. (1)에 의해 $\Phi$는 단사이므로, $\pi_N(P + N) = \pi_N(P' + N)$인 것은 정확히 $P + N = P' + N$일 때이다.

**6의 증명.** 앞의 두 문장은 (1)에 [[submodule|부분가군]]의 (6)을 쓴 것이다. [[quotient-ring|몫환]]의 (4)의 (i)에 의해 몫환 $R/I$는 가환환이다. $I = R$이어도 몫환 $R/R$은 영환으로서 환이다(같은 번호의 (iii)). 몫가군의 (6)의 (i)에 의해 $R$-가군 $R/I$는 몫환과 같은 덧셈을 갖고 스칼라배는 $r(a + I) = (r + I)(a + I)$이다. $R/I$의 원소는 모두 $r + I$ 꼴이므로, 부분집합 $T$가 "모든 $r \in R$와 $z \in T$에서 $r z \in T$"를 만족하는 것은 정확히 "몫환의 모든 원소 $w$와 $z \in T$에서 $wz \in T$"를 만족할 때이다. 덧셈군의 부분군이라는 조건은 두 쪽에서 같고, 몫환은 가환환이므로 왼쪽 흡수와 오른쪽 흡수가 같은 조건이다. 따라서 [[submodule|부분가군]]의 정의와 [[ideal|아이디얼]]의 정의에 의해 $T$가 $R$-가군 $R/I$의 부분가군인 것은 정확히 몫환 $R/I$의 아이디얼일 때이다. [[correspondence-theorem-for-rings|환의 대응 정리]]의 (3)의 짝짓기는 $I$를 포함하는 아이디얼 $J$를 $\pi_I(J)$로 보내고, 몫가군의 (6)의 (i)에 의해 그 $\pi_I$는 이 항목의 $\pi_I$와 같은 함수이므로 두 짝짓기는 같다.
:::

## 예시와 반례

:::example[$\mathbb{Z}/12\mathbb{Z}$의 부분가군]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $N = 12\mathbb{Z}$라 하자. [[submodule|부분가군]]의 (8)에 의해 $\mathbb{Z}$의 부분가군은 $0$ 이상의 정수 $d$에 대한 $d\mathbb{Z}$이고, $12\mathbb{Z} \subseteq d\mathbb{Z}$인 것은 $12 \in d\mathbb{Z}$, 곧 $d$가 $12$를 나눌 때이다. 따라서 $\mathcal{A}_{12\mathbb{Z}}$는 $d = 1, 2, 3, 4, 6, 12$에 대한 여섯 부분가군이고, (1)에 의해 $\mathbb{Z}/12\mathbb{Z}$의 부분가군도 정확히 여섯 개
$$d\mathbb{Z}/12\mathbb{Z} = \{dk + 12\mathbb{Z} : k \in \mathbb{Z}\}$$
이다. 포함 관계도 그대로 옮겨진다. 예컨대 $4\mathbb{Z} \subseteq 2\mathbb{Z}$이므로 $4\mathbb{Z}/12\mathbb{Z} = \{12\mathbb{Z}, 4 + 12\mathbb{Z}, 8 + 12\mathbb{Z}\}$는 $2\mathbb{Z}/12\mathbb{Z}$에 포함되고, $4\mathbb{Z}$와 $6\mathbb{Z}$는 서로 포함하지 않으므로 그 둘의 몫도 서로 포함하지 않는다. $4u + 6v$ 꼴의 정수는 모두 짝수이고 $2 = 4 \cdot (-1) + 6 \cdot 1$이므로 $4\mathbb{Z} + 6\mathbb{Z} = 2\mathbb{Z}$이고, $k = 4a = 6b$이면 $k = 3k - 2k = 12(a - b)$이므로 $4\mathbb{Z} \cap 6\mathbb{Z} = 12\mathbb{Z}$이다. (2)에 의해 $4\mathbb{Z}/12\mathbb{Z}$와 $6\mathbb{Z}/12\mathbb{Z}$의 합은 $(4\mathbb{Z} + 6\mathbb{Z})/12\mathbb{Z} = 2\mathbb{Z}/12\mathbb{Z}$이고 교집합은 $(4\mathbb{Z} \cap 6\mathbb{Z})/12\mathbb{Z} = 12\mathbb{Z}/12\mathbb{Z} = \{12\mathbb{Z}\}$이다.
:::

:::counterexample[$\mathbb{Z}$를 $2\mathbb{Z}$로 나눌 때의 영부분가군]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $N = 2\mathbb{Z}$라 하자. 영부분가군 $\{0\}$은 $N$을 포함하지 않는다. 그 상 $\pi_N(\{0\}) = \{2\mathbb{Z}\}$는 $\pi_N(2\mathbb{Z}) = \{2\mathbb{Z}\}$와 같은데 $\{0\} \ne 2\mathbb{Z}$이다. 또 $\pi_N^{-1}(\pi_N(\{0\})) = 2\mathbb{Z} \ne \{0\}$이다. (1)의 짝짓기가 $N$을 포함하는 부분가군에서만 일대일인 까닭이다. (5)대로 $\{0\} + 2\mathbb{Z} = 2\mathbb{Z} = 2\mathbb{Z} + 2\mathbb{Z}$이다.
:::

## 확인 질문

:::check[$\mathbb{Z}/12\mathbb{Z}$에서 $8 + 12\mathbb{Z}$로 생성한 부분가군은 $\mathbb{Z}$의 어느 부분가군에 대응하는가?]
$4\mathbb{Z}$이다. $\mathbb{Z}(8 + 12\mathbb{Z})$는 $8k + 12\mathbb{Z}$ 전체이다. $8k$는 $4$의 배수이므로 이 원소들은 $4\mathbb{Z}/12\mathbb{Z}$에 들고, $8 \cdot 2 + 12\mathbb{Z} = 4 + 12\mathbb{Z}$, $8 \cdot 0 + 12\mathbb{Z} = 12\mathbb{Z}$, $8 \cdot 1 + 12\mathbb{Z}$가 그 세 원소를 모두 낸다. 따라서 이 부분가군은 $\{12\mathbb{Z}, 4 + 12\mathbb{Z}, 8 + 12\mathbb{Z}\} = 4\mathbb{Z}/12\mathbb{Z}$이고, (1)의 $\Psi$로 펼친 원상은 $4\mathbb{Z}$이다.
:::

:::check[$M/N$의 부분가군이 $\{N\}$과 $M/N$뿐이면 $N \subseteq P \subseteq M$인 부분가군 $P$는 무엇인가?]
$N$과 $M$뿐이다. (1)에 의해 그런 $P$는 $M/N$의 부분가군과 하나씩 짝지어지고, $\{N\} = \pi_N(N)$, $M/N = \pi_N(M)$이다.
:::
