---
title: S₃ 의 지표표
title_en: Character Table of S₃
aliases: [S3 의 지표표, 대칭군 S₃ 의 지표표, S₃ 의 기약 지표, character table of S3, character table of the symmetric group on three letters]
kind: proposition
field: group-theory
msc: ["20C15", "20C30"]
level: undergrad
summary: 세 문자의 대칭군 S₃ 의 켤레류는 항등치환, 세 호환, 길이 3 인 두 순환치환의 셋이고, 기약 지표는 자명한 지표, 부호, 순열 지표에서 자명한 지표를 뺀 2차원 지표의 셋이다. 차원의 제곱의 합 1 + 1 + 4 = 6 으로 이것이 전부임을 확인하고 지표표를 적는다.
requires: [set, finite-set, number-of-elements-is-unique, injective-surjective-bijective, group, order-of-an-element, complex-field, symmetric-group, order-of-symmetric-group, cycle-permutation, alternating-group, conjugacy-class, stabilizer-and-fixed-points, permutation-representation, representation-of-a-group, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, regular-representation-decomposition, orthogonality-of-irreducible-characters, column-orthogonality, linear-characters, twisting-by-a-linear-character, doubly-transitive-actions]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, 11.4절 Exercises on Character Table, Exercise 11.20 (p.52); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.6 (p.57); 19장 Fröbenius Reciprocity, Exercise 19.7 (p.89)"
    checked: original
    note: "출처 Example 12.6(p.57)은 S₃ 의 원소 여섯을 적고, 1차원 표현이 자명한 표현과 부호 표현이라는 것을 이미 안다고 한 뒤 6 = 1 + 1 + n₃² 에서 n₃ = 2 를 얻는다. 셋째 지표의 (12), (123) 에서의 값 a, b 는 앞의 두 지표와의 내적이 0 이라는 두 식 3a + 2b = −2, −3a + 2b = −2 를 풀어 a = 0, b = −1 로 구하고, 열의 대표 1, (12), (123) 과 켤레류의 크기 1, 3, 2 를 적은 표를 준다. Exercise 19.7(p.89)은 열 1, (12), (123) 에서 값이 2, 0, −1 인 S₃ 의 지표 φ 를 적고 S₄ 로 유도하게 하는데, φ 가 이 항목의 χ 이다. 이 항목은 셋째 지표를 내적의 식으로 구하지 않고 순열 표현에서 자명한 표현을 뺀 것의 값(고정점의 개수 − 1)으로 직접 적는다. Exercise 11.20(p.52)은 두 원소가 켤레인 것은 정확히 모든 (기약) 지표의 값이 같을 때라는 것을 보이게 하는데, 예 'χ의 값으로 켤레를 판정하기' 가 S₃ 에서 χ 하나로 같은 판정을 한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 2번 (p.35); 3.8절 Character tables, examples (p.40); 3.9절 Computing tensor product multiplicities using character tables, Example 3.16 (p.42)"
    checked: original
    note: "출처 3.3절 2번(p.35)은 Sₙ 의 켤레류가 순환 분해의 꼴로 정해지므로 S₃ 의 켤레류가 셋이고, 기약 표현의 차원의 제곱의 합이 6 이므로 1차원 둘과 2차원 하나라고 한다. 2차원 표현은 꼭짓점을 (cos 120°, sin 120°) 등에 둔 정삼각형의 대칭으로 행렬을 적고, ρ((12)) 의 고유벡터와 ρ((123)) 의 고유벡터가 다르다는 것으로 기약성을 보인다. 3.8절(p.40)은 열 Id, (12), (123), 크기 1, 3, 2, 행 C+, C−, C2 의 표를 적고 \"It is obtained by explicitly computing traces in the irreducible representations\" 라고 한다. 이 항목의 (2)의 표가 이 표와 같다. 이 항목은 2차원 표현을 행렬 대신 합이 0 인 함수의 공간으로 실현한다. Example 3.16(p.42)은 S₃ 의 기약 표현의 텐서곱의 표에서 C− ⊗ C2 = C2 라고 적는데, 반례 'S₃에서는 부호를 곱해도 χ가 그대로이다' 와 같은 결론이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(Singh 12.11·12.12 의 출처 주장 대조, S₄ 의 θ 의 상과 핵을 진술 (2)로 올림)"
added: 2026-12-15
---

:::statement
$S_3$, 항등치환 $i$와 곱 $\sigma\tau = \sigma \circ \tau$는 [[symmetric-group|대칭군]], 호환과 순환치환 $(a\ b)$, $(a\ b\ c)$는 [[cycle-permutation|순환치환]], $A_3$은 [[alternating-group|교대군]]의 (4)의 것이다. 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]], 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], $u_G$는 [[character-of-a-representation|표현의 지표]], $\operatorname{sgn}$은 [[linear-characters|1차원 지표]]의 (6)의 것이다. $X = \{1, 2, 3\}$이라 하고, 순열 표현 $(\mathbb{C}^X, \rho_X)$는 [[permutation-representation|순열 표현과 정칙 표현]], 고정점 전체 $X^\sigma$는 [[stabilizer-and-fixed-points|안정자와 고정점]]의 것이며, $S_3$은 $\sigma \cdot x = \sigma(x)$로 $X$에 작용한다.

1. (켤레류) $T = \{(1\ 2), (1\ 3), (2\ 3)\}$, $C = \{(1\ 2\ 3), (1\ 3\ 2)\}$라 하면 $S_3$의 켤레류는 정확히 $\{i\}$, $T$, $C$의 셋이고, 원소의 개수는 차례로 $1$, $3$, $2$이다. 곧 $\mathcal{K} = \{\{i\}, T, C\}$이고 $|\mathcal{K}| = 3$이다.
2. (기약 지표) $\chi = \chi_{\rho_X} - u_{S_3}$이라 하면
   $$
   \operatorname{Irr}(S_3) = \{u_{S_3},\ \operatorname{sgn},\ \chi\}
   $$
   이고, 이 셋은 서로 다르며 $d_{u_{S_3}} = d_{\operatorname{sgn}} = 1$, $d_\chi = 2$이다. $\chi(\sigma) = \iota(|X^\sigma| - 1)$이다. 지표표의 값은 다음과 같다(열은 켤레류, 괄호 안은 그 원소의 개수이다).

   | | $\{i\}$ $(1)$ | $T$ $(3)$ | $C$ $(2)$ |
   |---|---|---|---|
   | $u_{S_3}$ | $1$ | $1$ | $1$ |
   | $\operatorname{sgn}$ | $1$ | $-1$ | $1$ |
   | $\chi$ | $2$ | $0$ | $-1$ |
:::

:::english
$S_3$, the identity permutation $i$, transpositions and cycles, $A_3$, conjugacy classes $\operatorname{cl}(a)$, the set $\mathcal{K}$ of conjugacy classes, $\operatorname{Irr}(G)$ and the character table, $d_\chi$, $u_G$, and $\operatorname{sgn}$ are those of the corresponding entries. Let $X = \{1, 2, 3\}$, with the permutation representation $(\mathbb{C}^X, \rho_X)$ and fixed-point sets $X^\sigma$, where $S_3$ acts on $X$ by $\sigma \cdot x = \sigma(x)$.

1. (Conjugacy classes) With $T = \{(1\ 2), (1\ 3), (2\ 3)\}$ and $C = \{(1\ 2\ 3), (1\ 3\ 2)\}$, the conjugacy classes of $S_3$ are exactly $\{i\}$, $T$, $C$, with $1$, $3$, $2$ elements respectively. Thus $\mathcal{K} = \{\{i\}, T, C\}$ and $|\mathcal{K}| = 3$.
2. (Irreducible characters) With $\chi = \chi_{\rho_X} - u_{S_3}$, we have $\operatorname{Irr}(S_3) = \{u_{S_3}, \operatorname{sgn}, \chi\}$; these three are distinct, $d_{u_{S_3}} = d_{\operatorname{sgn}} = 1$ and $d_\chi = 2$, and $\chi(\sigma) = \iota(|X^\sigma| - 1)$. The values of the character table are: $u_{S_3}$: $1, 1, 1$; $\operatorname{sgn}$: $1, -1, 1$; $\chi$: $2, 0, -1$ on $\{i\}$, $T$, $C$.
:::

## 직관

지표는 켤레류 위에서 상수이므로, $S_3$의 지표표를 적는 일은 "켤레류 셋 위의 값"을 적는 일입니다. 켤레류는 순환치환의 모양(아무것도 움직이지 않는 것, 두 점을 바꾸는 것, 세 점을 돌리는 것)으로 갈리고, 기약 지표의 개수도 셋입니다.

셋 가운데 둘은 이미 압니다. 모든 원소에서 $1$인 자명한 지표와, 홀치환에서 $-1$인 부호입니다. 남은 하나는 세 점 위의 순열 표현에서 나옵니다. 세 사람이 자리를 바꿀 때 "제자리에 앉은 사람의 수"가 순열 표현의 지표이고, 여기서 모두가 함께 움직이는 부분(자명한 표현)을 빼면 나머지 $2$차원이 남습니다. 그래서 셋째 지표의 값은 고정점의 개수에서 $1$을 뺀 $2$, $0$, $-1$입니다. 차원의 제곱의 합이 $1 + 1 + 4 = 6 = |S_3|$이므로 더 찾을 것이 없습니다.

## 증명

:::idea
(1)은 켤레류가 같은 길이의 순환치환 전체라는 것과 켤레인 원소의 위수가 같다는 것으로 원소 여섯을 나눕니다. (2)는 세 기약 지표를 앞 단원의 진술에서 하나씩 얻고, 차원의 제곱의 합으로 그것이 전부임을 확인합니다.
:::

:::hint
- 길이 $k$인 순환치환의 켤레류가 길이 $k$인 순환치환 전체라는 것은 [[conjugacy-class|켤레류]]의 (6)입니다.
- 셋째 지표가 기약이라는 것은 [[doubly-transitive-actions|이중 추이적 작용과 기약 표현]]의 (5)와 (4)입니다.
:::

:::proof
**1의 증명.** [[alternating-group|교대군]]의 (7)에 의해 $S_3$의 원소는 서로 다른 여섯 원소 $i$, $(1\ 2\ 3)$, $(1\ 3\ 2)$, $(1\ 2)$, $(1\ 3)$, $(2\ 3)$이다. [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}(i) = \{i\}$이다. [[cycle-permutation|순환치환]]의 (4)에 의해 $T$의 원소는 위수가 $2$, $C$의 원소는 위수가 $3$이고, $i$의 위수는 $1$이다.

$T$의 원소는 모두 길이 $2$인 순환치환이므로 켤레류의 (6)에 의해 $T \subseteq \operatorname{cl}((1\ 2))$이다. 켤레류의 (4)에 의해 $\operatorname{cl}((1\ 2))$의 원소의 위수는 $2$이므로 $i$와 $C$의 원소는 $\operatorname{cl}((1\ 2))$에 들지 않는다. 따라서 $\operatorname{cl}((1\ 2)) = T$이다. 같은 방법으로 $C$의 두 원소는 길이 $3$인 순환치환이므로 $C \subseteq \operatorname{cl}((1\ 2\ 3))$이고, 위수가 $3$이 아닌 $i$와 $T$의 원소는 들지 않으므로 $\operatorname{cl}((1\ 2\ 3)) = C$이다. 켤레류의 (1)에 의해 켤레류 전체는 $S_3$의 분할이고, $\{i\}$, $T$, $C$의 합집합이 $S_3$이므로 켤레류는 이 셋뿐이다.

**2의 증명.** [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $u_{S_3} \in \operatorname{Irr}(S_3)$이다. $X$에 서로 다른 두 원소가 있으므로 [[linear-characters|1차원 지표]]의 (6)에 의해 $\operatorname{sgn} \in \operatorname{Irr}(S_3)$이고 $\operatorname{sgn} \ne u_{S_3}$이다. 그 (3)에 의해 둘의 $d$는 $1$이다. 교대군의 (1)에 의해 $A_3$은 $\operatorname{sgn}$의 핵이고 그 (4)에 의해 $A_3 = \{i\} \cup C$이며, 그 (7)에 의해 $T$는 홀치환 전체이다. 따라서 $\operatorname{sgn}$은 $\{i\}$와 $C$에서 $1$, $T$에서 $-1$이다.

[[doubly-transitive-actions|이중 추이적 작용과 기약 표현]]의 (5)에 의해 $S_X$의 $X$ 위의 작용에서 그 (4)의 결론이 성립한다. 곧 $\chi \in \operatorname{Irr}(S_3)$이고 $d_\chi = |X| - 1 = 2$이며 $\chi(\sigma) = \iota(|X^\sigma| - 1)$이다. [[stabilizer-and-fixed-points|안정자와 고정점]]의 (5)의 (ii)에 의해 $X^\sigma = X - \operatorname{supp} \sigma$이고, 순환치환의 (2)에 의해 $(1\ 2)$의 받침은 $\{1, 2\}$, $(1\ 2\ 3)$의 받침은 $X$이다. 따라서 $|X^{i}| = 3$, $|X^{(1\ 2)}| = 1$, $|X^{(1\ 2\ 3)}| = 0$이고 $\chi$의 값은 차례로 $2$, $0$, $-1$이다. [[character-of-a-representation|표현의 지표]]의 (2)에 의해 지표는 켤레류 위에서 상수이므로 이것이 $\{i\}$, $T$, $C$ 위의 값이다.

$\chi(i) = 2$와 $u_{S_3}(i) = \operatorname{sgn}(i) = 1$이 다르므로 세 지표는 서로 다르다. 그 $d$의 제곱의 합은 $1 + 1 + 4 = 6$이고, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_3| = 6$이다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)를 $A = \{u_{S_3}, \operatorname{sgn}, \chi\}$에 쓰면 $A = \operatorname{Irr}(S_3)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 지표표의 행과 열의 직교 확인]
(1)의 크기와 (2)의 값으로 [[class-function|류함수와 그 내적]]의 (5)를 쓰면
$$
\begin{aligned}
\langle \chi, \chi \rangle_{S_3} &= \tfrac{1}{6}(4 + 0 + 2) = 1, \\
\langle \chi, \operatorname{sgn} \rangle_{S_3} &= \tfrac{1}{6}(2 + 0 - 2) = 0
\end{aligned}
$$
이고, $\langle \chi, u_{S_3} \rangle_{S_3} = \frac{1}{6}(2 + 0 - 2) = 0$입니다. 열 $T$에서 세 행의 값의 제곱의 합은 $1 + 1 + 0 = 2$이고, [[column-orthogonality|열 직교 관계]]의 (2)에 의해 이 값은 $(1\ 2)$의 중심화 부분군의 원소의 개수입니다. 실제로 그 부분군은 $\{i, (1\ 2)\}$입니다. 같은 표를 다른 길로 구한 것이 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 예 'S₃의 세 기약 지표'와 [[regular-representation-decomposition|정칙 표현의 분해]]의 예 'S₃의 기약 지표를 차원의 제곱의 합으로 확정하기', [[column-orthogonality|열 직교 관계]]의 예 '열 직교 관계로 S₃의 2차원 기약 지표의 값 구하기'입니다.
:::

:::example[χ의 값으로 켤레를 판정하기]
(2)의 표에서 세 열은 모두 서로 다릅니다. 예컨대 $\chi$의 값만 보아도 $\{i\}$, $T$, $C$에서 $2$, $0$, $-1$로 서로 다르므로, $S_3$의 두 원소가 켤레인 것은 정확히 $\chi$의 값이 같을 때입니다. 이를테면 $(1\ 3)$과 $(2\ 3)$은 $\chi$의 값이 둘 다 $0$이므로 켤레이고, $(1\ 2\ 3)$과 $(1\ 3)$은 $-1 \ne 0$이므로 켤레가 아닙니다.
:::

:::counterexample[S₃에서는 부호를 곱해도 χ가 그대로이다]
[[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 (5)에 의해 $\operatorname{sgn} \cdot \chi$도 기약 지표인데, 그 값은 $2 \cdot 1$, $0 \cdot (-1)$, $(-1) \cdot 1$로 $2$, $0$, $-1$이라 $\chi$ 자신입니다. $\chi$가 $T$에서 $0$이기 때문입니다. 그래서 $S_3$에서는 1차원 지표를 곱하는 방법으로 넷째 기약 지표가 생기지 않습니다. 원소가 넷인 집합의 대칭군에서는 같은 방법이 새 기약 지표를 줍니다. 순열 지표에서 자명한 지표를 뺀 $3$차원 기약 지표가 호환에서 $0$이 아니기 때문입니다.
:::

## 역사와 맥락

Singh 의 강의록은 자명한 표현과 부호 표현을 안다고 한 뒤 차원의 제곱의 합으로 셋째 표현의 차원 $2$를 얻고, 셋째 지표의 값을 앞의 두 지표와의 직교 관계로 풀어 이 표를 얻습니다. Etingof 등의 교재는 같은 표를 정삼각형의 대칭으로 실현한 $2$차원 표현의 대각합을 계산해 얻습니다.

## 확인 질문

:::check[$\chi((1\ 3\ 2))$는 무엇인가?]
$(1\ 3\ 2) \in C$이고 세 점을 모두 움직이므로 고정점이 없습니다. 따라서 $\chi((1\ 3\ 2)) = 0 - 1 = -1$로 $\chi((1\ 2\ 3))$과 같습니다. 둘이 켤레이므로 지표의 값이 같아야 한다는 것과 맞습니다.
:::

:::check[$S_3$의 기약 지표의 $T$ 위의 값의 합은 무엇인가?]
$1 + (-1) + 0 = 0$입니다. 차원을 곱해 더한 $1 \cdot 1 + 1 \cdot (-1) + 2 \cdot 0$도 $0$인데, 이쪽은 $g \ne e$이면 $\sum_\chi \chi(e)\chi(g) = 0$이라는 [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)가 늘 보장하는 것입니다. 차원을 곱하지 않은 합이 $0$인 것은 이 열에서 그렇게 된 것입니다.
:::
