---
title: 단체 호몰로지
title_en: Simplicial Homology
aliases: [호몰로지 가군, 호몰로지 군, 호몰로지류, 호몰로그, p번째 호몰로지, 단체 호몰로지 가군, simplicial homology, homology module, homology group, homology class, homologous chains]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 와 정수 p 에 대하여, p-순환 전체를 p-경계 전체로 나눈 몫가군 H_p(K; R) = Z_p(K; R)/B_p(K; R) 를 p번째 호몰로지 가군으로 정의하고, 순환 z 의 호몰로지류 z + B_p(K; R) 와 두 사슬이 호몰로그하다는 말을 둔다. 두 순환이 같은 류를 주는 조건, 호몰로지가 영가군인 조건, 경계가 영뿐이면 순환 전체와 동형이라는 것, 0번째 호몰로지는 0-사슬을 0-경계로 나눈 것이라는 것을 진술한다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, abstract-simplicial-complex, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, field, chain-group, boundary-map, cycles-and-boundaries]
sources:
  - ref: mishra-simplicial-homology
    loc: "Homology Groups 절, Definition 'Homology Group', 그 뒤의 Theorem(H_p(K) 는 잘 정의된 아벨군), 5HomologyGroups.tex:1272–1281, 1312–1330; Computation of Homology Group of Simplicial Complex 절, Definition 'Homologous Chains', Remark, Example 'Non-zero Homologous 1-Chains', 5HomologyGroups.tex:1788–1796, 1810–1820"
    checked: original
    note: "출처 Definition 'Homology Group' 은 H_p(K) = Z_p(K)/B_p(K) 로 정의하고 원소를 z + B_p(K) 꼴로 적는다. 바로 뒤의 Theorem 은 B_p ⊆ Z_p 에서 몫이 아벨군이라는 것을 보인다. 이 항목은 계수를 가환환 R 로 두고 몫가군으로 정의하며, 원소 z + B_p(K; R) 를 호몰로지류라 부른다. Definition 'Homologous Chains' 는 두 p-사슬의 차가 경계일 때 호몰로그하다고 정의하고, Remark 은 c = ∂_{p+1}(d) 이면 c 가 0 과 호몰로그하다고 적고, 그때 d 를 '(p + 1)-simplex' 라 부른다(d 는 (p + 1)-사슬이다). 이 항목의 '호몰로그' 정의가 이에 해당한다. Example 'Non-zero Homologous 1-Chains' 는 꽉 찬 삼각형에서 [a_1, a_2] + [a_0, a_1] 과 [a_0, a_2] 가 호몰로그하다는 것을 보이고, 이 항목의 '꽉 찬 삼각형에서 호몰로그한 두 1-사슬' 과 같은 계산이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.13, Example 4.1.5 뒤 문단, p.57; Theorem 4.1.9 뒤 문단, p.58"
    checked: original
    note: "출처 Definition 4.1.13 은 몫군 H_p(K) = Z_p(K)/B_p(K) 를 p번째 호몰로지 군이라 한다. 뒤 문단은 두 사슬 c_1, c_2 가 어떤 사슬 d 로 c_1 − c_2 = ∂d 일 때 homologous 라 하고, 호몰로그한 사슬이 호몰로지 군의 같은 원소를 나타낸다고 적는다. 이 항목의 (2)가 이 문장을 순환에 대해 진술한 것이다. Theorem 4.1.9 뒤 문단은 변의 경로의 1-사슬의 경계가 w − v 이므로 두 꼭짓점이 호몰로그하다고 적고, 이 항목의 예시 '변의 두 끝점은 같은 류를 준다' 는 그 경로의 길이가 1 인 경우이다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:47–51, 72–73"
    checked: original
    note: "출처는 몫 H_k(Δ; R) = Z_k(Δ; R)/B_k(Δ; R) 를 R 계수 k번째 homology module 이라 부르고(47–51), H_k(Δ; ℤ) 를 H_k(Δ) 로 줄여 쓴다고 적는다(72–73). 이 항목의 이름 '호몰로지 가군' 과 기호 H_p(K; R), H_p(K) 가 이에 해당한다."
  - ref: robins-algebraic-topology
    loc: "Simplicial homology groups 소절, arxiv_version.tex:415–420"
    checked: original
    note: "출처는 H_k = Z_k/B_k 를 k번째 호몰로지 군이라 하고, 두 k-순환의 차가 B_k 에 들 때 같은 동치류에 든다고 하며 그런 순환을 homologous 라 부르고, 그 류를 [z] 로 쓴다. 이 항목은 류를 몫가군의 잉여류 z + B_p(K; R) 로 쓰고 새 괄호 기호를 두지 않는다. 바로 앞(415)에서 꽉 찬 삼각형의 0-경계를 c − b, c − a 로 적는 것은 이 항목의 예시 '변의 두 끝점은 같은 류를 준다' 와 같은 발상이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. H_0 의 동형 증명과 경계 행렬의 진술 대조"
updated: 2026-12-17
---

:::statement
단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-가군, 영가군은 그 항목의 것, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 부분가군은 [[submodule|부분가군]]의 것이다. 몫가군 $M/N$, 잉여류 $x + N$, 표준 준동형 $\pi_N$은 [[quotient-module|몫가군]]의 것이다. 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$, $B_p(K; R)$, $p$-순환, $p$-경계는 [[cycles-and-boundaries|순환과 경계]]의 것이다.

**호몰로지.** $K$가 단체 복합체이고 $p$가 정수라 하자. [[cycles-and-boundaries|순환과 경계]]의 (1)에 의해 $B_p(K; R)$는 $R$-가군 $Z_p(K; R)$의 부분가군이므로 몫가군
$$
H_p(K; R) = Z_p(K; R) / B_p(K; R)
$$
가 있다. 이것을 $K$의 ($R$ 계수) **$p$번째 호몰로지 가군**($p$-th homology module)이라 한다. $R = \mathbb{Z}$이면 $H_p(K; \mathbb{Z})$를 $H_p(K)$로 줄여 쓰고 **$p$번째 호몰로지 군**이라고도 한다. $z$가 $p$-순환이면 $H_p(K; R)$의 원소 $z + B_p(K; R)$를 $z$의 **호몰로지류**(homology class)라 한다.

**호몰로그.** 두 $p$-사슬 $c, c' \in C_p(K; R)$에 대하여 $c - c' \in B_p(K; R)$일 때 $c$와 $c'$이 **호몰로그하다**(homologous)고 한다. $c$가 $0$과 호몰로그한 것은 정확히 $c$가 $p$-경계일 때이다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고 $p$는 정수이며, $B = B_p(K; R)$로 줄여 쓴다.

1. (가군) $H_p(K; R)$는 $R$-가군이고, $\pi_B : Z_p(K; R) \to H_p(K; R)$는 전사인 $R$-준동형이며 $\operatorname{Ker} \pi_B = B$이다. 따라서 $H_p(K; R)$의 모든 원소는 어떤 $p$-순환의 호몰로지류이다. $p$-순환 $z$, $z'$과 $r \in R$에 대하여 $(z + B) + (z' + B) = (z + z') + B$이고 $r(z + B) = rz + B$이며, $H_p(K; R)$의 영원은 $0 + B = B$이다.
2. (같은 류) $p$-순환 $z$, $z'$에 대하여 다음은 서로 동치이다.
   - (i) $z + B = z' + B$이다.
   - (ii) $z$와 $z'$이 호몰로그하다.
   - (iii) $z - z' = \partial_{p+1}(d)$인 $d \in C_{p+1}(K; R)$가 있다.

   특히 $z$의 호몰로지류가 $H_p(K; R)$의 영원인 것은 정확히 $z$가 $p$-경계일 때이다.
3. (영가군이 되는 조건) $H_p(K; R)$가 영가군인 것은 정확히 $Z_p(K; R) = B_p(K; R)$일 때, 곧 모든 $p$-순환이 $p$-경계일 때이다. 특히 $K^{(p)} = \emptyset$이면, 예컨대 $p < 0$이면, $H_p(K; R)$는 영가군이다.
4. (경계가 영뿐일 때) $B_p(K; R) = \{0\}$이면 $\pi_B : Z_p(K; R) \to H_p(K; R)$는 동형사상이고, 따라서 $H_p(K; R) \cong Z_p(K; R)$이다. 특히 $K^{(p+1)} = \emptyset$이면 그렇다.
5. (차원 $0$ 이하) $p \le 0$이면 $Z_p(K; R)$는 $R$-가군으로서 $C_p(K; R)$와 같고, $H_p(K; R)$는 몫가군 $C_p(K; R)/B_p(K; R)$이다. 특히 $H_0(K; R) = C_0(K; R)/B_0(K; R)$이고, 그 모든 원소는 어떤 $0$-사슬 $c$의 류 $c + B_0(K; R)$이다.
6. (체 계수) $R$가 [[field|체]] $F$이면 $H_p(K; F)$는 $F$ 위의 벡터공간이다.
:::

:::english
Simplicial complexes and $K^{(p)}$ are as in the entry on simplicial complexes. $R$ is a commutative ring with unity in the sense of the entry on modules; $R$-modules and the zero module are as there, $R$-homomorphisms, isomorphisms and $\cong$ as in the entry on module homomorphisms and isomorphisms, and submodules as in the entry on submodules. Quotient modules $M/N$, cosets $x + N$ and the canonical homomorphism $\pi_N$ are as in the entry on quotient modules. Chain groups $C_p(K; R)$ are as in the entry on chain groups, boundary maps $\partial_p$ as in the entry on boundary maps, and $Z_p(K; R)$, $B_p(K; R)$, $p$-cycles and $p$-boundaries as in the entry on cycles and boundaries.

**Homology.** Let $K$ be a simplicial complex and $p$ an integer. By (1) of the entry on cycles and boundaries, $B_p(K; R)$ is a submodule of the $R$-module $Z_p(K; R)$, so there is the quotient module
$$
H_p(K; R) = Z_p(K; R) / B_p(K; R).
$$
It is called the **$p$-th homology module** of $K$ (with coefficients in $R$). If $R = \mathbb{Z}$ we abbreviate $H_p(K; \mathbb{Z})$ to $H_p(K)$ and also call it the **$p$-th homology group**. If $z$ is a $p$-cycle, the element $z + B_p(K; R)$ of $H_p(K; R)$ is called the **homology class** of $z$.

**Homologous chains.** Two $p$-chains $c, c' \in C_p(K; R)$ are called **homologous** if $c - c' \in B_p(K; R)$. A chain $c$ is homologous to $0$ exactly when $c$ is a $p$-boundary.

The following hold, where $K$ is a simplicial complex, $p$ is an integer, and we abbreviate $B = B_p(K; R)$.

1. (Module) $H_p(K; R)$ is an $R$-module, and $\pi_B : Z_p(K; R) \to H_p(K; R)$ is a surjective $R$-homomorphism with $\operatorname{Ker} \pi_B = B$. Hence every element of $H_p(K; R)$ is the homology class of some $p$-cycle. For $p$-cycles $z$, $z'$ and $r \in R$ we have $(z + B) + (z' + B) = (z + z') + B$ and $r(z + B) = rz + B$, and the zero of $H_p(K; R)$ is $0 + B = B$.
2. (Equal classes) For $p$-cycles $z$, $z'$ the following are equivalent.
   - (i) $z + B = z' + B$.
   - (ii) $z$ and $z'$ are homologous.
   - (iii) There is $d \in C_{p+1}(K; R)$ with $z - z' = \partial_{p+1}(d)$.

   In particular the homology class of $z$ is the zero of $H_p(K; R)$ exactly when $z$ is a $p$-boundary.
3. (When it is the zero module) $H_p(K; R)$ is the zero module exactly when $Z_p(K; R) = B_p(K; R)$, that is, when every $p$-cycle is a $p$-boundary. In particular, if $K^{(p)} = \emptyset$, for example if $p < 0$, then $H_p(K; R)$ is the zero module.
4. (When the boundaries are zero) If $B_p(K; R) = \{0\}$, then $\pi_B : Z_p(K; R) \to H_p(K; R)$ is an isomorphism, so $H_p(K; R) \cong Z_p(K; R)$. This holds in particular if $K^{(p+1)} = \emptyset$.
5. (Dimension at most $0$) If $p \le 0$, then $Z_p(K; R)$ is the same $R$-module as $C_p(K; R)$, and $H_p(K; R)$ is the quotient module $C_p(K; R)/B_p(K; R)$. In particular $H_0(K; R) = C_0(K; R)/B_0(K; R)$, and each of its elements is the class $c + B_0(K; R)$ of some $0$-chain $c$.
6. (Field coefficients) If $R$ is a field $F$, then $H_p(K; F)$ is a vector space over $F$.
:::

## 직관

$p$-순환은 닫힌 모양이고, $p$-경계는 그 가운데 $(p+1)$-사슬로 메워지는 것입니다. 호몰로지 $H_p(K; R)$는 순환을 모아 두고 경계를 $0$으로 보는 몫입니다. 두 순환의 차가 경계이면 같은 원소가 되므로, 호몰로지의 원소는 "메워지지 않는 닫힌 모양"을 메워지는 차이만큼 무시하고 센 것입니다.

$0$차에서는 모든 $0$-사슬이 순환이고, 변 $\{a, b\}$의 경계 $e_{\{b\}} - e_{\{a\}}$가 $0$-경계이므로, 변으로 이어진 두 꼭짓점은 같은 호몰로지류를 줍니다. 그래서 $H_0$은 변을 따라 이어진 꼭짓점들을 하나로 보는 몫입니다. $p$-단체가 없는 차원, 예컨대 $p < 0$에서는 사슬이 영 사슬뿐이므로 호몰로지도 영가군입니다. $p$-단체는 있지만 $(p+1)$-단체가 없으면 경계가 영뿐이어서 호몰로지는 순환 전체와 같은 모양입니다.

이 항목은 호몰로지류를 잉여류 $z + B_p(K; R)$로 씁니다. 꼭짓점 열의 방향 기호 $[w_0, \dots, w_p]$와 섞이지 않도록 류에 대괄호 기호를 따로 두지 않습니다.

## 증명

:::idea
모두 [[quotient-module|몫가군]]의 진술을 $M = Z_p(K; R)$, $N = B_p(K; R)$에 쓴 것이다. 사슬이 순환인지, 경계가 영인지는 [[cycles-and-boundaries|순환과 경계]]의 진술에서 읽는다.
:::

:::proof
$M = Z_p(K; R)$를 [[submodule|부분가군]]의 (2)로 본 $R$-가군이라 하면 [[cycles-and-boundaries|순환과 경계]]의 (1)에 의해 $B$는 $M$의 부분가군이다. 부분가군의 (2)에 의해 $M$의 덧셈과 스칼라배, 영원은 $C_p(K; R)$에서 계산한 것과 같다.

**(1)의 증명.** [[quotient-module|몫가군]]의 (1)에 의해 $H_p(K; R) = M/B$는 $R$-가군이고, 같은 항목의 (3)에 의해 $\pi_B$는 전사인 $R$-준동형이며 $\operatorname{Ker} \pi_B = B$이다. 몫가군의 원소는 정의에 의해 $z + B$($z \in M$) 꼴이다. 두 연산의 식은 몫군의 덧셈과 몫가군의 스칼라배의 정의이고, 영원에 대한 문장은 몫가군의 (2)이다.

**(2)의 증명.** 몫가군의 (2)에 의해 (i)은 $z - z' \in B$와 같고, 이것이 호몰로그의 정의 (ii)이다. [[cycles-and-boundaries|순환과 경계]]의 (2)의 (i)에 의해 $z - z' \in B$인 것은 정확히 (iii)일 때이다. 마지막 문장은 $z' = 0$으로 둔 것이고, 몫가군의 (2)에 의해 $z + B = B$인 것은 정확히 $z \in B$일 때이다.

**(3)의 증명.** $H_p(K; R)$가 영가군이라 하자. 그러면 모든 $z \in M$에서 $z + B$는 유일한 원소인 영원 $B$와 같으므로 (2)에 의해 $z \in B$이고, $M \subseteq B$이다. $B \subseteq M$이므로 $M = B$이다. 거꾸로 $M = B$이면 모든 $z \in M$에서 $z \in B$이므로 $z + B = B$이고, (1)에 의해 $H_p(K; R) = \{B\}$는 원소가 하나인 $R$-가군, 곧 영가군이다. $K^{(p)} = \emptyset$이면 순환과 경계의 (4)의 (ii)에 의해 $Z_p(K; R) = B_p(K; R) = \{0\}$이므로 $H_p(K; R)$는 영가군이다. $p < 0$이면 [[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 $K^{(p)} = \emptyset$이다.

**(4)의 증명.** $B = \{0\}$은 $M$의 영부분가군 $\{0_M\}$이므로, 몫가군의 (5)에 의해 $\pi_{\{0_M\}} = \pi_B$는 동형사상이다. $K^{(p+1)} = \emptyset$이면 순환과 경계의 (4)의 (iii)에 의해 $B = \{0\}$이다.

**(5)의 증명.** 순환과 경계의 (4)의 (i)에 의해 $p \le 0$이면 $Z_p(K; R) = C_p(K; R)$이고, 부분가군의 (2)에 의해 이 집합의 두 연산은 $C_p(K; R)$의 것과 같다. 따라서 $M$은 $R$-가군으로서 $C_p(K; R)$와 같고, 몫가군 $M/B$는 $C_p(K; R)/B$이다. 마지막 문장은 (1)이다.

**(6)의 증명.** 몫가군의 (7)의 (i)이다.
:::

## 예시와 반례

:::example[변의 두 끝점은 같은 류를 준다]
$a < b$인 정수 $a$, $b$에 대하여 $K$가 $\{a, b\}$ 위의 꽉 찬 단체, 곧 $\{\{a\}, \{b\}, \{a, b\}\}$라 합시다. [[boundary-map|경계 사상]]의 (4)의 (i)에 의해 $\partial_1([a, b]) = [b] - [a] = e_{\{b\}} - e_{\{a\}}$이므로 $e_{\{b\}} - e_{\{a\}} \in B_0(K; R)$입니다. 따라서 (5)와 (2)에 의해 두 $0$-사슬 $e_{\{a\}}$, $e_{\{b\}}$는 호몰로그하고, $H_0(K; R)$에서 $e_{\{a\}} + B_0(K; R) = e_{\{b\}} + B_0(K; R)$입니다.
:::

:::example[꽉 찬 삼각형에서 호몰로그한 두 1-사슬]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 하고 $c = [0, 1] + [1, 2]$, $c' = [0, 2]$라 합시다. 경계 사상의 (4)의 (ii)에 의해
$$
\begin{aligned}
c - c' &= [1, 2] - [0, 2] + [0, 1] \\
&= \partial_2([0, 1, 2])
\end{aligned}
$$
이므로 $c$와 $c'$은 호몰로그합니다. 그러나 $\partial_1(c) = [2] - [0] \ne 0$이므로 $c$는 $1$-순환이 아니고, 호몰로그하다는 말은 순환이 아닌 사슬 사이에서도 쓰입니다. 호몰로지류는 순환에만 정합니다.
:::

:::counterexample[변이 없는 두 꼭짓점의 류]
$K = \{\{0\}, \{1\}\}$이라 합시다. $K^{(1)} = \emptyset$이므로 [[cycles-and-boundaries|순환과 경계]]의 (4)의 (iii)에 의해 $B_0(K; R) = \{0\}$이고, (2)에 의해 두 $0$-순환이 같은 류를 주는 것은 정확히 두 순환이 같을 때입니다. $e_{\{0\}} \ne e_{\{1\}}$이므로 $e_{\{0\}}$과 $e_{\{1\}}$의 류는 서로 다릅니다. 두 꼭짓점이 같은 류를 주려면 둘 사이의 차가 경계여야 하고, 이 복합체에는 그것을 만들 변이 없습니다.
:::

## 확인 질문

:::check[$p < 0$이면 $H_p(K; R)$는?]
영가군입니다. (3)에 의해 $p < 0$이면 $K^{(p)} = \emptyset$이어서 순환도 경계도 영 사슬뿐입니다.
:::

:::check[$z$가 $p$-순환이고 $2z$가 $p$-경계이면 $z$의 호몰로지류는 영원인가?]
그것만으로는 알 수 없습니다. (2)는 $2z$의 류 $2(z + B_p(K; R))$가 영원이라는 것만 주고, $z$의 류가 영원인 것은 $z$ 자신이 $p$-경계일 때입니다. $R$에서 $2$가 가역이면(예컨대 $R = \mathbb{Q}$) $z = 2^{-1}(2z)$도 $p$-경계이므로 그때는 영원입니다.
:::
