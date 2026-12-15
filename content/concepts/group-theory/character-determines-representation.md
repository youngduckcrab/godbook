---
title: 지표가 표현을 정한다
title_en: The Character Determines the Representation
aliases: [지표가 같은 표현은 동형이다, 지표에 의한 표현의 결정, 표현은 지표로 정해진다, character determines representation, representations with equal characters are isomorphic]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 두 복소 표현이 표현으로서 동형인 것은 정확히 두 지표가 같은 함수일 때이다. 기약 표현에서는 앞 단원에서 보였고, 이 항목은 기약이 아닌 표현까지 넓힌다. 증명은 차원에 대한 강한 귀납으로, 한쪽에서 기약 부분표현 하나를 떼어 내면 다른 쪽에서도 그것과 동형인 조각을 찾아 떼어 낼 수 있다는 것을 쓴다. 특히 지표가 영함수인 표현은 영표현뿐이다.
requires: [group, complex-field, complex-inner-product-space, strong-induction, function-space-on-a-finite-set, modules-vector-spaces-and-abelian-groups, internal-direct-sum-of-submodules, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, direct-sum-of-representations, irreducible-representation, maschke-theorem, complete-reducibility, number-groups, integers-modulo-n, roots-of-unity, permutation-representation, character-of-a-representation, class-function, orthogonality-of-irreducible-characters, dimension-of-fixed-vectors, character-of-permutation-representation, multiplicity-of-irreducible-representation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, Proposition 10.3, Corollary 10.5 (p.46); 11장, Theorem 11.2 (p.49); 12장 Examples, Proposition 12.1 (p.55)"
    checked: original
    note: "출처 Proposition 10.3(p.46)은 기약 표현에서, Corollary 10.5 의 (2)(p.46)는 아무 두 표현에서 V ≅ V′ 인 것이 정확히 지표가 같을 때라고 진술한다. (1)이 뒤의 것이다. 출처의 증명은 두 표현을 같은 기약 표현 W₁, …, W_h 의 거듭제곱 W₁^{n₁} ⊕ ⋯ ⊕ W_h^{n_h} 와 동형으로 쓰고 기약 지표의 일차독립으로 n_i = m_i 를 얻는다. 이렇게 쓰려면 두 분해의 조각을 동형류로 모아 같은 순서로 늘어놓아야 한다. 이 항목은 그렇게 모으지 않고, dim V 에 대한 강한 귀납으로 기약 조각을 하나씩 짝지어 떼어 낸다. 12장 Proposition 12.1 (2)(p.55)가 같은 진술을 요약에 다시 적는다. 예시 'ℤ₂의 정칙 표현은 두 1차원 표현의 직합과 동형이다'의 결론은 11장 Theorem 11.2(p.49)(모든 기약 표현이 정칙 표현에 그 차원만큼 들어 있다)를 ℤ₂ 에 쓴 것과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.2절 Characters, Corollary 3.7 (p.35); 3.1절 Maschke's Theorem, Theorem 3.1 (p.33)"
    checked: original
    note: "출처 Corollary 3.7(p.35)은 표수가 0 인 체 위에서 표현이 지표로 정해진다, 곧 χ_V = χ_W 이면 V ≅ W 라고 진술하고, 증명을 따로 적지 않는다. 이 항목은 스칼라를 ℂ 로 두고 증명을 직접 쓴다. 3.1절 Theorem 3.1 (ii)(p.33)의 정칙 표현의 분해 ⊕_i dim(V_i)V_i 를 ℤ₂ 에 쓰면 예시 'ℤ₂의 정칙 표현은 두 1차원 표현의 직합과 동형이다'와 같은 결론이 된다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Irr(G) 유한성의 귀납 증명 통독(선택 없음), Singh Lemma 11.6 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다. 표현과 그 차원, 영표현은 [[representation-of-a-group|군의 표현]], $G$-불변 부분공간과 부분표현은 [[subrepresentation|부분표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], $\mathbb{C}^G$와 그 영벡터는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이다.

다음이 성립한다.

1. (지표가 같으면 동형이다) $(V, \rho) \cong (W, \rho')$인 것은 정확히 $\chi_V = \chi_W$일 때이다.
2. (영표현) $V = \{0_V\}$인 것은 정확히 $\chi_V$가 $\mathbb{C}^G$의 영벡터, 곧 모든 값이 $0$인 함수일 때이다. 이것은 또 정확히 $\chi_V(e) = 0$일 때이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ and $(W, \rho')$ be representations of $G$. Representations and their dimension, the zero representation, $G$-invariant subspaces and subrepresentations, isomorphism $\cong$ of representations, the character $\chi_V$, and $\mathbb{C}^G$ with its zero vector are those of the corresponding entries.

The following hold.

1. (Equal characters give isomorphic representations) $(V, \rho) \cong (W, \rho')$ exactly when $\chi_V = \chi_W$.
2. (The zero representation) $V = \{0_V\}$ exactly when $\chi_V$ is the zero vector of $\mathbb{C}^G$, that is, the function all of whose values are $0$. This happens exactly when $\chi_V(e) = 0$.
:::

## 직관

지표는 표현마다 함수 하나를 붙입니다. 표현에는 공간과 행렬이 잔뜩 들어 있는데, 이 함수 하나가 표현을 동형인 것까지 모두 알려 준다는 것이 이 정리입니다. 기약 표현에서는 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]가 이미 이것을 보였습니다.

일반 표현에서는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]가 열쇠입니다. 지표가 같으면 어떤 기약 표현과의 내적도 같으므로, 기약 조각을 세면 두 표현이 똑같은 기약 조각을 똑같은 개수만큼 가집니다. 저울 두 개에 같은 추들이 같은 개수만큼 올라 있으면 짝을 지어 하나씩 내려놓을 수 있는 것과 같습니다. 증명은 이 짝짓기를 귀납으로 합니다. 한쪽에서 기약 조각 하나를 떼고, 다른 쪽에서 그것과 동형인 조각을 찾아 떼면, 남은 두 표현은 차원이 작아지고 지표는 여전히 같습니다.

## 증명

:::idea
$\dim V$에 대한 강한 귀납입니다. $V$에서 기약 부분표현 $U$를 떼어 $V = U \oplus V'$으로 쓰면, $\chi_W = \chi_V$와 $\chi_U$의 내적이 $1$ 이상이므로 $W$의 기약 분해에 $U$와 동형인 조각 $Y$가 있습니다. $W = Y \oplus W''$으로 쓰면 $\chi_{V'} = \chi_{W''}$이고, 귀납 가정과 직합의 동형으로 끝납니다.
:::

:::hint
- $U$를 떼어 내는 것은 [[complete-reducibility|기약 표현으로의 분해]]의 (1)과 [[maschke-theorem|마슈케 정리]]의 (1)입니다.
- 나머지들이 동형이면 전체가 동형이라는 것은 [[direct-sum-of-representations|표현의 직합]]의 (4)의 (ii)입니다.
:::

:::proof
**2의 증명.** [[character-of-a-representation|표현의 지표]]의 (1)에 의해 $\chi_V(e) = \iota(\dim_{\mathbb{C}} V)$이다. $V = \{0_V\}$이면 (5)의 (i)에 의해 $\chi_V$는 영벡터이고, 그러면 $\chi_V(e) = 0$이다. 거꾸로 $\chi_V(e) = 0$이면 $\iota(\dim_{\mathbb{C}} V) = \iota(0)$이고, [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $\dim_{\mathbb{C}} V = 0$, 곧 $V = \{0_V\}$이다.

**1의 증명.** 동형이면 지표가 같다는 것은 표현의 지표의 (3)이다. 거꾸로를 $d = \dim_{\mathbb{C}} V$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $d \ge 0$인 정수 $d$마다 명제 $S_d$를 "차원이 $d$인 $G$의 모든 표현 $(V, \rho)$와 $G$의 모든 표현 $(W, \rho')$에서, $\chi_V = \chi_W$이면 $(V, \rho) \cong (W, \rho')$이다"로 둔다.

*기초 단계* ($d = 0$). $V = \{0_V\}$이고 $\chi_W = \chi_V$라 하자. (2)에 의해 $\chi_V$는 영벡터이므로 $\chi_W$도 영벡터이고, 다시 (2)에 의해 $W = \{0_W\}$이다. [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (iii)에 의해 두 영표현은 동형이다.

*귀납 단계.* $d \ge 0$이고 $S_0, \dots, S_d$가 모두 참이라 하자. $\dim_{\mathbb{C}} V = d + 1$이고 $\chi_V = \chi_W$라 하자. $V \ne \{0_V\}$이므로 [[complete-reducibility|기약 표현으로의 분해]]의 (1)에 의해 기약인 $G$-불변 부분공간 $U \subseteq V$가 있다. [[maschke-theorem|마슈케 정리]]의 (1)에 의해 $V$가 $U$, $V'$의 내부 직합인 $G$-불변 부분공간 $V'$이 있고 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} U + \dim_{\mathbb{C}} V'$이다. $U \ne \{0_V\}$이므로 $\dim_{\mathbb{C}} V' \le d$이다. 아래에서 부분공간의 지표는 그 위의 부분표현의 지표를 뜻한다.

먼저 $W$에 $U$와 동형인 조각이 있음을 보인다. $(U, \rho_U)$를 줄여 $U$라 쓴다. 표현의 지표의 (4)의 (i)에 의해 $\chi_V = \chi_U + \chi_{V'}$이다. [[class-function|류함수와 그 내적]]의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 복소 내적이므로, 첫째 자리의 선형성([[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (1))과 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (1)에 의해
$$
\langle \chi_V, \chi_U \rangle_G = 1 + \langle \chi_{V'}, \chi_U \rangle_G
$$
이다. [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (2)에 의해 $\langle \chi_{V'}, \chi_U \rangle_G = \iota(m')$인 $0$ 이상인 정수 $m'$이 있으므로, 복소수체의 (2)의 $\iota(1) = 1$과 덧셈의 보존에 의해 $\langle \chi_V, \chi_U \rangle_G = \iota(1 + m')$이다. 한편 기약 표현으로의 분해의 (2)에 의해 $W$는 기약인 $G$-불변 부분공간 $Y_1, \dots, Y_l$의 내부 직합이고, $E = \{j : (Y_j, \rho'_{Y_j}) \cong (U, \rho_U)\}$로 두면 기약 성분의 개수의 (1)에 의해
$$
\begin{aligned}
\iota(|E|) &= \langle \chi_W, \chi_U \rangle_G \\
&= \langle \chi_V, \chi_U \rangle_G = \iota(1 + m')
\end{aligned}
$$
이다. $\iota$는 단사이므로 $|E| = 1 + m' \ge 1$이고, 따라서 $(Y, \rho'_Y) \cong (U, \rho_U)$인 $Y = Y_j$가 있다.

다음으로 $Y$를 떼어 낸다. $Y$는 $W$의 $G$-불변 부분공간이므로 마슈케 정리의 (1)에 의해 $W$가 $Y$, $W''$의 내부 직합인 $G$-불변 부분공간 $W''$이 있다. 표현의 지표의 (4)의 (i)에 의해 $\chi_W = \chi_Y + \chi_{W''}$이고, 표현의 지표의 (3)에 의해 $\chi_Y = \chi_U$이다. 따라서 $\mathbb{C}^G$에서
$$
\chi_{W''} = \chi_W - \chi_U = \chi_V - \chi_U = \chi_{V'}
$$
이다. 부분표현 $(V', \rho_{V'})$는 차원이 $d$ 이하인 $G$의 표현이므로, 귀납 가정 $S_{\dim V'}$을 $(V', \rho_{V'})$와 $(W'', \rho'_{W''})$에 쓰면 $(V', \rho_{V'}) \cong (W'', \rho'_{W''})$이다. 또 얽힘 사상과 표현의 동형의 (3)의 (ii)에 의해 $(U, \rho_U) \cong (Y, \rho'_Y)$이다. $V$는 $U$, $V'$의 내부 직합이고 $W$는 $Y$, $W''$의 내부 직합이므로, [[direct-sum-of-representations|표현의 직합]]의 (4)의 (ii)에 의해 $(V, \rho) \cong (W, \rho')$이다. 이로써 $S_{d+1}$이 참이다.

강한 귀납법에 의해 모든 $d \ge 0$에서 $S_d$가 참이고, 모든 표현은 어떤 $d$에서 차원이 $d$이므로 (1)이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₂의 정칙 표현은 두 1차원 표현의 직합과 동형이다]
$G = \mathbb{Z}_2 = \{[0], [1]\}$([[number-groups|수로 이루어진 군]]의 (4), [[integers-modulo-n|법 n의 정수]])의 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$([[permutation-representation|순열 표현과 정칙 표현]]의 (5))의 지표는 [[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (i)에 의해 $[0]$에서 $2$, $[1]$에서 $0$입니다.

[[representation-examples|표현의 예]]의 (4)의 $\lambda_0$, $\lambda_1$로 정한 $\mathbb{C}^1$ 위의 두 $1$차원 표현을 생각합시다. $\omega_2 = -1$이므로([[roots-of-unity|1 의 거듭제곱근]]의 (2)와 (5): $\omega_2 \in \mu_2 = \{1, -1\}$이고 위수가 $2$) $\lambda_0$은 두 원소에서 $1$, $\lambda_1$은 $[0]$에서 $1$, $[1]$에서 $-1$입니다. 표현의 지표의 (5)의 (iii)과 (4)의 (ii)에 의해 두 표현의 직합의 지표는 $[0]$에서 $1 + 1 = 2$, $[1]$에서 $1 - 1 = 0$입니다.

두 지표가 같으므로 (1)에 의해 두 표현은 동형입니다. 실제로 $e_{[0]}$을 $(1, 1)$로, $e_{[1]}$을 $(1, -1)$로 보내는 선형사상이 표현의 동형사상입니다. $(1, 1)$과 $(1, -1)$은 일차독립이므로 이 사상은 전단사이고, $[0]$은 두 쪽에서 항등사상으로 작용합니다. $\rho_{\mathrm{reg}}([1])$은 $e_{[0]}$과 $e_{[1]}$을 바꾸고, 직합 쪽의 $[1]$은 $(a, b)$를 $(a, -b)$로 보내므로 $(1, 1)$은 $(1, -1)$로, $(1, -1)$은 $(1, 1)$로 가서 두 쪽이 맞습니다.
:::

:::counterexample[ℤ₃의 두 표현은 차원과 불변 벡터의 차원이 같아도 동형이 아니다]
동형을 가리는 데 지표 전체가 필요하다는 예입니다. $G = \mathbb{Z}_3$, $\omega = \omega_3$이라 하고, [[representation-examples|표현의 예]]의 (4)의 $\lambda_0$, $\lambda_1$, $\lambda_2$로 정한 $\mathbb{C}^1$ 위의 $1$차원 표현을 각각 $L_0$, $L_1$, $L_2$라 합시다. $V = L_0 \oplus L_1$과 $W = L_0 \oplus L_2$는 둘 다 $2$차원입니다. 표현의 지표의 (4)의 (ii)와 (5)의 (iii)에 의해 $\chi_V([j]) = 1 + \omega^{j}$이고 $\chi_W([j]) = 1 + \omega^{2j}$입니다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega^3 = 1$이므로 $\chi_W$의 세 값은 $2$, $1 + \omega^2$, $1 + \omega$이고, $\chi_V$의 세 값은 $2$, $1 + \omega$, $1 + \omega^2$입니다. 불변 벡터의 공간의 차원은 [[dimension-of-fixed-vectors|불변 벡터의 차원]]의 (1)에 의해 지표의 평균이고, 1 의 거듭제곱근의 (6)의 $1 + \omega + \omega^2 = 0$으로 두 표현 모두
$$
\frac{1}{3}\bigl(3 + (1 + \omega + \omega^2)\bigr) = 1
$$
입니다. 그러나 $[1]$에서의 지표는 $V$에서 $1 + \omega$, $W$에서 $1 + \omega^2$이고, 1 의 거듭제곱근의 (1), (2)에 의해 $\omega \ne \omega^2$이므로 두 값은 다릅니다. 따라서 (1)에 의해 $V$와 $W$는 동형이 아닙니다.
:::

## 확인 질문

:::check[$\chi_V = \chi_W$가 원소 하나 $e$에서만 성립하면 무엇을 알 수 있는가?]
[[character-of-a-representation|표현의 지표]]의 (1)에 의해 $\iota(\dim V) = \iota(\dim W)$이므로 차원이 같다는 것뿐입니다. 예컨대 아무 $G$에서 $\mathbb{C}^1$ 위의 자명한 표현과 다른 $1$차원 표현은 $e$에서의 지표가 모두 $1$이지만, 자명하지 않은 $1$차원 표현이 있으면 그것과 자명한 표현은 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (i)에 의해 동형이 아닙니다.
:::

:::check[$(V, \rho)$의 지표가 $\mathbb{C}^1$ 위의 자명한 표현의 지표의 $3$배, 곧 모든 값이 $3$인 함수이면 $(V, \rho)$는 무엇과 동형인가?]
$\mathbb{C}^3$ 위의 자명한 표현과 동형입니다. 그 지표도 모든 값이 $3$인 함수이므로([[character-of-a-representation|표현의 지표]]의 (5)의 (ii)) (1)에 의해 동형입니다. 따라서 모든 $\rho(g)$는 항등사상입니다. 동형사상 $R$로 $\rho(g) = R^{-1} \circ i_{\mathbb{C}^3} \circ R = i_V$이기 때문입니다([[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (iv)).
:::
