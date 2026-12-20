---
title: 원소의 개수가 소수의 거듭제곱인 켤레류
title_en: Conjugacy Classes of Prime Power Size
aliases: [켤레류의 크기가 p^k 이면 단순군이 아니다, 번사이드의 켤레류 정리, conjugacy class of prime power order, class of size p^k]
kind: theorem
field: group-theory
msc: ["20C15", "20D05"]
level: undergrad
summary: 유한군의 원소 g 의 켤레류의 원소의 개수가 p^k(p 는 소수, k ≥ 1)이면, 자명한 지표가 아니고 차원이 p 로 나누어떨어지지 않으며 g 에서의 값이 0 이 아닌 기약 지표가 있다. 그 기약 표현에서 g 는 스칼라배로 작용하므로 표현의 핵은 자명한 부분군도 전체도 아닌 정규부분군이고, 따라서 그 군은 단순군이 아니다.
requires: [finite-set, number-of-elements-is-unique, subset-of-finite-set, divisibility, prime-number, greatest-common-divisor, prime-power-divisors, group, subgroup-examples, conjugacy-class, centralizer-and-normalizer, class-equation, normal-subgroup, homomorphism-kernel-and-image, simple-group, order-of-an-element, complex-field, complex-conjugate, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group, representation-examples, irreducible-representation, character-of-a-representation, irreducible-characters, regular-representation-decomposition, column-orthogonality, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, character-values-are-algebraic-integers, character-on-a-class-coprime-to-dimension, roots-of-unity, alternating-group, character-table-of-s3]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Theorem 4.23, Lemma 4.24 와 그 증명, p.53–54"
    checked: original
    note: "Theorem 4.23 은 유한군 G 의 켤레류 C 의 원소의 개수가 p^k(p 는 소수, k > 0)이면 G 에 자명하지도 전체도 아닌 정규부분군이 있다(G 는 단순군이 아니다)고 진술한다. (4)와 같은 진술이다. 출처의 증명은 g ∈ C 에서 열 직교 관계로 Σ dim V χ_V(g) = 0 을 쓰고, Irr G 를 자명한 표현, 차원이 p 로 나누어떨어지는 것 D, 자명하지 않고 차원이 p 로 나누어떨어지지 않는 것 N 으로 나눈 뒤, Lemma 4.24 에서 a = Σ_{V∈D} (1/p) dim(V)χ_V(g) 가 대수적 정수이고 0 = 1 + pa + Σ_{V∈N} dim V χ_V(g) 이므로 마지막 합이 0 이 아니라고 한다. 이 항목의 (2)는 Lemma 4.24 와 같은 진술이고 증명의 길도 같다. 출처는 그 식 뒤에 'This means that the last summand is nonzero.' 라고 쓴다. 이 항목은 마지막 합이 0 이면 −1/p 가 대수적 정수가 된다는 것을 적고 유리수인 대수적 정수의 (2)로 모순을 낸다. 출처는 그다음 Theorem 4.21 로 g 가 V 에 스칼라로 작용한다고 하고, ab⁻¹(a, b ∈ C)가 생성하는 부분군 H 를 정규부분군으로 잡아 H ≠ G(V 가 자명하지 않으므로), H ≠ 1(|C| > 1 이므로)을 적는다. 이 항목은 H 대신 표현의 핵 Ker ρ 를 정규부분군으로 잡고, Ker ρ ≠ {e} 를 교환자 gxg⁻¹x⁻¹ 로 보인다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, Proposition 16.3 과 그 증명, p.74–75; 12장 12.2절, Example 12.6 (p.57)"
    checked: original
    note: "Proposition 16.3 은 g 의 켤레류 C 가 |C| = p^r(r ≥ 1)이면 ρ(C) 가 ρ(G) 의 중심에 들어가는 자명하지 않은 기약 표현 ρ 가 있고, 특히 G 는 단순군이 아니라고 진술한다. 이 항목의 (3)의 앞부분과 (4)에 해당하고, 이 항목은 '중심에 들어간다' 대신 '스칼라배로 작용한다'로 진술한다. 출처의 증명은 귀류로 정칙 표현의 지표 χ_reg = Σ n_i χ_i 를 쓰고, Σ_{i≥2} (n_i/p)χ_i(g) = −1/p 의 왼쪽은 대수적 정수, 오른쪽은 유리수라서 정수여야 한다는 모순을 낸다. 이 항목의 (2)의 증명과 같은 발상이다. 단순군이 아님을 보이는 단계에서 출처는 ker(ρ) ≠ 1 이면 그것이 정규부분군이고, ker(ρ) = 1 이면 Z(ρ(G)) ≠ 1 이 정규부분군이라고 두 경우로 나눈다. 이 항목은 경우를 나누지 않고 교환자로 Ker ρ ≠ {e} 를 보인다. 출처 Example 12.6(p.57)은 S₃ 의 켤레류의 원소의 개수 1, 3, 2 와 지표표를 적는다. 예시 '$S_3$의 호환'과 '$S_3$의 $3$-순환치환'이 쓰는 켤레류의 크기와 지표의 값이 그 표와 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 켤레류 $\operatorname{cl}(g)$는 [[conjugacy-class|켤레류]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5), 정규부분군은 [[normal-subgroup|정규부분군]], 단순군은 [[simple-group|단순군]], 핵 $\operatorname{Ker}$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$와 $u_G$는 [[character-of-a-representation|표현의 지표]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$($\chi(e) = \iota(d_\chi)$인 자연수)는 [[regular-representation-decomposition|정칙 표현의 분해]]의 것이다. $\mu_m$은 [[roots-of-unity|1 의 n제곱근]], 위수 $\operatorname{ord}(g)$는 [[order-of-an-element|원소의 위수]]의 것이다.

아래에서 $p$는 [[prime-number|소수]], $k$는 자연수이고, $g \in G$이며 $|\operatorname{cl}(g)| = p^k$이다.

1. (중심 밖의 원소) $g \notin Z(G)$이다. 특히 $g \ne e$이고 $G \ne \{e\}$이다.
2. (값이 $0$이 아닌 기약 지표) $\chi \ne u_G$이고 $p \nmid d_\chi$이며 $\chi(g) \ne 0$인 $\chi \in \operatorname{Irr}(G)$가 있다.
3. (스칼라로 작용하는 표현의 핵) $\chi$가 (2)의 기약 지표이고 $(V, \rho)$가 $\chi_V = \chi$인 $G$의 표현이라 하자. 그러면
   - (i) $\rho(g) = \varepsilon\, i_V$인 $\varepsilon \in \mu_{\operatorname{ord}(g)}$가 있다.
   - (ii) $\operatorname{Ker} \rho$는 $G$의 정규부분군이고 $\operatorname{Ker} \rho \ne \{e\}$, $\operatorname{Ker} \rho \ne G$이다.
4. (단순군이 아니다) $G$는 단순군이 아니다.
:::

:::english
Let $G$ be a finite group, $p$ a prime, $k \ge 1$, and $g \in G$ whose conjugacy class has $p^k$ elements.

1. (Outside the center) $g \notin Z(G)$; in particular $g \ne e$ and $G \ne \{e\}$.
2. (A nonvanishing irreducible character) There is $\chi \in \operatorname{Irr}(G)$ with $\chi \ne u_G$, $p \nmid d_\chi$ and $\chi(g) \ne 0$.
3. (Kernel of a representation where $g$ is a scalar) If $\chi$ is as in (2) and $(V, \rho)$ is a representation with $\chi_V = \chi$, then
   - (i) $\rho(g) = \varepsilon\, \mathrm{id}_V$ for some $\varepsilon \in \mu_{\operatorname{ord}(g)}$;
   - (ii) $\ker \rho$ is a normal subgroup of $G$ with $\ker \rho \ne \{e\}$ and $\ker \rho \ne G$.
4. (Not simple) $G$ is not a simple group.
:::

## 직관

열 직교 관계를 $g$와 $e$의 두 열에 쓰면 $\sum_{\chi} d_\chi\,\chi(g) = 0$입니다. 자명한 지표의 항은 $1$입니다. 차원이 $p$로 나누어떨어지는 지표의 항들은 모아서 $p$로 나누면 대수적 정수가 됩니다. 그래서 남은 항, 곧 자명하지 않고 차원이 $p$로 나누어떨어지지 않는 지표의 항이 모두 $0$이라면, $1$을 $p$ 곱하기 대수적 정수로 쓸 수 있게 되어 $-1/p$가 대수적 정수라는 모순이 나옵니다. 따라서 그런 지표 가운데 $g$에서 $0$이 아닌 것이 있습니다.

그 지표의 차원 $d_\chi$는 $p$로 나누어떨어지지 않으므로 켤레류의 크기 $p^k$와 서로소입니다. [[character-on-a-class-coprime-to-dimension|차원과 서로소인 켤레류에서의 지표]]에 의해 값이 $0$이 아니면 $g$는 스칼라배로 작용합니다. 스칼라배는 모든 것과 교환되므로 $g$와 $x$의 교환자는 표현의 핵에 들어갑니다. $g$가 중심에 있지 않으니 $e$가 아닌 교환자가 있고, 핵은 $\{e\}$가 아닙니다. 표현이 자명하지 않으니 핵은 $G$도 아닙니다.

$k \ge 1$이 쓰이는 곳은 두 군데입니다. $g$가 중심 밖에 있다는 것(켤레류의 원소가 둘 이상)과, $p \mid p^k$라서 "$p \nmid d_\chi$이면 서로소"라는 것입니다. $k = 0$이면 $g$는 중심의 원소이고, 아벨군처럼 단순군일 수 있는 군에서도 이런 원소는 늘 있습니다.

## 증명

:::idea
열 직교 관계 $\sum_\chi d_\chi\,\chi(g) = 0$을 자명한 지표, $p \mid d_\chi$인 지표, 나머지로 나누고, 나머지가 모두 $0$이면 $\iota(-1)/\iota(p)$가 대수적 정수가 되는 모순을 냅니다. 찾은 지표에 앞 항목을 쓰고, 교환자로 핵이 $\{e\}$가 아님을 봅니다.
:::

:::hint
$p \mid d_\chi$인 $\chi$마다 $d_\chi = p\,c_\chi$로 쓰고 $\beta = \sum \iota(c_\chi)\,\chi(g)$로 두면, 가정 아래에서 $1 + \iota(p)\,\beta = 0$이 됩니다.
:::

:::proof
**(1).** $p \ge 2$이고 $k \ge 1$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $|\operatorname{cl}(g)| = p^k \ge p \ge 2$이다. [[class-equation|류 방정식]]의 (4)의 (ii)에 의해 $|\operatorname{cl}(g)| = [G : C_G(g)]$이고 이 수가 $1$인 것은 정확히 $g \in Z(G)$일 때이다. 이 수는 $2$ 이상이므로 $g \notin Z(G)$이다. $e$는 모든 원소와 교환되므로 $e \in Z(G)$이고, 따라서 $g \ne e$이며 $G$에는 $e$가 아닌 원소 $g$가 있다.

**(2).** $\mathcal{D} = \{\chi \in \operatorname{Irr}(G) : p \mid d_\chi\}$, $\mathcal{N} = \{\chi \in \operatorname{Irr}(G) : \chi \ne u_G,\ p \nmid d_\chi\}$로 두자. [[irreducible-characters|기약 지표 전체]]의 (3)에 의해 $\operatorname{Irr}(G)$는 유한집합이고 그 (1)에 의해 $u_G \in \operatorname{Irr}(G)$이다. $u_G(e) = 1 = \iota(1)$이므로 $d_{u_G} = 1$이고 $p \nmid 1$이므로 $u_G \notin \mathcal{D}$이다. 따라서 $\operatorname{Irr}(G)$는 서로소인 세 집합 $\{u_G\}$, $\mathcal{D}$, $\mathcal{N}$의 합집합이다.

$e \in \operatorname{cl}(g)$이면 $e = xgx^{-1}$인 $x$가 있어 $g = x^{-1}ex = e$가 되어 (1)에 어긋나므로 $e \notin \operatorname{cl}(g)$이다. [[column-orthogonality|지표표의 열 직교 관계]]의 (1)을 $g$와 $h = e$에 쓰면
$$
\sum_{\chi \in \operatorname{Irr}(G)} \chi(g)\,\overline{\chi(e)} = 0
$$
이다. $\chi(e) = \iota(d_\chi)$이고 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\iota(d_\chi)} = \iota(d_\chi)$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (i)을 두 번, (1)의 (iii)을 한 번 쓰고 $u_G(g) = 1$을 넣으면
$$
\begin{aligned}
0 &= 1 + \sum_{\chi \in \mathcal{D}} \iota(d_\chi)\,\chi(g) \\
&\quad + \sum_{\chi \in \mathcal{N}} \iota(d_\chi)\,\chi(g)
\end{aligned}
$$
이다.

귀류법으로 모든 $\chi \in \mathcal{N}$에서 $\chi(g) = 0$이라 하자. 그러면 같은 합의 항목의 (4)의 (iii)에 의해 마지막 합은 $0$이다. $\chi \in \mathcal{D}$이면 $d_\chi = p\,c_\chi$인 자연수 $c_\chi$가 있고, $\iota$가 환 준동형이므로 $\iota(d_\chi)\,\chi(g) = \iota(p)\bigl(\iota(c_\chi)\,\chi(g)\bigr)$이다. 같은 합의 항목의 (6)의 (i)에 의해
$$
\beta = \sum_{\chi \in \mathcal{D}} \iota(c_\chi)\,\chi(g)
$$
로 두면 $1 + \iota(p)\,\beta = 0$이다. 각 항 $\iota(c_\chi)\,\chi(g)$는 [[algebraic-integer|대수적 정수]]의 (5)의 (i), [[character-values-are-algebraic-integers|지표의 값은 대수적 정수]]의 (1), [[algebraic-integers-form-a-ring|대수적 정수는 환을 이룬다]]의 (1)에 의해 대수적 정수이고, 대수적 정수 전체는 그 항목의 (2)에 의해 $\mathbb{C}$의 부분환, 곧 덧셈군의 부분군이므로 합의 항목의 (5)의 (ii)에 의해 $\beta$는 대수적 정수이다. 그런데 $\iota(p) \ne 0$이므로
$$
\beta = \iota(p)^{-1}\,\iota(-1) = \frac{\iota(-1)}{\iota(p)}
$$
이고, [[rational-algebraic-integers|유리수인 대수적 정수]]의 (2)에 의해 이 수가 대수적 정수이면 $p \mid -1$이다. $-1$의 양의 약수는 $1$뿐이고 $p \ge 2$이므로 이것은 거짓이다. 이 모순으로 $\chi(g) \ne 0$인 $\chi \in \mathcal{N}$이 있다.

**(3)의 (i).** $\chi$를 (2)의 것, $(V, \rho)$를 $\chi_V = \chi$인 표현이라 하자. 기약 지표 전체의 (2)에 의해 $(V, \rho)$는 기약 표현이고 그 (4)에 의해 $\dim_{\mathbb{C}} V = d_\chi$이다. $p \nmid d_\chi$이므로 소수의 거듭제곱과 그 약수의 (4)에 의해 $\gcd(p^k, d_\chi) = 1$, 곧 $\gcd(|\operatorname{cl}(g)|, \dim_{\mathbb{C}} V) = 1$이다. $\chi_V(g) \ne 0$이므로 [[character-on-a-class-coprime-to-dimension|차원과 서로소인 켤레류에서의 지표]]의 (1)에 의해 $\rho(g) = \varepsilon\, i_V$인 $\varepsilon \in \mu_{\operatorname{ord}(g)}$가 있다.

**(3)의 (ii).** $\rho$는 군 준동형이므로 [[normal-subgroup|정규부분군]]의 (4)에 의해 $\operatorname{Ker} \rho$는 $G$의 정규부분군이다.

*$\operatorname{Ker} \rho \ne G$이다.* $\operatorname{Ker} \rho = G$이면 모든 $x \in G$에서 $\rho(x) = i_V$이므로 $(V, \rho)$는 [[representation-examples|표현의 예]]의 (1)의 자명한 표현이다. 기약 표현이므로 [[irreducible-representation|기약 표현]]의 (5)에 의해 $\dim_{\mathbb{C}} V = 1$이고, [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)에 의해 $\chi_V$는 모든 값이 $1$인 함수, 곧 $u_G$이다. 이것은 $\chi \ne u_G$에 어긋난다.

*$\operatorname{Ker} \rho \ne \{e\}$이다.* (1)에 의해 $g \notin Z(G)$이므로 중심의 정의에 의해 $gx \ne xg$인 $x \in G$가 있다. 그러면 $gxg^{-1}x^{-1} \ne e$이다($gxg^{-1}x^{-1} = e$이면 오른쪽에 $xg$를 곱해 $gx = xg$가 된다). 차원과 서로소인 켤레류에서의 지표의 (2)의 (ii)에 의해 $gxg^{-1}x^{-1} \in \operatorname{Ker} \rho$이다.

**(4).** (1)에 의해 $G \ne \{e\}$이고, (3)의 $\operatorname{Ker} \rho$는 $\{e\}$도 $G$도 아닌 $G$의 정규부분군이다. [[simple-group|단순군]]의 (1)에 의해 $G$는 단순군이 아니다.
:::

## 예시와 반례

:::example[$S_3$의 호환]
[[character-table-of-s3|S₃의 지표표]]의 (1)에 의해 $S_3$에서 호환 $(1\ 2)$의 켤레류는 원소가 $3 = 3^1$개입니다. (2)의 지표는 지표표에서 $\chi \ne u_{S_3}$, $3 \nmid d_\chi$, $\chi((1\ 2)) \ne 0$인 것, 곧 $d = 1$이고 값이 $-1$인 $\operatorname{sgn}$입니다. 이 $1$차원 표현의 핵은 [[alternating-group|교대군]]의 (1)에 의해 $A_3$이고, $A_3$은 $\{i\}$도 $S_3$도 아닌 정규부분군입니다.
:::

:::example[$S_3$의 $3$-순환치환]
같은 지표표에서 $(1\ 2\ 3)$의 켤레류는 원소가 $2 = 2^1$개입니다. (2)의 조건을 만족하는 지표는 $\chi \ne u_{S_3}$, $2 \nmid d_\chi$, $\chi((1\ 2\ 3)) \ne 0$인 것인데, $d_\chi = 2$인 지표는 빠지고 $\operatorname{sgn}$이 남습니다. $\operatorname{sgn}((1\ 2\ 3)) = 1 \ne 0$이므로 여기서도 핵 $A_3$을 얻습니다.
:::

:::counterexample[$k = 0$이면 결론이 거짓일 수 있다]
$k \ge 1$을 빼고 $k = 0$을 허락하면 결론은 거짓입니다. 원소의 개수가 소수 $p$인 군은 [[simple-group|단순군]]의 (2)에 의해 단순군인데, 그 항등원 $e$의 켤레류 $\{e\}$는 원소가 $1 = p^0$개입니다. 이 정리가 말하는 것은 원소가 둘 이상인 켤레류의 크기가 소수의 거듭제곱일 때뿐입니다.
:::

## 확인 질문

:::check[(2)에서 $\chi \ne u_G$를 요구하는 까닭은 무엇인가?]
$u_G$는 늘 $u_G(g) = 1 \ne 0$이고 $d_{u_G} = 1$이 $p$로 나누어떨어지지 않으므로, 이 조건을 빼면 (2)는 아무것도 말하지 않습니다. 또 $u_G$를 지표로 갖는 표현의 핵은 $G$ 전체라서 정규부분군 $\{e\}$, $G$가 아닌 것을 주지 못합니다. 증명에서 $u_G$의 항이 $1$로 따로 떨어져 나오는 것이 모순의 근원입니다.
:::

:::check[아벨군에서는 이 정리의 가정이 성립하는가?]
아닙니다. 아벨군에서는 모든 원소가 중심에 있으므로 [[class-equation|류 방정식]]의 (4)의 (ii)에 의해 모든 켤레류의 원소가 $1$개입니다. $1 = p^k$인 자연수 $k$는 없으므로 가정이 성립하는 원소가 없습니다.
:::
