---
title: 제한한 지표
title_en: Restriction of Characters
aliases: [지표의 제한, 부분군으로 제한한 지표, 제한한 표현의 지표, restriction of characters, restricted character, restriction to a subgroup]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "유한군 G 의 표현을 부분군 H 로 제한한 표현의 지표는 G 의 지표를 H 로 제한한 함수이다. H 의 영이 아닌 표현마다 그 지표와 내적이 0 이 아닌 제한을 갖는 G 의 기약 지표가 있고, G 의 기약 지표를 H 로 제한해 H 의 기약 지표로 펼친 계수의 제곱의 합은 [G : H] 이하이며, 등호는 그 지표가 H 밖에서 모두 0 일 때뿐이다."
requires: [group, subgroup, lagrange-theorem, adding-or-removing-an-element, complex-field, complex-conjugate, modulus-of-complex-number, complex-inner-product-space, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, trace-of-linear-map-over-a-field, representation-of-a-group, representation-examples, permutation-representation, subrepresentation, complete-reducibility, irreducible-representation, character-of-a-representation, class-function, multiplicity-of-irreducible-representation, irreducible-characters, regular-representation-decomposition, linear-characters, character-table-of-s3]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.4 Restriction of a Representation (p.33); 14장 Restriction of a Representation, 장 첫머리, Example 14.1, Proposition 14.2, Theorem 14.3 (p.65–66)"
    checked: original
    note: "출처 7.4절(p.33)은 G 의 표현 (ρ, V) 를 H ↪ G → GL(V) 로 합성해 H 의 표현 ρ_H, ρ|_H, Res(ρ) 를 정의한다. 14장 첫머리(p.65)는 같은 것을 Res^G_H ρ 와 ρ|_H 로 적고 기약 표현을 제한해도 기약이 아닐 수 있다고 적으며, Example 14.1 은 이면체군의 2차원 기약 표현을 순환 부분군으로 제한해 보게 한다. 이 항목의 (1)의 첫 문장이 이 정의를 지표로 옮긴 것이다. Proposition 14.2(p.65)는 H 의 영이 아닌 지표 ψ 마다 ⟨Res χ, ψ⟩_H ≠ 0 인 G 의 기약 지표 χ 가 있다고 진술하고, 정칙 표현의 지표 χ_reg = Σ χ_i(1)χ_i 를 H 로 제한한 것과 ψ 의 내적이 |G|ψ(1)/|H| ≠ 0 이고 합의 항이 모두 0 이상이라는 것으로 증명한다. 이 항목의 (2)가 이것이고, 그 등식 Σ d_χ⟨χ|_H, χ_W⟩_H = [G : H]·dim W 는 출처의 증명 속 계산을 진술로 올린 것이다. Theorem 14.3(p.65–66)은 χ 가 G 의 기약 지표이고 Res χ = d_1ψ_1 + ⋯ + d_kψ_k(ψ_i 는 H 의 기약 지표 전체, d_i 는 정수)이면 Σ d_i² ≤ |G|/|H| 이고 등호는 정확히 H 밖의 모든 g 에서 χ(g) = 0 일 때라고 진술하고, ⟨χ, χ⟩ = 1 의 합을 H 위와 H 밖으로 나눠 증명한다. 이 항목의 (3)이 이것이다. 예시 '$S_3$의 2차원 기약 지표를 순환 부분군으로 제한하기' 는 Example 14.1 과 같은 발상이다(S₃ 는 원소가 6 개인 이면체군과 같은 꼴이고, 원소가 3 개인 부분군은 그 회전의 순환 부분군이다)."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.8절 Induced Representations, 절 첫머리 (p.54)"
    checked: original
    note: "출처 4.8절 첫머리(p.54)는 G 의 표현 V 를 부분군 H 로 제한한 표현 Res^G_H V 를 공간 V 와 작용 ρ_V|_H 로 정의한다. 이 항목은 이 제한을 표현의 예의 (5)의 (i)의 (V, ρ|_H) 로 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $H$는 $G$의 [[subgroup|부분군]]이다. $[G : H]$는 [[lagrange-theorem|라그랑주 정리]]의 것이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 부분군으로의 제한 $(V, \rho|_H)$는 [[representation-examples|표현의 예]]의 (5)의 (i), 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$와 $\chi_\rho$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]]의 것이다(군 $H$에서는 그 항목들을 $H$에 쓴 것). $f \in \mathbb{C}^G$를 $H$로 제한한 함수 $f|_H \in \mathbb{C}^H$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 함수의 제한이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다.

1. (제한한 표현의 지표) $(V, \rho)$가 $G$의 표현이면 $H$의 표현 $(V, \rho|_H)$의 지표는 $\chi_V|_H$이다. 곧 $\chi_{\rho|_H} = \chi_V|_H$이다. 따라서 $H$의 모든 표현 $(W, \sigma)$에 대하여 $\langle \chi_V|_H, \chi_W \rangle_H = \langle \chi_W, \chi_V|_H \rangle_H = \iota(m)$인 $0$ 이상인 정수 $m$이 있고, 모든 $\psi \in \operatorname{Irr}(H)$에서 $\langle \chi_V|_H, \psi \rangle_H = \iota(m_\psi)$인 $0$ 이상인 정수 $m_\psi$가 있으며
   $$
   \chi_V|_H = \sum_{\psi \in \operatorname{Irr}(H)} \langle \chi_V|_H, \psi \rangle_H\, \psi
   $$
   이다.
2. (제한이 $H$의 표현을 품는 기약 지표가 있다) $(W, \sigma)$가 $H$의 표현이면
   $$
   \begin{aligned}
   &\sum_{\chi \in \operatorname{Irr}(G)} d_\chi\, \langle \chi|_H, \chi_W \rangle_H \\
   &\quad = [G : H] \cdot \dim_{\mathbb{C}} W
   \end{aligned}
   $$
   이다. 따라서 $W \ne \{0_W\}$이면 $\langle \chi|_H, \chi_W \rangle_H \ne 0$인 $\chi \in \operatorname{Irr}(G)$가 있다. 특히 모든 $\psi \in \operatorname{Irr}(H)$에 대하여 $\langle \chi|_H, \psi \rangle_H \ne 0$인 $\chi \in \operatorname{Irr}(G)$가 있다.
3. (계수의 제곱의 합) $\chi \in \operatorname{Irr}(G)$이고, (1)로 $\psi \in \operatorname{Irr}(H)$마다 $\langle \chi|_H, \psi \rangle_H = \iota(m_\psi)$인 $0$ 이상인 정수를 $m_\psi$라 하자. 그러면 $\langle \chi|_H, \chi|_H \rangle_H = \iota\bigl(\sum_{\psi \in \operatorname{Irr}(H)} m_\psi^2\bigr)$이고
   $$
   \sum_{\psi \in \operatorname{Irr}(H)} m_\psi^2 \le [G : H]
   $$
   이다. 등호가 성립하는 것은 정확히 모든 $g \in G - H$에서 $\chi(g) = 0$일 때이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup; $[G : H]$ is the index. Representations, restriction $(V, \rho|_H)$ to a subgroup, irreducible representations, characters $\chi_V$, the inner product $\langle \cdot, \cdot \rangle_G$, $\operatorname{Irr}(G)$ and $d_\chi$ are those of the corresponding entries (applied to $H$ as well), and $f|_H$ is the restriction of a function $f \in \mathbb{C}^G$.

1. (Character of a restriction) If $(V, \rho)$ is a representation of $G$, the character of the representation $(V, \rho|_H)$ of $H$ is $\chi_V|_H$. Hence for every representation $(W, \sigma)$ of $H$, $\langle \chi_V|_H, \chi_W \rangle_H = \langle \chi_W, \chi_V|_H \rangle_H$ is a nonnegative integer; for every $\psi \in \operatorname{Irr}(H)$, $\langle \chi_V|_H, \psi \rangle_H$ is a nonnegative integer $m_\psi$, and $\chi_V|_H = \sum_{\psi \in \operatorname{Irr}(H)} \langle \chi_V|_H, \psi \rangle_H\, \psi$.
2. (Some irreducible character contains a given representation of $H$) If $(W, \sigma)$ is a representation of $H$, then $\sum_{\chi \in \operatorname{Irr}(G)} d_\chi \langle \chi|_H, \chi_W \rangle_H = [G : H] \cdot \dim_{\mathbb{C}} W$. Hence if $W \ne \{0_W\}$, there is $\chi \in \operatorname{Irr}(G)$ with $\langle \chi|_H, \chi_W \rangle_H \ne 0$; in particular, for every $\psi \in \operatorname{Irr}(H)$ there is $\chi \in \operatorname{Irr}(G)$ with $\langle \chi|_H, \psi \rangle_H \ne 0$.
3. (Sum of squares of the coefficients) Let $\chi \in \operatorname{Irr}(G)$ and let $m_\psi$ be the nonnegative integers of (1) for $\chi$. Then $\langle \chi|_H, \chi|_H \rangle_H = \sum_{\psi} m_\psi^2$ and $\sum_{\psi \in \operatorname{Irr}(H)} m_\psi^2 \le [G : H]$, with equality exactly when $\chi(g) = 0$ for every $g \in G - H$.
:::

## 직관

$G$의 표현을 $H$로 제한하면 공간은 그대로이고 작용하는 원소만 줄어듭니다. 대각합도 그대로이므로 지표는 $G$ 위의 함수를 $H$로 제한한 것입니다((1)). 작용하는 원소가 줄면 불변 부분공간은 늘 수 있으므로, $G$의 기약 표현을 제한하면 $H$의 기약 표현 여럿으로 쪼개질 수 있습니다.

얼마나 쪼개지는지를 (3)이 막습니다. $\langle \chi, \chi \rangle_G = 1$은 $|\chi|^2$의 $G$ 위의 평균이 $1$이라는 뜻입니다. 이 평균에서 $H$ 위의 몫만 떼어 내면 $H$ 위의 평균은 많아야 $[G : H]$배가 될 수 있고, $H$ 밖에서 $\chi$가 모두 $0$일 때 정확히 그만큼이 됩니다. $H$ 위의 평균이 계수의 제곱의 합이므로 계수의 제곱의 합이 $[G : H]$ 이하입니다.

(2)는 정칙 표현을 봅니다. 정칙 표현의 지표는 $e$ 밖에서 $0$이므로, 제한해도 $H$의 어떤 표현과도 내적이 $0$이 아닙니다. 정칙 표현은 모든 기약 지표를 $0$ 이상의 계수로 품으므로, 그 가운데 적어도 하나의 제한이 주어진 $H$의 표현과 내적이 $0$이 아니어야 합니다.

## 증명

:::idea
(1)은 대각합의 정의에서 바로 나오고, 나머지는 $H$에서의 [[irreducible-characters|기약 지표 전체]]의 (5)와 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]입니다. (2)는 정칙 표현의 지표를 두 가지로 써서 $\chi_W$와의 내적을 비교합니다. (3)은 $\langle \chi, \chi \rangle_G = 1$의 합을 $H$ 위와 $G - H$ 위로 나눕니다.
:::

:::hint[1단계]
(2)에서 $G$의 정칙 표현의 지표는 $e$에서 $|G|$, 나머지에서 $0$입니다. 이것을 $H$로 제한한 함수와 $\chi_W$의 내적은 한 항만 남습니다.
:::

:::hint[2단계]
(3)에서 $\sum_{g \in G} |\chi(g)|^2 = |G|$를 $\sum_{h \in H} + \sum_{g \in G - H}$로 나누고, 앞의 합을 $|H| \cdot \langle \chi|_H, \chi|_H \rangle_H$로 쓰세요.
:::

:::proof
**1의 증명.** $h \in H$이면 [[representation-examples|표현의 예]]의 (5)의 (i)에 의해 $\rho|_H(h) = \rho(h)$이므로, [[character-of-a-representation|표현의 지표]]의 정의에 의해 $\chi_{\rho|_H}(h) = \operatorname{tr} \rho(h) = \chi_V(h)$이다. 따라서 $\chi_{\rho|_H} = \chi_V|_H$이다.

$(W, \sigma)$가 $H$의 표현이라 하자. [[complete-reducibility|기약 표현으로의 분해]]의 (2)에 의해 $V$는 $(V, \rho|_H)$의 기약인 $H$-불변 부분공간의 내부 직합이고 $W$도 기약인 $H$-불변 부분공간의 내부 직합이다. [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (4)를 군 $H$와 두 표현 $(V, \rho|_H)$, $(W, \sigma)$에 쓰면 $\langle \chi_V|_H, \chi_W \rangle_H = \iota(m)$인 $0$ 이상인 정수 $m$이 있다. 이 값은 실수이고 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 켤레대칭에 의해 $\langle \chi_W, \chi_V|_H \rangle_H$는 그 켤레이므로 같은 값이다. 나머지 주장은 [[irreducible-characters|기약 지표 전체]]의 (5)를 군 $H$와 표현 $(V, \rho|_H)$에 쓴 것이다.

**2의 증명.** $G$의 정칙 표현의 지표를 $\chi_{\mathrm{reg}}$라 하자. [[permutation-representation|순열 표현과 정칙 표현]]의 (5)의 (ii)에 의해 $\chi_{\mathrm{reg}}(e) = |G|$이고 $g \ne e$이면 $\chi_{\mathrm{reg}}(g) = 0$이다. 따라서 합 $\sum_{h \in H} \chi_{\mathrm{reg}}(h)\overline{\chi_W(h)}$에서 $h = e$인 항만 $0$이 아닐 수 있고, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)와 [[character-of-a-representation|표현의 지표]]의 (1)에 의해
$$
\begin{aligned}
&\langle \chi_{\mathrm{reg}}|_H, \chi_W \rangle_H \\
&\quad = \frac{1}{|H|}\, |G|\, \overline{\chi_W(e)} \\
&\quad = \frac{|G|}{|H|} \dim_{\mathbb{C}} W \\
&\quad = [G : H] \cdot \dim_{\mathbb{C}} W
\end{aligned}
$$
이다. 마지막 등호는 [[lagrange-theorem|라그랑주 정리]]의 (1)의 $|G| = [G : H] \cdot |H|$이다.

한편 [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)에 의해 $\chi_{\mathrm{reg}} = \sum_{\chi \in \operatorname{Irr}(G)} \chi(e)\,\chi$이고 $\chi(e) = d_\chi$이다. 함수의 합과 스칼라배는 점마다 하므로([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]) 양쪽을 $H$로 제한하면 $\chi_{\mathrm{reg}}|_H = \sum_{\chi} d_\chi\, \chi|_H$이다. 내적은 첫째 자리에 대해 선형이므로([[class-function|류함수와 그 내적]]의 (4)와 복소 내적의 정의)
$$
\begin{aligned}
&\langle \chi_{\mathrm{reg}}|_H, \chi_W \rangle_H \\
&\quad = \sum_{\chi \in \operatorname{Irr}(G)} d_\chi\, \langle \chi|_H, \chi_W \rangle_H
\end{aligned}
$$
이고, 앞 문단과 합쳐 (2)의 등식이 나온다.

$W \ne \{0_W\}$이면 오른쪽 $[G : H] \cdot \dim_{\mathbb{C}} W$는 $1$ 이상이다. 만약 모든 $\chi \in \operatorname{Irr}(G)$에서 $\langle \chi|_H, \chi_W \rangle_H = 0$이면 왼쪽은 $0$이므로 모순이다. 따라서 $\langle \chi|_H, \chi_W \rangle_H \ne 0$인 $\chi$가 있다. $\psi \in \operatorname{Irr}(H)$이면 기약 지표 전체의 정의에 의해 $\chi_W = \psi$인 $H$의 기약 표현 $(W, \sigma)$가 있고, 기약 표현은 $W \ne \{0_W\}$이므로 마지막 주장이 나온다.

**3의 증명.** $\chi = \chi_V$인 $G$의 기약 표현 $(V, \rho)$를 잡는다(기약 지표 전체의 정의). (1)의 전개와 [[irreducible-characters|기약 지표 전체]]의 (5)의 마지막 등식을 군 $H$와 표현 $(V, \rho|_H)$에 쓰면 $\langle \chi|_H, \chi|_H \rangle_H = \sum_{\psi} \iota(m_\psi)^2 = \iota(N)$이고, 여기서 $N = \sum_{\psi \in \operatorname{Irr}(H)} m_\psi^2$이다.

[[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 모든 $g$에서 $\chi(g)\overline{\chi(g)} = |\chi(g)|^2$이다. 기약 지표 전체의 (1)에 의해 $\langle \chi, \chi \rangle_G = 1$이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (ii)로 $G$ 위의 합을 $H$ 위와 $G - H$ 위로 나누면
$$
\begin{aligned}
|G| &= \sum_{h \in H} |\chi(h)|^2 + \sum_{g \in G - H} |\chi(g)|^2 \\
&= |H| \cdot N + s
\end{aligned}
$$
이다. 여기서 $s = \sum_{g \in G - H} |\chi(g)|^2$은 실수의 합이고([[sum-over-a-finite-set|유한집합 위의 합]]), 첫째 합은 내적 $\langle \chi|_H, \chi|_H \rangle_H = \iota(N)$의 정의에 의해 $|H| \cdot N$이다. 유한집합 위의 합의 (4)의 (ii)에 의해 $s \ge 0$이다. 라그랑주 정리의 (1)의 $|G| = [G : H] \cdot |H|$를 넣으면
$$
|H| \cdot \bigl([G : H] - N\bigr) = s \ge 0
$$
이고, $|H| \ge 1$이므로 $N \le [G : H]$이다.

등호 $N = [G : H]$는 정확히 $s = 0$일 때이다. 모든 $g \in G - H$에서 $\chi(g) = 0$이면 $s$의 항이 모두 $0$이므로 $s = 0$이다. 거꾸로 $s = 0$이고 $g \in G - H$이면, 유한집합 위의 합의 (5)의 (iii)과 (1)의 (iii)을 $E = \{g\}$에 쓰면 $0 \le |\chi(g)|^2 \le s = 0$이므로 $|\chi(g)| = 0$이고, 복소수의 절댓값의 (1)에 의해 $\chi(g) = 0$이다.
:::

## 예시와 반례

:::example[$S_3$의 2차원 기약 지표를 순환 부분군으로 제한하기]
[[character-table-of-s3|S₃ 의 지표표]]의 2차원 기약 지표 $\chi$는 켤레류 $\{i\}$, $T$(호환 셋), $C$(3-순환치환 둘)에서 $2$, $0$, $-1$이다. $c \in C$이면 $c$가 생성하는 순환 부분군은 $H = \{i, c, c^2\} = \{i\} \cup C$이고 원소가 $3$개이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[S_3 : H] = 6/3 = 2$이다. $\chi|_H$는 $i$에서 $2$, 두 3-순환치환에서 $-1$이므로
$$
\langle \chi|_H, \chi|_H \rangle_H = \frac{1}{3}(4 + 1 + 1) = 2
$$
이고, (3)에 의해 $\sum m_\psi^2 = 2 = [S_3 : H]$이다. 실제로 $\chi$는 $S_3 - H = T$에서 $0$이므로 등호 조건에 맞는다. $m_\psi$는 $0$ 이상인 정수이므로 제곱의 합이 $2$이면 두 $m_\psi$가 $1$이고 나머지는 $0$이다. 곧 $\chi|_H = \psi_1 + \psi_2$인 서로 다른 $\psi_1, \psi_2 \in \operatorname{Irr}(H)$가 있고, $e$에서의 값을 보면 $d_{\psi_1} + d_{\psi_2} = 2$이므로 둘 다 차원이 $1$이다. [[linear-characters|1차원 지표]]의 (3)에 의해 $\psi_1$, $\psi_2$는 $H$의 1차원 지표이다.
:::

:::example[$H = G$와 $H = \{e\}$]
$H = G$이면 $[G : G] = 1$이고 $\chi|_G = \chi$이므로 (3)의 합은 $1$이고 $G - H = \emptyset$에서 조건은 비어 있게 참이다. $H = \{e\}$이면 $[G : \{e\}] = |G|$이고, $u_{\{e\}} \in \operatorname{Irr}(\{e\})$이고 $d^2$이 $1 = |\{e\}|$이므로 [[irreducible-characters|기약 지표 전체]]의 (1)과 [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 $\operatorname{Irr}(\{e\}) = \{u_{\{e\}}\}$이고, 따라서 $\chi|_{\{e\}}$는 그 함수의 $d_\chi$배이다. (3)은 $d_\chi^2 \le |G|$가 되고, 이것은 [[regular-representation-decomposition|정칙 표현의 분해]]의 (5)와 같다. 등호는 $\chi$가 $e$ 밖에서 모두 $0$일 때이고, 그런 기약 지표는 $|G| = 1$일 때만 있다($d_\chi^2 = |G|$이면 정칙 표현의 분해의 (2)에 의해 기약 지표가 $\chi$ 하나뿐이고, $u_G$도 기약 지표이므로 $\chi = u_G$, $d_\chi = 1$).
:::

## 확인 질문

:::check[(3)의 부등식에서 등호가 성립하지 않는 예는?]
$\chi = u_G$이면 $\chi|_H = u_H$이므로 $\sum m_\psi^2 = 1$이다. $H \ne G$이면 $[G : H] \ge 2 > 1$이므로 등호가 아니고, 실제로 $u_G$는 $G - H$에서 $1 \ne 0$이다.
:::

:::check[(2)의 등식을 $W$가 $H$의 자명한 1차원 표현인 경우에 쓰면?]
$\chi_W = u_H$이므로 $\sum_{\chi \in \operatorname{Irr}(G)} d_\chi \langle \chi|_H, u_H \rangle_H = [G : H]$이다. $H = G$이면 왼쪽은 $\chi = u_G$인 항 $1$만 남고 오른쪽도 $1$이다.
:::

:::check[$G$의 기약 지표 $\chi$와 $H$의 기약 지표 $\psi$의 내적 $\langle \chi|_H, \psi \rangle_H$는 어떤 수인가?]
(1)에 의해 $0$ 이상인 정수 $m_\psi$이고, $\chi$의 기약 표현을 $H$로 제한했을 때 $\psi$를 지표로 갖는 기약 표현이 그 기약 성분으로 몇 번 나오는지의 개수이다([[irreducible-characters|기약 지표 전체]]의 (5)).
:::
