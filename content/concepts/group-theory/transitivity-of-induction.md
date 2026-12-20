---
title: 유도의 추이성
title_en: Transitivity of Induction
aliases: [유도를 두 번 하기, 단계별 유도, induction in stages, transitivity of induction]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "K ⊆ H ⊆ G 가 부분군이면 K 위의 함수를 H 로, 다시 G 로 유도한 것은 K 에서 G 로 한 번에 유도한 것과 같고, 표현을 두 번 유도한 것은 한 번에 유도한 표현과 동형이다. 유도는 표현의 직합과 동형을 지킨다."
requires: [function, finite-set, group, group-basic-properties, subgroup, sums-over-a-finite-group, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-finite-sum, function-space-on-a-finite-set, representation-of-a-group, intertwining-map, direct-sum-of-representations, character-of-a-representation, character-determines-representation, permutation-representation, induced-representation, character-of-induced-representation, induced-representation-examples]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.8절 Induced Representations, Problem 4.31 (p.55)"
    checked: original
    note: "출처 Problem 4.31(p.55)은 K ⊂ H ⊂ G 이고 V 가 K 의 표현일 때 Ind_H^G Ind_K^H V 가 Ind_K^G V 와 동형임을 보이게 한다. 이 항목의 (2)가 그 내용이고, (1)은 그것을 함수에 대해 진술한 것이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "18.2절 Induced Representations via Invariant-functions, Exercise 18.10 (p.86); 17장 Induced Representation, Example 17.6 (p.81); 18장 Character of the Induced Representation, Example 18.2 (p.84)"
    checked: original
    note: "출처 Exercise 18.10(p.86)은 K ⊂ H ⊂ G 이고 W 가 K-가군일 때 Ind_H^G Ind_K^H W = Ind_K^G W 임을 보이게 한다. 이 항목의 (2)가 그 내용이다. 예시 '부분군의 정칙 표현을 유도하기' 는 Example 17.6(p.81)이 H 의 정칙 표현을 유도하면 G 의 정칙 표현이 된다고 적는 것과 같은 내용이다. 예시 'S₃ 에서 두 단계로 유도하기' 의 한 번에 유도한 값은 Example 18.2(p.84)가 자명한 부분군의 자명한 지표를 유도해 정칙 표현의 지표를 얻는 것과 같은 계산이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $K$, $H$는 $G$의 [[subgroup|부분군]]이며 $K \subseteq H$이다(따라서 $K$는 $H$의 부분군이다). 함수를 유도한 $\operatorname{Ind}$은 [[character-of-induced-representation|유도 표현의 지표]]의 것이고, 유도 표현은 [[induced-representation|유도 표현]]의 것이다. 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 표현의 직합은 [[direct-sum-of-representations|표현의 직합]]의 것이다.

다음이 성립한다.

1. (함수의 경우) 모든 $f \in \mathbb{C}^K$에서
   $$
   \operatorname{Ind}_H^G\bigl(\operatorname{Ind}_K^H f\bigr) = \operatorname{Ind}_K^G f
   $$
   이다. $f$에 류함수라는 가정은 필요 없다.
2. (표현의 경우) $(W, \sigma)$가 $K$의 표현이고, $H$의 표현 $(\operatorname{Ind}_K^H W, \widetilde{\sigma})$를 다시 $G$로 유도한 것을 $\bigl(\operatorname{Ind}_H^G \operatorname{Ind}_K^H W, \widetilde{\widetilde{\sigma}}\bigr)$로 쓰면
   $$
   \begin{aligned}
   &\bigl(\operatorname{Ind}_H^G \operatorname{Ind}_K^H W, \widetilde{\widetilde{\sigma}}\bigr) \\
   &\quad \cong \bigl(\operatorname{Ind}_K^G W, \widetilde{\sigma}\bigr)
   \end{aligned}
   $$
   이다. 왼쪽의 $\widetilde{\sigma}$는 $K$에서 $H$로, 오른쪽의 $\widetilde{\sigma}$는 $K$에서 $G$로 유도한 표현의 사상이다.
3. (직합) $k$가 $0$ 이상인 정수이고 $(W_1, \sigma_1), \dots, (W_k, \sigma_k)$가 $H$의 표현의 열이며 $(W, \sigma)$가 그 직합이면
   $$
   \begin{aligned}
   &\bigl(\operatorname{Ind}_H^G W, \widetilde{\sigma}\bigr) \\
   &\quad \cong \Bigl(\bigoplus_{i=1}^{k} \operatorname{Ind}_H^G W_i,\ \bigoplus_{i=1}^{k} \widetilde{\sigma_i}\Bigr)
   \end{aligned}
   $$
   이다.
4. (동형) $H$의 두 표현이 $(W, \sigma) \cong (W', \tau)$이면 $(\operatorname{Ind}_H^G W, \widetilde{\sigma}) \cong (\operatorname{Ind}_H^G W', \widetilde{\tau})$이다.
:::

:::english
Let $G$ be a finite group and $K \subseteq H$ subgroups of $G$ (so $K$ is a subgroup of $H$). Induced functions $\operatorname{Ind}$, induced representations, isomorphism of representations $\cong$ and direct sums of representations are those of the corresponding entries.

1. (Functions) For every $f \in \mathbb{C}^K$,
   $$
   \operatorname{Ind}_H^G\bigl(\operatorname{Ind}_K^H f\bigr) = \operatorname{Ind}_K^G f;
   $$
   no class-function hypothesis on $f$ is needed.
2. (Representations) If $(W, \sigma)$ is a representation of $K$ and the representation $(\operatorname{Ind}_K^H W, \widetilde{\sigma})$ of $H$ induced again to $G$ is written $\bigl(\operatorname{Ind}_H^G \operatorname{Ind}_K^H W, \widetilde{\widetilde{\sigma}}\bigr)$, then
   $$
   \begin{aligned}
   &\bigl(\operatorname{Ind}_H^G \operatorname{Ind}_K^H W, \widetilde{\widetilde{\sigma}}\bigr) \\
   &\quad \cong \bigl(\operatorname{Ind}_K^G W, \widetilde{\sigma}\bigr),
   \end{aligned}
   $$
   where $\widetilde{\sigma}$ on the left is induced from $K$ to $H$ and on the right from $K$ to $G$.
3. (Direct sums) If $k \ge 0$, $(W_1, \sigma_1), \dots, (W_k, \sigma_k)$ is a sequence of representations of $H$ and $(W, \sigma)$ is its direct sum, then $(\operatorname{Ind}_H^G W, \widetilde{\sigma}) \cong \bigl(\bigoplus_{i=1}^{k} \operatorname{Ind}_H^G W_i, \bigoplus_{i=1}^{k} \widetilde{\sigma_i}\bigr)$.
4. (Isomorphism) If $(W, \sigma) \cong (W', \tau)$ as representations of $H$, then $(\operatorname{Ind}_H^G W, \widetilde{\sigma}) \cong (\operatorname{Ind}_H^G W', \widetilde{\tau})$.
:::

## 직관

함수를 유도하는 것은 켤레로 옮겨 놓고 평균을 내는 일입니다. $K$에서 $H$로 유도할 때 $H$의 원소로 켤레를 취해 $|K|$로 나누고, 다시 $G$로 유도할 때 $G$의 원소로 켤레를 취해 $|H|$로 나눕니다. 두 켤레를 합친 $xz$ ($x \in G$, $z \in H$)는 $z$를 고정할 때마다 $G$ 전체를 한 번씩 지나가므로, $G$의 원소로 한 번 켤레를 취한 합이 $|H|$번 나오고 $|H|$가 약분됩니다((1)).

표현에 대한 진술은 지표에 대한 진술 (1)에서 따라옵니다. 유도 표현의 지표는 지표를 유도한 것이고, 지표가 같은 두 표현은 동형이기 때문입니다((2)). 직합과 동형에 대한 (3), (4)도 같은 길로 얻습니다.

## 증명

:::idea
(1)은 이중 합의 순서를 바꾸고, 안쪽 합의 변수 $x$를 $xz$로 옮기는 계산입니다. (2)–(4)는 지표를 비교하고 [[character-determines-representation|지표가 표현을 정한다]]의 (1)을 씁니다.
:::

:::proof
아래에서 "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을, "유도 지표의 ($m$)"은 [[character-of-induced-representation|유도 표현의 지표]]의 ($m$)을 가리킨다.

**1의 증명.** 이 증명에서 $f$를 $K$ 밖에서 $0$으로 늘린 $G$ 위의 함수를 $\dot{f} \in \mathbb{C}^G$로, $H$ 위의 함수를 $f_H \in \mathbb{C}^H$로 쓰고, $\varphi = \operatorname{Ind}_K^H f \in \mathbb{C}^H$를 $H$ 밖에서 $0$으로 늘린 $G$ 위의 함수를 $\dot{\varphi}$로 쓴다. 먼저 모든 $y \in G$에서
$$
\dot{\varphi}(y) = \frac{1}{|K|} \sum_{z \in H} \dot{f}(z^{-1}yz)
$$
임을 보인다. 이 등식을 아래에서 ($*$)라 부른다. $y \in H$이면 모든 $z \in H$에서 $z^{-1}yz \in H$이고 $H$ 위에서 $f_H$와 $\dot{f}$는 같으므로, 이것은 유도 지표의 정의 그대로이다. $y \notin H$이면 $z \in H$에서 $z^{-1}yz \in H$라 하면 $y = z(z^{-1}yz)z^{-1} \in H$이어서 모순이므로 $z^{-1}yz \notin H$이고, $K \subseteq H$이므로 $z^{-1}yz \notin K$, 곧 $\dot{f}(z^{-1}yz) = 0$이다. 합의 (4)의 (iii)에 의해 오른쪽은 $0$이고, 왼쪽도 $0$이다.

$g \in G$를 고정한다. ($*$)를 $y = x^{-1}gx$에 쓰고 합의 (6)의 (i), (9)를 쓰면
$$
\begin{aligned}
&\iota(|H|)\iota(|K|) \cdot \bigl(\operatorname{Ind}_H^G \varphi\bigr)(g) \\
&\quad = \sum_{x \in G} \sum_{z \in H} \dot{f}\bigl((xz)^{-1}g(xz)\bigr) \\
&\quad = \sum_{z \in H} \sum_{x \in G} \dot{f}\bigl((xz)^{-1}g(xz)\bigr)
\end{aligned}
$$
이다. $z \in H$를 고정하면 [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (1)을 $h = e$, $k = z$에 써서 $\sum_{x \in G} \dot{f}((xz)^{-1}g(xz)) = \sum_{x \in G} \dot{f}(x^{-1}gx)$이다. 이것을 $S$라 하면, 합의 (4)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 위의 값은 $\iota(|H|) S$이다. 양쪽을 $\iota(|H|)\iota(|K|)$로 나누면
$$
\bigl(\operatorname{Ind}_H^G \varphi\bigr)(g) = \frac{1}{|K|} S = \bigl(\operatorname{Ind}_K^G f\bigr)(g)
$$
이다.

**2의 증명.** 유도 지표의 (5)를 두 번($H$에서 $G$로, $K$에서 $H$로) 쓰고 (1)을 쓰면
$$
\begin{aligned}
\chi_{\operatorname{Ind}_H^G \operatorname{Ind}_K^H W} &= \operatorname{Ind}_H^G \chi_{\operatorname{Ind}_K^H W} \\
&= \operatorname{Ind}_H^G \bigl(\operatorname{Ind}_K^H \chi_W\bigr) \\
&= \operatorname{Ind}_K^G \chi_W
\end{aligned}
$$
이고, 유도 지표의 (5)에 의해 이것은 $\chi_{\operatorname{Ind}_K^G W}$이다. 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다.

**3의 증명.** [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)에 의해 $\chi_W = \sum_{i=1}^{k} \chi_{W_i}$이다. 유도 지표의 (2)에 의해 $\operatorname{Ind}_H^G : \mathbb{C}^H \to \mathbb{C}^G$는 선형이므로 덧셈군의 준동형이고, 합의 (5)의 (i)에 의해
$$
\begin{aligned}
\chi_{\operatorname{Ind}_H^G W} &= \operatorname{Ind}_H^G \chi_W \\
&= \sum_{i=1}^{k} \operatorname{Ind}_H^G \chi_{W_i} \\
&= \sum_{i=1}^{k} \chi_{\operatorname{Ind}_H^G W_i}
\end{aligned}
$$
이다(첫째와 셋째 등호는 유도 지표의 (5)). 표현의 지표의 (4)의 (ii)에 의해 마지막 것은 오른쪽 직합의 지표이므로, 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다.

**4의 증명.** 지표가 표현을 정한다의 (1)을 군 $H$에 쓰면 $\chi_W = \chi_{W'}$이고, 유도 지표의 (5)에 의해 $\chi_{\operatorname{Ind}_H^G W} = \operatorname{Ind}_H^G \chi_W = \operatorname{Ind}_H^G \chi_{W'} = \chi_{\operatorname{Ind}_H^G W'}$이다. 지표가 표현을 정한다의 (1)에 의해 두 유도 표현은 동형이다. $\blacksquare$
:::

## 예시와 반례

:::example[부분군의 정칙 표현을 유도하기]
$H$의 정칙 표현 $(\mathbb{C}^H, \rho_{\mathrm{reg}})$는 [[induced-representation-examples|유도 표현의 예]]의 (2)를 군 $H$에 써서 $\{e\}$의 자명한 표현 $\mathbb{C}^1$을 $H$로 유도한 것과 동형입니다. (4)와 (2)에 의해 이것을 $G$로 유도한 것은 $\mathbb{C}^1$을 $\{e\}$에서 $G$로 한 번에 유도한 것과 동형이고, 다시 유도 표현의 예의 (2)에 의해 $G$의 정칙 표현과 동형입니다. 차원으로 확인하면 $[G : H] \cdot |H| = |G|$입니다.
:::

:::example[S₃ 에서 두 단계로 유도하기]
$K = \{i\} \subseteq H = \{i, (1\ 2)\} \subseteq S_3$이고 $f = u_K$이면 $\operatorname{Ind}_K^H u_K$는 $i$에서 $2$, $(1\ 2)$에서 $0$입니다. 이것을 $S_3$로 유도하면, 유도 지표의 (3)으로 항등원에서 $3 \cdot 2 = 6$, 호환에서 $0$, $3$-순환치환에서 $0$입니다. 이것은 $u_K$를 바로 $S_3$로 유도한 값, 곧 정칙 표현의 지표와 같습니다.
:::

## 확인 질문

:::check[$K = H$이면 (1)은 무엇을 말하는가?]
$\operatorname{Ind}_H^G(\operatorname{Ind}_H^H f) = \operatorname{Ind}_H^G f$입니다. $f$가 $H$ 위의 류함수이면 유도 지표의 (4)의 (iv)에 의해 $\operatorname{Ind}_H^H f = f$라 당연하지만, $f$가 류함수가 아니면 $\operatorname{Ind}_H^H f$는 $f$를 $H$ 안의 켤레로 평균낸 다른 함수입니다. 그래도 $G$로 유도하면 같은 함수가 나옵니다. $G$로 유도할 때 이미 $H$의 원소로도 켤레를 취해 평균을 내기 때문입니다.
:::

:::check[(3)에서 $k = 0$이면 무엇인가?]
직합 $(W, \sigma)$는 영표현이고, [[induced-representation|유도 표현]]의 (4)에 의해 그 유도 표현도 영표현입니다. 오른쪽의 빈 직합도 [[direct-sum-of-representations|표현의 직합]]의 (1)에 의해 영표현이므로 두 쪽이 동형입니다.
:::
