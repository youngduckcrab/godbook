---
title: 지표표가 같은 두 군
title_en: Two Groups with the Same Character Table
aliases: [D₄ 와 Q₈ 의 지표표, D4 와 Q8 의 지표표가 같다, 지표표는 군을 정하지 않는다, 지표표가 같지만 동형이 아닌 군, D4 and Q8 have the same character table, character table does not determine the group]
kind: proposition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 이면체군 D₄ 와 사원수군 Q₈ 은 동형이 아니지만, 켤레류 사이의 크기를 지키는 전단사와 기약 지표 사이의 전단사로 두 지표표를 맞추면 모든 칸의 값이 같다. 지표표만으로는 유한군을 동형인 것까지 정할 수 없다.
requires: [set, finite-set, number-of-elements-is-unique, injective-surjective-bijective, group, order-of-an-element, group-isomorphism, conjugacy-class, complex-field, roots-of-unity, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, quaternion-group, character-of-a-representation, class-function, irreducible-characters, regular-representation-decomposition, linear-characters, linear-characters-and-commutator-subgroup, character-table-of-dihedral-groups, character-table-of-quaternion-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, 11.3절 Artin-Wedderburn Decomposition, Exercise 11.14, Exercise 11.15, Exercise 11.16 (p.52); 12장 Examples, Proposition 12.1 뒤의 Warning (p.56); 12.2절 Character Table of Some Groups, Example 12.7 (pp.57–58), Example 12.8 (p.58); 21장, 21.1절 Representations of groups of order pq and p3, 21.1.2절 Groups of order p3 (p.99)"
    checked: original
    note: "출처 Proposition 12.1 바로 뒤의 Warning(p.56)은 \"If the character table of two groups are the same that does not imply that the groups are isomorphic. Look at the character tables of Q8 and D4\" 라고 하고, 위수 p³ 인 아벨군이 아닌 두 군이 모두 같은 지표표를 가진다고 적은 뒤 \"(find a reference for this)\" 를 붙인다. 이 항목은 '지표표가 같다' 를 켤레류 사이의 크기를 지키는 전단사와 기약 지표 사이의 전단사로 진술한다. Example 12.8(p.58)은 D₄ = ⟨r, s | r⁴ = 1 = s², rs = sr⁻¹⟩ 의 교환자 부분군이 {1, r²} = Z(D₄) 이고 D₄/Z(D₄) ≅ ℤ/2ℤ × ℤ/2ℤ 라 1차원 표현이 넷이라고 한 뒤 \"We also observe that the character table is the same as Q8\" 라고 하고, 열 1, r², r, s, sr 와 크기 1, 1, 2, 2, 2 의 표를 적는다. 그 표의 값은 Example 12.7(pp.57–58)의 Q₈ 의 표(열 1, −1, i, j, k)와 칸마다 같다. 출처의 열 sr 는 이 항목의 켤레류 {rs, r³s} 의 원소이다(sr = r⁻¹s = r³s). 21.1.2절(p.99)은 위수 p³ 인 아벨군이 아닌 군이 p = 2 이면 D₄ 이거나 Q₈ 이고 그 지표표는 이미 보았다고 적는다. 이 항목의 (3)은 사원수군 항목의 (7)을 인용하고, 반례 'D₄와 Q₈의 위수가 2인 원소'가 그 까닭을 원소의 위수로 보인다. Exercise 11.14–11.16(p.52)은 ℝ[Q₈] ≅ ℝ × ℝ × ℝ × ℝ × H(H 는 실사원수 대수), ℝ[D₄] ≅ ℝ × ℝ × ℝ × ℝ × M₂(ℝ), ℂ[Q₈] ≅ ℂ[D₄] ≅ ℂ⁴ × M₂(ℂ) 를 보이게 한다. 같은 두 군이 복소수 위의 군대수로는 같은 꼴이고 실수 위에서는 다른 꼴이라는 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8절 Character tables, examples, Example 3.15 (p.41); 3.10절 Problems, Problem 3.17 (p.43); 4.1절 Frobenius-Schur indicator, Example 4.2, Theorem 4.4 (pp.47–48)"
    checked: original
    note: "출처 Example 3.15(p.41)는 Q₈ 의 지표표(열 1, −1, i, j, k, 크기 1, 1, 2, 2, 2)를 적는다. 출처 3.8절이 지표표를 적는 군은 S₃, A₄, Q₈, S₄, A₅ 이고, Problem 3.17(p.43)이 정 N각형의 대칭군의 기약 표현을 모두 구하게 한다. 이 항목은 두 표를 나란히 놓은 것이다. 4.1절의 Example 4.2(p.47)는 Q₈ 의 2차원 기약 표현이 quaternionic type 이라 하고, Theorem 4.4(pp.47–48)는 위수가 2 이하인 원소(involutions)의 개수가 real type 인 기약 표현의 차원의 합에서 quaternionic type 인 것의 차원의 합을 뺀 것이라고 증명하며 그 증명은 χ_V(g²) 의 합을 쓴다. 반례 'D₄와 Q₈의 위수가 2인 원소' 가 다루는, 지표표의 값만으로는 읽히지 않는 위수가 2인 원소의 개수와 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(Singh 12.11·12.12 의 출처 주장 대조, S₄ 의 θ 의 상과 핵을 진술 (2)로 올림)"
added: 2026-12-15
---

:::statement
$D_4$는 [[dihedral-group|이면체군]]에서 $n = 4$로 둔 것이고, 그 원소 $r$, $s$와 켤레류는 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 것이다. $\varepsilon$, $\delta$, $\psi_1$은 [[character-table-of-dihedral-groups|이면체군의 지표표]]에서 $n = 4$로 둔 것이다. $Q_8$, $a$, $b$, $\lambda_{\alpha,\beta}$, $\eta$는 [[quaternion-group|사원수군]]과 [[character-table-of-quaternion-group|사원수군의 지표표]]의 것이다. 두 군의 항등원을 모두 $e$로 쓴다. 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]]의 것이고, 이 항목에서는 두 군의 것을 $\mathcal{K}_{D_4}$, $\mathcal{K}_{Q_8}$로 구별한다. $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 동형 $\cong$은 [[group-isomorphism|군 동형사상]]의 것이다.

1. (켤레류의 대응) $\mathcal{K}_{D_4}$는 $\{e\}$, $\{r^2\}$, $\{r, r^3\}$, $\{s, r^2 s\}$, $\{rs, r^3 s\}$의 다섯 원소로 이루어진다. 이 다섯을 차례로 $\{e\}$, $\{a^2\}$, $\{a, a^3\}$, $\{b, a^2 b\}$, $\{ab, a^3 b\}$로 보내는 함수 $\beta : \mathcal{K}_{D_4} \to \mathcal{K}_{Q_8}$은 전단사이고, 모든 $C \in \mathcal{K}_{D_4}$에서 $|\beta(C)| = |C|$이다.
2. (기약 지표의 대응) $u_{D_4}$, $\varepsilon$, $\delta$, $\varepsilon\delta$, $\psi_1$을 차례로 $\lambda_{1,1}$, $\lambda_{1,-1}$, $\lambda_{-1,1}$, $\lambda_{-1,-1}$, $\eta$로 보내는 함수 $\alpha : \operatorname{Irr}(D_4) \to \operatorname{Irr}(Q_8)$은 전단사이다. 모든 $\chi \in \operatorname{Irr}(D_4)$와 모든 $C \in \mathcal{K}_{D_4}$에서, $Q_8$의 지표표의 $(\alpha(\chi), \beta(C))$에서의 값은 $D_4$의 지표표의 $(\chi, C)$에서의 값과 같다. 특히 $d_{\alpha(\chi)} = d_\chi$이다.
3. (동형이 아니다) $D_4 \cong Q_8$이 아니다.

곧 두 유한군의 켤레류 사이와 기약 지표 사이에 (1), (2)와 같은 전단사가 있어도, 두 군은 동형이 아닐 수 있다.
:::

:::english
$D_4$ is the dihedral group with $n = 4$, with its elements $r$, $s$ and its conjugacy classes; $\varepsilon$, $\delta$, $\psi_1$ are those of the entry on character tables of dihedral groups with $n = 4$; $Q_8$, $a$, $b$, $\lambda_{\alpha,\beta}$, $\eta$ are those of the entries on the quaternion group and its character table. Both identities are written $e$. We write $\mathcal{K}_{D_4}$ and $\mathcal{K}_{Q_8}$ for the sets of conjugacy classes; $\operatorname{Irr}(G)$, the character table, $d_\chi$ and $\cong$ are those of the corresponding entries.

1. (Matching conjugacy classes) $\mathcal{K}_{D_4}$ consists of the five classes $\{e\}$, $\{r^2\}$, $\{r, r^3\}$, $\{s, r^2 s\}$, $\{rs, r^3 s\}$. The function $\beta : \mathcal{K}_{D_4} \to \mathcal{K}_{Q_8}$ sending them in order to $\{e\}$, $\{a^2\}$, $\{a, a^3\}$, $\{b, a^2 b\}$, $\{ab, a^3 b\}$ is a bijection with $|\beta(C)| = |C|$ for all $C \in \mathcal{K}_{D_4}$.
2. (Matching irreducible characters) The function $\alpha : \operatorname{Irr}(D_4) \to \operatorname{Irr}(Q_8)$ sending $u_{D_4}$, $\varepsilon$, $\delta$, $\varepsilon\delta$, $\psi_1$ in order to $\lambda_{1,1}$, $\lambda_{1,-1}$, $\lambda_{-1,1}$, $\lambda_{-1,-1}$, $\eta$ is a bijection. For all $\chi \in \operatorname{Irr}(D_4)$ and $C \in \mathcal{K}_{D_4}$, the value of the character table of $Q_8$ at $(\alpha(\chi), \beta(C))$ equals the value of the character table of $D_4$ at $(\chi, C)$. In particular $d_{\alpha(\chi)} = d_\chi$.
3. (Not isomorphic) $D_4$ and $Q_8$ are not isomorphic.

Thus two finite groups may be non-isomorphic even when there are bijections between their conjugacy classes and between their irreducible characters as in (1) and (2).
:::

## 직관

지표표는 "켤레류마다, 기약 표현마다 대각합이 얼마인가"만 기록합니다. $D_4$와 $Q_8$은 둘 다 원소가 여덟이고, 중심이 원소 둘이며, 중심으로 나눈 몫이 원소 넷인 아벨군이라 1차원 지표가 넷이고, 나머지 하나가 $2$차원입니다. 이 뼈대가 같고, 실제로 계산하면 표의 칸들이 모두 같은 값으로 채워집니다.

그런데 두 군은 다릅니다. $D_4$에는 위수가 $2$인 원소(정사각형의 반사와 반 바퀴 회전)가 다섯이지만, $Q_8$에는 하나뿐입니다. 같은 성적표를 받은 두 학생이 같은 사람은 아닌 것처럼, 지표표는 군에 대한 많은 정보를 담지만 군을 통째로 정하지는 못합니다. 원소의 제곱이 어디로 가는지 같은 정보는 지표표만으로는 정해지지 않습니다. $D_4$와 $Q_8$이 그 예입니다.

## 증명

:::idea
두 군의 켤레류와 기약 지표는 앞의 두 항목이 이미 모두 적었습니다. (1)과 (2)는 그 두 목록과 표를 나란히 놓고 칸마다 비교하는 것이고, (3)은 사원수군 항목의 진술입니다.
:::

:::proof
**1의 증명.** [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (5)의 (ii)를 $n = 4 = 2 \cdot 2$, $q = 2$에 쓰면 $D_4$의 켤레류는 $\{e\}$, $\{r^2\}$, $\{r, r^{-1}\}$, $\operatorname{cl}(s)$, $\operatorname{cl}(rs)$의 다섯이고 서로 다르다. [[dihedral-group|이면체군]]의 (3)에 의해 $r^{-1} = r^3$이고, 이면체군의 중심과 켤레류의 (3)의 (iii)에 의해 $\operatorname{cl}(s) = \{s, r^2 s\}$, $\operatorname{cl}(rs) = \{rs, r^3 s\}$이다. 원소의 개수는 차례로 $1$, $1$, $2$, $2$, $2$이다.

[[character-table-of-quaternion-group|사원수군의 지표표]]의 (1)에 의해 $Q_8$의 켤레류는 $\beta$의 값으로 적은 다섯이고 서로 다르며, 원소의 개수는 차례로 $1$, $1$, $2$, $2$, $2$이다. 따라서 $\beta$는 서로 다른 다섯 원소를 서로 다른 다섯 원소로 보내는 함수이므로 단사이고, 공역의 원소가 모두 값으로 나타나므로 전사이며, 크기를 지킨다.

**2의 증명.** [[character-table-of-dihedral-groups|이면체군의 지표표]]의 (5)의 (ii)를 $q = 2$에 쓰면 $\operatorname{Irr}(D_4) = \{u_{D_4}, \varepsilon, \delta, \varepsilon\delta, \psi_1\}$이고 이 다섯은 서로 다르다. 사원수군의 지표표의 (4)에 의해 $\operatorname{Irr}(Q_8)$은 $\alpha$의 값으로 적은 서로 다른 다섯이다. 따라서 (1)과 같은 이유로 $\alpha$는 전단사이다.

이면체군의 지표표의 (6)의 $n = 2q$인 표에 $q = 2$, $k = 1$, $j = 1$을 넣는다. [[roots-of-unity|1 의 거듭제곱근]]의 (2), (5)에 의해 $\omega_4$는 $\mu_4 = \{1, i, -1, -i\}$의 위수가 $4$인 원소이므로 $i$이거나 $-i$이고, 어느 쪽이든 $\omega_4^{-1} = -\omega_4$이므로 $\psi_1(r) = \omega_4 + \omega_4^{-1} = 0$이다. $(-1)^2 = 1$이므로 켤레류 $\{e\}$, $\{r^2\}$, $\{r, r^3\}$, $\{s, r^2 s\}$, $\{rs, r^3 s\}$ 위의 값은
$$
\begin{aligned}
u_{D_4} &: 1,\ 1,\ 1,\ 1,\ 1, \\
\varepsilon &: 1,\ 1,\ 1,\ -1,\ -1, \\
\delta &: 1,\ 1,\ -1,\ 1,\ -1, \\
\varepsilon\delta &: 1,\ 1,\ -1,\ -1,\ 1, \\
\psi_1 &: 2,\ -2,\ 0,\ 0,\ 0
\end{aligned}
$$
이다. 사원수군의 지표표의 (4)의 표에서 $\lambda_{1,1}$, $\lambda_{1,-1}$, $\lambda_{-1,1}$, $\lambda_{-1,-1}$, $\eta$의 켤레류 $\{e\}$, $\{a^2\}$, $\{a, a^3\}$, $\{b, a^2 b\}$, $\{ab, a^3 b\}$ 위의 값은 차례로 위의 다섯 줄과 같다. [[irreducible-characters|기약 지표 전체]]의 지표표의 정의에 의해 이것이 (2)의 등식이다. $C = \{e\}$에서 같은 값을 주므로 그 (4)에 의해 $d_{\alpha(\chi)} = d_\chi$이다.

**3의 증명.** [[quaternion-group|사원수군]]의 (7)이다. $\blacksquare$
:::

## 예시와 반례

:::counterexample[D₄와 Q₈의 위수가 2인 원소]
[[dihedral-group|이면체군]]의 (6)에 의해 $D_4$에서 위수가 $2$인 원소는 반사 넷과 $r^2$의 다섯이고, [[quaternion-group|사원수군]]의 (4)에 의해 $Q_8$에서 위수가 $2$인 원소는 $a^2$ 하나뿐입니다. 동형사상은 위수를 지키므로 이 개수의 차이가 (3)의 한 가지 까닭입니다. 반면 지표표의 칸은 모두 같으므로, 위수가 $2$인 원소의 개수는 지표표의 값만으로 읽히지 않습니다. $D_4$의 켤레류 $\{s, r^2 s\}$와 $Q_8$의 켤레류 $\{b, a^2 b\}$는 표에서 같은 열이지만 원소의 위수는 $2$와 $4$입니다.
:::

:::example[지표표에서 읽히는 것]
지표표에서 다음은 두 군 모두 똑같이 읽힙니다. 첫째, 열 $\{e\}$의 값의 제곱의 합 $1 + 1 + 1 + 1 + 4 = 8$이 군의 원소의 개수입니다([[regular-representation-decomposition|정칙 표현의 분해]]의 (2)). 둘째, [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (6)에 의해 교환자 부분군은 모든 1차원 지표의 값이 $1$인 원소 전체이고, 표에서 그것은 열 $\{e\}$와 $\{r^2\}$, 또는 $\{e\}$와 $\{a^2\}$입니다. 곧 두 군의 교환자 부분군은 각각 $\{e, r^2\}$와 $\{e, a^2\}$로 원소가 둘입니다.
:::

## 역사와 맥락

Singh 의 강의록은 지표표의 성질을 나열한 뒤 "두 군의 지표표가 같아도 두 군이 동형인 것은 아니다"라고 경고하며 $Q_8$과 $D_4$를 보라고 하고, 이면체군 $D_4$의 예에서 그 표가 $Q_8$의 표와 같다는 것을 관찰합니다. 같은 경고에서 원소가 $p^3$개($p$는 소수)인 아벨군이 아닌 두 군이 모두 같은 지표표를 가진다고 적고, 그 근거는 참고문헌을 찾으라고 남깁니다. 이 항목은 그 일반적인 사실을 다루지 않습니다.

## 확인 질문

:::check[(2)의 $\alpha$ 말고 다른 전단사로도 두 표를 맞출 수 있는가?]
있습니다. 예컨대 세 행 $\varepsilon$, $\delta$, $\varepsilon\delta$와 세 열 $\{r, r^3\}$, $\{s, r^2 s\}$, $\{rs, r^3 s\}$는 함께 돌려도 표가 맞으므로, $\beta$가 $\{s, r^2 s\}$를 $\{a, a^3\}$으로, $\{r, r^3\}$을 $\{b, a^2 b\}$로 보내고 $\alpha$가 $\varepsilon$을 $\lambda_{-1,1}$로, $\delta$를 $\lambda_{1,-1}$로 보내도 모든 칸이 같습니다. 다만 열 $\{e\}$와 $\{r^2\}$는 $\psi_1$의 값이 $2$와 $-2$로 달라 서로 바꿀 수 없습니다.
:::

:::check[$D_4$와 $Q_8$의 지표표에서 중심을 읽을 수 있는가?]
읽을 수 있습니다. 원소가 하나인 켤레류가 중심의 원소이므로([[conjugacy-class|켤레류]]의 (3)), 크기가 $1$인 두 열 $\{e\}$, $\{r^2\}$ 또는 $\{e\}$, $\{a^2\}$가 중심이고 두 군 모두 중심의 원소가 둘입니다.
:::
