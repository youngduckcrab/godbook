---
title: 정규부분군에서의 유도
title_en: Induction from a Normal Subgroup
aliases: [정규부분군에서 유도한 표현, 정규부분군의 맥키 판정, induction from a normal subgroup]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "N 이 G 의 정규부분군이고 W 가 N 의 표현이며 θ 가 그 지표이면, W 를 유도한 표현이 기약인 것은 정확히 θ 가 N 의 기약 지표이고 N 밖의 모든 x 에서 x 로 켤레로 옮긴 지표가 θ 와 다를 때이다. 이 조건은 N 의 잉여류마다 원소 하나에서만 보면 되고, 왼쪽 잉여류가 둘이면 N 밖의 원소 하나에서만 보면 된다. 또 켤레로 옮긴 함수를 유도해도 같은 함수가 나온다."
requires: [function, group, group-basic-properties, subgroup, left-coset, lagrange-theorem, normal-subgroup, index-two-subgroup-is-normal, sum-over-a-finite-set-in-an-abelian-group, complex-field, roots-of-unity, function-space-on-a-finite-set, representation-of-a-group, irreducible-representation, intertwining-map, character-of-a-representation, class-function, irreducible-characters, character-determines-representation, linear-characters, induced-representation, character-of-induced-representation, induced-representation-examples, conjugate-representation-of-a-subgroup, mackey-irreducibility-criterion, frobenius-reciprocity, symmetric-group, cycle-permutation, alternating-group, linear-characters-and-commutator-subgroup, character-table-of-s4, dihedral-group, character-table-of-dihedral-groups, quaternion-group, character-table-of-quaternion-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "20장 20.2절, Corollary 20.10 (p.94), 20.2.2 (p.95), Exercise 20.11 (p.95); 19장, Example 19.5 와 Exercise 19.6 (p.89); 17장, Example 17.7 (p.81), Example 17.10 (p.82); 18장, Example 18.3 (p.84)"
    checked: original
    note: "출처 Corollary 20.10(p.94)은 N 이 정규부분군이고 (φ, W) 가 N 의 표현일 때 s ∉ N 마다 N 의 표현 φ_s(x) = φ(s⁻¹xs) 를 두고, 유도 표현이 기약인 것은 정확히 φ 가 기약이고 모든 s ∈ G − N 에서 φ 와 φ_s 가 동형이 아닐 때라고 진술한다. 증명은 따로 적지 않고 Theorem 20.9 의 특별한 경우로 둔다. 이 항목의 (1)은 같은 판정을 지표가 다르다는 꼴로 적고, 맥키의 기약 판정의 (3)에서 얻는다. 출처 Exercise 20.11(p.95)은 이면체군 D_n 의 정규부분군 N = ⟨a⟩ 의 1차원 표현 φ 에서 φ_b(a) = φ(a⁻¹) 이고 φ 와 φ_b 가 동형이 아닌 것은 정확히 φ(a) ≠ ±1 일 때라고 적고, Example 19.5(p.89)는 D_m 의 ⟨a⟩ 의 지표 θ_r 를 유도한 지표가 θ_r(a) ≠ ±1 일 때 차원 2 인 기약 지표라고 적는다. 이 항목의 예 '이면체군의 회전 부분군에서 유도하기' 가 같은 계산이다. 출처 Exercise 19.6(p.89)은 S₃, S₄, Q₈ 의 아벨 부분군에서 유도한 표현을 구하라고 하고, 이 항목의 예 '사원수군의 ⟨a⟩ 에서 유도하기' 가 그 가운데 Q₈ 의 경우 하나와 겹친다. 출처 20.2.2 의 요약(p.95)은 정규부분군에서 이중 잉여류 N\\G/N 의 대표 s 를 골라 s ≠ e 마다 φ_s 와 φ 가 동형이 아닌지 지표로 확인하라고 적는다. 이 항목의 (2)는 대표를 고르지 않고 G − N 에 드는 왼쪽 잉여류마다의 조건으로 적는다. 출처 Example 17.7(p.81)은 D_m 의 ⟨a⟩ 의 1차원 표현 a ↦ e^{2πi/m} 을 유도한 2차원 표현을 기저로 계산하고 기약 표현을 유도해 기약 표현을 얻었다고 적으며, Example 18.3(p.84)은 그 지표를 유도 지표의 식으로 계산한다. 예시 '이면체군의 회전 부분군에서 유도하기'의 j = 1 경우와 같은 대상이다. 출처 Example 17.10(p.82)은 Q₈ 의 H = ⟨i⟩ 의 1차원 표현 i ↦ ι 를 유도한 표현을 계산하고 기약이라고 적는다. 예시 '사원수군의 ⟨a⟩ 에서 유도하기'와 같은 대상이고 결론도 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $N$은 $G$의 [[normal-subgroup|정규부분군]]이다. 표현은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_W$는 [[character-of-a-representation|표현의 지표]], $\operatorname{Irr}(N)$은 [[irreducible-characters|기약 지표 전체]]의 것이다(군 $N$에서는 그 항목들을 $N$에 쓴 것). 유도 표현 $(\operatorname{Ind}_N^G W, \widetilde{\sigma})$는 [[induced-representation|유도 표현]], 함수를 유도한 $\operatorname{Ind}_N^G f$는 [[character-of-induced-representation|유도 표현의 지표]], 켤레로 옮긴 표현 $(W, {}^{x}\sigma)$와 켤레로 옮긴 함수 ${}^{x}f$는 [[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]의 것이다. 그 항목의 (4)의 (i)에 의해 모든 $x \in G$에서 $K_x = N$이므로, $(W, {}^{x}\sigma)$는 $N$의 표현이고 ${}^{x}f$는 $\mathbb{C}^N$의 원소이다. $[G : N]$은 [[lagrange-theorem|라그랑주 정리]]의 것이다.

$(W, \sigma)$는 $N$의 표현이고 $\theta = \chi_W$이다. 다음이 성립한다.

1. (판정) 유도 표현 $(\operatorname{Ind}_N^G W, \widetilde{\sigma})$가 기약 표현인 것은 정확히 $\theta \in \operatorname{Irr}(N)$이고 모든 $x \in G - N$에서 ${}^{x}\theta \ne \theta$일 때이다.
2. (잉여류마다 하나) $x \in G$이고 $h \in N$이면 ${}^{xh}\theta = {}^{x}\theta$이다. 따라서 (1)의 조건 ${}^{x}\theta \ne \theta$는 $G - N$에 드는 왼쪽 잉여류마다 그 원소 하나에서만 확인하면 된다. 특히 $N$이 $G$의 부분군이고 $[G : N] = 2$이면 $N$은 $G$의 정규부분군이고, $y \in G - N$을 하나 잡으면 유도 표현이 기약인 것은 정확히 $\theta \in \operatorname{Irr}(N)$이고 ${}^{y}\theta \ne \theta$일 때이다.
3. (켤레로 옮겨도 유도는 같다) $f \in \mathbb{C}^N$이고 $x \in G$이면 $\operatorname{Ind}_N^G({}^{x}f) = \operatorname{Ind}_N^G f$이다. 따라서 $N$의 표현 $(W, {}^{x}\sigma)$를 유도한 표현은 $(\operatorname{Ind}_N^G W, \widetilde{\sigma})$와 동형이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $N$ a normal subgroup. Representations, irreducibility, $\cong$, characters, $\operatorname{Irr}(N)$, induced representations and functions, and the conjugates $(W, {}^{x}\sigma)$, ${}^{x}f$ are those of the corresponding entries. By (4)(i) of the entry on conjugates, $K_x = N$ for all $x \in G$, so $(W, {}^{x}\sigma)$ is a representation of $N$ and ${}^{x}f \in \mathbb{C}^N$. Let $(W, \sigma)$ be a representation of $N$ and $\theta = \chi_W$.

1. (Criterion) The induced representation $(\operatorname{Ind}_N^G W, \widetilde{\sigma})$ is irreducible exactly when $\theta \in \operatorname{Irr}(N)$ and ${}^{x}\theta \ne \theta$ for every $x \in G - N$.
2. (One element per coset) For $x \in G$ and $h \in N$, ${}^{xh}\theta = {}^{x}\theta$. Hence the condition in (1) needs to be checked only at one element of each left coset contained in $G - N$. In particular, if $N$ is a subgroup with $[G : N] = 2$, then $N$ is normal, and for any fixed $y \in G - N$ the induced representation is irreducible exactly when $\theta \in \operatorname{Irr}(N)$ and ${}^{y}\theta \ne \theta$.
3. (Conjugates induce the same) For $f \in \mathbb{C}^N$ and $x \in G$, $\operatorname{Ind}_N^G({}^{x}f) = \operatorname{Ind}_N^G f$. Hence the representation induced from $(W, {}^{x}\sigma)$ is isomorphic to $(\operatorname{Ind}_N^G W, \widetilde{\sigma})$.
:::

## 직관

$N$이 정규이면 $x$로 켤레를 취해도 $N$을 벗어나지 않으므로, [[mackey-irreducibility-criterion|맥키의 기약 판정]]에서 비교하는 군 $K_x$는 늘 $N$ 전체이고, 비교하는 두 지표는 $\theta$와 ${}^{x}\theta$입니다. 둘 다 기약 지표이면 기약 지표들이 정규직교이므로 내적이 $0$인 것은 "다르다"와 같은 말입니다. 그래서 판정은 "$N$ 밖의 원소로 켤레를 취하면 $\theta$가 늘 움직인다"는 것이 됩니다.

(3)은 그 반대쪽 이야기입니다. $\theta$와 ${}^{x}\theta$가 달라도, 둘을 유도하면 같은 함수가 나옵니다. 유도하는 식이 $G$의 모든 원소로 켤레를 취해 평균을 내므로, 미리 $x$로 켤레를 취해 둔 것은 그 평균에 흡수됩니다.

## 증명

:::idea
(1)은 맥키의 기약 판정에 $K_x = N$을 넣고 기약 지표의 정규직교성을 쓴 것입니다. (2)는 켤레로 옮긴 표현의 (3)이고, (3)은 유도 류함수의 식에서 합하는 변수를 $z$에서 $zx$로 바꾸는 계산입니다.
:::

:::proof
**1의 증명.** [[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]의 (4)의 (i)에 의해 모든 $x \in G$에서 $K_x = N$이고 $\theta|_{K_x} = \theta$이다. 따라서 [[mackey-irreducibility-criterion|맥키의 기약 판정]]의 (3)에 의해 유도 표현이 기약인 것은 정확히 $(W, \sigma)$가 기약이고 모든 $x \in G - N$에서 $\langle \theta, {}^{x}\theta \rangle_N = 0$일 때이다.

[[irreducible-characters|기약 지표 전체]]의 (2)와 $\operatorname{Irr}(N)$의 정의에 의해 $(W, \sigma)$가 기약인 것은 정확히 $\theta \in \operatorname{Irr}(N)$일 때이다. 이제 $\theta \in \operatorname{Irr}(N)$이라 하자. 켤레로 옮긴 표현의 (4)의 (ii)에 의해 ${}^{x}\theta \in \operatorname{Irr}(N)$이고, 기약 지표 전체의 (1)에 의해 $\langle \theta, {}^{x}\theta \rangle_N$은 ${}^{x}\theta = \theta$이면 $1$, ${}^{x}\theta \ne \theta$이면 $0$이다. 따라서 $\langle \theta, {}^{x}\theta \rangle_N = 0$인 것은 정확히 ${}^{x}\theta \ne \theta$일 때이고, (1)이 나온다.

**2의 증명.** 켤레로 옮긴 표현의 (3)에 의해, 류함수 $\theta$([[class-function|류함수와 그 내적]]의 (1))에서 ${}^{xh}\theta = {}^{x}\theta$이다. $y \in G - N$이면 왼쪽 잉여류 $yN$의 원소는 모두 $yh$($h \in N$) 꼴이므로 그 위에서 ${}^{x}\theta$는 ${}^{y}\theta$와 같고, $yN \subseteq G - N$이다($yh \in N$이면 $y = (yh)h^{-1} \in N$). 따라서 조건은 잉여류마다 원소 하나에서 확인하면 된다.

$N$이 부분군이고 $[G : N] = 2$이면 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군]]의 (3)에 의해 $N$은 정규부분군이고, 그 항목의 (1)에 의해 $y \in G - N$이면 $G - N = yN$이다. 따라서 $G - N$에 드는 왼쪽 잉여류는 $yN$ 하나뿐이고, 앞 문단과 (1)에 의해 마지막 주장이 나온다.

**3의 증명.** $g \in G$라 하자. $g \notin N$이면 [[character-of-induced-representation|유도 표현의 지표]]의 (4)의 (iii)에 의해 양쪽 모두 $g$에서 $0$이다. $g \in N$이면 모든 $z \in G$에서 $z^{-1}gz \in N$이므로([[normal-subgroup|정규부분군]]의 (1)) 같은 (4)의 (iii)의 둘째 식에 의해
$$
\begin{aligned}
&\bigl(\operatorname{Ind}_N^G({}^{x}f)\bigr)(g) \\
&\quad = \frac{1}{|N|} \sum_{z \in G} {}^{x}f(z^{-1}gz) \\
&\quad = \frac{1}{|N|} \sum_{z \in G} f\bigl((zx)^{-1}g(zx)\bigr)
\end{aligned}
$$
이다. 둘째 등호에서는 ${}^{x}f(z^{-1}gz) = f(x^{-1}z^{-1}gzx)$와 $(zx)^{-1} = x^{-1}z^{-1}$([[group-basic-properties|군의 기본 성질]])을 썼다. $z$를 $zx$로 보내는 함수 $G \to G$는 $w$를 $wx^{-1}$로 보내는 함수를 역함수로 갖는 전단사이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해 마지막 합은 $\frac{1}{|N|} \sum_{w \in G} f(w^{-1}gw) = (\operatorname{Ind}_N^G f)(g)$이다. 따라서 $\operatorname{Ind}_N^G({}^{x}f) = \operatorname{Ind}_N^G f$이다.

$(W, {}^{x}\sigma)$를 유도한 표현의 지표는 유도 표현의 지표의 (5)와 켤레로 옮긴 표현의 (1)에 의해 $\operatorname{Ind}_N^G({}^{x}\theta)$이고, 방금 보인 것에 의해 이것은 $\operatorname{Ind}_N^G \theta$, 곧 $(\operatorname{Ind}_N^G W, \widetilde{\sigma})$의 지표이다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이다. $\blacksquare$
:::

## 예시와 반례

:::example[이면체군의 회전 부분군에서 유도하기]
$n \ge 3$이고 $D_n$, $r$, $s$는 [[dihedral-group|이면체군]]의 것, $\omega = \omega_n$이며, $\theta_j$는 [[induced-representation-examples|유도 표현의 예]]의 (4)의 (i)의 $\langle r \rangle$의 1차원 지표 $\theta_j(r^k) = \omega^{jk}$라 합시다. 이면체군의 (4)에 의해 $|D_n| = 2n$, $|\langle r \rangle| = n$이므로 $[D_n : \langle r \rangle] = 2$이고, 이면체군의 (3)에 의해 $s \notin \langle r \rangle$입니다. 이면체군의 (4), (5)에 의해 $s^{-1} = s$이고 $s r^k s = r^{-k} s s = r^{-k}$이므로
$$
{}^{s}\theta_j(r^k) = \theta_j(s^{-1}r^ks) = \omega^{-jk}
$$
입니다. ${}^{s}\theta_j = \theta_j$이면 $k = 1$에서 $\omega^{-j} = \omega^{j}$, 곧 $\omega^{2j} = 1$이고, 거꾸로 $\omega^{2j} = 1$이면 모든 $k$에서 $\omega^{-jk} = \omega^{jk}$입니다. [[roots-of-unity|1 의 거듭제곱근]]의 (1)에 의해 $\omega^{2j} = 1$인 것은 정확히 $n \mid 2j$일 때입니다. $\theta_j \in \operatorname{Irr}(\langle r \rangle)$이므로([[linear-characters|1차원 지표]]의 (3)) (2)에 의해 $\theta_j$를 유도한 표현이 기약인 것은 정확히 $n \nmid 2j$일 때입니다. 유도 표현의 예의 (4)의 (iii)에 의해 그 지표는 $\psi_j$이므로, $\psi_j \in \operatorname{Irr}(D_n)$인 것은 정확히 $n \nmid 2j$일 때입니다. [[character-table-of-dihedral-groups|이면체군의 지표표]]의 (3)과 같은 결론입니다.
:::

:::example[사원수군의 ⟨a⟩ 에서 유도하기]
$Q_8$, $a$, $b$는 [[quaternion-group|사원수군]]의 것이고 $\theta$는 유도 표현의 예의 (5)의 (i)의 $\theta(a^k) = i^k$라 합시다. 사원수군의 (3)에 의해 $Q_8 = \langle a \rangle \cup \langle a \rangle b$이고 $|\langle a \rangle| = 4$, $|Q_8| = 8$이므로 $[Q_8 : \langle a \rangle] = 2$이며, 사원수군의 (1)에 의해 $b \notin \langle a \rangle$입니다. 사원수군의 (2)의 셋째 식에서 $b a^l = a^{-l} b$이므로 $b^{-1}a^{k}b = a^{-k}$이고, ${}^{b}\theta(a) = \theta(a^{-1}) = i^{-1} = -i \ne i = \theta(a)$입니다. (2)에 의해 $\theta$를 유도한 표현은 기약이고, 유도 표현의 예의 (5)의 (iii)에 의해 그 지표 $\eta$는 $\operatorname{Irr}(Q_8)$의 원소입니다. [[character-table-of-quaternion-group|사원수군의 지표표]]의 $\eta$가 기약이라는 것을 다른 길로 다시 본 것입니다.
:::

:::example[S₄ 의 A₄ 에서 1차원 지표를 유도하면 기약이다]
$\omega = \omega_3$이고 $\lambda$가 $\lambda((1\ 2\ 3)) = \omega$인 $A_4$의 1차원 지표라 합시다([[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (5)). [[alternating-group|교대군]]의 (2)에 의해 $[S_4 : A_4] = 2$이고 $(1\ 2) \notin A_4$입니다. $(1\ 2)^{-1}(1\ 2\ 3)(1\ 2) = (1\ 3\ 2)$이므로 ${}^{(1\ 2)}\lambda((1\ 2\ 3)) = \lambda((1\ 3\ 2)) = \omega^2$이고, $\operatorname{ord}(\omega) = 3$이므로 $\omega^2 \ne \omega$입니다. (2)에 의해 $\lambda$를 유도한 표현은 기약이고, 유도 표현의 지표의 (4)의 (i)에 의해 그 지표의 $e$에서의 값은 $2$입니다. [[character-table-of-s4|S₄ 의 지표표]]의 (3)에서 $d = 2$인 기약 지표는 $\xi$뿐이므로 $\operatorname{Ind}_{A_4}^{S_4} \lambda = \xi$입니다. [[frobenius-reciprocity|프로베니우스 상호법칙]]의 예 'S₄ 의 A₄ 에서 1차원 지표를 유도하기' 는 같은 결론을 내적의 계산으로 얻습니다.
:::

:::counterexample[잉여류가 여럿이면 원소 하나에서 움직이는 것만으로는 부족할 수 있다]
$G = S_4$이고 $V = \{i\} \cup D$는 [[alternating-group|교대군]]의 (6)의 것이라 합시다. [[character-table-of-s4|S₄ 의 지표표]]의 (2)에 의해 $V$는 $S_4$에서 나가는 준동형의 핵이므로 [[normal-subgroup|정규부분군]]의 (4)에 의해 $S_4$의 정규부분군입니다. $\theta(i) = \theta((1\ 2)(3\ 4)) = 1$, $\theta((1\ 3)(2\ 4)) = \theta((1\ 4)(2\ 3)) = -1$로 두면, 교대군의 (5), (6)에 의해 $D$의 원소의 제곱은 $i$이고 서로 다른 두 원소의 곱은 나머지 하나이므로 [[linear-characters|1차원 지표]]의 (1)에 의해 $\theta$는 $V$의 1차원 지표이고, 그 (3)에 의해 $\theta \in \operatorname{Irr}(V)$입니다.

$x = (1\ 2\ 3)$이면 $x^{-1}(1\ 2)(3\ 4)x = (1\ 3)(2\ 4)$이므로 ${}^{x}\theta((1\ 2)(3\ 4)) = -1 \ne \theta((1\ 2)(3\ 4))$이고 ${}^{x}\theta \ne \theta$입니다. 그러나 $x' = (1\ 2)$이면 $x'^{-1}(1\ 3)(2\ 4)x' = (1\ 4)(2\ 3)$, $x'^{-1}(1\ 4)(2\ 3)x' = (1\ 3)(2\ 4)$이고 $(1\ 2)(3\ 4)$는 그대로이므로 ${}^{x'}\theta = \theta$입니다. $x' \notin V$이므로 (1)에 의해 $\theta$를 유도한 표현(차원 $6$)은 기약이 아닙니다. $[S_4 : V] = 6$이라 $G - V$에 잉여류가 다섯 있고, (2)는 그 잉여류마다 확인하라고 말합니다.
:::

## 확인 질문

:::check[$N = G$이면 (1)은 무엇을 말하는가?]
$G - N = \emptyset$이므로 조건은 $\theta \in \operatorname{Irr}(G)$뿐이고, (1)은 "유도 표현이 기약인 것은 정확히 $W$가 기약일 때"가 됩니다. [[induced-representation-examples|유도 표현의 예]]의 (1)에 의해 이때 유도 표현은 $W$와 동형이므로 이것과 맞습니다.
:::

:::check[$G$가 아벨군이고 $N \ne G$이면 유도 표현은 기약일 수 있는가?]
없습니다. 모든 $x$와 $k$에서 $x^{-1}kx = k$이므로 ${}^{x}\theta = \theta$이고, $N \ne G$이면 $G - N$에 원소가 있어 (1)의 조건이 깨집니다.
:::
