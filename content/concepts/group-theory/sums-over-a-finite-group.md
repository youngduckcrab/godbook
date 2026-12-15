---
title: 유한군 위의 합의 바꿔 쓰기
title_en: Rewriting Sums over a Finite Group
aliases: [유한군 위의 합, 군 위의 합의 치환, 합의 첨자 바꾸기 (군), 잉여류로 나누어 더하기, 켤레류로 나누어 더하기, sums over a finite group, reindexing sums over a group]
kind: theorem
field: group-theory
msc: ["20D99", "20K99"]
level: undergrad
summary: 유한군 G 위에서 아벨군 값 함수의 합은 첨자 g 를 hgk 나 hg⁻¹k 로 바꾸어도, 켤레 hgh⁻¹ 로 바꾸어도 변하지 않고, 부분군의 왼쪽 잉여류나 켤레류로 나누어 조각마다 더한 뒤 더해도 같다. 켤레 아래에서 변하지 않는 함수는 켤레류마다 류의 원소 수와 값의 곱으로 더할 수 있다.
requires: [finite-set, image-of-finite-set, number-groups, integers-modulo-n, symmetric-group, cycle-permutation, subset-of-finite-set, injective-surjective-bijective, function-composition, composition-preserves-injectivity-and-surjectivity, group, group-basic-properties, subgroup, left-coset, conjugacy-class, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "3장 Maschke's Theorem, 'Proof of the Maschke's Theorem', p.19; 8장 Matrix Elements 첫 문단, p.41, Theorem 8.1 의 증명, p.42; 9장 Character Theory, Proposition 9.6, p.43–44; 12장 Examples, Proposition 12.1 의 (5), p.55, 12.2절 Character Table of Some Groups, Exercise 12.14, p.61"
    checked: original
    note: "출처의 Maschke 정리(Theorem 3.3)의 증명(p.19)은 π′ = (1/|G|) Σ_{t∈G} ρ(t)⁻¹πρ(t) 가 G-불변임을 보이며 Σ_{t∈G} ρ(tg)⁻¹πρ(tg) 를 Σ_{t∈G} ρ(t)⁻¹πρ(t) 로 바꾸어 쓴다. 이 바꿔 쓰기는 t 에 tg 를 대응시키는 함수가 G 의 전단사라는 것에 기대고, 출처는 그 까닭을 적지 않는다. 이 항목의 (1)이 그 등식이다. Theorem 8.1 의 증명(p.42)도 T⁰ = (1/|G|) Σ_{t∈G} ρ(t)T(ρ′(t))⁻¹ 이 G-선형이라고 같은 방법으로 쓴다. 출처 8장 첫 문단(p.41)이 C[G] 위의 (f₁, f₂) = (1/|G|) Σ_{t∈G} f₁(t)f₂(t⁻¹) 을 대칭이라고 하는 것은 t 를 t⁻¹ 로 바꾸는 (2)를 쓰는 것이다. Proposition 9.6 의 (3)(p.44)은 지표가 켤레 아래에서 변하지 않는다는 것이고, Proposition 12.1 의 (5)(p.55)는 Σ_{t∈G} χ_i(t) conj χ_j(t) 를 켤레류의 대표 g_l 과 류의 원소 수 r_l 로 Σ_{g_l} r_l χ_i(g_l) conj χ_j(g_l) 로 고쳐 쓴다. 이 항목의 (5)는 대표를 고르지 않고 류마다의 합 Σ_{g∈C} f(g) 로 진술하고, 류의 어느 원소 a 에서나 그 합이 |C|·f(a) 라고 진술한다. 예시 '대칭군 S₃ 위에서 고정점의 개수 더하기' 의 f 는 Exercise 12.14 의 (2)(p.61)가 말하는 {1, 2, 3} 위 순열 표현의 지표와 같은 함수이고, 켤레류마다 묶어 3 + 3·1 + 2·0 으로 더하는 것은 Proposition 12.1 의 (5)의 Σ_{g_l} r_l(⋯) 꼴이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절 Maschke's Theorem, Theorem 3.1 의 증명, p.33; 3.5절 Orthogonality of characters, Theorem 3.8 의 증명, p.37; 3.8절 Character tables, examples, p.40"
    checked: original
    note: "출처 Theorem 3.1 의 증명(p.33)은 Σ_{g∈G} ρ(g)Pρ(g⁻¹h) 를 ℓ = h⁻¹g 로 바꾸어 Σ_{ℓ∈G} ρ(hℓ)Pρ(ℓ⁻¹) 로 쓴다. g 를 hℓ 로 바꾸는 이 바꿔 쓰기가 (1)의 꼴이다. Theorem 3.8 의 증명(p.37)은 P = (1/|G|) Σ_{g∈G} g 가 X 를 X^G 위로 보내는 G-불변 사영이라고 쓴다. hP = P 라는 것은 g 를 hg 로 바꾸는 (1)을 쓰는 것이고, 출처는 그 바꿔 쓰기를 적지 않는다. 3.8절(p.40)의 S₃ 지표표는 켤레류 Id, (12), (123) 의 원소 수를 1, 3, 2 로 적는다. 예시 '대칭군 S₃ 위에서 고정점의 개수 더하기' 가 켤레류마다 묶는 크기와 같다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 순열 사상 L_σ 를 (7)로 진술에 올렸다"
added: 2026-12-15
---

:::statement
$G$는 유한집합인 [[group|군]]이고 $e$는 그 항등원이다. $A$는 덧셈 표기로 쓰는 아벨군이고, $f : G \to A$는 함수이다. 합 $\sum_{g \in G}$와 그 성질의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 왼쪽 잉여류 $gH$와 그 전체의 집합 $G/H$는 [[left-coset|왼쪽 잉여류]]의 것이고, 켤레류 $\operatorname{cl}(a)$와 중심화 부분군 $C_G(a)$, 기호 $[G : H]$는 [[conjugacy-class|켤레류]]의 것이다.

다음이 성립한다.

1. (왼쪽과 오른쪽에서 곱하기) $h, k \in G$이면
   $$
   \sum_{g \in G} f(hgk) = \sum_{g \in G} f(g)
   $$
   이다. 특히 $\sum_{g \in G} f(hg) = \sum_{g \in G} f(gh) = \sum_{g \in G} f(g)$이다.
2. (역원) $h, k \in G$이면 $\sum_{g \in G} f(hg^{-1}k) = \sum_{g \in G} f(g)$이다. 특히 $\sum_{g \in G} f(g^{-1}) = \sum_{g \in G} f(g)$이다.
3. (켤레) $h \in G$이면 $\sum_{g \in G} f(hgh^{-1}) = \sum_{g \in G} f(g)$이다.
4. (왼쪽 잉여류로 나누기) $H$가 $G$의 [[subgroup|부분군]]이면 $G/H$는 유한집합이고
   $$
   \sum_{g \in G} f(g) = \sum_{C \in G/H} \sum_{g \in C} f(g)
   $$
   이다. 오른쪽은 $C$에서의 값이 $\sum_{g \in C} f(g)$인 함수 $G/H \to A$의 합이다.
5. (켤레류로 나누기) 켤레류 전체의 집합 $\mathcal{K} = \{\operatorname{cl}(a) : a \in G\}$는 유한집합이고
   $$
   \sum_{g \in G} f(g) = \sum_{C \in \mathcal{K}} \sum_{g \in C} f(g)
   $$
   이다. 또 $C \in \mathcal{K}$이고 $f$가 $C$ 위에서 상수이면, 곧 모든 $b, b' \in C$에서 $f(b) = f(b')$이면, 모든 $a \in C$에서 $\sum_{g \in C} f(g) = |C| \cdot f(a)$이고 $|C| = [G : C_G(a)]$이다.
6. (켤레 아래에서 변하지 않는 함수) 모든 $g, h \in G$에서 $f(hgh^{-1}) = f(g)$이면, $f$는 모든 켤레류 위에서 상수이다. 따라서 (5)의 기호로 $C \in \mathcal{K}$에서의 값이 $|C| \cdot f(a)$($a$는 $C$의 아무 원소)인 함수 $\mathcal{K} \to A$가 정해지고
   $$
   \sum_{g \in G} f(g) = \sum_{C \in \mathcal{K}} |C| \cdot f(a_C)
   $$
   이다. 오른쪽은 그 함수의 합을 줄여 쓴 것이고, $a_C$는 $C$의 원소이면 무엇이어도 된다는 표시이다.
:::

:::english
$G$ is a group that is a finite set, with identity $e$. $A$ is an abelian group written additively, and $f : G \to A$ is a function. The sum $\sum_{g \in G}$ and the numbering of its properties are those of the entry on sums over a finite set with values in an abelian group. Left cosets $gH$ and the set $G/H$ of all of them are as in the entry on left cosets, and conjugacy classes $\operatorname{cl}(a)$, centralizers $C_G(a)$, and the symbol $[G : H]$ are as in the entry on conjugacy classes.

The following hold.

1. (Multiplying on the left and right) If $h, k \in G$, then
   $$
   \sum_{g \in G} f(hgk) = \sum_{g \in G} f(g).
   $$
   In particular $\sum_{g \in G} f(hg) = \sum_{g \in G} f(gh) = \sum_{g \in G} f(g)$.
2. (Inverses) If $h, k \in G$, then $\sum_{g \in G} f(hg^{-1}k) = \sum_{g \in G} f(g)$. In particular $\sum_{g \in G} f(g^{-1}) = \sum_{g \in G} f(g)$.
3. (Conjugation) If $h \in G$, then $\sum_{g \in G} f(hgh^{-1}) = \sum_{g \in G} f(g)$.
4. (Splitting into left cosets) If $H$ is a subgroup of $G$, then $G/H$ is a finite set and
   $$
   \sum_{g \in G} f(g) = \sum_{C \in G/H} \sum_{g \in C} f(g),
   $$
   where the right side is the sum of the function $G/H \to A$ whose value at $C$ is $\sum_{g \in C} f(g)$.
5. (Splitting into conjugacy classes) The set $\mathcal{K} = \{\operatorname{cl}(a) : a \in G\}$ of all conjugacy classes is finite and
   $$
   \sum_{g \in G} f(g) = \sum_{C \in \mathcal{K}} \sum_{g \in C} f(g).
   $$
   Moreover, if $C \in \mathcal{K}$ and $f$ is constant on $C$, that is, $f(b) = f(b')$ for all $b, b' \in C$, then $\sum_{g \in C} f(g) = |C| \cdot f(a)$ for every $a \in C$, and $|C| = [G : C_G(a)]$.
6. (Functions invariant under conjugation) If $f(hgh^{-1}) = f(g)$ for all $g, h \in G$, then $f$ is constant on every conjugacy class. Hence, in the notation of (5), there is a function $\mathcal{K} \to A$ whose value at $C \in \mathcal{K}$ is $|C| \cdot f(a)$ for any element $a$ of $C$, and
   $$
   \sum_{g \in G} f(g) = \sum_{C \in \mathcal{K}} |C| \cdot f(a_C),
   $$
   where the right side abbreviates the sum of that function and $a_C$ indicates that any element of $C$ may be used.
:::

## 증명

:::idea
첨자를 바꾸는 (1)–(3)은 모두 "$g$에 $hgk$를 대응시키는 함수가 $G$에서 $G$로의 전단사"라는 것으로 끝납니다. 아벨군 값의 합은 전단사로 옮겨도 변하지 않기 때문입니다. 조각으로 나누는 (4), (5)는 각 원소에 그 원소가 속한 잉여류나 켤레류를 대응시키는 함수로 $G$를 나누고, 나누어 더하기를 쓰면 됩니다. 이때 대표를 하나씩 고를 필요가 없습니다. 함수 자체가 조각을 정해 주기 때문입니다.
:::

:::hint
(1): 왼쪽 곱 $L_h$와 오른쪽 곱 $R_k$는 전단사이고, $g$에서의 값이 $hgk$인 함수는 그 둘의 합성입니다.
:::

:::hint
(4): $g$에서의 값이 $gH$인 함수 $p : G \to G/H$에 대해 $\{g \in G : p(g) = C\}$가 바로 $C$라는 것을 왼쪽 잉여류의 (3)으로 보입니다.
:::

:::proof
**1의 증명.** [[group-basic-properties|군의 기본 성질]]의 (10)에 의해 왼쪽 곱 $L_h$와 오른쪽 곱 $R_k$는 $G$에서 $G$로의 전단사이고, [[composition-preserves-injectivity-and-surjectivity|합성의 단사·전사]]의 3에 의해 $\varphi = L_h \circ R_k$도 전단사이다. $g \in G$에서 $\varphi(g) = h(gk) = hgk$이다(결합법칙). 아벨군 값의 합의 (3)을 $Y = X = G$와 이 $\varphi$에 쓰면 $\sum_{g \in G} f(hgk) = \sum_{g \in G} f(g)$이다. $k = e$로 두면 $\sum f(hg) = \sum f(g)$이고, $h = e$, $k$ 대신 $h$로 두면 $\sum f(gh) = \sum f(g)$이다.

**2의 증명.** $g$에서의 값이 $g^{-1}$인 함수 $\iota : G \to G$는 전단사이다. 군의 기본 성질의 (5)에 의해 $\iota(\iota(g)) = g$이므로, $\iota(g) = \iota(g')$이면 $g = \iota(\iota(g)) = \iota(\iota(g')) = g'$이고, 모든 $g$에서 $g = \iota(g^{-1})$이다. 함수 $f_1 : G \to A$를 $f_1(x) = f(hxk)$로 두면 (1)에 의해 $\sum_{g \in G} f_1(g) = \sum_{g \in G} f(g)$이고, 아벨군 값의 합의 (3)을 $\iota$에 쓰면 $\sum_{g \in G} f_1(\iota(g)) = \sum_{g \in G} f_1(g)$이다. $f_1(\iota(g)) = f(hg^{-1}k)$이므로 등식이 나온다. $h = k = e$로 두면 특수한 경우이다.

**3의 증명.** (1)에서 $k = h^{-1}$로 둔다.

**4의 증명.** $g$에서의 값이 $gH$인 함수 $p : G \to G/H$는 $G/H$의 정의에 의해 전사이므로, [[image-of-finite-set]]의 4에 의해 $G/H$는 유한집합이다. $C \in G/H$이면 $C = aH$인 $a \in G$가 있고, $g \in G$에 대해 [[left-coset|왼쪽 잉여류]]의 (3)의 (i)과 (iii)의 동치(그 $a$, $b$를 각각 $a$, $g$로 둔다)에 의해 $p(g) = C$, 곧 $aH = gH$인 것은 정확히 $g \in aH = C$일 때이다. 그래서 $\{g \in G : p(g) = C\} = C$이다. 아벨군 값의 합의 (8)을 $X = G$, $J = G/H$, 이 $p$에 쓰면 등식이 나온다.

**5의 증명.** $g$에서의 값이 $\operatorname{cl}(g)$인 함수 $p : G \to \mathcal{K}$는 $\mathcal{K}$의 정의에 의해 전사이므로, image-of-finite-set 의 4에 의해 $\mathcal{K}$는 유한집합이다. $C \in \mathcal{K}$이면 $C = \operatorname{cl}(a)$인 $a \in G$가 있고, [[conjugacy-class|켤레류]]의 (1)에 의해 $g \in G$에서 $p(g) = C$, 곧 $\operatorname{cl}(g) = \operatorname{cl}(a)$인 것은 정확히 $g \in \operatorname{cl}(a) = C$일 때이다. 그래서 $\{g \in G : p(g) = C\} = C$이고, 아벨군 값의 합의 (8)에 의해 첫 등식이 나온다.

$C \in \mathcal{K}$이고 $f$가 $C$ 위에서 상수이며 $a \in C$라 하자. 모든 $g \in C$에서 $f(g) = f(a)$이고, $C$는 $G$의 부분집합이므로 유한집합이다([[subset-of-finite-set]]의 1). 아벨군 값의 합의 (4)의 (iii)에 의해 $\sum_{g \in C} f(g) = |C| \cdot f(a)$이다. $C = \operatorname{cl}(a')$인 $a' \in G$가 있고 $a \in \operatorname{cl}(a')$이므로 켤레류의 (1)에 의해 $C = \operatorname{cl}(a)$이며, 켤레류의 (2)에 의해 $|C| = [G : C_G(a)]$이다.

**6의 증명.** $C \in \mathcal{K}$이고 $b, b' \in C$라 하자. 켤레류의 (1)에 의해 $C = \operatorname{cl}(b)$이므로 $b' = hbh^{-1}$인 $h \in G$가 있고, 가정에 의해 $f(b') = f(hbh^{-1}) = f(b)$이다. 그래서 $f$는 $C$ 위에서 상수이다. (5)에 의해 $C$에서의 값이 $\sum_{g \in C} f(g)$인 함수 $\mathcal{K} \to A$의 값은 $C$의 모든 원소 $a$에서 $|C| \cdot f(a)$와 같다. 그래서 "$C$에서의 값이 $|C| \cdot f(a)$($a \in C$)"라는 말은 원소 $a$를 무엇으로 쓰든 같은 함수, 곧 $C$에서의 값이 $\sum_{g \in C} f(g)$인 함수를 정하고, (5)의 첫 등식이 마지막 등식이다. $\blacksquare$
:::

## 직관

학급 전원의 점수를 더할 때, 출석부의 번호를 한 칸씩 밀어 "1번 자리에 2번 학생, 2번 자리에 3번 학생, …, 마지막 자리에 1번 학생"으로 적어도 총점은 같습니다. 모든 학생이 정확히 한 번씩 적히기 때문입니다. (1)의 $g$에 $hg$를 대응시키는 함수가 이런 다시 적기입니다. 군에서는 $h$를 곱하는 것이 모든 원소를 빠짐없이, 겹치지 않게 다시 늘어놓으므로 합이 변하지 않습니다.

(4)와 (5)는 학급을 분단으로 나누어 분단별 소계를 내는 것입니다. 원소마다 "어느 분단인가"가 정해져 있으면(잉여류나 켤레류) 분단의 대표를 따로 뽑을 필요가 없습니다. 같은 분단의 모든 학생이 같은 점수를 받았다면 분단의 소계는 "인원 × 점수"이고, 이것이 (5)의 둘째 문장과 (6)입니다. 켤레 아래에서 변하지 않는 함수를 더할 때 류마다 한 번씩만 계산하면 되는 까닭이 이것입니다.

## 예시와 반례

:::example[대칭군 S₃ 위에서 고정점의 개수 더하기]
$G = S_{\{1, 2, 3\}}$이고 $f(\sigma)$가 $\sigma(i) = i$인 $i \in \{1, 2, 3\}$의 개수(정수)라 합시다. 항등치환은 고정점이 $3$개, 길이 $2$인 순환치환 셋은 각각 $1$개, 길이 $3$인 순환치환 둘은 $0$개이므로 $\sum_{\sigma \in G} f(\sigma) = 3 + 3 \cdot 1 + 2 \cdot 0 = 6$입니다. $\tau\sigma\tau^{-1}(\tau(i)) = \tau(\sigma(i))$이므로 켤레 치환 $\tau\sigma\tau^{-1}$이 $\tau(i)$를 고정하는 것은 정확히 $\sigma$가 $i$를 고정할 때이고, $\tau$가 전단사이므로 $f(\tau\sigma\tau^{-1}) = f(\sigma)$입니다. 켤레류는 원소가 $1$, $3$, $2$개인 셋이고(켤레류의 (6)), (6)에 의해 합은 $1 \cdot 3 + 3 \cdot 1 + 2 \cdot 0 = 6$으로 같습니다. 합 $6$을 $|G| = 6$으로 나눈 $1$은 고정점 개수의 평균입니다.
:::

:::example[ℤ₄ 위에서 첨자를 옮긴 합]
$G$를 덧셈군 $(\mathbb{Z}_4, +)$, $A = \mathbb{Z}$이고 $f([0]) = 5$, $f([1]) = -1$, $f([2]) = 2$, $f([3]) = 0$이라 합시다. 합은 $6$입니다. 덧셈 표기에서 (1)의 $f(hg)$는 $f(h + g)$이고, $h = [1]$이면 $f([1] + g)$는 $g = [0], [1], [2], [3]$에서 $-1, 2, 0, 5$이므로 합은 역시 $6$입니다. (2)의 $f(-g)$는 $5, 0, 2, -1$이고 합은 $6$입니다.
:::

:::counterexample[전단사가 아닌 함수로 첨자를 바꾼 합]
(1)의 증명에서 $g$에 $hgk$를 대응시키는 함수가 전단사라는 것이 쓰입니다. 같은 $G = (\mathbb{Z}_4, +)$와 $f$에서 첨자를 $g$의 두 배 $g + g$로 바꾸면, $g + g$는 $g = [0], [1], [2], [3]$에서 $[0], [2], [0], [2]$이므로 $\sum_{g \in G} f(g + g) = 5 + 2 + 5 + 2 = 14$이고, $\sum_{g \in G} f(g) = 6$과 다릅니다. $g$에 $g + g$를 대응시키는 함수는 군 준동형이지만 전단사가 아니어서 $[0]$과 $[2]$를 두 번씩 세고 $[1]$과 $[3]$을 빠뜨립니다. 다만 $f$가 상수함수이면 두 합은 같으므로, 전단사가 아닐 때 말할 수 있는 것은 "같다고 보장되지 않는다"까지입니다.
:::

## 확인 질문

:::check[(6)의 가정이 없는 $f$에 대해 $\sum_{g \in G} f(g) = \sum_{C \in \mathcal{K}} |C| \cdot f(a_C)$라 쓸 수 있는가?]
쓸 수 없습니다. 켤레류 위에서 상수가 아니면 $|C| \cdot f(a)$가 $a$에 따라 달라져 함수가 정해지지 않습니다. 예를 들어 $S_{\{1, 2, 3\}}$에서 $f$가 길이 $2$인 순환치환 하나에서만 $1$이고 나머지에서 $0$이면 합은 $1$이지만, 그 류의 다른 원소를 쓰면 $3 \cdot 0 = 0$이 됩니다. 이런 $f$에는 (5)의 첫 등식만 씁니다.
:::

:::check[$G$가 원소가 하나인 군 $\{e\}$이면 (1)–(6)은 각각 무엇을 말하는가?]
합은 모두 $f(e)$이고(아벨군 값의 합의 (1)의 (iii)), $hgk$, $hg^{-1}k$, $hgh^{-1}$은 모두 $e$이므로 (1)–(3)은 $f(e) = f(e)$입니다. 부분군은 $\{e\}$ 하나이고 $G/H$와 $\mathcal{K}$는 원소가 $\{e\}$ 하나인 집합이므로, (4)–(6)도 $f(e) = 1 \cdot f(e)$입니다.
:::
