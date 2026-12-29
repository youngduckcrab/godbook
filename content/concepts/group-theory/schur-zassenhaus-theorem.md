---
title: 슈어–차센하우스 정리
title_en: The Schur–Zassenhaus Theorem
aliases: [슈어-차센하우스 정리, 슈어 차센하우스 정리, Schur–Zassenhaus theorem, Schur-Zassenhaus theorem, existence of complements]
kind: theorem
field: group-theory
msc: ["20D40", "20E22"]
level: undergrad
summary: 유한군 G 의 정규부분군 N 의 원소의 개수와 지표가 서로소이면 N 은 여부분군을 갖는다. 따라서 G 는 N 과 몫군 G/N 의 반직곱이고, 양 끝의 원소의 개수가 서로소인 유한군의 짧은 완전열은 갈라진다. 특히 정규인 실로우 부분군은 여부분군을 갖는다.
requires: [group, normal-subgroup, internal-semidirect-product, lagrange-theorem, split-extension, prime-number, sylow-subgroup, complements-of-an-abelian-normal-subgroup, strong-induction, prime-factorization-exists, first-sylow-theorem, centralizer-and-normalizer, frattini-argument, product-of-subsets-of-a-group, second-isomorphism-theorem, center-of-p-group, characteristic-subgroup, canonical-homomorphism, subgroups-of-a-quotient-group, prime-power-divisors, subgroups-of-finite-cyclic-group, alternating-group, normal-subgroups-of-symmetric-group, core-of-a-subgroup, center-of-symmetric-group]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Schur--Zassenhaus theorem 절, Theorem [Schur--Zassenhaus] (thm:SchurZassenhaus), schur_zassenhaus.tex:493–529, 첫머리의 물음과 예, schur_zassenhaus.tex:25–34; Hall's theorems on solvable groups 의 Hall's theory for solvable groups 절, Theorem (thm:SchurZassenhaus), hall.tex:228–233"
    checked: original
    note: "(1)이 출처의 정리이다. 출처의 증명도 G 의 원소의 개수에 대한 귀납이다. 출처는 NK = G 이고 G 가 아닌 부분군 K 가 없으면 N 이 프라티니 부분군에 들어 멱영군이 된다는 것을 쓰고, N 의 중심으로 나누어 N 이 아벨군인 경우로 옮긴다. 이 항목은 N 의 실로우 부분군과 그 중심을 쓴다. (4)는 출처가 An application to solvable groups 절(718–720줄)에서 실로우 부분군인 극소 정규부분군에 정리를 쓰는 꼴이다. 첫머리(27–29)는 서로소라는 조건이 없으면 여부분군이 없을 수 있다는 것을 'the subgroup of order two of the cyclic group of order four' 로 보인다. 직관이 같은 군을 들고, 예시 '$\\mathbb{Z}_{12}$의 세 부분군'의 원소가 2개인 부분군도 같은 까닭으로 여부분군이 없다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, January 2017, Section I: Group Theory, Problem 3, source/main.ptx:28989–29021; Semidirect Products 절의 소절 Groups of Order pq (subsec-order-pq), Theorem 'Classification for Groups of Order pq' (thm-order-pq), source/main.ptx:9595–9659"
    checked: original
    note: "확인 질문 '원소가 $pq$개인 군($p < q$는 소수)은 왜 언제나 반직곱인가?'와 같은 논법이 원소가 3p 개인 군의 풀이에 있다. 출처는 지표가 가장 작은 소수인 실로우 부분군이 정규라는 것에서 반직곱을 얻고, 여부분군으로는 다른 실로우 부분군을 바로 쓴다. 정리 thm-order-pq 의 증명은 같은 논법을 원소가 pq 개인 모든 군(p < q)에 쓴다."
  - ref: mathcomp-solvable
    loc: "SchurZassenhaus_split, hall.v:31–98"
    checked: original
    note: "(1)이다. 이 항목의 증명은 이 형식 증명과 같은 길이다. 실로우 부분군 P 가 정규가 아니면 프라티니 논법으로 P 의 정규화 부분군으로 내려가고, 정규이면 P 의 중심으로 나눈 다음 아벨 정규부분군의 경우를 쓴다."
  - ref: mathlib4-group-theory
    loc: "Subgroup.exists_right_complement'_of_coprime, SchurZassenhaus.lean:273–291, 귀납의 단계 step0–step7, 156–257"
    checked: original
    note: "(1)이다. 출처는 가장 작은 반례에서 N 이 극소 정규부분군이고 p-군이며 아벨군임을 차례로 보인다."
  - ref: judson-abstract-algebra
    loc: "15.2절 Theorem 15.10 (p.184)"
    checked: original
    note: "원소가 pq 개인 군(p < q)에서 원소가 q 개인 부분군이 하나뿐이고 정규라는 것이다. 확인 질문 '원소가 $pq$개인 군($p < q$는 소수)은 왜 언제나 반직곱인가?'의 첫 단계에 해당한다. 출처는 실로우 제3 정리로, 이 항목은 지표가 가장 작은 소수인 부분군이 정규라는 것으로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이며, $N$이 $G$의 [[normal-subgroup|정규부분군]]이고
$$\gcd(|N|, [G : N]) = 1$$
이라 하자. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다. $N$은 아벨군이 아니어도 된다. 다음이 성립한다.

1. (슈어–차센하우스 정리) $N$의 여부분군이 있다. 곧 원소가 $[G : N]$개인 $G$의 부분군이 있다.
2. (반직곱) $H$가 $N$의 여부분군이고 $h \in H$, $x \in N$에 대하여 $\alpha(h)(x) = hxh^{-1}$이면 $\alpha : H \to \operatorname{Aut}(N)$은 준동형이고 $G \cong N \rtimes_\alpha H$이며 $H \cong G/N$이다.
3. (짧은 완전열) $N_1$, $E$, $Q$가 유한군이고 $\gcd(|N_1|, |Q|) = 1$이면, 모든 [[split-extension|군의 짧은 완전열]] $1 \to N_1 \to E \to Q \to 1$은 갈라진다.
4. (정규인 실로우 부분군) $p$가 [[prime-number|소수]]이고 $G$의 [[sylow-subgroup|실로우 p-부분군]] $P$가 $G$의 정규부분군이면 $P$의 여부분군이 있다. 여기서는 위의 $N$에 관한 가정을 쓰지 않는다.

(1)의 두 문장이 같은 말이라는 것은 여부분군과 내부 반직곱의 (4)이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $N$ be a normal subgroup of $G$ with $\gcd(|N|, [G : N]) = 1$. Complements and the index are those of the corresponding entries. The group $N$ need not be abelian. The following hold.

1. (Schur–Zassenhaus theorem) $N$ has a complement. That is, $G$ has a subgroup with $[G : N]$ elements.
2. (Semidirect product) If $H$ is a complement of $N$ and $\alpha(h)(x) = hxh^{-1}$ for $h \in H$ and $x \in N$, then $\alpha : H \to \operatorname{Aut}(N)$ is a homomorphism, $G \cong N \rtimes_\alpha H$ and $H \cong G/N$.
3. (Short exact sequences) If $N_1$, $E$, $Q$ are finite groups with $\gcd(|N_1|, |Q|) = 1$, then every short exact sequence of groups $1 \to N_1 \to E \to Q \to 1$ splits.
4. (Normal Sylow subgroups) If $p$ is a prime and a Sylow $p$-subgroup $P$ of $G$ is normal in $G$, then $P$ has a complement. The assumptions on $N$ above are not used here.

That the two sentences of (1) say the same thing is part (4) of the entry on complements and internal semidirect products.
:::

## 직관

$G$를 $N$과 $G/N$으로 나누었을 때, 두 조각만 보고 $G$를 다시 붙이는 일은 일반적으로 어렵습니다. $\mathbb{Z}_4$처럼 $G/N$과 동형인 부분군이 $G$ 안에서 $N$과 겹치지 않는 자리를 찾지 못하는 일이 있기 때문입니다. 이 정리는 두 조각의 원소의 개수에 공통인 소인수가 없으면 그런 일이 일어나지 않는다고 말합니다. 그때 $G$는 언제나 두 조각의 반직곱입니다.

$N$이 아벨군이면 [[complements-of-an-abelian-normal-subgroup|아벨 정규부분군의 여부분군]]에서 이미 여부분군을 만들었습니다. 일반적인 경우는 두 가지 방법으로 문제를 줄입니다. $N$의 실로우 부분군 $P$가 $G$에서 정규가 아니면 $P$의 정규화 부분군이 $G$보다 작고, 그 안에서 찾은 부분군이 그대로 답이 됩니다. $P$가 $G$에서 정규이면 $P$의 중심 $Z$가 자명하지 않은 아벨 정규부분군이므로, 먼저 $G/Z$에서 답을 찾고 그것을 $G$로 되돌린 다음 $Z$를 떼어 냅니다. 마지막에 떼어 내는 일이 아벨인 경우입니다.

서로소라는 가정은 줄인 군에서도 그대로 남아야 귀납이 이어집니다. 줄인 뒤의 정규부분군의 원소의 개수가 $|N|$의 약수이고 지표는 $[G : N]$ 그대로이므로 실제로 남습니다.

## 증명

:::idea
$|G|$에 대한 강한 귀납을 쓴다. 프라티니 논법으로 더 작은 부분군으로 내려가거나, 실로우 부분군의 중심으로 나눈 몫으로 내려간다. 몫에서 얻은 부분군을 되돌리면 아벨 정규부분군의 경우가 된다.
:::

:::hint
(1)에서는 여부분군 대신 원소가 $[G : N]$개인 부분군을 찾으십시오. 작은 부분군 안에서 찾은 것이 $G$에서도 그대로 답이 됩니다.
:::

:::proof
**(1)** $m = [G : N]$으로 쓴다. $\gcd(|N|, m) = 1$이므로 여부분군과 내부 반직곱의 (4)의 (ii)에 의해 원소가 $m$개인 $G$의 부분군을 찾으면 된다. $|G|$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. 곧 원소가 $|G|$개보다 적은 유한군과, 원소의 개수와 지표가 서로소인 그 정규부분군에 대하여 (1)이 성립한다고 가정한다. $|G| = 1$이면 $N = \{e\}$이므로 바로 다음 문장이 그 경우를 다룬다.

$N = \{e\}$이면 $G$ 자신이 원소가 $m = |G|$개인 부분군이다. $N \ne \{e\}$라 하자. $|N| \ge 2$이므로 $|N|$을 나누는 소수 $p$가 있고([[prime-factorization-exists|소인수분해의 존재]]), [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 $P \in \operatorname{Syl}_p(N)$이 있다. $p$가 $|N|$을 나누므로 실로우 p-부분군의 (3)에 의해 $P \ne \{e\}$이다.

(가) $P$가 $G$의 정규부분군이 아닌 경우. $M = N_G(P)$로 두면 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (4)에 의해 $M \ne G$이므로 $|M| < |G|$이다. [[frattini-argument|프라티니 논법]]의 (1)에 의해 $G = NM$이고, [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $MN = NM = G$이다. [[second-isomorphism-theorem|제2 동형 정리]]의 (1)과 (4)에 의해 $M \cap N$은 군 $M$의 정규부분군이고
$$
\begin{aligned}
[M : M \cap N] &= |MN/N| \\
&= [G : N] = m
\end{aligned}
$$
이다. $|M \cap N|$은 $|N|$을 나누므로 $m$과 서로소이다. 귀납 가정에 의해 원소가 $m$개인 $M$의 부분군이 있고, 이것은 $G$의 부분군이다.

(나) $P$가 $G$의 정규부분군인 경우. $Z = Z(P)$로 두자. $P$는 $P \ne \{e\}$인 $p$-군이므로 [[center-of-p-group|p-군의 중심]]의 (1)에 의해 $Z \ne \{e\}$이다. [[characteristic-subgroup|특성부분군]]의 (4)의 (ii)에 의해 $Z$는 $P$의 특성부분군이고, 그 (3)의 (i)에 의해 $Z$는 $G$의 정규부분군이다. 또 $Z$는 아벨군이고 $Z \subseteq P \subseteq N$이다.

$\pi : G \to G/Z$를 [[canonical-homomorphism|표준 준동형]]이라 하자. $|G/Z| = |G|/|Z| < |G|$이다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)과 (5)에 의해 $\pi(N)$은 $G/Z$의 정규부분군이고 $|\pi(N)| = |N|/|Z|$이므로, 그 지표는
$$\frac{|G|/|Z|}{|N|/|Z|} = \frac{|G|}{|N|} = m$$
이다. $|\pi(N)|$은 $|N|$의 약수이므로 $m$과 서로소이다. 귀납 가정에 의해 원소가 $m$개인 $G/Z$의 부분군 $S$가 있다. $K = \{g \in G : gZ \in S\}$로 두면 몫군의 부분군의 (2)와 (4)에 의해 $K$는 $Z \subseteq K$인 $G$의 부분군이고 $|K| = m|Z|$이다.

이제 $Z$는 유한군 $K$의 아벨 정규부분군이고 $[K : Z] = m$이며, $|Z|$는 $|N|$을 나누므로 $\gcd(|Z|, m) = 1$이다. 아벨 정규부분군의 여부분군의 (3)에 의해 $K$에서 $Z$의 여부분군 $H$가 있고, 여부분군과 내부 반직곱의 (4)의 (i)에 의해 $|H| = [K : Z] = m$이다. $H$는 원소가 $m$개인 $G$의 부분군이다.

두 경우 모두 원소가 $m$개인 $G$의 부분군이 있으므로 귀납이 끝난다.

**(2)** 여부분군과 내부 반직곱의 (1)의 (i)과 (3)이다.

**(3)** 짧은 완전열의 앞의 준동형을 $j : N_1 \to E$라 하자. 군의 짧은 완전열과 갈라짐의 (1)에 의해 $j(N_1)$은 $E$의 정규부분군이고 $|E| = |N_1| \cdot |Q|$이다. $j$가 단사이므로 $|j(N_1)| = |N_1|$이고 $[E : j(N_1)] = |Q|$이다. (1)에 의해 $j(N_1)$은 $E$에서 여부분군을 갖고, 같은 항목의 (2)에 의해 짧은 완전열이 갈라진다.

**(4)** $|G| = p^r \cdot k$이고 $p \nmid k$라 하면 $|P| = p^r$이고 $[G : P] = k$이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(p^r, k) = 1$이므로 $N = P$로 두고 (1)을 쓴다.
:::

## 예시와 반례

:::example[증명의 두 경우를 $S_3 \times \mathbb{Z}_5$에서 따라가기]
$G = S_3 \times \mathbb{Z}_5$, $N = S_3 \times \{[0]\}$으로 둡니다. $|N| = 6$, $[G : N] = 5$이고 $N$은 아벨군이 아닙니다.

$p = 2$를 고르면 $P = \{i, (1\ 2)\} \times \{[0]\}$은 $N$의 실로우 $2$-부분군이고 $G$의 정규부분군이 아닙니다. 경우 (가)입니다. $P$의 정규화 부분군은 $M = \{i, (1\ 2)\} \times \mathbb{Z}_5$이고 $M \cap N = P$이며, $M$에서 $P$의 지표는 $5$입니다. $M$ 안에서 찾은 원소 $5$개인 부분군은 $\{i\} \times \mathbb{Z}_5$입니다.

$p = 3$을 고르면 $P = A_3 \times \{[0]\}$은 $G$의 정규부분군입니다. 경우 (나)이고 $P$는 아벨군이므로 $Z = P$입니다. $G/Z$는 원소가 $10$개이고, 그 안의 원소 $5$개인 부분군을 되돌리면 $K = A_3 \times \mathbb{Z}_5$입니다. $K$에서 $Z$의 여부분군은 다시 $\{i\} \times \mathbb{Z}_5$입니다.
:::

:::example[$\mathbb{Z}_{12}$의 세 부분군]
$G = \mathbb{Z}_{12}$의 부분군을 봅니다. 원소가 $3$개인 $\{[0], [4], [8]\}$과 원소가 $4$개인 $\{[0], [3], [6], [9]\}$는 원소의 개수와 지표가 서로소이고, 서로의 여부분군입니다. 원소가 $2$개인 $N = \{[0], [6]\}$은 지표가 $6$이므로 이 정리를 쓸 수 없습니다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 원소가 $6$개인 부분군은 $\{[0], [2], [4], [6], [8], [10]\}$ 하나뿐이고 이것은 $N$을 품으므로, $N$의 여부분군은 없습니다.
:::

:::counterexample[서로소가 아니어도 여부분군이 있는 경우]
$G = S_4$, $N = V$로 둡니다. $V$는 [[alternating-group|교대군]]의 (6)의 부분군이고 $S_4$의 정규부분군입니다([[normal-subgroups-of-symmetric-group|대칭군의 정규부분군]]의 (3)). $|V| = 4$와 $[S_4 : V] = 6$은 서로소가 아닙니다. 그래도 $H = \{\sigma \in S_4 : \sigma(4) = 4\}$는 $V$의 여부분군입니다. $V$의 항등치환이 아닌 원소는 $4$를 움직이므로 $V \cap H$에는 항등치환뿐이고, $|V| \cdot |H| = 4 \cdot 6 = 24$이기 때문입니다. 곧 (1)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[원소가 $pq$개인 군($p < q$는 소수)은 왜 언제나 반직곱인가?]
실로우 $q$-부분군 $P$의 지표 $p$는 $|G|$를 나누는 가장 작은 소수이므로 [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (3)에 의해 $P$는 정규부분군입니다. (4)에 의해 $P$의 여부분군이 있고, (2)에 의해 $G$는 원소가 $q$개인 군과 $p$개인 군의 반직곱과 동형입니다.
:::

:::check[경우 (나)에서 $P$ 대신 $N$ 전체의 중심으로 나누려 하면 무엇이 문제인가?]
$N$의 중심은 $\{e\}$일 수 있습니다. 예를 들어 [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $N$이 $S_3$과 동형이면 그렇습니다. 그러면 몫을 만들어도 원소의 개수가 줄지 않아 귀납 가정을 쓸 수 없습니다. $P$는 자명하지 않은 $p$-군이므로 중심이 $\{e\}$가 아니라는 것이 보장됩니다.
:::
