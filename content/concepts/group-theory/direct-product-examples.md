---
title: 직곱의 예
title_en: Examples of Direct Products
aliases: [원소가 8개인 아벨군, ℤ₁₂와 ℤ₂ × ℤ₆, D₄는 내부 직곱이 아니다, examples of direct products]
kind: proposition
field: group-theory
msc: ["20K01", "20A05"]
level: undergrad
summary: ℤ₁₂는 ℤ₄ × ℤ₃과 동형이고 ℤ₂ × ℤ₆은 순환군이 아니어서 ℤ₁₂와 동형이 아니다. 원소가 8개인 아벨군 ℤ₈, ℤ₄ × ℤ₂, ℤ₂ × ℤ₂ × ℤ₂는 가장 큰 원소의 위수가 8, 4, 2로 서로 동형이 아니다. 이면체군 D₄와 D₃은 두 진부분군의 내부 직곱이 아니지만, D₆은 D₃ × ℤ₂와 동형이다.
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, least-common-multiple, group, subgroup, subgroup-criteria, congruence-modulo-n, number-groups, integers-modulo-n, power-in-a-group, order-of-an-element, order-divides-group-order, cyclic-subgroup, order-of-cyclic-subgroup, group-isomorphism, normal-subgroup, product-formula-for-subgroups, external-direct-product, direct-product-of-cyclic-groups, internal-direct-product, finite-direct-product, dihedral-group, subgroups-of-dihedral-group, recognizing-dihedral-group, classification-of-cyclic-groups, laws-of-exponents, even-and-odd]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.2절 Direct Products, Example 9.15 (p.118), Example 9.25, 9.26 (p.120); 9.4 Exercises, 연습문제 11, 15, 17, 19 (p.122); 13.1절 Example 13.5 (p.159–160); 3.5 Exercises, 연습문제 17 (p.41); 9.2절 Example 9.16, Theorem 9.21, Corollary 9.23 (p.119–120); 13.3 Reading Questions, 4 (p.165); 13.4 Exercises, 연습문제 1 (p.165)"
    checked: original
    note: "(3)은 출처 연습문제 9.4.17(p.122, D₄ 는 두 진부분군의 내부 직곱일 수 없음을 증명하라)이고, (4)는 출처 Example 9.26(p.120, S₃ 은 두 진부분군의 내부 직곱이 아니다)을 S₃ 과 동형인 D₃ 에서 말한 것이다. (5)는 출처 Example 9.25(p.120, D₆ 은 {id, r³} 와 {id, r², r⁴, s, r²s, r⁴s} 의 내부 직곱이고 K ≅ S₃ 이라 D₆ ≅ Z₂ × S₃ — 'It can easily be shown' 이라고만 적는다)와 연습문제 9.4.19(p.122, S₃ × Z₂ 와 D₆ 이 동형임을 보여라)이고, 출처와 같은 두 부분군을 쓴다. 이 항목은 K ≅ D₃ 을 이면체군의 판정으로 보이고, S₃ ≅ D₃ 은 그 판정 항목의 (5)에 있다. 출처 Example 9.26 은 원소가 3 개인 부분군과 2 개인 부분군의 원소가 교환되지 않는다는 것으로 보이고, 이 항목은 두 부분군이 모두 정규부분군이어야 한다는 판정(내부 직곱 (4))과 정규부분군의 목록으로 보인다. (2)의 세 군은 출처 연습문제 9.4.11(p.122, 서로 동형이 아닌 위수 8 인 군 다섯을 찾아라 — 힌트 p.325 는 아벨군 셋과 아벨군이 아닌 군 둘)과 3.5.17(p.41, 원소가 8 개인 서로 다른 군 셋)이 찾게 하는 군에 든다. (1)은 출처 Example 13.5(p.159–160)처럼 같은 원소 수의 아벨군을 직곱의 꼴로 늘어놓는 것과 같은 갈래이고, 출처 Example 9.15(p.118, ℤ₂ × ℤ₂ 와 ℤ₄)와 같은 발상으로 순환성으로 가른다. (1)의 ℤ₁₂ ≅ ℤ₄ × ℤ₃ 은 출처 Corollary 9.23(p.119–120)의 m = 12 = 2² · 3 인 경우이다. (1)과 (2)의 군들은 출처 연습문제 13.4.1(p.165, 위수 40 이하의 아벨군을 동형인 것끼리 모두 찾아라)이 찾게 하는 군에 들고, (2)의 세 군은 13.3절 읽기 문제 4(p.165, 위수 72 인 아벨군의 위수 8 인 부분군으로 가능한 것)의 답이기도 하다. 예시 '$\\mathbb{Z}_4 \\times \\mathbb{Z}_2$의 원소의 위수'의 군은 출처 연습문제 9.4.15(p.122, ℤ₄ × ℤ₂ 의 원소를 모두 적어라)와 같은 대상이다. 반례 '$D_4$의 $\\{e, r^2, s, r^2 s\\}$와 $\\{e, rs\\}$'의 군 D₄ 는 출처 연습문제 9.4.17 의 군과 같은 대상이다. 확인 질문 '$\\mathbb{Z}_3 \\times \\mathbb{Z}_6$은 $\\mathbb{Z}_{18}$과 동형인가?'는 출처 Theorem 9.21(p.119)을 m = 3, n = 6 에 쓰는 물음이다. 확인 질문 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_2 \\times \\mathbb{Z}_2$에서 원소가 $2$개인 부분군은 몇 개인가?'의 군은 출처 Example 9.16(p.119)의 ℤ₂ⁿ 에서 n = 3 인 군이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(D₆ 의 내부 직곱 경로와 원소 위수 비교 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$(\mathbb{Z}_n, +)$($n$은 자연수)는 [[number-groups|수로 이루어진 군]]의 군이고, $G \times H$는 [[external-direct-product|두 군의 직곱]], $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ 같은 셋 이상의 직곱은 [[finite-direct-product|여러 군의 직곱]]의 것이며, 모두 덧셈 표기로 쓴다. 내부 직곱은 [[internal-direct-product|내부 직곱]], $D_n$과 $r$, $s$, 항등원 $e$는 [[dihedral-group|이면체군]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. 진부분군($H \ne G$인 부분군 $H$)은 [[subgroup|부분군]]의 (4)의 것이다.

1. (원소가 $12$개인 두 아벨군) $\mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3$이다. $\mathbb{Z}_2 \times \mathbb{Z}_6$은 순환군이 아니고 $\mathbb{Z}_{12}$와 동형이 아니며, $\mathbb{Z}_2 \times \mathbb{Z}_6 \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_3$이다.
2. (원소가 $8$개인 아벨군 셋) $\mathbb{Z}_8$, $\mathbb{Z}_4 \times \mathbb{Z}_2$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$는 원소가 $8$개인 아벨군이다. 각 군에서 원소의 위수 가운데 가장 큰 것은 차례로 $8$, $4$, $2$이다. 곧 첫째 군에는 위수가 $8$인 원소가 있고, 둘째 군의 모든 원소의 위수는 $4$ 이하이며 위수가 $4$인 원소가 있고, 셋째 군의 모든 원소의 위수는 $2$ 이하이다. 이 세 군은 서로 동형이 아니다.
3. ($D_4$) $D_4$는 두 진부분군의 내부 직곱이 아니다.
4. ($D_3$) $D_3$은 두 진부분군의 내부 직곱이 아니다.
5. ($D_6$) $D_6$에서 $Z = \{e, r^3\}$와 $K = \langle r^2 \rangle \cup \langle r^2 \rangle s$는 정규부분군이고, $D_6$은 $Z$와 $K$의 내부 직곱이다. 또 $Z \cong (\mathbb{Z}_2, +)$, $K \cong D_3$이고, 따라서 $D_6 \cong D_3 \times \mathbb{Z}_2$이다.
:::

:::english
$(\mathbb{Z}_n, +)$ ($n$ a natural number) is the group from the entry on groups of numbers, $G \times H$ is the direct product of two groups, direct products of three or more groups such as $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ are as in the entry on direct products of finitely many groups, and all of them are written additively. Internal direct products, $D_n$ with $r$, $s$ and identity $e$, isomorphism and $\cong$ are as in the corresponding entries. Proper subgroups (subgroups $H$ with $H \ne G$) are as in the entry on subgroups.

1. (Two abelian groups with $12$ elements) $\mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3$. $\mathbb{Z}_2 \times \mathbb{Z}_6$ is not cyclic and not isomorphic to $\mathbb{Z}_{12}$, and $\mathbb{Z}_2 \times \mathbb{Z}_6 \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_3$.
2. (Three abelian groups with $8$ elements) $\mathbb{Z}_8$, $\mathbb{Z}_4 \times \mathbb{Z}_2$ and $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ are abelian groups with $8$ elements. In these groups the largest order of an element is $8$, $4$ and $2$, respectively; that is, the first group has an element of order $8$, every element of the second group has order at most $4$ and some element has order $4$, and every element of the third group has order at most $2$. These three groups are pairwise non-isomorphic.
3. ($D_4$) $D_4$ is not the internal direct product of two proper subgroups.
4. ($D_3$) $D_3$ is not the internal direct product of two proper subgroups.
5. ($D_6$) In $D_6$, $Z = \{e, r^3\}$ and $K = \langle r^2 \rangle \cup \langle r^2 \rangle s$ are normal subgroups, and $D_6$ is the internal direct product of $Z$ and $K$. Moreover $Z \cong (\mathbb{Z}_2, +)$ and $K \cong D_3$, and hence $D_6 \cong D_3 \times \mathbb{Z}_2$.
:::

## 직관

직곱은 작은 군들을 이어 붙여 큰 군을 만드는 방법이므로, 같은 원소 수를 갖는 아벨군도 어떻게 이어 붙였느냐에 따라 여럿 생깁니다. 원소가 $12$개인 아벨군으로 $\mathbb{Z}_{12}$와 $\mathbb{Z}_2 \times \mathbb{Z}_6$이 있고, 원소가 $8$개인 것으로 $\mathbb{Z}_8$, $\mathbb{Z}_4 \times \mathbb{Z}_2$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$가 있습니다. 이들이 서로 다르다는 것은 "원소의 위수가 얼마까지 올라가는가"를 보면 드러납니다. 동형사상은 원소의 위수를 바꾸지 않기 때문입니다.

비유로, 바퀴를 여러 개 맞물리지 않게 나란히 단 장치를 생각할 수 있습니다. 눈금이 $8$개인 바퀴 하나는 한 칸씩 돌려 $8$번 만에 처음으로 돌아오지만, 눈금이 $4$개와 $2$개인 바퀴를 따로 달면 어떻게 돌려도 $4$번이면 둘 다 처음 자리에 돌아옵니다. 바퀴의 상태의 수는 둘 다 $8$가지인데 "가장 오래 걸리는 되돌림"이 다릅니다.

이면체군은 내부 직곱으로 나뉘기도 하고 나뉘지 않기도 합니다. 내부 직곱의 두 부분군은 정규부분군이어야 하는데, $D_4$와 $D_3$에서는 진부분군인 정규부분군 가운데 원소 수의 곱이 군의 원소 수가 되는 짝이 없거나, 있어도 항등원이 아닌 원소를 공유합니다. 반면 $D_6$에서는 $180°$ 회전에 해당하는 $r^3$이 모든 원소와 교환되어 원소 둘인 정규부분군을 이루고, 그것이 정삼각형의 대칭군 $D_3$과 같은 모양의 부분군과 짝을 이룹니다.

## 증명

:::idea
(1)과 (2)는 순환군의 직곱의 판정과 직곱의 원소의 위수로 계산한다. 동형사상은 원소의 위수를 보존하므로 가장 큰 위수가 다르면 동형이 아니다. (3)과 (4)는 내부 직곱의 두 부분군이 정규부분군이어야 한다는 것과 이면체군의 정규부분군 목록으로 가능한 짝을 모두 없앤다.
:::

:::hint
동형사상 $\varphi$와 정수 $n$에 대하여 $a^n = e$인 것은 정확히 $\varphi(a)^n = e'$일 때입니다([[group-isomorphism|군의 동형]]의 (3)의 (v)).
:::

:::hint
(3)에서 내부 직곱이면 두 부분군의 원소 수의 곱이 $8$입니다. $D_4$의 진부분군인 정규부분군의 원소 수는 무엇일까요?
:::

:::proof
아래에서 "순환의 ($k$)"는 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 ($k$), "직곱의 ($k$)"는 [[external-direct-product|두 군의 직곱]]의 ($k$), "여러 직곱의 ($k$)"는 [[finite-direct-product|여러 군의 직곱]]의 ($k$), "내부의 ($k$)"는 [[internal-direct-product|내부 직곱]]의 ($k$), "동형의 ($k$)"는 [[group-isomorphism|군의 동형]]의 ($k$)이다. 작은 자연수의 최대공약수는 양의 약수를 나열해 구한다([[prime-number|소수]]의 진술에 의해 양의 약수는 그 수 이하이다): $\gcd(4, 3) = 1$, $\gcd(2, 6) = 2$, $\gcd(2, 3) = 1$, $\gcd(4, 2) = 2$.

먼저 다음 (가)를 보인다. *$\varphi : G \to G'$이 동형사상이고 $a \in G$의 위수가 유한하면 $\varphi(a)$의 위수도 유한하고 $\operatorname{ord}(\varphi(a)) = \operatorname{ord}(a)$이다.* 동형의 (3)의 (v)에 의해 자연수 $n$에서 $a^n = e$인 것은 정확히 $\varphi(a)^n = e'$일 때이므로, 두 원소의 "$n$제곱이 항등원인 자연수 $n$"의 집합이 같고 [[order-of-an-element|원소의 위수]]의 정의에 의해 가장 작은 원소도 같다.

**(1)** $\gcd(4, 3) = 1$이므로 순환의 (3)에 의해 $\mathbb{Z}_4 \times \mathbb{Z}_3 \cong \mathbb{Z}_{12}$이고, 동형의 (2)의 대칭에 의해 $\mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3$이다. $\gcd(2, 6) = 2 \ne 1$이므로 순환의 (3)에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_6$은 순환군이 아니다. $\mathbb{Z}_{12}$는 [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 순환군이므로 동형의 (3)의 (ii)에 의해 둘은 동형이 아니다.

$\gcd(2, 3) = 1$이므로 순환의 (3)에 의해 $\mathbb{Z}_6 \cong \mathbb{Z}_2 \times \mathbb{Z}_3$이다. 직곱의 (6)을 항등함수 $\mathbb{Z}_2 \to \mathbb{Z}_2$(동형의 (2))와 이 동형사상에 쓰면 $\mathbb{Z}_2 \times \mathbb{Z}_6 \cong \mathbb{Z}_2 \times (\mathbb{Z}_2 \times \mathbb{Z}_3)$이다. 여러 직곱의 (2)와 동형의 (2)의 대칭에 의해 $\mathbb{Z}_2$는 길이 $1$인 열 $\mathbb{Z}_2$의 직곱과, $\mathbb{Z}_2 \times \mathbb{Z}_3$은 길이 $2$인 열 $\mathbb{Z}_2, \mathbb{Z}_3$의 직곱과 동형이고, 직곱의 (6)에 의해 $\mathbb{Z}_2 \times (\mathbb{Z}_2 \times \mathbb{Z}_3)$은 이 두 직곱의 직곱과 동형이다. 여러 직곱의 (4)에 의해 그것은 두 열을 이어 붙인 열 $\mathbb{Z}_2, \mathbb{Z}_2, \mathbb{Z}_3$의 직곱 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_3$과 동형이다. 동형의 (2)의 추이에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_6 \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_3$이다.

**(2)** *아벨군과 원소의 개수.* [[number-groups|수로 이루어진 군]]의 (4)에 의해 $\mathbb{Z}_8$은 원소가 $8$개인 아벨군이다. 직곱의 (7)과 (3)에 의해 $\mathbb{Z}_4 \times \mathbb{Z}_2$는 원소가 $4 \cdot 2 = 8$개인 아벨군이고, 여러 직곱의 (1)과 (5)에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$는 원소가 $2 \cdot 2 \cdot 2 = 8$개인 아벨군이다.

*가장 큰 위수.* 원소의 위수의 (7)에 의해 $\mathbb{Z}_8$에서 $\operatorname{ord}([1]) = 8$이고, [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (1)과 소수의 진술에 의해 $\mathbb{Z}_8$의 모든 원소의 위수는 $8$ 이하이다. $\mathbb{Z}_4 \times \mathbb{Z}_2$에서는 최소공배수의 (4)의 (v)에 의해 $\operatorname{lcm}(4, 2) = 4$이므로 순환의 (2)에 의해 모든 원소 $x$에서 $4 \cdot x = 0$이고, 원소의 위수의 (2)에 의해 $\operatorname{ord}(x) \mid 4$, 곧 소수의 진술에 의해 $\operatorname{ord}(x) \le 4$이다. 원소의 위수의 (7)과 (1)에 의해 $[1] \in \mathbb{Z}_4$의 위수는 $4$, $[0] \in \mathbb{Z}_2$의 위수는 $1$이므로 직곱의 (2)에 의해 $([1], [0])$의 위수는 $\operatorname{lcm}(4, 1) = 4$이다(최소공배수의 (4)의 (v)). $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$의 원소 $g$는 여러 직곱의 (1)에 의해 모든 성분에서 $(2 \cdot g)(i) = 2 \cdot g(i) = [0]$이므로($\mathbb{Z}_2$는 원소가 $2$개이므로 [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (2)) $2 \cdot g$는 항등원이고, 위와 같이 $\operatorname{ord}(g) \le 2$이다. 첫 성분이 $[1]$이고 나머지가 $[0]$인 원소는 항등원이 아니므로(원소의 위수의 (1)) 위수가 $2$이다.

*동형이 아니다.* (가)에 의해 동형인 두 군은 같은 위수의 원소를 가진다. $\mathbb{Z}_8$에는 위수가 $8$인 원소가 있지만 다른 두 군의 원소의 위수는 $4$ 이하이고, $\mathbb{Z}_4 \times \mathbb{Z}_2$에는 위수가 $4$인 원소가 있지만 셋째 군의 원소의 위수는 $2$ 이하이다([[well-ordering-principle|정렬 원리]]의 (L1)). 따라서 세 군은 서로 동형이 아니다.

**(3)** $D_4$가 두 진부분군 $H$, $K$의 내부 직곱이라고 가정하자. 내부의 (4)에 의해 $H$와 $K$는 $D_4$의 정규부분군이다. 내부의 (2)에 의해 $D_4 \cong H \times K$이고, [[dihedral-group|이면체군]]의 (4)에 의해 $|D_4| = 8$이므로 동형의 (3)의 (iii)과 직곱의 (3)에 의해 $|H| \cdot |K| = 8$이다. [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (6)에 의해 $D_4$의 정규부분군 가운데 $D_4$가 아닌 것은 $\{e\}$, $\{e, r^2\}$과 원소가 $4$개인 세 부분군이고, 원소의 개수는 $1$, $2$, $4$ 가운데 하나이다. 이 가운데 두 수의 곱이 $8$인 것은 $2 \cdot 4$와 $4 \cdot 2$뿐이다($1 \cdot x \le 4$, $2 \cdot 2 = 4$, $4 \cdot 4 = 16$). 따라서 $H$, $K$ 가운데 하나는 $\{e, r^2\}$이고 다른 하나는 원소가 $4$개인 부분군인데, 같은 (6)에 의해 원소가 $4$개인 부분군은 모두 $r^2$을 품는다. 이면체군의 (3)에 의해 $r^2 = r^0 = e$인 것은 $2 \equiv 0 \pmod 4$일 때뿐이므로 $r^2 \ne e$이고, $r^2 \in H \cap K$가 내부 직곱의 조건 (ii)와 어긋난다.

**(4)** $D_3$이 두 진부분군 $H$, $K$의 내부 직곱이라고 가정하면 (3)과 같이 둘 다 정규부분군이고 $|H| \cdot |K| = |D_3| = 6$이다. 이면체군의 부분군의 (4)에 의해 $3$이 홀수이므로 $D_3$의 정규부분군은 $\langle r^m \rangle$($m \mid 3$, 곧 $m = 1, 3$)과 $D_3$뿐이고, 같은 항목의 (2)에 의해 $\langle r \rangle$은 원소가 $3$개, $\langle r^3 \rangle = \{e\}$는 원소가 $1$개이다. 진부분군인 정규부분군의 원소 수는 $1$이거나 $3$이고, $1 \cdot 1$, $1 \cdot 3$, $3 \cdot 1$, $3 \cdot 3$ 가운데 $6$인 것은 없다. 따라서 가정과 어긋난다.

**(5)** 이면체군의 부분군의 (2)를 $n = 6$에 쓰면 $\langle r^3 \rangle = \{r^0, r^3\} = Z$(여기서 $n' = 2$)이고 $\langle r^2 \rangle = \{r^0, r^2, r^4\}$(여기서 $n' = 3$)이다. 같은 항목의 (3)에 $m = 2$, $k = 0$을 넣으면 $K$는 원소가 $2 \cdot 3 = 6$개인 부분군이고, $\langle r^2 \rangle s = \{r^{2j} s : j \in \mathbb{Z}\}$이다. 같은 항목의 (4)에 의해 $\langle r^3 \rangle$은 정규부분군이고, $6$이 짝수이므로 $\langle r^2 \rangle \cup \langle r^2 \rangle s$도 정규부분군이다.

*교집합.* 이면체군의 (3)에 의해 회전 $r^3$은 반사가 아니고, $r^3 = r^{2j}$이려면 $3 \equiv 2j \pmod 6$, 곧 $3 - 2j = 6c$인 정수 $c$가 있어야 하는데 왼쪽은 홀수, 오른쪽은 짝수이므로([[even-and-odd|짝수와 홀수]]) 그럴 수 없다. 따라서 $r^3 \notin K$이고, $Z \cap K = \{e\}$이다. $|Z| \cdot |K| = 2 \cdot 6 = 12 = |D_6|$(이면체군의 (4))이므로 내부의 (5)에 의해 $D_6$은 $Z$와 $K$의 내부 직곱이고, 내부의 (2)에 의해 $D_6 \cong Z \times K$이다.

*$Z \cong \mathbb{Z}_2$.* 이면체군의 (5)에 의해 $\gcd(3, 6) = 3$, $6 = 3 \cdot 2$에서 $\operatorname{ord}(r^3) = 2$이고, $Z = \langle r^3 \rangle$이므로 [[classification-of-cyclic-groups|순환군의 분류]]의 (3)에 의해 $Z \cong (\mathbb{Z}_2, +)$이다.

*$K \cong D_3$.* $K$를 군으로 보고 [[recognizing-dihedral-group|이면체군의 판정]]의 (4)를 $n = 3$, $a = r^2$, $b = s$에 쓴다. 이면체군의 (5)에 의해 $\gcd(2, 6) = 2$, $6 = 2 \cdot 3$에서 $D_6$에서 $\operatorname{ord}(r^2) = 3$이고, 원소의 위수의 (9)에 의해 $K$에서도 같다. $s$는 반사이므로 회전의 집합 $\langle r^2 \rangle$에 들지 않는다(이면체군의 (3)). 이면체군의 (5)에 의해 $s^2 = e$이고, $sr^2 = r^{-2}s$이므로 $sr^2s^{-1} = r^{-2} = (r^2)^{-1}$이다([[laws-of-exponents|지수법칙]]의 (3)). $|K| = 6 = 2 \cdot 3$이므로 판정의 (4)에 의해 $K \cong D_3$이다.

*결론.* 직곱의 (6)에 의해 $Z \times K \cong \mathbb{Z}_2 \times D_3$이고, 같은 (6)의 맞바꾸기로 $\mathbb{Z}_2 \times D_3 \cong D_3 \times \mathbb{Z}_2$이다. 동형의 (2)의 추이에 의해 $D_6 \cong D_3 \times \mathbb{Z}_2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_4 \times \mathbb{Z}_2$의 원소의 위수]
여덟 원소의 위수를 모두 적으면 [[external-direct-product|두 군의 직곱]]의 (2)에 의해 다음과 같습니다. $([0], [0])$은 $1$, $([2], [0])$, $([0], [1])$, $([2], [1])$은 $2$, $([1], [0])$, $([3], [0])$, $([1], [1])$, $([3], [1])$은 $4$입니다. 예를 들어 $([2], [1])$은 성분의 위수가 $2$, $2$이므로 $\operatorname{lcm}(2, 2) = 2$이고, $([3], [1])$은 $4$, $2$이므로 $4$입니다. 위수가 $2$인 원소가 셋이라는 점에서도 $\mathbb{Z}_8$과 다릅니다. $\mathbb{Z}_8$에서 $2 \cdot [k] = [2k] = [0]$인 것은 $8 \mid 2k$, 곧 $4 \mid k$일 때이므로 위수가 $2$인 원소는 $[4]$ 하나뿐입니다. 또 위수가 $2$인 원소가 일곱인 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$와도 다릅니다.
:::

:::counterexample[$D_4$의 $\{e, r^2, s, r^2 s\}$와 $\{e, rs\}$]
$H = \{e, r^2, s, r^2 s\}$, $K = \{e, rs\}$라 합시다. [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (6)에 의해 둘 다 부분군이고 $rs \notin H$이므로 $H \cap K = \{e\}$이며, $|H| \cdot |K| = 8 = |D_4|$입니다. [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (3)에 의해 $|HK| = 8$이므로 $HK = D_4$입니다. 그러나 $D_4$는 $H$와 $K$의 내부 직곱이 아닙니다. [[dihedral-group|이면체군]]의 (3)에 의해 $s(rs) = (r^0 s)(r^1 s) = r^{-1}$이고 $(rs)s = (r^1 s)(r^0 s) = r^1$인데, $r^{-1} = r$은 $-1 \equiv 1 \pmod 4$일 때뿐이라 성립하지 않습니다. 곧 $s \in H$와 $rs \in K$가 교환되지 않습니다. 같은 항목 (6)의 정규부분군 목록에 $K$가 없다는 것과 맞고([[internal-direct-product|내부 직곱]]의 (4)), [[internal-direct-product|내부 직곱]]의 (5)에서 정규부분군이라는 가정을 뺄 수 없음을 보여 줍니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_3 \times \mathbb{Z}_6$은 $\mathbb{Z}_{18}$과 동형인가?]
아닙니다. $3$의 양의 약수 $1, 3$은 모두 $6$을 나누므로 $\gcd(3, 6) = 3 \ne 1$이고, [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $\mathbb{Z}_3 \times \mathbb{Z}_6$은 $\mathbb{Z}_{18}$과 동형이 아닙니다.
:::

:::check[$\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$에서 원소가 $2$개인 부분군은 몇 개인가?]
$7$개입니다. 원소가 $2$개인 부분군은 항등원과 다른 원소 하나 $x$로 이루어지고, $\{0, x\}$는 (2)에 의해 $x + x = 0$이라 덧셈에 닫혀 있으므로 [[subgroup-criteria|부분군 판정법]]의 (4)에 의해 부분군입니다. 항등원이 아닌 원소는 $8 - 1 = 7$개이고 서로 다른 $x$는 서로 다른 부분군을 주므로 $7$개입니다.
:::
