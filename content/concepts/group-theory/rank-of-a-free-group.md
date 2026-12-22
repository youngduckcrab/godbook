---
title: 자유군의 랭크
title_en: Rank of a Free Group
aliases: [자유 기저의 크기, 자유군의 아벨화, rank of a free group, free group of finite rank, abelianization of a free group]
kind: theorem
field: group-theory
msc: ["20E05"]
level: undergrad
summary: 자유군이 유한집합인 자유 기저를 하나라도 가지면 모든 자유 기저가 유한집합이고 원소의 개수가 같다. 이 개수가 자유군의 랭크이다. 랭크가 유한한 두 자유군은 랭크가 같을 때에만 동형이고, 랭크보다 적은 수의 원소로는 자유군을 생성할 수 없다. 집합 S 위의 자유군을 교환자 부분군으로 나누면 S 위의 자유 아벨군이 된다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, function-composition, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, natural-numbers-are-infinite, prime-number, prime-power-divisors, number-of-functions, group, number-groups, power-in-a-group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, quotient-group, canonical-homomorphism, homomorphism-through-a-quotient, finite-product-in-a-group, subgroup-generated-by-a-subset, commutator-subgroup, modules-vector-spaces-and-abelian-groups, module-homomorphism, free-module-on-a-set, string-of-symbols, word-and-reduced-word, free-group, universal-property-of-free-groups, free-basis-of-a-group]
proof: full
sources:
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 1 과 그 증명, p. 1–2; Theorem 4 의 진술과 증명의 앞 방향, p. 4–5"
    checked: original
    note: "Theorem 1 은 유한생성 자유군 Fₘ 과 Fₙ 이 동형이면 m = n 이라는 것이고, (3)의 랭크가 유한한 경우이다. 출처는 두 군에서 정수의 덧셈군 여러 개의 직합으로 가는 전사 준동형을 써서 ℤᵐ 과 ℤⁿ 의 동형으로 옮긴다. 이 항목의 (1)은 원소가 둘인 군으로 가는 준동형의 개수를 세므로 ℤᵐ 과 ℤⁿ 을 구별하는 사실을 쓰지 않고, 자유 기저가 무한집합인 경우도 함께 다룬다. Theorem 4 는 Fₘ 의 몫군 가운데 Fₙ 과 동형인 것이 있는 것은 m ≥ n 일 때라는 것이고, (4)의 (ii)와 확인 질문 '랭크가 $2$인 자유군에서 랭크가 $3$인 자유군으로 가는 전사 준동형이 있는가? 반대 방향은 어떤가?'가 이것과 겹친다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Remark 6.10, p. 16; 3절 첫머리, p. 5"
    checked: original
    note: "Remark 6.10 은 자유군의 두 기저의 크기가 같다는 것을 'It can be shown, for example by looking at abelianizations' 라고만 적고 증명하지 않으며, 유한생성 자유군의 자유 기저의 크기를 rank 라 한다. 출처의 문장은 무한집합인 기저도 포함하지만, 이 항목의 (1)은 한쪽이 유한집합인 경우만 진술한다. 3절 첫머리는 집합 X 의 원소의 개수를 F(X) 의 rank 라 한다."
  - ref: macdonald-modern-algebra
    loc: "Free Groups 절, Definition 'Free Group' 다음의 예, source/main.ptx:6460–6465"
    checked: original
    note: "원소가 하나인 집합 위의 자유군이 무한 순환군이라는 예이고, (5)의 (ii)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유군 $F(S)$, $\kappa_S$, 줄인 꼴은 [[free-group|자유군]]의 것이고, $\widehat{\varphi}$는 [[universal-property-of-free-groups|자유군의 보편 성질]]의 것이며, "자유롭다", 자유 기저, 자유군인 군은 [[free-basis-of-a-group|자유 기저]]의 것이다. $\langle X \rangle$와 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이고, 원소의 개수 $|X|$는 [[number-of-elements-is-unique|유한집합의 원소의 개수]]이다. 아래에서 $G$는 군이고 $e$는 그 항등원이다.

**랭크.** $G$가 자유군이라 하자. 유한집합인 자유 기저가 $G$에 있으면 $G$의 **랭크가 유한하다**(has finite rank)고 하고, 그 자유 기저의 원소의 개수를 $G$의 **랭크**(rank)라 한다. 아래 (1)에 의해 이 정수는 자유 기저를 어느 것으로 잡아도 같다. 유한집합인 자유 기저가 없으면 $G$의 **랭크가 유한하지 않다**(has infinite rank)고 한다. 랭크에는 따로 기호를 두지 않는다.

다음이 성립한다.

1. (자유 기저의 크기) $B$와 $C$가 $G$의 자유 기저이고 $B$가 유한집합이면 $C$도 유한집합이고 $|B| = |C|$이다. 따라서 $G$의 자유 기저 가운데 하나가 무한집합이면 모든 자유 기저가 무한집합이다.
2. ($F(S)$와 자유로운 부분집합)
   - (i) $S$가 집합일 때, $F(S)$의 랭크가 유한한 것은 정확히 $S$가 유한집합일 때이고, 이때 랭크는 $|S|$이다.
   - (ii) $B \subseteq G$가 자유로우면 $\langle B \rangle$는 자유군이다. 그 랭크가 유한한 것은 정확히 $B$가 유한집합일 때이고, 이때 랭크는 $|B|$이다.
3. (동형과 랭크) $G$가 자유군이고 $H$가 군이라 하자.
   - (i) $G \cong H$이면 $H$도 자유군이다. 이때 $G$의 랭크가 유한한 것은 정확히 $H$의 랭크가 유한할 때이고, 그때 두 랭크는 같다.
   - (ii) $G$와 $H$가 랭크가 유한한 자유군이면, $G \cong H$인 것은 정확히 두 랭크가 같을 때이다.
   - (iii) $S$와 $T$가 집합이고 $S$가 유한집합이면, $F(S) \cong F(T)$인 것은 정확히 $T$가 유한집합이고 $|S| = |T|$일 때이다.
4. (생성하는 원소의 개수) $G$가 자유군이라 하자.
   - (i) $X$가 $G$의 유한 부분집합이고 $G$를 생성하면, $G$의 랭크는 유한하고 $|X|$ 이하이다. 따라서 유한집합으로 생성되는 자유군은 랭크가 유한한 자유군이고, 랭크는 $G$를 생성하는 유한집합의 원소의 개수 가운데 가장 작은 수이다.
   - (ii) $K$가 원소가 $r$개인 유한집합으로 생성되는 군이고 전사인 준동형 $K \to G$가 있으면, $G$의 랭크는 유한하고 $r$ 이하이다.
5. (랭크가 $0$과 $1$인 경우)
   - (i) $G$가 랭크가 $0$인 자유군인 것은 정확히 $G = \{e\}$일 때이다.
   - (ii) $G$가 랭크가 $1$인 자유군인 것은 정확히 $G \cong (\mathbb{Z}, +)$일 때이다.
6. (아벨화) $S$가 집합이라 하자. $\mathbb{Z}^{(S)}$와 $e_s$($s \in S$)는 [[free-module-on-a-set|집합 위의 자유 가군]]의 것이고, 군으로는 그 덧셈군을 쓴다. $s$에서의 값이 $e_s$인 함수 $S \to \mathbb{Z}^{(S)}$가 정하는 준동형을 $\alpha_S : F(S) \to \mathbb{Z}^{(S)}$로 쓴다.
   - (i) $g \in F(S)$이고 $s \in S$이면, $\alpha_S(g)$의 $s$에서의 값은 줄인 낱말 $g$에 글자 $(s, 1)$이 나오는 횟수에서 글자 $(s, -1)$이 나오는 횟수를 뺀 정수이다.
   - (ii) $\alpha_S$는 전사이고 그 핵은 [[commutator-subgroup|교환자 부분군]] $\langle \operatorname{Comm}(F(S)) \rangle$이다. 따라서 $F(S)/\langle \operatorname{Comm}(F(S)) \rangle$는 $\mathbb{Z}^{(S)}$와 동형이다.

$B$와 $C$가 둘 다 무한집합일 때 $B$에서 $C$로의 전단사가 있는지는 이 항목에서 다루지 않는다.
:::

:::english
The free group $F(S)$, the function $\kappa_S$ and reduced forms are as in the entry on free groups; $\widehat{\varphi}$ is as in the entry on the universal property; free subsets, free bases and free groups are as in the entry on free bases. Let $G$ be a group with identity $e$.

Let $G$ be a free group. If $G$ has a finite free basis, we say that $G$ **has finite rank**, and the number of elements of that free basis is the **rank** of $G$. By (1) this integer does not depend on the free basis. If $G$ has no finite free basis, we say that $G$ **has infinite rank**. We introduce no symbol for the rank.

The following hold.

(1) If $B$ and $C$ are free bases of $G$ and $B$ is finite, then $C$ is finite and $|B| = |C|$. Hence if one free basis of $G$ is infinite, all of them are.

(2) (i) For a set $S$, $F(S)$ has finite rank if and only if $S$ is finite, and then its rank is $|S|$. (ii) If $B \subseteq G$ is free, then $\langle B \rangle$ is a free group. It has finite rank if and only if $B$ is finite, and then its rank is $|B|$.

(3) Let $G$ be a free group and $H$ a group. (i) If $G \cong H$, then $H$ is a free group; $G$ has finite rank if and only if $H$ does, and then the two ranks are equal. (ii) If $G$ and $H$ are free groups of finite rank, then $G \cong H$ if and only if their ranks are equal. (iii) If $S$ and $T$ are sets and $S$ is finite, then $F(S) \cong F(T)$ if and only if $T$ is finite and $|S| = |T|$.

(4) Let $G$ be a free group. (i) If a finite subset $X$ of $G$ generates $G$, then $G$ has finite rank, at most $|X|$. Hence the free groups generated by a finite set are the free groups of finite rank, and the rank is the least number of elements of a finite set generating $G$. (ii) If $K$ is a group generated by a finite set with $r$ elements and there is a surjective homomorphism $K \to G$, then $G$ has finite rank, at most $r$.

(5) (i) $G$ is a free group of rank $0$ if and only if $G = \{e\}$. (ii) $G$ is a free group of rank $1$ if and only if $G \cong (\mathbb{Z}, +)$.

(6) Let $S$ be a set. Take $\mathbb{Z}^{(S)}$ and $e_s$ ($s \in S$) from the entry on the free module on a set, with its additive group. Let $\alpha_S : F(S) \to \mathbb{Z}^{(S)}$ be the homomorphism determined by the function whose value at $s$ is $e_s$. (i) For $g \in F(S)$ and $s \in S$, the value of $\alpha_S(g)$ at $s$ is the number of occurrences of the letter $(s, 1)$ in the reduced word $g$ minus the number of occurrences of $(s, -1)$. (ii) $\alpha_S$ is surjective and its kernel is the commutator subgroup $\langle \operatorname{Comm}(F(S)) \rangle$. Hence $F(S)/\langle \operatorname{Comm}(F(S)) \rangle$ is isomorphic to $\mathbb{Z}^{(S)}$.

This entry does not discuss whether there is a bijection from $B$ to $C$ when both are infinite.
:::

## 직관

한 자유군이 자유 기저를 여럿 가질 수 있습니다. $\{x, y\}$가 자유 기저이면 $\{x, xy\}$도 자유 기저입니다. 원소는 바뀌어도 개수는 바뀌지 않는다는 것이 (1)이고, 그래서 이 개수를 군 자체의 성질로 부를 수 있습니다.

낱말을 들여다보며 두 자유 기저를 견주는 대신, 군에서 밖으로 나가는 준동형을 셉니다. 자유 기저 $B$를 잡으면 준동형은 $B$의 원소의 값을 마음대로 정하는 일과 같습니다. 원소가 둘뿐인 군 $\mathbb{Z}_2$로 보내면 $B$의 원소마다 고를 값이 두 가지이므로, $|B| = n$일 때 준동형은 모두 $2^n$개입니다. 그런데 $G$에서 $\mathbb{Z}_2$로 가는 준동형의 개수는 $B$를 말하지 않고 정해지는 수입니다. 그래서 $n$이 하나로 정해집니다.

(4)도 같은 셈입니다. 생성 집합 $X$의 원소에서 값을 알면 준동형을 알 수 있으므로 준동형은 많아야 $2^{|X|}$개입니다. 이번에는 $X$에서 값을 마음대로 정할 수 있다는 보장이 없어 등식이 아니라 부등식이 나옵니다.

(6)은 자유군에서 글자의 차례를 잊으면 무엇이 남는지를 말합니다. 남는 것은 글자마다 지수를 모두 더한 값뿐입니다. $xyx^{-1}y^{-1}$처럼 지수의 합이 글자마다 $0$인 원소는 교환자의 곱으로 쓸 수 있습니다.

## 증명

:::idea
$G$에서 원소가 둘인 군 $\mathbb{Z}_2$로 가는 준동형 전체의 집합을 두 자유 기저로 각각 센다. 자유 기저 $B$로 세면 $B$에서 $\mathbb{Z}_2$로의 함수의 개수와 같다.
:::

:::hint
[[free-basis-of-a-group|자유 기저]]의 (4)의 (나)에 의해 준동형 $f : G \to \mathbb{Z}_2$는 $f|_B$로 정해지고, 모든 함수 $B \to \mathbb{Z}_2$가 이렇게 나온다. $B$가 무한집합이면 $B$의 원소 하나에서만 $[1]$인 함수들을 생각한다.
:::

:::hint
(6)에서는 몫군에서 $\mathbb{Z}^{(S)}$로 가는 준동형과, 자유 가군의 보편 성질로 만든 반대 방향의 준동형이 서로 역함수임을 보인다.
:::

:::proof
자유군, 보편 성질, 자유 기저 뒤에 적은 번호는 각각 [[free-group|자유군]], [[universal-property-of-free-groups|자유군의 보편 성질]], [[free-basis-of-a-group|자유 기저]]의 번호이다. (F3), (F4)는 [[finite-set|유한집합]]의 것이다. 군 $G$에서 [[number-groups|덧셈군]] $(\mathbb{Z}_2, +)$로 가는 준동형 전체의 집합을 $\mathcal{H}$로 쓴다. $\mathbb{Z}_2$는 원소를 $2$개 갖고 $[0] \ne [1]$이다.

*준비 1.* $B$가 $G$의 자유 기저라 하자. $f \in \mathcal{H}$를 $B$로 제한한 함수 $f|_B$로 보내는 함수 $\mathcal{H} \to \mathbb{Z}_2^B$는 자유 기저의 (4)의 (나)에 의해 전단사이다. 다음이 성립한다.

- $B$가 유한집합이고 $|B| = n$이면, [[number-of-functions|함수의 개수]]의 (3)에 의해 $\mathbb{Z}_2^B$는 원소를 $2^n$개 갖는 유한집합이므로 (F3)과 (F4)에 의해 $\mathcal{H}$도 원소를 $2^n$개 갖는다.
- $B$가 무한집합이면 $\mathcal{H}$는 무한집합이다. $b \in B$에 대하여 $b$에서의 값이 $[1]$이고 나머지 원소에서의 값이 $[0]$인 함수를 $c_b \in \mathbb{Z}_2^B$라 하자. $b \ne b'$이면 $c_b(b) = [1] \ne [0] = c_{b'}(b)$이므로 $b$를 $c_b$로 보내는 함수는 단사이고, $B$는 $D = \{c_b : b \in B\}$와 전단사이다. $\mathcal{H}$가 유한집합이면 (F4)에 의해 $\mathbb{Z}_2^B$도 유한집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $D$도 유한집합이므로 $B$도 유한집합이 되어 모순이다.

*준비 2.* $X$가 $G$의 유한 부분집합이고 $G$를 생성하며 $|X| = r$라 하자. $f \in \mathcal{H}$를 $f|_X$로 보내는 함수 $\mathcal{H} \to \mathbb{Z}_2^X$는 부분집합으로 생성한 부분군의 (7)에 의해 단사이다. $\mathbb{Z}_2^X$는 원소를 $2^r$개 가지므로, $\mathcal{H}$는 그 부분집합 하나와 전단사이고, 유한집합의 부분집합의 (1)에 의해 유한집합이며 $|\mathcal{H}| \le 2^r$이다.

$2$는 [[prime-number|소수]]이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해, $0$ 이상인 정수 $j$, $r$에 대하여 $j < r$이면 $2^j < 2^r$이고, $2^j = 2^r$이면 $j = r$이다.

**(1)** $B$가 유한집합이고 $|B| = n$이면 준비 1에 의해 $\mathcal{H}$는 원소를 $2^n$개 갖는 유한집합이다. $C$가 무한집합이면 준비 1에 의해 $\mathcal{H}$가 무한집합이 되므로 $C$는 유한집합이다. $m = |C|$로 두면 다시 준비 1에 의해 $2^m = |\mathcal{H}| = 2^n$이므로 $m = n$이다. 둘째 문장은 첫째 문장의 대우이다. 이것으로 랭크의 정의가 정당하다.

**(2)** (i) 자유 기저의 (3)에 의해 $\kappa_S(S)$는 $F(S)$의 자유 기저이고, 자유군의 (2)에 의해 $\kappa_S$는 단사이므로 $S$와 $\kappa_S(S)$ 사이에 전단사가 있다. (F3)과 (F4)에 의해 $S$가 유한집합인 것은 $\kappa_S(S)$가 유한집합인 것과 같고, 그때 두 집합의 원소의 개수는 같다. $\kappa_S(S)$가 유한집합이면 랭크의 정의에 의해 랭크는 유한하고 $|S|$이다. 무한집합이면 (1)에 의해 유한집합인 자유 기저가 없으므로 랭크가 유한하지 않다. (ii) 자유 기저의 (2)의 (i)에 의해 $B$는 $\langle B \rangle$의 자유 기저이다. 나머지는 (i)의 끝 두 문장과 같다.

**(3)** (i) $\psi : G \to H$가 동형사상이고 $B$가 $G$의 자유 기저라 하자. 자유 기저의 (5)의 (iii)에 의해 $\psi(B)$는 $H$의 자유 기저이다. 그래서 $H$는 자유군이다. $B$와 $\psi(B)$ 사이에 전단사가 있으므로 $B$가 유한집합이면 $\psi(B)$도 유한집합이고 원소의 개수가 같다. $\psi^{-1}$에 같은 논법을 쓰면 $H$의 랭크가 유한할 때 $G$의 랭크도 유한하다.

(ii) 한 방향은 (i)이다. $G$와 $H$의 랭크가 모두 $n$이면, $G$의 자유 기저 $B$와 $H$의 자유 기저 $C$로서 원소를 $n$개씩 갖는 것이 있고 전단사 $h : B \to C$가 있다. 보편 성질의 (4)의 (iv)에 의해 $F(h) : F(B) \to F(C)$는 동형사상이고, 자유 기저의 정의에 의해 $G \cong F(B)$, $H \cong F(C)$이므로 $G \cong H$이다. (iii) $F(S) \cong F(T)$이면 (i)과 (2)의 (i)에 의해 $F(T)$의 랭크는 유한하고 $|S|$이며, 다시 (2)의 (i)에 의해 $T$는 유한집합이고 $|T| = |S|$이다. 거꾸로는 (ii)이다.

**(4)** (i) $B$를 $G$의 자유 기저라 하자. 준비 2에 의해 $\mathcal{H}$는 유한집합이고 $|\mathcal{H}| \le 2^{|X|}$이다. 준비 1에 의해 $B$는 유한집합이고 $2^{|B|} = |\mathcal{H}| \le 2^{|X|}$이다. $|X| < |B|$이면 $2^{|X|} < 2^{|B|}$가 되므로 $|B| \le |X|$이다. 자유 기저는 $G$를 생성하므로(자유 기저의 (1)의 (ii)), 랭크가 유한하면 $G$는 원소의 개수가 랭크와 같은 유한집합으로 생성된다. 이것으로 둘째 문장이 나온다.

(ii) $K$를 생성하는 유한집합을 $Y$, $|Y| = r$, 전사인 준동형을 $q : K \to G$라 하자. 부분집합으로 생성한 부분군의 (6)에 의해 $\langle q(Y) \rangle = q(\langle Y \rangle) = q(K) = G$이다. [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $q(Y)$는 유한집합이고 $|q(Y)| \le r$이므로 (i)을 쓴다.

**(5)** (i) 원소가 $0$개인 집합은 $\emptyset$뿐이므로 랭크가 $0$이라는 것은 $\emptyset$이 자유 기저라는 것이고, 자유 기저의 (2)의 (ii)에 의해 그것은 $G = \{e\}$인 것과 같다. (ii) $S = \{1\}$로 두면 자유군의 (9)의 (ii)에 의해 $F(S) \cong (\mathbb{Z}, +)$이고, (2)의 (i)에 의해 $F(S)$는 랭크가 $1$인 자유군이다. 따라서 (3)에 의해 $G$가 랭크가 $1$인 자유군인 것은 $G \cong F(S)$인 것, 곧 $G \cong (\mathbb{Z}, +)$인 것과 같다.

**(6)** (i) $s \in S$를 고정한다. $\mathbb{Z}^{(S)}$의 덧셈은 값마다의 덧셈이므로, $f$를 $f(s)$로 보내는 함수 $\mathbb{Z}^{(S)} \to \mathbb{Z}$는 덧셈군의 준동형이다. 이것과 $\alpha_S$의 합성을 $\beta : F(S) \to \mathbb{Z}$라 하자. $\beta$는 $s$에서 $1$, $S$의 나머지 원소에서 $0$을 값으로 하는 함수가 정하는 준동형이다(보편 성질의 (3)의 (i)). 글자 $(t, \delta)$에 대하여 $\beta(t^{\delta})$는 $t = s$이면 $\delta$이고 $t \ne s$이면 $0$이다. $g = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$이 줄인 낱말이면 $g = s_1^{\delta_1} \cdots s_n^{\delta_n}$이므로(자유군의 (3)의 (ii)) $\beta(g)$는 정수 $\beta(s_1^{\delta_1}), \dots, \beta(s_n^{\delta_n})$을 차례로 더한 것이다. 이 가운데 $1$인 것은 $(s_i, \delta_i) = (s, 1)$인 자리의 것이고, $-1$인 것은 $(s_i, \delta_i) = (s, -1)$인 자리의 것이며, 나머지는 $0$이다.

(ii) $N = \langle \operatorname{Comm}(F(S)) \rangle$, $Q = F(S)/N$이라 하고 $\pi : F(S) \to Q$를 [[canonical-homomorphism|표준 준동형]]이라 하자. $\mathbb{Z}^{(S)}$의 덧셈군은 아벨군이므로 교환자 부분군의 (5)에 의해 $N \subseteq \operatorname{Ker} \alpha_S$이고, [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $\psi \circ \pi = \alpha_S$인 준동형 $\psi : Q \to \mathbb{Z}^{(S)}$가 있다.

교환자 부분군의 (3)에 의해 $Q$는 아벨군이다. $Q$를 덧셈으로 쓰면 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 정수배를 스칼라배로 하는 $\mathbb{Z}$-가군이다. 자유 가군의 보편 성질, 곧 집합 위의 자유 가군의 (4)에 의해 모든 $s \in S$에서 $T(e_s) = \pi(\kappa_S(s))$인 $\mathbb{Z}$-준동형 $T : \mathbb{Z}^{(S)} \to Q$가 있다.

$s \in S$에 대하여 $\psi(\pi(\kappa_S(s))) = \alpha_S(\kappa_S(s)) = e_s$이므로 $T \circ \psi$는 $\pi(\kappa_S(s))$를 움직이지 않는다. 자유군의 (4)와 부분집합으로 생성한 부분군의 (6)에 의해 이 원소들은 $\pi(F(S)) = Q$를 생성하므로, 같은 항목의 (7)에 의해 $T \circ \psi$는 $Q$의 항등함수이다. 또 $\psi(T(e_s)) = e_s$이다. 군의 준동형은 정수배를 지키므로([[group-homomorphism|군 준동형]]의 (6)) $\psi \circ T$는 $\mathbb{Z}$-준동형이고, 집합 위의 자유 가군의 (4)의 유일성에 의해 $\psi \circ T$는 $\mathbb{Z}^{(S)}$의 항등함수이다. 따라서 $\psi$는 동형사상이다.

$\pi$와 $\psi$가 전사이므로 $\alpha_S = \psi \circ \pi$는 전사이고, $\psi$가 단사이므로 몫군을 거치는 준동형의 (2)에 의해 $\operatorname{Ker} \alpha_S = N$이다.
:::

## 예시와 반례

:::example[원소가 셋인 생성 집합 $\{x^2, x^3, y\}$]
$S = \{x, y\}$, $x \ne y$라 하면 $F(S)$는 랭크가 $2$인 자유군입니다. $x = (x^2)^{-1} x^3$이므로 $\{x^2, x^3, y\}$는 $F(S)$를 생성합니다. 그러나 원소가 $3$개이므로 (1)에 의해 자유 기저가 아닙니다. 실제로 $a = x^2$, $b = x^3$으로 두면 $a\,b\,a^{-1}b^{-1}$은 줄인 곱인데 값이 항등원입니다. (4)에 의해 $F(S)$를 원소 하나로 생성할 수는 없습니다.
:::

:::example[글자마다 지수를 더하기]
$S = \{x, y\}$이고 $g = x^2 y^{-3} x^{-5} y$라 하면, $\alpha_S(g)$는 $x$에서의 값이 $2 - 5 = -3$이고 $y$에서의 값이 $-3 + 1 = -2$인 함수, 곧 $-3e_x - 2e_y$입니다. $h = y x y^{-1} x^{-1}$이면 두 값이 모두 $0$이므로 $h$는 교환자 부분군의 원소입니다. $h$ 자체가 $y$와 $x$의 교환자이니 당연한 일이기도 합니다.
:::

:::counterexample[줄일 수 없는 두 생성 집합의 크기가 다른 군 $\mathbb{Z}_6$]
생성 집합에서 원소를 더 뺄 수 없다는 것만으로는 원소의 개수가 정해지지 않습니다. 덧셈군 $\mathbb{Z}_6$은 $\{[1]\}$로 생성되고, $[1] = [3] - [2]$이므로 $\{[2], [3]\}$으로도 생성됩니다. $[2]$가 생성하는 부분군은 $\{[0], [2], [4]\}$이고 $[3]$이 생성하는 부분군은 $\{[0], [3]\}$이므로 $\{[2], [3]\}$에서 원소를 뺄 수 없습니다.
:::

:::counterexample[진부분집합 위의 자유군과 동형인 $F(\mathbb{N})$]
$S$가 유한집합이고 $S'$이 $S$의 진부분집합이면 $|S'| < |S|$이므로 (3)에 의해 $F(S')$과 $F(S)$는 동형이 아닙니다. $S$가 무한집합이면 그렇지 않을 수 있습니다. $k$를 $k + 1$로 보내는 함수는 $\mathbb{N}$에서 $\mathbb{N} - \{1\}$로의 전단사이므로 [[universal-property-of-free-groups|자유군의 보편 성질]]의 (4)의 (iv)에 의해 $F(\mathbb{N}) \cong F(\mathbb{N} - \{1\})$입니다. $\mathbb{N}$은 [[natural-numbers-are-infinite|무한집합]]이므로 $F(\mathbb{N})$의 랭크는 유한하지 않고, (4)에 의해 $F(\mathbb{N})$은 유한집합으로 생성되지 않습니다.
:::

## 확인 질문

:::check[랭크가 $2$인 자유군에서 랭크가 $3$인 자유군으로 가는 전사 준동형이 있는가? 반대 방향은 어떤가?]
랭크가 $2$인 자유군은 원소가 $2$개인 집합으로 생성되므로, 전사 준동형이 있으면 (4)의 (ii)에 의해 받는 쪽의 랭크는 $2$ 이하입니다. 따라서 랭크가 $3$인 자유군으로 가는 전사 준동형은 없습니다. 반대 방향은 있습니다. $F(\{x, y, z\})$에서 $x$, $y$, $z$를 각각 $x$, $y$, $\varepsilon$으로 보내는 함수가 정하는 준동형은 $F(\{x, y\})$로의 전사입니다.
:::

:::check[(1)의 증명에서 $\mathbb{Z}_2$ 대신 $(\mathbb{Z}, +)$로 가는 준동형을 세면 왜 안 되는가?]
$B$가 공집합이 아니면 $B$에서 $\mathbb{Z}$로의 함수가 무한히 많아, $|B| = 1$이든 $|B| = 2$이든 준동형 전체의 집합이 무한집합입니다. 개수로 $|B|$를 알아낼 수 없습니다. 받는 군이 원소가 $2$개 이상인 유한군이면 같은 셈을 할 수 있습니다. 원소가 $q$개이면 준동형은 $q^{|B|}$개입니다.
:::
