---
title: 유도 표현의 예
title_en: Examples of Induced Representations
aliases: [유도 표현의 계산, induced representation examples]
kind: proposition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "H = G 이면 유도 표현은 원래 표현과 동형이고, 부분군 H 의 자명한 1차원 표현을 유도하면 잉여류 G/H 위의 순열 표현, H = {e} 이면 정칙 표현이 된다. 이면체군 D_n 의 회전 부분군의 1차원 지표 r^k ↦ ω^{jk} 를 유도하면 2차원 표현 ρ_j 가, 사원수군의 ⟨a⟩ 의 1차원 지표 a^k ↦ i^k 를 유도하면 2차원 기약 표현이 나온다."
requires: [function, finite-set, group, group-basic-properties, subgroup, left-coset, lagrange-theorem, group-action-examples, stabilizer-and-fixed-points, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, complex-field, roots-of-unity, function-space-on-a-finite-set, representation-of-a-group, representation-examples, intertwining-map, character-of-a-representation, character-determines-representation, permutation-representation, character-of-permutation-representation, linear-characters, dihedral-group, character-table-of-dihedral-groups, quaternion-group, character-table-of-quaternion-group, induced-representation, dimension-of-induced-representation, character-of-induced-representation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "17장 Induced Representation, Example 17.4, 17.6 (p.80–81), 17.7 (p.81), 17.10 (p.82); 18장 Character of the Induced Representation, Example 18.2, 18.3 (p.84); 19장 Fröbenius Reciprocity, Example 19.5, Exercise 19.6 (p.89); 20장 Mackey’s Irreducibility Criteria, Exercise 20.11 (p.95)"
    checked: original
    note: "(2)는 출처 Example 17.4(p.80–81)가 자명한 부분군 H = {1} 의 1차원 표현에서 유도한 표현이 정칙 표현이라고 적는 것, Example 18.2(p.84)가 그 지표가 정칙 표현의 지표라고 계산하는 것과 같은 내용이다. Example 17.6(p.81)은 아무 부분군 H 의 정칙 표현을 유도하면 G 의 정칙 표현이 된다고 적는다. (4)는 Example 17.7(p.81)이 D_m 의 회전 부분군의 1차원 표현에서 유도한 2차원 표현의 행렬을 적고, Example 18.3(p.84)이 그 지표의 값을 항등원에서 2, 회전에서 e^{2πi/m} + e^{−2πi/m} 꼴, 반사에서 0 으로 계산하는 것과 같은 내용이다. (5)는 Example 17.10(p.82)이 Q₈ 의 부분군 ⟨i⟩ 의 1차원 표현에서 유도한 2차원 표현의 행렬을 적는 것과 같은 대상이다. 확인 질문 '(4)에서 $n \\mid 2j$이면 유도 표현은 기약인가?' 는 Example 19.5(p.89)가 θ_r(a) ≠ ±1 이면 유도한 지표가 2차원 기약 지표라 적는 것, Exercise 20.11(p.95)이 φ(a) ≠ ±1 이면 φ 와 φ^b 가 동형이 아니라는 것으로 유도 표현의 기약성을 보이게 하는 것과 같은 대상이다. 예시 '$S_3$의 원소 두 개인 부분군에서 부호를 유도하기', '$A_3$의 1차원 지표 $\\theta$를 유도하기' 와 확인 질문 '(5)에서 $\\theta$ 대신 $a^k$에서 $(-1)^k$인 1차원 지표를 유도하면 어떻게 되는가?' 는 Exercise 19.6(p.89)이 S₃, Q₈ 의 아벨 부분군에서 유도한 표현을 구하게 하는 것과 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절 Examples (p.57)"
    checked: original
    note: "출처 4.11절(p.57)의 (1)은 S₃ 의 원소 두 개인 부분군의 두 1차원 표현에서 유도한 표현을 Ind C_+ = C² ⊕ C_+, Ind C_− = C² ⊕ C_− 로, (2)는 원소 세 개인 부분군에서 유도한 표현을 Ind C_+ = C_+ ⊕ C_−, Ind C_ε = C² 로 적는다. 예시 '$S_3$의 원소 두 개인 부분군에서 부호를 유도하기' 와 '$A_3$의 1차원 지표 $\\theta$를 유도하기' 의 지표값은 이 두 식의 지표와 같다. 반례 '유도 표현은 기약이 아닐 수 있다' 의 값 3, 1, 0 은 (1)의 Ind C_+ = C² ⊕ C_+ 의 지표와 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이다. 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 [[induced-representation|유도 표현]]의 것이고, 함수를 유도한 $\operatorname{Ind}_H^G f$와 $(G/H)^g$는 [[character-of-induced-representation|유도 표현의 지표]]의 것이다. 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 자명한 표현은 [[representation-examples|표현의 예]]의 (1), $u_G$는 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii), 1차원 지표는 [[linear-characters|1차원 지표]]의 것이다. 순열 표현 $(\mathbb{C}^X, \rho_X)$와 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$는 [[permutation-representation|순열 표현]]의 것이다.

$\theta$가 $H$의 1차원 지표이면, 1차원 지표의 (2)에 의해 $g$에서의 값이 $\theta(g)\,i_{\mathbb{C}^1}$인 $\rho_\theta$에 대하여 $(\mathbb{C}^1, \rho_\theta)$는 지표가 $\theta$인 $H$의 $1$차원 표현이다. 이 표기는 이 항목에서만 쓴다.

다음이 성립한다.

1. ($H = G$) $(W, \sigma)$가 $G$의 표현이면, $f$를 $f(e)$로 보내는 함수 $\operatorname{ev}_e : \operatorname{Ind}_G^G W \to W$는 표현의 동형사상이다. 따라서 $(\operatorname{Ind}_G^G W, \widetilde{\sigma}) \cong (W, \sigma)$이다.
2. (자명한 부분군) $H = \{e\}$이고 $(\mathbb{C}^1, \sigma)$가 $H$의 자명한 표현이면 $(\operatorname{Ind}_{\{e\}}^G \mathbb{C}^1, \widetilde{\sigma}) \cong (\mathbb{C}^G, \rho_{\mathrm{reg}})$이다.
3. (자명한 표현을 유도하기) $(\mathbb{C}^1, \sigma)$가 $H$의 자명한 표현이고 $X = G/H$에 [[group-action-examples|군의 작용의 예]]의 (5)의 작용을 주면, 모든 $g \in G$에서 $(\operatorname{Ind}_H^G u_H)(g) = \iota(|X^g|)$이고 $(\operatorname{Ind}_H^G \mathbb{C}^1, \widetilde{\sigma}) \cong (\mathbb{C}^X, \rho_X)$이다.
4. (이면체군) $n \ge 3$이고 $D_n$, $r$, $s$는 [[dihedral-group|이면체군]]의 것, $\omega = \omega_n$, $\rho_j$, $\psi_j$는 [[character-table-of-dihedral-groups|이면체군의 지표표]]의 것이며 $H = \langle r \rangle$이라 하자. 정수 $j$마다
   - (i) 모든 정수 $k$에서 $\theta_j(r^k) = \omega^{jk}$인 함수 $\theta_j : \langle r \rangle \to \mathbb{C}$가 정확히 하나 있고, $\theta_j$는 $\langle r \rangle$의 1차원 지표이다.
   - (ii) $D_n/\langle r \rangle = \{\langle r \rangle, s\langle r \rangle\}$이고 이 두 잉여류는 서로 다르다.
   - (iii) $\operatorname{Ind}_{\langle r \rangle}^{D_n} \theta_j = \psi_j$이고, 따라서 $(\operatorname{Ind}_{\langle r \rangle}^{D_n} \mathbb{C}^1, \widetilde{\rho_{\theta_j}}) \cong (\mathbb{C}^2, \rho_j)$이다.
5. (사원수군) $Q_8$, $a$, $b$는 [[quaternion-group|사원수군]]의 것, $\eta$와 $(\mathbb{C}^2, \rho)$는 [[character-table-of-quaternion-group|사원수군의 지표표]]의 (3)의 것이며 $H = \langle a \rangle$라 하자.
   - (i) 모든 정수 $k$에서 $\theta(a^k) = i^k$인 함수 $\theta : \langle a \rangle \to \mathbb{C}$가 정확히 하나 있고, $\theta$는 $\langle a \rangle$의 1차원 지표이다.
   - (ii) $Q_8/\langle a \rangle = \{\langle a \rangle, b\langle a \rangle\}$이고 이 두 잉여류는 서로 다르다.
   - (iii) $\operatorname{Ind}_{\langle a \rangle}^{Q_8} \theta = \eta$이고, 따라서 $(\operatorname{Ind}_{\langle a \rangle}^{Q_8} \mathbb{C}^1, \widetilde{\rho_\theta}) \cong (\mathbb{C}^2, \rho)$이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup. Induced representations, induced functions $\operatorname{Ind}_H^G f$, $(G/H)^g$, isomorphism of representations, trivial representations, $u_G$, one-dimensional characters, permutation representations $(\mathbb{C}^X, \rho_X)$ and the regular representation are those of the corresponding entries. For a one-dimensional character $\theta$ of $H$, write $(\mathbb{C}^1, \rho_\theta)$ for the one-dimensional representation with $\rho_\theta(g) = \theta(g)\,i_{\mathbb{C}^1}$, whose character is $\theta$; this notation is used only in this entry.

1. ($H = G$) If $(W, \sigma)$ is a representation of $G$, the map $\operatorname{ev}_e : \operatorname{Ind}_G^G W \to W$, $f \mapsto f(e)$, is an isomorphism of representations, so $(\operatorname{Ind}_G^G W, \widetilde{\sigma}) \cong (W, \sigma)$.
2. (Trivial subgroup) If $H = \{e\}$ and $(\mathbb{C}^1, \sigma)$ is the trivial representation of $H$, then $(\operatorname{Ind}_{\{e\}}^G \mathbb{C}^1, \widetilde{\sigma}) \cong (\mathbb{C}^G, \rho_{\mathrm{reg}})$.
3. (Inducing the trivial representation) If $(\mathbb{C}^1, \sigma)$ is the trivial representation of $H$ and $X = G/H$ carries the action of (5) of the entry on examples of group actions, then $(\operatorname{Ind}_H^G u_H)(g) = \iota(|X^g|)$ for all $g \in G$ and $(\operatorname{Ind}_H^G \mathbb{C}^1, \widetilde{\sigma}) \cong (\mathbb{C}^X, \rho_X)$.
4. (Dihedral groups) Let $n \ge 3$, with $D_n$, $r$, $s$, $\omega = \omega_n$, $\rho_j$, $\psi_j$ as in the entries on dihedral groups and their character tables, and $H = \langle r \rangle$. For every integer $j$:
   - (i) there is exactly one function $\theta_j : \langle r \rangle \to \mathbb{C}$ with $\theta_j(r^k) = \omega^{jk}$ for all integers $k$, and it is a one-dimensional character of $\langle r \rangle$;
   - (ii) $D_n/\langle r \rangle = \{\langle r \rangle, s\langle r \rangle\}$, and these two cosets are distinct;
   - (iii) $\operatorname{Ind}_{\langle r \rangle}^{D_n} \theta_j = \psi_j$, hence $(\operatorname{Ind}_{\langle r \rangle}^{D_n} \mathbb{C}^1, \widetilde{\rho_{\theta_j}}) \cong (\mathbb{C}^2, \rho_j)$.
5. (Quaternion group) Let $Q_8$, $a$, $b$ be as in the entry on the quaternion group, $\eta$ and $(\mathbb{C}^2, \rho)$ as in (3) of the entry on its character table, and $H = \langle a \rangle$.
   - (i) There is exactly one function $\theta : \langle a \rangle \to \mathbb{C}$ with $\theta(a^k) = i^k$ for all integers $k$, and it is a one-dimensional character of $\langle a \rangle$.
   - (ii) $Q_8/\langle a \rangle = \{\langle a \rangle, b\langle a \rangle\}$, and these two cosets are distinct.
   - (iii) $\operatorname{Ind}_{\langle a \rangle}^{Q_8} \theta = \eta$, hence $(\operatorname{Ind}_{\langle a \rangle}^{Q_8} \mathbb{C}^1, \widetilde{\rho_\theta}) \cong (\mathbb{C}^2, \rho)$.
:::

## 직관

유도 표현은 잉여류마다 $W$ 하나씩을 붙인 것이므로([[dimension-of-induced-representation|유도 표현의 차원]]), $W$가 $1$차원이면 잉여류의 개수만큼의 차원이 생깁니다. $W$가 자명한 표현이면 $G$는 그 조각들을 잉여류가 옮겨지는 대로 섞기만 하므로 잉여류 위의 순열 표현이 되고((3)), 부분군이 $\{e\}$이면 잉여류가 원소 하나씩이라 정칙 표현이 됩니다((2)).

이면체군의 회전 부분군은 잉여류가 둘(회전 전체와 반사 전체)이라 $1$차원 지표에서 $2$차원 표현이 생깁니다. 반사 $s$로 켤레를 취하면 회전 $r^k$가 $r^{-k}$가 되므로, 유도한 지표는 회전에서 $\omega^{jk} + \omega^{-jk}$이고 반사에서는 고정되는 잉여류가 없어 $0$입니다. 이것이 지표표에 이미 있던 $\psi_j$와 같으므로, 지표가 표현을 정한다는 사실로 두 표현이 동형입니다((4)). 사원수군도 같은 꼴입니다((5)).

## 증명

:::idea
(1)은 유도 표현의 차원의 (3)의 동형사상 $\operatorname{ev}_a$에서 $a = e$이고 잉여류가 $G$ 하나뿐인 경우입니다. 나머지는 모두 지표를 계산해 비교하고 [[character-determines-representation|지표가 표현을 정한다]]의 (1)을 씁니다. 지표의 계산에는 유도 표현의 지표의 (3)의 잉여류 꼴과 (4)의 (ii)를 씁니다.
:::

:::proof
아래에서 "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을, "유도 지표의 ($m$)"은 [[character-of-induced-representation|유도 표현의 지표]]의 ($m$)을 가리킨다.

**1의 증명.** [[lagrange-theorem|라그랑주 정리]]의 (2)에 의해 $G/G = \{G\}$이고, $G - G = \emptyset$이므로 유도 표현의 차원의 기호로 $V_G = \operatorname{Ind}_G^G W$이다. 유도 표현의 차원의 (3)의 (ii)를 $C = G$, $a = e$에 쓰면 $\operatorname{ev}_e$는 선형인 전단사이다. $g \in G$와 $f \in \operatorname{Ind}_G^G W$에서 유도 표현의 정의에 의해
$$
\begin{aligned}
\operatorname{ev}_e(\widetilde{\sigma}(g)f) &= f(g^{-1}) = f(e \cdot g^{-1}) \\
&= \sigma(g^{-1})^{-1}f(e) \\
&= \sigma(g)\operatorname{ev}_e(f)
\end{aligned}
$$
이다. 따라서 $\operatorname{ev}_e \circ \widetilde{\sigma}(g) = \sigma(g) \circ \operatorname{ev}_e$이고, $\operatorname{ev}_e$는 얽힘 사상이며 전단사이므로 표현의 동형사상이다.

**2의 증명.** 표현의 지표의 (5)의 (ii)에 의해 $\chi_{\mathbb{C}^1} = u_{\{e\}}$이다. 유도 지표의 (5)와 (1)에 의해 $\chi_{\operatorname{Ind}_{\{e\}}^G \mathbb{C}^1}(g) = \frac{1}{1} \sum_{x \in E_g} 1$이고, $x^{-1}gx = e$인 것은 정확히 $g = xex^{-1} = e$일 때이므로 $E_g$는 $g = e$이면 $G$이고 아니면 공집합이다. 합의 (4)의 (iii)과 (1)의 (ii)에 의해 이 값은 $g = e$이면 $\iota(|G|)$이고 아니면 $0$이다. [[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (i)에 의해 이것은 $\chi_{\rho_{\mathrm{reg}}}$와 같으므로, 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다.

**3의 증명.** $u_H$는 모든 값이 $1$인 함수이므로 $H$ 위의 류함수이다. 유도 지표의 (3)에 의해 $(\operatorname{Ind}_H^G u_H)(g) = \sum_{C \in (G/H)^g} 1$이고, 합의 (4)의 (iii)에 의해 이것은 $\iota(|(G/H)^g|)$이다. [[stabilizer-and-fixed-points|안정자와 고정점]]의 정의에 의해 $X^g = \{C \in X : g \cdot C = C\} = (G/H)^g$이다. 표현의 지표의 (5)의 (ii)와 유도 지표의 (5)에 의해 $\chi_{\operatorname{Ind}_H^G \mathbb{C}^1} = \operatorname{Ind}_H^G u_H$이고, 순열 표현의 지표의 (2)에 의해 이것은 $\chi_{\rho_X}$와 같다. 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다.

**4의 증명.** (i) 이면체군의 (4)에 의해 $\langle r \rangle = \{r^k : k \in \mathbb{Z}\}$이다. 이면체군의 (3)에 의해 $r^k = r^l$이면 $n \mid k - l$이고, [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega^n = 1$이므로 $\omega^{jk} = \omega^{jl}$이다. 따라서 $\theta_j$가 하나로 정해진다. $\theta_j(e) = \theta_j(r^0) = 1$이고 $\theta_j(r^k r^l) = \theta_j(r^{k+l}) = \omega^{jk}\omega^{jl}$이므로, 1차원 지표의 (1)에 의해 $\theta_j$는 1차원 지표이다.

(ii) [[left-coset|잉여류]]의 (5)에 의해 $r^k\langle r \rangle = \langle r \rangle$이다. 이면체군의 (4)에 의해 $s^{-1} = s$이고, 이면체군의 (3)에 의해 $s^{-1}(r^k s) = (r^0 s)(r^k s) = r^{-k} \in \langle r \rangle$이므로 잉여류의 (3)에 의해 $(r^k s)\langle r \rangle = s\langle r \rangle$이다. 이면체군의 (2)에 의해 $D_n$의 모든 원소는 $r^k$나 $r^k s$이므로 모든 잉여류는 이 둘 가운데 하나이다. 이면체군의 (3)에 의해 $s = r^0 s$는 회전이 아니므로 $s \notin \langle r \rangle$이고, 잉여류의 (5)에 의해 $s\langle r \rangle \ne \langle r \rangle$이다.

(iii) $\langle r \rangle$의 두 원소 $r^k$, $r^l$은 $r^k r^l = r^{k+l} = r^l r^k$이므로 교환되고, 따라서 $\theta_j$는 $\langle r \rangle$ 위의 류함수이다. 정수 $k$, $m$에서 이면체군의 (3)과 (4)에 의해
$$
\begin{aligned}
(r^m)^{-1}(r^k s)r^m &= r^{-m}r^{k-m}s \\
&= r^{k-2m}s, \\
(r^m s)^{-1}(r^k s)(r^m s) &= (r^{m-k})(r^m s) \\
&= r^{2m-k}s
\end{aligned}
$$
이고, 이면체군의 (3)에 의해 이것은 회전이 아니다. 따라서 모든 $x \in D_n$에서 $x^{-1}(r^k s)x \notin \langle r \rangle$이고, 유도 지표의 (4)의 (ii)에 의해 $(\operatorname{Ind} \theta_j)(r^k s) = 0 = \psi_j(r^k s)$이다.

회전 $g = r^k$에서는 $e^{-1}ge = r^k \in \langle r \rangle$이고, 이면체군의 (5)에 의해 $s^{-1}r^k s = s r^k s = r^{-k} s s = r^{-k} \in \langle r \rangle$이다. 유도 지표의 (3)에 의해 두 잉여류가 모두 $(D_n/\langle r \rangle)^g$에 들고, 그 값은 $a = e$로 $\theta_j(r^k) = \omega^{jk}$, $a = s$로 $\theta_j(r^{-k}) = \omega^{-jk}$이다. (ii)와 합의 (7)의 (i), (1)의 (iii)에 의해
$$
(\operatorname{Ind} \theta_j)(r^k) = \omega^{jk} + \omega^{-jk} = \psi_j(r^k)
$$
이다. 따라서 $\operatorname{Ind}_{\langle r \rangle}^{D_n} \theta_j = \psi_j$이다. 1차원 지표의 (2)에 의해 $\chi_{\mathbb{C}^1} = \theta_j$이고, 유도 지표의 (5)에 의해 유도 표현의 지표는 $\psi_j$, 곧 이면체군의 지표표의 (1)에 의해 $(\mathbb{C}^2, \rho_j)$의 지표이다. 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다.

**5의 증명.** (i) [[quaternion-group|사원수군]]의 (1)에 의해 $\operatorname{ord}(a) = 4$이므로 $\langle a \rangle = \{a^k : k \in \mathbb{Z}\}$이고, 사원수군의 (2)에 의해 $a^k = a^l$이면 $4 \mid k - l$이며 $i^4 = 1$이므로 $i^k = i^l$이다. $\theta(a^0) = 1$이고 $\theta(a^k a^l) = i^{k+l} = i^k i^l$이므로 1차원 지표의 (1)에 의해 $\theta$는 1차원 지표이다.

(ii) 사원수군의 (3)에 의해 $(a^k b)^{-1} = a^{k+2}b$이고 $b^{-1} = a^2 b$이다. 사원수군의 (2)에 의해 $b^{-1}(a^k b) = (a^2 b)(a^k b) = a^{4-k} \in \langle a \rangle$이므로 잉여류의 (3)에 의해 $(a^k b)\langle a \rangle = b\langle a \rangle$이고, 잉여류의 (5)에 의해 $a^k\langle a \rangle = \langle a \rangle$이다. 사원수군의 (3)에 의해 $Q_8 = \langle a \rangle \cup \langle a \rangle b$이므로 모든 잉여류는 이 둘 가운데 하나이고, 사원수군의 (2)에 의해 $b = a^0 b \notin \langle a \rangle$이므로 잉여류의 (5)에 의해 두 잉여류는 다르다.

(iii) $\langle a \rangle$의 원소는 서로 교환되므로 $\theta$는 류함수이다. 정수 $k$, $m$에서 사원수군의 (2), (3)에 의해
$$
\begin{aligned}
(a^m)^{-1}(a^k b)a^m &= a^{-m}a^{k-m}b \\
&= a^{k-2m}b, \\
(a^m b)^{-1}(a^k b)(a^m b) &= (a^{m-k+4})(a^m b) \\
&= a^{2m-k}b
\end{aligned}
$$
이고, 사원수군의 (2)에 의해 이것은 $\langle a \rangle$에 들지 않는다. 유도 지표의 (4)의 (ii)에 의해 $(\operatorname{Ind} \theta)(a^k b) = 0 = \eta(a^k b)$이다. $g = a^k$이면 $e^{-1}ge = a^k$이고, 사원수군의 (2)에 의해 $b^{-1}a^k b = \bigl((a^2 b)a^k\bigr) b = (a^{2-k}b)(a^0 b) = a^{4-k}$이므로 두 잉여류가 모두 고정되고, (ii)와 유도 지표의 (3), 합의 (7)의 (i), (1)의 (iii)에 의해
$$
(\operatorname{Ind} \theta)(a^k) = i^k + i^{4-k} = i^k + i^{-k}
$$
이다. 이 값은 $k = 0, 1, 2, 3$에서 차례로 $2$, $0$, $-2$, $0$이고, 사원수군의 지표표의 (3)의 $\eta(e)$, $\eta(a)$, $\eta(a^2)$, $\eta(a^3)$과 같다. $i^4 = 1$이므로 값은 $k$를 $4$로 나눈 나머지로 정해지고, 따라서 $\operatorname{Ind}_{\langle a \rangle}^{Q_8} \theta = \eta$이다. 1차원 지표의 (2)와 유도 지표의 (5)에 의해 유도 표현의 지표는 $\eta$이고, 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다. $\blacksquare$
:::

## 예시와 반례

:::example[$S_3$의 원소 두 개인 부분군에서 부호를 유도하기]
$H = \{i, (1\ 2)\} \le S_3$이고 $\theta$가 $\theta(i) = 1$, $\theta((1\ 2)) = -1$인 $H$의 1차원 지표라 합시다. 유도 지표의 (4)의 (i)로 항등원에서 값은 $3$입니다. 호환 $(1\ 2)$가 고정하는 잉여류는 $H$ 하나뿐이므로 값은 $\theta((1\ 2)) = -1$이고, $3$-순환치환은 켤레가 $H$에 들지 않아 값이 $0$입니다. 세 켤레류에서의 값 $3$, $-1$, $0$은 부호 표현의 지표 $1$, $-1$, $1$과 $S_3$의 $2$차원 기약 지표 $2$, $0$, $-1$의 합입니다.
:::

:::example[$A_3$의 1차원 지표 $\theta$를 유도하기]
$A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$이고 $\omega = \omega_3$, $\theta((1\ 2\ 3)) = \omega$, $\theta((1\ 3\ 2)) = \omega^2$이라 합시다. 잉여류는 $A_3$과 $(1\ 2)A_3$이고, $(1\ 2)(1\ 2\ 3)(1\ 2) = (1\ 3\ 2)$이므로 $(1\ 2\ 3)$에서의 값은 $\omega + \omega^2 = -1$입니다. 호환에서는 $0$이고 항등원에서는 $2$입니다. 값 $2$, $0$, $-1$은 $S_3$의 $2$차원 기약 지표와 같으므로, 유도 표현은 그 기약 표현과 동형입니다.
:::

:::counterexample[유도 표현은 기약이 아닐 수 있다]
$S_3$의 $H = \{i, (1\ 2)\}$에서 자명한 표현을 유도하면 값은 $3$, $1$, $0$이고, 이것은 $u_{S_3}$와 $2$차원 기약 지표의 합이라 기약이 아닙니다. 기약 표현을 유도해도 결과가 기약일 필요는 없습니다. $1$차원 표현은 기약이지만, 위의 부호를 유도한 예도 둘로 나뉩니다.
:::

## 확인 질문

:::check[(4)에서 $n \mid 2j$이면 유도 표현은 기약인가?]
이면체군의 지표표의 (3)에 의해 $n \mid 2j$이면 $(\mathbb{C}^2, \rho_j)$는 기약이 아니고, (4)의 (iii)에 의해 유도 표현은 이것과 동형이므로 기약이 아닙니다. 예를 들어 $j = 0$이면 $\theta_0 = u_{\langle r \rangle}$이고, (3)에 의해 유도 표현은 잉여류 두 개 위의 순열 표현입니다.
:::

:::check[(5)에서 $\theta$ 대신 $a^k$에서 $(-1)^k$인 1차원 지표를 유도하면 어떻게 되는가?]
같은 계산으로 값은 $a^k$에서 $(-1)^k + (-1)^{-k} = 2(-1)^k$, $a^k b$에서 $0$입니다. 이것은 사원수군의 지표표의 $\lambda_{-1,1} + \lambda_{-1,-1}$이고 $\eta$가 아닙니다. 그래서 유도 표현은 두 $1$차원 표현의 직합과 동형이고 기약이 아닙니다.
:::
