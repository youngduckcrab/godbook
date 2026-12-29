---
title: 지표가 서로소인 부분군과 홀 부분군
title_en: Subgroups of Coprime Index and Hall Subgroups
aliases: [홀 부분군, 지표가 서로소인 두 부분군, Hall subgroup, subgroups of coprime index]
kind: theorem
field: group-theory
msc: ["20D20", "20D40"]
level: undergrad
summary: 유한군의 두 부분군의 지표가 서로소이면 두 부분군의 곱은 군 전체이고 교집합의 지표는 두 지표의 곱이다. 원소의 개수와 지표가 서로소인 부분군을 홀 부분군이라 한다. 실로우 부분군은 홀 부분군이고, 홀 부분군은 정규부분군과의 교집합과 몫군에서의 상으로 물려진다. 원소의 개수가 맞아도 홀 부분군이 없는 군이 있다.
requires: [group, lagrange-theorem, product-of-subsets-of-a-group, sylow-subgroup, internal-semidirect-product, subgroup, prime-number, p-group, normal-subgroup, characteristic-subgroup, alternating-group, product-formula-for-subgroups, coprime-divisors-product-divides, prime-power-divisors, euclids-lemma, common-divisor-divides-gcd, coprime-divides-product, schur-zassenhaus-theorem, order-of-symmetric-group, group-action-examples, cycle-permutation, orbit-stabilizer-theorem, simplicity-of-alternating-group, core-of-a-subgroup, second-sylow-theorem]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "Hall's theorems on solvable groups 의 Introduction 절, hall.tex:27–36, Wielandt's solvability theorem 절, Lemma (lemma:4Wielandt), hall.tex:59–82, Hall's theorem 절의 p-complement 의 정의와 예, hall.tex:152–162, Hall's theory for solvable groups 절의 Hall π-subgroup 의 정의, hall.tex:218–223, Example, hall.tex:267–270"
    checked: original
    note: "(1)의 첫 등식과 셋째 등식이 출처의 보조정리이고 증명도 같은 길이다. 출처는 소수의 집합 π 를 정하고 Hall π-subgroup 을 정의한다. 이 항목은 소수의 집합 대신 원소의 개수와 지표가 서로소라는 것만으로 정의한다. (5)에서 원소가 15개인 부분군이 없다는 것은 출처의 첫머리 예이고, 원소가 12개인 부분군은 출처가 드는 Alt₄ 와 동형인 Hall 부분군이다."
  - ref: judson-abstract-algebra
    loc: "15.2절 Lemma 15.18, Example 15.19 (p.186)"
    checked: original
    note: "출처는 원소가 48개인 군에서 서로 다른 두 실로우 2-부분군의 교집합의 원소가 8개임을, 두 부분군의 곱의 원소의 개수가 군보다 클 수 없다는 것으로 보인다. 반례 '$N$이 정규부분군이 아닐 때의 교집합'이 S₄ 에서 같은 셈을 한다."
  - ref: macdonald-modern-algebra
    loc: "Sylow's Theorems 절, Exercise 'Order 8 of S₄' (exe-order-8-subgroups-of-s4), source/main.ptx:8127–8153"
    checked: original
    note: "S₄ 에 원소가 8개인 부분군이 세 개 있다는 것이다. 풀이는 호환이 모두 실로우 2-부분군에 들어 있다는 데서 그런 부분군이 둘 이상임을 얻는다. 반례 '$N$이 정규부분군이 아닐 때의 교집합'도 호환을 품는 실로우 2-부분군 둘을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이라 하자. 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]], 부분집합의 곱 $HK$는 [[product-of-subsets-of-a-group|부분집합의 곱]], 실로우 $p$-부분군은 [[sylow-subgroup|실로우 p-부분군]], 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이다.

$G$의 [[subgroup|부분군]] $H$가 $G$의 **홀 부분군**(Hall subgroup)인 것은 정확히
$$\gcd(|H|, [G : H]) = 1$$
일 때이다. 곧 $|G| = ab$이고 $\gcd(a, b) = 1$인 자연수 $a$, $b$에 대하여 $|H| = a$일 때이다. "홀"은 사람 이름 Hall을 옮긴 것이고 홀수와는 관계가 없다.

다음이 성립한다.

1. (지표가 서로소인 두 부분군) $H$와 $K$가 $G$의 부분군이고 $\gcd([G : H], [G : K]) = 1$이면
   $$
   \begin{gathered}
   G = HK, \\
   [G : H \cap K] = [G : H]\,[G : K], \\
   [H : H \cap K] = [G : K], \\
   [K : H \cap K] = [G : H]
   \end{gathered}
   $$
   이다.
2. (홀 부분군의 예와 기본 성질)
   - (i) $\{e\}$와 $G$는 $G$의 홀 부분군이다.
   - (ii) $p$가 [[prime-number|소수]]이고 $P$가 $G$의 [[p-group|p-부분군]]이면, $P$가 $G$의 홀 부분군인 것은 정확히 $P = \{e\}$이거나 $P$가 $G$의 실로우 $p$-부분군일 때이다.
   - (iii) $H$가 $G$의 홀 부분군이고 $g \in G$이면 $gHg^{-1}$도 $G$의 홀 부분군이다.
   - (iv) $K \subseteq H$인 $G$의 부분군 $H$, $K$에 대하여, $H$가 $G$의 홀 부분군이고 $K$가 군 $H$의 홀 부분군이면 $K$는 $G$의 홀 부분군이다. $K$가 $G$의 홀 부분군이면 $K$는 군 $H$의 홀 부분군이다.
3. (정규부분군과 몫군) $H$가 $G$의 홀 부분군이고 $N$이 $G$의 [[normal-subgroup|정규부분군]]이라 하자.
   - (i) $H \cap N$은 군 $N$의 홀 부분군이고 $|H \cap N| = \gcd(|H|, |N|)$이다.
   - (ii) $HN/N$은 $G/N$의 홀 부분군이고 $|HN/N| = \gcd(|H|, |G/N|)$이다.
4. (정규인 홀 부분군) $N$이 $G$의 홀 부분군이고 정규부분군이면, 원소가 $|N|$개인 $G$의 부분군은 $N$뿐이고 $N$은 $G$의 [[characteristic-subgroup|특성부분군]]이다. 또 $N$의 여부분군이 있고, $N$의 여부분군은 모두 $G$의 홀 부분군이다.
5. (홀 부분군이 없는 경우) [[alternating-group|교대군]] $A_5$는 $|A_5| = 60$이고, 원소가 $12$개인 홀 부분군을 갖지만 원소가 $15$개인 부분군과 $20$개인 부분군은 갖지 않는다.
:::

:::english
Let $G$ be a finite group with identity $e$. The index, the product of subsets, Sylow $p$-subgroups and complements are those of the corresponding entries.

A subgroup $H$ of $G$ is a **Hall subgroup** of $G$ precisely when $\gcd(|H|, [G : H]) = 1$; that is, when $|G| = ab$ and $|H| = a$ for positive integers $a$, $b$ with $\gcd(a, b) = 1$.

The following hold.

1. (Two subgroups of coprime index) If $H$ and $K$ are subgroups of $G$ with $\gcd([G : H], [G : K]) = 1$, then $G = HK$, $[G : H \cap K] = [G : H]\,[G : K]$, $[H : H \cap K] = [G : K]$ and $[K : H \cap K] = [G : H]$.
2. (Examples and basic properties of Hall subgroups)
   - (i) $\{e\}$ and $G$ are Hall subgroups of $G$.
   - (ii) If $p$ is a prime and $P$ is a $p$-subgroup of $G$, then $P$ is a Hall subgroup of $G$ precisely when $P = \{e\}$ or $P$ is a Sylow $p$-subgroup of $G$.
   - (iii) If $H$ is a Hall subgroup of $G$ and $g \in G$, then $gHg^{-1}$ is a Hall subgroup of $G$.
   - (iv) Let $K \subseteq H$ be subgroups of $G$. If $H$ is a Hall subgroup of $G$ and $K$ is a Hall subgroup of $H$, then $K$ is a Hall subgroup of $G$. If $K$ is a Hall subgroup of $G$, then $K$ is a Hall subgroup of $H$.
3. (Normal subgroups and quotients) Let $H$ be a Hall subgroup of $G$ and $N$ a normal subgroup of $G$.
   - (i) $H \cap N$ is a Hall subgroup of $N$, and $|H \cap N| = \gcd(|H|, |N|)$.
   - (ii) $HN/N$ is a Hall subgroup of $G/N$, and $|HN/N| = \gcd(|H|, |G/N|)$.
4. (Normal Hall subgroups) If $N$ is a normal Hall subgroup of $G$, then $N$ is the only subgroup of $G$ with $|N|$ elements, and it is a characteristic subgroup of $G$. Moreover $N$ has a complement, and every complement of $N$ is a Hall subgroup of $G$.
5. (Missing Hall subgroups) The alternating group $A_5$ has $60$ elements. It has a Hall subgroup with $12$ elements, but no subgroup with $15$ elements and none with $20$ elements.
:::

## 직관

실로우 부분군은 $|G|$의 소인수 하나를 골라 그 소수의 몫을 통째로 담은 부분군입니다. 홀 부분군은 소인수를 여럿 골라 그 몫을 통째로 담은 것입니다. $|H|$와 $[G : H]$에 공통인 소인수가 없다는 것이 "통째로 담았다"는 뜻입니다.

(3)은 이 성질이 정규부분군으로 자르거나 나누어도 남는다고 말합니다. $H \cap N$은 $N$ 안에서 고른 소인수의 몫을, $HN/N$은 $G/N$ 안에서 고른 소인수의 몫을 통째로 담습니다. 군의 원소의 개수에 대한 귀납으로 홀 부분군을 다룰 때 이 사실이 필요합니다.

실로우 부분군과 달리 홀 부분군은 언제나 있지 않습니다. (5)의 $A_5$는 $60 = 15 \cdot 4 = 20 \cdot 3$인데도 원소가 $15$개나 $20$개인 부분군이 없습니다. 단순군에 지표가 작은 부분군이 있으면 그 군은 작은 대칭군 안에 들어가야 하는데, $60$개의 원소가 들어갈 자리가 없기 때문입니다.

## 증명

:::idea
(1)–(3)은 [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]와 탑 공식으로 원소의 개수를 비교한다. (4)는 슈어–차센하우스 정리에서 나온다. (5)는 단순군의 부분군의 지표에 대한 제한을 쓴다.
:::

:::hint
(1)에서 두 지표의 곱이 $[G : H \cap K]$를 나눈다는 것과 $[H : H \cap K] \le [G : K]$를 함께 쓰십시오.
:::

:::hint
(3)의 (i)에서 $[N : H \cap N]$이 $[G : H]$를 나눈다는 것을 보이십시오.
:::

:::proof
$|G| = [G : H] \cdot |H|$이므로 두 가지로 적은 홀 부분군의 정의는 같은 말이다.

**(1)** 라그랑주 정리의 (3)에 의해
$$
\begin{aligned}
[G : H \cap K] &= [G : H]\,[H : H \cap K] \\
&= [G : K]\,[K : H \cap K]
\end{aligned}
$$
이다. 따라서 $[G : H]$와 $[G : K]$는 모두 $[G : H \cap K]$를 나누고, 둘은 서로소이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $[G : H]\,[G : K]$도 $[G : H \cap K]$를 나눈다. 특히
$$
\begin{aligned}
&[G : H]\,[G : K] \\
&\qquad \le [G : H]\,[H : H \cap K]
\end{aligned}
$$
이므로 $[G : K] \le [H : H \cap K]$이다. 한편 두 부분군의 곱의 원소의 개수의 (2)에 의해
$$
\begin{aligned}
|HK| &= [H : H \cap K] \cdot |K| \\
&\ge [G : K] \cdot |K| = |G|
\end{aligned}
$$
이다. $HK \subseteq G$이므로 $HK = G$이고 등호가 성립하여 $[H : H \cap K] = [G : K]$이다. 처음 등식에 넣으면 $[G : H \cap K] = [G : H]\,[G : K]$이고 $[K : H \cap K] = [G : H]$이다.

**(2)** (i) $\gcd(1, |G|) = 1 = \gcd(|G|, 1)$이다.

(ii) $|G| = p^r \cdot k$이고 $p \nmid k$라 하면 실로우 p-부분군의 (1)에 의해 $|P| = p^j$($0 \le j \le r$)이고 $[G : P] = p^{r-j} \cdot k$이다. $j = 0$이면 $P = \{e\}$이고 (i)에 의해 홀 부분군이다. $j = r$이면 $P$는 실로우 $p$-부분군이고 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(p^r, k) = 1$이다. $0 < j < r$이면 $p$가 $|P|$와 $[G : P]$를 모두 나누므로 $P$는 홀 부분군이 아니다.

(iii) $|gHg^{-1}| = |H|$이고 따라서 지표도 같다.

(iv) 라그랑주 정리의 (3)에 의해 $[G : K] = [G : H]\,[H : K]$이다. $H$가 $G$의, $K$가 $H$의 홀 부분군이라 하자. $|K|$는 $|H|$를 나누므로 $[G : H]$와 서로소이고, $[H : K]$와도 서로소이다. 어떤 소수가 $|K|$와 $[G : K]$를 모두 나눈다면 그 소수는 $[G : H]$나 $[H : K]$를 나누게 되어 어긋난다([[euclids-lemma|유클리드 보조정리]]). 따라서 $\gcd(|K|, [G : K]) = 1$이다. 거꾸로 $K$가 $G$의 홀 부분군이면, $[H : K]$는 $[G : K]$를 나누므로 $|K|$와 서로소이다.

**(3)** 부분집합의 곱의 (6)에 의해 $HN$은 $G$의 부분군이고, 두 부분군의 곱의 원소의 개수의 (2)에 의해 $|HN| \cdot |H \cap N| = |H| \cdot |N|$이다. 따라서
$$
\begin{gathered}
[N : H \cap N] = [HN : H], \\
[H : H \cap N] = [HN : N]
\end{gathered}
$$
이다.

(i) $[N : H \cap N] = [HN : H]$는 $[G : H]$를 나누고 $|H \cap N|$은 $|H|$를 나누므로 둘은 서로소이다. 곧 $H \cap N$은 $N$의 홀 부분군이다. $c = \gcd(|H|, |N|)$라 하자. $|H \cap N|$은 $|H|$와 $|N|$의 공약수이므로 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $c$를 나눈다. 거꾸로 $c$는 $|N| = |H \cap N| \cdot [N : H \cap N]$을 나누고, $c$는 $|H|$를 나누므로 $[N : H \cap N]$과 서로소이다. [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $c$는 $|H \cap N|$을 나눈다. 따라서 $|H \cap N| = c$이다.

(ii) $HN/N$의 원소의 개수 $[HN : N] = [H : H \cap N]$은 $|H|$를 나눈다. $G/N$에서 $HN/N$의 지표는 $(|G|/|N|)/(|HN|/|N|) = [G : HN]$이고 이것은 $[G : H]$를 나눈다. 따라서 둘은 서로소이고 $HN/N$은 $G/N$의 홀 부분군이다. $c = \gcd(|H|, |G/N|)$라 하자. $|HN/N|$은 $|H|$와 $|G/N|$의 공약수이므로 $c$를 나눈다. 거꾸로 $c$는 $|G/N| = |HN/N| \cdot [G : HN]$을 나누고 $[G : HN]$과 서로소이므로 $|HN/N|$을 나눈다. 따라서 $|HN/N| = c$이다.

**(4)** 앞 문장은 특성부분군의 (5)의 (iv)이다. [[schur-zassenhaus-theorem|슈어–차센하우스 정리]]의 (1)에 의해 $N$의 여부분군이 있다. $H$가 $N$의 여부분군이면 $|H| = [G : N]$이고 $[G : H] = |N|$이므로 $H$는 홀 부분군이다.

**(5)** [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)과 교대군의 (2)에 의해 $|A_5| = 120/2 = 60$이다. $A_5$는 $\{1, 2, 3, 4, 5\}$에 작용한다([[group-action-examples|군의 작용의 예]]의 (2)). $a \in \{1, 2, 3, 4\}$이면 $a$, $5$와 다른 원소 $b$를 하나 잡을 때 짝치환인 [[cycle-permutation|순환치환]] $(5\ a\ b)$가 $5$를 $a$로 옮기므로 $5$의 궤도는 $\{1, 2, 3, 4, 5\}$ 전체이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)에 의해 $B = \{\sigma \in A_5 : \sigma(5) = 5\}$는 원소가 $60/5 = 12$개이다. $\gcd(12, 5) = 1$이므로 $B$는 홀 부분군이다.

원소가 $15$개이거나 $20$개인 부분군 $H$가 있다면 $H \ne A_5$이고 지표는 $4$이거나 $3$이다. [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_5$는 단순군이므로 [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (4)에 의해 지표가 $4$이면 $60$이 $4! = 24$를, 지표가 $3$이면 $60$이 $3! = 6$을 나누어야 한다. 둘 다 성립하지 않는다.
:::

## 예시와 반례

:::example[$S_4$에서 지표가 $3$과 $2$인 두 부분군]
$H$를 $S_4$의 실로우 $2$-부분군, $K = A_4$로 둡니다. $|H| = 8$이므로 $[S_4 : H] = 3$이고 $[S_4 : A_4] = 2$입니다. (1)에 의해 $S_4 = HA_4$이고 $H \cap A_4$의 지표는 $6$, 원소의 개수는 $4$입니다. 곧 실로우 $2$-부분군의 원소는 짝치환과 홀치환이 네 개씩입니다. $H$는 홀 부분군이지만 $A_4$는 $\gcd(12, 2) = 2$이므로 홀 부분군이 아닙니다. (1)은 지표만 보고, 두 부분군이 홀 부분군인지는 묻지 않습니다.
:::

:::example[$S_5$의 실로우 부분군이 아닌 홀 부분군]
$H = \{\sigma \in S_5 : \sigma(5) = 5\}$는 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (5)에 의해 원소가 $4! = 24$개이고 지표가 $5$입니다. $\gcd(24, 5) = 1$이므로 홀 부분군이고, $24$는 소수의 거듭제곱이 아니므로 어떤 소수에 대해서도 실로우 부분군이 아닙니다. $N = A_5$로 (3)을 확인하면 $|H \cap A_5| = \gcd(24, 60) = 12$이고 $|HA_5/A_5| = \gcd(24, 2) = 2$입니다. 앞의 것은 (5)의 증명에 나온 $B$입니다.
:::

:::counterexample[지표가 서로소가 아닌 두 부분군]
$S_4$에서 $4$를 고정하는 치환 전체를 $H$, $3$을 고정하는 치환 전체를 $K$라 합니다. 둘의 지표는 모두 $4$입니다. $H \cap K = \{i, (1\ 2)\}$이므로 $|HK| = 6 \cdot 6 / 2 = 18$이고 $HK \ne S_4$입니다. $18$은 $24$를 나누지 않으므로 $HK$는 부분군도 아닙니다.
:::

:::counterexample[$N$이 정규부분군이 아닐 때의 교집합]
$H$와 $K$가 $S_4$의 서로 다른 두 실로우 $2$-부분군이라 합니다. 그런 둘이 있습니다. [[second-sylow-theorem|실로우 제2 정리]]의 (1)에 의해 $(1\ 2)$를 품는 것과 $(1\ 3)$을 품는 것이 있고, 원소가 $8$개인 부분군은 위수가 $3$인 $(1\ 2)(1\ 3)$을 품지 못하기 때문입니다. $|HK| \le 24$이므로 $|H \cap K| \ge 64/24$이고, $|H \cap K|$는 $8$보다 작은 $8$의 약수이므로 $4$입니다. $H$는 $S_4$의 홀 부분군인데 $H \cap K$는 원소가 $4$개, $K$에서의 지표가 $2$이므로 $K$의 홀 부분군이 아닙니다. (3)의 (i)에서 $N$이 정규라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[원소가 $30$개인 군에서는 왜 모든 부분군이 홀 부분군인가?]
$|H|$와 $[G : H]$를 함께 나누는 소수 $p$가 있으면 $p^2$이 $|H| \cdot [G : H] = 30$을 나눕니다. $30 = 2 \cdot 3 \cdot 5$를 나누는 $p^2$은 없으므로 $\gcd(|H|, [G : H]) = 1$입니다. 이 논법은 $|G|$가 어떤 소수의 제곱으로도 나누어지지 않을 때 언제나 통합니다.
:::

:::check[$p$-군의 홀 부분군은 무엇인가?]
$\{e\}$와 $G$뿐입니다. $G$가 $p$-군이면 모든 부분군이 $p$-부분군이고 실로우 $p$-부분군은 $G$뿐이므로 (2)의 (ii)에서 나옵니다.
:::
