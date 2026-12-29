---
title: 바일의 완전 가약성 정리
title_en: Weyl's Theorem on Complete Reducibility
aliases: [바일 정리, 반단순 리 대수의 표현의 완전 가약성, Weyl's theorem, complete reducibility of representations of semisimple Lie algebras]
kind: theorem
field: lie-groups
msc: ["17B10", "17B20"]
level: undergrad
summary: 유한차원 복소 반단순 리 대수의 유한차원 표현에서는 모든 불변 부분공간이 불변인 여공간을 갖는다. 따라서 모든 표현은 기약인 불변 부분공간들의 내부 직합이고, 각 기약 표현이 나오는 횟수는 나누는 방법과 무관하다.
requires: [vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, matrices-and-linear-maps-over-a-field, invariant-subspace-over-a-field, subspace-sum-over-a-field, internal-direct-sum-of-submodules, mathematical-induction, complete-reducibility, lie-algebra, representation-of-a-lie-algebra, radical-of-a-lie-algebra, decomposition-into-simple-ideals, constructions-of-lie-algebra-representations, schur-lemma-for-lie-algebra-representations, casimir-map-of-a-representation]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "18절 Extensions of representations, Whitehead's theorem, complete reducibility, 18.3 Proof of Theorem 18.4, Lemma 18.5 와 Lemma 18.6, p.91–93, 18.4 의 Theorem 18.8, p.93; 11절의 Definition 11.5 뒤의 글, Definition 11.6, p.60"
    checked: original
    note: "(2)가 Theorem 18.8 이다. 출처는 표현의 확대와 코호몰로지로 화이트헤드 정리를 먼저 증명하고 거기서 이 정리를 얻는다. 이 항목은 그 말을 쓰지 않고 불변인 여공간을 직접 만든다. 증명의 1단계 가운데 카시미르 사상의 핵이 여공간이라는 논법은 Lemma 18.5 의 것이고, 출처는 기약인 경우로 줄이는 일을 Lemma 18.2 의 완전열로, 임의의 확대로 넓히는 일을 Ext¹ 로 하고, 이 항목은 같은 두 일을 차원에 대한 귀납과 2단계의 선형사상 공간으로 한다. (3)은 슈어 보조정리에서 끌어냈다. 반례 '2×2 위삼각행렬의 리 대수' 는 Definition 11.5 뒤의 글이 드는 ℂ 의 2차원 표현과 같은 발상이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 5 Basic Representation Theory, 5. Direct Sums of Representations and Complete Reducibility, Definition 5.13, p.79, Proposition 5.14 와 그 증명, 그 뒤의 글, p.80; 10. Exercises, 연습문제 8, 9, p.97; Chapter 6 The Representations of SU(3), and Beyond, Proposition 6.2, p.102"
    checked: original
    note: "Definition 5.13 은 완전 가약을 불변 부분공간마다 그 안의 불변 부분공간의 불변인 여공간이 있다는 것으로 정한다((1)의 꼴). Proposition 5.14 가 그런 표현이 기약 표현의 직합과 동형이라는 것이고, 차원에 대한 귀납법은 (2)의 증명과 같은 방법이다. Proposition 6.2 는 sl(2; ℂ) 와 sl(3; ℂ) 의 경우를 콤팩트 군의 표현이 완전 가약이라는 것에서 얻는다. 연습문제 8 과 9 는 하이젠베르크 군의 3차원 표현이 완전 가약인지와, 완전 가약이 아닌 ℝ 의 표현을 묻는다. 반례 '2×2 위삼각행렬의 리 대수' 와 같은 발상이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.4 Representations of Lie algebras, Example 1.4.10, p.25"
    checked: original
    note: "출처는 L = [L, L] 이면 1차원 표현에서 L 이 0 으로 작용한다고 적는다. 첫 확인 질문의 앞부분과 1단계의 처음에 쓰는 사실이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 유한차원 [[radical-of-a-lie-algebra|반단순]] [[lie-algebra|리 대수]]이고 $(V, \sigma)$가 $L$의 [[representation-of-a-lie-algebra|표현]]이라 하자. $V$는 $\mathbb{C}$ 위의 유한차원 벡터공간이고, $L = \{0_L\}$과 $V = \{0_V\}$도 허락한다. $\sigma$-불변, 기약, 부분표현 $(W, \sigma_W)$, 표현의 동형 $\cong$은 그 항목의 것이고, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다.

1. (불변인 여공간) $W$가 $V$의 $\sigma$-불변 부분공간이면, $V$가 $W$, $W'$의 내부 직합이 되는 $\sigma$-불변 부분공간 $W'$이 있다.
2. (기약 표현으로의 분해) $k \ge 0$과 $V$의 $\sigma$-불변 부분공간의 열 $W_1, \dots, W_k$가 있어, 모든 $i$에서 $(W_i, \sigma_{W_i})$는 기약이고 $V$는 $W_1, \dots, W_k$의 내부 직합이다. $k = 0$인 것은 정확히 $V = \{0_V\}$일 때이다.
3. (나오는 횟수) $W_1, \dots, W_k$와 $W'_1, \dots, W'_l$이 모두 (2)와 같은 열이라 하자. $(M, \mu)$가 $L$의 기약 표현이면 $(W_i, \sigma_{W_i}) \cong (M, \mu)$인 $i$의 개수와 $(W'_j, \sigma_{W'_j}) \cong (M, \mu)$인 $j$의 개수는 같다. 따라서 $k = l$이고, 모든 $i$에서 $(W_i, \sigma_{W_i}) \cong (W'_{\pi(i)}, \sigma_{W'_{\pi(i)}})$인 $\{1, \dots, k\}$의 순열 $\pi$가 있다.

리 대수의 표현이 기약인 불변 부분공간들의 유한 열의 내부 직합일 때 그 표현을 **완전 가약**(completely reducible)이라 한다. (2)는 반단순 리 대수의 모든 표현이 완전 가약이라는 말이다. 유한군의 [[complete-reducibility|표현의 완전가약성]]과 결론의 꼴이 같지만, 불변이라는 말의 뜻이 다르고 이 정리에는 $L$이 반단순이라는 가정이 필요하다.
:::

:::english
Let $L$ be a finite-dimensional [[radical-of-a-lie-algebra|semisimple]] Lie algebra over $\mathbb{C}$ and let $(V, \sigma)$ be a representation of $L$. $V$ is a finite-dimensional vector space over $\mathbb{C}$; the cases $L = \{0_L\}$ and $V = \{0_V\}$ are allowed.

1. (Invariant complements) If $W$ is a $\sigma$-invariant subspace of $V$, then there is a $\sigma$-invariant subspace $W'$ such that $V$ is the internal direct sum of $W$, $W'$.
2. (Decomposition into irreducible representations) There are $k \ge 0$ and a sequence of $\sigma$-invariant subspaces $W_1, \dots, W_k$ of $V$ such that every $(W_i, \sigma_{W_i})$ is irreducible and $V$ is the internal direct sum of $W_1, \dots, W_k$. We have $k = 0$ exactly when $V = \{0_V\}$.
3. (Number of occurrences) Let $W_1, \dots, W_k$ and $W'_1, \dots, W'_l$ both be sequences as in (2). If $(M, \mu)$ is an irreducible representation of $L$, then the number of $i$ with $(W_i, \sigma_{W_i}) \cong (M, \mu)$ equals the number of $j$ with $(W'_j, \sigma_{W'_j}) \cong (M, \mu)$. Hence $k = l$, and there is a permutation $\pi$ of $\{1, \dots, k\}$ with $(W_i, \sigma_{W_i}) \cong (W'_{\pi(i)}, \sigma_{W'_{\pi(i)}})$ for every $i$.

A representation of a Lie algebra is called **completely reducible** if it is the internal direct sum of a finite sequence of irreducible invariant subspaces. Statement (2) says that every representation of a semisimple Lie algebra is completely reducible. The conclusion has the same form as complete reducibility for representations of a finite group, but "invariant" has a different meaning, and this theorem needs the hypothesis that $L$ is semisimple.
:::

## 직관

불변 부분공간 $W$가 있으면 표현을 $W$와 $V/W$로 나누어 볼 수 있습니다. 하지만 둘을 안다고 $V$를 아는 것은 아닙니다. 행렬로 쓰면 모든 $\sigma(x)$가
$$
\begin{pmatrix} A(x) & B(x) \\ O & D(x) \end{pmatrix}
$$
꼴인데, 오른쪽 위의 $B(x)$가 남아 있기 때문입니다. 불변인 여공간이 있다는 것은 기저를 바꾸어 모든 $x$에서 한꺼번에 $B(x) = O$로 만들 수 있다는 것입니다. 이 정리는 반단순 리 대수에서는 언제나 그럴 수 있다고 말합니다.

유한군에서는 아무 사영이나 잡아 군 전체에서 평균을 내어 불변인 여공간을 얻었습니다. 리 대수에는 평균을 낼 유한 개의 원소가 없습니다. 그 자리를 대신하는 것이 카시미르 사상입니다. 이 사상은 $W$에서는 $0$이 아닌 수를 곱하고 $V/W$의 자명한 표현에서는 $0$입니다. 그래서 핵을 취하면 $W$와 겹치지 않는 나머지가 떨어져 나옵니다.

카시미르 사상이 바로 통하는 것은 $V/W$가 $1$차원인 경우뿐입니다. 일반적인 경우를 이 경우로 바꾸는 꾀가 증명의 2단계입니다. 우리가 찾는 것은 결국 $W$ 위에서 항등사상인 얽힘 사상 $V \to W$입니다. 얽힘 사상은 $L(V, W)$의 불변 벡터이므로, $W$ 위에서 스칼라배인 사상들의 공간에서 불변 벡터를 찾으면 됩니다. 그 공간에는 $W$ 위에서 $o$인 사상들의 부분공간이 여차원 $1$로 들어 있습니다.

## 증명

:::idea
1단계에서 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W + 1$인 경우를 $\dim_{\mathbb{C}} W$에 대한 귀납법으로 증명합니다. $W$가 기약이고 자명하지 않으면 카시미르 사상의 핵이 답이고, $W$가 자명하면 $\sigma$ 자체가 $o$이며, $W$가 기약이 아니면 더 작은 불변 부분공간 $P$로 나눈 몫과 $P$ 자신에 귀납 가정을 한 번씩 씁니다. 2단계에서 일반적인 $W$를 선형사상의 공간 $L(V, W)$ 안의 여차원 $1$인 경우로 바꿉니다. (2)는 (1)을 되풀이한 것이고 (3)은 슈어 보조정리입니다.
:::

:::hint
$\dim_{\mathbb{C}} (V/W) = 1$이면 $V/W$에는 $L$이 $0$으로 작용합니다. $L = [L, L]$이고 $1$차원 공간 위의 사상은 서로 교환하기 때문입니다.
:::

:::hint
$W$가 기약이고 $\sigma_W \ne o$이면 $C = \operatorname{Cas}_{\sigma_W}(\sigma)$를 보세요. $C$의 상은 $W$에 들고, $C$는 $W$에서 $0$이 아닌 스칼라배입니다.
:::

:::hint
일반적인 $W$에서는 $W$로 제한하면 스칼라배가 되는 $T \in L(V, W)$ 전체를 $L(\sigma, \sigma_W)$의 불변 부분공간으로 보세요.
:::

:::proof
"구성의 (n)"은 [[constructions-of-lie-algebra-representations|표현의 몫, 직합, 쌍대]], "카시미르의 (n)"은 [[casimir-map-of-a-representation|표현의 카시미르 사상]], "합의 (n)"은 [[subspace-sum-over-a-field|체 위의 부분공간의 합]]의 (n)이다. 두 부분공간 $W$, $W'$에 대하여 $V$가 $W$, $W'$의 내부 직합이라는 것은 $W + W' = V$이고 $W \cap W' = \{0_V\}$라는 것이다(부분가군의 내부 직합의 (3)). 아래에서 "불변"은 그 자리의 표현에 관한 불변이다.

**1단계. $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W + 1$인 경우.** $n = \dim_{\mathbb{C}} W$에 대한 [[mathematical-induction|강한 귀납법]]으로, $L$의 모든 표현 $(V, \sigma)$와 이런 모든 불변 부분공간 $W$에서 불변인 여공간이 있음을 보인다. $W$의 차원이 $n$보다 작은 모든 경우에 성립한다고 하자.

먼저 모든 $x \in L$, $v \in V$에서 $\sigma(x)v \in W$이다. 몫 표현 $(V/W, \sigma_{V/W})$는 $1$차원이므로(구성의 (1)의 (i)) 그 값은 모두 스칼라배이고 서로 교환한다. 그래서 $\sigma_{V/W}([x, y]) = o$이고, [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (4)의 (i)에 의해 $[L, L] = L$이므로 $\sigma_{V/W} = o$이다. 곧 $V/W$는 자명한 표현이다.

*(가) $W = \{0_V\}$일 때.* $W' = V$이다.

*(나) $(W, \sigma_W)$가 기약이고 $\sigma_W \ne o$일 때.* $C = \operatorname{Cas}_{\sigma_W}(\sigma)$라 하자. 카시미르의 (3)의 (ii)에 의해 $C$를 $W$로 제한한 것은 $\operatorname{Cas}_{\sigma_W}$이고, 카시미르의 (4)에 의해 이것은 $c\,i_W$, $c \ne 0$이다. $C$가 $V/W$에 유도하는 사상은 자명한 표현의 $\operatorname{Cas}_{\sigma_W}(\sigma_{V/W}) = o$이므로(카시미르의 (3)의 (iii)) $\operatorname{Ran} C \subseteq W$이다. $W' = \operatorname{Ker} C$라 하자. $C$는 모든 $\sigma(x)$와 교환하므로 $W'$은 불변이다([[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 (1)의 (ii)). $w \in W \cap W'$이면 $0_V = Cw = cw$이므로 $w = 0_V$이다. $v \in V$이면 $Cv \in W$이므로 $C(Cv) = c\,Cv$이고 $C(v - c^{-1}Cv) = 0_V$이다. 따라서 $v = c^{-1}Cv + (v - c^{-1}Cv) \in W + W'$이다.

*(다) $(W, \sigma_W)$가 기약이고 $\sigma_W = o$일 때.* $x, y \in L$, $v \in V$이면 $\sigma(y)v \in W$이므로 $\sigma(x)\sigma(y)v = 0_V$이다. 따라서 $\sigma([x, y]) = o$이고 $[L, L] = L$이므로 $\sigma = o$이다. $V$의 모든 부분공간이 불변이므로, $W$의 기저를 $V$의 기저로 늘려([[basis-extension-over-a-field|체 위의 기저로 늘리기]]의 (2)) 더한 벡터가 생성하는 부분공간을 $W'$으로 잡는다.

*(라) $W \ne \{0_V\}$이고 $(W, \sigma_W)$가 기약이 아닐 때.* $\{0_V\} \ne P \ne W$이고 $P \subseteq W$인 불변 부분공간 $P$가 있다. $\bar{V} = V/P$, $\bar{W} = \{w + P : w \in W\}$라 하자. $\bar{W}$는 $\bar{V}$의 불변 부분공간이고(구성의 (1)의 (ii)), $\dim_{\mathbb{C}} \bar{W} = n - \dim_{\mathbb{C}} P < n$이며 $\dim_{\mathbb{C}} \bar{V} = \dim_{\mathbb{C}} \bar{W} + 1$이다. 귀납 가정에 의해 $\bar{V}$가 $\bar{W}$, $Q$의 내부 직합이 되는 불변 부분공간 $Q$가 있고 $\dim_{\mathbb{C}} Q = 1$이다. $V_1 = \{v \in V : v + P \in Q\}$라 하면 구성의 (1)의 (ii)에 의해 $V_1$은 $P$를 포함하는 불변 부분공간이고 $\dim_{\mathbb{C}} V_1 = \dim_{\mathbb{C}} P + 1$이다. $\dim_{\mathbb{C}} P < n$이므로 부분표현 $(V_1, \sigma_{V_1})$과 $P$에 귀납 가정을 쓰면, $V_1$이 $P$, $W'$의 내부 직합이 되는 불변 부분공간 $W'$이 있고 $\dim_{\mathbb{C}} W' = 1$이다. $w \in W \cap W'$이면 $w + P \in \bar{W} \cap Q$이고 이 교집합에는 영벡터 $P$뿐이므로 $w \in P \cap W' = \{0_V\}$이다. $\dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W' = n + 1 = \dim_{\mathbb{C}} V$이므로 합의 (6)에 의해 $W + W' = V$이다.

**2단계. (1)의 증명.** $W = \{0_V\}$이면 $W' = V$로 둔다. $W \ne \{0_V\}$라 하자. 표현 $(L(V, W), L(\sigma, \sigma_W))$에서
$$
\begin{aligned}
E &= \{T \in L(V, W) : T|_W = c\,i_W \\
&\qquad \text{인 } c \in \mathbb{C}\text{가 있다}\}, \\
E_0 &= \{T \in L(V, W) : T|_W = o\}
\end{aligned}
$$
라 하자. $T|_W$는 $T$를 $W$로 제한한 $L(W, W)$의 원소이다. 둘은 $L(V, W)$의 부분공간이고 $E_0 \subseteq E$이다. $T \in E$, $T|_W = c\,i_W$이고 $x \in L$, $w \in W$이면
$$
\begin{aligned}
&(L(\sigma, \sigma_W)(x)(T))w \\
&\quad = \sigma(x)(Tw) - T(\sigma(x)w) \\
&\quad = c\,\sigma(x)w - c\,\sigma(x)w = 0_V
\end{aligned}
$$
이다. 곧 $L(\sigma, \sigma_W)(x)$는 $E$를 $E_0$ 안으로 보내므로 $E$와 $E_0$은 불변이다. $W \ne \{0_V\}$이므로 $T \in E$에 대한 $c$는 하나뿐이고, $T$를 $c$로 보내는 함수 $E \to \mathbb{C}$는 핵이 $E_0$인 선형사상이다. $W$의 기저를 $V$의 기저로 늘려 $W$의 기저는 그대로 두고 더한 벡터는 $0_V$로 보내는 선형사상은 $c = 1$인 $E$의 원소이므로 이 함수는 전사이다. [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해 $\dim_{\mathbb{C}} E = \dim_{\mathbb{C}} E_0 + 1$이다.

1단계를 $E$ 위의 부분표현과 $E_0$에 쓰면, $E$가 $E_0$, $E_1$의 내부 직합이 되는 불변 부분공간 $E_1$이 있고 $\dim_{\mathbb{C}} E_1 = 1$이다. $T \in E_1$, $T \ne o$를 잡고 $T|_W = c\,i_W$라 하자. $T \notin E_0$이므로 $c \ne 0$이다. 모든 $x \in L$에서 $L(\sigma, \sigma_W)(x)(T)$는 $E_0$에도 $E_1$에도 속하므로 $o$이다. 구성의 (4)의 (ii)에 의해 $T$는 $(V, \sigma)$에서 $(W, \sigma_W)$로의 얽힘 사상이다. $W' = \operatorname{Ker} T$라 하면 $W'$은 불변이고([[representation-of-a-lie-algebra|리 대수의 표현]]의 (4)의 (i)), $w \in W \cap W'$이면 $cw = Tw = 0_V$이므로 $w = 0_V$이다. $v \in V$이면 $Tv \in W$이므로 $T(v - c^{-1}Tv) = Tv - Tv = 0_V$이고 $v = c^{-1}Tv + (v - c^{-1}Tv) \in W + W'$이다.

**(2)의 증명.** $\dim_{\mathbb{C}} V$에 대한 강한 귀납법을 쓴다. $V = \{0_V\}$이면 $k = 0$이다. $V \ne \{0_V\}$이면 $\{0_V\}$이 아닌 불변 부분공간 가운데 차원이 가장 작은 것을 $M$이라 하자. $M$에 포함되는 불변 부분공간은 $\{0_V\}$이거나 차원이 $\dim_{\mathbb{C}} M$ 이상이어서 $M$이므로 $M$은 기약이다. (1)에 의해 $V$가 $M'$, $M$의 내부 직합이 되는 불변 부분공간 $M'$이 있고 $\dim_{\mathbb{C}} M' < \dim_{\mathbb{C}} V$이다. 귀납 가정에 의해 $M'$은 기약인 불변 부분공간 $W_1, \dots, W_{k-1}$의 내부 직합이고, $W_k = M$으로 두면 부분가군의 내부 직합의 (7)에 의해 $V$는 $W_1, \dots, W_k$의 내부 직합이다. 기약인 부분공간은 $\{0_V\}$이 아니므로 $k \ge 1$이면 $V \ne \{0_V\}$이다.

**(3)의 증명.** [[schur-lemma-for-lie-algebra-representations|리 대수의 표현의 슈어 보조정리]]의 (4)에 의해 두 개수는 모두 $(M, \mu)$에서 $(V, \sigma)$로의 얽힘 사상의 공간의 차원이다. $W_1, \dots, W_k$의 첨자를 서로 동형인 것끼리 묶고 $W'_1, \dots, W'_l$의 첨자도 그렇게 묶으면, 방금 보인 것에 의해 두 묶음은 동형인 기약 표현끼리 짝지어지고 짝이 되는 묶음의 크기가 같다. 짝마다 전단사함수를 잡아 이으면 $\pi$를 얻고 $k = l$이다.
:::

## 예시와 반례

:::example[큰 리 대수를 작은 리 대수의 표현으로 보기]
$L$이 반단순 리 대수이고 $M$이 $L$의 반단순인 부분 리 대수라 합시다. $x \in M$을 $L$ 위의 사상 $\operatorname{ad}(x)$로 보내면 $M$의 $L$ 위의 표현이고 $M$은 불변 부분공간입니다. (1)에 의해 $L = M + U$, $M \cap U = \{0_L\}$이고 $[M, U] \subseteq U$인 부분공간 $U$가 있습니다. $U$는 부분 리 대수가 아닐 수도 있지만, $M$의 작용은 $M$과 $U$에서 따로 볼 수 있습니다.
:::

:::example[카시미르 사상으로 여공간 찾기]
$\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^3$ 위의 표현을
$$
\sigma(A) = T_{A'}, \quad A' = \begin{pmatrix} A & -Au \\ O & 0 \end{pmatrix}
$$
로 정합시다. $u \in \mathbb{C}^2$는 고정한 열벡터입니다. $W = \operatorname{span}_{\mathbb{C}}(e_1, e_2)$는 표준 표현과 같은 기약 부분표현이고 $\mathbb{C}^3/W$는 $1$차원입니다. $W$에서 만든 카시미르 사상은 $W$에서 $\frac{3}{2}$를 곱합니다. $(v, t) \in \mathbb{C}^3$에서 $A'(v, t) = (A(v - tu), 0)$이므로 카시미르 사상의 값은 $\bigl(\frac{3}{2}(v - tu), 0\bigr)$이고, 핵은 $(u, 1)$이 생성하는 직선입니다. 이 벡터는 모든 $\sigma(A)$가 $0$으로 보냅니다.
:::

:::counterexample[2×2 위삼각행렬의 리 대수]
$2 \times 2$ 위삼각행렬 전체의 리 대수를 $L$, $\mathbb{C}^2$ 위의 표준 표현을 $\sigma$라 합시다. $L$은 가해이므로 반단순이 아닙니다. $W = \operatorname{span}_{\mathbb{C}}(e_1)$은 불변입니다. 불변인 여공간은 $e_2 + ce_1$ 꼴의 벡터가 생성하는 직선이어야 하는데, $X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$은 이 벡터를 $e_1$으로 보내므로 불변이 아닙니다. (1)에서 $L$이 반단순이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[분해하는 부분공간은 하나로 정해지지 않는다]
$\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^2 \oplus \mathbb{C}^2$ 위의 표현을 $\sigma(A)(v, w) = (Av, Aw)$로 정합시다. $c \in \mathbb{C}$마다 $W_c = \{(v, cv) : v \in \mathbb{C}^2\}$는 표준 표현과 동형인 기약 불변 부분공간이고, $c \ne c'$이면 전체는 $W_c$, $W_{c'}$의 내부 직합입니다. (3)이 하나로 정하는 것은 부분공간이 아니라 나오는 횟수입니다.
:::

## 확인 질문

:::check[$L$이 반단순일 때 $V$의 $1$차원 부분표현은 어떤 표현인가?]
자명한 표현입니다. $1$차원 공간 위의 사상은 서로 교환하므로 $\sigma_W([x, y]) = o$이고 $[L, L] = L$이기 때문입니다. 그래서 (2)의 분해에서 $1$차원인 조각들의 합은 불변 벡터 전체의 공간 $V^L$입니다. $1$차원이 아닌 기약 조각에서는 불변 벡터가 $0_V$뿐이고, $v$가 불변 벡터이면 그 성분도 모두 불변 벡터입니다.
:::

:::check[불변 부분공간 $W$에 대하여 (1)의 $W'$은 하나뿐인가?]
언제나 그렇지는 않습니다. 위의 마지막 예에서 $W = W_0$이면 $c \ne 0$인 모든 $W_c$가 불변인 여공간입니다. $W = \{0_V\}$이거나 $W = V$이면 하나뿐입니다.
:::
